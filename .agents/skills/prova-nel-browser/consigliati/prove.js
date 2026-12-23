// 🎮 PROVE DEI GIOCHI CONSIGLIATI (7 dic 2026, chat «Pagine per Google», il proprietario: «se io cerco scopa online, penso che
// sul sito ci sia solo scopa… dobbiamo farci trovare»).
// Uso: prova.js --carica consigliati/prove.js --prova gc1,gc2,gc3,gc4,gc5   (foto: prezzo/difetti/foto.js <porta> <cartella> gc3 consigliati/prove.js)
// gc1: «▶ Gioca subito contro il Bot» (#gioco=scopa&modo=bot&da=g) con il profilo: niente «Come giocate?», si gioca contro il Bot.
// gc2: lo stesso link la prima volta (senza profilo): l'ingresso, «▶ Gioca» (un tocco) e si gioca contro il Bot.
// gc3: arrivati da una pagina per Google (&da=g): in «Come giocate?» c'è «🎮 Tutti i giochi» e porta alla home; senza &da=g non c'è.
//      Foto a 360x640 e 360x780.
// gc4: fine di una Scopa contro il Bot (una mano sola): «Ti è piaciuta? Prova anche:» con Scopone, Black Jack, Poker sopra
//      «🔄 Nuova partita» ed «🏠 Esci», che restano interi e dentro lo schermo; un tocco apre lo Scopone. Foto a 360x640 e 360x780.
// gc5: la fine del core sullo stesso telefono (t.fine): la riga c'è e «↻ Rigioca» resta in vista; mai Lanterne né giochi nascosti.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  // la spia del tavolo, e (unaMano) la Scopa a una mano sola
  function spia() {
    if (W.__prepGc || !W.preparaFinestra) return;
    W.__prepGc = W.preparaFinestra;
    W.preparaFinestra = function (w, nome, opz) {
      W.__prepGc(w, nome, opz);
      if (!opz || !opz.gc) return;
      var d = Object.getOwnPropertyDescriptor(w, "SG");
      Object.defineProperty(w, "SG", { configurable: true, get: d.get, set: function (v) {
        d.set(v);
        var reg = v.registra;
        v.registra = function (g) {
          if (g && g.id === "scopa") { var av = g.avvia; g.avvia = function (t) { w.__tav = t; if (opz.unaMano && t.impostazioni) t.impostazioni.traguardo = 0; return av.apply(this, arguments); }; }
          return reg.apply(this, arguments);
        };
      } });
    };
  }
  function vistaModo(w) { var v = false, t = setInterval(function () { if (w.document.querySelector(".modo-scelta")) v = true; }, 20); return { stop: function () { clearInterval(t); return v; } }; }
  function tastoTutti(w) { return w.document.querySelector(".mg-tutti"); }
  function riga(w) { return w.document.querySelector(".prova-anche"); }
  function nomiRiga(w) { var r = riga(w); return r ? [].map.call(r.querySelectorAll(".pa-gioco"), function (b) { return b.getAttribute("data-gioco"); }) : []; }
  function dentro(w, b) { if (!b) return false; var r = b.getBoundingClientRect(); return r.height > 0 && r.top >= -1 && r.bottom <= w.innerHeight + 1 && r.left >= -1 && r.right <= w.innerWidth + 1; }
  function tastiFine(w) { return [].filter.call(w.document.querySelectorAll(".piede button"), function (b) { return /Nuova partita|Rivincita|Rigioca|Esci/.test(b.textContent) && !b.closest(".prova-anche"); }); }

  COPIONE.aggiungi("gc1", { nome: "Link «Gioca subito contro il Bot» col profilo: niente «Come giocate?», si gioca col Bot", fai: async function () {
    spia();
    var P = await W.apriTel("Paky", { x: 0, gc: true, hash: "gioco=scopa&modo=bot&da=g" });
    var sp = vistaModo(P);
    if (!await W.aspetta(function () { return P.__tav; }, 15000)) no("la Scopa non parte («" + T(P).slice(0, 100) + "»)");
    await W.dorme(600);
    if (sp.stop()) no("si è visto «Come giocate?»");
    if (P.__tav && (P.__tav.impostazioni || {}).modo !== "bot") no("non è il modo Bot: " + JSON.stringify((P.__tav || {}).impostazioni));
    if (!await W.aspetta(function () { return P.document.querySelector(".sc-mensola, .sc-mano-riga"); }, 8000)) no("non si vede il tavolo della Scopa");
    // (il link vale una volta: tornando alla home e riaprendo la Scopa c'è «Come giocate?»)
    return "ok";
  } });

  COPIONE.aggiungi("gc2", { nome: "Link «Gioca subito contro il Bot» la prima volta: l'ingresso, un tocco, si gioca col Bot", fai: async function () {
    spia();
    var P = await W.apriTel("Nuovo", { x: 0, gc: true, profilo: false, hash: "gioco=scopa&modo=bot&da=g" });
    if (!await W.aspetta(function () { return P.document.querySelector(".bp-ingresso"); }, 10000)) no("senza profilo non si apre l'ingresso («" + T(P).slice(0, 100) + "»)");
    var sp = vistaModo(P);
    if (!W.clicca(P, /Gioca/, ".bp-gioca")) no("non c'è «▶ Gioca» nell'ingresso");
    if (!await W.aspetta(function () { return P.__tav; }, 15000)) no("dopo «▶ Gioca» la Scopa non parte («" + T(P).slice(0, 100) + "»)");
    await W.dorme(600);
    if (sp.stop()) no("dopo l'ingresso si è visto «Come giocate?»");
    if (P.__tav && (P.__tav.impostazioni || {}).modo !== "bot") no("non è il modo Bot");
    return "ok";
  } });

  COPIONE.aggiungi("gc3", { nome: "Da una pagina per Google: «🎮 Tutti i giochi» in «Come giocate?» (e senza &da=g non c'è)", fai: async function () {
    var misure = [[360, 640], [360, 780]];
    for (var i = 0; i < misure.length; i++) {
      var nm = "G" + i, P = await W.apriTel(nm, { x: 0, hash: "gioco=scopa&da=g" });
      W.misuraTel(nm, misure[i][0], misure[i][1], 1150);
      if (!await W.aspetta(function () { return P.document.querySelector(".modo-scelta"); }, 10000)) no("non si apre «Come giocate?» («" + T(P).slice(0, 100) + "»)");
      await W.dorme(1200);
      var b = tastoTutti(P);
      if (!b) no("manca «🎮 Tutti i giochi»");
      else if (!dentro(P, b)) {
        // (dove la pagina scorre, basta che ci si arrivi scorrendo)
        b.scrollIntoView({ block: "end" }); await W.dorme(200);
        if (!dentro(P, b)) no("«🎮 Tutti i giochi» fuori dallo schermo a " + misure[i].join("x"));
      }
      await W.scatta(nm, "come-giocate-tutti-" + misure[i].join("x"));
      if (i === 0) {
        b.click();
        if (!await W.aspetta(function () { return P.document.querySelectorAll(".tessera").length > 8; }, 6000)) no("«Tutti i giochi» non porta alla home con i giochi");
        // ancora da Google (la stessa scheda): un altro gioco dalla home ha il tasto
        var t2 = A.tessera(P, "Black Jack"); if (t2) { t2.click(); if (await W.aspetta(function () { return P.document.querySelector(".modo-scelta"); }, 6000) && !tastoTutti(P)) no("dopo la home, «Come giocate?» di Black Jack senza «Tutti i giochi»"); }
      }
      var f = document.getElementById("tel-" + nm); if (f) f.remove();
    }
    // senza &da=g il tasto non c'è
    var Q = await W.apriTel("Senza", { x: 0, hash: "gioco=scopa" });
    if (!await W.aspetta(function () { return Q.document.querySelector(".modo-scelta"); }, 10000)) no("senza da=g non si apre «Come giocate?»");
    await W.dorme(500);
    if (tastoTutti(Q)) no("senza &da=g c'è «Tutti i giochi»");
    return "ok";
  } });

  async function giocaUna(w) {
    var c = w.document.querySelector(".sc-mano-riga .sc-carta"); if (!c) return false;
    c.click(); await W.dorme(120);
    for (var i = 0; i < 6; i++) {
      if (!w.document.querySelector(".sc-mano-riga .sc-carta.sel")) break;
      var cap = w.document.querySelector(".sc-terra .sc-carta.cap"); if (!cap) break;
      cap.click(); await W.dorme(90);
    }
    return true;
  }
  function fineScopa(w) { return [].some.call(w.document.querySelectorAll(".piede button"), function (b) { return /Nuova partita/.test(b.textContent); }); }
  COPIONE.aggiungi("gc4", { nome: "Fine di una Scopa contro il Bot: «Prova anche» (Scopone, Black Jack, Poker) sopra i tasti di fine", fai: async function () {
    spia();
    var misure = [[360, 640], [360, 780]];
    for (var i = 0; i < misure.length; i++) {
      var nm = "S" + i, P = await W.apriTel(nm, { x: 0, gc: true, unaMano: true, hash: "gioco=scopa&modo=bot&da=g" });
      W.misuraTel(nm, misure[i][0], misure[i][1], 1150);
      if (!await W.aspetta(function () { return P.__tav; }, 15000)) no("la Scopa non parte");
      var fino = Date.now() + 240000;
      while (Date.now() < fino && !fineScopa(P)) {
        // (salta il riepilogo di fine mano se c'è un tasto per andare avanti)
        var avanti = [].find.call(P.document.querySelectorAll(".piede button"), function (b) { return /Avanti|Continua|Vedi/.test(b.textContent); });
        if (avanti && !P.document.querySelector(".sc-mensola")) { avanti.click(); await W.dorme(300); continue; }
        await giocaUna(P); await W.dorme(250);
      }
      if (!fineScopa(P)) no("la mano non finisce in 4 minuti («" + T(P).slice(0, 120) + "»)");
      if (!await W.aspetta(function () { return riga(P); }, 5000)) no("a fine Scopa col Bot manca «Ti è piaciuta? Prova anche:» a " + misure[i].join("x"));
      await W.dorme(900);
      var ids = nomiRiga(P);
      // (col lancio il Poker è «in arrivo»: al suo posto il primo che manca della stessa categoria, la Scopa a coppie)
      var pokerVisto = P.SGCuore.giochi.some(function (g) { return g.id === "poker"; }), attesi = pokerVisto ? "scopone,blackjack,poker" : "scopone,blackjack,scopa2v2";
      if (ids.join(",") !== attesi) no("i consigliati della Scopa sono «" + ids.join(",") + "» (attesi " + attesi + ")");
      var tf = tastiFine(P);
      if (tf.length < 2) no("i tasti di fine sono " + tf.length);
      tf.forEach(function (b) { if (!dentro(P, b)) no("«" + b.textContent.trim() + "» fuori dallo schermo a " + misure[i].join("x")); });
      var r = riga(P).getBoundingClientRect();
      tf.forEach(function (b) { var q = b.getBoundingClientRect(); if (q.top < r.bottom - 1) no("la riga copre «" + b.textContent.trim() + "»"); });
      if (!dentro(P, riga(P))) no("la riga «Prova anche» esce dallo schermo a " + misure[i].join("x"));
      await W.scatta(nm, "fine-scopa-bot-" + misure[i].join("x"));
      if (i === misure.length - 1) {
        riga(P).querySelector(".pa-gioco").click();
        if (!await W.aspetta(function () { return P.document.querySelector(".modo-scelta"); }, 8000)) no("il tocco sullo Scopone non apre «Come giocate?»");
        else if (!/Scopone/.test(T(P))) no("si apre un altro gioco: «" + T(P).slice(0, 80) + "»");
        if (P.document.querySelector(".sc-mensola, .prova-anche")) no("dopo il tocco resta la Scopa sotto");
      }
      var f = document.getElementById("tel-" + nm); if (f) f.remove();
    }
    return "ok";
  } });

  COPIONE.aggiungi("gc5", { nome: "Fine del core sullo stesso telefono: la riga c'è, «↻ Rigioca» in vista, mai nascosti né Lanterne", fai: async function () {
    spia();
    var P = await W.apriTel("Fine", { x: 0, gc: true, hash: "gioco=scopa&modo=bot" });
    W.misuraTel("Fine", 360, 640, 1150);
    if (!await W.aspetta(function () { return P.__tav; }, 15000)) no("la Scopa non parte");
    await W.dorme(400);
    P.__tav.fine([{ nome: "Fine", pos: 1 }, { nome: "Bot", pos: 2, bot: true }]);
    if (!await W.aspetta(function () { return riga(P); }, 4000)) no("nella fine del core manca la riga");
    var rig = [].find.call(P.document.querySelectorAll(".piede button"), function (b) { return /Rigioca/.test(b.textContent); });
    if (!rig || !dentro(P, rig)) no("«↻ Rigioca» non è in vista");
    // la tabella: mai Lanterne né giochi nascosti, sempre 3 giochi per ogni gioco visibile
    var tab = P.SGCuore.PROVA_ANCHE, nasc = { garapesca: 1, navale: 1, pendolo: 1, taboo: 1, tombola: 1, lanterne: 1 };
    Object.keys(tab).forEach(function (k) { tab[k].forEach(function (x) { if (nasc[x]) no(k + " consiglia " + x); if (x === k) no(k + " consiglia sé stesso"); }); if (tab[k].length !== 3) no(k + " ha " + tab[k].length + " consigliati"); });
    P.SGCuore.giochi.forEach(function (g) { if (g.id !== "lanterne" && !tab[g.id]) no("manca la riga di " + g.id + " in PROVA_ANCHE"); });
    return "ok";
  } });
})();

