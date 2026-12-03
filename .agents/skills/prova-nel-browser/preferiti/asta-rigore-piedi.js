// 🤕 PROVA «CHI HA SUBITO IL RIGORE È IN PIEDI QUANDO SI BATTE» NELLA GIORNATA DELLA MINI ASTA (3 dic 2026, il proprietario: «quando uno cade
// in area di rigore e si batte il rigore, nell'azione dopo il calciatore caduto resta a terra mentre si batte il rigore e si alza solo dopo»).
// Prima nella scena del rigore partiva steso (cade fino a 0,17, in piedi a 0,29): sulla scritta «🎯 RIGORE» la scena sta ferma al suo inizio
// (0,14), quindi lo si vedeva a terra per tutta la scritta, e di nuovo nel rigore da ripetere. La caduta si vede già nell'azione del fallo.
// Uso (dopo copione-prova.js): await COPIONE.carica("preferiti/asta.js"); await COPIONE.carica("preferiti/asta-rigore-piedi.js"); await COPIONE.prova("rs4")
// Con Edge invisibile: prova.js --porta 8997 --carica preferiti/asta.js,preferiti/asta-rigore-piedi.js --prova rs4
//
// rs4 Come si DISEGNA (il campo vero, 360x640, in prospettiva). (1) Le scene del rigore, 60 semi × chi l'ha subito (vostro, calciatore vero,
//     nessuno) × 9 esiti (gol, cucchiaio, parata, parata con la ribattuta, ribattuta in gol, fuori, palo, traversa, alto): chi l'ha subito è in
//     piedi in OGNI fotogramma, dal primo (quello fermo della scritta) al calcio e dopo; identico in ogni esito fino al calcio. (2) I rigori
//     veri di 60 giornate (anche quelli da ripetere e quelli dati dal VAR): dal primo fotogramma al calcio nessun calciatore è a terra.
// rs4p La stessa prova col gioco di prima: deve trovarlo a terra, se no la prova non guarda.
// rsf (solo per le foto: D:/SG-asta-prove/rigore-in-piedi/foto.js) il fotogramma fermo della scritta e quello del calcio, prima e dopo.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  var VECCHIA = "[[0, 0.545, 0.6], [0.43, 0.545, 0.6], [0.6, 0.56, 0.66]], [[0, { cade: -0.8 }], [0.17, { cade: -0.8 }], [0.29, {}]]);";
  async function motore(w, prima) {
    w.SGCuore.precarica("astafanta");
    if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("i dati del fanta non arrivano");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), F = {}, ag = "  function costruisciMazzoFanta(n) {";
    if (src.indexOf(ag) < 0) no("non trovo il mazzo del fanta nel file del gioco");
    if (src.indexOf("A.figureCb(") < 0) no("nel gioco manca il gancio delle prove (A.figureCb)");
    if (prima) {   // (come prima del 3 dic 2026: chi ha subito il fallo parte steso)
      var nuova = "[[0, 0.545, 0.6], [0.43, 0.545, 0.6], [0.6, 0.56, 0.66]]);";
      if (src.indexOf("att(\"A\", et.sub, " + nuova) < 0) no("rs4p: non trovo chi ha subito il fallo nella scena del rigore");
      src = src.replace("att(\"A\", et.sub, " + nuova, "att(\"A\", et.sub, " + VECCHIA);
    }
    src = src.replace(ag, "FUORI.cl = classificaFanta; FUORI.lista = listaMomenti; FUORI.momento = momentoSerieA; FUORI.campo = campoAzioni; FUORI.scena = scena; " + ag);
    new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    return F;
  }
  function campo(F, w) {
    var d = w.document, box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:360px;height:640px;z-index:99999"; d.body.appendChild(box);
    var el = function (tag, a) { var e = d.createElement(tag); if (a && a.class) e.className = a.class; return e; };
    var az = F.campo(el, box); az.ps = true; az.misura(); az.soloFigure = true; return az;
  }
  function rose(w, n) {
    var L = w.SG_FANTA_CALCIATORI, Q = (w.SG_FANTA_QUOTAZIONI || {}).valori || {}, pool = {};
    "PDCA".split("").forEach(function (r) { pool[r] = []; ["A", "B", "C"].forEach(function (t) { ((L[r] || {})[t] || []).forEach(function (k) { var m = /^(.*) \((.*)\)$/.exec(k); if (m) pool[r].push({ nome: m[1], squadra: m[2], ruolo: r, q: Q[k] || 1 }); }); }); });
    var usati = {}, sqP = {}, out = [];
    for (var i = 0; i < n; i++) { var kit = []; ["P", "D", "C", "C", "A"].forEach(function (r) { var c, g = 0; do { c = pool[r][Math.floor(Math.random() * pool[r].length)]; g++; } while ((usati[c.nome + c.squadra] || (r === "P" && sqP[c.squadra])) && g < 500); usati[c.nome + c.squadra] = 1; if (r === "P") sqP[c.squadra] = 1; kit.push(c); }); out.push({ id: "g" + i, nome: "G" + i, crediti: 0, kit: kit }); }
    return out;
  }
  function figure(az, sc, p) { var l = null; az.figureCb = function (x) { l = x; }; az.foto(sc, p); az.figureCb = null; return l || []; }
  var ESITI = [["gol", "gol", {}], ["cucchiaio", "gol", {}], ["parata", "parata", {}], ["parata", "parata", { rib: 1 }], ["parata", "parata", { ribGol: 1 }], ["fuori", "occ", {}], ["palo", "occ", {}], ["traversa", "occ", {}], ["alto", "occ", {}]];
  var SUB = [["vostro", { nome: "Subito", faccia: null, pc: "#ff0", pr: "Giulia", k: "Subito (Napoli)" }], ["vero", { vero: true, k: "Politano (Napoli)", num: 21 }], ["nessuno", null]];
  function nuovaRig(F, es, sub, seme) {
    var op = { verso: seme % 2 ? 1 : -1, lato: seme % 3 ? 1 : -1, seme: seme * 7919, lento: true }; for (var k in es[2]) op[k] = es[2][k];
    var sc = F.scena("rig", null, es[0], null, { tira: null, sub: sub, para: null }, op);
    sc.kA = { a: "#e0225a", b: "#ffffff" }; sc.kD = { a: "#1c7ed6", b: "#ffffff" }; sc.pA = sc.pD = { a: "#2b8a3e", b: "#ffffff" }; sc.noti = [];
    return sc;
  }
  async function giro(prima, opz) {
    opz = opz || {};
    var w = await W.apriTel("Paky", { x: 0 }), F = await motore(w, prima), az = campo(F, w), ko = [], fot = 0, scene = 0, veri = 0, rip = 0, cam = {}, camDiv = 0;
    // (1) le scene del rigore, chi l'ha subito in ogni fotogramma
    for (var seme = 1; seme <= (opz.semi || 60) && ko.length < 20; seme++) SUB.forEach(function (sb) {
      var base = null;
      ESITI.forEach(function (es, ie) {
        var sc = nuovaRig(F, es, sb[1], seme), iSub = -1; scene++;
        sc.attori.forEach(function (a, i) { if (a.sq === "A" && a.pts[0] && Math.abs(Math.abs(a.pts[0][1] - 0.5) - 0.045) < 1e-6 && Math.abs(a.pts[0][2] - 0.6) < 1e-6) iSub = i; });
        if (iSub < 0) { ko.push("seme " + seme + " " + sb[0] + " " + es[0] + ": chi ha subito il fallo non c'è"); return; }
        var calcio = sc.calcio != null ? sc.calcio : 0.43, traccia = [];
        for (var p = sc.parti || 0; p <= 1.0001; p += 0.02) {
          var f = figure(az, sc, p).filter(function (x) { return x.ai === iSub; })[0]; fot++;
          if (!f) { ko.push("seme " + seme + " " + sb[0] + " " + es[0] + " a " + p.toFixed(2) + ": non si disegna"); break; }
          if ((f.o.giu || 0) > 0.15 || (f.o.salto || 0) > 0.2) { ko.push("seme " + seme + " " + sb[0] + " " + es[0] + ": a terra a " + p.toFixed(2) + " (il calcio a " + calcio + ", a terra " + (f.o.giu || 0).toFixed(2) + ")"); break; }
          if (p <= calcio) { var aS = sc.attori[iSub]; traccia.push(JSON.stringify([aS.pts.filter(function (q) { return q[0] <= calcio; }), (aS.pose || []).filter(function (q) { return q[0] <= calcio; }), (f.o.giu || 0).toFixed(3)])); if (ie === 0 || es[0] === "cucchiaio") { var c = az.camera(sc, p); cam[es[0]] = cam[es[0]] || []; cam[es[0]].push([c.z.toFixed(3), c.cx.toFixed(1), c.cy.toFixed(1)].join("_")); } }
        }
        if (es[0] === "cucchiaio" && cam.gol && cam.cucchiaio && cam.gol.join() !== cam.cucchiaio.join()) camDiv++; cam = {};
        if (ie === 0) base = traccia; else if (base && base.join("|") !== traccia.join("|")) ko.push("seme " + seme + " " + sb[0] + ": fino al calcio diverso col gol e con " + es[0] + (es[2].rib ? " (ribattuta)" : "") + (es[2].ribGol ? " (ribattuta in gol)" : ""));
      });
    });
    // (2) i rigori veri delle giornate: nessuno a terra dal primo fotogramma al calcio (anche quelli da ripetere)
    for (var g = 0; g < (opz.giornate || 60) && ko.length < 20; g++) {
      var gl = rose(w, [2, 4, 8][g % 3]), SA = {}, rr = F.cl(gl, SA, 1, null), lista = F.lista(SA, rr, function (r) { return r.gio; }, false), facce = {}, colP = {};
      rr.forEach(function (r) { facce[r.id] = null; colP[r.id] = "#e0225a"; });
      lista.forEach(function (x) {
        if (!x || !x.e || x.sp || !/^rig/.test(x.e.t)) return;
        var R = { righe: rr, fuori: {}, facce: facce, colP: colP, gk: null, opz: {}, az: az, gioVel: 1, gufi: {}, soloScene: function (sc) {
          var lista2 = [sc]; if (x.e.rip) { rip++; lista2.push(F.scena("rig", null, "parata", null, sc.__et || { tira: null, sub: null, para: null }, { verso: sc.verso, lato: 1, seme: 5, lento: true })); }
          lista2.forEach(function (s) {
            if (s.tipo !== "rig") return; veri++;
            var calcio = s.calcio != null ? s.calcio : 0.43;
            for (var p = s.parti || 0; p < calcio - 0.005; p += 0.03) {
              figure(az, s, p).forEach(function (f) { var a = f.ai != null ? s.attori[f.ai] : null; if (!a || a.sq === "arb" || a.sq === "gl") return; if ((f.o.giu || 0) > 0.15 && ko.length < 20) ko.push("rigore vero (" + (x.e.come || "fallo") + "): " + a.sq + " a terra a " + p.toFixed(2) + ", il calcio a " + calcio); });
              fot++;
            }
          });
        } };
        try { F.momento(R, x, 0, null); } catch (er) { ko.push("errore " + (er && er.message)); }
      });
      await W.dorme(0);
    }
    return { ko: ko, testo: scene + " scene del rigore (60 semi × 3 × 9 esiti) e " + veri + " rigori veri di " + (opz.giornate || 60) + " giornate (" + rip + " da ripetere), " + fot + " fotogrammi" + (camDiv ? "; NB: col cucchiaio la telecamera si avvicina prima del calcio in " + camDiv + " casi (c'era già prima, non è di questa prova)" : "") };
  }
  COPIONE.aggiungi("rs4", { nome: "🤕 Mini Asta: chi ha subito il rigore è in piedi quando si batte (dalla scritta al calcio, in ogni esito)", fai: async function (opz) {
    var r = await giro(false, opz);
    if (r.ko.length) no(r.ko.length + " problemi: " + r.ko.slice(0, 5).join(" / ") + " · " + r.testo);
    return r.testo + ": chi ha subito il fallo sempre in piedi, dal fotogramma fermo della scritta al calcio e dopo, identico in ogni esito fino al calcio; nei rigori veri nessuno a terra prima del calcio";
  } });
  COPIONE.aggiungi("rs4p", { nome: "🤕 Mini Asta, la prova del rigore guarda davvero: col gioco di prima lo trova a terra", fai: async function (opz) {
    var r = await giro(true, { semi: 3, giornate: 10 });
    if (!r.ko.some(function (k) { return /a terra/.test(k); })) no("col gioco di prima non lo trova a terra: la prova non guarda · " + r.testo);
    return "col gioco di prima: " + r.ko.length + " volte a terra, es. " + r.ko[0];
  } });
  COPIONE.aggiungi("rsf", { nome: "🤕 Mini Asta, le foto del rigore prima e dopo", fai: async function () {
    var out = [];
    for (var v = 0; v < 2; v++) {
      var w = await W.apriTel(v ? "Dopo" : "Prima", { x: 0 }), F = await motore(w, !v), az = campo(F, w), cv = w.document.querySelector("canvas.st-az");
      az.soloFigure = false;
      var sc = nuovaRig(F, ESITI[0], SUB[1][1], 7), iSub = -1;
      sc.attori.forEach(function (a, i) { if (a.sq === "A" && a.pts[0] && Math.abs(Math.abs(a.pts[0][1] - 0.5) - 0.045) < 1e-6 && Math.abs(a.pts[0][2] - 0.6) < 1e-6) iSub = i; });
      [[sc.parti || 0.14, "la scritta «🎯 RIGORE» (la scena ferma)"], [0.42, "il calcio"]].forEach(function (q) {
        var l = null; az.figureCb = function (x) { l = x; }; az.foto(sc, q[0]); az.figureCb = null;
        var f = (l || []).filter(function (x) { return x.ai === iSub; })[0];
        out.push({ v: v, nome: q[1], url: cv.toDataURL("image/png"), dove: f ? [f.x, f.y - f.un * 1.2, f.un * 1.9] : null, w: cv.width, h: cv.height });
      });
    }
    W.__rsFoto = out;
    return out.length + " foto";
  } });
})();
