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
  function paesiOk(S, l) { var n = {}; l.forEach(function (x) { n[S.LEGHE[x]] = (n[S.LEGHE[x]] || 0) + 1; }); return Object.keys(n).length === 5 && Object.keys(n).every(function (p) { return n[p] >= 2; }) ? null : JSON.stringify(n); }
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

  // ===================================================================== sl0
  COPIONE.aggiungi("sl0", { nome: "Grandi d'Europa: i dati, la pesca delle 20 col seme, la vista con solo le 20, la giornata", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), x = [], S = await dati(w), G = w.SGSuperlega;
    if (!G) no("SGSuperlega non c'è con l'interruttore acceso");
    if (tutte(S).length < 24) no("le squadre del gruppo sono " + tutte(S).length);
    var volte = {}, conta = 0;
    for (var s = 1; s <= 3000; s++) { var l = G.pesca(s); controllaVenti(S, l, "seme " + s); l.forEach(function (q0) { volte[q0] = (volte[q0] || 0) + 1; }); conta++; }
    if (JSON.stringify(G.pesca(777)) !== JSON.stringify(G.pesca(777))) no("lo stesso seme dà squadre diverse");
    var mai = tutte(S).filter(function (q0) { return !volte[q0]; }); if (mai.length) no("non escono mai: " + mai.join(", "));
    var altre = tutte(S).filter(function (q0) { return FISSE.indexOf(q0) < 0; }).map(function (q0) { return volte[q0] / conta; }), mn = Math.min.apply(null, altre), mx = Math.max.apply(null, altre);
    x.push("gruppo di " + tutte(S).length + " squadre; 3.000 pesche giuste; le altre " + (tutte(S).length - 4) + " escono dal " + Math.round(mn * 100) + "% al " + Math.round(mx * 100) + "% delle volte");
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

  // ===================================================================== sl1
  COPIONE.aggiungi("sl1", { nome: "Grandi d'Europa con l'interruttore spento: non c'è niente", fai: async function () {
    chiudi(); W.__superlega = false;
    try {
      var w = await W.apriTel("Anna", { x: 0, pa: true, soloVisibili: true }); misura("Anna", 412, 915); await w.SG.scaricaGioco("asta");
      if (w.SGSuperlega) no("SGSuperlega c'è anche spento");
      if (w.SGAstaAspetto.stagione(SL) !== null) no("la stagione «" + SL + "» si usa anche spenta");
      if (Object.keys(w.SG_FANTA_SQUADRE.squadre).indexOf("Torino") < 0) no("spento, le squadre non sono quelle di oggi");
      await tessera(w); if (!W.clicca(w, /Su questo telefono/, ".modo-grande")) no("manca il modo");
      if (!await W.aspetta(function () { return q(w, ".pp-regole .as-annata"); }, 15000)) no("niente fascia dell'anno");
      var chip = qa(w, ".as-anni > .modo-chip"); if (chip.length !== 12) no("le stagioni sono " + chip.length + " (attese 12)");
      if (q(w, ".eu-regole") || /Europa/.test(w.document.body.textContent)) no("si vede la scelta nuova");
      var er = W.erroriTel(); if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
      return "spento: 12 stagioni come prima, niente scelta nuova, la stagione nuova non si usa, nessun aiuto per le prove";
    } finally { W.__superlega = true; chiudi(); }
  } });

  // ===================================================================== sl2
  COPIONE.aggiungi("sl2", { nome: "Grandi d'Europa in «Prepariamo la partita»: il tasto, le 20, ripescare, il foglio, cominciare", fai: async function () {
    chiudi(); var L = (COPIONE.opz && COPIONE.opz.L) || 360, H = (COPIONE.opz && COPIONE.opz.H) || 640, x = [];
    var w = await W.apriTel("Anna", { x: 0, pa: true, soloVisibili: true }); misura("Anna", L, H); var S = await dati(w);
    await tessera(w); if (!W.clicca(w, /Su questo telefono/, ".modo-grande")) no("manca il modo");
    if (!await W.aspetta(function () { return q(w, ".pp-regole .as-annata"); }, 15000)) no("niente fascia dell'anno");
    var chip = qa(w, ".as-anni > .modo-chip"); if (chip.length !== 13) no("le stagioni sono " + chip.length + " (attese 13)");
    var eu = chip.filter(function (b) { return /Europa/.test(b.textContent); })[0]; if (!eu || chip.indexOf(eu) !== 1) no("il tasto «Europa» non è dopo «Oggi»");
    eu.scrollIntoView({ block: "center" }); eu.click();
    function venti() { return qa(w, ".eu-regole .eu-cella, .eu-regole .eu-st").length ? qa(w, ".eu-regole .eu-st").length : 0; }
    if (!await W.aspetta(function () { return venti() === 20; }, 10000)) no("le squadre nella scelta sono " + venti());
    if (vis(q(w, ".as-annata"))) no("con «Europa» si vede ancora la fascia dell'anno");
    var box = q(w, ".eu-regole"); box.scrollIntoView({ block: "center" }); await W.dorme(900); await foto("sl2", "regole-" + L);
    function nomi() { return qa(w, ".eu-regole .eu-cella").map(function (c) { return c.title; }); }
    var n0 = nomi(); controllaVenti(S, n0, "le 20 della scelta");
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
    eu.click(); await W.dorme(400); if (nomi().join() !== tieni.join()) no("tornando su «Europa» le 20 cambiano");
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
  async function scatto(n) { var f = document.getElementById("tel-Anna"), r = f.getBoundingClientRect(); W.__scatta = { n: n, x: r.left, y: r.top, w: r.width, h: r.height }; await W.aspetta(function () { return !W.__scatta; }, 15000); }
  COPIONE.aggiungi("sl9", { nome: "Grandi d'Europa: le foto delle due proposte (regole, foglio, asta)", fai: async function () {
    var MIS = [[360, 640, "360"], [412, 915, "412"], [1366, 768, "pc"]], fatte = [];
    for (var p = 0; p < 2; p++) for (var m = 0; m < MIS.length; m++) {
      var P = ["A", "B"][p], L = MIS[m][0], H = MIS[m][1], k = MIS[m][2];
      chiudi(); W.__slProposta = P;
      var w = await W.apriTel("Anna", { x: 0, pa: true, soloVisibili: true }), f = document.getElementById("tel-Anna");
      f.style.cssText = "position:absolute;top:0;left:0;border:0;width:" + L + "px;height:" + H + "px"; f.contentWindow.dispatchEvent(new Event("resize"));
      await w.SG.scaricaGioco("asta"); await w.SGCuore.caricaPezzo("asta-superlega");
      var t = await W.aspetta(function () { return q(w, '.tessera[data-gioco="astafanta"]'); }, 25000); t.click(); await W.aspetta(function () { return q(w, ".modo-grande"); }, 25000); await W.dorme(500);
      W.clicca(w, /Su questo telefono/, ".modo-grande");
      var F = await W.aspetta(function () { return q(w, ".pp-regole .as-annata"); }, 15000); if (!F) no("niente fascia");
      if (P === "A") { F.scrollIntoView({ block: "center" }); await W.dorme(2500); await scatto("oggi-" + k); fatte.push("oggi-" + k); }
      var eu = qa(w, ".as-anni > .modo-chip").filter(function (b) { return /Europa/.test(b.textContent); })[0]; eu.click();
      await W.aspetta(function () { return qa(w, ".eu-regole .eu-st").length === 20; }, 10000);
      var box = q(w, ".eu-regole"), riq = box.closest(".pp-riq") || box; riq.scrollIntoView({ block: "start" }); await W.dorme(1800); riq.scrollIntoView({ block: "start" }); await W.dorme(300); await scatto(P + "-regole-" + k); fatte.push(P + "-regole-" + k);
      q(w, ".eu-regole .eu-griglia, .eu-regole .eu-paesi").click(); await W.dorme(900); await scatto(P + "-foglio-" + k); q(w, ".eu-fo-x").click(); await W.dorme(200);
      // all'asta
      var piu = q(w, ".pp-piu"); if (piu) { piu.click(); await W.dorme(300); var cm = q(w, ".pp-foglio input"); if (cm) { cm.value = "Bruno"; cm.dispatchEvent(new w.Event("input", { bubbles: true })); } var ag = bott(w, ".pp-foglio .btn", /Aggiungi/); if (ag) ag.click(); await W.dorme(300); }
      var gioca = bott(w, ".btn-primario, .btn", /^(▶ )?(Gioca|Comincia|Inizia)/); if (gioca) gioca.click();
      var c = null; for (var gg = 0; gg < 30 && !c; gg++) { await W.dorme(1000); var b0 = q(w, ".st-stadio .as-stagione"); if (b0 && vis(b0)) c = b0; else { var av = bott(w, ".btn-primario", /./); if (av && !q(w, ".st-stadio")) av.click(); } }
      if (c) { await W.dorme(2500); await scatto(P + "-asta-" + k); c.click(); await W.dorme(900); await scatto(P + "-astafoglio-" + k); fatte.push(P + "-asta-" + k); }
    }
    chiudi(); delete W.__slProposta; return "foto: " + fatte.join(", ");
  } });
})();
