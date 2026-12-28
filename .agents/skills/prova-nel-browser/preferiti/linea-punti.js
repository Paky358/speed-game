// 🧮 IL CONTO DEI PUNTI DELLA LINEA DEL TEMPO (27 dic 2026, un amico del proprietario: «anche quando faceva giusto toglieva i punti»).
// Ogni caso in cui i punti cambiano, col conto rifatto A PARTE dalle regole scritte (docs/giochi/timeline.md) e confrontato con: il risultato di chi
// tiene la partita, i punteggi in alto sul telefono di Paky (ospita) e su quello di Giulia (ospite), e la classifica finale. Il mazzo delle prove ha
// tanti anni UGUALI (-50, 1950, 1960, 1970), così i pari anno capitano di continuo; i posti si toccano nel punto vero dello schermo (elementFromPoint).
// Si carica dopo preferiti/timeline.js? No: basta da solo.
// lpa  online a turno, 8 carte in 3 (24 turni): giusta, giusta coi pari anno (primo e ultimo posto giusto), sbagliata, tempo scaduto, anno esatto,
//      ±1, ±2, ±3; furto riuscito, in due, sbagliato, contro chi aveva ragione, nel posto pari anno, nello stesso posto (rifiutato), passo, niente;
//      ultima carta doppia.   lpa2 = lo stesso con un altro ordine dei casi.
// lpb  online «⚡ Tutti insieme», 15 carte in 3.      lpc  online «🧍 Ognuno la sua linea», a 6 carte in 3, coi pari anno.
// lpd  stesso telefono, «👥 Tutti insieme» (rubare).   lpe  stesso telefono, «🤫 Uno alla volta».   lpl  stesso telefono, «Ognuno la sua linea».
// lpg1 la mossa di chi gioca si perde in rete.  lpg2 mossa toccata in tempo ma arrivata tardi.  lpg3 chi ha rubato giusto esce prima del risultato.
// lpg4 «Cambia carta» e subito un posto della carta vecchia.  lpg5 chi ospita sparisce appena dopo il risultato: i punti restano.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T, vm = A.vm;
  var ANNI = [-50, 1950, 1960, 1970], NOMI = ["Paky", "Giulia", "Luca"];
  var seme = 7; function caso() { seme = (seme * 16807) % 2147483647; return (seme - 1) / 2147483646; }
  function uno(l) { return l[Math.floor(caso() * l.length)]; }
  function mazzo(w) {   // le carte delle prove al posto di quelle vere
    (w.SG_CATEGORIE || []).forEach(function (c, i) {
      c.eventi = i ? [] : [];
      if (!i) for (var k = 0; k < 14; k++) ANNI.forEach(function (a) { c.eventi.push({ titolo: "Fatto " + k + " del " + (a < 0 ? "meno" + -a : a), anno: a, fatto: "Prova." }); });
    });
    try { w.localStorage.removeItem("sg-tl-viste"); } catch (e) {}
  }
  function annoDi(tit) { var m = /del (meno)?(\d+)$/.exec(String(tit).trim()); return m ? (m[1] ? -1 : 1) * +m[2] : null; }
  function giusto(l, g, Y) { return (g === 0 || l[g - 1].anno <= Y) && (g === l.length || Y <= l[g].anno); }
  function posti(l, Y, ok, via) { var o = []; for (var g = 0; g <= l.length; g++) if (g !== via && giusto(l, g, Y) === ok) o.push(g); return o; }
  function idDi(C, n) { var g = (vm(C).giocatori || []).filter(function (x) { return x.nome === n; })[0]; return g ? g.id : null; }
  function manda(n, C, m) { var h = W.reteDi(n); if (!h) no(n + " non ha la rete"); m.n = vm(C).n; h.invia(m); }
  function num(t) { t = String(t || "").replace(/\./g, "").replace("−", "-"); var m = /-?\d+/.exec(t); return m ? +m[0] : null; }
  function alto(w) { var o = {}; [].forEach.call(w.document.querySelectorAll(".stp-chip"), function (c) { var n = c.querySelector(".n"), p = c.querySelector(".p"); if (n && p) o[n.textContent.trim()] = num(p.textContent); }); return o; }
  function bott(w, re) { return [].filter.call(w.document.querySelectorAll(".st-barra button"), function (b) { return re.test(b.textContent) && !b.disabled && b.getClientRects().length; })[0] || null; }
  var FUORI = 0, TOCCHI = 0, COMP = 0, BORDI = 0;
  // tocca il posto g DOVE STA sullo schermo (in alto, in mezzo o in basso del posto); via = il posto di chi gioca (non c'è)
  async function tocca(w, g, n, via) {
    if (!await W.aspetta(function () { return w.document.querySelectorAll(".st-sch-in .tl-slot").length === n; }, 14000)) no("i posti sono " + w.document.querySelectorAll(".st-sch-in .tl-slot").length + " invece di " + n);
    await W.dorme(250);
    var sl = w.document.querySelectorAll(".st-sch-in .tl-slot"), s = sl[via != null && g > via ? g - 1 : g];
    s.scrollIntoView({ block: "center", behavior: "instant" });
    if (w.document.querySelector(".tl-scroll.tl-compatta")) COMP++;
    if (g === 0 || s === sl[sl.length - 1]) BORDI++;
    var r = s.getBoundingClientRect(), e = w.document.elementFromPoint(r.left + r.width / 2, r.top + r.height * uno([0.1, 0.5, 0.9])), b = e && e.closest(".tl-slot");
    TOCCHI++; if (b !== s) FUORI++;
    (b === s ? e : s).click(); await W.dorme(200);
    var q = [].indexOf.call(w.document.querySelectorAll(".st-sch-in .tl-slot"), s);
    if (s.isConnected && q !== (via != null && g > via ? g - 1 : g)) no("il posto toccato si è spostato");
  }
  function scriviAnno(w, Y) { var i = w.document.querySelector(".st-barra .tl-anno .v"); if (!i) no("manca la casella dell'anno"); i.focus(); i.value = String(Y); i.dispatchEvent(new w.Event("input")); i.blur(); }
  async function mette(w, g, n, anno, unaVolta) { await tocca(w, g, n); if (anno != null) scriviAnno(w, anno); await W.dorme(100); var b = bott(w, /Mettila qui/); if (!b) no("non c'è «Mettila qui»"); b.click(); if (!unaVolta) b.click(); }   // (doppio tocco apposta)
  function errori() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" | ")); }
  function esito(w) { var e = w.document.querySelector(".st-sch-in .tl-esito"); return e ? e.innerText.replace(/\s+/g, " ").trim().slice(0, 700) : ""; }
  // (28 dic 2026) le righe del furto dicono perché si perdono 50. F = [{ nome, tipo }] tipo: "ragione" | "pari" | "sbaglia"
  function controllaRighe(tx, chi, F, dove) {
    function nomi(t) { return F.filter(function (x) { return x.tipo === t; }).map(function (x) { return x.nome; }); }
    var r = nomi("ragione"), s = nomi("sbaglia"), p = nomi("pari"), v = function (l) { return l.join(" e ") + (l.length > 1 ? " volevano" : " voleva") + " rubarla, ma "; }, att = [];
    if (r.length) att.push(v(r) + chi + " aveva ragione"); if (s.length) att.push(v(s) + (s.length > 1 ? "anche i loro posti erano sbagliati" : "anche il suo posto era sbagliato")); if (p.length) att.push("Anche " + (p.length > 1 ? "i posti di " + p.join(" e ") + " andavano" : "il posto di " + p[0] + " andava") + " bene 0 punti");
    att.forEach(function (a) { if (tx.indexOf(a) < 0) no(dove + ": manca «" + a + "» in «" + tx + "»"); });
    if (!r.length && /aveva ragione/.test(tx)) no(dove + ": dice «aveva ragione» a sproposito: " + tx); RIGHE += att.length;
  }
  var RIGHE = 0, FOTO = {};
  // la riga sotto i tasti del furto: al massimo due righe, dentro lo schermo e staccata dai tasti
  function controllaNota(w, chi) {
    var n = w.document.querySelector(".st-barra .tl-nota-ruba"); if (!n) return null;
    var g = w.document.createRange(); g.selectNodeContents(n); var ys = {}; [].forEach.call(g.getClientRects(), function (q) { ys[Math.round(q.top / 6)] = 1; });
    var b = n.getBoundingClientRect(), nr = Math.round(b.height / (parseFloat(w.getComputedStyle(n).lineHeight) || 17)), bt = [].map.call(w.document.querySelectorAll(".st-barra button"), function (x) { return x.getBoundingClientRect(); });
    if (n.textContent.indexOf(chi + " ha sbagliato? Posto giusto +") !== 0) no("la riga del furto dice «" + n.textContent + "»");
    if (nr > 2 || b.bottom > w.innerHeight + 1) no("la riga del furto è alta " + Math.round(b.height) + " px (" + nr + " righe), fondo " + Math.round(b.bottom) + " su " + w.innerHeight);
    if (bt.some(function (x) { return x.bottom > b.top + 1 && x.top < b.bottom - 1; })) no("la riga del furto copre un tasto");
    return nr;
  }
  async function foto(nome, file) { if (W.scatta && !FOTO[file]) { FOTO[file] = 1; await W.dorme(600); await W.scatta(nome, file); } }
  // apre la stanza: regole con fn(foglio), mazzo delle prove, comincia
  async function stanza(nomi, fn, mis) {
    var P = await W.apriTel("Paky", { x: 0 }), C = await W.apriStanza(P, "La Linea del Tempo");
    for (var i = 1; i < nomi.length; i++) await W.apriTel(nomi[i], { hash: "gioco=timeline&stanza=" + C, x: 185 * i });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === nomi.length; }, 15000)) no("non arrivano in " + nomi.length);
    mazzo(P);
    if (!await W.aspetta(function () { return W.clicca(P, /Regole/, ".sl-regole, button"); }, 5000)) no("non trovo ⚙️ Regole");
    await W.dorme(300); var f = P.document.querySelector(".sl-foglio"); await fn(f, P);
    W.clicca(P, /Fatto/, ".sl-foglio button"); await W.dorme(500);
    if (mis !== false) nomi.forEach(function (n) { var fr = document.getElementById("tel-" + n); fr.style.width = "360px"; fr.style.height = "640px"; W.finestra(n).dispatchEvent(new (W.finestra(n).Event)("resize")); });
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/, ".sl-go"); }, 6000)) no("non trovo «Comincia»");
    return C;
  }
  function piu(f, k) { var b = f.querySelectorAll(".stepper button"); for (; k > 0; k--) b[1].click(); for (; k < 0; k++) b[0].click(); }
  function chip(f, re) { var b = [].find.call(f.querySelectorAll(".modo-chip"), function (x) { return re.test(x.textContent); }); if (!b) no("non trovo " + re); b.click(); }
  function bonus(d, Y) { d = d == null ? null : Math.abs(d - Y); return d === 0 ? 100 : d != null && d <= 2 ? 30 : 0; }
  async function uguali(w, chi, P, dove) {
    if (!await W.aspetta(function () { var a = alto(w); return NOMI.every(function (n) { return P[n] == null || a[n] === P[n]; }); }, 15000)) no(dove + ": in alto sul telefono di " + chi + " " + JSON.stringify(alto(w)) + ", il conto dice " + JSON.stringify(P));
  }
  function classifica(C, P) { (vm(C).classifica || []).forEach(function (r) { if (r.punti !== P[r.nome]) no("classifica: " + r.nome + " " + r.punti + " invece di " + P[r.nome]); }); }
  function rapporto(CASI) { return "\n" + Object.keys(CASI).sort().map(function (k) { return "  " + k + " → " + CASI[k].p + "  ×" + CASI[k].n + (CASI[k].t ? "  «" + CASI[k].t + "»" : ""); }).join("\n"); }
  function segna(CASI, k, p, t) { if (CASI[k] && CASI[k].p !== p) no("lo stesso caso vale punti diversi: " + k + " " + CASI[k].p + " e " + p); if (!CASI[k]) CASI[k] = { p: p, n: 0, t: t || "" }; CASI[k].n++; }

  async function turno(s) {
    seme = s; FUORI = TOCCHI = COMP = BORDI = 0;
    var TR = { Paky: {}, Giulia: {} }, VT = { Paky: { g: 0, s: 0, n: 0, serie: 0 }, Giulia: { g: 0, s: 0, n: 0, serie: 0 } };   // (i trofei dei voti: salvati e attesi)
    W.__spiaProgressi = function (n, a) { if (a[1] === "timeline" && TR[n]) { TR[n].n = (TR[n].n || 0) + 1; (a[2] || []).forEach(function (x) { TR[n][x[0]] = x[1]; }); (a[4] || []).forEach(function (x) { TR[n][x[0]] = x[1]; }); } };
    var C = await stanza(NOMI, function (f) { piu(f, 3); }), PT = { Paky: 0, Giulia: 0, Luca: 0 }, CASI = {}, turni = 0, scad = 0, niente = 0, kV = "", fino = Date.now() + 1100000;
    if (vm(C).insieme) no("è partita «insieme»");
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C); if (v.fase !== "turno" || v.fase + v.n === kV) { await W.dorme(150); continue; }
      kV = v.fase + v.n; turni++;
      var chi = v.turnoNome, Y = annoDi(v.carta.titolo), L = v.linea.slice(), molt = v.doppio ? 2 : 1, n = v.n, id = v.turnoId;
      var sc = !scad && turni === 5, vuole = caso() < 0.5, l = posti(L, Y, vuole); if (!l.length) { vuole = !vuole; l = posti(L, Y, vuole); }
      var g = sc ? null : uno([l[0], l[l.length - 1], uno(l)]), ok = g != null && giusto(L, g, Y), pari = ok && posti(L, Y, true).length > 1;
      var lo = g ? L[g - 1].anno : -9999, hi = g < L.length ? (L[g] || {}).anno : 9999, det = uno([null, 0, 0, 1, -1, 2, -2, 3]), an = g == null || det == null ? null : Y + det;
      if (an != null && (an < ANNI[0] || an < lo || an > hi || an > new Date().getFullYear())) an = ok ? Y : null;
      if (sc) scad++;
      else if (chi === "Luca") { manda(chi, C, { t: "scelta", gap: g, anno: an }); manda(chi, C, { t: "scelta", gap: g ? 0 : 1, anno: null }); }
      else await mette(W.finestra(chi), g, L.length + 1, an);
      var dec = {}, altri = NOMI.filter(function (x) { return x !== chi; });
      if (!sc) {
        if (!await W.aspetta(function () { return vm(C).fase === "votazione" && vm(C).n === n; }, 9000)) no("turno " + turni + ": la mossa di " + chi + " non arriva (" + vm(C).fase + ")");
        if (vm(C).scelta !== g) no("turno " + turni + ": " + chi + " ha toccato il posto " + g + ", a chi tiene la partita arriva " + vm(C).scelta);
        var bene = posti(L, Y, true, g), male = posti(L, Y, false, g), mai = !niente && turni > 8;
        for (var i = 0; i < 2; i++) {
          var x = altri[i], d = caso() < 0.45 && bene.length ? uno(bene) : caso() < 0.6 && male.length ? uno(male) : null;
          if (mai && i === 0) { niente++; dec[x] = "niente"; continue; }
          if (x === "Luca") {
            manda(x, C, { t: "ruba", gap: g }); await W.dorme(150);   // lo stesso posto di chi gioca: non si può
            if ((vm(C).hannoVotato || []).indexOf(idDi(C, "Luca")) >= 0) no("si è potuto rubare lo stesso posto di chi gioca");
            segna(CASI, "ruba lo STESSO posto di chi gioca", "rifiutato"); manda(x, C, { t: "ruba", gap: d });
          } else { var w = W.finestra(x); if (!await W.aspetta(function () { return bott(w, /👍 Passo/); }, 14000)) no(x + " non può decidere"); if (d == null) bott(w, /👍 Passo/).click(); else { await tocca(w, d, L.length, g); bott(w, /Rubala: va qui/).click(); } }
          dec[x] = d == null ? "passo" : d;
        }
      }
      if (!await W.aspetta(function () { return vm(C).fase === "esito" && vm(C).n === n; }, 60000)) no("turno " + turni + ": niente risultato");
      var es = vm(C).esito, D = {}, b = ok ? bonus(an, Y) * molt : 0; D[chi] = (ok ? 100 : 0) * molt + b;
      altri.forEach(function (x) { var d = dec[x]; D[x] = typeof d !== "number" ? 0 : giusto(L, d, Y) ? (ok ? 0 : 100 * molt) : -50 * molt; });
      altri.forEach(function (x) { var q = VT[x], d = dec[x], pr = typeof d === "number" && ok && giusto(L, d, Y); if (!q || d == null || d === "niente" || pr) return;
        var g = d === "passo" ? ok : D[x] > 0; if (g) { q.g++; q[d === "passo" ? "s" : "n"]++; q.serie++; } else q.serie = 0; });
      NOMI.forEach(function (x) { PT[x] += D[x]; });
      vm(C).giocatori.forEach(function (q) { if (q.punti !== PT[q.nome]) no("turno " + turni + " (" + chi + " " + (ok ? "giusta" : "sbagliata") + ", " + JSON.stringify(dec) + "): " + q.nome + " ha " + q.punti + " invece di " + PT[q.nome]); });
      var dentro = vm(C).linea.length - L.length, ladri = altri.filter(function (x) { return D[x] > 0; }); if (dentro !== (ok || ladri.length ? 1 : 0)) no("la carta nella linea: " + dentro);
      var P = W.finestra("Paky"), G = W.finestra("Giulia");
      await W.aspetta(function () { return bott(P, /Avanti/); }, 30000);
      await uguali(P, "Paky", PT, "turno " + turni); await uguali(G, "Giulia", PT, "turno " + turni);
      var tP = esito(P), tG = esito(G), dd = molt > 1 ? " 🔥 ultima" : "";
      var FF = altri.filter(function (x) { return typeof dec[x] === "number" && D[x] <= 0; }).map(function (x) { return { nome: x, tipo: !ok ? "sbaglia" : giusto(L, dec[x], Y) ? "pari" : "ragione" }; });
      controllaRighe(tP, chi, FF, "turno " + turni + " Paky"); controllaRighe(tG, chi, FF, "turno " + turni + " Giulia");
      if (D[chi] && tG.indexOf("+" + 100 * molt) < 0) no("a Giulia il risultato non dice +" + 100 * molt + ": " + tG);
      segna(CASI, "GIOCA " + (sc ? "tempo scaduto" : ok ? "giusta" + (pari ? " (pari anno, posto " + (g === posti(L, Y, true)[0] ? "prima" : "dopo") + ")" : "") + (an == null ? "" : an === Y ? " + anno esatto" : " + anno a " + Math.abs(an - Y)) : "sbagliata") + dd, D[chi], tP);
      altri.forEach(function (x) { var d = dec[x]; if (d == null) return; segna(CASI, "RUBA " + (d === "passo" ? "passo" : d === "niente" ? "non decide" : (ok ? "ma chi gioca aveva ragione" + (giusto(L, d, Y) ? ", in un posto PARI ANNO (giusto anche lui)" : "") : giusto(L, d, Y) ? "e indovina" + (ladri.length > 1 ? " in due" : "") : "e sbaglia anche lui")) + dd, D[x], x === "Giulia" ? tG : ""); });
      var bA = bott(P, /Avanti/); if (bA) bA.click();
    }
    if (vm(C).fase !== "fine" || turni !== 24) no("finita a " + turni + " turni, fase " + vm(C).fase);
    classifica(C, PT); errori(); await W.aspetta(function () { return TR.Paky.n && TR.Giulia.n; }, 15000); W.__spiaProgressi = null;
    ["Paky", "Giulia"].forEach(function (x) { var a = TR[x], q = VT[x], s = [a.votiGiusti || 0, a.votiSiGiusti || 0, a.votiNoGiusti || 0, a.serieVotiOra].join(), t = [q.g, q.s, q.n, q.serie].join(); if (s !== t) no("trofei dei voti di " + x + ": " + s + " invece di " + t); });
    return "trofei dei voti giusti (" + JSON.stringify(VT) + "); 24 turni, punti uguali al conto su tutti i telefoni; tocchi " + TOCCHI + " (fuori posto " + FUORI + ", linea compatta " + COMP + ", al primo o ultimo posto " + BORDI + "); " + JSON.stringify(PT) + rapporto(CASI);
  }
  COPIONE.aggiungi("lpa", { nome: "Conto dei punti: online a turno", fai: function () { return turno(7).catch(function (e) { no(e.stack || e); }); } });
  COPIONE.aggiungi("lpa2", { nome: "Conto dei punti: online a turno, altri casi", fai: function () { return turno(4242); } });

  COPIONE.aggiungi("lpb", { nome: "Conto dei punti: online tutti insieme", fai: async function () {
    seme = 11; FUORI = TOCCHI = COMP = BORDI = 0;
    var C = await stanza(NOMI, function (f) { chip(f, /La stessa carta per tutti/); piu(f, 5); }), PT = { Paky: 0, Giulia: 0, Luca: 0 }, CASI = {}, carte = 0, kV = "", fino = Date.now() + 1100000;
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C); if (v.fase !== "tutti" || v.fase + v.n === kV) { await W.dorme(120); continue; }
      kV = v.fase + v.n; carte++;
      var Y = annoDi(v.carta.titolo), L = v.linea.slice(), n = v.n, molt = v.giro === v.carte ? 2 : 1, M = {}, ord = carte % 3 === 0 ? ["Giulia", "Paky", "Luca"] : carte % 3 === 1 ? ["Paky", "Luca", "Giulia"] : ["Luca", "Giulia", "Paky"];
      await W.dorme(2700);
      for (var i = 0; i < 3; i++) {
        var x = ord[i], l = posti(L, Y, caso() < 0.7); if (!l.length) l = posti(L, Y, true);
        if (carte === 4 && x === "Giulia") { M[x] = null; continue; }
        var g = uno([l[0], l[l.length - 1]]), ok = giusto(L, g, Y), an = ok ? uno([null, Y, Y + 1, Y - 1, Y + 2, Y + 5]) : null;
        if (an != null && (an < ANNI[0] || (g && an < L[g - 1].anno) || (g < L.length && an > L[g].anno))) an = Y;
        M[x] = { g: g, ok: ok, an: an, k: i };
        if (x === "Luca") manda(x, C, { t: "posa", gap: g, anno: an }); else await mette(W.finestra(x), g, L.length + 1, an);
        if (!await W.aspetta(function () { return (vm(C).hannoScelto || []).indexOf(idDi(C, x)) >= 0 || vm(C).fase === "tEsito"; }, 6000)) no(x + ": la scelta non arriva");
        await W.dorme(120);
      }
      if (!await W.aspetta(function () { return vm(C).fase === "tEsito" && vm(C).n === n; }, 45000)) no("niente risultato");
      var gi = NOMI.filter(function (x) { return M[x] && M[x].ok; }), vel = gi.slice().sort(function (a, b) { return M[a].k - M[b].k; })[0], piuV = Math.min.apply(null, gi.map(function (x) { return M[x].an == null ? 99 : Math.abs(M[x].an - Y); }).concat(99)), D = {};
      NOMI.forEach(function (x) { var m = M[x], d = m && m.ok && m.an != null ? Math.abs(m.an - Y) : null, bo = d != null && d === piuV ? bonus(m.an, Y) : 0;
        D[x] = m && m.ok ? (100 + (x === vel ? 50 : 0) + bo) * molt : 0; PT[x] += D[x];
        segna(CASI, (m == null ? "tempo scaduto" : !m.ok ? "sbagliata" : "giusta" + (x === vel ? " e più veloce" : "") + (d == null ? "" : d > 2 ? ", anno a " + d : bo ? ", anno " + (d ? "a " + d : "esatto") + " (il più vicino)" : ", anno a " + d + " ma un altro più vicino")) + (molt > 1 ? " 🔥 ultima" : ""), D[x]); });
      (vm(C).esitoT.risultati || []).forEach(function (r) { var nm = vm(C).giocatori.filter(function (q) { return q.id === r.id; })[0].nome; if (r.delta !== D[nm]) no("carta " + carte + ": " + nm + " +" + r.delta + " invece di +" + D[nm] + " " + JSON.stringify(M)); });
      vm(C).giocatori.forEach(function (q) { if (q.punti !== PT[q.nome]) no("carta " + carte + ": " + q.nome + " " + q.punti + " invece di " + PT[q.nome]); });
      var P = W.finestra("Paky"), G = W.finestra("Giulia");
      await W.aspetta(function () { return bott(P, /Avanti/) && bott(G, /Avanti/); }, 30000);
      await uguali(P, "Paky", PT, "carta " + carte); await uguali(G, "Giulia", PT, "carta " + carte);
      if (D.Giulia && esito(G).indexOf("Giusta! +" + D.Giulia) < 0) no("Giulia legge «" + esito(G) + "» invece di +" + D.Giulia);
      bott(P, /Avanti/).click(); bott(G, /Avanti/).click(); manda("Luca", C, { t: "avanti" });
    }
    if (carte !== 15) no("le carte sono " + carte + " (fase " + vm(C).fase + ")"); classifica(C, PT); errori();
    return "15 carte, tocchi " + TOCCHI + " (fuori " + FUORI + ", compatta " + COMP + ", ai bordi " + BORDI + "); " + JSON.stringify(PT) + rapporto(CASI);
  } });

  COPIONE.aggiungi("lpc", { nome: "Conto delle carte: online ognuno la sua linea", fai: async function () {
    seme = 23; FUORI = TOCCHI = COMP = BORDI = 0;
    var C = await stanza(NOMI, function (f, P) { chip(f, /Ognuno la sua linea/); var s = f.querySelector(".tl-vinci .sl"); s.value = "6"; s.dispatchEvent(new P.Event("input", { bubbles: true })); }), OK = {}, CASI = {}, carte = 0, kV = "", fino = Date.now() + 1000000;
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C); if (v.fase !== "lp" || v.fase + v.n === kV) { await W.dorme(120); continue; }
      kV = v.fase + v.n; carte++; var Y = annoDi(v.carta.titolo), n = v.n, att = {};
      for (var i = 0; i < 3; i++) {
        var q = v.giocatori.filter(function (z) { return z.nome === NOMI[i]; })[0]; if (q.fin || (v.spar && v.spar.ids.indexOf(q.id) < 0)) continue;
        var L = v.lin[q.id], l = posti(L, Y, caso() < 0.75); if (!l.length) l = posti(L, Y, true); var g = uno([l[0], l[l.length - 1]]), ok = giusto(L, g, Y); att[q.id] = ok;
        segna(CASI, ok ? "giusta" + (posti(L, Y, true).length > 1 ? " (pari anno)" : "") : "sbagliata", ok ? "+1 carta" : "0");
        OK[q.nome] = (OK[q.nome] || 0) + (ok ? 1 : 0);
        if (q.nome === "Luca") manda("Luca", C, { t: "posa", gap: g }); else await mette(W.finestra(q.nome), g, L.length + 1, null);
      }
      if (!await W.aspetta(function () { return vm(C).fase === "lEsito" && vm(C).n === n; }, 45000)) no("niente risultato");
      vm(C).esitoL.risultati.forEach(function (r) { if (r.giusto !== att[r.id]) no("carta " + carte + ": giusto " + r.giusto + " invece di " + att[r.id]); });
      vm(C).giocatori.forEach(function (q) { if ((q.ok || 0) !== (OK[q.nome] || 0)) no(q.nome + " ha " + q.ok + " carte invece di " + OK[q.nome]); });
      ["Paky", "Giulia"].forEach(function () {}); await W.aspetta(function () { return bott(W.finestra("Paky"), /Avanti/) || vm(C).n !== n || vm(C).fase === "fine"; }, 40000);
      ["Paky", "Giulia"].forEach(function (x) { var a = alto(W.finestra(x)); vm(C).giocatori.forEach(function (q) { if (vm(C).n === n && !q.fin && a[q.nome] !== Math.min(6, OK[q.nome] || 0)) no("in alto da " + x + ": " + q.nome + " " + a[q.nome] + " invece di " + OK[q.nome]); }); });
      ["Paky", "Giulia"].forEach(function (x) { var b = bott(W.finestra(x), /Avanti/); if (b) b.click(); }); try { manda("Luca", C, { t: "avanti" }); } catch (e) {}
    }
    if (vm(C).fase !== "fine") no("non finisce"); errori();
    return carte + " carte, tocchi " + TOCCHI + " (fuori " + FUORI + ", compatta " + COMP + ", ai bordi " + BORDI + "); " + JSON.stringify(OK) + "; " + (vm(C).classifica || []).map(function (r) { return r.pos + "° " + r.nome; }).join(", ") + rapporto(CASI);
  } });

  // ---- stesso telefono ----
  async function locale(modo) {
    seme = modo.seme; FUORI = TOCCHI = COMP = BORDI = 0;
    var P = await W.apriTel("Paky", { x: 0 }), fr = document.getElementById("tel-Paky"), t0 = await W.aspetta(function () { return A.tessera(P, "La Linea del Tempo"); }, 6000);
    if (!t0) no("non trovo la tessera"); t0.click(); await W.dorme(500); W.clicca(P, /Su questo telefono/, ".modo-grande");
    if (!await W.aspetta(function () { return P.document.querySelector(".stepper") || P.document.querySelector(".sala-riga input"); }, 8000)) no("niente preparazione («" + T(P).slice(0, 200) + "»)");
    if (P.document.querySelector(".sala-riga input")) no("schermata vecchia");
    return P;
  }
  W.__lpLocale = locale;
  async function partitaTel(o) {
    var P = await o.apri(), PT = { Paky: 0, Giulia: 0, Luca: 0 }, CASI = {}, turni = 0, cur = null, fino = Date.now() + 900000, kE = "";
    function st() { var s = P.document.querySelector(".st-sch-in .tl-stato"); return s ? s.textContent : ""; }
    function linea() { return [].map.call(P.document.querySelectorAll(".st-sch-in .tl-asse > .tl-ev:not(.tent) .anno"), function (a) { var t = a.textContent; return { anno: (/a\.C\./.test(t) ? -1 : 1) * parseInt(t.replace(/\./g, ""), 10) }; }); }
    while (Date.now() < fino) {
      if (/Classifica finale/.test(T(P))) break;
      if (W.clicca(P, /📱 Sono /)) { await W.dorme(250); continue; }
      var av = bott(P, /La classifica ▶|Avanti ▶|Prossima carta ▶/);
      if (av && !/Nessuno la ruba/.test(av.textContent)) {
        var tx = esito(P); if (!tx || (o.dopo && !cur)) { await W.dorme(200); continue; }   // (il tasto che se ne va)
        if (o.dopo) await o.dopo(P, tx, cur, PT, CASI); cur = null; av = bott(P, /La classifica ▶|Avanti ▶|Prossima carta ▶/); if (av) av.click(); await W.dorme(300); continue;
      }
      var m = /Tocca a te, (\S+)!/.exec(st()), mano = P.document.querySelector(".st-sch-in .tl-mano .tit");
      if (m && mano && P.document.querySelector(".st-sch-in .tl-slot") && o.nuova(cur, m[1], mano.textContent)) { cur = await o.gioca(P, m[1], mano.textContent, linea(), cur, PT, CASI, ++turni, /doppio/.test(st())); continue; }
      if (o.ruba && cur && await o.ruba(P, st(), cur, CASI)) continue;
      await W.dorme(200);
    }
    if (!/Classifica finale/.test(T(P))) no("non finisce («" + T(P).slice(0, 160) + "»)");
    var fine = {}; [].forEach.call(P.document.querySelectorAll(".tl-gradino, .tl-riga"), function (r) { var a = r.querySelector(".nm"), b = r.querySelector(".pt"); if (a && b) fine[a.textContent] = num(b.textContent); });
    NOMI.forEach(function (n) { if (fine[n] !== (o.max ? Math.min(o.max, PT[n]) : PT[n])) no("classifica: " + n + " " + fine[n] + " invece di " + PT[n]); });
    errori(); return turni + " giocate, tocchi " + TOCCHI + " (fuori " + FUORI + ", compatta " + COMP + ", ai bordi " + BORDI + "); " + JSON.stringify(fine) + rapporto(CASI);
  }
  function telTurno(unoAllaVolta, s) {
    return { apri: function () { return W.__lpApri(s, function (d) { piu(d, 1); if (unoAllaVolta) chip(d, /Uno alla volta/); }); },
      nuova: function (cur, chi, tit) { return !cur; },
      gioca: async function (P, chi, tit, L, cur, PT, CASI, n, dop) {
        var Y = annoDi(tit), l = posti(L, Y, caso() < 0.5), sc = n === 4; if (!l.length) l = posti(L, Y, true);
        var g = uno([l[0], l[l.length - 1]]), ok = giusto(L, g, Y), an = ok ? uno([null, Y, Y + 1, Y - 2, Y]) : null; if (an != null && (an < ANNI[0] || (g && an < L[g - 1].anno) || (g < L.length && an > L[g].anno))) an = Y;
        if (sc) { if (!await W.aspetta(function () { return /Tempo scaduto/.test(esito(P)); }, 45000)) no("il tempo non scade"); g = null; ok = false; an = null; } else await mette(P, g, L.length + 1, an);
        var c = { chi: chi, Y: Y, L: L, g: g, ok: ok, an: an, dec: {}, m: dop ? 2 : 1, sc: sc }; return c; },
      ruba: async function (P, st, c, CASI) {
        var altri = NOMI.filter(function (x) { return x !== c.chi; });
        function pesca() { var b = posti(c.L, c.Y, true, c.g), m = posti(c.L, c.Y, false, c.g), x = caso(); return x < 0.45 && b.length ? uno(b) : x < 0.75 && m.length ? uno(m) : null; }
        if (unoAllaVolta) {
          var m = /(\S+), la rubi\?/.exec(st); if (!m || m[1] in c.dec || !bott(P, /👍 Passo/)) return false;
          var nn = controllaNota(P, c.chi); if (nn) await foto("Paky", "uno-nota");
          var d = pesca(); if (d == null) bott(P, /👍 Passo/).click(); else { await tocca(P, d, c.L.length, c.g); bott(P, /Rubala: va qui/).click(); }
          c.dec[m[1]] = d; await W.dorme(300); return true;
        }
        if (c.fatto || !/La rubate\?/.test(st) || !P.document.querySelector(".tl-gvoto")) return false;
        var nt = controllaNota(P, c.chi); if (nt) await foto("Paky", "tutti-nota");
        for (var i = 0; i < 2; i++) { var q = pesca(); c.dec[altri[i]] = q; if (q == null) continue;
          var a = [].find.call(P.document.querySelectorAll(".tl-gvoto .tl-gv"), function (b) { return b.querySelector(".nm").textContent === altri[i]; }); a.click(); await W.dorme(100); await tocca(P, q, c.L.length, c.g); }
        c.fatto = true; bott(P, /Nessuno la ruba|Fatto/).click(); await W.dorme(300); return true; },
      dopo: async function (P, tx, c, PT, CASI) {
        if (!c) no("risultato senza giocata: " + tx);
        var dd = c.m > 1 ? " 🔥 ultima" : "", D = (c.ok ? 100 + bonus(c.an, c.Y) : 0) * c.m; PT[c.chi] += D;
        segna(CASI, "GIOCA " + (c.sc ? "tempo scaduto" : c.ok ? "giusta" + (posti(c.L, c.Y, true).length > 1 ? " (pari anno)" : "") + (c.an == null ? "" : " + anno a " + Math.abs(c.an - c.Y)) : "sbagliata") + dd, D, tx);
        Object.keys(c.dec).forEach(function (x) { var d = c.dec[x], q = d == null ? 0 : giusto(c.L, d, c.Y) ? (c.ok ? 0 : 100 * c.m) : -50 * c.m; PT[x] += q;
          segna(CASI, "RUBA " + (d == null ? "passo" : c.ok ? "ma chi gioca aveva ragione" + (giusto(c.L, d, c.Y) ? ", PARI ANNO" : "") : q > 0 ? "e indovina" : "e sbaglia anche lui") + dd, q, tx); });
        var FL = Object.keys(c.dec).filter(function (x) { var d = c.dec[x]; return d != null && !(!c.ok && giusto(c.L, d, c.Y)); }).map(function (x) { return { nome: x, tipo: !c.ok ? "sbaglia" : giusto(c.L, c.dec[x], c.Y) ? "pari" : "ragione" }; });
        controllaRighe(esito(P), c.chi, FL, c.chi);
        if (FL.length) await foto("Paky", (unoAllaVolta ? "uno" : "tutti") + "-" + FL.map(function (x) { return x.tipo; }).join("-"));
        await uguali(P, "tutti", PT, "a" + c.an + " g" + c.g + "/" + c.L.map(function (e) { return e.anno; }) + " «" + esito(P).slice(0, 110) + "» ").catch(function (e) { console.log("PUNTI " + e.message); BR.log.push(e.message); W.__lpMale = (W.__lpMale || "") + e.message; no(e.message); }); } };
  }
  // apre «Su questo telefono» in tre: usa «Prepariamo la partita» così com'è (i nomi li mette dal suo foglio)
  W.__lpApri = async function (s, regole) {
    seme = s; FUORI = TOCCHI = COMP = BORDI = 0;
    var P = await W.apriTel("Paky", { x: 0 }), t0 = await W.aspetta(function () { return A.tessera(P, "La Linea del Tempo"); }, 6000); if (!t0) no("non trovo la tessera");
    t0.click(); await W.dorme(500); if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) no("niente «Su questo telefono»");
    if (await W.aspetta(function () { return P.document.querySelector(".sala-riga input"); }, 4000)) {
      while (P.document.querySelectorAll(".sala-riga input").length < 3) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
      [].forEach.call(P.document.querySelectorAll(".sala-riga input"), function (c, k) { c.value = NOMI[k]; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    }
    for (var k = 0; k < 6; k++) {
      var step = P.document.querySelector(".stepper");
      if (step) { mazzo(P); regole(P.document, P); await W.dorme(150); }
      var b = [].find.call(P.document.querySelectorAll(".schermata .piede button"), function (x) { return /Avanti|Comincia|Gioca|Inizia|Pronti|▶/.test(x.textContent) && !x.disabled; }); if (!b) break; b.click(); await W.dorme(500); if (step) break;
    }
    var f = document.getElementById("tel-Paky"); f.style.width = "360px"; f.style.height = "640px"; P.dispatchEvent(new P.Event("resize"));
    return P;
  };
  COPIONE.aggiungi("lpd", { nome: "Conto dei punti: stesso telefono, si ruba tutti insieme", fai: function () { return partitaTel(telTurno(false, 31)); } });
  COPIONE.aggiungi("lpe", { nome: "Conto dei punti: stesso telefono, si ruba uno alla volta", fai: function () { return partitaTel(telTurno(true, 77)); } });
  COPIONE.aggiungi("lpl", { nome: "Conto delle carte: stesso telefono, ognuno la sua linea", fai: function () {
    return partitaTel({ max: 5, apri: function () { return W.__lpApri(55, function (d, P) { chip(d, /Ognuno la sua linea/); var s = d.querySelector(".tl-vinci .sl"); s.value = "5"; s.dispatchEvent(new P.Event("input", { bubbles: true })); }); },
      nuova: function (cur, chi, tit) { return !cur || cur.k !== chi + tit; },
      gioca: async function (P, chi, tit, L, cur, PT, CASI) { var Y = annoDi(tit), l = posti(L, Y, caso() < 0.75); if (!l.length) l = posti(L, Y, true); var g = uno([l[0], l[l.length - 1]]), ok = giusto(L, g, Y);
        await mette(P, g, L.length + 1, null); PT[chi] += ok ? 1 : 0; segna(CASI, ok ? "giusta" + (posti(L, Y, true).length > 1 ? " (pari anno)" : "") : "sbagliata", ok ? "+1 carta" : "0"); await W.dorme(200); return { k: chi + tit }; } });
  } });

  // ---- la rete e i momenti stretti ----
  async function finoA(C, chi, fn) {   // si va avanti finché tocca a «chi»: gli altri mettono sbagliata e passano
    var fino = Date.now() + 200000, kV = "";
    while (Date.now() < fino) {
      var v = vm(C), k = v.fase + v.n;
      if (v.fase === "turno" && v.turnoNome === chi) return v;
      if (k !== kV) { if (v.fase === "turno") { kV = k; var Y = annoDi(v.carta.titolo), l = posti(v.linea, Y, false), g = l.length ? l[0] : 0;
          if (v.turnoNome === "Paky") await mette(W.finestra("Paky"), g, v.linea.length + 1, null); else manda(v.turnoNome, C, { t: "scelta", gap: g }); }
        else if (v.fase === "votazione") { kV = k; NOMI.forEach(function (n) { if (n !== v.turnoNome && n !== "Paky" && W.reteDi(n)) manda(n, C, { t: "ruba", gap: null }); }); if (v.turnoNome !== "Paky") { await W.aspetta(function () { return bott(W.finestra("Paky"), /👍 Passo/); }, 12000); var b = bott(W.finestra("Paky"), /👍 Passo/); if (b) b.click(); } }
        else if (v.fase === "esito") { var a = bott(W.finestra("Paky"), /Avanti/); if (a) { kV = k; a.click(); } } }
      await W.dorme(150);
    }
    no("non arriva il turno di " + chi);
  }
  function punti(C, n) { return vm(C).giocatori.filter(function (g) { return g.nome === n; })[0].punti; }
  COPIONE.aggiungi("lpg1", { nome: "La mossa giusta di Giulia si perde una volta in rete", fai: async function () {
    seme = 5; var C = await stanza(NOMI, function (f) { piu(f, -2); }), v = await finoA(C, "Giulia"), persi = 0, Y = annoDi(v.carta.titolo);
    W.viviDi("Giulia").forEach(function (c) { var pb = c.publish; c.publish = function (t, p) { if (!persi && /"t":"scelta"/.test(String(p))) { persi++; return this; } return pb.apply(this, arguments); }; });
    await mette(W.finestra("Giulia"), posti(v.linea, Y, true)[0], v.linea.length + 1, null, true);
    await W.aspetta(function () { return vm(C).fase !== "turno"; }, 45000);
    var f = vm(C).fase; if (!persi) no("il messaggio non si è perso"); if (f !== "votazione") no("ha messo giusto ma risulta: " + (vm(C).esito && vm(C).esito.scaduto ? "Tempo scaduto, 0 punti" : f));
    return "persa una volta, ripetuta e contata";
  } });
  COPIONE.aggiungi("lpg2", { nome: "La mossa giusta toccata prima della fine del tempo arriva un attimo dopo", fai: async function () {
    seme = 5; var C = await stanza(NOMI, function (f) { piu(f, -2); }), v = await finoA(C, "Giulia"), t0 = Date.now(), Y = annoDi(v.carta.titolo), G = W.finestra("Giulia"), fine = t0 + v.resta, n = v.n;
    await tocca(G, posti(v.linea, Y, true)[0], v.linea.length + 1);
    await W.aspetta(function () { return Date.now() >= fine - 1500; }, 60000, 20);
    var rit = W.BR.ritardo; W.BR.ritardo = 600; var iv = await W.aspetta(function () { return Date.now() >= fine - 250; }, 4000, 5); void iv;
    var tocco = Date.now(), b = bott(G, /Mettila qui/); if (!b) { W.BR.ritardo = rit; no("il tasto non c'è più a " + (fine - tocco) + " ms dalla fine"); } b.click();
    await W.aspetta(function () { return vm(C).fase !== "turno"; }, 15000); W.BR.ritardo = rit;
    if (vm(C).fase !== "votazione") no("toccata " + (fine - tocco) + " ms prima della fine, giusta, ma risulta «Tempo scaduto», 0 punti"); return "toccata " + (fine - tocco) + " ms prima della fine: vale (n " + n + ")";
  } });
  COPIONE.aggiungi("lpg3", { nome: "Luca ruba giusto e poi esce prima del risultato", fai: async function () {
    seme = 5; var C = await stanza(NOMI, function (f) { piu(f, -2); }), v = await finoA(C, "Giulia"), Y = annoDi(v.carta.titolo), l = posti(v.linea, Y, false), n = v.n;
    if (!l.length) no("nessun posto sbagliato"); await mette(W.finestra("Giulia"), l[0], v.linea.length + 1, null);
    if (!await W.aspetta(function () { return vm(C).fase === "votazione"; }, 8000)) no("niente furto"); var p0 = punti(C, "Luca");
    manda("Luca", C, { t: "ruba", gap: posti(v.linea, Y, true)[0] }); await W.dorme(400); W.reteDi("Luca").chiudi(); await W.dorme(500);
    await W.aspetta(function () { return bott(W.finestra("Paky"), /👍 Passo/); }, 12000); bott(W.finestra("Paky"), /👍 Passo/).click();
    if (!await W.aspetta(function () { return vm(C).fase === "esito" && vm(C).n === n; }, 40000)) no("niente risultato");
    if (punti(C, "Luca") !== p0 + 100) no("aveva rubato nel posto giusto ma prende " + (punti(C, "Luca") - p0)); return "+100 anche se è uscito";
  } });
  COPIONE.aggiungi("lpg4", { nome: "«Cambia carta» e subito il posto della carta vecchia", fai: async function () {
    seme = 5; var C = await stanza(NOMI, function (f) { piu(f, -2); }), v = await finoA(C, "Giulia"), G = W.finestra("Giulia"), Y = annoDi(v.carta.titolo), tit = v.carta.titolo;
    await tocca(G, posti(v.linea, Y, true)[0], v.linea.length + 1); var c = [].find.call(G.document.querySelectorAll(".st-sch-in button"), function (b) { return /Cambia/.test(b.textContent + (b.getAttribute("aria-label") || "")); }); if (!c) no("manca «Cambia carta»");
    c.click(); var b = bott(G, /Mettila qui/); if (b) b.click(); await W.dorme(1500);
    if (vm(C).carta.titolo === tit) no("la carta non è cambiata"); if (vm(C).fase !== "turno") no("il posto scelto per la carta vecchia è valso per quella nuova, mai vista (" + vm(C).fase + ")");
    // e sulla carta nuova si mette normalmente, col suo punteggio
    var v2 = vm(C), Y2 = annoDi(v2.carta.titolo), g2 = posti(v2.linea, Y2, true)[0]; await W.dorme(2500); await mette(G, g2, v2.linea.length + 1, null);
    if (!await W.aspetta(function () { return vm(C).fase === "votazione"; }, 8000) || vm(C).scelta !== g2) no("sulla carta nuova la mossa non vale (" + vm(C).fase + ")");
    return "il posto della carta vecchia non vale per la nuova, e sulla nuova si mette bene";
  } });
  COPIONE.aggiungi("lpg5", { nome: "Chi ospita sparisce appena dopo il risultato: i punti restano", fai: async function () {
    seme = 5; W.__sgSubentroMs = 1500; var C = await stanza(NOMI, function (f) { piu(f, -2); }); NOMI.forEach(function (n) { W.finestra(n).__sgSubentroMs = 1500; });
    var v = await finoA(C, "Giulia"), Y = annoDi(v.carta.titolo); await W.dorme(1500);
    await mette(W.finestra("Giulia"), posti(v.linea, Y, true)[0], v.linea.length + 1, null); await W.aspetta(function () { return vm(C).fase === "votazione"; }, 8000);
    manda("Luca", C, { t: "ruba", gap: null }); await W.aspetta(function () { return bott(W.finestra("Paky"), /👍 Passo/); }, 12000); bott(W.finestra("Paky"), /👍 Passo/).click();
    if (!await W.aspetta(function () { return vm(C).fase === "esito"; }, 8000)) no("niente risultato"); await W.dorme(60);
    var p = punti(C, "Giulia"); W.congela("Paky"); W.spegni("Paky");
    if (!await W.aspetta(function () { return (W.statoStanza(C) || {})._g >= 2 && vm(C).giocatori; }, 40000)) no("nessuno prende il posto");
    await W.dorme(500); if (punti(C, "Giulia") !== p) no("Giulia aveva " + p + " punti, quando la partita passa a un altro ne ha " + punti(C, "Giulia")); return "Giulia " + p + " punti prima e dopo";
  } });
  // lpf: online coi nomi lunghi (16 lettere): la riga sotto i tasti e le righe del risultato, controllate e fotografate (con prezzo/difetti/foto.js)
  COPIONE.aggiungi("lpf", { nome: "Le scritte del furto online, coi nomi lunghi", fai: async function () {
    var o = W.__pfOpz || {}, B = o.corti ? "Giulia" : "Massimilianovich", Q = "Paky", nomi = [Q, B, "Luca"], fatte = {}, righe = [], kV = "", fino = Date.now() + 600000, giro = 0;
    seme = 5; RIGHE = 0; FOTO = {}; var C = await stanza(nomi, function (f) { piu(f, 4); }), P = W.finestra(Q), G = W.finestra(B);
    nomi.forEach(function (n, i) { var f = document.getElementById("tel-" + n); f.style.transform = "none"; f.style.left = i * 400 + "px"; f.style.top = "0px"; });
    while (Date.now() < fino && !(fatte.ragione && fatte.sbaglia && fatte.pari && fatte.nota && fatte.notaP)) {
      var v = vm(C), k = v.fase + v.n; if (k === kV) { await W.dorme(150); continue; }
      if (v.fase === "turno") { kV = k; giro++; var Y = annoDi(v.carta.titolo), l = posti(v.linea, Y, !(fatte.ragione && !fatte.sbaglia)); if (!l.length) l = posti(v.linea, Y, true); await W.dorme(800);
        if (v.turnoNome === "Luca") manda("Luca", C, { t: "scelta", gap: l[0] }); else await mette(W.finestra(v.turnoNome), l[0], v.linea.length + 1, null); }
      else if (v.fase === "votazione") { kV = k; var Y2 = annoDi(v.carta.titolo), ok = giusto(v.linea, v.scelta, Y2), F = [], chi = v.turnoNome;
        for (var i = 0; i < 3; i++) { var x = nomi[i]; if (x === chi) continue;
          var male = posti(v.linea, Y2, false, v.scelta), pari = ok ? posti(v.linea, Y2, true, v.scelta) : [], d = x === "Luca" && giro % 2 ? null : !fatte.pari && fatte.ragione && pari.length ? pari[0] : male.length ? male[0] : null;
          if (x === "Luca") manda(x, C, { t: "ruba", gap: d });
          else { var w = W.finestra(x); if (!await W.aspetta(function () { return bott(w, /👍 Passo/); }, 14000)) no(x + " non può decidere"); await W.dorme(500);
            var nr = controllaNota(w, chi); if (nr) { righe.push(chi + " " + nr); fatte[x === Q ? "notaP" : "nota"] = 1; await foto(x, "online-nota-" + x); }
            if (d == null) bott(w, /👍 Passo/).click(); else { await tocca(w, d, v.linea.length, v.scelta); bott(w, /Rubala: va qui/).click(); } }
          if (d != null) F.push({ nome: x, tipo: !ok ? "sbaglia" : giusto(v.linea, d, Y2) ? "pari" : "ragione" }); }
        if (!await W.aspetta(function () { return vm(C).fase === "esito"; }, 25000)) no("niente risultato"); await W.dorme(9000);
        if (F.length) { controllaRighe(esito(G), chi, F, "online");
          var e = G.document.querySelector(".st-sch-in .tl-esito").getBoundingClientRect(); if (e.bottom > G.innerHeight || e.top < 0) no("il risultato esce dallo schermo");
          await foto(B, "online-" + F.map(function (q) { return q.tipo; }).join("-")); F.forEach(function (q) { fatte[q.tipo] = 1; }); } }
      else if (v.fase === "esito") { var a = bott(P, /Avanti/) || bott(G, /Avanti/); if (a) { kV = k; a.click(); } else { if (v.turnoNome === "Luca") { try { manda("Luca", C, { t: "avanti" }); } catch (z) {} } await W.dorme(200); } }
      else if (v.fase === "fine") break; else await W.dorme(150);
    }
    ["ragione", "sbaglia", "nota"].forEach(function (q) { if (!fatte[q]) no("non è capitato: " + q); }); errori();
    return "scritte giuste (" + RIGHE + "), righe della nota: " + righe.join(", ") + "; visti " + Object.keys(fatte).join(", ");
  } });
  // lpf8: in 8 a 360x640, sbagliano tutti: la riga più lunga che può capitare ci sta
  COPIONE.aggiungi("lpf8", { nome: "Le scritte del furto in 8, sbagliano tutti", fai: async function () {
    var nomi = ["Paky", "Giulia", "Luca", "Marco", "Beatrice", "Nino", "Sara", "Teo"]; seme = 5; FOTO = {}; RIGHE = 0;
    var C = await stanza(nomi, function (f) { piu(f, 1); }), P = W.finestra("Paky"), fino = Date.now() + 300000, kV = "", dette = [];
    nomi.forEach(function (n, i) { var f = document.getElementById("tel-" + n); f.style.transform = "none"; f.style.left = i * 400 + "px"; f.style.top = "0px"; });
    while (Date.now() < fino && dette.length < 2) {
      var v = vm(C), k = v.fase + v.n; if (k === kV) { await W.dorme(150); continue; }
      if (v.fase === "turno") { kV = k; await W.dorme(600); var Y = annoDi(v.carta.titolo), l = posti(v.linea, Y, false); if (!l.length) l = posti(v.linea, Y, true); if (dette.length === 1) l = posti(v.linea, Y, true);
        if (v.turnoNome === "Paky") await mette(P, l[0], v.linea.length + 1, null); else manda(v.turnoNome, C, { t: "scelta", gap: l[0] }); }
      else if (v.fase === "votazione") { kV = k; var Y2 = annoDi(v.carta.titolo), ok = giusto(v.linea, v.scelta, Y2), m = posti(v.linea, Y2, false, v.scelta), F = nomi.filter(function (x) { return x !== v.turnoNome && m.length; });
        for (var i = 0; i < 8; i++) if (nomi[i] !== v.turnoNome) { if (nomi[i] === "Paky") { await W.aspetta(function () { return bott(P, /👍 Passo/); }, 14000); if (m.length) { await tocca(P, m[0], v.linea.length, v.scelta); bott(P, /Rubala: va qui/).click(); } else bott(P, /👍 Passo/).click(); } else manda(nomi[i], C, { t: "ruba", gap: m.length ? m[0] : null }); }
        if (!await W.aspetta(function () { return vm(C).fase === "esito"; }, 25000)) no("niente risultato"); if (F.length > 5 && !await W.aspetta(function () { return ["Paky", "Giulia"].every(function (x) { var z = W.finestra(x).document.querySelector(".tl-righe li.no"); return z && z.getBoundingClientRect().height > 10; }); }, 25000)) no("la riga del furto non compare: " + JSON.stringify(vm(C).esito).slice(0, 300)); await W.dorme(2500);
        if (F.length > 5) { ["Paky", "Giulia"].forEach(function (x) { var w = W.finestra(x), e = w.document.querySelector(".st-sch-in .tl-esito"), b = w.document.querySelector(".st-sch-in"), li = w.document.querySelector(".tl-righe li.no"), r = li.getBoundingClientRect(), q = b.getBoundingClientRect(), bar = [].filter.call(w.document.querySelectorAll(".st-barra > *"), function (z) { return z.getClientRects().length; }).map(function (z) { return z.getBoundingClientRect().top; });
            if (!(ok ? /aveva ragione/ : /anche i loro posti erano sbagliati/).test(li.textContent)) no(x + " legge «" + li.textContent + "»");
            if (r.bottom > Math.min.apply(null, bar.concat(w.innerHeight)) || r.bottom > q.bottom + 1) no(x + ": la riga finisce a " + Math.round(r.bottom) + ", lo schermo del gioco a " + Math.round(q.bottom));
            dette.last = Math.round(r.height) + " px, fondo " + Math.round(r.bottom) + " su " + Math.round(q.bottom) + ", scorre " + (b.scrollHeight - b.clientHeight); void e; });
          dette.push(dette.last); await foto("Giulia", "otto-" + (ok ? "ragione" : "sbaglia")); } }
      else if (v.fase === "esito") { var a = bott(P, /Avanti/); if (a) { kV = k; a.click(); } else { if (v.turnoNome !== "Paky") try { manda(v.turnoNome, C, { t: "avanti" }); } catch (z) {} await W.dorme(200); } }
      else await W.dorme(150);
    }
    if (dette.length < 2) no("non è capitato"); errori(); return dette.join(" | ");
  } });
})();
