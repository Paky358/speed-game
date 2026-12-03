// LE FOTO DEL «TIRA GIÙ PER RICARICARE» (3 dic 2026). Edge invisibile, uno strumento alla volta (stessa fila di prova.js).
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\ricarica\foto.js --porta 8988 --dove D:\SG-ricarica-prove
// (il server della copia acceso sulla porta). Fa girare lo scenario rgf (ricarica/prove.js): home, Sala, saletta e Tris a 360x780 e
// 360x640, la freccina a metà, lampone e la finestra; poi mette tutte le foto in due fogli (foglio-360x780.png, foglio-360x640.png).
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8988), DOVE = arg.dove || path.join(__dirname, "foto");
fs.mkdirSync(DOVE, { recursive: true });
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-ricarica");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const FATTE = [];
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => console.log("❗ errore pagina: " + e.message));
    await page.exposeFunction("__scatta", async (nome, L, H) => {
      await page.waitForTimeout(120);
      const file = path.join(DOVE, nome + ".png");
      await page.screenshot({ path: file, clip: { x: 0, y: 0, width: L, height: H } });
      FATTE.push(nome); console.log("📸 " + file);
    });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    const r = await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("ricarica/prove.js");
      let z = 10000;
      window.__scattaTira = async (w, nome) => {
        const f = [...document.querySelectorAll("iframe")].find(x => x.contentWindow === w);
        f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.zIndex = String(++z);
        await window.__scatta(nome, parseInt(f.style.width), parseInt(f.style.height));
      };
      return await window.COPIONE.prova("rgf");
    });
    console.log(JSON.stringify(r).slice(0, 600));
    // i fogli: per ogni misura tutte le foto in fila, col nome sotto
    for (const m of ["360x780", "360x640"]) {
      const lista = FATTE.filter(n => n.includes("-" + m + "-"));
      if (!lista.length) continue;
      const html = "<!doctype html><meta charset=utf-8><body style='margin:0;background:#05060e;font:600 13px system-ui;color:#cfd3ea'>" +
        "<div style='display:grid;grid-template-columns:repeat(3,360px);gap:14px;padding:14px'>" +
        lista.map(n => "<figure style='margin:0'><img src='file:///" + path.join(DOVE, n + ".png").replace(/\\/g, "/") + "' style='width:360px;display:block;border-radius:10px'><figcaption style='padding:5px 2px'>" + n.replace(/^\d-/, "").replace("-" + m + "-", " · ") + "</figcaption></figure>").join("") + "</div>";
      const fh = path.join(DOVE, "foglio-" + m + ".html"); fs.writeFileSync(fh, html);
      const p2 = await ctx.newPage(); await p2.setViewportSize({ width: 3 * 360 + 4 * 14, height: 800 });
      await p2.goto("file:///" + fh.replace(/\\/g, "/")); await p2.waitForTimeout(400);
      const out = path.join(DOVE, "foglio-" + m + ".png"); await p2.screenshot({ path: out, fullPage: true }); await p2.close();
      console.log("🗂️ " + out);
    }
  } finally { await browser.close(); lascia(); }
})();
