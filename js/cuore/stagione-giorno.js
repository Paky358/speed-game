/* =========================================================
   PEZZO DEL CUORE — 📅 LA STAGIONE DEL GIORNO
   In «Trova la partita» della Mini Asta si sceglie tra quest'anno e UNA stagione passata, che cambia ogni giorno ed è
   uguale per tutti (28 dic 2026, il proprietario: «prima mettiamo la funzione trova una partita anche del 2018-2019, ma
   tienila già pronta, che magari ogni giorno facciamo un anno diverso, così diamo un motivo alla gente per aprire l'app»).
   IL CALENDARIO STA SOLO QUI: si cambia questo file e basta (js/games/asta.js e js/numeri-pagina.js lo leggono).
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;

  // ✋ FERMA: finché qui c'è una stagione, è sempre quella (il giro non parte). null = parte il giro
  var FERMA = "2018-19";
  // 📌 LE DATE DECISE A MANO: quel giorno la stagione è quella e basta, il giro degli altri giorni non si sposta. Es. "2027-01-05": "2018-19"
  var FISSE = {};
  // 🔄 IL GIRO: una al giorno, in quest'ordine, poi da capo. Il giorno GIRO_DAL tocca alla prima (anni vicini lontani tra loro: ogni giorno si cambia aria)
  var GIRO_DAL = "2026-12-28";
  var GIRO = ["2018-19", "2022-23", "2015-16", "2021-22", "2019-20", "2024-25", "2016-17", "2020-21", "2023-24", "2017-18", "2025-26"];

  // il giorno italiano, dall'ora del sito (mai quella del telefono presa così com'è, se si sa quella vera): cambia a mezzanotte per tutti insieme
  function ora() {
    var p = window.__oraStagProva; if (p) return typeof p === "function" ? p() : +p;   // (solo per le prove)
    try { var o = window.SGNube && SGNube.oraNota ? SGNube.oraNota() : null; if (o != null) return o; } catch (e) {}
    return Date.now();
  }
  function giornoDi(ms) {   // il giorno italiano di quel momento, contato in giorni
    var p = {};
    try { new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = +x.value; }); }
    catch (e) { var d = new Date(ms + 3600000); p = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }; }
    return Math.round(Date.UTC(p.year, p.month - 1, p.day) / 864e5);
  }
  function numero(data) { var x = String(data).split("-"); return Math.round(Date.UTC(+x[0], +x[1] - 1, +x[2]) / 864e5); }
  function diGiorno(n) {
    if (FERMA) return FERMA;
    var data = new Date(n * 864e5).toISOString().slice(0, 10); if (FISSE[data]) return FISSE[data];
    var i = (n - numero(GIRO_DAL)) % GIRO.length; return GIRO[i < 0 ? i + GIRO.length : i];
  }
  cuore.stagioneGiorno = {
    oggi: function () { return diGiorno(giornoDi(ora())); },
    domani: function () { return diGiorno(giornoDi(ora()) + 1); },   // (se è uguale a quella di oggi non si promette che cambia)
    ieri: function () { return diGiorno(giornoDi(ora()) - 1); },     // (chi è entrato prima di mezzanotte finisce con quella)
    // chiede l'ora del sito (una volta sola) e poi chiama fn: se il telefono aveva la data sbagliata, la stagione si corregge
    sicura: function (fn) { try { if (window.SGNube && SGNube.oraServer) SGNube.oraServer().then(fn, fn); else fn(); } catch (e) { fn(); } },
    del: function (data) { return diGiorno(numero(data)); },         // (la stagione di una data, "2027-01-05": per le prove e per chi scrive il calendario)
    prova: function (o) { if ("ferma" in o) FERMA = o.ferma; if (o.fisse) FISSE = o.fisse; }   // (solo per le prove)
  };
})();
