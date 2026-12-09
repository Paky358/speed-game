// 🌐 I SIMBOLINI DEI MODI SULLE TESSERE (2 dic 2026, il proprietario tramite il Cervello: «dei simbolini da mettere a destra per far
// capire che i giochi si possono fare online, sullo stesso dispositivo o per il torneo a eliminazione… a sinistra va solamente da
// quanti a quanti si può giocare»). Sullo stesso telefono, senza rete.
// hsf: le foto (con prezzo/difetti/foto.js: W.scatta; W.__pfOpz.tag = "prima" / "dopo"): la home su 360x780 e 360x640 e una home
//      «lunga» (360 x tutta l'altezza) da cui si ritagliano le tessere; in W.__pfLog dove sta ogni tessera e i suoi simboli.
// hs1: la prova. Su 360x640, 360x780 e 412x915: in ogni tessera a sinistra solo i giocatori (niente «Online», niente «torneo»),
//      a destra i simboli giusti per quel gioco (presi dai dati), mai sopra i giocatori, mai tagliati, dentro la tessera;
//      la riga che li spiega c'è; nella scelta del gioco della Sala e del torneo le stesse tessere coi simboli.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  // dove sta ogni tessera della home (in px dell'iframe) e cosa c'è scritto in basso
  function tessere(w) {
    var d = w.document;
    return [].map.call(d.querySelectorAll(".home .griglia-giochi .tessera[data-gioco]"), function (t) {
      var r = t.getBoundingClientRect(), m = t.querySelector(".meta"), s = t.querySelector(".tess-modi");
      var rm = m ? m.getBoundingClientRect() : null, rs = s ? s.getBoundingClientRect() : null;
      var simb = s ? [].map.call(s.querySelectorAll("[data-modo]"), function (x) { return x.getAttribute("data-modo"); }) : [];
      var icone = s ? [].map.call(s.querySelectorAll("[data-modo]"), function (x) { var q = x.getBoundingClientRect(); return { l: q.left, r: q.right, t: q.top, b: q.bottom }; }) : [];
      return { id: t.getAttribute("data-gioco"), x: r.left, y: r.top, w: r.width, h: r.height, meta: m ? m.textContent.trim() : "", simb: simb,
        rm: rm && { l: rm.left, r: rm.right, t: rm.top, b: rm.bottom, sw: m.scrollWidth, cw: m.clientWidth },
        rs: rs && { l: rs.left, r: rs.right, t: rs.top, b: rs.bottom }, icone: icone, tr: { l: r.left, r: r.right, t: r.top, b: r.bottom } };
    });
  }
  async function apri(nm, L, Al) {
    var P = await W.apriTel(nm, { x: 0, salaSempre: true });
    W.misuraTel(nm, L, Al, 1150);
    await W.dorme(900);
    if (!await W.aspetta(function () { return P.document.querySelector(".home .griglia-giochi .tessera[data-gioco]"); }, 8000)) no("non vedo la home");
    await W.dorme(900);
    return P;
  }
  COPIONE.aggiungi("hsf", { nome: "Foto: la home coi simbolini dei modi", fai: async function () {
    var tag = (W.__pfOpz && W.__pfOpz.tag) || "foto", diario = W.__pfLog = [];
    var MIS = [[360, 780], [360, 640]];
    for (var q = 0; q < MIS.length; q++) {
      var nm = "H" + q, P = await apri(nm, MIS[q][0], MIS[q][1]);
      // (la prima riga di tessere in vista: si scorre fino alle tessere)
      var g = P.document.querySelector(".home .griglia-giochi"), sc = P.document.querySelector(".home .contenuto") || P.document.scrollingElement;
      await W.scatta(nm, "home-" + MIS[q].join("x") + "-" + tag);
      if (g) { g.scrollIntoView({ block: "start" }); await W.dorme(500); await W.scatta(nm, "home-" + MIS[q].join("x") + "-" + tag + "-tessere"); }
      var f = document.getElementById("tel-" + nm); if (f) f.remove();
    }
    // la home lunga: tutte le tessere in una foto, da ritagliare
    var P2 = await apri("HL", 360, 780), h = P2.document.querySelector(".home .griglia-giochi");
    var alto = Math.ceil(h.getBoundingClientRect().bottom + 40);
    W.misuraTel("HL", 360, Math.max(780, alto + 200), 1150); await W.dorme(1200);
    diario.push({ file: "home-lunga-" + tag, tessere: tessere(P2) });
    await W.scatta("HL", "home-lunga-" + tag);
    return diario[0].tessere.length + " tessere";
  } });
})();
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  // quello che deve esserci, dai dati (gli esempi del proprietario e un gioco per ogni combinazione)
  var ATTESI = { impostore: "online,telefono", horto: "online,bot", hockey: "telefono,bot", tris: "online,telefono,torneo,bot", scopa: "online,torneo,bot",
    scarabocchio: "online", astafanta: "online,telefono", asta: "online,telefono", poker: "online,bot", pallamatta: "online,telefono", prezzo: "online,telefono,bot" };
  function controlla(P, dove, err) {
    var d = P.document, tt = [].slice.call(d.querySelectorAll(dove + " .griglia-giochi .tessera[data-gioco]"));
    if (!tt.length) { err.push(dove + ": nessuna tessera"); return 0; }
    tt = tt.filter(function (t) { return t.getBoundingClientRect().width > 0; });   // (le tessere nascoste non contano)
    tt.forEach(function (t) {
      var id = t.getAttribute("data-gioco"), m = t.querySelector(".meta"), g = m && m.querySelector(".tm-gioc"), s = m && m.querySelector(".tess-modi");
      if (!m || !g) { err.push(id + ": manca la riga dei giocatori"); return; }
      var tx = g.textContent.trim();
      if (!/^👥 \d+(–\d+)?$|^👤 1$/.test(tx)) err.push(id + ": a sinistra «" + tx + "»");
      if (/Online|giocatori|torneo/i.test(m.textContent)) err.push(id + ": nella riga c'è ancora «" + m.textContent.trim() + "»");
      if (g.scrollWidth > g.clientWidth + 1) err.push(id + ": giocatori tagliati");
      var simb = s ? [].map.call(s.querySelectorAll("[data-modo]"), function (x) { return x.getAttribute("data-modo"); }).join(",") : "";
      if (!simb) err.push(id + ": nessun simbolo");
      if (ATTESI[id] && ATTESI[id] !== simb) err.push(id + ": simboli «" + simb + "», attesi «" + ATTESI[id] + "»");
      var rt = t.getBoundingClientRect(), rg = g.getBoundingClientRect();
      if (s) [].forEach.call(s.querySelectorAll("[data-modo]"), function (x) {
        var r = x.getBoundingClientRect();
        if (r.width < 11.5 || r.height < 11.5) err.push(id + ": simbolo piccolo (" + Math.round(r.width) + " px)");
        if (r.left < rt.left + 4 || r.right > rt.right - 4 || r.bottom > rt.bottom - 2) err.push(id + ": simbolo «" + x.getAttribute("data-modo") + "» fuori dalla tessera");
        if (r.left < rg.right + 2 && r.right > rg.left) err.push(id + ": simbolo sopra i giocatori");
        if (P.getComputedStyle(x).visibility === "hidden" || +P.getComputedStyle(x).opacity < 0.5) err.push(id + ": simbolo nascosto");
      });
    });
    var leg = d.querySelector(dove + " .tm-legenda, " + dove + " .tm-filtri");   // (in home dal 4 dic 2026 la riga è fatta di filtri: home-filtri.js)
    if (!leg || leg.hidden || !leg.getBoundingClientRect().height) err.push(dove + ": manca la riga che spiega i simboli");
    else {
      var lr = leg.getBoundingClientRect();
      if (lr.left < 0 || lr.right > P.innerWidth) err.push(dove + ": la riga dei simboli esce dallo schermo");
      if (lr.height > (leg.classList.contains("tm-filtri") ? 34 : 24)) err.push(dove + ": la riga dei simboli va a capo (" + Math.round(lr.height) + " px)");
    }
    return tt.length;
  }
  COPIONE.aggiungi("hs1", { nome: "Home: giocatori a sinistra, simbolini dei modi a destra", fai: async function () {
    var err = [], conti = [], TEL = [[360, 640], [360, 780], [412, 915], [320, 640]];
    for (var q = 0; q < TEL.length; q++) {
      var nm = "S" + q, P = await W.apriTel(nm, { x: 0, salaSempre: true });
      W.misuraTel(nm, TEL[q][0], TEL[q][1], 1150); await W.dorme(900);
      if (!await W.aspetta(function () { return P.document.querySelector(".home .griglia-giochi .tessera[data-gioco]"); }, 8000)) no("non vedo la home");
      await W.dorme(600);
      var e = []; conti.push(controlla(P, ".home", e));
      e.forEach(function (x) { err.push(TEL[q].join("x") + " " + x); });
      if (q < TEL.length - 1) { var f = document.getElementById("tel-" + nm); if (f) f.remove(); }
    }
    // la Sala: «Gioca online» → «Scegli il gioco»: le stesse tessere coi simboli e la riga che li spiega
    if (!W.clicca(P, /Gioca online/)) no("in home non c'è «Gioca online»");
    if (!await W.aspetta(function () { return P.document.querySelector(".saletta-schermo"); }, 8000)) no("la Sala non si apre");
    await W.dorme(600);
    if (!P.document.querySelector(".sala-sceglie")) P.SGCuore.salaScegliGioco({ scelgoIo: true });   // (come il tasto della saletta)
    if (!await W.aspetta(function () { return P.document.querySelector(".sala-sceglie .tessera[data-gioco]"); }, 6000)) no("nella Sala non si apre la scelta del gioco («" + W.testo(P).slice(0, 80) + "»)");
    await W.dorme(500);
    var es = [], ns = controlla(P, ".sala-sceglie", es);
    es.forEach(function (x) { err.push("Sala " + x); });
    if (err.length) no(err.slice(0, 12).join(" · ") + (err.length > 12 ? " … (" + err.length + ")" : ""));
    return conti.join("/") + " tessere in home su 4 telefoni, " + ns + " nella Sala: giocatori a sinistra, simboli giusti, niente tagliato";
  } });
})();
