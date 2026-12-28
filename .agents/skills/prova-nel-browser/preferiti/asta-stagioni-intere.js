// 📅 LE STAGIONI PASSATE FINO AL PODIO (27 dic 2026, per l'apertura a tutti: il proprietario «aprire prima le stagioni passate»)
// Le stagioni sono aperte a tutti (ANNI_A_TUTTI di js/games/asta.js, dalla sera del 27 dic 2026): lancio acceso, profili normali.
// Uso: prova.js --porta <p> --carica preferiti/asta.js,preferiti/asta-stagioni-intere.js --prova si1,si2,si3,si4,si5,si6 --opz '{"stagione":"2015-16"}' --veloce 3 --timeout 1500
// si1 Online: Paky ospita quell'anno, entrano Giulia, Luca e un OSPITE nuovo (Nina); saletta (l'anno si legge), asta, scambi, giornata, podio su tutti.
// si2 Sullo stesso telefono in 3, dalle regole (l'anno si sceglie toccandolo) al podio.
// si3 «Gioca coi Bot» con quell'anno fino al podio: i Bot comprano tutti, quanto spendono.
// si4 «Trova la partita» con la regola ricordata di un anno passato: si gioca sempre quest'anno, coi personaggi.
// si6 Due amici con un anno passato toccano «Cercate altri allenatori»: quest'anno; tornati in saletta le regole sono le loro.
// si5 Tutte le 11 stagioni sullo stesso telefono, una dietro l'altra nella stessa pagina: la carta, la figurina e la scritta dell'anno, senza errori.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no; delete W.__SG_ANNI_A_TUTTI;
  var foto = async function (n, f) { if (W.scatta) try { await W.scatta(n, f); } catch (e) {} };
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vis(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && vis(b); })[0] || null; }
  function listone(w, st) { var S = w.SG_FANTA_STAGIONI[st], o = {}; ["P", "D", "C", "A"].forEach(function (r) { ["A", "B", "C"].forEach(function (g) { (S.CALCIATORI[r][g] || []).forEach(function (k) { o[k] = r; }); }); }); return o; }
  function chiave(c) { return c.nome + " (" + c.squadra + ")"; }
  function quante(w) { return qa(w, ".st-gradini").length; }
  // va avanti da sola nelle schermate dopo l'asta: ⏩, Salta, Avanti
  function spingi(w) {
    var b = q(w, ".st-bar-vel"); if (b && !b.classList.contains("on")) b.click();
    if (q(w, ".st-rivela")) W.clicca(w, /Salta/);
    var a = bott(w, ".st-pag.on .st-pag-av", /Avanti/); if (a && !a.__t) { a.__t = 1; a.click(); }
  }
  async function fino(che, cond, ms, passo) { var f = Date.now() + ms; while (Date.now() < f) { if (cond()) return true; passo && passo(); await W.dorme(300); } no(che); }
  function err() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" | ")); }

  COPIONE.aggiungi("si1", { nome: "Stagione passata online in 4 (con un ospite nuovo) fino al podio", fai: async function (opz) {
    var LOG = []; W.__spiaProgressi = function (nome, a) { if (a[1] === "astafanta") { var o = {}; [].slice.call(a[2] || []).forEach(function (k) { o[k[0]] = k[1]; }); LOG.push({ nome: nome, inc: o }); } };
    var ST = opz && opz.stagione || "2019-20", x = [], IMP = { formato: "fanta", stagione: ST, scambi: true };
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = IMP; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    var nomi = ["Paky", "Giulia", "Luca", "Nina"];
    for (var i = 1; i < 4; i++) await W.apriTel(nomi[i], Object.assign({ hash: "gioco=astafanta&stanza=" + C, x: 185 * i }, i === 3 ? { profilo: false } : {}));
    var N = W.finestra("Nina"); await fino("l'ospite non entra (" + (vm(C).giocatori || []).length + ")", function () { return (vm(C).giocatori || []).length === 4; }, 40000, function () { var g = q(N, ".bp-gioca"); if (g && !g.__t) { g.__t = 1; g.click(); } });
    if (vm(C).stagione !== ST) no("in saletta la stagione è " + vm(C).stagione);
    await W.dorme(1200); await foto("Nina", ST + "-saletta-ospite"); await foto("Paky", ST + "-saletta");
    nomi.forEach(function (n) { if (W.finestra(n).document.body.textContent.indexOf(ST) < 0) x.push("⚠️ in saletta " + n + " non legge «" + ST + "»"); });
    W.clicca(P, /Comincia/); await fino("la partita non comincia", function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 20000);
    var K = listone(P, ST), viste = {}, carte = {}, spese = 0; W.__carta = 0;
    await fino("l'asta non finisce (" + vm(C).fase + ")", function () { return vm(C).fase === "fine"; }, 600000, function () {
      var v = vm(C), a = v.asta; if (/scambi|mercato/.test(v.fase)) { if (!W.clicca(P, /Iniziamo/)) W.clicca(P, /Inizia la giornata|Si gioca/); return; }
      if (v.fase !== "asta" || !a) return; var h = a.nCarta + "|" + a.offerta + "|" + a.leaderId; if (viste[h]) return; viste[h] = 1; if (a.carta) carte[chiave(a.carta)] = 1;
      if (++W.__carta === 3) nomi.forEach(function (n) { if (!q(W.finestra(n), ".as-stagione")) no("su " + n + " manca la scritta dell'anno"); });
      var el = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; });
      function manda(id, nome, m) { if (nome === "Paky") { var b = bott(P, ".st-piede .btn", m.t === "passa" ? /^Passo$/ : /Lo prendo a/); if (b) b.click(); } else { var tel = nomi.filter(function (n) { return n !== "Paky" && A.mioId(n) === id; })[0], r = tel && W.reteDi(tel); if (r) r.invia(m); else delete viste[h]; } }
      if (!a.leaderId) { var pr = el.filter(function (g) { return g.max >= a.offerta; })[0]; if (pr) manda(pr.id, pr.nome, { t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta }); }
      else el.forEach(function (g) { if (g.id !== a.leaderId) manda(g.id, g.nome, { t: "passa", n: a.nCarta }); });
    });
    Object.keys(carte).forEach(function (k) { if (!K[k]) no(k + " non è della " + ST); });
    // su OGNI telefono i dati in uso sono quelli dell'anno: calciatori, numeri di maglia, squadre (maglie), chi è ogni calciatore (la faccia)
    var rose = 0; nomi.forEach(function (n) {
      var w = W.finestra(n), S = w.SG_FANTA_STAGIONI[ST]; ["CALCIATORI", "QUOTAZIONI", "NUMERI", "SQUADRE", "IDS"].forEach(function (d) { if (S[d] && w["SG_FANTA_" + d] !== S[d]) no("su " + n + " " + d + " non è della " + ST); });
      (vm(C).classifica || vm(C).giocatori || []).forEach(function (g) { (g.kit || []).forEach(function (c) { rose++; var k = chiave(c), sq = S.SQUADRE; if (!K[k]) no("nella rosa di " + g.nome + " " + k + " non è della " + ST);
        if (S.NUMERI && S.NUMERI[k] == null) no(k + " senza numero di maglia"); if (S.IDS && S.IDS[k] == null && !(S.IDS[c.nome] != null)) x.push("⚠️ " + k + " senza numero per la faccia"); }); });
    });
    if (!rose) x.push("⚠️ rose non controllate");
    var ultima = 0; await fino("il podio non arriva su tutti", function () { return nomi.every(function (n) { return quante(W.finestra(n)) > 0; }); }, 900000, function () { nomi.forEach(function (n) { spingi(W.finestra(n)); }); if (!ultima && q(P, ".st-gio-riga")) { ultima = 1; foto("Paky", ST + "-giornata"); } });
    await W.dorme(1500); await foto("Nina", ST + "-podio-ospite"); await foto("Paky", ST + "-podio"); err();
    var cl = vm(C).classifica || []; if (cl.length !== 4) no("in classifica " + cl.length);
    // 🏛️ «Dominio Storico»: la vittoria con una stagione passata si conta una volta, solo a chi vince
    await W.dorme(2500); cl.forEach(function (r) { var l = LOG.filter(function (z) { return z.nome === r.nome; }); if (!l.length) { x.push("l'ospite non conta i trofei (come sempre: serve il profilo)"); return; } var v = l.reduce(function (t, z) { return t + (z.inc.vintePassate || 0); }, 0), pp = l.reduce(function (t, z) { return t + (z.inc.partitePassate || 0); }, 0); if (v !== (r.pos === 1 ? 1 : 0) || pp !== 1) no(r.nome + " (" + r.pos + "°): vittorie passate " + v + ", partite passate " + pp); });
    x.push("vittoria passata contata a " + LOG.filter(function (z) { return z.inc.vintePassate; }).map(function (z) { return z.nome; }).join(", "));
    return [ST + " online in 4 (un ospite) fino al podio su tutti: " + Object.keys(carte).length + " calciatori, vince " + cl[0].nome].concat(x).join("; ");
  } });

  async function regole(modo, ST, nomi, imp) {
    [].forEach.call(document.querySelectorAll("iframe"), function (f) { f.remove(); }); W.BR.tel = {};
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { if (imp) w.__imp = imp; } });
    var t = await W.aspetta(function () { return A.tessera(P, "Mini Asta Fantacalcio"); }, 20000); if (!t) no("niente tessera"); t.click(); await W.dorme(800);
    if (!await W.aspetta(function () { return W.clicca(P, modo, ".modo-grande"); }, 15000)) no("manca il modo " + modo);
    await W.dorme(1200);
    if (nomi) { while (qa(P, ".sala-riga input").length && qa(P, ".sala-riga input").length < nomi.length) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); } qa(P, ".sala-riga input").forEach(function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new P.Event("input", { bubbles: true })); }); }
    if (ST) {   // l'anno si sceglie toccandolo (i tocchi si contano)
      var tocchi = 0, b = function () { return qa(P, ".modo-chip").filter(function (e) { return (e.querySelector(".mt") || {}).textContent === ST; })[0]; };
      if (!vis(b())) { var al = bott(P, "button, summary, [role=button]", /Altre regole/); if (al) { al.click(); tocchi++; await W.dorme(600); } }
      if (!vis(b())) no("la stagione " + ST + " non si trova nelle regole («" + A.T(P).slice(0, 200) + "»)");
      if (!W.__giaFoto) { W.__giaFoto = 1; b().scrollIntoView({ block: "center" }); await W.dorme(400); await foto("Paky", "scelta-stagione"); }
      b().click(); tocchi++; await W.dorme(300); W.__tocchi = tocchi;
      if (!/attiva/.test(b().className)) no("la stagione non si accende");
      var ok = bott(P, "button", /^(Fatto|Chiudi|Va bene|OK)/); if (ok && q(P, ".pp-foglio, .foglio")) { ok.click(); await W.dorme(300); }
    }
    return P;
  }
  async function parti(P) {
    for (var k = 0; k < 14 && !(P.__t && q(P, ".st-stadio")); k++) { if (!W.clicca(P, /Comincia l.asta/)) { var b = qa(P, ".schermata .piede button, .pp-piede button, .btn-primario").filter(function (x) { return /Avanti|Comincia|Gioca|Inizia|▶/.test(x.textContent) && !x.disabled && vis(x); })[0]; if (b) b.click(); } await W.dorme(700); }
    if (!q(P, ".st-stadio")) no("l'asta non parte («" + A.T(P).slice(0, 160) + "»)");
  }
  COPIONE.aggiungi("si2", { nome: "Stagione passata sullo stesso telefono in 3, scelta dalle regole, fino al podio", fai: async function (opz) {
    var ST = opz && opz.stagione || "2019-20", P = await regole(/Su questo telefono/, ST, ["Paky", "Giulia", "Luca"]); await parti(P);
    if ((q(P, ".as-stagione") || {}).textContent !== "⚽ Serie A " + ST) no("la scritta dell'anno: " + (q(P, ".as-stagione") || {}).textContent);
    await W.dorme(1500); await foto("Paky", ST + "-asta-telefono"); var persone = qa(P, ".sa-pers").length;
    await fino("l'asta non finisce", function () { return q(P, ".st-rivela") || q(P, ".st-bar-vel") || quante(P); }, 600000, function () {
      if (W.clicca(P, /Chiudi il mercato|Niente scambi|Inizia la giornata|Andiamo alla giornata/)) return;
      if (!q(P, ".st-stadio .sa-pers") || q(P, ".sa-aggiudicato")) return;
      var c = q(P, ".sa-pers.guida"), pu = q(P, ".sa-pers.puo");
      if (!c) { if (pu) pu.click(); return; }
      qa(P, ".sa-pers").forEach(function (p) { var ps = p.querySelector(".sa-passo"); if (p !== c && ps && ps.style.visibility !== "hidden" && !p.classList.contains("fuori")) ps.click(); });
    });
    await fino("il podio non arriva", function () { return quante(P); }, 900000, function () { spingi(P); });
    await W.dorme(1200); await foto("Paky", ST + "-podio-telefono"); err();
    return ST + " sullo stesso telefono in " + persone + " fino al podio; tocchi per scegliere l'anno: " + W.__tocchi;
  } });
  COPIONE.aggiungi("si3", { nome: "Stagione passata coi Bot fino al podio", fai: async function (opz) {
    var ST = opz && opz.stagione || "2019-20", P = await regole(/Gioca coi Bot/, null, null, { formato: "fanta", stagione: ST }); await parti(P);
    if ((q(P, ".as-stagione") || {}).textContent !== "⚽ Serie A " + ST) no("coi Bot la scritta dell'anno: " + (q(P, ".as-stagione") || {}).textContent);
    await fino("coi Bot l'asta non finisce", function () { return q(P, ".st-rivela") || q(P, ".st-bar-vel") || quante(P); }, 900000, function () { W.clicca(P, /Chiudi il mercato|Inizia la giornata/); var b = bott(P, ".st-piede .btn", /Lo prendo a/); if (b && Math.random() < 0.3) b.click(); });
    var kit = qa(P, ".st-rivela").length; await foto("Paky", ST + "-rose-bot");
    await fino("coi Bot il podio non arriva", function () { return quante(P); }, 900000, function () { spingi(P); });
    await W.dorme(1200); await foto("Paky", ST + "-podio-bot"); err();
    return ST + " coi Bot fino al podio («" + A.T(P).replace(/\s+/g, " ").slice(0, 160) + "»)";
  } });
  COPIONE.aggiungi("si4", { nome: "«Trova la partita» con la regola ricordata di un anno passato: toccando «Quest'anno» si gioca quest'anno, coi personaggi, fino al podio", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta", stagione: "2015-16" }; w.__trovaProva = 1; } });
    var t = await W.aspetta(function () { return A.tessera(P, "Mini Asta Fantacalcio"); }, 20000); t.click(); await W.dorme(800);
    if (!await W.aspetta(function () { return W.clicca(P, /Trova la partita/, ".modo-grande"); }, 15000)) no("manca «Trova la partita»"); await W.scegliAnno(P);
    await fino("in «Trova la partita» l'asta non parte («" + A.T(P).slice(0, 150) + "»)", function () { return q(P, ".st-stadio"); }, 150000, function () { W.clicca(P, /Comincia subito|Si parte|Comincia/); });
    await W.dorme(1500); if (q(P, ".as-stagione")) no("in «Trova la partita» è uscito un anno passato");
    await fino("l'asta di «Trova» non finisce", function () { return q(P, ".st-rivela") || q(P, ".st-bar-vel") || quante(P); }, 900000, function () { var b = bott(P, ".st-piede .btn", /Lo prendo a/); if (b && Math.random() < 0.3) b.click(); });
    await fino("il podio di «Trova» non arriva", function () { return quante(P); }, 900000, function () { spingi(P); }); await W.dorme(1000); await foto("Paky", "trova-podio"); err();
    return "«Trova la partita»: quest'anno, coi personaggi, fino al podio";
  } });
  COPIONE.aggiungi("si6", { nome: "Due amici con un anno passato cercano altri allenatori: si gioca quest'anno, e tornando in saletta le regole sono le loro", fai: async function () {
    var ST = "2015-16", P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta", stagione: ST, compra: "big", scambi: true }; w.__trovaProva = 1; w.__botLog = w.__botLog || []; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    var G = await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 185 });
    await fino("Giulia non entra", function () { return (vm(C).giocatori || []).length === 2; }, 30000);
    if (vm(C).stagione !== ST) no("in saletta la stagione è " + vm(C).stagione);
    var b = null; await fino("manca «Cercate altri allenatori»", function () { return b = bott(P, "button", /Cercate altri allenatori/); }, 15000);
    if (!/Serie A di oggi/.test((q(P, ".as-sal-trova") || {}).textContent)) no("non dice che si gioca la Serie A di oggi");
    await foto("Paky", "gruppo-cerca"); b.click(); await fino("il gruppo non cerca", function () { return vm(C).trova; }, 10000);
    if (vm(C).stagione) no("il gruppo cerca altri con la " + vm(C).stagione);
    await fino("la partita non parte", function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 150000);
    await W.dorme(2500); [P, G].forEach(function (w) { if (q(w, ".as-stagione")) no("con gli sconosciuti è uscito un anno passato"); }); if (vm(C).giocatori.length !== 4) no("al tavolo sono " + vm(C).giocatori.length);
    await fino("il podio non arriva", function () { return quante(P) && quante(G); }, 1500000, function () { spingi(P); spingi(G); });
    await W.dorme(1500); var t0 = null; await fino("manca «Nuova partita»", function () { return t0 = bott(P, "button", /Nuova partita/); }, 20000); t0.click();
    await fino("non si torna in saletta", function () { var v = vm(C); return v.fase === "lobby" && !v.trova; }, 20000, function () { W.clicca(P, /^(Stesse regole|Rigioca|Va bene)/); });
    await W.dorme(1500); await foto("Paky", "gruppo-torna"); var v = P.__stFanta || {}; if (vm(C).stagione !== ST || v.compra !== "big" || !v.scambiOn) no("tornati in saletta: " + vm(C).stagione + ", " + v.compra + ", mercato " + v.scambiOn); err();
    return "il gruppo gioca quest'anno con gli altri; in saletta di nuovo " + ST + " le buste per i big e il mercato";
  } });
  COPIONE.aggiungi("si5", { nome: "Tutte le 11 stagioni nella stessa pagina: l'asta parte e la carta è di quell'anno", fai: async function () {
    var out = [], anni = ["2015-16", "2016-17", "2017-18", "2018-19", "2019-20", "2020-21", "2021-22", "2022-23", "2023-24", "2024-25", "2025-26"];
    for (var i = 0; i < anni.length; i++) {
      var ST = anni[i], P = await regole(/Su questo telefono/, ST, ["Paky", "Giulia", "Luca"]); await parti(P); await W.dorme(2500);
      if ((q(P, ".as-stagione") || {}).textContent !== "⚽ Serie A " + ST) no(ST + ": manca la scritta dell'anno");
      await foto("Paky", "asta-" + ST); err(); out.push(ST);
    }
    return out.length + " stagioni partono dalle regole con la loro scritta (" + W.__tocchi + " tocchi per scegliere)";
  } });
})();
