// 🥅 LA RETE NON ESCE DALLA PORTA (1 gen 2027, il proprietario con una foto: «si vede la rete della porta uscire dalla porta»).
// rp1: in ogni scena di 8 giornate, in tutte e due le porte e su 4 misure di schermo (telefono, telefono stretto, finestra bassa, computer largo), gli angoli dove si
//      toccano tetto, fianchi e fondo della rete cadono nello stesso punto dello schermo, anche mentre la rete si gonfia.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  async function prepara(pc) {
    var w = await W.apriTel("Paky", { x: 0 }), d = w.document; w.SGCuore.precarica("astafanta");
    if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("dati");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), F = {}, ag = "  function costruisciMazzoFanta(n) {";
    var an = "P(1, 1), P(0, 1)];"; if (src.split(an).length !== 2) no("gancio rete"); src = src.replace(an, function () { return an + " if (window.__RETE) window.__RETE(c, q);"; });
    if (pc) { var pcA = "pc = !!(window.SG && SG.computer && SG.computer());"; if (src.split(pcA).length !== 2) no("gancio pc"); src = src.replace(pcA, "pc = true;"); }   // (🖥️ la versione larga)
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
  COPIONE.aggiungi("rp1", { nome: "Fanta, la porta: la rete combacia coi pali in ogni inquadratura", fai: async function () {
    var conta = 0, gonfie = 0, male = [], peggio = 0;
    for (var m of [[412, 800], [340, 560], [360, 400], [920, 700, true]]) {
      var X = await prepara(m[2]), d = X.d, box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:" + m[0] + "px;height:" + m[1] + "px;z-index:99999"; d.body.appendChild(box);
      var az = X.F.campo(function (t, a) { var e = d.createElement(t); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true; az.misura();
      if (X.w.SGAstaAspetto && X.w.SGAstaAspetto.rumore) X.w.SGAstaAspetto.rumore(m[0] !== 340);   // 📣 (anche con «il gol che fa rumore» acceso: la rete si gonfia di più e trema)
      var L = (await scene(X.w, X.F)).filter(function (s) { return s.palla && s.attori && !s.stacco && !s.quarto; }), su = 0, giu = 0;
      L = L.filter(function (s) { return s.verso < 0 ? su++ < 14 : giu++ < 14; }); if (su < 5 || giu < 5) no("poche scene " + su + "/" + giu);
      L.forEach(function (sc) { [0.2, 0.5, 0.7, 0.85, 1].concat(sc.rete != null ? [sc.rete + 0.04, sc.rete + 0.08, sc.rete + 0.14] : []).forEach(function (p) {
        var g = {}; X.w.__RETE = function (c, q) { c.forEach(function (z, i) { var k = q[i].map(function (v) { return v.toFixed(5); }).join(); (g[k] = g[k] || []).push(z); }); };
        az.foto(sc, Math.min(1, p)); X.w.__RETE = null;
        Object.keys(g).forEach(function (k) { var l = g[k]; if (l.length < 2) return; conta++; if (sc.rete != null && p > sc.rete && p < sc.rete + 0.1) gonfie++; l.forEach(function (z) { var e = Math.hypot(z[0] - l[0][0], z[1] - l[0][1]); peggio = Math.max(peggio, e); if (e > 0.5 && male.length < 400) male.push(m[0] + "x" + m[1] + " " + sc.tipo + " " + sc.v + " @" + p.toFixed(2) + " " + e.toFixed(1) + " px"); }); });
      }); });
      box.remove();
    }
    if (conta < 2000 || !gonfie) no("pochi angoli (" + conta + ", gonfie " + gonfie + ")"); if (male.length) no(male.length + " angoli staccati, il peggiore " + peggio.toFixed(1) + " px: " + male.slice(0, 4).join(" / "));
    return "OK: " + conta + " angoli, " + gonfie + " con la rete che si gonfia, scarto massimo " + peggio.toFixed(2) + " px";
  } });
})();
