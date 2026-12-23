/* =========================================================
   PEZZO DEL CUORE — 🎮 «TI È PIACIUTA? PROVA ANCHE:» (7 dic 2026, novità v545)
   Il proprietario: «se io cerco scopa online, penso che sul sito ci sia solo scopa… dobbiamo farci trovare».
   A fine partita, SOLO contro il Bot o sullo stesso telefono (mai online, mai nella Sala, mai nel torneo:
   lì decide chi tiene la partita), sopra i tasti di fine una riga con 3 copertine di giochi vicini.
   Un tocco apre quel gioco («Come giocate?»). I tasti di fine («Rivincita», «Nuova partita», «Esci»…)
   restano dove sono: la riga va in cima al piede, mai sopra un tasto.
   - PROVA_ANCHE: i tre giochi di ogni gioco, scritti a mano. Si mostrano solo i giochi visibili
     (mai quelli di GIOCHI_NASCOSTI, che non stanno in cuore.giochi) e MAI Lanterne (il gioco di Mario).
     Se uno manca, si riempie con un gioco della stessa categoria.
   - provaAncheIn(piede, g): la fine del core (schermataFine, partita non online).
   - provaAncheDopo(g, viva): i giochi che disegnano da sé la loro fine (Scopa, Black Jack…): dopo
     t.risultato si guarda per un minuto il piede con «🔄 Nuova partita» / «Rivincita» / «↻ Rigioca»
     e ci si mette la riga una volta sola.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  if (!cuore) return;
  // ---- dal cuore ----
  var el = cuore.el, giochi = cuore.giochi;

  var PROVA_ANCHE = {
    scopa: ["scopone", "blackjack", "poker"],
    scopa2v2: ["scopone", "scopa", "poker"],
    scopone: ["scopa2v2", "scopa", "poker"],
    blackjack: ["poker", "scopa", "ruota"],
    poker: ["blackjack", "scopa", "asta"],
    tris: ["trisgigante", "drop4", "biliardo"],
    trisgigante: ["tris", "drop4", "scopa"],
    drop4: ["tris", "trisgigante", "hockey"],
    hockey: ["calciobiliardo", "biliardo", "pallamatta"],
    calciobiliardo: ["biliardo", "hockey", "pallamatta"],
    biliardo: ["calciobiliardo", "pallamatta", "hockey"],
    pallamatta: ["biliardo", "calciobiliardo", "hockey"],
    horto: ["scalinata", "calciobiliardo", "hockey"],
    scalinata: ["horto", "ruota", "patata"],
    ruota: ["prezzo", "timeline", "quiz"],
    prezzo: ["stima", "ruota", "asta"],
    asta: ["astafanta", "prezzo", "blackjack"],
    astafanta: ["asta", "prezzo", "quiz"],
    timeline: ["quiz", "stima", "dadoveviene"],
    quiz: ["timeline", "stima", "dadoveviene"],
    stima: ["prezzo", "quiz", "timeline"],
    dadoveviene: ["timeline", "quiz", "stima"],
    nomicose: ["unaparola", "scarabocchio", "timeline"],
    unaparola: ["lunghezza", "impostore", "nomicose"],
    impostore: ["pecoranera", "unaparola", "balla"],
    pecoranera: ["lunghezza", "chidinoi", "impostore"],
    lunghezza: ["pecoranera", "unaparola", "stima"],
    sipero: ["balla", "chidinoi", "pecoranera"],
    balla: ["sipero", "quiz", "impostore"],
    patata: ["unaparola", "nomicose", "impostore"],
    arena: ["chidinoi", "sipero", "balla"],
    ordine: ["impostore", "unaparola", "lunghezza"],
    scarabocchio: ["nomicose", "unaparola", "memata"],
    memata: ["balla", "chidinoi", "sipero"],
    chidinoi: ["sipero", "pecoranera", "memata"],
    muro: ["quiz", "timeline", "unaparola"]
  };
  var MAI = { lanterne: 1 };   // 🏮 Lanterne è di Mario: mai tra i consigliati

  function visibile(id) {
    if (MAI[id]) return null;
    for (var i = 0; i < giochi.length; i++) if (giochi[i].id === id) return giochi[i];
    return null;
  }
  function consigliati(g) {
    var fuori = {}; fuori[g.id] = 1;
    var out = [];
    (PROVA_ANCHE[g.id] || []).forEach(function (id) { var x = visibile(id); if (x && !fuori[id] && out.length < 3) { out.push(x); fuori[id] = 1; } });
    // mancano? stessa categoria, poi i più amati (l'ordine della home)
    var cat = cuore.catDi ? cuore.catDi(g) : null;
    [true, false].forEach(function (stessa) {
      giochi.forEach(function (x) {
        if (out.length >= 3 || fuori[x.id] || MAI[x.id]) return;
        if (stessa && !(cat && cuore.catDi && cuore.catDi(x) === cat)) return;
        out.push(x); fuori[x.id] = 1;
      });
    });
    return out;
  }

  function apri(g2) {
    cuore.lasciaPartita();   // (i timer della partita finita non disegnano più sopra «Come giocate?»)
    if (window.SGNet && SGNet.chiudiGiochi) try { SGNet.chiudiGiochi(); } catch (e) {}
    cuore.apriGioco(g2);
  }

  function riga(g) {
    var lista = consigliati(g);
    if (!lista.length) return null;
    var fila = el("div", { class: "pa-fila" });
    lista.forEach(function (x) {
      var foto = cuore.fotoGioco ? cuore.fotoGioco(x) : null;
      var copertina = el("span", { class: "pa-foto" }, [ el("span", { class: "pa-emoji", text: x.icona || "🎲" }) ]);
      if (foto) {
        var img = el("img", { src: foto, alt: "", loading: "lazy" });
        img.onerror = function () { if (img.parentNode) img.parentNode.removeChild(img); };
        copertina.appendChild(img);
      }
      fila.appendChild(el("button", { class: "pa-gioco", type: "button", "data-gioco": x.id, onclick: function () { apri(x); } }, [
        copertina, el("span", { class: "pa-nome", text: x.nome })
      ]));
    });
    return el("div", { class: "prova-anche" }, [ el("p", { class: "pa-tit", text: "Ti è piaciuta? Prova anche:" }), fila ]);
  }

  // la fine del core: la riga in cima al piede (i tasti restano sotto, dove sono)
  function provaAncheIn(piede, g) {
    if (!piede || !g || piede.querySelector(".prova-anche")) return;
    var r = riga(g);
    if (r) piede.insertBefore(r, piede.firstChild);
  }

  // ---- i giochi che disegnano da sé la loro fine (Tris, Quattro in Fila, Air Hockey, Black Jack, Scopa…) ----
  // (7 dic 2026, il Cervello per il proprietario: «sistemalo tutto») Un aggancio solo per tutti: dopo t.risultato (lo chiamano tutti
  // i giochi a fine partita) si cercano i tasti di fine del gioco («Rivincita», «Nuova partita», «Rigioca», «Gioca ancora»…) e la
  // riga va subito sopra il loro gruppo. Poi si controlla: i tasti devono restare interi dentro lo schermo (com'erano prima) e la
  // riga non deve coprirli né uscire dallo schermo; se non ci sta si prova la riga piccola (solo i nomi), se no niente riga.
  var TASTO_FINE = /(Nuova partita|Rivincita|Rigioca|Gioca ancora|Un'altra prova)/;
  var NON_FINE = /saletta|stessi amici|Rivincita[?:]/;   // (online: «Nuova partita (in saletta)»; le battute del Bot)
  function tastiDiFine(radice) {
    return [].filter.call(radice.querySelectorAll("button, a"), function (b) {
      if (b.closest(".prova-anche, .fine-tasti") || b.disabled)   // (.fine-tasti = i tasti di fine online: lì mai)
        return false;
      var x = b.textContent || "";
      return TASTO_FINE.test(x) && !NON_FINE.test(x) && b.getClientRects().length > 0;
    });
  }
  function rett(b) { var r = b.getBoundingClientRect(); return { t: r.top, b: r.bottom, l: r.left, r: r.right }; }
  function inSchermo(r) { var H = window.innerHeight, L = window.innerWidth; return r.t >= -1 && r.b <= H + 1 && r.l >= -1 && r.r <= L + 1 && r.b > r.t; }
  // il gruppo dei tasti di fine: il genitore del tasto che contiene anche gli altri (Esci compreso, se c'è)
  function gruppoDi(b) {
    var p = b.parentNode, app = document.getElementById("app");
    for (var k = 0; k < 3 && p && p.parentNode && p.parentNode !== app; k++) {
      var fr = [].filter.call(p.children, function (c) { return c.tagName === "BUTTON" || c.tagName === "A"; });
      if (fr.length >= 2 || [].some.call(p.querySelectorAll("button"), function (x) { return /Esci/.test(x.textContent || ""); })) return p;
      p = p.parentNode;
    }
    return b.parentNode;
  }
  // mette la riga sopra il gruppo e controlla che tutto stia; true = rimasta
  function metti(gr, g) {
    if (!gr || gr.querySelector(".prova-anche") || (gr.previousElementSibling && gr.previousElementSibling.classList.contains("prova-anche"))) return true;
    if (gr.getAttribute("data-pa") === "no") return false;
    var tasti = tastiDiFine(gr).concat([].filter.call(gr.querySelectorAll("button"), function (x) { return /Esci/.test(x.textContent || "") && x.getClientRects().length; }));
    if (!tasti.length) return false;
    var prima = tasti.map(rett);
    var dentroPrima = prima.map(inSchermo);
    var cs = window.getComputedStyle(gr), riga1 = /flex/.test(cs.display) && !/column/.test(cs.flexDirection);
    function prova(piccola) {
      var r = riga(g); if (!r) return null;
      if (piccola) r.classList.add("pa-piccola");
      r.classList.add("pa-gioco-suo");
      if (riga1) gr.parentNode.insertBefore(r, gr); else gr.insertBefore(r, gr.firstChild);
      var rr = rett(r), ok = inSchermo(rr);
      tasti.forEach(function (b, i) {
        var q = rett(b);
        if (dentroPrima[i] && !inSchermo(q)) ok = false;           // un tasto che si vedeva è finito fuori
        if (q.t < rr.b - 1 && q.b > rr.t + 1 && q.l < rr.r && q.r > rr.l) ok = false;   // la riga lo copre
      });
      if (ok) return r;
      r.parentNode.removeChild(r);
      return null;
    }
    var r = prova(false) || prova(true);
    if (!r) { gr.setAttribute("data-pa", "no"); return false; }
    // (i giochi che entrano con un'animazione: si ricontrolla quando è finita)
    [500, 1400].forEach(function (ms) {
      setTimeout(function () {
        if (!r.isConnected) return;
        var rr = rett(r), ok = inSchermo(rr);
        tasti.forEach(function (b, i) { if (!b.isConnected) return; var q = rett(b); if ((dentroPrima[i] && !inSchermo(q)) || (q.t < rr.b - 1 && q.b > rr.t + 1 && q.l < rr.r && q.r > rr.l)) ok = false; });
        if (!ok) { r.parentNode.removeChild(r); gr.setAttribute("data-pa", "no"); }
      }, ms);
    });
    return true;
  }
  function provaAncheDopo(g, viva) {
    var app = document.getElementById("app");
    if (!app || !window.MutationObserver) return;
    var fino = Date.now() + 5 * 60000, t = null, mo;
    function guarda() {
      t = null;
      if (!viva() || Date.now() > fino) return mo.disconnect();
      var visti = [];
      tastiDiFine(app).forEach(function (b) { var gr = gruppoDi(b); if (visti.indexOf(gr) < 0) { visti.push(gr); metti(gr, g); } });
    }
    mo = new MutationObserver(function () { if (!t) t = setTimeout(guarda, 200); });
    mo.observe(app, { childList: true, subtree: true });
    t = setTimeout(guarda, 200);
  }

  // ---- al cuore ----
  cuore.provaAncheIn = provaAncheIn; cuore.provaAncheDopo = provaAncheDopo; cuore.PROVA_ANCHE = PROVA_ANCHE;
})();
