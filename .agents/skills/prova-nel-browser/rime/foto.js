// LE FOTO DI «🎤 RIME A RITMO» (14 dic 2026). Edge invisibile, uno strumento alla volta (stessa fila di prova.js).
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\rime\foto.js --porta 8994 --dove D:\SG-rime-prove\foto
// (il server della copia acceso sulla porta). In 3 (Paky, Giulia, Luca), base Trap, 16 barre, 2 barre a testa:
// 01 la schermata prima della partita, 02 il «▶ Via», 03 il conto alla rovescia, 04 la griglia a metà, 05 il cambio di turno,
// 06 il riepilogo (tutte a 360x640 e 412x915), 07 il foglio di una barra fotogramma per fotogramma (l'orologio dell'audio fermato
// a ogni mezzo colpo), 08 il computer (1366x768). L'audio sul computer di prova è muto: si fa andare solo l'orologio.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8994), DOVE = arg.dove || "D:/SG-rime-prove/foto";
fs.mkdirSync(DOVE, { recursive: true });
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-rime");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--autoplay-policy=no-user-gesture-required"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1900, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => console.log("❗ errore pagina: " + e.message));
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("rime/prove.js");
      window.COPIONE.aiuti.pulisci();
    });
    const ev = (f, a) => page.evaluate(f, a);
    const dorme = ms => page.waitForTimeout(ms);
    // la foto del telefono a L×H (l'iframe in alto a sinistra, a grandezza vera)
    async function scatta(file, L, H) {
      await ev(([L, H]) => {
        const f = document.getElementById("tel-Paky");
        f.__vec = f.__vec || f.style.cssText;
        f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = H + "px"; f.style.zIndex = 9999;
        f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize"));
      }, [L, H]);
      await dorme(500);
      await page.screenshot({ path: path.join(DOVE, file + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
      console.log("📸 " + file);
    }
    async function due(file) { await scatta(file + "-360x640", 360, 640); await scatta(file + "-412x915", 412, 915); }
    // 1) fino alla schermata prima della partita (si ferma lì: window.__vai)
    await ev(async () => {
      window.__qui = false; window.__vai = false;
      await window.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" } });
      window.__entra = window.PROVE_rime.entra({ nomi: ["Paky", "Giulia", "Luca"], base: /Trap/, barre: 16, turno: /^2 barre$/, cat: /Serata/,
        prima: async () => { window.__qui = true; while (!window.__vai) await new Promise(r => setTimeout(r, 100)); } });
    });
    for (let i = 0; i < 100 && !(await ev(() => window.__qui)); i++) await dorme(200);
    await ev(() => { const P = window.finestra("Paky"); const s = P.document.createElement("style"); s.textContent = ".schermata{animation:none!important}"; P.document.head.appendChild(s); });
    await due("01-prima-della-partita");
    await ev(() => { window.__vai = true; });
    await ev(() => window.__entra);
    await dorme(800);
    await due("02-via");
    // via: l'orologio dell'audio va (muto)
    await ev(async () => {
      const P = window.finestra("Paky"); P.document.querySelector(".rime-via").click();
      await new Promise(r => setTimeout(r, 100));
      await P.AudioContext.prototype.resume.call(P.__rime.ctx);
    });
    const R = "window.finestra('Paky').__rime";
    async function fermaA(colpo) {   // aspetta il colpo (in colpi dall'inizio) e ferma l'orologio dell'audio lì
      return ev(async ([colpo]) => {
        const r = window.finestra("Paky").__rime;
        for (;;) { const bf = (r.ora() - r.M.T0) / r.M.spb; if (bf >= colpo) break; await new Promise(q => setTimeout(q, 2)); }
        await r.ctx.suspend();
        await new Promise(q => requestAnimationFrame(() => requestAnimationFrame(q)));
        return ((r.ora() - r.M.T0) / r.M.spb).toFixed(2);
      }, [colpo]);
    }
    async function riparti() { await ev(async () => { const r = window.finestra("Paky").__rime; await window.finestra("Paky").AudioContext.prototype.resume.call(r.ctx); }); }
    await fermaA(5.4); await due("03-conto-alla-rovescia"); await riparti();
    // il foglio di una barra: la prima con le parole, dopo le 2 d'attesa (colpi 8-12) a ogni mezzo colpo, a 360x640
    const fot = [];
    for (let k = 0; k <= 8; k++) {
      const b = await fermaA(8 + k * 0.5);
      const f = "07-barra-" + String(k).padStart(2, "0");
      await scatta(f, 360, 640); fot.push({ f, b });
      await riparti();
    }
    await fermaA(8 + 4 * 5 + 1.3); await due("04-griglia-a-meta"); await riparti();
    // il cambio di turno: Luca comincia alla barra 5 (2 a testa: Paky 1-2, Giulia 3-4, Luca 5-6) = colpo 4 + 16 → nome in grande al 19,5
    await fermaA(8 + 4 * 8 - 0.6); await due("05-cambio-turno"); await riparti();
    await ev(async () => { const P = window.finestra("Paky"); for (let i = 0; i < 400 && !P.document.querySelector(".rime-numeri"); i++) await new Promise(r => setTimeout(r, 250)); });
    await dorme(600);
    await due("06-riepilogo");
    // il foglio fotogramma per fotogramma
    const html = "<html><body style='margin:0;background:#111;color:#eee;font:14px sans-serif'><div style='display:flex;flex-wrap:wrap;gap:8px;padding:8px'>" +
      fot.map(x => "<div><img src='file:///" + path.join(DOVE, x.f + ".png").replace(/\\/g, "/") + "' style='width:240px'><div>colpo " + x.b + "</div></div>").join("") + "</div></body></html>";
    const fh = path.join(DOVE, "foglio-barra.html"); fs.writeFileSync(fh, html);
    const p2 = await ctx.newPage(); await p2.setViewportSize({ width: 1290, height: 1000 });
    await p2.goto("file:///" + fh.replace(/\\/g, "/")); await p2.waitForTimeout(400);
    await p2.screenshot({ path: path.join(DOVE, "07-foglio-barra.png"), fullPage: true }); await p2.close();
    console.log("📸 07-foglio-barra");
    // il computer: 1366x768 col mouse (una partita nuova, a metà)
    const pc = await browser.newContext({ viewport: { width: 1366, height: 768 }, serviceWorkers: "block" });
    const q = await pc.newPage();
    await q.goto(BASE + "/sw.js", { waitUntil: "load" });
    await q.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("rime/prove.js"); window.COPIONE.aiuti.pulisci();
      const P = await window.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" } });
      const f = P.frameElement; f.style.cssText = "position:absolute;left:0;top:0;width:1366px;height:768px;border:0";
      P.dispatchEvent(new P.Event("resize"));
      await window.PROVE_rime.entra({ nomi: ["Paky", "Giulia"], base: /Notte/, barre: 8, cat: /Calcio/ });
      P.document.querySelector(".rime-via").click();
      await new Promise(r => setTimeout(r, 100));
      await P.AudioContext.prototype.resume.call(P.__rime.ctx);
      const r = P.__rime; for (;;) { if ((r.ora() - r.M.T0) / r.M.spb >= 9.3) break; await new Promise(z => setTimeout(z, 5)); }
      await r.ctx.suspend(); await new Promise(z => setTimeout(z, 300));
    });
    await q.screenshot({ path: path.join(DOVE, "08-computer-1366x768.png") });
    console.log("📸 08-computer-1366x768");
    await pc.close();
    void R;
  } finally { await browser.close(); lascia(); }
})().catch(e => { console.log("❗ " + (e && e.stack || e)); lascia(); process.exit(1); });
