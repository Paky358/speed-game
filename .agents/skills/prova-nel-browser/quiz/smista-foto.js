// LE FOTO DELLO 🔀 SMISTAMENTO di «💡 Il Quiz» (8 dic 2026, la sfida a sorpresa a metà partita). Edge invisibile, uno strumento alla
// volta (stessa fila di prova.js). Online in 3 (Paky tiene la partita, Giulia, Luca) + Dina che guarda col link; Giulia e Luca smistano
// da soli (Giulia una parola ogni 1,4 s, Luca ogni 2,1 s, ogni tanto sbagliano).
// Uso: node .agents/skills/prova-nel-browser/quiz/smista-foto.js --porta 8996 --dove D:/SG-quiz-prove/smista/foto [--tema calcant] [--misura 1]
//   s1-stacco · s2-gioco (la prima parola, col «👆 Trascina…») · s3-trascina (Paky col dito fermo a metà) · s3b-vola (appena lasciata) ·
//   s4-guarda (Dina) · s5-risultati (Paky) · s6-risultati-guarda (Dina), a 360x780 e 360x640 (s3 e s3b una per misura, rifatte) ·
//   c1-computer (Giulia a 1280x800, col mouse: «🖱️ Trascina col mouse o usa le frecce»).
//   --misura 1: col computer rallentato ×4 Paky trascina 6 parole col dito (un movimento ogni 16 ms): fotogrammi lunghi e il più lungo.
// I telefoni fanno finta di avere il dito (pointer:fine falso), Giulia il mouse. Scrive diario.txt.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8996), DOVE = arg.dove || path.join(__dirname, "foto-smista"), TEMA = arg.tema || "calcant";
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-smista");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
// i tempi delle foto: la sfida lunga abbastanza per fotografare tutto
const TF = { voto: 2500, tutti: 300, luce: 800, vince: 400, arg: 1500, arg1: 800, fermo: 1500, scende: 3000, fermoF: 1500, scendeF: 2500, grazia: 700,
  ris: 1500, ris3: 600, fumo: 900, poteri: 2500, poteriTutti: 300, smIntro: 7000, smSec: arg.misura ? 45000 : 0, smRis: 15000 };
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1900, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => scriviD("❗ errore pagina: " + e.message));
    page.on("console", m => { if (m.type() === "error" && !/vibrate|favicon|404/.test(m.text())) scriviD("❗ console: " + m.text().slice(0, 200)); });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async ([TF, TEMA]) => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("quiz/prove.js"); await window.COPIONE.carica("quiz/smista.js");
      window.COPIONE.aiuti.pulisci();
      const X = window.PROVE_quiz; Object.assign(X.TEMPI, TF);
      const mano = mouse => w => {   // (il dito o il mouse: il gioco guarda «pointer:fine»)
        const orig = w.matchMedia.bind(w);
        w.matchMedia = q => /pointer\s*:\s*fine/.test(q) ? { matches: !!mouse, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} } : orig(q);
      };
      const prima = (extra, mouse) => w => { X.prima(2, 1)(w); mano(mouse)(w); if (extra) extra(w); };
      const P = await window.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima: prima(w => { w.__quizSmTema = TEMA; }) });
      const C = window.__C = await window.apriStanza(P, "Il Quiz");
      await window.apriTel("Giulia", { hash: "gioco=quiz&stanza=" + C, x: 185, prima: prima(null, true) });
      await window.apriTel("Luca", { hash: "gioco=quiz&stanza=" + C, x: 370, prima: prima() });
      await window.aspetta(() => (window.COPIONE.aiuti.vm(C).players || []).length >= 3, 8000);
      await window.apriTel("Dina", { hash: "gioco=quiz&stanza=" + C + "&guarda=1", x: 555, prima: prima() });
      await X.comincia(C, P);
      const vm = () => window.COPIONE.aiuti.vm(C);
      async function bot(n, ogni, bravo) {   // (smista da solo finché dura la sfida)
        while (vm().passo === "smista") {
          await window.dorme(ogni * (0.75 + Math.random() * 0.5));
          if (!window.__via) continue;
          const g = X.sm.giusto(C, n); if (g == null) continue;
          X.sm.trascina(window.finestra(n), Math.random() < bravo ? g : 1 - g);
        }
      }
      let partiti = false;
      window.__gioco = X.sm.giocaSm(C, async v => {
        if (v.passo === "smista" && !partiti) { partiti = true; bot("Giulia", 1400, 0.85); bot("Luca", 2100, 0.7); }
      }).catch(e => { window.__errGioco = String(e && e.message || e); });
    }, [TF, TEMA]);
    const ev = (f, a) => page.evaluate(f, a);
    const dorme = ms => page.waitForTimeout(ms);
    async function metti(n, L, H) {
      await ev(([n, L, H]) => {
        document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; });
        const f = document.getElementById("tel-" + n);
        f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = H + "px"; f.style.zIndex = 9999;
        f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize"));
      }, [n, L, H]);
      await dorme(450);
    }
    const scatta = (nome, L, H) => page.screenshot({ path: path.join(DOVE, nome + "-" + (L === 360 ? H : L + "x" + H) + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
    async function due(n, nome) { for (const H of [780, 640]) { await metti(n, 360, H); await scatta(nome, 360, H); } scriviD("📸 " + nome); }
    const passo = () => ev(() => window.COPIONE.aiuti.vm(window.__C).passo);
    const finoA = async (p, ms) => { const t0 = Date.now(); for (;;) { const x = await passo(); if (x === p) return; if (Date.now() - t0 > ms) throw new Error("non arriva «" + p + "» (siamo a «" + x + "»)"); await dorme(100); } };
    const t0 = Date.now();
    await finoA("smIntro", 90000);
    scriviD("🔀 stacco dopo " + Math.round((Date.now() - t0) / 1000) + " s");
    await dorme(1600); await due("Paky", "s1-stacco");
    await finoA("smista", 15000);
    await dorme(500); await due("Paky", "s2-gioco");
    await metti("Giulia", 1280, 800); await scatta("c1-computer", 1280, 800); scriviD("📸 c1-computer");
    await ev(() => { window.__via = true; });
    await ev(async () => { await window.PROVE_quiz.sm.fai(window.__C, "Paky", 3, 0); });
    for (const H of [780, 640]) {   // ✋ il dito fermo a metà, poi lasciata (vola via)
      await metti("Paky", 360, H);
      await ev(() => { const X = window.PROVE_quiz, g = X.sm.giusto(window.__C, "Paky"); window.__lascia = X.sm.tieni(window.finestra("Paky"), g, 0.3); });
      await dorme(160); await scatta("s3-trascina", 360, H);
      await ev(() => { if (window.__lascia) window.__lascia(); });
      await dorme(110); await scatta("s3b-vola", 360, H);
      await dorme(500);
    }
    scriviD("📸 s3-trascina, s3b-vola");
    await ev(async () => { await window.PROVE_quiz.sm.fai(window.__C, "Paky", 3, 1); });
    await dorme(2500); await due("Dina", "s4-guarda");
    if (arg.misura) {   // ⏱️ i fotogrammi col computer rallentato ×4, Paky trascina col dito
      await metti("Paky", 360, 780);
      const cdp = await ctx.newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      const r = await ev(async () => {
        const X = window.PROVE_quiz, w = window.finestra("Paky"), fr = [];
        let vai = true, ul = w.performance.now();
        w.requestAnimationFrame(function f(t) { fr.push(t - ul); ul = t; if (vai) w.requestAnimationFrame(f); });
        const tm = ms => new Promise(r => w.setTimeout(r, ms));
        let fatte = 0;
        for (let k = 0; k < 6; k++) {
          const c = X.sm.fronte(w); if (!c) break;
          const g = X.sm.giusto(window.__C, "Paky"), rr = c.getBoundingClientRect(), x = rr.left + rr.width / 2, y = rr.top + rr.height / 2, dx = (g ? 1 : -1) * rr.width * 0.7;
          const e = (t, xx) => c.dispatchEvent(new w.PointerEvent(t, { pointerId: 5, bubbles: true, cancelable: true, clientX: xx, clientY: y, pointerType: "touch", isPrimary: true }));
          e("pointerdown", x);
          for (let i = 1; i <= 14; i++) { await tm(16); e("pointermove", x + dx * i / 14); }
          e("pointerup", x + dx); fatte++;
          await tm(350);
        }
        vai = false; await tm(50);
        const v = fr.slice(2).sort((a, b) => a - b);
        return { fatte, n: v.length, lunghi: v.filter(x => x > 34).length, max: Math.round(v[v.length - 1] || 0), med: Math.round(v[Math.floor(v.length / 2)] || 0) };
      });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
      scriviD("⏱️ computer ×4, " + r.fatte + " parole col dito: " + r.n + " fotogrammi, " + r.lunghi + " oltre 34 ms, il più lungo " + r.max + " ms, a metà " + r.med + " ms");
    }
    await finoA("smRis", 60000);
    await dorme(1400); await due("Paky", "s5-risultati"); await due("Dina", "s6-risultati-guarda");
    const err = await ev(() => window.__errGioco || ""); if (err) scriviD("❗ il giro della prova: " + err);
    scriviD("✅ fatto in " + Math.round((Date.now() - t0) / 1000) + " s");
  } catch (e) { scriviD("❌ " + (e && e.stack || e)); process.exitCode = 1; }
  finally { await browser.close(); lascia(); }
})();
