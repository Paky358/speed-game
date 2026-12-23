// 🎞️ Il Quiz, partite intere di controllo (vedi motore.js). ospite: uno appena arrivato da TikTok apre la stanza, tre amici (uno ospite dal link),
//   Normale, 5 categorie, tutti i poteri, la sfida a sorpresa, uno guarda col link non serve qui; ‹ e «indietro» a metà. due: in 2, Corta.
const POT = ["melma", "bombe", "ghiaccio", "giostra", "tarlo", "fretta", "buio", "fantasma"];
async function apriDaOspite(M, n, k, titolo) {
  await M.apri(n, k, { profilo: false, cerca: "da=tiktok" });
  await M.aspetta(n => !!window.finestra(n).document.querySelector(".bp-come"), n, 10000, "«Come ti chiami?»"); await M.dorme(500); await M.foto("ospite-come-ti-chiami", "A"); await M.nomeOspite(n);
  await M.clicca(n, /Gioca/, ".bp-gioca"); await M.aspetta(n => !!window.finestra(n).document.querySelector(".tessera"), n, 10000, "la home"); await M.dorme(1200); await M.foto("ospite-home", "A");
  await M.aspetta(([n, t]) => { const x = [].find.call(window.finestra(n).document.querySelectorAll(".tessera"), t0 => (t0.querySelector("h2") || {}).textContent === t); if (x) x.click(); return !!x; }, [n, titolo], 6000, "la tessera " + titolo);
  await M.dorme(900); await M.foto("ospite-come-giocate", "A"); M.scrivi("come giocate: " + (await M.testo(n)).slice(0, 400));
}
async function apriStanza(M, n) {
  if (!await M.clicca(n, /apro io/i)) await M.clicca(n, /Con gli amici|Online/i, ".modo-grande");
  await M.dorme(900); await M.foto("prima-della-stanza", "A"); M.scrivi("prima della stanza: " + (await M.testo(n)).slice(0, 300));
}
async function codice(M, n) {
  await M.clicca(n, /Apri la stanza/);
  return M.aspetta(n => { const b = window.finestra(n).document.querySelector(".sl-cod b"); return b && /^[A-Z0-9]{4}$/.test(b.textContent) ? b.textContent : null; }, n, 8000, "il codice della stanza");
}
// gioca da sola fino alla classifica: ogni telefono coi suoi tempi (umani), poteri tutti diversi
async function gioca(M, C, tel, opz) {
  await M.ev(([C, tel, POT]) => {
    const W = window, X = W.PROVE_quiz, vm = W.COPIONE.aiuti.vm, rnd = (a, b) => a + Math.random() * (b - a), F = n => W.finestra(n), S = W.__SG = { passo: "", quando: {}, tiri: {}, note: [] };
    const nome = n => { const p = (vm(C).players || []).find(p => p.id === S.id[n]); return p && p.nome; };
    S.id = {}; const posti = (vm(C).players || []); 
    S.host = tel.find(n => F(n).__quizH && F(n).__quizH());
    tel.forEach(n => { const io = F(n).document.querySelector(".quiz-chip.io .nm, .quiz-chip.mio .nm"); S.id[n] = null; }); S.nomi = {};
    S.gira = setInterval(() => { try {
      const v = vm(C), k = v.giro + "." + (v.nq || 0) + "." + v.passo; if (k !== S.passo) { S.passo = k; S.da = Date.now(); S.quando = {}; }
      const t = Date.now() - S.da, H = S.host && F(S.host).__quizH && F(S.host).__quizH();
      tel.forEach((n, i) => {
        const w = F(n); if (!w || S.fermo === n) return; const q = S.quando[n] = S.quando[n] || {};
        if (v.passo === "voto") { if (!q.v) q.v = rnd(1200, 4500); if (t > q.v && !q.fv) q.fv = X.vota(w, v.giro % 2 ? 0 : i % 3); }
        if (v.passo === "poteri") { if (!q.p) q.p = rnd(1500, 5500); if (t > q.p && !q.fp) { q.fp = 1; const al = [].map.call(w.document.querySelectorAll(".quiz-chip .nm"), e => e.textContent); S.tiri[n] = S.tiri[n] || 0;
          const pot = POT[(S.tiri[n]++ + i * 3) % 8]; X.potSuo = pot;
          (async () => { const carta = [].find.call(w.document.querySelectorAll(".quiz-vpot.on button.quiz-pcarta"), b => b.offsetParent && !b.disabled && !b.classList.contains("quiz-pnon")); if (!carta) return; const lista = [].filter.call(w.document.querySelectorAll(".quiz-vpot.on button.quiz-pcarta"), b => b.offsetParent && !b.disabled && !b.classList.contains("quiz-pnon")); lista[Math.floor(Math.random() * lista.length)].click(); await W.dorme(900); const bb = [].filter.call(w.document.querySelectorAll(".quiz-vpot.on .quiz-ptok"), b => b.offsetParent && !b.disabled); if (bb.length) bb[(S.tiri[n] + i) % bb.length].click(); })(); } }
        if (v.passo === "domanda" && H && H.dom) { const el = w.document.querySelector(".quiz-vdom.on"); if (!el || el.classList.contains("scrive")) return; if (!q.d) { q.t0 = Date.now(); q.d = rnd(1500, 7000); q.i = Math.random() < [.75, .6, .5, .6][i] ? H.dom.g : Math.floor(Math.random() * 4); if (Math.random() < .06) q.d = 1e9; } if (Date.now() - q.t0 > q.d && !q.fd) { const u = q.ult || 0; if (Date.now() - u > 350) { q.ult = Date.now(); X.rispondi(w, q.i); if ([].some.call(el.querySelectorAll(".quiz-r"), b => b.classList.contains("mia") || b.classList.contains("scelta"))) q.fd = 1; } } }
        if (v.passo === "smista") { if (Date.now() - (q.s || 0) > 1100 + i * 350) { q.s = Date.now(); const c = [].find.call(w.document.querySelectorAll(".quiz-vsm.on .quiz-smcarta"), c => !c.classList.contains("dietro") && c.style.pointerEvents !== "none"); if (c) X.sm.trascina(w, Math.random() < .5 ? 1 : 0); } }
        if (v.passo === "abbina") { if (Date.now() - (q.a || 0) > 1300 + i * 350) { q.a = Date.now(); const pz = l => [].filter.call(w.document.querySelectorAll(".quiz-vab.on .quiz-abgr:not(.esce) .quiz-abp." + l), b => !b.classList.contains("fatto")), s = pz("sx"), d = pz("dx"); if (s.length) { const a = s[0], b = Math.random() < .8 ? d.find(x => x.__x === a.__x) : d[0], tc = b => { const r = b.getBoundingClientRect(); b.dispatchEvent(new w.PointerEvent("pointerdown", { pointerId: 7, bubbles: true, cancelable: true, clientX: r.left + 9, clientY: r.top + 9, pointerType: "touch", isPrimary: true })); }; tc(a); setTimeout(() => b && tc(b), 350); } } }
      });
    } catch (e) { S.note.push(String(e.message)); } }, 60);
  }, [C, tel, POT]);
  let ult = "", t1 = Date.now(), tp = Date.now(), passi = [], fatto = 0;
  for (;;) {
    const v = await M.ev(C => { const v = window.COPIONE.aiuti.vm(C); return { fase: v.fase, passo: v.passo, giro: v.giro, nq: v.nq || 0, nd: v.nd, dom: v.dom && v.dom.q, note: window.__SG.note.splice(0) }; }, C);
    v.note.forEach(n => M.scrivi("nota copione: " + n));
    const k = v.fase === "gioco" ? v.giro + "." + v.nq + "-" + v.passo : v.fase;
    if (k !== ult) { const d = (Date.now() - tp) / 1000; if (ult) M.scrivi("⏱️ " + ult + ": " + d.toFixed(1) + " s"); M.scrivi("➡️ " + k + (v.passo === "domanda" ? " · " + v.dom : "")); ult = k; tp = Date.now(); t1 = 0; await M.dorme(250); await M.foto(k); if (v.fase !== "gioco") break; continue; }
    if (Date.now() - t1 > 1500) { t1 = Date.now(); await M.foto(k); }
    if (opz && opz.durante && !fatto && v.giro === 2 && v.passo === "domanda") { fatto = 1; await opz.durante(); }
    if (Date.now() - tp > 90000) throw new Error("fermi da 90 s in " + k);
    await M.dorme(80);
  }
  await M.ev(() => clearInterval(window.__SG.gira));
  for (let i = 0; i < 8; i++) { await M.dorme(1500); await M.foto("fine" + i); }
  for (const n of tel) M.scrivi("fine " + n + ": " + (await M.testo(n)).slice(0, 400));
}
const pronta = (M, C, q) => M.aspetta(([C, q]) => { const v = window.COPIONE.aiuti.vm(C); return (v.posti || v.players || []).length >= q; }, [C, q], 12000, q + " in saletta");
const comincia = async (M, C, n) => { await M.aspetta(n => window.clicca(window.finestra(n), /Comincia/), n, 6000, "«Comincia»"); for (let i = 0; i < 3; i++) { await M.dorme(500); await M.foto("si-comincia"); } await M.aspetta(C => window.COPIONE.aiuti.vm(C).fase === "gioco", C, 12000, "la partita"); };
// ‹ e il tasto «indietro» in partita, senza uscire
const uscite = (M, n) => async () => {
  await M.ev(() => { clearInterval(window.__autoConferma); window.__autoConferma = null; window.__siFermo = true; });
  await M.ev(n => window.finestra(n).history.back(), n); await M.dorme(600); await M.foto("tasto-indietro"); M.scrivi("dopo «indietro»: " + (await M.testo(n)).slice(-220));
  if (!await M.clicca(n, /^\s*Resta/)) M.scrivi("❗ niente tasto per restare");
  await M.dorme(500);
  const es = await M.ev(n => { const b = [].find.call(window.finestra(n).document.querySelectorAll("button"), b => b.offsetParent && (/^\s*‹/.test(b.textContent) || b.getAttribute("aria-label") === "Esci")); if (b) b.click(); return b && b.outerHTML.slice(0, 120); }, n);
  await M.dorme(600); await M.foto("tasto-esci"); M.scrivi("tasto ‹: " + es + " · " + (await M.testo(n)).slice(-220)); await M.restaTutti();
};
module.exports = { apriDaOspite, carica: ["quiz/prove.js", "quiz/smista.js"], giri: {
  ospite: async M => {
    await apriDaOspite(M, "Tik", 0, "Il Quiz"); await apriStanza(M, "Tik"); const C = await codice(M, "Tik"); await M.dorme(1500); await M.foto("saletta-da-solo", "A"); M.scrivi("saletta da solo: " + (await M.testo("Tik")).slice(0, 400));
    await M.apri("Giulia", 1, { hash: "gioco=quiz&stanza=" + C }); await M.dorme(700);
    await M.apri("Nina", 2, { hash: "gioco=quiz&stanza=" + C, profilo: false }); await M.aspetta(n => !!window.finestra(n).document.querySelector(".bp-come"), "Nina", 10000, "ospite dal link"); await M.dorme(600); await M.foto("ospite-dal-link"); await M.nomeOspite("Nina"); await M.clicca("Nina", /Gioca/, ".bp-gioca");
    await M.apri("Mariantonietta B", 3, { hash: "gioco=quiz&stanza=" + C }); await pronta(M, C, 4); await M.dorme(1200); await M.foto("saletta-in-4");
    await comincia(M, C, "Tik"); await gioca(M, C, ["Tik", "Giulia", "Nina", "Mariantonietta B"], { durante: uscite(M, "Giulia") });
  },
  due: async M => {
    await M.apri("Paky", 0, {}); await M.dorme(1000); await M.aspetta(n => { const x = [].find.call(window.finestra(n).document.querySelectorAll(".tessera"), t0 => (t0.querySelector("h2") || {}).textContent === "Il Quiz"); if (x) x.click(); return !!x; }, "Paky", 6000, "la tessera"); await M.dorme(800); await M.foto("come-giocate", "A");
    await apriStanza(M, "Paky"); await M.clicca("Paky", /Corta/); await M.dorme(300); await M.foto("regole-corta", "A"); const C = await codice(M, "Paky");
    await M.apri("Luca", 1, { hash: "gioco=quiz&stanza=" + C }); await pronta(M, C, 2); await M.dorme(1200); await M.foto("saletta-in-2");
    await comincia(M, C, "Paky"); await gioca(M, C, ["Paky", "Luca"]);
  },
  // la prova corta di quando si aggiungono domande (23 dic 2026): in 2, tre categorie decise qui (QUIZ_CAT=social,marche,calcio), foto a tutto
  nuove: async M => {
    const cat = (process.env.QUIZ_CAT || "social,marche,calcio").split(","), opz = cat.map((c, i) => [c, cat[(i + 1) % cat.length], cat[(i + 2) % cat.length]]);
    await M.apri("Paky", 0, {}); await M.dorme(1000); await M.aspetta(n => { const x = [].find.call(window.finestra(n).document.querySelectorAll(".tessera"), t0 => (t0.querySelector("h2") || {}).textContent === "Il Quiz"); if (x) x.click(); return !!x; }, "Paky", 6000, "la tessera"); await M.dorme(800);
    await apriStanza(M, "Paky"); await M.clicca("Paky", /Corta/); await M.dorme(300); const C = await codice(M, "Paky");
    await M.apri("Luca", 1, { hash: "gioco=quiz&stanza=" + C }); await pronta(M, C, 2);
    await M.ev(opz => ["Paky", "Luca"].forEach(n => { const w = window.finestra(n); w.__quizOpz = opz.map(o => o.slice()); w.__QUIZ_GIRI = opz.length; }), opz);
    await comincia(M, C, "Paky"); M.scrivi("categorie: " + await M.ev(() => (window.finestra("Paky").SG_QUIZ_ARG || []).length)); await gioca(M, C, ["Paky", "Luca"]);
  } } };
