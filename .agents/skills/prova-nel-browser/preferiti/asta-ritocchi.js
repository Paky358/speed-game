// 🎉 I TRE RITOCCHI DELLE AZIONI (31 dic 2026, il proprietario: «fai tutti e tre i ritocchi delle azioni»). Uso: prova.js --carica preferiti/asta-ritocchi.js --prova rt1,rt2
// rt1 10 giornate vere: l'esultanza si chiude al massimo 2,3 s dopo il gol, allo stesso istante nel gol buono, annullato e col VAR; chi esulta corre da uomo (mai
//     sopra 11 metri al secondo di media in un terzo di secondo); alla fine chi ha segnato è inquadrato e la telecamera è più vicina di quando ha tirato.
//     Dopo un fallo c'è un compagno accanto a chi è caduto, e alla fine nessuno è a terra (tranne sulle simulazioni e quando si gioca ancora).
// rt2 Il rigore: tra l'azione del fallo e il dischetto la foto della scena di prima sta sopra il campo, svanisce piano e poi non resta niente nella pagina.
(function () {
  "use strict";
  var W = window, no = COPIONE.aiuti.no;
  async function prepara() {
    var w = await W.apriTel("Paky", { x: 0 }), F = {}, ag = "  function costruisciMazzoFanta(n) {"; w.SGCuore.precarica("astafanta");
    if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("i dati del fanta non arrivano");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(); if (src.split(ag).length !== 2) no("gancio");
    new w.Function("SG", "FUORI", src.replace(ag, "FUORI.cl = classificaFanta; FUORI.lista = listaMomenti; FUORI.momento = momentoSerieA; FUORI.campo = campoAzioni; FUORI.lungo = lungo; FUORI.ms = SFUMA_MS;\n" + ag))({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    var d = w.document, box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:800px;z-index:99999"; d.body.appendChild(box);
    var az = F.campo(function (t, a) { var e = d.createElement(t); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true; az.misura();
    return { w: w, F: F, az: az, box: box };
  }
  function rose(w, n) {
    var L = w.SG_FANTA_CALCIATORI, pool = {}, us = {}, sqP = {}, out = [];
    "PDCA".split("").forEach(function (r) { pool[r] = []; ["A", "B", "C"].forEach(function (t) { ((L[r] || {})[t] || []).forEach(function (k) { var m = /^(.*) \((.*)\)$/.exec(k); if (m) pool[r].push({ nome: m[1], squadra: m[2], ruolo: r, prezzo: 1 }); }); }); });
    for (var i = 0; i < n; i++) { var kit = []; ["P", "D", "C", "C", "A"].forEach(function (r) { var c, g = 0; do { c = pool[r][Math.floor(Math.random() * pool[r].length)]; g++; } while ((us[c.nome + c.squadra] || (r === "P" && sqP[c.squadra])) && g < 500); us[c.nome + c.squadra] = 1; if (r === "P") sqP[c.squadra] = 1; kit.push(c); }); out.push({ id: "g" + i, nome: "G" + i, crediti: 0, kit: kit }); }
    return out;
  }
  function scene(X, n, fai) {
    var w = X.w, F = X.F, SA = {}, righe = F.cl(rose(w, n), SA, 1, null), facce = {}, colP = {}; righe.forEach(function (r, i) { facce[r.id] = null; colP[r.id] = ["#e0225a", "#ffd24a", "#4fd8ff", "#3ee0a8", "#b39bff", "#ff9a4a", "#ff5c8a", "#9be15d"][i % 8]; });
    F.lista(SA, righe, function (r) { return r.gio; }, false).forEach(function (x) { if (!x || !x.e || x.sp) return; var inf = null; w.SG_PROVA_ANN = function (q) { inf = q; };
      F.momento({ righe: righe, fuori: {}, facce: facce, colP: colP, gk: null, opz: {}, az: X.az, gioVel: 1, gufi: {}, soloScene: function (sc, scF) { fai(x.e, sc, scF, inf ? inf.T[2] : 4200); } }, x, 0, null); });
  }
  COPIONE.aggiungi("rt1", { nome: "🎉 l'esultanza corta e da vicino, 🤝 il compagno che rialza: in 10 giornate vere", fai: async function () {
    var X = await prepara(), az = X.az, L = X.F.lungo, ko = [], gol = 0, var_ = 0, falli = 0, dur = [], vmax = 0, zoom = [];
    function ov(a, t) { var q = L(a.pts, t); return [q[1] * 65, q[2] * 52]; }
    function giu(a, t) { var c = 0, l = a.pose || [], i; for (i = 0; i < l.length; i++) if (l[i][0] <= t) c = Math.max(Math.abs(l[i][1].cade || 0), Math.abs(l[i][1].tuffo || 0)); return c; }
    for (var g = 0; g < 10; g++) { scene(X, [2, 4, 8][g % 3], function (e, sc, scF, T) {
      if (sc.fest && sc.rete != null && /^(gol|ann|rig)$/.test(e.t)) {
        var tot = az.durata(sc, T), f0 = az.fino(sc, T, sc.dunque), viva = sc.corto != null ? Math.min(sc.corto, tot - f0) : tot - f0; gol++; if (e.t === "ann" || e.varOk) var_++;
        dur.push(viva); if (viva > 2300) ko.push(e.t + " " + e.v + ": " + Math.round(viva) + " ms dopo il gol");
        for (var t = sc.festT[0]; t < 0.92; t += 0.02) { var a = ov(sc.fest, t), b = ov(sc.fest, t + 0.08), v = Math.hypot(a[0] - b[0], a[1] - b[1]) / (0.08 * 4.2); if (v > vmax) vmax = v; if (v > 11) { ko.push("esulta a " + v.toFixed(1) + " m/s in " + e.v); break; } }
        if (sc.bandiera == null) { sc.folla = sc.folla || az.comparse(sc); zoom.push(az.camera(sc, Math.min(1, sc.rete + 0.22)).z / az.camera(sc, sc.rete).z); }
      }
      [sc, scF].forEach(function (s) { if (!s || !s.giu) return; falli++;
        var c = s.attori.filter(function (a) { return a.verso; }); if (c.length !== 2 || c[0].sq.slice(-1) !== c[1].sq.slice(-1)) return ko.push("fallo: " + c.map(function (a) { return a.sq; }).join("+"));
        var tA = c[0].verso[0] + 0.05, m = Math.hypot(ov(c[0], tA)[0] - ov(c[1], tA)[0], ov(c[0], tA)[1] - ov(c[1], tA)[1]); if (m > 2) ko.push("chi rialza è a " + m.toFixed(1) + " m da chi è caduto (" + e.come + ")");
        if (c.some(function (a) { return giu(a, 1) > 0.05; })) ko.push("resta a terra (" + e.come + ")"); });
    }); await W.dorme(0); }
    X.box.parentNode.removeChild(X.box);
    if (gol < 40 || falli < 10) ko.push("poche scene: " + gol + " gol, " + falli + " falli"); var zm = Math.min.apply(null, zoom); if (zm < 1.12) ko.push("la telecamera si avvicina poco: ×" + zm.toFixed(2));
    var r = gol + " gol (" + var_ + " passati dal VAR), dopo il gol da " + Math.round(Math.min.apply(null, dur)) + " a " + Math.round(Math.max.apply(null, dur)) + " ms di azione, corsa al massimo " + vmax.toFixed(1) + " m/s, telecamera da ×" + zm.toFixed(2) + " a ×" + Math.max.apply(null, zoom).toFixed(2) + "; " + falli + " falli col compagno che rialza";
    if (ko.length) no(ko.length + ": " + ko.slice(0, 6).join(" / ") + " — " + r); return r;
  } });
  COPIONE.aggiungi("rt2", { nome: "🌫️ dal fallo al dischetto con la sfumatura, e poi non resta niente", fai: async function () {
    var X = await prepara(), az = X.az, box = X.box, trovato = null;
    for (var g = 0; g < 12 && !trovato; g++) scene(X, 4, function (e, sc, scF) { if (scF && !trovato) trovato = [scF, sc]; });
    if (!trovato) no("nessun rigore"); az.foto(trovato[0], 1); await W.dorme(500); az.foto(trovato[0], 1); az.sfuma(); az.fermo(trovato[1]);
    var op = [], t0 = Date.now(), f; while (Date.now() - t0 < X.F.ms + 250) { f = box.querySelector(".st-sfuma"); op.push(f ? +X.w.getComputedStyle(f).opacity : null); await W.dorme(40); }
    var vivi = op.filter(function (o) { return o != null; }), ko = [];
    if (vivi.length < 4 || vivi[0] < 0.7 || vivi[vivi.length - 1] > 0.35) ko.push("non svanisce piano"); for (var i = 1; i < vivi.length; i++) if (vivi[i] > vivi[i - 1] + 0.001) ko.push("torna su");
    if (box.querySelectorAll("canvas").length !== 1) ko.push("resta la foto sopra il campo"); box.parentNode.removeChild(box);
    var r = "trasparenza " + op.map(function (o) { return o == null ? "via" : o.toFixed(2); }).join(" "); if (ko.length) no(ko.join(" / ") + " — " + r); return r;
  } });
})();
