// 🃏 LE FIGURINE DELLA SCELTA DELLA STAGIONE (Mini Asta del Fanta, 27 dic 2026): rifà carte/asta-stagioni/<anno>.webp, una foto sola per anno con le tre
// figurine a ventaglio già pronte (nel gioco non si disegna niente). I nomi li legge da ANNATE in js/games/asta.js: [riga, simbolo, secondo, terzo].
// Dalla cartella del progetto, con un server acceso:  node .agents/skills/prova-nel-browser/asta-grafica/fai-annate.js --porta 8957 [--anni oggi,2018-19]
// Con --stemmi: le stesse foto con gli stemmi veri sulle figurine, in carte/asta-stagioni/stemmi/ (si vedono solo con l'interruttore STEMMI_VERI).
// Da rifare quando cambiano i nomi di ANNATE, la grafica della figurina o le facce, poi alzare ANNATE_VER. Le facce: quelle di IL PAPPONE pubblicate (dist/schede-pub.json).
const fs = require("fs"), path = require("path");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i < 0 ? d : process.argv[i + 1]; };
const BASE = "http://localhost:" + arg("porta", "8957"), STEMMI = process.argv.includes("--stemmi"), DOVE = "carte/asta-stagioni" + (STEMMI ? "/stemmi" : ""), CODA = "C:/Users/joetr/sg-strumenti/coda";
const src = fs.readFileSync("js/games/asta.js", "utf8"), m = /\bANNATE = (\{[\s\S]*?\r?\n  \});/.exec(src); if (!m) throw new Error("ANNATE non trovata");
const ANNATE = eval("(" + m[1] + ")"), solo = arg("anni", "") ? arg("anni", "").split(",") : Object.keys(ANNATE);
let lock; const vivo = p => { try { process.kill(p, 0); return true; } catch (e) { return e.code === "EPERM"; } };
process.on("exit", () => { try { fs.unlinkSync(lock); } catch (e) {} });
(async () => {
  lock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(lock, "fai-annate");
  for (;;) { const v = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => vivo(+f.split("-")[1].split(".")[0])); if (v[0] === path.basename(lock)) break; await new Promise(r => setTimeout(r, 1500)); }
  fs.mkdirSync(DOVE, { recursive: true });
  const b = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu"] }), ctx = await b.newContext({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 3, serviceWorkers: "block" });
  const p = await ctx.newPage();
  p.on("pageerror", e => console.log("errore", e.message));
  await p.goto(BASE + "/sw.js");
  await p.evaluate(async () => { const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js")).text(); (0, eval)(s); const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js")).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]); window.COPIONE.aiuti.pulisci(); });
  await p.evaluate(on => window.apriTel("Luca", { x: 0, prima: w => w.localStorage.setItem("sg-stemmi-veri", on ? "1" : "0") }), STEMMI);
  await p.evaluate(() => window.aspetta(() => { const w = window.finestra("Luca"); return w && w.document.querySelector(".home [data-gioco]"); }, 20000));
  await p.evaluate(() => { const w = window.finestra("Luca"); return new Promise(ok => w.SGCuore.aspettaGioco(w.SGCuore.giocoDa("astafanta"), ok)); });
  await p.waitForTimeout(1500);
  const schede = JSON.parse(fs.readFileSync("dist/schede-pub.json", "utf8"));
  for (const id of solo) {
    const r = await p.evaluate(async ([id, A3, schede]) => {
      const w = window.finestra("Luca"), d = w.document, A = w.SGAstaAspetto, diario = [];
      if (id !== "oggi" && !(w.SG_FANTA_STAGIONI || {})[id]) await new Promise(ok => { const s = d.createElement("script"); s.src = "data/fanta-" + id.slice(0, 4) + ".js"; s.onload = s.onerror = ok; d.head.appendChild(s); });
      A.mappe().p = schede.p.fantaAspetto; A.unisci(); A.stagione(id === "oggi" ? null : id);
      const L = w.SG_FANTA_CALCIATORI, P = w.CanvasRenderingContext2D.prototype, vera = P.fillText;
      const carte = []; for (let i = 0; i < 3; i++) { const x = A3[i + 1];
        const q = x.split("|"), k = q[0] + " (" + q[1] + ")", c = { nome: q[0], squadra: q[1], ruolo: null };
        "PDCA".split("").forEach(r => ["A", "B", "C"].forEach(f => { if (((L[r] || {})[f] || []).indexOf(k) >= 0) c.ruolo = r; }));
        diario.push(k + " " + c.ruolo + " faccia " + A.vero(k).fonte); if (!c.ruolo) throw new Error(k + " non c'è nel " + id);
        // (di lato la riga piccola «SQUADRA · RUOLO» sarebbe illeggibile e un po' coperta: lì la targa resta pulita, si legge il cognome)
        P.fillText = i ? function (t) { if (/ · (PORTIERE|DIFENSORE|CENTROCAMPISTA|ATTACCANTE)$/.test(t)) return; return vera.apply(this, arguments); } : vera;
        const w0 = 200 + i; if (id === "oggi" || w.localStorage.getItem("sg-stemmi-veri") === "1") { A.figurina(c, null, w0); await new Promise(ok => setTimeout(ok, 2500)); }   // (le carte di oggi hanno dietro la città: si aspetta che arrivi)
        const f = A.figurina(c, null, w0), n = document.createElement("canvas"); P.fillText = vera; n.width = f.width; n.height = f.height; n.getContext("2d").drawImage(f, 0, 0); carte.push(n);
      }
      A.stagione(null);
      const S = 3, cv = document.createElement("canvas"); cv.width = 172 * S; cv.height = 88 * S; const x = cv.getContext("2d"); x.imageSmoothingQuality = "high";
      const metti = (f, cx, cy, l, g, ombra) => { const W = l * S, H = W * 1.36; x.save(); x.translate(cx * S, cy * S); x.rotate(g * Math.PI / 180); if (ombra) { x.shadowColor = "rgba(0,0,0,.55)"; x.shadowBlur = 12; } x.drawImage(f, -W / 2, -H / 2, W, H); x.restore(); };
      metti(carte[1], 30, 47, 53, -5); metti(carte[2], 142, 47, 53, 5); metti(carte[0], 86, 44, 62, 0, true);
      return { u: cv.toDataURL("image/webp", 0.88), diario };
    }, [id, ANNATE[id], schede]);
    const buf = Buffer.from(r.u.split(",")[1], "base64"); fs.writeFileSync(path.join(DOVE, id + ".webp"), buf); console.log(id, Math.round(buf.length / 1024) + " KB", r.diario.join(" · "));
  }
  await b.close(); process.exit(0);
})().catch(e => { console.log("ERRORE", e.stack); process.exit(1); });
