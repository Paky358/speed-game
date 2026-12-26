// 🖐️ (26 dic 2026, il proprietario: «tu hai solo 4 poteri da lanciare per 5 round… appena si apre la schermata sono tutti piccolini»): le foto e le
//   misure della schermata dei poteri con la mano piccola. In N telefoni: l'annuncio, i 4 poteri, dopo che gli altri hanno tirato (i riquadri non
//   cambiano misura), «A chi lo mandi?», poi 3, 2 e 1 potere (stessa misura), ogni riga corta su UNA riga. Il diario dice cosa non va.
//   node mano-foto.js --porta 8996 --dove <cartella> [--n 2,4,10] [--mano 4]   (--mano 3 e 5: la Corta e la Lunga)
const fs = require("fs"), path = require("path");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; process.argv.slice(2).forEach((a, i, L) => { if (a.startsWith("--")) arg[a.slice(2)] = L[i + 1] && !L[i + 1].startsWith("--") ? L[i + 1] : true; });
const BASE = "http://localhost:" + (arg.porta || 8995), DOVE = arg.dove || path.join(__dirname, "foto-mano");
const QUIZ = arg.quiz || path.join(__dirname, "../../../../js/games/quiz.js");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt"); fs.writeFileSync(DIARIO, "");
const scriviD = r => { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); };
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
const vivo = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } };
process.on("exit", () => { if (mioLock) try { fs.unlinkSync(mioLock); } catch (e) {} }); process.on("SIGINT", () => process.exit(130));
async function turno() {   // una prova alla volta su tutto il PC
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-mano");
  for (let detto = false; ;) {
    const v = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => vivo(+f.split("-")[1].split(".")[0]));
    if (v[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + v[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const NOMI = ["IL PAPPONE", "Mariantonietta Bruni", "Luca 🦊", "Dina", "Marco Antonio 🎸", "Sara", "Teo", "Francescopaolo77", "Bea", "Giovannibattista Re", "Ugo 🍕🍕", "Elisabetta"];
const MIS = [[360, 640], [360, 780], [412, 915], [1366, 768]];
const T = { voto: 600000, tutti: 600000, luce: 700, vince: 25000, arg: 25000, arg1: 25000, fermo: 60000, scende: 60000, fermoF: 60000, scendeF: 60000, grazia: 700, ris: 26000, ris3: 26000, fumo: 1500, poteri: 600000, poteriTutti: 25000, scrivi: 2 };
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  let guai = 0;
  try {
    const page = await (await browser.newContext({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" })).newPage();
    let src = fs.readFileSync(QUIZ, "utf8"); const n0 = src.length;
    src = src.replace("MIN = 2, MAX = 10;", "MIN = 2, MAX = 12;").replace("H.opz = opz;", 'opz = ["corpo", "tecnologia", "calcio"]; H.opz = opz;');
    if (arg.mano) src = src.replace("normale: 4, lunga: 5 }", "normale: " + arg.mano + ", lunga: 5 }");
    if (src.length <= n0) throw new Error("non trovo dove alzare il limite o scegliere le categorie");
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
        await page.screenshot({ path: path.join(DOVE, nome + "-" + L + "x" + H + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
        scriviD((g.length ? "❌ " : "✅ ") + nome + " " + L + "x" + H + (g.length ? ": " + g.slice(0, 7).join(" · ") : ""));
      }
      await ev(n => { const f = document.getElementById("tel-" + n); f.style.width = "360px"; f.style.height = "640px"; }, n);
    }
    const misure = {};
    const misura = async (nome) => {   // quanto sono alti i riquadri a ogni telefono, e se le righe corte stanno su una riga
      for (const [L, H] of MIS) {
        await ev(([L, H]) => { const f = document.getElementById("tel-T0"); f.style.width = L + "px"; f.style.height = H + "px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); }, [L, H]);
        await dorme(350);
        const m = await ev(() => { const w = window.finestra("T0"), cc = [].slice.call(w.document.querySelectorAll(".quiz-vpot.on .quiz-pcarta")); const due = cc.filter(c => { const d = c.querySelector(".d"); return d.getBoundingClientRect().height > parseFloat(w.getComputedStyle(d).lineHeight) * 1.5; }).map(c => c.querySelector("b").textContent);
          return { n: cc.length, h: cc.map(c => Math.round(c.getBoundingClientRect().height)), img: Math.round(cc[0].querySelector(".quiz-pimg").getBoundingClientRect().width), b: w.getComputedStyle(cc[0].querySelector("b")).fontSize, d: w.getComputedStyle(cc[0].querySelector(".d")).fontSize, due, fila: !!w.document.querySelector(".quiz-pcarte.fila") }; });
        const k = L + "x" + H, firma = Math.max(...m.h) + "/" + m.img + "/" + m.b + "/" + m.d;
        if (Math.max(...m.h) - Math.min(...m.h) > 1) { guai++; scriviD("❌ " + nome + " " + k + ": riquadri di altezze diverse " + m.h); }
        if (m.due.length) { guai++; scriviD("❌ " + nome + " " + k + ": spiegazione su due righe: " + m.due); }
        if (!m.fila) { guai++; scriviD("❌ " + nome + ": non è la fila"); }
        if (misure[k] && misure[k].split("/").some((x, i) => Math.abs(parseFloat(x) - parseFloat(firma.split("/")[i])) > 1)) { guai++; scriviD("❌ " + nome + " " + k + ": la misura cambia da " + misure[k] + " a " + firma); }
        misure[k] = misure[k] || firma; scriviD("   " + nome + " " + k + ": " + m.n + " riquadri, " + firma);
      }
    };
    for (const N of String(arg.n || "2,4,10").split(",").map(Number)) {
      Object.keys(misure).forEach(k => delete misure[k]);
      const tel = NOMI.slice(0, N).map((x, i) => "T" + i), pre = "mano" + (arg.mano || 4) + "-in" + String(N).padStart(2, "0") + "-", MN = +(arg.mano || 4);
      await ev(async ([T, nomi]) => {
        const W = window, X = W.PROVE_quiz; W.COPIONE.aiuti.pulisci(); Object.assign(X.TEMPI, T);
        const P = await W.apriTel("T0", { x: 0, profilo: { nome: nomi[0], uid: "finto-il-pappone" }, prima: X.prima(5) });
        const C = await W.apriStanza(P, "Il Quiz");
        for (let i = 1; i < nomi.length; i++) await W.apriTel("T" + i, { hash: "gioco=quiz&stanza=" + C, x: 100 * i, profilo: { nome: nomi[i], uid: "finto-" + i }, prima: X.prima(5) });
        if (!await W.aspetta(() => (W.COPIONE.aiuti.vm(C).players || W.COPIONE.aiuti.vm(C).posti || []).length >= nomi.length, 20000)) throw new Error("in saletta non sono " + nomi.length);
        if (!await W.aspetta(() => W.clicca(P, /Comincia/), 6000)) throw new Error("niente Comincia");
        if (!await W.aspetta(() => P.__quizH && P.__quizH() && P.__quizH().fase === "gioco", 15000)) throw new Error("niente voto");
      }, [Object.assign({}, T, { tutti: 700, vince: 900, luce: 700, arg: 9000, arg1: 9000, fermo: 1500, scende: 1500, ris: 900, ris3: 900, rivVia: 100, rivPasso: 100, rivPausa: 100, rivPunti: 100 }), NOMI.slice(0, N)]);
      // le mani: quanti a testa, tutti di tipo diverso, mai due uguali
      const mani = await ev(() => { const H = window.finestra("T0").__quizH(); return H.players.map(p => H.mani[p.id].slice().sort().join(",")); });
      if (mani.some(m => m.split(",").length !== MN || new Set(m.split(",")).size !== MN) || new Set(mani).size !== mani.length) { guai++; scriviD("❌ mani sbagliate: " + mani.join(" | ")); } else scriviD("✅ in " + N + ": " + MN + " a testa, tutte diverse: " + mani.join(" | "));
      await ev(tel => tel.forEach(t => window.PROVE_quiz.vota(window.finestra(t), 1)), tel);
      await finoA("argomento", 60000); await dorme(500); await foto("T0", pre + "0-annuncio");
      // le mani scelte per le foto: a T0 la mano intera (i nomi e le righe più lunghi), agli altri poteri diversi per colpire T0
      const CH = ["bombe", "fretta", "fantasma", "melma", "buio", "ghiaccio", "giostra", "tarlo"];
      const mano0 = async () => ev(([CH, MN]) => { const w = window.finestra("T0"), H = w.__quizH(); w.__quizMani(H.players[0].id, CH.slice(0, MN)); }, [CH, MN]);
      await finoA("poteri", 60000); await dorme(700); await mano0();
      await misura("con " + MN); await foto("T0", pre + "1-poteri" + MN);
      if (N > 2) {   // gli altri tirano (nessuno finisce la schermata: T0 non ha deciso): i riquadri restano uguali
        await ev(([q, nomi]) => Promise.all(q.map(t => { const i = +t.slice(1), w0 = window.finestra("T0"), H = w0.__quizH(), tp = ["melma", "bombe", "ghiaccio"][i % 3]; w0.__quizMani(H.players[i].id, [tp, "giostra"]); return window.PROVE_quiz.tira(window.finestra(t), tp, i <= 3 ? nomi[0] : nomi[(i % (nomi.length - 1)) + 1].slice(0, 16).trim()); })), [tel.slice(1), NOMI.slice(0, N)]).then(e => { if (e.some(Boolean)) scriviD("   tiri: " + e.filter(Boolean).join(" / ")); });
        await dorme(900); await misura("dopo i tiri degli altri"); await foto("T0", pre + "2-gli-altri-hanno-tirato");
      }
      await ev(() => window.finestra("T0").document.querySelector(".quiz-vpot.on .quiz-pcarta").click()); await dorme(400); await foto("T0", pre + "3-a-chi");
      await ev(() => window.finestra("T0").document.querySelector(".quiz-vpot.on .quiz-pindietro").click()); await dorme(200);
      // la stessa schermata con meno poteri (come dopo averne usati): stessa misura
      for (let k = MN - 1; k >= 1; k--) {
        await ev(([CH, k, MN]) => { const w = window.finestra("T0"), H = w.__quizH(), id = H.players[0].id, tutte = CH.slice(0, MN); w.__quizMani(id, tutte.slice(MN - k)); }, [CH, k, MN]);
        await dorme(300); await misura("con " + k); if (k === MN - 1 || k === 1) await foto("T0", pre + "4-poteri" + k);
      }
    }
  } catch (e) { scriviD("💥 " + e.message); process.exitCode = 1; }
  scriviD("— guai trovati: " + guai); await browser.close();
})();
