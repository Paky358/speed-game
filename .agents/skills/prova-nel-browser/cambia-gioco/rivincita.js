// LA RIVINCITA DOPO IL «CAMBIA GIOCO» (v612): online, a fine partita, chi ospita tocca «Rivincita».
// Dal 22 nov 2026 (novità v403) tutti tornano nella saletta con le regole di prima e chi ospita tocca «Comincia»;
// questa prova guarda che sia ancora così nel Prezzo, e che gli amici restino dentro (lato dell'ospite).
//   --carica prezzo/base.js,prezzo/premi-a.js,prezzo/premi-b.js,prezzo/controllo.js,cambia-gioco/rivincita.js --prova rv1
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  function vm(C) { return W.vmDi(C) || {}; }

  COPIONE.aggiungi("rv1", { nome: "Prezzo online in 2: «Rivincita» → saletta con le regole di prima, Luca dentro, «Comincia» → si riparte", fai: async function () {
    W.PZ.conSpia();
    try {
      var X = await W.PZ.salaPrezzo(["Luca"], { formato: "solo", durata: "veloce", offerte: "vista" }), C = X.C, P = X.P;
      var ok = await W.PZC.gioca(["Paky", "Luca"], function () { return vm(C).fase === "fine"; }, { ms: 600000, offerta: W.PZC.offertaVaria });
      if (!ok) no("la partita non finisce (" + vm(C).fase + ")");
      await W.aspetta(function () { return (A.tastiFineDi(P) || []).length; }, 30000);
      var tf = A.tastiFineDi(P) || [];
      if (!tf.some(function (x) { return /Rivincita/.test(x); })) no("tasti di fine: " + JSON.stringify(tf));
      W.clicca(P, /Rivincita/); W.clicca(W.finestra("Luca"), /Ci sto/);
      // il Prezzo ha la sua «Nuova partita» (t.onRivincita): stessa stanza, tutti nella saletta
      await W.aspetta(function () { return vm(C).fase === "lobby" || (vm(X.S).stanza && vm(X.S).stanza !== C); }, 6000);
      var C2 = vm(X.S).stanza && vm(X.S).stanza !== C ? vm(X.S).stanza : C, stessa = C2 === C;
      // 8 secondi senza toccare «Comincia»: cosa succede da solo?
      var t0 = Date.now(), visto = { apertura: false, salettaP: false, salettaL: false };
      while (Date.now() - t0 < 8000) {
        var L = W.finestra("Luca");
        var f0 = vm(C2).fase; if (f0 && f0 !== "lobby") visto.apertura = true;
        if (P.document.querySelector(".sl-go")) visto.salettaP = true;
        if (L && L.document.querySelector(".saletta-schermo")) visto.salettaL = true;
        await W.dorme(200);
      }
      if (!visto.salettaP) no("dopo «Rivincita» Paky non è nella saletta col «Comincia» (" + T(P).slice(0, 120) + ")");
      if (!visto.salettaL) no("dopo «Rivincita» Luca non è nella saletta (" + T(W.finestra("Luca")).slice(0, 120) + ")");
      var tasto = (P.document.querySelector(".sl-go") || {}).textContent || "";
      var ripartita = await W.aspetta(function () { var f = vm(C2).fase; return f && f !== "lobby" && f !== "fine" || W.cominciaRiv(P); }, 15000);
      if (!ripartita) no("con «Comincia» la rivincita non parte (fase " + vm(C2).fase + ", tasto «" + tasto + "»)");
      var inP = (vm(C2).players || []).map(function (p) { return p.nome; });
      if (inP.indexOf("Luca") < 0) no("nella rivincita Luca non c'è (" + inP + ")");
      return (stessa ? "stessa stanza" : "stanza nuova") + "; da solo in 8 s: " + (visto.apertura ? "RIPARTITA" : "resta in saletta") + "; Paky vede «" + tasto.trim() + "», Luca in saletta; «Comincia» → fase " + vm(C2).fase + " con " + inP.join(", ");
    } finally { W.PZ.senzaSpia(); }
  } });
})();
