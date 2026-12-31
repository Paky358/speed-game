/* =========================================================
   PEZZO DEL CUORE — 🔊 LE VOCI D'INGRESSO DELLA SALETTA (31 dic 2026)
   Quando uno entra nella saletta online tra amici, su TUTTI i telefoni si sente la sua voce (al massimo 2 secondi le nostre, 3 quella
   registrata da lui). Una volta per serata a testa; toccando il proprio gettone c'è «Ripeti voce». Lo shop delle voci sta nel Profilo
   («Voci d'ingresso») e in saletta («Cambia voce»). Decisioni, prezzi e limiti: docs/voci-saletta.md.
   L'ordine lo decide chi tiene la saletta: tiene una coda sola e manda un messaggio alla volta, «__vo» { n, s, id, v }, non trattenuto (chi
   arriva dopo non sente le voci vecchie). Mai Math.random né l'ora dei telefoni per l'ordine.
   Messaggi: ospite → chi tiene: «__voce» { v } (ripeti), «__vodati» { h, d } (la voce registrata, se richiesta), «__vochi» { h } (mi manca);
   chi tiene → tutti: «__vo», «__vodati» { h, d }; chi tiene → uno: «__vodai» { to, h }. Nel join: vo = il nome della voce.
   La voce registrata viaggia come TESTO coi soli campioni compressi (ADPCM 4 bit, mono, 16.000 al secondo): chi riceve controlla lunghezza,
   lettere ammesse e impronta, poi ne fa solo suono. Niente che si possa eseguire.
   Interruttori: VOCI (tutto), «sg-voci» = "no" (questo telefono non le sente).
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore; if (!cuore) return;
  var el = cuore.el, svuota = cuore.svuota, pillola = cuore.pillola, cifre = cuore.cifre;
  var VOCI = true;
  // id = il nome del file in suoni/voci/; d = quanto dura (secondi)
  var LISTA = [
    { id: "stadio", e: "🏟️", n: "Lo stadio", t: "Entra in campooo!", p: 0, d: 2 },
    { id: "nonna", e: "👵", n: "La nonna", t: "Ma hai mangiato?!", p: 0, d: 1.42 },
    { id: "robot", e: "🤖", n: "Il robot", t: "Umano scarso rilevato.", p: 0, d: 1.84 },
    { id: "capo", e: "😎", n: "Il capo", t: "Zitti tutti, arriva il capo!", p: 500, d: 1.88 },
    { id: "telecronista", e: "🎙️", n: "Il telecronista", t: "Colpo di scena!", p: 500, d: 1.36 },
    { id: "stazione", e: "🚉", n: "La stazione", t: "Ci scusiamo per il ritardo.", p: 1000, d: 2 },
    { id: "pesce", e: "🐟", n: "In pescheria", t: "Pesce frescooo!", p: 1000, d: 1.86 },
    { id: "vicina", e: "🏠", n: "La vicina", t: "Abbassate il volumeee!", p: 1000, d: 2 },
    { id: "applauso", e: "👏", n: "L'applauso", t: "Clap clap e fischio", p: 1500, d: 2 },
    { id: "professore", e: "📚", n: "Il professore", t: "Silenzio… oggi interrogo!", p: 1500, d: 2 },
    { id: "strega", e: "🧙‍♀️", n: "La strega", t: "Adesso piangete… ah ah!", p: 2000, d: 2 },
    { id: "maggiordomo", e: "🤵", n: "Il maggiordomo", t: "È arrivata Sua Eccellenza!", p: 2000, d: 1.88 },
    { id: "ancoratu", e: "🙄", n: "Ancora tu", t: "Nooo! Ancora tu?!", p: 2500, d: 2 },
    { id: "tenore", e: "🎭", n: "Il tenore", t: "Sono quiii!", p: 3000, d: 2 },
    { id: "tromba", e: "🎺", n: "La tromba", t: "Tarataaa… stonata", p: 4000, d: 2 }
  ];
  var DI_PARTENZA = "stadio", NESSUNA = "-", PREZZO_REG = 5000, MAX_S = 3, HZ = 16000;
  var CAMP_MAX = HZ * MAX_S, TESTO_MAX = Math.ceil(CAMP_MAX / 2 / 3) * 4 + 4;   // (3 secondi: 24.000 byte, 32.000 lettere)
  var ASPETTA_TOCCO = 10000, ASPETTA_FILE = 4000, PAUSA_RIPETI = 2000, UNA_SERATA = 12 * 3600 * 1000;
  var PER_ID = {}; LISTA.forEach(function (v) { PER_ID[v.id] = v; });
  function acceso() { return VOCI && window.__voci !== false; }
  function leggi(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function scrivi(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function sento() { return leggi("sg-voci") !== "no"; }
  function avviso(fase, x) { try { window.dispatchEvent(new CustomEvent("sg-voce", { detail: { fase: fase, id: x.id, v: x.v, n: x.n } })); } catch (e) {} }   // (per le prove: il suono si controlla così, non a orecchio)

  // =========================================================
  //  LA MIA VOCE: quella scelta (nel profilo; l'ospite sul telefono, solo le gratis), quelle comprate, quella registrata
  // =========================================================
  function profilo() { try { return (window.SGNube && SGNube.profilo && SGNube.profilo()) || null; } catch (e) { return null; } }
  function dati() { var p = profilo(); return (p && p.voci && typeof p.voci === "object" && p.voci) || {}; }
  function comprate() { var l = dati().mie; return Array.isArray(l) ? l : []; }
  function hoLa(id) { var v = PER_ID[id]; return !!v && (!v.p || comprate().indexOf(id) >= 0); }
  function miaReg() { var d = dati(); return d.reg && regValida(d.reg) ? { h: impronta(d.reg), d: d.reg } : null; }
  function scelta() {
    var s = profilo() ? dati().scelta : null;
    if (s == null) { s = leggi("sg-voce"); if (s !== NESSUNA && !(PER_ID[s] && !PER_ID[s].p)) s = null; }   // (dal telefono: solo le gratis)
    if (s === NESSUNA) return NESSUNA;
    if (s === "reg") return miaReg() ? "reg" : DI_PARTENZA;
    return hoLa(s) ? s : DI_PARTENZA;
  }
  // quello che viaggia: il nome della voce, «r:impronta» per la registrata, "" per nessuna
  function mia() {
    if (!acceso()) return "";
    var s = scelta(); if (s === NESSUNA) return "";
    if (s !== "reg") return s;
    var r = miaReg(); tieniReg(r.h, r.d); return "r:" + r.h;
  }
  function ammessa(v) { return typeof v === "string" && (!!PER_ID[v] || /^r:[0-9a-f]{14}$/.test(v)); }

  // =========================================================
  //  LA VOCE REGISTRATA: da campioni a testo e ritorno (ADPCM IMA, 4 bit a campione)
  // =========================================================
  var PASSI = [7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767];
  var INDICI = [-1, -1, -1, -1, 2, 4, 6, 8];
  function passo(st, c) {   // un campione dal suo codice (0-15): lo stesso conto da una parte e dall'altra
    var p = PASSI[st.i], d = p >> 3;
    if (c & 4) d += p; if (c & 2) d += p >> 1; if (c & 1) d += p >> 2;
    st.v = Math.max(-32768, Math.min(32767, st.v + (c & 8 ? -d : d)));
    st.i = Math.max(0, Math.min(88, st.i + INDICI[c & 7]));
    return st.v;
  }
  function inTesto(x) {   // Float32 → testo
    var st = { v: 0, i: 0 }, n = x.length + (x.length & 1), b = new Uint8Array(n / 2);
    for (var k = 0; k < n; k++) {
      var s = k < x.length ? Math.max(-32768, Math.min(32767, Math.round(x[k] * 32767))) : 0, diff = s - st.v, p = PASSI[st.i], c = 0;
      if (diff < 0) { c = 8; diff = -diff; }
      if (diff >= p) { c |= 4; diff -= p; } p >>= 1;
      if (diff >= p) { c |= 2; diff -= p; } p >>= 1;
      if (diff >= p) c |= 1;
      passo(st, c);
      b[k >> 1] |= k & 1 ? c << 4 : c;
    }
    var t = ""; for (var j = 0; j < b.length; j += 4096) t += String.fromCharCode.apply(null, b.subarray(j, j + 4096));
    return btoa(t);
  }
  function daTesto(d) {   // testo → Float32 (mai più di 3 secondi, mai più forte delle altre)
    var t = atob(d), n = Math.min(CAMP_MAX, t.length * 2), x = new Float32Array(n), st = { v: 0, i: 0 }, q = 0;
    for (var k = 0; k < n; k++) { var b = t.charCodeAt(k >> 1); x[k] = passo(st, k & 1 ? b >> 4 : b & 15) / 32768; q += x[k] * x[k]; }
    var f = forza(x); if (f > 0.23) for (k = 0; k < n; k++) x[k] *= 0.23 / f;
    return x;
  }
  function regValida(d) { return typeof d === "string" && d.length >= 1600 && d.length <= TESTO_MAX && d.length % 4 === 0 && /^[A-Za-z0-9+\/]+={0,2}$/.test(d); }
  function impronta(s) {   // (14 cifre: serve a riconoscerla, non a chiuderla a chiave)
    if (impronta.s === s) return impronta.h;
    var a = 0xdeadbeef, b = 0x41c6ce57;
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    var h = (("00000000" + (b >>> 0).toString(16)).slice(-8) + ("00000000" + (a >>> 0).toString(16)).slice(-8)).slice(-14);
    if (s.length > 1000) { impronta.s = s; impronta.h = h; }
    return h;
  }
  // la forza della parte che si sente (le pause non contano)
  function forza(x) {
    var N = 320, e = []; for (var i = 0; i + N <= x.length; i += N) { var s = 0; for (var k = 0; k < N; k++) s += x[i + k] * x[i + k]; e.push(s / N); }
    if (!e.length) return 0; e.sort(function (a, b) { return b - a; });
    var m = Math.max(1, Math.ceil(e.length * 0.4)), t = 0; for (i = 0; i < m; i++) t += e[i];
    return Math.sqrt(t / m);
  }
  // quello che ha preso il microfono → pronta: 16.000 al secondo, via il silenzio prima e dopo, stessa forza delle altre. null = non si sente niente
  function lavora(x, sr) {
    var r = sr / HZ, n = Math.min(CAMP_MAX, Math.floor(x.length / r)), y = new Float32Array(n), m = 0, i, k;
    for (i = 0; i < n; i++) {
      var a = Math.floor(i * r), b = Math.max(a + 1, Math.floor((i + 1) * r)), s = 0;
      for (k = a; k < b && k < x.length; k++) s += x[k];
      y[i] = s / (b - a); m += y[i];
    }
    m /= n || 1; for (i = 0; i < n; i++) y[i] -= m;
    var N = 320, e = [], max = 0;
    for (i = 0; i + N <= n; i += N) { for (s = 0, k = 0; k < N; k++) s += y[i + k] * y[i + k]; s = Math.sqrt(s / N); e.push(s); if (s > max) max = s; }
    if (max < 0.006) return null;
    var soglia = Math.max(0.004, max * 0.07), p = 0, u = e.length - 1;
    while (p < u && e[p] < soglia) p++; while (u > p && e[u] < soglia) u--;
    y = y.slice(Math.max(0, p * N - 960), Math.min(n, (u + 1) * N + 1920));
    if (y.length < 3200) { var z = new Float32Array(3200); z.set(y); y = z; }
    var f = forza(y) || 1, picco = 0; for (i = 0; i < y.length; i++) picco = Math.max(picco, Math.abs(y[i]));
    var g = Math.min(0.2 / f, 1.5 / (picco || 1), 25), S = 160;
    for (i = 0; i < y.length; i++) {
      var v = y[i] * g, q = Math.abs(v); if (q > 0.7) v = (v < 0 ? -1 : 1) * (0.7 + 0.28 * Math.tanh((q - 0.7) / 0.28));
      y[i] = v * Math.min(1, i / S, (y.length - 1 - i) / S);
    }
    return y;
  }
  // le registrate che conosco: impronta → { d testo, dur secondi } (al massimo 12, via le più vecchie)
  var REG = {}, REG_ORD = [];
  function tieniReg(h, d) {
    if (REG[h]) return REG[h];
    REG[h] = { d: d, dur: Math.min(MAX_S, Math.floor(d.replace(/=+$/, "").length * 3 / 4) * 2 / HZ) }; REG_ORD.push(h);
    if (REG_ORD.length > 12) { var via = REG_ORD.shift(); delete REG[via]; delete BUF["r:" + via]; }
    return REG[h];
  }
  function arrivaReg(m) {   // la voce registrata di un altro: si tiene solo se è davvero quella
    if (!m || typeof m.h !== "string" || !/^[0-9a-f]{14}$/.test(m.h) || !regValida(m.d) || impronta(m.d) !== m.h) return false;
    tieniReg(m.h, m.d); return true;
  }
  function durata(v) { return PER_ID[v] ? PER_ID[v].d : (REG[v.slice(2)] || { dur: MAX_S }).dur; }

  // =========================================================
  //  IL SUONO: i file (o la registrata) pronti da suonare, e la coda di questo telefono: una voce alla volta, mai due insieme
  // =========================================================
  var BUF = {}, FILA = [], SUONA = null, REGISTRO = false, VISTI = {}, FINITA = {};
  function motore() { var c = cuore.audioCtx ? cuore.audioCtx() : null; if (c && c.state === "interrupted") try { c.resume(); } catch (e) {} return c; }
  function prepara(v) {   // → Promise di un pezzo pronto da suonare
    var ctx = motore(); if (!ctx) return Promise.reject(new Error("muto"));
    if (BUF[v]) return BUF[v];
    var P;
    if (PER_ID[v]) P = fetch("suoni/voci/" + v + ".mp3").then(function (r) { if (!r.ok) throw new Error("manca"); return r.arrayBuffer(); })
      .then(function (a) { return new Promise(function (si, no) { var q = ctx.decodeAudioData(a, si, no); if (q && q.catch) q.catch(no); }); });
    else {
      var R = REG[v.slice(2)]; if (!R) return Promise.reject(new Error("manca"));
      P = Promise.resolve().then(function () { return daCampioni(ctx, daTesto(R.d)); });
    }
    BUF[v] = P; P.catch(function () { if (BUF[v] === P) delete BUF[v]; });
    return P;
  }
  function daCampioni(ctx, x) { var b = ctx.createBuffer(1, x.length, HZ); b.getChannelData(0).set(x); return b; }
  function suona(ctx, buf, fine) {
    var s = ctx.createBufferSource(), g = ctx.createGain(), fatto = false, t;
    s.buffer = buf; g.gain.value = 0.9; s.connect(g); g.connect(ctx.destination);
    function via() { if (fatto) return; fatto = true; clearTimeout(t); if (fine) fine(); }
    s.onended = via; t = setTimeout(via, (Math.min(MAX_S, buf.duration || MAX_S) + 0.4) * 1000);
    s.start();
    return function () { try { s.stop(); } catch (e) {} via(); };
  }
  function accoda(x) {
    x.t = Date.now();
    // (in ordine di n: se due messaggi si scambiassero per strada)
    var i = FILA.length; while (i > 0 && FILA[i - 1].s === x.s && FILA[i - 1].n > x.n) i--;
    FILA.splice(i, 0, x); prossima();
  }
  function prossima() {
    if (SUONA || !FILA.length) return;
    var x = SUONA = FILA.shift(), chiuso = false;
    function fine(come) {
      if (chiuso) return; chiuso = true;
      FINITA[x.id] = Date.now(); evidenzia(x, false); avviso(come || "finita", x); SUONA = null; setTimeout(prossima, 180);
    }
    if (!sento() || REGISTRO || document.hidden) {   // (spente su questo telefono, o sto registrando la mia: si vede solo chi parla)
      evidenzia(x, true); avviso("muta", x); return setTimeout(fine, durata(x.v) * 1000);
    }
    aspettaDati(x, function () {
      if (x.v.slice(0, 2) === "r:" && !REG[x.v.slice(2)]) return fine("saltata");
      var scade = setTimeout(function () { fine("saltata"); }, ASPETTA_FILE + ASPETTA_TOCCO + 1000);
      prepara(x.v).then(function (b) {
        sbloccato(x, function (ctx) {
          clearTimeout(scade); if (chiuso) return; if (!ctx) return fine("saltata");
          evidenzia(x, true); avviso("parte", x);
          try { suona(ctx, b, function () { fine(); }); } catch (e) { fine("saltata"); }
        });
      }, function () { clearTimeout(scade); fine("saltata"); });
    });
  }
  // la registrata non è ancora arrivata: la chiedo una volta e aspetto un po', poi si va avanti senza
  function aspettaDati(x, poi) {
    if (x.v.slice(0, 2) !== "r:" || REG[x.v.slice(2)]) return poi();
    var h = x.v.slice(2), da = Date.now(), chiesta = false;
    var t = setInterval(function () {
      if (REG[h] || Date.now() - da > ASPETTA_FILE) { clearInterval(t); return poi(); }
      if (!chiesta && Date.now() - da > 500 && x.SV && !x.SV.host) { chiesta = true; try { x.SV.h.invia({ t: "__vochi", h: h }); } catch (e) {} }
    }, 100);
  }
  // i telefoni suonano solo dopo un tocco sulla pagina: chi è appena entrato da un link e non ha toccato niente legge «Tocca lo schermo…».
  // Dopo 10 secondi dall'arrivo la voce si butta: mai voci in ritardo
  function sbloccato(x, fn) {
    var ctx = motore(); if (!ctx) return fn(null);
    if (ctx.state === "running") return fn(ctx);
    pillola("vocisu", "🔊 Tocca lo schermo per sentire le voci", "blu");
    var t = setInterval(function () {
      var su = ctx.state === "running"; if (!su && Date.now() - x.t < ASPETTA_TOCCO) return;
      clearInterval(t); if (su || !FILA.length) pillola("vocisu", null);
      fn(su ? ctx : null);
    }, 80);
  }
  // ogni tocco mentre si è online (o si arriva da un link) sveglia il suono: così quando entra il prossimo si sente subito
  ["touchend", "pointerup", "click", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, function () {
      if (!acceso() || !sento()) return;
      if (!(cuore.SL && cuore.SL.ultimo) && !cuore.sala && !cuore.salaG && !/(stanza|sala)=/.test(location.hash)) return;
      motore();
    }, true);
  });
  // 🔊 chi parla si vede: il suo gettone si illumina finché la voce suona
  function figuraDi(x) {
    var U = cuore.SL && cuore.SL.ultimo; if (!U || !U.figure || !document.body.contains(U.s)) return null;
    var io = mioId(x.SV) === x.id, nome = x.SV && x.SV.nomi ? x.SV.nomi[x.id === "host" && x.SV.host ? "__io" : x.id] : null, f = null;
    Object.keys(U.figure).forEach(function (k) {
      var g = U.figure[k], p = (g && g.p) || {}; if (f || p.bot) return;
      if (io ? p.tu : (k === x.id && !p.tu) || (nome && p.nome === nome)) f = g;
    });
    return f;
  }
  function evidenzia(x, su) {
    if (su) { var f = figuraDi(x); x.nodi = f ? [f.nodo].concat([].filter.call(document.querySelectorAll(".sf-g"), function (b) { return b._f === f; })) : []; if (x.nodi.length) stile(); }
    (x.nodi || []).forEach(function (n) {
      n.classList.toggle("vo-suona", !!su);
      if (!n.classList.contains("sf-g")) return;
      var s = n.querySelector(".vo-parla");
      if (su && !s) { s = segno("onda"); s.classList.add("vo-parla"); n.appendChild(s); } else if (!su && s) s.parentNode.removeChild(s);
    });
  }

  // =========================================================
  //  CHI TIENE LA SALETTA: la coda di tutti (una sola su questo telefono), un messaggio alla volta
  // =========================================================
  var CODA = [], ORA = null, NUM = 0, SESS = Math.random().toString(36).slice(2, 8), tCoda = null, ULTIMA = {}, RIMANDATE = {};
  function mioId(SV) { return !SV ? null : SV.host ? "host" : SV.h && SV.h.mioId; }
  function serata(SV) { var S = cuore.sala || cuore.salaG; return (S && S.codice && S.codice !== "…" ? S.codice : null) || (SV && SV.codice) || "?"; }
  // chi ha già fatto il suo ingresso stasera (anche dopo una ricarica, o se la saletta passa a me): per id e per nome
  var DETTE = {}; try { DETTE = JSON.parse(leggi("sg-vo-dette") || "{}") || {}; } catch (e) { DETTE = {}; }
  function detta(SV, id) { var D = DETTE[serata(SV)], n = nomeDi(SV, id); return !!(D && Date.now() - D.t < UNA_SERATA && (D.c[id] || (n && D.c["n " + n]))); }
  function segnaDetta(SV, id) {
    var k = serata(SV), D = DETTE[k]; if (!D || !D.c || Date.now() - D.t > UNA_SERATA) D = DETTE[k] = { t: Date.now(), c: {} };
    D.c[id] = 1; var n = nomeDi(SV, id); if (n) D.c["n " + n] = 1;
    var l = Object.keys(DETTE).sort(function (a, b) { return DETTE[b].t - DETTE[a].t; }); l.slice(8).forEach(function (x) { delete DETTE[x]; });
    scrivi("sg-vo-dette", JSON.stringify(DETTE));
  }
  function nomeDi(SV, id) { return SV && SV.nomi ? SV.nomi[id === "host" && SV.host ? "__io" : id] || "" : ""; }
  // si sta giocando: la voce di chi arriva tardi aspetta il ritorno in saletta
  function inPartita(SV) { if (SV.sala) { var S = cuore.sala; return !!(S && S.inGioco && S.fase === "gioco"); } return SV.fase === "gioco"; }
  function entrato(SV, id, v) {
    if (!acceso() || !SV || !SV.host || SV.trova || !ammessa(v) || detta(SV, id)) return;
    segnaDetta(SV, id); inCoda(SV, id, v);
  }
  // «Ripeti voce»: il freno lo tiene chi ospita (non finché la sua è in coda o suona, né nei 2 secondi dopo)
  function ripeti(SV, id, v) {
    if (!acceso() || !SV || !SV.host || SV.trova || !ammessa(v) || inPartita(SV)) return false;
    if ((ORA && ORA.id === id) || CODA.some(function (x) { return x.id === id; }) || Date.now() - (ULTIMA[id] || 0) < PAUSA_RIPETI) return false;
    segnaDetta(SV, id); inCoda(SV, id, v); return true;
  }
  function inCoda(SV, id, v) {
    if (CODA.length > 30) return;
    var x = { SV: SV, id: id, v: v, t: Date.now() };
    if (v.slice(0, 2) === "r:" && !REG[v.slice(2)] && id !== "host") { x.manca = true; try { SV.h.inviaVeloce({ t: "__vodai", to: id, h: v.slice(2) }); } catch (e) {} }
    CODA.push(x); avanti();
  }
  function avanti(ms) { clearTimeout(tCoda); tCoda = setTimeout(giro, ms || 0); }
  function giro() {
    if (ORA) return;
    CODA = CODA.filter(function (x) { return x.SV.h && !x.SV.h._chiusa && !x.SV.trova && (x.id === "host" || x.SV.dentro[x.id]); });   // (chi intanto è uscito: niente)
    var x = CODA[0]; if (!x) return;
    if (inPartita(x.SV)) return avanti(1000);
    if (x.v.slice(0, 2) === "r:" && !REG[x.v.slice(2)]) {   // la registrata sta arrivando: un attimo, poi si salta
      if (!x.da) x.da = Date.now(); if (Date.now() - x.da < ASPETTA_FILE) return avanti(150);
      CODA.shift(); return avanti();
    }
    CODA.shift(); ORA = x;
    var SV = x.SV, m = { t: "__vo", n: ++NUM, s: SESS, id: x.id, v: x.v };
    if (x.v.slice(0, 2) === "r:") mandaReg(SV, x.v.slice(2), false);
    try { SV.h.inviaVeloce(m); } catch (e) {}
    arrivata(SV, m);
    setTimeout(function () { ORA = null; ULTIMA[x.id] = Date.now(); avanti(); }, durata(x.v) * 1000 + 350);
  }
  // la registrata a tutti: una volta per saletta, di nuovo solo se è entrato qualcuno che non l'ha (o se la chiede)
  function mandaReg(SV, h, chiesta) {
    var R = REG[h]; if (!R) return;
    var H = SV.voHa = SV.voHa || {}, ha = H[h] = H[h] || {}, manca = Object.keys(SV.dentro).some(function (id) { return !ha[id]; });
    if (chiesta) { if (Date.now() - (RIMANDATE[h] || 0) < 3000) return; } else if (!manca) return;
    RIMANDATE[h] = Date.now(); Object.keys(SV.dentro).forEach(function (id) { ha[id] = 1; });
    try { SV.h.inviaVeloce({ t: "__vodati", h: h, d: R.d }); } catch (e) {}
  }
  // i messaggi di chi è entrato (rete.js li passa solo se non è stato fatto uscire)
  function daOspite(SV, id, m) {
    if (!acceso() || !SV.dentro[id]) return;
    if (m.t === "__voce") ripeti(SV, id, String(m.v || ""));
    else if (m.t === "__vochi") { var h = String(m.h || ""); if (REG[h] && SV.voHa && SV.voHa[h]) mandaReg(SV, h, true); }
    else if (m.t === "__vodati" && CODA.some(function (x) { return x.id === id && x.manca && x.v === "r:" + m.h; }) && arrivaReg(m)) {
      (SV.voHa = SV.voHa || {})[m.h] = {}; SV.voHa[m.h][id] = 1; avanti();
    }
  }
  // chi apre la saletta: la sua voce appena si vede la saletta (non nelle partite col Bot, che aprono una stanza per chi guarda)
  function apre(SV) {
    if (!acceso()) return;
    var giri = 0, t = setInterval(function () {
      var U = cuore.SL && cuore.SL.ultimo;
      if (++giri > 40 || !SV.h || SV.h._chiusa || SV.trova || detta(SV, "host")) return clearInterval(t);
      if (!U || !U.rete || U.rete._sv !== SV || !U.aperta || !document.body.contains(U.s) || serata(SV) === "…") return;
      clearInterval(t); entrato(SV, "host", mia());
    }, 500);
  }

  // ---- CHI È ENTRATO: i messaggi di chi tiene la saletta ----
  function daHost(SV, m, guarda) {
    if (!acceso() || !SV) return;
    if (m.t === "__vo") { if (!guarda) arrivata(SV, m); }
    else if (m.t === "__vodati") arrivaReg(m);
    else if (m.t === "__vodai" && SV.h && m.to === SV.h.mioId) {
      var r = miaReg(); if (r && r.h === m.h) { tieniReg(r.h, r.d); try { SV.h.invia({ t: "__vodati", h: r.h, d: r.d }); } catch (e) {} }
    }
  }
  function arrivata(SV, m) {   // (uguale su tutti i telefoni, anche quello di chi tiene la saletta)
    var id = String(m.id || "").slice(0, 40), v = String(m.v || ""), n = +m.n || 0, s = String(m.s || "").slice(0, 12), k = s + "|" + n;
    if (!id || !ammessa(v) || VISTI[k]) return;
    VISTI[k] = 1; if (!SV.host) segnaDetta(SV, id);
    if (FILA.length > 12) return;
    accoda({ SV: SV, id: id, v: v, n: n, s: s });
  }

  // =========================================================
  //  IL MENU SUL MIO GETTONE: «Ripeti voce» e «Cambia voce»
  // =========================================================
  var MENU = null, CHIESTA = 0;
  function menuSi(U) { var SV = U && U.rete && U.rete._sv; return !!(acceso() && SV && !SV.trova && (SV.host ? U.aperta : U.statoTit === "dentro")); }
  // (sta sopra a tutta la schermata, non dentro la fila: sotto la testata si taglierebbe; se la pagina scorre si chiude)
  function menuMio(U, ancora, o) {
    var gia = MENU && MENU.ancora === ancora; chiudiMenu(); if (gia || !menuSi(U)) return false;
    stile();
    var SV = U.rete._sv, bR = el("button", { type: "button", class: "vo-ripeti", onclick: function () {
      if (bR.disabled) return; var v = mia(); if (!v) return;
      CHIESTA = Date.now(); FINITA[mioId(SV)] = 0;
      if (SV.host) ripeti(SV, "host", v); else try { SV.h.invia({ t: "__voce", v: v }); } catch (e) {}
      stato();
    } }, [ segno("onda"), el("span", { text: "Ripeti voce" }) ]);
    var bC = el("button", { type: "button", class: "vo-cambia", onclick: function () { chiudiMenu(); shop({ foglio: true, U: U }); } }, [ segno("cambia"), el("span", { text: mia() ? "Cambia voce" : "Scegli una voce" }) ]);
    var m = el("div", { class: "vo-menu", role: "group", "aria-label": "La tua voce" }, [ mia() ? bR : null, bC, el("i", { "aria-hidden": "true" }) ]);
    function stato() {
      var io = mioId(SV), x = (SUONA && SUONA.id === io) || FILA.some(function (y) { return y.id === io; }) || (SV.host && CODA.some(function (y) { return y.id === "host"; }));
      bR.disabled = !!(x || Date.now() - CHIESTA < 1200 || Date.now() - (FINITA[io] || 0) < PAUSA_RIPETI + 400);
    }
    U.s.appendChild(m); stato();
    var rb = U.s.getBoundingClientRect(), ra = ancora.getBoundingClientRect(), W = m.offsetWidth, H = m.offsetHeight, x = Math.max(rb.left + 10, Math.min(rb.right - W - 10, ra.left + ra.width / 2 - W / 2)), giu = !!(o && o.sotto) || ra.top - H - 9 < 4;
    m.style.left = Math.round(x) + "px"; m.style.top = Math.round(giu ? ra.bottom + 9 : ra.top - H - 9) + "px";
    m.classList.toggle("giu", giu); m.querySelector("i").style.left = Math.round(ra.left + ra.width / 2 - x - 6) + "px";
    MENU = { nodo: m, ancora: ancora, t: setInterval(function () { if (!document.body.contains(m) || !ancora.isConnected) return chiudiMenu(); stato(); }, 200),
      fuori: function (e) { if (e.type === "scroll" ? e.target.contains && e.target.contains(ancora) : !m.contains(e.target) && !ancora.contains(e.target)) chiudiMenu(); } };
    document.addEventListener("pointerdown", MENU.fuori, true); document.addEventListener("scroll", MENU.fuori, true);
    return true;
  }
  function chiudiMenu() {
    if (!MENU) return; clearInterval(MENU.t); document.removeEventListener("pointerdown", MENU.fuori, true); document.removeEventListener("scroll", MENU.fuori, true);
    if (MENU.nodo.parentNode) MENU.nodo.parentNode.removeChild(MENU.nodo); MENU = null;
  }

  // =========================================================
  //  LO SHOP: nel Profilo (una pagina) o in saletta (un foglio sopra: non si esce dalla stanza)
  // =========================================================
  var STOP = null;   // (l'assaggio che sta suonando)
  function assaggio(v, campioni, poi) {
    if (STOP) STOP();
    var ctx = motore(), mio = {}; if (!ctx) { if (poi) poi(); return; }
    STOP = function () { mio.via = true; if (mio.ferma) mio.ferma(); STOP = null; };
    (campioni ? Promise.resolve(daCampioni(ctx, campioni)) : prepara(v)).then(function (b) {
      if (mio.via) { if (poi) poi(); return; }
      avviso("assaggio", { id: "io", v: v || "nuova" });
      mio.ferma = suona(ctx, b, function () { if (poi) poi(); });
    }, function () { if (poi) poi(); pillola("voci", "📶 La voce non si è scaricata: riprova", "grigia", 2500); });
  }
  function monete() { var p = profilo(); return p ? +p.coins || 0 : 0; }
  function soldi(n) { return el("span", { class: "vo-m" }, [ el("span", { class: "emo", "data-e": "🪙", text: "🪙" }), " " + cifre(n) ]); }

  function shop(o) {
    o = o || {}; stile();
    var F = null, carte = {};
    // una vista: nella pagina è una schermata nuova, nel foglio si cambia solo il contenuto
    function vista(titolo, indietro) {
      if (!o.foglio) {
        var s = cuore.schermata({ titolo: titolo, indietro: indietro }); s.classList.add("vo-schermo");
        return { c: s._contenuto, p: s._piede, su: function () { cuore.mostra(s); } };
      }
      if (!F) {
        F = { tit: el("h1"), ind: el("button", { type: "button", class: "btn btn-fantasma btn-piccolo", text: "‹", "aria-label": "Indietro" }), c: el("div", { class: "contenuto" }), p: el("div", { class: "piede" }) };
        F.n = el("div", { class: "vo-foglio oro", role: "dialog", "aria-label": "Voci d'ingresso" }, [ el("div", { class: "vo-fg" }, [
          el("div", { class: "testa" }, [ F.ind, F.tit, el("button", { type: "button", class: "btn btn-fantasma btn-piccolo vo-x", text: "✕", "aria-label": "Chiudi", onclick: chiudi }) ]), F.c, F.p ]) ]);
        document.body.appendChild(F.n);
        F.t = setInterval(function () { if (!document.body.contains(o.U.s) || document.querySelector(".sl-via")) chiudi(); }, 300);   // (la partita comincia: il foglio se ne va)
      }
      F.tit.textContent = titolo; F.ind.hidden = !indietro || indietro === chiudi; F.ind.onclick = indietro; svuota(F.c); svuota(F.p); F.c.scrollTop = 0;
      return { c: F.c, p: F.p, su: function () { try { if (window.SGStile && SGStile.marca) SGStile.marca(F.n); } catch (e) {} } };
    }
    function chiudi() { if (STOP) STOP(); if (F) { clearInterval(F.t); if (F.n.parentNode) F.n.parentNode.removeChild(F.n); F = null; } }
    var esci = o.foglio ? chiudi : function () { if (STOP) STOP(); (o.indietro || cuore.schermataHome)(); };

    // ---- la lista ----
    function lista() {
      var V = vista("Voci d'ingresso", esci), sal = el("span", { class: "vo-soldi" }), box = el("div", { class: "vo-pag" });
      carte = {};
      var sw = el("button", { type: "button", class: "vo-sw", role: "switch", "aria-label": "Senti le voci su questo telefono", onclick: function () { scrivi("sg-voci", sento() ? "no" : "si"); aggiorna(); } }, [ el("i") ]);
      box.appendChild(el("div", { class: "vo-testa" }, [ el("span", { text: "Si sente su tutti i telefoni quando entri in saletta." }), profilo() ? sal : null ]));
      box.appendChild(el("div", { class: "vo-riga" }, [ el("span", { text: "Senti le voci su questo telefono" }), sw ]));
      var mR = el("div", { class: "vo-mia" }); box.appendChild(mR);
      var gri = el("div", { class: "vo-gri" }); box.appendChild(gri);
      LISTA.forEach(function (v) { gri.appendChild(carta(v)); });
      var ness = el("button", { type: "button", class: "vo-nes", onclick: function () { scegli(NESSUNA); } }); box.appendChild(ness);
      V.c.appendChild(box);
      function aggiorna() {
        var s = scelta(), r = miaReg();
        svuota(sal); sal.appendChild(soldi(monete()));
        sw.setAttribute("aria-checked", sento() ? "true" : "false");
        ness.textContent = s === NESSUNA ? "✓ Entri senza voce" : "Entra senza voce"; ness.classList.toggle("su", s === NESSUNA);
        LISTA.forEach(function (v) {
          var c = carte[v.id], st = s === v.id ? "s" : hoLa(v.id) ? "u" : "m"; if (c.st === st) return; c.st = st;
          c.n.classList.toggle("su", st === "s"); c.b.className = "vo-p " + st; svuota(c.b);
          c.b.appendChild(st === "m" ? soldi(v.p) : document.createTextNode(st === "s" ? "✓ La tua" : "Usa"));
          c.b.setAttribute("aria-label", st === "m" ? "Compra " + v.n + ", " + cifre(v.p) + " Speed Coins" : st === "s" ? v.n + ": è la tua" : "Usa " + v.n);
        });
        // la registrata: finché non c'è un invito, poi la sua carta e «un'altra»
        var k = (r ? r.h : "") + "|" + (s === "reg"); if (mR._k === k) return; mR._k = k; svuota(mR); mR.classList.toggle("su", s === "reg");
        mR.appendChild(el("span", { class: "vo-t" }, [ segno("mic") ]));
        if (!r) {
          mR.appendChild(el("div", {}, [ el("b", { text: "Registra la tua voce" }), el("small", { text: "Provi gratis, paghi solo quando la confermi" }) ]));
          mR.appendChild(el("button", { type: "button", class: "vo-p m vo-registra", "aria-label": "Registra la tua voce, " + cifre(PREZZO_REG) + " Speed Coins quando la confermi", onclick: function () { apriReg(); } }, [ soldi(PREZZO_REG) ]));
        } else {
          mR.appendChild(el("div", {}, [ el("b", { text: "La tua voce" }), el("span", { class: "vo-due2" }, [
            tastoSenti("r:" + r.h, function () { tieniReg(r.h, r.d); }),
            el("button", { type: "button", class: "a vo-registra", onclick: function () { apriReg(); } }, [ "Rifai · ", soldi(PREZZO_REG) ]) ]) ]));
          mR.appendChild(el("button", { type: "button", class: "vo-p " + (s === "reg" ? "s" : "u"), text: s === "reg" ? "✓ La tua" : "Usa", onclick: function () { scegli("reg"); } }));
        }
      }
      function scegli(id) {
        if (scelta() === id) return;
        if (id === NESSUNA || (PER_ID[id] && !PER_ID[id].p) || !profilo()) scrivi("sg-voce", id);
        if (profilo() && SGNube.scegliVoce) SGNube.scegliVoce(id);
        aggiorna();
      }
      function carta(v) {
        var b = el("button", { type: "button", onclick: function () {
          if (hoLa(v.id)) { scegli(v.id); return; }
          compra(v, function () { aggiorna(); });
        } });
        var senti = tastoSenti(v.id);
        var n = el("div", { class: "vo-c", onclick: function (e) { if (!e.target.closest("button")) senti.click(); } }, [
          el("div", { class: "vo-r" }, [ el("span", { class: "vo-e", text: v.e }), el("div", {}, [ el("b", { text: v.n }), el("small", { text: v.t }) ]) ]),
          el("div", { class: "vo-g" }, [ senti, b ]) ]);
        carte[v.id] = { n: n, b: b, st: null }; return n;
      }
      function apriReg() { if (serveProfilo("Per registrare la tua voce")) return; registraVista(lista); }
      aggiorna(); V.su();
    }
    function tastoSenti(v, prima) {
      var b = el("button", { type: "button", class: "a vo-senti", onclick: function () {
        if (b.classList.contains("va")) { if (STOP) STOP(); return; }
        if (prima) prima(); b.classList.add("va"); assaggio(v, null, function () { b.classList.remove("va"); });
      } }, [ segno("via"), " Senti" ]);
      return b;
    }
    // da ospite si usano le gratis; per comprare o registrare serve il profilo (così la voce comprata non si perde col telefono)
    function serveProfilo(cosa) {
      if (profilo()) return false;
      if (o.foglio || !cuore.salvaOspite) { pillola("voci", "💾 " + cosa + " salva prima il tuo profilo (dal Profilo)", "blu", 3500); return true; }
      cuore.chiediScelta(cosa + " salva il tuo profilo", "Ci vuole un attimo: basta una password. Così le voci e le Speed Coins restano tue anche su un altro telefono.", [
        { testo: "Salva il profilo", classe: "btn-primario", fn: function () { cuore.salvaOspite(function () { shop(o); }, function () { shop(o); }); } } ], "Non ora");
      return true;
    }
    var compro = false;
    function compra(v, poi) {
      if (compro || serveProfilo("Per comprare una voce")) return;
      var ho = monete();
      if (ho < v.p) { pillola("voci", "🪙 Ti mancano " + cifre(v.p - ho) + " Speed Coins per «" + v.n + "»", "grigia", 3000); return; }
      cuore.chiediScelta("Compri «" + v.n + "»?", "Costa " + cifre(v.p) + " Speed Coins, te ne restano " + cifre(ho - v.p) + ". La voce resta tua per sempre.", [
        { testo: "Compra per 🪙 " + cifre(v.p), classe: "btn-primario", fn: function () {
          if (compro) return; compro = true;
          SGNube.pagaVoce({ id: v.id, prezzo: v.p }).then(function () { compro = false; pillola("voci", "🔊 «" + v.n + "» è tua: si sente da adesso", "verde", 2600); poi(); },
            function (e) { compro = false; noPagato(e); poi(); });
        } } ], "Non ora");
    }
    function noPagato(e) {
      pillola("voci", e && e.message === "pochi" ? "🪙 Non hai abbastanza Speed Coins" : "📶 Non sono riuscito a salvare: riprova. Non paghi due volte", "grigia", 3500);
    }

    // ---- la registrazione: si prova gratis quante volte si vuole, si paga solo toccando «Usa questa voce» ----
    function registraVista(torna) {
      if (STOP) STOP();
      var R = null, V = vista("La tua voce", function () { ferma(); torna(); }), box = el("div", { class: "vo-reg" });
      var arco = el("span", { class: "vo-giro", html: "<svg viewBox='0 0 150 150' aria-hidden='true'><circle cx='75' cy='75' r='68'/><circle class='g' cx='75' cy='75' r='68' stroke-dasharray='427.3' stroke-dashoffset='427.3'/></svg>" }), g = arco.querySelector(".g");
      var bD = el("button", { type: "button", class: "vo-d" }), ond = el("div", { class: "vo-ond", "aria-hidden": "true" }), tit = el("b", { class: "t", "aria-live": "polite" }), nota = el("p"), due = el("div", { class: "vo-due" });
      var barre = []; for (var i = 0; i < 28; i++) { var b = el("i"); barre.push(b); ond.appendChild(b); }
      box.appendChild(el("div", { class: "vo-cer" }, [ arco, bD ])); [ond, tit, nota, due].forEach(function (n) { box.appendChild(n); }); V.c.appendChild(box);
      function viva() { return document.body.contains(box); }
      function ferma() { if (R) { var r = R; R = null; r.annulla(); } if (STOP) STOP(); }
      function disegna(ico, t, n) { svuota(bD); bD.appendChild(segno(ico)); tit.textContent = t; nota.textContent = n; }
      function gira(q) { g.setAttribute("stroke-dashoffset", (427.3 * (1 - q)).toFixed(1)); }
      function piatte() { barre.forEach(function (b) { b.style.height = "6px"; b.className = "no"; }); }
      function pronta() {
        svuota(V.p); svuota(due); gira(0); piatte(); bD.setAttribute("aria-label", "Registra");
        disegna("mic", "Tocca e parla", "Al massimo 3 secondi. Provi gratis quante volte vuoi: paghi solo se la confermi."); bD.onclick = via;
      }
      function via() {
        if (R) return; if (STOP) STOP(); svuota(V.p); svuota(due); piatte();
        disegna("mic", "Un attimo…", "Se il telefono te lo chiede, permetti il microfono."); bD.onclick = null;
        R = microfono({ viva: viva,
          parte: function () { bD.setAttribute("aria-label", "Ferma"); bD.onclick = function () { if (R) R.finisci(); }; disegna("mic", "Parla!", "Tocca il microfono per fermarti prima. A 3 secondi si ferma da sola."); },
          passa: function (s, f) { gira(s / MAX_S); tit.textContent = "Parla! " + s.toFixed(1).replace(".", ",") + " di 3 secondi"; var j = Math.min(27, Math.floor(s / MAX_S * 28)); barre[j].style.height = Math.round(6 + Math.min(1, f * 5) * 46) + "px"; barre[j].className = ""; },
          fine: function (x, sr) { R = null; if (!viva()) return; var y = lavora(x, sr); if (!y) return male("Non ho sentito niente", "Riprova parlando più vicino al microfono."); riascolta(y); },
          errore: function (perche) {
            R = null; if (!viva()) return;
            if (perche === "no") male("Il microfono è bloccato", "Permettilo dalle impostazioni del browser per questo sito, poi riprova.");
            else male("Qui il microfono non si può usare", "Se sei dentro TikTok o Instagram, apri Revel House nel tuo browser (Chrome o Safari) e riprova.");
          } });
      }
      function male(t, n) { gira(0); piatte(); disegna("mic", t, n); bD.setAttribute("aria-label", "Riprova"); bD.onclick = via; }
      function riascolta(y) {
        var d = inTesto(y), h = impronta(d), sente = daTesto(d), passoB = Math.floor(y.length / 28) || 1;   // (si riascolta quella che sentiranno gli altri, già compressa)
        gira(1); barre.forEach(function (b, i) { var m = 0; for (var k = i * passoB; k < (i + 1) * passoB; k++) m = Math.max(m, Math.abs(y[k] || 0)); b.style.height = Math.round(6 + Math.min(1, m) * 46) + "px"; b.className = ""; });
        disegna("via", "Ecco come ti sentono", "Rifalla quante volte vuoi. " + (miaReg() ? "Prende il posto di quella che hai adesso." : "Dopo potrai sempre cambiarla, pagando di nuovo."));
        bD.setAttribute("aria-label", "Riascolta"); bD.onclick = function () { assaggio(null, sente); };
        svuota(due); due.appendChild(el("button", { type: "button", class: "btn btn-fantasma", onclick: bD.onclick }, [ segno("via"), "Riascolta" ])); due.appendChild(el("button", { type: "button", class: "btn btn-fantasma vo-rifai", onclick: via }, [ segno("rifai"), "Rifai" ]));
        svuota(V.p);
        var ho = monete(), ok = ho >= PREZZO_REG, avv = el("p", { class: "vo-man" }, [ "Hai ", soldi(ho), " · la sentono gli amici della saletta" ]), bU = el("button", { type: "button", class: "btn btn-primario vo-conferma" }, ok ? [ "Usa questa voce · ", soldi(PREZZO_REG) ] : [ "Ti mancano ", soldi(PREZZO_REG - ho) ]);
        if (!ok) bU.disabled = true;
        bU.onclick = function () {
          if (bU.disabled) return; bU.disabled = true; if (STOP) STOP(); [].forEach.call(due.children, function (b) { b.disabled = true; }); tit.textContent = "La salvo…";
          SGNube.pagaVoce({ reg: d, regK: h, prezzo: PREZZO_REG }).then(function () { tieniReg(h, d); pillola("voci", "🎙️ Fatto: da adesso entri con la tua voce", "verde", 2600); if (viva()) torna(); },
            function (e) { noPagato(e); if (!viva()) return; tit.textContent = "Ecco come ti sentono"; [].forEach.call(due.children, function (b) { b.disabled = false; }); bU.disabled = e && e.message === "pochi"; });
        };
        V.p.appendChild(avv); V.p.appendChild(bU);
        try { if (window.SGStile && SGStile.marca && F) SGStile.marca(F.n); } catch (e) {}
      }
      pronta(); V.su();
    }
    lista();
    return { chiudi: chiudi };
  }

  // 🎙️ il microfono: si chiede il permesso solo al tocco, si contano i campioni (non l'orologio) e a 3 secondi si chiude da solo
  function microfono(su) {
    var fatto = false, pezzi = [], tot = 0, stream = null, sp = null, src = null, muto = null, sr = 0, tFermo = null;
    function spegni() {
      fatto = true; REGISTRO = false; clearTimeout(tFermo);
      try { if (sp) { sp.onaudioprocess = null; sp.disconnect(); } if (src) src.disconnect(); if (muto) muto.disconnect(); } catch (e) {}
      if (stream) stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
      document.removeEventListener("visibilitychange", nascosta);
    }
    function errore(p) { if (fatto) return; spegni(); su.errore(p); }
    function finisci() {
      if (fatto) return; if (!tot) return errore("manca"); spegni();
      var x = new Float32Array(tot), k = 0; pezzi.forEach(function (p) { x.set(p, k); k += p.length; }); su.fine(x, sr);
    }
    function nascosta() { if (document.hidden && !fatto) { if (tot > sr * 0.3) finisci(); else errore("manca"); } }
    var md = navigator.mediaDevices, ctx = motore();
    if (!md || !md.getUserMedia || !ctx || !ctx.createMediaStreamSource || !ctx.createScriptProcessor) { setTimeout(function () { errore("manca"); }, 0); }
    else md.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (s) {
      stream = s; if (fatto || !su.viva()) return spegni();
      try {
        ctx = motore(); sr = ctx.sampleRate; REGISTRO = true;
        src = ctx.createMediaStreamSource(s); sp = ctx.createScriptProcessor(2048, 1, 1); muto = ctx.createGain(); muto.gain.value = 0;
        var max = Math.floor(sr * MAX_S);
        sp.onaudioprocess = function (e) {
          if (fatto) return; if (!su.viva()) return spegni();
          var c = e.inputBuffer.getChannelData(0), n = Math.min(c.length, max - tot), q = 0; pezzi.push(new Float32Array(c.subarray(0, n))); tot += n;
          for (var i = 0; i < n; i++) q += c[i] * c[i];
          su.passa(tot / sr, Math.sqrt(q / (n || 1))); if (tot >= max) finisci();
        };
        src.connect(sp); sp.connect(muto); muto.connect(ctx.destination);
        document.addEventListener("visibilitychange", nascosta);
        tFermo = setTimeout(function () { if (!tot) errore("manca"); }, 4000);
        su.parte();
      } catch (e) { errore("manca"); }
    }, function (e) { errore(e && /NotAllowed|Permission|Security/.test(e.name || "") ? "no" : "manca"); });
    return { finisci: finisci, annulla: function () { if (!fatto) spegni(); } };
  }

  // la riga nel Profilo (sotto il gettone, anche per l'ospite)
  function rigaProfilo(torna) {
    if (!acceso()) return null; stile();
    var s = scelta(), v = PER_ID[s];
    return el("button", { class: "st-tasto st-voci", onclick: function () { shop({ indietro: torna }); } }, [
      el("span", { class: "st-tasto-ico" }, [ segno("onda") ]),
      el("span", { class: "st-tasto-testo" }, [ el("b", { text: "Voci d'ingresso" }), el("small", { text: v ? "Entri in saletta con «" + v.n + "»" : s === "reg" ? "Entri in saletta con la tua voce" : "Si sente quando entri in saletta" }) ]),
      el("span", { class: "st-tasto-va", text: "›" }) ]);
  }

  // ---- i segni a linea e lo stile (stanno qui: servono solo alle voci) ----
  var SEGNO = {
    onda: "<path d='M4 9.5v5h3.5l4.5 4v-13l-4.5 4z'/><path d='M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11'/>",
    mic: "<rect x='9' y='3.5' width='6' height='11' rx='3'/><path d='M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3'/>",
    via: "<path d='M8 5.5v13l10.5-6.5z'/>", cambia: "<path d='M4 8h13l-3.5-3.5M20 16H7l3.5 3.5'/>", rifai: "<path d='M5 12a7 7 0 1 0 2.2-5.1M5 4.5v4h4'/>"
  };
  function segno(k) { var s = el("span", { class: "vo-l", "aria-hidden": "true" }); s.innerHTML = "<svg viewBox='0 0 24 24'>" + SEGNO[k] + "</svg>"; return s; }
  function stile() {
    if (document.getElementById("vo-stile")) return;
    var st = document.createElement("style"); st.id = "vo-stile";
    st.textContent = [
      ".vo-l{ display:inline-block; width:1.15em; height:1.15em; flex:none; vertical-align:-.2em; line-height:0; }",
      ".vo-l svg{ width:100%; height:100%; display:block; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }",
      ".oro .st-voci .st-tasto-ico{ color:var(--o-oro); line-height:0; }",
      ".vo-pag{ display:flex; flex-direction:column; gap:9px; }",
      ".vo-testa, .vo-riga{ display:flex; align-items:center; justify-content:space-between; gap:12px; font-size:.84rem; line-height:1.3; color:var(--o-tenue); }",
      ".vo-riga{ color:var(--o-testo); min-height:40px; }",
      ".vo-m{ white-space:nowrap; } .vo-m .emo, .vo-m .emo-moneta{ --ic:var(--n-monete); color:var(--n-monete); }",
      ".vo-soldi{ flex:none; font-weight:700; font-size:.95rem; color:var(--n-monete); }",
      ".vo-sw{ flex:none; position:relative; width:48px; height:28px; border:0; border-radius:99px; padding:0; background:rgba(255,255,255,.16); transition:background .2s; cursor:pointer; }",
      ".vo-sw::after{ content:''; position:absolute; inset:-8px; }",
      ".vo-sw i{ position:absolute; top:3px; left:3px; width:22px; height:22px; border-radius:50%; background:#fff; transition:transform .2s; }",
      ".vo-sw[aria-checked=true]{ background:var(--n-lampone); } .vo-sw[aria-checked=true] i{ transform:translateX(20px); }",
      ".vo-mia{ display:flex; align-items:center; gap:11px; padding:10px 12px; border-radius:16px; background:var(--o-crema); box-shadow:inset 0 0 0 1px rgba(224,34,90,.45); }",
      ".vo-mia.su{ box-shadow:inset 0 0 0 1.5px var(--o-oro); }",
      ".vo-mia > .vo-t{ flex:none; width:38px; height:38px; border-radius:50%; display:grid; place-items:center; background:rgba(255,79,134,.14); color:var(--o-oro); font-size:1.15rem; }",
      ".vo-mia > div{ flex:1; min-width:0; }",
      ".vo-mia b, .vo-c b{ display:block; font-size:.88rem; line-height:1.2; color:var(--o-testo); }",
      ".vo-mia small, .vo-c small{ display:block; margin-top:1px; font-size:.72rem; line-height:1.25; color:var(--o-tenue); }",
      ".vo-due2{ display:flex; flex-wrap:wrap; gap:0 14px; }",
      ".vo-gri{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }",
      ".vo-c{ display:flex; flex-direction:column; gap:4px; min-width:0; padding:9px 10px 7px; border-radius:14px; background:var(--o-carta); box-shadow:inset 0 0 0 1px var(--o-filo); cursor:pointer; }",
      ".vo-c.su{ background:var(--o-carta-viva); box-shadow:inset 0 0 0 1.5px var(--o-oro); }",
      ".vo-r{ display:flex; gap:8px; align-items:center; min-width:0; } .vo-r > div{ min-width:0; flex:1; }",
      ".vo-e{ flex:none; width:1.5em; font-size:1.35rem; text-align:center; }",
      ".vo-g{ margin-top:auto; display:flex; align-items:center; justify-content:space-between; }",
      ".vo-pag button.a{ display:inline-flex; gap:4px; align-items:center; min-height:36px; padding:0 6px 0 0; border:0; background:none; font:inherit; font-size:.76rem; font-weight:700; color:var(--o-oro-testo); cursor:pointer; }",
      ".vo-pag button.a.va{ opacity:.55; }",
      ".vo-pag button.vo-p{ flex:none; min-height:32px; padding:0 11px; border:0; border-radius:99px; background:rgba(255,255,255,.08); font:inherit; font-size:.78rem; font-weight:700; white-space:nowrap; color:var(--o-testo); cursor:pointer; }",
      ".vo-pag button.vo-p.m{ color:var(--n-monete); } .vo-pag button.vo-p.s{ background:var(--o-verde-tenue); color:var(--o-verde); cursor:default; }",
      ".vo-pag button.vo-nes{ align-self:center; min-height:44px; padding:0 14px; border:0; background:none; font:inherit; font-size:.84rem; font-weight:600; color:var(--o-tenue); cursor:pointer; } .vo-pag button.vo-nes.su{ color:var(--o-verde); }",
      // la registrazione
      ".vo-reg{ display:flex; flex-direction:column; align-items:center; justify-content:center; gap:16px; min-height:min(430px, 62vh); text-align:center; }",
      ".vo-reg p{ margin:0; max-width:280px; font-size:.88rem; line-height:1.4; color:var(--o-tenue); } .vo-reg b.t{ font-size:1.1rem; color:var(--o-testo); font-variant-numeric:tabular-nums; }",
      ".vo-cer{ position:relative; width:150px; height:150px; display:grid; place-items:center; }",
      ".vo-giro{ position:absolute; inset:0; transform:rotate(-90deg); } .vo-giro svg{ display:block; width:100%; height:100%; fill:none; stroke-width:6; stroke-linecap:round; } .vo-giro circle{ stroke:rgba(255,255,255,.1); } .vo-giro .g{ stroke:var(--o-oro); }",
      ".oro .vo-reg .vo-d{ position:relative; width:112px; height:112px; border:0; border-radius:50%; display:grid; place-items:center; background:var(--o-tasto); color:#fff; font-size:2.4rem; cursor:pointer; }",
      ".vo-ond{ display:flex; align-items:center; gap:3px; height:54px; } .vo-ond i{ width:4px; height:6px; border-radius:3px; background:var(--o-oro); } .vo-ond i.no{ background:rgba(255,255,255,.16); }",
      ".vo-due{ display:flex; gap:10px; min-height:48px; } .vo-due .btn{ display:flex; gap:7px; align-items:center; width:auto; }",
      ".piede .vo-man{ margin:0 0 8px; text-align:center; font-size:.84rem; color:var(--o-tenue); }",
      // il foglio sopra la saletta
      ".vo-foglio{ position:fixed; inset:0; z-index:400; display:flex; justify-content:center; background:rgba(6,9,24,.72); }",
      ".vo-fg{ display:flex; flex-direction:column; width:100%; max-width:600px; height:var(--alt, 100dvh); box-sizing:border-box; padding:calc(12px + env(safe-area-inset-top)) 16px calc(12px + env(safe-area-inset-bottom)); background:var(--o-carta-piena); }",
      ".vo-fg > .testa{ flex:none; } .vo-fg > .testa h1{ flex:1; min-width:0; } .vo-fg > .testa [hidden]{ display:none; }",
      ".vo-fg > .contenuto{ flex:1 1 0; min-height:0; overflow-y:auto; overscroll-behavior:contain; } .vo-fg > .piede{ flex:none; } .vo-fg > .piede:empty{ display:none; }",
      // il menu sul mio gettone e chi parla
      ".vo-menu{ position:fixed; z-index:60; display:flex; gap:6px; padding:6px; border-radius:14px; background:var(--o-carta-piena); border:1px solid rgba(255,255,255,.14); box-shadow:0 12px 30px rgba(0,0,0,.6); }",
      ".vo-menu button{ display:flex; align-items:center; gap:7px; min-height:44px; padding:0 13px; border:0; border-radius:10px; background:rgba(255,255,255,.07); font:inherit; font-size:.86rem; font-weight:700; white-space:nowrap; color:var(--o-testo); cursor:pointer; }",
      ".vo-menu button:disabled{ opacity:.45; } .vo-menu .vo-l{ color:var(--o-oro); }",
      ".vo-menu i{ position:absolute; bottom:-6px; width:11px; height:11px; transform:rotate(45deg); background:var(--o-carta-piena); border:solid rgba(255,255,255,.14); border-width:0 1px 1px 0; } .vo-menu.giu i{ bottom:auto; top:-6px; border-width:1px 0 0 1px; }",
      ".sf-g .vo-parla{ position:absolute; top:-3px; right:0; width:19px; height:19px; padding:3px; box-sizing:border-box; border-radius:50%; background:var(--n-lampone); color:#fff; box-shadow:0 0 0 2px #0c1024; z-index:2; }",
      ".sf-g.vo-suona .pp-disco{ border-radius:50%; box-shadow:0 0 0 2px #0c1024, 0 0 0 4px var(--o-oro), 0 0 14px 4px rgba(255,79,134,.55); }",
      ".sl-av.vo-suona::after{ content:''; position:absolute; left:50%; top:50%; width:104%; aspect-ratio:1; transform:translate(-50%, -50%); border-radius:50%; pointer-events:none; background:radial-gradient(closest-side, rgba(255,79,134,0) 66%, rgba(255,79,134,.7) 72%, rgba(255,79,134,0)); }"
    ].join("\n");
    document.head.appendChild(st);
  }

  // ---- al cuore ----
  cuore.voci = { LISTA: LISTA, PREZZO_REG: PREZZO_REG, acceso: acceso, mia: mia, scelta: scelta, entrato: entrato, apre: apre, daOspite: daOspite, daHost: daHost, menuMio: menuMio, chiudiMenu: chiudiMenu,
    shop: shop, rigaProfilo: rigaProfilo, _lavora: lavora, _inTesto: inTesto, _daTesto: daTesto, _valida: arrivaReg, _impronta: impronta };
})();
