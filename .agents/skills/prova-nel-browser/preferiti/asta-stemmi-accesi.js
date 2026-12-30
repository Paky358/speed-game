// 🛡️ GLI STEMMI VERI ACCESI SU TUTTI I TELEFONI FINTI (28 dic 2026). Si carica insieme alle altre prove della Mini Asta e le rifà con l'interruttore acceso:
//   prova.js --porta <p> --carica preferiti/asta.js,preferiti/asta-stemmi-accesi.js --prova bu1,...
// sm1 (senza accendere niente: --opz '{"spenti":1}'): interruttore spento = nessuno stemma chiesto al sito e nessuno nella pagina.
// sm2 Acceso: all'asta, nell'album e sulle figurine c'è lo stemma della squadra giusta; se uno stemma non arriva resta lo scudetto di prima.
// E in OGNI prova guarda il tabellone dell'asta: lo stemma è quello della squadra scritta accanto, la squadra si legge, nessun avversario tagliato coi puntini.
(function () {
  "use strict";   // (solo i posti accesi per tutti; --opz '{"stemmiTutti":1}' anche le proposte, '{"stemmiLenti":1}' stemmi che arrivano 5 secondi dopo)
  var W = window, A = COPIONE.aiuti, no = A.no;
  if (!W.__apriTelSenza) { W.__apriTelSenza = W.apriTel; W.apriTel = function (n, o) { o = Object.assign({}, o || {}); var pr = o.prima; o.prima = function (w) { w.localStorage.setItem("sg-stemmi-veri", W.__STEMMI_SPENTI ? "0" : W.__STEMMI_TUTTI ? "tutti" : "1"); if (W.__STEMMI_LENTI && !W.__STEMMI_SPENTI) lenti(w); if (pr) pr(w); }; return W.__apriTelSenza(n, o); }; }
  function siglaDi(w, nome, t) { try { var X = w.SG_FANTA_SUPERLEGA_SQUADRE, S = (w.SG_FANTA_STAGIONI || {})["superlega-2026"], Y = w.SG_FANTA_NAZIONALI_SQUADRE, Z = (w.SG_FANTA_STAGIONI || {})["nazionali-2026"], k = [X && X.SIGLE, S && S.SIGLE, Y && Y.SIGLE, Z && Z.SIGLE]; return k.some(function (o) { return o && Object.keys(o).some(function (q) { return o[q] === t && (q === nome || nome.indexOf(q) === 0); }); }) || (t === "SCF" && nome === "Friburgo"); } catch (e) { return false; } }   // (🌍 Grandi d'Europa: coi nomi lunghi la carta mostra la sigla, «LEV» per il Bayer Leverkusen)
  if (!W.__guardaTab) {
    W.__guardaTab = 1; W.__tab = { visti: 0, no: [], da: {} };
    setInterval(function () {
      if (W.__STEMMI_SPENTI) return;
      [].forEach.call(document.querySelectorAll("iframe"), function (f) {
        var d = f.contentDocument, sc = d && d.querySelector(".st-schermo:not(.vuoto)"), nm = sc && sc.querySelector(".st-nome"), T = W.__tab; if (!nm || !nm.textContent || !nm.getClientRects().length) return;
        var k = f.id + nm.textContent; if (!T.da[k]) { T.da[k] = Date.now(); return; } if (T.da[k] < 0 || Date.now() - T.da[k] < 2200) return;
        var st = sc.querySelector(".st-stemma"), sq = sc.querySelector(".st-squadra"), vs = sc.querySelector(".st-vs"), n = vs && vs.querySelector(".st-vs-n:last-of-type"); if (!sq || !sq.textContent || !st && Date.now() - T.da[k] < 9000) return; T.da[k] = -1; T.visti++;   // (dopo una ricarica l'immagine può arrivare un attimo dopo)
        var nome = st && decodeURIComponent((/asta-stemmi\/([^.]+)\./.exec(st.src) || [])[1] || ""), t = sq.textContent;
        if (!st) T.no.push(nm.textContent + " (" + t + ") senza stemma"); else if (nome.toUpperCase().indexOf(t.toUpperCase()) !== 0 && !siglaDi(f.contentWindow, nome, t)) T.no.push(t + " con lo stemma " + nome);
        else if (st.getBoundingClientRect().width < 8) T.no.push("stemma di " + t + " schiacciato");
        if (vs && vs.style.display !== "none") { var tre = vs.querySelectorAll(".st-vs-n").length > 1; if (!tre && sq.style.display === "none") T.no.push("la squadra di " + nm.textContent + " è sparita"); if (vs.scrollWidth > vs.clientWidth || n && n.getBoundingClientRect().right > vs.getBoundingClientRect().right + 0.3) T.no.push("avversario tagliato: " + t + " " + vs.textContent); }
      });
    }, 300);
    var prova0 = COPIONE.prova; COPIONE.prova = async function () { W.__tab = { visti: 0, no: [], da: {} }; W.__STEMMI_LENTI = arguments[1] && arguments[1].stemmiLenti; W.__STEMMI_TUTTI = arguments[1] && arguments[1].stemmiTutti; W.__arrivati = []; var r = await prova0.apply(this, arguments), T = W.__tab; if (T.no.length) throw new Error("tabellone: " + T.no.slice(0, 4).join(" | ")); return T.visti && typeof r === "string" ? r + " · tabellone con lo stemma giusto " + T.visti + " volte" : r; };
  }
  function lenti(w) {   // rete lenta: le immagini degli stemmi arrivano 5 secondi dopo che sono state chieste (conta quante volte lo stemma è comparso col calciatore già sul tabellone)
    var P = w.HTMLImageElement.prototype, v = Object.getOwnPropertyDescriptor(P, "src");
    Object.defineProperty(P, "src", { configurable: true, get: v.get, set: function (u) { var io = this; if (/asta-stemmi\//.test(u) && !W.__arrivato(w, u)) w.setTimeout(function () { W.__arrivati.push((w.frameElement || {}).id + String(u).split("/").pop()); v.set.call(io, u); }, 5000); else v.set.call(io, u); } });
  }
  W.__arrivati = W.__arrivati || []; W.__arrivato = function (w, u) { return W.__arrivati.indexOf((w.frameElement || {}).id + String(u).split("/").pop()) >= 0; };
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
  // le tele che si vedono nell'album (copertine dello scaffale, poi le figurine del catalogo), come impronte
  function tele(w) { return [].map.call(w.document.querySelectorAll(".cat-cop canvas, .cat-sq canvas, .lb-fig canvas"), function (c) { return c.width ? c.toDataURL().length + c.toDataURL().slice(-60) : ""; }).filter(Boolean); }
  COPIONE.aggiungi("sm3", { nome: "Stemmi veri, rete lenta: nell'album le copertine e le figurine disegnate prima che lo stemma arrivi si sistemano da sole", fai: async function () {
    var T = {};
    async function giro(nome, lento, dx) {
      W.__STEMMI_LENTI = lento; W.__arrivati = []; var P = await W.apriTel(nome, { x: dx }), L = {}; await P.SGCuore.caricaPezzo("asta");
      P.SGCuore.apriAlbum(); await W.dorme(3200); L.cop0 = tele(P); await W.dorme(9000); L.cop = tele(P);
      return L;
    }
    try { T.svelto = await giro("Paky", 0, 0); T.lento = await giro("Giulia", 1, 400); } finally { W.__STEMMI_LENTI = 0; }
    if (T.svelto.cop.length < 8) no("sullo scaffale solo " + T.svelto.cop.length + " calciatori"); if (T.svelto.cop.length !== T.lento.cop.length) no("calciatori diversi: " + T.svelto.cop.length + " e " + T.lento.cop.length);
    if (T.lento.cop0.join() === T.lento.cop.join()) no("con la rete lenta non è cambiato niente: lo stemma non è mai arrivato sulle copertine");
    var vecchi = T.lento.cop.filter(function (c, i) { return c !== T.svelto.cop[i]; }).length; if (vecchi) no(vecchi + " calciatori su " + T.lento.cop.length + " sono rimasti con lo scudetto vecchio");
    return T.lento.cop.length + " calciatori sulle copertine, tutti con lo stemma vero anche con la rete lenta";
  } });
})();
