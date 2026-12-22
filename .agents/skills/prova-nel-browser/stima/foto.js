// LE FOTO E IL VIDEO DI «🎯 A OCCHIO E CROCE» (4 dic 2026). Edge invisibile, uno strumento alla volta (stessa fila di prova.js).
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\stima\foto.js --porta 8991 --dove D:\SG-stima-prove\partita [--video]
// (il server della copia acceso sulla porta). Partita online in 4 (Paky tiene la partita, Giulia, Luca, Marco) e Dina che guarda
// col link; 4 domande scelte (una sul gruppo, l'ultima doppia). Le foto sono di Giulia (e di Dina e Paky quando serve) a 360x780 e
// 360x640 (--mis 360x780,360x640,412x915 per scegliere le misure); con --video la 2ª domanda di Giulia diventa un video (la colonna, le fiche, il numero che sale): video-giulia.webm.
// Scrive diario.txt con le cose che escono dallo schermo, la pagina che scorre e i numeri senza il punto.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8991), DOVE = arg.dove || path.join(__dirname, "foto");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-stima");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const DUE = !!arg.due;   // (22 dic 2026) --due: in 2 senza fiche: la domanda più lunga, la risposta più lunga, una percentuale vera
const DOMANDE = DUE ? ["Quanti giorni furono «saltati» nel calendario", "Quante piastrelle di ceramica coprono il tetto", "Nel 2015, quanti italiani su 100, dai 12 anni in su, avevano un tatuaggio"] : ["Quanti centimetri misurava in tutto la barba di Hans Langseth, la più lunga mai misurata?", "Quante piastrelle di ceramica coprono il tetto dell'Opera House di Sydney?",
  "Che percentuale di noi sopravviverebbe a un'apocalisse zombie?", "Quanti giorni terrestri dura un giorno su Venere"];
// le stime di ognuno, domanda per domanda (Giulia la 2ª la mette col dito nel video)
const STIME = DUE ? [{ Paky: 30, Giulia: 12 }, { Paky: 5000000, Giulia: 1050000 }, { Paky: 45, Giulia: 14 }] : [{ Paky: 350, Giulia: 480, Luca: 1200, Marco: 260 }, { Paky: 500000, Giulia: 1050000, Luca: 3000000, Marco: 80000 },
  { Paky: 30, Giulia: 55, Luca: 70, Marco: 20 }, { Paky: 30, Giulia: 120, Luca: 365, Marco: 500 }];
