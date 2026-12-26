// =========================================================================================================================
// 📱 L'Asta coi temi ancora SPENTI (🏎️ La Scuderia, 🏝️ I Naufraghi) ONLINE, ognuno dal suo telefono finto, telefoni a misure diverse e nomi lunghi
// (24 dic 2026, dal Cervello). I file del tema li carica la prova su ogni telefono. Dopo preferiti/asta.js.
// to2 / to4 / to8: in 2, 4 e 8. W.__toTema = "naufraghi" (di partenza) o "scuderia"; con foto.js {"tema":"scuderia"}: W.scatta fa le foto.
// Guarda: tutti sullo stesso passo, niente scorrimento, niente fuori dallo schermo, scritte tagliate (…), due oggetti simili nello stesso round, il
// racconto che non dice niente prima del suo momento, la ricarica di un ospite a metà, la classifica uguale per tutti.
// =========================================================================================================================
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) { var f = document.getElementById("tel-" + nome); if (!f) return; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); };
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vis(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && vis(b); })[0] || null; }
  var NOMI8 = ["Paky", "Massimiliano", "Giulia", "MariaVittoria", "Luca", "Alessandrina", "Sery", "Francescopaolo"];
  var MIS = [[360, 640], [412, 915], [390, 844], [360, 740], [375, 667], [430, 932], [393, 852], [320, 568]];
  var TEMI = { casastregata: { vince: /🌅 Vince la scommessa/, fuori: /🏡 Scommessa persa|🥈/ }, drago: { vince: /💰 Ha battuto il drago/, fuori: /🏘️ Al villaggio|🥈/ }, villa: { vince: /💼 Esce col segreto/, fuori: /🚪 Al cancello|🥈/ }, farwest: { vince: /⛏️ Miniera conquistata/, fuori: /🛁 Rinuncia all'oro|🥈/ }, dinosauri: { vince: /🚪 Fuori dal parco/, fuori: /🌳 Aspetta i soccorsi|🥈/ }, marte: { vince: /🌍 Torna sulla Terra/, fuori: /☕ Prossima missione|🥈/ }, gladiatori: { vince: /👑 Campione dell.arena/, fuori: /🧹 Alle stalle|🥈/ }, pirati: { vince: /💰 Trova il tesoro/, fuori: /🏝️ Fuori dalla caccia|🥈/ }, superpoteri: { vince: /🦸 Salva la città/, fuori: /💀 Fuori|🥈/ }, naufraghi: { vince: /🚢 Torna a casa/, fuori: /🌴 Resta|🥈/ }, scuderia: { vince: /🏆 Vince la gara/, fuori: /🏳️ Ritiro|🥈/ } };
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function nomeDiId(C, id) { var g = (vm(C).giocatori || []).filter(function (y) { return y.id === id; })[0]; return g ? g.nome : null; }
  function passo(w) { var c = q(w, ".zb-corpo"); return c ? c.textContent.replace(/\s+/g, " ").trim() : ""; }
  async function carica(w, tema) {
    if (!(W.__pfOpz || {}).quarto) return;   // 📦 (25 dic 2026: ogni tema arriva da solo quando si gioca, anche agli ospiti: qui si prova proprio quello)
    var fs = ["data/asta-" + tema + ".js", "data/asta-" + tema + "-frasi.js"]; if (W.__pfOpz.quarto) fs.push("data/asta-" + W.__pfOpz.quarto + ".js");   // (💔 il quarto round alternativo)
    for (var i = 0; i < fs.length; i++) await new Promise(function (si) { var e = w.document.createElement("script"); e.src = "/" + fs[i] + "?" + Date.now(); e.onload = e.onerror = si; w.document.head.appendChild(e); });
    if (!w["SG_ASTA_" + tema.toUpperCase()]) no("il tema " + tema + " non si carica");
  }
  // le scritte tagliate e le cose fuori dallo schermo
  function guai(w) {
    var L = w.innerWidth, H = w.innerHeight, g = [];
    qa(w, ".schermata *").forEach(function (e) {
      if (!vis(e) || !(e.textContent || "").trim()) return; var cs = w.getComputedStyle(e), r = e.getBoundingClientRect(); if (cs.visibility === "hidden" || +cs.opacity === 0 || r.width < 3) return;
      var foglia = [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); }), t = e.textContent.replace(/\s+/g, " ").trim().slice(0, 40);
      if (foglia && cs.overflowX !== "visible" && e.scrollWidth > e.clientWidth + 1) g.push("tagliata in larghezza «" + t + "» (" + (e.className || e.tagName) + ")");
      if (foglia && cs.overflowY === "hidden" && e.scrollHeight > e.clientHeight + 3) g.push("tagliata in altezza «" + t + "» (" + (e.className || e.tagName) + ")");
      if (foglia && (r.left < -2 || r.right > L + 2) && cs.position !== "fixed") g.push("fuori di lato «" + t + "»");
    });
    var d = w.document.scrollingElement; if (d.scrollHeight > H + 3) g.push("la pagina scorre (" + d.scrollHeight + " su " + H + ")");
    return g;
  }
  async function partita(N) {
    var opz = W.__pfOpz || {}, tema = opz.tema || W.__toTema || "naufraghi", NOMI = NOMI8.slice(0, N), nf = 0, x = [], G = {}, tavoli = [], xx = 0, seme = opz.seme || 4300 + N;
    async function foto(cosa, chi) { for (var n of chi || NOMI) await W.scatta(n, (opz.pre || tema) + N + "-" + String(++nf).padStart(3, "0") + "-" + cosa + "-" + n); }
    function segna(dove) { NOMI.forEach(function (n) { var w = W.finestra(n); guai(w).forEach(function (s) { var k = s + " @" + w.innerWidth; if (!G[k]) { G[k] = dove + " " + n; } }); }); }
    function mis(n) { var i = NOMI.indexOf(n), L = 0; for (var k = 0; k < i; k++) L += MIS[k][0] + 12; W.misuraTel(n, MIS[i][0], MIS[i][1], L); }
    var IMP = { formato: "temi", tema: tema, crediti: 15, round: "normali", maledetta: false };
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = IMP; w.__astaZombieSeme = seme; w.__astaTemiInProva = [tema]; w.__astaQuarto = opz.quarto || null; } }); await carica(P, tema);
    var C = await W.apriStanza(P, "L'Asta"); mis("Paky");
    for (var i = 1; i < N; i++) { var w = await W.apriTel(NOMI[i], { hash: "gioco=asta&stanza=" + C, x: 185 * i, prima: function (w) { w.__astaTuttiTemi = true; } }); await carica(w, tema); mis(NOMI[i]); }
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === N; }, 20000)) no("non sono entrati in " + N + " (" + (vm(C).giocatori || []).length + ")");
    await W.dorme(900); await foto("saletta", NOMI.slice(0, 2));
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    if (vm(C).temaId !== (opz.quarto || tema)) no("si gioca «" + vm(C).temaId + "» invece di " + tema);
    var fino = Date.now() + 600000, visto = {}, lotti = 0, tk = 0;
    while (Date.now() < fino && !/^(racconto|voto|fine)$/.test(vm(C).fase)) {
      var v = vm(C), k = v.fase + "|" + (v.asta ? v.asta.n : v.nScelta || v.round || "");
      if (v.tavolo && v.tavolo.length && !visto["t" + (v.round || v.roundIdx || "") + v.tavolo.map(function (c) { return c.nome; }).join()]) { visto["t" + (v.round || v.roundIdx || "") + v.tavolo.map(function (c) { return c.nome; }).join()] = 1; tavoli.push(v.tavolo.map(function (c) { return c.nome; })); }
      if (v.tavolo && v.tavolo.some(function (c) { return /^[ABC]$/.test(c.tier || ""); }) && !visto.tier) { visto.tier = 1; x.push("(nella foto ci sono le fasce del tavolo: come negli altri temi)"); }
      if (v.fase === "scelta") {
        var chi = nomeDiId(C, v.sceglieId);
        if (!visto[k]) { visto[k] = 1; await W.dorme(700); segna("scelta"); await foto("scelta", lotti < 3 || lotti % 4 === 0 ? NOMI : ["Paky"]); }
        if (chi === "Paky") { var cc = qa(P, ".as-carta:not([disabled])")[0]; if (cc) cc.click(); } else if (chi) W.reteDi(chi).invia({ t: "scegli", idx: 0, n: v.nScelta, nome: v.tavolo[0].nome });
        await W.dorme(400); continue;
      }
      if (v.fase === "asta" && v.asta) {
        var nA = v.asta.n; lotti++; await W.dorme(500);
        if (lotti % 3 === 1 && v.asta.leaderId !== idDi(NOMI[1])) { W.reteDi(NOMI[1]).invia({ t: "rilancia", n: nA, prezzo: v.asta.offerta + 1, vista: v.asta.offerta, vl: String(v.asta.leaderId || ""), tk: ++tk }); await W.dorme(700); }
        segna("asta"); await foto("asta", lotti <= 2 || lotti % 5 === 0 ? NOMI : [NOMI[lotti % N]]);
        v = vm(C); if (!v.asta || v.asta.n !== nA) continue; var capo = v.asta.leaderId;
        NOMI.forEach(function (n) { if (idDi(n) === capo) return; if (n === "Paky") { var bp = bott(P, ".sa-piede .btn", /^Passo$/); if (bp) bp.click(); } else W.reteDi(n).invia({ t: "passa", n: nA }); });
        await W.dorme(900); segna("aggiudicato"); if (lotti <= 2) await foto("aggiudicato", NOMI.slice(0, 3));
        await W.aspetta(function () { return !vm(C).asta || vm(C).asta.n !== nA; }, 14000); continue;
      }
      if (!visto[k]) { visto[k] = 1; await W.dorme(300); await foto("f-" + v.fase, NOMI.slice(0, 2)); }
      W.clicca(P, /Vedi le carte|Avanti/); await W.dorme(400);
    }
    if (vm(C).fase !== "racconto") no("non si arriva al racconto (fase " + vm(C).fase + ")");
    // due oggetti simili nello stesso round
    var FAM = {}; P.SG_ASTA_TEMI.filter(function (t) { return t.id === tema; })[0].round.forEach(function (r) { ["A", "B", "C"].forEach(function (f) { r[f].forEach(function (c) { FAM[c.nome] = c.f; }); }); });
    tavoli.forEach(function (t) { var f = {}; t.forEach(function (n) { if (FAM[n] && f[FAM[n]]) x.push("⚠️ simili insieme: " + f[FAM[n]] + " / " + n); f[FAM[n]] = n; }); });
    // il racconto
    var R = vm(C).racconto.r, mom = R.momenti.length; if (R.mondo !== (opz.quarto || tema)) no("il racconto è di " + R.mondo);
    for (var nn of NOMI) { var ww = W.finestra(nn); if (!await W.aspetta(function () { return passo(ww); }, 6000)) no(nn + " non vede il racconto («" + T(ww).slice(0, 90) + "»)"); }
    var passi = 0, ricaricato = false, diversi = 0; fino = Date.now() + 400000;
    while (Date.now() < fino && vm(C).fase === "racconto") {
      var pp = vm(C).racconto.p; await W.dorme(750); passi++;
      if (!await W.aspetta(function () { var a = passo(P); return NOMI.every(function (n) { return passo(W.finestra(n)) === a; }); }, 3000)) { diversi++; x.push("⚠️ passo " + pp + ": telefoni diversi"); }
      // niente anticipazioni: chi esce più avanti non è ancora segnato
      R.momenti.slice(pp + 1).forEach(function (m) { if (m.fatto && NOMI.some(function (n) { return passo(W.finestra(n)).indexOf(m.fatto.slice(0, 60)) >= 0; }) && !R.momenti.slice(0, pp + 1).some(function (y) { return y.fatto === m.fatto; })) x.push("⚠️ passo " + pp + ": si legge già «" + m.fatto.slice(0, 40) + "»"); });
      segna("racconto " + pp); var mm = R.momenti[pp] || {};
      await foto("rac" + String(pp).padStart(2, "0") + "-" + (mm.k || "x") + (mm.es ? "-" + mm.es : ""), pp < 2 || mm.k === "fine" || mm.k === "duel" ? NOMI : [NOMI[pp % N], NOMI[N - 1]]);
      if (!ricaricato && pp >= Math.floor(mom / 2)) { ricaricato = true; var testi = []; if (opz.quarto) for (var fq of ["asta-" + tema, "asta-" + tema + "-frasi", "asta-" + opz.quarto]) testi.push(await (await fetch("/data/" + fq + ".js")).text());   // (i file del tema spento pronti PRIMA dell'app, come nel gioco vero: arrivando dopo, il racconto si disegnava senza il suo mondo)
        await W.ricarica(NOMI[1], { prima: function (w) { w.__astaTuttiTemi = true; testi.forEach(function (tx) { w.eval(tx); }); } }); var wr = W.finestra(NOMI[1]); await carica(wr, tema); mis(NOMI[1]);
        if (!await W.aspetta(function () { return passo(wr) && passo(wr) === passo(P); }, 12000)) x.push("⚠️ " + NOMI[1] + " ricarica e non torna al passo («" + T(wr).slice(0, 80) + "»)"); else x.push("la ricarica torna al passo " + pp); await foto("ricarica", [NOMI[1]]); }
      var av = qa(P, ".zb-nav")[1]; if (av) av.click(); await W.dorme(150);
    }
    if (vm(C).fase !== "fine") no("il racconto non arriva alla classifica (fase " + vm(C).fase + ")");
    await W.dorme(1200); segna("fine"); await foto("fine");
    var cl = vm(C).classifica || [];
    if (cl.length !== N || !cl.some(function (r) { return r.pos === 1 && TEMI[tema].vince.test(r.punti); }) || !cl.slice(1).every(function (r) { return TEMI[tema].fuori.test(r.punti); })) no("classifica strana: " + JSON.stringify(cl));
    var kg = Object.keys(G); W.__pfLog = { guai: G, tavoli: tavoli }; console.log("[pf] guai " + JSON.stringify(G)); console.log("[pf] tavoli " + JSON.stringify(tavoli));
    var err = W.erroriTel ? W.erroriTel() : []; if (err.length) x.push("ERRORI: " + err.slice(0, 3).join(" / "));
    var brutti = x.filter(function (s) { return /⚠️|ERRORI/.test(s); }); if (brutti.length) no(brutti.slice(0, 6).join(" · ") + " · guai " + kg.length);
    return tema + " in " + N + ": " + lotti + " lotti, " + mom + " momenti, " + passi + " passi uguali per tutti; " + x.join(" · ") + "; scritte da guardare " + kg.length + (kg.length ? ": " + kg.slice(0, 8).join(" | ") : "") + "; " + cl.map(function (r) { return r.pos + "° " + r.nome + " " + r.punti; }).join(" | ");
  }
  [2, 3, 4, 8].forEach(function (n) { COPIONE.aggiungi("to" + n, { nome: "📱 L'Asta coi temi spenti online in " + n + ", telefoni e nomi di tutte le misure", fai: function () { return partita(n); } }); });
})();
