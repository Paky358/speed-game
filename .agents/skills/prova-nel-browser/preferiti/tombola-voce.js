// PROVE DELLO STRUMENTO «🎙️ VOCE DELLA TOMBOLA» (5 dic 2026). Si carica DOPO preferiti/tombola.js:
//   prova.js --porta 8997 --carica preferiti/tombola.js,preferiti/tombola-voce.js --prova tv1,tv2,tv3
// Il microfono è finto: una «voce» fatta di toni (mai voci di persone vere) suonata dentro un MediaStream.
// Ogni telefono ha il suo cassetto (IndexedDB con un nome suo: nelle prove la memoria vera è in comune tra i telefoni).
// tv1 IL PAPPONE dal profilo: scheda 1 (numero, napoletano, italiano), Registra → numero → «Ora il modo di dire» → Fatto:
//     due pezzi salvati, silenzi tolti, volume uguale, si risente subito; «Avanti»; Stop senza il tocco in mezzo (taglio da
//     solo); Rifai; silenzio = niente salvato; un premio (un pezzo solo); l'elenco dei numeri; 📤 il file .wav con l'elenco
//     dentro; uscendo il microfono si chiude.
// tv2 il cartellone di IL PAPPONE usa le voci registrate sul telefono (senza file del sito): numero e modo di dire, niente
//     scaricato; «🎙️ Registra la voce» apre lo strumento sopra il cartellone e uscendo si torna lì.
// tv3 chi non è IL PAPPONE: niente tasto nel profilo, niente strumento, nessun cassetto aperto.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T, TB = W.TB;
  var PAPPONE = { nome: "IL PAPPONE", uid: "finto-il-pappone" };

  // 🎤 il microfono finto: w.__parla(sec) = una «sillaba» lunga sec secondi (toni armonici con un po' di vibrato), sopra un
  // fruscio fisso (−55 dB). w.__micTracce = le tracce date (per vedere se si chiudono)
  function micFinto(w) {
    // (il computer delle prove non ha l'audio acceso: i contesti audio restano fermi. Il «microfono» dà una traccia vera,
    // da chiudere, e i pezzi li manda la prova con __TV_PROVA.cattura, a tempo vero: fruscio + le «sillabe» di __parla)
    w.__micTracce = []; w.__micAperture = 0;
    var md = w.navigator.mediaDevices;
    if (!md) { md = {}; try { Object.defineProperty(w.navigator, "mediaDevices", { configurable: true, value: md }); } catch (e) {} }
    var voci = [], fatti = 0, sr0 = 44100, t0 = 0;
    w.__parla = function (sec, f0) { voci.push({ da: Math.round((performance.now() - t0) / 1000 * sr0), sec: sec, f: f0 || 150 }); };
    function campione(i, sr) {
      var v = (Math.random() * 2 - 1) * 0.003;
      voci.forEach(function (o) {
        var j = i - o.da, L = Math.round(o.sec * sr); if (j < 0 || j >= L) return;
        var t = j / sr, env = Math.min(1, t / 0.03, (o.sec - t) / 0.05) * (0.6 + 0.4 * Math.abs(Math.sin(Math.PI * t * 4)));
        var ff = o.f * (1 + 0.04 * Math.sin(2 * Math.PI * 5 * t)), x = 0;
        for (var h = 1; h <= 6; h++) x += Math.sin(2 * Math.PI * ff * h * t) / h;
        v += 0.12 * env * x;
      });
      return v;
    }
    w.__TV_PROVA = w.__TV_PROVA || {};
    w.__TV_PROVA.cattura = function (sr, arriva) {
      sr0 = sr; t0 = performance.now(); fatti = 0; voci = [];
      var id = setInterval(function () {
        var deve = Math.floor((performance.now() - t0) / 1000 * sr);
        while (deve - fatti >= 2048) { var x = new Float32Array(2048); for (var k = 0; k < 2048; k++) x[k] = campione(fatti + k, sr); fatti += 2048; arriva(x); }
      }, 20);
      return function () { clearInterval(id); };
    };
    var finto = function () {
      w.__micAperture++;
      var c = w.__micCtx || (w.__micCtx = new w.AudioContext()), dst = c.createMediaStreamDestination();
      w.__micTracce = w.__micTracce.concat(dst.stream.getTracks());
      return Promise.resolve(dst.stream);
    };
    try { Object.defineProperty(md, "getUserMedia", { configurable: true, value: finto }); } catch (e) { md.getUserMedia = finto; }
  }
  // chi suona (le voci risentite): durate dei buffer da 22.050 Hz
  function spiaSuoni(w) {
    w.__suonate = [];
    var avvia = w.AudioBufferSourceNode.prototype.start;
    w.AudioBufferSourceNode.prototype.start = function () { if (this.buffer && this.buffer.sampleRate === 22050) w.__suonate.push({ ora: Date.now(), dur: this.buffer.duration }); return avvia.apply(this, arguments); };
  }
  function prima(db, extra) {
    return function (w) {
      TB.prima({ ms: 300 })(w);
      w.__TV_PROVA = Object.assign({ db: db, avvisi: [], ultima: function (r) { w.__ultima = r; } }, extra || {});
      try { w.indexedDB.deleteDatabase(db); } catch (e) {}
      micFinto(w); spiaSuoni(w);
    };
  }
  function tv(w) { return w.document.querySelector(".tv"); }
  function tasto(w, re) { return [].find.call(w.document.querySelectorAll(".tv button"), function (b) { return re.test(b.textContent) && b.offsetParent && !b.disabled; }); }
  async function tocca(w, re, ms) { var b = await W.aspetta(function () { return tasto(w, re); }, ms || 5000); if (!b) no("non trovo il tasto " + re + " («" + (tv(w) ? tv(w).innerText.replace(/\s+/g, " ").slice(0, 160) : T(w).slice(0, 120)) + "»" + (w.__TV_PROVA && w.__TV_PROVA.avvisi && w.__TV_PROVA.avvisi.length ? "; avvisi: " + w.__TV_PROVA.avvisi.join(" / ") : "") + ")"); await W.dorme(500); b.click(); return b; }   // (mezzo secondo come una persona: un tocco subito dopo che i tasti cambiano non vale)
  function statoTx(w) { var p = w.document.querySelector(".tv-stato"); return p ? p.innerText.replace(/\s+/g, " ") : ""; }
  function numero(w) { var b = w.document.querySelector(".tv-num b"); return b ? b.textContent : ""; }
  async function attendiFermo(w) { if (!await W.aspetta(function () { return /✅|Tocca «Registra»|Non ho sentito/.test(statoTx(w)) && !/Registro|Un attimo/.test(statoTx(w)); }, 8000)) no("non finisce di salvare («" + statoTx(w) + "»)"); await W.dorme(300); }
  async function registraNumero(w, sn, pausa, sd) {   // Registra, il numero, «Ora il modo di dire», il modo di dire, Fatto
    await tocca(w, /Registra/);
    if (!await W.aspetta(function () { return /Registro/.test(statoTx(w)); }, 5000)) no("la registrazione non parte («" + statoTx(w) + "»)");
    await W.dorme(250); w.__parla(sn); await W.dorme(sn * 1000 + pausa);
    await tocca(w, /Ora il modo di dire/);
    w.__parla(sd, 190); await W.dorme(sd * 1000 + 450);
    await tocca(w, /Fatto/);
    await attendiFermo(w);
  }
  function rileggi(w) { return w.SGTombolaVoce._rileggi(); }
  // il volume della parte parlata di un pezzo (dB, i 10 ms più forti in media)
  function volume(pcm) {
    var fr = 220, l = []; for (var k = 0; k + fr <= pcm.length; k += fr) { var s = 0; for (var i = k; i < k + fr; i++) s += (pcm[i] / 32768) * (pcm[i] / 32768); l.push(10 * Math.log10(s / fr + 1e-12)); }
    l.sort(function (a, b) { return b - a; }); var m = l.slice(0, Math.max(1, Math.floor(l.length / 2))); return m.reduce(function (a, b) { return a + b; }, 0) / m.length;
  }
  async function apriDalProfilo(P) {
    if (!await W.aspetta(function () { return W.clicca(P, /Profilo/, ".menu-sotto button, .ms-menu button, button"); }, 6000)) no("non trovo il Profilo");
    var b = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".st-tasto"), function (x) { return /Voce della Tombola/.test(x.textContent); }); }, 5000);
    if (!b) no("nel profilo di IL PAPPONE non c'è «🎙️ Voce della Tombola»");
    b.click();
    if (!await W.aspetta(function () { return tv(P); }, 10000)) no("lo strumento non si apre («" + T(P).slice(0, 140) + "»)");
    await W.aspetta(function () { return /su 90/.test((P.document.querySelector(".tv-conto") || {}).textContent || ""); }, 4000);
  }

  W.TV = { prima: prima, apriDalProfilo: apriDalProfilo, registraNumero: registraNumero, tocca: tocca, statoTx: statoTx, attendiFermo: attendiFermo, PAPPONE: PAPPONE };   // (le usano le foto: tombola/foto-voce.js)

  COPIONE.aggiungi("tv1", { nome: "La voce della Tombola: registra numero e modo di dire, pulisce, risente, rifai, premio, elenco, file per il computer", fai: async function () {
    var wavPreso = null;
    var P = await W.apriTel("Voce1", { x: 0, profilo: PAPPONE, prima: prima("sg-tv-prova-1", { scarica: function (w, fine) { wavPreso = w; fine(); } }) });
    await W.aspetta(function () { return A.tessera(P, "Tombola"); }, 6000);
    await apriDalProfilo(P);
    // la scheda dell'1: numero enorme, napoletano, italiano
    if (numero(P) !== "1") no("la prima scheda non è l'1 («" + numero(P) + "»)");
    var nap = P.document.querySelector(".tv-nap").textContent, nb = P.document.querySelector(".tv-num b");
    if (!/Italia/.test(nap)) no("sotto l'1 non c'è il modo di dire («" + nap + "»)");
    var h = nb.getBoundingClientRect().height, H = P.innerHeight;
    if (h < H * 0.25) no("il numero è piccolo: " + Math.round(h) + " px su " + H);
    // 1) registra l'1: numero 0,6 s, pausa 0,7 s, modo di dire 1,1 s
    var s0 = P.__suonate.length;
    await registraNumero(P, 0.6, 700, 1.1);
    var ix = await rileggi(P);
    if (!ix.n01 || !ix.d01) no("dopo «Fatto» non ci sono numero e modo di dire (" + Object.keys(ix).join(",") + ")");
    var r = P.__ultima; if (!r || !r.pezzi || !r.pezzi[1]) no("la pulizia non ha dato due pezzi (" + JSON.stringify(r && r.avvisi) + ")");
    var dn = r.pezzi[0].ms, dd = r.pezzi[1].ms;
    if (dn < 650 || dn > 1050) no("il numero pulito dura " + dn + " ms (la voce era 600 ms: silenzi non tolti o tagliati male)");
    if (dd < 1150 || dd > 1550) no("il modo di dire pulito dura " + dd + " ms (la voce era 1.100 ms)");
    var vn = volume(r.pezzi[0].pcm), vd = volume(r.pezzi[1].pcm);
    if (Math.abs(vn - vd) > 3 || vn < -24 || vn > -13) no("volumi diversi o fuori misura: numero " + vn.toFixed(1) + " dB, modo di dire " + vd.toFixed(1) + " dB");
    if (!await W.aspetta(function () { return P.__suonate.length >= s0 + 2; }, 3000)) no("dopo «Fatto» non si risente subito (" + (P.__suonate.length - s0) + " pezzi)");
    if (!/✅/.test(statoTx(P)) || !P.document.querySelector(".tv-fatta") || P.document.querySelector(".tv-fatta").style.display === "none") no("la scheda non dice «✅» («" + statoTx(P) + "»)");
    // si risente col tasto
    s0 = P.__suonate.length; await tocca(P, /Ascolta/); if (!await W.aspetta(function () { return P.__suonate.length >= s0 + 2; }, 3000)) no("«▶ Ascolta» non suona");
    // 2) Avanti: il 2, stavolta senza il tocco in mezzo (Stop): il taglio lo trova da solo
    await tocca(P, /Avanti: 2/); await W.dorme(300);
    if (numero(P) !== "2") no("«Avanti» non va al 2 («" + numero(P) + "»)");
    await tocca(P, /Registra/); await W.aspetta(function () { return /Registro/.test(statoTx(P)); }, 5000);
    await W.dorme(250); P.__parla(0.5); await W.dorme(1100); P.__parla(0.9, 190); await W.dorme(1300);
    await tocca(P, /Stop/); await attendiFermo(P);
    ix = await rileggi(P); r = P.__ultima;
    if (!ix.n02 || !ix.d02) no("con «Stop» senza il tocco in mezzo non si salvano i due pezzi");
    if (!/Tagliato da solo/.test(statoTx(P))) no("non avvisa che ha tagliato da solo («" + statoTx(P) + "»)");
    if (r.pezzi[0].ms > 900) no("il taglio da solo ha messo nel numero anche il modo di dire (" + r.pezzi[0].ms + " ms)");
    // 3) Rifai: butta e registra subito; stavolta solo il numero
    await tocca(P, /Rifai/);
    if (!await W.aspetta(function () { return /Registro/.test(statoTx(P)); }, 5000)) no("«Rifai» non riparte a registrare");
    await W.dorme(250); P.__parla(0.5); await W.dorme(900);
    await tocca(P, /Stop/); await attendiFermo(P);
    ix = await rileggi(P);
    if (!ix.n02 || ix.d02) no("dopo «Rifai» col solo numero il modo di dire vecchio resta (" + Object.keys(ix).join(",") + ")");
    if (!/solo il numero/.test(statoTx(P))) no("non dice «(solo il numero)» («" + statoTx(P) + "»)");
    // 4) il silenzio: niente salvato
    await tocca(P, /Avanti: 3/); await W.dorme(200);
    await tocca(P, /Registra/); await W.aspetta(function () { return /Registro/.test(statoTx(P)); }, 5000); await W.dorme(1200);
    await tocca(P, /Stop/); await attendiFermo(P);
    ix = await rileggi(P);
    if (ix.n03) no("un silenzio è stato salvato come voce");
    if (!/Non ho sentito/.test(statoTx(P))) no("il silenzio non dice «Non ho sentito la voce» («" + statoTx(P) + "»)");
    // 5) l'elenco: l'1 e il 2 verdi; poi l'Ambo (un pezzo solo, niente «Ora il modo di dire»)
    P.document.querySelector(".tv-conto").click(); await W.dorme(300);
    var el = P.document.querySelector(".tv-elenco"); if (!el || el.hidden) no("l'elenco dei numeri non si apre");
    var verdi = [].filter.call(el.querySelectorAll(".tv-el-g button.ok"), function (b) { return true; }).map(function (b) { return b.textContent; });
    if (verdi.join(",") !== "1,2") no("nell'elenco i fatti sono " + verdi.join(",") + " (dovevano essere 1,2)");
    var amb = [].find.call(el.querySelectorAll(".tv-el-g button"), function (b) { return /Ambo/.test(b.textContent); }); amb.click(); await W.dorme(300);
    if (!/AMBO/.test(numero(P))) no("l'Ambo non si apre («" + numero(P) + "»)");
    await tocca(P, /Registra/); await W.aspetta(function () { return /Registro/.test(statoTx(P)); }, 5000);
    if (tasto(P, /Ora il modo di dire/)) no("sul premio c'è «Ora il modo di dire»");
    await W.dorme(250); P.__parla(0.5, 220); await W.dorme(900); await tocca(P, /Fatto/); await attendiFermo(P);
    ix = await rileggi(P); if (!ix["p-ambo"]) no("l'Ambo non si salva");
    // 6) 📤 il file per il computer
    if (!P.document.querySelector(".tv-conto.manda")) no("il conto non dice che ci sono voci da mandare");
    P.document.querySelector(".tv-conto").click(); await W.dorme(300);
    await tocca(P, /Manda al computer/);
    if (!await W.aspetta(function () { return wavPreso; }, 5000)) no("«📤 Manda al computer» non fa il file");
    var buf = await wavPreso.blob.arrayBuffer(), dv = new DataView(buf), u8 = new Uint8Array(buf);
    function str(o, n) { return String.fromCharCode.apply(null, u8.subarray(o, o + n)); }
    if (str(0, 4) !== "RIFF" || str(8, 4) !== "WAVE") no("il file non è un .wav");
    var o = 12, el2 = null, dati = 0, sr = 0;
    while (o + 8 <= buf.byteLength) { var id = str(o, 4), n = dv.getUint32(o + 4, true); if (id === "fmt ") sr = dv.getUint32(o + 12, true); if (id === "data") dati = n; if (id === "sgvt") el2 = JSON.parse(new TextDecoder().decode(u8.subarray(o + 8, o + 8 + n))); o += 8 + n + (n % 2); }
    if (sr !== 22050 || !el2) no("nel .wav mancano la frequenza giusta o l'elenco (" + sr + ", " + !!el2 + ")");
    var chiavi = el2.clip.map(function (c) { return c[0]; }).join(",");
    if (chiavi !== "n01,d01,n02,p-ambo") no("nel .wav ci sono " + chiavi + " (dovevano essere n01,d01,n02,p-ambo)");
    var ult = el2.clip[el2.clip.length - 1]; if ((ult[1] + ult[2]) * 2 !== dati) no("l'elenco non torna coi dati del .wav");
    if (!/^voce-tombola-2-su-90-premi-1\.wav$/.test(wavPreso.nome)) no("il nome del file è «" + wavPreso.nome + "»");
    await W.dorme(300);
    if (P.document.querySelector(".tv-conto.manda")) no("dopo l'invio il conto dice ancora «da mandare»");
    // 7) uscendo il microfono si chiude
    var el3 = P.document.querySelector(".tv-elenco .tv-x"); if (el3) el3.click(); await W.dorme(200);
    P.document.querySelector(".tv-testa .tv-x").click(); await W.dorme(500);
    if (tv(P)) no("lo strumento non si chiude");
    if (P.__micTracce.some(function (t) { return t.readyState !== "ended"; })) no("uscendo il microfono resta aperto");
    if (!await W.aspetta(function () { return [].some.call(P.document.querySelectorAll(".st-tasto"), function (x) { return /Voce della Tombola/.test(x.textContent); }); }, 4000)) no("uscendo non si torna al profilo");
    var err = (P.__err || []); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return "numero " + dn + " ms + modo di dire " + dd + " ms (voce 600 + 1.100), volume " + vn.toFixed(1) + "/" + vd.toFixed(1) + " dB · taglio da solo · Rifai · silenzio scartato · Ambo · .wav " + Math.round(buf.byteLength / 1024) + " KB con " + el2.clip.length + " pezzi · microfono aperto " + P.__micAperture + " volte, chiuso uscendo";
  } });

  COPIONE.aggiungi("tv2", { nome: "La voce della Tombola nel cartellone: le voci del telefono di IL PAPPONE subito, senza file del sito; «Registra la voce» dal cartellone", fai: async function () {
    var P = await W.apriTel("Voce2", { x: 0, profilo: PAPPONE, prima: function (w) {
      prima("sg-tv-prova-2")(w);
      w.__nn = []; var vero = w.fetch.bind(w);
      w.fetch = function (u, o) { var url = String(u && u.url || u); if (url.indexOf("suoni/tombola/nonno/") >= 0) w.__nn.push(url); return vero(u, o); };
    } });
    var tess = await W.aspetta(function () { return A.tessera(P, "Tombola"); }, 6000); if (!tess) no("non trovo la tessera Tombola");
    tess.click();
    if (!await W.aspetta(function () { return P.SGTombolaVoce; }, 10000)) no("lo strumento non arriva col gioco");
    // le voci registrate (finte: toni da 0,4 s) per tutti i numeri, i modi di dire e i premi
    var pcm = new Int16Array(8820); for (var i = 0; i < pcm.length; i++) pcm[i] = Math.round(6000 * Math.sin(2 * Math.PI * 300 * i / 22050));
    var lav = [];
    for (var n = 1; n <= 90; n++) { var nn = n < 10 ? "0" + n : "" + n; lav.push(P.SGTombolaVoce._scrivi("n" + nn, { pcm: pcm.slice().buffer, sr: 22050, t: 1, ms: 400 })); lav.push(P.SGTombolaVoce._scrivi("d" + nn, { pcm: pcm.slice().buffer, sr: 22050, t: 1, ms: 400 })); }
    ["ambo", "terno", "quaterna", "cinquina", "tombola", "tombolino"].forEach(function (p) { lav.push(P.SGTombolaVoce._scrivi("p-" + p, { pcm: pcm.slice().buffer, sr: 22050, t: 1, ms: 400 })); });
    await Promise.all(lav);
    var bm = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".modo-grande, button"), function (b) { return /Il cartellone/.test(b.textContent) && b.offsetParent; }); }, 5000); bm.click();
    if (!await W.aspetta(function () { return P.document.querySelector(".tb-cartellone"); }, 5000)) no("il cartellone non si apre");
    var c = await W.aspetta(function () { var x = P.document.querySelector(".tb-voce"); return x && /Voce del nonno/.test(x.textContent) ? x : null; }, 4000);
    if (!c) no("con le voci sul telefono (e niente file del sito) non c'è «🗣️ Voce del nonno»");
    var b0 = await W.aspetta(function () { var x = P.document.querySelector(".tb-estrai"); return x && !x.disabled ? x : null; }, 5000);
    var s0 = P.__suonate.length; b0.click();
    if (!await W.aspetta(function () { return P.__suonate.length >= s0 + 2; }, 5000)) no("il nonno (dal telefono) non dice numero e modo di dire (" + (P.__suonate.length - s0) + ")");
    if (P.__nn.length) no("ha cercato i file del sito (" + P.__nn.length + ")");
    // dal cartellone: «🎙️ Registra la voce» apre lo strumento, ✕ torna al cartellone
    var rg = [].find.call(P.document.querySelectorAll(".tb-chip"), function (x) { return /Registra la voce/.test(x.textContent); });
    if (!rg) no("nel cartellone di IL PAPPONE non c'è «🎙️ Registra la voce»");
    rg.click(); if (!await W.aspetta(function () { return tv(P); }, 4000)) no("dal cartellone lo strumento non si apre");
    await W.aspetta(function () { return /90 su 90/.test((P.document.querySelector(".tv-conto") || {}).textContent || ""); }, 4000);
    if (!/90 su 90/.test(P.document.querySelector(".tv-conto").textContent)) no("lo strumento non vede le 90 voci («" + P.document.querySelector(".tv-conto").textContent + "»)");
    P.document.querySelector(".tv-testa .tv-x").click(); await W.dorme(400);
    if (tv(P) || !P.document.querySelector(".tb-cartellone")) no("chiudendo lo strumento non si torna al cartellone");
    var err = (P.__err || []); if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    try { P.indexedDB.deleteDatabase("sg-tv-prova-2"); } catch (e) {}
    return "voce del nonno dalle voci del telefono (2 pezzi, nessun file cercato) · «🎙️ Registra la voce» dal cartellone e ritorno";
  } });

  COPIONE.aggiungi("tv3", { nome: "La voce della Tombola: chi non è IL PAPPONE non ha il tasto né lo strumento", fai: async function () {
    var aperti = [];
    var P = await W.apriTel("Giulia", { x: 0, prima: function (w) {
      TB.prima({ ms: 300 })(w);
      var o = w.indexedDB.open.bind(w.indexedDB); w.indexedDB.open = function (n, v) { aperti.push(n); return o(n, v); };
    } });
    await W.dorme(1500);
    if (!await W.aspetta(function () { return W.clicca(P, /Profilo/, ".menu-sotto button, .ms-menu button, button"); }, 6000)) no("non trovo il Profilo");
    await W.dorme(800);
    if ([].some.call(P.document.querySelectorAll(".st-tasto"), function (x) { return /Voce della Tombola/.test(x.textContent); })) no("Giulia ha il tasto «Voce della Tombola»");
    if (P.SGTombolaVoce && P.SGTombolaVoce.puo()) no("lo strumento dice che Giulia può usarlo");
    if (aperti.indexOf("sg-tombola-voce") >= 0) no("il cassetto della voce si apre anche per Giulia");
    return "niente tasto, niente strumento, nessun cassetto (" + (aperti.join(",") || "nessun IndexedDB") + ")";
  } });
})();
