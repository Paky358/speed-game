// 🎞️ GLI SCATTI DELLA MINI ASTA: una partita INTERA in una stanza tra amici (4 telefoni finti, Paky tiene la partita), con gli scambi,
// le animazioni accese (niente senzaAnimazioni: si misurano i fotogrammi). La usa misura.js (scenario am1); W.__misC = la stanza, per
// sapere in che fase si è.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) {   // (il telefono alla misura vera, senza rimpicciolirlo: come in allenatori/prove.js)
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  function vm(C) { return W.vmDi(C) || {}; }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vis(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && vis(b) && !b.disabled; })[0] || null; }
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  COPIONE.aggiungi("am1", { nome: "Mini Asta tra amici in 4, partita intera con gli scambi (per misurare gli scatti)", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca", "Sara"], imp = { formato: "fanta", scambi: true };
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = imp; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    W.misuraTel("Paky", 412, 915, 0);
    for (var i = 1; i < NOMI.length; i++) await W.apriTel(NOMI[i], { hash: "gioco=astafanta&stanza=" + C, x: 430 * i });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === NOMI.length; }, 15000)) no("non entrano tutti");
    W.__misC = C;
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    // l'asta: chi può apre, poi un paio di rilanci, poi gli altri passano (così si vedono offerte, martello e rose che crescono)
    var fino = Date.now() + 400000, visti = {}, ril = {};
    while (Date.now() < fino && vm(C).fase !== "scambi" && vm(C).fase !== "fine") {
      var v = vm(C), a = v.asta;
      if (v.fase !== "asta" || !a || visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]) { await W.dorme(200); continue; }
      visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId] = 1;
      var elegg = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
      var poss = v.giocatori.filter(function (g) { return elegg.indexOf(g.nome) >= 0 && g.max >= a.offerta + 1; });
      await W.dorme(600 + (a.nCarta % 3) * 400);
      if (!a.leaderId) { var pr = poss[a.nCarta % Math.max(1, poss.length)]; if (pr) { if (pr.nome === "Paky") { var bt = bott(P, ".st-piede .btn", /Lo prendo a/); if (bt) bt.click(); } else W.reteDi(pr.nome).invia({ t: "rilancia", n: a.nCarta, prezzo: a.offerta }); } }
      else if ((ril[a.nCarta] = (ril[a.nCarta] || 0) + 1) <= 2 && a.nCarta % 2 === 0) {   // due rilanci sui lotti pari
        var al = poss.filter(function (g) { return idDi(g.nome) !== a.leaderId && g.nome !== "Paky"; })[0];
        if (al) W.reteDi(al.nome).invia({ t: "rilancia", n: a.nCarta, prezzo: a.offerta + 1 });
      } else elegg.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(P, ".st-piede .btn", /^Passo$/); if (bp) bp.click(); } else W.reteDi(n).invia({ t: "passa", n: a.nCarta }); });
    }
    if (vm(C).fase !== "scambi") no("finita l'asta non arrivano gli scambi (fase «" + vm(C).fase + "»)");
    // il mercato: 25 secondi aperto (l'orologio gira), poi si va alla giornata
    await W.dorme(25000);
    W.clicca(P, /Inizia la giornata|Si gioca/); await W.dorme(400); W.clicca(P, /Iniziamo/);
    if (!await W.aspetta(function () { return vm(C).fase === "fine"; }, 20000)) no("il mercato non finisce");
    // la giornata, le pagelle e il podio: si guarda e basta (tocchi solo dove serve un «Avanti»)
    var ok = await W.aspetta(function () { var b = bott(P, "button", /^Avanti|Continua/); if (b) b.click(); return (A.tastiFineDi(P) || []).length; }, 700000);
    if (!ok) no("la partita non arriva in fondo (" + vm(C).fase + ")");
    await W.dorme(15000);   // (il podio, le figurine e i pacchetti)
    return "partita intera tra amici fino ai tasti di fine";
  } });
})();
