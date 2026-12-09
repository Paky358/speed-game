// LE FOTO DELLE COLONNE dell'🔗 Abbinamento coi nomi più lunghi (9 dic 2026, il ritocco «le parole troppo attaccate»). Edge invisibile, uno
// strumento alla volta (stessa fila di prova.js). Online in 4: ognuno col SUO telefono di una misura fissa dall'inizio (Paky 360x640, Luca
// 360x780, Giulia 412x915, Marco il computer 1280x800 col mouse). Chi tiene la partita, durante lo stacco, mette nelle prime 5 coppie di
// TUTTI le cinque coppie scelte (le più lunghe del tema): si vede se ci stanno.
// Uso: node .agents/skills/prova-nel-browser/quiz/abbina-colonne.js --porta 8996 --dove D:/SG-quiz-prove/abbina/colonne --nome prima --scena squadre
//   per ogni telefono: <nome>-<scena>-<misura>-a (le colonne pulite) e -b (una coppia giusta e una sbagliata, ancora rossa); nel diario:
//   quanto è largo il corridoio, se una linea passa sopra una carta, se una scritta esce dalla carta o va su più di due righe.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8996), DOVE = arg.dove || path.join(__dirname, "foto-colonne"), NOME = arg.nome || "foto", SCENA = arg.scena || "squadre";
const SCENE = {
  squadre: ["Sambenedettese", "Juve Stabia", "Virtus Francavilla", "Pro Sesto", "Pergolettese"],
  libri: ["Il ritratto di Dorian Gray", "Va' dove ti porta il cuore", "Le avventure di Pinocchio", "Uno, nessuno e centomila", "I tre moschettieri"],
  piatti: ["Prosciutto di San Daniele", "Bistecca alla fiorentina", "Spaghetti alla chitarra", "Saltimbocca alla romana", "Tortellini"],
};
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-colonne");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const TF = { voto: 2500, tutti: 300, luce: 800, vince: 400, arg: 1500, arg1: 800, fermo: 1500, scende: 3000, fermoF: 1500, scendeF: 2500, grazia: 700,
  ris: 1500, ris3: 600, fumo: 900, poteri: 2500, poteriTutti: 300, abIntro: 6000, abSec: 90000, abRis: 4000 };
