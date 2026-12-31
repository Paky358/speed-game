// 🏅 PROVE DELL'ALBO D'ORO DELLA MINI ASTA (12 dic 2026; decisioni in docs/giochi/astafanta-classifica.md). Profili e amici FINTI.
// Uso: prova.js --porta 8991 --carica preferiti/asta-albo.js --prova ab1,ab2,ab3,ab4
// ab1 La partita online di tf1 (in 3 + Bea che guarda col link): sul podio ognuno dei 3 scrive il suo record nella scheda pubblica (una
//     volta sola, mai prima del podio), valido (5 calciatori veri, punti = somma dei fantavoti), la copia nel profilo (recS/recW), la
//     vittoria (aV) solo a chi vince; Bea niente; l'avviso «🔥 Nuovo record!».
// ab2 Sullo stesso telefono (tf2) niente albo: nessuna scheda scritta, nessun recS.
// ab3 La pagina «🏅 Mini Asta» in Classifica: le 4 combinazioni (Tutti/Amici × Settimana/Di sempre), l'ordine (punti, a pari la rosa meno
//     cara, a pari anche quella chi l'ha fatto prima), i record finti e quelli di un'altra settimana fuori, la mia riga col mio posto
//     quando sono fuori dai primi; la formazione che si apre (5 mezzi busti) e si chiude col ✕ e col tasto indietro; cambiando scelta
//     si ridisegna solo la lista (niente lampeggio).
// ab4 La settimana: lunedì a mezzanotte ora di Roma (anche col cambio dell'ora), uguale per tutti; un telefono con l'orologio avanti di
//     8 giorni scrive comunque nella settimana vera; la settimana dopo la classifica «Settimana» riparte vuota.
// ab5 (31 dic 2026) Online in 2 con un OSPITE senza profilo: sul podio il suo record resta sul suo telefono (sg-ospite) con l'avviso «salva il profilo», niente su
//     Firebase; salvato il profilo entra nella scheda pubblica, valido, di sempre e della settimana. I giorni dopo: classifica/prova-albo-ospite.js (Node).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no; if (!W.scatta) W.scatta = async function () {};
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function fanta(w) { return w.SGCuore.giochi.filter(function (y) { return y.id === "astafanta"; })[0]; }
  async function prendi(nome) {   // le prove di asta-trofei.js (tf1, tf2), senza farle partire
    var cap = {}, orig = COPIONE.aggiungi;
    COPIONE.aggiungi = function (n, s) { cap[n] = s; return orig(n, s); };
    try { await COPIONE.carica("preferiti/asta-trofei.js"); } finally { COPIONE.aggiungi = orig; }
    if (!cap[nome]) no("non trovo la prova " + nome); return cap[nome];
  }
  function spia(fn) {   // guarda i salvataggi del profilo lasciando la spia della prova di sotto
    var interno = null;
    Object.defineProperty(W, "__spiaProgressi", { configurable: true, get: function () { return interno && function (nome, a, w) { try { fn(nome, a, w); } catch (e) {} return interno(nome, a, w); }; }, set: function (f) { interno = f; } });
    return function () { delete W.__spiaProgressi; W.__spiaProgressi = null; };
  }

  COPIONE.aggiungi("ab1", { nome: "Albo d'oro: online in 3 il record si salva sul podio (una volta, valido, la vittoria a chi vince), Bea niente, «🔥 Nuovo record!»", fai: async function () {
    var tf1 = await prendi("tf1"), sets = {}, avvisi = {}, x = [];
    BR.pubblici = {}; var log0 = BR.log.length;
    var via = spia(function (nome, a, w) { [].slice.call(a[4] || []).forEach(function (kv) { if (/^rec[SW]$/.test(kv[0])) (sets[nome] = sets[nome] || []).push({ k: kv[0], v: JSON.parse(kv[1]), podio: !!(w && w.document && w.document.querySelector(".st-gradini")) }); }); });
    var guarda = setInterval(function () { ["Paky", "Giulia", "Luca"].forEach(function (n) { var w = W.finestra(n); if (!w) return; var av = q(w, ".al-esito .al-es-chiudi"); if (av) av.click(); qa(w, ".avviso-trofeo").forEach(function (b) { if (/Nuovo record/.test(b.textContent)) avvisi[n] = b.textContent.replace(/\s+/g, " ").trim(); }); }); }, 150);
    try {
      var r = await tf1.fai(); await W.dorme(16000);
      var P = W.finestra("Paky"), pa = fanta(P).provaAlbo, vinte = 0;
      ["Paky", "Giulia", "Luca"].forEach(function (n) {
        var d = BR.pubblici["finto-" + n]; if (!d) no(n + ": nessun record nella scheda pubblica");
        var l = sets[n] || [];
        if (l.length !== 2 || !l.every(function (s) { return s.podio; })) no(n + ": la copia nel profilo " + JSON.stringify(l.map(function (s) { return s.k + (s.podio ? "" : " PRIMA del podio"); })) + " (voluto recS e recW, sul podio)");
        var w = pa.settimanaDi(Date.now());
        var rs = pa.recordValido(d.aRs, null), rw = pa.recordValido(d.aRw, w);
        if (!rs || !rw) no(n + ": il record scritto non passa il controllo (" + JSON.stringify(d.aRs).slice(0, 160) + ")");
        if (rs.p !== l[0].v.p || d.aS !== pa.chiave(d.aRs) || d.aW !== w * 1e6 + pa.chiave(d.aRw)) no(n + ": punti o numeri d'ordine sbagliati");
        if (d.aRs.n !== 3) no(n + ": «in quanti» = " + d.aRs.n + " (voluto 3: chi guarda non conta)");
        if ((d.aV || 0) > 1) no(n + ": vittorie " + d.aV); vinte += d.aV || 0;
        x.push(n + " " + rs.p + " (rosa " + rs.q + ")" + (d.aV ? " 🏆" : ""));
      });
      if (vinte < 1) no("nessuno ha la vittoria nella scheda");
      if (BR.pubblici["finto-Bea"]) no("Bea guarda e ha scritto nell'albo");
      var scritte = BR.log.slice(log0).filter(function (s) { return /^SCHEDA di .*\baRs\b/.test(s); });   // (non la scheda dei punti da allenatore)
      if (scritte.length !== 3) no("schede scritte " + scritte.length + " (volute 3, una a testa): " + scritte.join(" / "));
      ["Paky", "Luca"].forEach(function (n) { if (!avvisi[n]) no(n + ": niente «🔥 Nuovo record!» dopo il podio"); });   // (Giulia in tf1 ricarica sul podio)
      x.push("avviso di Paky «" + (avvisi.Paky || "").slice(0, 80) + "»");
      x.push("tf1: " + String(r).slice(0, 70) + "…");
    } finally { clearInterval(guarda); via(); }
    return x.join(" · ");
  } });

  COPIONE.aggiungi("ab2", { nome: "Albo d'oro: sullo stesso telefono niente (nessuna scheda, nessuna copia nel profilo)", fai: async function () {
    var tf2 = await prendi("tf2"), sets = [];
    BR.pubblici = {}; var log0 = BR.log.length;
    var via = spia(function (nome, a) { [].slice.call(a[4] || []).forEach(function (kv) { if (/^rec[SW]$/.test(kv[0])) sets.push(nome + " " + kv[0]); }); });
    try {
      // (tf2 è di prima degli scambi col tasto «Fine scambi ▶»: qui una mano lo tocca quando c è)
      var mano = setInterval(function () { var f = document.getElementById("tel-Paky"), P1 = f && f.contentWindow; if (P1 && P1.document) W.clicca(P1, /^Fine scambi/); }, 700);
      var r; try { r = await tf2.fai(); } finally { clearInterval(mano); }
      await W.dorme(4000);
      if (Object.keys(BR.pubblici).length) no("sullo stesso telefono è stato scritto l'albo: " + Object.keys(BR.pubblici).join(", "));
      if (sets.length) no("sullo stesso telefono copia del record nel profilo: " + sets.join(", "));
      if (BR.log.slice(log0).some(function (s) { return /^SCHEDA di /.test(s); })) no("scheda scritta sullo stesso telefono");
      return "nessuna scheda, nessun recS/recW · tf2: " + String(r).slice(0, 90) + "…";
    } finally { via(); }
  } });

  // ---- la pagina: record preparati a mano coi calciatori veri del listone ----
  function kitDi(P, quale, fvs) {   // 5 calciatori veri (P, D, C, C, A) della fascia «quale», coi fantavoti fvs
    var L = P.SG_FANTA_CALCIATORI, ruoli = ["P", "D", "C", "C", "A"], usati = {};
    return ruoli.map(function (r, i) {
      var l = (L[r] || {})[quale] || [], s = l.filter(function (y) { return !usati[y]; })[0]; usati[s] = 1;
      var m = /^(.*) \((.*)\)$/.exec(s); return [m[1], m[2], r, fvs[i], i === 4 && fvs[i] >= 9 ? "gol" : ""].join("|");
    });
  }
  function rec(P, w, quale, fvs, n, t, tsW) {
    var p = fvs.reduce(function (a, b) { return a + b; }, 0), r = { p: p, q: 0, n: n, t: t, w: w, k: kitDi(P, quale, fvs) }, q = 0;
    r.k.forEach(function (s) { var a = s.split("|"), v = +((P.SG_FANTA_QUOTAZIONI || {}).valori || {})[a[0] + " (" + a[1] + ")"]; q += v > 0 ? v : 1; });
    r.q = q; r.ts = tsW != null ? tsW : t; return r;
  }
  function scheda(P, uid, nome, aRs, aRw, aV) {
    var pa = fanta(P).provaAlbo, d = { uid: uid, nome: nome, aV: aV || 0 };
    if (aRs) { d.aRs = aRs; d.aS = pa.chiave(aRs, "meno"); d.aSc = pa.chiave(aRs, "piu"); }
    if (aRw) { d.aRw = aRw; d.aW = aRw.w * 1e6 + pa.chiave(aRw, "meno"); d.aWc = aRw.w * 1e6 + pa.chiave(aRw, "piu"); }
    BR.pubblici[uid] = d;
  }
  async function apriAlbo(P) {
    P.SGCuore.schermataAmici("albo");
    if (!await W.aspetta(function () { return q(P, ".alb-scelte") && !q(P, ".alb-lista.carica"); }, 30000)) no("la pagina «🏅 Mini Asta» non arriva: schermata «" + ((q(P, "#app > *") || {}).className || "") + "» · " + ((q(P, "#app") || {}).textContent || "").replace(/\s+/g, " ").slice(0, 300) + " · errori " + (P.__err || []).join(" / "));
    await W.dorme(300);
  }
  async function scegli(P, chi, quando) {
    var b = qa(P, ".alb-sw button"), voci = { tutti: 0, amici: 1, sett: 2, sempre: 3 };
    [chi, quando].forEach(function (k) { if (!b[voci[k]].classList.contains("on")) b[voci[k]].click(); });
    await W.aspetta(function () { return !q(P, ".alb-lista.carica"); }, 8000); await W.dorme(250);
  }
  function righe(P) { return qa(P, ".alb-lista .alb-riga").map(function (b) { return (b.querySelector(".am-pos").textContent + " " + b.querySelector(".am-nome").textContent.replace(" (tu)", "*") + " " + b.querySelector(".albo-num b").textContent).trim(); }); }

  COPIONE.aggiungi("ab3", { nome: "Albo d'oro: la pagina nelle 4 combinazioni, l'ordine con lo spareggio, i finti fuori, la mia riga, la formazione, niente lampeggio", fai: async function () {
    BR.pubblici = {};
    var P = await W.apriTel("Paky", { x: 0, profilo: { amici: ["finto-Giulia", "finto-Luca"] }, prima: function (w) { w.__SG_INDIETRO_PROVA = true; w.__pgClassifica = false; } }), x = [];   // (il tasto indietro vero: la voce nella cronologia la crea solo questo telefono)
    await apriAlbo(P);   // (arriva il gioco: il listone c'è)
    var pa = fanta(P).provaAlbo, ora = Date.now(), w = pa.settimanaDi(ora), prima = ora - 8 * 864e5, wp = pa.settimanaDi(prima);
    var F = { alto: [9, 9, 10, 12, 12], basso: [8, 9, 10, 11, 14] };   // (52 e 52: stessi punti)
    var carla = rec(P, w, "A", [10, 10, 10, 11, 11], 6, ora - 5000), bruno = rec(P, w, "C", [8, 9, 10, 10, 11], 4, ora - 9000), dario = rec(P, w, "C", [8, 9, 10, 10, 11], 8, ora - 3000), anna = rec(P, w, "A", [8, 9, 10, 10, 11], 2, ora - 9500);
    if (!(bruno.q < anna.q)) no("preparazione: la rosa di Bruno doveva costare meno di quella di Anna (" + bruno.q + " / " + anna.q + ")");
    var giulia = rec(P, w, "B", [7, 8, 8, 8, 9], 3, ora - 7000), paky = rec(P, w, "B", [5, 6, 6, 6, 7], 3, ora - 6000), elenaV = rec(P, wp, "A", [8, 8, 9, 9, 11], 5, prima, prima);
    var finto = rec(P, w, "A", [9, 9, 10, 10, 11], 5, ora - 100); finto.k[4] = finto.k[4].replace(/\|11\|/, "|30|"); finto.p = 9 + 9 + 10 + 10 + 30;
    var orologio = rec(P, w, "B", [9, 9, 9, 9, 9], 5, ora - 200, prima);   // (dice «questa settimana» ma il server l'ha scritto 8 giorni fa)
    var falso = rec(P, w, "A", [6, 6, 6, 6, 6], 5, ora - 300); falso.k[0] = "Nessuno|Inventati|P|6|";
    var futuro = rec(P, w + 3, "A", [9, 9, 9, 9, 9], 5, ora + 21 * 864e5), assurdo = rec(P, w, "A", [9, 9, 9, 9, 9], 5, ora - 400);
    scheda(P, "s-carla", "Carla", carla, carla, 7); scheda(P, "s-bruno", "Bruno", bruno, bruno, 2); scheda(P, "s-dario", "Dario", dario, dario); scheda(P, "s-anna", "Anna", anna, anna, 1);
    scheda(P, "finto-Giulia", "Giulia", giulia, giulia, 3); scheda(P, "finto-Paky", "Paky", paky, paky, 1); scheda(P, "s-elena", "Elena", elenaV, elenaV);
    scheda(P, "s-finto", "Furbo", finto, finto, 99); scheda(P, "s-futuro", "Futuro", futuro, futuro, 9);
    for (var z = 0; z < 6; z++) { scheda(P, "s-ass" + z, "Assurdo" + z, assurdo, assurdo, 9); BR.pubblici["s-ass" + z].aS = BR.pubblici["s-ass" + z].aSc = 9e12 + z; BR.pubblici["s-ass" + z].aW = BR.pubblici["s-ass" + z].aWc = (w + 50) * 1e6 + z; }
    // (Futuro: una settimana che deve ancora venire; Assurdo0-5: numeri d'ordine fuori misura: non devono rubare i posti letti)
    scheda(P, "s-orol", "Orologio", orologio, orologio); scheda(P, "s-falso", "Falso", falso, falso);
    P.SGNube.statGioco = (function (v) { return function (g) { return g === "astafanta" ? { recS: JSON.stringify(paky), recW: JSON.stringify(paky) } : v(g); }; })(P.SGNube.statGioco);
    // Tutti · Settimana
    await apriAlbo(P); var scelte = q(P, ".alb-scelte"), schermo = q(P, "#app > *");
    await scegli(P, "tutti", "sett"); var r1 = righe(P);
    var att1 = ["🥇 Carla 52", "🥈 Bruno 48", "🥈 Dario 48", "4° Anna 48", "5° Giulia 40", "6° Paky* 30"];
    if (r1.join("|") !== att1.join("|")) no("Tutti · Settimana: " + r1.join(", ") + " (voluto " + att1.join(", ") + ")");
    var rb = qa(P, ".alb-riga")[1]; var giorno = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"][new Date(bruno.t).getDay()];
    if (!/in 4/.test(rb.textContent) || rb.textContent.indexOf(giorno + " " + new Date(bruno.t).getDate() + " ") < 0) no("la riga di Bruno non dice «in 4» e il giorno per intero: " + rb.textContent);
    qa(P, ".alb-riga").forEach(function (y) { if (/vittori|🏆/.test(y.textContent)) no("nelle righe ci sono ancora le vittorie: " + y.textContent); });
    if (/vittori/.test(q(P, ".alb-nota").textContent)) no("la spiegazione parla di vittorie");
    x.push("Tutti·Settimana " + r1.join(", "));
    // Tutti · Di sempre
    await scegli(P, "tutti", "sempre"); var r2 = righe(P);
    var att2 = ["🥇 Carla 52", "🥈 Bruno 48", "🥈 Dario 48", "4° Anna 48", "5° Orologio 45", "6° Elena 45", "7° Giulia 40", "8° Paky* 30"];
    if (r2.join("|") !== att2.join("|")) no("Tutti · Di sempre: " + r2.join(", ") + " (voluto " + att2.join(", ") + ") · Orologio " + JSON.stringify(BR.pubblici["s-orol"]).slice(0, 400) + " → " + JSON.stringify(pa.recordValido(JSON.parse(JSON.stringify(BR.pubblici["s-orol"].aRs)), null)));
    x.push("Tutti·Sempre " + r2.length + " righe (Elena della settimana scorsa e Orologio dentro)");
    // Amici · Settimana e Di sempre
    await scegli(P, "amici", "sett"); var r3 = righe(P); if (r3.join("|") !== "🥇 Giulia 40|🥈 Paky* 30") no("Amici · Settimana: " + r3.join(", "));
    await scegli(P, "amici", "sempre"); var r4 = righe(P); if (r4.join("|") !== "🥇 Giulia 40|🥈 Paky* 30") no("Amici · Di sempre: " + r4.join(", "));
    x.push("Amici " + r3.join(", ") + " (Luca senza record non c'è)");
    if (q(P, ".alb-scelte") !== scelte || q(P, "#app > *") !== schermo) no("cambiando scelta si è ridisegnata tutta la schermata (lampeggio)");
    // io fuori dai primi 3
    P.__alboN = 5; await scegli(P, "tutti", "sempre"); await scegli(P, "tutti", "sett"); var r5 = righe(P);   // (letti i primi 5 buoni: il Furbo letto e scartato, si legge oltre)
    if (r5.join("|") !== "🥇 Carla 52|🥈 Bruno 48|🥈 Dario 48|4° Anna 48|5° Giulia 40|6° Paky* 30" || !q(P, ".alb-lista .am-sep")) no("fuori dai primi 5: " + r5.join(", ") + " (voluto i primi 5 buoni, «…» e io 6°)");
    x.push("fuori dai primi: " + r5.join(", ")); delete P.__alboN;
    // lo spareggio girato (una riga: ALBO_SPAREGGIO): a pari punti più su la PIÙ cara, senza riscrivere niente
    fanta(P).provaAlbo.verso("piu"); await scegli(P, "tutti", "sempre"); await scegli(P, "tutti", "sett"); var r6 = righe(P); fanta(P).provaAlbo.verso("meno");
    if (r6.slice(0, 4).join("|") !== "🥇 Carla 52|🥈 Anna 48|🥉 Bruno 48|🥉 Dario 48") no("spareggio girato: " + r6.join(", ") + " (voluto Anna prima di Bruno e Dario)");
    x.push("girato: " + r6.slice(0, 4).join(", "));
    // il listone cambia: il record resta buono e fermo (la quotazione è quella di allora; anche chi è uscito dal listone, nel gruppo U)
    var V = P.SG_FANTA_QUOTAZIONI.valori, primo = carla.k[0].split("|"), vecchio = V[primo[0] + " (" + primo[1] + ")"]; V[primo[0] + " (" + primo[1] + ")"] = 1;
    var L = P.SG_FANTA_CALCIATORI, gr = Object.keys(L.P).filter(function (t) { return L.P[t].indexOf(primo[0] + " (" + primo[1] + ")") >= 0; })[0], i0 = L.P[gr].indexOf(primo[0] + " (" + primo[1] + ")");
    L.P[gr].splice(i0, 1); L.P.U = (L.P.U || []).concat([primo[0] + " (" + primo[1] + ")"]);
    try {
      var rv = fanta(P).provaAlbo.recordValido(carla, w); if (!rv || rv.q !== carla.q) no("col listone cambiato il record di Carla non è più buono o ha cambiato quotazione");
      await scegli(P, "tutti", "sempre"); await scegli(P, "tutti", "sett"); if (righe(P)[0] !== "🥇 Carla 52") no("col listone cambiato Carla non è più prima: " + righe(P).join(", "));
    } finally { L.P.U.pop(); L.P[gr].splice(i0, 0, primo[0] + " (" + primo[1] + ")"); V[primo[0] + " (" + primo[1] + ")"] = vecchio; }
    x.push("listone cambiato (il portiere di Carla nel gruppo U, quotazione 1): record fermo");
    // la formazione
    await scegli(P, "tutti", "sett"); qa(P, ".alb-riga")[0].click(); await W.dorme(900);
    var v = q(P, ".alb-rec-velo"); if (!v) no("toccando Carla non si apre la formazione");
    var cc = qa(P, ".alb-rec-velo .st-bf-c"); if (cc.length !== 5 || cc.filter(function (c) { return c.querySelector("img"); }).length !== 5) no("la formazione ha " + cc.length + " mezzi busti con la foto (voluti 5)");
    if ((q(P, ".alb-rec-velo .st-bf-tot") || {}).textContent !== "52") no("il totale della formazione non è 52");
    if (/vittori/.test(v.textContent)) no("nella formazione ci sono le vittorie");
    var bx = q(P, ".alb-rec-velo button[aria-label='Chiudi']"); if (!bx) no("la formazione non ha il ✕ «Chiudi»");
    bx.click(); await W.dorme(500); if (q(P, ".alb-rec-velo")) no("il ✕ non chiude la formazione");
    qa(P, ".alb-riga")[1].click(); await W.dorme(700); if (!q(P, ".alb-rec-velo")) no("la formazione di Bruno non si apre");
    if (!(P.SGCuore.indietro && P.SGCuore.indietro.suG && P.SGCuore.indietro.suG())) no("niente voce «indietro» nella cronologia con la formazione aperta");
    P.history.back(); await W.dorme(700); if (q(P, ".alb-rec-velo")) no("il tasto indietro non chiude la formazione");
    if (!q(P, ".alb-scelte")) no("il tasto indietro ha chiuso anche la pagina");
    x.push("formazione: 5 mezzi busti, ✕ e indietro la chiudono");
    return x.join(" · ");
  } });

  // abF (solo per le foto, niente controlli): la pagina con dei record preparati, lasciata aperta (window.__abPronto = true)
  COPIONE.aggiungi("abF", { nome: "Albo d'oro: la pagina per le foto (niente controlli)", fai: async function () {
    BR.pubblici = {};
    var P = await W.apriTel("Paky", { x: 0, profilo: { amici: ["finto-Giulia", "finto-Luca"] } });
    await apriAlbo(P);
    var ora = Date.now(), w = fanta(P).provaAlbo.settimanaDi(ora), gente = [
      ["s-1", "Martina", "🦊", "A", [8, 10, 9.5, 12, 13], 6, 9], ["s-2", "Ciro", "🐯", "B", [7, 9, 11, 10, 12.5], 4, 4], ["finto-Giulia", "Giulia", "🌸", "C", [7.5, 8, 10, 9, 14], 8, 6],
      ["s-4", "Totò", "🦁", "A", [6.5, 8, 9, 11, 13], 3, 2], ["s-5", "Fede", "🐼", "B", [6, 7.5, 9, 9.5, 12], 5, 3], ["finto-Paky", "Paky", "⚡", "C", [6, 7, 8.5, 9, 11], 4, 5],
      ["s-7", "Sara", "🌙", "B", [6, 7, 7.5, 9, 10], 2, 1], ["s-8", "Lollo", "🍕", "C", [5.5, 6.5, 8, 8.5, 9.5], 10, 0]];
    gente.forEach(function (g, i) { var r = rec(P, w, g[3], g[4], g[5], ora - 3600000 * (i + 1)); scheda(P, g[0], g[1], r, r, g[6]); BR.pubblici[g[0]].emoji = g[2]; });
    P.__abPronto = true; return "pronta";
  } });

  COPIONE.aggiungi("ab4", { nome: "Albo d'oro: la settimana dal lunedì a mezzanotte ora di Roma, l'orologio del telefono non conta, la settimana dopo riparte vuota", fai: async function () {
    BR.pubblici = {}; BR.oraServerOff = 0;
    var P = await W.apriTel("Paky", { x: 0, orologio: 8 * 864e5, prima: function (w) { w.__pgClassifica = false; } }), x = [];   // (l'orologio del telefono 8 giorni avanti)
    await apriAlbo(P);
    var pa = fanta(P).provaAlbo, S = pa.settimanaDi;
    function roma(s) { return Date.parse(s); }
    [["2026-12-13T22:59:59Z", "2026-12-13T23:00:00Z", "inverno: domenica 23:59:59 / lunedì 00:00 (Roma = UTC+1)"],
     ["2026-03-29T21:59:59Z", "2026-03-29T22:00:00Z", "dopo il cambio dell'ora di marzo (Roma = UTC+2)"],
     ["2026-10-25T22:59:59Z", "2026-10-25T23:00:00Z", "dopo il cambio dell'ora di ottobre (Roma = UTC+1)"]].forEach(function (c) {
      if (S(roma(c[1])) !== S(roma(c[0])) + 1) no("la settimana non cambia a mezzanotte di lunedì: " + c[2]);
      if (S(roma(c[1]) + 6 * 864e5 + 86399000) !== S(roma(c[1]))) no("la settimana finisce prima di domenica sera: " + c[2]);
    });
    x.push("lunedì 00:00 di Roma, anche coi cambi dell'ora");
    // il record di un telefono con l'orologio avanti: la settimana è quella vera (l'ora del sito)
    var oraVera = Date.now(), wv = S(oraVera);
    if (Math.abs(P.Date.now() - oraVera) < 7 * 864e5) no("preparazione: l'orologio del telefono non è avanti");
    if (P.SGNube.oraNota && Math.abs(P.SGNube.oraNota() - oraVera) > 60000) no("oraNota non è l'ora vera");
    x.push("telefono avanti di 8 giorni: settimana usata " + S(P.SGNube.oraNota()) + " = vera " + wv);
    // la pagina: la settimana è quella vera anche lì; poi il tempo passa di 8 giorni (sul server): la «Settimana» riparte vuota
    var r = rec(P, wv, "B", [7, 8, 8, 8, 9], 3, oraVera);
    scheda(P, "s-anna", "Anna", r, r, 1);
    await apriAlbo(P); await scegli(P, "tutti", "sett"); var a = righe(P); if (a.join() !== "🥇 Anna 40") no("questa settimana (orologio del telefono avanti): " + a.join(", "));
    BR.oraServerOff = 8 * 864e5; await apriAlbo(P); await scegli(P, "tutti", "sett");
    var b = righe(P); if (b.length) no("la settimana dopo la «Settimana» non è vuota: " + b.join(", "));
    if (!/Ancora nessun record questa settimana/.test((q(P, ".alb-vuoto") || {}).textContent || "")) no("la settimana vuota non lo dice");
    await scegli(P, "tutti", "sempre"); var c = righe(P); if (c.join() !== "🥇 Anna 40") no("«Di sempre» la settimana dopo: " + c.join(", "));
    BR.oraServerOff = 0;
    x.push("questa settimana Anna; la settimana dopo «Settimana» vuota e «Di sempre» Anna");
    return x.join(" · ");
  } });

  COPIONE.aggiungi("ab5", { nome: "Albo d'oro: il record fatto da ospite entra in classifica quando salva il profilo", fai: async function () {
    BR.pubblici = {}; var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta" }; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    var G = await W.apriTel("Osp", { hash: "gioco=astafanta&stanza=" + C, x: 185, profilo: false }), avviso = "";
    if (!await W.aspetta(function () { return q(G, ".bp-come"); }, 8000)) no("niente «Come ti chiami?»"); W.clicca(G, /Gioca/, ".bp-gioca");
    var vm = function () { return W.vmDi(C) || {}; }, vis = function (e) { return e && e.getClientRects().length > 0; };
    if (!await W.aspetta(function () { return (vm().giocatori || []).length === 2; }, 20000)) no("l'ospite non entra"); W.clicca(P, /Comincia/);
    var tel = [P, G], fino = Date.now() + 330000;
    var g = setInterval(function () { qa(G, ".avviso-trofeo").forEach(function (b) { if (/Nuovo record/.test(b.textContent)) avviso = b.textContent.replace(/\s+/g, " ").trim(); }); }, 150);
    try {
      while (Date.now() < fino && !tel.every(function (w) { return q(w, ".st-gradini"); })) {
        var v = vm(), a = v.asta; if (v.fase === "asta" && a) { var w = a.leaderId ? tel[1] : tel[0]; [a.leaderId ? /^Passo$/ : /Lo prendo a/].forEach(function (re) { tel.forEach(function (x) { var b = qa(x, ".st-piede .btn").filter(function (e) { return re.test(e.textContent) && vis(e) && !e.disabled; })[0]; if (b && (a.leaderId || x === tel[(a.nCarta || 0) % 2] || Math.random() < 0.3)) b.click(); }); }); }
        else tel.forEach(function (x) { if (q(x, ".st-rivela") && !x.__salt) { x.__salt = 1; W.clicca(x, /Salta/); } var av = qa(x, ".st-pag.on .st-pag-av").filter(function (e) { return /Avanti/.test(e.textContent); })[0]; if (av && !av.__t) { av.__t = 1; av.click(); } });
        await W.dorme(300);
      }
      if (!tel.every(function (w) { return q(w, ".st-gradini"); })) no("il podio non arriva: fase " + vm().fase);
      // (l'avviso aspetta lo svelamento dei punti da allenatore: parte con «Avanti», come per chi ha il profilo)
      await W.aspetta(function () { var b = q(G, ".al-esito button"); if (b) b.click(); return avviso; }, 60000);
      if (!avviso) { await W.scatta("Osp", "ab5-senza-avviso"); no("niente avviso: in coda " + JSON.stringify((G.SGCuore.codaTrofei || []).map(function (x) { return x.nome; })) + ", esito " + !!q(G, ".al-esito")); }
      var o = JSON.parse(G.localStorage.getItem("sg-ospite") || "null"), z = o && o.albo && o.albo.astafanta; if (!z || !z.S || !z.W) no("il record dell'ospite non è sul telefono: " + JSON.stringify(o).slice(0, 200));
      var pa = fanta(G).provaAlbo, r = JSON.parse(z.S.testo), ora = Date.now(), wk = pa.settimanaDi(ora);
      if (pa.settimanaDi(z.W.fine) !== wk + 1 || pa.settimanaDi(z.W.fine - 1) !== wk) no("la fine della settimana è sbagliata"); if (Object.keys(BR.pubblici).join() !== "finto-Paky") no("schede scritte prima del salvataggio: " + Object.keys(BR.pubblici).join());
      if (!/Salva il profilo per entrare in classifica/.test(avviso)) no("l'avviso sul podio: «" + avviso + "»"); await W.scatta("Osp", "ab5-podio");
      await G.SGNube.crea("Amico Salvato", "segreto9", "🙂"); await W.dorme(1500);
      var d = BR.pubblici["finto-amico-salvato"]; if (!d) no("salvato il profilo, il record non è in classifica");
      var rs = pa.recordValido(d.aRs, null), rw = pa.recordValido(d.aRw, wk); if (!rs || !rw) no("il record non passa i controlli: " + JSON.stringify(d).slice(0, 300)); if (rs.p !== r.p || d.aS !== pa.chiave(d.aRs) || d.aW !== wk * 1e6 + pa.chiave(d.aRw)) no("punti o numeri d'ordine sbagliati");
      if (G.localStorage.getItem("sg-ospite") || G.localStorage.getItem("sg-albo-entra")) no("resta qualcosa in attesa"); var l = await P.SGNube.classificaCampo("aS", 30, {}); if (!l.some(function (x) { return x.nome === "Amico Salvato"; })) no("nella classifica letta da Paky non c'è");
      return "ospite " + r.p + " punti (rosa " + r.q + ", in " + r.n + ") · «" + avviso + "» · salvato il profilo è in classifica, di sempre e della settimana";
    } finally { clearInterval(g); }
  } });
})();
