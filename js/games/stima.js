/* =========================================================
   🎯 Indovina il Numero (id «stima») — 🧰 creato il 4 dic 2026 con .agents/skills/nuovo-gioco/crea-gioco.js
   Il gioco delle stime: a ogni domanda tutti danno un NUMERO in segreto (la freccia sulla scala, la lente, ‹ ›),
   poi le stime in fila, ognuno punta 2 fiche sulla stima che crede più vicina, il numero vero sale con suspense:
   vince la stima più vicina (🎯 Centro! entro l'1%). Le domande sul gruppo («Che percentuale di noi…?»): vince chi
   va più vicino alla media. Online (host-autoritativo, dal modello) e sullo stesso telefono (lo stesso motore, senza rete).
   Decisioni: docs/giochi/stima.md · lavoro, studio e foto: D:/SG-stima-prove/LEGGIMI.md
   ========================================================= */
(function () {
  "use strict";

  var ID = "stima";
  var MIN = 3, MAX = 10;
  var RESPIRO = 5;                     // i secondi di respiro quando la partita riprende (gli amici intanto rientrano)
  var RITARDATARI = "turno";           // chi arriva a partita cominciata entra alla domanda dopo, con 0 punti
  // i tempi (online)
  var T_STIMA = 45, T_FICHE = 25, T_AVANTI = 15, ANIM = 5600, GRAZIA = 900;
  // i punti
  var CENTRO = 0.01, P_VICINO = 300, P_CENTRO = 200, P_FICHE = 100, P_GRUPPO = [300, 150, 50];
  var MAXV = 10000000;
  var CAT = { italia: "📍 Italia", arte: "🎨 Arte", cibo: "🍝 Cibo", corpo: "🫀 Corpo umano", natura: "🦁 Natura", spazio: "🚀 Spazio",
    scienza: "🔬 Scienza", record: "🏆 Record", sport: "⚽ Sport", spettacolo: "🎬 Spettacolo", storia: "📜 Storia" };
  var COLORI = ["#ff4f86", "#4fd8ff", "#ffc247", "#3ee0a8", "#b39bff", "#ff9a4a", "#8be36b", "#ff7ad9", "#6fa8ff", "#e6e8f2"];

  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }   // 1.000
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function colDi(om, i) { try { if (om && om.g && window.SGGettone && SGGettone.colore) { var c = SGGettone.colore(om); if (c) return c; } } catch (e) {} return COLORI[i % COLORI.length]; }
  function classificaDa(lista) {
    var ord = lista.slice().sort(function (a, b) { return b.punti - a.punti; });
    return ord.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, pos: 1 + ord.filter(function (q) { return q.punti > p.punti; }).length }; });
  }
  function mischia(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // le cifre: la scala si ferma sulla 2ª cifra che conta, le ‹ › muovono la 3ª
  function sig(v, n) { if (v < 1) return 1; var e = Math.floor(Math.log10(v)) - n + 1, p = Math.pow(10, e); return Math.max(1, Math.round(Math.round(v / p) * p)); }
  function passo3(v) { return Math.max(1, Math.pow(10, Math.floor(Math.log10(Math.max(1, v))) - 2)); }

  // =========================================================
  //  LE DOMANDE (data/stima-domande.js e data/stima-gruppo.js) e la memoria di quelle uscite
  // =========================================================
  var MEM = "sg-stima-uscite";
  function vere() { return window.SG_STIMA_DOMANDE || []; }
  function gruppo() { return window.SG_STIMA_GRUPPO || []; }
  function trova(ref) {
    if (!ref) return null;
    var l = ref.k === "g" ? gruppo() : vere();
    for (var i = 0; i < l.length; i++) if (l[i].id === ref.id) return { k: ref.k, id: l[i].id, c: l[i].c, d: l[i].d, r: l[i].r, u: l[i].u, x: l[i].x };
    return null;
  }
  function leggiMem() { try { var m = JSON.parse(localStorage.getItem(MEM) || "{}"); return { v: m.v || [], g: m.g || [] }; } catch (e) { return { v: [], g: [] }; } }
  function quanteGruppo(n) { return n >= 10 ? 3 : n >= 7 ? 2 : 1; }
  // sceglie le domande della partita: prima quelle mai uscite su questo telefono (mescolate, mai due della stessa categoria di fila),
  // poi le uscite da più tempo. Le domande sul gruppo stanno in mezzo, mai l'ultima (che vale doppio)
  function scegliDomande(n, conGruppo) {
    var V = vere(), G = gruppo(), mem = leggiMem();
    if (window.__stimaForza) return window.__stimaForza.map(function (d) {   // (solo le prove e le foto: le domande scelte, per testo)
      var g = /^Che percentuale/.test(d), l = g ? G : V;
      for (var i = 0; i < l.length; i++) if (l[i].d.indexOf(d) === 0) return { k: g ? "g" : "v", id: l[i].id };
      return null;
    }).filter(Boolean);
    var ng = conGruppo && G.length ? Math.min(quanteGruppo(n), G.length) : 0, nv = n - ng;
    function pesca(lista, usate, quante, varia) {
      var nuove = mischia(lista.filter(function (d) { return usate.indexOf(d.id) < 0; }));
      var vecchie = usate.map(function (id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return null; }).filter(Boolean);
      var tutte = nuove.concat(vecchie), out = [];
      while (out.length < quante && tutte.length) {
        var i = 0;
        if (varia && out.length) { i = -1; for (var k = 0; k < tutte.length; k++) if (tutte[k].c !== out[out.length - 1].c) { i = k; break; } if (i < 0) i = 0; }
        out.push(tutte.splice(i, 1)[0]);
      }
      return out;
    }
    var vv = pesca(V, mem.v, nv, true), gg = pesca(G, mem.g, ng, true), pos = [];
    for (var j = 0; j < ng; j++) pos.push(Math.floor((j + 1) * (n - 1) / (ng + 1)));
    var lista = [], iv = 0, ig = 0;
    for (var i = 0; i < n; i++) {
      if (pos.indexOf(i) >= 0 && gg[ig]) lista.push({ k: "g", id: gg[ig++].id });
      else if (vv[iv]) lista.push({ k: "v", id: vv[iv++].id });
      else if (gg[ig]) lista.push({ k: "g", id: gg[ig++].id });
    }
    function segna(usate, prese, tot, resta) {
      var ids = prese.map(function (d) { return d.id; });
      return usate.filter(function (id) { return ids.indexOf(id) < 0; }).concat(ids).slice(-Math.max(0, tot - resta));
    }
    mem.v = segna(mem.v, vv, V.length, 25); mem.g = segna(mem.g, gg, G.length, 12);
    try { localStorage.setItem(MEM, JSON.stringify(mem)); } catch (e) {}
    return lista;
  }

  // =========================================================
  //  LE REGOLE (senza grafica): le stime in fila, le quote, chi vince, i punti
  // =========================================================
  // le quote delle fiche: ×2 in mezzo, ×3, ×4 verso i capi (come al tavolo delle scommesse)
  function quote(n) { var c = (n - 1) / 2, q = []; for (var i = 0; i < n; i++) q.push(2 + Math.min(2, Math.floor(Math.abs(i - c)))); return q; }
  // le stime in fila, dalla più alta (in cima) alla più bassa; stime uguali = una riga sola con più nomi
  function lineaDa(stime, players) {
    var per = {};
    players.forEach(function (p) { var v = stime[p.id]; if (v == null) return; (per[v] = per[v] || []).push(p.id); });
    var vals = Object.keys(per).map(Number).sort(function (a, b) { return b - a; }), q = quote(vals.length);
    return vals.map(function (v, i) { return { v: v, ids: per[v], q: q[i] }; });
  }
  function esitoVero(dom, linea, fiche, doppia) {
    var r = dom.r, best = Infinity, k = doppia ? 2 : 1, punti = {}, centro = [], vinc = [], vinti = [], fichePt = {};
    linea.forEach(function (s) { best = Math.min(best, Math.abs(s.v - r)); });
    linea.forEach(function (s, i) { if (Math.abs(s.v - r) === best) vinti.push(i); });
    function dai(id, n) { punti[id] = (punti[id] || 0) + n * k; }
    vinti.forEach(function (i) { linea[i].ids.forEach(function (id) { vinc.push(id); dai(id, P_VICINO); }); });
    linea.forEach(function (s) { if (Math.abs(s.v - r) <= r * CENTRO) s.ids.forEach(function (id) { centro.push(id); dai(id, P_CENTRO); }); });
    Object.keys(fiche).forEach(function (id) {
      (fiche[id] || []).forEach(function (v) {
        for (var i = 0; i < linea.length; i++) if (linea[i].v === v && vinti.indexOf(i) >= 0) { dai(id, P_FICHE * linea[i].q); fichePt[id] = (fichePt[id] || 0) + P_FICHE * linea[i].q * k; }
      });
    });
    return { k: "v", r: r, x: dom.x || "", u: dom.u || "", vinti: vinti, vinc: vinc, centro: centro, punti: punti, fichePt: fichePt, fiche: fiche, doppia: !!doppia };
  }
  function esitoGruppo(stime, players, doppia) {
    var ids = players.map(function (p) { return p.id; }).filter(function (id) { return stime[id] != null; });
    if (!ids.length) return { k: "g", media: null, ord: [], punti: {}, doppia: !!doppia };
    var media = ids.reduce(function (a, id) { return a + stime[id]; }, 0) / ids.length, k = doppia ? 2 : 1, punti = {};
    var ord = ids.map(function (id) { return { id: id, v: stime[id], d: Math.abs(stime[id] - media) }; }).sort(function (a, b) { return a.d - b.d; });
    ord.forEach(function (o) { o.pos = 1 + ord.filter(function (x) { return x.d < o.d - 1e-9; }).length; o.pt = (P_GRUPPO[o.pos - 1] || 0) * k; if (o.pt) punti[o.id] = o.pt; });
    return { k: "g", media: Math.round(media * 10) / 10, ord: ord, punti: punti, doppia: !!doppia };
  }

  // =========================================================
  //  IL MOTORE: online (host) e sullo stesso telefono (LOC, senza rete: ci si passa il telefono)
  // =========================================================
  function motore(t, LOC) {
    if (!LOC && !(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var imp = t.impostazioni || {};
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    // io che tengo la partita: "host", oppure (host di riserva) l'id da amico di chi ha preso il posto dell'host sparito. MAI "host" fisso
    var IO = LOC ? "l0" : (t.mioId || "host");
    // il proprietario (IL PAPPONE) può far partire la partita online anche da solo, per provarla (come Tutti d'Accordo)
    var PROVA_PROP = !LOC && String(t.nomeProfilo() || "").trim().toUpperCase() === "IL PAPPONE";
    var MINIMO = PROVA_PROP ? 1 : MIN, VIVI = PROVA_PROP ? 1 : 2;   // per cominciare / per andare avanti
    var H = { fase: LOC ? "gioco" : "lobby", codice: "…", pronta: LOC, partita: 0, rip: 0, classifica: null, to: null,
      n: +imp.domande || 7, gruppo: imp.gruppo !== false, lista: [], qi: 0, passo: "stima", scad: 0, dopo: null,
      stime: {}, fattiS: [], fiche: {}, fattiF: [], linea: null, esito: null, rivT: 0, mano: null, presa: null,
      players: LOC ? (t.giocatori || []).map(function (n, i) { return { id: "l" + i, nome: n, col: COLORI[i % COLORI.length], punti: 0 }; })
        : [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), col: colDi(t.mioOmino(nomeHost), 0), punti: 0 }],
      guarda: [], prossimi: [] };
    var R = LOC ? null : t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players), respiroMs = 0, attesi = [];
    if (riprendo) {
      H = R.stato;
      H.to = null; H.pronta = false; H.rip = H.rip || 0; H.prossimi = [];
      H.players.forEach(function (p) {
        if (p.id !== IO && !p.via && p.id !== (R.daRiserva && R.vecchioHost)) attesi.push(p.id);
        p.forse = false; p.via = p.id !== IO; if (p.id === IO) p.omino = t.mioOmino(p.nome);
      });
      // la domanda a metà riprende dov'era (le stime e le fiche già date restano; i punti si danno solo alla rivelazione, una volta)
      if (H.fase === "gioco") { if (H.passo !== "ripresa") H.dopo = H.passo; H.passo = "ripresa"; respiroMs = RESPIRO * 1000; }
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function inProssimi(id) { return H.prossimi.some(function (x) { return x.id === id; }); }
    function entrano() {
      H.prossimi.forEach(function (x) { if (!pById(x.id) && presenti().length < MAX) H.players.push({ id: x.id, nome: x.nome, omino: x.omino, col: colDi(x.omino, H.players.length), punti: 0 }); });
      H.prossimi = [];
    }
    function ferma() { if (H.to) { clearTimeout(H.to); H.to = null; } }
    function dom() { return trova(H.lista[H.qi]); }

    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.n = +im.domande || 7; H.gruppo = im.gruppo !== false; bd(); };

    var rete = LOC ? { invia: function () {}, inviaVeloce: function () {}, chiudi: function () {} } : SGNet.ospita(ID, {
      onCodice: function (c) { H.codice = c; bd(); },
      onConnesso: function () { H.pronta = true; bd(); },
      onErrore: function () {
        if (H.pronta) return;
        ferma(); if (rete) rete.chiudi();
        erroreRete(t, "Non riesco ad aprire la stanza.", function () { motore(t, false); });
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
        if (H.fase === "gioco" && H.passo !== "ripresa" && presenti().length < VIVI) return fine();
        if (H.fase === "gioco") return controllaTutti();   // se aspettavamo solo lui, si va avanti
        bd();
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
            H.players.push({ id: id, nome: nome, omino: avatarValido(m.omino), col: colDi(avatarValido(m.omino), H.players.length), punti: 0 });
          if (p) { p.forse = false; if (p.via && H.fase !== "lobby") p.via = false; if (!p.omino) { p.omino = avatarValido(m.omino); p.col = colDi(p.omino, H.players.indexOf(p)); } }
          bd();
          if (p && H.fase === "gioco") mandaMia(p.id);   // la sua stima e le sue fiche, a lui solo
          return;
        }
        if (H.fase !== "gioco" || H.passo === "ripresa") return;
        var pm = pById(id); if (!pm || pm.via) return;
        if (m.t === "mossa") mossa(pm, m);
      }
    }, { ripresa: riprendo });
    if (!rete) return senzaRete(t);
    if (riprendo && rete.codice) H.codice = rete.codice;

    function vm() {
      var q = H.fase === "gioco" ? dom() : null, riv = H.passo === "rivela";
      return { fase: H.fase, codice: H.codice, pronta: H.pronta, partita: H.partita, passo: H.passo, classifica: H.classifica,
        tiene: IO, rip: H.rip, loc: LOC, n: H.n, gruppo: H.gruppo, qi: H.qi, mano: H.mano, presa: H.presa,
        resta: H.scad ? Math.max(0, Math.ceil((H.scad - Date.now()) / 1000)) : 0,
        q: q ? { k: q.k, id: q.id, c: q.c, d: q.d, u: q.u } : null,
        stat: H.fase === "fine" ? H.statFine : null, pid: H.fase === "fine" ? H.pid : null,
        fattiS: H.fattiS, fattiF: H.fattiF,
        linea: H.passo === "fiche" || riv || (H.passo === "ripresa" && H.linea) ? H.linea : null,
        esito: riv ? H.esito : null, da: riv ? Date.now() - H.rivT : 0,
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, col: p.col, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" ? (p.omino || null) : undefined }; }),
        guarda: H.guarda,
        prossimi: H.prossimi.map(function (x) { return { id: x.id, nome: x.nome }; }) };
    }
    function privato(id, m) { if (id === IO || LOC) return; m.to = id; rete.inviaVeloce(m); }
    function mandaMia(id) {
      privato(id, { t: "mia", partita: H.partita, qi: H.qi, v: H.stime[id], ok: H.fattiS.indexOf(id) >= 0, f: H.fiche[id] || [], okF: H.fattiF.indexOf(id) >= 0 });
    }
    function ricorda() {
      if (LOC) return;
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {};
      Object.keys(H).forEach(function (k) { if (k !== "to" && k !== "prossimi") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, col: p.col, via: !!p.via }; });
      t.ricorda(s);
    }
    function bd() { var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegna(t, v, cbHost); }

    // ----- la ripresa -----
    var nRespiri = 0;
    function respiro(ms) { ferma(); H.rip++; H.passo = "ripresa"; H.scad = Date.now() + ms; bd(); H.to = setTimeout(dopoRespiro, ms); }
    function dopoRespiro() {
      H.to = null;
      var tutti = attesi.every(function (id) { var p = pById(id); return !p || !p.via; });
      if (tutti && presenti().length >= MINIMO) return riparti();
      if (++nRespiri < 4) return respiro(RESPIRO * 1000);
      if (presenti().length >= Math.min(MINIMO, VIVI)) return riparti();
      fine();
    }
    function riparti() {
      var p = H.dopo || "stima"; H.dopo = null;
      t.aCheSiamo("Domanda " + (H.qi + 1) + " di " + H.n);
      if (p === "rivela") { H.passo = "rivela"; H.rivT = Date.now() - ANIM; H.scad = Date.now() + T_AVANTI * 1000; bd(); return; }
      H.passo = p === "fiche" && H.linea ? "fiche" : "stima";
      H.scad = Date.now() + (H.passo === "fiche" ? T_FICHE : T_STIMA) * 1000;
      timer(); bd();
      H.players.forEach(function (x) { if (!x.via) mandaMia(x.id); });
    }

    // ----- la partita -----
    function comincia() {
      if (H.fase !== "lobby" && !LOC) return;
      if (!LOC && presenti().length < MINIMO) return;
      H.fase = "gioco"; H.partita++; H.classifica = null; H.qi = 0;
      H.stat = {}; H.statFine = null; H.pid = (H.codice || "loc") + "|" + H.partita + "|" + Date.now();
      if (+window.__stimaDomande) H.n = +window.__stimaDomande;   // (solo le prove: quante domande)
      H.players.forEach(function (p) { p.punti = 0; });
      H.lista = scegliDomande(H.n, H.gruppo); H.n = H.lista.length;
      iniziaDomanda();
    }
    function iniziaDomanda() {
      entrano();
      H.passo = "stima"; H.stime = {}; H.fattiS = []; H.fiche = {}; H.fattiF = []; H.linea = null; H.esito = null;
      H.scad = LOC ? 0 : Date.now() + T_STIMA * 1000;
      if (LOC) passaA(primoSenza(H.fattiS));
      t.aCheSiamo("Domanda " + (H.qi + 1) + " di " + H.n);
      timer(); bd();
    }
    // sullo stesso telefono: a chi passa il telefono (con uno solo non si passa niente)
    function primoSenza(lista) { var p = presenti().filter(function (x) { return lista.indexOf(x.id) < 0; })[0]; return p ? p.id : null; }
    function passaA(id) { H.mano = id; H.presa = presenti().length === 1 ? id : null; }
    function timer() {
      ferma(); if (LOC || !H.scad) return;
      if (H.passo !== "stima" && H.passo !== "fiche") return;
      H.to = setTimeout(scade, Math.max(300, H.scad - Date.now() + GRAZIA));
    }
    function scade() { H.to = null; if (H.passo === "stima") chiudiStima(); else if (H.passo === "fiche") rivela(); }
    function tuttiFatti(lista) { return presenti().every(function (p) { return lista.indexOf(p.id) >= 0; }); }
    function controllaTutti() {
      if (H.passo === "stima" && tuttiFatti(H.fattiS)) return chiudiStima();
      if (H.passo === "fiche" && tuttiFatti(H.fattiF)) return rivela();
      bd();
    }
    function chiudiStima() {
      ferma();
      var q = dom();
      if (q.k === "g") return rivela();
      H.linea = lineaDa(H.stime, H.players);
      if (!H.linea.length) return rivela();
      H.passo = "fiche"; H.fiche = {}; H.fattiF = [];
      H.scad = LOC ? 0 : Date.now() + T_FICHE * 1000;
      if (LOC) passaA(primoSenza(H.fattiF));
      timer(); bd();
    }
    function rivela() {
      ferma();
      var q = dom(), doppia = H.qi === H.n - 1, prima = {};
      H.players.forEach(function (p) { prima[p.id] = p.punti; });
      H.esito = q.k === "g" ? esitoGruppo(H.stime, H.players, doppia) : esitoVero(q, H.linea || [], H.fiche, doppia);
      H.esito.prima = prima;
      contaTrofei(H.esito);
      H.players.forEach(function (p) { p.punti += H.esito.punti[p.id] || 0; });
      H.passo = "rivela"; H.rivT = Date.now(); H.mano = H.presa = null;
      H.scad = LOC ? 0 : Date.now() + ANIM + T_AVANTI * 1000;
      bd();
    }
    function avanti() {
      if (H.passo !== "rivela") return;
      ferma();
      if (H.qi + 1 >= H.n) return fine();
      H.qi++; iniziaDomanda();
    }
    // una mossa di un giocatore (p = il suo posto)
    function mossa(p, m) {
      if (H.passo === "stima" && m.a === "stima") {
        if (H.fattiS.indexOf(p.id) >= 0) return;
        var q = dom(), v = Math.round(+m.v);
        if (!isFinite(v)) return;
        v = q.k === "g" ? Math.max(0, Math.min(100, v)) : Math.max(1, Math.min(MAXV, v));
        H.stime[p.id] = v;
        if (m.ok) H.fattiS.push(p.id);
        if (LOC) { passaA(primoSenza(H.fattiS)); if (!H.mano) return chiudiStima(); return bd(); }
        if (m.ok && tuttiFatti(H.fattiS)) { bd(); ferma(); H.to = setTimeout(chiudiStima, 700); return; }
        if (m.ok) bd(); else ricorda();
        return;
      }
      if (H.passo === "fiche" && m.a === "fiche") {
        if (H.fattiF.indexOf(p.id) >= 0) return;
        var f = (m.f || []).slice(0, 2).map(Number).filter(function (v) { return H.linea.some(function (s) { return s.v === v; }); });
        H.fiche[p.id] = f;
        if (m.ok) H.fattiF.push(p.id);
        if (LOC) { if (m.ok) { passaA(primoSenza(H.fattiF)); if (!H.mano) return rivela(); } return bd(); }
        if (m.ok && tuttiFatti(H.fattiF)) { bd(); ferma(); H.to = setTimeout(rivela, 600); return; }
        if (m.ok) bd(); else ricorda();
      }
    }
    // i contatori dei trofei, domanda per domanda (chi tiene la partita): centri, fiche sulla stima vincente, primo nelle domande su di noi
    function contaTrofei(es) {
      H.stat = H.stat || {};
      function piu(id, k, n) { if (!n) return; var s = H.stat[id] = H.stat[id] || {}; s[k] = (s[k] || 0) + n; }
      if (es.k === "v") {
        es.centro.forEach(function (id) { piu(id, "centri", 1); });
        var vinte = es.vinti.map(function (i) { return (H.linea || [])[i] && H.linea[i].v; });
        Object.keys(es.fiche || {}).forEach(function (id) { piu(id, "ficheGiuste", (es.fiche[id] || []).filter(function (v) { return vinte.indexOf(v) >= 0; }).length); });
      } else (es.ord || []).forEach(function (o) { if (o.pos === 1) piu(o.id, "primiGruppo", 1); });
    }
    // a fine partita: i numeri di ognuno (solo se si è giocato in almeno 3: da soli o in due i trofei non valgono)
    function statDellaFine() {
      if (H.players.length < MIN) return null;
      var out = {};
      H.classifica.forEach(function (c) { var s = H.stat && H.stat[c.id] || {}; out[c.id] = { centri: s.centri || 0, ficheGiuste: s.ficheGiuste || 0, primiGruppo: s.primiGruppo || 0, vittorie: c.pos === 1 ? 1 : 0 }; });
      return out;
    }
    function fine() {
      if (H.fase !== "gioco") return;
      ferma();
      H.classifica = classificaDa(H.players);
      H.statFine = statDellaFine();
      if (LOC) {
        var io = String(t.nomeProfilo() || "").trim().toLowerCase(), mio = H.players.filter(function (p) { return p.nome.trim().toLowerCase() === io; })[0];
        if (mio && H.statFine) salvaTrofei(t, H.pid, H.statFine[mio.id]);
      }
      if (LOC) { H.fase = "fine"; return t.fine(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos, punti: r.punti }; })); }
      H.fase = "fine"; bd();
      if (t.risultato) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    function nuova() { if (H.fase !== "fine") return; ferma(); H.fase = "lobby"; H.passo = "stima"; H.classifica = null; H.players = presenti(); entrano(); H.players.forEach(function (p) { p.punti = 0; }); bd(); }
    t.onRivincita = nuova;

    var cbHost = { sonoHost: true, locale: LOC, myId: IO, minimo: MINIMO, onComincia: comincia, onNuova: nuova, onAvanti: avanti,
      onPresa: function () { if (LOC && H.mano) { H.presa = H.mano; bd(); } },
      onMossa: function (m) {
        if (H.fase !== "gioco") return;
        var p = pById(LOC ? (m.chi || H.mano) : IO);
        if (p && (H.passo === "stima" || H.passo === "fiche")) mossa(p, m);
      },
      onEsci: function () {
        function via() { ferma(); if (!LOC) { t.ricorda(null); rete.chiudi(); } t.esci(); }
        if (LOC) return t.conferma("Uscire dalla partita?", "La partita in corso si perde.", "Esci", via);
        if (H.fase === "gioco") return t.conferma("Chiudere la partita per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };
    if (LOC) return comincia();
    if (riprendo) { if (H.fase === "gioco") respiro(respiroMs); else bd(); } else bd();
  }

  // =========================================================
  //  OSPITE: disegna le foto dell'host e manda solo le sue mosse
  // =========================================================
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var S = { rete: null, myId: null, nome: "", vm: null };
    var cb = { sonoHost: false, myId: null, mia: null,
      onMossa: function (m) { if (S.rete) S.rete.invia(Object.assign({ t: "mossa" }, m)); },
      onEsci: function () {
        function via() { if (S.rete) S.rete.chiudi(); t.esci(); }
        if (t.guarda) return t.conferma("Smetti di guardare?", null, "Esci", via);
        if (S.vm && S.vm.fase === "gioco") return t.conferma("Uscire dalla partita?", null, "Esci", via);
        via();
      } };
    if (t.nomeProfilo()) { S.nome = t.nomeProfilo(); collega(); } else chiediNome();
    function chiediNome() {
      var s = t.schermata({ icona: "🎯", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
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
          else if (m.t === "mia") { cb.mia = m; if (S.vm) disegna(t, S.vm, cb); }
        },
        onChiuso: function (perche) { errore(t, perche && perche.sparito ? "L'host non è tornato: la stanza è chiusa." : "L'host ha chiuso la partita."); },
        onErrore: function () { if (S.rete) S.rete.chiudi(); erroreRete(t, "Non riesco a entrare nella stanza.", collega); }
      });
      if (!S.rete) senzaRete(t);
    }
    function attesa() {
      var s = t.schermata({ icona: "🎯", titolo: "Entro nella partita…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
    }
  }

  // =========================================================
  //  DISEGNO (uguale per host, ospiti e stesso telefono)
  // =========================================================
  var UI = null, FIN = null, PASSA_K = null;
  function disegna(t, vm, cb) {
    if (vm.fase === "lobby") { UI = FIN = null; return lobby(t, vm, cb); }
    if (vm.fase === "fine") {
      if (UI) UI.morto = true; UI = null;
      var kf = "fine|" + vm.partita;
      if (FIN && FIN.k === kf && FIN.t === t && document.body.contains(FIN.s)) return;
      FIN = { k: kf, t: t, s: finale(t, vm, cb) };
      if (!t.guarda && vm.stat && vm.stat[cb.myId]) salvaTrofei(t, vm.pid, vm.stat[cb.myId]);
      return;
    }
    FIN = null;
    // sullo stesso telefono, prima di ogni stima e di ogni puntata: «Passa il telefono a Luca»
    if (cb.locale && vm.mano && vm.presa !== vm.mano && (vm.passo === "stima" || vm.passo === "fiche")) {
      var kp = vm.partita + "|" + vm.qi + "|" + vm.passo + "|" + vm.mano;
      if (PASSA_K === kp) return;
      PASSA_K = kp; if (UI) UI.morto = true; UI = null;
      var chi = vm.players.filter(function (p) { return p.id === vm.mano; })[0];
      t.passaA(chi ? chi.nome : "", cb.onPresa);
      return;
    }
    PASSA_K = null;
    if (!UI || UI.t !== t || !document.body.contains(UI.s)) { if (UI) UI.morto = true; UI = creaSchermo(t, cb); }
    aggiorna(UI, vm, cb);
  }
  function lobby(t, vm, cb) {
    var dentro = vm.players.some(function (p) { return p.id === cb.myId; });
    var guardano = vm.guarda || [], guardo = guardano.some(function (p) { return p.id === cb.myId; });
    var extra = [];
    if (guardano.length) extra.push(t.el("p", { class: "modulo-nota", text: "👀 Guardano: " + guardano.map(function (p) { return p.id === cb.myId ? "tu" : p.nome; }).join(", ") }));
    var min = cb.minimo || MIN;
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: min,
      vuoti: Math.max(0, min - vm.players.length),
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome, omino: p.omino || null, host: vm.tiene ? p.id === vm.tiene : i === 0, tu: p.id === cb.myId }; }),
      extra: extra,
      spettatore: t.guarda ? "👀 Guardi soltanto" : guardo ? "👀 Questa volta guardi" : !cb.sonoHost && !dentro && vm.players.length >= MAX ? "👀 La stanza è piena: guardi la partita" : false,
      attesa: "Aspetta che l'host cominci!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  function creaSchermo(t, cb) {
    stile();
    var s = t.schermata({}); s.classList.add("stima-piena");
    var el = t.el;
    var ui = { t: t, s: s, el: el, chip: {}, vistaK: null, kPiede: null, guardo: false, faccine: null, morto: false, fine: 0 };
    ui.titolo = el("div", { class: "stima-tit" });
    ui.doppia = el("span", { class: "stima-doppia", text: "×2" });
    ui.tempo = el("span", { class: "stima-tempo" });
    ui.barraT = el("div", { class: "stima-barrat" }, [el("i")]);
    ui.punti = el("div", { class: "stima-punti" });
    ui.centro = el("div", { class: "stima-centro" });
    ui.piede = el("div", { class: "stima-piede" });
    ui.avviso = el("div", { class: "stima-avviso" });
    var esci = el("button", { class: "stima-esci", "aria-label": "Esci", text: "‹", onclick: cb.onEsci });
    ui.targa = !!t.guarda && !t.eliminazione;
    s._contenuto.appendChild(el("div", { class: "stima-scena" + (ui.targa ? " stima-con-targa" : "") }, [
      el("div", { class: "stima-barra" }, [esci, ui.titolo, ui.doppia, ui.tempo]), ui.barraT, ui.punti, ui.centro, ui.piede, ui.avviso]));
    t.mostra(s);
    // (5 dic 2026) se lo schermo cambia misura i nomi si rimisurano
    var alGiro = function () { if (ui.morto || !document.body.contains(s)) { window.removeEventListener("resize", alGiro); return; } adattaNomi(ui); if (ui.linea) adattaRighe(ui.linea); };
    window.addEventListener("resize", alGiro);
    // il conto alla rovescia in alto (solo online, mentre si stima e si punta)
    (function tic() {
      if (ui.morto || !document.body.contains(s)) { ui.morto = true; return; }
      if (ui.fine) {
        var ms = Math.max(0, ui.fine - Date.now()), sec = Math.ceil(ms / 1000), tx = sec + " s";
        if (ui.tempo.textContent !== tx) ui.tempo.textContent = tx;
        ui.tempo.classList.toggle("poco", sec <= 5);
        ui.barraT.firstChild.style.transform = "scaleX(" + Math.max(0, Math.min(1, ms / ui.durata)) + ")";
      }
      setTimeout(tic, 200);
    })();
    return ui;
  }
  function chiSono(vm, cb) { return cb.locale ? (vm.passo === "stima" || vm.passo === "fiche" ? vm.mano : null) : cb.myId; }
  function aggiorna(ui, vm, cb) {
    var me = chiSono(vm, cb), io = null;
    vm.players.forEach(function (p) { if (p.id === me) io = p; });
    ui.guardo = !cb.locale && (!io || io.via);
    ui.aspetto = !cb.locale && (vm.prossimi || []).some(function (p) { return p.id === cb.myId; });
    // (5 dic 2026) chi arriva tardi legge quando entra (prima «✋ Entri alla prossima · Domanda 1 di 4» si tagliava); chi guarda col link
    // ha già la targhetta «Guardi» in basso
    var tt = ui.aspetto ? (vm.qi + 1 < vm.n ? "✋ Entri alla domanda " + (vm.qi + 2) : "✋ Entri alla prossima partita")
      : (ui.guardo && !ui.targa ? "👀 Guardi · " : "") + "Domanda " + (vm.qi + 1) + " di " + vm.n;
    if (ui.titolo.textContent !== tt) ui.titolo.textContent = tt;
    ui.doppia.style.display = vm.qi === vm.n - 1 ? "" : "none";
    // il tempo: solo online, mentre si stima e si punta
    var conTempo = !vm.loc && (vm.passo === "stima" || vm.passo === "fiche");
    var kT = vm.partita + "|" + vm.qi + "|" + vm.passo + "|" + (vm.rip || 0);
    if (conTempo && ui.kTempo !== kT) { ui.kTempo = kT; ui.durata = (vm.passo === "stima" ? T_STIMA : T_FICHE) * 1000; ui.fine = Date.now() + vm.resta * 1000; }
    if (!conTempo) { ui.fine = 0; ui.kTempo = null; }
    ui.tempo.style.visibility = conTempo ? "" : "hidden"; ui.barraT.style.visibility = conTempo ? "" : "hidden";
    chips(ui, vm, me);
    if (ui.guardo && !ui.targa && !ui.faccine) { ui.faccine = ui.t.faccine(); if (ui.faccine) ui.piede.parentNode.insertBefore(ui.faccine, ui.avviso); }
    if (ui.faccine) ui.faccine.style.display = ui.guardo ? "" : "none";
    // la vista: si rifà solo quando cambia il passo (o chi ha il telefono), poi si aggiornano i pezzi
    var k = vm.partita + "|" + vm.qi + "|" + vm.passo + "|" + (vm.rip || 0) + "|" + (cb.locale ? me : "") + "|" + (ui.guardo ? 1 : 0);
    if (k !== ui.vistaK) {
      ui.vistaK = k; if (ui.vista && ui.vista.via) ui.vista.via(); ui.linea = null;
      while (ui.centro.firstChild) ui.centro.removeChild(ui.centro.firstChild);
      while (ui.piede.firstChild) ui.piede.removeChild(ui.piede.firstChild);
      ui.vista = vm.passo === "ripresa" ? vistaRipresa(ui, vm) : vm.passo === "stima" ? vistaStima(ui, vm, cb, me) : vm.passo === "fiche" ? vistaFiche(ui, vm, cb, me)
        : vm.passo === "rivela" ? (vm.q && vm.q.k === "g" ? vistaRivelaGruppo(ui, vm, cb, me) : vistaRivela(ui, vm, cb, me)) : null;
    }
    if (ui.vista && ui.vista.agg) ui.vista.agg(vm, cb);
  }
  function chips(ui, vm, me) {
    var riv = vm.passo === "rivela" && vm.esito, inAnim = riv && ui.rivFatta !== vm.partita + "|" + vm.qi;
    vm.players.forEach(function (p) {
      var c = ui.chip[p.id];
      ui.punti.classList.toggle("molti", vm.players.length > 4);
      if (!c) { c = ui.chip[p.id] = { n: ui.el("b"), p: ui.el("i"), s: ui.el("em") }; c.nodo = ui.el("div", { class: "stima-chip" }, [c.n, c.s, c.p]); ui.punti.appendChild(c.nodo); c.nodo.style.setProperty("--c", p.col || "#ff4f86"); }
      var nome = (p.forse ? "📶 " : "") + p.nome;
      if (c.n.textContent !== nome) c.n.textContent = nome;
      var pt = inAnim && vm.esito.prima && vm.esito.prima[p.id] != null ? vm.esito.prima[p.id] : p.punti, tp = fmtN(pt);
      if (c.p.textContent !== tp) c.p.textContent = tp;
      var fatto = vm.passo === "stima" ? vm.fattiS.indexOf(p.id) >= 0 : vm.passo === "fiche" ? vm.fattiF.indexOf(p.id) >= 0 : false;
      var segno = fatto ? "✓" : "";
      if (c.s.textContent !== segno) c.s.textContent = segno;
      c.nodo.classList.toggle("via", !!p.via || !!p.forse);
      c.nodo.classList.toggle("io", p.id === me);
      c.nodo.classList.toggle("fatto", fatto);
    });
    var kn = vm.players.map(function (p) { return (p.forse ? "📶 " : "") + p.nome; }).join("|");
    if (ui.kNomi !== kn) { ui.kNomi = kn; adattaNomi(ui); }
  }
  // (5 dic 2026) il nome intero nei punteggi in alto: si rimpicciolisce prima di tagliarsi (prima «IL PAPPO…» già in 4)
  function adattaNomi(ui) {
    Object.keys(ui.chip).forEach(function (id) {
      var b = ui.chip[id].n; b.style.fontSize = "";
      for (var f = 0.76; b.scrollWidth > b.clientWidth + 1 && f > 0.59; f -= 0.04) b.style.fontSize = f.toFixed(2) + "rem";
    });
  }
  // (5 dic 2026) i nomi sulle righe delle stime: si rimpiccioliscono prima di tagliarsi (prima «IL / PAPPO» in 3, «IL…» in 8)
  function adattaRighe(L) {
    L.righe.forEach(function (x) {
      var s = x.nodo.querySelector(".stima-rv small"); if (!s) return;
      s.style.fontSize = "";
      for (var f = 0.72; (s.scrollWidth > s.clientWidth + 1 || s.scrollHeight > s.clientHeight + 1) && f > 0.57; f -= 0.04) s.style.fontSize = f.toFixed(2) + "rem";
    });
  }
  function avviso(testo) {
    if (!UI || !testo) return;
    UI.avviso.textContent = testo; UI.avviso.classList.remove("su"); void UI.avviso.offsetWidth; UI.avviso.classList.add("su");
  }
  function cartaDomanda(ui, vm, piccola) {
    var q = vm.q || {}, g = q.k === "g";
    return ui.el("div", { class: "stima-dom" + (g ? " gruppo" : "") + (piccola ? " piccola" : "") }, [
      ui.el("small", { text: g ? "👥 Su di noi · vince chi va più vicino alla media" : (CAT[q.c] || "🎯 Domanda") }),
      ui.el("p", { text: q.d || "" })]);
  }
  function suona(tipo) {
    try {
      var ac = SG.audioCtx && SG.audioCtx(); if (!ac) return;
      var o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime;
      o.connect(g); g.connect(ac.destination);
      if (tipo === "tic") { o.type = "triangle"; o.frequency.value = 1300; g.gain.setValueAtTime(0.05, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.05); o.start(t0); o.stop(t0 + 0.06); }
      else { o.type = "sine"; o.frequency.setValueAtTime(660, t0); o.frequency.setValueAtTime(990, t0 + 0.12); g.gain.setValueAtTime(0.12, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.5); o.start(t0); o.stop(t0 + 0.52); }
    } catch (e) {}
  }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  // ----- si riprende -----
  function vistaRipresa(ui, vm) {
    ui.centro.appendChild(ui.el("div", { class: "stima-attesa" }, [ui.el("div", { class: "stima-big", text: "🔁" }), ui.el("p", { text: "Si riprende…" })]));
    var p = ui.el("p", { class: "stima-conto" }); ui.piede.appendChild(p);
    ui.t.contoAvanti(p, vm.resta || RESPIRO, null, "r|" + vm.partita + "|" + (vm.rip || 0));
    return null;
  }

  // ----- la stima: il numero (o la percentuale) in segreto -----
  function vistaStima(ui, vm, cb, me) {
    var el = ui.el, g = vm.q && vm.q.k === "g";
    ui.centro.appendChild(cartaDomanda(ui, vm, false));
    if (ui.guardo || ui.aspetto) {
      var conta = el("p", { class: "stima-sotto" });
      ui.centro.appendChild(el("div", { class: "stima-attesa" }, [el("div", { class: "stima-big", text: "🤔" }), el("p", { text: g ? "Tutti mettono una percentuale…" : "Tutti pensano a un numero…" }), conta]));
      return { agg: function (v) { var n = v.players.filter(function (p) { return !p.via; }).length; conta.textContent = "✓ " + v.fattiS.length + " su " + n; } };
    }
    var inp = creaInput(el, g ? "pct" : "num", { u: g ? "" : (vm.q.u || "") });
    ui.centro.appendChild(inp.zona); ui.centro.appendChild(inp.riga);
    var fatto = el("button", { class: "btn btn-primario stima-fatto", text: "✅ Fatto" });
    var stato = el("p", { class: "stima-stato" });
    ui.piede.appendChild(fatto); ui.piede.appendChild(stato);
    var inviata = false, kMia = vm.partita + "|" + vm.qi;
    function chiudi(auto) {
      if (inviata) return;
      var v = inp.valore();
      if (v == null) { if (!auto) avviso(g ? "Tocca la scala per dare la tua percentuale" : "Tocca la scala per dare il tuo numero"); return; }
      inviata = true; inp.attiva(false); fatto.style.display = "none";
      stato.textContent = "✅ " + (g ? v + "%" : fmtN(v)) + " · aspettiamo gli altri…";
      cb.onMossa({ a: "stima", v: v, ok: true, chi: me });
    }
    fatto.onclick = function () { chiudi(false); };
    // allo scadere (online) si manda da sola la stima che c'è, se si è toccata la scala
    var autoT = null;
    if (!vm.loc) autoT = setTimeout(function () { if (!ui.morto) chiudi(true); }, Math.max(0, vm.resta * 1000 - 700));
    return {
      via: function () { inp.via(); clearTimeout(autoT); },
      agg: function (v, cb2) {
        var mia = cb2.mia;
        if (!inviata && mia && mia.partita + "|" + mia.qi === kMia && mia.v != null) {
          inp.metti(mia.v);
          if (mia.ok) { inviata = true; inp.attiva(false); fatto.style.display = "none"; stato.textContent = "✅ " + (g ? mia.v + "%" : fmtN(mia.v)) + " · aspettiamo gli altri…"; }
        }
        if (!inviata && v.fattiS.indexOf(me) >= 0) { inviata = true; inp.attiva(false); fatto.style.display = "none"; stato.textContent = "✅ Fatto · aspettiamo gli altri…"; }
      } };
  }

  // ----- le stime in fila (fiche e rivelazione) -----
  function nomiDi(vm, ids, me) {
    return ids.map(function (id) { var p = vm.players.filter(function (x) { return x.id === id; })[0]; return id === me ? "tu" : p ? p.nome : "?"; }).join(", ");
  }
  function creaLinea(ui, vm, me, tocca) {
    var el = ui.el, fill = el("i"), box = el("div", { class: "stima-linea" + ((vm.linea || []).length > 6 ? " tante" : "") }, [el("div", { class: "stima-traccia" }, [fill])]), righe = [];
    (vm.linea || []).forEach(function (s, i) {
      var fi = el("div", { class: "stima-fi" });
      var r = el("div", { class: "stima-riga" + (s.ids.indexOf(me) >= 0 ? " mia" : "") }, [
        el("span", { class: "stima-q", text: "×" + s.q }),
        el("div", { class: "stima-rv" }, [el("b", { text: fmtN(s.v) }), el("small", { text: nomiDi(vm, s.ids, me) })]),
        fi]);
      if (tocca) r.onclick = function () { tocca(i); };
      righe.push({ nodo: r, fi: fi, s: s });
      box.appendChild(r);
    });
    return { box: box, righe: righe, fill: fill };
  }
  function vistaFiche(ui, vm, cb, me) {
    var el = ui.el, gioco = !ui.guardo && !ui.aspetto && vm.players.some(function (p) { return p.id === me && !p.via; });
    ui.centro.appendChild(cartaDomanda(ui, vm, true));
    var mie = [], inviata = false, kMia = vm.partita + "|" + vm.qi;
    var L = creaLinea(ui, vm, me, gioco ? function (i) {
      if (inviata) return;
      mie.push(vm.linea[i].v); if (mie.length > 2) mie.shift();
      disegnaFiche(); cb.onMossa({ a: "fiche", f: mie.slice(), chi: me });
      vibra(10);
    } : null);
    ui.centro.appendChild(el("p", { class: "stima-guida", text: gioco ? "Punta le tue 2 fiche sulla stima che va più vicino" : "Si puntano le fiche sulla stima che va più vicino" }));
    ui.centro.appendChild(L.box); ui.linea = L; adattaRighe(L);
    var palle = el("div", { class: "stima-mie" }), fatto = el("button", { class: "btn btn-primario stima-fatto", text: "✅ Fatto" }), stato = el("p", { class: "stima-stato" });
    if (gioco) { ui.piede.appendChild(palle); ui.piede.appendChild(fatto); }
    ui.piede.appendChild(stato);
    var colMio = ((vm.players.filter(function (p) { return p.id === me; })[0]) || {}).col || "#ff4f86";
    function disegnaFiche() {
      L.righe.forEach(function (r) {
        var n = mie.filter(function (v) { return v === r.s.v; }).length;
        while (r.fi.firstChild) r.fi.removeChild(r.fi.firstChild);
        for (var i = 0; i < n; i++) { var d = el("i", { class: "stima-fiche" }); d.style.setProperty("--c", colMio); r.fi.appendChild(d); }
        r.nodo.classList.toggle("scelta", n > 0);
      });
      while (palle.firstChild) palle.removeChild(palle.firstChild);
      for (var i = 0; i < 2; i++) { var d = el("i", { class: "stima-fiche" + (i < 2 - mie.length ? "" : " usata") }); d.style.setProperty("--c", colMio); palle.appendChild(d); }
      fatto.textContent = mie.length ? "✅ Fatto" : "Non punto";
      adattaRighe(L);
    }
    function chiudi() {
      if (inviata) return; inviata = true;
      fatto.style.display = "none"; palle.style.display = "none"; stato.textContent = "✅ Fatto · aspettiamo gli altri…";
      ui.centro.classList.add("bloccato");
      cb.onMossa({ a: "fiche", f: mie.slice(), ok: true, chi: me });
    }
    fatto.onclick = chiudi;
    if (gioco) disegnaFiche();
    return { agg: function (v, cb2) {
      if (!gioco) { var n = v.players.filter(function (p) { return !p.via; }).length; stato.textContent = "🪙 Puntano… ✓ " + v.fattiF.length + " su " + n; return; }
      var mia = cb2.mia;
      if (!inviata && mia && mia.partita + "|" + mia.qi === kMia && mia.f && mia.f.length && !mie.length) { mie = mia.f.slice(); disegnaFiche(); }
      if (!inviata && (v.fattiF.indexOf(me) >= 0 || (mia && mia.partita + "|" + mia.qi === kMia && mia.okF))) { inviata = true; fatto.style.display = "none"; palle.style.display = "none"; stato.textContent = "✅ Fatto · aspettiamo gli altri…"; ui.centro.classList.add("bloccato"); }
    } };
  }

  // ----- la rivelazione: il numero vero sale tra le stime -----
  function piedeAvanti(ui, vm, cb, dopoMs) {
    var el = ui.el;
    setTimeout(function () {
      if (ui.morto) return;
      if (cb.sonoHost) {
        var b = el("button", { class: "btn btn-primario stima-fatto", text: vm.qi + 1 >= vm.n ? "🏁 La classifica" : "Avanti ▶", onclick: cb.onAvanti });
        ui.piede.appendChild(b);
        if (!vm.loc) ui.t.contoAvanti(b, T_AVANTI, cb.onAvanti, "av|" + vm.partita + "|" + vm.qi + "|" + (vm.rip || 0));
      } else {
        var p = el("p", { class: "stima-conto" }); ui.piede.appendChild(p);
        ui.t.contoAvanti(p, Math.max(1, vm.resta - Math.round(ANIM / 1000)), null, "av|" + vm.partita + "|" + vm.qi + "|" + (vm.rip || 0));
      }
    }, dopoMs);
  }
  function righePunti(ui, vm, me, es) {
    var el = ui.el, box = el("div", { class: "stima-esito" }), nome = function (id) { return nomiDi(vm, [id], me); }, righe = [];
    if (es.k === "v") {
      righe.push(["🎯", "Risposta: " + fmtN(es.r) + (es.u ? " " + es.u : ""), ""]);
      if (es.vinc.length) righe.push(["🏆", (es.vinc.length > 1 ? "Più vicini: " : "Più vicino: ") + es.vinc.map(nome).join(", "), "+" + fmtN(P_VICINO * (es.doppia ? 2 : 1))]);
      else righe.push(["🤷", "Nessuno ha dato un numero", ""]);
      if (es.centro.length) righe.push(["🎯", "Centro! " + es.centro.map(nome).join(", "), "+" + fmtN(P_CENTRO * (es.doppia ? 2 : 1))]);
      Object.keys(es.fichePt).forEach(function (id) {
        var p = vm.players.filter(function (x) { return x.id === id; })[0], d = el("i", { class: "stima-fiche" }); d.style.setProperty("--c", (p && p.col) || "#fff");
        righe.push([d, "Fiche giuste: " + nome(id), "+" + fmtN(es.fichePt[id])]);
      });
    } else {
      if (es.media != null) righe.push(["📊", "Media: " + String(es.media).replace(".", ",") + "%", ""]);
      es.ord.forEach(function (o) { if (o.pt) righe.push([["🥇", "🥈", "🥉"][o.pos - 1] || "", nome(o.id) + " · " + o.v + "%", "+" + fmtN(o.pt)]); });
      if (!es.ord.length) righe.push(["🤷", "Nessuno ha risposto", ""]);
    }
    righe.forEach(function (r) { box.appendChild(el("div", { class: "stima-er" }, [typeof r[0] === "string" ? el("span", { text: r[0] }) : r[0], el("span", { class: "tx", text: r[1] }), el("b", { text: r[2] })])); });
    if (es.x) box.appendChild(el("p", { class: "stima-sapevi" }, [el("b", { text: "💡 Lo sapevi? " }), document.createTextNode(es.x)]));
    return box;
  }
  // (5 dic 2026) mentre il numero sale, al posto dei punti un riquadro nascosto UGUALE per ogni esito (la risposta, un vincitore,
  // «Lo sapevi?»): prima c'era già quello vero nascosto, più alto con «Centro!» o con tante fiche giuste, e le stime si stringevano
  // di più prima del tempo. Quando il numero si ferma arriva quello vero e lo spazio si allarga o si stringe piano.
  function segnaposto(ui, vm, es) {
    var el = ui.el, box = el("div", { class: "stima-esito velato finto" }), righe = [];
    if (es.k === "v") righe = [["🎯", "Risposta: 0"], ["🏆", "Più vicino: —"]];
    else { righe = [["📊", "Media: 0%"]]; var n = Math.min(3, (es.ord || []).length); for (var i = 0; i < Math.max(1, n); i++) righe.push(["🥇", "—"]); }
    righe.forEach(function (r) { box.appendChild(el("div", { class: "stima-er" }, [el("span", { text: r[0] }), el("span", { class: "tx", text: r[1] }), el("b", { text: "+300" })])); });
    if (es.x) box.appendChild(el("p", { class: "stima-sapevi" }, [el("b", { text: "💡 Lo sapevi? " }), document.createTextNode(es.x)]));
    return box;
  }
  function scopri(sotto, finto, vero) {
    var h0 = sotto.offsetHeight;
    if (finto.parentNode === sotto) sotto.replaceChild(vero, finto); else if (vero.parentNode !== sotto) sotto.appendChild(vero);
    vero.classList.add("su");
    var h1 = sotto.offsetHeight;
    if (Math.abs(h1 - h0) > 1 && sotto.animate) {
      sotto.style.overflow = "hidden";
      var a = sotto.animate([{ height: h0 + "px" }, { height: h1 + "px" }], { duration: 300, easing: "ease-out" });
      a.onfinish = a.oncancel = function () { sotto.style.overflow = ""; };
    }
  }
  function vistaRivela(ui, vm, cb, me) {
    var el = ui.el, es = vm.esito, r = es.r;
    ui.centro.appendChild(cartaDomanda(ui, vm, true));
    var L = creaLinea(ui, vm, me, null);
    // le fiche di tutti, coi colori di chi le ha puntate (già decise: non dicono come va a finire)
    L.righe.forEach(function (rr) {
      Object.keys(es.fiche || {}).forEach(function (id) {
        var p = vm.players.filter(function (x) { return x.id === id; })[0];
        (es.fiche[id] || []).forEach(function (v) { if (v === rr.s.v) { var d = el("i", { class: "stima-fiche" }); d.style.setProperty("--c", (p && p.col) || "#fff"); d.title = p ? p.nome : ""; rr.fi.appendChild(d); } });
      });
    });
    var segno = el("div", { class: "stima-segno" }, [el("span", { class: "stima-pill" })]);
    L.box.appendChild(segno);
    ui.centro.appendChild(L.box);
    var sotto = el("div", { class: "stima-sotto-riv" }), esBox = righePunti(ui, vm, me, es), finto = segnaposto(ui, vm, es); sotto.appendChild(finto); ui.centro.appendChild(sotto);
    ui.linea = L; adattaRighe(L);
    var t0 = performance.now() - Math.min(ANIM, vm.da || 0), ultimaVic = -1, finito = false, pill = segno.firstChild, ys = null;
    function y(v) {   // dove sta il numero sulla fila (le righe sono alla stessa distanza: in mezzo si va a logaritmo)
      var rs = L.righe, bx = L.box.getBoundingClientRect();
      if (!ys || ys.h !== bx.height) { ys = rs.map(function (x) { var q = x.nodo.getBoundingClientRect(); return q.top - bx.top + q.height / 2; }); ys.h = bx.height; }
      if (!rs.length) return bx.height / 2;
      var lv = Math.log10(Math.max(1, v));
      if (v >= rs[0].s.v) return Math.max(6, ys[0] - (lv - Math.log10(rs[0].s.v)) * 40);
      var n = rs.length - 1;
      if (v <= rs[n].s.v) return Math.min(bx.height - 6, ys[n] + (Math.log10(rs[n].s.v) - lv) * 40);
      for (var i = 0; i < n; i++) if (v <= rs[i].s.v && v >= rs[i + 1].s.v) {
        var a = Math.log10(rs[i].s.v), b = Math.log10(rs[i + 1].s.v), f = a === b ? 0 : (a - lv) / (a - b);
        return ys[i] + f * (ys[i + 1] - ys[i]);
      }
      return bx.height / 2;
    }
    function metti(v) {   // la linea e la traccia all'altezza del numero v
      var yy = y(v), hb = L.box.clientHeight || 1;
      segno.style.transform = "translateY(" + yy.toFixed(1) + "px)";
      L.fill.style.transform = "scaleY(" + Math.max(0, Math.min(1, 1 - yy / hb)).toFixed(4) + ")";
    }
    var ro = null;   // se lo schermo cambia misura (il telefono girato) la linea resta sul numero giusto
    try { ro = new ResizeObserver(function () { ys = null; if (finito && !ui.morto) metti(r); }); ro.observe(L.box); } catch (e) {}
    function vicina(v) { var b = -1, d = Infinity; L.righe.forEach(function (x, i) { var dd = Math.abs(x.s.v - v); if (dd < d) { d = dd; b = i; } }); return b; }
    function passo() {
      if (ui.morto || finito) return;
      var k = Math.min(1, (performance.now() - t0) / ANIM), e = 1 - Math.pow(1 - k, 3), v = k >= 1 ? r : Math.pow(10, Math.log10(r) * e);
      pill.textContent = fmtN(v); metti(v);
      var vi = vicina(v);
      if (vi !== ultimaVic) { if (ultimaVic >= 0) L.righe[ultimaVic].nodo.classList.remove("vicina"); if (vi >= 0) { L.righe[vi].nodo.classList.add("vicina"); if (k < 1) suona("tic"); } ultimaVic = vi; }
      if (k >= 1) return arriva();
      requestAnimationFrame(passo);
    }
    function arriva() {
      finito = true; ui.rivFatta = vm.partita + "|" + vm.qi;
      if (ultimaVic >= 0) L.righe[ultimaVic].nodo.classList.remove("vicina");
      es.vinti.forEach(function (i) { if (L.righe[i]) L.righe[i].nodo.classList.add("vinta"); });
      L.righe.forEach(function (x) { if (Math.abs(x.s.v - r) <= r * CENTRO) x.nodo.classList.add("centro"); });
      segno.classList.add("fermo"); pill.textContent = fmtN(r);
      scopri(sotto, finto, esBox);
      chips(ui, vm, me);
      if ((vm.da || 0) < ANIM) {
        suona("fine");
        if (me && es.punti[me]) vibra(es.centro.indexOf(me) >= 0 ? [30, 60, 30, 60, 60] : [30, 60, 30]); else if (me) vibra(15);
      }
    }
    requestAnimationFrame(passo);
    piedeAvanti(ui, vm, cb, Math.max(0, ANIM - (vm.da || 0)));
    return { via: function () { finito = true; if (ro) try { ro.disconnect(); } catch (e) {} } };
  }
  function vistaRivelaGruppo(ui, vm, cb, me) {
    var el = ui.el, es = vm.esito, punti = [];
    ui.centro.appendChild(cartaDomanda(ui, vm, true));
    var pista = el("div", { class: "stima-pista" }), asse = el("div", { class: "stima-asse" });
    pista.appendChild(asse);
    [0, 25, 50, 75, 100].forEach(function (x) { pista.appendChild(el("span", { class: "stima-tacca", style: "left:" + x + "%", text: x + "%" })); });
    // i puntini di ognuno, su file diverse se le scritte si toccherebbero (5 dic 2026: misurate in pixel; prima a occhio, «Luca 52%» e
    // «IL PAPPONE 71%» finivano una sopra l'altra)
    var ord = (es.ord || []).slice().sort(function (a, b) { return a.v - b.v; });
    ord.forEach(function (o) {
      var p = vm.players.filter(function (x) { return x.id === o.id; })[0] || {};
      var d = el("div", { class: "stima-pg", style: "left:" + o.v + "%;top:12px" }, [el("i"), el("span", { text: (o.id === me ? "tu" : p.nome || "?") + " " + o.v + "%" })]);
      d.style.setProperty("--c", p.col || "#fff"); d.__v = o.v;
      pista.appendChild(d); punti.push(d);
    });
    var media = el("div", { class: "stima-media" }, [el("span", { text: "Media" })]);
    pista.appendChild(media);
    var pbox = el("div", { class: "stima-pistabox" }, [pista]);
    ui.centro.appendChild(pbox);
    function fileScritte() {
      var W = pista.clientWidth || 1, file = [];
      punti.forEach(function (d) {
        var sp = d.lastChild, w = sp.offsetWidth, x = d.__v / 100 * W, a = x - w / 2, sh = 0;
        if (a < -16) sh = -16 - a; else if (a + w > W + 16) sh = W + 16 - (a + w);   // mai fuori dai bordi
        sp.style.transform = sh ? "translateX(" + sh.toFixed(1) + "px)" : ""; a += sh;
        var f = 0; while (file[f] != null && a < file[f] + 5) f++; file[f] = a + w;
        d.style.top = (12 + f * 30) + "px";
      });
      pista.style.height = Math.max(120, 56 + file.length * 30) + "px";
    }
    fileScritte();
    var sotto = el("div", { class: "stima-sotto-riv" }), esBox = righePunti(ui, vm, me, es), finto = segnaposto(ui, vm, es); sotto.appendChild(finto); ui.centro.appendChild(sotto);
    var alGiro = function () { if (ui.morto || !document.body.contains(pista)) { window.removeEventListener("resize", alGiro); return; } fileScritte(); };
    window.addEventListener("resize", alGiro);
    var t0 = performance.now() - Math.min(ANIM, vm.da || 0), m = es.media == null ? 50 : es.media, finito = false;
    function passo() {
      if (ui.morto || finito) return;
      var k = Math.min(1, (performance.now() - t0) / ANIM), e = 1 - Math.pow(1 - k, 3), x = k >= 1 ? m : 100 * (1 - e) + m * e;
      media.style.left = x + "%"; media.firstChild.textContent = "Media " + (k >= 1 ? String(es.media == null ? "—" : es.media).replace(".", ",") : Math.round(x)) + "%";
      if (k >= 1) {
        finito = true; ui.rivFatta = vm.partita + "|" + vm.qi; media.classList.add("fermo");
        es.ord.forEach(function (o) { if (o.pos === 1) punti.forEach(function (d) { if (d.lastChild.textContent.indexOf(o.v + "%") >= 0) d.classList.add("vinta"); }); });
        scopri(sotto, finto, esBox);
        chips(ui, vm, me);
        if ((vm.da || 0) < ANIM) { suona("fine"); if (me && es.punti[me]) vibra([30, 60, 30]); }
        return;
      }
      requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
    piedeAvanti(ui, vm, cb, Math.max(0, ANIM - (vm.da || 0)));
    return { via: function () { finito = true; } };
  }

  // =========================================================
  //  IL NUMERO SENZA TASTIERA: la freccia sulla scala, la lente quando ti fermi, ‹ › per la 3ª cifra
  //  (misurato nei video di D:/SG-stima-prove/video: in media 2,2 s dal primo tocco)
  // =========================================================
  var LENTI = [1200, 9000];   // la lente: px per «gradino» (×10) della scala; la seconda si apre restando fermi ancora
  function creaInput(el, modo, opz) {
    var PCT = modo === "pct";
    var cv = el("canvas", { class: "stima-cv" }), lente = el("div", { class: "stima-lente" });
    var aiuto = el("div", { class: "stima-aiuto", text: PCT ? "Tocca la scala e trascina" : "Trascina sulla scala · fermati un attimo e si ingrandisce" });
    var zona = el("div", { class: "stima-zona" }, [cv, lente, aiuto]);
    var meno = el("button", { class: "stima-fr", type: "button", "aria-label": "Meno", text: "‹" }), piu = el("button", { class: "stima-fr", type: "button", "aria-label": "Più", text: "›" });
    var num = el("div", { class: "stima-num vuoto", text: "—" }), un = el("div", { class: "stima-unita", text: opz.u || "" });
    var riga = el("div", { class: "stima-valore" }, [meno, el("div", { class: "stima-numbox" }, [num, un]), piu]);
    var I = { val: PCT ? 50 : 1, tocc: false, attivo: true, drag: false, lente: null, zv: 0, fermoT: null, fermoY: 0, uy: 0, W: 0, H: 0, raf: 0, morto: false };
    var cx = cv.getContext("2d"), DPR = Math.min(3, window.devicePixelRatio || 1), L0 = 0, L1 = 7, YT = 18;
    function YB() { return I.H - 27; }   // (5 dic 2026: più su di 9 px, prima l'«1» in fondo finiva sulla scritta «Trascina sulla scala…»)
    function lScala(y) { return Math.min(L1, Math.max(L0, L0 + (YB() - y) / (YB() - YT) * (L1 - L0))); }
    function yDi(v) { return PCT ? YB() - v / 100 * (YB() - YT) : YB() - (Math.log10(Math.max(1, v)) - L0) / (L1 - L0) * (YB() - YT); }
    function vDi(y) { if (PCT) return Math.max(0, Math.min(100, Math.round((YB() - y) / (YB() - YT) * 100))); return Math.min(MAXV, Math.max(1, sig(Math.pow(10, lScala(y)), 2))); }
    function clampV(v) { return PCT ? Math.max(0, Math.min(100, Math.round(v))) : Math.max(1, Math.min(MAXV, Math.round(v))); }
    function mostra() {
      if (!I.tocc) { num.className = "stima-num vuoto"; num.textContent = "—"; return; }
      if (PCT) { num.className = "stima-num"; num.textContent = I.val + "%"; return; }
      var s = fmtN(I.val), e = Math.round(Math.log10(passo3(I.val))), place = 0, h = "";
      for (var i = s.length - 1; i >= 0; i--) { var ch = s[i]; if (ch === ".") { h = "." + h; continue; } h = (place === e ? "<span class=c>" + ch + "</span>" : ch) + h; place++; }
      num.className = "stima-num" + (s.length > 9 ? " lunghissimo" : s.length > 7 ? " lungo" : ""); num.innerHTML = h;
    }
    function misura() { var r = zona.getBoundingClientRect(); if (!r.width || !r.height) return false; I.W = r.width; I.H = r.height; cv.width = Math.round(I.W * DPR); cv.height = Math.round(I.H * DPR); cx.setTransform(DPR, 0, 0, DPR, 0, 0); return true; }
    function riga2(x0, y0, x1, y1) { cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.stroke(); }
    function scritta(tx, x, y, font, col) { cx.font = font + ' "SG Testo",system-ui,sans-serif'; cx.fillStyle = col; cx.textAlign = "right"; cx.textBaseline = "middle"; cx.fillText(tx, x, y); }
    function cursore(y) {
      var W = I.W, xr = W * 0.64, g = cx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, "rgba(255,79,134,0)"); g.addColorStop(0.25, "rgba(255,79,134,.55)"); g.addColorStop(0.75, "rgba(255,79,134,.95)"); g.addColorStop(1, "rgba(255,79,134,.2)");
      cx.strokeStyle = g; cx.lineWidth = 3; riga2(8, y, W - 8, y);
      cx.fillStyle = "#e0225a"; cx.beginPath(); cx.moveTo(xr + 8, y); cx.lineTo(xr + 40, y - 16); cx.lineTo(xr + 40, y + 16); cx.closePath(); cx.fill();
      cx.strokeStyle = "rgba(255,255,255,.6)"; cx.lineWidth = 1.5; cx.stroke();
    }
    function disegna() {
      I.raf = 0;
      if (I.morto || !I.W) return;
      var W = I.W, H = I.H, xr = W * 0.64;
      cx.clearRect(0, 0, W, H);
      I.zv += ((I.lente ? 1 : 0) - I.zv) * 0.3; if (Math.abs(I.zv - (I.lente ? 1 : 0)) < 0.02) I.zv = I.lente ? 1 : 0;
      if (I.zv !== (I.lente ? 1 : 0)) richiedi();
      if (I.lente && I.zv > 0.02) return disegnaLente(xr);
      cx.strokeStyle = "rgba(255,255,255,.22)"; cx.lineWidth = 2; riga2(xr, YT - 6, xr, YB() + 6);
      if (PCT) {
        for (var p = 0; p <= 100; p += 5) {
          var y = yDi(p), big = p % 10 === 0;
          cx.strokeStyle = big ? "rgba(255,255,255,.7)" : "rgba(255,255,255,.28)"; cx.lineWidth = big ? 2 : 1;
          riga2(xr - (big ? 20 : 10), y, xr, y);
          if (big && (YB() - YT) > 160) scritta(p + "%", xr - 26, y, "800 12px", "#f4f5fb");
          else if (p % 50 === 0) scritta(p + "%", xr - 26, y, "800 12px", "#f4f5fb");
        }
      } else {
        var pxDec = (YB() - YT) / (L1 - L0);
        for (var k = L0; k <= L1; k++) for (var m = 1; m <= 9; m++) {
          var v = m * Math.pow(10, k), l = Math.log10(v); if (l > L1 + 1e-9) continue;
          var yy = yDi(v), grande = m === 1, mezzo = m === 2 || m === 5;
          cx.strokeStyle = grande ? "rgba(255,255,255,.75)" : mezzo ? "rgba(255,255,255,.4)" : "rgba(255,255,255,.2)"; cx.lineWidth = grande ? 2 : 1;
          riga2(xr - (grande ? 22 : mezzo ? 13 : 8), yy, xr, yy);
          if (grande || (mezzo && pxDec > 90)) scritta(fmtN(v), xr - 28, yy, grande ? "800 12px" : "700 10px", grande ? "#f4f5fb" : "#a6acc8");
        }
      }
      if (I.tocc) cursore(yDi(I.val));
    }
    function lenteL(y) { return I.lente.l0 + (I.lente.y - y) / I.lente.z; }
    function disegnaLente(xr) {
      var z = I.lente.z, W = I.W, H = I.H, cy = I.lente.yv, Lc = lenteL(cy);
      cx.globalAlpha = I.zv;
      cx.fillStyle = "rgba(79,216,255,.06)"; cx.fillRect(0, 0, W, H);
      cx.strokeStyle = "rgba(79,216,255,.35)"; cx.lineWidth = 2; riga2(xr, 0, xr, H);
      var vMin = Math.pow(10, Lc - (H - cy + 20) / z), vMax = Math.pow(10, Lc + (cy + 20) / z), u = passo3(vMin), cnt = 0;
      function pxU(v) { return u / (v * Math.LN10) * z; }
      while (pxU(vMax) < 6 && cnt++ < 12) u *= String(u)[0] === "2" ? 2.5 : 2;
      for (var v = Math.ceil(vMin / u) * u, n = 0; v <= vMax && n < 240; v += u, n++) {
        if (v < 1 || v > MAXV) continue;
        var y = cy - (Math.log10(v) - Lc) * z, q = Math.round(v / u), big = q % 10 === 0, mid = q % 5 === 0;
        cx.strokeStyle = big ? "rgba(255,255,255,.8)" : mid ? "rgba(255,255,255,.45)" : "rgba(255,255,255,.25)"; cx.lineWidth = big ? 2 : 1;
        riga2(xr - (big ? 22 : mid ? 14 : 8), y, xr, y);
        if (big || (mid && pxU(v) * 5 > 26)) scritta(fmtN(v), xr - 28, y, big ? "800 12px" : "700 10px", big ? "#f4f5fb" : "#a6acc8");
      }
      cx.globalAlpha = 1; cursore(cy);
    }
    function richiedi() { if (!I.raf && !I.morto) I.raf = requestAnimationFrame(disegna); }
    function cambia(v) { v = clampV(v); if (v === I.val && I.tocc) return; I.val = v; I.tocc = true; mostra(); richiedi(); }
    function yIn(e) { return e.clientY - zona.getBoundingClientRect().top; }
    function apriLente() {
      if (!I.drag || PCT) return;
      var liv = I.lente ? I.lente.liv + 1 : 0; if (liv >= LENTI.length) return;
      var l0 = I.lente ? lenteL(I.uy) : lScala(I.uy);
      I.lente = { liv: liv, z: LENTI[liv], y: I.uy, yv: I.uy, l0: l0 };
      lente.textContent = liv ? "🔍 ×100" : "🔍 ×10"; lente.classList.add("su");
      richiedi(); avviaFermo(I.uy);
    }
    function avviaFermo(y) { clearTimeout(I.fermoT); I.fermoY = y; if (PCT) return; I.fermoT = setTimeout(apriLente, I.lente ? 320 : 260); }
    function valLente(y) {   // nella lente: 3 cifre se i segni sono abbastanza larghi per il dito, se no 2
      var v = Math.pow(10, lenteL(y)), p3 = passo3(v) / (v * Math.LN10) * I.lente.z;
      return sig(v, p3 >= 5 ? 3 : 2);
    }
    zona.addEventListener("pointerdown", function (e) {
      if (!I.attivo) return;
      e.preventDefault(); try { zona.setPointerCapture(e.pointerId); } catch (x) {}
      I.drag = true; aiuto.style.opacity = 0; I.lente = null; lente.classList.remove("su");
      var y = yIn(e); I.uy = y; cambia(vDi(y)); avviaFermo(y);
    });
    zona.addEventListener("pointermove", function (e) {
      if (!I.drag) return;
      var y = yIn(e); I.uy = y;
      if (I.lente) { I.lente.yv = y; cambia(valLente(y)); richiedi(); }
      else cambia(vDi(y));
      if (Math.abs(y - I.fermoY) > 3) avviaFermo(y);
    });
    function su() { if (!I.drag) return; I.drag = false; clearTimeout(I.fermoT); if (I.lente) { I.lente = null; lente.classList.remove("su"); richiedi(); } }
    zona.addEventListener("pointerup", su); zona.addEventListener("pointercancel", su); zona.addEventListener("lostpointercapture", su);
    function freccia(b, d) {
      var premuto = false, n = 0, tA = null, tP = null, finito = 0;
      function passo(salto) { if (!I.attivo) return; var v = I.tocc ? I.val : (PCT ? 50 : 1); for (var i = 0; i < salto; i++) v = clampV(v + d * (PCT ? 1 : passo3(v))); I.tocc = true; I.val = -1; cambia(v); }
      function ferma() { premuto = false; clearTimeout(tA); clearTimeout(tP); b.classList.remove("giu"); }
      function corri() { if (!premuto || !b.isConnected) return ferma(); n++; passo(n < 12 ? 1 : n < 22 ? 2 : n < 32 ? 5 : n < 42 ? 10 : n < 52 ? 25 : 50); tP = setTimeout(corri, Math.max(45, 170 - n * 9)); }
      b.addEventListener("pointerdown", function (e) { if (e.button || !I.attivo) return; premuto = true; n = 0; finito = 0; b.classList.add("giu"); aiuto.style.opacity = 0; passo(1); tA = setTimeout(corri, 420); try { b.setPointerCapture(e.pointerId); } catch (x) {} });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (ev) { b.addEventListener(ev, function () { if (premuto) finito = Date.now(); ferma(); }); });
      b.addEventListener("click", function () { if (finito && Date.now() - finito < 600) { finito = 0; return; } passo(1); });
      b.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    }
    freccia(meno, -1); freccia(piu, 1);
    var ro = null;
    try { ro = new ResizeObserver(function () { if (misura()) richiedi(); }); ro.observe(zona); } catch (e) { setTimeout(function () { if (misura()) richiedi(); }, 60); }
    mostra();
    return { zona: zona, riga: riga,
      valore: function () { return I.tocc ? I.val : null; },
      metti: function (v) { I.tocc = true; I.val = clampV(v); mostra(); richiedi(); aiuto.style.opacity = 0; },
      attiva: function (b) { I.attivo = !!b; zona.classList.toggle("spenta", !b); riga.classList.toggle("spenta", !b); if (!b) su(); },
      via: function () { I.morto = true; clearTimeout(I.fermoT); if (ro) try { ro.disconnect(); } catch (e) {} } };
  }

  // 🏆 i trofei (js/cuore/trofei.js, gioco «stima»): ognuno salva i SUOI numeri a fine partita, una volta sola (anche se ricarica);
  // mai chi guarda, mai la prova, mai le partite con meno di 3 persone (la foto della fine non ha i numeri)
  var trofeiSalvati = {};
  function salvaTrofei(t, pid, x) {
    if (!pid || !x || trofeiSalvati[pid]) return;
    trofeiSalvati[pid] = true;
    if ((t.linkParams && (t.linkParams.prova || t.linkParams.guarda)) || (t.impostazioni && t.impostazioni.prova)) return;
    if (!(window.SGNube && SGNube.disponibile && SGNube.disponibile() && SGNube.profilo && SGNube.profilo() && SGNube.salvaProgressi)) return;
    var s0 = SGNube.statGioco ? (SGNube.statGioco(ID) || {}) : {};
    if (s0.ultimaPartitaTrofei === pid) return;
    var incr = [["partite", 1]];
    ["centri", "ficheGiuste", "primiGruppo", "vittorie"].forEach(function (k) { if (x[k] > 0) incr.push([k, x[k]]); });
    try { SGNube.salvaProgressi(null, ID, incr, [], [["ultimaPartitaTrofei", pid]]); } catch (e) {}
  }
  // medaglie per POSTO (come il core): 1° oro, 2° argento, 3° bronzo, poi «4°»; a pari merito lo stesso posto
  function medaglie(posti) { return posti.map(function (p) { return ["🥇", "🥈", "🥉"][p - 1] || p + "°"; }); }
  function finale(t, vm, cb) {
    var s = t.schermata({ icona: "🏆", titolo: "Classifica finale" });
    var targa = !!t.guarda && !t.eliminazione, cl = vm.classifica || [], fac = targa ? null : t.faccine();
    s.classList.add("stima-fine");
    if (targa) s.classList.add("stima-fine-targa");
    var fitta = cl.length > 6 || cl.length * 71 + 300 + (fac ? 56 : 0) > (window.innerHeight || 640);
    var ol = t.el("ol", { class: "classifica" + (fitta ? " fitta" : "") }), med = medaglie(cl.map(function (r) { return r.pos; }));
    cl.forEach(function (r, i) {
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: med[i] }),
        t.el("span", { class: "nome", text: r.id === cb.myId ? r.nome + " (tu)" : r.nome }),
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
      ".schermata.stima-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden}",
      ".schermata.stima-piena>.testa,.schermata.stima-piena>.piede{display:none}",
      ".schermata.stima-piena>.contenuto{height:100%;margin:0;padding:0}",
      ".stima-scena{position:relative;height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;gap:7px;padding:calc(8px + env(safe-area-inset-top)) 12px calc(10px + env(safe-area-inset-bottom));overflow:hidden;user-select:none;-webkit-user-select:none}",
      ".stima-barra{display:flex;align-items:center;gap:8px;font-weight:800;flex:none}",
      ".stima-esci{width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:1.3rem;font-weight:900;cursor:pointer;flex:none}",
      ".stima-tit{flex:1;min-width:0;font-size:.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".stima-doppia{background:linear-gradient(180deg,#ffd24a,#ff9a4a);color:#2a1600;border-radius:8px;padding:1px 7px;font-weight:900;font-size:.85rem}",
      ".stima-tempo{font-variant-numeric:tabular-nums;font-weight:800;color:#ffc247;background:rgba(255,194,71,.12);border:1px solid rgba(255,194,71,.45);border-radius:999px;padding:2px 9px;font-size:.86rem;min-width:46px;text-align:center}",
      ".stima-tempo.poco{color:#ff6d97;border-color:rgba(255,109,151,.6);background:rgba(224,34,90,.14)}",
      ".stima-barrat{height:4px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden;flex:none}.stima-barrat>i{display:block;height:100%;background:linear-gradient(90deg,#e0225a,#ff9a4a);transform-origin:left;transition:transform .2s linear}",
      ".stima-punti{display:flex;gap:5px;overflow-x:auto;flex:none;scrollbar-width:none;padding-bottom:1px}.stima-punti::-webkit-scrollbar{display:none}",
      ".stima-chip{flex:1 1 0;min-width:0;display:grid;grid-template-columns:1fr auto;column-gap:3px;align-items:baseline;line-height:1.15;background:rgba(30,36,62,.6);border:1px solid rgba(255,255,255,.09);border-left:3px solid var(--c);border-radius:10px;padding:3px 8px;font-size:.8rem}",
      ".stima-punti.molti .stima-chip{flex:none;max-width:44%;min-width:64px}",
      ".stima-chip b{grid-column:1/3;font-weight:800;font-size:.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.stima-chip i{grid-column:1;grid-row:2;font-style:normal;font-weight:800;color:#a6acc8;font-variant-numeric:tabular-nums;font-size:.78rem}",
      ".stima-chip em{grid-column:2;grid-row:2;font-style:normal;color:#34d17a;font-weight:900;font-size:.78rem}.stima-chip.io{border-color:rgba(255,79,134,.6);border-left-color:var(--c)}.stima-chip.via{opacity:.4}",
      ".stima-centro{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:7px}",
      ".stima-centro.bloccato .stima-riga{pointer-events:none}",
      ".stima-dom{flex:none;background:rgba(30,36,62,.6);border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:8px 13px 10px;box-shadow:inset 0 1px 0 rgba(255,255,255,.05),0 10px 26px -12px rgba(0,0,0,.75)}",
      ".stima-dom small{display:block;color:#a6acc8;font-weight:700;font-size:.74rem}.stima-dom p{margin:3px 0 0;font-size:1.12rem;font-weight:800;line-height:1.22}",
      ".stima-dom.piccola{padding:6px 11px 7px}.stima-dom.piccola p{font-size:.95rem}",
      ".stima-dom.gruppo{border-color:rgba(79,216,255,.45);background:linear-gradient(180deg,rgba(79,216,255,.1),rgba(30,36,62,.6))}.stima-dom.gruppo small{color:#4fd8ff}",
      ".stima-zona{position:relative;flex:1 1 auto;min-height:120px;border-radius:16px;background:rgba(30,36,62,.6);border:1px solid rgba(255,255,255,.09);overflow:hidden;touch-action:none;cursor:ns-resize}",
      ".stima-zona.spenta{opacity:.45;pointer-events:none}.stima-valore.spenta{opacity:.6}.stima-valore.spenta .stima-fr{visibility:hidden}",
      ".stima-cv{position:absolute;left:0;top:0;width:100%;height:100%}",
      ".stima-lente{position:absolute;right:9px;top:7px;font-size:.74rem;font-weight:800;color:#4fd8ff;background:rgba(79,216,255,.12);border:1px solid rgba(79,216,255,.45);border-radius:999px;padding:2px 9px;opacity:0;transition:opacity .2s;pointer-events:none}.stima-lente.su{opacity:1}",
      ".stima-aiuto{position:absolute;left:10px;right:10px;bottom:3px;text-align:center;font-size:.74rem;font-weight:700;color:#a6acc8;transition:opacity .3s;pointer-events:none}",
      ".stima-valore{display:flex;align-items:center;gap:8px;flex:none}",
      ".stima-fr{width:56px;height:56px;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:rgba(48,56,92,.62);color:#f4f5fb;font:800 1.9rem 'SG Testo',system-ui;display:flex;align-items:center;justify-content:center;flex:none;touch-action:manipulation;transition:transform .08s,background .08s}",
      ".stima-fr.giu{background:rgba(224,34,90,.45);transform:scale(.94)}",
      ".stima-numbox{flex:1;min-width:0;text-align:center}",
      ".stima-num{font-size:2.2rem;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.05;white-space:nowrap}.stima-num.lungo{font-size:1.85rem}.stima-num.lunghissimo{font-size:1.6rem}",
      ".stima-num .c{color:#ff4f86;text-shadow:0 0 14px rgba(255,79,134,.6)}.stima-num.vuoto{color:rgba(255,255,255,.25)}",
      ".stima-unita{color:#a6acc8;font-weight:700;font-size:.78rem;min-height:1em}",
      ".stima-piede{flex:none;min-height:50px;display:flex;align-items:center;justify-content:center;gap:10px}",
      ".stima-fatto{width:auto;min-width:58%;margin:0}.stima-conto{margin:0;font-weight:800;opacity:.85}",
      ".stima-stato{margin:0;font-weight:800;color:#bff5d6;text-align:center}.stima-stato:empty{display:none}",
      ".stima-attesa{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;font-weight:800}",
      ".stima-big{font-size:3.4rem;line-height:1}.stima-sotto{color:#a6acc8;margin:0}",
      ".stima-guida{margin:0;text-align:center;font-size:.8rem;font-weight:700;color:#a6acc8;flex:none}",
      // le stime in fila
      ".stima-linea{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:space-evenly;gap:4px;padding-left:90px}",
      ".stima-traccia{position:absolute;left:39px;top:2px;bottom:2px;width:8px;border-radius:4px;background:rgba(79,216,255,.1);border:1px solid rgba(79,216,255,.25);overflow:hidden}",
      ".stima-traccia>i{position:absolute;left:0;right:0;top:0;bottom:0;background:linear-gradient(0deg,rgba(79,216,255,.2),#4fd8ff);transform:scaleY(0);transform-origin:bottom;will-change:transform}",
      ".stima-riga{position:relative;display:flex;align-items:center;gap:9px;flex:1 1 0;max-height:62px;min-height:30px;background:rgba(30,36,62,.6);border:1px solid rgba(255,255,255,.09);border-radius:12px;padding:0 10px;transition:background .15s,border-color .15s,transform .15s}",
      ".stima-riga.mia{border-color:rgba(255,79,134,.45)}.stima-riga.scelta{background:rgba(255,194,71,.1);border-color:rgba(255,194,71,.55)}",
      ".stima-linea.tante{gap:3px}.stima-linea.tante .stima-riga{min-height:21px;max-height:44px;border-radius:9px}.stima-linea.tante .stima-rv b{font-size:.95rem}.stima-linea.tante .stima-rv small{-webkit-line-clamp:1}.stima-linea.tante .stima-fiche{width:13px;height:13px}",
      ".stima-q{flex:none;font-weight:900;font-size:.8rem;color:#ffc247;background:rgba(255,194,71,.12);border-radius:8px;padding:2px 6px;min-width:30px;text-align:center}",
      ".stima-rv{flex:1;min-width:0;display:flex;align-items:baseline;gap:8px}.stima-rv b{font-size:1.08rem;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}",
      ".stima-rv small{color:#a6acc8;font-weight:700;font-size:.76rem;line-height:1.15;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}",
      ".stima-fi{flex:none;display:flex;gap:3px}",
      ".stima-fiche{display:inline-block;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.55),transparent 45%),var(--c);border:2px solid rgba(255,255,255,.85);box-shadow:0 2px 6px rgba(0,0,0,.5)}",
      ".stima-fiche.usata{opacity:.18}.stima-mie{display:flex;gap:6px}.stima-mie .stima-fiche{width:22px;height:22px}",
      ".stima-riga.vicina{background:rgba(255,194,71,.16);border-color:rgba(255,194,71,.7)}",
      ".stima-riga.vinta{background:linear-gradient(90deg,rgba(255,194,71,.32),rgba(255,154,74,.18));border-color:#ffc247;transform:scale(1.02)}",
      ".stima-riga.centro::after{content:'🎯 Centro!';position:absolute;right:8px;top:-9px;font-size:.7rem;font-weight:900;color:#2a1600;background:#ffc247;border-radius:8px;padding:1px 6px}",
      ".stima-segno{position:absolute;left:0;right:0;top:0;height:0;pointer-events:none;will-change:transform;z-index:2}",
      ".stima-segno::before{content:'';position:absolute;left:84px;right:-4px;top:-1px;height:2px;background:linear-gradient(90deg,#4fd8ff,rgba(79,216,255,.55) 70%,rgba(79,216,255,0));box-shadow:0 0 10px rgba(79,216,255,.8)}",
      ".stima-pill{position:absolute;left:0;width:86px;box-sizing:border-box;top:-12px;text-align:center;white-space:nowrap;background:#0b2a3a;border:1px solid #4fd8ff;color:#dff7ff;font-weight:900;font-size:.8rem;line-height:1.3;border-radius:999px;padding:1px 4px;font-variant-numeric:tabular-nums}",
      ".stima-segno.fermo .stima-pill{background:#4fd8ff;color:#06202c;font-size:.95rem}",
      ".stima-sotto-riv{flex:none}",
      ".stima-esito{display:flex;flex-direction:column;gap:3px;background:rgba(21,26,46,.92);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:7px 10px}.stima-esito.velato{visibility:hidden}.stima-esito.su{animation:stimaSu .35s ease}",
      ".stima-er .stima-fiche{width:14px;height:14px;margin:0 3px}",
      ".stima-er{display:flex;align-items:center;gap:7px;font-weight:700;font-size:.86rem}.stima-er .tx{flex:1;min-width:0}.stima-er b{color:#34d17a;font-weight:900}",
      ".stima-sapevi{margin:3px 0 0;font-size:.78rem;line-height:1.3;color:#c9cde4}.stima-sapevi b{color:#ffc247}",
      "@keyframes stimaSu{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
      // le domande sul gruppo: la pista da 0 a 100%
      ".stima-pistabox{flex:1 1 auto;min-height:0;display:flex;align-items:center}",
      ".stima-pista{position:relative;width:calc(100% - 40px);margin:0 20px}",
      ".stima-asse{position:absolute;left:0;right:0;bottom:22px;height:4px;border-radius:2px;background:rgba(255,255,255,.18)}",
      ".stima-tacca{position:absolute;bottom:0;transform:translateX(-50%);font-size:.7rem;font-weight:800;color:#a6acc8}",
      ".stima-pg{position:absolute;z-index:2;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:1px}.stima-pg i{width:14px;height:14px;border-radius:50%;background:var(--c);border:2px solid #fff}",
      ".stima-pg span{font-size:.7rem;font-weight:800;white-space:nowrap;background:rgba(13,16,32,.8);border-radius:6px;padding:0 4px}.stima-pg.vinta span{background:#ffc247;color:#2a1600}",
      ".stima-media{position:absolute;z-index:1;top:0;bottom:18px;width:0;border-left:2px dashed #4fd8ff;will-change:left}.stima-media span{position:absolute;bottom:100%;left:0;transform:translateX(-50%);white-space:nowrap;background:#0b2a3a;border:1px solid #4fd8ff;color:#dff7ff;font-weight:900;font-size:.8rem;border-radius:999px;padding:1px 8px}",
      ".stima-media.fermo span{background:#4fd8ff;color:#06202c}",
      ".stima-avviso{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);text-align:center;font-weight:900;color:#ffd9a8;background:rgba(21,26,46,.96);border:1px solid rgba(255,154,74,.6);border-radius:14px;padding:8px 14px;opacity:0;pointer-events:none;z-index:5;max-width:86%}",
      ".stima-avviso.su{animation:stimaAvviso 1.8s ease}",
      "@keyframes stimaAvviso{0%{opacity:0;transform:translate(-50%,-50%) scale(.85)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.03)}80%{opacity:1}100%{opacity:0}}",
      ".stima-scena>.sl-faccine{align-self:center;flex:none}",
      ".stima-scena.stima-con-targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.stima-fine>.contenuto{padding-bottom:6px}",   // (il cerchietto delle faccine sporgeva di 3 px e la classifica scorreva)
      ".schermata.stima-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
      "@media (max-height:700px){.stima-dom p{font-size:1rem}.stima-fr{width:50px;height:50px}.stima-num{font-size:2rem}.stima-scena{gap:5px}}"
    ].join("");
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "Indovina il Numero", icona: "🎯", tema: "oro",
    descrizione: "Quanti gradini ha il Torrazzo di Cremona? Tutti danno un numero in segreto, poi si punta sulla stima migliore: vince chi ci va più vicino.",
    giocatoriMin: MIN, giocatoriMax: MAX, difficolta: 1,
    provaDaSolo: true,   // il proprietario (IL PAPPONE) la prova anche da solo: sullo stesso telefono (minDi del core) e online (MINIMO)
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Vi passate il telefono: ognuno dà il suo numero di nascosto", amici: true, min: 3 }],
    postiOnline: 10,
    ritardatari: RITARDATARI,
    riprende: true,
    riserva: true,
    riassunto: function (imp) { return (+imp.domande || 7) + " domande" + (imp.gruppo === false ? "" : " · anche su di noi"); },
    regole: [
      "A ogni domanda c'è un <b>numero</b> da indovinare. Ognuno dà il suo <b>in segreto</b>: trascina la freccia sulla scala, fermati un attimo e la scala <b>si ingrandisce</b>; con ‹ › sistemi l'ultima cifra.",
      "Poi le stime si mettono <b>in fila</b> e ognuno punta <b>2 fiche</b> su quella che secondo lui va più vicino (anche la sua). Le stime ai lati pagano di più: <b>×3</b> e <b>×4</b>.",
      "Il numero vero <b>sale</b> tra le stime: la più vicina prende <b>+300</b>, e chi ci va entro l'1% fa <b>🎯 Centro! +200</b>. Ogni fiche giusta vale <b>100 × la quota</b>.",
      "<b>Domande su di noi</b>: «Che percentuale di noi…?». Vince chi va più vicino alla <b>media</b> di tutti: +300, +150, +50.",
      "L'<b>ultima domanda vale doppio</b>."
    ],
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      dove.domande = 7; dove.gruppo = true;
      box.appendChild(el("div", { class: "etichetta", text: "Quante domande" }));
      var g = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(3,1fr)" });
      [5, 7, 10].forEach(function (n) {
        var b = el("button", { class: "modo-chip" + (n === 7 ? " attiva" : ""), style: "justify-content:center", onclick: function () {
          dove.domande = n; [].forEach.call(g.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
        } }, [el("div", { class: "mt", text: n + " domande" })]);
        g.appendChild(b);
      });
      box.appendChild(g);
      box.appendChild(el("div", { class: "etichetta", text: "Domande su di noi" }));
      var g2 = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(2,1fr)" });
      [[true, "👥 Sì, mescolate"], [false, "🚫 Solo domande vere"]].forEach(function (o) {
        var b = el("button", { class: "modo-chip" + (o[0] ? " attiva" : ""), style: "justify-content:center", onclick: function () {
          dove.gruppo = o[0]; [].forEach.call(g2.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
        } }, [el("div", { class: "mt", text: o[1] })]);
        g2.appendChild(b);
      });
      box.appendChild(g2);
    },
    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);
      if ((t.impostazioni || {}).modo === "online") return motore(t, false);
      return motore(t, true);
    }
  });
})();
