// 👥 (21 dic 2026, il proprietario: «quando molte persone scelgono una categoria si bugga graficamente e i nomi e la categoria vanno fuori scala»)
//   le foto a grandezza vera del Quiz in tanti: il voto della categoria (tutti sulla stessa, in due gruppi, in tre), la categoria che vince,
//   l'annuncio, la domanda con chi ha risposto, il risultato con tutti sulla stessa risposta, i poteri tirati tutti insieme, chi aspetta.
//   Nomi di 20 lettere e con le emoji, le due categorie col nome più lungo. A ogni foto il diario dice cosa esce, si tocca o si taglia.
//   node tanti-foto.js --porta 8995 --dove <cartella> [--n 2,6,12] [--quiz <un quiz.js di prima>] [--solo voto]
//   (il gioco è fino a 10: il 12 si prova alzando il limite solo qui dentro)
const fs = require("fs"), path = require("path");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; process.argv.slice(2).forEach((a, i, L) => { if (a.startsWith("--")) arg[a.slice(2)] = L[i + 1] && !L[i + 1].startsWith("--") ? L[i + 1] : true; });
const BASE = "http://localhost:" + (arg.porta || 8995), DOVE = arg.dove || path.join(__dirname, "foto-tanti");
const QUIZ = arg.quiz || path.join(__dirname, "../../../../js/games/quiz.js");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt"); fs.writeFileSync(DIARIO, "");
const scriviD = r => { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); };
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
const vivo = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } };
process.on("exit", () => { if (mioLock) try { fs.unlinkSync(mioLock); } catch (e) {} }); process.on("SIGINT", () => process.exit(130));
async function turno() {   // una prova alla volta su tutto il PC
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-tanti");
  for (let detto = false; ;) {
    const v = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => vivo(+f.split("-")[1].split(".")[0]));
    if (v[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + v[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const NOMI = ["IL PAPPONE", "Mariantonietta Bruni", "Luca 🦊", "Dina", "Marco Antonio 🎸", "Sara", "Teo", "Francescopaolo77", "Bea", "Giovannibattista Re", "Ugo 🍕🍕", "Elisabetta"];
const MIS = [[360, 640], [412, 915], [1366, 768]];
const T = { voto: 600000, tutti: 600000, luce: 700, vince: 25000, arg: 25000, arg1: 25000, fermo: 60000, scende: 60000, fermoF: 60000, scendeF: 60000, grazia: 700, ris: 26000, ris3: 26000, fumo: 1500, poteri: 600000, poteriTutti: 25000, scrivi: 2 };
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  let guai = 0;
  try {
    const page = await (await browser.newContext({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" })).newPage();
    let src = fs.readFileSync(QUIZ, "utf8"); const n0 = src.length;
    src = src.replace("MIN = 2, MAX = 10;", "MIN = 2, MAX = 12;").replace("H.opz = opz;", 'opz = ["corpo", "tecnologia", "calcio"]; H.opz = opz;');
    const n1 = src.length; src = src.replace(/TM\.tutti\)/g, "window.__TUTTI || TM.tutti)");   // (la scelta parte quando lo dice il copione)
    if (src.length <= n0 || src.length <= n1) throw new Error("non trovo dove alzare il limite o scegliere le categorie");
    await page.route(/\/js\/games\/quiz\.js/, r => r.fulfill({ status: 200, contentType: "application/javascript; charset=utf-8", body: src }));
    page.on("pageerror", e => scriviD("❗ errore pagina: " + e.message));
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => { (0, eval)(await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text()); await window.COPIONE.carica("quiz/prove.js"); });
    const ev = (f, a) => page.evaluate(f, a), dorme = ms => page.waitForTimeout(ms);
    const passo = () => ev(() => window.finestra("T0").__quizH().passo);
    const finoA = async (p, ms) => { const t0 = Date.now(); while (await passo() !== p) { if (Date.now() - t0 > (ms || 30000)) throw new Error("aspettavo " + p + ", siamo a " + await passo()); await dorme(80); } };
    // cosa esce, si tocca o si taglia nella schermata del telefono n
    const controlla = n => ev(n => {
      const w = window.finestra(n), d = w.document, W = d.documentElement.clientWidth, H = d.documentElement.clientHeight, out = [];
      const vis = e => e.offsetParent !== null && w.getComputedStyle(e).visibility !== "hidden" && +w.getComputedStyle(e).opacity > 0.05;
      const nome = e => "«" + e.textContent.replace(/\s+/g, " ").trim().slice(0, 40) + "»";
      const riq = e => { const s = d.createRange(); s.selectNodeContents(e); const r = s.getBoundingClientRect(); return r.width ? r : e.getBoundingClientRect(); };
      const on = d.querySelector(".quiz-v.on"); if (!on) return ["niente schermata"];
      [".quiz-opz", ".quiz-r", ".quiz-ptok", ".quiz-pclas li", ".quiz-pcarta", ".quiz-chip"].forEach(sel => [].forEach.call(d.querySelectorAll(".quiz-punti " + sel + ",.quiz-v.on " + sel), b => {
        if (!vis(b)) return; const R = b.getBoundingClientRect();
        if (R.left < -1 || R.right > W + 1 || R.top < -1 || R.bottom > H + 1) out.push(sel + " fuori dallo schermo " + nome(b));
        [].forEach.call(b.querySelectorAll("*"), k => { if (!vis(k) || k.closest(".quiz-bolla") || k.closest("svg")) return; const r = k.getBoundingClientRect(); if (r.width && (r.top < R.top - 1.5 || r.bottom > R.bottom + 1.5 || r.left < R.left - 1.5 || r.right > R.right + 1.5)) out.push(sel + ": esce " + k.className + " " + nome(k) + " di " + Math.round(Math.max(R.top - r.top, r.bottom - R.bottom, R.left - r.left, r.right - R.right)) + " px"); });
      }));
      // i pezzi della schermata uno sopra l'altro, o fuori
      const pz = [].filter.call(on.children, e => vis(e) && e.getBoundingClientRect().height > 1 && w.getComputedStyle(e).position !== "absolute");
      pz.forEach((e, i) => { const r = e.getBoundingClientRect(); if (r.bottom > H + 1 || r.top < -1) out.push("fuori dallo schermo: " + e.className); const q = pz[i + 1]; if (q && r.bottom > q.getBoundingClientRect().top + 1.5) out.push(e.className + " sopra " + q.className); });
      const carte = [].filter.call(on.querySelectorAll(".quiz-opz"), vis); carte.forEach((c, i) => { const q = carte[i + 1]; if (q && c.getBoundingClientRect().bottom > q.getBoundingClientRect().top + 1) out.push("schede sovrapposte"); });
      if (on.scrollHeight > on.clientHeight + 4) out.push("la schermata è più lunga dello schermo di " + (on.scrollHeight - on.clientHeight) + " px");
      [].forEach.call(on.querySelectorAll(".quiz-ptoks,.quiz-pcorpo,.quiz-pclas,.quiz-ptiri,.quiz-risp"), e => { if (vis(e) && e.scrollHeight > e.clientHeight + 3) out.push(e.className + " scorre o taglia di " + (e.scrollHeight - e.clientHeight) + " px"); });
      const picc = {}; [].forEach.call(on.querySelectorAll("*"), e => { if (e.children.length || !e.textContent.trim() || !vis(e) || e.closest("svg")) return; const f = parseFloat(w.getComputedStyle(e).fontSize); if (f < 10.5) picc[e.className + " " + f.toFixed(1)] = 1; });
      Object.keys(picc).forEach(k => out.push("scritta piccola: " + k));
      return out.filter((x, i, L) => L.indexOf(x) === i);
    }, n);
    async function foto(n, nome) {
      for (const [L, H] of MIS) {
        await ev(([n, L, H]) => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; }); const f = document.getElementById("tel-" + n); Object.assign(f.style, { left: "0px", top: "0px", transform: "none", width: L + "px", height: H + "px", zIndex: 9999 }); f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); }, [n, L, H]);
        await dorme(500);
        const g = await controlla(n); guai += g.length;
        await page.screenshot({ path: path.join(DOVE, nome + "-" + L + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
        scriviD((g.length ? "❌ " : "✅ ") + nome + " " + L + "x" + H + (g.length ? ": " + g.slice(0, 7).join(" · ") : ""));
      }
      await ev(n => { const f = document.getElementById("tel-" + n); f.style.width = "360px"; f.style.height = "640px"; }, n);
    }
    for (const N of String(arg.n || "2,4,6,8,10,12").split(",").map(Number)) {
      const tel = NOMI.slice(0, N).map((x, i) => "T" + i), pre = "in" + String(N).padStart(2, "0") + "-";
      await ev(async ([T, nomi]) => {
        const W = window, X = W.PROVE_quiz; W.COPIONE.aiuti.pulisci(); Object.assign(X.TEMPI, T);
        const P = await W.apriTel("T0", { x: 0, profilo: { nome: nomi[0], uid: "finto-il-pappone" }, prima: X.prima(1) });
        const C = await W.apriStanza(P, "Il Quiz");
        for (let i = 1; i < nomi.length; i++) await W.apriTel("T" + i, { hash: "gioco=quiz&stanza=" + C, x: 100 * i, profilo: { nome: nomi[i], uid: "finto-" + i }, prima: X.prima(1) });
        if (!await W.aspetta(() => (W.COPIONE.aiuti.vm(C).players || W.COPIONE.aiuti.vm(C).posti || []).length >= nomi.length, 20000)) throw new Error("in saletta non sono " + nomi.length);
        if (!await W.aspetta(() => W.clicca(P, /Comincia/), 6000)) throw new Error("niente Comincia");
        if (!await W.aspetta(() => P.__quizH && P.__quizH() && P.__quizH().passo === "voto", 12000)) throw new Error("niente voto");
      }, [T, NOMI.slice(0, N)]);
      const vota = async f => { await ev(([tel, c]) => tel.forEach((t, i) => window.PROVE_quiz.vota(window.finestra(t), c[i])), [tel, tel.map((x, i) => f(i))]); await dorme(500); };
      await dorme(1800); await foto("T0", pre + "voto0-nessuno");
      await vota(() => 0); await foto("T0", pre + "voto1-tutti-la-stessa");
      if (N >= 4) { await vota(i => i % 2); await foto("T0", pre + "voto2-in-due"); await vota(i => i % 3); await foto("T0", pre + "voto3-in-tre"); }
      await vota(() => 1);
      if (arg.solo === "voto") continue;
      await ev(() => { window.finestra("T0").__TUTTI = 700; }); await vota(i => i ? 1 : 0); await vota(() => 1);
      await finoA("scelta", 20000); await dorme(1300); await foto("T0", pre + "scelta-ha-vinto");
      await finoA("argomento", 60000); await dorme(500); await foto("T0", pre + "annuncio");
      const g = async () => ev(() => window.finestra("T0").__quizH().dom.g);
      await finoA("domanda", 60000); await dorme(2500);
      const risp = async quali => { const k = await g(); for (let i = 0; i < 40; i++) { const m = await ev(([q, k]) => { const H = window.finestra("T0").__quizH(); if (H.passo !== "domanda") return 0; q.forEach(t => window.PROVE_quiz.rispondi(window.finestra(t), k)); return q.length - Object.keys(H.risp).length; }, [quali, k]); if (m <= 0) return; await dorme(250); } };
      await risp(tel.slice(0, Math.ceil(N / 2))); await foto("T0", pre + "domanda-meta-hanno-risposto");
      await risp(tel); await finoA("risultato", 20000); await dorme(8000); await foto("T0", pre + "risultato-tutti-la-stessa");
      await finoA("poteri", 80000); await dorme(500); await foto("T0", pre + "poteri1-sceglie");
      await ev(() => [].find.call(window.finestra("T0").document.querySelectorAll(".quiz-vpot.on button.quiz-pcarta"), b => (b.querySelector("b") || {}).textContent === "Melma").click()); await dorme(400); await foto("T0", pre + "poteri2-a-chi");
      await ev(() => window.finestra("T0").document.querySelector(".quiz-vpot.on .quiz-pindietro").click());
      // tutti tirano insieme, ognuno al successivo (in 2 l'uno all'altro)
      const TIPI = ["Melma", "Bombe", "Ghiaccio", "Giostra", "Tarlo", "Fretta", "Buio", "Una alla volta"], CH = ["melma", "bombe", "ghiaccio", "giostra", "tarlo", "fretta", "buio", "fantasma"];
      const tirano = quali => ev(([q, nomi, CH]) => Promise.all(q.map(t => { const i = +t.slice(1); return window.PROVE_quiz.tira(window.finestra(t), CH[i % 8], nomi[(i + 1) % nomi.length].slice(0, 16).trim()); })), [quali, NOMI.slice(0, N), CH]);
      let e1 = await tirano(tel.slice(0, N - 1)); if (e1.some(Boolean)) scriviD("   tiri: " + e1.filter(Boolean).join(" / "));
      await dorme(1300); await foto("T0", pre + "poteri3-aspetta-tutti-hanno-tirato");
      e1 = await tirano(tel.slice(N - 1)); if (e1.some(Boolean)) scriviD("   tiri: " + e1.filter(Boolean).join(" / "));
      await finoA("domanda", 60000); await dorme(2500); await risp(tel); await finoA("risultato", 20000); await dorme(8000); await foto("T0", pre + "risultato2-coi-poteri");
    }
  } catch (e) { scriviD("💥 " + e.message); process.exitCode = 1; }
  scriviD("— guai trovati: " + guai); await browser.close();
})();
