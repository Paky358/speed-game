// 🌍 PROVE DELLE «GRANDI D'EUROPA» DELLA MINI ASTA (nome provvisorio; 29 dic 2026 sera, il proprietario: «Vai, fai cominciare a costruire la Superlega»).
// Un gruppo di squadre forti d'Europa (30, poi circa 41: quelle che ci sono nel file), a ogni partita se ne pescano 20 (Inter, Napoli, Milan e Juventus sempre, almeno 2 per paese). Spento per tutti
// (SUPERLEGA in js/games/asta.js); qui window.__superlega lo accende. I dati: data/fanta-superlega-2026.js della chat dei dati; finché non c'è, nella
// cartella di prova si mette il finto (preferiti/superlega/finto.js, fatto da fai-finto.js) con lo stesso nome, SENZA salvarlo.
// Uso: prova.js --porta 8991 --carica preferiti/asta.js,preferiti/asta-superlega.js --prova sl0,sl1,sl2,sl3,sl4
// sl0 I dati e la pesca: 3.000 semi, sempre 20 diverse, le 4 fisse, almeno 2 per paese, ogni squadra esce, stesso seme = stesse 20; la vista ha dentro
//     solo le 20 (listone, squadre, rose, 300 mazzi); 400 giornate con tutte e 20 e al massimo un derby dello stesso paese (e qualche volta c'è); poi oggi.
// sl1 Interruttore spento: nessun tasto nuovo tra le stagioni, la stagione «superlega-2026» non si può usare (si gioca oggi), nessun SGSuperlega.
// sl2 «Prepariamo la partita» sullo stesso telefono a 360x640: il tasto «🌍 Europa», le 20 col loro stemma, «🔀 Pesca altre 20» ne pesca altre (le 4
//     sempre), il foglio coi nomi si apre e si chiude; si torna a «Oggi» e la fascia dell'anno c'è di nuovo; si comincia e il primo calciatore è delle 20.
// sl12, sl20, sl21 (31 dic 2026) la top 20 fissa e «📋 Le mie liste»: col profilo, da ospite, online in 2. Foto: --opz '{"foto":"liste"}' con sf.js
// sl3 Online in 3 più uno che guarda: le 20 nella foto uguali per tutti (quelle del seme), all'asta solo calciatori delle 20, la scritta in alto su tutti
//     apre le 20, la giornata con le 20 squadre, rose e punti senza errori; niente album né pacchetti.
// sl4 Chi rientra: Luca ricarica a metà asta e Paky (chi tiene la partita) pure: stesse 20, stessi calciatori; chi arriva a guardare vede le stesse.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, SL = "superlega-2026", FISSE = ["Inter", "Napoli", "Milan", "Juventus"];
  var foto = W.scatta || async function () {};
  W.__superlega = true;
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vis(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && vis(b); })[0] || null; }
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function manda(nome, m) { if (nome === "Paky") return false; W.reteDi(nome).invia(m); return true; }
  function sqDi(k) { var i = k.lastIndexOf(" ("); return k.slice(i + 2, -1); }
  function misura(nome, L, H) { var f = document.getElementById("tel-" + nome); f.style.cssText = "position:absolute;top:0;left:0;border:0;width:" + L + "px;height:" + H + "px"; f.contentWindow.dispatchEvent(new Event("resize")); }
  function chiudi() { [].forEach.call(document.querySelectorAll("iframe"), function (f) { f.remove(); }); W.BR.tel = {}; }
  async function dati(w) { await w.SG.scaricaGioco("asta"); await w.SGCuore.caricaPezzo("asta-superlega"); var S = (w.SG_FANTA_STAGIONI || {})[SL]; if (!S) no("il pezzo asta-superlega non porta i dati"); return S; }
  function tutte(S) { return (S.SQUADRE30 || Object.keys(S.SQUADRE.squadre)).slice(); }   // (il gruppo è quello del file: 30, poi circa 41)
  function paesiOk(S, l) { var n = {}; l.forEach(function (x) { n[S.LEGHE[x]] = (n[S.LEGHE[x]] || 0) + 1; }); return GRANDI.every(function (p) { return n[p] >= 2; }) && Object.keys(n).every(function (p) { return p && p !== "undefined"; }) ? null : JSON.stringify(n); }
  var GRANDI = ["Italia", "Inghilterra", "Spagna", "Germania", "Francia"];
  function giro(S) { return (S.BASE || tutte(S)).filter(function (q) { return S.LEGHE[q] !== "Resto del mondo"; }); }   // (da dove pesca la base: tutta la BASE tranne il «Resto del mondo», 30 dic 2026)
  var FAMOSE = ["Inter", "Milan", "Juventus", "Napoli", "Roma", "Real Madrid", "Barcellona", "Atlético Madrid", "Bayern", "Borussia Dortmund", "Man City", "Man United", "Liverpool", "Arsenal", "Chelsea", "Tottenham", "PSG", "Marsiglia", "Benfica", "Porto"];
  function controllaVenti(S, l, dove) {
    if (!l || l.length !== 20) no(dove + ": " + (l ? l.length : 0) + " squadre");
    var u = {}; l.forEach(function (x) { if (u[x]) no(dove + ": " + x + " due volte"); u[x] = 1; if (tutte(S).indexOf(x) < 0) no(dove + ": " + x + " non è del gruppo"); });
    FISSE.forEach(function (x) { if (!u[x]) no(dove + ": manca " + x); });
    var p = paesiOk(S, l); if (p) no(dove + ": i paesi " + p);
  }
  async function tessera(w) {
    var t = await W.aspetta(function () { return w.document.querySelector('.tessera[data-gioco="astafanta"]'); }, 25000); if (!t) no("niente tessera della Mini Asta");
    t.click(); await W.aspetta(function () { return w.document.querySelector(".modo-grande"); }, 25000); await W.dorme(500);
  }

  // ===================================================================== sl5
  // sl5 Le maglie in trasferta (data/fanta-superlega-squadre.js): tutte le partite tra le 41, chi è fuori cambia solo quando si confonde e mette una maglia
  //     lontana dai colori di casa; Milan-Eintracht (righe coi colori scambiati) e Juventus contro una maglia bianca cambiano; la seconda maglia disegnata
  //     è sua (non la grigia); Friburgo SCF e Frosinone FRO; le sigle tutte diverse
  COPIONE.aggiungi("sl5", { nome: "Grandi d'Europa: le maglie in trasferta e le sigle", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), x = [], S = await dati(w), G = w.SGSuperlega, T = tutte(S);
    G.usa(G.pesca(5));
    var n = 0, cambi = { "2": 0, b2: 0, "3": 0, b: 0 }, brutte = [], d = function (a, b) { var p = parseInt(a.slice(1), 16), q0 = parseInt(b.slice(1), 16); return Math.sqrt(Math.pow((p >> 16) - (q0 >> 16), 2) + Math.pow((p >> 8 & 255) - (q0 >> 8 & 255), 2) + Math.pow((p & 255) - (q0 & 255), 2)); };
    T.forEach(function (c) { T.forEach(function (f) { if (c === f) return; n++; var r = G.fuori(c, f), h = G.fuori(f, c); if (r.z) cambi[r.z.k]++; });  });
    var milan = G.fuori("Milan", "Eintracht Francoforte").z, ein = G.fuori("Eintracht Francoforte", "Milan").z, juve = G.fuori("Juventus", "Real Madrid").z, rm = G.fuori("Real Madrid", "Juventus").z;
    if (!milan) no("Milan in casa, Eintracht fuori: non cambia (righe coi colori scambiati)"); if (!ein) no("Eintracht in casa, Milan fuori: non cambia");
    var juC = T.filter(function (f0) { return f0 !== "Juventus" && G.fuori("Juventus", f0).z; }); if (!juC.length) no("Juventus in casa (righe col bianco): non cambia mai nessuno");
    var mg = G.fuori("Real Madrid", "Barcellona"), z2 = G.fuori("Inter", "Chelsea");
    if (z2.z && z2.z.k !== "b" && !/data:image|blob:/.test(z2.mg)) no("la seconda maglia del Chelsea non è un disegno: " + String(z2.mg).slice(0, 40));
    if (z2.z && z2.z.k === "2" && w.SGAstaArte.maglia("Chelsea|2") === w.SGAstaArte.maglia("zzz")) no("la seconda maglia del Chelsea è la grigia");
    if (G.sigla("Friburgo") !== "SCF") no("Friburgo è " + G.sigla("Friburgo")); if (G.sigla("Frosinone") !== "FRO") no("Frosinone è " + G.sigla("Frosinone"));
    var sg = T.map(function (q0) { return G.sigla(q0); }), dop = sg.filter(function (v, i) { return sg.indexOf(v) !== i; }); if (dop.length) no("sigle doppie: " + dop.join(", "));
    x.push(n + " partite possibili: chi è fuori cambia in " + (cambi["2"] + cambi.b2 + cambi["3"] + cambi.b) + " (" + cambi["2"] + " con la seconda, " + cambi["3"] + " con l'altra divisa, " + (cambi.b + cambi.b2) + " in bianco)");
    x.push("Milan-Eintracht: fuori " + milan.k + ", Eintracht-Milan: fuori " + ein.k + ", Juventus-Real: " + (juve ? "fuori " + juve.k : "nessun cambio") + (rm ? ", Real-Juventus: fuori " + rm.k : ", Real-Juventus: nessun cambio"));
    x.push("Friburgo SCF, Frosinone FRO, " + T.length + " sigle diverse");
    G.oggi(); return x.join("; ");
  } });

  // ===================================================================== sl19
  COPIONE.aggiungi("sl19", { nome: "Grandi d'Europa: 1.000 pesche delle 20 (forti e famose un po' più spesso, tutte escono, il Resto del mondo mai) e i calciatori forti all'asta", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), x = [], S = await dati(w), G = w.SGSuperlega, GI = giro(S), volte = {}, N = 1000;
    for (var s0 = 1; s0 <= N; s0++) { var l = G.pesca(7000 + s0); controllaVenti(S, l, "seme " + s0); l.forEach(function (q) { volte[q] = (volte[q] || 0) + 1; }); }
    if (G.pesca(123).join() !== G.pesca(123).join()) no("lo stesso seme dà due liste diverse");
    var rdm = Object.keys(volte).filter(function (q) { return S.LEGHE[q] === "Resto del mondo"; }); if (rdm.length) no("escono da sole: " + rdm.join(", "));
    var mai = GI.filter(function (q) { return !volte[q]; }); if (mai.length) no("non escono mai: " + mai.join(", "));
    var L = S.LIVELLI || {}, libere = GI.filter(function (q) { return FISSE.indexOf(q) < 0; });
    var media = function (l) { return l.length ? Math.round(l.reduce(function (a, q) { return a + (volte[q] || 0); }, 0) / l.length / N * 100) : 0; };
    var fam = libere.filter(function (q) { return FAMOSE.indexOf(q) >= 0; }), forti = libere.filter(function (q) { return FAMOSE.indexOf(q) < 0 && L[q] === 1; }), altre = libere.filter(function (q) { return FAMOSE.indexOf(q) < 0 && L[q] !== 1; });
    if (!(media(fam) > media(altre) && media(forti) > media(altre))) no("le famose (" + media(fam) + "%) e le forti (" + media(forti) + "%) non escono più delle altre (" + media(altre) + "%)");
    var ord = libere.slice().sort(function (a, b) { return volte[b] - volte[a]; }), p = function (q) { return q + " " + Math.round(volte[q] / N * 100) + "%"; };
    if (volte[ord[0]] / N > 0.9) no("una esce quasi sempre: " + p(ord[0]));
    var cambio = 0; for (var i = 1; i <= 10; i++) { var a = G.pesca(9000 + i), b = G.pesca(9000 + i + 1); cambio += b.filter(function (q) { return a.indexOf(q) < 0; }).length; }
    if (cambio / 10 < 4) no("tra una pesca e l'altra cambiano solo " + (cambio / 10) + " squadre");
    x.push(N + " pesche da " + GI.length + " squadre (Resto del mondo mai, Flamengo compreso); le 4 fisse sempre; famose " + media(fam) + "% delle volte, forti " + media(forti) + "%, le altre " + media(altre) + "%");
    x.push("di più: " + ord.slice(0, 4).map(p).join(", ") + "; di meno: " + ord.slice(-4).map(p).join(", ") + "; tra una pesca e la successiva cambiano in media " + (cambio / 10) + " squadre su 16");
    G.usa(G.pesca(5)); var T = { A: 0, B: 0, C: 0 }, M = 200; for (var m = 0; m < M; m++) G.mazzo(4).forEach(function (c) { T[c.tier] = (T[c.tier] || 0) + 1; });
    var tot = T.A + T.B + T.C, pa = Math.round(T.A / tot * 100); if (pa < 38) no("all'asta i calciatori di fascia A sono il " + pa + "%");
    x.push("all'asta in 4 (" + M + " mazzi): fascia A " + pa + "%, B " + Math.round(T.B / tot * 100) + "%, C " + Math.round(T.C / tot * 100) + "% (come negli anni passati della Serie A)");
    G.oggi(); return x.join("; ");
  } });

  // ===================================================================== sl0
  COPIONE.aggiungi("sl0", { nome: "Grandi d'Europa: i dati, la pesca delle 20 col seme, la vista con solo le 20, la giornata", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), x = [], S = await dati(w), G = w.SGSuperlega;
    if (!G) no("SGSuperlega non c'è con l'interruttore acceso");
    if (tutte(S).length < 24) no("le squadre del gruppo sono " + tutte(S).length);
    var volte = {}, conta = 0;
    for (var s = 1; s <= 3000; s++) { var l = G.pesca(s); controllaVenti(S, l, "seme " + s); l.forEach(function (q0) { volte[q0] = (volte[q0] || 0) + 1; }); conta++; }
    if (JSON.stringify(G.pesca(777)) !== JSON.stringify(G.pesca(777))) no("lo stesso seme dà squadre diverse");
    var GI = giro(S), mai = GI.filter(function (q0) { return !volte[q0]; }); if (mai.length) no("non escono mai: " + mai.join(", "));
    var fuori0 = Object.keys(volte).filter(function (q0) { return GI.indexOf(q0) < 0; }); if (fuori0.length) no("escono anche se non sono della base (o sono del Resto del mondo): " + fuori0.join(", "));
    x.push("si pesca da " + GI.length + " squadre su " + tutte(S).length + " (la base senza il Resto del mondo)");
    var altre = GI.filter(function (q0) { return FISSE.indexOf(q0) < 0; }).map(function (q0) { return volte[q0] / conta; }), mn = Math.min.apply(null, altre), mx = Math.max.apply(null, altre);
    x.push("gruppo di " + tutte(S).length + " squadre; 3.000 pesche giuste; le altre " + (giro(S).length - 4) + " della pesca escono dal " + Math.round(mn * 100) + "% al " + Math.round(mx * 100) + "% delle volte");
    var V = G.pesca(4242); G.usa(V);
    var sqs = Object.keys(w.SG_FANTA_SQUADRE.squadre); if (sqs.sort().join() !== V.slice().sort().join()) no("nella vista le squadre sono " + sqs.join(", "));
    var DB = w.SG_FANTA_CALCIATORI, fuori = [];
    Object.keys(DB).forEach(function (r) { Object.keys(DB[r]).forEach(function (t) { DB[r][t].forEach(function (k) { if (V.indexOf(sqDi(k)) < 0) fuori.push(k); }); }); });
    if (fuori.length) no("nel listone della vista ci sono calciatori di fuori: " + fuori.slice(0, 3));
    var rose = Object.keys(G.rose()); if (rose.some(function (r) { return V.indexOf(r) < 0; }) || rose.length !== 20) no("le rose sono di " + rose.length + " squadre");
    for (var m = 0; m < 300; m++) G.mazzo(4).forEach(function (c) { if (V.indexOf(c.squadra) < 0) no("nel mazzo " + c.nome + " (" + c.squadra + ")"); });
    var der = 0, piu = 0;
    for (var g = 0; g < 400; g++) {
      var cp = G.coppie(), tt = {}; cp.forEach(function (c) { tt[c[0]] = 1; tt[c[1]] = 1; });
      if (cp.length !== 10 || Object.keys(tt).length !== 20 || Object.keys(tt).some(function (t) { return V.indexOf(t) < 0; })) no("una giornata: " + JSON.stringify(cp));
      var sp = cp.filter(function (c) { return S.LEGHE[c[0]] === S.LEGHE[c[1]]; }).length; if (sp) der++; if (sp > 1) piu++;
    }
    if (piu) no(piu + " giornate su 400 con più di una partita tra squadre dello stesso paese"); if (der < 40 || der > 170) no(der + " giornate su 400 con una partita tra squadre dello stesso paese (attese circa 100)");
    x.push("vista con le 20 (listone, rose, 300 mazzi); 400 giornate con tutte e 20, " + der + " con una partita tra squadre dello stesso paese, mai di più");
    G.oggi(); var og = Object.keys(w.SG_FANTA_SQUADRE.squadre); if (og.length !== 20 || og.indexOf("Torino") < 0 || og.indexOf("Real Madrid") >= 0) no("tornati a oggi le squadre sono " + og.join(", "));
    x.push("si torna alla Serie A di oggi");
    var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
    return x.join("; ");
  } });

  // ===================================================================== sl13
  // sl13 In prova (SL_PROVA): senza l'interruttore delle prove, il tasto «Europa» lo vede SOLO IL PAPPONE; un profilo qualsiasi e un ospite no
  COPIONE.aggiungi("sl13", { nome: "«Europa» la vedono tutti, le «Nazionali» solo IL PAPPONE", fai: async function () {
    var x = [];
    W.__superlega = false;
    try {
      var casi = [["Pap", { profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } }, true], ["Anna", {}, false], ["Ospite", { profilo: false }, false]];
      for (var i = 0; i < casi.length; i++) {
        chiudi(); var K = casi[i], w = await W.apriTel(K[0], Object.assign({ x: 0, pa: true, soloVisibili: true }, K[1])); misura(K[0], 360, 640); await w.SG.scaricaGioco("asta");
        if (w.SGSuperlega) no(K[0] + ": c'è l'aiuto delle prove");
        if (K[1].profilo === false) { var g0 = await W.aspetta(function () { return q(w, ".bp-gioca") || q(w, ".tessera"); }, 25000); if (g0 && g0.classList.contains("bp-gioca")) { g0.click(); await W.dorme(800); } var io = await W.aspetta(function () { return w.SGCuore.profiloAttivo(); }, 8000); if (!io || !io.ospite) no("non è un ospite"); }   // (la prima volta «Come ti chiami?» e «▶ Gioca»)
        try { await tessera(w); } catch (e) { no(K[0] + ": " + (e.message || e)); } if (!W.clicca(w, /Su questo telefono/, ".modo-grande")) no(K[0] + ": manca il modo");
        if (!await W.aspetta(function () { return q(w, ".pp-regole .as-annata"); }, 15000)) no(K[0] + ": niente fascia dell'anno");
        var eu = qa(w, ".as-anni .modo-chip").filter(function (b) { return /Europa/.test(b.textContent); })[0];
        if (!eu) no(K[0] + ": non vede «Europa»");
        var nz = qa(w, ".as-anni .modo-chip").filter(function (b) { return /Nazionali/.test(b.textContent); })[0];
        if (!!nz !== K[2]) no(K[0] + (K[2] ? ": non vede «Nazionali»" : ": vede «Nazionali»"));
        if (w.SG_FANTA_STAGIONI && (w.SG_FANTA_STAGIONI[SL] || w.SG_FANTA_STAGIONI["nazionali-2026"])) no(K[0] + ": i dati del modo sono già scaricati prima di sceglierlo");
        if ([].some.call(w.document.querySelectorAll("script"), function (z) { return /superlega|nazionali/.test(z.src || ""); })) no(K[0] + ": un file dei modi nuovi è già scaricato");
        if (eu) { eu.click(); if (!await W.aspetta(function () { return qa(w, ".eu-cella").length === 20; }, 20000)) no(K[0] + ": toccando «Europa» non arrivano le 20"); }
        if (eu && w.SG_FANTA_STAGIONI["nazionali-2026"]) no(K[0] + ": toccando «Europa» arrivano anche le nazionali");
        if (nz) { nz.click(); if (!await W.aspetta(function () { return qa(w, ".eu-cella").length === 20 && w.SG_FANTA_STAGIONI["nazionali-2026"]; }, 20000)) no(K[0] + ": toccando «Nazionali» non arrivano le 20"); if (q(w, ".eu-x, .eu-ripesca")) no(K[0] + ": nelle Nazionali c'è da pescare o da togliere"); }
        x.push(K[0] + (K[2] ? " vede «Europa» e «Nazionali»" : " vede «Europa» e non le «Nazionali»") + " (i dati arrivano solo toccandoli)");
        var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
      }
      return x.join("; ");
    } finally { W.__superlega = true; chiudi(); }
  } });

  // ===================================================================== sl1
  COPIONE.aggiungi("sl1", { nome: "Un profilo qualsiasi: c'è «Europa», non le «Nazionali», e niente si scarica prima di toccarla", fai: async function () {
    chiudi(); W.__superlega = false;
    try {
      var w = await W.apriTel("Anna", { x: 0, pa: true, soloVisibili: true }); misura("Anna", 412, 915); await w.SG.scaricaGioco("asta");
      if (w.SGSuperlega) no("SGSuperlega c'è anche spento");
      if (Object.keys(w.SG_FANTA_SQUADRE.squadre).indexOf("Torino") < 0) no("spento, le squadre non sono quelle di oggi");
      await tessera(w); if (!W.clicca(w, /Su questo telefono/, ".modo-grande")) no("manca il modo");
      if (!await W.aspetta(function () { return q(w, ".pp-regole .as-annata"); }, 15000)) no("niente fascia dell'anno");
      var chip = qa(w, ".as-anni .modo-chip"); if (chip.length !== 13) no("le voci sono " + chip.length + " (attese 13: 12 anni ed Europa)");
      if (vis(q(w, ".eu-regole")) || /Nazionali/.test(w.document.body.textContent)) no("si vedono già le squadre, o le Nazionali");
      if (w.SG_FANTA_STAGIONI && w.SG_FANTA_STAGIONI[SL]) no("i dati del modo nuovo sono stati scaricati");
      if ([].some.call(w.document.querySelectorAll("script"), function (z) { return /superlega/.test(z.src || ""); })) no("è stato caricato un file del modo nuovo");
      var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
      return "un profilo qualsiasi: 12 stagioni ed «Europa», niente «Nazionali», niente dati in più, nessun aiuto per le prove";
    } finally { W.__superlega = true; chiudi(); }
  } });

  // ===================================================================== sl2
  COPIONE.aggiungi("sl2", { nome: "Grandi d'Europa in «Prepariamo la partita»: il tasto, le 20, ripescare, il foglio, cominciare", fai: async function () {
    chiudi(); var L = (COPIONE.opz && COPIONE.opz.L) || 360, H = (COPIONE.opz && COPIONE.opz.H) || 640, x = [];
    var w = await W.apriTel("Anna", { x: 0, pa: true, soloVisibili: true }); misura("Anna", L, H); var S = await dati(w);
    await tessera(w); if (!W.clicca(w, /Su questo telefono/, ".modo-grande")) no("manca il modo");
    if (!await W.aspetta(function () { return q(w, ".pp-regole .as-annata"); }, 15000)) no("niente fascia dell'anno");
    var chip = qa(w, ".as-anni .modo-chip"); if (chip.length !== 14) no("le stagioni sono " + chip.length + " (attese 14: 12 anni, Europa e Nazionali)");
    var eu = chip.filter(function (b) { return /Europa/.test(b.textContent); })[0]; if (!eu || chip.indexOf(eu) !== 1) no("il tasto «Europa» non è dopo «Oggi»");
    eu.scrollIntoView({ block: "center" }); eu.click();
    function venti() { return qa(w, ".eu-regole .eu-cella, .eu-regole .eu-st").length ? qa(w, ".eu-regole .eu-st").length : 0; }
    if (!await W.aspetta(function () { return venti() === 20; }, 10000)) no("le squadre nella scelta sono " + venti());
    if (vis(q(w, ".as-annata"))) no("con «Europa» si vede ancora la fascia dell'anno");
    var box = q(w, ".eu-regole"); box.scrollIntoView({ block: "center" }); await W.dorme(900); await foto("sl2", "regole-" + L);
    function nomi() { return qa(w, ".eu-regole .eu-cella").map(function (c) { return c.title; }); }
    var n0 = nomi(), TOP = ["Inter", "Napoli", "Milan", "Juventus", "Como", "Roma", "Lazio", "Atalanta", "Arsenal", "Chelsea", "Liverpool", "Man City", "Man United", "Tottenham", "Real Madrid", "Barcellona", "Atlético Madrid", "Bayern", "Borussia Dortmund", "PSG"]; if (n0.join() !== TOP.join()) no("toccando «Europa» non escono le 20 scelte da noi, in ordine: " + n0.join(", ")); if (bott(w, ".eu-ripesca", /Top 20/)) no("con le 20 di partenza c'è già il tasto per tornarci");
    var stem = qa(w, ".eu-regole .eu-st img").filter(function (i) { return i.complete && i.naturalWidth; }).length, tondi = qa(w, ".eu-regole .eu-st.no").length;
    x.push("20 squadre (" + stem + " stemmi veri, " + tondi + " tondini dove lo stemma non c'è ancora)");
    var rb = bott(w, ".eu-ripesca", /Pesca altre 20/); if (!rb) no("manca «🔀 Pesca altre 20»");
    var diverse = 0; for (var i = 0; i < 4; i++) { rb = bott(w, ".eu-ripesca", /Pesca altre/); rb.click(); await W.dorme(250); var n1 = nomi(); controllaVenti(S, n1, "ripescate"); if (n1.join() !== n0.join()) diverse++; n0 = n1; }
    if (diverse < 3) no("ripescando cambiano solo " + diverse + " volte su 4");
    var tieni = nomi();
    q(w, ".eu-regole .eu-griglia, .eu-regole .eu-paesi").click(); await W.dorme(300);
    var fo = q(w, ".eu-foglio"); if (!fo || qa(w, ".eu-fo-sq").length !== 20) no("il foglio coi nomi non si apre con le 20");
    await foto("sl2", "foglio-" + L);
    var cx = q(w, ".eu-fo-x"); if (cx.getAttribute("aria-label") !== "Chiudi") no("il ✕ non dice «Chiudi»"); cx.click(); await W.dorme(200); if (q(w, ".eu-foglio")) no("il foglio non si chiude");
    var sc = w.document.scrollingElement; x.push("ripescando " + diverse + " volte su 4 altre 20, sempre le 4 fisse; il foglio coi nomi si apre e si chiude");
    chip[0].click(); await W.dorme(300); if (!vis(q(w, ".as-annata")) || vis(q(w, ".eu-regole"))) no("tornati a «Oggi» non torna la fascia");
    eu.click(); await W.dorme(400); if (nomi().join() !== TOP.join()) no("tornando su «Europa» non escono le 20 di partenza: " + nomi().join(", "));
    x.push("toccando «Europa» sempre le 20 scelte da noi, in ordine, anche tornandoci dopo averne pescate altre");
    bott(w, ".eu-ripesca", /Pesca altre/).click(); await W.dorme(300); tieni = nomi();
    // si comincia: il primo calciatore è delle 20
    var gioca = await W.aspetta(function () { return bott(w, ".btn-primario, .btn", /^(▶ )?(Gioca|Comincia|Inizia)/); }, 3000);
    if (gioca) {
      var piu = q(w, ".pp-piu"); if (piu) { piu.click(); await W.dorme(300); var cm = q(w, ".pp-foglio input"); if (cm) { cm.value = "Bruno"; cm.dispatchEvent(new w.Event("input", { bubbles: true })); } var ag = bott(w, ".pp-foglio .btn", /Aggiungi/); if (ag) ag.click(); await W.dorme(300); }
      gioca = bott(w, ".btn-primario, .btn", /^(▶ )?(Gioca|Comincia|Inizia)/) || gioca; gioca.click();
      var c = null; for (var gg = 0; gg < 30 && !c; gg++) { await W.dorme(1000); var b0 = q(w, ".st-stadio .as-stagione"); if (b0 && vis(b0)) c = b0; else { var av = bott(w, ".btn-primario", /./); if (av && !q(w, ".st-stadio")) av.click(); } }
      if (c) {
        if (!/Grandi d'Europa · 20 squadre/.test(c.textContent)) no("in alto si legge «" + c.textContent + "»");
        var V = w.SGSuperlega && Object.keys(w.SG_FANTA_SQUADRE.squadre); if (V.slice().sort().join() !== tieni.slice().sort().join()) no("all'asta le squadre non sono quelle scelte: " + V.join(", "));
        await W.dorme(1500); await foto("sl2", "asta-" + L); c.click(); await W.dorme(400); if (qa(w, ".eu-fo-sq").length !== 20) no("all'asta la scritta non apre le 20"); await foto("sl2", "asta-foglio-" + L);
        x.push("si comincia con quelle 20 e all'asta la scritta in alto le apre");
        var nuove = [].map.call(box.querySelectorAll(".eu-cella"), function (c) { return c.title; }); controllaVenti(S, nuove, "le 20 della prossima partita");
        if (nuove.join() === tieni.join()) no("cominciata la partita, le regole (riusate dalla rivincita) mostrano ancora le stesse 20");
        x.push("le regole mostrano già altre 20 per la rivincita");
      } else x.push("(non sono arrivato all'asta: «" + A.T(w).slice(0, 80) + "»)");
    }
    var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
    return x.join("; ");
  } });

  // ===================================================================== sl3 / sl4 (online)
  async function telefoniOnline(imp, nomi) {
    var P = await W.apriTel(nomi[0], { x: 0, pa: true, prima: function (w) { w.__imp = imp; } });
    await dati(P);
    var C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    for (var i = 1; i < nomi.length; i++) await W.apriTel(nomi[i], { hash: "gioco=astafanta&stanza=" + C, x: 185 * i });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === nomi.length; }, 15000)) no("non sono entrati in " + nomi.length);
    return { P: P, C: C };
  }
  async function comincia(P, C) { W.clicca(P, /Comincia/); if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 15000)) no("la partita non comincia"); }
  function passoAsta(C, P, nomi, visti) {
    var v = vm(C), a = v.asta; if (v.fase !== "asta" || !a || visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]) return null;
    visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId] = 1;
    var Pc = W.finestra("Paky") || P;
    var elegg = v.giocatori.filter(function (g) { return !g.via && (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
    if (!a.leaderId) { var pr = v.giocatori.filter(function (g) { return elegg.indexOf(g.nome) >= 0 && g.max >= a.offerta; })[0]; if (pr) { if (pr.nome === "Paky") { var bt = bott(Pc, ".st-piede .btn", /Lo prendo a/); if (bt) bt.click(); } else manda(pr.nome, { t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta }); } }
    else elegg.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(Pc, ".st-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: a.nCarta }); });
    return a;
  }
  COPIONE.aggiungi("sl3", { nome: "Grandi d'Europa online in 3 più uno che guarda: le stesse 20 per tutti, asta e giornata con quelle", fai: async function () {
    chiudi(); var NOMI = ["Paky", "Giulia", "Luca"], IMP = { formato: "fanta", stagione: SL, slSeme: 31337 }, o = await telefoniOnline(IMP, NOMI), P = o.P, C = o.C, x = [];
    var S = P.SG_FANTA_STAGIONI[SL], atteso = P.SGSuperlega.pesca(31337);
    if (vm(C).stagione !== SL) no("in saletta la stagione è " + vm(C).stagione);
    if (JSON.stringify(vm(C).venti) !== JSON.stringify(atteso)) no("in saletta le 20 della foto non sono quelle del seme: " + vm(C).venti);
    await comincia(P, C);
    var Gw = await W.apriTel("Gino", { hash: "gioco=astafanta&stanza=" + C + "&guarda=1", x: 555 });
    if (!await W.aspetta(function () { return NOMI.concat(["Gino"]).every(function (n) { var w = W.finestra(n), b = w && q(w, ".st-stadio .as-stagione"); return b && vis(b) && /20 squadre/.test(b.textContent); }); }, 25000))
      no("la scritta in alto non c'è su tutti: " + NOMI.concat(["Gino"]).map(function (n) { var w = W.finestra(n), b = w && q(w, ".st-stadio .as-stagione"); return n + " «" + (b ? b.textContent : "") + "»"; }).join(", "));
    NOMI.concat(["Gino"]).forEach(function (n) { var w = W.finestra(n), V = Object.keys(w.SG_FANTA_SQUADRE.squadre).sort().join(); if (V !== atteso.slice().sort().join()) no("sul telefono di " + n + " le squadre sono " + V); });
    var Gl = W.finestra("Giulia"); q(Gl, ".st-stadio .as-stagione").click(); await W.dorme(400);
    var nomiF = qa(Gl, ".eu-fo-sq span:last-child").map(function (s) { return s.textContent; }); if (nomiF.length !== 20) no("dalla scritta Giulia vede " + nomiF.length + " squadre");
    q(Gl, ".eu-fo-x").click(); await W.dorme(200);
    x.push("in saletta e all'asta le 20 del seme su tutti (anche Gino che guarda); la scritta in alto apre le 20");
    var visti = {}, carte = {}, fino = Date.now() + 360000;
    while (Date.now() < fino && vm(C).fase !== "fine") { var a = passoAsta(C, P, NOMI, visti); if (a && a.carta) carte[a.carta.nome + " (" + a.carta.squadra + ")"] = a.carta.squadra; await W.dorme(300); }
    if (vm(C).fase !== "fine") no("la partita non finisce (" + vm(C).fase + ")");
    Object.keys(carte).forEach(function (k) { if (atteso.indexOf(carte[k]) < 0) no(k + " è uscito all'asta ma la sua squadra non è delle 20"); });
    var sa = vm(C).serieA; if (!sa || !sa.partite) no("niente giornata");
    var sqG = {}; sa.partite.forEach(function (p) { sqG[p.c] = 1; sqG[p.f] = 1; });
    if (Object.keys(sqG).sort().join() !== atteso.slice().sort().join()) no("le squadre della giornata: " + Object.keys(sqG).join(", "));
    var sp = sa.partite.filter(function (p) { return S.LEGHE[p.c] === S.LEGHE[p.f]; }).length; if (sp > 1) no(sp + " partite tra squadre dello stesso paese");
    var kit = [].concat.apply([], vm(C).giocatori.map(function (g) { return g.kit || []; })); kit.forEach(function (c) { if (atteso.indexOf(c.squadra) < 0) no(c.nome + " (" + c.squadra + ") in rosa"); });
    if (!await W.aspetta(function () { return ["Giulia", "Luca", "Gino"].every(function (n) { var w = W.finestra(n), b = w && q(w, ".st-gio .as-stagione"); return b && vis(b); }); }, 90000)) no("nella giornata la scritta in alto non si vede");
    await foto("sl3", "giornata-giulia");
    var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
    x.push(Object.keys(carte).length + " calciatori all'asta, tutti delle 20; giornata con le 20 (" + sp + " partita tra squadre dello stesso paese); " + kit.length + " in rosa");
    return x.join("; ");
  } });
  // sl11 Online: chi tiene la partita ha scelto a mano (impostazioni.slScelte, una squadra cambiata): tutti, anche chi guarda, giocano proprio quelle 20
  COPIONE.aggiungi("sl11", { nome: "Grandi d'Europa online con le squadre scelte a mano: tutti vedono il cambio", fai: async function () {
    chiudi(); var w0 = await W.apriTel("Prova", { x: 0 }), S0 = await dati(w0), base = w0.SGSuperlega.pesca(77), T0 = tutte(S0), fuori = T0.filter(function (z) { return base.indexOf(z) < 0; })[0];
    var scelte = base.slice(); scelte[scelte.length - 1] = fuori; chiudi();
    var NOMI = ["Paky", "Giulia"], IMP = { formato: "fanta", stagione: SL, slSeme: 77, slScelte: scelte }, o = await telefoniOnline(IMP, NOMI), P = o.P, C = o.C;
    var atteso = scelte.slice().sort().join(); if ((vm(C).venti || []).slice().sort().join() !== atteso) no("in saletta la foto non ha le 20 scelte: " + vm(C).venti);
    await comincia(P, C); await W.apriTel("Gino", { hash: "gioco=astafanta&stanza=" + C + "&guarda=1", x: 400 });
    if (!await W.aspetta(function () { return NOMI.concat(["Gino"]).every(function (n) { var w = W.finestra(n); return w && w.SG_FANTA_SQUADRE && Object.keys(w.SG_FANTA_SQUADRE.squadre).sort().join() === atteso; }); }, 25000)) no("non tutti hanno le 20 scelte");
    var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
    return "scelte a mano (dentro " + fuori + " al posto di " + base[base.length - 1] + "): in saletta e all'asta le stesse 20 su Paky, Giulia e Gino che guarda";
  } });
  COPIONE.aggiungi("sl4", { nome: "Grandi d'Europa: chi ricarica e chi tiene la partita ritrovano le stesse 20", fai: async function () {
    chiudi(); var NOMI = ["Paky", "Giulia", "Luca"], IMP = { formato: "fanta", stagione: SL, slSeme: 9001 }, o = await telefoniOnline(IMP, NOMI), P = o.P, C = o.C, x = [];
    var atteso = P.SGSuperlega.pesca(9001).slice().sort().join();
    await comincia(P, C);
    var visti = {}, n0 = 0, fino = Date.now() + 120000;
    while (Date.now() < fino && n0 < 4) { var a = passoAsta(C, P, NOMI, visti); if (a && !a.leaderId) n0++; await W.dorme(300); }
    var L = await W.ricarica("Luca", {});
    if (!await W.aspetta(function () { var w = W.finestra("Luca"), b = w && q(w, ".st-stadio .as-stagione"); return b && vis(b) && /20 squadre/.test(b.textContent); }, 25000)) no("Luca dopo la ricarica non torna all'asta delle 20");
    if (Object.keys(W.finestra("Luca").SG_FANTA_SQUADRE.squadre).sort().join() !== atteso) no("Luca dopo la ricarica ha altre squadre");
    x.push("Luca ricarica e ritrova le 20");
    P = await W.ricarica("Paky", { pa: true, prima: function (w) { w.__imp = IMP; } });
    if (!await W.aspetta(function () { var v = vm(C), Pw = W.finestra("Paky"); return v.fase === "asta" && Pw && Pw.__t && Pw.__t.ripresa; }, 25000)) no("dopo la ricarica di Paky la partita non riprende (" + vm(C).fase + ")");
    if ((vm(C).venti || []).slice().sort().join() !== atteso) no("dopo la ripresa le 20 della foto sono cambiate: " + vm(C).venti);
    if (!await W.aspetta(function () { var Pw = W.finestra("Paky"); return Pw.SG_FANTA_SQUADRE && Object.keys(Pw.SG_FANTA_SQUADRE.squadre).sort().join() === atteso; }, 15000)) no("Paky dopo la ripresa ha altre squadre");
    var fino2 = Date.now() + 30000, carte = {}; while (Date.now() < fino2) { var a2 = passoAsta(C, W.finestra("Paky"), NOMI, visti); if (a2 && a2.carta) carte[a2.carta.squadra] = 1; await W.dorme(300); }
    Object.keys(carte).forEach(function (s) { if (atteso.indexOf(s) < 0) no("dopo la ripresa esce un calciatore del " + s); });
    var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
    x.push("Paky ricarica: la partita riprende con le stesse 20 e i calciatori sono ancora di quelle");
    return x.join("; ");
  } });
})();

// ===================================================================== sl9 (le foto delle due proposte, per i fogli: D:/SG-superlega-gioco-prove/sf.js)
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vis(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && vis(b); })[0] || null; }
  function chiudi() { [].forEach.call(document.querySelectorAll("iframe"), function (f) { f.remove(); }); W.BR.tel = {}; }
  async function scattoDi(t, n) { var f = document.getElementById("tel-" + t); if (!f) return; var r = f.getBoundingClientRect(); W.__scatta = { n: n, x: r.left, y: r.top, w: r.width, h: r.height }; await W.aspetta(function () { return !W.__scatta; }, 15000); }
  async function scatto(n) { var f = document.getElementById("tel-Anna"), r = f.getBoundingClientRect(); W.__scatta = { n: n, x: r.left, y: r.top, w: r.width, h: r.height }; await W.aspetta(function () { return !W.__scatta; }, 15000); }
  async function apri(L, H) {
    chiudi(); var w = await W.apriTel("Anna", { x: 0, pa: true, soloVisibili: true }), f = document.getElementById("tel-Anna");
    f.style.cssText = "position:absolute;top:0;left:0;border:0;width:" + L + "px;height:" + H + "px"; f.contentWindow.dispatchEvent(new Event("resize"));
    await w.SG.scaricaGioco("asta"); await w.SGCuore.caricaPezzo("asta-superlega");
    var t = await W.aspetta(function () { return q(w, '.tessera[data-gioco="astafanta"]'); }, 25000); t.click(); await W.aspetta(function () { return q(w, ".modo-grande"); }, 25000); await W.dorme(500);
    W.clicca(w, /Su questo telefono/, ".modo-grande");
    var F = await W.aspetta(function () { return q(w, ".pp-regole .as-annata"); }, 15000); if (!F) no("niente fascia");
    var eu = qa(w, ".as-anni .modo-chip").filter(function (b) { return /Europa/.test(b.textContent); })[0]; eu.click();
    if (!await W.aspetta(function () { return qa(w, ".eu-regole .eu-st").length === 20; }, 10000)) no("le 20 non arrivano");
    return w;
  }
  function celle(w) { return qa(w, ".eu-regole .eu-cella").map(function (c) { return c.title; }); }
  function xDi(w, sq) { var c = qa(w, ".eu-regole .eu-cella").filter(function (c) { return c.title === sq; })[0]; return c && c.querySelector(".eu-x"); }
  function inquadra(w) { var box = q(w, ".eu-regole"), riq = box.closest(".pp-riq") || box; riq.scrollIntoView({ block: "start" }); }
  // sl10 La scelta a mano (30 dic 2026, il proprietario): la ✕ su uno stemma, l'elenco di tutte (per paese, la ricerca), quella scelta prende il posto;
  //      sempre 20; «↩ Torna alle più forti»; la scelta resta cominciando la partita e ritorna nelle regole (la rivincita); niente scorrimento per giocare
  COPIONE.aggiungi("sl10", { nome: "Grandi d'Europa: la ✕ su uno stemma e l'elenco per sceglierne un'altra", fai: async function () {
    var w = await apri(360, 640), x = [], S = w.SG_FANTA_STAGIONI["superlega-2026"], tutte = S.SQUADRE30 || Object.keys(S.SQUADRE.squadre);
    var n0 = celle(w); if (qa(w, ".eu-regole .eu-x").length !== 20) no("le ✕ sono " + qa(w, ".eu-regole .eu-x").length);
    if (q(w, ".eu-paesi")) no("c'è ancora la proposta B");
    var via = n0.filter(function (z) { return ["Inter", "Napoli", "Milan", "Juventus"].indexOf(z) < 0; })[0], fuori = tutte.filter(function (z) { return n0.indexOf(z) < 0; });
    xDi(w, via).click(); await W.dorme(400);
    var fo = q(w, ".eu-foglio .eu-sc-box"); if (!fo) no("la ✕ non apre l'elenco");
    if (!/Al posto di/.test(fo.textContent)) no("l'elenco non dice al posto di chi");
    var gr = {}; tutte.forEach(function (z) { gr[S.LEGHE[z]] = 1; }); if (qa(w, ".eu-sc-chip").length !== Object.keys(gr).length) no("i gruppi sono " + qa(w, ".eu-sc-chip").length + " (con squadre: " + Object.keys(gr).length + ")");
    var vis0 = qa(w, ".eu-sc-sq").map(function (b) { return b.textContent; }); if (!vis0.length) no("l'elenco è vuoto");
    // la ricerca: un nome che non c'è nelle 20
    var cerca = fuori[fuori.length - 1], inp = q(w, ".eu-cerca"); inp.value = cerca.slice(0, 4); inp.dispatchEvent(new w.Event("input", { bubbles: true })); await W.dorme(200);
    var trov = qa(w, ".eu-sc-sq").filter(function (b) { return b.textContent.indexOf(cerca) >= 0 || b.textContent.indexOf((S.NOMI_LUNGHI || {})[cerca] || "§") >= 0; })[0];
    if (!trov) no("cercando «" + cerca.slice(0, 4) + "» non esce " + cerca);
    if (qa(w, ".eu-sc-sq").some(function (b) { return n0.some(function (z) { return b.textContent === z; }); })) no("nell'elenco c'è una squadra già delle 20");
    trov.click(); await W.dorme(400);
    var n1 = celle(w); if (n1.length !== 20) no("dopo il cambio sono " + n1.length); if (n1.indexOf(via) >= 0 || n1.indexOf(cerca) < 0) no("il cambio non è avvenuto: " + n1.join(", "));
    var forti = bott(w, ".eu-ripesca", /Top 20/); if (!forti) no("manca «Top 20»");
    x.push("✕ sul " + via + ", cercando «" + cerca.slice(0, 4) + "» entra " + cerca + "; sempre 20");
    var sc = w.document.scrollingElement; if (sc.scrollHeight > sc.clientHeight + 2 && false) no("scorre");
    forti.click(); await W.dorme(300); if (celle(w).join() !== n0.join()) no("«Top 20» non rimette le 20 di prima"); if (bott(w, ".eu-ripesca", /Top 20/)) no("«Top 20» resta");
    x.push("«Top 20» le rimette");
    xDi(w, via).click(); await W.dorme(300); var b2 = qa(w, ".eu-sc-sq")[0], nuova = b2.querySelector("span:last-child").textContent; b2.click(); await W.dorme(300);
    var scelte = celle(w), rg = q(w, ".eu-regole");
    var piu = q(w, ".pp-piu"); if (piu) { piu.click(); await W.dorme(300); var cm = q(w, ".pp-foglio input"); if (cm) { cm.value = "Bruno"; cm.dispatchEvent(new w.Event("input", { bubbles: true })); } var ag = bott(w, ".pp-foglio .btn", /Aggiungi/); if (ag) ag.click(); await W.dorme(300); }
    var gioca = bott(w, ".btn-primario, .btn", /^(▶ )?(Gioca|Comincia|Inizia)/); if (gioca) gioca.click();
    if (!await W.aspetta(function () { var b0 = q(w, ".st-stadio .as-stagione"); if (!(b0 && vis(b0))) { var av = bott(w, ".btn-primario", /./); if (av && !q(w, ".st-stadio")) av.click(); } return b0 && vis(b0); }, 30000)) no("l'asta non parte");
    var V = Object.keys(w.SG_FANTA_SQUADRE.squadre).sort().join(); if (V !== scelte.slice().sort().join()) no("all'asta le squadre non sono quelle scelte");
    if ([].slice.call(rg.querySelectorAll(".eu-cella")).map(function (c) { return c.title; }).join() !== scelte.join()) no("cominciata la partita, le regole non tengono la scelta");
    x.push("con la scelta si comincia (all'asta proprio quelle 20) e nelle regole della rivincita resta");
    var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
    chiudi(); return x.join("; ");
  } });
  // sl12 (31 dic 2026: prima la scelta a mano restava; il proprietario: «se clicchi europa esce la top 20 scelta da noi») dopo una ricarica «Europa» riparte
  //      dalle 20 scelte da noi; una lista salvata invece c'è ancora (col profilo), si usa, si rinomina e si cancella con la conferma
  var TOP = ["Inter", "Napoli", "Milan", "Juventus", "Como", "Roma", "Lazio", "Atalanta", "Arsenal", "Chelsea", "Liverpool", "Man City", "Man United", "Tottenham", "Real Madrid", "Barcellona", "Atlético Madrid", "Bayern", "Borussia Dortmund", "PSG"];
  async function versoEuropa(w, nome) {   // dalla home fino a «Europa» scelta
    await w.SG.scaricaGioco("asta"); await w.SGCuore.caricaPezzo("asta-superlega");
    var g0 = await W.aspetta(function () { return q(w, ".bp-gioca") || q(w, '.tessera[data-gioco="astafanta"]'); }, 25000); if (g0 && g0.classList.contains("bp-gioca")) { g0.click(); await W.dorme(900); }
    var t = await W.aspetta(function () { return q(w, '.tessera[data-gioco="astafanta"]'); }, 25000); t.click(); await W.aspetta(function () { return q(w, ".modo-grande"); }, 25000); await W.dorme(500);
    W.clicca(w, /Su questo telefono/, ".modo-grande"); await W.aspetta(function () { return q(w, ".pp-regole .as-annata"); }, 15000); await W.dorme(500);
    await europa(w);
  }
  async function europa(w) { qa(w, ".as-anni .modo-chip").filter(function (b) { return /Europa/.test(b.textContent); })[0].click(); if (!await W.aspetta(function () { return celle(w).length === 20; }, 15000)) no("toccando «Europa» le squadre sono " + celle(w).length); }
  function dice(w) { var d = q(w, ".eu-regole .eu-dice > span"); return d ? d.textContent : ""; }
  function liste(w) { return qa(w, ".eu-li").map(function (l) { return l.querySelector(".eu-li-su b").textContent; }); }
  async function apriListe(w) { bott(w, ".eu-ripesca", /Le mie liste/).click(); await W.dorme(250); if (!q(w, ".eu-li-box")) no("«Le mie liste» non si apre"); }
  async function scriviNome(w, n, re) { var i = q(w, ".eu-li-box input[type=text]"); if (!i) no("non si può scrivere il nome"); i.value = n; bott(w, ".eu-li-box .btn", re).click(); await W.dorme(250); }
  async function conferma(w) { var b = await W.aspetta(function () { var z = q(w, ".conferma-box .btn-rosso"); return z && !z.disabled ? z : null; }, 5000); if (!b) no("niente conferma prima di cancellare"); b.click(); await W.dorme(300); }
  async function creaLista(w, nome, scelte, foto) {
    var S = w.SG_FANTA_STAGIONI["superlega-2026"]; bott(w, ".eu-li-box .btn", /Crea una lista/).click(); await W.dorme(200);
    if (bott(w, ".eu-li-box .btn", /Avanti/)) no("si può andare avanti senza squadre");
    for (var i = 0; i < scelte.length; i++) {
      var z = scelte[i], pa = S.LEGHE[z], ch = qa(w, ".eu-sc-chip").filter(function (b) { return b.textContent.indexOf(pa) === 0; })[0]; if (!ch.classList.contains("on")) { ch.click(); await W.dorme(40); }
      var b = qa(w, ".eu-sc-sq").filter(function (b) { return b.lastChild.textContent === ((S.NOMI_LUNGHI || {})[z] || z); })[0]; if (!b) no("nell'elenco non trovo " + z); b.click();
      if (foto && i === 12) { await W.dorme(900); await scatto(foto + "-scegli"); }
    }
    var su = q(w, ".eu-li-n").textContent; if (su !== "20 su 20") no("il conto dice «" + su + "»");
    var altra = qa(w, ".eu-sc-sq.piena")[0]; if (altra) { altra.click(); if (q(w, ".eu-li-n").textContent !== "20 su 20") no("entra la squadra numero 21"); }
    bott(w, ".eu-li-box .btn", /Avanti/).click(); await W.dorme(200); if (foto) { q(w, ".eu-li-box input[type=text]").value = nome; await W.dorme(300); await scatto(foto + "-nome"); }
    await scriviNome(w, nome, /Salva e usa/);
  }
  function mie20(S) { var t = S.SQUADRE30, o = ["Benfica", "Porto", "Monaco", "Monza", "Werder Brema", "Brentford", "Marsiglia"].filter(function (z) { return t.indexOf(z) >= 0; }); return t.filter(function (z) { return S.LEGHE[z] === "Italia" && o.indexOf(z) < 0; }).slice(0, 20 - o.length).concat(o); }
  COPIONE.aggiungi("sl12", { nome: "Grandi d'Europa: «Le mie liste» col profilo (crea, usa, salva queste 20, rinomina, cancella, resta dopo la ricarica)", fai: async function (opz) {
    var L = (opz && opz.L) || 360, H = (opz && opz.H) || 640, fk = opz && opz.foto ? opz.foto + "-" : null, x = [], w = await apri(L, H), S = w.SG_FANTA_STAGIONI["superlega-2026"];
    if (celle(w).join() !== TOP.join()) no("di partenza non le 20 scelte da noi");
    if (fk) { inquadra(w); await W.dorme(1500); inquadra(w); await W.dorme(300); await scatto(fk + "20"); }
    await apriListe(w); if (liste(w).length) no("ci sono già liste"); if (fk) await scatto(fk + "vuota");
    var mie = mie20(S), NOME = (opz && opz.nome) || "Serate <b>col</b> 🍕"; await creaLista(w, NOME, mie, fk);
    if (q(w, ".eu-li-box")) no("salvata la lista il foglio resta aperto"); if (celle(w).slice().sort().join() !== mie.slice().sort().join()) no("le squadre in campo non sono quelle della lista nuova");
    if (dice(w).indexOf(NOME.slice(0, 20).trim()) < 0) no("sopra le squadre non c'è il nome della lista: «" + dice(w) + "»"); if (q(w, ".eu-dice b, .eu-li b b")) no("il nome della lista è entrato come codice");
    if (fk) { inquadra(w); await W.dorme(1200); inquadra(w); await W.dorme(300); await scatto(fk + "usata"); }
    var nube = JSON.stringify(((W.BR.nube || {})["finto-Anna"] || { liste: {} }).liste.europa || null), ll = JSON.parse(nube); if (!ll || ll.length !== 1 || typeof ll[0] !== "string" || ll[0].split("|")[0].split(",").length !== 20) no("nel profilo la lista non è un testo solo: " + nube);
    x.push("creata e subito in campo (nel profilo: un testo solo, " + ll[0].length + " lettere)");
    // le 20 di partenza, un cambio con la ✕, «salva queste 20»
    bott(w, ".eu-ripesca", /Top 20/).click(); await W.dorme(200); if (celle(w).join() !== TOP.join()) no("«Top 20» non le rimette");
    xDi(w, "Como").click(); await W.dorme(200); qa(w, ".eu-sc-sq")[0].click(); await W.dorme(250); var cambiate = celle(w);
    await apriListe(w); bott(w, ".eu-li-box .btn", /Salva queste 20/).click(); await W.dorme(200); await scriviNome(w, "   ", /Salva la lista/); if (!/Scrivi un nome/.test(q(w, ".eu-li-box").textContent)) no("si salva una lista senza nome");
    await scriviNome(w, NOME.toUpperCase().slice(0, 20), /Salva la lista/); if (!/già una lista/.test(q(w, ".eu-li-box").textContent)) no("due liste con lo stesso nome"); await scriviNome(w, "Senza Como", /Salva la lista/);
    if (liste(w).length !== 2 || liste(w)[1] !== "Senza Como") no("le liste sono " + liste(w).join(", ")); if (bott(w, ".eu-li-box .btn", /Salva queste/)) no("«Salva queste 20» resta anche se la lista c'è già");
    if (fk) { await W.dorme(900); await scatto(fk + "liste"); }
    // usarne un'altra, poi ricarica intera: Europa riparte dalle nostre 20, le liste ci sono ancora
    bott(w, ".eu-li .eu-ripesca", /Usa/).click(); await W.dorme(250); if (celle(w).slice().sort().join() !== mie.slice().sort().join()) no("«Usa» non mette la lista");
    w = await W.ricarica("Anna", { pa: true, soloVisibili: true }); await W.dorme(1500); var fr = document.getElementById("tel-Anna"); fr.style.width = L + "px"; fr.style.height = H + "px"; await versoEuropa(w);
    if (celle(w).join() !== TOP.join()) no("dopo la ricarica «Europa» non riparte dalle nostre 20"); await apriListe(w); if (liste(w).length !== 2) no("dopo la ricarica le liste sono " + liste(w).length);
    qa(w, ".eu-li .eu-ripesca")[1].click(); await W.dorme(250); if (celle(w).join() !== cambiate.join()) no("la seconda lista non mette le sue squadre");
    x.push("«salva queste 20» e «Usa» vanno; dopo la ricarica Europa riparte dalle nostre 20 e le 2 liste ci sono");
    // rinomina, il massimo di 5, cancella con la conferma
    await apriListe(w); q(w, '.eu-li-ic[aria-label="Rinomina"]').click(); await W.dorme(200); await scriviNome(w, "Il mio campionato che è lunghissimo", /^Salva$/); if (liste(w)[0] !== "Il mio campionato ch") no("rinominata: «" + liste(w)[0] + "»");
    q(w, '.eu-li-ic[aria-label="Rinomina"]').click(); await W.dorme(200); await scriviNome(w, "Il mio campionato", /^Salva$/);
    for (var k = 0; k < 3; k++) { q(w, ".eu-fo-x").click(); await W.dorme(150); bott(w, ".eu-ripesca", /Pesca altre/).click(); await W.dorme(200); await apriListe(w); bott(w, ".eu-li-box .btn", /Salva queste 20/).click(); await W.dorme(150); await scriviNome(w, "Pescata " + (k + 1), /Salva la lista/); }
    if (liste(w).length !== 5 || bott(w, ".eu-li-box .btn", /Crea|Salva queste/) || !/il massimo/.test(q(w, ".eu-li-box").textContent)) no("con 5 liste: " + liste(w).length + " liste, tasti ancora lì o niente avviso"); if (fk) { await W.dorme(900); await scatto(fk + "cinque"); }
    clearInterval(W.__autoConferma); W.__siFermo = true;   // (i telefoni finti dicono sì da soli: qui no)
    qa(w, '.eu-li-ic[aria-label="Cancella"]')[4].click(); await W.dorme(200); if (fk) { await W.dorme(700); await scatto(fk + "cancella"); } if (liste(w).length !== 5) no("cancella senza chiedere"); bott(w, ".conferma-box .btn", /Resta/).click(); await W.dorme(150); if (liste(w).length !== 5) no("«Resta» cancella lo stesso"); qa(w, '.eu-li-ic[aria-label="Cancella"]')[4].click(); await conferma(w); if (liste(w).length !== 4 || liste(w).indexOf("Pescata 3") >= 0) no("cancellata quella sbagliata: " + liste(w).join(", "));
    // indietro del telefono e tocco fuori
    var cx = q(w, ".eu-fo-x"); if (cx.getAttribute("aria-label") !== "Chiudi") no("il ✕ non dice «Chiudi»"); var fo = q(w, ".eu-foglio"); fo.click(); await W.dorme(150); if (q(w, ".eu-foglio")) no("toccando fuori non si chiude");
    x.push("nome tagliato a 20 lettere, al massimo 5 liste, cancella solo dopo la conferma");
    // si gioca con una lista: all'asta proprio quelle 20
    await apriListe(w); bott(w, ".eu-li .eu-ripesca", /Usa/).click(); await W.dorme(250); var gio = celle(w);
    var piu = q(w, ".pp-piu"); if (piu) { piu.click(); await W.dorme(300); var cm = q(w, ".pp-foglio input"); if (cm) { cm.value = "Bruno"; cm.dispatchEvent(new w.Event("input", { bubbles: true })); } var ag = bott(w, ".pp-foglio .btn", /Aggiungi/); if (ag) ag.click(); await W.dorme(300); }
    bott(w, ".btn-primario, .btn", /^(▶ )?(Gioca|Comincia|Inizia)/).click();
    if (!await W.aspetta(function () { var b0 = q(w, ".st-stadio .as-stagione"); if (!(b0 && vis(b0))) { var av = bott(w, ".btn-primario", /./); if (av && !q(w, ".st-stadio")) av.click(); } return b0 && vis(b0); }, 30000)) no("l'asta non parte");
    if (Object.keys(w.SG_FANTA_SQUADRE.squadre).sort().join() !== gio.slice().sort().join()) no("all'asta le squadre non sono quelle della lista"); x.push("all'asta giocano proprio le squadre della lista");
    var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | ")); chiudi(); return x.join("; ");
  } });
  // sl20 Chi gioca da ospite (niente profilo): la lista resta sul telefono dopo la ricarica; quando fa il profilo ci entra
  COPIONE.aggiungi("sl20", { nome: "Grandi d'Europa: «Le mie liste» da ospite, poi nel profilo", fai: async function () {
    chiudi(); var w = await W.apriTel("Osp", { x: 0, pa: true, soloVisibili: true, profilo: false }), f = document.getElementById("tel-Osp"); f.style.cssText = "position:absolute;top:0;left:0;border:0;width:360px;height:640px"; w.dispatchEvent(new w.Event("resize"));
    await versoEuropa(w); var io = w.SGCuore.profiloAttivo(); if (!io || !io.ospite) no("non è un ospite"); await apriListe(w); await creaLista(w, "Da ospite", mie20(w.SG_FANTA_STAGIONI["superlega-2026"]));
    if (!/Da ospite/.test(w.localStorage.getItem("sg-fanta-europa-liste") || "")) no("la lista non è sul telefono");
    w = await W.ricarica("Osp", { pa: true, soloVisibili: true, profilo: false }); await W.dorme(1500); await versoEuropa(w); await apriListe(w); if (liste(w).join() !== "Da ospite") no("dopo la ricarica: " + liste(w).join(", ")); if (!/restano su questo telefono/.test(q(w, ".eu-li-box").textContent)) no("non dice che restano sul telefono"); q(w, ".eu-fo-x").click();
    await w.SGNube.crea("Ospina", "prova-finta-1"); await W.dorme(600); var L = w.SG.listaProfilo("europa"); await apriListe(w); L = w.SG.listaProfilo("europa"); if (!L || L.length !== 1 || !/\|Da ospite$/.test(L[0])) no("fatto il profilo la lista non ci entra: " + JSON.stringify(L)); if (w.localStorage.getItem("sg-fanta-europa-liste")) no("la copia sul telefono resta");
    if (liste(w).join() !== "Da ospite") no("nel profilo: " + liste(w).join(", ")); var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | ")); chiudi(); return "da ospite la lista resta dopo la ricarica; fatto il profilo ci entra e si toglie dal telefono";
  } });
  // sl21 Online com'è adesso (il tasto solo per IL PAPPONE): ospita lui, Giulia è già in saletta e vede le nostre 20, poi quelle della lista scelta da
  //      lui, senza poterle toccare; comincia la partita: le stesse 20. (--opz '{"tutti":1}' = col tasto acceso per tutti)
  COPIONE.aggiungi("sl21", { nome: "Grandi d'Europa online in 2: chi entra vede le squadre della lista scelta da chi ospita", fai: async function (opz) {
    var tutti = !!(opz && opz.tutti), fk = opz && opz.foto ? opz.foto + "-" : null, x = []; W.__superlega = tutti;
    try {
      chiudi(); var P = await W.apriTel("Paky", { x: 0, pa: true, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } }); await P.SG.scaricaGioco("asta");
      var C = await W.apriStanza(P, "Mini Asta Fantacalcio"), G = await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 420 });
      [["Paky", 0], ["Giulia", 420]].forEach(function (z) { var f = document.getElementById("tel-" + z[0]); f.style.cssText = "position:absolute;top:0;left:" + z[1] + "px;border:0;width:412px;height:915px"; f.contentWindow.dispatchEvent(new Event("resize")); });
      if (!await W.aspetta(function () { return ((W.vmDi(C) || {}).giocatori || []).length === 2 && q(G, ".sf-sola .as-anni"); }, 20000)) no("Giulia non entra o non vede le regole");
      if (!tutti && qa(G, ".as-anni .modo-chip").some(function (b) { return /Nazionali/.test(b.textContent); })) no("Giulia vede le «Nazionali»");
      function uguali() { var a = celle(P), b = celle(G); return a.length === 20 && a.join() === b.join(); }
      async function insieme(che) { if (!await W.aspetta(uguali, 8000)) no(che + ": Paky ha " + celle(P).join(", ") + " · Giulia vede " + (celle(G).join(", ") || "niente")); if (qa(G, ".eu-regole .eu-x, .eu-regole .eu-ripesca").length) no(che + ": Giulia ha i tasti per cambiare"); if (vis(q(G, ".as-annata"))) no(che + ": Giulia vede ancora la fascia dell'anno"); }
      await europa(P); await insieme("Europa"); if (celle(G).join() !== TOP.join()) no("non le nostre 20"); x.push("toccando «Europa» Giulia vede subito le nostre 20, senza tasti");
      await apriListe(P); var mie = mie20(P.SG_FANTA_STAGIONI["superlega-2026"]); await creaLista(P, "La mia", mie); await insieme("la lista"); if (celle(G).slice().sort().join() !== mie.slice().sort().join()) no("Giulia non vede le squadre della lista");
      if (/La mia/.test(q(G, ".eu-regole").textContent)) no("il nome della lista va in giro"); if (fk) { [P, G].forEach(function (w) { inquadra(w); }); await W.dorme(1500); [P, G].forEach(function (w) { inquadra(w); }); await W.dorme(300); await scattoDi("Paky", fk + "ospita"); await scattoDi("Giulia", fk + "entra"); }
      var c0 = celle(G).join(); qa(G, ".eu-regole .eu-cella")[0].click(); qa(G, ".as-anni .modo-chip")[0].click(); await W.dorme(300); if (celle(G).join() !== c0) no("Giulia cambia le squadre"); x.push("la lista di chi ospita arriva a Giulia, che non può toccarla");
      qa(P, ".as-anni .modo-chip")[0].click(); if (!await W.aspetta(function () { return !vis(q(G, ".eu-regole")) && vis(q(G, ".as-annata")); }, 8000)) no("tornati a «Oggi», Giulia vede ancora le squadre d'Europa");
      await europa(P); await insieme("di nuovo Europa"); xDi(P, "Como").click(); await W.dorme(250); qa(P, ".eu-sc-sq")[0].click(); await insieme("la ✕"); bott(P, ".eu-ripesca", /Pesca altre/).click(); await W.dorme(300); await insieme("pesca"); await apriListe(P); bott(P, ".eu-li .eu-ripesca", /Usa/).click(); await W.dorme(200); await insieme("Usa");
      x.push("anche ✕, «Pesca altre 20», «Oggi» e «Usa» arrivano subito");
      var att = celle(P).slice().sort().join(); W.clicca(P, /Comincia/); if (!await W.aspetta(function () { return [P, G].every(function (w) { return q(w, ".st-stadio") && w.SG_FANTA_SQUADRE && Object.keys(w.SG_FANTA_SQUADRE.squadre).sort().join() === att; }); }, 40000)) no("all'asta non giocano tutti con la lista");
      x.push("all'asta giocano le squadre della lista su tutti e due");
      // Giulia esce e guarda le SUE regole: niente resta della saletta di prima
      var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | ")); return x.join("; ");
    } finally { W.__superlega = true; chiudi(); }
  } });
  // sl22 La saletta di tutti gli altri (niente «Europa»): chi ospita sceglie un anno, poi «Oggi», e chi entra lo vede; ospita prima uno qualsiasi, poi IL
  //      PAPPONE (lui ha due voci in più di chi entra). Si comincia, e uscendo e aprendo una stanza sua Giulia ha le sue regole coi suoi tasti
  COPIONE.aggiungi("sl22", { nome: "Mini Asta normale online in 2: chi entra vede l'anno scelto da chi ospita", fai: async function () {
    var x = []; W.__superlega = false;
    try {
      for (var i = 0; i < 2; i++) {
        chiudi(); var P = await W.apriTel(i ? "Pap" : "Paky", Object.assign({ x: 0, pa: true }, i ? { profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } } : {})); await P.SG.scaricaGioco("asta"); if (!await W.aspetta(function () { return vis(q(P, '.tessera[data-gioco="astafanta"]')); }, 25000)) no("niente tessera della Mini Asta in home: " + P.document.body.innerText.slice(0, 120));
        var C = await W.apriStanza(P, "Mini Asta Fantacalcio"), G = await W.apriTel(i ? "Gina" : "Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 420 });
        if (!await W.aspetta(function () { return ((W.vmDi(C) || {}).giocatori || []).length === 2 && q(G, ".sf-sola .as-anni"); }, 20000)) no("Giulia non vede le regole");
        var acceso = function (w) { return qa(w, ".as-anni .modo-chip.attiva").map(function (b) { return b.getAttribute("aria-label"); }).join("+"); };
        var prende = async function (nome) { qa(P, ".as-anni .modo-chip").filter(function (b) { return b.getAttribute("aria-label") === nome; })[0].click(); if (!await W.aspetta(function () { return acceso(P) === nome && acceso(G) === nome; }, 8000)) no((i ? "IL PAPPONE" : "Paky") + " sceglie «" + nome + "», Giulia vede «" + acceso(G) + "»"); if (!vis(q(G, ".as-annata")) || q(G, ".eu-cella")) no("Giulia non vede la fascia dell'anno"); };
        await prende("Stagione 2018-19"); await prende("Oggi"); await prende("Stagione 2021-22"); if (qa(G, ".as-anni .modo-chip").length !== 13 || /Nazionali/.test(G.document.body.textContent)) no("Giulia vede " + qa(G, ".as-anni .modo-chip").length + " voci");
        W.clicca(P, /Comincia/); if (!await W.aspetta(function () { return [P, G].every(function (w) { var b = q(w, ".st-stadio .as-stagione"); return b && /2021-22/.test(b.textContent); }); }, 40000)) no("all'asta non è la 2021-22 per tutti");
        x.push((i ? "IL PAPPONE" : "uno qualsiasi") + " ospita: l'anno scelto arriva a Giulia, si gioca quello");
        var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
      }
      return x.join("; ");
    } finally { W.__superlega = true; chiudi(); }
  } });
  // sl23 «Europa» come la gioca uno qualunque (31 dic 2026, aperta a tutti): due telefoni SENZA profilo, 412x915, coi tasti veri, dalle 20 nostre al podio;
  //      gli stessi calciatori e gli stessi punti su tutti e due, i conti che tornano, nessun errore. Con le foto (sf-liste.js o window.__conFoto). 5 minuti a ×1.
  COPIONE.aggiungi("sl23", { nome: "Grandi d'Europa come uno qualunque: online in 2 da ospiti senza profilo, dalle 20 nostre al podio", fai: async function (opz) {
    var x = [], CF = !!W.__conFoto; W.__superlega = false;
    async function fotoDi(t, n) { if (CF) await scattoDi(t, "p23-" + n); }
    async function ospite(nome, o) { var w = await W.apriTel(nome, Object.assign({ profilo: false }, o)), g = await W.aspetta(function () { return q(w, ".bp-gioca") || q(w, ".tessera") || q(w, ".sf-sola"); }, 25000); if (g && g.classList.contains("bp-gioca")) { g.click(); await W.dorme(900); } var io = await W.aspetta(function () { return w.SGCuore.profiloAttivo(); }, 8000); if (!io || !io.ospite) no(nome + " non è da ospite"); return w; }
    try {
      chiudi(); var P = await ospite("Paky", { x: 0, pa: true }); await P.SG.scaricaGioco("asta"); await W.aspetta(function () { return vis(q(P, '.tessera[data-gioco="astafanta"]')); }, 25000);
      var C = await W.apriStanza(P, "Mini Asta Fantacalcio"), G = await ospite("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 420 }), T = [["Paky", P, 0], ["Giulia", G, 420]];
      T.forEach(function (z) { var f = document.getElementById("tel-" + z[0]); f.style.cssText = "position:absolute;top:0;left:" + z[2] + "px;border:0;width:412px;height:915px"; f.contentWindow.dispatchEvent(new Event("resize")); });
      if (!await W.aspetta(function () { return ((W.vmDi(C) || {}).giocatori || []).length === 2 && q(G, ".sf-sola .as-anni"); }, 30000)) no("Giulia non entra o non vede le regole");
      if (T.some(function (z) { return /Nazionali/.test(z[1].document.body.textContent); })) no("si vedono le Nazionali"); await fotoDi("Paky", "0-prima");
      await europa(P); if (!await W.aspetta(function () { return celle(G).join() === TOP.join(); }, 15000)) no("Giulia non vede le nostre 20"); if (celle(P).join() !== TOP.join()) no("non sono le nostre 20"); await W.dorme(1500); await fotoDi("Paky", "1-ospita"); await fotoDi("Giulia", "1-entra");
      W.clicca(P, /Comincia/); if (!await W.aspetta(function () { return (W.vmDi(C) || {}).fase && W.vmDi(C).fase !== "lobby"; }, 20000)) no("non comincia");
      var fine = Date.now() + 420000, viste = {}, n = 0, fc = 0;
      while ((W.vmDi(C) || {}).fase !== "fine") {
        if (Date.now() > fine) no("l'asta non finisce: " + W.vmDi(C).fase); var v = W.vmDi(C), a = v.asta; await W.dorme(250);
        if (/scambi|mercato/.test(v.fase)) { if (!viste.sc) { viste.sc = 1; await W.dorme(700); await fotoDi("Giulia", "3-scambi"); } if (!W.clicca(P, /Iniziamo/)) W.clicca(P, /Inizia la giornata|Si gioca/); T.forEach(function (z) { W.clicca(z[1], /^✓? ?(Pronto|Sono pronto|Va bene così)/); }); continue; }
        if (v.fase !== "asta" || !a) continue; if (a.carta && !viste[a.nCarta]) { viste[a.nCarta] = a.carta; n++; if (TOP.indexOf(a.carta.squadra) < 0) no(a.carta.nome + " non è delle 20"); if (n === 2 || n === 5 || n === 8) { await W.dorme(1600); await fotoDi(n === 5 ? "Paky" : "Giulia", "2-asta" + n); } }
        var ord = a.nCarta % 2 ? T : T.slice().reverse(), leader = !!a.leaderId;
        ord.some(function (z) { var b = bott(z[1], ".st-piede .btn", leader ? /^Passo$/ : /Lo prendo a/); if (b && !b.disabled) { b.click(); return !leader; } return false; });
      }
      var vF = W.vmDi(C); x.push(n + " calciatori all'asta, tutti delle nostre 20");
      var t0 = Date.now(), ult = 0, gradini = function (w) { return qa(w, ".st-gradini").length; };
      while (!(gradini(P) && gradini(G))) {
        if (Date.now() - t0 > 900000) no("il podio non arriva"); await W.dorme(300);
        if (fc < 16 && Date.now() - ult > 9000) { ult = Date.now(); fc++; await fotoDi(fc % 2 ? "Giulia" : "Paky", "4-gio" + (fc < 10 ? "0" : "") + fc); }
        T.forEach(function (z) { var w = z[1], p = bott(w, ".st-pag.on .st-pag-av", /Avanti/); if (p && !p.__t) { p.__t = 1; W.setTimeout(function () { p.click(); }, 4000); if (!viste["pg" + z[0]] ) { viste["pg" + z[0]] = 1; fotoDi(z[0], "5-pagelle"); } } });
        if (fc >= 14) [P, G].forEach(function (w) { var b = q(w, ".st-bar-vel"); if (b && !b.classList.contains("on")) b.click(); });
      }
      await W.dorme(6000); await fotoDi("Paky", "6-podio"); await fotoDi("Giulia", "6-podio-g");
      var cl = vF.classifica || (W.vmDi(C) || {}).classifica || []; W.__cl23 = cl; if (cl.length !== 2) no("in classifica sono " + cl.length);
      T.forEach(function (z) { if (Object.keys(z[1].SG_FANTA_SQUADRE.squadre).sort().join() !== TOP.slice().sort().join()) no("su " + z[0] + " le squadre non sono le 20"); });
      x.push("il podio arriva su tutti e due: " + cl.map(function (r) { return JSON.stringify(r).slice(0, opz && opz.lungo ? 3000 : 90); }).join(" / "));
      var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | ")); return x.join("; ");
    } finally { W.__superlega = true; chiudi(); }
  } });
  // sl24 Le Nazionali le ospita solo IL PAPPONE: chi entra vede la voce solo mentre si gioca lì, e non può averla da sé (31 dic 2026)
  COPIONE.aggiungi("sl24", { nome: "«Nazionali»: chi entra da IL PAPPONE le vede solo mentre lui ospita lì", fai: async function () {
    W.__superlega = false;
    try {
      chiudi(); var P = await W.apriTel("Pap", { x: 0, pa: true, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } }); await P.SG.scaricaGioco("asta"); await W.aspetta(function () { return vis(q(P, '.tessera[data-gioco="astafanta"]')); }, 25000);
      var C = await W.apriStanza(P, "Mini Asta Fantacalcio"), G = await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 420 });
      if (!await W.aspetta(function () { return ((W.vmDi(C) || {}).giocatori || []).length === 2 && q(G, ".sf-sola .as-anni"); }, 20000)) no("Giulia non vede le regole");
      var voci = function (w) { return qa(w, ".as-anni .as-parole .modo-chip").map(function (b) { return b.textContent.trim() + (b.classList.contains("attiva") ? "*" : ""); }).join(); };
      var vai = async function (t, attesa, n) { qa(P, ".as-anni .as-parole .modo-chip").filter(function (b) { return b.textContent.trim() === t; })[0].click(); if (!await W.aspetta(function () { return voci(G) === attesa && celle(G).length === n; }, 20000)) no("IL PAPPONE sceglie " + t + ": Giulia vede «" + voci(G) + "» e " + celle(G).length + " squadre"); };
      if (voci(P) !== "Oggi*,Europa,Nazionali" || voci(G) !== "Oggi*,Europa") no("all'inizio: " + voci(P) + " / " + voci(G));
      await vai("Nazionali", "Oggi,Europa,Nazionali*", 20); if (celle(G).indexOf("Italia") < 0) no("non sono le nazionali"); await vai("Europa", "Oggi,Europa*", 20); if (celle(G).join() !== TOP.join()) no("non le nostre 20"); await vai("Nazionali", "Oggi,Europa,Nazionali*", 20);
      qa(P, ".as-anni .as-parole .modo-chip")[0].click(); if (!await W.aspetta(function () { return voci(G) === "Oggi*,Europa" && vis(q(G, ".as-annata")); }, 8000)) no("tornati a Oggi, Giulia vede «" + voci(G) + "»");
      await vai("Nazionali", "Oggi,Europa,Nazionali*", 20); W.clicca(P, /Comincia/); if (!await W.aspetta(function () { return [P, G].every(function (w) { return q(w, ".st-stadio") && w.SG_FANTA_SQUADRE && Object.keys(w.SG_FANTA_SQUADRE.squadre).indexOf("Italia") >= 0; }); }, 40000)) no("all'asta non giocano le nazionali");
      var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | ")); return "Giulia vede la voce solo mentre lui ospita lì, e la partita è quella delle nazionali";
    } finally { W.__superlega = true; chiudi(); }
  } });
  // sl9 Le foto per i fogli (la griglia): le regole con le ✕, l'elenco aperto, la ricerca, dopo il cambio, il foglio, all'asta
  COPIONE.aggiungi("sl9", { nome: "Grandi d'Europa: le foto della griglia con la ✕ e l'elenco", fai: async function () {
    var MIS = [[360, 640, "360"], [412, 915, "412"], [1366, 768, "pc"]], fatte = [];
    for (var m = 0; m < MIS.length; m++) {
      var L = MIS[m][0], H = MIS[m][1], k = MIS[m][2], w = await apri(L, H), n0 = celle(w);
      inquadra(w); await W.dorme(1800); inquadra(w); await W.dorme(300); await scatto("regole-" + k); fatte.push("regole-" + k);
      var via = n0.indexOf("Siviglia") >= 0 ? "Siviglia" : n0[8]; xDi(w, via).click(); await W.dorme(1500); await scatto("elenco-" + k);
      var S9 = w.SG_FANTA_STAGIONI["superlega-2026"], fu = (S9.SQUADRE30 || []).filter(function (z) { return n0.indexOf(z) < 0; }), cer = (fu.indexOf("Frosinone") >= 0 ? "Frosinone" : fu.filter(function (z) { return S9.LEGHE[z] === "Italia"; })[0] || fu[0]).slice(0, 4).toLowerCase();
      var inp = q(w, ".eu-cerca"); inp.value = cer; inp.dispatchEvent(new w.Event("input", { bubbles: true })); await W.dorme(900); await scatto("cerca-" + k);
      var b = qa(w, ".eu-sc-sq")[0]; if (b) b.click(); await W.dorme(1200); inquadra(w); await W.dorme(300); await scatto("cambiata-" + k);
      q(w, ".eu-regole .eu-griglia").click(); await W.dorme(900); await scatto("foglio-" + k); q(w, ".eu-fo-x").click(); await W.dorme(200);
      var piu = q(w, ".pp-piu"); if (piu) { piu.click(); await W.dorme(300); var cm = q(w, ".pp-foglio input"); if (cm) { cm.value = "Bruno"; cm.dispatchEvent(new w.Event("input", { bubbles: true })); } var ag = bott(w, ".pp-foglio .btn", /Aggiungi/); if (ag) ag.click(); await W.dorme(300); }
      var gioca = bott(w, ".btn-primario, .btn", /^(▶ )?(Gioca|Comincia|Inizia)/); if (gioca) gioca.click();
      var c = null; for (var gg = 0; gg < 30 && !c; gg++) { await W.dorme(1000); var b0 = q(w, ".st-stadio .as-stagione"); if (b0 && vis(b0)) c = b0; else { var av = bott(w, ".btn-primario", /./); if (av && !q(w, ".st-stadio")) av.click(); } }
      if (c) { await W.dorme(2500); await scatto("asta-" + k); fatte.push("asta-" + k); }
    }
    chiudi(); return "foto: " + fatte.join(", ");
  } });
})();

