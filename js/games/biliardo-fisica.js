/* =========================================================
   🎱 BILIARDO — la fisica, le regole della palla 8 e il Bot (niente disegno: si prova anche con Node)
   Il panno è largo 1 e lungo 2 (unità = larghezza del panno, 1 unità ≈ 96,5 cm: un tavolo da 7 piedi).
   x verso destra, y verso il basso; la testa del tavolo (dove si apre) è in basso, il triangolo in alto.
   Le palle: 0 = la bianca, 1-7 piene, 8 la nera, 9-15 spezzate.
   Ogni palla ha la sua rotazione: scivola, poi rotola; il colpo sopra la fa seguire, quello sotto tornare indietro,
   l'effetto di lato cambia il rimbalzo sulle sponde. Il tiro si calcola UNA volta e diventa una «registrazione»
   (dove sta ogni palla, 30 volte al secondo): tutti i telefoni rivedono la stessa cosa.
   ========================================================= */
(function (G) {
  "use strict";

  // ---------- il tavolo ----------
  var R = 0.03;                        // raggio della palla (57 mm su 96,5 cm, un filo più grande: si vede meglio sul telefono)
  var CU = 0.034, LE = 0.052;          // spessore della sponda di gomma e del legno (per il disegno)
  // dove finisce la sponda accanto alle buche: d'angolo (bocca = BOCCA_A × √2) e di centro (bocca = 2 × BOCCA_C).
  // «normali» = d'angolo ~1,7 palle, di centro ~1,9; «strette» (da torneo) = ~1,55 e 1,7 palle.
  // 🕳️ (9 dic 2026, «Biliardo più difficile», proposta C scelta dal proprietario: «è troppo facile») buche più vere: tutta la buca (bocca,
  // buco e punto di mira) più piccola del 15%, sia le normali sia le strette (prima 0,084/0,066 e 0,0764/0,06: un tiro medio mirato bene
  // entrava 93 volte su 100). Studio: D:/SG-tavoli-prove/biliardo/STUDIO-TROPPO-FACILE.md
  var TAVOLI = { normali: { A: 0.0714, C: 0.0561 }, strette: { A: 0.0649, C: 0.051 } };
  var BOCCA_A = 0.084, BOCCA_C = 0.066, TAV = "";
  var LINEA = 1.5;                     // la linea di partenza (dietro si apre e si rimette la bianca dopo un fallo in apertura)
  var PUNTO = { x: 0.5, y: 0.5 };      // il punto del triangolo (dove sta la prima palla)
  // le buche: 0 alto sinistra, 1 alto destra, 2 centro sinistra, 3 centro destra, 4 basso sinistra, 5 basso destra.
  // r = il buco: la palla cade quando il suo centro ci entra (il nero disegnato è proprio questo). m = dove si mira (dentro la bocca)
  // le sponde: [inizio del naso, fine del naso, dietro (fine), dietro (inizio)]: il naso è la riga dove la palla rimbalza,
  // i due lati corti sono le ganasce che portano alla buca (la palla ci può «ballare» sopra e restare fuori)
  // SEG = i segmenti contro cui si rimbalza: per ogni sponda la ganascia, il naso, l'altra ganascia.
  // (Gli elenchi si riempiono di nuovo quando cambia il tavolo: chi li tiene li vede sempre aggiornati.)
  var BUCHE = [], SPONDE = [], SEG = [];
  function costruisci(A, C) {
    var sA = A / 0.084, sC = C / 0.066, c = CU;   // le buche strette: tutta la buca più piccola, nello stesso rapporto
    var bu = [
      { x: -0.014 * sA, y: -0.014 * sA, r: 0.056 * sA, m: [0.012 * sA, 0.012 * sA] }, { x: 1 + 0.014 * sA, y: -0.014 * sA, r: 0.056 * sA, m: [1 - 0.012 * sA, 0.012 * sA] },
      { x: -0.035 * sC, y: 1, r: 0.052 * sC, m: [-0.004 * sC, 1] }, { x: 1 + 0.035 * sC, y: 1, r: 0.052 * sC, m: [1 + 0.004 * sC, 1] },
      { x: -0.014 * sA, y: 2 + 0.014 * sA, r: 0.056 * sA, m: [0.012 * sA, 2 - 0.012 * sA] }, { x: 1 + 0.014 * sA, y: 2 + 0.014 * sA, r: 0.056 * sA, m: [1 - 0.012 * sA, 2 - 0.012 * sA] }
    ];
    var sp = [
      [[A, 0], [1 - A, 0], [1 - A + c * 0.7, -c], [A - c * 0.7, -c]],
      [[A, 2], [1 - A, 2], [1 - A + c * 0.7, 2 + c], [A - c * 0.7, 2 + c]],
      [[0, A], [0, 1 - C], [-c, 1 - C + c * 0.3], [-c, A - c * 0.7]],
      [[0, 1 + C], [0, 2 - A], [-c, 2 - A + c * 0.7], [-c, 1 + C - c * 0.3]],
      [[1, A], [1, 1 - C], [1 + c, 1 - C + c * 0.3], [1 + c, A - c * 0.7]],
      [[1, 1 + C], [1, 2 - A], [1 + c, 2 - A + c * 0.7], [1 + c, 1 + C - c * 0.3]]
    ];
    BUCHE.length = 0; bu.forEach(function (x) { BUCHE.push(x); });
    SPONDE.length = 0; sp.forEach(function (x) { SPONDE.push(x); });
    SEG.length = 0; SPONDE.forEach(function (q) { SEG.push([q[3], q[0]], [q[0], q[1]], [q[1], q[2]]); });
    BOCCA_A = A; BOCCA_C = C;
  }
  // il tavolo della partita: "normali" (di partenza) o "strette". Torna true se è cambiato (allora si ridisegna)
  function usaTavolo(t) {
    t = t === "strette" ? "strette" : "normali";
    if (t === TAV) return false;
    TAV = t; costruisci(TAVOLI[t].A, TAVOLI[t].C); return true;
  }
  function tavoloOra() { return TAV; }
  usaTavolo("normali");

  // ---------- la fisica (unità del tavolo, secondi) ----------
  var GR = 10.17;                      // la gravità (9,81 m/s² in unità del tavolo)
  var A_SCIVOLA = 0.13 * GR;           // attrito quando la palla scivola sul panno
  var A_ROTOLA = 0.018 * GR;           // quando rotola (il panno da biliardo è veloce)
  var A_GIRA = 14;                     // quanto rallenta l'effetto di lato (rad/s²)
  var E_PALLE = 0.95, MU_SPONDA = 0.35;
  var V_MAX = 9.2;                     // la bianca a tutta forza (un'apertura forte, circa 8 m/s)
  var EFF_MAX = 0.5;                   // fin dove si può colpire la bianca (oltre, la stecca scivola)
  var FPS = 30, DT_BASE = 1 / 240, DUR_MAX = 20;

  function eNaso(vn) { return 0.82 - 0.03 * Math.min(4, vn); }   // la sponda restituisce meno se la palla arriva forte
  function velocita(p) { p = Math.max(0, Math.min(1, +p || 0)); return V_MAX * (0.03 + 0.97 * Math.pow(p, 1.6)); }

  // lo stato delle palle: posizioni e chi è ancora sul tavolo (le velocità servono solo durante il tiro)
  function vuoto() {
    var s = { x: [], y: [], on: [] };
    for (var i = 0; i < 16; i++) { s.x.push(0); s.y.push(0); s.on.push(false); }
    return s;
  }
  function copiaB(b) { return { x: b.x.slice(), y: b.y.slice(), on: b.on.slice() }; }
  // il triangolo: la 1 davanti sul punto, la nera al centro della terza fila, una piena e una spezzata negli angoli dietro.
  // Le altre a caso (col seme: uguale su tutti i telefoni)
  function triangolo(seme) {
    var rnd = semeRnd(seme || 1), resto = [2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15];
    for (var i = resto.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = resto[i]; resto[i] = resto[j]; resto[j] = t; }
    // gli angoli dietro: una piena e una spezzata (prese dal mescolato)
    var pieneR = resto.filter(function (n) { return n < 8; }), righeR = resto.filter(function (n) { return n > 8; });
    var angA = pieneR[0], angB = righeR[0];
    if (rnd() < 0.5) { var tt = angA; angA = angB; angB = tt; }
    var altri = resto.filter(function (n) { return n !== pieneR[0] && n !== righeR[0]; });
    var file = [[1], [altri[0], altri[1]], [altri[2], 8, altri[3]], [altri[4], altri[5], altri[6], altri[7]], [angA, altri[8], altri[9], altri[10], angB]];
    var b = vuoto(), passo = 2 * R + 0.00008;
    file.forEach(function (riga, k) {
      riga.forEach(function (n, i) { b.x[n] = PUNTO.x + (i - k / 2) * passo; b.y[n] = PUNTO.y - k * passo * Math.sqrt(3) / 2; b.on[n] = true; });
    });
    b.x[0] = 0.5; b.y[0] = 1.62; b.on[0] = true;
    return b;
  }
  // la palla 9: il rombo (1-2-3-2-1) con la 1 davanti sul punto e la 9 al centro; la palla 10: il triangolo di 4 file
  // con la 1 davanti e la 10 al centro della terza fila. Le altre a caso (col seme)
  function rombo(gioco, seme) {
    var N = gioco === "10" ? 10 : 9, rnd = semeRnd(seme || 1), resto = [];
    for (var n = 2; n < N; n++) resto.push(n);
    for (var i = resto.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = resto[i]; resto[i] = resto[j]; resto[j] = t; }
    var file = N === 9 ? [[1], [resto[0], resto[1]], [resto[2], 9, resto[3]], [resto[4], resto[5]], [resto[6]]]
      : [[1], [resto[0], resto[1]], [resto[2], 10, resto[3]], [resto[4], resto[5], resto[6], resto[7]]];
    var b = vuoto(), passo = 2 * R + 0.00008;
    file.forEach(function (riga, k) {
      riga.forEach(function (n, i) { b.x[n] = PUNTO.x + (i - (riga.length - 1) / 2) * passo; b.y[n] = PUNTO.y - k * passo * Math.sqrt(3) / 2; b.on[n] = true; });
    });
    b.x[0] = 0.5; b.y[0] = 1.62; b.on[0] = true;
    return b;
  }
  function rack(reg, seme) { var g = reg && reg.gioco; return g === "9" || g === "10" ? rombo(g, seme) : triangolo(seme); }
  function semeRnd(s) { s = (Math.abs(Math.floor(s)) % 2147483646) + 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  // ---- la registrazione: 4 lettere per punto (x e y a passi di 1/1500 di panno) ----
  var LET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", QX = 1500, NX = 1800, NY = 3300;
  function codPunto(x, y) {
    var a = Math.max(0, Math.min(NX - 1, Math.round((x + 0.1) * QX))), b = Math.max(0, Math.min(NY - 1, Math.round((y + 0.1) * QX)));
    var v = a * NY + b;
    return LET[(v >> 18) & 63] + LET[(v >> 12) & 63] + LET[(v >> 6) & 63] + LET[v & 63];
  }
  function decPunto(s, k) {
    var v = (LET.indexOf(s[k]) << 18) | (LET.indexOf(s[k + 1]) << 12) | (LET.indexOf(s[k + 2]) << 6) | LET.indexOf(s[k + 3]);
    var a = Math.floor(v / NY), b = v - a * NY;
    return [a / QX - 0.1, b / QX - 0.1];
  }
  function codStato(b) { var s = ""; for (var i = 0; i < 16; i++) s += b.on[i] ? codPunto(b.x[i], b.y[i]) : "...."; return s; }
  function decStato(s) {
    var b = vuoto(); if (typeof s !== "string" || s.length < 64) return null;
    for (var i = 0; i < 16; i++) { if (s[i * 4] === ".") continue; var p = decPunto(s, i * 4); b.x[i] = p[0]; b.y[i] = p[1]; b.on[i] = true; }
    return b;
  }

  // =========================================================
  //  IL TIRO: dalla bianca colpita fino a quando tutto è fermo
  //  colpo = { a: angolo (radianti, 0 = verso destra), p: forza 0-1, ex: effetto di lato (+ = a destra), ey: (+ = sopra) }
  //  opz.reg = true: fa anche la registrazione (per animarla); se no solo il risultato (il Bot ne prova tanti)
  //  torna { b: palle alla fine, ev: [[tipo, fotogramma, i, j, forza]], fr: fotogrammi, tr: { palla: [primo fotogramma, punti] }, dur }
  //  ev: "b" palla contro palla (i, j), "c" sponda (i), "p" buca (i, buca)
  // =========================================================
  function simula(b0, colpo, opz) {
    opz = opz || {};
    var x = b0.x.slice(), y = b0.y.slice(), on = b0.on.slice(), n = 16, i, j;
    var vx = [], vy = [], wx = [], wy = [], wz = [], mosso = [];
    for (i = 0; i < n; i++) { vx.push(0); vy.push(0); wx.push(0); wy.push(0); wz.push(0); mosso.push(false); }
    // la stecca colpisce la bianca
    var v0 = velocita(colpo.p), dx = Math.cos(colpo.a), dy = Math.sin(colpo.a);
    var ex = Math.max(-EFF_MAX, Math.min(EFF_MAX, +colpo.ex || 0)), ey = Math.max(-EFF_MAX, Math.min(EFF_MAX, +colpo.ey || 0));
    var l = Math.hypot(ex, ey); if (l > EFF_MAX) { ex *= EFF_MAX / l; ey *= EFF_MAX / l; }
    vx[0] = dx * v0; vy[0] = dy * v0;
    wx[0] = 2.5 * v0 / R * ey * dy; wy[0] = -2.5 * v0 / R * ey * dx;   // sopra = rotola in avanti, sotto = all'indietro
    wz[0] = -2.5 * v0 / R * ex;                                       // a destra: rimbalza a destra sulle sponde
    mosso[0] = true;
    var ev = [], tr = {}, fr = 0, t = 0, reg = !!opz.reg, prossimo = 0;
    if (reg) { tr[0] = [0, codPunto(x[0], y[0])]; }
    function segna(k) { if (reg && !tr[k] && on[k]) tr[k] = [fr, codPunto(x[k], y[k])]; }
    function muove(k) {
      if (!on[k]) return false;
      return vx[k] || vy[k] || Math.abs(vx[k] + R * wy[k]) > 1e-9 || Math.abs(vy[k] - R * wx[k]) > 1e-9;
    }
    var finito = false, passoFr = 1 / FPS;
    while (!finito && t < DUR_MAX) {
      // quanti passettini in questo 1/240 di secondo: la palla più veloce non fa mai più di un quarto di raggio per volta
      var vm = 0;
      for (i = 0; i < n; i++) if (on[i]) { var sp = vx[i] * vx[i] + vy[i] * vy[i]; if (sp > vm) vm = sp; }
      vm = Math.sqrt(vm);
      var sub = Math.max(1, Math.ceil(vm * DT_BASE / (0.25 * R))), dt = DT_BASE / sub;
      for (var s = 0; s < sub; s++) {
        // 1) il panno: attrito, rotolamento, effetto
        for (i = 0; i < n; i++) {
          if (!on[i]) continue;
          var ux = vx[i] + R * wy[i], uy = vy[i] - R * wx[i], u = Math.hypot(ux, uy);
          if (u > 1e-4) {   // scivola
            var du = 3.5 * A_SCIVOLA * dt;
            if (u <= du) {  // si mette a rotolare: velocità che conserva la rotazione intorno al punto di contatto
              vx[i] -= ux / 3.5; vy[i] -= uy / 3.5; wx[i] = vy[i] / R; wy[i] = -vx[i] / R;
            } else {
              var kx = ux / u, ky = uy / u, a = A_SCIVOLA * dt;
              vx[i] -= kx * a; vy[i] -= ky * a;
              wx[i] += 2.5 * a * ky / R; wy[i] -= 2.5 * a * kx / R;
            }
          } else {          // rotola
            var v = Math.hypot(vx[i], vy[i]);
            if (v > 0) {
              var v2 = v - A_ROTOLA * dt * (v < 0.06 ? 2.2 : 1);   // (alla fine si ferma un po' più deciso)
              if (v2 <= 0.0015) { vx[i] = 0; vy[i] = 0; } else { vx[i] *= v2 / v; vy[i] *= v2 / v; }
            }
            wx[i] = vy[i] / R; wy[i] = -vx[i] / R;
          }
          if (wz[i]) { var dz = A_GIRA * dt; wz[i] = Math.abs(wz[i]) <= dz ? 0 : wz[i] - dz * Math.sign(wz[i]); }
          if (!vx[i] && !vy[i] && Math.hypot(wx[i], wy[i]) * R < 1e-4) { wx[i] = 0; wy[i] = 0; wz[i] = 0; }
          x[i] += vx[i] * dt; y[i] += vy[i] * dt;
        }
        // 2) palla contro palla (urto quasi elastico, senza attrito: la rotazione resta, per questo la bianca segue o torna)
        for (i = 0; i < n; i++) {
          if (!on[i]) continue;
          for (j = i + 1; j < n; j++) {
            if (!on[j]) continue;
            var ddx = x[j] - x[i], ddy = y[j] - y[i], d2 = ddx * ddx + ddy * ddy;
            if (d2 >= 4 * R * R || d2 === 0) continue;
            var d = Math.sqrt(d2), nx = ddx / d, ny = ddy / d;
            var rel = (vx[i] - vx[j]) * nx + (vy[i] - vy[j]) * ny;
            var sopra = 2 * R - d;   // si toccano: si staccano un poco
            x[i] -= nx * sopra / 2; y[i] -= ny * sopra / 2; x[j] += nx * sopra / 2; y[j] += ny * sopra / 2;
            if (rel <= 0) continue;
            var J = (1 + E_PALLE) / 2 * rel;
            vx[i] -= J * nx; vy[i] -= J * ny; vx[j] += J * nx; vy[j] += J * ny;
            if (!mosso[j]) { mosso[j] = true; segna(j); }
            if (!mosso[i]) { mosso[i] = true; segna(i); }
            ev.push(["b", fr, i, j, rel]);
          }
        }
        // 3) sponde e ganasce
        for (i = 0; i < n; i++) {
          if (!on[i]) continue;
          if (x[i] > R + 0.0001 && x[i] < 1 - R - 0.0001 && y[i] > R + 0.0001 && y[i] < 2 - R - 0.0001) continue;   // lontana dai bordi
          for (var k = 0; k < SEG.length; k++) {
            var A0 = SEG[k][0], A1 = SEG[k][1], sx = A1[0] - A0[0], sy = A1[1] - A0[1];
            var tt = ((x[i] - A0[0]) * sx + (y[i] - A0[1]) * sy) / (sx * sx + sy * sy); tt = tt < 0 ? 0 : tt > 1 ? 1 : tt;
            var px = A0[0] + sx * tt, py = A0[1] + sy * tt, qx = x[i] - px, qy = y[i] - py, q2 = qx * qx + qy * qy;
            if (q2 >= R * R || q2 === 0) continue;
            var qd = Math.sqrt(q2), mx = qx / qd, my = qy / qd;
            x[i] += mx * (R - qd); y[i] += my * (R - qd);
            var vn = vx[i] * mx + vy[i] * my;
            if (vn >= 0) continue;
            var e = eNaso(-vn), tx = -my, ty = mx;
            // il rotolamento di prima (in parte si capovolge: il naso della sponda è un po' più alto del centro della palla)
            var rx = -R * wy[i], ry = R * wx[i], rn = rx * mx + ry * my, rt = rx * tx + ry * ty;
            var slip = vx[i] * tx + vy[i] * ty - R * wz[i], Jn = (1 + e) * -vn;
            var Jt = -Math.sign(slip) * Math.min(MU_SPONDA * Jn, Math.abs(slip) / 3.5);
            vx[i] += Jn * mx + Jt * tx; vy[i] += Jn * my + Jt * ty; wz[i] -= 2.5 * Jt / R;
            rn = -0.3 * rn;
            var nrx = rn * mx + rt * tx, nry = rn * my + rt * ty; wy[i] = -nrx / R; wx[i] = nry / R;
            if (!mosso[i]) { mosso[i] = true; segna(i); }
            ev.push(["c", fr, i, 0, -vn]);
          }
        }
        // 4) le buche
        for (i = 0; i < n; i++) {
          if (!on[i]) continue;
          for (var h = 0; h < 6; h++) {
            var B = BUCHE[h], bx = x[i] - B.x, by = y[i] - B.y;
            if (bx * bx + by * by < B.r * B.r) { finisce(i, h); break; }
          }
          // (per sicurezza: una palla che fosse scappata dal tavolo va nella buca più vicina)
          if (on[i] && (x[i] < -0.07 || x[i] > 1.07 || y[i] < -0.07 || y[i] > 2.07)) finisce(i, piuVicina(x[i], y[i]));
        }
        t += dt;
      }
      // un fotogramma della registrazione ogni 1/30 di secondo
      if (t + 1e-9 >= prossimo + passoFr) {
        prossimo += passoFr; fr++;
        if (reg) for (i = 0; i < n; i++) if (tr[i] && on[i]) tr[i][1] += codPunto(x[i], y[i]);
      }
      finito = true;
      for (i = 0; i < n; i++) if (muove(i)) { finito = false; break; }
    }
    function finisce(k, buca) {
      if (reg && tr[k]) tr[k][1] += codPunto(x[k], y[k]);
      on[k] = false; vx[k] = vy[k] = wx[k] = wy[k] = wz[k] = 0;
      if (!mosso[k]) mosso[k] = true;
      ev.push(["p", fr, k, buca, 0]);
    }
    // la registrazione: via i punti uguali in fondo (la palla ferma)
    if (reg) for (var kk in tr) {
      var st = tr[kk][1];
      while (st.length >= 8 && st.slice(-4) === st.slice(-8, -4)) st = st.slice(0, -4);
      tr[kk][1] = st;
    }
    var fine = { x: x, y: y, on: on };
    for (i = 0; i < n; i++) if (!on[i]) { fine.x[i] = 0; fine.y[i] = 0; }
    return { b: fine, ev: ev, fr: fr + 1, tr: tr, dur: t };
  }
  function piuVicina(px, py) {
    var best = 0, bd = 1e9;
    BUCHE.forEach(function (B, k) { var d = Math.hypot(px - B.x, py - B.y); if (d < bd) { bd = d; best = k; } });
    return best;
  }

  // ---- la registrazione in breve, per il telefono degli altri: { s0: stato di partenza, tr, ev, fr } ----
  // (le posizioni di ogni palla che si muove, fotogramma per fotogramma; dove non c'è più punto, la palla è ferma o in buca)
  function posizioniAl(rec, f, b0) {   // le posizioni al fotogramma f (anche con la virgola: in mezzo si va dritti)
    var out = { x: b0.x.slice(), y: b0.y.slice(), on: b0.on.slice(), giu: {} };
    for (var k in rec.tr) {
      var i = +k, f0 = rec.tr[k][0], s = rec.tr[k][1], np = s.length / 4, rel = f - f0;
      if (rel < 0) continue;
      var a = Math.min(np - 1, Math.floor(rel)), c = Math.min(np - 1, a + 1), w = Math.min(1, rel - a);
      var p0 = decPunto(s, a * 4), p1 = decPunto(s, c * 4);
      out.x[i] = p0[0] + (p1[0] - p0[0]) * w; out.y[i] = p0[1] + (p1[1] - p0[1]) * w;
    }
    (rec.ev || []).forEach(function (e) { if (e[0] === "p" && e[1] <= f) { out.on[e[2]] = false; out.giu[e[2]] = { buca: e[3], da: f - e[1] }; } });
    return out;
  }

  // =========================================================
  //  LA MIRA: dove va la bianca, la palla fantasma, dove vanno le palle dopo il colpo (solo geometria, per le linee)
  // =========================================================
  function mira(b, cx, cy, a) {
    var dx = Math.cos(a), dy = Math.sin(a), best = 1e9, palla = -1;
    for (var i = 1; i < 16; i++) {
      if (!b.on[i]) continue;
      var fx = cx - b.x[i], fy = cy - b.y[i], bb = fx * dx + fy * dy, cc = fx * fx + fy * fy - 4 * R * R, dis = bb * bb - cc;
      if (dis > 0) { var t = -bb - Math.sqrt(dis); if (t > 0 && t < best) { best = t; palla = i; } }
    }
    var sp = sponda(cx, cy, dx, dy);
    if (palla < 0 || sp.t < best) return { palla: -1, gx: cx + dx * sp.t, gy: cy + dy * sp.t, t: sp.t, sponda: sp };
    var gx = cx + dx * best, gy = cy + dy * best, ox = b.x[palla] - gx, oy = b.y[palla] - gy, ol = Math.hypot(ox, oy);
    ox /= ol; oy /= ol;
    var px = -oy, py = ox; if (px * dx + py * dy < 0) { px = -px; py = -py; }
    var cosT = Math.abs(ox * dx + oy * dy);
    return { palla: palla, gx: gx, gy: gy, t: best, ox: ox, oy: oy, px: px, py: py, taglio: Math.sqrt(Math.max(0, 1 - cosT * cosT)), pieno: cosT };
  }
  // fin dove arriva un raggio prima del naso di una sponda (per una palla: R dal bordo)
  function sponda(cx, cy, dx, dy) {
    var tt = [];
    if (dx > 1e-9) tt.push((1 - R - cx) / dx); if (dx < -1e-9) tt.push((R - cx) / dx);
    if (dy > 1e-9) tt.push((2 - R - cy) / dy); if (dy < -1e-9) tt.push((R - cy) / dy);
    var t = Math.max(0, Math.min.apply(null, tt.length ? tt : [0]));
    return { t: t, x: cx + dx * t, y: cy + dy * t };
  }
  // la strada di una palla fino alla sponda o a una buca (per la linea «lunga»)
  function strada(b, palla, sx, sy, dx, dy) {
    var sp = sponda(sx, sy, dx, dy), ex = sp.x, ey = sp.y, buca = -1;
    for (var k = 0; k < 6; k++) {
      var B = BUCHE[k], fx = sx - B.x, fy = sy - B.y, bb = fx * dx + fy * dy, cc = fx * fx + fy * fy - B.r * B.r, dis = bb * bb - cc;
      if (dis > 0) { var t = -bb - Math.sqrt(dis); if (t > -0.01 && t < sp.t + 0.08) { ex = sx + dx * Math.max(0, t); ey = sy + dy * Math.max(0, t); buca = k; sp.t = t; } }
    }
    return { x: ex, y: ey, buca: buca };
  }

  // la bianca si può mettere qui? (palla in mano: ovunque o dietro la linea)
  function postoBuono(b, px, py, dove) {
    if (px < R + 0.002 || px > 1 - R - 0.002 || py < R + 0.002 || py > 2 - R - 0.002) return false;
    if (dove === "linea" && py < LINEA + 0.002) return false;
    for (var i = 1; i < 16; i++) if (b.on[i] && Math.hypot(b.x[i] - px, b.y[i] - py) < 2 * R + 0.002) return false;
    for (var k = 0; k < 6; k++) if (Math.hypot(BUCHE[k].x - px, BUCHE[k].y - py) < BUCHE[k].r + R * 0.6) return false;
    return true;
  }
  // il posto buono più vicino a quello voluto (per il dito che trascina e per rimettere le palle)
  function postoVicino(b, px, py, dove) {
    px = Math.max(R + 0.003, Math.min(1 - R - 0.003, px)); py = Math.max((dove === "linea" ? LINEA + 0.003 : R + 0.003), Math.min(2 - R - 0.003, py));
    if (postoBuono(b, px, py, dove)) return [px, py];
    for (var rr = 0.01; rr < 0.6; rr += 0.01) for (var a = 0; a < 24; a++) {
      var qx = px + Math.cos(a * Math.PI / 12) * rr, qy = py + Math.sin(a * Math.PI / 12) * rr;
      if (postoBuono(b, qx, qy, dove)) return [qx, qy];
    }
    return [0.5, 1.6];
  }
  // una palla sul punto del triangolo (se è occupato, un po' più su, verso la sponda di fondo):
  // la nera in apertura, la 9 o la 10 che entrano e non valgono
  function rimettiSulPunto(b, n) {
    b.on[n] = true;
    for (var d = 0; d < 0.45; d += 0.004) {
      var py = PUNTO.y - d, ok = true;
      for (var i = 0; i < 16; i++) if (i !== n && b.on[i] && Math.hypot(b.x[i] - PUNTO.x, b.y[i] - py) < 2 * R + 0.001) { ok = false; break; }
      if (ok) { b.x[n] = PUNTO.x; b.y[n] = py; return; }
    }
    var p = postoVicino(b, PUNTO.x, PUNTO.y + 0.1, "ovunque"); b.x[n] = p[0]; b.y[n] = p[1];
  }
  function rimettiNera(b) { rimettiSulPunto(b, 8); }

  // =========================================================
  //  LE REGOLE: palla 8 (ufficiale come la federazione mondiale, da bar, all'inglese), palla 9, palla 10. Rese semplici
  // =========================================================
  // reg = { gioco: "8" | "9" | "10", stile: "ufficiale" | "bar" | "inglese" (solo palla 8), buche: "normali" | "strette",
  //         nera: "chiamata" | "libera", sponda: true/false, partite: 1 | 3, linea, tempo }
  function regoleDa(imp) {
    imp = imp || {};
    var gioco = String(imp.gioco) === "9" || String(imp.gioco) === "10" ? String(imp.gioco) : "8";
    var stile = gioco === "8" && (imp.stile === "bar" || imp.stile === "inglese") ? imp.stile : "ufficiale";
    var r = { gioco: gioco, stile: stile, buche: imp.buche === "strette" ? "strette" : "normali",
      nera: imp.nera === "libera" ? "libera" : "chiamata", sponda: imp.sponda !== false, partite: +imp.partite === 3 ? 3 : 1,
      linea: imp.linea === "lunga" || imp.linea === "corta" ? imp.linea : "normale", tempo: [0, 30, 45, 60].indexOf(+imp.tempo) >= 0 ? +imp.tempo : 45 };
    if (stile === "bar") { r.nera = "libera"; r.sponda = false; }   // al bar: la nera in qualsiasi buca, niente regola della sponda
    if (stile === "inglese") r.sponda = false;                       // all'inglese: niente regola della sponda
    return r;
  }
  function giocoDi(P) { var g = P && P.reg && P.reg.gioco; return g === "9" || g === "10" ? g : "8"; }
  function stileDi(P) { var s = P && P.reg && P.reg.stile; return giocoDi(P) === "8" && (s === "bar" || s === "inglese") ? s : "ufficiale"; }
  function ultimaDi(P) { var g = giocoDi(P); return g === "10" ? 10 : g === "9" ? 9 : 8; }   // la palla che fa vincere
  var PIENE = [1, 2, 3, 4, 5, 6, 7], RIGHE = [9, 10, 11, 12, 13, 14, 15];
  function gruppo(g) { return g === "p" ? PIENE : g === "s" ? RIGHE : []; }
  function nomeGruppo(g) { return g === "p" ? "piene" : g === "s" ? "spezzate" : ""; }
  function piuBassa(b) { for (var n = 1; n < 16; n++) if (b.on[n]) return n; return 0; }
  function nuovaPartita(reg, apre, seme) {
    return { b: rack(reg, seme), turno: apre, apre: apre, gruppi: [null, null], mano: "linea", apertura: true, fase: "gioco", vincitore: null, motivo: "",
      n: 0, msg: { k: 0, testo: "", tipo: "" }, vinte: [0, 0], partitaN: 1, reg: reg, seme: seme || 1, stat: [statVuota(), statVuota()], colpo: null, tiri: 1, libero: false };
  }
  function statVuota() { return { imbucate: 0, sponde: 0, combo: 0, falli: 0, serie: 0, serieMax: 0, aperturaDentro: 0 }; }
  // palla 8: le palle che ha da imbucare (il suo gruppo; col tavolo aperto tutte tranne la nera; finite le sue, la nera)
  function mie(P, q) {
    var g = P.gruppi[q];
    if (!g) return [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15].filter(function (n) { return P.b.on[n]; });
    var r = gruppo(g).filter(function (n) { return P.b.on[n]; });
    return r.length ? r : [8];
  }
  // le palle che si possono colpire per prime (prima del tiro)
  function legali(P, q) {
    if (giocoDi(P) !== "8") { var low = piuBassa(P.b); return low ? [low] : []; }   // palla 9 e 10: sempre la più bassa (anche in apertura)
    if (P.apertura) return null;   // in apertura qualunque
    if (P.libero) { var tutte = []; for (var n = 1; n < 16; n++) if (P.b.on[n]) tutte.push(n); return tutte; }   // all'inglese, il tiro libero
    return mie(P, q);
  }
  function tocca8(P, q) { if (giocoDi(P) !== "8" || P.apertura) return false; var l = mie(P, q); return l.length === 1 && l[0] === 8; }
  // bisogna dire la buca? (la nera chiamata; nella palla 10 ogni tiro dopo l'apertura)
  function serveChiamata(P, q) {
    var g = giocoDi(P);
    if (g === "10") return !P.apertura;
    if (g === "8") return !!(P.reg && P.reg.nera === "chiamata" && tocca8(P, q));
    return false;
  }
  // cosa è successo nel tiro, dagli eventi
  function leggi(ev) {
    var primo = null, iPrimo = -1, imbucate = [], sponda = false, bianca = false, nera = null, toccate = {}, sponde = {}, daAltra = {};
    for (var k = 0; k < ev.length; k++) {
      var e = ev[k];
      if (e[0] === "b") {
        if (primo == null && (e[2] === 0 || e[3] === 0)) { primo = e[2] === 0 ? e[3] : e[2]; iPrimo = k; }
        if (e[2] !== 0 && e[3] !== 0) { daAltra[e[2]] = 1; daAltra[e[3]] = 1; }
        toccate[e[2]] = 1; toccate[e[3]] = 1;
      } else if (e[0] === "c") {
        if (iPrimo >= 0) sponda = true;
        sponde[e[2]] = (sponde[e[2]] || 0) + 1;
      } else if (e[0] === "p") {
        if (e[2] === 0) bianca = true; else imbucate.push([e[2], e[3], !!sponde[e[2]], !!daAltra[e[2]] && e[2] !== primo]);
        if (e[2] === 8) nera = e[3];
      }
    }
    var spondaAp = 0; for (var s in sponde) if (+s !== 0) spondaAp++;
    return { primo: primo, imbucate: imbucate, sponda: sponda || imbucate.length > 0, bianca: bianca, nera: nera, spondeApertura: spondaAp };
  }
  function la(n) { return (n === 8 || n === 11 ? "l'" : "la ") + n; }   // (l'8, l'11, la 3)
  function elenco(l) { return l.length > 1 ? l.slice(0, -1).map(la).join(", ") + " e " + la(l[l.length - 1]) : la(l[0]); }
  // dopo un fallo: a chi tocca, dove va la bianca e, all'inglese, i due tiri
  function dopoFallo(P, altro, bianca, apertura) {
    var st = stileDi(P); P.turno = altro;
    if (st === "inglese") { P.tiri = 2; P.libero = true; P.mano = bianca || apertura ? "linea" : null; }
    else { P.tiri = 1; P.libero = false; P.mano = apertura || st === "bar" ? "linea" : "ovunque"; }
  }
  function testoFallo(P, nomeA) {
    if (P.tiri === 2) return "✌️ Due tiri a " + nomeA + (P.mano === "linea" ? ", la bianca sotto la linea" : "");
    return P.mano === "linea" ? "✋ " + nomeA + " mette la bianca sotto la linea" : "✋ Palla in mano a " + nomeA;
  }
  // applica il tiro alla partita: P cambia. Torna cosa è successo (per le scritte e i suoni)
  // colpo = { buca: la buca chiamata (la nera, o nella palla 10 ogni tiro) }; nomi = [nome 0, nome 1]
  function applica(P, rec, colpo, nomi) { return giocoDi(P) === "8" ? applica8(P, rec, colpo, nomi) : applicaN(P, rec, colpo, nomi); }
  function applica8(P, rec, colpo, nomi) {
    var q = P.turno, altro = 1 - q, L = leggi(rec.ev), nome = nomi[q], nomeA = nomi[altro];
    var prima = legali(P, q), eraApertura = P.apertura, era8 = tocca8(P, q), st = P.stat[q];
    P.b = copiaB(rec.b); P.n++; P.libero = false;   // (il tiro libero vale solo per il primo dei due tiri)
    var fallo = null, continua = false, fine = null, testo = "", tipo = "info", gruppoNuovo = null;
    var mieImb = L.imbucate.filter(function (x) { return x[0] !== 8; });
    if (eraApertura) {
      P.apertura = false;
      if (L.bianca) fallo = "la bianca è in buca";
      else if (L.primo == null) fallo = "la bianca non ha toccato il triangolo";
      if (L.nera != null) rimettiNera(P.b);   // la nera in apertura torna sul suo punto: non si vince e non si perde
      if (!fallo && L.imbucate.length) { continua = true; st.aperturaDentro++; }
      if (fallo) { dopoFallo(P, altro, L.bianca, true); testo = "🟥 Fallo in apertura: " + fallo + " · " + testoFallo(P, nomeA); tipo = "fallo"; }
      else if (continua) testo = (L.nera != null ? "🎱 La nera in apertura torna al suo posto · " : "") + "Dentro in apertura! " + nome + " tira ancora (il tavolo è aperto)";
      else { P.turno = altro; P.mano = null; P.tiri = 1; testo = "Niente in buca: tocca a " + nomeA; }
    } else {
      if (L.bianca) fallo = "la bianca è in buca";
      else if (L.primo == null) fallo = "la bianca non ha toccato nessuna palla";
      else if (prima.indexOf(L.primo) < 0) fallo = L.primo === 8 ? "ha colpito prima la nera" : (P.gruppi[q] ? "ha colpito prima una palla di " + nomeA : "ha colpito prima la nera");
      else if (P.reg.sponda && !L.sponda) fallo = "dopo il colpo nessuna palla ha toccato una sponda";
      if (L.nera != null) {
        if (!era8) fine = { vince: altro, motivo: nome + " ha imbucato la nera prima del tempo" };
        else if (fallo) fine = { vince: altro, motivo: "nera in buca, ma " + (fallo === "la bianca è in buca" ? "anche la bianca" : "con un fallo") };
        else if (P.reg.nera === "chiamata" && colpo && colpo.buca != null && +colpo.buca !== L.nera) fine = { vince: altro, motivo: nome + " ha imbucato la nera nella buca sbagliata" };
        else fine = { vince: q, motivo: nome + " imbuca la nera" };
      }
      if (!fine) {
        if (fallo) {
          st.falli++; st.serie = 0; dopoFallo(P, altro, L.bianca, false);
          testo = "🟥 Fallo di " + nome + ": " + fallo + " · " + testoFallo(P, nomeA); tipo = "fallo";
        } else {
          if (!P.gruppi[q] && mieImb.length) {   // il tavolo aperto: la prima palla imbucata decide
            var g = mieImb[0][0] < 8 ? "p" : "s"; P.gruppi[q] = g; P.gruppi[altro] = g === "p" ? "s" : "p"; gruppoNuovo = g;
          }
          var mieP = P.gruppi[q] ? mieImb.filter(function (x) { return gruppo(P.gruppi[q]).indexOf(x[0]) >= 0; }) : [];
          continua = mieP.length > 0;
          if (continua) {
            st.imbucate += mieP.length; st.serie += mieP.length; st.serieMax = Math.max(st.serieMax, st.serie);
            mieP.forEach(function (x) { if (x[2]) st.sponde++; if (x[3]) st.combo++; });
            testo = (gruppoNuovo ? "🎯 " + nome + " prende le " + nomeGruppo(gruppoNuovo) + "! " : "") + "Dentro " + elenco(mieP.map(function (x) { return x[0]; })) + "! " +
              (tocca8(P, q) ? "Ora la nera" : nome + " tira ancora");
            tipo = "dentro";
          } else {
            st.serie = 0; P.mano = null;
            var nulla = mieImb.length ? "Dentro solo palle di " + nomeA : "Niente in buca";
            if ((P.tiri || 1) > 1) { P.tiri = 1; testo = nulla + " · ✌️ " + nome + " ha ancora un tiro"; }   // all'inglese: il secondo dei due tiri
            else { P.turno = altro; P.tiri = 1; testo = nulla + ": tocca a " + nomeA; }
          }
        }
      }
    }
    return chiudiTiro(P, q, L, fallo, fine, continua, testo, tipo, gruppoNuovo, nomi, L.imbucate);
  }
  // palla 9 e palla 10: si colpisce sempre prima la più bassa; vince chi imbuca bene la 9 (o la 10, nella buca chiamata)
  function applicaN(P, rec, colpo, nomi) {
    var gi = giocoDi(P), N = gi === "10" ? 10 : 9, q = P.turno, altro = 1 - q, L = leggi(rec.ev), nome = nomi[q], nomeA = nomi[altro];
    var basso = piuBassa(P.b), eraApertura = P.apertura, st = P.stat[q];
    P.b = copiaB(rec.b); P.n++; P.apertura = false; P.libero = false; P.tiri = 1;
    var fallo = null, continua = false, fine = null, testo = "", tipo = "info", torna = false;
    if (L.bianca) fallo = "la bianca è in buca";
    else if (L.primo == null) fallo = eraApertura ? "la bianca non ha toccato " + (N === 9 ? "il rombo" : "il triangolo") : "la bianca non ha toccato nessuna palla";
    else if (L.primo !== basso) fallo = "ha colpito prima " + la(L.primo) + " e non " + la(basso);
    else if (!eraApertura && P.reg.sponda && !L.sponda) fallo = "dopo il colpo nessuna palla ha toccato una sponda";
    // le palle che valgono: tutte (palla 9, e l'apertura della 10); nella palla 10 solo quelle nella buca chiamata
    var chiamata = gi === "10" && !eraApertura ? (colpo && colpo.buca != null ? +colpo.buca : -1) : null;
    var dentro = L.imbucate.map(function (x) { return x[0]; });
    var buoneX = chiamata == null ? L.imbucate : L.imbucate.filter(function (x) { return x[1] === chiamata; });
    var buone = buoneX.map(function (x) { return x[0]; });
    if (dentro.indexOf(N) >= 0) {
      if (!fallo && buone.indexOf(N) >= 0 && !(gi === "10" && eraApertura)) fine = { vince: q, motivo: nome + " imbuca la " + N };
      else { rimettiSulPunto(P.b, N); torna = true; }   // la 9 col fallo, la 10 in apertura o fuori dalla buca chiamata: torna sul punto
    }
    var valide = buoneX.filter(function (x) { return x[0] !== N; });
    if (!fine) {
      if (fallo) {
        st.falli++; st.serie = 0; P.turno = altro; P.mano = "ovunque";
        testo = "🟥 " + (eraApertura ? "Fallo in apertura" : "Fallo di " + nome) + ": " + fallo + " · ✋ Palla in mano a " + nomeA; tipo = "fallo";
      } else if (valide.length) {
        continua = true; if (eraApertura) st.aperturaDentro++;
        st.imbucate += valide.length; st.serie += valide.length; st.serieMax = Math.max(st.serieMax, st.serie);
        valide.forEach(function (x) { if (x[2]) st.sponde++; if (x[3]) st.combo++; });
        testo = "Dentro " + elenco(valide.map(function (x) { return x[0]; })) + "! " + nome + " tira ancora"; tipo = "dentro";
      } else {
        st.serie = 0; P.turno = altro; P.mano = null;
        testo = (dentro.length && chiamata != null ? "Dentro, ma non nella buca chiamata" : "Niente in buca") + ": tocca a " + nomeA;
      }
      if (torna) testo += " · " + (N === 9 ? "🟡" : "🔵") + " La " + N + " torna al suo posto";
    }
    return chiudiTiro(P, q, L, fallo, fine, continua, testo, tipo, null, nomi, fine ? L.imbucate : valide);
  }
  // la parte uguale per tutti i giochi: la bianca che torna, il voto del colpo, la fine della partita, la scritta
  function chiudiTiro(P, q, L, fallo, fine, continua, testo, tipo, gruppoNuovo, nomi, belle) {
    if (!P.b.on[0] && !fine) {   // la bianca torna (la mette chi tira): intanto nel posto libero più vicino al suo punto, mai sopra un'altra palla
      var pv = postoVicino(P.b, 0.5, 1.62, "linea"); P.b.x[0] = pv[0]; P.b.y[0] = pv[1]; P.b.on[0] = true; if (!P.mano) P.mano = "ovunque";
    }
    if (continua && !fallo) P.mano = null;
    var esito = { fallo: fallo, continua: continua, gruppo: gruppoNuovo, imbucate: L.imbucate.map(function (x) { return x[0]; }), bianca: L.bianca, fine: null };
    // il colpo più bello della partita (per il replay alla fine)
    var voto = 0;
    if (!fallo && (!fine || fine.vince === q)) {
      belle.forEach(function (x) { voto += 3; if (x[2]) voto += 4; if (x[3]) voto += 3; });
      if (fine) voto += 4;
      if (belle.length >= 2) voto += 3;
    }
    esito.voto = voto;
    if (fine) {
      P.vinte[fine.vince]++;
      var basta = P.reg.partite !== 3 || P.vinte[fine.vince] >= 2;
      esito.fine = { vince: fine.vince, motivo: fine.motivo, basta: basta };
      testo = (fine.vince === q ? "🏆 " + fine.motivo + " e vince" : "💀 " + fine.motivo + ": vince " + nomi[fine.vince]) + (P.reg.partite === 3 ? " (" + P.vinte[0] + "–" + P.vinte[1] + ")" : "") + "!";
      tipo = fine.vince === q ? "vince" : "perde";
      if (basta) { P.fase = "fine"; P.vincitore = fine.vince; P.motivo = fine.motivo; }
      else { P.fase = "pausa"; P.motivo = fine.motivo; P.vincePausa = fine.vince; }
    }
    P.msg = { k: P.n, testo: testo, tipo: tipo };
    if (P.fase === "gioco") P.chiamata = null;
    return esito;
  }
  // la partita dopo (al meglio di 3): nuovo triangolo, apre l'altro
  function prossimaPartita(P) {
    P.partitaN++; P.apre = 1 - P.apre; P.turno = P.apre; P.b = rack(P.reg, P.seme + P.partitaN * 7919);
    P.gruppi = [null, null]; P.mano = "linea"; P.apertura = true; P.fase = "gioco"; P.motivo = ""; P.vincePausa = null; P.tiri = 1; P.libero = false;
    P.msg = { k: P.n, testo: "🎱 Partita " + P.partitaN + " · apre l'altro", tipo: "info" };
  }
  // tempo scaduto: è fallo
  function tempoScaduto(P, nomi) {
    var q = P.turno; P.n++; P.stat[q].serie = 0;
    if (P.apertura) { P.turno = 1 - q; P.mano = "linea"; P.tiri = 1; P.libero = false; }
    else if (giocoDi(P) !== "8") { P.turno = 1 - q; P.mano = "ovunque"; P.tiri = 1; P.libero = false; }
    else dopoFallo(P, 1 - q, false, false);
    P.msg = { k: P.n, testo: "⏰ Tempo scaduto per " + nomi[q] + " · " + testoFallo(P, nomi[1 - q]), tipo: "fallo" };
  }

  // ---- la partita in breve (per la ripresa e per la copia) ----
  function esporta(P) {
    return { b: codStato(P.b), turno: P.turno, apre: P.apre, gruppi: P.gruppi, mano: P.mano, apertura: P.apertura, fase: P.fase, vincitore: P.vincitore, motivo: P.motivo,
      n: P.n, msg: P.msg, vinte: P.vinte, partitaN: P.partitaN, reg: P.reg, seme: P.seme, stat: P.stat, vincePausa: P.vincePausa == null ? null : P.vincePausa, tiri: P.tiri || 1, libero: !!P.libero };
  }
  function importa(o) {
    var reg = o.reg || regoleDa({}), b = decStato(o.b) || rack(reg, 1);
    return { b: b, turno: o.turno | 0, apre: o.apre | 0, gruppi: o.gruppi || [null, null], mano: o.mano || null, apertura: !!o.apertura, fase: o.fase || "gioco",
      vincitore: o.vincitore == null ? null : o.vincitore, motivo: o.motivo || "", n: o.n | 0, msg: o.msg || { k: 0, testo: "", tipo: "" },
      vinte: o.vinte || [0, 0], partitaN: o.partitaN || 1, reg: reg, seme: o.seme || 1, stat: o.stat || [statVuota(), statVuota()], colpo: null, vincePausa: o.vincePausa == null ? null : o.vincePausa,
      tiri: o.tiri === 2 ? 2 : 1, libero: !!o.libero };
  }

  // =========================================================
  //  IL BOT: prova i tiri con la stessa fisica e sceglie. Pensa a pezzetti (lo schermo non si blocca)
  //  liv: "facile" | "medio" | "difficile". fatto({ a, p, ex, ey, cx, cy, buca })
  // =========================================================
  // 🎯 (9 dic 2026, buche più vere) la mano più ferma: con le buche più piccole del 15% il Bot sbagliava di più (medio da 54 a 43 tiri buoni su 100); la mira è ritarata perché ogni livello resti bravo come prima. Misure: D:/SG-biliardo-prove/difficile/misura-3.txt
  var LIV = {
    facile: { mira: 0.0135, forza: 0.12, cand: 3, tiri: 2, spin: false, pos: 0, sbaglia: 0.3 },
    medio: { mira: 0.0045, forza: 0.06, cand: 6, tiri: 3, spin: false, pos: 0.4, sbaglia: 0.08 },
    difficile: { mira: 0.0012, forza: 0.025, cand: 10, tiri: 5, spin: true, pos: 1, sbaglia: 0 }
  };
  function angolo(dx, dy) { return Math.atan2(dy, dx); }
  function liberoSeg(b, ax, ay, bx2, by2, salta, raggio) {   // nessuna palla vicino al segmento (tranne quelle da saltare)
    var sx = bx2 - ax, sy = by2 - ay, l2 = sx * sx + sy * sy || 1e-9;
    for (var i = 0; i < 16; i++) {
      if (!b.on[i] || salta.indexOf(i) >= 0) continue;
      var t = ((b.x[i] - ax) * sx + (b.y[i] - ay) * sy) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
      var px = ax + sx * t, py = ay + sy * t;
      if (Math.hypot(b.x[i] - px, b.y[i] - py) < raggio) return false;
    }
    return true;
  }
  // i tiri possibili per imbucare: palla, buca, quanto è facile
  function candidati(b, cx, cy, palle) {
    var out = [];
    palle.forEach(function (n) {
      if (!b.on[n]) return;
      for (var k = 0; k < 6; k++) {
        var M = BUCHE[k].m, ux = M[0] - b.x[n], uy = M[1] - b.y[n], ul = Math.hypot(ux, uy); ux /= ul; uy /= ul;
        // le buche di centro non si prendono troppo di sbieco
        if (k === 2 || k === 3) { var nx = k === 2 ? -1 : 1; if (ux * nx < 0.42) continue; }
        var gx = b.x[n] - ux * 2 * R, gy = b.y[n] - uy * 2 * R;
        if (gx < R * 0.8 || gx > 1 - R * 0.8 || gy < R * 0.8 || gy > 2 - R * 0.8) continue;
        var dx = gx - cx, dy = gy - cy, dl = Math.hypot(dx, dy); if (dl < 1e-6) continue;
        var cos = (dx * ux + dy * uy) / dl; if (cos < 0.26) continue;   // taglio troppo sottile (più di 75°)
        if (!liberoSeg(b, cx, cy, gx, gy, [0, n], 2 * R - 0.002)) continue;
        if (!liberoSeg(b, b.x[n], b.y[n], M[0], M[1], [0, n], 2 * R - 0.004)) continue;
        var diff = dl * 0.8 + ul * 1.1 + (1 - cos) * 2.6 + (k === 2 || k === 3 ? 0.15 : 0);
        out.push({ n: n, k: k, a: angolo(dx, dy), dl: dl, ul: ul, cos: cos, diff: diff });
      }
    });
    out.sort(function (a, b2) { return a.diff - b2.diff; });
    return out;
  }
  // quanto è buona la posizione per chi tira dopo: il tiro più facile che resta (più basso = meglio)
  function facilita(b, cx, cy, palle) {
    var c = candidati(b, cx, cy, palle); return c.length ? c[0].diff : 6;
  }
  function sceltaBot(P, q, liv, fatto, nomi) {
    usaTavolo(P.reg && P.reg.buche);   // (le buche della partita: normali o strette)
    var gi = giocoDi(P), N = ultimaDi(P), L = LIV[liv] || LIV.medio, b = P.b, mano = P.mano, lav = [], best = null, finito = false;
    var pal = legali(P, q), mie8 = tocca8(P, q);
    var bersagli = gi === "8" ? mie(P, q) : pal;   // dove si prova a imbucare (col tiro libero all'inglese si colpisce di tutto, ma si imbucano le proprie)
    var altro = 1 - q, suoi = P.gruppi[altro] ? gruppo(P.gruppi[altro]) : null;
    function tieni(c, voto) { if (!best || voto > best.voto) best = { c: c, voto: voto }; }
    // apertura: dalla linea, contro la prima palla, forte
    if (P.apertura) {
      var cx0 = 0.5 + (Math.random() - 0.5) * 0.25, cy0 = 1.6 + Math.random() * 0.08, ax = PUNTO.x - cx0 + (Math.random() - 0.5) * 0.01, ay = PUNTO.y - cy0;
      return setTimeout(function () { fatto(rumore({ a: angolo(ax, ay), p: liv === "facile" ? 0.82 : 0.95, ex: 0, ey: -0.12, cx: cx0, cy: cy0 }, L)); }, 0);
    }
    // dove mettere la bianca (palla in mano): dietro un tiro dritto e facile
    var posti = [];
    if (mano) {
      var visti = {};
      bersagli.forEach(function (n) {
        if (!b.on[n]) return;
        for (var k = 0; k < 6; k++) {
          var M = BUCHE[k].m, ux = M[0] - b.x[n], uy = M[1] - b.y[n], ul = Math.hypot(ux, uy); ux /= ul; uy /= ul;
          if ((k === 2 || k === 3) && ux * (k === 2 ? -1 : 1) < 0.5) continue;
          if (!liberoSeg(b, b.x[n], b.y[n], M[0], M[1], [0, n], 2 * R - 0.004)) continue;
          [0.22, 0.32, 0.45].forEach(function (dd) {
            [0, 0.18, -0.18].forEach(function (rot) {
              var c = Math.cos(rot), s = Math.sin(rot), vx = ux * c - uy * s, vy = ux * s + uy * c;
              var px = b.x[n] - ux * 2 * R - vx * dd, py = b.y[n] - uy * 2 * R - vy * dd;
              var kk = Math.round(px * 50) + "," + Math.round(py * 50);
              if (visti[kk] || !postoBuono(b, px, py, mano)) return; visti[kk] = 1;
              posti.push([px, py]);
            });
          });
        }
      });
      if (!posti.length) { var pv = postoVicino(b, 0.5, mano === "linea" ? 1.7 : 1.0, mano); posti.push(pv); }
      posti = posti.slice(0, 18);
    } else posti.push([b.x[0], b.y[0]]);
    // i tiri da provare
    posti.forEach(function (pp) {
      var b1 = copiaB(b); b1.x[0] = pp[0]; b1.y[0] = pp[1]; b1.on[0] = true;
      candidati(b1, pp[0], pp[1], bersagli).slice(0, mano ? 2 : L.cand).forEach(function (c) {
        var forze = forzePer(c, L.tiri), effetti = L.spin ? [[0, 0], [0, 0.3], [0, -0.3]] : [[0, 0]];
        forze.forEach(function (f) { effetti.forEach(function (e) { lav.push({ b: b1, c: { a: c.a, p: f, ex: e[0], ey: e[1], cx: pp[0], cy: pp[1], buca: c.k }, cand: c }); }); });
      });
    });
    // se non c'è niente da imbucare: colpire bene una palla giusta (e lasciare difficile all'altro)
    var difesa = [];
    function aggiungiDifese() {
      var cx = mano ? posti[0][0] : b.x[0], cy = mano ? posti[0][1] : b.y[0];
      (gi === "8" ? bersagli : pal).forEach(function (n) {
        if (!b.on[n]) return;
        var a0 = angolo(b.x[n] - cx, b.y[n] - cy);
        [-0.04, 0, 0.04].forEach(function (da) { [0.25, 0.45, 0.7].forEach(function (f) { difesa.push({ b: b, c: { a: a0 + da, p: f, ex: 0, ey: 0, cx: cx, cy: cy }, cand: null }); }); });
      });
      for (var g2 = 0; g2 < 36; g2++) difesa.push({ b: b, c: { a: g2 * Math.PI / 18, p: 0.55, ex: 0, ey: 0, cx: cx, cy: cy }, cand: null });
    }
    if (!lav.length) aggiungiDifese();
    var coda = lav.length ? lav : difesa, k = 0, giroDifesa = !lav.length;
    function valuta(w) {
      var b1 = copiaB(w.b); b1.x[0] = w.c.cx; b1.y[0] = w.c.cy; b1.on[0] = true;
      var r = simula(b1, w.c), Lx = leggi(r.ev), voto = 0;
      var fallo = Lx.bianca || Lx.primo == null || pal.indexOf(Lx.primo) < 0 || (P.reg.sponda && !Lx.sponda);
      if (gi !== "8") {   // palla 9 e 10
        var buone = (gi === "10" ? Lx.imbucate.filter(function (x) { return x[1] === w.c.buca; }) : Lx.imbucate).map(function (x) { return x[0]; });
        if (!fallo && buone.indexOf(N) >= 0) return 10000;
        if (fallo) return -300 - (Lx.bianca ? 20 : 0);
        var val = buone.filter(function (n) { return n !== N; });
        var b2 = copiaB(r.b); if (!b2.on[N]) { b2.on[N] = true; b2.x[N] = PUNTO.x; b2.y[N] = PUNTO.y; }   // (la 9 o la 10 che non vale torna sul punto)
        var dopo = piuBassa(b2) || N;
        if (val.length) { voto += 200 + 40 * val.length; if (L.pos) voto -= L.pos * 25 * facilita(b2, b2.x[0], b2.y[0], [dopo]); }
        else voto -= 18 * (6 - Math.min(6, facilita(b2, b2.x[0], b2.y[0], [dopo])));   // niente dentro: almeno lasciare difficile
        return voto;
      }
      if (Lx.nera != null) {
        if (!mie8 || fallo || (P.reg.nera === "chiamata" && w.c.buca != null && Lx.nera !== w.c.buca)) return -10000;
        return 10000;
      }
      if (fallo) voto -= 300;
      var mieImb = Lx.imbucate.filter(function (x) { return x[0] !== 8 && (!P.gruppi[q] || gruppo(P.gruppi[q]).indexOf(x[0]) >= 0); });
      if (!fallo && mieImb.length) {
        voto += 200 + 40 * mieImb.length;
        if (L.pos) {   // la posizione per il tiro dopo
          var P2 = { b: r.b, gruppi: P.gruppi.slice(), apertura: false };
          if (!P2.gruppi[q]) P2.gruppi[q] = mieImb[0][0] < 8 ? "p" : "s";
          var rest = mie(P2, q); voto -= L.pos * 25 * facilita(r.b, r.b.x[0], r.b.y[0], rest);
        }
      } else if (!fallo) {   // non è entrata niente: almeno lasciare difficile
        if (suoi) voto -= 18 * (6 - Math.min(6, facilita(r.b, r.b.x[0], r.b.y[0], suoi.filter(function (n) { return r.b.on[n]; }).length ? suoi.filter(function (n) { return r.b.on[n]; }) : [8])));
        if (Lx.imbucate.length) voto -= 30;
      }
      return voto;
    }
    function unPezzo() {
      if (finito) return;
      var t0 = Date.now();
      while (k < coda.length && Date.now() - t0 < 14) { var w = coda[k++]; tieni(w.c, valuta(w) + (Math.random() - 0.5) * (L.sbaglia ? 60 : 1)); }
      if (k < coda.length) return setTimeout(unPezzo, 0);
      if ((!best || best.voto < 0) && !giroDifesa) { giroDifesa = true; aggiungiDifese(); coda = difesa; k = 0; return setTimeout(unPezzo, 0); }
      finito = true;
      var c = best ? best.c : { a: 0, p: 0.4, ex: 0, ey: 0, cx: b.x[0], cy: b.y[0] };
      fatto(rumore(c, L));
    }
    setTimeout(unPezzo, 0);
  }
  function forzePer(c, n) {   // le forze da provare: abbastanza per arrivare in buca, ma non troppo
    var serve = Math.sqrt(2 * A_ROTOLA * (c.dl + c.ul / Math.max(0.3, c.cos) * 1.15)) + 0.25;   // velocità minima (con un margine)
    var p0 = Math.pow(Math.max(0, serve / V_MAX - 0.03) / 0.97, 1 / 1.6), out = [];
    for (var i = 0; i < n; i++) out.push(Math.min(1, p0 + 0.05 + i * 0.1));
    return out;
  }
  function rumore(c, L) {
    var g1 = gauss(), g2 = gauss();
    return { a: c.a + g1 * L.mira, p: Math.max(0.05, Math.min(1, c.p * (1 + g2 * L.forza))), ex: c.ex || 0, ey: c.ey || 0, cx: c.cx, cy: c.cy, buca: c.buca };
  }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  G.SGBiliardo = {
    R: R, CU: CU, LE: LE, LINEA: LINEA, PUNTO: PUNTO, BUCHE: BUCHE, SPONDE: SPONDE, V_MAX: V_MAX, EFF_MAX: EFF_MAX, FPS: FPS, TAVOLI: TAVOLI,
    usaTavolo: usaTavolo, tavoloOra: tavoloOra, rack: rack, giocoDi: giocoDi, stileDi: stileDi, ultimaDi: ultimaDi, piuBassa: piuBassa, mie: mie, serveChiamata: serveChiamata,
    vuoto: vuoto, copiaB: copiaB, triangolo: triangolo, semeRnd: semeRnd, simula: simula, posizioniAl: posizioniAl, codStato: codStato, decStato: decStato, decPunto: decPunto,
    mira: mira, strada: strada, sponda: sponda, postoBuono: postoBuono, postoVicino: postoVicino, velocita: velocita,
    regoleDa: regoleDa, nuovaPartita: nuovaPartita, prossimaPartita: prossimaPartita, legali: legali, tocca8: tocca8, leggi: leggi, applica: applica, tempoScaduto: tempoScaduto,
    gruppo: gruppo, nomeGruppo: nomeGruppo, esporta: esporta, importa: importa, sceltaBot: sceltaBot, candidati: candidati, LIV: LIV
  };
})(typeof window !== "undefined" ? window : globalThis);
