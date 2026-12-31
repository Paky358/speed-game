// 🔊 PROVE DELLE VOCI D'INGRESSO (31 dic 2026; js/cuore/voci.js, decisioni in docs/voci-saletta.md). Tutto MUTO: il motore del suono è finto
// (motoreVoci) e segna quando una voce partirebbe e quando finisce (w.__suoni). Profili, amici e microfono finti.
// Uso: prova.js --porta <porta> --carica voci/prove.js,senza-lancio.js --prova vo1,vo2,vo3,vo4,vo5,vo6,vo7 --timeout 200
// vo1 due ingressi insieme: stesso ordine dappertutto, mai accavallate; Ripeti e il suo freno; il gettone giusto; interruttore; ricarica
// vo2 chi arriva dal link non ha ancora toccato: «Tocca lo schermo», al tocco parte; se non tocca la voce si butta
// vo3 nella Sala: cambiando gioco le voci non ripartono; chi arriva a partita cominciata si sente al ritorno in saletta
// vo4 lo shop: ospite, monete che mancano, doppio tocco, senza rete, comprata e usata, nessuna voce
// vo5 la registrata: 3 secondi, silenzio, microfono negato, pagata due volte; viaggia, chi arriva dopo la sente, dati falsi buttati
// vo6 «Trova la partita» e partite col Bot: niente voci
// vo7 i 15 file ci sono, si aprono e durano quanto scritto; il testo della registrata torna uguale, i dati strani si scartano
(function () { "use strict";
  var W = window, A = COPIONE.aiuti; function no(p) { throw new Error(p); }
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (n, L, H, x) { var f = document.getElementById("tel-" + n); if (!f) return; f.style.width = L + "px"; f.style.height = H + "px"; f.style.left = (x || 0) + "px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); };
  function motoreVoci(o) { o = o || {}; return function (w) {
    var t0 = Date.now(), nodo = function (x) { x = x || {}; x.connect = function () {}; x.disconnect = function () {}; return x; };
    var par = function (v) { return { value: v, setValueAtTime: function () { return this; }, exponentialRampToValueAtTime: function () { return this; }, linearRampToValueAtTime: function () { return this; }, cancelScheduledValues: function () { return this; }, setTargetAtTime: function () { return this; } }; };
    w.__suoni = []; w.__eventi = []; w.__bloccato = !!o.bloccato; w.__toccato = false;
    w.addEventListener("sg-voce", function (e) { w.__eventi.push(Object.assign({ t: Date.now() }, e.detail)); });
    ["pointerup", "click", "touchend"].forEach(function (ev) { w.addEventListener(ev, function () { w.__toccato = true; }, true); });
    function F() { var c = this; this.sampleRate = 48000; this.destination = nodo(); this._s = w.__bloccato ? "suspended" : "running"; Object.defineProperty(this, "state", { get: function () { return c._s; } }); Object.defineProperty(this, "currentTime", { get: function () { return (Date.now() - t0) / 1000; } }); }
    F.prototype.resume = function () { if (!w.__bloccato || w.__toccato) this._s = "running"; return Promise.resolve(); };
    F.prototype.suspend = function () { return Promise.resolve(); }; F.prototype.addEventListener = function () {};
    F.prototype.createOscillator = function () { return nodo({ frequency: par(1), detune: par(0), start: function () {}, stop: function () {} }); };
    F.prototype.createGain = function () { return nodo({ gain: par(1) }); };
    F.prototype.createBiquadFilter = function () { return nodo({ frequency: par(1), Q: par(1), gain: par(0) }); };
    F.prototype.createDynamicsCompressor = function () { return nodo({ threshold: par(0), ratio: par(1), knee: par(0), attack: par(0), release: par(0) }); };
    F.prototype.createBuffer = function (c, n, hz) { var d = new w.Float32Array(n); return { duration: n / hz, _d: d, getChannelData: function () { return d; } }; };
    F.prototype.decodeAudioData = function (a, si, no) { return new w.OfflineAudioContext(1, 1, 44100).decodeAudioData(a, si, no); };
    F.prototype.createBufferSource = function () { var s = nodo({ buffer: null, start: function () { if (!s.buffer) return; var x = { da: Date.now(), dur: s.buffer.duration, su: true }; if (s.buffer.duration > 0.3 && s.buffer.duration < 3.2) w.__suoni.push(x);
      var fine = function () { if (!x.su) return; x.su = false; x.a = Date.now(); if (s.onended) s.onended(); }; s.stop = fine; setTimeout(fine, s.buffer.duration * 1000); }, stop: function () {} }); return s; };
    F.prototype.createMediaStreamSource = function () { return nodo(); };
    F.prototype.createScriptProcessor = function (N) { var n = nodo(), k = 0, t = setInterval(function () { if (!n.onaudioprocess) { if (k) clearInterval(t); return; } var d = new w.Float32Array(N), m = w.__voceFinta || function () { return 0; };
      for (var i = 0; i < N; i++) d[i] = m((k * N + i) / 48000); k++; n.onaudioprocess({ inputBuffer: { getChannelData: function () { return d; } } }); }, N / 48); return n; };
    w.AudioContext = F; w.webkitAudioContext = F;
    w.__mic = { chiesti: 0, aperti: 0 };
    Object.defineProperty(w.navigator, "mediaDevices", { configurable: true, value: { getUserMedia: function () { w.__mic.chiesti++; if (w.__micNo) return Promise.reject(Object.assign(new Error("no"), { name: "NotAllowedError" })); w.__mic.aperti++; return Promise.resolve({ getTracks: function () { return [{ stop: function () { w.__mic.aperti--; } }]; } }); } } });
  }; }
  function parti(w) { return w.__eventi.filter(function (e) { return e.fase === "parte"; }); }
  function chi(w) { return parti(w).map(function (e) { return e.id + ":" + e.v; }).join(" "); }
  function accavallate(w) { var s = w.__suoni.slice().sort(function (a, b) { return a.da - b.da; }); for (var i = 1; i < s.length; i++) if (!s[i - 1].a || s[i].da < s[i - 1].a) return true; return false; }
  function mio(w) { return w.document.querySelector(".sf-fila .sf-g.tu"); }
  function tasto(w, r, dove) { return [].filter.call(w.document.querySelectorAll(dove || "button"), function (b) { return r.test(b.textContent) && b.getClientRects().length; })[0]; }
  function errori() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" | ")); }
  function prof(v, m) { return { voci: v, coins: m == null ? 5000 : m }; }
  W.VOCI_AIUTI = { motoreVoci: motoreVoci, prof: prof, mio: mio, tasto: tasto };

  COPIONE.aggiungi("vo1", { nome: "Voci: due ingressi insieme, ripeti e freno, interruttore, ricarica", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true, prima: motoreVoci(), profilo: prof({ scelta: "capo", mie: ["capo"] }) }), C = await W.apriStanza(P, "Mini Asta del Fanta"), h = "gioco=astafanta&stanza=" + C;
    if (!await W.aspetta(function () { return parti(P).length === 1; }, 6000)) no("chi apre non sente la sua voce: " + JSON.stringify(P.__eventi));
    var due = await Promise.all([W.apriTel("Giulia", { hash: h, x: 430, senzaVecchiaSala: true, prima: motoreVoci(), profilo: prof({ scelta: "nonna" }) }), W.apriTel("Luca", { hash: h, x: 900, senzaVecchiaSala: true, prima: motoreVoci(), profilo: prof({ scelta: "tenore" }) })]), G = due[0], L = due[1];
    if (!await W.aspetta(function () { return parti(P).length === 3; }, 12000)) no("Paky non ne sente 3: " + chi(P));
    var ultime = function (w) { return parti(w).slice(-1).map(function (e) { return e.id; })[0]; };
    if (!await W.aspetta(function () { return ultime(G) === ultime(P) && ultime(L) === ultime(P); }, 3000)) no("l'ultima voce non è uguale per tutti: " + [chi(P), chi(G), chi(L)].join(" / "));
    var voci = parti(P).map(function (e) { return e.v; }).sort().join(); if (voci !== "capo,nonna,stadio") no("voci sbagliate (il tenore non comprato diventa lo stadio): " + voci);
    var seq = [chi(P), chi(G), chi(L)]; if (seq[0].slice(-seq[1].length) !== seq[1] || seq[0].slice(-seq[2].length) !== seq[2]) no("ordine diverso: " + seq.join(" / "));
    var s = parti(P).slice(-1)[0], sg = parti(G).slice(-1)[0], scarto = Math.abs(s.t - sg.t); if (scarto > 400) no("scarto tra i telefoni " + scarto + " ms");
    await W.dorme(2600);
    // Ripeti: menu sul mio gettone, tutti sentono, il freno
    var gid = parti(P).filter(function (e) { return e.v === "nonna"; })[0].id, prima = parti(P).length;
    mio(G).click(); await W.dorme(300); var r = tasto(G, /Ripeti voce/); if (!r || !tasto(G, /Cambia voce/)) no("niente menu sul mio gettone"); if (!G.document.querySelector(".sf-colori-su")) no("col menu i colori non si aprono");
    r.click(); r.click(); r.click();
    if (!await W.aspetta(function () { return P.document.querySelector(".sf-g.vo-suona .vo-parla") && G.document.querySelector(".sf-g.tu.vo-suona") && L.document.querySelector(".sf-g.vo-suona"); }, 3000)) no("il gettone di chi parla non si illumina dappertutto");
    var n = P.document.querySelector(".sf-g.vo-suona").getAttribute("aria-label"); if (!/^Giulia/.test(n)) no("si illumina il gettone sbagliato: " + n);
    if (!r.disabled) no("il tasto Ripeti resta acceso mentre suona");
    var reteG = W.reteDi ? null : G.__reti[G.__reti.length - 1]; if (reteG) for (var i = 0; i < 6; i++) reteG.invia({ t: "__voce", v: "nonna" });   // (chi prova a farlo a raffica a mano: il freno è di chi ospita)
    await W.dorme(3500); if (parti(P).length !== prima + 1) no("il freno non tiene: " + (parti(P).length - prima) + " ripetizioni"); if (parti(L).slice(-1)[0].id !== gid) no("Luca non sente la ripetizione");
    if (P.document.querySelector(".vo-suona")) no("il gettone resta acceso");
    if (!await W.aspetta(function () { return !r.disabled; }, 3000)) no("il tasto Ripeti non torna"); r.click(); if (!await W.aspetta(function () { return parti(P).length === prima + 2; }, 3000)) no("dopo il freno non si ripete più");
    mio(G).click(); await W.dorme(200); if (G.document.querySelector(".vo-menu") || G.document.querySelector(".sf-colori-su")) no("il secondo tocco non chiude");
    await W.dorme(4300);
    // Luca spegne le voci sul suo telefono; Paky ripete la sua
    L.localStorage.setItem("sg-voci", "no"); var nl = L.__suoni.length; mio(P).click(); await W.dorme(200); tasto(P, /Ripeti voce/).click();
    if (!await W.aspetta(function () { return G.__eventi.slice(-1)[0].id === "host" && L.__eventi.slice(-1)[0].fase === "finita"; }, 5000)) no("la ripetizione di chi ospita non arriva"); if (L.__suoni.length !== nl || !L.__eventi.some(function (e) { return e.fase === "muta" && e.id === "host"; })) no("a voci spente suona lo stesso"); mio(P).click();
    // rientro dopo una ricarica: né chi entra né chi ospita ripartono
    await W.dorme(600); var pr = parti(P).length; G = await W.ricarica("Giulia", { x: 430, hash: h, senzaVecchiaSala: true, prima: motoreVoci() }); if (!await W.aspetta(function () { return mio(G); }, 12000)) no("Giulia non rientra"); await W.dorme(3500);
    if (parti(P).length !== pr) no("la ricarica rifà partire la voce"); 
    [P, G, L].forEach(function (w, i) { if (accavallate(w)) no("voci accavallate sul telefono " + i); }); errori();
    return "3 telefoni, stesso ordine (" + seq[0] + "), scarto " + scarto + " ms, mai accavallate; ripeti con freno, gettone giusto, interruttore, ricarica muta";
  } });

  COPIONE.aggiungi("vo2", { nome: "Voci: chi arriva dal link e non ha ancora toccato", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true, prima: motoreVoci() }), C = await W.apriStanza(P, "Mini Asta del Fanta"), h = "gioco=astafanta&stanza=" + C; await W.dorme(4000);
    var G = await W.apriTel("Giulia", { hash: h, x: 430, senzaVecchiaSala: true, prima: motoreVoci({ bloccato: true }), profilo: prof({ scelta: "robot" }) });
    if (!await W.aspetta(function () { return parti(P).length === 2; }, 9000)) no("Paky non sente Giulia: " + chi(P));
    if (!await W.aspetta(function () { return /Tocca lo schermo per sentire/.test(W.testo(G)); }, 3000)) no("Giulia non legge «Tocca lo schermo»"); if (G.__suoni.length) no("ha suonato senza tocco");
    await W.scatta("Giulia", "vo-tocca"); G.document.body.dispatchEvent(new G.MouseEvent("click", { bubbles: true }));
    if (!await W.aspetta(function () { return parti(G).length === 1 && G.__suoni.length === 1; }, 2000)) no("al tocco la voce non parte"); await W.dorme(400); if (/Tocca lo schermo per sentire/.test(W.testo(G))) no("la scritta resta");
    var L = await W.apriTel("Luca", { hash: h, x: 900, senzaVecchiaSala: true, prima: motoreVoci({ bloccato: true }) });
    if (!await W.aspetta(function () { return parti(G).length === 2; }, 9000)) no("chi ha già toccato non sente il prossimo");
    if (!await W.aspetta(function () { return L.__eventi.some(function (e) { return e.fase === "saltata"; }); }, 16000)) no("chi non tocca mai: la voce non si butta"); await W.dorme(500); if (/Tocca lo schermo per sentire/.test(W.testo(L))) no("a Luca la scritta resta");
    L.document.body.dispatchEvent(new L.MouseEvent("click", { bubbles: true })); await W.dorme(1500); if (L.__suoni.length) no("voce in ritardo"); errori();
    return "senza tocco non suona e lo dice; al tocco parte; dopo 10 secondi si butta, niente voci in ritardo";
  } });

  COPIONE.aggiungi("vo3", { nome: "Voci nella Sala: cambio gioco, arrivo a partita in corso", fai: async function () {
    var o = function (n, x, hash) { return { x: x, hash: hash || null, salaSempre: true, senzaVecchiaSala: true, prima: motoreVoci(), profilo: prof({ scelta: n }) }; };
    var P = await W.apriTel("Paky", o("robot", 0)); await W.aspetta(function () { return P.document.querySelector(".home [data-gioco]"); }, 15000);
    P.SGCuore.sceltoModo(P.SGCuore.giocoDa("tris"), { modo: "online" });
    var S = await W.aspetta(function () { var c = P.SGCuore.sala && P.SGCuore.sala.codice; return /^[A-Z0-9]{4}$/.test(c || "") ? c : null; }, 15000); if (!S) no("niente Sala");
    var G = await W.apriTel("Giulia", o("nonna", 430, "sala=" + S));
    if (!await W.aspetta(function () { return parti(P).length === 2 && parti(G).length >= 1; }, 15000)) no("due voci nella Sala: " + chi(P) + " / " + chi(G)); await W.dorme(2500);
    // cambio gioco: nessuna voce nuova
    var c = P.document.querySelector(".sl-cambia"); if (c && !c.hidden) { c.click(); await W.dorme(500); } P.SGCuore.salaPreparaGioco(P.SGCuore.giocoDa("drop4"));
    if (!await W.aspetta(function () { return P.SGCuore.sala.gioco === "drop4" && P.document.querySelector(".saletta-schermo .sl-go") && G.document.querySelector(".saletta-schermo .sf-g.tu"); }, 12000)) no("il cambio gioco non arriva («" + W.testo(P).slice(0, 80) + "»)");
    await W.dorme(4500); if (parti(P).length !== 2) no("cambiando gioco le voci ripartono: " + chi(P));
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 6000)) no("niente Comincia"); if (!await W.aspetta(function () { return !P.document.querySelector(".saletta-schermo"); }, 9000)) no("la partita non comincia"); await W.dorme(1000);
    var L = await W.apriTel("Luca", o("stadio", 900, "sala=" + S)); await W.dorme(6000);
    if (parti(P).length !== 2) no("la voce di chi arriva tardi parte durante la partita: " + chi(P));
    P.SGCuore.sala.inGioco = null; P.SGCuore.sala.fase = "lobby";   // (la partita è finita, si torna nella Sala)
    if (!await W.aspetta(function () { return parti(P).length === 3; }, 5000)) no("a partita finita la voce di Luca non si sente"); errori();
    return "2 voci entrando, zero cambiando gioco, quella di chi arriva tardi aspetta la fine della partita (" + chi(P) + ")";
  } });

  async function profiloSu(w) { await W.aspetta(function () { return w.document.querySelector(".home [data-gioco]"); }, 15000); if (!await W.aspetta(function () { return W.clicca(w, /Profilo/, ".menu-sotto button"); }, 5000)) no("niente Profilo («" + W.testo(w).slice(0, 90) + "»)"); var r = await W.aspetta(function () { return w.document.querySelector(".st-voci"); }, 5000); if (!r) no("nel Profilo non c'è «Voci d'ingresso» («" + W.testo(w).slice(0, 120) + "»)"); return r; }
  function carta(w, n) { return [].filter.call(w.document.querySelectorAll(".vo-c"), function (c) { return c.querySelector("b").textContent === n; })[0]; }
  W.VOCI_AIUTI.profiloSu = profiloSu; W.VOCI_AIUTI.carta = carta;
  COPIONE.aggiungi("vo4", { nome: "Voci: lo shop, con e senza monete, ospite, senza rete", fai: async function () {
    var O = await W.apriTel("Ospite", { x: 0, profilo: false, senzaVecchiaSala: true, prima: motoreVoci() });
    if (!await W.aspetta(function () { return O.document.querySelector(".bp-come .bp-ing-nome"); }, 9000)) no("niente «Come ti chiami?»"); W.clicca(O, /Gioca/, ".bp-gioca");
    (await profiloSu(O)).click(); await W.dorme(500); if (O.document.querySelectorAll(".vo-c").length !== 15) no("non sono 15");
    carta(O, "La nonna").querySelector(".vo-p").click(); if (O.SGCuore.voci.mia() !== "nonna") no("l'ospite non usa la gratis");
    carta(O, "Il tenore").querySelector(".vo-p").click(); await W.dorme(300); if (!/salva il tuo profilo/.test(W.testo(O))) no("all'ospite non si dice di salvare il profilo"); await W.scatta("Ospite", "vo-ospite"); if (O.SGCuore.voci.mia() !== "nonna") no("l'ospite ha il tenore"); tasto(O, /Non ora/).click();
    O.document.querySelector(".vo-registra").click(); await W.dorme(300); if (O.__mic.chiesti || !/registrare la tua voce salva/.test(W.testo(O))) no("l'ospite può registrare"); tasto(O, /Non ora/).click();
    carta(O, "Il tenore").querySelector(".vo-senti").click(); if (!await W.aspetta(function () { return O.__suoni.length === 1; }, 3000)) no("l'ospite non può ascoltare");
    // col profilo: 2.600 monete
    var P = await W.apriTel("Paky", { x: 430, senzaVecchiaSala: true, prima: motoreVoci(), profilo: prof(null, 2600) }), fp = P.__fp; W.misuraTel("Paky", 360, 780, 430);
    (await profiloSu(P)).click(); await W.dorme(500); if (!/2\.600/.test(P.document.querySelector(".vo-soldi").textContent)) no("saldo: " + P.document.querySelector(".vo-soldi").textContent);
    var compra = async function (n) { carta(P, n).querySelector(".vo-p").click(); await W.dorme(900); return tasto(P, /Compra per/); };
    if (await compra("Il tenore")) no("lascia comprare senza monete"); if (!/mancano 400 Speed Coins/.test(P.document.body.textContent)) no("non dice quante ne mancano"); if (fp.coins !== 2600) no("monete toccate");
    P.__reteGiu = true; (await compra("Ancora tu")).click(); await W.dorme(500); if (fp.coins !== 2600 || P.SGCuore.voci.mia() !== "stadio") no("senza rete ha pagato o preso la voce"); if (!/riprova/.test(P.document.body.textContent)) no("senza rete non lo dice"); P.__reteGiu = false;
    var b = await compra("Ancora tu"); await W.scatta("Paky", "vo-compra"); b.click(); b.click(); await W.dorme(600);
    if (fp.coins !== 100 || (BR.pagate || []).length !== 1) no("doppio tocco: monete " + fp.coins + ", pagamenti " + JSON.stringify(BR.pagate)); if (P.SGCuore.voci.mia() !== "ancoratu") no("comprata ma non usata");
    if (!/La tua/.test(carta(P, "Ancora tu").textContent) || !/100/.test(P.document.querySelector(".vo-soldi").textContent)) no("la carta o il saldo non cambiano");
    carta(P, "Il robot").querySelector(".vo-p").click(); if (P.SGCuore.voci.mia() !== "robot") no("non passa al robot"); carta(P, "Ancora tu").querySelector(".vo-p").click(); await W.dorme(300); if (P.SGCuore.voci.mia() !== "ancoratu" || fp.coins !== 100) no("riusare la comprata costa");
    P.document.querySelector(".vo-nes").click(); if (P.SGCuore.voci.mia() !== "") no("nessuna voce non vale"); P = await W.ricarica("Paky", { x: 430, senzaVecchiaSala: true, prima: motoreVoci() }); await profiloSu(P); if (P.SGCuore.voci.mia() !== "" ) no("dopo la ricarica la scelta si perde"); errori();
    return "ospite: gratis sì, comprare e registrare no; 2.600 monete: tenore no (mancano 400), senza rete non paga, doppio tocco paga una volta (restano 100), riusarla è gratis, nessuna voce resta dopo la ricarica";
  } });

  COPIONE.aggiungi("vo5", { nome: "Voci: la registrata", fai: async function () {
    var tono = function (hz) { return function (t) { return t < 0.4 ? 0.001 * Math.sin(t * 900) : 0.12 * Math.sin(2 * Math.PI * hz * t) * (0.6 + 0.4 * Math.sin(t * 9)); }; };
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true, prima: motoreVoci(), profilo: prof({ scelta: "robot" }) }), C = await W.apriStanza(P, "Mini Asta del Fanta"), h = "gioco=astafanta&stanza=" + C;
    var G = await W.apriTel("Giulia", { hash: h, x: 430, senzaVecchiaSala: true, prima: motoreVoci(), profilo: prof({ scelta: "nonna" }, 12000) }), fp = G.__fp; W.misuraTel("Giulia", 360, 780, 430);
    if (!await W.aspetta(function () { return parti(P).length === 2 && mio(G); }, 12000)) no("non partono le prime due: " + JSON.stringify(P.__eventi) + " / " + JSON.stringify(G.__eventi) + " mio " + !!mio(G) + " " + W.erroriTel().join()); await W.dorme(2500);
    mio(G).click(); await W.dorme(300); await W.scatta("Giulia", "vo-menu"); tasto(G, /Cambia voce/).click(); await W.dorme(300); var F = G.document.querySelector(".vo-foglio"); if (!F || !G.document.querySelector(".saletta-schermo")) no("il foglio non si apre sopra la saletta");
    var reg = function () { G.document.querySelector(".vo-registra").click(); }, tondo = function () { return G.document.querySelector(".vo-d"); }, dice = function () { return G.document.querySelector(".vo-reg b.t").textContent; };
    reg(); await W.dorme(200); if (G.__mic.chiesti) no("il microfono si chiede prima del tocco"); G.__micNo = true; tondo().click(); if (!await W.aspetta(function () { return /bloccato/.test(dice()); }, 3000)) no("microfono negato: " + dice()); await W.scatta("Giulia", "vo-micno"); G.__micNo = false;
    G.__voceFinta = function () { return 0.0005; }; tondo().click(); if (!await W.aspetta(function () { return /Non ho sentito/.test(dice()); }, 6000)) no("il silenzio passa: " + dice());
    G.__voceFinta = tono(220); var t0 = Date.now(); tondo().click(); await W.dorme(1500); await W.scatta("Giulia", "vo-parla"); if (!await W.aspetta(function () { return tasto(G, /Usa questa voce/); }, 6000)) no("a 3 secondi non si ferma: " + dice()); var ci = Date.now() - t0; if (G.__mic.aperti) no("il microfono resta acceso");
    await W.scatta("Giulia", "vo-riascolta"); var ns = G.__suoni.length; tasto(G, /Riascolta/).click(); await W.dorme(300); if (G.__suoni.length !== ns + 1) no("non si riascolta"); var dur = G.__suoni[ns].dur; if (dur > 3 || dur < 2.3) no("dura " + dur);
    tasto(G, /Rifai/).click(); await W.dorme(700); tondo().click(); if (!await W.aspetta(function () { return tasto(G, /Usa questa voce/); }, 4000)) no("fermandola prima non va"); if (fp.coins !== 12000) no("le prove costano");
    var u = tasto(G, /Usa questa voce/); u.click(); u.click(); await W.dorme(600); if (fp.coins !== 7000 || fp.voci.scelta !== "reg") no("prima conferma: " + fp.coins); var v1 = G.SGCuore.voci.mia(); if (typeof fp.voci.reg !== "string" || fp.voci.reg.length > 32004) no("peso " + fp.voci.reg.length);
    await W.scatta("Giulia", "vo-mia"); G.__voceFinta = tono(330); reg(); await W.dorme(200); tondo().click(); await W.aspetta(function () { return tasto(G, /Usa questa voce/); }, 6000); tasto(G, /Usa questa voce/).click(); await W.dorme(600); if (fp.coins !== 2000) no("la seconda registrazione non si paga: " + fp.coins); var v2 = G.SGCuore.voci.mia(); if (v1 === v2) no("la voce non cambia");
    reg(); await W.dorme(200); tondo().click(); await W.aspetta(function () { return tasto(G, /Ti mancano/); }, 6000); var man = tasto(G, /Ti mancano/); if (!man || !man.disabled || !/3\.000/.test(man.textContent)) no("con 2.000 monete lascia pagare"); G.document.querySelector(".vo-x").click(); if (G.document.querySelector(".vo-foglio")) no("il foglio non si chiude");
    // si sente da tutti, anche da chi arriva dopo
    if (!G.document.querySelector(".vo-menu")) { if (G.document.querySelector(".sf-colori-su")) mio(G).click(); mio(G).click(); await W.dorme(200); } tasto(G, /Ripeti voce/).click();
    if (!await W.aspetta(function () { return parti(P).slice(-1)[0].v === v2 && parti(G).slice(-1)[0].v === v2; }, 6000)) no("la registrata non arriva a Paky: " + chi(P) + " " + JSON.stringify(P.__eventi.slice(-2)));
    var L = await W.apriTel("Luca", { hash: h, x: 900, senzaVecchiaSala: true, prima: motoreVoci() }); if (!await W.aspetta(function () { return parti(L).length === 1; }, 12000)) no("Luca non entra"); await W.dorme(4500);
    if (!tasto(G, /Ripeti voce/)) { mio(G).click(); await W.dorme(200); if (!tasto(G, /Ripeti voce/)) { mio(G).click(); await W.dorme(200); } } tasto(G, /Ripeti voce/).click(); if (!await W.aspetta(function () { return parti(L).slice(-1)[0].v === v2; }, 6000)) no("chi arriva dopo non sente la registrata: " + JSON.stringify(L.__eventi)); await W.dorme(5500);
    // chi manda roba falsa: niente parte, niente si rompe
    var r = L.__reti[L.__reti.length - 1], n = parti(P).length; r.invia({ t: "__voce", v: "r:00000000000000" }); await W.dorme(300); r.invia({ t: "__vodati", h: "00000000000000", d: "<img src=x onerror=alert(1)>" }); r.invia({ t: "__voce", v: "../../x" }); r.invia({ t: "__voce", v: { a: 1 } }); r.invia({ t: "__vodati", h: "00000000000000", d: new Array(200000).join("A") }); await W.dorme(6000);
    if (parti(P).length !== n) no("una voce falsa è partita"); if (accavallate(P) || accavallate(L)) no("accavallate"); errori();
    return "si ferma a 3 s (in " + ci + " ms), silenzio e microfono negato detti, prove gratis, due conferme = 10.000, terza no; la sentono Paky e chi arriva dopo; dati falsi buttati; " + fp.voci.reg.length + " lettere";
  } });

  COPIONE.aggiungi("vo6", { nome: "Voci: niente con gli sconosciuti né col Bot", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true, prima: motoreVoci(), hash: "trova" }); await W.dorme(1500);
    var an = P.document.querySelector(".tp-anno"); if (an) an.click(); await W.dorme(9000); if (P.__eventi.length) no("voce in «Trova la partita»: " + JSON.stringify(P.__eventi)); var tx = W.testo(P).slice(0, 90);
    var B = await W.apriTel("Bruno", { x: 430, senzaVecchiaSala: true, prima: motoreVoci(), hash: "gioco=scopa&modo=bot" }); await W.dorme(6000); if (B.__eventi.length) no("voce nella partita col Bot: " + JSON.stringify(B.__eventi)); errori();
    return "zero voci (si vedeva: «" + tx + "» / «" + W.testo(B).slice(0, 60) + "»)";
  } });

  COPIONE.aggiungi("vo7", { nome: "Voci: i file e il testo della registrata", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, prima: motoreVoci() }), V = P.SGCuore.voci, male = [], somma = 0;
    for (var v of V.LISTA) { var a = await (await fetch("/suoni/voci/" + v.id + ".mp3")).arrayBuffer(); somma += a.byteLength; var b = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(a); if (Math.abs(b.duration - v.d) > 0.12 || b.duration > 2.1) male.push(v.id + " " + b.duration.toFixed(2) + " invece di " + v.d); }
    if (V.LISTA.length !== 15 || male.length) no("file: " + male.join(", "));
    var x = new P.Float32Array(48000 * 4), i; for (i = 0; i < x.length; i++) x[i] = 0.1 * Math.sin(i / 48000 * 6.283 * 300) * (0.5 + 0.5 * Math.sin(i / 9000)); var y = V._lavora(x, 48000), d = V._inTesto(y), z = V._daTesto(d), e = 0, s = 0;
    for (i = 0; i < y.length; i++) { s += y[i] * y[i]; e += Math.pow(y[i] - z[i], 2); } var db = 10 * Math.log10(s / e); if (db < 15) no("la voce compressa è rovinata: " + db.toFixed(1) + " dB"); if (y.length > 48000 || d.length > 32004) no("troppo lunga");
    if (V._lavora(new P.Float32Array(48000), 48000) !== null) no("il silenzio passa");
    var h = V._impronta(d); if (!V._valida({ h: h, d: d })) no("scarta quella buona");
    [{ h: h, d: d + "AAAA" }, { h: "zz", d: d }, { h: h, d: "" }, { h: h, d: { a: 1 } }, null, { h: V._impronta(new Array(4000).join("<b>")), d: new Array(4000).join("<b>") }, { h: V._impronta(new Array(40001).join("A")), d: new Array(40001).join("A") }].forEach(function (m, k) { if (V._valida(m)) no("passa il dato falso " + k); }); errori();
    return "15 file a posto (" + Math.round(somma / 1024) + " KB in tutto), compressa a " + db.toFixed(0) + " dB, 7 dati falsi su 7 scartati";
  } });

  COPIONE.aggiungi("vo8", { nome: "Voci: foto della riga nel Profilo e del menu (saletta a fila, palco, telefono corto)", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true, prima: motoreVoci(), profilo: prof({ scelta: "maggiordomo", mie: ["maggiordomo"] }) }), es = []; W.misuraTel("Paky", 360, 640, 0);
    var r = await profiloSu(P); r.scrollIntoView({ block: "center" }); await W.dorme(500); await W.scatta("Paky", "vo8-profilo"); r.click(); await W.dorme(600); await W.scatta("Paky", "vo8-shop"); P = await W.ricarica("Paky", { x: 0, senzaVecchiaSala: true, prima: motoreVoci() });
    var intero = function (w) { var m = w.document.querySelector(".vo-menu"); if (!m) no("niente menu"); var q = m.getBoundingClientRect(); if (q.left < 0 || q.right > w.innerWidth || q.top < 0 || q.bottom > w.innerHeight) no("il menu esce dallo schermo"); [].forEach.call(m.querySelectorAll("button"), function (b) { var z = b.getBoundingClientRect(), e = w.document.elementFromPoint(z.left + z.width / 2, z.top + z.height / 2); if (!b.contains(e)) no("il menu è coperto da " + (e && e.className)); }); };
    var C = await W.apriStanza(P, "Mini Asta del Fanta"), G = await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 430, senzaVecchiaSala: true, prima: motoreVoci() }); W.misuraTel("Giulia", 360, 780, 430);
    await W.aspetta(function () { return mio(G) && mio(P); }, 12000); await W.dorme(6000); mio(P).click(); mio(G).click(); await W.dorme(400); intero(P); intero(G); await W.scatta("Paky", "vo8-host"); await W.scatta("Giulia", "vo8-amica");
    // la Sala della serata (gli avatar grandi sul palco)
    var Q = await W.apriTel("Sara", { x: 0, salaSempre: true, senzaVecchiaSala: true, prima: motoreVoci() }); W.misuraTel("Sara", 360, 740, 0); var S = await A.apriSalaNuova("Sara"), L = await W.apriTel("Luca", { hash: "sala=" + S, x: 900, salaSempre: true, senzaVecchiaSala: true, prima: motoreVoci() }); await W.dorme(9000); if (chi(Q).split(" ").length !== 2) no("nella Sala non si sentono in due: " + chi(Q));
    if (mio(Q)) es.push("fila anche qui"); else { var a = [].filter.call(Q.document.querySelectorAll(".sl-av:not(.sl-vuoto)"), function (x) { return x.getClientRects().length; }); var U = Q.SGCuore.SL.ultimo, k = Object.keys(U.figure).filter(function (k) { return U.figure[k].p.tu; })[0], n = U.figure[k].nodo, q = n.getBoundingClientRect(); (Q.document.elementFromPoint(q.left + q.width / 2, q.top + q.height * 0.6) || n).dispatchEvent(new Q.MouseEvent("click", { bubbles: true })); await W.dorme(500); await W.scatta("Sara", "vo8-palco"); intero(Q); tasto(Q, /Ripeti voce/).click(); await W.dorme(300); await W.scatta("Sara", "vo8-palco-suona"); es.push("palco ok (" + a.length + ")"); }
    errori(); return es.join() + " · menu intero e toccabile dappertutto";
  } });
})();
