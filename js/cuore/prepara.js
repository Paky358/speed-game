/* =========================================================
   🧩 PREPARIAMO LA PARTITA (6 dic 2026, chat «🎯 La colonna di Indovina il Numero» per il Cervello). Il proprietario: le schermate
   prima della partita sono «fatte male» e diverse da gioco a gioco: un metodo solo per tutti. Scelto sulle foto (D:/SG-prepara-prove):
   lo sfondo B (la copertina più presente), il codice della Sala grande nella testata, «⚙️ Altre regole» chiuse.
   GIOCHI = i giochi già passati alla schermata nuova (gli altri restano com'erano: mai un gioco a metà). Per le prove e le foto:
   window.__prepara = "tutti" (tutti i giochi; "A" = lo sfondo della proposta A) o "no" (nessuno).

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

  // 🎚️ i giochi passati alla schermata nuova (id di SG.registra), a gruppi: prima quelli che usano solo i mattoncini comuni
  var GIOCHI = [
    // gruppo 1 (6 dic 2026): solo i mattoncini comuni
    "arena", "balla", "biliardo", "chidinoi", "dadoveviene", "drop4", "garapesca", "hockey", "horto", "navale", "pallamatta", "patata",
    "pecoranera", "prezzo", "quiz", "scalinata", "scopa2v2", "scopone", "stima", "taboo", "tombola", "tris", "trisgigante", "unaparola",
    // gruppo 2 (6 dic 2026): ritoccati nel gioco (aiuti.prepara, data-pp)
    "asta", "astafanta", "blackjack", "poker", "calciobiliardo", "impostore", "memata", "ruota", "muro", "pendolo", "scopa",
    // gruppo 3 (6 dic 2026): rifatti a mano (categorie fitte, gruppi che si aprono, le parole vostre)
    "timeline", "sipero", "nomicose", "ordine", "scarabocchio", "lunghezza",
    // 13 dic 2026: 🎲 Il Tabellone (nascosto), per scegliere la faccina di ognuno dall'elenco
    "tabellone",
    // 14 dic 2026: 🎤 Rime a ritmo (nascosto): base, barre, parole e le vostre parole nei riquadri
    "rime"
  ];
  // 👁️ cosa resta in vista (il resto va in «⚙️ Altre regole»): le parole dei titolini delle scelte che cambiano di più la partita
  // (il modo, le categorie o il tema, la durata o il numero di carte e di round). Un gioco senza riga qui: tutto in vista.
  // "-" in fondo = anche i riquadri senza titolino (le note del gioco) vanno in «Altre regole».
  var VISTA = {
    arena: { re: /racconta/i }, balla: { re: /round|di cosa/i }, biliardo: { re: /bot|^gioco|partite/i },
    chidinoi: { re: /quanti posti|domande per posto/i }, dadoveviene: { re: /./ }, drop4: { re: /bot/i }, garapesca: { re: /./ },
    hockey: { re: /./ }, horto: { re: /./ }, navale: { re: /bot/i }, pallamatta: { re: /./ }, patata: { re: /categorie/i },
    pecoranera: { re: /./ }, prezzo: { re: /formato|quanto dura/i }, quiz: { re: /./ }, scalinata: { re: /./ },
    scopa2v2: { re: /bot|punti/i }, scopone: { re: /^bravura dei bot$|variante|punti/i }, stima: { re: /./ }, taboo: { re: /^partita|giri|^carte$/i },
    tombola: { re: /escono|segnano/i }, tris: { re: /bot|variante/i }, trisgigante: { re: /bot|modalit/i }, unaparola: { re: /./ },
    // (gruppo 2)
    asta: { re: /crediti|^tema$|stagione|come si compra|giornata dopo/i }, astafanta: { re: /crediti|^tema$|stagione|come si compra/i, senza: true },
    blackjack: { re: /puntata minima|quante mani|gara della serata|quota/i }, poker: { re: /che poker|avversari|bravura|torneo della serata/i, senza: true },
    calciobiliardo: { re: /squadre|come si vince|fino a|quanto dura|bravura/i }, impostore: { re: /^il tema$|cosa sa|come si vota/i },
    memata: { re: /round|categorie/i }, ruota: { re: /frasi|manche|avversari|bravura/i }, muro: { re: /argomenti|quante domande/i },
    pendolo: { re: /come giocare|ruolo|chi lancia|bravura/i }, scopa: { re: /come giocare|bravura|quanti al tavolo|punti/i },
    // (gruppo 3)
    timeline: { re: /che partita|carte per vincere|categorie|carte da piazzare|carte in tutto/i },
    sipero: { re: /^si gioca$|quanto si gioca|quanti round/i }, nomicose: { re: /come si gioca|categorie classiche|quanti giri/i },
    ordine: { re: /quante squadre|quante parole sul|mazzo|capo è/i }, scarabocchio: { re: /quanti giri|parole in partita/i },
    lunghezza: { re: /come si gioca|temi delle scale/i },
    rime: { re: /la base|quante barre|^\W*le parole$/i }
  };
  function forzato() { var v = window.__prepara; if (!v) try { v = localStorage.getItem("sg-prepara"); } catch (e) {} return v || ""; }
  function variante(g) {
    var o = forzato();
    if (o === "no") return null;
    if (o === "A" || o === "B" || o === "tutti") return o === "A" ? "A" : "B";
    var id = g && (typeof g === "string" ? g : g.id);
    return id && GIOCHI.indexOf(id) >= 0 ? "B" : null;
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
    var v = variante(g); if (!v || !s) return null;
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
      // la Sala col suo codice: grande, da leggere a voce agli amici
      var m = /^(Sala|Stanza) ([A-Z0-9]{4,6})$/.exec(t || "");
      if (m) { pas.classList.add("con-cod"); pas.appendChild(el("span", { text: m[1] })); pas.appendChild(el("b", { class: "pp-cod", text: m[2] })); }
      else { pas.classList.remove("con-cod"); pas.textContent = t || ""; }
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
      if (n.classList.contains("pp-altre")) { riq = null; return; }
      if (n.classList.contains("pp-riq")) { riq = n; return; }
      if (n.classList.contains("pp-dentro")) { raggruppa(n); riq = null; return; }
      if (n.classList.contains("etichetta")) { riq = el("div", { class: "pp-riq" }); C.insertBefore(riq, n); riq.appendChild(n); return; }
      // un gruppo che si apre toccando il titolo (<details> col titolino nel <summary>, es. i pacchetti di Nomi, Cose e Città): un riquadro intero
      if (n.tagName === "DETAILS" && n.querySelector(":scope > summary.etichetta")) { riq = el("div", { class: "pp-riq pp-dett" }); C.insertBefore(riq, n); riq.appendChild(n); riq = null; return; }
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
      if (G.classList.contains("pp-scelte") || G.getAttribute("data-pp") === "multi") return;   // (data-pp="multi": se ne accendono tanti = categorie)
      var chips = [].filter.call(G.children, function (c) { return c.classList && c.classList.contains("modo-chip"); });
      if (chips.length < 2) return;
      G.classList.add("pp-scelte"); pulisci(G); chips.forEach(pulisci);
      var corti = chips.every(function (c) { return testoMt(c).length <= 11; });
      var quattro = chips.length === 4 && chips.every(function (c) { return testoMt(c).length <= (c.querySelector(".mi") ? 4 : 8); });   // (4 scelte cortissime: una riga, es. i punti della Scopa)
      if (G.getAttribute("data-pp-col") === "4") G.classList.add("pp-col4", "pp-senza-icona");   // (il gioco chiede 4 per riga: tante scelte corte, es. le stagioni della Mini Asta)
      else if (quattro) G.classList.add("pp-col4");
      else if (chips.length === 2) G.classList.add("pp-due");
      else if (corti) G.classList.add("pp-col3");
      else if (chips.length === 3) G.classList.add("pp-col3", "pp-alti");
      else G.classList.add("pp-col2");
      if (G.classList.contains("pp-col3")) scelteStrette(G);
      // la frase della scelta accesa (il .ms dei riquadri), una volta sola sotto
      if (!chips.some(function (c) { return c.querySelector(".ms, .md"); })) return;
      var sp = el("p", { class: "pp-spiega" });
      G.parentNode.insertBefore(sp, G.nextSibling);
      function agg() {
        var a = chips.filter(function (c) { return c.classList.contains("attiva"); })[0], m = a && a.querySelector(".ms, .md");
        var t = m ? m.textContent.trim() : "";
        if (sp.textContent !== t) sp.textContent = t;
        sp.hidden = !t || !!G.hidden || G.style.display === "none";   // (il gioco nasconde la scelta: anche la sua frase)
      }
      agg();
      if (window.MutationObserver) new MutationObserver(function () { requestAnimationFrame(agg); }).observe(G, { subtree: true, attributes: true, attributeFilter: ["class", "hidden", "style"], childList: true, characterData: true });
    });
  }
  // le categorie: gettoni piccoli, 3 per riga, tutte in vista; «Tutte» nell'angolo del riquadro (se se ne possono scegliere tante).
  // Anche i gruppi di scelte che il gioco segna data-pp="multi" (si accendono e si spengono una per una, es. i round speciali della Ruota);
  // data-pp-tutte="no" = niente «Tutte» (il gioco ha già la sua, es. «🎲 A sorte» di Memata)
  function categorie(box) {
    var gruppi = [];
    [].forEach.call(box.querySelectorAll(".cat-chip, [data-pp=multi] > .modo-chip"), function (c) { var p = c.parentNode; if (p && gruppi.indexOf(p) < 0) gruppi.push(p); });
    gruppi.forEach(function (G) {
      if (G.classList.contains("pp-cat")) return;
      var multi = G.getAttribute("data-pp") === "multi";
      var chips = [].filter.call(G.children, function (c) { return c.classList && (c.classList.contains("cat-chip") || multi && c.classList.contains("modo-chip")); });
      if (!chips.length) return;
      if (chips.length < 2 && !G.classList.contains("cat-griglia")) return;   // (una categoria da sola in una riga del gioco, es. le tue categorie con la ✕: resta com'è)
      G.classList.add("pp-cat"); pulisci(G); chips.forEach(pulisci);
      var accese = chips.filter(function (c) { return c.classList.contains("attiva"); }).length;
      // una sola accesa = si sceglie UNA cosa (es. L'Infiltrato): come le scelte, da due un interruttore largo
      if (accese === 1 && !multi) { G.classList.add("pp-radio"); if (chips.length === 2) G.classList.add("pp-due"); else if (chips.length > 3) G.classList.add("pp-col3"); }
      // tante (da 10): gettoni bassi col disegno accanto al nome, così stanno in meno spazio (es. i 16 temi delle scale)
      else if (chips.length >= 10) { G.classList.add("pp-fitto"); fitto(G); }
      var riq = G.closest(".pp-riq");
      if (chips.length < 4 || (accese < 2 && !multi) || !riq || G.getAttribute("data-pp-tutte") === "no") return;   // (una sola accesa = si sceglie UNA cosa: niente «Tutte»)
      var b = el("button", { class: "pp-tutte", type: "button", onclick: function () {
        chips.forEach(function (c) { if (!c.classList.contains("attiva") && !c.hidden) c.click(); });
        requestAnimationFrame(agg);
      } });
      function agg() {
        var tutte = chips.every(function (c) { return c.classList.contains("attiva") || c.hidden; }), par = G.getAttribute("data-pp-parola") || "Tutte", t = tutte ? "✓ " + par : par;   // (data-pp-parola="Tutti": i temi)
        if (b.textContent !== t) b.textContent = t;
        b.classList.toggle("si", tutte);
      }
      agg(); riq.classList.add("pp-con-tutte"); riq.appendChild(b);
      if (window.MutationObserver) new MutationObserver(function () { requestAnimationFrame(agg); }).observe(G, { subtree: true, attributes: true, attributeFilter: ["class"] });
    });
  }
  function regole(box, g) {
    g = g || box && box.__ppG;
    if (!variante(g) || !box) return box;
    box.__ppG = g;
    box.classList.add("pp-regole");
    function tutto() { raggruppa(box); scelte(box); categorie(box); inRiga(box); altre(box, g); vuoti(box); }
    tutto();
    // un riquadro che il gioco svuota (titolino e scelte nascosti, es. «Si può sforare?» solo col formato giusto) sparisce
    if (!box.__ppVuoti && window.MutationObserver) {
      var tv = 0;
      box.__ppVuoti = new MutationObserver(function () { if (!tv) tv = requestAnimationFrame(function () { tv = 0; vuoti(box); }); });
      box.__ppVuoti.observe(box, { subtree: true, attributes: true, attributeFilter: ["hidden", "style"] });
    }
    // il gioco che aggiunge pezzi dopo (es. una sezione che compare): si rimettono nei riquadri
    if (!box.__ppOss && window.MutationObserver) {
      box.__ppOss = new MutationObserver(function (l) {
        var nuovi = l.some(function (m) { return [].some.call(m.addedNodes, function (n) { return n.nodeType === 1 && !/\bpp-(riq|spiega|tutte|altre)\b/.test(n.className || ""); }); });
        if (nuovi) requestAnimationFrame(tutto);
      });
      box.__ppOss.observe(box, { childList: true });
    }
    return box;
  }

  // ---- ⚙️ «Altre regole»: in vista solo le scelte che cambiano di più la partita, le regole fini in un riquadro chiuso ----
  // Da chiuso dice quante sono cambiate da quelle di partenza: le regole di partenza le disegna il gioco una volta, prima,
  // in un riquadro che non si vede, senza leggere la memoria del telefono (crea). Le «firme» dei riquadri si confrontano.
  var VISTA_BASE = /modo|si gioca|come gioc|categor|argoment|tem[ai]\b|mazz|stagion|round|giri\b|turni|mani\b|carte|durat|quant[ei] |lunghezz|traguardo|partita|squadr|livell|epoca|bot\b/i;
  function titolo(r) { var e = r.querySelector(":scope > .etichetta, :scope > details > summary.etichetta"); return e ? (e.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function chiave(r) { return titolo(r).replace(/[\d.,]+/g, "#").replace(/[^\wÀ-ÿ# ]+/g, "").trim() || "·"; }
  function inVista(g, r) {
    if (r.classList.contains("pp-gente")) return true;
    var V = g && VISTA[g.id], t = titolo(r);
    if (!t) return !(V && V.senza);   // (i riquadri senza titolino: le note del gioco)
    return (V ? V.re : VISTA_BASE).test(t);
  }
  function nascostoFino(n, fino) { for (; n && n !== fino; n = n.parentNode) if (n.hidden || (n.style && n.style.display === "none")) return true; return false; }
  function firma(r) {
    var p = [];
    [].forEach.call(r.querySelectorAll(".attiva, input, select, textarea, .valore, [aria-pressed], [aria-checked]"), function (x) {
      if (x.closest(".pp-tutte, .pp-spiega") || nascostoFino(x, r)) return;
      var tg = x.tagName;
      if (tg === "INPUT") p.push(x.type === "checkbox" || x.type === "radio" ? (x.checked ? "1" : "0") : x.value);
      else if (tg === "SELECT" || tg === "TEXTAREA") p.push(x.value);
      else if (x.hasAttribute("aria-pressed")) p.push(x.getAttribute("aria-pressed"));
      else if (x.hasAttribute("aria-checked")) p.push(x.getAttribute("aria-checked"));
      else p.push((x.textContent || "").replace(/\s+/g, " ").trim());
    });
    return p.join("|");
  }
  function firme(C) {
    var o = {};
    [].forEach.call(C.querySelectorAll(".pp-riq"), function (r) { if (!/\bpp-(altre|gente)\b/.test(r.className)) o[chiave(r)] = firma(r); });
    return o;
  }
  // la memoria del telefono spenta per un attimo: le regole di partenza (e niente si scrive)
  function senzaMemoria(fn) {
    var giu = [];
    function zitto(o, k, v) { var prima = o[k]; o[k] = v; giu.push(function () { o[k] = prima; }); }
    try {
      var ls = window.localStorage, vero = window.Storage && ls instanceof window.Storage;
      var su = vero ? window.Storage.prototype : ls;
      if (su) { zitto(su, "getItem", function () { return null; }); zitto(su, "setItem", function () {}); zitto(su, "removeItem", function () {}); }
    } catch (e) {}
    try { fn(); } finally { giu.reverse().forEach(function (f) { try { f(); } catch (e) {} }); }
  }
  // al posto di g.impostazioni(box, imp, aiuti): prima le regole di partenza (per il conto delle cambiate), poi quelle vere
  function crea(g, box, imp, aiuti) {
    aiuti = aiuti || {};
    if (!aiuti.alCambioGiocatori) aiuti.alCambioGiocatori = function () {};
    // aiuti.prepara: il gioco sa che le sue regole finiscono nei riquadri (es. niente sua parte che si apre: c'è «Altre regole»)
    if (variante(g)) aiuti.prepara = true;
    if (variante(g) && box) {
      try {
        var d = el("div", { class: "sg-dal-gioco" + (cuore.figure ? cuore.figure.si(g) : "") }), a2 = {};
        Object.keys(aiuti).forEach(function (k) { a2[k] = aiuti[k]; });
        a2.giocatori = (aiuti.giocatori || []).slice(); a2.alCambioGiocatori = function () {};
        senzaMemoria(function () { g.impostazioni(d, {}, a2); });
        raggruppa(d); box.__ppDflt = firme(d); box.__ppG = g;
      } catch (e) { box.__ppDflt = null; }
    }
    g.impostazioni(box, imp, aiuti);
    return box;
  }
  // 🔠 le categorie fitte: una parola che non sta nel gettone (es. «Videogiochi») mai spezzata a metà: quel gettone ha la scritta
  // un filo più piccola («pp-stretto»), poi senza il disegno («pp-senza-ci»), e solo se non basta ancora la parola va a capo dove capita. Si misura quando si vede e
  // quando cambia la misura dello schermo, mai a ogni tocco.
  function fitto(G) {
    misuraViva(G, function () {
      if (!G.isConnected || !G.offsetWidth) return;
      [].forEach.call(G.children, function (c) {
        var t = [].filter.call(c.children, function (x) { return x.tagName === "SPAN" && !/\b(ci|spunta)\b/.test(x.className); })[0];
        if (!t) return;
        c.classList.remove("pp-stretto", "pp-senza-ci", "pp-spezza");
        ["pp-stretto", "pp-senza-ci", "pp-spezza"].some(function (k) { if (t.scrollWidth <= t.clientWidth + 1) return true; c.classList.add(k); });
      });
    });
  }
  // le scelte a tre per riga sui telefoni stretti (es. «😠 Difficile»): la scritta uscirebbe dal tasto. Tutta la fila un filo più stretta
  // («pp-strette»), e se non basta il disegno va sopra il nome («pp-sopra»)
  function scelteStrette(G) {
    misuraViva(G, function () {
      if (!G.isConnected || !G.offsetWidth) return;
      G.classList.remove("pp-strette", "pp-sopra");
      ["pp-strette", "pp-sopra"].some(function (k) {
        var esce = [].some.call(G.querySelectorAll(".mt"), function (t) { return t.offsetWidth && t.scrollWidth > t.clientWidth + 1; });
        if (esce) G.classList.add(k);
        return !esce;
      });
    });
  }
  function misuraViva(G, misura) {
    requestAnimationFrame(misura); setTimeout(misura, 450); setTimeout(misura, 1300);
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { requestAnimationFrame(misura); }); } catch (e) {}   // (il carattere arrivato dopo cambia le misure)
    if (!G.__ppFitto) {
      G.__ppFitto = true;
      var w = 0;
      var su = function () { if (!G.isConnected) { window.removeEventListener("resize", su); return; } if (G.offsetWidth && G.offsetWidth !== w) { w = G.offsetWidth; requestAnimationFrame(misura); } };   // (mai dentro l'avviso della misura: cambia l'altezza)
      window.addEventListener("resize", su);
      if (window.ResizeObserver) new ResizeObserver(su).observe(G);
    }
  }
  // un titolino col solo «− 5 +» (es. le carte da piazzare): su una riga, il titolino a sinistra e i tasti a destra
  function inRiga(box) {
    [].forEach.call(box.querySelectorAll(".pp-riq"), function (r) {
      if (/\bpp-(in-riga|altre|gente|senza|dett)\b/.test(r.className)) return;
      var k = [].filter.call(r.children, function (c) { return !c.classList.contains("pp-spiega"); });
      if (k.length === 2 && k[0].classList.contains("etichetta") && k[1].classList.contains("stepper")) r.classList.add("pp-in-riga");
    });
  }
  function vuoti(box) {
    [].forEach.call(box.querySelectorAll(".pp-riq"), function (r) {
      if (/\bpp-(altre|gente)\b/.test(r.className)) return;
      var pieno = [].some.call(r.children, function (c) { return !c.hidden && !(c.style && c.style.display === "none") && !/\b(etichetta|pp-spiega|pp-tutte)\b/.test(c.className || ""); });
      if (r.classList.contains("pp-vuoto") === pieno) r.classList.toggle("pp-vuoto", !pieno);
    });
  }
  function vivo(r) { return !r.hidden && [].some.call(r.children, function (c) { return !c.hidden && !(c.style && c.style.display === "none") && !c.classList.contains("pp-spiega"); }); }
  function altre(box, g) {
    var A = [].filter.call(box.children, function (n) { return n.classList.contains("pp-altre"); })[0];
    var tutti = [].filter.call(box.querySelectorAll(".pp-riq"), function (r) { return !/\bpp-(altre|gente)\b/.test(r.className) && !r.closest(".pp-altre"); });
    var via = tutti.filter(function (r) { return !inVista(g, r); });
    // (una regola sola: resta in vista, non vale un tocco in più; e se in vista non resterebbe niente, tutto in vista)
    // (si contano le regole che si vedono adesso: un riquadro nascosto dal gioco, es. i round speciali spenti dell'Asta, non vale un tocco in più)
    var viaVive = via.filter(function (r) { return vivo(r) && !nascostoFino(r, box); });
    if (!A && (viaVive.length < 2 || via.length === tutti.filter(function (r) { return titolo(r); }).length)) return;
    if (!A) {
      var n = el("span", { class: "pp-altre-n" }), chev = el("span", { class: "pp-chev", "aria-hidden": "true", text: "⌄" });
      var t = el("button", { class: "pp-altre-t", type: "button", "aria-expanded": "false" }, [ el("span", { class: "pp-altre-tt" }, [ el("span", { class: "emo", "data-e": "regoli", "aria-hidden": "true", text: "⚙️" }), " Altre regole" ]), n, chev ]);
      var C = el("div", { class: "pp-altre-c" });
      A = el("div", { class: "pp-riq pp-altre" }, [ t, C ]);
      A._n = n; A._c = C;
      t.onclick = function () {
        var su = !A.classList.contains("aperta");
        box.__ppTocco = true;   // (il tocco del giocatore vale per questa volta: da qui niente più aperto o chiuso da solo)
        A.classList.toggle("aperta", su); box.__ppAperta = su; t.setAttribute("aria-expanded", su ? "true" : "false");
        if (su) requestAnimationFrame(function () { try { A.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {} });
      };
      if (box.__ppAperta) { A.classList.add("aperta"); t.setAttribute("aria-expanded", "true"); }
      // il conto delle cambiate e i riquadri presi dai contenitori del gioco (se il contenitore si nasconde, anche loro)
      var tic = 0;
      A._agg = function () {
        tic = 0;
        if (!A.isConnected && !box.contains(A)) return;
        var D = box.__ppDflt, quante = 0, vivi = 0;
        [].forEach.call(A._c.children, function (r) {
          if (r.__ppDa) { var na = nascostoFino(r.__ppDa, box) || !box.contains(r.__ppDa); if (r.hidden !== na) r.hidden = na; }
          if (!vivo(r)) return;
          vivi++;
          var k = chiave(r);
          if (D && D.hasOwnProperty(k) && D[k] !== firma(r)) quante++;
        });
        var tx = quante ? " · " + quante + (quante === 1 ? " cambiata" : " cambiate") : "";
        if (A._n.textContent !== tx) A._n.textContent = tx;
        A.classList.toggle("cambiate", quante > 0);
        if (A.hidden !== !vivi) A.hidden = !vivi;
      };
      A._presto = function () { if (!tic) tic = requestAnimationFrame(A._agg); };
      if (window.MutationObserver) new MutationObserver(A._presto).observe(box, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "hidden", "style", "aria-pressed", "aria-checked", "value"] });
      box.addEventListener("input", A._presto); box.addEventListener("change", A._presto); box.addEventListener("click", A._presto);
    }
    via.forEach(function (r) {
      var su = r.parentNode;
      if (su !== box && su && su.classList.contains("pp-dentro")) r.__ppDa = su;
      r.classList.add("pp-in");
      A._c.appendChild(r);
    });
    if (A.parentNode !== box || A !== box.lastElementChild) box.appendChild(A);
    A._agg();
    seStaApri(box);
  }
  // «⚙️ Altre regole» parte APERTO se, aperto, sul telefono non si scorre (il Cervello, 6 dic 2026: nella Patata a 360x780 restava mezzo
  // schermo vuoto). Si misura all'apertura (subito e quando la pagina si è sistemata) e quando cambia la misura dello schermo, mai a ogni
  // tocco; un tocco del giocatore su «Altre regole» vale per quella volta (box.__ppTocco).
  function scatola(n) {
    for (var p = n && n.parentNode; p && p.nodeType === 1; p = p.parentNode) {
      var o = getComputedStyle(p).overflowY;
      if (o === "auto" || o === "scroll") return p;
    }
    return null;
  }
  function misuraAltre(box) {
    var A = [].filter.call(box.children, function (n) { return n.classList.contains("pp-altre"); })[0];
    if (box.__ppTocco || !A || A.hidden || !box.isConnected) return;
    var S = scatola(box); if (!S || !S.clientHeight) return;
    function metti(su) { if (A.classList.contains("aperta") === su) return; A.classList.toggle("aperta", su); A.querySelector(".pp-altre-t").setAttribute("aria-expanded", su ? "true" : "false"); box.__ppAperta = su; }
    metti(true);
    if (S.scrollHeight > S.clientHeight + 1) metti(false);   // (aperto si scorrerebbe: chiuso)
  }
  function seStaApri(box) {
    if (box.__ppAuto) return;
    box.__ppAuto = true;
    function ora() { if (box.isConnected) misuraAltre(box); else fine(); }
    function fine() { window.removeEventListener("resize", ora); if (ro) ro.disconnect(); }
    requestAnimationFrame(ora); setTimeout(ora, 450);   // (all'apertura: subito, e quando copertina e caratteri sono arrivati)
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { requestAnimationFrame(ora); }); } catch (e) {}
    window.addEventListener("resize", ora);
    var ro = null;
    requestAnimationFrame(function () {
      var S = scatola(box);
      if (S && window.ResizeObserver) { var h0 = S.clientHeight, w0 = S.clientWidth; ro = new ResizeObserver(function () { if (S.clientHeight !== h0 || S.clientWidth !== w0) { h0 = S.clientHeight; w0 = S.clientWidth; requestAnimationFrame(ora); } }); ro.observe(S); }
    });
  }

  // ---- 👥 sullo stesso telefono: chi gioca, gettoni in fila col «+» ----
  var EMO = ["🦊", "🐯", "🦄", "🐼", "🐸", "🦁", "🐙", "🐧", "🦉", "🐢", "🐬", "🐻", "🦈", "🐉", "🍕", "🚀"];
  var COL = ["lampone", "ciano", "oro", "verde", "viola", "arancio", "acqua", "magenta", "lime", "blu", "rosso"];
  function gettoneDi(p, i, largo) {
    var io = cuore.profiloAttivo && cuore.profiloAttivo();
    if (i === 0 && io && p.nome === io.nome && cuore.mioGettone) { var m = cuore.mioGettone(); if (m) return m; }
    // (le faccine gialle di «La sala» non sono gettoni: al loro posto un animaletto, sempre lo stesso per quel posto)
    return { g: 1, e: (largo || EMO).indexOf(p.emoji) >= 0 ? p.emoji : EMO[i % EMO.length], c: [COL[i % COL.length]] };
  }
  // (22 dic 2026) il gettone che «nome» ha scelto qui (sullo stesso telefono): i giochi lo usano in partita, se no ne comparirebbe un altro
  function gettoneScelto(nome, i) {
    var p = (cuore.gruppo || [])[i];
    try { return p && (String(p.nome || "").trim() || "Giocatore " + (i + 1)) === String(nome || "").trim() ? gettoneDi(p, i) : null; } catch (e) { return null; }
  }
  // (24 dic 2026) solo dal nome, e solo mentre si gioca sullo stesso telefono (cuore.quiInsieme, messo da avviaPartita)
  function sceltoQui(nome) { var l = cuore.quiInsieme, i = l ? l.indexOf(nome) : -1; return i < 0 ? null : gettoneScelto(nome, i); }
  function disco(cfg, px) {
    var G = window.SGGettone;
    if (!G) return el("span", { class: "pp-disco", text: cfg.e });
    var d = el("span", { class: "pp-disco" }); d.innerHTML = G.svg(cfg, { quadrato: true, px: px });
    return d;
  }
  // gruppo = la lista del core [{nome, emoji}] (la stessa di «La sala»), min/max = quanti ne servono; dopo() a ogni cambio
  // g.faccine === "tutte" (🎲 Il Tabellone, 13 dic 2026: il proprietario vuole scegliere davvero): nel foglio tutte le emoji dei gettoni
  // (SGGettone.lista(), una cinquantina) al posto delle prime 8 animaletti; quelle già prese da altri sono spente
  function gente(s, gruppo, min, max, dopo, g) {
    var LARGO = g && g.faccine === "tutte" && window.SGGettone && SGGettone.lista ? SGGettone.lista().map(function (x) { return x.e; }) : null;
    var SCELTA = LARGO || EMO.slice(0, 8);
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
          disco(gettoneDi(p, i, LARGO), 40), el("span", { class: "pp-n", text: (p.nome || "").trim() || ("Giocatore " + (i + 1)) })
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
      var nuovo = i < 0, p = nuovo ? { nome: "", emoji: (LARGO || EMO).filter(function (e) { return !gruppo.some(function (x, j) { return x.emoji === e || gettoneDi(x, j, LARGO).e === e; }); })[0] || EMO[0] } : gruppo[i];   // (23 dic 2026: si guarda il gettone che si VEDE, se no chi ha il profilo con la volpe trovava una seconda volpe identica)
      var emo = p.emoji, campo = el("input", { type: "text", value: p.nome || "", maxlength: "16", placeholder: "Il nome", "aria-label": "Il nome" });
      var tasti = el("div", { class: "pp-emo" + (LARGO ? " largo" : "") });
      function disegnaEmo() {
        svuota(tasti);
        SCELTA.forEach(function (e, k) {
          var presa = LARGO && e !== emo && gruppo.some(function (x, j) { return j !== i && x.emoji === e; });
          tasti.appendChild(el("button", { class: "pp-emo-b" + (e === emo ? " si" : "") + (presa ? " presa" : ""), "aria-label": e, type: "button", onclick: function () { emo = e; disegnaEmo(); } }, [ disco({ g: 1, e: e, c: [COL[(nuovo ? gruppo.length : i) % COL.length]] }, 34) ]));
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
    var v = variante(o.g); if (!v) return null;
    var indietro = el("button", { class: "btn btn-fantasma btn-piccolo", type: "button", text: "‹", "aria-label": "Indietro", onclick: function () { o.chiudi(); } });
    var testa = el("div", { class: "testa" }, [ indietro, el("div", {}, [ el("h1", { text: o.g.nome }) ]) ]);
    var contenuto = el("div", { class: "contenuto" }, o.corpo || []);
    var piede = el("div", { class: "piede" }, [ el("button", { class: "btn btn-primario", type: "button", text: o.fatto || "✅ Fatto", onclick: function () { o.chiudi(); } }) ]);
    var s = el("div", { class: "schermata oro prima-fissa pp-finestra sl-foglio" }, [ testa, contenuto, piede ]);   // (sl-foglio: il nome del foglio di prima, lo cercano le prove)
    s._contenuto = contenuto; s._piede = piede;
    testata(s, o.g, o.passo || "Regole");
    var velo = el("div", { class: "sl-velo pp-velo-pieno oro" }, [ s ]);
    return velo;
  }

  cuore.prepara = { on: variante, gettoneDi: gettoneDi, gettoneScelto: gettoneScelto, sceltoQui: sceltoQui, testata: testata, regole: regole, crea: crea, gente: gente, finestra: finestra, sfondo: sfondo, EMO: EMO, GIOCHI: GIOCHI, VISTA: VISTA };
})();
