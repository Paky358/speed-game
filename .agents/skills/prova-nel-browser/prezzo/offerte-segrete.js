// 🤫 INDOVINA IL PREZZO: LE OFFERTE DI PARTENZA SONO SEGRETE (3 dic 2026, il proprietario: «un'impostazione base di Indovina il prezzo,
// quando c'è scritto offerte, rimanga "segrete" e non "a vista"»). Profili finti, mai account veri.
// Uso (dopo copione-prova.js): await COPIONE.carica("prezzo/offerte-segrete.js"); await COPIONE.prova("pzs1")
// pzs1: nella Sala Paky sceglie Indovina il prezzo senza toccare le regole: Luca in saletta legge «offerte segrete» nella riga
//       «📜 Si gioca così», la partita parte con le offerte segrete (nella foto offerte = "segrete", niente «1 € più di un altro»),
//       e le impostazioni del gioco, aperte da zero in ogni modo (online, Bot, stesso telefono), partono da «🤫 Segrete».
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(p) { throw new Error(p); }
  COPIONE.aggiungi("pzs1", { nome: "Indovina il prezzo: offerte segrete di partenza (Sala, saletta, impostazioni)", fai: async function () {
    var S0 = await A.salaConAmici(["Luca"]), P = S0.w.Paky, L = S0.w.Luca;
    var C = await A.lanciaDallaSala("Paky", S0.S, "Il Prezzo è Giusto!");
    if (!await W.aspetta(function () { return (A.vm(C).players || []).length === 2; }, 15000)) no("nella saletta non ci sono Paky e Luca");
    var riga = await W.aspetta(function () { var r = A.regoleDi(L); return r ? r : null; }, 8000);
    if (!riga) no("Luca non legge la riga «📜 Si gioca così»");
    if (!/offerte segrete/.test(riga) || /a vista/.test(riga)) no("la riga delle regole di Luca dice «" + riga + "»");
    // le impostazioni del gioco, da zero, in ogni modo
    var g = P.SGCuore.giocoDa("prezzo");
    var modi = [];
    if (g && g.impostazioni) {
      ["online", "bot", "telefono"].forEach(function (m) {
        var box = P.document.createElement("div"), d = {};
        g.impostazioni(box, d, { el: P.SGCuore.el, modo: m, giocatori: ["Paky"] });
        var att = [].filter.call(box.querySelectorAll(".modo-chip.attiva"), function (b) { return /Segrete|A vista/.test(b.textContent); }).map(function (b) { return b.textContent; }).join("");
        if (d.offerte !== "segrete" || !/Segrete/.test(att)) no("nelle impostazioni (" + m + ") le offerte partono da «" + d.offerte + "» (tasto acceso: «" + att + "»)");
        modi.push(m);
      });
      if (!/offerte segrete/.test(g.riassunto({}))) no("il riassunto senza regole dice «" + g.riassunto({}) + "»");
    }
    // la partita parte con le offerte segrete
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 6000)) no("Paky non trova «Comincia»");
    if (!await W.aspetta(function () { var v = A.vm(C); return v.fase && v.fase !== "lobby" && v.offerte; }, 15000)) no("la partita non comincia");
    var v = A.vm(C);
    if (v.offerte !== "segrete") no("la partita è partita con le offerte «" + v.offerte + "»");
    var ok = await W.aspetta(function () { var n = L.document.querySelector(".pz-nota, .pz-sotto"); return A.vm(C).sotto === "offri" ? true : null; }, 30000);
    if (ok && /1\s?€ più di un altro/.test(A.T(L))) no("a offerte segrete Luca legge «si può offrire 1 € più di un altro»");
    return "riga di Luca «" + riga + "»; partita con offerte segrete" + (modi.length ? "; impostazioni da zero segrete in " + modi.join(", ") : " (impostazioni da zero non lette: il gioco non era tra SG.giochi)");
  } });
})();
