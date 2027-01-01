// 👀 CHI VEDE TUTTI I GIOCHI (1 gen 2027, VEDE_TUTTO in js/core.js): il profilo «Gelatu» vede e apre i giochi nascosti e quelli fuori dal
// lancio come IL PAPPONE, ma SOLO quello. Profili finti, lancio acceso.
//   prova.js --porta <porta> --carica ospite/prove.js,visibili/gelatu.js --prova vt1,vt2,vt3
// vt1 «Gelatu»: stessi giochi, nello stesso ordine, di IL PAPPONE; i nascosti e qualche gioco fuori dal lancio si aprono; niente «in arrivo»;
//     Sala e trofei; tutti i poteri spenti. IL PAPPONE: tutti i poteri al loro posto.
// vt2 chi NON è lui (Luca, «Gelatu 2», «Gelat», un ospite col nome scritto a forza) vede solo i giochi del lancio, e un link non gli apre i nascosti in più.
// vt3 da ospite «Gelatu» è rifiutato («Come ti chiami?» e «Cambia il nome»); salvando un profilo vero passa (se è già preso lo rifiuta l'accesso).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T;
  var DIECI = ["astafanta", "quiz", "impostore", "prezzo", "ruota", "scarabocchio", "timeline", "balla", "ordine", "memata", "scopa", "scopa2v2", "scopone", "blackjack"];
  var NASC = ["garapesca", "navale", "pendolo", "taboo", "tombola", "tabellone", "rime"];
  var POTERI = [".st-bot", ".st-numeri", ".st-piano", ".st-facce", ".st-voce-tombola"];
  if (!W.scatta) W.scatta = async function () {};
  function err(w) { return (w.__err || []).slice(); }
  function tess(w) { return [].map.call(w.document.querySelectorAll(".home .griglia-giochi:not(.arrivo-griglia) .tessera[data-gioco]"), function (t) { return t.getAttribute("data-gioco"); }); }
  function lista(w) { return w.SGCuore.giochi.map(function (g) { return g.id; }); }
  async function tel(nome, x, opz) {
    var w = await W.apriTel(nome, Object.assign({ x: x, prima: function (ww) { ww.__lancio = true; } }, opz || {}));
    if (!await W.aspetta(function () { return tess(w).length; }, 15000)) no(nome + ": niente home («" + T(w).slice(0, 100) + "»)");
    await W.dorme(900); return w;
  }
  function solo(w, chi) { var t = tess(w); if (t.join() !== DIECI.join()) no(chi + " vede " + t.join()); if (lista(w).some(function (i) { return NASC.indexOf(i) >= 0; })) no(chi + ": nascosti nella lista della Sala"); if (!w.document.querySelector(".home-arrivo")) no(chi + ": manca «in arrivo»"); }
  async function poteri(w) {   // i tasti del proprietario nel Profilo, «Prova da solo» e la pressione lunga sulla tessera
    var C = w.SGCuore, r = {};
    w.SGCuore.tornaHome(); await W.dorme(500);
    var t = w.document.querySelector(".home .tessera[data-gioco='quiz']"), R = t.getBoundingClientRect(), dati = { bubbles: true, cancelable: true, pointerId: 1, pointerType: "touch", isPrimary: true, button: 0, buttons: 1, clientX: R.left + 20, clientY: R.top + 20 };
    t.dispatchEvent(new w.PointerEvent("pointerdown", dati)); await W.dorme(1300);
    r.ordine = !!w.document.querySelector(".schermata:not(.home)") && /Ordine dei giochi/.test(T(w)); w.document.body.dispatchEvent(new w.PointerEvent("pointerup", dati)); await W.dorme(700);   // (dopo il tocco lungo il primo clic entro 450 ms si perde, apposta)
    C.tornaHome(); await W.dorme(400);
    for (var id of ["quiz", "ordine"]) { if (!await W.aspetta(function () { var q = w.document.querySelector(".home .tessera[data-gioco='" + id + "']"); if (!q) return false; q.click(); return true; }, 4000)) no("niente tessera " + id); if (!await W.aspetta(function () { return A.modiVisti(w).length; }, 10000)) no((C.eProprietario() ? "PAPPONE " : "Gelatu ") + id + ": niente «Come giocate?» («" + T(w).slice(0, 160) + "»)"); r[id] = /Prova da solo/.test(A.modiVisti(w).join()); C.tornaHome(); await W.dorme(400); }
    if (!await W.aspetta(function () { return W.clicca(w, /Profilo/, ".menu-sotto button"); }, 4000)) no("non trovo «Profilo»");
    await W.dorme(1200); POTERI.forEach(function (s) { r[s] = !!w.document.querySelector(s); });
    r.padrone = !!C.eProprietario(); r.facce = !!C.aiutaFacce(); C.tornaHome(); await W.dorme(400); return r;
  }
  COPIONE.aggiungi("vt1", { nome: "«Gelatu» vede e apre tutti i giochi come IL PAPPONE, e nient'altro", fai: async function () {
    var P = await tel("IL PAPPONE", 0), G = await tel("Gelatu", 400), a = tess(P), b = tess(G), C = G.SGCuore;
    if (a.join() !== b.join()) no("home diverse: PAPPONE " + a.join() + " / Gelatu " + b.join());
    if (lista(P).join() !== lista(G).join()) no("liste della Sala diverse");
    NASC.forEach(function (i) { if (b.indexOf(i) < 0) no("Gelatu non vede " + i); });
    if (b.length <= DIECI.length + NASC.length) no("solo " + b.length + " giochi");
    if (G.document.querySelector(".home-arrivo")) no("Gelatu ha ancora «in arrivo»");
    for (var id of NASC.concat(["poker", "asta", "lunghezza", "biliardo"])) {
      C.tornaHome(); await W.dorme(300);
      var t = G.document.querySelector(".home .tessera[data-gioco='" + id + "']"); if (!t) no("manca la tessera " + id); t.click();
      if (!await W.aspetta(function () { return !G.document.querySelector(".home") && !G.document.querySelector(".carica-extra") && T(G).length > 20; }, 12000)) no(id + " non si apre («" + T(G).slice(0, 100) + "»)");
      if (/in arrivo/i.test(T(G))) no(id + ": respinto «in arrivo»");
    }
    C.tornaHome(); await W.dorme(300); C.schermataSfide(); await W.dorme(700); var tr = T(G); if (!/Poker/.test(tr)) no("nei trofei manca il Poker");
    C.tornaHome(); var pg = await poteri(G), acc = Object.keys(pg).filter(function (k) { return pg[k]; }); if (acc.length) no("poteri accesi per Gelatu: " + acc.join());
    var pp = await poteri(P), sp = Object.keys(pp).filter(function (k) { return !pp[k] && k !== "facce"; }); if (sp.length) no("IL PAPPONE ha perso: " + sp.join());
    [P, G].forEach(function (w) { if (err(w).length) no("errori: " + err(w).slice(0, 2).join(" | ")); });
    return b.length + " giochi uguali a IL PAPPONE, 11 aperti; poteri di Gelatu: nessuno; di IL PAPPONE: tutti";
  } });
  COPIONE.aggiungi("vt2", { nome: "Chi non è «Gelatu» vede solo i giochi del lancio", fai: async function () {
    var x = 0;
    for (var n of ["Luca", "Gelatu 2", "Gelat"]) { var w = await tel(n, 370 * x++); solo(w, n); }
    for (var v of ["GELATU 🍦"]) { var g = await tel(v, 370 * x++); if (tess(g).indexOf("tabellone") < 0) no("«" + v + "» (stessa chiave d'accesso) non li vede"); }
    // un ospite che si è scritto quel nome nella memoria del telefono
    var O = await W.apriTel("OspG", { x: 370 * x++, profilo: false, prima: function (ww) { ww.__lancio = true; } });
    if (!await W.aspetta(function () { return O.document.querySelector(".bp-come .bp-ing-nome"); }, 8000)) no("niente «Come ti chiami?»");
    O.document.querySelector(".bp-come .bp-ing-nome").value = "Sara"; W.clicca(O, /Gioca/, ".bp-gioca"); if (!await W.aspetta(function () { return tess(O).length; }, 8000)) no("ospite: niente home");
    var o = JSON.parse(O.localStorage.getItem("sg-ospite")); o.nome = "Gelatu"; O.localStorage.setItem("sg-ospite", JSON.stringify(o));
    var gt = JSON.parse(O.localStorage.getItem("sg-gettone") || "{}"); gt.gelatu = gt.sara; O.localStorage.setItem("sg-gettone", JSON.stringify(gt));   // (il gettone va per nome)
    O = await W.apriTel("OspG"); if (!await W.aspetta(function () { return tess(O).length; }, 15000)) no("ospite riaperto: niente home («" + T(O).slice(0, 160) + "»)"); await W.dorme(900);
    if ((O.SGCuore.profiloAttivo() || {}).nome !== "Gelatu" || !O.SGCuore.profiloAttivo().ospite) no("la prova dell'ospite non vale"); solo(O, "l'ospite «Gelatu»");
    return "Luca, «Gelatu 2», «Gelat» e l'ospite «Gelatu»: i 14 del lancio; «GELATU 🍦» è lo stesso accesso e li vede";
  } });
  COPIONE.aggiungi("vt3", { nome: "Il nome «Gelatu» da ospite è rifiutato, il profilo vero si può salvare", fai: async function () {
    var P = await W.apriTel("OspN", { x: 0, profilo: false }), come = function () { return P.document.querySelector(".bp-come .bp-ing-nome"); };
    if (!await W.aspetta(come, 8000)) no("niente «Come ti chiami?»");
    for (var n of ["Gelatu", " gelatu ", "GELATU!"]) { come().value = n; W.clicca(P, /Gioca/, ".bp-gioca"); await W.dorme(400); if (!come()) no("da ospite passa «" + n + "»"); }
    come().value = "Sara"; W.clicca(P, /Gioca/, ".bp-gioca"); if (!await W.aspetta(function () { return tess(P).length; }, 8000)) no("niente home");
    var C = P.SGCuore; if (!C.nomeRiservato("Gelatu") || C.nomeRiservato("Gelatu", true) || !C.nomeRiservato("IL PAPPONE", true) || !C.nomeRiservato("Sery", true) || C.nomeRiservato("Luca")) no("nomi riservati sbagliati");
    C.salvaOspite(function () {}, function () {});
    var pw = await W.aspetta(function () { return P.document.querySelector("input[type=password]"); }, 5000); if (!pw) no("«Salva il profilo» non si apre");
    var nm = [].find.call(P.document.querySelectorAll("input"), function (i) { return i.type !== "password" && i.offsetParent; }); nm.value = "Gelatu"; pw.value = "finta-123"; W.clicca(P, /Salva il profilo/);
    if (!await W.aspetta(function () { return C.profiloVero(); }, 8000)) no("il profilo vero «Gelatu» non si salva («" + T(P).slice(0, 200) + "»)");
    if (!await W.aspetta(function () { return lista(P).indexOf("tabellone") >= 0; }, 5000)) no("salvato il profilo i giochi non arrivano");
    return "rifiutato 3 volte da ospite; salvato come profilo vero vede subito i giochi";
  } });
})();
