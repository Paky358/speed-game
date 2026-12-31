// 🥅 LE PORTE DELLA MINI ASTA (28 dic 2026, il proprietario: «le porte nel campo della mia asta possono essere rese un po' più realistiche?»).
// po1: il foglio prima/dopo con la porta INGRANDITA: ferma, rete al gol, palo colpito, rigore (window.__portaNuova spenta/accesa). Le foto in W.__trFoto.
// po2: quanto costa un fotogramma con la porta vicina (porta di prima e porta nuova), in ms.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  async function prepara() {
    var w = await W.apriTel("Paky", { x: 0 }), d = w.document; w.SGCuore.precarica("astafanta");
    if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("dati");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), F = {}, ag = "  function costruisciMazzoFanta(n) {";
    src = src.replace(ag, "FUORI.cl = classificaFanta; FUORI.lista = listaMomenti; FUORI.momento = momentoSerieA; FUORI.campo = campoAzioni; FUORI.taglio = taglioGiornata; FUORI.segna = segnaStacchi; FUORI.rec = caricaRec; FUORI.alto = caricaAlto; FUORI.ALTO = ALTO; FUORI.lungo = lungo; FUORI.scena = scena;\n" + ag);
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
  function tipi(L) { var o = {}; L.forEach(function (sc) { o[sc.tipo] = (o[sc.tipo] || 0) + 1; }); return o; }
  function cerca(F, L) {   // gol in alto (porta lontana), gol in basso (vicina), palo, rigore
    var o = {};
    L.forEach(function (sc) {
      if (sc.stacco || sc.quarto || !sc.attori || !sc.palla || sc.rete == null) return;
      var su = sc.verso != null ? sc.verso : 0, k = sc.tipo === "rig" ? "rig" : "gol";
      if (!o[k]) o[k] = sc; else if (!o.gol2 && k === "gol") o.gol2 = sc;
    });
    L.forEach(function (sc) { if (!o.palo && sc.palla && sc.attori && !sc.stacco && sc.palla.some(function (b) { return Math.abs(b[2] - 0.948) < 1e-3 && Math.abs(Math.abs(b[1] - 0.5) - 0.084) < 0.003; })) o.palo = sc; });
    return o;
  }
  W.__portaCerca = cerca; W.__portaTipi = tipi;
  async function ritaglio(X, sc, ps, momenti, tit) {   // per ogni momento [nome, p]: prima | dopo, ingranditi sulla porta
    var d = X.d, W0 = 412, H0 = 800, box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:" + W0 + "px;height:" + H0 + "px;z-index:99999;background:#0b0f1c"; d.body.appendChild(box);
    var az = X.F.campo(function (t, a) { var e = d.createElement(t); if (a && a.class) e.className = a.class; return e; }, box); az.ps = ps; var cv = box.querySelector("canvas");
    var CW = 520, CH = 340, gap = 12, c2 = d.createElement("canvas"); c2.width = CW * 2 + gap; c2.height = (CH + 34) * momenti.length + 40; var g2 = c2.getContext("2d"); g2.fillStyle = "#000"; g2.fillRect(0, 0, c2.width, c2.height);
    g2.fillStyle = "#ffc247"; g2.font = "bold 24px sans-serif"; g2.fillText(tit, 10, 28);
    for (var m = 0; m < momenti.length; m++) for (var k = 0; k < 2; k++) {
      X.w.__portaNuova = !!k; az.misura(); az.foto(sc, momenti[m][1]); await W.dorme(40); az.foto(sc, momenti[m][1]);
      var bx = az.portaBox || { x0: 100, x1: 300, y0: 100, y1: 200 }, cx = (bx.x0 + bx.x1) / 2, cy = (bx.y0 + bx.y1) / 2, ww = (bx.x1 - bx.x0) * 1.5, hh = ww * CH / CW, r = cv.width / W0;
      var y0 = 40 + m * (CH + 34);
      g2.drawImage(cv, (cx - ww / 2) * r, (cy - hh / 2) * r, ww * r, hh * r, k * (CW + gap), y0 + 30, CW, CH);
      g2.fillStyle = "#fff"; g2.font = "bold 20px sans-serif"; g2.fillText((k ? "DOPO · " : "PRIMA · ") + momenti[m][0], k * (CW + gap) + 6, y0 + 22);
    }
    X.w.__portaNuova = false; box.parentNode.removeChild(box);
    return c2.toDataURL("image/png");
  }
  COPIONE.aggiungi("po1", { nome: "🥅 le porte: il foglio prima/dopo ingrandito (ferma, gol, palo, rigore)", fai: async function () {
    var X = await prepara(), L = await scene(X.w, X.F), S = cerca(X.F, L), out = [];
    if (!S.gol) no("niente gol (" + JSON.stringify(tipi(L)) + ")");
    var g = S.gol, gp = function (sc, dt) { return Math.min(0.99, sc.rete + dt); };
    out.push(["1-gol", await ritaglio(X, g, true, [["ferma", Math.max(0, g.rete - 0.12)], ["il pallone entra", gp(g, 0.01)], ["la rete lo tiene", gp(g, 0.065)], ["torna a posto", gp(g, 0.16)]], "IL GOL")]);
    if (S.gol2) out.push(["2-gol-altro", await ritaglio(X, S.gol2, true, [["ferma", Math.max(0, S.gol2.rete - 0.12)], ["la rete lo tiene", gp(S.gol2, 0.065)], ["torna a posto", gp(S.gol2, 0.16)]], "UN ALTRO GOL")]);
    if (S.palo) { var c = S.palo.palla.filter(function (b) { return Math.abs(b[2] - 0.948) < 1e-3; })[0][0]; out.push(["3-palo", await ritaglio(X, S.palo, true, [["prima del colpo", Math.max(0, c - 0.05)], ["il colpo", c + 0.015], ["trema", c + 0.04]], "IL PALO")]); }
    if (S.rig) out.push(["4-rigore", await ritaglio(X, S.rig, true, [["sul dischetto", Math.max(0, S.rig.rete - 0.2)], ["la rete lo tiene", gp(S.rig, 0.065)]], "IL RIGORE")]);
    W.__trFoto = out; return "fatto: " + out.map(function (x) { return x[0]; }).join(", ") + " · tipi " + JSON.stringify(tipi(L));
  } });
  // po3: il filmato corto di un gol (la pagina grande la registra il programma che guida Edge): prima la porta di oggi, poi la nuova
  COPIONE.aggiungi("po3", { nome: "🥅 le porte: il filmato di un gol, prima e dopo", fai: async function (opz) {
    opz = opz || {}; var X = await prepara(), L = await scene(X.w, X.F), S = cerca(X.F, L), sc = S[opz.quale || "gol2"] || S.gol; if (!sc) no("niente gol");
    var fe = X.w.frameElement; fe.style.transform = "none"; fe.style.width = "412px"; fe.style.height = "800px"; fe.style.zIndex = "9";
    var box = X.d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:800px;z-index:99999;background:#0b0f1c"; X.d.body.appendChild(box);
    var et = document.createElement("div"); et.style.cssText = "position:fixed;left:10px;top:10px;z-index:100000;font:bold 22px sans-serif;color:#fff;background:rgba(0,0,0,.6);padding:4px 10px;border-radius:8px"; document.body.appendChild(et);
    var az = X.F.campo(function (tg, a) { var e = X.d.createElement(tg); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true; az.misura();
    var cv = box.querySelector("canvas"), rc = document.createElement("canvas"); rc.width = 824; rc.height = opz.zoom ? 560 : 1600; var zb = null; var rg = rc.getContext("2d"), vivo = true;
    (function copia() { if (!vivo) return; if (opz.zoom) { var bx = az.portaBox; if (bx) zb = bx; rg.fillStyle = "#000"; rg.fillRect(0, 0, rc.width, rc.height); if (zb) { var rr = cv.width / 412, cx = (zb.x0 + zb.x1) / 2, cy = (zb.y0 + zb.y1) / 2, ww = (zb.x1 - zb.x0) * 1.55, hh = ww * rc.height / rc.width; var sx = Math.max(0, Math.min(412 - ww, cx - ww / 2)), sy = Math.max(0, Math.min(800 - hh, cy - hh / 2)); rg.drawImage(cv, sx * rr, sy * rr, ww * rr, hh * rr, 0, 0, rc.width, rc.height); } } else rg.drawImage(cv, 0, 0, rc.width, rc.height); rg.font = "bold 44px sans-serif"; var tw = rg.measureText(et.textContent).width; rg.fillStyle = "rgba(0,0,0,.6)"; rg.fillRect(16, 16, tw + 28, 62); rg.fillStyle = "#fff"; rg.fillText(et.textContent, 30, 62); requestAnimationFrame(copia); })();
    var pezzi = [], mr = new MediaRecorder(rc.captureStream(30), { mimeType: "video/webm;codecs=vp9", videoBitsPerSecond: 6000000 }); mr.ondataavailable = function (e) { if (e.data.size) pezzi.push(e.data); }; mr.start();
    sc.parti = Math.max(0, sc.rete - (opz.prima || 0.3));
    for (var k = 0; k < 2; k++) {
      X.w.__portaNuova = !!k; et.textContent = k ? "DOPO (porta nuova)" : "PRIMA (porta di oggi)"; az.misura(); az.foto(sc, sc.parti); await W.dorme(900);
      await Promise.race([new Promise(function (ok) { az.gioca(sc, opz.dur || 4200, function () {}, ok); }), W.dorme(15000)]); await W.dorme(1200);
    }
    await new Promise(function (ok) { mr.onstop = ok; mr.stop(); }); vivo = false;
    W.__trVideo = await new Promise(function (ok) { var fr = new FileReader(); fr.onload = function () { ok(fr.result); }; fr.readAsDataURL(new Blob(pezzi, { type: "video/webm" })); });
    X.w.__portaNuova = false; return "fatto: " + sc.tipo + " rete " + sc.rete.toFixed(3);
  } });
  // po2: con la porta nuova ogni scena di 8 giornate si disegna senza errori (porta lontana e vicina), e il costo a fotogramma vicino alla porta
  COPIONE.aggiungi("po2", { nome: "🥅 le porte: tutte le scene senza errori e il costo a fotogramma (prima e dopo)", fai: async function (opz) {
    opz = opz || {}; var X = await prepara(), L = await scene(X.w, X.F), S = cerca(X.F, L), d = X.d;
    var box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:800px;z-index:99999"; d.body.appendChild(box);
    var az = X.F.campo(function (tg, a) { var e = d.createElement(tg); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true; X.w.__portaNuova = true; az.misura();
    var err = [], n = 0;
    L.forEach(function (sc) { if (!sc.attori || !sc.palla) return; for (var p = 0; p <= 1.0001; p += 0.05) { try { az.foto(sc, p); n++; } catch (e) { if (err.length < 5) err.push(sc.tipo + "@" + p.toFixed(2) + ": " + e.message); } } });
    if (err.length) no("errori: " + err.join(" | "));
    var M = {}, sce = [["gol", S.gol2 || S.gol], ["rig", S.rig]];
    for (var i = 0; i < sce.length; i++) { var sc = sce[i][1]; if (!sc) continue; var t = { 0: [], 1: [] };
      for (var r = 0; r < (opz.n || 40); r++) for (var k = 0; k < 2; k++) { X.w.__portaNuova = !!k; var pp = Math.min(0.99, sc.rete - 0.05 + (r % 10) * 0.012), t0 = performance.now(); az.foto(sc, pp); t[k].push(performance.now() - t0); }
      var med = function (a) { a.sort(function (x, y) { return x - y; }); return Math.round(a[a.length >> 1] * 10) / 10; }; M["oggi-" + sce[i][0]] = med(t[0]); M["nuova-" + sce[i][0]] = med(t[1]); }
    X.w.__portaNuova = false; box.parentNode.removeChild(box);
    return n + " disegni senza errori; ms " + JSON.stringify(M);
  } });
  // po4: il foglio A MISURA VERA del telefono (412x800, come si vede giocando): la porta ferma e la rete che tiene il pallone, prima e dopo
  COPIONE.aggiungi("po4", { nome: "🥅 le porte: il foglio prima/dopo a misura del telefono", fai: async function (opz) {
    opz = opz || {}; var X = await prepara(), L = await scene(X.w, X.F), S = cerca(X.F, L), out = [], d = X.d;
    async function foglio(sc, M, tit) {
      var box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:800px;z-index:99999;background:#0b0f1c"; d.body.appendChild(box);
      var az = X.F.campo(function (tg, a) { var e = d.createElement(tg); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true; var cv = box.querySelector("canvas");
      var gap = 14, c2 = d.createElement("canvas"); c2.width = 412 * 2 * M.length + gap * (2 * M.length - 1); c2.height = 800 + 74; var g2 = c2.getContext("2d"); g2.fillStyle = "#000"; g2.fillRect(0, 0, c2.width, c2.height);
      g2.fillStyle = "#ffc247"; g2.font = "bold 24px sans-serif"; g2.fillText(tit, 10, 28);
      for (var m = 0; m < M.length; m++) for (var k = 0; k < 2; k++) { X.w.__portaNuova = !!k; az.misura(); az.foto(sc, M[m][1]); await W.dorme(40); az.foto(sc, M[m][1]); var x0 = (m * 2 + k) * (412 + gap); g2.drawImage(cv, x0, 74, 412, 800); g2.fillStyle = "#fff"; g2.font = "bold 20px sans-serif"; g2.fillText((k ? "DOPO · " : "PRIMA · ") + M[m][0], x0 + 6, 62); }
      X.w.__portaNuova = false; box.parentNode.removeChild(box); return c2.toDataURL("image/png");
    }
    var g = S.gol2 || S.gol; out.push(["1-telefono-gol", await foglio(g, [["la porta ferma", Math.max(0, g.rete - 0.12)], ["la rete tiene il pallone", Math.min(0.99, g.rete + 0.065)]], "A MISURA DEL TELEFONO: IL GOL")]);
    if (S.rig) out.push(["2-telefono-rigore", await foglio(S.rig, [["sul dischetto", Math.max(0, S.rig.rete - 0.2)], ["la rete tiene il pallone", Math.min(0.99, S.rig.rete + 0.065)]], "A MISURA DEL TELEFONO: IL RIGORE")]);
    W.__trFoto = out; return "fatto";
  } });
  // po5 (28 dic 2026 sera, il proprietario: «quando interviene la goal line technology, se il pallone arriva fino in fondo alla rete non ha senso»):
  // con le porte nuove, in ogni tipo di azione e in ogni esito, il pallone si DISEGNA uguale fino a dove la strada si divide, e la rete si gonfia
  // e tiene il pallone solo dopo «GOL!»; poi il foglio della goal-line nei due esiti (telefono e ingrandito)
  var SCENE = ["cross", "angolo", "unodue", "contro", "pallonetto", "fuori", "slalom", "punizione", "tapin", "centrocampo", "mischia", "testa", "incrocio", "miracolo", "assedio", "ultimo",
    "secondopalo", "presa", "tuffo", "vuota", "tre", "filtrante", "rasoterra", "giro", "muro", "corta", "volee", "pressing", "laterale", "papera", "glt", "ribattuta", "fuga", "rimessa", "rimessalunga", "cambio", "fascia", "adue", "tikitaka", "sponda", "centrovuota", "lampo", "raddoppio", "girata", "velo", "rubata", "toccata", "recupero", "spalla", "finta", "riprova", "pugno", "fuga+lancio"];
  var ESITI = ["gol", "parata", "palo", "traversa", "fuori", "alto", "linea"];
  function vesti(sc, vero) { Object.keys(vero).forEach(function (k) { if (!(k in sc) && ["attori", "palla", "scritte", "rete", "dunque", "lento", "glt", "folla", "_tN", "__sep", "_colpi", "fest", "festT"].indexOf(k) < 0) sc[k] = vero[k]; }); sc.attori.forEach(function (a, i) { var b = vero.attori.filter(function (x) { return x.sq === a.sq; })[0]; if (b) Object.keys(b).forEach(function (k) { if (!(k in a)) a[k] = b[k]; }); }); return sc; }
  COPIONE.aggiungi("po5", { nome: "🥅 le porte: niente spoiler col pallone e la rete in ogni azione e la goal-line nei due esiti", fai: async function (opz) {
    opz = opz || {}; var X = await prepara(), L = await scene(X.w, X.F), d = X.d, ko = [], n = 0, primaGol = {};
    var box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:800px;z-index:99999;background:#0b0f1c"; d.body.appendChild(box);
    var az = X.F.campo(function (tg, a) { var e = d.createElement(tg); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true; X.w.__portaNuova = true; az.misura();
    var et = { tira: "Tira", passa: "Passa", para: "Para" }, uguale = function (a, b) { return (!a && !b) || (a && b && Math.abs(a[1] - b[1]) < 1e-6 && Math.abs(a[2] - b[2]) < 1e-6 && Math.abs((a[3] || 0) - (b[3] || 0)) < 1e-6); };
    SCENE.forEach(function (v) { for (var seme = 1; seme <= (opz.semi || 120); seme++) { [1, -1].forEach(function (vs) {
      var op = { verso: vs, lato: seme % 2 ? 1 : -1, seme: seme * 7919, lento: true, lancio: v.indexOf("+lancio") > 0 }, v1 = v.split("+")[0];
      var sc = ESITI.map(function (es) { return X.F.scena(es === "gol" ? "gol" : "occ", v1, es, null, et, op); }), g = sc[0]; n++;
      if (g.rete != null) for (var t0 = 0; t0 < g.rete - 0.0025; t0 += 0.0025) { var q0 = X.F.lungo(g.palla, t0, true), r0 = az.pallaNu(g, t0); if (!uguale(q0, r0)) { primaGol[v] = (primaGol[v] || 0) + 1; break; } }
      sc.forEach(function (s, i) { if (!i) return;
        var tP = 1; for (var t = 0; t <= 1; t += 0.0025) if (!uguale(X.F.lungo(g.palla, t, true), X.F.lungo(s.palla, t, true))) { tP = t; break; }
        var lim = Math.min(tP, g.rete != null ? g.rete : 1, s.rete != null ? s.rete : 1);
        for (t = 0; t < lim - 0.0025; t += 0.0025) if (!uguale(az.pallaNu(g, t), az.pallaNu(s, t))) { if (ko.length < 8) ko.push(v + " seme " + seme + " gol/" + ESITI[i] + " a " + t.toFixed(3) + " (strada divisa a " + tP.toFixed(3) + ")"); break; }
        if (g.rete != null && g.rete < tP - 0.0025 && ko.length < 8) ko.push(v + " seme " + seme + ": «GOL!» a " + g.rete.toFixed(3) + " prima che la strada si divida (" + tP.toFixed(3) + ") contro " + ESITI[i]);
      });
    }); } });
    if (ko.length) no("spoiler: " + ko.join(" | "));
    // il foglio della goal-line: lo stesso tiro sulla traversa, gol e non gol (porta lontana), prima e dopo il verdetto
    var vero = L.filter(function (x) { return x.attori && x.palla && !x.stacco && !x.quarto; })[0], out = [];
    var semeG = null; for (var sg2 = 2; sg2 < 400 && semeG == null; sg2++) { var o2 = { verso: -1, lato: 1, seme: sg2 * 7919, lento: true }, a1 = X.F.scena("gol", "glt", "gol", null, et, o2), b1 = X.F.scena("occ", "glt", "traversa", null, et, o2); if (a1.glt != null && b1.glt != null && Math.abs(a1.glt - 0.6) < 1e-6 && Math.abs(b1.glt - 0.6) < 1e-6) semeG = o2; }
    if (!semeG) no("niente goal-line");
    var GG = [["GOL", vesti(X.F.scena("gol", "glt", "gol", null, et, semeG), vero)], ["NON GOL", vesti(X.F.scena("occ", "glt", "traversa", null, et, semeG), vero)]];
    var MOM = [["la traversa", 0.535], ["⌚ goal-line", 0.63], ["prima del verdetto", 0.735], ["il verdetto", 0.8]], cv = box.querySelector("canvas");
    for (var z = 0; z < 2; z++) {
      var CW = z ? 360 : 412, CH = z ? 260 : 800, gap = 12, c2 = d.createElement("canvas"); c2.width = (CW + gap) * MOM.length; c2.height = (CH + 34) * 2 + 40; var g2 = c2.getContext("2d"); g2.fillStyle = "#000"; g2.fillRect(0, 0, c2.width, c2.height);
      g2.fillStyle = "#ffc247"; g2.font = "bold 24px sans-serif"; g2.fillText("⌚ LA GOAL-LINE TECHNOLOGY, PORTA NUOVA " + (z ? "(INGRANDITA)" : "(A MISURA DEL TELEFONO)"), 10, 28);
      for (var r = 0; r < 2; r++) for (var m = 0; m < MOM.length; m++) {
        var scg = GG[r][1]; az.misura(); az.foto(scg, MOM[m][1]); await W.dorme(30); az.foto(scg, MOM[m][1]);
        var x0 = m * (CW + gap), y0 = 40 + r * (CH + 34), rr = cv.width / 412;
        if (z) { var bx = az.portaBox || { x0: 100, x1: 300, y0: 100, y1: 200 }, ww = (bx.x1 - bx.x0) * 1.5, hh = ww * CH / CW, cx = (bx.x0 + bx.x1) / 2, cy = (bx.y0 + bx.y1) / 2; g2.drawImage(cv, (cx - ww / 2) * rr, (cy - hh / 2) * rr, ww * rr, hh * rr, x0, y0 + 30, CW, CH); }
        else g2.drawImage(cv, x0, y0 + 30, CW, CH);
        g2.fillStyle = "#fff"; g2.font = "bold 18px sans-serif"; g2.fillText(GG[r][0] + " · " + MOM[m][0], x0 + 6, y0 + 22);
      }
      out.push([z ? "2-goalline-ingrandita" : "1-goalline-telefono", c2.toDataURL("image/png")]);
    }
    X.w.__portaNuova = false; box.parentNode.removeChild(box); W.__trFoto = out;
    return n + " azioni × " + ESITI.length + " esiti: il pallone disegnato uguale fino a dove la strada si divide, la rete solo dopo «GOL!»; il pallone in fondo alla rete prima di «GOL!» (solo geometria, uguale per tutti): " + JSON.stringify(primaGol);
  } });
})();
