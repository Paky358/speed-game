/* =========================================================
   PEZZO DEL CUORE — ◀ IL TASTO «INDIETRO» DEL TELEFONO (4 dic 2026, il Cervello per il proprietario: su Android «indietro»
   chiudeva l'app invece di tornare alla schermata di prima)
   Cosa fa «indietro» (e il gesto dal bordo sinistro di Safari su iPhone):
   1) un foglio, una finestra o una conferma aperti (le conferme del core, i fogli dal basso, la scelta delle emoji,
      la scheda di un calciatore, l'album…) → si chiudono e basta (il loro ✕ «Chiudi», «Annulla», o il tocco fuori);
   2) una schermata col ‹ in alto → ESATTAMENTE il ‹ (lo stesso tasto: la sua conferma se ce l'ha, la pagina del gioco
      che rimette la copertina nella sua tessera, la lista dove eri…);
   3) un gioco senza ‹ in alto → l'uscita che il gioco ha (il suo ‹ o «Esci», con la sua conferma); se un gioco non ne
      ha nessuna, la conferma del core «Uscire dalla partita?»: MAI una partita persa per un tocco sbagliato;
   4) Novità, Trofei, Classifica, Profilo (il menu sotto) → la home (Giochi);
   5) la home, con niente aperto → si esce dall'app, come le altre app Android (niente «tocca ancora per uscire»).
   COME: il sito ha UNA voce in più nella cronologia (stessa pagina, stesso indirizzo, `history.state.sgIndietro`) quando
   «indietro» ha qualcosa da fare. Chrome salta (e quindi fa chiudere l'app) le voci create senza un tocco vero della
   persona (history manipulation intervention): la voce si crea SOLO durante un tocco, una volta per scheda (si ricorda in
   sessionStorage, vale anche dopo una ricarica), e da lì in poi si va avanti e indietro su quelle due voci con
   history.forward() / history.back(), che non creano voci nuove. Quando si torna in home (niente da fare) la voce si
   toglie (history.back() silenzioso, la voce resta «davanti»), così «indietro» esce davvero.
   Non si crea mai la voce con un # nell'indirizzo (i link #gioco=, #sala=, #gruppo=, #trasloco= li toglie il core).
   Su iPhone, dentro i giochi che usano il dito trascinato (quelli che NON sono in GIOCHI_SI di js/cuore/ricarica.js), la
   voce non c'è: il gesto dal bordo sinistro di Safari si prenderebbe i tocchi vicino al bordo e litigherebbe col gioco
   (lì si esce col ‹ del gioco, come prima).
   Prove ind1-ind6 in .agents/skills/prova-nel-browser/indietro/prove.js.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  if (!cuore) return;

  var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var SEGNO = "sgIndietro", CHIAVE = "sg-indietro-g";
  var haG = false;   // la nostra voce esiste in questa scheda (qui o «davanti»)
  try { haG = sessionStorage.getItem(CHIAVE) === "1"; } catch (e) {}
  var attese = 0, tAttese = null;   // i passi nella cronologia chiesti da noi (il loro popstate non è un «indietro»)
  var ultimoGesto = 0, tSync = null;
  var diario = [];   // (gli ultimi passi, per le prove)
  function segna(x) { diario.push(Math.round(performance.now()) + " " + x); if (diario.length > 40) diario.shift(); }
  function ios() { return IOS || !!window.__SG_INDIETRO_IOS; }   // (le prove fingono l'iPhone)
  function spento() { return !!window.__SG_INDIETRO_NO; }   // (le prove con più telefoni lo accendono solo su quello che provano)

  // la posizione della pagina la decide l'app (il ‹ della pagina del gioco torna dove eri nella lista): il browser non deve
  // rimetterla da solo quando si va avanti e indietro sulle nostre due voci
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  function suG() { var s = history.state; return !!(s && typeof s === "object" && s[SEGNO]); }
  function appEl() { return cuore.app || document.getElementById("app"); }

  // ---- si vede? si tocca? ----
  function nascosto(n) { return !n || !n.isConnected || !!(n.closest && n.closest("[inert], [aria-hidden='true'], [hidden]")); }
  function stile(n) { try { return getComputedStyle(n); } catch (e) { return null; } }
  function visto(n) {   // c'è e si vede sullo schermo
    if (nascosto(n) || n.disabled) return false;
    var r = n.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false;
    if (r.right <= 0 || r.bottom <= 0 || r.left >= innerWidth || r.top >= innerHeight) return false;
    var cs = stile(n); return !!cs && cs.visibility !== "hidden" && cs.display !== "none" && +cs.opacity !== 0;
  }
  function toccabile(b) {   // si vede e al suo centro c'è proprio lui (niente velo sopra)
    if (!visto(b)) return false;
    var r = b.getBoundingClientRect(), x = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), y = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
    var h = document.elementFromPoint(x, y); return !!h && (h === b || b.contains(h));
  }
  function etichetta(b) { return String(b.getAttribute("aria-label") || "").trim(); }
  function scritta(b) { return String(b.textContent || "").replace(/\s+/g, " ").trim(); }
  function tasti(dentro) { return [].slice.call(dentro.querySelectorAll("button, [role='button']")); }

  // ---- 1) i fogli e le finestre sopra la schermata (figli di body) ----
  var NON_FOGLI = /\b(sg-tira|sg-pillole|sg-guardo|sg-guardo-fila|pg-volo|pg-fantasma|lb-vola|sg-fa-volanti)\b/;
  function fogliAperti() {
    var out = [], W = innerWidth, H = innerHeight;
    for (var n = document.body.lastElementChild; n; n = n.previousElementSibling) {
      if (n.id === "app" || /^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(n.tagName) || NON_FOGLI.test(n.className || "") || nascosto(n)) continue;
      var cs = stile(n); if (!cs || cs.display === "none" || cs.visibility === "hidden") continue;   // (l'opacità no: un foglio che sta comparendo è già aperto)
      var dialogo = n.matches(".conferma-sfondo, [role='dialog'], [aria-modal='true']");
      if (!dialogo) {
        if (cs.pointerEvents === "none" || (cs.position !== "fixed" && cs.position !== "absolute")) continue;
        var r = n.getBoundingClientRect(), a = Math.max(0, Math.min(r.right, W) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0));
        if (a < 0.35 * W * H) continue;
      }
      out.push(n);
    }
    return out;   // il primo è quello più sopra
  }
  var TESTI_CHIUDI = /^(annulla|chiudi|resta|indietro|ho capito( 👍)?|ok|non ora)$/i;
  function tastoChiudi(o) {   // il tasto che chiude, dentro un foglio o una finestra (l'ultimo aggiunto vince)
    var bt = tasti(o).filter(toccabile).reverse();
    function primo(f) { for (var i = 0; i < bt.length; i++) if (f(bt[i])) return bt[i]; return null; }
    if (o.matches(".sg-ferma")) return primo(function (b) { return /btn/.test(b.className); });   // (la stanza è ferma: «🏠 Torna alla home»)
    return primo(function (b) { return /^(chiudi|annulla|indietro|torna indietro|esci)$/i.test(etichetta(b)); })
      || primo(function (b) { return !etichetta(b) && /^(✕|×|✖️?|‹)$/.test(scritta(b)); })
      || primo(function (b) { return !etichetta(b) && TESTI_CHIUDI.test(scritta(b)); });
  }
  function aperto(o) { if (!o.isConnected) return false; var cs = stile(o); return !!cs && cs.display !== "none" && cs.visibility !== "hidden"; }
  function chiudiFoglio(o) {
    return function () {
      segna("chiudo " + (o.className || o.tagName));
      // prima il tocco fuori (le conferme e quasi tutti i fogli si chiudono così), poi il loro tasto
      if (o.matches(".conferma-sfondo") || !tastoChiudi(o)) {
        clicca(o);
        if (!aperto(o)) return;
      }
      var b = tastoChiudi(o); if (b) clicca(b);
    };
  }

  // ---- la schermata di adesso ----
  function schermo() {
    var a = appEl(); if (!a) return null;
    for (var n = a.lastElementChild; n; n = n.previousElementSibling) if (n.getClientRects().length && !nascosto(n)) return n;
    return null;
  }
  function eHome(s) { return !!s && (s.classList.contains("home") || s._menu === "giochi"); }
  function giocoDi(s) { var m = /(?:^|\s)g-([a-z0-9]+)(?:\s|$)/.exec((s && s.className) || ""); return m ? m[1] : null; }
  function partitaViva(s) {
    var P = cuore.partitaCorrente;
    if (!P || !P.viva || !P.viva() || !P.tavolo) return null;
    return (P.vista && document.body.contains(P.vista) && (P.vista === s || P.vista.contains(s) || s.contains(P.vista))) || giocoDi(s) === (P.g && P.g.id) ? P : null;
  }

  // ---- 2) i fogli dentro la schermata (la scheda di un calciatore, la guida del poker, i pannelli col ✕ «Chiudi») ----
  var TOCCA_PER_CHIUDERE = [".st-pag.live.on", ".pk-guida", ".sb-grande", ".or-chat.aperta .or-log"];
  function foglioDentro(s) {
    for (var i = 0; i < TOCCA_PER_CHIUDERE.length; i++) {
      var p = s.querySelector(TOCCA_PER_CHIUDERE[i]); if (p && visto(p)) return (function (p) { return function () { clicca(p); }; })(p);
    }
    var bt = tasti(s).filter(function (b) { return etichetta(b).toLowerCase() === "chiudi" && toccabile(b); });
    return bt.length ? (function (b) { return function () { clicca(b); }; })(bt[bt.length - 1]) : null;
  }

  // ---- 3) il ‹ della schermata (quello del core, in alto) e le uscite dei giochi ----
  function frecciaTesta(s) {
    var t = s.querySelector(":scope > .testa > button[aria-label='Indietro']");
    if (!t || t.disabled || nascosto(t) || !t.getClientRects().length) return null;
    var cs = stile(t); return cs && cs.visibility !== "hidden" ? t : null;   // (anche se la pagina è scorsa e il ‹ non si vede: è lui)
  }
  function uscitaGioco(s) {
    var c = tasti(s).filter(function (b) {
      var a = etichetta(b), t = scritta(b);
      if (a) { if (!/^(indietro|esci|torna indietro)$/i.test(a)) return false; }
      else if (t !== "‹" && !/(^|[\s_-])esci(\s|$)/.test(b.className || "")) return false;
      if (t === "‹" && b.parentNode && [].some.call(b.parentNode.children, function (x) { return x !== b && /^[›▶]$/.test(scritta(x)); })) return false;   // (‹ › = pagine, non uscita)
      return toccabile(b);
    });
    if (!c.length) return null;
    c.sort(function (a, b) { var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return (ra.top + ra.left * 0.5) - (rb.top + rb.left * 0.5); });   // (in alto a sinistra)
    return c[0];
  }

  // la schermata di fine partita non ha il ‹: «🏠 Torna in Sala», «🏠 Esci», «🏠 Home» (o «🎮 Cambia gioco» di chi tiene la Sala)
  function fineCasa(s) {
    var c = tasti(s).filter(function (b) { return (/(^|\s)ft-secondo(\s|$)/.test(b.className || "") || /^🏠/.test(scritta(b))) && toccabile(b); });
    return c.length ? c[c.length - 1] : null;
  }

  // ---- cosa fa «indietro» adesso (null = niente: si esce dall'app) ----
  function azione() {
    var f = fogliAperti(); if (f.length) return chiudiFoglio(f[0]);
    var s = schermo(); if (!s) return null;
    var dentro = foglioDentro(s); if (dentro) return dentro;
    var t = frecciaTesta(s); if (t) return function () { clicca(t); };
    if (s._menu && s._menu !== "giochi" && cuore.schermataHome) return function () { cuore.schermataHome(); };   // (Novità, Trofei, Classifica, Profilo: la home)
    if (eHome(s)) return null;
    var u = uscitaGioco(s); if (u) return function () { clicca(u); };
    var casa = fineCasa(s); if (casa) return function () { clicca(casa); };   // (la fine della partita: il suo 🏠, o «Cambia gioco» per chi tiene la Sala)
    var gx = document.querySelector(".sg-guardo-x"); if (gx && toccabile(gx)) return function () { clicca(gx); };   // (chi guarda: «Smetti di guardare?»)
    var P = partitaViva(s);
    if (P) return function () {   // un gioco senza un'uscita sua: la conferma di sempre
      cuore.chiediConferma("Uscire dalla partita?", "La partita in corso si perde.", "Esci", function () { if (P.viva()) P.tavolo.esci(); });
    };
    return null;
  }
  // su iPhone, nei giochi che trascinano col dito, niente voce (il gesto dal bordo di Safari non litiga col gioco)
  function trascina(s) {
    var g = giocoDi(s), si = cuore.tiraGiu && cuore.tiraGiu.GIOCHI_SI;
    return !!g && !!si && !si[g] && !fogliAperti().length;
  }
  function serve() {
    if (spento()) return false;
    var a = null; try { a = azione(); } catch (e) {}
    if (!a) return false;
    if (ios() && trascina(schermo())) return false;
    return true;
  }

  // ---- i tocchi fatti da noi: niente seconda vibrazione (il telefono ha già vibrato per «indietro») ----
  function clicca(n) {
    var nv = navigator.vibrate ? true : false;
    if (nv) try { navigator.vibrate = function () { return true; }; } catch (e) { nv = false; }
    try { n.click ? n.click() : n.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); }
    finally { if (nv) try { delete navigator.vibrate; } catch (e) {} }
  }

  // ---- la voce nella cronologia, al passo con quello che c'è sullo schermo ----
  function tocco() { return !!window.__SG_INDIETRO_PROVA || (navigator.userActivation ? navigator.userActivation.isActive : Date.now() - ultimoGesto < 1000); }
  function passo(fn) {   // un passo nella cronologia chiesto da noi
    segna("passo " + (/back/.test(String(fn)) ? "indietro" : "avanti"));
    attese++; clearTimeout(tAttese);
    tAttese = setTimeout(function () { attese = 0; }, 900);   // (se il passo non c'è stato, niente resta in attesa)
    try { fn(); } catch (e) { attese = Math.max(0, attese - 1); }
  }
  function metti() {   // la voce: avanti se c'è già, se no nuova (solo durante un tocco)
    if (suG() || spento()) return;
    if (haG) {
      passo(function () { history.forward(); });
      setTimeout(function () { if (!suG() && !attese) { haG = false; try { sessionStorage.removeItem(CHIAVE); } catch (e) {} } }, 950);   // (non c'era più)
      return;
    }
    if (!tocco() || location.hash) return;   // (senza un tocco Chrome la salterebbe; mai con un # nell'indirizzo)
    try { history.pushState(Object.assign({}, history.state || {}, (function () { var o = {}; o[SEGNO] = 1; return o; })()), "", location.href); } catch (e) { return; }
    haG = true; try { sessionStorage.setItem(CHIAVE, "1"); } catch (e) {}
  }
  function togli() { if (suG() && !spento()) passo(function () { history.back(); }); }
  function sync() {
    clearTimeout(tSync); tSync = null;
    if (attese) { tSync = setTimeout(sync, 120); return; }
    if (serve()) metti(); else togli();
  }
  function syncPoi(ms) { if (!tSync) tSync = setTimeout(sync, ms == null ? 40 : ms); }

  // ---- «indietro» ----
  window.addEventListener("popstate", function () {
    segna("pop " + (suG() ? "G" : "B") + " attese " + attese);
    if (attese) { attese--; if (!attese) clearTimeout(tAttese); syncPoi(); return; }
    if (suG() || spento()) { syncPoi(); return; }   // (avanti col tasto del computer: niente da fare)
    var a = null; try { a = azione(); } catch (e) {}
    segna("azione " + (a ? "sì" : "no"));
    if (!a) return;   // (niente da fare: la prossima volta si esce)
    // la voce si rimette SUBITO (prima di fare la cosa, che può metterci un attimo): due «indietro» di fila non chiudono l'app.
    // In home no (chiuso il foglio, «indietro» deve uscire)
    var s = schermo();
    if (!eHome(s) && haG && !(ios() && trascina(s))) passo(function () { history.forward(); });
    try { a(); } catch (e) {}
    sync();
  });
  // i tocchi veri: da qui si può creare la voce
  ["pointerup", "touchend", "keydown", "click"].forEach(function (t) {
    document.addEventListener(t, function () { ultimoGesto = Date.now(); if (!suG()) syncPoi(0); }, true);   // (con la voce già messa non serve)
  });
  // le schermate e i fogli che cambiano
  function osserva() {
    var a = appEl(); if (!a || !window.MutationObserver) return false;
    var mo = new MutationObserver(function () { syncPoi(); });
    mo.observe(a, { childList: true }); mo.observe(document.body, { childList: true });
    return true;
  }
  if (!osserva()) document.addEventListener("DOMContentLoaded", osserva);
  // per sicurezza (un foglio dentro la home, una classe cambiata): solo dove la voce potrebbe cambiare, mai a ogni momento di una partita
  setInterval(function () { if (!document.hidden && !attese && !(suG() && !eHome(schermo()))) syncPoi(0); }, 1500);

  // ---- al cuore (e alle prove) ----
  cuore.indietro = { diario: diario, azione: azione, fogli: fogliAperti, tastoChiudi: tastoChiudi, schermo: schermo, serve: serve, sync: sync, suG: suG, haG: function () { return haG; } };
})();
