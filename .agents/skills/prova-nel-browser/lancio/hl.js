// 🚀 LA PRIMA SCHERMATA PER IL LANCIO (17 dic 2026): prove e foto con l'interruttore spento e acceso (w.__lancio).
// W.__pfOpz = { misure: [[360,640],[412,915],[1366,768]], solo: "foto"|"prove" }
(function () {
  "use strict";
  var W = window;
  function no(p) { throw new Error("NO: " + p); }
  if (!W.scatta) W.scatta = async function () {};
  W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { var w = f.contentWindow; void w.document.documentElement.offsetHeight; w.dispatchEvent(new w.Event("resize")); } catch (e) {}
  };
  var DIECI = ["astafanta","quiz","impostore","prezzo","ruota","scarabocchio","timeline","balla","ordine","memata","scopa","scopa2v2","scopone","blackjack"];
  var NASCOSTI = ["garapesca","navale","pendolo","taboo","tombola","tabellone","rime"];
  function log(x) { (W.__pfLog = W.__pfLog || []).push(x); console.log("[pf] " + (typeof x === "string" ? x : JSON.stringify(x))); }
  function vis(e) { if (!e || !e.getClientRects().length) return false; var w = e.ownerDocument.defaultView, cs = w.getComputedStyle(e); return cs.visibility !== "hidden" && cs.display !== "none" && +cs.opacity > 0.05; }
  function tessereHome(w) { var g = w.document.querySelector(".griglia-giochi:not(.arrivo-griglia)"); return g ? [].filter.call(g.querySelectorAll(".tessera[data-gioco]"), vis).map(function (t) { return t.getAttribute("data-gioco"); }) : []; }
  async function tel(nome, lancio, L, A, x, opz) {
    opz = Object.assign({ x: x || 0, prima: function (w) { w.__lancio = lancio; } }, opz || {});
    var w = await W.apriTel(nome, opz);
    W.misuraTel(nome, L, A, x || 0);
    if (!await W.aspetta(function () { return w.document.querySelector(".griglia-giochi .tessera"); }, 8000)) no(nome + ": la prima schermata non arriva");
    await W.dorme(700);
    return w;
  }
  function scorriA(w, el, dove) { var r = el.getBoundingClientRect(), s = w.document.scrollingElement; var sc = el.closest(".schermata"); var box = sc && sc.scrollHeight > sc.clientHeight + 2 ? sc : s; box.scrollTop += r.top - (dove || 60); }

  COPIONE.aggiungi("hlfoto", { nome: "Prima schermata del lancio: le foto", fai: async function () {
    var o = W.__pfOpz || {}, mis = o.misure || [[360, 640], [412, 915], [1366, 768]];
    for (var i = 0; i < mis.length; i++) {
      var L = mis[i][0], A = mis[i][1], tag = L + "x" + A;
      var ws = await tel("Spento", false, L, A, 0);
      var wa = await tel("Acceso", true, L, A, L + 20);
      await W.scatta("Spento", "prima-" + tag); await W.scatta("Acceso", "dopo-" + tag);
      // la sezione chiusa, poi aperta, poi una tessera «in arrivo» toccata
    var sez = wa.document.querySelector(".home-arrivo"); if (!sez) no("acceso: niente sezione «in arrivo» a " + tag);
      scorriA(wa, sez, A * 0.55); await W.dorme(300); await W.scatta("Acceso", "sezione-chiusa-" + tag);
      sez.querySelector(".arrivo-apri").click(); await W.dorme(500);
      scorriA(wa, sez, 70); await W.dorme(300); await W.scatta("Acceso", "sezione-aperta-" + tag);
      var t = sez.querySelector(".tessera.in-arrivo"); t.click(); await W.dorme(350); await W.scatta("Acceso", "arrivo-toccata-" + tag);
      // le etichette da vicino (solo sul telefono piccolo: la prima fila)
      if (i === 0) { var g0 = wa.document.querySelector(".griglia-giochi .tessera"); scorriA(wa, g0, 10); await W.dorme(300); var r = g0.getBoundingClientRect(), r2 = wa.document.querySelectorAll(".griglia-giochi .tessera")[1].getBoundingClientRect(); await W.scatta("Acceso", "etichette-vicino", { x: 0, y: Math.max(0, r.top - 6), width: L, height: r.height + 12 }); 
        var ord = [].filter.call(wa.document.querySelectorAll(".tessera[data-gioco]"), function (t) { return t.querySelector(".tess-etich.novita"); })[0]; if (ord) { scorriA(wa, ord, 10); await W.dorme(300); var ro = ord.getBoundingClientRect(); await W.scatta("Acceso", "etichette-novita", { x: 0, y: Math.max(0, ro.top - 6), width: L, height: ro.height + 12 }); } }
    }
    // il proprietario vede tutto, anche ad acceso
    var wp = await tel("Pap", true, 412, 915, 0, { profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } });
    await W.scatta("Pap", "proprietario-412x915");
    // un vecchio link a un gioco «in arrivo»
    var wl = await tel("Link", true, 412, 915, 440, { hash: "gioco=asta" });
    await W.dorme(400); await W.scatta("Link", "link-in-arrivo-412x915");
    return "foto fatte";
  } });

  COPIONE.aggiungi("hlprove", { nome: "Prima schermata del lancio: le prove", fai: async function () {
    var esiti = [];
    function ok(c, msg) { esiti.push((c ? "OK " : "NO ") + msg); log((c ? "OK " : "NO ") + msg); }
    // 1) spento = come oggi: niente etichette, niente sezione, il «presto» di sempre; stessi giochi del proprietario
    var ws = await tel("Spento", false, 412, 915, 0);
    var sp = tessereHome(ws);
    ok(!ws.document.querySelector(".tess-etich") && !ws.document.querySelector(".home-arrivo"), "spento: niente etichette né sezione");
    ok(sp.length > 20, "spento: " + sp.length + " giochi in home (" + sp.join(",") + ")");
    // 2) acceso: i 10 in ordine, le etichette, la sezione chiusa
    var wa = await tel("Acceso", true, 412, 915, 440);
    var ac = tessereHome(wa);
    ok(JSON.stringify(ac) === JSON.stringify(DIECI), "acceso: i 14 in ordine (" + ac.join(",") + ")");
    ok(!wa.document.querySelector('.griglia-giochi:not(.arrivo-griglia) .tessera[data-gioco="lanterne"]'), "acceso: Lanterne non è tra i giochi in vista");
    var ten = [].map.call(wa.document.querySelectorAll(".tess-etich.tendenza"), function (e) { return e.closest(".tessera").getAttribute("data-gioco"); });
    var nov = [].map.call(wa.document.querySelectorAll(".griglia-giochi:not(.arrivo-griglia) .tess-etich.novita"), function (e) { return e.closest(".tessera").getAttribute("data-gioco"); });
    ok(ten.join() === "astafanta,quiz,impostore", "acceso: 🔥 Di tendenza su " + ten.join());
    ok(nov.sort().join() === "memata,ordine", "acceso: ✨ Novità su " + nov.join());
      var cats = [].map.call(wa.document.querySelectorAll("button, [role=button]"), function (b) { return (b.innerText || "").trim(); });
    ok(cats.indexOf("Carte") >= 0, "acceso: c'è il filtro «Carte»");
    var sez = wa.document.querySelector(".home-arrivo"), gr = sez && sez.querySelector(".arrivo-griglia");
    ok(sez && gr && gr.hidden, "acceso: la sezione «in arrivo» c'è ed è chiusa");
    // aprirla non fa saltare la pagina
    var bt = sez.querySelector(".arrivo-apri"); scorriA(wa, bt, 400); await W.dorme(200);
    var y0 = bt.getBoundingClientRect().top; bt.click(); await W.dorme(400); var y1 = bt.getBoundingClientRect().top;
    ok(Math.abs(y1 - y0) < 2 && !gr.hidden, "acceso: si apre senza salti (" + Math.round(y0) + "→" + Math.round(y1) + ")");
    var arr = [].map.call(gr.querySelectorAll(".tessera"), function (t) { return t.getAttribute("data-arrivo"); });
    log("in arrivo (" + arr.length + "): " + arr.join(","));
    ok(arr.length && !arr.some(function (id) { return NASCOSTI.indexOf(id) >= 0 || DIECI.indexOf(id) >= 0; }) && arr.indexOf("lanterne") >= 0 && vis(gr.querySelector('[data-arrivo="lanterne"]')), "acceso: «in arrivo» senza i nascosti né i 10, con Lanterne visibile");
    var tutti = sp;
    ok(tutti.every(function (id) { return DIECI.indexOf(id) >= 0 || arr.indexOf(id) >= 0; }), "acceso: ogni gioco di oggi è nei 10 o in arrivo");
    ok(gr.querySelectorAll(".tessera .icona img, .tessera img").length >= arr.length * 0.8, "acceso: le tessere in arrivo hanno la copertina");
    // toccare una «in arrivo» non apre niente
    var prima = wa.document.querySelector(".schermata") && wa.document.querySelector(".schermata").className;
    gr.querySelector(".tessera").click(); await W.dorme(500);
    var msg = gr.querySelector(".tessera.toccata .arrivo-msg");
    ok(!!msg && vis(msg) && !wa.document.querySelector(".modo-grande") && wa.document.querySelector(".home-arrivo"), "acceso: tocco su «in arrivo» = «Arriva presto!», nessun gioco aperto");
    // 3) due tocchi per giocare
    var tre = ["quiz", "impostore", "ruota"];
    for (var i = 0; i < tre.length; i++) {
      var w3 = await tel("Due" + i, true, 412, 915, 880 + i * 440);
      var t = w3.document.querySelector('.griglia-giochi .tessera[data-gioco="' + tre[i] + '"]'); t.click();
      var modo = await W.aspetta(function () { var l = [].filter.call(w3.document.querySelectorAll(".modo-grande, .modo-fissa button, [data-modo]"), vis); log(tre[i] + " modi: " + l.map(function (b) { return (b.innerText || "").replace(/\s+/g, " ").slice(0, 25); }).join(" / ")); return [].filter.call(w3.document.querySelectorAll(".modo-grande:not(.online)"), function (b) { return vis(b) && !/codice/i.test(b.innerText); })[0] || [].filter.call(w3.document.querySelectorAll(".modo-grande.online"), vis)[0]; }, 5000);
      if (!modo) { ok(false, tre[i] + ": dopo il primo tocco niente «Come giocate?» («" + (w3.document.body.innerText || "").slice(0, 80) + "»)"); continue; }
      await W.dorme(700); var nomeModo = (modo.innerText || "").replace(/\s+/g, " ").slice(0, 30); var c0 = (w3.document.querySelector(".schermata") || {}).className; modo.click();
      var dentro = await W.aspetta(function () { var c = (w3.document.querySelector(".schermata") || {}).className; if (w3.document.querySelector(".saletta-schermo")) return "la Sala online"; return c && c !== c0 && !/modo-fissa/.test(c) ? c : null; }, 5000); if (!dentro) log("dopo: " + (w3.document.querySelector(".schermata") || {}).className + " «" + (w3.document.body.innerText || "").replace(/\s+/g, " ").slice(150, 420) + "»");
      ok(!!dentro, tre[i] + ": secondo tocco («" + nomeModo + "») → " + (dentro || "niente"));
    }
    // 4) vecchi link a un gioco «in arrivo»: la pillola e la prima schermata (con e senza stanza); un gioco dei 10 si apre
    var links = [["gioco=asta", false], ["gioco=poker&stanza=ABCD", false], ["gioco=quiz", true]];
    for (var j = 0; j < links.length; j++) {
      var nm = "Link" + j, wl = await W.apriTel(nm, { x: 2200 + j * 440, hash: links[j][0], prima: function (w) { w.__lancio = true; } });
      W.misuraTel(nm, 412, 915, 2200 + j * 440); await W.dorme(1800);
      var pil = [].map.call(wl.document.querySelectorAll(".sg-pillola"), function (p) { return p.textContent.trim(); }).join(" | ");
      var home = !!wl.document.querySelector(".home-arrivo");
      if (links[j][1]) ok(!home, "link " + links[j][0] + ": si apre il gioco (" + ((wl.document.querySelector(".schermata") || {}).className || "?") + ")");
      else ok(home && /in arrivo/.test(pil), "link " + links[j][0] + ": prima schermata e «" + pil + "»");
    }
    // 5) la Sala propone solo i giochi visibili
    var wsa = await tel("Sala", true, 412, 915, 3600, { salaSempre: true });
    W.clicca(wsa, /Gioca online/, ".home-online button");
    if (!await W.aspetta(function () { return wsa.document.querySelector(".saletta-schermo"); }, 6000)) ok(false, "Sala: non si apre");
    else {
      await W.dorme(800);
      var sc = await W.aspetta(function () { return W.clicca(wsa, /Scegli (un|il primo) gioco|Prossimo gioco/); }, 5000);
      await W.dorme(800);
      var sala = [].filter.call(wsa.document.querySelectorAll(".tessera[data-gioco]"), vis).map(function (t) { return t.getAttribute("data-gioco"); });
      ok(sc && sala.length && sala.every(function (id) { return DIECI.indexOf(id) >= 0; }), "Sala: propone " + sala.join(","));
    }
    // 6) il proprietario vede tutto anche ad acceso
    var wp = await tel("Pap", true, 412, 915, 4100, { profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } });
    var pp = tessereHome(wp);
    ok(!wp.document.querySelector(".home-arrivo") && pp.length >= sp.length, "proprietario: tutti i giochi (" + pp.length + "), niente sezione");
    var nNo = esiti.filter(function (e) { return /^NO/.test(e); }).length;
    if (nNo) no(nNo + " controlli NO:\n" + esiti.join("\n"));
    return esiti.length + " controlli tutti OK";
  } });
})();
// solo la prima schermata (per confrontare la copia di oggi con l'interruttore spento)
COPIONE.aggiungi("hlsolo", { nome: "Prima schermata, una foto per misura", fai: async function () {
  var mis = (window.__pfOpz || {}).misure || [[360, 640], [412, 915], [1366, 768]];
  for (var i = 0; i < mis.length; i++) {
    var nm = "Spento", w = await window.apriTel(nm, { x: 0, prima: function (w) { w.__lancio = false; } });
    window.misuraTel(nm, mis[i][0], mis[i][1], 0);
    await window.aspetta(function () { return w.document.querySelector(".griglia-giochi .tessera"); }, 8000); await window.dorme(1500);
    await window.scatta(nm, "home-" + mis[i][0] + "x" + mis[i][1]);
    var g = [].map.call(w.document.querySelectorAll(".tessera[data-gioco]"), function (t) { return t.getAttribute("data-gioco"); }).join(",");
    (window.__pfLog = window.__pfLog || []).push(mis[i].join("x") + ": " + g);
  }
  return "ok";
} });
COPIONE.aggiungi("hllant", { nome: "Lanterne tra gli in arrivo: foto", fai: async function () {
  var w = await window.apriTel("Acceso", { x: 0, prima: function (w) { w.__lancio = true; } }); window.misuraTel("Acceso", 412, 915, 0);
  await window.aspetta(function () { return w.document.querySelector(".home-arrivo"); }, 8000); await window.dorme(800);
  w.document.querySelector(".arrivo-apri").click(); await window.dorme(600);
  var t = w.document.querySelector('[data-arrivo="lanterne"]'); t.scrollIntoView({ block: "center" }); await window.dorme(500);
  await window.scatta("Acceso", "lanterne-in-arrivo-412x915"); return "ok";
} });
