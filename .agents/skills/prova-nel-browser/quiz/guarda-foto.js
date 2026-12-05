// LE FOTO DI CHI GUARDA di «💡 Il Quiz» (5 dic 2026, il Cervello: chi guarda col link vede anche il gioco dei malus). Edge invisibile,
// uno strumento alla volta (stessa fila di prova.js).
// Uso: node .agents/skills/prova-nel-browser/quiz/guarda-foto.js --porta 8993 --dove D:/SG-quiz-prove/melma/guarda
// (il server della copia acceso sulla porta). Online in 3 (Paky tiene la partita, Giulia, Luca) + Dina che guarda col link, i tempi lunghi;
// al risultato della 1ª domanda Paky tira la 🟢 Melma e Giulia le 💣 Bombe a Luca. Foto del telefono di Dina alla 2ª domanda: appena arriva
// (chi ha tirato a chi), poi quando Paky e Giulia hanno risposto (la ✓ sui loro punteggi, Luca no); e Luca per confronto. Scrive diario.txt.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8993), DOVE = arg.dove || path.join(__dirname, "foto-guarda");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-guarda");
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
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1900, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => scriviD("❗ errore pagina: " + e.message));
    page.on("console", m => { if (m.type() === "error" && !/vibrate|favicon|404/.test(m.text())) scriviD("❗ console: " + m.text().slice(0, 200)); });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("quiz/prove.js");
      window.COPIONE.aiuti.pulisci();
    });
    const ev = (f, a) => page.evaluate(f, a);
    const dorme = ms => page.waitForTimeout(ms);
    // il telefono n in alto a sinistra, grande L x H (resta lì)
    async function metti(n, L, H) {
      await ev(([n, L, H]) => {
        document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; });
        const f = document.getElementById("tel-" + n);
        f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = H + "px"; f.style.zIndex = 9999;
        f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize"));
      }, [n, L, H]);
      await dorme(500);
    }
    async function foto(file, L, H) { await page.screenshot({ path: path.join(DOVE, file + ".png"), clip: { x: 0, y: 0, width: L, height: H } }); scriviD("📸 " + file); }
    const finoA = async (f, ms) => { const t0 = Date.now(); for (;;) { const v = await ev(() => window.COPIONE.aiuti.vm(window.__C)); if (f(v)) return v; if (Date.now() - t0 > ms) throw new Error("attesa finita: " + JSON.stringify({ fase: v.fase, passo: v.passo, nd: v.nd })); await dorme(150); } };
    const idDi = n => ev(n => { const p = (window.COPIONE.aiuti.vm(window.__C).players || []).find(p => p.nome === n || (n === "Paky" && p.nome === "IL PAPPONE")); return p && p.id; }, n);
    const giusta = () => ev(() => { const h = window.finestra("Paky").__quizH(); return h && h.dom ? h.dom.g : null; });
    await ev(async () => {
      const X = window.PROVE_quiz; Object.assign(X.TEMPI, { voto: 2500, arg: 1500, arg1: 700, fermo: 40000, scende: 20000, ris: 3500 });
      const r = await X.stanza(["Giulia", "Luca"], 1); window.__C = r.C;
      await window.apriTel("Dina", { hash: "gioco=quiz&stanza=" + r.C + "&guarda=1", x: 555, prima: w => { w.__QUIZ_TEMPI = X.TEMPI; w.__QUIZ_GIRI = 1; } });
    });
    await dorme(1500);
    await ev(() => window.PROVE_quiz.comincia(window.__C, window.finestra("Paky")));
    for (const [n, t] of [["Paky", ["melma", "tarlo", "giostra", "fretta"]], ["Giulia", ["bombe", "tarlo", "giostra", "specchio"]], ["Luca", ["tarlo", "fretta", "giostra", "specchio"]]]) {
      const id = await idDi(n); await ev(([id, t]) => window.finestra("Paky").__quizMani(id, t), [id, t]);
    }
    await dorme(600);
    await ev(() => ["Paky", "Giulia", "Luca"].forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)));
    await finoA(v => v.passo === "domanda" && v.dom && v.nd === 1, 15000);
    let g = await giusta();
    await ev(g => ["Paky", "Giulia", "Luca"].forEach(n => window.PROVE_quiz.rispondi(window.finestra(n), g)), g);
    await finoA(v => v.passo === "risultato", 15000);
    scriviD("🎯 Paky → Luca melma: " + ((await ev(() => window.PROVE_quiz.tira(window.finestra("Paky"), "melma", "Luca"))) || "ok"));
    scriviD("🎯 Giulia → Luca bombe: " + ((await ev(() => window.PROVE_quiz.tira(window.finestra("Giulia"), "bombe", "Luca"))) || "ok"));
    await metti("Dina", 360, 780);
    await finoA(v => v.passo === "domanda" && v.dom && v.nd === 2, 15000);
    await dorme(700); await foto("1-guarda-chi-tira", 360, 780);
    g = await giusta();
    await ev(g => ["Paky", "Giulia"].forEach(n => window.PROVE_quiz.rispondi(window.finestra(n), g)), g);
    await dorme(2600); await foto("2-guarda-chi-ha-risposto", 360, 780);
    await metti("Luca", 360, 780); await foto("3-luca-che-gioca", 360, 780);
    const st = await ev(() => { const w = window.finestra("Dina"); return { ok: [].map.call(w.document.querySelectorAll(".quiz-chip"), c => (c.querySelector(".nm") || {}).textContent + ":" + (c.querySelector(".ok") && c.querySelector(".ok").offsetParent ? "✓" : "-")).join(" "), tiri: (w.document.querySelector(".quiz-avviso") || {}).textContent }; });
    scriviD("👀 Dina: " + JSON.stringify(st));
  } catch (e) { scriviD("❗ " + (e && e.stack || e)); }
  finally { await browser.close(); lascia(); }
})();
