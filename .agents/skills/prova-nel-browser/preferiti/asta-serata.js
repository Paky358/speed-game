// 🍕 MINI ASTA, LE COSE DELLA SERATA VERA (31 dic 2026 sera, il proprietario dopo aver giocato con gli amici). Si carica dopo preferiti/asta.js
// bs1 ✉️ l'apertura delle buste: i tempi (in 2, 4 e 8) più corti di un quarto-un terzo, l'ordine uguale a prima
// so1 e so4 👤 stesso telefono in 2 e in 3, tutta a buste: chi resta da solo sceglie tra i rimasti e paga 1, fino alla classifica
// so2, so3 e so5 👤 online in 2 e in 3 (so5: uno spegne il telefono, sceglie il Bot): sceglie chi ospita e chi è ospite, gli altri vedono; chi non sceglie; chi ricarica mentre sceglie; fino alla classifica
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function T(w) { return (w.document.body.innerText || "").replace(/\s+/g, " "); }
  function visibile(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && visibile(b); })[0] || null; }
  function dentro(w, sel) { var l = qa(w, sel), W0 = w.innerWidth, H0 = w.innerHeight; return l.filter(function (e) { var r = e.getBoundingClientRect(); return r.left < -1 || r.top < -1 || r.right > W0 + 1 || r.bottom > H0 + 1; }).length === 0; }
  async function motore(w, dove) {
    var src = await (await fetch((dove || "/js/games/asta.js") + "?" + Date.now())).text(), F = {}, ag = "function costruisciMazzoFanta(n) {";
    if (src.split(ag).length !== 2) no("gancio");
    new w.Function("SG", "FUORI", src.replace(ag, "FUORI.contaBuste = contaBuste; FUORI.apertura = apertura; FUORI.apriMs = apriMs; FUORI.pianoApri = pianoApri; " + ag))({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    return F;
  }
  function tempi(F, n, quante) {   // n giocatori, quanti offrono
    var B = { n: 7, carta: { nome: "X", squadra: "Inter", ruolo: "A" }, gara: [], offerte: {}, sp: 0 }, l = [];
    for (var i = 0; i < n; i++) { B.gara.push(i); B.offerte[i] = i < quante ? 3 + i : 0; l.push({ id: i, nome: "G" + i, q: B.offerte[i] }); }
    return F.apriMs(F.apertura(B, l, F.contaBuste(l, 0))) / 1000;
  }
  COPIONE.aggiungi("bs1", { nome: "✉️ i tempi dell'apertura delle buste in 2, 4 e 8", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), M = await motore(w), x = [], lento = false;
    [[2, 2], [2, 1], [2, 0], [4, 4], [4, 2], [8, 8], [8, 4]].forEach(function (c) { var a = tempi(M, c[0], c[1]); x.push("in " + c[0] + ", offrono in " + c[1] + ": " + a.toFixed(1) + " s"); if (a > 6.6) lento = true; });
    if (lento) no("troppo lenta: " + x.join(" · ")); return x.join(" · ");
  } });
  COPIONE.serataSolo = async function (P, nomi) {   // gioca tutta l'asta a buste: a ogni busta offre 1 solo il primo che scrive
    var x = [], fino = Date.now() + 240000, primo = null, visto = 0;
    while (Date.now() < fino && !q(P, ".st-rivela")) {
      if (/Vuoi scambiare|Chi vuole scambiare/.test(T(P))) { var ns = bott(P, "button", /giornata|Avanti|Nessuno|Basta|Salta|classifica|No/i); if (ns) ns.click(); }
      if (/Passa il telefono a/.test(T(P))) { W.clicca(P, /^Sono /); await W.dorme(80); continue; }
      if (q(P, ".as-bus-testa")) { var ok = primo === null ? bott(P, ".schermata .piede .btn", /Chiudo: 1 /) : bott(P, ".schermata .piede .btn", /Passo|Resto a/); if (ok) { primo = 1; ok.click(); } await W.dorme(80); continue; }
      if (q(P, ".st-apri")) primo = null;
      var so = q(P, ".st-solo");
      if (so && !so.__v) {
        so.__v = 1; primo = null; await W.dorme(350); var bt = qa(P, ".st-solo button"), nm = testo(q(P, ".st-solo p")).replace(/^Serve solo a te.*/, "");
        if (bt.length < 2) no("la scelta ha solo " + bt.length + " calciatori"); if (!dentro(P, ".st-solo, .st-solo button")) no("la scelta esce dallo schermo");
        if (q(P, ".as-bus-testa") || q(P, ".st-apri")) no("con la scelta c'è ancora la busta");
        var k = bt[bt.length - 1].getAttribute("data-k"); bt[bt.length - 1].click(); visto++;
        if (!await W.aspetta(function () { return !q(P, ".st-solo") && /AGGIUDICATO/.test(T(P)); }, 4000)) no("dopo la scelta di " + k + " niente AGGIUDICATO («" + T(P).slice(0, 160) + "»)");
        x.push(bt.length + " → " + k + nm); continue;
      }
      await W.dorme(120);
    }
    if (!q(P, ".st-rivela")) no("non arriva alla classifica («" + T(P).slice(0, 200) + "»)");
    return x;
  };
  function testo(e) { return e ? (e.textContent || "").trim() : ""; }
  [["so1", 2], ["so4", 3]].forEach(function (c) {
    COPIONE.aggiungi(c[0], { nome: "👤 stesso telefono in " + c[1] + ", a buste: chi resta da solo sceglie tra i rimasti e paga 1", fai: async function () {
      COPIONE.soloAMano = true; var P;
      try { P = await COPIONE.astaLocale({ formato: "fanta", compra: "buste", giornata: false, scambi: false }, ["Paky", "Giulia", "Luca"].slice(0, c[1])); } finally { COPIONE.soloAMano = false; }
      W.clicca(P, /Comincia l'asta/); var x = await COPIONE.serataSolo(P, c[1]); if (x.length < 3) no("solo " + x.length + " scelte: " + x.join(", "));
      return "in " + c[1] + ": " + x.length + " scelte (" + x.join(", ") + "), fino alla classifica";
    } });
  });
  async function online(NOMI, compra, giornata) {
    var imp = { formato: "fanta", compra: compra, giornata: !!giornata, scambi: false }, P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = imp; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    for (var i = 1; i < NOMI.length; i++) await W.apriTel(NOMI[i], { hash: "gioco=astafanta&stanza=" + C, x: 185 * i });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === NOMI.length; }, 15000)) no("non entrano in " + NOMI.length);
    W.clicca(P, /Comincia/); return C;
  }
  async function giraOnline(NOMI, compra, via) {   // via: chi spegne il telefono appena comincia (sceglie il Bot al suo posto)
    var C = await online(NOMI, compra), win = function (n) { return W.finestra(n); }, x = [], fatto = {}, nB = -1, nA = -1, giro = 0, fino = Date.now() + 280000, piano = NOMI.length === 2 ? ["tocca", "scade", "tocca"] : ["tocca", "ricarica", "tocca"];
    var vivi = NOMI.filter(function (n) { return n !== via; });
    if (via) { if (!await W.aspetta(function () { return /busta|asta|scelgo/.test(vm(C).fase); }, 15000)) no("non comincia"); await W.dorme(500); W.spegni(via); }
    function nome(id) { var g = (vm(C).giocatori || []).filter(function (y) { return y.id === id; })[0]; return g ? g.nome : null; }
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C);
      if (v.fase === "scelgo" && v.scelgo && !fatto[v.scelgo.n]) {
        var S = v.scelgo, chi = nome(S.id), w = win(chi), cr = v.giocatori.filter(function (g) { return g.id === S.id; })[0].crediti, t0 = Date.now(); fatto[S.n] = 1;
        if (S.carte.length < 2) no("una scelta con " + S.carte.length + " calciatore");
        if (v.giocatori.filter(function (g) { return g.conta[S.ruolo] < (S.ruolo === "C" ? 2 : 1); }).length !== 1) no("sceglie ma non è l'unico a cui serve");
        if (!await W.aspetta(function () { return vivi.every(function (n) { return q(win(n), ".st-solo"); }); }, 3000) && chi !== via) no("non tutti vedono la scelta di " + chi);
        if (W.__foto) await W.dorme(2000);
        if (chi !== via) vivi.forEach(function (n) { var b = qa(win(n), ".st-solo button"), at = b.filter(function (y) { return !y.disabled; }).length; if (b.length !== S.carte.length) no(n + " vede " + b.length + " calciatori"); if (at !== (n === chi ? b.length : 0)) no(n + ": tasti accesi " + at); if (!dentro(win(n), ".st-solo")) no(n + ": la scelta esce dallo schermo"); });
        var modo = chi === via ? "bot" : piano[Math.min(giro++, 2)];
        if (modo === "ricarica") { await W.ricarica(chi); await W.aspetta(function () { return win(chi) && q(win(chi), ".st-solo button:not([disabled])"); }, 15000); w = win(chi); S = vm(C).scelgo || S; fatto[S.n] = 1; }
        var bt = qa(w, ".st-solo button"), i = bt.length - 1, k = null;
        if (modo !== "scade" && modo !== "bot") { if (!bt.length) no(chi + " dopo " + modo + " non ha più la scelta"); k = bt[i].getAttribute("data-k"); bt[i].click(); }
        if (!await W.aspetta(function () { return vm(C).fase === "esito"; }, 14000)) no("dopo la scelta niente esito (" + vm(C).fase + ")");
        var e = vm(C).esito, g2 = vm(C).giocatori.filter(function (g) { return g.id === e.chiId; })[0], kk = e.carta.nome + " (" + e.carta.squadra + ")";
        if (e.prezzo !== 1 || nome(e.chiId) !== chi || g2.crediti !== cr - 1) no("non paga 1: " + JSON.stringify(e) + " crediti " + cr + " → " + g2.crediti);
        if (k && k !== kk) no("aveva toccato " + k + " ma prende " + kk);
        x.push(chi + " (" + modo + ") tra " + S.carte.length + ": " + kk + " in " + ((Date.now() - t0) / 1000).toFixed(1) + " s"); continue;
      }
      if (v.fase === "busta" && v.busta && v.busta.n !== nB) {
        nB = v.busta.n; if (v.busta.gara.length < 2) no("una busta per uno solo");
        var primo = nB % v.busta.gara.length;
        for (var j = 0; j < v.busta.gara.length; j++) { var n = nome(v.busta.gara[j]); if (n === via) continue; var ww = win(n), re = j === primo || via ? /Chiudo: / : /Passo|Resto a/, b = await W.aspetta(function () { return bott(ww, ".st-bf-tasti .btn", re); }, 5000); if (b && via) { var p3 = bott(ww, ".st-bst button", /^\+3$/); if (p3) p3.click(); } if (b) b.click(); }   // (via: gli altri offrono 4, così al Bot restano gli avanzi)
        continue;
      }
      if (v.fase === "asta" && v.asta && v.asta.nCarta !== nA) {   // (asta normale) offre uno a turno
        nA = v.asta.nCarta; var pu = v.giocatori.filter(function (g) { return g.conta[v.asta.ruolo] < (v.asta.ruolo === "C" ? 2 : 1); }); if (pu.length < 2) no("un'asta per uno solo");
        var np = pu[nA % pu.length].nome; await W.aspetta(function () { return bott(win(np), "button", /1 💰/); }, 3000); var bo = bott(win(np), ".st-piede button", /\+1|1 💰/) || bott(win(np), "button", /1 💰/); if (bo) bo.click();
      }
      await W.dorme(120);
    }
    if (vm(C).fase !== "fine") no("non arriva alla fine (" + vm(C).fase + ")");
    vm(C).giocatori.forEach(function (g) { if (g.kit.length !== 5 || g.crediti < 0) no(g.nome + ": rosa di " + g.kit.length + ", crediti " + g.crediti); });
    if (via && !x.some(function (y) { return /\(bot\)/.test(y); })) no("il Bot non è mai rimasto da solo: " + x.join(", "));
    if (x.length < (via ? 1 : 3)) no("solo " + x.length + " scelte"); var er = W.erroriTel ? W.erroriTel() : []; if (er.length) no("errori: " + er.slice(0, 3).join(" | "));
    return "in " + NOMI.length + " (" + compra + "): " + x.join(", ") + "; rose piene, crediti mai sotto zero";
  }
  COPIONE.aggiungi("so2", { nome: "👤 online in 2, asta normale: chi resta da solo sceglie (tocca, non sceglie in tempo) e paga 1", fai: function () { return giraOnline(["Paky", "Giulia"], "normale"); } });
  COPIONE.aggiungi("so5", { nome: "👤 online in 3 a buste, uno spegne il telefono: quando resta da solo sceglie il Bot al suo posto", fai: async function () { var x = await giraOnline(["Paky", "Giulia", "Luca"], "buste", "Luca"); return x; } });
  COPIONE.aggiungi("so3", { nome: "👤 online in 3 a buste: chi resta da solo sceglie, anche se ricarica a metà", fai: function () { return giraOnline(["Paky", "Giulia", "Luca"], "buste"); } });
})();
