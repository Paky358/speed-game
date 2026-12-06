/* =========================================================
   🧩 PREPARIAMO LA PARTITA (6 dic 2026, PROPOSTA per il proprietario dal Cervello; ramo prepara-partita, NON pubblicato)
   Il proprietario: le schermate prima della partita sono «fatte male» e diverse da gioco a gioco: un metodo solo per tutti.
   Acceso SOLO con window.__prepara = "A" | "B" (o localStorage sg-prepara): A = copertina appena accennata, B = più presente.
   Spento = tutto com'era.

   Cosa fa, per tutte le schermate dopo la pagina del gioco e fino alla partita:
   - testata(s, g, passo): la stessa testata (‹, la copertina del gioco in piccolo, il nome, il passo: «Prepariamo la partita»,
     «Regole», «Sala QWMV») e dietro la copertina sfumata e scura solo in alto (sfondo: disegnata UNA volta in una tela piccola,
     niente filtri che si ricalcolano, niente immagini nuove);
   - regole(box): le regole che disegna il gioco (i mattoncini comuni: .etichetta, .modo-griglia/.modo-chip, .cat-griglia/
     .cat-chip) diventano riquadri di vetro con un titolino piccolo, le scelte da due un interruttore largo (sotto, la frase
     della scelta accesa), quelle da tre o più gettoni compatti, le categorie gettoni piccoli 3 per riga con «Tutte».
     Il gioco non cambia: si spostano solo i suoi nodi (i riferimenti che tiene restano buoni);
   - gente(...): sullo stesso telefono chi gioca, gettoni in fila col «+» (al posto di «La sala»);
   - finestra(...): la finestra delle regole della saletta online, a tutto schermo con la stessa testata.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  var el = cuore.el, svuota = cuore.svuota;

  function variante() {
    var v = window.__prepara;
    if (!v) try { v = localStorage.getItem("sg-prepara"); } catch (e) {}
    return v === "A" || v === "B" ? v : null;
  }
  function foto(g) { return g && g.id && (!window.SG_FOTO || SG_FOTO[g.id]) ? "carte/giochi/" + g.id + ".jpg" : null; }

  // ---- 🖼️ lo sfondo: la copertina sfocata, scura, solo in alto, che si scioglie nel blu notte ----
  // Disegnata UNA volta: la copertina rimpicciolita (pochi pixel = già sfocata), allargata in una tela piccola, scurita e
  // sfumata verso il basso fino a sparire. La tela poi la allarga il CSS: ferma, nessun lavoro a ogni fotogramma.
  var SFONDO = { A: { px: 14, buio: .5, alfa: .62, alto: .38 }, B: { px: 34, buio: .22, alfa: .95, alto: .56 } };
  function sfondo(s, g, v) {
    var f = foto(g), P = SFONDO[v] || SFONDO.A;
    var amb = el("div", { class: "pp-amb", "aria-hidden": "true" });
    amb.style.height = Math.round(P.alto * 100) + "%";
    s.insertBefore(amb, s.firstChild);
    if (!f) return amb;
    var img = new Image(); img.decoding = "async";
    img.onload = function () {
      if (!amb.isConnected && !document.body.contains(s)) return;
      var t0 = performance.now();
      var iw = img.naturalWidth || 800, ih = img.naturalHeight || 447;
      var w0 = P.px, h0 = Math.max(4, Math.round(w0 * ih / iw));
      var c1 = document.createElement("canvas"); c1.width = w0; c1.height = h0;
      var x1 = c1.getContext("2d"); x1.imageSmoothingEnabled = true; x1.imageSmoothingQuality = "high"; x1.drawImage(img, 0, 0, w0, h0);
      // la tela vera: 96 di larghezza, alta quanto lo spazio (in proporzione)
      var r = amb.getBoundingClientRect(), W = 96, H = Math.max(40, Math.round(W * (r.height || 300) / (r.width || 360)));
      var c = document.createElement("canvas"); c.width = W; c.height = H;
      var x = c.getContext("2d"); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
      try { x.filter = "blur(" + (v === "B" ? 2.2 : 3.5) + "px) saturate(" + (v === "B" ? 1.25 : 1.1) + ")"; } catch (e) {}
      // la copertina «cover» nella parte alta della tela (centrata in larghezza)
      var k = Math.max(W / w0, (H * .85) / h0), dw = w0 * k, dh = h0 * k;
      x.drawImage(c1, (W - dw) / 2, 0, dw, dh);
      try { x.filter = "none"; } catch (e) {}
      // scura (verso il blu notte) e sfumata verso il basso fino a sparire
      x.globalCompositeOperation = "source-atop";
      x.fillStyle = "rgba(13,16,32," + P.buio + ")"; x.fillRect(0, 0, W, H);
      var gB = x.createLinearGradient(0, 0, 0, H); gB.addColorStop(0, "rgba(13,16,32,0)"); gB.addColorStop(1, "rgba(13,16,32,.55)");
      x.fillStyle = gB; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = "destination-in";
      var gA = x.createLinearGradient(0, 0, 0, H);
      gA.addColorStop(0, "rgba(0,0,0," + P.alfa + ")"); gA.addColorStop(.38, "rgba(0,0,0," + (P.alfa * .72).toFixed(3) + ")");
      gA.addColorStop(.75, "rgba(0,0,0," + (P.alfa * .22).toFixed(3) + ")"); gA.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = gA; x.fillRect(0, 0, W, H);
      c.className = "pp-tela";
      amb.appendChild(c);
      (window.__ppMs = window.__ppMs || []).push(Math.round((performance.now() - t0) * 10) / 10);   // (per la misura: quanto costa disegnarla, una volta)
    };
    img.src = f;
    return amb;
  }

  // ---- 🧢 la testata uguale per tutti: ‹, la copertina piccola, il nome, il passo ----
  // (la testa di prima resta nella pagina, nascosta: la saletta ci scrive lo stato e il nome del gioco)
  function testata(s, g, passo, o) {
    var v = variante(); if (!v || !s) return null;
    o = o || {};
    var testa = s.querySelector(".testa"); if (!testa) return null;
    s.classList.add("pp", "pp-" + v);
    var vecchi = [].slice.call(testa.children).filter(function (n) { return !n.matches("button.btn-piccolo"); });
    var cassa = el("div", { class: "pp-vecchi", hidden: "hidden" }); vecchi.forEach(function (n) { cassa.appendChild(n); });
    var f = foto(g), mini = el("div", { class: "pp-mini" });
    if (f) { var im = el("img", { src: f, alt: "", decoding: "async" }); im.onerror = function () { svuota(mini); mini.appendChild(el("span", { text: g.icona || "🎲" })); }; mini.appendChild(im); }
    else mini.appendChild(el("span", { text: (g && g.icona) || "🎲" }));
    var pas = el("span", { class: "pp-passo" });
    function scrivi(t) {
      svuota(pas);
      var m = /^(Sala|Stanza) ([A-Z0-9]{4,6})$/.exec(t || "");
      if (m) { pas.appendChild(document.createTextNode(m[1] + " ")); pas.appendChild(el("b", { class: "pp-cod", text: m[2] })); }
      else pas.textContent = t || "";
    }
    scrivi(passo);
    testa.classList.add("pp-testa");
    testa.appendChild(mini);
    testa.appendChild(el("div", { class: "pp-tt" }, [ el("b", { class: "pp-nome", text: (g && g.nome) || "" }), pas ]));
    testa.appendChild(cassa);
    if (!o.senzaSfondo) sfondo(s, g, v);
    return { passo: scrivi, v: v };
  }

  // ---- 🪟 le regole del gioco nei riquadri di vetro ----
  // raggruppa: «etichetta + quello che segue fino alla prossima» diventa un riquadro; un contenitore del gioco con dentro
  // delle etichette (es. la Mini Asta: wrapTema, wrapFanta) si guarda dentro (resta com'è, trasparente)
  function contiene(n, sel) { return n.nodeType === 1 && !!n.querySelector(sel); }
  function raggruppa(C) {
    var riq = null;
    [].slice.call(C.children).forEach(function (n) {
      if (n.classList.contains("pp-riq")) { riq = n; return; }
      if (n.classList.contains("pp-dentro")) { raggruppa(n); riq = null; return; }
      if (n.classList.contains("etichetta")) { riq = el("div", { class: "pp-riq" }); C.insertBefore(riq, n); riq.appendChild(n); return; }
      if (contiene(n, ".etichetta")) { n.classList.add("pp-dentro"); raggruppa(n); riq = null; return; }
      if (!riq) { riq = el("div", { class: "pp-riq pp-senza" }); C.insertBefore(riq, n); }
      riq.appendChild(n);
    });
  }
  // lo stile scritto a mano dal gioco sulle griglie (grid-template-columns, flex…) lo toglie (resta solo «nascosto»)
  function pulisci(n) {
    var st = n.getAttribute("style"); if (!st) return;
    if (/display\s*:\s*none/i.test(st)) n.setAttribute("style", "display:none"); else n.removeAttribute("style");
  }
  function testoMt(c) { var t = c.querySelector(".mt"); return ((t ? t.textContent : c.textContent) || "").trim(); }
  // le scelte: da due = un interruttore largo; da tre o più = gettoni compatti. Sotto, la frase della scelta accesa
  function scelte(box) {
    var gruppi = [];
    [].forEach.call(box.querySelectorAll(".modo-chip"), function (c) { var p = c.parentNode; if (p && gruppi.indexOf(p) < 0) gruppi.push(p); });
    gruppi.forEach(function (G) {
      if (G.classList.contains("pp-scelte")) return;
      var chips = [].filter.call(G.children, function (c) { return c.classList && c.classList.contains("modo-chip"); });
      if (chips.length < 2) return;
      G.classList.add("pp-scelte"); pulisci(G); chips.forEach(pulisci);
      var corti = chips.every(function (c) { return testoMt(c).length <= 11; });
      if (chips.length === 2) G.classList.add("pp-due");
      else if (corti) G.classList.add("pp-col3");
      else if (chips.length === 3) G.classList.add("pp-col3", "pp-alti");
      else G.classList.add("pp-col2");
      // la frase della scelta accesa (il .ms dei riquadri), una volta sola sotto
      if (!chips.some(function (c) { return c.querySelector(".ms, .md"); })) return;
      var sp = el("p", { class: "pp-spiega" });
      G.parentNode.insertBefore(sp, G.nextSibling);
      function agg() {
        var a = chips.filter(function (c) { return c.classList.contains("attiva"); })[0], m = a && a.querySelector(".ms, .md");
        var t = m ? m.textContent.trim() : "";
        if (sp.textContent !== t) sp.textContent = t;
        sp.hidden = !t || !!G.hidden;
      }
      agg();
      if (window.MutationObserver) new MutationObserver(function () { requestAnimationFrame(agg); }).observe(G, { subtree: true, attributes: true, attributeFilter: ["class", "hidden"], childList: true, characterData: true });
    });
  }
  // le categorie: gettoni piccoli, 3 per riga, tutte in vista; «Tutte» nell'angolo del riquadro (se se ne possono scegliere tante)
  function categorie(box) {
    var gruppi = [];
    [].forEach.call(box.querySelectorAll(".cat-chip"), function (c) { var p = c.parentNode; if (p && gruppi.indexOf(p) < 0) gruppi.push(p); });
    gruppi.forEach(function (G) {
      if (G.classList.contains("pp-cat")) return;
      var chips = [].filter.call(G.children, function (c) { return c.classList && c.classList.contains("cat-chip"); });
      if (!chips.length) return;
      G.classList.add("pp-cat"); pulisci(G); chips.forEach(pulisci);
      var accese = chips.filter(function (c) { return c.classList.contains("attiva"); }).length;
      // una sola accesa = si sceglie UNA cosa (es. L'Infiltrato): come le scelte, da due un interruttore largo
      if (accese === 1) { G.classList.add("pp-radio"); if (chips.length === 2) G.classList.add("pp-due"); else if (chips.length > 3) G.classList.add("pp-col3"); }
      var riq = G.closest(".pp-riq");
      if (chips.length < 4 || accese < 2 || !riq) return;   // (una sola accesa = si sceglie UNA cosa: niente «Tutte»)
      var b = el("button", { class: "pp-tutte", type: "button", onclick: function () {
        chips.forEach(function (c) { if (!c.classList.contains("attiva") && !c.hidden) c.click(); });
        requestAnimationFrame(agg);
      } });
      function agg() {
        var tutte = chips.every(function (c) { return c.classList.contains("attiva") || c.hidden; }), t = tutte ? "✓ Tutte" : "Tutte";
        if (b.textContent !== t) b.textContent = t;
        b.classList.toggle("si", tutte);
      }
      agg(); riq.classList.add("pp-con-tutte"); riq.appendChild(b);
      if (window.MutationObserver) new MutationObserver(function () { requestAnimationFrame(agg); }).observe(G, { subtree: true, attributes: true, attributeFilter: ["class"] });
    });
  }
  function regole(box) {
    if (!variante() || !box) return box;
    box.classList.add("pp-regole");
    raggruppa(box); scelte(box); categorie(box);
    // il gioco che aggiunge pezzi dopo (es. una sezione che compare): si rimettono nei riquadri
    if (!box.__ppOss && window.MutationObserver) {
      box.__ppOss = new MutationObserver(function (l) {
        var nuovi = l.some(function (m) { return [].some.call(m.addedNodes, function (n) { return n.nodeType === 1 && !n.classList.contains("pp-riq") && !n.classList.contains("pp-spiega") && !n.classList.contains("pp-tutte"); }); });
        if (nuovi) requestAnimationFrame(function () { raggruppa(box); scelte(box); categorie(box); });
      });
      box.__ppOss.observe(box, { childList: true });
    }
    return box;
  }

  // ---- 👥 sullo stesso telefono: chi gioca, gettoni in fila col «+» ----
  var EMO = ["🦊", "🐯", "🦄", "🐼", "🐸", "🦁", "🐙", "🐧", "🦉", "🐢", "🐬", "🐻", "🦈", "🐉", "🍕", "🚀"];
  var COL = ["lampone", "ciano", "oro", "verde", "viola", "arancio", "acqua", "magenta", "lime", "blu", "rosso"];
  function gettoneDi(p, i) {
    var io = cuore.profiloAttivo && cuore.profiloAttivo();
    if (i === 0 && io && p.nome === io.nome && cuore.mioGettone) { var m = cuore.mioGettone(); if (m) return m; }
    // (le faccine gialle di «La sala» non sono gettoni: al loro posto un animaletto, sempre lo stesso per quel posto)
    return { g: 1, e: EMO.indexOf(p.emoji) >= 0 ? p.emoji : EMO[i % EMO.length], c: [COL[i % COL.length]] };
  }
  function disco(cfg, px) {
    var G = window.SGGettone;
    if (!G) return el("span", { class: "pp-disco", text: cfg.e });
    var d = el("span", { class: "pp-disco" }); d.innerHTML = G.svg(cfg, { quadrato: true, px: px });
    return d;
  }
  // gruppo = la lista del core [{nome, emoji}] (la stessa di «La sala»), min/max = quanti ne servono; dopo() a ogni cambio
  function gente(s, gruppo, min, max, dopo) {
    var conta = el("span", { class: "pp-quanti" }), lim = el("span", { class: "pp-lim" });
    var fila = el("div", { class: "pp-fila" });
    var piu = el("button", { class: "pp-piu", type: "button", "aria-label": "Aggiungi un giocatore", text: "+", onclick: function () { foglio(-1); } });
    var box = el("div", { class: "pp-riq pp-gente" }, [
      el("div", { class: "etichetta" }, [ el("span", { text: "Chi gioca" }), conta, lim ]),
      el("div", { class: "pp-gente-riga" }, [ fila, piu ])
    ]);
    function disegna() {
      svuota(fila);
      gruppo.forEach(function (p, i) {
        fila.appendChild(el("button", { class: "pp-g", type: "button", "aria-label": "Cambia " + (p.nome || "giocatore"), onclick: function () { foglio(i); } }, [
          disco(gettoneDi(p, i), 40), el("span", { class: "pp-n", text: (p.nome || "").trim() || ("Giocatore " + (i + 1)) })
        ]));
      });
      conta.textContent = " · " + gruppo.length;
      var poco = gruppo.length < min;
      lim.textContent = poco ? "ne servono almeno " + min : (min === max ? min + " giocatori" : "da " + min + " a " + max);
      lim.classList.toggle("poco", poco);
      piu.hidden = gruppo.length >= max;
      box.classList.toggle("pochi", poco);
      if (dopo) dopo(gruppo.length);
    }
    // il foglio dal basso: il nome, l'emoji e (per chi c'è già) «Togli»; in fondo i profili salvati sul telefono, da aggiungere al volo
    function foglio(i) {
      var nuovo = i < 0, p = nuovo ? { nome: "", emoji: EMO.filter(function (e) { return !gruppo.some(function (x) { return x.emoji === e; }); })[0] || EMO[0] } : gruppo[i];
      var emo = p.emoji, campo = el("input", { type: "text", value: p.nome || "", maxlength: "16", placeholder: "Il nome", "aria-label": "Il nome" });
      var tasti = el("div", { class: "pp-emo" });
      function disegnaEmo() {
        svuota(tasti);
        EMO.slice(0, 8).forEach(function (e, k) {
          tasti.appendChild(el("button", { class: "pp-emo-b" + (e === emo ? " si" : ""), type: "button", onclick: function () { emo = e; disegnaEmo(); } }, [ disco({ g: 1, e: e, c: [COL[(nuovo ? gruppo.length : i) % COL.length]] }, 34) ]));
        });
      }
      disegnaEmo();
      var salvati = (cuore.profili ? cuore.profili() : []).filter(function (x) { return !gruppo.some(function (y) { return (y.nome || "").toLowerCase() === (x.nome || "").toLowerCase(); }); });
      var velo;
      function chiudi() { if (velo && velo.parentNode) velo.parentNode.removeChild(velo); }
      function fatto() {
        var n = campo.value.trim();
        if (nuovo) { if (gruppo.length < max) gruppo.push({ nome: n, emoji: emo }); }
        else { p.nome = n; p.emoji = emo; }
        chiudi(); disegna();
      }
      velo = el("div", { class: "pp-velo oro", onclick: function (e) { if (e.target === velo) chiudi(); } }, [
        el("div", { class: "pp-foglio" }, [
          el("div", { class: "pp-foglio-testa" }, [ el("b", { text: nuovo ? "Nuovo giocatore" : "Giocatore " + (i + 1) }), el("button", { class: "pp-x", type: "button", "aria-label": "Chiudi", text: "✕", onclick: chiudi }) ]),
          campo, tasti,
          salvati.length && nuovo ? el("div", { class: "pp-volo" }, [ el("small", { text: "Al volo" }) ].concat(salvati.slice(0, 6).map(function (x) {
            return el("button", { class: "pp-volo-b", type: "button", text: x.nome, onclick: function () { campo.value = x.nome; fatto(); } });
          }))) : null,
          el("div", { class: "pp-foglio-tasti" }, [
            nuovo || gruppo.length <= 1 ? null : el("button", { class: "btn btn-fantasma pp-togli", type: "button", text: "Togli", onclick: function () { gruppo.splice(i, 1); chiudi(); disegna(); } }),
            el("button", { class: "btn btn-primario", type: "button", text: nuovo ? "Aggiungi" : "Fatto", onclick: fatto })
          ])
        ])
      ]);
      document.body.appendChild(velo);
      if (nuovo) setTimeout(function () { try { campo.focus(); } catch (e) {} }, 60);
    }
    disegna();
    box._disegna = disegna;
    return box;
  }

  // ---- 🪟 la finestra delle regole della saletta: a tutto schermo, con la stessa testata ----
  // o = { g, passo, corpo (nodi), fatto: testo del tasto, chiudi() }
  function finestra(o) {
    var v = variante(); if (!v) return null;
    var indietro = el("button", { class: "btn btn-fantasma btn-piccolo", type: "button", text: "‹", "aria-label": "Indietro", onclick: function () { o.chiudi(); } });
    var testa = el("div", { class: "testa" }, [ indietro, el("div", {}, [ el("h1", { text: o.g.nome }) ]) ]);
    var contenuto = el("div", { class: "contenuto" }, o.corpo || []);
    var piede = el("div", { class: "piede" }, [ el("button", { class: "btn btn-primario", type: "button", text: o.fatto || "✅ Fatto", onclick: function () { o.chiudi(); } }) ]);
    var s = el("div", { class: "schermata oro prima-fissa pp-finestra" }, [ testa, contenuto, piede ]);
    s._contenuto = contenuto; s._piede = piede;
    testata(s, o.g, o.passo || "Regole");
    var velo = el("div", { class: "sl-velo pp-velo-pieno oro" }, [ s ]);
    return velo;
  }

  cuore.prepara = { on: variante, testata: testata, regole: regole, gente: gente, finestra: finestra, sfondo: sfondo };
})();
