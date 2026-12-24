// 🧟 L'ASTA DEI TEMI · IL RACCONTO (3 dic 2026, il proprietario: «votare chi ha fatto l'asta migliore non ha senso»).
// Al posto del voto finale un racconto, come quelli dell'Arena: notti e giorni corti, a ogni fase un'emergenza mette alla prova un posto
// del kit e ognuno se la cava, si salva per un pelo (perde l'oggetto, resta ferito, il compagno scappa) o è fuori. L'ultimo che resta vince.
// UN MOTORE SOLO PER TUTTI I TEMI COL RACCONTO (3 dic 2026 notte, il prossimo tema: «🏦 Il Colpo in Banca»): le regole di ogni tema (i 4
// posti, le emergenze, quali fasi, chi difende nell'incontro, cosa decide il duello finale, le scritte) sono il suo MONDO. Lo zombie è il
// mondo di partenza, scritto qui sotto (ZOMBIE): coi suoi numeri il racconto è IDENTICO a prima, stesso seme stesso racconto. Gli altri
// mondi li scrivono i loro dati (window.SG_ASTA_MONDI[id], es. data/asta-rapina-frasi.js) e il racconto si ricorda il suo (r.mondo).
// Solo regole e frasi, niente disegno: gira anche fuori dal browser (simulazioni: D:\SG-asta-prove\zombie\sim.js, D:\SG-asta-prove\rapina\sim.js).
// Chi tiene la partita calcola tutto il racconto col seme e lo manda a tutti: tutti vedono gli stessi momenti.
(function (radice) {
  "use strict";

  // ---------------- il caso col seme ----------------
  function caso(seme) {
    var s = seme >>> 0;
    return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function pesca(R, l) { return l[Math.floor(R() * l.length)]; }
  function mescola(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  // ---------------- i posti e le emergenze dello zombie ----------------
  var POSTI = ["arma", "rifugio", "trasporto", "compagno"];   // nell'ordine dei 4 round del tema
  var EMERGENZE = {
    orda: { posto: "arma", nome: "L'orda", e: "🧟" },
    fuga: { posto: "trasporto", nome: "La fuga", e: "🏃" },
    fame: { posto: "compagno", nome: "La fame", e: "🥫" },
    notte: { posto: "rifugio", nome: "Il buio", e: "🌙" },
    assedio: { posto: "rifugio", nome: "L'assedio", e: "🚪" },
    ferita: { posto: "compagno", nome: "La ferita", e: "🩸" },
    panico: { posto: "compagno", nome: "Il panico", e: "😱" }
  };
  var DI_GIORNO = ["orda", "fuga", "fame"], DI_NOTTE = ["notte", "assedio", "panico", "ferita"];
  var VAL = { A: 3, B: 2, C: 1 };

  // ---------------- i numeri dell'equilibrio (tarati con le partite simulate) ----------------
  var N = {
    ok: { A: 0.90, B: 0.62, C: 0.34, "": 0.30 },     // l'oggetto ti salva
    male: { A: 0.02, B: 0.10, C: 0.22, "": 0.34 },   // sei fuori (il resto: te la cavi, ma perdi qualcosa)
    ferito: 0.10,          // chi è ferito: tanto di meno «ok» e tanto di più «fuori»
    sale: 0.035,            // a ogni fase l'apocalisse peggiora: tanto di meno «ok» e di più «fuori»
    pesante: 0.08,         // le cose pesanti rallentano nelle fughe
    rumore: 2,             // le cose rumorose attirano: attenzione in più (si sceglie chi viene messo alla prova)
    attSceso: 0.5,         // a ogni fase l'attenzione cala di metà
    pesoBase: 0.5, pesoForza: 0.08, pesoAtt: 0.45,   // chi viene messo alla prova: chi ha poco passa inosservato
    quanti: 0.85,          // quanti vengono messi alla prova a ogni fase (sui vivi)
    grazia: 2,             // nelle prime fasi nessuno è fuori (al massimo si salva per un pelo)
    maledetta: 1,          // 🧨 chi ha la carta maledetta: un po' di attenzione in più, sempre
    // 🎒 (23 dic 2026) la storia tocca tutto lo zaino, e i quattro tipi contano uguale
    graziaPochi: 3,        // in 2 e in 3 nessuno è fuori prima della quarta prova: così i quattro oggetti si vedono tutti
    quantiDopo: 0.8,       // quanti vengono messi alla prova quando chi è in gioco ha già usato tutto
    libero: 0.25,          // in 4 e in 5: quante volte l'ordine delle prove è tutto a caso (se no si bada a farci stare tutti e quattro i tipi)
    folla: 8, saleFolla: 0.047,   // da 8 in su la storia peggiora un po' più in fretta: dura come prima
    chiude: 0.65,          // quando cade l'ultimo rivale e chi vince ha ancora un oggetto mai visto in quella prova: quante volte la sua scena passa prima (se no la storia finisce lì)
    // quanto l'oggetto di ogni tipo allontana dalla media (l'argento), in 2-3, in 4-6 e da 7 in su: tarato con le partite simulate, i quattro tipi valgono uguale
    peso: {
      pochi: { arma: 0.69, rifugio: 1.1, trasporto: 1.47, compagno: 0.9 },
      medi: { arma: 0.72, rifugio: 1.3, trasporto: 1.08, compagno: 0.99 },
      tanti: { arma: 0.88, rifugio: 1.01, trasporto: 1.25, compagno: 0.9 }
    },
    fasi: 10,              // al massimo 5 giorni e 5 notti; poi l'elicottero
    // 🛒🚁 GLI EVENTI RARI (3 dic 2026 sera, il proprietario: «mi piacciono a patto che non siano fissi… devono capitare una volta ogni tanto»)
    eventi: {
      incontro: 0.34,      // 🛒 l'incontro: in quante partite (si sceglie all'inizio; capita di giorno, dopo l'emergenza)
      incDa: 2, incGiorni: 1,   //    quando: il Giorno 2 (incGiorni 2 = il Giorno 2 o il 3; più in là molte partite sono già finite)
      allea: 0.2,          //    a volte i due si alleano per una notte
      ruba: 0.7,           //    se no chi ha meno prova a rubare: tanto riesce, meno quello che lo ferma
      difArma: 0.06,       //    l'arma di chi viene derubato lo difende (per fascia: A 0,18)
      difComp: { A: 0.12, B: 0.06, C: -0.12 },   // il compagno buono copre le spalle, quello scarso combina guai
      alleaOk: 0.15, alleaMale: 0.06,   //    la notte in coppia: più «ok», meno «fuori»
      elicottero: 0.4,     // 🚁 l'elicottero quando ne restano due: in quante partite (si sceglie all'inizio)
      elDa: 2, elSpan: 4,  //    da che fase può arrivare (a caso tra la 3ª e la 6ª)
      vantaggio: 1         //    chi arriva prima alla scaletta ha un punto in più
    }
  };

  // ---------------- IL MONDO dello zombie (il mondo di partenza) ----------------
  // posti: i 4 round; emergenze: { tipo: { posto, nome, e } }; giorno/notte: le emergenze che possono capitare (mai la stessa due volte di fila
  // nel giorno o nella notte); primo: (facoltativo) le emergenze della prima fase; diNotte: la prima fase è di notte (lo zombie parte di giorno);
  // pesante: l'emergenza dove le cose pesanti rallentano; cura: l'emergenza che, superata, guarisce la ferita; inc: chi difende nell'incontro
  // (arma: il posto che spaventa chi vuole rubare; comp: il posto che copre le spalle, o combina guai se è scarso); duello: l'evento finale a
  // due (corsa: il posto che decide chi arriva prima; scaletta: il posto che decide chi ce la fa); N: i numeri (se no quelli di sopra);
  // testi: le scritte della schermata (js/asta-zombie-vista.js) e della classifica (js/games/asta.js)
  var ZOMBIE = {
    id: "zombie", posti: POSTI, emergenze: EMERGENZE, giorno: DI_GIORNO, notte: DI_NOTTE, primo: null, diNotte: false,
    pesante: "fuga", cura: "ferita",
    inc: { arma: "arma", comp: "compagno" },
    duello: { tipo: "elicottero", nome: "L'elicottero", e: "🚁", corsa: "trasporto", scaletta: "arma" },
    N: N,
    testi: {
      posto: { arma: "🔪 Arma", rifugio: "🏠 Rifugio", trasporto: "🚗 Trasporto", compagno: "🤝 Compagno" },
      spiega: { orda: "Arriva un'orda: tocca alle armi.", fuga: "Bisogna scappare: tocca ai mezzi.", fame: "Le scorte sono finite: tocca ai compagni.",
        notte: "Cala il buio: tocca ai rifugi.", assedio: "L'orda bussa ai rifugi.", ferita: "Qualcuno si fa male: tocca ai compagni.",
        panico: "Il panico si diffonde: tocca ai compagni.", elicottero: "C'è posto per uno solo: decidono il mezzo e l'arma." },
      ok: "✅ {n} si salva", cura: "💚 {n} guarisce", male: "💀 {n} è fuori", ferito: "🩹 {n}: una ferita", scappa: "🏃 Il compagno scappa",
      perde: { arma: "❌ {n} perde l'arma", rifugio: "❌ {n} perde il rifugio", trasporto: "❌ {n} perde il mezzo", compagno: "❌ {n} perde l'arma" },
      fuori: "💀", feritoIcona: "🩹", vivi: ["🧍", "in piedi"], alba: "🌅 L'alba", vince: "🏆 {n} sopravvive!",
      att: "📢 Il rumore di prima: ", coppia: "🤝 Stanotte in coppia con ", incontro: "🛒 L'incontro", allea: "🤝 Stanotte fanno squadra",
      sale: "🚁 {n} sale a bordo", senza: { trasporto: "A piedi", arma: "A mani nude" },
      classifica: { vince: "🌅 Sopravvive", terra: "🚁 Resta a terra", fuori: "💀 Fuori · " },
      chi: "🧟 Chi sopravvive?", aCheSiamo: "🧟 il racconto: chi sopravvive?",
      maledetta: "attira gli zombie"
    }
  };
  // il mondo di un tema (o del racconto: r.mondo); senza un mondo scritto, lo zombie
  function mondo(id) { var M = id && radice.SG_ASTA_MONDI && radice.SG_ASTA_MONDI[id]; return M || ZOMBIE; }

  // ---------------- il kit di un giocatore dalle sue carte ----------------
  // giocatori: [{ id, nome, kit: [carte] }]; tema: il tema dell'Asta (le carte di ogni round = un posto); F: le frasi (SG_ASTA_ZOMBIE)
  function postoDi(tema, nome, P) {
    P = P || POSTI;
    for (var r = 0; r < tema.round.length && r < P.length; r++) {
      var R0 = tema.round[r];
      for (var k in VAL) if ((R0[k] || []).some(function (c) { return c.nome === nome; })) return { posto: P[r], tier: k };
    }
    return null;
  }
  function kitDi(g, tema, F, M) {
    var P = (M || ZOMBIE).posti, k = {}, mal = [];
    P.forEach(function (p) { k[p] = []; });
    (g.kit || []).forEach(function (c) {
      [c].concat(c.bonus ? [c.bonus] : []).forEach(function (x) {
        if (x.maledetta) { mal.push(x.nome); return; }
        var p = postoDi(tema, x.nome, P); if (!p) return;
        var info = (F.ogg || {})[x.nome] || {};
        k[p.posto].push({ nome: x.nome, emoji: x.emoji, tier: p.tier, tag: info.tag || "", uff: !!x.uff });
      });
    });
    P.forEach(function (p) { k[p].sort(function (a, b) { return VAL[b.tier] - VAL[a.tier]; }); });   // prima la cosa migliore; le altre di riserva
    return { kit: k, mal: mal };
  }
  function forza(s, P) { var v = 0; (P || POSTI).forEach(function (p) { if (s.kit[p][0]) v += VAL[s.kit[p][0].tier]; }); return v; }

  // ---------------- le frasi ----------------
  // ogni frase è «fatto ¦ battuta» (come nell'Arena): la battuta esce ogni tanto e mai due volte di fila
  function dividi(t) { var i = t.indexOf("¦"); return i < 0 ? [t.trim(), ""] : [t.slice(0, i).trim(), t.slice(i + 1).trim()]; }
  function scrivi(t, s, b) { t = t.replace(/\{A\}/g, s.nome); return b ? t.replace(/\{B\}/g, b.nome) : t; }
  function frase(R, ctx, lista, s, b) {   // (b: il secondo nome, {B}, negli eventi con due persone)
    if (!lista || !lista.length) return null;
    var nuove = lista.filter(function (t) { return !ctx.usate[t]; }), t = pesca(R, nuove.length ? nuove : lista);
    ctx.usate[t] = 1;
    var pz = dividi(t), battuta = "";
    if (pz[1] && !ctx.b && R() < 0.34) battuta = scrivi(pz[1], s, b);
    ctx.b = battuta ? 1 : 0;
    return { fatto: scrivi(pz[0], s, b), battuta: battuta };
  }
  function mini(o) { if (!o) return null; var x = { nome: o.nome, emoji: o.emoji, tier: o.tier }; if (o.da != null) x.da = o.da; return x; }   // (da: rubato a)
  function pesata(R, l, peso) {
    var tot = 0, w = l.map(function (x) { var p = Math.max(0.0001, peso(x)); tot += p; return p; }), r = R() * tot, j = 0;
    for (; j < l.length - 1; j++) { r -= w[j]; if (r < 0) break; }
    return l[j];
  }
  // le frasi per un oggetto (o «senza», quando il posto è vuoto) in un'emergenza: { ok: [], male: [], perde: [], ferito: [], scappa: [] }
  function frasiDi(F, ogg, emg) {
    var base = ogg ? ((F.ogg[ogg.nome] || {})[emg] || {}) : ((F.senza || {})[emg] || {});
    return base;
  }

  // (23 dic 2026, il giro sulle storie) quando l'oggetto ha già detto tutte le sue frasi in questo racconto arrivano quelle di riserva (F.ancora):
  // niente si ripete uguale. E nella notte in coppia niente «senza nessuno accanto» (accanto c'è l'alleato)
  function listaDi(F, ctx, l, tipo, chiave, ogg, coppia) {
    if (coppia && !ogg && l) { var c = l.filter(function (t) { return !/nessuno (a |accanto|con )|senza (nessuno|aiuto|compagnia)/i.test(t); }); if (c.length) l = c; }
    var A = ((F.ancora || {})[tipo] || {})[chiave];
    return ogg && A && l && l.length && l.every(function (t) { return ctx.usate[t]; }) ? A : l;
  }

  // ---------------- la partita ----------------
  // opz: { seme, tema, frasi, mondo (facoltativo: il mondo del tema; senza, lo zombie) } → { momenti, classifica, deciso, zaini, … }
  function gioca(giocatori, opz) {
    var M = opz.mondo || ZOMBIE, NN = M.N || N, PP = M.posti, EMG = M.emergenze;
    var F = opz.frasi, R = caso(opz.seme || 1), ctx = { usate: {}, b: 0 }, momenti = [], usciti = [];
    var S = giocatori.map(function (g, i) {
      var kk = kitDi(g, opz.tema, F, M);
      return { i: i, id: g.id, nome: g.nome, kit: kk.kit, mal: kk.mal, vivo: true, ferito: 0, att: kk.mal.length ? NN.maledetta : 0, saltato: 0, persi: [], causa: null };
    });
    function vivi() { return S.filter(function (s) { return s.vivo; }); }
    function forzaS(s) { return forza(s, PP); }
    var inizio = S.map(function (s) { return PP.map(function (p) { return mini(s.kit[p][0]); }); });   // (gli zaini di partenza: il disegno rifà i cambi da qui)
    // 🎒 (3 dic 2026 notte, il proprietario: «avevo la roulotte che poi è diventata un carro della spesa. Non ho capito») col lotto doppio un posto
    // può avere due oggetti: il secondo è DI RISERVA. Lo zaino li fa vedere tutti e due, e quando il primo si perde il momento dice chi prende il suo
    // posto (m.resta). Nei cambi «ris» = la riserva di quel posto dopo il cambio
    function riserva(s, p) { return s.kit[p].slice(1).map(mini); }
    var riserve = S.map(function (s) { return PP.map(function (p) { return riserva(s, p); }); });
    // 🎒 (23 dic 2026, il proprietario: «cerchiamo sempre di farli usare tutti e quattro») l'oggetto che non è ancora entrato nella storia
    S.forEach(function (s) { s.visti = {}; });
    var grazia = S.length <= 3 ? Math.max(NN.grazia, NN.graziaPochi || 0) : NN.grazia;
    var sale = S.length >= (NN.folla || 99) ? NN.saleFolla : NN.sale;   // a ogni prova diventa più dura
    // 👣📌 (23 dic 2026, idea del proprietario) le tracce: un oggetto non d'oro ne può lasciare una, che torna a galla in una prova di un altro tipo.
    // Frasi, numeri e interruttore stanno in data/asta-tracce.js: se quel file non è caricato il racconto è quello di sempre
    // 🏎️ (24 dic 2026, la Scuderia) un mondo può dare un nome suo alle fasi (M.testi.fasi: «Giro 1», «Giro 7»…) al posto di Notte e Giorno
    var FASI = M.testi && M.testi.fasi;
    var TR = (radice.SG_ASTA_TRACCE || {})[M === ZOMBIE ? "zombie" : M.id] || null, lasciate = 0;
    function manca(s, p) { return !s.visti[p] && !!s.kit[p][0]; }
    function tuttoVisto() { return vivi().every(function (s) { return PP.every(function (p) { return !manca(s, p); }); }); }
    // la prova: un tipo che qualcuno in gioco non ha ancora usato, a caso tra quelli che lasciano il posto agli altri nelle prove dopo (alcune
    // capitano solo di giorno o solo di notte). In tanti la storia è lunga e basta un tipo qualunque; in 4 e 5 ogni tanto pure
    var usi = {}, libero = S.length >= 6 || (S.length >= 4 && R() < (NN.libero || 0));
    function postiDi(notte) { var o = []; (notte ? M.notte : M.giorno).forEach(function (t) { var p = EMG[t].posto; if (o.indexOf(p) < 0) o.push(p); }); return o; }
    function ciStanno(l, notte) { return !l.length || postiDi(notte).some(function (p) { return l.indexOf(p) >= 0 && ciStanno(l.filter(function (x) { return x !== p; }), !notte); }); }
    function daVedere(lista, notte) {
      var l = PP.filter(function (p) { return vivi().some(function (s) { return manca(s, p); }); }), qui = postiDi(notte).filter(function (p) { return l.indexOf(p) >= 0; });
      var bene = libero ? qui : qui.filter(function (p) { return ciStanno(l.filter(function (x) { return x !== p; }), !notte); });
      if (bene.length) qui = bene;
      if (!l.length || !qui.length) {   // (tutto già visto: tocca al tipo chiamato meno volte quando si rischiava davvero, così contano uguale)
        qui = postiDi(notte); var min = Math.min.apply(null, qui.map(function (p) { return usi[p] || 0; }));
        qui = qui.filter(function (p) { return (usi[p] || 0) === min; });
      }
      var p = pesca(R, qui); return lista.filter(function (t) { return EMG[t].posto === p; });
    }
    // quanto conta l'oggetto: la distanza dall'argento per il peso del suo tipo (23 dic 2026, il proprietario: «ogni oggetto deve pesare in egual modo»)
    var pesi = (TR ? TR.peso : NN.peso || {})[S.length <= 3 ? "pochi" : S.length <= 6 ? "medi" : "tanti"] || {};
    function pesato(tab, tier, p) { return tab.B + (tab[tier] - tab.B) * (pesi[p] || 1); }
    var EV = NN.eventi || {}, FE = F.eventi || {};
    // 🛒🚁 gli eventi rari si decidono all'inizio, col seme: in quali partite e quando (mai dall'andamento del racconto)
    var incSi = R() < (EV.incontro || 0), incF = (EV.incDa || 2) + 2 * Math.floor(R() * (EV.incGiorni || 1));   // l'incontro: il Giorno 2
    var elSi = R() < (EV.elicottero || 0), elF = (EV.elDa || 2) + Math.floor(R() * (EV.elSpan || 4)), duello = null;
    var ultimi = [null, null];
    for (var f = 0; f < NN.fasi && vivi().length > 1; f++) {
      var notte = M.diNotte ? f % 2 === 0 : f % 2 === 1, g = Math.floor(f / 2) + 1, ultima = f === NN.fasi - 1;
      // 🚁 l'elicottero: quando ne restano due, c'è posto per uno solo (il duello chiude il racconto)
      if (elSi && f >= elF && vivi().length === 2 && FE.duello && tuttoVisto()) { duello = duelloZ(f, notte, g); break; }
      var lista = f === 0 && M.primo ? M.primo : notte ? M.notte : M.giorno;
      var giro = !tuttoVisto(), nuovi = daVedere(lista, notte); if (nuovi.length) lista = nuovi;
      var tipi = lista.filter(function (t) { return ultimi.indexOf(t) < 0; });   // (mai la stessa emergenza del giorno o della notte di prima)
      if (!tipi.length) tipi = lista;
      var tipo = pesca(R, tipi); ultimi[notte ? 1 : 0] = tipo;
      var E = EMG[tipo]; if (f >= grazia) usi[E.posto] = (usi[E.posto] || 0) + 1;   // (le prime prove non buttano fuori nessuno: non contano)
      momenti.push({ k: "fase", notte: notte, g: g, ultima: ultima, tipo: tipo, nome: E.nome, e: E.e });
      if (FASI) momenti[momenti.length - 1].titolo = FASI[f];
      // chi viene messo alla prova: chi non c'era nella fase di prima sempre; gli altri pesati (chi ha poco passa inosservato,
      // chi ha fatto rumore attira l'orda)
      var V = vivi(), n = Math.max(1, Math.min(V.length, Math.round(V.length * (giro ? NN.quanti : NN.quantiDopo || NN.quanti)))), scelti = [];
      V.forEach(function (s) { if (s.saltato >= 1 || manca(s, E.posto)) scelti.push(s); });
      var resto = V.filter(function (s) { return scelti.indexOf(s) < 0; });
      while (scelti.length < n && resto.length) {
        var tot = 0, w = resto.map(function (s) { var x = NN.pesoBase + NN.pesoForza * forzaS(s) + NN.pesoAtt * s.att; tot += x; return x; }), r = R() * tot, j = 0;
        for (; j < resto.length - 1; j++) { r -= w[j]; if (r < 0) break; }
        scelti.push(resto.splice(j, 1)[0]);
      }
      V.forEach(function (s) { s.saltato = scelti.indexOf(s) < 0 ? s.saltato + 1 : 0; });
      scelti = mescola(R, scelti);
      var tracceQui = 0;
      var chiude = -1;   // il momento in cui è caduto l'ultimo rivale
      scelti.forEach(function (s) {
        if (!s.vivo) return;
        // (23 dic 2026) la partita è decisa: chi ha vinto non fa altre scene. Solo se il suo oggetto non si è mai visto, ogni tanto la sua scena
        // passa davanti alla caduta (non sempre: se no la prima scena sarebbe sempre salva)
        if (chiude < 0 && vivi().length === 1) chiude = manca(s, E.posto) && R() < (NN.chiude || 0) ? momenti.length - 1 : -2;
        if (chiude === -2) return;
        var ogg = s.kit[E.posto][0] || null, tier = ogg ? ogg.tier : "";
        var pOk = Math.max(0.14, Math.min(0.95, pesato(NN.ok, tier, E.posto))) - sale * f - (s.ferito ? NN.ferito : 0);
        var pMale = pesato(NN.male, tier, E.posto) + sale * f + (s.ferito ? NN.ferito : 0) + (tipo === M.pesante && ogg && /p/.test(ogg.tag) ? NN.pesante : 0);
        s.visti[E.posto] = 1;
        // 📌 una traccia lasciata prima torna a galla: la prova è più dura, ma non è detta (e nelle prove dove nessuno è fuori non torna)
        var torna = TR && s.traccia && s.traccia.posto !== E.posto && f >= grazia ? s.traccia : null;
        if (torna) { s.traccia = null; pOk = Math.max(0.1, pOk - TR.ok); pMale += TR.male; }
        // «fuori» non lascia mai nessuno: se sarebbe l'ultimo a uscire, si salva per un pelo
        var alleato = s.alleaF === f ? s.alleaCon : null;   // 🛒 la notte in coppia dopo l'incontro: ci si copre le spalle
        if (alleato != null) { pOk += EV.alleaOk || 0; pMale = Math.max(0, pMale - (EV.alleaMale || 0)); }
        var x = R(), es = x < pOk ? "ok" : x < pOk + pMale ? "male" : "cava";
        if (es === "male" && (vivi().length <= 1 || f < grazia)) es = "cava";   // (nella prima fase nessuno esce: prima si prendono i colpi)
        var fr = frasiDi(F, ogg, tipo), eff = null;
        if (es === "cava") {
          // come te la cavi: perdi l'oggetto, resti ferito, il compagno scappa (secondo le frasi che ci sono); chi è già ferito non
          // si ferisce due volte: se non può perdere niente, è fuori
          var modi = [];
          if (ogg && fr.perde && fr.perde.length) modi.push("perde");
          if (ogg && fr.scappa && fr.scappa.length) modi.push("scappa");
          if (!s.ferito && fr.ferito && fr.ferito.length) modi.push("ferito");
          if (!modi.length) es = vivi().length > 1 && f >= grazia ? "male" : "ok";   // (nelle fasi di grazia si salva comunque)
          else eff = pesca(R, modi);
        }
        var chiave = es === "cava" ? eff : es, testo = frase(R, ctx, listaDi(F, ctx, fr[chiave], tipo, chiave, ogg, alleato != null), s);
        if (!testo) testo = { fatto: s.nome + (es === "male" ? " è fuori." : " se la cava."), battuta: "" };   // (non deve succedere: le prove lo controllano)
        var m = { k: "m", chi: s.i, tipo: tipo, posto: E.posto, ogg: mini(ogg),
          es: es, eff: eff, fatto: testo.fatto, battuta: testo.battuta, att: s.att >= 1 && s.causa ? s.causa : null };
        if (alleato != null) m.allea = alleato;
        if (torna) m.torna = { nome: torna.nome, e: torna.e, testo: torna.testo };
        // 👣 l'oggetto lascia una traccia, anche quando salva (una per volta a testa)
        if (TR && ogg && es !== "male" && !s.traccia && lasciate < TR.max && tracceQui < TR.perProva && f < NN.fasi - 1 && vivi().length > 1 &&
          TR.frasi[ogg.nome] && R() < (TR.lascia[ogg.tier] || 0)) {
          var fT = TR.frasi[ogg.nome]; lasciate++; tracceQui++;
          s.traccia = { posto: E.posto, nome: ogg.nome, e: ogg.emoji, testo: pesca(R, fT.slice(1)).replace(/\{A\}/g, s.nome) };
          m.traccia = fT[0].replace(/\{A\}/g, s.nome);
        }
        // le conseguenze: l'oggetto perso (o il compagno scappato) non torna; la ferita si ricorda (e si cura col compagno giusto)
        if (es === "male") { s.vivo = false; usciti.push(s.i); m.fuori = 1; s.quando = FASI ? FASI[f] : (notte ? "Notte " : "Giorno ") + g; }
        else if (eff === "perde" || eff === "scappa") { var via = s.kit[E.posto].shift(); via._p = E.posto; s.persi.push(via); if (s.causa === via.nome) s.causa = null;   // (perso quello che faceva rumore: non è più lui ad attirarli)
          m.cambi = [{ chi: s.i, posto: E.posto, ora: mini(s.kit[E.posto][0]), via: mini(via), ris: riserva(s, E.posto) }];
          if (s.kit[E.posto][0]) m.resta = mini(s.kit[E.posto][0]); }   // (al suo posto arriva la riserva: il racconto lo dice)
        else if (eff === "ferito") s.ferito = 1;
        if (es === "ok" && tipo === M.cura && s.ferito) { s.ferito = 0; m.cura = 1; }
        s.att *= NN.attSceso;
        if (s.mal.length) s.att = Math.max(s.att, NN.maledetta);   // 🧨 la carta maledetta attira gli zombie per tutto il racconto
        if (ogg && /r/.test(ogg.tag)) { s.att += NN.rumore; s.causa = eff === "perde" || eff === "scappa" ? null : ogg.nome; }
        if (chiude >= 0) momenti.splice(chiude, 0, m); else momenti.push(m);
      });
      S.forEach(function (s) { if (s.alleaF === f) { s.alleaF = null; s.alleaCon = null; } });
      // 🛒 l'incontro: di giorno, dopo l'emergenza, se sono ancora almeno in due
      if (incSi && f === incF && !notte && vivi().length >= 2 && FE.incontro) incontroZ(f);
    }
    // 🛒 L'INCONTRO (3 dic 2026 sera): due sopravvissuti nello stesso posto. Chi ha le cose migliori fa gola, e chi ha meno prova a
    // prendergliele: l'arma lo difende, il compagno buono copre le spalle, quello scarso combina guai. A volte i due si alleano per la
    // notte. L'oggetto rubato passa DAVVERO nello zaino dell'altro (e il racconto se lo ricorda: le emergenze dopo lo usano).
    // (nel mondo della rapina: 🍻 il bar dei ladri; difendono il nascondiglio e la Mente, M.inc)
    function incontroZ(f) {
      var V = vivi(), T = pesata(R, V, function (s) { return 0.3 + forzaS(s) * forzaS(s); }), fT = forzaS(T);
      var L = pesata(R, V.filter(function (s) { return s !== T; }), function (s) { return 1 + Math.max(0, fT - forzaS(s)); });
      var best = [], diff = 0;   // cosa fa gola: il posto dove chi viene derubato ha di più
      PP.forEach(function (p) {
        var o = T.kit[p][0]; if (!o) return;
        var l = L.kit[p][0], d = VAL[o.tier] - (l ? VAL[l.tier] : 0);
        if (d > diff) { diff = d; best = [p]; } else if (d === diff && d > 0) best.push(p);
      });
      var posto = best.length ? pesca(R, best) : null, ogg = posto ? T.kit[posto][0] : null;
      var I = FE.incontro, it = frase(R, ctx, I.intro, T, L) || { fatto: T.nome + " e " + L.nome + " si incontrano.", battuta: "" };
      momenti.push({ k: "inc", a: T.i, b: L.i, posto: posto, ogg: mini(ogg), fatto: it.fatto, battuta: it.battuta });
      var es, come = null, cambi = null;
      if (!posto || R() < (EV.allea || 0)) es = "allea";
      else {
        var arm = T.kit[M.inc.arma][0], comp = T.kit[M.inc.comp][0], dc = (EV.difComp || {})[comp ? comp.tier : ""] || 0;
        var pR = Math.max(0.12, Math.min(0.85, (EV.ruba || 0.6) - (arm ? VAL[arm.tier] : 0) * (EV.difArma || 0) - dc));
        if (R() < pR) {
          es = "ruba"; come = comp && comp.tier === "C" && R() < 0.6 ? "guai" : "ruba";
          var o = T.kit[posto].shift(); o.da = T.i; L.kit[posto].unshift(o);
          if (T.causa === o.nome) T.causa = null;
          cambi = [{ chi: T.i, posto: posto, ora: mini(T.kit[posto][0]), via: mini(o), ris: riserva(T, posto) }, { chi: L.i, posto: posto, ora: mini(o), via: null, ris: riserva(L, posto) }];   // (quello che chi ruba aveva prima diventa la sua riserva)
        } else {
          es = "difende";
          var aOk = arm && arm.tier !== "C", cOk = comp && comp.tier !== "C";
          come = aOk && (!cOk || R() < 0.5) ? M.inc.arma : cOk ? M.inc.comp : "fortuna";
        }
      }
      if (es === "allea") { T.alleaF = L.alleaF = f + 1; T.alleaCon = L.i; L.alleaCon = T.i; }
      var lista = es === "allea" ? I.allea : es === "difende" ? (I.difende || {})[come] : (I[come] || {})[posto];
      var tx = frase(R, ctx, lista, T, L) || { fatto: T.nome + " e " + L.nome + " si separano senza una parola.", battuta: "" };
      var mE = { k: "incE", a: T.i, b: L.i, posto: posto, ogg: mini(ogg), es: es, come: come, fatto: tx.fatto, battuta: tx.battuta };
      if (cambi) { mE.cambi = cambi; if (T.kit[posto][0]) mE.resta = mini(T.kit[posto][0]); }   // (a chi è derubato resta la riserva, se ce l'ha)
      if (cambi && L.kit[posto][1]) mE.tiene = mini(L.kit[posto][1]);   // (chi ruba usa la cosa rubata, che è migliore, e tiene la sua di riserva: il racconto lo dice)
      momenti.push(mE);
    }
    // 🚁 IL DUELLO DELL'ELICOTTERO (3 dic 2026 sera): ne restano due e c'è posto per uno solo. La corsa la decide il trasporto, la
    // scaletta l'arma (chi arriva prima ha un punto in più). Niente botte tra amici: l'arma serve a tenere lontana l'orda dalla scaletta.
    // (nel mondo della rapina: ✈️ l'ultimo volo; la corsa all'aeroporto la decide la Fuga, il controllo al gate il Travestimento: M.duello)
    function duelloZ(f, notte, g) {
      var V = mescola(R, vivi()), D = FE.duello, MD = M.duello;
      momenti.push({ k: "fase", notte: notte, g: g, ultima: true, tipo: MD.tipo, nome: MD.nome, e: MD.e });
      if (FASI) momenti[momenti.length - 1].titolo = M.testi.fasiDuello;
      var it = frase(R, ctx, D.intro, V[0], V[1]) || { fatto: V[0].nome + " e " + V[1].nome + " vedono l'elicottero.", battuta: "" };
      momenti.push({ k: "elic", a: V[0].i, b: V[1].i, fatto: it.fatto, battuta: it.battuta });
      function peso(x, p, piu) { var o = x.kit[p][0], v = 1 + (o ? VAL[o.tier] : 0) + (piu || 0) - 0.5 * x.ferito; return v * v; }
      var wa = peso(V[0], MD.corsa), wb = peso(V[1], MD.corsa);
      var primo = R() < wa / (wa + wb) ? V[0] : V[1], secondo = primo === V[0] ? V[1] : V[0], tP = primo.kit[MD.corsa][0];
      var c1 = frase(R, ctx, tP ? D.corsa.con : D.corsa.senza, primo, secondo) || { fatto: primo.nome + " arriva prima.", battuta: "" };
      momenti.push({ k: "duel", fase: "corsa", chi: primo.i, altro: secondo.i, posto: MD.corsa, ogg: mini(tP), fatto: c1.fatto, battuta: c1.battuta });
      var sp = peso(primo, MD.scaletta, EV.vantaggio || 1), ss = peso(secondo, MD.scaletta);
      var vince = R() < sp / (sp + ss) ? primo : secondo, perde = vince === primo ? secondo : primo, aV = vince.kit[MD.scaletta][0];
      var sc = vince === primo ? D.scaletta.prima : D.scaletta.dopo, c2 = frase(R, ctx, aV ? sc.con : sc.senza, vince, perde) || { fatto: vince.nome + " sale.", battuta: "" };
      momenti.push({ k: "duel", fase: "scaletta", chi: vince.i, altro: perde.i, posto: MD.scaletta, ogg: mini(aV), dopo: vince !== primo, fatto: c2.fatto, battuta: c2.battuta });
      return { vince: vince, perde: perde, scal: momenti.length - 1 };
    }
    // all'alba: chi è ancora in piedi. Se sono più d'uno, l'elicottero ha un posto solo
    var V2 = vivi(), vince, elic = null;
    if (duello) {
      vince = duello.vince; elic = [duello.perde.i];
      duello.perde.vivo = false; usciti.push(duello.perde.i); duello.perde.quando = "alba";
    } else if (V2.length > 1) {
      var tot2 = 0, w2 = V2.map(function (s) { var x = 1 + forzaS(s) * 0.15 - s.ferito * 0.5; tot2 += x; return x; }), r2 = R() * tot2, j2 = 0;
      for (; j2 < V2.length - 1; j2++) { r2 -= w2[j2]; if (r2 < 0) break; }
      vince = V2[j2];
      elic = V2.filter(function (s) { return s !== vince; }).map(function (s) { return s.i; });
      V2.forEach(function (s) { if (s !== vince) { s.vivo = false; usciti.push(s.i); s.quando = "alba"; } });
    } else vince = V2[0];
    // 🏝️ (24 dic 2026, i Naufraghi) in un mondo con M.finale il lieto fine lo racconta l'oggetto di quel posto (il piano per andarsene), se chi vince ce l'ha ancora
    var oF = M.finale && !duello && !elic ? vince.kit[M.finale][0] : null, suo = oF && (F.ogg[oF.nome] || {}).finale;
    var fin = frase(R, ctx, duello ? FE.duello.fine : elic ? (F.finale || {}).elicottero : suo && suo.length ? suo : (F.finale || {}).alba, vince) || { fatto: vince.nome + " vince.", battuta: "" };
    var nomiB = elic ? elic.map(function (i) { return S[i].nome; }).join(" e ") : "";
    momenti.push({ k: "fine", chi: vince.i, elic: elic, duello: duello ? 1 : 0, fatto: fin.fatto.replace(/\{B\}/g, nomiB), battuta: (fin.battuta || "").replace(/\{B\}/g, nomiB) });
    // il momento che ha deciso: quello in cui è uscito l'ultimo rivale (o l'elicottero)
    var deciso = -1;
    if (duello) deciso = duello.scal;   // (col duello: la scaletta)
    else if (!elic) for (var q = momenti.length - 1; q >= 0; q--) if (momenti[q].fuori) { deciso = q; break; }
    if (deciso < 0) deciso = momenti.length - 1;
    // la classifica: chi è uscito dopo sta più in alto
    var ordine = [vince.i].concat(usciti.slice().reverse().filter(function (i) { return i !== vince.i; }));
    var classifica = ordine.map(function (i, p) { return { id: S[i].id, nome: S[i].nome, pos: p + 1, quando: S[i] === vince ? null : S[i].quando || null }; });
    if (elic) classifica.forEach(function (c, p) { if (p > 0 && p <= elic.length) c.pos = 2; });   // (i rimasti a terra pari merito)
    var zaini = S.map(function (s) {
      return { chi: s.i, nome: s.nome, vivo: s === vince, ferito: s.ferito, posti: PP.map(function (p) {
        var x = s.kit[p][0], persi = s.persi.filter(function (o) { return o._p === p; });
        return { posto: p, ogg: x ? { nome: x.nome, emoji: x.emoji, tier: x.tier } : null, perso: persi.length ? { nome: persi[0].nome, emoji: persi[0].emoji, tier: persi[0].tier } : null };
      }) };
    });
    var out = { momenti: momenti, classifica: classifica, deciso: deciso, zaini: zaini, inizio: inizio, riserve: riserve, nomi: S.map(function (s) { return s.nome; }), ids: S.map(function (s) { return s.id; }) };
    if (M !== ZOMBIE) out.mondo = M.id;   // (il disegno prende le scritte del suo mondo; lo zombie non lo scrive: i racconti di prima restano uguali)
    return out;
  }

  var API = { gioca: gioca, kitDi: kitDi, POSTI: POSTI, EMERGENZE: EMERGENZE, N: N, caso: caso, mondo: mondo, ZOMBIE: ZOMBIE };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else radice.SGAstaZombie = API;
})(typeof window !== "undefined" ? window : this);
