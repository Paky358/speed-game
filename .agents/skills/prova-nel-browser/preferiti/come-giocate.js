// 🎮 «COME GIOCATE?» (26 nov 2026, chat «🎮 Come giocate?», il proprietario: «i rettangoli sono un po' piccoli… non le voglio
// giganti… togliamo l'avatar sotto»). Sullo stesso telefono, senza rete: la schermata di 4 giochi con un numero di modi diverso
// (Scarabocchio 2, Linea del tempo 3, Calcio Biliardo 5, Calcio Biliardo con la Compagnia 6) su 360x640, 360x780 e 412x915.
// cgf: le foto (con prezzo/difetti/foto.js: W.scatta), e intanto le misure in W.__pfLog.
// cg1: la prova. Nessun avatar sotto i riquadri; i riquadri alti uguali in TUTTI i giochi e su tutti i telefoni (mai sotto 84 px,
//      mai sopra 96: non si allungano per riempire); titolo e frase della stessa misura dappertutto; dove ci stanno, il blocco
//      sta al centro dello spazio (sopra e sotto lo stesso vuoto, ±12 px) e niente scorre; dove non ci stanno (360x640 da 5
//      modi) si scorre; «📖 Come si gioca» (col libro) sta subito sotto l'ultima tessera, al centro, e non c'è più niente in fondo; ogni riquadro ha il testo intero (niente tagliato).
// 🎬 (4 dic 2026, la pagina del gioco) cg1 rifatta: la copertina in alto larga quanto lo schermo, nome, pillole con la durata, la
//      frase; i riquadri 72-100 px con le scritte di sempre; uno solo lampone pieno (.primo); «🔑 Ho un codice» è una scritta sulla
//      riga di «Come si gioca» (mai un riquadro), la riga al centro subito sotto le tessere; il blocco dei riquadri al centro dello
//      spazio sotto la frase (±12 px) dove non si scorre.
// cg2: il volo. Dalla tessera: la copertina vola (.pg-volo) e dopo 0,7 s non resta niente; un riquadro si tocca a metà volo; ‹ la
//      riporta nella tessera; con «riduci movimento» e tornando dalle regole niente volo.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  var GIOCHI = [["Scarabocchio", "scarabocchio", 0], ["La linea del tempo", "linea", 0], ["Calcio Biliardo", "calcio", 0], ["Calcio Biliardo", "calcio-comp", 1]];
  var TEL = [[360, 640], [360, 780], [412, 915]];
  function conComp(w) {
    var ora = Date.now();
    w.localStorage.setItem("sg-compagnie", JSON.stringify([{ c: "KFRTPQ", n: "Quelli del giovedì", e: "🍻", rv: 0, t: ora - 9000, u: ora - 9000 }]));
  }
  function misure(w) {
    var d = w.document, s = d.querySelector(".schermata"), gr = d.querySelector(".modo-scelta");
    if (!s || !gr) return null;
    var tess = [].map.call(gr.querySelectorAll(".modo-grande"), function (b) {
      var r = b.getBoundingClientRect(), t = b.querySelector(".mg-tit"), so = b.querySelector(".mg-sotto");
      var cs = w.getComputedStyle(t), cs2 = so ? w.getComputedStyle(so) : null;
      return { testo: b.innerText.replace(/\s+/g, " ").trim(), h: Math.round(r.height), alto: Math.round(r.top), basso: Math.round(r.bottom),
        tit: cs.fontSize, sot: cs2 ? cs2.fontSize : "", tagliato: b.scrollHeight > b.clientHeight + 1 || (so && so.scrollHeight > so.clientHeight + 1) };
    });
    var c = gr.parentNode, rc = c.getBoundingClientRect(), rg = gr.getBoundingClientRect();
    var come = c.querySelector(".mg-come"), rk = come ? come.getBoundingClientRect() : null, H = w.innerHeight;
    var ult = gr.lastElementChild.getBoundingClientRect(), fine = rk ? rk.bottom : rg.bottom;
    var scorre = c.scrollHeight > c.clientHeight + 1 || d.documentElement.scrollHeight > H + 1;
    // (27 nov 2026) «📖 Come si gioca» subito sotto l'ultima tessera, al centro, col libro; nel piede non c'è più niente
    var vede = false; if (rk) { c.scrollTop = c.scrollHeight; vede = come.getBoundingClientRect().bottom <= H + 1; c.scrollTop = 0; }
    return { tess: tess, avatar: !!d.querySelector(".modo-avatar"), sopra: Math.round(rg.top - rc.top + c.scrollTop), sotto: Math.round(c.scrollHeight - (fine - rc.top + c.scrollTop)),
      scorre: scorre, come: rk ? { testo: come.innerText.trim(), libro: /📖/.test(come.textContent), sotto: Math.round(rk.top - ult.bottom),
        centro: Math.round((rk.left + rk.right) / 2 - (rg.left + rg.right) / 2), h: Math.round(rk.height), font: w.getComputedStyle(come).fontSize, vede: vede, inVista: !scorre ? rk.bottom <= H + 1 : null } : null,
      piedeVuoto: !(d.querySelector(".schermata .piede") || { textContent: "" }).textContent.trim(), H: H,
      pg: (function () {   // 🎬 la pagina del gioco
        var h = d.querySelector(".pg-hero"), inf = d.querySelector(".pg-info"), lk = d.querySelector(".pg-link"); if (!h || !inf) return null;
        var rh = h.getBoundingClientRect(), ri = inf.getBoundingClientRect(), rl = lk ? lk.getBoundingClientRect() : null;
        return { heroL: Math.round(rh.width), heroA: Math.round(rh.height), W: w.innerWidth, nome: (d.querySelector(".pg-nome") || {}).textContent || "",
          pillole: (d.querySelector(".pg-pillole") || {}).textContent || "", frase: ((d.querySelector(".pg-frase") || {}).textContent || "").length,
          primi: gr.querySelectorAll(".modo-grande.primo").length, codiceTessera: [].some.call(gr.querySelectorAll(".modo-grande"), function (b) { return /ho un codice/i.test(b.textContent); }),
          codice: !!d.querySelector(".pg-link .pg-codice"), lkCentro: rl ? Math.round((rl.left + rl.right) / 2 - w.innerWidth / 2) : null,
          lkSotto: rl ? Math.round(rl.top - ult.bottom) : null, vuotoSopra: Math.round(rc.top - ri.bottom), vuotoSotto: Math.round(H - rc.bottom) };
      })() };
  }
  async function giro(fai) {
    var dati = [];
    for (var q = 0; q < TEL.length; q++) for (var k = 0; k < GIOCHI.length; k++) {
      var L = TEL[q][0], Al = TEL[q][1], gi = GIOCHI[k], nm = "T" + q + k;
      var P = await W.apriTel(nm, { x: 0, salaSempre: true, prima: gi[2] ? conComp : null });
      W.misuraTel(nm, L, Al, 1150);
      await W.dorme(700);
      var tess = await W.aspetta(function () { return A.tessera(P, gi[0]); }, 8000); if (!tess) no("non trovo la tessera " + gi[0]);
      tess.click();
      if (!await W.aspetta(function () { return P.document.querySelector(".modo-scelta"); }, 5000)) no(gi[0] + ": non si apre «Come giocate?»");
      await W.dorme(1100);
      var m = misure(P); m.gioco = gi[1]; m.tel = L + "x" + Al; dati.push(m);
      await fai(nm, gi[1] + "-" + L + "x" + Al, m);
      var f = document.getElementById("tel-" + nm); if (f) f.remove();
    }
    return dati;
  }

  COPIONE.aggiungi("cgf", { nome: "Foto: «Come giocate?» in 4 giochi su 3 telefoni", fai: async function () {
    var diario = W.__pfLog = [];
    await giro(async function (nm, file, m) { diario.push({ file: file, m: m }); await W.scatta(nm, file); });
    return diario.length + " foto";
  } });

  COPIONE.aggiungi("cg1", { nome: "«Come giocate?»: riquadri uguali, niente avatar, al centro", fai: async function () {
    var dati = await giro(async function () {}), err = [], hs = {}, tit = {}, sot = {};
    dati.forEach(function (m) {
      var chi = m.gioco + " " + m.tel;
      if (m.avatar) err.push(chi + ": c'è ancora l'avatar");
      m.tess.forEach(function (t) {
        hs[t.h] = 1; tit[t.tit] = 1; if (t.sot) sot[t.sot] = 1;
        if (t.h < 72 || t.h > 100) err.push(chi + ": riquadro alto " + t.h + " px («" + t.testo.slice(0, 30) + "»)");
        if (t.tagliato) err.push(chi + ": testo tagliato in «" + t.testo.slice(0, 30) + "»");
      });
      var puoScorrere = m.tel === "360x640" && m.tess.length >= (m.pg ? 4 : 5) || m.pg && m.tel === "360x780" && m.tess.length >= 5;   // (🎬 con la copertina in alto, sempre intera: da 4 modi in su sul telefono basso, da 5 su quello medio)   // (sul telefono basso da 5 modi in su si scorre: meglio che rimpicciolire)
      if (!puoScorrere && m.scorre) err.push(chi + ": scorre (" + m.tess.length + " riquadri)");
      var p = m.pg;
      if (!p) err.push(chi + ": non c'è la pagina del gioco (copertina e nome)");
      else {
        if (Math.abs(p.heroL - p.W) > 1 || p.heroA < 128) err.push(chi + ": copertina " + p.heroL + "x" + p.heroA + " (schermo " + p.W + ")");
        if (!p.nome || !/⏱/.test(p.pillole) || !/\d/.test(p.pillole) || p.frase < 10) err.push(chi + ": nome/pillole/frase: «" + p.nome + "» «" + p.pillole + "» " + p.frase);
        if (p.primi !== 1) err.push(chi + ": riquadri lampone pieni: " + p.primi);
        if (p.codiceTessera || !p.codice) err.push(chi + ": «Ho un codice» " + (p.codiceTessera ? "è ancora un riquadro" : "non c'è"));
        if (Math.abs(p.lkCentro) > 3) err.push(chi + ": la riga «Ho un codice · Come si gioca» non è al centro (" + p.lkCentro + " px)");
        if (p.lkSotto < 0 || p.lkSotto > 24) err.push(chi + ": la riga di «Come si gioca» non è subito sotto le tessere (" + p.lkSotto + " px)");
        if (!m.scorre && Math.abs(p.vuotoSopra - p.vuotoSotto) > 12) err.push(chi + ": i riquadri non sono al centro dello spazio (sopra " + p.vuotoSopra + ", sotto " + p.vuotoSotto + ")");
      }
      var k = m.come;
      if (!k) err.push(chi + ": non c'è «📖 Come si gioca»");
      else {
        if (!/Come si gioca/.test(k.testo) || !k.libro) err.push(chi + ": la scritta è «" + k.testo + "» (senza libro?)");
        if (k.h < 44) err.push(chi + ": «Come si gioca» troppo basso per il dito (" + k.h + " px)");
        if (!k.vede) err.push(chi + ": «Come si gioca» non si raggiunge scorrendo");
        if (k.inVista === false) err.push(chi + ": «Come si gioca» fuori dallo schermo");
      }
      if (!m.piedeVuoto) err.push(chi + ": in fondo allo schermo c'è ancora qualcosa");
    });
    if (Object.keys(hs).length > 2) err.push("riquadri di altezze diverse: " + Object.keys(hs).join(", "));
    if (Object.keys(tit).length > 1) err.push("titoli di misure diverse: " + Object.keys(tit).join(", "));
    if (Object.keys(sot).length > 1) err.push("frasi di misure diverse: " + Object.keys(sot).join(", "));
    if (err.length) no(err.join(" · "));
    return dati.length + " schermate · «Come si gioca» " + dati[0].come.font + ", " + dati.map(function (m) { return m.come.sotto; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join("/") + " px sotto · riquadri " + Object.keys(hs).join("/") + " px · titolo " + Object.keys(tit).join("/") + " · frase " + Object.keys(sot).join("/");
  } });

  COPIONE.aggiungi("cg2", { nome: "La pagina del gioco: il volo dalla tessera, a metà volo, indietro, riduci movimento", fai: async function () {
    var err = [], P = await W.apriTel("V1", { x: 0, salaSempre: true });
    W.misuraTel("V1", 360, 780, 1150); await W.dorme(700);
    var t = await W.aspetta(function () { return A.tessera(P, "La linea del tempo"); }, 8000); if (!t) no("non trovo la Linea del tempo");
    t.scrollIntoView({ block: "center" }); await W.dorme(300);
    var y0 = P.scrollY; t.click();
    if (!P.document.querySelector(".pg-volo")) err.push("toccata la tessera, la copertina non vola");
    if (!P.document.querySelector(".pg-fantasma")) err.push("la home non resta sotto a sfumare");
    if (!P.document.querySelector(".pg-hero")) err.push("la pagina non c'è subito");
    await W.dorme(800);
    if (P.document.querySelector(".pg-volo, .pg-fantasma")) err.push("dopo 0,8 s il volo è ancora sullo schermo");
    if (P.getComputedStyle(P.document.querySelector(".pg-hero")).opacity !== "1") err.push("la copertina della pagina resta nascosta");
    // ‹: la copertina rientra nella sua tessera, la lista torna dov'era
    P.document.querySelector(".schermata.modo-fissa .testa .btn").click();
    if (!P.document.querySelector(".home")) err.push("‹ non torna in home");
    if (!P.document.querySelector(".pg-volo")) err.push("tornando, la copertina non rientra nella tessera");
    if (Math.abs(P.scrollY - y0) > 2) err.push("tornando, la lista non è dov'era (" + P.scrollY + " invece di " + y0 + ")");
    await W.dorme(700);
    if (P.document.querySelector(".pg-volo, .pg-fantasma")) err.push("tornati, il volo resta sullo schermo");
    var ic = P.document.querySelector('.home .tessera[data-gioco="timeline"] .illustr') || P.document.querySelector('.home .tessera[data-gioco="timeline"] .icona');
    if (ic && ic.style.opacity === "0") err.push("la copertina della tessera resta nascosta");
    // a metà volo un riquadro si tocca subito
    t = A.tessera(P, "La linea del tempo"); t.click(); await W.dorme(150);
    if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) err.push("a metà volo «Su questo telefono» non si tocca");
    await W.dorme(100);
    if (P.document.querySelector(".pg-volo, .pg-fantasma")) err.push("toccato un riquadro a metà volo, il volo resta sullo schermo");
    if (P.document.querySelector(".pg-hero")) err.push("toccato un riquadro a metà volo, si resta sulla pagina");
    // dalle regole: la pagina e basta
    var Q = await W.apriTel("V2", { x: 0, salaSempre: true }); W.misuraTel("V2", 360, 780, 1150); await W.dorme(700);
    t = await W.aspetta(function () { return A.tessera(Q, "La linea del tempo"); }, 8000); t.click(); await W.dorme(800);
    W.clicca(Q, /Come si gioca/, ".mg-come"); await W.dorme(300); W.clicca(Q, /Ho capito/); await W.dorme(50);
    if (!Q.document.querySelector(".pg-hero")) err.push("dalle regole non si torna alla pagina del gioco");
    if (Q.document.querySelector(".pg-volo")) err.push("tornando dalle regole la copertina vola");
    // «riduci movimento»: niente volo
    Q.document.querySelector(".schermata.modo-fissa .testa .btn").click(); await W.dorme(700);
    var mm = Q.matchMedia; Q.matchMedia = function (q) { return /reduced-motion/.test(q) ? { matches: true, addEventListener: function () {}, addListener: function () {} } : mm.call(Q, q); };
    A.tessera(Q, "La linea del tempo").click();
    if (Q.document.querySelector(".pg-volo, .pg-fantasma")) err.push("con «riduci movimento» la copertina vola");
    if (!Q.document.querySelector(".pg-hero")) err.push("con «riduci movimento» non c'è la pagina");
    ["V1", "V2"].forEach(function (n) { var f = document.getElementById("tel-" + n); if (f) f.remove(); });
    if (err.length) no(err.join(" · "));
    return "volo andata e ritorno, a metà volo, dalle regole, riduci movimento: tutto a posto";
  } });
})();
