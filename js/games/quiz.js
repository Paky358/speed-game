/* =========================================================
   💡 Il Quiz (id «quiz»; fino al 4 dic 2026 sera «Lo Sapevo!») — 🧰 nato il 4 dic 2026 con .agents/skills/nuovo-gioco/crea-gioco.js, poi il gioco vero
   (le decisioni: docs/giochi/quiz.md). Solo online, 2-10, niente Bot.
   - Prima di ogni giro escono 3 CATEGORIE e tutti votano (8 s): vince la più votata (a pari voti la luce salta e sceglie).
     Una categoria giocata non torna nella partita. (La versione con la ruota è messa da parte: D:/SG-quiz-prove/gioco/quiz-con-ruota.js)
   - Arrivano 3 domande della categoria. Rispondono TUTTI insieme, ognuno dal suo telefono, un tocco solo.
   - I punti: il valore resta FERMO a 500 per i primi secondi, poi scende fino a 0. Giusta = + il valore, SBAGLIATA = − il valore,
     nessuna risposta = 0. Il totale può andare sotto zero.
   - I MALUS: 4 a testa per tutta la partita (3 nella Corta), in mano dall'inizio. Si tirano PRIMA della domanda (all'annuncio della
     categoria e al risultato della domanda prima), uno a domanda; alla prima domanda della partita niente malus. Sulla stessa persona
     al massimo 3 insieme, e ognuno può colpire la stessa persona UNA volta per categoria. Possono coprire anche la domanda
     (melma, bombe, ghiaccio…), ma un malus non fa MAI toccare una risposta per sbaglio.
   - 🧪 PROVA DA SOLO (5 dic 2026, il proprietario: «l'account IL PAPPONE può giocare anche da solo, così lo provo»): solo IL PAPPONE
     vede «Prova da solo» (modi, soloPer). Si gioca sul suo telefono, senza rete, contro 3 Bot di SG.bot con le regole vere e 15 domande
     (la Normale): i Bot votano, rispondono (a volte giusto, a volte no, con tempi diversi) e tirano i malus, soprattutto a lui (melma,
     bombe e ghiaccio per primi); lui li tira a loro. Niente classifica della serata, XP, trofei né ripresa.
   Le domande: data/quiz-domande.js (SG_QUIZ_ARG, SG_QUIZ_DOM), fatte da D:/SG-quiz-prove/domande/fai-dati.js.
   Prove: .agents/skills/prova-nel-browser/quiz/prove.js. Per le prove: window.__QUIZ_TEMPI (tempi più corti), __QUIZ_GIRI, __quizOpz, __quizForza.
   ========================================================= */
