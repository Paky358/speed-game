// 📅 «Trova la partita» con la scelta della stagione (28 dic 2026; il proprietario: «scegli se quest'anno o il 2018 e basta»).
// tan1: la scelta (due riquadri, quest'anno per primo, tutto in vista senza scorrere) a 360x640 e 412x915; poi quattro persone cercano insieme, due il
//       2018-19 e due quest'anno: ognuno trova solo chi ha scelto lo stesso, i posti vuoti li prendono i Bot, l'attesa e l'asta dicono la stagione
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, ANNO = "2018-19";
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function misura(n, l, h, x) { if (W.misuraTel) return W.misuraTel(n, l, h, x); var f = document.getElementById("tel-" + n); f.style.width = l + "px"; f.style.height = h + "px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); }
  async function foto(n, f) { if (W.scatta) await W.scatta(n, f); }
  COPIONE.aggiungi("tan1", { nome: "Trova la partita: si sceglie la stagione, e si trova solo chi ha scelto la stessa", fai: async function () {
    var G = [["Paky", ANNO], ["Giulia", null], ["Luca", ANNO], ["Marco", null]], note = [];
    for (var i = 0; i < G.length; i++) {
      var n = G[i][0], w = await W.apriTel(n, { x: i * 430, profilo: { nome: n, uid: "finto-" + n.toLowerCase() }, prima: function (w) { w.__trovaProva = 1; w.__botLog = []; w.localStorage.setItem("sg-dev", "dev" + i + "abc"); } });
      misura(n, i % 2 ? 412 : 360, i % 2 ? 915 : 640, i * 430);
      var C = w.SGCuore; await new Promise(function (r) { if (!C.aspettaGioco(C.giocoDa("astafanta"), r, { viva: function () { return true; } })) r(); setTimeout(r, 10000); }); if (C.tornaHome) C.tornaHome(); await W.dorme(400);
      var t = await W.aspetta(function () { return A.tessera(w, "Mini Asta del Fanta"); }, 15000); if (!t) no(n + ": manca la tessera"); t.click();
      if (!await W.aspetta(function () { return W.clicca(w, /Trova la partita/, ".modo-grande"); }, 10000)) no(n + ": manca «Trova la partita»");
      if (!await W.aspetta(function () { return qa(w, ".tp-anno").length; }, 5000)) no(n + ": manca la scelta della stagione");
      await W.aspetta(function () { return qa(w, ".tp-anno-foto img").length === qa(w, ".tp-anno").length; }, 8000); await W.dorme(300);
      var l = qa(w, ".tp-anno"), tx = l.map(function (b) { return b.textContent; }), H = w.innerHeight;
      if (l.length !== 2 || !/^Quest'anno/.test(tx[0]) || tx[1].indexOf("Serie A " + ANNO) < 0 || tx[1].indexOf("La stagione del giorno") !== 0) no(n + ": le stagioni sono " + JSON.stringify(tx));
      if (!l[0].classList.contains("base") || l[1].classList.contains("base")) no(n + ": quest'anno non è il primo");
      l.forEach(function (b) { var r = b.getBoundingClientRect(), im = b.querySelector("img"); if (r.top < 0 || r.bottom > H || r.width < 200 || r.height < 90) no(n + ": un riquadro non sta nello schermo " + Math.round(r.top) + "-" + Math.round(r.bottom) + " su " + H); if (!im) no(n + ": un riquadro è senza figurine"); var ri = im.getBoundingClientRect(); if (ri.height < 60 || ri.top < r.top - 1 || ri.bottom > r.bottom) no(n + ": le figurine escono dal riquadro"); });
      if (w.SGNet && w.__stFanta) no(n + ": cerca prima di aver scelto");
      if (i < 2) { await foto(n, "tan1-scelta-" + w.innerWidth); note.push(w.innerWidth + "x" + H + " riquadri alti " + l.map(function (b) { return Math.round(b.getBoundingClientRect().height); }).join(" e ")); }
    }
    for (i = 0; i < G.length; i++) { await W.scegliAnno(W.finestra(G[i][0]), G[i][1]); await W.dorme(250); }
    await W.dorme(300); await foto("Paky", "tan1-cerca");
    function testa(n) { var e = W.finestra(n).document.querySelector(".tp-testa small"); return e ? e.textContent : ""; }
    function vuole(a) { return "Mini Asta del Fanta · " + (a ? "Serie A " + a : "Serie A di oggi"); }
    G.forEach(function (g) { if (testa(g[0]) !== vuole(g[1])) no(g[0] + " cerca, ma in alto si legge «" + testa(g[0]) + "»"); });
    function tavoli() { return G.map(function (g) { var w = W.finestra(g[0]); return w.__stFanta && !w.__stFanta.morto ? { host: g[0], st: w.__stFanta, vm: w.__vmFanta() } : null; }).filter(Boolean); }
    var male = null, sbagliati = function () { tavoli().forEach(function (T) { T.st.giocatori.forEach(function (p) { if (p.bot) return; var g = G.filter(function (x) { return x[0] === p.nome; })[0]; if (g && (g[1] || null) !== (T.st.stagione || null)) male = p.nome + " (" + (g[1] || "oggi") + ") è al tavolo di " + T.host + " (" + (T.st.stagione || "oggi") + ")"; }); }); return male; };
    var insieme = await W.aspetta(function () { if (sbagliati()) return true; var l = tavoli(); return l.length === 2 && l.every(function (T) { return T.st.giocatori.filter(function (p) { return !p.bot; }).length === 2; }); }, 20000);
    if (male) no("stagioni mischiate: " + male); if (!insieme) no("chi ha scelto la stessa stagione non si trova: " + JSON.stringify(tavoli().map(function (T) { return [T.host, T.st.stagione, T.st.giocatori.map(function (p) { return p.nome; })]; })));
    await W.dorme(1200); G.forEach(function (g) { if (testa(g[0]) !== vuole(g[1])) no(g[0] + " aspetta, ma in alto si legge «" + testa(g[0]) + "»"); }); await foto("Paky", "tan1-attesa"); await foto("Marco", "tan1-attesa-oggi");
    if (!await W.aspetta(function () { return sbagliati() || tavoli().every(function (T) { return T.vm.fase === "asta"; }); }, 40000)) no("l'asta non parte"); if (male) no("stagioni mischiate: " + male);
    await W.dorme(2500);
    tavoli().forEach(function (T) { if (T.st.giocatori.length !== 4) no("al tavolo di " + T.host + " sono in " + T.st.giocatori.length); note.push((T.st.stagione || "oggi") + ": " + T.st.giocatori.map(function (p) { return p.nome + (p.bot ? " (Bot)" : ""); }).join(", ") + " · primo " + T.st.asta.carta.nome + " (" + T.st.asta.carta.squadra + ")"); });
    G.forEach(function (g) { var e = W.finestra(g[0]).document.querySelector(".as-stagione"), x = e ? e.textContent : ""; if (x !== (g[1] ? "⚽ Serie A " + g[1] : "")) no(g[0] + ": all'asta la scritta dell'anno è «" + x + "»"); });
    await foto("Luca", "tan1-asta"); await foto("Marco", "tan1-asta-oggi");
    var er = W.erroriTel ? W.erroriTel() : []; if (er.length) no("errori: " + er.slice(0, 3).join(" / "));
    return note.join(" · ");
  } });
  // tan3: il calendario (giro, date a mano, ferma), la mezzanotte italiana con la schermata aperta, e il telefono con la data sbagliata
  COPIONE.aggiungi("tan3", { nome: "La stagione del giorno: il giro, le date fissate, il cambio a mezzanotte italiana", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0, profilo: { nome: "Paky", uid: "finto-paky" }, prima: function (w) { w.__trovaProva = 1; w.__oraStagProva = Date.UTC(2027, 0, 4, 22, 59, 50); } }), C = w.SGCuore, S = C.stagioneGiorno, note = []; misura("Paky", 360, 640, 0);
    if (S.oggi() !== "2018-19" || S.domani() !== "2018-19") no("ferma sul 2018-19, invece " + S.oggi() + " e " + S.domani());
    S.prova({ ferma: null, fisse: { "2027-01-07": "2018-19" } });
    var g = [], v = {}; for (var i = 0; i < 11; i++) { var d = S.del(new Date(Date.UTC(2027, 1, 1 + i)).toISOString().slice(0, 10)); g.push(d); v[d] = 1; }
    if (Object.keys(v).length !== 11) no("in 11 giorni non escono 11 stagioni: " + g.join(", "));
    if (S.del("2027-01-07") !== "2018-19") no("la data fissata non vale");
    // 22:59:50 di Londra del 4 gennaio = 23:59:50 in Italia: è ancora il 4; dieci secondi dopo è il 5. D'estate la mezzanotte è alle 22 di Londra
    if (S.oggi() !== S.del("2027-01-04") || S.domani() !== S.del("2027-01-05")) no("prima di mezzanotte: " + S.oggi());
    w.__oraStagProva = Date.UTC(2027, 6, 1, 22, 0, 1); if (S.oggi() !== S.del("2027-07-02")) no("d'estate la mezzanotte è sbagliata"); w.__oraStagProva = Date.UTC(2027, 0, 4, 22, 59, 50);
    await new Promise(function (r) { if (!C.aspettaGioco(C.giocoDa("astafanta"), r, { viva: function () { return true; } })) r(); setTimeout(r, 10000); }); if (C.tornaHome) C.tornaHome(); await W.dorme(400);
    (await W.aspetta(function () { return A.tessera(w, "Mini Asta del Fanta"); }, 15000)).click(); await W.aspetta(function () { return W.clicca(w, /Trova la partita/, ".modo-grande"); }, 10000);
    await W.aspetta(function () { return qa(w, ".tp-anno").length; }, 5000);
    var a4 = S.del("2027-01-04"), a5 = S.del("2027-01-05"), primo = qa(w, ".tp-anno")[0], tx = function () { return (qa(w, ".tp-anno")[1] || {}).textContent || ""; };
    if (tx().indexOf("Serie A " + a4) < 0 || !/domani un'altra/.test(tx())) no("prima di mezzanotte il riquadro dice «" + tx() + "»");
    await W.dorme(1500); await foto("Paky", "tan3-prima"); if (tx().indexOf(a4) < 0) no("è cambiata prima di mezzanotte");
    w.__oraStagProva = Date.UTC(2027, 0, 4, 23, 0, 1);
    if (!await W.aspetta(function () { return tx().indexOf("Serie A " + a5) >= 0; }, 4000)) no("a mezzanotte il riquadro non cambia: «" + tx() + "»");
    if (qa(w, ".tp-anno").length !== 2 || qa(w, ".tp-anno")[0] !== primo) no("a mezzanotte si è rifatta tutta la schermata");
    await W.dorme(1200); await foto("Paky", "tan3-dopo"); qa(w, ".tp-anno").forEach(function (b) { var r = b.getBoundingClientRect(); if (r.top < 0 || r.bottom > w.innerHeight) no("un riquadro esce dallo schermo"); });
    // cerco con quella di oggi; passa la mezzanotte: il tavolo resta della stagione con cui sono entrato
    w.__botLog = []; await W.scegliAnno(w, a5); w.__oraStagProva = Date.UTC(2027, 0, 5, 23, 0, 1);
    if (!await W.aspetta(function () { return w.__stFanta; }, 15000)) no("il tavolo non si apre"); await W.dorme(1000);
    if (w.__stFanta.stagione !== a5) no("a mezzanotte la ricerca ha cambiato stagione: " + w.__stFanta.stagione);
    var er = W.erroriTel ? W.erroriTel() : []; if (er.length) no("errori: " + er.slice(0, 3).join(" / "));
    return "giro: " + g.join(", ") + " · 4 gennaio " + a4 + ", 5 gennaio " + a5;
  } });
  // tan2: solo le foto della scelta con tutte le stagioni (oggi in vista sono due: TROVA_ANNI in asta.js)
  COPIONE.aggiungi("tan2", { nome: "Trova la partita: come sarebbe la scelta con tutte e 12 le stagioni (solo foto)", fai: async function () {
    var r = []; for (var i = 0; i < 2; i++) {
      var n = ["Paky", "Giulia"][i], w = await W.apriTel(n, { x: i * 430, profilo: { nome: n, uid: "finto-" + n }, prima: function (w) { w.__trovaProva = 1; w.__tpAnniProva = [null, "2025-26", "2024-25", "2023-24", "2022-23", "2021-22", "2020-21", "2019-20", "2018-19", "2017-18", "2016-17", "2015-16"]; } });
      misura(n, i ? 412 : 360, i ? 915 : 640, i * 430); var C = w.SGCuore; await new Promise(function (r) { if (!C.aspettaGioco(C.giocoDa("astafanta"), r, { viva: function () { return true; } })) r(); setTimeout(r, 10000); }); if (C.tornaHome) C.tornaHome(); await W.dorme(400);
      (await W.aspetta(function () { return A.tessera(w, "Mini Asta del Fanta"); }, 15000)).click(); await W.aspetta(function () { return W.clicca(w, /Trova la partita/, ".modo-grande"); }, 10000);
      await W.aspetta(function () { return qa(w, ".tp-anno-foto img").length === 12; }, 10000); await W.dorme(500);
      var l = qa(w, ".tp-anno"), u = l[l.length - 1].getBoundingClientRect(); r.push(w.innerWidth + "x" + w.innerHeight + ": " + l.length + ", l'ultimo finisce a " + Math.round(u.bottom)); await foto(n, "tan2-tutte-" + w.innerWidth);
    }
    return r.join(" · ");
  } });
})();
