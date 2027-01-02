// 🏛️ PROVE DELLA BACHECA DEI GRADI (2 gen 2027, js/cuore/bacheca.js). Profili e schede FINTI, mese cambiato con l'ora finta del server.
// Uso: prova.js --carica bacheca/prove.js --prova ba1,ba2,ba3,ba4
// ba1: chi ha giocato a dicembre e NON ancora a gennaio: aprendo l'app (senza giocare) la targa nasce da sola, nel profilo e nella scheda; il 2
//      gennaio c'è anche il posto (uguale a «Di sempre»); riaprendo non si scrive né si legge più niente; a schermo non cambia niente.
// ba2: chi ha GIÀ giocato a gennaio (i dati di dicembre coperti, con la copia di prima del 2 gen, senza il gradino più alto): la targa si
//      recupera, col gradino più alto dalle partite contate sul telefono; poi febbraio: la prima partita fa PRIMA la targa di gennaio.
// ba3: l'ospite: la targa sta sul telefono; chi aveva già rigiocato la recupera dalle ultime partite; su Firebase niente.
// ba4: le targhe impossibili degli altri si scartano; senza l'ora vera non si chiude niente; due mesi saltati; la scrittura rifiutata si riprova.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  function vaiA(a, m, g, h) { W.BR.oraServerOff = Date.UTC(a, m - 1, g, h || 12) - Date.now(); }
  var CHIAVI = ["sg-allenatori-fatte", "sg-targhe-pubb", "sg-allenatori-albo2", "sg-ospite"];
  async function apri(nome, prof, x) {
    var w = await W.apriTel(nome, { x: x || 0, profilo: prof });
    if (!await W.aspetta(function () { return w.SGCuore && w.SGCuore.bacheca && w.SGCuore.allenatori; }, 12000)) no(nome + ": l'app non arriva");
    w.__pgClassifica = false; return w;
  }
  function errori(w) { return (w.__err || []).filter(function (e) { return !/ResizeObserver/.test(e); }); }
  function uguale(a, b, che) { if (JSON.stringify(a) !== JSON.stringify(b)) no(che + ": " + JSON.stringify(a) + " invece di " + JSON.stringify(b)); }
  function scheda(uid, nome, p, n) { W.BR.pubblici[uid] = { uid: uid, nome: nome, emoji: "🦊", al_astafanta: 20261200000 + p, alx_astafanta: { m: 202612, n: n } }; }
  function fatta(id, mese, p, g) { return { gioco: "astafanta", id: id, posto: 1, posti: 4, prima: { p: 0, g: g }, dopo: { p: p, g: g }, delta: 1, mese: mese }; }

  COPIONE.aggiungi("ba1", { nome: "Non ha ancora giocato a gennaio: la targa di dicembre nasce aprendo l'app", fai: async function () {
    W.BR.pubblici = {}; W.BR.targheSalvate = 0; vaiA(2027, 1, 1, 10);
    scheda("finto-ada", "Ada", 1500, 60); scheda("finto-bea", "Bea", 1100, 50); scheda("finto-ciro", "Ciro", 900, 40);
    // Dora ha più punti di Bea ma ha già rigiocato: i suoi punti di dicembre stanno nella copia
    W.BR.pubblici["finto-dora"] = { uid: "finto-dora", nome: "Dora", emoji: "🐸", al_astafanta: 20270100700, alx_astafanta: { m: 202701, n: 2 }, alm_astafanta_202612: 1200, aln_astafanta_202612: 44 };
    scheda("finto-bara", "Furbetto", 90000, 2);
    var w = await apri("Bea31", { nome: "Bea", uid: "finto-bea", allenatori: { astafanta: { m: "2026-12", p: 1030, n: 50, s: 0, u: ["a"], x: 8 } } });
    W.BR.pubblici["finto-bea"].al_astafanta = 20261201030;
    CHIAVI.forEach(function (k) { w.localStorage.removeItem(k); });
    if (!await W.aspetta(function () { return w.SGNube.profilo().targhe; }, 15000)) no("la targa non nasce da sola");
    uguale(w.SGNube.profilo().targhe.astafanta, ["202612|8|1030|50|0"], "il profilo il 1° gennaio");
    await W.dorme(300); uguale(W.BR.pubblici["finto-bea"].alt_astafanta, ["202612|8|1030|50|0"], "la scheda il 1° gennaio");
    if (w.document.querySelector(".al-esito, .avviso-trofeo")) no("si vede qualcosa");
    vaiA(2027, 1, 2, 10); w.SGCuore.bacheca.avvia(); await W.dorme(600);
    uguale(w.SGNube.profilo().targhe.astafanta, ["202612|8|1030|50|3"], "il posto il 2 gennaio");
    uguale(W.BR.pubblici["finto-bea"].alt_astafanta, ["202612|8|1030|50|3"], "la scheda il 2 gennaio");
    var al = (await w.SGCuore.allenatori.albo("astafanta"))[0].righe.map(function (r) { return r.nome; }); uguale(al, ["Ada", "Dora", "Bea"], "«Di sempre»");
    var s0 = W.BR.targheSalvate, l0 = W.BR.letture; w.SGCuore.bacheca.avvia(); await W.dorme(500);
    if (W.BR.targheSalvate !== s0 || W.BR.letture !== l0) no("riaprendo scrive o legge ancora");
    if (w.SGCuore.allenatori.mio("astafanta").g !== 5) no("gennaio non riparte due gradini più giù: " + w.SGCuore.allenatori.mio("astafanta").nome);
    if (errori(w).length) no(errori(w).join(" | "));
    return "ok: " + w.SGNube.profilo().targhe.astafanta[0];
  } });

  COPIONE.aggiungi("ba2", { nome: "Ha già giocato a gennaio: dicembre si recupera; a febbraio la targa di gennaio nasce PRIMA della partita", fai: async function () {
    W.BR.pubblici = {}; vaiA(2027, 1, 2, 10);
    var w = await apri("Ciro32", { nome: "Ciro", uid: "finto-ciro", allenatori: { astafanta: { m: "2027-01", p: 620, n: 2, s: 0, u: ["d1", "d2", "g1", "g2"], x: 5, c: { m: "2026-12", p: 1040, n: 47 } } } });
    CHIAVI.forEach(function (k) { w.localStorage.removeItem(k); });
    var F = {}; F["astafanta|d1"] = fatta("d1", "2026-12", 1082, 8); F["astafanta|d2"] = fatta("d2", "2026-12", 1040, 7); F["astafanta|altro"] = fatta("altro", "2026-12", 1500, 9); F["astafanta|g1"] = fatta("g1", "2027-01", 605, 5);
    w.localStorage.setItem("sg-allenatori-fatte", JSON.stringify(F));
    w.SGCuore.bacheca.avvia(); await W.dorme(600);
    var P = w.SGNube.profilo(); uguale(P.targhe.astafanta, ["202612|8|1040|47|1"], "dicembre recuperato (il gradino più alto dalle SUE partite, non da quelle di un altro)");
    vaiA(2027, 2, 1, 9);
    var e = await w.SGCuore.allenatori.partita({ gioco: "astafanta", id: "f1", posto: 1, posti: 4, mostra: false });
    if (e.mese !== "2027-02" || e.prima.g !== 3) no("febbraio: " + JSON.stringify(e));
    uguale(P.targhe.astafanta, ["202612|8|1040|47|1", "202701|5|620|2|0"], "la prima partita di febbraio");
    if (P.allenatori.astafanta.c.x !== 5) no("la copia non tiene il gradino più alto: " + JSON.stringify(P.allenatori.astafanta.c));
    await W.dorme(200); uguale(W.BR.pubblici["finto-ciro"].alt_astafanta, P.targhe.astafanta, "la scheda");
    vaiA(2027, 2, 3, 9); w.SGCuore.bacheca.avvia(); await W.dorme(500); uguale(P.targhe.astafanta[1], "202701|5|620|2|1", "il posto di gennaio");
    if (errori(w).length) no(errori(w).join(" | "));
    return "ok: " + P.targhe.astafanta.join(" , ");
  } });

  COPIONE.aggiungi("ba3", { nome: "L'ospite: la targa resta sul telefono, anche per chi aveva già rigiocato", fai: async function () {
    W.BR.pubblici = {}; vaiA(2027, 1, 2, 10); var out = [];
    async function giro(nome, x, al, F, atteso) {
      var w = await apri(nome, false, x); CHIAVI.forEach(function (k) { w.localStorage.removeItem(k); });
      w.localStorage.setItem("sg-ospite", JSON.stringify({ id: "o" + nome, nome: nome, nato: 1, level: 1, xp: 0, coins: 0, giocato: {}, allenatori: { astafanta: al } }));
      w.localStorage.setItem("sg-allenatori-fatte", JSON.stringify(F)); w.SGCuore.bacheca.avvia(); await W.dorme(500);
      var o = JSON.parse(w.localStorage.getItem("sg-ospite")); uguale(o.targhe && o.targhe.astafanta, atteso, nome);
      if (errori(w).length) no(errori(w).join(" | ")); out.push(atteso && atteso[0]); return w;
    }
    await giro("Osp33", 0, { m: "2026-12", p: 200, n: 8, s: 0, u: [], x: 2 }, {}, ["202612|2|200|8|-"]);
    var F = {}; F["astafanta|d1"] = fatta("d1", "2026-12", 190, 2); F["astafanta|d2"] = fatta("d2", "2026-12", 215, 2); F["astafanta|g1"] = fatta("g1", "2027-01", 40, 0);
    await giro("Osq33", 420, { m: "2027-01", p: 40, n: 1, s: 0, u: ["d1", "d2", "g1"], x: 0 }, F, ["202612|2|215|0|-"]);
    await giro("Osr33", 840, { m: "2027-01", p: 40, n: 1, s: 0, u: ["g1"], x: 0 }, {}, undefined);
    if (Object.keys(W.BR.pubblici).length) no("l'ospite ha scritto su Firebase");
    return "ok: " + out.join(" , ");
  } });

  COPIONE.aggiungi("ba4", { nome: "Targhe impossibili scartate, orologio sbagliato, mesi saltati, scrittura rifiutata", fai: async function () {
    W.BR.pubblici = {}; vaiA(2027, 3, 5, 10);
    var w = await apri("Dora34", { nome: "Dora", uid: "finto-dora", allenatori: { astafanta: { m: "2027-01", p: 300, n: 12, s: 0, u: [], x: 4, c: { m: "2026-12", p: 500, n: 20, x: 4 } } } });
    CHIAVI.forEach(function (k) { w.localStorage.removeItem(k); }); var B = w.SGCuore.bacheca;
    var buone = ["202612|8|1100|40|2", "202701|9|1500|30|-", "202702|3|300|9|0"];
    uguale(B.leggi(buone, "astafanta").map(function (t) { return t.mm; }), [202702, 202701, 202612], "le buone, dalla più nuova");
    var finte = ["202612|9|1400|20|1", "202703|8|1100|40|1", "202611|8|1100|40|1", "202613|1|80|9|1", "202701|2|1100|40|1", "202701|9|99999|30|1", "202701|9|1500|30|1|x", "<b>x</b>", 5, null, ["202701|1|90|9|1"], "202701|9|1500|9999|1"];
    finte.forEach(function (s) { if (B.leggi([s], "astafanta").length) no("passa una targa impossibile: " + JSON.stringify(s)); });
    uguale(B.leggi("ciao", "astafanta"), [], "non è una lista"); uguale(B.leggi(["202701|4|430|12|7", "202701|5|570|12|7"], "astafanta").length, 1, "due dello stesso mese");
    // senza l'ora vera (niente internet): niente
    var vera = w.SGNube.oraServer, scr = w.SGNube.scriviScheda; w.SGNube.oraServer = function () { return Promise.resolve(null); };
    delete w.SGNube.profilo().targhe; B.avvia(); await W.dorme(300); if (w.SGNube.profilo().targhe) no("senza l'ora vera ha chiuso un mese");
    w.SGNube.oraServer = vera; w.SGNube.scriviScheda = function () { return Promise.reject(new Error("giù")); };
    B.avvia(); await W.dorme(400); var P = w.SGNube.profilo(); uguale(P.targhe.astafanta, ["202612|4|500|20|0", "202701|4|300|12|0"], "due mesi chiusi insieme (febbraio non giocato: niente targa)");
    if (W.BR.pubblici["finto-dora"] && W.BR.pubblici["finto-dora"].alt_astafanta) no("la scheda c'è già");
    w.SGNube.scriviScheda = scr; B.avvia(); await W.dorme(400); uguale(W.BR.pubblici["finto-dora"].alt_astafanta, P.targhe.astafanta, "alla riapertura la scheda arriva");
    if (errori(w).length) no(errori(w).join(" | ")); W.BR.oraServerOff = 0;
    return "ok: " + finte.length + " targhe finte scartate";
  } });
})();

