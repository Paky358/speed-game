// La Mini Asta sul COMPUTER (8 dic 2026, «💻 Tutti i giochi belli sul computer»): foto dell'asta (stadio con le squadre) e della giornata
// sul telefono di Paky grande come lo schermo del computer. Usa asta-grafica/provini.js (PV.prepara) come dopo7.js.
// Uso: node asta-pc.js --porta 8981 --dove D:\cartella --n 2|4|6|8 --mis 1920x1080 [--largo]
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) arg[process.argv[i].slice(2)] = process.argv[i + 1] && !process.argv[i + 1].startsWith("--") ? process.argv[i + 1] : true;
const BASE = "http://localhost:" + (arg.porta || 8981), DOVE = arg.dove || path.join(__dirname, "asta-pc"), N = +(arg.n || 4);
const MIS = String(arg.mis || "1920x1080").split("x").map(Number), LW = MIS[0], LH = MIS[1], TAG = N + "-" + LW + "x" + LH + "-";
fs.mkdirSync(DOVE, { recursive: true });
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto");
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    await new Promise(r => setTimeout(r, 2000));
  }
}
const AGGANCI = [["R.campoBox = palco(el, R);", "window.__RIV = R; window.__PV = { coloriSquadra: coloriSquadra, maglia: maglia, srcAv: srcAv, cfgDi: cfgDi }; R.campoBox = palco(el, R);"]];
const NOMI = ["Paky", "Giulia", "Luca", "Marta", "Ciro", "Sara", "Tonino", "Francesca", "Gino", "Lia", "Rocco", "Nadia"].slice(0, N);
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-features=IntensiveWakeUpThrottling,CalculateNativeWinOcclusion", "--autoplay-policy=no-user-gesture-required"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: Math.max(1600, LW), height: Math.max(1000, LH) }, deviceScaleFactor: 1, serviceWorkers: "block" });
    await ctx.route(/\/js\/games\/asta\.js/, async (route) => {
      const r = await route.fetch(); let s = await r.text();
      for (const [a, b] of AGGANCI) { if (s.indexOf(a) < 0) console.log("⚠️ aggancio non trovato: " + a.slice(0, 60)); s = s.split(a).join(b); }
      await route.fulfill({ status: 200, body: s, headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" } });
    });
    if (arg.largo) await ctx.addInitScript("window.__pcLargo = true;");
    const page = await ctx.newPage();
    page.on("pageerror", e => console.log("errore pagina: " + e.message));
    page.on("console", m => { if (m.type() === "error") console.log("console: " + m.text().slice(0, 300)); });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async (o) => {
      window.__PV_NOMI = o.nomi; window.__PV_W = o.w; window.__PV_H = o.h; if (o.largo) window.__pcLargo = true;
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("preferiti/asta.js"); await window.COPIONE.carica("asta-grafica/provini.js");
    }, { nomi: NOMI, w: LW, h: LH, largo: !!arg.largo });
    const ev = (f, a) => page.evaluate(f, a);
    async function scatta(nome) { await page.waitForTimeout(400); await page.screenshot({ path: path.join(DOVE, TAG + nome + ".png"), clip: { x: 0, y: 0, width: LW, height: LH } }); console.log("📸 " + TAG + nome); }
    // il telefono di Paky già grande dall'inizio (PV.prepara lo ingrandisce solo dopo la saletta)
    console.log(await ev(() => window.PV.prepara("asta")));
    await ev(() => { const w = window.PV.w(); if (window.__pcLargo) w.__pcLargo = true; });
    await scatta("a-asta");
    console.log(await ev(() => window.PV.prepara()));
    await page.waitForTimeout(1500); await scatta("b-giornata");
    await ev(() => window.PV.veloce && window.PV.veloce());
    for (const [cond, nome] of [["azione", "c-azione"], ["gol", "d-gol"]]) {
      const r = await ev(c => window.PV.aspetta ? window.PV.aspetta(c, 200000) : "NO aspetta", cond); console.log(nome + ": " + r); if (/^NO/.test(r)) continue;
      await scatta(nome); await ev(() => window.PV.riparti()); await page.waitForTimeout(2500);
    }
    const r2 = await ev(() => window.PV.aspetta("pagella", 300000)); console.log("pagella: " + r2); if (!/^NO/.test(r2)) await scatta("e-pagelle"); await ev(() => window.PV.riparti());
    await ev(() => window.PV.salta()); await page.waitForTimeout(3500); await scatta("f-podio");
    console.log("FATTO");
  } finally { await browser.close().catch(() => {}); lascia(); }
})().catch(e => { console.log("NO: " + (e && e.stack || e)); lascia(); process.exit(1); });
