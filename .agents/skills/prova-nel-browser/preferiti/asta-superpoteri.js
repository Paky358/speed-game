// =========================================================================================================================
// 🦸 L'Asta · I Superpoteri (25 dic 2026), dal 25 dic 2026 IN PROVA: lo vede solo IL PAPPONE (TEMI_IN_PROVA in js/games/asta.js). Nata da preferiti/asta-superpoteri.js. Dopo preferiti/asta.js.
// se0 Senza telefoni: le frasi degli oggetti (l'attacco senza «fuori»), quelle senza oggetto, del finale e degli eventi; 3.000 racconti (2-10).
// se7 Niente spoiler in alto: 200 racconti disegnati dalla vista vera, avanti e indietro; mai una scritta degli altri temi.
// se1 Stesso telefono in 3: l'asta, il racconto a episodi, la classifica («💀 Fuori · Meno 15 ore»).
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
  var IMP = { formato: "temi", tema: "superpoteri", crediti: 15, round: "normali", maledetta: false };
  var POSTI = ["potere", "spalla", "covo", "identita"];
  var EM = { potere: ["attacco", "scontro"], spalla: ["ostaggi", "trappola"], covo: ["caccia", "assalto"], identita: ["blocco", "interrogatorio"] };
  var ES = { potere: ["ok", "perde", "ferito", "male"], spalla: ["ok", "scappa", "ferito", "male"], covo: ["ok", "perde", "ferito", "male"], identita: ["ok", "perde", "ferito", "male"] };
  // le scritte dello zombie che nei superpoteri non devono mai vedersi
  var ZOMBIE_RE = /zombie|💀|🩹|Malumore/i, ZOMBIE_VISTA = /[Zz]ombie|Malumore|🧍|sopravvive!|A mani nude|Notte \d|🚔|\d+ in fuga/;
  function faseZ(w) { var f = q(w, ".zb-fase"); return f ? f.textContent : null; }
  function passoZ(w) { var c = q(w, ".zb-corpo"); return c ? c.textContent.replace(/\s+/g, " ").trim() : ""; }

  // i dati del gioco (motore, mondo, frasi, tema) caricati qui, senza telefoni
  async function datiGioco() {
    var X = {}, salva = { t: W.SG_ASTA_TEMI, z: W.SG_ASTA_ZOMBIE, r: W.SG_ASTA_SUPERPOTERI, mo: W.SG_ASTA_MONDI, m: W.SGAstaZombie };
    W.SG_ASTA_TEMI = []; W.SG_ASTA_MONDI = {};
    var fs = ["data/asta-carte.js", "data/asta-superpoteri.js", "data/asta-zombie.js", "data/asta-superpoteri-frasi.js", "js/asta-zombie.js"];
    for (var i = 0; i < fs.length; i++) (0, eval)(await (await fetch("/" + fs[i] + "?" + Date.now())).text());
    X.temi = W.SG_ASTA_TEMI; X.F = W.SG_ASTA_SUPERPOTERI; X.FZ = W.SG_ASTA_ZOMBIE; X.MO = W.SG_ASTA_MONDI.superpoteri; X.Z = W.SGAstaZombie;
    W.SG_ASTA_TEMI = salva.t; W.SG_ASTA_ZOMBIE = salva.z; W.SG_ASTA_SUPERPOTERI = salva.r; W.SG_ASTA_MONDI = salva.mo; W.SGAstaZombie = salva.m;
    X.tema = X.temi.filter(function (t) { return t.id === "superpoteri"; })[0];
    X.temaZ = X.temi.filter(function (t) { return t.id === "zombie"; })[0];
    if (!X.tema) no("non trovo il tema dei superpoteri"); if (!X.MO) no("non trovo il mondo dei superpoteri (SG_ASTA_MONDI.superpoteri)");
    return X;
  }
  function kitCaso(tm, rnd) { var pesca = function (l) { return l[Math.floor(rnd() * l.length)]; }; return tm.round.map(function (r) { var k = pesca(["A", "B", "C"]), c = pesca(r[k]); return { nome: c.nome, emoji: c.emoji, tier: k }; }); }

  // ===================================================================== nf0
  COPIONE.aggiungi("se0", { nome: "🦸 Le frasi degli oggetti e 3.000 racconti col motore vero (e lo zombie uguale a prima)", fai: async function () {
    var X = await datiGioco(), tm = X.tema, F = X.F, MO = X.MO, x = [];
    // il mondo: i posti nell'ordine dei round, le emergenze col loro posto
    if (MO.posti.join() !== POSTI.join()) no("i posti del mondo sono " + MO.posti.join());
    Object.keys(EM).forEach(function (p) { EM[p].forEach(function (e) { if (!MO.emergenze[e] || MO.emergenze[e].posto !== p) no("l'emergenza " + e + " non è del posto " + p); }); });
    if ((MO.primo || []).join() !== "attacco" || !MO.diNotte) no("la prima fase non è la partenza di notte");
    var n = 0, frasi = 0;
    tm.round.forEach(function (r, i) {
      ["A", "B", "C"].forEach(function (k) { r[k].forEach(function (c) {
        n++; var o = F.ogg[c.nome]; if (!o) return no("«" + c.nome + "» non ha le frasi");
        EM[POSTI[i]].forEach(function (e) { ES[POSTI[i]].forEach(function (s) {
          var l = o[e] && o[e][s];
          if (e === "attacco" && s === "male") { if (l && l.length) no("«" + c.nome + "» · caveau: c'è «male» (la notte della partenza nessuno si ritira)"); return; }
          if (!l || !l.length) no("«" + c.nome + "» · " + e + " · " + s + ": niente frasi");
          if (s === "ok" && l.length < 2) no("«" + c.nome + "» · " + e + " · ok: una frase sola");
          l.forEach(function (f) { frasi++; if (f.split("¦")[0].indexOf("{A}") < 0) no("«" + c.nome + "»: frase senza {A}: " + f); if (ZOMBIE_RE.test(f)) no("«" + c.nome + "»: frase dello zombie: " + f); });
        }); });
      }); });
    });
    if (n !== 206) no("gli oggetti del tema sono " + n + " (attesi 206)");
    // senza oggetto e il finale
    var S = F.senza || {}, nS = 0;
    Object.keys(EM).forEach(function (p) { EM[p].forEach(function (e) { ["ok", "ferito", "male"].forEach(function (s) {
      if (e === "attacco" && s === "male") return;
      var l = (S[e] || {})[s]; if (!l || !l.length) no("senza oggetto · " + e + " · " + s + ": niente frasi"); else nS += l.length;
    }); }); });
    if (!(F.finale || {}).alba || !F.finale.alba.length || !(F.finale.elicottero || []).length) no("manca il finale (alba o biglietto solo)");
    // 🍻✈️ gli eventi rari: tutte le liste che il motore usa, con {A} e {B}, corte come le altre
    var EV = F.eventi || {}, I = EV.incontro || {}, D = EV.duello || {}, liste = [], nEv = 0;
    liste.push(["incontro.intro", I.intro], ["incontro.allea", I.allea]);
    POSTI.forEach(function (p) { liste.push(["incontro.ruba." + p, (I.ruba || {})[p]], ["incontro.guai." + p, (I.guai || {})[p]]); });
    ["spalla", "potere", "fortuna"].forEach(function (c) { liste.push(["incontro.difende." + c, (I.difende || {})[c]]); });
    liste.push(["duello.intro", D.intro], ["duello.fine", D.fine], ["duello.corsa.con", (D.corsa || {}).con], ["duello.corsa.senza", (D.corsa || {}).senza]);
    ["prima", "dopo"].forEach(function (qq) { ["con", "senza"].forEach(function (c) { liste.push(["duello.scaletta." + qq + "." + c, ((D.scaletta || {})[qq] || {})[c]]); }); });
    liste.forEach(function (y) {
      if (!y[1] || !y[1].length) return no("eventi rari: «" + y[0] + "» senza frasi");
      y[1].forEach(function (f) {
        nEv++; var pz = f.split(" ¦ "), fa = pz[0], bt = pz[1] || "";
        if (fa.indexOf("{A}") < 0 || fa.indexOf("{B}") < 0 && y[0] !== "duello.fine") no("eventi rari: «" + y[0] + "» senza {A} o {B}: " + f);
        if (fa.length > 130 || bt.length > 45) no("eventi rari: «" + y[0] + "» troppo lunga: " + f);
      });
    });
    // i racconti: kit a caso dal tema (una carta per round, ogni tanto un posto vuoto o una 🧨)
    var R = 12345, rnd = function () { R = (R * 1103515245 + 12345) % 2147483648; return R / 2147483648; };
    var quanti = [2, 3, 4, 6, 8, 10], conta = { m: 0, fuori: 0, elic: 0, inc: 0, ruba: 0, duel: 0, partenza: 0 }, lung = [];
    for (var g = 0; g < 3000; g++) {
      var N = quanti[g % quanti.length], gio = [];
      for (var p = 0; p < N; p++) {
        var kit = kitCaso(tm, rnd);
        if (rnd() < 0.2) kit.splice(Math.floor(rnd() * 4), 1);
        if (rnd() < 0.1) kit.push({ nome: "Carta maledetta", emoji: "🧨", tier: "M", maledetta: true });
        gio.push({ id: "g" + p, nome: "Nome" + p, kit: kit });
      }
      var r0 = X.Z.gioca(gio, { seme: 1 + g * 7919, tema: tm, frasi: F, mondo: MO });
      if (r0.mondo !== "superpoteri") no("racconto " + g + ": non si ricorda il mondo dei superpoteri (" + r0.mondo + ")");
      var s = JSON.stringify(r0);
      if (/\{A\}|\{B\}|undefined|null ¦/.test(s.replace(/"(ogg|eff|perso|quando|cura|battuta|fuori|causa)":null/g, ""))) no("racconto " + g + " con un segnaposto o un buco: " + s.slice(0, 300));
      if (r0.classifica.length !== N || r0.classifica.filter(function (c) { return c.pos === 1; }).length !== 1) no("racconto " + g + ": classifica strana " + JSON.stringify(r0.classifica));
      var fine = r0.momenti[r0.momenti.length - 1];
      if (fine.k !== "fine" || fine.chi !== r0.ids.indexOf(r0.classifica[0].id)) no("racconto " + g + ": il finale non è di chi vince");
      // la prima fase è la partenza, di notte, e nessuno si ritira; nelle prime due fasi nessuno è fuori
      var fasi = r0.momenti.map(function (m, i) { return m.k === "fase" ? i : -1; }).filter(function (i) { return i >= 0; });
      var f0 = r0.momenti[fasi[0]];
      if (!f0 || f0.tipo !== "attacco" || !f0.notte || f0.titolo !== "Meno 24 ore") no("racconto " + g + ": la prima fase è «" + (f0 && f0.tipo) + "»" + (f0 && !f0.notte ? " di giorno" : ""));
      var finoA = fasi.length > 2 ? fasi[2] : r0.momenti.length;
      r0.momenti.slice(0, finoA).forEach(function (m) { if (m.fuori) no("racconto " + g + ": qualcuno si ritira nelle prime due fasi (" + m.tipo + ")"); });
      r0.momenti.forEach(function (m) {
        if (m.k === "m") { conta.m++; if (!m.fatto) no("racconto " + g + ": momento senza frase"); if (m.fuori) conta.fuori++; if (m.tipo === "attacco") { conta.partenza++; if (m.fuori) no("racconto " + g + ": dentro alla partenza"); } }
        if (m.k === "fase" && !MO.emergenze[m.tipo] && m.tipo !== MO.duello.tipo) no("racconto " + g + ": una fase che non è dei superpoteri: " + m.tipo);
      });
      if (fine.elic) conta.elic++;
      // 🗺️ il lieto fine lo racconta il piano di chi vince, se ce l'ha ancora
      if (!fine.elic && !fine.duello) { var pw = r0.zaini[fine.chi].posti[0].ogg, tutte = pw ? F.ogg[pw.nome].finale : F.finale.alba; conta.fin = (conta.fin || 0) + (pw ? 1 : 0); if (!tutte || !tutte.some(function (t) { return t.split("¦")[0].split("{A}").join(r0.nomi[fine.chi]).trim() === String(fine.fatto).trim(); })) no("racconto " + g + ": il finale non è quello del piano «" + (pw && pw.nome) + "»: " + fine.fatto); }
      // 🍻 il paddock: al massimo uno, il giorno dopo la partenza (2ª fase, di giorno), tra due persone libere
      var inc = r0.momenti.map(function (m, i) { return m.k === "inc" ? i : -1; }).filter(function (i) { return i >= 0; });
      if (inc.length > 1) no("racconto " + g + ": " + inc.length + " paddock");
      if (inc.length) {
        conta.inc++;
        var fasiPrima = r0.momenti.slice(0, inc[0]).filter(function (m) { return m.k === "fase"; }), ultF = fasiPrima[fasiPrima.length - 1] || {};
        if (fasiPrima.length !== 2 || ultF.notte) no("racconto " + g + ": il paddock nella fase " + fasiPrima.length + (ultF.notte ? " (di notte)" : ""));
        var mI = r0.momenti[inc[0]], mE = r0.momenti[inc[0] + 1] || {};
        if (mE.k !== "incE" || mE.a !== mI.a || mE.b !== mI.b || mI.a === mI.b) no("racconto " + g + ": il paddock non ha com'è finita");
        if (mE.es === "ruba") {
          conta.ruba++;
          if (!mE.cambi || mE.cambi.length !== 2 || !mE.ogg || mE.cambi[1].chi !== mE.b || (mE.cambi[1].ora || {}).nome !== mE.ogg.nome || (mE.cambi[0].via || {}).nome !== mE.ogg.nome) no("racconto " + g + ": il furto non sposta l'oggetto: " + JSON.stringify(mE));
        }
        if (mE.es === "difende" && ["spalla", "potere", "fortuna"].indexOf(mE.come) < 0) no("racconto " + g + ": al bar si difende con «" + mE.come + "»");
      }
      // gli zaini di partenza coi cambi arrivano agli zaini finali
      if (!r0.inizio) no("racconto " + g + ": niente zaini di partenza");
      else r0.zaini.forEach(function (z, k) {
        var ora = r0.inizio[k].slice();
        r0.momenti.forEach(function (m) { (m.cambi || []).forEach(function (c) { if (c.chi === k) ora[POSTI.indexOf(c.posto)] = c.ora; }); });
        z.posti.forEach(function (y, qq) { if ((y.ogg || {}).nome !== (ora[qq] || {}).nome) no("racconto " + g + ": lo zaino di " + z.nome + " (" + y.posto + ") rifatto dai cambi è diverso da quello finale"); });
      });
      // ✈️ l'ultima volata: la corsa all'aeroporto (la fuga) e il controllo al gate (il travestimento)
      var du = r0.momenti.filter(function (m) { return m.k === "duel"; });
      if (du.length) {
        conta.duel++;
        if (du.length !== 2 || du[0].fase !== "corsa" || du[1].fase !== "scaletta" || du[0].posto !== "identita" || du[1].posto !== "potere" || fine.chi !== du[1].chi || !fine.duello) no("racconto " + g + ": l'ultima volata non torna: " + JSON.stringify(du));
        if (r0.classifica[1] && r0.ids.indexOf(r0.classifica[1].id) !== du[1].altro) no("racconto " + g + ": chi resta a terra non è secondo");
        if (r0.deciso !== r0.momenti.indexOf(du[1])) no("racconto " + g + ": con l'ultima volata il momento che decide non è il gate");
      }
      if (r0.deciso == null || !r0.momenti[r0.deciso]) no("racconto " + g + ": niente momento che ha deciso");
      // 🎒 (23 dic 2026) la storia si ferma quando la partita è decisa; in 2 e in 3 nessuno è fuori prima della quarta prova; chi vince ha usato tutto
      else if (r0.momenti[r0.deciso].fuori && r0.deciso !== r0.momenti.length - 2) no("racconto " + g + ": dopo che la partita è decisa la storia va avanti");
      var pr = 0; if (N <= 3) r0.momenti.forEach(function (m) { if (m.k === "fase") pr++; else if (m.fuori && pr < 4) no("racconto " + g + " in " + N + ": qualcuno è fuori alla prova " + pr); });
      var iw = r0.ids.indexOf(r0.classifica[0].id), us = conta["u" + N] = conta["u" + N] || [0, 0]; us[1]++;
      if (gio[iw].kit.filter(function (c) { return !c.maledetta; }).every(function (c) { return r0.momenti.some(function (m) { return m.ogg && m.ogg.nome === c.nome && (m.chi === iw || m.a === iw || m.b === iw); }); })) us[0]++;
      var fuoriVisti = r0.momenti.filter(function (m) { return m.fuori; }).length;
      if (fuoriVisti < N - 1 && !fine.elic) no("racconto " + g + ": in " + N + " si ritirano solo in " + fuoriVisti);
      if (s.length > 40000) no("racconto " + g + " in " + N + ": " + s.length + " caratteri (troppi per la foto)");
      lung.push(s.length);
    }
    var usi = [2, 3, 4, 6, 8, 10].map(function (k) { return Math.round(100 * conta["u" + k][0] / conta["u" + k][1]); });
    usi.forEach(function (u, i) { if (u < (i < 2 ? 78 : i < 3 ? 80 : 90)) no("in " + [2, 3, 4, 6, 8, 10][i] + " chi vince ha usato tutti i suoi oggetti solo nel " + u + "% dei racconti"); });
    lung.sort(function (a, b) { return a - b; });
    if (conta.inc < 750 || conta.inc > 1350) no("il paddock capita in " + conta.inc + " racconti su 3.000 (atteso circa 1 su 3)");
    if (conta.duel) no("il duello finale è spento (il finale nomina sempre il potere), ma capita in " + conta.duel + " racconti");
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
    return n + " oggetti, " + frasi + " frasi, " + nS + " senza oggetto, " + nEv + " degli eventi rari; 3.000 racconti: " + conta.m + " momenti (" + conta.partenza + " alla partenza), " + conta.fuori + " si ritirano, " + conta.inc + " paddock (" + conta.ruba + " soffiati), " + conta.duel + " volate, " + conta.elic + " con un biglietto solo; chi vince ha usato tutto (in 2, 3, 4, 6, 8, 10): " + usi.join("/") + "%, grandezza mediana " + lung[1500] + " caratteri (max " + lung[2999] + "); zombie: " + nz + " racconti uguali col mondo dello zombie";
  } });

  // ===================================================================== nf7 (niente spoiler in alto, come zb7)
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
      return { fuori: z.classList.contains("fuori"), ferito: !!(fer && fer.textContent === "🩹"), ferZ: !!(fer && fer.textContent === "🤕"), slot: [].map.call(z.querySelectorAll(".zb-t"), function (t) { return { nm: (t.querySelector(".nm") || {}).textContent || "", perso: t.classList.contains("perso") }; }) };
    }) };
  }
  function confrontaR(root, r, passi, p) {
    var E = attesoR(r, passi, p), L = lettoR(root), x = [], vivi = E.filter(function (z) { return !z.fuori; }).length;
    if (L.vivi !== vivi) x.push("«in gara» " + L.vivi + " invece di " + vivi);
    if (!/🦸.*in piedi/.test(L.viviTx)) x.push("in alto «" + L.viviTx + "» (atteso «🦸 N in piedi»)");
    E.forEach(function (z, i) {
      var l = L.righe[i]; if (!l) { x.push("manca lo zaino " + i); return; }
      if (l.ferZ) x.push(r.nomi[i] + ": c'è il 🤕 di prima");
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
      if (gg.join() !== voluto.join()) x.push("l'ultima volata mostra " + gg.join() + " invece di " + voluto.join() + " (prima chi vince?)");
    }
    return x.length ? "slide " + (p + 1) + " (" + P.k + "): " + x.join(", ") : "";
  }
  COPIONE.aggiungi("se7", { nome: "🦸🙈 Niente spoiler in alto: 200 racconti dei superpoteri, avanti e indietro, lo stato di prima del fatto; le scritte dei superpoteri", fai: async function () {
    var X = await datiGioco(), tm = X.tema, salvaV = W.SGAstaZombieVista, salvaM = W.SG_ASTA_MONDI, salvaZ = W.SGAstaZombie;
    (0, eval)(await (await fetch("/js/asta-zombie-vista.js?" + Date.now())).text());
    var V = W.SGAstaZombieVista; W.SGAstaZombieVista = salvaV;
    W.SG_ASTA_MONDI = { superpoteri: X.MO }; W.SGAstaZombie = X.Z;   // (la vista prende il mondo da qui)
    var box = document.createElement("div"); box.style.cssText = "position:fixed;left:-2000px;top:0;width:360px;height:780px;"; document.body.appendChild(box);
    var R = 4321, rnd = function () { R = (R * 1103515245 + 12345) % 2147483648; return R / 2147483648; };
    var x = [], conta = { racconti: 0, slide: 0, dentro: 0, duelli: 0, bar: 0, ammaccate: 0 };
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
          if (passi[p].k === "m" && m.eff === "ferito") conta.ammaccate++;
          if (passi[p].k === "duel") conta.duelli++;
          if (passi[p].k === "incE") conta.bar++;
        }
        for (var b = passi.length - 1; b >= 0 && !e; b--) { M.vai(b); e = confrontaR(box, r, passi, b); if (e) x.push("racconto " + g + " (indietro col ◀), " + e); }
      }
    } finally { box.remove(); W.SG_ASTA_MONDI = salvaM; W.SGAstaZombie = salvaZ; }
    if (conta.dentro < 100 || conta.duelli || conta.bar < 10 || conta.ammaccate < 20) x.push("troppo pochi casi: " + JSON.stringify(conta));
    if (x.length) no(x.slice(0, 5).join(" · "));
    return conta.racconti + " racconti, " + conta.slide + " slide avanti e indietro: in alto sempre lo stato di prima del fatto (" + conta.dentro + " ritirati alla slide dopo, " + conta.ammaccate + " ammaccate col 🔎, " + conta.duelli + " slide dell'ultima volata, " + conta.bar + " paddock), mai una scritta dello zombie";
  } });

  async function caricaTema(w) {   // 📦 (25 dic 2026) la storia arriva da sola quando il tema si sceglie; solo la variante spenta si aggiunge a mano, dopo la base
    if (!W.__seQuarto) return;
    await w.SGCuore.caricaPezzo("asta-t-superpoteri");
    await new Promise(function (si) { var e = w.document.createElement("script"); e.src = "/data/asta-superpoteri-debole.js?" + Date.now(); e.onload = e.onerror = si; w.document.head.appendChild(e); });
  }

  // ---- stesso telefono: dall'home fino all'asta ----
  async function apriLocale(imp, nomi, nome) {
    var P = await W.apriTel(nome || "Paky", { x: 0, pa: true, prima: function (w) { w.__imp = imp; w.__astaZombieSeme = W.__semeSe || 4242; w.__astaTemiInProva = ["superpoteri"]; w.__astaQuarto = W.__seQuarto || null; } });
    senzaAnimazioni(P); await caricaTema(P);
    var tess = await W.aspetta(function () { return A.tessera(P, "L'Asta"); }, 6000); if (!tess) no("non trovo la tessera (" + nomi[0] + "): «" + T(w).slice(0, 200) + "»");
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

  // ===================================================================== nf1
  // se3 Chi lo vede (solo coi file del gioco, niente ganci): IL PAPPONE sì, un profilo qualsiasi e un ospite no; ospitata da lui la giocano tutti.
  COPIONE.aggiungi("se3", { nome: "🦸 In prova: I Superpoteri lo vede solo IL PAPPONE; gli altri lo giocano se ospita lui", fai: async function () {
    var x = [], IMPS = { formato: "temi", tema: "superpoteri", crediti: 15, round: "normali", maledetta: false };
    function chips(w) { return qa(w, ".cat-chip").filter(visibile).map(function (c) { return c.textContent.replace(/✓/g, "").trim(); }).filter(function (n) { return /Superpoteri|Pirati|Gladiatori|Marte|Dinosauri|Far West|Villa del Cattivo|Caccia al Drago|Casa Stregata/.test(n) || (w.SG_ASTA_TEMI || []).some(function (y) { return n.indexOf(y.nome) >= 0; }); }); }   // (📦 quelli in prova hanno solo la scheda finché non si scelgono)
    async function alleRegole(w, nomi) {   // la tessera, «Su questo telefono», i nomi, «Avanti ▶»: le regole (crediti, round, tema)
      var tess = await W.aspetta(function () { return A.tessera(w, "L'Asta"); }, 6000); if (!tess) no("non trovo la tessera (" + nomi[0] + "): «" + T(w).slice(0, 200) + "»");
      tess.click(); await W.dorme(400);
      if (!W.clicca(w, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
      if (!await W.aspetta(function () { return q(w, ".sala-riga input") && (w.SG_ASTA_TEMI || []).length; }, 4000)) no("la sala dell'Asta non si apre");
      while (qa(w, ".sala-riga input").length < nomi.length) { if (!W.clicca(w, /Aggiungi giocatore/)) break; await W.dorme(80); }
      qa(w, ".sala-riga input").forEach(function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new w.Event("input", { bubbles: true })); });
      await W.dorme(150);
      var av = qa(w, ".schermata .piede button").filter(function (x) { return /Avanti/.test(x.textContent) && !x.disabled; })[0];
      if (!av) no("nella sala non c'è «Avanti ▶»"); av.click();
      if (!await W.aspetta(function () { return /Crediti a testa/i.test(T(w)); }, 4000)) no("le regole dell'Asta non si aprono: «" + T(w).replace(/\s+/g, " ").slice(0, 160) + "»");
      await W.dorme(200);
    }
    var K = await W.apriTel("IL PAPPONE", { x: 0, pa: true, soloVisibili: true }); senzaAnimazioni(K);
    await alleRegole(K, ["IL PAPPONE", "Giulia"]);
    var ck = chips(K); if (ck.length !== 13 || !/Casa Stregata/.test(ck[12]) || !/Caccia al Drago/.test(ck[11]) || !/Villa del Cattivo/.test(ck[10]) || !/Far West/.test(ck[9]) || !/Dinosauri/.test(ck[8]) || !/Marte/.test(ck[7]) || !/Gladiatori/.test(ck[6]) || !/Superpoteri/.test(ck[4]) || !/Pirati/.test(ck[5])) no("IL PAPPONE vede: " + ck.join(", "));
    qa(K, ".cat-chip").filter(function (c) { return /Superpoteri/.test(c.textContent); })[0].click(); await W.dorme(200);
    var ri = q(K, ".as-rigatema"); if (!visibile(ri) || !/una bomba sotto la città/.test(ri.textContent)) no("la riga sotto il tema: «" + (ri && ri.textContent) + "»");
    ri.scrollIntoView({ block: "center" });
    var D = K.document.scrollingElement; if (D.scrollWidth > K.innerWidth + 1) no("le regole escono di lato");
    qa(K, ".cat-chip").filter(function (c) { return /Zombie/.test(c.textContent); })[0].click(); if (!visibile(q(K, ".as-rigatema")) || /una bomba sotto la città/.test(q(K, ".as-rigatema").textContent)) no("con lo Zombie il motivo non cambia");
    x.push("IL PAPPONE: " + ck.length + " temi con la riga");
    for (var v of [["Bea", { pa: true }], ["Pino", { profilo: false }]]) {
      var B = await W.apriTel(v[0], Object.assign({ x: 555, soloVisibili: true, prima: function (w) { if (v[0] === "Pino") w.localStorage.setItem("sg-nome-ospite", "Pino"); } }, v[1])); senzaAnimazioni(B);
      if (v[0] === "Pino") { await W.aspetta(function () { return /Come ti chiami/.test(T(B)); }, 4000); W.clicca(B, /▶ Gioca/); await W.dorme(900); }
      await alleRegole(B, [v[0], "Giulia"]); var cb = chips(B);
      if (cb.length !== 4 || /Superpoteri|supercattivo|Pirati|Gladiatori|Marte|Dinosauri|Far West|Villa del Cattivo|Caccia al Drago|Casa Stregata/i.test(T(B))) no(v[0] + " vede: " + cb.join(", ")); if (/una bomba sotto la città/.test((q(B, ".as-rigatema") || {}).textContent || "")) no(v[0] + " vede il motivo di un tema in prova");
      x.push(v[0] + (v[0] === "Pino" ? " (ospite)" : "") + ": " + cb.length + " temi");
    }
    // online: un profilo qualsiasi con la regola «superpoteri» gioca lo Zombie; ospitata da IL PAPPONE si giocano I Superpoteri
    for (var h of [["Bea", "zombie", 4], ["IL PAPPONE", "superpoteri", 13]]) {
      var H = await W.apriTel(h[0], { x: 0, pa: true, soloVisibili: true, prima: function (w) { w.__imp = IMPS; w.__astaZombieSeme = 777; } }); senzaAnimazioni(H);
      var C = await W.apriStanza(H, "L'Asta"), G = await W.apriTel("Giulia", { hash: "gioco=asta&stanza=" + C, x: 185 });
      if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 2; }, 12000)) no("Giulia non entra da " + h[0]);
      if ((vm(C).temi || []).length !== h[2]) no("i temi nella stanza di " + h[0] + ": " + (vm(C).temi || []).length);
      W.clicca(H, /Comincia/); if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("non comincia da " + h[0]);
      if (vm(C).temaId !== h[1]) no(h[0] + " ospita «" + vm(C).temaId + "» invece di " + h[1]);
      if (h[1] === "superpoteri") { if (G.SGCuore.eProprietario()) no("Giulia risulta il proprietario"); if (!await W.aspetta(function () { return /Superpotere/i.test(T(G)); }, 8000)) no("Giulia non vede il round: «" + T(G).replace(/\s+/g, " ").slice(0, 160) + "»"); }
      x.push("ospita " + h[0] + ": " + vm(C).temaId);
    }
    return x.join(" · ");
  } });

  // (26 dic 2026: se2 è SPENTA finché il Punto Debole non viene riscritto col tono nuovo: aggiungere ["se2", "superpoteri-debole", "💔 Debolezza", "🎭"] alla lista)
  // se2: come se1, ma col quarto round alternativo «💔 Il Punto Debole» (window.__astaQuarto; per tutti è spento: QUARTO_A_CASO)
  [["se1", null, "🎭 Identità", "💔"]].forEach(function (V) { COPIONE.aggiungi(V[0], { nome: "🦸 Stesso telefono in 3: l'asta dei superpoteri, poi il racconto (▶, ◀, Torna al punto), poi la classifica coi «🏳️ Dentro»", fai: async function () {
    W.__seQuarto = V[1];
    var P = await apriLocale(IMP, ["Paky", "Giulia", "Luca"]), x = [];
    if (!await W.aspetta(function () { return /Superpotere/i.test(T(P)); }, 8000)) no("il primo round non è «Il Pilota»: «" + T(P).replace(/\s+/g, " ").slice(0, 140) + "»");
    if (!await astaLocale(P)) no("l'asta non arriva alla fine («" + T(P).slice(0, 120) + "»)");
    if (q(P, ".as-pas")) no("nei superpoteri c'è ancora la passerella dei voti");
    if (!await W.aspetta(function () { return faseZ(P); }, 3000)) no("il racconto non si vede");
    var e = racContiene(P); if (e) no("il racconto a 360x740: " + e);
    var zs = zainiScritti(P, 3); if (zs) no("gli zaini: " + zs);
    var f0 = faseZ(P), p0 = passoZ(P);
    if (!/Meno 24 ore.*attacco/i.test(f0 + " " + p0)) no("il primo passo non è la partenza: «" + f0 + "» «" + p0.slice(0, 80) + "»");
    var sz = scritteZombie(P); if (sz) no("nel racconto dei superpoteri c'è una scritta dello zombie: «" + sz + "»");
    if (!/in piedi/.test((q(P, ".zb-vivi") || {}).textContent || "")) no("in alto non c'è «🦸 N in gara»");
    if (P.SG_ASTA_TEMI.filter(function (y) { return y.id.indexOf("superpoteri") === 0; }).length !== (V[1] ? 2 : 1)) no("i temi dei superpoteri non sono quelli giusti");
    var q4 = [].concat.apply([], ["A", "B", "C"].map(function (k) { return P.SG_ASTA_TEMI.filter(function (y) { return y.id === (V[1] || "superpoteri"); })[0].round[3][k]; })).map(function (c) { return c.nome; });
    var t4 = qa(P, ".zb-z").map(function (z) { return (z.querySelectorAll(".zb-t .nm")[3] || {}).textContent; }); if (!t4.every(function (n) { return q4.indexOf(n) >= 0; })) no("il quarto round non è quello giusto: " + t4.join(", "));
    x.push("quarto round: " + t4.join(", "));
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
      var tx = passoZ(P); if (!visti[tx]) { visti[tx] = 1; if (/💀 \S+ cade/.test(tx)) dentro++; if (/ha deciso/i.test(tx)) decisoVisto = true; var sz2 = scritteZombie(P); if (sz2) no("nel racconto c'è una scritta dello zombie: «" + sz2 + "» («" + tx.slice(0, 80) + "»)"); }
      var av = qa(P, ".zb-nav")[1]; if (av) av.click(); await W.dorme(600);
    }
    if (q(P, ".zb")) no("il racconto non finisce");
    if (!decisoVisto) no("non si vede «il momento che ha deciso»");
    if (!await W.aspetta(function () { return /Fasce svelate/.test(T(P)); }, 4000)) no("dopo il racconto non ci sono le fasce svelate («" + T(P).slice(0, 120) + "»)");
    W.clicca(P, /Classifica finale/); await W.dorme(400);
    var righe = qa(P, ".classifica li").map(function (l) { return l.textContent.replace(/\s+/g, " "); });
    if (righe.length !== 3) no("la classifica ha " + righe.length + " righe");
    if (!/🦸 Salva la città/.test(righe.join("|"))) no("in classifica non c'è chi vince: " + righe.join(" | "));
    if (!/💀 Fuori · Meno \d+|🥈 A un passo/.test(righe.join("|"))) no("in classifica non c'è quando sono ritirati gli altri: " + righe.join(" | "));
    if (/Sopravvive|Mantello/.test(righe.join("|"))) no("in classifica ci sono le scritte dello zombie: " + righe.join(" | "));
    x.push(Object.keys(visti).length + " passi visti, " + dentro + " ritirati; classifica: " + righe.join(" | "));
    if (Object.keys(visti).some(function (v) { return v.indexOf(V[3] + " ") >= 0 && v.indexOf(V[3] === "💔" ? "Debolezza" : "Identità") >= 0; })) no("nel racconto c'è l'altro quarto round");
    return x.join(" · ");
  } }); });

})();
