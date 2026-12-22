// 🎞️ La linea del tempo, partite intere di controllo (vedi motore.js). ospite: uno arrivato da TikTok apre la stanza, in 4 online (regole di partenza);
//   due: online in 2; insieme: online in 4 «⚡ Tutti insieme»; solo: da solo sul telefono; locale: in 3 sullo stesso telefono.
const TIT = "La Linea del Tempo";
async function gioca(M, tel, opz) {
  opz = opz || {};
  await M.ev(tel => {
    const W = window, rnd = (a, b) => a + Math.random() * (b - a), S = W.__TLG = { note: [], fermo: {}, u: {} };
    const vis = e => e && e.offsetParent && !e.disabled && e.getBoundingClientRect().width > 4;
    const anni = {};
    const giusto = (w, slots) => { const f = slots[0] && slots[0].querySelector(".fant"); if (!f) return -1; if (!anni.ok) { (w.SG_CATEGORIE || []).forEach(c => (c.eventi || []).forEach(e => { anni[e.titolo] = e.anno; })); anni.ok = 1; }
      const t = Object.keys(anni).filter(k => k !== "ok" && f.textContent.indexOf(k) >= 0).sort((a, b) => b.length - a.length)[0]; if (!t) return -1;
      const ev = [].filter.call(w.document.querySelectorAll(".tl-asse .tl-ev"), e => !e.closest(".tl-slot") && !e.classList.contains("tent")); let i = 0; ev.forEach(e => { const k = Object.keys(anni).filter(k => k !== "ok" && e.textContent.indexOf(k) >= 0).sort((a, b) => b.length - a.length)[0]; if (k && anni[k] < anni[t]) i++; }); return Math.min(i, slots.length - 1); };
    S.gira = setInterval(() => tel.forEach(n => { try {
      const w = W.finestra(n); if (!w || S.fermo[n]) return; const d = w.document, u = S.u[n] = S.u[n] || {};
      const slots = [].filter.call(d.querySelectorAll(".tl-slot"), vis), vota = [].find.call(d.querySelectorAll(".tl-vota"), vis), conf = [].find.call(d.querySelectorAll(".tl-conferma"), vis), tasto = [].filter.call(d.querySelectorAll("button"), b => vis(b) && /▶\s*$/.test(b.textContent) && !b.closest(".fine-tasti,.saletta-schermo"))[0];
      const k = (vota ? "V" : "") + (slots.length ? "S" + slots.length + (slots[0].querySelector(".fant") || {}).textContent : "") + (tasto ? "T" + tasto.textContent : "");
      if (k !== u.k) { u.k = k; u.t = Date.now(); u.a = vota ? rnd(1800, 5000) : slots.length ? rnd(2500, 8000) : rnd(2500, 3500); u.f = 0; u.r = Math.random(); }
      const t = Date.now() - u.t; if (!k || t < u.a) return;
      if (vota) { if (u.r < .6 || !slots.length) { if (!u.f) { u.f = 1; vota.querySelector(".passo").click(); } } else if (!u.f) { u.f = 1; const g = giusto(w, slots); slots[g >= 0 ? g : 0].click(); } else if (t > u.a + 1200 && u.f === 1) { u.f = 2; [].find.call(vota.querySelectorAll("button"), b => !b.classList.contains("passo")).click(); } }
      else if (slots.length && !u.f) { u.f = 1; const g = giusto(w, slots); slots[u.r < .6 && g >= 0 ? g : Math.floor(Math.random() * slots.length)].click(); }
      else if (conf && u.f === 1 && t > u.a + 1500) { u.f = 2; conf.click(); }
      else if (tasto && !slots.length && !u.f) { u.f = 1; tasto.click(); }
      else if (tasto && slots.length && !conf && u.f === 1 && t > u.a + 2500) { u.f = 2; tasto.click(); }
    } catch (e) { S.note.push(n + ": " + e.message); } }), 90);
  }, tel);
  const firma = () => M.ev(tel => { const f = x => { const d = window.finestra(x).document, b = d.querySelector(".tl-stato"), v = !!d.querySelector(".fine-tasti") || /Classifica finale|Partita finita/.test(d.body.innerText); return (v ? "FINE " : "") + ((b || {}).textContent || "").slice(0, 60) + ([].some.call(d.querySelectorAll(".tl-esito,.tl-verd"), e => e.offsetParent) ? " [esito]" : ""); }; return { k: f(tel[0]), note: window.__TLG.note.splice(0, 3) }; }, tel);
  let ult = "", t1 = 0, tp = Date.now(), t0 = Date.now(), fatto = 0;
  for (;;) {
    const v = await firma(); v.note.forEach(n => M.scrivi("nota copione: " + n));
    if (v.k !== ult) { if (ult) M.scrivi("⏱️ «" + ult + "»: " + ((Date.now() - tp) / 1000).toFixed(1) + " s"); ult = v.k; tp = Date.now(); t1 = Date.now(); M.scrivi("➡️ " + v.k); await M.dorme(200); await M.foto("mossa"); if (/^FINE/.test(v.k)) break; continue; }
    if (Date.now() - t1 > 1700) { t1 = Date.now(); await M.foto("intanto"); }
    if (opz.durante && !fatto && Date.now() - t0 > 60000) { fatto = 1; await opz.durante(); }
    if (Date.now() - tp > 100000) throw new Error("fermi da 100 s in " + ult);
    if (Date.now() - t0 > 900000) { M.scrivi("stop dopo 15 minuti"); break; }
    await M.dorme(90);
  }
  await M.ev(() => clearInterval(window.__TLG.gira));
  for (let i = 0; i < 6; i++) { await M.dorme(1500); await M.foto("fine" + i); }
  for (const n of tel) M.scrivi("fine " + n + ": " + (await M.testo(n)).slice(0, 400));
}
const tessera = async (M, n) => { await M.dorme(1000); await M.aspetta(([n, t]) => { const x = [].find.call(window.finestra(n).document.querySelectorAll(".tessera"), t0 => (t0.querySelector("h2") || {}).textContent === t); if (x) x.click(); return !!x; }, [n, TIT], 6000, "la tessera"); await M.dorme(900); await M.foto("come-giocate", "A"); };
async function stanza(M, n) {
  if (!await M.clicca(n, /apro io/i)) await M.clicca(n, /Con gli amici|Online/i, ".modo-grande");
  await M.dorme(900); await M.foto("prima-della-stanza", "A"); M.scrivi("prima della stanza: " + (await M.testo(n)).slice(0, 300)); await M.clicca(n, /Apri la stanza/);
  return M.aspetta(n => { const b = window.finestra(n).document.querySelector(".sl-cod b"); return b && /^[A-Z0-9]{4}$/.test(b.textContent) ? b.textContent : null; }, n, 8000, "il codice");
}
const pronta = (M, C, q) => M.aspetta(([C, q]) => { const v = window.COPIONE.aiuti.vm(C); return (v.giocatori || []).length >= q; }, [C, q], 12000, q + " in saletta");
const comincia = async (M, n) => { await M.dorme(1200); await M.foto("saletta"); await M.aspetta(n => window.clicca(window.finestra(n), /Comincia/), n, 6000, "«Comincia»"); for (let i = 0; i < 5; i++) { await M.dorme(700); await M.foto("si-comincia"); } };
const uscite = (M, n) => async () => {
  await M.ev(n => { clearInterval(window.__autoConferma); window.__autoConferma = null; window.__siFermo = true; window.__TLG.fermo[n] = 1; }, n);
  await M.ev(n => window.finestra(n).history.back(), n); await M.dorme(600); await M.foto("tasto-indietro"); M.scrivi("dopo «indietro»: " + (await M.testo(n)).slice(-200));
  if (!await M.clicca(n, /Resta|Annulla|Continua/)) M.scrivi("❗ niente tasto per restare"); await M.dorme(500);
  await M.ev(n => { const b = [].find.call(window.finestra(n).document.querySelectorAll("button"), b => b.offsetParent && (/^\s*‹/.test(b.textContent) || b.getAttribute("aria-label") === "Esci")); if (b) b.click(); }, n);
  await M.dorme(600); await M.foto("tasto-esci"); M.scrivi("tasto ‹: " + (await M.testo(n)).slice(-200)); await M.restaTutti(); await M.ev(n => { window.__TLG.fermo[n] = 0; }, n);
};
const insieme4 = async (M, primo, nomi, cambia, dur) => {
  const C = await stanza(M, primo); if (cambia) await cambia();
  for (let i = 0; i < nomi.length; i++) { await M.apri(nomi[i][0], i + 1, Object.assign({ hash: "gioco=timeline&stanza=" + C }, nomi[i][1])); if (nomi[i][1] && nomi[i][1].profilo === false) { await M.dorme(1500); await M.foto("ospite-dal-link"); await M.nomeOspite(nomi[i][0]); await M.clicca(nomi[i][0], /Gioca/, ".bp-gioca"); } }
  await pronta(M, C, nomi.length + 1); await comincia(M, primo); await gioca(M, [primo].concat(nomi.map(x => x[0])), dur);
};
const locale = async (M, k, nomi) => {
  await M.apri("Paky", k, {}); await tessera(M, "Paky"); await M.clicca("Paky", /Su questo telefono/); await M.dorme(1000); await M.foto("prepara");
  for (let i = 1; i < nomi; i++) { await M.ev(n => { const p = window.finestra(n).document.querySelector(".pp-piu"); if (p) p.click(); }, "Paky"); await M.dorme(700); await M.foto("prepara-piu"); await M.ev(n => { const x = window.finestra(n).document.querySelector(".pp-foglio input, dialog input"); if (x) { x.blur(); } }, "Paky"); await M.clicca("Paky", /Fatto|Aggiungi/); await M.dorme(400); }
  M.scrivi("prepara: " + (await M.testo("Paky")).slice(0, 400)); await M.foto("prepara-pronti"); await M.clicca("Paky", /Si gioca|Comincia|Gioca|Inizia/, ".btn-primario"); for (let i = 0; i < 5; i++) { await M.dorme(700); await M.foto("si-comincia"); } await gioca(M, ["Paky"]);
};
module.exports = { carica: [], giri: {
  ospite: async M => { await require("./quiz.js").apriDaOspite(M, "Tik", 0, TIT); await insieme4(M, "Tik", [["Giulia"], ["Nina", { profilo: false }], ["Mariantonietta B"]], null, { durante: uscite(M, "Giulia") }); },
  insieme: async M => { await M.apri("Paky", 0, {}); await tessera(M, "Paky"); await insieme4(M, "Paky", [["Giulia"], ["Luca"], ["Mariantonietta B"]], async () => { await M.clicca("Paky", /Regole/); await M.dorme(500); await M.foto("regole", "A"); await M.clicca("Paky", /Tutti insieme/); await M.dorme(300); await M.foto("regole-insieme", "A"); await M.clicca("Paky", /Fatto/); await M.dorme(300); }); },
  due: async M => { await M.apri("Paky", 0, {}); await tessera(M, "Paky"); await insieme4(M, "Paky", [["Luca"]]); },
  solo: async M => locale(M, 1, 1),
  locale: async M => locale(M, 0, 3)
} };
