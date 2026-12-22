// 🧩 IL CRUCIRUOTA COME IN TV (8 dic 2026, il proprietario: «io ti avevo chiesto di farla come il programma di Gerry Scotti… le
// lettere nel CruciRuota devono essere a chiamata, come la ruota normale»). Le regole del programma e le fonti:
// D:/SG-ruota-prove/cruci-scotti/REGOLE.md
// Uso: prova.js --porta P --carica preferiti/ruota2.js,ruota-cruci/prove.js --prova cr1,cr2,cr3,cr4,cr5 --rifai
// (ruota2.js serve per le regole della prova sull'host: apriTel(nome, { spiaRv: true }) e w.__impR)
//
// cr1 il motore: il CruciRuota è l'ultima manche normale prima del giro finale (al posto di una manche col Mistero), si spegne
//     dalle regole; il tabellone è il cruciverba tutto coperto e NESSUNA lettera esce da sola; le consonanti si chiamano girando
//     (una lettera in un incrocio conta una volta), si comprano le vocali, una lettera che non c'è passa il turno; si risolve solo
//     scrivendo TUTTE le parole (una parola sbagliata = turno perso); nella foto mai le parole prima della fine; il tempo per
//     scrivere cresce con le caselle (60-120 s, una frase 60 s, frase lampo e giro finale 35 s); il cursore va parola per parola.
// cr2 online in 3 (Paky tiene la partita, Luca e Giulia dal link) + Dina che guarda col link, 2 manche: la seconda è il CruciRuota.
//     La finestra che spiega; il tabellone coperto su tutti i telefoni e per 6 s non esce nessuna lettera; Luca chiama una
//     consonante dal suo telefono e la vedono tutti; Giulia risolve dal suo telefono scrivendo con la tastiera (il cursore va una
//     parola alla volta, chi guarda vede le lettere dal vivo), il tempo è quello del cruciverba; la manche finisce, Giulia incassa.
// cr3 contro i Bot (2 Bot, Difficile), 2 manche: la partita arriva in fondo da sola, la seconda manche è il cruciverba e qualcuno
//     la risolve (Paky passa sempre la mano sbagliando apposta).
// cr4 sullo stesso telefono in 2, 2 manche: il CruciRuota si gioca e si risolve dalla tastiera dello stesso telefono.
// cr5 la finale e la busta SPENTE: classifica dopo l'ultima manche, regole senza finale, ripresa a metà finale (vedi sotto).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(p) { throw new Error("NO: " + p); }
  function base(ch) { return { "À": "A", "È": "E", "É": "E", "Ì": "I", "Ò": "O", "Ù": "U" }[ch] || ch; }
  function vm(C) { return W.vmDi(C) || {}; }
  function tocca(w, b) {
    var Ev = w.PointerEvent || w.MouseEvent;
    ["pointerdown", "pointerup"].forEach(function (t) { b.dispatchEvent(new Ev(t, { bubbles: true, cancelable: true, pointerId: 5, pointerType: "touch", isPrimary: true })); });
    b.click();
  }
  function vis(w, e) { return !!e && e.getClientRects().length > 0 && w.getComputedStyle(e).visibility !== "hidden"; }
  function lettera(w, L) { return [].find.call(w.document.querySelectorAll(".ru-qwerty .ru-btn.lettera, .ru-azioni .ru-btn.lettera"), function (b) { return b.textContent === L && !b.disabled && vis(w, b); }) || null; }
  function tasto(w, re) { return [].find.call(w.document.querySelectorAll(".ru-azioni button, .ru-spg button, button"), function (b) { return re.test(b.textContent) && !b.disabled && vis(w, b); }) || null; }
  async function finche(fino, passo, ms, perche) {
    var t = Date.now() + (ms || 60000);
    while (Date.now() < t) {
      var x = fino(); if (x) return x;
      try { if (passo) await passo(); } catch (e) { if (/^NO:/.test(e.message)) throw e; }
      await W.dorme(250);
    }
    no((typeof perche === "function" ? perche() : perche) || "non si arriva al punto della prova");
  }
  // scrive dalla tastiera tutte le caselle coperte, nell'ordine in cui va il cursore (parola per parola)
  async function scriviTutto(w, frase, tab, R) {
    var ord = R.ordineBuchi(tab) || null, buchi = [];
    for (var i = 0; i < tab.length; i++) if (tab.charAt(i) === "_") buchi.push(i);
    var seq = ord ? ord.map(function (b) { return buchi[b]; }) : buchi;
    for (var k = 0; k < seq.length; k++) { var b = lettera(w, base(frase.charAt(seq[k]))); if (!b) return false; tocca(w, b); await W.dorme(60); }
    return true;
  }

  COPIONE.aggiungi("cr1", { nome: "CruciRuota come in TV: il motore (manche vera, lettere a chiamata, si risolve con tutte le parole, il tempo)", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }); if (!w.__RUOTA && w.SGCuore && w.SGCuore.scaricaGioco) await w.SGCuore.scaricaGioco(w.SGCuore.giocoDa("ruota"));
    var R = w.__RUOTA, L = [];
    var gg = [{ id: "a", nome: "Paky" }, { id: "b", nome: "Luca" }, { id: "c", nome: "Bea" }];
    // dove sta nella partita
    function scaletta(tot, vel, cruci) {
      var P = R.creaPartita(gg, tot, { prenota: false, express: true, veloce: vel, mistero: true, cruci: cruci !== false }), out = [];
      for (var m = 1; m <= tot; m++) { P.nuovaManche(); out.push(P.cruci ? "C" + (P.mist ? "?" : "") : P.veloce ? "V" : P.mist ? "M" : "N"); P.fase = "finemanche"; }
      return out.join("");
    }
    var att = { "3v": "MCV", "4v": "NMCV", "5v": "NNMCV", "4": "NNMC", "2v": "MV", "1": "M" };
    Object.keys(att).forEach(function (k) { var s = scaletta(+k.charAt(0), k.length > 1); if (s !== att[k]) no(k.charAt(0) + " manche" + (k.length > 1 ? " col giro finale" : "") + ": " + s + " invece di " + att[k]); });
    if (scaletta(4, true, false).indexOf("C") >= 0) no("il CruciRuota c'è anche spento dalle regole");
    L.push("manche: 3 → M C V, 4 → N M C V, 5 → N N M C V (C = CruciRuota, M = Mistero, V = giro finale); spento dalle regole niente");
    // la manche del cruciverba
    var P = R.creaPartita(gg, 2, { prenota: false, express: false, veloce: false, mistero: false, cruci: true });
    P.nuovaManche(); P.fase = "finemanche"; P.nuovaManche();
    if (!P.cruci || !R.eCruci(P.frase) || P.lampo) no("la seconda manche non è il cruciverba (" + P.frase + ")");
    var v = P.vista(), parole = R.paroleDi(P.frase).map(function (q) { return q.celle.map(function (i) { return P.frase.charAt(i); }).join(""); });
    if (!v.cruci || /[A-Z]/.test(v.tab.replace(/[#|]/g, ""))) no("all'inizio il tabellone non è tutto coperto: " + v.tab);
    if (parole.length !== 4) no("il cruciverba ha " + parole.length + " parole");
    var js = JSON.stringify(v); parole.forEach(function (p) { if (p.length > 3 && js.indexOf(p) >= 0) no("nella foto c'è la parola " + p); });
    if (P.lampoRivela && P.lampoRivela()) no("una lettera esce da sola");
    // la consonante: girando, una volta per casella (gli incroci contano una volta)
    var Lc = "NRTLSCDMPVGBFZ".split("").filter(function (x) { return P.occ(x) > 0; })[0], n = P.frase.split("").filter(function (ch) { return base(ch) === Lc; }).length;
    var tp = P.giocatori[P.turno]; P.fase = "consonante"; P.spicchio = 0;
    P.consonante(Lc);
    if (tp.soldi !== 500 * n || P.fase !== "gira") no("la " + Lc + " (" + n + " caselle) dà " + tp.soldi + " (fase " + P.fase + ")");
    if (P.vista().tab.split("").filter(function (ch) { return ch === Lc; }).length !== n) no("la " + Lc + " non si scopre in tutte le sue caselle");
    // la vocale si compra
    var Vc = ["E", "A", "I", "O", "U"].filter(function (x) { return P.occ(x) > 0; })[0];
    if (!P.compra() || !P.vocale(Vc) || tp.soldi !== 500 * n - 300) no("la vocale non si compra");
    // una lettera che non c'è: il turno passa
    var fuori = "QWXKJYHBFZ".split("").filter(function (x) { return P.occ(x) === 0 && !P.chiamate[x]; })[0];
    P.fase = "consonante"; P.spicchio = 0; P.consonante(fuori);
    if (P.giocatori[P.turno] === tp) no("la " + fuori + " non c'è ma il turno non passa");
    L.push("la " + Lc + " (" + n + " caselle) +" + 500 * n + ", la " + Vc + " comprata, la " + fuori + " non c'è: tocca al prossimo");
    // si risolve SOLO con tutte le parole
    var tp2 = P.giocatori[P.turno], tab = R.coperta(P.frase, P.rivelate), prime = R.paroleDi(P.frase)[0].celle;
    var tre = tab.split("").map(function (ch, i) { return ch !== "_" ? ch : prime.indexOf(i) >= 0 ? "?" : P.frase.charAt(i); }).join("");
    P.fase = "gira"; P.risolvi(); P.soluzione(tre);
    if (P.fase === "finemanche" || P.giocatori[P.turno] === tp2) no("con una parola mancante la manche finisce o il turno non passa (" + P.fase + ")");
    var tp3 = P.giocatori[P.turno]; P.fase = "gira"; P.risolvi(); P.soluzione(tab.split("").map(function (ch, i) { return ch === "_" ? P.frase.charAt(i) : ch; }).join(""));
    if (P.fase !== "finemanche" || !P.vince || P.vince.id !== tp3.id || P.vince.vincita < 1000) no("scritte tutte le parole la manche non finisce (" + P.fase + ")");
    L.push("una parola mancante = turno perso; tutte le parole = manche vinta (" + P.vince.vincita + ")");
    // il tempo per scrivere
    var tt = R.tempoCruci("_".repeat(12)), tm = R.tempoCruci("_".repeat(40)), t0 = R.tempoCruci("_".repeat(22));
    if (R.T_RISOLVI !== 60000 || tt !== 60000 || tm !== 120000 || t0 !== 85000) no("i tempi: frase " + R.T_RISOLVI + ", cruciverba 12/22/40 caselle " + tt + "/" + t0 + "/" + tm);
    L.push("tempo: frase 60 s, cruciverba 12 caselle 60 s, 22 → 85 s, 40 → 120 s");
    // il cursore parola per parola: le caselle di ogni parola di fila
    var tabV = R.coperta(P.frase, {}), ord = R.ordineBuchi(tabV), buchi = [];
    for (var i = 0; i < tabV.length; i++) if (tabV.charAt(i) === "_") buchi.push(i);
    var seq = ord.map(function (b) { return buchi[b]; }), pos = 0;
    R.paroleDi(tabV).sort(function (a, b) { return a.celle[0] - b.celle[0]; }).forEach(function (q) {
      var nuove = q.celle.filter(function (c) { return seq.indexOf(c) >= pos; });
      nuove.forEach(function (c, j) { if (seq.indexOf(c) !== pos + j) no("il cursore non scrive la parola " + q.celle.join(",") + " di fila"); });
      pos += nuove.length;
    });
    if (seq.length !== buchi.length) no("il cursore salta delle caselle");
    L.push("il cursore va parola per parola (" + seq.length + " caselle)");
    return L.join(" · ");
  } });

  // online in 3 + chi guarda: Luca chiama una consonante, Giulia risolve dal suo telefono
  COPIONE.aggiungi("cr2", { nome: "CruciRuota online in 3 + chi guarda: lettere solo a chiamata, si risolve con tutte le parole dal telefono", fai: async function () {
    var L = [];
    var P = await W.apriTel("Paky", { x: 0, spiaRv: true, spiega: true, prima: function (w) { w.__impR = { manche: 2, prenota: false, express: false, veloce: false, mistero: false, finale: false, cruci: true }; } });
    var C = await W.apriStanza(P, "La Ruota della Fortuna");
    var Lw = await W.apriTel("Luca", { hash: "gioco=ruota&stanza=" + C, x: 185 }), Gw = await W.apriTel("Giulia", { hash: "gioco=ruota&stanza=" + C, x: 370 });
    if (!await W.aspetta(function () { return A.contaDentro(vm(C)) === 3; }, 12000)) no("in saletta non sono in 3");
    await W.dorme(400);
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 6000)) no("l'host non ha «Comincia»");
    var Dw = await W.apriTel("Dina", { hash: "gioco=ruota&stanza=" + C + "&guarda=1", x: 555 });
    function idDi(n) { return (vm(C).giocatori || []).filter(function (g) { return g.nome === n; })[0].id; }
    await finche(function () { return (vm(C).giocatori || []).length === 3 && vm(C).fase; }, null, 30000, "la partita non parte");
    var ID = { Paky: "host", Luca: idDi("Luca"), Giulia: idDi("Giulia") };
    function nomeDi(id) { return Object.keys(ID).filter(function (n) { return ID[n] === id; })[0]; }
    function az(n, a, x) { if (n === "Paky") { if (P.__cbR) P.__cbR.onMsg("host", { t: "azione", a: a, x: x }); } else W.reteDi(n).invia({ t: "azione", a: a, x: x }); }
    var Q = function () { return P.__RUOTA.ultima; };
    // manche 1: chi è di turno risolve subito
    await finche(function () { var q = Q(); if (q && q.fase === "spiega") az("Paky", "avanti", vm(C).kAv), az("Luca", "avanti", vm(C).kAv), az("Giulia", "avanti", vm(C).kAv); return q && q.fase === "gira" && q.manche === 1 && !vm(C).sigla; }, null, 60000, "la prima manche non comincia");
    var chi = nomeDi(Q().giocatori[Q().turno].id); az(chi, "risolvi"); await W.dorme(300); az(chi, "soluzione", Q().frase);
    await finche(function () { return Q().fase === "finemanche"; }, null, 8000, "la prima manche non finisce");
    var kAv = vm(C).kAv; az("Luca", "avanti", kAv); az("Giulia", "avanti", kAv); az("Paky", "avanti", kAv);
    // manche 2: la finestra del CruciRuota
    await finche(function () { return Q().manche === 2 && Q().fase === "spiega"; }, null, 15000, "non arriva la finestra della manche 2");
    var box = await W.aspetta(function () { var b = Gw.document.querySelector(".ru-spg.on"); return b && /CruciRuota/.test(b.textContent) ? b : null; }, 6000);
    if (!box || !/TUTTE le parole/.test(box.textContent)) no("la finestra del CruciRuota dice «" + (box ? box.textContent : "") + "»");
    L.push("finestra del CruciRuota: «scrivi TUTTE le parole»");
    var k2 = vm(C).kAv; az("Luca", "avanti", k2); az("Giulia", "avanti", k2); az("Paky", "avanti", k2);
    await finche(function () { return Q().fase === "gira" && Q().cruci; }, null, 10000, "la manche del cruciverba non comincia");
    // tutto coperto e niente lettere da sole, su tutti i telefoni (anche chi guarda)
    var t0 = vm(C).tab; if (!/#/.test(t0) || /[A-Z]/.test(t0.replace(/[#|]/g, ""))) no("all'inizio il tabellone: " + t0);
    await W.dorme(6000);
    if (vm(C).tab !== t0 && Q().fase === "gira") no("senza chiamare niente sono uscite delle lettere");
    [["Paky", P], ["Luca", Lw], ["Giulia", Gw], ["Dina", Dw]].forEach(function (x) {
      var w = x[1], tab = w.document.querySelector(".ru-tab");
      if (!tab || !tab.classList.contains("cruci")) no(x[0] + " non vede il cruciverba");
      if (!/CRUCIRUOTA/.test((w.document.querySelector(".ru-cat") || {}).textContent || "")) no(x[0] + " non legge «🧩 CRUCIRUOTA» in alto");
      if (w.document.querySelectorAll(".ru-tab .ru-cella.coperta").length < 10) no(x[0] + " non vede le caselle coperte");
    });
    L.push("tabellone coperto su tutti (anche Dina che guarda), 6 s senza lettere");
    // finché non tocca a Luca, chi è di turno perde il turno (soluzione sbagliata)
    await finche(function () {
      var q = Q(); if (q.fase !== "gira") return false;
      if (q.giocatori[q.turno].id === ID.Luca) return true;
      var n = nomeDi(q.giocatori[q.turno].id); az(n, "risolvi"); setTimeout(function () { az(n, "soluzione", "SBAGLIATA"); }, 250);
      return false;
    }, function () { return W.dorme(700); }, 15000, "non tocca a Luca");
    // Luca gira e chiama una consonante che c'è (riprova se esce uno spicchio speciale)
    var Lc = null, n0 = 0;
    await finche(function () {
      var q = Q();
      if (q.fase === "consonante" && q.giocatori[q.turno].id === ID.Luca) {
        Lc = "NRTLSCDMPVGBFZ".split("").filter(function (x) { return q.occ(x) > 0 && !q.chiamate[x]; })[0];
        n0 = q.occ(Lc); az("Luca", "lettera", Lc); return true;
      }
      if (q.fase === "gira" && q.giocatori[q.turno].id === ID.Luca) { q.__forza = 1; az("Luca", "gira", { f: 0.5, d: 1 }); }
      else if (q.fase === "gira") { var n = nomeDi(q.giocatori[q.turno].id); az(n, "risolvi"); setTimeout(function () { az(n, "soluzione", "SBAGLIATA"); }, 250); }
      return false;
    }, function () { return W.dorme(1500); }, 60000, "Luca non arriva a chiamare una consonante");
    var conta = await W.aspetta(function () { var t = vm(C).tab; return t.split("").filter(function (c) { return c === Lc; }).length === n0 ? t : null; }, 6000);
    if (!conta) no("la " + Lc + " non si scopre");
    await W.dorme(1500);
    [["Giulia", Gw], ["Dina", Dw]].forEach(function (x) { var vis0 = [].filter.call(x[1].document.querySelectorAll(".ru-tab .ru-cella"), function (d) { return d.textContent === Lc; }).length; if (vis0 !== n0) no(x[0] + " vede " + vis0 + " " + Lc + " invece di " + n0); });
    L.push("Luca chiama la " + Lc + ": " + n0 + " caselle, le vedono tutti");
    // Giulia risolve dal suo telefono
    await finche(function () {
      var q = Q(); if (q.fase !== "gira" && q.fase !== "consonante") return false;
      if (q.fase === "gira" && q.giocatori[q.turno].id === ID.Giulia) return true;
      var n = nomeDi(q.giocatori[q.turno].id);
      if (q.fase === "consonante") { var f = "QWXKJYH".split("").filter(function (x) { return q.occ(x) === 0 && !q.chiamate[x]; })[0]; az(n, "lettera", f); }
      else { az(n, "risolvi"); setTimeout(function () { az(n, "soluzione", "SBAGLIATA"); }, 250); }
      return false;
    }, function () { return W.dorme(800); }, 20000, "non tocca a Giulia");
    await W.dorme(600);
    var br = await W.aspetta(function () { return tasto(Gw, /Risolvi/); }, 5000); if (!br) no("Giulia non ha «💡 Risolvi»");
    tocca(Gw, br);
    if (!await W.aspetta(function () { return Q().fase === "risolvi"; }, 4000)) no("Giulia non passa a risolvere");
    await W.dorme(500);
    var tempo = vm(C).tempoTot, tabR = vm(C).tab, R = Gw.__RUOTA;
    if (tempo !== R.tempoCruci(tabR)) no("il tempo per scrivere è " + tempo + " (doveva essere " + R.tempoCruci(tabR) + ")");
    if (!/scrivi TUTTE le parole/i.test(Gw.document.body.innerText)) no("Giulia non legge «scrivi TUTTE le parole»");
    var frase = Q().frase;
    // le prime lettere: il cursore va lungo la parola 1 e chi guarda le vede dal vivo
    if (!await scriviTutto(Gw, frase, tabR, R)) no("Giulia non riesce a scrivere");
    var vivo = await W.aspetta(function () { return [].filter.call(Dw.document.querySelectorAll(".ru-tab .ru-cella.scritta"), function (d) { return d.textContent; }).length >= 3; }, 5000);
    if (!vivo) no("Dina non vede le lettere di Giulia dal vivo");
    var ok = tasto(Gw, /✓ Risolvi/); if (!ok) no("«✓ Risolvi» spento con tutte le caselle scritte");
    tocca(Gw, ok);
    if (!await W.aspetta(function () { return Q().fase === "finemanche" || Q().fase === "fine" || Q().classifica; }, 6000)) no("scritte tutte le parole la manche non finisce (" + Q().fase + ")");
    if (!Q().vince || Q().vince.id !== ID.Giulia) no("non vince Giulia");
    L.push("Giulia scrive tutte le parole (" + (tabR.match(/_/g) || []).length + " caselle, " + tempo / 1000 + " s) e vince la manche");
    return L.join(" · ");
  } });

  // contro i Bot: la partita arriva in fondo e il cruciverba lo risolve qualcuno
  COPIONE.aggiungi("cr3", { nome: "CruciRuota contro i Bot: la manche del cruciverba si gioca e si chiude", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0, spiaRv: true, prima: function (w) { w.__impR = { manche: 2, prenota: false, express: true, veloce: false, mistero: false, finale: false, cruci: true, difficolta: "difficile", avversari: 2 }; } });
    var tess = await W.aspetta(function () { return A.tessera(w, "La Ruota della Fortuna"); }, 8000); if (!tess) no("non trovo la Ruota"); tess.click(); await W.dorme(400);
    if (!await W.aspetta(function () { return W.clicca(w, /Contro i Bot/, ".modo-grande"); }, 6000)) no("niente «Contro i Bot»");
    await W.dorme(500); if (!W.clicca(w, /Comincia/)) no("niente «Comincia»");
    var Q = function () { return w.__RUOTA && w.__RUOTA.ultima; }, visto = false, chiamate = 0, ris = null;
    await finche(function () {
      var q = Q(); if (!q) return false;
      if (q.manche === 2 && q.cruci) { visto = true; chiamate = Object.keys(q.chiamate).length; }
      if (q.fase === "finemanche" && q.manche === 2 && q.vince) ris = q.vince;
      return ris || q.fase === "fine" || q.classifica;
    }, async function () {
      var q = Q(); if (!q || q.giocatori[q.turno].id !== "host") return;
      // Paky passa sempre la mano: risolve sbagliando
      if (q.fase === "gira") { var b = tasto(w, /Risolvi/); if (b) { tocca(w, b); await W.dorme(300); } }
      if (q.fase === "risolvi") { var r = tasto(w, /Rinuncio|Indietro/); if (r) tocca(w, r); }   // (senza scrivere: la prima volta «Indietro», poi «Rinuncio»)
    }, 420000, function () { return "contro i Bot la manche del cruciverba non si chiude (" + (Q() ? "manche " + Q().manche + ", fase " + Q().fase + ", tocca a " + Q().giocatori[Q().turno].nome + ", lettere " + Object.keys(Q().chiamate).join("") : "") + ")"; });
    if (!visto) no("la seconda manche non era il cruciverba");
    if (!ris) no("nessuno ha risolto il cruciverba");
    var nome = Q().giocatori.filter(function (g) { return g.id === ris.id; })[0].nome;
    return "il cruciverba lo risolve " + nome + " (+" + ris.vincita + ") dopo " + chiamate + " lettere chiamate";
  } });

  // sullo stesso telefono in 2
  COPIONE.aggiungi("cr4", { nome: "CruciRuota sullo stesso telefono: si chiama, si scrive e si risolve dalla tastiera", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0, spiaRv: true, prima: function (w) { w.__impR = { manche: 2, prenota: false, express: false, veloce: false, mistero: false, finale: false, cruci: true }; } });
    var tess = await W.aspetta(function () { return A.tessera(w, "La Ruota della Fortuna"); }, 8000); if (!tess) no("non trovo la Ruota"); tess.click(); await W.dorme(400);
    if (!await W.aspetta(function () { return W.clicca(w, /Sullo stesso telefono/, ".modo-grande"); }, 6000)) no("niente «Sullo stesso telefono»");
    if (!await W.aspetta(function () { return w.document.querySelector(".sala-riga input"); }, 3000)) no("non si scrivono i nomi");
    while (w.document.querySelectorAll(".sala-riga input").length < 2) { if (!W.clicca(w, /Aggiungi giocatore/)) break; await W.dorme(80); }
    [].forEach.call(w.document.querySelectorAll(".sala-riga input"), function (c, k) { c.value = ["Paky", "Luca"][k] || ""; c.dispatchEvent(new w.Event("input", { bubbles: true })); });
    W.clicca(w, /Avanti/); await W.dorme(300);
    if (!W.clicca(w, /Comincia/)) no("niente «Comincia»");
    var Q = function () { return w.__RUOTA && w.__RUOTA.ultima; }, L = [];
    async function passa() { var b = tasto(w, /^📱|Sono |Tocca a/); if (b && /Sono|📱/.test(b.textContent)) { tocca(w, b); await W.dorme(300); } }
    // manche 1: chi è di turno risolve subito
    await finche(function () { var q = Q(); return q && q.fase === "gira" && q.manche === 1; }, passa, 60000, "la prima manche non comincia");
    await W.dorme(2000);
    var b1 = await W.aspetta(function () { return tasto(w, /Risolvi/); }, 6000); if (!b1) no("niente «💡 Risolvi» nella manche 1");
    tocca(w, b1); await W.dorme(400);
    if (!await scriviTutto(w, Q().frase, Q().vista().tab, w.__RUOTA)) no("non riesco a scrivere la frase");
    tocca(w, tasto(w, /✓ Risolvi/));
    await finche(function () { return Q().fase === "finemanche"; }, null, 8000, "la manche 1 non finisce");
    var av = await W.aspetta(function () { return tasto(w, /Avanti|Prossima/); }, 8000); if (av) tocca(w, av);
    await finche(function () { var q = Q(); return q.manche === 2 && q.cruci && q.fase === "gira"; }, async function () { var b = tasto(w, /Ho capito/); if (b) tocca(w, b); await passa(); }, 30000, "la manche del cruciverba non comincia");
    await W.dorme(2000);
    if (!w.document.querySelector(".ru-tab.cruci")) no("niente cruciverba sul tabellone");
    // si gira la ruota col dito finché esce una cifra, si chiama una consonante
    var q = Q(), Lc = null;
    await finche(function () {
      q = Q();
      if (q.fase === "consonante") { Lc = "NRTLSCDMPVGBFZ".split("").filter(function (x) { return q.occ(x) > 0 && !q.chiamate[x]; })[0]; return true; }
      return false;
    }, async function () { await passa(); if (Q().fase === "gira") await W.spingiRuota(w, 0.4); await W.dorme(2500); }, 90000, "la ruota non si ferma su una cifra");
    await W.dorme(600);
    var bl = lettera(w, Lc); if (!bl) no("niente tasto " + Lc); tocca(w, bl); await W.dorme(250);
    var bc = tasto(w, new RegExp("Chiama la " + Lc)); if (bc) tocca(w, bc);
    if (!await W.aspetta(function () { return Q().chiamate[Lc]; }, 4000)) no("la " + Lc + " non si chiama");
    L.push("girata la ruota e chiamata la " + Lc);
    // ora risolve chi è di turno, dalla tastiera
    await finche(function () { return Q().fase === "gira"; }, passa, 15000, "dopo la consonante non si torna a girare");
    await W.dorme(1200); await passa();
    var b2 = await W.aspetta(function () { return tasto(w, /Risolvi/); }, 6000); if (!b2) no("niente «💡 Risolvi» nel cruciverba");
    tocca(w, b2); await W.dorme(500);
    var tab = Q().vista().tab;
    if (!await scriviTutto(w, Q().frase, tab, w.__RUOTA)) no("non riesco a scrivere il cruciverba");
    var ok = tasto(w, /✓ Risolvi/); if (!ok) no("«✓ Risolvi» spento");
    tocca(w, ok);
    if (!await W.aspetta(function () { return Q().fase === "finemanche" || Q().classifica; }, 6000)) no("il cruciverba scritto tutto non chiude la manche (" + Q().fase + ")");
    L.push("cruciverba scritto (" + (tab.match(/_/g) || []).length + " caselle) e risolto");
    return L.join(" · ");
  } });
  // ---- cr5: 🚫 la finale e la busta SPENTE (8 dic 2026, il proprietario: «Togliamo le 3 manche finali»): la partita finisce
  // dopo l'ultima manche con la classifica dei totali, niente busta (nemmeno a pari merito); niente «🏆 Finale» nelle regole;
  // online, una partita salvata a metà della finale (prima di spegnerla) riprende e finisce subito con la classifica giusta ----
  COPIONE.aggiungi("cr5", { nome: "Ruota senza finale né busta: classifica dopo l'ultima manche, regole senza finale, ripresa a metà finale", fai: async function () {
    var L = [];
    var w0 = await W.apriTel("Prova", { x: 0 }); if (!w0.__RUOTA && w0.SGCuore && w0.SGCuore.scaricaGioco) await w0.SGCuore.scaricaGioco(w0.SGCuore.giocoDa("ruota"));
    var R = w0.__RUOTA, g = w0.SGCuore && w0.SGCuore.giocoDa ? w0.SGCuore.giocoDa("ruota") : null;
    var gg = [{ id: "a", nome: "Paky" }, { id: "b", nome: "Luca" }, { id: "c", nome: "Matt", bot: true }];
    function fine1(tot, modo) {
      var Q = R.creaPartita(gg, 1, { prenota: false, express: false, veloce: false, finale: true, mistero: false, cruci: false, modo: modo || "online" });
      Q.nuovaManche(); Q.turno = 0; Q.risolvi(); Q.soluzione(Q.frase);
      if (Q.fase !== "finemanche") no("motore: la manche non finisce (" + Q.fase + ")");
      Object.keys(tot).forEach(function (id) { Q.trova(id).totale = tot[id]; });
      Q.dopoManche(); return Q;
    }
    var Q = fine1({ a: 3000, b: 1000, c: 100 });
    if (Q.fase !== "fine" || Q.fin || Q.busta || !Q.classifica || Q.classifica[0].id !== "a" || Q.classifica[0].punti !== 3000) no("dopo l'ultima manche: " + Q.fase + " " + JSON.stringify(Q.classifica) + (Q.busta ? " busta" : "") + (Q.fin ? " finale" : ""));
    Q = fine1({ a: 3000, b: 3000, c: 100 });
    if (Q.fase !== "fine" || Q.busta || Q.classifica[0].pos !== 1 || Q.classifica[1].pos !== 1) no("pari merito: " + Q.fase + " " + JSON.stringify(Q.classifica));
    Q = fine1({ a: 0, b: 0, c: 0 }, "telefono"); if (Q.fase !== "fine" || Q.busta) no("sullo stesso telefono c'è ancora la busta (" + Q.fase + ")");
    // una partita a metà della finale o della busta (salvata prima dello spegnimento): finisce subito, coi totali
    Q = R.creaPartita(gg, 1, { prenota: false, express: false, veloce: false, finale: false, mistero: false, modo: "online" });
    Q.nuovaManche(); Q.trova("a").totale = 2000; Q.trova("b").totale = 4500; Q.fase = "ftempo"; Q.fin = { b: 2, ids: ["a", "b", "c"], g: {} };
    if (!Q.finisciSenza() || Q.fase !== "fine" || Q.fin || !Q.classifica || Q.classifica[0].id !== "b" || Q.classifica[0].punti !== 4500) no("ripresa a metà finale: " + Q.fase + " " + JSON.stringify(Q.classifica));
    Q = R.creaPartita(gg, 1, { prenota: false, express: false, veloce: false, finale: false, mistero: false, modo: "online" });
    Q.nuovaManche(); Q.fase = "spiega"; Q.spg = { t: "buste", poi: "fbusta", n: 1 }; Q.busta = { id: "a", nome: "Paky", n: 5 };
    if (!Q.finisciSenza() || Q.fase !== "fine" || Q.busta) no("ripresa prima della busta: " + Q.fase);
    L.push("motore: classifica subito dopo l'ultima manche, pari merito senza busta, ripresa a metà finale o busta = classifica");
    // le regole: niente finale né busta
    var reg = g && g.regole ? g.regole.join(" ") : "";
    if (!reg || /<b>Finale<\/b>|<b>La busta<\/b>|Speed Coins/.test(reg)) no("le regole parlano ancora di finale o busta");
    if (g && /busta|tabelloni per tutti/.test(g.descrizione || "")) no("la descrizione parla ancora di busta o finale: " + g.descrizione);
    // la ripresa vera: online in 3, la finale accesa, l'host ricarica a metà della finale con la finale SPENTA
    W.__cr5Spenta = false;
    var imp = { manche: 1, prenota: false, express: false, veloce: false, mistero: false, finale: true, cruci: false };
    var P = await W.apriTel("Paky", { x: 0, spiaRv: true, prima: function (w) { if (!W.__cr5Spenta) w.__RUOTA_FINALE = true; w.__impR = imp; } });
    var C = await W.apriStanza(P, "La Ruota della Fortuna");
    var Lw = await W.apriTel("Luca", { hash: "gioco=ruota&stanza=" + C, x: 185 }), Gw = await W.apriTel("Giulia", { hash: "gioco=ruota&stanza=" + C, x: 370 });
    if (!await W.aspetta(function () { return A.contaDentro(vm(C)) === 3; }, 12000)) no("in saletta non sono in 3");
    await W.dorme(400);
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 6000)) no("l'host non ha «Comincia»");
    await finche(function () { return vm(C).fase === "gira" && !vm(C).sigla; }, null, 60000, "la manche non comincia");
    var ID = {}; (vm(C).giocatori || []).forEach(function (x) { ID[x.id] = x.nome; });
    function az(n, a, x) { var pw = W.finestra("Paky"); if (n === "Paky") { if (pw.__cbR) pw.__cbR.onMsg("host", { t: "azione", a: a, x: x }); } else W.reteDi(n).invia({ t: "azione", a: a, x: x }); }
    var chi = ID[vm(C).turno], fr = P.__RUOTA.ultima.frase;
    az(chi, "risolvi"); await W.dorme(300); az(chi, "soluzione", fr);
    await finche(function () { return vm(C).fase === "finemanche"; }, null, 8000, "la manche non finisce");
    var kAv = vm(C).kAv; az("Luca", "avanti", kAv); az("Giulia", "avanti", kAv); az("Paky", "avanti", kAv);
    await finche(function () { var f = vm(C).fase; return f === "flettere" || f === "ftempo"; }, null, 20000, "con la finale accesa non arriva la finale");
    await W.dorme(2600);   // (la partita si ricorda ogni 2 secondi)
    var tot = {}; (vm(C).giocatori || []).forEach(function (x) { tot[x.nome] = x.totale; });
    var sPrima = (W.statoStanza(C) || {})._s;
    W.__cr5Spenta = true; W.finestra("Paky").__cbR = null;
    await W.ricarica("Paky");
    var v = await W.aspetta(function () { var s = W.statoStanza(C) || {}, x = vm(C); return s._s && s._s !== sPrima && x.fase === "fine" && x.classifica ? x : null; }, 25000);
    if (!v) no("ripresa a metà della finale spenta: la partita non finisce (fase " + vm(C).fase + ")");
    if (v.busta || v.fin) no("dopo la ripresa c'è ancora " + (v.busta ? "la busta" : "la finale"));
    v.classifica.forEach(function (r) { if (r.punti !== tot[r.nome]) no("in classifica " + r.nome + " ha " + r.punti + " invece di " + tot[r.nome]); });
    var cl = await W.aspetta(function () { var t = W.testo(Lw); return Lw.document.querySelector(".classifica") && !/busta/i.test(t) ? t : null; }, 15000);
    if (!cl) no("sul telefono di Luca niente classifica (o parla di busta): «" + W.testo(Lw).replace(/\s+/g, " ").slice(0, 120) + "»");
    L.push("online: ricaricato a metà finale → classifica " + v.classifica.map(function (r) { return r.nome + " " + r.punti; }).join(", "));
    return L.join(" · ");
  } });
})();
