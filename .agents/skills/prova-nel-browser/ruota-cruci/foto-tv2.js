// 📸 LE FOTO DELLA RUOTA COME IN TV, giro 2 (8 dic 2026): una partita vera contro 2 Bot sul telefono 360x780 (come durata.js) che
// fotografa i giochi veloci a tema (la finestra che spiega, il tabellone con le lettere, la fine con «Ora la frase lampo…»), la
// ruota coi 3 spicchi Express e, se capita, l'Express (la scelta e la corsa). Uso: node foto-tv2.js --porta 8985 --dove DIR [--semi 11,23]
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const SEMI = (arg.semi || "11,23").split(",").map(Number), PORTA = arg.porta || 8985;
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "ruota-foto-tv2");
  for (let detto = false;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const DOVE = arg.dove || "D:/SG-ruota-prove/tv2"; fs.mkdirSync(DOVE, { recursive: true });
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    for (const seme of SEMI) {
      const ctx = await browser.newContext({ viewport: { width: 1200, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block", hasTouch: true });
      await ctx.addInitScript({ content: "(function(){var s=" + seme + ">>>0;Math.random=function(){s=(s+0x6D2B79F5)>>>0;var t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};})();" });
      const page = await ctx.newPage(), fatte = [];
      await page.exposeFunction("scatta", async nome => { const f = path.join(DOVE, seme + "-" + nome + ".png"); await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 360, height: 780 } }); fatte.push(f); return true; });
      await page.goto("http://localhost:" + PORTA + "/sw.js", { waitUntil: "load" });
      const r = await page.evaluate(async () => {
        const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
        await window.COPIONE.carica("preferiti/ruota2.js");
        await window.COPIONE.carica("ruota-difetti/scene.js");
        const W = window, A = COPIONE.aiuti, RDF = W.RDF;
        A.pulisci && A.pulisci();
        const P = await W.apriTel("Paky", { x: 0, spiega: true });
        const f = document.getElementById("tel-Paky"); f.style.cssText = "position:absolute;left:0;top:0;border:0;width:360px;height:780px;z-index:99"; P.dispatchEvent(new P.Event("resize"));
        await W.dorme(800);
        const tess = await W.aspetta(() => A.tessera(P, "La Ruota della Fortuna"), 8000); if (!tess) return { err: "non trovo la Ruota" };
        tess.click(); await W.dorme(600);
        if (!await W.aspetta(() => W.clicca(P, /Contro i Bot/, ".modo-grande"), 6000)) return { err: "niente «Contro i Bot»" };
        await W.dorme(600);
        const ch2 = [].filter.call(P.document.querySelectorAll(".modo-chip"), x => /^2$/.test(x.textContent.trim())); if (ch2.length) ch2[ch2.length - 1].click();
        await W.dorme(300);
        if (!W.clicca(P, /Comincia/)) return { err: "niente «Comincia»" };
        if (!await W.aspetta(() => { const Q = P.__RUOTA && P.__RUOTA.ultima; return Q && Q.fase !== "lobby"; }, 60000)) return { err: "la partita non comincia" };
        const Q0 = P.__RUOTA.ultima, nomi = {}, tel = {}, fatto = {}, TEMI = P.__RUOTA.TEMI;
        Q0.giocatori.forEach(g => { if (!g.bot) { nomi[g.id] = "Paky"; tel[g.id] = P; } });
        async function foto(k, nome, attesa) { if (fatto[k]) return; fatto[k] = 1; await W.dorme(attesa || 700); await W.scatta(nome); }
        await RDF.pilota(P, tel, nomi, { ms: 1500000, ogni: async G => {
          const L = G.lampo, t = L && L.tipo, tema = t && t !== "classica";
          if (G.fase === "spiega" && G.spg && G.spg.poi === "lampo" && tema) await foto("sp" + t, "1-" + t + "-finestra", 900);
          if (G.fase === "lampo" && tema && L.n >= Math.min(8, L.pos.length - 2)) await foto("l" + t, "2-" + t + "-lettere", 50);
          if (G.fase === "lampofine" && L && L.poi) await foto("f" + t, "3-" + t + "-fine", 600);
          if (G.fase === "spiega" && G.spg && G.spg.poi === "lampo" && L && L.bis) await foto("bis" + G.manche, "4-poi-frase-lampo-manche" + G.manche, 900);
          if (G.fase === "gira" && G.manche === 1) await foto("ruota", "0-ruota-3-express", 900);
          if (G.fase === "sceltaexp") await foto("sx", "5-express-scelta", 900);
          if (G.fase === "express") await foto("ex", "6-express-corsa", 600);
          if (G.fase !== "express" && fatto.ex && !fatto.exFine && /Fine dell'Express/.test(G.msg || "")) await foto("exFine", "7-express-finito", 300);
          if (G.fase === "fine" || G.classifica) return "basta";
        } });
        return { ok: Object.keys(fatto) };
      });
      console.log("seme " + seme + ": " + (r.err ? "❗ " + r.err : r.ok.join(", ")));
      fatte.forEach(f => console.log("  " + f));
      await ctx.close();
    }
  } catch (e) { console.log("❗ " + (e && e.stack || e)); }
  finally { await browser.close(); lascia(); }
})();
