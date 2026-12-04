// 🏟️ L'Arena · il racconto (2 dic 2026).
// Sceglie la frase giusta per ogni evento del motore (arena-motore.js) e la scrive coi nomi, le armi e i posti.
// Le frasi stanno in data/arena-frasi.js: { "tipo1,tipo2|cond=val,val|cond=val": ["frase", …] }.
// Regole: una frase esce solo se TUTTE le sue condizioni valgono per quell'evento; tra quelle che vanno bene
// vince la più precisa (più condizioni, senza contare il tono); mai una frase già uscita finché ce n'è una nuova.
// Gira anche fuori dal browser (prove e controlli: D:\SG-arena-prove\frasi).
(function (radice) {
  "use strict";

  // ---------------- le parole ----------------
  var POSTO = { // il, in (stare e arrivare), da
    forz: ["il Forziere", "al Forziere", "dal Forziere"],
    vetta: ["la Vetta", "sulla Vetta", "dalla Vetta"],
    vulc: ["il Vulcano", "sul Vulcano", "dal Vulcano"],
    bosco: ["il Bosco", "nel Bosco", "dal Bosco"],
    lago: ["il Lago", "al Lago", "dal Lago"],
    palude: ["la Palude", "nella Palude", "dalla Palude"],
    rovine: ["le Rovine", "tra le Rovine", "dalle Rovine"],
    grotte: ["le Grotte", "nelle Grotte", "dalle Grotte"],
    relitto: ["il Relitto", "al Relitto", "dal Relitto"]
  };
  var COSA = { // un, il, col
    mani: ["le mani", "le mani", "a mani nude"],
    niente: ["niente", "niente", "a mani vuote"],
    coltello: ["un coltello", "il coltello", "col coltello"],
    lancia: ["una lancia", "la lancia", "con la lancia"],
    ascia: ["un'ascia", "l'ascia", "con l'ascia"],
    arco: ["un arco", "l'arco", "con l'arco"],
    pistola: ["una pistola", "la pistola", "con la pistola"],
    kit: ["un kit medico", "il kit medico", "col kit medico"],
    cibo: ["del cibo", "il cibo", "col cibo"],
    borraccia: ["una borraccia", "la borraccia", "con la borraccia"],
    corda: ["una corda", "la corda", "con la corda"],
    tagliola: ["una tagliola", "la tagliola", "con la tagliola"]
  };
  var NUMERO = ["zero", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici"];
  var ORDINALE = ["", "primo", "secondo", "terzo", "quarto", "quinto", "sesto", "settimo", "ottavo", "nono", "decimo", "undicesimo", "dodicesimo"];
  var LOTTA = { via_scontro: 1, attacca: 1, vendetta: 1, tradisce: 1, duello: 1 };

  // ---------------- cosa può dire una frase, tipo per tipo ----------------
  // c = le condizioni che può avere (oltre a t, p, tono), s = i segnaposto che può usare
  var TIPI = {
    via_scappa: { c: "o", s: "A o p" },
    via_prende: { c: "o", s: "A o p" },
    via_insieme: { c: "", s: "A B p" },
    via_scontro: { c: "e o o2 cp", s: "A V o o2" },
    attacca: { c: "e o o2 cp lont sorp p2", s: "A V o o2 p p2" },
    vendetta: { c: "e o o2 perche sorp", s: "A V C o o2 ro p" },
    tradisce: { c: "e o o2 cp dur", s: "A V o o2 p durata" },
    abbandona: { c: "o cp dur", s: "A V o p durata" },
    alleanza: { c: "n cp", s: "A B AB gruppo n p" },
    ruba: { c: "o", s: "A V o p" },
    trappola_mette: { c: "", s: "A p" },
    trappola: { c: "e", s: "A V p" },
    trova: { c: "o", s: "A o p" },
    beve: { c: "", s: "A p" },
    mangia: { c: "", s: "A p" },
    pesca: { c: "", s: "A p" },
    caccia: { c: "", s: "A p" },
    borraccia: { c: "", s: "A p" },
    cura: { c: "", s: "A p" },
    riparo: { c: "", s: "A p" },
    nascondi: { c: "", s: "A p" },
    muove: { c: "n p2", s: "A gruppo n p p2" },
    natura: { c: "causa e", s: "A p" },
    speciale: { c: "tipo n", s: "gruppo n p" },
    stretta: { c: "tipo", s: "A p" },
    fuga: { c: "tipo p2", s: "A p p2" },
    bestie: { c: "e", s: "A p" },
    ponte: { c: "n", s: "A gruppo caduti n p p2" },
    regalo: { c: "o", s: "A o D" },
    colore: { c: "ferito sete solo", s: "A p" },
    duello: { c: "o o2", s: "A V o o2" },
    vince: { c: "u", s: "A u" }
  };
  var VALORI = {
    t: "via giorno notte", tono: "crudo leggero",
    p: "forz vetta vulc bosco lago palude rovine grotte relitto", p2: "forz vetta vulc bosco lago palude rovine grotte relitto",
    e: "uccide ferisce scappa respinge ribalta manca",
    o: "mani niente coltello lancia ascia arco pistola kit cibo borraccia corda tagliola",
    o2: "mani coltello lancia ascia arco pistola",
    cp: "0 1", lont: "1", sorp: "1",
    perche: "compagno attacco ferito ruba abbandona ponte trappola",
    dur: "breve lunga", causa: "sete fame freddo gas malattia",
    tipo: "banchetto mare eruzione frana nebbia ultima bestie",
    ferito: "0 1", sete: "0 1", solo: "0 1", n: "", u: ""
  };
  var NOMI = "A B V C D AB gruppo caduti o o2 ro"; // si possono accordare: {A:o/a}, {o:lo/la}; {AB:i/e} = A e B insieme
  var GEN_OGG = { coltello: "m", lancia: "f", ascia: "f", arco: "m", pistola: "f", kit: "m", cibo: "m", borraccia: "f", corda: "f", tagliola: "f", mani: "f", niente: "m" };

  // ---------------- leggere le frasi ----------------
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function leggiChiave(chiave) { // "attacca,via_scontro|e=uccide|o=coltello,lancia" → { k: [...], c: { e: [...], o: [...] } }
    var pezzi = chiave.split("|"), c = {};
    pezzi.slice(1).forEach(function (q) { var i = q.indexOf("="); c[q.slice(0, i)] = q.slice(i + 1).split(","); });
    return { k: pezzi[0].split(","), c: c };
  }
  function prepara(FRASI) {
    var I = {};
    Object.keys(FRASI).forEach(function (chiave) {
      var q = leggiChiave(chiave), spec = Object.keys(q.c).filter(function (x) { return x !== "tono"; }).length;
      FRASI[chiave].forEach(function (testo) {
        var f = { c: q.c, t: testo, id: hash(chiave + "#" + testo), spec: spec, lf: dividi(testo)[0].replace(/{[^}]*}/g, "XXXXXXXX").length };
        q.k.forEach(function (k) { (I[k] = I[k] || []).push(f); });
      });
    });
    return I;
  }

  // ---------------- l'evento come lo vede una frase ----------------
  function faseDi(f) { return f === 0 ? "via" : f % 2 ? "giorno" : "notte"; }
  function contesto(e, P, tono) {
    var x = e.x || {}, s = P.s, A = e.a && s[e.a[0]], V = e.v && s[e.v[0]], k = e.k;
    var c = { t: faseDi(e.f), tono: tono || (P.crudo ? "crudo" : "leggero"), p: e.p || "", p2: e.p2 || "" };
    c.o = e.o || (LOTTA[k] ? "mani" : "niente");
    c.o2 = e.o2 || "mani";
    c.e = x.esito || "";
    c.lont = x.lontano ? "1" : "0";
    c.sorp = x.sorp ? "1" : "0";
    if (k === "alleanza" || k === "via_insieme") c.cp = A && s[e.a[1]] && A.cp === s[e.a[1]].cp ? "1" : "0";
    else c.cp = A && V && A.cp === V.cp ? "1" : "0";
    c.perche = x.perche && typeof x.perche === "string" ? x.perche : "";
    var durata = k === "tradisce" ? x.perche : x.durata;
    c.dur = typeof durata === "number" ? (durata <= 2 ? "breve" : "lunga") : "";
    c.causa = x.causa || "";
    c.tipo = x.tipo || "";
    c.n = k === "alleanza" || k === "ponte" ? (e.m || []).length : k === "muove" || k === "speciale" ? (e.a || []).length : 0;
    c.ferito = x.hp !== undefined && x.hp <= 1 ? "1" : "0";
    c.sete = x.sete ? "1" : "0";
    c.solo = x.solo ? "1" : "0";
    c.u = x.u || 0;
    c.durata = typeof durata === "number" ? durata : 0;
    return c;
  }
  function vale(f, c) {
    if (f.c.lont ? c.lont !== "1" : c.lont === "1") return false; // da lontano solo con le frasi da lontano
    for (var q in f.c) {
      if (q === "lont") continue;
      var lista = f.c[q], v = c[q];
      if (q === "n" || q === "u") { // numeri: "2", "3+"
        var ok = lista.some(function (w) { return w.slice(-1) === "+" ? v >= +w.slice(0, -1) : v === +w; });
        if (!ok) return false;
      } else if (lista.indexOf(String(v)) < 0) return false;
    }
    return true;
  }

  // ---------------- scrivere la frase ----------------
  function elenco(nomi) { return nomi.length <= 1 ? (nomi[0] || "") : nomi.slice(0, -1).join(", ") + " e " + nomi[nomi.length - 1]; }
  function durataTesto(f) {
    var g = f / 2;
    if (g < 1) return "mezza giornata";
    if (g === 1) return "un giorno";
    if (g === 1.5) return "un giorno e mezzo";
    var n = Math.floor(g), mezzo = g > n;
    return (NUMERO[n] || n) + " giorni" + (mezzo ? " e mezzo" : "");
  }
  function scrivi(testo, e, P, c) {
    var s = P.s, x = e.x || {};
    var chi = { A: e.a && s[e.a[0]], V: e.v && s[e.v[0]], B: e.a && e.a.length > 1 ? s[e.a[1]] : null, C: x.chi !== undefined ? s[x.chi] : null };
    var gruppo = e.k === "ponte" ? (e.v || []) : e.k === "alleanza" ? (e.m || []) : (e.a || []);
    var liste = { gruppo: gruppo.map(function (i) { return s[i]; }), caduti: (e.k === "ponte" ? e.m || [] : []).map(function (i) { return s[i]; }) };
    liste.AB = [chi.A, chi.B].filter(Boolean);
    if (e.D) chi.D = { nome: e.D, gen: "m" }; // chi manda il regalo: il genere non si sa, le frasi non lo accordano
    function f(m, nome, forme) {
      if (forme !== undefined) { // accordo: {A:o/a}
        var due = forme.split("/"), donna;
        if (nome === "o" || nome === "o2" || nome === "ro") donna = GEN_OGG[nome === "ro" ? x.ro : c[nome]] === "f";
        else if (liste[nome]) donna = liste[nome].length && liste[nome].every(function (q) { return q.gen === "f"; });
        else donna = chi[nome] && chi[nome].gen === "f";
        return donna ? due[1] : due[0];
      }
      if (chi[nome] !== undefined) return chi[nome] ? chi[nome].nome : "";
      if (liste[nome]) return elenco(liste[nome].map(function (q) { return q.nome; }));
      var m2 = /^(il_|in_|da_|col_)?(o2|o|ro|p2|p)$/.exec(nome);
      if (m2) {
        var pre = m2[1] || "", cosa = m2[2];
        if (cosa === "p" || cosa === "p2") { var P3 = POSTO[c[cosa]] || ["", "", ""]; return pre === "da_" ? P3[2] : pre === "in_" ? P3[1] : P3[0]; }
        var o = cosa === "ro" ? x.ro || "niente" : c[cosa], C3 = COSA[o] || COSA.niente;
        return pre === "col_" ? C3[2] : pre === "il_" ? C3[1] : C3[0];
      }
      if (nome === "n") return NUMERO[c.n] || String(c.n);
      if (nome === "u") return NUMERO[c.u] || String(c.u);
      if (nome === "durata") return durataTesto(c.durata);
      if (nome === "giorno") return ORDINALE[Math.ceil(e.f / 2)] || "";
      return m;
    }
    var r = testo.replace(/\{([A-Za-z_0-9]+)(?::([^}]*))?\}/g, f);
    return r.charAt(0).toUpperCase() + r.slice(1);
  }

  // ---------------- il fatto e la battuta (3 dic 2026) ----------------
  // Ogni frase è «fatto ¦ battuta»: il fatto (chi fa cosa a chi e come finisce) esce sempre, la battuta in fondo
  // solo ogni tanto (il proprietario: «diventa proprio lungo da leggere»), e sempre più spesso man mano che restano in meno
  // («nel primo round che ci sono 24 vivi non ha senso tenere le scritte lunghe»).
  // CURVA_BATTUTA: [quanti sono vivi, quante frasi su cento con la battuta]; in mezzo si fa la media. Fino a metà, mai due di fila.
  var CURVA_BATTUTA = [[24, 3], [18, 10], [12, 25], [6, 45], [3, 70], [2, 70]];
  // CURVA_CORTE: [quanti sono vivi, quante frasi su cento tra le più corte si possono scegliere] (con tanti vivi solo le più corte)
  var CURVA_CORTE = [[24, 50], [18, 70], [12, 100]];
  function curva(C, vivi) {
    if (vivi >= C[0][0]) return C[0][1] / 100;
    for (var i = 1; i < C.length; i++) if (vivi >= C[i][0]) { var a = C[i - 1], b = C[i]; return (b[1] + (a[1] - b[1]) * (vivi - b[0]) / (a[0] - b[0])) / 100; }
    return C[C.length - 1][1] / 100;
  }
  function quotaBattuta(vivi) { return curva(CURVA_BATTUTA, vivi); }
  function quotaCorte(vivi) { return curva(CURVA_CORTE, vivi); }
  function dividi(t) { var i = t.indexOf("¦"); return i < 0 ? [t.trim(), ""] : [t.slice(0, i).trim(), t.slice(i + 1).trim()]; }
  // stato: { b: 1 se l'ultima frase mostrata aveva la battuta } (lo tiene chi tiene la partita); f: quello che dà scegli;
  // r: quante su una (0-1) devono avere la battuta, in media (quotaBattuta). Fino a 0,5 mai due di fila; sopra, solo quando serve.
  function conBattuta(stato, f, rnd, r) {
    if (!f) return "";
    if (!f.battuta) { stato.b = 0; return f.fatto; }
    if (r === undefined) r = 0.25;
    var p = r <= 0.5 ? (stato.b ? 0 : r / (1 - r)) : (stato.b ? 2 - 1 / r : 1);
    var si = (rnd || Math.random)() < p;
    stato.b = si ? 1 : 0;
    return si ? f.testo : f.fatto;
  }

  // usate: { id: numero dell'ultima volta } (la memoria di chi tiene la partita); rnd: il caso (0-1)
  function scegli(I, e, P, opz) {
    opz = opz || {};
    var usate = opz.usate || {}, rnd = opz.rnd || Math.random, c = contesto(e, P, opz.tono);
    if (opz.u !== undefined) c.u = opz.u;
    var tutte = (I[e.k] || []).filter(function (f) { return vale(f, c); });
    if (!tutte.length) return null;
    var livelli = {};
    tutte.forEach(function (f) { (livelli[f.spec] = livelli[f.spec] || []).push(f); });
    var scelta = null, livs = Object.keys(livelli).map(Number).sort(function (a, b) { return b - a; });
    // opz.corte (0-1): di ogni livello si tiene solo quella parte delle frasi, le più corte (quotaCorte: con tanti in gara)
    var corte = opz.corte !== undefined && opz.corte < 1 ? opz.corte : 1;
    function pool(l) {
      var p = livelli[l];
      return corte < 1 && p.length > 1 ? p.slice().sort(function (a, b) { return a.lf - b.lf || (a.id < b.id ? -1 : 1); }).slice(0, Math.max(1, Math.ceil(p.length * corte))) : p;
    }
    livs.some(function (l) {
      var nuove = pool(l).filter(function (f) { return !usate[f.id]; });
      if (nuove.length) { scelta = nuove[Math.floor(rnd() * nuove.length)]; return true; }
      return false;
    });
    if (!scelta) scelta = (corte < 1 ? [].concat.apply([], livs.map(pool)) : tutte).slice().sort(function (a, b) { return usate[a.id] - usate[b.id]; })[0]; // tutte già uscite: la più vecchia
    usate.__n = (usate.__n || 0) + 1; usate[scelta.id] = usate.__n;
    var pz = dividi(scelta.t), fatto = scrivi(pz[0], e, P, c), battuta = pz[1] ? scrivi(pz[1], e, P, c) : "";
    return { id: scelta.id, fatto: fatto, battuta: battuta, testo: battuta ? fatto + " " + battuta : fatto };
  }

  // gli eventi da raccontare: un regalo per riga, e alla fine chi vince
  function righe(e) {
    if (e.k !== "regali") return [e];
    return e.x.lista.map(function (r) { return { k: "regalo", a: [r.a], o: r.o, f: e.f, n: e.n, x: {}, D: r.da }; });
  }

  var API = { POSTO: POSTO, COSA: COSA, GEN_OGG: GEN_OGG, TIPI: TIPI, VALORI: VALORI, NOMI: NOMI, LOTTA: LOTTA, prepara: prepara, leggiChiave: leggiChiave, contesto: contesto, vale: vale, scrivi: scrivi, scegli: scegli, righe: righe, hash: hash, dividi: dividi, conBattuta: conBattuta, quotaBattuta: quotaBattuta, quotaCorte: quotaCorte, CURVA_BATTUTA: CURVA_BATTUTA, CURVA_CORTE: CURVA_CORTE };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else radice.SGArenaRacconto = API;
})(typeof window !== "undefined" ? window : this);
