// 🧩 LA SALETTA COME «PREPARIAMO LA PARTITA» (30 dic 2026, il proprietario col Cervello: «secondo me come si gioca da solo è il modo
// migliore… i gettoni piccoli e le regole sotto, è già abbastanza chiaro»; scelta la proposta A tra quattro, fogli in D:/SG-saletta-prove).
// Nella saletta online dei giochi (non nella Sala): niente palco coi gettoni giganti. In alto la testata col codice e «Invita», poi una fila
// compatta di gettoni piccoli coi nomi (👑 chi ospita, ✓ chi è pronto, grigi quelli che si ricollegano o che devono ancora arrivare),
// sotto le regole nei riquadri di vetro con «Altre regole»: chi ospita le cambia lì (valgono subito, per tutti), gli amici le vedono
// uguali ma non si toccano, e cambiano dal vivo (il riquadro cambiato si illumina un attimo). In fondo «Comincia» o la scritta d'attesa.
// (31 dic 2026, il proprietario: «il più a fianco al nome tu, quello deve aggiungere il bot. Invita gli amici, ce l'abbiamo già sopra»; «il record…
// che occupa un rigo intero non mi piace») il «+» della fila aggiunge un Bot (o.bot del gioco; senza Bot niente «+»), il record sta sulla riga di
// «Chi gioca» (o.record), la nota «Aspettiamo gli amici» accanto ai gettoni quando c'è posto.
// Il palco di prima resta dietro, invisibile (tiene chi c'è, chi è pronto, le prove lo leggono): qui si disegna solo come si vede.
// Interruttore: FILA (false = la saletta di prima). Si accende per i giochi di «Prepariamo la partita» (cuore.prepara.on), mai la Sala.
(function () {
  "use strict";
  var cuore = window.SGCuore; if (!cuore) return;
  var el = cuore.el;
  var FILA = true;
  function si(g) {
    var v = null; try { v = localStorage.getItem("sg-saletta-fila"); } catch (e) {}
    if (v === "0" || window.__salettaFila === false) return false;
    return !!(FILA && g && g.id !== "__sala" && cuore.prepara && cuore.prepara.on(g) && window.SGGettone && cuore.GETTONI !== false);
  }
  // i segni a linea (niente emoji nei comandi)
  var SEGNO = {
    cursori: "<svg viewBox='0 0 24 24'><path d='M4 7h9M17 7h3M4 17h3M11 17h9'/><circle cx='15' cy='7' r='2.2'/><circle cx='9' cy='17' r='2.2'/></svg>",
    corona: "<svg viewBox='0 0 24 24'><path d='M4 17.5h16M5 15l-1.5-8 5 4 3.5-6 3.5 6 5-4-1.5 8z'/></svg>",
    piu: "<svg viewBox='0 0 24 24'><path d='M12 4.5v15M4.5 12h15'/></svg>",
    via: "<svg viewBox='0 0 24 24'><path d='M6.5 6.5l11 11M17.5 6.5l-11 11'/></svg>",
    medaglia: "<svg viewBox='0 0 24 24'><path d='M8 3l4 6 4-6'/><circle cx='12' cy='15' r='5.6'/><path d='M11 13.4l1.4-.9v5'/></svg>",
    occhio: "<svg viewBox='0 0 24 24'><path d='M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z'/><circle cx='12' cy='12' r='2.8'/></svg>"
  };
  function segno(k, cl) { var s = el("span", { class: "sf-segno" + (cl ? " " + cl : ""), "aria-hidden": "true" }); s.innerHTML = SEGNO[k]; return s; }
  function disco(cfg, nome, px) {
    var d = el("span", { class: "pp-disco" });
    try { d.innerHTML = SGGettone.svg(SGGettone.daQualsiasi(cfg, nome), { quadrato: true, px: px || 42 }); } catch (e) { d.textContent = "🙂"; }
    return d;
  }
  function nomeHost(U) { var h = ((U.o && U.o.giocatori) || []).filter(function (p) { return p.host; })[0]; return h ? (h.tu ? "te" : h.nome) : "chi ospita"; }
  // il telefono di chi entra disegna le regole di chi ospita: la sua memoria non si tocca (sono le scelte di un altro)
  function senzaMemoria(fn) {
    var P = Storage.prototype, a = P.setItem, b = P.removeItem;
    P.setItem = function () {}; P.removeItem = function () {};
    try { fn(); } finally { P.setItem = a; P.removeItem = b; }
  }
  function firmaRiq(r) { return [].map.call(r.querySelectorAll(".attiva, .valore, input:checked, select"), function (x) { return (x.value != null && x.tagName !== "BUTTON" ? x.value : x.textContent || "").trim(); }).join("|"); }
  function chiaveRiq(r) { var e = r.querySelector(".etichetta, .pp-altre-t"); return ((e && e.textContent) || "").replace(/[\d.,]+/g, "#").trim(); }

  function monta(U, g, api) {
    var s = U.s, C = s._contenuto;
    s.classList.add("sl-fila");
    var X = { g: g, U: U, api: api, chiavi: {}, att: {} };
    // 👥 la fila
    X.quanti = el("span", { class: "sf-quanti" }); X.destra = el("span", { class: "sf-destra" });
    X.rec = el("span", { class: "sf-rec", hidden: "hidden" });   // 🏅 il record tra chi c'è (Mini Asta)
    X.fila = el("div", { class: "sf-fila" });
    X.gente = el("div", { class: "sf-gente" }, [ el("div", { class: "etichetta" }, [ el("span", { text: "Chi gioca" }), X.quanti, X.rec, X.destra ]), X.fila ]);
    // chi guarda soltanto (👀 2) accanto al titolino; la nota dell'host («servono almeno 3 giocatori») sotto la fila
    if (U.guardano) X.gente.firstChild.insertBefore(U.guardano, X.rec);
    if (U.nota) X.gente.appendChild(U.nota);
    window.addEventListener("resize", function gira() { if (!document.body.contains(s)) return window.removeEventListener("resize", gira); posto(X); });
    // 📜 le regole
    X.reg = el("div", { class: "sf-reg" });
    X.chi = el("span", { class: "sf-chi" });
    X.regTit = el("div", { class: "sf-reg-tit", hidden: "hidden" }, [ segno("cursori"), el("span", { text: "Le regole" }), X.chi ]);
    X.box = el("div", { class: "pp-regole" });
    X.reg.appendChild(X.regTit); X.reg.appendChild(X.box);
    X.reg.addEventListener("pointerdown", function () { X.toccate = true; }, true);
    // chi entra non cambia le regole: nessun tocco (né tasto) arriva alle scelte del gioco; solo «Altre regole» si apre e si chiude
    if (!U.host) ["click", "input", "change", "keydown", "pointerdown", "pointerup", "touchstart", "touchend", "mousedown", "mouseup"].forEach(function (ev) {
      X.box.addEventListener(ev, function (e) {
        var t = e.target; if (X.premo) return;   // (la copia che preme da sola)
        if (!X.box.classList.contains("sf-sola") || !t || !t.closest || t.closest(".pp-altre-t, details > summary")) return;
        if (!X.boxA || !X.boxA.contains(t)) return;   // (i pezzi del gioco sotto le regole, es. «I nostri ricordi», si toccano)
        e.stopPropagation(); if (ev === "click" || ev === "keydown") e.preventDefault();
      }, true);
    });
    var dopo = C.querySelector(".sl-invito");
    if (dopo) { C.insertBefore(X.gente, dopo.nextSibling); C.insertBefore(X.reg, X.gente.nextSibling); }
    else { C.insertBefore(X.reg, C.firstChild); C.insertBefore(X.gente, X.reg); }
    if (U.extra) C.insertBefore(U.extra, X.reg);   // (le scelte del gioco in saletta, es. le squadre: sotto la fila, prima delle regole)
    // in fondo, per chi entra: la scritta d'attesa
    if (!U.host) { X.attesa = el("p", { class: "sf-attesa", "aria-live": "polite" }); s._piede.insertBefore(X.attesa, s._piede.firstChild); }
    ["touchmove", "wheel"].forEach(function (e) { X.reg.addEventListener(e, function () { X.scorso = Date.now(); X.toccate = true; }, { passive: true }); });
    U.fila = { gente: function () { gente(X); regoleHost(X); if (U.host && X.fatto) X.api.rimanda(); }, regole: function (cambiate) { regoleAmici(X, cambiate); } };
    regoleHost(X);
  }

  // ---- 👥 la fila: chi c'è (dal palco invisibile: le stesse figure, gli stessi stati), chi manca ancora, il «+» che aggiunge un Bot ----
  function gente(X) {
    var U = X.U, gio = (U.o && U.o.giocatori) || [], ordine = [], tieni = {}, n = 0, pr = 0, amici = 0;
    var figure = {}; Object.keys(U.figure || {}).forEach(function (k) { var f = U.figure[k]; if (f && f.p && !f.nodo.classList.contains("va")) figure[k] = f; });
    var lista = []; gio.forEach(function (p, i) { var k = String(p.id != null ? p.id : (p.nome || i)); if (figure[k]) { lista.push(figure[k]); delete figure[k]; } });
    Object.keys(figure).forEach(function (k) { lista.push(figure[k]); });
    lista.sort(function (a, b) { return (b.p.tu ? 1 : 0) - (a.p.tu ? 1 : 0); });   // (io sempre primo: come nella fila dello stesso telefono)
    lista.forEach(function (f) {
      var p = f.p, k = "p:" + f.k; tieni[k] = 1; n++;
      if (!p.host && !p.bot) { amici++; if (f.nodo.classList.contains("pronto")) pr++; }
      var sig = JSON.stringify(f.cfg || null) + "|" + p.nome + "|" + !!p.tu + "|" + !!p.host + "|" + !!p.bot + "|" + (p.segno || "") + "|" + (p.grado != null ? p.grado : "") + "|" + (p.targa || "") + "|" + togliBot(X, p);
      var b = X.chiavi[k];
      if (!b) {
        b = X.chiavi[k] = el("button", { class: "sf-g entra", type: "button" });
        (function (bb) { setTimeout(function () { bb.classList.remove("entra"); }, 420); })(b);
        toccoGettone(X, b);
      }
      b._f = f;
      if (b._sig !== sig) {
        b._sig = sig; cuore.svuota(b);
        b.appendChild(disco(f.cfg, p.nome, 42));
        if (p.host) b.appendChild(segno("corona", "sf-cor"));
        if (p.segno) b.appendChild(el("b", { class: "sf-sgn", text: String(p.segno) }));
        b.appendChild(el("b", { class: "sf-ok", "aria-hidden": "true", text: "✓" }));
        var nm = el("span", { class: "sf-n" }), nomeG = String(p.nome || "…"); if (p.bot) nomeG = nomeG.replace(/^🤖\s*/, "");   // (la Mini Asta lo scrive già nel nome)
        if (p.tu) nm.textContent = "Tu"; else if (X.api.nomeSpezzabile) nm.appendChild(X.api.nomeSpezzabile(nomeG)); else nm.textContent = nomeG;
        if (p.bot) nm.appendChild(document.createTextNode(" 🤖"));
        b.appendChild(nm);
        if (cuore.bacheca) try { cuore.bacheca.mettiFascia(nm, p.targa, true); } catch (e) {}   // 🏛️ la targhetta del mese scorso dietro al nome
        if (togliBot(X, p)) b.appendChild(segno("via", "sf-via"));   // 🤖 (chi ospita) un tocco sul Bot lo toglie
        try { var alS = p.grado != null && cuore.allenatori ? cuore.allenatori.sottoNome(p.grado) : null; if (alS) { alS.classList.add("sf-grado"); b.appendChild(alS); } } catch (e) {}   // 🏆 il gradino degli allenatori
        b.classList.toggle("tu", !!p.tu);
        b.setAttribute("aria-label", p.tu ? "Tu: tocca per cambiare colore o ripetere la tua voce" : (p.nome || "") + (p.host ? ", ospita" : "") + (togliBot(X, p) ? ", Bot: tocca per toglierlo" : ""));
      }
      b.classList.toggle("pronto", f.nodo.classList.contains("pronto") && !p.host);
      b.classList.toggle("forse", f.nodo.classList.contains("forse"));
      ordine.push(b);
    });
    // chi della Sala deve ancora arrivare: grigio, col nome e «…»
    (U.attesi || []).forEach(function (a) {
      var k = "a:" + a.id; tieni[k] = 1;
      var b = X.chiavi[k];
      if (!b) { b = X.chiavi[k] = el("div", { class: "sf-g atteso entra" }); (function (bb) { setTimeout(function () { bb.classList.remove("entra"); }, 420); })(b); }
      var cfg = a.omino || null, sig = JSON.stringify(cfg) + "|" + a.nome + "|" + !!a.forse;
      if (b._sig !== sig) { b._sig = sig; cuore.svuota(b); b.appendChild(disco(cfg, a.nome || a.id, 42)); b.appendChild(el("span", { class: "sf-n", text: (a.forse ? "📶 " : "") + (a.nome || "") + "…" })); }
      ordine.push(b);
    });
    // il «+»: aggiunge un Bot (solo chi ospita, solo nei giochi coi Bot in saletta, mai oltre i posti: lo dice il gioco con o.bot)
    var B = U.host && U.o && U.o.bot;
    if (B && B.piu && !B.pieno) {
      tieni.piu = 1;
      if (!X.chiavi.piu) X.chiavi.piu = el("button", { class: "sf-piu", type: "button", "aria-label": "Aggiungi un Bot", onclick: function () { var b2 = U.o && U.o.bot; if (b2 && b2.piu && !b2.pieno) b2.piu(); } }, [ el("span", { class: "sf-piu-c" }, [ segno("piu") ]), el("span", { class: "sf-n", text: "Bot" }) ]);
      ordine.push(X.chiavi.piu);
    }
    // via chi è uscito: sfuma (solo opacità e transform), poi si toglie
    Object.keys(X.chiavi).forEach(function (k) {
      if (tieni[k]) return;
      var b = X.chiavi[k]; delete X.chiavi[k];
      if (X.menu && X.menu._b === b) chiudiMenu(X);
      b.classList.add("esce"); setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 260);
    });
    ordine.forEach(function (b, i) { if (X.fila.children[i] !== b) X.fila.insertBefore(b, X.fila.children[i] || null); });
    // i pallini dei colori (si aprono toccando il mio gettone): sotto la fila
    if (U.colori && U.colori.parentNode !== X.gente) X.gente.insertBefore(U.colori, U.nota && U.nota.parentNode === X.gente ? U.nota : null);
    // il titolino: «Chi gioca · 4», a destra «pronti 2 su 3» (o «Arrivano: 3 su 4» nei giochi della Sala)
    var qt = "· " + n; if (X.quanti.textContent !== qt) X.quanti.textContent = qt;
    var dx = (U.attesi || []).length ? (U.conta ? U.conta.textContent : "") : (amici > 0 && U.gid !== "__sala" ? "pronti " + pr + " su " + amici : "");
    if (X.destra.textContent !== dx) X.destra.textContent = dx;
    X.U.s.classList.toggle("sf-due-file", ordine.length > 6);
    record(X); X.nFila = ordine.length; posto(X);
    // la scritta d'attesa (chi entra): lo stato del titolo finché non sono dentro, poi «Aspettiamo che Paky cominci»
    if (X.attesa) {
      var fuori = U.statoTit && U.statoTit !== "dentro" && U.titolo, t1 = fuori ? U.titolo.textContent : "Sei dentro!";
      var t2 = fuori ? "" : ((U.attesa && U.attesa.textContent) || "Aspetta che " + nomeHost(U) + " cominci la partita");
      if (X.attesa._t !== t1 + "|" + t2) { X.attesa._t = t1 + "|" + t2; cuore.svuota(X.attesa); X.attesa.appendChild(el("b", { text: t1 })); if (t2) X.attesa.appendChild(document.createTextNode(" " + t2)); }
    }
  }
  function togliBot(X, p) { var B = X.U.host && X.U.o && X.U.o.bot; return !!(p && p.bot && B && B.via); }
  // 🏅 il record, piccolo sulla riga di «Chi gioca»: «Record tuo: 42», «Record di Giulia: 41,5» (se non ci sta: solo «Giulia 41,5»)
  function record(X) {
    var r = X.U.o && X.U.o.record, si = !!(r && r.punti != null), k = si ? r.nome + "|" + !!r.tu + "|" + r.punti : "";
    if (X.rec.hidden === si) X.rec.hidden = !si;
    if (!si || (X.rec._k === k && X.rec._d === X.destra.textContent)) return;
    X.rec._k = k; X.rec._d = X.destra.textContent;
    if (!X.rec.firstChild) { X.recT = el("span"); X.rec.appendChild(segno("medaglia")); X.rec.appendChild(X.recT); }
    X.rec.setAttribute("aria-label", (r.tu ? "Hai tu il record: " : r.nome + " ha il record: ") + r.punti);
    X.recT.textContent = (r.tu ? "Record tuo: " : "Record di " + r.nome + ": ") + r.punti;
    if (X.rec.scrollWidth > X.rec.clientWidth || X.recT.scrollWidth > X.recT.clientWidth) X.recT.textContent = (r.tu ? "Tu " : r.nome + " ") + r.punti;
  }
  // la nota («Aspettiamo gli amici: per ora ci sei solo tu.») accanto ai gettoni quando nella fila c'è posto, se no sotto
  function posto(X) {
    var F = X.fila, n = X.nFila || 0, W = F.clientWidth; if (!W) return;
    // (uno solo di troppo per una riga: ci si stringe un po' invece di aprire una fila nuova per un gettone solo; mai sotto i 45 px)
    var col = Math.max(1, Math.floor((W + 2) / 54)), stretta = n === col + 1 && W / n >= 45;
    F.classList.toggle("stretta", stretta); F.style.gridTemplateColumns = stretta ? "repeat(" + n + ", minmax(0, 1fr))" : "";
    var N = X.U.nota; if (!N) return;
    var liberi = col - n;
    var accanto = !N.hidden && n > 0 && liberi >= 2;
    if (accanto) {
      if (N.parentNode !== F || F.lastChild !== N) F.appendChild(N);
      N.classList.add("accanto"); N.style.gridColumn = (n + 1) + " / -1";
      if (N.scrollHeight > 56) accanto = false;   // (troppo lunga per stare accanto)
    }
    if (!accanto && (N.parentNode === F || !N.parentNode)) X.gente.appendChild(N);
    if (!accanto) { N.classList.remove("accanto"); N.style.gridColumn = ""; }
  }
  // il mio gettone: i colori; quello di un altro, per chi ospita (tenendo premuto o toccando): «Fai uscire»
  function toccoGettone(X, b) {
    var t = null;
    b.addEventListener("click", function () {
      var f = b._f; if (!f) return;
      if (f.p && f.p.tu) {   // i colori sotto la fila; sopra «Ripeti voce» e «Cambia voce» (js/cuore/voci.js)
        var su = X.U.s.classList.toggle("sf-colori-su"), V = cuore.voci;
        if (V) { V.chiudiMenu(); if (su) V.menuMio(X.U, b); }
        return;
      }
      if (togliBot(X, f.p)) { X.U.o.bot.via(f.p.id); return; }
      if (X.api.puoFuori(f)) apriMenu(X, b);
    });
    b.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  }
  function apriMenu(X, b) {
    chiudiMenu(X);
    var f = b._f, nome = (f.p && f.p.nome) || "";
    var m = el("div", { class: "sf-menu", role: "dialog", "aria-label": nome }, [
      el("button", { class: "sl-menu-fuori", type: "button", text: "🚪 Fai uscire " + nome, onclick: function () { chiudiMenu(X); X.api.fuori(f); } }),
      el("button", { class: "sl-menu-x", type: "button", "aria-label": "Annulla", text: "✕", onclick: function () { chiudiMenu(X); } })
    ]);
    m._b = b;
    var rg = X.gente.getBoundingClientRect(), rb = b.getBoundingClientRect();
    m.style.top = Math.round(rb.bottom - rg.top + 4) + "px";
    m.style.left = Math.round(Math.max(0, Math.min(rg.width - 220, rb.left - rg.left + rb.width / 2 - 110))) + "px";
    X.gente.appendChild(m); X.menu = m;
    X.fuori = function (e) { if (X.menu && !X.menu.contains(e.target)) chiudiMenu(X); };
    setTimeout(function () { if (X.menu === m) document.addEventListener("pointerdown", X.fuori, true); }, 0);
  }
  function chiudiMenu(X) {
    if (X.fuori) document.removeEventListener("pointerdown", X.fuori, true);
    if (X.menu && X.menu.parentNode) X.menu.parentNode.removeChild(X.menu);
    X.menu = null;
  }

  // ---- 📜 chi ospita: le regole del gioco nei riquadri, valgono appena toccate ----
  function regoleHost(X) {
    var U = X.U; if (!U.host) return;
    var R = U.R, conGioco = !!(R && R.box && X.api.haRegole());
    if (X.boxR === (R && R.box) && X.fatto) return;
    X.fatto = true; X.boxR = R && R.box;
    cuore.svuota(X.box);
    if (conGioco) {
      X.box.appendChild(R.box);
      cuore.prepara.regole(R.box, X.g);
      if (!R.box.__sfGuarda) {
        R.box.__sfGuarda = true;
        var tm = 0, ultima = X.api.firma();
        var guarda = function () { clearTimeout(tm); tm = setTimeout(function () { var f = X.api.firma(); if (f !== ultima) { ultima = f; X.api.regoleCambiate(); } }, 220); };
        ["click", "input", "change"].forEach(function (ev) { R.box.addEventListener(ev, guarda, true); });
      }
      X.api.rimanda();   // (le regole ora sono nei riquadri: agli amici la loro foto)
    }
    // la scelta della saletta («Parti da solo quando tutti sono pronti») in fondo, come un riquadro; poi i pezzi del gioco (es. «I nostri ricordi»)
    var op = X.api.opzioni(); if (op) { op.classList.add("pp-riq"); var sm = op.querySelector("small"); if (sm) sm.textContent = "Per far uscire qualcuno, tocca il suo gettone."; X.box.appendChild(op); }
    X.api.extra().forEach(function (n) { X.box.appendChild(n); });
    X.regTit.hidden = false;
    X.chi.textContent = conGioco ? "le vedono tutti" : "";
    X.regTit.querySelector("span:not(.sf-segno):not(.sf-chi)").textContent = conGioco ? "Le regole" : "La saletta";
  }

  // ---- 📜 chi entra: le stesse regole, uguali a quelle di chi ospita, che non si toccano. Cambiano dal vivo ----
  function regoleAmici(X, cambiate) {
    var U = X.U; if (U.host) return;
    var SV = U.rete && U.rete._sv, imp = SV && SV.impR;
    X.chi.textContent = ""; X.chi.appendChild(segno("occhio")); X.chi.appendChild(document.createTextNode("le sceglie ")); X.chi.appendChild(el("b", { text: nomeHost(U) }));
    if (!imp || imp === X.impFatto) { if (!X.boxA && !imp) mostraTesto(X, SV); return; }
    var o; try { o = JSON.parse(imp); } catch (e) { return; }
    if (!o || typeof o !== "object" || !o.n) return;
    X.impFatto = imp;
    var prima = {};
    if (X.boxA) [].forEach.call(X.boxA.querySelectorAll(".pp-riq"), function (r) { prima[chiaveRiq(r)] = firmaRiq(r); });
    // gli stessi riquadri di prima: si preme e si ricopia sopra, senza rifare niente (niente lampeggio)
    if (X.boxA && X.boxA.querySelectorAll(".pp-riq").length === (o.r || []).length) {
      metti(X.boxA, o, X);
      requestAnimationFrame(function () {
        mostraCambi(X, X.boxA, prima);
      });
      return;
    }
    // le regole del gioco come le disegna lui (le sue di partenza), poi sopra quello che vede chi ospita
    var box = el("div", { class: "sf-copia sg-dal-gioco" + (cuore.figure ? cuore.figure.si(X.g) : "") }), ok = true, inSala = !!(U.o && U.o.sala && U.o.sala.codice);
    senzaMemoria(function () { try { cuore.faiRegole(X.g, box, {}, { el: el, sala: inSala, modo: "online", giocatori: ((U.o && U.o.giocatori) || []).map(function (p) { return p.nome; }) }); } catch (e) { ok = false; } });
    if (!ok) { mostraTesto(X, SV); return; }
    cuore.prepara.regole(box, X.g);
    metti(box, o, X);
    var vecchio = X.boxA, alto = X.reg.scrollTop, aperta = vecchio ? !!vecchio.__ppAperta : null;
    X.boxA = box;
    X.box.classList.add("sf-sola");
    if (X.testo && X.testo.parentNode) X.testo.parentNode.removeChild(X.testo);
    if (vecchio && vecchio.parentNode === X.box) X.box.replaceChild(box, vecchio); else X.box.insertBefore(box, X.box.firstChild);
    // «Altre regole» resta com'era (aperta o chiusa): cambia solo quello che ha cambiato chi ospita
    if (aperta != null) { var A = box.querySelector(".pp-altre"); if (A) { box.__ppTocco = true; A.classList.toggle("aperta", aperta); var tA = A.querySelector(".pp-altre-t"); if (tA) tA.setAttribute("aria-expanded", aperta ? "true" : "false"); } }
    X.reg.scrollTop = alto;
    // (un gioco può portare in vista una sua scelta mentre si disegna: chi non ha ancora toccato le regole le legge dall'inizio)
    if (!vecchio) [0, 300, 900].forEach(function (ms) { setTimeout(function () { if (!X.toccate) X.reg.scrollTop = 0; }, ms); });
    X.api.extra().forEach(function (n) { if (n.parentNode !== X.box) X.box.appendChild(n); });
    X.regTit.hidden = false;
    if (vecchio) requestAnimationFrame(function () {
      mostraCambi(X, box, prima);
    });
  }
  // il riquadro cambiato si illumina; se era dentro «Altre regole» chiusa si apre (una volta: se l'amico la richiude resta chiusa), e se era fuori
  // dalla vista ci si arriva scorrendo (non mentre l'amico sta scorrendo lui)
  function mostraCambi(X, box, prima) {
    var l = [].filter.call(box.querySelectorAll(".pp-riq"), function (r) { var k = chiaveRiq(r); return prima[k] != null && prima[k] !== firmaRiq(r); });
    l.forEach(function (r) { r.classList.remove("sf-acceso"); void r.offsetWidth; r.classList.add("sf-acceso"); });
    var q = l.filter(function (r) { return !r.classList.contains("pp-altre") && !r.hidden; })[0]; if (!q) return;
    var A = q.closest(".pp-altre");
    if (A && !A.classList.contains("aperta")) {
      if (X.apertaIo) return;
      X.apertaIo = true; box.__ppTocco = true; box.__ppAperta = true; A.classList.add("aperta");
      var t = A.querySelector(".pp-altre-t"); if (t) t.setAttribute("aria-expanded", "true");
    }
    if (Date.now() - (X.scorso || 0) < 4000) return;
    var R = X.reg.getBoundingClientRect(), b = q.getBoundingClientRect();
    if (b.top >= R.top - 2 && b.bottom <= R.bottom + 2) return;
    var y = Math.max(0, X.reg.scrollTop + (b.top - R.top) - 12);
    try { X.reg.scrollTo({ top: y, behavior: "smooth" }); } catch (e) { X.reg.scrollTop = y; }
  }
  // ---- la «foto» delle regole di chi ospita: per ogni pezzo nell'ordine, se è nascosto, acceso (scelto), premuto, spuntato; le scritte
  //  corte (i numeri, gli anni, «· 1 cambiata»); i valori di tendine e caselle. Chi entra la ricopia sopra le sue: SOLO testo e classi, mai html.
  //  Se le forme non sono uguali (es. il gioco ha ridisegnato un pezzo) si ricopia riquadro per riquadro, solo le scelte e i numeri. ----
  var SCELTE = ".modo-chip, .cat-chip, [aria-pressed], .valore, input, select";
  function bit(n) {
    return (n.hidden ? 1 : 0) | (n.classList.contains("attiva") ? 2 : 0) | (n.getAttribute("aria-pressed") === "true" ? 4 : 0) |
      (n.checked ? 8 : 0) | (n.disabled ? 16 : 0);
  }
  // la forma della pagina (che pezzi, in che ordine): si ricopia pezzo per pezzo solo se è la stessa (stesso numero non basta: i disegni delle emoji)
  function forma(tutti) { var h = 7; for (var i = 0; i < tutti.length; i++) { var n = tutti[i], c = n.tagName.length * 31 + n.tagName.charCodeAt(0) + n.childElementCount * 7 + (n.classList.contains("emo") ? 3 : 0); h = (h * 33 + c) % 1000000007; } return h; }
  function foto(box) {
    if (!box || !box.querySelector(".pp-riq")) return null;
    var tutti = box.querySelectorAll("*"), f = "", t = {}, v = {};
    for (var i = 0; i < tutti.length; i++) {
      var n = tutti[i];
      f += bit(n).toString(32);
      if (!n.firstElementChild) { var s = n.textContent; if (s && s.length <= 40) t[i] = s; }
      if ((n.tagName === "INPUT" && n.type !== "checkbox" && n.type !== "radio") || n.tagName === "SELECT") v[i] = String(n.value);
    }
    var riq = [].map.call(box.querySelectorAll(".pp-riq"), function (r) {
      return { h: r.hidden ? 1 : 0, c: [].map.call(r.querySelectorAll(SCELTE), function (n) { return bit(n).toString(32) + (n.classList.contains("valore") ? "=" + n.textContent : (n.tagName === "INPUT" || n.tagName === "SELECT") && n.type !== "checkbox" ? "=" + n.value : ""); }) };
    });
    return { n: tutti.length, h: forma(tutti), f: f, t: t, v: v, r: riq };
  }
  function bitMetti(n, b) {
    n.hidden = !!(b & 1);
    n.classList.toggle("attiva", !!(b & 2));
    if (n.hasAttribute("aria-pressed")) n.setAttribute("aria-pressed", b & 4 ? "true" : "false");
    if ("checked" in n && n.tagName === "INPUT") n.checked = !!(b & 8);
    if ("disabled" in n && (n.tagName === "BUTTON" || n.tagName === "INPUT" || n.tagName === "SELECT")) n.disabled = !!(b & 16);
  }
  // prima si «premono» nella copia le stesse scelte di chi ospita (il gioco ridisegna da solo quello che ne dipende, es. le carte della
  // stagione), senza toccare la memoria del telefono; poi si ricopia sopra quello che resta diverso
  function premi(box, o, X) {
    var clic = 0, provati = {};
    // (una scelta che toccata non cambia, es. «Una volta» già accesa: si passa oltre, mai all'infinito)
    function puo(i, j) { var k = i + "." + j; provati[k] = (provati[k] || 0) + 1; return provati[k] <= 2; }
    senzaMemoria(function () {
      X.premo = true;
      try {
        for (var giro = 0; giro < 60 && clic < 60; giro++) {
          var R = box.querySelectorAll(".pp-riq"), fatto = false;
          for (var i = 0; i < R.length && !fatto; i++) {
            var q = (o.r || [])[i]; if (!q) continue;
            var S = R[i].querySelectorAll(SCELTE); if (S.length !== (q.c || []).length) continue;
            // prima quello che va ACCESO (nelle scelte «una sola» spegne da solo l'altro), poi quello che va spento
            for (var jj = 0; jj < S.length * 2 && !fatto; jj++) {
              var j = jj % S.length, n = S[j], s = String(q.c[j]), k = s.indexOf("="), b = parseInt(k >= 0 ? s.slice(0, k) : s, 32) || 0, val = k >= 0 ? s.slice(k + 1) : null;
              if (n.classList.contains("valore")) {
                var a = parseFloat(String(n.textContent).replace(",", ".")), t = parseFloat(String(val).replace(",", "."));
                var st = n.closest(".stepper"), bb = st ? st.querySelectorAll("button") : [];
                if (!isNaN(a) && !isNaN(t) && a !== t && bb.length >= 2) { var tasto = t < a ? bb[0] : bb[bb.length - 1]; if (!tasto.disabled && (puo(i, j) || clic < 30)) { tasto.click(); clic++; fatto = true; } }
              } else if (n.tagName === "SELECT" || (n.tagName === "INPUT" && n.type !== "checkbox" && n.type !== "radio")) {
                if (val != null && n.value !== val && puo(i, j)) { n.value = val; n.dispatchEvent(new Event("input", { bubbles: true })); n.dispatchEvent(new Event("change", { bubbles: true })); clic++; fatto = true; }
              } else if (n.tagName === "INPUT") {
                if (n.checked !== !!(b & 8) && puo(i, j)) { n.click(); clic++; fatto = true; }
              } else if ((n.classList.contains("modo-chip") || n.classList.contains("cat-chip")) && n.classList.contains("attiva") !== !!(b & 2) && !n.disabled && !(b & 1)) {
                if (((b & 2) || (jj >= S.length && n.classList.contains("cat-chip"))) && puo(i, j)) { n.click(); clic++; fatto = true; }
              }
            }
          }
          if (!fatto) break;
        }
      } catch (e) {}
      X.premo = false;
    });
  }
  function metti(box, o, X) {
    if (X) premi(box, o, X);
    var tutti = box.querySelectorAll("*");
    if (tutti.length === o.n && o.h === forma(tutti) && typeof o.f === "string" && o.f.length === o.n) {
      for (var i = 0; i < tutti.length; i++) {
        var n = tutti[i];
        if (n.classList.contains("pp-altre") || n.classList.contains("pp-altre-c")) { n.hidden = !!(parseInt(o.f.charAt(i), 32) & 1); continue; }   // (aperte o chiuse le decide chi guarda)
        bitMetti(n, parseInt(o.f.charAt(i), 32) || 0);
        if (o.t && o.t[i] != null && !n.firstElementChild && n.textContent !== String(o.t[i])) n.textContent = String(o.t[i]);
        if (o.v && o.v[i] != null && "value" in n) n.value = String(o.v[i]);
      }
      return;
    }
    // (le forme sono diverse) riquadro per riquadro, solo le scelte e i numeri
    var R = box.querySelectorAll(".pp-riq");
    (o.r || []).forEach(function (q, i) {
      var r = R[i]; if (!r || !q) return;
      r.hidden = !!q.h;
      var S = r.querySelectorAll(SCELTE); if (S.length !== (q.c || []).length) return;
      [].forEach.call(S, function (n, j) {
        var s = String(q.c[j]), k = s.indexOf("="), b = parseInt(k >= 0 ? s.slice(0, k) : s, 32) || 0, val = k >= 0 ? s.slice(k + 1) : null;
        bitMetti(n, b);
        if (val != null) { if (n.classList.contains("valore")) n.textContent = val; else if ("value" in n) n.value = val; }
      });
    });
  }

  // (chi ospita ha un telefono con l'app di prima, o il gioco non si disegna qui): la riga del riassunto, come prima
  function mostraTesto(X, SV) {
    var tx = SV && SV.regR; if (!tx) return;
    if (!X.testo) { X.testo = el("div", { class: "pp-riq sf-testo" }); X.box.insertBefore(X.testo, X.box.firstChild); }
    if (X.testo.textContent !== tx) X.testo.textContent = tx;
    X.regTit.hidden = false;
  }

  // ---- lo stile (sta qui: è tutto di questa saletta) ----
  function stile() {
    if (document.getElementById("sf-stile")) return;
    var st = document.createElement("style"); st.id = "sf-stile";
    st.textContent = [
      // via il palco grande, il riquadro «Sei dentro», le righe e i tasti vecchi delle regole, le reazioni
      ".schermata.sl-fila .sl-stanza, .schermata.sl-fila .sl-attesa, .schermata.sl-fila .sl-regole-riga, .schermata.sl-fila .sl-regole, .schermata.sl-fila .sl-faccine, .schermata.sl-fila .sl-att-reg{ display:none !important; }",
      ".schermata.sl-fila .sl-colori{ display:none !important; }",
      ".schermata.sl-fila.sf-colori-su .sl-colori:not([hidden]){ display:grid !important; margin:8px 0 2px; }",
      ".schermata.sl-fila > .contenuto{ display:flex; flex-direction:column; justify-content:flex-start !important; min-height:0; overflow:hidden; }",
      ".schermata.sl-fila > .contenuto::before{ flex:0 0 0 !important; margin:0 !important; }",
      ".schermata.sl-fila > .contenuto > *{ margin-top:0; }",
      ".schermata.sl-fila .sl-invito{ flex:none; }",
      ".schermata.sl-fila .sl-invito .sl-link{ min-height:44px; padding:8px 14px; font-size:.95rem; }",
      // la fila
      ".oro .sf-gente{ position:relative; flex:none; margin:2px 0 4px; }",
      ".oro .sf-gente > .etichetta{ display:flex; align-items:center; gap:6px; margin:0 0 7px; padding:0 2px; font-size:.66rem; letter-spacing:.14em; line-height:1.25; }",
      ".oro .sf-gente .sf-quanti{ color:var(--o-testo); }",
      ".oro .sf-gente .sf-destra{ margin-left:auto; letter-spacing:.04em; text-transform:none; font-size:.74rem; font-weight:600; color:var(--o-tenue); }",
      ".oro .sf-gente .sl-guardano{ position:static; margin:0 0 0 6px; letter-spacing:.04em; text-transform:none; font-size:.74rem; }",
      ".oro .sf-gente .sf-rec{ display:flex; align-items:center; gap:4px; min-width:0; flex:0 1 auto; margin-left:auto; white-space:nowrap; overflow:hidden; letter-spacing:0; text-transform:none; font-size:.76rem; font-weight:700; color:var(--o-oro-testo); }",
      ".oro .sf-gente .sf-rec[hidden]{ display:none; }",
      ".oro .sf-gente .sf-rec > span:last-child{ min-width:0; overflow:hidden; text-overflow:ellipsis; }",
      ".oro .sf-gente .sf-rec .sf-segno{ width:14px; height:14px; }",
      ".oro .sf-gente .sf-destra:empty{ display:none; }",
      ".oro .sf-gente .sf-rec:not([hidden]) ~ .sf-destra:not(:empty){ margin-left:8px; }",
      ".oro .sf-gente .sf-quanti, .oro .sf-gente .sf-destra, .oro .sf-gente > .etichetta > span:first-child{ flex:none; white-space:nowrap; }",
      ".oro .sf-gente .sl-nota{ margin:6px 2px 0; position:static; text-align:left; }",
      ".oro .sf-fila .sl-nota.accanto{ margin:0 0 0 6px; padding:0; height:44px; display:flex; align-items:center; font-size:.82rem; line-height:1.25; }",
      // «🔎 Trova la partita» (Mini Asta, in 2 o 3): una riga sola, la spiegazione accanto
      ".schermata.sl-fila .as-sal-trova{ flex-direction:row !important; align-items:center; gap:10px !important; margin:2px 0 !important; }",
      ".schermata.sl-fila .as-sal-trova .btn{ width:auto; flex:0 0 auto; min-height:42px; padding:6px 14px; font-size:.95rem; }",
      ".schermata.sl-fila .as-sal-trova small{ flex:1 1 0; min-width:0; text-align:left !important; line-height:1.25; }",
      // (le righe del gioco che ripetono le regole scritte qui sotto)
      ".schermata.sl-fila .sl-doppione, .schermata.sl-fila .sl-extra:not(:has(> :not(.sl-doppione))){ display:none !important; }",
      ".sf-fila{ display:grid; grid-template-columns:repeat(auto-fill, 52px); justify-content:space-between; gap:4px 2px; }",
      ".oro .sf-g, .oro .sf-piu{ position:relative; width:52px; display:flex; flex-direction:column; align-items:center; gap:3px; padding:2px 0 0; background:none; border:0; font:inherit; color:var(--o-testo); cursor:pointer; -webkit-tap-highlight-color:transparent; transition:opacity .25s, transform .25s; }",
      ".sf-fila.stretta{ gap:4px 0; }",
      ".oro .sf-fila.stretta .sf-g, .oro .sf-fila.stretta .sf-piu{ width:100%; }",
      ".oro .sf-fila.stretta .sf-g .sf-n{ max-width:100%; }",
      ".sf-g .pp-disco{ width:42px; height:42px; transition:opacity .25s, filter .25s; }",
      ".oro .sf-g .sf-n, .oro .sf-piu .sf-n{ max-width:54px; font-size:.66rem; font-weight:700; line-height:1.1; letter-spacing:-.03em; text-align:center; overflow-wrap:normal; word-break:normal; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; padding-bottom:3px; margin-bottom:-3px; color:var(--o-testo); }",   // (i 3 px in fondo: la coda di «y», «g» e «p» non si taglia, niente si sposta)
      ".oro .sf-g.tu .sf-n{ color:var(--o-oro-testo); }",
      ".sf-g .sf-cor{ position:absolute; top:-3px; left:3px; width:15px; height:15px; color:#ffd36b; }",
      ".sf-g .sf-sgn{ position:absolute; top:-3px; right:2px; font-size:.78rem; line-height:1; }",
      ".sf-g .sf-ok{ position:absolute; top:28px; right:3px; width:16px; height:16px; border-radius:50%; background:#2fd07a; color:#05210f; font-size:.62rem; font-weight:900; line-height:16px; text-align:center; box-shadow:0 0 0 2px #0c1024; transform:scale(0); transition:transform .18s; }",
      ".sf-g.pronto .sf-ok{ transform:scale(1); }",
      ".sf-g.forse .pp-disco, .sf-g.atteso .pp-disco{ opacity:.4; filter:grayscale(1); }",
      ".oro .sf-g.atteso .sf-n{ color:var(--o-tenue); }",
      ".sf-g .sf-grado{ position:absolute; top:27px; left:2px; margin:0; padding:0; font-size:0; line-height:0; }",
      ".sf-g .sf-grado > span{ display:none; }",
      ".sf-g .sf-grado > :first-child{ width:15px; height:15px; }",
      ".sf-g.entra, .sf-piu.entra{ animation:sf-entra .35s ease-out both; }",
      "@keyframes sf-entra{ from{ opacity:0; transform:translateY(6px) scale(.85); } }",
      ".sf-g.esce{ opacity:0; transform:scale(.8); }",
      ".oro .sf-g .sf-via{ position:absolute; top:-1px; right:3px; width:17px; height:17px; padding:3px; border-radius:50%; background:var(--o-carta-piena); color:var(--o-testo); box-shadow:0 0 0 1.5px rgba(255,255,255,.28); }",
      ".sf-g .sf-via svg{ stroke-width:3; }",
      ".oro .sf-piu-c{ width:40px; height:40px; margin:1px; display:flex; align-items:center; justify-content:center; border-radius:50%; box-sizing:border-box; font-size:1.25rem; line-height:0; color:var(--o-oro-testo); border:1.5px dashed rgba(255,79,134,.7); background:rgba(255,79,134,.08); }",
      ".oro .sf-piu .sf-n{ color:var(--o-tenue); }",
      ".oro .sf-menu{ position:absolute; z-index:5; width:220px; display:flex; gap:6px; padding:6px; border-radius:14px; background:var(--o-carta-piena); border:1px solid rgba(255,255,255,.12); box-shadow:0 12px 30px rgba(0,0,0,.55); }",
      ".oro .sf-menu .sl-menu-fuori{ flex:1; }",
      ".sf-segno{ display:inline-block; width:1em; height:1em; flex:none; }",
      ".sf-segno svg{ width:100%; height:100%; fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; display:block; }",
      // le regole
      ".oro .sf-reg{ flex:0 1 auto; min-height:0; overflow-y:auto; overflow-anchor:none; overscroll-behavior:contain; margin:0 -2px; padding:0 2px 6px; scrollbar-width:none; }",
      ".schermata.sl-fila > .contenuto > .sf-reg{ flex:0 1 auto; }",
      ".sf-reg::-webkit-scrollbar{ display:none; }",
      ".oro .sf-reg-tit{ display:flex; align-items:center; gap:6px; margin:4px 0 7px; padding:0 2px; font-size:.66rem; letter-spacing:.14em; line-height:1.25; font-weight:800; text-transform:uppercase; color:var(--o-tenue); }",
      ".oro .sf-reg-tit .sf-chi{ margin-left:auto; letter-spacing:.02em; text-transform:none; font-size:.74rem; font-weight:600; }",
      ".oro .sf-reg-tit .sf-chi .sf-segno{ width:15px; height:15px; margin-right:5px; vertical-align:-3px; }",
      ".oro .sf-reg-tit .sf-chi b{ color:var(--o-testo); }",
      ".oro .sf-sola .pp-riq{ pointer-events:none; }",
      ".oro .sf-sola .pp-altre-t, .oro .sf-sola details > summary{ pointer-events:auto; }",
      // (solo da guardare: quello scelto è una targhetta piena e ferma, il resto scritte spente senza bordo; niente tasti né caselle da scrivere)
      ".oro .sf-copia .pp-riq .modo-chip, .oro .sf-copia .pp-riq .cat-chip{ box-shadow:none !important; cursor:default; }",
      ".oro .sf-copia .pp-riq .modo-chip:not(.attiva), .oro .sf-copia .pp-riq .cat-chip:not(.attiva){ opacity:.42; background:transparent !important; border-color:transparent !important; }",
      ".oro .sf-copia .pp-riq .modo-chip.attiva, .oro .sf-copia .pp-riq .cat-chip.attiva{ border-color:transparent !important; background:rgba(255,79,134,.2) !important; }",
      ".sf-copia .im-tema-f, .sf-copia .im-tema-b .ci, .sf-copia .link-avviso, .sf-copia input[type=range], .sf-copia .tl-vinci-tt, .sf-copia textarea, .sf-copia input[type=text], .sf-copia button:not(.modo-chip):not(.cat-chip):not(.pp-altre-t):not([aria-pressed]):not(.stepper button){ display:none !important; }",
      ".oro .sf-sola .stepper button, .oro .sf-sola .pp-tutte{ visibility:hidden; }",
      ".oro .sf-sola select, .oro .sf-sola input{ pointer-events:none; }",
      ".oro .sf-testo{ font-size:.92rem; line-height:1.35; color:var(--o-testo); }",
      ".oro .pp-riq.sf-acceso{ animation:sf-luce 1.6s ease-out; }",
      "@keyframes sf-luce{ 0%{ box-shadow:inset 0 0 0 1.5px rgba(255,79,134,.95), 0 0 22px -4px rgba(224,34,90,.8); transform:scale(1.012); } 100%{ box-shadow:inset 0 1px 0 rgba(255,255,255,.07); transform:none; } }",
      // in fondo
      ".oro .sf-attesa{ margin:0 0 8px; text-align:center; font-size:.86rem; font-weight:600; line-height:1.3; color:var(--o-tenue); }",
      ".oro .sf-attesa b{ color:var(--o-testo); font-weight:800; }"
    ].join("\n");
    document.head.appendChild(st);
  }
  function montaConStile(U, g, api) { stile(); monta(U, g, api); }

  cuore.salFila = { si: si, monta: montaConStile, foto: foto };
})();
