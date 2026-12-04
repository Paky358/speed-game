// 🔎 I FILTRI DEI MODI IN HOME (4 dic 2026, il proprietario tramite il Cervello: «Le scritte "online" ecc non mi fanno impazzire,
// però giustamente servono a far capire le persone... ma almeno possiamo farle diventare dei filtri? Che si possono anche combinare
// insieme?»). La riga «🌐 Online · 📱 Stesso telefono · ⚔️ Torneo · 🤖 Bot» sopra le tessere: ogni voce si accende e si spegne col
// tocco; accese insieme valgono tutte (Online + Bot = i giochi che hanno sia l'online sia il Bot), con la categoria scelta sopra;
// spente = tutti i giochi; nessun gioco = «Nessun gioco così: togli un filtro». Sullo stesso telefono, senza rete.
// hff: le foto (con prezzo/difetti/foto.js: W.scatta; W.__pfOpz.tag = "prima" / "dopo"), su 360x780 e 360x640: la home appena
//      aperta, la riga coi filtri spenti, un filtro acceso, due insieme, nessun gioco.
// hf1: la prova (360x640, 360x780, 320x640): i filtri da soli, combinati, con la categoria, nessun gioco e il tocco che li toglie,
//      le tessere che restano sono le stesse (niente tessere rifatte), la riga su una riga sola dentro lo schermo.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  async function apri(nm, L, Al) {
    var P = await W.apriTel(nm, { x: 0, salaSempre: true });
    W.misuraTel(nm, L, Al, 1150);
    await W.dorme(900);
    if (!await W.aspetta(function () { return P.document.querySelector(".home .griglia-giochi .tessera[data-gioco]"); }, 8000)) no("non vedo la home");
    await W.dorme(900);
    return P;
  }
  function filtro(P, k) { return P.document.querySelector(".home .tm-filtri .tm-filtro[data-modo='" + k + "']"); }
  function categoria(P, id) { return P.document.querySelector(".home .cat-barra .cat-tab[data-cat='" + id + "']"); }
  // la riga dei filtri in cima allo schermo (un filo sotto), con le tessere sotto
  async function allaRiga(P) {
    var d = P.document, r = d.querySelector(".home .tm-filtri") || d.querySelector(".home .tm-legenda"), b = d.querySelector(".home .cat-barra");
    var sc = d.querySelector(".home .contenuto") || d.scrollingElement;
    if (b) { b.scrollIntoView({ block: "start" }); if (sc && sc.scrollTop > 10) sc.scrollTop -= 10; }
    await W.dorme(500);
    return r;
  }
  COPIONE.aggiungi("hff", { nome: "Foto: i filtri dei modi in home", fai: async function () {
    var tag = (W.__pfOpz && W.__pfOpz.tag) || "foto", MIS = [[360, 780], [360, 640]], fatte = 0;
    for (var q = 0; q < MIS.length; q++) {
      var nm = "F" + q, P = await apri(nm, MIS[q][0], MIS[q][1]), m = MIS[q].join("x");
      await W.scatta(nm, m + "-" + tag + "-1-home"); fatte++;
      await allaRiga(P);
      await W.scatta(nm, m + "-" + tag + "-2-riga"); fatte++;
      if (filtro(P, "online")) {
        filtro(P, "online").click(); await W.dorme(500);
        await W.scatta(nm, m + "-" + tag + "-3-online"); fatte++;
        filtro(P, "bot").click(); await W.dorme(500);
        await W.scatta(nm, m + "-" + tag + "-4-online-bot"); fatte++;
        filtro(P, "online").click(); filtro(P, "bot").click(); await W.dorme(300);
        var c = categoria(P, "festa"); if (c) c.click();
        filtro(P, "torneo").click(); await W.dorme(500);
        await allaRiga(P);
        await W.scatta(nm, m + "-" + tag + "-5-nessuno"); fatte++;
      }
      if (q < MIS.length - 1) { var f = document.getElementById("tel-" + nm); if (f) f.remove(); }
    }
    return fatte + " foto";
  } });

  // ---------- la prova ----------
  function visibili(P) {
    return [].slice.call(P.document.querySelectorAll(".home .griglia-giochi .tessera[data-gioco]")).filter(function (t) { return t.getBoundingClientRect().width > 0; });
  }
  function ids(P) { return visibili(P).map(function (t) { return t.getAttribute("data-gioco"); }); }
  function modiDi(t) { return [].map.call(t.querySelectorAll(".tess-modi [data-modo]"), function (x) { return x.getAttribute("data-modo"); }); }
  COPIONE.aggiungi("hf1", { nome: "Home: i filtri dei modi (da soli, insieme, con la categoria, nessun gioco)", fai: async function () {
    var err = [], TEL = [[360, 640], [360, 780], [320, 640]], detto = [];
    for (var q = 0; q < TEL.length; q++) {
      var nm = "HF" + q, P = await apri(nm, TEL[q][0], TEL[q][1]), d = P.document, mis = TEL[q].join("x") + " ";
      var riga = d.querySelector(".home .tm-filtri");
      if (!riga) { err.push(mis + "manca la riga dei filtri"); break; }
      var K = ["online", "telefono", "torneo", "bot"];
      K.forEach(function (k) { if (!filtro(P, k)) err.push(mis + "manca il filtro «" + k + "»"); });
      if (err.length) break;
      // una riga sola, dentro lo schermo, con le scritte intere
      var rr = riga.getBoundingClientRect(), voci = [].slice.call(riga.querySelectorAll(".tm-filtro"));
      var tops = voci.map(function (v) { return Math.round(v.getBoundingClientRect().top); });
      if (Math.max.apply(null, tops) - Math.min.apply(null, tops) > 2) err.push(mis + "la riga dei filtri va a capo");
      voci.forEach(function (v) { var r = v.getBoundingClientRect(); if (r.left < 0 || r.right > P.innerWidth) err.push(mis + "il filtro «" + v.getAttribute("data-modo") + "» esce dallo schermo"); if (v.scrollWidth > v.clientWidth + 1) err.push(mis + "il filtro «" + v.getAttribute("data-modo") + "» è tagliato"); });
      if (rr.height > 34) err.push(mis + "la riga dei filtri è alta " + Math.round(rr.height) + " px");
      voci.forEach(function (v) { if (v.tagName !== "BUTTON") err.push(mis + "il filtro «" + v.getAttribute("data-modo") + "» non è un tasto (niente vibrazione)"); if (v.getAttribute("aria-pressed") !== "false") err.push(mis + "il filtro «" + v.getAttribute("data-modo") + "» non parte spento"); });
      // all'apertura: tutti i giochi, come prima (e il segnaposto «Altri giochi in arrivo»)
      var tutti = ids(P), nodi = {}; visibili(P).forEach(function (t) { nodi[t.getAttribute("data-gioco")] = t; });
      if (tutti.length < 15) err.push(mis + "all'apertura solo " + tutti.length + " giochi");
      if (!d.querySelector(".home .griglia-giochi .tessera.presto")) err.push(mis + "all'apertura manca «Altri giochi in arrivo»");
      function deve(cosa, filtri, cat) {
        var attese = tutti.filter(function (id) { var m = modiDi(nodi[id]); return filtri.every(function (k) { return m.indexOf(k) >= 0; }) && (!cat || nodi[id].getAttribute("data-cat") === cat); });
        var viste = ids(P);
        if (viste.join(",") !== attese.join(",")) err.push(mis + cosa + ": vedo " + viste.length + " giochi, ne aspettavo " + attese.length + " (" + viste.filter(function (x) { return attese.indexOf(x) < 0; }).concat(attese.filter(function (x) { return viste.indexOf(x) < 0; })).slice(0, 5).join(",") + ")");
        // niente tessere rifatte: sono gli stessi nodi di prima (niente lampeggio)
        visibili(P).forEach(function (t) { if (nodi[t.getAttribute("data-gioco")] !== t) err.push(mis + cosa + ": la tessera «" + t.getAttribute("data-gioco") + "» è stata rifatta"); });
        var pr = d.querySelector(".home .griglia-giochi .tessera.presto"), prV = pr && pr.getBoundingClientRect().width > 0;
        if (prV !== (!filtri.length && !cat)) err.push(mis + cosa + ": «Altri giochi in arrivo» " + (prV ? "c'è" : "manca"));
        var vuoto = d.querySelector(".home .tm-nessuno"), vV = vuoto && vuoto.getBoundingClientRect().height > 0;
        if (vV !== !attese.length) err.push(mis + cosa + ": la riga «Nessun gioco così» " + (vV ? "c'è" : "manca") + " (" + attese.length + " giochi)");
        filtri.concat(K).forEach(function (k) { var on = filtri.indexOf(k) >= 0, b = filtro(P, k); if (b.getAttribute("aria-pressed") !== String(on) || b.classList.contains("acceso") !== on) err.push(mis + cosa + ": il filtro «" + k + "» " + (on ? "spento" : "acceso")); });
        if (!q) detto.push(cosa + " " + attese.length);
        return attese.length;
      }
      // da soli
      for (var i = 0; i < K.length; i++) { filtro(P, K[i]).click(); await W.dorme(250); deve(K[i], [K[i]]); filtro(P, K[i]).click(); await W.dorme(250); deve("di nuovo tutti", []); }
      // insieme: Online + Bot, Online + Stesso telefono + Torneo
      filtro(P, "online").click(); filtro(P, "bot").click(); await W.dorme(250);
      if (!deve("online + bot", ["online", "bot"])) err.push(mis + "online + bot: nessun gioco (non si vede la combinazione)");
      filtro(P, "bot").click(); filtro(P, "telefono").click(); filtro(P, "torneo").click(); await W.dorme(250);
      deve("online + telefono + torneo", ["online", "telefono", "torneo"]);
      filtro(P, "telefono").click(); filtro(P, "torneo").click(); await W.dorme(250);
      // con la categoria: Carte + Online, poi Festa + Torneo = nessuno
      categoria(P, "carte").click(); await W.dorme(250);
      deve("carte + online", ["online"], "carte");
      filtro(P, "online").click(); await W.dorme(250);
      deve("carte", [], "carte");
      categoria(P, "festa").click(); filtro(P, "torneo").click(); await W.dorme(300);
      if (deve("festa + torneo", ["torneo"], "festa")) err.push(mis + "festa + torneo dovrebbe essere vuoto");
      var vuoto = d.querySelector(".home .tm-nessuno");
      if (vuoto) {
        if (!/Nessun gioco così/.test(vuoto.textContent) || !/togli/i.test(vuoto.textContent)) err.push(mis + "la riga vuota dice «" + vuoto.textContent.trim() + "»");
        var tasto = vuoto.querySelector("button");
        if (!tasto) err.push(mis + "la riga vuota non ha il tocco per togliere i filtri");
        else { tasto.click(); await W.dorme(300); deve("tolti i filtri (festa)", [], "festa"); }
      }
      categoria(P, "tutti").click(); await W.dorme(250);
      deve("di nuovo tutti", []);
      // si torna in home (come uscendo da un gioco): i filtri restano solo finché l'app è aperta; riaprendo l'app tutti spenti
      filtro(P, "bot").click(); await W.dorme(200);
      P.SGCuore.schermataHome(); await W.dorme(500);
      var b2 = filtro(P, "bot");
      if (!b2 || b2.getAttribute("aria-pressed") !== "true") err.push(mis + "tornando in home il filtro «Bot» si è spento");
      try { if (Object.keys(P.localStorage).some(function (k) { return /filtr/i.test(k); })) err.push(mis + "i filtri sono salvati sul telefono"); } catch (e) {}
      if (q < TEL.length - 1) { var f = document.getElementById("tel-" + nm); if (f) f.remove(); }
    }
    if (err.length) no(err.slice(0, 12).join(" · ") + (err.length > 12 ? " … (" + err.length + ")" : ""));
    return detto.join(", ");
  } });
})();
