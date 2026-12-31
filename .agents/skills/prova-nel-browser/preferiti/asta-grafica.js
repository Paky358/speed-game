// 🏃 LA GRAFICA DEI CALCIATORI IN CAMPO, passo per passo (31 dic 2026, il proprietario: «si può spingere ancora di più per la grafica dei nostri calciatori in campo?»).
// Si carica DOPO asta-pallone.js:  --carica preferiti/asta-pallone.js,preferiti/asta-grafica.js --prova gc1,gc2,gc3,gc4,gc5
// gc1: gli interruttori: ogni passo parte acceso solo per IL PAPPONE (o per tutti, se il proprietario ha detto sì), si spegne e si accende su un telefono solo.
// gc2: acceso e spento, in ogni scena di 4 giornate: nessun errore, pallone e calciatori negli stessi posti.
// gc3: niente spoiler: 51 azioni, 6 esiti: finché la scena di sempre è uguale in due esiti, lo sono anche le gambe, le braccia e tutto il movimento nuovo.
// gc5: le facce: contento o dispiaciuto si vede solo a esito già visto (mai prima che il pallone prenda strade diverse), e poi si vede davvero.
// gc4: l'inquadratura: la telecamera è la stessa in ogni esito finché il pallone è lo stesso, non dà strappi, e al tiro il pallone resta sullo schermo.
(function () {
  "use strict";
  var W = window, no = COPIONE.aiuti.no, PASSI = [["movimento", "movimentoPer", "sg-campo-mov"], ["inquadratura", "inquadraturaPer", "sg-campo-inq"], ["luci", "luciPer", "sg-campo-luci"], ["dettagli", "dettagliPer", "sg-campo-det"]];
  function campo(w, F) {
    var d = w.document, box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:800px;z-index:99999;background:#0b0f1c"; d.body.appendChild(box);
    var az = F.campo(function (tag, a) { var e = d.createElement(tag); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true; az.misura(); az.box = box; return az;
  }
  COPIONE.aggiungi("gc1", { nome: "🏃 grafica in campo: chi la vede", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }); await W.__motoreCampo.motore(w);
    var S = w.SGAstaAspetto, chi = function (n) { return { nomeProfilo: function () { return n; } }; }, ls = w.localStorage, detto = [];
    PASSI.forEach(function (z) {
      ls.removeItem(z[2]); if (S[z[0]]()) no(z[0] + ": acceso ancora prima di cominciare");
      if (!S[z[1]](chi("IL PAPPONE"))) no(z[0] + ": spento per IL PAPPONE");
      var tutti = S[z[1]](chi("Paky")); if (tutti !== S[z[1]](null) || tutti !== S[z[1]](chi(""))) no(z[0] + ": acceso solo per qualcuno");
      ls.setItem(z[2], "1"); if (!S[z[1]](chi("Paky"))) no(z[0] + ": 1 non accende"); ls.setItem(z[2], "0"); if (S[z[1]](chi("IL PAPPONE"))) no(z[0] + ": 0 non spegne"); ls.removeItem(z[2]);
      detto.push(z[0] + (tutti ? " per tutti" : " solo per IL PAPPONE"));
    });
    return detto.join(", ");
  } });
  COPIONE.aggiungi("gc2", { nome: "🏃 grafica in campo: stesse scene e stessi posti, nessun errore", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), F = await W.__motoreCampo.motore(w), tutte = await W.__motoreCampo.scene(w, F, 4), S = w.SGAstaAspetto, az = campo(w, F), err = [], lista; S.campoNuovo(true);
    if (tutte.length < 30) no("poche scene (" + tutte.length + ")");
    function giro(si) {
      S.movimento(si); lista = [];
      az.figureCb = function (l) { (l || []).forEach(function (f) { lista.push([f.x, f.y, f.un].map(function (n) { return n.toFixed(2); }).join()); }); };
      az.misuraCb = function (cosa, x, y) { if (cosa === "palla") lista.push("palla " + x.toFixed(1) + "," + y.toFixed(1)); };
      tutte.forEach(function (o) { for (var p = 0; p <= 1.0001; p += 0.1) { try { az.foto(o.sc, Math.min(1, p)); } catch (e) { if (err.length < 3) err.push(o.sc.tipo + " " + p.toFixed(1) + ": " + e.message); } } });
      return lista;
    }
    var a = giro(false), b = giro(true); az.figureCb = az.misuraCb = null; S.movimento(false); az.box.remove(); if (err.length) no("errori: " + err.join(" / "));
    var div = a.filter(function (x, i) { return x !== b[i]; }).length; if (a.length < 1000 || a.length !== b.length || div) no("posti diversi: " + div + " su " + a.length + " / " + b.length);
    return tutte.length + " scene, " + a.length + " posti uguali acceso e spento";
  } });
  COPIONE.aggiungi("gc3", { nome: "🏃 grafica in campo: il movimento non svela l'esito", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), F = await W.__motoreCampo.motore(w), S = w.SGAstaAspetto, az = campo(w, F), N = 100, conf = 0, male = []; S.campoNuovo(true); S.movimento(true); if (!F.scena) no("manca l'aggancio alle scene");
    var V = "cross,angolo,unodue,contro,pallonetto,rovesciata,secondopalo,presa,tre,vuota,filtrante,rasoterra,tuffo,laterale,fuga,rimessa,rimessalunga,fuori,slalom,punizione,tapin,giro,muro,corta,volee,pressing,papera,glt,mischia,testa,incrocio,miracolo,assedio,ultimo,fascia,adue,tikitaka,sponda,centrovuota,lampo,cambio,raddoppio,girata,velo,rubata,toccata,recupero,spalla,finta,riprova,pugno".split(",");
    function figure(sc, p) { var r = null; az.figureCb = function (l) { r = l; }; az.soloFigure = true; az.foto(sc, p); az.soloFigure = false; az.figureCb = null; return r; }
    function prima(f) { var o = f.o; return [f.x / 3, f.y / 3, f.dir * 9, o.salto || 0, o.ruota || 0, o.braccia || 0, o.sw || 0, o.sv || 0, (o.vr || 0) * 0.5, o.calcio || 0, o.giu || 0, o.ginocchia || 0, o.piega || 0]; }
    V.forEach(function (v, iv) {
      var fatti = {}, verso = iv % 2 ? 1 : -1;
      ["gol", "parata", "palo", "traversa", "fuori", "alto"].forEach(function (e) {
        var sc; try { sc = F.scena("gol", v, e, null, { tira: "T", passa: "P", para: "p" }, { verso: verso, lato: verso, seme: 7919 * (iv + 1), lento: true }); } catch (x) { return; } sc.verso = verso;
        var l = []; for (var i = 0; i <= N; i++) { var k = {}; figure(sc, i / N).forEach(function (f) { if (f.ai != null) k[f.ai] = [prima(f), f.o.mov]; }); l.push(k); } fatti[e] = l;
      });
      Object.keys(fatti).forEach(function (e) {
        if (e === "gol" || !fatti.gol) return; conf++;
        for (var i = 0; i <= N; i++) {
          var a = fatti.gol[i], b = fatti[e][i]; if (Object.keys(a).some(function (k) { return b[k] && a[k][0].some(function (x, j) { return Math.abs(x - b[k][0][j]) > 0.03; }); })) return;
          for (var k in a) { if (!b[k] || !a[k][1] || !b[k][1]) continue; for (var c in a[k][1]) { var d = Math.abs(a[k][1][c] - b[k][1][c]); if (d > (c === "gira" ? 0.25 : c === "f" ? 0.05 : 0.12)) { male.push(v + "/" + e + " @" + i + " " + c + " " + d.toFixed(2)); return; } } }
        }
      });
    });
    S.movimento(false); az.box.remove(); if (conf < 200) no("pochi confronti (" + conf + ")"); if (male.length) no(male.length + " spoiler: " + male.slice(0, 6).join(" / "));
    return conf + " confronti tra esiti, nessuno spoiler";
  } });
  COPIONE.aggiungi("gc4", { nome: "🎥 grafica in campo: l'inquadratura non svela l'esito e non dà strappi", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), F = await W.__motoreCampo.motore(w), S = w.SGAstaAspetto, az = campo(w, F), N = 200, conf = 0, male = [], zMax = 0, fuori = 0, tot = 0, piu = 0; S.campoNuovo(true); S.inquadratura(true);
    var V = "cross,angolo,unodue,contro,pallonetto,rovesciata,secondopalo,presa,tre,vuota,filtrante,rasoterra,tuffo,laterale,fuga,rimessa,fuori,slalom,tapin,giro,muro,corta,volee,pressing,papera,mischia,testa,incrocio,assedio,fascia,tikitaka,lampo,cambio,raddoppio,girata,velo,rubata,finta,riprova,pugno".split(",");
    function dritto(l, t) { l = l.slice().sort(function (a, b) { return a[0] - b[0]; }); if (t <= l[0][0]) return l[0]; for (var i = 1; i < l.length; i++) if (t <= l[i][0]) { var a = l[i - 1], b = l[i], k = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 1; return [t, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, (a[3] || 0) + ((b[3] || 0) - (a[3] || 0)) * k]; } return l[l.length - 1]; }
    function guarda(sc, p) { var r = null; az.figureCb = function (l, m) { r = m; }; az.soloFigure = true; az.foto(sc, p); az.soloFigure = false; az.figureCb = null; return [az.cam.cx, az.cam.cy, az.cam.z, r.palla[0], r.palla[1]]; }
    V.forEach(function (v, iv) {
      var fatti = {}, verso = iv % 2 ? 1 : -1;
      ["gol", "parata", "palo", "fuori", "alto"].forEach(function (e) {
        var sc; try { sc = F.scena("gol", v, e, null, { tira: "T", passa: "P", para: "p" }, { verso: verso, lato: verso, seme: 7919 * (iv + 1), lento: true }); } catch (x) { return; }
        var l = []; for (var i = 0; i <= N; i++) { l.push(guarda(sc, i / N)); if (i) zMax = Math.max(zMax, Math.abs(l[i][2] / l[i - 1][2] - 1)); } fatti[e] = [sc, l];
        for (var j = Math.round(sc.tVicino * N); sc.tVicino > 0 && j < (sc.tVicino + 0.12) * N && j <= N; j++) { tot++; if (l[j][3] < 0 || l[j][3] > 412 || l[j][4] < 0 || l[j][4] > 800) fuori++; }
        if (sc.tVicino > 0) { S.inquadratura(false); var t2 = Math.min(1, sc.tVicino + 0.1), z0 = guarda(sc, t2)[2]; S.inquadratura(true); if (guarda(sc, t2)[2] > z0 * 1.1) piu++; }
      });
      Object.keys(fatti).forEach(function (e) {
        if (e === "gol" || !fatti.gol) return; conf++; var A = fatti.gol, B = fatti[e];
        for (var i = 0; i <= N; i++) {
          var a = dritto(A[0].palla, i / N), b = dritto(B[0].palla, i / N); if (Math.abs(a[1] - b[1]) * 68 + Math.abs(a[2] - b[2]) * 52 + Math.abs((a[3] || 0) - (b[3] || 0)) > 0.35) return;
          var p = A[1][i], q = B[1][i]; if (Math.abs(p[2] / q[2] - 1) > 0.012 || Math.sqrt(Math.pow(p[0] - q[0], 2) + Math.pow(p[1] - q[1], 2)) * p[2] > 5) { male.push(v + "/" + e + " @" + i); return; }
        }
      });
    });
    S.inquadratura(false); az.box.remove(); if (conf < 120) no("pochi confronti (" + conf + ")"); if (male.length) no(male.length + " spoiler: " + male.slice(0, 6).join(" / "));
    if (zMax > 0.045) no("uno strappo dello zoom: " + (zMax * 100).toFixed(1) + "% in un passo"); if (fuori > tot * 0.01) no("pallone fuori dallo schermo dopo il tiro: " + fuori + " su " + tot); if (piu < V.length * 2) no("si avvicina solo in " + piu + " azioni");
    return conf + " confronti, nessuno spoiler; si avvicina in " + piu + " azioni, zoom al massimo " + (zMax * 100).toFixed(1) + "% a passo, pallone fuori " + fuori + " su " + tot;
  } });
  COPIONE.aggiungi("gc5", { nome: "✨ grafica in campo: le facce non svelano l'esito", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), F = await W.__motoreCampo.motore(w), S = w.SGAstaAspetto, az = campo(w, F), N = 200, conf = 0, male = [], con = 0, senza = []; S.campoNuovo(true); S.movimento(true); S.dettagli(true);
    var V = "cross,angolo,unodue,contro,pallonetto,rovesciata,secondopalo,presa,tre,vuota,filtrante,rasoterra,tuffo,laterale,fuga,rimessa,fuori,slalom,tapin,giro,muro,corta,volee,pressing,papera,mischia,testa,incrocio,assedio,fascia,tikitaka,lampo,cambio,raddoppio,girata,velo,rubata,finta,riprova,pugno,glt".split(",");
    function facce(sc, p) { var r = null; az.figureCb = function (l, m) { r = { p: m.palla, f: l.slice().sort(function (a, b) { return a.id - b.id; }).map(function (f) { return f.o.umore || (f.o.sforzo ? "z" : "-"); }).join("") }; }; az.soloFigure = true; az.foto(sc, p); az.soloFigure = false; az.figureCb = null; return r; }
    V.forEach(function (v, iv) {
      var L = {}; ["gol", "parata", "palo", "fuori", "alto"].forEach(function (e) {
        var sc; try { sc = F.scena(e === "gol" ? "gol" : "occ", v, e, null, { tira: "T", passa: "P", para: "p" }, { verso: iv % 2 ? 1 : -1, lato: 1, seme: 7919 * (iv + 1), lento: true }); } catch (x) { return; }
        var l = []; for (var i = 0; i <= N; i++) l.push(facce(sc, i / N)); L[e] = l; if (/[fs]/.test(l[N].f)) con++; else senza.push(v + "/" + e);
      });
      Object.keys(L).forEach(function (e) {
        if (e === "gol" || !L.gol || L.gol[0].f.length !== L[e][0].f.length) return; conf++;
        for (var i = 0; i <= N; i++) { var a = L.gol[i], b = L[e][i]; if (Math.abs(a.p[0] - b.p[0]) + Math.abs(a.p[1] - b.p[1]) + Math.abs(a.p[2] - b.p[2]) * 5 > 3) return; if (/[fs]/.test(a.f) || /[fs]/.test(b.f) || a.f !== b.f) { male.push(v + "/" + e + " @" + i + " " + a.f + " " + b.f + " palla " + a.p.map(function (x) { return x.toFixed(1); }) + " / " + b.p.map(function (x) { return x.toFixed(1); })); return; } }
      });
    });
    S.dettagli(false); S.movimento(false); az.box.remove(); if (conf < 120) no("pochi confronti (" + conf + ")"); if (male.length) no(male.length + " spoiler: " + male.slice(0, 5).join(" / ")); if (senza.length > 6) no("facce che non cambiano mai in " + senza.length + ": " + senza.slice(0, 8).join(" "));
    return conf + " confronti, nessuno spoiler; alla fine si vede chi è contento e chi no in " + con + " azioni" + (senza.length ? " (senza: " + senza.join(" ") + ")" : "");
  } });
  COPIONE.aggiungi("gc6", { nome: "🚩 grafica in campo: fuorigioco, VAR, stacchi e feste senza un errore, spento e acceso", fai: async function () {   // (31 dic 2026: il fermo immagine del VAR si rompeva coi passi accesi e la giornata restava ferma)
    var w = await W.apriTel("Paky", { x: 0 }), F = await W.__motoreCampo.motore(w), S = w.SGAstaAspetto, az = campo(w, F), n = 0, var0 = 0, R = { t: 0, g: function () { return R.t; } }; S.campoNuovo(true); S.erroriCampo = 0;
    [false, true].forEach(function (on) { ["movimento", "inquadratura", "luci", "dettagli"].forEach(function (k) { S[k](on); });
      ["filtrante", "pallonetto", "fuga", "cross", "angolo", "slalom", "tapin"].forEach(function (v, iv) { ["gol", "ann", "occ"].forEach(function (t) { [1, -1].forEach(function (verso) { [0, 1, 2].forEach(function (g) {
        var sc; try { sc = F.scena(t, v, t === "occ" ? "parata" : "gol", null, { tira: "T", passa: "P", para: "p" }, { verso: verso, lato: g % 2 ? 1 : -1, seme: 7919 * (iv + 1) + g * 31, lento: true, bandiera: t !== "occ" && iv < 3, fgOltre: t === "ann" }); } catch (x) { return; } sc.kA = { a: "#e0225a", b: "#ffffff", pant: "#ffffff", calz: "#e0225a" }; sc.kD = { a: "#1c7ed6", b: "#ffffff", pant: "#ffffff", calz: "#1c7ed6" }; sc.pA = sc.pD = { a: "#2b8a3e", b: "#ffffff", pant: "#2b8a3e", calz: "#2b8a3e" }; sc.noti = [];
        sc.notte = g === 2; n++; [0, 0.3, 0.6, 0.8, 1].forEach(function (p) { az.foto(sc, p); }); if (t !== "occ") { az.fotoVar(sc); if (sc.varT != null) var0++; } az.stacco(sc, R, 900); az.festaDopo(sc, "D", R); az.festaDopo(sc, "A", R, 0.6); az.ferma();
      }); }); }); }); });
    ["movimento", "inquadratura", "luci", "dettagli"].forEach(function (k) { S[k](false); }); az.box.remove(); if (var0 < 40) no("pochi fermi immagine del fuorigioco: " + var0); if (S.erroriCampo) no(S.erroriCampo + " disegni andati storti (vedi la console)");
    return n + " scene e " + var0 + " fermi immagine del fuorigioco, nessun errore";
  } });
  // gc7 (31 dic 2026 sera, il proprietario: «i difensori seguono l'uomo anche quando finisce l'azione durante l'esultanza… non ha senso»): dopo ogni gol
  // quanti metri fa DA SOLO ogni difensore verso chi esulta, fino alla fine dell'azione: mai più di 2 (la frenata)
  COPIONE.aggiungi("gc7", { nome: "🤦 dopo il gol nessun difensore insegue chi esulta", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), F = await W.__motoreCampo.motore(w), tutte = await W.__motoreCampo.scene(w, F, 8), S = w.SGAstaAspetto, az = campo(w, F), male = [], n = 0, mx = 0; S.campoNuovo(true); S.movimento(true);
    tutte.forEach(function (o) {
      var sc = o.sc; if (sc.tipo !== "gol" || !sc.fest || sc.rete == null) return; az.soloFigure = true; az.foto(sc, 1); az.soloFigure = false;
      var V = sc.__vie, sg = sc.verso, peggio = 0, dove = ""; if (!V) return; n++;
      var campoM = function (pts, t) { var q = F.lungo(pts, t), X = 0.5 + q[2] * 0.496, Y = 0.08 + q[1] * 0.84; return [(sg < 0 ? 1 - X : X) * 105, Y * 68]; };
      function giro(pos, chi) { var cum = 0; for (var k = Math.ceil((sc.rete + 0.03) * 240); k < 240; k++) { var p = pos(k), q = pos(k + 1), e = campoM(sc.fest.pts, k / 240); if (!p || !q) return; var d = Math.hypot(e[0] - p[0], e[1] - p[1]) || 1; cum += ((q[0] - p[0]) * (e[0] - p[0]) + (q[1] - p[1]) * (e[1] - p[1])) / d; if (cum > peggio) { peggio = cum; dove = chi + " a " + ((k + 1) / 240 - sc.rete).toFixed(3) + " dalla rete, distanza " + d.toFixed(1); } } }
      sc.attori.forEach(function (a) { if (a.sq === "D") giro(function (k) { return campoM(a.pts, k / 240); }, "attore"); });
      sc.folla.forEach(function (x, j) { if (x.sq === "D") giro(function (k) { return V.off[k] && V.off[k][j]; }, "altro " + j); });
      mx = Math.max(mx, peggio); if (peggio > 2) male.push(sc.v + " " + peggio.toFixed(1) + " m (" + dove + ")");
    });
    S.movimento(false); az.box.remove(); if (n < 15) no("pochi gol (" + n + ")"); if (male.length) no(male.length + " gol su " + n + " con un difensore che insegue: " + male.slice(0, 6).join(", "));
    return n + " gol, nessuno insegue (al massimo " + mx.toFixed(1) + " m, la frenata)";
  } });
})();