const TEL = [["Paky", 360, 640], ["Luca", 360, 780], ["Giulia", 412, 915], ["Marco", 1280, 800]];
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1900, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => scriviD("❗ errore pagina: " + e.message));
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    const ev = (f, a) => page.evaluate(f, a);
    const dorme = ms => page.waitForTimeout(ms);
    await ev(async ([TF, TEMA, PRIME, TEL]) => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("quiz/prove.js"); await window.COPIONE.carica("quiz/smista.js"); await window.COPIONE.carica("quiz/abbina.js");
      window.COPIONE.aiuti.pulisci();
      const X = window.PROVE_quiz; Object.assign(X.TEMPI, TF);
      const mano = mouse => w => {
        const orig = w.matchMedia.bind(w);
        w.matchMedia = q => /pointer\s*:\s*fine/.test(q) ? { matches: !!mouse, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} } : orig(q);
      };
      const prima = (extra, mouse) => w => { X.prima(2, false)(w); w.__QUIZ_ABBINA = 1; mano(mouse)(w); if (extra) extra(w); };
      const P = await window.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima: prima(w => { w.__quizAbTema = TEMA; }) });
      const C = window.__C = await window.apriStanza(P, "Il Quiz");
      for (const n of ["Luca", "Giulia", "Marco"]) await window.apriTel(n, { hash: "gioco=quiz&stanza=" + C, x: 185, prima: prima(null, n === "Marco") });
      await window.aspetta(() => (window.COPIONE.aiuti.vm(C).players || []).length >= 4, 8000);
      // ogni telefono la sua misura, dall'inizio
      TEL.forEach(([n, L, H]) => { const f = document.getElementById("tel-" + n); f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = H + "px"; f.style.visibility = "hidden"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); });
      await X.comincia(C, P);
      // durante lo stacco: le prime 5 coppie di tutti = quelle scelte
      const vm = () => window.COPIONE.aiuti.vm(C);
      window.__gioco = X.gioca(C, { altro: async v => {
        if (v.passo !== "abIntro" || window.__forzato) return;
        window.__forzato = 1;
        const H = P.__quizH(), t = (P.SG_QUIZ_ABBINA || []).filter(x => x.id === TEMA)[0];
        const prime = PRIME.map(a => t.p.findIndex(c => c[0] === a)).filter(i => i >= 0);
        const ka = {}, kb = {}; prime.forEach(i => { ka[t.p[i][0]] = kb[t.p[i][1]] = 1; });
        const resto = t.p.map((c, i) => i).filter(i => prime.indexOf(i) < 0 && !ka[t.p[i][0]] && !kb[t.p[i][1]] && (ka[t.p[i][0]] = kb[t.p[i][1]] = 1)).slice(0, 20);
        H.ab.par = prime.concat(resto);
        Object.keys(H.ab.ord).forEach(id => { const o = []; for (let i = 0; i < H.ab.par.length; i++) o.push(i); H.ab.ord[id] = o; });
        window.__prime = prime.length;
      } }).catch(e => { window.__errGioco = String(e && e.message || e); });
    }, [TF, SCENA === "squadre" ? "squadre" : SCENA, SCENE[SCENA], TEL]);
    const passo = () => ev(() => window.COPIONE.aiuti.vm(window.__C).passo);
    const finoA = async (p, ms) => { const t0 = Date.now(); for (;;) { const x = await passo(); if (x === p) return; if (Date.now() - t0 > ms) throw new Error("non arriva «" + p + "» (siamo a «" + x + "»)"); await dorme(100); } };
    await finoA("abbina", 90000);
    scriviD("— " + NOME + " · " + SCENA + " (coppie forzate: " + await ev(() => window.__prime) + ")");
    await dorme(900);
    // le misure: corridoio, linee sopra le carte, scritte che escono o vanno su più di 2 righe
    const misura = n => ev(n => {
      const w = window.finestra(n), d = w.document, gr = [].filter.call(d.querySelectorAll(".quiz-vab.on .quiz-abgr"), g => !g.classList.contains("esce"))[0];
      if (!gr) return "niente colonne";
      const ps = [].slice.call(gr.querySelectorAll(".quiz-abp")), sx = ps.filter(b => b.classList.contains("sx")), dx = ps.filter(b => b.classList.contains("dx"));
      const rs = sx[0].getBoundingClientRect(), rd = dx[0].getBoundingClientRect(), L = w.innerWidth;
      const corr = Math.round(rd.left - rs.right), alti = ps.map(b => Math.round(b.getBoundingClientRect().height)), spazio = Math.round(sx[1].getBoundingClientRect().top - sx[0].getBoundingClientRect().bottom);
      const male = [];
      ps.forEach(b => {
        const t = b.querySelector(".tx"), cs = w.getComputedStyle(t), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.14, righe = Math.round(t.offsetHeight / lh);
        if (t.scrollWidth > b.clientWidth || t.offsetHeight > b.clientHeight) male.push("«" + t.textContent + "» esce dalla carta");
        if (righe > 2) male.push("«" + t.textContent + "» su " + righe + " righe");
      });
      [].forEach.call(gr.querySelectorAll(".quiz-abl"), l => {
        if (!l.__a) return;
        const a = l.__a.getBoundingClientRect(), b = l.__d.getBoundingClientRect(), x1 = a.right, y1 = a.top + a.height / 2, x2 = b.left, y2 = b.top + b.height / 2;
        for (let k = 1; k < 20; k++) {
          const x = x1 + (x2 - x1) * k / 20, y = y1 + (y2 - y1) * k / 20;
          ps.forEach(p => { if (p === l.__a || p === l.__d) return; const r = p.getBoundingClientRect(); if (x > r.left + 1 && x < r.right - 1 && y > r.top + 1 && y < r.bottom - 1) male.push("una linea passa sopra «" + p.textContent.trim() + "»"); });
        }
      });
      const fs = ps.map(b => parseFloat(w.getComputedStyle(b.querySelector(".tx")).fontSize));
      return "corridoio " + corr + " px su " + L + " (" + Math.round(corr / L * 100) + "%) · carte " + Math.round(rs.width) + " px, alte " + Math.min(...alti) + "-" + Math.max(...alti) + " px, " + spazio + " px tra una e l'altra · scritte " + Math.min(...fs).toFixed(1) + "-" + Math.max(...fs).toFixed(1) + " px" + (male.length ? " · ❗ " + [...new Set(male)].join(" / ") : " · ✅ niente esce, niente sotto le linee");
    }, n);
    async function scatta(n, L, H, suff) {
      await ev(n => document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; f.style.zIndex = f.id === "tel-" + n ? 9999 : 1; }), n);
      await dorme(120);
      await page.screenshot({ path: path.join(DOVE, NOME + "-" + SCENA + "-" + L + "x" + H + "-" + suff + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
    }
    for (const [n, L, H] of TEL) { await scatta(n, L, H, "a"); scriviD(n + " " + L + "x" + H + " pulite: " + await misura(n)); }
    for (const [n, L, H] of TEL) {
      await ev(n => { const X = window.PROVE_quiz, w = window.finestra(n); X.ab.unisci(w, true); }, n);
      await dorme(450);
      await ev(n => { const X = window.PROVE_quiz, w = window.finestra(n); X.ab.unisci(w, false); }, n);
      await dorme(200);
      const m = await misura(n);
      await scatta(n, L, H, "b");
      scriviD(n + " " + L + "x" + H + " con le linee: " + m);
    }
    const err = await ev(() => window.__errGioco || ""); if (err) scriviD("❗ il giro della prova: " + err);
  } catch (e) { scriviD("❌ " + (e && e.stack || e)); process.exitCode = 1; }
  finally { await browser.close(); lascia(); }
})();
