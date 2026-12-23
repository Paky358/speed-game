// L'INFILTRATO online, mano dopo mano (13 dic 2026). Uso:
//   prova.js --porta 8941 --carica impostore3/scene.js,impostore3/mano-dopo-mano.js --prova imn1 --timeout 900
// imn1: in 4 (Paky tiene la partita) con le regole di partenza (mani: 0 = si gioca finché si vuole). Bea arriva tardi, Ciro guarda col link.
//  - lo spoglio: il ruolo di chi è accusato NON è nella foto all'inizio; arriva dopo il rullo («Sara era…», poi il ruolo)
//  - fine mano: le carte (chi era l'infiltrato, la parola simile o la parola), la tabella col 👑 dopo le carte; solo chi tiene la partita
//    ha «🏁 Basta così» e il tema; nessuno tocca → la mano dopo parte DA SOLA (online nessuna schermata resta ferma); Bea entra lì
//  - nella 2ª mano Paky tocca «🏁 Basta così» (con la conferma) → la classifica su tutti i telefoni, con Bea
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, I3 = W.I3;
  function no(p) { throw new Error("NO: " + p); }
  function tx(n) { var w = W.finestra(n); return w ? (w.document.body.innerText || "").replace(/\s+/g, " ") : ""; }
  COPIONE.aggiungi("imn1", { nome: "Infiltrato online · mano dopo mano: il ruolo dopo il rullo, le carte, «Basta così» solo all'host, la mano dopo da sola (in 4 + chi arriva tardi + chi guarda)", fai: async function () {
    var detto = [];
    var R = { v: 2, giri: 1, tempo: 0, indizi: "scritti", spia: "nonsa", aiuto: "categoria", voto: "una", mani: 0 };
    await I3.apri(["Giulia", "Luca", "Sara"], R);
    var v0 = await I3.comincia();
    if (v0.mani !== 0) no("le mani dovevano essere 0 (mano dopo mano): " + v0.mani);
    await I3.tardi("Bea", 1300); await I3.guarda("Ciro", 1450);
    var stato = tx("Giulia"); if (!/Mano 1/.test(stato)) no("in alto non c'è «Mano 1»: " + stato.slice(0, 80));
    await I3.scrivi();
    await I3.pronti();
    var ruoli = I3.ruoli(), imp = I3.chi("imp")[0], civ = I3.chi("civ");
    // tutti votano l'infiltrato (lui vota il primo cittadino)
    await I3.vota(function (n) { return n === imp ? civ[0] : imp; });
    var sp = await W.aspetta(function () { var v = I3.vm(); return v.passo === "spoglio" && v.spoglio ? v : null; }, 12000);
    if (!sp) no("niente spoglio");
    if (sp.spoglio.ruolo) no("il ruolo era già nella foto all'inizio dello spoglio: " + sp.spoglio.ruolo);
    detto.push("all'inizio dello spoglio il ruolo NON è nella foto");
    var v2 = await W.aspetta(function () { var v = I3.vm(); return v.spoglio && v.spoglio.ruolo ? v : null; }, 12000);
    if (!v2) no("il ruolo non arriva mai");
    if (v2.spoglio.ruolo !== "impostore") no("ruolo sbagliato: " + v2.spoglio.ruolo);
    await W.dorme(2200);
    ["Giulia", "Luca", "Ciro"].forEach(function (n) { var t = tx(n); if (!/eri|era/.test(t) || !/INFILTRAT/.test(t)) no(n + " non vede «… era L'INFILTRATO»: " + t.slice(-160)); });
    detto.push("il ruolo arriva dopo il rullo e tutti vedono «" + imp + " era L'INFILTRATO! 🕵️»");
    await I3.indovina(false);
    var es = await I3.passo("esito", 20000); if (!es) no("niente fine mano");
    await W.dorme(4500);
    var tP = tx("Paky"), tG = tx("Giulia");
    if (!/La parola era|Sosia er[ai]/.test(tG)) no("Giulia non vede le carte di fine mano: " + tG.slice(0, 200));
    if (!/👑/.test(tG)) no("niente 👑 per chi è in testa");
    if (!/Basta così/.test(tP)) no("Paky (chi tiene la partita) non ha «🏁 Basta così»");
    if (/Basta così/.test(tG)) no("Giulia ha «Basta così» ma non tiene la partita");
    if (!/Tutti i temi|cambia/.test(tP)) no("Paky non ha il tema da cambiare");
    detto.push("fine mano: carte, 👑, «Basta così» e tema solo per chi tiene la partita");
    // nessuno tocca: la mano 2 parte da sola
    var m2 = await W.aspetta(function () { var v = I3.vm(); return v.mano === 2 && v.fase === "gioco" ? v : null; }, 30000);
    if (!m2) no("la mano 2 non parte da sola (passo " + I3.vm().passo + ")");
    if (!m2.players.some(function (p) { return p.nome === "Bea"; })) no("Bea non è entrata nella mano 2");
    detto.push("la mano 2 parte da sola dopo il conto; Bea è dentro");
    I3.nomi.push("Bea");
    await W.aspetta(function () { return I3.ruoloDi(W.finestra("Bea")); }, 8000);
    await I3.scrivi(); await I3.pronti();
    var imp2 = I3.chi("imp")[0], civ2 = I3.chi("civ");
    await I3.vota(function (n) { return n === civ2[0] ? civ2[1] : civ2[0]; });   // un innocente
    var e2 = await I3.passo("esito", 30000); if (!e2) no("niente fine della mano 2 (" + I3.vm().passo + ")");
    await W.dorme(4500);
    var P = W.finestra("Paky");
    // (23 dic 2026) i telefoni finti dicono «sì» da soli a ogni conferma, ogni 100 ms (telefoni-finti.js): si contendevano il tasto con questa
    // prova, che ogni tanto (2 volte su 6) arrivava seconda e diceva NO a partita già chiusa bene. Qui il «sì» da solo si ferma: lo tocca la prova
    clearInterval(W.__autoConferma); W.__autoConferma = null; W.__siFermo = true;   // (pulisci() del copione lo fa ripartire)
    if (!W.clicca(P, /Basta così/, "button")) no("Paky non trova «Basta così»");
    await W.dorme(500);
    if (I3.vm().fase !== "gioco") no("la partita si è chiusa senza la conferma");
    if (!P.document.querySelector(".conferma-sfondo")) no("«Basta così» non chiede la conferma");
    if (!await W.aspetta(function () { return W.clicca(P, /Basta così/, ".btn-rosso"); }, 4000)) no("niente conferma di «Basta così»: " + tx("Paky").slice(-300) + " · " + [].map.call(P.document.querySelectorAll("button"), function (b) { return b.className + ":" + b.textContent; }).filter(function (s) { return /Basta|conferma/.test(s); }).join(" | "));
    var fin = await W.aspetta(function () { var v = I3.vm(); return v.fase === "fine" ? v : null; }, 8000);
    if (A.riprendiSiDaSolo) A.riprendiSiDaSolo();
    if (!fin) no("dopo «Basta così» la partita non finisce");
    if ((fin.classifica || []).length !== 5) no("in classifica dovevano esserci in 5: " + JSON.stringify(fin.classifica));
    await W.dorme(1500);
    ["Giulia", "Bea", "Ciro"].forEach(function (n) { if (!/Classifica finale/.test(tx(n))) no(n + " non vede la classifica"); });
    detto.push("«🏁 Basta così» → la classifica su tutti i telefoni, Bea compresa");
    return detto.join(" · ");
  } });
})();
