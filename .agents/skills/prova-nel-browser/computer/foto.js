// Foto di Revel House sul computer. Uso: node foto.js --porta 8972 --dove D:/SG-computer-prove/prima [--mis 1366x768,1280x800]
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8972), DOVE = arg.dove || "D:/SG-computer-prove/foto";
const MIS = (arg.mis || "1366x768,1280x800,1920x1080").split(",").map(s => s.split("x").map(Number));
const SCENE = (arg.scene || "home,come,scopa,hockey,saletta").split(",");
fs.mkdirSync(DOVE, { recursive: true });
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-computer");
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
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1940, height: 1100 }, deviceScaleFactor: 1, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => console.log("❗ errore pagina: " + e.message));
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s); const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]);
      window.COPIONE.aiuti.pulisci();
    });
    const ev = (f, a) => page.evaluate(f, a), dorme = ms => page.waitForTimeout(ms);
    for (const [L, H] of MIS) {
      const nome = "Pc" + L;
      await ev(async ([n, L, H]) => {
        document.querySelectorAll("iframe").forEach(f => f.remove());
        const w = await apriTel(n, { x: 0 });
        const f = document.getElementById("tel-" + n);
        f.style.cssText = "position:absolute;left:0;top:0;border:0;background:#000;transform:none;width:" + L + "px;height:" + H + "px;z-index:9";
        w.dispatchEvent(new w.Event("resize"));
      }, [nome, L, H]);
      await dorme(1500);
      const foto = async (scena) => { await dorme(900); await page.screenshot({ path: path.join(DOVE, scena + "-" + L + "x" + H + ".png"), clip: { x: 0, y: 0, width: L, height: H } }); console.log("📸 " + scena + " " + L + "x" + H); };
      const W = () => ev(n => !!document.getElementById("tel-" + n), nome);
      const clic = (re, sel) => ev(([n, src, fl, sel]) => { const w = document.getElementById("tel-" + n).contentWindow; return clicca(w, new RegExp(src, fl), sel); }, [nome, re.source, re.flags, sel || null]);
      const tess = id => ev(([n, id]) => { const w = document.getElementById("tel-" + n).contentWindow; const t = w.document.querySelector('.tessera[data-gioco="' + id + '"]'); if (t) { t.scrollIntoView(); t.click(); return true; } return false; }, [nome, id]);
      const casa = () => ev(n => { const w = document.getElementById("tel-" + n).contentWindow; w.location.hash = ""; w.SG.home ? w.SG.home() : w.location.reload(); }, nome);
      try {
        if (SCENE.includes("home")) await foto("home");
        if (SCENE.includes("come") || SCENE.includes("scopa")) {
          await tess("scopa"); await dorme(1500);
          if (SCENE.includes("come")) await foto("come-scopa");
          if (SCENE.includes("scopa")) {
            await clic(/Contro il Bot/); await dorme(1800);
            await clic(/Gioca|Via|Comincia|Inizia/); await dorme(3000);
            await foto("scopa-bot");
          }
        }
        if (SCENE.includes("hockey")) {
          await ev(async ([n, L, H]) => { const w = await apriTel(n, { x: 0 }); const f = document.getElementById("tel-" + n); f.style.cssText = "position:absolute;left:0;top:0;border:0;background:#000;transform:none;width:" + L + "px;height:" + H + "px;z-index:9"; w.dispatchEvent(new w.Event("resize")); }, [nome, L, H]);
          await dorme(1500);
          await tess("hockey"); await dorme(1500);
          await clic(/Contro il Bot/); await dorme(1800);
          await clic(/Gioca|Via|Comincia|Inizia/); await dorme(3500);
          await foto("hockey");
        }
        if (SCENE.includes("saletta")) {
          await ev(async ([n, L, H]) => { const w = await apriTel(n, { x: 0, salaSempre: true }); const f = document.getElementById("tel-" + n); f.style.cssText = "position:absolute;left:0;top:0;border:0;background:#000;transform:none;width:" + L + "px;height:" + H + "px;z-index:9"; w.dispatchEvent(new w.Event("resize")); }, [nome, L, H]);
          await dorme(1500);
          await tess("scopa"); await dorme(1500);
          await clic(/^\W*Online/); await dorme(3500);
          await foto("saletta");
        }
      } catch (e) { console.log("❗ " + L + "x" + H + ": " + e.message); }
    }
  } finally { await browser.close(); lascia(); }
})();
