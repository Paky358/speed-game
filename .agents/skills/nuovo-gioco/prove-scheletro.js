// PROVE DI BASE di «__NOME__» (id __ID__) — 🧰 create il __DATA__ da .agents/skills/nuovo-gioco/crea-gioco.js.
// Passano già sul gioco vuoto (lo scheletro). Quando scrivi il gioco vero aggiornale (cosa si tocca, quando finisce: X.gioca
// e X.fine qui sotto) e tienile verdi: provano il contratto dell'online, che non deve rompersi.
//   (la cartella del progetto servita da un server statico sulla porta 8991, poi)
//   "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8991 --carica __ID__/prove.js --prova __LISTA__
// __ID__-b1 online: la tessera la vede solo IL PAPPONE (il gioco nasce nascosto); saletta, «Comincia», tutti sullo schermo
//          del gioco; chi guarda col link (&guarda=1) senza tasti e con la targhetta del core; chi arriva a metà non entra
//          in partita; «🏁 Fine» → classifica e tasti di fine del core; «Nuova partita» → tutti nella saletta, anche chi è
//          arrivato a metà; nessun errore.
// __ID__-b2 online: l'host ricarica a metà (la partita riprende, nessuno torna in saletta) e, coi giochi con la riserva,
//          poi si spegne: un amico porta avanti la partita fino alla classifica.
// __ID__-b3 sullo stesso telefono: «Su questo telefono», i nomi, la partita, la classifica del core («Fine partita»).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T;
  var ID = "__ID__", NOME = "__NOME__", MIN = __MIN__, MAX = __MAX__, ONLINE = __ONLINE__, LOCALE = __LOCALE__, RISERVA = __RISERVA__;
  var PAPPONE = { nome: "IL PAPPONE", uid: "finto-il-pappone" };
  var NOMI = ["Giulia", "Luca", "Marco", "Sara", "Bea", "Nino", "Teo", "Eva", "Leo", "Zoe", "Ivo"];
  var X = W["PROVE_" + ID] = {};
  function F(n) { return W.finestra(n); }
  function chi(C, nome) { return (vm(C).players || []).filter(function (p) { return p.nome === nome || (nome === "Paky" && p.nome === "IL PAPPONE"); })[0] || null; }
  function tessera(w) { return [].find.call(w.document.querySelectorAll(".tessera"), function (t) { return (t.querySelector("h2") || {}).textContent === NOME; }) || null; }
  function scena(w) { return w && w.document.querySelector("." + ID + "-scena"); }
  function tastoFine(w) { var b = w && w.document.querySelector("." + ID + "-fine"); return b && b.offsetParent ? b : null; }
  function errori() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" / ")); }
  // quanti amici: abbastanza per cominciare (MIN) e almeno 2 se c'è posto, lasciando un posto a chi arriva a metà
  X.amici = function () { var n = Math.max(MIN - 1, Math.min(2, MAX - 2)); return NOMI.slice(0, Math.max(1, Math.min(n, MAX - 1))); };
  // la stanza: Paky (profilo di IL PAPPONE: il gioco nasce nascosto) la apre dalla sua tessera, gli amici entrano col link
  X.stanza = async function (amici) {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    var C = await W.apriStanza(P, NOME);
    for (var i = 0; i < amici.length; i++) {
      await W.apriTel(amici[i], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * ((i + 1) % 6) });
      var n = amici[i];
      if (!await W.aspetta(function () { return !!chi(C, n); }, 8000)) no(n + " non entra in saletta");
    }
    return { C: C, P: P };
  };
  X.comincia = async function (C, P) {
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 5000)) no("l'host non ha «Comincia» («" + T(P).slice(0, 120) + "»)");
    if (!await W.aspetta(function () { return vm(C).fase === "gioco"; }, 9000)) no("la partita non comincia (fase " + vm(C).fase + ")");
  };
  // QUI (quando c'è il gioco vero): come si gioca fino in fondo. Oggi chi tiene la partita tocca «🏁 Fine»
  X.fine = async function (C, w) {
    var b = await W.aspetta(function () { return tastoFine(w); }, 8000);
    if (!b) no("chi tiene la partita non ha «🏁 Fine» («" + T(w).slice(0, 120) + "»)");
    b.click();
    if (!await W.aspetta(function () { return vm(C).fase === "fine"; }, 8000)) no("la partita non finisce (fase " + vm(C).fase + ")");
  };

  if (ONLINE) COPIONE.aggiungi(ID + "-b1", { nome: NOME + ": online, nascosto, chi guarda, chi arriva a metà, fine e nuova partita", fai: async function () {
    // il gioco nasce nascosto: Ugo (un profilo qualunque) non ha la tessera
    var U = await W.apriTel("Ugo", { x: 740 });
    if (!await W.aspetta(function () { return U.document.querySelectorAll(".tessera").length > 5; }, 8000)) no("la home di Ugo non ha le tessere");
    if (tessera(U)) no("Ugo vede la tessera di «" + NOME + "»: il gioco deve nascere nascosto (GIOCHI_NASCOSTI in js/core.js)");
    var amici = X.amici(), Z = await X.stanza(amici), C = Z.C, P = Z.P;
    await X.comincia(C, P);
    var tutti = ["Paky"].concat(amici);
    if (!await W.aspetta(function () { return tutti.every(function (n) { return scena(F(n)); }); }, 8000)) no("non tutti vedono lo schermo del gioco (" + tutti.filter(function (n) { return !scena(F(n)); }).join(", ") + ")");
    if (tastoFine(F(amici[0]))) no(amici[0] + " (non tiene la partita) ha il tasto «Fine»");
    // chi guarda col link: lo schermo del gioco, «Guardi», niente tasti, la targhetta del core
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555 });
    var D = F("Dina");
    if (!await W.aspetta(function () { return scena(D) && /Guardi/.test(T(D)) && D.document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita con la targhetta del core («" + T(D).slice(0, 140) + "»)");
    if (tastoFine(D)) no("Dina che guarda ha il tasto «Fine»");
    if (chi(C, "Dina")) no("Dina che guarda è tra i giocatori");
    // chi arriva a metà col link: non entra in partita (guarda, o aspetta il giro dopo in «prossimi»)
    var ugoA = amici.length + 2 <= MAX;
    if (ugoA) {
      await W.apriTel("Ugo", { hash: "gioco=" + ID + "&stanza=" + C, x: 740 });
      await W.dorme(2500);
      if (chi(C, "Ugo")) no("Ugo arrivato a metà è entrato subito in partita");
    }
    await X.fine(C, P);
    if (!await W.aspetta(function () { return tutti.every(function (n) { return /Classifica/.test(T(F(n))); }); }, 8000)) no("non tutti vedono la classifica");
    if (!await W.aspetta(function () { var b = P.document.querySelector(".fine-tasti"); return b && b.querySelectorAll("button").length; }, 6000)) no("l'host non ha i tasti di fine del core («" + T(P).slice(0, 160) + "»)");
    // la nuova partita: tutti nella stessa saletta, anche chi è arrivato a metà
    var b = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll("button"), function (x) { return /Nuova partita|Rivincita/.test(x.textContent) && x.offsetParent; }); }, 6000);
    if (!b) no("l'host non ha «Nuova partita»");
    b.click();
    if (!await W.aspetta(function () { return vm(C).fase === "lobby" && amici.every(function (n) { return chi(C, n); }) && (!ugoA || chi(C, "Ugo")); }, 12000))
      no("alla nuova partita non sono tutti in saletta (fase " + vm(C).fase + ", dentro: " + (vm(C).players || []).map(function (p) { return p.nome; }).join(", ") + ")");
    errori();
    return "in " + tutti.length + (ugoA ? " + Ugo arrivato a metà" : "") + " + Dina che guarda · nascosto agli altri · fine e nuova partita";
  } });

  if (ONLINE) COPIONE.aggiungi(ID + "-b2", { nome: NOME + ": l'host ricarica a metà" + (RISERVA ? " e poi si spegne (un amico porta avanti)" : ""), fai: async function () {
    // (con la riserva: abbastanza amici perché, sparito l'host, si possa ancora giocare)
    var amici = RISERVA ? NOMI.slice(0, Math.min(MAX - 1, Math.max(MIN, 2))) : X.amici(), Z = await X.stanza(amici), C = Z.C, P = Z.P;
    await X.comincia(C, P);
    await W.dorme(900);   // (la ripresa si salva al massimo ogni mezzo secondo)
    var s0 = (W.statoStanza(C) || {})._s, saletta = {};
    await W.ricarica("Paky");
    var ok = await W.aspetta(function () {
      amici.forEach(function (n) { var f = F(n); if (f && f.document.querySelector(".saletta-schermo")) saletta[n] = 1; });
      var s = W.statoStanza(C) || {};
      return s._s && s._s !== s0 && s._r && vm(C).fase === "gioco";
    }, 12000);
    if (!ok) no("dopo la ricarica dell'host la partita non riprende (fase " + vm(C).fase + ")");
    var pill = await A.pilloleDi(amici, /riprende da dove era/, 8000);
    amici.forEach(function (n) { if (!pill[n]) no(n + " non legge «… la partita riprende da dove era»"); });
    if (!await W.aspetta(function () { return vm(C).passo !== "ripresa" && tastoFine(F("Paky")); }, 30000)) no("dopo il respiro non si torna a giocare (passo " + vm(C).passo + ")");
    var ns = Object.keys(saletta); if (ns.length) no(ns.join(", ") + " è passato dalla saletta");
    var fine = "Paky";
    if (RISERVA) {
      await W.dorme(900);
      W.spegni("Paky");
      if (!await W.aspetta(function () { var v = vm(C); return v.tiene && v.tiene !== "host" && v.fase === "gioco"; }, 45000)) no("l'host si è spento e nessuno porta avanti la partita");
      var vice = ((vm(C).players || []).filter(function (p) { return p.id === vm(C).tiene; })[0] || {}).nome;
      if (!vice || amici.indexOf(vice) < 0) no("la partita la tiene «" + vice + "», che non è uno degli amici");
      fine = vice;
      // dopo il respiro il vice ha «🏁 Fine»; se senza l'host non si è più abbastanza, la partita finisce da sola
      if (!await W.aspetta(function () { return tastoFine(F(vice)) || vm(C).fase === "fine"; }, 30000)) no(vice + " porta avanti la partita ma non arriva a giocare (passo " + vm(C).passo + ")");
    }
    if (vm(C).fase !== "fine") await X.fine(C, F(fine));
    if (!await W.aspetta(function () { return /Classifica/.test(T(F(amici[amici.length - 1]))); }, 8000)) no(amici[amici.length - 1] + " non vede la classifica");
    errori();
    return "ripresa dopo la ricarica" + (RISERVA ? " · l'host si spegne e " + fine + " porta avanti fino alla classifica" : " · classifica");
  } });

  if (LOCALE) COPIONE.aggiungi(ID + "-b3", { nome: NOME + ": sullo stesso telefono, dalla tessera alla classifica", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    var tess = await W.aspetta(function () { return tessera(P); }, 8000);
    if (!tess) no("IL PAPPONE non trova la tessera di «" + NOME + "»"); tess.click();
    // (con un modo solo il core salta «Come giocate?» e va dritto ai nomi)
    var bm = await W.aspetta(function () { return P.document.querySelector(".sala-riga input") || [].find.call(P.document.querySelectorAll("button"), function (b) { return /Su questo telefono/.test(b.textContent) && b.offsetParent; }); }, 6000);
    if (!bm) no("non c'è «Su questo telefono» («" + T(P).slice(0, 140) + "»)"); if (bm.tagName === "BUTTON") bm.click();
    var n = Math.min(MAX, Math.max(MIN, 3)), nomi = ["Paky"].concat(NOMI).slice(0, n);
    if (!await W.aspetta(function () { return P.document.querySelector(".sala-riga input"); }, 5000)) no("non si scrivono i nomi di chi gioca");
    while (P.document.querySelectorAll(".sala-riga input").length < n) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
    [].forEach.call(P.document.querySelectorAll(".sala-riga input"), function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    for (var k = 0; k < 8 && !scena(P); k++) {
      await W.dorme(300);
      var b = [].find.call(P.document.querySelectorAll(".schermata .piede button"), function (x) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(x.textContent) && !x.disabled && x.offsetParent; });
      if (b) b.click();
    }
    if (!await W.aspetta(function () { return scena(P); }, 5000)) no("la partita sullo stesso telefono non parte («" + T(P).slice(0, 160) + "»)");
    var tx = T(P); nomi.slice(1).forEach(function (x) { if (tx.indexOf(x) < 0) no("sullo schermo del gioco manca " + x); });
    // QUI (quando c'è il gioco vero): giocare fino in fondo. Oggi «🏁 Fine»
    var f = await W.aspetta(function () { return tastoFine(P); }, 5000);
    if (!f) no("non c'è «🏁 Fine»"); f.click();
    if (!await W.aspetta(function () { return /Fine partita/.test(T(P)); }, 6000)) no("non arriva la classifica del core («" + T(P).slice(0, 160) + "»)");
    errori();
    return "in " + n + " sullo stesso telefono, fino alla classifica del core";
  } });
})();
