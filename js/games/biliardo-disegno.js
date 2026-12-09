/* =========================================================
   🎱 BILIARDO — il disegno: il tavolo viola col legno di noce (una volta sola), le palle che rotolano davvero
   (ognuna col suo orientamento: il numero gira e scompare dietro), le ombre, la mira, la stecca, la lente.
   Tutto su canvas. geo = { W: pixel per unità di tavolo, OX, OY: dove sta l'angolo (0,0) del panno, dpr }
   ========================================================= */
(function (G) {
  "use strict";
  var B = G.SGBiliardo, R = B.R, CU = B.CU, LE = B.LE;
  var ST = { panno: ["#3b2354", "#2a173e", "#13091e"], sponda: ["#352050", "#1b0e2b"] };
  var COL = { 1: "#f5c21b", 2: "#1d5ad6", 3: "#d9262f", 4: "#8f4fe0", 5: "#f2781b", 6: "#14934b", 7: "#8b1f22", 8: "#121212" };
  var AVORIO = "#f3f1ea";
  var LINEA_TOT = 0.8;   // 📏 (9 dic 2026) quanto è lunga in tutto la linea di mira «normale», dalla bianca (tavoli): vedi mira()
  function colore(n) { return n === 0 ? AVORIO : COL[n > 8 ? n - 8 : n]; }
  function rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function rnd(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  // ---------- il tavolo (si disegna una volta per misura) ----------
  function tavolo(g, geo) {
    var W = geo.W, H = 2 * W, OX = geo.OX, OY = geo.OY;
    function X(u) { return OX + u * W; } function Y(v) { return OY + v * W; }
    var c = CU * W, l = LE * W, x0 = OX - c - l, y0 = OY - c - l, w0 = W + 2 * (c + l), h0 = H + 2 * (c + l);
    g.save(); g.shadowColor = "rgba(0,0,0,.75)"; g.shadowBlur = 26; g.shadowOffsetY = 10; rr(g, x0, y0, w0, h0, l * 0.9); g.fillStyle = "#000"; g.fill(); g.restore();
    // il legno di noce, con le venature
    rr(g, x0, y0, w0, h0, l * 0.9);
    var lg = g.createLinearGradient(x0, 0, x0 + w0, 0); lg.addColorStop(0, "#4a2915"); lg.addColorStop(0.5, "#7a4a28"); lg.addColorStop(1, "#45260f"); g.fillStyle = lg; g.fill();
    g.save(); rr(g, x0, y0, w0, h0, l * 0.9); g.clip(); var r1 = rnd(7);
    for (var i = 0; i < 90; i++) {
      g.strokeStyle = "rgba(30,14,4," + (0.12 + r1() * 0.18) + ")"; g.lineWidth = 0.6 + r1(); var yy = y0 + r1() * h0, xx = x0 + r1() * w0;
      g.beginPath();
      if (r1() < 0.5) { g.moveTo(x0, yy); g.bezierCurveTo(x0 + w0 * 0.3, yy + (r1() - 0.5) * 18, x0 + w0 * 0.7, yy + (r1() - 0.5) * 18, x0 + w0, yy + (r1() - 0.5) * 10); }
      else { g.moveTo(xx, y0); g.bezierCurveTo(xx + (r1() - 0.5) * 12, y0 + h0 * 0.3, xx + (r1() - 0.5) * 12, y0 + h0 * 0.7, xx + (r1() - 0.5) * 8, y0 + h0); }
      g.stroke();
    }
    g.restore();
    rr(g, x0 + 1, y0 + 1, w0 - 2, h0 - 2, l * 0.85); g.strokeStyle = "rgba(255,210,160,.28)"; g.lineWidth = 1.2; g.stroke();
    // il panno viola (fin sotto le sponde), con la sua trama
    var px = OX - c, py = OY - c, pw = W + 2 * c, ph = H + 2 * c;
    g.fillStyle = ST.panno[2]; g.fillRect(px, py, pw, ph);
    var rg = g.createRadialGradient(OX + W / 2, OY + H * 0.48, W * 0.1, OX + W / 2, OY + H * 0.5, H * 0.62);
    rg.addColorStop(0, ST.panno[0]); rg.addColorStop(0.55, ST.panno[1]); rg.addColorStop(1, ST.panno[2]); g.fillStyle = rg; g.fillRect(px, py, pw, ph);
    var r2 = rnd(11), punti = Math.round(pw * ph / 26);
    for (var k = 0; k < punti; k++) { g.fillStyle = r2() < 0.5 ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.05)"; g.fillRect(px + r2() * pw, py + r2() * ph, 1, 1); }
    // le buche: il nero è proprio il cerchio dove la palla cade (né più grande né più piccolo); intorno, sul legno,
    // un filo d'ottone (più largo agli angoli). Le buche strette sono più piccole: il disegno segue la fisica
    B.BUCHE.forEach(function (b, n) {
      var bx = X(b.x), by = Y(b.y), br = b.r * W, ang = n !== 2 && n !== 3, ot = Math.max(1.6, l * (ang ? 0.3 : 0.17));
      g.save(); g.beginPath(); g.rect(0, 0, geo.VW || 4000, geo.VH || 4000); g.rect(OX - c, OY - c, W + 2 * c, H + 2 * c); g.clip("evenodd");   // (l'ottone solo sul legno, non sul panno della bocca)
      g.beginPath(); g.arc(bx, by, br + ot, 0, 7);
      var og = g.createLinearGradient(bx - br, by - br, bx + br, by + br); og.addColorStop(0, "#ffe7a2"); og.addColorStop(0.5, "#c99a3c"); og.addColorStop(1, "#7a5a1c"); g.fillStyle = og; g.fill();
      g.restore();
      g.beginPath(); g.arc(bx, by, br, 0, 7);
      var bg = g.createRadialGradient(bx, by, br * 0.15, bx, by, br); bg.addColorStop(0, "#000"); bg.addColorStop(0.8, "#050508"); bg.addColorStop(1, "#16161e"); g.fillStyle = bg; g.fill();
      g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 1; g.stroke();
    });
    // le sponde di gomma col panno sopra (e le ganasce che portano alle buche)
    B.SPONDE.forEach(function (q, i) {
      g.beginPath(); q.forEach(function (p, j) { j ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); }); g.closePath();
      var vert = i >= 2, gx = vert ? g.createLinearGradient(X(i < 4 ? 0 : 1), 0, X(i < 4 ? -CU : 1 + CU), 0) : g.createLinearGradient(0, Y(i === 0 ? 0 : 2), 0, Y(i === 0 ? -CU : 2 + CU));
      gx.addColorStop(0, ST.sponda[0]); gx.addColorStop(1, ST.sponda[1]); g.fillStyle = gx; g.fill();
      g.beginPath(); g.moveTo(X(q[0][0]), Y(q[0][1])); g.lineTo(X(q[1][0]), Y(q[1][1])); g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 1; g.stroke();
    });
    // le mire di madreperla sul legno
    var mire = [];
    for (var m = 1; m < 4; m++) { mire.push([m / 4, -CU - LE / 2]); mire.push([m / 4, 2 + CU + LE / 2]); }
    for (var n2 = 1; n2 < 8; n2++) if (n2 !== 4) { mire.push([-CU - LE / 2, n2 / 4]); mire.push([1 + CU + LE / 2, n2 / 4]); }
    var dm = Math.max(2, W * 0.009);
    mire.forEach(function (p) {
      var mx = X(p[0]), my = Y(p[1]);
      g.save(); g.translate(mx, my); g.rotate(Math.PI / 4); var pg = g.createLinearGradient(-dm, -dm, dm, dm); pg.addColorStop(0, "#fffaf0"); pg.addColorStop(1, "#cbbfa8"); g.fillStyle = pg; g.fillRect(-dm, -dm, 2 * dm, 2 * dm); g.restore();
    });
    // la linea di partenza e i due punti
    g.save(); g.setLineDash([2, 5]); g.strokeStyle = "rgba(255,255,255,.18)"; g.lineWidth = 1; g.beginPath(); g.moveTo(X(0), Y(B.LINEA)); g.lineTo(X(1), Y(B.LINEA)); g.stroke(); g.restore();
    [[0.5, 0.5], [0.5, 1.5]].forEach(function (p) { g.fillStyle = "rgba(255,255,255,.3)"; g.beginPath(); g.arc(X(p[0]), Y(p[1]), 1.6, 0, 7); g.fill(); });
    // la luce della lampada sopra il tavolo
    var lu = g.createRadialGradient(OX + W / 2, OY + H * 0.35, 0, OX + W / 2, OY + H * 0.35, W * 0.9);
    lu.addColorStop(0, "rgba(255,255,255,.07)"); lu.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = lu; g.fillRect(px, py, pw, ph);
  }

  // ---------- l'orientamento delle palle (matrice 3x3: dal corpo della palla al tavolo; z va dentro il tavolo) ----------
  function ruota(M, ax, ay, az, th) {   // M = Rot(asse, angolo) · M
    var c = Math.cos(th), s = Math.sin(th), t = 1 - c;
    var r = [c + ax * ax * t, ax * ay * t - az * s, ax * az * t + ay * s,
      ay * ax * t + az * s, c + ay * ay * t, ay * az * t - ax * s,
      az * ax * t - ay * s, az * ay * t + ax * s, c + az * az * t];
    var o = new Array(9);
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) o[i * 3 + j] = r[i * 3] * M[j] + r[i * 3 + 1] * M[3 + j] + r[i * 3 + 2] * M[6 + j];
    for (var k = 0; k < 9; k++) M[k] = o[k];
  }
  function orientamento(n, seme) {   // il numero verso chi guarda, un po' storto (come in un triangolo vero)
    var r = rnd(n * 7919 + (seme || 1) * 31 + 3), M = [1, 0, 0, 0, -1, 0, 0, 0, -1];
    ruota(M, 1, 0, 0, (r() - 0.5) * 0.7); ruota(M, 0, 1, 0, (r() - 0.5) * 0.7); ruota(M, 0, 0, 1, r() * Math.PI * 2);
    return M;
  }
  function rotola(M, dx, dy) {   // la palla rotola di (dx, dy) sul panno
    var d = Math.hypot(dx, dy); if (d < 1e-7) return false;
    ruota(M, dy / d, -dx / d, 0, d / R); return true;
  }

  // ---------- le palle ----------
  var CACHE = {};   // ombra, luce, fascia delle spezzate
  function sprite(k, px, fn) {
    var key = k + "|" + px; if (CACHE[key]) return CACHE[key];
    var c = document.createElement("canvas"); c.width = c.height = px; fn(c.getContext("2d"), px); CACHE[key] = c; return c;
  }
  function ombra(px) {
    return sprite("om", px, function (g, s) { var rg = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); rg.addColorStop(0, "rgba(0,0,0,.55)"); rg.addColorStop(0.55, "rgba(0,0,0,.32)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(0, 0, s, s); });
  }
  function luce(px) {   // l'ombra sui bordi della sfera e il riflesso della lampada
    return sprite("lu", px, function (g, s) {
      var r = s / 2, sh = g.createRadialGradient(r, r, r * 0.5, r, r, r * 1.02); sh.addColorStop(0, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(0,0,0,.45)"); g.fillStyle = sh; g.fillRect(0, 0, s, s);
      var hl = g.createRadialGradient(r - r * 0.36, r - r * 0.4, 0, r - r * 0.36, r - r * 0.4, r * 0.62); hl.addColorStop(0, "rgba(255,255,255,.88)"); hl.addColorStop(0.35, "rgba(255,255,255,.26)"); hl.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = hl; g.fillRect(0, 0, s, s);
      var rl = g.createRadialGradient(r + r * 0.42, r + r * 0.5, 0, r + r * 0.42, r + r * 0.5, r * 0.4); rl.addColorStop(0, "rgba(255,226,190,.22)"); rl.addColorStop(1, "rgba(255,226,190,0)"); g.fillStyle = rl; g.fillRect(0, 0, s, s);
    });
  }
  // la fascia colorata delle spezzate, pixel per pixel (cambia solo quando la palla gira)
  function fascia(stato, n, px, M) {
    var key = M.join(",") + "|" + px;
    if (stato.f && stato.fk === key) return stato.f;
    var c = stato.f || document.createElement("canvas"); if (c.width !== px) { c.width = c.height = px; stato.img = null; }
    var g = c.getContext("2d"), img = stato.img || (stato.img = g.createImageData(px, px)), d = img.data, col = rgb(colore(n)), av = rgb(AVORIO);
    var r = px / 2, X0 = M[0], X1 = M[3], X2 = M[6], LIM = 0.52, sfuma = 1.6 / r;
    for (var j = 0; j < px; j++) {
      var v = (j + 0.5 - r) / r;
      for (var i = 0; i < px; i++) {
        var u = (i + 0.5 - r) / r, q = u * u + v * v, o = (j * px + i) * 4;
        if (q > 1.05) { d[o + 3] = 0; continue; }
        var w = -Math.sqrt(Math.max(0, 1 - q)), dot = Math.abs(u * X0 + v * X1 + w * X2);
        var a = Math.max(0, Math.min(1, (dot - LIM) / sfuma + 0.5));   // 0 = colore, 1 = avorio
        d[o] = col[0] + (av[0] - col[0]) * a; d[o + 1] = col[1] + (av[1] - col[1]) * a; d[o + 2] = col[2] + (av[2] - col[2]) * a; d[o + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0); stato.f = c; stato.fk = key;
    return c;
  }
  // una palla. o = { M, alpha, scala, alone, st (cache della fascia) }
  function palla(g, geo, u, v, n, o) {
    o = o || {}; var W = geo.W, x = geo.OX + u * W, y = geo.OY + v * W, r = R * W * (o.scala || 1), dpr = geo.dpr || 1, M = o.M || [1, 0, 0, 0, -1, 0, 0, 0, -1];
    if (o.alpha != null && o.alpha <= 0.01) return;
    g.save(); if (o.alpha != null) g.globalAlpha = o.alpha;
    var so = Math.ceil(r * 2.7 * dpr); g.drawImage(ombra(so), x + r * 0.24 - r * 1.35, y + r * 0.34 - r * 1.35, r * 2.7, r * 2.7);
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip();
    if (n > 8) { var px = Math.max(8, Math.ceil(2 * r * dpr)); g.drawImage(fascia(o.st || (o.st = {}), n, px, M), x - r, y - r, 2 * r, 2 * r); }
    else { g.fillStyle = colore(n); g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    // i due tondi col numero (sulla bianca due puntini lampone): disegnati sul piano che tocca la palla in quel punto
    var zx = M[2], zy = M[5], zz = M[8], ex = M[0], ey = M[3], fx = M[1], fy = M[4];
    for (var s = -1; s <= 1; s += 2) {
      var dz = s * zz; if (dz > 0.12) continue;   // (z va dentro il tavolo: si vede quello che guarda in su)
      var cx = x + s * zx * r, cy = y + s * zy * r;
      var a = ex, b = ey; if (a * fy - b * fx < 0) { a = -a; b = -b; }   // mai il numero allo specchio
      g.save(); g.translate(cx, cy); g.transform(a, b, fx, fy, 0, 0);
      if (n === 0) { g.beginPath(); g.arc(0, 0, r * 0.13, 0, 7); g.fillStyle = "#e0225a"; g.fill(); }
      else {
        g.beginPath(); g.arc(0, 0, r * 0.47, 0, 7); g.fillStyle = "#f6f4ee"; g.fill();
        g.fillStyle = "#111"; g.font = "800 " + (r * (n > 9 ? 0.56 : 0.66)).toFixed(2) + "px 'SG Testo',system-ui,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), 0, r * 0.05);
        if (n === 6 || n === 9) g.fillRect(-r * 0.15, r * 0.33, r * 0.3, r * 0.065);   // la lineetta sotto, come sulle palle vere: il 6 e il 9 non si confondono
      }
      g.restore();
    }
    var lp = Math.ceil(2 * r * dpr); g.drawImage(luce(lp), x - r, y - r, 2 * r, 2 * r);
    g.restore();
    g.beginPath(); g.arc(x, y, Math.max(0.5, r - 0.4), 0, 7); g.strokeStyle = "rgba(255,255,255,.16)"; g.lineWidth = 0.8; g.stroke();
    if (o.alone) { g.save(); g.shadowColor = o.alone; g.shadowBlur = 14; g.strokeStyle = o.alone; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 3, 0, 7); g.stroke(); g.restore(); }
    g.restore();
  }

  // ---------- la mira ----------
  // m = { a, cx, cy, p (forza 0-1), linea: "lunga"|"normale"|"corta" }, b = le palle. Torna cosa colpisce (per la lente e la buca)
  function mira(g, geo, b, m, opz) {
    opz = opz || {};
    var W = geo.W; function X(u) { return geo.OX + u * W; } function Y(v) { return geo.OY + v * W; }
    var bb = { x: b.x.slice(), y: b.y.slice(), on: b.on.slice() }; bb.on[0] = false;
    var dx = Math.cos(m.a), dy = Math.sin(m.a), mi = B.mira(bb, m.cx, m.cy, m.a);
    var lw = opz.lw || Math.max(1, W * 0.0038);   // linee sottili e un po' trasparenti: si vedono sul panno ma non «tagliano» il tavolo (4 dic 2026)
    g.save(); g.lineCap = "round";
    g.strokeStyle = "rgba(255,255,255,.58)"; g.lineWidth = lw;
    var t0 = R * 1.1, t1 = Math.max(t0, mi.t - R);
    if (t1 > t0) { g.beginPath(); g.moveTo(X(m.cx + dx * t0), Y(m.cy + dy * t0)); g.lineTo(X(m.cx + dx * t1), Y(m.cy + dy * t1)); g.stroke(); }
    g.beginPath(); g.arc(X(mi.gx), Y(mi.gy), R * W, 0, 7); g.strokeStyle = "rgba(255,255,255,.72)"; g.lineWidth = lw * 0.9; g.stroke();
    // 📏 (9 dic 2026, «Biliardo più difficile», proposta B scelta dal proprietario) la linea «normale» ha una lunghezza IN TUTTO, come la
    // statistica «Aim» dei biliardi famosi: dalla bianca LINEA_TOT tavoli (0,8: circa 77 cm). La bianca arriva sempre alla palla fantasma;
    // quello che resta (al massimo 0,3) è per la palla colpita, la bianca dopo il colpo e il rimbalzo. Da vicino la linea c'è tutta, da
    // lontano si accorcia, e con la palla a più di 0,8 dalla bianca sparisce: si mira con la palla fantasma (e la lente)
    var resto = m.linea === "normale" ? Math.max(0, LINEA_TOT - mi.t) : 9;
    if (mi.palla < 0 && m.linea !== "corta" && mi.sponda && resto > 0.02) {   // contro la sponda: il rimbalzo, corto
      var sx = mi.gx, sy = mi.gy, rx = dx, ry = dy, Ls = Math.min(0.16, resto);
      if (sx <= R + 1e-3 || sx >= 1 - R - 1e-3) rx = -rx; if (sy <= R + 1e-3 || sy >= 2 - R - 1e-3) ry = -ry;
      g.setLineDash([3, 4]); g.strokeStyle = "rgba(255,255,255,.32)"; g.lineWidth = lw * 0.8;
      g.beginPath(); g.moveTo(X(sx), Y(sy)); g.lineTo(X(sx + rx * Ls), Y(sy + ry * Ls)); g.stroke(); g.setLineDash([]);
    }
    if (mi.palla >= 0 && m.linea !== "corta" && resto > 0.02) {
      var ox = b.x[mi.palla], oy = b.y[mi.palla], L = Math.min(0.3, resto), ex = ox + mi.ox * (R + L), ey = oy + mi.oy * (R + L);
      var s = B.strada(bb, mi.palla, ox, oy, mi.ox, mi.oy);
      if (m.linea === "lunga") { ex = s.x; ey = s.y; }
      else { var dS = Math.hypot(s.x - ox, s.y - oy); if (dS < R + L) { ex = s.x; ey = s.y; } }   // (mai oltre la sponda o la buca)
      var colP = mi.palla === 8 ? "rgba(255,210,74,.8)" : "rgba(255,255,255,.68)";
      g.strokeStyle = colP; g.lineWidth = lw;
      g.beginPath(); g.moveTo(X(ox + mi.ox * R), Y(oy + mi.oy * R)); g.lineTo(X(ex), Y(ey)); g.stroke();
      var ax = X(ex), ay = Y(ey), an = Math.atan2(mi.oy, mi.ox), fr = Math.max(4, W * 0.016);
      g.fillStyle = colP; g.beginPath(); g.moveTo(ax + Math.cos(an) * fr, ay + Math.sin(an) * fr); g.lineTo(ax + Math.cos(an + 2.5) * fr, ay + Math.sin(an + 2.5) * fr); g.lineTo(ax + Math.cos(an - 2.5) * fr, ay + Math.sin(an - 2.5) * fr); g.closePath(); g.fill();
      var Lc = Math.min(resto, 0.24 * Math.max(0.15, mi.taglio));
      g.setLineDash([4, 4]); g.strokeStyle = "rgba(255,255,255,.32)"; g.lineWidth = lw * 0.8;
      g.beginPath(); g.moveTo(X(mi.gx), Y(mi.gy)); g.lineTo(X(mi.gx + mi.px * Lc), Y(mi.gy + mi.py * Lc)); g.stroke(); g.setLineDash([]);
    }
    g.restore();
    return mi;
  }
  // la stecca, dietro la bianca: tira = quanto è tirata indietro (0-1), avanti = colpo (0-1: 1 = sulla palla)
  function stecca(g, geo, cx, cy, a, tira, opz) {
    opz = opz || {};
    var W = geo.W, bx = geo.OX + cx * W, by = geo.OY + cy * W, an = a + Math.PI, r = R * W;
    var L = W * 1.25, gap = r + 3 + tira * W * 0.26, k = W / 300;
    g.save(); g.translate(bx, by); g.rotate(an); if (opz.alpha != null) g.globalAlpha = opz.alpha;
    function w(t) { return (2.1 + t * 3.6) * Math.max(0.8, k); }
    g.save(); g.translate(6 * k, 10 * k); g.globalAlpha *= 0.35; g.fillStyle = "#000"; g.beginPath(); g.moveTo(gap, -w(0)); g.lineTo(gap + L, -w(1)); g.lineTo(gap + L, w(1)); g.lineTo(gap, w(0)); g.fill(); g.restore();
    function pezzo(a1, b1, c1, c2) {
      var wa = w(a1), wb = w(b1), gr = g.createLinearGradient(0, -wb, 0, wb); gr.addColorStop(0, c2); gr.addColorStop(0.35, c1); gr.addColorStop(0.65, c1); gr.addColorStop(1, c2);
      g.fillStyle = gr; g.beginPath(); g.moveTo(gap + a1 * L, -wa); g.lineTo(gap + b1 * L, -wb); g.lineTo(gap + b1 * L, wb); g.lineTo(gap + a1 * L, wa); g.closePath(); g.fill();
    }
    pezzo(0, 0.012, "#3b6fd6", "#20408a");            // il gesso
    pezzo(0.012, 0.04, "#f5efe0", "#bdb39d");          // la ghiera
    pezzo(0.04, 0.58, "#e3c08a", "#a7834e");           // il fusto d'acero
    pezzo(0.58, 0.6, "#e9edf5", "#8b93a6");            // il giunto
    pezzo(0.6, 1, "#5c2f15", "#2a1206");               // il calcio di noce
    [0.66, 0.9].forEach(function (t) { pezzo(t, t + 0.012, "#e6c06a", "#e6c06a"); });
    g.fillStyle = "#e6c06a";
    for (var i = 0; i < 4; i++) { var t0 = 0.7 + i * 0.045; g.beginPath(); g.moveTo(gap + t0 * L, 0); g.lineTo(gap + (t0 + 0.02) * L, -w(t0) * 0.6); g.lineTo(gap + (t0 + 0.04) * L, 0); g.lineTo(gap + (t0 + 0.02) * L, w(t0) * 0.6); g.fill(); }
    g.restore();
  }
  // le buche da chiamare (la nera): anelli tratteggiati, quella scelta d'oro
  function buche(g, geo, scelta, viva) {
    var W = geo.W;
    B.BUCHE.forEach(function (b, i) {
      var bx = geo.OX + b.x * W, by = geo.OY + b.y * W, br = b.r * W; g.save();
      if (i === scelta) { g.shadowColor = "#ffd24a"; g.shadowBlur = 16; g.strokeStyle = "#ffd24a"; g.lineWidth = 3; }
      else if (viva) { g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 1.5; g.setLineDash([3, 4]); }
      else { g.restore(); return; }
      g.beginPath(); g.arc(bx, by, br * 1.28, 0, 7); g.stroke(); g.restore();
    });
  }
  // la bianca in mano: alone e frecce
  function inMano(g, geo, x, y, t) {
    var W = geo.W, bx = geo.OX + x * W, by = geo.OY + y * W, r = R * W, k = 1 + 0.08 * Math.sin(t / 220);
    g.save(); g.fillStyle = "rgba(255,210,74,.9)";
    [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (q) {
      var d = (r + 11) * k, ax = bx + q[0] * d, ay = by + q[1] * d, an = Math.atan2(q[1], q[0]), s = 5;
      g.beginPath(); g.moveTo(ax + Math.cos(an) * s, ay + Math.sin(an) * s); g.lineTo(ax + Math.cos(an + 2.3) * s, ay + Math.sin(an + 2.3) * s); g.lineTo(ax + Math.cos(an - 2.3) * s, ay + Math.sin(an - 2.3) * s); g.fill();
    });
    g.restore();
  }
  // il panno della lente (senza legno)
  function fondoLente(g, geo, cx, cy, raggio) {
    var x = geo.OX + cx * geo.W, y = geo.OY + cy * geo.W;
    var rg = g.createRadialGradient(x, y, 0, x, y, raggio); rg.addColorStop(0, ST.panno[0]); rg.addColorStop(1, ST.panno[1]);
    g.fillStyle = rg; g.fillRect(x - raggio, y - raggio, raggio * 2, raggio * 2);
  }

  G.SGBiliardoDisegno = { tavolo: tavolo, palla: palla, mira: mira, stecca: stecca, buche: buche, inMano: inMano, fondoLente: fondoLente,
    orientamento: orientamento, rotola: rotola, colore: colore, COL: COL, ST: ST };
})(window);
