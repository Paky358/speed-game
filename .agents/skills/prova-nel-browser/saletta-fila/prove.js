// 🧩 PROVE DELLA SALETTA A GETTONI PICCOLI (31 dic 2026; decisioni in docs/prepara.md). Profili e amici finti.
// Uso: prova.js --porta <porta> --carica saletta-fila/prove.js,senza-lancio.js --prova sf1,sf2 --timeout 200
// sf1 Mini Asta in 3: il «+» aggiunge un Bot (solo chi ospita), la ✕ toglie quello toccato, i colori, «Fai uscire», una regola che
//     arriva all'amica e resta dopo la ricarica, poi si comincia.
// sf2 Una Sala sola, Paky cambia gioco, Giulia guarda: in ogni gioco stessi riquadri, ogni scelta di Paky arriva a Giulia, Giulia non
//     cambia niente toccando. I giochi: window.__sfGiochi = ["quiz", …] (senza: i 7 più delicati).
(function () { var W = window; if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (n, L, H, x) { var f = document.getElementById("tel-" + n); if (!f) return; f.style.width = L + "px"; f.style.height = H + "px"; f.style.left = (x || 0) + "px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); };
})();
(function () { "use strict"; var W = window, A = COPIONE.aiuti; function no(p){ throw new Error(p); }
  COPIONE.aggiungi("sf1", { nome: "Saletta a gettoni piccoli: il + aggiunge un Bot, il tocco lo toglie, colori, fai uscire, regola dal vivo, ricarica", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true }), C = await W.apriStanza(P, "Mini Asta del Fanta");
    var G = await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 430, senzaVecchiaSala: true }), L = await W.apriTel("Luca", { hash: "gioco=astafanta&stanza=" + C, x: 900, senzaVecchiaSala: true });
    if (!await W.aspetta(function () { return P.document.querySelectorAll(".sf-fila .sf-g").length === 3 && G.document.querySelectorAll(".sf-fila .sf-g").length === 3; }, 12000)) no("non sono in 3");
    W.misuraTel("Paky", 360, 780, 0); W.misuraTel("Giulia", 360, 780, 430); await W.dorme(700);
    var mio = function (w) { return w.document.querySelector(".sf-fila .sf-g.tu"); }, di = function (w, n) { return [].filter.call(w.document.querySelectorAll(".sf-fila .sf-g"), function (b) { return (b.getAttribute("aria-label") || "").indexOf(n) === 0; })[0]; };
    mio(G).click(); await W.dorme(400); await W.scatta("Giulia", "tocchi-colori");
    var prima = di(P, "Giulia").querySelector(".pp-disco").innerHTML, pal = [].filter.call(G.document.querySelectorAll(".sl-colori button"), function (b) { return !b.disabled && b.offsetParent; });
    if (!pal.length) no("i colori non si aprono"); pal[1].click();
    if (!await W.aspetta(function () { return di(P, "Giulia").querySelector(".pp-disco").innerHTML !== prima; }, 5000)) no("il colore nuovo di Giulia non arriva a Paky");
    di(G, "Luca").click(); await W.dorme(300); if (G.document.querySelector(".sf-menu")) no("un'amica può far uscire");
    // + Bot
    if (G.document.querySelector(".sf-piu")) no("un'amica ha il +"); if (/\+ Bot/.test([].filter.call(P.document.querySelectorAll("button"), function (b) { return b.offsetParent; }).map(function (b) { return b.textContent; }).join("|"))) no("c'è ancora la riga + Bot");
    var piu = P.document.querySelector(".sf-piu"); if (!piu || !/Bot/.test(piu.textContent)) no("niente + Bot nella fila"); piu.click(); if (!await W.aspetta(function () { return G.document.querySelectorAll(".sf-fila .sf-g").length === 4; }, 5000)) no("il Bot non arriva a Giulia");
    // altri due Bot, poi un tocco sul primo lo toglie (solo quello)
    P.document.querySelector(".sf-piu").click(); await W.dorme(300); P.document.querySelector(".sf-piu").click();
    var bot = function (w) { return [].filter.call(w.document.querySelectorAll(".sf-fila .sf-g:not(.esce)"), function (b) { return /🤖/.test(b.textContent) || (b._f && b._f.p.bot); }); };
    if (!await W.aspetta(function () { return bot(P).length === 3 && bot(G).length === 3; }, 5000)) no("i tre Bot non arrivano: " + bot(P).length + "/" + bot(G).length);
    await W.scatta("Paky", "tocchi-bot"); await W.scatta("Giulia", "tocchi-bot-amica");
    if (!/pronti \d su 2/.test(P.document.querySelector(".sf-destra").textContent)) no("i Bot contano tra i pronti: " + P.document.querySelector(".sf-destra").textContent);
    var via = bot(P)[1]._f.p.id; bot(G)[1].click(); await W.dorme(300); if (bot(P).length !== 3) no("un'amica toglie un Bot");
    bot(P)[1].click(); if (!await W.aspetta(function () { return bot(P).length === 2 && bot(G).length === 2 && !bot(P).some(function (b) { return b._f.p.id === via; }); }, 5000)) no("il Bot toccato non se ne va");
    bot(P)[1].click(); await W.aspetta(function () { return bot(P).length === 1; }, 4000);
    di(P, "Luca").click(); await W.dorme(300); if (!P.document.querySelector(".sf-menu")) no("niente menu"); await W.scatta("Paky", "tocchi-menu");
    P.document.querySelector(".sf-menu .sl-menu-fuori").click();
    if (!await W.aspetta(function () { return !di(P, "Luca") && !di(G, "Luca"); }, 8000)) no("Luca non esce");
    // regola cambiata, poi chi ospita ricarica: la saletta torna con chi c'è e le regole
    var b = [].filter.call(P.document.querySelectorAll(".sf-reg .modo-chip"), function (x) { return /Tutta a buste/.test(x.textContent); })[0]; b.click();
    var acc = function (w) { return [].some.call(w.document.querySelectorAll(".sf-reg .modo-chip.attiva"), function (x) { return /Tutta a buste/.test(x.textContent); }); };
    if (!await W.aspetta(function () { return acc(G); }, 5000)) no("la regola non arriva");
    G = await W.ricarica("Giulia", { x: 430, senzaVecchiaSala: true, hash: "gioco=astafanta&stanza=" + C });
    if (!await W.aspetta(function () { return G.document.querySelector(".sf-fila .sf-g") && acc(G); }, 12000)) no("Giulia ricarica e non vede la regola giusta");
    if (!await W.aspetta(function () { return P.document.querySelectorAll(".sf-fila .sf-g").length === 3; }, 8000)) no("dopo la ricarica in fila non sono 3 ma " + P.document.querySelectorAll(".sf-fila .sf-g").length);
    if (!W.clicca(P, /Comincia/)) no("niente Comincia"); if (!await W.aspetta(function () { var f = A.vm(C).fase; return f && f !== "lobby"; }, 12000)) no("non comincia");
    return "Bot: il + ne aggiunge, il tocco toglie quello giusto, l'amica no; colori ok, l'amica non fa uscire, + Bot arriva, Fai uscire ok, regola «Tutta a buste» arriva e resta dopo la ricarica, partita cominciata (" + A.vm(C).fase + ")";
  } });
})();

