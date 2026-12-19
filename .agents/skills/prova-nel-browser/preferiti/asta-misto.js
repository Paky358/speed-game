// 🔀 ZONA CESARINI: I QUADRETTI SI MISCHIANO (19 dic 2026, il proprietario: «basta semplicemente vedere l'ordine dei giocatori e si capisce chi è
// primo. Io direi che dalla zona Cesarini si mischiano tutte le posizioni e alla fine si scopre chi ha vinto»).
// Uso (dopo copione-prova.js): await COPIONE.carica("preferiti/asta.js"); await COPIONE.carica("preferiti/asta-misto.js"); await COPIONE.prova("mi1")
// mi1 Online in 4 (Paky tiene la partita): asta veloce, giornata col ⏩. Dal 75' (punti coperti) i quadretti hanno lo STESSO ordine su tutti i
//     telefoni e quell'ordine resta fermo fino alle pagelle finali; alla fine (podio) i quadretti tornano nell'ordine vero della classifica.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function visibile(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && visibile(b); })[0] || null; }
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function manda(nome, m) { if (nome === "Paky") return false; W.reteDi(nome).invia(m); return true; }
  function pagelle(w) { var p = q(w, ".st-pag.on"); return p && !p.classList.contains("live") ? p : null; }
  // l'ordine dei quadretti come si vede (dall'alto a sinistra), coi nomi
  function ordine(w) {
    return qa(w, ".st-gio-riga:not(.st-gio-altri)").filter(function (n) { return !n.classList.contains("fuori"); }).map(function (n) {
      var r = n.getBoundingClientRect(), t = n.querySelector(".st-gio-nome"); return { y: Math.round(r.top / 4), x: r.left, n: t ? t.textContent : "?" }; })
      .sort(function (a, b) { return (a.y - b.y) || (a.x - b.x); }).map(function (o) { return o.n; }).join(",");
  }
  async function telefoniOnline(imp, nomi) {
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = imp; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    for (var i = 1; i < nomi.length; i++) await W.apriTel(nomi[i], { hash: "gioco=astafanta&stanza=" + C, x: 185 * i });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === nomi.length; }, 12000)) no("non sono entrati in " + nomi.length);
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    return { P: P, C: C };
  }
  COPIONE.aggiungi("mi1", { nome: "🔀 Zona Cesarini online in 4: i quadretti si mischiano, uguali su tutti i telefoni e fermi fino alle pagelle; poi l'ordine vero", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca", "Bea"], o = await telefoniOnline({ formato: "fanta" }, NOMI), P = o.P, C = o.C, fino = Date.now() + 360000, visti = {};
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C), a = v.asta;
      if (v.fase !== "asta" || !a || visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]) { await W.dorme(250); continue; }
      visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId] = 1;
      var elegg = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
      if (!a.leaderId) { var pr = v.giocatori.filter(function (g) { return elegg.indexOf(g.nome) >= 0 && g.max >= a.offerta; })[0]; if (pr) { if (pr.nome === "Paky") { var bt = bott(P, ".st-piede .btn", /Lo prendo a/); if (bt) bt.click(); } else manda(pr.nome, { t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta }); } }
      else elegg.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(P, ".st-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: a.nCarta }); });
      await W.dorme(300);
    }
    if (vm(C).fase !== "fine") no("la Mini Asta online non finisce");
    var tutti = NOMI.map(function (n) { return n === "Paky" ? P : W.finestra(n); }), tempi = {};
    P.SG_PROVA_PIANO = function (cosa, g) { if (/^(giornata|intervallo|ripresa|zona|recupero|fischio|finale)$/.test(cosa) && tempi[cosa] == null) tempi[cosa] = g; };   // ⏱️ quanto dura la giornata a velocità normale (l'orologio della partita, senza il ⏩)
    for (var i = 0; i < tutti.length; i++) { var w = tutti[i]; if (!await W.aspetta(function () { return q(w, ".st-rivela"); }, 15000)) no("niente classifica delle rose"); W.clicca(w, /Salta/); }
    if (!await W.aspetta(function () { return tutti.every(function (w) { return q(w, ".st-bar-vel"); }); }, 8000)) no("la giornata non parte su tutti i telefoni");
    tutti.forEach(function (w) { var b = q(w, ".st-bar-vel"); if (b && !b.classList.contains("on")) b.click(); });
    // l'intervallo: Paky va avanti
    if (!await W.aspetta(function () { return pagelle(P); }, 120000)) no("le pagelle del primo tempo non arrivano");
    var avP = bott(P, ".st-pag-av", /Avanti/); if (avP) avP.click();
    // prima del 75': l'ordine dei punti
    var prima = "", d0 = Date.now() + 120000;
    while (Date.now() < d0 && !q(P, ".st-rivela.ptc")) { if (!pagelle(P)) prima = ordine(P); await W.dorme(150); }
    if (!q(P, ".st-rivela.ptc")) no("la Zona Cesarini coi punti coperti non arriva");
    await W.dorme(900);   // (i quadretti scivolano al loro posto nuovo)
    var misto = ordine(P), giri = 0, cambi = [];
    tutti.forEach(function (w, k) { var m = ordine(w); if (m !== misto) no("dal 75' " + NOMI[k] + " vede un altro ordine: " + m + " (Paky: " + misto + ")"); });
    while (!(pagelle(P) && pagelle(P).classList.contains("fin")) && Date.now() < fino) {
      if (q(P, ".st-rivela.ptc")) { giri++; tutti.forEach(function (w, k) { if (pagelle(w)) return; var m = ordine(w); if (m !== misto && cambi.length < 3) cambi.push(NOMI[k] + ": " + m); }); }
      await W.dorme(400);
    }
    if (cambi.length) no("l'ordine mischiato si è mosso prima delle pagelle (" + misto + " → " + cambi.join(" / ") + ")");
    if (!(pagelle(P) && pagelle(P).classList.contains("fin"))) no("le pagelle finali non arrivano");
    // fino al podio (Paky va avanti), poi l'ordine vero
    var d1 = Date.now() + 120000;
    while (Date.now() < d1 && !visibile(q(P, ".st-podio"))) { var av = bott(P, ".st-pag.on .st-pag-av", /Avanti/); if (av) av.click(); await W.dorme(600); }
    await W.dorme(1500);
    var vero = vm(C).giornata || null, fine = ordine(P);
    var e = W.erroriTel ? W.erroriTel() : []; if (e.length) no("errori: " + e.slice(0, 3).join(" / "));
    var dur = function (a, b) { return tempi[a] != null && tempi[b] != null ? Math.round((tempi[b] - tempi[a]) / 1000) + " s" : "?"; };
    return "⏱️ a velocità normale: primo tempo " + dur("giornata", "intervallo") + ", secondo tempo " + dur("ripresa", "fischio") + ", fischio→finale " + dur("fischio", "finale") + "; prima del 75' " + prima + " → dal 75' " + misto + " (" + (prima === misto ? "uguale per caso" : "mischiato") + "), uguale sui 4 telefoni e fermo per " + giri + " controlli fino alle pagelle; alla fine " + fine;
  } });
})();
