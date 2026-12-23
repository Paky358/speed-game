// 🧤 PROVA «IL PORTIERE NON SALTA DI LATO NEL RIGORE DA RIPETERE» NELLA GIORNATA DELLA MINI ASTA (23 dic 2026, il proprietario montando un
// video: «il portiere sta fermo, poi spawna verso destra, poi ritorna al centro»). Sotto la scritta «🎯 RIGORE!» la scena ferma era quella del
// SECONDO tiro; alla partenza si passava a quella del primo e portiere e tiratore cambiavano posto da un fotogramma all'altro.
// Uso con Edge invisibile: prova.js --porta 8995 --carica preferiti/asta-rigore-ripetuto.js --prova rr1,rr1p
//
// rr1  Tutti i rigori di 600 giornate (segnati, parati, sbagliati; ogni parato anche «da ripetere»): la scena ferma sotto ogni scritta prima di un
//      tiro è la stessa che parte subito dopo; nei rigori da ripetere si vedono due tiri diversi, il secondo dopo «🔁 SI RIPETE!».
//      E la scena ferma non dice niente: le stesse scritte e gli stessi tempi fino al primo tiro in ogni esito.
// rr1p La stessa prova col gioco di prima: deve trovare il salto, se no la prova non guarda.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  async function giro(prima) {
    var w = await W.apriTel("Paky", { x: 0 }); w.SGCuore.precarica("astafanta");
    if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("i dati del fanta non arrivano");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), F = {};
    function cambia(a, b) { if (src.split(a).length !== 2) no("nel gioco non trovo più: " + a.slice(0, 60)); src = src.replace(a, function () { return b; }); }
    if (prima) cambia("ms: T[0], fermo: scP || sc,", "ms: T[0], fermo: sc,");
    cambia("barraPartita(R, x); segnaInCampo(R, noti);", "");   // (le scritte intorno al campo: qui conta solo l'ordine delle scene)
    cambia("viaAvviso(R); segnaInCampo(R, []);\r\n        if (gufo && corto)", "if (gufo && corto)");
    src = src.replace(/avvisoCampo\(R, pos, q\.avviso, q\.mg, q\.sq\);/, "R.segna(['scritta', q.avviso[0], q.ms]);").replace(/if \(q\.avviso && !q\.resta\) viaAvviso\(R\); esegui/, "esegui")
      .replace("function inRitardo(R) {", "function inRitardo(R) { return true;").replace("function vivoRivela(R) {", "function vivoRivela(R) { return true;").replace("function provaPiano(R", "function provaPiano() {} function provaPianoVero(R");
    cambia("  function costruisciMazzoFanta(n) {", "  FUORI.cl = classificaFanta; FUORI.lista = listaMomenti; FUORI.momento = momentoSerieA;  function costruisciMazzoFanta(n) {");
    new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    var L = w.SG_FANTA_CALCIATORI, pool = {}, ko = [], conta = { rig: 0, rigP: 0, rigF: 0, rip: 0 };
    "PDCA".split("").forEach(function (r) { pool[r] = []; ["A", "B", "C"].forEach(function (t) { ((L[r] || {})[t] || []).forEach(function (k) { var m = /^(.*) \((.*)\)$/.exec(k); if (m) pool[r].push({ nome: m[1], squadra: m[2], ruolo: r }); }); }); });
    function rose(n) { var us = {}, out = []; for (var i = 0; i < n; i++) out.push({ id: "g" + i, nome: "G" + i, crediti: 0, kit: ["P", "D", "C", "C", "A"].map(function (r) { var c; do { c = pool[r][Math.floor(Math.random() * pool[r].length)]; } while (us[r === "P" ? "P" + c.squadra : c.nome + c.squadra]); us[r === "P" ? "P" + c.squadra : c.nome + c.squadra] = 1; return c; }) }); return out; }
    function vedi(rr, x) {   // le scene e le scritte di un momento, in ordine
      var l = [], coda = [], facce = {}, colP = {}; rr.forEach(function (r) { facce[r.id] = null; colP[r.id] = "#e0225a"; });
      var R = { righe: rr, fuori: {}, facce: facce, colP: colP, gr: {}, gk: null, opz: {}, gioVel: 1, gufi: {}, timer: [], pt: 0, g: function () { return 0; }, segna: function (v) { l.push(v); }, dopo: function (ms, f) { coda.push(f); },
        el: function () { return w.document.createElement("span"); }, msg: null, az: { lontano: function () { return 50; }, durata: function () { return 0; }, fino: function () { return 0; }, festaDopo: function () {}, fotoVar: function () {},
          fermo: function (sc, p) { l.push(["ferma", sc, p]); }, giocaPiano: function (sc, d, R2, dq, poi) { l.push(["gioca", sc, d]); coda.push(poi); } } };
      F.momento(R, x, 1, function () {}); var g = 0; while (coda.length && g++ < 200) coda.shift()();
      return l;
    }
    var primaTiro = {};
    for (var g = 0; g < 600 && ko.length < 12; g++) {
      var gl = rose([2, 4, 8][g % 3]), SA = {}, rr = F.cl(gl, SA, 1, null);
      F.lista(SA, rr, function (r) { return r.gio; }, false).forEach(function (x) {
        if (!x || !x.e || x.sp || !/^rig[PF]?$/.test(x.e.t)) return;
        (x.e.t === "rigP" ? [0, 1] : [0]).forEach(function (rip) {
          var e2 = Object.assign({}, x.e); if (rip) e2.rip = 1; else delete e2.rip;
          var P2 = Object.assign({}, x.P); P2.ev = x.P.ev.map(function (q) { return q === x.e ? e2 : q; });
          var l = vedi(rr, Object.assign({}, x, { e: e2, P: P2 })), qui = e2.t + (rip ? " da ripetere" : "") + " (" + (e2.come || "") + ")", tiri = l.filter(function (v) { return v[0] === "gioca" && v[1].tipo === "rig"; });
          conta[rip ? "rip" : e2.t]++;
          if (tiri.length !== (rip ? 2 : 1)) { ko.push(qui + ": " + tiri.length + " tiri"); return; }
          var ult = null; l.forEach(function (v) { if (v[0] === "ferma") ult = v; else if (v[0] === "gioca") { if (ult && ult[2] == null && ult[1] !== v[1]) ko.push(qui + ": la scena ferma non è quella che parte (il portiere salta)"); ult = null; } });
          if (rip && l.filter(function (v) { return v[0] === "scritta" && /SI RIPETE/.test(v[1]); }).length !== 1) ko.push(qui + ": manca «SI RIPETE!»");
          var t1 = []; l.some(function (v) { if (v[0] === "gioca" && v[1].tipo === "rig") { t1.push(v[2]); return true; } if (v[0] === "scritta") t1.push(v[1] + v[2]); return false; });   // fino al primo tiro: scritte e tempi
          var k = (e2.come || "") + "|" + (e2.m >= 75), s = t1.join(" · "); if (!primaTiro[k]) primaTiro[k] = s; else if (primaTiro[k] !== s) ko.push(qui + ": fino al tiro diverso dagli altri: " + s + " / " + primaTiro[k]);
        });
      });
    }
    return { ko: ko, conta: conta };
  }
  COPIONE.aggiungi("rr1", { nome: "Mini Asta, il rigore da ripetere: sotto «RIGORE!» c'è già la scena del primo tiro, il portiere non salta", fai: async function () {
    var r = await giro(false); if (r.conta.rip < 30) no("pochi rigori guardati: " + JSON.stringify(r.conta));
    if (r.ko.length) no(r.ko.length + ": " + r.ko.slice(0, 5).join(" · "));
    return "rigori segnati " + r.conta.rig + ", parati " + r.conta.rigP + " (e gli stessi da ripetere " + r.conta.rip + "), sbagliati " + r.conta.rigF + ": nessun salto, stesse scritte e stessi tempi fino al primo tiro";
  } });
  COPIONE.aggiungi("rr1p", { nome: "La stessa prova col gioco di prima: il salto lo trova", fai: async function () {
    var r = await giro(true); if (!r.ko.some(function (k) { return /salta/.test(k); })) no("col gioco di prima non trova il salto: la prova non guarda"); return "trovato: " + r.ko[0];
  } });
})();
