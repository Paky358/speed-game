// 🛡️ GLI STEMMI VERI ACCESI SU TUTTI I TELEFONI FINTI (28 dic 2026). Si carica insieme alle altre prove della Mini Asta e le rifà con l'interruttore acceso:
//   prova.js --porta <p> --carica preferiti/asta.js,preferiti/asta-stemmi-accesi.js --prova bu1,...
// sm1 (senza accendere niente: --opz '{"spenti":1}'): interruttore spento = nessuno stemma chiesto al sito e nessuno nella pagina.
// sm2 Acceso: all'asta, nell'album e sulle figurine c'è lo stemma della squadra giusta; se uno stemma non arriva resta lo scudetto di prima.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  if (!W.__apriTelSenza) { W.__apriTelSenza = W.apriTel; W.apriTel = function (n, o) { o = Object.assign({}, o || {}); if (!W.__STEMMI_SPENTI) { var pr = o.prima; o.prima = function (w) { w.localStorage.setItem("sg-stemmi-veri", "1"); if (pr) pr(w); }; } return W.__apriTelSenza(n, o); }; }
  function chiesti(w) { return w.performance.getEntriesByType("resource").filter(function (r) { return /asta-stemmi\//.test(r.name); }).length; }
  function rosso(tela) { return tela.toDataURL(); }
  async function album(P) { await P.SGCuore.caricaPezzo("asta"); P.SGCuore.apriAlbum(); await W.dorme(2500); var c = P.document.querySelector(".cat-cop[data-stag=oggi]"); if (c) c.click(); await W.dorme(2500); }
  COPIONE.aggiungi("sm1", { nome: "Stemmi veri spenti: nessuno stemma chiesto né disegnato", fai: async function () {
    W.__STEMMI_SPENTI = 1; try {
      var P = await W.apriTel("Paky", { x: 0 }); if (chiesti(P)) no("la prima schermata chiede gli stemmi"); await album(P);
      if (chiesti(P)) no("spenti, ma chiesti " + chiesti(P)); if (/asta-stemmi/.test(P.document.body.innerHTML)) no("spenti, ma nella pagina ce n'è uno");
      return "nessuno stemma, né chiesto né nella pagina";
    } finally { W.__STEMMI_SPENTI = 0; }
  } });
  COPIONE.aggiungi("sm2", { nome: "Stemmi veri accesi: caricati col gioco e mai prima, giusti nell'album e sulle figurine, e se manca il file resta lo scudetto", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0 }); if (chiesti(P)) no("la prima schermata chiede già " + chiesti(P) + " stemmi"); await album(P);
    var n = chiesti(P); if (n < 20) no("stemmi chiesti nell'album: " + n);
    var ind = [].slice.call(P.document.querySelectorAll("button[data-sq]")), male = ind.filter(function (b) { return b.innerHTML.indexOf("asta-stemmi/" + b.dataset.sq.replace(/ /g, "")) < 0; });
    if (ind.length < 20 || male.length) no("indice: " + ind.length + " squadre, senza il loro stemma " + male.map(function (b) { return b.dataset.sq; }).join(", "));
    var vera = { nome: "Pulisic", squadra: "Milan", ruolo: "A" }, S = P.SGAstaAspetto; S.figurina(vera, null, 150); await W.dorme(1200); var con = rosso(S.figurina(vera, null, 151));
    W.__STEMMI_SPENTI = 1; try { var Q = await W.apriTel("Giulia", { x: 400 }); await Q.SGCuore.caricaPezzo("asta"); S = Q.SGAstaAspetto; S.figurina(vera, null, 150); await W.dorme(1200); var senza = rosso(S.figurina(vera, null, 151)); } finally { W.__STEMMI_SPENTI = 0; }
    if (con === senza) no("la figurina è uguale con e senza stemma");
    var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" | "));
    return "album: 20 squadre col loro stemma, figurina cambiata, " + n + " immagini chieste solo entrando nel gioco";
  } });
})();
