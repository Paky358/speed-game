// LE FOTO DEI POTERI di «💡 Il Quiz» (5 dic 2026 sera, il proprietario: «non voglio la lineetta, voglio il 500 che parte e scorre…
// facciamo vedere bene in grande i poteri con una descrizione… se lo clicchi dice a chi mandarlo»). Edge invisibile, uno strumento alla
// volta (stessa fila di prova.js). Va bene anche col gioco di prima (il momento dei poteri era il risultato col vassoio): così si fanno
// le foto prima/dopo con lo stesso giro.
// Uso: node .agents/skills/prova-nel-browser/quiz/poteri-foto.js --porta 8996 --dove D:/SG-quiz-prove/poteri/dopo --giro solo|online|immagini|malus
//   immagini = le immagini dei poteri che non arrivano (Melma e Giostra appese, la Fretta in errore): al loro posto l emoji del telefono.
//   malus    = online in 2, i 7 malus uno alla volta su Luca, una foto a 360x780 ciascuno, col controllo X.malusFuori (niente fuori dai riquadri).
//   grafica  = online in 3 + Dina che guarda, 1 categoria fino alla classifica: tutte le schermate di Paky (voto, annuncio, domanda,
//              risultato, poteri, a chi, la melma, il ghiaccio, la classifica) e Dina che guarda (domanda e classifica), a 360x780 e 360x640.
//   ghiaccio = come malus ma solo il ghiaccio su Luca: la lastra ferma, 2 tocchi sulla 1ª risposta, i cocci mentre cade, la 1ª aperta e le
//              altre 3 ancora chiuse (ognuna col suo 4), a 360x780; nel diario quante lastre restano e i loro conti.
//   solo   = la prova da solo di IL PAPPONE coi 3 Bot: l'annuncio della 1ª categoria, la domanda a 500 fermo, che scende, risposto,
//            il momento dei poteri (i Bot gli tirano Melma e Fretta), «a chi lo mandi?», il tiro fatto, la 2ª domanda con Melma e Fretta.
//   online = online in 3 (Paky tiene la partita, Giulia, Luca) + Dina che guarda col link: al momento dei poteri Paky (le carte, a chi,
//            il tiro), Luca colpito e Dina; Giulia tira la Fretta a Luca; alla 2ª domanda Luca (500 fermo, poi la Fretta che corre) e Dina.
// Ogni foto a 360x780 e a 360x640 (lo stesso momento, il telefono rimisurato). Scrive diario.txt.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8996), DOVE = arg.dove || path.join(__dirname, "foto-poteri"), GIRO = arg.giro || "solo";
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-poteri");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
// i tempi delle foto: lunghi abbastanza per fotografare ogni momento a due misure
const TF = { voto: 4000, tutti: 400, luce: 900, vince: 500, arg: 3500, arg1: 3500, fermo: 6000, scende: 20000, fermoF: 3000, scendeF: 10000,
  grazia: 700, ris: 9000, ris3: 2500, fumo: 2000, poteri: 22000, poteriTutti: 5000 };
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1900, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    if (GIRO === "immagini") {   // 📶 le immagini che non arrivano: Melma e Giostra restano appese per sempre, la Fretta dà errore
      await page.route(/carte\/(emoji(-grandi)?\/(1f7e2|1f3a0)|quiz\/poteri\/(melma|giostra))\.webp/, () => {});
      await page.route(/carte\/(emoji(-grandi)?\/23f1|quiz\/poteri\/fretta)\.webp/, r => r.abort());
    }
    if (arg.quiz) { const vecchio = fs.readFileSync(arg.quiz, "utf8"); await page.route(/\/js\/games\/quiz\.js/, r => r.fulfill({ status: 200, contentType: "application/javascript; charset=utf-8", body: vecchio })); scriviD("🕰️ il gioco di: " + arg.quiz); }
    page.on("pageerror", e => scriviD("❗ errore pagina: " + e.message));
    page.on("console", m => { if (m.type() === "error" && !/vibrate|favicon|404/.test(m.text())) scriviD("❗ console: " + m.text().slice(0, 200)); });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async (TF) => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("quiz/prove.js");
      window.COPIONE.aiuti.pulisci();
      window.__TF = TF;
      // tirare col dito, col gioco di prima (il vassoio: .quiz-carta, .quiz-ber) e con quello nuovo (la schermata dei poteri)
      const NOMI = { melma: "Melma", bombe: "Bombe", ghiaccio: "Ghiaccio", giostra: "Giostra", tarlo: "Tarlo", fretta: "Fretta" };
      window.__carta = async (w, tipo) => {
        const c = await window.aspetta(() => [].find.call(w.document.querySelectorAll("button.quiz-carta,button.quiz-pcarta"), b => b.offsetParent && !b.disabled && b.textContent.indexOf(NOMI[tipo]) >= 0), 8000);
        if (!c) return "niente carta " + tipo; c.click(); return "";
      };
      window.__chi = async (w, nome) => {
        const b = await window.aspetta(() => [].find.call(w.document.querySelectorAll(".quiz-ber,.quiz-ptok"), x => x.offsetParent && !x.disabled && x.textContent.indexOf(nome) >= 0), 4000);
        if (!b) return "niente " + nome; b.click(); return "";
      };
    }, TF);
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
    async function due(n, nome) {
      for (const H of [780, 640]) { await metti(n, 360, H); await page.screenshot({ path: path.join(DOVE, nome + "-" + H + ".png"), clip: { x: 0, y: 0, width: 360, height: H } }); }
      scriviD("📸 " + nome);
    }
    // lo stato di chi tiene la partita (prova da solo: il telefono di Paky; online: la foto della stanza)
    const HH = () => ev(() => { const h = window.finestra("Paky").__quizH(); return { fase: h.fase, passo: h.passo, nd: h.nd, nq: h.nq, giro: h.giro, g: h.dom ? h.dom.g : null, avvio: h.avvio, esce: h.esce || h.avvio, ora: Date.now(), puo: h.passo === "poteri" || (h.passo === "risultato" && h.nd < 3 && !("ndP" in h)), colpiOra: h.colpiOra, players: h.players.map(p => ({ id: p.id, nome: p.nome, bot: !!p.bot })), mani: h.mani }; });
    const finoA = async (f, ms, cosa) => { const t0 = Date.now(); for (;;) { const h = await HH(); if (f(h)) return h; if (Date.now() - t0 > ms) throw new Error("attesa finita (" + cosa + "): " + JSON.stringify({ fase: h.fase, passo: h.passo, nd: h.nd })); await dorme(120); } };
    const nella = async (h, ms) => { const el = h.ora - h.esce; if (el < ms) await dorme(ms - el); };   // (dall'uscita delle risposte)

    // un'immagine dei poteri che si vede: la foto arrivata o l'emoji del telefono (mai un riquadro vuoto)
    const vuote = sel => ev(sel => [].filter.call(window.finestra("Paky").document.querySelectorAll(sel), c => {
      const im = c.querySelector("img,.quiz-emo"); if (!im || !(im.offsetWidth > 0)) return true;
      return im.tagName === "IMG" ? !(im.complete && im.naturalWidth > 0) : !im.textContent.trim();
    }).map(c => c.textContent.trim()), sel);
    if (GIRO === "cattivi") {   // 💣🌀🐛 (5 dic 2026 sera) i malus più cattivi su Luca, a 360x780: le bombe, la giostra in 2 momenti, il tarlo che arriva e fermo
      //   (il tarlo su «il tenente Colombo»: una risposta corta, una media e due lunghe)
      const TFM = Object.assign({}, TF, { voto: 2500, arg: 1500, arg1: 1500, ris: 1500, ris3: 1500, poteri: 8000, poteriTutti: 300, fermo: 9000, scende: 20000, fermoF: 9000, scendeF: 20000 });
      await ev(async (TFM) => {
        const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM);
        const r = await X.stanza(["Luca"], 3); window.__C = r.C;
        await X.comincia(r.C, r.P);
      }, TFM);
      await metti("Luca", 360, 780);
      let h = await HH();
      const idP = h.players.find(p => p.nome === "IL PAPPONE").id, idL = h.players.find(p => p.nome === "Luca").id;
      const vota = () => ev(() => ["Paky", "Luca"].forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)));
      const rispondono = g => ev(async g => {
        const X = window.PROVE_quiz, P = window.finestra("Paky");
        await window.aspetta(() => { const h = P.__quizH(); if (h.passo !== "domanda") return true; ["Paky", "Luca"].forEach(n => X.rispondi(window.finestra(n), g)); return Object.keys(h.risp).length >= 2; }, 25000);
      }, g);
      const foto = async nome => { await page.screenshot({ path: path.join(DOVE, nome + "-780.png"), clip: { x: 0, y: 0, width: 360, height: 780 } }); const f = await ev(() => window.PROVE_quiz.malusFuori(window.finestra("Luca"))); scriviD("📸 " + nome + (f ? " · ❌ " + f : " · ✅ tutto nei riquadri")); };
      await vota();
      h = await finoA(h => h.passo === "domanda", 20000, "domanda 1"); await rispondono(h.g);
      const SCATTI = { bombe: [[2000, "k1-bombe"], [4400, "k2-bombe-dopo"]], giostra: [[1200, "k3-giostra-prima"], [2170, "k4-giostra-mentre-gira"], [2800, "k5-giostra-dopo-un-giro"]], tarlo: [[430, "k6-tarlo-arriva"], [2000, "k7-tarlo"]] };
      for (const m of ["bombe", "giostra", "tarlo"]) {
        h = await finoA(h => h.passo === "poteri" || h.passo === "voto", 30000, "schermata dei poteri");
        if (h.passo === "voto") { await vota(); h = await finoA(h => h.passo === "poteri", 30000, "schermata dei poteri"); }
        await ev(([m, idP, idL]) => { const P = window.finestra("Paky"); P.__quizH().colpi.push({ m: m, da: idP, a: idL }); if (m === "tarlo") P.__quizForza = ["tenente colombo"]; }, [m, idP, idL]);
        await ev(async () => { await window.aspetta(() => { ["Paky", "Luca"].forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))); return window.finestra("Paky").__quizH().passo !== "poteri"; }, 10000); });
        h = await finoA(h => h.passo === "domanda", 15000, "domanda col malus " + m);
        const t0 = Date.now() - (h.ora - h.esce);   // (i momenti contati dall'uscita delle risposte, anche dopo una foto che ci mette un po')
        for (const [ms, nome] of SCATTI[m]) { const resta = t0 + ms - Date.now(); if (resta > 0) await dorme(resta); await foto(nome); }
        if (m === "giostra") scriviD("🎠 l'ordine: " + await ev(() => [].map.call(window.finestra("Luca").document.querySelectorAll(".quiz-r"), b => b.style.order).join(",")));
        await rispondono(h.g);
      }
    } else if (GIRO === "scrive") {   // ✍️ (5 dic 2026 sera) la domanda che si scrive su Luca a 360x780: a metà, quasi finita, le risposte
      //   che entrano, uscite; alla 2ª domanda Luca ha la melma (escono già coperte). Una lettera ogni 60 ms, come nel gioco.
      const TFM = Object.assign({}, TF, { scrivi: 60, voto: 2500, arg: 1500, arg1: 1500, ris: 1500, ris3: 1500, poteri: 8000, poteriTutti: 300, fermo: 9000, scende: 20000 });
      await ev(async (TFM) => {
        const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM);
        const r = await X.stanza(["Luca"], 1); window.__C = r.C;
        await X.comincia(r.C, r.P);
      }, TFM);
      await metti("Luca", 360, 780);
      let h = await HH();
      const idP = h.players.find(p => p.nome === "IL PAPPONE").id, idL = h.players.find(p => p.nome === "Luca").id;
      await ev(() => ["Paky", "Luca"].forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)));
      const rispondono = g => ev(async g => {
        const X = window.PROVE_quiz, P = window.finestra("Paky");
        await window.aspetta(() => { const h = P.__quizH(); if (h.passo !== "domanda") return true; ["Paky", "Luca"].forEach(n => X.rispondi(window.finestra(n), g)); return Object.keys(h.risp).length >= 2; }, 25000);
      }, g);
      const foto = async (nome, quando) => {
        await page.screenshot({ path: path.join(DOVE, nome + "-780.png"), clip: { x: 0, y: 0, width: 360, height: 780 } });
        const st = await ev(() => { const b = window.finestra("Luca").document.querySelector(".quiz-vdom.on"), qa = b && b.querySelector(".quiz-q .tx > span"); return { scrive: !!(b && b.classList.contains("scrive")), n: qa ? qa.textContent.length : -1 }; });
        scriviD("📸 " + nome + " (" + quando + ": " + (st.scrive ? "si scrive, " + st.n + " lettere" : "risposte uscite") + ")");
      };
      for (const q of [1, 2]) {
        if (q === 2) {
          h = await finoA(h => h.passo === "poteri", 30000, "schermata dei poteri");
          await ev(([idP, idL]) => { window.finestra("Paky").__quizH().colpi.push({ m: "melma", da: idP, a: idL }); }, [idP, idL]);
          await ev(async () => { await window.aspetta(() => { ["Paky", "Luca"].forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))); return window.finestra("Paky").__quizH().passo !== "poteri"; }, 10000); });
        }
        h = await finoA(h => h.passo === "domanda" && h.nd === q, 20000, "domanda " + q);
        const lungo = h.esce - h.avvio;
        scriviD("✍️ domanda " + q + ": " + Math.round(lungo / 60) + " lettere, si scrive in " + (lungo / 1000).toFixed(1).replace(".", ",") + " s");
        for (const [ms, nome, detto] of [[h.avvio + lungo / 2, "w" + q + "a-a-meta", "a metà"], [h.esce - 150, "w" + q + "b-quasi-finita", "0,15 s prima"],
          [h.esce + 60, "w" + q + "c-entrano", "0,06 s dopo"], [h.esce + 160, "w" + q + "d-entrano", "0,16 s dopo"], [h.esce + 800, "w" + q + "e-uscite", "0,8 s dopo"]]) {
          const resta = ms - Date.now(); if (resta > 0) await dorme(resta);
          await foto(nome, detto + " (" + Math.round(Date.now() - h.esce) + " ms dall'uscita)");
        }
        await rispondono(h.g);
      }
    } else if (GIRO === "malus" || GIRO === "ghiaccio") {   // 📐 i 7 malus uno alla volta su Luca, a 360x780: si deve vedere che fuori dai riquadri delle risposte non c'è niente
      const TFM = Object.assign({}, TF, { voto: 2500, arg: 1500, arg1: 1500, ris: 1500, ris3: 1500, poteri: 8000, poteriTutti: 300, fermo: 9000, scende: 20000, fermoF: 9000, scendeF: 20000 });
      await ev(async (TFM) => {
        const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM);
        const r = await X.stanza(["Luca"], 3); window.__C = r.C;
        await X.comincia(r.C, r.P);
      }, TFM);
      await metti("Luca", 360, 780);
      let h = await HH();
      const idP = h.players.find(p => p.nome === "IL PAPPONE").id, idL = h.players.find(p => p.nome === "Luca").id;
      const vota = () => ev(() => ["Paky", "Luca"].forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)));
      const rispondono = g => ev(async g => {
        const X = window.PROVE_quiz, P = window.finestra("Paky");
        await window.aspetta(() => { const h = P.__quizH(); if (h.passo !== "domanda") return true; ["Paky", "Luca"].forEach(n => X.rispondi(window.finestra(n), g)); return Object.keys(h.risp).length >= 2; }, 25000);
      }, g);
      await vota();
      h = await finoA(h => h.passo === "domanda", 20000, "domanda 1"); await rispondono(h.g);
      for (const m of (GIRO === "ghiaccio" ? ["ghiaccio"] : ["melma", "bombe", "ghiaccio", "giostra", "tarlo", "fretta"])) {
        h = await finoA(h => h.passo === "poteri" || h.passo === "voto", 30000, "schermata dei poteri");
        if (h.passo === "voto") { await vota(); h = await finoA(h => h.passo === "poteri", 30000, "schermata dei poteri"); }
        await ev(([m, idP, idL]) => { window.finestra("Paky").__quizH().colpi.push({ m: m, da: idP, a: idL }); }, [m, idP, idL]);
        await ev(async () => { await window.aspetta(() => { ["Paky", "Luca"].forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))); return window.finestra("Paky").__quizH().passo !== "poteri"; }, 10000); });
        h = await finoA(h => h.passo === "domanda", 15000, "domanda col malus " + m);
        await nella(h, m === "giostra" ? 8200 : 1600);
        const fuori = await ev(() => window.PROVE_quiz.malusFuori(window.finestra("Luca")));
        scriviD((fuori ? "❌ " : "✅ ") + m + ": " + (fuori || "niente fuori dai riquadri delle risposte"));
        await page.screenshot({ path: path.join(DOVE, "m-" + m + "-780.png"), clip: { x: 0, y: 0, width: 360, height: 780 } });
        scriviD("📸 m-" + m);
        if (GIRO === "ghiaccio") {   // 🧊 i tocchi sulla 1ª risposta (quella in cima): crepe, cocci, le altre restano chiuse
          const tocca = () => ev(() => { const L = window.finestra("Luca"), b = [].slice.call(L.document.querySelectorAll(".quiz-r")).sort((a, c) => a.getBoundingClientRect().top - c.getBoundingClientRect().top)[0];
            const g = b && b.querySelector(".quiz-ghiaccio"); if (!g) return "niente lastra"; const r = g.getBoundingClientRect();
            g.dispatchEvent(new L.PointerEvent("pointerdown", { bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1, isPrimary: true })); return ""; });
          const stato = () => ev(() => { const L = window.finestra("Luca"); return [].slice.call(L.document.querySelectorAll(".quiz-r")).sort((a, c) => a.getBoundingClientRect().top - c.getBoundingClientRect().top)
            .map(b => { const g = b.querySelector(".quiz-ghiaccio:not(.rotto)"); return g ? (g.querySelector(".quiz-gb b") || {}).textContent || "?" : "aperta"; }).join(" · "); });
          scriviD("🧊 ferma: " + await stato());
          await tocca(); await page.waitForTimeout(160); await tocca(); await page.waitForTimeout(450);
          await page.screenshot({ path: path.join(DOVE, "g2-due-tocchi-780.png"), clip: { x: 0, y: 0, width: 360, height: 780 } });
          scriviD("📸 g2-due-tocchi · " + await stato());
          await tocca(); await page.waitForTimeout(160); await tocca(); await page.waitForTimeout(130);
          await page.screenshot({ path: path.join(DOVE, "g3-cocci-780.png"), clip: { x: 0, y: 0, width: 360, height: 780 } });
          scriviD("📸 g3-cocci");
          await page.waitForTimeout(900);
          await page.screenshot({ path: path.join(DOVE, "g4-una-aperta-780.png"), clip: { x: 0, y: 0, width: 360, height: 780 } });
          const fuori2 = await ev(() => window.PROVE_quiz.malusFuori(window.finestra("Luca")));
          scriviD("📸 g4-una-aperta · " + await stato() + (fuori2 ? " · ❌ " + fuori2 : " · ✅ niente fuori"));
        }
        await rispondono(h.g);
      }
    } else if (GIRO === "immagini") {
      await ev(async () => {
        const w = await window.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima: x => { x.__QUIZ_TEMPI = window.__TF; x.__QUIZ_GIRI = 2; } });
        const tess = await window.aspetta(() => [].find.call(w.document.querySelectorAll(".tessera"), t => (t.querySelector("h2") || {}).textContent === "Il Quiz"), 8000);
        tess.click();
        await window.aspetta(() => window.clicca(w, /Prova da solo/, ".modo-grande"), 8000);
        await window.aspetta(() => w.__quizH && w.__quizH() && w.__quizH().fase === "gioco", 10000);
      });
      let h = await finoA(h => h.passo === "voto", 8000, "voto");
      const IO = h.players[0].id;
      await ev(IO => window.finestra("Paky").__quizMani(IO, ["melma", "giostra", "fretta", "tarlo"]), IO);
      await ev(() => window.PROVE_quiz.vota(window.finestra("Paky"), 0));
      await finoA(h => h.passo === "argomento", 15000, "annuncio"); await dorme(2000);
      const v1 = await vuote(".quiz-vassoio .quiz-carta"), n1 = await ev(() => window.finestra("Paky").document.querySelectorAll(".quiz-vassoio .quiz-carta").length);
      scriviD((v1.length || !n1 ? "❌" : "✅") + " annuncio: " + n1 + " tesserine, vuote: " + (v1.join(", ") || "nessuna"));
      await due("Paky", "i1-annuncio");
      h = await finoA(h => h.passo === "domanda" && h.nd === 1, 15000, "domanda 1");
      await ev(g => window.PROVE_quiz.rispondi(window.finestra("Paky"), g), h.g);
      await finoA(h => h.passo === "poteri", 40000, "schermata dei poteri"); await dorme(800);
      const v2 = await vuote(".quiz-vpot.on .quiz-pcarta"), n2 = await ev(() => window.finestra("Paky").document.querySelectorAll(".quiz-vpot.on .quiz-pcarta").length);
      scriviD((v2.length || n2 !== 4 ? "❌" : "✅") + " schermata dei poteri: " + n2 + " poteri, vuoti: " + (v2.join(", ") || "nessuno"));
      await due("Paky", "i2-poteri");
    } else if (GIRO === "grafica") {   // 🎨 tutte le schermate, per le foto prima/dopo della grafica
      await ev(async () => {
        const X = window.PROVE_quiz; Object.assign(X.TEMPI, window.__TF);
        const r = await X.stanza(["Giulia", "Luca"], 1); window.__C = r.C;
        await window.apriTel("Dina", { hash: "gioco=quiz&stanza=" + r.C + "&guarda=1", x: 555, prima: w => { w.__QUIZ_TEMPI = X.TEMPI; w.__QUIZ_GIRI = 1; } });
      });
      await dorme(1500);
      await ev(() => window.PROVE_quiz.comincia(window.__C, window.finestra("Paky")));
      let h = await HH();
      const id = n => h.players.find(p => p.nome === n || (n === "Paky" && p.nome === "IL PAPPONE")).id;
      await ev(([a, b, c]) => { const w = window.finestra("Paky"); w.__quizMani(a, ["melma", "bombe", "ghiaccio", "tarlo"]); w.__quizMani(b, ["melma", "giostra", "bombe", "tarlo"]); w.__quizMani(c, ["ghiaccio", "giostra", "specchio", "tarlo"]); }, [id("Paky"), id("Giulia"), id("Luca")]);
      await dorme(1200); await due("Paky", "c1-voto");
      await ev(() => ["Paky", "Giulia", "Luca"].forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)));
      await finoA(h => h.passo === "argomento", 15000, "annuncio"); await dorme(900); await due("Paky", "c2-annuncio");
      h = await finoA(h => h.passo === "domanda" && h.nd === 1, 20000, "domanda 1"); await nella(h, 900);
      await due("Paky", "c3-domanda"); await due("Dina", "c4-dina-guarda");
      const rispondi = g => ev(g => { const X = window.PROVE_quiz; X.rispondi(window.finestra("Paky"), g); X.rispondi(window.finestra("Giulia"), (g + 1) % 4); X.rispondi(window.finestra("Luca"), g); }, g);
      await rispondi(h.g);
      await finoA(h => h.passo === "risultato", 15000, "risultato"); await dorme(900); await due("Paky", "c5-risultato");
      await finoA(h => h.passo === "poteri", 30000, "poteri"); await dorme(1200); await due("Paky", "c6-poteri");
      scriviD("🃏 carta: " + ((await ev(() => window.__carta(window.finestra("Paky"), "bombe"))) || "ok"));
      await dorme(600); await due("Paky", "c7-a-chi");
      scriviD("🎯 Paky → Luca: " + ((await ev(() => window.__chi(window.finestra("Paky"), "Luca"))) || "ok"));
      scriviD("🃏 Giulia: " + ((await ev(() => window.__carta(window.finestra("Giulia"), "melma"))) || "ok"));
      scriviD("🎯 Giulia → Paky: " + ((await ev(() => window.__chi(window.finestra("Giulia"), "IL PAPPONE"))) || "ok"));
      await ev(() => window.PROVE_quiz.nonTiro(window.finestra("Luca")));
      h = await finoA(h => h.passo === "domanda" && h.nd === 2, 30000, "domanda 2"); await nella(h, 1600);
      scriviD("💥 su Paky: " + h.colpiOra.filter(c => c.a === id("Paky")).map(c => c.m).join(", "));
      await due("Paky", "c8-melma");
      await rispondi(h.g);
      await finoA(h => h.passo === "poteri", 30000, "poteri 2"); await dorme(800);
      scriviD("🃏 Luca: " + ((await ev(() => window.__carta(window.finestra("Luca"), "ghiaccio"))) || "ok"));
      scriviD("🎯 Luca → Paky: " + ((await ev(() => window.__chi(window.finestra("Luca"), "IL PAPPONE"))) || "ok"));
      await ev(() => ["Paky", "Giulia"].forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))));
      h = await finoA(h => h.passo === "domanda" && h.nd === 3, 30000, "domanda 3"); await nella(h, 1600);
      scriviD("💥 su Paky: " + h.colpiOra.filter(c => c.a === id("Paky")).map(c => c.m).join(", "));
      await due("Paky", "c9-ghiaccio");
      await ev(async () => { const X = window.PROVE_quiz, P = window.finestra("Paky");
        await window.aspetta(() => { const h = P.__quizH(); if (h.passo !== "domanda") return true; X.rispondi(window.finestra("Giulia"), 0); X.rispondi(window.finestra("Luca"), 1); X.rispondi(P, h.dom.g); return false; }, 30000); });
      await finoA(h => h.fase === "fine" || h.passo === "fine", 40000, "classifica"); await dorme(2500);
      await due("Paky", "c10-classifica"); await due("Dina", "c11-dina-classifica");
    } else if (GIRO === "solo") {
      await ev(async () => {
        const w = await window.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima: x => { x.__QUIZ_TEMPI = window.__TF; x.__QUIZ_GIRI = 2; } });
        const tess = await window.aspetta(() => [].find.call(w.document.querySelectorAll(".tessera"), t => (t.querySelector("h2") || {}).textContent === "Il Quiz"), 8000);
        tess.click();
        await window.aspetta(() => window.clicca(w, /Prova da solo/, ".modo-grande"), 8000);
        await window.aspetta(() => w.__quizH && w.__quizH() && w.__quizH().fase === "gioco", 10000);
      });
      let h = await finoA(h => h.passo === "voto", 8000, "voto");
      const IO = h.players[0].id, bots = h.players.filter(p => p.bot);
      // le mani: Paky coi 4 poteri più belli da vedere; Matt e Angela tirano a Paky la Melma e la Fretta
      await ev(([IO, b]) => { const w = window.finestra("Paky"); w.__quizMani(IO, ["melma", "bombe", "ghiaccio", "fretta"]); w.__quizMani(b[0], ["melma"]); w.__quizMani(b[1], ["fretta"]); w.__quizMani(b[2], ["tarlo"]); }, [IO, bots.map(b => b.id)]);
      await ev(() => window.PROVE_quiz.vota(window.finestra("Paky"), 0));
      await finoA(h => h.passo === "argomento", 15000, "annuncio"); await dorme(900); await due("Paky", "s1-annuncio");
      h = await finoA(h => h.passo === "domanda" && h.nd === 1, 15000, "domanda 1"); await nella(h, 900); await due("Paky", "s2-domanda-500");
      h = await HH(); await nella(h, 12500); await due("Paky", "s3-domanda-scende");
      h = await HH(); await ev(g => window.PROVE_quiz.rispondi(window.finestra("Paky"), g), h.g); await dorme(500); await due("Paky", "s4-risposto");
      h = await finoA(h => h.puo && h.nq === 1, 40000, "momento dei poteri");
      await ev(([IO, b]) => { const w = window.finestra("Paky"); w.__quizMossa(b[0], { a: "tira", m: "melma", chi: IO }); w.__quizMossa(b[1], { a: "tira", m: "fretta", chi: IO }); }, [IO, bots.map(b => b.id)]);
      await dorme(1500); await due("Paky", "s5-poteri");
      scriviD("🃏 carta: " + ((await ev(() => window.__carta(window.finestra("Paky"), "bombe"))) || "ok"));
      await dorme(600); await due("Paky", "s6-a-chi");
      scriviD("🎯 a " + bots[2].nome + ": " + ((await ev(n => window.__chi(window.finestra("Paky"), n), bots[2].nome)) || "ok"));
      await dorme(1100); await due("Paky", "s7-tirato");
      h = await finoA(h => h.passo === "domanda" && h.nd === 2, 40000, "domanda 2");
      scriviD("💥 su Paky: " + h.colpiOra.filter(c => c.a === IO).map(c => c.m).join(", "));
      await nella(h, 900); await due("Paky", "s8-colpito-500");
      h = await HH(); await nella(h, 5200); await due("Paky", "s9-fretta-corre");
    } else {
      await ev(async () => {
        const X = window.PROVE_quiz; Object.assign(X.TEMPI, window.__TF);
        const r = await X.stanza(["Giulia", "Luca"], 2); window.__C = r.C;
        await window.apriTel("Dina", { hash: "gioco=quiz&stanza=" + r.C + "&guarda=1", x: 555, prima: w => { w.__QUIZ_TEMPI = X.TEMPI; w.__QUIZ_GIRI = 2; } });
      });
      await dorme(1500);
      await ev(() => window.PROVE_quiz.comincia(window.__C, window.finestra("Paky")));
      let h = await HH();
      const id = n => h.players.find(p => p.nome === n || (n === "Paky" && p.nome === "IL PAPPONE")).id;
      await ev(([a, b, c]) => { const w = window.finestra("Paky"); w.__quizMani(a, ["melma", "bombe", "ghiaccio", "tarlo"]); w.__quizMani(b, ["fretta", "giostra", "bombe", "tarlo"]); w.__quizMani(c, ["tarlo", "giostra", "specchio", "ghiaccio"]); }, [id("Paky"), id("Giulia"), id("Luca")]);
      await dorme(600);
      await ev(() => ["Paky", "Giulia", "Luca"].forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)));
      h = await finoA(h => h.passo === "domanda" && h.nd === 1, 20000, "domanda 1");
      await nella(h, 9000);
      await ev(g => window.PROVE_quiz.rispondi(window.finestra("Paky"), g), h.g); await dorme(300); await due("Paky", "o0-paky-risposto");
      await ev(g => { window.PROVE_quiz.rispondi(window.finestra("Giulia"), (g + 1) % 4); window.PROVE_quiz.rispondi(window.finestra("Luca"), g); }, h.g);
      h = await finoA(h => h.puo && h.nq === 1, 40000, "momento dei poteri");
      await dorme(1200); await due("Paky", "o1-paky-poteri");
      scriviD("🃏 carta: " + ((await ev(() => window.__carta(window.finestra("Paky"), "melma"))) || "ok"));
      await dorme(600); await due("Paky", "o2-paky-a-chi");
      scriviD("🎯 Paky → Luca: " + ((await ev(() => window.__chi(window.finestra("Paky"), "Luca"))) || "ok"));
      await dorme(1100); await due("Paky", "o3-paky-tirato");
      await due("Luca", "o4-luca-colpito");
      await due("Dina", "o5-dina-guarda");
      scriviD("🃏 Giulia: " + ((await ev(() => window.__carta(window.finestra("Giulia"), "fretta"))) || "ok"));
      scriviD("🎯 Giulia → Luca: " + ((await ev(() => window.__chi(window.finestra("Giulia"), "Luca"))) || "ok"));
      await dorme(1100); await due("Dina", "o6-dina-due-tiri");
      h = await finoA(h => h.passo === "domanda" && h.nd === 2, 40000, "domanda 2");
      scriviD("💥 su Luca: " + h.colpiOra.filter(c => c.a === id("Luca")).map(c => c.m).join(", "));
      await nella(h, 800); await due("Luca", "o7-luca-500-fermo");
      await due("Dina", "o8-dina-domanda");
      h = await HH(); await nella(h, 5200); await due("Luca", "o9-luca-fretta-corre");
    }
  } catch (e) { scriviD("❗ " + (e && e.stack || e)); }
  finally { await browser.close(); lascia(); }
})();
