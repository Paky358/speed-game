// 📦📱 I PACCHETTI SU IPHONE (22 dic 2026, un amico del proprietario: con «Aprili tutti» le figurine non scorrevano «né a destra né a sinistra»)
// Caricare: preferiti/asta.js,preferiti/asta-album.js,preferiti/asta-pacchetti-iphone.js. Il dito VERO lo muove il copione di Node (W.__dito(tipo, x, y)).
// ip1 finto iPhone (niente requestIdleCallback né vibrazione), 6 pacchetti: l'onda, avanti e indietro col dito, le misure della memoria dei disegni
// ip2 la memoria dei disegni piena (getContext dà null, come Safari su iPhone): si scorre lo stesso fino al riassunto
(function () {
  "use strict";
  var W = window, no = COPIONE.aiuti.no;
  function q(w, s) { return w.document.querySelector(s); }
  function n1(P) { var e = [].filter.call(P.document.querySelectorAll(".pk-scena .pk-dito"), function (e) { return /\d+ \/ \d+/.test(e.textContent); })[0]; return e ? parseInt(e.textContent, 10) : 0; }
  async function striscia(P, dx, y) {
    var r = q(P, ".pk-scena").getBoundingClientRect(), x = dx < 0 ? r.width * 0.8 : r.width * 0.2, yy = r.top + r.height * (y || 0.5);
    await W.__dito("touchStart", x, yy); for (var k = 1; k <= 6; k++) { await W.__dito("touchMove", x + dx * k / 6, yy); await W.dorme(16); } await W.__dito("touchEnd"); await W.dorme(420);
  }
  async function apri(nome, quanti) {
    [].forEach.call(document.querySelectorAll("iframe"), function (f) { f.remove(); }); W.BR.tel = {};
    var stat = { al_oggi: {}, pk: { oggi: quanti } };
    W.__statFinte = function (n, g) { return g === "astafanta" ? stat : {}; };
    W.__spiaProgressi = function (n, a) { (a[4] || []).forEach(function (kv) { var k = kv[0].split("."), o = stat; for (var i = 0; i < k.length - 1; i++) o = o[k[i]] = o[k[i]] || {}; o[k[k.length - 1]] = kv[1]; }); };
    var P = await W.apriTel(nome, { x: 0, prima: function (w) {
      w.requestIdleCallback = undefined; w.cancelIdleCallback = undefined; try { Object.defineProperty(w.navigator, "vibrate", { value: undefined }); } catch (e) {}
      w.__tele = []; var pr = w.HTMLCanvasElement.prototype, gc = pr.getContext;
      pr.getContext = function () { if (w.__pieno) return null; if (!this.__vista) { this.__vista = 1; w.__tele.push(new WeakRef(this)); } return gc.apply(this, arguments); };
      w.__mb = function () { if (window.gc) window.gc(); var t = 0; w.__tele.forEach(function (r) { var c = r.deref(); if (c) t += c.width * c.height * 4; }); return Math.round(t / 1048576); };
    } });
    var f = document.getElementById("tel-" + nome); f.style.cssText = "position:absolute;top:0;left:0;border:0;width:390px;height:664px"; P.dispatchEvent(new P.Event("resize"));
    await P.SG.scaricaGioco("asta"); P.SGCuore.apriAlbum();
    if (!await W.aspetta(function () { return q(P, ".cat-cop[data-stag=oggi]"); }, 15000)) no("lo scaffale non si apre"); await W.dorme(500); q(P, ".cat-cop[data-stag=oggi]").click();
    if (!await W.aspetta(function () { return q(P, ".cat-riga .pkb"); }, 15000)) no("niente tasto dei pacchetti"); q(P, ".cat-riga .pkb").click();
    var b = await W.aspetta(function () { return [].filter.call(P.document.querySelectorAll(".pk-piede button"), function (b) { return /Aprili tutti/.test(b.textContent); })[0]; }, 8000); if (!b) no("niente «Aprili tutti»"); await W.dorme(600); b.click();
    if (!await W.aspetta(function () { return q(P, ".pk-fila"); }, 8000)) no("niente fila"); await W.dorme(900);
    await striscia(P, 230); if (!await W.aspetta(function () { return q(P, ".pk-nastro"); }, 9000)) no("la striscia vera non apre i pacchetti"); await W.dorme(900);
    return P;
  }
  COPIONE.aggiungi("ip1", { nome: "Pacchetti, finto iPhone col dito vero: avanti, indietro, memoria", fai: W.__ip1 = async function () {
    var P = await apri("Ip", 6), x = ["memoria all'inizio " + P.__mb() + " MB"], i;
    for (i = 0; i < 4; i++) { await striscia(P, -200); if (n1(P) !== i + 2) no("a sinistra, dopo " + (i + 1) + ": figurina " + n1(P)); }
    await striscia(P, 200); await striscia(P, 200); if (n1(P) !== 3) no("indietro: figurina " + n1(P));
    P.dispatchEvent(new P.Event("resize")); await W.dorme(500); await striscia(P, -200); if (n1(P) !== 4) no("dopo che la barra di Safari si muove: " + n1(P));
    var max = 0; for (i = 4; i < 30; i++) { await striscia(P, -200); max = Math.max(max, P.__mb()); } if (n1(P) !== 30) no("in fondo: " + n1(P));
    x.push("30 figurine avanti e indietro, memoria massima " + max + " MB"); if (W.erroriTel().length) no(W.erroriTel()[0]); return x.join("; ");
  } });
  COPIONE.aggiungi("ip2", { nome: "Pacchetti con la memoria dei disegni piena: si scorre lo stesso", fai: async function () {
    var P = await apri("Ip2", 6), i; await striscia(P, -200); if (n1(P) !== 2) no("parte da " + n1(P)); P.__pieno = 1;
    for (i = 0; i < 8; i++) await striscia(P, -200); var a = n1(P); await striscia(P, 200); var b = n1(P);
    if (a !== 10 || b !== 9) no("BLOCCATO: dopo 8 strisce in avanti è alla " + a + ", dopo una indietro alla " + b + " · errori " + JSON.stringify((P.__err || []).slice(0, 2)));
    if (!q(P, ".pk-senza")) no("nessun cartoncino al posto della figurina"); if (W.scatta) await W.scatta("Ip2", "memoria-piena");
    P.__pieno = 0; for (i = 0; i < 6; i++) await striscia(P, -200); if (P.document.querySelectorAll(".pk-nastro canvas").length < 1) no("tornata la memoria le figurine non si ridisegnano"); if (W.scatta) await W.scatta("Ip2", "memoria-tornata");
    // il telefono si prende il dito a meta: nessuna figurina saltata
    var n0 = n1(P), r = q(P, ".pk-scena").getBoundingClientRect(); await W.__dito("touchStart", 300, r.top + 200); await W.__dito("touchMove", 220, r.top + 200); await W.__dito("touchCancel"); await W.dorme(400); if (n1(P) !== n0) no("dito interrotto: da " + n0 + " a " + n1(P));
    P.document.querySelector(".pk-piede button").click(); if (!await W.aspetta(function () { return q(P, ".pk-somma"); }, 6000)) no("niente riassunto"); await W.dorme(500); if (W.scatta) await W.scatta("Ip2", "riassunto");
    var u = [].slice.call(P.document.querySelectorAll(".pk-griglia .pk-carta")).pop().getBoundingClientRect(), fr = q(P, ".pk-griglia + .pk-dito"); if (fr && fr.getBoundingClientRect().top < u.bottom - 1) no("nel riassunto la frase copre l'ultima fila");
    if (W.erroriTel().length) no(W.erroriTel()[0]); return "8 avanti e una indietro con la memoria piena";
  } });
})();
