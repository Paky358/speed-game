// 🔤 ar1 (27 dic 2026): le squadre col loro articolo in tutte le scritte della Mini Asta (col VAR usciva «GOL DEL SAMPDORIA!»).
// Tutte le squadre di tutte le stagioni (data/asta-fanta.js e data/fanta-20xx.js), con conArt e delSq del gioco, contro la tabella scritta a mano.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  var GIUSTI = { Atalanta: "l'", Benevento: "il ", Bologna: "il ", Brescia: "il ", Cagliari: "il ", Carpi: "il ", Chievo: "il ", Como: "il ", Cremonese: "la ", Crotone: "il ", Empoli: "l'", Fiorentina: "la ", Frosinone: "il ", Genoa: "il ", Inter: "l'", Juventus: "la ", Lazio: "la ", Lecce: "il ", Milan: "il ", Monza: "il ", Napoli: "il ", Palermo: "il ", Parma: "il ", Pescara: "il ", Pisa: "il ", Roma: "la ", SPAL: "la ", Salernitana: "la ", Sampdoria: "la ", Sassuolo: "il ", Spezia: "lo ", Torino: "il ", Udinese: "l'", Venezia: "il ", Verona: "il " };
  var DI = { "l'": "dell'", "il ": "del ", "la ": "della ", "lo ": "dello " };
  COPIONE.aggiungi("ar1", { nome: "🔤 le squadre di tutte le stagioni col loro articolo (la Sampdoria, dello Spezia…)", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }); await w.SG.scaricaGioco("asta");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), F = {}, ag = "function costruisciMazzoFanta(n) {";
    src = src.replace(ag, "FUORI.art = conArt; FUORI.del = delSq; " + ag); new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    var sq = {}, ko = [];
    function prendi(L) { Object.keys(L || {}).forEach(function (r) { Object.keys(L[r]).forEach(function (f) { (L[r][f] || []).forEach(function (k) { k = typeof k === "string" ? k : k.k; var m = /\(([^)]+)\)$/.exec(k); if (m) sq[m[1]] = 1; }); }); }); }
    prendi(w.SG_FANTA_CALCIATORI);
    for (var a = 2015; a <= 2025; a++) { await w.SGCuore.caricaPezzo("asta-" + a); }
    Object.keys(w.SG_FANTA_STAGIONI || {}).forEach(function (s) { prendi(w.SG_FANTA_STAGIONI[s].CALCIATORI); });
    Object.keys(sq).forEach(function (s) {
      var g = GIUSTI[s]; if (!g) { ko.push(s + ": squadra nuova, manca nella tabella della prova"); return; }
      if (F.art(s) !== g + s) ko.push(F.art(s) + " (giusto: " + g + s + ")");
      if (F.art(s, true) !== DI[g] + s) ko.push(F.art(s, true) + " (giusto: " + DI[g] + s + ")");
      if (F.del(s) !== DI[g] + s) ko.push("banditore: " + F.del(s));
    });
    if (src.indexOf('"⚽ GOL " + conArt(sqA, true).toUpperCase()') < 0) no("la scritta del VAR non usa più conArt");
    if (ko.length) no(ko.join(" · "));
    return Object.keys(sq).length + " squadre giuste, es. " + ["Sampdoria", "Spezia", "Empoli", "SPAL"].map(function (s) { return "GOL " + F.art(s, true).toUpperCase(); }).join(", ");
  } });
})();
