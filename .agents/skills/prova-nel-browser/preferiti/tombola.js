// PROVE DELLA «🎱 TOMBOLA» (4 dic 2026, lavoro della notte).
//   prova.js --porta 8991 --carica preferiti/tombola.js --prova tb1,tb2,…
// L'host è un telefono col profilo di IL PAPPONE: la Tombola è nascosta agli altri finché il proprietario non la approva.
// tb1 online in 3: le cartelle scelte in saletta (Giulia 6, Luca 1, l'host 2) arrivano solo a chi le gioca (mai nella foto),
//     i numeri escono da soli, i premi in ordine e una volta sola, i conti tornano (somma dei castagne = 0), classifica coi tasti.
// tb2 online in 8: Sara arriva a metà (guarda: «giochi dalla prossima»), Dina guarda col link (tabellone, niente cartelle,
//     targhetta del core), Luca ricarica (ritrova le stesse cartelle); alla «Nuova tombola» Sara è dentro.
// tb3 l'host ricarica a metà: i numeri usciti restano, la tombola continua, nessun premio dato due volte.
// tb4 l'host si spegne a metà: Giulia (la vice) porta avanti l'estrazione fino alla classifica.
// tb5 «📺 Il cartellone» sullo stesso telefono: estrai a mano, il tabellone si accende, i premi si segnano, la ricarica
//     riprende da dove era, il ritmo veloce estrae da solo.
// tb6 le misure: 6 cartelle a 360x640 e 412x915 (niente scorre, le cartelle dentro, caselle leggibili), il tabellone, il
//     cartellone in verticale e sulla TV (960x540).
// tb10 🗣️ la voce del nonno nel cartellone (elenco e file finti: toni): si scarica solo lì, numero + modo di dire con la
//     napoletana, solo il numero con le altre, voce del telefono, senza voce, «Ambo!» del nonno. tb11 col ritmo il numero dopo
//     aspetta che il nonno abbia finito. tb12 se i file non arrivano parla la voce del telefono.
// tb7 a mano: l'host tocca «🧺 Estrai», gli altri leggono chi estrae; se l'host si distrae il numero esce da solo.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T;
  var TB = W.TB = {};
  var PAPPONE = { nome: "IL PAPPONE", uid: "finto-il-pappone" };
  function vib(w) { w.__vib = []; try { Object.defineProperty(w.navigator, "vibrate", { configurable: true, value: function (p) { w.__vib.push(p); return true; } }); } catch (e) {} }
  function prima(extra) { return function (w) { w.__TB_PROVA = Object.assign({ ms: 260, scuoti: 140, mano: 4, chiama: 150 }, extra || {}); if (!w.__TV_PROVA) w.__TV_PROVA = { db: "sg-tv-prove-vuoto" }; vib(w); }; }   // (__TV_PROVA: le voci registrate nelle prove dello strumento non finiscono nel cartellone di IL PAPPONE)
  TB.prima = prima;
  function F(n) { return W.finestra(n); }
  function giocatore(C, nome) { return (vm(C).players || []).filter(function (p) { return p.nome === nome || (nome === "Paky" && p.nome === "IL PAPPONE"); })[0] || null; }
  function carte(w) { return w ? w.document.querySelectorAll(".tb-cart") : []; }
  function testoCarte(w) { return [].map.call(carte(w), function (c) { return c.textContent; }).join("|"); }
  TB.carte = carte;
  // la stanza: l'host (profilo IL PAPPONE) apre, gli amici entrano col link; nc = { nome: cartelle }
  TB.stanza = async function (amici, opz) {
    opz = opz || {};
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima(opz.prova) });
    var C = await W.apriStanza(P, "Tombola");
    for (var i = 0; i < amici.length; i++) {
      await W.apriTel(amici[i], { hash: "gioco=tombola&stanza=" + C, x: 185 * ((i + 1) % 6), prima: prima(opz.prova) });
      var n = amici[i];
      if (!await W.aspetta(function () { return !!giocatore(C, n); }, 8000)) no(n + " non entra");
    }
    var nc = opz.nc || {};
    for (var nome in nc) {
      var w = F(nome);
      var b = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll(".tb-nc"), function (x) { return x.textContent === String(nc[nome]); }); }, 5000);
      if (!b) no(nome + " non ha i tasti delle cartelle in saletta");
      b.click();
      var nn = nome;
      if (!await W.aspetta(function () { var g = giocatore(C, nn); return g && g.nc === nc[nn]; }, 5000)) no("le cartelle di " + nome + " non arrivano all'host");
    }
    if (!opz.fermo) {
      W.clicca(P, /Comincia/);
      if (!await W.aspetta(function () { return vm(C).fase === "gioco"; }, 9000)) no("la tombola non comincia (" + vm(C).fase + ")");
    }
    return { C: C, P: P };
  };
  // i conti: la somma dei castagne di tutti è 0 (il piatto torna tutto in premi), ogni premio dato una volta
  TB.conti = function (C) {
    var v = vm(C), s = 0;
    (v.players || []).forEach(function (p) { s += p.saldo; });
    if (s !== 0) no("la somma dei castagne è " + s + " (doveva essere 0: il piatto si divide tutto)");
    var visti = {};
    (v.premi || []).forEach(function (p) { if (visti[p.t]) no("il premio " + p.t + " c'è due volte"); visti[p.t] = 1; if (!p.w) no("il premio " + p.t + " non è stato vinto"); });
    // in ordine: il numero dell'ambo ≤ terno ≤ … (n = quanti numeri erano usciti)
    var n = 0; (v.premi || []).forEach(function (p) { if (p.n < n) no("il premio " + p.t + " è arrivato prima di quello di prima"); n = p.n; });
    return v;
  };
  TB.fine = async function (C, ms) {
    if (!await W.aspetta(function () { return vm(C).fase === "fine"; }, ms || 150000, 400)) no("la tombola non finisce (estratti " + ((vm(C).estr || []).length) + ")");
  };

  COPIONE.aggiungi("tb1", { nome: "Tombola online in 3: cartelle scelte, segrete, premi in ordine, conti giusti, classifica", fai: async function () {
    var Z = await TB.stanza(["Giulia", "Luca"], { nc: { Giulia: 6, Luca: 1 } }), C = Z.C, P = Z.P, G = F("Giulia"), L = F("Luca");
    if (!await W.aspetta(function () { return carte(G).length === 6 && carte(L).length === 1 && carte(P).length === 2; }, 8000))
      no("le cartelle non arrivano giuste (Giulia " + carte(G).length + ", Luca " + carte(L).length + ", host " + carte(P).length + ")");
    // le cartelle: 15 numeri, 5 per riga, nessun numero ripetuto tra le cartelle di Giulia (una serie intera = 1-90)
    var nums = [].concat.apply([], [].map.call(carte(G), function (c) { return [].map.call(c.querySelectorAll(".tb-cc:not(.vuota)"), function (d) { return +d.textContent; }); }));
    if (nums.length !== 90 || new Set(nums).size !== 90) no("le 6 cartelle di Giulia non sono una serie completa (" + nums.length + " numeri, " + new Set(nums).size + " diversi)");
    // le cartelle di tutti sono nella foto (si vedono come sul tavolo: «🔥 Chi è vicino» e sbirciare), giuste per ognuno
    var vc = vm(C).carte || {}, quante = {}; Object.keys(vc).forEach(function (id) { quante[(vm(C).players.filter(function (p) { return p.id === id; })[0] || {}).nome] = vc[id].length; });
    if (quante.Giulia !== 6 || quante.Luca !== 1 || quante["IL PAPPONE"] !== 2) no("le cartelle nella foto non tornano (" + JSON.stringify(quante) + ")");
    // Luca segna col dito i numeri usciti
    var segnati = 0;
    for (var k = 0; k < 30 && vm(C).fase === "gioco"; k++) {
      await W.dorme(500);
      [].forEach.call(L.document.querySelectorAll(".tb-cc.da"), function (d) { d.click(); segnati++; });
    }
    await TB.fine(C);
    var v = TB.conti(C);
    if (!segnati) no("Luca non ha mai avuto un numero da segnare (luccicante) in 15 secondi");
    if (!await W.aspetta(function () { return /Classifica de(lle|i) castagne/.test(T(G)) && /🌰/.test(T(G)); }, 6000)) no("Giulia non vede la classifica («" + T(G).slice(0, 120) + "»)");
    if (!await W.aspetta(function () { var b = P.document.querySelector(".fine-tasti"); return b && b.querySelectorAll("button").length; }, 5000)) no("l'host non ha i tasti di fine («" + T(P).slice(0, 160) + "»)");
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "in 3 · " + v.estr.length + " numeri · premi: " + v.premi.map(function (p) { return p.t + "→" + p.w.map(function (w) { return (giocatore(C, "x") || {}).nome || w.id; }).length; }).join(", ") + " · Luca ha segnato " + segnati + " numeri · conti a zero";
  } });

  COPIONE.aggiungi("tb2", { nome: "Tombola online in 8: chi arriva a metà, chi guarda col link, chi ricarica, poi la nuova tombola", fai: async function () {
    var amici = ["Giulia", "Luca", "Marco", "Bea", "Nino", "Ugo", "Teo"];
    var Z = await TB.stanza(amici, { prova: { ms: 500 } }), C = Z.C, P = Z.P;
    if (!await W.aspetta(function () { return (vm(C).estr || []).length >= 4; }, 15000)) no("i numeri non escono");
    // Sara arriva a metà: guarda (le cartelle sono già comprate) ed entra alla prossima
    await W.apriTel("Sara", { hash: "gioco=tombola&stanza=" + C, x: 555, prima: prima({ ms: 500 }) });
    await W.dorme(1500); if (giocatore(C, "Sara")) no("Sara arrivata a metà è entrata in partita");
    if (!await W.aspetta(function () { return /giochi dalla prossima/.test(T(F("Sara"))); }, 6000)) no("Sara non legge «giochi dalla prossima» («" + T(F("Sara")).slice(0, 140) + "»)");
    if (carte(F("Sara")).length) no("Sara ha delle cartelle");
    // Dina guarda col link
    await W.apriTel("Dina", { hash: "gioco=tombola&stanza=" + C + "&guarda=1", x: 740, prima: prima({ ms: 500 }) });
    if (!await W.aspetta(function () { var d = F("Dina"); return d.document.querySelector(".tb-tab") && /Guardi/.test(T(d)); }, 8000)) no("Dina non vede il tabellone («" + T(F("Dina")).slice(0, 140) + "»)");
    if (carte(F("Dina")).length) no("Dina ha delle cartelle");
    // Luca ricarica: ritrova le stesse cartelle
    var prima_ = testoCarte(F("Luca"));
    await W.ricarica("Luca", { prima: prima({ ms: 500 }) });
    if (!await W.aspetta(function () { return testoCarte(F("Luca")) === prima_; }, 10000)) no("Luca dopo la ricarica non ritrova le sue cartelle");
    await TB.fine(C);
    var v = TB.conti(C);
    if (v.players.length !== 8) no("in partita sono " + v.players.length + " (dovevano essere 8)");
    // la nuova tombola: Sara è dentro
    var b = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll("button"), function (x) { return /Nuova tombola|Nuova partita|Rivincita/.test(x.textContent) && x.offsetParent; }); }, 6000);
    if (!b) no("l'host non ha «Nuova tombola»");
    b.click();
    if (!await W.aspetta(function () { return vm(C).fase === "lobby" && giocatore(C, "Sara"); }, 12000)) no("alla nuova tombola Sara non è in saletta (" + vm(C).fase + ")");
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "in 8 · Sara guarda e poi entra, Dina guarda col tabellone, Luca ricarica e ritrova le cartelle · " + v.estr.length + " numeri";
  } });

  COPIONE.aggiungi("tb3", { nome: "Tombola: l'host ricarica a metà, i numeri restano, nessun premio due volte", fai: async function () {
    var Z = await TB.stanza(["Giulia", "Luca"], { prova: { ms: 450 } }), C = Z.C;
    if (!await W.aspetta(function () { return (vm(C).estr || []).length >= 12; }, 20000)) no("i numeri non escono");
    var n0 = vm(C).estr.length, primi = vm(C).estr.slice();
    await W.ricarica("Paky", { profilo: PAPPONE, prima: prima({ ms: 450 }) });
    if (!await W.aspetta(function () { var v = vm(C); return v.fase === "gioco" && (v.estr || []).length > n0 + 2; }, 25000)) no("dopo la ricarica la tombola non continua");
    var v1 = vm(C);
    if (v1.estr.slice(0, primi.length).join(",") !== primi.join(",")) no("i numeri usciti prima della ricarica sono cambiati");
    await TB.fine(C);
    TB.conti(C);
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "ricarica dopo " + n0 + " numeri: si continua, conti a zero";
  } });

  COPIONE.aggiungi("tb4", { nome: "Tombola: l'host si spegne, la vice porta avanti l'estrazione", fai: async function () {
    var Z = await TB.stanza(["Giulia", "Luca"], { prova: { ms: 450 } }), C = Z.C;
    if (!await W.aspetta(function () { return (vm(C).estr || []).length >= 8; }, 20000)) no("i numeri non escono");
    W.spegni("Paky");
    if (!await W.aspetta(function () { var v = vm(C); return v.tiene && v.tiene !== "host" && v.fase === "gioco"; }, 40000)) no("nessuno porta avanti la tombola");
    await TB.fine(C, 180000);
    TB.conti(C);
    return "la tiene " + vm(C).tiene + " fino alla classifica";
  } });

  async function apriCartellone(nome, opz) {
    var P = await W.apriTel(nome, Object.assign({ x: 0, profilo: PAPPONE, prima: prima({ ms: 300 }) }, opz || {}));
    var tess = await W.aspetta(function () { return A.tessera(P, "Tombola"); }, 6000);
    if (!tess) no("non trovo la tessera Tombola"); tess.click(); await W.dorme(500);
    var bm = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".modo-grande, button"), function (b) { return /Il cartellone/.test(b.textContent) && b.offsetParent; }); }, 5000);
    if (!bm) no("non c'è «📺 Il cartellone» («" + T(P).slice(0, 140) + "»)"); bm.click();
    if (!await W.aspetta(function () { return P.document.querySelector(".tb-cartellone"); }, 5000)) no("il cartellone non si apre");
    return P;
  }
  TB.apriCartellone = apriCartellone;
  function accesi(w) { return w.document.querySelectorAll(".tb-tc.on").length; }
  COPIONE.aggiungi("tb5", { nome: "Il cartellone: estrai a mano, tabellone, premi a mano, ricarica, ritmo veloce", fai: async function () {
    var P = await apriCartellone("Paky");
    for (var i = 0; i < 3; i++) {
      var b = await W.aspetta(function () { var x = P.document.querySelector(".tb-estrai"); return x && !x.disabled ? x : null; }, 4000);
      if (!b) no("il tasto «Estrai» non torna"); b.click();
      var n = i + 1;
      if (!await W.aspetta(function () { return accesi(P) === n; }, 4000)) no("dopo " + n + " estrazioni il tabellone ha " + accesi(P) + " numeri accesi");
    }
    if (!/È uscito… (il |l')\d+!/.test(T(P))) no("manca «È uscito… il N!»");
    var amb = [].find.call(P.document.querySelectorAll(".tb-pr"), function (x) { return /Ambo/.test(x.textContent); });
    if (!amb) no("non c'è il premio Ambo da segnare"); amb.click();
    if (!await W.aspetta(function () { return [].some.call(P.document.querySelectorAll(".tb-pr.vinto"), function (x) { return /Ambo/.test(x.textContent); }); }, 3000)) no("l'Ambo non si segna");
    var P2 = await W.ricarica("Paky", { profilo: PAPPONE, prima: prima({ ms: 300 }) });
    var tess = await W.aspetta(function () { return A.tessera(P2, "Tombola"); }, 6000); tess.click(); await W.dorme(500);
    var bm = await W.aspetta(function () { return [].find.call(P2.document.querySelectorAll(".modo-grande, button"), function (b) { return /Il cartellone/.test(b.textContent) && b.offsetParent; }); }, 5000); bm.click();
    if (!await W.aspetta(function () { return accesi(P2) === 3; }, 5000)) no("dopo la ricarica il cartellone ha " + accesi(P2) + " numeri (dovevano restare 3)");
    W.clicca(P2, /Veloce/);
    if (!await W.aspetta(function () { return accesi(P2) >= 8; }, 9000)) no("col ritmo veloce i numeri non escono da soli (" + accesi(P2) + ")");
    W.clicca(P2, /A mano/);
    var err = (P2.__err || []).concat(P.__err || []); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "cartellone: 3 a mano, Ambo segnato, la ricarica tiene, il ritmo veloce estrae (" + accesi(P2) + ")";
  } });

  // le misure: dentro lo schermo e senza scorrere
  function misura(nome, L, H) {
    var w = F(nome), f = W.document.getElementById("tel-" + nome);
    if (f) { f.style.width = L + "px"; f.style.height = H + "px"; }
    w.dispatchEvent(new w.Event("resize"));
  }
  TB.misura = misura;
  function difetti(w) {
    var d = w.document, out = [];
    [].forEach.call(d.querySelectorAll(".tb-scena"), function (c) { if (c.offsetParent && c.scrollHeight > c.clientHeight + 2) out.push("scorre +" + (c.scrollHeight - c.clientHeight)); });
    var box = d.querySelector(".tb-carte"), bb = box && box.getBoundingClientRect();
    [].forEach.call(d.querySelectorAll(".tb-cart, .tb-palco, .tb-pr, .tb-tab, .tb-estrai, .tb-piede, .tb-barra"), function (e) {
      if (!e.offsetParent) return;
      var r = e.getBoundingClientRect();
      if (r.bottom > w.innerHeight + 1 || r.right > w.innerWidth + 1 || r.top < -1 || r.left < -1) out.push("fuori " + e.className.split(" ")[0] + " (" + Math.round(r.left) + "," + Math.round(r.top) + " " + Math.round(r.width) + "x" + Math.round(r.height) + ")");
      if (/tb-cart/.test(e.className) && bb && (r.bottom > bb.bottom + 1 || r.top < bb.top - 1)) out.push("cartella fuori dal suo spazio");
    });
    var c = d.querySelector(".tb-cc:not(.vuota)");
    if (c && c.offsetParent && c.getBoundingClientRect().width < 14) out.push("caselle piccole (" + Math.round(c.getBoundingClientRect().width) + " px)");
    return out;
  }
  TB.difetti = difetti;
  COPIONE.aggiungi("tb6", { nome: "Tombola: le misure (6 cartelle, tabellone, cartellone verticale e TV)", fai: async function () {
    var Z = await TB.stanza(["Giulia"], { nc: { Giulia: 6, Paky: 6 }, prova: { ms: 1500 } }), C = Z.C, probl = [];
    if (!await W.aspetta(function () { return carte(F("Giulia")).length === 6; }, 8000)) no("Giulia non ha 6 cartelle");
    var misure = [[360, 640], [412, 915], [390, 844]];
    for (var i = 0; i < misure.length; i++) {
      misura("Giulia", misure[i][0], misure[i][1]); await W.dorme(500);
      difetti(F("Giulia")).forEach(function (x) { probl.push("cartelle " + misure[i].join("x") + ": " + x); });
      W.clicca(F("Giulia"), /Tabellone/); await W.dorme(300);
      difetti(F("Giulia")).forEach(function (x) { probl.push("tabellone " + misure[i].join("x") + ": " + x); });
      W.clicca(F("Giulia"), /Cartelle/); await W.dorme(200);
    }
    var Q = await apriCartellone("Bea", { x: 370 });
    [[360, 640], [412, 915], [960, 540], [1280, 720]].forEach(function () {});
    var mm = [[360, 640], [412, 915], [960, 540], [1280, 720]];
    for (var j = 0; j < mm.length; j++) {
      misura("Bea", mm[j][0], mm[j][1]); await W.dorme(500);
      difetti(Q).forEach(function (x) { probl.push("cartellone " + mm[j].join("x") + ": " + x); });
    }
    if (probl.length) no(probl.slice(0, 6).join(" · "));
    return "nessun difetto: 6 cartelle e tabellone su 3 telefoni, cartellone in verticale e sulla TV";
  } });

  COPIONE.aggiungi("tb7", { nome: "Tombola a mano: l'host estrae col tasto, gli altri lo leggono, da solo se si distrae", fai: async function () {
    var Z = await TB.stanza(["Giulia"], { prova: { ms: 0, mano: 4 }, fermo: true }), C = Z.C, P = Z.P, G = F("Giulia");
    // il ⚙️ dell'host: a mano (si cambia la regola come la cambierebbe la saletta)
    P.SG && 0;
    var reg = P.document.querySelector(".sl-regole, [class*=regole]");
    var bR = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll("button"), function (b) { return /⚙️/.test(b.textContent) && b.offsetParent; }); }, 5000);
    if (!bR) no("l'host non ha il tasto ⚙️ delle regole"); bR.click(); await W.dorme(400);
    var mano = [].find.call(P.document.querySelectorAll(".modo-chip"), function (b) { return /A mano/.test(b.textContent); });
    if (!mano) no("nel ⚙️ non c'è «✋ A mano»"); mano.click(); await W.dorme(150);
    var fatto = P.document.querySelector(".sl-foglio .btn-primario"); if (!fatto) no("il foglio delle regole non ha «Fatto»"); fatto.click(); await W.dorme(400);
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase === "gioco"; }, 9000)) no("non comincia");
    if (vm(C).imp.ritmo !== "mano") no("il ritmo non è «a mano» (" + vm(C).imp.ritmo + ")");
    var b = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".tb-estrai"), function (x) { return x.offsetParent; }); }, 6000);
    if (!b) no("l'host non ha «🧺 Estrai»");
    if (!/estrae/.test(T(G))) no("Giulia non legge chi estrae («" + T(G).slice(0, 120) + "»)");
    b.click();
    if (!await W.aspetta(function () { return (vm(C).estr || []).length === 1; }, 4000)) no("il tasto non estrae");
    // se l'host si distrae: dopo il tempo il numero esce da solo
    if (!await W.aspetta(function () { return (vm(C).estr || []).length >= 2; }, 12000)) no("a mano, se l'host non tocca, il numero non esce da solo");
    return "a mano: il tasto estrae, Giulia legge chi estrae, da solo dopo il tempo";
  } });

  COPIONE.aggiungi("tb8", { nome: "Tombola: chi chiama a voce (a turno, mai due volte finché non hanno chiamato tutti), «Detto!»", fai: async function () {
    var Z = await TB.stanza(["Giulia", "Luca"], { prova: { ms: 5000, chiama: 4000 } }), C = Z.C;
    var chiamanti = [];
    for (var k = 0; k < 6; k++) {
      var n0 = (vm(C).estr || []).length;
      if (!await W.aspetta(function () { var v = vm(C); return v.chiama && v.chiama.n === n0 + 1 && (v.detto || 0) < v.chiama.n; }, 12000)) no("non c'è chi chiama il numero " + (n0 + 1));
      var v = vm(C), chi = v.players.filter(function (p) { return p.id === v.chiama.id; })[0].nome, tel = chi === "IL PAPPONE" ? "Paky" : chi;
      chiamanti.push(chi);
      var altro = ["Paky", "Giulia", "Luca"].filter(function (x) { return x !== tel; })[0], x = v.estr[v.estr.length - 1];
      // chi chiama vede il numero e «Detto!»; gli altri no (vedono chi sta chiamando)
      if (!await W.aspetta(function () { return F(tel).document.querySelector(".tb-detto") && new RegExp("Dillo a voce: (il |l')" + x + "!").test(T(F(tel))); }, 4000)) no(chi + " non vede il numero da dire («" + T(F(tel)).slice(0, 140) + "»)");
      if (!/chiama il numero/.test(T(F(altro)))) no(altro + " non legge chi sta chiamando («" + T(F(altro)).slice(0, 120) + "»)");
      if (new RegExp("(il |l')" + x + "!").test(T(F(altro)))) no(altro + " vede il " + x + " prima che " + chi + " lo dica");
      F(tel).document.querySelector(".tb-detto").click();
      if (!await W.aspetta(function () { return new RegExp("È uscito… (il |l')" + x + "!").test(T(F(altro))); }, 3000)) no("dopo «Detto!» " + altro + " non vede il " + x);
    }
    // a turno: nei primi 3 numeri tre persone diverse, e così nei 3 dopo
    var a = chiamanti.slice(0, 3), b = chiamanti.slice(3, 6);
    if (new Set(a).size !== 3 || new Set(b).size !== 3) no("a turno qualcuno ha chiamato due volte prima degli altri: " + chiamanti.join(", "));
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "chiamano: " + chiamanti.join(", ") + " · gli altri vedono il numero solo dopo «Detto!»";
  } });

  COPIONE.aggiungi("tb9", { nome: "Tombola: chi è vicino, sbirciare le cartelle degli amici (anche chi guarda), il segno da solo se ti dimentichi", fai: async function () {
    var Z = await TB.stanza(["Giulia", "Luca"], { nc: { Luca: 3 }, prova: { ms: 500, autosegna: 1500 } }), C = Z.C, G = F("Giulia"), L = F("Luca");
    if (!await W.aspetta(function () { return (vm(C).estr || []).length >= 8; }, 20000)) no("i numeri non escono");
    var b = G.document.querySelector(".tb-vicino");
    if (!b || !b.offsetParent) no("Giulia non ha la riga «Chi è vicino»");
    if (!await W.aspetta(function () { return /🔥|👀/.test(b.textContent); }, 4000)) no("la riga «Chi è vicino» è vuota");
    var riga = b.textContent;
    b.click();
    if (!await W.aspetta(function () { return G.document.querySelector(".tb-spia.su .tb-cart"); }, 3000)) no("toccando la riga non si vedono le cartelle degli amici");
    var luca = [].find.call(G.document.querySelectorAll(".tb-spia-nomi button"), function (x) { return /^Luca/.test(x.textContent); });
    if (!luca) no("tra i nomi da sbirciare manca Luca"); luca.click(); await W.dorme(300);
    if (G.document.querySelectorAll(".tb-spia .tb-cart").length !== 3) no("le cartelle di Luca sbirciate sono " + G.document.querySelectorAll(".tb-spia .tb-cart").length + " (dovevano essere 3)");
    if (G.document.querySelector(".tb-spia .tb-cc").onclick) no("le cartelle degli amici si possono toccare");
    // il numero si segna da solo se non lo tocco (qui dopo 1,5 s)
    if (!await W.aspetta(function () { return L.document.querySelector(".tb-cc.segnato.auto"); }, 8000)) no("i numeri di Luca non si segnano da soli dopo un po'");
    // chi guarda col link sbircia tutti
    await W.apriTel("Dina", { hash: "gioco=tombola&stanza=" + C + "&guarda=1", x: 740, prima: TB.prima({ ms: 500 }) });
    var D = F("Dina");
    var bd = await W.aspetta(function () { var x = D.document.querySelector(".tb-vicino"); return x && x.offsetParent ? x : null; }, 8000);
    if (!bd) no("Dina non ha la riga per sbirciare"); bd.click();
    if (!await W.aspetta(function () { return D.document.querySelectorAll(".tb-spia-nomi button").length === 3; }, 3000)) no("Dina non può sbirciare tutti e 3");
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "«" + riga + "» · Giulia sbircia le 3 cartelle di Luca, Dina sbircia tutti, i numeri dimenticati si segnano da soli";
  } });
  // 🗣️ la voce del nonno (5 dic 2026): un elenco finto (la voce vera non c'è ancora) e i file finti fatti al momento (un tono)
  function voceFinta(w, opz) {
    opz = opz || {};
    var tutti = new Array(91).join("1"), dmanca = tutti.slice(0, 6) + "0" + tutti.slice(7);   // il 7 senza modo di dire
    var man = { v: "prova", dir: "suoni/tombola/nonno/", n: tutti, d: opz.dTutti ? tutti : dmanca, dn: [], dd: [], p: { ambo: 600, terno: 600, quaterna: 600, cinquina: 600, tombola: 600, tombolino: 600 } };
    try { Object.defineProperty(w, "SG_TOMBOLA_NONNO", { configurable: true, get: function () { return man; }, set: function () {} }); } catch (e) {}
    w.__nn = []; w.__suona = []; w.__robot = []; w.__nnRotto = false;
    function wav(sec) {   // un tono da 330 Hz, 16 bit, 22.050 Hz
      var sr = 22050, n = Math.round(sec * sr), b = new ArrayBuffer(44 + n * 2), d = new DataView(b);
      function s(o, t) { for (var i = 0; i < t.length; i++) d.setUint8(o + i, t.charCodeAt(i)); }
      s(0, "RIFF"); d.setUint32(4, 36 + n * 2, true); s(8, "WAVE"); s(12, "fmt "); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
      d.setUint32(24, sr, true); d.setUint32(28, sr * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); s(36, "data"); d.setUint32(40, n * 2, true);
      for (var i = 0; i < n; i++) d.setInt16(44 + i * 2, Math.round(8000 * Math.sin(2 * Math.PI * 330 * i / sr)), true);
      return b;
    }
    var vero = w.fetch.bind(w);
    w.fetch = function (u, o) {
      var url = String(u && u.url || u);
      if (url.indexOf("suoni/tombola/nonno/") >= 0) {
        var k = url.replace(/^.*nonno\//, "").replace(/\.mp3.*$/, "");
        w.__nn.push(k);
        if (w.__nnRotto && k.charAt(0) === "n") return Promise.resolve(new w.Response("", { status: 404 }));
        return new Promise(function (ok) { setTimeout(function () { ok(new w.Response(wav(opz.sec || 0.4), { status: 200 })); }, 20); });
      }
      return vero(u, o);
    };
    var avvia = w.AudioBufferSourceNode.prototype.start;
    w.AudioBufferSourceNode.prototype.start = function () { if (this.buffer && Math.abs(this.buffer.duration - (opz.sec || 0.4)) < 0.05) w.__suona.push({ ora: Date.now(), dur: this.buffer.duration }); return avvia.apply(this, arguments); };
    if (w.speechSynthesis) { var parla = w.speechSynthesis.speak.bind(w.speechSynthesis); w.speechSynthesis.speak = function (u) { w.__robot.push(u.text); try { return parla(u); } catch (e) {} }; }
  }
  // l'ultimo «gruppo» suonato (i pezzi che partono insieme dopo un'estrazione)
  function ultimoGruppo(w, dopo) { return w.__suona.filter(function (x) { return x.ora >= dopo; }).length; }
  async function estraiUno(P) {
    var b = await W.aspetta(function () { var x = P.document.querySelector(".tb-estrai"); return x && !x.disabled ? x : null; }, 5000);
    if (!b) no("il tasto «Estrai» non torna"); var n0 = accesi(P), t0 = Date.now(); b.click();
    if (!await W.aspetta(function () { return accesi(P) === n0 + 1; }, 4000)) no("il numero non esce");
    return t0;
  }
  function chipVoce(P) { return P.document.querySelector(".tb-voce"); }
  COPIONE.aggiungi("tb10", { nome: "La voce del nonno nel cartellone: si scarica solo lì, numero e modo di dire, telefono, senza voce, premi, riserva, aspetta", fai: async function () {
    var P = await W.apriTel("Nonno1", { x: 0, profilo: PAPPONE, prima: function (w) { TB.prima({ ms: 300 })(w); voceFinta(w); } });
    var tess = await W.aspetta(function () { return A.tessera(P, "Tombola"); }, 6000); if (!tess) no("non trovo la tessera Tombola");
    await W.dorme(800);
    if (P.__nn.length) no("i file del nonno si scaricano già nella prima schermata (" + P.__nn.length + ")");
    tess.click(); await W.dorme(500);
    var bm = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".modo-grande, button"), function (b) { return /Il cartellone/.test(b.textContent) && b.offsetParent; }); }, 5000);
    if (P.__nn.length) no("i file del nonno si scaricano già in «Come giocate?»");
    bm.click();
    if (!await W.aspetta(function () { return P.document.querySelector(".tb-cartellone"); }, 5000)) no("il cartellone non si apre");
    var c = chipVoce(P); if (!c || !/Voce del nonno/.test(c.textContent)) no("di partenza non c'è «🗣️ Voce del nonno» (" + (c ? c.textContent : "nessun tasto") + ")");
    if (!await W.aspetta(function () { return P.__nn.length >= 185; }, 15000)) no("i file del nonno non si scaricano tutti (" + P.__nn.length + ")");
    var nN = P.__nn.filter(function (k) { return k.charAt(0) === "n"; }).length, nD = P.__nn.filter(function (k) { return k.charAt(0) === "d"; }).length, nP = P.__nn.filter(function (k) { return k.charAt(0) === "p"; }).length;
    if (nN !== 90 || nD !== 89 || nP !== 6) no("scaricati " + nN + " numeri, " + nD + " modi di dire, " + nP + " premi (dovevano essere 90, 89, 6)");
    var doppi = P.__nn.length - new Set(P.__nn).size; if (doppi) no(doppi + " file scaricati due volte");
    // 1. smorfia napoletana: numero + modo di dire (o solo il numero per il 7, che non ha il modo di dire)
    var t0 = await estraiUno(P), x = P.document.querySelectorAll(".tb-tc.on").length;
    if (!await W.aspetta(function () { return ultimoGruppo(P, t0) >= 1; }, 4000)) no("il nonno non dice il numero");
    await W.dorme(600);
    var stC = JSON.parse(P.localStorage.getItem("sg-tombola-cartellone") || "{}"), ult = (stC.estr || []).slice(-1)[0];
    var g1 = ultimoGruppo(P, t0);
    if (g1 !== 2 && !(g1 === 1 && ult === 7)) no("con la napoletana il nonno dice " + g1 + " pezzi (dovevano essere 2: numero e modo di dire)");
    if (P.__robot.length) no("parla anche la voce del telefono: «" + P.__robot[0] + "»");
    // 2. un'altra smorfia: solo il numero
    W.clicca(P, /Smorfia: /); await W.dorme(300);
    t0 = await estraiUno(P);
    await W.aspetta(function () { return ultimoGruppo(P, t0) >= 1; }, 4000); await W.dorme(700);
    if (ultimoGruppo(P, t0) !== 1) no("con un'altra smorfia il nonno dice " + ultimoGruppo(P, t0) + " pezzi (doveva dire solo il numero)");
    // 3. la voce del telefono
    chipVoce(P).click(); await W.dorme(300);
    if (!/Voce del telefono/.test(chipVoce(P).textContent)) no("dopo un tocco il tasto dice «" + chipVoce(P).textContent + "»");
    var r0 = P.__robot.length; t0 = await estraiUno(P); await W.dorme(900);
    if (P.__robot.length !== r0 + 1) no("con la voce del telefono non parla il telefono");
    if (ultimoGruppo(P, t0)) no("con la voce del telefono parla anche il nonno");
    // 4. senza voce
    chipVoce(P).click(); await W.dorme(300);
    if (!/Senza voce/.test(chipVoce(P).textContent)) no("dopo due tocchi il tasto dice «" + chipVoce(P).textContent + "»");
    r0 = P.__robot.length; t0 = await estraiUno(P); await W.dorme(900);
    if (P.__robot.length !== r0 || ultimoGruppo(P, t0)) no("senza voce qualcuno parla");
    // 5. di nuovo il nonno: il premio
    chipVoce(P).click(); await W.dorme(300);
    if (!/Voce del nonno/.test(chipVoce(P).textContent)) no("dopo tre tocchi non torna «Voce del nonno»");
    t0 = Date.now();
    var amb = [].find.call(P.document.querySelectorAll(".tb-pr"), function (q) { return /Ambo/.test(q.textContent); }); amb.click();
    if (!await W.aspetta(function () { return ultimoGruppo(P, t0) === 1; }, 4000)) no("il nonno non dice «Ambo!» (pezzi dopo il tocco: " + ultimoGruppo(P, t0) + ", telefono: " + P.__robot.slice(-2).join(" / ") + ", tasto: " + (amb ? amb.className + " «" + amb.textContent + "»" : "nessuno") + ", file: " + P.__nn.filter(function (k) { return k.charAt(0) === "p"; }).join(",") + ")");
    var err = (P.__err || []); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "si scarica solo nel cartellone (" + nN + " numeri, " + nD + " modi di dire, " + nP + " premi) · napoletana " + g1 + " pezzi, altra smorfia 1, telefono, senza voce, «Ambo!» del nonno";
  } });
  COPIONE.aggiungi("tb11", { nome: "La voce del nonno col ritmo: il numero dopo aspetta che il nonno abbia finito; senza elenco tutto come prima", fai: async function () {
    var P = await W.apriTel("Nonno2", { x: 0, profilo: PAPPONE, prima: function (w) { TB.prima({ ms: 300 })(w); voceFinta(w, { sec: 1.2, dTutti: true }); } });
    var tess = await W.aspetta(function () { return A.tessera(P, "Tombola"); }, 6000); tess.click(); await W.dorme(500);
    var bm = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".modo-grande, button"), function (b) { return /Il cartellone/.test(b.textContent) && b.offsetParent; }); }, 5000); bm.click();
    if (!await W.aspetta(function () { return P.document.querySelector(".tb-cartellone"); }, 5000)) no("il cartellone non si apre");
    await W.aspetta(function () { return P.__nn.length >= 150; }, 15000);
    var ore = [], n0 = accesi(P);
    W.clicca(P, /Veloce/);
    var oss = setInterval(function () { var n = accesi(P); if (n > n0 + ore.length) ore.push(Date.now()); }, 50);
    await W.aspetta(function () { return ore.length >= 4; }, 30000);
    clearInterval(oss); W.clicca(P, /A mano/);
    if (ore.length < 4) no("col ritmo i numeri non escono (" + ore.length + ")");
    // numero + modo di dire = 1,2 + 0,35 + 1,2 s: il numero dopo non prima di 2,9 s (prima della voce del nonno: 1,5 s)
    var passi = []; for (var i = 1; i < ore.length; i++) passi.push(ore[i] - ore[i - 1]);
    if (passi.some(function (p) { return p < 2800; })) no("il numero dopo esce mentre il nonno parla ancora (" + passi.join(", ") + " ms)");
    var err = (P.__err || []); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "un numero ogni " + passi.map(function (p) { return (p / 1000).toFixed(1); }).join(" / ") + " s (il nonno finisce prima)";
  } });
  COPIONE.aggiungi("tb12", { nome: "La voce del nonno: se i file non arrivano (rete giù) parla la voce del telefono", fai: async function () {
    var P = await W.apriTel("Nonno3", { x: 0, profilo: PAPPONE, prima: function (w) { TB.prima({ ms: 300 })(w); voceFinta(w); w.__nnRotto = true; } });
    var tess = await W.aspetta(function () { return A.tessera(P, "Tombola"); }, 6000); tess.click(); await W.dorme(500);
    var bm = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".modo-grande, button"), function (b) { return /Il cartellone/.test(b.textContent) && b.offsetParent; }); }, 5000); bm.click();
    if (!await W.aspetta(function () { return P.document.querySelector(".tb-cartellone"); }, 5000)) no("il cartellone non si apre");
    await W.dorme(1500);
    var r0 = P.__robot.length, t0 = await estraiUno(P);
    if (!await W.aspetta(function () { return P.__robot.length > r0; }, 3000)) no("senza i file del nonno non parla nessuno");
    if (ultimoGruppo(P, t0)) no("parla il nonno senza file");
    var err = (P.__err || []); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "rete giù: parla il telefono («" + P.__robot[P.__robot.length - 1] + "»)";
  } });

})();
