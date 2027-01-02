// ⚽ IL PERCORSO DEL PALLONE NELLA GIORNATA (27 dic 2026, il proprietario: «Vorrei che la linea che segue il pallone sia molto morbida e lineare
// come un tiro vero, non che prende una direzione, poi scatta per cambiarla e poi va in porta»). Ogni azione di sp1 con ogni esito e tanti semi:
// il pallone come si vede (la stessa strada del disegno) fotogramma per fotogramma, e dove cambia direzione di colpo SENZA toccare niente
// (nessun giocatore vicino, lontano dalla porta e dai bordi). Deve fare zero.
// tr1: la misura (W.__trMis: per azione quante scene e quante svolte). tr2: il foglio delle scie (W.__trFoto). tr3: niente spoiler nel disegno:
// fino a quando la strada si divide (come in sp1) il pallone DISEGNATO è identico in ogni esito.
// Uso: COPIONE.prova("tr1", { src: "/js/games/asta-prima-traiettoria.js" }) per il file di prima.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  var SCENE = ["cross", "angolo", "unodue", "contro", "pallonetto", "fuori", "slalom", "punizione", "tapin", "centrocampo", "mischia", "testa", "incrocio", "miracolo", "assedio", "ultimo",
    "secondopalo", "presa", "tuffo", "vuota", "tre", "filtrante", "rasoterra", "giro", "muro", "corta", "volee",
    "pressing", "laterale", "papera", "glt", "ribattuta", "fuga", "rimessa", "rimessalunga", "cambio", "fascia", "adue", "tikitaka", "sponda", "centrovuota", "lampo", "raddoppio", "girata", "velo", "rubata", "toccata", "recupero", "spalla", "finta", "riprova", "pugno", "fuga+lancio"];
  var ESITI = ["gol", "parata", "palo", "traversa", "fuori", "alto", "linea"];
  var MX = 68, MY = 105;   // (metri: di traverso e lungo il campo)
  async function motore(w, dove) {
    var src = await (await fetch((dove || "/js/games/asta.js") + "?" + Date.now())).text(), F = {}, ag = "function costruisciMazzoFanta(n) {";
    if (src.split(ag).length !== 2) no("gancio");
    src = src.replace(ag, "FUORI.scena = scena; FUORI.lungo = lungo; " + ag);
    new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    return F;
  }
  function tutte(M, semi, ritmo) {
    var out = [];
    SCENE.forEach(function (v) {
      for (var seme = 1; seme <= semi; seme++) {
        var s7 = seme * ritmo, op = { verso: 1, lato: seme % 2 ? 1 : -1, seme: s7, lento: true, lancio: v.indexOf("+lancio") > 0 }, v1 = v.split("+")[0];
        var gr = ESITI.map(function (es) { var sc = null; try { sc = M.scena(es === "gol" ? "gol" : "occ", v1, es, null, { tira: "Tira", passa: "Passa", para: "Para" }, op); } catch (e) { } return sc; });
        ESITI.forEach(function (es, i) { if (gr[i]) out.push({ v: v, es: es, seme: seme, sc: gr[i], gr: gr }); });
      }
    });
    return out;
  }
  function pos(M, sc, t) { var b = M.lungo(sc.palla, t, true); return b ? [b[1] * MX, b[2] * MY, b[3] || 0] : null; }
  function vicino(M, sc, t, p) {   // il contatto: un giocatore a meno di 2,2 m, la porta (pali, traversa, rete, portiere), i bordi del campo
    if (p[1] > 0.925 * MY || p[1] < 0.075 * MY || p[0] < 0.015 * MX || p[0] > 0.985 * MX) return "porta o bordo";
    for (var i = 0; i < sc.attori.length; i++) {
      var a = sc.attori[i]; if (!a.pts || !a.pts.length) continue;
      for (var dt = -0.008; dt <= 0.0081; dt += 0.004) { var q = M.lungo(a.pts, Math.max(0, Math.min(1, t + dt))); if (q && Math.hypot(q[1] * MX - p[0], q[2] * MY - p[1]) < 2.2) return "giocatore"; }
    }
    return null;
  }
  function svolte(M, sc) {   // dove la direzione (vista dall'alto) gira di più di 25° in un attimo, o la velocità raddoppia o si dimezza di colpo, senza contatto
    var l = [], dt = 0.002, w = 0.004, ult = -1;
    var pl = sc.palla.slice().sort(function (a, b) { return a[0] - b[0]; }), t0 = pl[0][0], t1 = pl[pl.length - 1][0];
    for (var t = Math.max(w, t0 + w); t <= Math.min(1 - w, t1 - w); t += dt) {
      var a = pos(M, sc, t - w), b = pos(M, sc, t), c = pos(M, sc, t + w);
      var v1 = [b[0] - a[0], b[1] - a[1]], v2 = [c[0] - b[0], c[1] - b[1]], n1 = Math.hypot(v1[0], v1[1]), n2 = Math.hypot(v2[0], v2[1]);
      if (n1 < 0.2 && n2 < 0.2) continue;   // (fermo o quasi: niente direzione)
      var ang = n1 > 0.05 && n2 > 0.05 ? Math.acos(Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / (n1 * n2)))) * 180 / Math.PI : 0;
      var sal = Math.max(n1, n2) / Math.max(0.05, Math.min(n1, n2));
      var tipo = ang > 12 ? "svolta" : sal > 2.2 && Math.min(n1, n2) > 0.15 ? "velocità" : null;
      if (!tipo) continue;
      if (vicino(M, sc, t, b)) continue;
      if (t - ult < 0.02) { ult = t; continue; }   // (la stessa svolta)
      ult = t; l.push({ t: t, tipo: tipo, ang: Math.round(ang), sal: +sal.toFixed(1), x: b[0], y: b[1], z: b[2] });
    }
    return l;
  }
  function misura(M, semi) {
    var sc = tutte(M, semi, 7919), per = {}, tot = 0, nsc = 0, es = [];
    sc.forEach(function (o) {
      var l = svolte(M, o.sc), k = o.v; nsc++;
      per[k] = per[k] || { scene: 0, svolte: 0, conSvolte: 0, esiti: {} }; per[k].scene++;
      if (l.length) { per[k].svolte += l.length; per[k].conSvolte++; per[k].esiti[o.es] = (per[k].esiti[o.es] || 0) + 1; tot += l.length; if (es.length < 400) es.push(o.v + "/" + o.es + "/" + o.seme + " " + l.map(function (s) { return s.tipo + "@" + s.t.toFixed(3) + "(" + s.ang + "°,×" + s.sal + ",z" + s.z.toFixed(1) + ")"; }).join(" ")); }
    });
    return { per: per, tot: tot, scene: nsc, es: es };
  }
  COPIONE.aggiungi("tr1", { nome: "⚽ il percorso del pallone: quante svolte di colpo senza contatto (deve fare zero)", fai: async function (opz) {
    opz = opz || {};
    var w = await W.apriTel("Paky", { x: 0 }), M = await motore(w, opz.src), m = misura(M, opz.semi || 12);
    W.__trMis = m;
    var righe = Object.keys(m.per).filter(function (k) { return m.per[k].svolte; }).map(function (k) { var p = m.per[k]; return k + " " + p.conSvolte + "/" + p.scene + " (" + Object.keys(p.esiti).map(function (e) { return e + " " + p.esiti[e]; }).join(", ") + ")"; });
    var r = m.scene + " scene, " + m.tot + " svolte senza contatto" + (righe.length ? ": " + righe.join(" · ") : "");
    if (m.tot && !opz.soloMisura) no(r);
    return r;
  } });
  // 📋 il foglio delle scie: per ogni tipo di tiro tutte le strade dei 7 esiti dello stesso seme, viste dall'alto (verso la porta in alto),
  // coi punti a passo di tempo fisso (più radi = più veloce) e un cerchio rosso dove svolta senza contatto
  var TIPI = [["punizione", "Punizione"], ["giro", "Tiro a giro"], ["fuori", "Tiro da fuori"], ["incrocio", "All'incrocio"], ["rasoterra", "Rasoterra"], ["tapin", "Tiro in area"], ["testa", "Colpo di testa"],
    ["cross", "Cross"], ["angolo", "Calcio d'angolo"], ["filtrante", "Filtrante"], ["pallonetto", "Pallonetto"], ["ribattuta", "Respinta e ribattuta"], ["volee", "Al volo"], ["fascia", "Punizione dalla fascia"], ["cambio", "Cambio di gioco"], ["adue", "Punizione a due"]];
  var COL = { gol: "#ffd43b", parata: "#69db7c", palo: "#ff8787", traversa: "#da77f2", fuori: "#74c0fc", alto: "#ffa94d", linea: "#f8f9fa" };
  COPIONE.aggiungi("tr2", { nome: "⚽ il foglio delle scie del pallone (uno per ogni tipo di tiro, tutti gli esiti)", fai: async function (opz) {
    opz = opz || {};
    var w = await W.apriTel("Paky", { x: 0 }), M = await motore(w, opz.src), d = w.document, semi = opz.semi || [3, 4];
    var cv = d.createElement("canvas"), C = 4, R = Math.ceil(TIPI.length / C) * semi.length, CW = 300, CH = 360; cv.width = C * CW; cv.height = R * CH + 40;
    var g = cv.getContext("2d"); g.fillStyle = "#0b1a10"; g.fillRect(0, 0, cv.width, cv.height);
    g.font = "bold 20px sans-serif"; g.fillStyle = "#fff"; g.fillText((opz.titolo || "") + "  ·  punti ogni 1/250 dell'azione (più radi = più veloce) · ⭕ rosso = svolta senza contatto", 12, 28);
    var n = 0, svT = 0;
    semi.forEach(function (seme) {
      TIPI.forEach(function (tp) {
        var cx = (n % C) * CW, cy = 40 + Math.floor(n / C) * CH; n++;
        var op = { verso: 1, lato: seme % 2 ? 1 : -1, seme: seme * 7919, lento: true }, scs = ESITI.map(function (es) { try { return M.scena(es === "gol" ? "gol" : "occ", tp[0], es, null, { tira: "Tira", passa: "Passa", para: "Para" }, op); } catch (e) { return null; } });
        // (la finestra: la metà campo dove si tira, dalla linea di porta in su per 40 m)
        var y0 = 0.62, y1 = 1.0, x0 = 0.12, x1 = 0.88, sx = (CW - 20) / (x1 - x0), sy = (CH - 50) / (y1 - y0), s = Math.min(sx, sy);
        function S(hx, hy) { return [cx + 10 + (hx - x0) * s + ((CW - 20) - (x1 - x0) * s) / 2, cy + 40 + (y1 - hy) * s]; }
        g.fillStyle = "#123321"; g.fillRect(cx + 4, cy + 4, CW - 8, CH - 8);
        g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 1.5;
        var a1 = S(0.5 - 0.296, 0.948), a2 = S(0.5 + 0.296, 0.948 - 0.157); g.strokeRect(a1[0], a1[1], a2[0] - a1[0], a2[1] - a1[1]);   // (l'area)
        var l1 = S(0, 0.948), l2 = S(1, 0.948); g.beginPath(); g.moveTo(l1[0], l1[1]); g.lineTo(l2[0], l2[1]); g.stroke();
        var p1 = S(0.416, 0.948), p2 = S(0.584, 0.948); g.strokeStyle = "#fff"; g.lineWidth = 4; g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke();
        g.font = "bold 17px sans-serif"; g.fillStyle = "#fff"; g.fillText(tp[1] + " · seme " + seme, cx + 12, cy + 26);
        scs.forEach(function (sc, i) {
          if (!sc) return; var es = ESITI[i], col = COL[es];
          var pl = sc.palla.slice().sort(function (a, b) { return a[0] - b[0]; }), ta = pl[0][0];
          g.strokeStyle = col; g.lineWidth = 1.6; g.globalAlpha = 0.85; g.beginPath();
          for (var t = ta, k = 0; t <= 1; t += 0.001, k++) { var b = M.lungo(sc.palla, t, true), q = S(b[1], b[2]); if (k) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }
          g.stroke(); g.globalAlpha = 1; g.fillStyle = col;
          for (t = ta; t <= 1; t += 0.004) { var b2 = M.lungo(sc.palla, t, true), q2 = S(b2[1], b2[2]); g.beginPath(); g.arc(q2[0], q2[1], 1.4 + Math.min(3, (b2[3] || 0) * 0.5), 0, 7); g.fill(); }
          svolte(M, sc).forEach(function (sv) { svT++; var q3 = S(sv.x / MX, sv.y / MY); g.strokeStyle = "#ff2030"; g.lineWidth = 3; g.beginPath(); g.arc(q3[0], q3[1], 9, 0, 7); g.stroke(); });
        });
        var lx = cx + 12; g.font = "12px sans-serif"; ESITI.forEach(function (es) { g.fillStyle = COL[es]; g.fillText(es, lx, cy + CH - 14); lx += g.measureText(es).width + 8; });
      });
    });
    W.__trFoto = [["scie", cv.toDataURL("image/png")]];
    return n + " riquadri, " + svT + " svolte senza contatto segnate";
  } });
  // 🙈 niente spoiler nel DISEGNO: sp1 confronta i punti del pallone; qui il pallone come si vede (lungo), che guarda anche i punti vicini
  COPIONE.aggiungi("tr3", { nome: "⚽ il pallone disegnato è identico in ogni esito fino a quando la strada si divide", fai: async function (opz) {
    opz = opz || {};
    var w = await W.apriTel("Paky", { x: 0 }), M = await motore(w, opz.src), ko = [], n = 0, perV = {};
    function lin(pts, t) { if (t <= pts[0][0]) return pts[0]; for (var i = 1; i < pts.length; i++) if (t <= pts[i][0]) { var a = pts[i - 1], b = pts[i], k = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 1; return a.map(function (v, j) { return v + (b[j] - v) * k; }); } return pts[pts.length - 1]; }
    function div(a, b) { for (var i = 1; i < 4; i++) if (Math.abs((a[i] || 0) - (b[i] || 0)) > 1e-6) return true; return false; }
    SCENE.forEach(function (v) {
      for (var seme = 1; seme <= (opz.semi || 120); seme++) {
        var op = { verso: 1, lato: seme % 2 ? 1 : -1, seme: seme * 7919, lento: true, lancio: v.indexOf("+lancio") > 0 }, v1 = v.split("+")[0];
        var gr = ESITI.map(function (es) { try { return M.scena(es === "gol" ? "gol" : "occ", v1, es, null, { tira: "Tira", passa: "Passa", para: "Para" }, op); } catch (e) { return null; } });
        var g = gr[0]; if (!g) continue;
        gr.forEach(function (s, i) {
          if (!i || !s) return; n++;
          var pa = g.palla.slice().sort(function (a, b) { return a[0] - b[0]; }), pb = s.palla.slice().sort(function (a, b) { return a[0] - b[0]; }), tP = 1, t;
          for (t = 0; t <= 1; t += 0.0025) if (div(lin(pa, t), lin(pb, t))) { tP = t; break; }
          for (t = 0; t < tP - 0.0025; t += 0.001) { var A1 = M.lungo(g.palla, t, true), B1 = M.lungo(s.palla, t, true); if (div(A1, B1)) { perV[v] = (perV[v] || 0) + 1; if (ko.length < 12 && perV[v] <= 2) ko.push(v + " seme " + seme + " gol/" + ESITI[i] + " a " + t.toFixed(3) + " (la strada si divide a " + tP.toFixed(3) + ")"); break; } }
        });
      }
    });
    if (ko.length) no(JSON.stringify(perV) + " volte il pallone disegnato si divide prima: " + ko.join(" · "));
    return n + " confronti: il pallone disegnato è identico fino a quando la strada si divide";
  } });
})();
// (per chi cerca: i punti del pallone di una scena, col segno e il giocatore più vicino. opz.chi = ["incrocio", "gol", 1])
COPIONE.aggiungi("tr9", { nome: "⚽ i punti del pallone di una scena", fai: async function (opz) {
  var W = window, w = await W.apriTel("Paky", { x: 0 }), src = await (await fetch((opz.src || "/js/games/asta.js") + "?" + Date.now())).text(), F = {}, ag = "function costruisciMazzoFanta(n) {";
  src = src.replace(ag, "FUORI.scena = scena; FUORI.lungo = lungo; " + ag); new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
  var v = opz.chi[0], es = opz.chi[1], seme = opz.chi[2], op = { verso: 1, lato: seme % 2 ? 1 : -1, seme: seme * 7919, lento: true };
  var sc = F.scena(es === "gol" ? "gol" : "occ", v, es, null, { tira: "Tira", passa: "Passa", para: "Para" }, op);
  return sc.palla.map(function (p) { var dm = 99, sq = ""; sc.attori.forEach(function (a) { if (a.sq === "gl") return; var q = F.lungo(a.pts, p[0]); if (!q) return; var d = Math.hypot((q[1] - p[1]) * 68, (q[2] - p[2]) * 105); if (d < dm) { dm = d; sq = a.sq; } }); return p.map(function (x) { return +(+x).toFixed(3); }).join(",") + " ~" + sq + " " + dm.toFixed(1) + "m"; }).join(" | ");
} });
// 📋 tr4: il foglio PRIMA / DOPO in grande, un tiro per riga (a sinistra prima, a destra adesso), la zona della porta. opz.prima = il file di prima
COPIONE.aggiungi("tr4", { nome: "⚽ il foglio prima/dopo delle scie, in grande", fai: async function (opz) {
  var W = window, w = await W.apriTel("Paky", { x: 0 }), d = w.document;
  async function mot(dove) { var src = await (await fetch(dove + "?" + Date.now())).text(), F = {}, ag = "function costruisciMazzoFanta(n) {"; src = src.replace(ag, "FUORI.scena = scena; FUORI.lungo = lungo; " + ag); new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F); return F; }
  var MP = await mot(opz.prima || "/js/games/asta-prima-traiettoria.js"), MD = await mot("/js/games/asta.js");
  var ES = ["gol", "parata", "palo", "traversa", "fuori", "alto", "linea"], COL = { gol: "#ffd43b", parata: "#69db7c", palo: "#ff8787", traversa: "#da77f2", fuori: "#74c0fc", alto: "#ffa94d", linea: "#f8f9fa" };
  var righe = opz.righe || [["punizione", 3, "Punizione"], ["giro", 3, "Tiro a giro"], ["fuori", 7, "Tiro da fuori"], ["incrocio", 3, "All'incrocio"], ["fascia", 3, "Punizione dalla fascia"], ["cross", 3, "Cross e colpo di testa"], ["angolo", 3, "Calcio d'angolo"], ["filtrante", 3, "Filtrante"], ["pallonetto", 3, "Pallonetto"], ["centrocampo", 3, "Da centrocampo"], ["rimessa", 3, "Rimessa e testa"], ["papera", 1, "Papera (parata in due tempi)"]];
  var CW = 560, CH = 470, cv = d.createElement("canvas"); cv.width = CW * 2; cv.height = 50 + CH * righe.length; var g = cv.getContext("2d");
  g.fillStyle = "#08130c"; g.fillRect(0, 0, cv.width, cv.height); g.font = "bold 26px sans-serif"; g.fillStyle = "#fff"; g.fillText("PRIMA", CW / 2 - 40, 36); g.fillText("ADESSO", CW + CW / 2 - 50, 36);
  var nS = [0, 0];
  righe.forEach(function (r, ri) {
    [MP, MD].forEach(function (M, mi) {
      var cx = mi * CW, cy = 50 + ri * CH, op = { verso: 1, lato: r[1] % 2 ? 1 : -1, seme: r[1] * 7919, lento: true };
      var y0 = 0.6, y1 = 1.04, x0 = 0.1, x1 = 0.9, s = Math.min((CW - 24) / (x1 - x0), (CH - 70) / (y1 - y0));
      function S(hx, hy) { return [cx + 12 + (hx - x0) * s, cy + 44 + (y1 - hy) * s]; }
      g.save(); g.beginPath(); g.rect(cx + 4, cy + 4, CW - 8, CH - 8); g.clip(); g.fillStyle = "#123321"; g.fillRect(cx + 4, cy + 4, CW - 8, CH - 8);
      g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 2; var a1 = S(0.204, 0.948), a2 = S(0.796, 0.791); g.strokeRect(a1[0], a1[1], a2[0] - a1[0], a2[1] - a1[1]);
      var l1 = S(0, 0.948), l2 = S(1, 0.948); g.beginPath(); g.moveTo(l1[0], l1[1]); g.lineTo(l2[0], l2[1]); g.stroke();
      var p1 = S(0.416, 0.948), p2 = S(0.584, 0.948); g.strokeStyle = "#fff"; g.lineWidth = 5; g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke();
      ES.forEach(function (es) {
        var sc; try { sc = M.scena(es === "gol" ? "gol" : "occ", r[0], es, null, { tira: "Tira", passa: "Passa", para: "Para" }, op); } catch (e) { return; }
        var t0 = sc.palla.slice().sort(function (a, b) { return a[0] - b[0]; })[0][0], col = COL[es];
        g.strokeStyle = col; g.lineWidth = 2.2; g.globalAlpha = 0.9; g.beginPath();
        for (var t = t0, k = 0; t <= 1; t += 0.0008, k++) { var b = M.lungo(sc.palla, t, true), q = S(b[1], b[2]); if (k) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }
        g.stroke(); g.globalAlpha = 1; g.fillStyle = col;
        for (t = t0; t <= 1; t += 0.004) { var b2 = M.lungo(sc.palla, t, true), q2 = S(b2[1], b2[2]); g.beginPath(); g.arc(q2[0], q2[1], 1.6 + Math.min(4, (b2[3] || 0) * 0.6), 0, 7); g.fill(); }
      });
      g.restore(); g.font = "bold 20px sans-serif"; g.fillStyle = "#fff"; g.fillText(r[2], cx + 14, cy + 30);
      var lx = cx + 14; g.font = "14px sans-serif"; ES.forEach(function (es) { g.fillStyle = COL[es]; g.fillText(es, lx, cy + CH - 14); lx += g.measureText(es).width + 10; });
    });
  });
  W.__trFoto = [["confronto", cv.toDataURL("image/png")]];
  return righe.length + " tiri, prima e adesso";
} });
// 🧱 tr5: nei GOL di chi tira (non deviati), dopo il suo calcio il pallone non passa mai «addosso» a un giocatore che non c'entra:
// a meno di 0,7 m di lato e più basso di 2,6 m (la testa, anche saltando). Il portiere e chi tira non contano. (27 dic 2026, il proprietario: la
// punizione di Modrić «sembra che qualcuno in barriera l'abbia toccata»: quello che si vede deve dire la stessa cosa del tabellino)
COPIONE.aggiungi("tr5", { nome: "🧱 nei gol il pallone non sfiora nessuno che non c'entra (dopo il calcio di chi tira)", fai: async function (opz) {
  opz = opz || {};
  var W = window, no = COPIONE.aiuti.no, w = await W.apriTel("Paky", { x: 0 }), src = await (await fetch((opz.src || "/js/games/asta.js") + "?" + Date.now())).text(), F = {}, ag = "function costruisciMazzoFanta(n) {";
  src = src.replace(ag, "FUORI.scena = scena; FUORI.lungo = lungo; " + ag); new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
  var SC = ["cross", "angolo", "unodue", "contro", "pallonetto", "fuori", "slalom", "punizione", "tapin", "centrocampo", "mischia", "testa", "incrocio", "miracolo", "assedio", "ultimo", "secondopalo", "presa", "tuffo", "vuota", "tre", "filtrante", "rasoterra", "giro", "muro", "corta", "volee", "laterale", "papera", "glt", "ribattuta", "fuga", "rimessa", "rimessalunga", "cambio", "fascia", "adue", "tikitaka", "sponda", "centrovuota", "lampo", "raddoppio", "girata", "velo", "rubata", "toccata", "recupero", "spalla", "finta", "riprova", "pugno"];
  var per = {}, es = [], n = 0, minB = 99;
  SC.forEach(function (v) {
    for (var seme = 1; seme <= (opz.semi || 60); seme++) {
      var sc; try { sc = F.scena("gol", v, "gol", null, { tira: "Tira", passa: "Passa", para: "Para" }, { verso: 1, lato: seme % 2 ? 1 : -1, seme: seme * 7919, lento: true }); } catch (e) { continue; }
      if (sc.rete == null || sc.deviato) continue; n++;
      var ti = sc.attori.filter(function (a) { return a.chi === "Tira"; })[0]; if (!ti) continue;
      var tK = null;   // (l'ultimo momento, prima della rete, in cui il pallone è sul piede di chi tira)
      for (var t = sc.rete; t >= 0; t -= 0.002) { var b = F.lungo(sc.palla, t, true), q = F.lungo(ti.pts, t); if (b && q && (b[3] || 0) < 2.6 && Math.hypot((b[1] - q[1]) * 68, (b[2] - q[2]) * 105) < 1.3) { tK = t; break; } }
      if (tK == null) continue;
      var trovato = null;
      for (t = tK + 0.012; t < sc.rete - 0.004 && !trovato; t += 0.002) {
        var bb = F.lungo(sc.palla, t, true); if (!bb || bb[2] > 0.93) continue;
        sc.attori.forEach(function (a) {
          if (trovato || a === ti || a.sq === "pA" || a.sq === "pD" || a.sq === "gl" || !a.pts || !a.pts.length) return;
          var qa = F.lungo(a.pts, t); if (!qa) return; var d = Math.hypot((bb[1] - qa[1]) * 68, (bb[2] - qa[2]) * 105);
          if (v === "punizione" && a.sq === "D" && d < minB) minB = d;
          if (d < 0.7 && (bb[3] || 0) < 2.6) trovato = { t: t, d: d, z: bb[3] || 0, sq: a.sq };
        });
      }
      if (trovato) { per[v] = (per[v] || 0) + 1; if (per[v] === 1) es.push(v + "/" + seme + " calcio " + tK.toFixed(3) + " rete " + sc.rete.toFixed(3) + " a " + trovato.t.toFixed(3) + " (" + trovato.sq + " a " + trovato.d.toFixed(2) + " m, pallone a " + trovato.z.toFixed(1) + " m)"); }
    }
  });
  var r = n + " gol: " + (es.length ? "il pallone passa addosso a qualcuno in " + JSON.stringify(per) + ": " + es.join(" · ") : "mai addosso a nessuno") + " · punizione: il pallone passa a " + minB.toFixed(2) + " m (di lato) dal più vicino della barriera";
  if (es.length && !opz.soloMisura) no(r);
  return r;
} });
// 🎥 tr6: una punizione vera (dalla giornata) vista con la telecamera del gioco, fotogramma per fotogramma, col file di prima e con quello di adesso
COPIONE.aggiungi("tr6", { nome: "🎥 la punizione con la telecamera del gioco, prima e adesso", fai: async function (opz) {
  opz = opz || {};
  var W = window, w = await W.apriTel("Paky", { x: 0 }), d = w.document; w.SGCuore.precarica("astafanta");
  if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("dati");
  async function mot(dove) { var src = await (await fetch(dove + "?" + Date.now())).text(), F = {}, ag = "  function costruisciMazzoFanta(n) {"; src = src.replace(ag, "FUORI.cl = classificaFanta; FUORI.lista = listaMomenti; FUORI.momento = momentoSerieA; FUORI.campo = campoAzioni; FUORI.taglio = taglioGiornata; FUORI.segna = segnaStacchi; FUORI.rec = caricaRec; FUORI.alto = caricaAlto; FUORI.ALTO = ALTO; FUORI.scena = scena;\n" + ag); new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F); return F; }
  function rose(n, seme) { var L = w.SG_FANTA_CALCIATORI, pool = {}, x = seme, rnd = function () { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; "PDCA".split("").forEach(function (r) { pool[r] = []; ["A", "B", "C"].forEach(function (t) { ((L[r] || {})[t] || []).forEach(function (k) { var m = /^(.*) \((.*)\)$/.exec(k); if (m) pool[r].push({ nome: m[1], squadra: m[2], ruolo: r, prezzo: 1 }); }); }); }); var us = {}, out = []; for (var i = 0; i < n; i++) { var kit = []; ["P", "D", "C", "C", "A"].forEach(function (r) { var c, g = 0; do { c = pool[r][Math.floor(rnd() * pool[r].length)]; g++; } while (us[c.nome + c.squadra] && g < 500); us[c.nome + c.squadra] = 1; kit.push(c); }); out.push({ id: "g" + i, nome: "G" + i, crediti: 0, kit: kit }); } return out; }
  async function cerca(F) {
    var mr = w.Math.random, xr = 99991, trovata = null; w.Math.random = function () { xr = (xr * 1103515245 + 12345) % 2147483648; return xr / 2147483648; };
    try { for (var g = 0; g < 60 && !trovata; g++) { var gl = rose(4, 900 + g * 37), SA = {}, righe = F.cl(gl, SA, 1, null), lista = F.lista(SA, righe, function (r) { return r.gio; }, false), facce = {}, colP = {}; F.taglio(lista); F.segna(lista, 2); righe.forEach(function (r) { facce[r.id] = null; colP[r.id] = "#e0225a"; });
      lista.forEach(function (x) { if (trovata || !x || !x.e || x.e.t !== "gol" || x.e.v !== "punizione" || x.e.fin) return; var R = { righe: righe, fuori: {}, facce: facce, colP: colP, gk: null, opz: {}, az: null, gioVel: 1, gufi: {}, soloScene: function (sc) { if (!trovata && sc.tipo === "gol" && sc.v === "punizione") trovata = { x: x, R: R }; } }; try { F.momento(R, x, 0, null); } catch (e) { } }); } } finally { w.Math.random = mr; }
    return trovata;
  }
  var FP = await mot(opz.prima || "/js/games/asta-prima-traiettoria.js"), FD = await mot("/js/games/asta.js"), foto = [];
  FD.rec(); FD.alto(); await W.aspetta(function () { return FD.ALTO.stato === 2; }, 15000); FP.rec(); FP.alto(); await W.aspetta(function () { return FP.ALTO.stato === 2; }, 15000); await W.dorme(800);
  for (var k = 0; k < 2; k++) {
    var F = [FP, FD][k], tr = await cerca(F); if (!tr) no("nessuna punizione col gol");
    var scs = []; tr.R.soloScene = function (sc) { scs.push(sc); }; F.momento(tr.R, tr.x, 0, null); var sc = scs.filter(function (s) { return s.v === "punizione"; })[0];
    var box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:800px;z-index:99999;background:#0b0f1c"; d.body.appendChild(box);
    var el = function (tag, a) { var e = d.createElement(tag); if (a && a.class) e.className = a.class; return e; };
    var az = F.campo(el, box); az.ps = true; az.misura(); var cv = box.querySelector("canvas");
    var c2 = d.createElement("canvas"), N = opz.n || 10, cw = 300, ch = 330; c2.width = cw * 5; c2.height = ch * Math.ceil(N / 5) + 30; var g2 = c2.getContext("2d"); g2.fillStyle = "#000"; g2.fillRect(0, 0, c2.width, c2.height); g2.fillStyle = "#fff"; g2.font = "bold 22px sans-serif"; g2.fillText(k ? "ADESSO" : "PRIMA", 10, 24);
    var p0 = (sc.calcio || 0.3) - 0.01, p1 = p0 + (opz.durata || 0.16);
    for (var i = 0; i < N; i++) {
      var p = p0 + (p1 - p0) * i / (N - 1); az.foto(sc, p); await W.dorme(30); az.foto(sc, p);
      var kx = cv.width / box.clientWidth; g2.drawImage(cv, 50 * kx, 150 * kx, 312 * kx, 343 * kx, (i % 5) * cw, 30 + Math.floor(i / 5) * ch, cw - 4, ch - 4);
      g2.fillStyle = "#fff"; g2.font = "15px sans-serif"; g2.fillText(i + 1 + "", (i % 5) * cw + 6, 30 + Math.floor(i / 5) * ch + 18);
    }
    foto.push([k ? "tv-adesso" : "tv-prima", c2.toDataURL("image/png")]); box.parentNode.removeChild(box);
  }
  W.__trFoto = foto; return "fatto";
} });
// 🎯 tr10 (2 gen 2027, il proprietario: «alcuni tiri sembra che vanno altissimi in cielo e poi prendono una deviazione assurda e la palla entra»):
// nei gol da fuori area il pallone non sale mai oltre il suo tetto (metri; la traversa è a 2,44) e, una volta che scende, non risale più
COPIONE.aggiungi("tr10", { nome: "🎯 nei gol da lontano il pallone resta basso e non risale", fai: async function (opz) {
  opz = opz || {};
  var W = window, no = COPIONE.aiuti.no, w = await W.apriTel("Paky", { x: 0 }), src = await (await fetch((opz.src || "/js/games/asta.js") + "?" + Date.now())).text(), F = {}, ag = "function costruisciMazzoFanta(n) {";
  src = src.replace(ag, "FUORI.scena = scena; FUORI.lungo = lungo; " + ag); new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
  var TETTO = { punizione: 3.7, centrocampo: 5.1, centrovuota: 5.1, fascia: 3, fuori: 4.3, incrocio: 2.44, giro: 2.44, cambio: 2.44, glt: 2.6, muro: 2.44, volee: 2.44, tikitaka: 2.44, sponda: 2.44, lampo: 2.44, raddoppio: 2.44, girata: 2.44, velo: 2.44, rubata: 2.44, toccata: 2.44, finta: 2.44, riprova: 2.44, pugno: 2.44 }, PARTE = { centrocampo: 0.22, incrocio: 0.43, giro: 0.44 }, ko = [], n = 0, alt = {};
  Object.keys(TETTO).forEach(function (v) { for (var seme = 1; seme <= (opz.semi || 60); seme++) {
    var sc = F.scena("gol", v, "gol", null, { tira: "Tira", passa: "Passa", para: "Para" }, { verso: 1, lato: seme % 2 ? 1 : -1, seme: seme * 7919, lento: true }); if (sc.rete == null) continue; n++;
    var t0 = sc.calcio != null ? sc.calcio : PARTE[v] || sc.tiroDa, zM = 0, giu = false, pr = null, su = false;
    for (var t = t0 + 0.002; t < sc.rete; t += 0.002) { var z = F.lungo(sc.palla, t, true)[3] || 0; zM = Math.max(zM, z); if (pr != null) { if (z < pr - 0.005) giu = true; else if (giu && z > pr + 0.02) su = true; } pr = z; }
    alt[v] = Math.max(alt[v] || 0, zM); if (zM > TETTO[v] || su) ko.push(v + "/" + seme + " " + zM.toFixed(1) + " m" + (su ? ", scende e risale" : ""));
  } });
  var r = n + " gol da lontano, altezza massima: " + Object.keys(alt).map(function (v) { return v + " " + alt[v].toFixed(1); }).join(", "); if (ko.length && !opz.soloMisura) no(ko.length + " su " + r + " · " + ko.slice(0, 12).join(" · ")); return r;
} });
