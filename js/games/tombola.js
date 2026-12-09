/* =========================================================
   🧺 TOMBOLA — la tombola di Natale, fatta dal modello dei giochi online (4 dic 2026, lavoro della notte).
   La tombola vera, migliorata:
   - 90 numeri nel panariello; cartelle da 15 numeri (3 righe × 9 colonne, 5 per riga, ogni colonna la sua decina),
     fatte a «serie» come quelle di carta: 6 cartelle usano tutti i 90 numeri una volta sola.
   - Premi: ambo, terno, quaterna, cinquina (sulla stessa riga di una cartella), tombola (tutti e 15) e, se acceso,
     il tombolino (la seconda tombola). Ogni premio va al PRIMO che lo fa; a pari merito sullo stesso numero si divide.
   - La posta: niente soldi né Speed Coins. Ognuno compra da 1 a 6 cartelle con i «castagne» (10 a cartella, come i
     soldini della tombola in famiglia): tutto va nel piatto, il piatto si divide tra i premi come nella tombola vera.
     Vince chi chiude con più castagne (vinti − spesi).
   - Online (la priorità): ognuno sul suo telefono con le sue cartelle; chi tiene la partita estrae col tasto o da solo
     col ritmo scelto nel ⚙️; i numeri si segnano col dito o da soli; i premi li controlla il gioco e li vedono tutti.
   - «📺 Il cartellone» (sullo stesso telefono, sul tablet o sulla TV): fa da estrattore e da tabellone per chi gioca
     con le cartelle di carta: numero grande, la frase della smorfia, la voce, il tabellone 1-90, i premi da segnare a mano.
   - La smorfia: a ogni numero una frase nostra, adatta alle famiglie (data/tombola-smorfia.js), si spegne nel ⚙️.
   - Il panariello: il suono del sacchetto che si scuote prima di ogni numero, poi «È uscito… il 47!».
   ========================================================= */
