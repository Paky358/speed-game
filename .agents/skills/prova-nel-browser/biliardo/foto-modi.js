// 🎱 BILIARDO: le foto dei giochi nuovi (--gioco "Palla 9" --altre "Strette") (4 dic 2026). Edge invisibile, uno strumento alla volta (stessa fila di prova.js).
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\biliardo\foto.js --porta 8987 --dove D:\SG-biliardo-prove\gioco
//      [--mis 360x780,360x640,412x915] [--fine 1 = gioca fino alla fine per la foto della fine]
// Una partita contro il Bot come IL PAPPONE (profilo finto). Foto: l'apertura, la mira col dito (lente), l'effetto, la forza,
// la palla in mano, un tiro a metà, la fine.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8987), DOVE = arg.dove || "D:/SG-biliardo-prove/gioco";
const MIS = String(arg.mis || "360x780,360x640,412x915").split(",").map(s => s.split("x").map(Number));
fs.mkdirSync(DOVE, { recursive: true });
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-biliardo");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const dorme = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  const diario = [];
  try {
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 1600 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => diario.push("❗ errore pagina: " + e.message));
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      const tf = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(tf.split("// ===== ESEMPIO =====")[0]);
      const w = await window.apriTel("IL PAPPONE", { x: 0 });
      const f = document.getElementById("tel-IL PAPPONE"); f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.zIndex = 9999;
      const A = window.COPIONE.aiuti;
      const tess = await window.aspetta(() => A.tessera(w, "Biliardo"), 8000); tess.click(); await window.dorme(500);
      const bm = await window.aspetta(() => [].find.call(w.document.querySelectorAll(".modo-grande, button"), b => /Contro il Bot/.test(b.textContent)), 8000); bm.click(); await window.dorme(800);
    });
    const tel = () => page.evaluate(() => 0);
    async function misura(L, H) {
      await page.evaluate(async ([L, H]) => {
        const f = document.getElementById("tel-IL PAPPONE"); f.style.width = L + "px"; f.style.height = H + "px";
        const w = f.contentWindow; void w.document.documentElement.offsetHeight; w.dispatchEvent(new w.Event("resize")); await new Promise(r => setTimeout(r, 600));
      }, [L, H]);
    }
    async function foto(nome, L, H) { const f = path.join(DOVE, nome + "-" + L + "x" + H + ".png"); await page.screenshot({ path: f, clip: { x: 0, y: 0, width: L, height: H } }); console.log("📸 " + f); }
    async function fermo() { await page.waitForFunction(() => { const w = document.getElementById("tel-IL PAPPONE").contentWindow, s = w.__BI && w.__BI.stato(); return s && !s.anim && !s.attesa && (s.fase !== "gioco" || w.__BI.puoi()); }, null, { timeout: 90000 }); await dorme(400); }
    // un tiro di IL PAPPONE (bravo o scarso)
    async function tira(liv) { await page.evaluate(liv => new Promise(res => { const w = document.getElementById("tel-IL PAPPONE").contentWindow; w.__BI.pensa(liv, c => { w.__BI.tira(c); res(); }); }), liv); }
    const geo = () => page.evaluate(() => { const ui = document.getElementById("tel-IL PAPPONE").contentWindow.__BI.ui(); const g = ui.geo; const r = k => { const b = ui[k].getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2, b.width, b.height]; }; return { g, bar: r("bar"), effb: r("effb"), rot: r("rot"), st: ui.st }; });

    const [L0, H0] = MIS[0];
    // il ⚙️ con le scelte nuove (tutta la pagina, anche quello che scorre)
    await misura(L0, 1500); await dorme(400); await foto("0-impostazioni", L0, 1500);
    await misura(L0, H0);
    async function scegli(lista) { await page.evaluate(lista => { const w = document.getElementById("tel-IL PAPPONE").contentWindow;
      lista.forEach(t => { const c = [].find.call(w.document.querySelectorAll(".modo-chip"), b => { const x = b.querySelector(".mt"); return x && x.textContent.trim() === t && b.offsetParent; }); if (c) c.click(); }); }, lista); await dorme(300); }
    async function via() { await page.evaluate(async () => { const w = document.getElementById("tel-IL PAPPONE").contentWindow;
      for (let k = 0; k < 6 && !w.document.querySelector(".bi-scena"); k++) { const b = [].find.call(w.document.querySelectorAll(".schermata button"), x => /Comincia|Gioca|Inizia|Avanti|▶/.test(x.textContent) && !x.disabled); if (b) b.click(); await new Promise(r => setTimeout(r, 600)); }
      await new Promise(r => { const t = setInterval(() => { if (w.__BI && w.__BI.stato()) { clearInterval(t); r(); } }, 100); }); }); }
    const GIOCO = arg.gioco || "Palla 9", ALTRE = String(arg.altre || "Strette").split(",").filter(Boolean);
    await scegli([GIOCO].concat(ALTRE)); await via();
    await fermo(); for (const [L, H] of MIS) { await misura(L, H); await foto("1-" + GIOCO.replace(" ", "") + "-apertura", L, H); }
    await misura(L0, H0);
    for (let k = 0; k < 30; k++) {
      await fermo(); const s = await page.evaluate(() => document.getElementById("tel-IL PAPPONE").contentWindow.__BI.stato());
      if (s.fase !== "gioco") break;
      if (s.turno === 0 && !s.apertura && k >= 2) { await dorme(500); await foto("2-" + GIOCO.replace(" ", "") + "-mira", L0, H0); break; }
      if (s.turno === 0) await tira(k % 2 ? "medio" : "difficile");
    }
    const err = await page.evaluate(() => (document.getElementById("tel-IL PAPPONE").contentWindow.__err || []).filter(e => !/404|carte\/giochi|Failed to load/.test(e)));
    if (err.length) diario.push("❗ errori del telefono: " + err.slice(0, 4).join(" / "));
  } catch (e) { diario.push("❗ " + (e && e.stack || e)); }
  await browser.close();
  console.log(diario.join("\n") || "nessun errore");
  lascia();
})();