// ---- (7 dic 2026, secondo giro: «sistemalo tutto») i giochi che disegnano da sé i tasti di fine ----
// gc6: Tris contro il Bot (si tocca la prima casella libera finché finisce), a 360x640 e 360x780.
// gc7: Air Hockey contro il Bot (chi gioca sta fermo: vince il Bot), 360x640.
// gc8: Al Galoppo! contro i Bot (chi gioca sta fermo), 360x640.
// Ognuna: c'è «Ti è piaciuta? Prova anche:» coi 3 giochi della tabella; i tasti di fine interi nello schermo, non coperti;
// il tocco su una copertina apre «Come giocate?» di quel gioco. Foto con prezzo/difetti/foto.js.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  var TF = /(Nuova partita|Rivincita|Rigioca|Gioca ancora)/;
  function riga(w) { return w.document.querySelector(".prova-anche"); }
  function tastiFine(w) { return [].filter.call(w.document.querySelectorAll("#app button"), function (b) { return (TF.test(b.textContent) || /Esci/.test(b.textContent)) && !b.closest(".prova-anche") && b.getClientRects().length && !/saletta|stessi amici|\?/.test(b.textContent) && b.getAttribute("aria-label") !== "Esci"; }); }
  function fine(w) { return [].some.call(w.document.querySelectorAll("#app button"), function (b) { return TF.test(b.textContent) && !/\?|saletta|stessi amici/.test(b.textContent) && b.getClientRects().length; }); }
  function dentro(w, r) { return r.height > 0 && r.top >= -1 && r.bottom <= w.innerHeight + 1 && r.left >= -1 && r.right <= w.innerWidth + 1; }
  async function finoAllaFine(id, misure, mossa, ms, foto) {
    for (var i = 0; i < misure.length; i++) {
      var nm = id + i, P = await W.apriTel(nm, { x: 0, hash: "gioco=" + id + "&modo=bot" });
      W.misuraTel(nm, misure[i][0], misure[i][1], 1150);
      var fino = Date.now() + ms;
      while (Date.now() < fino && !fine(P)) { try { if (mossa) await mossa(P); } catch (e) {} await W.dorme(300); }
      if (!fine(P)) { no(id + ": la partita non finisce («" + T(P).slice(0, 120) + "»)"); continue; }
      if (!await W.aspetta(function () { return riga(P); }, 6000)) { no(id + ": a fine partita manca «Prova anche» a " + misure[i].join("x")); await W.scatta(nm, "fine-" + id + "-" + misure[i].join("x") + "-SENZA"); continue; }
      await W.dorme(1700);   // (dopo il ricontrollo dell'aggancio)
      if (!riga(P)) { no(id + ": la riga è sparita dopo il ricontrollo a " + misure[i].join("x")); continue; }
      var ids = [].map.call(riga(P).querySelectorAll(".pa-gioco"), function (b) { return b.getAttribute("data-gioco"); });
      var att = P.SGCuore.PROVA_ANCHE[id].join(",");
      if (ids.join(",") !== att) no(id + ": consigliati «" + ids.join(",") + "» invece di «" + att + "»");
      var rr = riga(P).getBoundingClientRect();
      if (!dentro(P, rr)) no(id + ": la riga esce dallo schermo");
      tastiFine(P).forEach(function (b) {
        var q = b.getBoundingClientRect();
        if (!dentro(P, q)) no(id + ": «" + b.textContent.trim() + "» fuori dallo schermo a " + misure[i].join("x"));
        if (q.top < rr.bottom - 1 && q.bottom > rr.top + 1 && q.left < rr.right && q.right > rr.left) no(id + ": la riga copre «" + b.textContent.trim() + "»");
      });
      W.__gcLog = (W.__gcLog || []).concat([id + " " + misure[i].join("x") + (riga(P).classList.contains("pa-piccola") ? " (piccola)" : "")]);
      if (foto) await W.scatta(nm, "fine-" + id + "-" + misure[i].join("x"));
      if (i === misure.length - 1) {
        var primo = riga(P).querySelector(".pa-gioco"), dove = primo.getAttribute("data-gioco");
        primo.click();
        if (!await W.aspetta(function () { return P.document.querySelector(".modo-scelta"); }, 8000)) no(id + ": il tocco su " + dove + " non apre «Come giocate?»");
      }
      var f = document.getElementById("tel-" + nm); if (f) f.remove();
    }
    return (W.__gcLog || []).join(" · ");
  }
  COPIONE.aggiungi("gc6", { nome: "Tris contro il Bot: «Prova anche» sopra Rivincita ed Esci", fai: async function () {
    W.__gcLog = [];
    return await finoAllaFine("tris", [[360, 640], [360, 780]], async function (P) { var c = [].find.call(P.document.querySelectorAll(".tr-cella"), function (b) { return !b.disabled && !b.textContent.trim() && !b.querySelector("svg"); }); if (c) c.click(); }, 90000, true);
  } });
  COPIONE.aggiungi("gc7", { nome: "Air Hockey contro il Bot (fermi: vince il Bot): «Prova anche» a fine partita", fai: async function () {
    W.__gcLog = [];
    return await finoAllaFine("hockey", [[360, 640]], null, 300000, true);
  } });
  COPIONE.aggiungi("gc8", { nome: "Al Galoppo! contro i Bot (fermi): «Prova anche» a fine corsa", fai: async function () {
    W.__gcLog = [];
    return await finoAllaFine("horto", [[360, 640]], null, 300000, true);
  } });
})();
