// PROVE DI BASE di «Il Tabellone» (id tabellone) — 🧰 create il 13 dic 2026 da .agents/skills/nuovo-gioco/crea-gioco.js.
// Passano già sul gioco vuoto (lo scheletro). Quando scrivi il gioco vero aggiornale (cosa si tocca, quando finisce: X.gioca
// e X.fine qui sotto) e tienile verdi: provano il contratto dell'online, che non deve rompersi.
//   (la cartella del progetto servita da un server statico sulla porta 8991, poi)
//   "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8991 --carica tabellone/prove.js --prova tabellone-b3
// tabellone-b1 online: la tessera la vede solo IL PAPPONE (il gioco nasce nascosto); saletta, «Comincia», tutti sullo schermo
//          del gioco; chi guarda col link (&guarda=1) senza tasti e con la targhetta del core; chi arriva a metà non entra
//          in partita; «🏁 Fine» → classifica e tasti di fine del core; «Nuova partita» → tutti nella saletta, anche chi è
//          arrivato a metà; nessun errore.
// tabellone-b2 online: l'host ricarica a metà (la partita riprende, nessuno torna in saletta) e, coi giochi con la riserva,
//          poi si spegne: un amico porta avanti la partita fino alla classifica.
// tabellone-b3 sullo stesso telefono: «Su questo telefono», i nomi, la partita, la classifica del core («Fine partita»).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T;
  var ID = "tabellone", NOME = "Il Tabellone", MIN = 2, MAX = 12, ONLINE = false, LOCALE = true, RISERVA = true;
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

  // ===== le prove del Tabellone (13 dic 2026) =====
  // X.gente(P, nomi): in «Prepariamo la partita» mette in fila chi gioca (il primo, il profilo, lo rinomina), poi «Comincia»
  X.gente = async function (P, nomi) {
    function q(s) { return P.document.querySelector(s); }
    if (!await W.aspetta(function () { return q(".pp-g"); }, 6000)) no("non c'è «Chi gioca» («" + T(P).slice(0, 140) + "»)");
    while (P.document.querySelectorAll(".pp-g").length > 1) { P.document.querySelectorAll(".pp-g")[1].click(); await W.dorme(120); if (!W.clicca(P, /^Togli$/, ".pp-foglio button")) break; await W.dorme(120); }
    for (var k = 0; k < nomi.length; k++) {
      if (k === 0) P.document.querySelectorAll(".pp-g")[0].click(); else q(".pp-piu").click();
      var campo = await W.aspetta(function () { return q(".pp-foglio input[type=text]"); }, 3000); if (!campo) no("il foglio del nome non si apre");
      campo.value = nomi[k]; campo.dispatchEvent(new P.Event("input", { bubbles: true }));
      var em = P.document.querySelectorAll(".pp-emo-b"); if (em.length) em[k % em.length].click();
      W.clicca(P, /^(Aggiungi|Fatto)$/, ".pp-foglio button"); await W.dorme(120);
    }
    for (var j = 0; j < 8 && !scena(P); j++) {
      var b = [].find.call(P.document.querySelectorAll(".schermata .piede button, .schermata button.btn-primario"), function (x) { return /Comincia|Avanti|Gioca|▶/.test(x.textContent) && !/Riprendi/.test(x.textContent) && !x.closest(".conferma-sfondo") && !x.disabled && x.offsetParent; });
      if (b) b.click(); await W.dorme(300);
    }
  };
  // X.apri(n): Paky apre il gioco sul «computer» (la finestra finta grande 1920x1080) con n giocatori; torna la finestra
  // (le prove vecchie girano sul tabellone «drago», senza il QR all'inizio; opz.nuova = l'anello di Capodanno, col QR)
  X.apri = async function (n, grande, riprendi, opz) {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    P.__tabProva = opz && opz.nuova ? { qr: !!opz.qr, mappa: opz.mappa } : { mappa: "drago", qr: false };
    if (grande !== false) { var fr = document.getElementById("tel-Paky"); fr.style.width = "1920px"; fr.style.height = "1080px"; fr.style.transform = "scale(.5)"; await W.dorme(300); }
    var tess = await W.aspetta(function () { return tessera(P); }, 8000); if (!tess) no("manca la tessera"); tess.click();
    await X.gente(P, ["Paky"].concat(NOMI).slice(0, n));
    if (!await W.aspetta(function () { return scena(P) && P.__tabellone; }, 6000)) no("la partita non parte («" + T(P).slice(0, 140) + "»)");
    // (una partita salvata di prima: si riparte da capo, se non si chiede di riprenderla)
    await W.dorme(200);
    var no2 = [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (x) { return (riprendi ? /Riprendi/ : /Resta|No|Annulla/).test(x.textContent); }); if (no2) { await W.aspetta(function () { return !no2.disabled; }, 2000); no2.click(); }
    await W.dorme(200);
    return P;
  };
  X.solo = async function (w) { var b = await W.aspetta(function () { return w.document.querySelector(".tabellone-t-nome") || [].find.call(w.document.querySelectorAll(".tabellone-t-pic"), function (x) { return /solo per me/.test(x.textContent); }); }, 12000); if (b && b.classList.contains("tabellone-t-pic")) { b.click(); await W.dorme(200); } };
  X.cartaTx = async function (P) { var c = await W.aspetta(function () { return X.carta(P); }, 4000); return c ? c.textContent : ""; };
  X.S = function (P) { return P.__tabellone.stato(); };
  X.carta = function (P) { var c = P.document.querySelector(".tabellone-carta.su"); return c && getComputedStyle(c).opacity > .5 ? c : null; };
  X.tasto = function (P, re) { return [].find.call(P.document.querySelectorAll(".tabellone-carta button, .tabellone-velo button"), function (b) { return re.test(b.textContent) && !b.disabled; }); };

  // tb1: 10 turni veri col dado: la pedina cammina, la casella si apre, un tocco su un nome = +1, «Avanti» passa il turno
  COPIONE.aggiungi("tb1", { nome: NOME + ": 10 turni col dado, chi beve, il turno che passa", fai: async function () {
    var P = await X.apri(4), visti = {};
    for (var i = 0; i < 10; i++) {
      var S = X.S(P), chi = S.turno, prima = S.players[chi].pos;
      var tira = P.document.querySelector(".tabellone-tira"); if (!tira || tira.disabled) no("turno " + (i + 1) + ": il dado non si tira (fase " + S.fase + ")");
      tira.click();
      if (!await W.aspetta(function () { return X.S(P).fase === "casella" && X.carta(P); }, 20000)) no("turno " + (i + 1) + ": la casella non si apre (fase " + X.S(P).fase + ")");
      S = X.S(P); visti[S.cas.k] = 1;
      if (S.cas.k !== "zolla" && S.players[chi].pos - prima !== S.dado.v && S.players[chi].pos !== 69) no("la pedina non ha fatto " + S.dado.v + " passi");
      var tes = P.document.querySelectorAll(".tabellone-tes"), tipoC = (P.SG_TABELLONE_MAZZI.amici.sfide[S.cas.k] || P.SG_TABELLONE_MAZZI.amici.tolte[S.cas.k] || {}).tipo, dura = !tes.length; if (!dura && P.SG_TABELLONE_MAZZI.amici.strada.indexOf(S.cas.k) >= 0) no("su " + S.cas.k + " c'è ancora la striscia «Chi beve?»");   // (31 dic 2026: nelle 30 sfide della strada chi beve si tocca dentro la sfida, mai in due posti)
      if (!P.document.querySelector(".tabellone-carta .tabellone-stato")) no("manca «già segnati» o «da segnare a mano» su " + S.cas.k);
      if (dura ? tes.length : tes.length !== 4) no(dura ? "sulle penitenze che durano non deve esserci «Chi beve?»" : "in «Chi beve?» non ci sono tutti e 4");
      if (!dura) {
        var tot0 = S.players.reduce(function (a, p) { return a + p.shot; }, 0);
        tes[(i + 1) % 4].click(); await W.dorme(150);
        var tot1 = X.S(P).players.reduce(function (a, p) { return a + p.shot; }, 0);
        if (tot1 < tot0 + 1) no("il tocco su un nome non segna lo shottino");
      }
      var av = P.document.querySelector(".tabellone-avanti"); av.click(); await W.dorme(250);
      if (X.S(P).fase === "fine") break;
      if (X.S(P).turno !== (chi + 1) % 4) no("il turno non passa");
    }
    // il conto accanto al nome è quello vero
    var S2 = X.S(P), riga = P.document.querySelectorAll(".tabellone-riga .tabellone-shot");
    S2.players.forEach(function (p, k) { if (riga[k].textContent.indexOf(String(p.shot)) < 0) no("accanto a " + p.nome + " non c'è " + p.shot); });
    errori();
    return "10 turni · caselle: " + Object.keys(visti).join(", ");
  } });

  // tb2: compagno di bevute (beve insieme, annulla toglie tutti e due), T-Rex che scade da solo, il toty-jolly che passa la sfida
  COPIONE.aggiungi("tb2", { nome: NOME + ": compagno di bevute, annulla, T-Rex che scade, toty-jolly", fai: async function () {
    var P = await X.apri(3), A = P.__tabellone, S;
    function avanti() { P.document.querySelector(".tabellone-avanti").click(); return W.dorme(150); }
    A.vai(2); await W.dorme(200);
    var b = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".tabellone-carta .tabellone-nb"), function (x) { return /Giulia/.test(x.textContent); }); }, 3000);
    if (!b) no("il compagno non si sceglie"); b.click(); await W.dorme(150);
    if (P.document.querySelector(".tabellone-tes")) no("sul compagno di bevute non deve esserci «Chi beve?»");
    A.fai({ t: "beve", id: "g0", n: 1 }); await W.dorme(150);
    S = X.S(P); if (S.players[0].shot !== 1 || S.players[1].shot !== 1) no("il compagno non beve insieme (" + S.players.map(function (p) { return p.shot; }) + ")");
    P.document.querySelector(".tabellone-annulla").click(); await W.dorme(150);
    S = X.S(P); if (S.players[0].shot !== 0 || S.players[1].shot !== 0) no("«Annulla l'ultimo» non toglie anche al compagno");
    await avanti();
    // Giulia: T-Rex
    A.vai(13); await W.dorme(150);
    if (!X.S(P).players[1].pen.some(function (x) { return x.k === "trex"; })) no("il T-Rex non si segna");
    if (P.document.querySelectorAll(".tabellone-riga")[1].textContent.indexOf("🦖") < 0) no("il 🦖 non è accanto al nome");
    await avanti();
    // Luca: toty-jolly
    A.vai(4); await W.dorme(150); var tt = X.tasto(P, /toty-jolly e bevi/); if (!tt) no("manca «Prendi il toty-jolly»"); tt.click(); await W.dorme(150);
    if (X.S(P).players[2].jolly !== 1) no("il jolly non arriva");
    await avanti();
    A.vai(20); await W.dorme(150); await avanti();   // Paky
    if (!X.S(P).players[1].pen.some(function (x) { return x.k === "trex"; })) no("il T-Rex è sparito prima del turno di Giulia");
    A.vai(16); await W.dorme(150); await avanti();   // Giulia
    if (X.S(P).players[1].pen.some(function (x) { return x.k === "trex"; })) no("il T-Rex non sparisce dopo il turno di Giulia");
    // Luca usa il jolly: la sfida la fa Paky
    A.vai(39); await W.dorme(150);
    var j = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".tabellone-pill"), function (x) { return /jolly/.test(x.textContent); }); }, 2000);
    if (!j) no("Luca non vede «Usa il toty-jolly»"); j.click(); await W.dorme(100);
    var pk = [].find.call(P.document.querySelectorAll(".tabellone-carta .tabellone-nb"), function (x) { return /Paky/.test(x.textContent); }); pk.click(); await W.dorme(150);
    S = X.S(P); if (S.cas.chi !== "g0" || S.players[2].jolly !== 0) no("il jolly non passa la sfida a Paky");
    // (31 dic 2026: Re te gui si segna da sola, anche passata col jolly)
    if (X.S(P).players[0].shot !== 4) no("Paky non ha 4 shottini");
    errori();
    return "compagno + annulla · T-Rex fino al turno dopo · jolly passato a Paky (Re te gui: 4)";
  } });

  // tb3: le caselle speciali una per una (quiz, memery, paianty, voto, democrazia, ruota, stonks, titolare, zolla), poi l'arrivo
  COPIONE.aggiungi("tb3", { nome: NOME + ": caselle speciali e arrivo alla 71", fai: async function () {
    var P = await X.apri(3), A = P.__tabellone;
    async function apri(n) { A.vai(n); await W.dorme(200); if (!X.carta(P)) no("la casella " + n + " non si apre"); }
    async function avanti() { P.document.querySelector(".tabellone-avanti").click(); await W.dorme(250); }
    async function clic(re, cosa) { var b = await W.aspetta(function () { return X.tasto(P, re); }, 6000); if (!b) no((cosa || "") + ": manca il tasto " + re + " («" + (X.carta(P) || P.document.body).textContent.slice(0, 160) + "»)"); b.click(); await W.dorme(200); }
    await apri(3); await clic(/A caso/, "quiz"); await clic(/Media/, "quiz"); if (P.document.querySelectorAll(".tabellone-carta .tabellone-o").length !== 3) no("quiz: la media non ha 3 risposte"); await clic(/Mostra la risposta/, "quiz"); await clic(/Sbagliata: beve 2/, "quiz");
    if (X.S(P).players[0].shot !== 2) no("quiz: sbagliata la media non dà 2"); await avanti();
    await apri(41); await clic(/Via: 15/, "memery"); if (P.document.querySelectorAll(".tabellone-cm").length !== 8) no("memery: non ci sono 8 carte"); await avanti();
    await apri(52); await clic(/Pesca la parola/, "paianty"); if (!P.document.querySelector(".tabellone-segreto")) no("paianty: manca «tieni premuto»"); await avanti();
    await apri(42);
    for (var v = 0; v < 3; v++) { await clic(/^Sono /, "voto"); var nb = P.document.querySelectorAll(".tabellone-carta .tabellone-nb"); nb[1].click(); await W.dorme(150); }
    await clic(/Svela i voti/, "voto"); if (!await W.aspetta(function () { return X.S(P).cas.d.svf; }, 9000)) no("voto: non finisce di svelare"); if (!/Beve Giulia/.test(await X.cartaTx(P))) no("voto: non dice chi beve"); await avanti();
    await apri(27); await clic(/A caso/, "democrazia");
    for (var d = 0; d < 3; d++) { await clic(/^Sono /, "democrazia"); var op = [].filter.call(P.document.querySelectorAll(".tabellone-carta .tabellone-riga-t .tabellone-tasto"), function (x) { return !/Svela/.test(x.textContent); }); op[d === 0 ? 1 : 0].click(); await W.dorme(150); }
    await clic(/Svela i voti/, "democrazia"); if (!await W.aspetta(function () { return X.S(P).cas.d.svf; }, 9000)) no("democrazia: non finisce di svelare"); if (!/Minoranza/.test((await X.cartaTx(P)))) no("democrazia: manca la minoranza"); await avanti();
    await apri(5); await clic(/ruota degli shottini/, "ruota"); await clic(/ruota dei nomi/, "ruota"); if (!await W.aspetta(function () { return X.S(P).cas.d.esito; }, 9000)) no("la ruota non segna da sola chi beve"); await avanti();
    await apri(6); var p0 = X.S(P).players[X.S(P).turno].pos; await clic(/Tira di nuovo/, "stonks");
    if (!await W.aspetta(function () { return X.S(P).fase === "casella" && X.S(P).cas.n !== 6; }, 8000)) no("stonks: la pedina non arriva");
    var S = X.S(P), vS = S.dado.v; if (S.players[S.turno].pos !== p0 + vS) no("stonks: non è andato avanti di " + vS);
    if (S.cas.n !== p0 + vS || S.cas.d.arrivo !== "somma") no("stonks: non si apre la sfida della casella dove arriva (" + S.cas.n + ")");
    if (!/arrivato con «Somma stonks»/.test((await X.cartaTx(P)))) no("stonks: manca «arrivato con…»"); await avanti();
    await apri(48); await clic(/Scambia il posto/, "titolare");
    var avT = P.document.querySelector(".tabellone-avanti"); if (!/La sfida della casella/.test(avT.textContent)) no("titolare: dopo lo scambio manca «La sfida della casella…»");
    var dove = X.S(P).players[X.S(P).turno].pos; avT.click(); await W.dorme(250);
    if (X.S(P).cas.n !== dove || X.S(P).cas.d.arrivo !== "titolare") no("titolare: non si apre la sfida dove è arrivato");
    while (X.S(P).fase === "casella" && X.S(P).cas.d.poi) { P.document.querySelector(".tabellone-avanti").click(); await W.dorme(250); }
    await avanti();
    S = X.S(P); var chiZ = S.turno; await apri(62); await avanti();
    while (X.S(P).turno !== chiZ) { await apri(1); await avanti(); }
    var sh = X.S(P).players[chiZ].shot; P.document.querySelector(".tabellone-tira").click();
    await W.dorme(300);
    if (X.S(P).players[chiZ].shot < sh + 1) no("zolla: il tiro non costa uno shottino");
    await W.aspetta(function () { return X.S(P).fase === "casella" && X.carta(P); }, 9000); await avanti();
    await apri(71); if (!/Fine partita/.test(P.document.querySelector(".tabellone-avanti").textContent)) no("alla 71 il tasto non è «Fine partita»");
    await avanti();
    if (!await W.aspetta(function () { return /bevuto di più/.test(T(P)); }, 3000)) no("dopo la 71 non arriva la classifica");
    errori();
    return "quiz, memery, paianty, voto, democrazia, ruota, stonks, titolare, zolla, arrivo: tutto ok";
  } });

  // tb4 (13 dic 2026, le risposte del proprietario): la 68 rimanda indietro del doppio senza sfida, il brindisi, la terza persona che
  // sparisce quando tocca di nuovo a lui, la zolla già pagata, la ruota degli shottini da 1 a 3, l'immagine vera del tabellone
  COPIONE.aggiungi("tb4", { nome: NOME + ": 68 indietro del doppio, brindisi, terza persona, zolla già pagata, ruota 2-4", fai: async function () {
    var P = await X.apri(3), A = P.__tabellone, S;
    function avanti() { P.document.querySelector(".tabellone-avanti").click(); return W.dorme(200); }
    var img = await W.aspetta(function () { var i = P.document.querySelector(".tabellone-img"); return i && i.complete && i.naturalWidth > 1000 ? i : null; }, 8000);
    if (!img) no("l'immagine del tabellone non si vede");
    // Paky sulla 68: tira e torna indietro del doppio, nessuna sfida all'arrivo
    A.vai(68); await W.dorme(200);
    var t = X.tasto(P, /Tira di nuovo/); if (!t) no("sulla 68 manca «Tira di nuovo»"); t.click();
    if (!await W.aspetta(function () { return X.S(P).fase === "casella" && X.S(P).cas.n !== 68; }, 9000)) no("68: dove arriva non si apre la sfida");
    S = X.S(P); if (S.players[0].pos !== 68 - 2 * S.dado.v) no("68: uscito " + S.dado.v + " ma Paky è sulla " + S.players[0].pos);
    if (S.cas.n !== S.players[0].pos || S.cas.d.arrivo !== "indietro") no("68: non si apre la sfida della casella dove arriva");
    while (X.S(P).fase === "casella" && X.S(P).cas.d.poi) { P.document.querySelector(".tabellone-avanti").click(); await W.dorme(250); }
    await avanti();
    // Giulia sulla 9 (terza persona): sparisce quando tocca di nuovo a lei, un errore la allunga di un giro
    A.vai(9); await W.dorme(200); await avanti();
    A.vai(20); await W.dorme(200); await avanti();   // Luca
    A.vai(21); await W.dorme(200); await avanti();   // Paky
    if (X.S(P).turno !== 1) no("non tocca a Giulia");
    if (X.S(P).players[1].pen.some(function (x) { return x.k === "terza"; })) no("la terza persona non sparisce quando tocca di nuovo a Giulia");
    // brindisi: Giulia arriva sulla 21 dove c'è Paky
    var s0 = X.S(P).players.map(function (p) { return p.shot; });
    A.vai(21); await W.dorme(200);
    S = X.S(P); if (S.players[1].shot !== s0[1] + 1 || S.players[0].shot !== s0[0] + 1) no("il brindisi non dà uno shottino a testa (" + s0 + " → " + S.players.map(function (p) { return p.shot; }) + ")");
    if (!/Brindisi/.test((await X.cartaTx(P)))) no("manca la scritta del brindisi");
    await avanti();
    // la zolla già pagata
    S = X.S(P); S.players[S.turno].zollaFatta = true; A.vai(62); await W.dorme(200);
    if (!/già pagata/.test((await X.cartaTx(P)))) no("manca «La zolla l'hai già pagata»");
    if (X.S(P).players[X.S(P).turno].pen.some(function (x) { return x.k === "zolla"; })) no("la zolla si rimette a chi l'ha già pagata");
    await avanti();
    // la ruota degli shottini: 3 spicchi
    A.fai({ t: "ruota", tipo: "shot" }); await W.dorme(300);
    var cvR = P.document.querySelector(".tabellone-velo canvas.rg-disco"); if (!cvR || cvR.getAttribute("data-voci") !== "2,3,4" || +cvR.getAttribute("data-spicchi") !== 15) no("la ruota degli shottini non ha 2, 3, 4 ripetuti in 15 spicchi");
    errori();
    return "68 indietro del doppio · terza persona fino al turno dopo · brindisi · zolla già pagata · ruota 2-4 · immagine vera";
  } });

  if (LOCALE) COPIONE.aggiungi(ID + "-b3", { nome: NOME + ": sullo stesso telefono, dalla tessera alla classifica", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    var tess = await W.aspetta(function () { return tessera(P); }, 8000);
    if (!tess) no("IL PAPPONE non trova la tessera di «" + NOME + "»"); tess.click();
    var n = Math.min(MAX, Math.max(MIN, 3)), nomi = ["Paky"].concat(NOMI).slice(0, n);
    await X.gente(P, nomi);
    await W.aspetta(function () { return P.document.querySelector(".conferma-sfondo"); }, 1500);
    var no3 = [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (x) { return /Resta|No|Annulla/.test(x.textContent); }); if (no3) no3.click();
    if (!await W.aspetta(function () { return scena(P); }, 5000)) no("la partita sullo stesso telefono non parte («" + T(P).slice(0, 160) + "»)");
    var tx = T(P); nomi.slice(1).forEach(function (x) { if (tx.indexOf(x) < 0) no("sullo schermo del gioco manca " + x); });
    // la fine a mano: «🏁 Fine» → conferma → classifica di chi ha bevuto → «Chiudi la partita» → la classifica del core
    var f = await W.aspetta(function () { return tastoFine(P); }, 5000);
    if (!f) no("non c'è «🏁 Fine»"); f.click();
    if (!await W.aspetta(function () { return W.clicca(P, /^Chiudi$/) || /bevuto di più/.test(T(P)); }, 4000)) no("manca la conferma di «Chiudiamo qui»");   // (il telefono finto può averla già premuta da solo)
    if (!await W.aspetta(function () { return /bevuto di più/.test(T(P)); }, 4000)) no("non arriva la classifica di chi ha bevuto");
    if (!await W.aspetta(function () { return W.clicca(P, /Chiudi la partita/); }, 4000)) no("manca «Chiudi la partita»");
    if (!await W.aspetta(function () { return /Fine partita/.test(T(P)); }, 6000)) no("non arriva la classifica del core («" + T(P).slice(0, 160) + "»)");
    errori();
    return "in " + n + " sullo stesso telefono, fino alla classifica del core";
  } });

  // tb5 nascosto: un profilo qualunque (Ugo) e chi non ha il profilo non trovano il gioco da nessuna parte; IL PAPPONE sì
  COPIONE.aggiungi("tb5", { nome: NOME + ": nascosto a un profilo normale e a chi non ha il profilo", fai: async function () {
    function cerca(w) { return /Tabellone/.test(w.document.body.textContent) || !!w.document.querySelector('[data-gioco="tabellone"]'); }
    var U = await W.apriTel("Ugo", { x: 0 });
    if (!await W.aspetta(function () { return U.document.querySelectorAll(".tessera").length > 5; }, 8000)) no("la home di Ugo non ha le tessere");
    if (tessera(U) || cerca(U)) no("Ugo (profilo normale) trova «" + NOME + "» nella home");
    var senza = function (w) { w.SGNube.utente = function () { return { uid: "finto-senza" }; }; };
    var N = await W.apriTel("Nino", { x: 420, profilo: false, salaSempre: true, prima: senza });
    if (!await W.aspetta(function () { return N.document.querySelectorAll(".tessera").length > 5; }, 8000)) no("senza profilo la home non ha le tessere («" + T(N).slice(0, 60) + "»)");
    var prof = N.SGNube && N.SGNube.profilo && N.SGNube.profilo(); if (prof && prof.nome) no("Nino ha un profilo (" + prof.nome + ")");
    if (tessera(N) || cerca(N)) no("chi non ha il profilo trova «" + NOME + "» nella home");
    var P = await W.apriTel("Paky", { x: 840, profilo: PAPPONE });
    if (!await W.aspetta(function () { return tessera(P); }, 8000)) no("IL PAPPONE non trova la tessera");
    errori();
    return "Ugo e Nino (senza profilo): nessuna tessera né scritta «Il Tabellone»; IL PAPPONE la vede";
  } });

  // tb6 (13 dic 2026, giro 3): le correzioni del proprietario dopo la prova dal PC
  COPIONE.aggiungi("tb6", { nome: NOME + ": segni da cliccare, catena di spostamenti, zolla→68, president, rima", fai: async function () {
    var P = await X.apri(3), A = P.__tabellone, S;
    function avanti() { P.document.querySelector(".tabellone-avanti").click(); return W.dorme(200); }
    function segnoDi(i, ico) { return [].find.call(P.document.querySelectorAll(".tabellone-riga")[i].querySelectorAll(".tabellone-segno"), function (x) { return x.textContent.indexOf(ico) >= 0; }); }
    // Paky: T-Rex senza «Chi beve?»; il 🦖 cliccato = 2 shottini e un turno in più
    A.vai(13); await W.dorme(200);
    if (P.document.querySelector(".tabellone-tes")) no("sul T-Rex c'è ancora «Chi beve?»");
    S = X.S(P); var fino = S.players[0].pen[0].fino, sh = S.players[0].shot;
    var sg = segnoDi(0, "🦖"); if (!sg) no("il 🦖 sotto il nome non si clicca"); sg.click(); await W.dorme(200);
    S = X.S(P); if (S.players[0].shot !== sh + 2 || S.players[0].pen[0].fino !== fino + 1) no("il 🦖 cliccato non dà 2 shottini e un turno in più");
    await avanti();
    // Giulia: fantasma; Luca le parla (beve 1); poi lei fa parlare Paky (beve Paky, lei torna visibile)
    A.vai(10); await W.dorme(200);
    var fg = segnoDi(1, "👻"); if (!fg) no("manca il 👻 sotto Giulia"); fg.click(); await W.dorme(150);
    W.clicca(P, /Qualcuno gli ha parlato/, ".tabellone-menu button"); await W.dorme(150);
    var sl = X.S(P).players[2].shot; W.clicca(P, /Luca/, ".tabellone-menu button"); await W.dorme(150);
    if (X.S(P).players[2].shot !== sl + 1) no("fantasma: chi gli ha parlato non beve");
    segnoDi(1, "👻").click(); await W.dorme(150); W.clicca(P, /Ha fatto parlare/, ".tabellone-menu button"); await W.dorme(150);
    var sp = X.S(P).players[0].shot; W.clicca(P, /Paky/, ".tabellone-menu button"); await W.dorme(150);
    S = X.S(P); if (S.players[0].shot !== sp + 1 || S.players[1].pen.some(function (x) { return x.k === "fantasma"; })) no("fantasma: «ha fatto parlare» non fa bere l'altro o non lo rende visibile");
    await avanti();
    // Luca: la catena si ferma dopo 6 spostamenti
    S = X.S(P); S.catena = 6; A.vai(6); await W.dorme(200);
    X.tasto(P, /Tira di nuovo/).click();
    if (!await W.aspetta(function () { return X.S(P).fase === "casella" && X.S(P).cas.n !== 6; }, 9000)) no("catena: la pedina non arriva");
    if (!/Basta spostamenti/.test((await X.cartaTx(P)))) no("catena: dopo 6 spostamenti doveva fermarsi");
    await avanti();
    // Paky nella zolla (62): esce col 6, finisce sulla 68 e resta tranquillo
    S = X.S(P); S.players[0].pos = 62; S.players[0].pen = [{ k: "zolla", fino: null }];
    var r0 = P.Math.random; P.Math.random = function () { return 0.99; };
    P.document.querySelector(".tabellone-tira").click();
    var ok68 = await W.aspetta(function () { return X.S(P).fase === "casella" && X.S(P).cas.n === 68; }, 9000);
    P.Math.random = r0;
    if (!ok68) no("zolla: col 6 non arriva sulla 68");
    if (X.S(P).cas.k !== "vuota" || !/resti tranquillo/.test((await X.cartaTx(P)))) no("zolla→68: doveva restare tranquillo");
    await avanti();
    // Giulia: president, facile = nessuna risposta; l'argomento usato resta spento
    A.vai(3); await W.dorme(200);
    var b0 = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".tabellone-carta .tabellone-arg .tabellone-nb"), function (x) { return /Calcio/.test(x.textContent); }); }, 6000);
    if (!b0) no("president: manca l'argomento Calcio"); b0.click(); await W.dorme(200);
    X.tasto(P, /Facile/).click(); await W.dorme(200);
    if (P.document.querySelectorAll(".tabellone-carta .tabellone-o").length) no("president: la facile mostra delle risposte");
    if (/\b(di|tra|fra) (questi|queste)\b/i.test(X.S(P).cas.d.q.q)) no("president: domanda «quale di questi» nella facile");
    X.tasto(P, /Mostra la risposta/).click(); await W.dorme(150);
    X.tasto(P, /Sbagliata: beve 3/).click(); await W.dorme(150);
    await avanti();
    A.vai(26); await W.dorme(300);   // Luca: Calcio spento
    var cal = [].find.call(P.document.querySelectorAll(".tabellone-carta .tabellone-arg .tabellone-nb"), function (x) { return /Calcio/.test(x.textContent); });
    if (!cal || !cal.disabled) no("president: Calcio doveva restare spento");
    await clicA(/A caso/); await clicA(/Difficile/);
    if (P.document.querySelectorAll(".tabellone-carta .tabellone-o").length !== 4) no("president: la difficile non ha 4 risposte");
    if (X.S(P).cas.d.arg === "calcio") no("president: «a caso» ha ripreso Calcio");
    await avanti();
    A.vai(7); await W.dorme(200);
    if (!/Parla in rima/.test((await X.cartaTx(P)))) no("Rima Sosa: manca la penitenza");
    errori();
    return "🦖 +2 e un turno in più · 👻 chi parla beve / torna visibile · catena ferma a 6 · zolla col 6 sulla 68 tranquillo · president facile senza risposte, difficile 4, Calcio spento · rima con la base";
    async function clicA(re) { var b = await W.aspetta(function () { return X.tasto(P, re); }, 4000); if (!b) no("manca " + re); b.click(); await W.dorme(200); }
  } });

  // tb7: una partita intera in 9, col dado vero, fino alla 71 e alla classifica (le sfide: si passa avanti)
  COPIONE.aggiungi("tb7", { nome: NOME + ": partita intera in 9 fino alla 71", fai: async function () {
    var P = await X.apri(9), turni = 0, caselle = {};
    while (X.S(P).fase !== "fine" && turni < 700) {
      var S = X.S(P);
      if (S.fase === "tira") { var t = P.document.querySelector(".tabellone-tira"); if (!t || t.disabled) no("il dado non si tira"); t.click(); turni++; }
      else if (S.fase === "casella" && X.carta(P)) {
        caselle[S.cas.k] = 1;
        var st = X.tasto(P, /Tira di nuovo/); if (st && !S.cas.d.v) st.click();
        else P.document.querySelector(".tabellone-avanti").click();
      }
      await W.dorme(120);
    }
    if (X.S(P).fase !== "fine") no("dopo " + turni + " tiri nessuno è arrivato alla 71");
    var vinc = X.S(P).players.filter(function (p) { return p.id === X.S(P).arrivato; })[0];
    if (!vinc || vinc.pos < 71) no("chi vince non è sulla 71");
    if (!await W.aspetta(function () { return /bevuto di più/.test(T(P)); }, 4000)) no("alla fine non c'è la classifica");
    errori();
    return turni + " tiri · vince " + vinc.nome + " · " + Object.keys(caselle).length + " sfide diverse";
  } });

  // tb8: «riprendi la partita» dopo aver ricaricato la pagina a metà (anche con la pedina che cammina)
  COPIONE.aggiungi("tb8", { nome: NOME + ": ricarico la pagina a metà e riprendo la partita", fai: async function () {
    var P = await X.apri(3), A = P.__tabellone;
    for (var i = 0; i < 4; i++) { A.vai([10, 22, 50, 60][i]); await W.dorme(150); A.fai({ t: "beve", id: X.S(P).players[i % 3].id, n: 1 }); P.document.querySelector(".tabellone-avanti").click(); await W.dorme(150); }
    P.document.querySelector(".tabellone-tira").click(); await W.dorme(250);   // ricarico mentre la pedina cammina
    var prima = JSON.parse(P.localStorage.getItem("sg-tabellone-partita"));
    clearInterval(W.__autoConferma); W.__autoConferma = null; W.__siFermo = true;   // (i telefoni finti premono da soli i tasti rossi: «Riprendi» lo tocca la prova)
    P = await W.ricarica("Paky");
    var tess = await W.aspetta(function () { return tessera(P); }, 8000); if (!tess) no("dopo la ricarica manca la tessera"); tess.click();
    await X.gente(P, ["Paky", "Giulia", "Luca"]);
    var nConf = 0; var rp = await W.aspetta(function () { nConf = P.document.querySelectorAll(".conferma-sfondo").length; return [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (x) { return /Riprendi/.test(x.textContent) && !x.disabled; }); }, 5000);
    if (!rp) no("non chiede «Riprendere la partita di prima?»"); rp.click(); await W.dorme(400); if (COPIONE.aiuti && COPIONE.aiuti.riprendiSiDaSolo) COPIONE.aiuti.riprendiSiDaSolo(); else { W.__siFermo = false; W.__autoConferma = setInterval(function () { document.querySelectorAll("iframe").forEach(function (fr) { try { var b = fr.contentWindow.document.querySelector(".conferma-sfondo .btn-rosso:not([disabled])"); if (b) b.click(); } catch (e) {} }); }, 100); }
    var ls = JSON.parse(P.localStorage.getItem("sg-tabellone-partita")); if (ls.players[0].pos !== prima.players[0].pos) no("dopo «Riprendi» il salvataggio è quello nuovo (conferma ancora aperta: " + !!P.document.querySelector(".conferma-sfondo") + ", nomi " + ls.players.map(function (p) { return p.nome; }) + " / " + prima.players.map(function (p) { return p.nome; }) + ")");
    var S = X.S(P);
    S.players.forEach(function (p, k) { var q = prima.players[k]; if (p.pos !== q.pos || p.shot !== q.shot) no(p.nome + ": dopo la ripresa casella " + p.pos + "/" + q.pos + ", shottini " + p.shot + "/" + q.shot); });
    if (S.turno !== prima.turno) no("dopo la ripresa tocca a un altro");
    if (S.fase !== "casella" || !X.carta(P)) no("la pedina era in cammino: dopo la ripresa doveva aprirsi la casella (fase " + S.fase + ")");
    if (P.document.querySelectorAll(".tabellone-scena").length > 1) no("dopo la ripresa la schermata è doppia");
    P.document.querySelector(".tabellone-avanti").click(); await W.dorme(200);
    if (X.S(P).fase !== "tira") no("dopo la ripresa non si va avanti");
    errori();
    return "4 turni, ricarica mentre la pedina cammina, «Riprendi»: caselle, shottini e turno uguali, la casella si apre";
  } });

  // tb9 (passo 2): i telefoni come telecomando. Codice sulla TV, «Chi sei?», il dado dal telefono, il voto segreto misto
  // (telefoni + PC), la parola di Paianty solo sul telefono, la frase della Serenata a ruota ferma, il blocco dello schermo,
  // «vale l'ultimo», il PC che ricarica e ritrova i telefoni
  COPIONE.aggiungi("tb9", { nome: NOME + ": i telefoni come telecomando", fai: async function () {
    var P = await X.apri(4), A = P.__tabellone, S;
    function tel(w) { return w.__tabelloneTel ? w.__tabelloneTel.stato() : null; }
    function tasti(w, cls) { return [].slice.call(w.document.querySelectorAll(cls)); }
    async function sono(w, nome) { await X.solo(w); 
      var b = await W.aspetta(function () { return tasti(w, ".tabellone-t-nome").filter(function (x) { return x.textContent.indexOf(nome) >= 0; })[0]; }, 12000);
      if (!b) no(nome + ": niente «Chi sei?» sul telefono («" + T(w).slice(0, 120) + "»)"); b.click();
    }
    function avanti() { P.document.querySelector(".tabellone-avanti").click(); return W.dorme(250); }
    A.telefoni(); await W.dorme(300);
    var cod = A.tel() && A.tel().codice; if (!cod) no("la stanza dei telefoni non si apre");
    var box = P.document.querySelector(".tabellone-telbox.su"); if (!box || box.textContent.indexOf(cod) < 0) no("sulla TV non c'è il codice");
    if (box.textContent.indexOf("tv=" + cod) < 0) no("sulla TV non c'è l'indirizzo col codice");
    W.clicca(P, /Fatto/, ".tabellone-telbox button"); await W.dorme(200);
    var G = await W.apriTel("Giulia", { x: 420, hash: "gioco=tabellone&tv=" + cod });
    var L = await W.apriTel("Luca", { x: 640, hash: "gioco=tabellone&tv=" + cod });
    await sono(G, "Giulia"); await sono(L, "Luca");
    if (!await W.aspetta(function () { var t = X.S(P).tel || {}; return t.g1 && t.g2; }, 8000)) no("il PC non lega Giulia e Luca ai loro telefoni");
    if (!await W.aspetta(function () { return tel(G).vm && /Tocca a Paky/.test(T(G)); }, 5000)) no("il telefono di Giulia non dice di chi è il turno («" + T(G).slice(0, 100) + "»)");
    // Paky dal PC, poi tocca a Giulia: il dado sul telefono
    A.vai(1); await W.dorme(200); await avanti();
    var dado = await W.aspetta(function () { return G.document.querySelector(".tabellone-t-dado"); }, 6000);
    if (!dado) no("a Giulia non compare il dado sul telefono"); if (L.document.querySelector(".tabellone-t-dado")) no("il dado compare anche a Luca");
    var p0 = X.S(P).players[1].pos; dado.click();
    if (!await W.aspetta(function () { return X.S(P).fase === "casella" && X.S(P).players[1].pos !== p0; }, 12000)) no("il dado del telefono non muove la pedina sul PC");
    while (X.S(P).fase === "casella" && X.S(P).cas.d.poi) { P.document.querySelector(".tabellone-avanti").click(); await W.dorme(250); }
    await avanti();
    // Luca: Voto segreto. Giulia e Luca votano dal telefono, Paky e Marco dal PC
    if (X.S(P).turno !== 2) no("non tocca a Luca");
    A.vai(42); await W.dorme(300);
    if (!/Dal telefono: Giulia, Luca/.test(await X.cartaTx(P))) no("sulla TV non si dice chi vota dal telefono");
    for (var w of [G, L]) {
      var bm = await W.aspetta(function () { return tasti(w, ".tabellone-t-nome").filter(function (x) { return /Marco/.test(x.textContent); })[0]; }, 6000);
      if (!bm) no("sul telefono non si vota"); bm.click(); await W.dorme(300);
    }
    if (!await W.aspetta(function () { var v = X.S(P).cas.d.voti || {}; return v.g1 === "g3" && v.g2 === "g3"; }, 6000)) no("i voti dei telefoni non arrivano al PC");
    if (!/Hai votato/.test(T(G))) no("Giulia non legge «Hai votato»");
    W.clicca(P, /^Sono Paky/, ".tabellone-carta button"); await W.dorme(200);
    [].find.call(P.document.querySelectorAll(".tabellone-carta .tabellone-nb"), function (x) { return /Marco/.test(x.textContent); }).click(); await W.dorme(200);
    W.clicca(P, /^Salta Marco/, ".tabellone-carta button"); await W.dorme(200);
    W.clicca(P, /Svela i voti/, ".tabellone-carta button"); await W.dorme(200);
    if (!await W.aspetta(function () { return X.S(P).cas.d.svf; }, 9000)) no("i voti non finiscono di uscire"); if (!/Beve Marco/.test(await X.cartaTx(P))) no("il voto misto non fa bere Marco");
    await avanti();
    // Giulia su Paianty: la parola solo sul suo telefono
    S = X.S(P); S.turno = 1; A.vai(12); await W.dorme(300);
    W.clicca(P, /Pesca la parola/, ".tabellone-carta button"); await W.dorme(300);
    var par = X.S(P).cas.d.parola;
    if (!await W.aspetta(function () { var s = G.document.querySelector(".tabellone-t-segreto"); return s && s.textContent.indexOf(par) >= 0; }, 6000)) no("la parola non arriva sul telefono di Giulia");
    if (L.document.querySelector(".tabellone-t-segreto")) no("la parola arriva anche a Luca");
    if (P.document.querySelector(".tabellone-carta .tabellone-segreto") || !/sul telefono di Giulia/.test(await X.cartaTx(P))) no("sul PC la parola doveva stare solo sul telefono");
    // il blocco dello schermo: Giulia sparisce e torna, ritrova il suo nome e la parola
    W.spegni("Giulia"); await W.dorme(2500); W.riaccendi("Giulia");
    if (!await W.aspetta(function () { var s = G.document.querySelector(".tabellone-t-segreto"); return (X.S(P).tel || {}).g1 && s && s.textContent.indexOf(par) >= 0; }, 25000)) no("dopo il blocco dello schermo Giulia non ritrova nome e parola");
    await avanti();
    // Luca sulla Serenata: la frase va a chi la deve dire, solo a ruota ferma
    S = X.S(P); S.turno = 2; A.vai(14); await W.dorme(300);
    var r0 = P.Math.random; P.Math.random = function () { return 0.4; };   // (la ruota sceglie Giulia: Paky, Giulia, Marco)
    W.clicca(P, /ruota dei nomi/, ".tabellone-carta button"); P.Math.random = r0; await W.dorme(400);
    if (G.document.querySelector(".tabellone-t-segreto")) no("la frase arriva prima che la ruota si fermi");
    if (!await W.aspetta(function () { var s = G.document.querySelector(".tabellone-t-segreto"); return s && s.textContent.indexOf(X.S(P).cas.d.frase) >= 0; }, 9000)) no("la frase della Serenata non arriva a Giulia");
    await avanti();
    // vale l'ultimo: un altro telefono prende «Giulia», quello di prima torna a «Chi sei?»
    var M = await W.apriTel("Marta", { x: 860, hash: "gioco=tabellone&tv=" + cod });
    await sono(M, "Giulia");
    if (!await W.aspetta(function () { return /Chi sei\?/.test(T(G)); }, 6000)) no("il telefono di prima non torna a «Chi sei?»");
    // il PC ricarica la pagina e riprende: i telefoni rientrano da soli
    await W.dorme(700);
    clearInterval(W.__autoConferma); W.__autoConferma = null; W.__siFermo = true; P = await W.ricarica("Paky");
    var tess = await W.aspetta(function () { return tessera(P); }, 8000); tess.click();
    await X.gente(P, ["Paky", "Giulia", "Luca", "Marco"]);
    var rp = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (x) { return /Riprendi/.test(x.textContent) && !x.disabled; }); }, 5000);
    if (!rp) { var ls9 = JSON.parse(P.localStorage.getItem("sg-tabellone-partita") || "null"); no("non chiede di riprendere («" + T(P).slice(0, 120) + "» salvata: " + (ls9 ? ls9.fase + " " + ls9.players.map(function (p) { return p.nome; }) : "niente") + ")"); } rp.click(); await W.dorme(300); if (COPIONE.aiuti && COPIONE.aiuti.riprendiSiDaSolo) COPIONE.aiuti.riprendiSiDaSolo();
    if (!await W.aspetta(function () { var t = X.S(P).tel || {}; return P.__tabellone.tel() && t.g2 && t.g1; }, 25000)) no("dopo la ricarica del PC i telefoni non rientrano (" + JSON.stringify(X.S(P).tel) + ")");
    if (!await W.aspetta(function () { return /Tocca a|Casella/.test(T(L)) && !/Chi sei/.test(T(L)); }, 8000)) no("il telefono di Luca dopo la ricarica del PC: «" + T(L).slice(0, 100) + "»");
    errori();
    return "codice e indirizzo sulla TV · Chi sei? · dado dal telefono · voto misto · parola solo a Giulia · blocco schermo · frase a ruota ferma · vale l'ultimo · PC ricaricato";
  } });

  // tb10: blocco dello schermo LUNGO (oltre i 20 secondi): il PC lo scollega (la parola torna «tieni premuto» sul PC),
  // poi il telefono si riaccende e si ricollega da solo col suo nome
  COPIONE.aggiungi("tb10", { nome: NOME + ": telefono spento a lungo, poi torna", fai: async function () {
    var P = await X.apri(3), A = P.__tabellone;
    A.telefoni(false); await W.dorme(300); var cod = A.tel().codice;
    var G = await W.apriTel("Giulia", { x: 420, hash: "gioco=tabellone&tv=" + cod });
    await X.solo(G); var b = await W.aspetta(function () { return [].filter.call(G.document.querySelectorAll(".tabellone-t-nome"), function (x) { return /Giulia/.test(x.textContent); })[0]; }, 12000); b.click();
    if (!await W.aspetta(function () { return (X.S(P).tel || {}).g1; }, 6000)) no("Giulia non si collega");
    var S = X.S(P); S.turno = 1; A.vai(12); await W.dorme(300); W.clicca(P, /Pesca la parola/, ".tabellone-carta button");
    W.spegni("Giulia");
    if (!await W.aspetta(function () { return !(X.S(P).tel || {}).g1; }, 40000)) no("dopo tanto tempo il PC non scollega Giulia");
    if (!await W.aspetta(function () { return P.document.querySelector(".tabellone-carta .tabellone-segreto"); }, 4000)) no("scollegata Giulia, sul PC non torna «tieni premuto»");
    W.riaccendi("Giulia");
    if (!await W.aspetta(function () { var s = G.document.querySelector(".tabellone-t-segreto"); return (X.S(P).tel || {}).g1 && s; }, 30000)) no("riacceso il telefono, Giulia non torna col suo nome e la parola («" + T(G).slice(0, 100) + "»)");
    errori();
    return "spenta oltre 20 s: scollegata, la parola torna sul PC; riaccesa: di nuovo collegata con la parola";
  } });

  // ▦ un lettore di QR scritto a parte (non usa il generatore del gioco): rilegge i quadratini, controlla il formato,
  // i codici di correzione (Reed-Solomon: le «sindromi» devono essere zero) e tira fuori il testo
  X.leggiQR = function (svg) {
    var vb = svg.getAttribute("viewBox").split(" ").map(Number), n = vb[2] - 8, G = [], i, j;
    for (i = 0; i < n; i++) { G.push([]); for (j = 0; j < n; j++) G[i].push(0); }
    var re = /M(\d+) (\d+)h1v1h-1z/g, m, d = svg.querySelector("path").getAttribute("d");
    while ((m = re.exec(d))) G[+m[2] - 4][+m[1] - 4] = 1;
    var ver = (n - 17) / 4; if (ver !== Math.floor(ver) || ver < 1 || ver > 9) throw "misura strana: " + n;
    // formato (due copie)
    var f1 = 0, f2 = 0, P1 = [], P2 = [];
    for (i = 0; i <= 5; i++) P1.push([8, i]); P1.push([8, 7], [8, 8], [7, 8]); for (i = 9; i < 15; i++) P1.push([14 - i, 8]);
    for (i = 0; i < 8; i++) P2.push([n - 1 - i, 8]); for (i = 8; i < 15; i++) P2.push([8, n - 15 + i]);
    P1.forEach(function (p, k) { f1 |= G[p[1]][p[0]] << k; }); P2.forEach(function (p, k) { f2 |= G[p[1]][p[0]] << k; });
    if (f1 !== f2) throw "le due copie del formato non coincidono";
    var fm = f1 ^ 0x5412, dt = fm >>> 10, r = dt; for (i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    if (((dt << 10) | r) !== fm) throw "formato rovinato";
    if ((dt >>> 3) !== 0) throw "non è correzione M"; var mk = dt & 7;
    if (!G[n - 8][8]) throw "manca il modulo scuro";
    // dove NON ci sono dati
    var AL = { 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46] }[ver] || [];
    function fisso(x, y) {
      if ((x <= 8 && y <= 8) || (x >= n - 8 && y <= 8) || (x <= 8 && y >= n - 8)) return true;
      if (x === 6 || y === 6) return true;
      if (ver >= 7 && ((x >= n - 11 && x <= n - 9 && y <= 5) || (y >= n - 11 && y <= n - 9 && x <= 5))) return true;
      for (var a = 0; a < AL.length; a++) for (var b = 0; b < AL.length; b++) {
        var cx = AL[a], cy = AL[b]; if ((cx <= 8 && cy <= 8) || (cx >= n - 9 && cy <= 8) || (cx <= 8 && cy >= n - 9)) continue;
        if (Math.abs(x - cx) <= 2 && Math.abs(y - cy) <= 2) return true;
      }
      return false;
    }
    // i cerchi grandi negli angoli
    [[0, 0], [n - 7, 0], [0, n - 7]].forEach(function (c) { if (!G[c[1]][c[0]] || !G[c[1] + 3][c[0] + 3] || G[c[1] + 1][c[0] + 1]) throw "angolo sbagliato"; });
    var MK = [function (x, y) { return (y + x) % 2 === 0; }, function (x, y) { return y % 2 === 0; }, function (x, y) { return x % 3 === 0; }, function (x, y) { return (y + x) % 3 === 0; },
      function (x, y) { return (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0; }, function (x, y) { return (y * x) % 2 + (y * x) % 3 === 0; },
      function (x, y) { return ((y * x) % 2 + (y * x) % 3) % 2 === 0; }, function (x, y) { return ((y + x) % 2 + (y * x) % 3) % 2 === 0; }][mk];
    var bits = [];
    for (var col = n - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      var su = ((n - 1 - col) / 2 | 0) % 2 === 0;   // (la prima coppia di colonne sale)
      for (var k = 0; k < n; k++) { var y = su ? n - 1 - k : k; for (var c2 = 0; c2 < 2; c2++) { var x = col - c2; if (!fisso(x, y)) bits.push(G[y][x] ^ (MK(x, y) ? 1 : 0)); } }
    }
    var cw = []; for (i = 0; i + 8 <= bits.length; i += 8) { var v = 0; for (j = 0; j < 8; j++) v = (v << 1) | bits[i + j]; cw.push(v); }
    // i blocchi (tabella della norma, correzione M)
    var T = { 1: [[1, 16]], 2: [[1, 28]], 3: [[1, 44]], 4: [[2, 32]], 5: [[2, 43]], 6: [[4, 27]], 7: [[4, 31]], 8: [[2, 38], [2, 39]], 9: [[3, 36], [2, 37]] }[ver];
    var EC = { 1: 10, 2: 16, 3: 26, 4: 18, 5: 24, 6: 16, 7: 18, 8: 22, 9: 22 }[ver], lun = [];
    T.forEach(function (t) { for (var q = 0; q < t[0]; q++) lun.push(t[1]); });
    var B = lun.map(function () { return []; }), p = 0, maxL = Math.max.apply(null, lun);
    for (i = 0; i < maxL; i++) for (j = 0; j < B.length; j++) if (i < lun[j]) B[j].push(cw[p++]);
    for (i = 0; i < EC; i++) for (j = 0; j < B.length; j++) B[j].push(cw[p++]);
    // le sindromi: zero = nessun errore
    var EXP = [], LOG = []; for (i = 0, v = 1; i < 255; i++) { EXP[i] = v; LOG[v] = i; v <<= 1; if (v & 256) v ^= 0x11D; }
    function per(a, b) { return a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0; }
    B.forEach(function (bl, nb) { for (var s = 0; s < EC; s++) { var acc = 0; bl.forEach(function (c) { acc = per(acc, EXP[s]) ^ c; }); if (acc) throw "codici di correzione sbagliati (blocco " + nb + ")"; } });
    var D = []; B.forEach(function (bl, nb) { D = D.concat(bl.slice(0, lun[nb])); });
    var bb = []; D.forEach(function (c) { for (var q = 7; q >= 0; q--) bb.push((c >>> q) & 1); });
    function leggi(q, nn) { var v = 0; for (var z = 0; z < nn; z++) v = (v << 1) | bb[q + z]; return v; }
    if (leggi(0, 4) !== 4) throw "non è in modo byte";
    var L = leggi(4, 8), out = ""; for (i = 0; i < L; i++) out += String.fromCharCode(leggi(12 + i * 8, 8));
    return { testo: decodeURIComponent(escape(out)), versione: ver, maschera: mk };
  };

  // tb11: il QR del pannello dei telefoni si legge e porta all'indirizzo giusto (anche quelli lunghi: versioni 1-9)
  COPIONE.aggiungi("tb11", { nome: NOME + ": il QR dei telefoni si legge", fai: async function () {
    var P = await X.apri(3), A = P.__tabellone;
    A.telefoni(); await W.dorme(300);
    var cod = A.tel().codice, svg = P.document.querySelector(".tabellone-telbox.su svg.tabellone-qr");
    if (!svg) no("nel pannello non c'è il QR");
    var atteso = P.location.origin + P.location.pathname.replace(/[^/]*$/, "") + "#gioco=tabellone&tv=" + cod, l;
    try { l = X.leggiQR(svg); } catch (e) { no("il QR non si legge: " + e); }
    if (l.testo !== atteso) no("il QR dice «" + l.testo + "» invece di «" + atteso + "»");
    var g = svg.getBoundingClientRect(); if (g.width < 400) no("il QR è piccolo (" + Math.round(g.width) + " px)");
    // indirizzi di ogni lunghezza (anche quello online, più lungo) e tutte le maschere
    var visti = {}, vers = {};
    var prove = ["a", "https://paky358.github.io/speed-game/#gioco=tabellone&tv=7KQX", "https://revelhouse.it/#gioco=tabellone&tv=AB12"];
    for (var k = 1; k <= 150; k += 6) prove.push("https://revelhouse.it/" + "x".repeat(k) + "#tv=" + k);
    prove.forEach(function (t) {
      var s = A.qrSvg(t), r;
      try { r = X.leggiQR(s); } catch (e) { no("«" + t.slice(0, 40) + "…» (" + t.length + " lettere) non si legge: " + e); }
      if (r.testo !== t) no("«" + t.slice(0, 40) + "» letto male"); visti[r.maschera] = 1; vers[r.versione] = 1;
    });
    if (A.qrSvg("x".repeat(200)) !== null) no("troppo lungo: doveva rinunciare");
    if (Object.keys(vers).length < 8) no("non ho provato abbastanza misure: " + Object.keys(vers));
    errori();
    return "QR di " + Math.round(g.width) + " px, letto: " + l.testo + " (versione " + l.versione + ") · " + prove.length + " indirizzi, versioni " + Object.keys(vers).join(",") + ", maschere " + Object.keys(visti).join(",");
  } });

  // tb12: un amico SENZA profilo inquadra il QR: cosa vede e quanti tocchi servono per arrivare a «Chi sei?»
  COPIONE.aggiungi("tb12", { nome: NOME + ": dal QR senza profilo fino a «Prendi il telecomando»", fai: async function () {
    var P = await X.apri(3), A = P.__tabellone; A.telefoni(); await W.dorme(300);
    var cod = A.tel().codice, passi = [];
    var N = await W.apriTel("Nuovo", { x: 420, profilo: false, hash: "gioco=tabellone&tv=" + cod });
    var gioca = await W.aspetta(function () { return N.document.querySelector(".bp-gioca"); }, 12000);
    if (!gioca) no("senza profilo non compare la schermata d'ingresso («" + T(N).slice(0, 120) + "»)");
    var campo = N.document.querySelector(".bp-ing-nome");
    passi.push("ingresso: nome " + (campo.value ? "già scritto («" + campo.value + "»)" : "vuoto"));
    if (!campo.value) { campo.value = "Nuovo"; campo.dispatchEvent(new N.Event("input", { bubbles: true })); passi.push("scrive il nome"); }
    gioca.click(); passi.push("▶ Gioca");
    var tocchi = 1;
    for (var giro = 0; giro < 6; giro++) {
      var ok = await W.aspetta(function () { return /Prendi il telecomando/.test(T(N)) || N.document.querySelector(".conferma-sfondo button, .gt-ok, .btn-primario:not(.bp-gioca)"); }, 10000);
      if (/Prendi il telecomando/.test(T(N))) break;
      var b = N.document.querySelector(".conferma-sfondo .btn-primario, .gt-ok, .btn-primario:not(.bp-gioca)");
      if (!b) no("bloccato su «" + T(N).slice(0, 160) + "»");
      passi.push("schermata «" + T(N).slice(0, 70).replace(/\s+/g, " ") + "» → «" + b.textContent.trim() + "»"); b.click(); tocchi++;
      await W.dorme(600);
    }
    if (!/Prendi il telecomando/.test(T(N))) no("non arriva a «Prendi il telecomando»: " + passi.join(" | ") + " · ora: «" + T(N).slice(0, 120) + "»");
    errori();
    return "tocchi fino a «Prendi il telecomando»: " + tocchi + " (più il nome se vuoto) · " + passi.join(" | ");
  } });

  // tb13: i compagni di bevuta si vedono a colpo d'occhio: 🍻 e anello dello stesso colore a TUTTI E DUE, un colore per coppia,
  // chi è in due coppie ha due 🍻 e due anelli, tolta la penitenza spariscono a tutti e due, dopo una ricarica i colori restano
  COPIONE.aggiungi("tb13", { nome: NOME + ": i compagni di bevuta, stesso segno e stesso colore", fai: async function () {
    var P = await X.apri(4), A = P.__tabellone, S;
    function riga(i) { return P.document.querySelectorAll(".tabellone-riga")[i]; }
    function birre(i) { return [].map.call(riga(i).querySelectorAll(".tabellone-segno.coppia"), function (s) { return s.style.getPropertyValue("--cp"); }); }
    function anello(i) { var d = riga(i).querySelector(".tabellone-disco"); return d.classList.contains("coppia") ? [d.style.getPropertyValue("--cp1"), d.style.getPropertyValue("--cp2")].filter(Boolean) : []; }
    function pedina(i) { var d = P.__tabellone.stato && P.document.querySelectorAll(".tabellone-pedina")[i]; return d.classList.contains("coppia") ? [d.style.getPropertyValue("--cp1"), d.style.getPropertyValue("--cp2")].filter(Boolean) : []; }
    async function compagno(chi, con) {
      S = X.S(P); S.turno = chi; A.vai(2); await W.dorme(300);
      var b = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".tabellone-carta .tabellone-nb"), function (x) { return x.textContent.indexOf(S.players[con].nome) >= 0; }); }, 3000);
      if (!b) no("il compagno non si sceglie"); b.click(); await W.dorme(200);
      P.document.querySelector(".tabellone-avanti").click(); await W.dorme(250);
    }
    // Paky con Giulia
    await compagno(0, 1);
    var c1 = birre(0);
    if (c1.length !== 1 || birre(1).length !== 1) no("il 🍻 non c'è a tutti e due (" + birre(0).length + "/" + birre(1).length + ")");
    if (birre(1)[0] !== c1[0] || anello(0)[0] !== c1[0] || anello(1)[0] !== c1[0]) no("i due compagni non hanno lo stesso colore");
    if (pedina(0)[0] !== c1[0] || pedina(1)[0] !== c1[0]) no("sulle pedine l'anello della coppia manca o è diverso");
    if (!/--n-/.test(c1[0]) || /lampone/.test(c1[0])) no("il colore della coppia non è tra quelli dello stile o è il lampone del turno: " + c1[0]);
    if (birre(2).length || anello(2).length) no("Luca ha il segno senza essere in coppia");
    if (!/Compagno di bevute con Paky/.test(riga(1).querySelector(".tabellone-segno.coppia").title)) no("sul 🍻 di Giulia non c'è con chi sta");
    // Luca con Marco: un altro colore
    await compagno(2, 3);
    var c2 = birre(2)[0];
    if (!c2 || c2 === c1[0] || birre(3)[0] !== c2) no("la seconda coppia non ha un colore suo (" + c1[0] + " / " + c2 + ")");
    // Marco con Paky: Paky in due coppie, Marco anche
    await compagno(3, 0);
    if (birre(0).length !== 2 || anello(0).length !== 2) no("Paky in due coppie non ha due 🍻 e due anelli");
    var c3 = birre(3).filter(function (c) { return c !== c2; })[0];
    if (!c3 || c3 === c1[0] || c3 === c2 || birre(0).indexOf(c3) < 0) no("la terza coppia non ha un colore suo condiviso da Marco e Paky");
    // tolta la penitenza (dal menu del nome) spariscono a tutti e due
    A.fai({ t: "penTogli", id: X.S(P).players[2].id, k: "compagno" }); await W.dorme(200);
    if (birre(2).length || birre(3).indexOf(c2) >= 0) no("tolta la penitenza di Luca, il segno resta a uno dei due");
    // e scadono insieme: Giulia resta finché dura quella di Paky
    S = X.S(P); var fino = S.players[0].pen.filter(function (x) { return x.k === "compagno"; })[0].fino;
    // ricarica: i colori restano gli stessi
    var prima = [birre(0).join(), birre(1).join(), birre(3).join()].join("|");
    await W.dorme(500);
    clearInterval(W.__autoConferma); W.__autoConferma = null; W.__siFermo = true;   // («Riprendi» lo tocca la prova, non il «sì» da solo)
    P = await W.ricarica("Paky");
    (await W.aspetta(function () { return tessera(P); }, 8000)).click();
    await X.gente(P, ["Paky", "Giulia", "Luca", "Marco"]);
    var rp = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (x) { return /Riprendi/.test(x.textContent) && !x.disabled; }); }, 5000);
    if (!rp) no("non chiede di riprendere"); rp.click(); await W.dorme(400); if (COPIONE.aiuti && COPIONE.aiuti.riprendiSiDaSolo) COPIONE.aiuti.riprendiSiDaSolo();
    A = P.__tabellone;
    var dopo = [birre(0).join(), birre(1).join(), birre(3).join()].join("|");
    if (dopo !== prima) no("dopo la ripresa i colori cambiano: " + prima + " → " + dopo);
    // finisce la durata: spariscono a tutti e due insieme
    S = X.S(P); S.players[0].nt = fino; A.fai({ t: "beve", id: S.players[2].id, n: 1 }); await W.dorme(200);
    S = X.S(P); S.players.forEach(function (q) { q.pen = q.pen.filter(function (x) { return x.fino == null || q.nt < x.fino; }); }); A.fai({ t: "beve", id: S.players[2].id, n: 1 }); await W.dorme(200);
    if (birre(1).length || birre(0).length !== 1) no("scaduta la coppia Paky-Giulia, il segno resta a Giulia (" + birre(1).length + ") o Paky ne ha " + birre(0).length);
    errori();
    return "3 coppie: " + c1[0] + ", " + c2 + ", " + c3 + " · Paky in due coppie: 2 🍻 e 2 anelli · tolta e scaduta: via a tutti e due · colori uguali dopo la ripresa";
  } });

  // tb14 (14 dic 2026; 30 dic: Rima Sosa è solo «parla in rima»: 1 a ogni errore, sparisce quando tocca di nuovo a lui) e la ruota della Mini Asta:
  // spicchi ripetuti (stesse probabilità), due uguali mai vicini, dove si ferma la lancetta c'è proprio l'esito
  COPIONE.aggiungi("tb14", { nome: NOME + ": Rima Sosa e la ruota nuova", fai: async function () {
    var P = await X.apri(5), A = P.__tabellone, S;
    // Rima Sosa
    A.vai(7); await W.dorme(300);
    var tx = await X.cartaTx(P);
    if (!/parlare in rima/.test(tx) || !/bevi 1 shottino/.test(tx)) no("Rima Sosa: la regola non è chiara («" + tx.slice(0, 200) + "»)");
    if (/gioco delle rime/.test(tx)) no("Rima Sosa: c'è ancora il gioco delle rime");
    S = X.S(P); var rs = S.players[0], rp = function () { return S.players[0].pen.filter(function (x) { return x.k === "rima"; })[0]; }, r0 = rs.shot, rf = rp() && rp().fino;
    if (!rp()) no("Rima Sosa: manca il segno 🎤");
    A.fai({ t: "penErr", id: rs.id, k: "rima" }); if (S.players[0].shot - r0 !== 1 || rp().fino !== rf + 1) no("Rima Sosa: un errore vale 1 e allunga di un turno");
    P.document.querySelector(".tabellone-avanti").click(); await W.dorme(300);
    for (var rq = 1; rq < 10; rq++) { if (!rp()) no("Rima Sosa: il segno sparisce prima del giro"); A.vai("retegui"); await W.dorme(150); A.fai({ t: "avanti" }); await W.dorme(150); }
    if (S.turno !== 0 || rp()) no("Rima Sosa: il segno non sparisce quando tocca di nuovo a lui (turno " + S.turno + ")");
    // la ruota: dove si ferma la lancetta
    function sotto(cv) {
      var m = /rotate\(([-\d.]+)deg\)/.exec(cv.style.transform), ang = m ? +m[1] : 0, K = +cv.getAttribute("data-spicchi"), N = cv.getAttribute("data-voci").split(",").length;
      var a = ((-ang % 360) + 360) % 360, sp = Math.floor(a / (360 / K)), fra = a / (360 / K) - sp;
      return { voce: cv.getAttribute("data-voci").split(",")[sp % N], fra: fra, K: K, N: N };
    }
    var giri = 0, viste = {}, bordo = 0;
    for (var g = 0; g < 6; g++) {
      A.fai({ t: "ruota", tipo: g % 2 ? "shot" : "nomi" }); await W.dorme(150);
      var cv = P.document.querySelector(".tabellone-velo canvas.rg-disco");
      if (!cv) no("la ruota nuova non c'è");
      var voci = cv.getAttribute("data-voci").split(","), K = +cv.getAttribute("data-spicchi");
      if (K % voci.length || K < voci.length * 2) no("la ruota non ripete gli spicchi (" + K + " per " + voci.length + ")");
      var r = X.S(P).ruota, atteso = r.tipo === "shot" ? String(r.v + 2) : voci[r.v];
      if (!await W.aspetta(function () { return P.document.querySelector(".tabellone-velo .rg-tutto.vinto"); }, 9000)) no("la ruota non si ferma");
      var s = sotto(cv);
      if (s.voce !== atteso) no("la lancetta è su «" + s.voce + "» ma l'esito è «" + atteso + "»");
      if (s.fra < .05 || s.fra > .95) no("si ferma proprio sulla riga (" + s.fra.toFixed(3) + ")");
      if (s.fra < .25 || s.fra > .75) bordo++;
      await W.aspetta(function () { return P.document.querySelector(".tabellone-velo .tabellone-grande").textContent; }, 2000);
      var esito = P.document.querySelector(".tabellone-velo .tabellone-grande").textContent;
      if (esito.indexOf(r.tipo === "shot" ? atteso + " shott" : atteso) < 0) no("l'esito scritto («" + esito + "») non è «" + atteso + "»");
      viste[atteso] = 1; giri++;
      A.fai({ t: "ruotaChiudi" }); await W.dorme(150);
    }
    // la casella della Ruota: prima gli shottini, poi i nomi, e lo shottino giusto a chi esce
    S = X.S(P); S.turno = 0; A.vai(5); await W.dorme(300);
    if (/Ruota della fortuna/i.test(await X.cartaTx(P))) no("la casella si chiama ancora col nome del programma TV");
    W.clicca(P, /ruota degli shottini/, ".tabellone-carta button");
    var nb = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".tabellone-carta button"), function (x) { return /ruota dei nomi/.test(x.textContent); }); }, 9000);
    if (!nb) no("dopo la ruota degli shottini non si gira quella dei nomi"); nb.click();
    var sg = await W.aspetta(function () { return X.S(P).cas.d.esito && P.document.querySelector(".tabellone-carta .tabellone-dopo-ruota"); }, 9000);
    if (!sg) no("la ruota dei nomi non si ferma");
    var c = X.S(P).cas, cvs = P.document.querySelectorAll(".tabellone-carta canvas.rg-disco");
    if (sotto(cvs[cvs.length - 1]).voce !== X.S(P).players.filter(function (p) { return p.id === c.d.gn.voci[c.d.gn.v]; })[0].nome.slice(0, 1) && sotto(cvs[cvs.length - 1]).voce !== X.S(P).players.filter(function (p) { return p.id === c.d.gn.voci[c.d.gn.v]; })[0].nome) no("sulla casella la lancetta non è su chi beve");
    errori();
    return "Rima Sosa: un errore vale 1 e un turno in più, poi il segno sparisce quando tocca a lui · " + giri + " giri: lancetta sempre sull'esito, " + bordo + " fermate vicino al bordo dello spicchio · ruota della casella ok";
  } });

  // tb16 (14 dic 2026, il proprietario dal telefono): sul telefono piccolo nessuna casella fa scorrere (la ruota intera, coi tasti e
  // l'esito), i nomi sulla casella segnano lo shottino con un tocco (e lo tolgono), «Si rifiuta: beve 3» solo dove serve
  X.fuori = function (P) {
    var c = X.carta(P); if (!c) return "nessuna carta";
    var corpo = c.querySelector(".tabellone-c-corpo"), rc = c.getBoundingClientRect(), sc = corpo.scrollHeight - corpo.clientHeight;
    var fuori = [].filter.call(c.querySelectorAll("button,.rg-tutto"), function (x) { var r = x.getBoundingClientRect(); return x.offsetParent && !x.closest(".tabellone-regola-v") && (r.bottom > rc.bottom + 1 || r.right > rc.right + 1); });
    return sc > 2 || fuori.length ? "scorre di " + sc + " punti, fuori: " + fuori.map(function (x) { return (x.textContent || x.tagName).trim().slice(0, 24); }).join(" | ") : "";
  };
  X.telefono = async function (n, w, h) {
    var P = await X.apri(n, false), fr = document.getElementById("tel-Paky");
    fr.style.width = w + "px"; fr.style.height = h + "px"; fr.style.transform = "none"; await W.dorme(500);
    return P;
  };
  X.casella = async function (P, n) {
    var A = P.__tabellone;
    for (var i = 0; i < 20 && X.S(P).fase !== "tira"; i++) { A.fai({ t: "avanti" }); await W.dorme(250); }
    X.S(P).turno = 0; A.vai(n); await W.dorme(450);
    return X.S(P).cas && X.S(P).cas.k;
  };
  X.ruotaIntera = async function (P, dove) {
    var A = P.__tabellone, ko = [];
    await X.casella(P, 5);
    var f = X.fuori(P); if (f) ko.push(dove + " ruota aperta: " + f);
    if (!/Gerry Scotti/.test(X.carta(P).textContent)) ko.push(dove + " manca la regola della ruota (anche nascosta)");
    var tx = X.carta(P).querySelector(".tabellone-c-testo"); if (tx && tx.offsetParent) ko.push(dove + " con la ruota la descrizione si vede ancora");
    X.tasto(P, /Gira la ruota degli shottini/).click();
    if (!await W.aspetta(function () { return X.tasto(P, /Gira la ruota dei nomi/); }, 9000)) ko.push(dove + " la ruota degli shottini non arriva al tasto dei nomi");
    await W.dorme(200); f = X.fuori(P); if (f) ko.push(dove + " ruota degli shottini: " + f);
    var cv = X.carta(P).querySelector("canvas"), lato = cv ? cv.getBoundingClientRect().width : 0;
    if (lato < 160) ko.push(dove + " ruota troppo piccola (" + Math.round(lato) + ")");
    var prima = X.S(P).players.reduce(function (a, p) { return a + p.shot; }, 0);
    X.tasto(P, /Gira la ruota dei nomi/).click();
    if (!await W.aspetta(function () { return X.S(P).cas && X.S(P).cas.d.esito; }, 9000)) ko.push(dove + " la ruota dei nomi non segna da sola chi beve");
    await W.dorme(200); f = X.fuori(P); if (f) ko.push(dove + " ruota dei nomi: " + f);
    await W.dorme(250);
    if (X.S(P).players.reduce(function (a, p) { return a + p.shot; }, 0) <= prima) ko.push(dove + " «Segna» non segna");
    return { ko: ko, lato: Math.round(lato) };
  };
  COPIONE.aggiungi("tb16", { nome: NOME + ": sul telefono niente scorrimento, il conto con un tocco, chi si rifiuta", fai: async function () {
    var P = await X.telefono(8, 360, 640), A = P.__tabellone, ko = [];
    function sh(nm) { var p = X.S(P).players.filter(function (q) { return q.nome === nm; })[0]; return p.shot; }
    function nb(nm) { return [].find.call(P.document.querySelectorAll(".tabellone-carta .tabellone-nb"), function (x) { return x.textContent.indexOf(nm) >= 0; }); }
    // la ruota intera a 360x640 con 8 giocatori
    var r1 = await X.ruotaIntera(P, "360x640, 8:"); ko = ko.concat(r1.ko);
    // tutte le caselle: niente scorrimento
    var tutte = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 23, 24, 27, 29, 30, 32, 38, 39, 41, 42, 48, 51, 60, 62, 68], k;
    for (var i = 0; i < tutte.length; i++) { k = await X.casella(P, tutte[i]); var f = X.fuori(P); if (f) ko.push("casella " + tutte[i] + " (" + k + "): " + f); }
    // 📖 la regola si apre e si chiude
    await X.casella(P, 3); var rb = X.tasto(P, /Leggi la regola/); if (!rb) ko.push("manca «📖 Leggi la regola» sul telefono"); else { rb.click(); await W.dorme(150); var v = P.document.querySelector(".tabellone-regola-v"); if (!v || !/Kekko/.test(v.textContent)) ko.push("📖 non mostra la regola intera"); else { v.click(); await W.dorme(150); if (P.document.querySelector(".tabellone-regola-v")) ko.push("📖 la regola non si chiude col tocco"); } }
    // la Talpa: chi fa la sfida non c'è, un tocco +1, di nuovo −1
    await X.casella(P, 11);
    if (nb("Paky")) ko.push("Talpa: c'è anche chi fa la sfida tra chi beve");
    if (P.document.querySelector(".tabellone-carta .tabellone-tes")) ko.push("Talpa: c'è ancora la striscia «Chi beve?» doppia");
    var g0 = sh("Giulia"); nb("Giulia").click(); await W.dorme(200);
    if (sh("Giulia") !== g0 + 1 || !nb("Giulia").classList.contains("scelto")) ko.push("Talpa: il tocco non segna lo shottino a Giulia");
    nb("Giulia").click(); await W.dorme(200); if (sh("Giulia") !== g0) ko.push("Talpa: il secondo tocco non toglie lo shottino");
    // Mi Guardi: due nomi, uno a testa
    await X.casella(P, 16); var a0 = sh("Luca"), b0 = sh("Marco");
    nb("Luca").click(); await W.dorme(200); nb("Marco").click(); await W.dorme(200);
    if (sh("Luca") !== a0 + 1 || sh("Marco") !== b0 + 1) ko.push("Mi Guardi: Luca e Marco non bevono uno a testa");
    // I Fantastici 4: più tocchi, il − toglie
    await X.casella(P, 60); var s0 = sh("Sara");
    nb("Sara").click(); await W.dorme(200); nb("Sara").click(); await W.dorme(200);
    if (sh("Sara") !== s0 + 2) ko.push("Fantastici 4: due tocchi non fanno 2 (" + (sh("Sara") - s0) + ")");
    var meno = nb("Sara").querySelector(".tabellone-nb-meno"); if (!meno) ko.push("Fantastici 4: manca il − sul nome"); else { meno.click(); await W.dorme(200); if (sh("Sara") !== s0 + 1) ko.push("Fantastici 4: il − non toglie"); }
    // Non ho le prove: si rifiuta, beve 3
    await X.casella(P, 20); var p0 = sh("Paky"), rf = X.tasto(P, /Si rifiuta: beve 3/);
    if (!rf) ko.push("Non ho le prove: manca «Si rifiuta: beve 3»"); else { rf.click(); await W.dorme(200); if (sh("Paky") !== p0 + 3) ko.push("Non ho le prove: chi si rifiuta non beve 3"); if (X.tasto(P, /Si rifiuta/)) ko.push("Non ho le prove: il tasto resta dopo"); }
    // Bim-Bum-Bamba e Mezzo stack sì; To promett, Paianty, IL GOAT no (hanno già la loro misura)
    for (var q of [[15, true], [32, true], [8, false], [12, false], [30, false], [16, false]]) { await X.casella(P, q[0]); if (!!X.tasto(P, /Si rifiuta/) !== q[1]) ko.push("casella " + q[0] + ": «Si rifiuta» " + (q[1] ? "manca" : "non ci deve essere")); }
    // e a 412x915, sempre in 8
    var fr = document.getElementById("tel-Paky"); fr.style.width = "412px"; fr.style.height = "915px"; await W.dorme(500);
    var r2 = await X.ruotaIntera(P, "412x915, 8:"); ko = ko.concat(r2.ko);
    for (var j = 0; j < 5; j++) { var cz = [3, 27, 14, 15, 60][j]; k = await X.casella(P, cz); f = X.fuori(P); if (f) ko.push("412x915 casella " + cz + ": " + f); }
    if (ko.length) no(ko.join(" · "));
    return "360x640 con 8: ruota intera (" + r1.lato + " punti; a 412x915: " + r2.lato + "), " + (tutte.length + 1) + " caselle senza scorrere · Talpa, Mi Guardi, Fantastici col tocco · si rifiuta solo dove serve";
  } });
  COPIONE.aggiungi("tb17", { nome: NOME + ": la ruota intera sul telefono grande e in 2", fai: async function () {
    var ko = [], out = [];
    var P = await X.telefono(2, 360, 640), fr = document.getElementById("tel-Paky");
    for (var m of [[360, 640], [412, 915]]) {
      fr.style.width = m[0] + "px"; fr.style.height = m[1] + "px"; await W.dorme(500);
      var r = await X.ruotaIntera(P, m[0] + "x" + m[1] + ", 2:"); ko = ko.concat(r.ko); out.push(m[0] + "x" + m[1] + " in 2: " + r.lato);
      for (var n of [3, 27, 14, 11, 20]) { var k = await X.casella(P, n); var f = X.fuori(P); if (f) ko.push(m[0] + "x" + m[1] + " casella " + n + ": " + f); }
    }
    if (ko.length) no(ko.join(" · "));
    return "ruota intera: " + out.join(", ");
  } });

  // tb18 (14 dic 2026): il tasto «indietro» del telefono chiude la regola, la ruota grande, il menu del nome e i telefoni, non la partita;
  // le ruote grandi del lato (🎡 🥃) stanno intere sul telefono
  COPIONE.aggiungi("tb18", { nome: NOME + ": indietro chiude regola e pannelli, ruote del lato sul telefono", fai: async function () {
    var P = await X.telefono(8, 360, 640), A = P.__tabellone, ko = [], C = P.SGCuore;
    async function indietro(cosa) {
      var a = C.indietro.azione(); if (!a) { ko.push(cosa + ": «indietro» non fa niente"); return; }
      var conf = P.document.querySelectorAll(".conferma-sfondo").length; a(); await W.dorme(300);
      if (P.document.querySelectorAll(".conferma-sfondo").length > conf) { ko.push(cosa + ": «indietro» chiede di uscire dalla partita"); var no2 = [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (x) { return /Annulla|Resta|No/.test(x.textContent); }); if (no2) no2.click(); await W.dorme(200); }
    }
    // la regola
    await X.casella(P, 3); X.tasto(P, /Leggi la regola/).click(); await W.dorme(200);
    if (!P.document.querySelector(".tabellone-regola-v")) ko.push("📖 non si apre");
    await indietro("la regola aperta");
    if (P.document.querySelector(".tabellone-regola-v")) ko.push("la regola resta aperta dopo «indietro»");
    if (!X.carta(P)) ko.push("«indietro» ha chiuso anche la casella");
    // le ruote grandi del lato, a due misure
    for (var m of [[360, 640], [412, 915]]) {
      var fr = document.getElementById("tel-Paky"); fr.style.width = m[0] + "px"; fr.style.height = m[1] + "px"; await W.dorme(400);
      for (var tipo of ["nomi", "shot"]) {
        A.fai({ t: "ruota", tipo: tipo }); await W.dorme(200);
        if (!await W.aspetta(function () { var e = P.document.querySelector(".tabellone-velo .tabellone-grande"); return e && e.textContent.trim(); }, 9000)) ko.push(m.join("x") + " ruota " + tipo + ": non arriva all'esito");
        var v = P.document.querySelector(".tabellone-velo"), rv = v.getBoundingClientRect();
        var fuori = [].filter.call(v.querySelectorAll("button,.rg-tutto,h2,.tabellone-grande"), function (x) { var r = x.getBoundingClientRect(); return r.top < rv.top - 1 || r.bottom > rv.bottom + 1 || r.left < rv.left - 1 || r.right > rv.right + 1 || r.bottom > P.innerHeight + 1; });
        if (fuori.length) ko.push(m.join("x") + " ruota " + tipo + ": si taglia (" + fuori.map(function (x) { return (x.textContent || x.className).trim().slice(0, 20); }).join(" | ") + ")");
        var lato = v.querySelector(".rg-tutto").getBoundingClientRect().width; if (lato < 220) ko.push(m.join("x") + " ruota " + tipo + " piccola (" + Math.round(lato) + ")");
        await indietro("la ruota " + tipo);
        if (P.document.querySelector(".tabellone-velo.su")) ko.push(m.join("x") + " ruota " + tipo + ": resta aperta dopo «indietro»");
      }
    }
    // il menu del nome (chiudo la casella prima: il lato si vede)
    fr.style.width = "360px"; fr.style.height = "640px"; await W.dorme(400);   // (il telefono piccolo: menu e telefoni interi)
    for (var i = 0; i < 20 && X.S(P).fase !== "tira"; i++) { A.fai({ t: "avanti" }); await W.dorme(250); }
    var riga = P.document.querySelector(".tabellone-lista .tabellone-riga"); if (riga) { riga.click(); await W.dorme(250); }
    if (!P.document.querySelector(".tabellone-menu.su")) ko.push("il menu del nome non si apre");
    else { if (!P.document.querySelector(".tabellone-menu-x")) ko.push("il menu del nome non ha il ✕"); await indietro("il menu del nome"); if (P.document.querySelector(".tabellone-menu.su")) ko.push("il menu del nome resta aperto dopo «indietro»"); }
    // i telefoni
    A.telefoni(); if (!await W.aspetta(function () { return P.document.querySelector(".tabellone-telbox.su"); }, 8000)) ko.push("il riquadro dei telefoni non si apre");
    else { await W.dorme(300); await indietro("i telefoni"); if (P.document.querySelector(".tabellone-telbox.su")) ko.push("i telefoni restano aperti dopo «indietro»"); }
    // e senza niente aperto: la solita uscita con la conferma
    var a = C.indietro.azione(); if (!a) ko.push("senza pannelli «indietro» non fa niente"); else { a(); await W.dorme(300); var cf = P.document.querySelector(".conferma-sfondo"); if (!cf || !/Uscire/.test(cf.textContent)) ko.push("senza pannelli «indietro» non chiede di uscire"); else { var nn = [].find.call(cf.querySelectorAll("button"), function (x) { return /Annulla|Resta|No/.test(x.textContent); }); if (nn) nn.click(); } }
    if (ko.length) no(ko.join(" · "));
    return "indietro chiude 📖, le ruote del lato, il menu del nome e i telefoni; senza pannelli chiede di uscire · ruote del lato intere a 360x640 e 412x915";
  } });

  // ===== 28 dic 2026: l'anello coi numeri del proprietario, le quattro sfide nuove, la TV senza tasti e UN telefono che comanda =====
  X.remoto = function (w) {   // gli attrezzi per usare il telecomando
    var R = { w: w, q: function (s) { return w.document.querySelector(s); }, tasti: function () { return [].filter.call(w.document.querySelectorAll(".tabellone-t-b, .tabellone-t-dado, .tabellone-t-pic, .tabellone-t-nome"), function (b) { return !b.disabled && b.offsetParent; }); } };
    R.trova = function (re) { return R.tasti().filter(function (b) { return re.test(b.textContent); })[0]; };
    R.tocca = async function (re, ms) { var b = await W.aspetta(function () { return R.trova(re); }, ms || 6000); if (!b) no("sul telecomando manca «" + re.source + "» («" + T(w).slice(0, 220) + "»)"); b.click(); await W.dorme(250); };
    R.scheda = async function (i) { w.document.querySelectorAll(".tabellone-t-tab button")[i].click(); await W.dorme(150); };
    R.fuori = function (cosa) { var c = R.q(".tabellone-t-corpo"), d = w.document.scrollingElement, o = Math.max(d.scrollHeight - w.innerHeight, c ? c.scrollHeight - c.clientHeight : 0); return o > 2 ? cosa + " +" + o : null; };
    return R;
  };
  X.collega = async function (n, misura, tv) {   // la TV (1366x768) con n giocatori, il QR da solo, Giulia prende il telecomando
    var P = await X.apri(n, false, false, { nuova: true, qr: true }), fr = document.getElementById("tel-Paky"); fr.style.width = (tv || [1366, 768])[0] + "px"; fr.style.height = (tv || [1366, 768])[1] + "px"; fr.style.transform = "scale(.5)";
    P.SG.computer = function () { return true; }; P.__tabellone.telefoni(); await W.dorme(300);
    var cod = P.__tabellone.tel().codice, G = await W.apriTel("Giulia", { x: 720, hash: "gioco=tabellone&tv=" + cod });
    var fg = document.getElementById("tel-Giulia"); fg.style.width = (misura || [360, 640])[0] + "px"; fg.style.height = (misura || [360, 640])[1] + "px";
    var R = X.remoto(G); await R.tocca(/^Prendi il telecomando/, 15000);
    if (!await W.aspetta(function () { return P.document.querySelector(".tabellone-scena.solo-tv") && R.q(".tabellone-t-tab"); }, 8000)) no("il telecomando non si prende («" + T(G).slice(0, 140) + "»)");
    return { P: P, G: G, R: R, cod: cod };
  };
  // sulla TV non si deve vedere nessun tasto (tranne quelli di riserva, nascosti finché il mouse non si muove)
  X.tastiTv = function (P) { return [].filter.call(P.document.querySelectorAll(".tabellone-scena button"), function (b) { return b.offsetParent && P.getComputedStyle(b).visibility !== "hidden" && P.getComputedStyle(b).pointerEvents !== "none" && !b.closest(".tabellone-carta:not(.su)"); }).map(function (b) { return b.textContent.trim().slice(0, 24); }); };

  COPIONE.aggiungi("tb19", { nome: NOME + ": il polpo a quattro tentacoli, con uno e con due giri del corpo", fai: async function () {
    var P = await X.apri(10, true, false, { nuova: true, mappa: "polpo" }), A = P.__tabellone, S = X.S(P), ko = [], note = [];
    A.fai({ t: "zoom" }); await W.dorme(700); S.piu = 0;   // (si misura il tabellone largo; la strada più lunga è in tb36)
    var tav = P.document.querySelector(".tabellone-tavola").getBoundingClientRect(), C = [];
    [].forEach.call(P.document.querySelectorAll(".tabellone-u"), function (e) { var r = e.getBoundingClientRect(), n = P.document.querySelector(".tabellone-nm[data-n='" + e.getAttribute("data-n") + "']"); C.push([r.left + r.width / 2, r.top + r.height / 2, r.width / 2, n.textContent]); if (r.left < tav.left || r.right > tav.right || r.top < tav.top || r.bottom > tav.bottom) ko.push("fuori: " + n.textContent); var rn = n.getBoundingClientRect(); if (rn.width > r.width * 1.32 || rn.left < tav.left || rn.right > tav.right || rn.bottom > tav.bottom) ko.push("nome troppo lungo: " + n.textContent + " " + [rn.width, r.width, rn.left - tav.left, tav.right - rn.right, tav.width].map(Math.round)); });
    if (C.length !== 61) ko.push("caselle disegnate " + C.length);
    C.forEach(function (a, x) { C.forEach(function (b, y) { if (y > x && Math.hypot(a[0] - b[0], a[1] - b[1]) < a[2] + b[2] - 1) ko.push("si toccano " + a[3] + " e " + b[3]); }); });
    // (31 dic 2026) il polpo di Gemini, le frecce grandi (due per tentacolo) e accese solo le due di chi tira
    var im = P.document.querySelector(".tabellone-tavola .tabellone-img"), pt = [].slice.call(P.document.querySelectorAll(".tabellone-porta")), mie = pt.filter(function (x) { return x.classList.contains("mia"); });
    if (!im || !im.naturalWidth) ko.push("manca l'immagine del polpo"); if (pt.length !== 8) ko.push("frecce grandi " + pt.length);
    if (mie.length !== 2 || mie.some(function (x) { return +x.getAttribute("data-b") !== S.players[S.turno].via; })) ko.push("frecce accese sbagliate " + mie.length);
    pt.forEach(function (x) { var r = x.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; if (C.some(function (c) { return Math.hypot(c[0] - cx, c[1] - cy) < c[2]; })) ko.push("una freccia grande sta sopra una casella"); });
    var quanti = [0, 0, 0, 0]; S.players.forEach(function (p) { quanti[p.via]++; }); if (quanti.slice().sort().join() !== "2,2,3,3") ko.push("divisi male " + quanti);
    [1, 2].forEach(function (giri) {
      S.giri = giri; var N = giri === 1 ? 37 : 57, prime = {};
      for (var b = 0; b < 4; b++) {
        var c = {}, g = S.players.findIndex(function (p) { return p.via === b; });
        for (var q = 1; q < N; q++) { S.turno = g; S.fase = "tira"; S.cas = null; S.players.forEach(function (x) { x.pos = 0; x.pen = []; }); A.vai(q); c[S.cas.k] = (c[S.cas.k] || 0) + 1; if (q <= 4) prime[S.cas.k] = 1; if (S.cas.fin) ko.push("arrivo alla " + q); }
        var K = Object.keys(c);
        if (K.length !== 30 || c.somma || K.some(function (k) { return c[k] > (k === "rima" ? 2 * giri : 3); })) ko.push(giri + " giri, tentacolo " + b + ": conti sbagliati " + JSON.stringify(c));
      }
      if (giri === 1 && Object.keys(prime).length !== 16) ko.push("le prime quattro non sono diverse: " + Object.keys(prime).length);
      var z = S.players[0]; S.turno = 0; S.fase = "casella"; z.pos = N - 1; S.players.forEach(function (x, k) { if (k) x.pos = 0; }); S.cas = null; S.fase = "tira"; A.vai(N);
      if (!S.cas.fin || S.cas.k !== "bollito") ko.push(giri + " giri: al centro non c'è l'arrivo");
      note.push(giri + " giro/i: " + (N - 1) + " sfide a testa");
    });
    A.fai({ t: "avanti" }); await W.dorme(300); if (S.fase !== "fine") ko.push("il centro non fa vincere");
    errori(); if (ko.length) no(ko.slice(0, 12).join(" · "));
    return note.join(", ") + " · 61 caselle, nomi che ci stanno, nessuna si tocca, in 10 divisi 3-3-2-2, al centro si vince";
  } });

  COPIONE.aggiungi("tb20", { nome: NOME + ": Nomignolo, Carta più bassa, Tentacolo, Baka e Daltony", fai: async function () {
    var P = await X.apri(5, true, false, { nuova: true }), A = P.__tabellone, S = X.S(P), ko = [];
    function shot() { return S.players.map(function (p) { return p.shot; }); }
    function pen(i, k) { return S.players[i].pen.filter(function (x) { return x.k === k; })[0]; }
    async function giro() { while (S.fase !== "tira") { A.fai({ t: "avanti" }); await W.dorme(120); } }
    // carta più bassa: niente shottini prima che siano girate tutte; a pari bevono tutte e due
    A.vai("cartabassa"); await W.dorme(200); X.tasto(P, /Le pesca il computer/).click(); await W.dorme(100);
    var c = S.cas.d.cb.c, ids = Object.keys(c); if (ids.length !== 5 || Object.keys(ids.reduce(function (a, i) { a[c[i]] = 1; return a; }, {})).length !== 5) ko.push("carte sbagliate " + JSON.stringify(c));
    c.g0 = "B7"; c.g1 = "C2"; c.g2 = "D9"; c.g3 = "S2"; c.g4 = "S10"; var s0 = shot().join();
    await W.dorme(900); if (shot().join() !== s0) ko.push("gli shottini si segnano prima della fine"); A.fai({ t: "avanti" }); if (S.fase !== "casella") ko.push("«Avanti» funziona mentre si girano le carte");
    if (!await W.aspetta(function () { return S.cas.d.cb.fine; }, 12000)) no("le carte non finiscono di girarsi");
    if (shot().join() !== "0,1,0,1,0") ko.push("carta bassa a pari: " + shot().join());
    if (P.document.querySelectorAll(".tabellone-nap.bassa").length !== 2) ko.push("non si accendono le due carte più basse");
    await W.dorme(200); if ([].some.call(P.document.querySelectorAll(".tabellone-nap img"), function (i) { return !i.naturalWidth; })) ko.push("manca il disegno di una carta");
    await giro();
    // nomignolo: a Giulia lo dà un altro
    A.vai("nomignolo"); await W.dorme(200); if (!pen(1, "nomignolo")) ko.push("manca il segno del nomignolo"); X.tasto(P, /Gira la ruota/).click();
    if (!await W.aspetta(function () { return S.cas.d.fermo; }, 15000)) no("la ruota del nomignolo non si ferma");
    if (S.cas.d.nr.voci.indexOf("g1") >= 0) ko.push("può darselo da sola");
    await W.dorme(200); if (!/sceglie il nomignolo per Giulia/.test(await X.cartaTx(P))) ko.push("manca «… sceglie il nomignolo per Giulia»");
    A.fai({ t: "nomignolo", testo: "  <b>La Boss</b> " }); await W.dorme(200); if (P.document.querySelector(".tabellone-carta b b, .tabellone-segni b")) ko.push("il nomignolo entra come codice");
    A.fai({ t: "nomignolo", testo: "La Boss" }); await W.dorme(200); if (!/La Boss/.test(P.document.querySelector(".tabellone-lista").textContent)) ko.push("il nomignolo non si legge accanto al nome");
    var a0 = S.players[3].shot; A.fai({ t: "sbagliaNome", id: "g1", chi: "g3" }); if (S.players[3].shot !== a0 + 1) ko.push("chi sbaglia nomignolo non beve"); A.fai({ t: "sbagliaNome", id: "g1", chi: "g1" }); await giro();
    // tentacolo: il segno solo a ruota ferma, a tutti e due
    A.vai("tentacolo"); await W.dorme(200); X.tasto(P, /Gira la ruota/).click(); await W.dorme(1500); if (pen(2, "tentacolo")) ko.push("il tentacolo si svela prima che la ruota si fermi");
    if (!await W.aspetta(function () { return pen(2, "tentacolo"); }, 15000)) no("il tentacolo non arriva"); await W.dorme(200);
    var n8 = [].filter.call(P.document.querySelectorAll(".tabellone-lista .tabellone-riga"), function (r) { return /🐙/.test(r.textContent); }).length; if (n8 !== 2) ko.push("🐙 su " + n8 + " nomi invece di 2");
    var con = pen(2, "tentacolo").con, b0 = S.players[+con.slice(1)].shot; A.fai({ t: "lascia", id: "g2", chi: con }); if (S.players[+con.slice(1)].shot !== b0 + 1) ko.push("chi si stacca non beve"); await giro();
    // baka: sbaglia, beve 1, non si allunga
    A.vai("baka"); await W.dorme(200); var f = pen(3, "baka").fino, d0 = S.players[3].shot; A.fai({ t: "penErr", id: "g3", k: "baka", n: 2 }); if (S.players[3].shot !== d0 + 1 || pen(3, "baka").fino !== f + 1) ko.push("baka sbagliato");
    await giro(); for (var k = 0; k < 10; k++) { A.vai("casa"); await W.dorme(100); await giro(); }
    if (!pen(1, "nomignolo")) ko.push("il nomignolo non dura tutta la partita"); if (pen(3, "baka")) ko.push("il baka non finisce dopo due giri " + JSON.stringify([pen(3, "baka"), S.players.map(function (x) { return x.nt; }), S.turno]));
    // daltony: sei parole, l'inchiostro è sempre un altro colore, un errore = 1, due tocchi in fila non saltano
    for (var z = 0; z < 12; z++) {
      A.vai("daltony"); A.fai({ t: "daltony" }); await W.dorme(60); var D = S.cas.d.dal, io = S.players[S.turno], e0 = io.shot;
      if (D.length !== 6 || D.some(function (x) { return x[0] === x[1]; }) || D.some(function (x, i) { return i && (x[1] === D[i - 1][1] || x[0] === D[i - 1][0]); })) ko.push("daltony: parole sbagliate " + JSON.stringify(D));
      if (z === 0) { var dn = P.document.querySelector(".tabellone-daltony"); if (!dn || dn.scrollWidth > dn.parentNode.clientWidth + 2) ko.push("daltony: la parola non ci sta"); if (/giallo|rosso|verde|blu|bianco/.test(await X.cartaTx(P).then(function (x) { return x.replace(/A ogni errore.*/, "").replace(/^.*?bevi\./, ""); }))) ko.push("daltony: la risposta si legge sullo schermo"); }
      A.fai({ t: "daltonyVa", i: 0 }); A.fai({ t: "daltonyVa", i: 0 }); for (var y = 1; y < 6; y++) A.fai({ t: "daltonyVa", i: y, ok: true });
      if (S.cas.d.i !== 6 || io.shot !== e0 + 1) ko.push("daltony: conti sbagliati (" + S.cas.d.i + ", +" + (io.shot - e0) + ")"); await giro();
    }
    // chi era a braccetto se ne va: il segno sparisce
    A.fai({ t: "togli", id: con }); if (pen(2, "tentacolo") && S.players.length === 4 && S.players[2].id === "g2") ko.push("il tentacolo resta senza compagno");
    errori(); if (ko.length) no(ko.join(" · "));
    return "carte a pari bevono in due e solo alla fine, nomignolo per tutta la partita, daltony sei parole, tentacolo a due e senza spoiler, baka 1";
  } });

  COPIONE.aggiungi("tb28", { nome: NOME + ": la TV senza tasti, il telefono comanda, si spegne, ne prende un altro il posto", fai: async function () {
    var Z = await X.collega(10), P = Z.P, G = Z.G, R = Z.R, S = X.S(P), A = P.__tabellone, ko = [], tv = function (dove) { var t = X.tastiTv(P); if (t.length) ko.push(dove + ": sulla TV si vedono i tasti " + t.slice(0, 4).join(", ")); }, sc = function (dove) { var f = R.fuori(dove); if (f) ko.push("il telefono scorre: " + f); };
    if (P.document.querySelector(".tabellone-telbox.su")) ko.push("il QR grande resta aperto"); tv("il tabellone"); sc("il dado");
    // il conto: più e meno, due tocchi in fila valgono due
    await R.scheda(1); sc("Shottini"); var pm = G.document.querySelectorAll(".tabellone-t-conto:nth-child(4) .tabellone-t-pm"); pm[1].click(); pm[1].click(); pm[1].click(); pm[0].click();
    if (!await W.aspetta(function () { return S.players[3].shot === 2 && G.document.querySelectorAll(".tabellone-t-tot")[3].textContent === "2"; }, 6000)) ko.push("il conto dal telefono: " + S.players[3].shot);
    await R.scheda(2); sc("Altro"); await R.scheda(0);
    // il dado
    var chi = S.players[S.turno]; await R.tocca(/Tira il dado/); if (!await W.aspetta(function () { return S.fase === "casella" && chi.pos > 0; }, 12000)) no("il dado del telefono non va"); await W.dorme(400); tv("la casella");
    while (S.fase !== "tira") { A.fai({ t: S.cas && S.cas.d.poi ? "vaiSfida" : "avanti" }); await W.dorme(100); if (S.fase === "cammina") await W.dorme(2500); }
    // il voto segreto, col telefono che passa; sulla TV non si legge mai chi è stato votato
    A.vai("voto"); await W.dorme(500); tv("il voto");
    for (var i = 0; i < 10; i++) { await R.tocca(/^Sono .*voto/); sc("il voto"); var b = [].filter.call(G.document.querySelectorAll(".tabellone-t-nome"), function (x) { return /Marco/.test(x.textContent); })[0]; if (!b) no("non si vota dal telecomando («" + T(G).slice(0, 160) + "»)"); b.click(); var q = i + 1; if (!await W.aspetta(function () { return Object.keys(S.cas.d.voti || {}).length === q; }, 6000)) no("il voto " + q + " non arriva"); await W.dorme(150); }
    var pv = S.players.map(function (p) { return p.shot; });   // (il dado di prima può aver già fatto bere qualcuno: si conta solo quello che aggiunge il voto)
    await R.tocca(/Svela i voti/); if (!await W.aspetta(function () { return S.cas.d.svf; }, 40000)) no("i voti non finiscono di uscire"); var dv = S.players.map(function (p, i) { return p.shot - pv[i]; }).join(""); if (dv !== "0001000000") ko.push("il voto ha segnato " + dv); console.log("tb28 voto: Marco da " + pv[3] + " a " + S.players[3].shot); tv("i voti svelati"); await R.tocca(/^Avanti/);
    // il nomignolo scritto dal telefono
    A.vai("nomignolo"); await W.dorme(300); await R.tocca(/Gira la ruota/); await R.tocca(/scrivi il nomignolo/, 15000); G.document.querySelector(".tabellone-t-foglio .tabellone-campo").value = "Il Vichingo"; await R.tocca(/Fatto/);
    if (!await W.aspetta(function () { return S.cas.d.nomignolo === "Il Vichingo"; }, 5000)) ko.push("il nomignolo dal telefono non arriva"); tv("il nomignolo"); await R.tocca(/^Avanti/);
    // un segno: chi non l'ha chiamato così
    await R.scheda(1); [].find.call(G.document.querySelectorAll(".tabellone-t-segni button"), function (x) { return /🏷️/.test(x.textContent); }).click(); await W.dorme(150); await R.tocca(/Chi non l'ha chiamato/); var z0 = S.players[6].shot; await R.tocca(new RegExp(S.players[6].nome)); if (!await W.aspetta(function () { return S.players[6].shot === z0 + 1; }, 5000)) ko.push("il segno dal telefono non fa bere"); await R.scheda(0);
    // la parola di Serenata: solo tenendo premuto
    A.vai("serenata"); await W.dorme(300); await R.tocca(/ruota dei nomi/); var fr = S.cas.d.frase; await W.dorme(1200); if (G.document.body.textContent.indexOf(fr) >= 0) ko.push("la frase arriva prima che la ruota si fermi");
    if (!await W.aspetta(function () { return R.q(".tabellone-t-tieni"); }, 9000)) ko.push("la frase non arriva al telecomando"); else if (R.q(".tabellone-t-sg").offsetParent) ko.push("la frase si legge senza tenere premuto");
    if (P.document.querySelector(".tabellone-carta").textContent.indexOf(fr) >= 0) ko.push("la frase si legge sulla TV"); await R.tocca(/^Avanti/);
    // il telefono si spegne a lungo: la TV lo dice e resta pulita; si riaccende e torna da solo
    W.spegni("Giulia"); if (!await W.aspetta(function () { return S.com && !S.com.from; }, 40000)) ko.push("la TV non si accorge del telefono spento"); if (!/non si sente/.test(P.document.querySelector(".tabellone-tvp").textContent)) ko.push("la TV non lo dice"); tv("telefono spento");
    W.riaccendi("Giulia"); if (!await W.aspetta(function () { return S.com && S.com.from && R.trova(/Tira il dado/); }, 40000)) no("riacceso, il telecomando non torna da solo («" + T(G).slice(0, 140) + "»)");
    // la pagina del telefono si ricarica: torna da solo
    G = await W.ricarica("Giulia"); R = X.remoto(G); if (!await W.aspetta(function () { return R.trova(/Tira il dado/); }, 25000)) no("ricaricata la pagina il telecomando non torna («" + T(G).slice(0, 140) + "»)");
    // un secondo telefono lo prende; quello di prima lo sa
    var L = await W.apriTel("Luca", { x: 1100, hash: "gioco=tabellone&tv=" + Z.cod }), R2 = X.remoto(L); await R2.tocca(/Prendilo tu/, 15000);
    if (!await W.aspetta(function () { return R2.trova(/Tira il dado/) && /altro telefono/.test(T(G)) && !R.trova(/Tira il dado/); }, 9000)) ko.push("il secondo telefono non prende il telecomando («" + T(G).slice(0, 100) + "» / «" + T(L).slice(0, 100) + "»)");
    // il computer si ricarica: «Riprendi» e il telecomando rientra da solo
    var pos = S.players.map(function (p) { return p.pos + ":" + p.shot + ":" + p.via; }).join(); await W.dorme(700); clearInterval(W.__autoConferma); W.__autoConferma = null; W.__siFermo = true; P = await W.ricarica("Paky"); var ts = await W.aspetta(function () { return tessera(P); }, 9000); ts.click(); await X.gente(P, ["Paky"].concat(NOMI).slice(0, 10));
    var rp = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (x) { return /Riprendi/.test(x.textContent) && !x.disabled; }); }, 6000); if (!rp) no("il computer ricaricato non chiede di riprendere"); rp.click(); await W.dorme(300); if (COPIONE.aiuti && COPIONE.aiuti.riprendiSiDaSolo) COPIONE.aiuti.riprendiSiDaSolo();
    if (!await W.aspetta(function () { var s = X.S(P); return s.com && s.com.from && P.document.querySelector(".solo-tv") && R2.trova(/Tira il dado/); }, 30000)) no("dopo la ricarica del computer il telecomando non rientra («" + T(L).slice(0, 140) + "»)");
    if (X.S(P).players.map(function (p) { return p.pos + ":" + p.shot + ":" + p.via; }).join() !== pos) ko.push("dopo la ricarica pedine o shottini cambiati");
    // riserva: «Comandi qui» rimette i tasti sul computer
    P.document.querySelector(".tabellone-tvp-b").click(); await W.dorme(200); if (!P.document.querySelector(".tabellone-tira").offsetParent) ko.push("«Comandi qui» non rimette i tasti");
    errori(); if (ko.length) no(ko.join(" · "));
    return "voto: Marco da " + pv[3] + " a " + (pv[3] + 1) + ", TV senza tasti, conto, voto che passa di mano, nomignolo, frase nascosta, telefono spento e ricaricato, secondo telefono, computer ricaricato";
  } });

  // tb29 / tb30: la serata intera SOLO dal telefono (nessun tasto toccato sul computer), in 8 e in 10, fino alla classifica
  [["tb29", 8, [360, 640]], ["tb30", 10, [412, 915]]].forEach(function (z) {
    COPIONE.aggiungi(z[0], { nome: NOME + ": partita intera in " + z[1] + " solo dal telefono", fai: async function () {
      var Z = await X.collega(z[1], z[2]), P = Z.P, R = Z.R, S = X.S(P), cas = {}, kk = 0, n = 0, fermo = 0, scorre = {}, tv = {}, taglia = {}, tiri = 0;
      while (S.fase !== "fine") {
        await W.dorme(110); if (++fermo > 160) no("fermo in fase " + S.fase + (S.cas ? " su " + S.cas.k : "") + " («" + T(Z.G).slice(0, 200) + "»)");
        if (S.fase === "cammina") continue;
        if (S.fase === "tira") { var d = R.q(".tabellone-t-dado"); if (d && !d.disabled) { d.click(); tiri++; fermo = 0; } continue; }
        var c = S.cas; if (!c) continue; if (c.kk !== kk) { kk = c.kk; n = 0; cas[c.k] = (cas[c.k] || 0) + 1; await W.dorme(250); }
        var f = R.fuori(c.k); if (f) scorre[c.k] = f; var tt = X.tastiTv(P); if (tt.length) tv[c.k] = tt[0];
        var co = P.document.querySelector(".tabellone-c-corpo"); if (co && !co.querySelector(".tabellone-rg") && co.scrollHeight - co.clientHeight > 3) taglia[c.k] = co.scrollHeight - co.clientHeight;
        var l = R.tasti().filter(function (b) { return !/Avanti|Annulla|rime|Salta|Un'altra parola|▶ La sfida|Fine partita|scrivi il nomignolo|✅/.test(b.textContent); }), av = R.trova(/Avanti|▶ La sfida|Fine partita|✅/);
        if (l.length && (n < (c.k === "voto" || c.k === "democrazia" ? 3 * z[1] : 7) || !av)) { n++; l[Math.floor(Math.random() * Math.min(l.length, 6))].click(); fermo = 0; await W.dorme(120); }
        else if (av) { av.click(); fermo = 0; await W.dorme(120); }
      }
      await W.dorme(500); if (!R.trova(/Chiudi la partita/)) no("alla fine sul telefono non c'è «Chiudi la partita»"); errori();
      var ko = []; if (Object.keys(scorre).length) ko.push("il telefono scorre: " + Object.values(scorre).join(", ")); if (Object.keys(tv).length) ko.push("tasti sulla TV: " + JSON.stringify(tv)); if (Object.keys(taglia).length) ko.push("la TV taglia: " + JSON.stringify(taglia));
      if (ko.length) no(ko.join(" · "));
      return tiri + " tiri, " + Object.keys(cas).length + " sfide diverse, tutto dal telefono " + z[2].join("x");
    } });
  });
  function sfidaK(c) { return c.k; }

  // tb31 (30 dic 2026): le ruote dal telefono. Mentre girano: niente tasti e niente esito sul telefono; da ferme: l'esito giusto, la lancetta
  // sul nome uscito, e chi beve lo segna il gioco una volta sola
  COPIONE.aggiungi("tb31", { nome: NOME + ": le ruote dal telefono, senza spoiler", fai: async function () {
    var Z = await X.collega(9, [360, 640]), P = Z.P, G = Z.G, R = Z.R, S = X.S(P), A = P.__tabellone, ko = [], lati = [];
    function com() { return G.__tabelloneTel.stato().com || {}; }
    function sotto() { var cv = [].pop.call([].slice.call(P.document.querySelectorAll(".tabellone-carta.su canvas.rg-disco, .tabellone-velo.su canvas.rg-disco"))), v = cv.getAttribute("data-voci").split(","), K = +cv.getAttribute("data-spicchi"), a = +/rotate\(([-\d.]+)deg/.exec(cv.style.transform)[1]; lati.push(cv.offsetWidth); return v[Math.floor((((-a % 360) + 360) % 360) / (360 / K)) % v.length]; }
    async function gira(re, dove, atteso) {
      await R.tocca(re); if (!await W.aspetta(function () { return com().gira; }, 3000)) { ko.push(dove + ": il telefono non sa che gira"); return; }
      var t = 0; while (com().gira && t++ < 200) { if (com().es) ko.push(dove + ": esito prima della fermata"); if ((com().l || []).length) ko.push(dove + ": tasti mentre gira"); if (P.document.querySelector(".tabellone-rg.vinto")) break; await W.dorme(60); }
      if (!await W.aspetta(function () { return !com().gira && P.document.querySelector(".tabellone-rg.vinto"); }, 9000)) { ko.push(dove + ": non si ferma"); return; }
      await W.dorme(dove === "nomignolo" ? 1600 : 400); var a = atteso(), v = sotto(); if (v !== a.voce) ko.push(dove + ": lancetta su " + v + ", uscito " + a.voce);
      if (a.tx && T(G).indexOf(a.tx) < 0) ko.push(dove + ": sul telefono manca «" + a.tx + "» («" + T(G).slice(0, 160) + "»)");
      var f = R.fuori(dove); if (f) ko.push(f);
    }
    function n(id) { return S.players.filter(function (p) { return p.id === id; })[0].nome; }
    for (var g = 0; g < 2; g++) {
      A.vai("ruota"); await W.dorme(300); await gira(/ruota degli shottini/, "shottini", function () { var v = S.cas.d.gs.v + 2; return { voce: String(v), tx: v + (v === 1 ? " shottino" : " shottini") }; });
      var pr = S.players.map(function (p) { return p.shot; }); await gira(/ruota dei nomi/, "nomi", function () { var x = n(S.cas.d.gn.voci[S.cas.d.gn.v]); return { voce: x, tx: x + " beve " + (S.cas.d.gs.v + 2) }; });
      S.players.forEach(function (p, i) { var d = p.shot - pr[i], deve = p.id === S.cas.d.gn.voci[S.cas.d.gn.v] ? S.cas.d.gs.v + 2 : 0; if (d !== deve) ko.push("ruota: " + p.nome + " segnati " + d + " invece di " + deve); });
      await R.tocca(/Annulla/); await W.dorme(900); if (S.players.some(function (p, i) { return p.shot !== pr[i]; })) ko.push("«Annulla» dopo la ruota non toglie (o si risegna da solo)"); await R.tocca(/^Avanti/);
      A.vai("nomignolo"); await W.dorme(300); await gira(/Gira la ruota/, "nomignolo", function () { return { voce: n(S.cas.d.nr.voci[S.cas.d.nr.v]), tx: n(S.cas.d.nr.voci[S.cas.d.nr.v]) + ": scrivi il nomignolo" }; }); await R.tocca(/^Avanti/);
      A.vai("tell"); await W.dorme(300); await gira(/Gira la ruota/, "tell", function () { var x = n(S.cas.d.te.voci[S.cas.d.te.v]); return { voce: x, tx: x + " ha il bicchiere" }; }); await R.tocca(/^Avanti/);
      A.vai("serenata"); await W.dorme(300); await gira(/ruota dei nomi/, "serenata", function () { var x = n(S.cas.d.giro.voci[S.cas.d.giro.v]); return { voce: x, tx: "Passa il telefono a " + x }; }); await R.tocca(/^Avanti/);
      A.vai("leftright"); await W.dorme(300); await R.tocca(/^Luca/); pr = S.players.map(function (p) { return p.shot; }); await gira(/quale lato beve/, "lati", function () { return { voce: S.cas.d.gl.v ? "DX ▶" : "◀ SX", tx: S.cas.d.gl.v ? "DESTRA" : "SINISTRA" }; });
      S.players.forEach(function (p, i) { var d = p.shot - pr[i], deve = (p.nome === "Luca") === !S.cas.d.gl.v ? 1 : 0; if (d !== deve) ko.push("lati: " + p.nome + " " + d + " invece di " + deve); }); await R.tocca(/^Avanti/);
      for (var z = 0; z < 2; z++) { await R.scheda(2); await gira(z ? /Ruota degli shottini/ : /Ruota dei nomi/, "ruota dal menu", function () { var x = z ? String(S.ruota.v + 2) : n(S.ruota.voci[S.ruota.v]); return { voce: x, tx: x }; }); await R.tocca(/Chiudi/); }
    }
    if (Math.min.apply(null, lati) < 480) ko.push("una ruota è piccola sulla TV: " + Math.min.apply(null, lati)); errori(); if (ko.length) no(ko.filter(function (x, i) { return ko.indexOf(x) === i; }).join(" · "));
    return lati.length + " giri, ruote da " + Math.min.apply(null, lati) + " a " + Math.max.apply(null, lati) + " punti su 768, niente spoiler, lancetta giusta";
  } });

  // la lista a destra dice proprio gli shottini del conto, col bicchierino disegnato
  X.contiGiusti = function (P, ko) {
    var S = X.S(P); [].forEach.call(P.document.querySelectorAll(".tabellone-riga"), function (r, i) { var p = S.players[i], b = r.querySelector(".tabellone-shot b"); if (!p || !b) return; if (b.textContent.replace(/\./g, "") !== String(p.shot) && ko.length < 9) ko.push("lista: " + p.nome + " " + b.textContent + " invece di " + p.shot); if (!r.querySelector(".tabellone-shot svg")) ko.push("manca il bicchierino"); });
  };
  // tb33 (31 dic 2026): Carta bassa col computer o col mazzo vero (dal telefono), e gli shottini che il gioco sa già li segna «Avanti»
  COPIONE.aggiungi("tb33", { nome: NOME + ": Carta bassa nei due modi e il conto degli shottini", fai: async function () {
    var Z = await X.collega(10, [360, 640]), P = Z.P, G = Z.G, R = Z.R, S = X.S(P), A = P.__tabellone, ko = [], pr;
    function conti() { return S.players.map(function (p) { return p.shot; }); }
    function vedi(dove, atteso) { X.contiGiusti(P, ko); var ora = conti(), d = ora.map(function (x, i) { return x - pr[i]; }).join(); if (d !== atteso) ko.push(dove + ": segnati " + d + " invece di " + atteso); var f = R.fuori(dove); if (f) ko.push(f); X.tastiTv(P).forEach(function (t) { ko.push(dove + ", tasto sulla TV: " + t); }); }
    function sola(re, dove) { var l = P.document.querySelector(".tabellone-lista"); if (l.scrollHeight - l.clientHeight > 2) ko.push(dove + ": la lista scorre di " + (l.scrollHeight - l.clientHeight) + " a " + P.innerWidth + "x" + P.innerHeight); if (!re.test(T(G))) ko.push(dove + ": sul telefono manca " + re.source + " («" + T(G).slice(0, 160) + "»)"); }
    // 1. il computer
    A.vai("cartabassa"); pr = conti(); await W.dorme(400); sola(/Le pesca il computer.*Abbiamo un mazzo/, "scelta"); await R.tocca(/Le pesca il computer/);
    if (!await W.aspetta(function () { return S.cas.d.cb && S.cas.d.cb.fine; }, 15000)) no("le carte del computer non finiscono");
    var C = S.cas.d.cb.c, m = Math.min.apply(null, S.players.map(function (p) { return +C[p.id].slice(1); })); await W.dorme(400);
    vedi("computer", S.players.map(function (p) { return +C[p.id].slice(1) === m ? 1 : 0; }).join()); await R.tocca(/^Avanti/);
    // 2. il mazzo vero, a pari: due nomi, uno sbagliato e corretto, conferma, annulla e riscelta
    A.vai("cartabassa"); pr = conti(); await W.dorme(400); await R.tocca(/Abbiamo un mazzo/); sola(/Paky.*Giulia.*Avanti/, "nomi"); vedi("nomi", "0,0,0,0,0,0,0,0,0,0");
    var N = S.players.map(function (p) { return new RegExp("^" + p.nome); }); await R.tocca(N[2]); await R.tocca(N[4]); await R.tocca(N[7]); await R.tocca(N[4]);
    if (R.trova(/^Avanti/)) ko.push("si può andare avanti coi nomi scelti e non confermati"); A.fai({ t: "avanti" }); if (S.fase !== "casella") ko.push("«Avanti» perde i nomi scelti"); vedi("prima della conferma", "0,0,0,0,0,0,0,0,0,0");
    // in mezzo: il telefono ricaricato e il computer ricaricato, coi nomi scelti
    G = await W.ricarica("Giulia"); R = X.remoto(G); if (!await W.aspetta(function () { return R.trova(/✅ Bevono/); }, 40000)) no("telefono ricaricato: non torna la conferma");
    clearInterval(W.__autoConferma); W.__autoConferma = null; W.__siFermo = true; P = await W.ricarica("Paky"); (await W.aspetta(function () { return tessera(P); }, 9000)).click(); await X.gente(P, ["Paky", "Giulia"]);
    var rp = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (x) { return /Riprendi/.test(x.textContent) && !x.disabled; }); }, 6000); if (!rp) no("non chiede di riprendere"); rp.click(); await W.dorme(300); if (COPIONE.aiuti && COPIONE.aiuti.riprendiSiDaSolo) COPIONE.aiuti.riprendiSiDaSolo();
    P.SG.computer = function () { return true; }; A = P.__tabellone; S = X.S(P); var fp = document.getElementById("tel-Paky"); fp.style.width = "1366px"; fp.style.height = "768px"; fp.style.transform = "scale(.5)"; if (!await W.aspetta(function () { return S.com && S.com.from && R.trova(/✅ Bevono/); }, 40000)) no("computer ricaricato: non torna la conferma");
    if (S.cas.d.mz.sel.join() !== [S.players[2].id, S.players[7].id].join()) ko.push("dopo le ricariche i nomi scelti sono " + S.cas.d.mz.sel); await W.dorme(500); vedi("dopo le ricariche", "0,0,0,0,0,0,0,0,0,0");
    await R.tocca(/✅ Bevono/); await W.dorme(300); vedi("mazzo a pari", "0,0,1,0,0,0,0,1,0,0"); sola(/Bevono .* e .*Avanti/, "mazzo fatto");
    await R.tocca(/Annulla/); await W.dorme(300); vedi("annullato", "0,0,0,0,0,0,0,0,0,0"); await R.tocca(N[7]); await R.tocca(/✅ Beve /); await W.dorme(300); vedi("riscelto", "0,0,1,0,0,0,0,0,0,0"); await R.tocca(/^Avanti/); await W.dorme(300); vedi("dopo Avanti", "0,0,1,0,0,0,0,0,0,0");
    // 3. nessuno sceglie: non si blocca
    A.vai("cartabassa"); pr = conti(); await W.dorme(300); await R.tocca(/^Avanti/); if (S.fase !== "tira") ko.push("senza scegliere non si va avanti"); vedi("non scelta", "0,0,0,0,0,0,0,0,0,0"); A.vai("cartabassa"); pr = conti(); await W.dorme(300); await R.tocca(/Abbiamo un mazzo/); await R.tocca(/Le pesca il computer/); await R.tocca(/Abbiamo un mazzo/); await R.tocca(/^Avanti/); if (S.fase !== "tira") ko.push("col mazzo, senza nomi, non si va avanti"); vedi("saltata", "0,0,0,0,0,0,0,0,0,0");
    // 4. doppia (Zona Cesarini) e compagno di bevute
    A.vai("cartabassa"); pr = conti(); await W.dorme(200); S.players[9].cesarini = 1; A.fai({ t: "cesarini", id: S.players[9].id }); S.players[0].pen.push({ k: "compagno", fino: 999, con: S.players[1].id, col: 0 }); await W.dorme(300); await R.tocca(/Abbiamo un mazzo/); await R.tocca(N[0]); await R.tocca(/✅ Beve /); await W.dorme(300); vedi("doppia col compagno", "2,2,0,0,0,0,0,0,0,0"); await R.tocca(/^Avanti/); S.players[0].pen = [];
    // 5. quello che il gioco sa già: si segna appena si apre, una volta sola; toccato a mano non si raddoppia; annullato non torna
    S.players.forEach(function (p) { p.pos = 0; }); pr = conti(); A.vai("casa"); await W.dorme(300); await R.tocca(/^Avanti/); await W.dorme(300); vedi("casa", "1,1,1,1,1,1,1,1,1,1");
    S.players.forEach(function (p) { p.pos = 0; }); pr = conti(); A.vai("casa"); await W.dorme(300); await R.tocca(/^Avanti/); await W.dorme(300); vedi("casa toccata", "1,1,1,1,1,1,1,1,1,1");
    S.players.forEach(function (p) { p.pos = 0; }); pr = conti(); A.vai("casa"); await W.dorme(300); await R.tocca(/Annulla/); await R.tocca(/^Avanti/); await W.dorme(300); vedi("casa annullata", "0,0,0,0,0,0,0,0,0,0");
    var tu = S.turno; S.players.forEach(function (p) { p.pos = 0; }); pr = conti(); A.vai("retegui"); await W.dorme(300); await R.tocca(/^Avanti/); await W.dorme(300); vedi("retegui", S.players.map(function (p, i) { return i === tu ? 4 : 0; }).join());
    A.vai("voto"); pr = conti(); await W.dorme(200); S.players.forEach(function (p, i) { A.fai({ t: "vota", da: p.id, per: S.players[i % 2 ? 3 : 5].id }); }); await R.tocca(/Svela/); await W.dorme(300); vedi("voto prima", "0,0,0,0,0,0,0,0,0,0"); await R.tocca(/^Avanti/, 40000); await W.dorme(300); vedi("voto a pari", "0,0,0,1,0,1,0,0,0,0");
    A.vai("democrazia"); pr = conti(); await W.dorme(200); A.fai({ t: "tema", i: 0 }); S.players.forEach(function (p, i) { A.fai({ t: "vota", da: p.id, per: i < 3 ? 1 : 2 }); }); await R.tocca(/Svela/); await R.tocca(/^Avanti/, 40000); await W.dorme(300); vedi("democrazia", "1,1,1,0,0,0,0,0,0,0");
    errori(); if (ko.length) no(ko.filter(function (x, i) { return ko.indexOf(x) === i; }).slice(0, 10).join(" · "));
    return "computer e mazzo vero dal telefono, pari, correzione, annulla, due ricariche, doppia, sfide note: conti giusti";
  } });

  // tb34 (31 dic 2026): Bim-Bum-Bamba (sorteggio, scelti, correzione, ricarica), i voti svelati uno alla volta (niente prima dell'ultimo, pari, tutti
  // d'accordo, chi salta, in due), la Roulette a sei colpi (obbligo, Stop, sei, da sola, rischio giusto, niente spoiler)
  COPIONE.aggiungi("tb34", { nome: NOME + ": Bim-Bum-Bamba, voti svelati e Roulette a sei colpi", fai: async function () {
    var Z = await X.collega(10, [390, 844], [1366, 768]), P = Z.P, R = Z.R, A = P.__tabellone, S = X.S(P), ko = [], pr;
    function conti() { return S.players.map(function (p) { return p.shot; }); }
    function vedi(che, attesi) { X.contiGiusti(P, ko); var ora = conti().map(function (x, i) { return x - pr[i]; }).join(); if (ora !== attesi) ko.push(che + ": " + ora + " invece di " + attesi); }
    function N(i) { return new RegExp("^" + S.players[i].nome); }
    function carta() { return P.document.querySelector(".tabellone-carta"); }
    function apri(k) { S.fase = "tira"; S.turno = 0; A.vai(k); pr = conti(); return W.dorme(300); }
    var ix = function (id) { return S.players.findIndex(function (p) { return p.id === id; }); }, Zero = "0,0,0,0,0,0,0,0,0,0";
    // 1. sorteggio: tre nomi diversi, mai chi è di turno; i nomi non sono nella pagina prima di uscire; intanto non si va avanti
    for (var g = 0; g < 3; g++) {
      await apri("bimbum"); await R.tocca(/Sorteggio io/); await W.dorme(150); var av = S.cas.d.avv;
      if (av.length !== 3 || av.indexOf(S.players[0].id) >= 0 || new Set(av).size !== 3) ko.push("sorteggio: " + av); if (!S.cas.d.sorteF && carta().textContent.indexOf(S.players[ix(av[2])].nome) >= 0) ko.push("il terzo nome si legge prima"); if (R.trova(/^Avanti/)) ko.push("avanti durante il sorteggio");
      if (!await W.aspetta(function () { return S.cas.d.sorteF; }, 9000)) no("il sorteggio non finisce");
    }
    await R.tocca(N(ix(av[0]))); await R.tocca(N(ix(av[0]))); await R.tocca(N(ix(av[1]))); await R.tocca(N(0)); await W.dorme(200); vedi("prima della conferma", Zero);
    [].filter.call(Z.G.document.querySelectorAll(".tabellone-t-meno"), function (b) { return N(ix(av[1])).test(b.parentNode.textContent); })[0].click(); await W.dorme(300);
    var att = S.players.map(function (p, i) { return i === 0 ? 1 : p.id === av[0] ? 2 : 0; }).join(); await R.tocca(/✅ Bevono/); await W.dorme(200); vedi("bim confermato", att);
    await R.tocca(/Annulla/); await W.dorme(300); vedi("bim annullato", Zero); if (!R.trova(/✅ Bevono/)) ko.push("dopo Annulla non si ritoccano i nomi"); await R.tocca(/✅ Bevono/); await R.tocca(/^Avanti/); await W.dorme(200); vedi("bim finito", att);
    // scelti: fino a tre, si toglie, uno in più non entra; rifiuto; senza toccare si va avanti
    await apri("bimbum"); await R.tocca(/scegliete voi/); for (g = 1; g < 6; g++) await R.tocca(N(g)); await R.tocca(N(1)); await R.tocca(N(5)); await W.dorme(200); if (S.cas.d.sel.map(ix).join() !== "2,3,5") ko.push("scelti: " + S.cas.d.sel.map(ix)); await R.tocca(/✅ Contro/); await W.dorme(200); if (R.trova(N(7))) ko.push("si tocca chi non gioca"); await R.tocca(N(3)); await R.tocca(/✅ Beve/); await R.tocca(/^Avanti/); await W.dorme(200); vedi("bim scelti", "0,0,0,1,0,0,0,0,0,0");
    await apri("bimbum"); await R.tocca(/Si rifiuta/); await R.tocca(/^Avanti/); await W.dorme(200); vedi("rifiuto", "3,0,0,0,0,0,0,0,0,0"); await apri("bimbum"); await R.tocca(/^Avanti/); if (S.fase !== "tira") ko.push("bim senza scegliere non va avanti");
    // 2. voti: conti e nomi solo alla fine; mai nella pagina prima
    async function voti(k, v, attesi, dice) {
      await apri(k); if (k === "democrazia") { A.fai({ t: "tema", i: 0 }); pr = conti(); } S.players.forEach(function (p, i) { A.fai({ t: "vota", da: p.id, per: v[i] == null ? null : k === "voto" ? S.players[v[i]].id : v[i] }); }); await W.dorme(200); await R.tocca(/Svela|Chiudi il voto/);
      var max = 0; while (!S.cas.d.svf) { var cl = carta().cloneNode(true); [].forEach.call(cl.querySelectorAll(".tabellone-c-testo, .tabellone-regola-v"), function (x) { x.remove(); }); var tx = cl.textContent, su = carta().querySelectorAll(".tabellone-sv-p.su").length, pieni = [].filter.call(carta().querySelectorAll(".tabellone-sv-p"), function (x) { return x.textContent; }).length; if (/Bev|inoranza|aggioranza|\d voti/.test(tx) && carta().querySelector(".tabellone-sv")) ko.push(k + ": spoiler «" + tx.slice(-120) + "»"); if (pieni !== su) ko.push(k + ": nomi nascosti nella pagina"); if (su > max + 1) ko.push(k + ": due insieme"); max = Math.max(max, su); if (R.trova(/^Avanti/)) ko.push(k + ": avanti durante lo svelamento"); if (conti().join() !== pr.join()) ko.push(k + ": shottini prima della fine"); await W.dorme(60); if (S.cas.d.svf) break; }
      await W.dorme(300); var n = v.filter(function (x) { return x != null; }).length; if (max !== n) ko.push(k + ": usciti " + max + " su " + n); vedi(k + " " + v, attesi); if (!dice.test(carta().textContent)) ko.push(k + ": non dice " + dice); await R.tocca(/^Avanti/); await W.dorme(200); vedi(k + " dopo Avanti", attesi);
    }
    await voti("democrazia", [1, 1, 2, 2, 2, 2, null, 1, 2, 2], "1,1,0,0,0,0,0,1,0,0", /inoranza/); await voti("democrazia", [1, 1, 1, 2, 2, 2, null, null, null, null], "1,1,1,1,1,1,1,1,1,1", /Pareggio/); await voti("democrazia", [1, 1, 1, 1, null, null, null, null, null, null], Zero, /non beve nessuno/);
    await voti("voto", [3, 3, 5, 5, 3, 1, 5, 2, null, 0], "0,0,0,1,0,1,0,0,0,0", /Bevono/); 
    // 3. roulette: mentre gira la pagina è identica; tre per forza, poi Stop; al sesto finisce; ogni colpo uno shottino a testa di chi è uscito
    async function spara(chi) { await R.tocca(/🔫/); if (chi != null) S.cas.d.r6.chi = S.players[chi].id; await W.dorme(200); var f = carta().textContent.replace(/\d+/g, "#"), q = S.cas.d.r6.dati.length; if (R.tasti().some(function (b) { return !/Annulla/.test(b.textContent); })) ko.push("tasti mentre gira"); A.fai({ t: "avanti" }); if (S.fase !== "casella") no("si scappa mentre gira"); if (!await W.aspetta(function () { return S.cas.d.r6.dati.length > q; }, 9000)) no("il tamburo non si ferma"); await W.dorme(150); return f; }
    await apri("roulette"); if (R.trova(/^Avanti/)) ko.push("si salta la roulette"); var f1 = await spara(0); if (R.trova(/Stop|^Avanti/)) ko.push("ci si ferma prima del terzo"); A.fai({ t: "colpo6Stop" }); if (S.cas.d.r6.fine) ko.push("Stop prima del terzo"); vedi("colpo 1", "1,0,0,0,0,0,0,0,0,0");
    await apri("roulette"); var f2 = await spara(4); if (f1 !== f2) ko.push("spoiler: " + f1 + " / " + f2); await spara(4); await spara(2); vedi("tre colpi", "0,0,1,0,2,0,0,0,0,0"); if (!R.trova(/Sparo ancora/)) ko.push("manca «Sparo ancora»"); if (R.trova(/^Avanti/)) ko.push("avanti senza decidere"); await R.tocca(/Stop/); await R.tocca(/^Avanti/); await W.dorme(200); vedi("fermo al terzo", "0,0,1,0,2,0,0,0,0,0");
    await apri("roulette"); for (g = 0; g < 6; g++) await spara(g); if (R.trova(/🔫|Stop/)) ko.push("si spara il settimo"); vedi("sei colpi", "1,1,1,1,1,1,0,0,0,0"); await R.tocca(/^Avanti/); if (S.fase !== "tira") ko.push("dopo sei non si va avanti");
    // da sola: nessuno tocca niente
    await apri("roulette"); if (!await W.aspetta(function () { return S.cas && S.cas.d.r6 && S.cas.d.r6.fine; }, 420000)) no("lasciata sola, la roulette non finisce"); if (S.cas.d.r6.dati.length !== 3) ko.push("da sola spara " + S.cas.d.r6.dati.length); await R.tocca(/^Avanti/);
    // il rischio di chi spara, su 4.000 colpi per posto
    await apri("roulette"); var ris = [0, 0, 0, 0, 0, 0], di = S.cas; for (g = 0; g < 24000; g++) { di.d.r6 = { dati: new Array(g % 6).fill("x"), attesa: 0 }; A.fai({ t: "colpo6" }); if (di.d.r6.chi === di.chi) ris[g % 6]++; }
    di.d.r6 = { dati: [], attesa: 0, fine: 1 }; ris = ris.map(function (x) { return Math.round(x / 40); }); [10, 20, 25, 30, 40, 50].forEach(function (x, i) { if (Math.abs(ris[i] - x) > 3) ko.push("rischio del colpo " + (i + 1) + ": " + ris[i]); });
    errori(); if (ko.length) no(ko.filter(function (x, i) { return ko.indexOf(x) === i; }).slice(0, 10).join(" · "));
    return "Bim-Bum-Bamba nei due modi, voti uno alla volta, roulette a sei colpi; rischio misurato " + ris.join("-") + "%";
  } });

  // tb35 (31 dic 2026): lo zoom: l'arrivo sempre dentro lo schermo, largo sotto la sfida, si spegne e si riaccende dal telefono, da spento
  // è tutto come prima, i tempi della camminata non cambiano, un computer lento lo salta; partite in 3 e in 10
  COPIONE.aggiungi("tb35", { nome: NOME + ": lo zoom sulla pedina", fai: async function () {
    var ko = [], righe = [];
    for (var giro = 0; giro < 2; giro++) {
      var n = giro ? 10 : 3, Z = await X.collega(n, [360, 640], giro ? [1366, 768] : [1920, 1080]), P = Z.P, R = Z.R, A = P.__tabellone, S = X.S(P), cam = 0, viste = 0, t1 = [], t0 = [];
      function m() { return P.document.querySelector(".tabellone-mappa"); }
      function largo() { return !m().style.transform; }
      A.lento(false);
      async function cammina(misura) {   // un tiro vero: conta il tempo di ogni passo e guarda dov'è la pedina all'arrivo
        A.lento(false); var chi = S.players[S.turno], da = chi.pos, t = P.performance.now(); A.fai({ t: "tira" }); if (S.fase !== "cammina") return; var passi = Math.abs(chi.pos - da);
        if (!await W.aspetta(function () { return S.fase !== "cammina"; }, 20000)) no("la pedina non arriva"); misura.push((P.performance.now() - t - 1150) / Math.max(1, passi)); cam++;
        var r = P.document.querySelector(".tabellone-pedina.di-turno").getBoundingClientRect(), q = P.document.querySelector(".tabellone-tavola").getBoundingClientRect(); if (r.left < q.left - 2 || r.right > q.right + 2 || r.top < q.top - 2 || r.bottom > q.bottom + 2) ko.push(n + " giocatori: la casella d'arrivo è tagliata (passo " + chi.pos + ")");
      }
      function chiudi() { var g = 0; while (S.fase !== "tira" && S.fase !== "fine" && g++ < 40) { if (S.fase === "cammina") return false; if (S.cas) { S.cas.d.r6 = { dati: [], fine: 1 }; S.cas.d.mz = null; } A.fai({ t: S.cas && S.cas.d.ritiro ? "zollaRitira" : S.cas && S.cas.d.poi ? "vaiSfida" : "avanti" }); } return true; }
      for (var i = 0; i < (giro ? 30 : 200) && S.fase !== "fine"; i++) {
        if (S.fase === "tira") { if (i && i % 5 === 0) { await W.dorme(1500); if (!largo()) viste++; else ko.push("al turno non si avvicina"); if (i % 10 === 0) { await W.dorme(2600); if (S.fase === "tira" && !largo()) ko.push("al turno non torna largo"); } } await cammina(t1); await W.dorme(500); if (S.fase === "casella" && !largo()) ko.push("sotto la sfida non è largo"); }
        if (!chiudi()) { await W.aspetta(function () { return S.fase !== "cammina"; }, 20000); chiudi(); }
        if (S.fase === "casella") { S.cas = null; S.fase = "tira"; S.turno = (S.turno + 1) % S.players.length; A.fai({ t: "beve", id: S.players[0].id, n: 1 }); }
      }
      if (!giro && S.fase !== "fine") ko.push("in 3 la partita non finisce"); righe.push(n + " giocatori: " + cam + " camminate");
      if (giro) {   // si spegne dal telefono: niente zoom, niente ombre, niente luce, stessi tempi
        await R.scheda(2); await R.tocca(/Zoom sulla pedina: acceso/); if (!await W.aspetta(function () { return R.trova(/Zoom sulla pedina: spento/); }, 5000)) no("dal telefono non si spegne"); await R.scheda(0);
        if (P.document.querySelector(".vivo") || !largo() || P.getComputedStyle(P.document.querySelector(".tabellone-ombra")).display !== "none") ko.push("spento resta qualcosa"); S.players.forEach(function (p) { p.pos = 3; }); S.turno = 0; S.fase = "tira"; S.cas = null;
        for (i = 0; i < 8; i++) { await cammina(t0); if (!largo()) ko.push("spento, ma si avvicina"); S.cas = null; S.fase = "tira"; S.players.forEach(function (p) { p.pos = 3; }); }
        var md = function (v) { v = v.slice().sort(function (a, b) { return a - b; }); return v[v.length >> 1]; }; if (Math.abs(md(t1) - md(t0)) > 90) ko.push("i tempi cambiano: " + md(t1).toFixed() + " contro " + md(t0).toFixed()); righe.push("passo " + md(t1).toFixed() + " ms con lo zoom, " + md(t0).toFixed() + " senza");
        await R.scheda(2); await R.tocca(/Zoom sulla pedina: spento/); if (!await W.aspetta(function () { return P.document.querySelector(".vivo"); }, 5000)) ko.push("non si riaccende"); A.lento(true); A.fai({ t: "beve", id: S.players[0].id, n: 1 }); if (P.document.querySelector(".vivo")) ko.push("il computer lento non lo salta");
      }
      errori();
    }
    if (ko.length) no(ko.filter(function (x, i) { return ko.indexOf(x) === i; }).slice(0, 8).join(" · "));
    return righe.join(" · ");
  } });

  // tb36 (31 dic 2026): la strada più lunga (37, 42, 47, 52, 57 caselle): ogni passo va alla casella accanto, si entra nel centro dalla freccia giusta,
  // niente più Somma stonks, al centro si vince
  COPIONE.aggiungi("tb36", { nome: NOME + ": la strada più lunga, senza Somma stonks", fai: async function () {
    var P = await X.apri(10, true, false, { nuova: true, mappa: "polpo" }), A = P.__tabellone, S = X.S(P), ko = [], note = [];
    function dove(k) { var e = P.document.querySelector(k === 129 ? ".tabellone-u[data-n=\"129\"]" : ".tabellone-u[data-n=\"" + k + "\"]").getBoundingClientRect(); return [e.left + e.width / 2, e.top + e.height / 2, e.width / 2]; }
    if ([].some.call(P.document.querySelectorAll(".tabellone-nm"), function (x) { return x.textContent === "Somma"; })) ko.push("c\u0027è ancora Somma");
    for (var piu = 0; piu < 5; piu++) {
      S.piu = piu; var N = 37 + 5 * piu;
      for (var b = 0; b < 4; b++) {
        var g = S.players.findIndex(function (p) { return p.via === b; }), prima = null;
        for (var q = 1; q <= N; q++) {
          S.turno = g; S.fase = "tira"; S.cas = null; S.players.forEach(function (x) { x.pos = 0; x.pen = []; }); A.vai(q);
          var fin = !!S.cas.fin; if (fin !== (q === N)) ko.push(N + ": arrivo al passo " + q); if (S.cas.k === "somma" || S.cas.k === "vuota") ko.push(N + ": " + S.cas.k + " al passo " + q);
          var c = A.cella(S.players[g]), d = dove(c); if (prima && Math.hypot(d[0] - prima[0], d[1] - prima[1]) - d[2] - prima[2] > prima[2] * 1.3) ko.push(N + " tentacolo " + b + ": salto lungo al passo " + q); prima = d;
        }
      }
      note.push(N);
    }
    S.fase = "fine"; errori(); if (ko.length) no(ko.slice(0, 12).join(" · ")); return "strade da " + note.join(", ") + " caselle: passi sempre tra caselle vicine, nessuna Somma, si vince al centro";
  } });

  // tb37 (31 dic 2026): la strada unica: 60 caselle, ogni sfida due volte, metà da sopra e metà da sotto, le stesse caselle al contrario, si vince
  // al capo opposto, «Not stonks» torna indietro nel proprio verso, chi si incrocia brinda, nomi e caselle che non si coprono
  COPIONE.aggiungi("tb37", { nome: NOME + ": la strada unica, da sopra e da sotto", fai: async function () {
    var P = await X.apri(10, true, false, { nuova: true }), A = P.__tabellone, S = X.S(P), ko = [], M = P.SG_TABELLONE_MAZZI.amici, q, i;
    if (S.mappa !== "strada") no("la partita nuova non è sulla strada: " + S.mappa); if (!S.noZoom) A.fai({ t: "zoom" }); await W.dorme(900);
    var conta = {}; M.strada.forEach(function (k) { conta[k] = (conta[k] || 0) + 1; if (!M.sfide[k]) ko.push("sfida che non esiste: " + k); });
    if (M.strada.length !== 60 || Object.keys(conta).length !== 30 || Object.keys(conta).some(function (k) { return conta[k] !== 2; }) || conta.somma) ko.push("conti sbagliati " + JSON.stringify(conta));
    if (S.players.filter(function (p) { return p.via === 1; }).length !== 5) ko.push("non divisi 5 e 5");
    var su = S.players.findIndex(function (p) { return !p.via; }), giu = S.players.findIndex(function (p) { return p.via === 1; });
    // disegno: 60 caselle dentro il tabellone, nessuna si tocca, nessun nome sopra un'altra casella o un altro nome
    var tav = P.document.querySelector(".tabellone-tavola").getBoundingClientRect(), C = [].map.call(P.document.querySelectorAll(".tabellone-u"), function (e) { var r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2, n: +e.getAttribute("data-n") }; });
    var N = [].map.call(P.document.querySelectorAll(".tabellone-nm"), function (e) { var r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, n: +e.getAttribute("data-n"), tx: e.textContent }; });
    if (C.length !== 60 || N.length !== 60) ko.push("disegnate " + C.length);
    C.forEach(function (c) {
      if (c.x - c.r < tav.left || c.x + c.r > tav.right || c.y - c.r < tav.top || c.y + c.r > tav.bottom) ko.push("fuori la " + c.n);
      C.forEach(function (e) { if (e.n > c.n && Math.hypot(c.x - e.x, c.y - e.y) < c.r + e.r + 2) ko.push("si toccano " + c.n + " e " + e.n); });
      N.forEach(function (m) { if (m.n !== c.n && Math.hypot(Math.max(m.l - c.x, 0, c.x - m.r), Math.max(m.t - c.y, 0, c.y - m.b)) < c.r - 3) ko.push(m.tx + " (" + m.n + ") copre la " + c.n); });
    });
    N.forEach(function (m) { if (m.b > tav.bottom || m.r > tav.right || m.l < tav.left) ko.push("nome fuori " + m.tx); N.forEach(function (o) { if (o.n > m.n && m.l < o.r && o.l < m.r && m.t < o.b && o.t < m.b) ko.push("nomi sovrapposti " + m.tx + " e " + o.tx); }); });
    // i due versi: le stesse caselle, al contrario; i sei numeri davanti sulle caselle giuste; VIA e ARRIVO si scambiano col turno
    function a(chi, pos) { S.turno = chi; S.fase = "tira"; S.cas = null; S.players.forEach(function (x, j) { x.pos = j === chi ? pos : 0; x.pen = []; }); }
    [su, giu].forEach(function (chi) {
      for (q = 1; q <= 61; q++) {
        a(chi, 0); A.vai(q); var att = q === 61 ? "bollito" : M.strada[chi === su ? q - 1 : 60 - q];
        if (S.cas.k !== att || !!S.cas.fin !== (q === 61)) ko.push("passo " + q + " verso " + (chi === su ? "giù" : "su") + ": " + S.cas.k + " invece di " + att);
        if (q < 61 && A.cella(S.players[chi]) !== (chi === su ? q : 61 - q)) ko.push("casella sbagliata al passo " + q);
      }
      a(chi, 20); A.fai({ t: "beve", id: S.players[chi].id, n: 1 }); var nd = P.document.querySelectorAll(".tabellone-davanti-n"); if (nd.length !== 6) ko.push("numeri davanti " + nd.length);
      [].forEach.call(nd, function (e, v) { var r = e.getBoundingClientRect(), cc = C.filter(function (c) { return c.n === (chi === su ? 21 + v : 40 - v); })[0]; if (Math.hypot(r.left + r.width / 2 - cc.x, r.top + r.height / 2 - cc.y) > 3) ko.push("il " + (v + 1) + " è sulla casella sbagliata"); });
      var vie = [].map.call(P.document.querySelectorAll(".tabellone-via small"), function (e) { return e.textContent; }).join(); if (vie !== (chi === su ? "VIA,ARRIVO" : "ARRIVO,VIA")) ko.push("capi: " + vie);
    });
    // Not stonks nei due versi: torna indietro verso la SUA partenza
    for (i = 0; i < 2; i++) {
      var ch = i ? giu : su, w; a(ch, 0); A.vai("sottrazione"); w = S.players[ch].pos; await W.dorme(150);
      A.fai({ t: "stonks" }); if (!await W.aspetta(function () { return S.fase === "casella" && S.players[ch].pos !== w; }, 9000)) { ko.push("Not stonks non muove"); continue; }
      if (S.players[ch].pos !== w - S.dado.v) ko.push("Not stonks: da " + w + " a " + S.players[ch].pos + " col " + S.dado.v);
    }
    // si incrociano sulla stessa casella: brindano tutti e due
    a(su, 0); S.players[giu].pos = 41; var b0 = S.players[su].shot, b1 = S.players[giu].shot; A.vai(20); if (S.players[giu].shot !== b1 + 1 || S.players[su].shot < b0 + 1 || !S.cas.d.brindisi) ko.push("chi si incrocia non brinda");
    // si vince in cima
    a(giu, 60); A.vai(61); A.fai({ t: "avanti" }); await W.dorme(400); if (S.fase !== "fine") ko.push("non si vince"); else if (P.document.querySelector(".tabellone-velo").textContent.indexOf("è arrivato " + M.capi[0].dove) < 0) ko.push("la fine non dice dove: " + P.document.querySelector(".tabellone-velo").textContent.slice(0, 80)); if (false && !/arrivato in cima/.test(P.document.querySelector(".tabellone-velo").textContent)) ko.push("la fine non dice «in cima»: " + P.document.querySelector(".tabellone-velo").textContent.slice(0, 80));
    errori(); if (ko.length) no(ko.length + ": " + ko.slice(0, 14).join(" · "));
    return "60 caselle, 30 sfide due volte, 5 e 5, le stesse caselle al contrario, numeri davanti giusti nei due versi, Not stonks e incrocio giusti, si vince al capo opposto";
  } });

  // tb41 (31 dic 2026): «già segnati» o «da segnare a mano» in tutte e 30 le sfide, e la scritta dice sempre il vero; Democrazia e Voto con ogni risultato
  COPIONE.aggiungi("tb41", { nome: NOME + ": già segnati o da segnare a mano, in tutte le sfide", fai: async function () {
    var P = await X.apri(6, true, false, { nuova: true }), A = P.__tabellone, S = X.S(P), p = S.players, M = P.SG_TABELLONE_MAZZI.amici, ko = [], viste = {}; if (!S.noZoom) A.fai({ t: "zoom" });
    function turno(k) { S.turno = k; S.fase = "tira"; S.cas = null; S.cam = null; S.segn = null; S.logT = S.log.length; p.forEach(function (x) { x.pos = 0; x.pen = []; x.jolly = 0; x.anti = 0; }); }
    function sh() { return p.map(function (x) { return x.shot; }); }
    function st(dove) { return [].map.call(P.document.querySelectorAll((dove || ".tabellone-carta") + " .tabellone-stato"), function (e) { return e.textContent; }).join(" | "); }
    function az(re) { var b = [].find.call(P.document.querySelectorAll(".tabellone-carta button"), function (b) { return re.test(b.textContent) && b.offsetParent && !b.disabled; }); if (!b) { ko.push("manca il tasto " + re.source + " su " + (S.cas && S.cas.k)); return; } b.click(); }
    function elenco(b0) { var d = p.map(function (x, i) { return [x.nome, x.shot - b0[i]]; }).filter(function (x) { return x[1] > 0; }); if (!d.length) return ""; if (d.length === 6 && d.every(function (x) { return x[1] === d[0][1]; })) return "tutti +" + d[0][1]; return d; }
    function vera(k, b0, tx) { var e = elenco(b0); if (typeof e === "string" ? (e ? tx.indexOf(e) < 0 : /\+\d/.test(tx)) : e.some(function (x) { return tx.indexOf(x[0]) < 0 || tx.indexOf("+" + x[1]) < 0; })) ko.push(k + ": scritto «" + tx + "», segnati davvero " + JSON.stringify(e)); }
    // una sfida: cosa dice appena aperta, cosa dice alla fine, cosa resta scritto fino al tiro dopo
    async function sfida(k, prima, fai, dopo) {
      turno(0); var b0 = sh(); A.vai(k); await W.dorme(60); viste[k] = 1; var a = st(); if (!prima.test(a)) ko.push(k + " aperta: «" + a + "»"); vera(k + " aperta", b0, a);
      if (fai) { await fai(); await W.dorme(120); } var f = st(); if (dopo && !dopo.test(f)) ko.push(k + " finita: «" + f + "»"); vera(k + " finita", b0, f);
      A.fai({ t: "avanti" }); await W.dorme(60); if (S.fase !== "tira") { ko.push(k + ": «Avanti» non va"); return; } var l = st(".tabellone-lato"); if (!/^(✅|✋)/.test(l)) ko.push(k + " dopo Avanti: «" + l + "»"); vera(k + " dopo Avanti", b0, l);
      if (k === "retegui") { A.fai({ t: "tira" }); await W.dorme(100); if (st(".tabellone-lato")) ko.push("la scritta non sparisce al tiro dopo"); await W.aspetta(function () { return S.fase === "casella"; }, 9000); }
    }
    var SI = /^✅ Già segnati: (?!non)/, MANO = /^✋ Da segnare a mano/, POI = /^⏳/, NIENTE = /^✅ Niente da segnare/, asp = function (fn, ms) { return async function () { if (!await W.aspetta(fn, ms || 15000)) ko.push(S.cas.k + ": non finisce"); }; };
    await sfida("casa", SI, null, SI); await sfida("retegui", SI, null, SI);
    for (var k0 of ["compagno", "nomignolo", "baka", "rima", "mimmedesimo", "flautaro", "balzamo", "mano"]) await sfida(k0, NIENTE, null, NIENTE);
    turno(0); p[0].pos = 20; A.vai("sottrazione"); viste.sottrazione = 1; if (!NIENTE.test(st())) ko.push("Not stonks: «" + st() + "»");
    await sfida("toty", POI, function () { az(/Prendi il toty/); }, SI); await sfida("toty", POI, null, POI); if (p[0].jolly !== 1) ko.push("Totynema scordato con Avanti"); await sfida("antitoty", POI, function () { az(/Prendi l'Anti/); }, SI);
    await sfida("president", MANO, async function () { S.cas.d.arg = 1; S.cas.d.liv = 1; S.cas.d.q = { q: "Prova?", giusta: "Sì" }; S.cas.d.svela = true; S.cas.rev++; A.fai({ t: "suoni" }); A.fai({ t: "suoni" }); await W.dorme(80); az(/Sbagliata: beve 3/); await W.dorme(80); if (!/\+3/.test(st())) ko.push("President sbagliata: «" + st() + "»"); az(/Tasto sbagliato/); await W.dorme(80); if (!MANO.test(st())) ko.push("cambiato idea: «" + st() + "»"); az(/^✅ Giusta/); }, /non beve nessuno/);
    await sfida("paccr", MANO, async function () { az(/Sbagliato: bevi tu/); await W.dorme(80); if (!/Paky \+1/.test(st())) ko.push("O'paccr: " + st()); A.fai({ t: "annulla" }); await W.dorme(80); az(/Indovinato: bevono tutti/); }, /tutti \+1/);
    await sfida("talpa", MANO, function () { az(/^Luca/); }, SI); await sfida("prove", MANO, function () { az(/^Luca/); }, SI); await sfida("prove", MANO, function () { az(/Si rifiuta/); }, /Paky \+3/); await sfida("miguardi", MANO, async function () { az(/^Luca/); await W.dorme(60); az(/^Sara/); }, SI);
    await sfida("fantastici", MANO, async function () { az(/^Luca/); await W.dorme(60); az(/^Luca/); await W.dorme(60); az(/^Marco/); }, /Luca \+2, Marco \+1/); await sfida("fantastici", MANO, null, MANO);
    await sfida("mezzostack", MANO, async function () { az(/^Luca/); await W.dorme(60); if (!MANO.test(st())) ko.push("Mezzo stack, scegliendo chi sfidare: «" + st() + "»"); az(/^Luca/); await W.dorme(60); A.fai({ t: "set", set: { avv: [p[1].id, p[2].id], mani: 0 } }); await W.dorme(60); az(/^Giulia/); await W.dorme(60); az(/^Giulia/); }, /Giulia \+2/);
    await sfida("bimbum", MANO, async function () { A.fai({ t: "maniVoi" }); A.fai({ t: "maniNome", id: p[1].id }); A.fai({ t: "maniVia" }); await W.dorme(60); az(/^Giulia/); await W.dorme(60); if (!MANO.test(st())) ko.push("Bim Bum prima della conferma: " + st()); A.fai({ t: "maniFatto" }); }, /Giulia \+1/);
    await sfida("daltony", MANO, async function () { A.fai({ t: "daltony" }); for (var i = 0; i < 6; i++) A.fai({ t: "daltonyVa", i: i, ok: true }); }, /non beve nessuno/);
    await sfida("tell", MANO, async function () { A.fai({ t: "tell" }); A.fai({ t: "tiro" }); A.fai({ t: "tiro" }); A.fai({ t: "tiro" }); }, /Paky \+3/);
    await sfida("serenata", MANO, async function () { A.fai({ t: "serenata" }); if (!await W.aspetta(function () { return P.document.querySelector(".tabellone-dopo-ruota"); }, 15000)) return ko.push("Serenata: la ruota non si ferma"); await W.dorme(100); az(/Non ha capito/); }, /Paky \+2/);
    await sfida("cartabassa", POI, async function () { A.fai({ t: "carteDai" }); await asp(function () { return S.cas.d.cb.fine; })(); }, SI); await sfida("cartabassa", POI, async function () { A.fai({ t: "carteMazzo" }); await W.dorme(60); if (!MANO.test(st())) ko.push("mazzo vero: " + st()); A.fai({ t: "mazzoNome", id: p[3].id }); A.fai({ t: "mazzoFatto" }); }, /Marco \+1/);
    for (var lr = 0; lr < 2; lr++) await sfida("leftright", POI, async function () { if (lr) p.slice(0, 3).forEach(function (x) { A.fai({ t: "lato", id: x.id }); }); A.fai({ t: "leftright" }); if (!lr) { S.cas.d.gl = { v: 0, k: S.cas.d.gl.k, piano: { K: 10, sp: 0, fra: .5, giri: 5 } }; S.cas.rev++; } await asp(function () { return S.cas.d.esito; })(); }, /^✅ Già segnati/);
    await sfida("roulette", POI, async function () { for (var i = 1; i < 4; i++) { A.fai({ t: "colpo6" }); await asp(function () { return S.cas.d.r6.dati.length === i && !S.cas.d.r6.attesa; })(); } A.fai({ t: "colpo6Stop" }); }, SI);
    // la ruota degli shottini: solo 2, 3 e 4, in parti uguali
    var usciti = {}; for (var q = 0; q < 240; q++) { turno(0); A.vai("ruota"); A.fai({ t: "ruotaShot" }); usciti[S.cas.d.gs.v] = (usciti[S.cas.d.gs.v] || 0) + 1; } if (Object.keys(usciti).join() !== "0,1,2" || Object.keys(usciti).some(function (v) { return usciti[v] < 45; })) ko.push("ruota: " + JSON.stringify(usciti));
    await sfida("ruota", POI, async function () { A.fai({ t: "ruotaShot" }); await W.dorme(200); var sp = P.document.querySelector(".tabellone-carta canvas.rg-disco"); if (!sp || sp.getAttribute("data-voci") !== "2,3,4" || +sp.getAttribute("data-spicchi") % 3) ko.push("spicchi: " + (sp && sp.getAttribute("data-voci"))); var v = S.cas.d.gs.v + 2; A.fai({ t: "ruotaNomi" }); if (!POI.test(st())) ko.push("la ruota si svela prima: " + st()); await asp(function () { return S.cas.d.esito; })(); if (st().indexOf("+" + v) < 0) ko.push("ruota: scritto " + st() + " invece di +" + v); }, SI);
    // Democrazia: beve la minoranza, a pari tutti, d'accordo nessuno. Tutte le divisioni, con chi salta
    async function vota(k, voti) { turno(0); var b0 = sh(); A.vai(k); if (k === "democrazia") A.fai({ t: "tema", i: 0 }); p.forEach(function (x, i) { A.fai({ t: "vota", da: x.id, per: voti[i] }); }); A.fai({ t: "svela" }); await W.dorme(60); if (voti.some(function (x) { return x != null; }) && !POI.test(st())) ko.push(k + ": si sa prima (" + st() + ")"); A.fai({ t: "svelaFine", kk: S.cas.kk }); await W.dorme(50); var tx = st(), d = p.map(function (x, i) { return x.shot - b0[i]; }).join(""); vera(k + " " + voti.join(""), b0, tx); if (!/^✅ Già segnati/.test(tx)) ko.push(k + " " + voti.join("") + ": «" + tx + "»"); A.fai({ t: "avanti" }); if (p.map(function (x, i) { return x.shot - b0[i]; }).join("") !== d) ko.push(k + ": «Avanti» segna due volte"); return d; }
    for (var m = 0; m < 729; m += 7) { var v = [], n = m; for (var j = 0; j < 6; j++) { v.push([1, 2, null][n % 3]); n = Math.floor(n / 3); } var u = v.filter(function (x) { return x === 1; }).length, w2 = v.filter(function (x) { return x === 2; }).length, at = v.map(function (x) { return u === w2 ? (u ? 1 : 0) : !u || !w2 ? 0 : x === (u < w2 ? 1 : 2) ? 1 : 0; }).join(""), da = await vota("democrazia", v); if (da !== at) ko.push("Democrazia " + v.join() + ": bevono " + da + " invece di " + at); }
    for (var vv of [[1, 1, 1, 2, 2, 3], [0, 0, 1, 1, 2, null], [4, 4, 4, 4, 4, 4]]) { var cc = {}; vv.forEach(function (x) { if (x != null) cc[x] = (cc[x] || 0) + 1; }); var mx = Math.max.apply(null, Object.keys(cc).map(function (x) { return cc[x]; })), av = p.map(function (x, i) { return cc[i] === mx ? 1 : 0; }).join(""), dv = await vota("voto", vv.map(function (x) { return x == null ? null : p[x].id; })); if (dv !== av) ko.push("Voto " + vv.join() + ": bevono " + dv + " invece di " + av); } viste.democrazia = viste.voto = 1;
    // il voto intero, coi suoi tempi, senza toccare niente
    turno(0); var bz = sh(); A.vai("democrazia"); A.fai({ t: "tema", i: 0 }); p.forEach(function (x, i) { A.fai({ t: "vota", da: x.id, per: i < 2 ? 1 : 2 }); }); A.fai({ t: "svela" }); if (!await W.aspetta(function () { return S.cas.d.svf; }, 30000)) ko.push("Democrazia non finisce da sola"); await W.dorme(80); if (!/Paky \+1, Giulia \+1/.test(st())) ko.push("Democrazia da sola: " + st()); A.fai({ t: "annulla" }); await W.dorme(60); if (!/^✋ Annullati/.test(st())) ko.push("annullata: " + st());
    // Anti-Totynema e jolly su Re te gui già segnata; dimenticanze
    turno(2); p[0].anti = 1; bz = sh(); A.vai("retegui"); await W.dorme(60); if (!/Luca \+4/.test(st())) ko.push("Retegui: " + st()); az(/Anti-Totynema di Paky/); az(/^Luca/); await W.dorme(80); if (!/Luca \+8 \(doppio\)/.test(st()) || p[2].shot !== bz[2] + 8) ko.push("Retegui doppia: " + st());
    turno(2); p[2].jolly = 1; bz = sh(); A.vai("retegui"); A.fai({ t: "jolly", id: p[3].id }); await W.dorme(60); if (p[2].shot !== bz[2] || p[3].shot !== bz[3] + 4 || !/Marco \+4/.test(st())) ko.push("Retegui passata col Totynema: " + st()); A.fai({ t: "avanti" });
    p[1].pen = [{ k: "baka", fino: p[1].nt + 1, inizio: true }]; A.fai({ t: "penErr", id: p[1].id, k: "baka", n: 1 }); await W.dorme(60); if (!/Marco \+4 \| ✅ Già segnati: Giulia \+1 per Baka$/.test(st(".tabellone-lato"))) ko.push("dimenticanza: «" + st(".tabellone-lato") + "»"); p[0].anti = 1; A.fai({ t: "anti", id: p[0].id, dim: 1 }); await W.dorme(60); if (!/Giulia \+2 per Baka \(doppio\)/.test(st(".tabellone-lato"))) ko.push("dimenticanza doppia: «" + st(".tabellone-lato") + "»");
    var manca = Object.keys(M.strada.reduce(function (o, k) { o[k] = 1; return o; }, {})).filter(function (k) { return !viste[k]; }); if (manca.length) ko.push("non provate: " + manca); errori(); if (ko.length) no(ko.length + ": " + ko.slice(0, 16).join(" · "));
    return Object.keys(viste).length + " sfide: sempre una scritta e sempre vera · Democrazia 105 votazioni, Voto segreto, ruota solo 2, 3 e 4 " + JSON.stringify(usciti);
  } });
  // tb42 (31 dic 2026): la rete della TV salta un attimo, e poi a lungo: l'avviso sul telefono compare, sparisce da solo, e si comanda ancora; finita la partita il telefono lo dice
  COPIONE.aggiungi("tb42", { nome: NOME + ": la TV perde la rete e torna, il telefono alla fine", fai: async function () {
    var Z = await X.collega(4), P = Z.P, G = Z.G, R = Z.R, S = X.S(P), ko = [], note = [], via = function () { return /La TV non si sente/.test(T(G)); };
    for (var g of [1500, 9000, 75000]) {
      W.inciampa("Paky", g); if (!await W.aspetta(via, 6000)) ko.push(g + ": il telefono non avvisa"); var t0 = Date.now();
      if (!await W.aspetta(function () { return !via() && R.trova(/Tira il dado|Avanti/); }, g + 25000)) ko.push(g + ": l'avviso resta («" + T(G).slice(0, 120) + "»)"); else note.push(Math.round(g / 1000) + " s senza rete, avviso via dopo " + Math.round((Date.now() - t0) / 1000));
      await R.scheda(1); var b0 = S.players[1].shot; G.document.querySelectorAll(".tabellone-t-conto")[1].querySelectorAll(".tabellone-t-pm")[1].click(); if (!await W.aspetta(function () { return S.players[1].shot === b0 + 1; }, 6000)) ko.push(g + ": il telefono non comanda più"); await R.scheda(0);
    }
    P.__tabellone.fai({ t: "finisci" }); await R.tocca(/Chiudi la partita/); if (!await W.aspetta(function () { return /La TV ha chiuso il collegamento/.test(T(G)); }, 6000)) ko.push("alla fine il telefono resta su «" + T(G).slice(0, 80) + "»");
    errori(); if (ko.length) no(ko.join(" · ")); return note.join(", ") + "; poi si comanda ancora; alla fine «La TV ha chiuso il collegamento»";
  } });
  // tb38 (31 dic 2026): l'Anti-Totynema (raddoppio di uno solo, prima e dopo, sulla dimenticanza, sparisce), Baka che si allunga e si somma, i suoni
  // che partono al momento giusto, il dado di sempre
  COPIONE.aggiungi("tb38", { nome: NOME + ": Anti-Totynema, Baka che si allunga, suoni", fai: async function () {
    var P = await X.apri(6, true, false, { nuova: true }), A = P.__tabellone, S = X.S(P), ko = [], p = S.players, i; if (!S.noZoom) A.fai({ t: "zoom" }); P.__tabSuoni = [];
    function turno(k) { S.turno = k; S.fase = "tira"; S.cas = null; S.cam = null; p.forEach(function (x) { x.pos = 0; }); } function sh()   /* (tutti al via: chi si incrocia brinda, e i conti qui si sporcherebbero) */ { return p.map(function (x) { return x.shot; }); }
    function tx() { return P.document.querySelector(".tabellone-carta").textContent; } function tasto(re) { return [].find.call(P.document.querySelectorAll(".tabellone-carta button"), function (b) { return re.test(b.textContent) && b.offsetParent; }); }
    function az(re) { var b = tasto(re); if (!b) { ko.push("manca il tasto " + re.source); return; } b.click(); }
    // si prende: beve 1, il segno compare
    turno(0); A.vai("antitoty"); az(/Prendi l'Anti-Totynema/); if (p[0].shot !== 1 || p[0].anti !== 1) ko.push("non la prende " + p[0].shot + "/" + p[0].anti); if (tasto(/Anti-Totynema di/)) ko.push("si usa sulla sua stessa casella"); A.fai({ t: "avanti" });
    turno(1); A.vai("antitoty"); A.fai({ t: "avanti" }); if (p[1].anti !== 1 || p[1].shot !== 1) ko.push("con «Avanti» senza toccare il tasto non la prende");
    // Retegui: 4 → 8, prima di segnare; due in gioco, una per volta sullo stesso
    turno(2); var b0 = sh(); A.vai("retegui"); if (!tasto(/Anti-Totynema di Paky/) || !tasto(/Anti-Totynema di Giulia/)) ko.push("mancano i due tasti"); az(/Anti-Totynema di Paky/); var n1 = [].map.call(P.document.querySelectorAll(".tabellone-carta .tabellone-c-widget .tabellone-nb"), function (b) { return b.textContent; }); if (n1.length !== 5 || n1.join().indexOf("Paky") >= 0) ko.push("i nomi da scegliere: " + n1.join()); az(/^Luca/);
    if (p[0].anti !== 0) ko.push("usata non sparisce"); if (!/Luca beve il DOPPIO/.test((P.document.querySelector(".tabellone-grido") || {}).textContent || "")) ko.push("la TV non lo grida"); if (tasto(/Anti-Totynema di Paky/)) ko.push("il tasto resta"); if (!/beve il DOPPIO/.test(tx())) ko.push("la carta non lo dice");
    A.fai({ t: "anti", id: p[1].id, chi: p[2].id }); if (p[1].anti !== 1) ko.push("due sullo stesso: si sommano"); A.fai({ t: "anti", id: p[1].id, chi: p[1].id }); if (p[1].anti !== 1) ko.push("si usa su se stessi");
    A.fai({ t: "avanti" }); if (p[2].shot !== b0[2] + 8) ko.push("Retegui raddoppiato: " + (p[2].shot - b0[2])); if (sh().filter(function (v, k) { return v !== b0[k]; }).length !== 1) ko.push("beve anche qualcun altro");
    // dopo aver già segnato: raddoppia quello già bevuto, solo di uno
    turno(3); b0 = sh(); A.vai("casa"); az(/Anti-Totynema di Giulia/); az(/^Sara/); if (p[4].shot !== b0[4] + 2 || p[2].shot !== b0[2] + 1 || p[1].anti !== 0) ko.push("Casa: Sara " + (p[4].shot - b0[4]) + ", Luca " + (p[2].shot - b0[2])); A.fai({ t: "avanti" }); if (p[4].shot !== b0[4] + 2) ko.push("Casa: segnati due volte");
    // il compagno di bevute del raddoppiato beve il suo, non il doppio
    p[0].anti = 1; p[2].pen = []; turno(2); A.vai("compagno"); A.fai({ t: "compagno", id: p[5].id }); A.fai({ t: "avanti" }); turno(2); p[2].pos = 0; b0 = sh(); A.vai("retegui"); A.fai({ t: "anti", id: p[0].id, chi: p[2].id }); A.fai({ t: "avanti" }); if (p[2].shot !== b0[2] + 8 || p[5].shot !== b0[5] + 4) ko.push("compagno: " + (p[2].shot - b0[2]) + " e " + (p[5].shot - b0[5]));
    // Baka: un errore = +1 shottino e +1 turno; finisce al turno giusto
    p.forEach(function (x) { x.pen = []; x.pos = 0; }); turno(3); A.vai("baka"); A.fai({ t: "avanti" }); var x3 = function () { return p[3].pen.filter(function (x) { return x.k === "baka"; })[0]; }, segno = function () { var b = P.document.querySelectorAll(".tabellone-riga")[3]; return b.querySelector(".tabellone-segni").textContent; };
    if (segno() !== "🗯️1") ko.push("Baka appena presa: " + segno()); b0 = p[3].shot; A.fai({ t: "penErr", id: p[3].id, k: "baka", n: 1 }); if (p[3].shot !== b0 + 1 || segno() !== "🗯️2") ko.push("Baka sbagliata: +" + (p[3].shot - b0) + " " + segno());
    p[0].anti = 1; A.fai({ t: "anti", id: p[0].id, dim: 1 }); if (p[3].shot !== b0 + 2 || p[0].anti !== 0) ko.push("dimenticanza raddoppiata: +" + (p[3].shot - b0)); p[0].anti = 1; A.fai({ t: "anti", id: p[0].id, dim: 1 }); if (p[0].anti !== 1) ko.push("la stessa dimenticanza due volte"); p[0].anti = 0;
    function giro() { var g = 0; do { if (S.fase === "tira") { S.fase = "casella"; S.cas = null; } A.fai({ t: "avanti" }); } while (S.turno !== 3 && ++g < 20); }
    giro(); if (!x3() || segno() !== "🗯️1") ko.push("dopo un giro Baka: " + segno()); giro(); if (x3()) ko.push("Baka non finisce dopo il turno in più");
    turno(3); p[3].pos = 0; A.vai("baka"); var f1 = x3().fino; A.fai({ t: "avanti" }); A.fai({ t: "penErr", id: p[3].id, k: "baka", n: 1 }); giro(); A.vai("baka"); A.fai({ t: "disegna" }); if (x3().fino - p[3].nt !== 2) ko.push("Baka ripresa: i turni non si sommano (" + (x3().fino - p[3].nt) + ")"); A.fai({ t: "avanti" });
    p[3].pen = []; turno(3); A.vai("rima"); A.fai({ t: "avanti" }); A.fai({ t: "penErr", id: p[3].id, k: "rima", n: 1 }); if (p[3].pen[0].fino - p[3].nt !== 1) ko.push("Rima non si allunga");
    var rs0 = p[3].shot; A.fai({ t: "penErr", id: p[3].id, k: "rima" }); A.fai({ t: "annulla" }); if (p[3].shot !== rs0 || p[3].pen[0].fino - p[3].nt !== 1) ko.push("annullato l'errore di Rima resta il turno in più");
    turno(3); p[3].pos = 0; var rf0 = p[3].pen[0].fino - p[3].nt; A.vai("rima"); if (p[3].pen.length !== 1 || p[3].pen[0].fino - p[3].nt !== rf0 + 1) ko.push("Rima ripresa: i turni non si sommano (" + (p[3].pen[0].fino - p[3].nt) + ")"); if (!/un turno in più/.test(P.document.querySelector(".tabellone-carta").textContent)) ko.push("Rima: la casella non dice «un turno in più»"); A.fai({ t: "avanti" });
    // il dado: chi si chiama così, nei due versi, su tutte e due; gli altri come sempre
    function tiri(nome, via, pos) { var c = {}; p[0].nome = nome; p[0].via = via; for (var q = 0; q < 60; q++) { turno(0); p[0].pos = pos; p[0].pen = []; A.fai({ t: "tira" }); c[S.dado.v] = 1; } return Object.keys(c); }
    var B = []; P.SG_TABELLONE_MAZZI.amici.strada.forEach(function (k, j) { if (k === "baka") B.push(j + 1); });
    [0, 1].forEach(function (via) { B.forEach(function (n) { var q = via ? 61 - n : n; for (var d = 1; d <= 6; d++) if (q - d >= 0) { var u = tiri("Zio domenico", via, q - d); if (u.length !== 1 || +u[0] !== d) ko.push("verso " + via + " a " + d + ": " + u.join()); } if (tiri("Domenico", via, q).length < 5) ko.push("fermo sulla casella: il dado non è libero"); }); });
    if (tiri("Presidente", 0, B[0] - 3).length < 5 || tiri("Domenico", 0, 25).length < 5) ko.push("il dado degli altri non è libero"); p[0].nome = "Paky";
    // i suoni: ruota (tic che rallentano e la fine), carte una per una, dado, roulette mai prima dell'esito
    turno(1); p.forEach(function (x) { x.pen = []; }); P.__tabSuoni.length = 0; A.fai({ t: "tira" }); if (!await W.aspetta(function () { return S.fase === "casella"; }, 9000)) ko.push("la pedina non arriva"); var s1 = P.__tabSuoni.map(function (x) { return x[0]; }).join(); if (!/dado.*posa.*posa/.test(s1)) ko.push("suoni del dado: " + s1);
    turno(1); A.vai("cartabassa"); P.__tabSuoni.length = 0; A.fai({ t: "carteDai" }); if (!await W.aspetta(function () { return S.cas.d.cb && S.cas.d.cb.fine; }, 15000)) ko.push("le carte non finiscono"); var sc = P.__tabSuoni.filter(function (x) { return x[0] === "carta"; }).length; if (sc !== 6) ko.push("carte girate col suono: " + sc); A.fai({ t: "avanti" });
    P.__tabSuoni.length = 0; A.fai({ t: "ruota", tipo: "nomi" }); await W.aspetta(function () { return P.__tabSuoni.some(function (x) { return x[0] === "fermata"; }); }, 12000); var sr = P.__tabSuoni.filter(function (x) { return x[0] === "ruota"; }).map(function (x) { return x[1]; }); if (sr.length < 12 || !P.__tabSuoni.some(function (x) { return x[0] === "fermata"; })) ko.push("ruota: " + sr.length + " tic"); else if (sr[sr.length - 1] - sr[sr.length - 2] < sr[3] - sr[2]) ko.push("i tic non rallentano"); A.fai({ t: "ruotaChiudi" });
    A.fai({ t: "suoni" }); P.__tabSuoni.length = 0; turno(1); A.fai({ t: "tira" }); await W.aspetta(function () { return S.fase === "casella"; }, 9000); if (P.__tabSuoni.length) ko.push("spenti, suonano lo stesso"); A.fai({ t: "suoni" });
    errori(); if (ko.length) no(ko.length + ": " + ko.slice(0, 14).join(" · "));
    return "si prende, 4 → 8, uno solo, non due sullo stesso, sulla dimenticanza, sparisce · Baka +1 e un turno in più, finisce giusta, si somma · " + sr.length + " tic di ruota, 6 carte · tutto muto quando si spegne";
  } });
  // tb39 (31 dic 2026): cinque penitenze insieme sullo stesso giocatore, in 10: telefono 360x640 e 412x915, TV; ogni segno intero e toccabile
  COPIONE.aggiungi("tb39", { nome: NOME + ": cinque penitenze insieme, telefono e TV", fai: async function () {
    var ko = [], note = [];
    var Z = await X.collega(10), P = Z.P, G = Z.G, R = Z.R, S = X.S(P), p = S.players, fg = document.getElementById("tel-Giulia"), fp = document.getElementById("tel-Paky");
    function riempi() {
      p[2].nome = "Domenico"; p[2].pen = [{ k: "baka", fino: p[2].nt + 3, inizio: true }, { k: "rima", fino: p[2].nt + 1, inizio: true }, { k: "nomignolo", fino: null, nome: "Il Vichingo Biondo" }, { k: "compagno", fino: p[2].nt + 3, con: p[4].id, col: 0 }, { k: "mano", usi: 3, fino: p[2].nt + 1, inizio: true }]; p[2].jolly = 1; p[2].anti = 2;
      p[5].pen = [{ k: "fantasma", fino: p[5].nt + 1, inizio: true }, { k: "lingua", fino: p[5].nt + 2, inizio: true }, { k: "terza", fino: p[5].nt + 1, inizio: true }, { k: "baka", fino: p[5].nt + 1, inizio: true }];
      p[7].pen = [{ k: "nomignolo", fino: null, nome: "Capitan Findus" }, { k: "baka", fino: p[7].nt + 1, inizio: true }]; p.forEach(function (x, i) { x.shot = 9 + i * 5; });
    }
    function sopra(a, b) { return a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1; }
    function guarda(w, scheda, parti, segni, dove, alt) {
      [].forEach.call(w.document.querySelectorAll(scheda), function (c, i) {
        var rc = c.getBoundingClientRect(), l = [].filter.call(c.querySelectorAll(parti), function (e) { return e.offsetParent && e.textContent; }).map(function (e) { return { r: e.getBoundingClientRect(), e: e }; });
        l.forEach(function (x, a) { if (x.r.left < rc.left - 1 || x.r.right > rc.right + 1 || x.r.top < rc.top - 1 || x.r.bottom > rc.bottom - 1) ko.push(dove + " " + i + ": esce «" + x.e.textContent + "»"); if (x.e.matches(segni) && x.e.scrollWidth > x.e.clientWidth + 1) ko.push(dove + " " + i + ": tagliato «" + x.e.textContent + "»"); if (alt && x.e.matches(segni) && (x.r.height < 31 || x.r.width < 30)) ko.push(dove + ": segno piccolo " + Math.round(x.r.width) + "x" + Math.round(x.r.height)); l.forEach(function (y, b) { if (b > a && sopra(x.r, y.r)) ko.push(dove + " " + i + ": si sovrappongono «" + x.e.textContent + "» e «" + y.e.textContent + "»"); }); });
      });
    }
    for (var m of [[360, 640], [412, 915]]) {
      fg.style.width = m[0] + "px"; fg.style.height = m[1] + "px"; riempi(); P.__tabellone.fai({ t: "beve", id: p[0].id, n: 1 }); await R.scheda(1); await W.dorme(700);
      if (G.document.querySelectorAll(".tabellone-t-conto")[2].querySelectorAll(".tabellone-t-segni button").length !== 7) ko.push(m[0] + ": i segni di Domenico sono " + G.document.querySelectorAll(".tabellone-t-conto")[2].querySelectorAll(".tabellone-t-segni button").length);
      guarda(G, ".tabellone-t-conto", ".tabellone-t-cn, .tabellone-t-segni button, .tabellone-t-pm, .tabellone-t-tot", ".tabellone-t-segni button", "telefono " + m[0], true);
      // il tocco prende quel segno
      var sg = G.document.querySelectorAll(".tabellone-t-conto")[2].querySelectorAll(".tabellone-t-segni button"); for (var i = 0; i < sg.length; i++) { sg[i].scrollIntoView({ block: "center" }); var q = sg[i].getBoundingClientRect(); if (G.document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2) .closest("button") !== sg[i]) ko.push("il dito non prende " + sg[i].textContent); }
      sg[0].click(); await W.dorme(200); if (!/Ancora 4 turni/.test(G.document.querySelector(".tabellone-t-foglio").textContent)) ko.push("il foglio di Baka non dice i turni: " + G.document.querySelector(".tabellone-t-foglio").textContent.slice(0, 120)); var b0 = p[2].shot; await R.tocca(/Ha sbagliato: beve 1 e dura/); if (!await W.aspetta(function () { return p[2].shot === b0 + 1; }, 5000)) ko.push("l'errore di Baka dal telefono non arriva"); await W.dorme(300); note.push(m[0] + "x" + m[1]);
    }
    for (var tv of [[1366, 768], [1920, 1080]]) { fp.style.width = tv[0] + "px"; fp.style.height = tv[1] + "px"; riempi(); P.__tabellone.fai({ t: "beve", id: p[1].id, n: 1 }); await W.dorme(500); guarda(P, ".tabellone-riga", ".tabellone-nome, .tabellone-segno, .tabellone-pos, .tabellone-shot", ".tabellone-segno", "TV " + tv[0]); var li = P.document.querySelector(".tabellone-lista"); if (li.scrollHeight > li.clientHeight + 2) ko.push("TV " + tv[0] + ": l'elenco non ci sta (+" + (li.scrollHeight - li.clientHeight) + ")"); note.push("TV " + tv[0]); }
    // l'Anti-Totynema dal telecomando a 360x640
    fg.style.width = "360px"; fg.style.height = "640px"; fp.style.width = "1366px"; fp.style.height = "768px"; await R.scheda(0); p[0].anti = 1; p[2].anti = 1; S.fase = "tira"; S.turno = 6; b0 = p[6].shot; P.__tabellone.vai("retegui"); await W.dorme(700); var f = R.fuori("la sfida"); if (f) ko.push("il telefono scorre con due Anti-Totynema: " + f);
    await R.tocca(/Anti-Totynema di Domenico/); if (R.fuori("i nomi")) ko.push("i nomi scorrono"); await R.tocca(new RegExp("^" + p[6].nome)); if (!await W.aspetta(function () { return p[2].anti === 0; }, 5000)) ko.push("dal telefono non si usa"); await R.tocca(/^Avanti/); if (!await W.aspetta(function () { return p[6].shot === b0 + 8; }, 5000)) ko.push("dal telefono non raddoppia: +" + (p[6].shot - b0));
    errori(); if (ko.length) no(ko.length + ": " + ko.slice(0, 14).join(" · ")); return "5 penitenze più Totynema e Anti-Totynema: interi e toccabili a " + note.join(", ") + "; Anti-Totynema dal telecomando 4 → 8";
  } });
  // tb32 (30 dic 2026): partita intera in 9 sulla TV grande, coi guai della serata in mezzo: telefono ricaricato, spento a lungo, cambiato, computer ricaricato
  [["tb32", 9, [412, 915]], ["tb40", 10, [360, 640]]].forEach(function (QU) { COPIONE.aggiungi(QU[0], { nome: NOME + ": partita intera in " + QU[1] + " coi guai della serata", fai: async function () {
    var Z = await X.collega(QU[1], QU[2], [1920, 1080]), P = Z.P, G = Z.G, R = Z.R, chiT = "Giulia", tiri = 0, fermo = 0, n = 0, kk = 0, fatti = {}, ko = [], cas = {};
    function foto() { var s = X.S(P); return JSON.stringify([s.turno, s.giri, s.fase, s.cas && [s.cas.k, s.cas.d], s.players.map(function (p) { return [p.id, p.nome, p.pos, p.shot, p.via, p.pen, p.jolly]; })]); }
    async function guaio(nome, fn) { if (fatti[nome]) return; fatti[nome] = 1; await W.dorme(700); var a = foto(); await fn(); await W.dorme(600); var b = foto(); if (a !== b) ko.push(nome + ": la partita è cambiata " + a.slice(0, 200) + " → " + b.slice(0, 200)); fermo = 0; }
    function pronto() { return W.aspetta(function () { return R.tasti().length > 0 && R.q(".tabellone-t-tab"); }, 40000); }
    var modi = {}, gridi = 0, gk = 0, senza = 0, buio = 0;
    while (X.S(P).fase !== "fine") {
      var S = X.S(P); if (S.grido && S.grido.k !== gk) { gk = S.grido.k; gridi++; } await W.dorme(110); if (++fermo > 160) no("fermo in fase " + S.fase + (S.cas ? " su " + S.cas.k : "") + " («" + T(G).slice(0, 200) + "»)");
      X.contiGiusti(P, ko); if (S.cas && S.cas.k === "cartabassa") { if (S.cas.d.cb) modi.computer = 1; if (S.cas.d.mz && S.cas.d.mz.fine) modi.mazzo = 1; }
      if (S.fase === "tira" && (tiri === 3 || tiri === 5) && !fatti["carta" + tiri]) { fatti["carta" + tiri] = 1; P.__tabellone.vai("cartabassa"); await W.dorme(300); await R.tocca(tiri === 3 ? /Le pesca il computer/ : /Abbiamo un mazzo/); kk = S.cas.kk; n = 0; fermo = 0; continue; }
      if (S.fase === "cammina") continue;
      if (S.fase === "tira" && tiri >= 8) await guaio("telefono ricaricato", async function () { G = await W.ricarica(chiT); R = X.remoto(G); if (!await pronto()) no("ricaricato, il telefono non rientra"); });
      if (S.fase === "casella" && tiri >= 16 && !(S.cas.d.rr || S.cas.d.cb)) await guaio("telefono spento a lungo", async function () { W.spegni(chiT); if (!await W.aspetta(function () { return !X.S(P).com.from; }, 40000)) ko.push("la TV non si accorge del telefono spento"); W.riaccendi(chiT); if (!await pronto()) no("riacceso, il telefono non rientra"); });
      if (S.fase === "casella" && tiri >= 24 && S.cas.k !== "ruota" && !(S.cas.d.rr || S.cas.d.cb || S.cas.d.gl || S.cas.d.nr || S.cas.d.giro || S.cas.d.te)) await guaio("computer ricaricato con la casella aperta", async function () {
        clearInterval(W.__autoConferma); W.__autoConferma = null; W.__siFermo = true; P = await W.ricarica("Paky"); (await W.aspetta(function () { return tessera(P); }, 9000)).click(); await X.gente(P, ["Paky", "Giulia"]);   // (bastano due nomi qualunque: si riprende quella salvata)
        var rp = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (x) { return /Riprendi/.test(x.textContent) && !x.disabled; }); }, 6000); if (!rp) no("non chiede di riprendere"); rp.click(); await W.dorme(300); if (COPIONE.aiuti && COPIONE.aiuti.riprendiSiDaSolo) COPIONE.aiuti.riprendiSiDaSolo();
        P.SG.computer = function () { return true; }; if (!await W.aspetta(function () { var s = X.S(P); return s.com && s.com.from; }, 30000) || !await pronto()) no("dopo la ricarica del computer il telefono non rientra"); });
      if (X.S(P).fase === "tira" && tiri >= 34) await guaio("telefono cambiato", async function () { var L = await W.apriTel("Luca", { x: 1100, hash: "gioco=tabellone&tv=" + Z.cod }), R2 = X.remoto(L); await R2.tocca(/Prendilo tu/, 15000); G = L; R = R2; chiT = "Luca"; if (!await pronto()) no("il telefono nuovo non comanda"); });
      S = X.S(P); if (S.fase === "tira") { var d = R.q(".tabellone-t-dado"); if (d && !d.disabled) { d.click(); tiri++; fermo = 0; } continue; }
      if (S.cas && S.fase === "casella" && !S.cas.d.ritiro && ![].some.call(P.document.querySelectorAll(".tabellone-carta .tabellone-stato"), function (x) { return x.offsetHeight > 10; })) { if (++buio === 14) ko.push("sulla TV manca la scritta su " + S.cas.k); } else buio = 0; if (S.segn && !G.document.querySelector(".tabellone-stato") && R.trova(/Tira il dado/) && S.fase === "tira") senza++;
      var c = S.cas; if (!c) continue; if (c.kk !== kk) { kk = c.kk; n = 0; cas[c.k] = 1; await W.dorme(250); }
      var f = R.fuori(c.k); if (f && ko.indexOf(f) < 0) ko.push(f); X.tastiTv(P).forEach(function (t) { ko.push("tasto sulla TV: " + t); });
      var l = R.tasti().filter(function (b) { return !/Avanti|Annulla|rime|Salta|Un'altra parola|▶ La sfida|Fine partita|scrivi il nomignolo|✅/.test(b.textContent); }), av = R.trova(/Avanti|▶ La sfida|Fine partita|✅/);
      if (l.length && (n < (c.k === "voto" || c.k === "democrazia" ? 27 : 7) || !av)) { n++; l[Math.floor(Math.random() * Math.min(l.length, 6))].click(); fermo = 0; await W.dorme(120); } else if (av) { av.click(); fermo = 0; await W.dorme(120); }
    }
    if (!await W.aspetta(function () { return R.trova(/Chiudi la partita/); }, 6000)) no("alla fine manca «Chiudi la partita» sul telefono"); errori(); if (!modi.computer || !modi.mazzo) ko.push("Carta bassa provata solo così: " + Object.keys(modi)); if (Object.keys(fatti).length !== 6) ko.push("guai provati: " + Object.keys(fatti).join(", ")); if (ko.length) no(ko.slice(0, 6).join(" · "));
    if (senza > 8) no("sul telefono manca la scritta, volte " + senza); return tiri + " tiri, " + Object.keys(cas).length + " sfide; Anti-Totynema usate " + gridi + ", la fine: «" + (P.document.querySelector(".tabellone-velo").textContent.match(/^.*?!/) || [""])[0].slice(0, 80) + "»; in mezzo: " + Object.keys(fatti).join(", ");
  } }); });


  // ===== 28 dic 2026: la sera di Capodanno (togliere e aggiungere a metà, Left or right per tutto il tavolo, partite intere) =====
  // tb21: chi se ne va (di turno con la casella aperta, compagno di bevute, avversario, votante, pedina che cammina) e chi arriva
  COPIONE.aggiungi("tb21", { nome: NOME + ": togliere e aggiungere un giocatore a metà", fai: async function () {
    var P = await X.apri(8), A = P.__tabellone, S = X.S(P), id = S.players.map(function (p) { return p.id; });
    // dai tasti veri: Paky è di turno con la casella aperta e se ne va (la prova tocca la conferma)
    A.vai(9); await W.dorme(300);
    A.fai({ t: "avanti" }); A.vai(2); A.fai({ t: "compagno", id: id[4] }); A.fai({ t: "avanti" });   // Giulia ha Sara… come compagno
    if (S.turno !== 2) no("il turno non è al terzo");
    P.document.querySelector(".tabellone-genteb").click(); await W.dorme(200);
    var via = [].find.call(P.document.querySelectorAll(".tabellone-gente .via"), function (b) { return b.textContent.indexOf(S.players[2].nome) >= 0; });
    if (!via) no("nel menu «Chi va, chi arriva» manca il terzo"); via.click();
    var si = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (b) { return /^Togli/.test(b.textContent) && !b.disabled; }); }, 4000);
    if (si) si.click();   // (se la conferma l'ha già premuta il telefono finto va bene lo stesso)
    if (!await W.aspetta(function () { return S.players.length === 7; }, 4000)) no("il giocatore non sparisce");
    if (S.fase !== "tira" || S.players[S.turno].id !== id[3]) no("se ne va chi è di turno: doveva toccare al prossimo");
    if (P.document.querySelectorAll(".tabellone-riga").length !== 7 || P.document.querySelectorAll(".tabellone-pedina").length !== 7) no("riga o pedina di chi se n'è andato ancora a schermo");
    // il compagno di bevute se ne va: la penitenza di Giulia si chiude
    A.fai({ t: "togli", id: id[4] });
    if (S.players.some(function (p) { return p.pen.some(function (x) { return x.k === "compagno"; }); })) no("il compagno se n'è andato ma la penitenza resta");
    // di turno, casella aperta
    A.vai(9); await W.dorme(200); A.fai({ t: "togli", id: id[3] }); await W.dorme(200);
    if (S.cas || S.fase !== "tira" || X.carta(P)) no("la casella di chi se n'è andato resta aperta");
    // mentre la pedina cammina
    var chi = S.players[S.turno].id; P.document.querySelector(".tabellone-tira").click(); await W.dorme(1100); A.fai({ t: "togli", id: chi }); await W.dorme(2500);
    if (S.fase !== "tira" || S.players.length !== 4) no("tolto mentre camminava: fase " + S.fase);
    // voto segreto: chi aveva votato lui rivota, il voto si può chiudere
    A.vai(42); await W.dorme(200); var altri = S.players.filter(function (p, i) { return i !== S.turno; });
    A.fai({ t: "vota", da: S.cas.chi, per: altri[0].id }); A.fai({ t: "vota", da: altri[0].id, per: altri[1].id }); A.fai({ t: "togli", id: altri[0].id }); await W.dorme(200);
    if (Object.keys(S.cas.d.voti).length) no("restano voti di (o per) chi se n'è andato");
    A.fai({ t: "avanti" });
    // la serenata: la ruota coi nomi si rigira
    A.vai(14); A.fai({ t: "serenata" }); var fuori = S.players.filter(function (p) { return p.id !== S.cas.chi; })[0].id;
    // chi arriva: dal menu, col nome scritto
    P.document.querySelector(".tabellone-genteb").click(); await W.dorme(150);
    var c = P.document.querySelector(".tabellone-campo"); c.value = "Zia Pina"; P.document.querySelector(".tabellone-aggiungi button").click(); await W.dorme(200);
    var z = S.players[S.players.length - 1]; if (z.nome !== "Zia Pina" || S.players.length !== 4 || id.indexOf(z.id) >= 0) no("chi arriva non è in partita, o ha il posto di un altro");
    if (A.fai({ t: "aggiungi", nome: "zia pina" }), S.players.length !== 4) no("due col nome uguale");
    A.fai({ t: "togli", id: fuori }); await W.dorme(200);
    if (S.cas.d.giro) no("la ruota della Serenata ha ancora chi se n'è andato"); A.fai({ t: "avanti" });
    for (var g = 0; g < 6; g++) { A.fai({ t: "tira" }); await W.aspetta(function () { return S.fase === "casella"; }, 6000); A.fai({ t: "avanti" }); }
    A.fai({ t: "togli", id: S.players[0].id }); A.fai({ t: "togli", id: S.players[0].id }); if (S.players.length !== 2) no("sotto 2 giocatori non si deve scendere");
    // ricarico: i nomi non sono più quelli di partenza, la partita si ritrova
    var nomi = S.players.map(function (p) { return p.nome + p.pos + "/" + p.shot; }).join("|");
    clearInterval(W.__autoConferma); W.__autoConferma = null; W.__siFermo = true;
    P = await W.ricarica("Paky"); var ts = await W.aspetta(function () { return tessera(P); }, 8000); ts.click(); await X.gente(P, ["Paky", "Giulia", "Luca"]);
    var rp = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".conferma-sfondo button"), function (x) { return /Riprendi/.test(x.textContent) && !x.disabled; }); }, 6000);
    if (!rp) no("con la gente cambiata non chiede di riprendere"); rp.click(); await W.dorme(500);
    if (COPIONE.aiuti && COPIONE.aiuti.riprendiSiDaSolo) COPIONE.aiuti.riprendiSiDaSolo();
    var ora = X.S(P).players.map(function (p) { return p.nome + p.pos + "/" + p.shot; }).join("|"); if (ora !== nomi) no("dopo la ripresa: " + ora + " invece di " + nomi);
    errori();
    return "via di turno, compagno, casella aperta, pedina che cammina, votante, ruota · Zia Pina entra · mai sotto 2 · ricarica: " + ora;
  } });

  // tb22: Left or right per tutto il tavolo, beve solo il lato della ruota
  COPIONE.aggiungi("tb22", { nome: NOME + ": Left or right, un lato beve e l'altro no", fai: async function () {
    var P = await X.apri(8), A = P.__tabellone, S = X.S(P), visti = {};
    for (var g = 0; g < 6; g++) {
      A.vai(g % 2 ? 51 : 65); await W.dorme(250);
      var b = P.document.querySelectorAll(".tabellone-latob"); if (b.length !== 2) no("mancano i due lati");
      b[1].querySelectorAll("button")[0].click(); await W.dorme(80); P.document.querySelectorAll(".tabellone-latob")[1].querySelectorAll("button")[1].click(); await W.dorme(80);
      var sin = S.players.filter(function (p) { return (S.cas.d.lati || {})[p.id] === "s"; }).map(function (p) { return p.id; }); if (sin.length !== 2) no("a sinistra dovevano essere in 2, sono " + sin.length);
      var prima = {}; S.players.forEach(function (p) { prima[p.id] = p.shot; });
      X.tasto(P, /Gira la ruota/).click();
      if (!await W.aspetta(function () { return S.cas.d.esito; }, 12000)) no("la ruota non finisce"); await W.dorme(100);
      var des = S.cas.d.gl.v; visti[des] = 1;
      S.players.forEach(function (p) { var deve = (sin.indexOf(p.id) >= 0) === !des ? 1 : 0; if (p.shot - prima[p.id] !== deve) no(p.nome + " ha bevuto " + (p.shot - prima[p.id]) + " invece di " + deve); });
      if (X.tasto(P, /Segna:/)) no("si può segnare due volte");
      P.document.querySelector(".tabellone-avanti").click(); await W.dorme(80);
    }
    errori();
    for (var q = 0; q < 60; q++) { A.vai(51); A.fai({ t: "leftright" }); visti[S.cas.d.gl.v] = (visti[S.cas.d.gl.v] || 0) + 1; A.fai({ t: "avanti" }); }
    if (!(visti[0] > 12) || !(visti[1] > 12)) no("i due lati non escono alla pari: " + JSON.stringify(visti));
    return "6 giri in 8: beve solo il lato uscito · su altre 60: sinistra " + visti[0] + ", destra " + visti[1];
  } });

  // tb23 / tb24: partita intera in 8 e in 10 toccando DAVVERO i tasti di ogni sfida (non solo «Avanti»): nessuna casella blocca
  [["tb23", 8], ["tb24", 10]].forEach(function (z) {
    COPIONE.aggiungi(z[0], { nome: NOME + ": partita intera in " + z[1] + " facendo ogni sfida", fai: async function () {
      var P = await X.apri(z[1]), S = X.S(P), turni = 0, cas = {}, kk = 0, tocchi = 0, t0 = Date.now(), fermo = 0, vh = P.innerHeight, fuori = {};
      while (S.fase !== "fine" && turni < 900) {
        if (S.fase === "tira") { P.document.querySelector(".tabellone-tira").click(); turni++; fermo = 0; }
        else if (S.fase === "casella" && X.carta(P)) {
          var c = S.cas; if (c.kk !== kk) { kk = c.kk; tocchi = 0; cas[c.k] = (cas[c.k] || 0) + 1; }
          var av = P.document.querySelector(".tabellone-avanti"); if (!av || av.getBoundingClientRect().bottom > vh + 1) fuori[c.k] = 1;
          var l = [].filter.call(P.document.querySelectorAll(".tabellone-c-widget button"), function (b) { return !b.disabled && !/Apri il gioco delle rime|Rifai|Salta|Un'altra parola/.test(b.textContent); });
          if (l.length && tocchi < (c.k === "voto" || c.k === "democrazia" ? 3 * z[1] : 9)) { tocchi++; l[Math.floor(Math.random() * Math.min(l.length, 6))].click(); }
          else if (av) av.click();
          fermo = 0;
        } else if (++fermo > 120) no("fermo in fase " + S.fase + (S.cas ? " su " + S.cas.k : ""));
        await W.dorme(90);
      }
      if (S.fase !== "fine") no("la partita non finisce in " + turni + " tiri");
      errori();
      if (Object.keys(fuori).length) no("«Avanti» fuori schermo: " + Object.keys(fuori).join(", "));
      return turni + " tiri, " + Object.keys(cas).length + " sfide diverse, nessun blocco, nessun errore";
    } });
  });

  // tb25: «Chiudiamo qui» (la mezzanotte): vince chi è più avanti, a pari casella chi ci è arrivato prima (non il primo della lista)
  COPIONE.aggiungi("tb25", { nome: NOME + ": «Chiudiamo qui», a parità vince chi è arrivato prima", fai: async function () {
    var P = await X.apri(4), A = P.__tabellone, S = X.S(P), id = S.players.map(function (p) { return p.id; });
    A.fai({ t: "sposta", id: id[2], d: 20 }); A.fai({ t: "sposta", id: id[0], d: 20 }); A.fai({ t: "sposta", id: id[1], d: 12 });
    clearInterval(W.__autoConferma); W.__autoConferma = null; W.__siFermo = true;
    P.document.querySelector(".tabellone-fine").click();
    if (!await W.aspetta(function () { return /A pari casella/.test(T(P)); }, 3000)) no("non chiede conferma");
    if (S.fase === "fine") no("finisce senza conferma");
    if (!await W.aspetta(function () { return W.clicca(P, /^Chiudi$/, ".conferma-sfondo button"); }, 4000)) no("manca «Chiudi»");
    if (!await W.aspetta(function () { return S.fase === "fine"; }, 3000)) no("non finisce");
    if (S.arrivato !== id[2]) no("a pari casella vince " + S.arrivato + " invece di chi ci è arrivato prima");
    W.clicca(P, /Torna al tabellone/, ".tabellone-velo button"); await W.dorme(200); if (S.fase !== "tira") no("«Torna al tabellone» non torna");
    if (COPIONE.aiuti && COPIONE.aiuti.riprendiSiDaSolo) COPIONE.aiuti.riprendiSiDaSolo();
    errori(); return "conferma, poi vince chi è arrivato prima sulla stessa casella; si può tornare indietro";
  } });

  // tb26: La Mano de Dios (tre volte, fino al suo turno) e Zona Cesarini (una volta, la sfida di un altro vale doppio)
  COPIONE.aggiungi("tb26", { nome: NOME + ": La Mano de Dios e Zona Cesarini", fai: async function () {
    var P = await X.apri(4), A = P.__tabellone, S = X.S(P), p = S.players, C = P.SG_TABELLONE_MAZZI.amici.caselle, re = +Object.keys(C).filter(function (k) { return C[k] === "retegui"; })[0], cs = +Object.keys(C).filter(function (k) { return C[k] === "casa"; })[1];
    C[5] = "mano"; C[25] = "cesarini";
    function sh() { return p.map(function (x) { return x.shot; }).join(); }
    A.vai(5); await W.dorme(250); if (!/La Mano de Dios/.test(await X.cartaTx(P))) no("la casella non si apre"); A.fai({ t: "avanti" });
    A.vai(25); await W.dorme(200); A.fai({ t: "avanti" });   // Giulia si tiene la Cesarini
    var r = P.document.querySelectorAll(".tabellone-riga"); if (!/✋🏼×3/.test(r[0].textContent) || !/⏱️/.test(r[1].textContent)) no("mancano i segni sotto i nomi");
    A.vai(re); await W.dorme(250);   // Luca: 4 shottini
    [].find.call(r[0].querySelectorAll(".tabellone-segno"), function (x) { return /✋🏼/.test(x.textContent); }).click(); await W.dorme(100);
    [].find.call(P.document.querySelectorAll(".tabellone-menu.su .tabellone-voce"), function (x) { return x.textContent.indexOf(p[3].nome) >= 0; }).click();
    if (sh() !== "0,0,4,1") no("Mano: " + sh());
    if (sh() !== "0,0,4,1") no("Re te gui: " + sh());
    var ce = X.tasto(P, /Cesarini!/); if (!ce) no("manca il tasto di Giulia"); ce.click(); await W.dorme(100);
    if (p[2].shot !== 8) no("raddoppio di quelli già segnati: " + sh());
    A.fai({ t: "beve", id: p[2].id, n: 1 }); if (p[2].shot !== 10) no("dopo Cesarini un tocco deve valere 2: " + sh());
    if (p[1].cesarini) no("la Cesarini non si è consumata"); if (X.tasto(P, /Cesarini!/)) no("il tasto c'è ancora");
    A.fai({ t: "annulla" }); if (p[2].shot !== 8) no("annulla dopo il raddoppio: " + sh()); A.fai({ t: "avanti" });
    var pr = p.map(function (x) { return x.shot; }); A.vai(cs); p.forEach(function (x, k) { if (x.shot - pr[k] !== 1) no("la sfida dopo vale ancora doppio"); });
    A.fai({ t: "mano", id: p[0].id, chi: p[1].id }); if (p[0].pen[0].usi !== 1) no("usi: " + p[0].pen[0].usi);
    A.fai({ t: "avanti" }); if (S.turno !== 0 || p[0].pen.length) no("al suo turno la Mano deve sparire");
    errori(); return "✋🏼 tre volte e sparisce al suo turno · ⏱️ raddoppia anche il già segnato, una volta sola, poi tutto normale";
  } });

  // tb27: Guglielmo Tell (la ruota sceglie il bersaglio, tre tappi) e Roulette Russa (niente spoiler mentre gira, colpo, fermata, shottini da dare)
  COPIONE.aggiungi("tb27", { nome: NOME + ": Guglielmo Tell e Roulette Russa", fai: async function () {
    var P = await X.apri(4), A = P.__tabellone, S = X.S(P), p = S.players, C = P.SG_TABELLONE_MAZZI.amici.caselle; C[5] = "tell"; C[25] = "roulette"; A.rouletteNuova(false);   // (qui la roulette di prima, spenta: la nuova è in tb34)
    function sh() { return p.map(function (x) { return x.shot; }).join(); }
    function carta() { return P.document.querySelector(".tabellone-carta"); }
    async function premi(re, ms) { var b = await W.aspetta(function () { var x = X.tasto(P, re); return x && !x.disabled ? x : null; }, ms || 4000); if (!b) no("manca il tasto " + re + " · " + carta().textContent.slice(-200)); b.click(); await W.dorme(60); }
    A.vai(5); await premi(/Gira la ruota/); var te = S.cas.d.te, b = te.voci[te.v]; if (b === p[0].id) no("il bersaglio è chi tira");
    if (X.tasto(P, /Caduto/)) no("il nome si sa prima che la ruota si fermi");
    await premi(/^🎯 Caduto/, 9000); await premi(/^❌ Non cade/); await premi(/^❌ Non cade/); await W.dorme(100);
    var pb = p.filter(function (x) { return x.id === b; })[0]; if (pb.shot !== 1 || p[0].shot !== 2 || X.tasto(P, /Caduto/)) no("tre tappi: " + sh());
    A.fai({ t: "avanti" }); if (S.turno !== 1) no("non passa il turno");
    // Giulia: due clic a vuoto, poi si ferma e li dà
    A.vai(25); await W.dorme(150); p.forEach(function (x) { x.shot = 0; });
    var foto = [];
    async function grilletto(colpo) {
      await premi(/grilletto/); S.cas.d.rr.colpo = colpo; await W.dorme(250);
      foto.push(carta().textContent.replace(/\d+/g, "#") + "|" + carta().querySelector(".tabellone-tamburo svg").innerHTML.split("<circle").length + "|" + sh());
      A.fai({ t: "avanti" }); if (S.fase !== "casella") no("si può scappare mentre il tamburo gira");
      if (!await W.aspetta(function () { return !S.cas.d.rr.attesa; }, 6000)) no("il tamburo non si ferma");
    }
    await grilletto(6); await grilletto(6); await premi(/Mi fermo/);
    A.fai({ t: "avanti" }); if (S.turno !== 1) no("si va avanti con shottini ancora da dare");
    var nb = [].filter.call(carta().querySelectorAll(".tabellone-nb"), function (x) { return x.textContent.indexOf(p[3].nome) >= 0; })[0]; nb.click(); await W.dorme(60);
    A.fai({ t: "annulla" }); if (sh() !== "0,0,0,0" || S.cas.d.rr.dati.length) no("annulla non rimette lo shottino tra quelli da dare");
    A.fai({ t: "roulettaDai", id: p[3].id }); A.fai({ t: "roulettaDai", id: p[2].id }); A.fai({ t: "roulettaDai", id: p[2].id });
    if (sh() !== "0,0,1,1") no("dati: " + sh()); A.fai({ t: "avanti" }); if (S.turno !== 2) no("non passa il turno dopo la roulette");
    // Luca: due a vuoto e al terzo il colpo: ne beve 2; mentre gira niente deve dirlo
    A.vai(25); await W.dorme(150); p.forEach(function (x) { x.shot = 0; }); foto = [];
    await grilletto(6); await grilletto(6); var primaB = foto[1]; await grilletto(3);
    if (foto[2] !== primaB) no("SPOILER mentre gira:\n" + primaB + "\n" + foto[2]);
    if (sh() !== "0,0,2,0" || !/BANG/.test(carta().textContent)) no("colpo: " + sh()); A.fai({ t: "avanti" });
    // Marco: cinque di fila, si ferma da solo; e col colpo al primo beve 1
    A.vai(25); await W.dorme(150); p.forEach(function (x) { x.shot = 0; }); for (var g = 0; g < 5; g++) await grilletto(6);
    if (S.cas.d.rr.fine !== "salvo" || X.tasto(P, /grilletto/)) no("dopo cinque non si ferma"); for (g = 0; g < 5; g++) A.fai({ t: "roulettaDai", id: p[0].id });
    if (p[0].shot !== 5) no("cinque: " + sh()); A.fai({ t: "avanti" });
    A.vai(25); await W.dorme(150); p.forEach(function (x) { x.shot = 0; }); await grilletto(1); if (sh() !== "1,0,0,0") no("colpo al primo: " + sh());
    errori(); return "🍎 ruota, 3 tappi, conti giusti · 🔫 mentre gira tutto uguale, colpo = beve gli accumulati, fermata = li dà, 5 = salvo, annulla ok";
  } });
})();
