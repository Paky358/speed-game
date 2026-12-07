/* =========================================================
   PEZZO DEL CUORE — 😀 LA SCELTA DEL GETTONE (13 nov 2026)
   Al posto degli avatar ognuno ha la sua emoji 3D e UN colore del contorno (dal 7 dic 2026, ingresso facile: prima erano 2 in ordine).
   La prima volta li dà l'ingresso a caso (js/cuore/profilo.js), qui si cambiano. In una stanza, se il colore è già di chi è entrato
   prima, si prende il primo libero, e nella saletta lo si cambia toccando un pallino libero (js/cuore/rete.js, SGGettone.assegna).
   Nel profilo il colore si salva con quello «di riserva» dei 12 di prima (SGGettone.conRiserva): l'app vecchia lo capisce.
   Le emoji sono quasi tutte quelle di Fluent Emoji 3D (circa 1.500): l'elenco con le parole italiane per cercarle
   (data/emoji-tutte.js, pezzo «emoji») si scarica SOLO quando si apre la scelta; le immagini solo quando si vedono nella griglia.
   schermataGettone(dopo, indietro, o): o.benvenuto (primo ingresso: niente «indietro»), o.bozza (i Bot: { gettone, nome }),
   o.ingresso (dall'ingresso, con la bozza: si torna lì con la scelta, qui non si salva niente)
   Pezzo del cuore (js/core.js): prende gli aiuti dal cuore all'inizio («dal cuore»)
   e in fondo gli lascia quello che usano gli altri («al cuore»). Vedi AGENTS.md.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  // ---- dal cuore ----
  var el = cuore.el, schermata = cuore.schermata, mostra = cuore.mostra, pillola = cuore.pillola, leggiL = cuore.leggiL, scriviL = cuore.scriviL;

  var K_GETTONE = "sg-gettone";   // il gettone su questo telefono, uno per profilo (vale anche senza rete; col profilo online si salva anche lì)
  var GRUPPI = [["belle", "⭐ Le più belle"], ["mostri", "👻 Mostri e buffi"], ["animali", "🦁 Animali"], ["cibo", "🍕 Cibo"], ["sport", "⚽ Sport e giochi"],
    ["viaggi", "🚗 Viaggi e posti"], ["oggetti", "🎸 Oggetti"], ["natura", "🌈 Natura"], ["simboli", "❤️ Simboli"]];
  var PROPOSTE = ["leone", "spada", "razzo", "calcio", "fuoco", "corona", "pizza", "drago"];

  // il mio gettone: dal profilo online, se no da questo telefono (null = non l'ho ancora scelto)
  function chiaveNome() { var p = cuore.profiloAttivo && cuore.profiloAttivo(); return String((p && p.nome) || "").trim().toLowerCase() || "?"; }
  function mioGettone() {
    var G = window.SGGettone; if (!G) return null;
    try { var p = window.SGNube && SGNube.profilo && SGNube.profilo(); if (p && G.eGettone(p.gettone)) return G.norm(p.gettone); } catch (e) {}
    var l = (leggiL(K_GETTONE, null) || {})[chiaveNome()];
    if (G.eGettone(l) && (l.c || []).length) return G.norm(l);
    // 🔑 (4 dic 2026) senza rete e col profilo ricordato: l'emoji scelta su un ALTRO telefono non sta in sg-gettone, ma il telefono la
    // ricorda insieme al profilo (sg-ultimo-profilo, .omino = il gettone). Prima qui si richiedeva «Scegli la tua emoji» a chi l'aveva
    // già scelta (la regola fissa «L'accesso non si perde»: chi ha il profilo entra). Chi non l'ha mai scelta ha .omino vuoto: sceglie.
    try {
      var r = cuore.profiloRicordato && cuore.profiloRicordato();
      if (r && G.eGettone(r.omino) && (r.omino.c || []).length && String(r.nome || "").trim().toLowerCase() === chiaveNome()) return G.norm(r.omino);
    } catch (e) {}
    return null;
  }
  function haScelto() { var g = mioGettone(); return !!(g && g.c && g.c.length >= 1); }
  function salvaMio(g) {
    var G = window.SGGettone; g = G.norm(g); delete g.k; delete g.r;
    var tutti = leggiL(K_GETTONE, null); if (!tutti || typeof tutti !== "object" || G.eGettone(tutti)) tutti = {};
    tutti[chiaveNome()] = g; scriviL(K_GETTONE, tutti);
    try { if (window.SGNube && SGNube.salvaGettone && SGNube.profilo && SGNube.profilo()) SGNube.salvaGettone(g); } catch (e) {}
    try { cuore.ricordaProfilo && cuore.ricordaProfilo(); } catch (e) {}
  }

  // ---- la ricerca: minuscole, senza accenti, anche un pezzo di parola e con un piccolo errore di battitura ----
  function norma(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function distanza(a, b, max) {   // quante lettere cambiare (Levenshtein), fermandosi oltre max
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var p = [], q, i, j;
    for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) {
      q = [i]; var min = i;
      for (j = 1; j <= b.length; j++) { q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)); if (q[j] < min) min = q[j]; }
      if (min > max) return max + 1;
      p = q;
    }
    return p[b.length];
  }
  // l'indice: per ogni emoji le sue parole (nome + parole chiave), già normalizzate
  function indice(E) {
    var belle = {}; (E.belle || []).forEach(function (e, i) { belle[e] = i + 1; });
    return (E.tutte || []).map(function (v, i) {
      var w = {}, n = norma(v[2]);
      [v[2]].concat(v[3] || []).forEach(function (x) { norma(x).split(" ").forEach(function (t) { if (t) w[t] = 1; }); });
      var top = {}; [v[2]].concat((v[3] || []).slice(0, 3)).forEach(function (x) { top[norma(x)] = 1; });   // (il nome e le prime parole: quelle che contano di più)
      return { e: v[0], g: v[1], n: n, w: Object.keys(w), top: top, b: belle[v[0]] || 0, i: i };
    });
  }
  function cercaIn(IX, q) {
    var toks = norma(q).split(" ").filter(Boolean); if (!toks.length) return [];
    var out = [];
    IX.forEach(function (v) {
      var tot = 0;
      for (var k = 0; k < toks.length; k++) {
        var t = toks[k], best = 0;
        for (var j = 0; j < v.w.length && best < 100; j++) {
          var w = v.w[j];
          if (w === t) best = 100;
          else if (w.indexOf(t) === 0) best = Math.max(best, 70 - Math.min(20, w.length - t.length));
          else if (t.length >= 3 && w.indexOf(t) > 0) best = Math.max(best, 35);
          else if (best < 30 && t.length >= 4) {
            var max = t.length >= 7 ? 2 : 1, d = Math.min(distanza(t, w, max), w.length > t.length ? distanza(t, w.slice(0, t.length), max) : max + 1);
            if (d <= max) best = Math.max(best, 30 - d * 6);
          }
        }
        if (!best) return;
        tot += best;
      }
      var nq = norma(q);
      if (v.top[nq]) tot += 45; else if (v.n.indexOf(nq) === 0) tot += 15;
      if (v.b) tot += 10;
      out.push({ v: v, p: tot });
    });
    out.sort(function (a, b) { return b.p - a.p || (b.v.b ? 1 : 0) - (a.v.b ? 1 : 0) || a.v.i - b.v.i; });
    var soglia = out.length ? Math.max(25, out[0].p * 0.5) : 0;   // (via quelle che c'entrano poco rispetto alla migliore)
    return out.filter(function (x) { return x.p >= soglia; }).slice(0, 160).map(function (x) { return x.v.e; });
  }

  // «Scegli la tua emoji»: in alto (fermo) il gettone come lo vedranno gli altri, i colori (1° 2° 3°) e la ricerca; sotto le emoji
  function schermataGettone(dopo, indietro, o) {
    o = o || {};
    var G = window.SGGettone; if (!G) return dopo();
    var bozzaBot = o.bozza || null;
    var parti = bozzaBot ? G.daQualsiasi(bozzaBot.gettone, bozzaBot.nome) : mioGettone();
    var scelta = { e: parti && !parti.r ? parti.e : null, c: parti && !parti.r ? (parti.c || []).slice(0, 1) : [] };
    var s = schermata({ icona: "⚡", titolo: bozzaBot && !o.ingresso ? "Emoji di " + bozzaBot.nome : o.benvenuto || o.ingresso ? "Scegli la tua emoji" : "La tua emoji",
      sotto: bozzaBot && !o.ingresso ? "La vedono tutti, in tutti i giochi" : "Al posto dell'avatar: la vedono gli amici in tutti i giochi",
      indietro: o.benvenuto ? null : indietro });
    s.classList.add("gt-scelta");
    var anteprima = el("div", { class: "gt-anteprima", "aria-hidden": "true" });
    var aiuto = el("div", { class: "gt-aiuto" });
    var colori = el("div", { class: "gt-colori uno", role: "group", "aria-label": "Il tuo colore" });
    var KS = G.VISTA || G.COLORI.map(function (x) { return x.k; });   // (i 20 colori in fila come l'arcobaleno)
    var bColori = KS.map(function (k) {
      var b = el("button", { class: "gt-col", type: "button", style: "--c:" + G.coloreDi(k), "aria-label": G.nomeColore(k), onclick: function () { toccaColore(k); } });
      colori.appendChild(b); return b;
    });
    var cerca = el("input", { class: "link-campo gt-cerca", type: "search", placeholder: "Cerca: razzo, leone, spada…", autocomplete: "off", autocorrect: "off",
      autocapitalize: "none", spellcheck: "false", enterkeyhint: "search", "aria-label": "Cerca un'emoji", disabled: "disabled" });
    var bVia = el("button", { class: "gt-cerca-via", type: "button", "aria-label": "Cancella la ricerca", text: "✕", hidden: "hidden", onclick: function () { cerca.value = ""; aggCerca(); try { cerca.focus(); } catch (e) {} } });
    var testa = el("div", { class: "gt-testa" }, [
      el("div", { class: "gt-testa-sopra uno" }, [ anteprima, el("div", { class: "gt-testa-dx" }, [ aiuto ]), colori ]),   // (i 20 colori su una riga loro, larga tutto lo schermo)
      el("div", { class: "gt-cerca-riga" }, [ el("span", { class: "gt-lente", "aria-hidden": "true", text: "🔍" }), cerca, bVia ]) ]);
    s._contenuto.appendChild(testa);
    var risultati = el("div", { class: "gt-risultati", hidden: "hidden" });
    var zona = el("div", { class: "gt-zona" }, [ el("p", { class: "modulo-nota gt-carica", text: "⏳ Arrivano le emoji…" }) ]);
    s._contenuto.appendChild(risultati); s._contenuto.appendChild(zona);
    s._contenuto.appendChild(el("p", { class: "modulo-nota gt-licenza", html: "Emoji 3D: <a href='https://github.com/microsoft/fluentui-emoji' target='_blank' rel='noopener'>Fluent Emoji</a> di Microsoft (licenza MIT). Parole: Unicode CLDR." }));
    var bFatto = el("button", { class: "btn btn-primario", type: "button", text: "▶ Fatto", onclick: fatto });
    s._piede.appendChild(bFatto);

    // un'emoji della griglia: l'immagine si chiede solo quando sta per comparire mentre si scorre (il «lazy» del browser ne chiede
    // centinaia in anticipo: il proprietario vuole che si scarichino solo quelle viste); se non arriva resta l'emoji del telefono
    var vede = window.IntersectionObserver ? new IntersectionObserver(function (l) {
      l.forEach(function (x) { if (!x.isIntersecting) return; var im = x.target; vede.unobserve(im); if (im.getAttribute("data-src")) { im.src = im.getAttribute("data-src"); im.removeAttribute("data-src"); } });
    }, { rootMargin: "200px 0px" }) : null;
    function bottone(e) {
      var im = el("img", { alt: e, decoding: "async", draggable: "false", onerror: function () { this.replaceWith(document.createTextNode(this.alt)); } });
      if (vede) { im.setAttribute("data-src", G.url(e)); vede.observe(im); } else im.src = G.url(e);
      return el("button", { class: "gt-em" + (e === scelta.e ? " on" : ""), type: "button", "data-e": e, "aria-label": e, onclick: function () { scegli(e); } }, [ im ]);
    }
    function scegli(e) {
      scelta.e = e;
      [].forEach.call(s.querySelectorAll(".gt-em.on"), function (b) { b.classList.remove("on"); });
      [].forEach.call(s.querySelectorAll(".gt-em"), function (b) { if (b.getAttribute("data-e") === e) b.classList.add("on"); });
      try { if (navigator.vibrate) navigator.vibrate(8); } catch (x) {}
      aggiorna();
    }
    // le sezioni, un pezzo alla volta (niente schermata ferma mentre si costruiscono 1.500 tasti)
    var IX = null;
    function disegnaTutte(E) {
      zona.innerHTML = "";
      var per = {}; (E.tutte || []).forEach(function (v) { (per[v[1]] = per[v[1]] || []).push(v[0]); });
      per.belle = (E.belle || []).slice();
      var code = GRUPPI.filter(function (gr) { return (per[gr[0]] || []).length; });
      (function una() {
        if (!s.isConnected || !code.length) return;
        var gr = code.shift(), gg = el("div", { class: "gt-griglia" }), f = document.createDocumentFragment();
        per[gr[0]].forEach(function (e) { f.appendChild(bottone(e)); });
        gg.appendChild(f);
        zona.appendChild(el("div", { class: "etichetta gt-gruppo", text: gr[1] })); zona.appendChild(gg);
        setTimeout(una, 30);
      })();
    }
    function arrivato() {
      var E = window.SG_EMOJI_TUTTE;
      if (!E || !(E.tutte || []).length) E = { belle: G.lista().map(function (x) { return x.e; }), tutte: [] };   // (senza rete: le poche di riserva)
      IX = indice(E);
      disegnaTutte(E);
      cerca.disabled = !IX.length;
      if (cerca.value) aggCerca();
    }
    if (window.SG_EMOJI_TUTTE) arrivato();
    else if (cuore.caricaPezzo) cuore.caricaPezzo("emoji").then(function () { if (s.isConnected) arrivato(); }, function () { if (s.isConnected) arrivato(); });
    else arrivato();

    // la ricerca: si aggiorna mentre si scrive (al massimo una volta per fotogramma)
    var rafC = 0;
    cerca.addEventListener("input", function () { if (rafC) return; rafC = requestAnimationFrame(function () { rafC = 0; aggCerca(); }); });
    cerca.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); try { cerca.blur(); } catch (x) {} } });
    function aggCerca() {
      var q = cerca.value.trim();
      bVia.hidden = !q;
      if (!q || !IX) { risultati.hidden = true; zona.hidden = false; return; }
      var l = cercaIn(IX, q);
      risultati.innerHTML = "";
      if (!l.length) {
        risultati.appendChild(el("p", { class: "gt-niente", text: "Nessuna emoji per «" + q + "»" }));
        var pr = el("div", { class: "gt-proposte" }, [ el("span", { text: "Prova con:" }) ]);
        PROPOSTE.forEach(function (p) { pr.appendChild(el("button", { class: "gt-prop", type: "button", text: p, onclick: function () { cerca.value = p; aggCerca(); } })); });
        risultati.appendChild(pr);
      } else {
        var gg = el("div", { class: "gt-griglia" }), f = document.createDocumentFragment();
        l.forEach(function (e) { f.appendChild(bottone(e)); });
        gg.appendChild(f); risultati.appendChild(gg);
      }
      risultati.hidden = false; zona.hidden = true;
    }

    function toccaColore(k) {
      scelta.c = [k];   // (un colore solo: il tocco lo cambia)
      try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
      aggiorna();
    }
    var ultimo = "";
    function aggiorna() {
      var g = { g: 1, e: scelta.e || "❔", c: scelta.c.length ? scelta.c.slice() : ["bianco"] }, sig = JSON.stringify(g);
      if (sig !== ultimo) { ultimo = sig; anteprima.innerHTML = scelta.e ? G.svg(g, { quadrato: true }) : "<div class='gt-vuoto' style='--c:" + G.coloreDi(scelta.c[0] || "bianco") + "'>?</div>"; }
      KS.forEach(function (k, n) { var b = bColori[n], on = scelta.c[0] === k; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      aiuto.textContent = !scelta.e ? "Tocca la tua emoji qui sotto (o cercala)" : !scelta.c.length ? "Ora tocca il tuo colore" : "Se un amico ha già il tuo colore, nella saletta ne tocchi un altro";
      bFatto.disabled = !(scelta.e && scelta.c.length);
    }
    function fatto() {
      if (!(scelta.e && scelta.c.length)) return;
      var g = { g: 1, e: scelta.e, c: G.conRiserva ? G.conRiserva(scelta.c[0]) : scelta.c.slice(0, 1) };   // (col colore di riserva dei 12 di prima: per l'app vecchia)
      if (bozzaBot) { bozzaBot.gettone = G.norm(g); return dopo(); }
      salvaMio(g);
      try { if (navigator.vibrate) navigator.vibrate([12, 40, 12]); } catch (e) {}
      if (o.benvenuto) pillola("gettone", "✨ Ecco il tuo gettone!", "verde", 2200);
      dopo();
    }
    mostra(s); aggiorna();
  }

  // il profilo online arriva dopo (o era stato scelto senza rete): il gettone scelto qui va anche nel profilo
  try {
    if (window.SGNube && SGNube.onCambio) SGNube.onCambio(function () {
      try {
        var G = window.SGGettone, p = SGNube.profilo && SGNube.profilo(); if (!G || !p || G.eGettone(p.gettone)) return;
        var l = (leggiL(K_GETTONE, null) || {})[String(p.nome || "").trim().toLowerCase()];
        if (G.eGettone(l) && (l.c || []).length) SGNube.salvaGettone(l);
      } catch (e) {}
    });
  } catch (e) {}

  // ---- al cuore ----
  cuore.schermataGettone = schermataGettone; cuore.mioGettone = mioGettone; cuore.haGettone = haScelto; cuore.salvaMioGettone = salvaMio;
  cuore.cercaEmoji = function (q) { var E = window.SG_EMOJI_TUTTE; return E ? cercaIn(indice(E), q) : []; };   // (per le prove)
})();
