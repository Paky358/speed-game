// La Linea del Tempo online: chi tiene la partita se ne va, la partita continua (29 dic 2026). Telefoni finti, tempi VERI: sempre a ×1.
// le-<come>-<quando>: come = esci (il ‹ e «Esci»), ricarica, chiusa (app chiusa: prima in secondo piano, poi sparisce), rete (sparisce e basta);
// quando = inizio (l'apertura), suo (tocca a lui), altro (tocca a un amico), ruba (si può rubare), ultimo (il risultato dell'ultima carta).
// le-esci-tutti / le-esci-linee: gli altri due modi di giocare. le-esci-due: in due. le-esci-torna: esce e rientra.
// le-sala-esci / le-sala-chiusa: dalla Sala della serata. le-saletta-*: prima di cominciare. le-viste: niente carte ripetute, nemmeno nella Rivincita.
// Si carica dopo passo5/riserva.js (la spia che dà le mosse di chi tiene la partita).
(function () {
  "use strict";
  var pf = window.preparaFinestra; if (!window.__leSpia) { window.__leSpia = 1; window.preparaFinestra = function (w, n, o) { return pf(w, n, Object.assign({ spiaR: true }, o || {})); }; }   // (anche dalla Sala)
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T, vm = A.vm, GID = "timeline";
  function dormi(ms) { return W.dorme(ms); }
  function piu(f, k) { var b = f.querySelectorAll(".stepper button"); for (; k > 0; k--) b[1].click(); for (; k < 0; k++) b[0].click(); }
  function chip(f, re) { var b = [].find.call(f.querySelectorAll(".modo-chip"), function (x) { return re.test(x.textContent); }); if (!b) no("non trovo " + re); b.click(); }
  function vis(b) { return !!b && !b.disabled && b.getClientRects().length > 0; }
  function tasto(w, re) { return [].filter.call(w.document.querySelectorAll("button"), function (b) { return vis(b) && re.test((b.textContent || "").trim()); })[0] || null; }
  function tiene(C) { var s = W.statoStanza(C) || {}; return { g: s._g || 0, h: s._h || null }; }
  function g(X, n) { return (vm(X.C).giocatori || []).filter(function (x) { return x.id === X.ids[n]; })[0]; }
  function nomeTiene(X) { var h = tiene(X.C).h || "host"; return Object.keys(X.ids).filter(function (n) { return X.ids[n] === h; })[0] || "Paky"; }
  function punti(X) { var o = {}; (vm(X.C).giocatori || []).forEach(function (x) { o[x.nome] = [x.punti, x.restano, x.ok || 0].join("/"); }); return o; }
  async function esce(n) {
    var w = W.finestra(n), b = [].filter.call(w.document.querySelectorAll("button"), function (b) { return vis(b) && (b.getAttribute("aria-label") === "Esci" || b.textContent.trim() === "‹"); })[0];
    if (!b) no(n + ": niente ‹"); try { var h = w.history; h.back = h.go = h.forward = function () {}; } catch (e) {}
    b.click(); await dormi(400); var c = tasto(w, /^(Esci|Sì|Chiudi)/); if (c) c.click();
  }
  function manda(X, n, m) {
    m = Object.assign({ n: vm(X.C).n }, m); if (m.t === "scelta") m.c = vm(X.C).cambi || 0;
    if (n === nomeTiene(X)) { var w = W.finestra(n), cb = w && w.__cbH && w.__cbH[GID]; if (cb) cb.onMsg(X.ids[n], JSON.parse(JSON.stringify(m))); return !!cb; }
    var h = W.reteDi(n); if (!h) return false; h.invia(m); return true;
  }
  // un passo della partita: le mosse di chi c'è
  function passo(X) {
    var v = vm(X.C), F = X.fatti, turno = Object.keys(X.ids).filter(function (n) { return X.ids[n] === v.turnoId; })[0];
    if (v.carta && ["turno", "tutti", "lp"].indexOf(v.fase) >= 0 && F.ultC !== v.n + v.carta.titolo) { F.ultC = v.n + v.carta.titolo; X.carte.push(v.carta.titolo); }
    function una(n, m, ogni) { var k = tiene(X.C).g + "|" + v.fase + "|" + v.n + "|" + (v.cambi || 0) + "|" + n; if (F[k] && Date.now() - F[k] < 4000) return; if (X.vivi.indexOf(n) < 0) return; var q = g(X, n); if (!q || q.via) return; if (manda(X, n, m)) F[k] = Date.now(); }
    if (v.fase === "turno" && turno) una(turno, { t: "scelta", gap: 0 });
    else if (v.fase === "votazione") X.vivi.forEach(function (n) { if (n !== turno) una(n, { t: "ruba", gap: null }); });
    else if (v.fase === "esito" && turno) una(turno, { t: "avanti" });
    else if (v.fase === "tutti" || v.fase === "lp") X.vivi.forEach(function (n) { una(n, { t: "posa", gap: v.fase === "lp" && n !== "Giulia" ? 1 : 0 }); });
    else if (v.fase === "tEsito" || v.fase === "lEsito") X.vivi.forEach(function (n) { una(n, { t: "avanti" }); });
    else if (v.fase === "attesa") { var b = tasto(W.finestra(nomeTiene(X)), /Finisci qui la partita/); if (b) b.click(); }
  }
  async function finche(X, si, ms, perche, fermo) {
    var fino = Date.now() + ms; while (Date.now() < fino) { if (si(vm(X.C))) return true; if (!fermo) passo(X); await dormi(150); }
    if (perche) no(perche + " (fase " + vm(X.C).fase + ", tiene " + nomeTiene(X) + "; " + X.vivi.map(function (n) { return n + " «" + T(W.finestra(n)).slice(0, 110) + "»"; }).join(" · ") + ")"); return false;
  }
  async function apri(o) {
    var amici = o.amici || ["Giulia", "Luca"], X = { ids: { Paky: "host" }, vivi: ["Paky"].concat(amici), fatti: {}, carte: [], amici: amici };
    function pr(n) { return function (w) { A.contaPartite(n)(w); }; } W.__partite = {};
    if (o.sala) {
      var S = await A.salaConAmici(amici); X.S = S.S; X.C = await A.lanciaDallaSala("Paky", X.S, "La Linea del Tempo");
    } else {
      var P0 = await W.apriTel("Paky", { x: 0, spiaR: true, prima: pr("Paky") }); X.C = await W.apriStanza(P0, "La Linea del Tempo");
      for (var i = 0; i < amici.length; i++) await W.apriTel(amici[i], { hash: "gioco=timeline&stanza=" + X.C, x: 185 * (i + 1), spiaR: true, prima: pr(amici[i]) });
    }
    if (!await W.aspetta(function () { return (vm(X.C).giocatori || []).length === amici.length + 1; }, 20000)) no("non arrivano tutti in saletta: " + JSON.stringify(vm(X.C)).slice(0, 200));
    (vm(X.C).giocatori || []).forEach(function (q) { X.ids[q.nome] = q.id; });
    if (o.saletta) return X;
    var P = W.finestra("Paky");
    if (!await W.aspetta(function () { return W.clicca(P, /Regole/, ".sl-regole, button"); }, 6000)) no("non trovo ⚙️ Regole"); await dormi(400);
    var f = P.document.querySelector(".sl-foglio"); if (o.modo) chip(f, o.modo); await dormi(200); if (o.vinci) { var sl = [].filter.call(f.querySelectorAll("input[type=range]"), function (x) { return x.getClientRects().length; })[0]; if (!sl) no("non trovo la barra delle carte"); sl.value = o.vinci; sl.dispatchEvent(new P.Event("input", { bubbles: true })); sl.dispatchEvent(new P.Event("change", { bubbles: true })); await dormi(200); } piu(f, o.carte != null ? o.carte : -3); W.clicca(P, /Fatto/, ".sl-foglio button"); await dormi(500);
    if (o.guarda) { await W.apriTel("Sara", { hash: "gioco=timeline&stanza=" + X.C + "&guarda=1", x: 185 * (amici.length + 1), spiaR: true }); await dormi(1500); }
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/, ".sl-go"); }, 6000)) no("non trovo «Comincia»");
    return X;
  }
  function allora(X, q) {
    return finche(X, function (v) {
      if (q === "inizio") return v.fase === "apertura" || (v.fase === "turno" && v.n === 1);
      if (q === "suo") return v.fase === "turno" && v.turnoId === "host" && v.n > 1;
      if (q === "altro") return v.fase === "turno" && v.turnoId !== "host" && v.n > 1;
      if (q === "ruba") return v.fase === "votazione" && v.n > 1;
      if (q === "ultimo") return v.fase === "esito" && (v.giocatori || []).every(function (x) { return !x.restano; });
      if (q === "tutti") return v.fase === "tutti" && v.n > 1;
      if (q === "linee") return v.fase === "lp" && v.n > 1;
      return false;
    }, 150000, "non si arriva a «" + q + "»");
  }
  async function via(X, come) {
    if (come === "esci") return esce("Paky");
    if (come === "ricarica") { await W.ricarica("Paky", { spiaR: true }); return; }
    if (come === "chiusa") { var P = W.finestra("Paky"); Object.defineProperty(P.document, "hidden", { configurable: true, get: function () { return true; } }); P.document.dispatchEvent(new P.Event("visibilitychange")); await dormi(700); }
    A.muore("Paky");
  }
  var GIOCO = ["turno", "votazione", "tutti", "lp", "esito", "tEsito", "lEsito", "fine"];
  async function prova(o) {
    var X = await apri(o), L = []; await allora(X, o.quando); await dormi(o.quando === "inizio" ? 300 : 1300);
    var prima = punti(X), faseP = vm(X.C).fase, t0 = Date.now(); if (o.quando === "ultimo") prima = punti(X);
    if (o.come !== "ricarica") X.vivi = X.amici.slice();
    await via(X, o.come); t0 = o.come === "chiusa" ? Date.now() : t0;
    var maxS = o.maxS || (o.come === "chiusa" ? 22 : o.come === "esci" ? 4 : 9), h1 = null;
    if (o.come === "ricarica") { if (!await finche(X, function () { return (W.statoStanza(X.C) || {}).t !== "__hostgone" && vm(X.C).fase === "ripresa"; }, 15000, null, true)) no("dopo la ricarica non riprende: " + JSON.stringify(vm(X.C)).slice(0, 120)); }
    else if (!await finche(X, function () { return tiene(X.C).g >= 2; }, maxS * 1000, null, true)) {
      no("LA PARTITA FINISCE O SI FERMA: dopo " + maxS + " s non la tiene nessuno. " + X.amici.map(function (n) { return n + " vede «" + T(W.finestra(n)).slice(0, 150) + "»"; }).join(" · "));
    }
    h1 = nomeTiene(X); var tH = (Date.now() - t0) / 1000;
    await dormi(300); var ora = punti(X); Object.keys(prima).forEach(function (n) { if (ora[n] !== prima[n]) no("punti/carte di " + n + " prima " + prima[n] + " e dopo " + ora[n]); });
    await finche(X, function (v) { return GIOCO.indexOf(v.fase) >= 0; }, 15000, "non si torna a giocare", true); var tG = (Date.now() - t0) / 1000;
    if (o.durante) L.push(await o.durante(X));
    await finche(X, function (v) { return v.fase === "fine"; }, 200000, "non si arriva alla classifica");
    var chi = X.vivi; if (!await W.aspetta(function () { return chi.every(function (n) { return /Classifica finale|Nuova partita|Ci sto/.test(T(W.finestra(n))); }); }, 30000)) no("non tutti vedono la classifica: " + chi.map(function (n) { return n + " «" + T(W.finestra(n)).slice(0, 120) + "»"; }).join(" · "));
    if (o.dopo) L.push(await o.dopo(X));
    var dop = X.carte.filter(function (c, i) { return X.carte.indexOf(c) !== i; }); if (dop.length > 1) no("carte ripetute: " + dop.join(", "));   // (una sola: quella che si rigioca dopo il passaggio)
    var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" | "));
    return "da «" + faseP + "»: la tiene " + h1 + " dopo " + tH.toFixed(1) + " s, si gioca dopo " + tG.toFixed(1) + " s, punti uguali, classifica raggiunta" + (L.length ? " · " + L.join(" · ") : "");
  }
  function agg(n, nome, o) { COPIONE.aggiungi(n, { nome: nome, fai: function () { return prova(o); } }); }
  ["esci", "chiusa", "rete", "ricarica"].forEach(function (c) { ["inizio", "suo", "altro", "ruba", "ultimo"].forEach(function (q) { agg("le-" + c + "-" + q, "Chi tiene la partita se ne va (" + c + ", " + q + ")", { come: c, quando: q }); }); });
  agg("le-esci-tutti", "Esce chi tiene la partita, «Tutti insieme»", { come: "esci", quando: "tutti", modo: /Tutti insieme/, carte: -5 });
  agg("le-esci-linee", "Esce chi tiene la partita, «Ognuno la sua linea»", { come: "esci", quando: "linee", modo: /la sua linea/i, carte: 0, vinci: 5 });
  agg("le-esci-due", "In due: esce chi tiene la partita, l'altro la finisce", { come: "esci", quando: "suo", amici: ["Giulia"] });
  async function torna(X) {
    var fr = W.finestra("Paky"); if (!fr) no("Paky non c'è"); await W.apriTel("Paky", { hash: "gioco=timeline&stanza=" + X.C, x: 0, spiaR: true });
    if (!await W.aspetta(function () { var q = g(X, "Paky"); return q && !q.via; }, 20000)) no("Paky non rientra al suo posto: " + JSON.stringify(vm(X.C).giocatori.map(function (q) { return [q.id, q.nome, !!q.via]; })) + " «" + T(W.finestra("Paky")).slice(0, 150) + "»");
    if (vm(X.C).giocatori.length !== X.amici.length + 1) no("Paky è doppio"); X.vivi = ["Paky"].concat(X.amici); return "Paky rientra dal link, stesso posto";
  }
  agg("le-esci-torna", "Esce e rientra: stesso id e stesso posto", { come: "esci", quando: "suo", durante: torna });
  agg("le-sala-esci", "Dalla Sala: esce chi tiene Sala e partita, gli amici continuano", { sala: true, come: "esci", quando: "suo", durante: function (X) { return "Paky nella Sala: «" + T(W.finestra("Paky")).slice(0, 170) + "»"; },
    dopo: async function (X) { await dormi(1500); X.amici.forEach(function (n) { var b = tasto(W.finestra(n), /Torna (in|nella) Sala|Esci/i); if (b) b.click(); }); await dormi(3500); var c = tasto(W.finestra("Giulia"), /^Esci/); if (c) { c.click(); await dormi(2000); } return "dopo la fine: Paky «" + T(W.finestra("Paky")).slice(0, 200) + "», Giulia «" + T(W.finestra("Giulia")).slice(0, 160) + "», Luca «" + T(W.finestra("Luca")).slice(0, 160) + "»"; } });
  agg("le-sala-torna", "Dalla Sala: chi la tiene esce, poi «Rientra ▶» e finisce la partita con gli altri", { sala: true, come: "esci", quando: "suo", durante: async function (X) {
    if (!await W.aspetta(function () { return W.clicca(W.finestra("Paky"), /Rientra/, "button"); }, 8000)) no("Paky non trova «Rientra ▶»: «" + T(W.finestra("Paky")).slice(0, 250) + "»");
    if (!await W.aspetta(function () { var q = g(X, "Paky"); return q && !q.via; }, 20000)) no("Paky non rientra al suo posto"); X.vivi = ["Paky"].concat(X.amici); return "Paky rientra dalla Sala, stesso posto"; } });
  agg("le-sala-dopo", "Dalla Sala: esce, gli amici finiscono e tornano; chi tiene la Sala fa partire un'altra partita", { sala: true, come: "esci", quando: "suo", dopo: async function (X) {
    await dormi(1500); for (var i = 0; i < 2; i++) { var n = X.amici[i], b = tasto(W.finestra(n), /Torna (in|nella) Sala|Esci/i); if (/Sei dentro! Aspetta/.test(T(W.finestra(n)))) continue; if (!b) no(n + " non ha il tasto per tornare: «" + T(W.finestra(n)).slice(0, 250) + "»"); b.click(); await dormi(800); var c = tasto(W.finestra(n), /^Esci/); if (c) c.click(); }
    await dormi(8000); var com = "8 s dopo la fine Paky legge «" + T(W.finestra("Paky")).slice(0, 330) + "», Giulia «" + T(W.finestra("Giulia")).slice(0, 330) + "»";
    var C2 = await A.lanciaDallaSala("Paky", X.S, "La Linea del Tempo"); if (!C2 || C2 === X.C) no("non parte un'altra partita · " + com);
    if (!await W.aspetta(function () { return (vm(C2).giocatori || []).length === 3; }, 20000)) no("alla partita nuova non arrivano tutti · " + com); return "partita nuova con tutti e tre · " + com; } });
  agg("le-sala-chiusa", "Dalla Sala: chi la tiene chiude l'app, gli amici continuano", { sala: true, come: "chiusa", quando: "suo" });
  ["esci", "chiusa"].forEach(function (c) { COPIONE.aggiungi("le-saletta-" + c, { nome: "In saletta, prima di cominciare (" + c + ")", fai: async function () {
    var X = await apri({ saletta: true, sala: true }); await via(X, c); await dormi(c === "esci" ? 3000 : 30000);
    return X.vivi.map(function (n) { return n + " «" + T(W.finestra(n)).slice(0, 200) + "»"; }).join(" · ");
  } }); });
  agg("le-viste", "Dopo il passaggio e nella Rivincita niente carte già viste", { come: "esci", quando: "altro", dopo: async function (X) {
    var prime = X.carte.filter(function (c, i) { return X.carte.indexOf(c) === i; }), k = X.carte.length, b = tasto(W.finestra("Giulia"), /Nuova partita|Rivincita/); if (!b) no("Giulia non ha la Rivincita"); b.click();
    await finche(X, function (v) { var c = tasto(W.finestra("Giulia"), /Comincia/); if (c) c.click(); return v.fase === "turno"; }, 25000, "la Rivincita non parte", true); X.fatti = {};
    await finche(X, function (v) { return v.fase === "fine"; }, 200000, "la Rivincita non finisce"); var due = X.carte.slice(k), rip = due.filter(function (c) { return prime.indexOf(c) >= 0; });
    if (!due.length || rip.length) no("carte ripetute nella Rivincita: " + rip.join(", ")); X.carte = []; return "Rivincita: " + due.length + " carte tutte nuove";
  } });
})();