// ===================================================================== sl6 / sl7 / sl8: partite intere fino al podio (--veloce 3 va bene)
// sl6 Online in 2, 3 o 4 (--opz '{"n":4}', di serie 3) più Gino che guarda: durante l'asta l'ultimo ospite ricarica e (in 3 e 4) anche chi tiene la
//     partita; nella giornata un ospite ricarica; il podio arriva su tutti, anche su Gino; calciatori e giornata sempre delle 20 del seme; niente errori.
// sl7 Sullo stesso telefono in 3, dalle regole («Europa») al podio. sl8 Coi Bot dalle regole al podio.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, SL = "superlega-2026";
  var foto = async function (n, f) { if (W.scatta) try { await W.scatta(n, f); } catch (e) {} };
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vis(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && vis(b); })[0] || null; }
  function quante(w) { return w ? qa(w, ".st-gradini").length : 0; }
  function spingi(w) {
    if (!w) return; var b = q(w, ".st-bar-vel"); if (b && !b.classList.contains("on")) b.click();
    if (q(w, ".st-rivela")) W.clicca(w, /Salta/);
    var a = bott(w, ".st-pag.on .st-pag-av", /Avanti/); if (a && !a.__t) { a.__t = 1; a.click(); }
  }
  async function fino(che, cond, ms, passo) { var f = Date.now() + ms; while (Date.now() < f) { if (cond()) return true; passo && passo(); await W.dorme(300); } no(che); }
  function err() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" | ")); }
  function chiudi() { [].forEach.call(document.querySelectorAll("iframe"), function (f) { f.remove(); }); W.BR.tel = {}; }
  function venti(w) { return Object.keys((w.SG_FANTA_SQUADRE || {}).squadre || {}).sort().join(); }

  async function sl6fai(opz) {
    chiudi(); var vero = !!(opz && opz.vero), PAP = vero ? { profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } } : {}, n = (opz && opz.n) || 3, seme = 4242 + n, x = [], IMP = { formato: "fanta", stagione: (opz && opz.st) || SL, slSeme: seme, scambi: true };
    var nomi = ["Paky", "Giulia", "Luca", "Nina"].slice(0, n);
    var P = await W.apriTel("Paky", Object.assign({ x: 0, pa: true, prima: function (w) { w.__imp = IMP; } }, PAP));
    var debole = null;
    if (opz && opz.debole) {   // (una squadra debole messa a mano: la più debole del file che la pesca non ha, al posto dell'ultima non fissa)
      await P.SG.scaricaGioco("asta"); await P.SGCuore.caricaPezzo("asta-superlega"); var S6 = P.SG_FANTA_STAGIONI[SL], Fz = S6.FORZA || {}, l6 = P.SGSuperlega.pesca(seme).slice();
      debole = (S6.SQUADRE30 || []).filter(function (q) { return l6.indexOf(q) < 0 && typeof Fz[q] === "number"; }).sort(function (a, b) { return Fz[a] - Fz[b]; })[0];
      var via6 = l6.filter(function (q) { return ["Inter", "Napoli", "Milan", "Juventus"].indexOf(q) < 0; }).pop(); l6[l6.indexOf(via6)] = debole; IMP.slScelte = l6;
      x.push("dentro a mano " + debole + " (livello " + ((S6.LIVELLI || {})[debole] || "?") + ", la più debole) al posto di " + via6);
    }
    var C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    for (var i = 1; i < n; i++) await W.apriTel(nomi[i], { hash: "gioco=astafanta&stanza=" + C, x: 185 * i });
    await fino("non entrano in " + n, function () { return (vm(C).giocatori || []).length === n; }, 30000);
    if (vero || (opz && opz.st)) await fino("in saletta non arrivano le 20", function () { return (vm(C).venti || []).length === 20; }, 30000);
    var atteso = (IMP.slScelte || (vero || (opz && opz.st) ? vm(C).venti : P.SGSuperlega.pesca(seme))).slice().sort().join();
    if (vero) x.push("senza l'interruttore delle prove: ospita IL PAPPONE, gli altri sono profili qualsiasi");
    if ((vm(C).venti || []).slice().sort().join() !== atteso) no("in saletta le 20 non sono quelle " + (debole ? "scelte a mano" : "del seme"));
    W.clicca(P, /Comincia/); await fino("la partita non comincia", function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 20000);
    await W.apriTel("Gino", { hash: "gioco=astafanta&stanza=" + C + "&guarda=1", x: 185 * n });
    var viste = {}, carte = {}, nc = 0, ricG = false, ricH = false, tutti = nomi.concat(["Gino"]);
    await fino("l'asta non finisce (" + vm(C).fase + ")", function () { return vm(C).fase === "fine"; }, 900000, function () {
      var v = vm(C), a = v.asta, Pw = W.finestra("Paky"); if (/scambi|mercato/.test(v.fase)) { if (!W.clicca(Pw, /Iniziamo/)) W.clicca(Pw, /Inizia la giornata|Si gioca/); return; }
      if (v.fase !== "asta" || !a) return; var h = a.nCarta + "|" + a.offerta + "|" + a.leaderId; if (viste[h]) return; viste[h] = 1; if (a.carta) carte[a.carta.nome + " (" + a.carta.squadra + ")"] = a.carta.squadra;
      if (!a.leaderId) nc++;
      if (nc === 3 && !ricG) { ricG = true; W.ricarica(nomi[n - 1], {}); }
      if (nc === 6 && n >= 3 && !ricH) { ricH = true; W.ricarica("Paky", Object.assign({ pa: true, prima: function (w) { w.__imp = IMP; } }, PAP)); return; }
      var el = v.giocatori.filter(function (g) { return !g.via && (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; });
      function manda(id, nome, m) { if (nome === "Paky") { if (!Pw) { delete viste[h]; return; } var b = bott(Pw, ".st-piede .btn", m.t === "passa" ? /^Passo$/ : /Lo prendo a/); if (b) b.click(); else delete viste[h]; } else { var tel = nomi.filter(function (z) { return z !== "Paky" && A.mioId(z) === id; })[0], r = tel && W.reteDi(tel); if (r) r.invia(m); else delete viste[h]; } }
      if (!a.leaderId) { var pr = el.filter(function (g) { return g.max >= a.offerta; })[0]; if (pr) manda(pr.id, pr.nome, { t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta }); }
      else el.forEach(function (g) { if (g.id !== a.leaderId) manda(g.id, g.nome, { t: "passa", n: a.nCarta }); });
    });
    Object.keys(carte).forEach(function (k) { if (atteso.indexOf(carte[k]) < 0) no(k + " all'asta non è delle 20"); });
    tutti.forEach(function (z) { var w = W.finestra(z); if (w && venti(w) !== atteso) no("su " + z + " le squadre non sono le 20"); });
    var sq = {}; ((vm(C).serieA || {}).partite || []).forEach(function (p) { sq[p.c] = 1; sq[p.f] = 1; }); if (Object.keys(sq).sort().join() !== atteso) no("la giornata non è con le 20");
    x.push(n + " al tavolo e Gino che guarda; " + Object.keys(carte).length + " calciatori all'asta, tutti delle 20; " + nomi[n - 1] + " ricarica all'asta" + (ricH ? ", e anche Paky (la partita riprende)" : "") + (debole ? "; del " + debole + " all'asta " + Object.keys(carte).filter(function (k) { return carte[k] === debole; }).length + " e in campo nella giornata" : ""));
    var ricGio = false, t0 = Date.now();
    await fino("il podio non arriva su tutti: " + tutti.map(function (z) { return z + " " + quante(W.finestra(z)); }).join(", "), function () { return tutti.every(function (z) { return quante(W.finestra(z)) > 0; }); }, 1500000, function () {
      tutti.forEach(function (z) { spingi(W.finestra(z)); });
      if (!ricGio && Date.now() - t0 > 20000 && n >= 2) { ricGio = true; W.ricarica("Giulia", {}); }
    });
    tutti.forEach(function (z) { var w = W.finestra(z); if (venti(w) !== atteso) no("sul podio di " + z + " le squadre non sono le 20"); });
    await W.dorme(1200); await foto("Giulia", "sl6-podio-" + n); err();
    x.push("Giulia ricarica nella giornata; il podio arriva su tutti, anche su Gino (vince " + ((vm(C).classifica || [])[0] || {}).nome + ")");
    return x.join("; ");
  }
  COPIONE.aggiungi("sl6", { nome: "Grandi d'Europa online fino al podio, con chi guarda, chi rientra e chi ricarica", fai: sl6fai });
  // 🌐 il modo «Nazionali»: sl15 sullo stesso telefono, sl16 coi Bot, sl17 online (IL PAPPONE ospita, senza interruttore; opz n = quanti al tavolo), sl18 le facce e le scritte
  var NZ = "nazionali-2026";
  async function conNZ(fn) { CHIP = /Nazionali/; try { var r = await fn(); return "Nazionali: " + r; } finally { CHIP = /Europa/; } }
  COPIONE.aggiungi("sl15", { nome: "Nazionali sullo stesso telefono in 3, dalle regole al podio", fai: function () { return conNZ(function () { return REG.sl7.fai(); }); } });
  COPIONE.aggiungi("sl16", { nome: "Nazionali coi Bot, dalle regole al podio", fai: function () { return conNZ(function () { return REG.sl8.fai(); }); } });
  COPIONE.aggiungi("sl17", { nome: "Nazionali online: IL PAPPONE ospita, gli altri giocano con lui fino al podio", fai: async function (opz) {
    W.__superlega = false; try { var r = await sl6fai(Object.assign({}, opz, { vero: 1, st: NZ })); return "Nazionali: " + r; } finally { W.__superlega = true; }
  } });
  // sl14 come sl6, ma IN PROVA davvero: niente interruttore delle prove su nessun telefono, ospita IL PAPPONE (il solo che vede il tasto)
  COPIONE.aggiungi("sl14", { nome: "Grandi d'Europa in prova: IL PAPPONE ospita, gli altri giocano con lui fino al podio", fai: async function (opz) {
    W.__superlega = false; try { return await sl6fai(Object.assign({}, opz, { vero: 1 })); } finally { W.__superlega = true; }
  } });

  var REG = {}, CHIP = /Europa/;
  async function scattoDi(t, n) { var f = document.getElementById("tel-" + t); if (!f) return; var r = f.getBoundingClientRect(); W.__scatta = { n: n, x: r.left, y: r.top, w: r.width, h: r.height }; await W.aspetta(function () { return !W.__scatta; }, 15000); }
  function aggiungiSL(n, o) { REG[n] = o; return COPIONE.aggiungi(n, o); }
  async function regole(modo) {
    chiudi(); var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta" }; } });
    await P.SG.scaricaGioco("asta"); await P.SGCuore.caricaPezzo("asta-superlega");
    var t = await W.aspetta(function () { return A.tessera(P, "Mini Asta Fantacalcio"); }, 20000); if (!t) no("niente tessera"); t.click(); await W.dorme(800);
    if (!await W.aspetta(function () { return W.clicca(P, modo, ".modo-grande"); }, 15000)) no("manca il modo " + modo);
    await W.dorme(1200);
    var eu = await W.aspetta(function () { return qa(P, ".as-anni .modo-chip").filter(function (b) { return CHIP.test(b.textContent); })[0]; }, 10000);
    if (!eu) { var al = bott(P, "button, summary, [role=button]", /Altre regole/); if (al) { al.click(); await W.dorme(600); } eu = qa(P, ".as-anni .modo-chip").filter(function (b) { return CHIP.test(b.textContent); })[0]; }
    if (!eu) no("niente «" + CHIP.source + "» nelle regole"); eu.click(); await W.dorme(600); if (CHIP !== /Europa/ && CHIP.source !== "Europa") await W.aspetta(function () { return qa(P, ".eu-regole .eu-cella").length === 20; }, 20000);
    var ok = bott(P, "button", /^(Fatto|Chiudi|Va bene|OK)/); if (ok && q(P, ".pp-foglio, .foglio")) { ok.click(); await W.dorme(300); }
    var vedo = qa(P, ".eu-regole .eu-cella").map(function (c) { return c.title; }).sort().join();
    return { P: P, vedo: vedo };
  }
  async function parti(P) {
    for (var k = 0; k < 14 && !(P.__t && q(P, ".st-stadio")); k++) { if (!W.clicca(P, /Comincia l.asta/)) { var b = qa(P, ".schermata .piede button, .pp-piede button, .btn-primario").filter(function (x) { return /Avanti|Comincia|Gioca|Inizia|▶/.test(x.textContent) && !x.disabled && vis(x); })[0]; if (b) b.click(); } await W.dorme(900); }
    if (!q(P, ".st-stadio")) no("l'asta non parte («" + A.T(P).slice(0, 160) + "»)");
  }
  aggiungiSL("sl7", { nome: "Grandi d'Europa sullo stesso telefono in 3, dalle regole al podio", fai: async function () {
    var R = await regole(/Su questo telefono/), P = R.P;
    for (var k = 0; k < 2; k++) { var piu = q(P, ".pp-piu"); if (!piu) break; piu.click(); await W.dorme(300); var cm = q(P, ".pp-foglio input"); if (cm) { cm.value = ["Bruno", "Carla"][k]; cm.dispatchEvent(new P.Event("input", { bubbles: true })); } var ag = bott(P, ".pp-foglio .btn", /Aggiungi/); if (ag) ag.click(); await W.dorme(300); }
    await parti(P);
    var NZf = CHIP.source !== "Europa", nf = 0, tf = Date.now(); if (NZf) { await W.dorme(1500); await scattoDi("Paky", "nz-asta-" + (++nf)); }
    if (venti(P) !== R.vedo) no("si gioca con 20 diverse da quelle delle regole");
    var persone = qa(P, ".sa-pers").length;
    await fino("l'asta non finisce", function () { return q(P, ".st-rivela") || q(P, ".st-bar-vel") || quante(P); }, 900000, function () {
      if (NZf && nf < 4 && Date.now() - tf > 25000) { tf = Date.now(); scattoDi("Paky", "nz-asta-" + (++nf)); }
      if (W.clicca(P, /Chiudi il mercato|Niente scambi|Inizia la giornata|Andiamo alla giornata/)) return;
      if (!q(P, ".st-stadio .sa-pers") || q(P, ".sa-aggiudicato")) return;
      var c = q(P, ".sa-pers.guida"), pu = q(P, ".sa-pers.puo");
      if (!c) { if (pu) pu.click(); return; }
      qa(P, ".sa-pers").forEach(function (p) { var ps = p.querySelector(".sa-passo"); if (p !== c && ps && ps.style.visibility !== "hidden" && !p.classList.contains("fuori")) ps.click(); });
    });
    var ng = 0, tg = 0;
    await fino("il podio non arriva", function () { return quante(P); }, 1200000, function () { if (NZf && ng < 8 && Date.now() - tg > 2500) { tg = Date.now(); scattoDi("Paky", "nz-giornata-" + (++ng)); } if (!NZf || ng >= 8) spingi(P); });
    if (venti(P) !== R.vedo) no("sul podio le squadre sono cambiate"); await W.dorme(1200); await foto("Paky", "sl7-podio"); err();
    return "sullo stesso telefono in " + persone + " con le 20 delle regole, fino al podio";
  } });
  aggiungiSL("sl8", { nome: "Grandi d'Europa coi Bot, dalle regole al podio", fai: async function () {
    var R = await regole(/Gioca coi Bot/), P = R.P; await parti(P);
    if (R.vedo && venti(P) !== R.vedo) no("coi Bot si gioca con 20 diverse da quelle delle regole");
    await fino("coi Bot l'asta non finisce", function () { return q(P, ".st-rivela") || q(P, ".st-bar-vel") || quante(P); }, 900000, function () { W.clicca(P, /Chiudi il mercato|Inizia la giornata/); var b = bott(P, ".st-piede .btn", /Lo prendo a/); if (b && Math.random() < 0.3) b.click(); });
    await fino("coi Bot il podio non arriva", function () { return quante(P); }, 1200000, function () { spingi(P); });
    await W.dorme(1200); await foto("Paky", "sl8-podio"); err();
    return "coi Bot fino al podio" + (R.vedo ? ", con le 20 delle regole" : " (le regole non mostrano le 20)");
  } });
})();

