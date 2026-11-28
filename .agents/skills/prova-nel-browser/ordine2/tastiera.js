// PAROLE IN CODICE: IL CAPO CHE SCRIVE CON LA TASTIERA APERTA (28 nov 2026, il proprietario dal Samsung S25: «guarda che follia»,
// il tabellone schiacciato in una striscia di 40 px con le parole una sopra l'altra proprio mentre il capo le deve guardare).
// Uso (dopo copione-prova.js): await COPIONE.carica("ordine2/tastiera.js"); await COPIONE.prova("otk1")
// Con Edge invisibile: prova.js --porta 8996 --carica ordine2/tabellone.js,ordine2/tastiera.js --prova otk1 --rifai
// La tastiera si fa come la fa il telefono: il telefono è alto «pieno», il capo tocca il campo, poi la parte che si vede scende
// a «vede» (il core mette <html class="tastiera"> e --alt). Le misure: ogni parola dentro la sua casella, nessuna parola sopra
// un'altra, caselle alte almeno 24 px, il tabellone sopra la barra; se il tabellone scorre lo si dice.
// otk1 contro il Bot (Giulia capo dei Rossi): S25 (360x780 → 330), 360x640 → 300 e → 260, 412x915 → 450, 390x844 → 400,
//      320x568 → 240. Il disegno scelto dal proprietario: mentre si scrive SOLO il tabellone e la riga dell'indizio (via squadre,
//      punteggi, «Sei il capo», ‹), il numero in una casella accanto al campo che parte da 0 e apre il pannellino coi numeri SOPRA
//      (che si vede tutto con la tastiera aperta e mette il numero scelto nella casella); il campo senza «off» (il riempimento
//      automatico di Chrome); chiusa la tastiera squadre e punteggi tornano.
// (Gli altri campi del gioco, le parole vostre nelle regole e il nome di chi entra senza profilo, stanno in pagine normali che
// scorrono, non sopra il tabellone; la chat della partita non ha un campo per scrivere.)
// Profili finti, mai account veri.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no;
  async function prep() { if (!COPIONE.o2t) await COPIONE.carica("ordine2/tabellone.js"); return COPIONE.o2t; }
  function q(w, s) { return w.document.querySelector(s); }
  // le misure del telefono di un giocatore (pieno = alto senza tastiera, vede = quanto si vede con la tastiera aperta)
  async function misuraTel(nome, L, H) {
    var f = document.getElementById("tel-" + nome), w = W.finestra(nome);
    f.style.width = L + "px"; f.style.height = H + "px"; void w.document.documentElement.offsetHeight; w.dispatchEvent(new w.Event("resize"));
    if (w.visualViewport) w.visualViewport.dispatchEvent(new w.Event("resize"));
    await W.dorme(700); w.dispatchEvent(new w.Event("resize")); await W.dorme(300);
  }
  var K = W.O2K = {
    C: null, capo: "Giulia",
    // contro il Bot in 3: Giulia capo dei Rossi; si aspetta che tocchi a lei scrivere l'indizio
    apri: async function () {
      var O = await prep();
      var P = await W.apriTel("Paky", { x: 0 }), C = K.C = await W.apriStanza(P, "Parola d'ordine");
      await W.apriTel("Giulia", { hash: "gioco=ordine&stanza=" + C, x: 185 }); await W.apriTel("Luca", { hash: "gioco=ordine&stanza=" + C, x: 370 });
      if (!await W.aspetta(function () { return (vm(C).players || []).length >= 3; }, 8000)) no("non entrano in 3");
      if (!await W.aspetta(function () { return W.clicca(P, /contro il Bot/); }, 4000)) no("niente «Giocate contro il Bot»");
      if (!await W.aspetta(function () { return vm(C).vsBot; }, 4000)) no("non si passa a «contro il Bot»");
      W.reteDi("Giulia").invia({ t: "capo" });
      if (!await W.aspetta(function () { return (vm(C).capo || [])[0] === O.idDi(C, "Giulia"); }, 4000)) no("Giulia non diventa capo");
      var X = { P: P, C: C, nomi: ["Paky", "Giulia", "Luca"] };
      await O.comincia(X); await O.tuttiCalmi(X.nomi, 15000);
      if (!await W.aspetta(function () { var v = vm(C); return v.turno === 0 && v.passo === "indizio" && q(W.finestra("Giulia"), ".or-sotto .or-input"); }, 30000)) no("non tocca a Giulia scrivere l'indizio (" + vm(C).turno + " " + vm(C).passo + ")");
      return X;
    },
    // la tastiera che si apre: alto «pieno», il campo prende il cursore, poi si vede solo «vede»
    apre: async function (L, pieno, vede) {
      var w = W.finestra(K.capo), i = q(w, ".or-sotto .or-input");
      try { i.blur(); } catch (e) {}
      await misuraTel(K.capo, L, pieno);
      i = q(w, ".or-sotto .or-input"); i.focus();
      w.document.dispatchEvent(new w.FocusEvent("focusin", { bubbles: true }));
      await W.dorme(300);
      await misuraTel(K.capo, L, vede);
      await W.dorme(600);
      return w.document.documentElement.classList.contains("tastiera");
    },
    chiude: async function (L, pieno) {
      var w = W.finestra(K.capo), i = q(w, ".or-sotto .or-input"); try { i.blur(); } catch (e) {}
      await misuraTel(K.capo, L, pieno); await W.dorme(400);
    },
    // le misure: caselle, parole, sovrapposizioni, il tabellone sopra la barra, i numeri, le scritte in alto
    misura: function () {
      var w = W.finestra(K.capo), d = w.document, tab = q(w, ".or-tab"), barra = q(w, ".st-barra"), R = {};
      var tr = tab.getBoundingClientRect(), br = barra ? barra.getBoundingClientRect() : { top: 1e9 };
      var carte = [].slice.call(tab.querySelectorAll(".or-carta")), parole = [];
      R.tab = Math.round(tr.height); R.scorre = tab.scrollHeight > tab.clientHeight + 2;
      R.minCasella = 999; R.dentro = []; R.sopra = []; R.coperte = 0; R.fuori = 0;
      carte.forEach(function (c, i) {
        var cr = c.getBoundingClientRect(), ws = c.querySelector(".or-w"), wr = ws.getBoundingClientRect();
        R.minCasella = Math.min(R.minCasella, Math.round(cr.height));
        var vis = cr.bottom > tr.top + 1 && cr.top < tr.bottom - 1;
        if (!vis) { R.fuori++; return; }   // (fuori dalla parte del tabellone che si vede: si raggiunge scorrendo)
        if (wr.top < cr.top - 1.5 || wr.bottom > cr.bottom + 1.5 || wr.left < cr.left - 1.5 || wr.right > cr.right + 1.5) R.dentro.push(ws.textContent);
        if (cr.bottom > br.top + 1 && !R.scorre) R.coperte++;
        parole.push({ t: ws.textContent, r: wr });
      });
      for (var a = 0; a < parole.length; a++) for (var b = a + 1; b < parole.length; b++) {
        var x = parole[a].r, y = parole[b].r;
        if (x.left < y.right - 1 && y.left < x.right - 1 && x.top < y.bottom - 1 && y.top < x.bottom - 1) R.sopra.push(parole[a].t + "/" + parole[b].t);
      }
      var nums = [].slice.call(d.querySelectorAll(".or-sotto .or-num")).filter(function (b) { return b.offsetParent; }).map(function (b) { return Math.round(b.getBoundingClientRect().top); });
      R.fileNumeri = nums.filter(function (t, i) { return nums.indexOf(t) === i; }).length;
      var bx = q(w, ".or-sotto .or-numbox"); R.casella = bx && bx.offsetParent ? bx.textContent.replace("▴", "") : null;
      var pop = q(w, ".or-sotto .or-numpop"); R.pannello = !!(pop && pop.offsetParent);
      if (R.pannello) { var pr = pop.getBoundingClientRect(); R.pannelloSu = Math.round(pr.top); R.pannelloGiu = Math.round(pr.bottom); }
      var es = q(w, ".st-esci"); R.esci = !!(es && es.offsetParent);
      var ru = q(w, ".or-ruolo"); R.ruolo = !!(ru && ru.offsetParent && ru.textContent);
      var pan = q(w, ".or-pannelli"); R.squadre = !!(pan && pan.offsetParent);
      R.alt = w.getComputedStyle(d.documentElement).getPropertyValue("--alt").trim();
      R.tastiera = d.documentElement.classList.contains("tastiera");
      R.auto = q(w, ".or-sotto .or-input").getAttribute("autocomplete");
      R.fontMin = Math.min.apply(null, carte.map(function (c) { return parseFloat(w.getComputedStyle(c.querySelector(".or-w")).fontSize) || 0; }));
      return R;
    }
  };
  W.O2K.misuraTel = misuraTel;
  var TELEFONI = [[360, 780, 330, "Samsung S25 con la barra del riempimento"], [360, 640, 300, "360x640"], [360, 640, 260, "360x640, tastiera alta"],
    [412, 915, 450, "412x915"], [390, 844, 400, "390x844"], [320, 568, 240, "320x568"]];
  W.O2K.TELEFONI = TELEFONI;

  COPIONE.aggiungi("otk1", { nome: "Parole in Codice: il capo scrive l'indizio con la tastiera aperta, il tabellone resta leggibile su 6 telefoni", fai: async function () {
    await K.apri();
    var N = [];
    for (var i = 0; i < TELEFONI.length; i++) {
      var T = TELEFONI[i];
      var su = await K.apre(T[0], T[1], T[2]);
      if (!su) no(T[3] + ": la tastiera non risulta aperta (il core non mette «tastiera»)");
      var R = K.misura();
      if (R.sopra.length) no(T[3] + ": parole una sopra l'altra: " + R.sopra.slice(0, 4).join(", "));
      if (R.dentro.length) no(T[3] + ": parole fuori dalla loro casella: " + R.dentro.slice(0, 4).join(", "));
      if (R.minCasella < 24) no(T[3] + ": caselle alte solo " + R.minCasella + " px");
      if (R.coperte) no(T[3] + ": " + R.coperte + " caselle sotto la barra");
      if (R.fileNumeri !== 0) no(T[3] + ": mentre scrive si vedono ancora le file dei numeri (" + R.fileNumeri + ")");
      if (R.casella !== "0" && i === 0) no(T[3] + ": la casella del numero non c'è o non parte da 0 («" + R.casella + "»)");
      if (R.ruolo) no(T[3] + ": mentre scrive c'è ancora «Sei il capo dei…» in alto");
      if (R.squadre) no(T[3] + ": mentre scrive si vedono ancora le squadre");
      if (R.esci) no(T[3] + ": mentre scrive c'è ancora il ‹");
      // il pannellino dei numeri: si apre sopra, si vede tutto (dentro la parte sopra la tastiera), il 3 va nella casella
      var wG = W.finestra(K.capo), box = q(wG, ".or-sotto .or-numbox"); box.click(); await W.dorme(250);
      var R1 = K.misura();
      if (!R1.pannello) no(T[3] + ": toccando la casella non si apre il pannellino dei numeri");
      if (R1.pannelloSu < 0) no(T[3] + ": il pannellino dei numeri esce in alto (" + R1.pannelloSu + ")");
      if (wG.document.activeElement !== q(wG, ".or-sotto .or-input") && i === 0) no(T[3] + ": aprendo il pannellino il campo perde il cursore (la tastiera si chiuderebbe)");
      q(wG, ".or-sotto .or-num[data-n='3']").click(); await W.dorme(200);
      var R2b = K.misura();
      if (R2b.pannello) no(T[3] + ": scelto il numero il pannellino resta aperto");
      if (R2b.casella !== "3") no(T[3] + ": scelto il 3 la casella dice «" + R2b.casella + "»");
      if (R.auto === "off") no("il campo dell'indizio ha ancora autocomplete=off (Chrome mostra lo stesso il riempimento)");
      N.push(T[3] + " " + T[2] + " px: tabellone " + R.tab + " px, caselle " + R.minCasella + " px, scritte da " + R.fontMin + " px" + (R.squadre ? "" : ", senza squadre") + (R.scorre ? ", scorre (" + R.fuori + " fuori)" : ""));
    }
    // chiusa la tastiera: tutto com'era (numeri su due file, «Sei il capo» in alto, le squadre)
    await K.chiude(360, 780);
    var R2 = K.misura();
    if (R2.tastiera) no("chiuso il campo la tastiera risulta ancora aperta");
    if (!R2.squadre) no("a tastiera chiusa le squadre non tornano");
    if (!R2.esci) no("a tastiera chiusa il ‹ non torna");
    var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" | "));
    return N.join(" · ");
  } });

})();
