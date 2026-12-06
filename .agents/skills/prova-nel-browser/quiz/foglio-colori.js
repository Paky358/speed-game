// 🎨 La foto del foglio dei 29 colori del Quiz (foglio-colori.html), con lo stile vero del gioco.
// Uso: node foglio-colori.js --porta 8996 --file D:/SG-quiz-prove/grafica-c/29-colori.png [--per 6] [--k 0.5] [--h 780]
// Aspetta il suo turno nella fila delle prove (C:/Users/joetr/sg-strumenti/coda), come le altre foto.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8996), FILE = arg.file || path.join(__dirname, "29-colori.png");
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foglio-colori");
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
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1300, height: 900 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => console.log("❗ errore pagina: " + e.message));
    const q = new URLSearchParams({ per: arg.per || 6, k: arg.k || 0.5, h: arg.h || 780 });
    await page.goto(BASE + "/.agents/skills/prova-nel-browser/quiz/foglio-colori.html?" + q, { waitUntil: "load" });
    await page.waitForFunction(() => window.__foglioPronto && [].every.call(document.images, i => i.complete), null, { timeout: 20000 });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await page.waitForTimeout(400);
    const mancano = await page.evaluate(() => [].filter.call(document.images, i => !i.naturalWidth).map(i => i.src.split("/").pop()));
    if (mancano.length) console.log("❗ immagini che non arrivano: " + mancano.join(", "));
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    await (await page.$(".foglio")).screenshot({ path: FILE });
    console.log("📸 " + FILE);
  } finally { await browser.close(); lascia(); }
})().catch(e => { console.log("❗ " + (e.stack || e)); lascia(); process.exit(1); });