(function () {
  "use strict";

  var ID = "tombola";
  var MIN = 2, MAX = 12;
  var RESPIRO = 5;                    // i secondi di respiro quando la partita riprende
  var RITARDATARI = "partita";        // chi arriva a partita cominciata guarda ed entra alla prossima (le cartelle si comprano all'inizio)
  var PROVA = window.__TB_PROVA || {};   // (solo per le prove: { ms: ritmo in ms, mano: secondi del tasto, scuoti: ms })
  var COSTO = 10;                     // castagne per cartella
  var SCUOTI = PROVA.scuoti != null ? PROVA.scuoti : 1100;   // ms del panariello prima che si veda il numero
  var RITMI = { mano: 0, lento: 9000, normale: 6000, veloce: 4000 };
  var T_CHIAMA = PROVA.chiama != null ? PROVA.chiama : 5000;   // chi chiama ha al massimo 5 s per dirlo a voce (poi il numero esce per tutti)
  var AUTOSEGNA = PROVA.autosegna || 8000;   // se ti dimentichi di segnare un tuo numero, dopo 8 s si segna da solo
  var T_MANO = PROVA.mano || 20;      // a mano: se chi estrae si distrae, dopo 20 s il numero esce da solo (nessuna schermata ferma)
  var PAUSA_PREMIO = 2600;            // dopo un premio un attimo in più, per la festa
  var PREMI = ["ambo", "terno", "quaterna", "cinquina", "tombola", "tombolino"];
  var NOME_PREMIO = { ambo: "Ambo", terno: "Terno", quaterna: "Quaterna", cinquina: "Cinquina", tombola: "Tombola", tombolino: "Tombolino" };
  var QUANTI = { ambo: 2, terno: 3, quaterna: 4, cinquina: 5, tombola: 15, tombolino: 15 };
  // come si divide il piatto (in percentuale), con e senza tombolino
  var QUOTE = { ambo: 10, terno: 15, quaterna: 20, cinquina: 25, tombola: 30 };
  var QUOTE_TB = { ambo: 10, terno: 15, quaterna: 15, cinquina: 20, tombola: 25, tombolino: 15 };

  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }
  function segno(n) { return (n > 0 ? "+" : "") + fmtN(n); }
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function piccolo(o) { return o && typeof o === "object" && JSON.stringify(o).length <= 400 ? o : null; }
  function leggi(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function scrivi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function mescola(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p || 25); } catch (e) {} }
  function setTx(n, s) { if (n && n.textContent !== s) n.textContent = s; }
  // «il 47», ma «l'89», «l'8», «l'11», «l'1»
  function art(x) { return x === 1 || x === 8 || x === 11 || (x >= 80 && x <= 89) ? "l'" + x : "il " + x; }
  function elenco(l) { return l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " e " + l[l.length - 1]; }
  // le smorfie (data/tombola-smorfia-*.js): [{ id, nome, icona, vera, nota, n: [null, [testo, sotto], …] }]. La napoletana vera
  // di partenza; poi le altre tradizioni vere (se ci sono) e quelle scritte da noi. "no" = niente smorfia
  function smorfie() {
    var l = (window.SG_TOMBOLA_SMORFIE || []).filter(function (x) { return x && x.id && x.n && x.n.length >= 91; });
    return l.sort(function (a, b) { return (a.id === "napoletana" ? 0 : a.vera ? 1 : 2) - (b.id === "napoletana" ? 0 : b.vera ? 1 : 2); });
  }
  function catSmorfia(id) { if (id === "no" || id === false) return null; var l = smorfie(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return l[0] || null; }
  function smorfia(cat, n) { var c = catSmorfia(cat); var e = c && c.n[n]; return e ? { t: e[0], s: e[1], vera: !!c.vera } : null; }
  function idSmorfia(v) { if (v === false || v === "no") return "no"; if (v === true || !v) return "napoletana"; return String(v); }

  // =========================================================
  //  I SUONI: il panariello (il sacchetto che si scuote), il numero, i premi. Tutti fatti al momento.
  // =========================================================
  function nota(f, dur, dopo, tipo, vol) {
    var c = SG.audioCtx && SG.audioCtx(); if (!c) return;
    try {
      var o = c.createOscillator(), g = c.createGain(), n = c.currentTime + (dopo || 0);
      o.type = tipo || "triangle"; o.frequency.setValueAtTime(f, n);
      g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(vol || 0.1, n + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, n + dur);
      o.connect(g); g.connect(c.destination); o.start(n); o.stop(n + dur + 0.02);
    } catch (e) {}
  }
  var RUMORE = null;
  function colpo(c, quando, vol, freq) {
    try {
      if (!RUMORE) {
        RUMORE = c.createBuffer(1, Math.floor(c.sampleRate * 0.06), c.sampleRate);
        var d = RUMORE.getChannelData(0);
        for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      }
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = RUMORE; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 1.4;
      g.gain.setValueAtTime(vol, quando);
      s.connect(f); f.connect(g); g.connect(c.destination); s.start(quando);
    } catch (e) {}
  }
  var FX = {
    // il panariello: i numeri di legno che sbattono nel cesto
    panariello: function (ms) {
      var c = SG.audioCtx && SG.audioCtx(); if (!c) return;
      var t0 = c.currentTime, dur = (ms || SCUOTI) / 1000, n = Math.max(6, Math.round(dur * 16));
      for (var i = 0; i < n; i++) colpo(c, t0 + (i / n) * dur * 0.92 + Math.random() * 0.03, 0.10 + Math.random() * 0.12, 1700 + Math.random() * 2600);
    },
    esce: function () { nota(784, 0.12, 0, "triangle", 0.09); nota(1175, 0.16, 0.08, "sine", 0.07); },
    premio: function () { [523, 659, 784].forEach(function (f, i) { nota(f, 0.16, i * 0.1, "triangle", 0.09); }); },
    tombola: function () { [523, 659, 784, 1046, 784, 1046, 1318].forEach(function (f, i) { nota(f, 0.2, i * 0.12, "triangle", 0.1); }); },
    tocco: function () { nota(660, 0.05, 0, "sine", 0.05); }
  };
  // la voce (il cartellone): «Quarantasette… il morto che parla». Solo dove c'è
  function parla(testo) {
    try {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(testo); u.lang = "it-IT"; u.rate = 0.95;
      var v = (speechSynthesis.getVoices() || []).filter(function (x) { return /^it/i.test(x.lang); })[0];
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function zitto() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} zittoNonno(); }

  // 🗣️ LA VOCE DEL NONNO (5 dic 2026): i 90 numeri e i modi di dire della smorfia napoletana registrati da una persona vera,
  // al posto della voce del telefono. L'elenco è data/tombola-nonno.js (lo scrive il programma del taglio,
  // D:/SG-tombola-prove/voce/taglia.mjs): n/d dicono se c'è il file del numero (suoni/tombola/nonno/nNN.mp3) e del modo di dire
  // (dNN.mp3), p i premi (p-ambo.mp3…). Finché non c'è (null) tutto resta come prima.
  // MP3 mono: suona su Android, iPhone e computer. I file si scaricano SOLO nel cartellone con la voce del nonno accesa
  // (i numeri sempre, i modi di dire solo con la smorfia napoletana): si tengono compressi (circa 1 MB) e si aprono uno alla volta.
  // 🎙️ Sul telefono di IL PAPPONE ci sono anche le voci registrate con lo strumento «Voce della Tombola» (js/games/tombola-voce.js,
  // NN.loc = { k: 1 }): il cartellone le usa subito, prima ancora che diventino file del sito, e al posto di quelle del sito.
  var NN = { raw: {}, prom: {}, src: [], fine: 0, coda: [], vivi: 0, gen: 0, pg: 0, loc: null };   // gen: cambia a ogni «zitto»; pg: a ogni uscita (ferma lo scaricare)
  function nonno() { var x = window.SG_TOMBOLA_NONNO; return x && x.dir && typeof x.n === "string" && x.n.indexOf("1") >= 0 ? x : null; }
  function locale(k) { return !!(NN.loc && NN.loc[k] && window.SGTombolaVoce); }
  function voceNonno() { return !!nonno() || (!!NN.loc && !!window.SGTombolaVoce && Object.keys(NN.loc).some(function (k) { return k.charAt(0) === "n"; })); }
  function haNonno(k) {   // k = "n12", "d12", "p-ambo"
    if (locale(k)) return true;
    var x = nonno(); if (!x) return false;
    if (k.charAt(0) === "p") return !!(x.p && x.p[k.slice(2)]);
    var n = +k.slice(1); return n >= 1 && n <= 90 && (k.charAt(0) === "n" ? x.n : x.d).charAt(n - 1) === "1";
  }
  function dueC(n) { return n < 10 ? "0" + n : String(n); }
  function prendiNonno(k) {   // scarica un file (una volta sola): la promessa dà l'ArrayBuffer o null
    if (NN.raw[k]) return Promise.resolve(NN.raw[k]);
    if (NN.prom[k]) return NN.prom[k];
    var x = nonno(); if (!x || !haNonno(k) || !window.fetch) return Promise.resolve(null);
    NN.prom[k] = fetch(x.dir + k + ".mp3?v=" + x.v).then(function (r) { if (!r.ok) throw new Error("manca"); return r.arrayBuffer(); })
      .then(function (b) { NN.raw[k] = b; return b; })
      .catch(function () { delete NN.prom[k]; return null; });
    return NN.prom[k];
  }
  // scarica in sottofondo, 3 alla volta, prima quelli che usciranno presto (l'ordine del panariello)
  function precaricaNonno(lista) {
    var g = ++NN.pg;
    NN.coda = lista.filter(function (k) { return haNonno(k) && !locale(k) && !NN.raw[k]; });
    NN.avanti = function () {
      if (g !== NN.pg) return;
      while (NN.vivi < 3 && NN.coda.length) {
        var k = NN.coda.shift(); if (NN.raw[k]) continue;
        NN.vivi++;
        prendiNonno(k).then(function () { NN.vivi--; if (NN.avanti) NN.avanti(); });
      }
    };
    NN.avanti();
  }
  function fermaScarico() { NN.pg++; NN.avanti = null; NN.coda = []; }
  function apriNonno(c, k) {   // ArrayBuffer → AudioBuffer (una copia: decodeAudioData si «mangia» il buffer)
    if (locale(k)) return SGTombolaVoce.buffer(c, k);
    return prendiNonno(k).then(function (b) {
      if (!b) return null;
      return new Promise(function (ok) { try { c.decodeAudioData(b.slice(0), ok, function () { ok(null); }); } catch (e) { ok(null); } });
    });
  }
  function zittoNonno() {
    NN.gen++;
    NN.src.forEach(function (s) { try { s.stop(); } catch (e) {} });
    NN.src = []; NN.fine = 0;
  }
  // dice in fila i pezzi (es. ["n47", "d47"]), con una piccola pausa tra numero e modo di dire. Se il primo pezzo non arriva
  // entro 1,5 s (rete lenta), dice tutto la voce del telefono (riserva). Torna quando finirà (ms da adesso), nella promessa.
  function diciNonno(pezzi, riserva) {
    zitto();
    var c = SG.audioCtx && SG.audioCtx(), g = NN.gen;
    if (!c) { if (riserva) parla(riserva); return; }
    var scaduto = false, tR = setTimeout(function () { scaduto = true; if (g === NN.gen && riserva) parla(riserva); }, 1500);
    NN.fine = Date.now() + 1500;   // finché non parte, conta come «sta parlando»
    // (il primo pezzo è il numero: se manca quello, meglio la voce del telefono intera che il solo modo di dire)
    Promise.all(pezzi.map(function (k) { return haNonno(k) ? apriNonno(c, k) : null; })).then(function (bufs) {
      clearTimeout(tR);
      if (g !== NN.gen || scaduto) return;
      if (!bufs[0]) { if (riserva) parla(riserva); NN.fine = 0; return; }
      bufs = bufs.filter(Boolean);
      var t = c.currentTime + 0.2;   // dopo il «din» del numero che esce
      bufs.forEach(function (b, i) {
        var s = c.createBufferSource(); s.buffer = b; s.connect(c.destination);
        try { s.start(t); } catch (e) {}
        NN.src.push(s);
        t += b.duration + (i < bufs.length - 1 ? 0.35 : 0);
      });
      NN.fine = Date.now() + Math.round((t - c.currentTime) * 1000);
    });
  }
  function parlaNonno() { return NN.fine > Date.now() ? NN.fine - Date.now() : 0; }   // ms che mancano alla fine della voce

  // =========================================================
  //  LE REGOLE (senza grafica): le cartelle a serie, i premi, il piatto
  // =========================================================
  // i numeri di una colonna: 1-9, 10-19, …, 70-79, 80-90
  function colonna(c) { var a = c === 0 ? 1 : c * 10, b = c === 8 ? 90 : c * 10 + 9, l = []; for (var x = a; x <= b; x++) l.push(x); return l; }
  // una SERIE di 6 cartelle come quelle di carta: ogni numero da 1 a 90 una volta sola, ogni cartella 15 numeri
  // (5 per riga), in ogni colonna da 1 a 3 numeri, dall'alto in basso in ordine. Cartella = 27 caselle (0 = vuota), riga per riga
  function serie() {
    for (var prova = 0; prova < 200; prova++) {
      var s = serieProva(); if (s) return s;
    }
    throw new Error("serie");
  }
  function serieProva() {
    var cont = [], c, i;   // cont[cartella][colonna] = quanti numeri
    for (i = 0; i < 6; i++) { cont.push([]); for (c = 0; c < 9; c++) cont[i].push(1); }
    // i numeri in più di ogni colonna (oltre all'uno per cartella): 3, 4×7, 5 = 36, sei per cartella
    var extra = []; for (c = 0; c < 9; c++) for (i = 0; i < colonna(c).length - 6; i++) extra.push(c);
    extra = mescola(extra);
    var resto = [6, 6, 6, 6, 6, 6];
    for (var e = 0; e < extra.length; e++) {
      c = extra[e];
      var ok = [];
      for (i = 0; i < 6; i++) if (resto[i] > 0 && cont[i][c] < 3) ok.push(i);
      if (!ok.length) return null;
      // prima le cartelle con più posto (così non si resta bloccati in fondo)
      var max = Math.max.apply(null, ok.map(function (x) { return resto[x]; }));
      ok = ok.filter(function (x) { return resto[x] === max; });
      i = ok[rnd(ok.length)]; cont[i][c]++; resto[i]--;
    }
    var cartelle = [];
    var numCol = []; for (c = 0; c < 9; c++) numCol.push(mescola(colonna(c)));
    for (i = 0; i < 6; i++) {
      var righe = righeDi(cont[i]); if (!righe) return null;
      var cella = []; for (var k = 0; k < 27; k++) cella.push(0);
      for (c = 0; c < 9; c++) {
        var miei = numCol[c].splice(0, cont[i][c]).sort(function (a, b) { return a - b; });
        righe[c].forEach(function (r, j) { cella[r * 9 + c] = miei[j]; });
      }
      cartelle.push(cella);
    }
    return mescola(cartelle);
  }
  // in quali righe vanno i numeri di ogni colonna, perché ogni riga ne abbia 5
  function righeDi(cnt) {
    for (var prova = 0; prova < 300; prova++) {
      var per = [0, 0, 0], out = [], ok = true;
      var ordine = mescola([0, 1, 2, 3, 4, 5, 6, 7, 8]).sort(function (a, b) { return cnt[b] - cnt[a]; });
      var tmp = {};
      for (var j = 0; j < 9 && ok; j++) {
        var c = ordine[j], n = cnt[c];
        var libere = [0, 1, 2].filter(function (r) { return per[r] < 5; });
        if (libere.length < n) { ok = false; break; }
        // le righe con meno numeri prima, un po' a caso
        libere = mescola(libere).sort(function (a, b) { return per[a] - per[b]; });
        var scelte = libere.slice(0, n).sort();
        scelte.forEach(function (r) { per[r]++; });
        tmp[c] = scelte;
      }
      if (!ok || per[0] !== 5 || per[1] !== 5 || per[2] !== 5) continue;
      for (var c2 = 0; c2 < 9; c2++) out.push(tmp[c2]);
      return out;
    }
    return null;
  }
  // n cartelle per una persona (da una serie: tutte diverse, nessun numero ripetuto tra le sue cartelle)
  function cartellePer(n) { return serie().slice(0, Math.max(1, Math.min(6, n))); }
  // il piatto e le quote dei premi in palio
  function premiIniziali(piatto, conTombolino) {
    var q = conTombolino ? QUOTE_TB : QUOTE, l = [], dato = 0;
    PREMI.forEach(function (t) { if (q[t]) { var v = Math.floor(piatto * q[t] / 100); l.push({ t: t, q: v, w: null, n: 0 }); dato += v; } });
    // gli spiccioli che avanzano vanno alla tombola
    l.forEach(function (p) { if (p.t === "tombola") p.q += piatto - dato; });
    return l;
  }
  // dopo il numero x (estratti = tutti, x compreso): chi vince il prossimo premio. carte = { id: [cartella, …] }.
  // Torna i premi vinti con questo numero (di solito nessuno, a volte uno). w = [{ id, c, r }] (r = riga, −1 = tutta)
  function controllaPremi(premi, carte, estratti, x) {
    var usciti = {}; estratti.forEach(function (n) { usciti[n] = 1; });
    var vinti = [];
    for (var guard = 0; guard < 6; guard++) {
      var p = null; premi.forEach(function (q) { if (!p && !q.w) p = q; });
      if (!p) break;
      var w = [], k = QUANTI[p.t];
      Object.keys(carte).forEach(function (id) {
        (carte[id] || []).forEach(function (cell, ci) {
          if (cell.indexOf(x) < 0) return;
          if (k <= 5) {
            for (var r = 0; r < 3; r++) {
              var riga = cell.slice(r * 9, r * 9 + 9);
              if (riga.indexOf(x) < 0) continue;
              var tot = riga.filter(function (v) { return v && usciti[v]; }).length;
              if (tot >= k) w.push({ id: id, c: ci, r: r });
            }
          } else {
            var tutti = cell.every(function (v) { return !v || usciti[v]; });
            if (!tutti) return;
            // il tombolino non va alla stessa cartella che ha fatto tombola
            if (p.t === "tombolino" && premi.some(function (q) { return q.t === "tombola" && q.w && q.w.some(function (y) { return y.id === id && y.c === ci; }); })) return;
            w.push({ id: id, c: ci, r: -1 });
          }
        });
      });
      if (!w.length) break;
      p.w = w; p.n = estratti.length; vinti.push(p);
      // con lo stesso numero si può fare solo un premio di riga (le righe crescono di uno alla volta); tombola e
      // tombolino invece si controllano di nuovo (due cartelle piene insieme: tombola divisa, il tombolino aspetta)
      if (k <= 5) break;
      if (p.t === "tombola") continue;
      break;
    }
    return vinti;
  }
  // quanto prende ognuno di un premio: diviso in parti uguali tra le vincite (due cartelle vincenti = due parti)
  function parti(p) {
    var out = {}, n = (p.w || []).length; if (!n) return out;
    var base = Math.floor(p.q / n), resto = p.q - base * n;
    p.w.forEach(function (w, i) { out[w.id] = (out[w.id] || 0) + base + (i < resto ? 1 : 0); });
    return out;
  }
  function finito(premi) { return premi.every(function (p) { return !!p.w; }); }

  // =========================================================
  //  CHI TIENE LA PARTITA (online): estrae, controlla i premi, tiene i conti e manda la «foto»
  // =========================================================
  function host(t) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var imp = t.impostazioni || {};
    var nomeHost = t.nomeProfilo() || "Host";
    var IO = t.mioId || "host";
    var PROVA_PROP = String(nomeHost).trim().toUpperCase() === "IL PAPPONE";
    var MINIMO = PROVA_PROP ? 1 : MIN, VIVI = 1;
    function regole(im) { im = im || {}; return { ritmo: RITMI.hasOwnProperty(im.ritmo) ? im.ritmo : "normale", segna: im.segna === "solo" ? "solo" : "dito", tombolino: im.tombolino !== false, smorfia: idSmorfia(im.smorfia), chiama: im.chiama === "no" || im.chiama === "host" ? im.chiama : "turno" }; }
    var H = { fase: "lobby", codice: "…", pronta: false, partita: 0, rip: 0, imp: regole(imp), mazzo: [], estr: [], premi: [], piatto: 0,
      pausa: false, prossimo: 0, classifica: null, fineAlle: 0, chiama: null, detto: 0, giro: [], vintiOra: 0,
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), nc: 2, saldo: 0 }], guarda: [] };
    var carte = {};   // id → [cartelle]: il vice le ha nella copia (non sono segrete, ma vanno solo a chi le gioca)
    var to = null;
    var R = t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players), attesi = [];
    if (riprendo) {
      H = R.stato; H.pronta = false; H.rip = (H.rip || 0) + 1; H.guarda = H.guarda || []; H.giro = H.giro || [];
      if (H.estr && H.detto < H.estr.length) H.detto = H.estr.length;   // (il numero che si stava chiamando: dopo la ripresa lo vedono tutti)
      carte = H.carte || {}; delete H.carte;
      H.players.forEach(function (p) {
        if (p.id !== IO && !p.via && p.id !== (R.daRiserva && R.vecchioHost)) attesi.push(p.id);
        p.forse = false; p.via = p.id !== IO; if (p.id === IO) p.omino = t.mioOmino(p.nome);
      });
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function ferma() { if (to) { clearTimeout(to); to = null; } }

    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.imp = regole(im); bd(); };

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
        var p = pById(id); if (!p) return;
        p.forse = false;
        if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); bd(); return; }
        // in partita chi esce resta nei conti (le sue cartelle sono pagate e possono ancora vincere): solo «via»
        p.via = true; bd();
      },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (m.t === "join") {
          var p = pById(id), nome = String(m.nome || "Amico").slice(0, 16);
          if (!p && !t.puoSedersi(id, nome)) {
            if (!H.guarda.some(function (x) { return x.id === id; })) H.guarda.push({ id: id, nome: nome });
            bd(); return;
          }
          // a partita cominciata le cartelle sono già comprate: chi arriva riceve le foto e guarda; alla «Nuova tombola» il
          // suo join (che il collegamento ripete) lo porta in saletta (come nel modello, RITARDATARI «partita»)
          if (!p && H.fase !== "lobby") return;
          if (!p && H.fase === "lobby" && H.players.length < MAX) {
            H.guarda = H.guarda.filter(function (x) { return x.id !== id; });
            H.players.push({ id: id, nome: nome, omino: avatarValido(m.omino), nc: 2, saldo: 0 });
          }
          if (p) { p.forse = false; if (p.via && H.fase !== "lobby") p.via = false; if (!p.omino) p.omino = avatarValido(m.omino); }
          bd();
          if (p && H.fase !== "lobby" && carte[id]) privato(id, { t: "cart", k: H.partita, c: carte[id] });
          return;
        }
        var q = pById(id);
        if (!q) return;
        if (m.t === "nc" && H.fase === "lobby") { q.nc = Math.max(1, Math.min(6, +m.n || 1)); bd(); }
        else if (m.t === "detto" && H.chiama && H.chiama.id === id) dichiara(+m.n);
      }
    }, { ripresa: riprendo });
    if (!rete) return senzaRete(t);
    if (riprendo && rete.codice) H.codice = rete.codice;

    function vm() {
      var adesso = Date.now();
      return { fase: H.fase, codice: H.codice, pronta: H.pronta, partita: H.partita, tiene: IO, rip: H.rip, imp: H.imp,
        estr: H.estr, premi: H.premi, piatto: H.piatto, pausa: !!H.pausa, classifica: H.classifica, respiro: H.respiro || 0,
        // i secondi che mancano (non l'ora): il prossimo numero, a mano
        resta: H.fase === "gioco" && H.prossimo ? Math.max(0, Math.ceil((H.prossimo - adesso) / 1000)) : 0,
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, nc: p.nc, saldo: p.saldo, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" ? (p.omino || null) : piccolo(p.omino) }; }),
        // chi chiama a voce il numero appena uscito (gli altri lo vedono quando l'ha detto: detto = quanti numeri vedono tutti)
        chiama: H.fase === "gioco" ? H.chiama : null, detto: H.fase === "lobby" ? 0 : H.detto,
        // le cartelle di tutti (non sono segrete: alla tombola vera si vedono sul tavolo), per «🔥 Chi è vicino» e per sbirciare
        carte: H.fase === "lobby" ? null : corte(),
        guarda: H.guarda };
    }
    function corte() { var o = {}; Object.keys(carte).forEach(function (id) { o[id] = carte[id].map(function (c) { return c.join(","); }); }); return o; }
    function privato(id, m) {
      if (id === IO) { cbHost.cart = { k: m.k, c: m.c }; return; }
      m.to = id; rete.inviaVeloce(m);
    }
    function ricorda() {
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {};
      Object.keys(H).forEach(function (x) { s[x] = H[x]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, nc: p.nc, saldo: p.saldo, via: !!p.via, omino: piccolo(p.omino) }; });
      s.carte = carte;
      t.ricorda(s);
    }
    function bd() { var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegna(t, v, cbHost); }

    // ----- la partita -----
    function comincia() {
      if (H.fase !== "lobby" || presenti().length < MINIMO) return;
      H.players = presenti();
      H.fase = "gioco"; H.partita++; H.classifica = null; H.estr = []; H.pausa = false; H.respiro = 0; H.chiama = null; H.detto = 0; H.giro = [];
      H.mazzo = mescola(colonna(0).concat(colonna(1), colonna(2), colonna(3), colonna(4), colonna(5), colonna(6), colonna(7), colonna(8)));
      carte = {}; H.piatto = 0;
      H.players.forEach(function (p) { p.nc = Math.max(1, Math.min(6, p.nc || 1)); carte[p.id] = cartellePer(p.nc); p.saldo = -p.nc * COSTO; H.piatto += p.nc * COSTO; });
      H.premi = premiIniziali(H.piatto, H.imp.tombolino);
      H.players.forEach(function (p) { privato(p.id, { t: "cart", k: H.partita, c: carte[p.id] }); });
      if (t.aCheSiamo) t.aCheSiamo("Si estrae: 0 su 90");
      programma(2500);
      bd();
    }
    // il prossimo numero: da solo col ritmo, oppure a mano (con un tempo massimo: nessuna schermata ferma)
    function programma(ms) {
      ferma();
      if (H.fase !== "gioco") return;
      var r = PROVA.ms || RITMI[H.imp.ritmo];
      if (H.pausa) { H.prossimo = 0; return; }
      if (!r) { H.prossimo = Date.now() + (ms || 0) + T_MANO * 1000; to = setTimeout(estrai, (ms || 0) + T_MANO * 1000 + 600); return; }
      H.prossimo = 0;
      to = setTimeout(estrai, ms != null ? ms : r);
    }
    // chi chiama il prossimo numero: sempre chi tiene la partita, oppure a turno (mai la stessa persona finché non hanno
    // chiamato tutti, poi il giro ricomincia mescolato; chi è uscito salta il turno)
    function chiChiama() {
      var m = H.imp.chiama;
      if (m === "host") return IO;
      if (m !== "turno") return null;
      var vivi = presenti().filter(function (p) { return !p.forse; }).map(function (p) { return p.id; });
      if (!vivi.length) return null;
      for (var g = 0; g < 2; g++) {
        while (H.giro.length) { var id = H.giro.shift(); if (vivi.indexOf(id) >= 0) return id; }
        var ultimo = H.chiama && H.chiama.id;
        H.giro = mescola(vivi);
        // (il primo del giro nuovo non è chi ha chiamato per ultimo)
        if (H.giro.length > 1 && H.giro[0] === ultimo) { H.giro.push(H.giro.shift()); }
      }
      return null;
    }
    function estrai() {
      ferma();
      if (H.fase !== "gioco" || !H.mazzo.length) return;
      if (H.chiama && H.detto < H.estr.length) return;   // (si sta ancora chiamando il numero di prima)
      var x = H.mazzo.shift();
      H.estr.push(x);
      var vinti = controllaPremi(H.premi, carte, H.estr, x);
      vinti.forEach(function (p) { var pt = parti(p); Object.keys(pt).forEach(function (id) { var q = pById(id); if (q) q.saldo += pt[id]; }); });
      H.vintiOra = vinti.length;
      if (t.aCheSiamo) t.aCheSiamo("Estratti " + H.estr.length + " su 90");
      var chi = chiChiama();
      H.chiama = chi ? { id: chi, n: H.estr.length } : null;
      if (chi) {
        // il numero esce PRIMA sul telefono di chi chiama: lo dice a voce, tocca «Detto!» (o passa il tempo) e lo vedono tutti
        H.detto = H.estr.length - 1;
        bd();
        to = setTimeout(function () { dichiara(H.estr.length); }, SCUOTI + T_CHIAMA);
        return;
      }
      H.detto = H.estr.length;
      dopoUscita(false);
    }
    function dichiara(n) {
      if (H.fase !== "gioco" || !H.chiama || n !== H.estr.length || H.detto >= n) return;
      ferma(); H.detto = n;
      dopoUscita(true);
    }
    // il numero lo vedono tutti: la festa, poi il prossimo (o la classifica)
    function dopoUscita(chiamato) {
      var vinti = H.vintiOra;
      var scuoti = chiamato ? 0 : SCUOTI;
      if (finito(H.premi) || !H.mazzo.length) {
        // l'ultimo premio: si vede la festa, poi la classifica
        H.fineAlle = Date.now() + scuoti + 4200;
        bd();
        to = setTimeout(fine, scuoti + 4200);
        return;
      }
      var r = PROVA.ms || RITMI[H.imp.ritmo];
      bd();
      programma((r || 0) + scuoti + (vinti ? PAUSA_PREMIO : 0) - (r ? 0 : scuoti));
      if (!r) { H.prossimo = Date.now() + scuoti + (vinti ? PAUSA_PREMIO : 0) + T_MANO * 1000; bd(); }
    }
    // a mano: il tasto di chi estrae (non prima che il numero di prima si sia visto)
    var ultimoTocco = 0;
    function estraiAMano() {
      if (H.fase !== "gioco" || H.pausa || (H.chiama && H.detto < H.estr.length)) return;
      if (Date.now() - ultimoTocco < SCUOTI + 300) return;
      ultimoTocco = Date.now(); estrai();
    }
    function pausa() {
      if (H.fase !== "gioco") return;
      H.pausa = !H.pausa;
      if (H.pausa) { ferma(); H.prossimo = 0; } else programma(1200);
      bd();
    }
    function fine() {
      ferma();
      var ord = H.players.slice().sort(function (a, b) { return b.saldo - a.saldo; });
      H.classifica = ord.map(function (p) { return { id: p.id, nome: p.nome, punti: p.saldo, pos: 1 + ord.filter(function (q) { return q.saldo > p.saldo; }).length }; });
      H.fase = "fine";
      bd();
      if (t.risultato) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    function nuova() {
      if (H.fase !== "fine") return;
      ferma(); H.fase = "lobby"; H.classifica = null; H.estr = []; H.premi = []; H.piatto = 0;
      H.players = presenti(); H.players.forEach(function (p) { p.saldo = 0; });
      bd();
    }
    t.onRivincita = nuova;

    // ----- la ripresa: qualche secondo di respiro, poi si continua da dove si era (i numeri usciti restano) -----
    var nRespiri = 0;
    function riprendi() {
      if (H.fase === "fine") return bd();
      H.respiro = Date.now() + RESPIRO * 1000; H.pausa = false;
      bd();
      to = setTimeout(dopoRespiro, RESPIRO * 1000);
    }
    function dopoRespiro() {
      to = null;
      var tutti = attesi.every(function (id) { var p = pById(id); return !p || !p.via; });
      if (!tutti && ++nRespiri < 3) { H.respiro = Date.now() + RESPIRO * 1000; bd(); to = setTimeout(dopoRespiro, RESPIRO * 1000); return; }
      H.respiro = 0;
      if (finito(H.premi) || !H.mazzo.length) return fine();
      bd(); programma(1500);
    }

    var cbHost = { sonoHost: true, myId: IO, cart: null, minimo: MINIMO, onComincia: comincia, onNuova: nuova, onEstrai: estraiAMano, onPausa: pausa,
      onDetto: function (n) { if (H.chiama && H.chiama.id === IO) dichiara(n); },
      onCartelle: function (n) { var p = pById(IO); if (p && H.fase === "lobby") { p.nc = Math.max(1, Math.min(6, n)); bd(); } },
      onEsci: function () {
        function via() { ferma(); t.ricorda(null); rete.chiudi(); t.esci(); }
        if (H.fase === "gioco") return t.conferma("Chiudere la tombola per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };
    if (riprendo && carte[IO]) cbHost.cart = { k: H.partita, c: carte[IO] };
    if (riprendo) riprendi(); else bd();
  }

  // =========================================================
  //  OSPITE: disegna le foto, riceve le sue cartelle e manda solo le sue scelte
  // =========================================================
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var S = { rete: null, myId: null, nome: "", vm: null };
    function manda(m) { if (S.rete) S.rete.invia(m); }
    var cb = { sonoHost: false, myId: null, cart: null,
      onCartelle: function (n) { manda({ t: "nc", n: n }); },
      onDetto: function (n) { manda({ t: "detto", n: n }); },
      onEsci: function () {
        function via() { if (S.rete) S.rete.chiudi(); t.esci(); }
        if (t.guarda) return t.conferma("Smetti di guardare?", null, "Esci", via);
        if (S.vm && S.vm.fase === "gioco") return t.conferma("Uscire dalla tombola?", "Le tue cartelle restano in gioco.", "Esci", via);
        via();
      } };
    if (t.nomeProfilo()) { S.nome = t.nomeProfilo(); collega(); } else chiediNome();
    function chiediNome() {
      var s = t.schermata({ icona: "🧺", titolo: "Entra nella tombola", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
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
          else if (m.t === "cart") { if (!cb.cart || cb.cart.k !== m.k || JSON.stringify(cb.cart.c) !== JSON.stringify(m.c)) { cb.cart = { k: m.k, c: m.c }; if (S.vm) disegna(t, S.vm, cb); } }
        },
        onChiuso: function (perche) { errore(t, perche && perche.sparito ? "L'host non è tornato: la stanza è chiusa." : "L'host ha chiuso la tombola."); },
        onErrore: function () { if (S.rete) S.rete.chiudi(); erroreRete(t, "Non riesco a entrare nella stanza.", collega); }
      });
      if (!S.rete) senzaRete(t);
    }
    function attesa() {
      var s = t.schermata({ icona: "🧺", titolo: "Entro nella tombola…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
    }
  }

  // =========================================================
  //  DISEGNO ONLINE (uguale per tutti): saletta, gioco, fine
  // =========================================================
  var UI = null, FIN = null;
  function lasciaUI() { if (UI) fermaTimer(UI); UI = null; zitto(); }
  function disegna(t, vm, cb) {
    cb.vm = vm;
    if (vm.fase === "lobby") { lasciaUI(); FIN = null; return lobby(t, vm, cb); }
    if (vm.fase === "fine") {
      lasciaUI();
      var kf = "fine|" + vm.partita;
      if (FIN && FIN.k === kf && FIN.t === t && document.body.contains(FIN.s)) return;
      FIN = { k: kf, t: t, s: finale(t, vm, cb) };
      return;
    }
    FIN = null;
    if (!UI || UI.t !== t || !document.body.contains(UI.s)) { lasciaUI(); UI = creaSchermo(t, cb); }
    aggiorna(UI, vm, cb);
  }
  function lobby(t, vm, cb) {
    stile();
    var io = null; vm.players.forEach(function (p) { if (p.id === cb.myId) io = p; });
    var guardano = vm.guarda || [], guardo = guardano.some(function (p) { return p.id === cb.myId; });
    var extra = [], el = t.el;
    var piatto = vm.players.reduce(function (s, p) { return s + (p.nc || 1) * COSTO; }, 0);
    if (io && !t.guarda) {
      // le mie cartelle: da 1 a 6 (si comprano coi castagne, 10 l'una)
      var box = el("div", { class: "tb-compra" }, [el("div", { class: "tb-compra-t", text: "🎟️ Quante cartelle vuoi?" })]);
      var riga = el("div", { class: "tb-compra-r" });
      for (var n = 1; n <= 6; n++) (function (n) {
        riga.appendChild(el("button", { class: "tb-nc" + (io.nc === n ? " attiva" : ""), text: String(n), onclick: function () { FX.tocco(); cb.onCartelle(n); } }));
      })(n);
      box.appendChild(riga);
      box.appendChild(el("div", { class: "tb-compra-s", text: "🌰 " + COSTO + " castagne a cartella · tu ne spendi " + fmtN((io.nc || 1) * COSTO) }));
      extra.push(box);
    }
    var im = vm.imp || {};
    extra.push(el("p", { class: "modulo-nota", style: "text-align:center", text: "🌰 Nel piatto: " + fmtN(piatto) + " castagne · " + (im.tombolino ? "ambo, terno, quaterna, cinquina, tombola e tombolino" : "ambo, terno, quaterna, cinquina e tombola") }));
    if (guardano.length) extra.push(el("p", { class: "modulo-nota", text: "👀 Guardano: " + guardano.map(function (p) { return p.id === cb.myId ? "tu" : p.nome; }).join(", ") }));
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: cb.minimo || MIN,
      vuoti: Math.max(0, (cb.minimo || MIN) - vm.players.length),
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome + " · " + (p.nc || 1) + "🎟️", omino: p.omino || null, host: vm.tiene ? p.id === vm.tiene : i === 0, tu: p.id === cb.myId }; }),
      extra: extra,
      spettatore: t.guarda ? "👀 Guardi soltanto" : guardo ? "👀 Questa volta guardi" : !cb.sonoHost && !io && vm.players.length >= MAX ? "👀 La stanza è piena: guardi la tombola" : false,
      attesa: "Aspetta che l'host cominci!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  function svuota(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function fermaTimer(ui) { (ui.timer || []).forEach(function (x) { clearTimeout(x); clearInterval(x); }); ui.timer = []; }
  function nomeDi(vm, id, cb) { var p = null; (vm.players || []).forEach(function (x) { if (x.id === id) p = x; }); return !p ? "Qualcuno" : id === cb.myId ? "Tu" : p.nome; }

  // quanti numeri vede questo telefono: chi chiama vede subito l'ultimo, gli altri quando l'ha detto (vm.detto)
  function visibili(vm, cb) {
    var n = (vm.estr || []).length;
    if (vm.chiama && vm.chiama.n === n && (vm.detto || 0) < n && cb.myId !== vm.chiama.id) return n - 1;
    return n;
  }
  function staChiamando(vm, cb) { var n = (vm.estr || []).length; return !!(vm.chiama && vm.chiama.n === n && (vm.detto || 0) < n && cb.myId === vm.chiama.id); }
  // le cartelle dalla foto (stringhe «3,0,21,…») o dal messaggio privato
  function leggiCarte(l) { return (l || []).map(function (s) { return String(s).split(",").map(function (x) { return +x || 0; }); }); }
  function mieCarte(vm, cb) { if (cb.cart && cb.cart.c && cb.cart.k === vm.partita) return cb.cart.c; return vm.carte && vm.carte[cb.myId] ? leggiCarte(vm.carte[cb.myId]) : null; }

  // ---- i pezzi comuni (online e cartellone): la pallina col numero e la smorfia, il tabellone 1-90, una cartella ----
  function pallina(el) {
    var num = el("b", { class: "tb-num" }), sm = el("div", { class: "tb-sm" }), smt = el("div", { class: "tb-smt" }), sms = el("div", { class: "tb-sms" });
    var box = el("div", { class: "tb-palco" }, [el("div", { class: "tb-ball" }, [el("span", { class: "tb-ball-luce" }), num]), el("div", { class: "tb-palco-tx" }, [sm, smt, sms])]);
    return { box: box, num: num, sm: sm, smt: smt, sms: sms, n: null,
      // il panariello che si scuote (testo: «🗣️ Luca chiama il numero…» mentre un altro lo sta dicendo)
      scuoti: function (testo) { box.classList.remove("esce"); box.classList.add("scuote"); setTx(num, ""); setTx(sm, testo || "🧺 Si scuote il panariello…"); setTx(smt, ""); setTx(sms, ""); },
      mostra: function (x, cat, festa, chiamo) {
        box.classList.remove("scuote"); box.classList.remove("esce"); void box.offsetWidth; if (festa !== false) box.classList.add("esce");
        box.classList.toggle("chiamo", !!chiamo);
        setTx(num, x ? String(x) : "");
        var f = x ? smorfia(cat, x) : null;
        setTx(sm, x ? (chiamo ? "🗣️ Dillo a voce: " + art(x) + "!" : "È uscito… " + art(x) + "!") : "Si comincia!");
        setTx(smt, f ? (f.vera ? "«" + f.t + "»" : f.t) : "");
        setTx(sms, f ? f.s : "");
        box.classList.toggle("con-smorfia", !!f);
      } };
  }
  function tabellone(el) {
    var g = el("div", { class: "tb-tab" }), celle = [];
    for (var r = 0; r < 9; r++) for (var c = 0; c < 10; c++) {
      var n = r * 10 + c + 1, d = el("div", { class: "tb-tc" + (c === 4 ? " sx" : "") + (r === 2 || r === 5 ? " sotto" : ""), text: String(n) });
      celle[n] = d; g.appendChild(d);
    }
    var usciti = {};
    return { box: g, agg: function (estr) {
      var ora = {}; estr.forEach(function (x) { ora[x] = 1; });
      for (var n = 1; n <= 90; n++) { var u = !!ora[n]; if (!!usciti[n] !== u) celle[n].classList.toggle("on", u); }
      usciti = ora;
      g.querySelectorAll(".ult").forEach(function (x) { x.classList.remove("ult"); });
      var l = estr[estr.length - 1]; if (l) celle[l].classList.add("ult");
    } };
  }
  // una cartella: 27 caselle (0 = vuota); onTocca null = solo da guardare (le cartelle degli amici)
  function cartella(el, cell, ci, onTocca) {
    var g = el("div", { class: "tb-cart" + (onTocca ? "" : " sola") }), celle = [];
    cell.forEach(function (n, i) {
      var d = el("div", { class: "tb-cc" + (n ? "" : " vuota"), text: n ? String(n) : "" });
      if (n && onTocca) d.onclick = function () { onTocca(n, ci, d); };
      celle.push(d); g.appendChild(d);
    });
    return { box: g, celle: celle, cell: cell };
  }

  function creaSchermo(t, cb) {
    stile();
    var el = t.el, s = t.schermata({}); s.classList.add("tb-piena");
    var ui = { t: t, s: s, cb: cb, timer: [], k: null, kCart: null, nVisti: -1, premiVisti: {}, segni: {}, quando: {}, chiaveSegni: null, tabAperto: false, spio: null };
    var esci = el("button", { class: "tb-esci", "aria-label": "Esci", text: "‹", onclick: cb.onEsci });
    ui.info = el("div", { class: "tb-info" });
    ui.btTab = el("button", { class: "tb-mini", text: "🔢 Tabellone", onclick: function () { ui.tabAperto = !ui.tabAperto; ui.wrap.classList.toggle("tab-su", ui.tabAperto); setTx(ui.btTab, ui.tabAperto ? "🎟️ Cartelle" : "🔢 Tabellone"); adatta(ui); } });
    ui.btPausa = el("button", { class: "tb-mini", text: "⏸", onclick: function () { if (cb.onPausa) cb.onPausa(); } });
    ui.pal = pallina(el);
    ui.ultimi = el("div", { class: "tb-ultimi" });
    ui.premi = el("div", { class: "tb-premi" });
    // «🔥 Chi è vicino»: chi sta per fare il prossimo premio; si tocca per sbirciare le cartelle degli amici
    ui.vicino = el("button", { class: "tb-vicino", onclick: function () { apriSpia(ui, null); } });
    ui.cartBox = el("div", { class: "tb-carte" });
    ui.tab = tabellone(el);
    ui.tabBox = el("div", { class: "tb-tabbox" }, [ui.tab.box]);
    ui.mezzo = el("div", { class: "tb-mezzo" }, [ui.cartBox, ui.tabBox]);
    ui.piede = el("div", { class: "tb-piede" });
    ui.festa = el("div", { class: "tb-festa" });
    ui.spia = el("div", { class: "tb-spia" });
    ui.targa = !!t.guarda && !t.eliminazione;
    ui.wrap = el("div", { class: "tb-scena" + (ui.targa ? " tb-con-targa" : "") }, [
      el("div", { class: "tb-barra" }, [esci, ui.info, ui.btTab, ui.btPausa]),
      el("div", { class: "tb-alto" }, [ui.pal.box, ui.ultimi]),
      ui.premi, ui.vicino, ui.mezzo, ui.piede, ui.festa, ui.spia ]);
    s._contenuto.appendChild(ui.wrap);
    t.mostra(s);
    var ro = function () { if (!document.body.contains(s)) { window.removeEventListener("resize", ro); return; } adatta(ui); stringiPremi(ui.premi); if (ui.spio) { ui.spia.__k = null; disegnaSpia(ui); } };
    window.addEventListener("resize", ro);
    return ui;
  }
  // i segni sulle cartelle: su questo telefono (si ricordano se si ricarica)
  function chiaveSegni(vm) { return "sg-tombola-segni|" + vm.codice + "|" + vm.partita; }
  function aggiorna(ui, vm, cb) {
    var el = ui.t.el, im = vm.imp || {}, io = null;
    vm.players.forEach(function (p) { if (p.id === cb.myId) io = p; });
    ui.guardo = !io;
    ui.vm = vm;
    var tot = (vm.estr || []).length, n = visibili(vm, cb), ult = vm.estr[n - 1];
    var chiamo = staChiamando(vm, cb), aspetto = tot > n;
    setTx(ui.info, (ui.guardo ? "👀 Guardi · " : "") + n + "/90 · 🌰 " + fmtN(vm.piatto));
    ui.btPausa.style.display = cb.sonoHost ? "" : "none";
    setTx(ui.btPausa, vm.pausa ? "▶" : "⏸");
    // le mie cartelle (quando arrivano o cambia la partita)
    var mie = ui.guardo ? null : mieCarte(vm, cb);
    var kc = vm.partita + "|" + (mie ? JSON.stringify(mie) : "-");
    if (kc !== ui.kCart) {
      ui.kCart = kc; svuota(ui.cartBox); ui.carte = [];
      var ks = chiaveSegni(vm);
      if (ui.chiaveSegni !== ks) { ui.chiaveSegni = ks; ui.segni = leggi(ks) || {}; ui.quando = {}; }
      if (mie) {
        ui.wrap.classList.remove("solo-tab"); ui.btTab.style.display = "";
        mie.forEach(function (cell, ci) {
          var c = cartella(el, cell, ci, function (num, ci2, d) {
            if (im.segna === "solo") return;
            if ((ui.vm.estr || []).slice(0, ui.mostrati || 0).indexOf(num) < 0 && !ui.segni[num]) { d.classList.remove("no"); void d.offsetWidth; d.classList.add("no"); return; }   // non è ancora uscito
            ui.segni[num] = !ui.segni[num]; scrivi(ui.chiaveSegni, ui.segni); FX.tocco(); vibra(15); segna(ui, ui.vm);
          });
          ui.carte.push(c); ui.cartBox.appendChild(c.box);
        });
      } else {
        // chi guarda: al posto delle cartelle il tabellone
        ui.wrap.classList.add("tab-su"); ui.wrap.classList.add("solo-tab"); ui.tabAperto = true; ui.btTab.style.display = "none";
      }
      ui.cartBox.setAttribute("data-n", String(ui.carte.length));
      ui.nVisti = -1;
      adatta(ui);
    }
    // un altro sta chiamando il numero: il panariello si scuote finché non l'ha detto
    var ka = aspetto ? vm.partita + "|" + tot : null;
    if (ka && ui.kAspetto !== ka) {
      ui.kAspetto = ka;
      if (ui.tUscita) { clearTimeout(ui.tUscita); ui.tUscita = null; }
      ui.pal.scuoti("🗣️ " + nomeDi(vm, vm.chiama.id, cb) + " chiama il numero…"); FX.panariello(SCUOTI);
    }
    // il numero nuovo: il panariello, poi il numero (chi arriva o ricarica lo vede subito, senza scuotere)
    if (n !== ui.nVisti) {
      var primo = ui.nVisti < 0, dopoAttesa = ui.kAspetto === vm.partita + "|" + n;
      ui.nVisti = n;
      if (ui.tUscita) { clearTimeout(ui.tUscita); ui.tUscita = null; }
      if (!n) { if (!aspetto) ui.pal.mostra(null, null, false); }
      else if (primo) { if (!aspetto) ui.pal.mostra(ult, im.smorfia, false, chiamo); mostraUscito(ui, vm, true, n); }
      else if (dopoAttesa) { ui.kAspetto = null; ui.pal.mostra(ult, im.smorfia, true, false); FX.esce(); mostraUscito(ui, vm, false, n); }
      else {
        ui.pal.scuoti(); FX.panariello(SCUOTI);
        ui.tUscita = setTimeout(function () {
          ui.tUscita = null; if (!document.body.contains(ui.s)) return;
          ui.pal.mostra(ult, im.smorfia, true, staChiamando(ui.vm, ui.cb)); FX.esce();
          if (staChiamando(ui.vm, ui.cb)) vibra([30, 40, 30]);
          mostraUscito(ui, ui.vm, false, n);
        }, SCUOTI);
        ui.timer.push(ui.tUscita);
      }
    } else if (!ui.tUscita && !aspetto) { ui.pal.box.classList.toggle("chiamo", chiamo); mostraUscito(ui, vm, true, n); }
    premi(ui, vm, cb);
    vicino(ui, vm, cb);
    piede(ui, vm, cb);
    if (ui.spio) disegnaSpia(ui);
  }
  function t_guardo(ui, vm, cb) { return ui.t.guarda ? "👀 Guardi la tombola" : "👀 Questa tombola la guardi: giochi dalla prossima"; }
  // dopo che il numero si è visto: tabellone, ultimi numeri, segni, premi nuovi (con la festa)
  function mostraUscito(ui, vm, silenzio, n) {
    var estr = (vm.estr || []).slice(0, n);
    ui.tab.agg(estr);
    var u = estr.slice(-6, -1).reverse();
    var ku = u.join(",");
    if (ui.kUlt !== ku) { ui.kUlt = ku; svuota(ui.ultimi); u.forEach(function (x) { ui.ultimi.appendChild(ui.t.el("span", { class: "tb-u", text: String(x) })); }); }
    ui.mostrati = n;
    segna(ui, vm);
    premi(ui, vm, ui.cb);
    vicino(ui, vm, ui.cb);
    if (ui.spio) disegnaSpia(ui);
    // la festa: i premi vinti con l'ultimo numero (una volta sola, mai a chi arriva dopo)
    (vm.premi || []).forEach(function (p) {
      var k = vm.partita + "|" + p.t;
      if (!p.w || p.n > n || ui.premiVisti[k]) return;
      ui.premiVisti[k] = 1;
      if (silenzio || p.n !== n) return;
      festa(ui, vm, p);
    });
  }
  // i segni: col dito (il numero uscito sulla mia cartella luccica; se mi dimentico, dopo qualche secondo si segna da solo)
  // o tutti da soli (⚙️)
  function segna(ui, vm) {
    if (!ui.carte) return;
    var usciti = {}; (vm.estr || []).slice(0, ui.mostrati == null ? 0 : ui.mostrati).forEach(function (x) { usciti[x] = 1; });
    var solo = (vm.imp || {}).segna === "solo", ult = vm.estr[(ui.mostrati || 0) - 1], ora = Date.now(), aspetta = 0, cambiato = false;
    ui.carte.forEach(function (c) {
      c.cell.forEach(function (n, i) {
        if (!n) return;
        if (!solo && usciti[n] && !ui.segni[n]) {
          if (!ui.quando[n]) ui.quando[n] = ora;
          if (ora - ui.quando[n] >= AUTOSEGNA) { ui.segni[n] = "auto"; cambiato = true; }
          else aspetta = Math.max(aspetta, AUTOSEGNA - (ora - ui.quando[n]));
        }
        var d = c.celle[i], fatto = solo ? !!usciti[n] : !!ui.segni[n] && !!usciti[n];
        d.classList.toggle("segnato", fatto);
        d.classList.toggle("auto", fatto && ui.segni[n] === "auto");
        d.classList.toggle("da", !solo && !!usciti[n] && !ui.segni[n]);   // uscito ma non ancora segnato: luccica
        d.classList.toggle("ult", n === ult);
      });
    });
    if (cambiato) scrivi(ui.chiaveSegni, ui.segni);
    if (aspetta && !ui.tAuto) { ui.tAuto = setTimeout(function () { ui.tAuto = null; if (document.body.contains(ui.s)) segna(ui, ui.vm); }, aspetta + 80); ui.timer.push(ui.tAuto); }
  }
  // la striscia dei premi: in palio la quota, vinti i nomi
  function premi(ui, vm, cb) {
    var el = ui.t.el, l = vm.premi || [], m = ui.mostrati || 0, k = JSON.stringify(l.map(function (p) { return [p.t, p.q, p.w && p.n <= m ? p.w.map(function (w) { return w.id; }) : 0]; }));
    if (ui.kPremi === k) return; ui.kPremi = k;
    svuota(ui.premi);
    var prossimo = null;
    l.forEach(function (p) {
      var visto = p.w && p.n <= m;
      if (!visto && !prossimo) prossimo = p.t;
      var nomi = visto ? uniche(p.w.map(function (w) { return nomeDi(vm, w.id, cb); })) : null;
      var mio = visto && p.w.some(function (w) { return w.id === cb.myId; });
      ui.premi.appendChild(el("div", { class: "tb-pr" + (visto ? " vinto" : "") + (p.t === prossimo ? " palio" : "") + (mio ? " mio" : "") }, [
        el("b", { text: NOME_PREMIO[p.t] }),
        el("span", { text: visto ? elenco(nomi) : "🌰 " + fmtN(p.q) }) ]));
    });
    stringiPremi(ui.premi);
  }
  // mai «…»: prima si rimpicciolisce la scritta (fino a 8 px), poi i premi vanno su due righe, i nomi vanno a capo
  function stringiPremi(box) {
    if (!box || !box.offsetParent) { if (box) requestAnimationFrame(function () { if (box.offsetParent) stringiPremi(box); }); return; }
    box.classList.remove("due");
    for (var giro = 0; giro < 2; giro++) {
      var largo = true;
      [].forEach.call(box.children, function (pr) {
        [].forEach.call(pr.children, function (x) {
          var f = x.tagName === "B" ? 11.2 : 11;
          x.style.fontSize = f + "px";
          while (f > 8 && (x.scrollWidth > pr.clientWidth - 4 || (x.tagName === "SPAN" && x.scrollHeight > f * 2.6))) { f -= 0.5; x.style.fontSize = f + "px"; }
          if (x.scrollWidth > pr.clientWidth - 4) largo = false;   // (anche un nome lungo che non ci sta: due righe di premi)
        });
      });
      if (largo || giro) break;
      box.classList.add("due");
    }
  }
  function uniche(l) { var o = []; l.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
  // chi è più vicino al prossimo premio, coi soli numeri che si vedono (mai quello che si sta ancora chiamando)
  function vicinanza(vm, n) {
    var usc = {}; (vm.estr || []).slice(0, n).forEach(function (x) { usc[x] = 1; });
    var p = null; (vm.premi || []).forEach(function (q) { if (!p && !(q.w && q.n <= n)) p = q; });
    if (!p || !vm.carte) return null;
    var k = QUANTI[p.t], tomb = null; (vm.premi || []).forEach(function (q) { if (q.t === "tombola" && q.w && q.n <= n) tomb = q; });
    var out = [];
    Object.keys(vm.carte).forEach(function (id) {
      var best = 99;
      leggiCarte(vm.carte[id]).forEach(function (cell, ci) {
        if (p.t === "tombolino" && tomb && tomb.w.some(function (w) { return w.id === id && w.c === ci; })) return;
        if (k <= 5) for (var r = 0; r < 3; r++) { var c = cell.slice(r * 9, r * 9 + 9).filter(function (v) { return v && usc[v]; }).length; best = Math.min(best, Math.max(1, k - c)); }
        else best = Math.min(best, Math.max(1, cell.filter(function (v) { return v && !usc[v]; }).length));
      });
      if (best < 99) out.push({ id: id, manca: best });
    });
    out.sort(function (a, b) { return a.manca - b.manca; });
    return { premio: p.t, l: out };
  }
  function vicino(ui, vm, cb) {
    var v = vicinanza(vm, ui.mostrati == null ? visibili(vm, cb) : ui.mostrati), tx = "👀 Le cartelle degli amici";
    if (v && v.l.length) {
      var min = v.l[0].manca, chi = v.l.filter(function (x) { return x.manca === min; });
      if (min <= 2) {
        var nomi = chi.slice(0, 3).map(function (x) { return nomeDi(vm, x.id, cb); }), solo = chi.length === 1;
        var io = solo && chi[0].id === cb.myId;
        tx = "🔥 " + elenco(nomi) + (chi.length > 3 ? " e altri" : "") + ": " + (io ? "ti manca " : solo ? "gli manca " : "manca ") + min + " per " + (v.premio === "ambo" ? "l'ambo" : v.premio === "terno" ? "il terno" : "la " + NOME_PREMIO[v.premio].toLowerCase()).replace("la tombolino", "il tombolino").replace("la tombola", "la tombola") + " · 👀";
      }
    }
    setTx(ui.vicino, tx);
    ui.vicino.style.display = vm.carte && Object.keys(vm.carte).length ? "" : "none";
  }
  // sbirciare le cartelle degli amici (senza toccarle): un nome alla volta, coi numeri usciti segnati
  function apriSpia(ui, id) {
    var vm = ui.vm; if (!vm || !vm.carte) return;
    var v = vicinanza(vm, ui.mostrati || 0), ord = v ? v.l.map(function (x) { return x.id; }) : Object.keys(vm.carte);
    var primo = ord.filter(function (x) { return x !== ui.cb.myId; })[0] || ord[0];
    ui.spio = id || primo; FX.tocco();
    disegnaSpia(ui);
  }
  function disegnaSpia(ui) {
    var el = ui.t.el, vm = ui.vm, cb = ui.cb, box = ui.spia;
    if (!ui.spio || !vm || !vm.carte || !vm.carte[ui.spio]) { ui.spio = null; box.classList.remove("su"); svuota(box); return; }
    var usc = {}; (vm.estr || []).slice(0, ui.mostrati || 0).forEach(function (x) { usc[x] = 1; });
    var v = vicinanza(vm, ui.mostrati || 0), manca = {}; if (v) v.l.forEach(function (x) { manca[x.id] = x.manca; });
    var ord = v ? v.l.map(function (x) { return x.id; }) : Object.keys(vm.carte);
    var k = ui.spio + "|" + (ui.mostrati || 0) + "|" + vm.partita;
    if (box.__k === k) return; box.__k = k;
    svuota(box); box.classList.add("su");
    var nomi = el("div", { class: "tb-spia-nomi" });
    ord.forEach(function (id) {
      nomi.appendChild(el("button", { class: "tb-chip" + (id === ui.spio ? " attiva" : ""), text: nomeDi(vm, id, cb) + (manca[id] ? " · " + manca[id] : ""), onclick: function () { ui.spio = id; box.__k = null; disegnaSpia(ui); } }));
    });
    var carte = el("div", { class: "tb-spia-carte" });
    var W = (ui.wrap.clientWidth || 360) - 20, cw = Math.max(14, Math.min(46, Math.floor((W - 6 - 16) / 9)));
    carte.style.setProperty("--tb-cw", cw + "px"); carte.style.setProperty("--tb-ch", Math.round(cw * 1.05) + "px"); carte.style.setProperty("--tb-cf", Math.round(cw * 0.6) + "px");
    leggiCarte(vm.carte[ui.spio]).forEach(function (cell, ci) {
      var c = cartella(el, cell, ci, null);
      c.cell.forEach(function (n, i) { if (n && usc[n]) c.celle[i].classList.add("segnato"); });
      carte.appendChild(c.box);
    });
    box.appendChild(el("div", { class: "tb-spia-in" }, [
      el("div", { class: "tb-spia-testa" }, [el("b", { text: "👀 Le cartelle di " + nomeDi(vm, ui.spio, cb).replace(/^Tu$/, "te") }), el("button", { class: "tb-esci", "aria-label": "Chiudi", text: "✕", onclick: function () { ui.spio = null; box.__k = null; disegnaSpia(ui); } })]),
      nomi, carte ]));
  }
  function festa(ui, vm, p) {
    var el = ui.t.el, cb = ui.cb;
    var mio = p.w.some(function (w) { return w.id === cb.myId; });
    var nomi = uniche(p.w.map(function (w) { return nomeDi(vm, w.id, cb); }));
    var quota = parti(p)[cb.myId] || 0;
    svuota(ui.festa);
    ui.festa.appendChild(el("div", { class: "tb-festa-in" + (mio ? " mia" : "") }, [
      el("div", { class: "tb-festa-t", text: (p.t === "tombola" || p.t === "tombolino" ? "🎉 " : "✨ ") + NOME_PREMIO[p.t].toUpperCase() + "!" }),
      el("div", { class: "tb-festa-n", text: elenco(nomi) + (p.w.length > 1 && nomi.length > 1 ? " (si divide)" : "") }),
      el("div", { class: "tb-festa-q", text: mio ? "🌰 +" + fmtN(quota) + " castagne per te!" : "🌰 " + fmtN(p.q) + " castagne" }) ]));
    ui.festa.classList.remove("su"); void ui.festa.offsetWidth; ui.festa.classList.add("su");
    if (p.t === "tombola" || p.t === "tombolino") FX.tombola(); else FX.premio();
    if (mio) vibra(p.t === "tombola" ? [60, 50, 60, 50, 120] : [40, 40, 60]);
    // le righe vincenti si accendono sulla mia cartella
    if (mio && ui.carte) p.w.forEach(function (w) {
      if (w.id !== cb.myId || !ui.carte[w.c]) return;
      ui.carte[w.c].celle.forEach(function (d, i) { if (w.r < 0 || Math.floor(i / 9) === w.r) { d.classList.remove("vince"); void d.offsetWidth; d.classList.add("vince"); } });
    });
    var tt = setTimeout(function () { ui.festa.classList.remove("su"); }, PAUSA_PREMIO + 600); ui.timer.push(tt);
  }
  function piede(ui, vm, cb) {
    var el = ui.t.el, im = vm.imp || {}, tot = (vm.estr || []).length, chiamo = staChiamando(vm, cb);
    var k = [ui.guardo ? "g" : "", vm.partita, vm.rip, vm.pausa, im.ritmo, vm.respiro ? 1 : 0, cb.sonoHost, chiamo ? "c" + tot : "", vm.fase === "gioco" && !RITMI[im.ritmo] && !PROVA.ms ? tot + "|" + (vm.detto || 0) : ""].join("|");
    if (ui.kPiede === k) return; ui.kPiede = k;
    svuota(ui.piede);
    if (vm.respiro) {
      var c = el("p", { class: "tb-aspetta" }); ui.piede.appendChild(c);
      ui.t.contoAvanti(c, RESPIRO, null, "tbr|" + vm.partita + "|" + vm.rip, "🔁 Si riprende tra ");
      return;
    }
    // tocca a me chiamare: lo dico a voce, poi «Detto!» (se non lo tocco, dopo qualche secondo il numero esce per tutti)
    if (chiamo) {
      ui.piede.appendChild(el("button", { class: "btn btn-primario tb-estrai tb-detto", text: "✅ Detto!", onclick: function () { if (cb.onDetto) cb.onDetto(tot); } }));
      return;
    }
    if (vm.pausa) { ui.piede.appendChild(el("p", { class: "tb-aspetta", text: cb.sonoHost ? "⏸ In pausa: tocca ▶ per ripartire" : "⏸ L'host ha messo in pausa" })); return; }
    var aMano = !RITMI[im.ritmo] && !PROVA.ms;
    if (aMano && cb.sonoHost) {
      var b = el("button", { class: "btn btn-primario tb-estrai", text: "🧺 Estrai", onclick: function () { if (cb.onEstrai) cb.onEstrai(); } });
      ui.piede.appendChild(b);
      ui.t.contoAvanti(b, Math.max(3, vm.resta || T_MANO), null, "tbm|" + vm.partita + "|" + tot + "|" + vm.rip);
      return;
    }
    if (ui.guardo) { ui.piede.appendChild(el("p", { class: "tb-aspetta", text: t_guardo(ui, vm, cb) })); return; }
    var host = null; vm.players.forEach(function (p) { if (p.id === vm.tiene) host = p; });
    var voce = im.chiama === "turno" ? " · 🗣️ si chiama a turno" : im.chiama === "host" ? " · 🗣️ chiama " + (host ? host.nome : "l'host") : "";
    ui.piede.appendChild(el("p", { class: "tb-aspetta", text: (aMano ? "🧺 " + (host ? host.nome : "L'host") + " estrae" : "🧺 I numeri escono da soli") + voce }));
  }
  // le cartelle grandi quanto c'è posto: 1-2 in colonna, da 3 in su due per riga
  function adatta(ui) {
    if (!ui.carte || !ui.carte.length) return;
    var box = ui.cartBox, W = box.clientWidth, Hh = box.clientHeight;
    if (!W || !Hh) { requestAnimationFrame(function () { if (document.body.contains(box)) adatta(ui); }); return; }
    var n = ui.carte.length, best = null;
    [1, 2, 3].forEach(function (cols) {
      if (cols > n) return;
      var rows = Math.ceil(n / cols), gap = 6;
      // (ogni cartella: 3 px di bordo per lato e 2 px tra le caselle). Le caselle possono essere più alte che larghe:
      // il numero è grande quanto permette la più stretta delle due misure
      var cw = Math.floor(((W - gap * (cols - 1)) / cols - 6 - 16) / 9), ch = Math.floor(((Hh - gap * (rows - 1)) / rows - 6 - 4) / 3);
      cw = Math.min(cw, 48); ch = Math.min(ch, Math.round(cw * 1.35), 52);
      var f = Math.min(cw * 0.66, ch * 0.56);
      if (!best || f > best.f) best = { f: f, cols: cols, cw: cw, ch: ch };
    });
    box.style.gridTemplateColumns = "repeat(" + best.cols + ",max-content)";
    box.style.setProperty("--tb-cw", Math.max(12, best.cw) + "px");
    box.style.setProperty("--tb-ch", Math.max(14, best.ch) + "px");
    box.style.setProperty("--tb-cf", Math.max(9, Math.round(best.f)) + "px");
  }

  // la classifica: chi chiude con più castagne (vinti − spesi), poi i premi della partita
  function medaglia(pos) { return ["🥇", "🥈", "🥉"][pos - 1] || pos + "°"; }
  function finale(t, vm, cb) {
    stile();
    var cl = vm.classifica || [], primi = cl.filter(function (r) { return r.pos === 1; });
    var tomb = null; (vm.premi || []).forEach(function (p) { if (p.t === "tombola" && p.w) tomb = p; });
    var sotto = tomb ? "🎉 Tombola di " + elenco(uniche(tomb.w.map(function (w) { return nomeDi(vm, w.id, cb); }))) + "!" : "🏁 Tombola finita";
    var s = t.schermata({ icona: "🧺", titolo: "Classifica delle castagne", sotto: sotto });
    var targa = !!t.guarda && !t.eliminazione, fac = targa ? null : t.faccine();
    if (targa) s.classList.add("tb-fine-targa");
    var fitta = cl.length > 6 || cl.length * 71 + 380 + (fac ? 56 : 0) > (window.innerHeight || 640);
    var ol = t.el("ol", { class: "classifica" + (fitta ? " fitta" : "") });
    cl.forEach(function (r) {
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: medaglia(r.pos) }),
        t.el("span", { class: "nome", text: r.id === cb.myId ? r.nome + " (tu)" : r.nome }),
        t.el("span", { class: "punti", text: "🌰 " + segno(r.punti) }) ]));
    });
    s._contenuto.appendChild(ol);
    var pr = t.el("div", { class: "tb-fine-premi" });
    (vm.premi || []).forEach(function (p) {
      pr.appendChild(t.el("span", {}, [t.el("b", { text: NOME_PREMIO[p.t] + " " }), document.createTextNode(p.w ? elenco(uniche(p.w.map(function (w) { return nomeDi(vm, w.id, cb); }))) : "—")]));
    });
    s._contenuto.appendChild(pr);
    if (fac) { fac.classList.add("fine-faccine"); s._contenuto.appendChild(fac); }
    if (!cl.some(function (r) { return r.id === cb.myId; })) s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Questa tombola l'hai guardata." }));
    else if (primi.some(function (r) { return r.id === cb.myId; })) { FX.tombola(); vibra([40, 60, 40, 60, 80]); }
    if (!t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: cb.onEsci })) {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Nuova tombola (stessi amici)", onclick: cb.onNuova }));
      else s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: targa ? "👀 Se l'host fa un'altra tombola, entri anche tu nella saletta." : "Se l'host fa un'altra tombola, torni da solo nella saletta." }));
      if (!targa) s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: cb.onEsci }));
    }
    t.mostra(s);
    return s;
  }
  function errore(t, testo) {
    lasciaUI();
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
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "Online questo gioco funziona quando l'app è aperta dal sito pubblicato." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }

  // =========================================================
  //  📺 IL CARTELLONE: un telefono, un tablet o la TV estrae per chi gioca con le cartelle di carta
  // =========================================================
  var CHIAVE_CART = "sg-tombola-cartellone";
  function cartellone(t) {
    stile(); zitto();
    var el = t.el, s = t.schermata({}); s.classList.add("tb-piena");
    var salvato = leggi(CHIAVE_CART);
    var C = salvato && Array.isArray(salvato.mazzo) && Array.isArray(salvato.estr) && salvato.estr.length < 90 ? salvato : null;
    if (!C) C = nuovoC();
    if (!C.cat) C.cat = C.smorfia === false ? "no" : "napoletana";
    function nuovoC(vecchio) {
      var v = vecchio || C || {};
      return { mazzo: mescola(colonna(0).concat(colonna(1), colonna(2), colonna(3), colonna(4), colonna(5), colonna(6), colonna(7), colonna(8))),
        estr: [], premi: {}, ritmo: v.ritmo || "mano", cat: v.cat || "napoletana", voce: v.voce !== false, chi: v.chi || "", tombolino: v.tombolino !== false };
    }
    function salva() { scrivi(CHIAVE_CART, C); }
    // 🗣️ chi parla: la voce del nonno (di partenza quando c'è) o quella del telefono
    function colNonno() { return C.voce && voceNonno() && C.chi !== "telefono"; }
    function scaricaNonno() {   // solo con la voce del nonno accesa: prima i numeri che usciranno presto, poi i premi
      if (!colNonno()) { fermaScarico(); return; }
      var l = [];
      C.mazzo.forEach(function (x) { l.push("n" + dueC(x)); if (C.cat === "napoletana") l.push("d" + dueC(x)); });
      PREMI.forEach(function (p) { if (p !== "tombolino" || C.tombolino) l.push("p-" + p); });
      precaricaNonno(l);
    }
    var to = null, viva = true, occupato = false;
    function vociLocali() {   // le voci registrate su questo telefono (solo chi ha lo strumento)
      if (!(window.SGTombolaVoce && SGTombolaVoce.puo())) return;
      SGTombolaVoce.indice().then(function (ix) { NN.loc = ix; if (viva) { disegnaOpz(); scaricaNonno(); } });
    }
    function ferma() { if (to) { clearTimeout(to); to = null; } }

    var pal = pallina(el), tab = tabellone(el);
    var ultimi = el("div", { class: "tb-ultimi" });
    var info = el("div", { class: "tb-info" });
    var esci = el("button", { class: "tb-esci", "aria-label": "Esci", text: "‹", onclick: function () {
      if (!C.estr.length) return via();
      t.conferma("Uscire dal cartellone?", "La tombola resta qui: se rientri, riprende da dove era.", "Esci", via);
    } });
    function via() { viva = false; ferma(); zitto(); fermaScarico(); window.removeEventListener("resize", forma); document.documentElement.classList.remove("tb-tv"); t.esci(); }
    var premiBox = el("div", { class: "tb-premi tb-premi-mano" });
    var btEstrai = el("button", { class: "btn btn-primario tb-estrai", text: "🧺 Estrai", onclick: function () { estrai(); } });
    var ritmoBox = el("div", { class: "tb-ritmi" });
    var opzBox = el("div", { class: "tb-opz" });
    var festaBox = el("div", { class: "tb-festa" });
    var wrap = el("div", { class: "tb-scena tb-cartellone" }, [
      el("div", { class: "tb-barra" }, [esci, info]),
      el("div", { class: "tb-cart-sx" }, [el("div", { class: "tb-alto" }, [pal.box, ultimi]), premiBox]),
      el("div", { class: "tb-cart-dx" }, [el("div", { class: "tb-tabbox tb-tab-grande" }, [tab.box])]),
      el("div", { class: "tb-comandi" }, [btEstrai, ritmoBox, opzBox]),
      festaBox ]);
    s._contenuto.appendChild(wrap);
    t.mostra(s);
    document.documentElement.classList.add("tb-tv");
    function forma() {
      if (!document.body.contains(wrap)) { document.documentElement.classList.remove("tb-tv"); window.removeEventListener("resize", forma); return; }
      wrap.classList.toggle("largo", (window.innerWidth || 0) > (window.innerHeight || 0) * 1.1);
      requestAnimationFrame(misuraTab);
    }
    // il tabellone grande quanto c'è posto (9 righe e 10 colonne, coi margini dei riquadri)
    function misuraTab() {
      var dx = wrap.querySelector(".tb-cart-dx"); if (!dx) return;
      var w = Math.floor(Math.min(dx.clientWidth, (dx.clientHeight - 12) * 10 / 9.3));
      if (w > 0) { tab.box.style.width = w + "px"; tab.box.style.setProperty("--tb-tf", Math.max(10, Math.round(w / 10 * 0.42)) + "px"); }
    }
    window.addEventListener("resize", forma); forma();

    function disegnaRitmi() {
      svuota(ritmoBox);
      [["mano", "✋ A mano"], ["lento", "🐢 Lento"], ["normale", "▶ Normale"], ["veloce", "⚡ Veloce"]].forEach(function (r) {
        ritmoBox.appendChild(el("button", { class: "tb-chip" + (C.ritmo === r[0] ? " attiva" : ""), text: r[1], onclick: function () { C.ritmo = r[0]; salva(); disegnaRitmi(); programma(); } }));
      });
    }
    function disegnaOpz() {
      svuota(opzBox);
      // la smorfia: si passa da una all'altra (napoletana, le altre, niente)
      var cats = smorfie().map(function (x) { return x.id; }).concat(["no"]), cc = catSmorfia(C.cat);
      opzBox.appendChild(el("button", { class: "tb-chip" + (cc ? " attiva" : ""), text: cc ? (cc.icona || "📜") + " Smorfia: " + cc.nome : "📜 Niente smorfia", onclick: function () {
        var i = cats.indexOf(cc ? cc.id : "no"); C.cat = cats[(i + 1) % cats.length]; salva(); disegnaOpz(); pal.mostra(C.estr[C.estr.length - 1] || null, C.cat, false); scaricaNonno();
      } }));
      if (voceNonno()) {   // con la voce del nonno: nonno → telefono → senza voce → nonno
        var stato = !C.voce ? "no" : C.chi === "telefono" ? "telefono" : "nonno";
        opzBox.appendChild(el("button", { class: "tb-chip tb-voce" + (C.voce ? " attiva" : ""), text: stato === "nonno" ? "🗣️ Voce del nonno" : stato === "telefono" ? "🔊 Voce del telefono" : "🔇 Senza voce", onclick: function () {
          if (stato === "nonno") { C.voce = true; C.chi = "telefono"; } else if (stato === "telefono") { C.voce = false; } else { C.voce = true; C.chi = "nonno"; }
          salva(); zitto(); disegnaOpz(); scaricaNonno();
        } }));
      } else opzBox.appendChild(el("button", { class: "tb-chip" + (C.voce ? " attiva" : ""), text: "🔊 Voce", onclick: function () { C.voce = !C.voce; salva(); if (!C.voce) zitto(); disegnaOpz(); } }));
      // 🎙️ solo IL PAPPONE: lo strumento per registrare la voce (si apre sopra il cartellone; uscendo, le voci nuove si usano subito)
      if (window.SGTombolaVoce && SGTombolaVoce.puo()) opzBox.appendChild(el("button", { class: "tb-chip tb-registra", text: "🎙️ Registra la voce", onclick: function () {
        ferma(); zitto();
        SGTombolaVoce.apri(function () { if (!viva) return; vociLocali(); programma(); });
      } }));
      opzBox.appendChild(el("button", { class: "tb-chip", text: "↺ Nuova", onclick: function () {
        t.conferma("Ricominciare la tombola?", "Il tabellone si svuota e i numeri tornano nel panariello.", "Ricomincia", function () { ferma(); zitto(); C = nuovoC(C); salva(); tutto(); programma(); scaricaNonno(); });
      } }));
    }
    // i premi da segnare a mano (le cartelle sono di carta): tocca quando qualcuno grida «Ambo!»
    function disegnaPremi() {
      svuota(premiBox);
      var lista = PREMI.filter(function (p) { return p !== "tombolino" || C.tombolino; }), prossimo = null;
      lista.forEach(function (p) { if (!C.premi[p] && !prossimo) prossimo = p; });
      lista.forEach(function (p) {
        var fatto = !!C.premi[p];
        premiBox.appendChild(el("button", { class: "tb-pr" + (fatto ? " vinto" : "") + (p === prossimo ? " palio" : ""), onclick: function () {
          if (fatto) { delete C.premi[p]; salva(); disegnaPremi(); return; }
          C.premi[p] = C.estr.length; salva(); disegnaPremi();
          festaC(p);
        } }, [el("b", { text: NOME_PREMIO[p] }), el("span", { text: fatto ? "✓ al " + C.premi[p] + "° numero" : p === prossimo ? "in palio" : "" })]));
      });
    }
    function festaC(p) {
      svuota(festaBox);
      festaBox.appendChild(el("div", { class: "tb-festa-in mia" }, [el("div", { class: "tb-festa-t", text: (p === "tombola" || p === "tombolino" ? "🎉 " : "✨ ") + NOME_PREMIO[p].toUpperCase() + "!" })]));
      festaBox.classList.remove("su"); void festaBox.offsetWidth; festaBox.classList.add("su");
      if (p === "tombola" || p === "tombolino") FX.tombola(); else FX.premio();
      if (colNonno() && haNonno("p-" + p)) diciNonno(["p-" + p], NOME_PREMIO[p] + "!"); else if (C.voce) parla(NOME_PREMIO[p] + "!");
      setTimeout(function () { festaBox.classList.remove("su"); }, 2400);
    }
    function infoTx() { setTx(info, C.estr.length + "/90 numeri usciti" + (C.mazzo.length ? "" : " · finiti!")); }
    function tutto() {
      var u = C.estr[C.estr.length - 1] || null;
      pal.mostra(u, C.cat, false); tab.agg(C.estr); ultimiTx(); infoTx(); disegnaRitmi(); disegnaOpz(); disegnaPremi();
      btEstrai.disabled = !C.mazzo.length;
    }
    function ultimiTx() { svuota(ultimi); C.estr.slice(-6, -1).reverse().forEach(function (x) { ultimi.appendChild(el("span", { class: "tb-u", text: String(x) })); }); }
    function estrai() {
      if (!viva || occupato || !C.mazzo.length) return;
      ferma(); occupato = true;
      var x = C.mazzo.shift(); C.estr.push(x); salva();
      pal.scuoti(); FX.panariello(SCUOTI); btEstrai.disabled = true;
      setTimeout(function () {
        if (!viva) return;
        occupato = false;
        pal.mostra(x, C.cat); FX.esce(); tab.agg(C.estr); ultimiTx(); infoTx(); disegnaPremi();
        btEstrai.disabled = !C.mazzo.length;
        if (C.voce) {
          var f = smorfia(C.cat, x), riserva = x + (f ? ". " + f.t : "");
          // il nonno: il numero, poi il modo di dire solo con la smorfia napoletana (con le altre, o senza, solo il numero)
          if (colNonno() && haNonno("n" + dueC(x))) diciNonno(["n" + dueC(x)].concat(C.cat === "napoletana" ? ["d" + dueC(x)] : []), riserva); else parla(riserva);
        }
        programma();
      }, SCUOTI);
    }
    function programma() {
      ferma();
      var r = PROVA.ms || RITMI[C.ritmo];
      if (!viva || !r || !C.mazzo.length) return;
      to = setTimeout(function giro() {
        if (!document.body.contains(wrap)) return via();
        var ancora = parlaNonno(); if (ancora > 0) { to = setTimeout(giro, ancora + 700); return; }   // il nonno sta ancora parlando: si aspetta
        estrai();
      }, r + (C.voce ? 1200 : 0));
    }
    tutto();
    programma();
    scaricaNonno();
    vociLocali();
  }

  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      ".schermata.tb-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden;background:var(--o-fondo,#0d1020)}",
      ".schermata.tb-piena>.testa,.schermata.tb-piena>.piede{display:none}",
      ".schermata.tb-piena>.contenuto{height:100%;margin:0;padding:0}",
      // la scena: notte vivace col tocco di Natale (lucine d'oro e rosso). Lo sfondo vero (immagine ferma) lo farà Gemini: carte/tombola/sfondo.jpg
      ".tb-scena{position:relative;height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;gap:7px;padding:calc(8px + env(safe-area-inset-top)) 10px calc(10px + env(safe-area-inset-bottom));overflow:hidden;color:var(--o-testo,#f4f5fb);user-select:none;-webkit-user-select:none;background:radial-gradient(110% 55% at 50% -5%,rgba(255,194,71,.16),transparent 60%),radial-gradient(80% 45% at 0% 100%,rgba(224,34,90,.16),transparent 70%),radial-gradient(70% 40% at 100% 90%,rgba(62,224,168,.08),transparent 70%),var(--o-fondo,#0d1020)}",
      ".tb-scena:before{content:'';position:absolute;left:0;right:0;top:0;height:6px;background:repeating-linear-gradient(90deg,#ffc247 0 6px,transparent 6px 22px,#e0225a 22px 28px,transparent 28px 44px,#3ee0a8 44px 50px,transparent 50px 66px);opacity:.75;animation:tbLuci 2.4s steps(3) infinite;pointer-events:none}",
      "@keyframes tbLuci{0%{background-position:0 0}100%{background-position:66px 0}}",
      ".tb-scena.tb-con-targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.tb-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
      ".tb-barra{display:flex;align-items:center;gap:8px;flex:none}",
      ".tb-esci{width:36px;height:36px;flex:none;border-radius:50%;border:1px solid var(--o-filo,rgba(255,255,255,.09));background:var(--o-carta,rgba(30,36,62,.58));color:inherit;font:inherit;font-size:1.3rem;font-weight:900;cursor:pointer}",
      ".tb-info{flex:1;min-width:0;font-weight:800;font-size:.86rem;color:var(--o-testo-2,#a6acc8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".tb-mini{flex:none;height:34px;padding:0 10px;border-radius:99px;border:1px solid var(--o-filo,rgba(255,255,255,.12));background:var(--o-carta,rgba(30,36,62,.58));color:inherit;font:inherit;font-size:.8rem;font-weight:800;cursor:pointer}",
      // il numero grande e la smorfia
      ".tb-alto{display:flex;align-items:stretch;gap:8px;flex:none}",
      ".tb-palco{flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:20px;background:linear-gradient(160deg,rgba(64,30,40,.72),rgba(21,26,46,.92));border:1px solid rgba(255,194,71,.35);box-shadow:0 18px 40px -18px rgba(0,0,0,.85)}",
      ".tb-ball{position:relative;flex:none;width:var(--tb-ball,78px);height:var(--tb-ball,78px);border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#fff7e6 0%,#f3dcb0 45%,#c99a55 100%);box-shadow:inset -6px -8px 14px rgba(120,70,20,.45),0 6px 16px rgba(0,0,0,.5);color:#5a1626}",
      ".tb-ball-luce{position:absolute;left:18%;top:12%;width:28%;height:20%;border-radius:50%;background:rgba(255,255,255,.7);filter:blur(2px)}",
      ".tb-num{position:relative;font-weight:900;font-size:calc(var(--tb-ball,78px) * .5);letter-spacing:-.03em;line-height:1}",
      ".tb-palco.scuote .tb-ball{animation:tbScuoti .22s ease-in-out infinite}",
      ".tb-palco.esce .tb-ball{animation:tbEsce .55s cubic-bezier(.2,1.5,.4,1)}",
      "@keyframes tbScuoti{0%{transform:rotate(-9deg) translateX(-3px)}50%{transform:rotate(9deg) translateX(3px)}100%{transform:rotate(-9deg) translateX(-3px)}}",
      "@keyframes tbEsce{0%{transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:scale(1)}}",
      ".tb-palco-tx{min-width:0;display:flex;flex-direction:column;gap:3px}",
      ".tb-sm{font-weight:900;font-size:1.08rem;line-height:1.15;color:#ffd27a}",
      ".tb-sms{font-size:.84rem;font-weight:700;line-height:1.25;color:var(--o-testo,#f4f5fb);opacity:.92;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}",
      ".tb-smt{font-weight:900;font-size:1rem;line-height:1.15;color:#fff;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
      ".tb-smt:empty,.tb-sms:empty{display:none}",
      ".tb-palco.chiamo{border-color:#ffc247;box-shadow:0 0 0 2px rgba(255,194,71,.6),0 0 30px rgba(255,194,71,.3)}",
      ".tb-palco.chiamo .tb-smt{font-size:1.2rem;color:#ffd27a}",
      ".tb-detto{background:linear-gradient(160deg,#3ee0a8,#1c9b72)!important;color:#08251b!important}",
      ".tb-vicino{flex:none;min-height:30px;border:0;border-radius:16px;padding:5px 12px;line-height:1.2;background:rgba(255,194,71,.1);color:#ffd27a;font:inherit;font-size:.82rem;font-weight:800;white-space:normal;cursor:pointer}",
      ".tb-cc.auto{background:#b31a48}",
      ".tb-cart.sola .tb-cc{cursor:default}",
      ".tb-spia{position:absolute;inset:0;z-index:7;display:none;background:rgba(8,10,20,.96);padding:calc(10px + env(safe-area-inset-top)) 10px 10px}",
      ".tb-spia.su{display:flex}",
      ".tb-spia-in{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}",
      ".tb-spia-testa{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:1.05rem}",
      ".tb-spia-nomi{display:flex;flex-wrap:wrap;gap:5px;flex:none}",".tb-spia-nomi .tb-chip{height:auto;min-height:32px;white-space:normal}",
      ".tb-spia-carte{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;align-items:center;gap:8px;padding-bottom:10px}",
      ".tb-spia-carte .tb-cart{flex:none}",
      ".tb-cartellone .tb-smt{font-size:clamp(1.1rem,3vh,2.2rem)}",
      ".tb-ultimi{flex:none;width:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}",
      ".tb-ultimi:empty{display:none}",
      ".tb-u{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.9rem;color:#5a1626;background:radial-gradient(circle at 35% 30%,#fff7e6,#e6c690);opacity:.9}",
      ".tb-u:nth-child(n+4){display:none}",
      // i premi
      ".tb-premi{flex:none;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px}",".tb-premi.due{grid-auto-flow:row;grid-template-columns:repeat(3,minmax(0,1fr))}",
      ".tb-pr{min-width:0;display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 3px;border-radius:12px;background:var(--o-carta,rgba(30,36,62,.58));border:1px solid var(--o-filo,rgba(255,255,255,.09));color:inherit;font:inherit;text-align:center}",
      ".tb-pr b{font-size:.7rem;font-weight:900;max-width:100%;white-space:nowrap;letter-spacing:-.01em}.tb-pr span{font-size:.68rem;font-weight:700;color:var(--o-testo-2,#a6acc8);max-width:100%;white-space:normal;line-height:1.15;overflow-wrap:normal;word-break:normal;hyphens:none}",
      ".tb-pr.palio{border-color:#ffc247;box-shadow:0 0 0 1px rgba(255,194,71,.5),0 0 14px rgba(255,194,71,.25)}",
      ".tb-pr.vinto{background:rgba(62,224,168,.12);border-color:rgba(62,224,168,.45)}.tb-pr.vinto span{color:#9ff3d4}",
      ".tb-pr.mio{background:rgba(255,194,71,.18);border-color:#ffc247}.tb-pr.mio span{color:#ffd27a}",
      // le cartelle
      ".tb-mezzo{flex:1 1 auto;min-height:0;position:relative}",
      ".tb-carte{position:absolute;inset:0;display:grid;gap:6px;justify-content:center;align-content:center}",
      ".tb-cart{display:grid;grid-template-columns:repeat(9,var(--tb-cw,30px));grid-auto-rows:var(--tb-ch,32px);gap:2px;padding:3px;border-radius:10px;background:#f6ecd6;box-shadow:0 8px 18px -10px rgba(0,0,0,.8),inset 0 0 0 2px #c9a56a}",
      ".tb-cc{display:flex;align-items:center;justify-content:center;border-radius:5px;background:#fffaf0;color:#3a1520;font-weight:900;font-size:var(--tb-cf,16px);letter-spacing:-.02em;cursor:pointer;position:relative}",
      ".tb-cc.vuota{background:repeating-linear-gradient(45deg,#e9d6b0 0 4px,#f1e2c4 4px 8px);cursor:default}",
      ".tb-cc.segnato{background:#e0225a;color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}",
      ".tb-cc.da{animation:tbDa 1.1s ease-in-out infinite;box-shadow:inset 0 0 0 2px #e0225a}",
      "@keyframes tbDa{0%,100%{background:#fffaf0}50%{background:#ffd6e1}}",
      ".tb-cc.ult{outline:2px solid #ffc247;outline-offset:-1px}",
      ".tb-cc.no{animation:tbNo .3s}",
      "@keyframes tbNo{0%,100%{transform:none}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}",
      ".tb-cc.vince{animation:tbVince 1.6s ease-out}",
      "@keyframes tbVince{0%,60%{box-shadow:0 0 0 3px #ffc247,0 0 16px #ffc247}100%{box-shadow:none}}",
      ".tb-guardo{margin:0;text-align:center;font-weight:800;color:var(--o-testo-2,#a6acc8);align-self:start}",
      // il tabellone 1-90 (6 riquadri come quello vero: righe e colonne divise ogni 3 righe e 5 numeri)
      ".tb-tabbox{position:absolute;inset:0;display:none;align-items:center;justify-content:center}",
      ".tb-scena.tab-su .tb-tabbox{display:flex}.tb-scena.tab-su .tb-carte{display:none}",
      ".tb-tab{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;width:min(100%,calc((var(--alt,100dvh) - 330px) * 1.1));padding:6px;border-radius:12px;background:rgba(10,12,24,.75);border:1px solid rgba(255,194,71,.3)}",
      ".tb-tc{aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;border-radius:4px;font-weight:800;font-size:clamp(.62rem,2.6vw,1rem);color:rgba(244,245,251,.32);background:rgba(255,255,255,.04)}",
      ".tb-tc.sx{margin-right:4px}.tb-tc.sotto{margin-bottom:4px}",
      ".tb-tc.on{color:#3a1520;background:#ffd27a;box-shadow:0 0 8px rgba(255,194,71,.45)}",
      ".tb-tc.ult{background:#e0225a;color:#fff;animation:tbEsce .55s cubic-bezier(.2,1.5,.4,1)}",
      // la festa dei premi
      ".tb-festa{position:absolute;left:0;right:0;top:34%;display:flex;justify-content:center;pointer-events:none;opacity:0;transform:scale(.7);transition:opacity .25s,transform .35s cubic-bezier(.2,1.4,.4,1);z-index:5}",
      ".tb-festa.su{opacity:1;transform:none}",
      ".tb-festa-in{max-width:88%;padding:14px 22px;border-radius:22px;text-align:center;background:linear-gradient(160deg,rgba(64,30,40,.96),rgba(21,26,46,.97));border:2px solid #ffc247;box-shadow:0 0 40px rgba(255,194,71,.35),0 24px 50px -20px #000}",
      ".tb-festa-in.mia{background:linear-gradient(160deg,#e0225a,#8f1238)}",
      ".tb-festa-t{font-weight:900;font-size:clamp(1.7rem,8vw,2.6rem);letter-spacing:.02em;color:#ffd27a}",
      ".tb-festa-in.mia .tb-festa-t{color:#fff}",
      ".tb-festa-n{font-weight:800;font-size:1.05rem;margin-top:2px}.tb-festa-q{font-weight:700;font-size:.9rem;opacity:.9;margin-top:2px}",
      // il piede
      ".tb-piede{flex:none;min-height:48px;display:flex;align-items:center;justify-content:center}",
      ".tb-estrai{width:auto!important;min-width:64%;margin:0!important;font-size:1.15rem}",
      ".tb-aspetta{margin:0;text-align:center;font-weight:700;color:var(--o-testo-2,#a6acc8)}",
      // la saletta: le cartelle da comprare
      ".tb-compra{padding:10px 12px;border-radius:16px;background:var(--o-carta,rgba(30,36,62,.58));border:1px solid rgba(255,194,71,.3);text-align:center}",
      ".tb-compra-t{font-weight:900;margin-bottom:6px}.tb-compra-s{font-size:.82rem;font-weight:700;color:var(--o-testo-2,#a6acc8);margin-top:6px}",
      ".tb-compra-r{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}",
      ".tb-nc{height:42px;border-radius:12px;border:1px solid var(--o-filo,rgba(255,255,255,.12));background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:900;font-size:1.1rem;cursor:pointer}",
      ".tb-nc.attiva{background:#e0225a;border-color:#e0225a;color:#fff}",
      // la fine
      ".tb-fine-premi{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 12px;margin-top:10px;font-size:.84rem;color:var(--o-testo-2,#a6acc8)}.tb-fine-premi b{color:var(--o-testo,#f4f5fb)}",
      // 📺 il cartellone: verticale (telefono) o largo (tablet, TV): a sinistra numero e premi, a destra il tabellone
      ".tb-cartellone{display:grid;grid-template-columns:1fr;grid-template-rows:auto auto 1fr auto;gap:8px}",
      ".tb-cartellone .tb-barra{grid-column:1/-1}",
      ".tb-cart-sx{display:flex;flex-direction:column;gap:7px;min-height:0}",
      ".tb-cart-dx{position:relative;min-height:0}",
      ".tb-cartellone .tb-tabbox{display:flex}",
      ".tb-cartellone .tb-tab{width:auto}.tb-cartellone .tb-tc{font-size:var(--tb-tf,14px)}","html.tb-tv #app{max-width:none}",
      ".tb-cartellone .tb-premi-mano .tb-pr{cursor:pointer}",
      ".tb-comandi{display:flex;flex-direction:column;gap:6px;align-items:stretch}",
      ".tb-comandi .tb-estrai{width:100%!important;min-height:52px}",
      ".tb-ritmi,.tb-opz{display:flex;gap:5px;justify-content:center;flex-wrap:wrap}",
      ".tb-chip{height:32px;padding:0 10px;border-radius:99px;border:1px solid var(--o-filo,rgba(255,255,255,.12));background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:.8rem;font-weight:800;cursor:pointer}",
      ".tb-chip.attiva{background:rgba(255,194,71,.2);border-color:#ffc247;color:#ffd27a}",
      ".tb-cartellone{--tb-ball:96px}",
      ".tb-cartellone.largo{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);grid-template-rows:auto 1fr auto;--tb-ball:min(24vh,13vw,210px);column-gap:18px}",
      ".tb-cartellone.largo .tb-cart-sx{grid-column:1;grid-row:2}.tb-cartellone.largo .tb-cart-dx{grid-column:2;grid-row:2/4}.tb-cartellone.largo .tb-comandi{grid-column:1;grid-row:3}",
      
      
      ".tb-cartellone.largo .tb-sm{font-size:clamp(1.1rem,3.2vh,2rem)}.tb-cartellone.largo .tb-sms{font-size:clamp(.9rem,2.4vh,1.4rem)}",
      ".tb-cartellone.largo .tb-ultimi{width:auto;flex-direction:column}"
    ].join("");
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "Tombola", icona: "🧺", tema: "oro",
    descrizione: "La tombola di Natale: ognuno con le sue cartelle sul telefono, oppure il cartellone che estrae per le cartelle di carta. Con la smorfia!",
    giocatoriMin: 1, giocatoriMax: MAX, difficolta: 1,
    modi: [{ modo: "cartellone", icona: "📺", nome: "Il cartellone", sotto: "Questo telefono (o la TV) estrae i numeri: giocate con le cartelle di carta", diretto: true, min: 1 }],
    postiOnline: MAX,
    ritardatari: RITARDATARI,
    riprende: true,
    riserva: true,
    riassunto: function (imp) {
      var r = { mano: "estrae l'host", lento: "numeri lenti", normale: "numeri a ritmo normale", veloce: "numeri veloci" }[imp.ritmo] || "numeri a ritmo normale";
      var c = catSmorfia(idSmorfia(imp.smorfia)), v = { no: "", host: " · 🗣️ chiama l'host", turno: " · 🗣️ si chiama a turno" }[imp.chiama || "turno"];
      return r + v + " · smorfia " + (c ? c.nome.toLowerCase() : "spenta") + (imp.tombolino === false ? "" : " · tombolino");
    },
    regole: [
      "Dal panariello escono i numeri da <b>1 a 90</b>. Ognuno ha da <b>1 a 6 cartelle</b>: si segnano i numeri usciti.",
      "<b>Ambo</b>, <b>terno</b>, <b>quaterna</b> e <b>cinquina</b>: 2, 3, 4 o 5 numeri sulla <b>stessa riga</b> di una cartella. <b>Tombola</b>: tutti e 15. Il <b>tombolino</b> è la seconda tombola.",
      "Ogni cartella costa <b>10 castagne</b>: vanno nel piatto, che si divide tra i premi. A pari merito sullo stesso numero il premio <b>si divide</b>.",
      "I premi li controlla il gioco: vince chi finisce con <b>più castagne</b>. Il numero esce prima sul telefono di <b>chi chiama</b>, che lo dice a voce con la sua <b>smorfia</b>.",
      "Col <b>📺 cartellone</b> giocate con le cartelle di carta: il telefono (o la TV) estrae, legge il numero e accende il tabellone."
    ],
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      dove.ritmo = "normale"; dove.segna = "dito"; dove.tombolino = true; dove.smorfia = "napoletana"; dove.chiama = "turno";
      function gruppo(titolo, chiave, scelte) {
        box.appendChild(el("div", { class: "etichetta", text: titolo }));
        var g = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(" + Math.min(scelte.length, 4) + ",1fr)" });
        scelte.forEach(function (x) {
          var b = el("button", { class: "modo-chip" + (dove[chiave] === x[0] ? " attiva" : ""), style: "justify-content:center;flex-direction:column", onclick: function () {
            dove[chiave] = x[0]; [].forEach.call(g.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
          } }, [el("div", { class: "mt", text: x[1] }), x[2] ? el("div", { class: "ms", text: x[2] }) : null].filter(Boolean));
          g.appendChild(b);
        });
        box.appendChild(g);
      }
      gruppo("🧺 Come escono i numeri", "ritmo", [["mano", "✋ A mano", "estrae l'host"], ["lento", "🐢 Lento", "ogni 9 s"], ["normale", "▶ Normale", "ogni 6 s"], ["veloce", "⚡ Veloce", "ogni 4 s"]]);
      gruppo("✍️ Come si segnano", "segna", [["dito", "👆 Col dito", "tocchi tu i numeri"], ["solo", "✨ Da soli", "si segnano da soli"]]);
      gruppo("🗣️ Chiama a voce", "chiama", [["turno", "🔄 A turno", "ognuno a sua volta"], ["host", "👑 Sempre lo stesso", "chi tiene la partita"], ["no", "🔇 Nessuno", "escono e basta"]]);
      gruppo("🎉 Il tombolino", "tombolino", [[true, "Sì", "la seconda tombola"], [false, "No", "finisce alla tombola"]]);
      gruppo("📜 La smorfia", "smorfia", smorfie().map(function (c) { return [c.id, (c.icona || "📜") + " " + c.nome, c.vera ? "quella vera" : "scritta da noi"]; }).concat([["no", "🚫 Niente", "solo i numeri"]]));
    },
    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);
      if ((t.impostazioni || {}).modo === "online") return host(t);
      return cartellone(t);
    }
  });
  // per le prove: le regole senza grafica
  window.SG_TOMBOLA_PROVA = { serie: serie, cartellePer: cartellePer, controllaPremi: controllaPremi, premiIniziali: premiIniziali, parti: parti, finito: finito, colonna: colonna };
})();
