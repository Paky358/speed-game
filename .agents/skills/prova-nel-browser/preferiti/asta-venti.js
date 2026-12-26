// 💰 L'ASTA A 20 CREDITI (26 dic 2026: «15 crediti cancelliamola proprio come opzione»). Dopo preferiti/asta.js.
// ve1 le regole sullo stesso telefono: niente scelta dei crediti, si parte da 20 anche con un 15 ricordato. ve2 online: un 15 salvato vale 20 per tutti; una partita
// già cominciata coi 15 si riprende coi suoi crediti e arriva alla fine; la Rivincita è a 20.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T; if (!W.scatta) W.scatta = async function () {};
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vm(C) { return W.vmDi(C) || {}; }
  function cr(C) { return (vm(C).giocatori || []).map(function (g) { return g.crediti; }).join(); }
  COPIONE.aggiungi("ve1", { nome: "💰 L'Asta, stesso telefono: 20 crediti e niente più scelta", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "temi", tema: "zombie", crediti: 15, round: "normali", maledetta: false }; } });
    var g = P.SG.giochi ? P.SG.giochi.filter(function (y) { return y.id === "asta"; })[0] : null, ri = g && g.riassunto ? [g.riassunto({ crediti: 15, tema: "zombie" }), g.riassunto({ tema: "zombie" })] : [];
    ri.forEach(function (r) { if (!/ · 20 crediti/.test(r)) no("riassunto «" + r + "»"); });
    var tess = await W.aspetta(function () { return A.tessera(P, "L'Asta"); }, 8000); tess.click(); await W.dorme(500);
    if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
    if (!await W.aspetta(function () { return q(P, ".as-rigatema"); }, 6000)) no("le regole non si aprono"); await W.dorme(500);
    if (/crediti a testa|15 crediti|partita tirata/i.test(T(P))) no("c'è ancora la scelta: " + T(P).slice(0, 300)); await W.scatta("Paky", "ve1-regole");
    while (qa(P, ".sala-riga input").length < 2) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(300); }
    qa(P, ".sala-riga input").forEach(function (c, i) { if (!c.value) { c.value = ["Paky", "Giulia"][i]; c.dispatchEvent(new P.Event("input", { bubbles: true })); } }); await W.dorme(300);
    for (var k = 0; k < 14 && !q(P, ".as-inizio"); k++) { var b = qa(P, ".piede button").filter(function (y) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(y.textContent) && !y.disabled; })[0]; if (b) b.click(); await W.dorme(400); }
    W.clicca(P, /Vedi le carte/); await W.dorme(500); q(P, ".as-carta:not([disabled])").click(); await W.dorme(900);
    var n = qa(P, ".sa-pers small").map(function (s) { return s.textContent; }); if (!n.length || !n.every(function (s) { return /^20 .*max 17/.test(s); })) no("crediti all'asta: " + n.join(" | ")); await W.scatta("Paky", "ve1-asta");
    return n.join(" | ") + (ri.length ? " · " + ri[0] : " · (riassunto non letto)");
  } });
  COPIONE.aggiungi("ve2", { nome: "💰 L'Asta online: 15 salvato = 20; la partita a 15 finisce; la Rivincita a 20", fai: async function () {
    var IMP = { formato: "temi", tema: "zombie", crediti: 15, round: "normali", maledetta: false }, pr = function (w) { w.__imp = IMP; w.__ricordaSpia = true; };
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: pr }), C = await W.apriStanza(P, "L'Asta"); await W.apriTel("Giulia", { hash: "gioco=asta&stanza=" + C, x: 400 });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 2; }, 12000)) no("Giulia non entra"); if (cr(C) !== "20,20" || vm(C).budget !== 20) no("in saletta: " + cr(C) + " / " + vm(C).budget);
    W.clicca(P, /Comincia/); if (!await W.aspetta(function () { return vm(C).fase === "round" || vm(C).fase === "scelta"; }, 9000)) no("non comincia"); await W.dorme(600);
    if (W.__ricordo.crediti !== 20) no("il ricordo dice " + W.__ricordo.crediti);
    function quindici(w) { var o = JSON.parse(w.localStorage.getItem("sg-ripresa") || "null"); if (!o || !o.stato || !o.stato.giocatori) no("niente ripresa sul telefono"); o.stato.crediti = 15; o.stato.giocatori.forEach(function (g) { g.crediti = 15; }); w.localStorage.setItem("sg-ripresa", JSON.stringify(o)); }   // (com era una partita cominciata prima dell aggiornamento)
    P = await W.ricarica("Paky", { pa: true, prima: function (w) { pr(w); quindici(w); } }); if (!await W.aspetta(function () { return P.__t && cr(C) === "15,15" && vm(C).budget === 15; }, 9000)) no("ripresa: " + cr(C) + " / " + vm(C).budget);
    var fino = Date.now() + 240000, id = function (n) { return vm(C).giocatori.filter(function (g) { return g.nome === n; })[0].id; }, tk = 0, max = 0;
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C); if (v.budget !== 15) no("a metà il budget diventa " + v.budget); v.giocatori.forEach(function (g) { if (g.crediti > max) max = g.crediti; if (g.crediti < 0) no("crediti sotto zero"); });
      if (v.fase === "scelta") { if (v.sceglieId === id("Paky")) { var c = q(P, ".as-carta:not([disabled])"); if (c) c.click(); } else W.reteDi("Giulia").invia({ t: "scegli", idx: 0, n: v.nScelta, nome: v.tavolo[0].nome }); }
      else if (v.fase === "asta" && v.asta) {
        if (v.asta.leaderId === id("Paky")) { if (v.asta.offerta < 2) W.reteDi("Giulia").invia({ t: "rilancia", n: v.asta.n, prezzo: v.asta.offerta + 1, vista: v.asta.offerta, vl: String(v.asta.leaderId), tk: ++tk }); else W.reteDi("Giulia").invia({ t: "passa", n: v.asta.n }); }
        else { var bp = qa(P, ".sa-piede .btn").filter(function (y) { return y.textContent === "Passo"; })[0]; if (bp) bp.click(); }
      } else if (v.fase === "racconto") { var av = qa(P, ".zb-nav")[1]; if (av) av.click(); } else W.clicca(P, /Vedi le carte|Avanti/);
      await W.dorme(300);
    }
    if (vm(C).fase !== "fine") no("la partita a 15 non finisce (fase " + vm(C).fase + ")"); var fin = cr(C); await W.dorme(800);
    P.__t.onRivincita(); if (!await W.aspetta(function () { return vm(C).fase === "lobby"; }, 5000)) no("la Rivincita non torna in saletta"); if (cr(C) !== "20,20" || vm(C).budget !== 20) no("Rivincita: " + cr(C) + " / " + vm(C).budget);
    var e = W.erroriTel ? W.erroriTel() : []; if (e.length) no("errori: " + e.slice(0, 2).join(" / "));
    return "15 salvato → 20,20; partita ripresa a 15 finita con " + fin + "; Rivincita 20,20";
  } });
})();
