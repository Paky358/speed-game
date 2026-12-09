// PROVE DEI GETTONI (13 nov 2026, chat «😀 Emoji 3D al posto degli avatar»): al posto degli avatar ognuno ha un gettone
// (emoji 3D + UN colore dal 7 dic 2026, prima 2). Uso: await COPIONE.carica("emoji/gettone.js"); await COPIONE.prova("gt1")
// gt1: la scelta è obbligatoria (profilo senza gettone: «Scegli la tua emoji», niente «‹», 20 colori, «Fatto» solo con emoji +
//      colore), poi la home; il gettone resta nel profilo e sul telefono (ricaricando non si richiede).
// gt2: il cambio dal profilo («✏️ Cambia emoji e colore»): emoji e colore nuovi, salvati.
// gt3: un amico con l'app vecchia (manda l'avatar di prima): nella saletta un gettone di riserva, niente errori.
// gt4: i colori della stanza: Giulia e Luca hanno lo stesso colore di Paky (chi tiene la stanza): prendono i primi liberi
//      (rosso, poi arancio); tutti i telefoni vedono gli stessi colori; chi esce e rientra tiene il suo.
// Le prove dell'ingresso facile e del colore in saletta (gt6-gt12) stanno in emoji/ingresso.js.
// gt5: il gettone nei posti stretti a 360x740: Sala in 8, ogni gettone a vista, dentro la stanza e grande almeno 24 px.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  function vm(C) { return W.vmDi(C) || {}; }
  function gettoneNelProfilo(w) { try { return w.SGNube.profilo().gettone || null; } catch (e) { return null; } }
  // il gettone dentro un posto della saletta o della Sala: dal 15 nov 2026 (v352) è sul piedistallo di vetro (`.gtp`, `--gt` = il suo
  // colore); prima era un `svg.gettone` (5 dic 2026: gt3-gt5 cercavano ancora quello e non lo trovavano più)
  function gettoneIn(av) { return av ? av.querySelector(".gtp:not(.gtp-libero)") || av.querySelector("svg.gettone") : null; }
  // il colore (chiave) con cui un telefono disegna il gettone di «nome» nella saletta
  function coloreSaletta(w, nome) {
    var av = A.avatarDi(w, nome), s = gettoneIn(av);
    if (!s) return null;
    var c = (s.getAttribute("style") || "").replace(/^.*--gt:\s*/, "").replace(/;.*$/, "").trim();
    var k = (w.SGGettone.COLORI.filter(function (x) { return x.c === c; })[0] || {}).k;
    return k || c;
  }

  COPIONE.aggiungi("gt1", { nome: "Gettone: la scelta obbligatoria, poi la home; resta anche ricaricando", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaGettone: true });
    if (!await W.aspetta(function () { return P.document.querySelector(".gt-scelta .gt-em"); }, 8000)) no("senza gettone non si apre «Scegli la tua emoji» («" + T(P).slice(0, 80) + "»)");
    if ([].some.call(P.document.querySelectorAll(".gt-scelta button"), function (b) { return b.textContent.trim() === "‹"; })) no("nella scelta obbligatoria c'è «‹»: si potrebbe saltare");
    if (!await W.aspetta(function () { return P.document.querySelectorAll(".gt-scelta .gt-em").length >= 1000; }, 15000)) no("meno di 1.000 emoji nella griglia (" + P.document.querySelectorAll(".gt-scelta .gt-em").length + ")");   // (la griglia arriva a pezzi)
    if (P.document.querySelectorAll(".gt-scelta .gt-col").length !== 20) no("i colori non sono 20 (" + P.document.querySelectorAll(".gt-scelta .gt-col").length + ")");
    await A.primoGettone(P, 0, ["Oro"]);
    if (!await W.aspetta(function () { return P.document.querySelector(".tessera"); }, 8000)) no("dopo la scelta non arriva la home («" + T(P).slice(0, 80) + "»)");
    var g = gettoneNelProfilo(P);
    if (!g || g.e !== "⚡" || g.c.join() !== "oro") no("nel profilo il gettone è " + JSON.stringify(g));
    P = await W.ricarica("Paky");
    if (!await W.aspetta(function () { return P.document.querySelector(".tessera"); }, 8000)) no("ricaricando non arriva la home");
    if (P.document.querySelector(".gt-scelta")) no("ricaricando richiede la scelta");
    return "scelta obbligatoria (niente «‹», 20 colori, «Fatto» solo con emoji + colore), ⚡ oro nel profilo, ricaricando si entra";
  } });

  COPIONE.aggiungi("gt2", { nome: "Gettone: si cambia dal profilo", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0 });
    if (!await W.aspetta(function () { return P.document.querySelector(".tessera"); }, 8000)) no("la home non arriva");
    if (!await W.aspetta(function () { return W.clicca(P, /Profilo/, ".menu-sotto button, nav button, button"); }, 4000)) no("non trovo «Profilo»");
    if (!await W.aspetta(function () { return W.clicca(P, /Cambia emoji e colore/); }, 6000)) no("nel profilo non c'è «✏️ Cambia emoji e colore» («" + T(P).slice(0, 120) + "»)");
    if (!await W.aspetta(function () { return P.document.querySelector(".gt-scelta .gt-em"); }, 4000)) no("non si apre la scelta");
    var em = P.document.querySelectorAll(".gt-scelta .gt-em"), scelta = em[30].getAttribute("aria-label");
    em[30].click();
    // un colore solo: il tocco lo cambia
    ["Rosso"].forEach(function (k) { var b = [].find.call(P.document.querySelectorAll(".gt-col"), function (x) { return x.getAttribute("aria-label") === k; }); b.click(); });
    if (P.document.querySelectorAll(".gt-col.on").length !== 1) no("segnati " + P.document.querySelectorAll(".gt-col.on").length + " colori (ne vale uno)");
    if (!W.clicca(P, /Fatto/)) no("non c'è «Fatto»");
    if (!await W.aspetta(function () { return P.document.querySelector(".gt-profilo svg.gettone"); }, 4000)) no("dopo «Fatto» non torna al profilo col gettone");
    var g = gettoneNelProfilo(P);
    if (!g || g.e !== scelta || g.c.join() !== "rosso") no("nel profilo il gettone è " + JSON.stringify(g) + " (atteso " + scelta + " rosso)");
    if (P.document.querySelector(".gt-profilo svg.gettone").getAttribute("data-gt") !== scelta) no("il profilo mostra ancora il gettone di prima");
    return "cambiato in " + scelta + " rosso, il profilo lo mostra";
  } });

  COPIONE.aggiungi("gt3", { nome: "Gettone: un amico con l'app vecchia (manda l'avatar) vede e si vede con un gettone di riserva", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0 }), C = await W.apriStanza(P, "La linea del tempo");
    var avatarDiPrima = null;
    var L = await W.apriTel("Luca", { hash: "gioco=timeline&stanza=" + C, x: 185, prima: function (w) {
      // l'app vecchia: quando entra manda l'avatar di prima (il disegno vero degli avatar c'è ancora in SGOmino.__avatar)
      avatarDiPrima = w.SGOmino.__avatar.norm(w.SGOmino.__avatar.casuale("Luca"));
      var ent = w.SGNet.entra;   // (quello che manda entrando: il «join» col vecchio avatar)
      w.SGNet.entra = function () {
        var h = ent.apply(this, arguments);
        if (h && h.invia) { var inv = h.invia; h.invia = function (m) { if (m && m.t === "join") m = Object.assign({}, m, { omino: avatarDiPrima }); return inv.apply(h, [m].concat([].slice.call(arguments, 1))); }; }
        return h;
      };
    } });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 2; }, 8000)) no("Luca non entra");
    var gL = (vm(C).giocatori || []).filter(function (x) { return x.nome === "Luca"; })[0];
    var om = gL && (gL.omino || null);
    if (!om || om.g !== 1 || !om.r || !om.k) no("nella foto dell'host Luca non ha un gettone di riserva col colore: " + JSON.stringify(om).slice(0, 120));
    if (!await W.aspetta(function () { return gettoneIn(A.avatarDi(P, "Luca")); }, 4000)) no("nella saletta dell'host Luca non è un gettone");
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    return "Luca manda l'avatar di prima: l'host lo mette in partita col gettone di riserva " + om.e + " (" + om.k + "), niente errori";
  } });

  COPIONE.aggiungi("gt4", { nome: "Gettone: i colori della stanza (chi entra prima tiene il suo), uguali su tutti i telefoni", fai: async function () {
    // Paky (host) oro; Giulia oro; Luca oro: Giulia prende il primo colore libero (rosso), Luca il secondo (arancio)
    // (7 dic 2026: niente più «2° colore»: chi ha ancora 2 colori nel profilo, come qui, conta solo il primo)
    var P = await W.apriTel("Paky", { x: 0, profilo: { gettone: { g: 1, e: "⚡", c: ["oro", "blu"] } } }), C = await W.apriStanza(P, "La linea del tempo");
    var G = await W.apriTel("Giulia", { hash: "gioco=timeline&stanza=" + C, x: 185, profilo: { gettone: { g: 1, e: "🦊", c: ["oro", "blu"] } } });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 2; }, 8000)) no("Giulia non entra");
    var L = await W.apriTel("Luca", { hash: "gioco=timeline&stanza=" + C, x: 370, profilo: { gettone: { g: 1, e: "🐸", c: ["oro", "blu"] } } });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3; }, 8000)) no("Luca non entra");
    var atteso = { Paky: "oro", Giulia: "rosso", Luca: "arancio" };
    var ok = await W.aspetta(function () {
      return [["Paky", P], ["Giulia", G], ["Luca", L]].every(function (t) {
        return ["Paky", "Giulia", "Luca"].every(function (n) { var vede = coloreSaletta(t[1], t[0] === n ? "Tu" : n) || coloreSaletta(t[1], n); return vede === atteso[n]; });
      });
    }, 6000);
    if (!ok) {
      var visti = [["Paky", P], ["Giulia", G], ["Luca", L]].map(function (t) { return t[0] + ": " + ["Paky", "Giulia", "Luca"].map(function (n) { return n + "=" + (coloreSaletta(t[1], t[0] === n ? "Tu" : n) || coloreSaletta(t[1], n)); }).join(","); });
      no("colori diversi da quelli attesi (Paky oro, Giulia rosso, Luca arancio): " + visti.join(" · "));
    }
    // Giulia esce e rientra: tiene il rosso
    W.clicca(G, /‹/);
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).filter(function (x) { return x.nome === "Giulia" && !x.via; }).length === 0 || !A.avatarDi(P, "Giulia"); }, 6000)) {}
    G = await W.apriTel("Giulia", { hash: "gioco=timeline&stanza=" + C, x: 185 });
    if (!await W.aspetta(function () { return coloreSaletta(P, "Giulia") === "rosso"; }, 8000)) no("Giulia rientrata non ha più il rosso (" + coloreSaletta(P, "Giulia") + ")");
    return "Paky oro, Giulia rosso, Luca arancio (i primi liberi) su tutti e tre i telefoni; Giulia rientra e tiene il rosso";
  } });

  COPIONE.aggiungi("gt5", { nome: "Gettone nei posti stretti: Sala in 8 a 360x740, ogni gettone a vista e grande almeno 24 px", fai: async function () {
    var r = await A.salaConAmici(["Giulia", "Luca", "Sara", "Marco", "Anna", "Pino", "Ugo"]), P = r.w.Paky;
    await W.dorme(1500);
    var st = P.document.querySelector(".sl-stanza"); if (!st) no("non vedo la stanza della Sala");
    var rs = st.getBoundingClientRect(), g = [].slice.call(P.document.querySelectorAll(".sl-av:not(.sl-vuoto)")).map(gettoneIn).filter(Boolean);
    if (g.length < 8) no("nella Sala dell'host ci sono " + g.length + " gettoni su 8");
    // il disco col gettone (sul piedistallo), o il cerchio del gettone di prima
    function disco(s) { return (s.querySelector(".gtp-disco") || s.querySelector("circle") || s).getBoundingClientRect(); }
    var piccoli = [], fuori = [];
    g.forEach(function (s) { var b = disco(s), d = Math.min(b.width, b.height); if (d < 24) piccoli.push(Math.round(d)); if (b.left < rs.left - 2 || b.right > rs.right + 2) fuori.push(Math.round(b.left)); });
    if (piccoli.length) no("gettoni troppo piccoli: " + piccoli.join(", ") + " px");
    if (fuori.length) no("gettoni fuori dalla stanza");
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    return "8 gettoni a vista nella Sala, il più piccolo " + Math.round(Math.min.apply(null, g.map(function (s) { return disco(s).width; }))) + " px";
  } });
})();
