// 🎞️ Stessa Lunghezza d'Onda, partite intere di controllo (vedi motore.js). ospite: uno arrivato da TikTok apre la stanza, in 4 online (squadre);
//   tre: online in 3 (ognuno per sé); due: online in 2; locale: in 4 sullo stesso telefono.
const TIT = "Stessa Lunghezza d'Onda";
const tessera = async (M, n) => { await M.dorme(1000); await M.aspetta(([n, t]) => { const x = [].find.call(window.finestra(n).document.querySelectorAll(".tessera"), t0 => (t0.querySelector("h2") || {}).textContent === t); if (x) x.click(); return !!x; }, [n, TIT], 6000, "la tessera"); await M.dorme(900); await M.foto("come-giocate", "A"); };
async function giro(M, chiave, passo, opz) {
  let ult = "", t1 = 0, tp = Date.now(), t0 = Date.now(), fatto = 0, corre = false;
  for (;;) {
    const k = await chiave();
    if (k !== ult) { if (ult) M.scrivi("⏱️ " + ult + ": " + ((Date.now() - tp) / 1000).toFixed(1) + " s"); M.scrivi("➡️ " + k); ult = k; tp = t1 = Date.now(); await M.dorme(200); await M.foto("mossa"); if (/^fine/.test(k)) break; }
    else if (Date.now() - t1 > 1600) { t1 = Date.now(); await M.foto("intanto"); }
    if (opz && opz.durante && !fatto && Date.now() - t0 > 45000 && !corre) { fatto = 1; await opz.durante(); }
    if (!corre && Date.now() - tp > 2500 + Math.random() * 3000) { corre = true; passo().catch(e => M.scrivi("nota copione: " + e.message.slice(0, 120))).then(() => { corre = false; }); }
    if (Date.now() - tp > 120000) throw new Error("fermi da 120 s in " + ult);
    if (Date.now() - t0 > 780000) { M.scrivi("stop dopo 13 minuti"); break; }
    await M.dorme(100);
  }
  for (let i = 0; i < 6; i++) { await M.dorme(1500); await M.foto("fine" + i); }
}
const online = async (M, primo, nomi, opz) => {
  if (!await M.clicca(primo, /apro io/i)) await M.clicca(primo, /Con gli amici|Online/i, ".modo-grande");
  await M.dorme(900); await M.foto("prima-della-stanza", "A"); M.scrivi("prima della stanza: " + (await M.testo(primo)).slice(0, 300)); await M.clicca(primo, /Apri la stanza/);
  const C = await M.aspetta(n => { const b = window.finestra(n).document.querySelector(".sl-cod b"); return b && /^[A-Z0-9]{4}$/.test(b.textContent) ? b.textContent : null; }, primo, 8000, "il codice");
  for (let i = 0; i < nomi.length; i++) { await M.apri(nomi[i][0], i + 1, Object.assign({ hash: "gioco=lunghezza&stanza=" + C }, nomi[i][1])); if (nomi[i][1]) { await M.dorme(1500); await M.foto("ospite-dal-link"); await M.nomeOspite(nomi[i][0]); await M.clicca(nomi[i][0], /Gioca/, ".bp-gioca"); } }
  await M.aspetta(([C, q]) => (window.COPIONE.aiuti.vm(C).players || []).length >= q, [C, nomi.length + 1], 12000, "tutti in saletta");
  await M.dorme(1200); await M.foto("saletta"); await M.aspetta(n => window.clicca(window.finestra(n), /Comincia/), primo, 6000, "«Comincia»"); for (let i = 0; i < 4; i++) { await M.dorme(700); await M.foto("si-comincia"); }
  await giro(M, () => M.ev(C => { const v = window.COPIONE.aiuti.vm(C); return v.fase === "gioco" ? "turno " + v.turno + " " + v.passo + "/" + (v.sub || "") + (v.pausa ? " pausa" : "") + " " + v.modo : v.fase; }, C), () => M.ev(C => window.COPIONE.lu.giocaPasso(C, {}), C), opz);
  for (const n of [primo].concat(nomi.map(x => x[0]))) M.scrivi("fine " + n + ": " + (await M.testo(n)).slice(0, 400));
};
const uscite = (M, n) => async () => {
  await M.ev(() => { clearInterval(window.__autoConferma); window.__autoConferma = null; window.__siFermo = true; });
  // (la cronologia è una sola per tutti i telefoni finti: la voce di «indietro» solo su quello che si prova, come in indietro/prove.js)
  await M.ev(n => { [].forEach.call(document.querySelectorAll("iframe"), f => { f.contentWindow.__SG_INDIETRO_NO = true; }); const w = window.finestra(n); w.__SG_INDIETRO_NO = false; w.__SG_INDIETRO_PROVA = true; w.SGCuore.indietro.sync(); }, n); await M.dorme(600);
  await M.ev(n => window.finestra(n).history.back(), n); await M.dorme(600); await M.foto("tasto-indietro"); M.scrivi("dopo «indietro»: " + (await M.testo(n)).slice(-200));
  if (!await M.clicca(n, /Resta|Annulla|Continua/)) M.scrivi("❗ niente tasto per restare"); await M.dorme(500);
  await M.ev(n => { const b = window.finestra(n).document.querySelector(".lu-esci"); if (b) b.click(); }, n); await M.dorme(600); await M.foto("tasto-esci"); M.scrivi("tasto ‹: " + (await M.testo(n)).slice(-200)); await M.restaTutti();
};
module.exports = { carica: ["passo2/lunghezza.js"], giri: {
  ospite: async M => { await require("./quiz.js").apriDaOspite(M, "Tik", 0, TIT); await online(M, "Tik", [["Giulia"], ["Nina", { profilo: false }], ["Mariantonietta B"]], { durante: uscite(M, "Giulia") }); },
  due: async M => { await M.apri("Paky", 0, {}); await tessera(M, "Paky"); await online(M, "Paky", [["Luca"]]); },
  tre: async M => { await M.apri("Paky", 0, {}); await tessera(M, "Paky"); await online(M, "Paky", [["Luca"], ["Mariantonietta B"]]); },
  locale: async M => {
    await M.apri("Paky", 1, {}); await tessera(M, "Paky"); await M.clicca("Paky", /Sullo stesso telefono/); await M.dorme(1000); await M.foto("prepara");
    for (let i = 1; i < 4; i++) { await M.ev(n => { const p = window.finestra(n).document.querySelector(".pp-piu"); if (p && !p.hidden && window.finestra(n).document.querySelectorAll(".pp-gioc,.pp-chi,.pp-g").length < 4) p.click(); }, "Paky"); await M.dorme(600); await M.clicca("Paky", /^\s*(Fatto|Aggiungi)\s*$/, ".pp-foglio button"); await M.dorme(300); }
    await M.foto("prepara-pronti"); M.scrivi("prepara: " + (await M.testo("Paky")).slice(0, 400)); await M.clicca("Paky", /Si gioca|Comincia|Gioca|Inizia/, ".btn-primario"); await M.dorme(900); await M.foto("si-comincia");
    await giro(M, () => M.ev(() => { const w = window.finestra("Paky"), d = w.document; if ([].some.call(d.querySelectorAll(".fine-tasti"), e => e.offsetParent) || /Ti è piaciuta\?|Rigioca/.test(d.body.innerText)) return "fine"; return [].filter.call(d.querySelectorAll("button"), b => b.offsetParent).map(b => b.textContent.trim().slice(0, 18)).join(" | ").slice(0, 120); }), () => M.ev(async () => {
      const W = window, w = W.finestra("Paky"), d = w.document, bt = re => [].find.call(d.querySelectorAll("button"), b => b.offsetParent && !b.disabled && re.test(b.textContent)), L = W.COPIONE.lu;
      const c = d.querySelector(".lu-carta"); if (c && c.offsetParent) return c.click();
      const p = [].find.call(d.querySelectorAll(".lu-btn.parola"), b => b.offsetParent); if (p) return p.click();
      if ([].some.call(d.querySelectorAll("button"), b => b.offsetParent && /Lo metto qui/.test(b.textContent))) { await L.trascina(w, 20 + Math.random() * 60, false); await W.dorme(1200); await L.trascina(w, 20 + Math.random() * 60); await W.dorme(700); return bt(/Lo metto qui/).click(); }
      let b = bt(/Ci siamo/); if (b) { await L.trascina(w, 20 + Math.random() * 60); await W.dorme(900); return b.click(); }
      b = bt(/telefono in mezzo|Svela|Avanti ▶|Classifica|Via ▶|▶\s*$/) || bt(Math.random() < .5 ? /Più a sinistra/ : /Più a destra/); if (b) b.click();
    }));
  }
} };
