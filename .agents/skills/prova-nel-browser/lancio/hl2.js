// 🚀 LA SCHERMATA DI LANCIO, RIPROVA PRIMA DI ACCENDERLA (22 dic 2026): dopo il 17 dic sono arrivati l'ospite (v648), «Trova la
// partita», la Classifica a sezioni e i nomi nuovi. Tutto con w.__lancio = true, mai account veri.
// hl2  (W.__pfOpz.misure = [[412,915],[360,640]]) per ogni misura: ospite nuovo (ingresso, prima schermata, «in arrivo» chiuso e
//      aperto, Trofei, Classifica) e un profilo finto normale; a 412 anche: il link dei video (#trova&da=tiktok), il link di una
//      saletta «in arrivo» da ospite nuovo, la Sala (Scegli un gioco, Torneo, Scegliamo insieme) e la Sala del proprietario che lancia
//      un gioco «in arrivo» (cosa vede chi lo segue: SOLO si guarda, non si cambia). Foto con W.scatta (foto.js).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T;
  if (!W.scatta) W.scatta = async function () {};
  var DIECI = ["astafanta","quiz","impostore","prezzo","ruota","scarabocchio","timeline","balla","ordine","memata","scopa","scopa2v2","scopone","blackjack"];
  var esiti = [];
  function ok(c, msg) { esiti.push((c ? "OK " : "NO ") + msg); console.log("[pf] " + (c ? "OK " : "NO ") + msg); }
  function nota(msg) { esiti.push("·· " + msg); console.log("[pf] ·· " + msg); }
  function vis(e) { if (!e || !e.getClientRects().length) return false; var w = e.ownerDocument.defaultView, cs = w.getComputedStyle(e); return cs.visibility !== "hidden" && cs.display !== "none" && +cs.opacity > 0.05; }
  function tessere(w) { var g = w.document.querySelector(".home .griglia-giochi:not(.arrivo-griglia)"); return g ? [].filter.call(g.querySelectorAll(".tessera[data-gioco]"), vis).map(function (t) { return t.getAttribute("data-gioco"); }) : []; }
  function misura(nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { var w = f.contentWindow; void w.document.documentElement.offsetHeight; w.dispatchEvent(new w.Event("resize")); } catch (e) {}
  }
  function scorriA(w, el, dove) { var r = el.getBoundingClientRect(), sc = el.closest(".schermata"), s = w.document.scrollingElement; var box = sc && sc.scrollHeight > sc.clientHeight + 2 ? sc : s; box.scrollTop += r.top - (dove || 60); }
  function suCima(w) { var sc = w.document.querySelector(".schermata.home"); if (sc) sc.scrollTop = 0; w.document.scrollingElement.scrollTop = 0; }
  // titoli tagliati o scritte uscite dalla tessera
  function tagliati(w, sel) {
    return [].filter.call(w.document.querySelectorAll(sel), vis).filter(function (h) { return h.scrollWidth > h.clientWidth + 1 || h.scrollHeight > h.clientHeight + 2; }).map(function (h) { return h.textContent.trim(); });
  }
  function nomiInArrivo(w) { var C = w.SGCuore; return [].map.call(w.document.querySelectorAll(".arrivo-griglia .tessera[data-arrivo]"), function (t) { var g = C.giocoDa(t.getAttribute("data-arrivo")); return g ? g.nome : t.getAttribute("data-arrivo"); }); }
  function pill(w) { return [].map.call(w.document.querySelectorAll(".sg-pillola"), function (p) { return p.textContent.trim(); }).join(" | "); }
  function menu(w, re) { return [].find.call(w.document.querySelectorAll("nav button, .menu-sotto button"), function (b) { return re.test(b.textContent || ""); }); }
  async function ospite(nome, L, Al, x, opz) {
    var w = await W.apriTel(nome, Object.assign({ x: x, profilo: false, prima: function (ww) { ww.__lancio = true; } }, opz || {}));
    misura(nome, L, Al, x);
    if (!await W.aspetta(function () { return w.document.querySelector(".bp-gioca"); }, 10000)) ok(false, nome + ": niente «Come ti chiami?» («" + T(w).slice(0, 80) + "»)");
    return w;
  }

  COPIONE.aggiungi("hl2", { nome: "Schermata di lancio: riprova da ospite nuovo e da profilo (412 e 360)", fai: async function () {
    esiti.length = 0;
    var mis = (W.__pfOpz && W.__pfOpz.misure) || [[412, 915], [360, 640]];
    for (var m = 0; m < mis.length; m++) {
      var L = mis[m][0], Al = mis[m][1], tag = L + "x" + Al, x0 = m * 900;
      // 1) ospite nuovo: ingresso → prima schermata
      var G = await ospite("Osp" + L, L, Al, x0);
      await W.dorme(600); await W.scatta("Osp" + L, tag + "-01-ingresso");
      W.clicca(G, /Gioca/, ".bp-gioca");
      if (!await W.aspetta(function () { return tessere(G).length; }, 8000)) { ok(false, tag + " ospite: la prima schermata non arriva"); continue; }
      await W.dorme(1500); suCima(G);
      var t = tessere(G);
      ok(t.join() === DIECI.join(), tag + " ospite: i 14 in ordine (" + t.join(",") + ")");
      var ten = [].map.call(G.document.querySelectorAll(".home .tess-etich.tendenza"), function (e) { return e.closest(".tessera").getAttribute("data-gioco"); });
      var nov = [].map.call(G.document.querySelectorAll(".home .griglia-giochi:not(.arrivo-griglia) .tess-etich.novita"), function (e) { return e.closest(".tessera").getAttribute("data-gioco"); });
      ok(ten.join() === "astafanta,quiz,impostore", tag + " ospite: 🔥 Di tendenza su " + ten.join());
      ok(nov.slice().sort().join() === "memata,ordine", tag + " ospite: ✨ Novità su " + nov.join());
      var tg = tagliati(G, ".home .griglia-giochi .tessera h2").concat(tagliati(G, ".home .tess-etich"));
      ok(!tg.length, tag + " ospite: niente scritte tagliate" + (tg.length ? " (" + tg.join(" / ") + ")" : ""));
      var h2 = [].filter.call(G.document.querySelectorAll(".home .griglia-giochi .tessera h2"), vis).map(function (h) { return parseFloat(G.getComputedStyle(h).fontSize); });
      nota(tag + " ospite: titoli delle tessere da " + Math.min.apply(null, h2) + " a " + Math.max.apply(null, h2) + " px");
      await W.scatta("Osp" + L, tag + "-02-home-ospite");
      var sez = G.document.querySelector(".home-arrivo"), gr = sez && sez.querySelector(".arrivo-griglia");
      ok(sez && gr && gr.hidden, tag + " ospite: «🔜 Altri giochi in arrivo» c'è ed è chiusa");
      if (sez) {
        scorriA(G, sez, Al * 0.5); await W.dorme(300); await W.scatta("Osp" + L, tag + "-03-in-arrivo-chiusa");
        sez.querySelector(".arrivo-apri").click(); await W.dorme(500); scorriA(G, sez, 70); await W.dorme(300);
        await W.scatta("Osp" + L, tag + "-04-in-arrivo-aperta");
        nota(tag + " in arrivo: " + nomiInArrivo(G).join(", "));
        var ta = gr.querySelector(".tessera"); ta.click(); await W.dorme(500);
        ok(!G.document.querySelector(".modo-grande") && G.document.querySelector(".home-arrivo"), tag + " ospite: tocco su un gioco in arrivo = nessun gioco aperto");
        await W.scatta("Osp" + L, tag + "-05-in-arrivo-toccata");
      }
      // Trofei e Classifica dal menu sotto
      var bT = (menu(G, /Classifica/).click(), await W.dorme(500), G.document.querySelector(".cl-miei")); if (bT) { bT.click(); await W.dorme(1500); await W.scatta("Osp" + L, tag + "-06-trofei");
        var testoT = T(G), fuori = nomiInArrivo(G); nota(tag + " Trofei (ospite): «" + testoT.slice(0, 140) + "»"); } else ok(false, tag + ": niente «I tuoi trofei» nella Classifica");
      var bC = menu(G, /Classifica/); if (bC) { bC.click(); await W.dorme(2000); await W.scatta("Osp" + L, tag + "-07-classifica");
        nota(tag + " Classifica (ospite): «" + T(G).slice(0, 160) + "»"); } else ok(false, tag + ": niente «Classifica» nel menu");
      var bG = menu(G, /Giochi/); if (bG) { bG.click(); await W.dorme(800); }
      ok(tessere(G).join() === DIECI.join(), tag + " ospite: tornando da Trofei e Classifica la home è la stessa");
      // 2) un profilo finto normale
      var P = await W.apriTel("Prof" + L, { x: x0 + L + 20, prima: function (ww) { ww.__lancio = true; } }); misura("Prof" + L, L, Al, x0 + L + 20);
      await W.aspetta(function () { return tessere(P).length; }, 8000); await W.dorme(1200); suCima(P);
      ok(tessere(P).join() === DIECI.join(), tag + " profilo: i 14 in ordine");
      await W.scatta("Prof" + L, tag + "-08-home-profilo");
      var bT2 = (menu(P, /Classifica/).click(), await W.dorme(500), P.document.querySelector(".cl-miei")); if (bT2) { bT2.click(); await W.dorme(1500); await W.scatta("Prof" + L, tag + "-09-trofei-profilo");
        var ids = [].map.call(P.document.querySelectorAll("[data-gioco]"), function (e) { return e.getAttribute("data-gioco"); }).filter(function (v, i, a) { return a.indexOf(v) === i; });
        var fuoriT = ids.filter(function (id) { return DIECI.indexOf(id) < 0; });
        nota(tag + " Trofei (profilo): giochi " + (ids.length ? ids.join(",") : "(nessun data-gioco: «" + T(P).slice(0, 160) + "»)"));
        if (ids.length) ok(!fuoriT.length, tag + " Trofei: solo i giochi in vista" + (fuoriT.length ? " (fuori: " + fuoriT.join(",") + ")" : "")); }
      var bC2 = menu(P, /Classifica/); if (bC2) { bC2.click(); await W.dorme(2000); await W.scatta("Prof" + L, tag + "-10-classifica-profilo"); nota(tag + " Classifica (profilo): «" + T(P).slice(0, 160) + "»"); }
      var e1 = W.erroriTel ? W.erroriTel() : []; if (e1.length) ok(false, tag + ": errori " + e1.slice(0, 3).join(" / "));
    }
    // 3) a 412: il link dei video da ospite nuovo
    var V = await ospite("Video", 412, 915, 1900, { hash: "trova", cerca: "da=tiktok" });
    await W.dorme(500); await W.scatta("Video", "412-11-video-ingresso");
    W.clicca(V, /Gioca/, ".bp-gioca");
    var cg = await W.aspetta(function () { var p = V.document.querySelector(".primo"); return /Come giocate/.test(T(V)) && p && /Trova la partita/.test(p.textContent) && p; }, 8000);
    ok(!!cg, "link dei video: «Come giocate?» della Mini Asta con «🔎 Trova la partita» in lampone (" + T(V).slice(0, 80) + ")");
    await W.dorme(600); await W.scatta("Video", "412-12-video-come-giocate");
    if (cg) { cg.click(); var dentro = await W.aspetta(function () { return /Trova la partita|Si parte tra|Cerco/.test(T(V)) && !/Come giocate/.test(T(V)); }, 8000);
      ok(!!dentro, "link dei video: dentro «Trova la partita» («" + T(V).slice(0, 80) + "»)"); await W.dorme(1500); await W.scatta("Video", "412-13-video-trova"); }
    // 4) a 412: il link della saletta di un gioco «in arrivo» da ospite nuovo
    var K = await ospite("Link", 412, 915, 2350, { hash: "gioco=poker&stanza=ABCD" });
    await W.dorme(500); nota("link saletta Poker, ingresso: «" + T(K).slice(0, 160) + "»"); await W.scatta("Link", "412-14-link-arrivo-ingresso");
    W.clicca(K, /Gioca/, ".bp-gioca"); await W.dorme(2000);
    nota("link saletta Poker, dopo «Gioca»: " + (K.document.querySelector(".home-arrivo") ? "prima schermata" : "«" + T(K).slice(0, 100) + "»") + " · pillola «" + pill(K) + "»");
    ok(!!K.document.querySelector(".home-arrivo") && /in arrivo/.test(pill(K)), "link saletta Poker da ospite: prima schermata con «… è in arrivo»");
    await W.scatta("Link", "412-15-link-arrivo-dopo");
    // 5) a 412: la Sala (Scegli un gioco, Torneo, Scegliamo insieme) di un profilo finto
    var S = await W.apriTel("Sala", { x: 2800, salaSempre: true, prima: function (ww) { ww.__lancio = true; } }); misura("Sala", 412, 915, 2800);
    await W.aspetta(function () { return tessere(S).length; }, 8000);
    try { await A.apriSalaNuova("Sala"); } catch (e) { ok(false, "Sala: " + e.message); }
    await W.dorme(800); await W.scatta("Sala", "412-16-sala");
    var bv = [].find.call(S.document.querySelectorAll(".sl-interruttore"), function (l) { return /Scegliamo insieme/.test(l.textContent); });
    nota("Sala: «🗳️ Scegliamo insieme» " + (bv ? "c'è" : "non si vede qui"));
    if (W.clicca(S, /Scegli (un|il primo) gioco|Prossimo gioco/)) {
      await W.dorme(1000);
      var sl = [].filter.call(S.document.querySelectorAll(".tessera[data-gioco]"), vis).map(function (x) { return x.getAttribute("data-gioco"); });
      ok(sl.length && sl.every(function (id) { return DIECI.indexOf(id) >= 0; }), "Sala «Scegli un gioco»: solo i giochi in vista (" + sl.join(",") + ")");
      await W.scatta("Sala", "412-17-sala-scegli");
      var bTo = [].find.call(S.document.querySelectorAll("button"), function (b) { return /Torneo/.test(b.textContent || "") && vis(b); });
      if (bTo) { bTo.click(); await W.dorme(1200); var tor = [].filter.call(S.document.querySelectorAll(".tessera[data-gioco]"), vis).map(function (x) { return x.getAttribute("data-gioco"); });
        nota("Torneo: " + T(S).slice(0, 100)); ok(tor.every(function (id) { return DIECI.indexOf(id) >= 0; }), "Torneo: solo i giochi in vista (" + tor.join(",") + ")"); await W.scatta("Sala", "412-18-torneo"); }
      else nota("Torneo: nessun tasto «Torneo» nella scelta del gioco");
    } else ok(false, "Sala: niente «Scegli un gioco»");
    // 6) a 412: la Sala del proprietario (finto) lancia un gioco «in arrivo»: cosa vede un amico ospite che lo segue
    var Pp = await W.apriTel("Pap", { x: 3250, salaSempre: true, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" }, prima: function (ww) { ww.__lancio = true; } }); misura("Pap", 412, 915, 3250);
    await W.aspetta(function () { return tessere(Pp).length; }, 8000); await W.dorme(800);
    ok(!Pp.document.querySelector(".home-arrivo") && tessere(Pp).length > 20, "proprietario finto: tutti i giochi (" + tessere(Pp).length + "), niente «in arrivo»");
    await W.scatta("Pap", "412-19-home-proprietario");
    var codS = null; try { await A.apriSalaNuova("Pap"); codS = A.codiceSala(); } catch (e) { ok(false, "Sala del proprietario: " + e.message); }
    if (codS) {
      var Am = await ospite("Amico", 412, 915, 3700, { hash: "sala=" + codS });
      W.clicca(Am, /Gioca/, ".bp-gioca");
      await W.aspetta(function () { return Am.document.querySelector(".saletta-schermo"); }, 8000); await W.dorme(1200);
      var lanciato = null; try { lanciato = await A.lanciaDallaSala("Pap", codS, "Tris"); } catch (e) { nota("il proprietario lancia Tris: " + e.message); }
      await W.dorme(3000);
      nota("Sala del proprietario che lancia Tris (in arrivo): il proprietario è in «" + T(Pp).slice(0, 80) + "»; l'amico ospite vede «" + T(Am).slice(0, 140) + "» · pillola «" + pill(Am) + "»");
      await W.scatta("Pap", "412-20-pap-lancia-arrivo"); await W.scatta("Amico", "412-21-amico-segue-arrivo");
    }
    var nNo = esiti.filter(function (e) { return /^NO/.test(e); }).length;
    W.__hl2 = esiti.slice();
    if (nNo) A.no(nNo + " NO:\n" + esiti.join("\n"));
    return esiti.join("\n");
  } });
  // hl2b: la Sala del proprietario (finto) lancia un gioco «in arrivo»: cosa vede un amico ospite che lo segue (ad acceso e, per
  //       confronto, a spento). Si guarda e basta.
  COPIONE.aggiungi("hl2b", { nome: "Schermata di lancio: la Sala del proprietario lancia un gioco «in arrivo»", fai: async function () {
    esiti.length = 0;
    var giri = [[true, "acceso"], [false, "spento"]];
    for (var i = 0; i < giri.length; i++) {
      var acc = giri[i][0], tg = giri[i][1], xp = i * 900;
      var Pp = await W.apriTel("Pap" + i, { x: xp, salaSempre: true, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" }, prima: function (ww) { ww.__lancio = acc; } }); misura("Pap" + i, 412, 915, xp);
      await W.aspetta(function () { return tessere(Pp).length; }, 8000); await W.dorme(600);
      await A.apriSalaNuova("Pap" + i); var cod = A.codiceSaletta(Pp) || A.codiceTestata(Pp);
      var Am = await ospite("Amico" + i, 412, 915, xp + 430, { hash: "sala=" + cod, prima: function (ww) { ww.__lancio = acc; } });
      W.clicca(Am, /Gioca/, ".bp-gioca");
      var dent = await W.aspetta(function () { return Am.document.querySelector(".saletta-schermo") && A.codiceSaletta(Am) === cod; }, 8000);
      ok(!!dent, tg + ": l'amico ospite entra nella Sala " + cod + " del proprietario («" + T(Am).slice(0, 60) + "»)");
      await W.dorme(1500);
      try { await A.lanciaDallaSala("Pap" + i, cod, "Tris"); } catch (e) { nota(tg + ": il proprietario lancia Tris: " + e.message); }
      await W.dorme(6000);
      var dove = Am.document.querySelector(".saletta-schermo") ? (A.codiceSaletta(Am) === cod ? "ancora nella Sala" : "nella saletta del gioco " + A.codiceSaletta(Am)) : "altrove";
      nota(tg + ": il proprietario lancia Tris → proprietario «" + T(Pp).slice(0, 50) + "»; l'amico ospite è " + dove + ": «" + T(Am).slice(0, 120) + "» · pillola «" + pill(Am) + "»");
      await W.scatta("Pap" + i, "412-20-" + tg + "-pap-lancia-tris"); await W.scatta("Amico" + i, "412-21-" + tg + "-amico-segue-tris");
    }
    W.__hl2 = esiti.slice();
    if (esiti.some(function (e) { return /^NO/.test(e); })) A.no(esiti.join("\n"));
    return esiti.join("\n");
  } });
  // mt1 (22 dic 2026, 🔤 le maiuscole nei titoli): a 360x640 La Linea del Tempo, Indovina il Prezzo e Una Parola Sola si leggono interi
  //      sulla tessera (ospite col lancio acceso: Una Parola Sola è tra gli «in arrivo») e nella home del proprietario (tutti in vista)
  COPIONE.aggiungi("mt1", { nome: "Maiuscole nei titoli: i nomi nuovi interi sulla tessera a 360", fai: async function () {
    esiti.length = 0;
    var NOMI = { timeline: "La Linea del Tempo", prezzo: "Indovina il Prezzo", unaparola: "Una Parola Sola" };
    function guarda(w, chi) {
      Object.keys(NOMI).forEach(function (id) {
        var t = w.document.querySelector('.tessera[data-gioco="' + id + '"], .tessera[data-arrivo="' + id + '"]'), h = t && t.querySelector("h2");
        if (!h) return ok(false, chi + ": niente tessera di " + NOMI[id]);
        var lh = parseFloat(w.getComputedStyle(h).lineHeight) || parseFloat(w.getComputedStyle(h).fontSize) * 1.2, righe = Math.round(h.getBoundingClientRect().height / lh);
        var r = w.document.createRange(); r.selectNodeContents(h); var pezzi = [].map.call(r.getClientRects(), function (x) { return Math.round(x.top); }).filter(function (v, i, a) { return a.indexOf(v) === i; });
        ok(h.textContent.trim() === NOMI[id] && h.scrollWidth <= h.clientWidth + 1 && h.scrollHeight <= h.clientHeight + 2 && righe <= 2 && h.getBoundingClientRect().right <= t.getBoundingClientRect().right,
          chi + ": «" + h.textContent.trim() + "» intero, " + righe + " righe");
      });
    }
    var G = await ospite("Osp", 360, 640, 0);
    W.clicca(G, /Gioca/, ".bp-gioca"); await W.aspetta(function () { return tessere(G).length; }, 8000); await W.dorme(1200);
    var sez = G.document.querySelector(".home-arrivo"); if (sez) { sez.querySelector(".arrivo-apri").click(); await W.dorme(500); }
    guarda(G, "ospite");
    var tl = G.document.querySelector('.tessera[data-gioco="timeline"]'); scorriA(G, tl, 200); await W.dorme(300); await W.scatta("Osp", "mt-360-linea-prezzo");
    var up = G.document.querySelector('.tessera[data-arrivo="unaparola"]'); if (up) { scorriA(G, up, 200); await W.dorme(300); await W.scatta("Osp", "mt-360-una-parola"); }
    var P = await W.apriTel("Pap", { x: 400, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } }); misura("Pap", 360, 640, 400);
    await W.aspetta(function () { return tessere(P).length; }, 8000); await W.dorme(1200);
    guarda(P, "proprietario");
    var u2 = P.document.querySelector('.tessera[data-gioco="unaparola"]'); if (u2) { scorriA(P, u2, 200); await W.dorme(300); await W.scatta("Pap", "mt-360-proprietario-una-parola"); }
    if (esiti.some(function (e) { return /^NO/.test(e); })) A.no(esiti.join("\n"));
    return esiti.join(" · ");
  } });
  // et1 (22 dic 2026, le etichette più piccole sulle tessere): la home degli ospiti (lancio acceso) e del proprietario a 412 e 360, in cima.
  //      W.__pfOpz = { tag: "prima"|"dopo"|"senza-cat", senzaCat: true = le etichette di categoria tolte (solo per la foto) }
  COPIONE.aggiungi("et1", { nome: "Etichette sulle tessere: foto della home a 412 e 360", fai: async function () {
    var o = W.__pfOpz || {}, tag = o.tag || "foto", mis = [[412, 915], [360, 640]], misure = [];
    for (var i = 0; i < mis.length; i++) {
      var L = mis[i][0], Al = mis[i][1];
      var G = await ospite("Osp" + L, L, Al, i * 900);
      W.clicca(G, /Gioca/, ".bp-gioca"); await W.aspetta(function () { return tessere(G).length; }, 8000);
      var P = await W.apriTel("Pap" + L, { x: i * 900 + L + 20, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } }); misura("Pap" + L, L, Al, i * 900 + L + 20);
      await W.aspetta(function () { return tessere(P).length; }, 8000);
      [G, P].forEach(function (w) { var st = w.document.createElement("style"); st.textContent = ".sg-pillola{display:none!important}" + (o.senzaCat ? ".tessera[data-cat]::after{display:none!important}" : ""); w.document.head.appendChild(st); });
      await W.dorme(1500); suCima(G); suCima(P); await W.dorme(300);
      var e = G.document.querySelector(".home .tess-etich"), c = P.document.querySelector(".home .tessera[data-cat]");
      if (e) { var r = e.getBoundingClientRect(); misure.push(L + " etichetta " + Math.round(r.width) + "x" + Math.round(r.height) + " " + G.getComputedStyle(e).fontSize); }
      if (c) { var cs = P.getComputedStyle(c, "::after"); misure.push(L + " categoria " + cs.fontSize + " alta " + cs.height); }
      await W.scatta("Osp" + L, "et-" + tag + "-ospite-" + L); await W.scatta("Pap" + L, "et-" + tag + "-proprietario-" + L);
    }
    return misure.join(" · ");
  } });
  // et2 (22 dic 2026, il Cervello: «Revel House» su una riga sola anche a 360 e 320 col tasto «Installa l'app»): ospite e profilo,
  //      con e senza il tasto, a 320, 360 e 412. W.__pfOpz = { tag: "prima"|"dopo" }. Esito: righe del titolo, scorrimento di lato.
  COPIONE.aggiungi("et2", { nome: "La testata della home: «Revel House» su una riga a 320, 360 e 412", fai: async function () {
    var o = W.__pfOpz || {}, tag = o.tag || "foto", righe = [], tutto = true, n = 0;
    var mis = [[320, 640], [360, 640], [412, 915]];
    for (var i = 0; i < mis.length; i++) for (var chi = 0; chi < 2; chi++) for (var ins = 0; ins < 2; ins++) {
      var L = mis[i][0], Al = mis[i][1], nome = (chi ? "Pro" : "Osp") + L + (ins ? "i" : "a"), x = (n++ % 4) * 430;
      var app = !ins, prima = function (ww) { ww.__lancio = true; if (app) { var mm = ww.matchMedia.bind(ww); ww.matchMedia = function (q) { return /standalone/.test(q) ? { matches: true, addListener: function () {}, addEventListener: function () {} } : mm(q); }; } };
      var w;
      if (chi) { w = await W.apriTel(nome, { x: x, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" }, prima: prima }); misura(nome, L, Al, x); }
      else { w = await W.apriTel(nome, { x: x, profilo: false, prima: prima }); misura(nome, L, Al, x); await W.aspetta(function () { return w.document.querySelector(".bp-gioca"); }, 10000); W.clicca(w, /Gioca/, ".bp-gioca"); }
      await W.aspetta(function () { return w.document.querySelector(".home .home-titolo"); }, 10000); await W.dorme(900); suCima(w);
      var d = w.document, h = d.querySelector(".home .home-titolo"), b = d.querySelector(".home .ms-installa"), hero = d.querySelector(".home .home-hero");
      var lh = parseFloat(w.getComputedStyle(h).lineHeight) || parseFloat(w.getComputedStyle(h).fontSize) * 1.05, r = h.getBoundingClientRect();
      var nr = Math.round(r.height / lh), lato = d.scrollingElement.scrollWidth > w.innerWidth + 1 || hero.scrollWidth > hero.clientWidth + 11;   // (i segni dei social sporgono di 10 px nel margine, allineati alle tessere)
      var sopra = b && b.getBoundingClientRect().left < r.right - 1 && b.getBoundingClientRect().top < r.bottom - 1;   // (dal 28 dic 2026 sul telefono il tasto sta sotto)
      var buono = nr === 1 && !lato && !sopra && (ins ? !!b : !b);
      if (!buono) tutto = false;
      righe.push(nome + ": " + nr + " riga/e, titolo " + w.getComputedStyle(h).fontSize + (b ? ", tasto " + Math.round(b.getBoundingClientRect().width) + "px " + w.getComputedStyle(b).fontSize : ", senza tasto") + (lato ? ", SCORRE DI LATO" : "") + (sopra ? ", SI TOCCANO" : "") + (buono ? "" : " ✗"));
      await W.scatta(nome, "tt-" + tag + "-" + (chi ? "profilo" : "ospite") + "-" + L + (ins ? "-installa" : "-app"));
      var fr = document.getElementById("tel-" + nome); if (fr) fr.remove();
    }
    if (tag === "dopo") ok(tutto, righe.join(" · ")); else nota(righe.join(" · "));
    return righe.join(" · ");
  } });
})();
