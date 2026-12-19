// 🏆 PROVE DELLA CLASSIFICA DEGLI ALLENATORI (19 dic 2026, js/cuore/allenatori.js). Profili e schede pubbliche FINTI (BR.pubblici).
// Uso: prova.js --carica allenatori/prove.js --prova al1,al2,al3,al4,al5
// al1: un amico qualsiasi (non IL PAPPONE): tutto come prima: «Classifica» = la classifica dei trofei, niente riga in «Come giocate?»
//      della Mini Asta, partita() non fa niente (niente punti, niente scheda, niente foglio), niente grado nel «join».
// al2: IL PAPPONE: i punti a fine partita (1° = +40), la stessa partita due volte NON dà punti doppi, la scheda pubblica giusta,
//      il foglio dello svelamento; due vittorie = promosso in Seconda Categoria (svelamento «Promosso»); l'ultimo posto in Terza non va sotto 0.
// al3: le protezioni e il mese: fino a Prima Categoria non si scende; dopo una promozione 3 partite senza scendere; in Serie C si scende;
//      il mese nuovo riparte due gradini più giù (Serie A → Serie C, con i punti della soglia).
// al4: la pagina «Classifica» di IL PAPPONE con 70 allenatori finti: i primi 50, io più giù col mio posto, i numeri impossibili scartati,
//      l'albo d'oro del mese prima, la scheda dei gradini; niente fuori di lato.
// al5: (solo foto) le due proposte della pagina a 360x640 (A = la lista, B = il podio) e lo svelamento di una promozione.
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
    w.SGCuore.schermataAmici();
    await W.dorme(500);
    if (w.document.querySelector(".al-pagina")) no("Giulia vede la pagina nuova");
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

  async function preparaPagina(nome, proposta) {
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
    w.__alProposta = proposta || "A";
    return w;
  }
  COPIONE.aggiungi("al4", { nome: "La pagina «Classifica» di IL PAPPONE", fai: async function () {
    var w = await preparaPagina("Padrone4", "A");
    w.SGCuore.schermataAmici();
    if (!await W.aspetta(function () { return w.document.querySelectorAll(".al-riga").length >= 50; }, 6000)) no("la classifica non si riempie («" + T(w).slice(0, 160) + "»)");
    var righe = w.document.querySelectorAll(".al-lista .al-riga"), mia = w.document.querySelector(".al-riga.io");
    if (righe.length !== 51) no("righe: " + righe.length + " (50 + io)");
    if (/Furbetto/.test(T(w))) no("il numero impossibile non è scartato");
    if (!mia || !/IL PAPPONE/.test(mia.textContent)) no("non mi trovo");
    var pos = mia && mia.querySelector(".al-pos").textContent;
    if (!/^5\d°$/.test(pos)) no("il mio posto: " + pos);
    if (!/52° del mese/.test(w.document.querySelector(".al-mio").textContent) || !/Eccellenza/.test(w.document.querySelector(".al-mio").textContent) || !/Ti mancano 115 punti per la Serie D/.test(T(w))) no("il riquadro mio: «" + w.document.querySelector(".al-mio").textContent + "»");
    if (!w.document.querySelector(".al-scala .qui.al-g4")) no("la scala dei gradini");
    if (w.document.documentElement.scrollWidth > w.innerWidth + 1) no("la pagina va fuori di lato");
    if (w.document.querySelectorAll(".btn-primario").length !== 1) no("i tasti lampone: " + w.document.querySelectorAll(".btn-primario").length);
    // l'albo d'oro: il primo mese (dicembre 2026) non ha ancora mesi chiusi: la scritta; poi, col mese prima, i primi tre
    [].slice.call(w.document.querySelectorAll(".al-schede .am-tab"))[1].click();
    if (!await W.aspetta(function () { return /si apre alla fine di/.test(T(w)); }, 4000)) no("l'albo vuoto: «" + T(w).slice(0, 200) + "»");
    var AL = w.SGCuore.allenatori, daPrima = AL._.GIOCHI.astafanta.da; AL._.GIOCHI.astafanta.da = mesePrima(AL._.meseDi(Date.now()));
    [].slice.call(w.document.querySelectorAll(".al-schede .am-tab"))[0].click(); await W.dorme(200);
    [].slice.call(w.document.querySelectorAll(".al-schede .am-tab"))[1].click();
    if (!await W.aspetta(function () { return w.document.querySelector(".al-albo"); }, 4000)) no("l'albo non si apre («" + T(w).slice(0, 160) + "»)");
    var albo = (w.document.querySelector(".al-albo") || {}).textContent || "";
    AL._.GIOCHI.astafanta.da = daPrima;
    if (!/Gianluca/.test(albo) || !/Sofia/.test(albo) || !/Ciro/.test(albo) || /Rocco/.test(albo)) no("l'albo: «" + albo + "»");
    // i gradini
    [].slice.call(w.document.querySelectorAll(".al-schede .am-tab"))[2].click(); await W.dorme(300);
    if (w.document.querySelectorAll(".al-gradi-riga").length !== 10 || !w.document.querySelector(".al-gradi-riga.qui")) no("la scheda dei gradini");
    // «Amici e trofei» porta alla classifica di prima
    var b = w.document.querySelector(".al-trofei"); b.click(); await W.dorme(400);
    if (!w.document.querySelector(".am-tab") || w.document.querySelector(".al-pagina")) no("«Amici e trofei» non porta ai trofei");
    // «Come giocate?» della Mini Asta: la riga del grado
    var g = w.SGCuore.giochi.filter(function (x) { return x.id === "astafanta"; })[0];
    w.SGCuore.schermataModo(g); await W.dorme(500);
    var rm = w.document.querySelector(".al-riga-modo");
    if (!rm || !/Allenatore di Eccellenza/.test(rm.textContent) || !/115 punti/.test(rm.textContent)) no("la riga in «Come giocate?»: «" + (rm && rm.textContent) + "»");
    if (errori(w).length) no("errori: " + errori(w).join(" | "));
    return "ok: 50 + io (" + pos + "), albo, gradini, «Come giocate?»";
  } });

  COPIONE.aggiungi("al5", { nome: "(foto) Le due proposte della pagina e lo svelamento", fai: async function () {
    for (var pr of ["A", "B"]) {
      var nome = "Foto" + pr, w = await preparaPagina(nome, pr);
      W.misuraTel(nome, 360, 640, 0); await W.dorme(400);
      w.SGCuore.schermataAmici();
      await W.aspetta(function () { return w.document.querySelectorAll(".al-riga").length >= 10; }, 6000);
      await W.dorme(700);
      await W.scatta(nome, "proposta-" + pr);
      var sc = w.document.querySelector(".schermata .corpo, .schermata-corpo, .schermata ._contenuto") || null;
      var alta = Math.max(640, w.document.querySelector(".schermata").scrollHeight + 60);
      W.misuraTel(nome, 360, Math.min(alta, 4200), 0); await W.dorme(600); await W.scatta(nome, "proposta-" + pr + "-intera");
      W.misuraTel(nome, 360, 640, 0); await W.dorme(300);
      if (pr === "A") {
        [].slice.call(w.document.querySelectorAll(".al-schede .am-tab"))[2].click(); await W.dorme(400); await W.scatta(nome, "gradini");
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
      }
      if (errori(w).length) no(nome + " errori: " + errori(w).join(" | "));
    }
    return "ok: foto fatte";
  } });
})();
