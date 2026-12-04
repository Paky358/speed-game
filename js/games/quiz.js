/* =========================================================
   💡 Lo Sapevo! (id «quiz») — 🧰 nato il 4 dic 2026 con .agents/skills/nuovo-gioco/crea-gioco.js, poi il gioco vero
   (le decisioni: docs/giochi/quiz.md). Solo online, 2-10, niente Bot.
   - A ogni giro chi è di turno spinge la RUOTA col dito: sceglie solo l'ARGOMENTO (8 spicchi presi dai 16 argomenti).
   - Arrivano 3 domande di quell'argomento. Rispondono TUTTI insieme, ognuno dal suo telefono, un tocco solo.
   - Ogni domanda vale uguale: 500 punti che scendono col tempo fino a 0 (sbagliata o nessuna = 0, mai punti in meno).
   - I MALUS: a ogni giro tutti ne ricevono uno (chi è ultimo uno in più), al massimo 3 in mano. Si tirano a chi si vuole
     mentre la ruota gira o tra una domanda e l'altra, uno a testa per domanda; sulla stessa persona al massimo 3 per domanda
     (tutti diversi). Disturbano SOLO le risposte: la domanda resta sempre leggibile.
   Le domande: data/quiz-domande.js (SG_QUIZ_ARG, SG_QUIZ_DOM), fatte da D:/SG-quiz-prove/domande/fai-dati.js.
   Prove: .agents/skills/prova-nel-browser/quiz/prove.js. Per le prove: window.__QUIZ_TEMPI (tempi più corti).
   ========================================================= */
