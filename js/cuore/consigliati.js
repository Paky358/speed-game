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

  // i giochi che disegnano da sé la loro fine: si aspetta il piede coi tasti di fine (al massimo un minuto)
  var TASTO_FINE = /^\s*(↻|🔄|🔁).*(Nuova partita|Rivincita|Rigioca)/;
  function provaAncheDopo(g, viva) {
    var app = document.getElementById("app");
    if (!app || !window.MutationObserver) return;
    var fino = Date.now() + 60000, t = null, mo;
    function guarda() {
      t = null;
      if (!viva() || Date.now() > fino) return mo.disconnect();
      var piedi = app.querySelectorAll(".piede");
      for (var i = 0; i < piedi.length; i++) {
        var p = piedi[i];
        if (p.querySelector(".prova-anche")) continue;
        var tasti = p.querySelectorAll("button");
        for (var k = 0; k < tasti.length; k++) if (TASTO_FINE.test(tasti[k].textContent || "")) { provaAncheIn(p, g); break; }
      }
    }
    mo = new MutationObserver(function () { if (!t) t = setTimeout(guarda, 150); });
    mo.observe(app, { childList: true, subtree: true });
    guarda();
    setTimeout(function () { mo.disconnect(); }, 61000);
  }

  // ---- al cuore ----
  cuore.provaAncheIn = provaAncheIn; cuore.provaAncheDopo = provaAncheDopo; cuore.PROVA_ANCHE = PROVA_ANCHE;
})();
