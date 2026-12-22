/* =========================================================
   🎤 Rime a ritmo (id «rime») — 🧰 creato il 14 dic 2026 con .agents/skills/nuovo-gioco/crea-gioco.js
   Un telefono solo (appoggiato o passato di mano). Parte una base: una griglia di «barre» (una riga = 4 colpi:
   3 rettangoli vuoti e nel quarto una parola); le righe vanno a coppie che fanno rima, ogni coppia col suo colore.
   Una pallina salta da un rettangolo all'altro a tempo: chi gioca improvvisa una frase che si chiude con la parola
   proprio sul quarto colpo. Niente punti. Decisioni: docs/giochi/rime.md.
   - La pallina e la griglia si muovono con l'OROLOGIO DELL'AUDIO (mai coi timer del telefono): dopo 64 barre niente
     sfasamento. Si muovono solo con transform (niente scorrimento col dito, niente lampeggio).
   - Le basi: data/rime-basi.js (una base vera = una riga + il file). Le parole: data/rime-parole.js.
   - Per il Tabellone: window.SGRime.giro(t, { barre, categoria, base, giocatori, turno, poi }) (vedi in fondo).
   ========================================================= */
(function () {
  "use strict";

  var ID = "rime";
  var MIN = 1, MAX = 10;
  var ATTESA = 2;   // le barre a vuoto prima della prima parola (in più, non tolte dal conto)
  var BARRE = [8, 16, 32, 64], TURNI = [2, 4, 8];
  var K_VOSTRE = "sg-rime-vostre", K_USCITE = "sg-rime-uscite", K_SCELTE = "sg-rime-scelte";
  var MAX_LUNGA = 14, MAX_VOSTRE = 300;
  // i colori delle coppie (uno per coppia, a giro): SOLO variabili dello stile
  var COLORI = ["var(--n-lampone)", "var(--n-sfida)", "var(--n-mini)", "var(--n-parole)", "var(--n-carte)", "var(--n-festa)"];

  // ---------- memoria del telefono ----------
  function leggi(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function scrivi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function norm(w) { return String(w || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim(); }
  function pulisci(w) { w = String(w || "").replace(/\s+/g, " ").trim(); return w && w.length <= MAX_LUNGA && /^[\p{L}' -]+$/u.test(w) ? w : ""; }
  function vostre() {
    var v = leggi(K_VOSTRE, []);
    return Array.isArray(v) ? v.filter(function (c) { return Array.isArray(c) && pulisci(c[0]) && pulisci(c[1]); }) : [];
  }

  // ---------- basi e parole ----------
  function basi() { return window.SGRimeBasi || []; }
  function baseDa(id) { var b = basi(); for (var i = 0; i < b.length; i++) if (b[i].id === id) return b[i]; return b[0]; }
  var CATS = null;   // le categorie del file, con le coppie già divise («parola/rima parola/rima …»)
  function categorie() {
    if (!CATS) CATS = ((window.SGRimeParole || {}).categorie || []).map(function (c) {
      var cp = typeof c.coppie === "string" ? c.coppie.split(/\s+/).filter(Boolean).map(function (x) { return x.split("/"); }) : (c.coppie || []);
      return { id: c.id, nome: c.nome, icona: c.icona, coppie: cp.filter(function (x) { return x.length === 2 && x[0] && x[1]; }) };
    });
    var c = CATS.slice();
    c.push({ id: "vostre", nome: "Le vostre parole", icona: "✍️", coppie: vostre() });
    return c;
  }
  function catDa(id) { var c = categorie(); for (var i = 0; i < c.length; i++) if (c[i].id === id) return c[i]; return c[0]; }
  function mischia(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // le coppie della partita: prima quelle mai uscite, poi quelle uscite da più tempo; una parola non esce due volte
  function chiaveC(c) { return norm(c[0]) + "|" + norm(c[1]); }
  // (pesca non segna niente: le uscite si segnano quando la partita parte, con segna)
  function pesca(catId, quante) {
    var cat = catDa(catId), us = leggi(K_USCITE, {}), scelte = [], viste = {};
    if (!us || typeof us !== "object") us = {};
    function chiave(c) { return norm(c[0]) + "|" + norm(c[1]); }
    function prendi(lista) {
      var pool = mischia(lista.slice()).map(function (c, i) { return { c: c, u: us[chiave(c)] || 0, i: i }; });
      pool.sort(function (a, b) { return a.u - b.u || a.i - b.i; });
      pool.forEach(function (x) {
        if (scelte.length >= quante) return;
        var a = norm(x.c[0]), b = norm(x.c[1]);
        if (!a || !b || a === b || viste[a] || viste[b]) return;
        viste[a] = viste[b] = 1;
        scelte.push(Math.random() < 0.5 ? [x.c[0], x.c[1]] : [x.c[1], x.c[0]]);
      });
    }
    prendi(cat.coppie || []);
    // (le vostre parole sono poche: il resto da «Un po' di tutto», poi da tutte)
    if (scelte.length < quante) prendi(catDa("tutto").coppie || []);
    if (scelte.length < quante) categorie().forEach(function (c) { if (scelte.length < quante) prendi(c.coppie || []); });
    return scelte;
  }
  function segna(scelte) {
    var us = leggi(K_USCITE, {}); if (!us || typeof us !== "object") us = {};
    var n = (us._n || 0) + 1; us._n = n;
    scelte.forEach(function (c) { us[chiaveC(c)] = n; us[norm(c[1]) + "|" + norm(c[0])] = n; });
    var ks = Object.keys(us).filter(function (k) { return k !== "_n"; });
    if (ks.length > 3000) { ks.sort(function (a, b) { return us[a] - us[b]; }); ks.slice(0, ks.length - 3000).forEach(function (k) { delete us[k]; }); }
    scrivi(K_USCITE, us);
  }
  function rimbalziDi(b) { return (b && (b.rimbalzi || b.bpm)) || 75; }   // i rimbalzi della pallina al minuto (vedi data/rime-basi.js)
  // le parole già pescate nella schermata prima della partita (l'anteprima delle prime 4, «🔀 Altre parole»)
  var PREP = null;

  // =========================================================
  //  🔊 L'AUDIO: un contesto solo (sull'iPhone si sblocca solo dopo un tocco), le basi suonate e quelle in file
  // =========================================================
  var AU = { ctx: null, rumore: null, file: {} };
  function audio() {
    if (!AU.ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { AU.ctx = new C({ latencyHint: "interactive" }); } catch (e) { try { AU.ctx = new C(); } catch (e2) { return null; } }
      // sull'iPhone col tasto del silenzioso l'audio del web tace: così suona come una musica
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    }
    if (AU.ctx.state === "suspended") try { AU.ctx.resume(); } catch (e) {}
    return AU.ctx;
  }
  function rumore(ctx) {
    if (AU.rumore) return AU.rumore;
    var n = Math.floor(ctx.sampleRate * 1), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return (AU.rumore = b);
  }
  // l'ora di quello che si SENTE adesso (l'orologio dell'audio, col ritardo delle casse): la pallina segue questa
  // (lo stesso orologio, liscio: l'audio dà l'ora a scatti; si tiene la differenza con l'orologio della pagina e la si segue
  // piano, così la pallina non sobbalza e in tutta la partita non si sfasa mai. Uno scarto grande, es. dopo la pausa: si salta lì)
  function adesso(ctx) {
    if (ctx.state !== "running") return AU.ult != null ? AU.ult : ctx.currentTime;   // in pausa: fermo dove era
    var o = ctx.getOutputTimestamp ? ctx.getOutputTimestamp() : null, raw;
    if (o && o.contextTime > 0 && o.performanceTime > 0) raw = Math.min(ctx.currentTime, o.contextTime + (performance.now() - o.performanceTime) / 1000);
    else raw = ctx.currentTime - (ctx.outputLatency || ctx.baseLatency || 0);
    var p = performance.now() / 1000, d = raw - p;
    if (AU.offs == null || Math.abs(d - AU.offs) > 0.15) AU.offs = d; else AU.offs += (d - AU.offs) * 0.06;
    var v = p + AU.offs;
    if (AU.ult != null && v < AU.ult && AU.ult - v < 0.25) v = AU.ult;   // (mai un passo indietro di pochi millesimi)
    return (AU.ult = v);
  }
  // una base vera in file: si scarica e si prepara una volta
  function caricaFile(b, fatto) {
    if (!b.file) return fatto(null);
    var F = AU.file[b.id];
    if (F && F.buf) return fatto(F.buf);
    if (F && F.attesa) { F.attesa.push(fatto); return; }
    F = AU.file[b.id] = { attesa: [fatto] };
    function fine(buf) { F.buf = buf; var a = F.attesa; F.attesa = null; if (!buf) delete AU.file[b.id]; a.forEach(function (f) { f(buf); }); }
    var ctx = audio(); if (!ctx) return fine(null);
    fetch(b.file).then(function (r) { if (!r.ok) throw new Error("" + r.status); return r.arrayBuffer(); })
      .then(function (ab) { return new Promise(function (ok, no) { ctx.decodeAudioData(ab, ok, no); }); })
      .then(function (buf) {
        // il segno: un colpetto in un tratto muto, «segno» secondi prima del primo colpo (mai suonato). Lo si cerca nel file
        // decodificato, così il primo colpo è giusto con ogni decodificatore (ognuno aggiunge un suo piccolo ritardo all'inizio)
        if (b.segno && buf) {
          var d = buf.getChannelData(0), fino = Math.min(d.length, Math.round(buf.sampleRate * (b.segno + 0.06))), im = 0;
          for (var i = 0; i < fino; i++) if (Math.abs(d[i]) > Math.abs(d[im])) im = i;
          buf._pc = im / buf.sampleRate + b.segno;
        }
        fine(buf);
      }, function () { fine(null); });
  }

  // Il SUONATORE: programma i colpi un poco in anticipo sull'orologio dell'audio (mai «fra N millisecondi»).
  // battiti = quanti colpi suona (poi il colpo finale); conta = i 4 colpi del conto alla rovescia all'inizio
  function suonatore(ctx, b, battiti, opz) {
    opz = opz || {};
    var spb = 60 / rimbalziDi(b), passo = spb / 4, finePassi = battiti * 4;
    var out = ctx.createGain(); out.gain.value = opz.piano ? 0.7 : 0.95;
    var comp = ctx.createDynamicsCompressor(); out.connect(comp); comp.connect(ctx.destination);
    var T0 = ctx.currentTime + 0.3, s = 0, chiuso = false, morto = false, sorg = null;
    var M = { T0: T0, spb: spb, colpi: [], fineT: T0 + finePassi * passo, file: !!opz.buf };
    if (opz.buf) {
      sorg = ctx.createBufferSource(); sorg.buffer = opz.buf;
      var g = ctx.createGain(); g.gain.value = 1; sorg.connect(g); g.connect(out);
      var pc = opz.buf._pc != null ? opz.buf._pc : (b.primoColpo || 0);
      if (b.battute) { sorg.loop = true; sorg.loopStart = pc; sorg.loopEnd = Math.min(opz.buf.duration, pc + b.battute * 4 * spb); }
      sorg.start(T0, pc);   // il primo colpo del file suona proprio a T0
      M.pc = pc; M.giro = b.battute ? sorg.loopEnd - pc : 0;   // (per le prove)
    }
    function voce(tipo, f, dur, vol, t) {
      var o = ctx.createOscillator(), v = ctx.createGain();
      o.type = tipo; o.frequency.setValueAtTime(f, t);
      v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + 0.005); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(v); v.connect(out); o.start(t); o.stop(t + dur + 0.02);
      return o;
    }
    function cassa(t) {
      var o = voce("sine", 150, 0.38, 1, t);
      o.frequency.exponentialRampToValueAtTime(44, t + 0.13);
    }
    function soffio(t, filtro, f, dur, vol) {
      var n = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), v = ctx.createGain();
      n.buffer = rumore(ctx); fl.type = filtro; fl.frequency.value = f;
      v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      n.connect(fl); fl.connect(v); v.connect(out);
      n.start(t, Math.random() * 0.5); n.stop(t + dur + 0.02);
    }
    function rullante(t) { soffio(t, "highpass", 1400, 0.2, 0.55); voce("triangle", 185, 0.09, 0.35, t); }
    function piatto(t, aperto) { soffio(t, "highpass", 7500, aperto ? 0.32 : 0.05, aperto ? 0.14 : 0.16); }
    function crash(t) { soffio(t, "highpass", 4800, 1.4, 0.22); }
    function tic(t, primo) { voce("sine", primo ? 1760 : 1320, 0.05, 0.4, t); }
    function basso(t, f, dur) {
      var o = ctx.createOscillator(), fl = ctx.createBiquadFilter(), v = ctx.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(f, t); fl.type = "lowpass"; fl.frequency.value = 260;
      v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.32, t + 0.01); v.gain.setValueAtTime(0.32, t + dur * 0.7); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(fl); fl.connect(v); v.connect(out); o.start(t); o.stop(t + dur + 0.02);
    }
    function suona(k, t) {
      var i = k % 16, bat = Math.floor(k / 16);
      if (i % 4 === 0) M.colpi.push(t);                              // (per le prove: l'ora di ogni colpo)
      var B0 = (opz.contaBar || 0) + 1;                              // la prima barra con le parole
      if (opz.conta && bat === B0 - 1 && i % 4 === 0) tic(t, i === 0);   // il conto alla rovescia: 4 tic nell'ultima barra d'attesa
      if (opz.buf) return;                                           // la base in file suona da sola
      if (b.cassa && b.cassa[i] === "x") cassa(t);
      if (b.rullante && b.rullante[i] === "x") rullante(t);
      if (b.piatti && (b.piatti[i] === "x" || b.piatti[i] === "o")) piatto(t, b.piatti[i] === "o");
      if (b.basso && b.basso[i] === "x" && b.note) {
        var d = 1; while (i + d < 16 && b.basso[i + d] !== "x") d++;
        basso(t, b.note[bat % b.note.length], Math.min(d, 6) * passo * 0.95);
      }
      if (i === 0 && bat >= B0 && (bat - B0) % 8 === 0 && opz.conta) crash(t);   // il piatto grande a ogni 8 barre
    }
    function giro() {
      if (morto) return;
      var fino = ctx.currentTime + 0.2;
      while (s < finePassi && T0 + s * passo < fino) { suona(s, T0 + s * passo); s++; }
      if (s >= finePassi && !chiuso && opz.finale !== false) {   // il colpo finale e la base che sfuma
        chiuso = true;
        var tf = T0 + finePassi * passo; M.colpi.push(tf);
        if (!opz.buf) { cassa(tf); crash(tf); }
        out.gain.setValueAtTime(out.gain.value, tf + 0.2); out.gain.linearRampToValueAtTime(0.0001, tf + 1.8);
        if (sorg) try { sorg.stop(tf + 1.9); } catch (e) {}
      } else if (s >= finePassi && !chiuso) { chiuso = true; M.ferma(); }
    }
    var timer = setInterval(giro, 25); giro();
    M.ferma = function () {
      if (morto) return; morto = true; clearInterval(timer);
      try { out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setValueAtTime(out.gain.value, ctx.currentTime); out.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.08); } catch (e) {}
      if (sorg) try { sorg.stop(ctx.currentTime + 0.1); } catch (e) {}
      setTimeout(function () { try { comp.disconnect(); } catch (e) {} }, 400);
    };
    M.vivo = function () { return !morto; };
    return M;
  }

  // l'ascolto della base nella schermata prima della partita (2 battute, poi tace)
  var ANTEPRIMA = null;
  function zittisci() { if (ANTEPRIMA) { ANTEPRIMA.ferma(); ANTEPRIMA = null; } }
  function anteprima(id) {
    zittisci();
    var ctx = audio(), b = baseDa(id); if (!ctx || !b) return;
    caricaFile(b, function (buf) {
      zittisci();   // (se il file non arriva suona la base di riserva fatta dal codice)
      ANTEPRIMA = suonatore(ctx, b, 8, { buf: buf, finale: false, piano: true });
    });
  }

  // =========================================================
  //  LA PARTITA (anche il giro corto del Tabellone)
  //  o = { base, barre, categoria, turno, giocatori:[nomi], coppie (facoltative), poi(esito) (giro corto) }
  // =========================================================
  var VIVA = null;   // la partita a schermo (per le prove: window.__rime)
  function partita(t, o) {
    zittisci();
    stile();
    var b = baseDa(o.base), barre = BARRE.indexOf(+o.barre) >= 0 ? +o.barre : 8;
    var nomi = (o.giocatori && o.giocatori.length ? o.giocatori : ["Tu"]).map(String);
    var turno = TURNI.indexOf(+o.turno) >= 0 ? +o.turno : 4;
    var coppie = o.coppie;
    if (!coppie && PREP && PREP.cat === (o.categoria || "tutto") && PREP.coppie.length >= barre / 2) coppie = PREP.coppie.slice(0, barre / 2);   // quelle viste nell'anteprima
    if (!coppie) coppie = pesca(o.categoria || "tutto", barre / 2);
    PREP = null; segna(coppie);
    var parole = []; coppie.forEach(function (c) { parole.push(c[0], c[1]); });
    var cat = catDa(o.categoria || "tutto");
    function chiDi(bar) { return nomi.length > 1 ? nomi[Math.floor(bar / turno) % nomi.length] : nomi[0]; }

    // ----- la schermata, costruita UNA volta -----
    var el = t.el;
    var s = t.schermata({}); s.classList.add("rime-piena");
    var esci = el("button", { class: "rime-tondo rime-esci", "aria-label": "Esci", text: "‹", onclick: chiediUscita });
    var pausaB = el("button", { class: "rime-tondo", "aria-label": "Pausa", text: "⏸", onclick: function () { pausa(true); } });
    var contaB = el("div", { class: "rime-contab", text: "" });
    var vista = el("div", { class: "rime-vista" });
    var griglia = el("div", { class: "rime-griglia" });
    var palla = el("div", { class: "rime-palla" });
    var banner = el("div", { class: "rime-banner" }, [el("span", { class: "rime-banner-sopra", text: "Tocca a" }), el("b", { text: "" })]);
    var chiOra = el("div", { class: "rime-chi" });
    vista.appendChild(griglia); vista.appendChild(palla); vista.appendChild(banner);
    var righe = [];
    // le barre d'attesa (il proprietario, 14 dic 2026: «servono almeno 2 barre a vuoto… per cercare almeno di prendere il tempo»):
    // la base suona e la pallina rimbalza già a tempo su righe vuote; la prima dice «pronti», l'ultima è il conto alla rovescia 4 3 2 1
    var A = ATTESA, ULT = A + barre - 1;
    function riga(k) {   // k < A le barre d'attesa, poi le barre con le parole
      var r = el("div", { class: "rime-riga" + (k === A - 1 ? " rime-conto" : k < A ? " rime-attesa" : "") });
      var celle = [];
      for (var i = 0; i < 4; i++) {
        var c = el("div", { class: "rime-cella" + (i === 3 ? " rime-parola" : "") });
        if (k === A - 1) c.textContent = String(4 - i);
        else if (k < A && i === 3) c.textContent = "pronti";
        celle.push(c); r.appendChild(c);
      }
      if (k >= A) {
        var bar = k - A, coppia = Math.floor(bar / 2);
        r.style.setProperty("--rime-c", COLORI[coppia % COLORI.length]);
        var w = parole[bar] || "";
        var tx = el("span", { text: w }); celle[3].appendChild(tx);
        celle[3].setAttribute("data-n", String(w.length));
        if (nomi.length > 1 && bar % turno === 0) r.appendChild(el("span", { class: "rime-tag", text: "🎤 " + chiDi(bar) }));
      }
      r._celle = celle;
      righe.push(r); griglia.appendChild(r);
    }
    for (var k = 0; k < A + barre; k++) riga(k);
    // il velo d'inizio: «▶ Via» (sull'iPhone l'audio parte solo dopo un tocco)
    var viaB = el("button", { class: "btn btn-primario rime-via", text: "▶ Via", onclick: parti });
    var velo = el("div", { class: "rime-velo" }, [
      el("div", { class: "rime-velo-tit", text: nomi.length > 1 ? "🎤 Comincia " + nomi[0] : "🎤 Pronti?" }),
      el("div", { class: "rime-velo-sotto", text: b.nome + " · " + barre + " barre · " + cat.nome }),
      el("div", { class: "rime-velo-nota", text: "Sul quarto colpo la frase finisce con la parola." }),
      viaB ]);
    // la pausa
    var pausaV = el("div", { class: "rime-velo rime-pausa", hidden: true }, [
      el("div", { class: "rime-velo-tit", text: "⏸ In pausa" }),
      el("button", { class: "btn btn-primario rime-via", text: "▶ Riprendi", onclick: function () { pausa(false); } }),
      el("button", { class: "btn btn-fantasma rime-via", text: "🚪 Esci", onclick: chiediUscita }) ]);
    s._contenuto.appendChild(el("div", { class: "rime-scena" }, [
      el("div", { class: "rime-barra" }, [esci, contaB, pausaB]), vista, chiOra, velo, pausaV ]));
    t.mostra(s);

    // ----- le misure (all'inizio e quando cambia lo schermo; mai a ogni fotogramma) -----
    var MIS = null;
    function misura() {
      if (!s.isConnected) return;
      var H = vista.clientHeight, W = vista.clientWidth;
      var rh = Math.round(Math.max(52, Math.min(96, H / 6.2)));
      vista.style.setProperty("--rime-h", rh + "px");
      // (offsetLeft/offsetTop non sentono il transform delle righe: le misure sono quelle della riga in corso, grande)
      var r1 = righe[A] || righe[0];
      var cx = r1._celle.map(function (c) { return r1.offsetLeft + c.offsetLeft + c.offsetWidth / 2; });
      var cTop = r1._celle[0].offsetTop, cH = r1._celle[0].offsetHeight;
      // la pallina atterra al CENTRO del rettangolo e il salto resta dentro la riga accesa (la cima della pallina mai sopra la riga)
      var pY = cTop + cH / 2 - 11;
      MIS = { H: H, W: W, rh: rh, fuoco: Math.round(H * 0.34), cx: cx, cTop: cTop, cH: cH, pY: pY, salto: Math.max(4, pY - 2) };
      // le parole lunghe non si tagliano: la scritta si fa più piccola finché ci sta (una misura sola per parola)
      var wp = righe[A] ? righe[A]._celle[3].clientWidth - 12 : 0;
      righe.forEach(function (r, i) {
        if (i < A) return;   // (le barre d'attesa non hanno parole)
        var sp = r._celle[3].firstChild; if (!sp) return;
        sp.style.fontSize = "";
        var f = parseFloat(getComputedStyle(sp).fontSize) || 24;
        while (sp.scrollWidth > wp && f > 11) { f -= 1; sp.style.fontSize = f + "px"; }
      });
      disegna(true);
    }
    var rs = function () { if (!s.isConnected) return window.removeEventListener("resize", rs); requestAnimationFrame(misura); };
    window.addEventListener("resize", rs);

    // ----- il tempo -----
    var ctx = null, M = null, stato = "pronto", buf = null, t0Vero = 0, pausaDa = 0, inPausa = 0, rimosso = false;
    var oraFine = 0, fatto = false, rigaOra = -1, chiK = "", bannerK = "", contaK = "", acceso = null;
    viaB.disabled = !!b.file;
    if (b.file) { viaB.textContent = "Carico la base…"; caricaFile(b, function (x) { buf = x; viaB.disabled = false; viaB.textContent = "▶ Via"; /* (se il file non arriva suona la base di riserva fatta dal codice) */ }); }
    function parti() {
      ctx = audio();
      velo.hidden = true;
      if (!ctx) { stato = "muto"; }
      // battiti: 4 del conto + 4 per barra
      M = ctx ? suonatore(ctx, b, (A + barre) * 4, { buf: buf, conta: true, contaBar: A - 1 }) : null;
      if (!M) {   // niente audio su questo telefono: si va col tempo della pagina (raro)
        var p0 = performance.now() / 1000 + 0.3;
        M = { T0: p0, spb: 60 / rimbalziDi(b), colpi: [], ferma: function () {}, vivo: function () { return true; } };
      }
      oraFine = M.T0 + (A + barre) * 4 * M.spb;
      stato = "gioco"; t0Vero = Date.now();
      VIVA = window.__rime = { ctx: ctx, M: M, barre: barre, attesa: A, base: b.id, palla: palla, righe: righe, ora: ora, vista: vista, parole: parole, mis: function () { return MIS; }, stato: function () { return stato; } };
      requestAnimationFrame(passo);
    }
    function ora() { return ctx ? adesso(ctx) : performance.now() / 1000; }
    function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
    // un fotogramma: la pallina e la griglia dove dice l'orologio dell'audio (solo transform), il resto solo se cambia
    function disegna(forza) {
      if (!MIS || !M) {
        if (MIS) { griglia.style.transform = "translate3d(0," + MIS.fuoco + "px,0)"; palla.style.transform = "translate3d(" + (MIS.cx[0] - 11) + "px," + (MIS.fuoco + MIS.pY) + "px,0)"; }
        if (MIS && rigaOra < 0) { rigaOra = 0; righe[0].classList.add("ora"); }
        return;
      }
      var tot = (A + barre) * 4, bf = (ora() - M.T0) / M.spb;
      if (bf < 0) bf = 0;
      if (bf > tot) bf = tot;
      if (VIVA) VIVA.bf = bf;   // (per le prove)
      var n = Math.floor(bf), f = bf - n;
      if (n >= tot) { n = tot - 1; f = 1; }
      var cel = n % 4, prossima = (cel + 1) % 4, rg = Math.floor(n / 4);
      // la griglia sale nella seconda metà dell'ultimo colpo della barra
      var su = cel === 3 ? ease((f - 0.45) / 0.5) : 0;
      if (rg >= ULT) su = 0;
      var rf = rg + su;
      griglia.style.transform = "translate3d(0," + (MIS.fuoco - rf * MIS.rh).toFixed(1) + "px,0)";
      // la pallina: dal rettangolo di questo colpo a quello del prossimo, con un salto
      var x0 = MIS.cx[cel], x1 = rg >= ULT && cel === 3 ? MIS.cx[3] : MIS.cx[prossima];
      var x = x0 + (x1 - x0) * f, alto = MIS.salto * (cel === 3 ? 1 : 0.8);
      var y = MIS.fuoco + MIS.pY - alto * 4 * f * (1 - f);
      var sq = f < 0.08 ? 1 - (0.08 - f) * 1.9 : 1;   // un poco schiacciata quando tocca
      palla.style.transform = "translate3d(" + (x - 11).toFixed(1) + "px," + y.toFixed(1) + "px,0) scale(" + (2 - sq).toFixed(3) + "," + sq.toFixed(3) + ")";
      // la riga in corso (cambia quando la griglia è salita a metà: la pallina è sempre sulla riga accesa)
      var ro = rg + (su > 0.5 && rg < ULT ? 1 : 0);
      if (ro !== rigaOra) {
        if (rigaOra >= 0 && righe[rigaOra]) { righe[rigaOra].classList.remove("ora"); righe[rigaOra].classList.add("fatta"); }
        rigaOra = ro; if (righe[ro]) righe[ro].classList.add("ora");
      }
      // il rettangolo appena toccato si accende (una classe per colpo)
      var ck = rg + "|" + cel;
      if (ck !== contaK) {
        if (acceso) acceso.classList.remove("toc");
        acceso = righe[rg] && righe[rg]._celle[cel];
        if (acceso) acceso.classList.add("toc");
        contaK = ck;
      }
      // in alto: a che barra siamo
      var bt = rg < A ? "Pronti…" : "Barra " + Math.min(rg - A + 1, barre) + " di " + barre;
      if (contaB.textContent !== bt) contaB.textContent = bt;
      // chi rappa adesso (sotto) e il cambio di turno in grande, un colpo prima
      var barNow = Math.max(0, rg - A), chi = chiDi(barNow);
      if (chi !== chiK) { chiK = chi; chiOra.textContent = "🎤 " + chi; }
      // il nome in grande: nel conto alla rovescia (chi comincia) e da un colpo prima a due colpi dopo l'inizio di ogni turno
      var bk = "", nb = n - 4 * A;   // nb = colpi dall'inizio della prima barra con le parole
      if (rg === A - 1 && nb < -1) bk = nomi.length > 1 ? nomi[0] : "";
      else if (nomi.length > 1 && nb >= -1) {
        var j = Math.floor((nb + 1) / 4);
        if (j > 0 && j < barre && j % turno === 0 && (nb + 1) % 4 <= 2) bk = chiDi(j);
      }
      if (bk !== bannerK) {
        bannerK = bk;
        if (bk) banner.lastChild.textContent = bk;
        banner.classList.toggle("su", !!bk);
      }
      void forza;
    }
    function passo() {
      if (rimosso) return;
      if (!s.isConnected) return chiudi();   // si è usciti da un'altra parte: la base tace
      if (stato === "gioco") {
        disegna();
        if (ora() >= oraFine + 0.9) return finisci();
      }
      requestAnimationFrame(passo);
    }
    function pausa(si) {
      if (stato !== "gioco" && stato !== "pausa") return;
      if (si && stato === "gioco") {
        stato = "pausa"; pausaDa = Date.now();
        if (ctx) try { ctx.suspend(); } catch (e) {}
        pausaV.hidden = false;
      } else if (!si && stato === "pausa") {
        inPausa += Date.now() - pausaDa;
        if (ctx) try { ctx.resume(); } catch (e) {}
        pausaV.hidden = true; stato = "gioco";
        requestAnimationFrame(passo);
      }
    }
    function chiediUscita() {
      if (stato === "gioco") pausa(true);
      var vai = function () { chiudi(); if (o.poi) o.poi({ finito: false }); else t.esci(); };
      if (stato === "pronto") return vai();
      if (t.conferma) t.conferma("Uscire dalla partita?", "La base si ferma qui.", "🚪 Esci", vai); else vai();
    }
    function chiudi() {
      if (rimosso) return; rimosso = true;
      if (M) M.ferma();
      if (ctx && ctx.state === "suspended") try { ctx.resume(); } catch (e) {}
      document.removeEventListener("visibilitychange", nascosto);
      window.removeEventListener("resize", rs);
      if (VIVA && VIVA.palla === palla) VIVA = null;
    }
    function nascosto() { if (document.hidden && stato === "gioco") pausa(true); }   // l'app va in secondo piano: pausa
    document.addEventListener("visibilitychange", nascosto);
    function finisci() {
      if (fatto) return; fatto = true; stato = "fine";
      var durata = Math.round((Date.now() - t0Vero - inPausa) / 1000);
      chiudi();
      var esito = { finito: true, barre: barre, durata: durata, parole: coppie.map(function (c) { return c.slice(); }) };
      if (o.poi) return o.poi(esito);
      riepilogo(t, o, esito, nomi, turno);
    }
    // le misure dopo che la schermata è a posto (e il carattere è arrivato)
    requestAnimationFrame(function () { requestAnimationFrame(misura); });
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { requestAnimationFrame(misura); }); } catch (e) {}
    return { chiudi: chiudi };
  }

  function mmss(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ":" + ("0" + sec % 60).slice(-2); }
  // il riepilogo: durata, barre, le parole uscite; «Rifai» (stesse regole, parole nuove) e «Fine»
  function riepilogo(t, o, e, nomi, turno) {
    var el = t.el;
    var s = t.schermata({ icona: "🎤", titolo: "Fatto!", sotto: baseDa(o.base).nome + " · " + catDa(o.categoria).nome });
    s.classList.add("rime-fine");
    s._contenuto.appendChild(el("div", { class: "rime-numeri" }, [
      el("div", {}, [el("b", { text: mmss(e.durata) }), el("span", { text: "durata" })]),
      el("div", {}, [el("b", { text: String(e.barre) }), el("span", { text: "barre" })]),
      el("div", {}, [el("b", { text: String(e.parole.length) }), el("span", { text: "rime" })]) ]));
    if (nomi.length > 1) {
      var quanto = {}; for (var k = 0; k < e.barre; k++) { var n = nomi[Math.floor(k / turno) % nomi.length]; quanto[n] = (quanto[n] || 0) + 1; }
      s._contenuto.appendChild(el("p", { class: "rime-chi-fine", text: "🎤 " + nomi.map(function (n) { return n + " " + (quanto[n] || 0); }).join(" · ") + " barre" }));
    }
    var lista = el("div", { class: "rime-uscite" });
    e.parole.forEach(function (c, i) {
      lista.appendChild(el("div", { class: "rime-coppia", style: "--rime-c:" + COLORI[i % COLORI.length] }, [el("span", { text: c[0] }), el("span", { text: c[1] })]));
    });
    s._contenuto.appendChild(lista);
    s._piede.appendChild(el("button", { class: "btn btn-primario", text: "↻ Rifai", onclick: function () { partita(t, nuovoGiro(o)); } }));
    s._piede.appendChild(el("button", { class: "btn btn-fantasma", text: "🏁 Fine", onclick: function () { t.esci(); } }));
    t.mostra(s);
    // la partita finita conta per il cuore (XP e numeri), tutti allo stesso posto: niente punti in questo gioco
    try { if (t.risultato) t.risultato(nomi.map(function (n) { return { nome: n, pos: 1 }; })); } catch (x) {}
  }
  function nuovoGiro(o) { var n = {}; Object.keys(o).forEach(function (k) { n[k] = o[k]; }); delete n.coppie; return n; }

  // =========================================================
  //  LO STILE (prefisso «rime-»; colori solo dalle variabili)
  // =========================================================
  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      ".schermata.rime-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden}",
      ".schermata.rime-piena>.testa,.schermata.rime-piena>.piede{display:none}",
      ".schermata.rime-piena>.contenuto{height:100%;margin:0;padding:0}",
      ".rime-scena{position:relative;height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;padding:calc(8px + env(safe-area-inset-top)) 10px calc(10px + env(safe-area-inset-bottom));overflow:hidden;user-select:none;-webkit-user-select:none}",
      ".rime-barra{display:flex;align-items:center;gap:10px;flex:none;height:42px}",
      ".rime-tondo{width:40px;height:40px;flex:none;border-radius:50%;border:1px solid var(--o-filo);background:var(--o-carta);color:var(--o-testo);font:inherit;font-size:1.15rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}",
      ".rime-esci{font-size:1.5rem}",
      ".rime-contab{flex:1;text-align:center;font-weight:800;color:var(--o-tenue);font-size:.95rem}",
      ".rime-vista{position:relative;flex:1 1 auto;min-height:0;overflow:hidden;--rime-h:72px;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 12%,#000 86%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 12%,#000 86%,transparent 100%)}",
      ".rime-griglia{position:absolute;left:0;right:0;top:0;will-change:transform}",
      ".rime-riga{position:relative;height:var(--rime-h);box-sizing:border-box;padding:7px 4px;display:flex;gap:7px;align-items:stretch;opacity:.42;transition:opacity .22s ease}",
      ".rime-riga.fatta{opacity:.24}",
      ".rime-riga.ora{opacity:1}",
      // (la riga in corso più grande: ogni rettangolo si ingrandisce attorno al SUO centro, così la pallina lo trova sempre allo stesso posto)
      ".rime-riga .rime-cella{transform:scale(.86);transition:transform .22s ease}.rime-riga.ora .rime-cella{transform:none}",
      ".rime-cella{flex:0 0 13%;border-radius:12px;border:2px solid color-mix(in srgb,var(--rime-c,var(--o-filo)) 55%,transparent);background:color-mix(in srgb,var(--rime-c,var(--o-carta)) 10%,transparent);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.4rem;color:var(--o-tenue)}",
      ".rime-cella.rime-parola{flex:1 1 auto;min-width:0;border-color:var(--rime-c,var(--o-filo));background:color-mix(in srgb,var(--rime-c,var(--o-carta)) 26%,var(--o-fondo-2,transparent));color:var(--o-testo);padding:0 6px;overflow:hidden}",
      ".rime-parola>span{white-space:nowrap;font-weight:900;font-size:clamp(1.2rem,6.4vw,1.9rem);letter-spacing:.01em;line-height:1}",
      ".rime-riga.ora .rime-cella{border-width:3px}",
      ".rime-riga.ora .rime-parola{box-shadow:0 0 18px color-mix(in srgb,var(--rime-c) 55%,transparent)}",
      ".rime-conto .rime-cella{--rime-c:var(--o-oro);font-size:1.7rem;color:var(--o-testo)}",
      ".rime-attesa .rime-cella{--rime-c:var(--o-filo)}.rime-attesa .rime-parola{font-size:1rem;font-weight:800;letter-spacing:.06em;color:var(--o-tenue)}",
      // il rettangolo colpito si illumina un attimo (la parola di più): una luce dietro la scritta, solo opacity e transform
      ".rime-cella{position:relative;isolation:isolate}",
      ".rime-cella::after{content:\"\";position:absolute;inset:0;border-radius:inherit;background:var(--rime-c,var(--o-oro));opacity:0;z-index:-1;pointer-events:none}",
      ".rime-cella.toc{animation:rimeToc .3s ease-out}.rime-cella.toc::after{animation:rimeLuce .38s ease-out}",
      ".rime-cella.rime-parola.toc{animation:rimeTocP .34s ease-out}.rime-cella.rime-parola.toc::after{animation:rimeLuceP .5s ease-out}",
      "@keyframes rimeToc{0%{transform:scale(1.08)}100%{transform:scale(1)}}@keyframes rimeTocP{0%{transform:scale(1.12)}100%{transform:scale(1)}}",
      "@keyframes rimeLuce{0%{opacity:.5}100%{opacity:0}}@keyframes rimeLuceP{0%{opacity:.85}100%{opacity:0}}",
      ".rime-tag{position:absolute;right:8px;top:-4px;font-size:.72rem;font-weight:800;color:var(--o-testo);background:var(--o-fondo-2,var(--o-carta));border:1px solid var(--o-filo);border-radius:999px;padding:1px 8px;line-height:1.4}",
      ".rime-palla{position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,var(--o-crema,#fff) 0,var(--n-lampone) 55%);box-shadow:0 0 14px var(--n-lampone);will-change:transform;transform-origin:50% 100%;z-index:3}",
      ".rime-banner{position:absolute;left:8px;right:8px;bottom:6%;padding:10px 14px;border-radius:18px;background:var(--o-carta-piena,var(--o-carta));border:2px solid var(--o-oro);text-align:center;opacity:0;transform:translateY(16px) scale(.94);transition:opacity .16s ease,transform .16s ease;pointer-events:none;z-index:4}",
      ".rime-banner.su{opacity:1;transform:none}",
      ".rime-banner-sopra{display:block;font-weight:800;color:var(--o-tenue);font-size:.9rem}",
      ".rime-banner b{display:block;font-size:clamp(1.8rem,10vw,2.8rem);line-height:1.1;color:var(--o-testo);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".rime-chi{flex:none;height:34px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.1rem;color:var(--o-testo)}",
      ".rime-velo{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;background:color-mix(in srgb,var(--o-fondo,#0b1030) 82%,transparent)}",
      ".rime-velo[hidden]{display:none}",
      ".rime-velo-tit{font-size:clamp(1.6rem,8vw,2.2rem);font-weight:900;color:var(--o-testo)}",
      ".rime-velo-sotto{font-weight:800;color:var(--o-tenue)}",
      ".rime-velo-nota{font-size:.92rem;color:var(--o-tenue);max-width:20em}",
      ".rime-via{width:auto;min-width:62%;margin:6px 0 0}",
      // il riepilogo
      ".rime-numeri{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 10px}",
      ".rime-numeri>div{background:var(--o-carta);border:1px solid var(--o-filo);border-radius:16px;padding:10px 4px;text-align:center}",
      ".rime-numeri b{display:block;font-size:1.5rem;font-weight:900;color:var(--o-testo)}.rime-numeri span{font-size:.8rem;color:var(--o-tenue);font-weight:700}",
      ".rime-chi-fine{text-align:center;font-weight:800;margin:0 0 8px;color:var(--o-tenue)}",
      ".rime-uscite{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-height:calc(var(--alt,100dvh) - 360px);overflow:auto}",
      ".rime-coppia{display:flex;flex-direction:column;border-radius:12px;padding:5px 9px;border:1px solid var(--rime-c);background:color-mix(in srgb,var(--rime-c) 14%,transparent);font-weight:800;font-size:.88rem;line-height:1.3;color:var(--o-testo)}",
      ".rime-coppia span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      // le vostre parole (nelle regole)
      ".rime-agg{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.rime-agg input{flex:1 1 7em;min-width:0}",
      ".rime-vostre{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}",
      ".rime-vostra{display:flex;align-items:center;gap:4px;border-radius:12px;padding:4px 4px 4px 10px;background:var(--o-carta);border:1px solid var(--o-filo);font-weight:800;font-size:.86rem;min-width:0}",
      ".rime-vostra span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".rime-x{border:0;background:transparent;color:var(--o-tenue);font:inherit;font-weight:900;width:30px;height:30px;cursor:pointer;flex:none}",
      ".rime-nota{font-size:.85rem;color:var(--o-tenue);margin:6px 0 0}",
      ".rime-ante-riga{display:flex;align-items:center;gap:8px;margin-top:10px}.rime-ante{flex:1;min-width:0;display:grid;grid-template-columns:1fr 1fr;gap:5px}",
      ".rime-ante-p{border-radius:10px;padding:4px 8px;border:1px solid var(--rime-c);background:color-mix(in srgb,var(--rime-c) 14%,transparent);font-weight:800;font-size:.86rem;color:var(--o-testo);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}",
      ".rime-altre{flex:none;margin:0;width:auto}"
    ].join("");
    document.head.appendChild(st);
  }

  // =========================================================
  //  LE REGOLE PRIMA DELLA PARTITA (base, barre, parole, turni, le vostre parole)
  // =========================================================
  function impostazioni(box, dove, aiuti) {
    stile();
    var el = aiuti.el;
    var ult = leggi(K_SCELTE, {}) || {};
    var cats = categorie();
    dove.base = baseDa(ult.base).id;
    dove.barre = BARRE.indexOf(ult.barre) >= 0 ? ult.barre : 16;
    dove.categoria = cats.some(function (c) { return c.id === ult.categoria; }) ? ult.categoria : (cats[0] || {}).id;
    dove.turno = TURNI.indexOf(ult.turno) >= 0 ? ult.turno : 4;
    function ricorda() { scrivi(K_SCELTE, { base: dove.base, barre: dove.barre, categoria: dove.categoria, turno: dove.turno }); }
    function fila(titolo, voci, chiave, dentro, col, poi) {
      dentro = dentro || box;
      dentro.appendChild(el("div", { class: "etichetta", text: titolo }));
      var g = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(" + (col || voci.length) + ",1fr)" });
      voci.forEach(function (v) {
        var b = el("button", { class: "modo-chip" + (dove[chiave] === v[0] ? " attiva" : ""), type: "button", style: "justify-content:center", onclick: function () {
          dove[chiave] = v[0]; [].forEach.call(g.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
          ricorda(); if (poi) poi(v[0]);
        } }, [el("div", { class: "mt", text: v[1] })]);
        g.appendChild(b);
      });
      dentro.appendChild(g);
      return g;
    }
    // la base: nome e velocità (i rimbalzi della pallina al minuto), toccandola si sente
    var notaBase = el("p", { class: "rime-nota rime-nota-base" });
    function diBase() { var b = baseDa(dove.base); var rb = rimbalziDi(b); notaBase.textContent = b.genere + " · " + b.bpm + " BPM · la pallina salta " + rb + " volte al minuto: " + (rb < 73 ? "più lenta" : rb <= 80 ? "velocità giusta" : "più veloce") + ". Tocca una base per sentirla."; }
    fila("🎧 La base", basi().map(function (b) { return [b.id, b.icona + " " + b.nome]; }), "base", null, null, function (id) { diBase(); if (!aiuti.sala) anteprima(id); });
    box.appendChild(notaBase); diBase();
    fila("📏 Quante barre", BARRE.map(function (n) { return [n, String(n)]; }), "barre", null, null, function () { ripesca(); });
    var gCat = fila("🗂️ Le parole", cats.map(function (c) { return [c.id, c.icona + " " + c.nome]; }), "categoria", null, 2, function () { ripesca(); });
    // l'anteprima: le prime 4 parole che usciranno (due rime, coi loro colori) e «🔀 Altre parole»
    var ante = el("div", { class: "rime-ante" });
    box.appendChild(el("div", { class: "rime-ante-riga" }, [ante, el("button", { class: "btn btn-fantasma btn-piccolo rime-altre", type: "button", text: "🔀 Altre parole", onclick: function () { ripesca(); } })]));
    function ripesca() {
      var cp = pesca(dove.categoria, (dove.barre || 16) / 2);
      PREP = { cat: dove.categoria, coppie: cp };
      while (ante.firstChild) ante.removeChild(ante.firstChild);
      [cp[0], cp[1]].forEach(function (c, i) { if (c) c.forEach(function (w) { ante.appendChild(el("span", { class: "rime-ante-p", style: "--rime-c:" + COLORI[i], text: w })); }); });
    }
    ripesca();
    // a turno (solo se si è in più di uno)
    var conTurno = el("div");
    fila("🔁 Barre a testa", TURNI.map(function (n) { return [n, n + " barre"]; }), "turno", conTurno);
    box.appendChild(conTurno);
    function quanti(g) { conTurno.hidden = !(g && g.length > 1); }
    quanti(aiuti.giocatori); aiuti.alCambioGiocatori(quanti);

    // ✍️ le vostre parole: due caselle (parola e rima), restano su questo telefono, si cancellano con ✕
    box.appendChild(el("div", { class: "etichetta", text: "✍️ Le vostre parole" }));
    var lista = vostre();
    var in1 = el("input", { type: "text", class: "link-campo", maxlength: String(MAX_LUNGA), placeholder: "Parola", "aria-label": "Parola", autocomplete: "off" });
    var in2 = el("input", { type: "text", class: "link-campo", maxlength: String(MAX_LUNGA), placeholder: "La sua rima", "aria-label": "La sua rima", autocomplete: "off" });
    var esito = el("p", { class: "rime-nota" }), elenco = el("div", { class: "rime-vostre" });
    function salva() { scrivi(K_VOSTRE, lista); }
    function disegnaLista() {
      while (elenco.firstChild) elenco.removeChild(elenco.firstChild);
      lista.forEach(function (c, i) {
        elenco.appendChild(el("div", { class: "rime-vostra" }, [el("span", { text: c[0] + " · " + c[1] }),
          el("button", { class: "rime-x", type: "button", "aria-label": "Cancella " + c[0] + " " + c[1], text: "✕", onclick: function () { lista.splice(i, 1); salva(); disegnaLista(); if (dove.categoria === "vostre") ripesca(); } })]));
      });
      if (!esito.textContent || /^Ancora|^\d+ coppi|^1 coppia/.test(esito.textContent))
        esito.textContent = !lista.length ? "Ancora nessuna coppia: scrivi una parola e la sua rima." :
          (lista.length === 1 ? "1 coppia vostra" : lista.length + " coppie vostre") + (lista.length < 4 ? " · le altre le mette il gioco" : "");
    }
    function aggiungi() {
      var a = pulisci(in1.value), b = pulisci(in2.value);
      if (!a || !b) { esito.textContent = "Servono due parole (solo lettere, al massimo " + MAX_LUNGA + ")."; return; }
      if (norm(a) === norm(b)) { esito.textContent = "Le due parole devono essere diverse."; return; }
      var k = [norm(a), norm(b)].sort().join("|");
      if (lista.some(function (c) { return [norm(c[0]), norm(c[1])].sort().join("|") === k; })) { esito.textContent = "Questa coppia c'è già."; return; }
      if (lista.length >= MAX_VOSTRE) { esito.textContent = "Ne avete già " + MAX_VOSTRE + ": cancellatene qualcuna."; return; }
      lista.push([a, b]); salva(); in1.value = in2.value = ""; esito.textContent = "";
      if (dove.categoria === "vostre") ripesca();
      disegnaLista(); in1.focus();
    }
    in1.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); in2.focus(); } });
    in2.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); aggiungi(); } });
    box.appendChild(el("div", { class: "rime-agg" }, [in1, in2, el("button", { class: "btn btn-primario btn-piccolo", type: "button", text: "➕ Aggiungi", onclick: aggiungi })]));
    box.appendChild(esito); box.appendChild(elenco);
    disegnaLista();
    void gCat;
  }

  SG.registra({
    id: ID, nome: "Rime a Ritmo", icona: "🎤", tema: "oro",
    descrizione: "Una pallina salta a tempo di musica: chiudi la frase sulla parola giusta.",
    giocatoriMin: MIN, giocatoriMax: MAX, difficolta: 1,
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Lo appoggiate o ve lo passate", amici: true, min: 1 }],
    riassunto: function (imp) { return (imp.barre || 16) + " barre · " + catDa(imp.categoria).nome; },
    regole: [
      "Parte la <b>base</b>: dopo 4 colpi di conto alla rovescia scorre la griglia delle <b>barre</b>.",
      "Ogni riga è una barra di <b>4 colpi</b>: la pallina salta sui tre rettangoli vuoti e sul quarto cade sulla <b>parola</b>.",
      "Improvvisa una frase che <b>finisce con quella parola</b> proprio sul quarto colpo. Le righe vanno a coppie che fanno <b>rima</b>.",
      "In tanti: il turno passa ogni tot barre, il nome di chi tocca compare in grande. Niente punti: vince chi fa ridere."
    ],
    impostazioni: impostazioni,
    avvia: function (t) {
      var imp = t.impostazioni || {};
      partita(t, { base: imp.base, barre: imp.barre, categoria: imp.categoria, turno: imp.turno, giocatori: (t.giocatori || []).slice() });
    }
  });

  // =========================================================
  //  🎲 PER IL TABELLONE: un giro corto lanciato dal di fuori, che alla fine torna indietro.
  //  SGRime.giro(t, { barre: 8, categoria: "tutto", base: "trap", giocatori: ["Paky"], turno: 4, poi: function (esito) {…} })
  //  - t: il tavolo del gioco che lo chiama (servono t.el, t.schermata, t.mostra; t.conferma se c'è);
  //  - poi(esito): alla fine { finito: true, barre, durata (secondi), parole: [[a, b], …] }; se si esce prima { finito: false }.
  //    Il riepilogo non si mostra: dopo poi() la schermata la ridisegna chi ha chiamato.
  //  Il file arriva al primo tocco: prima cuore.aspettaGioco(cuore.giocoDa("rime"), fn) (o SGCuore.giocoDa).
  // =========================================================
  window.SGRime = {
    giro: function (t, o) {
      o = o || {};
      return partita(t, { base: o.base, barre: o.barre || 8, categoria: o.categoria || "tutto", turno: o.turno || 4,
        giocatori: o.giocatori || [], coppie: o.coppie, poi: typeof o.poi === "function" ? o.poi : function () {} });
    },
    basi: function () { return basi().map(function (b) { return { id: b.id, nome: b.nome, bpm: b.bpm, rimbalzi: rimbalziDi(b), difficile: !!b.difficile }; }); },
    categorie: function () { return categorie().map(function (c) { return { id: c.id, nome: c.nome, coppie: (c.coppie || []).length }; }); }
  };
})();