(function () {
  "use strict";

  var ID = "quiz";
  var MIN = 2, MAX = 10;
  var RESPIRO = 5;                     // i secondi di respiro quando la partita riprende (gli amici intanto rientrano)
  var RITARDATARI = "turno";           // chi arriva tardi entra al giro dopo, con 0 punti
  var DOM_GIRO = 3, PUNTI = 500, MANO_MAX = 3, COLPI_MAX = 3, SPICCHI = 8;
  var LUNGHEZZE = { corta: 4, normale: 5, lunga: 7 };   // i giri (da 3 domande)
  var NOMI_L = { corta: "Corta", normale: "Normale", lunga: "Lunga" };
  // i tempi in ms (le prove li accorciano con window.__QUIZ_TEMPI sul telefono di chi tiene la partita)
  var T_BASE = { giro: 9000, arg: 2600, pronti: 3000, pronti2: 2200, lettura: 1500, risp: 15000, fretta: 7000, grazia: 1200, tutti: 900, ris: 5500, ultima: 4500, giraMin: 3600, giraPiu: 1700 };
  function tempi() { var o = {}, x = window.__QUIZ_TEMPI || {}; Object.keys(T_BASE).forEach(function (k) { o[k] = x[k] != null ? +x[k] : T_BASE[k]; }); return o; }
  var MALUS = {
    ghiaccio: { e: "🧊", f: "1f9ca", nome: "Ghiaccio", desc: "Due risposte gelate: per sbloccarle servono 3 tocchi." },
    schiuma: { e: "🫧", f: "1fae7", nome: "Schiuma", desc: "Schiuma sulle risposte: va tolta strofinando col dito." },
    giostra: { e: "🌀", f: "1f300", nome: "Giostra", desc: "Le risposte cambiano posto due volte mentre il tempo corre." },
    tarlo: { e: "🐛", f: "1f41b", nome: "Tarlo", desc: "Si mangia un po' di lettere delle risposte." },
    specchio: { e: "🪞", f: "1fa9e", nome: "Specchio", desc: "Le risposte scritte allo specchio." },
    fretta: { e: "⏱️", f: "23f1", nome: "Fretta", desc: "Metà del tempo: i punti scendono il doppio più in fretta." }
  };
  var TIPI = Object.keys(MALUS);

  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }   // 1.000
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function classificaDa(lista) {
    var ord = lista.slice().sort(function (a, b) { return b.punti - a.punti; });
    return ord.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, giuste: p.giuste || 0, pos: 1 + ord.filter(function (q) { return q.punti > p.punti; }).length }; });
  }
  // i punti di una risposta GIUSTA data dopo ms (lim = il tempo di chi risponde): da 500 a 0, a passi di 10
  function puntiPer(ms, lim) { if (!(ms >= 0)) ms = lim; return Math.max(0, Math.ceil(PUNTI / 10 * (1 - Math.min(ms, lim) / lim)) * 10); }
  function mescola(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // un caso col seme (uguale su ogni telefono): gli effetti dei malus (lettere mangiate, giostra, bolle)
  function semeDi(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rndDa(seed) { var a = seed || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function ARG() { return window.SG_QUIZ_ARG || []; }
  function argDi(id) { var a = ARG(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return { id: id, nome: String(id || "?"), corto: String(id || "?"), icona: "💡", em: "1f4a1", colore: "#7a5be0" }; }
  function hashQ(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  // la memoria delle domande uscite, sul telefono di chi tiene la partita (prima le mai uscite, poi quelle uscite da più tempo)
  var MEM_K = "sg-quiz-uscite";
  function memLeggi() { try { var a = JSON.parse(localStorage.getItem(MEM_K) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function memSegna(k) { try { var a = memLeggi().filter(function (x) { return x !== k; }); a.push(k); if (a.length > 5000) a = a.slice(-5000); localStorage.setItem(MEM_K, JSON.stringify(a)); } catch (e) {} }

  // =========================================================
  //  HOST: tiene la partita vera e manda a tutti la "foto" (vm)
  // =========================================================
  function host(t) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    if (!window.SG_QUIZ_DOM || !ARG().length) return errore(t, "Le domande non sono arrivate: riprova tra un attimo.");
    var imp = t.impostazioni || {}, TM = tempi();
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    var IO = t.mioId || "host";   // chi tiene la partita (dopo un subentro è il vice, col suo id da amico): MAI "host" fisso
    var lung0 = LUNGHEZZE[imp.lung] ? imp.lung : "normale";
    var H = { fase: "lobby", codice: "…", pronta: false, lung: lung0, giri: LUNGHEZZE[lung0], giro: 0, nd: 0, nq: 0, partita: 0, passo: "ruota", prima: null,
      classifica: null, scadenza: 0, avvio: 0, to: null, rip: 0,
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), punti: 0, giuste: 0 }],
      guarda: [], prossimi: [],
      cats: [], usate: [], ang: 0, gira: null, giraFine: 0, nGira: 0, chiGira: null, cat: null,
      dom: null, qui: [], risp: {}, ris: null,
      mani: {}, colpi: [], colpiOra: [], tirato: {} };
    var R = t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players), respiroMs = 0, attesi = [];
    if (riprendo) {
      H = R.stato;
      H.to = null; H.pronta = false; H.rip = H.rip || 0; H.prossimi = [];
      ["cats", "usate", "qui", "colpi", "colpiOra"].forEach(function (k) { if (!Array.isArray(H[k])) H[k] = []; });
      ["mani", "risp", "tirato"].forEach(function (k) { if (!H[k] || typeof H[k] !== "object") H[k] = {}; });
      H.players.forEach(function (p) {
        if (p.id !== IO && !p.via && p.id !== (R.daRiserva && R.vecchioHost)) attesi.push(p.id);
        p.forse = false; p.via = p.id !== IO; p.giuste = p.giuste || 0; if (p.id === IO) p.omino = t.mioOmino(p.nome);
      });
      // si riprende dal passo di prima (riparti): la domanda a metà si rifà con una domanda nuova, MAI punti dati due volte
      if (H.fase === "gioco") { if (H.passo !== "ripresa") H.prima = H.passo; H.passo = "ripresa"; respiroMs = RESPIRO * 1000; }
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function inProssimi(id) { return H.prossimi.some(function (x) { return x.id === id; }); }
    function entrano() {
      H.prossimi.forEach(function (x) { if (!pById(x.id) && presenti().length < MAX) H.players.push({ id: x.id, nome: x.nome, omino: x.omino, punti: 0, giuste: 0 }); });
      H.prossimi = [];
    }
    function ferma() { if (H.to) { clearTimeout(H.to); H.to = null; } }
    function nomeDi(id) { var p = pById(id); return p ? p.nome : "?"; }

    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.lung = LUNGHEZZE[im.lung] ? im.lung : "normale"; H.giri = LUNGHEZZE[H.lung]; bd(); };

    var rete = SGNet.ospita(ID, {
      onCodice: function (c) { H.codice = c; bd(); },
      onConnesso: function () { H.pronta = true; bd(); },
      onErrore: function () {
        if (H.pronta) return;
        ferma(); if (rete) rete.chiudi();
        erroreRete(t, "Non riesco ad aprire la stanza.", function () { host(t); });
      },
      onForse: function (id) { var p = pById(id); if (p && !p.forse) { p.forse = true; bd(); } },
      onTornato: function (id) { var p = pById(id); if (p && p.forse) { p.forse = false; bd(); } },
      onAddio: function (id) {
        if (H.guarda.some(function (x) { return x.id === id; })) { H.guarda = H.guarda.filter(function (x) { return x.id !== id; }); bd(); return; }
        if (inProssimi(id)) { H.prossimi = H.prossimi.filter(function (x) { return x.id !== id; }); bd(); return; }
        var p = pById(id); if (!p) return;
        p.forse = false;
        if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); bd(); return; }
        p.via = true;
        if (H.fase === "gioco" && H.passo !== "ripresa" && presenti().length < MIN) return fine();
        bd();
        if (H.fase === "gioco" && H.passo === "domanda") controllaTutti();   // era l'ultimo che mancava
      },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (m.t === "join") {
          var p = pById(id), nome = String(m.nome || "Amico").slice(0, 16);
          if (!p && !t.puoSedersi(id, nome)) {
            if (!H.guarda.some(function (x) { return x.id === id; })) H.guarda.push({ id: id, nome: nome });
            bd(); return;
          }
          if (!p && H.fase === "gioco") {
            if (!inProssimi(id) && presenti().length + H.prossimi.length < MAX) H.prossimi.push({ id: id, nome: nome, omino: avatarValido(m.omino) });
            bd(); return;
          }
          if (!p && H.fase === "lobby" && H.players.length < MAX)
            H.players.push({ id: id, nome: nome, omino: avatarValido(m.omino), punti: 0, giuste: 0 });
          if (p) { p.forse = false; if (p.via && H.fase !== "lobby") p.via = false; if (!p.omino) p.omino = avatarValido(m.omino); }
          bd();
          if (p && H.fase === "gioco") privato(id, manoMsg(id));   // chi rientra ritrova i suoi malus
          return;
        }
        if (H.fase !== "gioco" || H.passo === "ripresa") return;
        var pm = pById(id); if (!pm || pm.via) return;
        if (m.t === "mossa") mossa(pm, m);
      }
    }, { ripresa: riprendo });
    if (!rete) return senzaRete(t);
    if (riprendo && rete.codice) H.codice = rete.codice;

    function puoTirare() {
      return H.fase === "gioco" && (H.passo === "ruota" || H.passo === "argomento" || H.passo === "pronti" || (H.passo === "risultato" && !ultimaDomanda()));
    }
    function ultimaDomanda() { return H.giro >= H.giri && H.nd >= DOM_GIRO; }
    function haFretta(id) { return H.colpiOra.some(function (c) { return c.a === id && c.m === "fretta"; }); }
    // la "foto" per tutti: MAI la risposta giusta prima del risultato, MAI le mani degli altri, MAI chi ha tirato a chi prima della domanda
    function vm() {
      var ora = Date.now(), inDom = H.passo === "domanda" || H.passo === "risultato", pieni = [];
      if (puoTirare()) H.players.forEach(function (p) { if (H.colpi.filter(function (c) { return c.a === p.id; }).length >= COLPI_MAX) pieni.push(p.id); });
      return { fase: H.fase, codice: H.codice, pronta: H.pronta, lung: H.lung, giri: H.giri, giro: H.giro, nd: H.nd, nq: H.nq, partita: H.partita,
        passo: H.passo, classifica: H.classifica, tiene: IO, rip: H.rip,
        resta: Math.max(0, H.scadenza - ora),   // i ms che mancano (mai l'ora: gli orologi dei telefoni sono diversi)
        cats: H.cats, usate: H.usate, ang: H.ang, chiGira: H.chiGira, nGira: H.nGira, cat: H.passo === "ruota" ? null : H.cat,
        gira: H.passo === "ruota" && H.gira ? { n: H.gira.n, a: H.gira.a, da: H.gira.da, dur: H.gira.dur, resta: Math.max(0, H.giraFine - ora) } : null,
        dom: inDom && H.dom ? { k: H.dom.k, q: H.dom.q, r: H.dom.r } : null,
        mostra: H.passo === "domanda" ? Math.max(0, H.avvio + TM.lettura - ora) : 0,
        lim: TM.risp, limF: TM.fretta,
        risposto: H.passo === "domanda" ? Object.keys(H.risp) : [],
        ris: H.passo === "risultato" ? H.ris : null,
        colpi: inDom ? H.colpiOra : [],
        pieni: pieni, puo: puoTirare(), ultima: ultimaDomanda(),
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, giuste: p.giuste || 0, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" ? (p.omino || null) : undefined }; }),
        guarda: H.guarda,
        prossimi: H.prossimi.map(function (x) { return { id: x.id, nome: x.nome }; }) };
    }
    // un messaggio per un telefono solo (i malus in mano, un avviso): inviaVeloce con "to", così non resta in stanza
    function privato(id, m) {
      if (id === IO) { riceviPriv(m); return; }
      m.to = id; rete.inviaVeloce(m);
    }
    function manoMsg(id, nuovi) {
      var chi = H.tirato[id];
      return { t: "mano", mano: (H.mani[id] || []).slice(), per: chi && puoTirare() ? H.nq + 1 : 0, chi: chi ? nomeDi(chi) : null, nuovi: nuovi || [], partita: H.partita };
    }
    function ricorda() {
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {};
      Object.keys(H).forEach(function (k) { if (k !== "to" && k !== "prossimi") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, giuste: p.giuste || 0, via: !!p.via }; });
      t.ricorda(s);
    }
    function bd() { var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegna(t, v, cbHost); }

    // ----- la ripresa -----
    var nRespiri = 0;
    function respiro(ms) { ferma(); H.rip++; H.passo = "ripresa"; H.scadenza = Date.now() + ms; bd(); H.to = setTimeout(dopoRespiro, ms); }
    function dopoRespiro() {
      H.to = null;
      var tutti = attesi.every(function (id) { var p = pById(id); return !p || !p.via; });
      if (tutti && presenti().length >= MIN) return riparti();
      if (++nRespiri < 4) return respiro(RESPIRO * 1000);
      if (presenti().length >= MIN) return riparti();
      fine();
    }
    function riparti() {
      var pr = H.prima; H.prima = null;
      t.aCheSiamo("Giro " + H.giro + " di " + H.giri);
      if (pr === "argomento") return pronti(1);
      if (pr === "pronti") return pronti(H.nd || 1, true);
      if (pr === "domanda") {   // la domanda a metà: i malus tornano in arrivo e si rifà con una domanda nuova
        H.colpi = H.colpiOra.concat(H.colpi); H.colpiOra = []; H.nq = Math.max(0, H.nq - 1);
        return pronti(H.nd || 1);
      }
      if (pr === "risultato") return dopoRis();
      // la ruota: se stava girando si ferma dove doveva, se no si aspetta la spinta di nuovo
      H.passo = "ruota";
      if (H.gira) return fineGiro();
      armaGiro(TM.giro); bd();
    }

    // ----- la partita -----
    function comincia() {
      if (H.fase !== "lobby" || presenti().length < MIN) return;
      ferma();
      H.fase = "gioco"; H.giro = 0; H.nd = 0; H.nq = 0; H.partita++; H.classifica = null;
      if (window.__QUIZ_GIRI) H.giri = +window.__QUIZ_GIRI;   // (prove: partite più corte)
      entrano();
      H.players.forEach(function (p) { p.punti = 0; p.giuste = 0; });
      H.cats = mescola(ARG().map(function (a) { return a.id; })).slice(0, SPICCHI);
      H.usate = []; H.ang = Math.floor(Math.random() * 360); H.gira = null; H.nGira = 0; H.cat = null;
      H.qui = []; H.mani = {}; H.colpi = []; H.colpiOra = []; H.tirato = {}; H.dom = null; H.ris = null; H.risp = {};
      nuovoGiro();
    }
    function armaGiro(ms) {
      H.scadenza = Date.now() + ms;
      H.to = setTimeout(function () { H.to = null; gira(0.4 + Math.random() * 0.35); }, ms);   // nessuno spinge: gira da sola
    }
    function nuovoGiro() {
      ferma();
      H.giro++; H.nd = 0;
      entrano();
      dai();
      var pr = presenti(); H.chiGira = pr.length ? pr[(H.giro - 1) % pr.length].id : null;
      H.gira = null; H.cat = null; H.passo = "ruota"; H.ris = null;
      t.aCheSiamo("Giro " + H.giro + " di " + H.giri);
      armaGiro(TM.giro);
      bd();
    }
    // i malus a TUTTI allo stesso modo: uno a testa a ogni giro, uno in più a chi è ultimo (dal 2° giro, se non sono tutti pari)
    function dai() {
      var pr = presenti(), nuovi = {}, minP = Infinity;
      pr.forEach(function (p) { minP = Math.min(minP, p.punti); });
      var pari = pr.every(function (p) { return p.punti === minP; });
      pr.forEach(function (p) {
        var m = H.mani[p.id] || (H.mani[p.id] = []); nuovi[p.id] = [];
        var n = 1 + (H.giro > 1 && !pari && p.punti === minP ? 1 : 0);
        for (var k = 0; k < n && m.length < MANO_MAX; k++) {
          var liberi = TIPI.filter(function (x) { return m.indexOf(x) < 0; });   // meglio uno che non ha già
          var tp = (liberi.length ? liberi : TIPI)[Math.floor(Math.random() * (liberi.length || TIPI.length))];
          m.push(tp); nuovi[p.id].push(tp);
        }
      });
      pr.forEach(function (p) { privato(p.id, manoMsg(p.id, nuovi[p.id])); });
    }
    function gira(f) {
      if (H.fase !== "gioco" || H.passo !== "ruota" || H.gira || !H.cats.length) return;
      ferma();
      f = Math.max(0.1, Math.min(1, +f || 0.5));
      var n = H.cats.length, step = 360 / n, liberi = [];
      H.cats.forEach(function (c, i) { if (H.usate.indexOf(i) < 0) liberi.push(i); });
      if (!liberi.length) { H.usate = []; liberi = H.cats.map(function (c, i) { return i; }); }
      var i = liberi[Math.floor(Math.random() * liberi.length)];
      var off = (Math.random() * 2 - 1) * step * 0.36;   // dentro lo spicchio, non sempre in mezzo
      var giri = 2 + Math.round(f * 3);
      var d = ((-(i * step + off) - H.ang) % 360 + 720) % 360;
      var dur = Math.round(TM.giraMin + f * TM.giraPiu);
      H.nGira++;
      H.gira = { n: H.nGira, i: i, a: H.ang + giri * 360 + d, da: H.ang, dur: dur };
      H.giraFine = Date.now() + dur;
      bd();
      H.to = setTimeout(fineGiro, dur + 250);
    }
    function fineGiro() {
      H.to = null; if (!H.gira) return;
      H.ang = ((H.gira.a % 360) + 360) % 360; H.cat = H.cats[H.gira.i]; H.usate.push(H.gira.i); H.gira = null;
      H.passo = "argomento"; H.scadenza = Date.now() + TM.arg;
      t.aCheSiamo(("Giro " + H.giro + " di " + H.giri + " · " + argDi(H.cat).corto).slice(0, 40));
      bd();
      H.to = setTimeout(function () { H.to = null; pronti(1); }, TM.arg);
    }
    // una domanda dell'argomento: mai uscita in questa partita, prima le mai uscite su questo telefono, le facili all'inizio del giro
    var ORDINE_D = { 1: [1, 2, 3], 2: [2, 1, 3], 3: [3, 2, 1] };
    function pesca(cat, nd) {
      var lista = (window.SG_QUIZ_DOM || {})[cat] || [], mem = memLeggi(), pos = {};
      mem.forEach(function (k, i) { pos[k] = i; });
      var pool = lista.map(function (q) { return { q: q, k: cat + "|" + hashQ(q[1]) }; }).filter(function (x) { return H.qui.indexOf(x.k) < 0; });
      if (!pool.length) pool = lista.map(function (q) { return { q: q, k: cat + "|" + hashQ(q[1]) }; });
      var scelta = null, ord = ORDINE_D[nd] || ORDINE_D[2];
      for (var j = 0; j < ord.length && !scelta; j++) {
        var c = pool.filter(function (x) { return x.q[0] === ord[j] && pos[x.k] == null; });
        if (c.length) scelta = c[Math.floor(Math.random() * c.length)];
      }
      if (!scelta) { pool.sort(function (a, b) { return (pos[a.k] || 0) - (pos[b.k] || 0); }); scelta = pool[0]; }   // la uscita da più tempo
      if (window.__quizForza && window.__quizForza.length) {   // (prove e foto: le domande scelte per testo)
        var f = String(window.__quizForza.shift()).toLowerCase();
        Object.keys(window.SG_QUIZ_DOM).forEach(function (c2) { window.SG_QUIZ_DOM[c2].forEach(function (q) { if (String(q[1]).toLowerCase().indexOf(f) >= 0) scelta = { q: q, k: c2 + "|" + hashQ(q[1]) }; }); });
      }
      H.qui.push(scelta.k);
      var r = mescola([0, 1, 2, 3]);
      return { k: scelta.k, q: scelta.q[1], r: r.map(function (j2) { return scelta.q[2 + j2]; }), g: r.indexOf(0) };
    }
    function pronti(nd, tieni) {
      ferma();
      H.nd = nd;
      if (!tieni || !H.dom) H.dom = pesca(H.cat, nd);
      H.passo = "pronti"; H.ris = null; H.risp = {};
      var ms = nd === 1 ? TM.pronti : TM.pronti2;
      H.scadenza = Date.now() + ms;
      bd();
      H.to = setTimeout(function () { H.to = null; domanda(); }, ms);
    }
    function domanda() {
      ferma();
      H.nq++;
      // i malus tirati prima arrivano adesso; quelli su chi è uscito tornano a chi li aveva tirati
      var ok = [];
      H.colpi.forEach(function (c) {
        var q = pById(c.a);
        if (q && !q.via) ok.push(c);
        else { var m = H.mani[c.da]; if (m && m.length < MANO_MAX) m.push(c.m); }
      });
      H.colpiOra = ok; H.colpi = []; H.tirato = {};
      H.risp = {}; H.avvio = Date.now(); H.passo = "domanda";
      H.scadenza = H.avvio + TM.lettura + TM.risp;
      bd();
      H.to = setTimeout(function () { H.to = null; risultato(); }, TM.lettura + TM.risp + TM.grazia);
    }
    function risponde(p, m) {
      if (H.passo !== "domanda" || !H.dom || m.k !== H.dom.k || H.risp[p.id]) return;
      var i = +m.i; if (!(i >= 0 && i < 4)) return;
      var lim = haFretta(p.id) ? TM.fretta : TM.risp;
      H.risp[p.id] = { i: i, ms: Math.max(0, Math.min(lim, +m.ms || 0)) };   // il tempo lo misura il suo telefono (la rete non pesa)
      bd();
      controllaTutti();
    }
    function controllaTutti() {
      if (H.passo !== "domanda") return;
      var pr = presenti(); if (!pr.length) return;
      if (pr.every(function (p) { return H.risp[p.id]; })) { ferma(); H.to = setTimeout(function () { H.to = null; risultato(); }, TM.tutti); }
    }
    function risultato() {
      if (H.passo !== "domanda") return;
      ferma();
      var sc = {}, pr = {};
      H.players.forEach(function (p) {
        var r = H.risp[p.id]; if (!r) return;
        sc[p.id] = r.i;
        if (r.i === H.dom.g) {
          var pt = puntiPer(r.ms, haFretta(p.id) ? TM.fretta : TM.risp);
          pr[p.id] = pt; p.punti += pt; p.giuste = (p.giuste || 0) + 1;
        } else pr[p.id] = 0;
      });
      H.ris = { g: H.dom.g, scelte: sc, presi: pr };
      memSegna(H.dom.k);
      H.passo = "risultato";
      var ms = ultimaDomanda() ? TM.ultima : TM.ris;
      H.scadenza = Date.now() + ms;
      bd();
      H.to = setTimeout(function () { H.to = null; dopoRis(); }, ms);
    }
    function dopoRis() {
      if (H.nd < DOM_GIRO) return pronti(H.nd + 1);
      if (H.giro >= H.giri) return fine();
      nuovoGiro();
    }
    function tira(p, tipo, chi) {
      if (!MALUS[tipo]) return;
      if (!puoTirare()) return privato(p.id, { t: "avv", testo: "⏰ Troppo tardi: la domanda è partita. Il malus resta tuo" });
      var mano = H.mani[p.id] || [], i = mano.indexOf(tipo);
      if (i < 0) return privato(p.id, manoMsg(p.id));
      if (H.tirato[p.id]) return privato(p.id, { t: "avv", testo: "Un malus a domanda: il prossimo dopo questa" });
      var q = pById(chi);
      if (!q || q.via || q.id === p.id) return;
      var su = H.colpi.filter(function (c) { return c.a === chi; });
      if (su.length >= COLPI_MAX) return privato(p.id, { t: "avv", testo: q.nome + " ha già 3 malus in arrivo: scegli un altro" });
      if (su.some(function (c) { return c.m === tipo; })) return privato(p.id, { t: "avv", testo: q.nome + " ha già " + MALUS[tipo].nome + " in arrivo: tira un altro malus" });
      mano.splice(i, 1); H.mani[p.id] = mano;
      var c = { m: tipo, da: p.id, a: chi };
      if (tipo === "ghiaccio") c.x = mescola([0, 1, 2, 3]).slice(0, 2);   // le due risposte gelate
      H.colpi.push(c); H.tirato[p.id] = chi;
      privato(p.id, manoMsg(p.id));
      bd();
    }
    function mossa(p, m) {
      if (m.a === "gira") { if (H.passo === "ruota" && !H.gira && (p.id === H.chiGira || !pById(H.chiGira) || pById(H.chiGira).via)) gira(m.f); return; }
      if (m.a === "risp") return risponde(p, m);
      if (m.a === "tira") return tira(p, String(m.m || ""), String(m.chi || ""));
    }
    function fine() {
      if (H.fase !== "gioco") return;
      ferma();
      H.classifica = classificaDa(H.players);
      H.fase = "fine"; bd();
      if (t.risultato) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    function nuova() {
      if (H.fase !== "fine") return;
      ferma(); H.fase = "lobby"; H.passo = "ruota"; H.classifica = null; H.players = presenti(); entrano();
      H.players.forEach(function (p) { p.punti = 0; p.giuste = 0; });
      H.mani = {}; H.colpi = []; H.colpiOra = []; H.tirato = {}; H.dom = null; H.ris = null;
      bd();
    }
    t.onRivincita = nuova;
    // (solo per le prove: lo stato di chi tiene la partita, e i malus in mano scelti)
    window.__quizH = function () { return H; };
    window.__quizMani = function (id, tipi) { H.mani[id] = tipi.slice(); privato(id, manoMsg(id)); bd(); };

    var cbHost = { sonoHost: true, myId: IO, onComincia: comincia, onNuova: nuova,
      onMossa: function (m) { var p = pById(IO); if (p && !p.via && H.fase === "gioco" && H.passo !== "ripresa") mossa(p, m); },
      onEsci: function () {
        function via() { ferma(); t.ricorda(null); rete.chiudi(); t.esci(); }
        if (H.fase === "gioco") return t.conferma("Chiudere la partita per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };
    if (riprendo) { if (H.fase === "gioco") respiro(respiroMs); else bd(); } else bd();
  }

  // =========================================================
  //  OSPITE: disegna le foto dell'host e manda solo le sue mosse
  // =========================================================
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var S = { rete: null, myId: null, nome: "", vm: null };
    var cb = { sonoHost: false, myId: null,
      onMossa: function (m) { if (S.rete) S.rete.invia(Object.assign({ t: "mossa" }, m)); },
      onEsci: function () {
        function via() { if (S.rete) S.rete.chiudi(); t.esci(); }
        if (t.guarda) return t.conferma("Smetti di guardare?", null, "Esci", via);
        if (S.vm && S.vm.fase === "gioco") return t.conferma("Uscire dalla partita?", null, "Esci", via);
        via();
      } };
    if (t.nomeProfilo()) { S.nome = t.nomeProfilo(); collega(); } else chiediNome();
    function chiediNome() {
      var s = t.schermata({ icona: "💡", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      var input = t.el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      s._contenuto.appendChild(input);
      s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        try { SG.audioCtx && SG.audioCtx(); } catch (e) {}
        S.nome = (input.value || "").trim().slice(0, 16) || "Amico"; collega();
      } }));
      t.mostra(s);
    }
    function collega() {
      attesa();
      S.rete = SGNet.entra(codice, {
        onAperto: function (id) { S.myId = id; cb.myId = id; S.rete.invia({ t: "join", nome: S.nome, omino: t.mioOmino(S.nome) }); },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== S.myId) return;
          if (m.t === "vm") { S.vm = m.vm; disegna(t, m.vm, cb); }
          else riceviPriv(m);
        },
        onChiuso: function (perche) { errore(t, perche && perche.sparito ? "L'host non è tornato: la stanza è chiusa." : "L'host ha chiuso la partita."); },
        onErrore: function () { if (S.rete) S.rete.chiudi(); erroreRete(t, "Non riesco a entrare nella stanza.", collega); }
      });
      if (!S.rete) senzaRete(t);
    }
    function attesa() {
      var s = t.schermata({ icona: "💡", titolo: "Entro nella partita…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
    }
  }

  // ----- i messaggi solo per me: i miei malus in mano, gli avvisi -----
  var MIA = { mano: [], per: 0, chi: null, partita: -1 };
  function riceviPriv(m) {
    if (!m) return;
    if (m.t === "avv" || m.t === "priv") { avviso(m.testo); if (UI) { UI.inviando = false; vassoio(UI); } return; }
    if (m.t !== "mano") return;
    var prima = MIA;
    MIA = { mano: Array.isArray(m.mano) ? m.mano.filter(function (x) { return MALUS[x]; }) : [], per: +m.per || 0, chi: m.chi || null, partita: m.partita };
    if (UI) {
      UI.inviando = false;
      if (MIA.chi && MIA.per && !(prima.chi && prima.per === MIA.per)) { avviso("🎯 Tirato a " + MIA.chi + "!"); suona("tira"); UI.sel = null; }
      else if (m.nuovi && m.nuovi.length) {
        avviso("🎁 Nuovo malus: " + m.nuovi.map(function (x) { return MALUS[x] ? MALUS[x].e + " " + MALUS[x].nome : ""; }).join(" · "));
        suona("carta");
      }
      if (UI.sel && MIA.mano.indexOf(UI.sel) < 0) UI.sel = null;
      vassoio(UI);
    }
  }

  // =========================================================
  //  DISEGNO
  // =========================================================
  var UI = null, FIN = null;
  function disegna(t, vm, cb) {
    if (vm.fase === "lobby") { UI = FIN = null; return lobby(t, vm, cb); }
    if (vm.fase === "fine") {
      if (UI) { UI.loopOn = false; UI = null; }
      var kf = "fine|" + vm.partita;
      if (FIN && FIN.k === kf && FIN.t === t && document.body.contains(FIN.s)) return;
      FIN = { k: kf, t: t, s: finale(t, vm, cb) };
      return;
    }
    FIN = null;
    if (!UI || UI.t !== t || !document.body.contains(UI.s)) UI = creaSchermo(t, cb);
    aggiorna(UI, vm, cb);
  }
  function lobby(t, vm, cb) {
    var dentro = vm.players.some(function (p) { return p.id === cb.myId; });
    var guardano = vm.guarda || [], guardo = guardano.some(function (p) { return p.id === cb.myId; });
    var extra = [];
    if (guardano.length) extra.push(t.el("p", { class: "modulo-nota", text: "👀 Guardano: " + guardano.map(function (p) { return p.id === cb.myId ? "tu" : p.nome; }).join(", ") }));
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: MIN,
      vuoti: Math.max(0, MIN - vm.players.length),
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome, omino: p.omino || null, host: vm.tiene ? p.id === vm.tiene : i === 0, tu: p.id === cb.myId }; }),
      extra: extra,
      spettatore: t.guarda ? "👀 Guardi soltanto" : guardo ? "👀 Questa volta guardi" : !cb.sonoHost && !dentro && vm.players.length >= MAX ? "👀 La stanza è piena: guardi la partita" : false,
      attesa: "Aspetta che l'host cominci!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  // un'emoji 3D (carte/emoji); se l'immagine non arriva, l'emoji del telefono
  function ico(el, f, ch, cls, grande) {
    var i = el("img", { class: cls || "", alt: ch || "", draggable: "false", src: (grande ? "carte/emoji-grandi/" : "carte/emoji/") + f + ".webp" });
    i.onerror = function () { if (i.parentNode) i.parentNode.replaceChild(el("span", { class: (cls || "") + " quiz-emo", text: ch || "" }), i); };
    return i;
  }
  function vuota(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  function creaSchermo(t, cb) {
    stile();
    var el = t.el, s = t.schermata({}); s.classList.add("quiz-piena");
    var ui = { t: t, el: el, s: s, chip: {}, vista: null, guardo: false, aspetto: false, faccine: null, loopOn: false, sel: null, inviando: false, kVas: null, D: null };
    ui.info = el("div", { class: "quiz-info" });
    var esci = el("button", { class: "quiz-esci", "aria-label": "Esci", text: "‹", onclick: function () { if (ui.cb) ui.cb.onEsci(); } });
    ui.punti = el("div", { class: "quiz-punti" });
    ui.centro = el("div", { class: "quiz-centro" });
    ui.vRuota = vistaRuota(ui); ui.vArg = vistaArg(ui); ui.vDom = vistaDom(ui);
    ui.vAttesa = { box: el("div", { class: "quiz-v quiz-vattesa" }) };
    [ui.vRuota, ui.vArg, ui.vDom, ui.vAttesa].forEach(function (v) { ui.centro.appendChild(v.box); });
    ui.vas = el("div", { class: "quiz-vassoio via" });
    ui.avviso = el("div", { class: "quiz-avviso" });
    ui.targa = !!t.guarda && !t.eliminazione;
    ui.scena = el("div", { class: "quiz-scena" + (ui.targa ? " quiz-con-targa" : "") }, [el("div", { class: "quiz-barra" }, [esci, ui.info]), ui.punti, ui.centro, ui.vas, ui.avviso]);
    s._contenuto.appendChild(ui.scena);
    t.mostra(s);
    if (window.ResizeObserver) { ui.ro = new ResizeObserver(function () { misuraRuota(ui); }); ui.ro.observe(ui.centro); }
    else window.addEventListener("resize", function () { if (UI === ui) misuraRuota(ui); });
    return ui;
  }

  function aggiorna(ui, vm, cb) {
    ui.vm = vm; ui.cb = cb;
    var io = null; vm.players.forEach(function (p) { if (p.id === cb.myId) io = p; });
    ui.guardo = !io || io.via;
    ui.aspetto = (vm.prossimi || []).some(function (p) { return p.id === cb.myId; });
    if (MIA.partita !== vm.partita) { MIA = { mano: [], per: 0, chi: null, partita: vm.partita }; ui.sel = null; }
    // la riga in alto
    var base = "Giro " + vm.giro + " di " + vm.giri;
    if (vm.passo === "pronti" || vm.passo === "domanda" || vm.passo === "risultato") base += " · Domanda " + vm.nd + " di " + DOM_GIRO;
    var info = vm.passo === "ripresa" ? "🔁 Si riprende" : (ui.aspetto ? "✋ Entri al prossimo giro · " : ui.guardo ? "👀 Guardi · " : "") + base;
    if (ui.info.textContent !== info) ui.info.textContent = info;
    chips(ui, vm, cb);
    var vista = vm.passo === "ripresa" ? "attesa" : (vm.passo === "ruota" || vm.passo === "argomento") ? "ruota" : vm.passo === "pronti" ? "pronti" : "dom";
    if (ui.vista !== vista) {
      ui.vista = vista;
      ui.vRuota.box.classList.toggle("on", vista === "ruota");
      ui.vArg.box.classList.toggle("on", vista === "pronti");
      ui.vDom.box.classList.toggle("on", vista === "dom");
      ui.vAttesa.box.classList.toggle("on", vista === "attesa");
      if (vista === "ruota") requestAnimationFrame(function () { misuraRuota(ui); });
    }
    if (vista === "ruota") aggiornaRuota(ui, vm, cb);
    else if (vista === "pronti") aggiornaArg(ui, vm);
    else if (vista === "dom") aggiornaDom(ui, vm, cb);
    else attesaRipresa(ui, vm);
    vassoio(ui);
    if (ui.guardo && !ui.targa && !ui.faccine) { ui.faccine = ui.t.faccine(); if (ui.faccine) ui.scena.insertBefore(ui.faccine, ui.avviso); }
    if (ui.faccine) ui.faccine.style.display = ui.guardo ? "" : "none";
  }

  // ----- i punteggi in alto: nome, punti, ✓ chi ha risposto, i malus ricevuti in questa domanda -----
  function chips(ui, vm, cb) {
    ui.punti.classList.toggle("tanti", vm.players.length > 6);
    var kc = vm.dom ? vm.dom.k : "";
    vm.players.forEach(function (p) {
      var c = ui.chip[p.id];
      if (!c) {
        c = ui.chip[p.id] = { box: ui.el("div", { class: "quiz-chip" }), mal: ui.el("span", { class: "mal" }), nome: ui.el("span", { class: "nm" }), pt: ui.el("b"), bolla: ui.el("span", { class: "quiz-bolla" }), km: null, kb: null };
        c.box.appendChild(c.mal); c.box.appendChild(c.nome); c.box.appendChild(c.pt); c.box.appendChild(c.bolla);
        ui.punti.appendChild(c.box);
      }
      var nm = (p.forse ? "📶 " : "") + p.nome;
      if (c.nome.textContent !== nm) c.nome.textContent = nm;
      var pt = fmtN(p.punti); if (c.pt.textContent !== pt) c.pt.textContent = pt;
      c.box.classList.toggle("io", p.id === cb.myId);
      c.box.classList.toggle("via", !!p.via || !!p.forse);
      c.box.classList.toggle("fatto", vm.passo === "domanda" && (vm.risposto || []).indexOf(p.id) >= 0);
      var miei = (vm.colpi || []).filter(function (x) { return x.a === p.id; });
      var km = kc + "|" + miei.map(function (x) { return x.m; }).join(",");
      if (c.km !== km) { c.km = km; vuota(c.mal); miei.forEach(function (x) { c.mal.appendChild(ico(ui.el, MALUS[x.m].f, MALUS[x.m].e)); }); c.box.classList.toggle("colpito", miei.length > 0); }
      // a risultato: «+430» che sale
      if (vm.passo === "risultato" && vm.ris && vm.ris.presi[p.id] > 0) {
        var kb = kc + "|" + vm.nq;
        if (c.kb !== kb) { c.kb = kb; c.bolla.textContent = "+" + fmtN(vm.ris.presi[p.id]); c.bolla.classList.remove("su"); void c.bolla.offsetWidth; c.bolla.classList.add("su"); }
      }
    });
    Object.keys(ui.chip).forEach(function (id) { if (!vm.players.some(function (p) { return p.id === id; })) { ui.punti.removeChild(ui.chip[id].box); delete ui.chip[id]; } });
  }

  // ----- la RUOTA -----
  var NS = "http://www.w3.org/2000/svg";
  function sv(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); return e; }
  function vistaRuota(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-vruota" });
    var w = el("div", { class: "quiz-ruota" }), giro = el("div", { class: "quiz-ruota-giro" });
    var svg = sv("svg", { viewBox: "-100 -100 200 200" }); giro.appendChild(svg);
    w.appendChild(giro);
    w.appendChild(el("div", { class: "quiz-lancetta" }));
    w.appendChild(el("div", { class: "quiz-perno" }, [ico(el, "1f4a1", "💡", "", true)]));
    var nome = el("div", { class: "quiz-rnome" }), sotto = el("div", { class: "quiz-rsotto" });
    box.appendChild(w); box.appendChild(nome); box.appendChild(sotto);
    var v = { box: box, w: w, giro: giro, svg: svg, nome: nome, sotto: sotto, kc: null, ang: 0, anim: null, sp: -1, n: SPICCHI, usati: [], spicchi: [], cats: [], nGira: 0, puoi: false, attesa: false, kArg: null, kNome: null };
    // il dito: si spinge (o si tocca) la ruota quando tocca a me. Più veloce la spinta, più giri
    var dito = null;
    w.addEventListener("pointerdown", function (e) {
      if (!v.puoi) return;
      dito = { x: e.clientX, y: e.clientY, px: e.clientX, py: e.clientY, pt: performance.now(), vel: 0, tot: 0 };
      try { w.setPointerCapture(e.pointerId); } catch (er) {}
    });
    w.addEventListener("pointermove", function (e) {
      if (!dito) return;
      var now = performance.now(), d = Math.hypot(e.clientX - dito.px, e.clientY - dito.py), dt = Math.max(1, now - dito.pt);
      dito.vel = dito.vel * 0.4 + (d / dt) * 0.6; dito.tot += d; dito.px = e.clientX; dito.py = e.clientY; dito.pt = now;
    });
    function lascia() {
      if (!dito) return;
      var f = dito.tot < 12 ? 0.35 : Math.max(0.2, Math.min(1, dito.vel / 2.2));
      dito = null;
      if (!v.puoi || !ui.cb) return;
      v.puoi = false; v.attesa = true; w.classList.remove("sveglia");
      ui.cb.onMossa({ a: "gira", f: Math.round(f * 100) / 100 });
    }
    w.addEventListener("pointerup", lascia);
    w.addEventListener("pointercancel", function () { dito = null; });
    return v;
  }
  function disegnaSpicchi(v, cats) {
    vuota(v.svg);
    var n = cats.length || 1, step = 360 / n, R = 96, rad = Math.PI / 180;
    v.n = n; v.cats = cats.slice(); v.usati = []; v.spicchi = [];
    var defs = sv("defs", {});
    var lg = sv("radialGradient", { id: "quizLuce", cx: "0", cy: "0", r: "100", gradientUnits: "userSpaceOnUse" });
    lg.appendChild(sv("stop", { offset: "0.35", "stop-color": "#fff", "stop-opacity": "0.16" }));
    lg.appendChild(sv("stop", { offset: "1", "stop-color": "#000", "stop-opacity": "0.28" }));
    defs.appendChild(lg); v.svg.appendChild(defs);
    cats.forEach(function (id, i) {
      var a = argDi(id), t0 = (i * step - step / 2) * rad, t1 = (i * step + step / 2) * rad;
      var d = "M0 0 L" + (R * Math.sin(t0)).toFixed(2) + " " + (-R * Math.cos(t0)).toFixed(2) + " A" + R + " " + R + " 0 0 1 " + (R * Math.sin(t1)).toFixed(2) + " " + (-R * Math.cos(t1)).toFixed(2) + " Z";
      var p = sv("path", { d: d, fill: a.colore, stroke: "rgba(10,12,30,.55)", "stroke-width": "0.9" });
      v.svg.appendChild(p); v.spicchi.push(p);
      var g = sv("g", { transform: "rotate(" + (i * step).toFixed(2) + ")" });
      var tx = sv("text", { x: "0", y: "-60", "text-anchor": "middle", "font-size": "20" }); tx.textContent = a.icona; g.appendChild(tx);
      var im = sv("image", { x: "-15", y: "-84", width: "30", height: "30" });
      im.setAttributeNS("http://www.w3.org/1999/xlink", "href", "carte/emoji/" + a.em + ".webp"); im.setAttribute("href", "carte/emoji/" + a.em + ".webp");
      g.appendChild(im);
      v.svg.appendChild(g);
      var u = sv("path", { d: d, fill: "rgba(8,10,26,.66)", opacity: "0" }); v.svg.appendChild(u); v.usati.push(u);
    });
    v.svg.appendChild(sv("circle", { r: "96", fill: "url(#quizLuce)", "pointer-events": "none" }));
    for (var i = 0; i < n; i++) {   // i pioli d'oro sui confini
      var t = (i * step + step / 2) * rad;
      v.svg.appendChild(sv("circle", { cx: (90 * Math.sin(t)).toFixed(2), cy: (-90 * Math.cos(t)).toFixed(2), r: "2.3", fill: "#ffd77a" }));
    }
    v.svg.appendChild(sv("circle", { r: "97", fill: "none", stroke: "#ffc247", "stroke-width": "3.2" }));
  }
  function spicchioSotto(v, ang) { var step = 360 / v.n; return ((Math.round(((-ang) % 360 + 360) % 360 / step)) % v.n + v.n) % v.n; }
  function mettiAng(v, a) { v.ang = a; v.giro.style.transform = "rotate(" + a.toFixed(2) + "deg)"; }
  function mettiNome(ui, v, i, pop) {
    var a = argDi(v.cats[i]), k = a.id + (pop ? "|p" : "");
    if (v.kNome === k) return; v.kNome = k;
    vuota(v.nome); v.nome.appendChild(ico(ui.el, a.em, a.icona)); v.nome.appendChild(ui.el("span", { text: a.nome }));
    v.nome.style.setProperty("--qc", a.colore);
    if (pop) { v.nome.classList.remove("pop"); void v.nome.offsetWidth; v.nome.classList.add("pop"); }
  }
  function misuraRuota(ui) {
    var v = ui.vRuota; if (!v.box.classList.contains("on")) return;
    var W = v.box.clientWidth, Hh = v.box.clientHeight; if (!W || !Hh) return;
    var lato = Math.max(120, Math.min(W - 16, Hh - 92, 420));
    v.w.style.width = v.w.style.height = Math.round(lato) + "px";
  }
  function aggiornaRuota(ui, vm, cb) {
    var v = ui.vRuota;
    var kc = vm.partita + "|" + vm.cats.join(",");
    if (v.kc !== kc) { v.kc = kc; disegnaSpicchi(v, vm.cats); v.anim = null; v.nGira = 0; v.kNome = null; mettiAng(v, vm.ang); v.sp = spicchioSotto(v, vm.ang); }
    var landed = vm.passo === "argomento" ? vm.cats.indexOf(vm.cat) : -1;
    v.usati.forEach(function (u, i) {
      var spento = vm.usate.indexOf(i) >= 0 && i !== landed;
      var o = spento || (landed >= 0 && i !== landed) ? (spento ? "1" : "0.55") : "0";
      if (u.getAttribute("opacity") !== o) u.setAttribute("opacity", o);
    });
    if (vm.gira && vm.gira.n !== v.nGira) {
      v.nGira = vm.gira.n; v.attesa = false;
      var dur = vm.gira.dur, gia = Math.max(0, dur - vm.gira.resta);
      v.anim = { da: vm.gira.da, a: vm.gira.a, dur: dur, t0: performance.now() - gia };
      avviaLoop(ui);
    }
    if (!v.anim && Math.abs(v.ang - vm.ang) > 0.01 && !vm.gira) { mettiAng(v, vm.ang); v.sp = spicchioSotto(v, vm.ang); }
    if (vm.passo === "ruota" && vm.gira && !v.anim) { mettiAng(v, vm.gira.a % 360); }
    // chi gira, e la ruota che «si sveglia» quando tocca a me
    v.puoi = vm.passo === "ruota" && !vm.gira && !v.attesa && vm.chiGira === cb.myId && !ui.guardo;
    if (vm.passo !== "ruota") v.attesa = false;
    v.w.classList.toggle("sveglia", v.puoi);
    var chi = (vm.players.filter(function (p) { return p.id === vm.chiGira; })[0] || {}).nome || "…";
    var sotto;
    if (vm.passo === "argomento") {
      if (landed >= 0) mettiNome(ui, v, landed, true);
      sotto = "Arrivano 3 domande!";
      var ka = vm.partita + "|" + vm.giro;
      if (v.kArg !== ka) { v.kArg = ka; if (!ui.guardo) suona("arg"); }
    } else {
      // prima della spinta niente nome (sembrerebbe già l'argomento): solo mentre gira e quando si ferma
      if (!v.anim && vm.gira) mettiNome(ui, v, spicchioSotto(v, v.ang), false);
      else if (!v.anim && v.kNome !== "?") { v.kNome = "?"; vuota(v.nome); v.nome.appendChild(ui.el("span", { class: "quiz-rchi", text: "Che argomento esce?" })); }
      sotto = vm.gira ? "🎡 Gira…" : vm.chiGira === cb.myId && !ui.guardo ? "Tocca a te: spingi la ruota col dito!" : chi + " gira la ruota…";
    }
    if (v.sotto.textContent !== sotto) v.sotto.textContent = sotto;
  }
  function animaRuota(ui) {
    var v = ui.vRuota, A = v.anim; if (!A) return false;
    var p = Math.min(1, (performance.now() - A.t0) / A.dur), e = 1 - Math.pow(1 - p, 4);
    mettiAng(v, A.da + (A.a - A.da) * e);
    var sp = spicchioSotto(v, v.ang);
    if (sp !== v.sp) { v.sp = sp; mettiNome(ui, v, sp, false); if (!ui.guardo) suona("tic"); }
    if (p >= 1) { v.anim = null; mettiAng(v, ((A.a % 360) + 360) % 360); return false; }
    return true;
  }

  // ----- l'argomento e «Domanda 1 di 3» col conto -----
  function vistaArg(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-varg" });
    var v = { box: box, ico: el("div", { class: "quiz-aico" }), nome: el("div", { class: "quiz-anome" }), dn: el("div", { class: "quiz-adn" }), conto: el("div", { class: "quiz-aconto" }), k: null, fine: 0, ultimo: null };
    box.appendChild(v.ico); box.appendChild(v.nome); box.appendChild(v.dn); box.appendChild(v.conto);
    return v;
  }
  function aggiornaArg(ui, vm) {
    var v = ui.vArg, a = argDi(vm.cat), k = vm.partita + "|" + vm.nq + "|" + vm.nd + "|" + (vm.rip || 0);
    if (v.k === k) return;
    v.k = k;
    vuota(v.ico); v.ico.appendChild(ico(ui.el, a.em, a.icona, "", true));
    v.nome.textContent = a.nome; v.box.style.setProperty("--qc", a.colore);
    v.dn.textContent = "Domanda " + vm.nd + " di " + DOM_GIRO;
    v.fine = Date.now() + (vm.resta || 0); v.ultimo = null;
    v.box.classList.remove("entra"); void v.box.offsetWidth; v.box.classList.add("entra");
    avviaLoop(ui);
  }
  function contoArg(ui) {
    var v = ui.vArg, s = Math.max(0, Math.ceil((v.fine - Date.now()) / 1000));
    if (s !== v.ultimo) { v.ultimo = s; v.conto.textContent = s > 0 ? String(s) : "Via!"; if (!ui.guardo && s > 0) suona("conto"); }
    return s > 0;
  }

  // ----- la DOMANDA: il testo resta sempre leggibile, i malus disturbano solo le risposte -----
  function vistaDom(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-vdom" });
    var v = { box: box };
    v.cat = el("span", { class: "quiz-dcat" }); v.colpiti = el("span", { class: "quiz-colpiti" });
    v.testa = el("div", { class: "quiz-dtesta" }, [v.cat, el("span", { class: "sp" }), v.colpiti]);
    v.q = el("div", { class: "quiz-q" });
    v.barra = el("i"); v.pt = el("span", { class: "quiz-pt" });
    v.riga = el("div", { class: "quiz-riga" }, [el("div", { class: "quiz-barrat" }, [v.barra]), v.pt]);
    v.esito = el("div", { class: "quiz-esito" });
    v.risp = el("div", { class: "quiz-risp" });
    v.btn = []; v.tx = []; v.chi = [];
    for (var i = 0; i < 4; i++) (function (i) {
      var tx = el("span", { class: "tx" }), chi = el("span", { class: "quiz-chi" });
      var b = el("button", { class: "quiz-r", onclick: function () { rispondi(ui, i); } }, [tx, chi]);
      v.btn.push(b); v.tx.push(tx); v.chi.push(chi); v.risp.appendChild(b);
    })(i);
    [v.testa, v.q, v.riga, v.esito, v.risp].forEach(function (n) { box.appendChild(n); });
    return v;
  }
  function rosicchia(tx, seed) {   // 🐛 il tarlo: si mangia circa 4 lettere su 10 (mai la prima)
    var r = rndDa(seed), out = "";
    for (var i = 0; i < tx.length; i++) { var c = tx[i]; out += (i > 0 && /[A-Za-zÀ-ÿ0-9]/.test(c) && r() < 0.42) ? "•" : c; }
    return out;
  }
  function aggiornaDom(ui, vm, cb) {
    var v = ui.vDom; if (!vm.dom) return;
    var D = ui.D;
    if (!D || D.k !== vm.dom.k) {   // una domanda nuova: si prepara una volta
      if (D) togliEffetti(ui, D);
      var miei = vm.passo === "domanda" && !ui.guardo ? (vm.colpi || []).filter(function (c) { return c.a === cb.myId; }) : [];
      var tipi = {}; miei.forEach(function (c) { tipi[c.m] = c; });
      D = ui.D = { k: vm.dom.k, r: vm.dom.r.slice(), tipi: tipi, miei: miei, tShow: Date.now() + (vm.mostra || 0), lim: tipi.fretta ? vm.limF : vm.lim,
        risposto: null, ms: 0, visto: false, scaduto: false, vivo: true, pos: [0, 1, 2, 3], giostraN: 0, gelo: {}, schiuma: null, kRis: null, ultimoPt: null };
      var a = argDi(vm.cat);
      vuota(v.cat); v.cat.appendChild(ico(ui.el, a.em, a.icona)); v.cat.appendChild(ui.el("span", { text: a.nome }));
      v.box.style.setProperty("--qc", a.colore);
      v.q.textContent = vm.dom.q;
      v.btn.forEach(function (b, i) {
        b.className = "quiz-r"; b.disabled = false; b.style.order = i;
        var t0 = D.r[i]; if (tipi.tarlo) t0 = rosicchia(t0, semeDi(D.k + "|" + i + "|" + cb.myId));
        v.tx[i].textContent = t0; v.tx[i].className = "tx" + (tipi.specchio ? " specchio" : "");
        v.chi[i].textContent = "";
        var g = b.querySelector(".quiz-gelo"); if (g) b.removeChild(g);
      });
      v.risp.className = "quiz-risp nascoste" + (ui.guardo ? " guardo" : "");
      v.box.classList.remove("ris", "stretta", "strettissima");
      v.riga.classList.toggle("fretta", !!tipi.fretta);
      v.barra.style.transform = "scaleX(1)"; v.pt.textContent = fmtN(PUNTI);
      vuota(v.colpiti);
      if (miei.length) {
        miei.forEach(function (c) { v.colpiti.appendChild(ico(ui.el, MALUS[c.m].f, MALUS[c.m].e)); });
        var nomi = miei.map(function (c) { var p = vm.players.filter(function (x) { return x.id === c.da; })[0]; return MALUS[c.m].e + " " + (p ? p.nome : "?"); });
        avviso(miei.length === 1 ? nomi[0] + " ti ha tirato " + MALUS[miei[0].m].nome.toLowerCase() + "!" : "Ti hanno colpito: " + nomi.join(" · "));
        suona("colpo"); vibra([60, 40, 60]);
      } else v.colpiti.textContent = "Domanda " + vm.nd + " di " + DOM_GIRO;
      requestAnimationFrame(function () { adattaDom(ui); });
    }
    if (vm.passo === "domanda") {
      // dopo una ricarica il mio telefono non sa quale avevo toccato: la risposta c'è già
      if (D.risposto == null && !ui.guardo && (vm.risposto || []).indexOf(cb.myId) >= 0) { D.risposto = -1; chiudi(ui); v.pt.textContent = "✓"; }
      avviaLoop(ui);
    } else if (vm.passo === "risultato" && vm.ris) mostraRisultato(ui, vm, cb);
  }
  function adattaDom(ui) {
    var b = ui.vDom.box; if (!b.classList.contains("on")) return;
    b.classList.remove("stretta", "strettissima");
    if (b.scrollHeight > b.clientHeight + 1) { b.classList.add("stretta"); if (b.scrollHeight > b.clientHeight + 1) { b.classList.remove("stretta"); b.classList.add("strettissima"); } }
  }
  function tempoDom(ui) {
    var D = ui.D, v = ui.vDom; if (!D || ui.vm.passo !== "domanda") return false;
    var el = Date.now() - D.tShow;
    if (el < 0) return true;
    if (!D.visto) {   // le risposte compaiono: adesso partono i malus che le toccano
      D.visto = true; v.risp.classList.remove("nascoste");
      if (!ui.guardo && D.risposto == null) {
        suona("via");
        if (D.tipi.ghiaccio) (D.tipi.ghiaccio.x || [0, 1]).forEach(function (i) { metiGelo(ui, i); });
        if (D.tipi.schiuma) mettiSchiuma(ui);
      }
    }
    var f = Math.min(1, el / D.lim);
    if (D.risposto == null) {
      v.barra.style.transform = "scaleX(" + (1 - f).toFixed(4) + ")";
      var pt = puntiPer(el, D.lim);
      if (pt !== D.ultimoPt) { D.ultimoPt = pt; v.pt.textContent = fmtN(pt); }
      if (f >= 1 && !D.scaduto) { D.scaduto = true; if (!ui.guardo) { chiudi(ui); v.pt.textContent = "⏰"; } }
    }
    if (D.tipi.giostra && D.risposto == null && D.giostraN < 2 && el >= D.lim * (D.giostraN ? 0.66 : 0.33)) giostra(ui);
    return f < 1 || (D.tipi.giostra && D.giostraN < 2 && D.risposto == null);
  }
  function chiudi(ui) { ui.vDom.risp.classList.add("chiuse"); ui.vDom.btn.forEach(function (b) { b.disabled = true; }); }
  function rispondi(ui, i) {
    var D = ui.D, v = ui.vDom;
    if (!D || D.risposto != null || ui.guardo || !ui.vm || ui.vm.passo !== "domanda") return;
    var el = Date.now() - D.tShow;
    if (el < 0 || el > D.lim) return;
    if (D.gelo[i] > 0) { rompiGelo(ui, i); return; }   // 🧊 prima si rompe il ghiaccio
    D.risposto = i; D.ms = el;
    v.btn[i].classList.add("scelta"); chiudi(ui);
    var pt = puntiPer(el, D.lim); v.pt.textContent = fmtN(pt); v.barra.style.transform = "scaleX(" + Math.max(0, 1 - el / D.lim).toFixed(4) + ")";
    if (D.schiuma) togliSchiuma(D);
    ui.cb.onMossa({ a: "risp", k: D.k, i: i, ms: Math.round(el) });
  }
  // 🧊 il ghiaccio: 3 tocchi per romperlo
  function metiGelo(ui, i) {
    var D = ui.D, b = ui.vDom.btn[i]; if (!b) return;
    D.gelo[i] = 3;
    var g = ui.el("span", { class: "quiz-gelo g3" }, [ico(ui.el, "1f9ca", "🧊"), ui.el("b", { text: "3" })]);
    b.appendChild(g);
  }
  function rompiGelo(ui, i) {
    var D = ui.D, b = ui.vDom.btn[i], g = b.querySelector(".quiz-gelo");
    D.gelo[i]--;
    suona("crack");
    if (!g) return;
    if (D.gelo[i] <= 0) { g.classList.add("rotto"); setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 300); return; }
    g.className = "quiz-gelo g" + D.gelo[i]; g.querySelector("b").textContent = String(D.gelo[i]);
  }
  // 🌀 la giostra: le risposte cambiano posto (il tocco segue la risposta, non il posto)
  function giostra(ui) {
    var D = ui.D, v = ui.vDom;
    D.giostraN++;
    var r = rndDa(semeDi(D.k + "|giostra|" + D.giostraN)), nuova;
    do { nuova = D.pos.slice(); for (var i = 3; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = nuova[i]; nuova[i] = nuova[j]; nuova[j] = x; } }
    while (nuova.some(function (p, i) { return p === D.pos[i]; }));
    var prima = v.btn.map(function (b) { return b.getBoundingClientRect().top; });
    D.pos = nuova; v.btn.forEach(function (b, i) { b.style.order = nuova[i]; });
    v.btn.forEach(function (b, i) {
      var dy = prima[i] - b.getBoundingClientRect().top;
      if (dy && b.animate) b.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: 430, easing: "cubic-bezier(.3,.8,.3,1)" });
    });
    suona("giostra");
  }
  // 🫧 la schiuma: si toglie strofinando; un tocco dove è già pulito vale come tocco sulla risposta
  function mettiSchiuma(ui) {
    var D = ui.D, box = ui.vDom.risp, r = box.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var c = document.createElement("canvas"); c.className = "quiz-schiuma";
    var w = Math.round(r.width), h = Math.round(r.height); c.width = w; c.height = h;
    var x = c.getContext("2d"), rnd = rndDa(semeDi(D.k + "|schiuma"));
    x.fillStyle = "rgba(232,242,255,0.97)"; x.fillRect(0, 0, w, h);
    for (var i = 0; i < 170; i++) {
      var bx = rnd() * w, by = rnd() * h, br = 5 + rnd() * 18;
      x.beginPath(); x.arc(bx, by, br, 0, Math.PI * 2);
      x.fillStyle = "rgba(255,255,255," + (0.6 + rnd() * 0.4).toFixed(2) + ")"; x.fill();
      x.lineWidth = 1.2; x.strokeStyle = "rgba(150,186,230,0.75)"; x.stroke();
      x.beginPath(); x.arc(bx - br * 0.35, by - br * 0.35, br * 0.22, 0, Math.PI * 2); x.fillStyle = "rgba(255,255,255,0.95)"; x.fill();
    }
    box.appendChild(c);
    var S = D.schiuma = { c: c, x: x, w: w, h: h, col: 10, row: 8, puliti: {}, n: 0, d: null };
    function pos(e) { var cr = c.getBoundingClientRect(); return { x: (e.clientX - cr.left) * (w / cr.width), y: (e.clientY - cr.top) * (h / cr.height) }; }
    function cancella(p) {
      x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(p.x, p.y, 28, 0, Math.PI * 2); x.fill(); x.globalCompositeOperation = "source-over";
      var cw = w / S.col, ch = h / S.row;
      for (var cx = Math.floor((p.x - 28) / cw); cx <= Math.floor((p.x + 28) / cw); cx++) for (var cy = Math.floor((p.y - 28) / ch); cy <= Math.floor((p.y + 28) / ch); cy++) {
        if (cx < 0 || cy < 0 || cx >= S.col || cy >= S.row) continue;
        var mx = (cx + 0.5) * cw, my = (cy + 0.5) * ch;
        if (Math.hypot(mx - p.x, my - p.y) < 30 && !S.puliti[cx + "," + cy]) { S.puliti[cx + "," + cy] = 1; S.n++; }
      }
      if (S.n >= S.col * S.row * 0.62) togliSchiuma(D);
    }
    c.addEventListener("pointerdown", function (e) { S.d = { p: pos(e), mosso: 0 }; cancella(S.d.p); try { c.setPointerCapture(e.pointerId); } catch (er) {} });
    c.addEventListener("pointermove", function (e) {
      if (!S.d) return;
      var p = pos(e), dx = p.x - S.d.p.x, dy = p.y - S.d.p.y, d = Math.hypot(dx, dy), passi = Math.max(1, Math.ceil(d / 8));
      for (var k = 1; k <= passi; k++) cancella({ x: S.d.p.x + dx * k / passi, y: S.d.p.y + dy * k / passi });
      S.d.mosso += d; S.d.p = p;
    });
    c.addEventListener("pointerup", function (e) {
      var d = S.d; S.d = null; if (!d || d.mosso > 10) return;
      // un tocco fermo: se lì sotto la schiuma è già tolta, vale come tocco sulla risposta
      var p = pos(e), k = Math.floor(p.x / (w / S.col)) + "," + Math.floor(p.y / (h / S.row));
      if (!S.puliti[k]) return;
      ui.vDom.btn.forEach(function (b, i) { var br = b.getBoundingClientRect(); if (e.clientX >= br.left && e.clientX <= br.right && e.clientY >= br.top && e.clientY <= br.bottom) rispondi(ui, i); });
    });
  }
  function togliSchiuma(D) {
    var S = D.schiuma; if (!S || S.via) return; S.via = true;
    S.c.style.opacity = "0"; S.c.style.pointerEvents = "none";
    setTimeout(function () { if (S.c.parentNode) S.c.parentNode.removeChild(S.c); }, 420);
  }
  function togliEffetti(ui, D) {
    if (D.schiuma) togliSchiuma(D);
    ui.vDom.btn.forEach(function (b) { var g = b.querySelector(".quiz-gelo"); if (g) b.removeChild(g); });
  }
  function mostraRisultato(ui, vm, cb) {
    var D = ui.D, v = ui.vDom, kr = D.k + "|" + vm.nq;
    if (D.kRis === kr) return;
    D.kRis = kr; D.vivo = false;
    togliEffetti(ui, D);
    var ris = vm.ris, mia = ris.scelte[cb.myId];
    // a risultato le risposte si leggono pulite, al loro posto
    v.btn.forEach(function (b, i) {
      v.tx[i].textContent = D.r[i]; v.tx[i].className = "tx";
      b.disabled = true; b.classList.toggle("giusta", i === ris.g); b.classList.toggle("sbagliata", i === mia && i !== ris.g);
      var nomi = vm.players.filter(function (p) { return ris.scelte[p.id] === i; }).map(function (p) { return p.id === cb.myId ? "tu" : p.nome; });
      v.chi[i].textContent = nomi.join(", ");
    });
    v.risp.classList.remove("nascoste"); v.risp.classList.add("chiuse");
    v.box.classList.add("ris");
    var es;
    if (ui.guardo) {
      var giusti = vm.players.filter(function (p) { return !p.via && ris.scelte[p.id] === ris.g; }).length, tot = vm.players.filter(function (p) { return !p.via; }).length;
      es = giusti ? "✅ Giusta per " + giusti + " su " + tot : "❌ Nessuno l'ha indovinata";
      v.esito.className = "quiz-esito " + (giusti ? "si" : "no");
    } else if (mia == null) { es = "⏰ Tempo scaduto: 0 punti"; v.esito.className = "quiz-esito no"; suona("sbagliata"); }
    else if (mia === ris.g) { es = "✅ Giusta! +" + fmtN(ris.presi[cb.myId] || 0); v.esito.className = "quiz-esito si"; suona("giusta"); vibra(35); }
    else { es = "❌ Sbagliata: 0 punti"; v.esito.className = "quiz-esito no"; suona("sbagliata"); vibra([20, 40, 20]); }
    v.esito.textContent = es;
    requestAnimationFrame(function () { adattaDom(ui); });
  }
  function attesaRipresa(ui, vm) {
    var b = ui.vAttesa.box, k = "r|" + vm.partita + "|" + (vm.rip || 0);
    if (ui.vAttesa.k === k) return;
    ui.vAttesa.k = k; vuota(b);
    b.appendChild(ui.el("div", { class: "quiz-big", text: "🔁" }));
    var p = ui.el("p", { class: "quiz-conto" }); b.appendChild(p);
    ui.t.contoAvanti(p, Math.max(1, Math.ceil((vm.resta || RESPIRO * 1000) / 1000)), null, k, "Si riprende tra ");
  }

  // ----- un solo giro di disegno a fotogrammi: la ruota che gira, il conto, il tempo della domanda -----
  function avviaLoop(ui) {
    if (ui.loopOn) return; ui.loopOn = true;
    requestAnimationFrame(function f() {
      if (!ui.loopOn || UI !== ui || !document.body.contains(ui.s)) { ui.loopOn = false; return; }
      var ancora = false;
      if (ui.vRuota.anim && animaRuota(ui)) ancora = true;
      if (ui.vista === "pronti" && contoArg(ui)) ancora = true;
      if (ui.vista === "dom" && tempoDom(ui)) ancora = true;
      if (ancora) requestAnimationFrame(f); else ui.loopOn = false;
    });
  }

  // ----- i miei MALUS: si tirano mentre la ruota gira o tra una domanda e l'altra -----
  function vassoio(ui) {
    var vm = ui.vm; if (!vm) return;
    var el = ui.el, puo = !ui.guardo && vm.fase === "gioco" && !!vm.puo;
    var gia = !!(MIA.per && MIA.per === vm.nq + 1 && MIA.chi);
    if (!puo) ui.sel = null;
    var bers = vm.players.filter(function (p) { return !p.via && p.id !== ui.cb.myId; });
    var k = [puo, gia, MIA.chi, MIA.mano.join(","), ui.sel, ui.inviando, (vm.pieni || []).join(","), bers.map(function (p) { return p.id + p.nome; }).join(",")].join("|");
    if (ui.kVas === k) return;
    ui.kVas = k;
    var box = ui.vas; vuota(box);
    // durante la domanda il vassoio sparisce (spazio alle risposte); nelle altre fasi resta alto uguale
    box.classList.toggle("via", !puo && (vm.passo === "domanda" || ui.guardo || vm.passo === "ripresa"));
    box.classList.toggle("muto", !puo);
    if (!puo) { if (!ui.guardo && vm.passo !== "domanda") box.appendChild(el("div", { class: "quiz-vnota", text: vm.ultima && vm.passo === "risultato" ? "Ultima domanda: i malus finiscono qui" : "" })); return; }
    if (gia) { box.appendChild(el("div", { class: "quiz-vnota ok", text: "✅ Malus tirato a " + MIA.chi + ": arriva alla prossima domanda" })); return; }
    if (ui.inviando) { box.appendChild(el("div", { class: "quiz-vnota", text: "⏳ …" })); return; }
    if (!MIA.mano.length) { box.appendChild(el("div", { class: "quiz-vnota", text: "Niente malus in mano: ne arriva uno a ogni giro" })); return; }
    if (!ui.sel) {
      box.appendChild(el("div", { class: "quiz-vtit", text: "🎯 Tira un malus a un amico:" }));
      var row = el("div", { class: "quiz-carte" });
      MIA.mano.forEach(function (tp) {
        row.appendChild(el("button", { class: "quiz-carta", onclick: function () { ui.sel = tp; vassoio(ui); } }, [ico(el, MALUS[tp].f, MALUS[tp].e), el("span", { text: MALUS[tp].nome })]));
      });
      box.appendChild(row);
      return;
    }
    var M = MALUS[ui.sel];
    box.appendChild(el("div", { class: "quiz-vtit" }, [ico(el, M.f, M.e), el("b", { text: " " + M.nome + ": " }), el("span", { text: M.desc })]));
    var rb = el("div", { class: "quiz-bers" });
    bers.forEach(function (p) {
      var pieno = (vm.pieni || []).indexOf(p.id) >= 0;
      rb.appendChild(el("button", { class: "quiz-ber", disabled: pieno ? "disabled" : null, onclick: function () {
        if (!ui.sel) return;
        ui.inviando = true; var tp = ui.sel; ui.sel = null; vassoio(ui);
        ui.cb.onMossa({ a: "tira", m: tp, chi: p.id });
        setTimeout(function () { if (ui.inviando) { ui.inviando = false; ui.kVas = null; vassoio(ui); } }, 3000);
      } }, [el("span", { text: p.nome + (pieno ? " · pieno" : "") })]));
    });
    rb.appendChild(el("button", { class: "quiz-ber no", "aria-label": "Annulla", text: "✕", onclick: function () { ui.sel = null; vassoio(ui); } }));
    box.appendChild(rb);
  }

  function avviso(testo) {
    if (!UI || !testo) return;
    vuota(UI.avviso);
    var s = UI.el("span", { class: "su", text: testo }); UI.avviso.appendChild(s);
  }
  function suona(tipo) {
    try {
      var ac = SG.audioCtx && SG.audioCtx(); if (!ac) return;
      var t0 = ac.currentTime;
      var nota = function (f, da, dur, vol, ty, f2) {
        var o = ac.createOscillator(), g = ac.createGain(); o.type = ty || "sine";
        o.frequency.setValueAtTime(f, t0 + da); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + da + dur);
        g.gain.setValueAtTime(0.0001, t0 + da); g.gain.exponentialRampToValueAtTime(vol, t0 + da + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + da + dur);
        o.connect(g); g.connect(ac.destination); o.start(t0 + da); o.stop(t0 + da + dur + 0.03);
      };
      if (tipo === "tic") { var n = Date.now(); if (n - (suona.ult || 0) < 45) return; suona.ult = n; nota(1500, 0, 0.035, 0.045, "triangle"); }
      else if (tipo === "conto") nota(880, 0, 0.09, 0.06, "triangle");
      else if (tipo === "via") { nota(660, 0, 0.1, 0.07, "triangle"); nota(990, 0.08, 0.18, 0.07, "triangle"); }
      else if (tipo === "giusta") { nota(784, 0, 0.12, 0.1); nota(1047, 0.1, 0.26, 0.1); }
      else if (tipo === "sbagliata") { nota(240, 0, 0.18, 0.08, "triangle"); nota(170, 0.14, 0.26, 0.08, "triangle"); }
      else if (tipo === "colpo") { nota(330, 0, 0.12, 0.08, "square"); nota(190, 0.09, 0.22, 0.07, "square"); }
      else if (tipo === "arg") { nota(523, 0, 0.12, 0.08); nota(659, 0.1, 0.12, 0.08); nota(784, 0.2, 0.32, 0.09); }
      else if (tipo === "carta") { nota(1200, 0, 0.08, 0.05); nota(1600, 0.06, 0.14, 0.05); }
      else if (tipo === "tira") nota(420, 0, 0.22, 0.07, "sine", 1400);
      else if (tipo === "giostra") nota(500, 0, 0.3, 0.05, "triangle", 900);
      else if (tipo === "crack") nota(2400, 0, 0.05, 0.06, "square", 900);
    } catch (e) {}
  }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  function medaglie(posti) { return posti.map(function (p) { return ["🥇", "🥈", "🥉"][p - 1] || p + "°"; }); }
  function finale(t, vm, cb) {
    stile();
    var s = t.schermata({ icona: "🏆", titolo: "Classifica finale" }); s.classList.add("quiz-fine");
    var targa = !!t.guarda && !t.eliminazione, cl = vm.classifica || [], fac = targa ? null : t.faccine();
    if (targa) s.classList.add("quiz-fine-targa");
    var fitta = cl.length > 6 || cl.length * 71 + 300 + (fac ? 56 : 0) > (window.innerHeight || 640);
    var ol = t.el("ol", { class: "classifica" + (fitta ? " fitta" : "") }), med = medaglie(cl.map(function (r) { return r.pos; }));
    cl.forEach(function (r, i) {
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: med[i] }),
        t.el("span", { class: "nome" }, [document.createTextNode(r.id === cb.myId ? r.nome + " (tu)" : r.nome), t.el("small", { class: "quiz-giuste", text: " · " + r.giuste + (r.giuste === 1 ? " giusta" : " giuste") })]),
        t.el("span", { class: "punti", text: fmtN(r.punti) }) ]));
    });
    s._contenuto.appendChild(ol);
    if (fac) { fac.classList.add("fine-faccine"); s._contenuto.appendChild(fac); }
    if (!cl.some(function (r) { return r.id === cb.myId; })) s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Questa partita l'hai guardata." }));
    if (!t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: cb.onEsci })) {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Nuova partita (stessi amici)", onclick: cb.onNuova }));
      else s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: targa ? "👀 Se l'host fa un'altra partita, entri anche tu nella saletta." : "Se l'host fa un'altra partita, torni da solo nella saletta." }));
      if (!targa) s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: cb.onEsci }));
    }
    t.mostra(s);
    return s;
  }
  function errore(t, testo) {
    var s = t.schermata({ icona: "⚠️", titolo: "Ops" });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }
  function erroreRete(t, testo, riprova) {
    var s = t.schermata({ icona: "📶", titolo: "Niente rete?", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo + " Controlla la connessione e riprova." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Riprova", onclick: riprova }));
    s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }
  function senzaRete(t) {
    var s = t.schermata({ icona: "🔗", titolo: "Serve il sito pubblicato", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "Questo gioco si gioca online: funziona quando l'app è aperta dal sito pubblicato." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }
  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      ".schermata.quiz-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden}",
      ".schermata.quiz-piena>.testa,.schermata.quiz-piena>.piede{display:none}",
      ".schermata.quiz-piena>.contenuto{height:100%;margin:0;padding:0}",
      ".quiz-scena{position:relative;height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 12px calc(10px + env(safe-area-inset-bottom));overflow:hidden;user-select:none;-webkit-user-select:none;color:#f4f5fb}",
      ".quiz-emo{display:inline-block;line-height:1}",
      ".quiz-barra{display:flex;align-items:center;gap:10px;flex:none}",
      ".quiz-esci{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#fff;font:inherit;font-size:1.3rem;font-weight:900;cursor:pointer}",
      ".quiz-info{flex:1 1 auto;min-width:0;font-weight:800;font-size:.9rem;line-height:1.2;color:#a6acc8}",
      // i punteggi: una o due righe; da 7 in su una riga che scorre di lato
      ".quiz-punti{flex:none;display:flex;flex-wrap:wrap;gap:5px;justify-content:center}",
      ".quiz-punti.tanti{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;scrollbar-width:none;padding:6px 0 2px}",
      ".quiz-punti.tanti::-webkit-scrollbar{display:none}",
      ".quiz-chip{position:relative;flex:none;display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:12px;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.1);font-weight:800;font-size:.82rem;line-height:1.1}",
      ".quiz-chip.io{border-color:rgba(255,194,71,.75)}",
      ".quiz-chip b{color:#ffc247;font-weight:900}",
      ".quiz-chip.fatto{border-color:#3ee0a8;background:rgba(62,224,168,.15)}",
      ".quiz-chip.colpito{box-shadow:0 0 0 1.5px rgba(255,92,122,.75)}",
      ".quiz-chip.via{opacity:.4}",
      ".quiz-chip .mal{display:flex;gap:1px}.quiz-chip .mal:empty{display:none}.quiz-chip .mal img,.quiz-chip .mal .quiz-emo{width:16px;height:16px;font-size:14px}",
      ".quiz-bolla{position:absolute;left:50%;top:-6px;font-weight:900;color:#3ee0a8;font-size:.9rem;opacity:0;pointer-events:none;white-space:nowrap;transform:translate(-50%,0)}",
      ".quiz-bolla.su{animation:quizBolla 1.7s ease-out}",
      "@keyframes quizBolla{0%{opacity:0;transform:translate(-50%,8px)}20%{opacity:1}100%{opacity:0;transform:translate(-50%,-16px)}}",
      ".quiz-centro{position:relative;flex:1 1 auto;min-height:0}",
      ".quiz-v{position:absolute;inset:0;display:none;flex-direction:column;align-items:center}.quiz-v.on{display:flex}",
      // la ruota
      ".quiz-vruota{justify-content:center;gap:6px}",
      ".quiz-ruota{position:relative;flex:none;width:260px;height:260px;touch-action:none;margin-top:12px}",
      ".quiz-ruota-giro{position:absolute;inset:0;will-change:transform}",
      ".quiz-ruota-giro svg{width:100%;height:100%;display:block;overflow:visible}",
      ".quiz-ruota::before{content:'';position:absolute;inset:-7px;border-radius:50%;background:radial-gradient(circle,rgba(224,34,90,.0) 62%,rgba(224,34,90,.28) 72%,rgba(224,34,90,0) 76%);pointer-events:none}",
      ".quiz-ruota.sveglia{cursor:grab}",
      ".quiz-ruota.sveglia::after{content:'';position:absolute;inset:-9px;border-radius:50%;border:3px solid rgba(255,194,71,.9);animation:quizSveglia 1.2s ease-in-out infinite;pointer-events:none}",
      "@keyframes quizSveglia{0%,100%{opacity:.2;transform:scale(.985)}50%{opacity:1;transform:scale(1.02)}}",
      ".quiz-lancetta{position:absolute;left:50%;top:-14px;width:30px;height:36px;margin-left:-15px;background:linear-gradient(#fff2c4,#ffc247 60%,#e09a1a);clip-path:polygon(0 0,100% 0,50% 100%);z-index:2}",
      ".quiz-perno{position:absolute;left:50%;top:50%;width:22%;height:22%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 30%,#2a3157,#0d1020);border:3px solid #ffc247;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.5)}",
      ".quiz-perno img{width:64%;height:64%}",
      ".quiz-rnome{display:flex;align-items:center;justify-content:center;gap:8px;font-weight:900;font-size:1.45rem;min-height:1.6em;text-align:center}",
      ".quiz-rnome img,.quiz-rnome .quiz-emo{width:32px;height:32px;font-size:28px}",
      ".quiz-rnome.pop{animation:quizPop .55s cubic-bezier(.3,1.6,.5,1)}",
      "@keyframes quizPop{0%{transform:scale(.6)}100%{transform:scale(1)}}",
      ".quiz-rchi{color:#cdd1e6;font-size:1.15rem}",
      ".quiz-rsotto{font-weight:700;color:#a6acc8;font-size:.98rem;min-height:1.3em;text-align:center}",
      // l'argomento e il conto
      ".quiz-varg{justify-content:center;gap:8px;text-align:center}",
      ".quiz-aico img,.quiz-aico .quiz-emo{width:min(34vw,128px);height:min(34vw,128px);font-size:96px}",
      ".quiz-varg.entra .quiz-aico{animation:quizPop .5s cubic-bezier(.3,1.6,.5,1)}",
      ".quiz-anome{font-size:1.9rem;font-weight:900;color:var(--qc,#fff);filter:brightness(1.35)}",
      ".quiz-adn{font-size:1.05rem;font-weight:800;color:#a6acc8}",
      ".quiz-aconto{font-size:3.2rem;font-weight:900;color:#ffc247;line-height:1;min-height:1em;font-variant-numeric:tabular-nums}",
      // la domanda
      ".quiz-vdom{justify-content:flex-start;gap:8px;align-items:stretch}",
      ".quiz-dtesta{display:flex;align-items:center;gap:8px;font-weight:800;font-size:.9rem;color:#a6acc8;flex:none;min-height:26px}",
      ".quiz-dcat{display:flex;align-items:center;gap:6px}.quiz-dcat img,.quiz-dcat .quiz-emo{width:22px;height:22px;font-size:18px}",
      ".quiz-dtesta .sp{flex:1}",
      ".quiz-colpiti{display:flex;align-items:center;gap:4px}.quiz-colpiti img,.quiz-colpiti .quiz-emo{width:26px;height:26px;font-size:22px;border-radius:50%;background:rgba(255,92,122,.22);box-shadow:0 0 0 1.5px rgba(255,92,122,.8);padding:2px;box-sizing:border-box}",
      ".quiz-q{flex:none;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-top:3px solid var(--qc,#e0225a);border-radius:16px;padding:12px 14px;font-weight:800;font-size:1.22rem;line-height:1.3;text-align:center}",
      ".quiz-riga{flex:none;display:flex;align-items:center;gap:10px;height:28px}",
      ".quiz-barrat{flex:1;height:10px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}",
      ".quiz-barrat i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#e0225a,#ffc247);transform-origin:left center}",
      ".quiz-riga.fretta .quiz-barrat i{background:linear-gradient(90deg,#ff2d55,#ff7a45)}",
      ".quiz-pt{min-width:3.2em;text-align:right;font-weight:900;font-size:1.3rem;color:#ffc247;font-variant-numeric:tabular-nums}",
      ".quiz-esito{flex:none;height:28px;display:none;align-items:center;justify-content:center;font-weight:900;font-size:1.12rem}",
      ".quiz-esito.si{color:#3ee0a8}.quiz-esito.no{color:#ff8fa3}",
      ".quiz-vdom.ris .quiz-riga{display:none}.quiz-vdom.ris .quiz-esito{display:flex}",
      ".quiz-risp{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:8px}",
      ".quiz-r{position:relative;flex:1 1 0;min-height:46px;max-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:14px;border:2px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:#f4f5fb;font:inherit;font-weight:800;font-size:1.1rem;line-height:1.15;padding:6px 12px;cursor:pointer;transition:background .2s,border-color .2s,opacity .25s;overflow:hidden}",
      ".quiz-r:active:not(:disabled){background:rgba(255,255,255,.16)}",
      ".quiz-risp.nascoste .quiz-r{opacity:0;pointer-events:none}",
      ".quiz-risp.guardo .quiz-r{pointer-events:none}",
      ".quiz-r:disabled{cursor:default;color:#f4f5fb}",
      ".quiz-risp.chiuse .quiz-r{opacity:.5}",
      ".quiz-r.scelta{border-color:#ffc247;background:rgba(255,194,71,.2);opacity:1!important}",
      ".quiz-r.giusta{border-color:#3ee0a8;background:rgba(62,224,168,.24);opacity:1!important}",
      ".quiz-r.sbagliata{border-color:#ff5c7a;background:rgba(255,92,122,.22);opacity:1!important}",
      ".quiz-r .tx{display:inline-block}.quiz-r .tx.specchio{transform:scaleX(-1)}",
      ".quiz-chi{font-size:.74rem;font-weight:700;color:#d6d9ea;margin-top:2px;line-height:1.15}.quiz-chi:empty{display:none}",
      // 🧊 il ghiaccio sulla risposta: 3, 2, 1 tocchi
      ".quiz-gelo{position:absolute;inset:0;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:6px;background:linear-gradient(135deg,rgba(226,245,255,.97),rgba(156,210,244,.95) 50%,rgba(228,246,255,.97));color:#1f5f88;font-weight:900;font-size:1.05rem;transition:opacity .25s,transform .25s}",
      ".quiz-gelo img,.quiz-gelo .quiz-emo{width:28px;height:28px;font-size:22px}",
      ".quiz-gelo.g2{opacity:.88;background:linear-gradient(135deg,rgba(226,245,255,.95),rgba(156,210,244,.9) 50%,rgba(228,246,255,.95)),repeating-linear-gradient(60deg,transparent 0 22px,rgba(255,255,255,.9) 22px 24px)}",
      ".quiz-gelo.g1{opacity:.75}.quiz-gelo.rotto{opacity:0;transform:scale(1.08)}",
      // 🫧 la schiuma
      ".quiz-schiuma{position:absolute;left:0;top:0;width:100%;height:100%;z-index:3;border-radius:14px;touch-action:none;transition:opacity .4s}",
      // il vassoio dei malus
      ".quiz-vassoio{flex:none;display:flex;flex-direction:column;gap:6px;min-height:64px;justify-content:center}",
      ".quiz-vassoio.via{display:none}",
      ".quiz-vtit{font-size:.82rem;font-weight:700;color:#cdd1e6;text-align:center;line-height:1.25}.quiz-vtit b{color:#fff}.quiz-vtit img,.quiz-vtit .quiz-emo{width:18px;height:18px;font-size:15px;vertical-align:-4px}",
      ".quiz-carte{display:flex;gap:8px;justify-content:center}",
      ".quiz-carta{flex:0 1 118px;min-width:0;display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 8px;border-radius:14px;border:1.5px solid rgba(224,34,90,.6);background:rgba(224,34,90,.16);color:#fff;font:inherit;font-weight:800;font-size:.92rem;cursor:pointer}",
      ".quiz-carta img,.quiz-carta .quiz-emo{width:26px;height:26px;font-size:22px;flex:none}",
      ".quiz-bers{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}",
      ".quiz-ber{padding:8px 13px;border-radius:999px;border:1.5px solid rgba(255,255,255,.28);background:rgba(255,255,255,.1);color:#fff;font:inherit;font-weight:800;font-size:.92rem;cursor:pointer}",
      ".quiz-ber.no{padding:8px 12px;color:#cdd1e6}",
      ".quiz-ber:disabled{opacity:.38}",
      ".quiz-vnota{font-size:.88rem;font-weight:700;color:#cdd1e6;text-align:center;line-height:1.3}.quiz-vnota.ok{color:#3ee0a8}",
      // l'avviso: sopra a tutto, non sposta niente
      ".quiz-avviso{position:absolute;left:14px;right:14px;top:calc(52px + env(safe-area-inset-top));z-index:6;display:flex;justify-content:center;pointer-events:none}",
      ".quiz-avviso span{background:rgba(21,26,46,.97);border:1.5px solid rgba(255,194,71,.65);border-radius:14px;padding:8px 14px;font-weight:900;font-size:.95rem;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.45);opacity:0}",
      ".quiz-avviso span.su{animation:quizAvviso 2.6s ease forwards}",
      "@keyframes quizAvviso{0%{opacity:0;transform:translateY(-6px) scale(.94)}10%{opacity:1;transform:none}82%{opacity:1}100%{opacity:0}}",
      ".quiz-vattesa{justify-content:center;gap:10px}.quiz-big{font-size:4rem}.quiz-conto{margin:0;font-weight:800;opacity:.85}",
      ".quiz-scena>.sl-faccine{align-self:center;flex:none}",
      ".quiz-giuste{font-weight:700;opacity:.7;font-size:.8em}",
      ".schermata.quiz-fine>.contenuto{padding-bottom:6px}",   // (il cerchietto delle faccine sporgeva di 3 px e la classifica scorreva)
      // telefono basso, poi la domanda che non ci sta: tutto un po' più stretto
      "@media (min-height:760px){.quiz-q{font-size:1.32rem;padding:14px 16px}.quiz-r{font-size:1.2rem}.quiz-risp{gap:10px}}",
      "@media (max-height:700px){.quiz-q{font-size:1.1rem;padding:10px 12px}.quiz-r{font-size:1.02rem;min-height:42px}.quiz-scena{gap:6px}}",
      ".quiz-vdom.stretta .quiz-q{font-size:1.02rem;padding:8px 10px}.quiz-vdom.stretta .quiz-r{min-height:38px;font-size:.98rem;padding:4px 10px}.quiz-vdom.stretta .quiz-risp{gap:6px}",
      ".quiz-vdom.strettissima .quiz-q{font-size:.95rem;padding:6px 10px;line-height:1.22}.quiz-vdom.strettissima .quiz-r{min-height:34px;font-size:.92rem;padding:3px 8px}.quiz-vdom.strettissima .quiz-risp{gap:5px}.quiz-vdom.strettissima .quiz-chi{font-size:.68rem}",
      ".quiz-scena.quiz-con-targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.quiz-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}"
    ].join("");
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "Lo Sapevo!", icona: "💡", tema: "oro",
    descrizione: "La ruota sceglie l'argomento e arrivano tre domande: più rispondi in fretta, più punti prendi. E intanto tiri i malus agli amici!",
    giocatoriMin: MIN, giocatoriMax: MAX, difficolta: 2,
    modi: [],
    soloOnline: true,
    postiOnline: 10,
    ritardatari: RITARDATARI,
    riprende: true,
    riserva: true,
    riassunto: function (imp) { var l = LUNGHEZZE[imp.lung] ? imp.lung : "normale"; return NOMI_L[l] + " · " + LUNGHEZZE[l] + " giri da 3 domande"; },
    regole: [
      "A ogni giro chi è di turno spinge la <b>ruota</b>: sceglie l'<b>argomento</b> e arrivano <b>3 domande</b>.",
      "Rispondete <b>tutti insieme</b>, ognuno dal suo telefono. Un tocco solo: niente ripensamenti.",
      "Ogni domanda vale uguale: <b>500 punti</b> che scendono col tempo. Più sei veloce, più prendi. Sbagliata = 0, mai punti in meno.",
      "A ogni giro tutti ricevono un <b>malus</b> (chi è ultimo uno in più). Tiralo a chi vuoi mentre la ruota gira o tra una domanda e l'altra.",
      "🧊 Ghiaccio · 🫧 Schiuma · 🌀 Giostra · 🐛 Tarlo · 🪞 Specchio · ⏱️ Fretta: disturbano le <b>risposte</b>, mai la domanda. Sulla stessa persona al massimo <b>3</b> a domanda."
    ],
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      dove.lung = "normale";
      box.appendChild(el("div", { class: "etichetta", text: "Quanto dura" }));
      var g = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(3,1fr)" });
      ["corta", "normale", "lunga"].forEach(function (k) {
        var b = el("button", { class: "modo-chip" + (k === "normale" ? " attiva" : ""), style: "justify-content:center;flex-direction:column", onclick: function () {
          dove.lung = k; [].forEach.call(g.children, function (c) { c.classList.remove("attiva"); }); b.classList.add("attiva");
        } }, [el("div", { class: "mt", text: NOMI_L[k] }), el("div", { class: "md", text: LUNGHEZZE[k] * DOM_GIRO + " domande" })]);
        g.appendChild(b);
      });
      box.appendChild(g);
    },
    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);
      if ((t.impostazioni || {}).modo === "online") return host(t);
      return senzaRete(t);   // (si gioca solo online)
    }
  });
})();
