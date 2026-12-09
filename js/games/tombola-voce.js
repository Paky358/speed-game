/* =========================================================
   🎙️ LA VOCE DELLA TOMBOLA (5 dic 2026, il proprietario tramite il Cervello: «preparami la scheda di ogni numero, visto in grande,
   sennò nonno si lamenta, e sotto abbastanza in grande e comodo da leggere che smorfia è quel numero, e sotto i tasti registra, rifai…»).
   Solo IL PAPPONE (dal profilo, come le facce dei calciatori, o dal cartellone). Una scheda per numero (1-90) più i 6 premi:
   - il numero enorme, sotto il modo di dire in napoletano grande e l'italiano più piccolo;
   - 🔴 Registra → il nonno dice il numero → «➡️ Ora il modo di dire» → lo dice → «⏹ Fatto». Numero e modo di dire si salvano
     SEPARATI (n12, d12): con le altre smorfie, o «Niente», il cartellone fa sentire solo il numero. I premi (p-ambo…) un pezzo solo;
   - a ogni salvataggio: via i silenzi all'inizio e alla fine, volume uguale per tutti (−19 dB), 22.050 Hz mono; si risente subito;
     «↻ Rifai» butta quella e ricomincia;
   - le voci restano SUL TELEFONO (IndexedDB «sg-tombola-voce»): il cartellone di questo telefono le usa subito;
     «📤 Manda al computer» fa UN file .wav con tutte (e l'elenco dentro, nel pezzo «sgvt»): su WhatsApp a sé stessi o su Drive.
     Sul PC D:/SG-tombola-prove/voce/importa.mjs lo trasforma nei file del sito (suoni/tombola/nonno/*.mp3 + data/tombola-nonno.js).
   Il microfono resta aperto finché lo strumento è aperto (su iPhone chiederlo a ogni numero lo farebbe richiedere ogni volta),
   si chiude uscendo o dopo 2 minuti senza registrare. Niente Firebase: niente da cambiare nelle regole.
   ========================================================= */
