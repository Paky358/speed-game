// 🎮 PROVE DI «CAMBIA GIOCO DALLA SALETTA» (14 dic 2026, #81 del registro: js/core.js lobby → o.cambiaGioco, js/cuore/saletta.js).
// Profili finti (telefoni-finti.js), mai account veri.
// Uso (dopo copione-prova.js): await COPIONE.carica("cambia-gioco/prove.js"); await COPIONE.prova("cg1")
// Con Edge invisibile: prova.js --porta <porta> --carica cambia-gioco/prove.js --prova cg1,cg2,cg3,cg4 --rifai
// cg1 ospite + 1 come la sera del proprietario: Paky apre il Quiz «Online» (la Sala nasce, dritti nella saletta del Quiz), entra Giulia.
//     Solo Paky ha «🎮 Cambia gioco»; un tocco: Paky nell'elenco dei giochi, Giulia nella Sala («Paky sceglie il prossimo gioco»),
//     stessa Sala, stesso id, nessuno fuori; Paky sceglie Tris, tutti e due nella saletta del Tris e la partita comincia.
// cg2 ospite + 3 dal ‹: la scelta «Cosa vuoi fare?» con «Cambia gioco» per primo e «Chiudi la stanza» dopo; «Resta» non cambia niente;
//     «Cambia gioco»: tutti e 3 nella Sala; Giulia ricarica la pagina e rientra con lo stesso id; Paky sceglie La linea del tempo,
//     tutti e 4 nella saletta e la partita comincia.
// cg3 il tasto «indietro» del telefono (ospite + 1): apre la stessa scelta, un altro «indietro» la chiude (la saletta resta);
//     di nuovo «indietro» e «Cambia gioco»: tutti nella Sala; poi «Chiudi la stanza» dalla saletta di un gioco: come prima,
//     tutti nella Sala (la Sala resta aperta), mai in home.
// cg4 le misure (360x640, 412x915, ospite + 3): «Cambia gioco» si vede tutto senza scorrere, accanto a «Invita gli amici» che non è
//     tagliato, niente scorre di lato; «Comincia» resta l'unico tasto pieno del piede.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(p) { throw new Error(p); }
  function pausa(ms) { return W.dorme(ms); }
  function finestra(w) { return w.document.querySelector(".conferma-sfondo"); }
  function testoFin(w) { var f = finestra(w); return f ? f.innerText.replace(/\s+/g, " ").trim() : ""; }
  function tastoCambia(w) { var b = w.document.querySelector(".saletta-schermo .sl-cambia"); return b && !b.hidden && b.getBoundingClientRect().width > 0 ? b : null; }
  function inSalaOspite(w) { return /Sala online/.test(W.testo(w)) && !!w.document.querySelector(".saletta-schermo"); }
  function sceglie(w) { return /sceglie il prossimo gioco/.test(W.testo(w)); }
  function inElenco(w) { return !!w.document.querySelector(".sala-sceglie, .scelta-giochi"); }
  function ferma() { clearInterval(W.__autoConferma); W.__autoConferma = null; W.__siFermo = true; }   // (le conferme non rispondono più sì da sole)
  function bottone(w, re) { var f = finestra(w); return f ? [].filter.call(f.querySelectorAll("button"), function (b) { return re.test(b.textContent); })[0] || null : null; }
  async function toccaScelta(w, re, chi) {
    var b = await W.aspetta(function () { var x = bottone(w, re); return x && !x.disabled ? x : null; }, 3000);
    if (!b) no(chi + ": nella scelta non trovo «" + re.source + "» («" + testoFin(w) + "»)");
    b.click(); await pausa(300);
  }
  // Paky apre il gioco «Online» (come dalla pagina del gioco): la Sala nasce e si va dritti nella saletta; gli amici col link della Sala
  async function apriDaGioco(gid, amici) {
    var w = { Paky: await W.apriTel("Paky", { x: 0, salaSempre: true, senzaVecchiaSala: true }) };
    if (!await W.aspetta(function () { return w.Paky.document.querySelector(".home [data-gioco]"); }, 15000)) no("la home di Paky non arriva");
    w.Paky.SGCuore.sceltoModo(w.Paky.SGCuore.giocoDa(gid), { modo: "online" });
    var S = await W.aspetta(function () { var c = w.Paky.SGCuore.sala && w.Paky.SGCuore.sala.codice; return c && /^[A-Z0-9]{4}$/.test(c) ? c : null; }, 15000);
    if (!S) no("dal gioco «Online» la Sala non nasce");
    var nelGioco = function () { var C = w.Paky.SGCuore.sala; return C && C.gioco === gid && w.Paky.document.querySelector(".saletta-schermo .sl-go"); };
    if (!await W.aspetta(nelGioco, 8000)) { w.Paky.SGCuore.salaPreparaGioco(w.Paky.SGCuore.giocoDa(gid)); if (!await W.aspetta(nelGioco, 8000)) no("Paky non è nella saletta di " + gid + " («" + A.T(w.Paky).slice(0, 80) + "»)"); }
    for (var i = 0; i < amici.length; i++) w[amici[i]] = await W.apriTel(amici[i], { hash: "sala=" + S, x: 185 * (i + 1), salaSempre: true, senzaVecchiaSala: true });
    var C = w.Paky.SGCuore.sala.stanza;
    if (!await W.aspetta(function () { return amici.every(function (n) { return A.dentro(w[n]); }) && (A.vm(S).membri || []).length === amici.length + 1; }, 15000))
      no("gli amici non sono tutti dentro la saletta (" + amici.map(function (n) { return n + " «" + A.T(w[n]).slice(0, 40) + "»"; }).join(", ") + ")");
    return { S: S, C: C, w: w };
  }
  // dopo «Cambia gioco»: Paky nell'elenco, gli amici nella Sala con «Paky sceglie…», stessi membri e stessi id, stanza del gioco chiusa
  async function dopoCambio(S, w, amici, idPrima) {
    if (!await W.aspetta(function () { return inElenco(w.Paky); }, 5000)) no("dopo «Cambia gioco» Paky non è nell'elenco dei giochi («" + A.T(w.Paky).slice(0, 80) + "»)");
    if (!await W.aspetta(function () { return amici.every(function (n) { return inSalaOspite(w[n]) && sceglie(w[n]); }); }, 6000))
      no("gli amici non sono nella Sala con «Paky sceglie il prossimo gioco» (" + amici.map(function (n) { return n + " «" + A.T(w[n]).slice(0, 70) + "»"; }).join(", ") + ")");
    var v = A.vm(S);
    if (v.gioco) no("nella foto della Sala c'è ancora il gioco " + v.gioco);
    if ((v.membri || []).length !== amici.length + 1) no("nella Sala sono " + (v.membri || []).length + " invece di " + (amici.length + 1));
    amici.forEach(function (n) { if (A.idInSala(S, n) !== idPrima[n]) no(n + " ha cambiato id nella Sala (" + idPrima[n] + " → " + A.idInSala(S, n) + ")"); });
    if (w.Paky.SGCuore.sala.codice !== S) no("la Sala ha cambiato codice");
  }
  // Paky sceglie un gioco dall'elenco (già aperto) e la partita comincia per tutti
  async function giocaQui(w, S, nome, amici, faseGioco) {
    var t = await W.aspetta(function () { return A.tessera(w.Paky, nome); }, 4000);
    if (!t) no("nell'elenco non trovo " + nome);
    t.click();
    await A.passaChiGioca(w.Paky);
    var C = await W.aspetta(function () { var c = w.Paky.SGCuore.sala && w.Paky.SGCuore.sala.stanza; return c && w.Paky.document.querySelector(".saletta-schermo .sl-go") ? c : null; }, 8000);
    if (!C) no("dopo " + nome + " Paky non è nella saletta («" + A.T(w.Paky).slice(0, 80) + "»)");
    if (!await W.aspetta(function () { return amici.every(function (n) { return A.dentro(w[n]); }); }, 10000)) no("gli amici non entrano nella saletta di " + nome + " (" + amici.map(function (n) { return n + " «" + A.T(w[n]).slice(0, 50) + "»"; }).join(", ") + ")");
    if (!tastoCambia(w.Paky)) no("nella saletta di " + nome + " Paky non ha «Cambia gioco»");
    amici.forEach(function (n) { if (tastoCambia(w[n])) no(n + " (ospite) ha «Cambia gioco»"); });
    await pausa(400);
    if (!W.clicca(w.Paky, /Comincia/, ".sl-go")) no("non trovo «Comincia» nella saletta di " + nome);
    if (!await W.aspetta(function () { var f = A.vm(C).fase; return f && f !== "lobby"; }, 12000)) no(nome + ": la partita non comincia (fase " + A.vm(C).fase + ")");
    return C;
  }
  function idDi(S, amici) { var o = {}; amici.forEach(function (n) { o[n] = A.idInSala(S, n); }); return o; }

  COPIONE.aggiungi("cg1", { nome: "Cambia gioco: ospite + 1, il tasto nella saletta del Quiz, poi Tris per tutti", fai: async function () {
    ferma();
    var O = await apriDaGioco("quiz", ["Giulia"]), S = O.S, w = O.w;
    await pausa(500);
    var b = tastoCambia(w.Paky);
    if (!b) no("nella saletta del Quiz Paky non ha «Cambia gioco»");
    if (b.classList.contains("btn-primario")) no("«Cambia gioco» è un tasto pieno");
    if (tastoCambia(w.Giulia)) no("Giulia (ospite) ha «Cambia gioco»");
    var idPrima = idDi(S, ["Giulia"]);
    b.click();
    await dopoCambio(S, w, ["Giulia"], idPrima);
    var C = await giocaQui(w, S, "Tris", ["Giulia"]);
    if (!A.vm(C).avvId) no("nel Tris Giulia non è l'avversaria");
    return "Sala " + S + " sempre aperta; Giulia nella Sala con «Paky sceglie…», stesso id; il Tris comincia (" + C + ")";
  } });

  COPIONE.aggiungi("cg2", { nome: "Cambia gioco: ospite + 3 dal ‹, Resta, chi ricarica rientra, La linea del tempo per tutti", fai: async function () {
    ferma();
    var am = ["Giulia", "Marco", "Sara"], O = await apriDaGioco("quiz", am), S = O.S, w = O.w;
    await pausa(500);
    var idPrima = idDi(S, am);
    W.clicca(w.Paky, /‹/, ".saletta-schermo .testa button");
    await pausa(400);
    var tx = testoFin(w.Paky);
    if (!/Cambia gioco/.test(tx) || !/Chiudi la stanza/.test(tx)) no("il ‹ non propone «Cambia gioco» e «Chiudi la stanza» («" + tx + "»)");
    if (tx.indexOf("Cambia gioco") > tx.indexOf("Chiudi la stanza")) no("«Cambia gioco» non è il primo («" + tx + "»)");
    var ordine = [].map.call(finestra(w.Paky).querySelectorAll("button"), function (x) { return x.textContent.trim(); });
    // «Resta»: niente cambia
    await toccaScelta(w.Paky, /^Resta$/, "Paky");
    if (finestra(w.Paky)) no("«Resta» non chiude la scelta");
    if (!w.Paky.document.querySelector(".saletta-schermo .sl-go") || !am.every(function (n) { return A.dentro(w[n]); })) no("dopo «Resta» la saletta non c'è più");
    // di nuovo ‹ → «Cambia gioco»
    W.clicca(w.Paky, /‹/, ".saletta-schermo .testa button");
    await toccaScelta(w.Paky, /Cambia gioco/, "Paky");
    await dopoCambio(S, w, am, idPrima);
    // Giulia ricarica la pagina (rientra col link della Sala) mentre Paky sceglie
    w.Giulia = await W.ricarica("Giulia", { hash: "sala=" + S, x: 185, salaSempre: true, senzaVecchiaSala: true });
    if (!await W.aspetta(function () { return inSalaOspite(w.Giulia) && sceglie(w.Giulia); }, 10000)) no("Giulia ricaricata non è nella Sala con «Paky sceglie…» («" + A.T(w.Giulia).slice(0, 80) + "»)");
    if (A.idInSala(S, "Giulia") !== idPrima.Giulia) no("Giulia ricaricata ha un id nuovo");
    if ((A.vm(S).membri || []).length !== 4) no("dopo la ricarica nella Sala sono " + (A.vm(S).membri || []).length);
    await giocaQui(w, S, "La linea del tempo", am);
    return "scelta del ‹: " + ordine.join(" / ") + "; Resta ok; tutti e 3 nella Sala; Giulia ricarica e rientra con lo stesso id; La linea del tempo comincia in 4";
  } });

  COPIONE.aggiungi("cg3", { nome: "Cambia gioco: il tasto «indietro» del telefono e «Chiudi la stanza» (tutti nella Sala, mai in home)", fai: async function () {
    ferma();
    var O = await apriDaGioco("quiz", ["Giulia"]), S = O.S, w = O.w;
    w.Giulia.__SG_INDIETRO_NO = true; w.Paky.__SG_INDIETRO_PROVA = true;
    await pausa(800);
    if (!(w.Paky.SGCuore.indietro && w.Paky.SGCuore.indietro.suG())) { w.Paky.SGCuore.indietro && w.Paky.SGCuore.indietro.sync(); await pausa(300); }
    w.Paky.history.back(); await pausa(500);
    if (!/Cambia gioco/.test(testoFin(w.Paky))) no("«indietro» del telefono non apre la scelta con «Cambia gioco» («" + testoFin(w.Paky) + "» / «" + A.T(w.Paky).slice(0, 60) + "»)");
    w.Paky.history.back(); await pausa(500);
    if (finestra(w.Paky)) no("un altro «indietro» non chiude la scelta");
    if (!w.Paky.document.querySelector(".saletta-schermo .sl-go") || !A.dentro(w.Giulia)) no("chiudendo la scelta si è lasciata la saletta");
    var idPrima = idDi(S, ["Giulia"]);
    w.Paky.history.back(); await pausa(500);
    await toccaScelta(w.Paky, /Cambia gioco/, "Paky (indietro)");
    await dopoCambio(S, w, ["Giulia"], idPrima);
    // un altro gioco, poi «Chiudi la stanza» dalla sua saletta: come prima, tutti nella Sala
    var t = await W.aspetta(function () { return A.tessera(w.Paky, "Il Muro") || A.tessera(w.Paky, "La linea del tempo"); }, 4000);
    if (!t) no("nell'elenco non trovo Il Muro né La linea del tempo");
    t.click(); await A.passaChiGioca(w.Paky);
    if (!await W.aspetta(function () { return w.Paky.document.querySelector(".saletta-schermo .sl-go") && A.dentro(w.Giulia); }, 10000)) no("il gioco nuovo non apre la saletta per tutti e due");
    W.clicca(w.Paky, /‹/, ".saletta-schermo .testa button");
    await toccaScelta(w.Paky, /Chiudi la stanza/, "Paky");
    if (!await W.aspetta(function () { return inSalaOspite(w.Paky) && inSalaOspite(w.Giulia) && !A.vm(S).gioco; }, 6000)) no("«Chiudi la stanza» non porta tutti e due nella Sala (Paky «" + A.T(w.Paky).slice(0, 50) + "», Giulia «" + A.T(w.Giulia).slice(0, 50) + "»)");
    if (A.home(w.Paky) || A.home(w.Giulia)) no("qualcuno è finito in home");
    return "indietro → scelta, indietro → chiusa; indietro → «Cambia gioco» → tutti nella Sala; «Chiudi la stanza» → tutti nella Sala " + S;
  } });

  COPIONE.aggiungi("cg4", { nome: "Cambia gioco: le misure a 360x640 e 412x915 (ospite + 3)", fai: async function () {
    ferma();
    var am = ["Giulia", "Marco", "Sara"], O = await apriDaGioco("quiz", am), w = O.w, esiti = [];
    var f = document.getElementById("tel-Paky"), d = w.Paky.document;
    if (!d.getElementById("senza-entrata")) { var st = d.createElement("style"); st.id = "senza-entrata"; st.textContent = ".schermata{animation:none!important} .sl-av,.sl-nome{transition:none!important}"; d.head.appendChild(st); }
    var MIS = [[360, 640], [412, 915]];
    for (var i = 0; i < MIS.length; i++) {
      var L = MIS[i][0], H = MIS[i][1];
      f.style.width = L + "px"; f.style.height = H + "px"; void d.documentElement.offsetHeight; w.Paky.dispatchEvent(new w.Paky.Event("resize"));
      await pausa(700);
      var b = tastoCambia(w.Paky), inv = d.querySelector(".saletta-schermo .sl-link");
      if (!b) no(L + "x" + H + ": «Cambia gioco» non si vede");
      var r = b.getBoundingClientRect(), ri = inv.getBoundingClientRect();
      if (r.top < 0 || r.bottom > H || r.left < 0 || r.right > L + 0.5) no(L + "x" + H + ": «Cambia gioco» esce dallo schermo (" + Math.round(r.left) + "," + Math.round(r.top) + "-" + Math.round(r.right) + "," + Math.round(r.bottom) + ")");
      if (b.scrollWidth > b.clientWidth + 1) no(L + "x" + H + ": la scritta «Cambia gioco» è tagliata");
      var tx = inv.querySelector(".sl-link-tx") || inv;
      if (tx.scrollWidth > tx.clientWidth + 1) no(L + "x" + H + ": «Invita gli amici» è tagliato");
      if (ri.right > r.left + 0.5 && ri.left < r.right) { if (!(ri.bottom <= r.top || ri.top >= r.bottom)) no(L + "x" + H + ": «Invita» e «Cambia gioco» si sovrappongono"); }
      if (d.documentElement.scrollWidth > L + 1) no(L + "x" + H + ": la pagina scorre di lato");
      var cont = d.querySelector(".saletta-schermo > .contenuto"); if (cont && cont.scrollHeight > cont.clientHeight + 4) no(L + "x" + H + ": la saletta scorre (" + cont.scrollHeight + " in " + cont.clientHeight + ")");
      var pieni = [].filter.call(d.querySelectorAll(".saletta-schermo .piede .btn-primario"), function (x) { return x.getBoundingClientRect().width > 0; });
      if (pieni.length !== 1 || !/Comincia/.test(pieni[0].textContent)) no(L + "x" + H + ": nel piede i tasti pieni sono " + pieni.map(function (x) { return x.textContent.trim(); }).join(", "));
      var sg = d.querySelector(".sg-pillola, .sl-pop"); void sg;
      esiti.push(L + "x" + H + " tasto " + Math.round(r.width) + "x" + Math.round(r.height) + " px, Invita " + Math.round(ri.width) + " px");
    }
    f.style.width = ""; f.style.height = "";
    return esiti.join(" · ");
  } });
})();
