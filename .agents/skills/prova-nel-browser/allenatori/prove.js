// 🏆 PROVE DELLA CLASSIFICA DEGLI ALLENATORI (19 dic 2026, js/cuore/allenatori.js). Profili e schede pubbliche FINTI (BR.pubblici).
// Uso: prova.js --carica allenatori/prove.js --prova al1,al2,al3,al4,al5
// al1: (SUPERATA il 20 dic 2026: la classifica è aperta a tutti, ora fallisce di proposito; al suo posto al9) un amico qualsiasi (non IL PAPPONE): tutto come prima: «Classifica» = la classifica dei trofei, niente riga in «Come giocate?»
//      della Mini Asta, partita() non fa niente (niente punti, niente scheda, niente foglio), niente grado nel «join».
// al2: IL PAPPONE: i punti a fine partita (1° = +40), la stessa partita due volte NON dà punti doppi, la scheda pubblica giusta,
//      il foglio dello svelamento; due vittorie = promosso in Seconda Categoria (svelamento «Promosso»); l'ultimo posto in Terza non va sotto 0.
// al3: le protezioni e il mese: fino a Prima Categoria non si scende; dopo una promozione 3 partite senza scendere; in Serie C si scende;
//      il mese nuovo riparte due gradini più giù (Serie A → Serie C, con i punti della soglia).
// al4: la pagina «Classifica» di IL PAPPONE con 70 allenatori finti: i primi 50, io più giù col mio posto, i numeri impossibili scartati,
//      l'albo d'oro del mese prima, la scheda dei gradini; niente fuori di lato.
// al5: (solo foto) la pagina a 360x640 (la lista: il podio è stato scartato il 19 dic) e lo svelamento di una promozione.
// al9: aperta a tutti (20 dic 2026): un amico qualsiasi vede la pagina vuota il primo giorno, la riga in «Come giocate?», prende i punti, niente avviso di Firebase.
// al6: la regola di Firebase contro chi bara (copiata in JS da `regolaAl`, uguale al testo VERO pubblicato il 20 dic 2026 in docs/giochi/astafanta-classifica.md: create → alNuova, update → alVa):
//      le partite vere passano tutte (anche il mese nuovo, la prima volta, il 3° a 0 punti), una vittoria troppo vicina è rifiutata e
//      si sistema da sola alla partita dopo (e IL PAPPONE vede l'avviso ⚠️ finché non passa), le altre scritture della scheda passano
//      tutte, i trucchi no (99.999 punti, +201, l'ora finta, senza l'ora, l'ora tolta).
// al20: (22 dic 2026) cambia il mese: il podio di dicembre resta lo stesso anche se chi c'era sopra rigioca a gennaio e a febbraio; dati di prima
//      della correzione, regola di Firebase accesa, numeri finti, l'ospite.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  var PAPPONE = { nome: "IL PAPPONE", uid: "finto-pappone" };
  async function apri(nome, prof, x) {
    var w = await W.apriTel(nome, { x: x || 0, profilo: prof });
    if (!await W.aspetta(function () { return w.document.querySelector(".home") && w.SGCuore && w.SGCuore.allenatori; }, 12000)) no(nome + ": la home non arriva");
    w.__pgClassifica = false;   // (27 dic 2026: qui solo persone; coi personaggi le prove sono in personaggi/prove.js)
    return w;
  }
  function errori(w) { return (w.__err || []).filter(function (e) { return !/ResizeObserver/.test(e); }); }
  var NOMI = ["Gianluca", "Martina", "Ciro", "Sofia", "Tonino", "Bea", "Mimmo", "Giada", "Rocco", "Ilaria", "Salvo", "Chiara", "Peppe", "Alessia", "Franco", "Noemi", "Dario", "Vale", "Nico", "Fede",
    "Totò", "Rita", "Enzo", "Laura", "Michele", "Sara", "Gigi", "Marta", "Pino", "Elisa", "Bruno", "Anna", "Lello", "Giulia", "Raffa", "Cate", "Ugo", "Lucia", "Max", "Irene",
    "Teo", "Paola", "Ale", "Debora", "Vito", "Carla", "Sandro", "Lina", "Mattia", "Erica", "Leo", "Nadia", "Fabio", "Greta", "Andrea", "Silvia", "Kekko", "Viola", "Tommy", "Roby",
    "Cesare", "Dora", "Ivan", "Flavia", "Gino", "Agata", "Luca", "Pia", "Bobo", "Zoe"];
  var EMO = ["🦊", "🐯", "🦁", "🐼", "🐸", "🐙", "🦄", "🐲", "🦉", "🐺", "🦖", "🐬", "🐝", "🦩", "🐧", "🦋"];
  // le schede pubbliche finte del mese (punti dal più alto), più una che bara
  function riempi(w, quanti, mese) {
    var M = w.SGCuore.allenatori._.numMese(mese), B = W.BR; B.pubblici = B.pubblici || {};
    Object.keys(B.pubblici).forEach(function (k) { if (/^finto-al-/.test(k)) delete B.pubblici[k]; });
    for (var i = 0; i < quanti; i++) {
      var p = Math.max(0, Math.round(1620 - i * 23 - (i % 3) * 4)), n = Math.max(1, Math.ceil(p / 28) + 3);
      var G = w.SGGettone, c = G && G.COLORI ? [G.COLORI[i % G.COLORI.length].k, G.COLORI[(i + 6) % G.COLORI.length].k] : null;
      var d = { uid: "finto-al-" + i, nome: NOMI[i % NOMI.length], emoji: EMO[i % EMO.length], gettone: c ? { g: 1, e: EMO[i % EMO.length], c: c } : null };
      d["al_astafanta"] = M * 100000 + p; d["alx_astafanta"] = { m: M, n: n };
      B.pubblici[d.uid] = d;
    }
    B.pubblici["finto-al-bara"] = { uid: "finto-al-bara", nome: "Furbetto", emoji: "😈", al_astafanta: M * 100000 + 99000, alx_astafanta: { m: M, n: 2 } };
  }
  function mesePrima(m) { var x = m.split("-"), t = +x[0] * 12 + (+x[1] - 1) - 1; return Math.floor(t / 12) + "-" + ("0" + (t % 12 + 1)).slice(-2); }

  COPIONE.aggiungi("al1", { nome: "Un amico qualsiasi: tutto come prima (interruttore solo per IL PAPPONE)", fai: async function () {
    W.BR.pubblici = {};
    var w = await apri("Giulia1", { nome: "Giulia", uid: "finto-giulia" });
    var AL = w.SGCuore.allenatori;
    if (AL.visibile()) no("per Giulia la classifica è visibile");
    // il menu «Classifica»: la classifica dei trofei di prima
    w.SGCuore.schermataClassifica("allenatori");
    await W.dorme(500);
    if (w.document.querySelector(".cl-pagina")) no("Giulia vede la pagina nuova");
    if (!w.document.querySelector(".am-tab")) no("Giulia non vede la classifica dei trofei («" + T(w).slice(0, 120) + "»)");
    // «Come giocate?» della Mini Asta: niente riga
    var g = w.SGCuore.giochi.filter(function (x) { return x.id === "astafanta"; })[0];
    if (!g) no("manca la Mini Asta");
    w.SGCuore.schermataModo(g); await W.dorme(500);
    if (w.document.querySelector(".al-riga-modo")) no("Giulia vede la riga del grado in «Come giocate?»");
    if (!/Come giocate/.test(T(w))) no("«Come giocate?» non si apre");
    // partita(): niente
    var r = await AL.partita({ gioco: "astafanta", id: "x1", posto: 1, posti: 4 });
    await W.dorme(2900);
    if (r) no("partita() ha dato un esito a Giulia: " + JSON.stringify(r));
    if (w.document.querySelector(".al-esito")) no("Giulia vede lo svelamento");
    if (W.BR.pubblici["finto-giulia"] && W.BR.pubblici["finto-giulia"].al_astafanta != null) no("la scheda di Giulia ha i punti");
    if (AL.perJoin("astafanta") != null) no("Giulia manderebbe il grado nel join");
    if (errori(w).length) no("errori: " + errori(w).join(" | "));
    return "ok: per Giulia tutto come prima";
  } });

  COPIONE.aggiungi("al2", { nome: "IL PAPPONE: punti, niente doppi, scheda, svelamento, promozione", fai: async function () {
    W.BR.pubblici = {};
    var w = await apri("Padrone2", PAPPONE);
    var AL = w.SGCuore.allenatori, P = w.SGNube.profilo();
    delete P.allenatori; try { w.localStorage.removeItem("sg-allenatori-fatte"); } catch (e) {}
    if (!AL.visibile()) no("IL PAPPONE non la vede");
    var M = AL._.meseDi(Date.now());
    var e1 = await AL.partita({ gioco: "astafanta", id: "S1-1", posto: 1, posti: 4, attesa: 0 });
    if (!e1 || e1.delta !== 40 || e1.dopo.p !== 40 || e1.su) no("prima vittoria: " + JSON.stringify(e1));
    var e1b = await AL.partita({ gioco: "astafanta", id: "S1-1", posto: 1, posti: 4, attesa: 0 });
    if (AL.mio("astafanta").p !== 40) no("la stessa partita due volte ha dato punti doppi: " + AL.mio("astafanta").p);
    if (!e1b || e1b.dopo.p !== 40) no("la seconda chiamata non ridà lo stesso esito");
    var sc = W.BR.pubblici["finto-pappone"] || {};
    if (sc.al_astafanta !== AL._.numMese(M) * 100000 + 40) no("la scheda pubblica: " + sc.al_astafanta);
    if (!sc.alx_astafanta || sc.alx_astafanta.n !== 1) no("la scheda pubblica (partite): " + JSON.stringify(sc.alx_astafanta));
    await W.aspetta(function () { return w.document.querySelector(".al-esito"); }, 2000);
    if (!w.document.querySelector(".al-esito")) no("niente svelamento");
    await W.dorme(1800);
    if (!/\+40 punti/.test(T(w))) no("lo svelamento non dice +40: «" + (w.document.querySelector(".al-es-box") || {}).textContent + "»");
    w.document.querySelector(".al-es-chiudi").click(); await W.dorme(500);
    if (w.document.querySelector(".al-esito")) no("«Avanti» non chiude lo svelamento");
    // la seconda vittoria: 80 = Seconda Categoria
    var e2 = await AL.partita({ gioco: "astafanta", id: "S1-2", posto: 1, posti: 4, attesa: 0 });
    if (!e2 || !e2.su || e2.dopo.g !== 1) no("80 punti = promosso in Seconda: " + JSON.stringify(e2));
    await W.dorme(3400);
    var box = w.document.querySelector(".al-es-box");
    if (!box || !box.classList.contains("salito") || !/Promosso in Seconda Categoria/.test(box.textContent)) no("lo svelamento della promozione: «" + (box && box.textContent) + "»");
    w.document.querySelector(".al-es-chiudi").click(); await W.dorme(400);
    // chi esce a metà = ultimo; senza id due volte di fila = una sola
    var e3 = await AL.partita({ gioco: "astafanta", posto: 2, posti: 4, uscito: true, mostra: false });
    if (!e3 || e3.posto !== 4 || e3.delta !== 0 || e3.dopo.p !== 80) no("uscito a metà in Seconda (scudo: resta 80): " + JSON.stringify(e3));
    var e4 = await AL.partita({ gioco: "astafanta", posto: 1, posti: 4, mostra: false });
    if (e4) no("senza id, la seconda chiamata entro 2 minuti conta: " + JSON.stringify(e4));
    if (AL.mio("astafanta").n !== 3) no("le partite del mese: " + AL.mio("astafanta").n);
    // un gioco che non c'è
    if (await AL.partita({ gioco: "scopa", id: "z", posto: 1 })) no("un altro gioco dà punti");
    if (AL.perJoin("astafanta") !== 1) no("il grado nel join: " + AL.perJoin("astafanta"));
    if (errori(w).length) no("errori: " + errori(w).join(" | "));
    return "ok: +40, niente doppi, promosso in Seconda, uscito = ultimo";
  } });

  COPIONE.aggiungi("al3", { nome: "Le protezioni e il mese nuovo", fai: async function () {
    var w = await apri("Padrone3", PAPPONE);
    var AL = w.SGCuore.allenatori, P = w.SGNube.profilo(), M = AL._.meseDi(Date.now()), Mp = mesePrima(M);
    try { w.localStorage.removeItem("sg-allenatori-fatte"); } catch (e) {}
    function metti(o) { P.allenatori = { astafanta: Object.assign({ m: M, n: 5, s: 0, u: [], x: 0 }, o) }; }
    var k = 0; function gioca(posto) { return AL.partita({ gioco: "astafanta", id: "P" + (++k), posto: posto, posti: 4, mostra: false }); }
    // Terza a 0: ultimo = resta 0
    metti({ p: 0 }); var e = await gioca(4); if (e.dopo.p !== 0) no("sotto 0: " + e.dopo.p);
    // Prima Categoria (180) a 182, ultimo: −5 → 177 ma il gradino non si perde (180)
    metti({ p: 182 }); e = await gioca(4); if (e.dopo.p !== 180 || e.dopo.g !== 2 || !e.protetto) no("Prima Categoria protetta: " + JSON.stringify(e.dopo) + " " + e.protetto);
    // Serie C (720) a 725 senza scudo, ultimo: −34 → 691 = Serie D (retrocesso)
    metti({ p: 725 }); e = await gioca(4); if (!e.giu || e.dopo.p !== 691 || e.dopo.g !== 5) no("Serie C senza scudo: " + JSON.stringify(e));
    // Serie C appena raggiunta (scudo 3): ultimo → resta a 720 (protetto)
    metti({ p: 725, s: 3 }); e = await gioca(4); if (e.giu || e.dopo.p !== 720 || !e.protetto) no("Serie C con lo scudo: " + JSON.stringify(e));
    if (AL._.stato("astafanta").s !== 2) no("lo scudo non scende: " + AL._.stato("astafanta").s);
    // una promozione dà lo scudo
    metti({ p: 860 }); e = await gioca(1); if (!e.su || e.dopo.g !== 7 || AL._.stato("astafanta").s !== 3) no("promosso in Serie B con lo scudo: " + JSON.stringify(e) + " s=" + AL._.stato("astafanta").s);
    // Champions: +28 e si continua a salire; il terzo resta uguale
    metti({ p: 1500 }); e = await gioca(1); if (e.dopo.p !== 1528 || e.dopo.g !== 9) no("Champions: " + JSON.stringify(e.dopo));
    metti({ p: 1500 }); e = await gioca(3); if (e.delta !== 0) no("il terzo in Champions perde: " + e.delta);
    // il mese nuovo: Serie A (1.100) a dicembre → a gennaio Serie C (720), 0 partite
    metti({ m: Mp, p: 1100, n: 40 }); var m = AL.mio("astafanta");
    if (m.g !== 6 || m.p !== 720 || m.n !== 0) no("il mese nuovo da Serie A: " + JSON.stringify(m));
    metti({ m: Mp, p: 90, n: 4 }); m = AL.mio("astafanta"); if (m.g !== 0 || m.p !== 0) no("il mese nuovo da Seconda: " + JSON.stringify(m));
    metti({ m: mesePrima(Mp), p: 1500, n: 9 }); m = AL.mio("astafanta"); if (m.g !== 5) no("due mesi saltati da Champions (→ Serie D): " + JSON.stringify(m));
    // la prima partita del mese nuovo riparte da lì
    metti({ m: Mp, p: 1100, n: 40, u: ["vecchia"] }); e = await gioca(2);
    if (e.prima.p !== 720 || e.dopo.p !== 730 || e.mese !== M) no("prima partita del mese nuovo: " + JSON.stringify(e));
    if (errori(w).length) no("errori: " + errori(w).join(" | "));
    return "ok: le protezioni e il mese nuovo";
  } });

  async function preparaPagina(nome) {
    var w = await apri(nome, PAPPONE);
    var AL = w.SGCuore.allenatori, M = AL._.meseDi(Date.now()), Mp = mesePrima(M), P = w.SGNube.profilo();
    riempi(w, 70, M);
    // io: 455 punti (Eccellenza), 24 partite: più giù dei primi 50
    P.allenatori = { astafanta: { m: M, p: 455, n: 24, s: 0, u: [], x: 4 } };
    W.BR.pubblici["finto-pappone"] = Object.assign(W.BR.pubblici["finto-pappone"] || { uid: "finto-pappone", nome: "IL PAPPONE" }, { al_astafanta: AL._.numMese(M) * 100000 + 455, alx_astafanta: { m: AL._.numMese(M), n: 24 } });
    // l'albo del mese prima
    var Np = AL._.numMese(Mp);
    [["Gianluca", 1690, "🦊"], ["Sofia", 1610, "🦄"], ["Ciro", 1540, "🐯"], ["Rocco", 900, "🐺"]].forEach(function (x, i) {
      W.BR.pubblici["finto-albo-" + i] = { uid: "finto-albo-" + i, nome: x[0], emoji: x[2], al_astafanta: Np * 100000 + x[1], alx_astafanta: { m: Np, n: 70 } };
    });
    try { w.localStorage.removeItem("sg-allenatori-albo"); } catch (e) {}
    return w;
  }
  COPIONE.aggiungi("al4", { nome: "La pagina «Classifica» di IL PAPPONE", fai: async function () {
    var w = await preparaPagina("Padrone4");
    w.SGCuore.schermataClassifica("allenatori");
    if (!await W.aspetta(function () { return w.document.querySelectorAll(".al-riga").length >= 15; }, 6000)) no("la classifica non si riempie («" + T(w).slice(0, 160) + "»)");
    var righe = w.document.querySelectorAll(".al-lista .al-riga"), mia = w.document.querySelector(".al-riga.io");
    if (righe.length !== 15) no("righe: " + righe.length + " (10 + io con due sopra e due sotto)");
    if (/Furbetto/.test(T(w))) no("il numero impossibile non è scartato");
    if (!mia || !/IL PAPPONE/.test(mia.textContent)) no("non mi trovo");
    var pos = mia && mia.querySelector(".al-pos").textContent;
    if (!/^5\d°$/.test(pos)) no("il mio posto: " + pos);
    if (!/52° del mese/.test(w.document.querySelector(".al-mio").textContent) || !/Eccellenza/.test(w.document.querySelector(".al-mio").textContent) || !/Ti mancano 115 punti per la Serie D/.test(T(w))) no("il riquadro mio: «" + w.document.querySelector(".al-mio").textContent + "»");
    if (!w.document.querySelector(".al-scala .qui.al-g4")) no("la scala dei gradini");
    if (w.document.documentElement.scrollWidth > w.innerWidth + 1) no("la pagina va fuori di lato");
    if (w.document.querySelectorAll(".btn-primario").length !== 1) no("i tasti lampone: " + w.document.querySelectorAll(".btn-primario").length);
    // l'albo d'oro: il primo mese (dicembre 2026) non ha ancora mesi chiusi: la scritta; poi, col mese prima, i primi tre
    [].slice.call(w.document.querySelectorAll(".cl-allenatori > .cl-sw button"))[1].click();
    if (!await W.aspetta(function () { return /si comincia alla fine di/.test(T(w)); }, 4000)) no("l'albo vuoto: «" + T(w).slice(0, 200) + "»");
    var AL = w.SGCuore.allenatori, daPrima = AL._.GIOCHI.astafanta.da; AL._.GIOCHI.astafanta.da = mesePrima(AL._.meseDi(Date.now()));
    [].slice.call(w.document.querySelectorAll(".cl-allenatori > .cl-sw button"))[0].click(); await W.dorme(200);
    [].slice.call(w.document.querySelectorAll(".cl-allenatori > .cl-sw button"))[1].click();
    if (!await W.aspetta(function () { return w.document.querySelector(".al-albo"); }, 4000)) no("l'albo non si apre («" + T(w).slice(0, 160) + "»)");
    var albo = (w.document.querySelector(".al-albo") || {}).textContent || "";
    AL._.GIOCHI.astafanta.da = daPrima;
    if (!/Gianluca/.test(albo) || !/Sofia/.test(albo) || !/Ciro/.test(albo) || /Rocco/.test(albo)) no("l'albo: «" + albo + "»");
    // i gradini
    [].slice.call(w.document.querySelectorAll(".cl-allenatori > .cl-sw button"))[2].click(); await W.dorme(300);
    if (w.document.querySelectorAll(".al-gradi-riga").length !== 10 || !w.document.querySelector(".al-gradi-riga.qui")) no("la scheda dei gradini");
    // un tocco e si cambia sezione, senza rifare la schermata (22 dic 2026); tornando agli Allenatori la lista è ancora lì
    var sch0 = w.document.querySelector(".cl-pagina"), sez = [].slice.call(w.document.querySelectorAll(".cl-sezioni .am-tab"));
    if (sez.length !== 3 || !/Allenatori/.test(sez[0].textContent) || !/Record/.test(sez[1].textContent) || !/Trofei/.test(sez[2].textContent) || !sez[0].classList.contains("attiva")) no("le sezioni: " + sez.map(function (x) { return x.textContent; }).join(", "));
    w.SGNube.classificaGenerale = function () { return Promise.resolve([{ uid: "finto-t1", nome: "Rita", trofei: 9, emoji: "🦊" }]); };   // (i telefoni finti non ce l'hanno)
    sez[2].click(); if (!await W.aspetta(function () { return w.document.querySelector(".cl-trofei .am-riga.io"); }, 4000)) no("la sezione Trofei non si riempie");
    if (w.document.querySelector(".cl-pagina") !== sch0) no("cambiando sezione si è rifatta la schermata");
    sez[0].click(); if (w.document.querySelector(".cl-allenatori").hidden || !w.document.querySelector(".cl-trofei").hidden) no("tornando agli Allenatori si vede la sezione sbagliata");
    // «Come giocate?» della Mini Asta: la riga del grado
    var g = w.SGCuore.giochi.filter(function (x) { return x.id === "astafanta"; })[0];
    w.SGCuore.schermataModo(g); await W.dorme(500);
    var rm = w.document.querySelector(".al-riga-modo");
    if (!rm || !/Allenatore di Eccellenza/.test(rm.textContent) || !/115 punti/.test(rm.textContent)) no("la riga in «Come giocate?»: «" + (rm && rm.textContent) + "»");
    if (errori(w).length) no("errori: " + errori(w).join(" | "));
    return "ok: 10 + io (" + pos + "), albo, gradini, «Come giocate?»";
  } });

  COPIONE.aggiungi("al5", { nome: "(foto) La pagina e lo svelamento", fai: async function () {
    for (var pr of ["A"]) {
      var nome = "Foto" + pr, w = await preparaPagina(nome);
      W.misuraTel(nome, 360, 640, 0); await W.dorme(400);
      w.SGCuore.schermataClassifica("allenatori");
      await W.aspetta(function () { return w.document.querySelectorAll(".al-riga").length >= 10; }, 6000);
      await W.dorme(700);
      await W.scatta(nome, "proposta-" + pr);
      var sc = w.document.querySelector(".schermata .corpo, .schermata-corpo, .schermata ._contenuto") || null;
      var alta = Math.max(640, w.document.querySelector(".schermata").scrollHeight + 60);
      W.misuraTel(nome, 360, Math.min(alta, 4200), 0); await W.dorme(600); await W.scatta(nome, "proposta-" + pr + "-intera");
      W.misuraTel(nome, 360, 640, 0); await W.dorme(300);
      if (pr === "A") {
        [].slice.call(w.document.querySelectorAll(".cl-allenatori > .cl-sw button"))[2].click(); await W.dorme(400); await W.scatta(nome, "gradini");
        W.misuraTel(nome, 360, 1500, 0); await W.dorme(500); await W.scatta(nome, "gradini-intera"); W.misuraTel(nome, 360, 640, 0); await W.dorme(300);
        var g = w.SGCuore.giochi.filter(function (x) { return x.id === "astafanta"; })[0];
        w.SGCuore.schermataModo(g); await W.dorme(700); await W.scatta(nome, "come-giocate");
        // lo svelamento di una promozione: da 560 (Eccellenza) primo → 595 = Serie D
        var P = w.SGNube.profilo(), M = w.SGCuore.allenatori._.meseDi(Date.now());
        P.allenatori = { astafanta: { m: M, p: 560, n: 20, s: 0, u: [], x: 4 } };
        w.SGCuore.allenatori.partita({ gioco: "astafanta", id: "foto-1", posto: 1, posti: 4, attesa: 0 });
        await W.dorme(1500); await W.scatta(nome, "svelamento-1-punti");
        await W.dorme(2400); await W.scatta(nome, "svelamento-2-promosso");
        w.document.querySelector(".al-es-chiudi").click(); await W.dorme(400);
        P.allenatori = { astafanta: { m: M, p: 900, n: 30, s: 0, u: [], x: 7 } };
        w.SGCuore.allenatori.partita({ gioco: "astafanta", id: "foto-2", posto: 4, posti: 4, attesa: 0 });
        await W.dorme(3800); await W.scatta(nome, "svelamento-3-retrocesso");
        w.document.querySelector(".al-es-chiudi").click(); await W.dorme(400);
        // il gradino sotto il nome (saletta e attesa di «Trova la partita»): le dieci targhe con la classe vera della saletta
        var box = w.document.createElement("div"), nomi = ["Gianluca", "Martina", "Ciro", "Sofia", "Tonino", "Bea", "Mimmo", "Giada", "Rocco", "Ilaria"];
        box.style.cssText = "position:fixed;inset:0;z-index:9999;background:var(--o-fondo, #0d1230);display:grid;grid-template-columns:repeat(3,1fr);gap:18px 6px;padding:24px 8px;align-content:start";
        for (var gi = 0; gi < 10; gi++) {
          var tg = w.document.createElement("div"); tg.className = "sl-nome"; tg.style.cssText = "position:static;transform:none;opacity:1";
          tg.appendChild(w.document.createTextNode(nomi[gi])); tg.appendChild(w.SGCuore.allenatori.sottoNome(gi)); box.appendChild(tg);
        }
        w.document.body.appendChild(box); await W.dorme(600); await W.scatta(nome, "sotto-il-nome"); box.remove();
      }
      if (errori(w).length) no(nome + " errori: " + errori(w).join(" | "));
    }
    return "ok: foto fatte";
  } });

  // ---- al9: aperta a tutti (20 dic 2026): un amico qualsiasi, il primo giorno (nessuno in classifica), con pochi nomi, i suoi punti ----
  COPIONE.aggiungi("al9", { nome: "Aperta a tutti: un amico qualsiasi, classifica vuota e con pochi nomi", fai: async function () {
    W.BR.pubblici = {};
    var w = await apri("Giulia8", { nome: "Giulia", uid: "finto-giulia8" }), AL = w.SGCuore.allenatori, note = [];
    if (!AL.visibile()) no("per Giulia la classifica non si vede");
    // il primo giorno: nessuno in classifica
    w.SGCuore.schermataClassifica("allenatori"); await W.dorme(900);
    if (!w.document.querySelector(".cl-pagina")) no("Giulia non vede la pagina della classifica («" + T(w).slice(0, 120) + "»)");
    if (!w.document.querySelector(".al-vuota")) no("classifica vuota: manca la scritta («" + T(w).slice(0, 200) + "»)");
    if (/Firebase/.test(T(w))) no("Giulia vede l'avviso di Firebase");
    await W.scatta("al9-vuota", "Giulia8");
    note.push("vuota: «" + (w.document.querySelector(".al-vuota") || {}).textContent + "»");
    // «Come giocate?»: la riga del grado
    var g = w.SGCuore.giochi.filter(function (x) { return x.id === "astafanta"; })[0];
    w.SGCuore.schermataModo(g); await W.dorme(600);
    var rm = w.document.querySelector(".al-riga-modo");
    if (!rm) no("Giulia non vede la riga del grado in «Come giocate?»");
    note.push("riga: «" + rm.textContent.replace(/\s+/g, " ").trim() + "»");
    if (!/Trova la partita/.test(T(w))) no("manca «Trova la partita» in «Come giocate?»");
    if (/Firebase/.test(T(w))) no("avviso di Firebase in «Come giocate?»");
    // pochi nomi: tre allenatori finti, poi la sua partita (1ª su 4)
    riempi(w, 3, AL._.meseDi(Date.now())); delete W.BR.pubblici["finto-al-bara"];
    var r = await AL.partita({ gioco: "astafanta", id: "x8", posto: 1, posti: 4 });
    await W.dorme(3200);
    if (!r) no("partita() non ha dato un esito a Giulia");
    var sc = W.BR.pubblici["finto-giulia8"];
    if (!sc || !(sc.al_astafanta % 100000 > 0)) no("la scheda di Giulia non ha i punti: " + JSON.stringify(sc));
    note.push("dopo la vittoria: " + (sc.al_astafanta % 100000) + " punti");
    // chiudo lo svelamento se c'è, poi la pagina con pochi nomi
    var x = w.document.querySelector(".al-esito button"); if (x) x.click(); await W.dorme(400);
    w.SGCuore.schermataClassifica("allenatori"); await W.dorme(900);
    var righe = w.document.querySelectorAll(".al-riga");
    if (righe.length < 4) no("con 4 allenatori la pagina ne mostra " + righe.length + " («" + T(w).slice(0, 200) + "»)");
    if (!w.document.querySelector(".al-riga.io")) no("manca la mia riga");
    if (/Firebase/.test(T(w))) no("Giulia vede l'avviso di Firebase");
    if (AL.perJoin("astafanta") == null) no("Giulia non manda il grado nel join");
    await W.scatta("al9-pochi", "Giulia8");
    if (errori(w).length) no("errori: " + errori(w).join(" | "));
    return "ok: " + note.join(" · ") + " · righe " + righe.length;
  } });
  // ---- al12: si arriva dove si deve coi tocchi veri del menu, col profilo e da ospite (22 dic 2026) ----
  COPIONE.aggiungi("al12", { nome: "I tocchi veri: menu Classifica (trofei davanti), i propri trofei, riquadro in «Come giocate?»", fai: async function () {
    var w, chi = "", note = [];
    function menu(re) { var b = [].slice.call(w.document.querySelectorAll(".menu-sotto button")).filter(function (x) { return re.test(x.textContent); })[0]; if (!b) no(chi + "nel menu manca " + re); b.click(); }
    async function attiva(re, dove) {
      if (!await W.aspetta(function () { var a = w.document.querySelector(".cl-pagina .cl-sezioni .am-tab.attiva"); return a && re.test(a.textContent); }, 5000)) no(chi + dove + ": non si apre la sezione giusta (" + re + ") — " + T(w).slice(0, 160));
      if (w.document.querySelectorAll(".cl-corpo:not([hidden])").length !== 1) no(chi + dove + ": sezioni visibili " + w.document.querySelectorAll(".cl-corpo:not([hidden])").length);
    }
    async function giro() {
      menu(/Classifica/); await attiva(/Trofei/, "menu Classifica");
      [].slice.call(w.document.querySelectorAll(".cl-sezioni .am-tab"))[1].click(); await attiva(/Allenatori/, "sezione Allenatori");
      [].slice.call(w.document.querySelectorAll(".cl-sezioni .am-tab"))[0].click(); await attiva(/Trofei/, "sezione Trofei");
      w.document.querySelector(".cl-miei").click(); if (!await W.aspetta(function () { return !w.document.querySelector(".cl-pagina") && /Colleziona i trofei/.test(T(w)); }, 5000)) no(chi + "«I tuoi trofei» non apre i trofei di chi gioca");
      if (w.document.querySelector(".cl-sezioni")) no(chi + "nei propri trofei c'è la classifica");
      menu(/Giochi/); await W.dorme(500);
      var g = w.SGCuore.giochi.filter(function (x) { return x.id === "astafanta"; })[0];
      w.SGCuore.schermataModo(g); await W.aspetta(function () { return /Come giocate/.test(T(w)); }, 4000); await W.dorme(500);
      var rm = w.document.querySelector(".al-riga-modo");
      if (rm) { rm.click(); await attiva(/Allenatori/, "riquadro dell'allenatore"); }
      note.push(chi + (rm ? "riquadro ok" : "senza riquadro"));
      if (errori(w).length) no(chi + "errori: " + errori(w).join(" | "));
      return !!rm;
    }
    w = await preparaPagina("Padrone12"); chi = "profilo: "; if (!await giro()) no("col profilo manca il riquadro dell'allenatore");
    w = await W.apriTel("Ospite12", { x: 420, profilo: false }); chi = "ospite: ";
    if (!await W.aspetta(function () { return w.SGCuore && w.SGCuore.allenatori && w.document.querySelector("#app > *"); }, 15000)) no("l'app dell'ospite non arriva");
    w.SGNube.diventaOspite("Vale"); w.SGCuore.schermataAmici(); await W.dorme(600);
    await giro();
    return "ok: " + note.join(" · ");
  } });
  // ---- al7: i primi dieci più la mia riga, e decimo() per i Bot di «Trova la partita» (19 dic 2026) ----
  COPIONE.aggiungi("al7", { nome: "La classifica corta (dieci più me) e i punti del decimo", fai: async function () {
    function contaLetture(w) { var vera = w.SGNube.classificaCampo, c = { n: 0 }; w.SGNube.classificaCampo = function () { c.n++; return vera.apply(this, arguments); }; return c; }
    function righe(w) { return [].slice.call(w.document.querySelectorAll(".al-lista .al-riga")); }
    async function apriPagina(w) { w.SGCuore.schermataClassifica("allenatori"); if (!await W.aspetta(function () { return w.document.querySelector(".al-lista") || w.document.querySelector(".al-vuota"); }, 6000)) no("la pagina non si carica («" + T(w).slice(0, 160) + "»)"); await W.dorme(200); }
    // 1) io più giù (455 punti, 52°): dieci righe, poi staccata la mia; decimo() prima null, poi 1.413 senza far aspettare, una lettura sola
    var w = await preparaPagina("Padrone7"), AL = w.SGCuore.allenatori, M = AL._.meseDi(Date.now());
    try { w.localStorage.removeItem("sg-allenatori-decimo"); } catch (e) {}
    var c = contaLetture(w), t0 = performance.now(), d0 = AL.decimo("astafanta"), dt = performance.now() - t0;
    if (d0 !== null) no("decimo() prima che arrivi il dato: " + d0);
    if (dt > 20) no("decimo() fa aspettare: " + dt.toFixed(1) + " ms");
    if (!await W.aspetta(function () { return AL.decimo("astafanta") !== null; }, 6000)) no("decimo() non arriva mai");
    var d1 = AL.decimo("astafanta"), lett = c.n;
    if (d1 !== 1413) no("decimo(): " + d1 + " (atteso 1413)");
    for (var i = 0; i < 50; i++) AL.decimo("astafanta");
    await W.dorme(300);
    if (c.n !== lett) no("decimo() rilegge Firebase: " + lett + " → " + c.n);
    if (AL.decimo("nonesiste") !== null) no("decimo() di un gioco che non c'è");
    await apriPagina(w);
    var R = righe(w), mia = w.document.querySelector(".al-riga.io");
    if (R.length !== 15) no("righe: " + R.length + " (10 + io con due sopra e due sotto)");
    if (!w.document.querySelector(".al-lista .al-salto")) no("la mia riga non è staccata");
    if (!mia || R.indexOf(mia) !== 12 || mia.querySelector(".al-pos").textContent !== "52°") no("la mia riga: «" + (mia && mia.textContent) + "»");
    if (!/1\.413/.test(R[9].textContent) || R[9].querySelector(".al-pos").textContent !== "10°") no("il decimo: «" + R[9].textContent + "»");
    if (/iscritt|vedi tutti|Furbetto/i.test(T(w))) no("scritte di troppo: «" + T(w).slice(0, 300) + "»");
    if (errori(w).length) no("errori: " + errori(w).join(" | "));
    // 2) io tra i dieci (1.500 punti): dieci righe, io dentro, niente riga staccata
    var w2 = await preparaPagina("Padrone7b"), A2 = w2.SGCuore.allenatori, N2 = A2._.numMese(M), P2 = w2.SGNube.profilo();
    P2.allenatori = { astafanta: { m: M, p: 1500, n: 60, s: 0, u: [], x: 8 } };
    W.BR.pubblici["finto-pappone"].al_astafanta = N2 * 100000 + 1500; W.BR.pubblici["finto-pappone"].alx_astafanta = { m: N2, n: 60 };
    await apriPagina(w2);
    var R2 = righe(w2), mia2 = w2.document.querySelector(".al-riga.io");
    if (R2.length !== 10 || w2.document.querySelector(".al-salto")) no("io tra i dieci: " + R2.length + " righe" + (w2.document.querySelector(".al-salto") ? " e la riga staccata" : ""));
    if (!mia2 || mia2.querySelector(".al-pos").textContent !== "6°") no("io tra i dieci, il posto: «" + (mia2 && mia2.textContent) + "»");
    var d2 = A2.decimo("astafanta"); if (d2 !== 1428) no("decimo() con me dentro: " + d2 + " (atteso 1428)");
    if (errori(w2).length) no("errori: " + errori(w2).join(" | "));
    // 3) meno di dieci persone (4 più me): si vedono quelle che ci sono; decimo() null
    var w3 = await preparaPagina("Padrone7c"), A3 = w3.SGCuore.allenatori;
    riempi(w3, 4, M); W.BR.pubblici["finto-pappone"].al_astafanta = A3._.numMese(M) * 100000 + 455; W.BR.pubblici["finto-pappone"].alx_astafanta = { m: A3._.numMese(M), n: 24 };
    try { w3.localStorage.setItem("sg-allenatori-decimo", JSON.stringify({ astafanta: { m: M, v: 999, t: Date.now() - 3600000 } })); } catch (e) {}
    await apriPagina(w3);
    var R3 = righe(w3), mia3 = w3.document.querySelector(".al-riga.io");
    if (R3.length !== 5 || w3.document.querySelector(".al-salto") || !mia3 || mia3.querySelector(".al-pos").textContent !== "5°") no("meno di dieci: " + R3.length + " righe «" + R3.map(function (x) { return x.textContent; }).join(" | ") + "»");
    if (A3.decimo("astafanta") !== null) no("decimo() con meno di dieci: " + A3.decimo("astafanta"));
    if (errori(w3).length) no("errori: " + errori(w3).join(" | "));
    // 4) il dato vecchio del mese prima non vale
    try { w3.localStorage.setItem("sg-allenatori-decimo", JSON.stringify({ astafanta: { m: mesePrima(M), v: 777, t: Date.now() } })); } catch (e) {}
    var w4 = await apri("Padrone7d", PAPPONE), c4 = contaLetture(w4);
    if (w4.SGCuore.allenatori.decimo("astafanta") !== null) no("decimo() col dato del mese prima");
    return "ok: dieci + io (52°) con decimo 1.413 senza aspettare e con una lettura sola; io 6° tra i dieci (decimo 1.428); in cinque: cinque righe e decimo null; il mese prima non vale";
  } });

  // ---- al8 (22 dic 2026): gli stessi punti in ogni partita online, con gli amici e con chi si trova ----
  COPIONE.aggiungi("al8", { nome: "Punti uguali ovunque: la scala da 2 a 6 posti, solo l'ultimo perde, le protezioni, le scritte", fai: async function () {
    W.BR.pubblici = {}; W.BR.oraServerOff = 0;
    var w = await apri("Padrone8", PAPPONE), AL = w.SGCuore.allenatori, Pr = w.SGNube.profilo(), M = AL._.meseDi(Date.now()), k = 0;
    try { w.localStorage.removeItem("sg-allenatori-fatte"); w.localStorage.removeItem("sg-allenatori-rifiuto"); } catch (e) {}
    function metti(o) { Pr.allenatori = { astafanta: Object.assign({ m: M, n: 10, s: 0, u: [], x: 0 }, o) }; }
    function st() { return Pr.allenatori.astafanta; }
    function gioca(posto, posti, x) { return AL.partita(Object.assign({ gioco: "astafanta", id: "A" + (++k), posto: posto, posti: posti, mostra: false }, x || {})); }
    var S = { 100: { 2: [40, -5], 3: [40, 18, -5], 4: [40, 25, 10, -5], 5: [40, 29, 18, 6, -5], 6: [40, 31, 22, 13, 4, -5] },
      600: { 2: [35, -15], 3: [35, 9, -15], 4: [35, 18, 0, -15], 5: [35, 22, 9, 0, -15], 6: [35, 25, 14, 4, 0, -15] } };
    for (var p in S) for (var q in S[p]) for (var i = 0; i < S[p][q].length; i++) {
      metti({ p: +p }); var e = await gioca(i + 1, +q);
      if (!e || e.delta !== S[p][q][i] || e.amici || st().p !== +p + S[p][q][i]) no("da " + p + " punti, " + (i + 1) + "° su " + q + ": " + JSON.stringify(e));
    }
    for (var g = 0; g < 10; g++) for (var n = 2; n <= 12; n++) for (var z = 1; z < n; z++) if (AL._.puntiPer(g, z, n) < 0) no("perde anche il " + z + "° su " + n);
    metti({ p: 100 }); if ((await gioca(1, 2, { uscito: true })).delta !== -5) no("chi esce a metà in due non conta ultimo");
    metti({ p: 100 }); for (var r = 0; r < 7; r++) await gioca(1, 3); if (st().p < 345) no("dopo 5 partite al giorno non si sale più: " + st().p);
    metti({ p: 800 }); if (!((await gioca(1, 2)).delta > 0)) no("in Serie C con un amico non si sale");
    await AL.partita({ gioco: "astafanta", id: "A" + (++k), posto: 1, posti: 2, attesa: 0 }); await W.dorme(2800);
    var tx = (w.document.querySelector(".al-es-box") || {}).textContent || ""; if (!/Classifica allenatori · 1° posto/.test(tx) || /amici/i.test(tx)) no("lo svelamento: «" + tx + "»");
    await W.scatta("Padrone8", "punti-svelamento"); w.document.querySelector(".al-es-chiudi").click(); await W.dorme(400);
    AL.pagina(); await W.dorme(500); [].slice.call(w.document.querySelectorAll(".cl-allenatori > .cl-sw button"))[2].click(); await W.dorme(300); tx = T(w);   // (dal 22 dic la spiegazione è la terza scelta della pagina)
    if (!/Vale ogni partita online/.test(tx) || !/perde punti solo l'ultimo/.test(tx) || /prime 5|almeno 3|fino alla Serie D/.test(tx)) no("la spiegazione dei gradini: «" + tx.slice(0, 600) + "»");
    await W.scatta("Padrone8", "punti-gradini"); if (errori(w).length) no("errori: " + errori(w).join(" | "));
    return "ok: la scala da 2 a 6 posti, solo l'ultimo perde, nessun limite al giorno né tetto, svelamento e gradini senza la regola vecchia";
  } });

  // ---- al10: nella Mini Asta vera, in stanza privata: chi esce a metà è ultimo, se l'host chiude gli amici non perdono, da soli coi Bot niente ----
  COPIONE.aggiungi("al10", { nome: "Stanza privata in due: esco a metà = ultimo; l'host chiude = l'amico non perde; da solo coi Bot niente punti", fai: async function () {
    var chiam = [], GI = { nome: "Giulia", uid: "finto-giulia" };
    function tasto(w, re) { return [].filter.call(w.document.querySelectorAll("button"), function (b) { return !b.disabled && b.getClientRects().length && re.test((b.textContent || "").replace(/\s+/g, " ").trim()); })[0]; }
    function spia(w, chi) { var A = w.SGCuore.allenatori, o = A.partita; A.partita = function (x) { chiam.push({ chi: chi, x: JSON.parse(JSON.stringify(x)) }); return o.apply(this, arguments); }; }
    function sosp(w) { return Object.keys(JSON.parse(w.localStorage.getItem("sg-allenatori-sospese") || "{}")).length; }
    async function stanza(g, amico) {
      var P = await W.apriTel("Host" + g, { x: 0, profilo: PAPPONE }), C, G = null; spia(P, "host");
      C = await W.apriStanza(P, "Mini Asta del Fanta");
      if (amico) { G = await W.apriTel("Amica" + g, { x: 430, hash: "gioco=astafanta&stanza=" + C, profilo: GI }); spia(G, "amica"); }
      if (!await W.aspetta(function () { return ((W.vmDi(C) || {}).giocatori || []).length === (amico ? 2 : 1); }, 15000)) no("stanza " + g + ": non entrano");
      if (!amico) { (await W.aspetta(function () { return P.document.querySelector(".sf-piu"); }, 5000)).click(); await W.dorme(600); }
      (await W.aspetta(function () { return tasto(P, /Comincia/); }, 6000)).click();
      if (!await W.aspetta(function () { return (W.vmDi(C) || {}).fase === "asta"; }, 40000)) no("stanza " + g + ": l'asta non parte (" + (W.vmDi(C) || {}).fase + ")");
      await W.dorme(600); return { P: P, G: G, v: W.vmDi(C) };
    }
    async function esci(w) {
      // (la finestra «Uscire dalla partita?» c'è solo nell'asta: nella saletta il ‹ esce subito. Si aspetta lo stadio)
      var b = await W.aspetta(function () { return !w.document.querySelector(".saletta-schermo") && [].filter.call(w.document.querySelectorAll(".sa-tasto[aria-label=Esci]"), function (x) { return x.getClientRects().length; })[0]; }, 15000);
      if (!b) no("niente tasto per uscire: «" + w.document.body.innerText.replace(/\s+/g, " ").slice(0, 200) + "»"); b.click();
      // (la domanda deve comparire; a premere «Esci» ci pensa il telefono finto, che dice sì da solo appena il tasto si accende)
      if (!await W.aspetta(function () { return /Uscire dalla partita/.test((w.document.querySelector(".conferma-sfondo") || {}).textContent || ""); }, 1500, 20)) no("uscendo dall'asta non chiede «Uscire dalla partita?»");
      if (!await W.aspetta(function () { return !w.document.querySelector(".conferma-sfondo"); }, 4000)) no("la conferma resta aperta"); await W.dorme(1500);
    }
    var a = await stanza(1, true); if (!a.v.vale) no("in due non vale per la classifica"); if (!sosp(a.G)) no("la partita in corso non è segnata");
    await esci(a.G); var c1 = chiam.filter(function (c) { return c.chi === "amica"; });
    if (c1.length !== 1 || !c1[0].x.uscito || c1[0].x.posto !== 2 || c1[0].x.posti !== 2) no("chi esce a metà: " + JSON.stringify(chiam)); if (sosp(a.G)) no("dopo l'uscita resta in sospeso");
    W.BR.mem = W.BR.mem || {}; chiam.length = 0;
    var b = await stanza(2, true); await esci(b.P); await W.dorme(9000);
    if (chiam.filter(function (c) { return c.chi === "amica"; }).length) no("l'host chiude e l'amica conta: " + JSON.stringify(chiam)); if (sosp(b.G)) no("l'host ha chiuso e all'amica resta la partita in sospeso (perderebbe punti)");
    if (chiam.length !== 1 || !chiam[0].x.uscito) no("l'host che chiude non conta ultimo: " + JSON.stringify(chiam));
    chiam.length = 0; var d = await stanza(3, false); if (d.v.vale) no("da solo coi Bot vale per la classifica"); await esci(d.P); if (chiam.length) no("da solo coi Bot chiede i punti: " + JSON.stringify(chiam));
    return "ok: in due vale, chi esce a metà è ultimo, l'host che chiude conta ultimo e l'amica non perde, da solo coi Bot niente";
  } });

  // ---- al6: la regola di Firebase, copiata in JS (stessa logica, stesso ordine) ----
  // prima / dopo = la scheda prima e dopo la scrittura (null = non c'è); ora = l'ora del server in ms; al_t è salvato in ms.
  // Segue il testo VERO pubblicato il 20 dic 2026: scheda che non c'è (create) → alNuova(dopo); scheda che c'è (update) → alVa(dopo, prima).
  function regolaAl(prima, dopo, ora) {
    var has = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
    var isInt = function (x) { return typeof x === "number" && Math.floor(x) === x; };
    if (prima == null) {   // alNuova
      return (!has(dopo, "al_t") || dopo.al_t === ora)
        && (!has(dopo, "al_astafanta")
          || (isInt(dopo.al_astafanta) && dopo.al_astafanta > 0 && has(dopo, "al_t") && dopo.al_astafanta % 100000 <= 920));
    }
    var alMese = function (x) { return x - x % 100000; };
    var alOra = (!has(dopo, "al_t") || dopo.al_t === ora || (has(prima, "al_t") && dopo.al_t === prima.al_t))
      && (!has(prima, "al_t") || !has(dopo, "al_astafanta") || has(dopo, "al_t"));
    var alUguale = !has(dopo, "al_astafanta") || (has(prima, "al_astafanta") && dopo.al_astafanta === prima.al_astafanta);
    function alSale(d) {
      return d <= 200 && ((!has(prima, "al_t") && d <= 40) || (has(prima, "al_t") && typeof prima.al_t === "number" && d * 7500 <= ora - prima.al_t));
    }
    function alCambia() {
      var x = dopo.al_astafanta;
      if (!(isInt(x) && x > 0 && has(dopo, "al_t") && dopo.al_t === ora)) return false;
      var meseNuovo = x % 100000 <= 920 && (!has(prima, "al_astafanta") || !isInt(prima.al_astafanta) || alMese(x) > alMese(prima.al_astafanta));
      var stesso = has(prima, "al_astafanta") && isInt(prima.al_astafanta) && alMese(x) === alMese(prima.al_astafanta)
        && (x <= prima.al_astafanta || alSale(x - prima.al_astafanta));
      return meseNuovo || stesso;
    }
    return alOra && (alUguale || alCambia());
  }
  // mette la regola davanti a scriviScheda del telefono finto: se dice no, la scheda resta com'era e la scrittura fallisce come su Firebase
  function conRegola(w, uid, log) {
    var vera = w.SGNube.scriviScheda;
    w.SGNube.scriviScheda = function (campi) {
      var B = W.BR; B.pubblici = B.pubblici || {};
      var prima = B.pubblici[uid] ? JSON.parse(JSON.stringify(B.pubblici[uid])) : null, ora = Date.now() + (B.oraServerOff || 0);
      return vera(campi).then(function () {
        var dopo = JSON.parse(JSON.stringify(B.pubblici[uid]));
        // (in Firebase request.time e l'ora scritta sono la stessa; qui il finto la prende un attimo dopo: col PC carico 1 ms bastava a un NO finto)
        if (campi.al_t && campi.al_t.__ora && typeof dopo.al_t === "number" && Math.abs(dopo.al_t - ora) < 2000) ora = dopo.al_t;
        var ok = regolaAl(prima, dopo, ora);
        log.push({ campi: Object.keys(campi).join(","), al: dopo.al_astafanta, ok: ok });
        if (ok) return;
        if (prima) B.pubblici[uid] = prima; else delete B.pubblici[uid];
        var e = new Error("Missing or insufficient permissions."); e.code = "permission-denied"; throw e;
      });
    };
  }
  // ---- al21: l'ospite fa i punti (sul telefono), si vede solo lui, salva ed entra davanti a tutti (27 dic 2026) ----
  COPIONE.aggiungi("al21", { nome: "L'ospite: punti sul telefono, la sua riga la vede solo lui, salvando entra coi suoi punti (con la regola di Firebase)", fai: async function () {
    W.BR.pubblici = {}; W.BR.oraServerOff = 0; W.BR.nube = {};
    var BASE = 202612 * 100000, S = W.BR.pubblici, note = [], id = 0;
    function vaiA(a, m, g, h) { W.BR.oraServerOff = Date.UTC(a, m - 1, g, h) - Date.now(); }
    vaiA(2026, 12, 28, 12);
    async function osp(tel, nome, x, al) {
      var w = await W.apriTel(tel, { x: x, profilo: false }); if (!await W.aspetta(function () { return w.SGNube && w.SGNube.diventaOspite && w.SGAllenatori; }, 15000)) no(tel + " non arriva");
      var ing = await W.aspetta(function () { return w.document.querySelector(".bp-come .bp-ing-nome"); }, 10000); if (!ing) no(tel + ": niente ingresso"); ing.value = nome; ing.dispatchEvent(new w.Event("input", { bubbles: true })); await W.dorme(150);
      W.clicca(w, /Gioca/, ".bp-gioca"); if (!await W.aspetta(function () { return w.document.querySelector(".tessera"); }, 10000)) no(tel + ": non arriva la home"); if (al) { var o = JSON.parse(w.localStorage.getItem("sg-ospite")); o.allenatori = { astafanta: al }; o.giocato = { astafanta: { p: 3, t: 900, u: Date.now() } }; w.localStorage.setItem("sg-ospite", JSON.stringify(o)); }
      w.SGCuore.schermataHome(); await W.dorme(300); return w;
    }
    async function gioca(w, posto, k) { var e = await w.SGCuore.allenatori.partita({ gioco: "astafanta", id: k || "z" + (++id), posto: posto, posti: 4, mostra: false }); await W.dorme(80); return e; }
    function tel(w) { var o = JSON.parse(w.localStorage.getItem("sg-ospite") || "null"); return o && o.allenatori && o.allenatori.astafanta; }
    async function salva(w) {
      var p = await W.aspetta(function () { return w.document.querySelector(".bp-salva-ospite input[type=password]"); }, 4000); if (!p) no("non si apre il salvataggio");
      p.value = "segreto9"; p.dispatchEvent(new w.Event("input", { bubbles: true })); w.document.querySelector(".bp-salva-ospite .btn-primario").click();
      if (!await W.aspetta(function () { return w.__fp && !w.document.querySelector(".bp-salva-ospite"); }, 8000)) no("il profilo non si salva"); await W.dorme(500);
    }
    // 1) tre partite da ospite: i punti di tutti, sul telefono e basta
    var w = await osp("Osp21", "Lama Saggia", 0);
    w.SGCuore.schermataClassifica(); await W.dorme(300); if (!/Scala i dieci gradini/.test(T(w)) || w.document.querySelector(".al-osp")) no("senza partite la pagina è cambiata");
    var primo = await gioca(w, 1); await gioca(w, 2); await gioca(w, 4); if (primo.delta !== 40) no("la vittoria vale " + primo.delta);
    var st = tel(w); if (!st || st.p !== 60 || st.n !== 3) no("sul telefono: " + JSON.stringify(st));
    await gioca(w, 1, "z1"); if (tel(w).p !== 60) no("la stessa partita conta due volte");
    if (Object.keys(S).length) no("l'ospite ha scritto su Firebase: " + JSON.stringify(S));
    // 2) la sua riga: la vede solo lui
    w.SGCuore.schermataClassifica(); await W.dorme(400);
    var r = w.document.querySelector(".al-osp .al-riga.io"); if (!r || !/Lama Saggia \(tu\)/.test(r.textContent) || !/60/.test(r.querySelector(".al-punti").textContent)) no("la riga dell'ospite: " + (r && r.textContent));
    if (!/Solo tu ti vedi/.test(T(w))) no("manca «Solo tu ti vedi»");
    await W.scatta("Osp21", "ospite-classifica-1");
    var G = await W.apriTel("Gio21", { x: 420, profilo: { nome: "Gio", uid: "finto-gio21" } }); await W.dorme(800);
    G.SGCuore.schermataClassifica(); await W.dorme(1200); if (/Lama Saggia/.test(T(G))) no("un altro telefono vede l'ospite prima che salvi");
    // 3) si riapre l'app: i punti restano, e stanno nell'avviso
    await W.chiudiApp("Osp21"); w = W.finestra("Osp21"); if (!await W.aspetta(function () { return w.document.querySelector(".tessera"); }, 15000)) no("riaperta l'app niente home («" + T(w).slice(0, 160) + "», " + JSON.stringify(w.localStorage.getItem("sg-ospite")).slice(0, 60) + ", err " + (w.__err || []).join("|") + ")");
    if (tel(w).p !== 60) no("riaperta l'app i punti sono " + JSON.stringify(tel(w)));
    // 4) «Salva e fatti vedere da tutti»: la prima scrittura passa dalla regola, e gli altri lo vedono
    var log = [], U = "finto-lama-saggia"; conRegola(w, U, log);
    w.SGCuore.schermataClassifica(); await W.dorme(300); var b = w.document.querySelector(".cl-salva"); if (b && b.getBoundingClientRect().bottom > w.innerHeight - 60) no("il tasto è fuori vista"); if (!b || !/vedere da tutti/.test(b.textContent)) no("manca il tasto"); b.click(); await W.dorme(300);
    if (!/coi tuoi 60 punti/.test(T(w))) no("il salvataggio non dice i punti: " + T(w).slice(0, 200));
    await salva(w); if (!S[U] || S[U].al_astafanta !== BASE + 60 || !S[U].al_t || S[U].alx_astafanta.n !== 3) no("la scheda: " + JSON.stringify(S[U]));
    if (!log.length || log.some(function (x) { return !x.ok; })) no("la regola di Firebase: " + JSON.stringify(log));
    if (w.localStorage.getItem("sg-ospite")) { var ro = w.SGNube.ospite(); if (ro) no("l'ospite c'è ancora"); }
    if (+w.localStorage.getItem("sg-allenatori-entra")) no("resta da riprovare");
    await W.dorme(900); await W.scatta("Osp21", "ospite-classifica-2-salvato"); if (!/Lama Saggia \(tu\)/.test(T(w))) no("salvato, la sua classifica non lo mostra");
    await W.chiudiApp("Gio21"); G = W.finestra("Gio21"); await W.aspetta(function () { return G.document.querySelector(".tessera"); }, 15000);
    var cl = await G.SGCuore.allenatori.classifica("astafanta"); await W.dorme(100);
    if (!S[U] || !(await G.SGNube.classificaCampo("al_astafanta", 10, {})).some(function (x) { return x.nome === "Lama Saggia"; })) no("gli altri non lo trovano");
    W.BR.oraServerOff += 8 * 60000; await gioca(w, 1); if (!log[log.length - 1].ok || S[U].al_astafanta !== BASE + 100) no("la partita dopo: " + JSON.stringify(log.slice(-1)) + " " + S[U].al_astafanta);
    note.push("60 punti sul telefono → in classifica, poi 100");
    // 5) il tetto: 870 + una vittoria = 880, si salva, la vittoria dopo passa
    vaiA(2026, 12, 29, 12);
    var w2 = await osp("Osp22", "Foca Lenta", 0, { m: "2026-12", p: 870, n: 40, s: 0, u: [], x: 6 }), e2 = await gioca(w2, 1); if (e2.dopo.p !== 880 || !e2.tetto || tel(w2).p !== 880) no("il tetto: " + JSON.stringify(e2));
    e2 = await gioca(w2, 1); if (e2.dopo.p !== 880 || e2.delta) no("sopra il tetto: " + JSON.stringify(e2));
    var log2 = [], U2 = "finto-foca-lenta"; conRegola(w2, U2, log2); w2.SGCuore.salvaOspite(function () { w2.SGCuore.schermataHome(); }, function () {}); await salva(w2);
    if (!S[U2] || S[U2].al_astafanta !== BASE + 880) no("880 punti: " + JSON.stringify(log2)); W.BR.oraServerOff += 8 * 60000; await gioca(w2, 1); if (log2.some(function (x) { return !x.ok; }) || S[U2].al_astafanta <= BASE + 880) no("dopo il tetto: " + JSON.stringify(log2) + S[U2].al_astafanta);
    note.push("tetto 880, poi " + (S[U2].al_astafanta - BASE));
    // 6) la prima scrittura non passa (rete): ci riprova la prossima apertura
    var w3 = await osp("Osp23", "Rana Calma", 0, { m: "2026-12", p: 40, n: 1, s: 0, u: [], x: 0 }); w3.SGNube.scriviScheda = function () { return Promise.reject(new Error("rete")); };
    w3.SGCuore.salvaOspite(function () { w3.SGCuore.schermataHome(); }, function () {}); await salva(w3); if (S["finto-rana-calma"]) no("doveva fallire"); if (!+w3.localStorage.getItem("sg-allenatori-entra")) no("non si segna di riprovare");
    await W.chiudiApp("Osp23"); w3 = W.finestra("Osp23"); if (!await W.aspetta(function () { return S["finto-rana-calma"] && S["finto-rana-calma"].al_astafanta === BASE + 40; }, 25000)) no("riaperta l'app non ci riprova");
    // 7) il mese cambia prima di salvare: due gradini più giù, niente nel mese nuovo finché non gioca, e il podio di dicembre non cambia
    S["finto-ada"] = { uid: "finto-ada", nome: "Ada", emoji: "🦊", al_astafanta: BASE + 300, alx_astafanta: { m: 202612, n: 20 }, al_t: 1 };
    vaiA(2027, 1, 3, 12); var w4 = await osp("Osp24", "Orso Fino", 0, { m: "2026-12", p: 700, n: 40, s: 0, u: [], x: 5 }), log4 = [], U4 = "finto-orso-fino"; conRegola(w4, U4, log4);
    if (w4.SGCuore.allenatori.mio("astafanta").p !== 300) no("a gennaio riparte da " + w4.SGCuore.allenatori.mio("astafanta").p); if (w4.SGCuore.allenatori.puntiOspite()) no("a gennaio, senza partite, si vede ancora in classifica");
    w4.SGCuore.salvaOspite(function () { w4.SGCuore.schermataHome(); }, function () {}); await salva(w4); if (S[U4] && S[U4].al_astafanta) no("è entrato a gennaio senza giocare"); await gioca(w4, 1);
    if (!log4.length || log4.some(function (x) { return !x.ok; }) || S[U4].al_astafanta !== 202701 * 100000 + 335 || Object.keys(S[U4]).some(function (k) { return /^al[mn]_/.test(k); })) no("gennaio: " + JSON.stringify(S[U4]) + JSON.stringify(log4));
    var e = W.erroriTel ? W.erroriTel() : []; if (e.length) no("errori: " + e.slice(0, 3).join(" / "));
    return note.join("; ") + "; riprova senza rete; gennaio riparte da 300 e dicembre non si tocca";
  } });
  // ---- al20: il podio di un mese chiuso resta quello, anche quando chi c'era rigioca nel mese nuovo (22 dic 2026) ----
  COPIONE.aggiungi("al20", { nome: "Cambia il mese: il podio di dicembre resta anche se chi c'era sopra rigioca a gennaio", fai: async function () {
    W.BR.pubblici = {};
    function vaiA(aaaa, mm, gg, ore) { W.BR.oraServerOff = Date.UTC(aaaa, mm - 1, gg, ore) - Date.now(); }
    var DIC = 202612 * 100000, S = W.BR.pubblici, log = [];
    // i dati COM'ERANO prima della correzione: solo al_ e alx_ (Ada, Ciro, Dora, Ezio, Furio); Bea invece gioca ancora a dicembre con l'app nuova
    function vecchia(uid, nome, p, n) { S[uid] = { uid: uid, nome: nome, emoji: "🦊", al_astafanta: DIC + p, alx_astafanta: { m: 202612, n: n }, al_t: Date.UTC(2026, 11, 20) }; }
    vaiA(2026, 12, 28, 20);
    vecchia("finto-ada13", "Ada", 1500, 60); vecchia("finto-bea13", "Bea", 1374, 58); vecchia("finto-al-ciro", "Ciro", 1300, 55); vecchia("finto-al-dora", "Dora", 1200, 50); vecchia("finto-al-ezio", "Ezio", 700, 30);
    var A = await apri("Ada13", { nome: "Ada", uid: "finto-ada13" }), B = await apri("Bea13", { nome: "Bea", uid: "finto-bea13" }, 420), G = await apri("Gio13", { nome: "Gio", uid: "finto-gio13" }, 840);
    [A, B, G].forEach(function (w) { ["sg-allenatori-fatte", "sg-allenatori-albo", "sg-allenatori-albo2", "sg-allenatori-rifiuto"].forEach(function (k) { try { w.localStorage.removeItem(k); } catch (e) {} }); });
    A.SGNube.profilo().allenatori = { astafanta: { m: "2026-12", p: 1500, n: 60, s: 0, u: [], x: 9 } };
    B.SGNube.profilo().allenatori = { astafanta: { m: "2026-12", p: 1374, n: 58, s: 0, u: [], x: 8 } };
    delete G.SGNube.profilo().allenatori;
    conRegola(A, "finto-ada13", log); conRegola(B, "finto-bea13", log);
    var id = 0;
    async function gioca(w, posto) { var e = await w.SGCuore.allenatori.partita({ gioco: "astafanta", id: "m" + (++id), posto: posto, posti: 4, mostra: false }); await W.dorme(80); if (!log[log.length - 1].ok) no("la regola di Firebase ha rifiutato una partita vera: " + JSON.stringify(log.slice(-1))); return e; }
    // il podio di un mese come lo legge un telefono che non l'ha mai visto
    async function podio(m, tieni) {
      if (!tieni) ["sg-allenatori-albo", "sg-allenatori-albo2"].forEach(function (k) { try { G.localStorage.removeItem(k); } catch (e) {} });
      var l = await G.SGCuore.allenatori.albo("astafanta"), x = l.filter(function (y) { return y.m === m; })[0];
      return x && x.righe ? x.righe.map(function (r) { return r.nome + " " + r.p; }).join(", ") : "(niente)";
    }
    // 1) dicembre: Bea vince ancora una volta (1.374 → 1.402)
    var eb = await gioca(B, 1); if (eb.dopo.p !== 1402) no("Bea a dicembre: " + JSON.stringify(eb.dopo));
    if ((await G.SGCuore.allenatori.albo("astafanta")).length) no("a dicembre c'è già un mese chiuso");
    // 2) il 1° gennaio, prima che qualcuno rigiochi
    vaiA(2027, 1, 1, 9);
    var GIUSTO = "Ada 1500, Bea 1402, Ciro 1300", p1 = await podio("2026-12");
    if (p1 !== GIUSTO) no("il 1° gennaio, prima che qualcuno rigiochi: " + p1);
    var r0 = await G.SGCuore.allenatori.classifica("astafanta"); if (r0.righe.length) no("gennaio non parte vuoto: " + r0.righe.length);
    // 3) Ada (prima) rigioca a gennaio: riparte due gradini più giù (Serie B, 880) e non deve sparire da dicembre
    var ea = await gioca(A, 1), p2 = await podio("2026-12");
    if (ea.prima.p !== 880 || ea.dopo.p !== 910 || ea.mese !== "2027-01") no("Ada a gennaio non riparte da 880: " + JSON.stringify(ea));
    if (p2 !== GIUSTO) no("Ada ha rigiocato a gennaio e il podio di dicembre è diventato «" + p2 + "» invece di «" + GIUSTO + "»");
    // 4) rigioca anche Bea, e Ada ancora (due volte): sempre lo stesso; gennaio ha solo i punti nuovi
    vaiA(2027, 1, 9, 20); await gioca(B, 1); await gioca(A, 1); vaiA(2027, 1, 9, 21); await gioca(A, 4);
    var p3 = await podio("2026-12"); if (p3 !== GIUSTO) no("dopo che hanno rigiocato Ada e Bea: " + p3);
    if (await podio("2026-12", true) !== GIUSTO) no("quello tenuto sul telefono è diverso");
    vaiA(2027, 1, 31, 20);
    // 5) febbraio: Ada rigioca, Bea no. Dicembre e gennaio restano tutti e due
    var genAda = A.SGCuore.allenatori.mio("astafanta").p, genBea = B.SGCuore.allenatori.mio("astafanta").p;
    vaiA(2027, 2, 3, 20); await gioca(A, 1);
    var p4 = await podio("2026-12"), p5 = await podio("2027-01"), GEN = [["Ada", genAda], ["Bea", genBea]].sort(function (a, b) { return b[1] - a[1]; }).map(function (x) { return x.join(" "); }).join(", ");
    if (p4 !== GIUSTO) no("a febbraio, dicembre: " + p4); if (p5 !== GEN) no("a febbraio, gennaio: «" + p5 + "» invece di «" + GEN + "»");
    // 6) i numeri impossibili nella copia del mese chiuso non entrano; né quelli di chi quel mese ha ancora i suoi punti veri
    S["finto-al-bara"] = { uid: "finto-al-bara", nome: "Furbetto", emoji: "😈", alm_astafanta_202612: 90000, aln_astafanta_202612: 2 };
    S["finto-al-dora"].alm_astafanta_202612 = 1600; S["finto-al-dora"].aln_astafanta_202612 = 50;
    var p6 = await podio("2026-12"); if (p6 !== GIUSTO) no("coi furbi: " + p6);
    // 7) come si vede, e l'ospite non vede niente di diverso
    G.SGCuore.schermataClassifica("allenatori"); await W.aspetta(function () { return G.document.querySelectorAll(".cl-allenatori > .cl-sw button").length; }, 4000);
    G.document.querySelectorAll(".cl-allenatori > .cl-sw button")[1].click();
    if (!await W.aspetta(function () { return G.document.querySelectorAll(".al-albo").length === 2; }, 4000)) no("«Di sempre» non mostra i due mesi: «" + T(G).slice(0, 250) + "»");
    var testo = [].map.call(G.document.querySelectorAll(".al-albo"), function (x) { return x.textContent.replace(/\s+/g, " "); }).join(" // ");
    if (!/Dicembre 2026.*Ada.*1\.500.*Bea.*1\.402.*Ciro.*1\.300/.test(testo)) no("«Di sempre»: " + testo);
    await W.scatta("al20-di-sempre", "Gio13");
    var O = await W.apriTel("Ospite13", { x: 1260, profilo: false });
    await W.aspetta(function () { return O.SGCuore && O.SGCuore.schermataClassifica; }, 12000);
    O.SGCuore.schermataClassifica("allenatori"); await W.dorme(600);
    if (!/Scala i dieci gradini/.test(T(O)) || O.document.querySelector(".al-albo, .al-lista")) no("l'ospite vede altro: «" + T(O).slice(0, 200) + "»");
    [A, B, G, O].forEach(function (w) { if (errori(w).length) no("errori: " + errori(w).join(" | ")); });
    W.BR.oraServerOff = 0;
    return "ok: dicembre resta «" + GIUSTO + "» · gennaio «" + GEN + "» · " + log.length + " scritture passate dalla regola di Firebase";
  } });
  COPIONE.aggiungi("al6", { nome: "La regola di Firebase contro chi bara: le partite vere passano, i trucchi no", fai: async function () {
    W.BR.pubblici = {}; W.BR.oraServerOff = 0;
    var w = await apri("Padrone6", PAPPONE), uid = PAPPONE.uid;
    var AL = w.SGCuore.allenatori, Pr = w.SGNube.profilo(), M = AL._.meseDi(Date.now()), base = AL._.numMese(M) * 100000, log = [], id = 0;
    delete Pr.allenatori; try { w.localStorage.removeItem("sg-allenatori-fatte"); w.localStorage.removeItem("sg-allenatori-rifiuto"); } catch (e) {}
    conRegola(w, uid, log);
    var MIN = 60000;
    async function gioca(posto, dopoMin, uscito) {
      W.BR.oraServerOff += dopoMin * MIN;
      var e = await AL.partita({ gioco: "astafanta", id: "r" + (++id), posto: posto, posti: 4, uscito: !!uscito, mostra: false });
      await W.dorme(60);
      return e;
    }
    function ultima() { return log[log.length - 1] || {}; }
    function sch() { return W.BR.pubblici[uid] || {}; }
    // 1) un mese giocato da uno bravo: 60 partite, una ogni 7-8 minuti (Trova la partita dura 7,3 minuti), posti misti, qualcuno esce
    var posti = [1, 2, 1, 3, 1, 4, 2, 1, 1, 3, 2, 1, 4, 1, 2, 1, 3, 1, 1, 2];
    for (var i = 0; i < 60; i++) {
      var e = await gioca(posti[i % posti.length], 7 + (i % 3) * 0.5, i % 17 === 16);
      if (!ultima().ok) no("partita vera rifiutata (n. " + (i + 1) + ", " + JSON.stringify(e && e.dopo) + "): " + JSON.stringify(log.slice(-2)));
    }
    var m = AL.mio("astafanta");
    if (sch().al_astafanta !== base + m.p) no("la scheda (" + sch().al_astafanta + ") non è come il profilo (" + (base + m.p) + ")");
    if (m.g < 5) no("in 60 partite il bravo è arrivato solo al gradino " + m.g);
    // il 3° a 0 punti (nei gradini alti): i punti restano uguali, l'ora cambia: passa
    var p0 = sch().al_astafanta; await gioca(3, 8);
    if (!ultima().ok || sch().al_astafanta !== p0) no("il 3° a zero punti: " + JSON.stringify(ultima()));
    // 2) una vittoria troppo vicina (1 minuto dopo): rifiutata, l'avviso per IL PAPPONE, poi si sistema da sola
    var prima = sch().al_astafanta; await gioca(1, 1);
    if (ultima().ok) no("una vittoria 1 minuto dopo è passata");
    if (sch().al_astafanta !== prima) no("dopo il rifiuto la scheda è cambiata");
    await W.dorme(100);
    if (!(+w.localStorage.getItem("sg-allenatori-rifiuto") > 0)) no("il rifiuto non è segnato");
    w.SGCuore.schermataClassifica("allenatori"); await W.dorme(400);
    if (!w.document.querySelector(".al-rifiuto")) no("IL PAPPONE non vede l'avviso del rifiuto");
    await gioca(1, 8);
    if (!ultima().ok) no("la partita dopo il rifiuto non si sistema: " + JSON.stringify(log.slice(-2)));
    if (sch().al_astafanta !== base + AL.mio("astafanta").p) no("dopo il rifiuto la scheda non torna uguale al profilo");
    await W.dorme(100);
    if (+w.localStorage.getItem("sg-allenatori-rifiuto")) no("l'avviso resta dopo una scrittura passata");
    w.SGCuore.schermataClassifica("allenatori"); await W.dorme(400);
    if (w.document.querySelector(".al-rifiuto")) no("l'avviso si vede ancora");
    // 3) le altre scritture della scheda (record, vittorie, gettone, la scheda intera): tutte passano
    var altre = [{ aV: { __piu: 1 } }, { gettone: { g: 1, e: "🦊", c: ["a", "b"] } }, { nome: "IL PAPPONE", trofei: 12, livello: 7, agg: Date.now() },
      { aRs: { p: 41, q: 300, n: 4, t: 1, w: 1, k: ["a|b|c|6|"], ts: { __ora: 1 } }, aS: 82701 }];
    for (var a of altre) { await w.SGNube.scriviScheda(a).catch(function () {}); if (!ultima().ok) no("scrittura normale rifiutata: " + ultima().campi); }
    var s = sch();
    if (!regolaAl(s, { cancellato: true }, Date.now() + W.BR.oraServerOff)) no("la scheda svuotata (account cancellato) è rifiutata");
    if (!regolaAl(null, { uid: "nuovo", nome: "Nuovo", trofei: 0 }, 5)) no("la prima scheda di un profilo nuovo è rifiutata");
    if (!regolaAl({ nome: "Vecchio", trofei: 3 }, { nome: "Vecchio", trofei: 4 }, 5)) no("una scheda senza classifica è rifiutata");
    // la scheda che non c'è ancora (create, alNuova del testo vero): la prima partita passa fino a 920 con l'ora del server, il resto no
    var Mn = AL._.numMese(M) * 100000;
    if (!regolaAl(null, { uid: "n2", al_astafanta: Mn + 920, al_t: 7 }, 7)) no("create: la prima partita (920) è rifiutata");
    if (!regolaAl(null, { uid: "n2", al_astafanta: Mn + 1, al_t: 7, alx_astafanta: { m: 1, n: 1 } }, 7)) no("create: 1 punto è rifiutato");
    [["921", { al_astafanta: Mn + 921, al_t: 7 }], ["senza al_t", { al_astafanta: Mn + 100 }], ["al_t sbagliato", { al_astafanta: Mn + 100, al_t: 6 }],
      ["al_t sbagliato senza punti", { nome: "x", al_t: 6 }], ["zero", { al_astafanta: 0, al_t: 7 }], ["non intero", { al_astafanta: Mn + 1.5, al_t: 7 }]]
      .forEach(function (x) { if (regolaAl(null, x[1], 7)) no("create: trucco passato: " + x[0]); });
    // 4) i trucchi: no
    var ora = Date.now() + W.BR.oraServerOff + 10 * MIN, c = function (o) { return Object.assign(JSON.parse(JSON.stringify(s)), o); };
    var trucchi = [
      ["99.999 punti", c({ al_astafanta: base + 99999, al_t: ora })],
      ["+201 dopo un giorno", c({ al_astafanta: s.al_astafanta + 201, al_t: ora + 1440 * MIN })],
      ["l'ora finta", c({ al_astafanta: s.al_astafanta + 40, al_t: ora - 60 * MIN })],
      ["senza l'ora (app vecchia)", c({ al_astafanta: s.al_astafanta + 10, al_t: s.al_t })],
      ["l'ora tolta", (function () { var d = c({}); delete d.al_t; return d; })()],
      ["un numero non intero", c({ al_astafanta: s.al_astafanta + 0.5, al_t: ora })],
      ["il mese prima", c({ al_astafanta: base - 100000 + 500, al_t: ora })],
      ["mese nuovo a 921", c({ al_astafanta: base + 100000 + 921, al_t: ora })]
    ];
    trucchi.forEach(function (x) { var o = x[0] === "+201 dopo un giorno" ? ora + 1440 * MIN : ora; if (regolaAl(s, x[1], o)) no("trucco passato: " + x[0]); });
    if (!regolaAl(s, c({ al_astafanta: s.al_astafanta + 40, al_t: ora }), ora)) no("+40 dopo 10 minuti è rifiutato");
    // 5) il mese nuovo: da Champions (1.500 punti il mese prima) la prima partita del mese riparte da 880 (+28 al primo): passa
    var Mp = mesePrima(M), bp = AL._.numMese(Mp) * 100000;
    Pr.allenatori = { astafanta: { m: Mp, p: 1500, n: 90, s: 0, u: [], x: 9 } };
    W.BR.pubblici[uid] = Object.assign(sch(), { al_astafanta: bp + 1500, alx_astafanta: { m: AL._.numMese(Mp), n: 90 }, al_t: Date.now() + W.BR.oraServerOff });
    var en = await gioca(1, 2);
    if (!ultima().ok || sch().al_astafanta !== base + en.dopo.p) no("la prima partita del mese nuovo: " + JSON.stringify(ultima()) + " " + JSON.stringify(en && en.dopo));
    // 6) la prima volta in assoluto (niente classifica nella scheda): passa
    delete Pr.allenatori; delete W.BR.pubblici[uid].al_astafanta; delete W.BR.pubblici[uid].al_t; delete W.BR.pubblici[uid].alx_astafanta;
    await gioca(1, 1);
    if (!ultima().ok || sch().al_astafanta !== base + 40) no("la prima partita in assoluto: " + JSON.stringify(ultima()));
    if (errori(w).length) no("errori: " + errori(w).join(" | "));
    return "ok: " + log.filter(function (x) { return x.ok; }).length + " scritture passate, " + log.filter(function (x) { return !x.ok; }).length + " rifiutata (quella voluta), " + trucchi.length + " trucchi fermati; arrivato al gradino " + m.g;
  } });
})();