// ba5 (2 gen 2027): la targhetta in saletta. Viaggia da un telefono all'altro, chi non ce l'ha resta com'era, quella falsa non passa; col
// tasto spento (VISTA) non viaggia e non si vede niente. La bacheca nel Profilo e la scheda di un altro (i primi tre solo se lo dice l'albo).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  COPIONE.aggiungi("ba5", { nome: "La targhetta dietro al nome e la bacheca", fai: async function () {
    W.BR.pubblici = {}; W.BR.oraServerOff = Date.UTC(2027, 0, 5, 12) - Date.now();
    function opz(n, x, t, hash, spento) { return { x: x, hash: hash, senzaVecchiaSala: true, profilo: { nome: n, uid: "finto-" + n, targhe: t ? { astafanta: [t] } : undefined, allenatori: { astafanta: { m: "2027-01", p: 200, n: 2, s: 0, u: [], x: 2 } } }, prima: function (w) { w.__bacheca = !spento; } }; }
    var P = await W.apriTel("Paky", opz("Paky", 0, "202612|8|1092|58|2")), C = await W.apriStanza(P, "Mini Asta del Fanta"), S = "gioco=astafanta&stanza=" + C;
    var G = await W.apriTel("Giulia", opz("Giulia", 430, "202612|6|744|41|19", S)), L = await W.apriTel("Luca", opz("Luca", 860, null, S)), B = await W.apriTel("Bea", opz("Bea", 1290, "202612|5|640|41|19", S, true));
    function nomi(w, io) { return [].map.call(w.document.querySelectorAll(".sf-fila .sf-g .sf-n"), function (e) { var f = e.querySelector(".bh-fascia"), n = e.textContent.slice(f ? f.textContent.length : 0); return (n === "Tu" ? io : n) + (f ? "=" + f.title : ""); }).sort().join(", "); }
    if (!await W.aspetta(function () { return [P, G, L, B].every(function (w) { return w.document.querySelectorAll(".sf-fila .sf-g").length === 4; }); }, 20000)) no("non sono in 4");
    await W.dorme(800);
    var ok = nomi(P, "Paky"); if (!/Giulia=Dicembre · Serie C/.test(ok) || !/Paky=Dicembre · Serie A/.test(ok) || /Luca=|Bea=/.test(ok)) no("Paky vede: " + ok);
    if (nomi(G, "Giulia") !== ok || nomi(L, "Luca") !== ok) no("non vedono tutti uguale: " + nomi(G, "Giulia") + " / " + nomi(L, "Luca"));
    if (/=/.test(nomi(B, "Bea"))) no("a tasto spento si vede: " + nomi(B, "Bea"));
    var K = P.SGCuore.bacheca; ["202611|8|1", "202701|8|1", "202612|10|1", "202612|8|4", "<b>|8|1", 7, null, "202612|8|1|9"].forEach(function (s) { if (K.ok(s)) no("passa una targhetta falsa: " + s); });
    if (!K.ok("202612|9|1")) no("non passa quella buona");
    // due parti separate: la cornice e il grado; una cornice nuova senza grado, una sconosciuta torna «base»
    var fa = K.fascia("202612|8|1"); if (!fa.querySelector(".bh-cornice.co-base") || !fa.querySelector(".bh-grado.pod") || fa.querySelector(".bh-cornice .bh-f-s")) no("grado e cornice non sono separati");
    K.CORNICI.prova = 1; var d = P.document.createElement("div"); K.mettiFascia(d, null, false, "prova"); if (!d.querySelector(".co-prova") || d.querySelector(".bh-grado") || d.classList.contains("bh-congrado")) no("la cornice senza grado non va");
    K.mettiFascia(d, "202612|8|1", false, "<b>"); if (!d.querySelector(".co-base") || !d.querySelector(".bh-grado")) no("una cornice sconosciuta non torna «base»"); K.mettiFascia(d, null); if (d.childNodes.length || d.className) no("la fascia non si toglie"); delete K.CORNICI.prova;
    // la scheda di un altro: «1°» scritto da lui, ma l'albo di dicembre non lo dice
    K.scheda({ uid: "finto-zoe", nome: "<i>Zoe</i>", emoji: "🦊", g: 3, p: 320, targhe: K.leggi(["202612|8|1092|58|1", "202612|9|99999|1|1", "boh"], "astafanta") }); await W.dorme(900);
    var f = P.document.querySelector(".bh-foglio"); if (!f) no("la scheda non si apre");
    if (/del mese/.test(f.textContent) || !/Serie A/.test(f.textContent) || f.querySelector("i")) no("la scheda dice: " + f.textContent);
    f.querySelector(".sl-foglio-x").click(); if (P.document.querySelector(".bh-velo")) no("la scheda non si chiude");
    var e = [P, G, L, B].map(function (w) { return (w.__err || []).filter(function (x) { return !/ResizeObserver/.test(x); }).join("|"); }).join(""); if (e) no("errori: " + e);
    return "saletta: " + ok;
  } });
})();
