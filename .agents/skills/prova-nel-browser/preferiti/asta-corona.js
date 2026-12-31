// 🏅 PROVE DEL SEGNO DEL RECORD NELLA SALETTA DELLA MINI ASTA (13 dic 2026; decisioni in docs/giochi/astafanta-classifica.md). Profili e
// amici FINTI (i record arrivano da window.__statFinte, mai account veri).
// Uso: prova.js --porta 8991 --carica preferiti/asta-corona.js --prova cr1,cr2
// cr1 Online, Paky tiene la partita: Paky 30, Giulia 41,5, Luca 35 → il segno a Giulia (uno solo, uguale su tutti i telefoni, la riga
//     «🏅 Giulia ha il record: 41,5», a Giulia «Hai tu il record»). Luca fa 41,5 con una rosa che costa meno ed entra Bea con un record
//     finto da 200 → il segno passa a Luca (spareggio della classifica), Bea ignorata. Luca esce → torna a Giulia, senza rifare le figure
//     (niente lampeggio). Paky (chi tiene la partita) ricarica la pagina → riparte la saletta senza i record in mano: gli altri li rimandano e il segno torna a Giulia.
// cr2 Nessuno ha un record: niente segno, niente riga. Sullo stesso telefono niente. La saletta online del Tris (un altro gioco) senza
//     nessun segno e nessuna riga.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vm(C) { return W.vmDi(C) || {}; }
  var REC = {};   // nome → il record di sempre (null = nessuno)
  W.__statFinte = function (nome, g) { return g === "astafanta" && REC[nome] ? { recS: JSON.stringify(REC[nome]) } : {}; };
  function kitDi(P, quale, fvs) {   // 5 calciatori veri (P, D, C, C, A) della fascia «quale», coi fantavoti fvs
    var L = P.SG_FANTA_CALCIATORI, ruoli = ["P", "D", "C", "C", "A"], usati = {};
    return ruoli.map(function (r, i) {
      var l = (L[r] || {})[quale] || [], s = l.filter(function (y) { return !usati[y]; })[0]; usati[s] = 1;
      var m = /^(.*) \((.*)\)$/.exec(s); return [m[1], m[2], r, fvs[i], ""].join("|");
    });
  }
  function rec(P, quale, fvs, t) {
    var r = { p: fvs.reduce(function (a, b) { return a + b; }, 0), q: 0, n: 4, t: t || Date.now() - 864e5, w: 0, k: kitDi(P, quale, fvs) };
    r.k.forEach(function (s) { var a = s.split("|"), v = +((P.SG_FANTA_QUOTAZIONI || {}).valori || {})[a[0] + " (" + a[1] + ")"]; r.q += v > 0 ? v : 1; });
    return r;
  }
  // chi ha il segno su questo telefono (le figure della saletta), la riga sotto
  function segnati(w) { return qa(w, ".sl-av").filter(function (n) { var s = n.querySelector(".sl-segno.on"); return s && n._f; }).map(function (n) { return n._f.p.nome; }); }
  // (31 dic 2026: coi gettoni piccoli il record sta sulla riga di «Chi gioca», .sf-rec, con la frase intera in aria-label)
  function riga(w) { var f = q(w, ".sf-rec"); if (f && !f.hidden && f.getClientRects().length) return "🏅 " + f.getAttribute("aria-label"); var r = q(w, ".alb-corona"); return r && r.isConnected && r.getClientRects().length ? r.textContent : ""; }
  async function tutti(tel, nomeSegno, testo) {
    return W.aspetta(function () {
      return tel.every(function (x) {
        var s = segnati(x.w); if (nomeSegno ? s.join() !== nomeSegno : s.length) return false;
        var r = riga(x.w); return testo ? r === (x.n === nomeSegno ? "🏅 Hai tu il record: " + testo.split(": ")[1] : testo) : !r;
      });
    }, 12000);
  }
  function stato(tel) { return tel.map(function (x) { return x.n + ": segno " + (segnati(x.w).join(",") || "—") + ", riga «" + riga(x.w) + "»"; }).join(" · "); }

  COPIONE.aggiungi("cr1", { nome: "Mini Asta: il segno del record nella saletta (al più alto, spareggio, finto ignorato, chi esce, chi tiene la partita cambia)", fai: async function () {
    var x = [];
    REC = {};
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta" }; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    REC.Paky = rec(P, "B", [5, 6, 6, 6, 7]); REC.Giulia = rec(P, "A", [7.5, 8, 8, 9, 9]); REC.Luca = rec(P, "B", [6, 7, 7, 7, 8]);
    var G = await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 185 }), L = await W.apriTel("Luca", { hash: "gioco=astafanta&stanza=" + C, x: 370 });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3; }, 12000)) no("non sono entrati in 3");
    var tel = [{ n: "Paky", w: P }, { n: "Giulia", w: G }, { n: "Luca", w: L }];
    if (!await tutti(tel, "Giulia", "🏅 Giulia ha il record: 41,5")) no("in 3: " + stato(tel) + " · foto " + JSON.stringify(vm(C).corona));
    x.push("in 3 il segno a Giulia 41,5 su tutti e 3");
    var figG = qa(P, ".sl-av").filter(function (n) { return n._f && n._f.p.nome === "Giulia"; })[0], figL = qa(P, ".sl-av").filter(function (n) { return n._f && n._f.p.nome === "Luca"; })[0];
    var disG = figG.querySelector(".sl-fig").firstChild, disL = figL.querySelector(".sl-fig").firstChild;
    // Luca 41,5 con una rosa che costa meno; Bea entra con un record finto da 200
    REC.Luca = rec(P, "C", [7.5, 8, 8, 9, 9]); if (!(REC.Luca.q < REC.Giulia.q)) no("preparazione: la rosa di Luca doveva costare meno (" + REC.Luca.q + " / " + REC.Giulia.q + ")");
    REC.Bea = rec(P, "A", [40, 40, 40, 40, 40]);
    var B = await W.apriTel("Bea", { hash: "gioco=astafanta&stanza=" + C, x: 555 }); tel.push({ n: "Bea", w: B });
    if (!await tutti(tel, "Luca", "🏅 Luca ha il record: 41,5")) no("pari punti, Luca con la rosa meno cara e Bea finta da 200: " + stato(tel) + " · foto " + JSON.stringify(vm(C).corona));
    x.push("pari 41,5: a Luca (rosa da " + REC.Luca.q + " contro " + REC.Giulia.q + "), Bea finta da 200 ignorata");
    if (figG.querySelector(".sl-fig").firstChild !== disG || figL.querySelector(".sl-fig").firstChild !== disL) no("il segno ha rifatto le figure (lampeggio)");
    // Luca esce
    (BR.perNome.Luca || []).forEach(function (c) { if (c.connected) c.sparisci(); c.morto = true; }); tel = tel.filter(function (y) { return y.n !== "Luca"; });
    var fL = W.document.getElementById("tel-Luca"); if (fL) fL.remove();
    var t0 = Date.now();
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3; }, 60000)) no("Luca uscito: chi tiene la partita non se ne accorge (" + (vm(C).giocatori || []).length + ")");
    x.push("(Luca tolto dopo " + Math.round((Date.now() - t0) / 1000) + " s)");
    if (!await tutti(tel, "Giulia", "🏅 Giulia ha il record: 41,5")) no("Luca uscito: " + stato(tel));
    if (figG.querySelector(".sl-fig").firstChild !== disG) no("il segno tornato a Giulia ha rifatto la sua figura");
    x.push("Luca esce: torna a Giulia, figure intatte");
    // Paky ricarica la pagina: la stanza riparte dalla saletta con una partita nuova (niente record in mano): gli altri lo rimandano da soli
    var P2 = await W.ricarica("Paky"); tel = tel.map(function (y) { return y.n === "Paky" ? { n: "Paky", w: P2 } : y; });
    var t1 = Date.now();
    if (!await tutti(tel, "Giulia", "🏅 Giulia ha il record: 41,5")) no("Paky ricarica: " + stato(tel) + " · foto " + JSON.stringify(vm(C).corona));
    x.push("Paky ricarica: dopo " + Math.round((Date.now() - t1) / 1000) + " s il segno è di nuovo a Giulia su tutti");
    var err = W.erroriTel ? W.erroriTel() : []; if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    return x.join(" · ");
  } });

  // crF (solo per le foto, niente controlli): Paky tiene la saletta con Giulia e Luca; W.__crSenza = true: nessuno ha un record
  COPIONE.aggiungi("crF", { nome: "Mini Asta: la saletta col segno del record, per le foto", fai: async function () {
    REC = {};
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta" }; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    if (!W.__crSenza) { REC.Paky = rec(P, "B", [5, 6, 6, 6, 7]); REC.Giulia = rec(P, "A", [7.5, 8, 8, 9, 9]); REC.Luca = rec(P, "B", [6, 7, 7, 7, 8]); }
    await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 2000 }); await W.apriTel("Luca", { hash: "gioco=astafanta&stanza=" + C, x: 2200 });
    await W.aspetta(function () { return (vm(C).giocatori || []).length === 3 && (W.__crSenza || vm(C).corona); }, 15000);
    await W.dorme(2500); W.__crPronto = true; return "pronta";
  } });

  COPIONE.aggiungi("cr2", { nome: "Mini Asta: senza record niente segno né riga; sullo stesso telefono niente; la saletta del Tris uguale", fai: async function () {
    var x = [];
    REC = {};
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta" }; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    var G = await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 185 });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 2; }, 12000)) no("non sono entrati in 2");
    await W.dorme(2500);
    var tel = [{ n: "Paky", w: P }, { n: "Giulia", w: G }];
    if (tel.some(function (y) { return segnati(y.w).length || riga(y.w) || q(y.w, ".alb-corona"); }) || vm(C).corona) no("senza record: " + stato(tel));
    var ex = q(P, ".sl-extra"); if (ex && ex.getClientRects().length && ex.offsetHeight > 0 && !(ex.innerText || "").trim()) no("senza record c'è uno spazio vuoto sotto la saletta (" + ex.offsetHeight + " px)");
    x.push("nessun record: niente segno, niente riga, nessuno spazio");
    // la saletta di un altro gioco: il Tris online, Paky con un record (il segno è solo della Mini Asta)
    REC.Paky = rec(P, "A", [8, 8, 8, 8, 8]);
    var P2 = await W.apriTel("Anna", { x: 400, pa: true }), C2 = await W.apriStanza(P2, "Tris");
    var G2 = await W.apriTel("Marco", { hash: "gioco=tris&stanza=" + C2, x: 585 });
    if (!await W.aspetta(function () { return qa(P2, ".sl-av").filter(function (n) { return n._f; }).length >= 2; }, 12000)) no("nel Tris non sono entrati in 2");
    await W.dorme(1000);
    if (qa(P2, ".sl-segno").length || qa(G2, ".sl-segno").length || q(P2, ".alb-corona")) no("nella saletta del Tris c'è il segno o la riga");
    x.push("Tris: nessun segno, nessuna riga (nemmeno l'elemento)");
    // sullo stesso telefono: la schermata dei giocatori della Mini Asta senza segno né riga
    var S = await W.apriTel("Sara", { x: 800, pa: true, prima: function (w) { w.__imp = { formato: "fanta" }; } });
    REC.Sara = rec(P, "A", [9, 9, 9, 9, 9]);
    var tess = await W.aspetta(function () { return A.tessera(S, "Mini Asta Fantacalcio"); }, 6000); if (!tess) no("non trovo la tessera");
    tess.click(); await W.dorme(500);
    if (!W.clicca(S, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
    await W.dorme(1500);
    if (qa(S, ".sl-segno.on").length || q(S, ".alb-corona")) no("sullo stesso telefono c'è il segno o la riga");
    x.push("stesso telefono: niente");
    var err = W.erroriTel ? W.erroriTel() : []; if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    return x.join(" · ");
  } });
})();
