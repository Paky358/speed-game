// 🔥 LA SCIA DEI RILANCI de L'Asta coi temi (26 dic 2026). Dopo preferiti/asta.js.
// ra2 / ra4 / ra8: online, telefoni di tutte le misure: dopo ogni rilancio (anche da soli) la scia è la stessa su tutti, l'ultima è il prezzo; il riquadro
//   non si sposta, la schermata non si rifà, niente esce né si scorre, il calore sale. ra1: stesso telefono in 3. rav: due tocchi miei velocissimi.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) { var f = document.getElementById("tel-" + nome); if (!f) return; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); };
  var NOMI8 = ["Paky", "Massimiliano", "Giulia", "MariaVittoria", "Luca", "Alessandrina", "Sery", "Francescopaolo"], MIS = [[360, 640], [412, 860], [390, 844], [360, 740], [375, 667], [430, 932], [393, 852], [320, 568]];
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vm(C) { return W.vmDi(C) || {}; }
  function scia(w) {   // «Giulia 3 · Luca 4», da sinistra a destra
    var chi = {}; qa(w, ".sa-pers").forEach(function (p) { chi[q2(p, ".ab-av").src] = q2(p, "b").textContent; });
    return qa(w, ".ab-scia>div").map(function (d) { return { x: +(d.style.transform.match(/[\d.]+/) || [0])[0], t: chi[q2(d, "img").src] + " " + d.textContent, ora: d.className === "ora", r: d.getBoundingClientRect() }; }).sort(function (a, b) { return a.x - b.x; });
  }
  function q2(n, s) { return n.querySelector(s); }
  function testo(w) { return scia(w).map(function (x) { return x.t; }).join(" · "); }
  function guai(w, n, x) {
    var p = q(w, ".ab-pannello").getBoundingClientRect(), s4 = !!q(w, ".sa-sala.s5"), s = s4 ? [] : scia(w), c = q(w, ".ab-centro"), H = w.innerHeight, r = q(w, ".sa-sala");
    s.forEach(function (y) { if (y.r.left < p.left || y.r.right > p.right || y.r.bottom > p.bottom + 1 || y.r.top < q(w, ".sa-prezzo b").getBoundingClientRect().bottom - 8) x.push(n + ": «" + y.t + "» fuori dal riquadro o sul prezzo"); });
    if (s4 && H > 600) x.push(n + " " + w.innerWidth + "x" + H + ": scia nascosta"); if (!s4 && (!s.length || !s[s.length - 1].ora || s.filter(function (y) { return y.ora; }).length !== 1)) x.push(n + ": l'ultima non è accesa");
    if (c.scrollHeight > c.clientHeight + 1 || r.scrollHeight > H + 1) x.push(n + " " + w.innerWidth + "x" + H + ": non ci sta (" + c.scrollHeight + " su " + c.clientHeight + ", " + r.className + ")");
    qa(w, ".sa-piede .btn").forEach(function (b) { if (b.getBoundingClientRect().bottom > H + 1) x.push(n + ": un tasto esce dallo schermo"); });
  }
  async function apri(N, opz) {
    var NOMI = NOMI8.slice(0, N), off = 0;
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "temi", tema: "zombie", crediti: 15, round: "normali", maledetta: false }; } });
    var C = await W.apriStanza(P, "L'Asta"); for (var i = 1; i < N; i++) await W.apriTel(NOMI[i], { hash: "gioco=asta&stanza=" + C, x: 185 * i });
    NOMI.forEach(function (n, k) { W.misuraTel(n, MIS[k][0], MIS[k][1], off); off += MIS[k][0] + 12; });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === N; }, 20000)) no("non sono entrati in " + N);
    W.clicca(P, /Comincia/); var fino = Date.now() + 90000;
    while (Date.now() < fino && vm(C).fase !== "asta") { W.clicca(P, /Vedi le carte/); if (vm(C).fase === "scelta") { var c = q(P, ".as-carta:not([disabled])"); if (c && /Scegli tu/.test(T(P))) c.click(); else { var g = vm(C).giocatori.filter(function (x) { return x.id === vm(C).sceglieId; })[0]; if (g && g.nome !== "Paky") W.reteDi(g.nome).invia({ t: "scegli", idx: 0, n: vm(C).nScelta, nome: vm(C).tavolo[0].nome }); } } await W.dorme(250); }
    if (vm(C).fase !== "asta") no("l'asta non comincia"); await W.dorme(900);
    return { P: P, C: C, NOMI: NOMI };
  }
  async function online(N) {
    var K = await apri(N), C = K.C, x = [], NOMI = K.NOMI, W0 = NOMI.map(W.finestra), rad = W0.map(function (w) { return q(w, ".sa-sala"); }), top = W0.map(function (w) { return q(w, ".ab-pannello").getBoundingClientRect(); });
    var primo = vm(C).giocatori.filter(function (g) { return g.id === vm(C).asta.leaderId; })[0].nome, att = [primo + " 1"], caldi = [];
    NOMI.forEach(function (n, k) { if (testo(W0[k]) !== att[0]) x.push(n + " all'inizio: «" + testo(W0[k]) + "» invece di «" + att[0] + "»"); guai(W0[k], n, x); });
    await W.scatta("Massimiliano", "ra" + N + "-0");
    var giro = [1, 0, 1, 1, N - 1, 0, 1, 0]; // (il terzo e il quarto: due di fila della stessa persona)
    for (var r = 0; r < giro.length; r++) {
      var n = NOMI[giro[r]], w = W.finestra(n), b = qa(w, ".sa-piede .btn-verde")[0], prima = vm(C).asta.offerta;
      if (!b || b.disabled) no(n + " non può offrire a " + prima); b.click();
      att.push(n + " " + (prima + 1));
      if (testo(w).split(" · ").pop() !== n + " " + (prima + 1)) x.push(n + ": la sua offerta non si vede subito");
      if (r === 5) { await W.dorme(260); await W.scatta("Massimiliano", "ra" + N + "-volo"); }
      if (!await W.aspetta(function () { return NOMI.every(function (m) { return testo(W.finestra(m)) === att.slice(-4).join(" · "); }); }, 5000)) no("rilancio " + (r + 1) + ": attesa «" + att.slice(-4).join(" · ") + "», " + NOMI.map(function (m) { return m + " «" + testo(W.finestra(m)) + "»"; }).join(" | "));
      await W.dorme(650);
      NOMI.forEach(function (m, k) { var wm = W0[k], p = q(wm, ".ab-pannello").getBoundingClientRect(); if (q(wm, ".sa-sala") !== rad[k]) x.push(m + ": la schermata si è rifatta"); if (Math.abs(p.top - top[k].top) > 0.6 || Math.abs(p.height - top[k].height) > 0.6) x.push(m + ": il riquadro si è spostato (" + top[k].top + "/" + top[k].height + " → " + p.top + "/" + p.height + ")"); guai(wm, m, x); if (m !== n && qa(wm, ".ab-monete i").length !== 6) x.push(m + ": niente monete"); });
      caldi.push(+q(W0[0], ".ab-caldo").style.opacity);
    }
    for (var k = 1; k < caldi.length; k++) if (caldi[k] < caldi[k - 1]) x.push("il calore scende: " + caldi.join());
    for (n of NOMI) await W.scatta(n, "ra" + N + "-fine-" + n);
    var e = W.erroriTel ? W.erroriTel() : []; if (e.length) x.push("errori: " + e.slice(0, 2).join(" / "));
    if (x.length) no(x.length + " cose: " + x.slice(0, 7).join(" | "));
    return "in " + N + ": 8 rilanci, scia uguale su tutti («" + att.slice(-4).join(" · ") + "»), calore " + caldi.join(" ") + ", " + rad.map(function (y) { return (y.className.match(/ s\d/) || [" s0"])[0]; }).join("");
  }
  [2, 4, 8].forEach(function (n) { COPIONE.aggiungi("ra" + n, { nome: "🔥 La scia dei rilanci online in " + n, fai: function () { return online(n); } }); });
  COPIONE.aggiungi("rav", { nome: "🔥 La scia: tre tocchi miei velocissimi, da ospite", fai: async function () {
    var K = await apri(2), w = W.finestra("Massimiliano"), b = qa(w, ".sa-piede .btn-verde")[0]; b.click(); b.click(); b.click();
    if (testo(w) !== "Paky 1 · Massimiliano 2 · Massimiliano 3 · Massimiliano 4") no("subito: «" + testo(w) + "»");
    if (!await W.aspetta(function () { return testo(K.P) === testo(w); }, 5000)) no("chi ospita vede «" + testo(K.P) + "»"); await W.dorme(900);
    if (testo(w) !== "Paky 1 · Massimiliano 2 · Massimiliano 3 · Massimiliano 4") no("dopo: «" + testo(w) + "»"); return "«" + testo(w) + "» uguale su tutti e due";
  } });
  COPIONE.aggiungi("ra1", { nome: "🔥 La scia sullo stesso telefono, in 3", fai: async function () {
    var x = [], P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "temi", tema: "zombie", crediti: 15, round: "normali", maledetta: false }; } }); W.misuraTel("Paky", 360, 640, 0);
    var tess = await W.aspetta(function () { return A.tessera(P, "L'Asta"); }, 8000); if (!tess) no("non trovo la tessera"); tess.click(); await W.dorme(500);
    if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
    await W.aspetta(function () { return q(P, ".as-rigatema .mp"); }, 6000);
    while (qa(P, ".sala-riga input").length < 3) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(300); }
    qa(P, ".sala-riga input").forEach(function (c, i) { if (!c.value) { c.value = ["Paky", "Giulia", "Luca"][i] || "Sery"; c.dispatchEvent(new P.Event("input", { bubbles: true })); } }); await W.dorme(300);
    for (var k = 0; k < 14 && !q(P, ".as-inizio"); k++) { var b = qa(P, ".piede button").filter(function (y) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(y.textContent) && !y.disabled; })[0]; if (b) b.click(); await W.dorme(400); }
    W.clicca(P, /Vedi le carte/); await W.dorme(500); q(P, ".as-carta:not([disabled])").click(); await W.dorme(900); if (qa(P, ".sa-pers").length !== 3) no("giocatori: " + qa(P, ".sa-pers").length);
    var att = [testo(P)], g = qa(P, ".sa-pers"), chi = g.map(function (y) { return y.querySelector("b").textContent; }), p0 = q(P, ".ab-pannello").getBoundingClientRect().top; if (!/ 1$/.test(att[0])) no("all'inizio «" + att[0] + "»"); guai(P, "inizio", x);
    for (var o of [1, 2, 2, 0, 1]) { g[o].click(); att.push(chi[o] + " " + (att.length + 1)); await W.dorme(600); if (testo(P) !== att.slice(-4).join(" · ")) no("«" + testo(P) + "» invece di «" + att.slice(-4).join(" · ") + "»"); guai(P, "dopo " + att[att.length - 1], x); if (Math.abs(q(P, ".ab-pannello").getBoundingClientRect().top - p0) > 0.6) x.push("il riquadro si sposta"); }
    await W.scatta("Paky", "ra1"); if (x.length) no(x.slice(0, 6).join(" | ")); return "«" + att.slice(-4).join(" · ") + "», anche due di fila della stessa persona";
  } });
})();
