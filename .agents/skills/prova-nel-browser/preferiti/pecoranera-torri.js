// PROVE DELLE TORRI DI «🐑 TUTTI D'ACCORDO» (5 dic 2026, chat «🗼 Tutti d'Accordo: le torri»). Si carica DOPO preferiti/pecoranera.js:
//   prova.js --porta 8990 --carica preferiti/pecoranera.js,preferiti/pecoranera-torri.js --prova pt1,pt2,…
// pt1 in 10 tutti diversi: nella rivelazione mai una torre, tutti nella fila «Da soli»; sui gruppi la fila prende tutto lo
//     spazio; a 360x640 e 412x915 niente scorre, niente esce dallo schermo, nessun nome tagliato.
// pt2 in 10 con 5 coppie: una risposta nuova va prima nella fila, alla seconda uguale nasce la torre (mai una torre con un
//     gettone solo, le torri non spariscono mai); alla fine 5 torri da 2 e la fila vuota; la prima risposta svelata sta nello
//     stesso posto che in pt1 (il posto dipende solo da quello che è già uscito); sui gruppi le torri nello stesso ordine
//     della rivelazione, 👑 e «+2 a testa»; misure come pt1.
// pt3 in 4 unire e separare: Luca tocca la base della torre e un nome della fila (torre da 3, «unite da Luca», ✂️),
//     Giulia la separa con ✂️, Marco unisce due nomi della fila (nasce una torre); i punti.
// pt4 chi guarda (Dina col link) e chi arriva tardi (Sara): vedono le stesse torri, non possono toccare niente; mentre si
//     scrive i gettoni grandi con la ✓ solo su chi ha scritto, e le risposte non ci sono.
// pt5 sullo stesso telefono in 3: due uguali fanno una torre, l'altro sta nella fila; i punti.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T, PN = W.PN;
  function F(n) { return W.finestra(n); }
  function vis(e) { return e && e.offsetParent; }
  function stato(w) {
    var d = w.document;
    return { torri: [].map.call(d.querySelectorAll(".pn-torre"), function (t) { var b = t.querySelector(".pn-base .pn-gt"); return { n: t.querySelectorAll(".pn-tg").length, t: b ? b.textContent : "" }; }),
      soli: [].map.call(d.querySelectorAll(".pn-soli-l .pn-g.solo"), function (s) { return s.querySelector(".pn-gt").textContent; }) };
  }
  // la spia della rivelazione: ogni 40 ms quante torri, quanti gettoni, quanti nella fila
  function spia(w) {
    w.__ptLog = []; w.__ptErr = [];
    clearInterval(w.__ptIv);
    var prima = null;
    w.__ptIv = setInterval(function () {
      var sc = w.document.querySelector(".pn-scena"); if (!sc || sc.getAttribute("data-passo") !== "rivela") return;
      var s = stato(w), g = 0; s.torri.forEach(function (t) { g += t.n; if (t.n < 2) w.__ptErr.push("una torre con " + t.n + " gettone"); });
      var tot = g + s.soli.length;
      if (prima) {
        if (s.torri.length < prima.torri) w.__ptErr.push("una torre è sparita (" + prima.torri + " → " + s.torri.length + ")");
        if (tot < prima.tot) w.__ptErr.push("i gettoni svelati sono calati (" + prima.tot + " → " + tot + ")");
      }
      if (!prima || prima.tot !== tot || prima.torri !== s.torri.length) w.__ptLog.push(s.torri.map(function (t) { return t.t + "×" + t.n; }).join(",") + " | " + s.soli.join(","));
      // la prima risposta svelata: dove sta
      if (tot === 1 && !w.__ptPrimo) { var p = w.document.querySelector(".pn-soli-l .pn-g.solo"); if (p) { var r = p.getBoundingClientRect(); w.__ptPrimo = Math.round(r.left) + "," + Math.round(r.top) + "," + Math.round(r.width); } }
      prima = { torri: s.torri.length, tot: tot };
    }, 40);
  }
  function misura(nome, L, H) {
    var w = F(nome), f = W.document.getElementById("tel-" + nome);
    if (f) { f.style.width = L + "px"; f.style.height = H + "px"; }
    w.dispatchEvent(new w.Event("resize"));
  }
  function dentro(a, b, m) { return a.left >= b.left - m && a.right <= b.right + m && a.top >= b.top - m && a.bottom <= b.bottom + m; }
  // niente scorre, niente fuori dallo schermo, nessun nome tagliato o sopra un altro
  function difetti(w) {
    var d = w.document, out = [], sc = d.querySelector(".pn-scena");
    if (sc && sc.scrollHeight > sc.clientHeight + 2) out.push("scorre +" + (sc.scrollHeight - sc.clientHeight));
    var sch = { left: 0, top: 0, right: w.innerWidth, bottom: w.innerHeight };
    [].forEach.call(d.querySelectorAll(".pn-chip, .pn-domanda, .pn-torre, .pn-g, .pn-tg, .pn-vai, .pn-gi"), function (e) {
      if (!vis(e)) return;
      if (!dentro(e.getBoundingClientRect(), sch, 1)) out.push("fuori " + e.className.split(" ").slice(0, 2).join(".") + " «" + e.textContent.trim().slice(0, 16) + "»");
    });
    [].forEach.call(d.querySelectorAll(".pn-tgn"), function (n) { if (vis(n) && !dentro(n.getBoundingClientRect(), n.closest(".pn-torre").getBoundingClientRect(), 2)) out.push("nome fuori dalla torre «" + n.textContent + "»"); });
    [].forEach.call(d.querySelectorAll(".pn-gn, .pn-tgn, .pn-gin"), function (n) {
      if (!vis(n)) return;
      var cs = w.getComputedStyle(n);
      if (cs.textOverflow === "ellipsis" && n.scrollWidth > n.clientWidth + 1) out.push("nome tagliato «" + n.textContent + "»");
      var p = n.closest(".pn-g, .pn-tg, .pn-gi"); if (p && !dentro(n.getBoundingClientRect(), p.getBoundingClientRect(), 3) && !n.closest(".pn-tg")) out.push("nome esce dalla sua pastiglia «" + n.textContent + "»");
    });
    var tg = [].filter.call(d.querySelectorAll(".pn-tg"), vis).map(function (x) { return x.getBoundingClientRect(); });
    for (var i = 0; i < tg.length; i++) for (var j = i + 1; j < tg.length; j++) {
      var a = tg[i], b = tg[j], ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 2 && oy > 2) out.push("due gettoni uno sopra l'altro");
    }
    // niente sopra il tasto, la domanda o la scritta in alto
    var fermi = [].filter.call(d.querySelectorAll(".pn-vai, .pn-domanda, .pn-tit, .pn-aspetta"), vis).map(function (x) { return x.getBoundingClientRect(); });
    [].forEach.call(d.querySelectorAll(".pn-g, .pn-tg, .pn-gi"), function (e) {
      if (!vis(e)) return; var a = e.getBoundingClientRect();
      fermi.forEach(function (b) { if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2) out.push("«" + e.textContent.trim().slice(0, 14) + "» sopra il tasto o le scritte"); });
    });
    return out;
  }
  async function guarda(nome, dove, probl) {
    var LH = [[360, 640], [412, 915], [360, 780]];
    for (var i = 0; i < LH.length; i++) {
      misura(nome, LH[i][0], LH[i][1]); await W.dorme(450);
      difetti(F(nome)).forEach(function (x) { probl.push(dove + " " + LH[i].join("x") + " " + nome + ": " + x); });
    }
  }
  var DIECI = ["Giulia", "Luca", "Marco", "Sara", "Dina", "Bea", "Nino", "Ugo", "Teo"];

  COPIONE.aggiungi("pt1", { nome: "Tutti d'Accordo, le torri: in 10 tutti diversi, nessuna torre, la fila prende lo spazio, niente scorre", fai: async function () {
    var Z = await PN.stanza(DIECI), C = Z.C, P = Z.P, tutti = ["Paky"].concat(DIECI), probl = [];
    var LUNGHE = ["la cioccolata calda", "spremuta d'arancia", "acqua frizzante", "tè freddo alla pesca", "Coca-Cola Zero", "succo di mirtillo", "frullato di banana", "limonata fresca", "caffè shakerato", "birra ghiacciata"];
    if (!await W.aspetta(function () { return PN.campo(P); }, 6000)) no("Paky non ha il campo");
    await guarda("Paky", "scrivi", probl);
    if (P.document.querySelectorAll(".pn-gi").length !== 10) no("mentre si scrive i gettoni sono " + P.document.querySelectorAll(".pn-gi").length);
    spia(P); P.__ptPrimo = null;
    var r = {}; tutti.forEach(function (x, i) { r[x] = LUNGHE[i]; });
    await PN.domanda(C, r);
    clearInterval(P.__ptIv);
    if (P.__ptErr.length) no(P.__ptErr.slice(0, 3).join(" | "));
    if (P.__ptLog.some(function (l) { return /×/.test(l); })) no("nella rivelazione c'è stata una torre: " + P.__ptLog.join(" / "));
    if (P.__ptLog.length < 10) no("la rivelazione si è vista a pezzi (" + P.__ptLog.length + " momenti)");
    W.__ptPrimo1 = P.__ptPrimo;
    var s = stato(P);
    if (s.torri.length || s.soli.length !== 10) no("sui gruppi " + s.torri.length + " torri e " + s.soli.length + " nella fila");
    if (!P.document.querySelector(".pn-palco.senza-torri")) no("senza torri la fila non prende tutto lo spazio");
    if (!/Da soli · 0 punti/.test(T(P))) no("manca «Da soli · 0 punti»");
    await guarda("Paky", "gruppi", probl); await guarda("Luca", "gruppi", probl);
    if (probl.length) no(probl.slice(0, 6).join(" | "));
    await PN.avanti(C);
    var pt = PN.punti(C); if (Object.keys(pt).some(function (k) { return pt[k] !== 0; })) no("tutti diversi ma qualcuno ha punti: " + JSON.stringify(pt));
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "10 diversi: mai una torre, 10 nella fila, misure ok a 360x640, 412x915, 360x780";
  } });

  COPIONE.aggiungi("pt2", { nome: "Tutti d'Accordo, le torri: in 10 con 5 coppie, prima la fila poi la torre, 5 torri, misure", fai: async function () {
    var Z = await PN.stanza(DIECI), C = Z.C, P = Z.P, tutti = ["Paky"].concat(DIECI), probl = [];
    var COPPIE = ["la cioccolata calda", "spremuta d'arancia", "acqua frizzante", "tè freddo alla pesca", "Coca-Cola Zero"];
    if (!await W.aspetta(function () { return PN.campo(P); }, 6000)) no("Paky non ha il campo");
    spia(P); P.__ptPrimo = null;
    var r = {}; tutti.forEach(function (x, i) { r[x] = COPPIE[i % 5]; });
    await PN.domanda(C, r);
    clearInterval(P.__ptIv);
    if (P.__ptErr.length) no(P.__ptErr.slice(0, 3).join(" | "));
    var fin = P.__ptLog[P.__ptLog.length - 1] || "";
    if (!/^([^|]+×2,){4}[^|]+×2 \| $/.test(fin)) no("alla fine della rivelazione: «" + fin + "»");
    // ogni risposta è passata dalla fila prima della sua torre
    COPPIE.forEach(function (c) {
      var i1 = P.__ptLog.findIndex(function (l) { return (l.split(" | ")[1] || "").split(",").indexOf(c) >= 0; });
      var i2 = P.__ptLog.findIndex(function (l) { return l.split(" | ")[0].indexOf(c + "×2") >= 0; });
      if (i1 < 0 || i2 < 0 || i1 > i2) no("«" + c + "» non è passata dalla fila prima della torre (" + i1 + ", " + i2 + ")");
    });
    if (W.__ptPrimo1 && P.__ptPrimo !== W.__ptPrimo1) no("la prima risposta svelata sta in un altro posto che con tutti diversi (" + P.__ptPrimo + " / " + W.__ptPrimo1 + ")");
    var ordRiv = fin.split(" | ")[0].split(",").map(function (x) { return x.replace(/×2$/, ""); });
    var s = stato(P);
    if (s.torri.length !== 5 || s.soli.length) no("sui gruppi " + s.torri.length + " torri e " + s.soli.length + " nella fila");
    if (s.torri.map(function (t) { return t.t; }).join(",") !== ordRiv.join(",")) no("sui gruppi le torri cambiano ordine: " + s.torri.map(function (t) { return t.t; }).join(",") + " / " + ordRiv.join(","));
    if ((T(P).match(/\+2 a testa/g) || []).length !== 5) no("i «+2 a testa» non sono 5");
    if (P.document.querySelectorAll(".pn-torre.alta").length) no("le 5 torri sono alte uguali ma c'è la 👑");
    await guarda("Paky", "gruppi", probl); await guarda("Giulia", "gruppi", probl);
    if (probl.length) no(probl.slice(0, 6).join(" | "));
    // una torre più alta delle altre: la 👑 solo lì
    await PN.avanti(C);
    var r2 = {}; tutti.forEach(function (x, i) { r2[x] = i < 4 ? "pizza" : i < 6 ? "pasta" : "boh" + i; });
    await PN.domanda(C, r2);
    var s2 = stato(P);
    if (s2.torri.length !== 2 || s2.soli.length !== 4) no("seconda domanda: " + JSON.stringify(s2));
    var alte = [].map.call(P.document.querySelectorAll(".pn-torre.alta .pn-base .pn-gt"), function (x) { return x.textContent; });
    if (alte.join() !== "pizza") no("la 👑 sta su «" + alte.join() + "»");
    await guarda("Paky", "gruppi-2", probl);
    if (probl.length) no(probl.slice(0, 6).join(" | "));
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "5 coppie: ogni risposta prima nella fila, poi la torre; 5 torri nello stesso ordine; 👑 solo sulla più alta; misure ok";
  } });

  COPIONE.aggiungi("pt3", { nome: "Tutti d'Accordo, le torri: unire (base e fila) e separare con ✂️", fai: async function () {
    var Z = await PN.stanza(["Giulia", "Luca", "Marco"]), C = Z.C, G = F("Giulia"), L = F("Luca"), M = F("Marco");
    await PN.domanda(C, { Paky: "pizza", Giulia: "pizza", Luca: "margherita", Marco: "capricciosa" });
    if (!await W.aspetta(function () { var s = stato(L); return s.torri.length === 1 && s.soli.length === 2; }, 4000)) no("Luca non vede 1 torre e 2 nella fila: " + JSON.stringify(stato(L)));
    // Luca: la base della torre «pizza» e il nome «margherita» della fila
    var base = L.document.querySelector(".pn-torre .pn-base"); if (!base || !base.classList.contains("tocca")) no("la base della torre non si tocca");
    base.click(); PN.carta(L, "margherita").click();
    if (!await W.aspetta(function () { var s = stato(G); return s.torri.length === 1 && s.torri[0].n === 3 && s.soli.length === 1; }, 4000)) no("dopo l'unione Giulia vede " + JSON.stringify(stato(G)));
    if (!/unite da Luca/.test(T(G))) no("Giulia non legge «unite da Luca»");
    if (!/\+3/.test(T(G))) no("sulla torre unita non c'è «+3»");
    var sep = G.document.querySelector(".pn-torre .pn-sep"); if (!sep) no("la torre unita non ha ✂️");
    sep.click();
    if (!await W.aspetta(function () { var s = stato(M); return s.torri.length === 1 && s.torri[0].n === 2 && s.soli.length === 2; }, 4000)) no("dopo ✂️ Marco vede " + JSON.stringify(stato(M)));
    // Marco unisce i due nomi della fila: nasce una torre
    PN.carta(M, "capricciosa").click(); PN.carta(M, "margherita").click();
    if (!await W.aspetta(function () { var s = stato(G); return s.torri.length === 2 && !s.soli.length; }, 4000)) no("dopo l'unione di Marco Giulia vede " + JSON.stringify(stato(G)));
    await PN.avanti(C);
    var pt = PN.punti(C);
    if (pt.Paky !== 2 || pt.Giulia !== 2 || pt.Luca !== 2 || pt.Marco !== 2) no("punti: " + JSON.stringify(pt));
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "base + fila = torre da 3 (unite da Luca), ✂️ la separa, due nomi della fila fanno una torre; 2 punti a testa";
  } });

  COPIONE.aggiungi("pt4", { nome: "Tutti d'Accordo, le torri: chi guarda e chi arriva tardi; i gettoni mentre si scrive", fai: async function () {
    var Z = await PN.stanza(["Giulia", "Luca", "Marco"]), C = Z.C, P = Z.P;
    var S = await W.apriTel("Sara", { hash: "gioco=pecoranera&stanza=" + C, x: 555, prima: PN.prima() });
    var D = await W.apriTel("Dina", { hash: "gioco=pecoranera&stanza=" + C + "&guarda=1", x: 740, prima: PN.prima() });
    if (!await W.aspetta(function () { return (vm(C).prossimi || []).some(function (p) { return p.nome === "Sara"; }); }, 8000)) no("Sara non è tra chi entra alla prossima");
    await PN.scrivi(F("Giulia"), "zorbak");
    if (!await W.aspetta(function () { return F("Dina").document.querySelectorAll(".pn-gi.fatto").length === 1 && F("Sara").document.querySelectorAll(".pn-gi.fatto").length === 1; }, 5000)) no("i gettoni con la ✓ non sono 1 per Dina e Sara");
    if (F("Dina").document.querySelectorAll(".pn-gi").length !== 4) no("Dina vede " + F("Dina").document.querySelectorAll(".pn-gi").length + " gettoni (dovevano essere 4)");
    ["Dina", "Sara", "Luca"].forEach(function (n) { if (/zorbak/i.test(T(F(n)))) no(n + " legge la risposta di Giulia mentre si scrive"); });
    await PN.domanda(C, { Paky: "Zorbak", Luca: "qwerty", Marco: "plof" });
    var sp = JSON.stringify(stato(P));
    for (var k = 0; k < 2; k++) {
      var n = ["Dina", "Sara"][k], w = F(n);
      if (!await W.aspetta(function () { return JSON.stringify(stato(w)) === sp; }, 4000)) no(n + " vede " + JSON.stringify(stato(w)) + " e Paky " + sp);
      if (w.document.querySelector(".pn-g.tocca")) no(n + " può toccare le torri o la fila");
    }
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "Dina e Sara: gettoni con la ✓ senza risposte, poi le stesse torri di Paky (" + sp + ") senza tocchi";
  } });

  COPIONE.aggiungi("pt5", { nome: "Tutti d'Accordo, le torri sullo stesso telefono in 3", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, prima: PN.prima() });
    var tess = await W.aspetta(function () { return A.tessera(P, "Pecora Nera"); }, 6000);
    if (!tess) no("non trovo la tessera"); tess.click(); await W.dorme(500);
    var bm = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".modo-grande"), function (b) { return /Su questo telefono/.test(b.textContent); }); }, 5000);
    if (!bm) no("non c'è «Su questo telefono»"); bm.click();
    if (!await W.aspetta(function () { return P.document.querySelector(".sala-riga input"); }, 4000)) no("non si aggiungono gli amici");
    while (P.document.querySelectorAll(".sala-riga input").length < 3) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
    var nomi = ["Paky", "Giulia", "Luca"];
    [].forEach.call(P.document.querySelectorAll(".sala-riga input"), function (c, k) { c.value = nomi[k]; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    for (var k = 0; k < 6 && !PN.campo(P) && !/Passa/.test(T(P)); k++) {
      await W.dorme(300);
      var b = [].find.call(P.document.querySelectorAll(".schermata .piede button"), function (x) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(x.textContent) && !x.disabled; });
      if (b) b.click();
    }
    var scritti = 0;
    for (var giro = 0; giro < 120 && !P.document.querySelector(".pn-vai"); giro++) {
      await W.dorme(250);
      var pass = [].find.call(P.document.querySelectorAll("button"), function (x) { return /^Sono /.test(x.textContent.trim()) && x.offsetParent; });
      if (pass) { pass.click(); continue; }
      var c = PN.campo(P);
      if (c) {
        var nome = (((P.document.querySelector(".pn-stato") || {}).textContent || "").match(/Scrive (\w+)/) || [])[1] || "?";
        c.value = nome === "Luca" ? "boh" : "gregge"; c.dispatchEvent(new P.Event("input", { bubbles: true }));
        P.document.querySelector(".pn-invia").click(); scritti++;
      }
    }
    if (!P.document.querySelector(".pn-vai")) no("sullo stesso telefono non si arriva ai gruppi («" + T(P).slice(0, 160) + "»)");
    var s = stato(P);
    if (s.torri.length !== 1 || s.torri[0].n !== 2 || s.soli.join() !== "boh") no("sullo stesso telefono: " + JSON.stringify(s));
    if (!P.document.querySelector(".pn-g.solo.tocca")) no("sullo stesso telefono non si può unire");
    var probl = difetti(P); if (probl.length) no(probl.slice(0, 4).join(" | "));
    P.document.querySelector(".pn-vai").click(); await W.dorme(800);
    var err = (P.__err || []); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "stesso telefono: «gregge» torre da 2, «boh» nella fila (" + scritti + " risposte)";
  } });
})();