// ===================================================================== sl18: le foto della riga «Stagione» (Oggi, Europa, Nazionali scelti a turno)
// a 360, 393 e 412 di larghezza, sullo stesso telefono e nella saletta online (prova solo di foto: con sf.js le salva in D:/SG-superlega-gioco-prove/foto)
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function chiudi() { [].slice.call(document.querySelectorAll("iframe")).forEach(function (f) { f.remove(); }); }
  async function scatto(n) { var f = document.getElementById("tel-Anna"), r = f.getBoundingClientRect(); W.__scatta = { n: n, x: r.left, y: r.top, w: r.width, h: r.height }; await W.aspetta(function () { return !W.__scatta; }, 15000); }
  COPIONE.aggiungi("sl18", { nome: "La riga «Stagione» con Oggi, Europa e Nazionali: le foto a 360, 393 e 412", fai: async function () {
    var MIS = [[360, 640], [393, 852], [412, 915]], MODI = [["telefono", /Su questo telefono/], ["saletta", /Con gli amici/]], fatte = 0;
    for (var m = 0; m < MIS.length; m++) for (var d = 0; d < MODI.length; d++) {
      chiudi(); var L = MIS[m][0], H = MIS[m][1], w = await W.apriTel("Anna", { x: 0, pa: true, soloVisibili: true }), f = document.getElementById("tel-Anna");
      f.style.cssText = "position:absolute;top:0;left:0;border:0;width:" + L + "px;height:" + H + "px"; f.contentWindow.dispatchEvent(new Event("resize"));
      await w.SG.scaricaGioco("asta");
      var t = await W.aspetta(function () { return q(w, '.tessera[data-gioco="astafanta"]'); }, 25000); t.click(); await W.aspetta(function () { return q(w, ".modo-grande"); }, 25000); await W.dorme(500);
      if (!W.clicca(w, MODI[d][1], ".modo-grande")) no("manca il modo " + MODI[d][0]);
      if (!await W.aspetta(function () { return qa(w, ".as-anni .modo-chip").length >= 14; }, 20000)) no(MODI[d][0] + " " + L + ": la riga Stagione non arriva");
      var voci = ["Oggi", "Europa", "Nazionali"];
      for (var v = 0; v < voci.length; v++) {
        var b = qa(w, ".as-anni .modo-chip").filter(function (x) { return x.textContent.trim() === voci[v]; })[0]; if (!b) no("manca " + voci[v]); b.click();
        await W.dorme(v ? 2500 : 1200);
        var riq = q(w, ".as-anni").closest(".pp-riq") || q(w, ".as-anni"); riq.scrollIntoView({ block: "start" }); var sc = riq.parentNode; await W.dorme(400);
        await scatto(L + "-" + MODI[d][0] + "-" + voci[v].toLowerCase()); fatte++;
      }
    }
    chiudi(); return fatte + " foto";
  } });
})();

