// 🚀 (22 dic 2026) Col lancio acceso i giochi «in arrivo» (L'Asta, il Poker…) non hanno la tessera per chi non è IL PAPPONE: le loro prove
// scritte prima non li trovano più. Si carica PER PRIMO (--carica lancio/spento.js,…) e spegne la schermata del lancio nei telefoni finti.
(function () { "use strict";
  var W = window; if (W.__lancioSpento) return; W.__lancioSpento = true;
  var apri = W.apriTel;
  W.apriTel = function (nome, opz) {
    opz = Object.assign({}, opz || {}); var prima = opz.prima;
    opz.prima = function (w) { if (w.__lancio == null) w.__lancio = false; if (prima) prima(w); };
    return apri.call(W, nome, opz);
  };
})();
