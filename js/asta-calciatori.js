// ⚽ I CALCIATORI IN CAMPO, LA STRADA C CON LE TESTE +10% (31 dic 2026, il proprietario sui fogli del 30 dic: «Facciamo C, ma con le teste ingrandite solo del
// 10%»; docs/giochi/astafanta-facce.md). Solo il DISEGNO: la testa di tre quarti e il corpo di fronte. Movimenti, posti e misure restano quelli di omino() in
// js/games/asta.js, che li chiama solo se l'interruttore CAMPO_C è acceso. Misure in «omini» (u): i piedi a 0, la spalla a -1,9, il mento a MENTO.
(function () {
  "use strict";
  var PI = Math.PI;
  function tela(w, h) { var c = document.createElement("canvas"); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  function rgb(c) { var n = parseInt(String(c).slice(1), 16) || 0; return [n >> 16, n >> 8 & 255, n & 255]; }
  function mix(c, d, k) { var a = rgb(c), b = rgb(d); return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(",") + ")"; }
  function grigio(c) { var a = rgb(c); return Math.max(a[0], a[1], a[2]) - Math.min(a[0], a[1], a[2]) < 26; }   // (i capelli grigi e bianchi: sopracciglia grigie)
  function luce(c) { var a = rgb(c); return (a[0] * 299 + a[1] * 587 + a[2] * 114) / 1000; }
  // ---------- LA TESTA DI TRE QUARTI (unità: il raggio; guarda a destra) ----------
  var ORL = -0.66;   // (dov'è l'orecchio)
  function viso(p, f) {
    var m = f === "squadrato" ? 0.1 : 0, l = f === "ovale" ? 0.06 : 0;
    p.moveTo(-0.9, -0.15); p.bezierCurveTo(-0.92, -0.78, -0.5, -1.02, 0.02, -1.02); p.bezierCurveTo(0.6, -1.02, 0.92, -0.72, 0.93, -0.16);
    p.bezierCurveTo(0.96, 0.1, 0.94, 0.32, 0.9 + m * 0.4, 0.5); p.bezierCurveTo(0.84 + m, 0.82, 0.62 + m, 1.0 + l, 0.3, 1.03 + l); p.bezierCurveTo(-0.1 - m, 1.04 + l, -0.42 - m, 0.88, -0.62 - m * 0.6, 0.52); p.bezierCurveTo(-0.8, 0.3, -0.9, 0.1, -0.9, -0.15); p.closePath();
  }
  // la calotta: hl attaccatura sulla fronte, vol volume sopra, die quanto sporge dietro, nu dove finisce sulla nuca, bas quanto scende la basetta
  function calotta(o) {
    var p = new Path2D(), v = o.vol, hl = o.hl, d = o.die == null ? 0.1 : o.die, nu = o.nu == null ? 0.42 : o.nu, bas = o.bas == null ? 0.12 : o.bas, st = o.st || 0;
    p.moveTo(-0.4, bas); p.lineTo(-0.52, bas - 0.02); p.lineTo(-0.54, -0.12); p.quadraticCurveTo(-0.66, -0.26, -0.8, -0.1); p.lineTo(-0.72, nu); p.lineTo(-0.84 - d * 0.3, nu - 0.04);
    p.bezierCurveTo(-1.02 - d, 0.05, -1.06 - d, -0.62, -0.72 - d * 0.6, -0.92 - v * 0.6); p.bezierCurveTo(-0.45, -1.1 - v, 0.0, -1.1 - v * 1.1, 0.32, -1.08 - v); p.bezierCurveTo(0.72, -1.02 - v * 0.8, 0.98 + (o.av || 0), -0.78 - v * 0.4, 0.96, -0.36);
    p.lineTo(0.88, -0.32); p.quadraticCurveTo(0.86, -hl + 0.08 - st * 0.35, 0.68, -hl - 0.02 - st * 0.35); p.quadraticCurveTo(0.5, -hl - 0.04 + st * 0.2, 0.28, -hl - 0.03 + st * 0.12); p.quadraticCurveTo(-0.02, -hl - st * 0.3, -0.18, -hl + 0.08 - st * 0.5); p.quadraticCurveTo(-0.34, -0.36, -0.38, -0.16); p.closePath(); return p;
  }
  function palle(p, l) { l.forEach(function (q) { p.moveTo(q[0] + q[2], q[1]); p.arc(q[0], q[1], q[2], 0, PI * 2); }); return p; }
  function arco(n, x, y, rx, ry, a0, a1, r) { var l = []; for (var i = 0; i < n; i++) { var a = PI * (a0 + (a1 - a0) * i / (n - 1)); l.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry, r]); } return l; }
  function ciocche(x, l, w, col) { x.save(); x.strokeStyle = col; x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = w; x.beginPath(); l.forEach(function (q) { x.moveTo(q[0], q[1]); if (q.length === 4) x.lineTo(q[2], q[3]); else x.quadraticCurveTo(q[2], q[3], q[4], q[5]); }); x.stroke(); x.restore(); }
  function trecce(x, col, l, w, segni) { ciocche(x, l, w + 0.07, "rgba(8,8,12,.55)"); ciocche(x, l, w, col); if (segni) l.forEach(function (q) { for (var i = 1; i < segni; i++) { var t = i / segni, m = 1 - t, X = m * m * q[0] + 2 * m * t * q[2] + t * t * q[4], Y = m * m * q[1] + 2 * m * t * q[3] + t * t * q[5]; ciocche(x, [[X - w * 0.42, Y - 0.02, X + w * 0.42, Y + 0.03]], 0.035, "rgba(255,255,255,.13)"); } }); }
  // i 29 tagli: d = dietro la testa, s = sopra il viso, g = i segni (ciocche scure e chiare)
  var TAGLI = {
    "corti": { c: { hl: 0.6, vol: 0.1 }, g: "su" },
    "corti col ciuffo": { c: { hl: 0.62, vol: 0.08 }, s: function (x) { x.beginPath(); x.moveTo(-0.42, -1.02); x.bezierCurveTo(-0.2, -1.4, 0.35, -1.66, 0.86, -1.5); x.bezierCurveTo(1.16, -1.38, 1.16, -1.0, 0.94, -0.62); x.quadraticCurveTo(0.72, -0.86, 0.42, -0.66); x.quadraticCurveTo(0.1, -0.86, -0.16, -0.62); x.closePath(); x.fill(); }, g: "ciuffo" },
    "sfumati alti": { c: { hl: 0.6, vol: 0.0, die: 0.0 }, a: 0.42, s: function (x) { x.beginPath(); x.moveTo(-0.78, -0.62); x.bezierCurveTo(-0.84, -1.22, -0.3, -1.36, 0.3, -1.34); x.bezierCurveTo(0.86, -1.32, 1.06, -1.02, 0.94, -0.56); x.quadraticCurveTo(0.5, -0.7, 0.1, -0.66); x.quadraticCurveTo(-0.3, -0.6, -0.78, -0.62); x.closePath(); x.fill(); }, g: "su" },
    "rasato": { c: { hl: 0.58, vol: -0.03, die: 0.0 }, a: 0.74, g: "punti" },
    "ricci corti": { c: { hl: 0.56, vol: 0.08 }, p: arco(9, 0.02, -0.42, 0.92, 0.78, 0.98, 1.98, 0.21).concat(arco(5, 0.3, -0.62, 0.5, 0.1, 1.0, 2.0, 0.13)), g: "ricci" },
    "ricci": { c: { hl: 0.52, vol: 0.16 }, p: arco(9, -0.02, -0.4, 1.02, 0.96, 0.9, 2.0, 0.3).concat(arco(5, 0.3, -0.58, 0.52, 0.1, 1.0, 2.0, 0.18), [[-0.98, 0.12, 0.22]]), g: "ricci" },
    "ricci alti": { c: { hl: 0.6, vol: 0.0, die: 0 }, a: 0.42, p: arco(6, 0.08, -0.94, 0.72, 0.34, 0.95, 2.05, 0.27).concat([[-0.3, -0.92, 0.26], [0.1, -0.94, 0.28], [0.5, -0.9, 0.26], [0.78, -0.82, 0.18]]), g: "ricci" },
    "afro": { c: { hl: 0.55, vol: 0.2 }, dp: [[-0.02, -0.46, 1.36]], p: arco(9, 0, -0.45, 1.1, 1.02, 1.0, 2.0, 0.28), g: "ricci" },
    "treccine": { c: { hl: 0.6, vol: 0.06 }, d: function (x, c) { trecce(x, c, [[-0.62, -0.3, -1.12, 0.3, -0.98, 1.12], [-0.4, -0.2, -0.86, 0.5, -0.7, 1.2]], 0.2, 6); }, g: "file" },
    "dreadlocks": { c: { hl: 0.54, vol: 0.14 }, d: function (x, c) { trecce(x, c, [[-0.5, -0.8, -1.3, 0.0, -1.14, 1.0], [-0.4, -0.5, -1.05, 0.4, -0.86, 1.2], [-0.2, -0.3, -0.7, 0.5, -0.56, 1.22]], 0.27, 5); }, s: function (x, c) { trecce(x, c, [[0.5, -1.12, 0.0, -1.3, -0.5, -0.86], [0.3, -1.0, -0.3, -1.1, -0.86, -0.5], [0.0, -0.9, -0.6, -0.9, -0.94, -0.04]], 0.24, 4); }, g: "" },
    "lunghi": { c: { hl: 0.66, vol: 0.12, bas: -0.05 }, d: function (x) { x.beginPath(); x.moveTo(0.2, -1.1); x.bezierCurveTo(-1.0, -1.3, -1.32, -0.5, -1.2, 0.3); x.bezierCurveTo(-1.16, 0.8, -1.32, 1.1, -1.24, 1.42); x.quadraticCurveTo(-0.8, 1.6, -0.36, 1.36); x.lineTo(-0.3, 0.2); x.lineTo(0.9, -0.5); x.closePath(); x.moveTo(0.7, -0.6); x.bezierCurveTo(1.08, -0.4, 1.06, 0.3, 1.1, 0.86); x.lineTo(0.8, 0.8); x.closePath(); x.fill(); }, g: "lunghi" },
    "lunghi raccolti": { c: { hl: 0.66, vol: 0.04, bas: 0 }, dp: [[-0.86, -0.98, 0.42]], g: "dietro" },
    "cresta": { c: { hl: 0.6, vol: 0, die: 0 }, a: 0.4, s: function (x) { x.beginPath(); x.moveTo(-0.72, -0.86); [[-0.66, -1.42], [-0.42, -1.2], [-0.24, -1.66], [0.0, -1.34], [0.24, -1.74], [0.44, -1.36], [0.74, -1.62], [0.88, -0.74]].forEach(function (q) { x.lineTo(q[0], q[1]); }); x.quadraticCurveTo(0.1, -0.74, -0.72, -0.86); x.fill(); }, g: "su" },
    "calvo": {},
    "riga di lato": { c: { hl: 0.62, vol: 0.08 }, s: function (x) { x.beginPath(); x.moveTo(-0.3, -1.06); x.bezierCurveTo(0.1, -1.5, 0.98, -1.44, 1.1, -0.9); x.quadraticCurveTo(1.1, -0.6, 0.96, -0.38); x.quadraticCurveTo(0.7, -0.76, -0.14, -0.68); x.closePath(); x.fill(); }, g: "lato" },
    "mossi": { c: { hl: 0.52, vol: 0.18, nu: 0.5 }, p: [[-1.0, -0.3, 0.26], [-0.98, 0.16, 0.22], [-0.82, -0.86, 0.32], [-0.36, -1.2, 0.32], [0.2, -1.3, 0.34], [0.72, -1.08, 0.34], [0.94, -0.62, 0.22], [0.5, -0.62, 0.17], [0.1, -0.6, 0.16]], g: "onde" },
    "medi": { c: { hl: 0.6, vol: 0.14, nu: 0.55, bas: 0.1 }, d: function (x) { x.beginPath(); x.ellipse(-0.74, 0.12, 0.38, 0.66, 0.14, 0, PI * 2); x.fill(); }, s: function (x) { x.beginPath(); x.moveTo(0.1, -1.18); x.bezierCurveTo(-0.7, -1.2, -1.1, -0.6, -0.92, 0.24); x.quadraticCurveTo(-0.72, 0.22, -0.56, 0.02); x.quadraticCurveTo(-0.5, -0.4, 0.1, -0.68); x.closePath(); x.fill(); }, g: "giu", orecchio: 0 },
    "spettinati": { c: { hl: 0.54, vol: 0.12 }, s: function (x) { x.beginPath(); x.moveTo(-1.0, -0.5); [[-1.2, -0.7], [-0.94, -0.86], [-0.98, -1.16], [-0.6, -1.14], [-0.42, -1.4], [-0.08, -1.24], [0.2, -1.46], [0.44, -1.24], [0.8, -1.34], [0.84, -1.0], [1.12, -0.88], [0.94, -0.5], [0.78, -0.72], [0.62, -0.4], [0.42, -0.7], [0.18, -0.44], [0.0, -0.72]].forEach(function (q) { x.lineTo(q[0], q[1]); }); x.closePath(); x.fill(); }, g: "su" },
    "codino": { c: { hl: 0.68, vol: 0.02, bas: 0 }, d: function (x, c) { trecce(x, c, [[-0.8, -0.72, -1.6, -0.5, -1.24, 0.5]], 0.36, 0); }, g: "dietro" },
    "mullet": { c: { hl: 0.6, vol: 0.12 }, d: function (x) { x.beginPath(); x.moveTo(-0.9, -0.6); x.bezierCurveTo(-1.24, 0.0, -1.1, 0.6, -1.34, 1.16); x.lineTo(-1.02, 1.06); x.lineTo(-0.86, 1.3); x.lineTo(-0.66, 1.08); x.lineTo(-0.44, 1.2); x.lineTo(-0.36, 0.3); x.closePath(); x.fill(); }, g: "su" },
    "tirati indietro": { c: { hl: 0.7, vol: 0.06, bas: 0, die: 0.16 }, g: "dietro" },
    "frangia": { c: { hl: 0.6, vol: 0.12, nu: 0.5 }, s: function (x) { x.beginPath(); x.moveTo(-0.5, -0.9); x.lineTo(-0.36, -0.28); x.lineTo(-0.12, -0.36); x.lineTo(0.08, -0.26); x.lineTo(0.32, -0.36); x.lineTo(0.54, -0.26); x.lineTo(0.76, -0.36); x.lineTo(0.95, -0.28); x.lineTo(0.9, -0.95); x.closePath(); x.fill(); }, g: "giu" },
    "a scodella": { c: { hl: 0.5, vol: 0.14 }, s: function (x) { x.beginPath(); x.moveTo(-1.12, -0.06); x.bezierCurveTo(-1.2, -1.5, 1.14, -1.5, 1.04, -0.3); x.quadraticCurveTo(0.2, -0.36, -0.5, -0.1); x.closePath(); x.fill(); }, g: "giu", orecchio: 0 },
    "stempiati": { c: { hl: 0.66, vol: 0.06, st: 0.62 }, g: "su" },
    "pelato in cima": { s: function (x) { x.beginPath(); x.moveTo(-0.42, 0.1); x.lineTo(-0.54, -0.1); x.quadraticCurveTo(-0.66, -0.26, -0.8, -0.1); x.lineTo(-0.7, 0.42); x.lineTo(-0.86, 0.38); x.bezierCurveTo(-1.12, 0.0, -1.1, -0.5, -0.9, -0.62); x.quadraticCurveTo(-0.6, -0.4, -0.4, -0.34); x.closePath(); x.fill(); }, g: "" },
    "treccine raccolte": { c: { hl: 0.6, vol: 0.02 }, dp: [[-0.98, -0.66, 0.36]], g: "file" },
    "dreadlocks raccolti": { c: { hl: 0.6, vol: 0.06 }, d: function (x, c) { trecce(x, c, [[-0.5, -0.95, -0.95, -1.75, -1.16, -1.1], [-0.4, -1.0, -0.4, -1.86, -0.86, -1.6], [-0.3, -1.0, 0.0, -1.7, 0.16, -1.42]], 0.26, 4); }, g: "file" }
  };
  TAGLI["lunghi mossi"] = { c: { hl: 0.6, vol: 0.18, bas: -0.05 }, d: function (x) { TAGLI.lunghi.d(x); palle((x.beginPath(), x), [[-1.16, 0.0, 0.2], [-1.2, 0.5, 0.2], [-1.22, 1.0, 0.24], [-0.9, 1.36, 0.24], [-0.5, 1.34, 0.2]]); x.fill(); }, g: "lunghi" };
  TAGLI["lunghi ricci"] = { c: { hl: 0.54, vol: 0.2 }, dp: [[-0.9, -0.5, 0.46], [-1.06, 0.0, 0.42], [-1.02, 0.5, 0.42], [-0.92, 0.98, 0.42], [-0.5, 1.1, 0.36], [0.94, 0.2, 0.24], [0.96, 0.6, 0.24]], p: arco(8, -0.02, -0.42, 1.0, 0.96, 1.0, 2.0, 0.3), g: "ricci" };
  function segni(x, g, ch) {   // poche ciocche grosse: si leggono anche piccole
    var sc = "rgba(0,0,0,.22)", cl = ch ? "rgba(255,255,255,.22)" : "rgba(255,255,255,.13)";
    var L = { su: [[[-0.6, -0.6, -0.5, -1.0], [-0.15, -0.72, -0.12, -1.12], [0.32, -0.7, 0.28, -1.14], [0.72, -0.62, 0.62, -1.0]], [[-0.38, -0.7, -0.32, -1.04], [0.08, -0.76, 0.08, -1.12], [0.52, -0.7, 0.46, -1.06]]],
      ciuffo: [[[-0.1, -0.7, 0.1, -1.2, 0.7, -1.4], [0.34, -0.72, 0.6, -1.1, 1.0, -1.2]], [[0.06, -0.78, 0.3, -1.2, 0.84, -1.34], [-0.34, -0.78, -0.2, -1.2, 0.2, -1.4]]],
      lato: [[[-0.1, -0.76, 0.5, -1.0, 0.98, -0.6], [-0.16, -0.96, 0.5, -1.3, 1.02, -0.86]], [[-0.12, -0.86, 0.5, -1.16, 1.02, -0.72], [-0.2, -1.06, 0.4, -1.42, 0.9, -1.12]]],
      dietro: [[[0.72, -0.76, 0.0, -1.1, -0.86, -0.7], [0.4, -0.72, -0.2, -0.9, -0.92, -0.4]], [[0.82, -0.72, 0.2, -1.2, -0.7, -0.92], [0.0, -0.62, -0.4, -0.7, -0.92, -0.22]]],
      giu: [[[-0.2, -1.1, -0.8, -0.8, -0.86, 0.1], [0.2, -1.1, 0.3, -0.8, 0.26, -0.4], [0.5, -1.0, 0.7, -0.8, 0.7, -0.4]], [[-0.1, -1.0, -0.6, -0.7, -0.66, 0.1], [0.36, -1.1, 0.5, -0.8, 0.48, -0.42]]],
      onde: [[[-0.9, -0.5, -0.7, -0.8, -0.5, -0.56], [-0.4, -0.9, -0.16, -1.2, 0.08, -0.92], [0.2, -1.0, 0.46, -1.26, 0.7, -0.92], [-1.0, 0.0, -0.8, -0.2, -0.78, 0.2]], [[-0.8, -0.84, -0.5, -1.1, -0.3, -0.84], [0.1, -1.12, 0.36, -1.36, 0.6, -1.1]]],
      lunghi: [[[0.3, -1.1, -0.9, -0.9, -0.98, 0.5], [0.3, -1.05, -0.5, -0.8, -0.66, -0.3], [-0.86, 0.5, -0.96, 0.9, -0.86, 1.36], [-0.56, 0.5, -0.66, 0.9, -0.56, 1.36], [0.4, -1.08, 0.8, -0.9, 0.88, -0.5]], [[0.2, -1.12, -0.8, -1.1, -1.08, 0.1], [-1.06, 0.4, -1.16, 0.9, -1.06, 1.36], [-0.72, 0.4, -0.8, 0.9, -0.7, 1.4]]],
      file: [[[0.86, -0.62, 0.2, -1.2, -0.86, -0.7], [0.62, -0.66, -0.1, -0.98, -0.94, -0.44], [0.3, -0.62, -0.3, -0.8, -0.94, -0.16]], [[0.74, -0.7, 0.0, -1.12, -0.92, -0.58], [0.46, -0.66, -0.2, -0.88, -0.96, -0.3]]] }[g];
    if (L) { ciocche(x, L[0], g === "file" ? 0.075 : 0.07, g === "file" ? "rgba(0,0,0,.5)" : sc); ciocche(x, L[1], g === "file" ? 0.05 : 0.06, cl); }
    if (g === "ricci") { x.save(); x.lineCap = "round"; x.lineWidth = 0.06; var i, r = 7; function rn() { r = (r * 16807) % 2147483647; return r / 2147483647; } for (i = 0; i < 46; i++) { var X = rn() * 2.7 - 1.45, Y = rn() * 2.9 - 1.75, a = rn() * PI * 2; x.strokeStyle = i % 3 ? "rgba(0,0,0,.34)" : cl; x.beginPath(); x.arc(X, Y, 0.1, a, a + PI * 1.2); x.stroke(); } x.restore(); }
  }
  function barba(x, ca) {   // la barba di tre quarti: segue la mascella, i baffi sul davanti
    var b = ca.barba, p = new Path2D(), pp = [], calvo = ca.taglio === "calvo", giu = b === "piena" ? 1.17 : 1.08;
    if (b === "piena" || b === "corta" || b === "accennata") {
      if (calvo) { p.moveTo(-0.5, 0.0); p.lineTo(-0.44, 0.0); } else { p.moveTo(-0.54, -0.08); p.lineTo(-0.4, -0.08); } p.bezierCurveTo(-0.36, 0.2, -0.22, 0.4, 0.04, 0.46); p.bezierCurveTo(0.16, 0.3, 0.3, 0.28, 0.44, 0.33); p.bezierCurveTo(0.6, 0.28, 0.74, 0.32, 0.82, 0.46); p.quadraticCurveTo(0.9, 0.4, 0.95, 0.2);
      p.bezierCurveTo(1.0, 0.5, 0.94, giu - 0.18, 0.56, giu - 0.02); p.quadraticCurveTo(0.3, giu + 0.05, 0.0, giu - 0.05); p.bezierCurveTo(-0.4, giu - 0.2, -0.68, 0.5, -0.66, 0.24); p.closePath();
    }
    if (b === "baffi" || b === "baffi e pizzetto") { p.moveTo(0.43, 0.3); p.bezierCurveTo(0.26, 0.27, 0.14, 0.34, 0.08, 0.5); p.lineTo(0.2, 0.52); p.quadraticCurveTo(0.44, 0.42, 0.68, 0.52); p.lineTo(0.79, 0.49); p.bezierCurveTo(0.72, 0.32, 0.6, 0.27, 0.43, 0.3); p.closePath(); pp.push(p); p = new Path2D(); }
    if (b === "pizzetto" || b === "baffi e pizzetto") { p.moveTo(0.18, 0.72); p.quadraticCurveTo(0.42, 0.66, 0.68, 0.72); p.bezierCurveTo(0.74, 0.96, 0.6, 1.12, 0.42, 1.12); p.bezierCurveTo(0.22, 1.12, 0.1, 0.96, 0.18, 0.72); p.closePath(); pp.push(p); p = new Path2D(); }
    if (b === "baffi e pizzetto") { p.moveTo(0.06, 0.46); p.lineTo(0.18, 0.46); p.lineTo(0.28, 0.8); p.lineTo(0.16, 0.86); p.closePath(); pp.push(p); p = new Path2D(); p.moveTo(0.8, 0.46); p.lineTo(0.7, 0.48); p.lineTo(0.6, 0.8); p.lineTo(0.7, 0.84); p.closePath(); }
    x.globalAlpha = b === "accennata" ? 0.36 : b === "corta" ? 0.82 : 0.96; x.fillStyle = ca.colBarba; pp.push(p); pp.forEach(function (q) { x.fill(q); }); x.globalAlpha = 1;
  }
  function tratti(x, ca, urla, esp, L) {   // occhi, sopracciglia, occhiali e bocca (esp: "f" contento, "s" dispiaciuto, "z" lo sforzo)
      var cap = ca.capelli; x.lineCap = "round"; x.lineJoin = "round";
      // gli occhi
      [[0.17 - 0.03 * L, 0.155 + 0.05 * L], [0.7 + 0.01 * L, 0.13 + 0.045 * L]].forEach(function (e) { x.fillStyle = "#fffdf8"; x.beginPath(); x.ellipse(e[0], 0.01 * L - 0.02, e[1], (urla ? 0.13 : esp === "s" || esp === "z" ? 0.14 : 0.165) + 0.05 * L, 0, 0, PI * 2); x.fill(); x.fillStyle = "#22130c"; x.beginPath(); x.ellipse(e[0] + 0.045 + 0.015 * L, 0, 0.095 + 0.025 * L, 0.125 + 0.035 * L, 0, 0, PI * 2); x.fill(); if (L < 0.6) x.fillStyle = "#fff"; x.beginPath(); x.arc(e[0] + 0.075, -0.05, 0.035, 0, PI * 2); x.fill(); });
      // le sopracciglia: grosse, del colore dei capelli
      x.strokeStyle = ca.taglio === "calvo" ? mix(ca.colBarba, "#000000", 0.1) : mix(luce(cap) > 150 && !grigio(cap) ? "#9b7442" : cap, "#000000", 0.18); x.lineWidth = 0.13 + 0.04 * L; x.translate(0, -0.05 * L); x.beginPath();
      if (esp === "s") { x.moveTo(-0.03, -0.2); x.quadraticCurveTo(0.16, -0.33, 0.35, -0.38); x.moveTo(0.59, -0.38); x.quadraticCurveTo(0.74, -0.33, 0.87, -0.2); }   // (dispiaciuto)
      else if (esp === "z") { x.moveTo(-0.03, -0.37); x.quadraticCurveTo(0.18, -0.33, 0.37, -0.19); x.moveTo(0.57, -0.19); x.quadraticCurveTo(0.72, -0.33, 0.87, -0.36); }   // (lo sforzo)
      else { var su = esp === "f" ? 0.07 : 0; x.moveTo(-0.02, -0.25 - su); x.quadraticCurveTo(0.16, -0.37 - su * 1.3, 0.36, -0.27 - su); x.moveTo(0.58, -0.28 - su); x.quadraticCurveTo(0.72, -0.37 - su * 1.3, 0.85, -0.27 - su); }
      x.stroke(); x.translate(0, 0.05 * L);
      if (ca.occhiali) { x.strokeStyle = "#16181e"; x.lineWidth = 0.085; x.fillStyle = "rgba(205,225,240,.25)"; [[0.18, 0.25], [0.71, 0.2]].forEach(function (e) { x.beginPath(); x.ellipse(e[0], 0.0, e[1], 0.21, 0, 0, PI * 2); x.fill(); x.stroke(); }); x.beginPath(); x.moveTo(0.43, -0.04); x.lineTo(0.51, -0.04); x.moveTo(-0.07, -0.05); x.lineTo(-0.6, -0.08); x.stroke(); }   // 👓 (gli allenatori che li portano)
      // la bocca
      if (urla) { x.fillStyle = "#5a1010"; x.beginPath(); x.moveTo(0.2, 0.5); x.quadraticCurveTo(0.46, 0.42, 0.72, 0.5); x.quadraticCurveTo(0.7, 0.86, 0.46, 0.87); x.quadraticCurveTo(0.22, 0.86, 0.2, 0.5); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.moveTo(0.23, 0.5); x.quadraticCurveTo(0.46, 0.44, 0.69, 0.5); x.lineTo(0.66, 0.59); x.quadraticCurveTo(0.46, 0.56, 0.26, 0.59); x.closePath(); x.fill(); }
      else if (esp === "f") { x.fillStyle = "#5a1010"; x.beginPath(); x.moveTo(0.18, 0.49); x.quadraticCurveTo(0.46, 0.57, 0.76, 0.47); x.quadraticCurveTo(0.7, 0.79, 0.46, 0.8); x.quadraticCurveTo(0.23, 0.79, 0.18, 0.49); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.moveTo(0.21, 0.51); x.quadraticCurveTo(0.46, 0.58, 0.73, 0.49); x.lineTo(0.69, 0.61); x.quadraticCurveTo(0.46, 0.68, 0.25, 0.62); x.closePath(); x.fill(); }   // (il sorriso)
      else if (esp === "z") { x.fillStyle = "#fff"; x.strokeStyle = "#4a1210"; x.lineWidth = 0.06; x.beginPath(); x.moveTo(0.27, 0.53); x.quadraticCurveTo(0.47, 0.49, 0.67, 0.52); x.lineTo(0.66, 0.67); x.quadraticCurveTo(0.47, 0.71, 0.28, 0.68); x.closePath(); x.fill(); x.stroke(); x.lineWidth = 0.035; x.beginPath(); x.moveTo(0.28, 0.605); x.lineTo(0.66, 0.595); x.stroke(); }   // (i denti stretti)
      else if (esp === "s") { x.strokeStyle = /piena|corta/.test(ca.barba) ? mix(ca.pelle, "#7a2a20", 0.35) : mix(ca.pelle, "#5a1a10", 0.6); x.lineWidth = 0.1; x.beginPath(); x.moveTo(0.27, 0.69); x.quadraticCurveTo(0.47, 0.53, 0.68, 0.67); x.stroke(); }
      else { var bb = /piena|corta/.test(ca.barba); x.strokeStyle = bb ? mix(ca.pelle, "#7a2a20", 0.35) : mix(ca.pelle, "#5a1a10", 0.6); x.lineWidth = bb ? 0.1 : 0.08; x.beginPath(); x.moveTo(0.26, 0.6); x.quadraticCurveTo(0.46, 0.69, 0.68, 0.58); x.stroke(); }
  }
  var VISI = {}, NV = 0;
  function visoSpr(q, ca, urla, esp) {   // ✨ (DETTAGLI) l'espressione è un'immagine piccola messa sopra la testa: cambiarla non costa ridisegnare la testa. Uguale per tutti quelli con gli stessi colori
    var k = [q.toFixed(1), ca.pelle, ca.capelli, ca.taglio === "calvo" ? ca.colBarba : "", /piena|corta/.test(ca.barba) ? 1 : 0, ca.occhiali ? 1 : 0, urla ? "u" : esp].join("|"), V = VISI[k]; if (V) return V;
    if (NV++ > 400) { VISI = {}; NV = 1; }
    var c = tela(Math.ceil(q * 1.75), Math.ceil(q * 1.55)), x = c.getContext("2d"); x.setTransform(q, 0, 0, q, q * 0.68, q * 0.58); tratti(x, ca, urla, esp, q < 34 ? Math.min(1, (34 - q) / 12) : 0); return VISI[k] = { c: c, ox: 0.68, oy: 0.58, w: c.width / q, h: c.height / q };
  }
  function testaA(R, ca, urla, esp) {   // la testa finita, guarda a destra: { c, ox, oy, S }
    var SZ = Math.ceil(R * 3.9) + 8, X = SZ * 0.54, Y = SZ * 0.51, T = TAGLI[ca.taglio] || TAGLI.corti, chiaro = luce(ca.capelli) > 95, L = R < 34 ? Math.min(1, (34 - R) / 12) : 0, pelleScura = luce(ca.pelle) < 95;
    function strato(f) { var c = tela(SZ, SZ), x = c.getContext("2d"); x.translate(X, Y); x.scale(R, R); f(x); return c; }
    function sopra(c, f) { var x = c.getContext("2d"); x.save(); x.setTransform(R, 0, 0, R, X, Y); x.globalCompositeOperation = "source-atop"; f(x); x.restore(); }
    var cap = ca.capelli, ombra = mix(ca.pelle, "#3a1206", pelleScura ? 0.42 : 0.3);
    var hb = strato(function (x) { x.fillStyle = cap; if (T.dp) { x.beginPath(); palle(x, T.dp); x.fill(); } if (T.d) T.d(x, cap); });
    sopra(hb, function (x) { segni(x, T.g === "lunghi" || T.g === "ricci" ? T.g : "", chiaro); var g = x.createLinearGradient(0, -1.2, 0, 1.4); g.addColorStop(0, "rgba(0,0,0,.05)"); g.addColorStop(1, "rgba(0,0,0,.34)"); x.fillStyle = g; x.fillRect(-2, -2, 4, 4); });
    var vi = strato(function (x) { x.fillStyle = ca.pelle; x.beginPath(); viso(x, ca.forma); x.fill(); });
    sopra(vi, function (x) {
      var g = x.createRadialGradient(0.36, -0.3, 0.1, 0.2, -0.1, 1.35); g.addColorStop(0, "rgba(255,242,224,.26)"); g.addColorStop(0.5, "rgba(255,242,224,0)"); g.addColorStop(1, "rgba(50,14,0,.3)"); x.fillStyle = g; x.fillRect(-2, -2, 4, 4);
      if (ca.taglio === "calvo" || ca.taglio === "pelato in cima") { x.fillStyle = "rgba(255,255,255,.34)"; x.beginPath(); x.ellipse(0.12, -0.72, 0.26, 0.12, -0.2, 0, PI * 2); x.fill(); x.fillStyle = "rgba(255,255,255,.1)"; x.beginPath(); x.ellipse(0.1, -0.68, 0.46, 0.24, -0.15, 0, PI * 2); x.fill(); }
      if (ca.barba !== "niente") barba(x, ca);
      // il naso
      x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = ombra; x.lineWidth = 0.085; x.beginPath(); x.moveTo(0.52, 0.0); x.quadraticCurveTo(0.7, 0.2, 0.62, 0.27); x.quadraticCurveTo(0.52, 0.31, 0.44, 0.27); x.stroke();
      if (!esp) tratti(x, ca, urla, esp, L);
    });
    var ht = strato(function (x) { x.fillStyle = cap; if (T.c) { x.globalAlpha = T.a || 1; x.fill(calotta(T.c)); x.globalAlpha = 1; } if (T.p) { x.beginPath(); palle(x, T.p); x.fill(); } if (T.s) T.s(x, cap); });
    sopra(ht, function (x) {
      segni(x, T.g, chiaro); var g = x.createLinearGradient(0, -1.5, 0, 0.4); g.addColorStop(0, "rgba(255,255,255," + (chiaro ? 0.26 : 0.17) + ")"); g.addColorStop(0.45, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(0,0,0,.3)"); x.fillStyle = g; x.fillRect(-2, -2, 4, 4);
      if (T.g !== "ricci" && T.g !== "file" && T.g && T.g !== "punti") { x.strokeStyle = chiaro ? "rgba(255,255,255,.34)" : "rgba(255,255,255,.2)"; x.lineWidth = 0.11; x.lineCap = "round"; x.beginPath(); x.arc(0.1, -0.1, 0.95, PI * 1.36, PI * 1.62); x.stroke(); }
    });
    // l'ombra dei capelli sulla fronte
    if (T.c && !T.a) { var v = vi.getContext("2d"), so = tela(SZ, SZ), s2 = so.getContext("2d"); s2.drawImage(ht, 0, 0); s2.globalCompositeOperation = "source-in"; s2.fillStyle = "#3a1206"; s2.fillRect(0, 0, SZ, SZ); v.save(); v.globalCompositeOperation = "source-atop"; v.globalAlpha = 0.26; v.drawImage(so, 0, R * 0.09); v.restore(); }
    var mossi = !!(esp && T.d), U = tela(SZ, SZ), u = U.getContext("2d"); if (!mossi) u.drawImage(hb, 0, 0); u.drawImage(vi, 0, 0); u.drawImage(ht, 0, 0);
    if (T.orecchio !== 0) { u.save(); u.setTransform(R, 0, 0, R, X, Y); u.fillStyle = ombra; u.beginPath(); u.ellipse(ORL, 0.1, 0.2, 0.27, -0.12, 0, PI * 2); u.fill(); u.fillStyle = ca.pelle; u.beginPath(); u.ellipse(ORL + 0.015, 0.09, 0.155, 0.22, -0.12, 0, PI * 2); u.fill(); u.strokeStyle = ombra; u.lineWidth = 0.06; u.lineCap = "round"; u.beginPath(); u.arc(ORL + 0.03, 0.1, 0.085, PI * 0.9, PI * 1.9); u.stroke(); u.restore(); }
    var B = bordo(U, SZ, X, Y, R, 0.075); if (mossi) B.dietro = [bordo(hb, SZ, X, Y, R, 0.075).c, hb, U]; return B;   // ✨ (i capelli lunghi a parte: si muovono)
  }
  function bordo(U, SZ, X, Y, R, k) {   // il contorno scuro che stacca dal prato
    var sg = tela(SZ, SZ), s = sg.getContext("2d"); s.drawImage(U, 0, 0); s.globalCompositeOperation = "source-in"; s.fillStyle = "#10131d"; s.fillRect(0, 0, SZ, SZ);
    var F = tela(SZ, SZ), f = F.getContext("2d"), sp = Math.max(1, R * k); f.globalAlpha = 0.72; for (var j = 0; j < 12; j++) f.drawImage(sg, Math.cos(j * PI / 6) * sp, Math.sin(j * PI / 6) * sp); f.globalAlpha = 1; f.drawImage(U, 0, 0); return { c: F, ox: X, oy: Y, S: SZ };
  }
  // ---------- IL CORPO NUOVO, DI FRONTE ----------
  function hex(c) { return /^#[0-9a-f]{6}$/i.test(c); }
  function sc(c, k) { return hex(c) ? mix(c, "#000000", 1 - k) : c; }
  var BORDO = "#16241f", TORSI = {}, NT = 0;
  function osso(x, a, b, w1, w2) {   // un pezzo di braccio o di gamba: largo w1 in a, w2 in b, tondo ai due capi
    var an = Math.atan2(b[1] - a[1], b[0] - a[0]), n = PI / 2; x.beginPath(); x.arc(a[0], a[1], w1 / 2, an + n, an - n + PI * 2); x.arc(b[0], b[1], w2 / 2, an - n, an + n); x.closePath();
  }
  function orlo(x, a, b, w1, w2, t) { x.fillStyle = BORDO; osso(x, a, b, w1 + t * 2, w2 + t * 2); x.fill(); }
  function pieno(x, a, b, w1, w2, col) { x.fillStyle = col; osso(x, a, b, w1, w2); x.fill(); }
  function pezzo(x, a, b, w1, w2, col, t) { x.fillStyle = BORDO; osso(x, a, b, w1 + t * 2, w2 + t * 2); x.fill(); x.fillStyle = col; osso(x, a, b, w1, w2); x.fill(); }
  function formaTorso(x) { x.beginPath(); x.moveTo(-0.15, -1.9); x.quadraticCurveTo(-0.33, -1.88, -0.4, -1.76); x.quadraticCurveTo(-0.38, -1.5, -0.325, -1.3); x.quadraticCurveTo(-0.3, -1.12, -0.315, -1.0); x.quadraticCurveTo(0, -0.95, 0.315, -1.0); x.quadraticCurveTo(0.3, -1.12, 0.325, -1.3); x.quadraticCurveTo(0.38, -1.5, 0.4, -1.76); x.quadraticCurveTo(0.33, -1.88, 0.15, -1.9); x.closePath(); }
  function torso(kit, num, pelle, q, dir, o) {   // la maglia pronta (righe, colletto, numero, luce): un'immagine sola per calciatore
    var k = [kit.a, kit.b, kit.righe ? 1 : 0, kit.coll, num, pelle, dir, q.toFixed(1), kit.fascia ? kit.fascia.join() : "", o.abito || "", o.maglione || "", o.tuta || "", o.det ? 1 : ""].join("|"), T = TORSI[k]; if (T) return T;
    if (NT >= 300) { Object.keys(TORSI).slice(0, 100).forEach(function (z) { delete TORSI[z]; }); NT -= 100; }   // (la memoria non cresce: via le 100 più vecchie)
    NT++;
    var c = tela(q * 1.1, q * 1.25), x = c.getContext("2d"); x.translate(c.width / 2, q * 2.08); x.scale(q, q); if (dir < 0) x.scale(-1, 1);
    x.fillStyle = BORDO; x.fillRect(-0.17, -2.06, 0.34, 0.2); x.fillStyle = sc(pelle, 0.82); x.fillRect(-0.13, -2.06, 0.26, 0.24);   // il collo
    formaTorso(x); x.lineWidth = 0.1; x.strokeStyle = BORDO; x.lineJoin = "round"; x.stroke(); x.fillStyle = kit.a; x.fill(); x.save(); x.clip();
    if (kit.righe) { x.fillStyle = kit.b; [-0.32, -0.065, 0.19].forEach(function (z) { x.fillRect(z, -2, 0.13, 1.1); }); }
    if (kit.fascia) { x.fillStyle = kit.fascia[0]; x.fillRect(-0.5, -1.64, 1, 0.13); x.fillStyle = kit.fascia[1]; x.fillRect(-0.5, -1.51, 1, 0.09); }   // 👕 la fascia del club sulle maglie fatte apposta
    if (o.abito) {   // 👔 la camicia bianca a V, la cravatta, i risvolti
      x.fillStyle = "#f4f4f4"; x.beginPath(); x.moveTo(-0.2, -1.95); x.lineTo(0.2, -1.95); x.lineTo(0, -1.36); x.closePath(); x.fill();
      x.fillStyle = o.abito; x.beginPath(); x.moveTo(-0.055, -1.9); x.lineTo(0.055, -1.9); x.lineTo(0.08, -1.5); x.lineTo(0, -1.38); x.lineTo(-0.08, -1.5); x.closePath(); x.fill();
      x.strokeStyle = "rgba(0,0,0,.45)"; x.lineWidth = 0.05; x.beginPath(); x.moveTo(-0.22, -1.93); x.lineTo(0, -1.34); x.lineTo(0.22, -1.93); x.moveTo(0, -1.34); x.lineTo(0, -0.98); x.stroke();
    }
    if (o.tuta) { x.strokeStyle = o.tuta; x.lineWidth = 0.055; x.beginPath(); x.moveTo(0, -1.8); x.lineTo(0, -0.98); x.stroke(); }   // (la zip della tuta)
    var g = x.createLinearGradient(-0.4, 0, 0.4, 0); g.addColorStop(0, "rgba(255,255,255,.2)"); g.addColorStop(0.35, "rgba(255,255,255,0)"); g.addColorStop(0.62, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.34)"); x.fillStyle = g; x.fillRect(-0.5, -2, 1, 1.1);
    if (o.det) {   // ✨ (la stoffa: le pieghe ai fianchi e sotto le braccia, la luce sulla spalla, la cucitura in fondo)
      x.lineCap = "round"; x.lineWidth = 0.05; x.strokeStyle = "rgba(0,0,0,.2)"; x.beginPath(); x.moveTo(-0.34, -1.5); x.quadraticCurveTo(-0.22, -1.42, -0.2, -1.28); x.moveTo(0.35, -1.5); x.quadraticCurveTo(0.24, -1.4, 0.23, -1.24); x.moveTo(-0.3, -1.16); x.quadraticCurveTo(-0.18, -1.1, -0.06, -1.12); x.moveTo(0.3, -1.18); x.quadraticCurveTo(0.2, -1.1, 0.1, -1.09); x.stroke();
      x.lineWidth = 0.04; x.strokeStyle = "rgba(255,255,255,.24)"; x.beginPath(); x.moveTo(-0.3, -1.46); x.quadraticCurveTo(-0.17, -1.38, -0.155, -1.26); x.moveTo(0.3, -1.45); x.quadraticCurveTo(0.2, -1.36, 0.185, -1.22); x.stroke();
      var gs = x.createRadialGradient(-0.24, -1.78, 0, -0.24, -1.78, 0.34); gs.addColorStop(0, "rgba(255,255,255,.3)"); gs.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = gs; x.fillRect(-0.5, -2, 1, 0.7);
      x.lineWidth = 0.022; x.strokeStyle = "rgba(0,0,0,.28)"; x.beginPath(); x.moveTo(-0.33, -1.045); x.quadraticCurveTo(0, -0.995, 0.33, -1.045); x.stroke();
    }
    x.fillStyle = "rgba(0,0,0,.2)"; x.beginPath(); x.ellipse(0, -1.9, 0.3, 0.12, 0, 0, PI * 2); x.fill();   // (l'ombra del mento)
    x.fillStyle = "rgba(0,0,0,.16)"; x.fillRect(-0.5, -1.07, 1, 0.12); x.restore();
    if (!o.abito) { x.fillStyle = o.maglione || sc(pelle, 0.86); x.beginPath(); x.moveTo(-0.13, -1.93); x.lineTo(0.13, -1.93); x.lineTo(0, -1.77); x.closePath(); x.fill(); }
    if (!o.abito) { x.strokeStyle = kit.coll || kit.b; x.lineWidth = 0.075; x.lineCap = "round"; x.beginPath(); x.moveTo(-0.155, -1.9); x.lineTo(0, -1.755); x.lineTo(0.155, -1.9); x.stroke(); }
    if (num != null) { var ch = hex(kit.a) && luce(kit.a) > 150, t2 = String(num); x.font = "900 " + (t2.length > 1 ? 0.47 : 0.52) + "px " + (o.det ? "'Plus Jakarta Sans'," : "") + "system-ui,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round"; x.lineWidth = kit.righe ? 0.16 : 0.11; x.strokeStyle = ch ? "rgba(255,255,255,.9)" : "rgba(10,10,16,.85)"; x.strokeText(t2, 0, -1.37); x.fillStyle = ch ? "#14141a" : "#ffffff"; x.fillText(t2, 0, -1.37); }
    return TORSI[k] = { c: c, q: q, y: 2.08 };
  }
  // 🏃 IL MOVIMENTO (31 dic 2026, il proprietario: «per curiosità si può spingere ancora di più per la grafica dei nostri calciatori in campo?», passo 1; docs/giochi/
  // astafanta-azioni.md). Solo COME si vede: posti, tempi ed esiti sono quelli della scena. Gambe con un ginocchio vero (due ossa: coscia e stinco) e piedi che
  // stanno piantati a terra anche quando il corpo si piega; la corsa ha appoggio, spinta e volo; il tiro carica, colpisce e accompagna; chi si tuffa spinge da
  // terra; chi si rialza passa dalle gambe piegate. M (lo prepara asta.js): w quanto corre, f la fase del passo (0-1), vr quanto corre su e giù per lo schermo,
  // vy se viene verso di noi (1) o va via (-1), k il calcio (-1 carica, 1 accompagna), kw quanto conta, rt il giro del corpo, su 1 se si sta rialzando, sciv 1 se
  // scivola coi piedi avanti, h quanto è alta l'anca da terra, t il respiro. Dipende solo dal tempo dell'azione: uguale su ogni telefono e nel replay
  var OSSO = 0.45, APPOGGIO = 0.36, FALCATA = 0.49;
  function fra(a, b, k) { return a + (b - a) * k; }
  function gradino(a, b, v) { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); }
  function ginocchio(H, F) {   // dove sta il ginocchio (sempre piegato in avanti); se il piede è troppo lontano la gamba si tende e il piede si avvicina
    var dx = F[0] - H[0], dy = F[1] - H[1], d = Math.sqrt(dx * dx + dy * dy) || 0.001, mx = OSSO * 2.04;
    if (d > mx) { F[0] = H[0] + dx / d * mx; F[1] = H[1] + dy / d * mx; d = mx; }
    var c = Math.min(1, d / (2 * OSSO)), an = Math.atan2(F[1] - H[1], F[0] - H[0]) - Math.acos(c); return [H[0] + Math.cos(an) * OSSO, H[1] + Math.sin(an) * OSSO];
  }
  function passo(f) {   // il giro del piede nella corsa: [avanti-indietro da 1 a -1, quanto è alto da 0 a 1]
    f -= Math.floor(f); if (f < APPOGGIO) return [1 - 2 * f / APPOGGIO, 0];
    var q = (f - APPOGGIO) / (1 - APPOGGIO); return [-Math.cos(PI * q), Math.sin(PI * Math.pow(q, 0.78))];
  }
  function gambaM(a, M, dir, F0, hh, gk, al) { var k = a > 0 ? "g1" : "g0"; return M[k] || (M[k] = gambaFai(a, M, dir, F0, hh, gk, al)); }   // (M è nuovo a ogni fotogramma: l'ombra e il corpo usano le stesse gambe, calcolate una volta)
  function gambaFai(a, M, dir, F0, hh, gk, al) {   // → { K, F } nelle misure del corpo
    var s = Math.sin(M.rt), c = Math.cos(M.rt), gi = Math.abs(s);
    function terra(wx, su) { var wy = M.h - 0.1 - su; return [(c * wx + s * wy) * dir, -s * wx + c * wy - 1.15]; }   // (un punto a terra, visto dal corpo girato)
    var H = [a * 0.155, -0.98], w = M.w, p = passo(M.f + (a > 0 ? 0 : 0.5)), lat = 1 - 0.62 * M.vr, x = p[0] * FALCATA * w;
    var largo = a * (fra(0.17, 0.05 + 0.1 * M.vr, w) + 0.13 * M.pr), F = terra(dir * (largo + x * lat), p[1] * (0.46 - 0.06 * M.vr) * w - x * 0.16 * M.vr * M.vy);
    var pianta = fra(c < 0 ? 0 : 1 - gradino(0.32, 0.66, gi), 1 - gradino(0.86, 1, gi), M.su) * (1 - Math.min(1, hh * 7));   // (quanto il piede sta a terra)
    if (pianta < 1) {   // in aria o a terra: le gambe libere, una più raccolta dell'altra
      var L = a > 0 ? [0.3, -0.42 - 0.16 * Math.min(1, hh * 3)] : [-0.1 - 0.22 * Math.min(1, hh * 3), -0.1 - 0.3 * Math.min(1, hh * 3) * (1 - gi)];
      if (M.sciv) L = a < 0 ? [fra(L[0], 0.16, M.sciv), fra(L[1], -0.08, M.sciv)] : [fra(L[0], -0.16, M.sciv), fra(L[1], -0.46, M.sciv)];   // (la scivolata: una gamba tesa verso il pallone, l'altra piegata sotto)
      if (al) L = a < 0 ? [fra(L[0], -0.2, al), fra(L[1], -0.06, al)] : [fra(L[0], 0.4, al), fra(L[1], -0.5, al)];   // (il volo del portiere: la spinta dietro, il ginocchio avanti)
      F = [fra(L[0], F[0], pianta), fra(L[1], F[1], pianta)];
    }
    if (M.kw) {   // ⚽ il tiro: la gamba va indietro col tallone alto, frusta, accompagna in alto; l'altra resta piantata
      var k = M.k, T = a > 0 ? terra(dir * 0.13, 0) : k < 0 ? [fra(0.12, -0.6, -k), fra(-0.13, -0.6, -k)] : [fra(0.12, 0.84, k), fra(-0.13, -0.62, k * k)]; F = [fra(F[0], T[0], M.kw), fra(F[1], T[1], M.kw)];
    }
    if (gk) F = [fra(F[0], -0.42 + a * 0.05, gk), fra(F[1], -0.56, gk)];
    var K = ginocchio(H, F), v = M.vr * w; if (v) { K[0] = fra(K[0], (H[0] + F[0]) / 2 + a * 0.05, v * 0.8); K[1] = fra(K[1], Math.min(K[1], (H[1] + F[1]) / 2 - 0.06), v * 0.8); }   // (di fronte il ginocchio viene verso di noi)
    if (gk) { K[0] = fra(K[0], 0.32 + a * 0.05, gk); K[1] = fra(K[1], -0.55, gk); }
    return { K: K, F: F };
  }
  function braccioM(a, M, S) {   // le braccia di chi corre, sta fermo o calcia: [gomito, mano]
    var f = 2 * PI * (M.f + (a > 0 ? 0 : 0.5)), th = -Math.cos(f) * 0.75, w = M.w, l = 1 - 0.55 * M.vr, r = Math.sin(M.t) * 0.015;
    var E = [S[0] + fra(a * 0.07, Math.sin(th) * 0.37 * l + a * 0.13, w), S[1] + fra(0.37 + r, Math.cos(th) * 0.35, w)];
    var W = [E[0] + fra(0.06 - a * 0.01, Math.sin(th + 1.5) * 0.34 * l - a * 0.09 * M.vr, w), E[1] + fra(0.32 + r, Math.cos(th + 1.5) * 0.34, w)];
    if (M.kw) {   // (le braccia fanno l'equilibrio: quella opposta avanti mentre si carica, poi si scambiano)
      var q = a > 0 ? -M.k : M.k, E2 = [S[0] + a * 0.2 + q * 0.2, S[1] + 0.22 - 0.06 * Math.abs(q)], W2 = [E2[0] + a * 0.12 + q * 0.26, E2[1] + 0.12 - 0.2 * q]; E = [fra(E[0], E2[0], M.kw), fra(E[1], E2[1], M.kw)]; W = [fra(W[0], W2[0], M.kw), fra(W[1], W2[1], M.kw)];
    }
    return [E, W];
  }
  // P: i movimenti già calcolati da omino() in asta.js (gli stessi di sempre); testa(): disegna la testa; mano(x, y): solo per le prove, dove sono i guanti
  function corpo(ctx, u, dir, kit, o, P, testa, mano) {
    var sw = P.sw, sv = P.sv, hh = P.hh, gi = P.gi, vr = P.vr, pr = P.pr, al = P.al, pg = P.pg, gk = P.gk, pelle = P.pelle, scarpa = P.scarpa, t = 0.05, x = ctx, calz = kit.calzV || kit.calz;
    var MANI = [], capo = o.capo || 0, fia = o.fianchi || 0, chino = o.chino || 0, M = P.mov || null;
    x.save(); x.scale(u, u); x.lineJoin = "round"; x.lineCap = "round"; if (o.det) { var mN = x.getTransform(); P.nitido = Math.sqrt(mN.a * mN.a + mN.b * mN.b) > 22; }
    function gamba(a) {
      var om = a > 0 ? 0.8 : 1, kc = a < 0 ? (o.calcio || 0) : 0, lv = Math.max(0, -a * sv), fx = a * 0.15 - a * sw * (1 - 0.55 * vr) + kc * 0.55, fy = -0.1 - lv * (0.25 + 0.15 * vr) - Math.abs(kc) * 0.22 - hh * 0.5;
      var mx = (a * 0.15 + fx) / 2 + lv * 0.2 + hh * 0.18 + 0.02, my = (fy - 0.92) / 2 - 0.02;
      if (pg) { mx += a * 0.16 * pg; my += 0.12 * pg; fy += 0.3 * pg; fx += a * 0.1 * pg; }
      if (al) { fx += a * 0.24 * al; fy -= 0.06 * al * (a < 0 ? 1 : 0); }
      if (gk) { var kY = -0.55; mx += (0.32 + a * 0.05 - mx) * gk; my += (kY - my) * gk; fx += (-0.42 + a * 0.05 - fx) * gk; fy += (kY - 0.01 - fy) * gk; }
      if (M) { var gm = gambaM(a, M, dir, null, hh, gk, al); mx = gm.K[0]; my = gm.K[1]; fx = gm.F[0]; fy = gm.F[1]; }
      var H = [a * 0.155, -0.98], K = [mx, my], F = [fx, fy], ca = [H[0] + (K[0] - H[0]) * 0.36, H[1] + (K[1] - H[1]) * 0.36], cs = [K[0] + (F[0] - K[0]) * 0.36, K[1] + (F[1] - K[1]) * 0.36];
      x.fillStyle = BORDO; x.beginPath(); x.ellipse(F[0] + 0.07, F[1] + 0.035, 0.235, 0.135, 0, 0, PI * 2); x.fill();
      orlo(x, H, K, 0.27, 0.2, t); orlo(x, K, F, 0.21, 0.17, t); orlo(x, H, ca, 0.33, 0.31, t);
      if (o.lunghi) { pieno(x, H, K, 0.3, 0.24, sc(o.lunghi, om)); pieno(x, K, F, 0.24, 0.21, sc(o.lunghi, om)); }   // (l'allenatore: i pantaloni lunghi)
      else {
      pieno(x, H, K, 0.27, 0.2, sc(pelle, om * 0.96)); pieno(x, K, F, 0.2, 0.15, sc(pelle, om * 0.96));
      x.fillStyle = sc(calz, om); osso(x, cs, F, 0.225, 0.165); x.fill(); x.strokeStyle = o.guanti ? "rgba(255,255,255,.5)" : (kit.coll || kit.b); x.globalAlpha = 0.8; x.lineWidth = 0.055; var an = Math.atan2(F[1] - cs[1], F[0] - cs[0]) + PI / 2; x.beginPath(); x.moveTo(cs[0] - Math.cos(an) * 0.09, cs[1] - Math.sin(an) * 0.09); x.lineTo(cs[0] + Math.cos(an) * 0.09, cs[1] + Math.sin(an) * 0.09); x.stroke(); x.globalAlpha = 1;
      }
      x.fillStyle = scarpa === "#141414" ? "#23262e" : sc(scarpa, om); x.beginPath(); x.moveTo(F[0] - 0.12, F[1] - 0.03); x.quadraticCurveTo(F[0] - 0.13, F[1] + 0.12, F[0], F[1] + 0.115); x.lineTo(F[0] + 0.2, F[1] + 0.115); x.quadraticCurveTo(F[0] + 0.29, F[1] + 0.08, F[0] + 0.2, F[1] + 0.02); x.quadraticCurveTo(F[0] + 0.12, F[1] - 0.02, F[0] + 0.08, F[1] - 0.08); x.closePath(); x.fill();
      if (o.det && !o.lunghi && P.nitido) {   // ✨ (la suola chiara, il riflesso sulla punta; la luce sulla gamba; solo quando è abbastanza grande da vedersi)
        var chiara = luce(hex(scarpa) ? scarpa : "#141414") > 150; x.lineCap = "round"; x.strokeStyle = chiara ? "rgba(20,24,34,.75)" : "rgba(255,255,255,.88)"; x.lineWidth = 0.042; x.beginPath(); x.moveTo(F[0] - 0.09, F[1] + 0.1); x.lineTo(F[0] + 0.2, F[1] + 0.1); x.stroke(); x.strokeStyle = chiara ? "rgba(20,24,34,.35)" : "rgba(255,255,255,.4)"; x.beginPath(); x.moveTo(F[0] + 0.07, F[1] - 0.015); x.quadraticCurveTo(F[0] + 0.12, F[1] + 0.025, F[0] + 0.19, F[1] + 0.045); x.stroke();
        x.strokeStyle = "rgba(255,255,255," + (a < 0 ? 0.24 : 0.1) + ")"; x.lineWidth = 0.05; x.beginPath(); x.moveTo(K[0] - 0.045, K[1] - 0.05); x.lineTo(K[0] - 0.02, K[1] + 0.03); x.moveTo(cs[0] - 0.045 + (F[0] - cs[0]) * 0.2, cs[1] + (F[1] - cs[1]) * 0.2); x.lineTo(cs[0] - 0.04 + (F[0] - cs[0]) * 0.7, cs[1] + (F[1] - cs[1]) * 0.7); x.stroke();
      }
      if (!o.lunghi) pieno(x, H, ca, 0.33, 0.31, sc(kit.pant, om));   // il pantaloncino segue la coscia
      if (o.det && !o.lunghi && P.nitido) {   // ✨ (l'orlo del pantaloncino e la piega)
        var ag = Math.atan2(ca[1] - H[1], ca[0] - H[0]), px = -Math.sin(ag), py = Math.cos(ag), qx = ca[0] + Math.cos(ag) * 0.1, qy = ca[1] + Math.sin(ag) * 0.1; x.strokeStyle = "rgba(0,0,0,.26)"; x.lineWidth = 0.03; x.beginPath(); x.moveTo(qx - px * 0.11, qy - py * 0.11); x.lineTo(qx + px * 0.11, qy + py * 0.11); x.moveTo(H[0] + a * 0.02, H[1] + 0.03); x.lineTo(H[0] + a * 0.02 + (ca[0] - H[0]) * 0.75, H[1] + 0.03 + (ca[1] - H[1]) * 0.75); x.stroke();
      }
    }
    gamba(1); gamba(-1);
    x.fillStyle = kit.pant; x.beginPath(); x.moveTo(-0.31, -1.1); x.lineTo(0.31, -1.1); x.lineTo(0.3, -0.92); x.quadraticCurveTo(0, -0.84, -0.3, -0.92); x.closePath(); x.fill();
    function guanto(M, a) { x.fillStyle = BORDO; x.beginPath(); x.arc(M[0], M[1], 0.21, 0, PI * 2); x.fill(); x.fillStyle = a > 0 ? "#e3e6ea" : "#f7f8fa"; x.beginPath(); x.arc(M[0], M[1], 0.165, 0, PI * 2); x.fill(); }
    function braccio(a) {
      var kb = o.braccia || 0, om = a > 0 ? 0.82 : 1; if (o.carta && a > 0) kb = 0;
      if (o.gl) kb = a < 0 ? o.bandiera || 0 : o.braccia || 0;   // 🚩 (il guardalinee: una mano con la bandierina, con l'altra indica)
      var su = o.carta || o.gl, hx = a * (su ? 0.42 + 0.2 * kb : 0.44 + (0.2 + 0.6 * (window.SGCalciatoriC.K - 1)) * kb), hy = -(1.12 + (su ? 1.72 : 1.22) * kb);
      if (gi) { hx += (a * (0.42 - 0.1 * kb) - hx) * gi; hy += (-(1.2 + 1.35 * kb) - hy) * gi; }
      hx += (1 - kb) * a * sw * 0.55; hy -= (1 - kb) * Math.abs(sw) * 0.32;
      if (o.ali) { hx += (a * 1.16 - hx) * o.ali; hy += (-1.8 - hy) * o.ali; }
      if (al) { hx += (a * 0.4 - hx) * al; hy += (-2.88 - hy) * al; }
      if (pr) { hx += (a * 0.66 - hx) * pr * (1 - kb); hy += (-1.42 - hy) * pr * (1 - kb); }
      if (o.punta && a > 0) { hx += (a * 1.14 - hx) * o.punta; hy += (-1.42 - hy) * o.punta; }
      if (capo) { hx += (a * 0.42 - hx) * capo; hy += (-2.76 - hy) * capo; }   // (le mani nei capelli)
      if (o.alza) { hx = a * o.alza[0]; hy = -o.alza[1]; }   // ⏱️ (il quarto uomo: le mani sul bordo di sotto del tabellone)
      var Sp = [a * 0.33, -1.73], giuB = Math.max(0, 1 - kb * 1.4) * (1 - al), E = [Sp[0] + (hx - Sp[0]) * 0.48 + a * (0.07 * giuB + 0.1 * kb * (1 - al) + 0.12 * al), Sp[1] + (hy - Sp[1]) * 0.48 + 0.02], MM = [hx, hy], M2, cm;
      if (capo) { E[0] += (a * 0.8 - E[0]) * capo; E[1] += (-2.04 - E[1]) * capo; }
      if (fia) { hx += (a * 0.37 - hx) * fia; hy += (-1.13 - hy) * fia; MM = [hx, hy]; E[0] += (a * 0.8 - E[0]) * fia; E[1] += (-1.43 - E[1]) * fia; }   // (le mani sui fianchi: i gomiti larghi)
      if (o.alza) E[0] = a * Math.max(0.62, Math.abs(E[0]));
      if (M) {   // 🏃 (le pose con le braccia restano quelle di sempre; per il resto il braccio del movimento nuovo)
        var pz = Math.min(1, Math.max(kb * 1.5, o.ali || 0, al, pr, a > 0 ? o.punta || 0 : 0, capo, fia, gi * (1 - 0.6 * Math.max(M.su, M.sciv)), o.carta || o.gl ? 1 : 0)), bm = braccioM(a, M, Sp);
        E = [fra(bm[0][0], E[0], pz), fra(bm[0][1], E[1], pz)]; M2 = [fra(bm[1][0], hx, pz), fra(bm[1][1], hy, pz)]; hx = MM[0] = M2[0]; hy = MM[1] = M2[1];
      }
      MANI.push([MM, a, om]); if (mano && o.guanti) mano(hx * u, hy * u);
      cm = [Sp[0] + (E[0] - Sp[0]) * 0.8, Sp[1] + (E[1] - Sp[1]) * 0.8];
      orlo(x, E, MM, o.maniche ? 0.23 : 0.165, o.maniche ? 0.16 : 0.125, t); orlo(x, Sp, o.guanti ? E : cm, 0.27, 0.25, t); pieno(x, E, MM, 0.165, 0.125, sc(pelle, om));
      if (o.nudo && a > 0) { x.fillStyle = BORDO; x.beginPath(); x.ellipse(hx, hy - 0.22, 0.39, 0.25, 0.5, 0, PI * 2); x.fill(); x.fillStyle = kit.a; x.beginPath(); x.ellipse(hx, hy - 0.22, 0.34, 0.2, 0.5, 0, PI * 2); x.fill(); }   // 👕 (la maglia che gira in mano)
      if (o.guanti) pieno(x, E, MM, 0.19, 0.17, sc(kit.a, om));
      else { x.fillStyle = BORDO; x.beginPath(); x.arc(MM[0], MM[1], 0.135, 0, PI * 2); x.fill(); x.fillStyle = sc(o.maniche || pelle, om); osso(x, E, MM, o.maniche ? 0.23 : 0.165, o.maniche ? 0.16 : 0.125); x.fill(); x.fillStyle = sc(pelle, om); x.beginPath(); x.arc(MM[0], MM[1], 0.09, 0, PI * 2); x.fill(); }
      if (o.guanti || o.nudo || o.maniche) pieno(x, Sp, o.guanti ? E : cm, 0.27, 0.25, o.nudo ? sc(pelle, om) : sc(kit.a, om));
      else {   // (la manica corta finisce dritta, sull'orlo: niente maglia che spunta sotto)
        var lg = Math.sqrt((cm[0] - Sp[0]) * (cm[0] - Sp[0]) + (cm[1] - Sp[1]) * (cm[1] - Sp[1])) || 1, vx = (cm[0] - Sp[0]) / lg, vy = (cm[1] - Sp[1]) / lg, c1 = [cm[0] - vx * 0.07, cm[1] - vy * 0.07];
        pieno(x, Sp, c1, 0.27, 0.25, sc(kit.a, om)); x.strokeStyle = sc(kit.a, om); x.lineWidth = 0.25; x.lineCap = "butt"; x.beginPath(); x.moveTo(c1[0], c1[1]); x.lineTo(cm[0] + vx * 0.07, cm[1] + vy * 0.07); x.stroke(); x.lineCap = "round";
      }
      if (o.guanti) guanto(MM, a);   // (sopra la manica, anche a braccio piegato)
      if (!o.guanti && !o.nudo && !o.maniche) { var ab = Math.atan2(E[1] - Sp[1], E[0] - Sp[0]) + PI / 2; x.strokeStyle = kit.coll || kit.b; x.lineWidth = 0.055; x.lineCap = "butt"; var ox = cm[0] + Math.cos(ab - PI / 2) * 0.07, oy = cm[1] + Math.sin(ab - PI / 2) * 0.07; x.beginPath(); x.moveTo(ox - Math.cos(ab) * 0.12, oy - Math.sin(ab) * 0.12); x.lineTo(ox + Math.cos(ab) * 0.12, oy + Math.sin(ab) * 0.12); x.stroke(); x.lineCap = "round"; }
      if (o.gl && a < 0) {   // 🚩 la bandierina: giù lungo la gamba, o alzata sopra la testa (a scacchi gialli e rossi)
        var kf = o.bandiera || 0, bx = hx + a * 0.1, by = hy + 0.95 * (1 - 2 * kf), cw = a * (0.24 + 0.3 * kf), c0 = kf > 0.5 ? by : by - 0.32;
        x.strokeStyle = BORDO; x.lineWidth = 0.12; x.beginPath(); x.moveTo(hx, hy); x.lineTo(bx, by); x.stroke(); x.strokeStyle = "#dcdcdc"; x.lineWidth = 0.07; x.stroke();
        x.fillStyle = "#ffd43b"; x.fillRect(Math.min(bx, bx + cw), c0, Math.abs(cw), 0.32); x.fillStyle = "#e03131"; x.beginPath(); x.moveTo(bx, c0); x.lineTo(bx + cw, c0); x.lineTo(bx, c0 + 0.32); x.closePath(); x.fill();
      }
    }
    if (M && M.busto) { x.translate(0, -1.05); x.rotate(M.busto); x.translate(0, 1.05); }   // (il busto si piega sull'anca: le gambe restano dove sono)
    braccio(1);
    if (al < 0.4 && ((o.braccia || 0) < 0.3 || o.gl) && capo < 0.4 && !o.alza) { maglia(); braccio(-1); testaQui(); } else { braccio(-1); maglia(); testaQui(); }
    if (al > 0.4 && o.guanti || capo > 0.4) MANI.forEach(function (q) {   // 🧤 (i guanti davanti alla testa: la parata si deve vedere; e le mani nei capelli)
      if (o.guanti) return guanto(q[0], q[1]);
      x.fillStyle = BORDO; x.beginPath(); x.arc(q[0][0], q[0][1], 0.145, 0, PI * 2); x.fill(); x.fillStyle = sc(pelle, q[2]); x.beginPath(); x.arc(q[0][0], q[0][1], 0.1, 0, PI * 2); x.fill();
    });
    if (o.carta && (o.braccia || 0) > 0.3) MANI.forEach(function (q) { if (q[1] > 0) return; var X = q[0][0], Y = q[0][1]; x.fillStyle = o.carta; x.fillRect(X - 0.3, Y - 0.93, 0.6, 0.85); x.lineWidth = 0.06; x.strokeStyle = "#1b1b1b"; x.strokeRect(X - 0.3, Y - 0.93, 0.6, 0.85); });   // (il cartellino davanti a tutto, grande come sempre)
    function maglia() { var m0 = x.getTransform(), s = Math.sqrt(m0.a * m0.a + m0.b * m0.b), q = Math.exp(Math.ceil(Math.log(Math.max(4, s)) / 0.22) * 0.22), T = torso(o.nudo ? { a: pelle, b: pelle, coll: pelle } : kit, o.nudo ? null : o.num, pelle, q, dir, o), w = T.c.width / q, h = T.c.height / q; x.drawImage(T.c, -w / 2, -T.y, w, h); }
    function testaQui() { x.save(); if (chino) { x.translate(0, -1.75); x.rotate(dir * 0.2 * chino); x.translate(dir * 0.03 * chino, 1.75 + 0.09 * chino); } x.scale(1 / u, 1 / u); testa(); x.restore(); }
    x.restore();
  }

  // ---------- LE MISURE DELLA TESTA ----------
  // K = quanto più grande della C del 30 dic: 1,056, cioè il 96% dell’1,1 online con la v854 (31 dic, il proprietario: «ridurre la grandezza delle facce del 4%»). Cresce dal MENTO in su: il mento resta dov'era, così non copre né il collo né il numero
  var MENTO = 1.886, ALTI = { "afro": 0.62, "cresta": 0.52, "ricci alti": 0.4, "dreadlocks raccolti": 0.62, "corti col ciuffo": 0.36, "ricci": 0.42, "lunghi ricci": 0.42, "mossi": 0.42, "spettinati": 0.28, "lunghi raccolti": 0.24 };
  function sagoma(x, o, dir, h) {
    var M = o.mov, gk = o.ginocchia || 0, al = o.allunga || 0, kb = o.braccia || 0, capo = o.capo || 0, hh = Math.max(0, h - 0.05), gi = o.giu || 0, a, i;
    function tubo(p, q, r0, r1) { var dx = q[0] - p[0], dy = q[1] - p[1], l = Math.sqrt(dx * dx + dy * dy) || 1e-6, nx = -dy / l, ny = dx / l; x.moveTo(p[0] + nx * r0, p[1] + ny * r0); x.lineTo(p[0] - nx * r0, p[1] - ny * r0); x.lineTo(q[0] - nx * r1, q[1] - ny * r1); x.lineTo(q[0] + nx * r1, q[1] + ny * r1); x.closePath(); }
    x.beginPath();
    for (i = 0; i < 2; i++) { a = i ? -1 : 1; var K, F;
      if (M) { var g = gambaM(a, M, dir, null, hh, gk, al); K = g.K; F = g.F; } else { F = [a * 0.15 - a * (o.sw || 0), -0.1 - Math.max(0, -a * (o.sv || 0)) * 0.25 - hh * 0.5]; K = [(a * 0.15 + F[0]) / 2, (F[1] - 0.92) / 2]; }
      tubo([a * 0.155, -1], K, 0.17, 0.12); tubo(K, F, 0.12, 0.09); tubo([F[0] - 0.12, F[1] + 0.04], [F[0] + 0.27, F[1] + 0.05], 0.07, 0.07);
    }
    var b = M && M.busto ? M.busto : 0, cb = Math.cos(b), sb = Math.sin(b), G = function (X, Y) { Y += 1.05; return [X * cb - Y * sb, X * sb + Y * cb - 1.05]; };   // (il busto piegato come il corpo)
    tubo(G(0, -0.95), G(0, -1.78), 0.31, 0.36);
    for (i = 0; i < 2; i++) { a = i ? -1 : 1; var S = [a * 0.33, -1.7], pz = Math.min(1, Math.max(kb * 1.5, o.ali || 0, al, o.pronto || 0, capo)), E, H = [a * (0.44 + 0.2 * kb), -(1.12 + 1.22 * kb)];
      if (o.ali) H = [fra(H[0], a * 1.16, o.ali), fra(H[1], -1.8, o.ali)]; if (al) H = [fra(H[0], a * 0.4, al), fra(H[1], -2.88, al)]; if (o.pronto) H = [fra(H[0], a * 0.66, o.pronto), fra(H[1], -1.42, o.pronto)];
      E = [(S[0] + H[0]) / 2 + a * 0.08, (S[1] + H[1]) / 2]; if (M) { var B = braccioM(a, M, S); E = [fra(B[0][0], E[0], pz), fra(B[0][1], E[1], pz)]; H = [fra(B[1][0], H[0], pz), fra(B[1][1], H[1], pz)]; }
      S = G(S[0], S[1]); E = G(E[0], E[1]); H = G(H[0], H[1]); tubo(S, E, 0.13, 0.1); tubo(E, H, 0.1, 0.1);
    }
    var tf = o.guanti ? al : 0, T = G(0, C.y(tf)), r = C.r(tf) * 0.98; tubo(G(0, -1.7), T, 0.3, 0.34); x.moveTo(T[0] + r, T[1]); x.arc(T[0], T[1], r, 0, PI * 2);
  }
  var C = window.SGCalciatoriC = { sagoma: sagoma, viso: visoSpr, K: 1.056, testa: testaA, corpo: corpo, tagli: Object.keys(TAGLI),
    r: function (tuffo) { return 0.46 * C.K * (1 - 0.1 * (tuffo || 0)); },   // il raggio
    y: function (tuffo) { return -(MENTO + 0.4738 * C.K - 0.13 * (tuffo || 0)); },   // il centro
    cima: function (taglio) { return MENTO + 0.46 * C.K * (2.2 + (ALTI[taglio] || 0.12)); } };   // il punto più alto dei capelli (lì sopra va il nome)
})();
