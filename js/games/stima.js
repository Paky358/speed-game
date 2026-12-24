/* =========================================================
   🎯 Indovina il Numero (id «stima») — 🧰 creato il 4 dic 2026 con .agents/skills/nuovo-gioco/crea-gioco.js
   Il gioco delle stime: a ogni domanda tutti danno un NUMERO in segreto (dal 5 dic 2026 la COLONNA che si riempie col dito,
   sulla scala della domanda, con la precisione e ‹ ›),
   poi le stime in fila, ognuno punta 2 fiche sulla stima che crede più vicina, il numero vero sale con suspense:
   vince la stima più vicina (🎯 Centro! entro l'1%). Le domande sul gruppo («Che percentuale di noi…?»): vince chi
   va più vicino alla media. Online (host-autoritativo, dal modello) e sullo stesso telefono (lo stesso motore, senza rete).
   Decisioni: docs/giochi/stima.md · lavoro, studio e foto: D:/SG-stima-prove/LEGGIMI.md
   ========================================================= */
(function () {
  "use strict";

  var ID = "stima";
  var MIN = 2, MAX = 10;
  // (6 dic 2026) si gioca da 2. I trofei restano da 3 in su; le domande su di noi pure: in 2 la media è sempre a metà strada tra
  // le due stime, quindi sarebbero SEMPRE pari (al loro posto una domanda vera, `unaVera`)
  var MIN_TROFEI = 3, MIN_GRUPPO = 3;
  var RESPIRO = 5;                     // i secondi di respiro quando la partita riprende (gli amici intanto rientrano)
  var RITARDATARI = "turno";           // chi arriva a partita cominciata entra alla domanda dopo, con 0 punti
  // i tempi (online)
  // (22 dic 2026, il proprietario: «portiamoli a 35» per stimare, prima 45; 15 per puntare, prima 25)
  var T_STIMA = 35, T_FICHE = 15, T_AVANTI = 15, ANIM = 5600, GRAZIA = 900;
  // i punti
  var CENTRO = 0.01, P_VICINO = 300, P_CENTRO = 200, P_FICHE = 100, P_GRUPPO = [300, 150, 50];
  var MAXV = 10000000;
  // (22 dic 2026, il proprietario: le fiche «toglile a 2 e 3 giocatori») si punta solo da 4 in su, contando chi c'è a quella domanda
  var MIN_FICHE = 4;
  var CAT = { italia: "📍 Italia", arte: "🎨 Arte", cibo: "🍝 Cibo", corpo: "🫀 Corpo umano", natura: "🌿 Natura", spazio: "🚀 Spazio",
    scienza: "🔬 Scienza", record: "🏆 Record", sport: "🏅 Sport", spettacolo: "🎬 Spettacolo", storia: "📜 Storia",
    animali: "🦁 Animali", calcio: "⚽ Calcio", italiani: "🛵 Gli italiani" };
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
  //  LA SCALA DI OGNI DOMANDA (5 dic 2026, regola del proprietario: D:/SG-stima-prove/grafica/SCALA.md)
  //  Da 1 al numero più ASSURDO che una persona potrebbe ancora dire (il campo m della domanda: dal buon senso, scelto col seme tra
  //  metà, lo stesso e il doppio; lo scrive D:/SG-stima-prove/domande/fai-dati.js). La CURVA è una sola per tutte le domande e dipende
  //  solo dal massimo, mai dalla risposta: su tutte le domande insieme la risposta cade in ogni punto della scala con la stessa
  //  probabilità, quindi guardare la scala non dice dove sta (misurato su tutte le 303: grafica/curva2-rapporto.txt).
  //  I nodi: [log10 di (v − 1)/(max − 1), altezza da 0 a 1] (grafica/curva-finale.json). Le domande su di noi: da 0 a 100%.
  // =========================================================
  var NODI = [[-1.95, 0.05], [-1.35, 0.275], [-1.17, 0.5], [-0.88, 0.725], [-0.25, 0.95], [0, 1]];
  function posCurva(v, max) {
    if (v <= 1) return 0;
    var x = (v - 1) / (max - 1), L = Math.log10(Math.max(1e-12, x)), N = NODI;
    if (L <= N[0][0]) return N[0][1] * x / Math.pow(10, N[0][0]);
    for (var i = 1; i < N.length; i++) if (L <= N[i][0]) return N[i - 1][1] + (L - N[i - 1][0]) / (N[i][0] - N[i - 1][0]) * (N[i][1] - N[i - 1][1]);
    return 1;
  }
  function valCurva(p, max) {
    var N = NODI;
    if (p <= 0) return 1;
    if (p <= N[0][1]) return 1 + p / N[0][1] * Math.pow(10, N[0][0]) * (max - 1);
    for (var i = 1; i < N.length; i++) if (p <= N[i][1]) return 1 + Math.pow(10, N[i - 1][0] + (p - N[i - 1][1]) / (N[i][1] - N[i - 1][1]) * (N[i][0] - N[i - 1][0])) * (max - 1);
    return max;
  }
  function tra(a, x, b) { return Math.max(a, Math.min(b, x)); }
  // la scala di una domanda (q = quella della foto: k e mx, il massimo): pos(v) = altezza da 0 a 1, val(p) = il numero a quell'altezza
  function scalaDi(q) {
    // (22 dic 2026) le percentuali vere, «quanti italiani su 100…» (p): la stessa scala dritta, senza il segno % (la domanda dice «su 100»)
    if (q && (q.k === "g" || q.p)) return { pct: true, sg: q.k === "g" ? "%" : "", lo: 0, hi: 100, pos: function (v) { return tra(0, v / 100, 1); }, val: function (p) { return tra(0, p * 100, 100); } };
    var mx = q && +q.mx;
    if (mx > 1) return { pct: false, lo: 1, hi: mx, pos: function (v) { return tra(0, posCurva(v, mx), 1); }, val: function (p) { return tra(1, valCurva(p, mx), mx); } };
    // (una domanda senza massimo: la scala di prima, da 1 a 10.000.000 a logaritmo; non dice niente della risposta)
    return { pct: false, lo: 1, hi: MAXV, pos: function (v) { return tra(0, Math.log10(Math.max(1, v)) / 7, 1); }, val: function (p) { return Math.pow(10, tra(0, p, 1) * 7); } };
  }
  function etichetta(S, v) { return S.pct ? Math.round(v) + S.sg : fmtN(v); }
  // le tacche della colonna, alte h px: [{ v, et (con la scritta), forte (i numeri tondi: 1, 10, 100, 1.000…, il massimo; nelle
  // percentuali le decine) }]. Mai due tacche più vicine di 9 px, le scritte ad almeno «spazio» px. Solo dalla scala, mai dalla risposta.
  function taccheDi(S, h, spazio) {
    var out = [], ys = [];
    function y(v) { return S.pos(v) * h; }
    function libera(v, d) { var yy = y(v); return ys.every(function (u) { return Math.abs(u - yy) >= d - 0.01; }); }
    function metti(v, et, forte) { if (out.some(function (o) { return o.v === v; })) return; out.push({ v: v, et: et, forte: forte }); ys.push(y(v)); }
    var v;
    if (S.pct) {
      var st = [10, 20, 25, 50].filter(function (s) { return s / 100 * h >= spazio; })[0] || 50;
      for (v = 0; v <= 100; v += st) metti(v, true, v % 10 === 0);
      var mi = 5 / 100 * h >= 9 ? 5 : 10;
      for (v = mi; v < 100; v += mi) if (libera(v, 9)) metti(v, false, v % 10 === 0);
      return out.sort(function (a, b) { return a.v - b.v; });
    }
    function dieci(x) { return Math.abs(Math.log10(x) - Math.round(Math.log10(x))) < 1e-9; }
    function rango(x) { var m = x / Math.pow(10, Math.floor(Math.log10(x) + 1e-9)); return Math.abs(m - 1) < 1e-9 ? 0 : Math.abs(m - 5) < 1e-9 ? 1 : Math.abs(m - 2) < 1e-9 ? 2 : Math.abs(m - 2.5) < 1e-9 ? 3 : 4; }
    var cand = [];
    for (var e = 0; e <= 8; e++) [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 7.5, 8, 9].forEach(function (m) {
      var c = m * Math.pow(10, e); if (Math.abs(c - Math.round(c)) > 1e-9) return; c = Math.round(c);
      if (c > S.lo && c < S.hi) cand.push(c);
    });
    metti(S.lo, true, true); metti(S.hi, true, true);
    cand.sort(function (a, b) { return rango(a) - rango(b) || b - a; });
    cand.forEach(function (c) { if (rango(c) <= 3 && libera(c, spazio)) metti(c, true, dieci(c)); });
    cand.forEach(function (c) { if (libera(c, 9)) metti(c, false, dieci(c)); });
    return out.sort(function (a, b) { return a.v - b.v; });
  }
  // le righe accanto alla colonna: spostate solo quanto serve perché non si tocchino (ys in ordine, dall'alto), mai fuori da lo-hi
  function sistema(y0, gap, lo, hi) {
    var n = y0.length, ys = y0.map(function (y) { return tra(lo, y, hi); }), i;
    if (n > 1) gap = Math.min(gap, (hi - lo) / (n - 1));
    for (var k = 0; k < 60; k++) {
      var mosso = false;
      for (i = 1; i < n; i++) { var d = ys[i] - ys[i - 1]; if (d < gap - 0.01) { var m = (gap - d) / 2; ys[i] += m; ys[i - 1] -= m; mosso = true; } }
      for (i = 0; i < n; i++) ys[i] = tra(lo, ys[i], hi);
      if (!mosso) break;
    }
    for (i = 1; i < n; i++) ys[i] = Math.max(ys[i], ys[i - 1] + gap);
    if (n && ys[n - 1] > hi) { ys[n - 1] = hi; for (i = n - 2; i >= 0; i--) ys[i] = Math.min(ys[i], ys[i + 1] - gap); }
    return ys;
  }

  // =========================================================
  //  LE DOMANDE (data/stima-domande.js e data/stima-gruppo.js) e la memoria di quelle uscite
  // =========================================================
  var MEM = "sg-stima-uscite";
  function vere() { return window.SG_STIMA_DOMANDE || []; }
  function gruppo() { return window.SG_STIMA_GRUPPO || []; }
  function trova(ref) {
    if (!ref) return null;
    var l = ref.k === "g" ? gruppo() : vere();
    for (var i = 0; i < l.length; i++) if (l[i].id === ref.id) return { k: ref.k, id: l[i].id, c: l[i].c, d: l[i].d, r: l[i].r, m: l[i].m, p: l[i].p, u: l[i].u, x: l[i].x };
    return null;
  }
  function leggiMem() { try { var m = JSON.parse(localStorage.getItem(MEM) || "{}"); return { v: m.v || [], g: m.g || [] }; } catch (e) { return { v: [], g: [] }; } }
  function quanteGruppo(n) { return n >= 10 ? 3 : n >= 7 ? 2 : 1; }
  // 👥 LE DOMANDE GIÀ VISTE DA TUTTI (8 dic 2026, il proprietario sul Quiz: dopo una partita ospitata da lui, in quella ospitata dalla sua
  //   fidanzata «sono riapparse alcune delle stesse domande»; qui era uguale). Nessun ordine fisso: la memoria stava solo sul telefono di chi
  //   ospita. Ora ognuno segna le domande che vede (segnaVista, anche da ospite e da chi guarda) e quando entra manda le sue ultime
  //   VISTE_AMICI a chi tiene la partita, che le evita (scegliDomande, unaVera: prima le mai viste da nessuno, poi quelle viste solo dagli
  //   amici, poi le sue uscite da più tempo), come la Ruota.
  var VISTE_AMICI = 600;
  function vistePerJoin() { var m = leggiMem(); return { v: m.v.slice(-VISTE_AMICI), g: m.g.slice(-VISTE_AMICI) }; }
  function amiciDa(H) { var a = H && H.visteAmici || {}; return { v: a.v || {}, g: a.g || {} }; }
  var ULTIMA_VISTA = null;
  // (22 dic 2026) è l'UNICO posto dove una domanda diventa «vista»: quando compare sullo schermo, su ogni telefono, anche quello di chi
  // ospita e sullo stesso telefono. Prima chi ospitava le segnava tutte all'inizio: a uscire alla 2ª si bruciavano anche le altre.
  function segnaVista(vm) {
    var q = vm && vm.q; if (!q || !q.id || vm.passo === "ripresa") return;
    if (vm.loc && vm.mano && vm.presa !== vm.mano) return;   // (sullo stesso telefono, «Passa il telefono»: la domanda non si vede ancora)
    var k = q.k + "|" + q.id; if (k === ULTIMA_VISTA) return; ULTIMA_VISTA = k;
    var mem = leggiMem(), l = q.k === "g" ? "g" : "v", tot = (q.k === "g" ? gruppo() : vere()).length, resta = q.k === "g" ? 12 : 25;
    mem[l] = mem[l].filter(function (id) { return id !== q.id; }).concat(q.id).slice(-Math.max(0, tot - resta));   // (come segna: ne restano sempre «resta» mai uscite)
    try { localStorage.setItem(MEM, JSON.stringify(mem)); } catch (e) {}
  }
  // sceglie le domande della partita: prima quelle mai uscite su questo telefono, poi quelle viste solo dagli amici, poi le uscite da
  // più tempo. Le domande sul gruppo stanno in mezzo, mai l'ultima (che vale doppio)
  // ⭐ IL SORTEGGIO CHE SA QUALI SONO BELLE (22 dic 2026, il proprietario: «quelle interessanti sulle curiosità non mi sono mai uscite»; in
  // 10 partite simulate ne usciva poco più di una su 6). Il voto (v) sta nei dati: 3 bella, 2 buona, 1 passabile. Due posti su tre sono
  // per le belle (sempre il primo e l'ultimo), gli altri per le buone; una passabile ogni tanto (RARA). Mai due dello stesso tema di
  // fila e, finché si può, al massimo due dello stesso tema (tre in 10 domande), così il calcio non riempie la partita.
  var RARA = 0.12;
  function postiBelli(n) {   // quali posti vanno alle belle: 2 su 3, sparsi, il primo e l'ultimo sempre
    var q = Math.round(n * 2 / 3), out = [], i;
    for (i = 0; i < n; i++) out.push(false);
    for (i = 0; i < q; i++) out[q < 2 ? n - 1 : Math.round(i * (n - 1) / (q - 1))] = true;
    return out;
  }
  // una domanda vera: gia = le domande già nella partita, voto = quello che serve qui, vicini = i temi che non può avere
  function pescaVera(gia, voto, vicini, usate, viste, tetto) {
    var L = vere().filter(function (d) { return gia.indexOf(d) < 0; }), l = L.filter(function (d) { return vicini.indexOf(d.c) < 0; });
    if (l.length) L = l;
    function stesse(d) { return gia.filter(function (x) { return x.c === d.c; }).length; }
    var nuove = L.filter(function (d) { return usate.indexOf(d.id) < 0; }), mai = nuove.filter(function (d) { return !viste[d.id]; });
    if (mai.length) nuove = mai;
    l = nuove.filter(function (d) { return stesse(d) < tetto; }); if (l.length) nuove = l;
    if (!nuove.length) return L.sort(function (a, b) { return usate.indexOf(a.id) - usate.indexOf(b.id); })[0] || null;   // (tutte uscite: quella uscita da più tempo)
    function dist(d) { return Math.abs((d.v || 2) - voto) + ((d.v || 2) === 1 ? 0.5 : 0); }   // (finite quelle del voto giusto: le più simili, le passabili per ultime)
    var m = Math.min.apply(null, nuove.map(dist));
    return mischia(nuove.filter(function (d) { return dist(d) === m; }))[0];
  }
  function scegliDomande(n, conGruppo, amici) {
    var V = vere(), G = gruppo(), mem = leggiMem(); amici = amici || { v: {}, g: {} };
    if (window.__stimaForza) return window.__stimaForza.map(function (d) {   // (solo le prove e le foto: le domande scelte, per testo)
      var g = /^Che percentuale/.test(d), l = g ? G : V;
      for (var i = 0; i < l.length; i++) if (l[i].d.indexOf(d) === 0) return { k: g ? "g" : "v", id: l[i].id };
      return null;
    }).filter(Boolean);
    var ng = conGruppo && G.length ? Math.min(quanteGruppo(n), G.length) : 0, nv = n - ng;
    var gg = mischia(G.filter(function (d) { return mem.g.indexOf(d.id) < 0 && !amici.g[d.id]; }))
      .concat(mischia(G.filter(function (d) { return mem.g.indexOf(d.id) < 0 && amici.g[d.id]; })),   // 👥 viste solo dagli amici
        mem.g.map(function (id) { return G.filter(function (d) { return d.id === id; })[0]; }).filter(Boolean)).slice(0, ng);
    var vv = [], belli = postiBelli(nv), i;
    for (i = 0; i < nv; i++) {
      var d = pescaVera(vv, belli[i] ? 3 : Math.random() < RARA ? 1 : 2, i ? [vv[i - 1].c] : [], mem.v, amici.v, n >= 10 ? 3 : 2);
      if (!d) break;
      vv.push(d);
    }
    var pos = [], lista = [], iv = 0, ig = 0;
    for (var j = 0; j < ng; j++) pos.push(Math.floor((j + 1) * (n - 1) / (ng + 1)));
    for (i = 0; i < n; i++) {
      if (pos.indexOf(i) >= 0 && gg[ig]) lista.push({ k: "g", id: gg[ig++].id });
      else if (vv[iv]) lista.push({ k: "v", id: vv[iv++].id });
      else if (gg[ig]) lista.push({ k: "g", id: gg[ig++].id });
    }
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
  // 🎯 Centro: entro l'1% del numero vero; nelle percentuali entro 1 punto su 100 (l'1% di 40 sarebbe solo il 40 preciso)
  function tolleranza(dom) { return dom.p ? 1 : dom.r * CENTRO; }
  function esitoVero(dom, linea, fiche, doppia) {
    var r = dom.r, best = Infinity, k = doppia ? 2 : 1, punti = {}, centro = [], vinc = [], vinti = [], fichePt = {};
    linea.forEach(function (s) { best = Math.min(best, Math.abs(s.v - r)); });
    linea.forEach(function (s, i) { if (Math.abs(s.v - r) === best) vinti.push(i); });
    function dai(id, n) { punti[id] = (punti[id] || 0) + n * k; }
    vinti.forEach(function (i) { linea[i].ids.forEach(function (id) { vinc.push(id); dai(id, P_VICINO); }); });
    linea.forEach(function (s) { if (Math.abs(s.v - r) <= tolleranza(dom)) s.ids.forEach(function (id) { centro.push(id); dai(id, P_CENTRO); }); });
    Object.keys(fiche).forEach(function (id) {
      (fiche[id] || []).forEach(function (v) {
        for (var i = 0; i < linea.length; i++) if (linea[i].v === v && vinti.indexOf(i) >= 0) { dai(id, P_FICHE * linea[i].q); fichePt[id] = (fichePt[id] || 0) + P_FICHE * linea[i].q * k; }
      });
    });
    return { k: "v", r: r, x: dom.x || "", u: dom.u || "", vinti: vinti, vinc: vinc, centro: centro, tol: tolleranza(dom), punti: punti, fichePt: fichePt, fiche: fiche, doppia: !!doppia };
  }
  function esitoGruppo(stime, players, doppia) {
    var ids = players.map(function (p) { return p.id; }).filter(function (id) { return stime[id] != null; });
    if (!ids.length) return { k: "g", media: null, ord: [], punti: {}, doppia: !!doppia };
    var media = ids.reduce(function (a, id) { return a + stime[id]; }, 0) / ids.length, k = doppia ? 2 : 1, punti = {};
    var ord = ids.map(function (id) { return { id: id, v: stime[id], d: Math.abs(stime[id] - media) }; }).sort(function (a, b) { return a.d - b.d; });
    // in 2 il secondo prende 0 (come in Indovina il prezzo): conta chi gioca la domanda (presente, o che ha dato il numero)
    var quanti = players.filter(function (p) { return !p.via || stime[p.id] != null; }).length, tab = quanti < 3 ? P_GRUPPO.slice(0, 1) : P_GRUPPO;
    ord.forEach(function (o) { o.pos = 1 + ord.filter(function (x) { return x.d < o.d - 1e-9; }).length; o.pt = (tab[o.pos - 1] || 0) * k; if (o.pt) punti[o.id] = o.pt; });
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
      guarda: [], prossimi: [], visteAmici: { v: {}, g: {} } };
    var R = LOC ? null : t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players), respiroMs = 0, attesi = [];
    if (riprendo) {
      H = R.stato;
      H.to = null; H.pronta = false; H.rip = H.rip || 0; H.prossimi = [];
      H.visteAmici = amiciDa(R.soloQui && R.soloQui.visteAmici ? R.soloQui : null);   // 👥 (il vice: solo le sue; gli amici che rientrano le rimandano)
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
    // una domanda vera che non c'è già nella partita (prima quelle mai uscite su questo telefono)
    function unaVera() {
      var gia = H.lista.map(function (x) { return x && x.k === "v" ? trova(x) : null; }), V = vere();
      function dati(x) { return x ? V.filter(function (d) { return d.id === x.id; })[0] : null; }
      var vicini = [gia[H.qi - 1], gia[H.qi + 1]].filter(Boolean).map(function (x) { return x.c; });
      var d = pescaVera(gia.map(dati).filter(Boolean), 3, vicini, leggiMem().v, amiciDa(H).v, H.n >= 10 ? 3 : 2);
      if (!d) return null;
      return { k: "v", id: d.id };
    }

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
          if (m.viste && typeof m.viste === "object") ["v", "g"].forEach(function (l) {   // 👥 le domande che ha già visto
            if (Array.isArray(m.viste[l])) m.viste[l].slice(-VISTE_AMICI).forEach(function (x) { if (typeof x === "string" && x.length <= 12) H.visteAmici[l][x] = 1; });
          });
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
        q: q ? { k: q.k, id: q.id, c: q.c, d: q.d, u: q.u, mx: q.k === "v" ? q.m : undefined, p: q.p || undefined } : null,   // mx = il massimo della scala (non dice niente della risposta)
        stat: H.fase === "fine" ? H.statFine : null, pid: H.fase === "fine" ? H.pid : null,
        fattiS: H.fattiS, fattiF: H.fattiF,
        linea: H.passo === "fiche" || riv || (H.passo === "ripresa" && H.linea) ? H.linea : null,
        esito: riv ? H.esito : null, da: riv ? Date.now() - H.rivT : 0,
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, col: p.col, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" || H.fase === "fine" ? (p.omino || null) : undefined }; }),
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
      Object.keys(H).forEach(function (k) { if (k !== "to" && k !== "prossimi" && k !== "visteAmici") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, col: p.col, via: !!p.via }; });
      t.ricorda(s, { visteAmici: H.visteAmici });   // (👥 solo qui: la copia per il vice resta leggera)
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
      H.lista = scegliDomande(H.n, H.gruppo && presenti().length >= MIN_GRUPPO, amiciDa(H)); H.n = H.lista.length;
      iniziaDomanda();
    }
    function iniziaDomanda() {
      entrano();
      // in meno di 3 una domanda su di noi sarebbe sempre pari: al suo posto una domanda vera (anche se uno è uscito a metà partita)
      if (H.lista[H.qi] && H.lista[H.qi].k === "g" && presenti().length < MIN_GRUPPO) { var nv = unaVera(); if (nv) H.lista[H.qi] = nv; }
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
      // con una stima sola in fila (tutti lo stesso numero, o uno solo l'ha dato) non c'è niente da scegliere: si va dritti al numero vero
      // in meno di 4 niente fiche (MIN_FICHE): dalla stima si passa al numero vero, e le quote ×2, ×3 non si vedono
      if (H.linea.length < 2 || presenti().length < MIN_FICHE) { H.linea.forEach(function (s) { delete s.q; }); return rivela(); }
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
        v = q.k === "g" || q.p ? Math.max(0, Math.min(100, v)) : Math.max(1, Math.min(q.m || MAXV, v));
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
      if (H.players.length < MIN_TROFEI) return null;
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
        onAperto: function (id) { S.myId = id; cb.myId = id; S.rete.invia({ t: "join", nome: S.nome, omino: t.mioOmino(S.nome), viste: vistePerJoin() }); },   // (👥 le domande che ho già visto)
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
    segnaVista(vm);   // 👥 la domanda che vedo: la ricordo anche da ospite e da chi guarda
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
    vm.players.forEach(function (p) { if (p.omino) OMINI[p.id] = p.omino; });   // (i gettoni per il podio della fine: nella foto ci sono solo in saletta)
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
    ui.G = grafica();   // (le proposte grafiche A/B/C: spente, «oggi» = com'era)
    ui.scena = el("div", { class: "stima-scena" + (ui.targa ? " stima-con-targa" : "") + (ui.G ? " stima-g stima-g" + ui.G : "") }, [
      el("div", { class: "stima-barra" }, [esci, ui.titolo, ui.doppia, ui.tempo]), ui.barraT, ui.punti, ui.centro, ui.piede, ui.avviso]);
    if (ui.G) { ui.fondo = el("div", { class: "stima-fondi" }); ui.scena.insertBefore(ui.fondo, ui.scena.firstChild); }
    s._contenuto.appendChild(ui.scena);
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
    if (ui.G) tingi(ui, vm.passo === "ripresa" ? null : catDi(vm.q));
    chips(ui, vm, me);
    if (ui.guardo && !ui.targa && !ui.faccine) { ui.faccine = ui.t.faccine(); if (ui.faccine) ui.piede.parentNode.insertBefore(ui.faccine, ui.avviso); }
    if (ui.faccine) ui.faccine.style.display = ui.guardo ? "" : "none";
    // la vista: si rifà solo quando cambia il passo (o chi ha il telefono), poi si aggiornano i pezzi
    var k = vm.partita + "|" + vm.qi + "|" + vm.passo + "|" + (vm.rip || 0) + "|" + (cb.locale ? me : "") + "|" + (ui.guardo ? 1 : 0);
    if (k !== ui.vistaK) {
      ui.vistaK = k; if (ui.vista && ui.vista.via) ui.vista.via(); ui.linea = null; if (ui.G) ui.scena.classList.remove("attesa3d");
      while (ui.centro.firstChild) ui.centro.removeChild(ui.centro.firstChild);
      while (ui.piede.firstChild) ui.piede.removeChild(ui.piede.firstChild);
      ui.piede.className = "stima-piede"; ui.centro.className = "stima-centro";   // (5 dic 2026: prima «bloccato» restava e dalla 2ª domanda le stime non si toccavano più)
      ui.vista = vm.passo === "ripresa" ? vistaRipresa(ui, vm) : vm.passo === "stima" ? vistaStima(ui, vm, cb, me) : vm.passo === "fiche" ? vistaFiche(ui, vm, cb, me)
        : vm.passo === "rivela" ? vistaRivela(ui, vm, cb, me) : null;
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
    if (ui.G) {   // (le proposte: da 5 in su due righe, tutti in vista; in 5 e 6 nome e punti affiancati, da 7 il nome sopra e i punti sotto: affiancati in 4 colonne i nomi lunghi si tagliavano)
      var nP = vm.players.length, pc = Math.min(5, Math.ceil(nP / 2));
      ui.punti.style.setProperty("--pc", pc); ui.punti.classList.toggle("riga1", nP > 4 && pc <= 3);
    }
    var lw = ui.punti.clientWidth, kn = vm.players.map(function (p) { return (p.forse ? "📶 " : "") + p.nome; }).join("|") + "#" + lw + "#" + (ui.punti.style.getPropertyValue("--pc") || "");
    if (lw && ui.kNomi !== kn) { ui.kNomi = kn; adattaNomi(ui); }
  }
  // (5 dic 2026) il nome intero nei punteggi in alto: si rimpicciolisce prima di tagliarsi (prima «IL PAPPO…» già in 4)
  function adattaNomi(ui) {
    Object.keys(ui.chip).forEach(function (id) {
      var b = ui.chip[id].n; b.style.fontSize = "";
      for (var f = 0.76, fMin = ui.G ? 0.44 : 0.59, dF = ui.G ? 0.03 : 0.04; b.scrollWidth > b.clientWidth && f > fMin; f -= dF) b.style.fontSize = (f - dF).toFixed(2) + "rem";   // (24 dic: un pixel di troppo bastava a mettere i puntini)
    });
  }
  // (5 dic 2026) i nomi sulle righe delle stime: si rimpiccioliscono prima di tagliarsi (prima «IL / PAPPO» in 3, «IL…» in 8)
  // (5 dic 2026, la colonna; scelta C del Cervello: «il nome conta più di tutto ed è sempre intero») sulle righe accanto alla colonna
  // il nome sta SOTTO il numero: se non ci sta si rimpicciolisce un poco, poi (tanti nomi sulla stessa stima) va su due righe. Il numero:
  // se non ci sta, prima le fiche si accavallano, poi si stringe. (Prima «IL / PAPPO», poi «IL PAPF», «Marc».)
  function adattaRighe(L) {
    L.righe.forEach(function (x) {
      var rv = x.nodo.querySelector(".stima-rv"), b = rv && rv.querySelector("b"), s = rv && rv.querySelector("small"); if (!s) return;
      function corto() { return s.scrollWidth > s.clientWidth + 1 || s.scrollHeight > s.clientHeight + 1; }
      function stringi(f0, fMin) { for (var f = f0; corto() && f > fMin; f -= 0.04) s.style.fontSize = f.toFixed(2) + "rem"; }
      s.style.fontSize = ""; b.style.fontSize = ""; s.classList.remove("due");
      if (x.fi) {
        var nf = x.fi.children.length, fitta = L.box.classList.contains("fitta");
        var stretto = function () { return fitta ? s.scrollWidth > s.clientWidth + 1 : b.offsetWidth > rv.clientWidth; };   // (nelle righe fitte: il nome che non ci sta)
        x.fi.classList.toggle("fitte", nf > 3 || (nf > 1 && stretto()));
        for (var fb = parseFloat(getComputedStyle(b).fontSize) / 16 - 0.04; stretto() && fb > 0.79; fb -= 0.04) b.style.fontSize = fb.toFixed(2) + "rem";
      }
      stringi(parseFloat(getComputedStyle(s).fontSize) / 16 - 0.04, 0.59);
      if (corto() && !L.box.classList.contains("fitta")) { s.classList.add("due"); s.style.fontSize = ""; stringi(0.68, 0.55); }
      else if (corto()) stringi(parseFloat(getComputedStyle(s).fontSize) / 16 - 0.03, 0.5);   // (nelle righe fitte niente seconda riga)
    });
  }
  function avviso(testo) {
    if (!UI || !testo) return;
    UI.avviso.textContent = testo; UI.avviso.classList.remove("su"); void UI.avviso.offsetWidth; UI.avviso.classList.add("su");
  }
  function cartaDomanda(ui, vm, piccola) {
    var q = vm.q || {}, g = q.k === "g";
    if (ui.G) {   // (le proposte) la categoria con la sua emoji 3D; nella C anche l'adesivo grande sull'angolo
      var ca = catDi(q), et = ui.el("small", { class: "stima-dcat" }, [emo3d(ui.el, ca, "stima-dico"), ui.el("span", { text: g ? "Su di noi · vince chi va più vicino alla media" : ca.nome })]);
      var figli = [et, ui.el("p", { text: q.d || "" })];
      if (ui.G === "C") figli.unshift(emo3d(ui.el, ca, "stima-adesivo"));   // (prima di tutto: galleggia nell'angolo e il testo ci gira intorno)
      return ui.el("div", { class: "stima-dom" + (g ? " gruppo" : "") + (piccola ? " piccola" : "") }, figli);
    }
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
  // ----- la soddisfazione della colonna (5 dic 2026, il proprietario: «bella, soddisfacente da riempire, quindi magari delle
  // vibrazioni quando la fai salire e la fai scendere, un suono carino che ti dia soddisfazione») -----
  // Un tic breve a ogni tacca che la colonna passa (mai più di uno ogni 70 ms), un colpo più pieno sui numeri tondi (1, 10, 100…,
  // il massimo); niente al semplice appoggio del dito. Il suono a scatti, come un cricchetto, sale di nota con l'altezza; un «toc»
  // quando lasci. Su iPhone il browser non vibra: lì c'è il suono. (window.__stimaSpiaSuoni: solo le prove, i suoni fatti.)
  var VIB_MS = 70, SUONO_MS = 38, FB = { v: 0, s: 0, att: null }, RUMORE = null;
  function ac0() { try { return SG.audioCtx && SG.audioCtx(); } catch (e) { return null; } }
  function rumore(ac) {
    if (RUMORE && RUMORE.sampleRate === ac.sampleRate) return RUMORE;
    var n = Math.round(ac.sampleRate * 0.05), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return (RUMORE = b);
  }
  function spiaSuono(o) { try { if (window.__stimaSpiaSuoni) window.__stimaSpiaSuoni.push(Object.assign({ t: performance.now() }, o)); } catch (e) {} }
  // il cricchetto: un colpetto secco e una nota corta che sale con l'altezza (p da 0 in fondo a 1 in cima); forte = più pieno
  function scatto(p, forte, piano) {
    spiaSuono({ tipo: "scatto", p: p, forte: !!forte, piano: piano || 1 });
    var ac = ac0(); if (!ac) return;
    try {
      var t0 = ac.currentTime, f = 520 * Math.pow(2, tra(0, p, 1) * 1.6), k = (piano || 1) * (forte ? 1.6 : 1);
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = "triangle"; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f * 0.8, t0 + 0.04);
      g.gain.setValueAtTime(0.05 * k, t0); g.gain.exponentialRampToValueAtTime(0.0005, t0 + (forte ? 0.08 : 0.035));
      o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + 0.09);
      var s = ac.createBufferSource(), bp = ac.createBiquadFilter(), gn = ac.createGain();
      s.buffer = rumore(ac); bp.type = "bandpass"; bp.frequency.value = Math.min(9000, f * 2.4); bp.Q.value = 2.5;
      gn.gain.setValueAtTime(0.09 * k, t0); gn.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.016);
      s.connect(bp); bp.connect(gn); gn.connect(ac.destination); s.start(t0); s.stop(t0 + 0.03);
      if (forte) {
        var o2 = ac.createOscillator(), g2 = ac.createGain();
        o2.type = "sine"; o2.frequency.value = f * 1.5; g2.gain.setValueAtTime(0.035 * k, t0); g2.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.12);
        o2.connect(g2); g2.connect(ac.destination); o2.start(t0); o2.stop(t0 + 0.13);
      }
    } catch (e) {}
  }
  // quando lasci la colonna: un «toc» di legno
  function toc() {
    spiaSuono({ tipo: "toc" });
    var ac = ac0(); if (!ac) return;
    try {
      var t0 = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(320, t0); o.frequency.exponentialRampToValueAtTime(150, t0 + 0.09);
      g.gain.setValueAtTime(0.16, t0); g.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.13);
      o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + 0.14);
      var s = ac.createBufferSource(), lp = ac.createBiquadFilter(), gn = ac.createGain();
      s.buffer = rumore(ac); lp.type = "lowpass"; lp.frequency.value = 1800;
      gn.gain.setValueAtTime(0.12, t0); gn.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.025);
      s.connect(lp); lp.connect(gn); gn.connect(ac.destination); s.start(t0); s.stop(t0 + 0.04);
    } catch (e) {}
  }
  // una tacca passata: il suono (al massimo uno ogni 38 ms) e il tic (al massimo uno ogni 70 ms: il colpo pieno arrivato troppo presto
  // parte appena si può, quelli piccoli si saltano). senzaVib: solo il suono (‹ › al primo tocco: lì vibra già il tasto, col cuore)
  function tacca(p, forte, senzaVib) {
    var ora = performance.now();
    if (ora - FB.s >= SUONO_MS) { FB.s = ora; scatto(p, forte); }
    if (senzaVib) return;
    if (ora - FB.v >= VIB_MS) { var piena = forte || !!FB.att; FB.v = ora; clearTimeout(FB.att); FB.att = null; vibra(piena ? 24 : 8); }   // (un colpo pieno rimandato non si perde)
    else if (forte && !FB.att) FB.att = setTimeout(function () { FB.att = null; FB.v = performance.now(); vibra(24); }, VIB_MS - (ora - FB.v));
  }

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
      if (ui.G) ui.scena.classList.add("attesa3d");
      var conta = el("p", { class: "stima-sotto" });
      ui.centro.appendChild(el("div", { class: "stima-attesa" }, [ui.G ? el("div", { class: "stima-big3d" }, [emo3d(el, catDi(vm.q), "stima-bigemo")]) : el("div", { class: "stima-big", text: "🤔" }), el("p", { text: g ? "Tutti mettono una percentuale…" : "Tutti pensano a un numero…" }), conta]));
      return { agg: function (v) { var n = v.players.filter(function (p) { return !p.via; }).length; conta.textContent = "✓ " + v.fattiS.length + " su " + n; } };
    }
    // (5 dic 2026) la colonna che si riempie col dito, sulla scala di questa domanda; sotto ‹ ✅ Fatto ›
    var inp = creaColonna(el, scalaDi(vm.q), { u: g ? "" : (vm.q.u || ""), G: ui.G, ca: ui.G ? catDi(vm.q) : null });
    ui.centro.appendChild(inp.zona);
    var fatto = el("button", { class: "btn btn-primario stima-fatto", text: "✅ Fatto" });
    var stato = el("p", { class: "stima-stato" });
    ui.piede.classList.add("con-frecce");
    ui.piede.appendChild(inp.meno); ui.piede.appendChild(fatto); ui.piede.appendChild(inp.piu); ui.piede.appendChild(stato);
    var inviata = false, kMia = vm.partita + "|" + vm.qi;
    function chiudi(auto) {
      if (inviata) return;
      var v = inp.valore();
      if (v == null) { if (!auto) avviso("Riempi la colonna col dito"); return; }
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
  // (5 dic 2026, la colonna) le stime accanto alla colonna, per le fiche e la rivelazione: la colonna con la scala della domanda,
  // su di lei il puntino di ogni stima alla sua altezza vera; a destra la sua riga, spostata solo quanto serve perché le righe
  // non si tocchino (un filo unisce il puntino alla riga). dati = [{ v, ids, q }] dalla più alta alla più bassa (q: la quota, se c'è).
  var SVGNS = "http://www.w3.org/2000/svg";
  function creaLinea(ui, vm, me, tocca, S, dati) {
    var el = ui.el, tac = el("div", { class: "stima-tacche" });
    var riempi = el("div", { class: "stima-riempi blu" + (ui.G === "B" || ui.G === "C" ? " oro" : "") }, [el("i", { class: "stima-bolle" })]), col = el("div", { class: "stima-col stretta" }, [riempi]);
    var svg = document.createElementNS(SVGNS, "svg"); svg.setAttribute("class", "stima-fili");
    var box = el("div", { class: "stima-linea stima-colstime" + (dati.length > 6 ? " tante" : "") }, [tac, col, svg]), righe = [];
    dati.forEach(function (s, i) {
      var fi = el("div", { class: "stima-fi" }), figli = [];
      if (s.q) figli.push(el("span", { class: "stima-q", text: "×" + s.q }));
      figli.push(el("div", { class: "stima-rv" }, [el("b", { text: etichetta(S, s.v) }), el("small", { text: nomiDi(vm, s.ids, me) })]));
      figli.push(fi);
      var r = el("div", { class: "stima-riga" + (s.ids.indexOf(me) >= 0 ? " mia" : "") }, figli);
      if (tocca) r.onclick = function () { tocca(i); };
      var p0 = vm.players.filter(function (x) { return x.id === s.ids[0]; })[0], c = (p0 && p0.col) || "#ffffff";
      var pt = el("i", { class: "stima-punto" }); pt.style.setProperty("--c", c);
      var ln = document.createElementNS(SVGNS, "line"); ln.setAttribute("stroke", c); svg.appendChild(ln);
      box.appendChild(r); box.appendChild(pt);
      righe.push({ nodo: r, fi: fi, s: s, punto: pt, filo: ln });
    });
    var L = { box: box, righe: righe, riempi: riempi, S: S, G: null, tacche: [], dopo: null, ro: null };
    L.y = function (v) { var G = L.G; return G ? G.bot - S.pos(v) * (G.bot - G.top) : 0; };
    function layout() {
      var W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
      var largo = etichetta(S, S.hi), fsE = largo.length <= 4 ? 14 : 12, top = 16, bot = H - 16;
      L.tacche = taccheDi(S, bot - top, fsE * 2.3);
      var lw = 0; L.tacche.forEach(function (t) { if (t.et) lw = Math.max(lw, etichetta(S, t.v).length); });
      lw = Math.ceil(lw * fsE * 0.6);
      var colX = lw + 22, colW = 30, rowX = colX + colW + 24, colT = top - 10, colH = bot - top + 20;
      L.G = { W: W, H: H, top: top, bot: bot, colX: colX, colW: colW, colT: colT, colH: colH, rowX: rowX, fsE: fsE };
      while (tac.firstChild) tac.removeChild(tac.firstChild);
      L.ets = [];
      L.tacche.forEach(function (t) {
        var y = L.y(t.v), tk = el("i", { class: "stima-tk" + (t.et ? "" : " picc") });
        tk.style.left = (colX - (t.et ? 14 : 8)) + "px"; tk.style.width = (t.et ? 10 : 5) + "px"; tk.style.top = y.toFixed(1) + "px"; tac.appendChild(tk);
        if (t.et) { var e = el("span", { class: "stima-et", text: etichetta(S, t.v) }); e.style.right = (W - colX + 18) + "px"; e.style.top = y.toFixed(1) + "px"; e.style.fontSize = fsE + "px"; tac.appendChild(e); L.ets.push({ n: e, y: y, via: false }); }
      });
      col.style.left = colX + "px"; col.style.width = colW + "px"; col.style.top = colT + "px"; col.style.height = colH + "px";
      // (6 dic 2026) se le righe da 28 px non ci stanno (in 9-10 sul telefono basso, col riquadro della risposta) diventano «fitte»: il
      // numero e il nome sulla stessa riga, più basse, così non si coprono e il nome resta in vista
      var n = righe.length, fitta = n > 1 && H < 32 * n - 4, rowH = fitta ? Math.max(16, Math.floor(H / n) - 2) : Math.max(28, Math.min(46, Math.floor(H / Math.max(1, n)) - 3));
      if (box.classList.contains("fitta") !== fitta) { box.classList.toggle("fitta", fitta); if (L.dopoFitta) L.dopoFitta(); }
      var y0 = righe.map(function (r) { return L.y(r.s.v); }), ys = sistema(y0, rowH + (fitta ? 2 : 4), rowH / 2 + 1, H - rowH / 2 - 1);
      righe.forEach(function (r, i) {
        r.y0 = y0[i];
        r.nodo.style.left = rowX + "px"; r.nodo.style.top = (ys[i] - rowH / 2).toFixed(1) + "px"; r.nodo.style.height = rowH + "px";
        r.punto.style.left = (colX + colW / 2) + "px"; r.punto.style.top = y0[i].toFixed(1) + "px";
        r.filo.setAttribute("x1", colX + colW - 2); r.filo.setAttribute("y1", y0[i].toFixed(1));
        r.filo.setAttribute("x2", rowX); r.filo.setAttribute("y2", ys[i].toFixed(1));
      });
      if (L.dopo) L.dopo();
    }
    L.layout = layout;
    L.dopoFitta = function () { setTimeout(function () { adattaRighe(L); }, 0); };
    try { L.ro = new ResizeObserver(function () { layout(); adattaRighe(L); }); L.ro.observe(box); } catch (e) { setTimeout(layout, 60); }
    return L;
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
    } : null, scalaDi(vm.q), vm.linea || []);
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
    return { via: function () { if (L.ro) try { L.ro.disconnect(); } catch (e) {} }, agg: function (v, cb2) {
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
      righe.push(["🎯", "Risposta: " + fmtN(es.r) + (es.u ? " " + es.u : ""), "", "risp"]);
      if (es.vinc.length) righe.push(["🏆", (es.vinc.length > 1 ? "Più vicini: " : "Più vicino: ") + es.vinc.map(nome).join(", "), "+" + fmtN(P_VICINO * (es.doppia ? 2 : 1))]);
      else righe.push(["🤷", "Nessuno ha dato un numero", ""]);
      if (es.centro.length) righe.push(["🎯", "Centro! " + es.centro.map(nome).join(", "), "+" + fmtN(P_CENTRO * (es.doppia ? 2 : 1))]);
      Object.keys(es.fichePt).forEach(function (id) {
        var p = vm.players.filter(function (x) { return x.id === id; })[0], d = el("i", { class: "stima-fiche" }); d.style.setProperty("--c", (p && p.col) || "#fff");
        righe.push([d, "Fiche giuste: " + nome(id), "+" + fmtN(es.fichePt[id])]);
      });
    } else {
      if (es.media != null) righe.push(["📊", "Media: " + String(es.media).replace(".", ",") + "%", "", "risp"]);
      es.ord.forEach(function (o) { if (o.pt) righe.push([["🥇", "🥈", "🥉"][o.pos - 1] || "", nome(o.id) + " · " + o.v + "%", "+" + fmtN(o.pt)]); });
      if (!es.ord.length) righe.push(["🤷", "Nessuno ha risposto", ""]);
    }
    righe.forEach(function (r) { box.appendChild(el("div", { class: "stima-er" + (r[3] ? " " + r[3] : "") }, [typeof r[0] === "string" ? el("span", { text: r[0] }) : r[0], el("span", { class: "tx", text: r[1] }), el("b", { text: r[2] })])); });
    if (es.x) box.appendChild(el("p", { class: "stima-sapevi" }, [el("b", { text: "💡 Lo sapevi? " }), document.createTextNode(es.x)]));
    return box;
  }
  // (5 dic 2026) mentre il numero sale, al posto dei punti un riquadro nascosto UGUALE per ogni esito (la risposta, un vincitore,
  // «Lo sapevi?»): prima c'era già quello vero nascosto, più alto con «Centro!» o con tante fiche giuste, e le stime si stringevano
  // di più prima del tempo. Quando il numero si ferma arriva quello vero e lo spazio si allarga o si stringe piano.
  function segnaposto(ui, vm, es) {
    var el = ui.el, box = el("div", { class: "stima-esito velato finto" }), righe = [];
    if (es.k === "v") righe = [["🎯", "Risposta: 0", "risp"], ["🏆", "Più vicino: —"]];
    else { righe = [["📊", "Media: 0%", "risp"]]; var n = Math.min(3, (es.ord || []).length); for (var i = 0; i < Math.max(1, n); i++) righe.push(["🥇", "—"]); }
    righe.forEach(function (r) { box.appendChild(el("div", { class: "stima-er" + (r[2] ? " " + r[2] : "") }, [el("span", { text: r[0] }), el("span", { class: "tx", text: r[1] }), el("b", { text: "+300" })])); });
    if (es.x) box.appendChild(el("p", { class: "stima-sapevi" }, [el("b", { text: "💡 Lo sapevi? " }), document.createTextNode(es.x)]));
    return box;
  }
  function scopri(sotto, finto, vero) {
    var h0 = sotto.offsetHeight;
    if (finto.parentNode === sotto) sotto.replaceChild(vero, finto); else if (vero.parentNode !== sotto) sotto.appendChild(vero);
    sotto.style.height = ""; sotto.style.overflow = "";
    vero.classList.add("su");
    var h1 = sotto.offsetHeight;
    if (Math.abs(h1 - h0) > 1 && sotto.animate) {
      sotto.style.overflow = "hidden";
      var a = sotto.animate([{ height: h0 + "px" }, { height: h1 + "px" }], { duration: 300, easing: "ease-out" });
      a.onfinish = a.oncancel = function () { sotto.style.overflow = ""; };
    }
  }
  // (5 dic 2026, la colonna) la rivelazione, uguale per le domande vere e per quelle su di noi: la colonna si riempie d'azzurro
  // fino al numero vero (o fino alla media), passa i puntini delle stime; la stima più vicina PER ORA si accende, poi chi vince.
  // Sale sempre in ANIM ms, qualunque sia il numero: il tempo non dice niente.
  function righeGruppo(es) {
    var per = {};
    (es.ord || []).forEach(function (o) { (per[o.v] = per[o.v] || []).push(o.id); });
    return Object.keys(per).map(Number).sort(function (a, b) { return b - a; }).map(function (v) { return { v: v, ids: per[v] }; });
  }
  function vistaRivela(ui, vm, cb, me) {
    var el = ui.el, es = vm.esito, g = es.k === "g", S = scalaDi(vm.q);
    ui.centro.appendChild(cartaDomanda(ui, vm, true));
    var L = creaLinea(ui, vm, me, null, S, g ? righeGruppo(es) : (vm.linea || []));
    // le fiche di tutti, coi colori di chi le ha puntate (già decise: non dicono come va a finire)
    if (!g) L.righe.forEach(function (rr) {
      Object.keys(es.fiche || {}).forEach(function (id) {
        var p = vm.players.filter(function (x) { return x.id === id; })[0];
        (es.fiche[id] || []).forEach(function (v) { if (v === rr.s.v) { var d = el("i", { class: "stima-fiche" }); d.style.setProperty("--c", (p && p.col) || "#fff"); d.title = p ? p.nome : ""; rr.fi.appendChild(d); } });
      });
      if (rr.fi.children.length > 3) rr.fi.classList.add("fitte");
    });
    var segno = el("div", { class: "stima-segno" + (g ? " media" : "") }, [el("span", { class: "stima-pill" })]);
    L.box.appendChild(segno);
    ui.centro.appendChild(L.box);
    var sotto = el("div", { class: "stima-sotto-riv" }), esBox = righePunti(ui, vm, me, es), finto = segnaposto(ui, vm, es); sotto.appendChild(finto); ui.centro.appendChild(sotto);
    // (5 dic 2026, scelta D del Cervello) mentre sale, sotto niente spazio vuoto: la colonna prende tutto (uguale per ogni esito);
    // quando si ferma arriva il riquadro dei punti e la colonna si accorcia in 0,3 s
    sotto.style.height = "0px"; sotto.style.overflow = "hidden"; finto.style.display = "none";
    ui.linea = L; adattaRighe(L);
    var meta = g ? (es.media == null ? 0 : es.media) : es.r, pMeta = S.pos(meta), pill = segno.firstChild;
    var t0 = performance.now() - Math.min(ANIM, vm.da || 0), ultimaVic = -1, finito = false, vOra = S.lo, ultV = null, conSuono = (vm.da || 0) < ANIM;
    function testo(v, fermo) { return g ? (fermo && es.media != null ? String(es.media).replace(".", ",") : Math.round(v)) + "%" : fmtN(v); }
    function metti(v) {   // la colonna, la scritta e i puntini all'altezza del numero v
      if (!L.G) return;
      var y = L.y(v);
      segno.style.transform = "translateY(" + y.toFixed(1) + "px)";
      L.riempi.style.transform = "translateY(" + (y - L.G.colT).toFixed(1) + "px)";
      (L.ets || []).forEach(function (x) { var via = Math.abs(x.y - y) < 23; if (x.via !== via) { x.via = via; x.n.classList.toggle("via", via); } });
      if (!g) L.righe.forEach(function (r) { var dentro = v >= r.s.v; if (r.dentro !== dentro) { r.dentro = dentro; r.punto.classList.toggle("preso", dentro); } });
    }
    // quando cambia la misura (il telefono girato): la scritta resta grande quanto ci sta, la colonna sul numero giusto
    L.dopo = function () {
      var lungo = g ? 5 : etichetta(S, S.hi).length;
      segno.style.width = Math.max(30, L.G.colX - 3) + "px";
      pill.style.fontSize = Math.max(10, Math.min(15, (L.G.colX - 14) / (lungo * 0.62))).toFixed(1) + "px";
      metti(vOra);
    };
    if (L.G) L.dopo();
    function vicina(v) { var b = -1, d = Infinity; L.righe.forEach(function (x, i) { var dd = Math.abs(x.s.v - v); if (dd < d) { d = dd; b = i; } }); return b; }
    function passo() {
      if (ui.morto || finito) return;
      var k = Math.min(1, (performance.now() - t0) / ANIM), e = 1 - Math.pow(1 - k, 3), v = k >= 1 ? meta : S.val(pMeta * e);
      vOra = v; pill.textContent = testo(v, k >= 1); metti(v);
      // il cricchetto mentre sale (solo il suono, piano): rallenta con la colonna
      if (conSuono && ultV != null && v > ultV) {
        var n = 0, forte = false;
        L.tacche.forEach(function (t) { if (t.v > ultV && t.v <= v) { n++; if (t.forte) forte = true; } });
        var ora = performance.now();
        if (n && ora - FB.s >= SUONO_MS) { FB.s = ora; scatto(S.pos(v), forte, 0.5); }
      }
      ultV = v;
      var vi = vicina(v);
      if (vi !== ultimaVic) { if (ultimaVic >= 0) L.righe[ultimaVic].nodo.classList.remove("vicina"); if (vi >= 0) { L.righe[vi].nodo.classList.add("vicina"); if (k < 1 && conSuono) suona("tic"); } ultimaVic = vi; }
      if (k >= 1) return arriva();
      requestAnimationFrame(passo);
    }
    function arriva() {
      finito = true; ui.rivFatta = vm.partita + "|" + vm.qi;
      if (ultimaVic >= 0) L.righe[ultimaVic].nodo.classList.remove("vicina");
      if (g) L.righe.forEach(function (x) { if (x.s.ids.some(function (id) { return (es.ord || []).some(function (o) { return o.id === id && o.pos === 1; }); })) { x.nodo.classList.add("vinta"); x.punto.classList.add("preso"); } });
      else {
        es.vinti.forEach(function (i) { if (L.righe[i]) L.righe[i].nodo.classList.add("vinta"); });
        L.righe.forEach(function (x) { if (Math.abs(x.s.v - es.r) <= es.tol) x.nodo.classList.add("centro"); });
      }
      segno.classList.add("fermo"); pill.textContent = testo(meta, true); metti(meta);
      scopri(sotto, finto, esBox);
      chips(ui, vm, me);
      if (conSuono) {
        suona("fine");
        if (me && es.punti[me]) vibra(!g && es.centro.indexOf(me) >= 0 ? [30, 60, 30, 60, 60] : [30, 60, 30]); else if (me && !g) vibra(15);
      }
    }
    requestAnimationFrame(passo);
    piedeAvanti(ui, vm, cb, Math.max(0, ANIM - (vm.da || 0)));
    return { via: function () { finito = true; if (L.ro) try { L.ro.disconnect(); } catch (e) {} } };
  }

  // =========================================================
  //  LA COLONNA (5 dic 2026, la proposta A scelta dal proprietario: D:/SG-stima-prove/grafica/fogli/foglio-A.png; il proprietario:
  //  «mi piace A la colonna, senza le figure… E che comunque sia bella, soddisfacente da riempire»)
  //  Il dito sulla colonna la riempie fino alla sua altezza (conta solo l'altezza); accanto, il numero grande all'altezza del pieno.
  //  Fermo un attimo col dito giù, la PRECISIONE: il dito sposta la 3ª cifra, un passo ogni PX_FINE px. ‹ › muovono la 3ª cifra.
  //  La scala è quella della domanda (scalaDi). Prima: la freccia sulla scala da 1 a 10.000.000 e la lente (fino al 5 dic 2026).
  // =========================================================
  var PX_FINE = 10, MARG = 24;
  function creaColonna(el, S, opz) {
    var PCT = S.pct;
    var tac = el("div", { class: "stima-tacche" });
    var riempi = el("div", { class: "stima-riempi" }, [el("i", { class: "stima-bolle" })]), col = el("div", { class: "stima-col" }, [riempi]);
    var num = el("b", { class: "stima-num" }), un = el("small", { class: "stima-unita", text: opz.u || "" });
    var grande = el("div", { class: "stima-grande" + (opz.G ? " disp" : "") }, [num, un]), filo = el("i", { class: "stima-filo" });
    if (opz.G === "B" && opz.ca) riempi.appendChild(emo3d(el, opz.ca, "stima-boa"));   // (la proposta B: l'emoji della categoria galleggia sul pieno)
    var PAD = opz.G ? { w: 34, t: 7 } : { w: 0, t: 0 };   // (le proposte: il numero sta dentro un display, che ha il suo bordo)
    var lente = el("div", { class: "stima-lente", text: "🔍 Precisione" });
    var aiuto = el("div", { class: "stima-aiuto" }, [el("b", { text: "👆 Trascina su e giù" }), el("span", { text: PCT ? "e riempi la colonna" : "e riempi la colonna · fermati un attimo per la precisione" })]);
    var zona = el("div", { class: "stima-zona stima-colzona" }, [tac, col, filo, grande, lente, aiuto]);
    var meno = el("button", { class: "stima-fr", type: "button", "aria-label": "Meno", text: "‹" }), piu = el("button", { class: "stima-fr", type: "button", "aria-label": "Più", text: "›" });
    var I = { val: S.lo, tocc: false, attivo: true, drag: false, lente: null, fermoT: null, uy: 0, fermoY: 0, G: null, tacche: [], morto: false };
    function ySu(v) { var G = I.G; return G ? G.bot - S.pos(v) * (G.bot - G.top) : 0; }
    function clampV(v) { return Math.max(S.lo, Math.min(S.hi, Math.round(v))); }
    // il numero sotto il dito: 3 cifre dove un passo della 3ª è largo almeno 4 px, se no 2 (la 3ª con la precisione o con ‹ ›)
    function vDaY(y) {
      var G = I.G, v = S.val(tra(0, (G.bot - y) / (G.bot - G.top), 1));
      if (PCT) return clampV(v);
      var p3 = passo3(v), largo = Math.abs(ySu(Math.min(S.hi, v + p3)) - ySu(v));
      return clampV(largo >= 4 ? Math.round(v / p3) * p3 : sig(v, 2));
    }
    function mostra() {
      zona.classList.toggle("tocca", I.tocc);
      if (!I.tocc) return;
      if (PCT) { num.textContent = I.val + S.sg; return; }
      var s = fmtN(I.val);
      if (I.val < 1000) { num.textContent = s; return; }   // la 3ª cifra (quella di ‹ ›) accesa, dai numeri da 4 cifre in su
      var e = Math.round(Math.log10(passo3(I.val))), place = 0, h = "";
      for (var i = s.length - 1; i >= 0; i--) { var ch = s[i]; if (ch === ".") { h = "." + h; continue; } h = (place === e ? "<span class=c>" + ch + "</span>" : ch) + h; place++; }
      num.innerHTML = h;
    }
    function disegna() {   // solo transform: la colonna, il filo e il numero grande all'altezza del numero
      var G = I.G; if (!G) return;
      if (!I.tocc) { riempi.style.transform = "translateY(" + (G.colH + 4) + "px)"; return; }
      var y = ySu(I.val), ny = tra(G.top + G.fs * 0.5, y, G.bot - G.fs * 0.5 - G.unH);
      riempi.style.transform = "translateY(" + (y - G.colT).toFixed(1) + "px)";
      filo.style.transform = "translateY(" + y.toFixed(1) + "px)";
      grande.style.transform = "translateY(" + (ny - G.fs * 0.55 - PAD.t).toFixed(1) + "px)";
    }
    function misura() {
      var r = zona.getBoundingClientRect(); if (!r.width || !r.height) return false;
      var W = r.width, H = r.height, top = MARG, bot = H - MARG, largo = etichetta(S, S.hi);
      var fsE = largo.length <= 3 ? 16 : largo.length <= 5 ? 14 : 13;
      I.G = { top: top, bot: bot };
      I.tacche = taccheDi(S, bot - top, fsE * 2.2);
      var lw = 0; I.tacche.forEach(function (t) { if (t.et) lw = Math.max(lw, etichetta(S, t.v).length); });
      lw = Math.ceil(lw * fsE * 0.6);
      var colW = largo.length > 5 ? 64 : 80, colX = Math.min(Math.round(W * 0.42), lw + 32), colT = top - 14, colH = bot - top + 28;
      var numX = colX + colW + 22, avail = Math.max(40, W - numX - 4);
      // il numero grande: la stessa misura per tutta la domanda (ci sta il numero più lungo della scala)
      var prima = num.innerHTML; num.style.fontSize = "64px"; num.textContent = largo;
      var wl = num.scrollWidth || 1, fs = tra(20, 64 * (avail - PAD.w) / wl, 68);
      num.style.fontSize = fs.toFixed(1) + "px"; num.innerHTML = prima;
      grande.style.left = numX + "px"; grande.style.width = avail + "px";
      var unH = un.textContent ? un.offsetHeight + 6 : 0;
      I.G = { W: W, H: H, top: top, bot: bot, colX: colX, colW: colW, colT: colT, colH: colH, numX: numX, fs: fs, unH: unH };
      while (tac.firstChild) tac.removeChild(tac.firstChild);
      I.tacche.forEach(function (t) {
        var y = ySu(t.v), tk = el("i", { class: "stima-tk" + (t.et ? "" : " picc") });
        tk.style.left = (colX - (t.et ? 16 : 9)) + "px"; tk.style.width = (t.et ? 12 : 6) + "px"; tk.style.top = y.toFixed(1) + "px"; tac.appendChild(tk);
        if (t.et) { var e = el("span", { class: "stima-et", text: etichetta(S, t.v) }); e.style.right = (W - colX + 22) + "px"; e.style.top = y.toFixed(1) + "px"; e.style.fontSize = fsE + "px"; tac.appendChild(e); }
      });
      col.style.left = colX + "px"; col.style.width = colW + "px"; col.style.top = colT + "px"; col.style.height = colH + "px";
      filo.style.left = (colX + colW) + "px"; filo.style.width = Math.max(0, numX - colX - colW - 4) + "px";
      aiuto.style.left = (colX + colW + 14) + "px";
      disegna();
      return true;
    }
    // un numero nuovo: modo «zitto» (il dito appena appoggiato: niente tic), «dito» (un tic a ogni tacca passata), «fine» (un tic a
    // ogni numero: la precisione e ‹ ›; il colpo pieno se passa un numero tondo)
    function cambia(v, modo, senzaVib) {
      v = clampV(v);
      var prima = I.tocc ? I.val : null;
      if (prima === v) return;
      I.val = v; I.tocc = true; mostra(); disegna();
      if (prima == null || modo === "zitto") return;
      var a = Math.min(prima, v), b = Math.max(prima, v), su = v > prima, n = 0, forte = false;
      I.tacche.forEach(function (t) { if (su ? t.v > a && t.v <= b : t.v >= a && t.v < b) { n++; if (t.forte) forte = true; } });
      if (n || modo === "fine") tacca(S.pos(v), forte, senzaVib);
    }
    function yIn(e) { return e.clientY - zona.getBoundingClientRect().top; }
    function chiudiLente() { I.lente = null; lente.classList.remove("su"); zona.classList.remove("fine"); }
    function apriLente() {
      if (!I.drag || PCT || !I.tocc || I.lente) return;
      // la precisione serve solo dove la 3ª cifra sotto il dito è stretta
      if (Math.abs(ySu(Math.min(S.hi, I.val + passo3(I.val))) - ySu(I.val)) >= PX_FINE * 0.8) return;
      I.lente = { y: I.uy, v: I.val, n: 0 }; lente.classList.add("su"); zona.classList.add("fine");
    }
    function avviaFermo(y) { clearTimeout(I.fermoT); I.fermoY = y; if (PCT || I.lente) return; I.fermoT = setTimeout(apriLente, 260); }
    zona.addEventListener("pointerdown", function (e) {
      if (!I.attivo || (!I.G && !misura())) return;   // (il dito arrivato prima della prima misura: si misura adesso)
      e.preventDefault(); try { zona.setPointerCapture(e.pointerId); } catch (x) {}
      ac0();   // il suono si sveglia col primo tocco (iPhone)
      I.drag = true; aiuto.style.opacity = 0; chiudiLente();
      var y = yIn(e); I.uy = y; cambia(vDaY(y), "zitto"); avviaFermo(y);
    });
    zona.addEventListener("pointermove", function (e) {
      if (!I.drag) return;
      var y = yIn(e); I.uy = y;
      if (I.lente) {
        var n = Math.round((I.lente.y - y) / PX_FINE);
        if (n !== I.lente.n) { I.lente.n = n; var v = I.lente.v, d = n > 0 ? 1 : -1; for (var i = 0; i < Math.abs(n); i++) v = clampV(v + d * passo3(v)); cambia(v, "fine"); }
      } else cambia(vDaY(y), "dito");
      if (Math.abs(y - I.fermoY) > 3) avviaFermo(y);
    });
    function su() { if (!I.drag) return; I.drag = false; clearTimeout(I.fermoT); chiudiLente(); if (I.tocc && I.attivo) toc(); }
    zona.addEventListener("pointerup", su); zona.addEventListener("pointercancel", su); zona.addEventListener("lostpointercapture", su);
    // ‹ ›: un tocco = la 3ª cifra (nelle percentuali 1%); tenute premute corrono sempre più in fretta, come i tasti degli anni
    // della Linea del tempo. Al primo tocco vibra già il tasto (il cuore): il tic solo mentre corre.
    function freccia(b, d) {
      var premuto = false, n = 0, tA = null, tP = null, finito = 0;
      function passo(salto, vib) {
        if (!I.attivo) return;
        var v = I.tocc ? I.val : (PCT ? 50 : S.lo);   // (mai il mezzo della scala: sarebbe un aiuto)
        for (var i = 0; i < salto; i++) v = clampV(v + d * (PCT ? 1 : passo3(v)));
        if (!I.tocc) { aiuto.style.opacity = 0; cambia(v, "zitto"); tacca(S.pos(v), false, true); return; }
        cambia(v, "fine", !vib);
      }
      function ferma() { premuto = false; clearTimeout(tA); clearTimeout(tP); b.classList.remove("giu"); }
      function corri() { if (!premuto || !b.isConnected) return ferma(); n++; passo(n < 12 ? 1 : n < 22 ? 2 : n < 32 ? 5 : n < 42 ? 10 : n < 52 ? 25 : 50, true); tP = setTimeout(corri, Math.max(45, 170 - n * 9)); }
      b.addEventListener("pointerdown", function (e) { if (e.button || !I.attivo) return; ac0(); premuto = true; n = 0; finito = 0; b.classList.add("giu"); passo(1, false); tA = setTimeout(corri, 420); try { b.setPointerCapture(e.pointerId); } catch (x) {} });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (ev) { b.addEventListener(ev, function () { if (premuto) finito = Date.now(); ferma(); }); });
      b.addEventListener("click", function () { if (finito && Date.now() - finito < 600) { finito = 0; return; } passo(1, false); });
      b.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    }
    freccia(meno, -1); freccia(piu, 1);
    var ro = null;
    try { ro = new ResizeObserver(function () { misura(); }); ro.observe(zona); } catch (e) { setTimeout(misura, 60); }
    // (solo le prove) dove sta un numero sulla colonna, dal bordo di sopra della zona, e le tacche
    zona.__y = function (v) { return ySu(v); }; zona.__tacche = function () { return I.tacche; }; zona.__scala = S;
    mostra();
    return { zona: zona, meno: meno, piu: piu,
      valore: function () { return I.tocc ? I.val : null; },
      metti: function (v) { I.tocc = true; I.val = clampV(v); mostra(); disegna(); aiuto.style.opacity = 0; },
      attiva: function (b) { I.attivo = !!b; zona.classList.toggle("spenta", !b); meno.classList.toggle("spenta", !b); piu.classList.toggle("spenta", !b); if (!b) { I.drag = false; clearTimeout(I.fermoT); chiudiLente(); } },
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
    stile(); var s = t.schermata({ icona: "🏆", titolo: "Classifica finale" });
    var targa = !!t.guarda && !t.eliminazione, cl = vm.classifica || [], fac = targa ? null : t.faccine();
    s.classList.add("stima-fine");
    if (targa) s.classList.add("stima-fine-targa");
    (vm.players || []).forEach(function (p) { if (p.omino) OMINI[p.id] = p.omino; });   // (i gettoni del podio: anche per chi è arrivato dopo la saletta)
    var G = grafica(), conPodio = !!G && cl.length >= 2;   // (le proposte A/B/C: i primi tre sul podio, gli altri sotto)
    if (G) { s.classList.add("stima-gfin", "stima-gfin" + G); s.style.background = fondoDi(G, null); }
    if (conPodio) s._contenuto.appendChild(podio(t, vm, cb, cl));
    var fitta = conPodio ? cl.length > 6 : cl.length > 6 || cl.length * 71 + 300 + (fac ? 56 : 0) > (window.innerHeight || 640);
    var ol = t.el("ol", { class: "classifica" + (fitta ? " fitta" : "") }), med = medaglie(cl.map(function (r) { return r.pos; }));
    cl.forEach(function (r, i) {
      if (conPodio && i < 3) return;
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: med[i] }),
        t.el("span", { class: "nome", text: r.id === cb.myId ? r.nome + " (tu)" : r.nome }),
        t.el("span", { class: "punti", text: fmtN(r.punti) }) ]));
    });
    if (ol.firstChild) s._contenuto.appendChild(ol);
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
  // =========================================================
  //  🎨 LE PROPOSTE GRAFICHE A/B/C (6 dic 2026, la notte; il Cervello: «meno buie e più nostre», col Quiz grafica C come
  //  riferimento: scena tinta dal colore, emoji grande, tasti in rilievo, display d'oro dei numeri). Dal 6 dic 2026 la B è ACCESA per tutti:
  //  GRAFICA = "oggi" è com'era; per le foto window.__stimaGrafica = "A" | "B" | "C" (letta anche dalla pagina che contiene i
  //  telefoni finti). Foto, fogli e LEGGIMI: D:/SG-stima-grafica-prove.
  //   A «Gemello del Quiz»: la scena prende il colore della categoria con la sua emoji 3D grande e leggera di lato, la domanda col
  //     bordo del colore, punteggi, tasti e stime in rilievo, il numero in un display d'oro (come il 500 del Quiz).
  //   B «La colonna a colori»: la colonna si riempie col colore della categoria e la sua emoji 3D galleggia sul pieno; il numero
  //     su un tabellone a led d'oro; la risposta vera sale d'oro. Dietro, uno sfondo fermo di Gemini (carte/stima/fondo.webp, che
  //     il gioco colora con la categoria; finché non c'è, solo il colore).
  //   C «Carta e colori»: il più luminoso: la scena è il colore pieno della categoria, domanda, punteggi e stime su cartoncini
  //     crema con le scritte scure, l'emoji come un bollino, ombre da gioco in scatola, il numero su un cartellino d'oro.
  //  In tutte e tre: chi aspetta vede l'emoji della categoria grande, la risposta è un display d'oro, la classifica un podio.
  // =========================================================
  var GRAFICA = "B";   // (6 dic 2026: il proprietario ha scelto la B «La colonna a colori»; "oggi" = com'era)
  function grafica() {
    var g = null;
    try { g = window.__stimaGrafica || (window.parent && window.parent !== window ? window.parent.__stimaGrafica : null); } catch (e) {}
    g = g || GRAFICA;
    return /^[ABC]$/.test(g) ? g : null;
  }
  // le categorie: nome, emoji 3D (carte/emoji-grandi), emoji, colore (12 colori lontani tra loro)
  var CATG = {
    cibo: ["Cibo", "1f35d", "🍝", "#ff7a2f"], record: ["Record", "1f3c6", "🏆", "#e6b422"], natura: ["Natura", "1f33f", "🌿", "#a3a832"], animali: ["Animali", "1f981", "🦁", "#7cbf3a"],
    calcio: ["Calcio", "26bd", "⚽", "#22b35a"], sport: ["Sport", "1f3c5", "🏅", "#2b8fd0"], scienza: ["Scienza", "1f52c", "🔬", "#1fb59a"], gruppo: ["Su di noi", "1f4ca", "📊", "#3fc7f0"],
    italia: ["Italia", "1f3db", "🏛️", "#3a6bff"], spazio: ["Spazio", "1f680", "🚀", "#7a5be0"], arte: ["Arte", "1f3a8", "🎨", "#c04bd6"],
    spettacolo: ["Spettacolo", "1f3ac", "🎬", "#ff5fa2"], corpo: ["Corpo umano", "1fac0", "🫀", "#e8434a"], storia: ["Storia", "1f4dc", "📜", "#b07a4a"],
    italiani: ["Gli italiani", "1f6f5", "🛵", "#3a6bff"]
  };
  function catDi(q) {
    if (!q) return null;
    var k = q.k === "g" ? "gruppo" : q.c, c = CATG[k];
    return c ? { id: k, nome: c[0], f: c[1], ch: c[2], colore: c[3] } : { id: "?", nome: "Domanda", f: "1f3af", ch: "🎯", colore: "#7a5be0" };
  }
  // un'emoji 3D (carte/emoji-grandi); se l'immagine non arriva, l'emoji del telefono
  function emo3d(el, ca, cls) {
    var im = el("img", { class: cls, alt: "", draggable: "false" });
    im.onerror = function () { var s = el("span", { class: cls + " stima-emo", text: ca.ch }); if (im.parentNode) im.parentNode.replaceChild(s, im); };
    im.src = "carte/emoji-grandi/" + ca.f + ".webp";
    return im;
  }
  // i colori (come Il Quiz: niente color-mix, i telefoni vecchi non lo conoscono; il fondo dietro le scritte bianche resta sotto la
  // luminanza 0,18, così si leggono almeno 4,5:1)
  var NOTTE = [17, 20, 46], COL = {}, NEUTRO = "#7a5be0";
  function rgbDi(h) { h = String(h || NEUTRO).replace("#", ""); var n = parseInt(h, 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function aLin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function daLin(x) { x = x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055; return Math.max(0, Math.min(255, Math.round(x * 255))); }
  function lumDi(c) { return 0.2126 * aLin(c[0]) + 0.7152 * aLin(c[1]) + 0.0722 * aLin(c[2]); }
  function aLum(c, L) { var l = lumDi(c) || 0.001; return c.map(function (x) { return daLin(aLin(x) * L / l); }); }
  function mescolaC(a, b, t) { return a.map(function (x, i) { return Math.round(x + (b[i] - x) * t); }); }
  function rgbaC(c, a) { return a == null ? "rgb(" + c.join(",") + ")" : "rgba(" + c.join(",") + "," + a + ")"; }
  function colori(hex) {
    if (COL[hex]) return COL[hex];
    var c = rgbDi(hex), tx = c, l = lumDi(c), i;
    for (i = 0; i < 20 && lumDi(tx) < 0.5; i++) tx = mescolaC(tx, [255, 255, 255], 0.12);   // (il nome sul fondo scuro: schiarito finché si legge)
    var sc = c; for (i = 0; i < 20 && lumDi(sc) > 0.09; i++) sc = mescolaC(sc, [20, 12, 40], 0.1);   // (la tinta scura per le scritte sul crema)
    return (COL[hex] = { c: c, tx: tx, sc: sc,
      s1: aLum(c, Math.min(0.125, 0.045 + 0.1 * Math.pow(l, 0.75))), s2: aLum(mescolaC(NOTTE, c, 0.5), Math.min(0.045, 0.018 + 0.03 * Math.pow(l, 0.75))),
      v1: aLum(c, 0.105), v2: aLum(c, 0.165), v0: aLum(mescolaC(c, [20, 12, 40], 0.35), 0.06), f0: aLum(c, 0.03) });
  }
  var FONDO_A0 = "radial-gradient(110% 55% at 88% 4%,rgba(122,91,224,.34),rgba(122,91,224,0) 70%),radial-gradient(90% 45% at 0% 104%,rgba(224,34,90,.2),rgba(224,34,90,0) 72%),linear-gradient(180deg,#1c1942 0%,#11142e 78%)";
  function fondoDi(G, hex) {
    if (G === "A" && !hex) return FONDO_A0;
    var k = colori(hex || NEUTRO);
    if (G === "A") return "radial-gradient(110% 55% at 88% 4%," + rgbaC(k.s1, 0.95) + "," + rgbaC(k.s1, 0) + " 70%),radial-gradient(90% 45% at 0% 104%," + rgbaC(k.s1, 0.4) + "," + rgbaC(k.s1, 0) + " 72%),linear-gradient(180deg," + rgbaC(k.s2) + " 0%,#11142e 78%)";
    if (G === "B") return "radial-gradient(80% 45% at 30% 62%," + rgbaC(k.v1, 0.9) + "," + rgbaC(k.v1, 0) + " 72%),radial-gradient(110% 50% at 90% 0%," + rgbaC(k.s1) + "," + rgbaC(k.s1, 0) + " 70%),linear-gradient(180deg," + rgbaC(k.s1) + " 0%," + rgbaC(k.s2) + " 100%)";
    return "radial-gradient(120% 60% at 50% 0%," + rgbaC(k.v2) + "," + rgbaC(k.v2, 0) + " 75%),linear-gradient(180deg," + rgbaC(k.v1) + " 0%," + rgbaC(k.v1) + " 55%," + rgbaC(k.v0) + " 100%)";
  }
  // B: lo sfondo fermo di Gemini (testo per Gemini: D:/SG-stima-grafica-prove/gemini-fondo.md); finché non c'è, solo il colore
  var FONDO_IMG = null;
  function fondoImg(fn) {
    if (FONDO_IMG !== null) return fn(FONDO_IMG);
    var im = new Image();
    im.onload = function () { FONDO_IMG = "url(carte/stima/fondo.webp)"; fn(FONDO_IMG); };
    im.onerror = function () { FONDO_IMG = ""; fn(""); };
    im.src = "carte/stima/fondo.webp";
  }
  function varsCat(n, hex) {
    var k = colori(hex || NEUTRO);
    [["--sc", rgbaC(k.c)], ["--stx", rgbaC(k.tx)], ["--ssc", rgbaC(k.sc)], ["--sa", rgbaC(k.c, 0.34)], ["--sb", rgbaC(k.c, 0.72)], ["--sg", rgbaC(k.c, 0.45)],
      ["--sf0", rgbaC(k.f0)], ["--sf2", rgbaC(k.tx)]].forEach(function (x) { n.style.setProperty(x[0], x[1]); });
  }
  // la scena della categoria: un fondo nuovo sale sopra il vecchio (0,6 s, solo opacity), mai un lampo
  function tingi(ui, ca) {
    var k = ca ? ca.id : "";
    if (ui.tinta === k) return;
    var primo = ui.tinta == null; ui.tinta = k;
    varsCat(ui.scena, ca && ca.colore);
    var L = ui.el("div", { class: "stima-fl" + (primo ? " su" : "") });
    L.style.background = fondoDi(ui.G, ca && ca.colore);
    if (ui.G === "B") fondoImg(function (u) { if (!u) return; var im = ui.el("div", { class: "stima-fimg" }); im.style.backgroundImage = u; L.appendChild(im); });
    if (ui.G === "A" && ca) L.appendChild(emo3d(ui.el, ca, "stima-wm"));
    ui.fondo.appendChild(L);
    if (!primo) { void L.offsetWidth; L.classList.add("su"); }
    setTimeout(function () { while (ui.fondo.firstChild && ui.fondo.firstChild !== L) ui.fondo.removeChild(ui.fondo.firstChild); }, primo ? 0 : 700);
  }
  // 🏆 il podio della classifica finale (online): 2° · 1° · 3°, i gettoni il più grandi possibile nello spazio che c'è
  var OMINI = {}, FIGG = {};
  function gettone(id) {
    var cfg = OMINI[id]; if (!cfg || !window.SGOmino) return "";
    var kk = id + "|" + JSON.stringify(cfg);
    if (FIGG[kk] == null) { try { FIGG[kk] = SGOmino.svg(cfg, { quadrato: true }) || ""; } catch (e) { FIGG[kk] = ""; } }
    return FIGG[kk];
  }
  function podio(t, vm, cb, cl) {
    var el = t.el, box = el("div", { class: "stima-podio" });
    [1, 0, 2].forEach(function (i) {
      var r = cl[i]; if (!r) return;
      var p = null; (vm.players || []).forEach(function (x) { if (x.id === r.id) p = x; });
      var pos = Math.max(1, Math.min(3, r.pos || i + 1)), tu = r.id === cb.myId, svg = gettone(r.id), fig = el("div", { class: "stima-ppf" });
      if (svg) fig.innerHTML = svg;
      else { fig.classList.add("disco"); fig.style.setProperty("--c", (p && p.col) || "#b39bff"); fig.textContent = String(r.nome || "?").trim().charAt(0).toUpperCase(); }
      box.appendChild(el("div", { class: "stima-pp p" + pos + (tu ? " tu" : "") }, [
        el("div", { class: "stima-ppc", text: pos === 1 ? "👑" : "" }), fig,
        el("div", { class: "stima-ppn", text: tu ? r.nome + " (tu)" : r.nome }),
        el("div", { class: "stima-ppg" }, [el("span", { class: "stima-ppm", text: ["🥇", "🥈", "🥉"][pos - 1] }), el("b", { text: fmtN(r.punti) }), el("small", { text: "punti" })])
      ]));
    });
    function misura() {
      if (!document.body.contains(box)) return;
      var h = box.clientHeight, w = box.clientWidth; if (!h || !w) return;
      var f = Math.max(40, Math.min(w / 3 * 0.66, (h - 54 - Math.max(112, h * 0.4)) / 1.36, 128));   // (corona, gettone, nome su due righe e il gradino più alto: ci stanno sempre)
      box.style.setProperty("--pf", Math.floor(f) + "px"); box.style.setProperty("--ph", Math.floor(h) + "px");
    }
    if (window.ResizeObserver) new ResizeObserver(misura).observe(box); else window.addEventListener("resize", misura);
    setTimeout(misura, 0);
    return box;
  }
  function cssProposte() {
    var cartone = "#1f1b33", crema = "#fff6e8";
    var rilievo = "inset 0 1.5px 0 rgba(255,255,255,.26),inset 0 -3px 0 rgba(0,0,0,.18),0 5px 0 #0b0c1a,0 9px 16px rgba(0,0,0,.3)";
    var display = "background:linear-gradient(180deg,#0b0620,#1a0f3c);border:2px solid rgba(255,194,71,.65);box-shadow:inset 0 0 14px rgba(0,0,0,.7),0 0 16px rgba(255,194,71,.22),0 4px 0 rgba(0,0,0,.4)";
    var oro = "color:#ffc247;text-shadow:0 0 12px rgba(255,190,60,.8),0 2px 0 #5a3500";
    return [
      // — in comune: il fondo in un livello suo, la categoria sopra la domanda, l'emoji grande di chi aspetta, il display, il podio
      ".stima-scena.stima-g{isolation:isolate;color:#f4f5fb}",
      ".stima-fondi{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:#11142e}",
      ".stima-fl{position:absolute;inset:0;opacity:0;transition:opacity .6s ease}.stima-fl.su{opacity:1}",
      ".stima-fimg{position:absolute;inset:0;background-position:center bottom;background-size:cover;background-repeat:no-repeat;mix-blend-mode:luminosity;opacity:.5}",
      ".stima-wm{position:absolute;right:-48px;top:42%;width:230px;height:230px;opacity:.17;transform:rotate(-12deg);object-fit:contain;font-size:180px;line-height:230px;text-align:center}",
      ".stima-emo{display:inline-block;line-height:1}",
      ".stima-g .stima-dom small.stima-dcat{display:flex;align-items:center;gap:6px;font-weight:800;font-size:.8rem;color:var(--stx,#fff);transition:color .6s}",
      ".stima-g .stima-dcat span{min-width:0}.stima-dico{width:22px;height:22px;object-fit:contain;flex:none;font-size:18px}",
      ".stima-big3d{width:min(40vw,150px);height:min(40vw,150px);animation:stimaGalla 3.2s ease-in-out infinite}",
      ".stima-bigemo{display:block;width:100%;height:100%;object-fit:contain;font-size:min(30vw,116px);line-height:min(40vw,150px);text-align:center}",
      "@keyframes stimaGalla{0%,100%{transform:translateY(0) rotate(-5deg)}50%{transform:translateY(-9px) rotate(5deg)}}",
      ".stima-g .stima-attesa p{text-shadow:0 1px 3px rgba(0,0,0,.4)}.stima-g.attesa3d .stima-wm{opacity:0}",   // (chi aspetta ha già l'emoji grande in mezzo)
      ".stima-g .stima-et{color:#e6e8f5}.stima-g .stima-guida{color:#dfe2f3}",
      ".stima-g .stima-grande.disp{box-sizing:border-box;padding:6px 15px 8px;border-radius:18px;text-align:center}",
      ".stima-g .stima-grande.disp .stima-unita{margin-top:3px;font-size:.84rem}",
      ".stima-g .stima-fatto{box-shadow:inset 0 1.5px 0 rgba(255,255,255,.3),0 5px 0 #6e0a2a,0 9px 16px rgba(0,0,0,.3)!important;transition:transform .1s}",
      ".stima-g .stima-fatto:active{transform:translateY(3px);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.25),0 2px 0 #6e0a2a!important}",
      ".stima-g .stima-fr.giu{transform:translateY(3px)}",
      ".stima-g .stima-er.risp{align-self:center;justify-content:center;gap:6px;margin:1px 0 4px;padding:4px 16px;border-radius:999px}",
      ".stima-g .stima-er.risp .tx{flex:none;font-size:1.12rem;font-weight:900}.stima-g .stima-er.risp b{display:none}",
      ".stima-g .stima-segno.fermo .stima-pill{background:linear-gradient(180deg,#ffe08a,#ffc247);color:#2a1600;text-shadow:none;border-color:#fff3c4}",
      ".stima-riempi.blu.oro{background:linear-gradient(0deg,#a8700a 0%,#ffb020 55%,#ffe08a 100%);box-shadow:0 0 30px rgba(255,194,71,.55)}.stima-riempi.blu.oro::after{box-shadow:0 0 14px 5px rgba(255,220,130,.9)}",
      ".schermata.stima-gfin>.contenuto{display:flex;flex-direction:column;min-height:0}",
      ".stima-podio{flex:none;height:clamp(200px,44vh,330px);display:flex;align-items:flex-end;justify-content:center;gap:8px;padding-top:4px;margin-bottom:10px}",
      ".stima-pp{flex:1 1 0;min-width:0;max-width:140px;display:flex;flex-direction:column;align-items:center;gap:3px}",
      ".stima-ppc{font-size:calc(var(--pf,80px) * .32);line-height:1;height:calc(var(--pf,80px) * .34)}",
      ".stima-ppf{width:var(--pf,80px);height:var(--pf,80px)}.stima-ppf svg{width:100%;height:100%;display:block}",
      ".stima-pp.p2 .stima-ppf,.stima-pp.p3 .stima-ppf{width:calc(var(--pf,80px) * .82);height:calc(var(--pf,80px) * .82)}",
      ".stima-ppf.disco{border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:calc(var(--pf,80px) * .42);color:#1f1b33;box-shadow:inset 0 -4px 0 rgba(0,0,0,.2),0 0 0 3px rgba(255,255,255,.85)}",
      ".stima-ppn{font-weight:900;font-size:clamp(.84rem,4.2vw,1.05rem);max-width:100%;text-align:center;line-height:1.15;overflow-wrap:anywhere}.stima-pp.tu .stima-ppn{color:#ff8fae}",
      ".stima-ppg{width:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:1px;padding-top:7px;border-radius:14px 14px 0 0;overflow:hidden}",
      ".stima-pp.p1 .stima-ppg{height:max(112px,calc(var(--ph,300px) * .4))}.stima-pp.p2 .stima-ppg{height:max(96px,calc(var(--ph,300px) * .3))}.stima-pp.p3 .stima-ppg{height:max(82px,calc(var(--ph,300px) * .25))}",
      ".stima-ppm{font-size:1.2rem;line-height:1.1}.stima-ppg b{font-size:clamp(1.2rem,6.5vw,1.8rem);font-weight:900;line-height:1}.stima-ppg small{font-size:.68rem;font-weight:800;opacity:.75}",
      // — A e B: vetro scuro in rilievo, il bordo del colore della categoria, l'oro nei numeri
      ".stima-gA .stima-esci,.stima-gB .stima-esci{background:rgba(6,7,18,.42);box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}",
      ".stima-gA .stima-chip,.stima-gB .stima-chip{background:rgba(6,7,18,.5);border:1.5px solid var(--sb,rgba(255,255,255,.18));border-left:4px solid var(--c);box-shadow:inset 0 1px 0 rgba(255,255,255,.1);transition:border-color .6s}",
      ".stima-gA .stima-chip i,.stima-gB .stima-chip i{color:#ffc247}.stima-gA .stima-chip.io,.stima-gB .stima-chip.io{border-color:rgba(255,194,71,.85);border-left-color:var(--c)}",
      ".stima-gA .stima-chip.fatto,.stima-gB .stima-chip.fatto{background:rgba(62,224,168,.14)}",
      ".stima-gA .stima-dom{background:linear-gradient(180deg,rgba(6,7,18,.5),rgba(6,7,18,.64));border:2px solid var(--sc,#e0225a);border-radius:18px;box-shadow:0 0 14px var(--sg,rgba(224,34,90,.32)),inset 0 1px 0 rgba(255,255,255,.16),0 6px 16px rgba(0,0,0,.35);transition:border-color .6s,box-shadow .6s}",
      ".stima-gA .stima-dom p{text-align:center}.stima-gA .stima-dom small.stima-dcat{justify-content:center}",
      ".stima-gB .stima-dom{background:linear-gradient(180deg,rgba(6,7,18,.44),rgba(6,7,18,.6));border:0;border-top:5px solid var(--sc,#e0225a);border-radius:16px;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 8px 18px rgba(0,0,0,.35)}",
      ".stima-gA .stima-col{border:2px solid var(--sb);background:linear-gradient(90deg,rgba(255,255,255,.09),rgba(255,255,255,.02)),rgba(6,7,18,.35)}",
      ".stima-gB .stima-col{border:2.5px solid rgba(240,242,255,.86);background:rgba(6,7,18,.42);box-shadow:0 0 0 3px rgba(6,7,18,.5),inset 0 0 24px rgba(0,0,0,.6)}",   // (il bordo chiaro: la colonna si stacca sempre dal fondo, anche quando ha il suo stesso colore, come l'Italia blu sul blu)
      ".stima-gB .stima-colzona .stima-riempi{background:linear-gradient(0deg,var(--sf0) 0%,var(--sc) 52%,var(--sf2) 100%);box-shadow:0 0 30px var(--sg)}",
      ".stima-gB .stima-colzona .stima-riempi::after{opacity:.6}",
      ".stima-boa{position:absolute;left:50%;top:0;width:54px;height:54px;margin:-36px 0 0 -27px;object-fit:contain;z-index:2;font-size:44px;line-height:54px;text-align:center;animation:stimaBoa 2.6s ease-in-out infinite}",
      "@keyframes stimaBoa{0%,100%{transform:translateY(0) rotate(-9deg)}50%{transform:translateY(-4px) rotate(9deg)}}",
      ".stima-gA .stima-grande.disp{" + display + "}",
      ".stima-gB .stima-grande.disp{background:repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 1px,rgba(255,255,255,0) 1px 3px),linear-gradient(180deg,#07060f,#160c28);border:2px solid #c9962b;border-radius:10px;box-shadow:inset 0 0 16px rgba(0,0,0,.8),0 0 18px rgba(255,194,71,.25),0 4px 0 rgba(0,0,0,.45)}",
      ".stima-gA .stima-num,.stima-gB .stima-num{" + oro + "}.stima-gA .stima-num .c,.stima-gB .stima-num .c{color:#ff6d97;text-shadow:0 0 12px rgba(255,79,134,.7)}",
      ".stima-gB .stima-num{letter-spacing:.03em}.stima-gA .stima-unita,.stima-gB .stima-unita{color:#cdd1e6}",
      ".stima-gA .stima-fr,.stima-gB .stima-fr{border:0;background:linear-gradient(180deg,#2f3354,#1a1c33);box-shadow:" + rilievo + "}",
      ".stima-gA .stima-riga,.stima-gB .stima-riga{border:0;border-left:5px solid var(--sc,#e0225a);background:linear-gradient(90deg,var(--sa),rgba(43,46,76,0) 55%),linear-gradient(180deg,#2b2e4c,#1a1c33);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.22),0 4px 0 #0b0c1a,0 7px 12px rgba(0,0,0,.28)}",
      ".stima-gA .stima-riga.mia,.stima-gB .stima-riga.mia{box-shadow:0 0 0 2px rgba(255,109,151,.75),inset 0 1.5px 0 rgba(255,255,255,.22),0 4px 0 #0b0c1a}",
      ".stima-gA .stima-riga.scelta,.stima-gB .stima-riga.scelta,.stima-gA .stima-riga.vicina,.stima-gB .stima-riga.vicina{border-left-color:#ffc247;background:linear-gradient(180deg,#6e5414,#47340a);box-shadow:0 0 0 2px #ffc247,inset 0 1.5px 0 rgba(255,255,255,.3),0 4px 0 #241a03}",
      ".stima-gA .stima-riga.vinta,.stima-gB .stima-riga.vinta{border-left-color:#ffc247;background:linear-gradient(180deg,#8a6a12,#523c08);box-shadow:0 0 0 2.5px #ffc247,0 0 18px rgba(255,194,71,.45),inset 0 1.5px 0 rgba(255,255,255,.3),0 4px 0 #241a03}",
      ".stima-gA .stima-pill,.stima-gB .stima-pill{background:linear-gradient(180deg,#0b0620,#1a0f3c);border:1.5px solid rgba(255,194,71,.8);color:#ffc247;box-shadow:0 0 12px rgba(255,194,71,.35);text-shadow:0 0 8px rgba(255,190,60,.6)}",
      ".stima-gA .stima-esito,.stima-gB .stima-esito{background:linear-gradient(180deg,#2b2e4c,#1a1c33);border:1.5px solid var(--sb);border-radius:16px;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.2),0 5px 0 #0b0c1a}",
      ".stima-gA .stima-er.risp,.stima-gB .stima-er.risp{" + display + "}.stima-gA .stima-er.risp .tx,.stima-gB .stima-er.risp .tx{" + oro + "}",
      ".stima-gfinA .stima-ppg,.stima-gfinB .stima-ppg{background:linear-gradient(180deg,#2b2e4c,#1a1c33);border-top:5px solid #d98a4e;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.22)}",
      ".stima-gfinA .p2 .stima-ppg,.stima-gfinB .p2 .stima-ppg{border-top-color:#c9d1e6}.stima-gfinA .p1 .stima-ppg,.stima-gfinB .p1 .stima-ppg{border-top-color:#ffc247;box-shadow:0 0 24px rgba(255,194,71,.3),inset 0 1.5px 0 rgba(255,255,255,.22)}",
      ".stima-gfinA .p1 .stima-ppg b,.stima-gfinB .p1 .stima-ppg b{" + oro + "}",
      // — C: carta e colori (cartoncini crema, scritte scure, bordo scuro, ombre da gioco in scatola)
      ".stima-gC .stima-tit,.stima-gC .stima-attesa p,.stima-gC .stima-conto,.stima-gC .stima-stato{text-shadow:0 1px 2px rgba(0,0,0,.45)}",
      ".stima-gC .stima-esci{background:" + crema + ";color:" + cartone + ";border:2px solid " + cartone + ";box-shadow:0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-tempo{background:" + crema + ";color:" + cartone + ";border:2px solid " + cartone + "}.stima-gC .stima-tempo.poco{color:#c8174f}",
      ".stima-gC .stima-barrat{background:rgba(0,0,0,.22)}",
      ".stima-gC .stima-chip{background:" + crema + ";color:" + cartone + ";border:2px solid " + cartone + ";border-left:5px solid var(--c);box-shadow:0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-chip i{color:#5b4a2a}.stima-gC .stima-chip em{color:#0f8a50}.stima-gC .stima-chip.io{background:#ffe7a0;border-left-color:var(--c)}",
      ".stima-gC .stima-dom{position:relative;background:" + crema + ";color:" + cartone + ";border:3px solid " + cartone + ";border-radius:18px;box-shadow:0 5px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-dom small.stima-dcat{color:var(--ssc,#3a2a6a)}",
      ".stima-adesivo{float:right;position:relative;margin:-16px -15px 2px 8px;width:58px;height:58px;box-sizing:border-box;padding:6px;border-radius:50%;background:#fff;border:3px solid " + cartone + ";box-shadow:0 3px 0 rgba(0,0,0,.28);transform:rotate(10deg);object-fit:contain;font-size:36px;line-height:42px;text-align:center}",
      ".stima-gC .stima-dom.piccola .stima-adesivo{width:46px;height:46px;padding:5px;margin:-12px -12px 0 6px;font-size:28px;line-height:30px}",
      ".stima-gC .stima-col{background:rgba(255,255,255,.2);border:3px solid " + crema + ";box-shadow:inset 0 0 18px rgba(0,0,0,.25),0 5px 0 rgba(0,0,0,.25)}",
      ".stima-gC .stima-tk{background:rgba(255,255,255,.75)}.stima-gC .stima-tk.picc{background:rgba(255,255,255,.42)}.stima-gC .stima-et{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45)}",
      ".stima-gC .stima-aiuto,.stima-gC .stima-guida{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45)}",
      ".stima-gC .stima-grande.disp{background:linear-gradient(180deg,#ffe08a,#ffc247 55%,#f0a21c);border:3px solid " + cartone + ";box-shadow:0 5px 0 rgba(0,0,0,.3),inset 0 2px 0 rgba(255,255,255,.55)}",
      ".stima-gC .stima-num{color:#2a1600;text-shadow:0 1px 0 rgba(255,255,255,.45)}.stima-gC .stima-num .c{color:#c8174f;text-shadow:none}.stima-gC .stima-unita{color:#5a3a00}",
      ".stima-gC .stima-fr{background:" + crema + ";color:" + cartone + ";border:3px solid " + cartone + ";box-shadow:0 5px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-fatto{border:3px solid " + cartone + "!important;box-shadow:0 5px 0 rgba(0,0,0,.32)!important}",
      ".stima-gC .stima-riga{background:" + crema + ";color:" + cartone + ";border:2px solid " + cartone + ";box-shadow:0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-rv small{color:#5b5570}.stima-gC .stima-q{background:" + cartone + ";color:#ffd24a}",
      ".stima-gC .stima-riga.mia{border-color:#c8174f;box-shadow:0 0 0 2px #c8174f,0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-riga.scelta,.stima-gC .stima-riga.vicina{background:#ffe7a0;box-shadow:0 0 0 3px #ffc247,0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-riga.vinta{background:#ffd24a;border-color:" + cartone + ";box-shadow:0 0 0 3px #fff6c4,0 0 18px rgba(255,224,120,.6),0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-punto{box-shadow:0 0 0 3px " + cartone + "}.stima-gC .stima-punto.preso{box-shadow:0 0 0 3px " + cartone + ",0 0 12px 3px var(--c)}",
      ".stima-gC .stima-pill{background:" + crema + ";border:2px solid " + cartone + ";color:" + cartone + ";box-shadow:0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-esito{background:" + crema + ";color:" + cartone + ";border:3px solid " + cartone + ";border-radius:16px;box-shadow:0 5px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-er b{color:#0f8a50}.stima-gC .stima-sapevi{color:#4a4360}.stima-gC .stima-sapevi b{color:#a8640a}",
      ".stima-gC .stima-er.risp{background:linear-gradient(180deg,#ffe08a,#ffc247);border:2px solid " + cartone + ";box-shadow:0 3px 0 rgba(0,0,0,.25)}.stima-gC .stima-er.risp .tx{color:#2a1600}",
      ".stima-gfinC .stima-ppg{background:" + crema + ";color:" + cartone + ";border:3px solid " + cartone + ";border-bottom:0}.stima-gfinC .p1 .stima-ppg{background:#ffd24a}",
      ".stima-gfinC .stima-ppn{text-shadow:0 1px 2px rgba(0,0,0,.45)}.stima-gfinC .stima-pp.tu .stima-ppn{color:#ffe08a}",
      ".stima-gC .stima-dico{display:none}",
      ".stima-g .stima-punti.riga1 .stima-chip{grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:5px;padding:4px 7px}.stima-g .stima-punti.riga1 .stima-chip b{grid-column:1;grid-row:1}.stima-g .stima-punti.riga1 .stima-chip i{grid-column:2;grid-row:1}.stima-g .stima-punti.riga1 .stima-chip em{display:none}.stima-gC .stima-chip.fatto{background:#d3f4e2}",
      ".stima-g .stima-punti.molti{display:grid;grid-template-columns:repeat(var(--pc,3),minmax(0,1fr));overflow:visible;padding-bottom:3px}.stima-g .stima-punti.molti .stima-chip{max-width:none;min-width:0;padding:3px 4px 3px 5px}"   // (nella C c'è già il bollino grande)
    ].join("");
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
      // (5 dic 2026) la colonna che si riempie col dito
      ".stima-zona{position:relative;flex:1 1 auto;min-height:150px;overflow:hidden;touch-action:none;cursor:ns-resize}",
      ".stima-zona.spenta{opacity:.55;pointer-events:none}.stima-fr.spenta{display:none}",
      ".stima-tacche{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}",
      ".stima-tk{position:absolute;height:2px;margin-top:-1px;border-radius:1px;background:rgba(255,255,255,.3)}.stima-tk.picc{height:1.5px;margin-top:-.75px;background:rgba(255,255,255,.14)}",
      ".stima-et{position:absolute;transform:translateY(-50%);font-weight:800;color:#cfd3ea;white-space:nowrap;line-height:1;font-variant-numeric:tabular-nums}",
      ".stima-col{position:absolute;border-radius:30px;background:linear-gradient(90deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1.5px solid rgba(255,255,255,.16);overflow:hidden;box-shadow:inset 0 0 24px rgba(0,0,0,.6);transform:translateZ(0)}.stima-col.stretta{border-radius:16px}",
      ".stima-riempi{position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(0deg,#c8174f 0%,#e0225a 40%,#ff6a5a 80%,#ff9a4a 100%);box-shadow:0 0 30px rgba(255,79,134,.6);transform:translateY(110%);will-change:transform;transition:transform .09s ease-out}",
      ".stima-riempi::after{content:'';position:absolute;left:0;right:0;top:0;height:6px;background:#fff;opacity:.85;box-shadow:0 0 18px 6px rgba(255,180,150,.8)}",
      ".stima-riempi.blu{background:linear-gradient(0deg,#1b6fd8 0%,#2fa8ff 55%,#4fd8ff 100%);box-shadow:0 0 30px rgba(79,216,255,.55);transition:none}.stima-riempi.blu::after{height:4px;box-shadow:0 0 14px 5px rgba(120,230,255,.85)}",
      ".stima-bolle{position:absolute;left:0;right:0;top:0;height:calc(100% + 120px);background:radial-gradient(circle at 30% 80%,rgba(255,255,255,.2) 0 3px,transparent 4px),radial-gradient(circle at 70% 55%,rgba(255,255,255,.13) 0 2px,transparent 3px),radial-gradient(circle at 45% 25%,rgba(255,255,255,.15) 0 2.5px,transparent 3.5px);background-size:100% 120px;animation:stimaBolle 3.6s linear infinite;will-change:transform}",
      "@keyframes stimaBolle{from{transform:translateY(0)}to{transform:translateY(-120px)}}",
      ".stima-colzona.fine .stima-riempi::after{background:#dffaff;box-shadow:0 0 18px 7px rgba(79,216,255,.9)}",
      ".stima-filo{position:absolute;top:0;height:2px;margin-top:-1px;background:linear-gradient(90deg,#fff,rgba(255,79,134,0));opacity:0;transition:transform .09s ease-out,opacity .2s;will-change:transform;pointer-events:none}",
      ".stima-grande{position:absolute;top:0;opacity:0;transition:transform .09s ease-out,opacity .2s;will-change:transform;pointer-events:none}",
      ".stima-colzona.tocca .stima-filo,.stima-colzona.tocca .stima-grande{opacity:1}",
      ".stima-num{display:block;font-weight:800;line-height:1.1;letter-spacing:-.02em;white-space:nowrap;font-variant-numeric:tabular-nums;text-shadow:0 4px 24px rgba(224,34,90,.45)}.stima-num .c{color:#ff4f86;text-shadow:0 0 14px rgba(255,79,134,.6)}",
      ".stima-unita{display:block;margin-top:5px;color:#a6acc8;font-weight:700;font-size:.92rem;line-height:1.15}",
      ".stima-lente{position:absolute;right:4px;top:2px;font-size:.74rem;font-weight:800;color:#4fd8ff;background:rgba(79,216,255,.12);border:1px solid rgba(79,216,255,.45);border-radius:999px;padding:2px 9px;opacity:0;transition:opacity .2s;pointer-events:none}.stima-lente.su{opacity:1}",
      ".stima-aiuto{position:absolute;right:4px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:5px;color:#a6acc8;font-weight:700;font-size:.82rem;line-height:1.3;transition:opacity .3s;pointer-events:none}.stima-aiuto b{color:#f4f5fb;font-size:1.02rem;font-weight:800}",
      ".stima-fr{width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:rgba(48,56,92,.62);color:#f4f5fb;font:800 1.9rem 'SG Testo',system-ui;display:flex;align-items:center;justify-content:center;flex:none;touch-action:manipulation;transition:transform .08s,background .08s}",
      ".stima-fr.giu{background:rgba(224,34,90,.45);transform:scale(.94)}",
      ".stima-piede{flex:none;min-height:50px;display:flex;align-items:center;justify-content:center;gap:10px}",
      ".stima-fatto{width:auto;min-width:58%;margin:0}.stima-conto{margin:0;font-weight:800;opacity:.85}.stima-piede.con-frecce .stima-fatto{flex:1 1 auto;min-width:0}",
      ".stima-stato{margin:0;font-weight:800;color:#bff5d6;text-align:center}.stima-stato:empty{display:none}",
      ".stima-attesa{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;font-weight:800}",
      ".stima-big{font-size:3.4rem;line-height:1}.stima-sotto{color:#a6acc8;margin:0}",
      ".stima-guida{margin:0;text-align:center;font-size:.8rem;font-weight:700;color:#a6acc8;flex:none}",
      // le stime in fila
      ".stima-linea{position:relative;flex:1 1 auto;min-height:0}",
      ".stima-colstime .stima-riga{position:absolute;right:0;box-sizing:border-box;margin:0;gap:7px;padding:0 8px;min-height:0;max-height:none}",
      ".stima-fili{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}.stima-fili line{stroke-width:1.5;stroke-opacity:.55}",
      ".stima-punto{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:2px solid #fff;background:var(--c);box-shadow:0 0 0 3px #0d1020;z-index:2;transition:box-shadow .2s,transform .2s}",
      ".stima-punto.preso{transform:scale(1.25);box-shadow:0 0 0 3px #0d1020,0 0 12px 3px var(--c)}",
      ".stima-colstime .stima-rv{flex-direction:column;align-items:flex-start;justify-content:center;gap:1px}.stima-colstime .stima-rv b{font-size:1.02rem;line-height:1.05}.stima-colstime .stima-rv small{display:block;white-space:nowrap;font-size:.78rem;line-height:1.12;max-width:100%}",
      ".stima-colstime .stima-rv small.due{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.stima-linea.tante.stima-colstime .stima-rv b{font-size:.9rem}.stima-linea.tante.stima-colstime .stima-rv small{font-size:.68rem}",
      ".stima-linea.stima-colstime.fitta .stima-riga{gap:5px;padding:0 6px;border-radius:7px}.stima-linea.stima-colstime.fitta .stima-rv{flex-direction:row;align-items:baseline;gap:6px}",
      ".stima-linea.stima-colstime.fitta .stima-rv b{flex:none;font-size:.84rem;line-height:1}.stima-linea.stima-colstime.fitta .stima-rv small{flex:1 1 auto;min-width:0;font-size:.68rem;line-height:1.1}",
      ".stima-linea.stima-colstime.fitta .stima-q{font-size:.66rem;padding:1px 4px;min-width:24px;border-radius:6px}.stima-linea.stima-colstime.fitta .stima-fiche{width:11px;height:11px;border-width:1.5px}",
      ".stima-fi.fitte .stima-fiche+.stima-fiche{margin-left:-9px}.stima-colstime .stima-et{transition:opacity .15s}.stima-colstime .stima-et.via{opacity:0;transition:none}",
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
      ".stima-segno{position:absolute;left:0;top:0;height:0;pointer-events:none;will-change:transform;z-index:4}",
      ".stima-pill{position:absolute;right:0;top:0;transform:translateY(-50%);white-space:nowrap;background:#0b2a3a;border:1.5px solid #4fd8ff;color:#dff7ff;font-weight:900;font-size:.8rem;line-height:1.25;border-radius:9px;padding:2px 5px;font-variant-numeric:tabular-nums;box-shadow:0 0 14px rgba(79,216,255,.45)}",
      ".stima-segno.fermo .stima-pill{background:#4fd8ff;color:#06202c}",
      ".stima-sotto-riv{flex:none}",
      ".stima-esito{display:flex;flex-direction:column;gap:3px;background:rgba(21,26,46,.92);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:7px 10px}.stima-esito.velato{visibility:hidden}.stima-esito.su{animation:stimaSu .35s ease}",
      ".stima-er .stima-fiche{width:14px;height:14px;margin:0 3px}",
      ".stima-er{display:flex;align-items:center;gap:7px;font-weight:700;font-size:.86rem}.stima-er .tx{flex:1;min-width:0}.stima-er b{color:#34d17a;font-weight:900}",
      ".stima-sapevi{margin:3px 0 0;font-size:.78rem;line-height:1.3;color:#c9cde4}.stima-sapevi b{color:#ffc247}",
      "@keyframes stimaSu{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
      ".stima-avviso{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);text-align:center;font-weight:900;color:#ffd9a8;background:rgba(21,26,46,.96);border:1px solid rgba(255,154,74,.6);border-radius:14px;padding:8px 14px;opacity:0;pointer-events:none;z-index:5;max-width:86%}",
      ".stima-avviso.su{animation:stimaAvviso 1.8s ease}",
      "@keyframes stimaAvviso{0%{opacity:0;transform:translate(-50%,-50%) scale(.85)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.03)}80%{opacity:1}100%{opacity:0}}",
      ".stima-scena>.sl-faccine{align-self:center;flex:none}",
      ".stima-scena.stima-con-targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.stima-fine>.contenuto{padding-bottom:6px}",   // (il cerchietto delle faccine sporgeva di 3 px e la classifica scorreva)
      ".schermata.stima-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
      "@media (max-height:700px){.stima-dom p{font-size:1rem}.stima-fr{width:50px;height:50px}.stima-scena{gap:5px}}"
    ].join("") + cssProposte();   // (le proposte A/B/C: valgono solo dentro .stima-g, quindi spente non cambiano niente)
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "Indovina il Numero", icona: "🎯", tema: "oro",
    descrizione: "Quante volte al minuto batte il cuore di un colibrì? Tutti danno un numero in segreto, poi il numero vero sale: vince chi ci va più vicino.",
    giocatoriMin: MIN, giocatoriMax: MAX, difficolta: 1,
    provaDaSolo: true,   // il proprietario (IL PAPPONE) la prova anche da solo: sullo stesso telefono (minDi del core) e online (MINIMO)
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Vi passate il telefono: ognuno dà il suo numero di nascosto", amici: true, min: 2 }],
    postiOnline: 10,
    ritardatari: RITARDATARI,
    riprende: true,
    riserva: true,
    _scala: scalaDi,   // (solo le prove: la scala di una domanda, stima-b6)
    riassunto: function (imp) { return (+imp.domande || 7) + " domande" + (imp.gruppo === false ? "" : " · anche su di noi"); },
    regole: [
      "A ogni domanda c'è un <b>numero</b> da indovinare. Ognuno dà il suo <b>in segreto</b>: <b>riempi la colonna</b> col dito (va da 1 a un numero assurdo per quella domanda, o da 0 a 100 nelle percentuali); sui numeri grandi fermati un attimo per la <b>precisione</b>, e con ‹ › sistemi l'ultima cifra.",
            "Il numero vero <b>sale</b> tra le stime: la più vicina prende <b>+300</b>, e chi ci va entro l'1% fa <b>🎯 Centro! +200</b> (nelle domande «su 100» basta sbagliare di 1).",
      "<b>Da 4 giocatori in su</b> ci sono anche le <b>fiche</b>: prima del numero vero ognuno ne punta <b>2</b> sulla stima che secondo lui va più vicino (anche la sua). Ogni fiche giusta vale <b>100 × la quota</b>: <b>×2</b> in mezzo, <b>×3</b> e <b>×4</b> verso i lati.",
      "<b>Domande su di noi</b>: «Che percentuale di noi…?». Vince chi va più vicino alla <b>media</b> di tutti: +300, +150, +50. In due non ci sono: sareste sempre pari.",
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
      box.appendChild(el("div", { class: "etichetta", text: "Domande su di noi (da 3 giocatori)" }));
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