(function () { "use strict"; var W = window, A = COPIONE.aiuti; function no(p){ throw new Error(p); }
  function stato(w, ospita) {
    var b = w.document.querySelector(".saletta-schermo .sf-reg .pp-regole"); if (!b) return null;
    return [].filter.call(b.querySelectorAll(".pp-riq"), function (r) { return !r.closest("[hidden]") && !/Parti da solo/.test(r.textContent); }).map(function (r) {
      return [].map.call(r.querySelectorAll(".modo-chip, .cat-chip, [aria-pressed], .stepper .valore, input, select"), function (n) {
        return (n.classList.contains("attiva") ? "+" : "") + (n.checked ? "x" : "") + (n.hidden ? "h" : "") + (n.classList.contains("valore") ? n.textContent : n.tagName === "SELECT" ? n.value : ""); }).join(",");
    });
  }
  function vedi(e) { return e && e.getClientRects().length > 0; }
  COPIONE.aggiungi("sf2", { nome: "Saletta: le regole dal vivo per gli ospiti in ogni gioco", fai: async function () {
    var o = W.__pfOpz || {}, righe = [], male = 0;
    var P = await W.apriTel("Paky", { x: 0, salaSempre: true, senzaVecchiaSala: true });
    await W.aspetta(function () { return P.document.querySelector(".home [data-gioco]"); }, 15000);
    var ids = o.ids || W.__sfGiochi || ["astafanta", "impostore", "quiz", "calciobiliardo", "timeline", "nomicose", "ruota"]; P.SGCuore.sceltoModo(P.SGCuore.giocoDa(ids[0]), { modo: "online" });
    var S = await W.aspetta(function () { var c = P.SGCuore.sala && P.SGCuore.sala.codice; return /^[A-Z0-9]{4}$/.test(c || "") ? c : null; }, 15000); if (!S) no("niente Sala");
    var G = await W.apriTel("Giulia", { hash: "sala=" + S, x: 430, salaSempre: true, senzaVecchiaSala: true });
    W.misuraTel("Paky", 360, 640, 0); W.misuraTel("Giulia", 360, 640, 430);
    for (var k = 0; k < ids.length; k++) {
      var id = ids[k], pr = [], g = P.SGCuore.giocoDa(id);
      if (!g) { righe.push(id + ": NON C'È"); continue; }
      var pronta = function () { return P.SGCuore.sala && P.SGCuore.sala.gioco === id && P.document.querySelector(".saletta-schermo .sl-go"); };
      if (!await W.aspetta(pronta, k ? 300 : 4000)) { if (P.SGCuore.sala.gioco && P.SGCuore.sala.gioco !== id) { var c = P.document.querySelector(".sl-cambia"); if (c && !c.hidden) { c.click(); await W.dorme(500); } }
        P.SGCuore.salaPreparaGioco(g); await W.dorme(300); W.clicca(P, /Tutti|Avanti|Si va|Andiamo/, ".btn-primario"); if (!await W.aspetta(pronta, 8000)) { righe.push(id + ": la saletta non si apre («" + W.testo(P).slice(0, 90) + "»)"); male++; continue; } }
      if (!await W.aspetta(function () { return G.document.querySelector(".saletta-schermo .sf-fila .sf-g.tu"); }, 9000)) { righe.push(id + ": Giulia non arriva («" + W.testo(G).slice(0, 80) + "»)"); male++; continue; }
      await W.aspetta(function () { return stato(G) && stato(G).length; }, 2500); await W.dorme(250);
      var uguale = function () { return JSON.stringify(stato(P)) === JSON.stringify(stato(G)); };
      if (!await W.aspetta(uguale, 1500)) pr.push("PARTENZA DIVERSA " + JSON.stringify(stato(P)).slice(0, 260) + " / " + JSON.stringify(stato(G)).slice(0, 260));
      var nR = (stato(P) || []).length, tocchi = 0, tardi = 0, A0 = P.document.querySelector(".sf-reg .pp-altre .pp-altre-t"); if (A0 && !P.document.querySelector(".sf-reg .pp-altre.aperta")) { A0.click(); await W.dorme(100); }
      for (var i = 0; i < 40; i++) {
        var R = [].filter.call(P.document.querySelectorAll(".sf-reg .pp-riq"), function (r) { return vedi(r) && !/Parti da solo/.test(r.textContent); }), r = R[i]; if (!r) break;
        var b = [].filter.call(r.querySelectorAll(".modo-chip, .cat-chip"), function (n) { return vedi(n) && !n.disabled && !n.classList.contains("attiva"); })[0]
          || [].filter.call(r.querySelectorAll(".cat-chip, .stepper button, input[type=checkbox]"), function (n) { return vedi(n) && !n.disabled; }).pop();
        if (!b) { pr.push("riquadro " + (i + 1) + " «" + r.textContent.trim().slice(0, 30) + "»: niente da toccare"); continue; }
        var prima = JSON.stringify(stato(P)), tx = b.textContent.trim().slice(0, 24); b.click(); tocchi++; await W.dorme(60);
        if (JSON.stringify(stato(P)) === prima) { pr.push("«" + tx + "» non cambia niente da Paky"); continue; }
        var t0 = Date.now(); if (!await W.aspetta(uguale, 2500)) pr.push("NON ARRIVA «" + tx + "»: " + JSON.stringify(stato(P)).slice(0, 200) + " / " + JSON.stringify(stato(G)).slice(0, 200)); else tardi = Math.max(tardi, Date.now() - t0);
      }
      // casi a parte: il tema dal foglio, la lineetta, una categoria tolta
      async function caso(nome, fa) { fa(); await W.dorme(120); var t0 = Date.now(), leggi = function (w) { return [].filter.call(w.document.querySelectorAll(".sf-reg .pp-riq"), function (r) { return vedi(r) && !/Parti da solo/.test(r.textContent); }).map(function (r) { return r.innerText.replace(/\s+/g, " ").replace(/[⌄▾]/g, ""); }).join(" | "); }; var ok = await W.aspetta(function () { return uguale(); }, 2500); await W.dorme(300); pr.push(nome + (ok ? " ok" : " NON ARRIVA")); var a = leggi(P), b = leggi(G); if (a !== b) { var i = 0; while (a[i] === b[i]) i++; pr.push("scritte: «" + a.slice(Math.max(0, i - 25), i + 40) + "» / «" + b.slice(Math.max(0, i - 25), i + 40) + "»"); } }
      if (id === "impostore") await caso("tema", function () { P.document.querySelector(".im-tema-b").click(); P.document.querySelectorAll(".im-tm")[3].click(); });
      if (id === "timeline") { var ra = P.document.querySelector(".sf-reg input[type=range]"); if (ra) await caso("lineetta", function () { ra.value = 13; ra.dispatchEvent(new P.Event("input", { bubbles: true })); ra.dispatchEvent(new P.Event("change", { bubbles: true })); }); }
      if (id === "nomicose") await caso("categoria tolta", function () { P.document.querySelector(".sf-reg .cat-chip.attiva").click(); });
      if (!/impostore|timeline|nomicose/.test(id)) await caso("fine", function () {});
      // Giulia tocca tutto: niente cambia
      var pG = JSON.stringify(stato(G)), pP = JSON.stringify(stato(P)); [].forEach.call(G.document.querySelectorAll(".sf-reg .sf-sola .pp-riq .modo-chip, .sf-reg .sf-sola .pp-riq .cat-chip, .sf-reg .sf-sola .stepper button"), function (x) { x.click(); });
      await W.dorme(150); if (JSON.stringify(stato(G)) !== pG || JSON.stringify(stato(P)) !== pP) pr.push("GIULIA PUÒ TOCCARE");
      var chi = (G.document.querySelector(".sf-chi") || {}).textContent, ext = function (w) { var e = w.document.querySelector(".saletta-schermo .sl-extra"); return e && vedi(e) ? e.offsetHeight + "px «" + e.innerText.replace(/\s+/g, " ").slice(0, 150) + "»" : "—"; };
      if (nR && !/le sceglie Paky/.test(chi)) pr.push("scritta «" + chi + "»");
      // quello che in sola lettura sembra ancora un tasto
      var tasti = [].filter.call(G.document.querySelectorAll(".sf-reg button, .sf-reg a, .sf-reg input"), function (x) { return vedi(x) && G.getComputedStyle(x).visibility !== "hidden" && !x.matches(".modo-chip, .cat-chip, .pp-altre-t"); }).map(function (x) { return (x.textContent || x.type || "").trim().slice(0, 20); });
      if (/NON|DIVERSA|PUÒ/.test(pr.join())) male++;
      righe.push(id + ": riquadri " + nR + ", tocchi " + tocchi + ", al più " + tardi + " ms · extra ospita " + ext(P) + " · ospite " + ext(G) + (tasti.length ? " · tasti ospite: " + tasti.join(",") : "") + (P.document.querySelector(".sf-piu") ? " · +BOT" : "") + (pr.length ? "\n     ⚠ " + pr.join("\n     ⚠ ") : ""));
      if (o.foto) { await W.scatta("Paky", "g-" + id + "-ospita"); await W.scatta("Giulia", "g-" + id + "-ospite"); }
    }
    if (male) no(righe.join("\n")); return (male ? "GUAI " + male : "tutto uguale") + "\n" + righe.join("\n");
  } });
})();
// sf3 Mini Asta a 360x640: Paky cambia una regola dentro «Altre regole» → da Giulia si apre e la regola è in vista; Giulia la richiude →
//     Paky cambia ancora e resta chiusa.
(function () { "use strict"; var W = window; function no(p) { throw new Error(p); }
  COPIONE.aggiungi("sf3", { nome: "Saletta: una regola cambiata dentro «Altre regole» si vede dall'amico, anche se da lui era chiusa", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true }), C = await W.apriStanza(P, "Mini Asta del Fanta");
    var G = await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 430, senzaVecchiaSala: true });
    W.misuraTel("Paky", 360, 640, 0); W.misuraTel("Giulia", 360, 640, 430);
    if (!await W.aspetta(function () { return G.document.querySelector(".sf-reg .pp-altre") && P.document.querySelector(".sf-reg .pp-altre"); }, 12000)) no("niente «Altre regole»");
    await W.dorme(1200);
    var alt = function (w) { return w.document.querySelector(".sf-reg .pp-altre"); }, su = function (w) { return alt(w).classList.contains("aperta"); };
    var spente = function () { return [].filter.call(alt(P).querySelectorAll(".modo-chip:not(.attiva)"), function (b) { return b.getClientRects().length; }); };
    if (su(G)) no("da Giulia è già aperta");
    alt(P).querySelector(".pp-altre-t").click(); await W.dorme(500); if (su(G)) no("aprirla da Paky la apre anche da Giulia");
    var b = spente()[0]; if (!b) no("niente da cambiare"); var tx = b.textContent; b.click();
    if (!await W.aspetta(function () { return su(G); }, 4000)) no("da Giulia «Altre regole» resta chiusa");
    await W.dorme(900);
    var acc = [].filter.call(alt(G).querySelectorAll(".modo-chip.attiva"), function (x) { return x.textContent === tx; })[0]; if (!acc) no("da Giulia «" + tx + "» non è scelta");
    var R = G.document.querySelector(".sf-reg").getBoundingClientRect(), r = acc.getBoundingClientRect();
    await W.scatta("Giulia", "sf3-amica");
    if (r.top < R.top - 2 || r.bottom > R.bottom + 2) no("la regola cambiata è fuori dalla vista (" + Math.round(r.top) + "-" + Math.round(r.bottom) + " in " + Math.round(R.top) + "-" + Math.round(R.bottom) + ")");
    alt(G).querySelector(".pp-altre-t").click(); if (su(G)) no("Giulia non riesce a chiuderla");
    var b2 = spente()[0]; b2.click(); await W.dorme(1200); if (su(G)) no("si riapre anche se Giulia l'ha chiusa");
    return "«" + tx + "» in vista da Giulia; richiusa, resta chiusa";
  } });
})();
