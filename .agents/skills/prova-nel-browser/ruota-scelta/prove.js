// 🏁 RUOTA FORTUNATA: dopo ogni manche «Un'altra manche» o «Fine partita» (26 dic 2026)
// Uso: prova.js --porta P --carica preferiti/ruota2.js,ruota-scelta/prove.js --prova sc1,sc2,sc3,sc4,sc5,sc6 --rifai
// sc1 il motore: la scaletta di sempre (normale, Mistero, CruciRuota, giro veloce), poi manche normali; fine dopo la prima; tempo scaduto
// sc2 online in 2 + chi guarda: i tasti solo a chi ospita, dopo il «+N»; Luca non può scegliere; il tempo scade e si va avanti; chi arriva
//     tardi; «Un'altra manche» si legge sugli altri; «Fine partita» = classifica per tutti, anche chi guarda
// sc3 online in 4: chi ospita ricarica durante la scelta e ha ancora i tasti; fine dopo la prima manche
// sc4 stesso telefono: niente tempo (20 s fermi), i totali restano, classifica; i conti anonimi m1, m2
// sc5 contro i Bot fino alla quinta manche (niente tasti fuori posto), poi fine
// sc6 online senza nessun tocco finisce da sola alla manche di sempre; chi ospita sparisce durante la scelta: decide l'amico
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(p) { throw new Error("NO: " + p); }
  if (!W.scatta) W.scatta = async function () {};
  function mis(nome, L, Al) { var f = document.getElementById("tel-" + nome); if (!f) return; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = "0px"; f.style.top = "0px"; try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {} }
  if (!W.misuraTel) W.misuraTel = mis;
  function vm(C) { return W.vmDi(C) || {}; }
  function vedo(w, re) { return [].find.call(w.document.querySelectorAll(".ru-scelta button"), function (b) { return re.test(b.textContent) && !b.disabled && b.getClientRects().length && w.getComputedStyle(b).visibility === "visible"; }) || null; }
  function scritta(w) { var e = w.document.querySelector(".ru-scelta"); return e ? e.innerText : ""; }
  async function finche(f, ms, perche) { var t = Date.now() + ms; while (Date.now() < t) { var x = f(); if (x) return x; await W.dorme(120); } no(perche); }
  var ALTRA = /Un'altra manche/, FINE = /Fine partita/;
  function conti(w) { w.__numeriProva = { ogni: 1e9, manda: function () { return true; } }; }
  function imp(o) { return function (w) { w.__impR = Object.assign({ prenota: false, express: false, mistero: false, cruci: false, veloce: false }, o || {}); w.__RUOTA_SPIEGA = false; conti(w); }; }
  function Q(w) { return w.__RUOTA && w.__RUOTA.ultima; }
  // chi tocca risolve la frase: la manche finisce (la mossa passa da chi tiene la partita)
  async function risolvi(w, manda) {
    await finche(function () { var P = Q(w); return P && P.fase === "gira" && !w.__RUOTA.H.sigla; }, 60000, "non si arriva a girare (" + (Q(w) || {}).fase + ")");
    var P = Q(w), g = P.giocatori[P.turno]; g.soldi = 1200; manda(g, "risolvi"); await W.dorme(200); manda(g, "soluzione", P.frase);
    await finche(function () { return P.fase === "finemanche"; }, 6000, "la manche non finisce (" + P.fase + ")");
  }
  function mandaOnline(w) { return function (g, a, x) { if (g.id === (w.__RUOTA.H.io || "host")) w.__cbR.onMsg("host", { t: "azione", a: a, x: x }); else W.reteDi(g.nome).invia({ t: "azione", a: a, x: x }); }; }
  function mandaQui(w) { return function (g, a, x) { w.__RUOTA.ui().cb.onAzione(a, x); }; }
  async function online(amici, o) {
    var P = await W.apriTel("Paky", { x: 0, spiaRv: true, prima: imp(o) }), C = await W.apriStanza(P, "La Ruota Fortunata");
    for (var i = 0; i < amici.length; i++) await W.apriTel(amici[i], { hash: "gioco=ruota&stanza=" + C, x: 185 * (i + 1), prima: conti });
    if (!await W.aspetta(function () { return A.contaDentro(vm(C)) === amici.length + 1; }, 12000)) no("in saletta non ci sono tutti");
    return { P: P, C: C };
  }
  async function via(P) { if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 6000)) no("niente «Comincia»"); }
  function errori() { var e = W.erroriTel ? W.erroriTel() : []; if (e.length) no("errori: " + e.slice(0, 3).join(" / ")); }

  COPIONE.aggiungi("sc1", { nome: "Ruota: la scaletta di sempre e poi manche normali, fine quando si vuole", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }); await A.apriGioco && 0;
    w.SGCuore.aspettaGioco(w.SGCuore.giocoDa("ruota"), function () {}); await finche(function () { return w.__RUOTA; }, 15000, "la Ruota non si carica");
    w.__RUOTA_SPIEGA = false;
    var gg = [{ id: "a", nome: "Paky" }, { id: "b", nome: "Luca" }], R = { prenota: true, express: true, veloce: true, mistero: true, cruci: true, modo: "bot" };
    function chiudi(P) { while (P.fase !== "gira" && P.fase !== "vgiro") { if (P.fase === "lampo") P.lampoNessuno(); else if (P.fase === "lampofine") P.dopoLampo(); else no("fase " + P.fase); }
      var t = P.veloce ? "V" : P.cruci ? "C" : P.mist ? "M" : "N"; if (P.fase === "vgiro") P.fase = "vdecidi"; P.fase = "risolvi"; P.soluzione(P.frase); if (P.fase !== "finemanche") no("non finisce: " + P.fase); return t; }
    var P = w.__RUOTA.creaPartita(gg, 4, R), s = "", tot = 0; P.nuovaManche();
    for (var k = 0; k < 8; k++) { s += chiudi(P); var t = P.giocatori[0].totale + P.giocatori[1].totale; if (t <= tot) no("i totali non vanno avanti"); tot = t; if (k < 7) { P.dopoManche("altra"); if (P.classifica) no("«altra» chiude la partita"); } }
    if (s !== "NMCVNNNN") no("scaletta " + s);
    P.dopoManche("fine"); if (P.fase !== "fine" || !P.classifica) no("«fine» non chiude");
    var P1 = w.__RUOTA.creaPartita(gg, 4, R); P1.nuovaManche(); chiudi(P1); P1.dopoManche("fine"); if (P1.fase !== "fine" || P1.classifica.length !== 2) no("non si chiude dopo la prima");
    var P2 = w.__RUOTA.creaPartita(gg, 4, R); P2.nuovaManche(); for (k = 1; k <= 4; k++) { chiudi(P2); P2.dopoManche(); if (!!P2.classifica !== (k === 4)) no("senza tocchi alla manche " + k + ": " + P2.fase); }
    return "manche " + s + ", fine dopo 8, dopo 1, e da sola dopo 4";
  } });

  COPIONE.aggiungi("sc2", { nome: "Ruota online in 2, chi guarda e chi arriva tardi: chi ospita sceglie", fai: async function () {
    var O = await online(["Luca"]), P = O.P, C = O.C, L = W.finestra("Luca"), out = [];
    var G = await W.apriTel("Giulia", { hash: "gioco=ruota&stanza=" + C + "&guarda=1", x: 370, prima: conti });
    await via(P); W.misuraTel("Paky", 360, 640, 0);
    await risolvi(P, mandaOnline(P)); var t0 = Date.now();
    await W.dorme(600); if (vedo(P, ALTRA)) no("i tasti ci sono già mentre vola il «+N»");
    await finche(function () { return vedo(P, ALTRA) && vedo(P, FINE); }, 5000, "chi ospita non ha i due tasti"); out.push("tasti dopo " + (Date.now() - t0) + " ms");
    if (!/Un'altra manche tra \d+/.test(scritta(P))) no("non si legge il tempo: " + scritta(P));
    [["Luca", L], ["Giulia", G]].forEach(function (x) { if (x[1].document.querySelector(".ru-scelta button")) no(x[0] + " ha i tasti"); });
    await finche(function () { return /Paky sceglie/.test(scritta(L)) && /Paky sceglie/.test(scritta(G)); }, 3000, "non leggono chi sceglie: " + scritta(L) + " / " + scritta(G));
    if (P.document.querySelector(".ru-fm-cl, .classifica, .ru-rivela")) no("c'è una classifica a fine manche");
    var r = P.document.querySelector(".ru-scelta").getBoundingClientRect(); if (r.bottom > 641 || r.right > 361) no("tasti fuori a 360x640"); await W.scatta("Paky", "sc2-scelta-360"); await W.scatta("Luca", "sc2-luca");
    W.reteDi("Luca").invia({ t: "azione", a: "scelta", x: { k: vm(C).kAv, c: "fine" } }); W.reteDi("Luca").invia({ t: "azione", a: "avanti", x: vm(C).kAv });
    await W.dorme(2500); if (vm(C).fase !== "finemanche" || vm(C).scelta) no("Luca decide al posto di chi ospita");
    await finche(function () { return vm(C).manche === 2; }, 16000, "scaduto il tempo non parte la manche 2"); out.push("senza tocchi " + Math.round((Date.now() - t0) / 1000) + " s");
    var tot = vm(C).giocatori.map(function (g) { return g.totale; }).join();
    var B = await W.apriTel("Bea", { hash: "gioco=ruota&stanza=" + C, x: 555, prima: conti }); await W.dorme(2500);
    await risolvi(P, mandaOnline(P)); (await finche(function () { return vedo(P, ALTRA); }, 5000, "niente tasti alla manche 2")).click();
    await finche(function () { return /Si gioca un'altra manche/.test(scritta(L)) && /Si gioca un'altra manche/.test(scritta(G)); }, 1200, "Luca e Giulia non leggono la scelta");
    await finche(function () { return vm(C).manche === 3; }, 4000, "«Un'altra manche» non parte");
    if (vm(C).giocatori.map(function (g) { return g.totale; }).join() === tot) no("totali fermi");
    await risolvi(P, mandaOnline(P)); (await finche(function () { return vedo(P, FINE); }, 5000, "niente «Fine partita»")).click();
    await finche(function () { return /ecco la classifica/.test(scritta(L)); }, 1200, "Luca non legge «fine»");
    await finche(function () { return vm(C).fase === "fine"; }, 4000, "la partita non finisce");
    await finche(function () { return [P, L, G, B].every(function (w) { return w.document.querySelector("ol.classifica"); }); }, 20000, "la classifica non arriva a tutti: " + [P, L, G, B].map(function (w) { return !!w.document.querySelector("ol.classifica"); }));
    var n = Object.values(L.SGNumeri.memoria().q)[0] || {}; ["m1", "m2", "m3"].forEach(function (m) { if (n["g.ruota_o_" + m] !== 1) no("conti di Luca: " + JSON.stringify(n)); });
    if (Object.keys(Object.values(G.SGNumeri.memoria().q)[0] || {}).some(function (k) { return /_m\d$/.test(k); })) no("chi guarda conta come chi gioca");
    errori(); return out.join(" · ") + " · classifica a tutti e 4";
  } });

  COPIONE.aggiungi("sc3", { nome: "Ruota online in 4: chi ospita ricarica durante la scelta, poi fine dopo la prima manche", fai: async function () {
    var O = await online(["Luca", "Giulia", "Bea"]), C = O.C; await via(O.P);
    await risolvi(O.P, mandaOnline(O.P)); await finche(function () { return vedo(O.P, ALTRA); }, 5000, "niente tasti"); await W.dorme(700);
    var tot = vm(C).giocatori.map(function (g) { return g.totale; }).join();
    await W.ricarica("Paky"); var P;
    await finche(function () { P = W.finestra("Paky"); return P && P.__RUOTA && vm(C).fase === "finemanche" && vedo(P, FINE); }, 25000, "dopo la ricarica chi ospita non ha i tasti (" + vm(C).fase + ")");
    if (vm(C).giocatori.map(function (g) { return g.totale; }).join() !== tot) no("totali cambiati");
    vedo(P, FINE).click();
    await finche(function () { return ["Paky", "Luca", "Giulia", "Bea"].every(function (n) { return W.finestra(n).document.querySelector("ol.classifica"); }); }, 25000, "la classifica non arriva a tutti e 4");
    if (vm(C).classifica.length !== 4 || vm(C).manche !== 1) no("classifica " + JSON.stringify(vm(C).classifica));
    if (!/__esito/.test(JSON.stringify(W.storiaDi ? W.storiaDi(C) : "__esito"))) no("niente risultato"); errori(); return "ricaricato, stessi totali, fine alla manche 1";
  } });

  async function locale(nome, re, prima) {
    var w = await W.apriTel(nome, { x: 0, spiaRv: true, prima: prima }); W.misuraTel(nome, 390, 844, 0);
    (await finche(function () { return A.tessera(w, "La Ruota Fortunata"); }, 9000, "non trovo la Ruota")).click(); await W.dorme(600);
    if (!W.clicca(w, re, ".modo-grande")) no("manca il modo " + re); await W.dorme(900);
    if (/Quante manche/i.test(W.testo(w))) no("si legge ancora «Quante manche»");
    await W.scatta(nome, nome + "-prima"); return w;
  }
  COPIONE.aggiungi("sc4", { nome: "Ruota sullo stesso telefono: si aspetta il tocco, i totali restano, classifica", fai: async function () {
    var w = await locale("Tel", /Sullo stesso telefono/, imp());
    await finche(function () { return w.document.querySelector(".sala-riga input"); }, 5000, "non si scrivono i nomi");
    while (w.document.querySelectorAll(".sala-riga input").length < 2) { if (!W.clicca(w, /Aggiungi giocatore/)) break; await W.dorme(150); }
    var ins = [].slice.call(w.document.querySelectorAll(".sala-riga input")); ins.forEach(function (c, k) { c.value = ["Paky", "Giulia"][k] || "X" + k; c.dispatchEvent(new w.Event("input", { bubbles: true })); });
    await W.dorme(300); await via(w); await risolvi(w, mandaQui(w));
    await finche(function () { return vedo(w, ALTRA); }, 5000, "niente tasti"); await W.scatta("Tel", "sc4-scelta");
    if (/tra \d/.test(scritta(w))) no("c'è un tempo"); await W.dorme(20000); if (Q(w).fase !== "finemanche" || !vedo(w, FINE)) no("non aspetta il tocco");
    var tot = Q(w).giocatori.map(function (g) { return g.totale; }), b = vedo(w, ALTRA); b.click(); b.click();
    await finche(function () { return Q(w).manche === 2; }, 2000, "la manche 2 non parte"); if (Q(w).manche !== 2 || Q(w).giocatori.map(function (g) { return g.totale; }).join() !== tot.join()) no("totali o manche sbagliati");
    if (!/manche 2$/i.test(w.document.querySelector(".ru-cat, .ru-sopra .m").textContent.trim()) && !/manche 2(?!\/)/i.test(W.testo(w))) no("in alto non si legge «manche 2»");
    await risolvi(w, mandaQui(w)); (await finche(function () { return vedo(w, FINE); }, 5000, "niente fine")).click();
    await finche(function () { return w.document.querySelector("ol.classifica"); }, 20000, "niente classifica"); await W.scatta("Tel", "sc4-classifica");
    var n = Object.values(w.SGNumeri.memoria().q)[0] || {}; if (n["g.ruota_l_m1"] !== 1 || n["g.ruota_l_m2"] !== 1 || n["g.ruota_l_f"] !== 1) no("conti: " + JSON.stringify(n));
    errori(); return "20 s fermi, totali " + tot + ", classifica, conti " + Object.keys(n).filter(function (k) { return /ruota/.test(k); }).join(" ");
  } });
  COPIONE.aggiungi("sc5", { nome: "Ruota contro i Bot: cinque manche con la scaletta vera, poi fine", fai: async function () {
    var w = await locale("Bot", /Bot/, function (x) { x.__impR = {}; conti(x); }), s = ""; await via(w);
    for (var m = 1; m <= 5; m++) {
      await finche(function () { return Q(w) && Q(w).manche === m && !w.__RUOTA.H.sigla; }, 60000, "la manche " + m + " non parte");
      if (vedo(w, ALTRA)) no("i tasti restano nella manche " + m);
      // (le finestre e i giochi veloci dal motore; poi risolve chi tocca)
      var P = Q(w); if (m > 1 && P.fase === "spiega") { await W.dorme(500); await W.scatta("Bot", "sc5-m" + m); }
      while (["gira", "vgiro", "vlettera"].indexOf(P.fase) < 0) { if (P.fase === "spiega") w.__RUOTA.ui().cb.onAzione("avanti", w.__RUOTA.ui().vm.kAv); if (P.fase === "lampo" && P.lampo) { P.lampoNessuno(); w.__RUOTA.ui().cb.onBot(true); } await W.dorme(250); if (P.fase === "lampofine") { P.dopoLampo(); w.__RUOTA.H.kFase = ""; } }
      s += P.veloce ? "V" : P.cruci ? "C" : P.mist ? "M" : "N";
      var i = P.giocatori.findIndex(function (g) { return !g.bot; }); P.turno = i; P.giocatori[i].soldi = 1000; P.annullato = false; P.fase = "risolvi"; w.__RUOTA.ui().cb.onAzione("soluzione", P.frase);
      await finche(function () { return P.fase === "finemanche"; }, 4000, "la manche " + m + " non finisce (" + P.fase + ")");
      (await finche(function () { return vedo(w, m < 5 ? ALTRA : FINE); }, 6000, "niente tasti alla manche " + m)).click();
    }
    await finche(function () { return w.document.querySelector("ol.classifica"); }, 25000, "niente classifica");
    if (s !== "NMCVN") no("scaletta " + s); errori(); return "manche " + s + " e classifica";
  } });

  COPIONE.aggiungi("sc6", { nome: "Ruota online: senza tocchi finisce da sola; se chi ospita sparisce mentre sceglie decide l'amico", fai: async function () {
    var O = await online(["Luca", "Giulia"], { manche: 2 }), C = O.C, P = O.P; await via(P);
    await risolvi(P, mandaOnline(P)); await finche(function () { return vm(C).manche === 2; }, 18000, "non va avanti");
    await risolvi(P, mandaOnline(P)); await finche(function () { return /La partita finisce tra \d+/.test(scritta(P)); }, 4000, "non dice che finisce: " + scritta(P));
    await finche(function () { return vm(C).fase === "fine"; }, 18000, "abbandonata, non finisce");
    // un'altra partita: Paky sparisce mentre deve scegliere
    var b; await finche(function () { return P.document.querySelector("ol.classifica"); }, 20000, "niente classifica"); await W.dorme(1500);
    P.__cbR && 0; W.clicca(P, /Rivincita|Nuova partita|Gioca ancora/); await W.dorme(1500); if (vm(C).fase === "lobby" || !/gira|spiega/.test(vm(C).fase)) W.clicca(P, /Comincia/);
    await risolvi(P, mandaOnline(P)); await finche(function () { return vedo(P, ALTRA); }, 5000, "niente tasti nella rivincita"); await W.dorme(600); W.spegni("Paky");
    var chi = null; await finche(function () { chi = ["Luca", "Giulia"].filter(function (n) { return vedo(W.finestra(n), FINE); })[0]; return chi; }, 90000, "nessuno prende i tasti: " + scritta(W.finestra("Luca")));
    vedo(W.finestra(chi), FINE).click();
    await finche(function () { return ["Luca", "Giulia"].every(function (n) { return W.finestra(n).document.querySelector("ol.classifica"); }); }, 25000, "niente classifica dopo il cambio");
    return "finita da sola; sparito chi ospita, ha scelto " + chi;
  } });
})();
