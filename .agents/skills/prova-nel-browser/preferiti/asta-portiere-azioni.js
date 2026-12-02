// PROVA «IL PORTIERE FA SOLO IL PORTIERE» NELLA GIORNATA DELLA MINI ASTA (2 dic 2026, il proprietario con gli amici: «il mio portiere, Thiam del
// Monza, ha fatto lui l'azione: è entrato in area di rigore, ha scartato la gente e ha provato a fare assist crossandola in mezzo. Totalmente
// irrealistico. Ok il gol del portiere da calcio d'angolo, ma il portiere non deve fare l'azione»).
// Uso (dopo copione-prova.js): await COPIONE.carica("preferiti/asta.js"); await COPIONE.carica("preferiti/asta-portiere-azioni.js"); await COPIONE.prova("po1")
// Con Edge invisibile: prova.js --porta 8941 --carica preferiti/asta.js,preferiti/asta-portiere-azioni.js --prova po1
//
// po1 Tutte le stagioni (oggi e le 11 passate), in 2, 4 e 8, la giornata sola e le 3 giornate (anche le due veloci): ogni momento passa per
//     momentoSerieA come nel gioco. Un portiere (comprato o no) sta in campo SOLO nella sua porta (gli attori pA e pD) o, nella «🏃 FUGA DA
//     CENTROCAMPO», come chi fa il lancio lungo dalla sua metà campo. MAI come chi passa, tira, dribbla, crossa o batte in un'altra scena.
//     L'ultimo assalto e il portiere che segna lo hanno già come attore pA: valgono.
// po0 La stessa prova col gioco di prima (opz.file, di partenza /prove/vecchio/asta-prima-portiere.js): deve trovare il difetto e dice quante
//     giornate su 1.000 ne avevano almeno uno che si vedeva.
(function () {
  "use strict";
  var W = window, no = COPIONE.aiuti.no;
  async function motore(w, file) {   // il file del gioco con le funzioni di dentro portate fuori (solo per la prova), dentro un telefono
    w.SGCuore.precarica("astafanta");
    if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("i dati del fanta non arrivano");
    var r = await fetch((file || "/js/games/asta.js") + "?" + Date.now()); if (!r.ok) no("non trovo " + file);
    var src = await r.text(), F = {}, ag = "  function costruisciMazzoFanta(n) {";
    if (src.indexOf(ag) < 0) no("non trovo il mazzo del fanta nel file del gioco");
    src = src.replace(ag, "FUORI.cl = classificaFanta; FUORI.lista = listaMomenti; FUORI.momento = momentoSerieA; FUORI.campo = campoAzioni; FUORI.usa = usaStagione; FUORI.carica = caricaStagione; FUORI.pronta = stagionePronta; FUORI.ELENCO = ELENCO_STAGIONI; " + ag);
    new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    return F;
  }
  function rose(w, n) {   // n rose da 5 senza doppioni, un portiere per squadra (dalla stagione in uso)
    var L = w.SG_FANTA_CALCIATORI, Q = (w.SG_FANTA_QUOTAZIONI || {}).valori || {}, pool = {};
    "PDCA".split("").forEach(function (r) { pool[r] = []; ["A", "B", "C"].forEach(function (t) { ((L[r] || {})[t] || []).forEach(function (k) { var m = /^(.*) \((.*)\)$/.exec(k); if (m) pool[r].push({ nome: m[1], squadra: m[2], ruolo: r, q: Q[k] || 1 }); }); }); });
    var usati = {}, sqP = {}, out = [];
    for (var i = 0; i < n; i++) {
      var kit = [];
      ["P", "D", "C", "C", "A"].forEach(function (r) { var c, g = 0; do { c = pool[r][Math.floor(Math.random() * pool[r].length)]; g++; } while ((usati[c.nome + c.squadra] || (r === "P" && sqP[c.squadra])) && g < 500); usati[c.nome + c.squadra] = 1; if (r === "P") sqP[c.squadra] = 1; kit.push(c); });
      out.push({ id: "g" + i, nome: "G" + i, crediti: 0, kit: kit });
    }
    return out;
  }
  function portieri(w) {   // le chiavi di tutti i portieri della stagione in uso (anche solo in campo)
    var s = {}, L = w.SG_FANTA_CALCIATORI || {}, P = L.P || {};
    Object.keys(P).forEach(function (g) { (P[g] || []).forEach(function (k) { s[k] = 1; }); });
    var C = (w.SG_FANTA_CAMPO || {}).calciatori || {}; Object.keys(C).forEach(function (k) { if (C[k][0] === "P") s[k] = 1; });
    return s;
  }
  async function giro(file, cfgs, solo) {
    var w = await W.apriTel("Paky", { x: 0 }), F = await motore(w, file), d = w.document;
    var box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:360px;height:560px;z-index:99999"; d.body.appendChild(box);
    var el = function (tag, a) { var e = d.createElement(tag); if (a && a.class) e.className = a.class; return e; };
    var az = F.campo(el, box); az.ps = true; az.misura();
    var stag = solo ? [null] : [null].concat(F.ELENCO), conti = { momenti: 0, scene: 0, giornate: 0, giornateKo: 0, viste: 0 }, ko = [], tipi = {};
    for (var si = 0; si < stag.length; si++) {
      var s = stag[si];
      if (s && !F.pronta(s)) { await new Promise(function (ok) { F.carica(s, function () { ok(); }); }); }
      if (s && !F.pronta(s)) { ko.push(s + ": la stagione non si carica"); continue; }
      F.usa(s);
      var POR = portieri(w);
      cfgs.forEach(function (cfg) {
        for (var g = 0; g < cfg[2]; g++) {
          var gl = rose(w, cfg[0]), SA = {}, righe = F.cl(gl, SA, cfg[1], null), visto = false; conti.giornate++;
          var gior = cfg[1] === 3 ? [[SA.prima[0], 0], [SA.prima[1], 1], [SA, 2]] : [[SA, null]];
          gior.forEach(function (gq) {
            var Aq = gq[0], gk = gq[1], veloce = gk === 0 || gk === 1, gioDi = function (r) { return veloce ? r.prima[gk] : r.gio; };
            var lista = F.lista(Aq, righe, gioDi, veloce), facce = {}, colP = {}; righe.forEach(function (r) { facce[r.id] = null; colP[r.id] = "#e0225a"; });
            lista.forEach(function (x) {
              if (!x || !x.e || x.sp) return;
              var controlla = function (sc, dove) {
                conti.scene++;
                (sc.attori || []).forEach(function (a) {
                  var team = String(a.sq || ""); if (team !== "A" && team !== "D") return;   // (pA e pD: i portieri nella loro porta, anche nell'ultimo assalto)
                  var c = a.chi || null, f = a.fig || null, id = (c && c.k) || (f && f.k) || null;
                  if (!id || !POR[id]) return;
                  if (team === "A" && (a.pts || []).length && a.pts.every(function (p) { return p[2] <= 0.05; })) return;   // (il lancio lungo della fuga: sempre nella sua metà campo)
                  var t = (sc.tipo || "") + "/" + (sc.v || "") + (sc.variante ? "·" + sc.variante : "");
                  tipi[t] = (tipi[t] || 0) + 1;
                  if (x.focus && !x.via) visto = true;
                  ko.push((s || "oggi") + " · " + id + " in campo come " + (team === "A" ? "attaccante" : "difensore") + " in " + t + dove + (veloce ? " (giornata veloce)" : ""));
                });
              };
              var R = { righe: righe, fuori: {}, facce: facce, colP: colP, gk: gk, opz: {}, az: az, gioVel: 1, gufi: {}, soloScene: function (sc, scF) { controlla(sc, ""); if (scF) controlla(scF, " (l'azione del rigore)"); } };
              try { F.momento(R, x, 0, null); conti.momenti++; } catch (er) { ko.push((s || "oggi") + " · errore: " + (er && er.message) + " in " + x.e.t + "/" + (x.e.v || "")); }
            });
          });
          if (visto) conti.giornateKo++;
        }
      });
      await W.dorme(0);
    }
    return { conti: conti, ko: ko, tipi: tipi };
  }
  function elenco(t) { return Object.keys(t).sort(function (a, b) { return t[b] - t[a]; }).slice(0, 8).map(function (k) { return k + " " + t[k]; }).join(", "); }
  COPIONE.aggiungi("po1", { nome: "Mini Asta: il portiere fa solo il portiere (mai chi passa, tira, dribbla o crossa; il lancio lungo solo nella fuga)", fai: async function (opz) {
    var q = (opz && opz.quante) || 10, r = await giro(null, [[2, 1, q], [4, 1, q], [8, 1, q], [4, 3, q]]);
    if (r.ko.length) no(r.ko.length + " volte un portiere fuori dalla porta: " + r.ko.slice(0, 5).join(" / ") + " · scene: " + elenco(r.tipi));
    return r.conti.giornate + " giornate, " + r.conti.momenti + " momenti, " + r.conti.scene + " scene in 12 stagioni (in 2, 4, 8 e con le 3 giornate): nessun portiere fuori dalla sua porta (tranne il lancio lungo della fuga)";
  } });
  COPIONE.aggiungi("po0", { nome: "Mini Asta, la prova del portiere guarda davvero: col gioco di prima trova il portiere che fa l'azione", fai: async function (opz) {
    var q = (opz && opz.quante) || 100, r = await giro((opz && opz.file) || "/prove/vecchio/asta-prima-portiere.js", [[2, 1, q], [4, 1, q], [8, 1, q]], true);
    if (!r.ko.length) no("col gioco di prima non trova niente (" + r.conti.scene + " scene): la prova non guarda");
    return "col gioco di prima, oggi in 2, 4 e 8: " + r.ko.length + " volte su " + r.conti.scene + " scene; giornate con almeno un portiere fuori dalla porta che si vede: " + r.conti.giornateKo + " su " + r.conti.giornate + " (" + Math.round(r.conti.giornateKo / r.conti.giornate * 1000) + " su 1.000) · scene: " + elenco(r.tipi);
  } });
})();
