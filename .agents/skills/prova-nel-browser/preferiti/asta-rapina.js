// =========================================================================================================================
// 🏦 L'Asta · Il Colpo in Banca: il racconto del colpo al posto del voto (3 dic 2026 notte, il proprietario: «facciamo il colpo in banca…
// meglio poche cose fatte bene che tante fatte a cazzo»). Lo stesso motore e lo stesso disegno dello zombie (js/asta-zombie.js col MONDO
// della rapina, data/asta-rapina-frasi.js). Si carica dopo preferiti/asta.js (la spia: le regole della prova in w.__imp, tutti i temi).
// cb20 Le tracce (data/asta-tracce.js), accese qui per i due temi: frasi e 6.000 racconti.
// cb0 Senza telefoni: le frasi dei 600 oggetti (ogni emergenza del suo posto, ogni esito; il caveau senza «finisce dentro»), quelle senza oggetto,
//     del finale e degli eventi rari, e 3.000 racconti (2-10 giocatori) col motore vero: la prima fase è sempre il colpo, di notte; nessuno
//     finisce dentro nelle prime due fasi; il bar dei ladri solo il giorno dopo il colpo, al massimo uno, circa una volta su 3; l'ultimo
//     volo circa una volta su 4; l'oggetto soffiato passa davvero nello zaino; sempre chi la fa franca; e i racconti dello zombie uguali a prima
//     (il motore senza mondo è quello dello zombie: stesso seme, stesso racconto).
// cb7 Niente spoiler in alto (come zb7): 200 racconti disegnati dalla vista vera, avanti e indietro; a ogni slide lo stato di prima del fatto
//     (chi finisce dentro lo diventa alla slide dopo, il 🔎 di chi è ricercato), le scritte della rapina, mai quelle dello zombie.
// cb1 Stesso telefono in 3: l'asta della rapina, poi il racconto (▶, ◀, Torna al punto), poi la classifica coi «🚔 Dentro · …».
// cb2 Online in 3 + Bea che arriva tardi: lo stesso passo per tutti, Giulia ricarica, ▶ di chi tiene la partita, la classifica.
// cb3 Online in 3: chi tiene la partita sparisce a metà racconto, il vice lo porta avanti fino alla classifica.
// cb5 Il Colpo in Banca per tutti (dal 4 dic 2026): Bea (non è il proprietario) vede Zombie e il Colpo in Banca nel ⚙️ e lo gioca toccandolo;
//     la regola ricordata della rapina gioca la rapina; online la stanza gioca la rapina e chi entra legge «🏦 Il Colpo in Banca» nella saletta.
// Uso: await COPIONE.carica("preferiti/asta.js"); await COPIONE.carica("preferiti/asta-rapina.js"); await COPIONE.prova("cb1")
// =========================================================================================================================
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T;
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function visibile(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && visibile(b); })[0] || null; }
  function prezzo(w) { var b = q(w, ".sa-prezzo b, .st-prezzo b"); return b ? parseInt(b.textContent, 10) : null; }
  function capoNome(w) { var p = qa(w, ".sa-pers.guida")[0]; return p ? p.querySelector("b").textContent : null; }
  function senzaAnimazioni(w) { var st = w.document.createElement("style"); st.textContent = ".schermata,.as-mal-carta,.as-scen,.as-sorpresa,.as-buste .r{animation:none!important;opacity:1!important}"; w.document.head.appendChild(st); }
  var IMP = { formato: "temi", tema: "rapina", crediti: 15, round: "normali", maledetta: false };
  var POSTI = ["mente", "travestimento", "fuga", "nascondiglio"];
  var EM = { mente: ["caveau", "indagine"], travestimento: ["blocco", "identikit"], fuga: ["inseguimento"], nascondiglio: ["perquisizione", "retata"] };
  var ES = { mente: ["ok", "scappa", "ferito", "male"], travestimento: ["ok", "perde", "ferito", "male"], fuga: ["ok", "perde", "ferito", "male"], nascondiglio: ["ok", "perde", "ferito", "male"] };
  // le scritte dello zombie che nella rapina non devono mai vedersi
  var ZOMBIE_RE = /zombie|💀|🩹/i, ZOMBIE_VISTA = /zombie|💀|🩹|🧍|🌅|\d+ in piedi|sopravvive!|A mani nude/i;
  function faseZ(w) { var f = q(w, ".zb-fase"); return f ? f.textContent : null; }
  function passoZ(w) { var c = q(w, ".zb-corpo"); return c ? c.textContent.replace(/\s+/g, " ").trim() : ""; }

  // i dati del gioco (motore, mondo, frasi, tema) caricati qui, senza telefoni
  async function datiGioco() {
    var X = {}, salva = { t: W.SG_ASTA_TEMI, z: W.SG_ASTA_ZOMBIE, r: W.SG_ASTA_RAPINA, mo: W.SG_ASTA_MONDI, m: W.SGAstaZombie };
    W.SG_ASTA_TEMI = []; W.SG_ASTA_MONDI = {};
    var fs = ["data/asta-carte.js", "data/asta-rapina.js", "data/asta-zombie.js", "data/asta-rapina-frasi.js", "js/asta-zombie.js"];
    for (var i = 0; i < fs.length; i++) (0, eval)(await (await fetch("/" + fs[i] + "?" + Date.now())).text());
    X.temi = W.SG_ASTA_TEMI; X.F = W.SG_ASTA_RAPINA; X.FZ = W.SG_ASTA_ZOMBIE; X.MO = W.SG_ASTA_MONDI.rapina; X.Z = W.SGAstaZombie;
    W.SG_ASTA_TEMI = salva.t; W.SG_ASTA_ZOMBIE = salva.z; W.SG_ASTA_RAPINA = salva.r; W.SG_ASTA_MONDI = salva.mo; W.SGAstaZombie = salva.m;
    X.tema = X.temi.filter(function (t) { return t.id === "rapina"; })[0];
    X.temaZ = X.temi.filter(function (t) { return t.id === "zombie"; })[0];
    if (!X.tema) no("non trovo il tema della rapina"); if (!X.MO) no("non trovo il mondo della rapina (SG_ASTA_MONDI.rapina)");
    return X;
  }
  function kitCaso(tm, rnd) { var pesca = function (l) { return l[Math.floor(rnd() * l.length)]; }; return tm.round.map(function (r) { var k = pesca(["A", "B", "C"]), c = pesca(r[k]); return { nome: c.nome, emoji: c.emoji, tier: k }; }); }

  // ===================================================================== cb0
  COPIONE.aggiungi("cb0", { nome: "🏦 Le frasi dei 600 oggetti e 3.000 racconti col motore vero (e lo zombie uguale a prima)", fai: async function () {
    var X = await datiGioco(), tm = X.tema, F = X.F, MO = X.MO, x = [];
    // il mondo: i posti nell'ordine dei round, le emergenze col loro posto
    if (MO.posti.join() !== POSTI.join()) no("i posti del mondo sono " + MO.posti.join());
    Object.keys(EM).forEach(function (p) { EM[p].forEach(function (e) { if (!MO.emergenze[e] || MO.emergenze[e].posto !== p) no("l'emergenza " + e + " non è del posto " + p); }); });
    if ((MO.primo || []).join() !== "caveau" || !MO.diNotte) no("la prima fase non è il colpo di notte");
    var n = 0, frasi = 0;
    tm.round.forEach(function (r, i) {
      ["A", "B", "C"].forEach(function (k) { r[k].forEach(function (c) {
        n++; var o = F.ogg[c.nome]; if (!o) return no("«" + c.nome + "» non ha le frasi");
        EM[POSTI[i]].forEach(function (e) { ES[POSTI[i]].forEach(function (s) {
          var l = o[e] && o[e][s];
          if (e === "caveau" && s === "male") { if (l && l.length) no("«" + c.nome + "» · caveau: c'è «male» (la notte del colpo nessuno finisce dentro)"); return; }
          if (!l || !l.length) no("«" + c.nome + "» · " + e + " · " + s + ": niente frasi");
          if (s === "ok" && l.length < 2) no("«" + c.nome + "» · " + e + " · ok: una frase sola");
          l.forEach(function (f) { frasi++; if (f.split("¦")[0].indexOf("{A}") < 0) no("«" + c.nome + "»: frase senza {A}: " + f); if (ZOMBIE_RE.test(f)) no("«" + c.nome + "»: frase dello zombie: " + f); });
        }); });
      }); });
    });
    if (n !== 600) no("gli oggetti del tema sono " + n + " (attesi 600)");
    // senza oggetto e il finale
    var S = F.senza || {}, nS = 0;
    Object.keys(EM).forEach(function (p) { EM[p].forEach(function (e) { ["ok", "ferito", "male"].forEach(function (s) {
      if (e === "caveau" && s === "male") return;
      var l = (S[e] || {})[s]; if (!l || !l.length) no("senza oggetto · " + e + " · " + s + ": niente frasi"); else nS += l.length;
    }); }); });
    if (!(F.finale || {}).alba || !F.finale.alba.length || !(F.finale.elicottero || []).length) no("manca il finale (alba o biglietto solo)");
    // 🍻✈️ gli eventi rari: tutte le liste che il motore usa, con {A} e {B}, corte come le altre
    var EV = F.eventi || {}, I = EV.incontro || {}, D = EV.duello || {}, liste = [], nEv = 0;
    liste.push(["incontro.intro", I.intro], ["incontro.allea", I.allea]);
    POSTI.forEach(function (p) { liste.push(["incontro.ruba." + p, (I.ruba || {})[p]], ["incontro.guai." + p, (I.guai || {})[p]]); });
    ["nascondiglio", "mente", "fortuna"].forEach(function (c) { liste.push(["incontro.difende." + c, (I.difende || {})[c]]); });
    liste.push(["duello.intro", D.intro], ["duello.fine", D.fine], ["duello.corsa.con", (D.corsa || {}).con], ["duello.corsa.senza", (D.corsa || {}).senza]);
    ["prima", "dopo"].forEach(function (qq) { ["con", "senza"].forEach(function (c) { liste.push(["duello.scaletta." + qq + "." + c, ((D.scaletta || {})[qq] || {})[c]]); }); });
    liste.forEach(function (y) {
      if (!y[1] || !y[1].length) return no("eventi rari: «" + y[0] + "» senza frasi");
      y[1].forEach(function (f) {
        nEv++; var pz = f.split(" ¦ "), fa = pz[0], bt = pz[1] || "";
        if (fa.indexOf("{A}") < 0 || fa.indexOf("{B}") < 0) no("eventi rari: «" + y[0] + "» senza {A} o {B}: " + f);
        if (fa.length > 130 || bt.length > 45) no("eventi rari: «" + y[0] + "» troppo lunga: " + f);
      });
    });
    // i racconti: kit a caso dal tema (una carta per round, ogni tanto un posto vuoto o una 🧨)
    var R = 12345, rnd = function () { R = (R * 1103515245 + 12345) % 2147483648; return R / 2147483648; };
    var quanti = [2, 3, 4, 6, 8, 10], conta = { m: 0, fuori: 0, elic: 0, inc: 0, ruba: 0, duel: 0, caveau: 0 }, lung = [];
    for (var g = 0; g < 3000; g++) {
      var N = quanti[g % quanti.length], gio = [];
      for (var p = 0; p < N; p++) {
        var kit = kitCaso(tm, rnd);
        if (rnd() < 0.2) kit.splice(Math.floor(rnd() * 4), 1);
        if (rnd() < 0.1) kit.push({ nome: "Carta maledetta", emoji: "🧨", tier: "M", maledetta: true });
        gio.push({ id: "g" + p, nome: "Nome" + p, kit: kit });
      }
      var r0 = X.Z.gioca(gio, { seme: 1 + g * 7919, tema: tm, frasi: F, mondo: MO });
      if (r0.mondo !== "rapina") no("racconto " + g + ": non si ricorda il mondo della rapina (" + r0.mondo + ")");
      var s = JSON.stringify(r0);
      if (/\{A\}|\{B\}|undefined|null ¦/.test(s.replace(/"(ogg|eff|perso|quando|cura|battuta|fuori|causa)":null/g, ""))) no("racconto " + g + " con un segnaposto o un buco: " + s.slice(0, 300));
      if (r0.classifica.length !== N || r0.classifica.filter(function (c) { return c.pos === 1; }).length !== 1) no("racconto " + g + ": classifica strana " + JSON.stringify(r0.classifica));
      var fine = r0.momenti[r0.momenti.length - 1];
      if (fine.k !== "fine" || fine.chi !== r0.ids.indexOf(r0.classifica[0].id)) no("racconto " + g + ": il finale non è di chi la fa franca");
      // la prima fase è il colpo, di notte, e nessuno finisce dentro; nelle prime due fasi nessuno è fuori
      var fasi = r0.momenti.map(function (m, i) { return m.k === "fase" ? i : -1; }).filter(function (i) { return i >= 0; });
      var f0 = r0.momenti[fasi[0]];
      if (!f0 || f0.tipo !== "caveau" || !f0.notte) no("racconto " + g + ": la prima fase è «" + (f0 && f0.tipo) + "»" + (f0 && !f0.notte ? " di giorno" : ""));
      var finoA = fasi.length > 2 ? fasi[2] : r0.momenti.length;
      r0.momenti.slice(0, finoA).forEach(function (m) { if (m.fuori) no("racconto " + g + ": qualcuno finisce dentro nelle prime due fasi (" + m.tipo + ")"); });
      r0.momenti.forEach(function (m) {
        if (m.k === "m") { conta.m++; if (!m.fatto) no("racconto " + g + ": momento senza frase"); if (m.fuori) conta.fuori++; if (m.tipo === "caveau") { conta.caveau++; if (m.fuori) no("racconto " + g + ": dentro al colpo"); } }
        if (m.k === "fase" && !MO.emergenze[m.tipo] && m.tipo !== MO.duello.tipo) no("racconto " + g + ": una fase che non è della rapina: " + m.tipo);
      });
      if (fine.elic) conta.elic++;
      // 🍻 il bar dei ladri: al massimo uno, il giorno dopo il colpo (2ª fase, di giorno), tra due persone libere
      var inc = r0.momenti.map(function (m, i) { return m.k === "inc" ? i : -1; }).filter(function (i) { return i >= 0; });
      if (inc.length > 1) no("racconto " + g + ": " + inc.length + " bar dei ladri");
      if (inc.length) {
        conta.inc++;
        var fasiPrima = r0.momenti.slice(0, inc[0]).filter(function (m) { return m.k === "fase"; }), ultF = fasiPrima[fasiPrima.length - 1] || {};
        if (fasiPrima.length !== 2 || ultF.notte) no("racconto " + g + ": il bar dei ladri nella fase " + fasiPrima.length + (ultF.notte ? " (di notte)" : ""));
        var mI = r0.momenti[inc[0]], mE = r0.momenti[inc[0] + 1] || {};
        if (mE.k !== "incE" || mE.a !== mI.a || mE.b !== mI.b || mI.a === mI.b) no("racconto " + g + ": il bar dei ladri non ha com'è finita");
        if (mE.es === "ruba") {
          conta.ruba++;
          if (!mE.cambi || mE.cambi.length !== 2 || !mE.ogg || mE.cambi[1].chi !== mE.b || (mE.cambi[1].ora || {}).nome !== mE.ogg.nome || (mE.cambi[0].via || {}).nome !== mE.ogg.nome) no("racconto " + g + ": il furto non sposta l'oggetto: " + JSON.stringify(mE));
        }
        if (mE.es === "difende" && ["nascondiglio", "mente", "fortuna"].indexOf(mE.come) < 0) no("racconto " + g + ": al bar si difende con «" + mE.come + "»");
      }
      // gli zaini di partenza coi cambi arrivano agli zaini finali
      if (!r0.inizio) no("racconto " + g + ": niente zaini di partenza");
      else r0.zaini.forEach(function (z, k) {
        var ora = r0.inizio[k].slice();
        r0.momenti.forEach(function (m) { (m.cambi || []).forEach(function (c) { if (c.chi === k) ora[POSTI.indexOf(c.posto)] = c.ora; }); });
        z.posti.forEach(function (y, qq) { if ((y.ogg || {}).nome !== (ora[qq] || {}).nome) no("racconto " + g + ": lo zaino di " + z.nome + " (" + y.posto + ") rifatto dai cambi è diverso da quello finale"); });
      });
      // ✈️ l'ultimo volo: la corsa all'aeroporto (la fuga) e il controllo al gate (il travestimento)
      var du = r0.momenti.filter(function (m) { return m.k === "duel"; });
      if (du.length) {
        conta.duel++;
        if (du.length !== 2 || du[0].fase !== "corsa" || du[1].fase !== "scaletta" || du[0].posto !== "fuga" || du[1].posto !== "travestimento" || fine.chi !== du[1].chi || !fine.duello) no("racconto " + g + ": l'ultimo volo non torna: " + JSON.stringify(du));
        if (r0.classifica[1] && r0.ids.indexOf(r0.classifica[1].id) !== du[1].altro) no("racconto " + g + ": chi resta a terra non è secondo");
        if (r0.deciso !== r0.momenti.indexOf(du[1])) no("racconto " + g + ": con l'ultimo volo il momento che decide non è il gate");
      }
      if (r0.deciso == null || !r0.momenti[r0.deciso]) no("racconto " + g + ": niente momento che ha deciso");
      // 🎒 (23 dic 2026) la storia si ferma quando la partita è decisa; in 2 e in 3 nessuno è fuori prima della quarta prova; chi vince ha usato tutto
      else if (r0.momenti[r0.deciso].fuori && r0.deciso !== r0.momenti.length - 2) no("racconto " + g + ": dopo che la partita è decisa la storia va avanti");
      var pr = 0; if (N <= 3) r0.momenti.forEach(function (m) { if (m.k === "fase") pr++; else if (m.fuori && pr < 4) no("racconto " + g + " in " + N + ": qualcuno è fuori alla prova " + pr); });
      var iw = r0.ids.indexOf(r0.classifica[0].id), us = conta["u" + N] = conta["u" + N] || [0, 0]; us[1]++;
      if (gio[iw].kit.filter(function (c) { return !c.maledetta; }).every(function (c) { return r0.momenti.some(function (m) { return m.ogg && m.ogg.nome === c.nome && (m.chi === iw || m.a === iw || m.b === iw); }); })) us[0]++;
      var fuoriVisti = r0.momenti.filter(function (m) { return m.fuori; }).length;
      if (fuoriVisti < N - 1 && !fine.elic) no("racconto " + g + ": in " + N + " finiscono dentro solo in " + fuoriVisti);
      if (s.length > 40000) no("racconto " + g + " in " + N + ": " + s.length + " caratteri (troppi per la foto)");
      lung.push(s.length);
    }
    var usi = [2, 3, 4, 6, 8, 10].map(function (k) { return Math.round(100 * conta["u" + k][0] / conta["u" + k][1]); });
    usi.forEach(function (u, i) { if (u < (i < 2 ? 78 : i < 3 ? 80 : 90)) no("in " + [2, 3, 4, 6, 8, 10][i] + " chi vince ha usato tutti i suoi oggetti solo nel " + u + "% dei racconti"); });
    lung.sort(function (a, b) { return a - b; });
    if (conta.inc < 750 || conta.inc > 1350) no("il bar dei ladri capita in " + conta.inc + " racconti su 3.000 (atteso circa 1 su 3)");
    if (conta.duel < 400 || conta.duel > 1000) no("l'ultimo volo capita in " + conta.duel + " racconti su 3.000 (atteso circa 1 su 4)");
    // lo zombie col motore di adesso: stesso seme, stesso racconto (il motore senza mondo = lo zombie); 300 racconti
    var R2 = 999, rnd2 = function () { R2 = (R2 * 1103515245 + 12345) % 2147483648; return R2 / 2147483648; }, nz = 0;
    for (var gz = 0; gz < 300; gz++) {
      var gioZ = []; for (var pz = 0; pz < 4; pz++) gioZ.push({ id: "g" + pz, nome: "Nome" + pz, kit: kitCaso(X.temaZ, rnd2) });
      var a1 = JSON.stringify(X.Z.gioca(gioZ, { seme: 5 + gz * 31, tema: X.temaZ, frasi: X.FZ })), a2 = JSON.stringify(X.Z.gioca(gioZ, { seme: 5 + gz * 31, tema: X.temaZ, frasi: X.FZ }));
      if (a1 !== a2) no("lo zombie: lo stesso seme dà due racconti diversi");
      if (/"mondo"/.test(a1)) no("il racconto dello zombie si scrive un mondo");
      if (!/zombie|💀|orda|Notte/i.test(a1)) no("il racconto dello zombie non parla di zombie");
      nz++;
    }
    return n + " oggetti, " + frasi + " frasi, " + nS + " senza oggetto, " + nEv + " degli eventi rari; 3.000 racconti: " + conta.m + " momenti (" + conta.caveau + " al colpo), " + conta.fuori + " finiscono dentro, " + conta.inc + " bar dei ladri (" + conta.ruba + " soffiati), " + conta.duel + " ultimi voli, " + conta.elic + " con un biglietto solo; chi vince ha usato tutto (in 2, 3, 4, 6, 8, 10): " + usi.join("/") + "%, grandezza mediana " + lung[1500] + " caratteri (max " + lung[2999] + "); zombie: " + nz + " racconti uguali col mondo dello zombie";
  } });

  // ===================================================================== cb20 (le tracce)
  // 👣📌 (23 dic 2026) le tracce di data/asta-tracce.js, accese qui per i due temi: ogni bronzo e ogni argento ha la sua traccia e almeno due ritorni
  // (col nome di chi è, senza dire come finisce); 3.000 racconti per tema: al massimo N.max, torna solo una traccia lasciata prima dalla stessa persona
  // in una prova di un altro tipo; dopo un 📌 si può finire in tutti i modi. Senza quel file: nessuna traccia, e il racconto è uguale a prima.
  COPIONE.aggiungi("cb20", { nome: "👣 Le tracce nei due temi: le frasi di bronzi e argenti e 6.000 racconti; spente non cambia niente", fai: async function () {
    var X = await datiGioco(), salva = W.SG_ASTA_TRACCE, x = [], dice = [], nFr = 0;
    try {
      W.SG_ASTA_TRACCE = undefined; (0, eval)(await (await fetch("/data/asta-tracce.js?" + Date.now())).text()); var TT = W.SG_ASTA_TRACCE;
      [["zombie", X.temaZ, X.FZ, null], ["rapina", X.tema, X.F, X.MO]].forEach(function (q) {
        var id = q[0], tm = q[1], T = TT[id], R = 4242, rnd = function () { R = (R * 1103515245 + 12345) % 2147483648; return R / 2147483648; };
        tm.round.forEach(function (r) { ["B", "C"].forEach(function (k) { r[k].forEach(function (o) {
          var l = T.frasi[o.nome]; if (!l || l.length < 3) { x.push(id + ": «" + o.nome + "» senza traccia"); return; }
          l.forEach(function (t, i) { nFr++;
            if (i && t.split("{A}").length !== 2) x.push(id + ": «" + o.nome + "» il ritorno non dice (una volta) di chi è: " + t);
            if (t.length > 115) x.push(id + ": «" + o.nome + "» frase troppo lunga (" + t.length + ")");
            if (/manette|arrestat|la fa franca|sopravvive|circondat/i.test(t)) x.push(id + ": «" + o.nome + "» dice come finisce: " + t); });
        }); }); });
        var c = { las: 0, tor: 0, f: 0, ok: 0, arg: 0 };
        for (var g = 0; g < 3000; g++) {
          var n = [2, 3, 4, 6, 8, 10][g % 6], gio = []; for (var p = 0; p < n; p++) gio.push({ id: "g" + p, nome: "Nome" + p, kit: kitCaso(tm, rnd) });
          var o = { seme: 3 + g * 7919, tema: tm, frasi: q[2], mondo: q[3] || undefined };
          W.SG_ASTA_TRACCE = TT; var r = X.Z.gioca(gio, o), ap = {}, las = 0;
          if (/\{A\}/.test(JSON.stringify(r))) x.push(id + " " + g + ": un {A} rimasto");
          r.momenti.forEach(function (m) { if (m.k !== "m") return;
            if (m.torna) { var t = ap[m.chi]; c.tor++; if (m.fuori) c.f++; if (m.es === "ok") c.ok++; if (!t || t.nome !== m.torna.nome || t.posto === m.posto) x.push(id + " " + g + ": torna una traccia che non c'era"); if (m.torna.testo.indexOf(r.nomi[m.chi]) < 0) x.push(id + " " + g + ": non dice di chi è"); ap[m.chi] = null; }
            if (m.traccia) { las++; c.las++; if (m.ogg && m.ogg.tier === "B") c.arg++; if (m.fuori || !m.ogg || m.ogg.tier === "A") x.push(id + " " + g + ": una traccia fuori posto"); ap[m.chi] = { nome: m.ogg.nome, posto: m.posto }; } });
          if (las > T.max) x.push(id + " " + g + ": " + las + " tracce (al massimo " + T.max + ")");
          if (g % 10 === 0) { W.SG_ASTA_TRACCE = undefined; if (/"(torna|traccia)":/.test(JSON.stringify(X.Z.gioca(gio, o)))) x.push(id + " " + g + ": tracce anche da spente"); }
        }
        var pf = Math.round(100 * c.f / c.tor), pl = Math.round(100 * c.ok / c.tor); if (pf < 25 || pf > 50 || pl < 20) x.push(id + ": 📌 dice già come finisce (" + pf + "% fuori, " + pl + "% liscia)");
        dice.push(id + ": " + (c.las / 3000).toFixed(1) + " tracce a partita (" + Math.round(100 * c.arg / c.las) + "% d'argento), " + (c.tor / 3000).toFixed(1) + " tornano (" + pf + "% fuori, " + pl + "% lisce)");
      });
    } finally { W.SG_ASTA_TRACCE = salva; }
    if (x.length) no(x.length + " difetti: " + x.slice(0, 6).join(" · "));
    return nFr + " frasi · " + dice.join(" · ");
  } });

  // ===================================================================== cb7 (niente spoiler in alto, come zb7)
  function attesoR(r, passi, p) {
    var P = passi[p], fino = P.k === "deciso" ? r.momenti.length : P.i, n = r.nomi.length, S = [];
    for (var k = 0; k < n; k++) S.push({ fuori: false, ferito: false, ogg: POSTI.map(function (y, qq) { var o = (r.inizio[k] || [])[qq]; return o ? o.nome : null; }), via: POSTI.map(function () { return null; }) });
    for (var j = 0; j < fino; j++) {
      var m = r.momenti[j];
      (m.cambi || []).forEach(function (c) { var y = S[c.chi], qq = POSTI.indexOf(c.posto); y.ogg[qq] = c.ora ? c.ora.nome : null; if (c.via) y.via[qq] = c.via.nome; });
      if (m.k === "m") { if (m.fuori) S[m.chi].fuori = true; if (m.eff === "ferito") S[m.chi].ferito = true; if (m.cura) S[m.chi].ferito = false; }
      if (m.k === "duel" && m.fase === "scaletta") S[m.altro].fuori = true;
      if (m.k === "fine" && m.elic) m.elic.forEach(function (qq) { S[qq].fuori = true; });
    }
    return S;
  }
  function lettoR(root) {
    var vv = root.querySelector(".zb-vivi");
    return { vivi: vv ? parseInt(vv.textContent.replace(/\D+/g, " ").trim(), 10) : null, viviTx: vv ? vv.textContent : "", righe: [].map.call(root.querySelectorAll(".zb-z"), function (z) {
      var fer = z.querySelector(".zb-n i");
      return { fuori: z.classList.contains("fuori"), ferito: !!(fer && fer.textContent === "🔎"), ferZ: !!(fer && fer.textContent === "🩹"), slot: [].map.call(z.querySelectorAll(".zb-t"), function (t) { return { nm: (t.querySelector(".nm") || {}).textContent || "", perso: t.classList.contains("perso") }; }) };
    }) };
  }
  function confrontaR(root, r, passi, p) {
    var E = attesoR(r, passi, p), L = lettoR(root), x = [], vivi = E.filter(function (z) { return !z.fuori; }).length;
    if (L.vivi !== vivi) x.push("«in fuga» " + L.vivi + " invece di " + vivi);
    if (!/in fuga/.test(L.viviTx) || /in piedi/.test(L.viviTx)) x.push("in alto «" + L.viviTx + "» (atteso «🦹 N in fuga»)");
    E.forEach(function (z, i) {
      var l = L.righe[i]; if (!l) { x.push("manca lo zaino " + i); return; }
      if (l.ferZ) x.push(r.nomi[i] + ": c'è il 🩹 dello zombie");
      if (l.fuori !== z.fuori) x.push(r.nomi[i] + (z.fuori ? " non è ancora dentro" : " è già dentro"));
      if (!z.fuori && l.ferito !== z.ferito) x.push(r.nomi[i] + (z.ferito ? ": manca il 🔎" : ": il 🔎 c'è già"));
      z.ogg.forEach(function (o, qq) {
        var nm = o || z.via[qq] || "—", perso = !o && !!z.via[qq], ls = l.slot[qq] || {};
        if (ls.nm !== nm) x.push(r.nomi[i] + " " + POSTI[qq] + ": «" + ls.nm + "» invece di «" + nm + "»");
        else if (ls.perso !== perso) x.push(r.nomi[i] + " " + POSTI[qq] + (perso ? ": non è ancora sbarrato" : ": è già sbarrato"));
      });
    });
    var tutto = root.textContent, mz = tutto.match(ZOMBIE_VISTA); if (mz) x.push("si legge una scritta dello zombie: «…" + tutto.slice(Math.max(0, mz.index - 30), mz.index + 20) + "…»");
    return x.length ? "slide " + (p + 1) + " (" + passi[p].k + "): " + x.slice(0, 3).join(", ") : "";
  }
  function cartaNeutraR(root, r, passi, p) {
    var P = passi[p], m = r.momenti[P.i], x = [], chi = root.querySelector(".zb-chi");
    if (P.k !== "deciso") [].forEach.call(root.querySelectorAll(".zb-es, .zb-ris"), function (e) { if (!e.classList.contains("zb-poi")) x.push("l'esito non arriva dopo la frase"); });
    if (P.k === "incE" && chi && /→|🤝/.test(chi.textContent)) x.push("la riga delle facce del bar dice com'è finita («" + chi.textContent + "»)");
    if (P.k === "duel") {
      var gg = [].map.call(root.querySelectorAll(".zb-chi .zb-g .e"), function (e) { return e.textContent; }), voluto = [Math.min(m.chi, m.altro), Math.max(m.chi, m.altro)].map(function (i) { return String.fromCharCode(65 + i); });
      if (gg.join() !== voluto.join()) x.push("l'ultimo volo mostra " + gg.join() + " invece di " + voluto.join() + " (prima chi vince?)");
    }
    return x.length ? "slide " + (p + 1) + " (" + P.k + "): " + x.join(", ") : "";
  }
  COPIONE.aggiungi("cb7", { nome: "🏦🙈 Niente spoiler in alto: 200 racconti della rapina, avanti e indietro, lo stato di prima del fatto; le scritte della rapina", fai: async function () {
    var X = await datiGioco(), tm = X.tema, salvaV = W.SGAstaZombieVista, salvaM = W.SG_ASTA_MONDI, salvaZ = W.SGAstaZombie;
    (0, eval)(await (await fetch("/js/asta-zombie-vista.js?" + Date.now())).text());
    var V = W.SGAstaZombieVista; W.SGAstaZombieVista = salvaV;
    W.SG_ASTA_MONDI = { rapina: X.MO }; W.SGAstaZombie = X.Z;   // (la vista prende il mondo da qui)
    var box = document.createElement("div"); box.style.cssText = "position:fixed;left:-2000px;top:0;width:360px;height:780px;"; document.body.appendChild(box);
    var R = 4321, rnd = function () { R = (R * 1103515245 + 12345) % 2147483648; return R / 2147483648; };
    var x = [], conta = { racconti: 0, slide: 0, dentro: 0, duelli: 0, bar: 0, ricercati: 0 };
    try {
      for (var g = 0; g < 200 && x.length < 8; g++) {
        var N = [2, 3, 4, 6][g % 4], gio = [];
        for (var k = 0; k < N; k++) gio.push({ id: "g" + k, nome: "Nome" + k, kit: kitCaso(tm, rnd).map(function (c) { return { nome: c.nome, emoji: c.emoji, tier: "?" }; }) });
        var r = X.Z.gioca(gio, { seme: 11 + g * 6007, tema: tm, frasi: X.F, mondo: X.MO });
        box.innerHTML = "";
        var M = V.monta(box, r, { faccia: function (i) { return { e: String.fromCharCode(65 + i), col: "#fff" }; }, avanti: function () {} }), passi = M.passi, e;
        conta.racconti++;
        for (var p = 0; p < passi.length; p++) {
          M.live(p); conta.slide++;
          e = confrontaR(box, r, passi, p) || cartaNeutraR(box, r, passi, p); if (e) { x.push("racconto " + g + " (avanti), " + e); break; }
          var m = r.momenti[passi[p].i];
          if (passi[p].k === "m" && m.fuori) conta.dentro++;
          if (passi[p].k === "m" && m.eff === "ferito") conta.ricercati++;
          if (passi[p].k === "duel") conta.duelli++;
          if (passi[p].k === "incE") conta.bar++;
        }
        for (var b = passi.length - 1; b >= 0 && !e; b--) { M.vai(b); e = confrontaR(box, r, passi, b); if (e) x.push("racconto " + g + " (indietro col ◀), " + e); }
      }
    } finally { box.remove(); W.SG_ASTA_MONDI = salvaM; W.SGAstaZombie = salvaZ; }
    if (conta.dentro < 100 || conta.duelli < 4 || conta.bar < 10 || conta.ricercati < 20) x.push("troppo pochi casi: " + JSON.stringify(conta));
    if (x.length) no(x.slice(0, 5).join(" · "));
    return conta.racconti + " racconti, " + conta.slide + " slide avanti e indietro: in alto sempre lo stato di prima del fatto (" + conta.dentro + " finiti dentro alla slide dopo, " + conta.ricercati + " ricercati col 🔎, " + conta.duelli + " slide dell'ultimo volo, " + conta.bar + " bar dei ladri), mai una scritta dello zombie";
  } });

  // ---- stesso telefono: dall'home fino all'asta ----
  async function apriLocale(imp, nomi, nome) {
    var P = await W.apriTel(nome || "Paky", { x: 0, pa: true, prima: function (w) { w.__imp = imp; w.__astaZombieSeme = 4242; } });
    senzaAnimazioni(P);
    var tess = await W.aspetta(function () { return A.tessera(P, "L'Asta"); }, 6000); if (!tess) no("non trovo la tessera dell'Asta");
    tess.click(); await W.dorme(400);
    if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
    await W.aspetta(function () { return q(P, ".sala-riga input"); }, 3000);
    while (qa(P, ".sala-riga input").length < nomi.length) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
    qa(P, ".sala-riga input").forEach(function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    for (var k = 0; k < 10 && !P.__t; k++) {
      await W.dorme(300); if (P.__t) break;
      var b = qa(P, ".schermata .piede button").filter(function (y) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(y.textContent) && !y.disabled; })[0];
      if (b) b.click();
    }
    if (!await W.aspetta(function () { return P.__t; }, 3000)) no("l'Asta non parte («" + T(P).slice(0, 70) + "»)");
    return P;
  }
  async function astaLocale(P) {
    var fino = Date.now() + 240000;
    while (Date.now() < fino) {
      if (q(P, ".zb") || q(P, ".as-pas")) return true;
      if (/Passa il telefono a/.test(T(P))) { W.clicca(P, /^Sono /); await W.dorme(120); continue; }
      var carte = qa(P, ".as-carta:not([disabled])");
      if (carte.length) { carte[0].click(); await W.dorme(250); continue; }
      if (q(P, ".sa-pers") && prezzo(P) != null && !q(P, ".sa-aggiudicato")) {
        var c2 = capoNome(P);
        qa(P, ".sa-pers").forEach(function (pp) { var b = pp.querySelector("b").textContent, ps = pp.querySelector(".sa-passo"); if (b !== c2 && ps && ps.style.visibility !== "hidden" && !pp.classList.contains("fuori")) ps.click(); });
        await W.dorme(300); continue;
      }
      W.clicca(P, /Vedi le carte|Avanti ▶|Avanti/); await W.dorme(250);
    }
    return false;
  }
  function zainiScritti(w, n) {
    var x = [], z = qa(w, ".zb-z");
    if (z.length !== n) x.push("gli zaini sono " + z.length);
    z.forEach(function (r) {
      var nm = (r.querySelector(".zb-n") || {}).textContent || "", sc = r.querySelectorAll(".zb-t");
      if (!nm.trim()) x.push("uno zaino senza nome");
      if (sc.length !== 4) x.push(nm + ": " + sc.length + " schede");
      sc.forEach(function (t) { var tn = t.querySelector(".nm"); if (!tn || !tn.textContent.trim() || tn.textContent === "—" && !t.classList.contains("vuoto")) x.push(nm + ": una scheda senza nome"); });
    });
    return x.join(", ");
  }
  function racContiene(w) {
    var x = [], H = w.innerHeight, Wd = w.innerWidth;
    [".zb-testa", ".zb-zaini", ".zb-carta", ".zb-piede"].forEach(function (s) {
      var e = q(w, s); if (!e) { x.push("manca " + s); return; }
      var r = e.getBoundingClientRect(); if (r.top < -1 || r.bottom > H + 1 || r.left < -1 || r.right > Wd + 1) x.push(s + " esce (" + Math.round(r.top) + "-" + Math.round(r.bottom) + " su " + H + ")");
    });
    if (w.document.scrollingElement.scrollHeight > H + 2) x.push("la pagina scorre");
    return x.join(", ");
  }
  function scritteZombie(w) { var t = (q(w, ".zb") || {}).textContent || ""; var m = t.match(ZOMBIE_VISTA); return m ? "…" + t.slice(Math.max(0, m.index - 30), m.index + 20) + "…" : ""; }

  // ===================================================================== cb1
  COPIONE.aggiungi("cb1", { nome: "🏦 Stesso telefono in 3: l'asta della rapina, poi il racconto (▶, ◀, Torna al punto), poi la classifica coi «🚔 Dentro»", fai: async function () {
    var P = await apriLocale(IMP, ["Paky", "Giulia", "Luca"]), x = [];
    if (!await W.aspetta(function () { return /La Mente/.test(T(P)); }, 8000)) no("il primo round non è «La Mente»: «" + T(P).replace(/\s+/g, " ").slice(0, 140) + "»");
    if (!await astaLocale(P)) no("l'asta non arriva alla fine («" + T(P).slice(0, 120) + "»)");
    if (q(P, ".as-pas")) no("nella rapina c'è ancora la passerella dei voti");
    if (!await W.aspetta(function () { return faseZ(P); }, 3000)) no("il racconto non si vede");
    var e = racContiene(P); if (e) no("il racconto a 360x740: " + e);
    var zs = zainiScritti(P, 3); if (zs) no("gli zaini: " + zs);
    var f0 = faseZ(P), p0 = passoZ(P);
    if (!/colpo|🔐/i.test(f0 + " " + p0)) no("il primo passo non è il colpo: «" + f0 + "» «" + p0.slice(0, 80) + "»");
    var sz = scritteZombie(P); if (sz) no("nel racconto della rapina c'è una scritta dello zombie: «" + sz + "»");
    if (!/in fuga/.test((q(P, ".zb-vivi") || {}).textContent || "")) no("in alto non c'è «🦹 N in fuga»");
    x.push("primo passo «" + f0 + "»; zaini: " + qa(P, ".zb-z")[0].textContent.replace(/\s+/g, " ").slice(0, 70));
    await W.dorme(10000);
    if (passoZ(P) !== p0) no("il racconto va avanti da solo");
    await W.dorme(600);
    var p1 = passoZ(P); qa(P, ".zb-nav")[1].click();
    if (!await W.aspetta(function () { return passoZ(P) !== p1; }, 1500)) no("▶ non manda avanti il racconto");
    await W.dorme(600);
    var p2 = passoZ(P); qa(P, ".zb-nav")[0].click(); await W.dorme(200);
    if (passoZ(P) === p2) no("◀ non torna indietro");
    var torna = await W.aspetta(function () { return bott(P, ".zb-torna", /Torna al punto/); }, 1500); if (!torna) no("guardando indietro non c'è «Torna al punto»");
    torna.click(); await W.dorme(200);
    var visti = {}, dentro = 0, fine = Date.now() + 120000, decisoVisto = false;
    while (Date.now() < fine && q(P, ".zb")) {
      var tx = passoZ(P); if (!visti[tx]) { visti[tx] = 1; if (/finisce dentro/.test(tx) && /🚔/.test(tx)) dentro++; if (/ha deciso/i.test(tx)) decisoVisto = true; var sz2 = scritteZombie(P); if (sz2) no("nel racconto c'è una scritta dello zombie: «" + sz2 + "» («" + tx.slice(0, 80) + "»)"); }
      var av = qa(P, ".zb-nav")[1]; if (av) av.click(); await W.dorme(600);
    }
    if (q(P, ".zb")) no("il racconto non finisce");
    if (!decisoVisto) no("non si vede «il momento che ha deciso»");
    if (!await W.aspetta(function () { return /Fasce svelate/.test(T(P)); }, 4000)) no("dopo il racconto non ci sono le fasce svelate («" + T(P).slice(0, 120) + "»)");
    W.clicca(P, /Classifica finale/); await W.dorme(400);
    var righe = qa(P, ".classifica li").map(function (l) { return l.textContent.replace(/\s+/g, " "); });
    if (righe.length !== 3) no("la classifica ha " + righe.length + " righe");
    if (!/🌴 La fa franca/.test(righe.join("|"))) no("in classifica non c'è chi la fa franca: " + righe.join(" | "));
    if (!/🚔 Dentro · (Giorno|Notte)\s\d|🧳 Resta a terra/.test(righe.join("|"))) no("in classifica non c'è quando sono finiti dentro gli altri: " + righe.join(" | "));
    if (/Sopravvive|💀/.test(righe.join("|"))) no("in classifica ci sono le scritte dello zombie: " + righe.join(" | "));
    x.push(Object.keys(visti).length + " passi visti, " + dentro + " finiti dentro; classifica: " + righe.join(" | "));
    return x.join(" · ");
  } });

  // ===================================================================== online
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function nomeDiId(C, id) { var g = (vm(C).giocatori || []).filter(function (y) { return y.id === id; })[0]; return g ? g.nome : null; }
  function manda(nome, m) { if (nome === "Paky") return false; W.reteDi(nome).invia(m); return true; }
  async function telefoniOnline(imp, nomi) {
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = imp; w.__astaZombieSeme = 777; } }), C = await W.apriStanza(P, "L'Asta");
    senzaAnimazioni(P);
    for (var i = 1; i < nomi.length; i++) { var w = await W.apriTel(nomi[i], { hash: "gioco=asta&stanza=" + C, x: 185 * i }); senzaAnimazioni(w); }
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === nomi.length; }, 12000)) no("non sono entrati in " + nomi.length + " (" + (vm(C).giocatori || []).length + ")");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    if (vm(C).temaId !== "rapina") no("online si gioca «" + vm(C).temaId + "» invece della rapina");
    return { P: P, C: C };
  }
  async function astaOnline(C, NOMI, chiTiene) {
    var fino = Date.now() + 300000;
    while (Date.now() < fino && vm(C).fase !== "racconto" && vm(C).fase !== "voto" && vm(C).fase !== "fine") {
      var v = vm(C), tiene = chiTiene ? chiTiene() : "Paky", wT = W.finestra(tiene);
      if (v.fase === "scelta") {
        var chi = nomeDiId(C, v.sceglieId);
        if (chi === tiene) { var cc = qa(wT, ".as-carta:not([disabled])")[0]; if (cc) cc.click(); }
        else if (chi) manda(chi, { t: "scegli", idx: 0, n: v.nScelta, nome: v.tavolo[0].nome });
        await W.dorme(400); continue;
      }
      if (v.fase === "asta" && v.asta) {
        var nA = v.asta.n, capo = v.asta.leaderId;
        NOMI.forEach(function (n) { if (idDi(n) === capo) return; if (n === tiene) { var bp = bott(wT, ".sa-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: nA }); });
        await W.aspetta(function () { return !vm(C).asta || vm(C).asta.n !== nA; }, 12000); continue;
      }
      W.clicca(wT, /Vedi le carte|Avanti/); await W.dorme(400);
    }
    return vm(C).fase === "racconto";
  }

  // ===================================================================== cb2
  COPIONE.aggiungi("cb2", { nome: "🏦 Online in 3 + Bea che arriva tardi: lo stesso passo per tutti, ricarica, ▶ di chi tiene la partita, classifica", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], o = await telefoniOnline(IMP, NOMI), P = o.P, C = o.C, x = [];
    if (!await astaOnline(C, NOMI)) no("non si arriva al racconto (fase " + vm(C).fase + ")");
    var V = vm(C), Z = V.racconto;
    if (!Z || !Z.r || Z.p !== 0) no("nella foto il racconto non c'è o non parte da 0");
    if (Z.r.mondo !== "rapina") no("il racconto della foto non è della rapina (" + Z.r.mondo + ")");
    if (V.voto || V.scenario) no("nel racconto la foto ha ancora voto o scenario");
    x.push("foto del racconto " + JSON.stringify(V).length + " caratteri");
    var G = W.finestra("Giulia"), L = W.finestra("Luca");
    for (var w of [P, G, L]) if (!await W.aspetta(function () { return faseZ(w); }, 4000)) no("un telefono non vede il racconto («" + T(w).slice(0, 100) + "»)");
    var e = racContiene(G); if (e) no("il racconto di Giulia: " + e);
    var zs = zainiScritti(G, 3); if (zs) no("gli zaini di Giulia: " + zs);
    for (var w0 of [P, G, L]) { var sz = scritteZombie(w0); if (sz) no("una scritta dello zombie nel racconto: «" + sz + "»"); }
    await W.dorme(10000);
    if (vm(C).racconto.p !== 0) no("il racconto è andato avanti da solo (passo " + vm(C).racconto.p + ")");
    await W.dorme(700);
    var pG = vm(C).racconto.p; qa(G, ".zb-nav")[1].click(); await W.dorme(300);
    if (vm(C).racconto && vm(C).racconto.p !== pG) no("il ▶ di Giulia ha mandato avanti il racconto");
    if (!/Va avanti Paky/.test(T(G))) no("Giulia non legge «Va avanti Paky»");
    await W.dorme(500);
    var p0 = vm(C).racconto.p; qa(P, ".zb-nav")[1].click();
    if (!await W.aspetta(function () { return vm(C).racconto && vm(C).racconto.p === p0 + 1; }, 2000)) no("il ▶ dell'host non manda avanti il racconto");
    await W.dorme(500);
    var tp = passoZ(P);
    if (!await W.aspetta(function () { return passoZ(G) === tp && passoZ(L) === tp; }, 2500)) no("dopo il ▶ dell'host i telefoni vedono passi diversi");
    var B = await W.apriTel("Bea", { hash: "gioco=asta&stanza=" + C, x: 555 }); senzaAnimazioni(B);
    if (!await W.aspetta(function () { return faseZ(B); }, 8000)) no("Bea (arrivata tardi) non vede il racconto («" + T(B).slice(0, 120) + "»)");
    await W.aspetta(function () { return passoZ(B) === passoZ(P); }, 3000);
    if (passoZ(B) !== passoZ(P)) no("Bea vede un altro passo");
    if (scritteZombie(B)) no("Bea vede una scritta dello zombie: «" + scritteZombie(B) + "»");
    x.push("Bea arriva al passo " + vm(C).racconto.p);
    await W.ricarica("Giulia"); G = W.finestra("Giulia"); senzaAnimazioni(G);
    if (!await W.aspetta(function () { return faseZ(G) && passoZ(G) === passoZ(P); }, 10000)) no("Giulia ricaricata non ritrova il racconto al passo giusto («" + passoZ(G).slice(0, 80) + "»)");
    if (scritteZombie(G)) no("Giulia ricaricata vede una scritta dello zombie: «" + scritteZombie(G) + "»");
    var fino = Date.now() + 120000;
    while (Date.now() < fino && vm(C).fase === "racconto") { var av = qa(P, ".zb-nav")[1]; if (av) av.click(); await W.dorme(700); }
    if (vm(C).fase !== "fine") no("il racconto non arriva alla classifica (fase " + vm(C).fase + ")");
    var cl = vm(C).classifica || [];
    if (cl.length !== 3 || !cl.some(function (r) { return r.pos === 1 && /La fa franca/.test(r.punti); })) no("classifica strana: " + JSON.stringify(cl));
    if (cl.some(function (r) { return /Sopravvive|💀/.test(r.punti); })) no("in classifica le scritte dello zombie: " + JSON.stringify(cl));
    if (vm(C).racconto) no("a fine partita la foto ha ancora il racconto");
    for (var w3 of [P, G, L, B]) if (!await W.aspetta(function () { return /Classifica finale/.test(T(w3)) && /La fa franca/.test(T(w3)); }, 5000)) no("un telefono non vede la classifica («" + T(w3).slice(0, 100) + "»)");
    x.push("classifica: " + cl.map(function (r) { return r.pos + "° " + r.nome + " " + r.punti; }).join(" | "));
    return x.join(" · ");
  } });

  // ===================================================================== cbf (per le foto: online fino al racconto, poi Bea arriva tardi; telefoni aperti)
  COPIONE.aggiungi("cbf", { nome: "🏦 (foto) online fino al racconto della rapina, telefoni aperti", fai: async function (opz) {
    var NOMI = ["Paky", "Giulia", "Luca"].slice(0, (opz && opz.n) || 3), o = await telefoniOnline(IMP, NOMI), C = o.C;
    if (!await astaOnline(C, NOMI)) no("non si arriva al racconto (fase " + vm(C).fase + ")");
    var B = await W.apriTel("Bea", { hash: "gioco=asta&stanza=" + C, x: 555 }); senzaAnimazioni(B);
    await W.aspetta(function () { return faseZ(B); }, 8000);
    var LG = (opz && opz.largo) || 360; NOMI.concat(["Bea"]).forEach(function (n, i) { var f = document.getElementById("tel-" + n); f.style.transform = "none"; f.style.width = LG + "px"; f.style.left = (i * (LG + 10)) + "px"; f.style.height = ((opz && opz.alto) || 780) + "px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); });
    W.__zbC = C;
    return "racconto aperto: " + vm(C).racconto.r.momenti.length + " momenti";
  } });

  // ===================================================================== cb3
  COPIONE.aggiungi("cb3", { nome: "🏦 Online in 3: chi tiene la partita sparisce a metà racconto, il vice lo porta avanti fino alla classifica", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], o = await telefoniOnline(IMP, NOMI), P = o.P, C = o.C, x = [];
    if (!await astaOnline(C, NOMI)) no("non si arriva al racconto (fase " + vm(C).fase + ")");
    for (var k = 0; k < 2; k++) { await W.dorme(700); var av = qa(P, ".zb-nav")[1]; if (av) av.click(); }
    await W.dorme(1500);
    var p0 = vm(C).racconto.p;
    A.muore("Paky");
    var c = await W.aspetta(function () { var h = A.chiTiene(C).h; return h && h !== "host" ? h : null; }, 30000);
    if (!c) no("nessun vice prende la partita");
    var vice = nomeDiId(C, c) || (c === idDi("Giulia") ? "Giulia" : "Luca"), Wv = W.finestra(vice);
    x.push("il vice è " + vice);
    if (!await W.aspetta(function () { return vm(C).fase === "racconto" && vm(C).racconto && vm(C).racconto.p >= p0; }, 8000)) no("dopo il subentro il racconto non riparte");
    if ((vm(C).racconto.r || {}).mondo !== "rapina") no("dopo il subentro il racconto non è più della rapina");
    if (scritteZombie(Wv)) no("dal vice una scritta dello zombie: «" + scritteZombie(Wv) + "»");
    x.push("riparte dal passo " + vm(C).racconto.p + " (era " + p0 + ")");
    var fino = Date.now() + 120000;
    while (Date.now() < fino && vm(C).fase === "racconto") { var a2 = qa(Wv, ".zb-nav")[1]; if (a2) a2.click(); await W.dorme(700); }
    if (vm(C).fase !== "fine") no("col vice il racconto non arriva alla classifica (fase " + vm(C).fase + ")");
    var cl = vm(C).classifica || [];
    if (cl.length !== 3 || !cl.some(function (r) { return /La fa franca/.test(r.punti); })) no("la classifica col vice: " + JSON.stringify(cl));
    x.push("classifica: " + cl.map(function (r) { return r.pos + "° " + r.nome + " " + r.punti; }).join(" | "));
    return x.join(" · ");
  } });

  // ===================================================================== cb5
  COPIONE.aggiungi("cb5", { nome: "🏦 Il Colpo in Banca per tutti: la scelta nel ⚙️ (Zombie di partenza), toccandolo si gioca; la regola ricordata e l'online giocano la rapina", fai: async function () {
    var x = [];
    function chipTemi(w) {
      var nomi = (w.SG_ASTA_TEMI || []).map(function (t) { return t.nome; });
      return qa(w, ".cat-chip").filter(function (c) { return visibile(c) && nomi.some(function (n) { return c.textContent.indexOf(n) >= 0; }); });
    }
    function nomiChip(w) { return chipTemi(w).map(function (c) { return c.textContent.replace(/✓/g, "").trim(); }); }
    async function alleRegole(w, nomi) {
      var tess = await W.aspetta(function () { return A.tessera(w, "L'Asta"); }, 6000); if (!tess) no("non trovo la tessera dell'Asta");
      tess.click(); await W.dorme(400);
      if (!W.clicca(w, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
      if (!await W.aspetta(function () { return q(w, ".sala-riga input") && (w.SG_ASTA_TEMI || []).length; }, 4000)) no("la sala dell'Asta non si apre");
      while (qa(w, ".sala-riga input").length < nomi.length) { if (!W.clicca(w, /Aggiungi giocatore/)) break; await W.dorme(80); }
      qa(w, ".sala-riga input").forEach(function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new w.Event("input", { bubbles: true })); });
      await W.dorme(150);
      var av = qa(w, ".schermata .piede button").filter(function (y) { return /Avanti/.test(y.textContent) && !y.disabled; })[0];
      if (!av) no("nella sala non c'è «Avanti ▶»"); av.click();
      if (!await W.aspetta(function () { return /Crediti a testa/i.test(T(w)); }, 4000)) no("le regole dell'Asta non si aprono");
      await W.dorme(200);
    }
    async function parte(w) {
      for (var k = 0; k < 10 && !w.__t; k++) {
        await W.dorme(300); if (w.__t) break;
        var b = qa(w, ".schermata .piede button").filter(function (y) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(y.textContent) && !y.disabled; })[0];
        if (b) b.click();
      }
      if (!await W.aspetta(function () { return w.__t; }, 3000)) no("l'Asta non parte");
    }
    function dueTemi(ch) { return ch.length === 4 && /Zombie/.test(ch[0]) && /Colpo in Banca/.test(ch[1]) && /La Scuderia/.test(ch[2]) && /I Naufraghi/.test(ch[3]); }
    // 1) Bea (non è IL PAPPONE), nessuna regola ricordata del tema: Zombie di partenza, tocca il Colpo in Banca e lo gioca
    var B = await W.apriTel("Bea", { x: 0, pa: true, soloVisibili: true, prima: function (w) { w.__imp = { formato: "temi", crediti: 15, round: "normali", maledetta: false }; w.__temaDalGioco = true; w.__astaZombieSeme = 4242; } });
    senzaAnimazioni(B);
    await alleRegole(B, ["Bea", "Giulia", "Luca"]);
    var chB = nomiChip(B); if (!dueTemi(chB)) no("Bea vede i temi: " + (chB.join(", ") || "nessuno") + " (attesi Zombie e il Colpo in Banca)");
    var att = qa(B, ".cat-chip.attiva").map(function (c) { return c.textContent; }).join(" "); if (!/Zombie/.test(att)) no("di partenza non è scelto lo Zombie: «" + att + "»");
    var cc = chipTemi(B).filter(function (c) { return /Colpo in Banca/.test(c.textContent); })[0]; cc.click(); await W.dorme(150);
    if (!/attiva/.test(cc.className)) no("toccato il Colpo in Banca non si accende");
    var gb = B.__giochiAsta && B.__giochiAsta.asta; if (!gb) no("non trovo la registrazione dell'Asta");
    var IMP0 = { formato: "temi", tema: "rapina", crediti: 15, round: "normali", maledetta: false };
    var rb = gb.riassunto(IMP0); if (!/^🏦 Il Colpo in Banca · 15 crediti/.test(rb)) no("il riassunto della rapina: «" + rb + "»");
    x.push("Bea: " + chB.join(" e ") + ", Zombie di partenza; «" + rb.slice(0, 40) + "…»");
    await parte(B);
    if (B.__t.impostazioni.tema !== "rapina") no("Bea ha toccato il Colpo in Banca ma gioca «" + B.__t.impostazioni.tema + "»");
    if (!await W.aspetta(function () { return /La Mente/.test(T(B)); }, 8000)) no("Bea non gioca la rapina: «" + T(B).replace(/\s+/g, " ").slice(0, 160) + "»");
    x.push("toccandolo si gioca la rapina (La Mente)");
    // 2) Luca con la regola ricordata della rapina: si gioca la rapina
    var L = await W.apriTel("Luca", { x: 370, pa: true, soloVisibili: true, prima: function (w) { w.__imp = IMP; w.__astaZombieSeme = 4242; } });
    senzaAnimazioni(L);
    await alleRegole(L, ["Luca", "Giulia"]);
    await parte(L);
    if (!await W.aspetta(function () { return /La Mente/.test(T(L)); }, 8000)) no("con la regola della rapina Luca non gioca la rapina: «" + T(L).replace(/\s+/g, " ").slice(0, 160) + "»");
    x.push("la regola ricordata: rapina");
    // 3) online: Paky (non è IL PAPPONE) apre la stanza con la rapina, Giulia la legge nella saletta, si gioca la rapina
    var P = await W.apriTel("Paky", { x: 555, pa: true, soloVisibili: true, prima: function (w) { w.__imp = IMP; w.__astaZombieSeme = 777; } });
    senzaAnimazioni(P);
    var C = await W.apriStanza(P, "L'Asta");
    var G = await W.apriTel("Giulia", { hash: "gioco=asta&stanza=" + C, x: 740, soloVisibili: true });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 2; }, 12000)) no("Giulia non entra");
    var temiFoto = (vm(C).temi || []).map(function (t) { return t.id; }).join(",");
    if (temiFoto !== "zombie,rapina,scuderia,naufraghi") no("nella foto della stanza ci sono i temi: " + temiFoto);
    if (!await W.aspetta(function () { return /Il Colpo in Banca/.test(T(G)); }, 6000)) no("nella saletta di Giulia non si legge il Colpo in Banca: «" + T(G).replace(/\s+/g, " ").slice(0, 200) + "»");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    if (vm(C).temaId !== "rapina") no("online si gioca «" + vm(C).temaId + "»");
    if (!await W.aspetta(function () { return /La Mente/.test(T(G)); }, 8000)) no("Giulia non vede la rapina: «" + T(G).replace(/\s+/g, " ").slice(0, 160) + "»");
    x.push("online: la stanza gioca la rapina, Giulia lo legge in saletta");
    return x.join(" · ");
  } });
})();
