/* =========================================================
   PEZZO DEL CUORE — ↻ TIRA GIÙ PER RICARICARE, CON LA CONFERMA (3 dic 2026, novità v505 o dopo)
   Il proprietario con gli amici: nel browser del telefono (link aperto da WhatsApp in Chrome o Safari)
   bastava trascinare per sbaglio il dito dall'alto in basso e la pagina si ricaricava, anche a metà
   partita. Ora:
   1) il «tira giù per ricaricare» del telefono è SPENTO in tutta l'app: su Android basta la regola
      `overscroll-behavior-y: none` su html e body (css/styles.css); Safari su iPhone la ignora
      (WebKit bug 275947), quindi su iPhone, quando quello che scorre è già in cima e il dito va in
      giù, si ferma il trascinamento (preventDefault sul touchmove: solo su iPhone, così su Android lo
      scorrimento non aspetta mai il codice);
   2) al suo posto il nostro: tirando giù dalla cima di una schermata scende una freccina ↻ che segue
      il dito; lasciando andare oltre la soglia esce la finestra «🔄 Vuoi ricaricare la pagina?»
      («Ricarica» lampone, «Annulla»). È la finestra delle conferme del core (chiediScelta).
   Il nostro gesto NON parte mai: a metà di uno scorrimento normale (la direzione si decide al primo
   movimento: in su o di lato = non è nostro), se quello che scorre non è in cima, sopra un foglio o
   una finestra aperta, su un campo dove si scrive (o con la tastiera aperta), su quello che usa il dito
   da sé (touch-action senza pan-y: ruote, maniglie, cursori, tele), dentro le schermate dei giochi che
   NON sono in GIOCHI_SI (nel dubbio niente gesto: ruota, dischi, disegno, campo…).
   Vibrazione: nessuna mentre si trascina; i tasti della finestra fanno quello che fanno tutti i tasti.
   Prove rg1-rg3 in .agents/skills/prova-nel-browser/ricarica/prove.js, foto con foto.js lì.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  if (!cuore) return;
  // ---- dal cuore ----
  var chiediScelta = cuore.chiediScelta;

  var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  // i giochi dove il dito dall'alto non serve per giocare (solo tocchi: carte, caselle, tasti, campi da scrivere).
  // Un gioco nuovo si aggiunge qui SOLO dopo aver controllato che non trascina niente col dito.
  var GIOCHI_SI = { tris: 1, trisgigante: 1, scopa: 1, scopa2: 1, scopone: 1, poker: 1, blackjack: 1, balla: 1,
    nomicoseecitta: 1, pecoranera: 1, scalinata: 1 };
  // le scene del mondo (spento) si trascinano col dito
  var MONDO = /\b(citta-vista|casino-sale|casa-vista|ne-vista|nb-vista|edificio|pe-vista|sv-vista|gd-vista)\b/;

  var DECIDI = 8;     // px prima di decidere la direzione (su iPhone si decide al primo movimento)
  var VIA = 10;       // px di dito in giù prima che compaia la freccina
  var SOGLIA = 120;   // px tirati (dopo VIA) per arrivare alla conferma
  var PASSO = 0.6;    // quanto scende la freccina per ogni px di dito (prima della soglia)
  var SU = 50;        // a zero la freccina sta 50 px più su del suo posto (fuori dallo schermo, e trasparente)

  var G = null;       // il tocco in corso
  var F = null;       // la freccina
  var mangiaClick = 0;   // fino a quando un click è l'ultimo pezzo del gesto (non vale)

  // ---- lo stile della freccina (vetro scuro della Notte vivace, lampone quando si può lasciare) ----
  function stile() {
    if (document.getElementById("sg-tira-stile")) return;
    var s = document.createElement("style"); s.id = "sg-tira-stile";
    s.textContent = [
      ".sg-tira{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 10px);z-index:9998;width:44px;height:44px;margin-left:-22px;",
      "border-radius:50%;pointer-events:none;opacity:0;transform:translate3d(0,-64px,0);will-change:transform,opacity;",
      "background:var(--o-carta-piena,#151a2e);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16),0 8px 22px rgba(5,6,14,.55)}",
      ".sg-tira.torna{transition:transform .26s cubic-bezier(.3,.7,.4,1),opacity .22s ease}",
      ".sg-tira>i{position:absolute;inset:0;border-radius:50%;background:linear-gradient(180deg,#e0225a,#c8174f);opacity:0;transition:opacity .15s ease}",
      ".sg-tira.pronta>i{opacity:1}",
      ".sg-tira>svg{position:absolute;left:10px;top:10px;width:24px;height:24px;fill:none;stroke:#ff5c8a;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}",
      ".sg-tira.pronta>svg{stroke:#fff}",
      "@media (prefers-reduced-motion: reduce){.sg-tira.torna{transition:opacity .15s ease}}"
    ].join("");
    document.head.appendChild(s);
  }
  function freccina() {
    if (F && F.isConnected) return F;
    stile();
    F = document.createElement("div"); F.className = "sg-tira"; F.setAttribute("aria-hidden", "true");
    F.innerHTML = '<i></i><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v4.5h-4.5"/></svg>';
    document.body.appendChild(F);
    return F;
  }
  // d = px tirati dopo VIA: la freccina scende col dito, oltre la soglia molto più piano
  function disegna(d) {
    var f = freccina(), su = SOGLIA * PASSO;
    var y = d < SOGLIA ? d * PASSO : Math.min(su + 34, su + (d - SOGLIA) * 0.2);
    f.classList.remove("torna");
    f.style.opacity = String(Math.min(1, d / 36));
    f.style.transform = "translate3d(0," + Math.round(y - SU) + "px,0)";
    f.lastChild.style.transform = "rotate(" + Math.round(Math.min(d, SOGLIA) * 2.6) + "deg)";
    f.classList.toggle("pronta", d >= SOGLIA);
  }
  function nascondi() {
    if (!F) return;
    F.classList.add("torna"); F.classList.remove("pronta");
    F.style.opacity = "0"; F.style.transform = "translate3d(0,-64px,0)";
  }

  // ---- dove si può ----
  function app() { return document.getElementById("app"); }
  // la schermata in vista che contiene il dito (il figlio di #app)
  function schermoDi(t) {
    var a = app(), n = t;
    while (n && n.parentNode && n.parentNode !== a) n = n.parentNode;
    return n && n.parentNode === a ? n : (a && a.firstElementChild);
  }
  function giocoDi(s) {
    var m = /(?:^|\s)g-([a-z0-9]+)(?:\s|$)/.exec((s && s.getAttribute && s.getAttribute("class")) || "");
    return m ? m[1] : null;
  }
  // il nostro gesto in questa schermata? (le schermate del core sì; quelle dei giochi solo in GIOCHI_SI)
  function schermoSi(s) {
    if (!s) return false;
    var c = s.getAttribute("class") || "";
    if (MONDO.test(c)) return false;
    var g = giocoDi(s);
    if (g) return !!GIOCHI_SI[g];
    return !s._gioco;
  }
  function scrive(n) { return !!(n && n.nodeType === 1 && (/^(INPUT|TEXTAREA|SELECT)$/.test(n.nodeName) || n.isContentEditable)); }
  // un foglio, una finestra o un velo aperto sopra la schermata (sul body, fermo, grande e toccabile)
  function foglioAperto() {
    if (document.querySelector('.conferma-sfondo, [role="dialog"], [aria-modal="true"]')) return true;
    var a = app(), b = document.body, area = window.innerWidth * window.innerHeight;
    for (var c = b.firstElementChild; c; c = c.nextElementSibling) {
      if (c === a || c === F || /^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/.test(c.nodeName)) continue;
      var cs = getComputedStyle(c);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.pointerEvents === "none" || +cs.opacity === 0) continue;
      if (cs.position !== "fixed" && cs.position !== "absolute") continue;
      var r = c.getBoundingClientRect();
      if (r.width * r.height >= area * 0.4) return true;
    }
    return false;
  }
  // il dito su qualcosa che usa il dito da sé, o su un pezzo fermo sopra la pagina (menu sotto, targhette…)
  function usaIlDito(t) {
    for (var n = t; n && n.nodeType === 1 && n !== document.documentElement; n = n.parentNode) {
      if (scrive(n) || /^(CANVAS|VIDEO|IFRAME)$/.test(n.nodeName)) return true;
      var cs = getComputedStyle(n), ta = cs.touchAction || "auto";
      if (ta !== "auto" && ta !== "manipulation" && ta.indexOf("pan-y") < 0) return true;
      if (cs.position === "fixed") return true;
    }
    return false;
  }
  // quello che scorre (dal dito in su, fino alla pagina): tutto in cima?
  function scorritori(t) {
    var l = [];
    for (var n = t; n && n.nodeType === 1 && n !== document.body && n !== document.documentElement; n = n.parentNode) {
      if (n.scrollHeight > n.clientHeight + 1) {
        var oy = getComputedStyle(n).overflowY;
        if (oy === "auto" || oy === "scroll") l.push(n);
      }
    }
    l.push(document.scrollingElement || document.documentElement);
    return l;
  }
  function inCima(l) { for (var i = 0; i < l.length; i++) if (l[i].scrollTop > 1) return false; return (window.scrollY || 0) <= 1; }

  // ---- il gesto ----
  function inizio(e) {
    if (G && G.mostra) nascondi();
    G = null;
    if (!e.touches || e.touches.length !== 1) return;
    var t = e.target && e.target.nodeType === 1 ? e.target : (e.target && e.target.parentNode);
    if (!t || scrive(t)) return;
    // (prima le cose che non costano niente: su Android, dove il nostro gesto non c'è, non c'è niente da fare)
    var si = schermoSi(schermoDi(t));
    if (!si && !IOS) return;
    var sc = scorritori(t);
    if (!inCima(sc)) return;   // quello che scorre non è in cima: lo scorrimento è del telefono, il nostro gesto no
    var nostro = si && !scrive(document.activeElement) && !usaIlDito(t) && !foglioAperto();
    if (!nostro && !IOS) return;
    var p = e.touches[0];
    // (blocca = su iPhone si ferma il «tira giù» di Safari, anche dove il nostro gesto non c'è)
    G = { x0: p.clientX, y0: p.clientY, sc: sc, nostro: nostro, blocca: IOS, deciso: false, giu: false, mostra: false, d: 0 };
  }
  function muovi(e) {
    if (!G) return;
    if (e.touches.length !== 1) { fine(null); return; }
    var p = e.touches[0], dx = p.clientX - G.x0, dy = p.clientY - G.y0;
    if (!G.deciso) {
      if (!IOS && Math.abs(dx) < DECIDI && Math.abs(dy) < DECIDI) return;
      if (dx === 0 && dy === 0) return;
      G.deciso = true;
      // in su o di lato: è uno scorrimento normale. (Su iPhone si decide al primo movimento, anche piccolo: se non si ferma
      // subito, Safari parte col suo «tira giù» e dopo non si può più fermare; quindi lì basta che vada più in giù che di lato)
      if (!(dy > 0 && dy >= Math.abs(dx) * (IOS ? 0.7 : 1.2))) { G = null; return; }
      G.giu = true;
    }
    if (G.blocca && e.cancelable) e.preventDefault();
    if (!inCima(G.sc)) { fine(null); return; }   // (la pagina ha scorso: non è più il nostro)
    if (!G.nostro) return;
    G.d = Math.max(0, dy - VIA);
    if (G.d > 0 || G.mostra) { G.mostra = true; disegna(G.d); }
  }
  function fine(e) {
    var g = G; G = null;
    if (!g || !g.mostra) return;
    nascondi();
    // (il dito si è mosso: quel tocco non è un tocco su quello che c'era sotto)
    if (e && e.cancelable) e.preventDefault();
    mangiaClick = Date.now() + 400;
    if (e && e.type === "touchend" && g.d >= SOGLIA) setTimeout(apri, 30);   // (un attimo dopo: il tocco è finito del tutto)
  }
  function apri() {
    if (foglioAperto()) return;
    chiediScelta("🔄 Vuoi ricaricare la pagina?", null, [ { testo: "Ricarica", classe: "btn-primario", fn: ricarica } ], "Annulla");
  }
  function ricarica() {
    if (typeof window.__SG_RICARICA === "function") return window.__SG_RICARICA();   // (le prove: niente ricarica vera)
    location.reload();
  }

  document.addEventListener("touchstart", inizio, { passive: true, capture: true });
  // su iPhone il touchmove deve poter fermare Safari (non passivo); su Android basta lo stile e lo scorrimento resta libero
  document.addEventListener("touchmove", muovi, { passive: !IOS, capture: true });
  document.addEventListener("touchend", fine, { passive: false, capture: true });
  document.addEventListener("touchcancel", function () { fine(null); }, { passive: true, capture: true });
  document.addEventListener("click", function (e) { if (Date.now() < mangiaClick) { mangiaClick = 0; e.preventDefault(); e.stopPropagation(); } }, true);

  // ---- al cuore (per le prove) ----
  cuore.tiraGiu = { GIOCHI_SI: GIOCHI_SI, SOGLIA: SOGLIA, VIA: VIA, apri: apri, schermoSi: schermoSi, foglioAperto: foglioAperto };
})();
