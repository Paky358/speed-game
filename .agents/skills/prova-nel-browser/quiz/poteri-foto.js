// LE FOTO DEI POTERI di «💡 Il Quiz» (5 dic 2026 sera, il proprietario: «non voglio la lineetta, voglio il 500 che parte e scorre…
// facciamo vedere bene in grande i poteri con una descrizione… se lo clicchi dice a chi mandarlo»). Edge invisibile, uno strumento alla
// volta (stessa fila di prova.js). Va bene anche col gioco di prima (il momento dei poteri era il risultato col vassoio): così si fanno
// le foto prima/dopo con lo stesso giro.
// Uso: node .agents/skills/prova-nel-browser/quiz/poteri-foto.js --porta 8996 --dove D:/SG-quiz-prove/poteri/dopo --giro solo|online|immagini|malus|stelle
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
      const NOMI = { melma: "Melma", bombe: "Bombe", ghiaccio: "Ghiaccio", giostra: "Giostra", tarlo: "Tarlo", fretta: "Fretta", buio: "Buio", fantasma: "Una alla volta" };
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
    } else if (GIRO === "dieci") {   // 👥 (13 dic 2026 sera) i punteggi in alto in 8 e in 10 (con un nome lungo): voto, annuncio, domanda, risultato,
      //   i 9 riquadri, chi aspetta; per ogni foto (Paky, 360x780 e 360x640) il diario dice se un punteggio esce dallo schermo o un nome è tagliato
      const TFM = Object.assign({}, TF, { voto: 6000, arg: 3000, arg1: 3000, ris: 4000, ris3: 4000, poteri: 30000, poteriTutti: 300, fermo: 8000, scende: 8000 });
      const guardaPunti = async nome => { const r = await ev(() => { const w = window.finestra("Paky"), pu = w.document.querySelector(".quiz-punti"); if (!pu || !pu.offsetParent) return "punteggi in alto nascosti";
        const W0 = w.document.documentElement.clientWidth, out = []; [].forEach.call(pu.querySelectorAll(".quiz-chip"), c => { const r = c.getBoundingClientRect(), nm = c.querySelector(".nm"); if (r.left < -1 || r.right > W0 + 1) out.push("fuori: " + nm.textContent); if (nm.scrollWidth > nm.clientWidth + 1) out.push("tagliato: " + nm.textContent); });
        const on = w.document.querySelector(".quiz-v.on"); if (on && on.scrollHeight > on.clientHeight + 4) out.push("la schermata scorre"); return out.join(", ") || "ok"; }); scriviD("   " + nome + ": " + r); };
      const foto = async nome => { await due("Paky", nome); await guardaPunti(nome); };
      for (const tutti of [["Paky", "Giulia", "Luca", "Ugo", "Dina", "Marco", "Sara", "Teo"], ["Paky", "Giulia", "Luca", "Ugo", "Dina", "Marco", "Sara", "Teo", "Bea", "Massimiliano"]]) {
        const pre = "in" + tutti.length + "-";
        await ev(async ([TFM, nomi]) => { window.COPIONE.aiuti.pulisci(); const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM); const r = await X.stanza(nomi, 1); window.__C = r.C; await X.comincia(r.C, r.P); }, [TFM, tutti.slice(1)]);
        let h = await finoA(h => h.passo === "domanda" || h.passo === "voto", 25000, "voto o domanda");
        if (h.passo === "voto") { await dorme(500); await foto(pre + "1-voto"); await ev(nomi => nomi.forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)), tutti); }
        h = await finoA(h => h.passo === "argomento" || h.passo === "domanda", 25000, "annuncio"); if (h.passo === "argomento") { await dorme(600); await foto(pre + "2-annuncio"); }
        h = await finoA(h => h.passo === "domanda", 25000, "domanda 1"); await dorme(1800); await foto(pre + "3-domanda");
        await ev(async ([nomi, g]) => { const X = window.PROVE_quiz, P = window.finestra("Paky"); await window.aspetta(() => { if (P.__quizH().passo !== "domanda") return true; nomi.forEach((n, k) => X.rispondi(window.finestra(n), k % 3 ? g : (g + 1) % 4)); return false; }, 25000); }, [tutti, h.g]);
        h = await finoA(h => h.passo === "risultato", 15000, "risultato"); await dorme(300); await foto(pre + "4-risultato-prima-dei-punti");
        await dorme(h.ris ? Math.max(0, h.ris.parte + h.ris.acc - Date.now()) + 600 : 3500); await foto(pre + "5-risultato-punti");
        h = await finoA(h => h.passo === "poteri", 30000, "poteri"); await dorme(600); await foto(pre + "6-poteri-sceglie");
        await ev(async () => { await window.PROVE_quiz.tira(window.finestra("Paky"), "melma", "Giulia"); }); await dorme(1300); await foto(pre + "7-poteri-aspetta");
        await ev(async nomi => { await window.aspetta(() => { nomi.forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))); return window.finestra("Paky").__quizH().passo !== "poteri"; }, 15000); }, tutti);
      }
    } else if (GIRO === "attesa") {   // 🏆 (13 dic 2026 sera) chi aspetta nella schermata dei poteri vede la classifica: in 3 (Paky, Giulia, Luca)
      //   e in 8 (anche Ugo, Dina, Marco, Sara, Teo). Alla 1ª domanda risposte diverse (punti diversi); prima della 2ª Paky tira e, dopo il volo,
      //   aspetta (a1); prima della 3ª Paky ha già tirato nella categoria (a2); chi guarda col link (a3, solo in 3: Dina).
      const TFM = Object.assign({}, TF, { voto: 2500, arg: 1500, arg1: 1500, ris: 1500, ris3: 1500, poteri: 30000, poteriTutti: 300, fermo: 8000, scende: 8000 });
      for (const tutti of [["Paky", "Giulia", "Luca"], ["Paky", "Giulia", "Luca", "Ugo", "Dina", "Marco", "Sara", "Teo"]]) {
        const pre = "in" + tutti.length + "-";
        await ev(async ([TFM, nomi]) => {
          window.COPIONE.aiuti.pulisci();
          const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM);
          const r = await X.stanza(nomi, 1); window.__C = r.C;
          await X.comincia(r.C, r.P);
        }, [TFM, tutti.slice(1)]);
        if (tutti.length === 3) await ev(async () => { await window.apriTel("Dina", { hash: "gioco=quiz&stanza=" + window.__C + "&guarda=1", x: 555, prima: w => { w.__QUIZ_TEMPI = window.PROVE_quiz.TEMPI; w.__QUIZ_GIRI = 1; } }); });
        let h = await finoA(h => h.passo === "domanda" || h.passo === "voto", 25000, "voto o domanda");
        if (h.passo === "voto") { await ev(nomi => nomi.forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)), tutti); h = await finoA(h => h.passo === "domanda", 25000, "domanda 1"); }
        await dorme(400);
        await ev(async ([nomi, g]) => {   // a turno, risposte diverse: metà giuste
          const X = window.PROVE_quiz, P = window.finestra("Paky");
          for (let k = 0; k < nomi.length; k++) { await window.aspetta(() => { X.rispondi(window.finestra(nomi[k]), k % 2 ? (g + 1 + k) % 4 : g); return P.__quizH().risp[Object.keys(P.__quizH().risp).pop()] && Object.keys(P.__quizH().risp).length > k; }, 5000); await new Promise(r => setTimeout(r, 120)); }
        }, [tutti, h.g]);
        h = await finoA(h => h.passo === "poteri", 30000, "poteri prima della 2");
        await dorme(500);
        await ev(async () => { await window.PROVE_quiz.tira(window.finestra("Paky"), "melma", "Giulia"); });
        await dorme(1300); await due("Paky", pre + "a1-tirato-aspetta");
        if (tutti.length > 3) await ev(async nomi => { const X = window.PROVE_quiz; await X.tira(window.finestra(nomi[3]), "bombe", "Luca"); await X.tira(window.finestra(nomi[5]), "ghiaccio", "IL PAPPONE"); }, tutti);
        await dorme(900); if (tutti.length === 3) await due("Dina", pre + "a3-chi-guarda");
        await ev(async nomi => { await window.aspetta(() => { nomi.forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))); return window.finestra("Paky").__quizH().passo !== "poteri"; }, 15000); }, tutti);
        h = await finoA(h => h.passo === "domanda", 15000, "domanda 2");
        await ev(async ([nomi, g]) => { const X = window.PROVE_quiz, P = window.finestra("Paky"); await window.aspetta(() => { if (P.__quizH().passo !== "domanda") return true; nomi.forEach(n => X.rispondi(window.finestra(n), g)); return false; }, 25000); }, [tutti, h.g]);
        h = await finoA(h => h.passo === "poteri", 30000, "poteri prima della 3");
        await dorme(700); await due("Paky", pre + "a2-gia-tirato");
        await ev(async nomi => { await window.aspetta(() => { nomi.forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))); return window.finestra("Paky").__quizH().passo !== "poteri"; }, 15000); }, tutti);
      }
    } else if (GIRO === "nove") {   // ⚡💣🔦👻 (13 dic 2026, il giro dei poteri) online Paky + Giulia + Luca: la schermata coi 9 riquadri (Paky),
      //   «A chi lo mandi?», il tiro fatto, Paky che ha già tirato nella categoria; le bombe nuove su Luca (in corsa, poi una presa: il fumo),
      //   il Buio (tutto buio, poi la luce sotto il dito), Una alla volta (due momenti). Ogni foto a 360x780 e 360x640.
      const TFM = Object.assign({}, TF, { voto: 2500, arg: 1500, arg1: 1500, ris: 1500, ris3: 1500, poteri: 30000, poteriTutti: 300, fermo: 30000, scende: 20000, fermoF: 30000, scendeF: 20000, fumo: 1500 });
      await ev(async (TFM) => {
        const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM);
        const r = await X.stanza(["Giulia", "Luca"], 2); window.__C = r.C;
        await X.comincia(r.C, r.P);
      }, TFM);
      let h = await HH();
      const idP = h.players.find(p => p.nome === "IL PAPPONE").id, idG = h.players.find(p => p.nome === "Giulia").id, idL = h.players.find(p => p.nome === "Luca").id;
      const vota = () => ev(() => ["Paky", "Giulia", "Luca"].forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)));
      const rispondono = g => ev(async g => {
        const X = window.PROVE_quiz, P = window.finestra("Paky");
        await window.aspetta(() => { const h = P.__quizH(); if (h.passo !== "domanda") return true; ["Paky", "Giulia", "Luca"].forEach(n => X.rispondi(window.finestra(n), g)); return Object.keys(h.risp).length >= 3; }, 25000);
      }, g);
      const nonTirano = nomi => ev(async nomi => { await window.aspetta(() => { nomi.forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))); return window.finestra("Paky").__quizH().passo !== "poteri"; }, 12000); }, nomi);
      const bombe = n => ev(n => [].map.call(window.finestra(n).document.querySelectorAll(".quiz-vdom.on .quiz-bomba"), b => { const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, l: r.width }; }), n);
      await vota();
      h = await finoA(h => h.passo === "domanda", 20000, "domanda 1"); await rispondono(h.g);
      h = await finoA(h => h.passo === "poteri", 30000, "poteri prima della 2");
      await dorme(600); await due("Paky", "p1-nove-riquadri");
      await ev(() => { const w = window.finestra("Paky"); [].find.call(w.document.querySelectorAll(".quiz-vpot.on button.quiz-pcarta"), b => (b.querySelector("b") || {}).textContent === "Bombe").click(); });
      await dorme(500); await due("Paky", "p2-a-chi-lo-mandi");
      await ev(() => { const w = window.finestra("Paky"); [].find.call(w.document.querySelectorAll(".quiz-vpot.on .quiz-ptok"), b => /Luca/.test(b.textContent)).click(); });
      await dorme(900); await due("Paky", "p3-tirato");
      await nonTirano(["Giulia", "Luca"]);
      h = await finoA(h => h.passo === "domanda", 15000, "domanda 2 con le bombe");
      await nella(h, 1500); await due("Luca", "b1-bombe-in-corsa");
      const bb = await bombe("Luca"); scriviD("💣 bombe: " + bb.length + ", il quadrato girato " + (bb[0] ? Math.round(bb[0].l) : "?") + " px");
      await ev(() => { const w = window.finestra("Luca"), b = w.document.querySelector(".quiz-vdom.on .quiz-bomba"), r = b.getBoundingClientRect(); window.PROVE_quiz.tocca(w, r.left + r.width / 2, r.top + r.height / 2); });
      await dorme(250); await due("Luca", "b2-bomba-presa-fumo");
      scriviD("💨 fumo: " + await ev(() => !!window.finestra("Luca").document.querySelector(".quiz-fumo:not(.via)")));
      await dorme(1800);
      await rispondono(h.g);
      h = await finoA(h => h.passo === "poteri", 30000, "poteri prima della 3");
      await dorme(600); await due("Paky", "p4-gia-tirato-nella-categoria");
      await ev(([idG, idL]) => { window.finestra("Paky").__quizH().colpi.push({ m: "buio", da: idG, a: idL }); }, [idG, idL]);
      await nonTirano(["Giulia", "Luca", "Paky"]);
      h = await finoA(h => h.passo === "domanda", 15000, "domanda 3 col buio");
      await nella(h, 900); await due("Luca", "u1-buio-tutto-buio");
      await ev(() => { const w = window.finestra("Luca"), b = w.document.querySelectorAll(".quiz-vdom.on .quiz-r")[1], r = b.getBoundingClientRect();
        const o = { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 11, pointerType: "touch", bubbles: true, cancelable: true, isPrimary: true, button: 0 };
        b.dispatchEvent(new w.PointerEvent("pointerdown", o)); b.dispatchEvent(new w.PointerEvent("pointermove", Object.assign({}, o, { clientX: o.clientX + 30 }))); });
      await dorme(200); await due("Luca", "u2-buio-luce-sotto-il-dito");
      await rispondono(h.g);
      h = await finoA(h => h.passo === "voto", 30000, "voto 2"); await vota();
      h = await finoA(h => h.passo === "poteri", 30000, "poteri prima della 1 della categoria 2");
      await ev(([idP, idL]) => { window.finestra("Paky").__quizH().colpi.push({ m: "fantasma", da: idP, a: idL }); }, [idP, idL]);
      await nonTirano(["Giulia", "Luca", "Paky"]);
      h = await finoA(h => h.passo === "domanda", 15000, "domanda con Una alla volta");
      await nella(h, 300); await due("Luca", "f1-una-alla-volta");
      await nella(h, 1700); await due("Luca", "f2-una-alla-volta-dopo");
      await rispondono(h.g);
    } else if (GIRO === "ritocchi") {   // 🐛💥 (6 dic 2026, il Cervello) i morsi del tarlo e l'avviso «Ti hanno colpito!»: online Paky + Luca + Dina che
      //   guarda col link; a ogni domanda un potere su Luca (melma, bombe, ghiaccio, giostra, tarlo, fretta, poi tre insieme); poco dopo l'uscita
      //   delle risposte Luca a 360x780 e 360x640 e Dina (chi ha tirato a chi) a 780 e 640; il tarlo anche fermo, a 2,4 s. Nel diario dove sta
      //   l'avviso e se tocca punteggi, domanda, il 500 o le risposte.
      const TFM = Object.assign({}, TF, { voto: 2500, arg: 1500, arg1: 1500, ris: 1500, ris3: 1500, poteri: 8000, poteriTutti: 300, fermo: 9000, scende: 20000, fermoF: 9000, scendeF: 20000 });
      await ev(async (TFM) => {
        const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM);
        const r = await X.stanza(["Luca"], 3); window.__C = r.C;
        await X.comincia(r.C, r.P);
        await window.apriTel("Dina", { hash: "gioco=quiz&stanza=" + r.C + "&guarda=1", x: 555, prima: w => { w.__QUIZ_TEMPI = X.TEMPI; w.__QUIZ_GIRI = 3; } });
      }, TFM);
      await metti("Luca", 360, 780);
      let h = await HH();
      const idP = h.players.find(p => p.nome === "IL PAPPONE").id, idL = h.players.find(p => p.nome === "Luca").id;
      const vota = () => ev(() => ["Paky", "Luca"].forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)));
      const rispondono = g => ev(async g => {
        const X = window.PROVE_quiz, P = window.finestra("Paky");
        await window.aspetta(() => { const h = P.__quizH(); if (h.passo !== "domanda") return true; ["Paky", "Luca"].forEach(n => X.rispondi(window.finestra(n), g)); return Object.keys(h.risp).length >= 2; }, 25000);
      }, g);
      // dove sta l'avviso (se si vede) e cosa tocca
      const dove = n => ev(n => {
        const w = window.finestra(n), d = w.document, s = d.querySelector(".quiz-avviso>span");
        if (!s || !s.offsetWidth || +w.getComputedStyle(s).opacity < 0.5) return "avviso non visibile";
        const a = s.getBoundingClientRect(), su = (r, b) => r && b && r.width && b.width && r.left < b.right - 1 && b.left < r.right - 1 && r.top < b.bottom - 1 && b.top < r.bottom - 1;
        const R = sel => { const x = d.querySelector(sel); return x && x.offsetWidth ? x.getBoundingClientRect() : null; };
        const tocca = [];
        [].forEach.call(d.querySelectorAll(".quiz-chip"), c => { if (su(a, c.getBoundingClientRect())) tocca.push("punteggio " + ((c.querySelector(".nm") || {}).textContent || "")); });
        if (su(a, R(".quiz-vdom.on .quiz-q"))) tocca.push("domanda");
        if (su(a, R(".quiz-vdom.on .quiz-riga"))) tocca.push("il 500");
        [].forEach.call(d.querySelectorAll(".quiz-vdom.on .quiz-r"), (b, i) => { if (su(a, b.getBoundingClientRect())) tocca.push("risposta " + (i + 1)); });
        return "avviso «" + s.textContent.replace(/\s+/g, " ").trim().slice(0, 60) + "» a y " + Math.round(a.top) + "-" + Math.round(a.bottom) + (tocca.length ? " · ❌ tocca: " + tocca.join(", ") : " · ✅ non tocca niente");
      }, n);
      const scatta = async (n, nome, H) => {
        await ev(([n, H]) => {
          document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; });
          const f = document.getElementById("tel-" + n);
          f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = "360px"; f.style.height = H + "px"; f.style.zIndex = 9999;
          f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize"));
        }, [n, H]);
        await dorme(220);
        await page.screenshot({ path: path.join(DOVE, nome + "-" + H + ".png"), clip: { x: 0, y: 0, width: 360, height: H } });
        scriviD("📸 " + nome + "-" + H + " · " + await dove(n));
      };
      await vota();
      h = await finoA(h => h.passo === "domanda", 20000, "domanda 1"); await rispondono(h.g);
      const GIRI = [["melma"], ["bombe"], ["ghiaccio"], ["giostra"], ["tarlo"], ["fretta"], ["tarlo", "bombe", "fretta"]];
      for (const ms of GIRI) {
        const nome = "r-" + ms.join("-");
        h = await finoA(h => h.passo === "poteri" || h.passo === "voto", 30000, "schermata dei poteri");
        if (h.passo === "voto") { await vota(); h = await finoA(h => h.passo === "poteri", 30000, "schermata dei poteri"); }
        await ev(([ms, idP, idL]) => { const P = window.finestra("Paky"); ms.forEach(m => P.__quizH().colpi.push({ m: m, da: idP, a: idL })); if (ms.length === 1 && ms[0] === "tarlo") P.__quizForza = ["tenente colombo"]; }, [ms, idP, idL]);
        await ev(async () => { await window.aspetta(() => { ["Paky", "Luca"].forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))); return window.finestra("Paky").__quizH().passo !== "poteri"; }, 10000); });
        h = await finoA(h => h.passo === "domanda", 15000, "domanda col potere " + ms.join("+"));
        const t0 = Date.now() - (h.ora - h.esce);
        const resta = t0 + 380 - Date.now(); if (resta > 0) await dorme(resta);
        await scatta("Luca", nome, 780); await scatta("Luca", nome, 640);
        await scatta("Dina", nome + "-dina", 780); await scatta("Dina", nome + "-dina", 640);
        if (ms.indexOf("tarlo") >= 0) {
          const r2 = t0 + 2600 - Date.now(); if (r2 > 0) await dorme(r2);
          await scatta("Luca", nome + "-fermo", 780); await scatta("Luca", nome + "-fermo", 640);
        }
        await scatta("Luca", nome + "-dopo", 780);   // (Luca torna a 780 prima di rispondere)
        await rispondono(h.g);
      }
    } else if (GIRO === "taglio") {   // ✂️ (6 dic 2026, il difetto dell'ospite: «non faceva vedere cosa avevo votato io dal secondo giro») il caso
      //   peggiore: online in 5, Luca su un iPhone piccolo con le barre di Safari (375x548), Giulia 360x600; tre domande con le risposte
      //   lunghe; prima della 2ª e della 3ª tutti tirano un potere (così al risultato c'è la riga di chi ha tirato cosa a chi). A ogni
      //   risultato, finita la rivelazione: sul telefono di Luca e di Giulia i nomi sotto ogni risposta, «✂» = tagliato (non si vede). Foto di Luca.
      const TFM = Object.assign({}, TF, { voto: 2500, arg: 1500, arg1: 1500, fermo: 4000, scende: 8000, ris: 4500, ris3: 4500, poteri: 9000, poteriTutti: 300 });
      const AMICI = ["Giulia", "Luca", "Marco", "Ugo"], TUTTI = ["Paky"].concat(AMICI);
      await ev(async ([TFM, AMICI]) => {
        const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM);
        const r = await X.stanza(AMICI, 1); window.__C = r.C;
        window.finestra("Paky").__quizForza = ["giovane strega che cons", "pesci pagliaccio", "amica geniale"];
        await X.comincia(r.C, r.P);
      }, [TFM, AMICI]);
      const MIS = { Luca: [375, 548], Giulia: [360, 600] };
      const misura = () => ev(MIS => Object.keys(MIS).forEach(n => { const f = document.getElementById("tel-" + n); f.style.width = MIS[n][0] + "px"; f.style.height = MIS[n][1] + "px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); }), MIS);
      await misura();
      const nomi = n => ev(n => {
        const w = window.finestra(n), d = w.document;
        const fuori = (r, b) => r.bottom > b.bottom + 0.5 || r.top < b.top - 0.5 || r.right > b.right + 0.5 || r.left < b.left - 0.5;
        const tagliato = (x, r) => { if (!r.width) return true; for (let a = x.parentElement; a && a !== d.documentElement; a = a.parentElement) { const cs = w.getComputedStyle(a); if ((cs.overflowX !== "visible" || cs.overflowY !== "visible") && fuori(r, a.getBoundingClientRect())) return true; } return r.bottom > w.innerHeight + 0.5; };
        return [].map.call(d.querySelectorAll(".quiz-vdom.on .quiz-r"), b => {
          const tk = b.querySelectorAll(".quiz-tk");
          if (tk.length) return [].filter.call(tk, x => x.offsetWidth && w.getComputedStyle(x).visibility !== "hidden").map(x => { const nn = x.querySelector(".n") || x; return nn.textContent.trim() + (tagliato(nn, nn.getBoundingClientRect()) ? "✂" : ""); }).join(", ");
          const c = b.querySelector(".quiz-chi"), s = c ? c.textContent : ""; if (!s.trim()) return "";
          const tn = c.firstChild, rg = d.createRange(); let da = 0;
          return s.split(" · ").map(pz => { const i = s.indexOf(pz, da); da = i + pz.length; let t = "";
            if (tn && tn.nodeType === 3) { rg.setStart(tn, i); rg.setEnd(tn, i + pz.length); if ([].some.call(rg.getClientRects(), r => r.width > 1 && tagliato(c, r))) t = "✂"; }
            return pz.replace(/\s*[+−-]?[\d.]+\s*$/, "").trim() + t; }).join(", ");
        }).map((s, i) => (i + 1) + ") " + (s || "—")).join("  ") + "  · livello «" + ["stretta", "strettissima", "ra", "rb", "rc", "rd"].filter(k => d.querySelector(".quiz-vdom.on").classList.contains(k)).join(" ") + "»";
      }, n);
      const SC = { Paky: 1, Giulia: 0, Luca: 2, Marco: 0, Ugo: 1 };
      const BERS = { Paky: "Luca", Giulia: "Luca", Luca: "Giulia", Marco: "Luca", Ugo: "Giulia" };
      let visti = 0, h;
      for (let nq = 1; nq <= 3; nq++) {
        h = await finoA(h => h.passo === "voto" || h.passo === "poteri" || h.passo === "domanda", 30000, "domanda " + nq);
        if (h.passo === "voto") { await ev(T => T.forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)), TUTTI); h = await finoA(h => h.passo === "poteri" || h.passo === "domanda", 30000, "domanda " + nq); }
        if (h.passo === "poteri") {
          for (const n of TUTTI) {
            const e = await ev(async ([n, b]) => { const P = window.finestra("Paky").__quizH(), me = P.players.find(p => p.nome === (n === "Paky" ? "IL PAPPONE" : n)), bid = P.players.find(p => p.nome === b).id;
              const mano = (P.mani[me.id] || []).filter(m => !P.colpi.some(c => c.a === bid && c.m === m)); if (!mano.length || P.tirato[me.id]) return "niente";
              return (await window.PROVE_quiz.tira(window.finestra(n), mano[0], b)) || mano[0] + " a " + b; }, [n, BERS[n]]);
            scriviD("⚡ " + n + ": " + e);
          }
          await ev(T => T.forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))), TUTTI);
          h = await finoA(h => h.passo === "domanda", 20000, "domanda " + nq);
        }
        await ev(async ([T, SC]) => { const P = window.finestra("Paky");
          await window.aspetta(() => { const h = P.__quizH(); if (h.passo !== "domanda") return true; T.forEach(n => window.PROVE_quiz.rispondi(window.finestra(n), (h.dom.g + SC[n]) % 4)); return Object.keys(h.risp).length >= T.length; }, 30000); }, [TUTTI, SC]);
        h = await finoA(h => h.passo === "risultato", 30000, "risultato " + nq);
        await dorme(1800);   // (finita la rivelazione: i nomi ci sono tutti)
        for (const n of ["Luca", "Giulia"]) scriviD("👀 domanda " + nq + ", " + n + " " + MIS[n].join("x") + ": " + await nomi(n));
        await ev(() => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-Luca" ? "visible" : "hidden"; }); const f = document.getElementById("tel-Luca"); f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.zIndex = 9999; });
        await dorme(150);
        await page.screenshot({ path: path.join(DOVE, "t" + nq + "-luca-548.png"), clip: { x: 0, y: 0, width: 375, height: 548 } });
        await ev(() => { const f = document.getElementById("tel-Luca"); f.style.transform = "scale(.5)"; f.style.left = "185px"; f.style.zIndex = ""; document.querySelectorAll("iframe").forEach(x => { x.style.visibility = "visible"; }); });
        visti++;
      }
      scriviD("✅ risultati guardati: " + visti);
    } else if (GIRO === "fila") {   // 👀 (13 dic 2026 sera, la fila dei gettoni) online in 6 (Paky, Giulia, Luca, Marco, Ugo, Sara): rispondono in
      //   quest'ordine Sara, Marco, Paky, Giulia, Ugo, Luca (Paky e Ugo sulla stessa); i passi rallentati (2,4 s) per fotografare Luca a 360x780
      //   a ogni gettone, poi quando si accende; alla fine la striscia di tutte le foto (striscia.png).
      const TFM = Object.assign({}, TF, { voto: 2500, arg: 1500, arg1: 1500, fermo: 8000, scende: 8000, grazia: 700, ris: 5000, ris3: 5000,
        rivVia: 1500, rivAcc: 1500, filaPasso: 2400, filaMax: 60000, filaAttesa: 2400 });
      const RIS = () => ev(() => { const h = window.finestra("Paky").__quizH(); return { passo: h.passo, ris: h.ris || null, ora: Date.now() }; });
      const scattaF = async (n, nome) => {
        await ev(([n]) => {
          document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; });
          const f = document.getElementById("tel-" + n);
          f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = "360px"; f.style.height = "780px"; f.style.zIndex = 9999;
          f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize"));
        }, [n]);
        await dorme(150);
        await page.screenshot({ path: path.join(DOVE, nome + ".png"), clip: { x: 0, y: 0, width: 360, height: 780 } });
        scriviD("📸 " + nome); return nome + ".png";
      };
      const allOra = async t => { const r = await RIS(), resta = t - r.ora; if (resta > 0) await dorme(resta); };
      const nomi = ["Giulia", "Luca", "Marco", "Ugo", "Sara"], ORD = ["Sara", "Marco", "Paky", "Giulia", "Ugo", "Luca"], SC = { Sara: 0, Marco: 2, Paky: 1, Giulia: 3, Ugo: 1, Luca: 2 };
      await ev(async ([nomi, TFM]) => {
        window.COPIONE.aiuti.pulisci();
        const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM);
        const r = await X.stanza(nomi, 1); window.__C = r.C;
        await X.comincia(r.C, r.P);
      }, [nomi, TFM]);
      let h = await finoA(h => h.passo === "domanda" || h.passo === "voto", 25000, "voto o domanda");
      if (h.passo === "voto") { await ev(() => [].forEach.call(document.querySelectorAll("iframe"), f => window.PROVE_quiz.vota(f.contentWindow, 0))); h = await finoA(h => h.passo === "domanda", 25000, "domanda 1"); }
      await dorme(900);
      for (const n of ORD) {
        await ev(async ([n, i]) => { const P = window.finestra("Paky"); await window.aspetta(() => { window.PROVE_quiz.rispondi(window.finestra(n), i); return Object.keys(P.__quizH().risp || {}).length && P.__quizH().risp[Object.keys(P.__quizH().risp).pop()]; }, 5000); }, [n, (h.g + SC[n]) % 4]);
        await dorme(250);
      }
      let r = null; const t0 = Date.now();
      for (;;) { r = await RIS(); if (r.passo === "risultato" && r.ris) break; if (Date.now() - t0 > 40000) throw new Error("niente risultato"); await dorme(60); }
      const R = r.ris, n = (R.fila || []).length, foto = [];
      scriviD("👀 fila: " + (R.fila || []).join(",") + " · passo " + R.fPasso + " · si accende a " + R.acc + " · la giusta è la " + (R.g + 1));
      await allOra(R.parte - 900); foto.push(await scattaF("Luca", "0-tempo-scaduto"));
      for (let k = 0; k < n; k++) { await allOra(R.parte + k * R.fPasso + 900); foto.push(await scattaF("Luca", (k + 1) + "-gettone-" + (k + 1))); }
      await allOra(R.parte + R.acc + 900); foto.push(await scattaF("Luca", (n + 1) + "-si-accende"));
      // la striscia: tutte le foto in fila, rimpicciolite
      const html = "<body style='margin:0;background:#111;display:flex;gap:8px;padding:8px'>" + foto.map(f => "<img style='width:240px' src='file:///" + path.join(DOVE, f).replace(/\\/g, "/") + "'>").join("") + "</body>";
      const pg = await page.context().newPage(); await pg.setViewportSize({ width: foto.length * 248 + 8, height: 536 });
      fs.writeFileSync(path.join(DOVE, "striscia.html"), html); await pg.goto("file:///" + path.join(DOVE, "striscia.html").replace(/\\/g, "/")); await pg.waitForTimeout(500);
      await pg.screenshot({ path: path.join(DOVE, "striscia.png"), fullPage: true }); await pg.close();
      scriviD("📸 striscia.png");
    } else if (GIRO === "rivelazione") {   // 👀 (6 dic 2026, il proprietario: «a partire da chi ha sbagliato fino a chi ha fatto giusto… non tutto
      //   insieme») la rivelazione a passi, coi passi rallentati per fotografarli a due misure. 1) online in 5 (Paky, Giulia, Luca, Marco, Ugo),
      //   tutti su risposte diverse (Paky e Ugo sulla stessa sbagliata, Giulia e Luca su altre due, Marco giusta): Luca a ogni passo, Marco alla
      //   giusta e ai punti. 2) online in 3 (Paky, Giulia, Luca) tutti giusti: Luca prima, alla giusta e ai punti. Col gioco di prima (niente
      //   passi) due foto: subito e dopo 2,5 s.
      const TFM = Object.assign({}, TF, { voto: 2500, arg: 1500, arg1: 1500, fermo: 3000, scende: 8000, grazia: 700, ris: 6000, ris3: 6000,
        rivVia: 1500, rivPasso: 2600, rivPausa: 1600, rivPunti: 1600 });
      const RIS = () => ev(() => { const h = window.finestra("Paky").__quizH(); return { passo: h.passo, nq: h.nq, ris: h.ris || null, ora: Date.now() }; });
      let SUB = DOVE;
      const scattaR = async (n, nome) => {
        for (const H of [780, 640]) {
          await ev(([n, H]) => {
            document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; });
            const f = document.getElementById("tel-" + n);
            f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = "360px"; f.style.height = H + "px"; f.style.zIndex = 9999;
            f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize"));
          }, [n, H]);
          await dorme(200);
          await page.screenshot({ path: path.join(SUB, nome + "-" + H + ".png"), clip: { x: 0, y: 0, width: 360, height: H } });
        }
        scriviD("📸 " + path.basename(SUB) + "/" + nome + " (" + n + ")");
      };
      const allOra = async t => { const r = await RIS(), resta = t - r.ora; if (resta > 0) await dorme(resta); };
      async function una(nomi, sceglie, foto) {
        await ev(async ([nomi, TFM]) => {
          window.COPIONE.aiuti.pulisci();
          const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM);
          const r = await X.stanza(nomi, 1); window.__C = r.C;
          await X.comincia(r.C, r.P);
        }, [nomi, TFM]);
        let h = await finoA(h => h.passo === "domanda" || h.passo === "voto", 25000, "voto o domanda");
        if (h.passo === "voto") { await ev(() => [].forEach.call(document.querySelectorAll("iframe"), f => window.PROVE_quiz.vota(f.contentWindow, 0))); h = await finoA(h => h.passo === "domanda", 25000, "domanda 1"); }
        await dorme(700);
        const tutti = ["Paky"].concat(nomi);
        await ev(async ([tutti, sc, g]) => {
          const P = window.finestra("Paky"), quanti = tutti.filter(n => sc[n] != null).length;
          await window.aspetta(() => { const h = P.__quizH(); if (h.passo !== "domanda") return true; tutti.forEach(n => { if (sc[n] != null) window.PROVE_quiz.rispondi(window.finestra(n), (g + sc[n]) % 4); }); return Object.keys(h.risp || {}).length >= quanti; }, 20000);
        }, [tutti, sceglie, h.g]);
        let r = null; const t0 = Date.now();
        for (;;) { r = await RIS(); if (r.passo === "risultato" && r.ris) break; if (Date.now() - t0 > 30000) throw new Error("niente risultato"); await dorme(60); }
        if (r.ris.parte == null) {   // 🕰️ il gioco di prima: tutto insieme
          scriviD("🕰️ il gioco di prima: niente passi");
          await scattaR(foto[0], "0-subito"); await dorme(1500); await scattaR(foto[0], "1-dopo");
          return;
        }
        const R = r.ris, n = R.ord.length, tG = R.parte + n * R.passo + R.pausa, tP = tG + R.punti;
        scriviD("👀 sbagliate scelte nell'ordine " + R.ord.map(i => i + 1).join(", ") + ", la giusta è la " + (R.g + 1));
        await allOra(R.parte - 1200); await scattaR(foto[0], "0-tempo-scaduto");
        for (let k = 0; k < n; k++) { await allOra(R.parte + k * R.passo + 700); await scattaR(foto[0], (k + 1) + "-sbagliata-" + (k + 1)); }
        await allOra(tG + 500); await scattaR(foto[0], (n + 1) + "-giusta"); if (foto[1]) await scattaR(foto[1], (n + 1) + "-giusta-" + foto[1].toLowerCase());
        await allOra(tP + 600); await scattaR(foto[0], (n + 2) + "-punti"); if (foto[1]) await scattaR(foto[1], (n + 2) + "-punti-" + foto[1].toLowerCase());
      }
      SUB = path.join(DOVE, "in5"); fs.mkdirSync(SUB, { recursive: true });
      await una(["Giulia", "Luca", "Marco", "Ugo"], { Paky: 1, Giulia: 2, Luca: 3, Marco: 0, Ugo: 1 }, ["Luca", "Marco"]);
      SUB = path.join(DOVE, "in3"); fs.mkdirSync(SUB, { recursive: true });
      await una(["Giulia", "Luca"], { Paky: 0, Giulia: 0, Luca: 0 }, ["Luca"]);
    } else if (GIRO === "stelle") {   // ⭐ (6 dic 2026) facile, media e difficile: online Paky + Giulia + Luca, 1 categoria; Luca all'annuncio (la scala
      //   ⭐ 400 · ⭐⭐ 500 · ⭐⭐⭐ 600) e alle 3 domande (le stelline e il numero d'oro che parte dal suo valore), a 360x780 e 360x640.
      //   Col gioco di prima (--quiz): «3 domande» e il 500.
      const TFS = Object.assign({}, TF, { voto: 2500, arg: 6000, arg1: 6000, fermo: 12000, scende: 20000, grazia: 700, ris: 2500, ris3: 2500, poteri: 4000, poteriTutti: 300 });
      await ev(async (TFS) => { window.COPIONE.aiuti.pulisci(); const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFS); const r = await X.stanza(["Giulia", "Luca"], 1); window.__C = r.C; await X.comincia(r.C, r.P); }, TFS);
      await finoA(h => h.passo === "voto", 25000, "voto");
      await ev(() => [].forEach.call(document.querySelectorAll("iframe"), f => window.PROVE_quiz.vota(f.contentWindow, 0)));
      await finoA(h => h.passo === "argomento", 25000, "annuncio");
      await dorme(700); await due("Luca", "0-annuncio");
      for (let nd = 1; nd <= 3; nd++) {
        const h = await finoA(h => h.passo === "domanda" && h.nd === nd, 40000, "domanda " + nd);
        await nella(h, 900);
        const d = await ev(() => { const x = window.finestra("Paky").__quizH(); return x.dom.d || 0; });
        scriviD("⭐ domanda " + nd + ": livello " + d);
        await due("Luca", nd + "-domanda");
        await ev(g => ["Paky", "Giulia", "Luca"].forEach(n => window.PROVE_quiz.rispondi(window.finestra(n), g)), h.g);
        if (nd < 3) { await finoA(h => h.passo === "poteri", 30000, "poteri"); await dorme(300); await ev(() => ["Paky", "Giulia", "Luca"].forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n)))); }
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
    } else if (GIRO === "passi") {   // ❄️ (8 dic 2026, il proprietario: «appena messo… illeggibile… con un colpo qualcosina… manca l'ultimo colpo…
      //   sfocata ma leggibile») il ghiaccio su Luca a ogni colpo, a 360x780 e 360x640: appena messo, 1, 2, 3 colpi sulla 1ª risposta, la scala
      //   (1ª a 3 colpi, 2ª a 2, 3ª a 1, 4ª appena messa), rotto. Con --misura il computer rallentato ×4 e i fotogrammi dopo ogni colpo.
      const TFM = Object.assign({}, TF, { voto: 2500, arg: 1500, arg1: 1500, ris: 1500, ris3: 1500, poteri: 8000, poteriTutti: 300, fermo: 60000, scende: 20000 });
      await ev(async (TFM) => { const X = window.PROVE_quiz; Object.assign(X.TEMPI, TFM); const r = await X.stanza(["Luca"], 3); window.__C = r.C; await X.comincia(r.C, r.P); }, TFM);
      // le domande (per testo; --forza "a|b"): la 2ª, col ghiaccio, ha risposte lunghe
      await ev(f => { window.finestra("Paky").__quizForza = f.split("|"); }, arg.forza || "Da quale animale si ricava la seta|Thierry Herm");
      let h = await HH();
      const idP = h.players.find(p => p.nome === "IL PAPPONE").id, idL = h.players.find(p => p.nome === "Luca").id;
      const vota = () => ev(() => ["Paky", "Luca"].forEach(n => window.PROVE_quiz.vota(window.finestra(n), 0)));
      await vota();
      h = await finoA(h => h.passo === "domanda", 20000, "domanda 1");
      await ev(async g => { const P = window.finestra("Paky"); await window.aspetta(() => { const h = P.__quizH(); if (h.passo !== "domanda") return true; ["Paky", "Luca"].forEach(n => window.PROVE_quiz.rispondi(window.finestra(n), g)); return Object.keys(h.risp).length >= 2; }, 25000); }, h.g);
      h = await finoA(h => h.passo === "poteri", 30000, "schermata dei poteri");
      await ev(([idP, idL]) => { window.finestra("Paky").__quizH().colpi.push({ m: "ghiaccio", da: idP, a: idL }); }, [idP, idL]);
      await ev(async () => { await window.aspetta(() => { ["Paky", "Luca"].forEach(n => window.PROVE_quiz.nonTiro(window.finestra(n))); return window.finestra("Paky").__quizH().passo !== "poteri"; }, 10000); });
      h = await finoA(h => h.passo === "domanda", 15000, "domanda col ghiaccio");
      await nella(h, 1200);
      await metti("Luca", 360, 780);
      const cdp = arg.misura ? await ctx.newCDPSession(page) : null;
      // un colpo sulla lastra della risposta k (dall'alto)
      const tocca = k => ev(k => { const L = window.finestra("Luca"), b = [].slice.call(L.document.querySelectorAll(".quiz-r")).sort((a, c) => a.getBoundingClientRect().top - c.getBoundingClientRect().top)[k];
        const g = b && b.querySelector(".quiz-ghiaccio:not(.rotto)"); if (!g) return "niente lastra"; const r = g.getBoundingClientRect();
        g.dispatchEvent(new L.PointerEvent("pointerdown", { bubbles: true, cancelable: true, clientX: r.left + r.width * 0.3, clientY: r.top + r.height / 2, pointerId: 1, isPrimary: true })); return ""; }, k);
      const stato = () => ev(() => { const L = window.finestra("Luca"); return [].slice.call(L.document.querySelectorAll(".quiz-r")).sort((a, c) => a.getBoundingClientRect().top - c.getBoundingClientRect().top)
        .map(b => { const g = b.querySelector(".quiz-ghiaccio:not(.rotto)"), v = g && g.querySelector(".quiz-gvel"), m = /blur\(([\d.]+)px\)/.exec(L.getComputedStyle(b.querySelector(".tx")).filter);
          return g ? ((g.querySelector(".quiz-gb b") || {}).textContent || "?") + " (sfocata " + (m ? m[1] : 0) + "px" + (v ? ", velo " + (+L.getComputedStyle(v).opacity).toFixed(2) : "") + ")" : "aperta"; }).join(" · "); });
      // i fotogrammi del telefono di Luca per ms dopo un colpo (rallentato ×4 con --misura)
      const fotogrammi = ms => ev(ms => new Promise(res => { const L = window.finestra("Luca"), t = []; let t0 = L.performance.now(); const f = x => { t.push(x); if (x - t0 < ms) L.requestAnimationFrame(f); else res(t); }; L.requestAnimationFrame(f); }), ms);
      const colpo = async (k, nome) => {
        if (cdp) await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
        const pf = cdp ? fotogrammi(1200) : null; await tocca(k);
        if (pf) { const t = await pf; await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 }); const d = []; for (let i = 1; i < t.length; i++) d.push(t[i] - t[i - 1]); d.sort((a, b) => b - a);
          scriviD("⏱️ " + nome + " (×4): " + t.length + " fotogrammi in 1,2 s, il più lungo " + d[0].toFixed(0) + " ms, sopra 50 ms: " + d.filter(x => x > 50).length); }
        else await dorme(420);
      };
      if (arg.misura === "12") {   // ⏱️ 12 colpi (3 per risposta, mai il 4°) col computer rallentato ×4: il fotogramma più lungo e quelli sopra 50 ms, colpo per colpo
        if (arg.fermasfoca) await ev(() => { const L = window.finestra("Luca"), st = L.document.createElement("style"); st.textContent = ".quiz-r.gelo .tx{filter:blur(2.6px)!important}"; L.document.head.appendChild(st); });
        const lun = [], sopra = [];
        for (let i = 0; i < 12; i++) {
          await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 }); const pf = fotogrammi(1200); await tocca(i % 4); const t = await pf;
          await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 }); const d = []; for (let j = 1; j < t.length; j++) d.push(t[j] - t[j - 1]); d.sort((a, b) => b - a);
          lun.push(Math.round(d[0])); sopra.push(d.filter(x => x > 50).length); await dorme(300);
        }
        const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
        scriviD("⏱️ 12 colpi ×4" + (arg.fermasfoca ? " (sfocatura ferma)" : "") + ": più lungo " + lun.join(" ") + " · mediana " + med(lun) + " ms · sopra 50 ms in tutto " + sopra.reduce((a, b) => a + b, 0) + " · " + await stato());
        return;
      }
      scriviD("🧊 appena messo: " + await stato()); await due("Luca", "0-appena-messo");
      await colpo(0, "1 colpo"); scriviD("🧊 un colpo sulla 1ª: " + await stato()); await due("Luca", "1-un-colpo");
      await colpo(0, "2 colpi"); scriviD("🧊 due colpi: " + await stato()); await due("Luca", "2-due-colpi");
      await colpo(0, "3 colpi"); scriviD("🧊 manca l'ultimo: " + await stato()); await due("Luca", "3-manca-l-ultimo");
      await tocca(1); await dorme(150); await tocca(1); await dorme(150); await tocca(2); await dorme(450);
      scriviD("🧊 la scala: " + await stato()); await due("Luca", "4-scala");
      await colpo(0, "rotto"); await dorme(500); scriviD("🧊 rotto: " + await stato()); await due("Luca", "5-rotto");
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
