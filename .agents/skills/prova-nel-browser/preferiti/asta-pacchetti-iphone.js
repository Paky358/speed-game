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
    var n0 = n1(P), r = q(P, ".pk-scena").getBoundingClientRect(); await W.__dito("touchStart", 300, r.top + 200); await W.__dito("touchMove", 285, r.top + 200); await W.__dito("touchCancel"); await W.dorme(400); if (n1(P) !== n0) no("dito interrotto: da " + n0 + " a " + n1(P));
    P.document.querySelector(".pk-piede button").click(); if (!await W.aspetta(function () { return q(P, ".pk-somma"); }, 6000)) no("niente riassunto"); await W.dorme(500); if (W.scatta) await W.scatta("Ip2", "riassunto");
    var u = [].slice.call(P.document.querySelectorAll(".pk-griglia .pk-carta")).pop().getBoundingClientRect(), fr = q(P, ".pk-griglia + .pk-dito"); if (fr && fr.getBoundingClientRect().top < u.bottom - 1) no("nel riassunto la frase copre l'ultima fila");
    if (W.erroriTel().length) no(W.erroriTel()[0]); return "8 avanti e una indietro con la memoria piena";
  } });
  // ---- 📱 iPhone 15 (23 dic 2026): il telefono «si prende il dito» a metà striscia ----
  // ip3 schermo di un iPhone 15 (393x852: 659 punti in Safari, 720 dentro un'altra app), dito vero anche dai bordi, e niente sopra i pacchetti
  // ip4 il dito rubato davvero: la regola che lo vieta (touch-action) non vale, come su certi iPhone; si deve scorrere lo stesso
  // ip5 i quattro modi in cui iOS lascia a metà un gesto (avviso e poi solo i tocchi; nessun avviso; tutto annullato; annullato appena toccato)
  function misura15(P, nome, h) { document.getElementById("tel-" + nome).style.cssText = "position:absolute;top:0;left:0;border:0;width:393px;height:" + h + "px"; P.dispatchEvent(new P.Event("resize")); }
  async function avantiIndietro(P, dove) {
    var a = n1(P), i; for (i = 0; i < 3; i++) await striscia(P, -200); var b = n1(P); await striscia(P, 200); var c = n1(P);
    if (b !== a + 3 || c !== a + 2) no("BLOCCATO, " + dove + ": dalla " + a + ", tre avanti = " + b + ", una indietro = " + c);
  }
  COPIONE.aggiungi("ip3", { nome: "Pacchetti, iPhone 15: Safari e browser dentro un'altra app, anche dai bordi", fai: async function () {
    var P = await apri("Ip3", 6), alt = [659, 720], x = [];
    for (var j = 0; j < 2; j++) {
      misura15(P, "Ip3", alt[j]); await W.dorme(500); await avantiIndietro(P, "alto " + alt[j]);
      var r = q(P, ".pk-scena").getBoundingClientRect(), sopra = {};
      for (var a = 4; a < 393; a += 48) for (var b = r.top + 4; b < r.bottom; b += 48) { var e = P.document.elementFromPoint(a, b); if (!e || !e.closest(".pk-scena")) sopra[e ? e.className || e.nodeName : "niente"] = 1; }
      if (Object.keys(sopra).length) no("sopra i pacchetti c'è " + Object.keys(sopra).join(", "));
      var n0 = n1(P), y = r.top + r.height / 2;
      for (var g = 0; g < 2; g++) { var x0 = g ? 4 : 389, v = g ? 1 : -1; await W.__dito("touchStart", x0, y); for (var k = 1; k <= 6; k++) { await W.__dito("touchMove", x0 + v * 30 * k, y); await W.dorme(16); } await W.__dito("touchEnd"); await W.dorme(420); if (n1(P) !== n0 + (g ? 0 : 1)) no("dal bordo " + (g ? "sinistro" : "destro") + ": " + n1(P)); }
      x.push("alto " + alt[j] + " scorre, anche dai bordi");
    }
    if (W.scatta) await W.scatta("Ip3", "iphone15"); if (W.erroriTel().length) no(W.erroriTel()[0]); return x.join("; ");
  } });
  COPIONE.aggiungi("ip4", { nome: "Pacchetti, il telefono si prende il dito davvero (touch-action non rispettato)", fai: async function () {
    var P = await apri("Ip4", 6); misura15(P, "Ip4", 659); await W.dorme(500);
    var s = P.document.createElement("style"); s.textContent = "html,body{overscroll-behavior:none}html,body,.lb-pk,.pk-scena,.pk-scena *{touch-action:auto!important}"; P.document.head.appendChild(s);
    P.__presi = 0; P.document.addEventListener("pointercancel", function () { P.__presi++; }, true); await W.dorme(200);
    try { await avantiIndietro(P, "col dito preso dal telefono"); } catch (e) { no((e.message || e) + " · preso " + P.__presi + " volte"); } if (W.erroriTel().length) no(W.erroriTel()[0]); return "scorre; dito preso " + P.__presi + " volte";
  } });
  async function rubato(P, modo, v) {
    var sc = q(P, ".pk-scena"), r = sc.getBoundingClientRect(), t = P.document.elementFromPoint(196, r.top + r.height / 2), x0 = 196, y = r.top + r.height / 2;
    function p(tipo, x) { t.dispatchEvent(new P.PointerEvent(tipo, { bubbles: true, cancelable: true, pointerId: 77, pointerType: "touch", isPrimary: true, clientX: x, clientY: y })); }
    function d(tipo, x) { var o = new P.Touch({ identifier: 5, target: t, clientX: x, clientY: y }), su = tipo === "touchend" || tipo === "touchcancel"; t.dispatchEvent(new P.TouchEvent(tipo, { bubbles: true, cancelable: true, touches: su ? [] : [o], targetTouches: su ? [] : [o], changedTouches: [o] })); }
    p("pointerdown", x0); d("touchstart", x0); await W.dorme(16); p("pointermove", x0 + v * 12); d("touchmove", x0 + v * 12); await W.dorme(16);
    if (modo === "avviso" || modo === "muto") { if (modo === "avviso") p("pointercancel", 0); for (var k = 2; k <= 6; k++) { d("touchmove", x0 + v * 28 * k); await W.dorme(16); } d("touchend", x0 + v * 168); }
    else { if (modo === "tutto") { p("pointermove", x0 + v * 34); d("touchmove", x0 + v * 34); await W.dorme(16); } p("pointercancel", 0); d("touchcancel", x0 + v * 34); }
    await W.dorme(450);
  }
  COPIONE.aggiungi("ip5", { nome: "Pacchetti, i gesti che iOS lascia a metà: si scorre avanti e indietro, e il tocco annullato non salta niente", fai: async function () {
    var P = await apri("Ip5", 6), modi = ["avviso", "muto", "tutto"], x = []; misura15(P, "Ip5", 659); await W.dorme(500); await striscia(P, -200);
    for (var i = 0; i < modi.length; i++) { var a = n1(P); await rubato(P, modi[i], -1); var b = n1(P); await rubato(P, modi[i], 1); var c = n1(P); x.push(modi[i] + " " + a + "→" + b + "→" + c); if (b !== a + 1 || c !== a) x.push("BLOCCATO"); await striscia(P, -200); }
    var n = n1(P); await rubato(P, "subito", -1); if (n1(P) !== n) x.push("BLOCCATO: annullato appena toccato, da " + n + " a " + n1(P));
    if (/BLOCCATO/.test(x.join())) no(x.join(", ")); if (W.erroriTel().length) no(W.erroriTel()[0]); return x.join(", ");
  } });
})();