const FICHE = [{ Paky: [1, 1], Giulia: [2, 2], Luca: [1, 2], Marco: [2, 3] }, { Paky: [2, 2], Giulia: [1, 1], Luca: [1, 2], Marco: [3, 3] },
  {}, { Paky: [2, 3], Giulia: [3, 3], Luca: [1, 2], Marco: [0, 1] }];
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1900, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => scriviD("❗ errore pagina: " + e.message));
    page.on("console", m => { if (m.type() === "error" && !/vibrate|favicon|404/.test(m.text())) scriviD("❗ console: " + m.text().slice(0, 200)); });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("stima/prove.js");
      window.COPIONE.aiuti.pulisci();
    });
    const ev = (f, a) => page.evaluate(f, a);
    const dorme = ms => page.waitForTimeout(ms);
    let nf = 0;
    async function scatta(nome, file, L, H) {
      await ev(([n, L, H]) => {
        document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; });
        const f = document.getElementById("tel-" + n); if (!f) return;
        f.__vec = f.__vec || f.style.cssText;
        f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = H + "px"; f.style.zIndex = 9999;
        f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize"));
      }, [nome, L, H]);
      await dorme(500);
      await page.screenshot({ path: path.join(DOVE, file + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
      const info = await ev(n => {
        const w = window.finestra(n); if (!w) return "(niente)";
        const d = w.document, tx = (d.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 220), fuori = [];
        d.querySelectorAll(".stima-scena button, .stima-chip, .stima-dom, .stima-riga, .stima-num, .stima-esito, .stima-pg, .stima-media, .stima-pill, .classifica li, .fine-tasti button").forEach(e => {
          if (!e.offsetParent) return;
          const r = e.getBoundingClientRect();
          if (r.width && (r.right > w.innerWidth + 1 || r.left < -1 || r.bottom > w.innerHeight + 1 || r.top < -1)) fuori.push((e.className || e.tagName) + "«" + e.textContent.trim().slice(0, 20) + "»");
        });
        const scL = [].filter.call(d.querySelectorAll(".schermata, .schermata .contenuto, .stima-scena, .stima-centro"), c => c.offsetParent && c.scrollHeight > c.clientHeight + 2).map(c => c.className.split(" ").slice(0, 2).join(".") + "+" + (c.scrollHeight - c.clientHeight));
        const num = (tx.match(/\b\d{4,}\b/g) || []);
        return tx + (scL.length ? " · ⚠️ SCORRE " + scL.join(",") : "") + (fuori.length ? " · ⚠️ FUORI: " + fuori.slice(0, 6).join(" | ") : "") + (num.length ? " · ⚠️ NUMERI SENZA PUNTO: " + num.join(",") : "");
      }, nome);
      await ev(() => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = "visible"; if (f.__vec) { f.style.cssText = f.__vec; delete f.__vec; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } }); });
      await dorme(200);
      scriviD("📸 " + file + " · " + nome + " · " + info);
    }
    // le misure delle foto: --mis 360x780,360x640,412x915 (la prima anche per le foto «sole»)
    const MIS = (arg.mis || "360x780,360x640").split(",").map(m => m.split("x").map(Number));
    async function due(n, f, solo) {
      const k = String(++nf).padStart(2, "0");
      for (const [L, H] of (solo ? MIS.slice(0, 1) : MIS)) await scatta(n, k + "-" + f + "-" + (L === 360 ? H : L + "x" + H), L, H);
    }
    fs.writeFileSync(DIARIO, "Indovina il Numero in 4 + chi guarda · " + new Date().toISOString() + "\n");
    const AMICI = DUE ? ["Giulia"] : ["Giulia", "Luca", "Marco"], NOMI = ["Paky"].concat(AMICI);
    // la stanza
    await ev(([a, dom]) => (async () => {
      const P = await window.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" } });
      P.__stimaForza = dom;
      const C = await window.apriStanza(P, "Indovina il Numero"); window.__C = C;
      for (let i = 0; i < a.length; i++) await window.apriTel(a[i], { hash: "gioco=stima&stanza=" + C, x: 380 * (i + 1) });
    })(), [AMICI, DOMANDE]);
    const vm = () => ev(() => COPIONE.aiuti.vm(window.__C) || {});
    const finoA = async (cond, ms) => { const t = Date.now() + (ms || 60000); while (Date.now() < t) { const v = await vm(); if (cond(v)) return v; await dorme(150); } return null; };
    await finoA(v => (v.players || []).length === NOMI.length, 15000);
    await dorme(800);
    await due("Paky", "saletta-host", true);
    await ev(() => window.clicca(window.finestra("Paky"), /Comincia/));
    await finoA(v => v.fase === "gioco", 10000);
    await ev(c => window.apriTel("Dina", { hash: "gioco=stima&stanza=" + c + "&guarda=1", x: 1520 }), await ev(() => window.__C));
    await dorme(2500);
    // il dito: un tocco sulla scala all'altezza del valore v (la scala va da 1 a 10.000.000, 18 px di margine sopra e sotto)
    await ev(() => {
      window.__metti = function (w, v, pct) {
        const z = w.document.querySelector(".stima-zona"); if (!z || !z.offsetParent) return false;
        const r = z.getBoundingClientRect(), y = r.top + z.__y(v), x = r.left + r.width / 2;   // (5 dic 2026: la colonna dice dove sta ogni numero)
        ["pointerdown", "pointerup"].forEach(t => z.dispatchEvent(new w.PointerEvent(t, { clientX: x, clientY: y, pointerId: 7, bubbles: true, isPrimary: true, button: 0 })));
        return true;
      };
      window.__fatto = function (w) { const b = w.document.querySelector(".stima-fatto"); if (b && b.offsetParent) { b.click(); return true; } return false; };
      window.__punta = function (w, ks) { const r = w.document.querySelectorAll(".stima-riga"); ks.forEach(k => r[Math.min(k, r.length - 1)].click()); };
    });
    // il video: il telefono di Giulia a 360x780 (la pagina diventa grande come lui), i fotogrammi del browser, poi un webm
    let cdp = null, frames = [];
    async function videoVia() {
      await ev(() => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-Giulia" ? "visible" : "hidden"; }); const f = document.getElementById("tel-Giulia"); f.__vec = f.style.cssText; f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = "360px"; f.style.height = "780px"; f.style.zIndex = 9999; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); });
      await page.setViewportSize({ width: 360, height: 780 }); await dorme(400);
      cdp = await ctx.newCDPSession(page); frames = [];
      cdp.on("Page.screencastFrame", async f => { frames.push({ d: f.data, t: f.metadata.timestamp }); try { await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }); } catch (e) {} });
      await cdp.send("Page.startScreencast", { format: "jpeg", quality: 82, maxWidth: 540, maxHeight: 1170, everyNthFrame: 1 });
    }
    async function videoFine() {
      await cdp.send("Page.stopScreencast"); await dorme(300);
      await page.setViewportSize({ width: 1900, height: 1000 });
      await ev(() => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = "visible"; if (f.__vec) { f.style.cssText = f.__vec; delete f.__vec; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } }); });
      await monta(browser, frames, path.join(DOVE, "video-giulia.webm"));
    }
    // Giulia mette il numero col dito come una persona: trascina, si ferma (la lente), trascina piano, lascia
    async function ditoGiulia(obiettivo) {
      await ev(() => {
        const w = window.finestra("Giulia"), z = w.document.querySelector(".stima-zona"), r = z.getBoundingClientRect(), x = r.left + r.width / 2;
        window.__dz = { w, z, r, x, y: r.bottom - 30 };
        z.dispatchEvent(new w.PointerEvent("pointerdown", { clientX: x, clientY: window.__dz.y, pointerId: 9, bubbles: true, isPrimary: true, button: 0 }));
      });
      const muovi = dy => ev(dy => { const D = window.__dz; D.y += dy; D.z.dispatchEvent(new D.w.PointerEvent("pointermove", { clientX: D.x, clientY: D.y, pointerId: 9, bubbles: true, isPrimary: true })); return +(D.w.document.querySelector(".stima-num").textContent.replace(/\D/g, "") || 0); }, dy);
      const val = () => ev(() => +(window.__dz.w.document.querySelector(".stima-num").textContent.replace(/\D/g, "") || 0));
      // su veloce fino a circa tre quarti, poi fermo: la lente ×10
      for (let i = 0; i < 60 && (await val()) < obiettivo * 0.75; i++) { await muovi(-7); await dorme(16); }
      await dorme(450);
      // dentro la lente: su piano finché arriva vicino, poi fermo (×100), poi fino al numero
      for (let i = 0; i < 200 && (await val()) < obiettivo * 0.985; i++) { await muovi(-2); await dorme(22); }
      await dorme(500);
      for (let i = 0; i < 200 && (await val()) < obiettivo; i++) { await muovi(-1); await dorme(28); }
      for (let i = 0; i < 100 && (await val()) > obiettivo; i++) { await muovi(1); await dorme(28); }
      await dorme(250);
      await ev(() => { const D = window.__dz; D.z.dispatchEvent(new D.w.PointerEvent("pointerup", { clientX: D.x, clientY: D.y, pointerId: 9, bubbles: true, isPrimary: true })); });
      return await val();
    }
    for (let q = 0; q < DOMANDE.length; q++) {
      let v = await finoA(v => v.fase === "gioco" && v.qi === q && v.passo === "stima", 40000);
      if (!v) { const vv = await vm(); scriviD("❗ niente domanda " + (q + 1) + " (passo " + vv.passo + ", " + vv.qi + ")"); break; }
      await dorme(700);
      const video = q === 1 && arg.video, gruppo = v.q && v.q.k === "g";
      if (q === 0) await due("Giulia", "d1-stima-vuota");
      if (video) await videoVia();
      for (const n of NOMI) {
        if (n === "Giulia" && video) { const messo = await ditoGiulia(STIME[q].Giulia); scriviD("🎬 Giulia ha messo " + messo); await dorme(700); }
        else await ev(([n, x, g]) => window.__metti(window.finestra(n), x, g), [n, STIME[q][n], gruppo]);
        if (n === "Giulia" && (q === 0 || DUE)) { await dorme(300); await due("Giulia", "d" + (q + 1) + "-stima-messa"); }
        if (n === "Giulia" && gruppo) { await dorme(300); await due("Giulia", "d" + (q + 1) + "-percentuale"); }
        await ev(n => window.__fatto(window.finestra(n)), n);
        if (n === "Giulia" && q === 0) { await dorme(500); await due("Giulia", "d1-aspetta-gli-altri"); await due("Dina", "d1-dina-guarda", true); }
        await dorme(video ? 700 : 250);
      }
      if (!gruppo && !DUE) {
        v = await finoA(v => v.passo === "fiche" && v.qi === q, 15000);
        await dorme(video ? 1200 : 600);
        for (const n of NOMI) {
          await ev(([n, k]) => window.__punta(window.finestra(n), k), [n, FICHE[q][n]]);
          if (n === "Giulia" && q === 0) { await dorme(300); await due("Giulia", "d1-fiche"); }
          await dorme(video ? 900 : 200);
          await ev(n => window.__fatto(window.finestra(n)), n);
        }
      }
      v = await finoA(v => v.passo === "rivela" && v.qi === q, 15000);
      if (!video) {
        await dorme(2300); await due("Giulia", "d" + (q + 1) + "-sale", true);
        await dorme(3600); await due("Giulia", "d" + (q + 1) + "-risultato");
        if (q === 0) await due("Dina", "d1-dina-risultato", true);
        if (q === 3) await due("Paky", "d4-host-risultato", true);
      } else { await dorme(8500); await videoFine(); }
      const vv = await vm();
      scriviD("🎯 domanda " + (q + 1) + ": " + (vv.esito ? (vv.esito.k === "v" ? "risposta " + vv.esito.r : "media " + vv.esito.media) : "?") + " · punti " + (vv.players || []).map(p => p.nome + " " + p.punti).join(", "));
      await ev(() => { const b = window.finestra("Paky").document.querySelector(".stima-fatto"); if (b && b.offsetParent) b.click(); });
    }
    await finoA(v => v.fase === "fine", 15000);
    await dorme(1500);
    await due("Giulia", "classifica");
    await due("Dina", "classifica-dina", true);
  } catch (e) { scriviD("❗ " + (e && e.stack || e)); }
  finally { await browser.close(); lascia(); }
})();
async function monta(b, fr, out) {   // i fotogrammi del browser diventano un video webm (MediaRecorder su una tela, alla stessa velocità)
  if (!fr.length) return console.log("❗ niente fotogrammi");
  const VW = 540, VH = 1170, tieni = []; let ult = -1;
  for (const f of fr) if (f.t - ult >= 1 / 40) { tieni.push(f); ult = f.t; }
  const q = await b.newPage({ viewport: { width: VW, height: VH } }); await q.setContent("<body style=margin:0><canvas id=c width=" + VW + " height=" + VH + "></canvas></body>");
  const b64 = await q.evaluate(async ({ fr, VW, VH }) => {
    const c = document.getElementById("c"), x = c.getContext("2d");
    const imgs = await Promise.all(fr.map(f => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = "data:image/jpeg;base64," + f.d; })));
    const st = c.captureStream(30), rec = new MediaRecorder(st, { mimeType: "video/webm;codecs=vp8", videoBitsPerSecond: 3500000 }), parti = [];
    rec.ondataavailable = e => parti.push(e.data); x.drawImage(imgs[0], 0, 0, VW, VH); rec.start(200);
    const T0 = fr[0].t, inizio = performance.now();
    for (let k = 0; k < fr.length; k++) { const quando = (fr[k].t - T0) * 1000; while (performance.now() - inizio < quando) await new Promise(r => setTimeout(r, 4)); x.drawImage(imgs[k], 0, 0, VW, VH); }
    await new Promise(r => setTimeout(r, 900)); await new Promise(r => { rec.onstop = r; rec.stop(); });
    const blob = new Blob(parti, { type: "video/webm" }), buf = new Uint8Array(await blob.arrayBuffer()); let s = "";
    for (let i = 0; i < buf.length; i += 8192) s += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
    return btoa(s);
  }, { fr: tieni, VW, VH });
  fs.writeFileSync(out, Buffer.from(b64, "base64")); scriviD("🎬 " + out + " · " + Math.round((tieni[tieni.length - 1].t - tieni[0].t) * 10) / 10 + " s");
  await q.close();
  // per controllare a occhio: un fotogramma ogni 0,6 s in un foglio
  const scelti = []; let u2 = -1; for (const f of fr) if (f.t - u2 >= 0.6) { scelti.push(f); u2 = f.t; }
  const p2 = await b.newPage({ viewport: { width: 1400, height: 800 } });
  await p2.setContent("<body style='margin:0;background:#000;display:flex;flex-wrap:wrap;gap:4px'>" + scelti.map(f => "<div style='position:relative'><img src='data:image/jpeg;base64," + f.d + "' style='width:170px;display:block'><b style='position:absolute;left:2px;top:2px;color:#ff0;font:700 11px system-ui;background:#000a'>" + (f.t - fr[0].t).toFixed(1) + "</b></div>").join("") + "</body>");
  await p2.waitForTimeout(400); await p2.screenshot({ path: out.replace(/.webm$/, "-fotogrammi.png"), fullPage: true }); await p2.close();
}