(function () {
  "use strict";

  var ID = "quiz";
  var MIN = 2, MAX = 10;
  var RESPIRO = 5;                     // i secondi di respiro quando la partita riprende (gli amici intanto rientrano)
  var RITARDATARI = "turno";           // chi arriva tardi entra alla categoria dopo, con 0 punti
  var DOM_GIRO = 3, PUNTI = 500, COLPI_MAX = 3, OPZ = 3;
  var LUNGHEZZE = { corta: 4, normale: 5, lunga: 7 };   // quante categorie (da 3 domande)
  var MANO_L = { corta: 3, normale: 4, lunga: 4 };       // i malus a testa per tutta la partita
  var NOMI_L = { corta: "Corta", normale: "Normale", lunga: "Lunga" };
  // i tempi in ms (le prove li accorciano con window.__QUIZ_TEMPI sul telefono di chi tiene la partita)
  //   fermo = i secondi in cui la domanda vale 500 (il tempo di leggere), scende = poi da 500 a 0; F = con la Fretta
  var T_BASE = { voto: 8000, tutti: 900, luce: 1600, vince: 1100, arg: 5000, arg1: 3200, fermo: 4000, scende: 12000, fermoF: 2000, scendeF: 6000,   // (500 fermi per 4 s, non più 6: il proprietario, 5 dic 2026)
    grazia: 1200, ris: 6500, ris3: 4500, fumo: 2000 };
  function tempi() { var o = {}, x = window.__QUIZ_TEMPI || {}; Object.keys(T_BASE).forEach(function (k) { o[k] = x[k] != null ? +x[k] : T_BASE[k]; }); return o; }
  var MALUS = {
    melma: { e: "🟢", f: "1f7e2", nome: "Melma", desc: "Una chiazza su ogni risposta: strofina il centro di un riquadro per leggerla." },
    bombe: { e: "💣", f: "1f4a3", nome: "Bombe", desc: "Tre bombe camminano sullo schermo: se ne tocchi una, fumo per 2 secondi." },
    ghiaccio: { e: "🧊", f: "1f9ca", nome: "Ghiaccio", desc: "Le risposte si leggono, ma il ghiaccio si rompe con 4 tocchi." },
    giostra: { e: "🌀", f: "1f300", nome: "Giostra", desc: "Le risposte cambiano posto due volte." },
    tarlo: { e: "🐛", f: "1f41b", nome: "Tarlo", desc: "Si mangia un po' di lettere della domanda e delle risposte." },
    specchio: { e: "🪞", f: "1fa9e", nome: "Specchio", desc: "Domanda e risposte scritte allo specchio." },
    fretta: { e: "⏱️", f: "23f1", nome: "Fretta", desc: "Metà del tempo: i punti scendono il doppio più in fretta." }
  };
  var TIPI = Object.keys(MALUS);
  // 🧪 la prova da solo: quanti Bot, quanto sanno (uno a testa), i malus che il proprietario deve vedere su di sé per primi
  var BOT_N = 3, BOT_BRAVI = [0.72, 0.6, 0.48], BOT_VISTOSI = ["melma", "bombe", "ghiaccio"], BOT_TIRA = 0.45, BOT_A_TE = 0.7;

  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }   // 1.000, −380
  function conSegno(n) { return n > 0 ? "+" + fmtN(n) : n < 0 ? fmtN(n) : "0"; }
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function classificaDa(lista) {
    var ord = lista.slice().sort(function (a, b) { return b.punti - a.punti; });
    return ord.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, giuste: p.giuste || 0, pos: 1 + ord.filter(function (q) { return q.punti > p.punti; }).length }; });
  }
  // quanto vale la domanda dopo ms: 500 fermo per i primi secondi, poi giù fino a 0 a passi di 10
  function valore(ms, T, fretta) {
    var f = fretta ? T.fermoF : T.fermo, s = fretta ? T.scendeF : T.scende;
    if (!(ms >= 0)) ms = f + s;
    if (ms <= f) return PUNTI;
    return Math.max(0, Math.ceil(PUNTI / 10 * (1 - Math.min(ms - f, s) / s)) * 10);
  }
  function limDi(T, fretta) { return fretta ? T.fermoF + T.scendeF : T.fermo + T.scende; }
  function mescola(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // un caso col seme: gli effetti dei malus (lettere mangiate, giostra, bombe, melma)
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
    var imp = t.impostazioni || {}, prova = imp.modo === "prova";   // 🧪 prova da solo (solo IL PAPPONE): coi Bot, senza rete
    if (!prova && !(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    if (!window.SG_QUIZ_DOM || !ARG().length) return errore(t, "Le domande non sono arrivate: riprova tra un attimo.");
    var TM = tempi();
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    var IO = t.mioId || "host";   // chi tiene la partita (dopo un subentro è il vice, col suo id da amico): MAI "host" fisso
    var lung0 = !prova && LUNGHEZZE[imp.lung] ? imp.lung : "normale";   // (la prova: 15 domande, come la Normale)
    var H = { fase: "lobby", codice: "…", pronta: false, lung: lung0, giri: LUNGHEZZE[lung0], giro: 0, nd: 0, nq: 0, partita: 0, passo: "voto", prima: null,
      classifica: null, scadenza: 0, avvio: 0, to: null, rip: 0,
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), punti: 0, giuste: 0 }],
      guarda: [], prossimi: [],
      opz: [], voti: {}, offerte: [], usate: [], luce: null, luceFine: 0, cat: null,
      dom: null, qui: [], risp: {}, ris: null,
      mani: {}, colpi: [], colpiOra: [], tirato: {}, colpitiCat: {} };
    var R = prova ? null : t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players), respiroMs = 0, attesi = [];
    if (riprendo) {
      H = R.stato;
      H.to = null; H.pronta = false; H.rip = H.rip || 0; H.prossimi = [];
      ["opz", "offerte", "usate", "qui", "colpi", "colpiOra"].forEach(function (k) { if (!Array.isArray(H[k])) H[k] = []; });
      ["voti", "mani", "risp", "tirato", "colpitiCat"].forEach(function (k) { if (!H[k] || typeof H[k] !== "object") H[k] = {}; });
      H.players.forEach(function (p) {
        if (p.id !== IO && !p.via && p.id !== (R.daRiserva && R.vecchioHost)) attesi.push(p.id);
        p.forse = false; p.via = p.id !== IO; p.giuste = p.giuste || 0; if (p.id === IO) p.omino = t.mioOmino(p.nome);
      });
      // si riprende dal passo di prima (riparti): la domanda a metà si rifà con una domanda nuova, MAI punti dati due volte
      if (H.fase === "gioco") { if (H.passo !== "ripresa") H.prima = H.passo; H.passo = "ripresa"; respiroMs = RESPIRO * 1000; }
    }
    if (prova) {   // i Bot fissi del gruppo (SG.bot), ognuno con quanto sa
      var cast = window.SG && SG.bot && SG.bot.prendi ? SG.bot.prendi(BOT_N, { escludi: [nomeHost] }) : [];
      for (var bi = 0; bi < BOT_N; bi++) {
        var bb = cast[bi] || { nome: "Bot " + (bi + 1), omino: null };
        H.players.push({ id: "bot" + (bi + 1), nome: String(bb.nome || "Bot").slice(0, 16), omino: avatarValido(bb.omino), punti: 0, giuste: 0, bot: true, sa: BOT_BRAVI[bi % BOT_BRAVI.length] });
      }
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function inProssimi(id) { return H.prossimi.some(function (x) { return x.id === id; }); }
    function entrano(conMano) {
      H.prossimi.forEach(function (x) {
        if (pById(x.id) || presenti().length >= MAX) return;
        H.players.push({ id: x.id, nome: x.nome, omino: x.omino, punti: 0, giuste: 0 });
        if (conMano) daiMano(x.id);   // chi arriva tardi riceve i malus come gli altri
      });
      H.prossimi = [];
    }
    function ferma() { if (H.to) { clearTimeout(H.to); H.to = null; } }
    function nomeDi(id) { var p = pById(id); return p ? p.nome : "?"; }

    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.lung = LUNGHEZZE[im.lung] ? im.lung : "normale"; H.giri = LUNGHEZZE[H.lung]; bd(); };

    var rete = prova ? { invia: function () {}, inviaVeloce: function () {}, chiudi: function () {}, codice: null } : SGNet.ospita(ID, {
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
        if (H.fase === "gioco" && H.passo === "voto") controllaVoti();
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

    // i malus si tirano PRIMA della domanda: all'annuncio (non alla prima categoria) e al risultato della 1ª e della 2ª
    function puoTirare() {
      return H.fase === "gioco" && ((H.passo === "argomento" && H.giro > 1) || (H.passo === "risultato" && H.nd < DOM_GIRO));
    }
    function haFretta(id) { return H.colpiOra.some(function (c) { return c.a === id && c.m === "fretta"; }); }
    // la "foto" per tutti: MAI la risposta giusta prima del risultato, MAI le mani degli altri, MAI chi ha tirato a chi prima della domanda
    function vm() {
      var ora = Date.now(), inDom = H.passo === "domanda" || H.passo === "risultato", inVoto = H.passo === "voto" || H.passo === "scelta", pieni = [], tipiIn = {};
      if (puoTirare()) H.colpi.forEach(function (c) { (tipiIn[c.a] = tipiIn[c.a] || []).push(c.m); });
      Object.keys(tipiIn).forEach(function (id) { if (tipiIn[id].length >= COLPI_MAX) pieni.push(id); });
      return { fase: H.fase, codice: H.codice, pronta: H.pronta, lung: H.lung, giri: H.giri, giro: H.giro, nd: H.nd, nq: H.nq, partita: H.partita,
        passo: H.passo, classifica: H.classifica, tiene: IO, rip: H.rip,
        resta: Math.max(0, H.scadenza - ora),   // i ms che mancano (mai l'ora: gli orologi dei telefoni sono diversi)
        opz: inVoto ? H.opz : [], voti: inVoto ? H.voti : {},
        luce: H.passo === "scelta" && H.luce ? { seq: H.luce.seq, dur: H.luce.dur, resta: Math.max(0, H.luceFine - ora) } : null,
        usate: H.usate, cat: inVoto ? null : H.cat,
        dom: inDom && H.dom ? { k: H.dom.k, q: H.dom.q, r: H.dom.r } : null,
        dopo: H.passo === "domanda" ? ora - H.avvio : 0,   // da quanti ms la domanda è partita
        T: { fermo: TM.fermo, scende: TM.scende, fermoF: TM.fermoF, scendeF: TM.scendeF, fumo: TM.fumo },
        risposto: H.passo === "domanda" ? Object.keys(H.risp) : [],
        ris: H.passo === "risultato" ? H.ris : null,
        colpi: inDom ? H.colpiOra : [],
        pieni: pieni, tipiIn: tipiIn, puo: puoTirare(), mano: MANO_L[H.lung] || 4,
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, giuste: p.giuste || 0, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" ? (p.omino || null) : undefined }; }),
        guarda: H.guarda,
        stat: H.fase === "fine" ? H.statFine : null, pid: H.fase === "fine" ? H.pid : null,
        prossimi: H.prossimi.map(function (x) { return { id: x.id, nome: x.nome }; }) };
    }
    // un messaggio per un telefono solo (i malus in mano, un avviso): inviaVeloce con "to", così non resta in stanza
    function privato(id, m) {
      if (id === IO) { riceviPriv(m); return; }
      m.to = id; rete.inviaVeloce(m);
    }
    function manoMsg(id) {
      var chi = H.tirato[id];
      return { t: "mano", mano: (H.mani[id] || []).slice(), per: chi && puoTirare() ? H.nq + 1 : 0, chi: chi ? nomeDi(chi) : null,
        colpiti: (H.colpitiCat[id] || []).slice(), giro: H.giro, partita: H.partita };
    }
    function daiMano(id) {
      var n = MANO_L[H.lung] || 4, m = mescola(TIPI).slice(0, n), b = pById(id);
      if (b && b.bot) {   // 🧪 ogni Bot ha uno dei malus che si vedono di più (melma, bombe, ghiaccio), così tra tutti ci sono tutti e tre
        var forte = BOT_VISTOSI[(+String(id).slice(3) - 1) % BOT_VISTOSI.length] || BOT_VISTOSI[0];
        m = [forte].concat(mescola(TIPI.filter(function (x) { return x !== forte; })).slice(0, n - 1));
      }
      H.mani[id] = m; privato(id, manoMsg(id));
    }
    function ricorda() {
      if (prova) return;   // (la prova da solo non riprende)
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {};
      Object.keys(H).forEach(function (k) { if (k !== "to" && k !== "prossimi") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, giuste: p.giuste || 0, via: !!p.via }; });
      t.ricorda(s);
    }
    function bd() { var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegna(t, v, cbHost); if (prova) pianificaBot(); }

    // ----- 🧪 i Bot della prova da solo: votano, rispondono e tirano i malus (decide il loro telefono finto, qui) -----
    var TB = [], kBot = "", uscito = false;
    function fermaBot() { TB.forEach(function (x) { clearTimeout(x); }); TB = []; }
    function dopo(ms, fn) { TB.push(setTimeout(function () { if (H.fase === "gioco" && !spento()) fn(); }, Math.max(150, ms))); }
    function spento() { return uscito; }
    function pianificaBot() {
      var k = H.fase + "|" + H.partita + "|" + H.giro + "|" + H.nd + "|" + H.nq + "|" + H.passo;
      if (k === kBot) return;
      kBot = k; fermaBot();
      if (H.fase !== "gioco") return;
      var bots = presenti().filter(function (p) { return p.bot; }), resta = Math.max(0, H.scadenza - Date.now());
      if (H.passo === "voto") bots.forEach(function (b) {
        dopo(700 + Math.random() * Math.max(300, Math.min(5000, resta - 1500)), function () {
          if (H.passo === "voto" && H.opz.length) vota(b, H.opz[Math.floor(Math.random() * H.opz.length)]);
        });
      });
      else if (H.passo === "domanda" && H.dom) bots.forEach(function (b) { botRisponde(b, H.dom); });
      else if (puoTirare()) bots.forEach(function (b) {
        if (Math.random() < BOT_TIRA) dopo(600 + Math.random() * Math.max(300, resta - 1600), function () { botTira(b); });
      });
    }
    // sa giusto più o meno spesso (BOT_BRAVI); a volte non risponde; i malus lo rallentano un po'
    function botRisponde(b, D) {
      if (Math.random() < 0.1) return;
      var lim = limDi(TM, haFretta(b.id)), colpito = H.colpiOra.some(function (c) { return c.a === b.id; });
      var ms = 1400 + Math.random() * (TM.fermo + 4000) + (colpito ? 1500 + Math.random() * 2500 : 0);
      ms = Math.max(300, Math.min(ms, lim - 500));
      var giusta = Math.random() < (b.sa || 0.6), altre = [0, 1, 2, 3].filter(function (x) { return x !== D.g; });
      var i = giusta ? D.g : altre[Math.floor(Math.random() * altre.length)];
      dopo(ms, function () { if (H.passo === "domanda" && H.dom === D) risponde(b, { k: D.k, i: i, ms: ms }); });
    }
    // il malus per q: con lui prima quelli che si vedono (melma, bombe, ghiaccio); mai uno che q ha già in arrivo
    function tipoPer(b, q) {
      var su = H.colpi.filter(function (c) { return c.a === q.id; }).map(function (c) { return c.m; });
      var ok = (H.mani[b.id] || []).filter(function (m) { return su.indexOf(m) < 0; });
      if (!ok.length) return null;
      var v = ok.filter(function (m) { return BOT_VISTOSI.indexOf(m) >= 0; });
      return q.id === IO && v.length ? v[0] : ok[Math.floor(Math.random() * ok.length)];
    }
    function botTira(b) {
      if (!puoTirare() || H.tirato[b.id] || !(H.mani[b.id] || []).length) return;
      var gia = H.colpitiCat[b.id] || [];
      var cand = presenti().filter(function (q) { return q.id !== b.id && gia.indexOf(q.id) < 0 && H.colpi.filter(function (c) { return c.a === q.id; }).length < COLPI_MAX && tipoPer(b, q); });
      if (!cand.length) return;
      var io = cand.filter(function (q) { return q.id === IO; })[0];
      var q = io && Math.random() < BOT_A_TE ? io : cand[Math.floor(Math.random() * cand.length)];
      tira(b, tipoPer(b, q), q.id);
    }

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
      t.aCheSiamo("Categoria " + H.giro + " di " + H.giri);
      if (pr === "argomento") return annuncio();
      if (pr === "domanda") {   // la domanda a metà: i malus tornano in arrivo e si rifà con una domanda nuova
        H.colpi = H.colpiOra.concat(H.colpi); H.colpiOra = [];
        H.tirato = {}; H.colpi.forEach(function (c) { H.tirato[c.da] = c.a; });
        H.nq = Math.max(0, H.nq - 1);
        return domanda(H.nd || 1);
      }
      if (pr === "risultato") return dopoRis();
      votazione();   // il voto (o la luce) si rifà da capo
    }

    // ----- la partita -----
    function comincia() {
      if (H.fase !== "lobby" || presenti().length < MIN) return;
      ferma();
      H.fase = "gioco"; H.giro = 0; H.nd = 0; H.nq = 0; H.partita++; H.classifica = null;
      if (window.__QUIZ_GIRI) H.giri = +window.__QUIZ_GIRI;   // (prove: partite più corte)
      entrano(false);
      H.players.forEach(function (p) { p.punti = 0; p.giuste = 0; });
      H.usate = []; H.offerte = []; H.cat = null; H.luce = null; H.opz = []; H.voti = {};
      H.qui = []; H.mani = {}; H.colpi = []; H.colpiOra = []; H.tirato = {}; H.colpitiCat = {}; H.dom = null; H.ris = null; H.risp = {};
      H.stat = {}; H.gCat = {}; H.statFine = null; H.pid = (H.codice || "q") + "-" + H.partita + "-" + Date.now().toString(36);   // 🏆 i numeri dei trofei
      presenti().forEach(function (p) { daiMano(p.id); });   // 4 malus a testa (3 nella Corta), a caso e diversi, per tutta la partita
      nuovoGiro();
    }
    function nuovoGiro() {
      ferma();
      H.giro++; H.nd = 0;
      entrano(true);
      H.colpitiCat = {};   // ognuno può colpire di nuovo tutti
      H.gCat = {};         // (le giuste della categoria, per «3 su 3»)
      votazione();
    }
    // le 3 categorie: mai una già giocata in questa partita, e meglio una mai proposta prima (cambiano ogni volta)
    function votazione() {
      ferma();
      var tutte = ARG().map(function (a) { return a.id; }).filter(function (id) { return H.usate.indexOf(id) < 0; });
      if (tutte.length < OPZ) tutte = ARG().map(function (a) { return a.id; });
      var opz = mescola(tutte.filter(function (id) { return H.offerte.indexOf(id) < 0; })).slice(0, OPZ);
      if (opz.length < OPZ) opz = opz.concat(mescola(tutte.filter(function (id) { return opz.indexOf(id) < 0; })).slice(0, OPZ - opz.length));
      if (window.__quizOpz && window.__quizOpz.length) opz = window.__quizOpz.shift().slice(0, OPZ);   // (prove e foto)
      H.opz = opz; opz.forEach(function (id) { if (H.offerte.indexOf(id) < 0) H.offerte.push(id); });
      H.voti = {}; H.cat = null; H.luce = null; H.ris = null; H.dom = null;
      H.passo = "voto"; H.scadenza = Date.now() + TM.voto;
      t.aCheSiamo("Categoria " + H.giro + " di " + H.giri);
      bd();
      H.to = setTimeout(function () { H.to = null; scegli(); }, TM.voto);
    }
    function vota(p, c) {
      if (H.passo !== "voto" || H.opz.indexOf(c) < 0 || H.voti[p.id] === c) return;
      H.voti[p.id] = c; bd();
      controllaVoti();
    }
    function controllaVoti() {
      if (H.passo !== "voto") return;
      var pr = presenti(); if (!pr.length) return;
      if (pr.every(function (p) { return H.voti[p.id]; })) { ferma(); H.to = setTimeout(function () { H.to = null; scegli(); }, TM.tutti); }
    }
    // vince la più votata; a pari voti (o nessun voto) la luce salta tra le pari e si ferma su una a caso
    function scegli() {
      if (H.passo !== "voto") return;
      ferma();
      var pr = presenti(), conta = H.opz.map(function (c) { return pr.filter(function (p) { return H.voti[p.id] === c; }).length; });
      var max = Math.max.apply(null, conta), cand = [];
      conta.forEach(function (n, i) { if (n === max) cand.push(i); });
      var vince = cand[Math.floor(Math.random() * cand.length)], seq = [vince], dur = 0;
      if (cand.length > 1) {
        var n = 9 + Math.floor(Math.random() * 4), s = cand.indexOf(vince) - (n - 1);
        seq = []; for (var k = 0; k < n; k++) seq.push(cand[((s + k) % cand.length + cand.length) % cand.length]);
        dur = TM.luce;
      }
      H.cat = H.opz[vince]; H.luce = { seq: seq, dur: dur }; H.luceFine = Date.now() + dur;
      H.passo = "scelta"; H.scadenza = Date.now() + dur + TM.vince;
      bd();
      H.to = setTimeout(function () { H.to = null; annuncio(); }, dur + TM.vince);
    }
    function annuncio() {
      ferma();
      if (H.usate.indexOf(H.cat) < 0) H.usate.push(H.cat);
      H.luce = null; H.passo = "argomento";
      var ms = H.giro === 1 ? TM.arg1 : TM.arg;
      H.scadenza = Date.now() + ms;
      t.aCheSiamo(("Categoria " + H.giro + " di " + H.giri + " · " + argDi(H.cat).corto).slice(0, 40));
      bd();
      H.to = setTimeout(function () { H.to = null; domanda(1); }, ms);
    }
    // una domanda della categoria: mai uscita in questa partita, prima le mai uscite su questo telefono, le facili all'inizio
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
    // domanda, risposte e malus arrivano insieme
    function domanda(nd) {
      ferma();
      H.nd = nd; H.nq++;
      H.dom = pesca(H.cat, nd);
      // i malus tirati prima arrivano adesso; quelli su chi è uscito tornano a chi li aveva tirati
      var ok = [], rimandati = {};
      H.colpi.forEach(function (c) {
        var q = pById(c.a);
        if (q && !q.via) ok.push(c);
        else { (H.mani[c.da] = H.mani[c.da] || []).push(c.m); rimandati[c.da] = 1; }
      });
      H.colpiOra = ok; H.colpi = []; H.tirato = {};
      ok.forEach(function (c) { piu(c.da, "tiri", 1); });   // 🏆 un malus conta quando arriva davvero
      H.risp = {}; H.ris = null; H.avvio = Date.now(); H.passo = "domanda";
      H.scadenza = H.avvio + limDi(TM, false);
      bd();
      Object.keys(rimandati).forEach(function (id) { if (pById(id) && !pById(id).via) privato(id, manoMsg(id)); });
      H.to = setTimeout(function () { H.to = null; risultato(); }, limDi(TM, false) + TM.grazia);
    }
    function risponde(p, m) {
      if (H.passo !== "domanda" || !H.dom || m.k !== H.dom.k || H.risp[p.id]) return;
      var i = +m.i; if (!(i >= 0 && i < 4)) return;
      var lim = limDi(TM, haFretta(p.id));
      H.risp[p.id] = { i: i, ms: Math.max(0, Math.min(lim, +m.ms || 0)) };   // il tempo lo misura il suo telefono (la rete non pesa)
      bd();
      controllaTutti();
    }
    function controllaTutti() {
      if (H.passo !== "domanda") return;
      var pr = presenti(); if (!pr.length) return;
      if (pr.every(function (p) { return H.risp[p.id]; })) { ferma(); H.to = setTimeout(function () { H.to = null; risultato(); }, TM.tutti); }
    }
    // giusta = + il valore in quel momento, sbagliata = − il valore in quel momento, nessuna risposta = 0
    function risultato() {
      if (H.passo !== "domanda") return;
      ferma();
      var sc = {}, pr = {};
      H.players.forEach(function (p) {
        var r = H.risp[p.id]; if (!r) return;
        sc[p.id] = r.i;
        var v = valore(r.ms, TM, haFretta(p.id));
        if (r.i === H.dom.g) {
          pr[p.id] = v; p.punti += v; p.giuste = (p.giuste || 0) + 1;
          piu(p.id, "giuste", 1); if (v === PUNTI) piu(p.id, "a500", 1);   // 🏆
          if (H.colpiOra.some(function (c) { return c.a === p.id; })) piu(p.id, "sottoMalus", 1);
          H.gCat = H.gCat || {}; H.gCat[p.id] = (H.gCat[p.id] || 0) + 1;
        }
        else { pr[p.id] = v ? -v : 0; p.punti -= v; }
      });
      if (H.nd === DOM_GIRO) Object.keys(H.gCat || {}).forEach(function (id) { if (H.gCat[id] >= DOM_GIRO) piu(id, "catPerfette", 1); });
      H.ris = { g: H.dom.g, scelte: sc, presi: pr };
      memSegna(H.dom.k);
      H.passo = "risultato";
      var ms = H.nd < DOM_GIRO ? TM.ris : TM.ris3;
      H.scadenza = Date.now() + ms;
      bd();
      H.to = setTimeout(function () { H.to = null; dopoRis(); }, ms);
    }
    function dopoRis() {
      if (H.nd < DOM_GIRO) return domanda(H.nd + 1);
      if (H.giro >= H.giri) return fine();
      nuovoGiro();
    }
    function tira(p, tipo, chi) {
      if (!MALUS[tipo]) return;
      if (!puoTirare()) return privato(p.id, { t: "avv", testo: "⏰ Troppo tardi: la domanda è partita. Il malus resta tuo" });
      var mano = H.mani[p.id] || [], i = mano.indexOf(tipo);
      if (i < 0) return privato(p.id, manoMsg(p.id));
      if (H.tirato[p.id]) return privato(p.id, { t: "avv", testo: "Un malus a domanda: il prossimo alla domanda dopo" });
      var q = pById(chi);
      if (!q || q.via || q.id === p.id) return;
      var gia = H.colpitiCat[p.id] || [];
      if (gia.indexOf(chi) >= 0) return privato(p.id, { t: "avv", testo: q.nome + " l'hai già colpito: alla prossima categoria" });
      var su = H.colpi.filter(function (c) { return c.a === chi; });
      if (su.length >= COLPI_MAX) return privato(p.id, { t: "avv", testo: q.nome + " ha già 3 malus in arrivo: scegli un altro" });
      if (su.some(function (c) { return c.m === tipo; })) return privato(p.id, { t: "avv", testo: q.nome + " ha già " + MALUS[tipo].nome + " in arrivo: tira un altro malus" });
      mano.splice(i, 1); H.mani[p.id] = mano;
      H.colpi.push({ m: tipo, da: p.id, a: chi }); H.tirato[p.id] = chi; H.colpitiCat[p.id] = gia.concat([chi]);
      privato(p.id, manoMsg(p.id));
      bd();
    }
    function mossa(p, m) {
      if (m.a === "voto") return vota(p, String(m.c || ""));
      if (m.a === "risp") return risponde(p, m);
      if (m.a === "tira") return tira(p, String(m.m || ""), String(m.chi || ""));
    }
    function fine() {
      if (H.fase !== "gioco") return;
      ferma();
      H.classifica = classificaDa(H.players);
      H.statFine = prova ? null : statDellaFine();
      H.fase = "fine"; bd();
      if (prova) return;   // 🧪 la prova da solo non conta: niente classifica della serata, XP né trofei
      if (t.risultato) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    // 🏆 i numeri dei trofei, contati da chi tiene la partita; nella foto SOLO a fine partita (ognuno salva i suoi sulla classifica)
    function piu(id, k, n) { if (!n || !id) return; H.stat = H.stat || {}; var s = H.stat[id] = H.stat[id] || {}; s[k] = (s[k] || 0) + n; }
    function statDellaFine() {
      if (H.players.length < MIN) return null;
      var out = {};
      H.classifica.forEach(function (c) {
        var s = H.stat && H.stat[c.id] || {};
        out[c.id] = { giuste: s.giuste || 0, a500: s.a500 || 0, tiri: s.tiri || 0, catPerfette: s.catPerfette || 0, sottoMalus: s.sottoMalus || 0,
          vittorie: c.pos === 1 && H.players.length >= 3 ? 1 : 0 };   // (vincere in due non conta)
      });
      return out;
    }
    function nuova() {
      if (H.fase !== "fine") return;
      ferma(); H.fase = "lobby"; H.passo = "voto"; H.classifica = null; H.players = presenti(); entrano(false);
      H.players.forEach(function (p) { p.punti = 0; p.giuste = 0; });
      H.mani = {}; H.colpi = []; H.colpiOra = []; H.tirato = {}; H.colpitiCat = {}; H.dom = null; H.ris = null;
      if (prova) return comincia();   // 🧪 «Un'altra prova»: si ricomincia subito, coi stessi Bot
      bd();
    }
    t.onRivincita = nuova;
    // (solo per le prove: lo stato di chi tiene la partita, e i malus in mano scelti)
    window.__quizH = function () { return H; };
    window.__quizMani = function (id, tipi) { H.mani[id] = tipi.slice(); privato(id, manoMsg(id)); bd(); };
    window.__quizMossa = function (id, m) { var p = pById(id); if (p && !p.via && H.fase === "gioco") mossa(p, m); };   // (una mossa come se arrivasse da quel telefono)

    var cbHost = { sonoHost: true, myId: IO, prova: prova, onComincia: comincia, onNuova: nuova,
      onMossa: function (m) { var p = pById(IO); if (p && !p.via && H.fase === "gioco" && H.passo !== "ripresa") mossa(p, m); },
      onEsci: function () {
        function via() { uscito = true; ferma(); fermaBot(); if (!prova) t.ricorda(null); rete.chiudi(); t.esci(); }
        if (H.fase === "gioco") return prova ? t.conferma("Uscire dalla prova?", null, "Esci", via) : t.conferma("Chiudere la partita per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };
    if (prova) { H.codice = "PROVA"; H.pronta = true; comincia(); }   // 🧪 niente saletta: si comincia subito
    else if (riprendo) { if (H.fase === "gioco") respiro(respiroMs); else bd(); } else bd();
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
  var MIA = { mano: [], per: 0, chi: null, colpiti: [], giro: 0, partita: -1 };
  function riceviPriv(m) {
    if (!m) return;
    if (m.t === "avv" || m.t === "priv") { avviso(m.testo); if (UI) { UI.inviando = false; UI.kVas = null; vassoio(UI); } return; }
    if (m.t !== "mano") return;
    var prima = MIA;
    MIA = { mano: Array.isArray(m.mano) ? m.mano.filter(function (x) { return MALUS[x]; }) : [], per: +m.per || 0, chi: m.chi || null,
      colpiti: Array.isArray(m.colpiti) ? m.colpiti : [], giro: +m.giro || 0, partita: m.partita };
    if (UI) {
      UI.inviando = false;
      if (MIA.chi && MIA.per && !(prima.chi && prima.per === MIA.per)) { suona("tira"); UI.sel = null; }   // (niente avviso: il vassoio dice già «✅ Malus tirato a …», 5 dic 2026)
      if (UI.sel && MIA.mano.indexOf(UI.sel) < 0) UI.sel = null;
      UI.kVas = null; vassoio(UI);
    }
  }

  // =========================================================
  //  DISEGNO
  // =========================================================
  var UI = null, FIN = null;
  function disegna(t, vm, cb) {
    if (vm.fase === "lobby") { UI = FIN = null; return lobby(t, vm, cb); }
    if (vm.fase === "fine") {
      if (UI) { UI.loopOn = false; if (UI.D) togliEffetti(UI, UI.D); UI = null; }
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
  function nomeIn(vm, id, myId) { if (id === myId) return "te"; var p = vm.players.filter(function (x) { return x.id === id; })[0]; return p ? p.nome : "?"; }

  function creaSchermo(t, cb) {
    stile();
    var el = t.el, s = t.schermata({}); s.classList.add("quiz-piena");
    var ui = { t: t, el: el, s: s, chip: {}, vista: null, guardo: false, aspetto: false, faccine: null, loopOn: false, sel: null, inviando: false, kVas: null, D: null, fine: 0 };
    ui.info = el("div", { class: "quiz-info" });
    var esci = el("button", { class: "quiz-esci", "aria-label": "Esci", text: "‹", onclick: function () { if (ui.cb) ui.cb.onEsci(); } });
    ui.punti = el("div", { class: "quiz-punti" });
    ui.centro = el("div", { class: "quiz-centro" });
    ui.vVoto = vistaVoto(ui); ui.vArg = vistaArg(ui); ui.vDom = vistaDom(ui);
    ui.vAttesa = { box: el("div", { class: "quiz-v quiz-vattesa" }) };
    [ui.vVoto, ui.vArg, ui.vDom, ui.vAttesa].forEach(function (v) { ui.centro.appendChild(v.box); });
    ui.vas = el("div", { class: "quiz-vassoio via" });
    ui.avviso = el("div", { class: "quiz-avviso" });
    ui.targa = !!t.guarda && !t.eliminazione;
    ui.scena = el("div", { class: "quiz-scena" + (ui.targa ? " quiz-con-targa" : "") }, [el("div", { class: "quiz-barra" }, [esci, ui.info]), ui.punti, ui.centro, ui.vas, ui.avviso]);
    s._contenuto.appendChild(ui.scena);
    t.mostra(s);
    return ui;
  }

  function aggiorna(ui, vm, cb) {
    ui.vm = vm; ui.cb = cb;
    var io = null; vm.players.forEach(function (p) { if (p.id === cb.myId) io = p; });
    ui.guardo = !io || io.via;
    ui.aspetto = (vm.prossimi || []).some(function (p) { return p.id === cb.myId; });
    if (MIA.partita !== vm.partita) { MIA = { mano: [], per: 0, chi: null, colpiti: [], giro: 0, partita: vm.partita }; ui.sel = null; }
    ui.fine = Date.now() + (vm.resta || 0);
    // la riga in alto (5 dic 2026: la domanda la dice già la riga della categoria, «Domanda 1 di 3»; «Guardi» la targhetta di chi guarda col link)
    var base = "Categoria " + vm.giro + " di " + vm.giri;
    var info = vm.passo === "ripresa" ? "🔁 Si riprende" : (ui.aspetto ? "✋ Entri alla prossima categoria · " : ui.guardo && !ui.targa ? "👀 Guardi · " : "") + base;
    if (ui.info.textContent !== info) ui.info.textContent = info;
    chips(ui, vm, cb);
    var vista = vm.passo === "ripresa" ? "attesa" : (vm.passo === "voto" || vm.passo === "scelta") ? "voto" : vm.passo === "argomento" ? "arg" : "dom";
    if (ui.vista !== vista) {
      ui.vista = vista;
      ui.vVoto.box.classList.toggle("on", vista === "voto");
      ui.vArg.box.classList.toggle("on", vista === "arg");
      ui.vDom.box.classList.toggle("on", vista === "dom");
      ui.vAttesa.box.classList.toggle("on", vista === "attesa");
      if (vista !== "dom" && ui.D) { togliEffetti(ui, ui.D); ui.D = null; }
    }
    if (vista === "voto") aggiornaVoto(ui, vm, cb);
    else if (vista === "arg") aggiornaArg(ui, vm);
    else if (vista === "dom") aggiornaDom(ui, vm, cb);
    else attesaRipresa(ui, vm);
    vassoio(ui);
    if (ui.guardo && !ui.targa && !ui.faccine) { ui.faccine = ui.t.faccine(); if (ui.faccine) ui.scena.insertBefore(ui.faccine, ui.avviso); }
    if (ui.faccine) ui.faccine.style.display = ui.guardo ? "" : "none";
    avviaLoop(ui);
  }

  // ----- i punteggi in alto: nome, punti, ✓ chi ha votato o risposto, i malus ricevuti in questa domanda -----
  function chips(ui, vm, cb) {
    ui.punti.classList.toggle("tanti", vm.players.length > 6);
    ui.punti.classList.toggle("guardo", !!ui.guardo);   // 👀 chi guarda vede la ✓ di chi ha già risposto (mai cosa: le risposte solo al risultato)
    var kc = vm.dom ? vm.dom.k : "";
    var fatti = vm.passo === "domanda" ? (vm.risposto || []) : vm.passo === "voto" ? Object.keys(vm.voti || {}) : [];
    vm.players.forEach(function (p) {
      var c = ui.chip[p.id];
      if (!c) {
        c = ui.chip[p.id] = { box: ui.el("div", { class: "quiz-chip" }), mal: ui.el("span", { class: "mal" }), ok: ui.el("i", { class: "ok", text: "✓" }), nome: ui.el("span", { class: "nm" }), pt: ui.el("b"), bolla: ui.el("span", { class: "quiz-bolla" }), km: null, kb: null };
        c.box.appendChild(c.ok); c.box.appendChild(c.mal); c.box.appendChild(c.nome); c.box.appendChild(c.pt); c.box.appendChild(c.bolla);
        ui.punti.appendChild(c.box);
      }
      var nm = (p.forse ? "📶 " : "") + p.nome;
      if (c.nome.textContent !== nm) c.nome.textContent = nm;
      var pt = fmtN(p.punti); if (c.pt.textContent !== pt) c.pt.textContent = pt;
      c.pt.classList.toggle("neg", p.punti < 0);
      c.box.classList.toggle("io", p.id === cb.myId);
      c.box.classList.toggle("via", !!p.via || !!p.forse);
      c.box.classList.toggle("fatto", fatti.indexOf(p.id) >= 0);
      var miei = (vm.colpi || []).filter(function (x) { return x.a === p.id; });
      var km = kc + "|" + miei.map(function (x) { return x.m; }).join(",");
      if (c.km !== km) { c.km = km; vuota(c.mal); miei.forEach(function (x) { c.mal.appendChild(ico(ui.el, MALUS[x.m].f, MALUS[x.m].e)); }); c.box.classList.toggle("colpito", miei.length > 0); }
      // a risultato: «+420» verde o «−380» rosso che sale
      if (vm.passo === "risultato" && vm.ris && vm.ris.presi[p.id]) {
        var kb = kc + "|" + vm.nq;
        if (c.kb !== kb) {
          c.kb = kb; var n = vm.ris.presi[p.id];
          c.bolla.textContent = conSegno(n); c.bolla.classList.toggle("neg", n < 0);
          c.bolla.style.minWidth = (c.pt.offsetWidth + 6) + "px";   // (copre tutto il numero dei punti)
          c.bolla.classList.remove("su"); void c.bolla.offsetWidth; c.bolla.classList.add("su");
        }
      }
    });
    Object.keys(ui.chip).forEach(function (id) { if (!vm.players.some(function (p) { return p.id === id; })) { ui.punti.removeChild(ui.chip[id].box); delete ui.chip[id]; } });
  }

  // ----- il VOTO: tre categorie, ognuno tocca la sua (si può cambiare finché c'è tempo) -----
  function vistaVoto(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-vvoto" });
    var v = { box: box, tit: el("div", { class: "quiz-vtitolo", text: "Che categoria giochiamo?" }), sotto: el("div", { class: "quiz-vsotto" }),
      bar: el("i"), opz: el("div", { class: "quiz-opzs" }), card: [], k: null, kLuce: null, luce: null, lit: -1, vinto: false, mio: null };
    v.barra = el("div", { class: "quiz-vbar" }, [v.bar]);
    [v.tit, v.barra, v.opz, v.sotto].forEach(function (n) { box.appendChild(n); });
    return v;
  }
  function aggiornaVoto(ui, vm, cb) {
    var v = ui.vVoto, k = vm.partita + "|" + vm.giro + "|" + (vm.opz || []).join(",") + "|" + (vm.rip || 0);
    if (v.k !== k) {   // tre carte nuove
      v.k = k; vuota(v.opz); v.card = []; v.kLuce = null; v.luce = null; v.lit = -1; v.vinto = false; v.mio = null;
      (vm.opz || []).forEach(function (id) {
        var a = argDi(id);
        var n = ui.el("b", { class: "n" }), vt = ui.el("span", { class: "vt" });
        var b = ui.el("button", { class: "quiz-opz", onclick: function () {
          if (ui.guardo || !ui.vm || ui.vm.passo !== "voto" || v.mio === id) return;
          v.mio = id; segnaVoto(ui);
          ui.cb.onMossa({ a: "voto", c: id });
          suona("voto");
        } }, [ico(ui.el, a.em, a.icona, "", true), ui.el("span", { class: "tt" }, [ui.el("span", { class: "nm", text: a.nome }), vt]), n]);
        b.style.setProperty("--qc", a.colore);
        v.opz.appendChild(b); v.card.push({ b: b, n: n, vt: vt, id: id });
      });
      v.box.classList.remove("entra"); void v.box.offsetWidth; v.box.classList.add("entra");
    }
    if (vm.voti && vm.voti[cb.myId]) v.mio = vm.voti[cb.myId];
    // chi ha votato cosa (i voti sono a vista)
    v.card.forEach(function (c) {
      var chi = vm.players.filter(function (p) { return !p.via && vm.voti && vm.voti[p.id] === c.id; });
      var n = chi.length ? String(chi.length) : "";
      if (c.n.textContent !== n) c.n.textContent = n;
      var t2 = chi.map(function (p) { return p.id === cb.myId ? "tu" : p.nome; }).join(", ");
      if (c.vt.textContent !== t2) c.vt.textContent = t2;
      c.b.disabled = ui.guardo || vm.passo !== "voto";
    });
    segnaVoto(ui);
    var sotto = vm.passo === "scelta" ? (vm.luce && vm.luce.seq.length > 1 ? "Pari! Decide la luce…" : "") :
      ui.guardo ? "👀 Votano gli altri" : v.mio ? "Hai votato: puoi cambiare finché c'è tempo" : "Tocca la categoria che vuoi giocare";
    if (v.sotto.textContent !== sotto) v.sotto.textContent = sotto;
    v.barra.style.visibility = vm.passo === "voto" ? "" : "hidden";
    if (vm.passo === "scelta" && vm.luce) {
      var kl = k + "|" + vm.nq;
      if (v.kLuce !== kl) { v.kLuce = kl; v.luce = { seq: vm.luce.seq, dur: vm.luce.dur, t0: Date.now() - Math.max(0, vm.luce.dur - (vm.luce.resta || 0)) }; v.lit = -1; v.vinto = false; }
    }
  }
  function segnaVoto(ui) { var v = ui.vVoto; v.card.forEach(function (c) { c.b.classList.toggle("mio", !!v.mio && c.id === v.mio); }); }
  function tempoVoto(ui) {
    var v = ui.vVoto, vm = ui.vm; if (!vm) return false;
    if (vm.passo === "voto") {
      var f = Math.max(0, Math.min(1, (ui.fine - Date.now()) / 8000));
      v.bar.style.transform = "scaleX(" + f.toFixed(4) + ")";
      return f > 0;
    }
    if (vm.passo !== "scelta" || !v.luce || v.vinto) return false;
    var L = v.luce, el = Date.now() - L.t0, n = L.seq.length;
    if (L.dur > 0 && el < L.dur) {
      var i = L.seq[Math.min(n - 1, Math.floor(el / (L.dur / n)))];
      if (i !== v.lit) { v.lit = i; v.card.forEach(function (c, j) { c.b.classList.toggle("luce", j === i); }); if (!ui.guardo) suona("luce"); }
      return true;
    }
    v.vinto = true;
    var w = L.seq[n - 1];
    v.card.forEach(function (c, j) { c.b.classList.remove("luce"); c.b.classList.toggle("vince", j === w); c.b.classList.toggle("spenta", j !== w); });
    suona("vince");
    return false;
  }

  // ----- l'annuncio della categoria col conto (qui si tirano i malus per la domanda 1) -----
  function vistaArg(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-varg" });
    var v = { box: box, ico: el("div", { class: "quiz-aico" }), nome: el("div", { class: "quiz-anome" }), dn: el("div", { class: "quiz-adn" }), conto: el("div", { class: "quiz-aconto" }), k: null, ultimo: null };
    box.appendChild(v.ico); box.appendChild(v.nome); box.appendChild(v.dn); box.appendChild(v.conto);
    return v;
  }
  function aggiornaArg(ui, vm) {
    var v = ui.vArg, a = argDi(vm.cat), k = vm.partita + "|" + vm.giro + "|" + (vm.rip || 0) + "|" + ui.guardo;
    if (v.k === k) return;
    v.k = k;
    vuota(v.ico); v.ico.appendChild(ico(ui.el, a.em, a.icona, "", true));
    v.nome.textContent = a.nome; v.box.style.setProperty("--qc", a.colore);
    // (chi gioca ha il vassoio, che dice già dei malus: qui solo «3 domande», 5 dic 2026)
    v.dn.textContent = !ui.guardo ? "3 domande" : vm.giro === 1 ? "3 domande · alla prima niente malus" : "3 domande · si tirano i malus";
    v.ultimo = null;
    v.box.classList.remove("entra"); void v.box.offsetWidth; v.box.classList.add("entra");
    if (!ui.guardo) suona("arg");
  }
  function contoArg(ui) {
    var v = ui.vArg, s = Math.max(0, Math.ceil((ui.fine - Date.now()) / 1000));
    if (s !== v.ultimo) { v.ultimo = s; v.conto.textContent = s > 0 ? String(s) : "Via!"; if (!ui.guardo && s > 0 && s <= 3) suona("conto"); }
    return s > 0;
  }

  // ----- la DOMANDA -----
  function vistaDom(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-vdom" });
    var v = { box: box };
    v.cat = el("span", { class: "quiz-dcat" }); v.lato = el("span", { class: "quiz-dlato" });
    v.testa = el("div", { class: "quiz-dtesta" }, [v.cat, el("span", { class: "sp" }), v.lato]);
    v.colpi = el("div", { class: "quiz-colpi" });
    v.qtx = el("span", { class: "tx" });
    v.q = el("div", { class: "quiz-q" }, [v.qtx]);
    v.barra = el("i"); v.pt = el("span", { class: "quiz-pt" });
    v.riga = el("div", { class: "quiz-riga" }, [el("div", { class: "quiz-barrat" }, [v.barra]), v.pt]);
    v.esito = el("div", { class: "quiz-esito" });
    v.tiri = el("div", { class: "quiz-tiri" });
    v.risp = el("div", { class: "quiz-risp" });
    v.btn = []; v.tx = []; v.chi = [];
    for (var i = 0; i < 4; i++) (function (i) {
      var tx = el("span", { class: "tx" }), chi = el("span", { class: "quiz-chi" });
      var b = el("button", { class: "quiz-r", onclick: function () { rispondi(ui, i); } }, [tx, chi]);
      v.btn.push(b); v.tx.push(tx); v.chi.push(chi); v.risp.appendChild(b);
    })(i);
    v.fx = el("div", { class: "quiz-fx" });   // le bombe e il fumo: sopra a tutto
    [v.testa, v.colpi, v.q, v.riga, v.esito, v.tiri, v.risp, v.fx].forEach(function (n) { box.appendChild(n); });
    // se lo schermo cambia misura a metà domanda (la barra del browser che sparisce, il telefono girato) si rimisura tutto
    if (window.ResizeObserver) new ResizeObserver(function () { rimisura(ui); }).observe(box);
    return v;
  }
  function rosicchia(tx, seed, q) {   // 🐛 il tarlo: si mangia circa q delle lettere (mai la prima)
    var r = rndDa(seed), out = "";
    for (var i = 0; i < tx.length; i++) { var c = tx[i]; out += (i > 0 && /[A-Za-zÀ-ÿ0-9]/.test(c) && r() < q) ? "•" : c; }
    return out;
  }
  function aggiornaDom(ui, vm, cb) {
    var v = ui.vDom; if (!vm.dom) return;
    var D = ui.D;
    if (!D || D.k !== vm.dom.k) {   // una domanda nuova: si prepara una volta
      if (D) togliEffetti(ui, D);
      var miei = vm.passo === "domanda" && !ui.guardo ? (vm.colpi || []).filter(function (c) { return c.a === cb.myId; }) : [];
      var tipi = {}; miei.forEach(function (c) { tipi[c.m] = c; });
      var T = vm.T || T_BASE, fr = !!tipi.fretta;
      D = ui.D = { k: vm.dom.k, r: vm.dom.r.slice(), q: vm.dom.q, tipi: tipi, miei: miei, t0: Date.now() - (vm.dopo || 0), T: T, fretta: fr, lim: limDi(T, fr),
        risposto: null, ms: 0, scaduto: false, pos: [0, 1, 2, 3], giostraN: 0, gelo: null, melma: null, bombe: null, fumo: null, blocco: 0, kRis: null, ultimoPt: null, ultimoLato: null };
      var a = argDi(vm.cat);
      vuota(v.cat); v.cat.appendChild(ico(ui.el, a.em, a.icona)); v.cat.appendChild(ui.el("span", { text: a.nome }));
      v.box.style.setProperty("--qc", a.colore);
      var qt = vm.dom.q; if (tipi.tarlo) qt = rosicchia(qt, semeDi(D.k + "|q|" + cb.myId), 0.3);
      v.qtx.textContent = qt; v.qtx.className = "tx" + (tipi.specchio ? " specchio" : "");
      v.btn.forEach(function (b, i) {
        b.className = "quiz-r"; b.disabled = false; b.style.order = i;
        var t0 = D.r[i]; if (tipi.tarlo) t0 = rosicchia(t0, semeDi(D.k + "|" + i + "|" + cb.myId), 0.36);
        v.tx[i].textContent = t0; v.tx[i].className = "tx" + (tipi.specchio ? " specchio" : "");
        v.chi[i].textContent = "";
      });
      v.risp.className = "quiz-risp" + (ui.guardo ? " guardo" : "");
      v.box.classList.remove("ris", "stretta", "strettissima");
      v.riga.classList.toggle("fretta", fr);
      v.riga.classList.add("fermo");
      v.barra.style.transform = "scaleX(1)"; v.pt.textContent = fmtN(PUNTI);
      vuota(v.tiri); v.esito.textContent = "";
      // chi mi ha colpito, coi nomi: «🟢 Melma · Paky»
      vuota(v.colpi);
      miei.forEach(function (c) {
        v.colpi.appendChild(ui.el("span", { class: "quiz-colpo" }, [ico(ui.el, MALUS[c.m].f, MALUS[c.m].e), ui.el("span", { text: MALUS[c.m].nome + " da " + nomeIn(vm, c.da, cb.myId) })]));
      });
      v.colpi.classList.toggle("on", miei.length > 0);
      // 👀 (5 dic 2026, il Cervello) chi guarda vede anche il gioco dei malus: chi li ha tirati a chi, per 2,6 s sopra i punteggi
      if (ui.guardo && vm.passo === "domanda" && (vm.colpi || []).length) {
        avviso(null, (vm.colpi || []).map(function (c) {
          return ui.el("span", { class: "quiz-tiro" }, [ico(ui.el, MALUS[c.m].f, MALUS[c.m].e), ui.el("span", { text: nomeIn(vm, c.da, null) + " → " + nomeIn(vm, c.a, null) })]);
        }));
      }
      if (miei.length) {
        // (chi e cosa lo dicono già le etichette sopra la domanda: qui solo il colpo; niente emoji del telefono, 🪞 sui telefoni vecchi non c'è)
        avviso(miei.length === 1 ? "💥 Ti hanno colpito!" : "💥 Ti hanno colpito " + miei.length + " volte!");
        suona("colpo"); vibra([60, 40, 60]);
      }
      // dopo una ricarica il mio telefono non sa quale avevo toccato: la risposta c'è già (e niente malus)
      var giaRisposto = vm.passo === "domanda" && !ui.guardo && (vm.risposto || []).indexOf(cb.myId) >= 0;
      if (giaRisposto) { D.risposto = -1; chiudi(ui); v.pt.textContent = "✓"; }
      if (vm.passo === "domanda" && !ui.guardo && !giaRisposto) suona("via");
      requestAnimationFrame(function () {
        if (ui.D !== D) return;
        adattaDom(ui);
        D.misW = v.box.clientWidth; D.misH = v.box.clientHeight;
        if (vm.passo === "domanda" && !ui.guardo && D.risposto == null) mettiEffetti(ui);
      });
    }
    if (vm.passo === "risultato" && vm.ris) mostraRisultato(ui, vm, cb);
  }
  function adattaDom(ui) {
    var b = ui.vDom.box; if (!b.classList.contains("on")) return;
    b.classList.remove("stretta", "strettissima");
    // (+4: il bordo del ghiaccio esce di 3 px dalle risposte, non conta)
    if (b.scrollHeight > b.clientHeight + 4) { b.classList.add("stretta"); if (b.scrollHeight > b.clientHeight + 4) { b.classList.remove("stretta"); b.classList.add("strettissima"); } }
  }
  // lo schermo ha cambiato misura: le scritte si rifanno, le chiazze di melma tornano sopra i loro riquadri, le bombe restano dentro
  function rimisura(ui) {
    var D = ui.D, v = ui.vDom; if (!D || !v.box.classList.contains("on")) return;
    var W = v.box.clientWidth, Hh = v.box.clientHeight;
    if (!W || (D.misW === W && D.misH === Hh)) return;
    D.misW = W; D.misH = Hh;
    var M = D.melma;   // (le gocce escono sotto il riquadro: mentre si misura non ci sono)
    if (M) M.ch.forEach(function (K) { K.box.style.display = "none"; });
    adattaDom(ui);
    if (M) { M.ch.forEach(function (K) { K.box.style.display = ""; }); posMelma(ui); }
    if (D.bombe) { D.bombe.W = W; D.bombe.Hh = Hh; D.bombe.top = Math.max(0, v.q.offsetTop - 10); }
  }
  function mettiEffetti(ui) {
    var D = ui.D; if (!D) return;
    if (D.tipi.ghiaccio) mettiGhiaccio(ui);
    if (D.tipi.melma) mettiMelma(ui);
    if (D.tipi.bombe) mettiBombe(ui);
  }
  function tempoDom(ui) {
    var D = ui.D, v = ui.vDom, vm = ui.vm; if (!D || !vm) return false;
    if (vm.passo === "risultato") {   // il conto per la domanda dopo
      var s = Math.max(0, Math.ceil((ui.fine - Date.now()) / 1000));
      var lato = vm.nd < DOM_GIRO ? (s > 0 ? "Domanda " + (vm.nd + 1) + " tra " + s : "Domanda " + (vm.nd + 1)) : vm.giro >= vm.giri ? "Ultima domanda" : "Fine categoria";
      if (lato !== D.ultimoLato) { D.ultimoLato = lato; v.lato.textContent = lato; }
      return s > 0 && vm.nd < DOM_GIRO;
    }
    if (vm.passo !== "domanda") return false;
    var ora = Date.now(), el = ora - D.t0, dt = D.ultimoT ? Math.min(60, ora - D.ultimoT) : 16; D.ultimoT = ora;
    var lato2 = "Domanda " + vm.nd + " di " + DOM_GIRO; if (lato2 !== D.ultimoLato) { D.ultimoLato = lato2; v.lato.textContent = lato2; }
    var f = D.fretta ? D.T.fermoF : D.T.fermo, sc = D.fretta ? D.T.scendeF : D.T.scende;
    if (D.risposto == null) {
      var fermo = el <= f;
      v.riga.classList.toggle("fermo", fermo);
      v.barra.style.transform = "scaleX(" + (fermo ? 1 : Math.max(0, 1 - (el - f) / sc)).toFixed(4) + ")";
      var pt = valore(el, D.T, D.fretta);
      if (pt !== D.ultimoPt) { D.ultimoPt = pt; v.pt.textContent = fmtN(pt); }
      if (el >= D.lim && !D.scaduto) { D.scaduto = true; if (!ui.guardo) { chiudi(ui); v.pt.textContent = "⏰"; togliEffetti(ui, D); } }
    }
    if (D.tipi.giostra && D.risposto == null && !D.scaduto && D.giostraN < 2 && el >= D.lim * (D.giostraN ? 0.6 : 0.3)) giostra(ui);
    if (D.bombe && !D.scaduto && D.risposto == null) muoviBombe(ui, dt);
    if (D.fumo && ora >= D.fumo.fine) togliFumo(ui);
    return !D.scaduto || !!D.fumo;
  }
  function chiudi(ui) { ui.vDom.risp.classList.add("chiuse"); ui.vDom.btn.forEach(function (b) { b.disabled = true; }); }
  function rispondi(ui, i) {
    var D = ui.D, v = ui.vDom;
    if (!D || D.risposto != null || ui.guardo || !ui.vm || ui.vm.passo !== "domanda") return;
    var ora = Date.now(), el = ora - D.t0;
    if (el < 0 || el > D.lim) return;
    // un malus non fa MAI toccare una risposta per sbaglio: col fumo, col ghiaccio o un attimo dopo un cambio niente risposte
    if (D.fumo || ora < D.blocco || (D.gelo && D.gelo.n > 0)) return;
    D.risposto = i; D.ms = el;
    v.btn[i].classList.add("scelta"); chiudi(ui);
    v.pt.textContent = "✓";
    togliEffetti(ui, D);
    ui.cb.onMossa({ a: "risp", k: D.k, i: i, ms: Math.round(el) });
    suona("tocco");
  }
  // 🧊 il ghiaccio: sopra le risposte (si leggono), servono 4 tocchi per romperlo; i tocchi li prende lui, mai le risposte
  function mettiGhiaccio(ui) {
    var D = ui.D, v = ui.vDom, el = ui.el;
    var badge = el("span", { class: "quiz-gb" }, [ico(el, "1f9ca", "🧊"), el("b", { text: "4" })]);
    var g = el("div", { class: "quiz-ghiaccio c0" }, [badge]);
    D.gelo = { el: g, b: badge.querySelector("b") || badge, n: 4 };
    g.addEventListener("pointerdown", function (e) { e.preventDefault(); e.stopPropagation(); colpoGhiaccio(ui); });
    v.risp.appendChild(g);
  }
  function colpoGhiaccio(ui) {
    var D = ui.D; if (!D || !D.gelo || D.gelo.n <= 0 || D.fumo || D.risposto != null) return;
    var G = D.gelo; G.n--;
    suona(G.n > 0 ? "crack" : "rompi"); vibra(12);
    if (G.n <= 0) {
      G.el.className = "quiz-ghiaccio rotto";
      D.blocco = Date.now() + 320;   // il tocco che lo rompe non diventa una risposta
      setTimeout(function () { if (G.el.parentNode) G.el.parentNode.removeChild(G.el); }, 300);
      return;
    }
    G.el.className = "quiz-ghiaccio c" + (4 - G.n);
    if (G.b) G.b.textContent = String(G.n);
  }
  // 🌀 la giostra: le risposte cambiano posto (il tocco segue la risposta; un attimo dopo il cambio niente tocchi)
  function giostra(ui) {
    var D = ui.D, v = ui.vDom;
    D.giostraN++;
    var r = rndDa(semeDi(D.k + "|giostra|" + D.giostraN)), nuova;
    do { nuova = D.pos.slice(); for (var i = 3; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = nuova[i]; nuova[i] = nuova[j]; nuova[j] = x; } }
    while (nuova.some(function (p, i) { return p === D.pos[i]; }));
    var prima = v.btn.map(function (b) { return b.getBoundingClientRect().top; });
    D.pos = nuova; v.btn.forEach(function (b, i) { b.style.order = nuova[i]; });
    posMelma(ui, prima);   // le chiazze di melma scivolano coi loro riquadri
    v.btn.forEach(function (b, i) {
      var dy = prima[i] - b.getBoundingClientRect().top;
      if (dy && b.animate) b.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: 430, easing: "cubic-bezier(.3,.8,.3,1)" });
    });
    D.blocco = Math.max(D.blocco, Date.now() + 480);
    suona("giostra");
  }
  // 🟢 la melma (5 dic 2026, il proprietario: «non vorrei che la melma coprisse tutto lo schermo… copre solamente i riquadri, così
  //   puoi pulire la parte centrale per vedere subito le risposte»): UNA CHIAZZA PER RISPOSTA, col bordo irregolare e qualche goccia
  //   che cola; la domanda si legge. Si toglie strofinando: quando il centro di un riquadro (dove c'è la scritta) è pulito, quella
  //   chiazza se ne va con lo «splat». Un tocco fermo dove ERA già pulito vale come tocco lì sotto (sul ghiaccio o sulla risposta):
  //   mai un tocco per sbaglio. Le chiazze stanno sopra i riquadri (anche quando la giostra li sposta o lo schermo cambia misura).
  var MELMA = { fuori: 10, gocce: 22, pennello: 24, cella: 9, basta: 0.8 };
  function mettiMelma(ui) {
    var D = ui.D, v = ui.vDom, M = { ch: [] };
    v.btn.forEach(function (b, i) { var K = chiazza(ui, b, i); if (K) M.ch.push(K); });
    if (M.ch.length) D.melma = M;
  }
  function chiazza(ui, b, i) {
    var D = ui.D, v = ui.vDom, bw = b.offsetWidth, bh = b.offsetHeight;
    if (!bw || bh < 20) return null;
    var F = MELMA.fuori, G = MELMA.gocce, W = bw + 2 * F, H = bh + F + G, dpr = Math.min(2, window.devicePixelRatio || 1);
    var box = document.createElement("div"); box.className = "quiz-melma";
    var c = document.createElement("canvas"); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    box.appendChild(c);
    var x = c.getContext("2d"); x.scale(dpr, dpr);
    disegnaChiazza(x, F, bw, bh, G, rndDa(semeDi(D.k + "|melma|" + i)));
    // il centro da pulire: dove c'è la scritta (un po' più largo), almeno metà del riquadro per lungo e per largo
    var br = b.getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(v.tx[i]);
    var tr = rg.getBoundingClientRect(); if (!tr.width) tr = { left: br.left + bw * 0.25, right: br.left + bw * 0.75, top: br.top + bh * 0.3, bottom: br.top + bh * 0.7 };
    var x0 = Math.max(4, Math.min(tr.left - br.left - 6, bw * 0.25)), x1 = Math.min(bw - 4, Math.max(tr.right - br.left + 6, bw * 0.75));
    var y0 = Math.max(3, Math.min(tr.top - br.top - 3, bh * 0.25)), y1 = Math.min(bh - 3, Math.max(tr.bottom - br.top + 3, bh * 0.75));
    var nx = Math.max(2, Math.ceil((x1 - x0) / MELMA.cella)), ny = Math.max(2, Math.ceil((y1 - y0) / MELMA.cella));
    var K = { i: i, box: box, c: c, x: x, dpr: dpr, bw: bw, bh: bh, F: F, G: G, z: { x0: x0 + F, y0: y0 + F, cw: (x1 - x0) / nx, ch: (y1 - y0) / ny, nx: nx, ny: ny },
      puliti: {}, n: 0, d: null, via: false };
    v.risp.appendChild(box);
    posChiazza(ui, K);
    function pos(e) { var r = box.getBoundingClientRect(); return { x: (e.clientX - r.left) * (bw / (r.width || bw)) + F, y: (e.clientY - r.top) * (bh / (r.height || bh)) + F }; }
    box.addEventListener("pointerdown", function (e) {
      e.preventDefault(); e.stopPropagation();
      if (D.fumo || K.via || D.risposto != null) return;
      var p = pos(e);
      K.d = { p: p, mosso: 0, era: pulitoIn(K, p) };   // se lì era GIÀ pulito il tocco fermo passa sotto (si guarda prima di pulire)
      pulisci(ui, K, p);
      try { box.setPointerCapture(e.pointerId); } catch (er) {}
    });
    box.addEventListener("pointermove", function (e) {
      if (!K.d || K.via) return;
      var p = pos(e), dx = p.x - K.d.p.x, dy = p.y - K.d.p.y, d = Math.hypot(dx, dy), passi = Math.max(1, Math.ceil(d / 8));
      for (var k = 1; k <= passi && !K.via; k++) pulisci(ui, K, { x: K.d.p.x + dx * k / passi, y: K.d.p.y + dy * k / passi });
      if (K.d) { K.d.mosso += d; K.d.p = p; }   // (se la chiazza è appena andata via col suo «splat», il dito non c'è più)
    });
    function su(e) {
      var d = K.d; K.d = null;
      if (!d || d.mosso > 10 || !d.era || K.via || e.type !== "pointerup") return;
      // un tocco fermo dove si vedeva già sotto: vale come tocco lì (sul ghiaccio o sulla risposta)
      box.style.pointerEvents = "none";
      var sotto = document.elementFromPoint(e.clientX, e.clientY);
      box.style.pointerEvents = "";
      if (!sotto || !sotto.closest) return;
      if (sotto.closest(".quiz-ghiaccio")) return colpoGhiaccio(ui);
      var bt = sotto.closest(".quiz-r"); if (bt) { var j = ui.vDom.btn.indexOf(bt); if (j >= 0) rispondi(ui, j); }
    }
    box.addEventListener("pointerup", su); box.addEventListener("pointercancel", su);
    return K;
  }
  // il disegno: la chiazza intorno al riquadro (bordo che si gonfia e rientra), le gocce che colano sotto, macchie, bolle e un filo di luce
  function disegnaChiazza(x, F, bw, bh, G, rnd) {
    var r = Math.min(20, bh / 2 - 1), ox = F, oy = F;
    var lati = [[bw - 2 * r, 0], [Math.PI * r / 2, 1], [bh - 2 * r, 0], [Math.PI * r / 2, 1], [bw - 2 * r, 0], [Math.PI * r / 2, 1], [bh - 2 * r, 0], [Math.PI * r / 2, 1]];
    var P = lati.reduce(function (s, l) { return s + Math.max(0, l[0]); }, 0);
    function base(s) {   // il punto del riquadro (angoli tondi) a distanza s lungo il bordo, e la sua normale verso fuori
      var cx = [ox + bw - r, ox + bw - r, ox + r, ox + r], cy = [oy + r, oy + bh - r, oy + bh - r, oy + r];
      for (var k = 0; k < 8; k++) {
        var L = Math.max(0, lati[k][0]);
        if (s <= L || k === 7) {
          var t = L ? Math.min(1, s / L) : 0, q = k >> 1;
          if (!lati[k][1]) {
            if (q === 0) return [ox + r + t * (bw - 2 * r), oy, 0, -1];
            if (q === 1) return [ox + bw, oy + r + t * (bh - 2 * r), 1, 0];
            if (q === 2) return [ox + bw - r - t * (bw - 2 * r), oy + bh, 0, 1];
            return [ox, oy + bh - r - t * (bh - 2 * r), -1, 0];
          }
          var a = -Math.PI / 2 + (q * Math.PI / 2) + t * Math.PI / 2;
          return [cx[q] + Math.cos(a) * r, cy[q] + Math.sin(a) * r, Math.cos(a), Math.sin(a)];
        }
        s -= L;
      }
    }
    // il bordo: onde grandi e lente (bozzi e rientri) più onde piccole; rientra al massimo di 4 px (si vede un pezzo di riquadro, mai la scritta)
    var n = Math.max(28, Math.round(P / 7)), k1 = 2 + Math.floor(rnd() * 3), k2 = 6 + Math.floor(rnd() * 4), f1 = rnd() * 6.3, f2 = rnd() * 6.3, pts = [];
    for (var j = 0; j < n; j++) {
      var p = base(j / n * P), t = j / n;
      var o = 3 + 3.6 * Math.sin(t * 6.283 * k1 + f1) + 1.7 * Math.sin(t * 6.283 * k2 + f2) + (rnd() - 0.5) * 1.6;
      o = Math.max(-4, Math.min(F - 1, o));
      pts.push([p[0] + p[2] * o, p[1] + p[3] * o]);
    }
    function bordo() {   // la curva morbida che passa per i punti
      x.beginPath();
      var m0 = [(pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2]; x.moveTo(m0[0], m0[1]);
      for (var j = 0; j < n; j++) { var a = pts[j], b = pts[(j + 1) % n]; x.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
      x.closePath();
    }
    var g = x.createLinearGradient(0, oy - F, 0, oy + bh + G);
    g.addColorStop(0, "#7ee352"); g.addColorStop(0.5, "#43b02c"); g.addColorStop(1, "#227f18");
    x.fillStyle = g;
    // le gocce che colano dal bordo di sotto (2 o 3, mai negli angoli)
    var ng = bw > 220 ? 3 : 2, yb = oy + bh;
    for (var d = 0; d < ng; d++) {
      var xd = ox + r + 12 + (bw - 2 * r - 24) * ((d + 0.2 + rnd() * 0.6) / ng), w = 4 + rnd() * 4, L = 9 + rnd() * (G - 12), rb = w * 0.6;
      x.beginPath(); x.moveTo(xd - w - 3, yb - 3);
      x.bezierCurveTo(xd - w * 0.5, yb + 1, xd - rb, yb + L * 0.45, xd - rb, yb + L);
      x.arc(xd, yb + L, rb, Math.PI, 0, true);
      x.bezierCurveTo(xd + rb, yb + L * 0.45, xd + w * 0.5, yb + 1, xd + w + 3, yb - 3);
      x.closePath(); x.fill();
      x.beginPath(); x.arc(xd - rb * 0.35, yb + L - rb * 0.2, rb * 0.3, 0, Math.PI * 2); x.fillStyle = "rgba(230,255,210,.7)"; x.fill(); x.fillStyle = g;
    }
    bordo(); x.fill();
    for (var e = 0, ne = 2 + Math.floor(rnd() * 3); e < ne; e++) {   // qualche schizzo staccato, sopra e ai lati
      var lato = rnd(), ex, ey, er = 1.5 + rnd() * 2;
      if (lato < 0.6) { ex = ox + r + rnd() * (bw - 2 * r); ey = 2 + er + rnd() * 2; }
      else { ex = lato < 0.8 ? 2 + er : ox + bw + F - 2 - er; ey = oy + r + rnd() * Math.max(1, bh - 2 * r); }
      x.beginPath(); x.arc(ex, ey, er, 0, Math.PI * 2); x.fill();
    }
    x.save(); bordo(); x.clip();
    var area = bw * bh;
    for (var s = 0, ns = Math.round(area / 900); s < ns; s++) {   // macchie più chiare e più scure
      var sx = ox + rnd() * bw, sy = oy + rnd() * bh, sw = 8 + rnd() * Math.min(34, bh * 0.6);
      x.beginPath(); x.ellipse(sx, sy, sw, sw * (0.45 + rnd() * 0.45), rnd() * 3, 0, Math.PI * 2);
      x.fillStyle = rnd() < 0.5 ? "rgba(160,245,100," + (0.22 + rnd() * 0.3).toFixed(2) + ")" : "rgba(20,90,20," + (0.18 + rnd() * 0.25).toFixed(2) + ")";
      x.fill();
    }
    for (var u = 0, nu = Math.round(area / 1400); u < nu; u++) {   // le bolle
      var ux = ox + rnd() * bw, uy = oy + rnd() * bh, ur = 2 + rnd() * Math.min(6, bh * 0.08);
      x.beginPath(); x.arc(ux, uy, ur, 0, Math.PI * 2); x.fillStyle = "rgba(190,255,150,.35)"; x.fill();
      x.lineWidth = 1; x.strokeStyle = "rgba(225,255,200,.7)"; x.stroke();
      x.beginPath(); x.arc(ux - ur * 0.35, uy - ur * 0.35, ur * 0.28, 0, Math.PI * 2); x.fillStyle = "rgba(255,255,255,.85)"; x.fill();
    }
    bordo(); x.lineWidth = 6; x.strokeStyle = "rgba(205,255,170,.28)"; x.stroke();   // la luce appena dentro il bordo
    x.restore();
    bordo(); x.lineWidth = 1.6; x.strokeStyle = "rgba(18,80,16,.6)"; x.stroke();
  }
  // la chiazza sopra il suo riquadro (stessa misura; la tela esce un po' ai lati e sotto per il bordo e le gocce)
  function posChiazza(ui, K) {
    var b = ui.vDom.btn[K.i], bw = b.offsetWidth, bh = b.offsetHeight, sx = bw / K.bw, sy = bh / K.bh, s = K.box.style, cs = K.c.style;
    s.left = b.offsetLeft + "px"; s.top = b.offsetTop + "px"; s.width = bw + "px"; s.height = bh + "px";
    s.zIndex = 7 - (ui.D.pos[K.i] || 0);   // quella più in alto sopra: le sue gocce colano sulla chiazza di sotto
    cs.left = (-K.F * sx).toFixed(1) + "px"; cs.top = (-K.F * sy).toFixed(1) + "px";
    cs.width = ((K.bw + 2 * K.F) * sx).toFixed(1) + "px"; cs.height = ((K.bh + K.F + K.G) * sy).toFixed(1) + "px";
  }
  // tutte le chiazze al loro posto; con prima (le altezze di prima, per riquadro) scivolano come i riquadri della giostra
  function posMelma(ui, prima) {
    var M = ui.D && ui.D.melma; if (!M) return;
    M.ch.forEach(function (K) {
      if (K.via) return;
      posChiazza(ui, K);
      if (prima && K.box.animate) {
        var dy = prima[K.i] - K.box.getBoundingClientRect().top;
        if (dy) K.box.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: 430, easing: "cubic-bezier(.3,.8,.3,1)" });
      }
    });
  }
  function pulitoIn(K, p) {   // in quel punto la melma è già tolta?
    if (p.x < 0 || p.y < 0 || p.x >= K.bw + 2 * K.F || p.y >= K.bh + K.F + K.G) return true;
    try { return K.x.getImageData(Math.floor(p.x * K.dpr), Math.floor(p.y * K.dpr), 1, 1).data[3] < 60; } catch (e) { return false; }
  }
  function pulisci(ui, K, p) {
    if (K.via) return;
    var R = MELMA.pennello, x = K.x, z = K.z;
    x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(p.x, p.y, R, 0, Math.PI * 2); x.fill(); x.globalCompositeOperation = "source-over";
    var c0 = Math.max(0, Math.floor((p.x - R - z.x0) / z.cw)), c1 = Math.min(z.nx - 1, Math.floor((p.x + R - z.x0) / z.cw));
    var r0 = Math.max(0, Math.floor((p.y - R - z.y0) / z.ch)), r1 = Math.min(z.ny - 1, Math.floor((p.y + R - z.y0) / z.ch));
    for (var cx = c0; cx <= c1; cx++) for (var cy = r0; cy <= r1; cy++) {
      var mx = z.x0 + (cx + 0.5) * z.cw, my = z.y0 + (cy + 0.5) * z.ch;
      if (Math.hypot(mx - p.x, my - p.y) < R && !K.puliti[cx + "," + cy]) { K.puliti[cx + "," + cy] = 1; K.n++; }
    }
    if (K.n >= z.nx * z.ny * MELMA.basta) { togliChiazza(K); suona("splat"); }
  }
  function togliChiazza(K) {
    if (K.via) return; K.via = true; K.d = null;
    K.box.classList.add("via");
    setTimeout(function () { if (K.box.parentNode) K.box.parentNode.removeChild(K.box); }, 360);
  }
  function togliMelma(D) {
    var M = D.melma; if (!M) return; D.melma = null;
    M.ch.forEach(togliChiazza);
  }
  // 💣 le bombe che camminano: sopra a tutto; il tocco prende la bomba (mai la risposta sotto): esplosione e fumo per 2 s
  function mettiBombe(ui) {
    var D = ui.D, v = ui.vDom, el = ui.el, W = v.box.clientWidth, Hh = v.box.clientHeight;
    var top = Math.max(0, v.q.offsetTop - 10), rnd = rndDa(semeDi(D.k + "|bombe")), L = 60;
    D.bombe = { L: L, W: W, top: top, Hh: Hh, b: [] };
    for (var k = 0; k < 3; k++) {
      var a = rnd() * Math.PI * 2, sp = 58 + rnd() * 30;
      var B = { x: rnd() * Math.max(1, W - L), y: top + (k + rnd() * 0.8) / 3 * Math.max(1, Hh - top - L), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, f: rnd() * 6, vivo: true };
      B.el = el("div", { class: "quiz-bomba" }, [ico(el, "1f4a3", "💣")]);
      (function (B) { B.el.addEventListener("pointerdown", function (e) { e.preventDefault(); e.stopPropagation(); scoppia(ui, B); }); })(B);
      v.fx.appendChild(B.el); D.bombe.b.push(B);
    }
    muoviBombe(ui, 0);
  }
  function muoviBombe(ui, dt) {
    var Z = ui.D.bombe, s = dt / 1000;
    Z.b.forEach(function (B) {
      if (!B.vivo) return;
      B.x += B.vx * s; B.y += B.vy * s; B.f += s * 9;
      if (B.x < 0) { B.x = 0; B.vx = Math.abs(B.vx); } if (B.x > Z.W - Z.L) { B.x = Z.W - Z.L; B.vx = -Math.abs(B.vx); }
      if (B.y < Z.top) { B.y = Z.top; B.vy = Math.abs(B.vy); } if (B.y > Z.Hh - Z.L) { B.y = Z.Hh - Z.L; B.vy = -Math.abs(B.vy); }
      B.el.style.transform = "translate(" + B.x.toFixed(1) + "px," + B.y.toFixed(1) + "px) rotate(" + (Math.sin(B.f) * 9).toFixed(1) + "deg)" + (B.vx < 0 ? " scaleX(-1)" : "");
    });
  }
  function scoppia(ui, B) {
    var D = ui.D; if (!D || !B.vivo || D.risposto != null || D.scaduto) return;
    B.vivo = false;
    if (B.el.parentNode) B.el.parentNode.removeChild(B.el);
    var v = ui.vDom, L = D.bombe.L;
    var boom = ui.el("div", { class: "quiz-boom" }, [ico(ui.el, "1f4a5", "💥", "", true)]);
    boom.style.transform = "translate(" + (B.x - L * 0.4).toFixed(0) + "px," + (B.y - L * 0.4).toFixed(0) + "px)";
    var fumo = ui.el("div", { class: "quiz-fumo" }, [ui.el("span", { text: "💨 Bum! Aspetta il fumo…" })]);
    v.fx.appendChild(fumo); v.fx.appendChild(boom);
    if (D.fumo) togliFumo(ui);
    D.fumo = { el: fumo, boom: boom, fine: Date.now() + (D.T.fumo || 2000) };
    suona("boom"); vibra([90, 40, 60]);
    avviaLoop(ui);
  }
  function togliFumo(ui) {
    var D = ui.D; if (!D || !D.fumo) return;
    var F = D.fumo; D.fumo = null;
    D.blocco = Math.max(D.blocco, Date.now() + 300);   // il tocco dopo il fumo non è una risposta per sbaglio
    F.el.classList.add("via"); if (F.boom.parentNode) F.boom.parentNode.removeChild(F.boom);
    setTimeout(function () { if (F.el.parentNode) F.el.parentNode.removeChild(F.el); }, 350);
  }
  function togliEffetti(ui, D) {
    if (D.melma) togliMelma(D);
    if (D.gelo && D.gelo.el.parentNode) D.gelo.el.parentNode.removeChild(D.gelo.el);
    D.gelo = null;
    if (D.bombe) { D.bombe.b.forEach(function (B) { B.vivo = false; if (B.el.parentNode) B.el.parentNode.removeChild(B.el); }); D.bombe = null; }
    if (D.fumo) { var F = D.fumo; D.fumo = null; if (F.el.parentNode) F.el.parentNode.removeChild(F.el); if (F.boom.parentNode) F.boom.parentNode.removeChild(F.boom); }
    vuota(ui.vDom.fx);
  }
  function mostraRisultato(ui, vm, cb) {
    var D = ui.D, v = ui.vDom, kr = D.k + "|" + vm.nq;
    if (D.kRis === kr) return;
    D.kRis = kr;
    togliEffetti(ui, D);
    var ris = vm.ris, mia = ris.scelte[cb.myId];
    // a risultato domanda e risposte si leggono pulite, al loro posto; sotto ogni risposta chi l'ha data e i suoi punti
    v.qtx.textContent = D.q; v.qtx.className = "tx";
    v.btn.forEach(function (b, i) {
      v.tx[i].textContent = D.r[i]; v.tx[i].className = "tx";
      b.disabled = true; b.classList.toggle("giusta", i === ris.g); b.classList.toggle("sbagliata", i === mia && i !== ris.g);
      var nomi = vm.players.filter(function (p) { return ris.scelte[p.id] === i; }).map(function (p) { return (p.id === cb.myId ? "tu" : p.nome) + " " + conSegno(ris.presi[p.id] || 0); });
      v.chi[i].textContent = nomi.join(" · ");
    });
    v.risp.classList.add("chiuse");
    v.box.classList.add("ris");
    v.colpi.classList.remove("on");
    var es, n = ris.presi[cb.myId] || 0;
    if (ui.guardo) {
      var giusti = vm.players.filter(function (p) { return !p.via && ris.scelte[p.id] === ris.g; }).length, tot = vm.players.filter(function (p) { return !p.via; }).length;
      es = giusti ? "✅ Giusta per " + giusti + " su " + tot : "❌ Nessuno l'ha indovinata";
      v.esito.className = "quiz-esito " + (giusti ? "si" : "no");
    } else if (mia == null) { es = "⏰ Nessuna risposta: 0 punti"; v.esito.className = "quiz-esito zero"; suona("sbagliata"); }
    else if (mia === ris.g) { es = "✅ Giusta! " + conSegno(n); v.esito.className = "quiz-esito si"; suona("giusta"); vibra(35); }
    else { es = "❌ Sbagliata: " + conSegno(n); v.esito.className = "quiz-esito no"; suona("sbagliata"); vibra([20, 40, 20]); }
    v.esito.textContent = es;
    // chi ha tirato cosa a chi
    vuota(v.tiri);
    var colpi = vm.colpi || [];
    if (colpi.length) {
      var max = 4;
      colpi.slice(0, max).forEach(function (c) {
        v.tiri.appendChild(ui.el("span", { class: "t" }, [ico(ui.el, MALUS[c.m].f, MALUS[c.m].e), ui.el("span", { text: nomeIn(vm, c.da, cb.myId) + " → " + nomeIn(vm, c.a, cb.myId) })]));
      });
      if (colpi.length > max) v.tiri.appendChild(ui.el("span", { class: "t", text: "e altri " + (colpi.length - max) }));
    }
    D.ultimoLato = null;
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

  // ----- un solo giro di disegno a fotogrammi: la barra del voto e la luce, il conto, il tempo della domanda e le bombe -----
  function avviaLoop(ui) {
    if (ui.loopOn) return; ui.loopOn = true;
    requestAnimationFrame(function f() {
      if (!ui.loopOn || UI !== ui || !document.body.contains(ui.s)) { ui.loopOn = false; return; }
      var ancora = false;
      if (ui.vista === "voto" && tempoVoto(ui)) ancora = true;
      if (ui.vista === "arg" && contoArg(ui)) ancora = true;
      if (ui.vista === "dom" && tempoDom(ui)) ancora = true;
      if (ancora) requestAnimationFrame(f); else ui.loopOn = false;
    });
  }

  // ----- i miei MALUS: si tirano all'annuncio della categoria e al risultato della domanda prima -----
  function vassoio(ui) {
    var vm = ui.vm; if (!vm) return;
    var el = ui.el, puo = !ui.guardo && vm.fase === "gioco" && !!vm.puo;
    var gia = !!(MIA.per && MIA.per === vm.nq + 1 && MIA.chi);
    var colpiti = MIA.giro === vm.giro ? MIA.colpiti : [];
    if (!puo) ui.sel = null;
    var bers = vm.players.filter(function (p) { return !p.via && p.id !== ui.cb.myId; });
    // (5 dic 2026: «pieno», «ha già» e chi c'è contano solo mentre si sceglie a chi tirare: prima, a ogni malus tirato dagli altri, le carte si rifacevano tutte)
    var k = [vm.passo, vm.giro, vm.nq, puo, gia, MIA.chi, MIA.mano.join(","), colpiti.join(","), ui.sel, ui.inviando,
      ui.sel ? (vm.pieni || []).join(",") + "|" + JSON.stringify(vm.tipiIn || {}) + "|" + bers.map(function (p) { return p.id + p.nome; }).join(",") : ""].join("|");
    if (ui.kVas === k) return;
    ui.kVas = k;
    var box = ui.vas; vuota(box);
    // nel voto e durante la domanda il vassoio sparisce (spazio alle categorie e alle risposte)
    var mostra = !ui.guardo && (vm.passo === "argomento" || vm.passo === "risultato");
    box.classList.toggle("via", !mostra);
    box.classList.toggle("muto", !puo);
    if (!mostra) return;
    var nd = vm.passo === "argomento" ? 1 : vm.nd + 1;
    if (!puo) {
      var nota = vm.passo === "argomento" ? "Alla prima domanda niente malus: si tirano dalla prossima" :
        vm.giro >= vm.giri ? "" : MIA.mano.length ? "I malus si tirano di nuovo dopo il voto" : "";
      if (nota) box.appendChild(el("div", { class: "quiz-vnota", text: nota }));
      if (MIA.mano.length && vm.passo === "argomento") box.appendChild(manoMuta(ui));
      return;
    }
    if (gia) { box.appendChild(el("div", { class: "quiz-vnota ok", text: "✅ Malus tirato a " + MIA.chi + ": arriva alla domanda " + nd })); return; }
    if (ui.inviando) { box.appendChild(el("div", { class: "quiz-vnota", text: "⏳ …" })); return; }
    if (!MIA.mano.length) { box.appendChild(el("div", { class: "quiz-vnota", text: "Hai finito i malus" })); return; }
    if (!ui.sel) {
      box.appendChild(el("div", { class: "quiz-vtit", text: "🎯 Tira un malus per la domanda " + nd + ":" }));
      var row = el("div", { class: "quiz-carte" });
      MIA.mano.forEach(function (tp) {
        row.appendChild(el("button", { class: "quiz-carta", onclick: function () { ui.sel = tp; ui.kVas = null; vassoio(ui); } }, [ico(el, MALUS[tp].f, MALUS[tp].e), el("span", { text: MALUS[tp].nome })]));
      });
      box.appendChild(row);
      return;
    }
    var M = MALUS[ui.sel];
    box.appendChild(el("div", { class: "quiz-vtit" }, [ico(el, M.f, M.e), el("b", { text: " " + M.nome + ": " }), el("span", { text: M.desc })]));
    var rb = el("div", { class: "quiz-bers" }), unoGia = false;
    bers.forEach(function (p) {
      var pieno = (vm.pieni || []).indexOf(p.id) >= 0, colpito = colpiti.indexOf(p.id) >= 0, stesso = ((vm.tipiIn || {})[p.id] || []).indexOf(ui.sel) >= 0;
      if (colpito) unoGia = true;
      var perche = colpito ? " · già colpito" : pieno ? " · pieno" : stesso ? " · ha già " + M.nome : "";
      rb.appendChild(el("button", { class: "quiz-ber", disabled: perche ? "disabled" : null, onclick: function () {
        if (!ui.sel) return;
        ui.inviando = true; var tp = ui.sel; ui.sel = null; ui.kVas = null; vassoio(ui);
        ui.cb.onMossa({ a: "tira", m: tp, chi: p.id });
        setTimeout(function () { if (ui.inviando) { ui.inviando = false; ui.kVas = null; vassoio(ui); } }, 3000);
      } }, [el("span", { text: p.nome + perche })]));
    });
    rb.appendChild(el("button", { class: "quiz-ber no", "aria-label": "Annulla", text: "✕", onclick: function () { ui.sel = null; ui.kVas = null; vassoio(ui); } }));
    box.appendChild(rb);
    if (unoGia) box.appendChild(el("div", { class: "quiz-vnota piccola", text: "Chi hai già colpito: alla prossima categoria" }));
  }
  function manoMuta(ui) {
    var el = ui.el, row = el("div", { class: "quiz-carte muta" });
    MIA.mano.forEach(function (tp) { row.appendChild(el("span", { class: "quiz-carta" }, [ico(el, MALUS[tp].f, MALUS[tp].e), el("span", { text: MALUS[tp].nome })])); });
    return row;
  }

  function avviso(testo, nodi) {   // (nodi: al posto del testo, pezzi coi disegni dei malus)
    if (!UI || !(testo || nodi && nodi.length)) return;
    vuota(UI.avviso);
    var s = UI.el("span", nodi ? { class: "su tiri" } : { class: "su", text: testo }, nodi || undefined); UI.avviso.appendChild(s);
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
      if (tipo === "luce") { nota(1300, 0, 0.05, 0.05, "triangle"); }
      else if (tipo === "vince") { nota(523, 0, 0.12, 0.08); nota(784, 0.1, 0.12, 0.08); nota(1047, 0.2, 0.3, 0.09); }
      else if (tipo === "voto") nota(880, 0, 0.08, 0.05, "triangle", 1320);
      else if (tipo === "conto") nota(880, 0, 0.09, 0.06, "triangle");
      else if (tipo === "via") { nota(660, 0, 0.1, 0.07, "triangle"); nota(990, 0.08, 0.18, 0.07, "triangle"); }
      else if (tipo === "tocco") nota(700, 0, 0.06, 0.05, "triangle");
      else if (tipo === "giusta") { nota(784, 0, 0.12, 0.1); nota(1047, 0.1, 0.26, 0.1); }
      else if (tipo === "sbagliata") { nota(240, 0, 0.18, 0.08, "triangle"); nota(170, 0.14, 0.26, 0.08, "triangle"); }
      else if (tipo === "colpo") { nota(330, 0, 0.12, 0.08, "square"); nota(190, 0.09, 0.22, 0.07, "square"); }
      else if (tipo === "arg") { nota(523, 0, 0.12, 0.08); nota(659, 0.1, 0.12, 0.08); nota(784, 0.2, 0.32, 0.09); }
      else if (tipo === "tira") nota(420, 0, 0.22, 0.07, "sine", 1400);
      else if (tipo === "giostra") nota(500, 0, 0.3, 0.05, "triangle", 900);
      else if (tipo === "crack") nota(2400, 0, 0.05, 0.06, "square", 900);
      else if (tipo === "rompi") { nota(2600, 0, 0.06, 0.07, "square", 700); nota(1800, 0.05, 0.12, 0.05, "triangle", 500); }
      else if (tipo === "splat") nota(260, 0, 0.18, 0.06, "sine", 90);
      else if (tipo === "boom") { nota(140, 0, 0.45, 0.14, "sawtooth", 40); nota(90, 0.03, 0.5, 0.1, "square", 30); }
    } catch (e) {}
  }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  function medaglie(posti) { return posti.map(function (p) { return ["🥇", "🥈", "🥉"][p - 1] || p + "°"; }); }
  // 🏆 i trofei (js/cuore/trofei.js, gioco «quiz»): ognuno salva i SUOI numeri sulla classifica, una volta sola (anche se ricarica);
  //    mai nella prova da solo (lì i numeri non ci sono), mai per chi guarda, solo col profilo
  var trofeiSalvati = {};
  function salvaTrofei(t, pid, x) {
    if (!pid || !x || trofeiSalvati[pid]) return;
    trofeiSalvati[pid] = true;
    if ((t.linkParams && (t.linkParams.prova || t.linkParams.guarda)) || t.guarda || (t.impostazioni && t.impostazioni.modo === "prova")) return;
    if (!(window.SGNube && SGNube.disponibile && SGNube.disponibile() && SGNube.profilo && SGNube.profilo() && SGNube.salvaProgressi)) return;
    var s0 = SGNube.statGioco ? (SGNube.statGioco(ID) || {}) : {};
    if (s0.ultimaPartitaTrofei === pid) return;
    var incr = [["partite", 1]];
    ["giuste", "a500", "tiri", "catPerfette", "sottoMalus", "vittorie"].forEach(function (k) { if (x[k] > 0) incr.push([k, x[k]]); });
    try { SGNube.salvaProgressi(null, ID, incr, [], [["ultimaPartitaTrofei", pid]]); } catch (e) {}
  }
  function finale(t, vm, cb) {
    stile();
    if (!cb.prova && vm.stat && vm.stat[cb.myId]) salvaTrofei(t, vm.pid, vm.stat[cb.myId]);
    var s = t.schermata({ icona: "🏆", titolo: "Classifica finale" }); s.classList.add("quiz-fine");
    var targa = !!t.guarda && !t.eliminazione, cl = vm.classifica || [], fac = targa ? null : t.faccine();
    if (targa) s.classList.add("quiz-fine-targa");
    var fitta = cl.length > 6 || cl.length * 71 + 300 + (fac ? 56 : 0) > (window.innerHeight || 640);
    var ol = t.el("ol", { class: "classifica" + (fitta ? " fitta" : "") }), med = medaglie(cl.map(function (r) { return r.pos; }));
    function giuste(r) { return t.el("small", { class: "quiz-giuste", text: " · " + r.giuste + (r.giuste === 1 ? " giusta" : " giuste") }); }
    cl.forEach(function (r, i) {
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: med[i] }),
        // (5 dic 2026: nella classifica stretta, a due colonne, le giuste vanno accanto ai punti: nel nome si tagliavano, «IL PAPPONE · 6…»)
        t.el("span", { class: "nome" }, [document.createTextNode(r.id === cb.myId ? r.nome + " (tu)" : r.nome)].concat(fitta ? [] : [giuste(r)])),
        t.el("span", { class: "punti" + (r.punti < 0 ? " quiz-neg" : "") }, [document.createTextNode(fmtN(r.punti))].concat(fitta ? [giuste(r)] : [])) ]));
    });
    s._contenuto.appendChild(ol);
    if (fac) { fac.classList.add("fine-faccine"); s._contenuto.appendChild(fac); }
    if (!cl.some(function (r) { return r.id === cb.myId; })) s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Questa partita l'hai guardata." }));
    if (cb.prova || !t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: cb.onEsci })) {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: cb.prova ? "↻ Un'altra prova" : "↻ Nuova partita (stessi amici)", onclick: cb.onNuova }));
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
      ".quiz-chip b{color:#ffc247;font-weight:900}.quiz-chip b.neg{color:#ff8fa3}",
      ".quiz-chip.fatto{border-color:#3ee0a8;background:rgba(62,224,168,.15)}",
      ".quiz-chip.colpito{box-shadow:0 0 0 1.5px rgba(255,92,122,.75)}",
      ".quiz-chip .ok{display:none;font-style:normal;font-weight:900;color:#3ee0a8}.quiz-punti.guardo .quiz-chip.fatto .ok{display:inline}",
      ".quiz-chip.via{opacity:.4}",
      ".quiz-chip .mal{display:flex;gap:1px}.quiz-chip .mal:empty{display:none}.quiz-chip .mal img,.quiz-chip .mal .quiz-emo{width:16px;height:16px;font-size:14px}",
      // (5 dic 2026: il «+500 / −380» sta SOPRA il numero dei punti, dentro il riquadro, poi svanisce e lascia il totale nuovo;
      //  prima saliva fin sopra la riga in alto e sui nomi vicini)
      ".quiz-bolla{position:absolute;right:6px;top:50%;box-sizing:border-box;padding:3px 5px;border-radius:8px;background:#1c2033;font-weight:900;color:#3ee0a8;font-size:.82rem;line-height:1.1;text-align:right;opacity:0;pointer-events:none;white-space:nowrap;transform:translateY(-50%)}.quiz-bolla.neg{color:#ff6b86}",
      ".quiz-bolla.su{animation:quizBolla 1.9s ease-out}",
      "@keyframes quizBolla{0%{opacity:0;transform:translateY(-50%) scale(1)}12%{opacity:1;transform:translateY(-50%) scale(1.06)}24%{transform:translateY(-50%) scale(1)}78%{opacity:1}100%{opacity:0;transform:translateY(-50%)}}",
      ".quiz-centro{position:relative;flex:1 1 auto;min-height:0}",
      ".quiz-v{position:absolute;inset:0;display:none;flex-direction:column;align-items:center}.quiz-v.on{display:flex}",
      "@keyframes quizPop{0%{transform:scale(.6)}100%{transform:scale(1)}}",
      // il voto
      ".quiz-vvoto{justify-content:center;gap:10px;align-items:stretch}",
      ".quiz-vtitolo{flex:none;text-align:center;font-weight:900;font-size:1.4rem;line-height:1.2}",
      ".quiz-vbar{flex:none;height:8px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}",
      ".quiz-vbar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#e0225a,#ffc247);transform-origin:left center}",
      ".quiz-opzs{flex:0 1 auto;min-height:0;display:flex;flex-direction:column;gap:10px}",
      ".quiz-opz{position:relative;flex:1 1 0;min-height:62px;max-height:124px;display:flex;align-items:center;gap:14px;padding:8px 16px 8px 12px;border-radius:18px;border:2px solid rgba(255,255,255,.14);border-left:7px solid var(--qc,#e0225a);background:rgba(255,255,255,.07);color:#fff;font:inherit;text-align:left;cursor:pointer;transition:transform .15s,border-color .2s,background .2s,opacity .3s,box-shadow .15s}",
      ".quiz-opz img,.quiz-opz .quiz-emo{flex:none;width:54px;height:54px;font-size:44px}",
      ".quiz-opz .tt{flex:1 1 auto;min-width:0;display:flex;flex-direction:column}",
      ".quiz-opz .nm{font-weight:900;font-size:1.25rem;line-height:1.12}",
      ".quiz-opz .vt{font-weight:700;font-size:.8rem;color:#cdd1e6;margin-top:3px;line-height:1.2}.quiz-opz .vt:empty{display:none}",
      ".quiz-opz .n{flex:none;min-width:1.2em;text-align:center;font-weight:900;font-size:1.45rem;color:#ffc247}",
      ".quiz-opz:disabled{cursor:default;color:#fff}",
      ".quiz-opz.mio{border-color:#ffc247;border-left-color:var(--qc,#e0225a);background:rgba(255,194,71,.14)}",
      ".quiz-opz.luce{border-color:#fff2c4;box-shadow:0 0 0 3px rgba(255,194,71,.7),0 0 28px rgba(255,194,71,.5);transform:scale(1.025)}",
      ".quiz-opz.vince{border-color:#ffc247;box-shadow:0 0 0 3px rgba(255,194,71,.85),0 0 32px rgba(255,194,71,.45);animation:quizPop .45s cubic-bezier(.3,1.6,.5,1)}",
      ".quiz-opz.spenta{opacity:.3}",
      ".quiz-vvoto.entra .quiz-opz{animation:quizEntra .4s ease both}.quiz-vvoto.entra .quiz-opz:nth-child(2){animation-delay:.07s}.quiz-vvoto.entra .quiz-opz:nth-child(3){animation-delay:.14s}",
      "@keyframes quizEntra{0%{opacity:0;transform:translateY(14px)}100%{opacity:1;transform:none}}",
      ".quiz-vsotto{flex:none;text-align:center;font-weight:700;color:#a6acc8;font-size:.95rem;min-height:1.25em}",
      // l'annuncio e il conto
      ".quiz-varg{justify-content:center;gap:8px;text-align:center}",
      ".quiz-aico img,.quiz-aico .quiz-emo{width:min(34vw,128px);height:min(34vw,128px);font-size:96px}",
      ".quiz-varg.entra .quiz-aico{animation:quizPop .5s cubic-bezier(.3,1.6,.5,1)}",
      ".quiz-anome{font-size:1.9rem;font-weight:900;color:var(--qc,#fff);filter:brightness(1.35);line-height:1.15}",
      ".quiz-adn{font-size:1.05rem;font-weight:800;color:#a6acc8}",
      ".quiz-aconto{font-size:3.2rem;font-weight:900;color:#ffc247;line-height:1;min-height:1em;font-variant-numeric:tabular-nums}",
      // la domanda
      ".quiz-vdom{justify-content:flex-start;gap:8px;align-items:stretch}",
      ".quiz-dtesta{display:flex;align-items:center;gap:8px;font-weight:800;font-size:.9rem;color:#a6acc8;flex:none;min-height:26px}",
      ".quiz-dcat{display:flex;align-items:center;gap:6px;min-width:0}.quiz-dcat img,.quiz-dcat .quiz-emo{width:22px;height:22px;font-size:18px;flex:none}",
      ".quiz-dtesta .sp{flex:1}.quiz-dlato{flex:none}",
      ".quiz-colpi{flex:none;display:none;flex-wrap:wrap;gap:5px;justify-content:center}.quiz-colpi.on{display:flex}",
      ".quiz-colpo{display:flex;align-items:center;gap:5px;padding:3px 10px 3px 5px;border-radius:99px;background:rgba(255,92,122,.2);border:1.5px solid rgba(255,92,122,.75);font-size:.8rem;font-weight:900}",
      ".quiz-colpo img,.quiz-colpo .quiz-emo{width:18px;height:18px;font-size:15px}",
      ".quiz-q{flex:none;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-top:3px solid var(--qc,#e0225a);border-radius:16px;padding:12px 14px;font-weight:800;font-size:1.22rem;line-height:1.3;text-align:center}",
      ".quiz-q .tx{display:inline-block}",
      ".quiz-riga{position:relative;z-index:6;flex:none;display:flex;align-items:center;gap:10px;height:28px}",
      ".quiz-barrat{flex:1;height:10px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}",
      ".quiz-barrat i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#e0225a,#ffc247);transform-origin:left center}",
      ".quiz-riga.fermo .quiz-barrat i{background:linear-gradient(90deg,#ffc247,#fff2c4)}",
      ".quiz-riga.fretta .quiz-barrat i{background:linear-gradient(90deg,#ff2d55,#ff7a45)}",
      ".quiz-pt{min-width:3.2em;text-align:right;font-weight:900;font-size:1.3rem;color:#ffc247;font-variant-numeric:tabular-nums}",
      ".quiz-esito{flex:none;height:28px;display:none;align-items:center;justify-content:center;font-weight:900;font-size:1.15rem}",
      ".quiz-esito.si{color:#3ee0a8}.quiz-esito.no{color:#ff6b86}.quiz-esito.zero{color:#cdd1e6}",
      ".quiz-tiri{flex:none;display:none;flex-wrap:wrap;gap:4px 10px;justify-content:center;font-size:.76rem;font-weight:800;color:#d6d9ea}",
      ".quiz-tiri .t{display:inline-flex;align-items:center;gap:4px}.quiz-tiri img,.quiz-tiri .quiz-emo{width:16px;height:16px;font-size:13px}",
      ".quiz-vdom.ris .quiz-riga{display:none}.quiz-vdom.ris .quiz-esito{display:flex}.quiz-vdom.ris .quiz-tiri:not(:empty){display:flex}",
      ".quiz-risp{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:8px}",
      ".quiz-r{position:relative;flex:1 1 0;min-height:46px;max-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:14px;border:2px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:#f4f5fb;font:inherit;font-weight:800;font-size:1.1rem;line-height:1.15;padding:6px 12px;cursor:pointer;transition:background .2s,border-color .2s,opacity .25s;overflow:hidden}",
      ".quiz-r:active:not(:disabled){background:rgba(255,255,255,.16)}",
      ".quiz-risp.guardo .quiz-r{pointer-events:none}",
      ".quiz-r:disabled{cursor:default;color:#f4f5fb}",
      ".quiz-risp.chiuse .quiz-r{opacity:.5}",
      ".quiz-r.scelta{border-color:#ffc247;background:rgba(255,194,71,.2);opacity:1!important}",
      ".quiz-r.giusta{border-color:#3ee0a8;background:rgba(62,224,168,.24);opacity:1!important}",
      ".quiz-r.sbagliata{border-color:#ff5c7a;background:rgba(255,92,122,.22);opacity:1!important}",
      ".quiz-r .tx{display:inline-block}.tx.specchio{transform:scaleX(-1)}",
      ".quiz-chi{font-size:.74rem;font-weight:700;color:#d6d9ea;margin-top:2px;line-height:1.15}.quiz-chi:empty{display:none}",
      // 🧊 il ghiaccio sopra le risposte: si legge attraverso, 4 tocchi
      ".quiz-ghiaccio{position:absolute;inset:-3px;z-index:4;border-radius:16px;border:2px solid rgba(220,244,255,.95);background:linear-gradient(160deg,rgba(214,240,255,.42),rgba(150,205,240,.3) 45%,rgba(214,240,255,.42));box-shadow:inset 0 0 26px rgba(255,255,255,.55),0 0 18px rgba(150,210,255,.35);touch-action:manipulation;cursor:pointer;transition:opacity .28s,transform .28s}",
      ".quiz-ghiaccio::before{content:'';position:absolute;inset:0;border-radius:14px;background:repeating-linear-gradient(115deg,transparent 0 34px,rgba(255,255,255,.22) 34px 36px,transparent 36px 70px);pointer-events:none}",
      ".quiz-ghiaccio.c1::after,.quiz-ghiaccio.c2::after,.quiz-ghiaccio.c3::after{content:'';position:absolute;inset:0;border-radius:14px;pointer-events:none;background:linear-gradient(32deg,transparent 47%,rgba(255,255,255,.95) 48%,transparent 50%),linear-gradient(-58deg,transparent 58%,rgba(255,255,255,.9) 59%,transparent 60.5%)}",
      ".quiz-ghiaccio.c2::after{background:linear-gradient(32deg,transparent 47%,rgba(255,255,255,.95) 48%,transparent 50%),linear-gradient(-58deg,transparent 58%,rgba(255,255,255,.9) 59%,transparent 60.5%),linear-gradient(80deg,transparent 30%,rgba(255,255,255,.9) 31%,transparent 32.5%),linear-gradient(150deg,transparent 66%,rgba(255,255,255,.9) 67%,transparent 68.5%)}",
      ".quiz-ghiaccio.c3::after{background:linear-gradient(32deg,transparent 47%,#fff 48%,transparent 50%),linear-gradient(-58deg,transparent 58%,#fff 59%,transparent 60.5%),linear-gradient(80deg,transparent 30%,#fff 31%,transparent 32.5%),linear-gradient(150deg,transparent 66%,#fff 67%,transparent 68.5%),linear-gradient(10deg,transparent 18%,#fff 19%,transparent 20.5%),linear-gradient(-20deg,transparent 80%,#fff 81%,transparent 82.5%)}",
      ".quiz-ghiaccio.c1{animation:quizTrema .18s}.quiz-ghiaccio.c2{animation:quizTrema2 .18s}.quiz-ghiaccio.c3{animation:quizTrema .18s}",
      "@keyframes quizTrema{0%,100%{transform:none}50%{transform:translateX(3px)}}@keyframes quizTrema2{0%,100%{transform:none}50%{transform:translateX(-3px)}}",
      ".quiz-ghiaccio.rotto{opacity:0;transform:scale(1.06)}",
      ".quiz-gb{position:absolute;left:50%;top:-14px;transform:translateX(-50%);display:flex;align-items:center;gap:4px;padding:2px 10px 2px 5px;border-radius:99px;background:#dff3ff;color:#1f5f88;font-weight:900;font-size:.95rem;box-shadow:0 3px 10px rgba(0,0,0,.35);pointer-events:none}",
      ".quiz-gb img,.quiz-gb .quiz-emo{width:20px;height:20px;font-size:16px}",
      // 🟢 la melma
      ".quiz-melma{position:absolute;z-index:4;touch-action:none;transition:opacity .3s,transform .3s}.quiz-melma>canvas{position:absolute;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}",
      ".quiz-melma.via{opacity:0;transform:scale(1.07);pointer-events:none}",
      // 💣 le bombe e il fumo
      ".quiz-fx{position:absolute;inset:0;z-index:8;pointer-events:none;overflow:hidden}",
      ".quiz-bomba{position:absolute;left:0;top:0;width:60px;height:60px;display:flex;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;will-change:transform;cursor:pointer}",
      ".quiz-bomba img,.quiz-bomba .quiz-emo{width:46px;height:46px;font-size:38px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.45))}",
      ".quiz-boom{position:absolute;left:0;top:0;width:110px;height:110px;pointer-events:none;animation:quizBoom .5s ease-out forwards}.quiz-boom img,.quiz-boom .quiz-emo{width:100%;height:100%;font-size:90px}",
      "@keyframes quizBoom{0%{opacity:0;scale:.3}30%{opacity:1;scale:1.15}100%{opacity:0;scale:1.4}}",
      ".quiz-fumo{position:absolute;inset:0;pointer-events:auto;display:flex;align-items:center;justify-content:center;border-radius:16px;background:radial-gradient(circle at 30% 35%,rgba(120,124,140,.98) 0 22%,transparent 40%),radial-gradient(circle at 70% 30%,rgba(150,154,170,.97) 0 20%,transparent 38%),radial-gradient(circle at 45% 70%,rgba(110,114,130,.98) 0 26%,transparent 44%),radial-gradient(circle at 80% 75%,rgba(140,144,160,.96) 0 22%,transparent 40%),rgba(88,92,108,.94);animation:quizFumo .25s ease-out;transition:opacity .3s}",
      ".quiz-fumo span{font-weight:900;font-size:1.15rem;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.5);padding:8px 14px;border-radius:12px;background:rgba(0,0,0,.25)}",
      ".quiz-fumo.via{opacity:0;pointer-events:none}",
      "@keyframes quizFumo{0%{opacity:0;transform:scale(.7)}100%{opacity:1;transform:none}}",
      // il vassoio dei malus
      ".quiz-vassoio{flex:none;display:flex;flex-direction:column;gap:6px;min-height:64px;justify-content:center}",
      ".quiz-vassoio.via{display:none}",
      ".quiz-vtit{font-size:.82rem;font-weight:700;color:#cdd1e6;text-align:center;line-height:1.25}.quiz-vtit b{color:#fff}.quiz-vtit img,.quiz-vtit .quiz-emo{width:18px;height:18px;font-size:15px;vertical-align:-4px}",
      ".quiz-carte{display:flex;gap:6px;justify-content:center}",
      ".quiz-carta{flex:1 1 0;max-width:118px;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 4px;border-radius:14px;border:1.5px solid rgba(224,34,90,.6);background:rgba(224,34,90,.16);color:#fff;font:inherit;font-weight:800;font-size:.8rem;cursor:pointer;line-height:1.1}",
      ".quiz-carta img,.quiz-carta .quiz-emo{width:28px;height:28px;font-size:23px;flex:none}",
      ".quiz-carte.muta .quiz-carta{opacity:.55;cursor:default;border-color:rgba(255,255,255,.2);background:rgba(255,255,255,.06)}",
      ".quiz-bers{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}",
      ".quiz-ber{padding:8px 13px;border-radius:999px;border:1.5px solid rgba(255,255,255,.28);background:rgba(255,255,255,.1);color:#fff;font:inherit;font-weight:800;font-size:.92rem;cursor:pointer}",
      ".quiz-ber.no{padding:8px 12px;color:#cdd1e6}",
      ".quiz-ber:disabled{opacity:.4;cursor:default}",
      ".quiz-vnota{font-size:.88rem;font-weight:700;color:#cdd1e6;text-align:center;line-height:1.3}.quiz-vnota.ok{color:#3ee0a8}.quiz-vnota.piccola{font-size:.76rem;color:#a6acc8}",
      // l'avviso: sopra a tutto, non sposta niente
      ".quiz-avviso{position:absolute;left:14px;right:14px;top:calc(52px + env(safe-area-inset-top));z-index:12;display:flex;justify-content:center;pointer-events:none}",
      ".quiz-avviso span{background:rgba(21,26,46,.97);border:1.5px solid rgba(255,194,71,.65);border-radius:14px;padding:8px 14px;font-weight:900;font-size:.95rem;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.45);opacity:0}",
      ".quiz-avviso span.su{animation:quizAvviso 2.6s ease forwards}",
      ".quiz-avviso span.tiri{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 12px;border-color:rgba(255,92,122,.7)}.quiz-tiro{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.quiz-tiro img,.quiz-tiro .quiz-emo{width:18px;height:18px;font-size:15px}",
      "@keyframes quizAvviso{0%{opacity:0;transform:translateY(-6px) scale(.94)}10%{opacity:1;transform:none}82%{opacity:1}100%{opacity:0}}",
      ".quiz-vattesa{justify-content:center;gap:10px}.quiz-big{font-size:4rem}.quiz-conto{margin:0;font-weight:800;opacity:.85}",
      ".quiz-scena>.sl-faccine{align-self:center;flex:none}",
      ".quiz-giuste{font-weight:700;opacity:.7;font-size:.8em}",
      ".classifica .punti.quiz-neg{color:#ff8fa3}",
      ".schermata.quiz-fine>.contenuto{padding-bottom:6px}",   // (il cerchietto delle faccine sporgeva di 3 px e la classifica scorreva)
      // telefono alto, poi basso, poi la domanda che non ci sta: tutto un po' più stretto
      "@media (min-height:760px){.quiz-q{font-size:1.32rem;padding:14px 16px}.quiz-r{font-size:1.2rem}.quiz-risp{gap:10px}.quiz-opz .nm{font-size:1.35rem}.quiz-opz img{width:62px;height:62px}}",
      "@media (max-height:700px){.quiz-q{font-size:1.1rem;padding:10px 12px}.quiz-r{font-size:1.02rem;min-height:42px}.quiz-scena{gap:6px}.quiz-vtitolo{font-size:1.25rem}.quiz-opz{min-height:56px}.quiz-opz img{width:46px;height:46px}.quiz-aico img{width:min(28vw,104px);height:min(28vw,104px)}.quiz-anome{font-size:1.65rem}}",
      ".quiz-vdom.stretta .quiz-q{font-size:1.02rem;padding:8px 10px}.quiz-vdom.stretta .quiz-r{min-height:38px;font-size:.98rem;padding:4px 10px}.quiz-vdom.stretta .quiz-risp{gap:6px}",
      ".quiz-vdom.strettissima .quiz-q{font-size:.95rem;padding:6px 10px;line-height:1.22}.quiz-vdom.strettissima .quiz-r{min-height:34px;font-size:.92rem;padding:3px 8px}.quiz-vdom.strettissima .quiz-risp{gap:5px}.quiz-vdom.strettissima .quiz-chi{font-size:.68rem}.quiz-vdom.strettissima .quiz-tiri{display:none!important}",
      ".quiz-scena.quiz-con-targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.quiz-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}"
    ].join("");
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "Il Quiz", icona: "💡", tema: "oro",
    descrizione: "Votate la categoria e rispondete tutti insieme: giusta prendi punti, sbagliata li perdi. E intanto tirate i malus agli amici!",
    giocatoriMin: MIN, giocatoriMax: MAX, difficolta: 2,
    // 🧪 «Prova da solo» la vede solo il proprietario (account IL PAPPONE): lui contro 3 Bot, le regole vere, 15 domande
    modi: [ { modo: "prova", icona: "🧪", nome: "Prova da solo", sotto: "Solo per te: tu contro 3 Bot, 15 domande", soloPer: "IL PAPPONE", diretto: true } ],
    soloOnline: true,
    postiOnline: 10,
    ritardatari: RITARDATARI,
    riprende: true,
    riserva: true,
    riassunto: function (imp) { var l = LUNGHEZZE[imp.lung] ? imp.lung : "normale"; return NOMI_L[l] + " · " + LUNGHEZZE[l] + " categorie da 3 domande · " + MANO_L[l] + " malus a testa"; },
    regole: [
      "Prima di ogni giro escono <b>3 categorie</b>: votate dal telefono e si gioca la più votata. Arrivano <b>3 domande</b>.",
      "Rispondete <b>tutti insieme</b>, un tocco solo. La domanda vale <b>500</b> per i primi <b>4 secondi</b>, poi scende fino a 0.",
      "<b>Giusta</b>: prendi quello che vale in quel momento. <b>Sbagliata</b>: lo perdi! Se non sai, non rispondere: 0 punti.",
      "Hai <b>4 malus</b> per tutta la partita: tirali prima della domanda, quando esce la categoria o al risultato. Uno a domanda.",
      "🟢 Melma · 💣 Bombe · 🧊 Ghiaccio · 🌀 Giostra · 🐛 Tarlo · 🪞 Specchio · ⏱️ Fretta. Sulla stessa persona al massimo <b>3</b> insieme, e la colpisci una volta sola per categoria."
    ],
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      dove.lung = "normale";
      box.appendChild(el("div", { class: "etichetta", text: "Quanto dura" }));
      var g = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(3,1fr)" });
      ["corta", "normale", "lunga"].forEach(function (k) {
        var b = el("button", { class: "modo-chip" + (k === "normale" ? " attiva" : ""), style: "justify-content:center;flex-direction:column", onclick: function () {
          dove.lung = k; [].forEach.call(g.children, function (c) { c.classList.remove("attiva"); }); b.classList.add("attiva");
        } }, [el("div", { class: "mt", text: NOMI_L[k] }), el("div", { class: "md", text: LUNGHEZZE[k] * DOM_GIRO + " domande · " + MANO_L[k] + " malus" })]);
        g.appendChild(b);
      });
      box.appendChild(g);
    },
    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);
      var modo = (t.impostazioni || {}).modo;
      if (modo === "online" || modo === "prova") return host(t);
      return senzaRete(t);   // (si gioca solo online)
    }
  });
})();
