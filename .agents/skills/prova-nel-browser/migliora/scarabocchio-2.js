// PROVE DI SCARABOCCHIO, 1 nov 2026: strumenti nuovi, «🔤 Ha scritto!», festa di chi indovina per primo, punti da 6 in su,
// memoria delle parole uscite.
// Uso (dopo aver caricato copione-prova.js): await COPIONE.carica("migliora/scarabocchio-2.js"); await COPIONE.prova("sb4")
//
// sb4: chi disegna ha 17 colori (dal 29 nov 2026 anche il bianco), 5 grandezze, matita/linea/tondo/secchiello, annulla e ripeti; una linea dritta e un tondo
//      arrivano uguali sul telefono di chi indovina; annulla li toglie, «↷ Ripeti» li rimette; il promemoria «niente lettere»
//      compare a chi disegna; a 360x640 e 412x915 niente scorre, gli strumenti stanno nello schermo e la lavagna resta grande.
// sb5: in 4, «🔤 Ha scritto!» (serve 2 su 3): al primo «1/2» per tutti, al secondo il turno finisce, chi disegnava torna ai
//      punti di prima del turno e la schermata dei punti lo dice; in 2 il tasto non c'è.
// sb6: chi indovina per primo: la sua faccina salta su tutti i telefoni («⚡ Luca per primo!», a lui «⚡ Per primo! +…»).
// sb7: in 6 chi disegna prende una volta e mezza la sua parte (punti / 5 × 1,5).
// sb9: il bianco vero (29 nov 2026): sfondo nero col secchiello, poi in bianco linea, tondo e secchiello dentro il tondo;
//      lo vedono uguale chi indovina, chi guarda col link e chi arriva tardi; il pallino del bianco ha il filo grigio e si accende.
// sb10: «Alessio disegna» a inizio turno sul foglio di tutti (23 dic 2026).
// sb11: (23 dic 2026) chi guarda col link vede «Alessio disegna»; chi ospita ricarica a metà turno, sia quando disegna un altro sia
//      quando disegna lui: stesso turno, disegno intero su tutti (anche i tratti fatti intanto), tempo che continua, niente scritta.
// sb8: le parole uscite si ricordano: con tutte le facili «uscite ieri» tranne 8, le 3 proposte sono tra quelle 8; dopo la
//      scelta le 3 proposte sono nella memoria e quelle più vecchie di 30 giorni spariscono.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T;

  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function nomeDiId(id, nomi) { for (var i = 0; i < nomi.length; i++) if (idDi(nomi[i]) === id) return nomi[i]; return null; }
  function tocca(w, b) {
    var Ev = w.PointerEvent || w.MouseEvent;
    ["pointerdown", "pointerup"].forEach(function (tipo) { b.dispatchEvent(new Ev(tipo, { bubbles: true, cancelable: true, pointerId: 5, pointerType: "touch", isPrimary: true })); });
    b.click();
  }
  // la parola è da qualche parte nella schermata, anche nascosta? (non in tutta la pagina: i commenti di index.html hanno «ruota», «carta»…)
  // (il tasto «Gomma» no: «gomma» è anche una parola da disegnare)
  function legge(w, parola) {
    var p = parola.toLowerCase().replace(/[^a-zà-ù ]/g, "."), re = new RegExp("(^|[^a-zà-ù])" + p + "($|[^a-zà-ù])", "i");
    return [].some.call(w.document.querySelectorAll(".sb-scena, .schermata"), function (s) { return re.test(s.textContent) || re.test([].map.call(s.querySelectorAll("[data-w],[aria-label]:not(.sb-gomma),[title]"), function (e) { return (e.dataset.w || "") + "|" + (e.getAttribute("aria-label") || "") + "|" + (e.title || ""); }).join("|")); });
  }
  async function stanza(amici, prima) {
    var P = await W.apriTel("Paky", { x: 0, prima: prima });
    var C = await W.apriStanza(P, "Scarabocchio");
    for (var i = 0; i < amici.length; i++) {
      await W.apriTel(amici[i], { hash: "gioco=scarabocchio&stanza=" + C, x: 185 * (i + 1) });
      var n = amici[i];
      if (!await W.aspetta(function () { return (vm(C).players || []).some(function (p) { return p.nome === n; }); }, 8000)) no(n + " non entra nella stanza");
    }
    return { P: P, C: C, nomi: ["Paky"].concat(amici) };
  }
  // la scelta del giro (13 dic 2026): tutti insieme, ognuno le sue 3; ognuno tocca la prima. Torna le 3 parole di ognuno
  async function sceglieTutti(X) {
    var C = X.C, off = {};
    if (!await W.aspetta(function () { return vm(C).fase === "scelte" && X.nomi.every(function (n) { var w = W.finestra(n); return w && w.document.querySelectorAll(".sb-scelte button").length === 3; }); }, 10000)) no("non si arriva alla scelta delle parole (fase " + vm(C).fase + ")");
    X.nomi.forEach(function (n) { var w = W.finestra(n), bb = w.document.querySelectorAll(".sb-scelte button"); off[n] = [].map.call(bb, function (b) { return (b.dataset.w || b.firstChild.textContent); }); tocca(w, bb[0]); });
    return off;
  }
  // fino al disegno: tutti scelgono la prima parola; torna chi disegna e la parola
  async function alDisegno(X) {
    var C = X.C, chi = null;
    if (!await W.aspetta(function () { return W.clicca(X.P, /Comincia/); }, 6000)) no("non trovo «Comincia» nella saletta");
    await sceglieTutti(X);
    if (!await W.aspetta(function () { var v = vm(C); chi = v.fase === "disegno" ? nomeDiId(v.disegnatore, X.nomi) : null; return !!chi; }, 5000)) no("dopo la scelta non si disegna");
    var w = W.finestra(chi);
    var parola = await W.aspetta(function () { var e = w.document.querySelector(".sb-centro b"); return e && e.textContent !== "…" ? e.textContent : null; }, 4000);
    if (!parola) no("chi disegna non vede la parola");
    return { chi: chi, w: w, parola: parola };
  }
  // le scritte dell'annuncio senza il gettone (finché la sua faccina 3D arriva, dentro c'è l'emoji scritta)
  function detto(c) { return [".sb-chi-nome", ".sb-chi-sotto", ".sb-chi-fuo"].map(function (z) { return c.querySelector(z).textContent; }).join("").replace(/\s+/g, " "); }
  function prova(X, n, x) {
    if (n === "Paky") { var w = W.finestra(n), inp = w.document.querySelector(".sb-inp"), f = w.document.querySelector(".sb-scrivi"); inp.value = x; f.dispatchEvent(new w.Event("submit", { cancelable: true, bubbles: true })); }
    else W.reteDi(n).invia({ t: "prova", x: x });
  }
  // un gesto del dito sulla lavagna, in coordinate della lavagna (1000x1200)
  async function gesto(w, punti) {
    var cv = w.document.querySelector(".sb-cv"), r = cv.getBoundingClientRect(), Ev = w.PointerEvent || w.MouseEvent;
    function ev(tipo, p) { cv.dispatchEvent(new Ev(tipo, { bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true, clientX: r.left + p[0] / 1000 * r.width, clientY: r.top + p[1] / 1200 * r.height })); }
    ev("pointerdown", punti[0]);
    for (var i = 1; i < punti.length; i++) { ev("pointermove", punti[i]); await W.dorme(20); }
    ev("pointerup", punti[punti.length - 1]);
    await W.dorme(500);
  }
  function scuro(w, x, y) {   // il punto (x, y) della lavagna è scuro?
    var cv = w.document.querySelector(".sb-cv"), d = cv.getContext("2d").getImageData(Math.round(x / 1000 * cv.width), Math.round(y / 1200 * cv.height), 1, 1).data;
    return d[0] + d[1] + d[2] < 200;
  }

  COPIONE.aggiungi("sb4", { nome: "Scarabocchio: 17 colori, 5 grandezze, linea, tondo, annulla e ripeti (anche sugli altri telefoni) e misure", fai: async function () {
    var N = [], X = await stanza(["Luca", "Giulia"]), D = await alDisegno(X), w = D.w, d = w.document;
    var altro = X.nomi.filter(function (n) { return n !== D.chi; })[0], wa = W.finestra(altro);
    if (d.querySelectorAll(".sb-col").length !== 17) no("chi disegna ha " + d.querySelectorAll(".sb-col").length + " colori, non 17");
    if (d.querySelectorAll(".sb-spess").length !== 5) no("le grandezze sono " + d.querySelectorAll(".sb-spess").length + ", non 5");
    ["matita", "linea", "tondo", "secchio"].forEach(function (k) { if (!d.querySelector(".sb-m-" + k)) no("manca lo strumento «" + k + "»"); });
    var rip = d.querySelector("[aria-label='Ripeti']");
    if (!rip || !rip.disabled) no("«↷ Ripeti» dovrebbe essere spento a inizio turno");
    if (!d.querySelector(".sb-nolett")) no("a chi disegna non compare «Disegna senza lettere né numeri»"); else N.push("promemoria ✓");
    // una linea dritta grossa, nera
    tocca(w, d.querySelector(".sb-spess.s3")); tocca(w, d.querySelector(".sb-m-linea"));
    await gesto(w, [[100, 600], [300, 650], [600, 500], [900, 600]]);   // il dito fa un giro: conta solo dall'inizio alla fine
    if (!await W.aspetta(function () { return scuro(wa, 500, 600); }, 3000)) no("la linea dritta non arriva a " + altro);
    if (scuro(wa, 600, 500)) no("la linea non è dritta: ha seguito il dito");
    if (!scuro(w, 500, 600)) no("chi disegna non vede la sua linea");
    // un tondo
    tocca(w, d.querySelector(".sb-m-tondo"));
    await gesto(w, [[200, 150], [500, 300], [800, 450]]);
    if (!await W.aspetta(function () { return scuro(wa, 500, 150) && !scuro(wa, 500, 300); }, 3000)) no("il tondo non arriva a " + altro + " (o è pieno)");
    N.push("linea e tondo ✓");
    // annulla e ripeti
    tocca(w, d.querySelector("[aria-label='Annulla']"));
    if (!await W.aspetta(function () { return !scuro(wa, 500, 150); }, 3000)) no("annullato il tondo, " + altro + " lo vede ancora");
    if (rip.disabled) no("dopo «Annulla» il «↷ Ripeti» è ancora spento");
    tocca(w, rip);
    if (!await W.aspetta(function () { return scuro(wa, 500, 150); }, 3000)) no("«↷ Ripeti» non rimette il tondo a " + altro);
    if (!scuro(wa, 500, 600)) no("dopo ripeti la linea è sparita");
    if (!rip.disabled) no("dopo il ripeti il tasto dovrebbe spegnersi");
    N.push("annulla e ripeti ✓");
    // in 3 «🔤 Ha scritto!» c'è (servono 2)
    var bl = wa.document.querySelector(".sb-lett");
    if (!bl || bl.hidden) no("in 3 chi indovina non vede «🔤 Ha scritto!»");
    // misure di chi disegna: niente scorre, gli strumenti stanno nello schermo
    var f = document.getElementById("tel-" + D.chi), M = [[360, 640], [412, 915]], st = d.createElement("style");
    st.textContent = "*,*::before,*::after{animation:none!important;transition:none!important}"; d.head.appendChild(st);
    try {
      for (var k = 0; k < M.length; k++) {
        f.style.width = M[k][0] + "px"; f.style.height = M[k][1] + "px"; w.dispatchEvent(new w.Event("resize")); await W.dorme(500);
        if (d.documentElement.scrollHeight > M[k][1] + 1) no(D.chi + " a " + M[k].join("x") + ": la schermata scorre");
        [].forEach.call(d.querySelectorAll(".sb-strumenti button,.sb-cv"), function (b) {
          var r = b.getBoundingClientRect();
          if (r.bottom > M[k][1] + 1 || r.right > M[k][0] + 1 || r.left < -1) no(D.chi + " a " + M[k].join("x") + ": «" + (b.getAttribute("aria-label") || b.className) + "» esce dallo schermo");
        });
        var cv = d.querySelector(".sb-cv").getBoundingClientRect();
        if (cv.width < M[k][0] * 0.72) no(D.chi + " a " + M[k].join("x") + ": la lavagna è stretta (" + Math.round(cv.width) + " px)");
        N.push(M[k].join("x") + " lavagna " + Math.round(cv.width) + "x" + Math.round(cv.height));
      }
    } finally { st.parentNode.removeChild(st); f.style.width = "360px"; f.style.height = "740px"; w.dispatchEvent(new w.Event("resize")); }
    return N.join(" · ");
  } });

  // sb10 (23 dic 2026): a inizio turno «Alessio disegna» in mezzo al foglio di tutti, «Tocca a te!» con la parola a chi tocca; due turni
  //      di fila, un nome di 16 lettere; il tempo parte dopo; al primo tratto va via prima; chi arriva a turno avviato non la vede.
  //      window.__misureSb = { nome: [largo, alto] } cambia le misure dei telefoni, window.__fotoSb(nome) scatta (foto-chi.js)
  COPIONE.aggiungi("sb10", { nome: "Scarabocchio: «Alessio disegna» sul foglio di tutti a inizio turno (tre turni, nome lungo, chi arriva dopo)", fai: async function () {
    var LUNGO = "Massimiliano Ros", X = await stanza([LUNGO, "Giulia"]), C = X.C, N = [], M = W.__misureSb || { Paky: [412, 915], Giulia: [360, 640] }, x0 = 0;
    M[LUNGO] = M[LUNGO] || [360, 640];
    X.nomi.forEach(function (n) { var f = document.getElementById("tel-" + n); f.style.cssText = "position:absolute;top:0;left:" + x0 + "px;width:" + M[n][0] + "px;height:" + M[n][1] + "px;border:0;background:#000"; x0 += M[n][0] + 8; });
    async function scatta(k) { if (W.__fotoSb) await W.__fotoSb(k); }
    function cart(n) { return W.finestra(n).document.querySelector(".sb-chi-dis:not(.via)"); }
    function tempo(n) { return parseInt((T(W.finestra(n)).match(/⏱\s*(\d+)/) || [])[1], 10); }
    if (!await W.aspetta(function () { return W.clicca(X.P, /Comincia/); }, 6000)) no("non trovo «Comincia» nella saletta");
    var visti = [];
    async function turno(k, disegnaSubito) {
      if (!await W.aspetta(function () { return vm(C).fase === "disegno" && visti.indexOf(vm(C).disegnatore) < 0; }, 12000)) no("turno " + k + ": non si disegna (" + vm(C).fase + ")");
      var v = vm(C), chi = nomeDiId(v.disegnatore, X.nomi), sec = v.secondi; visti.push(v.disegnatore);
      if (!await W.aspetta(function () { return X.nomi.every(cart); }, 1000)) no("turno " + k + ": la scritta manca a " + X.nomi.filter(function (n) { return !cart(n); }).join(", "));
      var nato = Date.now(), wd = W.finestra(chi), parola;
      if (!await W.aspetta(function () { var b = cart(chi) && cart(chi).querySelector(".sb-chi-par"); parola = b && b.textContent; return !!parola; }, 900)) no("turno " + k + ": chi disegna non legge la sua parola nella scritta");
      if (!disegnaSubito) await W.dorme(350);   // (finita l'entrata)
      X.nomi.forEach(function (n) {
        var c = cart(n); if (!c) return no("turno " + k + ": la scritta è già sparita a " + n);
        var tx = detto(c), r = c.getBoundingClientRect(), q = W.finestra(n).document.querySelector(".sb-cv").getBoundingClientRect();
        if (n === chi ? !/Tocca a te!/.test(tx) : tx !== chi + "disegna") no("turno " + k + ", " + n + " legge «" + tx + "»");
        if (n !== chi && legge(W.finestra(n), parola)) no("turno " + k + ": " + n + " può leggere la parola");
        if (!c.querySelector("svg")) no("nella scritta manca il gettone");
        if (!disegnaSubito && (r.left < q.left - 1 || r.right > q.right + 1 || r.top < q.top - 1 || r.bottom > q.bottom + 1)) no("turno " + k + ", " + n + ": la scritta esce dal foglio");
        if (tempo(n) !== sec) no("turno " + k + ", " + n + ": durante la scritta il tempo segna " + tempo(n) + " e non " + sec);
        N.push(n.slice(0, 6) + " " + parseFloat(c.querySelector(".sb-chi-nome").style.fontSize) + "px");
      });
      await scatta("turno" + k);
      if (disegnaSubito) gesto(wd, [[300, 300], [500, 500], [700, 300]]);
      var altri = X.nomi.filter(function (n) { return n !== chi; });
      if (!await W.aspetta(function () { return !X.nomi.some(cart); }, 4000)) no("turno " + k + ": la scritta non sparisce");
      var dur = Date.now() - nato;
      if (disegnaSubito ? dur > 1500 : dur < 1100 || dur > 2600) if (!W.__fotoSb) no("turno " + k + ": la scritta è durata " + dur + " ms");
      N.push("turno " + k + " via dopo " + dur + " ms");
      if (!disegnaSubito) {
        await W.dorme(300); if (!W.__fotoSb && tempo(altri[0]) < sec - 2) no("turno " + k + ": quando la scritta va via restano già " + tempo(altri[0]) + " secondi su " + sec);
        N.push("restano " + tempo(altri[0]) + "/" + sec);
      }
      return { chi: chi, altri: altri, parola: parola };
    }
    await sceglieTutti(X);
    var t1 = await turno(1, false);
    // Tom arriva a turno avviato: niente scritta
    await W.apriTel("Tom", { hash: "gioco=scarabocchio&stanza=" + C, x: x0 });
    if (!await W.aspetta(function () { return W.finestra("Tom").document.querySelector(".sb-cv"); }, 8000)) no("Tom non entra");
    await W.dorme(700); if (cart("Tom")) no("chi arriva a turno avviato vede la scritta"); N.push("Tom arriva: niente scritta");
    prova(X, t1.altri[0], t1.parola); await W.dorme(900); prova(X, t1.altri[1], t1.parola);
    if (!await W.aspetta(function () { return vm(C).fase === "punti"; }, 2500)) { W.reteDi("Tom").invia({ t: "prova", x: t1.parola }); if (!await W.aspetta(function () { return vm(C).fase === "punti"; }, 4000)) no("il primo turno non finisce"); }
    X.nomi.push("Tom"); var t2 = await turno(2, true); await scatta("turno2-dopo");
    // il terzo: così disegna di sicuro anche chi ha il nome lungo
    for (var i = 0; i < t2.altri.length; i++) { prova(X, t2.altri[i], t2.parola); await W.dorme(300); }
    if (!await W.aspetta(function () { return vm(C).fase === "punti"; }, 4000)) no("il secondo turno non finisce");
    await turno(3, false);
    return N.join(" · ");
  } });

  // sb13 (26 dic 2026): la firma in 8: parola difficile, nome e parola lunghi, chi ricarica a metà annuncio (chi guarda e chi disegna)
  COPIONE.aggiungi("sb13", { nome: "Disegna e Indovina: la firma di chi disegna in 8 (nome lungo, parola lunga, difficile, chi ricarica a metà annuncio)", fai: async function () {
    var LUNGO = "Massimiliano Ros", X = await stanza([LUNGO, "Giulia", "Luca", "Sara", "Marco", "Rita", "Teo"]), C = X.C, N = [], par = {}, visti = [], fatto = {}, x0 = 0;
    X.nomi.forEach(function (n, i) { var m = i % 2 ? [360, 640] : [390, 844]; document.getElementById("tel-" + n).style.cssText = "position:absolute;top:0;left:" + x0 + "px;width:" + m[0] + "px;height:" + m[1] + "px;border:0;background:#000"; x0 += m[0] + 8; });
    function cart(n) { var w = W.finestra(n); return w && w.document.querySelector(".sb-chi-dis:not(.via)"); }
    if (!await W.aspetta(function () { return W.clicca(X.P, /Comincia/); }, 6000)) no("non trovo «Comincia» nella saletta");
    if (!await W.aspetta(function () { return vm(C).fase === "scelte" && X.nomi.every(function (n) { return W.finestra(n).document.querySelectorAll(".sb-scelte button").length === 3; }); }, 12000)) no("non si arriva alla scelta");
    X.nomi.forEach(function (n) { var w = W.finestra(n), bb = [].slice.call(w.document.querySelectorAll(".sb-scelte button")), b = bb.filter(function (q) { return q.querySelector(".sb-fuoco"); })[0]; if (!b) no("a " + n + " manca la parola difficile"); par[n] = b.dataset.w; tocca(w, b); });
    for (var k = 1; k <= 8 && !(fatto.lungo && fatto.guarda && fatto.disegna); k++) {
      if (!await W.aspetta(function () { return vm(C).fase === "disegno" && visti.indexOf(vm(C).disegnatore) < 0; }, 14000)) no("turno " + k + ": non si disegna (" + vm(C).fase + ")");
      var turno = vm(C).turno, chi = nomeDiId(vm(C).disegnatore, X.nomi), altri = X.nomi.filter(function (n) { return n !== chi; }); visti.push(vm(C).disegnatore);
      if (!await W.aspetta(function () { return X.nomi.every(cart) && /\+50%/.test(cart(chi).textContent); }, 1300)) no("turno " + k + ": annuncio mancante a " + X.nomi.filter(function (n) { return !cart(n); }).join(", ") + " o senza «+50%»");
      X.nomi.forEach(function (n) {
        var c = cart(n), w = W.finestra(n), q = w.document.querySelector(".sb-cv").getBoundingClientRect(), im = c.querySelector(".sb-chi-riga img");
        if (n === chi) c.querySelector(".sb-chi-par").textContent = "Gallina dalle uova d'oro";
        c.getAnimations({ subtree: true }).forEach(function (a) { a.finish(); });
        var tx = detto(c);
        if (n === chi ? !/^Tocca a te!Disegna /.test(tx) : tx !== chi + "disegna") no(n + " legge «" + tx + "»");
        if (n !== chi && legge(w, par[chi])) no(n + " può leggere la parola «" + par[chi] + "» di " + chi + " al turno " + k + ": " + w.document.querySelector(".sb-scena").innerText.replace(/\s+/g, " ").slice(0, 700));
        if (!im.complete || !im.naturalWidth) no("a " + n + " manca la matita");
        [".sb-chip-fig", ".sb-chi-nome", ".sb-chi-riga img", ".sb-chi-sotto", ".sb-chi-fuo"].forEach(function (z) { var e = c.querySelector(z), r = e.getBoundingClientRect(); if (r.width && (r.left < q.left - 1 || r.right > q.right + 1 || r.top < q.top || r.bottom > q.bottom)) no("turno " + k + ", " + n + ": " + z + " esce dal foglio"); });
        if (parseFloat(c.querySelector(".sb-chi-nome").style.fontSize) > 34) no("scritta troppo grande");
      });
      if (chi === LUNGO) { fatto.lungo = 1; N.push("nome lungo " + cart("Giulia").querySelector(".sb-chi-nome").style.fontSize); }
      var chiR = chi === "Paky" ? null : !fatto.guarda ? altri.filter(function (n) { return n !== "Paky"; })[0] : !fatto.disegna ? chi : null;
      if (chiR) {
        fatto[chiR === chi ? "disegna" : "guarda"] = 1; await W.ricarica(chiR);
        if (!await W.aspetta(function () { var w = W.finestra(chiR), cv = w && w.document.querySelector(".sb-cv"); return cv && cv.offsetParent; }, 9000)) no(chiR + " ricarica a metà annuncio e non rientra");
        await W.dorme(600); var c2 = cart(chiR), v2 = vm(C);
        if (v2.fase !== "disegno" || v2.turno !== turno) no("dopo la ricarica il turno è cambiato (" + v2.fase + ")");
        if (c2) { await W.dorme(2200); if (cart(chiR)) no("a chi ricarica l'annuncio resta sul foglio"); }
        if (chiR !== chi && legge(W.finestra(chiR), par[chi])) no("chi ricarica può leggere la parola");
        if (chiR === chi) { if (!legge(W.finestra(chi), par[chi])) no("chi disegna ricarica e non ritrova la parola"); await gesto(W.finestra(chi), [[150, 500], [500, 500], [850, 500]]); if (!await W.aspetta(function () { return scuro(X.P, 500, 500); }, 4000)) no("chi disegna ricarica e il suo tratto non arriva"); }
        N.push("ricarica " + (chiR === chi ? "chi disegna" : "chi indovina") + " a metà annuncio: rientra nello stesso turno" + (c2 ? "" : ", niente annuncio"));
      }
      if (!await W.aspetta(function () { return !X.nomi.some(cart); }, 4000)) no("turno " + k + ": l'annuncio non sparisce");
      for (var i = 0; i < altri.length; i++) { prova(X, altri[i], par[chi]); await W.dorme(250); }
      if (!await W.aspetta(function () { return vm(C).fase !== "disegno" || vm(C).turno !== turno; }, 6000)) no("il turno " + k + " non finisce");
    }
    if (!fatto.lungo || !fatto.guarda || !fatto.disegna) no("casi non provati: " + JSON.stringify(fatto));
    return N.join(" · ");
  } });

  COPIONE.aggiungi("sb11", { nome: "Scarabocchio: chi guarda vede chi disegna; chi ospita ricarica a metà turno e disegno, tempo e turno restano", fai: async function () {
    var X = await stanza(["Luca", "Giulia"]), C = X.C, N = [], fatti = {}, tutti = ["Paky", "Luca", "Giulia", "Dina"];
    if (!await W.aspetta(function () { return W.clicca(X.P, /Comincia/); }, 6000)) no("non trovo «Comincia» nella saletta");
    var off = await sceglieTutti(X);
    await W.apriTel("Dina", { hash: "gioco=scarabocchio&stanza=" + C + "&guarda=1", x: 555 });
    var visti = [];
    function cart(n) { var w = W.finestra(n); return w && w.document.querySelector(".sb-chi-dis:not(.via)"); }
    function rim() { return vm(C).rimMs; }
    for (var k = 1; k <= 3; k++) {
      if (!await W.aspetta(function () { return vm(C).fase === "disegno" && visti.indexOf(vm(C).disegnatore) < 0; }, 12000)) no("turno " + k + ": non si disegna (" + vm(C).fase + ")");
      var chi = nomeDiId(vm(C).disegnatore, X.nomi), parola = off[chi][0], turno = vm(C).turno, altri = X.nomi.filter(function (n) { return n !== chi; }); visti.push(vm(C).disegnatore);
      if (k > 1) {   // (al primo turno Dina sta ancora entrando)
        if (!await W.aspetta(function () { return cart("Dina"); }, 1200)) no("turno " + k + ": chi guarda non vede la scritta");
        var tx = detto(cart("Dina")); if (tx !== chi + "disegna") no("chi guarda legge «" + tx + "»");
        if (legge(W.finestra("Dina"), parola)) no("chi guarda può leggere la parola");
        N.push("Dina legge «" + chi + " disegna»");
      }
      var tipo = chi === "Paky" ? "host" : "ospite";
      if (!fatti[tipo]) {
        fatti[tipo] = 1;
        await W.dorme(2300);
        await gesto(W.finestra(chi), [[150, 200], [500, 200], [850, 200]]); await W.dorme(6000);
        await gesto(W.finestra(chi), [[150, 500], [500, 500], [850, 500]]); await W.dorme(300);   // (l'ultimo tratto, subito prima di ricaricare)
        var t0 = Date.now(), s0 = (W.statoStanza(C) || {})._s, sec = vm(C).secondi, scritta = [], iv = setInterval(function () { tutti.forEach(function (n) { try { if (cart(n) && scritta.indexOf(n) < 0) scritta.push(n); } catch (e) {} }); }, 40);
        var pr = W.ricarica("Paky");
        if (tipo === "ospite") { await W.dorme(150); await gesto(W.finestra(chi), [[150, 800], [500, 800], [850, 800]]); }   // (disegna mentre l'host non c'è)
        await pr;
        if (!await W.aspetta(function () { var s = W.statoStanza(C) || {}; return s._s && s._s !== s0 && s._r; }, 12000)) no("la partita non riprende (" + tipo + ")");
        if (vm(C).fase !== "disegno" || vm(C).turno !== turno) no("il turno è cambiato (" + turno + " → " + vm(C).turno + ", " + vm(C).fase + ")");
        var righe = tipo === "ospite" ? [200, 500, 800] : [200, 500];
        tutti.forEach(function () {});
        for (var n of tutti) if (!await W.aspetta(function () { var w = W.finestra(n); return w && w.document.querySelector(".sb-cv") && righe.every(function (y) { return scuro(w, 500, y); }); }, 9000)) no("dopo la ricarica (disegna " + chi + ") a " + n + " manca un tratto: " + righe.map(function (y) { return y + (scuro(W.finestra(n), 500, y) ? "sì" : "NO"); }).join(" "));
        await W.dorme(500); clearInterval(iv); if (scritta.length) no("la scritta è ricomparsa a " + scritta.join(", "));
        // il tempo: uguale per tutti, continua
        var att = sec - Math.round((Date.now() - t0) / 1000) - 6, tt = tutti.map(function (n) { return parseInt((T(W.finestra(n)).match(/⏱\s*(\d+)/) || [])[1], 10); });
        if (tt.some(function (x) { return !(Math.abs(x - tt[0]) <= 1); }) || tt[0] > att + 2 || tt[0] < att - 8) no("dopo la ricarica i tempi sono " + tt.join(", ") + " (attesi circa " + att + ")");
        await W.dorme(2200); var t2 = parseInt((T(W.finestra("Luca")).match(/⏱\s*(\d+)/) || [])[1], 10); if (!(t2 < tt[1])) no("il tempo è fermo a " + t2);
        // si disegna ancora
        await gesto(W.finestra(chi), [[150, 1050], [500, 1050], [850, 1050]]);
        for (var n2 of tutti) if (!await W.aspetta(function () { return scuro(W.finestra(n2), 500, 1050); }, 4000)) no("dopo la ripresa un tratto nuovo non arriva a " + n2);
        N.push("ricarica con disegno di " + (tipo === "host" ? "chi ospita" : "un amico") + ": " + righe.length + " tratti salvi, tempo " + tt.join("/") + " poi " + t2);
      }
      prova(X, altri[0], parola); await W.dorme(900); prova(X, altri[1], parola);
      if (!await W.aspetta(function () { return vm(C).fase !== "disegno" || vm(C).turno !== turno; }, 5000)) no("il turno " + k + " non finisce");
      if (fatti.host && fatti.ospite && k > 1) break;
    }
    return N.join(" · ");
  } });

  COPIONE.aggiungi("sb5", { nome: "Scarabocchio: «🔤 Ha scritto!» in 4 (2 su 3 chiudono il turno, 0 punti a chi disegna); in 2 niente tasto", fai: async function () {
    var N = [], X = await stanza(["Luca", "Giulia", "Marco"]), C = X.C, D = await alDisegno(X);
    var gli = X.nomi.filter(function (n) { return n !== D.chi; }), idD = idDi(D.chi);
    function puntiDi(id) { return ((vm(C).players || []).filter(function (p) { return p.id === id; })[0] || {}).punti || 0; }
    var prima = puntiDi(idD);
    prova(X, gli[0], D.parola);   // uno indovina: chi disegna prende la sua parte
    if (!await W.aspetta(function () { return puntiDi(idD) > prima; }, 4000)) no("chi disegna non prende punti quando uno indovina");
    if (vm(C).lettServe !== 2) no("in 4 per «Ha scritto» ne servono " + vm(C).lettServe + ", non 2");
    var w1 = W.finestra(gli[1]), b1 = await W.aspetta(function () { var b = w1.document.querySelector(".sb-lett"); return b && !b.hidden ? b : null; }, 3000);
    if (!b1) no(gli[1] + " non vede «🔤 Ha scritto!»");
    tocca(w1, b1);
    if (!await W.aspetta(function () { var b = W.finestra(gli[2]).document.querySelector(".sb-lett"); return b && /1\/2/.test(b.textContent); }, 3000)) no("dopo il primo tocco gli altri non leggono «1/2»");
    if (!/Segnalato/.test(b1.textContent)) no("chi l'ha toccato non legge «Segnalato»");
    if (vm(C).fase !== "disegno") no("con un solo «Ha scritto» il turno è già finito");
    N.push("1/2 ✓");
    var w2 = W.finestra(gli[2]); tocca(w2, w2.document.querySelector(".sb-lett"));
    if (!await W.aspetta(function () { return vm(C).fase === "punti"; }, 3000)) no("con 2 su 3 il turno non finisce");
    if (!(vm(C).ultimo || {}).lettere) no("la schermata dei punti non sa delle lettere");
    if (puntiDi(idD) !== prima) no("chi disegnava ha " + puntiDi(idD) + " punti invece di " + prima);
    if (!await W.aspetta(function () { return /0 punti/.test(T(W.finestra(gli[2]))); }, 2000)) no("la schermata dei punti non dice «0 punti»");
    N.push("turno chiuso, 0 punti ✓");
    return N.join(" · ");
  } });

  COPIONE.aggiungi("sb5b", { nome: "Scarabocchio: in 2 niente «🔤 Ha scritto!» (deciderebbe uno solo)", fai: async function () {
    var Y = await stanza(["Luca"]), E = await alDisegno(Y), altro = E.chi === "Paky" ? "Luca" : "Paky";
    await W.dorme(600);
    var bx = W.finestra(altro).document.querySelector(".sb-lett");
    if (bx && !bx.hidden) no("in 2 c'è «🔤 Ha scritto!»");
    return "in 2 niente tasto";
  } });

  COPIONE.aggiungi("sb6", { nome: "Scarabocchio: la festa di chi indovina per primo su tutti i telefoni", fai: async function () {
    var X = await stanza(["Luca", "Giulia"]), C = X.C, D = await alDisegno(X);
    var gli = X.nomi.filter(function (n) { return n !== D.chi; }), primo = gli[0], terzo = gli[1];
    prova(X, primo, "è un " + D.parola + "!");
    var f3 = await W.aspetta(function () { return W.finestra(terzo).document.querySelector(".sb-primo"); }, 3000);
    if (!f3) no(terzo + " non vede la festa del primo");
    else if (f3.textContent.indexOf(primo === "Paky" ? "Paky" : primo) < 0) no("la festa non dice il nome giusto: " + f3.textContent);
    if (!f3.querySelector("svg")) no("nella festa manca la faccina");
    var f1 = await W.aspetta(function () { return W.finestra(primo).document.querySelector(".sb-primo"); }, 3000);
    if (!f1 || !/Per primo! \+\d/.test(f1.textContent)) no(primo + " non legge «⚡ Per primo! +…»");
    if (W.finestra(primo).document.querySelector(".sb-evviva")) no(primo + " vede anche «Hai indovinato» sopra la festa");
    if (!W.finestra(D.chi).document.querySelector(".sb-primo")) no("chi disegna non vede la festa");
    // il secondo che indovina non ha la festa
    prova(X, terzo, D.parola);
    await W.dorme(800);
    var ev = W.finestra(terzo).document.querySelector(".sb-evviva");
    if (!ev && vm(C).fase === "disegno") no(terzo + " (secondo) non legge «Hai indovinato»");
    return "festa: «" + (f3 ? f3.textContent : "") + "» · " + (f1 ? f1.textContent : "");
  } });

  COPIONE.aggiungi("sb7", { nome: "Scarabocchio: in 6 chi disegna prende una volta e mezza la sua parte", fai: async function () {
    var X = await stanza(["Luca", "Giulia", "Marco", "Sara", "Ciro"]), C = X.C, D = await alDisegno(X);
    function puntiDi(id) { return ((vm(C).players || []).filter(function (p) { return p.id === id; })[0] || {}).punti || 0; }
    var chi = X.nomi.filter(function (n) { return n !== D.chi; })[1], idD = idDi(D.chi), idC = idDi(chi), pd0 = puntiDi(idD);
    prova(X, chi, D.parola);
    if (!await W.aspetta(function () { return puntiDi(idC) > 0; }, 4000)) no(chi + " non prende punti");
    await W.dorme(300);
    var pts = puntiDi(idC), pd = puntiDi(idD) - pd0, atteso = Math.max(1, Math.round(pts / 5 * 1.5));
    if (pd !== atteso) no("chi disegna prende " + pd + " invece di " + atteso + " (" + pts + " / 5 × 1,5)");
    return chi + " +" + pts + ", chi disegna +" + pd;
  } });


  function chiaro(w, x, y) {   // il punto (x, y) della lavagna è chiaro?
    var cv = w.document.querySelector(".sb-cv"), d = cv.getContext("2d").getImageData(Math.round(x / 1000 * cv.width), Math.round(y / 1200 * cv.height), 1, 1).data;
    return d[0] + d[1] + d[2] > 600;
  }
  COPIONE.aggiungi("sb9", { nome: "Scarabocchio: il bianco vero (linea, tondo e secchiello su sfondo nero), uguale per chi indovina, chi guarda e chi arriva tardi", fai: async function () {
    var N = [], X = await stanza(["Luca", "Giulia"]), D = await alDisegno(X), w = D.w, d = w.document;
    var altro = X.nomi.filter(function (n) { return n !== D.chi; })[0], wa = W.finestra(altro);
    var bi = d.querySelector(".sb-col[aria-label='Bianco']"), ne = d.querySelector(".sb-col[aria-label='Nero']");
    if (!bi) no("nella tavolozza non c'è il bianco");
    if (!bi.classList.contains("bianco")) no("il pallino del bianco non ha il filo grigio");
    var bc = w.getComputedStyle(bi).borderTopColor.match(/[0-9]+/g).map(Number);
    if (bc[0] > 200 && bc[1] > 200 && bc[2] > 200) no("il bordo del bianco è chiaro (" + bc.join(",") + "): sparisce");
    if (bi.previousElementSibling !== ne) no("il bianco non è accanto al nero");
    // sfondo nero col secchiello
    tocca(w, ne); tocca(w, d.querySelector(".sb-m-secchio"));
    await gesto(w, [[500, 1100]]);
    if (!await W.aspetta(function () { return scuro(wa, 100, 100) && scuro(wa, 900, 1100); }, 3000)) no("lo sfondo nero non arriva a " + altro);
    // in bianco: linea dritta grossa
    tocca(w, bi);
    if (!bi.classList.contains("on")) no("toccato il bianco non si accende");
    if (d.querySelector(".sb-gomma").classList.contains("on")) no("col bianco si accende anche la gomma");
    tocca(w, d.querySelector(".sb-spess.s3")); tocca(w, d.querySelector(".sb-m-linea"));
    await gesto(w, [[100, 800], [300, 900], [900, 800]]);
    if (!await W.aspetta(function () { return chiaro(wa, 500, 800); }, 3000)) no("la linea bianca non arriva a " + altro);
    if (!chiaro(w, 500, 800)) no("chi disegna non vede la sua linea bianca");
    // un tondo bianco e il secchiello bianco dentro
    tocca(w, d.querySelector(".sb-spess.s1")); tocca(w, d.querySelector(".sb-m-tondo"));
    await gesto(w, [[200, 150], [500, 300], [800, 450]]);
    if (!await W.aspetta(function () { return chiaro(wa, 500, 150) && scuro(wa, 500, 300); }, 3000)) no("il tondo bianco non arriva a " + altro);
    tocca(w, d.querySelector(".sb-m-secchio"));
    await gesto(w, [[500, 300]]);
    if (!await W.aspetta(function () { return chiaro(wa, 500, 300) && chiaro(wa, 400, 320); }, 3000)) no("il secchiello bianco non riempie il tondo per " + altro);
    if (!scuro(wa, 100, 1100)) no("il secchiello bianco è uscito dal tondo");
    if (!chiaro(w, 500, 300)) no("chi disegna non vede il tondo riempito di bianco");
    N.push("sfondo nero, linea, tondo e secchiello bianchi ✓");
    // chi guarda col link e chi arriva tardi
    await W.apriTel("Dina", { hash: "gioco=scarabocchio&stanza=" + X.C + "&guarda=1", x: 555 });
    await W.apriTel("Tom", { hash: "gioco=scarabocchio&stanza=" + X.C, x: 740 });
    for (var q of ["Dina", "Tom"]) {
      var wq = W.finestra(q);
      if (!await W.aspetta(function () { return wq.document.querySelector(".sb-cv") && chiaro(wq, 500, 800) && chiaro(wq, 500, 300) && scuro(wq, 100, 100) && scuro(wq, 500, 600); }, 8000)) no(q + " non vede il disegno bianco su nero uguale");
    }
    N.push("Dina (guarda) e Tom (tardi) uguali ✓");
    W.__sb9 = D.chi;
    return N.join(" · ");
  } });
  // ⚙️ Regole nella saletta: il tasto «Facili» o «Anche difficili», poi si chiude il foglio
  async function parole(X, quale) {
    var P = X.P, D = P.document;
    if (!await W.aspetta(function () { return W.clicca(P, /Regole/, ".sl-regole, button"); }, 5000)) no("non trovo ⚙️ Regole");
    var chip = await W.aspetta(function () { return [].filter.call(D.querySelectorAll(".modo-chip"), function (b) { return b.offsetParent && b.textContent.indexOf(quale) >= 0; })[0]; }, 4000);
    if (!chip) no("nelle regole non c'è «" + quale + "»");
    var accesa = [].filter.call(D.querySelectorAll(".modo-chip.attiva"), function (b) { return /Facili|Anche difficili/.test(b.textContent); }).map(function (b) { return b.textContent; }).join();
    chip.click(); await W.dorme(150);
    var chiudi = [].filter.call(D.querySelectorAll("button"), function (b) { return b.offsetParent && (/Fatto/.test(b.textContent) || b.getAttribute("aria-label") === "Chiudi"); })[0];
    if (!chiudi) no("il foglio delle regole non si chiude"); chiudi.click(); await W.dorme(300);
    return accesa;
  }
  // sb12: di partenza le parole difficili sono accese (una sola tra le 3 di ognuno, con 🔥 +50%); spente dalle regole, tre facili
  [["sb12", false], ["sb12b", true]].forEach(function (c) {
    COPIONE.aggiungi(c[0], { nome: c[1] ? "Scarabocchio: regola messa su «Facili»: tre parole facili a tutti" : "Scarabocchio: di partenza una parola su tre è difficile", fai: async function () {
      var X = await stanza(["Luca", "Giulia"]), accesa = "";
      if (vm(X.C).difficili !== true) no("di partenza le parole difficili sono spente");
      if (c[1]) { accesa = await parole(X, "Facili"); if (!/Anche difficili/.test(accesa)) no("nelle regole era acceso «" + accesa + "»");
        if (!await W.aspetta(function () { return vm(X.C).difficili === false; }, 4000)) no("la regola spenta non arriva alla partita"); }
      var facili = X.P.SG_SCARA_FACILI.split("|").map(function (v) { return v.split("/")[0].trim(); });
      if (!await W.aspetta(function () { return W.clicca(X.P, /Comincia/); }, 6000)) no("non trovo «Comincia» nella saletta");
      if (!await W.aspetta(function () { return vm(X.C).fase === "scelte" && X.nomi.every(function (n) { return W.finestra(n).document.querySelectorAll(".sb-scelte button").length === 3; }); }, 10000)) no("non si arriva alla scelta");
      var fuochi = X.nomi.map(function (n) { return [].filter.call(W.finestra(n).document.querySelectorAll(".sb-scelte button"), function (b) { return /50%/.test(b.textContent); }).length; });
      var off = await sceglieTutti(X), quante = X.nomi.map(function (n) { return off[n].filter(function (w) { return facili.indexOf(w) < 0; }).length; }), vuole = c[1] ? 0 : 1;
      if (quante.some(function (q) { return q !== vuole; })) no("parole difficili a testa: " + quante.join(", ") + " (dovevano essere " + vuole + ")");
      if (fuochi.some(function (q) { return q !== vuole; })) no("fiammette 🔥 +50% a testa: " + fuochi.join(", ") + " (dovevano essere " + vuole + ")");
      if (!await W.aspetta(function () { return vm(X.C).fase === "disegno"; }, 6000)) no("dopo la scelta non si disegna");
      return "difficili a testa: " + quante.join(", ") + " · " + X.nomi.map(function (n) { return off[n].join("/"); }).join(" · ");
    } });
  });
  COPIONE.aggiungi("sb8", { nome: "Scarabocchio: le parole uscite non tornano per 30 giorni", fai: async function () {
    var src = await (await fetch("/js/games/scarabocchio.js?" + Date.now())).text();
    var i = src.indexOf("var FACILI_TESTO"), j = src.indexOf("].join", i);
    var arr = new Function("return " + src.slice(src.indexOf("[", i), j + 1))();   // (le righe dell'elenco come le legge il gioco)
    var facili = arr.join("|").split("|").filter(Boolean).map(function (v) { return v.split("/")[0].trim(); });
    var libere = facili.slice(40, 48), mem = {}, ieri = Date.now() - 86400000, vecchia = Date.now() - 40 * 86400000;
    facili.forEach(function (w) { if (libere.indexOf(w) < 0) mem[w] = ieri; });
    mem[libere[0]] = vecchia;   // uscita 40 giorni fa: vale come nuova
    var X = await stanza(["Luca"], function (w) { try { w.localStorage.setItem("sg-scara-uscite", JSON.stringify(mem)); } catch (e) {} });
    var C = X.C;
    await parole(X, "Facili");   // (dal 23 dic 2026 di partenza una è difficile)
    if (!await W.aspetta(function () { return W.clicca(X.P, /Comincia/); }, 6000)) no("non trovo «Comincia»");
    var off = await sceglieTutti(X), offerte = off.Paky.concat(off.Luca);   // (in 2: 6 parole, tutte tra le 8 libere)
    var mm = JSON.parse(X.P.localStorage.getItem("sg-scara-uscite") || "{}");
    offerte.forEach(function (w) { if (libere.indexOf(w) < 0) no("è tornata «" + w + "», uscita ieri (memoria: " + Object.keys(mm).length + " parole, " + (mm[w] ? "c'è" : "non c'è") + "; facili lette " + facili.length + ")"); });
    if (!await W.aspetta(function () { return vm(C).fase === "disegno"; }, 5000)) no("dopo la scelta non si disegna");
    var m2 = JSON.parse(X.P.localStorage.getItem("sg-scara-uscite") || "{}");
    offerte.forEach(function (w) { if (!(Date.now() - (m2[w] || 0) < 60000)) no("«" + w + "» non è nella memoria delle uscite"); });
    if (offerte.indexOf(libere[0]) < 0 && m2[libere[0]] && Date.now() - m2[libere[0]] > 86400000 * 30) no("la parola di 40 giorni fa è ancora nella memoria");
    return "proposte: " + offerte.join(", ") + " (tutte tra le 8 non uscite)";
  } });
})();
