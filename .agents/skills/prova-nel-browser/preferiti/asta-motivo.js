// 💬 IL MOTIVO DELL'ASTA IN GRANDE (25 dic 2026): perché si compra, come si vince e a che cosa serve ogni round. Dopo preferiti/asta.js.
// mo2 / mo8: online in 2 e in 8, telefoni di tutte le misure: l'inizio di ogni round dice il motivo e a che cosa serve; con le scritte di TUTTI i temi non
//   scorre e non si taglia niente. mo1: stesso telefono, il motivo nel ⚙️ sotto i temi (cambia col tema) e all'inizio della partita.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al) { var f = document.getElementById("tel-" + nome); if (!f) return; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; };
  var NOMI8 = ["Paky", "Massimiliano", "Giulia", "MariaVittoria", "Luca", "Alessandrina", "Sery", "Francescopaolo"], MIS = [[360, 640], [412, 915], [390, 844], [360, 740], [375, 667], [430, 932], [393, 852], [320, 568]];
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  async function motivi() {
    var x = await (await fetch("/js/games/asta.js?" + Date.now())).text(), a = x.indexOf("var MOTIVI = {"), M = (0, eval)("(" + x.slice(a + 13, x.indexOf("\n  };", a) + 4) + ")");
    var T1 = {}, v = await A.finestraTemi(); v.forEach(function (t) { if (M[t.id]) T1[t.id] = { nome: t.nome, icona: t.icona, round: t.round, m: M[t.id] }; });
    return T1;
  }
  A.finestraTemi = async function () {   // (i temi con le loro carte, letti dai file)
    var w = {}, l = ["zombie", "rapina", "scuderia", "naufraghi", "superpoteri", "pirati", "gladiatori", "marte", "dinosauri", "farwest", "villa", "drago", "casastregata"];
    for (var i = 0; i < l.length; i++) new Function("window", await (await fetch("/data/asta-" + (l[i] === "zombie" ? "carte" : l[i]) + ".js")).text())(w);
    return w.SG_ASTA_TEMI;
  };
  function guai(w) {
    var L = w.innerWidth, H = w.innerHeight, g = [], c = q(w, ".schermata > .contenuto") || q(w, ".contenuto");
    if (c && c.scrollHeight > c.clientHeight + 2) g.push("il centro scorre (" + c.scrollHeight + " su " + c.clientHeight + ")");
    if (w.document.scrollingElement.scrollHeight > H + 3) g.push("la pagina scorre");
    qa(w, ".as-inizio *, .as-steps *").forEach(function (e) { var r = e.getBoundingClientRect(); if (r.width && (r.left < 0 || r.right > L + 1)) g.push("fuori di lato " + e.className); if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth && w.getComputedStyle(e).display !== "inline") g.push("tagliata «" + e.textContent.slice(0, 30) + "»"); });
    var p = q(w, ".as-inizio"), t = q(w, ".tasto-indietro, .indietro"); if (p && t) { var a = p.children[0].getBoundingClientRect(), b = t.getBoundingClientRect(); if (a.top < b.bottom - 1 && a.left < b.right) g.push("il motivo sotto il tasto ‹"); }
    return g;
  }
  async function online(N) {
    var M = await motivi(), NOMI = NOMI8.slice(0, N), x = [];
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "temi", tema: "farwest", crediti: 15, round: "normali", maledetta: false }; w.__astaTemiInProva = ["farwest"]; } });
    var C = await W.apriStanza(P, "L'Asta");
    for (var i = 1; i < N; i++) await W.apriTel(NOMI[i], { hash: "gioco=asta&stanza=" + C, x: 185 * i });
    var off = 0; NOMI.forEach(function (n, k) { var m = MIS[(k + (N === 2 ? 0 : 0)) % 8]; W.misuraTel(n, m[0], m[1], off); off += m[0] + 12; });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === N; }, 20000)) no("non sono entrati in " + N);
    W.clicca(P, /Comincia/);
    for (var r = 0; r < 4; r++) {
      if (!await W.aspetta(function () { return vm(C).fase === "round" && vm(C).roundIdx === r; }, 200000)) no("non arriva il round " + (r + 1));
      var R0 = M.farwest; await W.dorme(500);
      for (var n of NOMI) { var w = W.finestra(n), tx = T(w); if (tx.indexOf(R0.m.perche) < 0 || tx.indexOf(R0.m.vince) < 0 || tx.indexOf(R0.m.serve[r]) < 0 || tx.indexOf(R0.round[r].nome) < 0) x.push(n + ", round " + (r + 1) + ": manca il motivo («" + tx.slice(0, 120) + "»)"); guai(w).forEach(function (s) { x.push(n + " @" + w.innerWidth + "x" + w.innerHeight + " round " + (r + 1) + ": " + s); }); }
      for (n of NOMI) await W.scatta(n, "mo" + N + "-r" + (r + 1) + "-" + n);
      if (r < 2 && vm(C).fase === "round") Object.keys(M).forEach(function (id) { M[id].round.forEach(function (rr, k) { if ((k === 0) !== (r === 0)) return; NOMI.forEach(function (n) {   // le scritte di tutti i temi, al posto di quelle a schermo
        var w = W.finestra(n), b = q(w, ".as-inizio"); if (!b) return; var tm = M[id], s = function (c, t) { var e = b.querySelector(c); if (e) e.textContent = t; };
        s(".mt", tm.icona + " " + tm.nome); s(".mp", tm.m.perche); s(".mv", "🏆 " + tm.m.vince); s(".t", rr.nome); s(".sv", tm.m.serve[k]);
        guai(w).forEach(function (g) { x.push(id + " round " + (k + 1) + " @" + w.innerWidth + "x" + w.innerHeight + ": " + g); });
      }); }); });
      var fino = Date.now() + 240000;
      while (Date.now() < fino && vm(C).fase === "round") { W.clicca(P, /Vedi le carte/); await W.dorme(200); }
      if (r === 3) break;
      while (Date.now() < fino && !(vm(C).fase === "round")) {   // sceglie uno, gli altri passano
        for (n of NOMI) { var wn = W.finestra(n), v = vm(C); if (v.fase === "scelta") { var c = q(wn, ".as-griglia .as-carta:not(.via):not(:disabled)"); if (c && /Scegli tu/.test(T(wn))) c.click(); } else if (v.fase === "asta") { W.clicca(wn, /^\s*(✋\s*)?Pass[ao]/); } else if (v.fase === "esito") W.clicca(wn, /Avanti/); }
        await W.dorme(150);
      }
    }
    if (x.length) no(x.length + " cose: " + x.slice(0, 8).join(" | "));
    return "in " + N + ": 4 round col motivo e a che cosa serve su tutti i telefoni; " + Object.keys(M).length + " temi per 4 round misurati, niente scorre né si taglia";
  }
  COPIONE.aggiungi("mo1", { nome: "💬 Il motivo nel ⚙️ e all'inizio, stesso telefono", fai: async function () {
    var M = await motivi(), P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "temi", tema: "scuderia", crediti: 15, round: "normali", maledetta: false }; } }), h = (W.__pfOpz || {}).alto || 640; W.misuraTel("Paky", 360, h, 0);
    var tess = await W.aspetta(function () { return A.tessera(P, "L'Asta"); }, 8000); if (!tess) no("non trovo la tessera"); tess.click(); await W.dorme(500);
    if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
    var m = await W.aspetta(function () { return q(P, ".as-rigatema .mp"); }, 6000); if (!m) no("sotto i temi non c'è il motivo («" + T(P).slice(0, 200) + "»)");
    await W.dorme(500); await W.scatta("Paky", "mo1-a"); m.scrollIntoView({ block: "center" }); await W.dorme(400); await W.scatta("Paky", "mo1-b");
    var visti = 0, x = []; qa(P, ".cat-chip").forEach(function (c) { var id = Object.keys(M).filter(function (k) { return c.textContent.indexOf(M[k].nome) >= 0; })[0]; if (!id) return; c.click(); visti++; var t = q(P, ".as-rigatema").textContent; if (t.indexOf(M[id].m.perche) < 0 || t.indexOf(M[id].m.vince) < 0) x.push(id + ": «" + t + "»"); });
    if (visti < 4 || x.length) no("temi col motivo giusto " + visti + ", sbagliati: " + x.join(" | "));
    var sc = qa(P, ".cat-chip").filter(function (c) { return /Scuderia/.test(c.textContent); })[0]; sc.click(); await W.dorme(400); await W.scatta("Paky", "mo1-c");
    W.clicca(P, /Aggiungi giocatore/); await W.dorme(400); qa(P, ".sala-riga input").forEach(function (c, i) { if (!c.value) { c.value = ["Paky", "Giulia"][i] || "Luca"; c.dispatchEvent(new P.Event("input", { bubbles: true })); } }); await W.dorme(300);
    for (var k = 0; k < 14 && !q(P, ".as-inizio"); k++) { var b = qa(P, ".schermata .piede button, .piede button").filter(function (y) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(y.textContent) && !y.disabled; })[0]; if (b) b.click(); await W.dorme(400); }
    var t2 = T(P); if (t2.indexOf(M.scuderia.m.perche) < 0 || t2.indexOf(M.scuderia.m.serve[0]) < 0) no("all'inizio manca il motivo («" + t2.slice(0, 200) + "»)");
    var g = guai(P); if (g.length) no(g.join(" | ")); await W.dorme(400); await W.scatta("Paky", "mo1-d");
    W.clicca(P, /Vedi le carte/); await W.dorme(500); await W.scatta("Paky", "mo1-e"); var c1 = q(P, ".as-carta:not([disabled])"); if (c1) c1.click(); await W.dorme(900); var inf = q(P, ".sa-info"); if (!inf || inf.textContent.indexOf("Il Pilota") < 0) no("durante l'asta non si legge che cosa si compra"); await W.scatta("Paky", "mo1-f");
    return visti + " temi col loro motivo sotto la scelta; all'inizio della partita il motivo e a che cosa serve il primo round";
  } });
  COPIONE.aggiungi("mo2", { nome: "💬 Il motivo in grande, online in 2", fai: function () { return online(2); } });
  COPIONE.aggiungi("mo8", { nome: "💬 Il motivo in grande, online in 8", fai: function () { return online(8); } });
})();
