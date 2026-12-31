/* =========================================================
   🎲 Il Tabellone (id «tabellone») — 🧰 creato il 13 dic 2026 con .agents/skills/nuovo-gioco/crea-gioco.js
   Il percorso a 69 caselle del proprietario e dei suoi amici (dado, pedine, una sfida per casella, shottini), su UN computer
   attaccato alla TV (passo 1). Decisioni: docs/giochi/tabellone.md. I testi: data/tabellone-amici.js (il «mazzo»).
   COME È FATTO (pensato per il passo 2, i telefoni come telecomandi):
   - lo STATO (S) è tutto qui sul computer ed è un oggetto semplice (si salva a ogni mossa: la partita non si perde);
   - ogni mossa è un'AZIONE separata, fai({ t: "…" }), anche quelle a caso (dado, ruote, domande): nel passo 2 i telefoni
     manderanno solo le azioni e il computer resterà quello che decide;
   - il DISEGNO legge lo stato e cambia solo i pezzi che cambiano (niente lampeggio).
   ========================================================= */
(function () {
  "use strict";

  var ID = "tabellone";
  var MIN = 2, MAX = 12;
  // 🗺️ LA MAPPA (28 dic 2026, per Capodanno): l'anello del mazzo («mappa»), oppure il vecchio disegno «drago» (71 caselle).
  // 🐙 il polpo: p.via = il suo tentacolo (0-3), p.pos = quanti passi ha fatto sulla SUA strada. Le caselle vere hanno un numero solo:
  // 1-32 i tentacoli, 101-120 il corpo, 121-128 attorno al centro, 129 il centro; 201-204 le partenze
  // 🐍 LA STRADA UNICA (31 dic 2026, il proprietario: «facciamo solo delle pedine che partono da sopra e delle pedine che partono da sotto. Quelli
  // di sopra devono raggiungere il sotto e quelli di sotto devono raggiungere il sopra»): S.mappa "strada", caselle 1-60 da sopra a sotto (le
  // sfide in fila: mazzo().strada), p.via 0 = parte da sopra, 1 = da sotto; 201 il capo di sopra, 202 quello di sotto (partenza per gli uni, arrivo
  // per gli altri). MAPPA = "polpo" rimette il polpo; una partita salvata resta sulla sua mappa
  var MAPPA = "strada", BRACCI = 4, LB = 8, LC = 20, LD = 8;
  function strada() { return !!S && S.mappa === "strada"; }
  function capi() { return strada() ? 2 : BRACCI; }   // da quanti punti si parte
  function capo(b) { return (mazzo().capi || [])[b ? 1 : 0] || { nome: b ? "SOTTO" : "SOPRA", uno: "", arrivo: "Arrivo!", dove: "dall'altra parte" }; }   // (i nomi dei due capi: nel mazzo, «capi»)
  function arrivo(b) { return strada() ? (b ? 201 : 202) : 129; }
  function polpo() { return !S || S.mappa !== "drago"; }
  function giri() { return (S && S.giri) || mazzo().mappa.giri || 1; }   // (scritto nella partita: una partita salvata resta com'è cominciata)
  // ➕ «in più»: pezzi da 5 caselle del corpo rifatti dopo il giro (31 dic 2026: «37 caselle sono un po' poche»). 0 = 37 caselle, 1 = 42, 2 = 47, 3 = 52,
  // 4 = 57. A pezzi da 5 perché ogni 5 caselle c'è una delle quattro porte per il centro: il disegno resta quello
  function inPiu() { return S ? S.piu || 0 : mazzo().mappa.piu || 0; }   // (anche questo scritto nella partita)
  function corpoL() { return LC * giri() + 5 * inPiu(); }
  function passi() { return strada() ? mazzo().strada.length + 1 : polpo() ? LB + corpoL() + LD + 1 : 71; }   // quante caselle fa ognuno: basta arrivarci o superarla
  function cellaA(via, pos) {
    if (!polpo()) return pos;
    if (strada()) { via = via ? 1 : 0; return pos <= 0 ? 201 + via : pos >= passi() ? arrivo(via) : via ? passi() - pos : pos; }
    via = (via || 0) % BRACCI; if (pos <= 0) return 201 + via; if (pos <= LB) return via * LB + pos;
    pos -= LB; if (pos <= corpoL()) return 101 + (5 * via + pos - 1) % LC;
    pos -= corpoL(); return pos <= LD ? 121 + (2 * (via + inPiu()) + pos - 1) % LD : 129;   // (si entra dalla porta dove si è finito)
  }
  function cella(p, pos) { return cellaA(p.via, pos == null ? p.pos : pos); }
  var K_SALVA = "sg-tabellone-partita";   // la partita in corso, su questo computer
  // 🔀 gli interruttori delle regole decise col proprietario (13 dic 2026)
  var BRINDISI = true;            // chi arriva su una casella già occupata: 1 shottino lui e 1 ognuno di quelli che ci sono (non alla partenza)
  var ZOLLA_ESCE_SOLTANTO = false; // zolla: col 5 o 6 si avanza di quel numero (false) oppure si esce soltanto e si tira al turno dopo (true)
  var RUOTA_SHOT = [2, 3, 4];     // la ruota degli shottini (31 dic 2026, il proprietario: «l'1 rimuovilo […] mettiamo solamente 2, 3 e 4»)
  var SFIDA_DOPO_SPOSTAMENTI = true; // (13 dic 2026, giro 3) dopo Somma, Sottrazione, lo scambio e la 68/70 si fa la sfida della casella dove si arriva
  var CATENA_MAX = 6;             // ...ma al massimo 6 spostamenti di fila nello stesso turno, poi ci si ferma lì

  // ---- 🗺️ IL TABELLONE: l'immagine e le posizioni delle caselle ----
  // L'immagine del proprietario (Affinity, «drago.png» 4.976x3.968, ridotta a webp 2.000 px). Se cambia, si cambiano SOLO queste tre righe:
  // IMMAGINE (il file), RAPPORTO (larghezza / altezza dell'immagine) e POSIZIONI (il centro di ogni casella, in % dell'immagine:
  // [x, y], la prima è la partenza in basso a sinistra, poi la 1, la 2… fino alla 71, a spirale). Con IMMAGINE = null il percorso provvisorio.
  var IMMAGINE = "carte/tabellone/drago.webp";
  var RAPPORTO = 4976 / 3968;
  var POSIZIONI = [
    [5.2, 94.1], [16.6, 94.1], [27.9, 94.1], [39.0, 94.1], [50.1, 94.1], [61.1, 94.1], [72.1, 94.1], [83.1, 94.1], [94.7, 94.1], [94.7, 81.0], [94.7, 68.6], [94.7, 56.1],
    [94.7, 43.6], [94.7, 31.1], [94.7, 18.8], [94.7, 5.9], [83.1, 5.9], [72.1, 5.9], [61.1, 5.9], [50.1, 5.9], [39.0, 5.9], [27.9, 5.9], [16.6, 5.9], [5.2, 5.9],
    [5.2, 18.8], [5.2, 31.1], [5.2, 43.6], [5.2, 56.1], [5.2, 68.6], [5.2, 81.0], [16.6, 81.0], [27.9, 81.0], [39.0, 81.0], [50.1, 81.0], [61.1, 81.0], [72.1, 81.0],
    [83.1, 81.0], [83.1, 68.6], [83.1, 56.1], [83.1, 43.6], [83.1, 31.1], [83.1, 18.8], [72.1, 18.8], [61.1, 18.8], [50.1, 18.8], [39.0, 18.8], [27.9, 18.8], [16.6, 18.8],
    [16.6, 31.1], [16.6, 43.6], [16.6, 56.1], [16.6, 68.6], [27.9, 68.6], [39.0, 68.6], [50.1, 68.6], [61.1, 68.6], [72.1, 68.6], [72.1, 56.1], [72.1, 43.6], [72.1, 31.1],
    [61.1, 31.1], [50.1, 31.1], [39.0, 31.1], [27.9, 31.1], [27.9, 43.6], [27.9, 56.1], [39.0, 56.1], [50.1, 56.1], [61.1, 56.1], [61.1, 43.6], [50.1, 43.6], [39.0, 43.6]
  ];

  // ---- le penitenze che durano (il segno accanto al nome) ----
  var PEN = {
    compagno: { icona: "🍻", nome: "Compagno di bevute" },
    trex: { icona: "🦖", nome: "T-Rex: gomiti attaccati" },
    terza: { icona: "🙋", nome: "Parla in terza persona" },
    lingua: { icona: "🌍", nome: "Parla un'altra lingua" },
    fantasma: { icona: "👻", nome: "Fantasma: nessuno gli parla" },
    mano: { icona: "✋🏼", nome: "La Mano de Dios" },
    nomignolo: { icona: "🏷️", nome: "Nomignolo" },
    tentacolo: { icona: "🐙", nome: "Tentacolo: a braccetto" },
    baka: { icona: "🗯️", nome: "Deve dire «baka» a ogni frase" },
    rima: { icona: "🎤", nome: "Parla in rima" },
    zolla: { icona: "🕳️", nome: "Nella zolla: serve 5 o 6" }
  };
  var FACCINE_SALA = ["😀","😎","🤠","🥳","🤩","😈"];   // (le faccine gialle della vecchia «La sala» non hanno il gettone grande: al loro posto l'animaletto)
  var EMO = ["🦊", "🐯", "🦄", "🐼", "🐸", "🦁", "🐙", "🐧", "🦉", "🐢", "🐬", "🐻"];
  var COL = ["lampone", "ciano", "oro", "verde", "viola", "arancio", "acqua", "magenta", "lime", "blu", "rosso", "lampone"];
  var DALTONY = [["ROSSO", "#ff2b2b"], ["GIALLO", "#ffe100"], ["VERDE", "#12c944"], ["BLU", "#2f7bff"], ["BIANCO", "#ffffff"]];   // (cinque colori che sulla TV non si confondono)
  var PAIANTY_RISERVA = ["gatto", "cane", "pizza", "sole", "casa", "albero", "barca", "chitarra", "pallone", "gelato", "fiore", "luna"];

  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }
  function caso(n) { return Math.floor(Math.random() * n); }
  function mescola(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = caso(i + 1), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function leggiL(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function scriviL(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  // =========================================================
  //  LO STATO E LE AZIONI (tutto sul computer)
  // =========================================================
  var S = null;   // lo stato della partita
  var TV = null;  // il tavolo del core (t)

  function mazzo() { var M = window.SG_TABELLONE_MAZZI || {}; return M[(S && S.mazzo) || "amici"] || M.amici; }
  function sfidaK(k) { var M = mazzo(); if (!polpo() && (M.tolte || {})[k]) return M.tolte[k]; return M.sfide[k] || (M.tolte || {})[k]; }   // (tolte: le leggono solo le caselle del tabellone vecchio)
  function sfidaDi(n) { var M = mazzo(), m = M.mappa, k = (strada() ? n > 200 ? null : mazzo().strada[n - 1] : polpo() ? n <= 0 || n > 128 ? null : n <= 100 ? (m.sue[giri()] || m.sue[1])[Math.floor((n - 1) / LB)].concat(m.comuni[Math.floor((n - 1) / LB)])[(n - 1) % LB] : n <= 120 ? m.corpo[n - 101] : m.dentro[n - 121] : (M.caselle || {})[n]) || "vuota"; return { k: k, s: sfidaK(k) || M.sfide.vuota }; }
  function sfidaCas(c) { if (c && c.forza) { return { k: c.forza, s: sfidaK(c.forza) || mazzo().sfide.vuota }; } return { k: c.k, s: sfidaK(c.k) || mazzo().sfide.vuota }; }
  function sfidaPos(p) { return S.provaK ? { k: S.provaK, s: sfidaK(S.provaK) } : p.pos <= 0 ? sfidaDi(-1) : p.pos >= passi() ? { k: "bollito", s: sfidaK("bollito") } : sfidaDi(cella(p)); }   // (la casella dove sta: VIA = niente, in fondo = l'arrivo)
  function lista(nome) { var L = (mazzo() || {}).liste || {}; return (L[nome] || []).concat(L[nome + "Aggiunte"] || []); }   // (le voci del proprietario, poi le nostre)
  function pById(id) { for (var i = 0; i < S.players.length; i++) if (S.players[i].id === id) return S.players[i]; return null; }
  function cur() { return S.players[S.turno] || S.players[0]; }
  function penDi(p, k) { for (var i = 0; i < p.pen.length; i++) if (p.pen[i].k === k) return p.pen[i]; return null; }
  // 🍻 i compagni di bevuta (14 dic 2026, il proprietario: «l'emoticon mettila ad entrambi i compagni e dello stesso colore nei contorni»):
  // ogni coppia ha un colore suo (scelto quando nasce e salvato nella penitenza, così resta uguale per tutta la durata e dopo una ripresa);
  // il 🍻 e il contorno a TUTTI E DUE, e chi è in due coppie ha due 🍻 e due anelli (uno per colore). Il lampone resta per chi è di turno.
  var COPPIE_COL = ["--n-sfida", "--n-carte", "--n-mini", "--n-parole", "--n-festa"];
  function coppie() {
    var out = [], usati = {};
    S.players.forEach(function (p) { var x = penDi(p, "compagno"); if (x && x.con !== p.id && pById(x.con)) out.push({ a: p.id, b: x.con, col: x.col }); });
    out.forEach(function (c) { if (c.col != null) usati[c.col] = 1; });
    out.forEach(function (c) { if (c.col == null) { var k = 0; while (usati[k] && k < COPPIE_COL.length) k++; c.col = k % COPPIE_COL.length; usati[c.col] = 1; } });   // (partite salvate prima)
    return out;
  }
  function colCoppia(i) { return "var(" + COPPIE_COL[i % COPPIE_COL.length] + ")"; }
  function coppieDi(id) { return coppie().filter(function (c) { return c.a === id || c.b === id; }); }
  function colLibero(senza) { var u = {}; coppie().forEach(function (c) { if (c.a !== senza) u[c.col] = 1; }); for (var k = 0; k < COPPIE_COL.length; k++) if (!u[k]) return k; return (coppie().length) % COPPIE_COL.length; }

  function gettoneDi(nome, i) {
    var cuore = window.SGCuore, io = cuore && cuore.profiloAttivo && cuore.profiloAttivo();
    if (io && nome === io.nome && cuore.mioGettone) { var m = cuore.mioGettone(); if (m) return m; }
    // la faccina scelta nella schermata dei nomi (la stessa pedina), se no un animaletto sempre uguale per quel posto
    // (come «Prepariamo la partita»: la faccina scelta nell'elenco, il colore del posto)
    var gr = (cuore && cuore.gruppo) || [], f = gr[i] && gr[i].nome && gr[i].nome.trim() === nome ? gr[i].emoji : null;
    var E = (cuore && cuore.prepara && cuore.prepara.EMO) || EMO;
    var ok = f && (E.indexOf(f) >= 0 || (window.SGGettone && SGGettone.emojiOk && SGGettone.emojiOk(f) && FACCINE_SALA.indexOf(f) < 0));
    return { g: 1, e: ok ? f : E[i % E.length], c: [COL[i % COL.length]] };
  }
  function nuovoStato(nomi) {
    var pv = window.__tabProva || {}, qm = pv.mappa || MAPPA, nuova = qm !== "drago", capo = qm === "strada" ? [0, 1] : [0, 1, 2, 3];
    var via = mescola(capo); via = mescola(nomi.map(function (n, i) { return via[i % capo.length]; }));   // (a sorte, il più pari possibile: in 10 fanno 3, 3, 2 e 2)
    return { v: 1, mazzo: "amici", k: 0, mappa: qm, giri: window.SG_TABELLONE_MAZZI.amici.mappa.giri || 1, piu: window.SG_TABELLONE_MAZZI.amici.mappa.piu || 0,
      pid: Math.random().toString(36).slice(2, 8), tel: {}, tvCodice: null,   // (pid: questa partita, per i telefoni; tel: chi gioca → il suo telefono)
      players: nomi.map(function (n, i) { return { id: "g" + i, nome: n, gt: gettoneDi(n, i), via: nuova ? via[i] : 0, pos: 0, shot: 0, nt: 0, pen: [], jolly: 0 }; }),
      turno: 0, fase: "tira", dado: null, cam: null, cas: null, log: [], ruota: null, zollaTiri: 0, arrivato: null };
  }

  // shottini: ogni cambio è una riga del registro (così «annulla l'ultimo» lo toglie, compagno di bevute compreso)
  var ANTI = null;  // 💥 Anti-Totynema: chi beve doppio nella sfida aperta { id: chi l'ha usata } (lo accende fai)
  var TAG = null;   // la penitenza di cui si sta segnando una dimenticanza («baka»…; con * il raddoppio)
  var X2 = false;   // ⏱️ Zona Cesarini: mentre si segna una sfida che vale doppio (lo accende fai)
  function beviRiga(righe) {
    var fatte = [];
    if (X2) righe = righe.map(function (r) { return [r[0], r[1] * 2, r[2]]; });
    function volte(id) { return ANTI && ANTI[id] ? 2 : 1; }   // 💥 (solo chi è stato scelto, non il suo compagno di bevute)
    righe.forEach(function (r) {
      var p = pById(r[0]); if (!p) return;
      var n = r[1] * volte(p.id); if (p.shot + n < 0) n = -p.shot; if (!n) return;
      p.shot += n; fatte.push(TAG ? [p.id, n, 0, TAG] : [p.id, n]);
      if (n > 0 && !r[2]) {   // 🍻 il compagno di bevute beve insieme
        var c = penDi(p, "compagno"), q = c && pById(c.con);
        if (q && !righe.some(function (x) { return x[0] === q.id; })) { var nq = r[1] * volte(q.id); q.shot += nq; fatte.push(TAG ? [q.id, nq, 1, TAG] : [q.id, nq, 1]); }
      }
    });
    if (fatte.length) { S.log.push(fatte); if (S.log.length > 4000) { S.log.shift(); if (S.cas && S.cas.log0) S.cas.log0--; } S.ultimo = { k: ++S.k, r: fatte }; }
  }
  function beve(id, n) { beviRiga([[id, n]]); }
  // 💥 una dimenticanza appena segnata (vale finché non si segna altro): ci si può usare l'Anti-Totynema
  function dimentica(id, n, tag) { TAG = tag; beve(id, n); TAG = null; S.dim = S.ultimo ? { k: S.ultimo.k, id: id, n: n, tag: tag } : null; }

  // ✅ GIÀ SEGNATI o ✋ DA SEGNARE A MANO (31 dic 2026, il proprietario: «fammelo scrivere da qualche parte "già segnati", capito? Così io so se il
  // gioco già li ha segnati o no»). Si legge sempre dal registro vero degli shottini: così la scritta non può sbagliare, nemmeno dopo «Annulla»
  function segnatiDa(da) { var o = {}; S.log.slice(da == null ? S.log.length : da).forEach(function (r) { r.forEach(function (x) { if (!x[3]) o[x[0]] = (o[x[0]] || 0) + x[1]; }); }); return o; }
  function elencoSegnati(o, x2) {
    var P = S.players.filter(function (p) { return o[p.id] > 0; }), nota2 = function (p) { return x2 && x2[p.id] ? " (doppio)" : ""; };
    if (!P.length) return "";
    if (P.length > 2 && P.length === S.players.length && P.every(function (p) { return o[p.id] === o[P[0].id] && !nota2(p); })) return "tutti +" + o[P[0].id];
    if (P.length < 5) return P.map(function (p) { return p.nome + " +" + o[p.id] + nota2(p); }).join(", ");
    var g = {}; P.forEach(function (p) { var k = "+" + o[p.id] + nota2(p); (g[k] || (g[k] = [])).push(p.nome); });
    return Object.keys(g).map(function (k) { return g[k].join(", ") + " " + k; }).join(" · ");
  }
  var NIENTE_QUI = ["vuota", "arrivo", "muovi", "compagno", "nomignolo", "tentacolo", "tieni", "titolare", "zolla"], LI_FA_IL_GIOCO = ["ruota", "leftright", "voto", "democrazia", "roulette", "toty", "antitoty", "casa", "retegui", "cartabassa"], COM_ANDATA = ["quiz", "serenata", "daltony", "tell", "paianty", "contrario", "memery", "goat", "flessioni", "beerbong"];
  function statoConto(c, chiusa) {   // [tipo, scritta]: "si" = segnati, "mano" = da segnare a mano, "poi" = li segnerà il gioco
    var s = sfidaCas(c).s, d = c.d, T = s.tipo, L = elencoSegnati(segnatiDa(c.log0), c.x2); if (d.ritiro) return null;
    if (L) return ["si", "✅ Già segnati: " + L];
    if (NIENTE_QUI.indexOf(T) >= 0) return ["si", "✅ Niente da segnare qui"];
    if (T === "penitenza") return ["si", "✅ Niente da segnare adesso: " + (SBAGLIA[s.pen] ? "se sbaglia" : "quando succede") + " toccate il segno " + PEN[s.pen].icona];
    var mano = chiusa ? "✋ Niente segnato: se qualcuno ha bevuto, segnatelo a mano in «Shottini»" : null;
    if (LI_FA_IL_GIOCO.indexOf(T) >= 0 && !d.mz) {
      var fatto = T === "voto" || T === "democrazia" ? d.svf : T === "roulette" ? (d.r6 && d.r6.fine) || (d.rr && !d.rr.attesa && d.rr.dati && d.rr.dati.length) : T === "cartabassa" ? d.cb && d.cb.fine : T === "ruota" || T === "leftright" ? d.esito : T === "casa" || T === "retegui" ? d.pre : d.preso;
      if (!fatto) return ["poi", mano || "⏳ Non ancora segnati: li segna il gioco"];
      if (((T === "voto" || T === "democrazia") && !noto(c, s)) || d.esito === "ok") return ["si", "✅ Già segnati: non beve nessuno"];
      return ["mano", mano || "✋ Annullati: ora sono da segnare a mano in «Shottini»"];
    }
    if ((d.esito && !/^🍻|^🙅/.test(d.esito)) || (T === "daltony" && d.dal && d.i >= d.dal.length)) return ["si", "✅ Già segnati: non beve nessuno"];
    return ["mano", mano || "✋ Da segnare a mano: toccate " + (COM_ANDATA.indexOf(T) >= 0 || s.preset ? "com'è andata" : "chi beve")];
  }
  function nomePen(k) { var M = mazzo().sfide, q = Object.keys(M).filter(function (x) { return M[x].pen === k; })[0]; return q ? CORTI[q] || M[q].titolo : PEN[k] ? PEN[k].nome : k; }
  function statiConto() {   // le righe da mostrare adesso: la casella (aperta, o quella appena chiusa) e le dimenticanze di questo turno
    var R = [], c = S.cas, z = S.segn;
    if (S.fase === "casella" && c) { var a = statoConto(c); if (a) R.push(a); }
    else if (S.fase === "tira" && z) { var L = elencoSegnati(segnatiDa(z.da), z.x2); R.push(L ? ["si", "✅ Già segnati: " + L] : z.v); }
    if (S.fase !== "tira" && S.fase !== "casella") return R;
    var o = {}; S.log.slice(S.logT == null ? S.log.length : S.logT).forEach(function (r) { r.forEach(function (x) { if (!x[3]) return; var k = x[3].replace("*", ""), q = o[x[0] + k] || (o[x[0] + k] = { id: x[0], k: k, n: 0 }); q.n += x[1]; if (/\*/.test(x[3])) q.x2 = 1; }); });
    var D = Object.keys(o).map(function (k) { return o[k]; }).filter(function (q) { return q.n > 0 && pById(q.id); }).slice(-3);
    if (D.length) R.push(["si", "✅ Già segnati: " + D.map(function (q) { return nome(q.id) + " +" + q.n + " per " + nomePen(q.k) + (q.x2 ? " (doppio)" : ""); }).join(", ")]);
    return R;
  }
  function righeStato(R, cls) { return el("div", { class: cls }, R.map(function (x) { return el("div", { class: "tabellone-stato " + x[0], text: x[1] }); })); }
  function aggiornaStato() {   // (si ridisegna solo se la scritta cambia)
    var R = statiConto(), k = JSON.stringify(R), dove = S.fase === "casella" ? UI.stato : UI.segn;
    if (S.fase === "casella" && UI.segn) { UI.segn.textContent = ""; UI.segn._k = ""; }
    if (!dove || dove._k === k) return; dove._k = k; svuota(dove); R.forEach(function (x) { dove.appendChild(el("div", { class: "tabellone-stato " + x[0], text: x[1] })); });
  }
  function dimVale() { return S.dim && S.ultimo && S.dim.k === S.ultimo.k && pById(S.dim.id) ? S.dim : null; }
  function antiSi(c) { return !!(c && S.fase === "casella" && !c.d.ritiro && ["vuota", "arrivo", "antitoty", "muovi", "penitenza", "compagno", "nomignolo", "tieni"].indexOf(sfidaCas(c).s.tipo) < 0); }
  function antiSu(c, id) { return S.players.filter(function (q) { return q.id !== id && !(c.x2 || {})[q.id]; }); }   // (non su se stessi; sullo stesso giocatore una per sfida)
  function giriPen(p, x) {   // quanti turni manca una penitenza (0 = tutta la partita)
    if (x.fino == null) return 0; var suo = S.fase !== "fine" && cur() === p;
    return Math.max(1, x.inizio ? x.fino - p.nt + (suo ? 0 : 1) : x.fino - p.nt - (suo ? 1 : 0));
  }
  function chiDi(chi) {   // "io" = chi fa la sfida, "tutti", "altri"
    var io = S.cas ? S.cas.chi : cur().id;
    if (chi === "io") return [io];
    if (chi === "tutti") return S.players.map(function (p) { return p.id; });
    if (chi === "altri") return S.players.filter(function (p) { return p.id !== io; }).map(function (p) { return p.id; });
    return [].concat(chi);
  }

  function mettiPen(id, k, turni, extra) {
    var p = pById(id); if (!p) return;
    p.pen = p.pen.filter(function (x) { return x.k !== k; });
    // fino = il conto dei turni fatti da chi la porta: «inizio» = sparisce quando tocca di nuovo a lui, se no alla fine del suo turno
    var inizio = extra && extra.inizio, x = { k: k, fino: turni ? p.nt + (inizio ? 0 : 1) + turni : null };
    if (extra) Object.keys(extra).forEach(function (q) { x[q] = extra[q]; });
    p.pen.push(x);
  }
  function togliPen(id, k) { var p = pById(id); if (p) p.pen = p.pen.filter(function (x) { return x.k !== k; }); }
  // le sfide che lasciano un segno (si spostano se la sfida passa a un altro col toty-jolly)
  function segno(sf, id, togli) {
    var s = sf.s;
    if (s.tipo === "penitenza") { if (togli) togliPen(id, s.pen); else { var ex = s.inizio ? { inizio: true } : {}; if (s.usi) ex.usi = s.usi; { var gia = (s.pen === "baka" || s.pen === "rima") && penDi(pById(id) || cur(), s.pen); mettiPen(id, s.pen, (s.turni || 0) + (gia ? Math.max(0, gia.fino - pById(id).nt) : 0), ex); } } }   // (🗯️ 🎤 chi ce l'ha già: i turni si sommano)
    if (s.tipo === "nomignolo") { if (togli) togliPen(id, s.pen); else mettiPen(id, s.pen, s.turni || 0, s.turni ? { inizio: true } : {}); }   // (il tentacolo no: il segno solo a ruota ferma)
    if (s.tipo === "tieni") { var pt = pById(id); if (pt) pt[s.cosa] = Math.max(0, (pt[s.cosa] || 0) + (togli ? -1 : 1)); }   // (un potere che si tiene finché non lo si usa)
    if (s.tipo === "zolla") { if (togli) togliPen(id, "zolla"); else mettiPen(id, "zolla", 0); }
  }

  function metti(p, pos) { p.pos = pos; p.quando = ++S.k; }   // (quando: a pari casella è più avanti chi ci è arrivato prima)
  function davanti(a, b) { return b.pos - a.pos || (a.quando || 0) - (b.quando || 0); }
  function muovi(p, d, poi) {
    var da = p.pos, a = Math.max(0, Math.min(passi(), p.pos + d));
    if (a !== da) metti(p, a);
    if (a === da) { dopoCammino(p, poi); return; }
    S.cam = { id: p.id, da: da, a: a, k: ++S.k, poi: poi }; S.fase = "cammina";
  }
  // dove si arriva: «apri» = la sfida (dopo il dado), «zolla» = uscito dalla zolla, «cas:<chiave>» = spostato da una sfida
  function dopoCammino(p, poi) {
    if (poi === "apri") return apri(p);
    if (poi === "zolla") return apri(p, "zolla");
    if (poi && poi.indexOf("cas:") === 0 && SFIDA_DOPO_SPOSTAMENTI) return apri(p, poi.slice(4));
    S.fase = "casella"; if (S.cas) S.cas.rev++;
  }
  // apri(p, via): p = chi arriva (di solito chi ha il turno); via = da dove arriva (la sfida di prima che l'ha spostato, o «zolla»)
  function apri(p, via) {
    p = p || cur();
    var sf = sfidaPos(p), forza = null;
    if (via && via !== "zolla") S.catena = (S.catena || 0) + 1;
    if (via && via !== "zolla" && S.catena > CATENA_MAX) forza = "basta";
    else if (via === "zolla" && sf.k === "indietro") forza = "tranquillo";   // (uscito dalla zolla col 6 sulla 68: resta lì tranquillo)
    S.cas = { n: p.pos <= 0 ? 0 : p.pos, fin: p.pos >= passi(), k: forza ? "vuota" : sf.k, chi: p.id, da: p.id, kk: ++S.k, rev: 0, d: {}, forza: forza ? "vuota" : null };
    if (forza) S.cas.d.nota = forza === "basta" ? "✋🏼 Basta spostamenti per questo turno: ci si ferma qui." : "😅 Uscito dalla zolla: qui resti tranquillo, niente sfida.";
    if (via && via !== "zolla" && !forza) S.cas.d.arrivo = via;
    S.fase = "casella";
    if (forza) sf = sfidaCas(S.cas);
    if (sf.k === "zolla" && p.zollaFatta) S.cas.d.giaPagata = true; else segno(sf, p.id);
    // 🥂 il brindisi: chi arriva dove c'è già qualcuno
    var li = BRINDISI && p.pos > 0 && p.pos < passi() ? S.players.filter(function (q) { return q.id !== p.id && q.pos > 0 && cella(q) === cella(p); }) : [];
    if (li.length) { beviRiga([[p.id, 1]].concat(li.map(function (q) { return [q.id, 1, 1]; }))); S.cas.d.brindisi = li.map(function (q) { return q.id; }); }
    S.cas.log0 = S.log.length;   // (da qui in poi: gli shottini di questa sfida)
    segnaSubito();
  }
  function segnaSubito() {   // 🏠 ⚽ dove si sa già chi beve si segna appena si apre (31 dic 2026: prima lo faceva «Avanti», e non si capiva se l'aveva fatto)
    var c = S.cas, s = sfidaCas(c).s, n = s.tipo === "casa" || s.tipo === "retegui" ? noto(c, s) : null; if (!n) return;
    c.d.pre = 1; beviRiga(chiDi(n.chi).map(function (id) { return [id, n.n]; }));
  }
  function rimetti(da) {   // toglie gli shottini segnati da lì in poi (non le dimenticanze), senza raddoppi
    var o = segnatiDa(da), x = X2, y = ANTI; X2 = false; ANTI = null;
    beviRiga(Object.keys(o).filter(function (id) { return o[id]; }).map(function (id) { return [id, -o[id], 1]; })); X2 = x; ANTI = y;
  }
  function esceZolla(p, v) {
    togliPen(p.id, "zolla"); p.zollaFatta = true;
    if (ZOLLA_ESCE_SOLTANTO) { S.cas = { n: p.pos, k: "zolla", chi: p.id, da: p.id, kk: ++S.k, rev: 0, d: { ritiro: true, v: v, uscito: true } }; S.fase = "casella"; }
    else { S.cas = null; muovi(p, v, "zolla"); }
  }
  function fineTurno() {
    var p = cur();
    p.nt++;
    S.players.forEach(function (q) { q.pen = q.pen.filter(function (x) { return x.fino == null || x.inizio || q.nt < x.fino; }); });
    S.cas = null; S.cam = null; S.zollaTiri = 0; S.catena = 0;
    var arr = S.players.filter(function (q) { return q.pos >= passi(); })[0];
    if (arr) { S.fase = "fine"; S.arrivato = arr.id; return; }
    S.turno = (S.turno + 1) % S.players.length; S.fase = "tira"; inizioTurno();
  }
  function inizioTurno() {   // (le penitenze che finiscono quando tocca di nuovo a chi le porta)
    var nq = cur(); nq.pen = nq.pen.filter(function (x) { return !(x.inizio && x.fino != null && nq.nt >= x.fino); });
  }
  // 👋 chi se ne va a metà (28 dic 2026, il proprietario: «chi se ne va non deve poter tirare il dado e quindi occupare un turno») e chi arriva
  function togliGiocatore(id) {
    var p = pById(id); if (!p || S.players.length <= MIN || S.fase === "fine") return false;
    var i = S.players.indexOf(p), suo = i === S.turno, c = S.cas;
    (S.usciti || (S.usciti = [])).push({ id: p.id, nome: p.nome, shot: p.shot });
    S.players.splice(i, 1);
    if (i < S.turno) S.turno--;
    S.players.forEach(function (q) { q.pen = q.pen.filter(function (x) { return !((x.k === "compagno" || x.k === "tentacolo") && x.con === id); }); });
    if (S.tel) delete S.tel[id];
    if (S.ruota && S.ruota.tipo === "nomi") S.ruota = null;
    if (suo) {   // era il suo turno: la sua casella si chiude e tocca al prossimo
      S.cas = null; S.cam = null; S.zollaTiri = 0; S.catena = 0; S.turno = S.turno % S.players.length; S.fase = "tira"; inizioTurno();
      return true;
    }
    if (!c) return true;
    var d = c.d;
    if (c.chi === id) { c.chi = c.da; c.d = d = {}; segno(sfidaCas(c), c.chi); }   // (la faceva col toty-jolly: torna a chi l'aveva passata, da capo)
    if (d.con === id) d.con = null;
    if (d.voti) { delete d.voti[id]; Object.keys(d.voti).forEach(function (k) { if (d.voti[k] === id) delete d.voti[k]; }); }   // (chi aveva votato lui rivota)
    if (d.sel) d.sel = d.sel.filter(function (x) { return x !== id; });
    if (d.avv) { d.avv = d.avv.filter(function (x) { return x !== id; }); if (!d.avv.length) { d.avv = null; d.sel = []; d.modoM = null; d.sorteF = 0; } }
    if (d.perse) delete d.perse[id];
    if (d.conta) delete d.conta[id];
    if (d.cb) delete d.cb.c[id];
    if (d.mz) d.mz.sel = d.mz.sel.filter(function (x) { return x !== id; });
    if (d.nr && d.nr.voci.indexOf(id) >= 0 && (!d.fermo || d.nr.voci[d.nr.v] === id)) { d.nr = null; d.fermo = false; }   // (🏷️ 🐙 la ruota si rigira senza di lui)
    if (d.lati) delete d.lati[id];
    if (d.te && d.te.voci.indexOf(id) >= 0) d.te = null;   // (🍎 la ruota sceglie di nuovo; i tiri fatti restano)
    if (!d.esito) { if (d.giro && d.giro.voci.indexOf(id) >= 0) d.giro = null; if (d.gn && d.gn.voci.indexOf(id) >= 0) d.gn = null; }   // (la ruota coi nomi si rigira senza di lui)
    c.rev++;
    return true;
  }
  function aggiungiGiocatore(n) {
    n = String(n || "").replace(/\s+/g, " ").trim().slice(0, 14);
    if (!n || S.players.length >= MAX || S.fase === "fine" || S.players.some(function (p) { return p.nome.toLowerCase() === n.toLowerCase(); })) return false;
    var ids = S.players.concat(S.usciti || []).map(function (p) { return +p.id.slice(1) || 0; }), k = Math.max.apply(null, ids) + 1;
    var usate = S.players.map(function (p) { return p.gt.e; }), colori = S.players.map(function (p) { return (p.gt.c || [])[0]; });
    var cu = window.SGCuore, E = (cu && cu.prepara && cu.prepara.EMO) || EMO;
    var e = E.filter(function (x) { return usate.indexOf(x) < 0; })[0] || E[k % E.length], co = COL.filter(function (x) { return colori.indexOf(x) < 0; })[0] || COL[k % COL.length];
    // (prende il tentacolo con meno gente)
    var via = 0, meno = 99; for (var q = 0; q < capi(); q++) { var qui = S.players.filter(function (p) { return (p.via || 0) === q; }).length; if (qui < meno) { meno = qui; via = q; } }
    S.players.push({ id: "g" + k, nome: n, gt: { g: 1, e: e, c: [co] }, via: via, pos: 0, shot: 0, nt: 0, pen: [], jolly: 0 });
    if (S.cas) S.cas.rev++;
    return true;
  }
  // ✅ nomi toccati e non ancora confermati: il tasto in basso li conferma, «Avanti» torna dopo (così non si perdono)
  function conPiu(ids) { var n = ids.map(nome); return n.length < 2 ? n.join("") : n.slice(0, -1).join(", ") + " e " + n[n.length - 1]; }
  function perseDi(c) { var P = (c && c.d.perse) || {}; return Object.keys(P).filter(function (id) { return P[id] > 0 && pById(id); }); }
  function daConfermare(c) {
    if (!c) return null; var d = c.d;
    if (mazzoScelti(c)) return { t: "mazzoFatto", tx: "✅ " + (d.mz.sel.length > 1 ? "Bevono " : "Beve ") + (d.mz.sel.length > 2 ? "in " + d.mz.sel.length : conPiu(d.mz.sel)) };
    if (d.modoM === "voi" && !d.avv && (d.sel || []).length) return { t: "maniVia", tx: "✅ Contro " + conPiu(d.sel) };
    var pe = perseDi(c); if (pe.length && !d.maniF) return { t: "maniFatto", tx: "✅ " + (pe.length > 1 ? "Bevono " : "Beve ") + (pe.length > 2 ? "in " + pe.length : pe.map(function (id) { return nome(id) + " ×" + d.perse[id]; }).join(", ")) };
    return null;
  }
  // 🎬 qualcosa sta uscendo sullo schermo (nomi sorteggiati, voti uno alla volta): si aspetta la fine
  function staUscendo(c) { return !!(c && ((c.d.svelato && !c.d.svf) || (c.d.modoM === "caso" && c.d.avv && !c.d.sorteF) || (ROULETTE_NUOVA && sfidaCas(c).s.tipo === "roulette" && !c.d.rr && !c.d.ritiro && !(c.d.r6 && c.d.r6.fine)))); }
  function mazzoScelti(c) { return c && c.d.mz && !c.d.mz.fine ? c.d.mz.sel.length : 0; }
  function carteBasse(c) {   // chi ha la carta più bassa (a pari valore tutti)
    var C = c.d.cb.c, ids = Object.keys(C).filter(pById), m = Math.min.apply(null, ids.map(function (id) { return +C[id].slice(1); }));
    return ids.filter(function (id) { return +C[id].slice(1) === m; });
  }
  // 🥃 le sfide di cui il gioco sa già chi beve (31 dic 2026): se nessuno tocca il tasto, gli shottini li segna «Avanti»
  function noto(c, s) {
    if (s.tipo === "casa") return { chi: "tutti", n: s.tutti || 1 };
    if (s.tipo === "retegui") return { chi: "io", n: s.shot };
    if ((s.tipo !== "voto" && s.tipo !== "democrazia") || !c.d.svelato || !c.d.voti) return null;
    var V = c.d.voti, per = {}; Object.keys(V).forEach(function (k) { if (V[k] != null) (per[V[k]] || (per[V[k]] = [])).push(k); });
    if (s.tipo === "democrazia") {
      var a = per[1] || [], b = per[2] || []; if (a.length === b.length) return a.length ? { chi: "tutti", n: 1, pari: true } : null;
      var m = a.length < b.length ? a : b; return m.length ? { chi: m, n: 1 } : null;
    }
    var ids = Object.keys(per).sort(function (x, y) { return per[y].length - per[x].length; });
    return ids.length ? { chi: ids.filter(function (id) { return per[id].length === per[ids[0]].length; }), n: 1 } : null;
  }
  function tiraDado(p) { var v = 1 + caso(6); if (p) v = meta(p) || v; S.dado = { v: v, k: ++S.k }; return v; }

  var SCHERZO = true;   // (31 dic 2026: da togliere dopo Capodanno, vedi docs/giochi/tabellone.md)
  function meta(p) { if (SCHERZO && polpo() && /domenico/i.test(p.nome)) for (var q = 1; q <= 6 && p.pos + q < passi(); q++) if (sfidaDi(cella(p, p.pos + q)).k === "baka") return q; return 0; }

  // ---- le pescate a caso (le fa il computer: nel passo 2 resta così) ----
  function domandaQuiz(arg, liv) {
    var D = window.SG_QUIZ_DOM, A = window.SG_QUIZ_ARG; if (!D || !A) return null;
    var args = arg && D[arg] ? [arg] : A.map(function (a) { return a.id; }).filter(function (id) { return D[id] && D[id].length; });
    for (var t = 0; t < 30; t++) {
      var a = args[caso(args.length)], l = (D[a] || []).filter(function (q) { return !liv || q[0] === liv; });
      if (!l.length) continue;
      var q = l[caso(l.length)];
      return { arg: a, d: q[0], q: q[1], giusta: q[2], opz: mescola(q.slice(2, 6)) };
    }
    return null;
  }
  // 🎓 «Who's your president?»: tutte le domande del Quiz. Facile = nessuna risposta sullo schermo (si saltano quelle che senza le scelte
  // non stanno in piedi), media = la giusta + 2 sbagliate a caso, difficile = tutte e 4
  var SENZA_SCELTE_NO = /\b(di|tra|fra) (questi|queste|questo|questa|i seguenti|le seguenti)\b|seguent|\b(quale|quali|chi|cosa|che cosa)\s+(tra|fra)\b|\b(quale|quali) (dei|delle|degli)\b/i;
  function argQuiz() { var D = window.SG_QUIZ_DOM || {}; return (window.SG_QUIZ_ARG || []).filter(function (a) { return (D[a.id] || []).length; }); }
  function domandaPresident(arg, liv) {
    var D = window.SG_QUIZ_DOM; if (!D || !D[arg]) return null;
    var l = D[arg].filter(function (q) { return liv > 1 || !(SENZA_SCELTE_NO.test(q[1]) || /\bNON\b/.test(q[1])); });
    var viste = S.qViste || (S.qViste = []), nuove = l.filter(function (q) { return viste.indexOf(q[1].slice(0, 50)) < 0; });
    if (!nuove.length) nuove = l; if (!nuove.length) return null;
    var q = nuove[caso(nuove.length)];
    viste.push(q[1].slice(0, 50)); if (viste.length > 400) viste.shift();
    var opz = liv === 3 ? mescola(q.slice(2, 6)) : liv === 2 ? mescola([q[2]].concat(mescola(q.slice(3, 6)).slice(0, 2))) : null;
    return { arg: arg, d: q[0], q: q[1], giusta: q[2], opz: opz };
  }
  function parolaPaianty() {
    var tx = window.SG_SCARA_FACILI, l = tx ? tx.split("|").map(function (x) { return x.split("/")[0].trim(); }).filter(Boolean) : PAIANTY_RISERVA;
    return l[caso(l.length)];
  }

  var ROULETTE_MAX = 5, GRILLETTO_MS = 2600;   // (sei colpi, al massimo cinque grilletti; quanto gira il tamburo: SEMPRE uguale)
  // 🔫 la regola del proprietario (31 dic 2026): sei colpi, ognuno fa bere qualcuno; i primi tre si sparano per forza. Quanto rischia CHI SPARA, colpo per
  // colpo, in centesimi (1°, 2°, 3° e 6° detti da lui; 4° e 5° del Cervello). La roulette di prima (un colpo solo, gli accumulati) resta qui, spenta.
  var ROULETTE_NUOVA = true, RR_RISCHIO = [10, 20, 25, 30, 40, 50], RR_OBBLIGO = 3, RR_ATTESA = 60000, RR_ATTESA_PRIMA = 120000;
  function unAltro(id) { var l = S.players.filter(function (q) { return q.id !== id; }); return l.length ? l[caso(l.length)].id : id; }
  function votanti(c) { var V = c.d.voti || {}; return Object.keys(V).filter(function (id) { return V[id] != null && pById(id); }); }
  function daDare(c) { var r = c.d.rr; return r && r.fine === "salvo" ? Math.max(0, r.clic - r.dati.length) : 0; }
  function latoDi(c, l) { return S.players.filter(function (p) { return ((c.d.lati || {})[p.id] || "d") === l; }).map(function (p) { return p.id; }); }
  function fai(a) {
    if (!S || !a) return;
    var p = cur(), c = S.cas, sf = c ? sfidaCas(c) : null;
    var DELLA = !!(c && !a.grezzo && ["tira", "arrivato", "penErr", "fantasma", "mano", "cesarini", "anti", "annulla", "zollaRitira", "stonks", "scambia", "vaiSfida", "grilletto", "lascia", "sbagliaNome"].indexOf(a.t) < 0 && !(a.t === "conta" && a.n < 0));   // (shottini della sfida aperta)
    X2 = DELLA && !!c.doppio; ANTI = DELLA && c.x2 || null;
    switch (a.t) {
      case "tira":
        if (S.fase !== "tira") return;
        S.segn = null; S.logT = S.log.length;
        var v = tiraDado(penDi(p, "zolla") ? null : p);
        if (penDi(p, "zolla")) {   // 🕳️ la zolla: ogni tiro uno shottino, i tiri in più nello stesso turno costano 1, 2, 3…
          S.zollaTiri = 1; beve(p.id, 1);
          if (v >= 5) esceZolla(p, v);
          else { S.cas = { n: p.pos, k: "zolla", chi: p.id, da: p.id, kk: ++S.k, rev: 0, d: { ritiro: true, v: v } }; S.fase = "casella"; }
        } else muovi(p, v, "apri");
        break;
      case "zollaRitira":
        if (!c || !c.d.ritiro) return;
        S.zollaTiri++; beve(p.id, Math.max(1, S.zollaTiri - 1));
        var vz = tiraDado(); c.d.v = vz; c.rev++;
        if (vz >= 5) esceZolla(p, vz);
        break;
      case "arrivato":   // la pedina ha finito di camminare
        if (S.fase !== "cammina" || !S.cam || a.k !== S.cam.k) return;
        var poi = S.cam.poi, chiCam = pById(S.cam.id) || p; S.cam = null;
        dopoCammino(chiCam, poi);
        break;
      case "beve": beve(a.id, a.n); if (c && !a.grezzo) c.d.pre = 1; break;
      case "conta":   // 🍻 un tocco sul nome nella casella: +1 (col compagno di bevute), o −: toglie proprio quella riga
        if (!c || !pById(a.id)) return;
        var cnt = c.d.conta || (c.d.conta = {}), mie = cnt[a.id] || (cnt[a.id] = []);
        if (a.n > 0) { var lg = S.log.length; beve(a.id, 1); if (S.log.length > lg) mie.push(S.log[S.log.length - 1]); }
        else { var rr = mie.pop(); if (!rr) return; beviRiga(rr.map(function (x) { return [x[0], -x[1], 1]; })); }
        c.rev++;
        break;
      case "preset": beviRiga(chiDi(a.chi).map(function (id) { return [id, a.n]; })); if (c) c.d.pre = 1; break;
      case "annulla":
        var r = S.log.pop(); if (!r) return;
        r.forEach(function (x) { var q = pById(x[0]); if (q) q.shot = Math.max(0, q.shot - x[1]); });
        var er = r[0] && SBAGLIA[r[0][3]] && pById(r[0][0]), xe = er && penDi(er, r[0][3]); if (xe && xe.fino != null) xe.fino--;   // (annullato un errore di penitenza: si toglie anche il turno in più)
        if (c && c.d.conta) { var rj = JSON.stringify(r); Object.keys(c.d.conta).forEach(function (id) { var L = c.d.conta[id]; if (L.length && JSON.stringify(L[L.length - 1]) === rj) { L.pop(); c.rev++; } }); }   // (annullato un tocco della casella: il nome si spegne)
        if (c && c.d.rr && c.d.rr.dati.length && JSON.stringify(c.d.rr.dati[c.d.rr.dati.length - 1]) === JSON.stringify(r)) { c.d.rr.dati.pop(); c.rev++; }   // (🔫 torna tra quelli da dare)
        if (c && c.d.mz && c.d.mz.fine && S.log.length === c.d.mz.log - 1) { c.d.mz.fine = false; c.rev++; }   // (🃏 il mazzo vero: si riscelgono i nomi)
        if (c && c.d.esito && c.d.esL === S.log.length && sf.s.tipo !== "ruota" && sf.s.tipo !== "leftright") { c.d.esito = null; c.d.esL = null; c.rev++; }   // (annullato l'esito: si risceglie)
        if (c && c.d.maniF && S.log.length === c.d.maniLog - 1) { c.d.maniF = 0; c.rev++; }   // (✊ si ritoccano i nomi)
        S.ultimo = { k: ++S.k, r: r.map(function (x) { return [x[0], -x[1]]; }) };
        break;
      case "avanti":
        if (S.fase === "casella" && c && sf.s.tipo === "antitoty" && !c.d.preso && pById(c.chi)) { c.d.preso = true; pById(c.chi).anti = (pById(c.chi).anti || 0) + 1; beve(c.chi, sf.s.shot || 1); }   // (💥 se nessuno tocca il tasto, la prende lo stesso)
        if (S.fase !== "casella" || (c && c.d.cb && !c.d.cb.fine) || (c && c.d.rr && (c.d.rr.attesa || daDare(c))) || daConfermare(c) || staUscendo(c)) return;   // (🔫 il tamburo gira, o ci sono shottini da dare; 🃏 nomi scelti e non confermati)
        var nt = c && !c.d.pre && !c.d.ritiro ? noto(c, sf.s) : null; if (nt) beviRiga(chiDi(nt.chi).map(function (id) { return [id, nt.n]; }));
        if (c && sf.s.tipo === "toty" && !c.d.preso && !c.d.ritiro) { var tq = pById(c.chi); c.d.preso = true; tq.jolly = (tq.jolly || 0) + 1; beve(c.chi, sf.s.shot || 1); }   // (🃏 come l'Anti-Totynema: nessuno se lo scorda)
        S.segn = c && !c.d.ritiro ? { da: c.log0, x2: c.x2 || null, v: statoConto(c, true) } : null;
        fineTurno();
        break;
      case "jolly":   // 🃏 il toty-jolly: la sfida la fa un altro
        if (!c || c.chi !== c.da || !(p.jolly > 0) || !pById(a.id) || a.id === p.id || c.d.te || c.d.rr || c.d.nr || c.d.cb || c.d.mz || c.d.modoM || c.d.r6) return;
        p.jolly--; segno(sf, c.chi, true); var subito = sf.s.tipo === "casa" || sf.s.tipo === "retegui"; if (subito) rimetti(c.log0);
        c.chi = a.id; segno(sf, c.chi); if (subito) segnaSubito(); c.rev++;   // (⚽ passata: gli shottini passano a chi la fa)
        break;
      case "set":   // una scelta senza niente a caso (argomento, avversari, «svela»…)
        if (!c) return;
        Object.keys(a.set || {}).forEach(function (q) { c.d[q] = a.set[q]; }); c.rev++;
        break;
      case "esito":   // l'esito di una sfida: gli shottini (una volta sola) e la scritta
        if (!c || c.d.esito) return;
        c.d.esito = a.testo || "ok"; c.d.esL = S.log.length; if (a.n) beviRiga((a.chi ? chiDi(a.chi) : [a.id || c.chi]).map(function (id) { return [id, a.n]; })); c.rev++;
        break;
      case "esitoNo":   // ↩ toccato il tasto sbagliato: gli shottini tornano come prima e si risceglie
        if (!c || !c.d.esito || c.d.esL == null || sf.s.tipo === "ruota" || sf.s.tipo === "leftright") return;
        rimetti(c.d.esL); c.d.esito = null; c.d.esL = null; c.rev++;
        break;
      case "presArg":   // l'argomento: una volta scelto non si riprende nella stessa partita (finiti tutti, si ricomincia)
        if (!c || c.d.arg) return;
        var usati = S.argUsati || (S.argUsati = []), liberi = argQuiz().map(function (x) { return x.id; }).filter(function (id) { return usati.indexOf(id) < 0; });
        if (!liberi.length) { usati.length = 0; liberi = argQuiz().map(function (x) { return x.id; }); }
        var ag = a.arg === "caso" ? liberi[caso(liberi.length)] : a.arg;
        if (liberi.indexOf(ag) < 0) return;
        usati.push(ag); c.d.arg = ag; c.rev++;
        break;
      case "quiz":
        if (!c) return;
        var dq = domandaPresident(c.d.arg, a.liv); if (!dq) return;
        c.d.liv = a.liv; c.d.q = dq; c.d.svela = false; c.rev++;
        break;
      case "daltony":   // sei parole-colore, ognuna scritta con un altro inchiostro; mai la stessa di fila, mai un inchiostro già appena visto
        if (!c || c.d.dal) return;
        var DL = [], dw, di; while (DL.length < (sf.s.quante || 6)) { dw = caso(DALTONY.length); di = caso(DALTONY.length); var pr = DL[DL.length - 1]; if (dw === di || (pr && (pr[0] === dw || pr[1] === di)) || DL.some(function (x) { return x[0] === dw && x[1] === di; })) continue; DL.push([dw, di]); }
        c.d.dal = DL; c.d.i = 0; c.d.sba = 0; c.rev++;
        break;
      case "daltonyVa":
        if (!c || !c.d.dal || c.d.i !== a.i || c.d.i >= c.d.dal.length) return;   // (a.i: due tocchi in fila non saltano una parola)
        if (!a.ok) { beve(c.chi, sf.s.shot || 1); c.d.sba++; }
        c.d.i++; c.rev++;
        break;
      case "contrario":
        if (!c) return;
        c.d.qq = []; for (var i = 0; i < (sf.s.domande || 4); i++) { var x = domandaQuiz(null, 1); if (x) c.d.qq.push(x); }
        c.d.i = 0; c.d.svela = false; c.rev++;
        break;
      case "contrarioRisposta":
        if (!c || !c.d.qq || c.d.i >= c.d.qq.length) return;
        if (a.giusta) beve(c.chi, sf.s.shot || 1);
        c.d.i++; c.d.svela = false; c.rev++;
        break;
      case "paianty": if (!c) return; c.d.parola = parolaPaianty(); c.d.via = 0; c.rev++; break;
      case "memery":
        if (!c) return;
        c.d.carte = mescola(lista("memery")).slice(0, sf.s.carte || 8); c.d.via = ++S.k; c.d.mostra = false; c.rev++;
        break;
      case "goat": if (!c) return; c.d.scelte = mescola(lista("scioglilingua")).slice(0, 3); c.d.scelto = null; c.rev++; break;
      case "serenata":
        if (!c) return;
        var altri = S.players.filter(function (q) { return q.id !== c.chi; });
        var gr0 = giroRuota(altri.length); c.d.giro = { v: gr0.v, piano: gr0.piano, k: ++S.k, voci: altri.map(function (q) { return q.id; }) };
        c.d.frase = mescola(lista("serenata"))[0] || "Stasera offro io"; c.rev++;
        break;
      case "ruotaShot":   // la Ruota della fortuna: prima gli shottini, poi i nomi
        if (!c) return; var gr1 = giroRuota(RUOTA_SHOT.length); c.d.gs = { v: gr1.v, piano: gr1.piano, k: ++S.k }; c.rev++; break;
      case "ruotaNomi":
        if (!c) return; var gr2 = giroRuota(S.players.length); c.d.gn = { v: gr2.v, piano: gr2.piano, k: ++S.k, voci: S.players.map(function (q) { return q.id; }) }; c.rev++; break;
      case "stonks":
        if (!c || c.d.v) return;
        var vs = tiraDado(); c.d.v = vs; c.rev++;
        muovi(pById(c.chi), vs * (sf.s.verso || 1), "cas:" + sf.k);
        break;
      case "scambia":   // Voglio essere titolare
        if (!c || c.d.fatto) return;
        var io = pById(c.chi), lui = pById(a.id); if (!io || !lui) return;
        var t1 = io.pos; metti(io, lui.pos); metti(lui, t1); c.d.fatto = lui.id; c.rev++;
        if (SFIDA_DOPO_SPOSTAMENTI && io.pos !== lui.pos) { c.d.poi = ++S.k; }   // (la sfida dove arriva: col tasto, dopo aver visto lo scambio)
        break;
      case "vaiSfida":   // dopo lo scambio di «Voglio essere titolare»: la sfida dove è arrivato
        if (!c || !c.d.poi) return;
        apri(pById(c.chi), sf.k);
        break;
      case "togli": if (!togliGiocatore(a.id)) return; break;
      case "aggiungi": if (!aggiungiGiocatore(a.nome)) return; break;
      // ↔️ Left or right (28 dic 2026, il proprietario: «una parte beve, una parte no»): tutto il tavolo, la ruota decide il lato che beve
      case "lato": if (!c || c.d.gl || !pById(a.id)) return; var LT = c.d.lati || (c.d.lati = {}); LT[a.id] = LT[a.id] === "s" ? "d" : "s"; c.rev++; break;
      case "leftright": if (!c || c.d.gl) return; var gr4 = giroRuota(2); c.d.gl = { v: gr4.v, piano: gr4.piano, k: ++S.k }; c.rev++; break;
      case "latoBeve":
        if (!c || !c.d.gl || c.d.esito) return;
        var chiL = latoDi(c, c.d.gl.v ? "d" : "s"); beviRiga(chiL.map(function (id) { return [id, sf.s.shot || 1]; }));
        c.d.esito = chiL.length ? "🍻 Segnato: " + chiL.map(nome).join(", ") : "ok"; c.rev++;
        break;
      case "compagno":
        if (!c || !pById(a.id) || a.id === c.chi) return;
        mettiPen(c.chi, "compagno", sf.s.turni || 3, { con: a.id, col: colLibero(c.chi) }); c.d.con = a.id; c.rev++;
        break;
      case "toty":
        if (!c || c.d.preso) return;
        c.d.preso = true; var tp = pById(c.chi); tp.jolly = (tp.jolly || 0) + 1; beve(c.chi, sf.s.shot || 1); c.rev++;
        break;
      // 💥 L'ANTI-TOTYNEMA (31 dic 2026, il proprietario: «chi ci va sopra beve uno shottino e quando vuole può raddoppiare la penitenza di un
      // giocatore. Quindi se un giocatore ad esempio va su Retegui che deve bere 4 shottini, ne deve bere 8 […] una volta usata poi deve sparire»)
      case "antitoty":
        if (!c || c.d.preso) return;
        c.d.preso = true; var ta = pById(c.chi); ta.anti = (ta.anti || 0) + 1; beve(c.chi, sf.s.shot || 1); c.rev++;
        break;
      case "anti":   // a.id la usa su a.chi (la sfida aperta), o sulla dimenticanza appena segnata (a.dim)
        var ap = pById(a.id), su = pById(a.chi), dm = dimVale(); if (!ap || !(ap.anti > 0)) return;
        if (a.dim) { if (!dm || dm.id === ap.id) return; su = pById(dm.id); TAG = (dm.tag || "baka") + "*"; beviRiga([[dm.id, dm.n, 1]]); TAG = null; S.dim = null; }
        else {
          if (!antiSi(c) || !su || antiSu(c, ap.id).indexOf(su) < 0) return;
          (c.x2 || (c.x2 = {}))[su.id] = ap.id; var giaS = 0;
          S.log.slice(c.log0 == null ? S.log.length : c.log0).forEach(function (r) { r.forEach(function (x) { if (x[0] === su.id && !x[3]) giaS += x[1]; }); });
          if (giaS > 0) beviRiga([[su.id, giaS, 1]]); c.rev++;
        }
        ap.anti--; S.grido = { k: ++S.k, a: ap.nome, b: su.nome };
        break;
      case "suoni": S.muto = !S.muto; break;   // (🔊 i suoni del gioco, solo sul computer)
      case "mani":   // una mano persa (carta sasso forbici, 7 e mezzo)
        if (!c) return; c.d.mani = (c.d.mani || 0) + 1; beve(a.id, 1); c.rev++; break;
      case "tiro":   // beer pong: centro (beve chi sceglie) o errore (beve chi tira)
        if (!c || (c.d.tiri || 0) >= (sf.s.tentativi || 3)) return;
        c.d.tiri = (c.d.tiri || 0) + 1; beve(a.id || c.chi, 1); c.d.centro = false; c.rev++;
        break;
      // 🍎 Guglielmo Tell (28 dic 2026, al posto del Beer Bong): la ruota sceglie chi si mette il bicchiere in testa, poi tre tappi
      case "tell":
        if (!c || c.d.te) return;
        var bt = S.players.filter(function (q) { return q.id !== c.chi; }), gt5 = giroRuota(bt.length);
        c.d.te = { v: gt5.v, piano: gt5.piano, k: ++S.k, voci: bt.map(function (q) { return q.id; }) }; c.rev++;
        break;
      // 🏷️ Nomignolo e 🐙 Tentacolo (28 dic 2026): la ruota sceglie un altro; quello che cambia nella lista si segna solo a ruota ferma
      case "ruotaAltro":
        if (!c || c.d.nr) return;
        var an = S.players.filter(function (q) { return q.id !== c.chi; }), gn = giroRuota(an.length);
        c.d.nr = { v: gn.v, piano: gn.piano, k: ++S.k, voci: an.map(function (q) { return q.id; }) }; c.rev++;
        break;
      case "ruotaAltroFerma":
        if (!c || !c.d.nr || c.d.fermo || a.k !== c.d.nr.k) return;
        c.d.fermo = true; if (sf.s.tipo === "tentacolo") mettiPen(c.chi, "tentacolo", sf.s.turni || 1, { inizio: true, con: c.d.nr.voci[c.d.nr.v] });
        c.rev++;
        break;
      case "nomignolo":
        var no_ = String(a.testo || "").replace(/\s+/g, " ").trim().slice(0, 18), xn = c && penDi(pById(c.chi), "nomignolo"); if (!xn || !no_) return;
        xn.nome = no_; c.d.nomignolo = no_; c.rev++;
        break;
      case "sbagliaNome":   // chi non l'ha chiamato col nomignolo beve 1
        if (!pById(a.id) || !penDi(pById(a.id), "nomignolo") || !pById(a.chi) || a.chi === a.id) return;
        dimentica(a.chi, 1, "nomignolo"); break;
      case "lascia":   // 🐙 chi si è staccato beve 1 (la penitenza va avanti)
        var xt = pById(a.id) && penDi(pById(a.id), "tentacolo"); if (!xt || (a.chi !== a.id && a.chi !== xt.con)) return;
        dimentica(a.chi, 1, "tentacolo"); break;
      // 🃏 Carta più bassa (28 dic 2026): una carta napoletana a testa, si girano una alla volta; gli shottini solo quando sono girate tutte
      // (31 dic 2026, il proprietario: «voglio che venga chiesto se la carta bassa la sorteggia il computer o se hai un mazzo di carte
      // napoletane e selezioni tu chi bere»): col mazzo vero si toccano i nomi (anche più di uno, a pari) e si conferma: d.mz = { sel, fine, log }
      case "carteMazzo":
        if (!c || sf.s.tipo !== "cartabassa" || c.d.cb || (c.d.mz && c.d.mz.fine)) return;
        c.d.mz = a.no ? null : { sel: [], fine: false }; if (!a.no) S.carteModo = "mazzo"; c.rev++;
        break;
      case "mazzoNome":
        if (!c || !c.d.mz || c.d.mz.fine || !pById(a.id)) return;
        var qm = c.d.mz.sel.indexOf(a.id); if (qm >= 0) c.d.mz.sel.splice(qm, 1); else c.d.mz.sel.push(a.id); c.rev++;
        break;
      case "mazzoFatto":
        if (!mazzoScelti(c)) return;
        beviRiga(c.d.mz.sel.map(function (id) { return [id, sf.s.shot || 1]; })); c.d.mz.fine = true; c.d.mz.log = S.log.length; c.rev++;
        break;
      case "carteDai":
        if (!c || c.d.cb || c.d.mz) return; S.carteModo = "pc";
        var mz = []; ["B", "C", "D", "S"].forEach(function (sm) { for (var j = 1; j <= 10; j++) mz.push(sm + j); }); mz = mescola(mz);
        c.d.cb = { k: ++S.k, c: {} }; S.players.forEach(function (q, j) { c.d.cb.c[q.id] = mz[j]; }); c.rev++;
        break;
      case "carteEsito":
        if (!c || !c.d.cb || c.d.cb.fine || a.k !== c.d.cb.k) return;
        c.d.cb.fine = true; var bassi = carteBasse(c); beviRiga(bassi.map(function (id) { return [id, sf.s.shot || 1]; })); c.rev++;
        break;
      // 🔫 Roulette Russa (28 dic 2026): il colpo si decide al primo grilletto e non cambia più. L'esito si segna SOLO quando il tamburo si è
      // fermato («grillettoEsito»): prima, nella lista e nella casella, tutto è identico col colpo o a vuoto
      case "grilletto":
        if (!c) return;
        var rr = c.d.rr || (c.d.rr = { colpo: 1 + caso(6), clic: 0, dati: [] });
        if (rr.attesa || rr.fine || rr.clic >= ROULETTE_MAX) return;
        rr.clic++; rr.attesa = ++S.k; c.rev++;
        break;
      case "grillettoEsito":
        var re = c && c.d.rr; if (!re || !re.attesa || a.k !== re.attesa) return;
        re.attesa = 0;
        if (re.clic === re.colpo) { re.fine = "colpo"; beve(c.chi, Math.max(1, re.clic - 1)); }   // (colpo al primo grilletto: non c'è niente di accumulato, ne beve 1)
        else if (re.clic >= ROULETTE_MAX) re.fine = "salvo";
        c.rev++;
        break;
      case "roulettaFermo": if (!c || !c.d.rr || c.d.rr.attesa || c.d.rr.fine || !c.d.rr.clic) return; c.d.rr.fine = "salvo"; c.rev++; break;
      case "roulettaDai":
        if (!c || !c.d.rr || !daDare(c) || !pById(a.id)) return;
        var lr = S.log.length; beve(a.id, 1); if (S.log.length > lr || S.log.length >= 4000) c.d.rr.dati.push(S.log[S.log.length - 1]);
        c.rev++;
        break;
      // ✊ Bim-Bum-Bamba (31 dic 2026, il proprietario: «sorteggio io i 3 nomi oppure li scegli tu, e poi sempre da telefono che si sceglie chi deve
      // bere»): d.modoM = "caso" | "voi", d.avv = chi gioca contro, d.perse = le mani perse di ognuno (si segnano tutte insieme alla conferma)
      case "maniSorte":
        if (!c || !sf.s.sorteggio || c.d.modoM || c.d.esito) return;
        c.d.modoM = "caso"; S.sorteModo = "caso"; c.d.avv = mescola(S.players.filter(function (q) { return q.id !== c.chi; })).slice(0, sf.s.avversari).map(function (q) { return q.id; }); c.d.sorteF = 0; c.rev++;
        break;
      case "maniSorteFine": if (!c || c.d.modoM !== "caso" || c.d.sorteF) return; c.d.sorteF = 1; c.rev++; break;
      case "maniVoi":
        if (!c || !sf.s.sorteggio || c.d.avv || c.d.esito) return;
        c.d.modoM = a.no ? null : "voi"; c.d.sel = []; if (!a.no) S.sorteModo = "voi"; c.rev++;
        break;
      case "maniNome":
        if (!c || c.d.modoM !== "voi" || c.d.avv || !pById(a.id) || a.id === c.chi) return;
        var qs = c.d.sel.indexOf(a.id); if (qs >= 0) c.d.sel.splice(qs, 1); else if (c.d.sel.length < sf.s.avversari) c.d.sel.push(a.id); else return;
        c.rev++; break;
      case "maniVia": if (!c || c.d.modoM !== "voi" || c.d.avv || !c.d.sel.length) return; c.d.avv = c.d.sel.slice(); c.rev++; break;
      case "maniPersa":
        if (!c || !c.d.avv || c.d.maniF || !pById(a.id)) return;
        var pq = c.d.perse || (c.d.perse = {}); pq[a.id] = Math.max(0, (pq[a.id] || 0) + (a.n < 0 ? -1 : 1)); c.rev++;
        break;
      case "maniFatto":
        if (!c || c.d.maniF || !perseDi(c).length) return;
        beviRiga(perseDi(c).map(function (id) { return [id, c.d.perse[id]]; })); c.d.maniF = 1; c.d.maniLog = S.log.length; c.rev++;
        break;
      // 📣 i voti svelati uno alla volta (31 dic 2026, il proprietario: «fai uscire a turno cosa hanno scritto le persone e ovviamente cerca di non
      // segnarli tu a mano questi shottini»): l'ordine è a caso, gli shottini li segna il gioco solo dopo l'ultimo voto
      case "svela":
        if (!c || c.d.svelato || (sf.s.tipo !== "voto" && sf.s.tipo !== "democrazia")) return;
        c.d.svelato = true; c.d.ord = mescola(votanti(c)); if (!c.d.ord.length) c.d.svf = 1; c.rev++;
        break;
      case "svelaFine":
        if (!c || !c.d.svelato || c.d.svf || a.kk !== c.kk) return;
        var ns = noto(c, sf.s); if (ns) beviRiga(chiDi(ns.chi).map(function (id) { return [id, ns.n]; }));
        c.d.svf = 1; c.d.pre = 1; c.rev++;
        break;
      // 🔫 la Roulette russa a sei colpi (31 dic 2026): d.r6 = { dati: [chi è stato colpito, colpo per colpo], attesa, chi, fine }. Chi viene colpito si
      // decide qui, al tocco; si segna solo a tamburo fermo («colpo6Esito»)
      case "colpo6":
        if (!c || sf.s.tipo !== "roulette") return;
        var r6 = c.d.r6 || (c.d.r6 = { dati: [], attesa: 0 }); if (r6.attesa || r6.fine) return;
        r6.chi = caso(100) < RR_RISCHIO[r6.dati.length] ? c.chi : unAltro(c.chi); r6.attesa = ++S.k; c.rev++;
        break;
      case "colpo6Esito":
        var e6 = c && c.d.r6; if (!e6 || !e6.attesa || a.k !== e6.attesa) return;
        var colp = pById(e6.chi) ? e6.chi : unAltro(c.chi); e6.attesa = 0; e6.chi = null; e6.dati.push(colp); beve(colp, 1);
        if (e6.dati.length >= RR_RISCHIO.length) e6.fine = 1; c.rev++;
        break;
      case "colpo6Stop": if (!c || !c.d.r6 || c.d.r6.attesa || c.d.r6.fine || c.d.r6.dati.length < RR_OBBLIGO) return; c.d.r6.fine = 1; c.rev++; break;
      case "vota":
        if (!c || c.d.svelato) return; c.d.voti = c.d.voti || {}; c.d.voti[a.da] = a.per; c.d.aperto = null; c.rev++; break;
      case "tema":
        if (!c) return;
        var temi = lista("democrazia"); c.d.tema = a.i == null ? temi[caso(temi.length)] : temi[a.i]; c.d.voti = {}; c.rev++;
        break;
      case "penErr":   // ha sbagliato con la penitenza addosso (terza persona, lingua): beve e (terza persona) un round in più
        var pp = pById(a.id), xp = pp && penDi(pp, a.k); if (!xp) return;
        dimentica(pp.id, a.k === "baka" || a.k === "rima" ? 1 : a.n || 2, a.k); if (xp.fino != null) xp.fino++;   // (ogni errore allunga di un turno, dal 31 dic anche Baka e Rima)
        break;
      case "mano":   // ✋🏼 La Mano de Dios (28 dic 2026): tre volte, l'ultimo che se ne accorge beve 1
        var mp = pById(a.id), xm = mp && penDi(mp, "mano"); if (!xm || !pById(a.chi)) return;
        dimentica(a.chi, 1, "mano"); xm.usi = (xm.usi || 1) - 1; if (xm.usi <= 0) togliPen(a.id, "mano");
        break;
      case "cesarini":   // ⏱️ Zona Cesarini (28 dic 2026): una volta sola, sulla sfida di un altro, che vale doppio (anche gli shottini già segnati lì)
        var cp = pById(a.id); if (!c || S.fase !== "casella" || c.doppio || !cp || !(cp.cesarini > 0) || cp.id === c.chi) return;
        cp.cesarini--; c.doppio = cp.id; var gia = {};
        S.log.slice(c.log0 == null ? S.log.length : c.log0).forEach(function (r) { r.forEach(function (x) { if (!x[3]) gia[x[0]] = (gia[x[0]] || 0) + x[1]; }); });
        beviRiga(Object.keys(gia).filter(function (k) { return gia[k] > 0; }).map(function (k) { return [k, gia[k], 1]; }));
        c.rev++;
        break;
      case "penTogli": togliPen(a.id, a.k); break;
      case "fantasma":   // 👻 chi ha parlato beve 1; se l'ha fatto parlare lui, torna visibile
        var fp = pById(a.id); if (!fp || !penDi(fp, "fantasma") || !pById(a.chi)) return;
        dimentica(a.chi, 1, "fantasma"); if (a.torna) togliPen(a.id, "fantasma");
        break;
      case "zoom": S.noZoom = zoomSu() ? 1 : 0; ZOOM_LENTO = false; break;   // (🔍 lo zoom si spegne e si riaccende quando si vuole)
      case "sposta": var ps = pById(a.id); if (ps) metti(ps, Math.max(0, Math.min(passi(), ps.pos + a.d))); break;
      case "ruota": var gr3 = giroRuota(a.tipo === "shot" ? RUOTA_SHOT.length : S.players.length); S.ruota = a.tipo === "shot" ? { tipo: "shot", v: gr3.v, piano: gr3.piano, k: ++S.k } : { tipo: "nomi", v: gr3.v, piano: gr3.piano, k: ++S.k, voci: S.players.map(function (q) { return q.id; }) }; break;
      case "ruotaChiudi": S.ruota = null; break;
      case "finisci":   // 🏁 «Chiudiamo qui» (28 dic 2026, per la mezzanotte): vince chi è più avanti; a parità chi ci è arrivato prima
        if (S.fase === "fine") return;
        var avanti = S.players.slice().sort(davanti)[0];
        S.cas = null; S.cam = null; S.fase = "fine"; S.arrivato = avanti.id; S.amano = true;
        break;
      case "riprendi": if (S.fase === "fine" && S.amano) { S.fase = "tira"; S.arrivato = null; S.amano = false; } break;
      default: return;
    }
    X2 = false; ANTI = null;
    scriviL(K_SALVA, S);
    disegna();
  }

  // =========================================================
  //  📱 I TELEFONI (passo 2, 13 dic 2026): fanno da telecomando, la partita resta sul computer.
  //  Il computer apre una stanza (SGNet.ospita) col codice sulla TV; il telefono apre #gioco=tabellone&tv=CODICE, sceglie
  //  «Chi sei?» (vale l'ultimo) e manda solo le mosse: il dado al suo turno, i voti. Il computer manda a tutti una «foto»
  //  piccola (vm) e a uno solo i segreti (la parola di Paianty, la frase della Serenata). Chi non è collegato fa tutto dal PC.
  // =========================================================
  var RETE = null;   // { h, codice, vmTx, pr: {pid: testo del segreto mandato}, aperto }
  function indirizzoTel(c) { return location.origin + location.pathname.replace(/[^/]*$/, "") + "#gioco=" + ID + "&tv=" + c; }
  // 🎮 IL TELECOMANDO (28 dic 2026, il proprietario: «una persona da telefono entra e tira i dadi… il computer deve essere semplicemente di
  // sfondo»): UN telefono, non legato a chi gioca. S.com = { dev: il segno di quel telefono (per riconoscerlo quando rientra), from: il suo
  // collegamento adesso, null se non si sente }. Finché c'è, la TV non ha tasti (soloTv); un altro telefono può prenderlo quando vuole
  function soloTv() { return !!(RETE && S && S.com && !S.quiPc); }
  function dove(ic) { return soloTv() ? "dal telecomando, in «Shottini», toccate " + ic : "cliccate " + ic + " sotto il nome"; }
  function legato(pid) { return !!(RETE && S && S.tel && S.tel[pid]); }
  function pidDi(dev) { var t = (S && S.tel) || {}; for (var k in t) if (t[k] === dev) return k; return null; }
  function telefoniApri(mostra) {
    if (!RETE) {
      if (!window.SGNet || (SGNet.disponibile && !SGNet.disponibile())) { avviso("📵 Il collegamento non è disponibile"); return; }
      RETE = { h: null, codice: null, vmTx: "", pr: {}, aperto: false };
      var R = RETE;
      R.h = SGNet.ospita(ID, {
        onConnesso: function () { if (RETE === R) { mandaVm(true); disegna(); } },
        onMsg: function (from, m) { if (RETE === R) telMsg(from, m); },
        onAddio: function (from) { if (RETE !== R || !S || !S.tel) return; if (S.com && S.com.from === from) { S.com.from = null; mandaVm(true); disegna(); } var p = pidDi(from); if (p) { delete S.tel[p]; scriviL(K_SALVA, S); mandaVm(true); disegna(); } },
        onErrore: function () {}
      }, S.tvCodice ? { codice: S.tvCodice } : {});
      if (!R.h) { RETE = null; return; }
      R.codice = R.h.codice; S.tvCodice = R.codice; S.tel = S.tel || {};
      R.iv = setInterval(function () { if (RETE === R) mandaTasti(false); else clearInterval(R.iv); }, 500);
      scriviL(K_SALVA, S);
    }
    if (mostra !== false) RETE.aperto = true;
    disegna();
  }
  function telefoniChiudi() {
    if (!RETE) return;
    try { RETE.h.invia({ t: "vm", p: S && S.pid, chiuso: 1 }); } catch (e) {}
    try { RETE.h.chiudi(); } catch (e) {}
    clearInterval(RETE.iv);
    RETE = null; if (S) { S.tel = {}; S.tvCodice = null; S.com = null; }
  }
  function telMsg(from, m) {
    if (!m || !S) return;
    var tel = S.tel || (S.tel = {});
    function lega(id) {
      Object.keys(tel).forEach(function (k) { if (tel[k] === from) delete tel[k]; });   // (un telefono, un nome)
      tel[id] = from; scriviL(K_SALVA, S);
    }
    if (m.t === "join" || m.t === "sono") {
      if (S.com && m.dev && S.com.dev === m.dev) S.com.from = from;   // (il telecomando di prima che rientra)
      // «sono»: scelto in «Chi sei?» (vale l'ultimo); «join»: rientro (dopo il blocco dello schermo) solo se quel nome è libero o già suo
      if (m.p === S.pid && m.id && pById(m.id) && (m.t === "sono" || !tel[m.id] || tel[m.id] === from)) lega(m.id);
      RETE.pr = {}; RETE.comTx = ""; scriviL(K_SALVA, S); mandaVm(true); disegna(); return;
    }
    var com = !!(S.com && S.com.from === from), pid = pidDi(from);
    if (m.t === "prendi" && m.dev) {   // il telecomando lo prende chi vuole: vale l'ultimo
      S.com = { dev: String(m.dev).slice(0, 40), from: from }; S.quiPc = false; RETE.aperto = false; RETE.comTx = "";
      if (pid) delete tel[pid];
      scriviL(K_SALVA, S); mandaVm(true); disegna(); return;
    }
    if (m.t === "lascia" || (m.t === "molla" && com)) {
      if (pid) delete tel[pid];
      if (com) { S.com = null; RETE.aperto = true; }
      scriviL(K_SALVA, S); mandaVm(true); disegna(); return;
    }
    if (m.t === "tira") { if (S.fase === "tira" && !S.ruota && (com ? m.per : pid) === cur().id) fai({ t: "tira" }); return; }
    if (com && m.t === "clic") {   // un tasto della casella toccato sul telecomando: il PC lo tocca uguale (solo se è ancora quello)
      var tt = tastiTel(), q = tt.l[m.i];
      // (due tocchi in fila su un nome: il conto è già cambiato ma il tasto è lo stesso)
      if (q && (m.k === tt.k || (m.kk === tt.kk && /^(nome|meno)$/.test(q.g) && q.id === m.id))) tt.el[m.i].click();
      setTimeout(function () { mandaTasti(true); }, 60);
      return;
    }
    if (com && m.t === "az") { azione(m.a); return; }
    if (com && m.t === "vota" && m.da) {   // il telecomando che passa di mano: uno alla volta
      var cv = S.cas, sv = cv && sfidaCas(cv).s; if (!cv || cv.d.svelato || !pById(m.da) || legato(m.da) || (cv.d.voti && m.da in cv.d.voti)) return;
      if (sv.tipo === "democrazia" ? !cv.d.tema || [1, 2, null].indexOf(m.per) < 0 : sv.tipo !== "voto" || (m.per !== null && !pById(m.per))) return;
      fai({ t: "vota", da: m.da, per: m.per }); return;
    }
    if (!pid) return;
    if (m.t === "vota") {
      var c = S.cas; if (!c || c.d.svelato) return;
      var s = sfidaCas(c).s; if (s.tipo !== "voto" && s.tipo !== "democrazia") return;
      if (s.tipo === "democrazia" ? !c.d.tema || (m.per !== 1 && m.per !== 2) : !pById(m.per)) return;
      if (c.d.voti && pid in c.d.voti) return;   // (un voto solo)
      fai({ t: "vota", da: pid, per: m.per });
    }
  }
  // le mosse che il telecomando può mandare (solo queste, coi valori controllati)
  function azione(a) {
    if (!a || typeof a !== "object") return;
    var uno = a.n < 0 ? -1 : 1, id = a.id, c = S.cas;
    switch (a.t) {
      case "beve": return pById(id) && fai({ t: "beve", id: id, n: uno, grezzo: 1 });
      case "annulla": case "ruotaChiudi": case "finisci": case "riprendi": return fai({ t: a.t });
      case "ruota": return (S.fase === "tira" || S.fase === "casella") && fai({ t: "ruota", tipo: a.tipo === "shot" ? "shot" : "nomi" });
      case "penErr": return SBAGLIA[a.k] && fai({ t: "penErr", id: id, k: a.k, n: SBAGLIA[a.k] });
      case "penTogli": return PEN[a.k] && fai({ t: "penTogli", id: id, k: a.k });
      case "mano": case "sbagliaNome": case "lascia": return fai({ t: a.t, id: id, chi: a.chi });
      case "fantasma": return fai({ t: "fantasma", id: id, chi: a.chi, torna: !!a.torna });
      case "zoom": case "suoni": return fai({ t: a.t });
      case "anti": return fai({ t: "anti", id: id, dim: 1 });
      case "sposta": return S.fase === "tira" && fai({ t: "sposta", id: id, d: uno });
      case "togli": return fai({ t: "togli", id: id });
      case "aggiungi": return fai({ t: "aggiungi", nome: String(a.nome || "") });
      case "nomignolo": return c && c.d.fermo && fai({ t: "nomignolo", testo: String(a.testo || "") });
    }
  }
  // la parola di Paianty e la frase della Serenata: sul telefono di chi la deve vedere, se no sul telecomando che si passa
  function segretoCom() {
    var c = S.cas; if (!c || S.fase !== "casella") return null;
    var s = sfidaCas(c).s, id = s.tipo === "paianty" && c.d.parola ? c.chi : s.tipo === "serenata" && c.d.giro && RETE.serenata === c.kk ? c.d.giro.voci[c.d.giro.v] : null;
    if (!id || legato(id) || c.d.esito) return null;
    return { chi: id, tit: s.tipo === "paianty" ? "🎨 La parola da disegnare" : "🤫 La frase da dire a " + nome(c.chi), testo: s.tipo === "paianty" ? c.d.parola : c.d.frase };
  }
  function segretoPer(pid) {
    var c = S.cas; if (!c || S.fase !== "casella") return null;
    var s = sfidaCas(c).s;
    if (s.tipo === "paianty" && c.chi === pid && c.d.parola) return { tit: "🎨 La parola da disegnare sul foglio", testo: c.d.parola };
    if (s.tipo === "serenata" && c.d.giro && c.d.frase && RETE && RETE.serenata === c.kk && c.d.giro.voci[c.d.giro.v] === pid) return { tit: "🤫 La frase da dire a " + nome(c.chi), testo: c.d.frase };
    return null;
  }
  function mandaVm(forza) {
    if (!RETE || !RETE.h || !S) return;
    var c = S.cas, cas = null;
    if (c && S.fase === "casella") {
      var sf = sfidaCas(c), s = sf.s, v = null;
      if ((s.tipo === "voto" || s.tipo === "democrazia") && c.d) {
        var demo = s.tipo === "democrazia";
        v = c.d.svelato ? { fatto: 1 } : { demo: demo ? 1 : 0, tema: demo && c.d.tema ? c.d.tema[0] : null, opz: demo && c.d.tema ? [c.d.tema[1], c.d.tema[2]] : null, votati: Object.keys(c.d.voti || {}) };
      }
      cas = { n: c.n, k: c.kk, tit: s.titolo, ico: s.icona, chi: c.chi, voto: v };
      if (s.tipo === "nomignolo" && c.d.fermo && !c.d.nomignolo) cas.nomig = c.d.nr.voci[c.d.nr.v];
    }
    var vm = { t: "vm", p: S.pid, f: S.fase, turno: S.turno, arr: S.arrivato || null, tel: S.tel || {}, cas: cas, com: S.com ? S.com.from || "via" : null, ruota: S.ruota ? 1 : 0, ann: S.log.length ? 1 : 0, passi: passi(), zm: zoomSu() ? 1 : 0,
      players: S.players.map(function (p) { return { id: p.id, nome: p.nome, gt: p.gt, pos: p.pos, shot: p.shot, pen: p.pen.map(function (x) { return { k: x.k, con: x.con, usi: x.usi, nome: x.nome, r: giriPen(p, x) }; }), jo: p.jolly || 0, an: p.anti || 0 }; }), dim: dimVale() ? { id: S.dim.id, n: S.dim.n } : 0, mu: S.muto ? 1 : 0, st: statiConto() };
    var tx = JSON.stringify(vm);
    if (forza || tx !== RETE.vmTx) { RETE.vmTx = tx; RETE.h.invia(vm); }
    // i segreti: a uno solo (anche «niente» quando finisce, così il telefono lo toglie)
    Object.keys(S.tel || {}).forEach(function (pid) {
      var sg = segretoPer(pid), st = JSON.stringify(sg);
      if (!forza && RETE.pr[pid] === st) return;
      RETE.pr[pid] = st;
      RETE.h.inviaA(S.tel[pid], { t: "priv", a: S.tel[pid], p: S.pid, s: sg });
    });
    mandaTasti(forza);
  }
  // 🎮 i tasti della schermata per il telecomando: quelli che sul PC si toccano col mouse (casella aperta, ruota del lato),
  // con un numero; il telefono rimanda il numero e il PC tocca proprio quel tasto. MAI i segreti: niente «tieni premuto»
  // (parola di Paianty, frase della Serenata), niente voti per gli altri (data-tel="no"), niente gioco delle rime.
  function tastiTel() {
    var el_ = [], l = [], zone = [], conf = document.querySelector(".conferma-sfondo"), rime = RIME_IN && document.querySelector(".rime-scena");
    if (!UI && !rime && !conf) return { el: el_, l: l, k: "", kk: 0 };
    if (!S) return { el: el_, l: l, k: "", kk: 0 };
    if (!conf && !rime && giraRuota()) return { el: el_, l: l, k: "", kk: 0, gira: 1 };   // (mentre la ruota gira: niente tasti e niente esito, così non si salta e non si sa prima)
    if (conf) zone.push(conf);   // (una domanda sullo schermo: si risponde dal telefono)
    else if (rime) zone.push(rime);
    else if (UI.velo.classList.contains("su")) zone.push(UI.velo);
    else if (S.fase === "casella" && UI.carta.classList.contains("su")) zone.push(UI.carta);
    var scelta = UI && (UI.carta.querySelector(".tabellone-arg") || (S.cas && sfidaCas(S.cas).s.tipo === "mani" && !S.cas.d.avv));   // (mentre si sceglie l'argomento, il tema o chi si sfida: niente «Chi beve?», come sul telefono)
    var antiW = UI && UI.carta.querySelector(".tabellone-anti-w");   // (💥 mentre si sceglie chi beve il doppio: solo i nomi e «Non adesso»)
    var argW = UI && UI.carta.querySelector(".tabellone-arg");
    zone.forEach(function (z) {
      [].forEach.call(z.querySelectorAll("button, [role=button]"), function (b) {
        if (antiW && z === UI.carta && !antiW.contains(b)) return;
        if (b.disabled || b.closest("[data-tel=no], .tabellone-segreto, .tabellone-regola-v") || b.classList.contains("tabellone-regola-b")) return;
        if ((rime || conf) && !b.offsetParent) return;
        if (scelta && b.closest(".tabellone-preset, .tabellone-tessere")) return;
        if (argW && b.classList.contains("tabellone-pill")) return;   // (Totynema e Anti-Totynema tornano appena scelto l'argomento: con tutti gli argomenti sul telefono non ci stanno)
        var g = "tasto", tx = (b.textContent || "").replace(/\s+/g, " ").trim(), al = b.getAttribute("aria-label") || "";
        if (b.classList.contains("tabellone-tes")) { g = "nome"; var tn = b.querySelector(".tabellone-tnome"), tc = b.querySelector(".tabellone-tn"); tx = (tn ? tn.textContent : tx) + " +1" + (tc ? " · 🥃" + tc.textContent : ""); }
        else if (b.classList.contains("tabellone-meno") || b.classList.contains("tabellone-nb-meno")) { g = "meno"; tx = "−"; }
        else if (b.closest(".tabellone-arg")) g = "corto";   // (argomenti e temi: tanti, corti, in griglia fitta)
        else if (b.classList.contains("tabellone-nb")) { g = "nome"; tx = tx.replace(/−$/, "").trim(); }
        else if (b.classList.contains("tabellone-avanti")) g = "avanti";
        else if (b.classList.contains("tabellone-annulla")) g = "piccolo";
        else if (b.classList.contains("forte") || b.classList.contains("tabellone-p") || b.classList.contains("btn-primario")) g = "forte";
        if (rime && al) tx = al === "Esci" ? "🚪 Lascia il giro" : tx + " " + al;
        else if (al === "Chiudi" && !tx) tx = "✕ Chiudi";
        el_.push(b); l.push({ tx: tx.slice(0, 120), g: g, s: b.classList.contains("scelto") ? 1 : 0, id: g === "nome" || g === "meno" ? g + "|" + (g === "meno" ? al || (b.parentNode.textContent || "") : tx).replace(/( · )?🥃.*$| beve \d+$/, "") : undefined });
      });
    });
    var kk = S.cas ? S.cas.kk : 0;
    return { el: el_, l: l, kk: kk, q: conf || rime ? 1 : 0, k: S.k + "|" + (S.cas ? kk + "." + S.cas.rev : "") + "|" + l.map(function (x) { return x.tx; }).join("¦") };
  }
  function giraRuota() { return !!(UI && UI.gira && document.body.contains(UI.gira) && (UI.velo.contains(UI.gira) || !UI.velo.classList.contains("su"))); }
  // quello che è uscito, scritto anche sul telecomando (è già sulla TV: solo a ruota ferma, a colpo fatto, a carte girate)
  function esitoTv() {
    if (!UI || giraRuota() || RIME_IN) return null;
    var z = UI.velo.classList.contains("su") ? UI.velo : S.fase === "casella" ? UI.carta : null; if (!z || S.fase === "fine") return null;
    var n = z.querySelector(".tabellone-anti-w > .tabellone-grande") || z.querySelector(".tabellone-velo-box > .tabellone-grande, .tabellone-dopo-ruota .tabellone-grande, .tabellone-tamb-l .tabellone-grande, .tabellone-sv-ora, .tabellone-napoli + .tabellone-grande, .tabellone-mazzo-fatto");
    return n && n.textContent && n.textContent !== "…" ? n.textContent : null;
  }
  function mandaTasti(forza) {
    if (!RETE || !RETE.h || !S || !S.com || !S.com.from) return;
    var tt = tastiTel(), m = { t: "com", a: S.com.from, p: S.pid, f: S.fase, q: tt.q || 0, k: tt.k, kk: tt.kk, l: tt.l, gira: tt.gira || 0, es: esitoTv(), sg: segretoCom() }, tx = JSON.stringify(m);
    if (!forza && tx === RETE.comTx) return;
    RETE.comTx = tx; RETE.h.inviaA(S.com.from, m);
  }
  // ---- ▦ il QR del pannello dei telefoni: un generatore piccolo, tutto qui (niente librerie da scaricare).
  //      Modo «byte», correzione M (regge riflessi e TV lontane), versioni 1-9 (fino a 180 lettere), maschera col punteggio più basso.
  function qrModuli(testo) {
    var by = []; unescape(encodeURIComponent(testo)).split("").forEach(function (ch) { by.push(ch.charCodeAt(0)); });
    var ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22], BLK = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5];
    function grezzi(v) { var r = (16 * v + 128) * v + 64; if (v >= 2) { var na = Math.floor(v / 7) + 2; r -= (25 * na - 10) * na - 55; if (v >= 7) r -= 36; } return r; }
    function dati(v) { return Math.floor(grezzi(v) / 8) - ECC[v] * BLK[v]; }
    var ver = 1; while (ver <= 9 && dati(ver) * 8 < 4 + 8 + by.length * 8) ver++;
    if (ver > 9) return null;
    // i bit: modo 0100, lunghezza, i byte, chiusura, riempitivo
    var bit = [];
    function metti(x, n) { for (var i = n - 1; i >= 0; i--) bit.push((x >>> i) & 1); }
    metti(4, 4); metti(by.length, 8); by.forEach(function (b) { metti(b, 8); });
    var cap = dati(ver) * 8;
    metti(0, Math.min(4, cap - bit.length)); metti(0, (8 - bit.length % 8) % 8);
    for (var pad = 0xEC; bit.length < cap; pad ^= 0xEC ^ 0x11) metti(pad, 8);
    var cw = []; for (var i = 0; i < bit.length; i += 8) { var x = 0; for (var j = 0; j < 8; j++) x = (x << 1) | bit[i + j]; cw.push(x); }
    // Reed-Solomon e blocchi intrecciati
    function mul(a, b) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((b >>> i) & 1) * a; } return z; }
    var gr = ECC[ver], div = []; for (i = 0; i < gr; i++) div.push(0); div[gr - 1] = 1;
    for (var ii = 0, rad = 1; ii < gr; ii++) { for (j = 0; j < gr; j++) { div[j] = mul(div[j], rad); if (j + 1 < gr) div[j] ^= div[j + 1]; } rad = mul(rad, 2); }
    function resto(d) { var r = div.map(function () { return 0; }); d.forEach(function (b) { var f = b ^ r.shift(); r.push(0); for (var k = 0; k < gr; k++) r[k] ^= mul(div[k], f); }); return r; }
    var nb = BLK[ver], tot = Math.floor(grezzi(ver) / 8), corti = nb - tot % nb, lc = Math.floor(tot / nb), blocchi = [], k = 0;
    for (i = 0; i < nb; i++) { var d = cw.slice(k, k + lc - gr + (i < corti ? 0 : 1)); k += d.length; var e = resto(d); if (i < corti) d.push(0); blocchi.push(d.concat(e)); }
    var fin = []; for (i = 0; i < blocchi[0].length; i++) for (j = 0; j < nb; j++) if (i !== lc - gr || j >= corti) fin.push(blocchi[j][i]);
    // la griglia
    var n = ver * 4 + 17, M = [], F = [];
    for (i = 0; i < n; i++) { M.push([]); F.push([]); for (j = 0; j < n; j++) { M[i].push(false); F[i].push(false); } }
    function set(x, y, v) { M[y][x] = !!v; F[y][x] = true; }
    for (i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(function (c) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) { var xx = c[0] + dx, yy = c[1] + dy, di = Math.max(Math.abs(dx), Math.abs(dy)); if (xx >= 0 && xx < n && yy >= 0 && yy < n) set(xx, yy, di !== 2 && di !== 4); }
    });
    if (ver > 1) {
      var na = Math.floor(ver / 7) + 2, passo = Math.ceil((ver * 4 + 4) / (na * 2 - 2)) * 2, pos = [6];
      for (var p = n - 7; pos.length < na; p -= passo) pos.splice(1, 0, p);
      pos.forEach(function (a, ia) { pos.forEach(function (b, ib) {
        if ((ia === 0 && ib === 0) || (ia === 0 && ib === na - 1) || (ia === na - 1 && ib === 0)) return;
        for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }); });
    }
    function formato(mk) {
      var dd = mk, r = dd; for (var i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);   // (correzione M = 00)
      var b = ((dd << 10) | r) ^ 0x5412, g = function (i) { return (b >>> i) & 1; };
      for (i = 0; i <= 5; i++) set(8, i, g(i));
      set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
      for (i = 9; i < 15; i++) set(14 - i, 8, g(i));
      for (i = 0; i < 8; i++) set(n - 1 - i, 8, g(i));
      for (i = 8; i < 15; i++) set(8, n - 15 + i, g(i));
      set(8, n - 8, 1);
    }
    formato(0);
    if (ver >= 7) {
      var rv = ver; for (i = 0; i < 12; i++) rv = (rv << 1) ^ ((rv >>> 11) * 0x1F25);
      var bv = (ver << 12) | rv;
      for (i = 0; i < 18; i++) { var bb = (bv >>> i) & 1, a1 = n - 11 + i % 3, b1 = Math.floor(i / 3); set(a1, b1, bb); set(b1, a1, bb); }
    }
    // i dati, a zig-zag
    var q = 0;
    for (var dx2 = n - 1; dx2 >= 1; dx2 -= 2) {
      if (dx2 === 6) dx2 = 5;
      for (var vv = 0; vv < n; vv++) for (j = 0; j < 2; j++) {
        var xq = dx2 - j, su = ((dx2 + 1) & 2) === 0, yq = su ? n - 1 - vv : vv;
        if (!F[yq][xq] && q < fin.length * 8) { M[yq][xq] = ((fin[q >>> 3] >>> (7 - (q & 7))) & 1) === 1; q++; }
      }
    }
    var MASCHERE = [function (x, y) { return (x + y) % 2 === 0; }, function (x, y) { return y % 2 === 0; }, function (x) { return x % 3 === 0; }, function (x, y) { return (x + y) % 3 === 0; },
      function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; }, function (x, y) { return x * y % 2 + x * y % 3 === 0; },
      function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }];
    function applica(mk) { for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (!F[y][x] && MASCHERE[mk](x, y)) M[y][x] = !M[y][x]; }
    function punteggio() {
      var pt = 0, neri = 0, x, y;
      for (var verso = 0; verso < 2; verso++) for (y = 0; y < n; y++) { var corsa = 0, prec = null; for (x = 0; x < n; x++) { var c = verso ? M[x][y] : M[y][x]; if (c === prec) { corsa++; if (corsa === 5) pt += 3; else if (corsa > 5) pt++; } else { corsa = 1; prec = c; } } }
      for (y = 0; y < n - 1; y++) for (x = 0; x < n - 1; x++) { var c0 = M[y][x]; if (c0 === M[y][x + 1] && c0 === M[y + 1][x] && c0 === M[y + 1][x + 1]) pt += 3; }
      for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (M[y][x]) neri++;
      return pt + Math.floor(Math.abs(neri * 20 - n * n * 10) / (n * n)) * 10;
    }
    var meglio = 0, minimo = Infinity;
    for (var mk = 0; mk < 8; mk++) { applica(mk); formato(mk); var s = punteggio(); if (s < minimo) { minimo = s; meglio = mk; } applica(mk); }
    applica(meglio); formato(meglio);
    return M;
  }
  function qrSvg(testo) {
    var M = qrModuli(testo); if (!M) return null;
    var n = M.length, b = 4, d = "";
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (M[y][x]) d += "M" + (x + b) + " " + (y + b) + "h1v1h-1z";
    var NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), r = document.createElementNS(NS, "rect"), p = document.createElementNS(NS, "path");
    s.setAttribute("viewBox", "0 0 " + (n + 2 * b) + " " + (n + 2 * b)); s.setAttribute("shape-rendering", "crispEdges"); s.setAttribute("class", "tabellone-qr");
    s.setAttribute("role", "img"); s.setAttribute("aria-label", "QR per collegare il telefono"); s.setAttribute("data-testo", testo);
    r.setAttribute("width", "100%"); r.setAttribute("height", "100%"); r.setAttribute("fill", "#fff");
    p.setAttribute("d", d); p.setAttribute("fill", "#000");
    s.appendChild(r); s.appendChild(p);
    return s;
  }
  // il riquadro «📱 Telefoni» sul PC: il codice grande, l'indirizzo, chi è collegato
  function telefoniRiquadro() {
    if (!UI) return;
    var aperto = RETE && RETE.aperto;
    if (!UI.telBox) { UI.telBox = el("div", { class: "tabellone-telbox" }); UI.s.querySelector(".tabellone-scena").appendChild(UI.telBox); }
    UI.telBox.classList.toggle("su", !!aperto);
    if (!aperto) { UI.telKey = null; return; }
    var key = RETE.codice + "|" + JSON.stringify(S.tel || {}) + "|" + S.players.length + "|" + JSON.stringify(S.com || 0);
    if (key === UI.telKey) return; UI.telKey = key;
    svuota(UI.telBox);
    var lista = el("div", { class: "tabellone-tel-lista" });
    S.players.filter(function (p) { return legato(p.id); }).forEach(function (p) { lista.appendChild(el("div", { class: "tabellone-tel-p" + (legato(p.id) ? " si" : "") }, [disco(p.gt, 30), el("b", { text: p.nome }), el("span", { text: "📱 vota dal suo" })])); });
    var ind = indirizzoTel(RETE.codice), qr = qrSvg(ind);
    UI.telBox.appendChild(el("div", { class: "tabellone-tel-card" }, [
      el("div", { class: "tabellone-tel-qrcol" }, [
        qr || el("div", { class: "tabellone-tel-cod" }, [el("b", { text: RETE.codice })]),
        el("div", { class: "tabellone-tel-ind", text: ind.replace(/^https?:\/\//, "") }),
        el("div", { class: "tabellone-tel-cod" }, [el("small", { text: "Codice" }), el("b", { text: RETE.codice })])
      ]),
      el("div", { class: "tabellone-tel-dx" }, [
      el("h2", { text: "🎮 Il telefono è il telecomando" }),
      el("p", { class: "tabellone-tel-passi", text: "Inquadrate il QR con la fotocamera del telefono e toccate «Prendi il telecomando»." }),
      el("p", { class: "tabellone-c-nota", text: S.com ? (S.com.from ? "✅ Il telecomando è collegato. Un altro telefono può prenderlo quando vuole." : "📵 Il telecomando non si sente: riaccendete quel telefono, o inquadrate il QR con un altro.") : "Basta un telefono solo: da lì si tira il dado, si sceglie e si contano gli shottini di tutti." }),
      lista,
      el("div", { class: "tabellone-riga-t" }, [
        chiudiEt(tasto(S.com ? "✅ Fatto" : "🖥️ Gioca dal computer", function () { RETE.aperto = false; disegna(); }, "forte")),
        !S.com && !Object.keys(S.tel || {}).length ? null : tasto("📵 Scollega tutti i telefoni", function () { TV.conferma("Scollegare i telefoni?", "Si continua tutto dal computer.", "Scollega", function () { telefoniChiudi(); scriviL(K_SALVA, S); disegna(); }); })
      ])
      ])
    ]));
  }


  // =========================================================
  //  IL DISEGNO (una volta la schermata, poi solo i pezzi che cambiano)
  // =========================================================
  var UI = null;
  function img() { return polpo() ? null : IMMAGINE; }
  // 🐙 IL POLPO: le misure sono su un foglio 1420x1050. Lo sfondo è il disegno di Gemini quando c'è (POLPO_IMG), se no il polpo semplice
  // disegnato qui sotto; le caselle ci vanno sopra, tonde, con le immagini di Gemini (il foglio caselle5.webp) o la faccina
  var POLPO_IMG = "carte/tabellone/polpo1.webp", PW = 1420, PH = 1050, RCAS = 48;
  var TENT = [[1235, 425], [1336, 464], [1344, 365], [1344, 261], [1327, 158], [1254, 82], [1152, 72], [1052, 105], [1023, 205]];   // (quello in alto a destra, dalla punta; gli altri tre sono allo specchio)
  var DISEGNI = "casa compagno president toty ruota somma rima promett mimmedesimo flautaro talpa serenata bimbum miguardi prove sottrazione paccr democrazia mezzostack balzamo retegui voto leftright fantastici bollito mano baka tell roulette nomignolo cartabassa daltony antitoty".split(" ");   // (il foglio caselle5.webp: 5 per fila, 7 file, tutte di Gemini dal 31 dic 2026)
  var CORTI = { president: "President", flautaro: "Flautaro", ruota: "Ruota", paccr: "O'paccr", mezzostack: "7 e mezzo", compagno: "Compagno", toty: "Totynema", antitoty: "Anti-Toty", somma: "Somma", sottrazione: "Not stonks", mano: "Mano de Dios", balzamo: "Balzamo", rima: "Rima Sosa", bollito: "Arrivo", talpa: "La Talpa", bimbum: "Bim Bum", prove: "Le prove", retegui: "Retegui", voto: "Voto segreto", fantastici: "Fantastici 4", roulette: "Roulette", cartabassa: "Carta bassa", tell: "Tell" };
  var FAM = { casa: "mini", miguardi: "mini", leftright: "mini", democrazia: "mini", voto: "mini", fantastici: "mini", cartabassa: "mini", 
    mimmedesimo: "parole", flautaro: "parole", balzamo: "parole", mano: "parole", nomignolo: "parole", baka: "parole", rima: "parole", compagno: "parole", somma: "sfida", sottrazione: "sfida" };
  function braccio(k) { return TENT.map(function (p) { return [k > 1 ? PW - p[0] : p[0], k === 1 || k === 2 ? PH - p[1] : p[1]]; }); }   // 0 alto destra, 1 basso destra, 2 basso sinistra, 3 alto sinistra
  // 🧭 la strada si legge a colpo d'occhio: ogni tentacolo ha il SUO colore, lo stesso per il VIA, le frecce del tentacolo, la freccia
  // grande che dal giro grande porta alle caselle interne e quella che da lì porta al centro (31 dic 2026)
  var COLB = ["#ffd24a", "#4fd8ff", "#5df08f", "#ff8ac4"];
  function giroP(R, n, da) { var o = []; for (var j = 0; j < n; j++) { var a = (da + 360 / n * j) * Math.PI / 180; o.push([PW / 2 + R * Math.cos(a), PH / 2 + R * Math.sin(a)]); } return o; }
  // 🐍 la strada unica: una serpentina di sei file unite da curve larghe, le caselle tutte alla stessa distanza lungo la linea
  var RSTR = 55, COLV = ["#ffd24a", "#4fd8ff"], SX = 144, DX = 1276, SY = 92, PF = 172;   // (COLV: il colore di chi scende e di chi sale)
  function serpe(d) {   // il punto a distanza d dal capo di sopra
    var R = PF / 2, C = Math.PI * R;
    for (var f = 0; f < 6; f++) {
      var y = SY + PF * f, vd = f % 2 ? -1 : 1, da = f % 2 ? DX : f ? SX : 78, a = f % 2 ? (f === 5 ? 78 : SX) : DX, L = Math.abs(a - da);
      if (d <= L || f === 5) return [da + vd * d, y]; d -= L;
      if (d <= C) { var g = d / R; return [a + vd * Math.sin(g) * R, y + R - Math.cos(g) * R]; } d -= C;
    }
  }
  function serpeLunga() { return 2 * (DX - 78) + 4 * (DX - SX) + 5 * Math.PI * PF / 2; }
  var POSTI = null, POSTI_K = "";
  function posti() {   // [x, y, raggio] di ogni casella vera
    var o = {}, k, n = strada() ? mazzo().strada.length : 0;
    if (POSTI && POSTI_K === "k" + n) return POSTI; POSTI_K = "k" + n;
    if (n) {
      var Lu = serpeLunga(), capo = 140, q0;
      if (n === 60) {   // sei righe, e una casella nel mezzo di ogni curva: così nessun nome finisce sulla casella dopo
        k = 0; [9, 9, 9, 10, 9, 9].forEach(function (m, r) {
          var y = SY + r * PF, a = r === 0 || r === 5 ? 208 : m > 9 ? 176 : 185, b = m > 9 ? 1244 : 1235;
          for (var j = 0; j < m; j++) { var x = a + (b - a) * j / (m - 1); o[++k] = [r % 2 ? a + b - x : x, y, RSTR]; }
          if (r < 5) o[++k] = [r % 2 ? SX - PF / 2 : DX + PF / 2, y + PF / 2, RSTR];
        });
      } else for (k = 1; k <= n; k++) { q0 = serpe(capo + (Lu - capo * 2) / (n - 1) * (k - 1)); o[k] = [q0[0], q0[1], RSTR]; }
      q0 = serpe(0); o[201] = [q0[0], q0[1], 64]; q0 = serpe(Lu); o[202] = [q0[0], q0[1], 64];
      return (POSTI = o);
    }
    for (k = 0; k < BRACCI; k++) braccio(k).forEach(function (p, j) { o[j ? k * LB + j : 201 + k] = [p[0], p[1], RCAS]; });
    giroP(345, LC, -45).forEach(function (p, j) { o[101 + j] = [p[0], p[1], 50]; });
    giroP(213, LD, -45).forEach(function (p, j) { o[121 + j] = [p[0], p[1], 52]; });
    o[129] = [PW / 2, PH / 2, 112];
    return (POSTI = o);
  }
  function figura(k, cls) {   // il disegno tondo di una sfida
    var i = DISEGNI.indexOf(k), s = sfidaK(k) || mazzo().sfide.vuota;
    return el("span", { class: "tabellone-fig " + cls + (i < 0 ? " senza-foto" : ""), style: "--c:var(--n-" + (k === "bollito" ? "lampone" : FAM[k] || "carte") + ")" + (i < 0 ? "" : ";background-position:" + (i % 5) * 25 + "% " + Math.floor(i / 5) * 100 / 6 + "%"), text: i < 0 ? s.icona : "" });
  }
  function mappaStrada(box) {
    box.classList.add("polpo", "strada");
    var P = posti(), Lu = serpeLunga(), d = "", nomi = [];
    var sfondo = mazzo().sfondo; box.classList.toggle("senza-sfondo", !sfondo);   // (l'immagine di Gemini: nel mazzo, accanto ai nomi dei capi)
    if (sfondo) box.appendChild(el("img", { class: "tabellone-img", src: sfondo, alt: "" }));
    {
      for (var x = 0; x <= Lu; x += 12) { var q = serpe(x); d += (x ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }
      var st = el("div", { class: "tabellone-polpo-svg" }); st.innerHTML = "<svg viewBox='0 0 " + PW + " " + PH + "' width='100%' height='100%' fill='none' stroke-linejoin='round' stroke-linecap='round'><path d='" + d + "' stroke='#0a0d1a' stroke-width='92'/><path d='" + d + "' stroke='#4a2f80' stroke-width='80'/><path d='" + d + "' stroke='#6a47ad' stroke-width='5' stroke-dasharray='2 22'/></svg>"; box.appendChild(st);
    }
    Object.keys(P).forEach(function (n) {
      n = +n; if (n > 200) return;
      var p = P[n], sk = sfidaDi(n).k, f = figura(sk, "tabellone-u"), nm = CORTI[sk] || (sfidaK(sk) || {}).titolo || "";
      nomi.push(el("b", { class: "tabellone-nm" + (nm.length > 10 ? " lungo" : ""), text: nm, "data-n": n, style: "left:" + p[0] / PW * 100 + "%;top:" + (p[1] + p[2] + 4) / PH * 100 + "%" }));
      f.style.left = p[0] / PW * 100 + "%"; f.style.top = p[1] / PH * 100 + "%"; f.style.setProperty("--r", p[2]); f.setAttribute("data-n", n); box.appendChild(f);
    });
    nomi.forEach(function (x) { box.appendChild(x); });
  }
  function mappaPolpo(box) {
    if (strada()) return mappaStrada(box);
    box.classList.add("polpo");
    var o = "", a1 = giroP(345, LC, -45);
    function curva(v) { return v.map(function (p, j) { if (!j) return "M" + p[0] + " " + p[1]; var a = v[j - 2] || v[j - 1], b = v[j - 1], n = v[j + 1] || p; return "C" + [b[0] + (p[0] - a[0]) / 6, b[1] + (p[1] - a[1]) / 6, p[0] - (n[0] - b[0]) / 6, p[1] - (n[1] - b[1]) / 6, p[0], p[1]].map(function (x) { return x.toFixed(1); }).join(" "); }).join(""); }
    if (POLPO_IMG) box.appendChild(el("img", { class: "tabellone-img", src: POLPO_IMG, alt: "" }));
    else {
      for (var g = 0; g < 2; g++) for (var k = 0; k < BRACCI; k++) o += "<path d='" + curva(braccio(k).concat([a1[k * 5]])) + "' fill='none' stroke='" + (g ? "#5d3690" : "#3f2263") + "' stroke-width='" + (g ? 101 : 111) + "' stroke-linecap='round' stroke-linejoin='round'/>";
      o += "<circle cx='710' cy='525' r='411' fill='#3f2263'/><circle cx='710' cy='525' r='405' fill='#633a99'/>";
    }
    var P = posti(), sopra = "";
    function tra(q, w, lato) {   // la freccina nell'incavo tra due caselle vicine, dalla parte di fuori: non copre né i disegni né i nomi
      var dx = w[0] - q[0], dy = w[1] - q[1], l = Math.hypot(dx, dy), m = lato || 0;
      return "translate(" + ((q[0] + w[0]) / 2 + dy / l * m).toFixed(1) + " " + ((q[1] + w[1]) / 2 - dx / l * m).toFixed(1) + ") rotate(" + (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1) + ")";
    }
    function punta(q, w, lato, col, g) { return "<path fill='" + col + "' stroke='#0b0e1c' stroke-width='3' stroke-linejoin='round' paint-order='stroke' transform='" + tra(q, w, lato) + " scale(" + (g || 1) + ")' d='M-9-12L11 0L-9 12L-4 0Z'/>"; }
    function grande(q, w, col, k) {   // la freccia grande da una casella all'altra (o al centro)
      var dx = w[0] - q[0], dy = w[1] - q[1], l = Math.hypot(dx, dy), v = l - q[2] - w[2], h = v / 2 + 5;
      var mx = q[0] + dx / l * (q[2] + v / 2), my = q[1] + dy / l * (q[2] + v / 2);
      return "<g class='tabellone-porta' data-b='" + k + "' transform='translate(" + mx.toFixed(1) + " " + my.toFixed(1) + ") rotate(" + (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1) + ")'><path fill='" + col + "' stroke='#0b0e1c' stroke-width='5' stroke-linejoin='round' paint-order='stroke' d='M" + -h + "-13H" + (h - 28) + "V-29L" + h + " 0L" + (h - 28) + " 29V13H" + -h + "Z'/></g>";
    }
    for (var b = 0; b < BRACCI; b++) {
      for (var c = 0; c < LB; c++) sopra += punta(P[cellaA(b, c)], P[cellaA(b, c + 1)], b === 1 || b === 3 ? 31 : -31, COLB[b]);
      sopra += punta(P[cellaA(b, LB)], P[cellaA(b, LB + 1)], b % 2 ? 27 : -27, COLB[b], 1.15);   // (dal tentacolo al giro grande)
      var fg = LB + corpoL();
      sopra += grande(P[cellaA(b, fg)], P[cellaA(b, fg + 1)], COLB[b], b) + grande(P[cellaA(b, fg + LD)], P[129], COLB[b], b);
    }
    for (var g1 = 0; g1 < LC; g1++) sopra += punta(P[101 + g1], P[101 + (g1 + 1) % LC], 31, "#fff");
    for (var g2 = 0; g2 < LD; g2++) sopra += punta(P[121 + g2], P[121 + (g2 + 1) % LD], 8, "#fff", 1.25);
    var st = el("div", { class: "tabellone-polpo-svg" }); st.innerHTML = "<svg viewBox='0 0 " + PW + " " + PH + "' width='100%' height='100%'>" + o + "</svg>"; box.appendChild(st);
    var ult = 129, nomi = [];
    Object.keys(P).forEach(function (n) {
      n = +n; if (n > 200) return;
      var p = P[n], sk = n === ult ? "bollito" : sfidaDi(n).k, f = figura(sk, "tabellone-u"), nm = CORTI[sk] || (sfidaK(sk) || {}).titolo || "";
      nomi.push(el("b", { class: "tabellone-nm" + (nm.length > 10 ? " lungo" : ""), text: nm, "data-n": n, style: "left:" + p[0] / PW * 100 + "%;top:" + (p[1] + p[2]) / PH * 100 + "%" }));   // (il nome sulla casella: si capisce dal divano senza guardare l'elenco)
      f.style.left = p[0] / PW * 100 + "%"; f.style.top = p[1] / PH * 100 + "%"; f.style.setProperty("--r", p[2]); f.setAttribute("data-n", n); box.appendChild(f);
    });
    var fr = el("div", { class: "tabellone-polpo-svg" }); fr.innerHTML = "<svg viewBox='0 0 " + PW + " " + PH + "' width='100%' height='100%'>" + sopra + "</svg>"; box.appendChild(fr); UI.porte = fr;
    nomi.forEach(function (x) { box.appendChild(x); });   // (sopra a tutte le caselle: nessun nome coperto)
  }
  // la partenza di ognuno (il suo gettone in punta al tentacolo) e i numeri del dado sulle sei caselle davanti a chi tira
  function bandierine() {
    if (!UI.bandiere || !polpo()) return;
    var c = cur(), tira = S.fase === "tira" ? c.id + c.pos : "", k = tira + "|" + (c ? c.id : "") + "|" + S.players.map(function (p) { return p.id + p.via; }).join(); if (UI.bandiere._k === k) return; UI.bandiere._k = k;
    svuota(UI.bandiere); var P = posti();
    function su(q, cls, figli, r) { var n = el("div", { class: cls, style: "left:" + q[0] / PW * 100 + "%;top:" + q[1] / PH * 100 + "%" }, figli); n.style.setProperty("--r", r || q[2]); UI.bandiere.appendChild(n); }
    // (la strada unica: per chi tira un capo è la partenza e l'altro l'arrivo; il colore è di chi parte da lì)
    for (var b = 0; b < capi(); b++) { var ar = strada() && c && b !== (c.via ? 1 : 0); su(P[201 + b], "tabellone-via" + (strada() ? " capo" : "") + (ar ? " arr" : ""), [ar ? el("i", { text: "🏁" }) : null, strada() ? el("small", { text: ar ? "ARRIVO" : "VIA" }) : null, el("b", { text: strada() ? capo(b).nome : "VIA" })]); UI.bandiere.lastChild.style.borderColor = (strada() ? COLV : COLB)[b]; if (strada()) { UI.bandiere.lastChild.lastChild.style.background = COLV[b]; } }
    if (UI.porte) [].forEach.call(UI.porte.querySelectorAll(".tabellone-porta"), function (x) { x.classList.toggle("mia", !!c && +x.getAttribute("data-b") === (c.via || 0) % BRACCI); });   // (le frecce di chi tira si accendono)
    if (tira) for (var v = 1; v <= 6 && c.pos + v <= passi(); v++) {
      // (il numero sta di lato alla strada, verso l'alto: non copre il nome della casella accanto)
      var q0 = P[cella(c, c.pos + v)], qa = P[cella(c, c.pos + v - 1)], qb = P[cella(c, Math.min(passi(), c.pos + v + 1))], lx = qa[1] - qb[1], ly = qb[0] - qa[0], ll = Math.hypot(lx, ly) || 1; if (ly > 0) { lx = -lx; ly = -ly; } if (strada() && q0[0] + lx / ll * q0[2] < 40) { lx = -lx; ly = -ly; }   // (sulle curve a sinistra: dalla parte di dentro, se no esce)
     
      su(q0, "tabellone-davanti-n", [el("b", { text: String(v), style: "left:calc(50% + var(--u)*" + (lx / ll * q0[2] - 17).toFixed(1) + ");top:calc(50% + var(--u)*" + (ly / ll * q0[2] - 17).toFixed(1) + ")" })]);
    }
  }
  // «cosa c'è davanti»: le sei caselle che può prendere chi tira, col nome grande (dal divano i disegni del polpo sono piccoli)
  function davantiLista() {
    if (!UI.davanti) return;
    var c = cur(), k = S.fase === "tira" && polpo() ? c.id + "|" + c.pos : ""; if (UI.davanti._k === k) return; UI.davanti._k = k;
    svuota(UI.davanti); UI.davanti.classList.toggle("su", !!k); if (!k) return;
    for (var v = 1; v <= 6; v++) {
      var n = c.pos + v, sk = n >= passi() ? "bollito" : sfidaDi(cella(c, n)).k; if (n > passi()) break;
      UI.davanti.appendChild(el("div", { class: "tabellone-dv" }, [el("small", { text: String(v) }), figura(sk, "p"), el("b", { class: sk === "mimmedesimo" ? "stretto" : "", text: CORTI[sk] || (sfidaK(sk) || {}).titolo })]));
    }
  }
  function el(tag, a, figli) { return (TV || window.SGCuore).el(tag, a, figli); }
  function svuota(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function testo(n, tx) { tx = String(tx); if (n.textContent !== tx) n.textContent = tx; }
  function disco(g, px, cls) {
    var d = el("span", { class: "tabellone-disco" + (cls ? " " + cls : "") }), G = window.SGGettone;
    if (G && G.svg) d.innerHTML = G.svg(g, { quadrato: true, px: px }); else d.textContent = g.e || "🙂";
    return d;
  }
  // 🥃 il bicchierino degli shottini, disegnato (31 dic 2026: quello di Windows 11 sembra una cornice con una foto e nessuno lo leggeva)
  function bicchierino() {
    return el("i", { class: "tabellone-bicch", html: '<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M4 9.5h12l-1.3 10.2a1.6 1.6 0 0 1-1.6 1.4H6.9a1.6 1.6 0 0 1-1.6-1.4z" fill="#ffb02e"/><path d="M4 9.5h12l-.3 2.3H4.300z" fill="#ffe08a"/><path d="M2 2.500h16l-2.200 17.600a2.200 2.200 0 0 1-2.200 1.900H6.400a2.200 2.200 0 0 1-2.200-1.900z" fill="rgba(255,255,255,.14)" stroke="#fff" stroke-width="1.900" stroke-linejoin="round"/></svg>' });
  }
  function nome(id) { var p = pById(id) || (S.usciti || []).filter(function (x) { return x.id === id; })[0]; return p ? p.nome : "?"; }   // (chi se n'è andato: nelle scritte resta il nome)
  function sul(n) { return S.players.filter(function (p) { return p.pos === n; }); }

  function creaSchermo() {
    stile();
    var t = TV, s = t.schermata({}); s.classList.add("tabellone-piena");
    UI = { s: s, righe: {}, pedine: {}, tessere: {}, chiaveCarta: null, chiaveStriscia: null, giri: {}, timer: {}, int: [], camK: null, dadoK: null, ruotaK: null, fineK: null, gridoK: S.grido ? S.grido.k : 0 };
    // ---- il tabellone ----
    UI.tavola = el("div", { class: "tabellone-tavola" + (img() ? " con-immagine" : "") });
    UI.mappa = el("div", { class: "tabellone-mappa" }); UI.tavola.appendChild(UI.mappa);   // (tutto quello che lo zoom avvicina insieme: mappa, segni e pedine; il dado no)
    if (polpo()) { UI.tavola.classList.add("polpo"); mappaPolpo(UI.mappa); }
    else if (IMMAGINE) UI.mappa.appendChild(el("img", { class: "tabellone-img", src: IMMAGINE, alt: "" }));
    else percorsoProvvisorio(UI.mappa);
    UI.luce = el("i", { class: "tabellone-luce" }); UI.mappa.appendChild(UI.luce);
    UI.bandiere = el("div", { class: "tabellone-pedine" }); UI.mappa.appendChild(UI.bandiere);
    UI.pedLayer = el("div", { class: "tabellone-pedine", style: "z-index:2" }); UI.mappa.appendChild(UI.pedLayer);
    UI.dado = el("div", { class: "tabellone-dado" }); UI.tavola.appendChild(UI.dado);
    UI.carta = el("div", { class: "tabellone-carta" });
    UI.tav = el("div", { class: "tabellone-tav" }, [UI.tavola, UI.carta]);
    // ---- il lato: chi gioca, i conti, gli attrezzi ----
    var esci = el("button", { class: "tabellone-esci", "aria-label": "Esci", text: "‹", onclick: function () {
      TV.conferma("Uscire dalla partita?", "La partita resta salvata su questo computer: riaprendo Il Tabellone la riprendi.", "Esci", function () { if (RETE) { try { RETE.h.invia({ t: "vm", p: S.pid, chiuso: 1 }); RETE.h.chiudi(); } catch (e) {} RETE = null; } TV.esci(); });
    } });
    UI.turno = el("div", { class: "tabellone-turno" });
    UI.lista = el("div", { class: "tabellone-lista" }); UI.segn = el("div", { class: "tabellone-stati lato" });
    UI.tira = el("button", { class: "btn btn-primario tabellone-tira", onclick: function () { fai({ t: "tira" }); } });
    UI.annulla = el("button", { class: "tabellone-att", onclick: function () { fai({ t: "annulla" }); } }, [el("span", { text: "↶" }), el("small", { text: "Annulla l'ultimo" })]);
    UI.telTasto = el("span", { text: "📱" });
    var att = el("div", { class: "tabellone-attrezzi" }, [
      el("button", { class: "tabellone-att", onclick: function () { if (S.com && S.quiPc) { S.quiPc = false; scriviL(K_SALVA, S); return disegna(); } telefoniApri(); } }, [UI.telTasto, el("small", { text: "Telecomando" })]),
      el("button", { class: "tabellone-att", onclick: function () { fai({ t: "ruota", tipo: "nomi" }); } }, [el("span", { text: "🎡" }), el("small", { text: "Ruota dei nomi" })]),
      el("button", { class: "tabellone-att", onclick: function () { fai({ t: "ruota", tipo: "shot" }); } }, [el("span", { text: "🥃" }), el("small", { text: "Ruota degli shottini" })]),
      UI.annulla,
      el("button", { class: "tabellone-att tabellone-genteb", onclick: function (e) { menuGente(e.currentTarget); } }, [el("span", { text: "👥" }), el("small", { text: "Chi va, chi arriva" })]),
      el("button", { class: "tabellone-att tabellone-fine", onclick: function () {
        TV.conferma("Chiudiamo qui?", "La partita finisce adesso e vince chi è più avanti sul tabellone. A pari casella vince chi ci è arrivato prima.", "Chiudi", function () { fai({ t: "finisci" }); });
      } }, [el("span", { text: "🏁" }), el("small", { text: "Chiudiamo qui" })])
    ]);
    UI.tvPiede = el("div", { class: "tabellone-tvp" });
    UI.lato = el("div", { class: "tabellone-lato" }, [el("div", { class: "tabellone-testa" }, [esci, UI.turno, UI.zoomB = el("button", { class: "tabellone-esci tabellone-zoomb", "aria-label": "Zoom sulla pedina", text: "🔍", onclick: function () { fai({ t: "zoom" }); } }), UI.suoniB = el("button", { class: "tabellone-esci tabellone-suonib", "aria-label": "Suoni", text: "🔊", onclick: function () { fai({ t: "suoni" }); } })]), UI.lista, UI.segn, UI.davanti = el("div", { class: "tabellone-davanti" }), att, UI.tira, UI.tvPiede]);
    UI.velo = el("div", { class: "tabellone-velo" });   // ruote e classifica, sopra tutto
    UI.menu = el("div", { class: "tabellone-menu" });
    s._contenuto.appendChild(el("div", { class: "tabellone-scena" }, [UI.tav, UI.lato, UI.velo, UI.menu]));
    TV.mostra(s);
    // la tavola resta della forma dell'immagine e grande quanto lo spazio
    function misura() {
      if (!UI || !document.body.contains(UI.s)) return;
      var w = UI.tav.clientWidth, h = UI.tav.clientHeight; if (!w || !h) return;
      var RP = polpo() ? PW / PH : RAPPORTO, bw = w / h > RP ? h * RP : w, bh = bw / RP;
      UI.tavola.style.width = Math.floor(bw) + "px"; UI.tavola.style.height = Math.floor(bh) + "px";
      UI.tavola.style.setProperty("--u", bw / PW + "px");   // (un punto del foglio 1380x1000)
      UI.bw = bw; UI.bh = bh; camera(null); piazzaPedine(true);
    }
    UI.misura = misura;
    var mt = null; UI.scena = s._contenuto.querySelector(".tabellone-scena");
    UI.scena.addEventListener("mousemove", function () { UI.scena.classList.add("topo"); clearTimeout(mt); mt = setTimeout(function () { UI.scena.classList.remove("topo"); }, 3000); });   // (i tasti di riserva: solo muovendo il mouse)
    if (window.ResizeObserver) new ResizeObserver(function () { requestAnimationFrame(misura); }).observe(UI.tav);
    else window.addEventListener("resize", misura);
    document.addEventListener("pointerdown", function (e) { if (UI && UI.menu.classList.contains("su") && !UI.menu.contains(e.target)) UI.menu.classList.remove("su"); }, true);
    requestAnimationFrame(misura);
  }
  function percorsoProvvisorio(box) {
    var linea = "<svg class='tabellone-strada' viewBox='0 0 100 100' preserveAspectRatio='none'><polyline points='" +
      POSIZIONI.map(function (p) { return p[0] + "," + p[1]; }).join(" ") + "' /></svg>";
    var w = el("div", { class: "tabellone-strada-box" }); w.innerHTML = linea; box.appendChild(w);
    POSIZIONI.forEach(function (p, n) {
      var sf = n ? sfidaDi(n) : null;
      box.appendChild(el("div", { class: "tabellone-cas" + (n === 0 ? " via" : n === passi() ? " arrivo" : "") + (sf && sf.k === "vuota" ? " vuota" : ""), style: "left:" + p[0] + "%;top:" + p[1] + "%" }, [
        el("b", { text: n === 0 ? "VIA" : String(n) }), el("i", { text: n === 0 ? "🎲" : n === passi() ? "🏁" : sf.s.icona })
      ]));
    });
  }

  // (SPENTO dal 30 dic 2026: «serve solo la regola del parlare in rima, non serve il gioco»; nessuna sfida ha più il tipo «rima»)
  // 🎤 Rima Sosa → il gioco delle rime (14 dic 2026, il Cervello per il proprietario): «Apri il gioco delle rime» lo scarica in silenzio,
  // si sceglie la categoria con un tocco e parte un giro corto (8 barre, la base di partenza: 🌙 Trap, 75 rimbalzi) per chi è sulla casella;
  // finito (o uscito) si torna alla casella coi suoi tasti. Senza rete la casella resta com'era, con una riga che lo dice.
  var RIME_IN = false;   // (il giro delle rime è a schermo: disegna() non rifà la schermata, i telefoni ricevono lo stato lo stesso)
  var RIMA = null, RIME_BARRE = 8, RIME_BASE = "trap";
  function rimeTasti(RM, chi) {
    var g = window.SGCuore && SGCuore.giocoDa && SGCuore.giocoDa("rime");
    var box = el("div", { class: "tabellone-rime" });
    if (!g) return box;
    if (RM.giro) box.appendChild(nota(RM.giro === "finito" ? "🎤 Giro finito: com'è andata? Toccate qui sotto chi l'ha fatto male o si è rifiutato." : "🎤 Giro lasciato a metà: chi si è rifiutato beve 3."));
    if (RM.gioco === "carica") { box.appendChild(nota("⏳ Arriva il gioco delle rime…")); return box; }
    if (RM.gioco === "errore") box.appendChild(nota("📶 Il gioco delle rime non arriva (manca la rete?): fate la base battendo le mani sul tavolo."));
    if (RM.gioco === "categoria" && window.SGRime) {
      box.appendChild(nota("Le parole di " + chi.nome + ": quali?"));
      box.appendChild(riga(SGRime.categorie().map(function (ct) { return tasto(ct.nome, function () { rimeVia(RM, chi, ct.id); }, "num"); })));
      return box;
    }
    box.appendChild(tasto(RM.giro ? "🎤 Rifai il giro delle rime" : "🎤 Apri il gioco delle rime", function () {
      var cu = window.SGCuore, pronto = window.SGRime && (!cu.giocoPronto || cu.giocoPronto(g));
      if (pronto) { RM.gioco = "categoria"; UI.chiaveCarta = null; carta(); return; }
      RM.gioco = "carica"; UI.chiaveCarta = null; carta();
      var kk = RM.kk, fatto = function (ok) { if (RIMA !== RM || RM.kk !== kk || !UI) return; RM.gioco = ok && window.SGRime ? "categoria" : "errore"; UI.chiaveCarta = null; carta(); };
      (cu.scaricaGioco ? cu.scaricaGioco(g) : Promise.reject()).then(function () { fatto(true); }, function () { fatto(false); });
    }, "forte rime"));
    return box;
  }
  function rimeVia(RM, chi, cat) {
    RM.gioco = null; RIME_IN = true;
    try {
      SGRime.giro(TV, { barre: RIME_BARRE, base: RIME_BASE, categoria: cat, giocatori: [chi.nome], turno: RIME_BARRE, poi: function (e) {
        RM.giro = e && e.finito ? "finito" : "uscito"; RIME_IN = false;
        if (TV && S) { UI = null; disegna(); }
      } });
    } catch (er) { RM.gioco = "errore"; RIME_IN = false; UI = null; disegna(); }
  }
  function disegna() {
    if (!TV) return;
    if (RIME_IN) { if (RETE) mandaVm(); return; }
    if (!UI || !document.body.contains(UI.s)) creaSchermo();
    var p = cur();
    // ---- il turno e il tasto del dado ----
    testo(UI.turno, S.fase === "fine" ? "🏁 Partita finita" : "Tocca a " + p.nome);
    var zolla = !!penDi(p, "zolla");
    testo(UI.tira, zolla ? "🎲 Tira, " + p.nome + " (zolla: serve 5 o 6)" : "🎲 Tira il dado, " + p.nome);
    UI.tira.disabled = S.fase !== "tira";
    UI.tira.classList.toggle("spento", S.fase !== "tira");
    UI.annulla.disabled = !S.log.length;
    tvPiede();
    davantiLista();
    righe();
    cameraTurno();
    dadoECammino();
    piazzaPedine(false);
    carta();
    ruotaVelo();
    fineVelo(); gridoVelo(); aggiornaStato(); testo(UI.suoniB, S.muto ? "🔇" : "🔊");
    if (RETE) { telefoniRiquadro(); mandaVm(); } else if (UI.telBox) UI.telBox.classList.remove("su");
    testo(UI.telTasto, "📱");
  }

  // 💥 «X usa l'Anti-Totynema: Y beve il DOPPIO!», grande sopra tutto per tre secondi e mezzo
  function gridoVelo() {
    var g = S.grido; if (!g || UI.gridoK === g.k) return; UI.gridoK = g.k;
    var n = el("div", { class: "tabellone-grido" }, [el("div", {}, [el("i", { text: "💥" }), el("span", { text: g.a + " usa l'Anti-Totynema" }), el("b", { text: g.b + " beve il DOPPIO!" })])]);
    UI.scena.appendChild(n); suonoColpo("botto"); setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 3600);
  }
  // ---- chi gioca: gettone, nome, shottini, segni delle penitenze ----
  function righe() {
    UI.lista.classList.toggle("tanti", S.players.length > 8);
    Object.keys(UI.righe).forEach(function (id) { if (!pById(id)) { UI.lista.removeChild(UI.righe[id].box); delete UI.righe[id]; } });   // (chi se n'è andato)
    Object.keys(UI.pedine).forEach(function (id) { if (!pById(id)) { UI.pedLayer.removeChild(UI.pedine[id]); delete UI.pedine[id]; } });
    if (UI.cammina && !pById(UI.cammina.id)) UI.cammina = null;
    S.players.forEach(function (p, i) {
      var r = UI.righe[p.id];
      if (!r) {
        r = UI.righe[p.id] = { box: el("button", { class: "tabellone-riga", onclick: function () { menuGiocatore(p.id, r.box); } }), nome: el("span", { class: "tabellone-nome" }),
          segni: el("span", { class: "tabellone-segni" }), shot: el("span", { class: "tabellone-shot", title: "Shottini bevuti" }), shotN: el("b"), cas: el("span", { class: "tabellone-pos" }), kS: null };
        r.disco = disco(p.gt, 34); r.box.appendChild(r.disco);
        r.box.appendChild(el("span", { class: "tabellone-nomi" }, [r.nome, r.segni]));
        r.shot.appendChild(bicchierino()); r.shot.appendChild(r.shotN); if (strada()) { r.cas.style.color = COLV[p.via ? 1 : 0]; r.verso = p.via ? "▲ " : "▼ "; } r.box.appendChild(r.cas); r.box.appendChild(r.shot);
        UI.lista.appendChild(r.box);
      }
      testo(r.nome, p.nome + (legato(p.id) ? " 📱" : ""));
      testo(r.shotN, fmtN(p.shot));
      var vp = S.fase === "cammina" && S.cam && S.cam.id === p.id ? (UI.cammina && UI.cammina.id === p.id ? UI.cammina.ora : S.cam.da) : p.pos;   // (mentre cammina: dove è adesso, non dove arriva)
      testo(r.cas, vp >= passi() ? "🏁" : strada() ? r.verso + vp + "/" + passi() : polpo() ? (corpoL() > LC && vp > LB + LC && vp <= LB + corpoL() ? "2° giro · " : "") + vp + "/" + passi() : vp === 0 ? "VIA" : "n° " + vp);
      // i segni: si cliccano (T-Rex, terza persona, lingua: ha sbagliato; fantasma: chi ha parlato)
      var cps = coppieDi(p.id), kC = cps.map(function (c) { return c.a + ">" + c.b + ":" + c.col; }).join(",");
      var tent = S.players.filter(function (q) { var x = penDi(q, "tentacolo"); return x && x.con === p.id; });   // (🐙 a braccetto: il segno a tutti e due)
      var kS = tent.map(function (q) { return q.id; }).join() + "|" + p.pen.map(function (x) { return x.nome || ""; }).join() + "|" + p.pen.map(function (x) { return x.k; }).join(",") + "|" + (p.jolly || 0) + "|" + (p.cesarini || 0) + "|" + p.pen.map(function (x) { return (x.usi || "") + "." + giriPen(p, x); }).join() + "|" + (p.anti || 0) + "|" + kC;
      if (kS !== r.kS) {
        r.kS = kS; svuota(r.segni);
        p.pen.forEach(function (x) {
          if (x.k === "compagno") return;   // (i 🍻 vanno dopo, uno per coppia)
          var sp = el("span", { class: "tabellone-segno" + (SBAGLIA[x.k] || CHIEDE[x.k] ? " si" : ""), role: "button", text: PEN[x.k].icona + (x.usi ? "×" + x.usi : giriPen(p, x) || "") + (x.nome ? " " + x.nome : ""), style: x.nome ? "flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis" : null, title: PEN[x.k].nome });
          sp.addEventListener("click", function (e) { e.stopPropagation(); segnoClic(p.id, x.k, r.box); });
          r.segni.appendChild(sp);
        });
        tent.forEach(function (q) { r.segni.appendChild(el("span", { class: "tabellone-segno", text: "🐙", title: "A braccetto con " + q.nome })); });
        cps.forEach(function (c) {
          var sp = el("span", { class: "tabellone-segno coppia", text: PEN.compagno.icona + (function () { var pc = pById(c.a), xc = pc && penDi(pc, "compagno"); return xc ? giriPen(pc, xc) || "" : ""; })(), title: "Compagno di bevute con " + nome(c.a === p.id ? c.b : c.a) });
          sp.style.setProperty("--cp", colCoppia(c.col)); r.segni.appendChild(sp);
        });
        anelli(r.disco, cps);
        if (p.cesarini) r.segni.appendChild(el("span", { class: "tabellone-segno cesarini", text: "⏱️" + (p.cesarini > 1 ? "×" + p.cesarini : ""), title: "Ha ancora la sua Zona Cesarini" }));
        if (p.jolly) r.segni.appendChild(el("span", { class: "tabellone-segno", text: "🃏" + (p.jolly > 1 ? "×" + p.jolly : ""), title: "Totynema" }));
        if (p.anti) r.segni.appendChild(el("span", { class: "tabellone-segno", text: "💥" + (p.anti > 1 ? "×" + p.anti : ""), title: "Anti-Totynema" }));
        r.box.classList.toggle("molti", r.segni.childNodes.length > 2 || (r.segni.childNodes.length > 1 && p.pen.some(function (x) { return x.nome; })));
      }
      r.box.title = cps.filter(function (c) { return c.b === p.id; }).map(function (c) { return "Compagno di bevute con " + nome(c.a) + " · "; }).join("") + p.pen.map(function (x) { return PEN[x.k].nome + (x.con ? " con " + nome(x.con) : "") + (x.fino != null ? " (ancora " + giriPen(p, x) + " turn" + (giriPen(p, x) === 1 ? "o" : "i") + ")" : ""); }).join(" · ");
      r.box.classList.toggle("attivo", i === S.turno && S.fase !== "fine");
    });
    // il «+1» che salta fuori accanto a chi beve
    if (S.ultimo && S.ultimo.k !== UI.ultimoK) {
      UI.ultimoK = S.ultimo.k;
      S.ultimo.r.forEach(function (x) {
        var r = UI.righe[x[0]]; if (!r) return;
        var b = el("span", { class: "tabellone-piu" + (x[1] < 0 ? " meno" : ""), text: (x[1] > 0 ? "+" : "−") + Math.abs(x[1]) + (x[2] ? " 🍻" : "") });
        r.box.appendChild(b); setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 1300);
      });
    }
  }
  // cliccare il segno: chi sbaglia beve e la penitenza dura un turno in più (il fantasma: chi ha parlato)
  var SBAGLIA = { trex: 2, terza: 2, lingua: 2, baka: 1, rima: 1 };
  var CHIEDE = { fantasma: 1, mano: 1, nomignolo: 1, tentacolo: 1 };   // (il segno chiede un nome)
  function segnoClic(id, k, vicino) {
    if (SBAGLIA[k]) return fai({ t: "penErr", id: id, k: k, n: SBAGLIA[k] });
    if (!CHIEDE[k]) return menuGiocatore(id, vicino);
    var p = pById(id), m = UI.menu; svuota(m);
    if (k === "nomignolo" || k === "tentacolo") {
      var tc = penDi(p, k), chiS = k === "nomignolo" ? S.players.filter(function (q) { return q.id !== id; }) : [p, pById(tc.con)];
      m.appendChild(el("div", { class: "tabellone-menu-tit" }, [el("b", { text: k === "nomignolo" ? "🏷️ Chi non l'ha chiamato così? (beve 1)" : "🐙 Chi si è staccato? (beve 1)" })]));
      chiS.forEach(function (q) { m.appendChild(el("button", { class: "tabellone-voce", onclick: function () { m.classList.remove("su"); fai({ t: k === "nomignolo" ? "sbagliaNome" : "lascia", id: id, chi: q.id }); } }, [disco(q.gt, 22), el("span", { text: " " + q.nome })])); });
      return apriMenu(vicino);
    }
    if (k === "mano") {
      m.appendChild(el("div", { class: "tabellone-menu-tit" }, [el("b", { text: "✋🏼 Chi se n'è accorto per ultimo? (beve 1)" })]));
      S.players.forEach(function (q) { if (q.id !== id) m.appendChild(el("button", { class: "tabellone-voce", onclick: function () { m.classList.remove("su"); fai({ t: "mano", id: id, chi: q.id }); } }, [disco(q.gt, 22), el("span", { text: " " + q.nome })])); });
      return apriMenu(vicino);
    }
    m.appendChild(el("div", { class: "tabellone-menu-tit" }, [disco(p.gt, 26), el("b", { text: "👻 " + p.nome })]));
    function nomi(torna) {
      svuota(m);
      m.appendChild(el("div", { class: "tabellone-menu-tit" }, [el("b", { text: torna ? "Chi ha fatto parlare? (beve 1)" : "Chi gli ha parlato? (beve 1)" })]));
      S.players.forEach(function (q) { if (q.id !== id) m.appendChild(el("button", { class: "tabellone-voce", onclick: function () { m.classList.remove("su"); fai({ t: "fantasma", id: id, chi: q.id, torna: torna }); } }, [disco(q.gt, 22), el("span", { text: " " + q.nome })])); });
    }
    m.appendChild(el("button", { class: "tabellone-voce", text: "🗣️ Qualcuno gli ha parlato", onclick: function () { nomi(false); } }));
    m.appendChild(el("button", { class: "tabellone-voce", text: "👀 Ha fatto parlare qualcuno: torna visibile", onclick: function () { nomi(true); } }));
    apriMenu(vicino);
  }
  function apriMenu(vicino) {
    if (!UI.menu.querySelector(".tabellone-menu-x")) UI.menu.insertBefore(chiudiEt(el("button", { class: "tabellone-menu-x", text: "✕", onclick: function () { UI.menu.classList.remove("su"); } })), UI.menu.firstChild);
    var m = UI.menu, r = vicino.getBoundingClientRect(), sc = UI.s.getBoundingClientRect();
    m.style.top = Math.max(8, Math.min(r.top - sc.top, sc.height - 420)) + "px";
    m.style.right = (sc.right - r.left + 8) + "px"; m.style.left = "";
    if (telefono()) { m.style.left = "10px"; m.style.right = "10px"; }   // (📱 sul telefono il lato sta sotto: il menu al centro, intero)
    m.classList.add("su");
  }
  function menuGiocatore(id, vicino) {
    var p = pById(id), m = UI.menu; if (!p) return;
    svuota(m);
    function voce(tx, fn) { m.appendChild(el("button", { class: "tabellone-voce", text: tx, onclick: function () { m.classList.remove("su"); fn(); } })); }
    m.appendChild(el("div", { class: "tabellone-menu-tit" }, [disco(p.gt, 26), el("b", { text: p.nome })]));
    voce("🥃 +1 shottino", function () { fai({ t: "beve", id: id, n: 1, grezzo: 1 }); });
    voce("🥃 −1 shottino", function () { fai({ t: "beve", id: id, n: -1, grezzo: 1 }); });
    p.pen.forEach(function (x) {
      if (x.k === "terza") voce("🙋 Ha sbagliato: beve 2 e un giro in più", function () { fai({ t: "penErr", id: id, k: "terza", n: 2 }); });
      if (x.k === "lingua") voce("🌍 Ha parlato italiano: beve 2 e un giro in più", function () { fai({ t: "penErr", id: id, k: "lingua", n: 2 }); });
      if (x.k === "trex") voce("🦖 Ha staccato i gomiti: beve 2 e un turno in più", function () { fai({ t: "penErr", id: id, k: "trex", n: 2 }); });
      if (x.k === "baka") voce("🗯️ Non ha detto «baka»: beve 1 e un turno in più", function () { fai({ t: "penErr", id: id, k: "baka" }); });
      if (x.k === "rima") voce("🎤 Non ha fatto la rima: beve 1 e un turno in più", function () { fai({ t: "penErr", id: id, k: "rima" }); });
      if (x.k === "nomignolo" || x.k === "tentacolo") voce(PEN[x.k].icona + (x.k === "nomignolo" ? " Chi non l'ha chiamato così?" : " Chi si è staccato?"), function () { segnoClic(id, x.k, vicino); });
      if (x.k === "mano") voce("✋🏼 Mano alzata: chi è l'ultimo?", function () { segnoClic(id, "mano", vicino); });
      if (x.k === "fantasma") return voce("👻 Fantasma: chi ha parlato?", function () { segnoClic(id, "fantasma", vicino); });
      voce("✕ Togli «" + PEN[x.k].nome + "»", function () { fai({ t: "penTogli", id: id, k: x.k }); });
    });
    var dv = dimVale(); if (p.anti > 0 && dv && dv.id !== p.id) voce("💥 Anti-Totynema: " + nome(dv.id) + " beve il doppio", function () { fai({ t: "anti", id: p.id, dim: 1 }); });
    voceVia(p);
    voce("◀ Pedina indietro di 1", function () { fai({ t: "sposta", id: id, d: -1 }); });
    voce("Pedina avanti di 1 ▶", function () { fai({ t: "sposta", id: id, d: 1 }); });
    apriMenu(vicino);
  }

  // 👥 togliere chi se ne va e aggiungere chi arriva (28 dic 2026)
  function avviso(tx) { var C = window.SGCuore; if (C && C.pillola) C.pillola(tx); }
  function menuChiudi() { UI.menu.classList.remove("su"); }
  function voceVia(p) {
    if (S.players.length <= MIN || S.fase === "fine") return;
    UI.menu.appendChild(el("button", { class: "tabellone-voce via", "data-tel": "no", text: "👋 " + p.nome + " se ne va", onclick: function () {
      menuChiudi();
      TV.conferma("Togliere " + p.nome + " dalla partita?", "La sua pedina sparisce e il suo turno salta. Gli altri continuano da dove sono.", "Togli", function () { fai({ t: "togli", id: p.id }); });
    } }));
  }
  function menuGente(vicino) {
    var m = UI.menu; svuota(m);
    m.appendChild(el("div", { class: "tabellone-menu-tit" }, [el("b", { text: "👥 Chi gioca" })]));
    if (S.fase !== "fine" && S.players.length < MAX) {
      var campo = el("input", { type: "text", class: "tabellone-campo", maxlength: "14", placeholder: "Chi arriva? Il nome", "aria-label": "Il nome di chi arriva", autocomplete: "off" });
      var dentro = function () {
        var n = campo.value.trim(); if (!n) { campo.focus(); return; }
        if (S.players.some(function (p) { return p.nome.toLowerCase() === n.toLowerCase(); })) { avviso("C'è già " + n + ": serve un altro nome"); return; }
        m.classList.remove("su"); fai({ t: "aggiungi", nome: n }); avviso("👋 " + n + " entra in partita");
      };
      campo.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); dentro(); } });
      m.appendChild(el("div", { class: "tabellone-aggiungi" }, [campo, el("button", { class: "tabellone-voce", text: "＋ Aggiungi", onclick: dentro })]));
    }
    var g = el("div", { class: "tabellone-gente" });
    m.appendChild(g); var mm = UI.menu; UI.menu = g; S.players.forEach(voceVia); UI.menu = mm;
    apriMenu(vicino);
  }

  // l'anello (o i due anelli) del colore della coppia attorno a gettone e pedina
  function anelli(nodo, cps) {
    nodo.classList.toggle("coppia", cps.length > 0); nodo.classList.toggle("coppia2", cps.length > 1);
    if (cps[0]) nodo.style.setProperty("--cp1", colCoppia(cps[0].col)); else nodo.style.removeProperty("--cp1");
    if (cps[1]) nodo.style.setProperty("--cp2", colCoppia(cps[1].col)); else nodo.style.removeProperty("--cp2");
  }
  // ---- le pedine ----
  function xy(p, pos, i, n) {
    if (polpo()) {   // (in più d'uno: a cerchio attorno al centro della casella)
      var Q = posti()[cella(p, pos)], u = UI.bw / PW, rr = n > 1 ? Q[2] * .56 : 0, aa = i / n * Math.PI * 2 - Math.PI / 2;
      return [(Q[0] + Math.cos(aa) * rr) * u, (Q[1] - 8 + Math.sin(aa) * rr) * u];
    }
    var P = POSIZIONI[Math.max(0, Math.min(POSIZIONI.length - 1, pos))], x = P[0] / 100 * UI.bw, y = P[1] / 100 * UI.bh;
    if (n > 1) { var r = Math.min(UI.bw, UI.bh) * (IMMAGINE ? .045 : .035), a = (i / n) * Math.PI * 2 - Math.PI / 2; x += Math.cos(a) * r; y += Math.sin(a) * r; }
    return [x, y];
  }
  // 📺 la TV mentre comanda il telefono: niente tasti, in basso il QR piccolo (chiunque può prendere il telecomando) e se si sente
  function tvPiede() {
    var solo = soloTv(); UI.scena.classList.toggle("solo-tv", solo); if (!solo) return;
    var su = !!S.com.from, k = RETE.codice + su; if (UI.tvPiede._k === k) return; UI.tvPiede._k = k; svuota(UI.tvPiede);
    UI.tvPiede.classList.toggle("giu", !su);
    UI.tvPiede.appendChild(qrSvg(indirizzoTel(RETE.codice)) || el("b", { text: RETE.codice }));
    UI.tvPiede.appendChild(el("div", { class: "tabellone-tvp-t" }, [el("b", { text: su ? "🎮 Si gioca dal telefono" : "📵 Il telecomando non si sente" }), el("span", { text: su ? "Per passarlo: inquadra il QR" : "Riaccendi il telefono o inquadra il QR con un altro" }),
      el("button", { class: "tabellone-tvp-b", text: "🖥️ Comandi qui", onclick: function () { S.quiPc = true; scriviL(K_SALVA, S); disegna(); } })]));
  }
  // 🔍 LO ZOOM (31 dic 2026, il proprietario: «magari facendo uno zoom sul giocatore a cui tocca […] ma solo se sono cose molto leggere da fare»): si
  // muove UN livello solo (UI.mappa) con transform. Al turno si avvicina e torna largo, segue la pedina che cammina, sotto la carta della sfida
  // torna largo. ZOOM = false spegne tutto per sempre; dalla partita: 🔍 in alto o «Altro» sul telefono (S.noZoom). Se il computer non ce la fa
  // (meno di 20 fotogrammi al secondo in una camminata) si spegne da solo. I tempi del gioco non cambiano
  var ZOOM = true, ZOOM_Q = 1.6, ZOOM_LENTO = false;
  function zoomSu() { return !!(ZOOM && S && !S.noZoom && !ZOOM_LENTO && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)); }
  function camera(p, pos) {
    if (!UI || !UI.mappa || !UI.bw) return;
    var t = "";
    if (p) { var q = xy(p, pos, 0, 1), f = function (c, l) { return Math.max(l - l * ZOOM_Q, Math.min(0, l / 2 - c * ZOOM_Q)).toFixed(1) + "px"; }; t = "translate(" + f(q[0], UI.bw) + "," + f(q[1], UI.bh) + ") scale(" + ZOOM_Q + ")"; }
    if (UI.mappaT !== t) { UI.mappaT = t; UI.mappa.style.transform = t; }
  }
  function cameraTurno() {
    var su = zoomSu(); UI.tavola.classList.toggle("vivo", su); if (UI.zoomB) UI.zoomB.classList.toggle("spento", !su);
    var k = su && S.fase === "tira" ? cur().id : null;
    if (UI.introK !== k || !su) clearTimeout(UI.introT);
    if (!su) { UI.introK = null; return camera(null); }
    if (S.fase === "cammina" || UI.introK === k) { if (k == null) UI.introK = null; if (S.fase === "casella" && UI.mappaT) UI.introT = setTimeout(function () { if (UI && S && S.fase !== "cammina") camera(null); }, 260); return; }
    UI.introK = k; if (k == null) { UI.introT = setTimeout(function () { if (UI && S && S.fase !== "cammina") camera(null); }, 260); return; }   // (la carta è già sopra: il ritorno non si vede)
    UI.introT = setTimeout(function () { if (!UI || UI.introK !== k || S.fase !== "tira") return; camera(cur(), cur().pos); UI.introT = setTimeout(function () { if (UI && UI.introK === k && S.fase === "tira") camera(null); }, 2400); }, 450);
  }
  function luce(p, pos) {   // 💡 la casella d'arrivo si accende
    if (!zoomSu() || !polpo()) return; var q = posti()[cella(p, pos)], L = UI.luce.style, r = q[2] * 2 + 14;
    L.left = q[0] / PW * 100 + "%"; L.top = q[1] / PH * 100 + "%"; L.width = L.height = "calc(var(--u)*" + r + ")"; L.margin = "calc(var(--u)*" + -r / 2 + ") 0 0 calc(var(--u)*" + -r / 2 + ")";
    UI.luce.classList.remove("su"); void UI.luce.offsetWidth; UI.luce.classList.add("su");
  }
  function contaFotogrammi() {   // (quanti ne disegna davvero mentre la pedina cammina)
    var n = 0, t0 = performance.now(), vai = true; requestAnimationFrame(function giro() { n++; if (vai) requestAnimationFrame(giro); });
    return function () { vai = false; var s = (performance.now() - t0) / 1000; if (s > .7 && n > 3 && !document.hidden && n / s < 20) ZOOM_LENTO = true; };
  }
  function piazzaPedine(subito) {
    if (!UI.bw) return;
    var lato = Math.max(26, Math.round(Math.min(UI.bw, UI.bh) * (IMMAGINE ? .095 : .065)));
    if (polpo()) lato = Math.max(16, Math.round(UI.bw / PW * 54));
    bandierine();
    var gruppi = {};
    S.players.forEach(function (p) {
      var pos = UI.cammina && UI.cammina.id === p.id ? UI.cammina.ora : p.pos;
      pos = cella(p, pos); (gruppi[pos] = gruppi[pos] || []).push(p.id);
    });
    S.players.forEach(function (p, i) {
      var d = UI.pedine[p.id];
      if (!d) { d = UI.pedine[p.id] = el("div", { class: "tabellone-pedina" }); d.appendChild(el("i", { class: "tabellone-ombra" })); d.appendChild(disco(p.gt, 96)); if (strada()) d.appendChild(el("b", { class: "tabellone-verso", text: p.via ? "▲" : "▼", style: "background:" + COLV[p.via ? 1 : 0] })); UI.pedLayer.appendChild(d); }
      if (d._lato !== lato) { d._lato = lato; d.style.setProperty("--lt", lato + "px"); d.style.width = d.style.height = lato + "px"; d.style.marginLeft = d.style.marginTop = (-lato / 2) + "px"; }
      var pos = UI.cammina && UI.cammina.id === p.id ? UI.cammina.ora : p.pos, g = gruppi[cella(p, pos)], q = xy(p, pos, g.indexOf(p.id), g.length);
      d.classList.toggle("senza-passo", !!subito);
      d.style.transform = "translate(" + q[0].toFixed(1) + "px," + q[1].toFixed(1) + "px)";
      d.classList.toggle("di-turno", i === S.turno && S.fase !== "fine");
      var cpp = coppieDi(p.id), kP = cpp.map(function (c) { return c.col; }).join(",");
      if (d._kP !== kP) { d._kP = kP; anelli(d, cpp); }   // (si tocca solo se la coppia cambia)
      d.style.zIndex = UI.cammina && UI.cammina.id === p.id ? 4 : i === S.turno ? 3 : 2;
    });
    if (subito) requestAnimationFrame(function () { for (var k in UI.pedine) UI.pedine[k].classList.remove("senza-passo"); });
  }
  // ---- il dado e il cammino (animazioni corte; alla fine il gioco va avanti da solo) ----
  function dadoECammino() {
    if (S.dado && S.dado.k !== UI.dadoK) {
      UI.dadoK = S.dado.k;
      var v = S.dado.v, facce = "⚀⚁⚂⚃⚄⚅", n = 0;
      UI.dado.classList.remove("su", "fermo"); void UI.dado.offsetWidth; UI.dado.classList.add("su");
      UI.dadoFino = Date.now() + 900;
      clearInterval(UI.dadoInt);
      UI.dadoInt = setInterval(function () {
        n++;
        if (n < 9) { testo(UI.dado, facce.charAt(caso(6))); if (n % 2) suonoColpo("dado"); return; }
        suonoColpo("posa");
        clearInterval(UI.dadoInt); testo(UI.dado, facce.charAt(v - 1)); UI.dado.classList.add("fermo");
        setTimeout(function () { if (UI && UI.dado) UI.dado.classList.remove("su", "fermo"); }, 900);
      }, 70);
      testo(UI.dado, facce.charAt(caso(6)));
      try { if (navigator.vibrate) navigator.vibrate(20); } catch (e) {}
    }
    if (S.fase === "cammina" && S.cam && S.cam.k !== UI.camK) {
      UI.camK = S.cam.k;
      var c = S.cam, passo = c.a > c.da ? 1 : -1;
      UI.cammina = { id: c.id, ora: c.da };
      var attesa = Math.max(0, (UI.dadoFino || 0) - Date.now()), chiC = pById(c.id), conta = null;
      if (zoomSu()) { camera(chiC, c.da); UI.dado.style.setProperty("--dx", xy(chiC, c.a, 0, 1)[0] > UI.bw / 2 ? -480 : 480); }   // (il dado, fermo, va nell'angolo dalla parte opposta: non copre la pedina)
      setTimeout(function step() {
        if (!UI || !UI.cammina || UI.camK !== c.k) return;
        if (UI.cammina.ora === c.a) {
          UI.cammina = null; if (conta) conta();
          setTimeout(function () { fai({ t: "arrivato", k: c.k }); }, 250);
          return;
        }
        if (!conta && zoomSu()) conta = contaFotogrammi();
        UI.cammina.ora += passo; piazzaPedine(false); righe(); if (zoomSu() && chiC) { camera(chiC, UI.cammina.ora); if (UI.cammina.ora === c.a) luce(chiC, c.a); }
        var dp = UI.pedine[c.id]; if (dp) { dp.classList.remove("salta"); void dp.offsetWidth; dp.classList.add("salta"); }   // (un saltello a ogni casella)
        suonoColpo(UI.cammina.ora === c.a ? "posa" : "passo");
        setTimeout(step, 260);
      }, attesa);
    }
    // (una partita ripresa a metà cammino: si arriva subito)
    if (S.fase === "cammina" && S.cam && !UI.cammina && UI.camK === S.cam.k && !UI.camAttesa) { UI.camAttesa = true; setTimeout(function () { UI.camAttesa = false; if (S.fase === "cammina" && S.cam) fai({ t: "arrivato", k: S.cam.k }); }, 4000); }
  }

  // =========================================================
  //  LA CASELLA APERTA: la sfida e «Chi beve?»
  // =========================================================
  function carta() {
    var aperta = S.fase === "casella" && S.cas;
    var aspetta = aperta && UI.dadoFino && Date.now() < UI.dadoFino + 700 && S.cas.d.ritiro;
    if (aspetta) { clearTimeout(UI.cartaT); UI.cartaT = setTimeout(carta, UI.dadoFino + 720 - Date.now()); }
    UI.carta.classList.toggle("su", !!aperta && !aspetta);
    if (!aperta) { UI.chiaveCarta = null; pulisciTimer(); return; }
    var c = S.cas, chiave = c.kk + "|" + c.rev + "|" + c.chi + "|" + (RETE ? Object.keys(S.tel || {}).sort().join(",") : "") + soloTv();   // (chi ha il telefono cambia la carta: parola, frase, voti)
    if (chiave !== UI.chiaveCarta) { UI.chiaveCarta = chiave; costruisciCarta(); aggiornaStato(); }   // (la scritta «già segnati / a mano» si rimette sempre: scegliendo chi sfidare a 7 e mezzo spariva)
    // i conti dei giocatori nella striscia «Chi beve?» (solo il testo)
    S.players.forEach(function (p) { var t = UI.tessere[p.id]; if (t) testo(t.n, fmtN(p.shot)); });
    if (UI.annulla2) UI.annulla2.disabled = !S.log.length;
  }
  function pulisciTimer() { UI.int.forEach(clearInterval); UI.int = []; }
  function costruisciCarta() {
    pulisciTimer();
    var c = S.cas, sf = c.k === "zolla" && c.d.ritiro ? { k: "zolla", s: sfidaDi(c.n).s } : sfidaCas(c), s = sf.s, chi = pById(c.chi), da = pById(c.da);
    var box = UI.carta; svuota(box);
    // ---- la testata ----
    var testa = el("div", { class: "tabellone-c-testa" }, [
      el("span", { class: "tabellone-c-num", text: c.n === 0 ? "VIA" : "Casella " + c.n }),
      ritaglio(c.n) || (polpo() && DISEGNI.indexOf(sf.k) >= 0 ? figura(sf.k, "g") : null) || el("span", { class: "tabellone-c-ico", text: s.icona }),
      el("h2", { class: "tabellone-c-tit", text: c.d.ritiro ? "Ancora nella zolla" : c.fin && strada() ? capo(!da.via).arrivo : s.titolo }),
      el("span", { class: "tabellone-c-chi" }, [disco(chi.gt, 30), el("b", { text: chi.nome }), c.chi !== c.da ? el("small", { text: " (col toty-jolly di " + da.nome + ")" }) : null])
    ]);
    box.appendChild(testa);
    var corpo = el("div", { class: "tabellone-c-corpo" });
    var conRuota = (c.d.gs || c.d.giro || c.d.gl || (c.d.te && !c.d.tiri) || c.d.rr || c.d.r6 || c.d.nr || c.d.cb || c.d.mz || c.d.svelato) && !c.d.ritiro;   // (c'è una ruota: la regola è già letta, si fa più piccola e la ruota ci sta tutta)
    if (!ROULETTE_NUOVA && s.testoPrima) s = Object.assign({}, s, { testo: s.testoPrima });
    if (!c.d.ritiro) corpo.appendChild(el("p", { class: "tabellone-c-testo" + (s.testo.length > 330 ? " lungo" : "") + (conRuota ? " con-ruota" : ""), text: s.testo }));
    // 📱 sul telefono la regola sta in 4 righe (con la ruota sparisce): 📖 la apre tutta sopra la carta, un tocco la chiude
    box.classList.toggle("con-ruota", s.tipo === "ruota" || s.tipo === "serenata" || !!c.d.gl || s.tipo === "tell" || s.tipo === "roulette" || !!c.d.nr);
    if (!c.d.ritiro && (s.testo.length > 170 || s.tipo === "ruota" || s.tipo === "serenata")) corpo.appendChild(el("button", { class: "tabellone-regola-b", text: "📖 Leggi la regola", onclick: function () {
      var v = el("div", { class: "tabellone-regola-v", role: "button", "aria-label": "Chiudi", onclick: function () { if (v.parentNode) v.parentNode.removeChild(v); } }, [
        el("h2", { class: "tabellone-c-tit", text: s.icona + " " + s.titolo }), el("p", { text: s.testo }), el("p", { class: "tabellone-c-nota", text: "Tocca per tornare alla sfida" })]);
      box.appendChild(v);
    } }));
    if (c.d.nota) corpo.appendChild(el("p", { class: "tabellone-c-nota", text: c.d.nota }));
    if (c.d.arrivo) { var sv = sfidaK(c.d.arrivo); if (sv) testa.appendChild(el("span", { class: "tabellone-pill tabellone-arrivo", text: "↪ arrivato con «" + sv.titolo + "»" })); }
    if (c.d.brindisi) corpo.appendChild(el("p", { class: "tabellone-c-nota tabellone-brindisi", text: "🥂 Brindisi! " + chi.nome + " ha raggiunto " + c.d.brindisi.map(nome).join(", ") + ": uno shottino a testa (già segnato)." }));
    if (c.doppio) corpo.appendChild(el("p", { class: "tabellone-c-nota tabellone-brindisi", text: "⏱️ Zona Cesarini di " + nome(c.doppio) + ": questa sfida vale doppio. Toccate i tasti come sempre, il raddoppio lo segna il gioco." }));
    var w = el("div", { class: "tabellone-c-widget" }); corpo.appendChild(w);
    box.appendChild(corpo);
    var preset = [];
    widget(w, c, s, chi, preset);
    // il toty-jolly: chi ce l'ha può passare la sfida a un altro
    if (c.chi === c.da && da.jolly > 0 && !c.d.te && !c.d.rr && !c.d.nr && !c.d.cb && !c.d.mz && !c.d.modoM && !c.d.r6 && !c.d.ritiro && !c.d.esito) {
      var jb = el("button", { class: "tabellone-pill", text: "🃏 Usa il toty-jolly: la fa un altro", onclick: function () {
        svuota(w); w.appendChild(el("p", { class: "tabellone-c-nota", text: "Chi fa la sfida al posto di " + da.nome + "?" }));
        w.appendChild(nomiBottoni(S.players.filter(function (p) { return p.id !== da.id; }), function (p) { fai({ t: "jolly", id: p.id }); }));
      } });
      testa.appendChild(jb);
    }
    if (!c.doppio && s.tipo !== "vuota" && s.tipo !== "arrivo") S.players.forEach(function (q) {   // ⏱️ chi ha ancora la sua, sulla sfida di un altro
      if (q.cesarini > 0 && q.id !== c.chi) testa.appendChild(el("button", { class: "tabellone-pill", text: "⏱️ «Cesarini!» di " + q.nome, onclick: function () { fai({ t: "cesarini", id: q.id }); } }));
    });
    // 💥 chi ha un'Anti-Totynema: sceglie chi beve doppio in questa sfida
    if (antiSi(c)) S.players.forEach(function (q) {
      if (!(q.anti > 0) || !antiSu(c, q.id).length) return;
      testa.appendChild(el("button", { class: "tabellone-pill tabellone-anti-b", text: "💥 Anti-Totynema di " + q.nome + ": raddoppia", onclick: function () {
        svuota(w); w.classList.add("tabellone-anti-w"); w.appendChild(grande("💥 " + q.nome + ": chi beve il doppio?"));
        w.appendChild(nomiBottoni(antiSu(c, q.id), function (p) { fai({ t: "anti", id: q.id, chi: p.id }); }));
        w.appendChild(tasto("✕ Non adesso", function () { UI.chiaveCarta = null; carta(); if (RETE) mandaTasti(false); }));
      } }));
    });
    if (c.x2) Object.keys(c.x2).forEach(function (id) { corpo.insertBefore(el("p", { class: "tabellone-c-nota tabellone-brindisi", text: "💥 " + nome(c.x2[id]) + " ha usato l'Anti-Totynema: " + nome(id) + " in questa sfida beve il DOPPIO (lo segna il gioco)." }), w); });
    box.appendChild(striscia(s, preset));
    var rb = corpo.querySelector(".tabellone-regola-b");   // 📱 sul telefono la scritta degli shottini sta accanto a «Leggi la regola»: niente riga in più, niente scorrimento
    if (telefono() && rb && UI.stato) { var ri = el("div", { class: "tabellone-regola-r" }); corpo.insertBefore(ri, rb); ri.appendChild(rb); ri.appendChild(UI.stato); }
  }
  // il disegno della casella, ritagliato dal tabellone del proprietario (la sua grafica, grande accanto al titolo)
  var RIT_W = .106, RIT_H = .12;   // quanto è grande una casella, in parti dell'immagine
  function ritaglio(n) {
    if (!img() || !POSIZIONI[n]) return null;
    var cx = POSIZIONI[n][0] / 100, cy = POSIZIONI[n][1] / 100;
    var px = (cx - RIT_W / 2) / (1 - RIT_W) * 100, py = (cy - RIT_H / 2) / (1 - RIT_H) * 100;
    return el("span", { class: "tabellone-c-foto", style: "background-image:url(" + IMMAGINE + ");background-size:" + (100 / RIT_W).toFixed(2) + "% " + (100 / RIT_H).toFixed(2) + "%;background-position:" + px.toFixed(2) + "% " + py.toFixed(2) + "%;aspect-ratio:" + (RIT_W * RAPPORTO / RIT_H).toFixed(3) });
  }
  function nomiBottoni(gente, fn, sceltiFn) {
    var g = el("div", { class: "tabellone-nomi-b" });
    gente.forEach(function (p) {
      var b = el("button", { class: "tabellone-nb" + (sceltiFn && sceltiFn(p) ? " scelto" : ""), onclick: function () { fn(p); } }, [disco(p.gt, 30), el("span", { text: p.nome })]);
      g.appendChild(b);
    });
    return g;
  }
  // ◀ il tasto «indietro» del telefono chiude i pannelli dal loro tasto «Chiudi» (js/cuore/indietro.js: aria-label «Chiudi»)
  function noTel(n) { n.setAttribute("data-tel", "no"); return n; }   // (🎮 non va sul telecomando: i voti degli altri)
  function chiudiEt(b) { b.setAttribute("aria-label", "Chiudi"); return b; }
  function tasto(tx, fn, cls) { return el("button", { class: "tabellone-tasto" + (cls ? " " + cls : ""), text: tx, onclick: fn }); }
  function riga(figli) { return el("div", { class: "tabellone-riga-t" }, figli); }
  function nota(tx) { return el("p", { class: "tabellone-c-nota", text: tx }); }
  function grande(tx, cls) { return el("div", { class: "tabellone-grande" + (cls ? " " + cls : ""), text: tx }); }
  function cambiaEsito(d) { return d.esL == null ? null : tasto("↩ Tasto sbagliato: cambia", function () { fai({ t: "esitoNo" }); }); }
  function esitoFatto(c) { return c.d.esito ? nota(c.d.esito) : null; }
  // tieni premuto per vedere (le cose segrete del passo 1: uno alla volta, gli altri non guardano)
  function segreto(etichetta, valore) {
    var vis = el("div", { class: "tabellone-segreto-v", text: valore });
    var b = el("button", { class: "tabellone-segreto" }, [el("span", { class: "tabellone-segreto-e", text: etichetta }), vis]);
    function su(e) { e.preventDefault(); b.classList.add("vedo"); }
    function giu() { b.classList.remove("vedo"); }
    b.addEventListener("pointerdown", su); ["pointerup", "pointerleave", "pointercancel", "blur"].forEach(function (k) { b.addEventListener(k, giu); });
    return b;
  }
  function conto(nodo, chiave, secondi, fine) {   // un conto alla rovescia che sopravvive ai ridisegni
    var T = UI.timer[chiave] || (UI.timer[chiave] = { fino: Date.now() + secondi * 1000, fatto: false });
    function giro() {
      var r = Math.max(0, Math.ceil((T.fino - Date.now()) / 1000));
      testo(nodo, r > 0 ? "⏱️ " + r : "⏱️ Tempo!");
      nodo.classList.toggle("ultimi", r <= 5);
      if (r <= 0 && !T.fatto) { T.fatto = true; if (fine) fine(); }
      return r;
    }
    if (giro() > 0) { var iv = setInterval(function () { if (giro() <= 0) clearInterval(iv); }, 250); UI.int.push(iv); }
  }

  function widget(w, c, s, chi, preset) {
    var d = c.d;
    function add(x) { if (x) w.appendChild(x); }
    function esito(okTx, koTx, n) {
      if (d.esito) { add(esitoFatto(c)); return add(cambiaEsito(d)); }
      add(riga([tasto(okTx, function () { fai({ t: "esito", testo: "✅ " + okTx.replace(/^✅\s*/, "") }); }, "ok"),
        tasto(koTx, function () { fai({ t: "esito", n: n, testo: "🍻 " + chi.nome + " beve " + n }); }, "ko")]));
    }
    switch (s.tipo) {
      case "casa":
        break;
      case "retegui":
        break;
      case "antitoty":
        if (!d.preso) add(tasto("💥 Prendi l'Anti-Totynema e bevi " + (s.shot || 1), function () { fai({ t: "antitoty" }); }, "forte"));
        else add(nota("💥 " + chi.nome + " ha l'Anti-Totynema: il tasto per usarla compare a ogni sfida, finché non la usa."));
        break;
      case "toty":
        if (!d.preso) add(tasto("🃏 Prendi il toty-jolly e bevi " + (s.shot || 1), function () { fai({ t: "toty" }); }, "forte"));
        else add(nota("🃏 " + chi.nome + " ha il toty-jolly: lo usa quando vuole, all'apertura di una sua casella."));
        break;
      case "compagno":
        if (!d.con) { add(nota("Chi beve insieme a " + chi.nome + " per " + (s.turni || 3) + " turni?")); add(nomiBottoni(S.players.filter(function (p) { return p.id !== chi.id; }), function (p) { fai({ t: "compagno", id: p.id }); })); }
        else add(nota("🍻 " + nome(d.con) + " beve insieme a " + chi.nome + " per " + (s.turni || 3) + " turni: l'app lo segna da sola."));
        break;
      case "penitenza":
        var pn = PEN[s.pen];
        add(grande(pn.icona + " " + pn.nome));
        if (s.pen === "mano") { add(nota("Fino al prossimo turno di " + chi.nome + ", tre volte: quando vuole alza la mano in silenzio. Poi " + dove("la ✋🏼") + " e scegliete l'ultimo che se n'è accorto: beve 1.")); break; }
        add(nota(s.pen === "fantasma" ? "Il segno 👻 resta sotto il nome di " + chi.nome + " fino al suo prossimo turno. Chi parla al fantasma beve 1; se il fantasma fa parlare qualcuno, beve l'altro e il fantasma torna visibile: " + dove("il 👻") + "." :
          "Il segno " + pn.icona + " resta sotto il nome di " + chi.nome + (s.inizio ? " fino al suo prossimo turno" : " fino alla fine del suo prossimo turno") + ", poi sparisce da solo." +
          (SBAGLIA[s.pen] ? " Se sbaglia, " + dove("il " + pn.icona) + ": beve " + SBAGLIA[s.pen] + " e dura un turno in più." : "")));
        break;
      case "nomignolo":
      case "tentacolo":
        var nomig = s.tipo === "nomignolo";
        if (!d.nr) { add(nota(nomig ? "Chi dà il nomignolo a " + chi.nome + "? Lo sceglie la ruota." : "Con chi sta a braccetto " + chi.nome + "? Lo sceglie la ruota.")); add(tasto("🎡 Gira la ruota", function () { fai({ t: "ruotaAltro" }); }, "forte")); break; }
        var altroR = pById(d.nr.voci[d.nr.v]);
        var dopoR = function () {
          var dn = el("div", { class: "tabellone-dopo-ruota" });
          if (!nomig) { dn.appendChild(grande("🐙 " + chi.nome + " e " + altroR.nome + " a braccetto")); dn.appendChild(nota("Fino al prossimo turno di " + chi.nome + ". Se uno dei due si stacca, " + dove("il 🐙") + ": beve 1.")); return dn; }
          if (d.nomignolo) { dn.appendChild(grande("🏷️ " + chi.nome + " adesso si chiama «" + d.nomignolo + "»")); dn.appendChild(nota((s.turni ? "Fino al suo prossimo turno" : "Per tutta la partita") + ". Chi lo chiama in un altro modo beve 1: " + dove("la 🏷️") + ".")); return dn; }
          dn.appendChild(grande("🏷️ " + altroR.nome + " sceglie il nomignolo per " + chi.nome));
          if (soloTv()) dn.appendChild(nota("📱 Si scrive sul telecomando"));
          else {
            var cn2 = el("input", { type: "text", class: "tabellone-campo", maxlength: "18", placeholder: "Il nomignolo", "aria-label": "Il nomignolo" }), okN = function () { if (cn2.value.trim()) fai({ t: "nomignolo", testo: cn2.value }); };
            cn2.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); okN(); } });
            dn.appendChild(noTel(el("div", { class: "tabellone-aggiungi" }, [cn2, tasto("✅ Fatto", okN, "forte")])));
          }
          return dn;
        };
        if (d.fermo) {   // (sulla TV la ruota ferma resta in vista finché non c'è il nomignolo)
          if (!telefono() && !d.nomignolo) { UI.giri[d.nr.k] = true; add(ruotaNodo(d.nr.voci.map(nome), d.nr.v, d.nr.k, function () {}, d.nr.piano)); }
          add(dopoR()); break;
        }
        add(ruotaNodo(d.nr.voci.map(nome), d.nr.v, d.nr.k, function () { setTimeout(function () { fai({ t: "ruotaAltroFerma", k: d.nr.k }); }, 900); }, d.nr.piano));   // (un attimo per vedere dove si è fermata)
        break;
      case "cartabassa":
        carteGiro(w, c, s);
        break;
      case "tieni":
        add(grande("⏱️ " + chi.nome + " se la tiene"));
        add(nota("Il segno ⏱️ resta sotto il suo nome finché non la usa. Sulla sfida di un altro grida «Cesarini!» e toccate il tasto col suo nome in alto."));
        break;
      case "zolla":
        if (d.giaPagata) { add(nota("✅ La zolla l'hai già pagata: " + chi.nome + " passa tranquillo.")); break; }
        if (d.uscito) { add(grande("🎲 " + d.v + " · fuori dalla zolla!")); add(nota("Si riparte dal prossimo turno.")); break; }
        if (d.ritiro) {
          var costo = Math.max(1, S.zollaTiri);
          add(grande("🎲 " + d.v + (d.v >= 5 ? " · fuori!" : " · resti nella zolla")));
          add(nota(chi.nome + " ha già bevuto " + (S.zollaTiri === 1 ? "lo shottino del tiro" : "per i tiri") + ". Serve 5 o 6."));
          add(riga([tasto("🎲 Ritira subito (bevi " + costo + ")", function () { fai({ t: "zollaRitira" }); }, "forte")]));
        } else add(nota("🕳️ " + chi.nome + " resta qui: dal prossimo turno ogni tiro costa uno shottino, finché non esce 5 o 6."));
        break;
      case "quiz":
        if (!window.SG_QUIZ_DOM) {
          add(nota("Le domande stanno arrivando…"));
          caricaQuiz(function () { UI.chiaveCarta = null; carta(); });
          break;
        }
        if (!d.arg) {
          add(nota("Kekko sceglie l'argomento (quelli già usati sono spenti):"));
          var ga = el("div", { class: "tabellone-arg corti" }), usati = S.argUsati || [], tutti = argQuiz();
          if (tutti.every(function (a) { return usati.indexOf(a.id) >= 0; })) usati = [];   // (finiti tutti: si ricomincia)
          tutti.forEach(function (a) {
            var u = usati.indexOf(a.id) >= 0;
            ga.appendChild(el("button", { class: "tabellone-nb" + (u ? " usato" : ""), disabled: u ? "disabled" : null, onclick: function () { if (!u) fai({ t: "presArg", arg: a.id }); } }, [el("span", { text: a.icona + " " + a.corto })]));
          });
          ga.appendChild(el("button", { class: "tabellone-nb", onclick: function () { fai({ t: "presArg", arg: "caso" }); } }, [el("span", { text: "🎲 A caso" })]));
          add(ga);
        } else if (!d.q) {
          var aq = argQuiz().filter(function (a) { return a.id === d.arg; })[0];
          add(nota((aq ? aq.icona + " " + aq.nome + " · " : "") + "Quanto te la rischi?"));
          add(riga([1, 2, 3].map(function (l) { return tasto(["", "😌 Facile · senza risposte · sbagli: " + s.shot[1], "😬 Media · 3 risposte · sbagli: " + s.shot[2], "🔥 Difficile · 4 risposte · sbagli: " + s.shot[3]][l], function () { fai({ t: "quiz", liv: l }); }); })));
        } else {
          add(grande(d.q.q, "domanda"));
          if (d.q.opz) {
            var gq = el("div", { class: "tabellone-opz" + (d.q.opz.length === 3 ? " tre" : "") });
            d.q.opz.forEach(function (o, i) { gq.appendChild(el("div", { class: "tabellone-o" + (d.svela && o === d.q.giusta ? " giusta" : ""), text: "ABCD".charAt(i) + ". " + o })); });
            add(gq);
          } else if (!d.svela) add(nota("Si risponde a voce, poi «Mostra la risposta»."));
          if (!d.svela) add(riga([tasto("👁️ Mostra la risposta", function () { fai({ t: "set", set: { svela: true } }); }, "forte")]));
          else { if (!d.q.opz) add(grande("✔️ " + d.q.giusta, "risposta")); esito("✅ Giusta", "❌ Sbagliata: beve " + s.shot[d.liv], s.shot[d.liv]); }
        }
        break;
      case "daltony":
        if (!d.dal) { add(tasto("🌈 Via con le " + (s.quante || 6) + " parole", function () { fai({ t: "daltony" }); }, "forte")); break; }
        var nd = d.dal.length;
        if (d.i >= nd) { add(grande(d.sba ? "🍻 " + chi.nome + (d.sba === 1 ? " ha sbagliato una volta" : " ha sbagliato " + d.sba + " volte") : "✅ Tutte giuste!")); break; }
        var dp = d.dal[d.i], dk = d.i, inch = DALTONY[dp[1]][0].toLowerCase();
        add(nota("Parola " + (d.i + 1) + " di " + nd));
        var dt = el("div", { class: "tabellone-daltony", text: DALTONY[dp[0]][0] }); dt.style.color = DALTONY[dp[1]][1]; add(dt);
        // (la risposta si legge solo sul telecomando: sulla TV i tasti non si vedono)
        add(riga([tasto(soloTv() ? "✅ Ha detto " + inch : "✅ Giusto", function () { fai({ t: "daltonyVa", i: dk, ok: true }); }, "ok"), tasto("❌ Sbagliato: beve " + (s.shot || 1), function () { fai({ t: "daltonyVa", i: dk }); }, "ko")]));
        break;
      case "contrario":
        if (!window.SG_QUIZ_DOM) { add(nota("Le domande stanno arrivando…")); caricaQuiz(function () { UI.chiaveCarta = null; carta(); }); break; }
        if (!d.qq) { add(tasto("🙃 Via con le " + (s.domande || 4) + " domande", function () { fai({ t: "contrario" }); }, "forte")); break; }
        if (d.i >= d.qq.length) { add(nota("Finite le " + d.qq.length + " domande.")); break; }
        var q = d.qq[d.i];
        add(nota("Domanda " + (d.i + 1) + " di " + d.qq.length + " · " + chi.nome + " deve dire una risposta SBAGLIATA"));
        add(grande(q.q, "domanda"));
        var go = el("div", { class: "tabellone-opz" });
        q.opz.forEach(function (o, i) { go.appendChild(el("div", { class: "tabellone-o" + (d.svela && o === q.giusta ? " giusta" : ""), text: "ABCD".charAt(i) + ". " + o })); });
        add(go);
        if (!d.svela) add(riga([tasto("👁️ Svela la giusta", function () { fai({ t: "set", set: { svela: true } }); })]));
        add(riga([tasto("😎 Ha detto una sbagliata", function () { fai({ t: "contrarioRisposta", giusta: false }); }, "ok"),
          tasto("🍻 Ha detto la giusta: beve " + (s.shot || 1), function () { fai({ t: "contrarioRisposta", giusta: true }); }, "ko")]));
        break;
      case "memery":
        if (!d.carte) { add(tasto("▶ Via: " + (s.secondi || 15) + " secondi per guardare", function () { fai({ t: "memery" }); }, "forte")); break; }
        var cc = el("div", { class: "tabellone-carte" }), tempo = el("div", { class: "tabellone-tempo" });
        var chiaveT = "mem" + d.via, coperte = UI.timer[chiaveT] && UI.timer[chiaveT].fatto && !d.mostra;
        d.carte.forEach(function (e, i) { cc.appendChild(el("div", { class: "tabellone-cm" + (coperte ? " coperta" : ""), text: coperte ? String(i + 1) : e })); });
        add(tempo); add(cc);
        conto(tempo, chiaveT, s.secondi || 15, function () { [].forEach.call(cc.children, function (x, i) { x.classList.add("coperta"); x.textContent = String(i + 1); }); });
        if (!d.mostra) add(riga([tasto("👁️ Mostra le carte", function () { fai({ t: "set", set: { mostra: true } }); })]));
        esito("✅ Le ha ricordate", "❌ Sbagliato: beve " + s.shot, s.shot);
        break;
      case "paianty":
        if (!d.parola) { add(tasto("🎨 Pesca la parola", function () { fai({ t: "paianty" }); }, "forte")); break; }
        if (legato(chi.id)) add(grande("📱 La parola è sul telefono di " + chi.nome));   // (collegato: la vede solo lui)
        else if (soloTv()) add(grande("📱 " + chi.nome + ": la parola è sul telecomando, guardala solo tu"));
        else add(segreto("🙈 Solo " + chi.nome + " guarda: tieni premuto per vedere la parola", d.parola));
        var tp = el("div", { class: "tabellone-tempo" });
        if (d.via) { add(tp); conto(tp, "pai" + d.via, s.secondi || 60); }
        add(riga([tasto("🔄 Un'altra parola", function () { fai({ t: "paianty" }); }), d.via ? null : tasto("⏱️ Via: " + (s.secondi || 60) + " secondi", function () { fai({ t: "set", set: { via: ++S.k } }); })]));
        esito("✅ Hanno capito", "❌ Non hanno capito: beve " + s.shot, s.shot);
        break;
      case "serenata":
        if (!d.giro) { add(nota("Scegliete il pezzo e mettete le cuffie a " + chi.nome + ". Chi parla lo sceglie la ruota dei nomi.")); add(tasto("🎡 Gira la ruota dei nomi", function () { fai({ t: "serenata" }); }, "forte")); break; }
        var chiParla = pById(d.giro.voci[d.giro.v]);
        add(ruotaNodo(d.giro.voci.map(nome), d.giro.v, d.giro.k, function () {
          if (UI.carta.querySelector(".tabellone-dopo-ruota")) return;
          var dopo = el("div", { class: "tabellone-dopo-ruota" });
          if (RETE && RETE.serenata !== c.kk) { RETE.serenata = c.kk; setTimeout(function () { mandaVm(); }, 0); }   // (la frase al telefono solo a ruota ferma: niente spoiler)
          if (legato(chiParla.id)) dopo.appendChild(grande("📱 " + chiParla.nome + ": la frase è sul tuo telefono"));
          else if (soloTv()) dopo.appendChild(grande("📱 " + chiParla.nome + ": la frase è sul telecomando, guardala solo tu"));
          else dopo.appendChild(segreto("🤫 " + chiParla.nome + ": tieni premuto per leggere la frase da dire", d.frase));
          w.appendChild(dopo);
          if (!d.esito) { var r2 = el("div"); w.appendChild(r2); var tmp = w; w = r2; esito("✅ Ha capito", "❌ Non ha capito: beve " + s.shot, s.shot); w = tmp; }
          else { w.appendChild(esitoFatto(c)); if (cambiaEsito(d)) w.appendChild(cambiaEsito(d)); }
        }, d.giro.piano));
        break;
      case "ruota":
        if (!d.gs) { add(nota("1. Samira / Gerry gira la ruota degli shottini.")); add(tasto("🥃 Gira la ruota degli shottini", function () { fai({ t: "ruotaShot" }); }, "forte")); break; }
        var nShot = RUOTA_SHOT[d.gs.v];
        if (!d.gn) {
          add(ruotaNodo(VOCI_SHOT(), d.gs.v, d.gs.k, function () {
            if (w.querySelector(".tabellone-dopo-ruota")) return;
            w.appendChild(el("div", { class: "tabellone-dopo-ruota" }, [grande("🥃 " + nShot + (nShot === 1 ? " shottino" : " shottini")), nota("2. Ora " + chi.nome + " gira la ruota dei nomi."),
              tasto("🎡 Gira la ruota dei nomi", function () { fai({ t: "ruotaNomi" }); }, "forte")]));
          }, d.gs.piano));
          break;
        }
        var chiBeve = pById(d.gn.voci[d.gn.v]);
        add(ruotaNodo(d.gn.voci.map(nome), d.gn.v, d.gn.k, function () {
          if (w.querySelector(".tabellone-dopo-ruota")) return;
          var dr = el("div", { class: "tabellone-dopo-ruota" }, [grande("🍻 " + chiBeve.nome + " beve " + nShot)]);
          w.appendChild(dr);
          if (!d.esito) fai({ t: "esito", id: chiBeve.id, n: nShot, testo: "Già segnato" + (c.doppio ? ", raddoppiato" : "") + "." });   // (30 dic 2026: lo segna il gioco, nessuno se lo scorda; «Annulla l'ultimo» lo toglie)
        }, d.gn.piano));
        break;
      case "muovi":
        if (!d.v) add(tasto("🎲 Tira di nuovo", function () { fai({ t: "stonks" }); }, "forte"));
        else { var dv = d.v * Math.abs(s.verso || 1); add(grande("🎲 " + d.v + " · " + (s.verso > 0 ? "avanti" : "indietro") + " di " + dv + (dv === 1 ? " casella" : " caselle"))); }
        break;
      case "flessioni":
        if (d.esito) { add(esitoFatto(c)); break; }
        add(nota("Quante ne ha fatte?"));
        var gf = el("div", { class: "tabellone-riga-t" });
        for (var f = 0; f <= (s.quante || 5); f++) (function (f) {
          var manca = (s.quante || 5) - f;
          gf.appendChild(tasto(String(f), function () { fai({ t: "esito", n: manca, testo: manca ? "🍻 " + f + " su " + (s.quante || 5) + ": " + chi.nome + " beve " + manca : "💪 Tutte e " + f + "!" }); }, "num"));
        })(f);
        add(gf);
        break;
      case "mani":
        if (s.sorteggio) { maniNuove(w, c, s, chi); break; }
        if (!d.avv) {
          d.sel = d.sel || [];
          add(nota("Chi sfida " + chi.nome + " a " + s.cosa + "? (fino a " + s.avversari + ")"));
          add(nomiBottoni(S.players.filter(function (p) { return p.id !== chi.id; }), function (p) {
            var i = d.sel.indexOf(p.id); if (i >= 0) d.sel.splice(i, 1); else if (d.sel.length < s.avversari) d.sel.push(p.id);
            UI.chiaveCarta = null; carta();
          }, function (p) { return d.sel.indexOf(p.id) >= 0; }));
          if (d.sel.length) add(tasto("▶ Si gioca: " + chi.nome + " contro " + d.sel.map(nome).join(", "), function () { fai({ t: "set", set: { avv: d.sel.slice(), mani: 0 } }); }, "forte"));
          break;
        }
        add(nota("A ogni mano tocca chi ha perso: lo shottino si segna da solo. Mani giocate: " + (d.mani || 0)));
        add(nomiBottoni([chi].concat(d.avv.map(pById)), function (p) { fai({ t: "mani", id: p.id }); }));
        break;
      case "tell":
        var fattiT = d.tiri || 0, totT = s.tentativi || 3;
        if (!d.te) { add(nota("Chi si mette il bicchiere in testa? Lo sceglie la ruota.")); add(tasto("🎡 Gira la ruota", function () { fai({ t: "tell" }); }, "forte")); break; }
        var bers = pById(d.te.voci[d.te.v]);
        var tiraT = function () {
          var dt = el("div", { class: "tabellone-dopo-ruota" }, [grande("🥤 " + bers.nome + " ha il bicchiere in testa")]);
          if (fattiT >= totT) dt.appendChild(nota("Finite le " + totT + " palline."));
          else {
            dt.appendChild(nota("Pallina " + (fattiT + 1) + " di " + totT + " · due metri, si mira al bicchiere e " + bers.nome + " tiene gli occhi chiusi."));
            dt.appendChild(riga([tasto("🎯 Caduto: beve " + bers.nome, function () { fai({ t: "tiro", id: bers.id }); }, "ok"), tasto("❌ Non cade: beve " + chi.nome, function () { fai({ t: "tiro" }); }, "ko")]));
          }
          return dt;
        };
        if (fattiT) { add(tiraT()); break; }
        add(ruotaNodo(d.te.voci.map(nome), d.te.v, d.te.k, function () { if (!w.querySelector(".tabellone-dopo-ruota")) w.appendChild(tiraT()); }, d.te.piano));
        break;
      case "roulette":
        (ROULETTE_NUOVA && !d.rr ? roulette6 : roulette)(w, c, chi);
        break;
      case "beerbong":
        var tiri = d.tiri || 0, tot = s.tentativi || 3;
        add(grande("🏓 Tiro " + Math.min(tot, tiri + 1) + " di " + tot));
        if (tiri >= tot) { add(nota("Finiti i " + tot + " tiri.")); break; }
        if (d.centro) { add(nota("Centro! Chi beve? Tocca un nome.")); add(nomiBottoni(S.players.filter(function (p) { return p.id !== chi.id; }), function (p) { fai({ t: "tiro", id: p.id }); })); }
        else add(riga([tasto("🎯 Centro", function () { fai({ t: "set", set: { centro: true } }); }, "ok"), tasto("❌ Errore: beve " + chi.nome, function () { fai({ t: "tiro" }); }, "ko")]));
        break;
      case "goat":
        if (!d.scelte) { add(tasto("🐐 Pesca gli scioglilingua", function () { fai({ t: "goat" }); }, "forte")); break; }
        if (!d.scelto) {
          add(nota("Chi è a destra o a sinistra di " + chi.nome + " ne sceglie uno:"));
          d.scelte.forEach(function (x, i) { add(tasto(x, function () { fai({ t: "set", set: { scelto: i + 1 } }); }, "lungo")); });
          break;
        }
        add(nota("Da ripetere " + (s.volte || 3) + " volte, veloce:"));
        add(grande(d.scelte[d.scelto - 1], "scioglilingua"));
        esito("✅ Detto bene", "❌ Ha sbagliato: beve " + (s.shot || 1), s.shot || 1);
        break;
      case "voto":
      case "democrazia":
        votazione(w, c, s, chi, preset);
        break;
      case "titolare":
        if (d.fatto) { add(grande("🦵 " + chi.nome + " ⇄ " + nome(d.fatto))); break; }
        var altri = S.players.filter(function (p) { return p.id !== chi.id; });
        var primo = altri.slice().sort(function (a, b) { return b.pos - a.pos; })[0], ultimo = altri.slice().sort(function (a, b) { return a.pos - b.pos; })[0];
        var sonoPrimo = chi.pos >= primo.pos, contro = sonoPrimo ? ultimo : primo;
        add(nota(sonoPrimo ? chi.nome + " è già primo: si scambia con l'ultimo." : "Il primo sul tabellone è " + primo.nome + "."));
        add(tasto("⚽ Scambia il posto con " + contro.nome, function () { fai({ t: "scambia", id: contro.id }); }, "forte"));
        break;
      case "leftright":
        if (!d.gl) {
          add(nota("Al tre tutti alzano la mano destra o la sinistra. " + (soloTv() ? "Dal telecomando toccate" : "Toccate") + " chi ha scelto la sinistra: passa di là."));
          var lt = el("div", { class: "tabellone-lati" });
          [["s", "⬅️ Sinistra"], ["d", "Destra ➡️"]].forEach(function (x) {
            var gL = latoDi(c, x[0]).map(pById);
            lt.appendChild(el("div", { class: "tabellone-latob" }, [el("b", { text: x[1] + " · " + gL.length }), nomiBottoni(gL, function (p) { fai({ t: "lato", id: p.id }); })]));
          });
          add(lt);
          add(tasto("🎡 Gira la ruota: quale lato beve?", function () { fai({ t: "leftright" }); }, "forte"));
          break;
        }
        var chiLato = latoDi(c, d.gl.v ? "d" : "s");
        add(ruotaNodo(["◀ SX", "DX ▶"], d.gl.v, d.gl.k, function () {
          if (w.querySelector(".tabellone-dopo-ruota")) return;
          var dl = el("div", { class: "tabellone-dopo-ruota" }, [grande(d.gl.v ? "Beve la DESTRA ➡️" : "⬅️ Beve la SINISTRA")]);
          if (!chiLato.length) dl.appendChild(nota("😅 Di qua non c'è nessuno: salvi tutti."));
          else if (d.esito) dl.appendChild(esitoFatto(c));
          w.appendChild(dl);
          if (!d.esito) fai({ t: "latoBeve" });   // (lo segna il gioco, come la ruota dei nomi)
        }, d.gl.piano));
        break;
      case "rima":   // 🎤 (14 dic 2026, il proprietario: il gioco delle rime dal telefono; chi si rifiuta beve 3, chi lo fa male 1)
        if (s.nota) add(nota(s.nota));
        RIMA = RIMA && RIMA.kk === c.kk ? RIMA : { kk: c.kk, modo: null, fatti: [], gioco: null, giro: null };   // (fuori da UI: resta dopo il giro delle rime)
        add(rimeTasti(RIMA, chi));
        var RM = RIMA, modi = [["male", "😬 Fatto male: beve " + s.male, s.male], ["rifiuta", "🙅 Si rifiuta: beve " + s.rifiuta, s.rifiuta]];
        add(riga(modi.map(function (m) { var b = tasto(m[1], function () { RM.modo = RM.modo === m[0] ? null : m[0]; UI.chiaveCarta = null; carta(); }, RM.modo === m[0] ? "forte" : "ko"); return b; })));
        if (RM.modo) {
          var mm = modi.filter(function (m) { return m[0] === RM.modo; })[0];
          add(nota(RM.modo === "male" ? "Chi l'ha fatto male? (+" + mm[2] + ")" : "Chi si rifiuta? (+" + mm[2] + ")"));
          add(nomiBottoni(S.players, function (p) { RM.fatti.push(p.nome + (RM.modo === "male" ? " +" + s.male : " +" + s.rifiuta)); var n = mm[2]; RM.modo = null; fai({ t: "beve", id: p.id, n: n }); UI.chiaveCarta = null; carta(); }));
        }
        if (RM.fatti.length) add(nota("🍻 " + RM.fatti.join(" · ")));
        add(nota("✅ Tutti bravi? Allora nessuno beve: avanti."));
        break;
      case "testo":
        if (s.nota) add(nota(s.nota));
        if (s.conto) {
          var cn = el("div", { class: "tabellone-tempo grande-conto" });
          add(riga([tasto("⏱️ Conto: " + s.conto + ", 2, 1… su!", function () {
            var n = s.conto; testo(cn, String(n)); cn.classList.add("su");
            var iv = setInterval(function () { n--; testo(cn, n > 0 ? String(n) : "SU! 👀"); if (n <= 0) clearInterval(iv); }, 900); UI.int.push(iv);
          })]));
          add(cn);
        }
        break;
      case "vuota": break;
    }
    // 🍻 chi beve, con un tocco sul nome (14 dic 2026, il proprietario: «alcune volte il gioco non li conta in automatico»)
    if (s.bevono) {
      var bv = s.bevono, cnt = d.conta || {};
      add(nota(soloTv() ? bv.domanda.replace(/\?.*$/, "?") + (bv.uno ? " Beve 1: lo segna il telefono." : bv.piu ? " Ogni errore 1 shottino: li segna il telefono." : " 1 shottino a testa: li segna il telefono.") : bv.domanda));
      var gb = el("div", { class: "tabellone-nomi-b" });
      S.players.filter(function (p) { return bv.chi !== "altri" || p.id !== chi.id; }).forEach(function (p) {
        var n = (cnt[p.id] || []).length;
        var kids = [disco(p.gt, 30), el("span", { text: p.nome })];
        if (n) kids.push(el("b", { class: "tabellone-nb-n" }, [el("span", { class: "tabellone-solo-dato", text: "🥃" }), bicchierino(), n > 1 ? el("span", { text: "×" + n }) : null]));
        if (n && bv.piu) kids.push(el("span", { class: "tabellone-nb-meno", role: "button", "aria-label": "Togli uno shottino a " + p.nome, text: "−", onclick: function (e) { e.stopPropagation(); fai({ t: "conta", id: p.id, n: -1 }); } }));
        gb.appendChild(el("button", { class: "tabellone-nb" + (n ? " scelto" : ""), onclick: function () { fai({ t: "conta", id: p.id, n: n && !bv.piu ? -1 : 1 }); } }, kids));
      });
      add(gb);
      if (!bv.piu) add(el("p", { class: "tabellone-c-nota piccola", text: "Tocco sbagliato? Toccate di nuovo il nome e lo shottino si toglie." }));
    }
    // 🙅 chi si rifiuta di fare la sfida (solo dove la sfida non ha già la sua misura)
    if (s.rifiuta && s.tipo !== "rima") {   // (Rima Sosa ha già il suo tasto)
      if (d.esito && /^🙅/.test(d.esito)) add(esitoFatto(c));
      else if (!d.esito && !(d.mani > 0) && !perseDi(c).length && !d.maniF && !(d.modoM === "caso" && !d.sorteF) && !(d.conta && Object.keys(d.conta).some(function (q) { return d.conta[q].length; }))) add(riga([tasto("🙅 Si rifiuta: beve " + s.rifiuta, function () { fai({ t: "esito", n: s.rifiuta, testo: "🙅 " + chi.nome + " si rifiuta: beve " + s.rifiuta }); }, "ko")]));
    }
    if (s.preset) {   // (👋 O'paccr: due esiti, si tocca quello giusto e gli shottini sono segnati)
      if (d.esito) { add(esitoFatto(c)); add(cambiaEsito(d)); }
      else add(riga(s.preset.map(function (x) { return tasto(x.t, function () { fai({ t: "esito", chi: x.chi, n: x.n, testo: "🍻 " + x.t }); }, "forte"); })));
    }
  }

  // 🎬 una cosa alla volta, a tempo fisso (nomi sorteggiati, voti): prima di uscire ogni posto è vuoto, anche nella pagina. Sopravvive ai ridisegni
  function sfila(chiave, quanti, ms, esce, fine) {
    var F = UI.sfila && UI.sfila.k === chiave ? UI.sfila : (UI.sfila = { k: chiave, t: Date.now() + 700, fatto: false }), usciti = 0;
    function quando(i) { return F.t + i * ms + (i === quanti - 1 && quanti > 1 ? ms * .6 : 0); }   // (l'ultimo si fa aspettare un po' di più)
    function giro() {
      while (usciti < quanti && Date.now() >= quando(usciti)) { esce(usciti); usciti++; if (RETE) mandaTasti(false); }
      if (usciti >= quanti && !F.fatto && Date.now() >= quando(quanti - 1) + ms) { F.fatto = true; fine(); }
    }
    UI.int.push(setInterval(giro, 80)); giro();
  }

  // ✊ BIM-BUM-BAMBA: chi gioca contro (a sorte o scelti), poi chi ha perso, con la conferma nel tasto in basso come la Carta bassa
  function maniNuove(w, c, s, chi) {
    var d = c.d, altri = S.players.filter(function (p) { return p.id !== chi.id; }), n = Math.min(s.avversari, altri.length);
    if (d.esito) return;
    if (!d.modoM) {
      w.appendChild(grande("✊ Chi gioca contro " + chi.nome + "?"));
      if (soloTv()) w.appendChild(nota("Li sorteggia il gioco, o li scegliete voi? Si sceglie dal telecomando."));
      w.appendChild(riga([tasto("🎲 Sorteggio io " + (n > 1 ? "i " + n + " nomi" : "il nome"), function () { fai({ t: "maniSorte" }); }, S.sorteModo === "voi" ? "" : "forte"),
        tasto("👉 Li scegliete voi", function () { fai({ t: "maniVoi" }); }, S.sorteModo === "voi" ? "forte" : "")]));
      return;
    }
    if (!d.avv) {
      w.appendChild(grande("👉 Chi gioca contro " + chi.nome + "?"));
      w.appendChild(nota((n > 1 ? "Fino a " + n + " nomi. " : "") + (soloTv() ? "Si scelgono dal telecomando, poi si conferma." : "Tocco sbagliato? Di nuovo sul nome. Poi confermate.")));
      w.appendChild(nomiBottoni(altri, function (p) { fai({ t: "maniNome", id: p.id }); }, function (p) { return (d.sel || []).indexOf(p.id) >= 0; }));
      if (!(d.sel || []).length) w.appendChild(tasto("↩ Sorteggio io", function () { fai({ t: "maniVoi", no: 1 }); fai({ t: "maniSorte" }); }));
      return;
    }
    if (d.modoM === "caso" && !d.sorteF) {
      w.appendChild(el("div", { class: "tabellone-grande tabellone-sv-ora", text: "🎲 " + chi.nome + " gioca contro…" }));
      var g = el("div", { class: "tabellone-sv" }), posti = d.avv.map(function () { var x = el("div", { class: "tabellone-sv-p" }); g.appendChild(x); return x; }); w.appendChild(g);
      sfila(c.kk + "|sorte", posti.length, 900, function (i) { var p = pById(d.avv[i]); if (!p) return; posti[i].appendChild(disco(p.gt, 34)); posti[i].appendChild(el("b", { text: p.nome })); posti[i].classList.add("su"); }, function () { fai({ t: "maniSorteFine" }); });
      return;
    }
    if (d.maniF) {
      var pe = perseDi(c);
      w.appendChild(el("div", { class: "tabellone-grande tabellone-mazzo-fatto", text: "🍻 " + (pe.length > 1 ? "Bevono " : "Beve ") + pe.map(function (id) { return nome(id) + " ×" + d.perse[id]; }).join(", ") }));
      w.appendChild(nota("Sbagliato? «Annulla l'ultimo» e si ritoccano i nomi."));
      return;
    }
    w.appendChild(grande("✊ " + chi.nome + " contro " + conPiu(d.avv)));
    w.appendChild(nota(soloTv() ? "A ogni mano si tocca sul telecomando chi ha perso. Alla fine si conferma." : "A ogni mano toccate chi ha perso (− per togliere). Alla fine confermate."));
    var gb = el("div", { class: "tabellone-nomi-b" });
    [chi].concat(d.avv.map(pById)).forEach(function (p) {
      var q = (d.perse || {})[p.id] || 0, kids = [disco(p.gt, 30), el("span", { text: p.nome })];
      if (q) { kids.push(el("b", { class: "tabellone-nb-n", text: " beve " + q })); kids.push(el("span", { class: "tabellone-nb-meno", role: "button", "aria-label": "Togli uno shottino a " + p.nome, text: "−", onclick: function (e) { e.stopPropagation(); fai({ t: "maniPersa", id: p.id, n: -1 }); } })); }
      gb.appendChild(el("button", { class: "tabellone-nb" + (q ? " scelto" : ""), onclick: function () { fai({ t: "maniPersa", id: p.id, n: 1 }); } }, kids));
    });
    w.appendChild(gb);
  }

  // 🤫 i voti segreti sullo stesso computer: uno alla volta, gli altri non guardano
  function votazione(w, c, s, chi, preset) {
    var d = c.d, demo = s.tipo === "democrazia";
    function add(x) { if (x) w.appendChild(x); }
    if (demo && !d.tema) {
      add(nota("Scegliete il tema:"));
      var gt = el("div", { class: "tabellone-arg" });
      lista("democrazia").forEach(function (t, i) { gt.appendChild(el("button", { class: "tabellone-nb", onclick: function () { fai({ t: "tema", i: i }); } }, [el("span", { text: t[0] })])); });
      gt.appendChild(el("button", { class: "tabellone-nb", onclick: function () { fai({ t: "tema" }); } }, [el("span", { text: "🎲 A caso" })]));
      add(gt); return;
    }
    if (demo) add(grande("🗳️ " + d.tema[0], "domanda"));
    d.voti = d.voti || {};
    var manca = S.players.filter(function (p) { return !(p.id in d.voti); });
    // 📱 chi ha il telefono vota da lì; dal PC votano gli altri (e, se serve, «vota dal PC» anche per chi ha il telefono)
    UI.dalPC = UI.dalPC || {};
    var daPC = manca.filter(function (p) { return !legato(p.id) || UI.dalPC[c.kk + "|" + p.id]; }), aspettaTel = manca.filter(function (p) { return daPC.indexOf(p) < 0; });
    if (manca.length && !d.svelato && !daPC.length) {
      add(nota("Votati " + (S.players.length - manca.length) + " su " + S.players.length + "."));
      add(grande("📱 Votano dal telefono: " + aspettaTel.map(function (p) { return p.nome; }).join(", ")));
      add(noTel(riga(aspettaTel.map(function (p) { return tasto("🖥️ Vota dal PC per " + p.nome, function () { UI.dalPC[c.kk + "|" + p.id] = 1; UI.chiaveCarta = null; carta(); }); }))));
      add(riga([tasto("📣 Chiudi il voto", function () { fai({ t: "svela" }); }, "forte")]));
      return;
    }
    if (manca.length && !d.svelato) {
      var v = daPC[0];
      add(nota("Votati " + (S.players.length - manca.length) + " su " + S.players.length + "." + (aspettaTel.length ? " 📱 Dal telefono: " + aspettaTel.map(function (p) { return p.nome; }).join(", ") + "." : "")));
      if (UI.aperto !== c.kk + "|" + v.id) {
        add(grande(soloTv() ? "🤫 Si vota sul telecomando: passatelo a " + v.nome : "🙈 Tocca a " + v.nome + " votare: gli altri girano la testa"));
        add(noTel(riga([tasto("Sono " + v.nome + ": voto", function () { UI.aperto = c.kk + "|" + v.id; UI.chiaveCarta = null; carta(); }, "forte"),
          tasto("Salta " + v.nome, function () { fai({ t: "vota", da: v.id, per: null }); })])));
      } else {
        add(nota(v.nome + ", " + (demo ? "scegli:" : "chi vuoi far bere?") + " (il voto sparisce subito)"));
        if (demo) add(noTel(riga([tasto(d.tema[1], function () { UI.aperto = null; fai({ t: "vota", da: v.id, per: 1 }); }), tasto(d.tema[2], function () { UI.aperto = null; fai({ t: "vota", da: v.id, per: 2 }); })])));
        else add(noTel(nomiBottoni(S.players, function (p) { UI.aperto = null; fai({ t: "vota", da: v.id, per: p.id }); })));
      }
      if (S.players.length - manca.length >= 2 || aspettaTel.length) add(riga([tasto(S.players.length - manca.length >= 2 ? "📣 Svela adesso" : "📣 Chiudi il voto", function () { fai({ t: "svela" }); })]));
      return;
    }
    if (!d.svelato) { add(tasto("📣 Svela i voti", function () { fai({ t: "svela" }); }, "forte")); return; }
    var ord = (d.ord || votanti(c)).filter(function (id) { return pById(id) && d.voti[id] != null; });
    if (!d.svf) {   // 📣 uno alla volta, in ordine a caso: niente conti e niente colori finché non è uscito l'ultimo
      var ora = el("div", { class: "tabellone-sv-ora", text: "…" }), gr = el("div", { class: "tabellone-sv" }), posti = ord.map(function () { var x = el("div", { class: "tabellone-sv-p" }); gr.appendChild(x); return x; });
      add(ora); add(gr);
      sfila(c.kk + "|voti", ord.length, ord.length > 6 ? 1300 : 1600, function (i) {
        var v1 = d.voti[ord[i]], p = pById(demo ? ord[i] : v1); if (!p) return;
        testo(ora, demo ? p.nome + ": " + d.tema[v1] : "🗳️ Un voto per " + p.nome);   // (nel Voto segreto chi l'ha scritto resta segreto)
        posti[i].appendChild(disco(p.gt, 30)); posti[i].appendChild(el("b", { text: p.nome })); if (demo) posti[i].appendChild(el("span", { text: d.tema[v1] })); posti[i].classList.add("su");
      }, function () { fai({ t: "svelaFine", kk: c.kk }); });
      return;
    }
    var nd = noto(c, s), beve_ = "🍻 " + (nd && !nd.pari && nd.chi.length < 2 ? "Beve " : "Bevono ");
    function esce(tx) { add(el("div", { class: "tabellone-grande tabellone-mazzo-fatto", text: tx })); }
    if (!ord.length) { esce("Nessuno ha votato: non beve nessuno"); return; }
    if (demo) {
      var chi1 = ord.filter(function (id) { return d.voti[id] === 1; }), chi2 = ord.filter(function (id) { return d.voti[id] === 2; });
      esce(!nd ? "🤝 Tutti d'accordo: non beve nessuno" : nd.pari ? "⚖️ Pareggio: bevono tutti" : beve_ + conPiu(nd.chi));
      add(el("div", { class: "tabellone-lati" }, [[1, chi1, chi2], [2, chi2, chi1]].map(function (x) {
        return el("div", { class: "tabellone-latob" + (x[1].length && x[1].length < x[2].length ? " beve" : "") }, [grande(d.tema[x[0]] + ": " + x[1].length), nota(!x[1].length ? "Nessuno" : x[1].length === x[2].length ? "Pari" : x[1].length < x[2].length ? "Minoranza: beve" : "Maggioranza"),
          el("div", { class: "tabellone-voti" }, x[1].map(function (id) { return el("div", { class: "tabellone-voto" }, [disco(pById(id).gt, 30), el("b", { text: nome(id) })]); }))]);
      })));
    } else {
      var conti = {}; ord.forEach(function (id) { conti[d.voti[id]] = (conti[d.voti[id]] || 0) + 1; });
      esce(beve_ + conPiu(nd.chi));
      add(el("div", { class: "tabellone-voti" }, Object.keys(conti).filter(pById).sort(function (x, y) { return conti[y] - conti[x]; }).map(function (id) { return el("div", { class: "tabellone-voto" }, [disco(pById(id).gt, 30), el("b", { text: nome(id) }), el("span", { text: conti[id] + (conti[id] === 1 ? " voto" : " voti") })]); })));
    }
  }

  // «Chi beve?»: i tasti pronti dalla regola, tutti i nomi (+1 col tocco, −1 piccolo), annulla e avanti
  function striscia(s, preset) {
    var c = S.cas, io = pById(c.chi), solo = ["casa", "retegui", "toty", "ruota", "quiz", "serenata", "mani", "muovi", "vuota", "arrivo", "antitoty"].indexOf(s.tipo) >= 0 || !!s.preset || s.tipo === "penitenza" || s.tipo === "compagno" || s.tipo === "tieni" || s.tipo === "rima" || s.tipo === "leftright" || s.tipo === "tell" || s.tipo === "roulette" || s.tipo === "nomignolo" || s.tipo === "tentacolo" || s.tipo === "cartabassa" || s.tipo === "daltony" || s.tipo === "voto" || s.tipo === "democrazia" || !!s.sorteggio || !!s.bevono;   // (coi nomi già sulla casella: niente doppioni)   // (le penitenze che durano: niente «Chi beve?», si legge e avanti)
    var tutti = [{ t: "🍻 " + io.nome + " +1", chi: "io", n: 1 }, { t: "🍻 Bevono tutti +1", chi: "tutti", n: 1 }];
    var vis = {}, lst = [];
    preset.concat(tutti).forEach(function (x) { var k = JSON.stringify([x.chi, x.n]); if (!vis[k]) { vis[k] = 1; lst.push(x); } });
    var pr = el("div", { class: "tabellone-preset" }, [el("span", { class: "tabellone-cb", text: "Chi beve?" })]);
    lst.forEach(function (x) { pr.appendChild(el("button", { class: "tabellone-p" + (x.forte ? " forte" : ""), text: x.t, onclick: function () { fai({ t: "preset", chi: x.chi, n: x.n }); } })); });
    var gr = el("div", { class: "tabellone-tessere" });
    UI.tessere = {};
    S.players.forEach(function (p) {
      var n = el("span", { class: "tabellone-tn", text: fmtN(p.shot) });
      var meno = el("span", { class: "tabellone-meno", role: "button", "aria-label": "Togli uno shottino a " + p.nome, text: "−", onclick: function (e) { e.stopPropagation(); fai({ t: "beve", id: p.id, n: -1 }); } });
      var b = el("button", { class: "tabellone-tes" + (p.id === c.chi ? " io" : ""), onclick: function () { fai({ t: "beve", id: p.id, n: 1 }); } }, [disco(p.gt, 30), el("span", { class: "tabellone-tnome", text: p.nome }), el("span", { class: "tabellone-tpiu" }, [bicchierino(), n]), meno]);
      UI.tessere[p.id] = { b: b, n: n };
      gr.appendChild(b);
    });
    UI.annulla2 = el("button", { class: "tabellone-annulla", text: "↶ Annulla l'ultimo", onclick: function () { fai({ t: "annulla" }); } });
    UI.annulla2.disabled = !S.log.length;
    var fine = pById(c.da).pos >= passi(), fermoRR = (c.d.rr && (c.d.rr.attesa || daDare(c))) || (c.d.cb && !c.d.cb.fine);
    var av = c.d.poi ? el("button", { class: "btn btn-primario tabellone-avanti", text: "▶ La sfida della casella " + io.pos, onclick: function () { fai({ t: "vaiSfida" }); } })
      : el("button", { class: "btn btn-primario tabellone-avanti", text: c.d.ritiro ? "Passa il turno ▶" : fine ? "🏁 Fine partita ▶" : "Avanti ▶", onclick: function () { fai({ t: "avanti" }); } });
    var cf = daConfermare(c); if (cf) av = el("button", { class: "btn btn-primario tabellone-avanti", text: cf.tx, onclick: function () { fai({ t: cf.t }); } });   // (qui si conferma, poi torna «Avanti»)
    if (staUscendo(c)) fermoRR = true;
    if (fermoRR) av.disabled = true;
    UI.stato = el("div", { class: "tabellone-stati" });   // ✅ ✋ già segnati, o da segnare a mano
    if (solo) { UI.tessere = {}; return el("div", { class: "tabellone-striscia" }, [UI.stato, el("div", { class: "tabellone-piede" }, [UI.annulla2, el("span", { class: "tabellone-suggerimento", text: s.tipo === "rima" ? "Toccate «Fatto male» o «Si rifiuta», poi il nome" : s.preset || ["casa", "retegui", "toty", "antitoty", "ruota", "quiz", "serenata", "muovi", "vuota", "arrivo", "tell", "roulette", "cartabassa", "daltony", "voto", "democrazia"].indexOf(s.tipo) >= 0 || s.tipo === "mani" && !s.sorteggio ? "" : s.sorteggio ? "Alla fine si conferma chi beve" : s.tipo === "leftright" ? "Un tocco sul nome: cambia lato" : s.bevono ? "Un tocco sul nome: lo shottino è segnato" : s.tipo === "tieni" ? "Si usa una volta sola, sulla sfida di un altro" : s.pen === "mano" ? "Si clicca la ✋🏼 sotto il nome ogni volta che la usa" : "Il segno resta sotto il nome: si clicca quando sbaglia" }), av])]); }
    return el("div", { class: "tabellone-striscia" }, [UI.stato, pr, gr, el("div", { class: "tabellone-piede" }, [UI.annulla2, el("span", { class: "tabellone-suggerimento", text: "Tocca un nome: +1 shottino" }), av])]);
  }

  // 🃏 CARTA PIÙ BASSA: una carta napoletana a testa (quelle della Scopa), si girano una alla volta a tempo fisso; l'esito solo alla fine
  var CARTA_MS = 550, CARTA_ULTIMA = 1300;
  function carteGiro(w, c, s) {
    var cb = c.d.cb;
    if (!cb && !c.d.mz) {   // (si chiede ogni volta: è lo stesso tocco che dà le carte; acceso quello dell'ultima volta)
      w.appendChild(grande("🃏 Chi pesca le carte?"));
      if (soloTv()) w.appendChild(nota("Il computer, o avete un mazzo di carte napoletane? Si sceglie dal telecomando."));
      w.appendChild(riga([tasto("🖥️ Le pesca il computer", function () { fai({ t: "carteDai" }); }, S.carteModo === "mazzo" ? "" : "forte"),
        tasto("🃏 Abbiamo un mazzo di carte napoletane", function () { fai({ t: "carteMazzo" }); }, S.carteModo === "mazzo" ? "forte" : "")]));
      return;
    }
    if (!cb) {
      var mz = c.d.mz, sel = mz.sel.filter(pById);
      if (mz.fine) {
        w.appendChild(el("div", { class: "tabellone-grande tabellone-mazzo-fatto", text: "🍻 " + (sel.length > 1 ? "Bevono " : "Beve ") + sel.map(nome).join(" e ") }));
        w.appendChild(nota("Sbagliato? «Annulla l'ultimo» e si riscelgono i nomi."));
        return;
      }
      w.appendChild(grande("Una carta a testa dal vostro mazzo. Chi ha la più bassa?"));
      w.appendChild(nota(soloTv() ? "Si sceglie dal telecomando: a pari se ne toccano di più, poi si conferma." : "Toccate chi beve: a pari se ne toccano di più. Tocco sbagliato? Di nuovo sul nome. Poi confermate."));
      w.appendChild(nomiBottoni(S.players, function (p) { fai({ t: "mazzoNome", id: p.id }); }, function (p) { return sel.indexOf(p.id) >= 0; }));
      if (!sel.length) w.appendChild(tasto("↩ Le pesca il computer", function () { fai({ t: "carteMazzo", no: 1 }); }));
      return;
    }
    var gente = S.players.filter(function (p) { return cb.c[p.id]; }), bassi = cb.fine ? carteBasse(c) : [], g = el("div", { class: "tabellone-napoli", style: "--n:" + (gente.length > 6 ? Math.ceil(gente.length / 2) : gente.length) });
    if (!UI.cb || UI.cb.k !== cb.k) UI.cb = { k: cb.k, t: Date.now() + 700, parte: false };
    function quando(i) { return UI.cb.t + i * CARTA_MS + (i === gente.length - 1 ? CARTA_ULTIMA - CARTA_MS : 0); }
    var nodi = gente.map(function (p, i) {
      var su = cb.fine || Date.now() >= quando(i);
      var n = el("div", { class: "tabellone-nap" + (su ? " su" : "") + (cb.fine ? bassi.indexOf(p.id) >= 0 ? " bassa" : " salva" : "") }, [el("div", { class: "tabellone-nap-c" }, [el("i"), el("img", { src: "carte/" + cb.c[p.id] + ".jpg", alt: "" })]), el("b", { text: p.nome })]);
      g.appendChild(n); return n;
    });
    w.appendChild(g);
    if (cb.fine) { w.appendChild(grande("🍻 " + (bassi.length > 1 ? "Bevono " : "Beve ") + bassi.map(nome).join(" e "))); w.appendChild(nota("Già segnato: " + (s.shot || 1) + " a testa" + (c.doppio ? ", raddoppiato" : "") + ".")); return; }
    var iv = setInterval(function () { nodi.forEach(function (n, i) { if (Date.now() >= quando(i) && !n.classList.contains("su")) { n.classList.add("su"); suonoColpo("carta"); } }); }, 60); UI.int.push(iv);
    if (!UI.cb.parte) { UI.cb.parte = true; setTimeout(function () { fai({ t: "carteEsito", k: cb.k }); }, Math.max(0, quando(gente.length - 1) - Date.now() + 900)); }
  }

  // 🔫 ROULETTE RUSSA: il tamburo a sei colpi. Gira con transform, sempre lo stesso tempo, gli stessi giri e lo stesso suono; l'esito arriva solo da fermo
  function tamburo(clic, fine, colpo, attesa) {
    var b = '<circle cx="50" cy="50" r="47" fill="url(#tbg)" stroke="#8d93ad" stroke-width="2"/>';
    for (var i = 1; i <= 6; i++) {
      var an = (i - 1) * Math.PI / 3 - Math.PI / 2, x = (50 + 29 * Math.cos(an)).toFixed(2), y = (50 + 29 * Math.sin(an)).toFixed(2);
      var usato = i <= clic && !(attesa && i === clic), eColpo = fine && i === colpo;   // (mentre gira, il colpo in canna è uguale a quelli non provati)
      b += '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (eColpo ? "#ff5a3d" : usato ? "#3a4060" : "#0b0e1c") + '" stroke="' + (eColpo ? "#ffd36b" : "#aab0c8") + '" stroke-width="2"/>';
      if (usato && !eColpo) b += '<path d="M' + (x - 4) + " " + (y - 4) + "l8 8m0-8l-8 8" + '" stroke="#aab0c8" stroke-width="2" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 100 100"><defs><radialGradient id="tbg"><stop offset="0" stop-color="#5b6180"/><stop offset="1" stop-color="#262b44"/></radialGradient></defs>' + b + '<circle cx="50" cy="50" r="7" fill="#0b0e1c" stroke="#8d93ad" stroke-width="2"/></svg>';
  }
  // 🔊 i suoni (31 dic 2026, il proprietario: «giusto due suoni, tipo alla pistola del revolver, quando dai le carte, alla ruota che fa il rumore»):
  // escono solo dal computer della TV, corti e fatti al momento (niente file). Si spengono da «Altro» sul telecomando o col 🔊 in alto (S.muto)
  var SUONI = { ruota: [2100, .028, .7, "bandpass"], dado: [700, .05, 2, "bandpass"], posa: [320, .09, 2.4, "lowpass"], passo: [480, .05, 1, "lowpass"], carta: [3400, .11, .24, "highpass"] };   // [tono, durata, volume, filtro]
  var CAMPANA = { fermata: [[784, 0], [1175, .11]], brutta: [[330, 0], [247, .16]] };   // (due note: la ruota si ferma; ha sbagliato/beve)
  function suonoColpo(tipo, fra) {   // lo scatto del tamburo, il clic a vuoto, il botto, la ruota, il dado, i passi, le carte
    if (S && S.muto) return; if (window.__tabSuoni) window.__tabSuoni.push([tipo, Date.now() + Math.round((fra || 0) * 1000)]);
    var x = SG.audioCtx && SG.audioCtx(); if (!x) return;
    try {
      if (CAMPANA[tipo]) { CAMPANA[tipo].forEach(function (n) { var o = x.createOscillator(), g = x.createGain(), t0 = x.currentTime + n[1]; o.type = "triangle"; o.frequency.value = n[0]; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.22, t0 + .01); g.gain.exponentialRampToValueAtTime(.001, t0 + .5); o.connect(g); g.connect(x.destination); o.start(t0); o.stop(t0 + .55); }); return; }
      var P5 = SUONI[tipo]; if (P5) {
        var t5 = x.currentTime + (fra || 0), n5 = Math.round(x.sampleRate * P5[1]), b5 = x.createBuffer(1, n5, x.sampleRate), d5 = b5.getChannelData(0);
        for (var j = 0; j < n5; j++) d5[j] = (Math.random() * 2 - 1) * (tipo === "carta" ? Math.sin(Math.PI * j / n5) : Math.pow(1 - j / n5, 2.5));
        var s5 = x.createBufferSource(), f5 = x.createBiquadFilter(), g5 = x.createGain(); s5.buffer = b5; f5.type = P5[3]; f5.frequency.value = P5[0]; f5.Q.value = P5[3] === "bandpass" ? 2.5 : .7; g5.gain.value = P5[2]; s5.connect(f5); f5.connect(g5); g5.connect(x.destination); s5.start(t5); return;
      }
      var t = x.currentTime + (fra || 0), dur = tipo === "botto" ? .55 : .035, n = Math.round(x.sampleRate * dur), buf = x.createBuffer(1, n, x.sampleRate), dd = buf.getChannelData(0);
      for (var i = 0; i < n; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, tipo === "botto" ? 3 : 2);
      var so = x.createBufferSource(), fi = x.createBiquadFilter(), ga = x.createGain(); so.buffer = buf;
      fi.type = tipo === "botto" ? "lowpass" : "bandpass"; fi.frequency.value = tipo === "botto" ? 900 : tipo === "clic" ? 1500 : 2600; ga.gain.value = tipo === "botto" ? .8 : tipo === "clic" ? .6 : .22;
      so.connect(fi); fi.connect(ga); ga.connect(x.destination); so.start(t);
    } catch (e) {}
  }
  function roulette(w, c, chi) {
    var r = c.d.rr || { clic: 0, dati: [] }, gira = r.attesa, vuoti = gira ? r.clic - 1 : r.fine === "colpo" ? r.clic - 1 : r.clic, resto = daDare(c);
    var tam = el("div", { class: "tabellone-tamburo", html: tamburo(r.clic, r.fine, r.colpo, gira) });
    function ango(n) { return -(Math.max(1, n) - 1) * 60 - n * 720; }
    var quadro = el("div", { class: "tabellone-tamb" }, [el("i", { class: "tabellone-cane" }), tam]);
    var lato = el("div", { class: "tabellone-tamb-l" });
    w.appendChild(el("div", { class: "tabellone-roulette" + (r.fine === "colpo" ? " botto" : "") }, [quadro, lato]));
    if (gira) {
      if (!UI.rr || UI.rr.k !== gira) {
        UI.rr = { k: gira, t: Date.now() };
        for (var q = 0; q < 12; q++) suonoColpo("tac", .05 + 1.75 * (1 - Math.pow(1 - (q + 1) / 13, .5)));
        setTimeout(function () { UI.rr = UI.rr || {}; if (!S || !S.cas || !S.cas.d.rr || S.cas.d.rr.attesa !== gira) return; var botto = S.cas.d.rr.clic === S.cas.d.rr.colpo; suonoColpo(botto ? "botto" : "clic"); fai({ t: "grillettoEsito", k: gira }); if (botto) { try { if (navigator.vibrate) navigator.vibrate([60, 40, 120]); } catch (e) {} } }, GRILLETTO_MS);
      }
      var resta = Math.max(0, 1800 - (Date.now() - UI.rr.t));
      tam.style.transform = "rotate(" + ango(r.clic - 1) + "deg)";
      requestAnimationFrame(function () { requestAnimationFrame(function () { tam.style.transition = "transform " + resta + "ms cubic-bezier(.2,.7,.25,1)"; tam.style.transform = "rotate(" + ango(r.clic) + "deg)"; }); });
    } else tam.style.transform = "rotate(" + ango(r.clic) + "deg)";
    lato.appendChild(grande(gira ? "…" : r.fine === "colpo" ? "💥 BANG!" : !r.clic ? "Sei colpi, uno è carico" : r.fine ? "😅 Salvo!" : "Clic… a vuoto"));
    if (r.fine === "colpo") lato.appendChild(nota("🍻 " + chi.nome + " beve " + Math.max(1, r.clic - 1) + (c.doppio ? " (raddoppiato)" : "") + ": già segnato."));
    else if (r.fine) {
      lato.appendChild(nota("Il colpo era il numero " + r.colpo + "."));
      if (resto) { lato.appendChild(nota("🥃 " + chi.nome + " ne ha " + resto + (resto === 1 ? " da dare" : " da dare") + ": a chi?")); lato.appendChild(nomiBottoni(S.players.filter(function (p) { return p.id !== chi.id; }), function (p) { fai({ t: "roulettaDai", id: p.id }); })); }
      else lato.appendChild(nota("🥃 Dati tutti e " + r.clic + "."));
    } else {
      lato.appendChild(nota("🥃 Accumulati: " + vuoti + " · colpi provati: " + vuoti + " su " + ROULETTE_MAX));
      var g1 = tasto("🔫 Premi il grilletto", function () { fai({ t: "grilletto" }); }, "forte"), g2 = tasto("✋🏼 Mi fermo", function () { fai({ t: "roulettaFermo" }); }, "ok");
      g1.disabled = !!gira; g2.disabled = !!gira || !r.clic;
      lato.appendChild(riga([g1, g2]));
    }
  }

  // 🔫 SEI COLPI: ogni colpo fa bere chi spara o un amico scelto dal gioco. Mentre gira tutto è identico; il nome esce solo da fermo
  function tamburo6(dati, io) {
    var b = '<circle cx="50" cy="50" r="47" fill="url(#tbg)" stroke="#8d93ad" stroke-width="2"/>';
    for (var i = 0; i < 6; i++) {
      var an = i * Math.PI / 3 - Math.PI / 2, x = (50 + 29 * Math.cos(an)).toFixed(2), y = (50 + 29 * Math.sin(an)).toFixed(2), u = i < dati.length, suo = u && dati[i] === io;
      b += '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (u ? suo ? "#e0225a" : "#ffb02e" : "#0b0e1c") + '" stroke="' + (u ? "#fff" : "#aab0c8") + '" stroke-width="2"/>';
    }
    return '<svg viewBox="0 0 100 100"><defs><radialGradient id="tbg"><stop offset="0" stop-color="#5b6180"/><stop offset="1" stop-color="#262b44"/></radialGradient></defs>' + b + '<circle cx="50" cy="50" r="7" fill="#0b0e1c" stroke="#8d93ad" stroke-width="2"/></svg>';
  }
  function roulette6(w, c, chi) {
    var r = c.d.r6 || { dati: [], attesa: 0 }, n = r.dati.length, gira = r.attesa, tot = RR_RISCHIO.length, k = gira ? n + 1 : n;
    var tam = el("div", { class: "tabellone-tamburo", html: tamburo6(r.dati, chi.id) }), lato = el("div", { class: "tabellone-tamb-l" });
    function ango(q) { return -(Math.max(1, q) - 1) * 60 - q * 720; }
    w.appendChild(el("div", { class: "tabellone-roulette" + (n && !gira ? " botto" : "") }, [el("div", { class: "tabellone-tamb" }, [el("i", { class: "tabellone-cane" }), tam]), lato]));
    if (gira) {
      if (!UI.rr || UI.rr.k !== gira) {
        UI.rr = { k: gira, t: Date.now() };
        for (var q = 0; q < 12; q++) suonoColpo("tac", .05 + 1.75 * (1 - Math.pow(1 - (q + 1) / 13, .5)));
        setTimeout(function () { if (!S || !S.cas || !S.cas.d.r6 || S.cas.d.r6.attesa !== gira) return; suonoColpo("botto"); fai({ t: "colpo6Esito", k: gira }); }, GRILLETTO_MS);
      }
      var resta = Math.max(0, 1800 - (Date.now() - UI.rr.t));
      tam.style.transform = "rotate(" + ango(n) + "deg)";
      requestAnimationFrame(function () { requestAnimationFrame(function () { tam.style.transition = "transform " + resta + "ms cubic-bezier(.2,.7,.25,1)"; tam.style.transform = "rotate(" + ango(n + 1) + "deg)"; }); });
    } else tam.style.transform = "rotate(" + ango(n) + "deg)";
    lato.appendChild(el("div", { class: "tabellone-grande" + (n && !gira ? " tabellone-colpito" : ""), text: gira ? "…" : n ? "💥 Beve " + nome(r.dati[n - 1]) + "!" : "Sei colpi: chi verrà colpito?" }));
    lato.appendChild(nota(gira ? "Colpo " + k + " di " + tot : r.fine ? (n >= tot ? "Finiti i sei colpi." : "✋🏼 " + chi.nome + " si ferma dopo " + n + " colpi.") : "Colpo " + (n + 1) + " di " + tot + (n < RR_OBBLIGO ? " · i primi tre si sparano per forza" : " · il rischio sale: ti fermi o spari?")));
    if (n) lato.appendChild(el("div", { class: "tabellone-voti" }, r.dati.map(function (id, i) { var p = pById(id); return el("div", { class: "tabellone-voto" + (id === chi.id ? " suo" : "") }, [el("span", { text: String(i + 1) }), p ? disco(p.gt, 26) : null, el("b", { text: nome(id) })]); })));
    if (r.fine) return;
    var g1 = tasto("🔫 " + (n < RR_OBBLIGO ? "Spara il colpo " + (gira ? k : n + 1) : "Sparo ancora"), function () { fai({ t: "colpo6" }); }, "forte"), g2 = n >= RR_OBBLIGO ? tasto("✋🏼 Stop", function () { fai({ t: "colpo6Stop" }); }, "ok") : null;
    g1.disabled = !!gira; if (g2) g2.disabled = !!gira;
    lato.appendChild(riga(g2 ? [g1, g2] : [g1]));
    if (gira) return;
    // se nessuno tocca: i colpi obbligati partono da soli, poi «Stop» (il conto si legge solo negli ultimi 10 secondi)
    var ck = c.kk + "|" + n; if (!UI.r6 || UI.r6.k !== ck) UI.r6 = { k: ck, t: Date.now() + (n ? RR_ATTESA : RR_ATTESA_PRIMA) };
    var conto_ = nota(" "); lato.appendChild(conto_);
    UI.int.push(setInterval(function () {
      var m = Math.ceil((UI.r6.t - Date.now()) / 1000);
      if (m <= 10) testo(conto_, "⏱️ " + (n < RR_OBBLIGO ? "Spara da solo tra " : "Si ferma da solo tra ") + Math.max(0, m));
      if (m <= 0) fai({ t: n < RR_OBBLIGO ? "colpo6" : "colpo6Stop" });
    }, 250));
  }

  // =========================================================
  //  LE RUOTE (dei nomi e degli shottini): girano solo con transform, il risultato lo decide l'azione
  // =========================================================
  // 🎡 la ruota (14 dic 2026, il proprietario: «Prendi quelle che abbiamo già sulla ruota della fortuna, sulla miniasta… i numeri si
  // ripetono più volte, i nomi si ripetono più volte, così c'è sempre più suspense»): la ruotina della Mini Asta (js/games/asta.js,
  // pianoRuota + discoRuota + ruotina), portata qui. Ogni voce ha lo stesso numero di spicchi (le probabilità di prima), in giro
  // ripetuto (due uguali mai vicini); i nomi DENTRO gli spicchi, accorciati con «…»; pallini d'oro su cui batte la lancetta.
  // Dove si ferma lo decide l'azione (stato salvato: «piano»), e si ferma appena entrata o quasi uscita dallo spicchio: fino
  // all'ultimo non si capisce. Si anima solo il transform del disco.
  function VOCI_SHOT() { return RUOTA_SHOT.map(String); }
  var COL_RUOTA = ["#e0225a", "#7c5cff", "#1c9fd6", "#e0a90a", "#22a37a", "#ff7a2f", "#d6409f", "#3c8ce7", "#8e6cff", "#5fa83b"];   // (come la Mini Asta)
  var PALLINI_SPICCHIO = 2, RUOTA_MS = 6000;
  function ripRuota(N) { return N <= 2 ? 8 : N === 3 ? 5 : N === 4 ? 4 : N <= 6 ? 3 : 2; }
  function pianoRuota(N, v) {
    var rip = ripRuota(N), quale = caso(rip), fra = caso(2) ? 0.08 + Math.random() * 0.14 : 0.78 + Math.random() * 0.14;
    return { K: N * rip, sp: quale * N + v, fra: Math.round(fra * 1000) / 1000, giri: 5 + caso(2) };
  }
  function giroRuota(N) { var v = caso(N); return { v: v, piano: pianoRuota(N, v) }; }
  function chiaroDi(c, f) { var n = parseInt(String(c).slice(1), 16) || 0, r = n >> 16, g = n >> 8 & 255, b = n & 255; return "rgb(" + Math.round(r + (255 - r) * f) + "," + Math.round(g + (255 - g) * f) + "," + Math.round(b + (255 - b) * f) + ")"; }
  function discoRuota(cv, K, voci, lato, vinto) {
    var N = voci.length, dpr = Math.min(2, window.devicePixelRatio || 1), r = lato / 2, passo = Math.PI * 2 / K;
    cv.width = cv.height = Math.round(lato * dpr); cv.style.width = cv.style.height = lato + "px";
    var c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, lato, lato); c.translate(r, r);
    var corte = voci.every(function (v) { return v.length <= 2; }), fs = Math.round(lato * (corte ? 0.1 : K > 16 ? 0.052 : 0.064));
    for (var j = 0; j < K; j++) {
      var i = j % N, a0 = -Math.PI / 2 + j * passo, col = COL_RUOTA[i % COL_RUOTA.length], g = c.createRadialGradient(0, 0, r * 0.15, 0, 0, r);
      g.addColorStop(0, chiaroDi(col, 0.45)); g.addColorStop(1, col);
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 2, a0, a0 + passo); c.closePath(); c.fillStyle = g; c.fill(); c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 2; c.stroke();
      c.save(); c.rotate(a0 + passo / 2); c.textAlign = "right"; c.textBaseline = "middle"; c.font = "900 " + fs + "px system-ui,sans-serif";
      var t = voci[i], mx = r * 0.5;
      for (var f2 = fs; c.measureText(t).width > mx && f2 > fs * 0.6; ) { f2 -= 1; c.font = "900 " + f2 + "px system-ui,sans-serif"; }   // (un nome lungo: prima un po' più piccolo, poi coi puntini)
      if (c.measureText(t).width > mx) { while (t.length > 1 && c.measureText(t + "…").width > mx) t = t.slice(0, -1); t = t.replace(/\s+$/, "") + "…"; }   // (accorciato bene)
      c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 3; c.fillStyle = "#fff"; c.fillText(t, r - lato * 0.08, 0); c.restore();
      if (vinto != null && j !== vinto) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 2, a0, a0 + passo); c.closePath(); c.fillStyle = "rgba(8,10,22,.62)"; c.fill(); }
    }
    var pg = Math.max(4, Math.round(lato * 0.024 * 10) / 10), rp = r - 5 - pg;
    c.save(); c.shadowColor = "rgba(0,0,0,.5)"; c.shadowBlur = 3; c.shadowOffsetY = 1;
    for (var h = 0; h < K * PALLINI_SPICCHIO; h++) {
      var an = -Math.PI / 2 + h * passo / PALLINI_SPICCHIO, rr = h % PALLINI_SPICCHIO ? pg / 2 : pg, px = Math.cos(an) * rp, py = Math.sin(an) * rp, gp = c.createRadialGradient(px - rr * 0.35, py - rr * 0.35, rr * 0.1, px, py, rr);
      gp.addColorStop(0, "#fffbe6"); gp.addColorStop(0.55, "#ffd66b"); gp.addColorStop(1, "#d99a12");
      c.beginPath(); c.arc(px, py, rr, 0, Math.PI * 2); c.fillStyle = gp; c.fill();
    }
    c.restore();
  }
  // voci: le scritte; idx: quella che esce; k: la chiave del giro (girata una volta sola); pi: il piano salvato nello stato; grande: sopra il tabellone
  var DOPO_RUOTA = 140;   // (il posto per l'esito e il tasto sotto la ruota: «🥃 3 shottini», la frase, «Gira la ruota dei nomi»)
  function telefono() { return !!(window.matchMedia && window.matchMedia("(max-aspect-ratio:1/1)").matches); }   // (lo stesso confine dello stile)
  function ruotaNodo(voci, idx, k, dopo, pi, grande) {
    var N = voci.length;
    pi = pi || { K: N * ripRuota(N), sp: idx, fra: 0.5, giri: 5 };   // (partite salvate prima della ruota nuova)
    var K = pi.K, passoG = 360 / K, fin = pi.giri * 360 - (pi.sp + pi.fra) * passoG;
    var w = window.innerWidth || 360, h = window.innerHeight || 640;
    var largo = !telefono() && !grande;   // (🖥️ sulla TV la ruota della casella prende tutta l'altezza della carta, la regola e l'esito a sinistra)
    var lato = Math.round(telefono() && !grande ? Math.max(200, Math.min(w - 64, h * 0.62)) : w < 700 ? Math.max(200, Math.min(w * 0.8 - 22, h * 0.42)) : grande ? Math.min(900, h * (soloTv() ? 0.66 : 0.56)) : Math.max(220, Math.min(380, w * 0.21, h * 0.33)));
    var cv = el("canvas", { class: "rg-disco disco" }); cv.setAttribute("data-voci", voci.join(",")); cv.setAttribute("data-spicchi", K);
    discoRuota(cv, K, voci, lato, null);
    var luci = ""; for (var q = 0; q < 24; q++) { var an = q * Math.PI * 2 / 24; luci += '<circle cx="' + (50 + 48.3 * Math.sin(an)).toFixed(2) + '" cy="' + (50 - 48.3 * Math.cos(an)).toFixed(2) + '" r="1.35" class="' + (q % 2 ? "rg-l2" : "rg-l1") + '"/>'; }
    var freccia = el("div", { class: "rg-freccia" }), perno = el("div", { class: "rg-gira", text: "?" });
    var tutto = el("div", { class: "rg-tutto tabellone-rg", style: "width:" + (lato + 22) + "px;height:" + (lato + 22) + "px" }, [el("div", { class: "rg-bordo", html: '<svg viewBox="0 0 100 100">' + luci + "</svg>" }), cv, freccia, perno]);
    // 📱 sul telefono la ruota si fa grande quanto lo spazio libero nella carta, col posto per l'esito e il tasto sotto (niente scorrimento)
    var adattata = false, fermo = false;
    function adatta() {
      if (!adattata && largo) {
        var cl = tutto.closest(".tabellone-c-corpo"); if (!cl || !document.body.contains(cl) || !cl.clientHeight) return;
        adattata = true; lato = Math.max(200, Math.floor(Math.min(cl.clientHeight - 40, cl.clientWidth * 0.62)));
        tutto.style.width = tutto.style.height = (lato + 22) + "px"; cl.style.setProperty("--ruota", (lato + 22) + "px"); discoRuota(cv, K, voci, lato, fermo ? pi.sp : null); return;
      }
      if (adattata || !telefono() || grande) return;
      var corpo = tutto.parentNode && tutto.closest(".tabellone-c-corpo"), wg = tutto.parentNode; if (!corpo || !document.body.contains(corpo)) return;
      adattata = true;
      var dopoC = wg.querySelector(".tabellone-dopo-ruota") ? 0 : DOPO_RUOTA;
      var rc = corpo.getBoundingClientRect(), fondo = wg.getBoundingClientRect().bottom - rc.top + corpo.scrollTop;
      var troppo = fondo + dopoC - corpo.clientHeight;
      if (troppo <= 0) return;
      var nuovo = Math.max(140, Math.floor(lato - troppo)); if (nuovo >= lato) return;
      lato = nuovo; tutto.style.width = tutto.style.height = (lato + 22) + "px"; discoRuota(cv, K, voci, lato, fermo ? pi.sp : null);
    }
    function fermata(vivo) {
      if (fermo) return; fermo = true; if (UI.gira === tutto) UI.gira = null; adatta();
      discoRuota(cv, K, voci, lato, pi.sp); tutto.classList.add("vinto"); perno.textContent = voci[idx].length <= 2 ? voci[idx] : "🎯";
      cv.style.transform = "rotate(" + fin.toFixed(2) + "deg)";
      if (vivo) { suonoColpo("fermata"); try { if (navigator.vibrate) navigator.vibrate([30, 40, 30]); } catch (e) {} }
      setTimeout(function () { if (document.body.contains(tutto)) { adatta(); dopo(); if (RETE) mandaTasti(false); } }, 0);
    }
    if (UI.giri[k]) { fermata(false); return tutto; }
    var parte = null, tacca = null;
    UI.gira = tutto;
    setTimeout(function () { if (!fermo && UI && document.body.contains(tutto)) { UI.giri[k] = true; fermata(true); } }, RUOTA_MS + 1500);   // (una finestra coperta non disegna: la ruota si ferma lo stesso)
    function giro(t) {
      if (fermo) return;
      if (!document.body.contains(tutto)) { if (parte !== null && t - parte > 200) return; }   // (tolta dallo schermo: si ferma)
      if (parte === null) { parte = t; adatta(); }
      var x = Math.max(0, Math.min(1, (t - parte) / RUOTA_MS)), e = 1 - Math.pow(1 - x, 3), ang = fin * e;
      cv.style.transform = "rotate(" + ang.toFixed(2) + "deg)";
      var tq = Math.floor(ang / (passoG / PALLINI_SPICCHIO));   // un tic per ogni pallino che passa sotto la lancetta
      if (tacca !== null && tq !== tacca && x < 1) { freccia.classList.remove("tic"); void freccia.offsetWidth; freccia.classList.add("tic"); if (t - (UI.ticT || 0) > 45) { UI.ticT = t; suonoColpo("ruota"); } }
      tacca = tq;
      if (x >= 1) { UI.giri[k] = true; fermata(true); return; }
      requestAnimationFrame(giro);
    }
    requestAnimationFrame(giro);
    return tutto;
  }
  function ruotaVelo() {
    var r = S.ruota, v = UI.velo;
    if (S.fase === "fine") return;
    if (!r) { if (UI.ruotaK) { UI.ruotaK = null; v.classList.remove("su"); svuota(v); } return; }
    if (UI.ruotaK === r.k) return;
    UI.ruotaK = r.k; svuota(v); v.classList.add("su");
    var voci = r.tipo === "shot" ? VOCI_SHOT() : r.voci.map(nome);
    var esito = el("div", { class: "tabellone-grande tabellone-velo-es" });
    var box = el("div", { class: "tabellone-velo-box" }, [el("h2", { text: r.tipo === "shot" ? "🥃 La ruota degli shottini" : "🎡 La ruota dei nomi" }),
      ruotaNodo(voci, r.v, "v" + r.k, function () { testo(esito, r.tipo === "shot" ? "🥃 " + RUOTA_SHOT[r.v] + " shottini" : "👉 " + voci[r.v]); }, r.piano, true),
      esito, el("div", { class: "tabellone-riga-t" }, [tasto("🔄 Gira ancora", function () { fai({ t: "ruota", tipo: r.tipo }); }), chiudiEt(tasto("✕ Chiudi", function () { fai({ t: "ruotaChiudi" }); }, "forte"))])]);
    v.appendChild(box);
  }

  // =========================================================
  //  LA FINE: chi è arrivato e la classifica di chi ha bevuto di più
  // =========================================================
  function fineVelo() {
    if (S.fase !== "fine") { if (UI.fineK) { UI.fineK = null; UI.velo.classList.remove("su", "fine"); svuota(UI.velo); } return; }
    var k = "fine" + S.arrivato; if (UI.fineK === k) return;
    UI.fineK = k; UI.ruotaK = null; var v = UI.velo; svuota(v); v.classList.add("su", "fine");
    var ord = S.players.slice().sort(function (a, b) { return b.shot - a.shot; });
    var ol = el("ol", { class: "tabellone-classifica" + (ord.length > 8 ? " fitta" : "") });
    ord.forEach(function (p) {
      var pos = 1 + ord.filter(function (q) { return q.shot > p.shot; }).length;
      ol.appendChild(el("li", { class: pos === 1 ? "primo" : "" }, [el("span", { class: "tabellone-med", text: ["🥇", "🥈", "🥉"][pos - 1] || pos + "°" }), disco(p.gt, 34), el("b", { text: p.nome }), el("span", { class: "tabellone-shot" }, [bicchierino(), el("b", { text: fmtN(p.shot) })])]));
    });
    var arr = pById(S.arrivato);
    v.appendChild(el("div", { class: "tabellone-velo-box largo" }, [
      el("h2", { text: S.amano ? "🏁 Partita finita: più avanti " + arr.nome : "🏁 " + arr.nome + (strada() ? " è arrivato " + capo(!arr.via).dove + "!" : polpo() ? " è arrivato al centro!" : " è arrivato alla " + passi() + "!") }),
      el("p", { class: "tabellone-c-nota", text: "🍻 Chi ha bevuto di più" }), ol,
      el("div", { class: "tabellone-riga-t" }, [S.amano ? tasto("↶ Torna al tabellone", function () { fai({ t: "riprendi" }); }) : null,
        tasto("🏆 Chiudi la partita", chiudi, "forte")])
    ]));
  }
  function chiudi() {
    scriviL(K_SALVA, null);
    telefoniChiudi();
    // la classifica del core: per posto sul tabellone (chi è arrivato è primo); i «punti» sono gli shottini bevuti
    var ord = S.players.slice().sort(function (a, b) { return (b.id === S.arrivato) - (a.id === S.arrivato) || davanti(a, b); });
    TV.fine(ord.map(function (p) {
      return { nome: p.nome, pos: p.id === S.arrivato ? 1 : 1 + ord.filter(function (q) { return q.id === S.arrivato || q.pos > p.pos; }).length, punti: p.shot };
    }));
  }

  // le domande del Quiz (Who's your president?, Tutto al contrario): si scaricano col pezzo del Quiz
  function primoQr() {   // 📺 la partita comincia: subito il QR del telecomando (solo sul computer)
    if ((window.__tabProva || {}).qr === false || !(SG.computer && SG.computer()) || !window.SGNet || (SGNet.disponibile && !SGNet.disponibile())) return;
    setTimeout(function () { if (S && !RETE) telefoniApri(); }, 300);
  }
  var quizInArrivo = null;
  function caricaQuiz(fn) {
    if (window.SG_QUIZ_DOM) return fn && fn();
    var C = window.SGCuore;
    if (!quizInArrivo && C && C.caricaPezzo) quizInArrivo = C.caricaPezzo("quiz").catch(function () { quizInArrivo = null; });
    if (quizInArrivo && fn) quizInArrivo.then(function () { if (window.SG_QUIZ_DOM) fn(); });
  }

  // =========================================================
  //  LA PARTITA: sullo stesso computer (t.giocatori = i nomi). Nel passo 2 i telefoni manderanno le azioni a fai()
  // =========================================================
  function locale(t) {
    TV = t; UI = null; RIME_IN = false;
    try { if (window.SGCuore && SGCuore.tieniAcceso) SGCuore.tieniAcceso(true); } catch (e) {}   // (lo schermo del portatile non si spegne)
    var nomi = (t.giocatori || []).slice(0, MAX);
    S = nuovoStato(nomi);
    if (RETE) { S.tvCodice = RETE.codice; RETE.pr = {}; }   // (una partita nuova con i telefoni già collegati: la stanza resta, «Chi sei?» di nuovo)
    // le parole di Paianty e le domande del Quiz arrivano in sottofondo
    try { var C = window.SGCuore; if (C && C.caricaPezzo) { caricaQuiz(); if (!window.SG_SCARA_FACILI) C.caricaPezzo("scarabocchio").catch(function () {}); } } catch (e) {}
    var prima = leggiL(K_SALVA);
    disegna();
    if (prima && !prima.mappa) prima.mappa = "drago";   // (salvata prima dell'anello)
    if (prima && prima.v === 1 && prima.fase !== "fine" && prima.players && prima.players.length >= MIN && (prima.log.length || prima.players.some(function (p) { return p.pos > 0 || p.nt > 0; }))) {
      // (28 dic 2026: sempre, anche se qualcuno se n'è andato o è arrivato a metà e i nomi non sono più quelli della schermata)
      // (la partita di prima resta salvata finché non si decide: se si ricarica di nuovo, si ritrova)
      t.conferma("Riprendere la partita di prima?", prima.players.map(function (p) { return p.nome; }).join(", ") + ": le pedine e gli shottini ripartono da dove erano.", "Riprendi", function () {
        S = prima; S.ruota = null; if (S.com) S.com.from = null;   // (il telecomando rientra da solo: lo riconosce dal suo segno)
        if (S.fase === "cammina" && S.cam) { var pc = pById(S.cam.id) || cur(), poi = S.cam.poi; S.cam = null; dopoCammino(pc, poi); }   // (la pedina era già arrivata: si apre la casella)
        if (UI) { pulisciTimer(); clearInterval(UI.dadoInt); }
        if (RETE) { S.tvCodice = RETE.codice; RETE.pr = {}; } else if (S.tvCodice) setTimeout(function () { telefoniApri(false); }, 0);   // (i telefoni rientrano da soli: stesso codice)
        UI = null; scriviL(K_SALVA, S); disegna();
      }); 
    } else { scriviL(K_SALVA, S); primoQr(); }
    // (per le prove e le foto: leggere lo stato, mandare un'azione, aprire una casella a scelta)
    window.__tabellone = { stato: function () { return S; }, fai: fai, cella: function (p) { return cella(p); }, rouletteNuova: function (si) { ROULETTE_NUOVA = !!si; }, lento: function (x) { if (x != null) ZOOM_LENTO = !!x; return ZOOM_LENTO; },
      tel: function () { return RETE ? { codice: RETE.codice, tel: S.tel } : null; }, telefoni: telefoniApri, qrSvg: qrSvg,
      // (k = una sfida o un numero di passi: chi è di turno ci si trova sopra; una sfida che sulla sua strada non c'è si apre lo stesso)
      vai: function (n) { if (S.fase !== "tira") return; var p = cur(), k = null; if (typeof n === "string") { k = n; n = 0; for (var q = 1; q < passi() && polpo(); q++) if (sfidaDi(cella(p, q)).k === k) { n = q; k = null; break; } if (k) n = 1; } p.pos = n; S.provaK = k; apri(); delete S.provaK; scriviL(K_SALVA, S); disegna(); } };
  }


  // =========================================================
  //  📱 IL TELECOMANDO (sul telefono): #gioco=tabellone&tv=CODICE (il core chiama g.telecomando)
  // =========================================================
  function telecomando(codice) {
    var C = window.SGCuore; stile();
    var KT = "sg-tabellone-tel-" + codice;   // { p: la partita, id: chi sono, com: 1 = ho il telecomando } (per rientrare da solo)
    var KD = "sg-tabellone-dev", dev = leggiL(KD); if (!dev) { dev = Math.random().toString(36).slice(2) + Date.now().toString(36); scriviL(KD, dev); }   // (il segno di questo telefono: solo per riconoscerlo quando rientra)
    var T = { h: null, mio: null, vm: null, priv: null, com: null, stato: "collego", chiave: null, tab: "gioco", passa: null, solo: false, foglio: null };
    var s = C.schermata({}); s.classList.add("tabellone-tel");
    var box = el("div", { class: "tabellone-t" }), sopra = el("div", { class: "tabellone-t-foglio" }); s._contenuto.appendChild(box); s._contenuto.appendChild(sopra);
    if (C.mostra) C.mostra(s);
    try { if (C.tieniAcceso) C.tieniAcceso(true); } catch (e) {}   // (lo schermo resta acceso finché fa da telecomando)
    function segna(o) { var x = leggiL(KT) || {}; Object.keys(o).forEach(function (k) { x[k] = o[k]; }); scriviL(KT, x); }
    function com0() { return !!(leggiL(KT) || {}).com; }
    function salvato() { var x = leggiL(KT); return x && T.vm && x.p === T.vm.p ? x.id : null; }
    function io() { var id = salvato(); return id && T.vm && T.vm.tel && T.vm.tel[id] === T.mio ? id : null; }
    function comando() { return !!(T.vm && T.mio && T.vm.com === T.mio); }
    function giocatore(id) { return T.vm ? T.vm.players.filter(function (p) { return p.id === id; })[0] : null; }
    function nomeDi(id) { return (giocatore(id) || {}).nome || "?"; }
    function invia(m) { if (T.h) try { T.h.invia(m); } catch (e) {} }
    function az(a) { invia({ t: "az", a: a }); vibra(15); }
    function join() { var x = leggiL(KT) || {}; invia({ t: "join", id: x.id || null, p: x.p || null, dev: dev }); }
    function vibra(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
    function chiedi(a, b, si, fn) { if (C.chiediConferma) C.chiediConferma(a, b, si, fn); else fn(); }
    function esci() {
      invia({ t: "lascia" }); segna({ com: 0 });
      try { sessionStorage.removeItem("sg-tv"); if (C.tieniAcceso) C.tieniAcceso(false); } catch (e) {}
      setTimeout(function () { try { T.h && (T.h.esci ? T.h.esci() : T.h.chiudi && T.h.chiudi()); } catch (e) {} C.tornaHome(); }, 150);
    }
    function prendi() { segna({ com: 1 }); T.perso = false; T.tab = "gioco"; invia({ t: "prendi", dev: dev }); vibra(30); }
    function msg(ico, tx, sotto, dentro) { (dentro || box).appendChild(el("div", { class: "tabellone-t-msg" }, [el("div", { class: "tabellone-t-ico", text: ico }), el("p", { text: tx }), sotto ? el("small", { text: sotto }) : null])); }
    // ---- il foglio che sale da sotto (scelte, nomi, conferme): non si rifà quando arriva qualcosa dalla TV, così si può scrivere
    function chiudiFoglio() { sopra.classList.remove("su"); svuota(sopra); }
    function foglio(tit, figli) {
      svuota(sopra);
      sopra.appendChild(el("div", { class: "tabellone-t-fg" }, [el("div", { class: "tabellone-t-fgt" }, [el("b", { text: tit }), chiudiEt(el("button", { class: "tabellone-esci", text: "✕", onclick: chiudiFoglio }))])].concat(figli)));
      sopra.classList.add("su");
    }
    sopra.addEventListener("click", function (e) { if (e.target === sopra) chiudiFoglio(); });
    function grande_(tx, fn, cls) { return el("button", { class: "tabellone-t-b largo" + (cls ? " " + cls : ""), text: tx, onclick: fn }); }
    function nomi(gente, fn) { var g = el("div", { class: "tabellone-t-griglia" }); gente.forEach(function (p) { if (p) g.appendChild(el("button", { class: "tabellone-t-b conf", onclick: function () { fn(p); } }, [disco(p.gt, 26), el("span", { text: p.nome })])); }); return g; }

    function render() {
      var me = io(), vm = T.vm, cm = comando();
      var chiave = JSON.stringify([T.stato, me, cm, cm && T.tab, T.passa, T.solo, T.perso, vm && [vm.p, vm.f, vm.zm, vm.turno, vm.st, vm.cas, vm.tel, vm.chiuso, vm.com, vm.ruota, vm.ann, vm.players.map(function (p) { return p.nome + p.gt.e + (cm && T.tab === "conta" ? JSON.stringify([p.pen, p.jo, p.an, vm.dim]) : ""); }), vm.mu],
        T.priv && T.priv.s, cm && T.tab === "gioco" && T.com && [T.com.k, T.com.l, T.com.sg, T.com.gira, T.com.es]]);
      if (cm && T.tab === "conta") conti();   // (i numeri cambiano sul posto: due tocchi in fila valgono due)
      if (chiave === T.chiave) return; T.chiave = chiave;
      svuota(box); T.conti = null; box.classList.toggle("tc", cm && !(vm && vm.chiuso));
      if (cm && !(vm && vm.chiuso)) return remoto();
      var testa = el("div", { class: "tabellone-t-testa" }, [
        el("button", { class: "tabellone-esci", "aria-label": "Esci", text: "‹", onclick: function () { chiedi("Uscire?", "Sulla TV la partita va avanti.", "Esci", esci); } }),
        el("b", { text: "🎲 Il Tabellone" }), el("small", { text: "Codice " + codice })
      ]);
      box.appendChild(testa);
      if (vm && vm.chiuso) return msg("📵", "La TV ha chiuso il collegamento", "Si continua dal computer.");
      if (!vm) return msg(T.stato === "via" ? "⏳" : "📡", T.stato === "via" ? "Il computer non si sente…" : "Mi collego alla TV…", T.stato === "errore" ? "Controlla il codice e la connessione." : "Resta su questa pagina.");
      if (!me && !T.solo) {   // la prima schermata: il telecomando
        var altro = vm.com && vm.com !== "via";
        msg("🎮", T.perso ? "Il telecomando l'ha preso un altro telefono" : altro ? "Il telecomando ce l'ha un altro telefono" : "Questo telefono comanda la TV", "Dado, scelte e shottini di tutti, da qui.");
        box.appendChild(el("button", { class: "tabellone-t-dado prendi", onclick: function () { prendi(); } }, [el("b", { text: altro ? "Prendilo tu" : "Prendi il telecomando" })]));
        box.appendChild(el("button", { class: "tabellone-t-pic", text: "Mi serve solo per me: il mio dado e il mio voto", onclick: function () { T.solo = true; render(); } }));
        return;
      }
      if (!me) {
        box.appendChild(el("h2", { class: "tabellone-t-tit", text: "Chi sei?" }));
        box.appendChild(el("p", { class: "tabellone-c-nota", text: "Tocca il tuo nome: da qui tiri il dado e voti." }));
        var g = el("div", { class: "tabellone-t-nomi" + (vm.players.length > 6 ? " piccoli" : "") });
        vm.players.forEach(function (p) {
          var preso = vm.tel && vm.tel[p.id];
          g.appendChild(el("button", { class: "tabellone-t-nome" + (preso ? " preso" : ""), onclick: function () { segna({ p: vm.p, id: p.id, com: 0 }); invia({ t: "sono", id: p.id, p: vm.p }); vibra(15); } }, [disco(p.gt, 44), el("b", { text: p.nome }), preso ? el("small", { text: "📱 già collegato" }) : null]));
        });
        box.appendChild(g);
        box.appendChild(el("button", { class: "tabellone-t-pic", text: "🎮 Voglio il telecomando", onclick: function () { T.solo = false; render(); } }));
        return;
      }
      var mio = giocatore(me);
      testa.appendChild(el("button", { class: "tabellone-t-io", onclick: function () { scriviL(KT, null); T.solo = false; invia({ t: "lascia" }); T.chiave = null; setTimeout(render, 50); } }, [disco(mio.gt, 30), el("span", { text: mio.nome }), el("small", { text: "cambia" })]));
      var chiTocca = vm.players[vm.turno] || {};
      if (vm.f === "fine") { var vv = giocatore(vm.arr); return msg("🏁", "Partita finita" + (vv ? ": vince " + vv.nome + "!" : ""), "Guardate la classifica sulla TV."); }
      if (T.priv && T.priv.s) {
        box.appendChild(el("div", { class: "tabellone-t-segreto" }, [el("small", { text: T.priv.s.tit }), el("b", { text: T.priv.s.testo }), el("span", { text: "Solo tu la vedi: non farla vedere!" })]));
        vibra(40);
      }
      var v = vm.cas && vm.cas.voto;
      if (v && !v.fatto) {
        if (v.demo && !v.tema) msg("🗳️", "Democrazia: si sceglie il tema sulla TV");
        else if ((v.votati || []).indexOf(me) >= 0) msg("✅", "Hai votato", "Votati " + v.votati.length + " su " + vm.players.length + ". Aspettiamo gli altri.");
        else schedaVoto(v, function (per) { invia({ t: "vota", per: per }); vibra(20); }, box);
        return;
      }
      if (vm.f === "tira" && chiTocca.id === me) {
        box.appendChild(el("button", { class: "tabellone-t-dado", onclick: function () { invia({ t: "tira" }); vibra(30); this.disabled = true; } }, [el("span", { text: "🎲" }), el("b", { text: "Tira il dado" })]));
        vibra([60, 60, 60]);
        return;
      }
      if (vm.cas) msg(vm.cas.ico || "🎲", vm.cas.tit, vm.cas.chi === me ? "Tocca a te: guarda la TV!" : "Guardate la TV.");
      else msg("📺", "Tocca a " + (chiTocca.nome || "…"), chiTocca.id === me ? "" : "Quando tocca a te, qui compare il dado.");
    }
    function schedaVoto(v, fn, dentro) {
      dentro.appendChild(el("h2", { class: "tabellone-t-tit", text: v.demo ? "🗳️ " + v.tema : "🤫 Chi vuoi far bere?" }));
      dentro.appendChild(el("p", { class: "tabellone-c-nota", text: "Il voto è segreto: sulla TV si vede solo quanti hanno votato." }));
      var gv = el("div", { class: "tabellone-t-nomi" + (v.demo ? " due" : T.vm.players.length > 6 ? " piccoli" : "") });
      if (v.demo) v.opz.forEach(function (o, i) { gv.appendChild(el("button", { class: "tabellone-t-nome", onclick: function () { fn(i + 1); } }, [el("b", { text: o })])); });
      else T.vm.players.forEach(function (p) { gv.appendChild(el("button", { class: "tabellone-t-nome", onclick: function () { fn(p.id); } }, [disco(p.gt, 40), el("b", { text: p.nome })])); });
      dentro.appendChild(gv);
    }

    // =====================================================
    //  🎮 IL TELECOMANDO: «Gioco» (dado e scelte), «Shottini» (il conto di tutti), «Altro». Niente animazioni
    // =====================================================
    function remoto() {
      var vm = T.vm, corpo = el("div", { class: "tabellone-t-corpo" });
      box.appendChild(corpo);
      box.appendChild(el("div", { class: "tabellone-t-tab" }, [["gioco", "🎲", "Gioco"], ["conta", "🥃", "Shottini"], ["altro", "⚙️", "Altro"]].map(function (x) {
        return el("button", { class: T.tab === x[0] ? "su" : "", onclick: function () { T.tab = x[0]; render(); } }, [x[0] === "conta" ? bicchierino() : el("span", { text: x[1] }), el("b", { text: x[2] })]);
      })));
      if (T.stato === "via") corpo.appendChild(el("div", { class: "tabellone-t-avv", text: "⏳ La TV non si sente: resta qui, si ricollega da sola." }));
      if (T.tab === "conta") { T.conti = {}; if ((vm.st || []).length) corpo.appendChild(righeStato(vm.st, "tabellone-stati tel")); contaLista(corpo); conti(); }
      else if (T.tab === "altro") altro(corpo);
      else gioco(corpo, vm);
    }
    function gioco(corpo, vm) {
      var chiTocca = vm.players[vm.turno] || {}, c = vm.cas, chiC = c && giocatore(c.chi), v = c && c.voto, tc = T.com && T.com.f === vm.f ? T.com : null, sg = tc && tc.sg, L = (tc && tc.l) || [];
      var domanda = L.length && tc.q;   // (una domanda aperta sulla TV, o il gioco delle rime)
      if (vm.f === "cammina") return msg("🚶", chiTocca.nome + " si muove…", "Guardate la TV.", corpo);
      if (vm.f === "tira" && !vm.ruota && !domanda) {
        corpo.appendChild(el("button", { class: "tabellone-t-dado", onclick: function () { invia({ t: "tira", per: chiTocca.id }); vibra(30); this.disabled = true; } }, [el("span", { text: "🎲" }), chiTocca.gt ? disco(chiTocca.gt, 56) : null, el("b", { text: "Tira il dado per " + (chiTocca.nome || "…") })]));
        if ((vm.st || []).length) corpo.appendChild(righeStato(vm.st, "tabellone-stati tel"));
        return;
      }
      corpo.appendChild(el("div", { class: "tabellone-t-cas" }, [el("span", { text: vm.f === "fine" ? "🏁" : vm.ruota ? "🎡" : c ? c.ico || "🎲" : "🎡" }), el("b", { text: vm.f === "fine" ? "Partita finita" : vm.ruota ? "La ruota" : c ? c.tit : "" }), chiC && !vm.ruota ? el("small", { text: chiC.nome }) : null]));
      // 🤫 i voti: il telefono passa di mano, uno alla volta
      var manca = v && !v.fatto && !(v.demo && !v.tema) ? vm.players.filter(function (p) { return (v.votati || []).indexOf(p.id) < 0 && !vm.tel[p.id]; }) : [];
      if (manca.length) {
        var p1 = manca[0], kp = c.k + p1.id;
        if (T.passa === kp) return schedaVoto(v, function (per) { T.passa = null; invia({ t: "vota", da: p1.id, per: per }); vibra(20); }, corpo);
        msg("🤫", "Passa il telefono a " + p1.nome, "Votati " + (v.votati || []).length + " su " + vm.players.length + ". Il voto lo vede solo chi vota.", corpo);
        corpo.appendChild(grande_("Sono " + p1.nome + ": voto", function () { T.passa = kp; vibra(15); render(); }, "forte"));
        corpo.appendChild(el("div", { class: "tabellone-t-riga" }, [grande_("Salta " + p1.nome, function () { invia({ t: "vota", da: p1.id, per: null }); vibra(15); })].concat(L.map(function (x, i) { return /Svela|Chiudi il voto/.test(x.tx) ? tastoTv(x, i) : null; }))));
        return;
      }
      if (sg) {   // la parola o la frase: la vede solo chi la deve vedere
        var vis = el("b", { class: "tabellone-t-sg", text: sg.testo }), bs = el("button", { class: "tabellone-t-tieni" }, [el("small", { text: "Passa il telefono a " + nomeDi(sg.chi) }), el("span", { text: sg.tit + ": tieni premuto" }), vis]);
        bs.addEventListener("pointerdown", function (e) { e.preventDefault(); bs.classList.add("vedo"); });
        ["pointerup", "pointerleave", "pointercancel"].forEach(function (k) { bs.addEventListener(k, function () { bs.classList.remove("vedo"); }); });
        corpo.appendChild(bs);
      }
      if (c && c.nomig && !vm.ruota) {
        corpo.appendChild(el("button", { class: "tabellone-t-b largo forte", text: "🏷️ " + nomeDi(c.nomig) + ": scrivi il nomignolo per " + nomeDi(c.chi), onclick: function () {
          var campo = el("input", { type: "text", class: "tabellone-campo", maxlength: "18", placeholder: "Il nomignolo", autocomplete: "off", "aria-label": "Il nomignolo" });
          var ok = function () { if (!campo.value.trim()) return campo.focus(); az({ t: "nomignolo", testo: campo.value.trim() }); chiudiFoglio(); };
          campo.addEventListener("keydown", function (e) { if (e.key === "Enter") ok(); });
          foglio("Il nomignolo per " + nomeDi(c.chi), [campo, grande_("✅ Fatto", ok, "forte")]); campo.focus();
        } }));
      }
      if (tc && tc.gira) return msg("🎡", "La ruota gira…", "Guardate la TV.", corpo);
      if (tc && tc.es && !sg && !(c && c.nomig) && vm.f !== "fine") corpo.appendChild(el("div", { class: "tabellone-t-es", text: tc.es }));
      if ((vm.st || []).length && vm.f === "casella" && !vm.ruota && !domanda) corpo.appendChild(righeStato(vm.st, "tabellone-stati tel" + (L.some(function (x) { return x.g === "corto"; }) ? " piccola" : "")));
      if (!L.length) return msg("📺", "Guardate la TV", "", corpo);
      var tasti = el("div", { class: "tabellone-t-tasti" }), piede = el("div", { class: "tabellone-t-riga piede" }), griglia = null, ultimo = null;
      L.forEach(function (x, i) {
        if (x.g === "meno") { if (ultimo) ultimo.appendChild(el("span", { class: "tabellone-t-meno", role: "button", "aria-label": "Togli uno shottino", text: "−", onclick: function (e) { e.stopPropagation(); toccaTv(x, i); } })); return; }
        var b = tastoTv(x, i);
        if (x.g === "nome" || x.g === "corto") { if (!griglia || griglia._g !== x.g) { griglia = el("div", { class: "tabellone-t-griglia" + (x.g === "corto" ? " corti" + (L.length < 25 ? " due" : " tanti") : "") }); griglia._g = x.g; tasti.appendChild(griglia); } griglia.appendChild(b); ultimo = b; return; }
        griglia = null; ultimo = null;
        if (x.g === "avanti" || x.g === "piccolo") piede.appendChild(b); else tasti.appendChild(b);
      });
      if (!tasti.firstChild && !sg && !(tc && tc.es)) L.some(function (x) { return x.g === "avanti"; }) ? msg("📺", "Leggete la sfida sulla TV", "Poi toccate Avanti.", corpo) : msg("📺", "Guardate la TV", "", corpo);
      corpo.appendChild(tasti); corpo.appendChild(piede); allarga(tasti, corpo);
    }
    function toccaTv(x, i) { invia({ t: "clic", k: T.com.k, kk: T.com.kk, i: i, id: x.id }); vibra(15); }
    function tastoTv(x, i) {   // (nei nomi il conto resta sempre intero: si accorcia solo il nome)
      var m = x.g === "nome" && /^(.*?)( \+1| beve \d+)?(?: · )?(🥃.*)?$/.exec(x.tx), b = el("button", { class: "tabellone-t-b " + x.g + (x.s ? " scelto" : ""), onclick: function () { toccaTv(x, i); } });
      if (m) { b.appendChild(el("span", { class: "tabellone-t-nm", text: m[1] })); b.appendChild(el("span", { class: "tabellone-t-nc" }, [m[2] ? el("span", { text: m[2] }) : null, m[3] ? bicchierino() : null, m[3] ? el("span", { text: m[3].replace("🥃", "") }) : null])); }
      else b.textContent = x.tx;
      return b;
    }
    function allarga(tasti, corpo) {   // (dove c'è posto i tasti si fanno più alti: si toccano meglio)
      requestAnimationFrame(function () {
        if (!document.body.contains(tasti)) return;
        var b = [].slice.call(tasti.querySelectorAll(".tabellone-t-b")), y = {}, piede = corpo.querySelector(".piede"); if (!b.length || !piede) return;
        b.forEach(function (x) { y[x.offsetTop + "|" + x.offsetParent.className] = 1; });
        var libero = piede.offsetTop - (tasti.offsetTop + tasti.offsetHeight) - 12, piu = Math.min(22, Math.floor(libero / Object.keys(y).length)); if (piu < 2) return;
        b.map(function (x) { return x.offsetHeight; }).forEach(function (h, i) { b[i].style.minHeight = Math.max(h, Math.min(h + piu, h > 60 ? h : 54)) + "px"; });
      });
    }
    // ---- 🥃 il conto: − totale + per ognuno, e i segni delle penitenze da toccare
    function contaLista(corpo) {
      var vm = T.vm, L = el("div", { class: "tabellone-t-conti" });
      vm.players.forEach(function (p) {
        var n = el("b", { class: "tabellone-t-tot" });
        var segni = el("span", { class: "tabellone-t-segni" }, (p.pen || []).filter(function (x) { return PEN[x.k]; }).map(function (x) {
          return el("button", { text: PEN[x.k].icona + (x.usi ? "×" + x.usi : x.r || "") + (x.nome ? " " + x.nome : ""), "aria-label": PEN[x.k].nome, onclick: function () { segnoFoglio(p, x); } }); })
          .concat(p.jo ? el("button", { text: "🃏" + (p.jo > 1 ? "×" + p.jo : ""), "aria-label": "Totynema", onclick: function () { foglio("🃏 " + p.nome + " · Totynema", [nota("Quando " + p.nome + " arriva su una sfida, in «Gioco» compare il tasto per farla fare a un altro.")]); } }) : [])
          .concat(p.an ? el("button", { text: "💥" + (p.an > 1 ? "×" + p.an : ""), "aria-label": "Anti-Totynema", onclick: function () { antiFoglio(p); } }) : []));
        var quanti = segni.childNodes.length, molti = quanti > 1 || (p.pen || []).some(function (x) { return x.nome; });
        L.appendChild(el("div", { class: "tabellone-t-conto" + (molti ? " molti" : "") }, [disco(p.gt, 30), el("span", { class: "tabellone-t-cn", text: p.nome }), segni,
          el("button", { class: "tabellone-t-pm", text: "−", "aria-label": "Togli uno shottino a " + p.nome, onclick: function () { az({ t: "beve", id: p.id, n: -1 }); } }), n,
          el("button", { class: "tabellone-t-pm piu", text: "+", "aria-label": "Uno shottino a " + p.nome, onclick: function () { az({ t: "beve", id: p.id, n: 1 }); } })]));
        T.conti[p.id] = n;
      });
      corpo.appendChild(L);
      var a = grande_("↶ Annulla l'ultimo", function () { az({ t: "annulla" }); }); a.disabled = !vm.ann; corpo.appendChild(a);
    }
    function conti() { if (T.conti && T.vm) T.vm.players.forEach(function (p) { if (T.conti[p.id]) testo(T.conti[p.id], fmtN(p.shot)); }); }
    function antiFoglio(p) {
      var d = T.vm.dim, b = d && d.id !== p.id && giocatore(d.id);
      foglio("💥 " + p.nome + " · Anti-Totynema", [b ? grande_(b.nome + " ha appena sbagliato: beve altri " + d.n, function () { az({ t: "anti", id: p.id }); chiudiFoglio(); }, "forte") : null,
        nota("Durante una sfida il tasto «💥 Anti-Totynema di " + p.nome + "» è in «Gioco»: scegliete chi beve il doppio. Vale una volta sola.")].filter(Boolean));
    }
    function segnoFoglio(p, x) {
      var k = x.k, altri = T.vm.players.filter(function (q) { return q.id !== p.id; }), F = [];
      function manda(a) { return function () { az(a); chiudiFoglio(); }; }
      function chi(tit, gente, fn) { foglio(tit, [nomi(gente, function (q) { az(fn(q)); chiudiFoglio(); })]); }
      if (SBAGLIA[k]) F.push(grande_("Ha sbagliato: beve " + SBAGLIA[k] + " e dura un turno in più", manda({ t: "penErr", id: p.id, k: k }), "forte"));
      if (k === "fantasma") {
        F.push(grande_("🗣️ Qualcuno gli ha parlato", function () { chi("Chi gli ha parlato? (beve 1)", altri, function (q) { return { t: "fantasma", id: p.id, chi: q.id }; }); }, "forte"));
        F.push(grande_("👀 Ha fatto parlare qualcuno: torna visibile", function () { chi("Chi ha fatto parlare? (beve 1)", altri, function (q) { return { t: "fantasma", id: p.id, chi: q.id, torna: 1 }; }); }, "forte"));
      }
      if (k === "mano") F.push(grande_("✋🏼 Mano alzata: chi è l'ultimo?", function () { chi("L'ultimo ad accorgersene (beve 1)", altri, function (q) { return { t: "mano", id: p.id, chi: q.id }; }); }, "forte"));
      if (k === "nomignolo") F.push(grande_("Chi non l'ha chiamato così?", function () { chi("Chi non l'ha chiamato così? (beve 1)", altri, function (q) { return { t: "sbagliaNome", id: p.id, chi: q.id }; }); }, "forte"));
      if (k === "tentacolo") F.push(grande_("Si sono staccati", function () { chi("Chi si è staccato? (beve 1)", [p, giocatore(x.con)], function (q) { return { t: "lascia", id: p.id, chi: q.id }; }); }, "forte"));
      F.push(grande_("✕ Togli il segno", manda({ t: "penTogli", id: p.id, k: k })));
      if (x.r) F.unshift(nota("Ancora " + x.r + (x.r === 1 ? " turno" : " turni")));
      foglio(PEN[k].icona + " " + p.nome + " · " + (x.nome ? "«" + x.nome + "»" : PEN[k].nome + (x.con ? " con " + nomeDi(x.con) : "")), F);
    }
    // ---- ⚙️ altro
    function altro(corpo) {
      var vm = T.vm;
      function giraR(tipo) { return function () { az({ t: "ruota", tipo: tipo }); T.tab = "gioco"; render(); }; }
      [["🎡 Ruota dei nomi", giraR("nomi")], ["🥃 Ruota degli shottini", giraR("shot")],
        ["👋 Arriva qualcuno", function () {
          var campo = el("input", { type: "text", class: "tabellone-campo", maxlength: "14", placeholder: "Il nome", autocomplete: "off", "aria-label": "Il nome di chi arriva" });
          var ok = function () { var n = campo.value.trim(); if (!n) return campo.focus(); if (T.vm.players.some(function (p) { return p.nome.toLowerCase() === n.toLowerCase(); })) return avviso("C'è già " + n + ": serve un altro nome"); az({ t: "aggiungi", nome: n }); chiudiFoglio(); };
          foglio("Chi arriva?", [campo, grande_("＋ Aggiungi", ok, "forte")]); campo.focus();
        }],
        ["🚪 Qualcuno se ne va", function () { if (T.vm.players.length <= MIN) return avviso("In 2 non si può togliere nessuno"); foglio("Chi se ne va?", [nomi(T.vm.players, function (p) { chiudiFoglio(); chiedi("Togliere " + p.nome + " dalla partita?", "La sua pedina sparisce e il suo turno salta.", "Togli", function () { az({ t: "togli", id: p.id }); }); })]); }],
        ["♟️ Sposta una pedina", function () { if (T.vm.f !== "tira") return avviso("Prima chiudi la casella aperta"); foglio("Quale pedina?", [nomi(T.vm.players, function (p) { foglio("La pedina di " + p.nome, [el("div", { class: "tabellone-t-riga" }, [grande_("◀ Indietro di 1", function () { az({ t: "sposta", id: p.id, n: -1 }); }), grande_("Avanti di 1 ▶", function () { az({ t: "sposta", id: p.id, n: 1 }); })])]); })]); }],
        ["🏁 Chiudiamo qui", function () { chiedi("Chiudiamo qui?", "La partita finisce adesso e vince chi è più avanti. A pari passi vince chi ci è arrivato prima.", "Chiudi", function () { az({ t: "finisci" }); T.tab = "gioco"; render(); }); }],
        ["🔍 Zoom sulla pedina: " + (vm.zm ? "acceso" : "spento"), function () { az({ t: "zoom" }); }],
        [(vm.mu ? "🔇 Suoni: spenti" : "🔊 Suoni: accesi"), function () { az({ t: "suoni" }); }],
        ["📱 Lascia il telecomando", function () { chiedi("Lasciare il telecomando?", "Sulla TV torna il QR grande: lo prende un altro telefono.", "Lascia", function () { segna({ com: 0 }); invia({ t: "molla" }); }); }]
      ].forEach(function (x) { corpo.appendChild(grande_(x[0], x[1])); });
      corpo.appendChild(el("small", { class: "tabellone-t-cod", text: "Codice " + codice + ". Per passare il telecomando basta inquadrare il QR sulla TV." }));
    }
    T.h = SGNet.entra(codice, {
      onAperto: function (id) { T.mio = id; T.stato = "dentro"; join(); render(); },
      onMsg: function (m) {
        if (!m || !m.t) return;
        if (m.t === "vm" && !m.players) { T.vm = T.vm || { players: [] }; T.vm.chiuso = 1; return render(); }   // (la TV ha chiuso: il messaggio arriva senza giocatori)
        if (m.t === "vm") {
          if (com0() && m.com && m.com !== "via" && m.com !== T.mio && T.vm && T.vm.com === T.mio) { segna({ com: 0 }); T.perso = true; chiudiFoglio(); }   // (l'ha preso un altro telefono)
          if (T.stato === "via") T.stato = "dentro";   // (la TV parla: si sente)
          T.vm = m; if (m.p && T.priv && T.priv.p !== m.p) T.priv = null;
          // il mio nome è rimasto libero (il PC mi aveva scollegato: schermo spento a lungo): mi ricollego da solo
          var sv = salvato(); if (((sv && m.tel && !m.tel[sv]) || (com0() && m.com === "via")) && T.mio && Date.now() - (T.ultJoin || 0) > 3000) { T.ultJoin = Date.now(); join(); }
        }
        else if (m.t === "priv") { if (m.a !== T.mio) return; T.priv = m; }
        else if (m.t === "com") { if (m.a !== T.mio) return; T.com = m; }
        else return;
        render();
      },
      onChiuso: function () { T.vm = T.vm || { players: [] }; T.vm.chiuso = 1; render(); },
      onHostVia: function (via) { T.stato = via ? "via" : "dentro"; if (!via) join(); render(); },   // (via = false: la TV è tornata; prima l'avviso «La TV non si sente» restava per tutta la partita)
      onHostNuovo: function () { T.stato = "dentro"; join(); render(); },
      onErrore: function () { T.stato = "errore"; render(); }
    });
    window.__tabelloneTel = { stato: function () { return T; } };
    render();
  }

  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      // 📱 il riquadro dei telefoni sul PC
      ".tabellone-telbox{position:absolute;inset:0;z-index:8;display:none;align-items:center;justify-content:center;background:rgba(6,8,18,.78)}.tabellone-telbox.su{display:flex}",
      ".tabellone-tel-qrcol{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:10px}.tabellone-qr{display:block;width:min(56vh,560px);height:auto;border-radius:14px}",
      ".tabellone-tel-qrcol .tabellone-tel-ind{font-size:clamp(12px,.85vw,17px);font-weight:700;opacity:.75;padding:4px 10px;max-width:min(56vh,560px);text-align:center}",
      ".tabellone-tel-qrcol .tabellone-tel-cod b{font-size:clamp(22px,2vw,40px)}.tabellone-tel-qrcol .tabellone-tel-cod small{font-size:.9em}",
      ".tabellone-tel-dx{flex:1;min-width:0;display:flex;flex-direction:column;gap:14px}.tabellone-tel-passi{margin:0;font-size:clamp(20px,1.8vw,36px);font-weight:800;line-height:1.25}",
      ".tabellone-tel-card{width:min(1500px,94%);display:flex;flex-direction:row;align-items:center;gap:clamp(20px,2.4vw,48px);padding:clamp(18px,2vw,36px);border-radius:24px;background:linear-gradient(180deg,rgba(21,26,46,.98),rgba(10,12,24,.99));border:1px solid var(--o-filo-oro);box-shadow:0 30px 80px rgba(0,0,0,.6)}",
      ".tabellone-tel-card h2{margin:0;font-size:clamp(24px,2.4vw,46px);font-weight:900}",
      ".tabellone-tel-ind{font-size:clamp(18px,1.6vw,32px);font-weight:800;padding:10px 16px;border-radius:14px;background:var(--o-carta);border:1px solid var(--o-filo);word-break:break-all}",
      ".tabellone-tel-cod{display:flex;align-items:baseline;gap:16px}.tabellone-tel-cod small{font-weight:800;opacity:.8;font-size:1.1em}.tabellone-tel-cod b{font-size:clamp(48px,6vw,120px);letter-spacing:.12em;color:var(--n-lampone);line-height:1}",
      ".tabellone-tel-lista{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}.tabellone-tel-p{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:12px;background:var(--o-carta);border:1px solid var(--o-filo);opacity:.7}.tabellone-tel-p.si{opacity:1;border-color:var(--n-carte)}.tabellone-tel-p span{margin-left:auto;font-size:.85em;font-weight:800}",
      // 📱 il telecomando sul telefono
      ".tabellone-tel .tabellone-t{display:flex;flex-direction:column;gap:14px;min-height:calc(var(--alt,100dvh) - 40px);padding:4px 2px 18px;box-sizing:border-box}",
      ".tabellone-t-testa{display:flex;align-items:center;gap:10px}.tabellone-t-testa small{opacity:.6;font-weight:800}",
      ".tabellone-t-io{margin-left:auto;display:flex;align-items:center;gap:6px;padding:4px 10px 4px 4px;border-radius:999px;border:1px solid var(--o-filo-oro);background:var(--o-carta);color:#fff;font:inherit;font-weight:800}.tabellone-t-io small{opacity:.6;font-weight:700}.tabellone-t-io .tabellone-disco{width:30px;height:30px}",
      ".tabellone-t-tit{margin:6px 0 0;font-size:1.7em;font-weight:900;line-height:1.15}",
      ".tabellone-t-nomi{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tabellone-t-nomi.due{grid-template-columns:1fr}",
      ".tabellone-t-nome{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:96px;padding:12px 8px;border-radius:18px;border:1px solid var(--o-filo-oro);background:var(--o-carta-2);color:#fff;font:inherit;font-size:1.1em;cursor:pointer}.tabellone-t-nome.preso{opacity:.55}.tabellone-t-nome small{font-size:.75em;opacity:.8}.tabellone-t-nome .tabellone-disco{width:44px;height:44px}",
      ".tabellone-t-nome:active{transform:scale(.97)}",
      ".tabellone-t-msg{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px}.tabellone-t-msg p{margin:0;font-size:1.4em;font-weight:900}.tabellone-t-msg small{opacity:.75;font-weight:700}.tabellone-t-ico{font-size:4em;line-height:1}",
      ".tabellone-t-dado{flex:1;min-height:260px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border-radius:28px;border:0;background:var(--n-lampone);color:#fff;font:inherit;font-size:1.6em;font-weight:900;box-shadow:0 20px 50px rgba(224,34,90,.45);cursor:pointer}.tabellone-t-dado span{font-size:3.2em;line-height:1}.tabellone-t-dado:disabled{opacity:.5}",
      ".tabellone-t-segreto{display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:20px;background:var(--o-carta-viva);border:2px solid var(--n-lampone);text-align:center}.tabellone-t-segreto b{font-size:2em;line-height:1.15}.tabellone-t-segreto small{font-weight:800;opacity:.85}.tabellone-t-segreto span{font-size:.85em;opacity:.7}",
      // 🐙 il polpo
      ".tabellone-porta.mia path{stroke:#fff;stroke-width:7;animation:tabellone-porta 1.4s ease-in-out infinite}@keyframes tabellone-porta{0%,100%{transform:translateX(-3px)}50%{transform:translateX(4px)}}",
      ".tabellone-tavola.polpo{background:none}.tabellone-polpo-svg{position:absolute;inset:0}",
      ".tabellone-fig{display:flex;align-items:center;justify-content:center;box-sizing:border-box;border-radius:50%;background:#12162a url(carte/tabellone/caselle5.webp) 0 0/500% 700% no-repeat;border:3px solid var(--c);line-height:1;color:#fff}.tabellone-fig.senza-foto{background-image:none}.tabellone-fig.p{width:clamp(26px,2.3vw,50px);height:clamp(26px,2.3vw,50px);flex:none;font-size:clamp(13px,1.25vw,28px)}.tabellone-fig.g{width:clamp(44px,4.2vw,92px);height:clamp(44px,4.2vw,92px);flex:none}",
      ".tabellone-u.senza-foto{padding-bottom:calc(var(--u)*20)}.tabellone-nm{position:absolute;z-index:1;transform:translate(-50%,-100%);padding:calc(var(--u)*2.5) calc(var(--u)*8);border-radius:calc(var(--u)*12);background:#0b0e1c;color:#fff;font-weight:900;font-size:calc(var(--u)*18.5);line-height:1.08;white-space:nowrap;letter-spacing:-.01em}.tabellone-nm.lungo{font-size:calc(var(--u)*15.5);padding-left:calc(var(--u)*6);padding-right:calc(var(--u)*6)}.tabellone-u{position:absolute;transform:translate(-50%,-50%);width:calc(var(--u)*var(--r)*2);height:calc(var(--u)*var(--r)*2);font-size:calc(var(--u)*var(--r)*1.08)}",
      ".tabellone-via{position:absolute;box-sizing:border-box;transform:translate(-50%,-50%);width:calc(var(--u)*96);height:calc(var(--u)*96);border-radius:50%;background:#0b0e1c;border:3px dashed rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center}.tabellone-via b{font-weight:900;font-size:calc(var(--u)*26);color:#fff;opacity:.85}",
      ".tabellone-davanti-n{position:absolute;box-sizing:border-box;transform:translate(-50%,-50%);width:calc(var(--u)*(var(--r)*2 + 8));height:calc(var(--u)*(var(--r)*2 + 8));border-radius:50%;border:calc(var(--u)*4) solid #fff}.tabellone-davanti-n b{position:absolute;width:calc(var(--u)*34);height:calc(var(--u)*34);border-radius:50%;background:#fff;color:#12162a;font-weight:900;font-size:calc(var(--u)*25);line-height:calc(var(--u)*34);text-align:center}",
      ".tabellone-davanti{display:none}.solo-tv .tabellone-davanti.su{display:grid;grid-template-columns:1fr 1fr;gap:clamp(3px,.35vw,8px)}.tabellone-dv{display:flex;align-items:center;gap:6px;min-width:0;padding:3px 6px;border-radius:12px;background:var(--o-carta);border:1px solid var(--o-filo)}.tabellone-dv small{font-weight:900;font-size:clamp(14px,1.15vw,25px);width:.8em;text-align:center}.tabellone-dv b{min-width:0;font-size:clamp(11px,.92vw,20px);line-height:1.05;overflow:hidden}.tabellone-dv b.stretto{font-size:clamp(10px,.76vw,17px)}",
      ".tabellone-daltony{align-self:center;padding:.1em .5em;border-radius:24px;background:#05060d;font-weight:900;font-size:clamp(56px,13vw,270px);line-height:1.1;letter-spacing:.02em}",
      ".tabellone-via.capo{width:calc(var(--u)*128);height:calc(var(--u)*128);border-width:calc(var(--u)*7);border-style:solid;flex-direction:column}.tabellone-via.capo b{position:absolute;left:50%;bottom:calc(var(--u)*-12);transform:translateX(-50%);opacity:1;font-size:calc(var(--u)*24);line-height:1.1;padding:calc(var(--u)*3) calc(var(--u)*12);border-radius:calc(var(--u)*14);background:#0b0e1c}.tabellone-via.capo b{color:#0b0e1c;white-space:nowrap}.tabellone-via.capo small{position:absolute;left:50%;top:calc(var(--u)*-10);transform:translateX(-50%);font-weight:900;font-size:calc(var(--u)*18);line-height:1.1;padding:calc(var(--u)*3) calc(var(--u)*10);border-radius:calc(var(--u)*12);background:#0b0e1c;color:#fff}.tabellone-via.capo i{font-style:normal;font-size:calc(var(--u)*50);line-height:1}.tabellone-verso{position:absolute;right:-16%;top:-14%;width:46%;height:46%;border-radius:50%;color:#0b0e1c;font-size:calc(var(--lt)*.27);line-height:1;display:flex;align-items:center;justify-content:center;border:2px solid #0b0e1c;box-sizing:border-box}",
      ".tabellone-tavola.polpo .tabellone-pedina.di-turno::after{inset:-4px;border-width:4px}",
      // 🃏 la carta più bassa
      ".tabellone-napoli{display:grid;grid-template-columns:repeat(min(var(--n),6),minmax(0,1fr));gap:10px 14px;width:100%;max-width:calc(min(var(--n),6)*clamp(84px,17vh,190px))}.tabellone-nap{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;transition:opacity .3s}.tabellone-nap-c{position:relative;width:min(100%,14vh);aspect-ratio:3/5;transform-style:preserve-3d;transition:transform .35s}.tabellone-nap.su .tabellone-nap-c{transform:rotateY(180deg)}",
      ".tabellone-nap-c i,.tabellone-nap-c img{position:absolute;inset:0;width:100%;height:100%;border-radius:8px;backface-visibility:hidden;-webkit-backface-visibility:hidden}.tabellone-nap-c i{background:#141a35 url(carte/tavoli/dorso.webp) center/100% 100% no-repeat}.tabellone-nap-c img{transform:rotateY(180deg);object-fit:fill;background:#fff}.tabellone-nap.salva{opacity:.45}.tabellone-nap.bassa img{box-shadow:0 0 0 5px var(--n-lampone)}.tabellone-nap b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      // 📺 la TV mentre comanda il telefono: niente tasti (restano nella pagina, il telefono li tocca da lontano)
      ".tabellone-tvp{display:none}.solo-tv .tabellone-tvp{display:flex;align-items:center;gap:12px;padding:8px;border-radius:16px;background:var(--o-carta);border:1px solid var(--o-filo)}.tabellone-tvp .tabellone-qr{width:clamp(92px,8.4vw,190px);border-radius:8px;flex:none}.tabellone-tvp-t{display:flex;flex-direction:column;gap:3px;min-width:0;line-height:1.15}.tabellone-tvp-t span{font-size:.85em;opacity:.75}.tabellone-tvp.giu{border-color:var(--o-ambra)}.tabellone-tvp.giu b{color:var(--o-ambra)}",
      ".tabellone-tvp-b{visibility:hidden;align-self:flex-start;padding:4px 10px;border-radius:999px;border:1px solid var(--o-filo-oro);background:transparent;color:#fff;font:inherit;font-size:.75em;font-weight:800;cursor:pointer}.topo .tabellone-tvp-b{visibility:visible}",
      ".solo-tv .tabellone-attrezzi,.solo-tv .tabellone-tira,.solo-tv .tabellone-esci,.solo-tv .tabellone-striscia>:not(.tabellone-stati),.solo-tv .tabellone-tasto,.solo-tv .tabellone-c-testa button.tabellone-pill,.solo-tv .tabellone-c-nota.piccola{display:none}.solo-tv.topo .tabellone-esci{display:block}",
      ".solo-tv .tabellone-carta .tabellone-nb:not(.scelto){display:none}.solo-tv .tabellone-latob .tabellone-nb:not(.scelto),.solo-tv .tabellone-arg .tabellone-nb:not(.scelto){display:flex}.solo-tv .tabellone-nb-meno{display:none}.solo-tv .tabellone-carta button,.solo-tv .tabellone-riga{cursor:default;pointer-events:none}.solo-tv .tabellone-c-testo{font-size:clamp(20px,2.05vw,42px)}.solo-tv .tabellone-c-testo.con-ruota{font-size:clamp(15px,1.25vw,26px)}",
      ".schermata.tabellone-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden}",
      ".schermata.tabellone-piena>.testa,.schermata.tabellone-piena>.piede{display:none}",
      ".schermata.tabellone-piena>.contenuto{height:100%;margin:0;padding:0}",
      // 🖥️ sul computer (la TV) la partita prende tutta la larghezza
      "@media (hover:hover) and (pointer:fine) and (min-width:900px) and (min-aspect-ratio:5/4){#app:has(> .schermata.tabellone-piena){max-width:none}}",
      ".tabellone-scena{position:relative;height:var(--alt,100dvh);box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) clamp(270px,23vw,420px);gap:clamp(8px,1.2vw,20px);padding:clamp(8px,1.2vw,20px);overflow:hidden;user-select:none;-webkit-user-select:none;font-size:clamp(14px,1.05vw,22px)}",
      "@media (max-aspect-ratio:1/1){.tabellone-scena{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto}.tabellone-lista{max-height:28vh}}",
      // le ruote
      // il velo (ruote dal lato, classifica)
      ".tabellone-velo{position:absolute;inset:0;z-index:20;display:none;align-items:center;justify-content:center;background:rgba(5,6,14,.78)}",
      ".tabellone-velo.su{display:flex}",
      ".tabellone-velo-box{display:flex;flex-direction:column;align-items:center;gap:16px;padding:clamp(16px,2vw,40px);border-radius:24px;background:var(--o-carta-piena);border:1px solid var(--o-filo-oro);max-height:96%;overflow:auto}",
      ".tabellone-velo-box h2{margin:0;font-size:clamp(22px,2.2vw,46px);font-weight:900;text-align:center}.tabellone-velo-box.largo{min-width:min(92%,760px)}",
      ".tabellone-classifica{list-style:none;margin:0;padding:0;width:100%;display:flex;flex-direction:column;gap:6px}",
      ".tabellone-classifica li{display:flex;align-items:center;gap:12px;padding:8px 14px;border-radius:14px;background:var(--o-carta);font-size:1.2em}",
      ".tabellone-classifica.fitta li{padding:4px 12px;font-size:1em}.tabellone-classifica li.primo{background:var(--o-carta-viva);border:1px solid var(--n-lampone)}",
      ".tabellone-classifica b{flex:1}.tabellone-med{width:2em;text-align:center;font-weight:900}",
      // il tabellone
      ".tabellone-tav{position:relative;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center}",
      ".tabellone-tavola{position:relative;border-radius:18px;background:radial-gradient(120% 120% at 50% 0%,var(--o-carta-2),var(--o-fondo-2));border:1px solid var(--o-filo-oro);box-shadow:0 20px 60px rgba(0,0,0,.45);overflow:hidden}",
      ".tabellone-tavola.con-immagine{background:none}",
      ".tabellone-img{position:absolute;inset:0;width:100%;height:100%;object-fit:fill}",
      ".tabellone-strada-box{position:absolute;inset:0}.tabellone-strada{width:100%;height:100%}",
      ".tabellone-strada polyline{fill:none;stroke:var(--o-filo-oro);stroke-width:1.4;stroke-linejoin:round;vector-effect:non-scaling-stroke;stroke-dasharray:6 6}",
      ".tabellone-cas{position:absolute;width:7.6%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:var(--o-carta);border:2px solid var(--o-filo-oro);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;box-shadow:inset 0 2px 0 rgba(255,255,255,.08)}",
      ".tabellone-cas b{font-size:clamp(9px,.95vw,20px);font-weight:900;opacity:.75}.tabellone-cas i{font-style:normal;font-size:clamp(12px,1.5vw,30px);margin-top:2px}",
      ".tabellone-cas.via,.tabellone-cas.arrivo{background:var(--o-carta-viva);border-color:var(--n-lampone)}.tabellone-cas.vuota{opacity:.55}",
      ".tabellone-pedine{position:absolute;inset:0;pointer-events:none}",
      ".tabellone-pedina{position:absolute;left:0;top:0;transition:transform .24s ease-out;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}",
      ".tabellone-mappa{position:absolute;inset:0;transform-origin:0 0}.vivo .tabellone-mappa{transition:transform .6s cubic-bezier(.3,.6,.3,1)}.tabellone-ombra,.tabellone-luce{display:none}.solo-tv .tabellone-zoomb{display:none}.tabellone-zoomb{margin-left:auto}.tabellone-zoomb.spento{opacity:.45}",
      ".vivo .tabellone-dado.fermo{transform:translate(-50%,-50%) translate(calc(var(--u)*var(--dx,480)),calc(var(--u)*-340)) scale(.62);transition:transform .3s .12s ease-in-out}",
      ".vivo .tabellone-pedina{filter:none}.vivo .tabellone-pedina .tabellone-disco{position:relative}.vivo .tabellone-ombra{display:block;position:absolute;left:2%;right:2%;bottom:-16%;height:40%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.8),rgba(0,0,0,0))}",
      ".vivo .tabellone-pedina.salta .tabellone-disco{animation:tabelloneSalto3 .25s ease-out}@keyframes tabelloneSalto3{0%{transform:scale(1.1)}45%{transform:translateY(-58%) scale(1.26)}82%{transform:scale(1.18,1.02)}100%{transform:scale(1.1)}}.vivo .tabellone-pedina.salta .tabellone-ombra{animation:tabelloneOmbra .25s ease-out}@keyframes tabelloneOmbra{0%,82%{transform:none;opacity:1}45%{transform:scale(.6);opacity:.5}}",
      ".vivo .tabellone-luce{display:block;position:absolute;box-sizing:border-box;border-radius:50%;opacity:0;border:calc(var(--u)*6) solid #fff;background:radial-gradient(closest-side,rgba(255,255,255,.15),rgba(255,46,136,.65))}.tabellone-luce.su{animation:tabelloneLuce .75s ease-out}@keyframes tabelloneLuce{0%{opacity:0;transform:scale(.75)}35%{opacity:1;transform:scale(1.2)}55%{opacity:1;transform:scale(.98)}70%{opacity:1;transform:scale(1.05)}100%{opacity:0;transform:scale(1)}}",
      ".tabellone-pedina.senza-passo{transition:none}.tabellone-pedina .tabellone-disco,.tabellone-pedina svg{width:100%;height:100%;display:block}",
      ".tabellone-pedina.di-turno::after{content:'';position:absolute;inset:-7px;border-radius:50%;border:5px solid var(--n-lampone);box-shadow:0 0 18px 4px var(--n-lampone);animation:tabelloneGira 1.4s ease-in-out infinite}",
      ".tabellone-pedina.di-turno .tabellone-disco{transform:scale(1.1)}.tabellone-pedina.salta .tabellone-disco{animation:tabelloneSalto .25s ease-out}",
      "@keyframes tabelloneSalto{0%{transform:translateY(0) scale(1.1)}45%{transform:translateY(-38%) scale(1.22)}100%{transform:translateY(0) scale(1.1)}}",
      "@keyframes tabelloneGira{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.5}}",
      ".tabellone-dado{position:absolute;left:50%;top:50%;z-index:6;font-size:clamp(150px,17vw,340px);line-height:1;transform:translate(-50%,-50%) scale(.3);opacity:0;pointer-events:none;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.7),0 0 60px rgba(255,46,136,.55);padding:.06em .16em .14em;border-radius:.22em;background:rgba(10,12,24,.88);box-shadow:0 0 0 4px var(--n-lampone),0 20px 60px rgba(0,0,0,.7)}",
      ".tabellone-dado.su{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(0);animation:tabelloneDado .6s ease-out}",
      ".tabellone-dado.fermo{transform:translate(-50%,-50%) scale(1.15)}",
      "@keyframes tabelloneDado{0%{transform:translate(-50%,-50%) scale(.3) rotate(-200deg)}100%{transform:translate(-50%,-50%) scale(1) rotate(0)}}",
      // il lato
      ".tabellone-lato{display:flex;flex-direction:column;gap:10px;min-height:0}",
      ".tabellone-testa{display:flex;align-items:center;gap:10px}",
      ".tabellone-esci{width:40px;height:40px;flex:none;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:1.4rem;font-weight:900;cursor:pointer}",
      ".tabellone-turno{font-weight:900;font-size:1.35em;line-height:1.15}",
      ".tabellone-lista{flex:1 1 auto;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:6px}",
      ".tabellone-riga{position:relative;display:flex;align-items:center;gap:10px;width:100%;padding:7px 10px;border-radius:14px;border:1px solid var(--o-filo);background:var(--o-carta);color:#fff;font:inherit;text-align:left;cursor:pointer}",
      ".tabellone-riga.attivo{border-color:var(--n-lampone);background:var(--o-carta-viva);box-shadow:0 0 0 2px var(--n-lampone) inset}",
      ".tabellone-disco{display:inline-flex;flex:none;align-items:center;justify-content:center}.tabellone-disco svg{display:block}",
      // 🍻 le coppie: anello del colore della coppia (due anelli per chi è in due coppie) e il 🍻 con lo stesso contorno
      // (uno stacco scuro tra il bordo del gettone e l'anello della coppia, così non si confondono)
      ".tabellone-disco.coppia{border-radius:50%;box-shadow:0 0 0 2px var(--o-fondo),0 0 0 5px var(--cp1)}.tabellone-disco.coppia2{box-shadow:0 0 0 2px var(--o-fondo),0 0 0 5px var(--cp1),0 0 0 8px var(--cp2)}",
      ".tabellone-pedina.coppia{border-radius:50%;box-shadow:0 0 0 calc(var(--lt,96px) * .03) var(--o-fondo),0 0 0 calc(var(--lt,96px) * .1) var(--cp1)}.tabellone-pedina.coppia2{box-shadow:0 0 0 calc(var(--lt,96px) * .03) var(--o-fondo),0 0 0 calc(var(--lt,96px) * .1) var(--cp1),0 0 0 calc(var(--lt,96px) * .18) var(--cp2)}",
      ".tabellone-pedina.di-turno.coppia::after{inset:calc(var(--lt,96px) * -.1 - 7px)}.tabellone-pedina.di-turno.coppia2::after{inset:calc(var(--lt,96px) * -.18 - 7px)}",   // (l'anello del turno fuori da quelli della coppia)
      // 🎡 la ruota della Mini Asta (le classi rg-* sono comuni, in css/styles.css): qui il perno non si tocca e la ruota sta al centro
      ".tabellone-rg{margin:6px auto;flex:none}.tabellone-rg .rg-gira{animation:none;cursor:default;display:flex;align-items:center;justify-content:center;font-size:clamp(18px,2.2vw,40px)}",
      ".tabellone-rg.vinto .rg-gira{transform:translate(-50%,-50%) scale(1.12);transition:transform .3s}",
      ".tabellone-segno.coppia{padding:0 5px;border-radius:8px;box-shadow:0 0 0 2px var(--cp) inset;background:color-mix(in srgb,var(--cp) 28%,transparent)}",
      ".tabellone-nomi{flex:1;min-width:0;display:flex;flex-direction:column}.tabellone-nome{font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".tabellone-segni{font-size:.95em;line-height:1.2;min-height:0;display:flex;gap:4px;flex-wrap:wrap}",
      ".tabellone-segno.si{cursor:pointer;padding:0 4px;border-radius:8px;background:rgba(255,255,255,.1);outline:1px solid var(--o-filo)}.tabellone-segno.si:hover{background:rgba(255,255,255,.22)}",
      ".tabellone-arrivo{cursor:default;font-size:.8em}",
      // chi ha tanti segni: vanno su una riga loro, sotto il nome, larga quanto la scheda
      ".tabellone-scena .tabellone-lista .tabellone-riga.molti{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;column-gap:10px;row-gap:3px;flex:none;max-height:none;padding-top:4px;padding-bottom:5px}.tabellone-riga.molti .tabellone-nomi{display:contents}.tabellone-riga.molti .tabellone-disco{grid-area:1/1}.tabellone-riga.molti .tabellone-nome{grid-area:1/2;align-self:center}.tabellone-riga.molti .tabellone-pos{grid-area:1/3;align-self:center}.tabellone-riga.molti .tabellone-shot{grid-area:1/4}.tabellone-scena .tabellone-riga.molti .tabellone-segni{grid-area:2/1/3/5;flex-wrap:wrap;overflow:visible;gap:4px 6px}",
      ".tabellone-solo-dato{display:none}.tabellone-nb-n .tabellone-bicch,.tabellone-t-nc .tabellone-bicch{margin-left:6px;vertical-align:middle}.tabellone-stati{display:flex;flex-direction:column;gap:6px}.tabellone-stati:empty{display:none}.tabellone-stato{padding:.45em .8em;border-radius:12px;font-weight:800;line-height:1.2;background:rgba(255,255,255,.07);border:1px solid var(--o-filo);font-size:clamp(17px,1.5vw,30px)}.tabellone-stato.si{background:rgba(46,204,130,.16);border-color:rgba(46,204,130,.55)}.tabellone-stato.mano{background:rgba(255,180,60,.16);border-color:rgba(255,180,60,.6)}.tabellone-stati.lato{flex:none}.tabellone-stati.lato .tabellone-stato{font-size:clamp(13px,1.05vw,21px);padding:.4em .7em}.tabellone-stati.tel{flex:none;gap:4px}.tabellone-stati.tel .tabellone-stato{font-size:13.5px;padding:6px 10px;border-radius:10px}.tabellone-stati.tel.piccola .tabellone-stato{font-size:12px;padding:2px 8px}",
      ".tabellone-suonib{margin-left:6px}.solo-tv .tabellone-suonib{display:none}",
      ".tabellone-grido{position:absolute;inset:0;z-index:9;display:flex;align-items:center;justify-content:center;background:rgba(6,8,18,.72);pointer-events:none;animation:tabelloneGrido 3.6s ease-in-out both}.tabellone-grido>div{display:flex;flex-direction:column;align-items:center;gap:1.2vh;text-align:center;padding:4vh 4vw;max-width:88%}.tabellone-grido i{font-style:normal;font-size:clamp(60px,15vh,170px);line-height:1}.tabellone-grido span{font-weight:800;font-size:clamp(20px,4vh,46px)}.tabellone-grido b{font-weight:900;font-size:clamp(28px,7.5vh,84px);line-height:1.05;color:var(--n-lampone)}@keyframes tabelloneGrido{0%{opacity:0;transform:scale(.92)}8%{opacity:1;transform:none}88%{opacity:1}100%{opacity:0}}",
      ".tabellone-pos{font-size:.8em;opacity:.65;font-weight:700}.tabellone-shot{font-weight:900;font-size:1.15em;min-width:3em;display:inline-flex;align-items:center;justify-content:flex-end;gap:.3em;font-variant-numeric:tabular-nums}.tabellone-shot b{min-width:1.15em;text-align:right}.tabellone-bicch{display:inline-block;flex:none;width:.95em;height:1.14em;vertical-align:-.2em}.tabellone-bicch svg{display:block;width:100%;height:100%}",
      ".tabellone-piu{position:absolute;right:8px;top:-6px;font-weight:900;font-size:1.6em;color:var(--o-ambra);text-shadow:0 2px 8px rgba(0,0,0,.8);animation:tabellonePiu 1.6s ease-out forwards;pointer-events:none}.tabellone-piu.meno{color:var(--n-sfida)}",
      "@keyframes tabellonePiu{0%{opacity:0;transform:translateY(8px) scale(.7)}20%{opacity:1;transform:translateY(0) scale(1.2)}100%{opacity:0;transform:translateY(-44px) scale(1)}}",
      ".tabellone-attrezzi{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
      ".tabellone-aggiungi{display:flex;gap:6px}.tabellone-campo{flex:1;min-width:0;padding:9px 12px;border-radius:10px;border:1px solid var(--o-filo-oro);background:var(--o-fondo-2);color:#fff;font:inherit;font-weight:700}.tabellone-gente{display:grid;grid-template-columns:1fr 1fr;gap:4px}",
      ".tabellone-lati{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%}.tabellone-latob{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:16px;border:1px solid var(--o-filo-oro);min-height:5em}",
      ".tabellone-lista.tanti{gap:4px}.tabellone-lista.tanti .tabellone-riga{padding:2px 10px;flex:1 1 0;min-height:38px;max-height:54px}",   // (28 dic 2026: in 9-12 tutti i nomi in vista su 1366x768)
      "@media (max-height:820px){.solo-tv .tabellone-lista.tanti{gap:3px}.solo-tv .tabellone-lista.tanti .tabellone-riga{min-height:28px;padding:0 10px}.solo-tv .tabellone-lista.tanti .tabellone-disco,.solo-tv .tabellone-lista.tanti .tabellone-disco svg{width:24px;height:24px}.solo-tv .tabellone-dv{padding:1px 6px}.solo-tv .tabellone-lato{gap:7px}}",
      "@media (max-aspect-ratio:1/1){.tabellone-lati{gap:6px}.tabellone-latob{padding:6px;gap:5px;min-height:0}.tabellone-latob .tabellone-nomi-b{gap:4px}.tabellone-latob .tabellone-nb{padding:4px 9px}.tabellone-latob .tabellone-disco{display:none}.tabellone-lista.tanti .tabellone-riga{flex:none}}",
      ".tabellone-att{display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 4px;border-radius:12px;border:1px solid var(--o-filo);background:var(--o-carta);color:#fff;font:inherit;cursor:pointer}",
      ".tabellone-att span{font-size:1.4em;line-height:1}.tabellone-att small{font-size:.68em;opacity:.8;text-align:center;line-height:1.1}.tabellone-att:disabled{opacity:.35;cursor:default}",
      ".tabellone-tira{margin:0;width:100%;min-height:64px;font-size:1.25em!important}.tabellone-tira.spento{opacity:.35}",
      // il menu di un giocatore
      ".tabellone-menu{position:absolute;z-index:30;display:none;flex-direction:column;gap:4px;padding:10px;min-width:260px;border-radius:16px;background:var(--o-carta-piena);border:1px solid var(--o-filo-oro);box-shadow:0 20px 50px rgba(0,0,0,.6)}",
      ".tabellone-menu.su{display:flex}.tabellone-menu-x~.tabellone-menu-tit,.tabellone-menu-x+.tabellone-menu-tit{padding-right:38px}.tabellone-menu-x{position:absolute;top:6px;right:6px;width:30px;height:30px;border-radius:50%;border:1px solid var(--o-filo-oro);background:transparent;color:#fff;font:inherit;font-weight:900;cursor:pointer}.tabellone-menu-tit{display:flex;align-items:center;gap:8px;padding:2px 4px 6px}",
      ".tabellone-voce{padding:9px 12px;border-radius:10px;border:0;background:rgba(255,255,255,.06);color:#fff;font:inherit;font-weight:700;text-align:left;cursor:pointer}.tabellone-voce:hover{background:rgba(255,255,255,.14)}",
      // la casella aperta
      ".tabellone-carta{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;gap:10px;padding:clamp(12px,1.6vw,30px);border-radius:20px;background:linear-gradient(180deg,rgba(21,26,46,.97),rgba(10,12,24,.98));border:1px solid var(--o-filo-oro);box-shadow:0 30px 80px rgba(0,0,0,.6);opacity:0;transform:scale(.96);pointer-events:none;transition:opacity .2s,transform .2s}",
      ".tabellone-carta.su{opacity:1;transform:none;pointer-events:auto}",
      ".tabellone-c-testa{display:flex;align-items:center;gap:12px;flex-wrap:wrap}",
      ".tabellone-c-num{padding:4px 12px;border-radius:999px;background:var(--o-carta-viva);border:1px solid var(--n-lampone);font-weight:900}",
      ".tabellone-c-foto{height:clamp(120px,18vh,220px);border-radius:16px;border:2px solid var(--o-filo-oro);box-shadow:0 10px 30px rgba(0,0,0,.5);flex:0 0 auto;background-repeat:no-repeat}",
      ".tabellone-c-ico{font-size:2.4em;line-height:1}.tabellone-c-tit{margin:0;font-size:clamp(24px,2.6vw,54px);font-weight:900;line-height:1.05}",
      ".tabellone-c-chi{display:flex;align-items:center;gap:6px;margin-left:auto;font-size:1.15em}",
      ".tabellone-pill{padding:7px 14px;border-radius:999px;border:1px solid var(--o-filo-oro);background:var(--o-carta);color:#fff;font:inherit;font-weight:800;cursor:pointer}",
      ".tabellone-c-corpo{flex:1 1 auto;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:12px}",
      ".tabellone-c-testo{margin:0;max-width:44ch;font-size:clamp(19px,1.85vw,40px);line-height:1.32;font-weight:700;letter-spacing:.005em}.tabellone-c-testo.lungo{max-width:52ch;font-size:clamp(16px,1.45vw,32px)}.tabellone-c-testo.con-ruota{max-width:70ch;font-size:clamp(14px,1.05vw,22px);opacity:.85}",
      ".tabellone-c-widget{display:flex;flex-direction:column;gap:10px;align-items:flex-start}",
      ".tabellone-c-nota{margin:0;font-weight:800;opacity:.85;font-size:1.05em}.tabellone-brindisi{color:var(--o-ambra);opacity:1}",
      ".tabellone-grande{font-size:clamp(20px,2vw,44px);font-weight:900;line-height:1.2}.tabellone-grande.domanda{font-size:clamp(20px,2.1vw,46px)}.tabellone-grande.risposta{color:var(--n-carte)}.tabellone-grande.poco{color:var(--o-ambra)}",
      ".tabellone-grande.scioglilingua{font-size:clamp(22px,2.4vw,52px)}",
      ".tabellone-riga-t{display:flex;flex-wrap:wrap;gap:10px;align-items:center}",
      ".tabellone-tasto{padding:12px 20px;border-radius:14px;border:1px solid var(--o-filo-oro);background:var(--o-carta-2);color:#fff;font:inherit;font-weight:800;font-size:1.1em;cursor:pointer}",
      ".tabellone-tasto:disabled{opacity:.4;cursor:default}.tabellone-roulette{display:flex;align-items:center;gap:clamp(16px,2.4vw,48px);width:100%}.tabellone-tamb{position:relative;flex:none;width:clamp(130px,min(19vw,36vh),420px);aspect-ratio:1}.tabellone-tamburo,.tabellone-tamburo svg{width:100%;height:100%;display:block}.tabellone-tamburo{will-change:transform}.tabellone-cane{position:absolute;left:50%;top:-10px;margin-left:-9px;border:9px solid transparent;border-top:15px solid var(--o-ambra);z-index:2}.tabellone-tamb-l{display:flex;flex-direction:column;gap:10px;align-items:flex-start;min-width:0;flex:1}.tabellone-roulette.botto .tabellone-grande{color:var(--o-ambra)}",
      ".tabellone-tasto:hover{background:rgba(255,255,255,.14)}.tabellone-tasto.rime{font-size:1.25em;padding:.7em 1.4em;margin:4px 0 6px}.tabellone-rime{display:flex;flex-direction:column;align-items:flex-start;gap:6px}.tabellone-tasto.forte{border-color:var(--n-lampone);background:var(--o-carta-viva);box-shadow:0 0 0 1px var(--n-lampone) inset}",
      ".tabellone-tasto.ok{border-color:var(--n-carte)}.tabellone-tasto.ko{border-color:var(--o-ambra)}.tabellone-tasto.num{min-width:3em;font-size:1.4em}.tabellone-tasto.lungo{text-align:left;font-weight:700}",
      ".tabellone-nomi-b,.tabellone-arg{display:flex;flex-wrap:wrap;gap:8px}",
      ".tabellone-nb{display:flex;align-items:center;gap:8px;padding:8px 14px 8px 8px;border-radius:999px;border:1px solid var(--o-filo-oro);background:var(--o-carta-2);color:#fff;font:inherit;font-weight:800;font-size:1.05em;cursor:pointer}",
      ".tabellone-arg .tabellone-nb{padding:9px 14px}.tabellone-nb.scelto{border-color:var(--n-lampone);background:var(--o-carta-viva)}.tabellone-nb-n{font-size:.9em}.tabellone-nb-meno{display:inline-grid;place-items:center;width:1.6em;height:1.6em;margin-left:2px;border-radius:50%;background:rgba(0,0,0,.35);border:1px solid var(--o-filo-oro);font-weight:900}.tabellone-c-nota.piccola{font-size:.85em;font-weight:700;opacity:.65}",
      ".tabellone-nb.usato{opacity:.32;cursor:default;filter:grayscale(1)}.tabellone-opz.tre{grid-template-columns:1fr 1fr 1fr}",
      ".tabellone-opz{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}.tabellone-o{padding:10px 14px;border-radius:12px;background:var(--o-carta);border:1px solid var(--o-filo);font-weight:800;font-size:1.1em}.tabellone-o.giusta{border-color:var(--n-carte);color:var(--n-carte)}",
      ".tabellone-carte{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;width:100%}",
      ".tabellone-cm{aspect-ratio:3/4;border-radius:12px;background:#f5f1e6;color:#111;display:flex;align-items:center;justify-content:center;font-size:clamp(28px,3.4vw,72px);box-shadow:0 6px 18px rgba(0,0,0,.4);transition:transform .25s}",
      ".tabellone-cm.coperta{background:var(--o-carta-viva);border:2px solid var(--n-lampone);color:#fff;font-size:clamp(18px,1.8vw,36px);font-weight:900}",
      ".tabellone-tempo{font-size:clamp(24px,2.4vw,52px);font-weight:900;font-variant-numeric:tabular-nums}.tabellone-tempo.ultimi{color:var(--o-ambra)}",
      ".tabellone-tempo.grande-conto{font-size:clamp(48px,6vw,130px)}",
      ".tabellone-segreto{position:relative;min-width:min(100%,640px);min-height:110px;padding:16px 22px;border-radius:18px;border:2px dashed var(--o-filo-oro);background:var(--o-carta);color:#fff;font:inherit;cursor:pointer;touch-action:none}",
      ".tabellone-segreto-e{font-weight:800;font-size:1.1em}.tabellone-segreto-v{display:none;font-size:clamp(28px,3vw,64px);font-weight:900;color:var(--n-mini)}",
      ".tabellone-segreto.vedo .tabellone-segreto-e{display:none}.tabellone-segreto.vedo .tabellone-segreto-v{display:block}.tabellone-segreto.vedo{border-style:solid;border-color:var(--n-mini)}",
      ".tabellone-sv{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,clamp(150px,19vw,380px)),1fr));gap:8px;width:100%}.tabellone-sv-p{display:flex;align-items:center;gap:8px;min-height:2.7em;padding:4px 12px 4px 6px;box-sizing:border-box;border-radius:999px;border:1px dashed var(--o-filo-oro);font-size:1.1em;min-width:0}.tabellone-sv-p b,.tabellone-sv-p>span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tabellone-sv-p>span:last-child{margin-left:auto;font-weight:800;color:var(--o-ambra)}.tabellone-sv-p.su{border-style:solid;background:var(--o-carta);animation:tabelloneEsce .3s ease-out}@keyframes tabelloneEsce{0%{opacity:0;transform:scale(.9)}100%{opacity:1;transform:none}}.tabellone-sv-ora{font-weight:900;font-size:clamp(24px,2.6vw,50px);line-height:1.2;min-height:1.2em}.tabellone-roulette.botto .tabellone-colpito{font-size:clamp(28px,3.4vw,66px);line-height:1.1}.tabellone-latob.beve,.tabellone-voto.suo{border-color:var(--n-lampone);box-shadow:0 0 0 2px var(--n-lampone) inset}",
      ".tabellone-voti{display:flex;flex-wrap:wrap;gap:8px}.tabellone-voto{display:flex;align-items:center;gap:8px;padding:8px 14px 8px 8px;border-radius:999px;background:var(--o-carta);font-size:1.1em}",
      "@media (min-aspect-ratio:1/1){.tabellone-c-corpo:has(.tabellone-rg){position:relative;overflow:hidden;padding-right:calc(var(--ruota,50%) + 24px)}.tabellone-c-corpo .tabellone-rg{position:absolute;right:4px;top:50%;margin:0;transform:translateY(-50%)}.tabellone-c-corpo:has(.tabellone-rg) .tabellone-dopo-ruota{flex-direction:column;align-items:flex-start;margin-top:8px}.tabellone-c-corpo:has(.tabellone-rg) .tabellone-dopo-ruota .tabellone-grande{font-size:clamp(26px,2.7vw,56px);line-height:1.12;overflow-wrap:anywhere}.solo-tv .tabellone-c-corpo:has(.tabellone-rg) .tabellone-c-testo{font-size:clamp(17px,1.4vw,28px)}}" +
      ".solo-tv .tabellone-carta .tabellone-c-nota{font-size:clamp(17px,1.45vw,29px);line-height:1.3;max-width:60ch}.solo-tv .tabellone-c-corpo:has(.domanda) .tabellone-c-testo{display:none}.solo-tv .tabellone-grande.domanda{font-size:clamp(28px,3vw,58px)}.solo-tv .tabellone-carta .tabellone-o{font-size:clamp(20px,1.9vw,38px)}.solo-tv .tabellone-tamb{width:clamp(130px,min(27vw,46vh),560px)}.solo-tv .tabellone-carta .tabellone-voto,.solo-tv .tabellone-carta .tabellone-nb{font-size:clamp(16px,1.4vw,28px)}.solo-tv .tabellone-arg .tabellone-nb{font-size:clamp(15px,1.15vw,22px)}" +
      ".tabellone-t-griglia .tabellone-t-b.nome{display:flex;align-items:center}.tabellone-t-nm{min-width:0;overflow:hidden;text-overflow:ellipsis}.tabellone-t-nc{flex:none;white-space:pre}.tabellone-t-griglia.corti.due{grid-template-columns:repeat(2,minmax(0,1fr))}.tabellone-t-griglia.corti .tabellone-t-b{white-space:normal!important}" +
      ".solo-tv .tabellone-segni{flex-wrap:nowrap;overflow:hidden;max-width:100%}.solo-tv .tabellone-segno{white-space:nowrap;flex:none}" +
      ".tabellone-velo-es{min-height:1.2em;font-size:clamp(28px,3vw,60px)}.solo-tv:not(.topo){cursor:none}.tabellone-t-es{flex:none;padding:10px 12px;border-radius:14px;background:var(--o-carta-viva);border:1px solid var(--o-filo-oro);font-weight:900;font-size:1.2em;line-height:1.2;text-align:center;overflow-wrap:anywhere}" +
      ".tabellone-dopo-ruota{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center}",   // (in riga: sotto la ruota il tasto resta in vista)
      // «Chi beve?»
      ".tabellone-striscia{flex:none;display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid var(--o-filo-oro)}",
      ".tabellone-preset{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.tabellone-cb{font-weight:900;font-size:1.2em;margin-right:6px}",
      ".tabellone-p{padding:9px 16px;border-radius:999px;border:1px solid var(--o-filo-oro);background:var(--o-carta-2);color:#fff;font:inherit;font-weight:800;cursor:pointer}.tabellone-p.forte{border-color:var(--o-ambra);color:var(--o-ambra)}",
      ".tabellone-tessere{display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:6px}",
      ".tabellone-tes{position:relative;display:flex;align-items:center;gap:8px;padding:6px 34px 6px 6px;border-radius:14px;border:1px solid var(--o-filo);background:var(--o-carta);color:#fff;font:inherit;cursor:pointer;text-align:left}",
      ".tabellone-tes:hover{border-color:var(--o-ambra)}.tabellone-tes.io{border-color:var(--n-lampone)}",
      ".tabellone-tnome{flex:1;min-width:0;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tabellone-tpiu{font-weight:900;font-size:1.15em}",
      ".tabellone-meno{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;font-weight:900}",
      ".tabellone-meno:hover{background:rgba(255,255,255,.25)}",
      ".tabellone-piede{display:flex;align-items:center;gap:12px}.tabellone-suggerimento{flex:1;opacity:.6;font-size:.9em;text-align:center}",
      ".tabellone-annulla{padding:10px 16px;border-radius:12px;border:1px solid var(--o-filo-oro);background:transparent;color:#fff;font:inherit;font-weight:800;cursor:pointer}.tabellone-annulla:disabled{opacity:.35}",
      ".tabellone-avanti{width:auto!important;min-width:220px;margin:0!important;font-size:1.2em!important}",
      // 🎮 il telecomando (28 dic 2026): tre schede, tasti grandi, niente animazioni, niente scorrimento a 360x640
      ".tabellone-tel .tabellone-t.tc{height:calc(var(--alt,100dvh) - 46px);min-height:0;padding:0;gap:8px}.tabellone-t-corpo{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;overflow:auto}.tabellone-t.tc .tabellone-t-dado{min-height:160px;box-shadow:none}.tabellone-t-dado .tabellone-disco{display:block}.tabellone-t-dado.prendi{flex:none;min-height:110px}" +
      ".tabellone-t-tab{flex:none;display:flex;gap:6px}.tabellone-t-tab button{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:11px 4px;border-radius:14px;border:1px solid var(--o-filo-oro);background:var(--o-carta);color:#fff;font:inherit;opacity:.75;cursor:pointer}.tabellone-t-tab button.su{opacity:1;background:var(--o-carta-viva);border:2px solid var(--n-lampone)}" +
      ".tabellone-t-riga{display:flex;gap:6px}.tabellone-t-riga>*{flex:1}.tabellone-t-riga.piede{margin-top:auto;flex-direction:row;padding:0}.tabellone-t-riga.piede .tabellone-t-b.piccolo{flex:1}.tabellone-t-pic{padding:12px 8px;border-radius:14px;border:1px solid var(--o-filo-oro);background:var(--o-carta-2);color:#fff;font:inherit;font-size:.92em;font-weight:800;cursor:pointer}" +
      ".tabellone-t-avv{padding:8px 12px;border-radius:12px;border:1px solid var(--o-ambra);font-weight:800;font-size:.9em}" +
      ".tabellone-t-cas{flex:none;display:flex;align-items:center;gap:8px;font-size:1.1em}.tabellone-t-cas span{font-size:1.5em}.tabellone-t-cas small{margin-left:auto;font-weight:800;opacity:.85}" +
      ".tabellone-t-tasti{display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start}.tabellone-t-tasti>.tabellone-t-b{flex:1 1 40%;min-width:0}.tabellone-t-tasti>.tabellone-t-griglia{flex:1 1 100%}.tabellone-t-tasti>.tabellone-t-b:first-child:nth-last-child(-n+2),.tabellone-t-tasti>.tabellone-t-b:first-child:nth-last-child(2)+.tabellone-t-b{min-height:clamp(64px,16vh,130px);font-size:1.15em}.tabellone-t-griglia.corti{grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}.tabellone-t-griglia.corti .tabellone-t-b{padding:7px 3px;font-size:.76em;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      ".tabellone-t-b{position:relative;padding:11px 10px;border-radius:14px;border:1px solid var(--o-filo-oro);background:var(--o-carta-2);color:#fff;font:inherit;font-size:.95em;font-weight:800;text-align:center;cursor:pointer;line-height:1.2}.tabellone-t-b:disabled{opacity:.4}.tabellone-t-b.largo{padding:13px 12px}" +
      ".tabellone-t-b.forte{border:2px solid var(--n-lampone)}.tabellone-t-b.scelto{background:var(--o-carta-viva);border-color:var(--n-lampone)}" +
      ".tabellone-t-griglia{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.tabellone-t-griglia .tabellone-t-b{padding:9px 30px 9px 9px;font-size:.88em;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tabellone-t-griglia .tabellone-t-b.conf{display:flex;align-items:center;gap:8px;padding:9px;font-size:1em}" +
      ".tabellone-t-meno{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}" +
      ".tabellone-t-riga.piede .tabellone-t-b.avanti{flex:2;background:var(--n-lampone);border-color:var(--n-lampone);font-size:1.15em}.tabellone-t-riga.piede .tabellone-t-b.piccolo{font-size:.85em}" +
      ".tabellone-t-conti{flex:1;min-height:0;display:flex;flex-direction:column;gap:4px}.tabellone-t-conto{flex:1 1 0;min-height:36px;max-height:58px;display:flex;align-items:center;gap:7px;padding:0 6px;border-radius:12px;background:var(--o-carta);border:1px solid var(--o-filo)}.tabellone-t-cn{flex:1;min-width:0;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      ".tabellone-t-conti{overflow-y:auto}.tabellone-t-conto.molti{flex:none;max-height:none;display:grid;grid-template-columns:auto minmax(0,1fr) auto auto auto;grid-auto-rows:auto;padding-top:4px;padding-bottom:7px;row-gap:5px}.tabellone-t-conto.molti .tabellone-t-segni{order:9;grid-column:1/-1;flex-wrap:wrap;overflow:visible;gap:6px}.tabellone-t-conto.molti .tabellone-t-segni button{min-width:44px;height:36px;padding:0 9px;max-width:100%;font-weight:800;white-space:nowrap}.tabellone-t-segni{display:flex;gap:3px;overflow:hidden}.tabellone-t-segni button{height:32px;padding:0 5px;border-radius:9px;border:1px solid var(--o-filo-oro);background:var(--o-carta-2);color:#fff;font:inherit;font-size:.9em}.tabellone-t-tot{min-width:1.7em;text-align:center;font-size:1.25em;font-variant-numeric:tabular-nums}.tabellone-t-pm{flex:none;width:44px;height:min(100%,42px);min-height:34px;border-radius:11px;border:1px solid var(--o-filo-oro);background:var(--o-carta-2);color:#fff;font:inherit;font-size:1.3em;font-weight:900;line-height:1;cursor:pointer}.tabellone-t-pm.piu{border:2px solid var(--n-lampone)}" +
      ".tabellone-t-foglio{position:fixed;inset:0;z-index:40;display:none;align-items:flex-end;background:rgba(5,6,14,.7)}.tabellone-t-foglio.su{display:flex}.tabellone-t-fg{width:100%;max-width:600px;margin:0 auto;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:22px 22px 0 0;background:var(--o-carta-piena);border:1px solid var(--o-filo-oro)}.tabellone-t-fgt{display:flex;align-items:center;gap:10px}.tabellone-t-fgt b{flex:1;font-size:1.1em}.tabellone-t-fg .tabellone-campo{flex:none;font-size:17px}" +
      ".tabellone-t-tieni{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:92px;padding:10px;border-radius:18px;border:2px dashed var(--o-filo-oro);background:var(--o-carta);color:#fff;font:inherit;touch-action:none;user-select:none;-webkit-user-select:none}.tabellone-t-tieni span{font-weight:800}.tabellone-t-sg{display:none;font-size:1.6em}.tabellone-t-tieni.vedo .tabellone-t-sg{display:block}.tabellone-t-tieni.vedo span,.tabellone-t-tieni.vedo small{display:none}" +
      ".tabellone-t-cod{opacity:.6;font-weight:700;text-align:center}@media (max-height:700px){.tabellone-t-corpo,.tabellone-t-tasti{gap:5px}.tabellone-t-corpo .tabellone-t-b{padding-top:6px;padding-bottom:6px;font-size:.88em}.tabellone-t-corpo .tabellone-t-griglia{gap:4px}.tabellone-t-corpo .tabellone-t-griglia .tabellone-t-b{padding-top:5px;padding-bottom:5px;font-size:.84em}.tabellone-t-cas{font-size:1em}.tabellone-t-tieni{min-height:64px;padding:6px}.tabellone-t-corpo .tabellone-t-griglia.tanti{gap:3px}.tabellone-t-corpo .tabellone-t-griglia.tanti .tabellone-t-b{padding-top:4px;padding-bottom:4px}.tabellone-t-corpo .tabellone-t-riga.piede .tabellone-t-b{padding-top:11px;padding-bottom:11px}}.tabellone-t-nomi.piccoli{gap:6px}.tabellone-t-nomi.piccoli .tabellone-t-nome{min-height:0;padding:7px;flex-direction:row;font-size:1em;justify-content:flex-start}.tabellone-t-nomi.piccoli .tabellone-t-nome .tabellone-disco{width:30px;height:30px}",
      // 📱 sul telefono (14 dic 2026, il proprietario: «adesso devo scorrere con lo schermo e non si vede per intera»): la casella aperta
      // prende tutto lo schermo, testata in una riga, la regola in 4 righe (📖 per leggerla tutta), i nomi su 4 colonne; con la ruota
      // la regola sparisce e la ruota si fa grande quanto lo spazio (ruotaNodo, adatta). Niente scorrimento per giocare. La carta è piena (dietro non si vede la lista).
      "@media (max-aspect-ratio:1/1){.tabellone-tav{position:static}.tabellone-carta{inset:0;padding:10px;gap:8px;border-radius:16px;font-size:15px;background:linear-gradient(180deg,rgba(21,26,46,.97),rgba(10,12,24,.98)),var(--o-fondo-2)}" +
      ".tabellone-c-testa{gap:8px}.tabellone-c-num{padding:2px 8px;font-size:.8em}.tabellone-c-foto{height:50px;border-radius:10px}.tabellone-c-ico{font-size:1.6em}" +
      ".tabellone-c-tit{font-size:20px;flex:1 1 120px;min-width:0}.tabellone-c-chi{font-size:.95em}.tabellone-c-chi .tabellone-disco{display:none}" +
      ".tabellone-c-corpo{gap:8px}.tabellone-c-testo,.tabellone-c-testo.lungo{font-size:14.5px;line-height:1.3;max-width:none;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}" +
      ".tabellone-carta.con-ruota .tabellone-c-testo{display:none}.tabellone-c-corpo .tabellone-regola-b{display:inline-flex}" +
      ".tabellone-carta.con-ruota .tabellone-preset,.tabellone-carta.con-ruota .tabellone-tessere{display:none}" +
      ".tabellone-c-widget{gap:8px}.tabellone-c-nota{font-size:.95em}.tabellone-tasto{padding:9px 14px;font-size:1em}.tabellone-nb{padding:5px 10px 5px 5px;font-size:.95em;gap:6px}.tabellone-nomi-b,.tabellone-arg{gap:6px}" +
      ".tabellone-grande{font-size:1.35em}.tabellone-tempo{font-size:26px}" +
      ".tabellone-striscia{gap:6px;padding-top:6px}.tabellone-cb{font-size:1em;margin-right:2px}.tabellone-preset{gap:6px}.tabellone-p{padding:6px 11px;font-size:.9em}" +
      ".tabellone-tessere{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}.tabellone-tes{flex-direction:column;gap:1px;padding:4px 2px 3px;text-align:center;align-items:center;border-radius:10px}" +
      ".tabellone-tes .tabellone-disco{width:24px;height:24px;display:block}.tabellone-tes .tabellone-disco svg{width:100%;height:100%}.tabellone-tnome{font-size:.8em;max-width:100%}.tabellone-tpiu{font-size:.9em}" +
      ".tabellone-meno{right:2px;top:2px;transform:none;width:20px;height:20px;font-size:.85em}" +
      ".tabellone-carta:has(.tabellone-arg) .tabellone-preset,.tabellone-carta:has(.tabellone-arg) .tabellone-tessere{display:none}" +
      ".tabellone-arg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;width:100%}.tabellone-arg .tabellone-nb{padding:6px 8px;font-size:.85em;justify-content:center;min-width:0}.tabellone-arg .tabellone-nb span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tabellone-arg.corti{grid-template-columns:repeat(3,minmax(0,1fr))}.tabellone-arg.corti .tabellone-nb{padding:6px 4px;font-size:.8em}" +
      ".tabellone-tel-card{flex-direction:column;width:94%;max-height:96%;overflow:auto;box-sizing:border-box;padding:12px;gap:10px;border-radius:18px}.tabellone-qr{width:min(46vw,27vh)}.tabellone-tel-qrcol{gap:6px}.tabellone-tel-qrcol .tabellone-tel-ind,.tabellone-tel .tabellone-c-nota,.tabellone-tel-dx>.tabellone-c-nota{display:none}" +
      ".tabellone-tel-qrcol .tabellone-tel-cod b{font-size:26px}.tabellone-tel-dx{gap:8px;width:100%}.tabellone-tel-card h2{font-size:18px}.tabellone-tel-passi{font-size:15px}.tabellone-tel-lista{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.tabellone-tel-p{padding:4px 6px;font-size:.85em}" +
      ".tabellone-menu{min-width:0}" +
      ".tabellone-regola-r{display:flex;align-items:center;gap:8px}.tabellone-regola-r .tabellone-regola-b{flex:none;margin:0;width:auto}.tabellone-regola-r .tabellone-stati{flex:1;min-width:0}.tabellone-stati{gap:3px}.tabellone-stato{font-size:12.5px;padding:3px 8px;line-height:1.15;border-radius:9px}" +
      ".tabellone-piede{gap:8px}.tabellone-suggerimento{display:none}.tabellone-annulla{padding:8px 10px;font-size:.9em}.tabellone-avanti{min-width:0;flex:1;font-size:1.05em!important}}",
      ".tabellone-regola-b{display:none;align-self:flex-start;padding:4px 12px;border-radius:999px;border:1px solid var(--o-filo-oro);background:transparent;color:#fff;font:inherit;font-size:.85em;font-weight:800;cursor:pointer}" +
      ".tabellone-regola-v{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;gap:12px;padding:16px;border-radius:inherit;background:rgba(10,12,24,.98);overflow:auto}.tabellone-regola-v p{margin:0;font-size:16px;line-height:1.4;font-weight:700}"
    ].join("");
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "Il Tabellone", icona: "🎲", tema: "oro",
    descrizione: "Il percorso a caselle da bere: dado, pedine e una sfida per casella",
    giocatoriMin: MIN, giocatoriMax: MAX, difficolta: 1,
    faccine: "tutte",   // (in «Prepariamo la partita» la scelta larga delle faccine, js/cuore/prepara.js)
    modi: [{ modo: "telefono", icona: "🖥️", nome: "Sul computer", sotto: "Tutti davanti alla TV", amici: true, min: 2 }],
    riassunto: function () { return "Metà da sopra, metà da sotto"; },
    regole: [
      "Il gioco sta su <b>un computer attaccato alla TV</b>. Un telefono inquadra il <b>QR</b> e fa da <b>telecomando</b>: tira il dado, sceglie e conta gli shottini.",
      "Ogni casella ha la sua <b>sfida</b>: si apre a tutto schermo, poi <b>«Chi beve?»</b> (tocca un nome: +1 shottino).",
      "Le <b>penitenze che durano</b> (fantasma, nomignolo, compagno di bevute…) le ricorda l'app accanto al nome.",
      "<b>Baka</b>: dici «baka» a ogni frase per un giro; se te lo scordi bevi <b>1</b> e ti dura <b>un turno in più</b>.",
      "<b>Anti-Totynema</b>: ce l'hai finché non la usi; durante una sfida scegli un altro, e quello che beve <b>raddoppia</b>. Una volta sola.",
      "<b>Rima Sosa</b>: parli <b>in rima</b> finché non tocca di nuovo a te; ogni volta che non fai la rima bevi <b>1</b> e ti dura <b>un turno in più</b>.",
      "Il gioco vi divide a caso: metà parte <b>da sopra</b> (▼) e metà <b>da sotto</b> (▲), sulla stessa strada. Vince chi arriva per primo <b>dall'altra parte</b>. Alla fine la classifica di <b>chi ha bevuto di più</b>.",
      "Si gioca solo da maggiorenni e con la testa: <b>bevete responsabilmente</b>."
    ],
    avvia: function (t) { return locale(t); },
    telecomando: function (codice) { return telecomando(codice); }   // (📱 il telefono come telecomando: #gioco=tabellone&tv=CODICE)
  });
})();
