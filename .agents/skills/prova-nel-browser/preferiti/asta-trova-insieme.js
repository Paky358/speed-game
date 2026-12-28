// 🔎👥 «Trova la partita» dalla saletta, in 2 o 3 amici (28 dic 2026; il proprietario: «quando crei una lobby adesso su Mini Asta non c'è il tasto trova
// una partita, aggiungiamolo così magari due amici possono andare in trova una partita»). I telefoni aprono la Sala vera (salaSempre), come chi gioca.
// ti1 due amici, uno che cerca da solo e un Bot, partita intera, podio, ritorno in sala · ti2 due coppie che si incontrano, partita intera, ognuno torna
// nella sua sala · ti3 un amico esce mentre si cerca, e chi tiene la sala ci ripensa · ti4 chi tiene la sala esce a partita cominciata (ti4 il tavolo è suo,
// ti4b è ospite) · ti5 il tasto c'è solo in 2 e in 3 · ti6 il tavolo dell'altra coppia sparisce proprio mentre ci si va · ti7 chi tiene la sala ospite
// ricarica la pagina · ti8 due coppie con stagioni diverse non si mischiano
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, NOMI = [], NOTE = [], VISTE = {};
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vis(e) { var r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; }
  function T(n) { var w = W.finestra(n); try { return (w.document.body.innerText || "").replace(/\s+/g, " ").trim(); } catch (e) { return ""; } }
  function bott(n, re) { var w = W.finestra(n); return qa(w, "button").filter(function (b) { return !b.disabled && vis(b) && re.test((b.textContent || "").replace(/\s+/g, " ").trim()); })[0] || null; }
  async function tocca(n, re, ms) { var b = await W.aspetta(function () { return bott(n, re); }, ms || 6000); if (!b) no(n + ": manca il tasto " + re + " («" + T(n).slice(0, 260) + "»)"); b.click(); return b; }
  async function foto(n, f) { if (W.scatta) await W.scatta(n, f); }
  function misura(n, l, h, x) { if (W.misuraTel) return W.misuraTel(n, l, h, x); var f = document.getElementById("tel-" + n); f.style.width = l + "px"; f.style.height = h + "px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); }
  function prima(n) { return function (w) { w.__trovaProva = 1; w.__botLog = []; w.localStorage.setItem("sg-dev", "dev" + n.toLowerCase() + "xyz"); }; }
  async function telefono(n, hash) {
    var i = NOMI.length; NOMI.push(n);
    var o = { x: i * 430, salaSempre: true, profilo: { nome: n, uid: "finto-" + n.toLowerCase() }, prima: prima(n) }; if (hash) o.hash = hash;
    var w = await W.apriTel(n, o); misura(n, i % 2 ? 412 : 360, i % 2 ? 915 : 640, i * 430); return w;
  }
  async function modi(n) {   // «Come giocate?» della Mini Asta
    var w = W.finestra(n), C = w.SGCuore; await new Promise(function (r) { if (!C.aspettaGioco(C.giocoDa("astafanta"), r, { viva: function () { return true; } })) r(); setTimeout(r, 10000); }); if (C.tornaHome) C.tornaHome(); await W.dorme(400);
    var t = await W.aspetta(function () { return A.tessera(w, "Mini Asta del Fanta"); }, 15000); if (!t) no(n + ": manca la tessera"); t.click(); await W.dorme(300);
  }
  function sala(n) { return W.finestra(n).SGCuore.sala; }
  function giocatori(C) { var v = W.vmDi(C); return v ? (v.giocatori || []).filter(function (g) { return !g.bot && !g.via; }).map(function (g) { return g.nome; }) : []; }
  // il gruppo: il primo apre la Sala dalla Mini Asta, gli altri entrano col link; tutti nella saletta del gioco
  async function gruppo(nomi) {
    var h = nomi[0], w = await telefono(h); await modi(h);
    if (!await W.aspetta(function () { return W.clicca(w, /amici/i, ".modo-grande"); }, 6000)) no(h + ": niente «Con gli amici» («" + T(h).slice(0, 200) + "»)");
    var ok = await W.aspetta(function () { return w.document.querySelector(".saletta-schermo") && sala(h) && sala(h).codice !== "…" && sala(h).stanza; }, 12000); if (!ok) no(h + ": non arriva nella saletta («" + T(h).slice(0, 200) + "»)");
    for (var i = 1; i < nomi.length; i++) await telefono(nomi[i], "sala=" + sala(h).codice);
    var G = { h: h, nomi: nomi, S: sala(h).codice, C: sala(h).stanza };
    if (!await W.aspetta(function () { return giocatori(G.C).length === nomi.length; }, 25000)) no("nella saletta di " + h + " ci sono " + giocatori(G.C).join(", "));
    await W.dorme(700); return G;
  }
  async function cerca(G, anno) { await tocca(G.h, /Trova la partita/); await W.scegliAnno(W.finestra(G.h), anno || null); await W.dorme(200); }
  async function solo(n, anno, dopo) { var w = NOMI.indexOf(n) < 0 ? await telefono(n) : W.finestra(n); if (dopo) dopo(w); await modi(n); if (!await W.aspetta(function () { return W.clicca(w, /Trova la partita/, ".modo-grande"); }, 8000)) no(n + ": manca «Trova la partita»"); await W.scegliAnno(w, anno || null); }
  function tavoli() { return NOMI.map(function (n) { var w = W.finestra(n), st = w && w.__stFanta; return st && !st.morto && st.trova ? { h: n, st: st, vm: w.__vmFanta() } : null; }).filter(Boolean); }
  function persone(Tv) { return Tv.st.giocatori.filter(function (g) { return !g.bot && !g.via; }).map(function (g) { return g.nome; }).sort(); }
  function stesso(a, b) { return JSON.stringify(a.slice().sort()) === JSON.stringify(b.slice().sort()); }
  async function insieme(nomi, ms) {   // tutti questi (e solo loro) allo stesso tavolo, partito, in 4
    var r = await W.aspetta(function () { var l = tavoli(); return l.filter(function (x) { return x.st.iniziata && x.vm.fase === "asta" && stesso(persone(x), nomi); })[0]; }, ms || 60000);
    if (!r) no("al tavolo non ci sono " + nomi.join(", ") + ": " + JSON.stringify(tavoli().map(function (x) { return [x.h, x.vm.fase, x.st.giocatori.map(function (g) { return g.nome + (g.bot ? " (Bot)" : "") + (g.via ? " (via)" : ""); })]; })) + " · " + NOMI.map(function (n) { return n + ": «" + T(n).slice(0, 90) + "»"; }).join(" · "));
    if (r.st.giocatori.length !== 4) no("al tavolo sono in " + r.st.giocatori.length);
    if (r.st.giocatori.some(function (g) { return /🤖/.test(g.nome); })) no("si vede un 🤖");
    await W.dorme(1500); nomi.forEach(function (n) { if (!W.finestra(n).document.querySelector(".st-stadio")) no(n + " non vede l'asta: «" + T(n).slice(0, 200) + "»"); });
    return r;
  }
  function spia() { NOMI.forEach(function (n) { var t = T(n); (VISTE[n] = VISTE[n] || {}); [/Collegamento perso[^.]*/, /L'host ha chiuso[^.]*/, /Ops/, /Non trovo la partita/, /Entra all'asta/].forEach(function (r) { var m = t.match(r); if (m) VISTE[n][m[0]] = 1; }); }); }
  function brutte() { var l = []; Object.keys(VISTE).forEach(function (n) { Object.keys(VISTE[n]).forEach(function (x) { l.push(n + ": " + x); }); }); return l; }
  // si gioca fino al podio di tutti questi telefoni: le persone rilanciano ogni tanto, se no passano
  async function finoAlPodio(nomi, o) {
    o = o || {}; var fino = Date.now() + (o.ms || 900000), pr = {}, visti = {}, tk = 100;
    while (Date.now() < fino) {
      spia(); var Tv = tavoli().filter(function (x) { return x.st.iniziata; })[0];
      if (Tv) {
        var a = Tv.vm.asta;
        if (Tv.vm.fase === "asta" && a) Tv.vm.giocatori.forEach(function (g) {
          if (g.bot || g.via || nomi.indexOf(g.nome) < 0) return; var k = a.nCarta + "|" + g.id; if (!pr[k]) pr[k] = Date.now() + 700 + Math.random() * 1500; if (Date.now() < pr[k] || a.leaderId === g.id || (a.passati || []).indexOf(g.id) >= 0) return;
          pr[k] = Date.now() + 1500; var off = a.leaderId ? a.offerta + 1 : a.offerta, su = g.max >= off && off < 25 && Math.random() < 0.4;
          if (g.nome === Tv.h) { var b = su ? bott(g.nome, /Lo prendo a|Rilancio:|^\+1/) : bott(g.nome, /^Passo$/); if (b) b.click(); }
          else { var R = W.reteDi(g.nome); if (R) R.invia(su ? { t: "rilancia", n: a.nCarta, prezzo: off, vista: a.offerta, vl: a.leaderId ? String(a.leaderId) : "", tk: ++tk } : { t: "passa", n: a.nCarta }); }
        });
        if (Tv.vm.fase === "fine") { var av = bott(Tv.h, /^Avanti ▶|Classifica finale/); if (av && (!pr.av || Date.now() - pr.av > 3000)) { pr.av = Date.now(); av.click(); } if (o.inGiornata && !visti.gg) { visti.gg = 1; await o.inGiornata(Tv); } }
      }
      nomi.forEach(function (n) { if (!visti[n] && bott(n, /Un'altra partita|Torna nella sala/)) visti[n] = Date.now(); });
      if (nomi.every(function (n) { return visti[n]; })) { await W.dorme(2500); return visti; }
      await W.dorme(250);
    }
    no("il podio non arriva: " + nomi.map(function (n) { return n + ": «" + T(n).slice(0, 120) + "»"; }).join(" · "));
  }
  async function inSala(G, nomi, ms) {   // il gruppo è di nuovo nella saletta della sua Sala
    var C = await W.aspetta(function () { var s = sala(G.h); return s && s.codice === G.S && s.stanza && W.finestra(G.h).document.querySelector(".saletta-schermo") && stesso(giocatori(s.stanza), nomi) && nomi.every(function (n) { return W.finestra(n).document.querySelector(".saletta-schermo"); }) && (W.vmDi(s.stanza) || {}).fase === "lobby" && !(W.vmDi(s.stanza) || {}).trova ? s.stanza : null; }, ms || 15000);
    if (!C) no("il gruppo di " + G.h + " non torna nella sua saletta: " + nomi.map(function (n) { return n + ": «" + T(n).slice(0, 160) + "»"; }).join(" · ") + " · sala " + JSON.stringify({ c: (sala(G.h) || {}).codice, s: (sala(G.h) || {}).stanza, g: giocatori((sala(G.h) || {}).stanza || "?") }));
    return C;
  }
  function fine() { spia(); var b = brutte(); if (b.length) no("scritte da non vedere: " + b.join(" · ")); var er = W.erroriTel ? W.erroriTel() : []; if (er.length) no("errori: " + er.slice(0, 3).join(" / ")); var r = NOTE.join(" · "); return r; }
  function via() { NOMI = []; NOTE = []; VISTE = {}; }

  COPIONE.__ti = { via: via, gruppo: gruppo, cerca: cerca, insieme: insieme, prima: prima, T: T, solo: solo };   // (per le prove di passaggio)
  COPIONE.aggiungi("ti1", { nome: "Trova la partita in due amici: con uno da solo e un Bot, partita intera e ritorno in sala", fai: async function () {
    via(); var G = await gruppo(["Paky", "Sara"]); await foto("Paky", "ti1-saletta"); await foto("Sara", "ti1-saletta-amica");
    if (bott("Sara", /Trova la partita/)) no("il tasto lo vede anche chi non tiene la sala");
    await tocca("Paky", /Trova la partita/); await W.aspetta(function () { return qa(W.finestra("Paky"), ".tp-anno-foto img").length >= 2; }, 8000); await W.dorme(400); await foto("Paky", "ti1-scelta");
    // ‹ dalla scelta: si torna nella saletta, poi si cerca davvero
    var ind = qa(W.finestra("Paky"), "button").filter(function (b) { return /^(‹|←)$/.test(b.textContent.trim()) || /Indietro|Esci/.test(b.getAttribute("aria-label") || ""); }).filter(vis)[0]; if (!ind) no("niente ‹ nella scelta"); ind.click();
    if (!await W.aspetta(function () { return W.finestra("Paky").document.querySelector(".saletta-schermo") && bott("Paky", /Trova la partita/); }, 4000)) no("‹ dalla scelta non torna nella saletta: «" + T("Paky").slice(0, 200) + "»");
    await cerca(G); await W.dorme(1200); await foto("Paky", "ti1-cerca"); await foto("Sara", "ti1-cerca-amica");
    if (!/Cerco|Si parte|giocatori|allenatori/i.test(T("Sara"))) no("Sara non vede la ricerca: «" + T("Sara").slice(0, 160) + "»");
    await solo("Marco"); var Tv = await insieme(["Paky", "Sara", "Marco"]); if (Tv.h !== "Paky") no("il tavolo lo tiene " + Tv.h); NOTE.push(Tv.st.giocatori.map(function (g) { return g.nome + (g.bot ? " (Bot)" : ""); }).join(", "));
    await foto("Sara", "ti1-asta"); await finoAlPodio(["Paky", "Sara", "Marco"]);
    await foto("Paky", "ti1-podio"); await foto("Sara", "ti1-podio-amica"); await foto("Marco", "ti1-podio-solo");
    if (!bott("Paky", /Un'altra partita/) || !bott("Paky", /Torna nella sala/)) no("sul podio di Paky mancano i tasti"); if (bott("Sara", /Un'altra partita/)) no("Sara ha «Un'altra partita»"); if (!bott("Marco", /Un'altra partita/) || bott("Marco", /Torna nella sala/)) no("i tasti di Marco sul podio");
    await tocca("Paky", /Torna nella sala/); var C = await inSala(G, ["Paky", "Sara"]); if (C !== G.C) no("è cambiata la stanza"); await W.dorme(1500); await foto("Paky", "ti1-tornati");
    if (giocatori(C).indexOf("Marco") >= 0 || !bott("Marco", /Un'altra partita/)) no("Marco è finito nella saletta degli altri: «" + T("Marco").slice(0, 160) + "»");
    if (!bott("Paky", /Trova la partita/)) no("tornati in sala il tasto non c'è"); return fine();
  } });
  COPIONE.aggiungi("ti2", { nome: "Due coppie che cercano si incontrano (2 contro 2), partita intera, ognuna torna nella sua sala", fai: async function () {
    via(); var G1 = await gruppo(["Paky", "Sara"]), G2 = await gruppo(["Luca", "Anna"]);
    await cerca(G1); await W.dorme(900); await cerca(G2); var t0 = Date.now();
    var Tv = await insieme(["Paky", "Sara", "Luca", "Anna"]); if (Tv.h !== "Paky") no("il tavolo lo tiene " + Tv.h); NOTE.push("insieme in " + Math.round((Date.now() - t0) / 1000) + " s"); await foto("Paky", "ti2-asta"); await foto("Anna", "ti2-asta-ospite");
    if (sala("Luca").codice !== G2.S || !W.statoStanza(G2.S)) no("la sala di Luca non c'è più");
    await finoAlPodio(["Paky", "Sara", "Luca", "Anna"]); await foto("Luca", "ti2-podio-ospite"); await foto("Anna", "ti2-podio-amica-ospite");
    ["Paky", "Luca"].forEach(function (n) { if (!bott(n, /Un'altra partita/) || !bott(n, /Torna nella sala/)) no(n + ": mancano i tasti sul podio"); });
    // Paky torna per primo: gli ospiti restano sul loro podio e non entrano nella sua saletta
    await tocca("Paky", /Torna nella sala/); await inSala(G1, ["Paky", "Sara"]); await W.dorme(2500);
    ["Luca", "Anna"].forEach(function (n) { if (!bott(n, /Torna nella sala/)) no(n + " non è più sul podio: «" + T(n).slice(0, 160) + "»"); });
    await tocca("Luca", /Torna nella sala/); await inSala(G2, ["Luca", "Anna"]); await foto("Anna", "ti2-tornati"); await inSala(G1, ["Paky", "Sara"], 3000);
    // e di nuovo insieme, coi ruoli scambiati: cerca prima Luca
    await cerca(G2); await W.dorme(900); await cerca(G1); Tv = await insieme(["Paky", "Sara", "Luca", "Anna"]); if (Tv.h !== "Luca") no("la seconda volta il tavolo lo tiene " + Tv.h); NOTE.push("poi di nuovo insieme, al tavolo di Luca");
    return fine();
  } });
  COPIONE.aggiungi("ti3", { nome: "In tre amici: uno esce mentre si cerca; chi tiene la sala ci ripensa e poi cerca di nuovo", fai: async function () {
    via(); var G = await gruppo(["Paky", "Sara", "Leo"]); await foto("Paky", "ti3-saletta-tre"); await cerca(G); await W.dorme(1500); await foto("Paky", "ti3-cerca");
    var e = qa(W.finestra("Leo"), "button").filter(function (b) { return vis(b) && (/^(‹|←)$/.test(b.textContent.trim()) || /Esci|Indietro/.test(b.getAttribute("aria-label") || "")); })[0]; if (!e) no("Leo non ha ‹"); e.click(); await W.dorme(600); var c = bott("Leo", /^(Esci|Sì)/); if (c) c.click();
    if (!await W.aspetta(function () { return stesso(giocatori(G.C), ["Paky", "Sara"]); }, 8000)) no("Leo resta al tavolo: " + giocatori(G.C).join(", ")); await W.dorme(500); NOTE.push("Leo fuori: «" + T("Leo").slice(0, 60) + "»");
    // Paky ci ripensa: ‹ e si torna tutti nella saletta (la ricerca si ferma)
    var i = qa(W.finestra("Paky"), "button").filter(function (b) { return vis(b) && (/^(‹|←)$/.test(b.textContent.trim()) || /Esci|Indietro/.test(b.getAttribute("aria-label") || "")); })[0]; if (!i) no("Paky non ha ‹"); i.click(); await W.dorme(500); c = bott("Paky", /^(Esci|Sì)/); if (c) c.click();
    await inSala(G, ["Paky", "Sara"], 8000); if (tavoli().length) no("si cerca ancora"); await foto("Sara", "ti3-ripensato");
    await cerca(G); await insieme(["Paky", "Sara"]); return fine();
  } });
  COPIONE.aggiungi("ti4", { nome: "Chi tiene la sala esce a partita cominciata: il tavolo passa e l'amica continua", fai: async function () {
    via(); var G = await gruppo(["Paky", "Sara"]); await cerca(G); await solo("Marco"); await insieme(["Paky", "Sara", "Marco"]); await esce("Paky");
    var Tv = await W.aspetta(function () { return tavoli().filter(function (x) { return x.h !== "Paky" && x.st.iniziata && x.vm.fase === "asta"; })[0]; }, 12000); if (!Tv) no("il tavolo non passa a nessuno: Sara «" + T("Sara").slice(0, 160) + "» · Marco «" + T("Marco").slice(0, 160) + "»"); await W.dorme(4000);
    ["Sara", "Marco"].forEach(function (n) { if (!W.finestra(n).document.querySelector(".st-stadio")) no(n + " non è più alla partita: «" + T(n).slice(0, 160) + "»"); }); await foto("Paky", "ti4-uscito"); NOTE.push("il tavolo a " + Tv.h + " · Paky: «" + T("Paky").slice(0, 90) + "»");
    if (!sala("Paky") || sala("Paky").codice !== G.S) no("la Sala di Paky non c'è più"); await finoAlPodio(["Sara", "Marco"]); await foto("Sara", "ti4-podio-sara"); await tocca("Sara", /Torna nella sala/); await W.dorme(2000); await foto("Sara", "ti4-sara-sala"); if (!/Paky/.test(T("Sara"))) no("Sara non è nella Sala con Paky: «" + T("Sara").slice(0, 160) + "»"); return fine();
  } });
  async function esce(n) {
    var w = W.finestra(n), b = qa(w, "button").filter(function (b) { return b.getAttribute("aria-label") === "Esci" || b.textContent.trim() === "‹"; }).filter(vis)[0]; if (!b) no(n + ": niente ‹");
    try { var h = w.history; h.back = h.go = h.forward = function () {}; } catch (e) {} b.click(); await W.dorme(600); var c = bott(n, /^(Esci|Sì)/); if (c) c.click(); await W.dorme(800);
  }
  COPIONE.aggiungi("ti4b", { nome: "Due coppie: chi tiene la sala ospite esce, la sua amica continua e poi torna da lui", fai: async function () {
    via(); var G1 = await gruppo(["Paky", "Sara"]), G2 = await gruppo(["Luca", "Anna"]); await cerca(G1); await W.dorme(900); await cerca(G2); await insieme(["Paky", "Sara", "Luca", "Anna"]); await esce("Luca");
    await W.dorme(3000); ["Paky", "Sara", "Anna"].forEach(function (n) { if (!W.finestra(n).document.querySelector(".st-stadio")) no(n + " non è più alla partita: «" + T(n).slice(0, 160) + "»"); }); await foto("Luca", "ti4b-uscito"); NOTE.push("Luca: «" + T("Luca").slice(0, 120) + "»");
    await finoAlPodio(["Paky", "Sara", "Anna"]); await tocca("Anna", /Torna nella sala/); if (!await W.aspetta(function () { return !sala("Luca").gioco && /Luca/.test(T("Anna")); }, 8000)) no("dopo la partita la Sala di Luca crede ancora che si giochi: «" + T("Luca").slice(0, 200) + "» · «" + T("Anna").slice(0, 160) + "»"); await foto("Luca", "ti4b-sala"); return fine();
  } });
  COPIONE.aggiungi("ti5", { nome: "Il tasto «Trova la partita» in saletta: da soli no, in 2 e in 3 sì, in 4 no", fai: async function () {
    via(); var G = await gruppo(["Paky"]), r = []; function c(n) { var b = !!bott("Paky", /Trova la partita/); r.push(n + (b ? " sì" : " no")); return b; }
    if (c(1)) no("da solo il tasto c'è"); await telefono("Sara", "sala=" + G.S); await W.aspetta(function () { return giocatori(G.C).length === 2; }, 20000); await W.dorme(800); if (!c(2)) no("in 2 il tasto non c'è"); await foto("Paky", "ti5-due");
    await telefono("Leo", "sala=" + G.S); await W.aspetta(function () { return giocatori(G.C).length === 3; }, 20000); await W.dorme(800); if (!c(3)) no("in 3 il tasto non c'è"); await foto("Paky", "ti5-tre");
    await telefono("Anna", "sala=" + G.S); await W.aspetta(function () { return giocatori(G.C).length === 4; }, 20000); await W.dorme(800); if (c(4)) no("in 4 il tasto c'è ancora"); await foto("Paky", "ti5-quattro"); if (/altri due allenatori|un altro allenatore/.test(T("Paky"))) no("in 4 resta la scritta"); NOTE.push(r.join(", ")); return fine();
  } });
  COPIONE.aggiungi("ti6", { nome: "L'altra coppia sparisce proprio mentre ci andiamo: si torna insieme e si cerca di nuovo", fai: async function () {
    via(); var G1 = await gruppo(["Paky", "Sara"]), G2 = await gruppo(["Luca", "Anna"]); await cerca(G1); await W.dorme(900); await cerca(G2);
    if (!await W.aspetta(function () { return /andiamo al loro tavolo/.test(T("Luca")) || (sala("Luca").tp && sala("Luca").tp.x); }, 20000)) no("Luca non va al tavolo di Paky"); W.congela("Paky"); W.spegni("Paky"); await foto("Luca", "ti6-va");
    var t0 = Date.now(), Tv = await insieme(["Luca", "Anna"].concat(W.finestra("Sara").document.querySelector(".zzz") ? [] : []), 90000); NOTE.push("Luca e Anna di nuovo a un tavolo loro, partiti dopo " + Math.round((Date.now() - t0) / 1000) + " s"); if (sala("Luca").codice !== G2.S) no("la sala è cambiata"); await foto("Anna", "ti6-poi"); return NOTE.join(" · ");
  } });
  COPIONE.aggiungi("ti7", { nome: "Due coppie: chi tiene la sala ospite ricarica la pagina e rientra al tavolo, la sala resta", fai: async function () {
    via(); var G1 = await gruppo(["Paky", "Sara"]), G2 = await gruppo(["Luca", "Anna"]); await cerca(G1); await W.dorme(900); await cerca(G2); var Tv = await insieme(["Paky", "Sara", "Luca", "Anna"]); await W.dorme(2000);
    await W.ricarica("Luca", { prima: prima("Luca") }); misura("Luca", 360, 640, 860);
    if (!await W.aspetta(function () { var w = W.finestra("Luca"), g = Tv.st.giocatori.filter(function (x) { return x.nome === "Luca"; })[0]; return w && w.document && w.document.querySelector(".st-stadio") && g && !g.via && !g.bot; }, 30000)) no("Luca non rientra: «" + T("Luca").slice(0, 200) + "» · " + JSON.stringify(Tv.st.giocatori.map(function (g) { return [g.nome, !!g.via, !!g.bot]; })));
    await W.dorme(3000); if (!sala("Luca") || sala("Luca").codice !== G2.S || !W.finestra("Anna").document.querySelector(".st-stadio")) no("la sala o Anna si sono perse"); await foto("Luca", "ti7-rientrato");
    await W.ricarica("Anna", { prima: prima("Anna") }); if (!await W.aspetta(function () { var w = W.finestra("Anna"); return w && w.document && w.document.querySelector(".st-stadio"); }, 30000)) no("Anna non rientra: «" + T("Anna").slice(0, 200) + "»");
    await finoAlPodio(["Paky", "Sara", "Luca", "Anna"]); if (!bott("Luca", /Un'altra partita/)) no("Luca sul podio non ha «Un'altra partita»"); await tocca("Luca", /Un'altra partita/); if (!await W.aspetta(function () { return tavoli().some(function (x) { return x.h === "Luca" && !x.st.iniziata && stesso(persone(x), ["Luca", "Anna"]); }); }, 20000)) no("«Un'altra partita» di Luca non ricomincia a cercare con Anna: «" + T("Luca").slice(0, 200) + "» · «" + T("Anna").slice(0, 160) + "»"); await foto("Anna", "ti7-ancora"); return fine();
  } });
  COPIONE.aggiungi("ti9", { nome: "Due amici e uno da solo: chi tiene la sala ricarica (il tavolo passa) e rientra, poi ricarica anche l'amica; dal podio si torna tutti in sala", fai: async function () {
    via(); var G = await gruppo(["Paky", "Sara"]); await cerca(G); await solo("Marco"); await insieme(["Paky", "Sara", "Marco"]); await W.dorme(1500);
    function alPosto(n) { var w = W.finestra(n); return w && w.document && w.document.querySelector(".st-stadio") && tavoli().some(function (x) { return x.st.iniziata && x.st.giocatori.some(function (g) { return g.nome === n && !g.via && !g.bot && !g.sost; }); }); }
    await W.ricarica("Paky", { prima: prima("Paky") }); misura("Paky", 360, 640, 0); await W.dorme(5000); if (!await W.aspetta(function () { return alPosto("Paky"); }, 30000)) no("Paky non rientra: «" + T("Paky").slice(0, 200) + "» · " + JSON.stringify(tavoli().map(function (x) { return [x.h, x.st.giocatori.map(function (g) { return [g.nome, g.via]; })]; })));
    NOTE.push("rientrato Paky, il tavolo lo tiene " + tavoli().map(function (x) { return x.h; }).join("+")); await W.dorme(6000); if (!sala("Paky") || sala("Paky").codice !== G.S) no("Paky non tiene più la sua Sala");
    await W.ricarica("Sara", { prima: prima("Sara") }); misura("Sara", 412, 915, 430); await W.dorme(5000); if (!await W.aspetta(function () { return alPosto("Sara"); }, 30000)) no("Sara non rientra: «" + T("Sara").slice(0, 200) + "»"); await W.dorme(3000); NOTE.push("rientrata Sara, il tavolo lo tiene " + tavoli().map(function (x) { return x.h; }).join("+")); if (!W.finestra("Sara").SGCuore.salaG) no("Sara non è più nella Sala");
    await finoAlPodio(["Paky", "Sara", "Marco"]); await foto("Paky", "ti9-podio"); await tocca("Paky", /Torna nella sala/); await inSala(G, ["Paky", "Sara"]); if (!bott("Marco", /Un'altra partita/)) no("Marco non è più sul podio"); return fine();
  } });
  COPIONE.aggiungi("ti8", { nome: "Due coppie con stagioni diverse non si mischiano", fai: async function () {
    via(); var G1 = await gruppo(["Paky", "Sara"]), G2 = await gruppo(["Luca", "Anna"]); await cerca(G1, "2018-19"); await W.dorme(600); await cerca(G2);
    var a = await insieme(["Paky", "Sara"]), b = await insieme(["Luca", "Anna"]); if (a.st.stagione !== "2018-19" || b.st.stagione) no("stagioni " + a.st.stagione + " e " + b.st.stagione); await foto("Sara", "ti8-asta"); NOTE.push("primo " + a.st.asta.carta.nome + " (" + a.st.asta.carta.squadra + ") · " + b.st.asta.carta.nome + " (" + b.st.asta.carta.squadra + ")"); return fine();
  } });
})();
