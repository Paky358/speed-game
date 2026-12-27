// 🌙 LA NOTTURNA DELLA MINI ASTA (27 dic 2026, prova in foto per il proprietario): lo STESSO momento della stessa azione, prima e dopo, affiancati.
// nt1: telefono (412x800, prospettiva) e computer largo (1440x810). Momenti: campo largo a metà campo, tiro con un comprato col pallone, gol,
// e lo stesso tiro con la pioggia e con la neve. Le foto in W.__trFoto ([nome, png]). opz.prato = l'indirizzo di un'altra immagine del prato.
// nt2: quanto costa un fotogramma (stesse scene, notte spenta e accesa), in ms, mediana di opz.n disegni.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  async function prepara() {
    var w = await W.apriTel("Paky", { x: 0 }), d = w.document; w.SGCuore.precarica("astafanta");
    if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("dati");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), F = {}, ag = "  function costruisciMazzoFanta(n) {";
    src = src.replace(ag, "FUORI.cl = classificaFanta; FUORI.lista = listaMomenti; FUORI.momento = momentoSerieA; FUORI.campo = campoAzioni; FUORI.taglio = taglioGiornata; FUORI.segna = segnaStacchi; FUORI.rec = caricaRec; FUORI.alto = caricaAlto; FUORI.ALTO = ALTO; FUORI.lungo = lungo;\n" + ag);
    new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    F.rec(); F.alto(); await W.aspetta(function () { return F.ALTO.stato === 2; }, 15000);
    return { w: w, d: d, F: F };
  }
  function rose(w, n, seme) { var L = w.SG_FANTA_CALCIATORI, pool = {}, x = seme, rnd = function () { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; "PDCA".split("").forEach(function (r) { pool[r] = []; ["A", "B", "C"].forEach(function (t) { ((L[r] || {})[t] || []).forEach(function (k) { var m = /^(.*) \((.*)\)$/.exec(k); if (m) pool[r].push({ nome: m[1], squadra: m[2], ruolo: r, prezzo: 1 }); }); }); }); var us = {}, out = []; for (var i = 0; i < n; i++) { var kit = []; ["P", "D", "D", "C", "C", "C", "A", "A"].forEach(function (r) { var c, g = 0; do { c = pool[r][Math.floor(rnd() * pool[r].length)]; g++; } while (us[c.nome + c.squadra] && g < 500); us[c.nome + c.squadra] = 1; kit.push(c); }); out.push({ id: "g" + i, nome: ["Paky", "Giulia", "Luca", "Sara"][i], crediti: 0, kit: kit }); } return out; }
  async function scene(w, F) {   // tutte le scene di qualche giornata vera (seme fisso)
    var mr = w.Math.random, xr = 4242, out = []; w.Math.random = function () { xr = (xr * 1103515245 + 12345) % 2147483648; return xr / 2147483648; };
    var COL = ["#e0225a", "#4dabf7", "#3ee0a8", "#ffb020"];
    try { for (var g = 0; g < 8; g++) { var gl = rose(w, 4, 300 + g * 41), SA = {}, righe = F.cl(gl, SA, 1, null), lista = F.lista(SA, righe, function (r) { return r.gio; }, false), facce = {}, colP = {}; F.taglio(lista); F.segna(lista, 2); righe.forEach(function (r, i) { facce[r.id] = null; colP[r.id] = COL[i % 4]; });
      lista.forEach(function (x) { if (!x || !x.e) return; var R = { righe: righe, fuori: {}, facce: facce, colP: colP, gk: null, opz: {}, az: null, gioVel: 1, gufi: {}, soloScene: function (sc) { out.push(sc); } }; try { F.momento(R, x, 0, null); } catch (e) { } }); } } finally { w.Math.random = mr; }
    return out;
  }
  function chiCol(F, sc, p) {   // il comprato più vicino al pallone al tempo p (metri)
    var b = F.lungo(sc.palla, p, true); if (!b) return null; var best = null;
    sc.attori.forEach(function (a) { if (!(a.chi && a.chi.nome) || !a.pts) return; var q = F.lungo(a.pts, p), dd = Math.hypot((q[1] - b[1]) * 68, (q[2] - b[2]) * 105); if (!best || dd < best.d) best = { a: a, d: dd }; });
    return best && b[3] < 1 ? best : null;
  }
  function trova(F, L) {   // mezzo: un comprato col pallone vicino a metà campo; tiro: in un gol, l'ultimo tocco di un comprato prima della rete
    var mezzo = null, tiro = null, i, p;
    L.forEach(function (sc) {
      if (sc.stacco || sc.quarto || !sc.attori || !sc.palla) return;
      if (!mezzo) for (i = 0; i <= 30 && !mezzo; i++) { p = i / 100; var b = F.lungo(sc.palla, p, true), c = chiCol(F, sc, p); if (b && b[2] < 0.16 && c && c.d < 1.5) mezzo = { sc: sc, p: p }; }
      if (!tiro && sc.tipo === "gol" && sc.rete != null) { var ult = null; for (p = 0.02; p < sc.rete - 0.02; p += 0.005) { var c2 = chiCol(F, sc, p), b2 = F.lungo(sc.palla, p, true); if (c2 && c2.d < 1.2 && b2[2] > 0.6) ult = p; } if (ult != null) tiro = { sc: sc, p: Math.max(0.02, ult - 0.01) }; }
    });
    return { mezzo: mezzo, tiro: tiro };
  }
  async function foto(X, sc, p, W0, H0, ps, meteo) {   // [prima, dopo] in un foglio solo
    var d = X.d, box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:" + W0 + "px;height:" + H0 + "px;z-index:99999;background:#0b0f1c"; d.body.appendChild(box);
    var el = function (tag, a) { var e = d.createElement(tag); if (a && a.class) e.className = a.class; return e; };
    var az = X.F.campo(el, box); az.ps = ps; var cv = box.querySelector("canvas"), m0 = sc.meteo; if (meteo) sc.meteo = meteo;
    var c2 = d.createElement("canvas"), g = 16; c2.width = W0 * 2 + g; c2.height = H0 + 34; var g2 = c2.getContext("2d"); g2.fillStyle = "#000"; g2.fillRect(0, 0, c2.width, c2.height);
    for (var k = 0; k < 2; k++) {
      X.w.__notturna = !!k; az.misura(); az.foto(sc, p); await W.dorme(k ? 700 : 80); az.foto(sc, p);
      g2.drawImage(cv, k * (W0 + g), 34, W0, H0); g2.fillStyle = "#fff"; g2.font = "bold 22px sans-serif"; g2.fillText(k ? "DOPO (notturna)" : "PRIMA", k * (W0 + g) + 10, 25);
    }
    X.w.__notturna = false; sc.meteo = m0; box.parentNode.removeChild(box);
    return c2.toDataURL("image/png");
  }
  COPIONE.aggiungi("nt1", { nome: "🌙 la notturna: le foto prima e dopo", fai: async function (opz) {
    opz = opz || {}; var X = await prepara(); if (opz.prato) X.w.__pratoNotte = opz.prato;
    var L = await scene(X.w, X.F), T = trova(X.F, L); if (!T.mezzo || !T.tiro) no("scene non trovate (" + L.length + ")");
    var gol = { sc: T.tiro.sc, p: Math.min(0.97, T.tiro.sc.rete + 0.06) }, out = [];
    // (il prato di Gemini: aspetta che arrivi)
    X.w.__notturna = true; var bx = X.d.createElement("div"); bx.style.cssText = "position:fixed;width:100px;height:200px"; X.d.body.appendChild(bx); var a0 = X.F.campo(function (t) { return X.d.createElement(t); }, bx); a0.misura(); await W.dorme(1500); X.w.__notturna = false; bx.remove();
    var M = [["1-mezzo", T.mezzo], ["2-tiro", T.tiro], ["3-gol", gol], ["4-pioggia", T.tiro, "pioggia"], ["5-neve", T.tiro, "neve"]];
    for (var i = 0; i < M.length; i++) out.push(["tel-" + M[i][0], await foto(X, M[i][1].sc, M[i][1].p, 412, 800, true, M[i][2])]);
    for (i = 0; i < 3; i++) out.push(["pc-" + M[i][0], await foto(X, M[i][1].sc, M[i][1].p, 1440, 810, true, M[i][2])]);
    W.__trFoto = out; return "fatto: " + T.mezzo.sc.v + " @" + T.mezzo.p + ", tiro " + T.tiro.sc.v + " @" + T.tiro.p.toFixed(3);
  } });
  COPIONE.aggiungi("nt2", { nome: "🌙 la notturna: quanto costa un fotogramma (ms)", fai: async function (opz) {
    opz = opz || {}; var X = await prepara(), L = await scene(X.w, X.F), T = trova(X.F, L), n = opz.n || 40, res = {};
    var d = X.d, box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:800px;z-index:99999"; d.body.appendChild(box);
    var az = X.F.campo(function (t, a) { var e = d.createElement(t); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true;
    var gs = [["tiro", T.tiro.sc, T.tiro.p], ["gol", T.tiro.sc, Math.min(0.97, T.tiro.sc.rete + 0.06)], ["mezzo", T.mezzo.sc, T.mezzo.p]];
    X.w.__notturna = true; az.misura(); az.foto(gs[0][1], gs[0][2]); await W.dorme(1500); X.w.__notturna = false;
    for (var r = 0; r < 3; r++) gs.forEach(function (gg) { az.foto(gg[1], gg[2]); });   // (prima un giro a vuoto: le immagini dello stadio)
    gs.forEach(function (gg) { var t = [[], []]; for (var i = 0; i < 2 * n; i++) { var k = i % 2, p = gg[2] + (Math.floor(i / 2) % 10) * 0.002; X.w.__notturna = !!k; var t0 = X.w.performance.now(); az.foto(gg[1], p); t[k].push(X.w.performance.now() - t0); }
      [0, 1].forEach(function (k) { t[k].sort(function (a, b) { return a - b; }); res[(k ? "notte-" : "oggi-") + gg[0]] = +t[k][Math.floor(n / 2)].toFixed(2); }); });
    X.w.__notturna = false; W.__trMis = res; return JSON.stringify(res);
  } });
  // nt3: il foglio per scegliere il GRADO (27 dic 2026 sera): lo stesso momento, oggi e i gradi 1, 2, 3, affiancati e numerati (telefono)
  async function gradi(X, sc, p, tit) {
    var d = X.d, W0 = 412, H0 = 800, gap = 14, box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:" + W0 + "px;height:" + H0 + "px;z-index:99999;background:#0b0f1c"; d.body.appendChild(box);
    var az = X.F.campo(function (t, a) { var e = d.createElement(t); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true; var cv = box.querySelector("canvas");
    var c2 = d.createElement("canvas"); c2.width = W0 * 4 + gap * 3; c2.height = H0 + 74; var g2 = c2.getContext("2d"); g2.fillStyle = "#000"; g2.fillRect(0, 0, c2.width, c2.height);
    g2.fillStyle = "#ffc247"; g2.font = "bold 24px sans-serif"; g2.fillText(tit, 10, 28);
    var V = [["OGGI (di giorno)", 0], ["1 · LEGGERA", 1], ["2 · QUELLA CHE HAI VISTO", 2], ["3 · DECISA", 3]];
    for (var k = 0; k < 4; k++) {
      X.w.__notturna = V[k][1] > 0; X.w.__notteGrado = V[k][1] || 2; az.misura(); az.foto(sc, p); await W.dorme(60); az.foto(sc, p);
      var x0 = k * (W0 + gap); g2.drawImage(cv, x0, 74, W0, H0); g2.fillStyle = "#fff"; g2.font = "bold 22px sans-serif"; g2.fillText(V[k][0], x0 + 8, 62);
    }
    X.w.__notturna = false; X.w.__notteGrado = null; box.parentNode.removeChild(box);
    return c2.toDataURL("image/png");
  }
  COPIONE.aggiungi("nt3", { nome: "🌙 la notturna: il foglio dei tre gradi (tiro, gol, metà campo)", fai: async function () {
    var X = await prepara(), L = await scene(X.w, X.F), T = trova(X.F, L); if (!T.mezzo || !T.tiro) no("scene");
    W.__trFoto = [["1-tiro", await gradi(X, T.tiro.sc, T.tiro.p, "IL TIRO DI UN CALCIATORE COMPRATO")], ["2-gol", await gradi(X, T.tiro.sc, Math.min(0.97, T.tiro.sc.rete + 0.06), "IL GOL")], ["3-meta-campo", await gradi(X, T.mezzo.sc, T.mezzo.p, "METÀ CAMPO")]];
    return "fatto";
  } });
  // nt4: le foto dal gioco vero (28 dic 2026, la sera accesa): online in 2, la giornata; quando sul telefono di Paky un'azione è di sera
  // (o di giorno) da più di un secondo, W.__scatta chiede la foto al programma che guida Edge (nt-foto.js) e aspetta che la faccia
  COPIONE.aggiungi("nt4", { nome: "🌙 la sera nel gioco vero: una foto di sera e una di giorno (online in 2)", fai: async function () {
    var q = function (w, s) { return w.document.querySelector(s); }, qa = function (w, s) { return [].slice.call(w.document.querySelectorAll(s)); };
    var vm = function (C) { return W.vmDi(C) || {}; }, vis = function (b) { return !!b && b.getClientRects().length > 0; };
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta" }; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 420 });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 2; }, 15000)) no("non entrano");
    W.clicca(P, /Comincia/); if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("non comincia");
    var fino = Date.now() + 300000, visti = {};
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C), a = v.asta; if (v.fase !== "asta" || !a || visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]) { await W.dorme(250); continue; }
      visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId] = 1;
      var el = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
      if (!a.leaderId) { var pr = v.giocatori.filter(function (g) { return el.indexOf(g.nome) >= 0 && g.max >= a.offerta; })[0]; if (pr) { if (pr.nome === "Paky") { var bt = qa(P, ".st-piede .btn").filter(function (b) { return /Lo prendo a/.test(b.textContent) && vis(b); })[0]; if (bt) bt.click(); } else W.reteDi(pr.nome).invia({ t: "offri", n: a.nCarta, v: a.offerta }); } }
      else el.forEach(function (n) { if ((n === "Paky" ? "host" : A.mioId(n)) === a.leaderId) return; if (n === "Paky") { var bp = qa(P, ".st-piede .btn").filter(function (b) { return /^Passo$/.test(b.textContent) && vis(b); })[0]; if (bp) bp.click(); } else W.reteDi(n).invia({ t: "passa", n: a.nCarta }); });
      await W.dorme(300);
    }
    await W.aspetta(function () { return W.clicca(P, /Salta/); }, 30000);
    var fatte = {}, da = { "1": 0, "0": 0 }, ult = "", visto = [], fine2 = Date.now() + 240000;
    while (Date.now() < fine2 && !(fatte["1"] && fatte["0"])) {
      var cv = qa(P, "canvas").filter(function (c) { return c.hasAttribute("data-notte") && vis(c); })[0], n = cv ? cv.getAttribute("data-notte") : "-";
      if (n !== ult) { ult = n; da = { "1": 0, "0": 0 }; if (visto.indexOf(n) < 0) visto.push(n); }
      if (n === "1" || n === "0") { da[n] += 100; if (da[n] >= 1300 && !fatte[n]) { var fe = P.frameElement, tr0 = fe.style.transform; fe.style.transform = "none"; fe.style.zIndex = "9"; await W.dorme(150); var fr = fe.getBoundingClientRect(); W.__scatta = { n: n === "1" ? "sera" : "giorno", x: fr.left, y: fr.top, w: fr.width, h: fr.height }; await W.aspetta(function () { return !W.__scatta; }, 15000); fatte[n] = 1; fe.style.transform = tr0; fe.style.zIndex = ""; } }
      await W.dorme(100);
    }
    if (!fatte["1"] || !fatte["0"]) no("non ho visto tutte e due (" + visto.join(",") + ")");
    return "fatto";
  } });
})();
