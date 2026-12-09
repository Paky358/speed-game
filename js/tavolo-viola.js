// 🟣 IL TAVOLO VIOLA (6-7 dic 2026): il panno viola, il legno di noce e il filo d'ottone, scritti UNA volta sola per tutti i tavoli
// da gioco: Scopa, Scopa a coppie, Scopone (js/games/scopa.js), Black Jack (js/games/blackjack.js) e Poker (js/games/poker.js).
// Le immagini sono di Gemini (carte/tavoli/, testi in D:/SG-tavoli-prove/gemini-panno.md): se non arrivano resta il colore sotto,
// fatto con la sfumatura. Pezzo «tavolo» di js/elenco-giochi.js (arriva prima di «scopa» e di «blackjack»).
(function () {
  "use strict";
  var VIOLA = "radial-gradient(85% 62% at 50% 44%,#5a3460 0%,#3b2354 46%,#2a173e 74%,#140a1f 100%)";
  var NOCE = "linear-gradient(90deg,#4a2915,#7a4a28 50%,#45260f)";   // (il legno, se l'immagine non arriva)
  window.SGTavolo = {
    viola: VIOLA,
    // il panno: l'immagine stesa «a coprire», sopra la sfumatura viola
    panno: "url(carte/tavoli/panno-viola.webp) center/cover no-repeat," + VIOLA,
    // il legno della sponda: la luce in alto, l'immagine del noce, sotto il colore del noce
    noce: "linear-gradient(rgba(255,214,170,.16),rgba(0,0,0,0) 28%,rgba(0,0,0,.3)),url(carte/tavoli/noce.webp) center/cover no-repeat," + NOCE,
    // il legno per le sponde tonde (Black Jack, Poker): l'immagine a misura vera, ripetuta (stesa su tutto un tavolo ovale si
    // ingrandirebbe troppo e sembrerebbe liscia); luce e ombra le mette ogni gioco sul suo bordo
    legno: "url(carte/tavoli/noce.webp) center/auto 120px repeat," + NOCE,
    nocePieno: "#5c3418",   // (dove serve un colore solo)
    // il filo d'ottone tra il panno e il legno (dall'alto: luce, ottone, ombra)
    ottone: "linear-gradient(#ffe7a2,#c99a3c 55%,#7a5a1c)",
    ottoneChiaro: "#ffe7a2", ottoneMedio: "#c99a3c", ottoneScuro: "#7a5a1c",
    // i rombi di madreperla sulla sponda
    madreperla: "linear-gradient(135deg,#fffaf0,#cbbfa8)"
  };
})();