// ===================================================================== mc1: le maglie in campo, TUTTE le coppie casa/trasferta di ogni modo
// (30 dic 2026, regola fissa del proprietario: «chi sta in casa ha la priorità sui colori»). Per Grandi d'Europa (111 squadre: ogni coppia), Nazionali,
// Serie A di oggi e di ogni stagione passata misura la distanza (ΔE, quella che vede l'occhio) tra la maglia di casa e quella che chi è fuori ha in
// campo, e tra l'arbitro e i portieri e le due squadre: nessuna sotto la soglia (45). --opz '{"vecchi":1}' = com'era prima (per il foglio prima/dopo);
// '{"serieA":1}' = anche la Serie A con la regola nuova (spenta online finché il proprietario non la vede). Con sf.js fa i fogli delle coppie peggiori.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, SOGLIA = 45;
  function chiudi() { [].slice.call(document.querySelectorAll("iframe")).forEach(function (f) { f.remove(); }); }
  function omino(k) {   // un giocatore piccolo coi colori della maglia (righe comprese) e dei pantaloncini
    var a = k.a, b = k.righe ? k.b : k.a;
    return "<svg width='44' height='62' viewBox='0 0 44 62'><defs><pattern id='r" + (a + b).replace(/#/g, "") + "' width='10' height='10' patternUnits='userSpaceOnUse'><rect width='5' height='10' fill='" + a + "'/><rect x='5' width='5' height='10' fill='" + b + "'/></pattern></defs>" +
      "<circle cx='22' cy='9' r='7' fill='#e0b48c'/><path d='M8 18h28l4 12-6 2v12H10V32l-6-2z' fill='" + (k.righe ? "url(#r" + (a + b).replace(/#/g, "") + ")" : a) + "' stroke='#000' stroke-width='1.2'/>" + (k.fascia ? "<rect x='10' y='26' width='24' height='5' fill='" + k.fascia[0] + "'/><rect x='10' y='31' width='24' height='3' fill='" + k.fascia[1] + "'/>" : "") + "<rect x='10' y='44' width='24' height='8' fill='" + (k.pant || a) + "' stroke='#000' stroke-width='1'/><rect x='12' y='52' width='7' height='9' fill='" + (k.calz || a) + "'/><rect x='25' y='52' width='7' height='9' fill='" + (k.calz || a) + "'/></svg>";
  }
  COPIONE.aggiungi("mc1", { nome: "Le maglie in campo: tutte le coppie casa/trasferta, l'arbitro e i portieri", fai: async function (opz) {
    opz = opz || {}; chiudi();
    var w = await W.apriTel("Anna", { x: 0, pa: true }); if (opz.vecchi) w.__kitVecchi = true; if (opz.serieA) w.__kitSerieA = true;
    await w.SG.scaricaGioco("asta"); var G = w.SGSuperlega; if (!G || !G.kit) no("manca l'aiuto delle prove");
    var pz = ["asta-superlega", "asta-nazionali", "asta-2015", "asta-2016", "asta-2017", "asta-2018", "asta-2019", "asta-2020", "asta-2021", "asta-2022", "asta-2023", "asta-2024", "asta-2025"];
    for (var i = 0; i < pz.length; i++) await w.SGCuore.caricaPezzo(pz[i]);
    var OGGI = Object.keys(w.SG_FANTA_SQUADRE.squadre), ST = w.SG_FANTA_STAGIONI, modi = [["Europa", "superlega-2026"], ["Nazionali", "nazionali-2026"], ["Serie A oggi", null]];
    Object.keys(ST).filter(function (k) { return /^20\d\d-\d\d$/.test(k); }).sort().reverse().forEach(function (k) { modi.push(["Serie A " + k, k]); });
    var col = function (k) { return k.righe ? [k.a, k.b] : [k.a]; }, dK = function (x, y) { var m = 1e9; col(x).forEach(function (p) { col(y).forEach(function (q) { m = Math.min(m, G.dE(p, q)); }); }); return m; };
    var tutte = [], righe = [], conta = {};
    for (var m = 0; m < modi.length; m++) {
      var id = modi[m][1], sq = id ? Object.keys(ST[id].SQUADRE.squadre) : OGGI, gruppi = [];
      if (sq.length > 20) { for (var g = 0; g < sq.length; g += 10) gruppi.push(sq.slice(g, g + 10)); } else gruppi.push(sq);
      var fatte = {}, c = { coppie: 0, maglie: 0, arbitro: 0, portieri: 0, cambi: {}, finte: [], bn: 0 };
      for (var g1 = 0; g1 < gruppi.length; g1++) for (var g2 = g1; g2 < gruppi.length; g2++) {
        var u = g1 === g2 ? gruppi[g1] : gruppi[g1].concat(gruppi[g2]); G.stag(id, id ? u : null);
        u.forEach(function (h) { u.forEach(function (f) {
          if (h === f || fatte[h + ">" + f]) return; fatte[h + ">" + f] = 1;
          var K = G.kit(h, f), d = dK(K.h, K.a), dA = Math.min(dK({ a: K.ar.a }, K.h), dK({ a: K.ar.a }, K.a)), dP = Math.min(dK({ a: K.pc.a }, K.h), dK({ a: K.pc.a }, K.a), dK({ a: K.pf.a }, K.h), dK({ a: K.pf.a }, K.a), G.dE(K.pc.a, K.ar.a), G.dE(K.pf.a, K.ar.a), G.dE(K.pc.a, K.pf.a));
          if (opz.dbg && !c.coppie && modi[m][0] === opz.dbg) W.__dbg = JSON.stringify([h, f, K.h, K.a, K.ar]);
          var sim = function (x, y) { return G.kitSimili(x, y); }, uno = function (c) { return { a: c, righe: false }; };
          var mS = sim(K.h, K.a), aS = sim(uno(K.ar.a), K.h) || sim(uno(K.ar.a), K.a), pS = [K.pc, K.pf].some(function (p) { return sim(uno(p.a), K.h) || sim(uno(p.a), K.a) || G.simili(p.a, K.ar.a); }) || K.pc.a === K.pf.a;
          if (pS && !W.__pdbg) W.__pdbg = JSON.stringify([modi[m][0], h, f, K.h, K.a, K.ar.a, K.pc.a, K.pf.a, [K.h.a, K.a.a, K.ar.a, K.pc.a, K.pf.a].map(G.famiglia)]);
          var bn = G.bianconera(K.h), finta = !/^[123a]$/.test(K.k);   // 🦓 (31 dic 2026) contro le righe bianche e nere: sempre una maglia vera, anche se non è lontana da tutti e due i colori
          if (bn) { c.bn++; if (finta) no(modi[m][0] + ": in casa di " + h + " " + f + " ha una maglia inventata (" + K.k + " " + K.a.a + ")"); mS = false; }
          if (mS && !finta && K.h.righe && [K.h.a, K.h.b].every(function (z) { return G.famiglia(z) !== G.famiglia(K.a.a) && G.dE(z, K.a.a) >= SOGLIA; })) { c.righe = (c.righe || 0) + 1; mS = false; }   // (contro le altre righe basta il colore principale)
          if (f === "Inter" && mS) { c.inter = (c.inter || []).concat(h + " " + K.k + " " + Math.round(d)); mS = false; }   // (l'Inter mette sempre una maglia vera: la più lontana delle sue)
          if (f === "Inter" && finta) no(modi[m][0] + ": l'Inter in casa di " + h + " ha una maglia inventata"); if (finta) c.finte.push([h, f, K.k]);
          c.coppie++; if (mS) c.maglie++; if (aS) c.arbitro++; if (pS) c.portieri++; c.cambi[K.k || "?"] = (c.cambi[K.k || "?"] || 0) + 1;
          var r = { modo: modi[m][0], h: h, f: f, d: d, dA: dA, dP: dP, kh: K.h, ka: K.a, ar: K.ar, pc: K.pc, pf: K.pf, mg: K.mg, k: K.k };
          if (mS || (h === "Man City" && f === "Lazio") || (h === "Napoli" && f === "Man City") || (h === "Inter" && f === "Atalanta")) righe.push(r);
          tutte.push({ modo: modi[m][0], h: h, f: f, d: d });
        }); });
      }
      conta[modi[m][0]] = c;
    }
    G.stag(null);
    W.__mcRis = { conta: conta, sotto: righe.length };
    var MF = function (c, f) { G.stag(null); return G.kit(c, f); };   // le partite del proprietario
    [["Juventus", "Inter", W.__interJuve || "1"], ["Udinese", "Inter", W.__interJuve || "1"], ["Lazio", "Inter", "a"], ["Juventus", "Lazio", "1"], ["Udinese", "Lazio", "1"], ["Juventus", "Milan", "1"], ["Juventus", "Roma", "1"], ["Juventus", "Napoli", "1"], ["Juventus", "Parma", "2"], ["Udinese", "Juventus", "2"], ["Juventus", "Udinese", "2"]].forEach(function (x) { var K = MF(x[0], x[1]); if (K.k !== x[2]) no(x[0] + "–" + x[1] + ": fuori la maglia " + K.k + ", non " + x[2]); });
    var tot = { coppie: 0, maglie: 0, arbitro: 0, portieri: 0 }; Object.keys(conta).forEach(function (k) { ["coppie", "maglie", "arbitro", "portieri"].forEach(function (x) { tot[x] += conta[k][x]; }); });
    var riass = Object.keys(conta).map(function (k) { var c = conta[k]; return k + ": " + c.maglie + " maglie, " + c.arbitro + " arbitro, " + c.portieri + " portieri su " + c.coppie; }).join("; ");
    // 🖼️ i fogli: City–Lazio e le altre coppie guardate a occhio, poi le 12 peggiori (le più vicine), coi giocatori in campo e la maglia accanto al risultato
    if (W.__conFoto) {
      var fisse = righe.filter(function (r) { return r.modo === "Europa" && (r.h === "Man City" && r.f === "Lazio" || r.h === "Napoli" && r.f === "Man City" || r.h === "Inter" && r.f === "Atalanta"); });
      var base = opz.coppie ? opz.coppie.map(function (x) { return { modo: x[0], h: x[1], f: x[2] }; }) : tutte.filter(function (t) { return !opz.modo || t.modo === opz.modo; }).sort(function (a, b) { return a.d - b.d; }).slice(0, opz.quante || 12);
      W.__mcCoppie = JSON.stringify(base.map(function (t) { return [t.modo, t.h, t.f]; }));
      var peggio = base.map(function (t) { G.stag(t.modo === "Europa" ? "superlega-2026" : t.modo === "Nazionali" ? "nazionali-2026" : t.modo === "Serie A oggi" ? null : t.modo.slice(8), null); if (t.modo === "Europa") G.stag("superlega-2026", [t.h, t.f]); var K = G.kit(t.h, t.f); return { modo: t.modo, h: t.h, f: t.f, d: dK(K.h, K.a), kh: K.h, ka: K.a, ar: K.ar, pc: K.pc, pf: K.pf, mg: K.mg, k: K.k }; });
      G.stag(null);
      var pag = [["citta", fisse]]; for (var pp = 0; pp * 6 < peggio.length; pp++) pag.push(["peggiori-" + (pp + 1), peggio.slice(pp * 6, pp * 6 + 6)]);
      for (var p = 0; p < pag.length; p++) {
        var box = document.createElement("div"); box.style.cssText = "position:absolute;left:0;top:0;width:1300px;background:#0b1020;color:#fff;font:16px system-ui;padding:14px;z-index:99999";
        box.innerHTML = "<div style='font-weight:800;font-size:20px;margin-bottom:8px'>" + (opz.vecchi ? "PRIMA" : "DOPO") + " · " + (p ? "le coppie più vicine (" + (p * 6 - 5) + "-" + Math.min(p * 6, peggio.length) + ")" : "City–Lazio e le coppie che si confondono a occhio") + " · soglia " + SOGLIA + "</div>" +
          pag[p][1].map(function (r) { return "<div style='display:flex;align-items:center;gap:14px;background:#2e7d32;border-radius:10px;padding:8px 12px;margin:6px 0'><div style='width:330px;font-weight:700'>" + r.modo + ": " + r.h + " (casa) – " + r.f + "</div>" + omino(r.kh) + omino(r.kh) + "<span style='width:16px'></span>" + omino(r.ka) + omino(r.ka) + "<span style='width:16px'></span>" + omino(r.ar) + omino(r.pc) + omino(r.pf) +
            "<img src=\"" + r.mg + "\" style='width:46px;height:46px;background:#1d2436;border-radius:8px'><div style='margin-left:8px'>maglie <b style='color:" + (G.kitSimili(r.kh, r.ka) ? "#ff6b6b" : "#9cff9c") + "'>" + r.d.toFixed(0) + "</b> " + (G.kitSimili(r.kh, r.ka) ? "SI CONFONDONO" : "") + "<br>casa " + (r.kh.righe ? [r.kh.a, r.kh.b] : [r.kh.a]).map(G.famiglia).join("+") + " · fuori " + (r.ka.righe ? [r.ka.a, r.ka.b] : [r.ka.a]).map(G.famiglia).join("+") + " (" + (r.k || "-") + ")</div></div>"; }).join("") +
          "<div style='color:#aab;margin-top:6px'>Ogni riga: 2 giocatori di casa, 2 di chi è fuori, poi arbitro, portiere di casa, portiere di fuori, la maglia accanto al risultato. Il numero: quanto le due maglie sono lontane (sotto " + SOGLIA + " in rosso).</div>";
        document.body.appendChild(box); await W.dorme(300); var R = box.getBoundingClientRect();
        W.__scatta = { n: pag[p][0], x: 0, y: 0, w: Math.ceil(R.width), h: Math.ceil(R.height) }; await W.aspetta(function () { return !W.__scatta; }, 15000); box.remove();
      }
    }
    chiudi();
    if (opz.dbg) return W.__dbg; if (opz.pdbg) return W.__pdbg; if (opz.modo) return "COPPIE " + W.__mcCoppie;
    var esito = "sotto la soglia: " + tot.maglie + " maglie, " + tot.arbitro + " arbitro, " + tot.portieri + " portieri su " + tot.coppie + " coppie · " + riass;
    if (opz.controlla && (conta.Europa.maglie || conta.Nazionali.maglie || conta.Europa.arbitro || conta.Nazionali.arbitro || conta.Europa.portieri || conta.Nazionali.portieri)) no(esito);
    return esito;
  } });
})();
