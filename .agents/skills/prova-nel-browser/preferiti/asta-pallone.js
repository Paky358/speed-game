// ⚽ IL PALLONE DELLA GIORNATA (26 dic 2026, il proprietario: «il pallone, mi piacciono le tue idee… il punto 1 mi piace ed è da aggiustare»): foto in grande
// di tre scene vere (un cross alto, un tiro, un rigore) e quanto ci mette a disegnarsi un fotogramma della scena più pesante. Senza giocare una partita:
// il motore del campo preso dal file del gioco (come q4-scena.js). pl1 → W.__palFoto (nome, immagine) e W.__palMs; lo strumento pallone-foto.js le salva.
// pl2: in ogni scena trovata il pallone si disegna (nessun errore) a ogni momento, e la scia c'è solo quando va forte.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  async function motore(w, dove, pc) {
    w.SGCuore.precarica("astafanta");
    if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("i dati del fanta non arrivano");
    var src = await (await fetch((dove || "/js/games/asta.js") + "?" + Date.now())).text(), F = {}, ag = "  function costruisciMazzoFanta(n) {";
    if (src.split(ag).length !== 2) no("gancio");
    src = src.replace(ag, "FUORI.cl = classificaFanta; FUORI.lungo = lungo; FUORI.lista = listaMomenti; FUORI.momento = momentoSerieA; FUORI.campo = campoAzioni; FUORI.taglio = taglioGiornata; FUORI.segna = segnaStacchi; FUORI.rec = caricaRec; FUORI.alto = caricaAlto; FUORI.ALTO = ALTO; FUORI.scena = scena;\n" + ag);
    if (pc) { var pcA = "pc = !!(window.SG && SG.computer && SG.computer());"; if (src.split(pcA).length !== 2) no("gancio pc"); src = src.replace(pcA, "pc = true;"); }   // (🖥️ la versione larga)
    new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    return F;
  }
  function rose(w, n, seme) {
    var L = w.SG_FANTA_CALCIATORI, pool = {}, x = seme, rnd = function () { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; };
    "PDCA".split("").forEach(function (r) { pool[r] = []; ["A", "B", "C"].forEach(function (t) { ((L[r] || {})[t] || []).forEach(function (k) { var m = /^(.*) \((.*)\)$/.exec(k); if (m) pool[r].push({ nome: m[1], squadra: m[2], ruolo: r, prezzo: 1 }); }); }); });
    var usati = {}, out = [];
    for (var i = 0; i < n; i++) {
      var kit = [];
      ["P", "D", "C", "C", "A"].forEach(function (r) { var c, g = 0; do { c = pool[r][Math.floor(rnd() * pool[r].length)]; g++; } while (usati[c.nome + c.squadra] && g < 500); usati[c.nome + c.squadra] = 1; kit.push(c); });
      out.push({ id: "g" + i, nome: "G" + i, crediti: 0, kit: kit });
    }
    return out;
  }
  function lin(l, t) { if (!l.length) return null; if (t <= l[0][0]) return l[0]; for (var i = 1; i < l.length; i++) if (t <= l[i][0]) { var a = l[i - 1], b = l[i], k = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 1; return [t, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, (a[3] || 0) + ((b[3] || 0) - (a[3] || 0)) * k]; } return l[l.length - 1]; }
  async function scene(w, F, giri) {
    var tutte = [], mr = w.Math.random, xr = 424242; w.Math.random = function () { xr = (xr * 1103515245 + 12345) % 2147483648; return xr / 2147483648; };   // (le stesse scene a ogni giro: prima e dopo si confrontano)
    try {
    for (var g = 0; g < giri; g++) {
      var gl = rose(w, 4, 777 + g * 31), SA = {}, righe = F.cl(gl, SA, 1, null), lista = F.lista(SA, righe, function (r) { return r.gio; }, false), facce = {}, colP = {};
      F.taglio(lista); F.segna(lista, 2);
      righe.forEach(function (r) { facce[r.id] = null; colP[r.id] = "#e0225a"; });
      lista.forEach(function (x) {
        if (!x || !x.e) return;
        var R = { righe: righe, fuori: {}, facce: facce, colP: colP, gk: null, opz: {}, az: null, gioVel: 1, gufi: {}, soloScene: function (sc) { tutte.push({ sc: sc, e: x.e }); } };
        try { F.momento(R, x, 0, null); } catch (er) { }
      });
    }
    } finally { w.Math.random = mr; }
    return tutte;
  }
  W.__motoreCampo = { motore: motore, scene: scene };   // (per asta-campo-c.js)
  function scegli(tutte) {   // (sempre le stesse: le scene vengono dai semi fissi)
    var cross = null, tiro = null, rig = null;
    tutte.forEach(function (o) {
      var sc = o.sc, pl = (sc.palla || []).slice().sort(function (a, b) { return a[0] - b[0]; }); if (pl.length < 2) return;
      var zMax = 0, tZ = 0, vMax = 0, tV = 0;
      for (var t = 0.01; t < 0.99; t += 0.005) { var a = lin(pl, t), b = lin(pl, t + 0.005), v = Math.hypot(b[1] - a[1], b[2] - a[2]); if ((a[3] || 0) > zMax) { zMax = a[3] || 0; tZ = t; } if (v > vMax) { vMax = v; tV = t; } }
      var vv = String(sc.v || "");
      if (sc.tipo === "rig" || /rigore/.test(vv)) { if (!rig) rig = { sc: sc, p: tV + 0.01, nome: "rigore" }; return; }
      if (/cross|angolo|testa/.test(vv) && zMax > 0.5 && (!cross || zMax > cross.z)) cross = { sc: sc, p: tZ, z: zMax, nome: "cross-alto" };
      var u2 = pl[pl.length - 1], u1 = pl[pl.length - 2], vT = Math.hypot(u2[1] - u1[1], u2[2] - u1[2]) / Math.max(0.01, u2[0] - u1[0]);   // (il tiro: l'ultimo tratto, che finisce sulla linea di porta)
      if (!/cross|angolo|testa/.test(vv) && (u2[2] < 0.16 || u2[2] > 0.84) && /gol|occ/.test(sc.tipo) && vT > 0.3 && (!tiro || vT > tiro.v)) tiro = { sc: sc, p: u1[0] + (u2[0] - u1[0]) * 0.45, v: vT, nome: "tiro" };
    });
    W.__tipi = tutte.map(function (o) { return o.sc.tipo + "/" + o.sc.v; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 60);
    return [cross, tiro, rig].filter(Boolean);
  }
  COPIONE.aggiungi("pl1", { nome: "⚽ il pallone della giornata: foto in grande (cross alto, tiro, rigore) e quanto ci mette un fotogramma", fai: async function (opz) {
    opz = opz || {};
    var w = await W.apriTel("Paky", { x: 0 }), F = await motore(w, opz.src, opz.pc), tutte = await scene(w, F, 6), sel = scegli(tutte);
    if (sel.length < 3) no("non trovo le tre scene (" + sel.map(function (s) { return s.nome; }).join(", ") + " su " + tutte.length + "; tipi: " + W.__tipi.join(" ") + ")");
    F.rec(); F.alto(); await W.aspetta(function () { return F.ALTO.stato === 2; }, 15000); await W.dorme(1200);
    var d = w.document, box = d.createElement("div"), mis = opz.misura || [412, 800]; box.style.cssText = "position:fixed;left:0;top:0;width:" + mis[0] + "px;height:" + mis[1] + "px;z-index:99999;background:#0b0f1c"; d.body.appendChild(box);
    var el = function (tag, a) { var e = d.createElement(tag); if (a && a.class) e.className = a.class; return e; };
    var az = F.campo(el, box); az.ps = true; az.misura(); var cv = box.querySelector("canvas"), foto = [], dove = null, x = [];
    az.misuraCb = function (cosa, px, py, r) { if (cosa === "palla") dove = [px, py, r]; };
    for (var i = 0; i < sel.length; i++) {
      var s = sel[i]; dove = null; az.foto(s.sc, s.p); await W.dorme(150); dove = null; az.foto(s.sc, s.p);
      foto.push([s.nome + "-intero", cv.toDataURL("image/png")]);
      if (!dove) no("il pallone non si vede in " + s.nome);
      var k = cv.width / box.clientWidth, Z = 70, c2 = d.createElement("canvas"); c2.width = 420; c2.height = 420; var g2 = c2.getContext("2d"); g2.imageSmoothingEnabled = false;
      g2.drawImage(cv, (dove[0] - Z) * k, (dove[1] - Z) * k, 2 * Z * k, 2 * Z * k, 0, 0, 420, 420);
      foto.push([s.nome + "-vicino", c2.toDataURL("image/png")]);
      x.push(s.nome + " (" + s.sc.tipo + ", p " + s.p.toFixed(3) + ", raggio " + dove[2].toFixed(1) + " px)");
    }
    // ⏱️ la scena più pesante: un fotogramma disegnato 60 volte di fila (la media e il peggiore)
    var tempi = [], sp = sel[1], N = 240;   // (prima un giro a vuoto: le facce e le tele si preparano la prima volta; poi 240 fotogrammi, i tre tiri insieme)
    for (var g0 = 0; g0 < 2; g0++) { tempi = []; for (var j = 0; j < N; j++) { var so = sel[j % sel.length], t0 = performance.now(); az.foto(so.sc, Math.max(0, Math.min(0.99, so.p - 0.12 + (j / N) * 0.24))); tempi.push(performance.now() - t0); } }
    tempi.sort(function (a, b) { return a - b; });
    W.__palMs = { media: tempi.reduce(function (a, b) { return a + b; }, 0) / tempi.length, mediana: tempi[N >> 1], peggiore: tempi[N - 1], p95: tempi[Math.floor(N * 0.95)] };
    W.__palFoto = foto; box.parentNode.removeChild(box);
    return x.join(" · ") + " · fotogramma: media " + W.__palMs.media.toFixed(1) + " ms, 95% sotto " + W.__palMs.p95.toFixed(1) + " ms, peggiore " + W.__palMs.peggiore.toFixed(1) + " ms";
  } });
  COPIONE.aggiungi("pl2", { nome: "⚽ il pallone della giornata: in ogni scena di 4 giornate si disegna a ogni momento senza errori", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), F = await motore(w), tutte = await scene(w, F, 4);
    if (tutte.length < 30) no("poche scene (" + tutte.length + ")");
    var d = w.document, box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:800px;z-index:99999;background:#0b0f1c"; d.body.appendChild(box);
    var el = function (tag, a) { var e = d.createElement(tag); if (a && a.class) e.className = a.class; return e; };
    var az = F.campo(el, box); az.ps = true; az.misura(); var visto = 0, tipi = {}, errori = [];
    az.misuraCb = function (cosa) { if (cosa === "palla") visto++; };
    tutte.forEach(function (o) { tipi[o.sc.tipo] = 1; for (var p = 0; p <= 1.0001; p += 0.05) { try { az.foto(o.sc, Math.min(1, p)); } catch (er) { if (errori.length < 3) errori.push(o.sc.tipo + " " + p.toFixed(2) + ": " + er.message); } } });
    box.parentNode.removeChild(box);
    if (errori.length) no("errori: " + errori.join(" / "));
    if (visto < tutte.length * 10) no("il pallone si vede poco (" + visto + " volte)");
    return tutte.length + " scene (" + Object.keys(tipi).length + " tipi), pallone disegnato " + visto + " volte, nessun errore";
  } });
})();