(function () {
  "use strict";

  var SR = 22050;                 // le voci si salvano a 22.050 Hz, mono, 16 bit
  var PROVA = window.__TV_PROVA || {};   // (solo per le prove: db = un cassetto suo, sempre = anche senza IL PAPPONE, scarica, ultima)
  var DBN = PROVA.db || "sg-tombola-voce", ST = "clip";
  var K_MANDATO = "sg-tombola-voce-mandato";
  var PRE = 0.35;                 // secondi tenuti da prima del tocco su «Registra» (se il nonno parte un attimo prima)
  var MAX_REC = 20;               // dopo 20 s la registrazione si chiude da sola
  var CHIUDI_MIC = 120000;        // il microfono si chiude dopo 2 minuti senza registrare
  var LIV = -19;                  // il volume di tutte le voci (dB, sulla parte parlata)
  var PREMI = [["ambo", "Ambo!"], ["terno", "Terno!"], ["quaterna", "Quaterna!"], ["cinquina", "Cinquina!"], ["tombola", "Tombola!"], ["tombolino", "Tombolino!"]];

  function puo() { try { return !!(window.SGCuore && SGCuore.eProprietario && SGCuore.eProprietario()) || !!PROVA.sempre; } catch (e) { return false; } }
  function dueC(n) { return n < 10 ? "0" + n : String(n); }
  function leggiL(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function scriviL(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p || 25); } catch (e) {} }
  function nd(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function sec(x) { return (Math.round(x * 10) / 10).toFixed(1).replace(".", ",") + " s"; }

  // ---------------------------------------------------------
  //  LE SCHEDE: 1-90 e i premi. k = "n12" (il numero), "d12" (il modo di dire), "p-ambo"
  // ---------------------------------------------------------
  function napoletana() { var l = window.SG_TOMBOLA_SMORFIE || []; for (var i = 0; i < l.length; i++) if (l[i] && l[i].id === "napoletana") return l[i]; return null; }
  var SCHEDE = (function () { var l = []; for (var n = 1; n <= 90; n++) l.push({ n: n }); PREMI.forEach(function (p) { l.push({ p: p[0], t: p[1] }); }); return l; })();
  function chiaviDi(s) { return s.p ? ["p-" + s.p] : ["n" + dueC(s.n), "d" + dueC(s.n)]; }
  function detto(n) { var c = napoletana(), e = c && c.n[n]; return e ? { nap: e[0], ita: e[1] } : { nap: "", ita: "" }; }

  // ---------------------------------------------------------
  //  IL CASSETTO SUL TELEFONO (IndexedDB): { pcm: ArrayBuffer Int16, sr, t, ms }
  // ---------------------------------------------------------
  var dbP = null, INDICE = null, indiceP = null, ROTTO = false;   // ROTTO: qui il cassetto non si apre (navigazione privata…)
  function db() {
    if (dbP) return dbP;
    var mio = dbP = new Promise(function (ok, ko) {
      if (!window.indexedDB) return ko(new Error("noidb"));
      var r = indexedDB.open(DBN, 1);
      r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains(ST)) r.result.createObjectStore(ST); };
      r.onsuccess = function () { var d = r.result; d.onclose = d.onversionchange = function () { try { d.close(); } catch (e) {} if (dbP === mio) dbP = null; }; ok(d); };
      r.onerror = function () { dbP = null; ko(r.error); };
      r.onblocked = function () { dbP = null; ko(new Error("bloccato")); };
    });
    return dbP;
  }
  function tx(modo, fn, ancora) {   // (se la connessione si è chiusa da sola, iPhone dopo il secondo piano: si riapre e si riprova una volta)
    return db().then(function (d) {
      return new Promise(function (ok, ko) {
        var t = d.transaction(ST, modo), r = fn(t.objectStore(ST));
        t.oncomplete = function () { ok(r ? r.result : undefined); };
        t.onerror = t.onabort = function () { ko(t.error || new Error("idb")); };
      });
    }).catch(function (e) {
      if (ancora || (e && e.name === "QuotaExceededError")) throw e;
      dbP = null; return tx(modo, fn, true);
    });
  }
  function leggiClip(k) { return tx("readonly", function (s) { return s.get(k); }); }
  var K_VER = "sg-tombola-voce-ver";
  function versione() { return +(leggiL(K_VER) || 0); }
  function scriviClip(k, v) { return tx("readwrite", function (s) { return s.put(v, k); }).then(function () { if (INDICE) INDICE[k] = 1; scriviL(K_VER, versione() + 1); cambiato(); }); }
  function togliClip(k) { return tx("readwrite", function (s) { return s.delete(k); }).then(function () { if (INDICE && INDICE[k]) { delete INDICE[k]; scriviL(K_VER, versione() + 1); } cambiato(); }); }
  // l'elenco delle voci che ci sono: { k: ora } (una volta, poi si tiene aggiornato)
  function indice() {
    if (INDICE) return Promise.resolve(INDICE);
    if (indiceP) return indiceP;
    indiceP = tx("readonly", function (s) { return s.getAllKeys(); }).then(function (l) {
      INDICE = {}; (l || []).forEach(function (k) { INDICE[k] = 1; }); indiceP = null; ROTTO = false; return INDICE;
    }).catch(function () { indiceP = null; ROTTO = true; INDICE = {}; return INDICE; });
    return indiceP;
  }
  var ascoltatori = [];
  function cambiato() { ascoltatori.forEach(function (f) { try { f(); } catch (e) {} }); }
  function fatta(s) { return !!INDICE && !!INDICE[chiaviDi(s)[0]]; }   // (fatta = c'è il numero; il modo di dire può mancare: si dice)
  function quanteFatte() {
    var n = 0, p = 0; SCHEDE.forEach(function (s) { if (fatta(s)) { if (s.p) p++; else n++; } }); return { n: n, p: p };
  }
  // la voce come AudioBuffer (la usa anche il cartellone di questo telefono)
  function bufferDi(c, k) {
    return leggiClip(k).then(function (v) {
      if (!v || !v.pcm) return null;
      var i16 = new Int16Array(v.pcm), b = c.createBuffer(1, Math.max(1, i16.length), v.sr || SR), d = b.getChannelData(0);
      for (var i = 0; i < i16.length; i++) d[i] = i16[i] / 32768;
      return b;
    }).catch(function () { return null; });
  }

  // ---------------------------------------------------------
  //  IL MICROFONO: un contesto audio suo, AudioWorklet (se no ScriptProcessor), pezzi da 2.048 campioni
  // ---------------------------------------------------------
  var MIC = null;   // { ctx, stream, src, nodo, zero, pronto (promessa), sr, pre: [Float32Array], preN, su: fn(chunk) }
  var WORKLET = "class C extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0;}" +
    "process(i){var x=i[0]&&i[0][0];if(x){for(var k=0;k<x.length;k++){this.b[this.n++]=x[k];if(this.n===2048){this.port.postMessage(this.b,[this.b.buffer]);this.b=new Float32Array(2048);this.n=0;}}}return true;}}" +
    "registerProcessor('sg-cattura',C);";
  function ctxNuovo() {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    try { return new AC(); } catch (e) { return null; }
  }
  // va chiamata DENTRO il tocco (iPhone: il contesto si sveglia solo lì)
  function apriMic() {
    if (MIC && MIC.stream && MIC.stream.getTracks().some(function (t) { return t.readyState === "ended"; })) chiudiMic();   // (una telefonata, le cuffie…: si riapre)
    if (MIC && MIC.pronto) { try { if (MIC.ctx.state !== "running") MIC.ctx.resume(); } catch (e) {} return MIC.pronto; }
    var ctx = ctxNuovo();
    if (!ctx) return Promise.reject(new Error("noaudio"));
    try { ctx.resume(); } catch (e) {}
    var M = MIC = { ctx: ctx, sr: ctx.sampleRate, pre: [], preN: 0, su: null };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { M.pronto = Promise.reject(new Error("nomic")); chiudiMic(); return Promise.reject(new Error("nomic")); }
    M.pronto = navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: true, autoGainControl: false } }).then(function (stream) {
      if (MIC !== M) { stream.getTracks().forEach(function (t) { t.stop(); }); throw new Error("chiuso"); }
      M.stream = stream;
      try { if (ctx.state !== "running") ctx.resume(); } catch (e) {}   // (iPhone: dopo la finestra del permesso il contesto può essere fermo)
      function arriva(x) {
        M.pre.push(x); M.preN += x.length;
        while (M.pre.length > 1 && M.preN - M.pre[0].length >= PRE * M.sr) M.preN -= M.pre.shift().length;
        if (M.su) M.su(x);
      }
      // (solo per le prove: il computer delle prove non ha l'audio acceso, i pezzi li manda la prova)
      if (PROVA.cattura) { M.fermaProva = PROVA.cattura(M.sr, arriva); return M; }
      M.src = ctx.createMediaStreamSource(stream);
      M.zero = ctx.createGain(); M.zero.gain.value = 0; M.zero.connect(ctx.destination);
      function conProcessor() {
        var p = ctx.createScriptProcessor(2048, 1, 1);
        p.onaudioprocess = function (e) { arriva(new Float32Array(e.inputBuffer.getChannelData(0))); };
        M.src.connect(p); p.connect(M.zero); M.nodo = p;
      }
      if (ctx.audioWorklet && window.AudioWorkletNode && !PROVA.senzaWorklet) {
        var url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
        return ctx.audioWorklet.addModule(url).then(function () {
          var w = new AudioWorkletNode(ctx, "sg-cattura", { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] });
          w.port.onmessage = function (e) { arriva(e.data); };
          M.src.connect(w); w.connect(M.zero); M.nodo = w;
        }).catch(function () { conProcessor(); }).then(function () { try { URL.revokeObjectURL(url); } catch (e) {} return M; });
      }
      conProcessor(); return M;
    });
    M.pronto.catch(function () { if (MIC === M) chiudiMic(); });
    return M.pronto;
  }
  function chiudiMic() {
    var M = MIC; MIC = null; if (!M) return;
    try { if (M.fermaProva) M.fermaProva(); } catch (e) {}
    try { if (M.nodo) { if (M.nodo.port) M.nodo.port.onmessage = null; M.nodo.disconnect(); } } catch (e) {}
    try { if (M.src) M.src.disconnect(); } catch (e) {}
    try { if (M.stream) M.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    try { M.ctx.close(); } catch (e) {}
    // iPhone: dopo il microfono il suono torna «normale» (se il telefono lo sa fare)
    try { if (navigator.audioSession) navigator.audioSession.type = "auto"; } catch (e) {}
  }

  // ---------------------------------------------------------
  //  LA PULIZIA: 22.050 Hz, via i rimbombi, via i silenzi, volume uguale
  // ---------------------------------------------------------
  function ricampiona(x, da) {   // filtro «sinc» con finestra di Blackman (taglia sopra i 9.900 Hz)
    if (Math.abs(da - SR) < 1) return Float32Array.from(x);
    var r = da / SR, n = Math.floor(x.length / r), y = new Float32Array(n);
    var fc = Math.min(1, SR / da) * 0.9, H = Math.ceil(16 / fc);
    for (var j = 0; j < n; j++) {
      var t = j * r, i0 = Math.floor(t), s = 0, w = 0;
      for (var i = i0 - H + 1; i <= i0 + H; i++) {
        if (i < 0 || i >= x.length) continue;
        var u = t - i, a = Math.PI * fc * u, h = u === 0 ? 1 : Math.sin(a) / a;
        var z = (u / H + 1) / 2; if (z <= 0 || z >= 1) continue;
        h *= 0.42 - 0.5 * Math.cos(2 * Math.PI * z) + 0.08 * Math.cos(4 * Math.PI * z);
        s += x[i] * h; w += h;
      }
      y[j] = w ? s / w : 0;
    }
    return y;
  }
  function passaAlto(y) {   // 70 Hz (i colpi sul tavolo, il ronzio)
    var f = 70 / SR, w0 = 2 * Math.PI * f, al = Math.sin(w0) / (2 * Math.SQRT1_2), cw = Math.cos(w0);
    var b0 = (1 + cw) / 2, b1 = -(1 + cw), b2 = (1 + cw) / 2, a0 = 1 + al, a1 = -2 * cw, a2 = 1 - al;
    b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0;
    var x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (var i = 0; i < y.length; i++) { var x0 = y[i], o = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x0; y2 = y1; y1 = o; y[i] = o; }
    return y;
  }
  // il ricampionamento del telefono (veloce, fatto dal browser); se non c'è, quello qui sopra
  function ricampionaNativo(x, da) {
    if (Math.abs(da - SR) < 1) return Promise.resolve(Float32Array.from(x));
    try {
      var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      var oc = new OAC(1, Math.max(1, Math.ceil(x.length * SR / da)), SR), b = oc.createBuffer(1, x.length, da);
      b.getChannelData(0).set(x);
      var s = oc.createBufferSource(); s.buffer = b; s.connect(oc.destination); s.start(0);
      return new Promise(function (ok) {
        oc.oncomplete = function (e) { ok(e.renderedBuffer.getChannelData(0).slice(0)); };
        var p = oc.startRendering(); if (p && p.catch) p.catch(function () { ok(ricampiona(x, da)); });
      });
    } catch (e) { return Promise.resolve(ricampiona(x, da)); }
  }
  var FR = 220;   // un «quadretto» = 10 ms a 22.050 Hz
  function energie(y) { var n = Math.floor(y.length / FR), e = new Float32Array(n); for (var k = 0; k < n; k++) { var s = 0; for (var i = k * FR; i < (k + 1) * FR; i++) s += y[i] * y[i]; e[k] = 10 * Math.log10(s / FR + 1e-12); } return e; }
  // thr: la voce; basso: le consonanti deboli (s, f) attaccate alla voce
  function soglia(e) {
    var l = Array.prototype.slice.call(e).sort(function (a, b) { return a - b; });
    var fondo = l.length ? l[Math.floor(l.length * 0.1)] : -90, alto = l.length ? l[Math.floor(l.length * 0.97)] : -90;
    return { fondo: fondo, alto: alto, thr: Math.max(fondo + 10, Math.min(alto - 22, fondo + 18), alto - 30, -58), basso: Math.max(fondo + 7, alto - 40) };
  }
  // le «isole» di voce tra a e b (quadretti sopra la soglia; un buco sotto 0,12 s non le divide)
  function isole(e, thr, a, b) {
    var l = [], k = a;
    while (k < b) {
      if (e[k] > thr) {
        var j = k, pk = e[k]; while (j < b && e[j] > thr) { if (e[j] > pk) pk = e[j]; j++; }
        var u = l[l.length - 1];
        if (u && k - u.b < 12) { u.b = j; if (pk > u.pk) u.pk = pk; } else l.push({ a: k, b: j, pk: pk });
        k = j;
      } else k++;
    }
    return l.filter(function (i) { return i.b - i.a >= 4; });   // (almeno 40 ms)
  }
  // il parlato tra a e b: via le isole staccate ai bordi che non sono voce (il tocco sullo schermo: corto; un respiro, un colpo
  // lontano: debole), poi si allarga finché resta sopra la soglia bassa (le s e le f deboli), al massimo 0,2 s per parte
  function bordi(e, so, a, b) {
    var l = isole(e, so.thr, a, b); if (!l.length) return null;
    var pk = -200; l.forEach(function (i) { if (i.pk > pk) pk = i.pk; });
    function via(i, buco) { return (i.b - i.a < 10 && buco >= 25) || (i.pk < pk - 18 && buco >= 15); }
    while (l.length > 1 && via(l[0], l[1].a - l[0].b)) l.shift();
    while (l.length > 1 && via(l[l.length - 1], l[l.length - 1].a - l[l.length - 2].b)) l.pop();
    var ini = l[0].a, fin = l[l.length - 1].b - 1, n;
    for (n = 0; n < 20 && ini - 1 >= a && e[ini - 1] > so.basso; n++) ini--;
    for (n = 0; n < 20 && fin + 1 < b && e[fin + 1] > so.basso; n++) fin++;
    return { ini: ini, fin: fin };
  }
  // il punto dove tagliare tra numero e modo di dire: la pausa più lunga vicino al tocco (il tocco arriva un po' dopo),
  // cercata solo dopo l'inizio della voce (da): il silenzio prima del numero non conta
  function taglioVicino(e, thr, t, da, a) {
    var lo = Math.max(da, t - 110), hi = Math.min(a, t + 25), best = null, k = lo;
    while (k < hi) {
      if (e[k] <= thr) { var j = k; while (j < hi && e[j] <= thr) j++; var len = j - k, m = Math.round((k + j) / 2); if (!best || len > best.len || (len === best.len && Math.abs(m - t) < Math.abs(best.m - t))) best = { len: len, m: m }; k = j; }
      else k++;
    }
    if (best && best.len >= 6) return best.m;
    var mi = Math.max(da, Math.min(a - 1, t)), lo2 = Math.max(da, t - 15), hi2 = Math.min(a - 1, t + 15);
    for (k = lo2; k <= hi2; k++) if (e[k] < e[mi]) mi = k;
    return mi;
  }
  // senza il tocco in mezzo: la pausa più lunga dentro il parlato (almeno 0,2 s)
  function taglioDaSolo(e, thr, b) {
    var best = null, k = b.ini;
    while (k <= b.fin) {
      if (e[k] <= thr) { var j = k; while (j <= b.fin && e[j] <= thr) j++; if (j - k >= 20 && (!best || j - k > best.len)) best = { len: j - k, m: Math.round((k + j) / 2) }; k = j; }
      else k++;
    }
    return best ? best.m : -1;
  }
  function pezzo(y, e, so, a, b) {   // [a, b) in quadretti → il pezzo pulito (Int16) o null se non c'è voce
    var bb = bordi(e, so, a, b); if (!bb) return null;
    var s0 = Math.max(a * FR, bb.ini * FR - Math.round(0.08 * SR)), s1 = Math.min(b * FR, (bb.fin + 1) * FR + Math.round(0.15 * SR));
    var x = y.slice(s0, s1);
    // il volume: la parte parlata a LIV dB (al massimo +30 dB), poi un limitatore morbido sopra 0,7
    var s = 0, n = 0;
    for (var k = bb.ini; k <= bb.fin; k++) if (e[k] > so.thr) { for (var i = k * FR; i < (k + 1) * FR && i < y.length; i++) { s += y[i] * y[i]; n++; } }
    var rms = 10 * Math.log10(s / Math.max(1, n) + 1e-12), g = Math.pow(10, Math.max(-20, Math.min(30, LIV - rms)) / 20);
    var fi = Math.round(0.012 * SR), fo = Math.round(0.05 * SR), out = new Int16Array(x.length);
    for (var j = 0; j < x.length; j++) {
      var v = x[j] * g, av = Math.abs(v);
      if (av > 0.7) v = (v < 0 ? -1 : 1) * (0.7 + 0.29 * Math.tanh((av - 0.7) / 0.29));
      if (j < fi) v *= j / fi; if (j > x.length - fo) v *= Math.max(0, (x.length - j) / fo);
      out[j] = Math.max(-32767, Math.min(32767, Math.round(v * 32767)));
    }
    return { pcm: out, ms: Math.round(out.length / SR * 1000), rms: rms, piano: rms < -48 };
  }
  // tutto insieme: dalla registrazione (al ritmo del microfono) ai pezzi da salvare. segno = il tocco su «Ora il modo di dire»
  // (in campioni del microfono). Torna una promessa
  function pulisci(raw, da, segno, conDetto) {
    return ricampionaNativo(raw, da).then(function (y) { return pulisci22(passaAlto(y), segno != null && segno >= 0 ? segno * SR / da : null, conDetto); });
  }
  function pulisci22(y, segno, conDetto) {
    var avvisi = [];
    var coda = Math.round(0.03 * SR); if (y.length > SR) y = y.slice(0, y.length - coda);
    var e = energie(y), so = soglia(e), N = e.length;
    if (so.alto - so.fondo < 12) return { vuota: true, avvisi: ["🤫 Non ho sentito la voce: riprova più vicino al telefono"] };
    if (!conDetto) {
      var p = pezzo(y, e, so, 0, N);
      if (!p) return { vuota: true, avvisi: ["🤫 Non ho sentito la voce: riprova"] };
      if (p.piano) avvisi.push("🔈 Molto piano: avvicina il telefono alla bocca");
      return { pezzi: [p], avvisi: avvisi };
    }
    var tutto = bordi(e, so, 0, N), m;
    if (!tutto) return { vuota: true, avvisi: ["🤫 Non ho sentito la voce: riprova"] };
    if (segno != null) m = taglioVicino(e, so.thr, Math.round(segno / FR), tutto.ini, N);
    else { m = taglioDaSolo(e, so.thr, tutto); if (m >= 0) avvisi.push("✂️ Tagliato da solo tra numero e modo di dire: ascolta se va bene"); }
    if (m >= 0) m = Math.max(1, Math.min(N - 1, m));
    var A = m > 0 ? pezzo(y, e, so, 0, m) : pezzo(y, e, so, 0, N), B = m > 0 ? pezzo(y, e, so, m, N) : null;
    if (!A && B) { A = B; B = null; }
    if (!A) return { vuota: true, avvisi: ["🤫 Non ho sentito la voce: riprova"] };
    // (un avviso solo: se la voce è lunga, dentro c'è probabilmente anche il modo di dire senza la pausa)
    if (!B) avvisi.push(A.ms > 1800 ? "✂️ Non ho trovato la pausa tra numero e modo di dire: tocca «Rifai» e, detto il numero, «Ora il modo di dire»" : "🤔 Ho sentito solo il numero, senza il modo di dire: se c'era, tocca «Rifai»");
    if ((A && A.piano) || (B && B.piano)) avvisi.push("🔈 Molto piano: avvicina il telefono alla bocca");
    if (B && A.ms > 2600) avvisi.push("⏱ Il numero dura " + sec(A.ms / 1000) + ": ascolta se dentro c'è anche il modo di dire");
    return { pezzi: [A, B], avvisi: avvisi };
  }

  // ---------------------------------------------------------
  //  ASCOLTARE (col contesto dell'app; il microfono ha il suo)
  // ---------------------------------------------------------
  var SUONA = { src: [], gen: 0, fino: 0 };   // fino: quando finisce l'ultimo ascolto (ms): il microfono aperto lo sente
  function zittisci() { if (SUONA.fino > Date.now()) SUONA.fino = Date.now(); SUONA.gen++; SUONA.src.forEach(function (s) { try { s.stop(); } catch (e) {} }); SUONA.src = []; }
  function suona(chiavi, fine) {
    zittisci();
    var c = window.SG && SG.audioCtx && SG.audioCtx(), g = SUONA.gen; if (!c) return;
    Promise.all(chiavi.map(function (k) { return bufferDi(c, k); })).then(function (bufs) {
      if (g !== SUONA.gen) return;
      bufs = bufs.filter(Boolean); if (!bufs.length) { if (fine) fine(); return; }
      var t = c.currentTime + 0.05;
      bufs.forEach(function (b, i) {
        var s = c.createBufferSource(); s.buffer = b; s.connect(c.destination);
        try { s.start(t); } catch (e) {}
        SUONA.src.push(s); t += b.duration + (i < bufs.length - 1 ? 0.35 : 0);
        SUONA.fino = Date.now() + Math.round((t - c.currentTime) * 1000);
        if (i === bufs.length - 1 && fine) s.onended = function () { if (g === SUONA.gen) fine(); };
      });
    });
  }

  // ---------------------------------------------------------
  //  📤 MANDARE AL COMPUTER: un .wav con tutte le voci in fila (un attimo di silenzio vero tra l'una e l'altra)
  //  e in fondo il pezzo «sgvt» con l'elenco: [[chiave, inizio, campioni], …]
  // ---------------------------------------------------------
  var VUOTO = Math.round(0.05 * SR);
  function ordineChiavi() { var l = []; SCHEDE.forEach(function (s) { chiaviDi(s).forEach(function (k) { l.push(k); }); }); return l; }
  function faiWav() {
    return indice().then(function (ix) {
      var ks = ordineChiavi().filter(function (k) { return ix[k]; });
      return Promise.all(ks.map(function (k) { return leggiClip(k).then(function (v) { return v && v.pcm ? { k: k, pcm: new Int16Array(v.pcm) } : null; }); }));
    }).then(function (l) {
      l = l.filter(Boolean);
      var tot = 0, el = [];
      l.forEach(function (c, i) { if (i) tot += VUOTO; el.push([c.k, tot, c.pcm.length]); tot += c.pcm.length; });
      var dati = new Int16Array(tot);
      l.forEach(function (c, i) { dati.set(c.pcm, el[i][1]); });
      var js = JSON.stringify({ v: 1, sr: SR, vuoto: VUOTO, t: new Date().toISOString(), clip: el });
      var jb = new TextEncoder().encode(js), jl = jb.length + (jb.length % 2);
      var buf = new ArrayBuffer(44 + dati.byteLength + 8 + jl), dv = new DataView(buf), u8 = new Uint8Array(buf);
      function str(o, s) { for (var i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); }
      str(0, "RIFF"); dv.setUint32(4, buf.byteLength - 8, true); str(8, "WAVE");
      str(12, "fmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, SR, true); dv.setUint32(28, SR * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
      str(36, "data"); dv.setUint32(40, dati.byteLength, true);
      u8.set(new Uint8Array(dati.buffer), 44);
      var o = 44 + dati.byteLength; str(o, "sgvt"); dv.setUint32(o + 4, jb.length, true); u8.set(jb, o + 8);
      var q = quanteFatte();
      return { blob: new Blob([buf], { type: "audio/wav" }), nome: "voce-tombola-" + q.n + "-su-90" + (q.p ? "-premi-" + q.p : "") + ".wav", quante: l.length, firma: firma() };
    });
  }
  function firma() { return INDICE ? versione() + "|" + Object.keys(INDICE).sort().join(",") : ""; }
  function daMandare() { var m = leggiL(K_MANDATO); return !!INDICE && Object.keys(INDICE).length > 0 && (!m || m.f !== firma()); }
  function manda(dopo) {
    return faiWav().then(function (w) {
      if (!w.quante) { dopo("🤷 Non c'è ancora nessuna voce da mandare"); return; }
      var file = null; try { file = new File([w.blob], w.nome, { type: "audio/wav" }); } catch (e) {}
      function segna() { scriviL(K_MANDATO, { f: w.firma, t: Date.now(), n: w.quante }); }
      function scarica() {
        var a = document.createElement("a"), u = URL.createObjectURL(w.blob);
        a.href = u; a.download = w.nome; document.body.appendChild(a); a.click();
        setTimeout(function () { try { URL.revokeObjectURL(u); a.parentNode.removeChild(a); } catch (e) {} }, 60000);
        segna(); dopo("⬇️ Ho scaricato «" + w.nome + "»: lo trovi nei Download del telefono");
      }
      if (PROVA.scarica) return PROVA.scarica(w, function () { segna(); dopo("✅ Mandato (prova)"); });
      if (file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: "Voce della Tombola", text: "Le voci della Tombola (" + w.quante + " pezzi)" })
          .then(function () { segna(); dopo("✅ Mandato! Sul computer dillo a Claude: le mette nel gioco"); })
          .catch(function (e) { if (e && e.name === "AbortError") dopo("Non mandato: tocca di nuovo quando vuoi"); else scarica(); });
      } else scarica();
    }).catch(function () { dopo("😕 Non sono riuscito a fare il file: riprova"); });
  }

  // ---------------------------------------------------------
  //  LO SCHERMO
  // ---------------------------------------------------------
  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style"); st.id = "tv-stile";
    st.textContent = [
      ".tv{position:fixed;inset:0;z-index:2000;background:#0d1020;color:#f4f5fb;display:flex;flex-direction:column;font-family:inherit;",
      "padding:max(8px,env(safe-area-inset-top)) 12px max(10px,env(safe-area-inset-bottom));box-sizing:border-box;overflow:hidden;user-select:none;-webkit-user-select:none;}",
      ".tv button{font-family:inherit;-webkit-tap-highlight-color:transparent;}",
      ".tv-testa{display:flex;align-items:center;gap:8px;flex:0 0 auto;min-height:40px;}",
      ".tv-x{background:none;border:0;color:#fff;font-size:1.5rem;padding:4px 10px 4px 2px;line-height:1;}",
      ".tv-tit{flex:1 1 auto;font-weight:700;font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".tv-conto{flex:0 0 auto;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff;border-radius:999px;padding:7px 13px;font-size:.95rem;font-weight:700;}",
      ".tv-conto.manda{border-color:#ffc247;color:#ffc247;}",
      ".tv-carta{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;}",
      ".tv-num{flex:1 1 auto;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;overflow:hidden;}",
      ".tv-num b{display:block;font-weight:800;line-height:.86;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:#fff;white-space:nowrap;",
      "text-shadow:0 0 34px rgba(224,34,90,.55);}",
      ".tv-num b.premio{letter-spacing:0;color:#ffc247;text-shadow:0 0 30px rgba(255,194,71,.45);}",
      ".tv-fatta{position:absolute;top:2px;right:0;background:#123d2c;color:#5ef0b0;border:1px solid #2e8f66;border-radius:999px;padding:4px 11px;font-size:.85rem;font-weight:700;}",
      ".tv-nap{flex:0 0 auto;font-weight:800;color:#fff;line-height:1.12;margin:4px 4px 0;max-width:100%;overflow-wrap:break-word;}",
      ".tv-ita{flex:0 0 auto;color:#a6acc8;font-size:1.05rem;line-height:1.2;margin:6px 4px 0;}",
      ".tv-stato{flex:0 0 auto;min-height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;margin:8px 0 6px;text-align:center;}",
      ".tv-stato p{margin:0;font-size:1.05rem;font-weight:700;line-height:1.25;}",
      ".tv-stato p.av{font-size:.92rem;font-weight:600;color:#ffc247;}",
      ".tv-livello{width:70%;height:10px;border-radius:6px;background:rgba(255,255,255,.1);overflow:hidden;}",
      ".tv-livello i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3ee0a8,#ffd24a 70%,#ff5a5a);border-radius:6px;transform-origin:left center;}",
      ".tv-rec{display:inline-block;width:.75em;height:.75em;border-radius:50%;background:#ff3b4f;margin-right:.35em;vertical-align:-.05em;animation:tvRec 1s steps(2) infinite;}",
      "@keyframes tvRec{50%{opacity:.25}}",
      ".tv-tasti{flex:0 0 auto;display:flex;flex-direction:column;gap:9px;}",
      ".tv-fila{display:flex;gap:9px;}",
      ".tv-fila>*{flex:1 1 0;min-width:0;}",
      ".tv-b{border:0;border-radius:16px;min-height:64px;font-size:1.25rem;font-weight:800;color:#fff;background:#e0225a;box-shadow:0 6px 18px rgba(224,34,90,.35);padding:8px 10px;}",
      ".tv-b.vetro{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.2);box-shadow:none;font-weight:700;}",
      ".tv-b.basso{min-height:52px;font-size:1.1rem;}",
      ".tv-b.rec{background:#c8102e;}",
      ".tv-b:disabled{opacity:.35;}",
      ".tv-b:active:not(:disabled){transform:scale(.97);}",
      ".tv-nav{display:flex;gap:9px;}",
      ".tv-nav .tv-b{min-height:50px;font-size:1.05rem;}",
      ".tv-elenco{position:absolute;inset:0;background:#0d1020;z-index:3;display:flex;flex-direction:column;padding:max(8px,env(safe-area-inset-top)) 12px max(10px,env(safe-area-inset-bottom));box-sizing:border-box;}",
      ".tv-elenco[hidden]{display:none;}",
      ".tv-el-testa{display:flex;align-items:center;gap:8px;min-height:44px;}",
      ".tv-el-testa b{flex:1 1 auto;font-size:1.05rem;}",
      ".tv-el-g{flex:1 1 auto;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:7px;align-content:start;padding:4px 0 10px;}",
      ".tv-el-g button{min-height:50px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#fff;font-size:1.2rem;font-weight:800;font-variant-numeric:tabular-nums;}",
      ".tv-el-g button.ok{background:#123d2c;border-color:#2e8f66;color:#5ef0b0;}",
      ".tv-el-g button.qui{outline:3px solid #e0225a;outline-offset:1px;}",
      ".tv-el-g button.pr{grid-column:span 2;font-size:1rem;}",
      ".tv-el-g .tv-el-sep{grid-column:1/-1;color:#a6acc8;font-size:.9rem;font-weight:700;margin-top:6px;}",
      ".tv-el-piede{flex:0 0 auto;display:flex;flex-direction:column;gap:8px;}",
      ".tv-el-nota{color:#a6acc8;font-size:.88rem;text-align:center;margin:0;line-height:1.3;}",
      ".tv-avviso{position:absolute;left:12px;right:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:5;background:#151a2e;border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:12px 14px;font-size:1rem;font-weight:600;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.5);}"
    ].join("\n");
    document.head.appendChild(st);
  }

  var APERTO = null;
  function apri(indietro) {
    if (!puo()) return;
    stile();
    if (APERTO) APERTO.chiudi(true);
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    var root = nd("div", "tv"), stato = "fermo", attuale = 0, rec = null, tMic = null, tAtt = null, wake = null, viva = true, avvisi = [];
    var fermoDa = 0, inSospeso = null, xArmato = 0;   // fermoDa: quando sono cambiati i tasti (un doppio tocco non vale); inSospeso: una voce non salvata
    var conto = nd("button", "tv-conto", "…");
    var testa = nd("div", "tv-testa"), bx = nd("button", "tv-x", "✕"); bx.setAttribute("aria-label", "Chiudi");
    testa.appendChild(bx); testa.appendChild(nd("div", "tv-tit", "🎙️ Voce della Tombola")); testa.appendChild(conto);
    var carta = nd("div", "tv-carta"), numBox = nd("div", "tv-num"), numB = nd("b"), fattaB = nd("div", "tv-fatta", "✅ Registrato");
    numBox.appendChild(numB); var nap = nd("div", "tv-nap"), ita = nd("div", "tv-ita");
    carta.appendChild(numBox); carta.appendChild(nap); carta.appendChild(ita); carta.appendChild(fattaB);
    var statoBox = nd("div", "tv-stato"), statoP = nd("p"), livello = nd("div", "tv-livello"), livI = nd("i"); livello.appendChild(livI);
    var avvBox = nd("div"); avvBox.style.display = "contents";
    statoBox.appendChild(statoP); statoBox.appendChild(livello); statoBox.appendChild(avvBox);
    var tasti = nd("div", "tv-tasti"), nav = nd("div", "tv-nav");
    var bPrima = nd("button", "tv-b vetro"), bElenco = nd("button", "tv-b vetro", "🔢 Numeri"), bDopo = nd("button", "tv-b vetro");
    nav.appendChild(bPrima); nav.appendChild(bElenco); nav.appendChild(bDopo);
    var elenco = nd("div", "tv-elenco"); elenco.hidden = true;
    root.appendChild(testa); root.appendChild(carta); root.appendChild(statoBox); root.appendChild(tasti); root.appendChild(nav); root.appendChild(elenco);
    document.body.appendChild(root);
    function schermoAcceso() { try { if (navigator.wakeLock && navigator.wakeLock.request) navigator.wakeLock.request("screen").then(function (w) { if (wake) try { wake.release(); } catch (e) {} wake = w; if (!viva) w.release(); }).catch(function () {}); } catch (e) {} }
    schermoAcceso();

    function S() { return SCHEDE[attuale]; }
    // (un tocco nei primi 0,45 s dopo che i tasti sono cambiati non vale: il secondo tocco di un doppio tocco cadrebbe sul tasto nuovo)
    function tasto(txt, cls, fn) { var b = nd("button", "tv-b" + (cls ? " " + cls : ""), txt); b.onclick = function () { if (!viva || Date.now() - fermoDa < 450) return; vibra(15); fn(); }; return b; }
    function avviso(t) {
      if (PROVA.avvisi) PROVA.avvisi.push(t);   // (solo per le prove)
      var v = root.querySelector(".tv-avviso"); if (v) v.parentNode.removeChild(v);
      v = nd("div", "tv-avviso", t); root.appendChild(v); setTimeout(function () { if (v.parentNode) v.parentNode.removeChild(v); }, 4200);
    }
    // il numero più grande che ci sta (metà schermo), il modo di dire grande ma su al massimo 3 righe
    function adatta() {
      if (!viva) return;
      var w = numBox.clientWidth, h = numBox.clientHeight; if (!w || !h) return;
      var f = Math.min(h / 0.86, w * 1.5), i = 0;
      numB.style.fontSize = f + "px";
      while (i++ < 40 && (numB.scrollWidth > w * 0.96 || numB.offsetHeight > h)) { f *= 0.94; numB.style.fontSize = f + "px"; }
      var fn = Math.min(40, Math.max(24, w / 11)), j = 0;
      nap.style.fontSize = fn + "px";
      while (j++ < 20 && fn > 18 && nap.offsetHeight > fn * 1.12 * 3 + 2) { fn *= 0.93; nap.style.fontSize = fn + "px"; }
    }
    function disegnaConto() {
      var q = quanteFatte();
      conto.textContent = q.n + " su 90" + (q.p ? " · 🏆 " + q.p : "");
      conto.classList.toggle("manda", daMandare());
    }
    function disegna() {
      if (!viva) return;
      var s = S(), fat = fatta(s), sc = chiaviDi(s);
      if (s.p) { numB.textContent = s.t.replace("!", "").toUpperCase(); numB.className = "premio"; nap.textContent = s.t; ita.textContent = "Il premio, gridato come in sala"; }
      else { var d = detto(s.n); numB.textContent = String(s.n); numB.className = ""; nap.textContent = d.nap; ita.textContent = d.nap === d.ita ? "" : d.ita; }
      fattaB.style.display = fat && stato === "fermo" ? "" : "none";
      disegnaConto();
      // lo stato e i tasti
      livello.style.display = stato === "rec1" || stato === "rec2" ? "" : "none";
      while (avvBox.firstChild) avvBox.removeChild(avvBox.firstChild);
      while (tasti.firstChild) tasti.removeChild(tasti.firstChild);
      fermoDa = Date.now(); requestAnimationFrame(adatta);
      var occ = stato !== "fermo" || !INDICE;
      bPrima.disabled = occ || attuale === 0; bDopo.disabled = occ || attuale === SCHEDE.length - 1; bElenco.disabled = occ;
      bPrima.textContent = attuale === 0 ? "◀" : "◀ " + nome(SCHEDE[attuale - 1]);
      bDopo.textContent = attuale === SCHEDE.length - 1 ? "▶" : nome(SCHEDE[attuale + 1]) + " ▶";
      if (!INDICE) { statoP.textContent = "…"; return; }
      if (ROTTO) { statoP.textContent = "😕 Su questo telefono (o in questa finestra) non posso salvare le voci: apri l'app normale, non in una finestra privata"; return; }
      if (inSospeso && stato === "fermo") {
        statoP.textContent = "😕 Non sono riuscito a salvare la registrazione";
        tasti.appendChild(tasto("💾 Riprova a salvare", "", function () { salva(inSospeso.r, inSospeso.ris); }));
        tasti.appendChild(tasto("🗑 Lascia stare", "vetro basso", function () { inSospeso = null; disegna(); }));
        bPrima.disabled = bDopo.disabled = bElenco.disabled = true;
        return;
      }
      if (stato === "mic") { statoP.textContent = "🎤 Apro il microfono…"; return; }
      if (stato === "pulisco") { statoP.textContent = "⏳ Un attimo…"; return; }
      if (stato === "rec1" || stato === "rec2") {
        statoP.innerHTML = ""; var r = nd("span", "tv-rec"); statoP.appendChild(r);
        statoP.appendChild(document.createTextNode(s.p ? "Registro: grida «" + s.t + "»" : stato === "rec1" ? "Registro: di' il numero " + s.n : "Registro: ora il modo di dire"));
        if (!s.p && stato === "rec1") {
          tasti.appendChild(tasto("➡️ Ora il modo di dire", "", function () { segnoQui(); }));
          tasti.appendChild(tasto("⏹ Stop", "vetro basso", function () { ferma(); }));
        } else tasti.appendChild(tasto("⏹ Fatto", "rec", function () { ferma(); }));
        return;
      }
      if (fat) {
        statoP.textContent = s.p ? "✅ Fatto: tocca «Ascolta» per sentirlo" : "✅ Fatto" + (INDICE["d" + dueC(s.n)] ? "" : " (solo il numero)") + ": tocca «Ascolta» per sentirlo";
        avvisi.forEach(function (a) { avvBox.appendChild(nd("p", "av", a)); });
        var f = nd("div", "tv-fila");
        f.appendChild(tasto("▶ Ascolta", "vetro", function () { ascolta(); }));
        f.appendChild(tasto("↻ Rifai", "vetro", function () { rifai(); }));
        tasti.appendChild(f);
        var pross = primoDaFare(attuale);
        if (pross >= 0) tasti.appendChild(tasto("Avanti: " + nome(SCHEDE[pross]) + " ▶", "", function () { vai(pross); }));
        else tasti.appendChild(tasto("📤 Manda al computer", "", function () { mandaOra(); }));
      } else {
        statoP.textContent = s.p ? "Tocca «Registra» e grida «" + s.t + "»" : "Tocca «Registra», di' il numero, poi «Ora il modo di dire»";
        avvisi.forEach(function (a) { avvBox.appendChild(nd("p", "av", a)); });
        tasti.appendChild(tasto("🔴 Registra", "", function () { registra(); }));
      }
    }
    function nome(s) { return s.p ? s.t.replace("!", "") : String(s.n); }
    function primoDaFare(da) { for (var i = 1; i <= SCHEDE.length; i++) { var j = (da + i) % SCHEDE.length; if (!fatta(SCHEDE[j])) return j; } return -1; }
    function vai(i) { if (stato !== "fermo") return; zittisci(); attuale = Math.max(0, Math.min(SCHEDE.length - 1, i)); avvisi = []; disegna(); requestAnimationFrame(adatta); }

    // 🔴 registra (dentro il tocco: il contesto del microfono si sveglia qui)
    function registra() {
      if (stato !== "fermo") return;
      zittisci(); avvisi = [];
      var gia = MIC && MIC.stream && MIC.stream.getTracks().every(function (t) { return t.readyState !== "ended"; }), mio = {};
      stato = gia ? "rec1" : "mic"; disegna();
      clearTimeout(tAtt); tAtt = setTimeout(function () {   // il permesso o il microfono non rispondono
        // (la finestra del permesso può essere ancora aperta: non si chiude niente, si spiega soltanto)
        if (stato === "mic" && viva) statoP.textContent = "🎤 Tocca «Consenti» per usare il microfono (se non compare niente, chiudi con ✕ e riapri)";
      }, 12000);
      var tocco = Date.now();
      apriMic().then(function (M) {
        if (!viva || (stato !== "mic" && stato !== "rec1")) return;
        clearTimeout(tMic); clearTimeout(tAtt);
        // il pezzo di prima del tocco, ma non se c'era l'ascolto di una voce (il microfono la sente dall'altoparlante)
        var pre = SUONA.fino > tocco - 600 ? [] : M.pre.slice(), preN = 0; pre.forEach(function (p) { preN += p.length; });
        rec = mio = { M: M, parti: pre, n: preN, n0: preN, segno: -1, t0: Date.now(), liv: 0, s: S(), arrivati: 0 };
        // se in 2 s non arriva niente dal microfono (iPhone col contesto fermo, il microfono preso da un'altra app): si dice
        tAtt = setTimeout(function () {
          if (rec !== mio || mio.arrivati) return;
          rec = null; M.su = null; chiudiMic(); stato = "fermo"; disegna(); avviso("🎤 Il microfono non manda niente: riprova (se non va, chiudi e riapri lo strumento)");
        }, 2000);
        M.su = function (x) {
          if (!rec) return;
          rec.parti.push(x); rec.n += x.length; rec.arrivati++;
          var q = 0; for (var i = 0; i < x.length; i += 4) q += x[i] * x[i];
          var db = 10 * Math.log10(q / (x.length / 4) + 1e-12), w = Math.max(0, Math.min(1, (db + 60) / 55));
          rec.liv = Math.max(w, rec.liv * 0.85); livI.style.width = Math.round(rec.liv * 100) + "%";
          if (rec.n > MAX_REC * M.sr) ferma();
        };
        stato = "rec1"; disegna();
      }).catch(function (e) {
        clearTimeout(tAtt); if (!viva || stato !== "mic") return;
        stato = "fermo"; disegna();
        var nome = e && e.name;
        avviso(nome === "NotAllowedError" || nome === "SecurityError" ? "🎤 Il microfono non è permesso: consentilo nelle impostazioni del sito (il lucchetto accanto all'indirizzo) e riprova"
          : nome === "NotFoundError" ? "🎤 Non trovo il microfono del telefono" : "🎤 Il microfono non si apre: chiudi e riapri lo strumento (o ricarica la pagina)");
      });
    }
    function segnoQui() { if (stato !== "rec1" || !rec || rec.n - rec.n0 < 0.5 * rec.M.sr) return; rec.segno = rec.n; stato = "rec2"; disegna(); }
    function ferma() {
      if ((stato !== "rec1" && stato !== "rec2") || !rec) return;
      var r = rec; rec = null; clearTimeout(tAtt);
      stato = "pulisco"; disegna();
      tMic = setTimeout(function () { chiudiMic(); }, CHIUDI_MIC);
      setTimeout(function () {   // (un attimo dopo: il «⏳» si vede, e arriva l'ultimo pezzo)
        if (r.M) r.M.su = null;
        var n = 0, raw = new Float32Array(r.n);
        r.parti.forEach(function (p) { raw.set(p, n); n += p.length; });
        var p0;
        try { p0 = pulisci(raw, r.M.sr, r.segno >= 0 ? r.segno : null, !r.s.p); } catch (e) { p0 = Promise.reject(e); }
        p0.catch(function () { return { vuota: true, avvisi: ["😕 Qualcosa è andato storto: riprova"] }; }).then(function (ris) {
          if (PROVA.ultima) PROVA.ultima(ris, r);
          if (!viva) return;
          if (ris.vuota) { stato = "fermo"; avvisi = ris.avvisi; disegna(); return; }
          salva(r, ris);
        });
      }, 120);
    }
    // si salva sopra la voce di prima (che resta finché la nuova non c'è); se il cassetto non risponde, la voce resta qui da risalvare
    function salva(r, ris) {
      stato = "pulisco"; inSospeso = null; disegna();
      var ks = chiaviDi(r.s), now = Date.now(), lavori = [];
      ks.forEach(function (k, i) {
        var p = ris.pezzi[i];
        if (p) lavori.push(scriviClip(k, { pcm: p.pcm.buffer.slice(0), sr: SR, t: now, ms: p.ms }));
        else lavori.push(togliClip(k));
      });
      Promise.all(lavori).then(function () {
        stato = "fermo"; avvisi = ris.avvisi; if (!viva) return;
        if (SCHEDE[attuale] === r.s) { disegna(); vibra([20, 40, 20]); ascolta(); } else disegna();
      }).catch(function (e) {
        stato = "fermo"; inSospeso = { r: r, ris: ris }; if (!viva) return; disegna();
        avviso(e && e.name === "QuotaExceededError" ? "😕 Il telefono è pieno: libera un po' di spazio e tocca «Riprova a salvare»" : "😕 Non sono riuscito a salvare: tocca «Riprova a salvare»");
      });
    }
    function ascolta() { var s = S(); suona(chiaviDi(s).filter(function (k) { return INDICE && INDICE[k]; })); }
    function rifai() {
      if (stato !== "fermo") return;
      // (la voce vecchia resta finché la nuova non è salvata: se il microfono non si apre, o non ha sentito niente, non si perde)
      zittisci(); registra();
    }
    function mandaOra() { avviso("📤 Preparo il file…"); manda(function (t) { if (viva) { avviso(t); disegnaConto(); disegnaElenco(); } }); }

    // 🔢 l'elenco: tutti i numeri, quelli fatti in verde
    function disegnaElenco() {
      if (elenco.hidden) return;
      while (elenco.firstChild) elenco.removeChild(elenco.firstChild);
      var q = quanteFatte(), t = nd("div", "tv-el-testa");
      var x = nd("button", "tv-x", "✕"); x.onclick = function () { elenco.hidden = true; };
      t.appendChild(x); t.appendChild(nd("b", "", q.n + " su 90 numeri · premi " + q.p + " su 6")); elenco.appendChild(t);
      var g = nd("div", "tv-el-g");
      SCHEDE.forEach(function (s, i) {
        if (s.p && s.p === "ambo") g.appendChild(nd("div", "tv-el-sep", "🏆 I premi"));
        var b = nd("button", (fatta(s) ? "ok" : "") + (i === attuale ? " qui" : "") + (s.p ? " pr" : ""), s.p ? s.t.replace("!", "") : String(s.n));
        b.onclick = function () { elenco.hidden = true; vai(i); }; g.appendChild(b);
      });
      elenco.appendChild(g);
      var p = nd("div", "tv-el-piede"), pr = primoDaFare(-1);
      if (pr >= 0) p.appendChild(tasto("⏭ Il primo da fare: " + nome(SCHEDE[pr]), "vetro basso", function () { elenco.hidden = true; vai(pr); }));
      var m = leggiL(K_MANDATO);
      p.appendChild(tasto("📤 Manda al computer", daMandare() ? "" : "vetro", function () { mandaOra(); }));
      p.appendChild(nd("p", "tv-el-nota", daMandare() ? "Le voci sono solo su questo telefono: mandale al computer (WhatsApp a te stesso o Drive) e di' a Claude di metterle nel gioco"
        : m ? "✅ Mandate al computer (" + m.n + " pezzi). Le voci restano anche qui" : "Le voci restano su questo telefono finché non le mandi al computer"));
      elenco.appendChild(p);
    }
    function apriElenco() { if (stato !== "fermo") return; elenco.hidden = false; disegnaElenco(); var q = elenco.querySelector(".qui"); if (q && q.scrollIntoView) q.scrollIntoView({ block: "center" }); }

    var giaChiuso = false;
    function chiudi(subito) {
      if (giaChiuso) return; giaChiuso = true;
      viva = false; rec = null; zittisci(); clearTimeout(tMic); clearTimeout(tAtt); chiudiMic();
      try { if (wake) wake.release(); } catch (e) {}
      window.removeEventListener("resize", suResize);
      var i = ascoltatori.indexOf(disegnaConto); if (i >= 0) ascoltatori.splice(i, 1);
      if (root.parentNode) root.parentNode.removeChild(root);
      APERTO = null;
      if (!subito && indietro) try { indietro(); } catch (e) {}
    }
    bx.onclick = function () {
      if (stato === "rec1" || stato === "rec2" || stato === "pulisco") {
        if (Date.now() - xArmato > 3000) { xArmato = Date.now(); avviso(stato === "pulisco" ? "Sto salvando: tocca ✕ di nuovo per uscire senza salvare" : "Stai registrando: tocca ✕ di nuovo per buttare la registrazione e uscire"); return; }
        rec = null;
      }
      chiudi(false);
    };
    conto.onclick = apriElenco; bElenco.onclick = apriElenco;
    bPrima.onclick = function () { vai(attuale - 1); }; bDopo.onclick = function () { vai(attuale + 1); };
    function suResize() { requestAnimationFrame(adatta); }
    window.addEventListener("resize", suResize);
    ascoltatori.push(disegnaConto);
    // se lo schermo si spegne o si cambia app mentre si registra: si butta (il microfono si ferma) e si richiude
    document.addEventListener("visibilitychange", function vis() {
      if (!viva) { document.removeEventListener("visibilitychange", vis); return; }
      if (document.hidden) { if (stato === "rec1" || stato === "rec2" || stato === "mic") { rec = null; clearTimeout(tAtt); stato = "fermo"; avvisi = ["📵 Registrazione interrotta: rifalla"]; disegna(); } clearTimeout(tMic); chiudiMic(); }
      else schermoAcceso();
    });
    APERTO = { chiudi: chiudi, vai: vai, stato: function () { return stato; }, attuale: function () { return attuale; } };
    disegna();
    if (ROTTO) INDICE = null;   // (riaprendo lo strumento si riprova a leggere il cassetto)
    indice().then(function () { if (!viva) return; if (stato === "fermo") { var p = primoDaFare(-1); attuale = p >= 0 ? p : 0; } disegna(); });
    requestAnimationFrame(adatta);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { requestAnimationFrame(adatta); });
  }

  window.SGTombolaVoce = {
    puo: puo,
    apri: apri,
    indice: indice,                 // Promise → { k: ora } delle voci registrate su questo telefono
    buffer: bufferDi,               // (contesto, k) → Promise AudioBuffer (o null)
    // per le prove e per il programma del PC
    _pulisci: pulisci, _faiWav: faiWav, _aperto: function () { return APERTO; }, _schede: SCHEDE,
    _scrivi: scriviClip, _togli: togliClip, _rileggi: function () { INDICE = null; return indice(); }
  };
})();
