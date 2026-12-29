// 📋 LE PAGELLE A RUOTA di «Trova la partita» (28 dic 2026; il proprietario: «esce il voto del portiere dell'ultimo, poi il difensore, centrocampista,
// centrocampista, attaccante, senza aspettare e cliccare avanti, esce a ruota quello dopo»; «se magari lo clicca la metà delle persone, si va avanti»).
// Si usa con preferiti/asta-trova-insieme.js (gli aiuti COPIONE.__ti). L'asta si salta: le rose si riempiono da sole e resta un calciatore solo.
// pr1 da soli coi Bot, nessuno tocca (i tempi) · pr2 da soli coi Bot, si tocca sempre · pr3 due veri e due Bot, tocca uno solo · pr4 quattro veri: uno non
// basta, due sì, nessun tocco finto · pr5 chi tiene il tavolo esce nell'intervallo · pr6 un amico esce alla fine (restano in 3: ne bastano 2) ·
// pr7 un amico ricarica la pagina durante le pagelle · pr9 un amico riceve tutto con 6 secondi di ritardo · pr8 la partita privata tra amici: come prima («Avanti ▶» solo di chi la tiene)
// prm (misura, anche sulle versioni di prima): W.__prmTocca = 0 nessuno tocca, 1 chi tiene il tavolo tocca appena può
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, X = COPIONE.__ti, EV = {}, TOC = {}, NOMI = [];
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vis(e) { var r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && e.ownerDocument.defaultView.getComputedStyle(e).visibility !== "hidden"; }
  function bott(n, re) { return qa(W.finestra(n), "button").filter(function (b) { return !b.disabled && vis(b) && re.test((b.textContent || "").replace(/\s+/g, " ").trim()); })[0] || null; }
  async function foto(n, f) { if (W.scatta) await W.scatta(n, f); }
  // ogni telefono segna quando fa le cose (l'ora del PC: la stessa per tutti)
  function spia(n) {
    var w = W.finestra(n); if (!w || w.__spiaPr) return; w.__spiaPr = 1; var E = EV[n] = EV[n] || {}, prec = "";
    function segna(k) { if (!E[k]) E[k] = Date.now(); }
    w.__stSempre = 1; w.SG_PROVA_PIANO = function (cosa, g, info) { segna(cosa); (E.pt = E.pt || {})[cosa] = Math.round((info && info.pt) || 0); var Tv = tavolo(); if (!Tv || Tv.h !== n || E["giro" + cosa]) return; E["giro" + cosa] = 1; if (cosa === "intervallo" || cosa === "finale") vel(false); if (cosa === "ripresa") vel(true); };
    w.__ivPr = w.setInterval(function () {
      var p = w.document.querySelector(".st-pag.on"); if (w.document.querySelector(".st-rivela.st-finita")) segna("podio"); if (!p) return;
      if (p.querySelector(".st-oro")) segna("oro");
      var ros = qa(w, ".st-pag.on .st-pfb"), aperte = ros.filter(function (r) { return r.querySelector(".nasc"); }).length, voti = qa(w, ".st-pag.on.fin .st-pv:not(.nasc)").length;
      if (aperte > 1) E.saltata = "due rose aperte insieme";
      if (voti && !E["v" + voti]) E["v" + voti] = Date.now();
      if (ros.length > 1 && ros[ros.length - 2].querySelector(".nasc")) E.saltata = "una rosa con voti mai usciti";
      if (/Aspettiamo/.test(p.textContent)) E.aspetta = (E.aspetta || 0) + 1;
      var c = qa(w, ".st-pag.on .st-pag-chi img").filter(function (i) { var r = i.getBoundingClientRect(); return r.width > 15 && r.right <= p.getBoundingClientRect().right; }).length, b = p.querySelector(".st-pag-av"), s = c + "|" + (b ? b.textContent.trim() : "-"); if (s !== prec) { prec = s; (E.tasto = E.tasto || []).push([Date.now(), s]); }
    }, 40);
  }
  function tavolo() { for (var i = 0; i < NOMI.length; i++) { var w = W.finestra(NOMI[i]), st = w && w.__stFanta; if (st && !st.morto && st.iniziata) return { h: NOMI[i], w: w, st: st }; } return null; }
  function vel(si) { var T = tavolo(); if (!T) return; var b = T.w.document.querySelector(".st-bar-vel"); if (b && b.classList.contains("on") !== si) b.click(); }   // (la giornata si guarda al doppio, le pagelle ai tempi veri)
  async function scorcia(nomi, priv) {   // l'asta in un attimo: tutte le rose piene, resta il calciatore di adesso per chi tiene il tavolo
    NOMI = nomi.slice(); EV = {}; TOC = {};
    var T = await W.aspetta(function () { var t = tavolo(); return t && t.st.fase === "asta" && t.st.asta ? t : null; }, 60000); if (!T) no("l'asta non parte");
    if (!priv && T.st.giocatori.length !== 4) no("al tavolo sono in " + T.st.giocatori.length);
    var SL = { P: 1, D: 1, C: 2, A: 1 }, ora = T.st.asta.carta, G = T.st.giocatori, io = G.filter(function (g) { return g.nome === T.h; })[0];
    T.st.mazzo.filter(function (c) { return c !== ora && c.nome !== ora.nome; }).forEach(function (c) {
      var g = G.filter(function (x) { return (x.conta[c.ruolo] || 0) + (x === io && c.ruolo === ora.ruolo ? 1 : 0) < SL[c.ruolo]; })[0]; if (!g) return;
      g.crediti -= 1; g.kit.push({ nome: c.nome, squadra: c.squadra, ruolo: c.ruolo, tier: c.tier, prezzo: 1 }); g.conta[c.ruolo] = (g.conta[c.ruolo] || 0) + 1;
    });
    T.st.mazzo = [ora]; NOMI.forEach(spia);
    var ok = await W.aspetta(function () { var b = bott(T.h, /Lo prendo a|Rilancio|Rialzo/); if (b) b.click(); if (T.st.fase === "scambi") { NOMI.forEach(function (n) { var c = bott(n, /Si gioca|Pronto/); if (c) c.click(); }); } return T.st.fase === "fine"; }, 90000);
    if (!ok) no("l'asta non finisce: fase " + T.st.fase + " «" + X.T(T.h).slice(0, 200) + "»");
    await W.dorme(2500); vel(true); return T;
  }
  function pagina(n) { var w = W.finestra(n), p = w && w.document.querySelector(".st-pag.on"); if (!p) return null; var r = qa(w, ".st-pag.on.fin .st-pfb").length; return r ? "rf" + r : /primo tempo/.test(p.textContent) && !p.classList.contains("live") ? "ri1" : null; }
  function tocca(n) { var b = bott(n, /^Avanti ▶/); if (!b) return false; b.click(); return true; }
  // fino al podio di tutti; chi: { nome: ms dopo l'inizio della rosa } = chi tocca «Avanti ▶» a ogni pagina; o.a(nome della pagina) = cosa fare lì
  async function fino(nomi, chi, o) {
    o = o || {}; var viste = {}, t0 = Date.now();
    while (Date.now() - t0 < 420000) {
      NOMI.forEach(spia);
      for (var i = 0; i < NOMI.length; i++) {
        var n = NOMI[i], pg = pagina(n); if (!pg) continue; var k = n + pg; if (!viste[k]) viste[k] = Date.now();
        if (chi && chi[n] != null && !TOC[k] && Date.now() - viste[k] >= chi[n] && tocca(n)) TOC[k] = Date.now();
        if (o.a && !viste["a" + pg]) { viste["a" + pg] = 1; await o.a(pg, n); }
      }
      if (nomi.every(function (n) { return EV[n] && EV[n].podio; })) { await W.dorme(600); return; }
      await W.dorme(30);
    }
    no("il podio non arriva a tutti: " + nomi.map(function (n) { return n + " «" + X.T(n).slice(0, 120) + "»"; }).join(" · "));
  }
  function s(a, b) { return a && b ? +((b - a) / 1000).toFixed(1) : "?"; }
  function tempi(n) { var E = EV[n], f0 = E.rf1 || E.v1 - 800; return { intervallo: s(E.intervallo + 1500, E.ripresa), finali: s(f0, E.podio), rose: [1, 2, 3, 4].map(function (i) { return E["rf" + i] ? s(E["rf" + i], E["rf" + (i + 1)] || E.oro) : null; }).filter(Boolean), tot: +(s(E.intervallo + 1500, E.ripresa) + s(f0, E.podio)).toFixed(1), voto: s(E.v1, E.v2) }; }
  function insieme(nomi, quanto) {   // stesse pagine e stesso podio nello stesso momento
    var m = 0, dove = "";
    ["ri1", "ripresa", "rf1", "rf2", "rf3", "rf4", "oro", "podio"].forEach(function (k) { var l = nomi.map(function (n) { return EV[n] && EV[n][k]; }).filter(Boolean); if (l.length < 2) return; var d = Math.max.apply(null, l) - Math.min.apply(null, l); if (d > m) { m = d; dove = k; } });
    if (m > (quanto || 600)) no("i telefoni non sono insieme: " + m + " ms a " + dove); return "insieme entro " + m + " ms";
  }
  function pulite(nomi) {
    nomi.forEach(function (n) { var E = EV[n] || {}; if (E.saltata) no(n + ": " + E.saltata); if (E.aspetta) no(n + " legge ancora «Aspettiamo»"); if (!E.v20) no(n + ": non ha visto tutti i 20 voti"); });
    var p = nomi.map(function (n) { return qa(W.finestra(n), ".st-gradino .st-cart").map(function (x) { return x.textContent; }).join("/"); }); if (p.some(function (x) { return x !== p[0] || !x; })) no("podi diversi: " + p.join(" ≠ "));
    var er = W.erroriTel ? W.erroriTel() : []; if (er.length) no("errori: " + er.slice(0, 3).join(" / "));
  }
  function gancio(w) {   // (pr9: i messaggi che arrivano a un ospite si possono rallentare)
    if (w.__cbPr || !w.SGNet) return; w.__cbPr = { lento: function () { return 0; } }; var en = w.SGNet.entra;
    w.SGNet.entra = function (cod, cb, o) { if (cb && cb.onMsg && !(o && o.tieni)) { var f = cb.onMsg; cb.onMsg = function (m) { var ms = w.__cbPr.lento(), me = this, ar = arguments; if (!ms) return f.apply(me, ar); w.setTimeout(function () { f.apply(me, ar); }, ms); }; } return en.apply(this, arguments); };
  }
  async function apri(nomi) { X.via(); for (var i = 0; i < nomi.length; i++) { await X.solo(nomi[i], null, gancio); } }
  function tastiVisti(n) { return (EV[n].tasto || []).map(function (x) { return x[1]; }); }

  COPIONE.aggiungi("prm", { nome: "Pagelle: i tempi, da soli coi Bot", fai: async function () {
    await apri(["Paky"]); await scorcia(["Paky"]); await fino(["Paky"], W.__prmTocca ? { Paky: 0 } : null); return JSON.stringify(tempi("Paky")) + " · tocchi " + Object.keys(TOC).length;
  } });
  COPIONE.aggiungi("pr1", { nome: "Pagelle a ruota: da soli coi Bot, nessuno tocca", fai: async function () {
    await apri(["Paky"]); await scorcia(["Paky"]);
    await fino(["Paky"], null, { a: async function (pg) { if (pg === "ri1" || pg === "rf2" || pg === "rf4") { await W.dorme(pg === "ri1" ? 2600 : 2700); await foto("Paky", "pr1-" + pg); } } }); pulite(["Paky"]);
    var t = tempi("Paky"), v = tastiVisti("Paky"); if (t.tot > 36) no("troppo lente: " + JSON.stringify(t)); if (v.filter(function (x) { return /^1\|Avanti ▶/.test(x); }).length < 5) no("il tocco del Bot non si vede a ogni rosa: " + v.join(" "));
    if (v.some(function (x) { return +x[0] > 1; })) no("più di un tocco: " + v.join(" ")); return JSON.stringify(t);
  } });
  COPIONE.aggiungi("pr2", { nome: "Pagelle a ruota: da soli coi Bot, un tocco basta sempre", fai: async function () {
    await apri(["Paky"]); await scorcia(["Paky"]); await fino(["Paky"], { Paky: 300 }); pulite(["Paky"]);
    var t = tempi("Paky"); if (t.tot > 22) no("toccando sempre ci mette ancora " + t.tot + " s: " + JSON.stringify(t)); if (Object.keys(TOC).length !== 5) no("tocchi " + JSON.stringify(TOC)); return JSON.stringify(t) + " · " + tastiVisti("Paky").join(" ");
  } });
  COPIONE.aggiungi("pr3", { nome: "Pagelle a ruota: due veri e due Bot, tocca uno solo", fai: async function () {
    await apri(["Paky", "Sara"]); await scorcia(["Paky", "Sara"]); W.spostaOrologio("Sara", 3200);   // (l'orologio di Sara è avanti di 3 secondi)
    await fino(["Paky", "Sara"], { Sara: 1200 }, { a: async function (pg, n) { if (pg === "rf2") { await W.dorme(2300); await foto("Paky", "pr3-rf2-paky"); await foto("Sara", "pr3-rf2-sara"); } } }); pulite(["Paky", "Sara"]);
    var t = tempi("Paky"); if (t.tot > 26) no("il tocco di Sara non basta: " + JSON.stringify(t)); return insieme(["Paky", "Sara"]) + " · " + JSON.stringify(t);
  } });
  var Q = ["Paky", "Sara", "Luca", "Anna"];
  COPIONE.aggiungi("pr4", { nome: "Pagelle a ruota: quattro veri, uno non basta, due sì, nessun tocco finto", fai: async function () {
    await apri(Q); var T = await scorcia(Q); if (T.st.giocatori.some(function (g) { return g.bot; })) no("c'è un Bot");
    var chi = { Sara: 600 };   // (all'intervallo e nelle prime due rose tocca solo Sara, poi anche Luca)
    await fino(Q, chi, { a: async function (pg) { if (pg === "rf3") chi.Luca = 900; if (pg === "rf2") { await W.dorme(2500); await foto("Anna", "pr4-uno"); } } }); pulite(Q);
    var t = tempi("Paky"); if (t.intervallo < 7.4 || t.rose[0] < 5 || t.rose[1] < 5) no("un tocco solo ha fatto andare avanti: " + JSON.stringify(t)); if (t.rose[2] > 4) no("due tocchi non bastano: " + JSON.stringify(t));
    if (tastiVisti("Anna").some(function (x) { return +x[0] > 2; })) no("tocchi in più: " + tastiVisti("Anna").join(" ")); return insieme(Q) + " · " + JSON.stringify(t);
  } });
  async function esce(n) {
    var w = W.finestra(n);   // (i telefoni finti hanno la stessa cronologia: l'«indietro» di uno chiudeva la partita di un altro)
    NOMI.forEach(function (x) { var y = W.finestra(x); try { y.history.back = y.history.go = function () {}; } catch (e) {} if (!y.__bl) { y.__bl = 1; y.addEventListener("popstate", function (e) { e.stopImmediatePropagation(); }, true); } });
    var tE = qa(w, "[aria-label=Esci]").filter(function (x) { if (!vis(x)) return false; var r = x.getBoundingClientRect(), e = w.document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return e === x || x.contains(e); }); if (!tE.length) tE = qa(w, ".st-rivela .st-bar-x[aria-label=Esci]"); if (!tE.length) tE = qa(w, "[aria-label=Esci]"); if (!tE.length) no(n + ": niente ‹"); tE[0].click(); var vista = false;   // (gli aiuti delle prove possono premere «Esci» prima di noi: conta che la conferma si sia vista e che si esca)
    var fuori = await W.aspetta(function () { if (qa(w, ".conferma-box").length) vista = true; if (!w.document.contains(tE[0])) return true; var b = qa(w, ".conferma-tasti button").filter(function (x) { return !x.disabled && /Esci/.test(x.textContent); })[0]; if (b) b.click(); return false; }, 6000, 50);
    if (!vista || !fuori) no(n + " non esce: conferma " + vista + ", fuori " + !!fuori + " «" + X.T(n).slice(0, 160) + "»");
  }
  COPIONE.aggiungi("pr5", { nome: "Pagelle a ruota: chi tiene il tavolo esce nell'intervallo, il ritmo continua", fai: async function () {
    await apri(["Paky", "Sara", "Luca"]); var T = await scorcia(["Paky", "Sara", "Luca"]), h = T.h, altri = ["Paky", "Sara", "Luca"].filter(function (x) { return x !== h; }), chi = {}, nuovo = "";
    await fino(altri, chi, { a: async function (pg) { if (pg === "ri1") { await W.dorme(1500); await esce(h); } if (pg === "rf3") { var N = tavolo(); nuovo = N ? N.h : "nessuno"; chi[altri[0]] = 700; chi[altri[1]] = 800; } } }); pulite(altri);
    if (altri.indexOf(nuovo) < 0) no("il tavolo non lo tiene nessuno: " + nuovo); var t = tempi(altri[0]); if (t.intervallo > 9.5) no("intervallo fermo: " + JSON.stringify(t)); if (t.rose[2] > 4) no("dopo il passaggio i tocchi non contano: " + JSON.stringify(t));
    if (t.voto > 0.9) no("voti lenti dopo il passaggio: " + JSON.stringify(t)); var TN = tavolo(); return h + " esce, il tavolo a " + nuovo + " · " + insieme(altri) + " · " + JSON.stringify(t) + " · velocità " + JSON.stringify(((TN && TN.st.cron) || { seg: [] }).seg.map(function (x) { return [Math.round(x[1]), x[2]]; })) + " rf1 a " + EV[altri[0]].pt.rf1;
  } });
  COPIONE.aggiungi("pr6", { nome: "Pagelle a ruota: in quattro, uno esce alla prima rosa della fine; in tre ne bastano due", fai: async function () {
    await apri(Q); var T = await scorcia(Q), via = Q.filter(function (n) { return n !== T.h; })[2], altri = Q.filter(function (n) { return n !== via; }), chi = {};
    await fino(altri, chi, { a: async function (pg) { if (pg === "rf1") { await W.dorme(700); await esce(via); } if (pg === "rf2") chi[altri[1]] = 500; if (pg === "rf3") chi[altri[2]] = 700; } }); pulite(altri);
    var t = tempi(altri[0]); if (t.rose[1] < 5) no("in tre è bastato un tocco: " + JSON.stringify(t)); if (t.rose[2] > 4) no("in tre due tocchi non bastano: " + JSON.stringify(t)); return via + " esce · " + insieme(altri) + " · " + JSON.stringify(t);
  } });
  COPIONE.aggiungi("pr7", { nome: "Pagelle a ruota: chi ricarica la pagina a metà delle pagelle finali torna alla stessa rosa", fai: async function () {
    var N3 = ["Paky", "Sara", "Luca"]; await apri(N3); var T = await scorcia(N3), osp = N3.filter(function (n) { return n !== T.h; }), t0 = 0;
    await fino(N3, null, { a: async function (pg) { if (pg === "rf1") { await W.dorme(600); delete EV[osp[0]]; t0 = Date.now(); await W.ricarica(osp[0], { prima: X.prima(osp[0]) }); } } });
    var l = N3.map(function (n) { return EV[n].podio; }), d = Math.max.apply(null, l) - Math.min.apply(null, l); if (d > 700) no("il podio di " + osp[0] + " non è insieme: " + N3.map(function (n) { var E = EV[n]; return n + " " + Object.keys(E).filter(function (k) { return typeof E[k] === "number" && E[k] > 1e12; }).map(function (k) { return k + "=" + ((E[k] - t0) / 1000).toFixed(1); }).join(" "); }).join(" · "));
    var er = W.erroriTel ? W.erroriTel() : []; if (er.length) no("errori: " + er.slice(0, 3).join(" / ")); return osp[0] + " ricarica e il podio arriva a tutti entro " + d + " ms · tempo di gioco (" + N3[0] + " / " + osp[0] + ") " + ["intervallo", "ri1", "ripresa", "fischio", "finale", "rf1", "rf4"].map(function (k) { return k + " " + EV[N3[0]].pt[k] + "/" + EV[osp[0]].pt[k]; }).join(" ") + " · " + osp[0] + " finale=" + ((EV[osp[0]].finale - t0) / 1000).toFixed(1) + " rf1=" + ((EV[osp[0]].rf1 - t0) / 1000).toFixed(1);
  } });
  COPIONE.aggiungi("pr9", { nome: "Pagelle a ruota: i messaggi arrivano a Sara con 6 secondi di ritardo, poi recupera e il podio è insieme", fai: async function () {
    var N2 = ["Paky", "Sara", "Luca"]; await apri(N2); var T = await scorcia(N2), osp = N2.filter(function (n) { return n !== T.h; }), chi = {}; chi[T.h] = 300; chi[osp[1]] = 500;
    // (la rete lenta: tutto quello che riceve Sara dall'intervallo alla terza rosa arriva dopo 6 secondi)
    var w = W.finestra(osp[0]), lento = false, dopo = w.setTimeout.bind(w), P = w.JSON.parse, cb = (w.__reti || []).length; if (!w.__cbPr) no("manca il gancio della rete (" + cb + ")");
    w.__cbPr.lento = function () { return lento ? 6000 : 0; };
    await fino(N2, chi, { a: async function (pg, n) { if (pg === "ri1") lento = true; if (pg === "rf3") lento = false; } }); pulite(N2);
    var l = N2.map(function (n) { return EV[n].podio; }), d = Math.max.apply(null, l) - Math.min.apply(null, l); if (d > 700) no("il podio non è insieme: " + d + " ms"); return osp[0] + " riceve tardi · podio entro " + d + " ms · intervallo di " + osp[0] + " " + tempi(osp[0]).intervallo + " s, degli altri " + tempi(T.h).intervallo;
  } });
  COPIONE.aggiungi("pr8", { nome: "Partita privata tra due amici: le pagelle come prima, «Avanti ▶» solo di chi la tiene", fai: async function () {
    X.via(); var G = await X.gruppo(["Paky", "Sara"]); W.finestra("Paky").__stSempre = 1; var b = await W.aspetta(function () { return bott("Paky", /^Comincia/); }, 6000); if (!b) no("manca «Comincia»"); b.click();
    await scorcia(["Paky", "Sara"], true);
    var visto = {}; await fino(["Paky", "Sara"], { Paky: 4000 }, { a: async function (pg) { await W.dorme(300); if (pg === "ri1") { visto.p = !!bott("Paky", /^Avanti ▶ \(\d+\)/); visto.s = /Aspettiamo Paky/.test(X.T("Sara")); visto.t = !!bott("Sara", /Avanti/); await foto("Sara", "pr8-sara"); } } });
    if (!visto.p || !visto.s || visto.t) no("le pagelle private sono cambiate: " + JSON.stringify(visto)); if (qa(W.finestra("Sara"), ".st-pag-ruo").length) no("c'è il tasto a ruota"); return insieme(["Paky", "Sara"], 900) + " · " + JSON.stringify(tempi("Paky")) + " · Sara aspetta " + EV.Sara.aspetta;
  } });
})();
