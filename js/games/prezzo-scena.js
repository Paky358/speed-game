/* =========================================================
   «IL PREZZO È GIUSTO!» — i pezzi da vedere e da sentire (window.SGPrezzoScena)
   Li usano il gioco (js/games/prezzo.js) e i giochi a premi (js/games/prezzo-premi-*.js):
   - i prezzi all'italiana: fmtE(1129) = "1.129 €", fmtE(6.99) = "6,99 €"; passo e margine dei prezzi;
   - la scheda del prodotto, il cartellino del prezzo, il sipario «Apriti, sesamo!»;
   - il contachilometri del prezzo che compare cifra per cifra;
   - il pannello che sale dal basso, il tastierino dell'offerta (mai la tastiera del telefono), la barra del tempo;
   - la Ruota del 100 (striscia di numeri che si spinge col dito in giù);
   - i suoni (sipario, campanello del PREZZO GIUSTO, trombone triste, fischi, clic della ruota, «Cento!», cassa) e la vibrazione.
   Regola d'oro dello studio: le animazioni muovono solo transform e opacity. Prefisso delle classi: pz-.
   ========================================================= */
(function () {
  "use strict";

  // ---------------- i numeri e i prezzi ----------------
  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }
  function tondo2(v) { return Math.round((+v || 0) * 100) / 100; }
  // 1129 → "1.129 €", 6.99 → "6,99 €", 0.3 → "0,30 €" (i centesimi solo se ci sono)
  function fmtE(v, senzaEuro) {
    v = tondo2(v);
    var intero = Math.floor(Math.abs(v) + 1e-9), cent = Math.round((Math.abs(v) - intero) * 100);
    var s = fmtN(intero) + (cent ? "," + (cent < 10 ? "0" : "") + cent : "");
    return (v < 0 ? "−" : "") + s + (senzaEuro ? "" : "\u00a0€");   // (14 dic 2026: lo spazio che non va a capo, mai «69.266 / €»)
  }
  // il "passo" di arrotondamento di un prezzo (per il PREZZO GIUSTO e per i prezzi che fa il gioco)
  function passo(p) { p = +p || 0; return p < 2 ? 0.05 : p < 20 ? 0.1 : p < 100 ? 1 : p < 1000 ? 5 : p < 10000 ? 50 : 500; }
  // quanto si può superare il prezzo e valere ancora (i prezzi cambiano da città a città): 2% o un passo, il più grande
  function margine(p, pct) { return Math.max((+p || 0) * (pct == null ? 0.02 : pct), passo(p)); }
  function arrotonda(v, p) { var s = passo(p == null ? v : p); return tondo2(Math.round(v / s) * s); }
  // i prezzi coi centesimi: il tastierino ha la virgola solo sotto i 20 €
  function conCent(p) { return (+p || 0) < 20; }

  // ---------------- le categorie (nome, icona, colore) ----------------
  var CAT = {
    spesa: { nome: "Spesa al supermercato", corto: "Spesa", ic: "🛒", col: "#2f9e44" },
    bar: { nome: "Bar, pizzeria e ristoranti", corto: "Bar e ristoranti", ic: "☕", col: "#e8590c" },
    casa: { nome: "Casa ed elettrodomestici", corto: "Casa", ic: "🏠", col: "#1971c2" },
    tech: { nome: "Tecnologia", corto: "Tecnologia", ic: "📱", col: "#5f3dc4" },
    motori: { nome: "Auto, moto e bici", corto: "Auto e moto", ic: "🛵", col: "#c92a2a" },
    viaggi: { nome: "Viaggi e vacanze", corto: "Viaggi", ic: "🏖️", col: "#0c8599" },
    vestiti: { nome: "Vestiti e accessori", corto: "Vestiti", ic: "👟", col: "#c2255c" },
    servizi: { nome: "Servizi e bollette", corto: "Servizi", ic: "🧾", col: "#5c940d" },
    svago: { nome: "Sport, svago e spettacoli", corto: "Sport e spettacoli", ic: "🎟️", col: "#d6336c" },
    curiosita: { nome: "Curiosità italiane", corto: "Curiosità", ic: "🇮🇹", col: "#0b7285" }
  };
  var ORDINE_CAT = ["spesa", "bar", "casa", "tech", "motori", "viaggi", "vestiti", "servizi", "svago", "curiosita"];

  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  // ---------------- i suoni (WebAudio, niente file) ----------------
  function ac() { try { return window.SG && SG.audioCtx ? SG.audioCtx() : null; } catch (e) { return null; } }
  function nota(c, f, t, dur, tipo, vol, scivola) {
    var o = c.createOscillator(), g = c.createGain();
    o.type = tipo || "sine"; o.frequency.setValueAtTime(f, t);
    if (scivola) o.frequency.exponentialRampToValueAtTime(scivola, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
    return o;
  }
  function ottone(c, f, t, dur, vol) {   // una nota di tromba: dente di sega filtrato che si apre
    var o = c.createOscillator(), o2 = c.createOscillator(), lp = c.createBiquadFilter(), g = c.createGain();
    o.type = "sawtooth"; o2.type = "sawtooth"; o.frequency.value = f; o2.frequency.value = f * 1.005;
    lp.type = "lowpass"; lp.frequency.setValueAtTime(600, t); lp.frequency.linearRampToValueAtTime(2600, t + 0.08); lp.frequency.linearRampToValueAtTime(1500, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.03); g.gain.setValueAtTime(vol || 0.08, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(c.destination);
    o.start(t); o2.start(t); o.stop(t + dur + 0.02); o2.stop(t + dur + 0.02);
  }
  var FX = {
    // il sipario si apre: «ta-da-daaa»
    tada: function () { var c = ac(); if (!c) return; try { var t = c.currentTime; ottone(c, 523, t, 0.14, 0.07); ottone(c, 659, t + 0.13, 0.14, 0.07); ottone(c, 784, t + 0.26, 0.6, 0.08); ottone(c, 1046, t + 0.26, 0.6, 0.05); } catch (e) {} },
    // il campanello del PREZZO GIUSTO: din-din-din
    din: function () { var c = ac(); if (!c) return; try { var t = c.currentTime; [0, 0.16, 0.32].forEach(function (d) { nota(c, 2093, t + d, 0.5, "sine", 0.16); nota(c, 4186, t + d, 0.25, "sine", 0.04); }); } catch (e) {} },
    // il trombone triste: wah-wah-wah-waaah
    trombone: function () {
      var c = ac(); if (!c) return;
      try {
        var t = c.currentTime;
        [[311, 0, 0.32], [294, 0.36, 0.32], [277, 0.72, 0.32], [262, 1.08, 1.0]].forEach(function (n) {
          var o = c.createOscillator(), lp = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
          o.type = "sawtooth"; o.frequency.setValueAtTime(n[0], t + n[1]);
          if (n[2] > 0.5) { o.frequency.setValueAtTime(n[0], t + n[1] + 0.3); o.frequency.linearRampToValueAtTime(n[0] * 0.94, t + n[1] + n[2]); }
          lp.type = "lowpass"; lp.frequency.setValueAtTime(380, t + n[1]); lp.frequency.linearRampToValueAtTime(1100, t + n[1] + 0.12); lp.frequency.linearRampToValueAtTime(420, t + n[1] + n[2]);
          if (n[2] > 0.5) { lfo.frequency.value = 6; lg.gain.value = 260; lfo.connect(lg); lg.connect(lp.frequency); lfo.start(t + n[1]); lfo.stop(t + n[1] + n[2]); }
          g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(0.11, t + n[1] + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + n[2]);
          o.connect(lp); lp.connect(g); g.connect(c.destination); o.start(t + n[1]); o.stop(t + n[1] + n[2] + 0.02);
        });
      } catch (e) {}
    },
    // il pubblico fischia il «+1 €»: «buuuu» (voci basse) e qualche fischio
    buu: function () {
      var c = ac(); if (!c) return;
      try {
        var t = c.currentTime;
        for (var v = 0; v < 9; v++) {
          var f0 = 95 + Math.random() * 90, t0 = t + Math.random() * 0.15, o = c.createOscillator(), b = c.createBiquadFilter(), g = c.createGain();
          o.type = "sawtooth"; o.frequency.setValueAtTime(f0, t0); o.frequency.linearRampToValueAtTime(f0 * 0.9, t0 + 1.3);
          b.type = "bandpass"; b.frequency.value = 300 + Math.random() * 60; b.Q.value = 4;
          g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.09, t0 + 0.25); g.gain.setValueAtTime(0.09, t0 + 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.4);
          o.connect(b); b.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 1.45);
        }
        [0.2, 0.7].forEach(function (d) { nota(c, 2600, t + d, 0.35, "sine", 0.035, 1500); });
      } catch (e) {}
    },
    // il clic della ruota (vol 0..1)
    clic: function (vol) { var c = ac(); if (!c) return; try { nota(c, 1700 + Math.random() * 200, c.currentTime, 0.035, "square", 0.05 * (vol == null ? 1 : vol)); } catch (e) {} },
    // il tic degli ultimi secondi
    tic: function (f) { var c = ac(); if (!c) return; try { nota(c, f || 980, c.currentTime, 0.06, "square", 0.07); } catch (e) {} },
    // un tocco leggero (una cifra che si ferma, una riga che compare)
    toc: function (f) { var c = ac(); if (!c) return; try { nota(c, f || 660, c.currentTime, 0.08, "triangle", 0.09); } catch (e) {} },
    // «CENTO! CENTO! CENTO!»: tre grida della folla
    cento: function () {
      var c = ac(); if (!c) return;
      try {
        var t = c.currentTime;
        [0, 0.42, 0.84].forEach(function (d) {
          for (var v = 0; v < 6; v++) {
            var f0 = 180 + Math.random() * 160, o = c.createOscillator(), b = c.createBiquadFilter(), g = c.createGain(), t0 = t + d + Math.random() * 0.04;
            o.type = "sawtooth"; o.frequency.setValueAtTime(f0, t0); o.frequency.linearRampToValueAtTime(f0 * 1.25, t0 + 0.1); o.frequency.linearRampToValueAtTime(f0 * 0.9, t0 + 0.32);
            b.type = "bandpass"; b.frequency.value = 700 + Math.random() * 300; b.Q.value = 2.5;
            g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.07, t0 + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
            o.connect(b); b.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.36);
          }
        });
      } catch (e) {}
    },
    // la cassa del supermercato: «ka-ching» (il carrello dei premi)
    cassa: function () { var c = ac(); if (!c) return; try { var t = c.currentTime; nota(c, 1318, t, 0.12, "square", 0.05); nota(c, 2637, t + 0.09, 0.5, "sine", 0.12); nota(c, 3520, t + 0.09, 0.35, "sine", 0.05); } catch (e) {} },
    // «whoosh» del sipario
    whoosh: function () {
      var c = ac(); if (!c) return;
      try {
        var t = c.currentTime, n = Math.floor(c.sampleRate * 0.7), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
        for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n);
        var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
        s.buffer = b; f.type = "bandpass"; f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.6); f.Q.value = 0.8; g.gain.value = 0.25;
        s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
      } catch (e) {}
    }
  };

  // ---------------- la foto vera del prodotto (Wikimedia Commons) ----------------
  // p.f = "percorso su Commons|larghezza dell'originale" (es. "9/9b/Nutella_ak.jpg|1514"): lo mette prezzo.js da
  // data/prezzo-foto.js (foto scelte e controllate a occhio il 22-23 ott 2026). Le misure di Wikimedia sono fisse (330 e 500
  // vanno bene, 480 no): se l'originale è più stretto si prende l'originale.
  var COMMONS = "https://upload.wikimedia.org/wikipedia/commons/";
  function urlFoto(f, px) {
    if (!f) return null;
    // le foto fatte dal proprietario stanno nel sito: "loc:carte/prezzo/<id>.jpg" (piccole, già della misura giusta; per i pezzi
    // delle vetrine il # dell'id diventa - nel nome del file, se no l'indirizzo si spezza)
    if (/^loc:carte\/prezzo\/[\w.\-]+\.(jpg|jpeg|png|webp)$/i.test(f)) return String(f).slice(4);
    var s = String(f).split("|"), path = s[0], w = +s[1] || 0, nome = path.split("/").pop();
    if (!/^[0-9a-f]\/[0-9a-f]{2}\/./.test(path)) return null;
    var enc = path.split("/").map(encodeURIComponent).join("/");
    return w && w <= px ? COMMONS + enc : COMMONS + "thumb/" + enc + "/" + px + "px-" + encodeURIComponent(nome);
  }
  var CARICATE = {};
  // si scarica prima (sotto il sipario), così quando si apre la foto c'è già
  function precarica(p, px) { var u = p && urlFoto(p.f, px || 500); if (u && !CARICATE[u]) { CARICATE[u] = new Image(); CARICATE[u].src = u; } }
  // la foto dentro un contenitore con la classe cls; se non c'è o non si carica, l'emoji (col contenitore clsEmo)
  function figura(el, p, cls, px, clsEmo) {
    p = p || {};
    var u = urlFoto(p.f, px || 330), box = el("span", { class: cls || "" });
    function emoji() { box.className = clsEmo || cls || ""; box.textContent = p.e || "🎁"; }
    if (!u) { emoji(); return box; }
    var im = document.createElement("img");
    im.alt = ""; im.draggable = false; im.decoding = "async";
    im.onerror = emoji;
    im.src = u;
    box.classList.add("pz-conf"); box.appendChild(im);
    return box;
  }

  // ---------------- la scheda del prodotto ----------------
  // prod = { e, f, nome, desc, dove, cat, prezzo? }; opz = { piccola, conPrezzo, cur, senzaCat }
  // quanto è ingrandito un pezzo sullo schermo (🖥️ sul computer la partita ha lo zoom; sul telefono 1)
  function zoomDi(n) { var w = n && n.offsetWidth, z = w ? n.getBoundingClientRect().width / w : 1; return Math.abs(z - 1) < 0.03 || !isFinite(z) ? 1 : z; }
  function scheda(el, prod, opz) {
    opz = opz || {}; prod = prod || {};
    var c = CAT[prod.cat] || null;
    var box = el("div", { class: "pz-scheda" + (opz.piccola ? " piccola" : "") + (opz.cls ? " " + opz.cls : "") + (prod.f ? "" : " senza-foto") });   // (14 dic 2026: senza foto la scheda grande non resta un riquadro bianco enorme)
    if (c && !opz.senzaCat) { var ch = el("span", { class: "pz-cat", text: c.ic + " " + (opz.piccola ? c.corto : c.nome) }); ch.style.setProperty("--cc", c.col); box.appendChild(ch); }
    box.appendChild(figura(el, prod, "pz-foto", 500, "pz-emo"));
    box.appendChild(el("div", { class: "pz-nome", text: prod.nome || "" }));
    if (prod.desc && !opz.senzaDesc) box.appendChild(el("div", { class: "pz-desc", text: prod.desc }));
    if (doveDi(prod)) box.appendChild(el("div", { class: "pz-dove", text: "📍 " + doveDi(prod) }));
    if (opz.conPrezzo && prod.prezzo != null) box.appendChild(cartellino(el, fmtE(prod.prezzo)));
    if (opz.cur && prod.cur) box.appendChild(el("div", { class: "pz-cur", text: "💡 " + prod.cur }));
    // (21 nov 2026) la scheda grande in poco spazio (pannello alzato sul telefono basso, con «Chi l'ha trovato» sotto): via la categoria
    // e foto più bassa (classe «corta»), così niente sale sul titolo né scende sotto le righe; la descrizione resta sempre
    if ((" " + (opz.cls || "") + " ").indexOf(" grande ") >= 0 && window.ResizeObserver) {
      var pend = false, oss = null, corta = function () { pend = false; if (!box.isConnected) { if (oss && !document.body.contains(box)) { oss.disconnect(); } return; } box.classList.remove("corta", "nofoto"); if (box.scrollHeight > box.clientHeight + 1) box.classList.add("corta"); if (box.scrollHeight > box.clientHeight + 1) box.classList.add("nofoto"); };
      try { oss = new ResizeObserver(function () { if (pend) return; pend = true; setTimeout(corta, 16); }); oss.observe(box); } catch (e) {}   // (setTimeout: requestAnimationFrame a volte non arriva)
      box._adatta = corta; setTimeout(corta, 60); setTimeout(corta, 700);   // (anche senza avvisi di misura: chi aggiunge righe sotto chiama box._adatta)
    }
    return box;
  }
  // il «dove» solo se la descrizione non lo dice già (20 nov 2026: «…un trullo di Alberobello · ad Alberobello»)
  function doveDi(p) {
    var d = String((p && p.dove) || "").trim(); if (!d) return "";
    var parole = d.replace(/^(a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|da|dal|dallo|dalla|dai|su|sul|sulla|sui|di|del|della|dei)\s+/i, "").toLowerCase();
    if (parole.length < 3) return d;
    // (21 nov 2026: anche se il luogo è già nel nome, «Il 730 fatto al CAF»; solo a parola intera: «a Roma» resta con «Foro Romano», «a Venezia» con «veneziana»)
    var testo = " " + (String(p.desc || "") + " " + String(p.nome || "")).toLowerCase() + " ", i = testo.indexOf(parole);
    while (i >= 0) {
      if (!lettera(testo.charAt(i - 1)) && !lettera(testo.charAt(i + parole.length))) return "";
      i = testo.indexOf(parole, i + 1);
    }
    return d;
  }
  function lettera(c) { return !!c && c.toLowerCase() !== c.toUpperCase() || (c >= "0" && c <= "9");
  }
  function sottoDi(p) { return [p && p.desc, doveDi(p)].filter(Boolean).join(" · "); }
  function cartellino(el, testo, cls) { return el("span", { class: "pz-tag" + (cls ? " " + cls : ""), text: testo }); }
  // il nome e, sotto, la descrizione (nelle rivelazioni di un prodotto solo)
  function miniprod(el, p) {
    p = p || {}; var sotto = sottoDi(p);
    return el("div", { class: "pz-miniprod" }, [ figura(el, p, "e"), el("span", { class: "tx" }, [ el("span", { class: "n", text: p.nome || "" }), sotto ? el("small", { text: sotto }) : null ]) ]);
  }

  // ---------------- i riquadri dei prodotti ----------------
  // (24 ott 2026, il proprietario: «rettangolini che prendono tutto lo schermo», «la descrizione secondo me è obbligatoria»)
  // Ogni prodotto è un riquadro con la foto, il nome e SEMPRE la descrizione. I riquadri si dividono tutto lo spazio che
  // resta sullo schermo, in una o due colonne; a ogni cambio di misura si sceglie la forma con la foto più grande in cui
  // le scritte ci stanno tutte: foto sopra (g, v0, v1), foto di lato (o0, o1), foto piccola (t0, t1, t2). Mai una
  // descrizione tagliata o nascosta. Quello che compare dopo (prezzi, segni) va messo subito nel riquadro, nascosto.
  // prods = [{ e, f, nome, desc, dove, cls }]; opz = { cls (del contenitore), tcls (di ogni riquadro), num (1, 2, 3… in
  // un angolo), fermo (senza l'animazione d'entrata), extra: function (p, i, riquadro) → nodo o [nodi] (sotto le scritte) }.
  // Il contenitore ha .tessere (i riquadri, nell'ordine dei prodotti), .adatta() (da chiamare appena è nella pagina:
  // dopo si rifà da solo quando cambia misura) e .ordina(l) (l[posto] = indice del prodotto: li sposta senza rifarli).
  var FORME = ["g", "v0", "v1", "o0", "o1", "t0", "t1", "t2", "t3"], BONUS = { g: 16, v0: 10, v1: 4, o0: 10, o1: 4, t0: 0, t1: -6, t2: -12, t3: -30 };
  function tessere(el, prods, opz) {
    opz = opz || {}; prods = prods || [];
    var base = "pz-tes" + (opz.cls ? " " + opz.cls : "") + (opz.fermo ? " fermo" : "");
    var g = el("div", { class: base }), n = prods.length, posti = prods.map(function (p, i) { return i; }), ult = "", spezzaOn = false;
    g.tessere = prods.map(function (p, i) {
      p = p || {};
      var sotto = sottoDi(p), fo = figura(el, p, "fo", 500, "fo emo"), im = fo.querySelector("img");
      // (la foto non arriva: al suo posto l'emoji, e si rifà la misura)
      if (im) { im.addEventListener("error", function () { setTimeout(function () { g.adatta(true); }, 0); }); im.addEventListener("load", function () { if (ult) copri(); }); }
      var t = el("div", { class: "pz-te" + (opz.tcls ? " " + opz.tcls : "") + (p.cls ? " " + p.cls : "") }, [
        fo,
        el("div", { class: "tx" }, [ el("b", { text: p.nome || "" }), sotto ? el("small", { text: sotto }) : null ])
      ]);
      if (opz.num) t.appendChild(el("span", { class: "nb", text: String(i + 1) }));
      var ex = opz.extra ? opz.extra(p, i, t) : null;
      if (ex) { t._ex = el("div", { class: "ex" }, [].concat(ex)); t.appendChild(t._ex); }
      g.appendChild(t); return t;
    });
    function metti(c, f) {
      g.className = base + (spezzaOn ? " spezza" : "") + " " + f.charAt(0) + " " + f + " c" + c;
      g.style.setProperty("--cols", c);
      g.style.gridTemplateRows = "repeat(" + Math.ceil(n / c) + ",minmax(0,1fr))";
      // (in due colonne, se sono dispari, l'ultimo prende tutta la riga e ha la foto di lato)
      posti.forEach(function (j, pos) { g.tessere[j].classList.toggle("largo", c === 2 && n % 2 === 1 && pos === n - 1); });
      // il cartellino (o il prezzo da giudicare) a destra solo nelle righe a tutta larghezza; se no sotto le scritte, che restano larghe
      var aDestra = c === 1 && (f.charAt(0) === "o" || f.charAt(0) === "t");
      g.tessere.forEach(function (t) { if (!t._ex) return; var dove = aDestra ? t : t.querySelector(".tx"); if (t._ex.parentNode !== dove) dove.appendChild(t._ex); });
    }
    function ciStanno() { return g.tessere.every(function (t) { return t.scrollHeight <= t.clientHeight + 1 && t.scrollWidth <= t.clientWidth + 1; }); }
    // quanto è grande la foto (una foto 4:3 dentro lo spazio della foto), nel riquadro più sacrificato
    function foto(f) {
      if (f.charAt(0) === "t") return f === "t0" ? 30 : f === "t3" ? 0 : 20;
      var m = Infinity;
      g.tessere.forEach(function (t) {
        var fo = t.querySelector(".fo"), w = fo ? fo.clientWidth : 0, h = fo ? fo.clientHeight : 0;
        m = Math.min(m, w < 30 || h < 30 ? -1 : Math.sqrt(w / h > 4 / 3 ? h * h * 4 / 3 : w * w * 3 / 4));
      });
      return m;
    }
    g.adatta = function (forza) {
      if (!g.isConnected || !n) return;
      // le scritte che si possono togliere quando lo spazio non basta (data-sacr: 1 = la prima che va via), di nuovo al loro posto
      var sch = g.closest ? g.closest(".pz-sch") : null, sacr = sch ? [].slice.call(sch.querySelectorAll("[data-sacr]")).sort(function (a, b) { return (+a.dataset.sacr || 9) - (+b.dataset.sacr || 9); }) : [];
      var W = g.clientWidth, H = g.clientHeight;
      // (i riquadri nascosti, come nella Spesa mentre si gioca: le scritte tornano tutte)
      if (!W || !H) { sacr.forEach(function (x) { x.style.display = ""; }); ult = ""; return; }
      var chiave = W + "x" + H; if (chiave === ult && !forza) return;
      // (l'emoji dei prodotti senza foto torna alla misura di partenza, se no falsa le prove; con «solo» si misura con tutti i riquadri)
      g.tessere.forEach(function (t) { var fo = t.querySelector(".fo"); if (fo) { fo.style.fontSize = ""; fo.style.flex = ""; } t.classList.remove("centro"); t.style.display = t.style.gridColumn = t.style.justifySelf = t.style.width = ""; });
      g.style.alignContent = "";
      sacr.forEach(function (x) { x.style.display = ""; }); spezzaOn = false;
      function cerca() {
        var best = null;
        (n === 1 ? [1] : [2, 1]).forEach(function (c) {
          FORME.forEach(function (f) {
            metti(c, f); if (!ciStanno()) return;
            var s = foto(f); if (s < 0) return;
            s += BONUS[f] + (c === 2 && n >= 4 ? 12 : 0);   // (14 dic 2026, ripasso: in 3 niente spinta alle due colonne: il terzo, largo da solo, restava un riquadro bianco enorme con la foto piccola)
            if (!best || s > best.s) best = { c: c, f: f, s: s };
          });
        });
        return best;
      }
      var best = cerca(), primo = best, via = 0;
      // (con le scritte più piccole, o senza che ci stia niente: prima via gli aiuti e chi ha finito, che sono già nel pannello)
      while (via < sacr.length && (!best || best.f === "t2" || best.f === "t3")) { sacr[via++].style.display = "none"; best = cerca() || best; }
      if (via && primo && best && best.f === primo.f && best.c === primo.c) { sacr.forEach(function (x) { x.style.display = ""; }); best = cerca(); }
      // (non ci sta niente: la forma più piccola, e i riquadri crescono quanto serve; lo spazio scorre, ma niente si taglia)
      if (!best) { spezzaOn = true; best = cerca(); }   // (la classe la rimette metti(), che riscrive tutte le classi)
      if (!best) best = { c: 1, f: "t3", scorre: true };
      metti(best.c, best.f); g.classList.toggle("scorre", !!best.scorre); ult = g.clientWidth + "x" + g.clientHeight;
      // l'emoji (prodotti senza foto) grande quanto il suo posto
      g.tessere.forEach(function (t) {
        var fo = t.querySelector(".fo.emo"); if (!fo) return;
        fo.style.fontSize = best.f.charAt(0) === "t" ? "" : Math.max(22, Math.min(90, fo.clientHeight * 0.72, fo.clientWidth * 0.6)) + "px";
      });
      copri(); soloSu();   // (con «solo»: si nasconde dopo aver misurato foto ed emoji con tutti i riquadri al loro posto)
    };
    // la foto riempie tutto il suo spazio quando ha quasi la stessa forma (si taglia appena un bordo), se no si vede intera
    function copri() {
      var piccola = g.classList.contains("t"), riga = g.classList.contains("o");
      g.tessere.forEach(function (t) {
        var fo = t.querySelector(".fo"), im = fo && fo.querySelector("img"); if (!fo || t.style.display === "none") return;   // (un riquadro nascosto da «solo» si misura quando compare)
        fo.style.flex = ""; t.classList.remove("centro");
        var r = im && im.naturalWidth && fo.clientHeight ? (fo.clientWidth / fo.clientHeight) / (im.naturalWidth / im.naturalHeight) : 0;
        fo.classList.toggle("copre", !piccola && r > 0.78 && r < 1.3);
        // (20 nov 2026) riquadro alto e foto larga: la foto sta subito sopra le scritte e il gruppo va al centro del riquadro
        // (prima la foto restava in mezzo al suo spazio, con un vuoto bianco sopra e sotto). Niente si ingrandisce.
        if (!piccola && !riga && !t.classList.contains("largo") && r && r <= 0.78) {
          var hImg = Math.ceil(fo.clientWidth * im.naturalHeight / im.naturalWidth);
          if (fo.clientHeight - hImg > 12) { fo.style.flex = "0 0 " + hImg + "px"; t.classList.add("centro"); }
        }
      });
    }
    g.ordina = function (l) {
      if (!l || l.length !== n) return;
      posti = l.slice();
      posti.forEach(function (j, pos) { var t = g.tessere[j]; t.style.order = String(pos); var nb = t.querySelector(".nb"); if (nb) nb.textContent = String(pos + 1); });
      if (ult) {
        var c = g.classList.contains("c2") ? 2 : 1; posti.forEach(function (j, pos) { g.tessere[j].classList.toggle("largo", c === 2 && n % 2 === 1 && pos === n - 1); });
        // (l'ultimo, largo, ora è un altro: se non ci sta più si rifà la forma; se ci sta niente cambia, niente salti)
        if (!ciStanno()) g.adatta(true);
      }
    };
    // (21 nov 2026, scelta B del proprietario) la Vetrina che si presenta un pezzo alla volta: si vedono solo i primi m,
    // grandi come quando ci sono tutti (niente si ingrandisce), e il gruppo sta al centro dello spazio invece che in alto
    // con un vuoto sotto. «scorri»: quelli già in vista scivolano al loro posto nuovo (solo transform). null = tutti, come sempre.
    g.solo = function (m, scorri) {
      var prima = scorri && g._solo != null ? posti.slice(0, g._solo).map(function (j) { var t = g.tessere[j], r = t.getBoundingClientRect(); return [t, r.left, r.top]; }) : [];
      g._solo = m == null ? null : m; soloSu(); if (ult) copri();
      prima.forEach(function (x) {
        var r = x[0].getBoundingClientRect(), dx = x[1] - r.left, dy = x[2] - r.top, zz = zoomDi(x[0]); dx /= zz; dy /= zz;   // (🖥️ sul computer la partita è ingrandita: lo spostamento in punti della pagina)
        if ((Math.abs(dx) > 1 || Math.abs(dy) > 1) && x[0].animate) x[0].animate([ { transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" } ], { duration: 380, easing: "cubic-bezier(.2,.8,.3,1)" });
      });
    };
    function soloSu() {
      var m = g._solo;
      g.tessere.forEach(function (t) { t.style.gridColumn = t.style.justifySelf = t.style.width = ""; });
      if (m == null || !ult || g.classList.contains("scorre")) { if (m == null) g.tessere.forEach(function (t) { t.style.display = ""; }); return; }
      var c = g.classList.contains("c2") ? 2 : 1, righe = Math.ceil(n / c), gap = parseFloat(getComputedStyle(g).rowGap) || 0;
      g.style.gridTemplateRows = "repeat(" + righe + ",minmax(0,1fr))"; g.style.alignContent = "";
      posti.forEach(function (j) { g.tessere[j].style.display = ""; });
      var h = (g.clientHeight - gap * (righe - 1)) / righe; if (!(h > 0)) return;
      posti.forEach(function (j, pos) { if (pos >= m) g.tessere[j].style.display = "none"; });
      g.style.gridTemplateRows = "repeat(" + Math.max(1, Math.ceil(m / c)) + "," + h.toFixed(2) + "px)"; g.style.alignContent = "center";
      // (in due colonne, un pezzo da solo nella sua riga mentre gli altri devono ancora uscire: al centro anche di lato, stessa misura)
      if (c === 2 && m % 2 === 1 && m < n) { var t1 = g.tessere[posti[m - 1]]; t1.style.gridColumn = "1 / -1"; t1.style.justifySelf = "center"; t1.style.width = "calc((100% - " + (parseFloat(getComputedStyle(g).columnGap) || 0) + "px) / 2)"; }
    }
    // (si rifà al fotogramma dopo, mai dentro l'avviso del browser: se no «ResizeObserver loop»)
    if (window.ResizeObserver) {
      var pend = false, oss = new ResizeObserver(function () {
        if (pend) return; pend = true;
        requestAnimationFrame(function () { pend = false; if (!g.isConnected) { oss.disconnect(); return; } g.adatta(); });
      });
      oss.observe(g);
    }
    return g;
  }

  // ---------------- il sipario «Apriti, sesamo!» ----------------
  function sipario(el, dentro) {
    var w = el("div", { class: "pz-sip" }, [ el("div", { class: "dentro" }, [dentro]), el("div", { class: "tela sx" }), el("div", { class: "tela dx" }) ]);
    return { el: w, apri: function () { FX.whoosh(); w.classList.add("aperto"); }, aperto: function () { w.classList.add("aperto", "subito"); } };
  }

  // ---------------- il contachilometri: il prezzo compare cifra per cifra ----------------
  // valore in euro; opz = { grande }. Restituisce { el, via(msTraUnaCifraEaltra) } (via restituisce una Promise)
  function contachilometri(el, valore, opz) {
    opz = opz || {};
    var testo = fmtE(valore, true), box = el("div", { class: "pz-conta" + (opz.grande ? " grande" : "") }), cifre = [];
    testo.split("").forEach(function (ch) {
      if (/\d/.test(ch)) {
        var str = el("div", { class: "str" }); for (var k = 0; k < 20; k++) str.appendChild(el("span", { text: String(k % 10) }));
        var cel = el("div", { class: "cif gira" }, [str]); cel._d = +ch; cel._str = str;
        str.style.animationDelay = (-Math.random() * 0.3).toFixed(2) + "s";
        cifre.push(cel); box.appendChild(cel);
      } else box.appendChild(el("div", { class: "sep" + (ch === "." ? " mi" : ""), text: ch }));
    });
    box.appendChild(el("div", { class: "eur", text: "€" }));
    function ferma(c) { c.classList.remove("gira"); c._str.style.transform = "translateY(" + (-c._d * 5) + "%)"; c.classList.add("ferma"); }
    return { el: box, subito: function () { cifre.forEach(ferma); },
      via: function (ms) {
        ms = ms || 320;
        return new Promise(function (ok) {
          cifre.forEach(function (c, i) { setTimeout(function () { ferma(c); FX.toc(520 + i * 70); }, (i + 1) * ms); });
          setTimeout(ok, (cifre.length + 1) * ms + 200);
        });
      } };
  }
  function durataConta(valore, ms) { return ((fmtE(valore, true).replace(/\D/g, "").length) + 1) * (ms || 320) + 200; }

  // ---------------- la barra del tempo (secondi che mancano, tic negli ultimi 5) ----------------
  // fine = Date.now() + ms; onFine() a zero. Restituisce { el, ferma(), allunga(nuovaFine) }
  function barraTempo(el, fine, onFine, opz) {
    opz = opz || {};
    var bar = el("i"), riga = el("div", { class: "pz-tempo" + (opz.cls ? " " + opz.cls : "") }, [ el("div", { class: "b" }, [bar]), el("b", { class: "s" }) ]);
    var sec = riga.querySelector(".s"), tot = Math.max(1, fine - Date.now()), ultimo = -1, finito = false, id = null;
    function segna() {
      if (!riga.isConnected && ultimo >= 0) { clearInterval(id); return; }
      var resta = fine - Date.now(), s = Math.max(0, Math.ceil(resta / 1000));
      bar.style.transform = "scaleX(" + Math.max(0, Math.min(1, resta / tot)).toFixed(3) + ")";
      if (s !== ultimo) { ultimo = s; sec.textContent = s; riga.classList.toggle("poco", s <= 5); if (s > 0 && s <= 5 && !opz.muto) FX.tic(); }
      if (resta <= 0 && !finito) { finito = true; clearInterval(id); if (onFine) onFine(); }
    }
    segna(); id = setInterval(segna, 200);
    return { el: riga, ferma: function () { finito = true; clearInterval(id); }, allunga: function (f) { fine = f; tot = Math.max(tot, fine - Date.now()); finito = false; clearInterval(id); id = setInterval(segna, 200); segna(); },
      fine: function () { return fine; }, finito: function () { return finito; } };
  }

  // ---------------- il pannello che sale dal basso (sopra lo studio) ----------------
  function pannello(S) {
    var el = S.t.el, p = el("div", { class: "pz-pan" }), toAlto = null;
    S.vista.appendChild(p);
    function misura() { if (!p.isConnected) return; S.vista.style.setProperty("--pz-pan", p.offsetHeight + "px"); }
    var P = {
      el: p,
      metti: function (nodi) { while (p.firstChild) p.removeChild(p.firstChild); (nodi || []).forEach(function (n) { if (n) p.appendChild(n); }); misura(); return P; },
      su: function () { misura(); S.vista.classList.add("pz-con-pan"); p.classList.add("su"); clearTimeout(toAlto); toAlto = setTimeout(misura, 60); return P; },
      giu: function () { p.classList.remove("su"); S.vista.classList.remove("pz-con-pan"); return P; },
      misura: misura,
      aperto: function () { return p.classList.contains("su"); }
    };
    if (window.ResizeObserver) try { new ResizeObserver(misura).observe(p); } catch (e) {}
    return P;
  }

  // ---------------- il tastierino dell'offerta ----------------
  // opz = { cent (la virgola), limite (deve stare sotto), testoOk ("🏷️ Offro!"), preso(v) → nome di chi l'ha già detto o null,
  //         offerte: [{ nome, v }] (a vista: si toccano per fare «+1 €»), onOk(v), sopra: [nodi sopra il display] }
  // Restituisce { el, valore(), fatto(v), blocca(testo), offerte(lista), aggiorna() }
  function tastierino(el, opz) {
    opz = opz || {};
    var buf = "", fatto = false, chiuso = false, attende = false;
    var val = el("span", { class: "v" }), canc = el("button", { class: "pz-canc", type: "button", "aria-label": "Cancella", text: "⌫" });
    var disp = el("div", { class: "pz-disp" }, [ val, canc ]);
    var riga = el("div", { class: "pz-offrow" });
    var ok = el("button", { class: "pz-ok", type: "button" });
    var tasti = el("div", { class: "pz-tasti" });
    function tasto(tx, cls, fn) { var b = el("button", { class: "pz-k" + (cls ? " " + cls : ""), type: "button", text: tx }); premi(b, fn); tasti.appendChild(b); return b; }
    // tocco subito col pointerdown (su iPhone il click a volte non arriva); il click resta per mouse e tastiera
    function premi(b, fn) {
      var ultimo = 0;
      b.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse" && e.button) return; e.preventDefault(); ultimo = Date.now(); fn(); });
      b.addEventListener("click", function () { if (ultimo) { ultimo = 0; return; } fn(); });   // (il click dopo un tocco non conta, anche se il dito è restato giù a lungo)
    }
    // (il tasto è stretto e alto: una scritta corta resta grande com'era, una lunga va su più righe, più piccola)
    function scriviOk(tx) { ok.textContent = String(tx).replace(" · ", "\n"); ok.classList.toggle("lungo", String(tx).replace(/[^0-9A-Za-zÀ-ú]/g, "").length > 6); }
    function intero() { return buf.split(",")[0]; }
    function aggiungi(ch) {
      if (fatto || chiuso) return;
      if (ch === ",") { if (!opz.cent || buf.indexOf(",") >= 0) return; buf = (buf || "0") + ","; return mostra(); }
      if (ch === "000") { if (buf.indexOf(",") >= 0 || !buf || buf === "0" || intero().length + 3 > 7) return; buf += "000"; return mostra(); }
      if (buf.indexOf(",") >= 0) { if (buf.split(",")[1].length >= 2) return; buf += ch; return mostra(); }
      if (buf === "0") buf = "";
      if (intero().length >= 7) return;
      buf += ch; mostra();
    }
    // un valore in euro → quello che si vede scritto sul tastierino ("1250", "6,9")
    function aBuf(v) {
      v = tondo2(v); var i = Math.floor(v + 1e-9), c = Math.round((v - i) * 100);
      if (!opz.cent || !c) return String(i);
      return i + "," + (c < 10 ? "0" : "") + c;   // sempre coi due centesimi: «11,10 €»
    }
    function togli() { if (fatto || chiuso) return; buf = buf.slice(0, -1); if (buf === "0") buf = ""; mostra(); }
    function valore() { if (!buf) return 0; var p = buf.split(","); return tondo2(+(p[0] || 0) + (p[1] ? +("0." + p[1]) : 0)); }
    function testoBuf() {
      if (!buf) return "";
      var p = buf.split(","), s = fmtN(+(p[0] || 0));
      return s + (buf.indexOf(",") >= 0 ? "," + p[1] : "") + " €";
    }
    function mostra() {
      var v = valore();
      if (fatto) { val.textContent = "✅ " + fmtE(fatto); scriviOk(opz.testoFatto || "✅ Fatto!"); ok.disabled = true; disp.classList.add("fatto"); return; }
      val.textContent = testoBuf() || (opz.cent ? "0,00 €" : "0 €"); val.classList.toggle("vuoto", !buf);
      var chi = v && opz.preso ? opz.preso(v) : null, sotto = v && opz.limite != null && v >= opz.limite;
      ok.disabled = !v || !!chi || sotto || chiuso || attende;
      scriviOk(attende ? "…" : chi ? "Già preso da " + chi : sotto ? "Sotto i " + fmtE(opz.limite) + "!" : (opz.testoOk || "🏷️ Offro!"));
      ok.classList.toggle("no", !!chi || sotto);
      canc.disabled = !buf;
    }
    // (2 gen 2027, il proprietario: «Il offro quello possiamo metterlo stesso nella tastierina dei numeri… a volte c'è la virgola, a volte no…
    //  dà molto fastidio») La tastierina è SEMPRE la stessa, tre file da cinque: 1 2 3 000 ⌫ / 4 5 6 , [Offro] / 7 8 9 0 [Offro].
    //  «Offro» è il tasto alto in basso a destra (una fila in meno di prima). La virgola e «000» ci sono sempre, allo stesso posto:
    //  dove i centesimi non servono (prezzi da 20 € in su, i totali) la virgola è spenta. Cosa si può scrivere NON è cambiato.
    ["1", "2", "3"].forEach(function (d) { tasto(d, "", function () { aggiungi(d); }); });
    tasto("000", "fn", function () { aggiungi("000"); });
    tasto("⌫", "fn", togli).setAttribute("aria-label", "Cancella");
    ["4", "5", "6"].forEach(function (d) { tasto(d, "", function () { aggiungi(d); }); });
    var virg = tasto(",", "fn virgola" + (opz.cent ? "" : " spento"), function () { aggiungi(","); });
    virg.setAttribute("aria-label", "Virgola"); if (!opz.cent) { virg.disabled = true; virg.setAttribute("aria-disabled", "true"); }
    tasti.appendChild(ok);
    ["7", "8", "9", "0"].forEach(function (d) { tasto(d, "", function () { aggiungi(d); }); });
    premi(canc, togli);
    premi(ok, invia);
    function invia() {
      if (fatto || chiuso || ok.disabled || attende) return;
      var v = valore(); if (!v) return;
      vibra(12);
      // (es. Più o meno: si aspetta la risposta, poi si riprova; la risposta può arrivare subito, dentro onOk)
      if (opz.continuo) { attende = true; mostra(); if (opz.onOk && opz.onOk(v) === false) { attende = false; mostra(); } return; }
      if (opz.onOk && opz.onOk(v) === false) return;
      fatto = v; mostra();
    }
    // a vista: le offerte già date, da toccare per fare «+1 €» (o +0,10 € sui prodotti coi centesimi)
    function offerte(lista) {
      while (riga.firstChild) riga.removeChild(riga.firstChild);
      lista = (lista || []).slice().sort(function (a, b) { return a.v - b.v; });
      riga.hidden = !lista.length;
      riga.classList.toggle("tante", lista.length > 3);   // tante offerte: chip piccole su due righe, si vedono tutte
      lista.forEach(function (o) {
        var b = el("button", { class: "pz-offch" + (o.mia ? " mia" : ""), type: "button" }, [ el("b", { text: o.nome }), el("span", { text: fmtE(o.v) }) ]);
        if (!o.mia) premi(b, function () {
          if (fatto || chiuso) return;
          var piu = tondo2(o.v + (opz.cent ? 0.1 : 1));
          buf = aBuf(piu);
          mostra(); b.classList.remove("piu"); void b.offsetWidth; b.classList.add("piu");
        });
        riga.appendChild(b);
      });
    }
    var box = el("div", { class: "pz-tast" }, (opz.sopra || []).concat([ riga, disp, tasti ]));
    offerte(opz.offerte || []); mostra();
    // (14 dic 2026, ripasso) sul computer il prezzo si scrive anche con la tastiera vera: cifre, virgola (o punto), cancella, Invio.
    // Vale solo per il tastierino che si vede (pannello su); quando il tastierino sparisce l'ascolto si toglie da solo.
    function tastiera(e) {
      if (!box.isConnected) { document.removeEventListener("keydown", tastiera, true); return; }
      if (e.ctrlKey || e.metaKey || e.altKey || !box.offsetParent || getComputedStyle(box).visibility === "hidden" || box.getBoundingClientRect().top >= (window.innerHeight || 0)) return;
      var a = document.activeElement; if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.isContentEditable)) return;
      var k = e.key;
      if (/^[0-9]$/.test(k)) aggiungi(k);
      else if ((k === "," || k === ".") && opz.cent) aggiungi(",");
      else if (k === "Backspace" || k === "Delete") togli();
      else if (k === "Enter" || k === "NumpadEnter") invia();
      else return;
      e.preventDefault(); e.stopPropagation();
    }
    document.addEventListener("keydown", tastiera, true);
    return { el: box, valore: valore, offerte: offerte, aggiorna: mostra,
      fatto: function (v) { fatto = v; mostra(); },
      riapri: function () { fatto = false; attende = false; mostra(); },
      svuota: function () { buf = ""; mostra(); },
      blocca: function (testo) { chiuso = true; ok.disabled = true; if (testo) scriviOk(testo); tasti.classList.add("chiuso"); } };
  }

  // ---------------- la Ruota del 100 ----------------
  var SPICCHI = [5, 100, 15, 80, 35, 60, 20, 40, 75, 55, 95, 50, 85, 30, 65, 10, 45, 70, 25, 90];
  var GIRI_STRISCIA = 12;
  function coloreSpicchio(v) { return v === 100 ? "rosso" : (v === 5 || v === 15) ? "verde" : (SPICCHI.indexOf(v) % 2 ? "arg" : "oro"); }
  // opz = { alt (altezza di una casella), onSpinta(forza 0..1) → false per rifiutare, onCambio(valore) }
  // La ruota si spinge trascinando il dito IN GIÙ o IN SU (gira dalla parte della spinta).
  // Restituisce { el, attiva(si), gira(forza, v, verso), arriva(valore) → Promise, mostra(valore) }
  function ruota(el, opz) {
    opz = opz || {};
    var H = opz.alt || 62, N = SPICCHI.length * GIRI_STRISCIA;
    var str = el("div", { class: "pz-rstr" });
    for (var i = 0; i < N; i++) { var v = SPICCHI[i % SPICCHI.length]; str.appendChild(el("div", { class: "pz-rcel " + coloreSpicchio(v), text: String(v) })); }
    // opz.mini: la ruota piccola di un amico sul maxischermo (senza clic, gira più a lungo prima di fermarsi)
    var fin = el("div", { class: "pz-ruota" + (opz.mini ? " mini" : "") }, [ str, el("div", { class: "luce" }), el("div", { class: "freccia" }) ]);
    fin.style.setProperty("--h", H + "px");
    var pos = SPICCHI.length * (GIRI_STRISCIA - 2), attiva = false, stato = "fermo", vel = 0, verso = -1, target = null, piano = null, ultimoInt = Math.floor(pos * 2), ultimoClic = 0, raf = null, fineCb = null;
    // pos = quale casella sta davanti alla freccia (con la virgola): pos più piccolo = la striscia scende (verso -1), più grande = sale (+1)
    function disegna() {
      var y = -(pos * H) + H;   // la freccia sta sulla seconda casella dall'alto (si vedono 3 caselle)
      str.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
      // un clic per pallino che passa davanti alla freccia (19 nov 2026): grandi tra un numero e l'altro, piccoli a metà numero
      var k = Math.floor(pos * 2);
      if (k !== ultimoInt) { var gr = Math.max(k, ultimoInt) % 2 !== 0; ultimoInt = k; var ora = performance.now(); if (!opz.mini && ora - ultimoClic > 45) { ultimoClic = ora; FX.clic(Math.min(1, Math.abs(vel) / 14 + 0.25) * (gr ? 1 : 0.7)); } }
    }
    function valoreA(p) { var k = ((Math.round(p) % SPICCHI.length) + SPICCHI.length) % SPICCHI.length; return SPICCHI[k]; }
    // (la striscia si ripete ogni 20 caselle: si salta avanti o indietro di giri interi, la ruota resta uguale.
    //  Per girare in giù si parte dalla fine della striscia, per girare in su dall'inizio)
    function normalizza(su) { var k = ((pos % SPICCHI.length) + SPICCHI.length) % SPICCHI.length; pos = k + SPICCHI.length * (su ? 2 : GIRI_STRISCIA - 2); }
    disegna();
    // ---- spinta col dito, in giù o in su ----
    var giu = null, punti = [], zz = 1, Y = function (e) { return e.clientY / zz; };   // (🖥️ sul computer la partita è ingrandita: il dito in punti della pagina)
    fin.addEventListener("pointerdown", function (e) {
      if (!attiva || stato !== "fermo") return;
      e.preventDefault(); try { fin.setPointerCapture(e.pointerId); } catch (x) {}
      zz = zoomDi(fin);
      giu = { y: Y(e), p: pos, id: e.pointerId }; punti = [{ y: Y(e), t: performance.now() }];
    });
    fin.addEventListener("pointermove", function (e) {
      if (!giu || e.pointerId !== giu.id) return;
      var dy = Math.max(-4 * H, Math.min(4 * H, Y(e) - giu.y));
      pos = giu.p - dy / H; disegna();
      punti.push({ y: Y(e), t: performance.now() }); if (punti.length > 8) punti.shift();
    });
    function lascia(e) {
      if (!giu || (e && e.pointerId !== giu.id)) return;
      var tot = (e ? Y(e) : giu.y) - giu.y, a = punti[0], b = punti[punti.length - 1], dt = Math.max(16, b.t - a.t), vs = (b.y - a.y) / dt;   // px/ms (+ giù, − su)
      if (performance.now() - b.t > 120) vs = 0;   // dito fermo prima di lasciare
      giu = null;
      var dir = vs < 0 ? 1 : -1, v = Math.abs(vs);   // dito in su → la striscia sale (pos cresce)
      var forza = Math.max(0, Math.min(1, (v - 0.45) / 1.6));
      if (Math.abs(tot) < H * 0.7 || v < 0.45 || (tot < 0) !== (vs < 0)) {   // spinta debole: «Più forte!»
        fin.classList.remove("debole"); void fin.offsetWidth; fin.classList.add("debole");
        var da = pos, fine = Math.round(pos), t0 = performance.now();
        (function torna() { var u = Math.min(1, (performance.now() - t0) / 250); pos = da + (fine - da) * u; disegna(); if (u < 1) requestAnimationFrame(torna); })();
        if (opz.debole) opz.debole();
        return;
      }
      // (col Bot o sullo stesso telefono il numero arriva subito, dentro onSpinta: arriva() deve girare con QUESTA spinta)
      spintaOra = { f: Math.max(0.15, forza), v: v, dir: dir };
      if (opz.onSpinta && opz.onSpinta(spintaOra.f) === false) { spintaOra = null; return; }
      var sp = spintaOra; spintaOra = null;
      if (sp) gira(sp.f, sp.v, sp.dir);
    }
    var spintaOra = null;
    fin.addEventListener("pointerup", lascia);
    fin.addEventListener("pointercancel", function () { giu = null; });
    // ---- il giro: veloce finché non si sa il numero, poi frena e si ferma lì (dalla parte della spinta) ----
    function gira(forza, v0, dir) {
      if (stato !== "fermo") return;
      stato = "gira"; target = null; piano = null; verso = dir > 0 ? 1 : -1;
      vel = Math.max(9, Math.min(34, (v0 ? v0 * 1000 / H : 0) || (12 + forza * 18)));   // caselle al secondo
      var prima = performance.now();
      normalizza(verso > 0);   // (sempre: così c'è striscia per tutto il giro, da tutte e due le parti)
      cancelAnimationFrame(raf);
      (function passo() {
        var ora = performance.now(), dt = Math.min(0.05, (ora - prima) / 1000); prima = ora;
        if (piano) {
          var u = Math.min(1, (ora - piano.t0) / piano.T), e = 1 - Math.pow(1 - u, 2);
          pos = piano.p0 + verso * piano.L * e; vel = piano.L / piano.T * 2 * (1 - u) * 1000;
          disegna();
          if (u >= 1) { pos = piano.p0 + verso * piano.L; disegna(); stato = "fermo"; vel = 0; var cb = fineCb; fineCb = null; if (cb) cb(target); return; }
        } else {
          pos += verso * vel * dt; disegna();
          if (target != null && !piano) pianifica();
        }
        raf = requestAnimationFrame(passo);
      })();
      if (opz.onCambio) opz.onCambio(null);
    }
    function pianifica() {
      var j = SPICCHI.indexOf(target); if (j < 0) j = 0;
      var minimo = vel * (0.9 + Math.random() * 0.5) / 2 + 2 + (opz.mini ? 14 : 0);   // almeno un bel pezzo di giro prima di fermarsi (la piccola un po' di più: si guarda)
      var p0 = pos, fine = verso < 0 ? Math.floor(p0 - minimo) : Math.ceil(p0 + minimo);
      while ((((fine % SPICCHI.length) + SPICCHI.length) % SPICCHI.length) !== j) fine += verso;
      var L = Math.abs(fine - p0), T = Math.max(700, Math.min(opz.mini ? 3600 : 5200, 2 * L / vel * 1000));
      if (verso < 0 ? fine < 2 : fine > N - 3) { normalizza(verso > 0); return pianifica(); }
      piano = { t0: performance.now(), p0: p0, L: L, T: T };
    }
    // il numero dell'host è arrivato: la ruota frena e si ferma lì (Promise quando è ferma)
    function arriva(valore) {
      return new Promise(function (ok) {
        if (stato === "fermo") { var sp = spintaOra; spintaOra = null; if (sp) gira(sp.f, sp.v, sp.dir); else gira(0.5); }
        target = valore; fineCb = ok;
      });
    }
    return { el: fin, attiva: function (si) { attiva = !!si; fin.classList.toggle("attiva", attiva); }, gira: gira, arriva: arriva,
      mostra: function (valore) { cancelAnimationFrame(raf); stato = "fermo"; var j = SPICCHI.indexOf(valore); if (j < 0) return; normalizza(); pos = pos - (((pos % 20) + 20) % 20) + j; disegna(); },
      ferma: function () { cancelAnimationFrame(raf); stato = "fermo"; },
      valore: function () { return valoreA(pos); } };
  }

  // ---------------- lo stile ----------------
  function stile() {
    if (document.getElementById("sg-prezzo-css")) return;
    var s = document.createElement("style"); s.id = "sg-prezzo-css";
    s.textContent = [
      // il maxischermo con il pannello aperto: il contenuto sta nella parte che si vede
      ".st-vista.pz-con-pan .st-sch-in{padding-bottom:calc(var(--pz-pan,300px) + 4px)}",
      ".st-vista.pz-con-pan .st-terzo{bottom:calc(var(--pz-pan,300px) + 10px)}",
      ".st-vista.pz-con-pan .st-barra{display:none}",
      // (telefoni bassi col pannello su: il prodotto un po' più piccolo, così il tabellone delle offerte resta sopra il pannello)
      ".st-vista.pz-con-pan .pz-sch{gap:6px}",
      ".st-vista.pz-con-pan .pz-tab.fitto .pz-och .nm{display:none}.st-vista.pz-con-pan .pz-tab.fitto .pz-och{padding-right:8px}",
      "@media (max-height:700px){.st-vista.pz-con-pan .pz-sip .pz-emo{font-size:36px;height:1.15em}}",
      ".pz-sch{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;justify-content:safe center;gap:10px;text-align:center;padding:2px 2px 0;overflow:hidden}",
      // (riempi in prezzo.js: sui telefoni alti tutto si ingrandisce finché lo spazio c'è)
      ".pz-sch.riempi>*{zoom:var(--pz-z,1)}.pz-sch.riempi.alto{padding-top:40px}",
      // (chi guarda soltanto: la barra in basso lascia il posto alla targhetta del core, come nella Balla)
      ".st-vista.st-con-targa .st-barra{padding-bottom:calc(64px + env(safe-area-inset-bottom))}.st-vista.st-con-targa.con-barra .st-sch-in{padding-bottom:152px}",
      // (20 nov 2026) lo spazio sotto lo schermo segue l'altezza vera della barra (--pz-barra, misurata in prezzo.js); chi guarda ha
      // sempre il posto della targhetta, anche senza barra (prima la targhetta copriva il totale della vetrina e l'ultima riga)
      ".st-vista.pz-vista.con-barra:not(.pz-con-pan) .st-sch-in{padding-bottom:max(104px,calc(var(--pz-barra,104px) + 6px))}",
      ".st-vista.pz-vista.st-con-targa:not(.pz-con-pan):not(.con-barra) .st-sch-in{padding-bottom:calc(76px + env(safe-area-inset-bottom))}",
      ".st-vista.pz-vista.st-con-targa.con-barra:not(.pz-con-pan) .st-sch-in{padding-bottom:max(152px,calc(var(--pz-barra,152px) + 6px))}",   // (in alto i tasti tondi: il titolo resta sotto)
      // (la scritta grande in basso, «E per voi…», non copre la lista: le si lascia il suo spazio)
      ".pz-sch.con-terzo{padding-bottom:calc(170px + env(safe-area-inset-bottom))}",   // (la scritta in basso dello studio sta a 104 px dal fondo ed è alta circa 58: i riquadri si fermano sopra)
      ".pz-testa{text-wrap:balance;display:flex;align-items:center;justify-content:center;gap:8px;min-height:30px;margin:0 40px;font-size:13px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;color:var(--o-oro-testo)}",
      ".pz-testa .x2{background:#ff3ea5;color:#fff;border-radius:99px;padding:2px 9px;letter-spacing:.04em;animation:pzPulsa 1s ease-in-out infinite}",
      ".pz-titolo{text-wrap:balance;font-size:22px;font-weight:900;color:#fff;line-height:1.15}",
      ".pz-desc,.pz-attesa{text-wrap:balance}.pz-sotto{text-wrap:balance;font-size:14px;font-weight:800;color:var(--o-tenue);line-height:1.3}",
      "@keyframes pzPulsa{50%{transform:scale(1.08)}}",
      "@keyframes pzPop{from{transform:scale(.3);opacity:0}to{transform:none;opacity:1}}",
      "@keyframes pzSu{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}",
      // la scheda del prodotto
      ".pz-scheda{position:relative;width:min(340px,94%);box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 14px 12px;border-radius:18px;background:linear-gradient(#ffffff,#f5f6fb);color:#1d1b3a;box-shadow:0 10px 26px rgba(0,0,0,.45),inset 0 -4px 0 rgba(14,18,44,.18)}",
      ".pz-cat{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#fff;background:var(--cc,#b0184f);border-radius:99px;padding:3px 10px}",
      ".pz-emo{font-size:clamp(40px,calc(var(--alt,640px) * .085),66px);line-height:1.15;width:1.6em;height:1.3em;display:flex;align-items:center;justify-content:center;border-radius:50%;background:radial-gradient(circle,rgba(255,79,134,.55),rgba(255,79,134,0) 66%)}",
      ".pz-nome{font-size:19px;font-weight:900;line-height:1.15}",
      ".pz-desc{font-size:13.5px;font-weight:600;color:#4c4a66;line-height:1.28}",
      ".pz-dove{font-size:12.5px;font-weight:800;color:#b0184f}",
      ".pz-cur{margin-top:4px;font-size:12.5px;font-weight:700;color:#5c3c00;background:rgba(224,34,90,.12);border-radius:10px;padding:4px 8px;line-height:1.3}",
      ".pz-scheda .pz-nome{text-wrap:balance}.pz-scheda .pz-tag{margin-top:4px}",
      ".pz-scheda.piccola{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:2px 8px;padding:6px 10px;border-radius:14px;width:min(360px,96%)}",
      ".pz-scheda.piccola .pz-emo{font-size:30px;width:auto;height:auto;background:none}.pz-scheda.piccola .pz-nome{font-size:16px}.pz-scheda.piccola .pz-cat{display:none}",
      ".pz-scheda.piccola .pz-desc{width:100%;font-size:12px;line-height:1.22}.pz-scheda.piccola .pz-dove{width:100%;font-size:11.5px}",
      ".pz-scheda.media .pz-emo{font-size:40px}.pz-scheda.media .pz-desc{font-size:12.5px}.pz-scheda.media .pz-nome{font-size:17px}",
      // la foto vera: nella scheda alta quanto lo schermo permette, nelle righe grande come l'emoji che c'era (1,3 em)
      ".pz-foto{height:clamp(62px,calc(var(--alt,640px) * .15),140px);max-width:100%;display:flex;align-items:center;justify-content:center}",
      ".pz-foto img{max-width:100%;max-height:100%;border-radius:10px;box-shadow:0 3px 10px rgba(0,0,0,.28);background:#fff}",
      ".pz-scheda.piccola .pz-foto{height:46px}.pz-scheda.media .pz-foto{height:clamp(54px,calc(var(--alt,640px) * .1),90px)}",
      // la scheda grande (25 ott 2026, i giochi a premi con un prodotto solo): prende tutto lo spazio libero dello schermo e la
      // foto cresce con lei; nome e descrizione più grandi. Se lo spazio è poco la foto si stringe, le scritte restano intere.
      ".pz-sch .pz-scheda.grande{flex:1 1 auto;min-height:0;width:min(420px,94%);justify-content:center;justify-content:safe center;gap:4px}",
      ".pz-scheda.grande.corta{gap:2px;padding-top:6px;padding-bottom:6px}.pz-scheda.grande.corta .pz-cat{display:none}.pz-scheda.grande.corta .pz-foto,.pz-scheda.grande.corta .pz-emo{min-height:30px}.pz-scheda.grande.corta .pz-nome{font-size:16px}.pz-scheda.grande.corta .pz-desc{font-size:12.5px;line-height:1.2}.pz-scheda.grande.corta .pz-dove{font-size:12px}.pz-scheda.grande.nofoto .pz-foto,.pz-scheda.grande.nofoto .pz-emo{display:none}",
      ".pz-scheda.grande .pz-foto{flex:1 1 0;min-height:56px;height:auto;width:100%}.pz-scheda.grande .pz-foto img{max-height:100%;max-width:100%}",
      ".pz-scheda.grande .pz-emo{flex:1 1 0;min-height:56px;height:auto;width:100%;background:none;font-size:clamp(48px,calc(var(--alt,640px) * .1),96px)}",
      ".pz-scheda.grande .pz-nome{font-size:clamp(17px,calc(var(--alt,640px) * .026),23px)}.pz-scheda.grande .pz-desc{font-size:clamp(13px,calc(var(--alt,640px) * .019),16.5px)}.pz-scheda.grande .pz-dove{font-size:clamp(12.5px,calc(var(--alt,640px) * .017),15px)}",
      ".pz-scheda.grande .pz-cat,.pz-scheda.grande .pz-nome,.pz-scheda.grande .pz-desc,.pz-scheda.grande .pz-dove{flex:0 0 auto}",
      // (25 ott 2026, il proprietario: «non mettiamo mai sopra e sotto le cose»: quello che il pannello mostra già, sopra si
      //  vede solo quando il pannello è giù — per chi guarda e per chi ha finito)
      ".st-vista.pz-con-pan .pz-sch .pz-solo-giu{display:none}",
      // (2 gen 2027: la tastierina ha una fila in meno, 51 punti a 640 di altezza: li prende la foto dell'oggetto, da 66 a 100; le scritte restano uguali.
      //  34 punti in più, per lo zoom di riempi() al massimo 1,5 = 51: la schermata ci sta dove ci stava prima, con lo stesso zoom)
      "@media (max-height:700px){.st-vista.pz-con-pan .pz-sip .pz-foto{height:100px}}",
      // (prima di offrire il pannello è giù: la foto del prodotto più grande, sui telefoni alti fino a 230 px)
      ".st-vista:not(.pz-con-pan) .pz-sip .pz-foto{height:clamp(62px,calc(var(--alt,640px) * .26),230px)}",
      ".pz-conf:not(.pz-foto):not(.fo){display:inline-flex;align-items:center;justify-content:center;width:1.3em;height:1.3em;flex:0 0 auto;vertical-align:middle}",
      ".pz-conf:not(.pz-foto):not(.fo) img{width:100%;height:100%;object-fit:cover;border-radius:22%;background:#fff}",
      // il cartellino del prezzo
      ".pz-tag{position:relative;display:inline-flex;align-items:center;gap:6px;padding:4px 12px 4px 20px;border-radius:5px 14px 14px 5px;background:linear-gradient(#ffe98a,#fcc419);color:#3b2a00;font-weight:900;font-size:17px;box-shadow:0 3px 10px rgba(0,0,0,.35);white-space:nowrap}",
      ".pz-tag:before{content:'';position:absolute;left:7px;top:50%;width:7px;height:7px;margin-top:-3.5px;border-radius:50%;background:#2a1d6e}",
      ".pz-tag.rosso{background:linear-gradient(#ffa8a8,#fa5252);color:#fff}.pz-tag.verde{background:linear-gradient(#b2f2bb,#37b24d);color:#05310f}",
      // il sipario
      ".pz-sip{position:relative;display:flex;justify-content:center;width:100%}",
      ".pz-sip>.dentro{display:flex;justify-content:center;width:100%;transform:scale(.82);opacity:0;transition:transform .7s cubic-bezier(.3,1.4,.5,1) .35s,opacity .3s .3s}",
      ".pz-sip.aperto>.dentro{transform:none;opacity:1}",
      ".pz-sip>.tela{position:absolute;top:-14px;bottom:-14px;width:54%;z-index:3;will-change:transform;transition:transform 1s cubic-bezier(.6,.05,.3,1);",
        "background:linear-gradient(90deg,rgba(0,0,0,.25),rgba(255,255,255,.08) 30%,rgba(0,0,0,.3)) 0 0/26px 100%,linear-gradient(#a3122a,#7a0a1d);box-shadow:inset 0 -9px 0 var(--o-oro),inset 0 -12px 0 #b8860b,0 6px 14px rgba(0,0,0,.4)}",
      ".pz-sip>.tela.sx{left:-3%;border-radius:0 0 28% 0}.pz-sip>.tela.dx{right:-3%;border-radius:0 0 0 28%}",
      ".pz-sip.aperto>.tela.sx{transform:translateX(-106%)}.pz-sip.aperto>.tela.dx{transform:translateX(106%)}",
      ".pz-sip.subito>.tela,.pz-sip.subito>.dentro{transition:none}",
      // il contachilometri del prezzo
      ".pz-conta{display:inline-flex;align-items:center;gap:2px;padding:6px 10px;border-radius:14px;background:#05030f;box-shadow:0 0 0 3px #ffd43b,0 0 24px rgba(255,212,59,.45);font-family:'Courier New',ui-monospace,monospace;font-weight:900;color:#ffe066;font-size:34px;line-height:1}",
      ".pz-conta.grande{font-size:44px;padding:8px 12px}",
      ".pz-conta .cif{position:relative;width:.66em;height:1.1em;overflow:hidden;border-radius:5px;background:linear-gradient(#1b1440,#05030f 45%,#05030f 55%,#1b1440)}",
      ".pz-conta .str{position:absolute;left:0;top:0;width:100%;display:flex;flex-direction:column;will-change:transform;transition:transform .45s cubic-bezier(.2,1.5,.4,1)}",
      ".pz-conta .str span{height:1.1em;display:flex;align-items:center;justify-content:center}",
      ".pz-conta .cif.gira .str{animation:pzRotola .28s linear infinite}",
      "@keyframes pzRotola{from{transform:translateY(0)}to{transform:translateY(-50%)}}",
      ".pz-conta .cif.ferma{background:linear-gradient(#2a1f66,#0b0724 45%,#0b0724 55%,#2a1f66)}",
      ".pz-conta .sep{width:.32em;text-align:center}.pz-conta .eur{margin-left:.18em;color:#fff}",
      // (20 nov 2026) il punto delle migliaia disegnato a metà tra le due cifre: col carattere del telefono finiva attaccato alla cifra dopo («7 .250»)
      ".pz-conta .sep:not(.mi){display:flex;align-items:flex-end;justify-content:center;width:.3em;align-self:stretch;padding-bottom:.08em;box-sizing:border-box;font-family:var(--o-tit,system-ui),sans-serif;overflow:visible}",   // (la virgola dei centesimi in mezzo, col carattere dell'app)
      ".pz-conta .sep.mi{position:relative;align-self:stretch;width:.26em;color:transparent;overflow:hidden}.pz-conta .sep.mi::before{content:'';position:absolute;left:50%;bottom:.2em;width:.13em;height:.13em;margin-left:-.065em;border-radius:50%;background:currentColor;background:#ffe066}",
      // la barra del tempo
      ".pz-tempo{display:flex;align-items:center;gap:8px}.pz-tempo .b{flex:1;height:7px;border-radius:4px;background:rgba(255,255,255,.18);overflow:hidden}",
      ".pz-tempo .b i{display:block;height:100%;width:100%;background:var(--o-oro);transform-origin:0 50%;will-change:transform;transition:transform .2s linear}",
      ".pz-tempo .s{min-width:26px;text-align:right;font-size:17px;font-weight:900;color:var(--o-oro);font-variant-numeric:tabular-nums}",
      ".pz-tempo.poco .b i{background:var(--o-rosso-testo)}.pz-tempo.poco .s{color:var(--o-rosso-testo)}",
      ".pz-tempo.mini{width:min(220px,70%);margin:4px auto 0}.pz-tempo.mini .b{height:5px}.pz-tempo.mini .s{font-size:14px;min-width:20px}",
      // il pannello in basso
      ".pz-pan{position:absolute;left:0;right:0;bottom:0;z-index:23;box-sizing:border-box;display:flex;flex-direction:column;gap:7px;padding:9px 12px calc(10px + env(safe-area-inset-bottom));",
        "border-radius:22px 22px 0 0;background:linear-gradient(#1c2140f2,#10142af7 40%);box-shadow:0 -10px 30px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.25);color:#fff;",
        "transform:translateY(105%);transition:transform .32s cubic-bezier(.3,1.2,.5,1),visibility 0s linear .36s;visibility:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation}",
      ".pz-pan.su{transform:none;visibility:visible;transition:transform .32s cubic-bezier(.3,1.2,.5,1),visibility 0s}",   // (20 nov 2026: sceso non si vede mai: la scelta del gioco a premi lasciava sporgere una carta in fondo)
      ".pz-pan-testa{display:flex;align-items:center;gap:8px;font-weight:900;font-size:15px;min-height:26px}",
      ".pz-pan-testa .fac{width:28px;height:28px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.15);flex:0 0 auto}.pz-pan-testa .fac svg{width:100%;height:100%;display:block}",
      ".pz-pan-testa .tx{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".pz-pan-testa.due .tx{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;text-wrap:balance;font-size:13.5px;line-height:1.15}",   // (20 nov 2026: su due righe invece dei puntini)
      ".pz-pan-testa .pz-tempo{flex:0 0 42%}.pz-pan-testa.due .pz-tempo{flex-basis:32%}",   // (21 nov 2026: col titolo su due righe la barra lascia più posto alle parole)
      ".pz-nota,.pz-anno{text-wrap:balance}.pz-nota{margin:0;text-align:center;font-weight:800;color:var(--o-tenue);font-size:14px;line-height:1.35}",
      ".pz-nota.forte{color:var(--o-oro-testo);font-size:16px}",
      // il tastierino
      ".pz-tast{display:flex;flex-direction:column;gap:7px}",
      ".pz-offrow{display:flex;gap:6px;overflow:hidden;flex-wrap:nowrap;min-height:30px}",
      ".pz-offrow[hidden]{display:none}",
      ".pz-offrow.tante{flex-wrap:wrap;gap:4px;max-height:72px}",
      ".pz-offrow.tante .pz-offch{flex-direction:column;align-items:center;gap:0;padding:2px 8px;line-height:1.12}",
      ".pz-offrow.tante .pz-offch b{font-size:10.5px;max-width:56px}.pz-offrow.tante .pz-offch span{font-size:12.5px}",
      // (le offerte stanno tutte nel pannello: il tabellone del maxischermo si toglie per fare spazio)
      ".st-vista.pz-con-pan:has(.pz-offrow.tante) .pz-sch .pz-tab{display:none}",
      ".pz-offch{flex:0 0 auto;display:flex;align-items:center;gap:5px;border:0;border-radius:99px;padding:4px 10px;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:13px;cursor:pointer;-webkit-tap-highlight-color:transparent}",
      ".pz-offch b{font-weight:800;color:var(--o-tenue);max-width:70px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pz-offch span{font-weight:900;color:var(--o-oro-testo)}",
      ".pz-offch.mia{background:rgba(52,209,122,.3)}.pz-offch.piu{animation:pzPop .3s}",
      ".pz-disp{position:relative;display:flex;align-items:center;justify-content:center;height:clamp(42px,calc(var(--alt,640px) * .07),58px);border-radius:14px;background:#05030f;box-shadow:inset 0 0 0 2px rgba(255,224,102,.35)}",
      ".pz-disp .v{font-family:'Courier New',ui-monospace,monospace;font-weight:900;font-size:clamp(26px,calc(var(--alt,640px) * .048),36px);color:#ffe066;letter-spacing:.02em}",
      ".pz-disp .v.vuoto{color:rgba(255,224,102,.3)}.pz-disp.fatto .v{color:#6ff0a6;font-family:inherit;font-size:24px}",
      ".pz-canc{display:none}",
      ".pz-tasti{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) minmax(0,1.6fr);gap:6px}",
      ".pz-tasti.chiuso{opacity:.55}",
      ".pz-k,.pz-ok{height:clamp(40px,calc(var(--alt,640px) * .07),56px);border:0;border-radius:13px;font:inherit;font-weight:900;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .08s}",
      ".pz-passa .pz-sch{opacity:.12;transition:opacity .25s}",
      // (14 dic 2026, ripasso giro 2) lo svelamento col contatore: le offerte non ancora raggiunte spente, quella in testa d'oro
      ".pz-riga.su.attesa{opacity:.42}.pz-riga.prima{background:rgba(255,212,59,.2);box-shadow:0 0 0 2px #ffd43b}.pz-riga.prima .bd{background:#ffd43b;color:#1a1300}",
      ".pz-corsa{gap:0}.pz-corsa .n{display:inline-block;text-align:right;white-space:nowrap}.pz-corsa .eu{white-space:pre}.pz-corsa.fermo{animation:pzPop .4s both}",
      ".g-prezzo .stp-punti.due .stp-chip{gap:3px;padding:0 4px 0 9px}.g-prezzo .stp-punti.due .stp-chip canvas{width:24px;height:24px}.g-prezzo .stp-punti.due .stp-chip .p{font-size:13px;letter-spacing:-.02em}",   // (14 dic 2026: da 4 giocatori i punteggi su due file: la faccina più piccola, così i punti si leggono interi a 360 px)
      ".pz-sch .pz-scheda.grande.senza-foto{flex:0 1 auto}.pz-scheda.grande.senza-foto .pz-emo{flex:0 0 auto;height:clamp(80px,calc(var(--alt,640px) * .16),150px)}",   // (14 dic 2026: senza foto la scheda grande è alta quanto serve, non un riquadro bianco a tutto schermo)   // (14 dic 2026: sullo stesso telefono, mentre si passa il telefono)
      ".pz-k{font-size:23px;color:#fff;background:linear-gradient(#2f3763,#222849);box-shadow:inset 0 -3px 0 rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.25)}",
      ".pz-k.fn{font-size:19px;background:linear-gradient(#232944,#181c33)}",
      ".pz-k.virgola{font-size:34px;line-height:.6;padding-bottom:10px}",
      ".pz-k:active,.pz-ok:active{transform:scale(.95)}",
      ".pz-tasti>.pz-ok{grid-column:5;grid-row:2 / span 2;height:auto;padding:2px 5px;line-height:1.14;white-space:pre-line;overflow-wrap:anywhere;text-wrap:balance}.pz-tasti>.pz-ok.lungo{font-size:15px}",   // (2 gen 2027: «Offro» dentro la tastierina, alto due file; le scritte lunghe più piccole, su più righe)
      ".pz-k.spento{opacity:.3;box-shadow:none;cursor:default}.pz-k.spento:active{transform:none}",
      ".pz-ok{grid-column:span 4;font-size:19px;color:#fff;background:var(--o-tasto);box-shadow:inset 0 -4px 0 rgba(0,0,0,.18),0 4px 14px rgba(224,34,90,.35)}",
      ".pz-ok:disabled{opacity:.72;cursor:default;box-shadow:none}.pz-ok.no{background:linear-gradient(#ffc9c9,#ff8787);color:#5c0011;opacity:.9}",
      // le offerte sul maxischermo (tabellone)
      ".pz-tab{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:100%}",
      ".pz-och{display:flex;align-items:center;gap:5px;border-radius:99px;padding:2px 10px 2px 2px;background:rgba(255,255,255,.12);font-weight:900;font-size:14px;animation:pzPop .35s cubic-bezier(.3,1.6,.5,1) both}",
      ".pz-och .fac,.pz-riga .fac,.pz-cl .fac,.pz-rg .fac,.pz-car .fac{border-radius:50%;overflow:hidden;background:rgba(255,255,255,.14);flex:0 0 auto}",
      ".pz-och .fac svg,.pz-riga .fac svg,.pz-cl .fac svg,.pz-rg .fac svg,.pz-car .fac svg{width:100%;height:100%;display:block}",
      ".pz-och .fac{width:24px;height:24px}.pz-och .v{color:var(--o-oro-testo)}.pz-och.ok{background:rgba(52,209,122,.28)}.pz-och.aspetta{opacity:.55}",
      ".pz-tab.fitto .pz-och{font-size:12.5px;padding-right:7px}.pz-tab.fitto .pz-och .fac{width:20px;height:20px}",
      // la rivelazione: le righe delle offerte
      ".pz-righe{display:flex;flex-direction:column;gap:5px;width:100%;max-width:420px}",
      ".pz-righe.due{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:5px}",
      ".pz-riga{position:relative;display:flex;flex-wrap:wrap;justify-content:flex-end;row-gap:2px;align-items:center;gap:7px;padding:3px 8px 3px 3px;border-radius:12px;background:rgba(255,255,255,.09);text-align:left;opacity:0;transform:translateY(10px);transition:opacity .25s,transform .35s cubic-bezier(.3,1.5,.5,1)}",
      ".pz-riga.su{opacity:1;transform:none}",   // (21 nov 2026: il nome non si accorcia mai a «P…» per far posto a cifra, «sotto» e punti: se non ci stanno, vanno a capo a destra)
      ".pz-riga .fac{width:28px;height:28px}.pz-riga .nm{flex:1 0 auto;min-width:0;max-width:calc(100% - 40px);font-weight:800;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".pz-riga .v{font-weight:900;font-size:15px;color:var(--o-oro-testo);white-space:nowrap}",
      ".pz-riga .bd{flex:0 0 auto;font-size:11px;font-weight:900;border-radius:99px;padding:2px 7px;white-space:nowrap}",
      ".pz-riga .bd:empty{display:none}",
      ".pz-riga.sotto .bd{background:var(--o-verde);color:var(--o-verde-testo)}.pz-riga.sopra{background:rgba(255,93,108,.18)}.pz-riga.sopra .v{color:var(--o-rosso-testo);text-decoration:line-through}",
      ".pz-riga.sopra .bd{background:#e03131;color:#fff;transform:rotate(-6deg)}",
      ".pz-riga.giusto{background:rgba(255,79,134,.3);box-shadow:0 0 0 2px var(--o-oro)}.pz-riga.giusto .bd{background:var(--n-lampone);color:#fff}",
      ".pz-riga.vince{background:rgba(52,209,122,.3);box-shadow:0 0 0 2px var(--o-verde)}",
      ".pz-riga .pt{flex:0 0 auto;font-size:12px;font-weight:900;color:var(--o-verde-testo);background:var(--o-verde);border-radius:99px;padding:1px 7px;animation:pzPop .35s both}",   // (20 nov 2026: dentro la sua riga; prima stava a cavallo del bordo e sembrava della riga sopra)
      ".pz-righe.due .pz-riga{flex-wrap:wrap;row-gap:0;justify-content:flex-start}.pz-righe.due .pz-riga .nm{flex:1 1 calc(100% - 30px)}.pz-clas.due .pz-cl{flex-wrap:wrap;row-gap:0}.pz-clas.due .pz-cl .nm{flex:1 1 calc(100% - 52px)}.pz-clas.due .pz-cl .pt{margin-left:auto}",
      ".pz-righe.due .pz-riga .nm{font-size:12.5px}.pz-righe.due .pz-riga .v{font-size:13px}.pz-righe.due .pz-riga .fac{width:22px;height:22px}.pz-righe.due .pz-riga .bd{font-size:9.5px;padding:1px 5px}",
      ".pz-banner{text-wrap:balance;overflow-wrap:anywhere;max-width:100%;font-size:24px;font-weight:900;color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.4);animation:pzPop .45s cubic-bezier(.3,1.6,.5,1) both}",
      ".pz-banner.oro{color:var(--o-oro-testo);font-size:min(30px,calc(9vw / var(--pz-z,1)));font-family:inherit}.pz-banner.no{color:var(--o-rosso-testo)}",
      ".pz-miniprod{display:flex;align-items:center;justify-content:center;gap:8px;max-width:100%;font-weight:900;font-size:16px;color:#fff}",
      ".pz-miniprod .e{font-size:28px}.pz-miniprod .tx{display:flex;flex-direction:column;min-width:0;text-align:left}.pz-miniprod .n{overflow-wrap:anywhere}",
      ".pz-miniprod .tx small{font-size:12px;font-weight:700;color:var(--o-tenue);line-height:1.2}",
      ".pz-curiosita{max-width:420px;font-size:13px;font-weight:700;color:var(--o-testo);background:rgba(224,34,90,.16);box-shadow:inset 0 0 0 1px var(--o-filo-oro);border-radius:12px;padding:5px 10px;line-height:1.3;animation:pzSu .4s both}",
      ".pz-anno{font-size:11px;font-weight:700;color:var(--o-tenue);letter-spacing:.04em}",
      // la classifica (riepilogo) e il carrello
      ".pz-clas{display:flex;flex-direction:column;gap:6px;width:100%;max-width:420px}",
      ".pz-clas.due{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:5px}",
      ".pz-cl{display:flex;align-items:center;gap:8px;padding:4px 10px 4px 4px;border-radius:14px;background:rgba(255,255,255,.08);text-align:left;animation:pzSu .4s both}",
      ".pz-cl.primo{background:rgba(255,79,134,.2);box-shadow:inset 0 0 0 1px rgba(255,79,134,.6)}",
      ".pz-cl .pos{width:26px;text-align:center;font-weight:900;flex:0 0 auto}.pz-cl .fac{width:34px;height:34px}",
      ".pz-cl .nm{flex:1;min-width:0;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".pz-cl .pt{font-weight:900;color:var(--o-oro-testo)}.pz-cl .pi{font-size:12px;font-weight:900;color:var(--o-verde);min-width:38px;text-align:right}",
      ".pz-clas.due .pz-cl{padding:3px 6px 3px 3px;gap:5px}.pz-clas.due .pz-cl .fac{width:26px;height:26px}.pz-clas.due .pz-cl .nm{font-size:13px}.pz-clas.due .pz-cl .pt{font-size:13px}.pz-clas.due .pz-cl .pi{min-width:0;font-size:11px}.pz-clas.due .pz-cl .pos{width:20px}",
      ".pz-car{display:flex;align-items:center;gap:8px;padding:5px 10px 5px 4px;border-radius:14px;background:rgba(255,255,255,.08);text-align:left;animation:pzSu .45s both;width:100%;max-width:420px;box-sizing:border-box}",
      ".pz-car .fac{width:34px;height:34px}.pz-car .cosa{flex:1;min-width:0;display:flex;flex-direction:column}",
      // (20 nov 2026) i premi interi quando c'è posto: le figure vanno a capo e i nomi su più righe; solo se non ci sta (classe
      // «fitta», la mette riempi) una riga di figure coi puntini e due righe di nomi, come prima
      ".pz-car .cosa b{font-size:14px}.pz-car .cosa>span{font-size:26px;line-height:1.2;display:flex;flex-wrap:wrap;gap:0 2px}.pz-car .cosa small{font-size:11.5px;color:var(--o-tenue)}",
      ".pz-cars.fitta .pz-car .cosa>span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pz-cars.fitta .pz-car .cosa small{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2}",
      ".pz-car .tot{font-weight:900;color:var(--o-oro-testo);font-size:15px;white-space:nowrap}",
      ".pz-cars{display:flex;flex-direction:column;gap:6px;width:100%;align-items:center}.pz-cars.due{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:5px;align-items:start}",
      ".pz-cars.due .pz-car{padding:3px 6px 3px 3px;gap:5px}.pz-cars.due .pz-car .fac{width:26px;height:26px}.pz-cars.due .pz-car .cosa>span{font-size:16px}.pz-cars.due .pz-car .tot{font-size:12px}",
      // (21 nov 2026: in due colonne faccina, nome e totale in alto e sotto foto e premi su tutta la larghezza del riquadro; prima i premi stavano in una colonnina stretta tra faccina e totale)
      ".pz-cars.due .pz-car{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;align-content:start;column-gap:5px;row-gap:2px;padding:4px 7px}",
      ".pz-cars.due .pz-car .cosa{display:contents}.pz-cars.due .pz-car .fac{grid-row:1;grid-column:1}.pz-cars.due .pz-car .cosa b{grid-row:1;grid-column:2;min-width:0}.pz-cars.due .pz-car .tot{grid-row:1;grid-column:3}",
      ".pz-cars.due .pz-car .cosa>span,.pz-cars.due .pz-car .cosa small{grid-column:1/-1}",
      // le scelte grandi (il gioco a premi, giro ancora / mi fermo)
      ".pz-scelte{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}",
      ".pz-sc{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:96px;border:0;border-radius:16px;padding:8px;font:inherit;color:#1d1b3a;background:linear-gradient(#fff,#eceef8);box-shadow:inset 0 -4px 0 rgba(14,18,44,.25);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s}",
      ".pz-sc:active{transform:scale(.96)}.pz-sc .i{font-size:30px;line-height:1}.pz-sc b{font-size:16px}.pz-sc small{font-size:11.5px;font-weight:700;color:#4c4a66;line-height:1.25}",
      ".pz-sc.sel{background:linear-gradient(#ffe6ee,#ffc4d6);box-shadow:0 0 0 3px #ff4f86}.pz-sc:disabled{opacity:.55}",
      ".pz-giochi{display:flex;gap:10px;justify-content:center;width:100%}",
      ".pz-gioco{flex:1;max-width:170px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px;border-radius:16px;background:rgba(255,255,255,.1);animation:pzPop .45s both}",
      ".pz-gioco .i{font-size:34px}.pz-gioco b{font-size:16px}.pz-gioco small{font-size:12px;color:var(--o-tenue);line-height:1.25}",
      ".pz-gioco.sel{background:rgba(255,79,134,.25);box-shadow:0 0 0 2px var(--o-oro)}.pz-gioco.via{opacity:.35}",
      // la scelta del gioco a premi (25 ott 2026): una volta sola, con la spiegazione chiara. Chi sceglie: i due giochi grandi nel
      // pannello che sale fin sotto il titolo; chi aspetta: gli stessi due sul maxischermo, uno sotto l'altro
      ".pz-giochi{flex-direction:column;max-width:440px}.pz-gioco{max-width:none;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:12px;row-gap:2px;align-items:center;text-align:left;padding:10px 14px}",
      ".pz-gioco .i{grid-row:1/3;font-size:40px}.pz-gioco b{font-size:18px;color:var(--o-oro-testo)}.pz-gioco small{font-size:13px;font-weight:600}",
      ".pz-pan.su:has(.pz-giochi-pan){top:calc(56px + env(safe-area-inset-top))}",
      // 📺 senza studio (12 nov 2026): col pannello su i punteggi in alto si tolgono (chi ha offerto lo dicono il pannello e il maxischermo): più posto
      ".st-piatto.pz-con-pan .stp-punti{display:none}.st-piatto.pz-con-pan .stp-esci-flt{display:block}",
      ".pz-scelte.pz-giochi-pan{flex:1 1 0;min-height:0;grid-template-columns:minmax(0,1fr);grid-auto-rows:minmax(0,1fr);gap:10px}",
      ".pz-sc.pz-scgioco{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;column-gap:14px;row-gap:4px;align-content:center;align-items:center;text-align:left;min-height:0;padding:12px 16px}",
      ".pz-sc.pz-scgioco .i{grid-row:1/3;font-size:clamp(40px,calc(var(--alt,640px) * .07),64px)}.pz-sc.pz-scgioco b{font-size:clamp(19px,calc(var(--alt,640px) * .03),26px)}",
      ".pz-sc.pz-scgioco small{font-size:clamp(13.5px,calc(var(--alt,640px) * .02),17px);font-weight:600;line-height:1.3}",
      // (21 nov 2026, scelta D del proprietario) le schede della scelta del gioco a premi col vetro scuro della Notte vivace
      ".pz-sc.pz-scgioco{background:linear-gradient(160deg,#272e52,#161b31);color:var(--o-testo);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),inset 0 1px 0 rgba(255,255,255,.09),0 16px 32px -16px rgba(0,0,0,.9)}",
      ".pz-sc.pz-scgioco b{color:var(--o-testo)}.pz-sc.pz-scgioco small{color:var(--o-tenue)}",
      ".pz-sc.pz-scgioco small em,.pz-gioco small em{font-style:normal;color:var(--n-monete,#ffc247)}",   // (28 nov 2026: la frase delle regole anche nella scelta, con la parte in giallo)
      ".pz-sc.pz-scgioco.sel{background:linear-gradient(160deg,#3d2246,#211a33);box-shadow:inset 0 0 0 2px var(--o-oro),0 0 26px -6px rgba(255,79,134,.65)}",
      // (21 nov 2026) i disegni dei giochi a premi al posto delle emoji (iconaPremio): grandi quanto la loro emoji, un po' di più perché sono tessere
      ".pz-ic{display:block;width:1.25em;height:1.25em;-webkit-user-drag:none;user-select:none;pointer-events:none}.i.dis{display:flex;align-items:center;justify-content:center;line-height:1}",
      ".pz-sc.pz-scgioco .i .pz-ic{width:1.5em;height:1.5em}.pz-gioco .i .pz-ic{width:1.35em;height:1.35em}",
      ".pz-testa .i.ic-testa{flex:0 0 auto;font-size:22px;letter-spacing:0}.pz-testa .i.ic-testa .pz-ic{width:26px;height:26px}.pz-testa-ic .tx{min-width:0}",
      ".pz-intro{display:flex;flex-direction:column;align-items:center;gap:8px;animation:pzPop .5s cubic-bezier(.3,1.6,.5,1) both}",
      ".pz-intro .i{font-size:64px;line-height:1}.pz-intro b{font-size:28px;color:var(--o-oro-testo)}.pz-intro p{margin:0;max-width:330px;font-size:16px;font-weight:700;color:var(--o-testo);line-height:1.35}",
      // (20 nov 2026: le regole in tre righe, come si gioca · esempio · punti; più grandi sui telefoni alti)
      ".pz-intro.come{gap:6px;width:100%;max-width:420px}.pz-intro.come .i{font-size:clamp(40px,calc(var(--alt,640px) * .07),64px)}.pz-intro.come b{font-size:clamp(22px,calc(var(--alt,640px) * .036),30px)}",
      ".pz-come{display:flex;flex-direction:column;gap:8px;width:100%;text-align:left;margin-top:4px}",
      ".pz-come .r{display:flex;flex-direction:column;gap:2px;padding:9px 13px;border-radius:14px;background:var(--o-carta,rgba(255,255,255,.07));box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}",
      ".pz-come .r i{font-style:normal;font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--o-oro-testo)}",
      ".pz-come .r span{font-size:clamp(15px,calc(var(--alt,640px) * .0235),19px);font-weight:700;line-height:1.32;color:var(--o-testo)}",
      ".pz-come .r.es{background:rgba(79,216,255,.1);box-shadow:inset 0 0 0 1px rgba(79,216,255,.25)}.pz-come .r.es i{color:#4fd8ff}",
      ".pz-come .r.pt span{font-size:clamp(14px,calc(var(--alt,640px) * .022),18px);color:var(--o-tenue)}",
      // (21 nov 2026: sul telefono basso, se non ci stanno, si stringono: adattaIntro in prezzo.js)
      ".pz-intro.come.f1,.pz-intro.come.f2{gap:4px}.pz-intro.come.f1 .i{font-size:34px}.pz-intro.come.f2 .i{font-size:28px}.pz-intro.come.f1 b{font-size:21px}.pz-intro.come.f2 b{font-size:19px}",
      ".pz-intro.f1 .pz-come,.pz-intro.f2 .pz-come{gap:5px;margin-top:0}.pz-intro.f1 .pz-come .r{padding:6px 11px}.pz-intro.f2 .pz-come .r{padding:5px 10px;gap:1px}.pz-intro.f2 .pz-come .r i{font-size:10.5px}",
      ".pz-intro.f1 .pz-come .r span{font-size:14.5px;line-height:1.27}.pz-intro.f1 .pz-come .r.pt span{font-size:13.5px}.pz-intro.f2 .pz-come .r span{font-size:13.5px;line-height:1.24}.pz-intro.f2 .pz-come .r.pt span{font-size:12.5px}",
      // (28 nov 2026, scelta A: una frase sola al posto dei tre riquadri; il disegno e la frase grandi, la parte importante in giallo)
      ".pz-intro.frase{gap:8px;width:100%;max-width:440px}.pz-intro.frase .i{font-size:clamp(46px,calc(var(--alt,640px) * .095),76px)}.pz-intro.frase b{font-size:clamp(25px,calc(var(--alt,640px) * .042),34px);line-height:1.1}",
      ".pz-intro .pz-frase{margin:6px 0 0;max-width:340px;font-size:clamp(21px,calc(var(--alt,640px) * .031),25px);font-weight:800;line-height:1.3;color:var(--o-testo);text-wrap:balance}",
      ".pz-intro .pz-frase em{font-style:normal;color:var(--n-monete,#ffc247)}",
      // (sul telefono basso, se non ci sta: prima più piccolo il disegno, poi anche le scritte; adattaIntro in prezzo.js)
      ".pz-intro.frase.f1,.pz-intro.frase.f2{gap:5px}.pz-intro.frase.f1 .i{font-size:38px}.pz-intro.frase.f2 .i{font-size:30px}.pz-intro.frase.f1 b{font-size:23px}.pz-intro.frase.f2 b{font-size:21px}",
      ".pz-intro.f1 .pz-frase{font-size:18px;margin-top:2px}.pz-intro.f2 .pz-frase{font-size:16.5px;margin-top:0;line-height:1.26}",
      // la ruota del 100
      ".pz-ruota{position:relative;height:calc(var(--h) * 3);border-radius:18px;overflow:hidden;background:#140d3a;box-shadow:inset 0 0 0 3px #ffd43b,0 6px 20px rgba(0,0,0,.45);touch-action:none;cursor:grab}",
      ".pz-ruota .pz-rstr{position:absolute;left:0;right:0;top:0;will-change:transform}",
      ".pz-rcel{position:relative;height:var(--h);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:calc(var(--h) * .55);border-bottom:2px solid rgba(0,0,0,.35);box-sizing:border-box}",
      // i pallini su cui batte la freccia: grandi tra un numero e l'altro, piccoli (metà) a metà numero
      ".pz-rcel::before,.pz-rcel::after{content:\"\";position:absolute;z-index:1;border-radius:50%;background:radial-gradient(circle at 32% 32%,#fffbe6,#ffd66b 55%,#d99a12);box-shadow:0 0 0 1px rgba(110,64,0,.6),0 1px 3px rgba(0,0,0,.5);pointer-events:none}",
      ".pz-rcel::before{width:calc(var(--h) * .17);height:calc(var(--h) * .17);right:calc(var(--h) * .36);bottom:calc(var(--h) * -.085 - 1px)}",
      ".pz-rcel::after{width:calc(var(--h) * .09);height:calc(var(--h) * .09);right:calc(var(--h) * .4);top:50%;margin-top:calc(var(--h) * -.045)}",
      ".pz-ruota.mini .pz-rcel::before,.pz-ruota.mini .pz-rcel::after{box-shadow:0 0 0 1px rgba(110,64,0,.6)}",
      ".pz-rcel.oro{background:linear-gradient(90deg,#b8860b,#ffe066 40%,#fff3bf 50%,#ffe066 60%,#b8860b);color:#3b2a00}",
      ".pz-rcel.arg{background:linear-gradient(90deg,#868e96,#e9ecef 40%,#fff 50%,#e9ecef 60%,#868e96);color:#212529}",
      ".pz-rcel.rosso{background:linear-gradient(90deg,#a61e4d,#ff6b6b 40%,#ffc9c9 50%,#ff6b6b 60%,#a61e4d);color:#fff}",
      ".pz-rcel.verde{background:linear-gradient(90deg,#2b8a3e,#69db7c 40%,#d3f9d8 50%,#69db7c 60%,#2b8a3e);color:#05310f}",
      ".pz-ruota .luce{position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(10,6,40,.75),rgba(10,6,40,0) 30%,rgba(10,6,40,0) 70%,rgba(10,6,40,.75))}",
      ".pz-ruota .freccia{position:absolute;right:-2px;top:50%;width:0;height:0;margin-top:-14px;border:14px solid transparent;border-right:22px solid #ff3ea5;pointer-events:none}",
      ".pz-ruota.attiva{box-shadow:inset 0 0 0 3px var(--o-verde),0 0 0 4px rgba(111,240,166,.35),0 6px 20px rgba(0,0,0,.45)}",
      ".pz-ruota.debole,.pz-scuoti{animation:pzScuoti .4s}",
      "@keyframes pzScuoti{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}",
      ".pz-rgriglia{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;width:100%;max-width:420px}",
      // le ruote di tutti, dal vivo (4 per schermata): la ruota piccola a sinistra, chi è e il suo numero a destra
      ".pz-ruota.mini{flex:0 0 auto;width:calc(var(--h) * 2);border-radius:10px;box-shadow:inset 0 0 0 2px var(--o-oro);cursor:default}",
      ".pz-ruota.mini .pz-rcel{border-bottom-width:1px}.pz-ruota.mini .freccia{margin-top:-7px;border-width:7px;border-right-width:11px}",
      ".pz-rcard{display:flex;align-items:center;gap:6px;padding:4px;border-radius:12px;background:rgba(255,255,255,.09);text-align:left;min-width:0}",
      ".pz-rcard.nuova .pz-ruota.mini .pz-rstr{opacity:.15}.pz-rcard.nuova .pz-ruota.mini::after{content:\"?\";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 calc(var(--h) * 1.1)/1 system-ui,sans-serif;color:var(--o-oro-testo);pointer-events:none}",
      ".pz-rcard[hidden]{display:none}.pz-rcard .info{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}",
      ".pz-rcard .chi{display:flex;align-items:center;gap:4px;min-width:0}.pz-rcard .fac{width:22px;height:22px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.14);flex:0 0 auto}.pz-rcard .fac svg{width:100%;height:100%;display:block}",
      ".pz-rcard .nm{min-width:0;font-size:12.5px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".pz-rcard .val{font-weight:900;font-size:17px;color:var(--o-oro-testo);white-space:nowrap;font-variant-numeric:tabular-nums}.pz-rcard .st{font-size:11px;font-weight:800;color:var(--o-tenue);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".pz-rcard.gira{box-shadow:0 0 0 2px var(--o-verde)}.pz-rcard.fuori{background:rgba(255,93,108,.2)}.pz-rcard.fuori .val{color:var(--o-rosso-testo)}.pz-rcard.cento{background:rgba(255,79,134,.3);box-shadow:0 0 0 2px var(--o-oro)}",
      ".pz-rpag{display:flex;align-items:center;justify-content:center;gap:10px;font-size:12px;font-weight:800;color:var(--o-tenue)}.pz-rpag[hidden]{display:none}",
      ".pz-rpag button{border:0;border-radius:99px;width:30px;height:26px;font:900 14px/1 system-ui,sans-serif;color:#fff;background:rgba(255,255,255,.16);cursor:pointer;touch-action:manipulation}",
      ".pz-rg{display:flex;align-items:center;gap:6px;padding:4px 8px 4px 4px;border-radius:12px;background:rgba(255,255,255,.09);text-align:left;font-weight:800;min-width:0}",
      ".pz-rg .fac{width:28px;height:28px}.pz-rg .nm{flex:1;min-width:0;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".pz-rg .val{font-weight:900;font-size:16px;color:var(--o-oro-testo);white-space:nowrap}.pz-rg.fuori{background:rgba(255,93,108,.2)}.pz-rg.fuori .val{color:var(--o-rosso-testo)}",
      ".pz-rg.cento{background:rgba(255,79,134,.3);box-shadow:0 0 0 2px var(--o-oro)}.pz-rg.vince{box-shadow:0 0 0 2px var(--o-verde);background:rgba(52,209,122,.25)}",
      ".pz-big100{font-size:44px;font-weight:900;color:#ff3ea5;text-shadow:0 0 18px rgba(255,62,165,.7),0 3px 0 #000;animation:pzPulsa .45s ease-in-out 3}",
      // i riquadri dei prodotti (tessere): la misura delle scritte la sceglie la forma (g, v0… t2)
      ".pz-tes{flex:1 1 0;min-height:0;width:100%;max-width:480px;display:grid;grid-template-columns:repeat(var(--cols,2),minmax(0,1fr));gap:6px;--fn:15px;--fd:12px}",
      ".pz-te{position:relative;min-width:0;min-height:0;overflow:hidden;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 7px;border-radius:14px;background:linear-gradient(#ffffff,#f5f6fb);color:#1d1b3a;text-align:center;box-shadow:0 4px 12px rgba(0,0,0,.3),inset 0 -3px 0 rgba(14,18,44,.16);animation:pzPop .45s cubic-bezier(.3,1.6,.5,1) both;transition:background .2s,box-shadow .2s}",
      ".pz-tes.fermo .pz-te{animation:none}",
      ".pz-te .fo{flex:1 1 0;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;line-height:1;font-size:40px}.pz-te.centro{justify-content:center}",
      ".pz-te .fo img{display:block;max-width:100%;max-height:100%;border-radius:9px;box-shadow:0 2px 8px rgba(0,0,0,.22);background:#fff}.pz-te .fo.copre img{width:100%;height:100%;object-fit:cover}",
      ".pz-te .tx{flex:0 0 auto;min-width:0;max-width:100%;display:flex;flex-direction:column;gap:1px;overflow-wrap:break-word;hyphens:auto}",
      // (21 nov 2026: il nome non si spezza a metà parola, «salvadana / io»: i riquadri cercano una forma dove ci sta intero; solo se non ci sta in nessuna, «spezza»)
      ".pz-te .tx b{overflow-wrap:normal;hyphens:manual}.pz-tes.spezza .pz-te .tx b{overflow-wrap:break-word}",
      ".pz-te .tx b{font-size:var(--fn);font-weight:900;line-height:1.15}.pz-te .tx small{font-size:var(--fd);font-weight:600;color:#4c4a66;line-height:1.22}",
      ".pz-te .ex{flex:0 0 auto;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px;max-width:100%}",
      ".pz-te .nb{position:absolute;left:4px;top:4px;z-index:1;min-width:20px;height:20px;padding:0 4px;box-sizing:border-box;border-radius:99px;background:#b0184f;color:#fff;font-size:12px;font-weight:900;line-height:20px;text-align:center;box-shadow:0 1px 4px rgba(0,0,0,.3)}",
      ".pz-te.sel{background:linear-gradient(#ffe6ee,#ffc4d6);box-shadow:0 0 0 3px #ff4f86,0 4px 14px rgba(224,34,90,.5)}",
      ".pz-tes.g{--fn:18px;--fd:14px}.pz-tes.v0,.pz-tes.o0{--fn:15.5px;--fd:12.5px}.pz-tes.v1,.pz-tes.o1,.pz-tes.t0{--fn:13.5px;--fd:11.5px}.pz-tes.t1{--fn:12.5px;--fd:10.5px}.pz-tes.t2{--fn:11.5px;--fd:10px;gap:4px}",
      // (foto di lato: nelle forme «o» e nell'ultimo riquadro largo)
      ".pz-tes.c2 .pz-te.largo{grid-column:1/-1}.pz-tes.o .pz-te,.pz-te.largo{flex-direction:row;text-align:left;gap:8px;padding:5px 8px 5px 5px}",
      ".pz-tes.o .pz-te .fo,.pz-te.largo .fo{flex:0 0 auto;width:auto;height:100%;aspect-ratio:4/3;max-width:42%}.pz-tes.o .pz-te .tx,.pz-te.largo .tx{flex:1 1 0}",
      // (foto piccola: nelle forme «t», il numero prima della foto)
      ".pz-tes.t .pz-te{flex-direction:row;text-align:left;gap:6px;padding:4px 7px 4px 5px}.pz-tes.t .pz-te .tx{flex:1 1 0}",
      ".pz-tes.t .pz-te .fo{flex:0 0 auto;width:40px;height:40px;aspect-ratio:auto;max-width:none;font-size:30px}.pz-tes.t .pz-te .fo img{width:100%;height:100%;object-fit:cover;border-radius:22%}",
      ".pz-tes.t .pz-te .nb{position:static;flex:0 0 auto;order:-1}",
      ".pz-tes.t1 .pz-te .fo{width:32px;height:32px;font-size:25px}.pz-tes.t2 .pz-te{padding:3px 6px 3px 4px}.pz-tes.t2 .pz-te .fo{width:24px;height:24px;font-size:19px}",
      ".pza-svela .pz-tes.t3 .pz-te .tx small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".pz-tes.t3{--fn:11px;--fd:10px;gap:3px}.pz-tes.t3 .pz-te{padding:2px 6px}.pz-tes.t3 .pz-te .fo{display:none}",
      // (il cartellino sotto le scritte: nelle forme con la foto di lato si allinea a sinistra)
      ".pz-te .tx .ex{margin-top:3px}.pz-tes.o .tx .ex,.pz-tes.t .tx .ex,.pz-te.largo .tx .ex{justify-content:flex-start}",
      // (l'ultima rete: niente ci sta neanche piccolo → i riquadri crescono e lo spazio scorre)
      ".pz-tes.scorre{grid-template-rows:none!important;grid-auto-rows:auto;overflow-y:auto;align-content:start}.pz-tes.scorre .pz-te{overflow:visible}",
      // la vetrina (il pacco della misteriosa è un riquadro anche lui)
      ".pz-te .pz-tag{font-size:14px;padding:3px 9px 3px 16px;opacity:0;transform:scale(.4);transition:transform .4s cubic-bezier(.3,1.6,.5,1),opacity .2s}.pz-te .pz-tag.su{opacity:1;transform:none}",
      ".pz-te.mist{background:rgba(224,34,90,.14);border:2px dashed var(--o-oro-testo);box-shadow:none;color:var(--o-testo)}.pz-te.mist .tx small{color:var(--o-tenue);font-weight:700}",
      ".pz-vtit{text-wrap:balance;font-size:22px;font-weight:900;color:var(--o-oro-testo);padding:0 40px;line-height:1.15}",
      // la Vetrina misteriosa: il pacco, il titolo rosa della misteriosa, le due vetrine in breve nella rivelazione
      ".pz-vbox{flex:1 1 0;min-height:0;display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;max-width:480px}.pz-vtit.mist{color:var(--o-oro-testo)}",
      ".pz-mist{display:flex;align-items:center;gap:10px;width:100%;max-width:420px;padding:6px 12px;border-radius:14px;border:2px dashed var(--o-oro-testo);background:rgba(224,34,90,.14);text-align:left;animation:pzPop .45s cubic-bezier(.3,1.6,.5,1) both}",
      ".pz-mist .i{font-size:30px;flex:0 0 auto}.pz-mist b{display:block;font-size:15px;color:var(--o-testo)}.pz-mist small{font-size:11.5px;font-weight:700;color:var(--o-tenue)}",
      ".pz-due{display:flex;flex-direction:column;gap:6px;width:100%;max-width:420px}",
      ".pz-vt{display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:14px;background:rgba(255,255,255,.1);animation:pzPop .4s both}.pz-vt .i{font-size:22px}.pz-vt .t{flex:1;min-width:0;text-align:left;font-weight:800;line-height:1.15;text-wrap:balance}.pz-vt b{font-size:17px;color:var(--o-oro-testo);white-space:nowrap}",
      ".pz-sc.mist{background:linear-gradient(#ffe3f3,#ffb8de)}.pz-sc.mist.sel{background:linear-gradient(#ffe6ee,#ffc4d6)}",
      ".pz-tot{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:900;color:#fff}",
      ".pz-indizio{font-size:14px;font-weight:800;color:var(--o-testo);background:rgba(224,34,90,.18);box-shadow:inset 0 0 0 1px var(--o-filo-oro);border-radius:12px;padding:5px 10px;line-height:1.3}.pz-indizio small{display:block;font-size:12px;font-weight:600}",
      ".pz-tutto{white-space:nowrap;font-size:min(32px,calc(10.4vw / var(--pz-z,1)));font-weight:900;color:var(--o-oro-testo);text-shadow:0 0 22px rgba(255,79,134,.8),0 3px 0 #a85c00;animation:pzPulsa .5s ease-in-out 4}",
      // ⏩ Avanti
      ".pz-avanti{display:flex;align-items:center;justify-content:center;gap:10px}.pz-avanti .quanti{font-size:14px;font-weight:800;background:rgba(255,255,255,.22);border-radius:99px;padding:2px 10px}",
      ".pz-attesa{margin:0;text-align:center;font-weight:800;color:var(--o-tenue)}",
      "@media (prefers-reduced-motion:reduce){.pz-och,.pz-cl,.pz-car,.pz-te,.pz-gioco,.pz-intro,.pz-banner{animation:none}}"
    ].join("");
    document.head.appendChild(s);
  }

  // ---------------- i disegni dei giochi a premi (21 nov 2026, scelti dal proprietario al posto delle emoji) ----------------
  // js/games/prezzo-disegni.js (SG_PREZZO_DISEGNI): un SVG per gioco. Si mostrano come immagine (ognuna coi suoi id, mai due
  // disegni uguali che si pestano), fatta una volta sola per gioco. Senza disegno: l'emoji del gioco, come prima.
  var DIS_URL = {};
  function disegnoURL(tipo) {
    var d = window.SG_PREZZO_DISEGNI; if (!d || !d[tipo]) return null;
    return DIS_URL[tipo] || (DIS_URL[tipo] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(d[tipo]));
  }
  // l'icona di un gioco a premi: <span class="i"> col disegno dentro (classe «dis»), o con l'emoji
  function iconaPremio(el, tipo, emoji, cls) {
    var u = disegnoURL(tipo), c = "i" + (cls ? " " + cls : "");
    if (!u) return el("span", { class: c, text: emoji || "🎁" });
    var sp = el("span", { class: c + " dis" }), im = document.createElement("img");
    im.className = "pz-ic"; im.alt = ""; im.src = u; im.draggable = false; im.decoding = "async";
    sp.appendChild(im); return sp;
  }
  // la testata di un gioco a premi (in alto sul maxischermo): il disegno e il titolo; dici(testo) cambia solo il titolo
  function testaPremio(el, tipo, testo, emoji) {
    var tx = el("span", { class: "tx", text: testo }), d = el("div", { class: "pz-testa pz-testa-ic" }, [ iconaPremio(el, tipo, emoji, "ic-testa"), tx ]);
    d.dici = function (t) { tx.textContent = t; };
    return d;
  }

  window.SGPrezzoScena = {
    iconaPremio: iconaPremio, testaPremio: testaPremio, disegnoURL: disegnoURL,
    fmtN: fmtN, fmtE: fmtE, tondo2: tondo2, passo: passo, margine: margine, arrotonda: arrotonda, conCent: conCent,
    CAT: CAT, ORDINE_CAT: ORDINE_CAT, FX: FX, vibra: vibra,
    scheda: scheda, cartellino: cartellino, sipario: sipario, contachilometri: contachilometri, durataConta: durataConta,
    urlFoto: urlFoto, precarica: precarica, figura: figura, miniprod: miniprod, tessere: tessere, sottoDi: sottoDi, doveDi: doveDi,
    barraTempo: barraTempo, pannello: pannello, tastierino: tastierino,
    SPICCHI: SPICCHI, ruota: ruota, coloreSpicchio: coloreSpicchio,
    stile: stile
  };
})();
