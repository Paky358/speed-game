// PROVE di «Lo Sapevo!» (id quiz), 4 dic 2026. Partite intere online giocate dai telefoni finti (ruota col dito, risposte, malus).
//   (la cartella del progetto servita da un server statico sulla porta 8991, poi)
//   "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8991 --carica quiz/prove.js --prova quiz-b1,quiz-b2
// quiz-b1 online in 4 (Paky, Giulia, Luca, Marco): la tessera la vede solo IL PAPPONE (nascosto); saletta, «Comincia»; i malus
//          in mano dalla vetrina, tirati col dito: TRE sulla stessa persona (Luca: 🧊 🫧 🌀), lei «piena»; Paky spinge la ruota
//          col dito; alla domanda Luca ha i 3 malus (ghiaccio su 2 risposte, schiuma, giostra) e la domanda resta leggibile
//          (niente sopra, niente girato); si strofina la schiuma, si rompe il ghiaccio, si risponde; Dina guarda col link
//          (niente vassoio, niente tocchi, targhetta del core); Ugo arriva a metà ed entra al giro dopo con 0 punti; al 2° giro
//          altri 3 malus su Luca (🐛 🪞 ⏱️) e il 4° che tira trova «Luca · pieno»; i punti (da 10 a 500 a passi di 10 solo alle
//          giuste, 0 alle sbagliate, mai sotto zero); classifica, tasti di fine, nuova partita con tutti in saletta.
// quiz-b2 online: l'host ricarica mentre si risponde (la partita riprende, nessuno torna in saletta, i malus restano), poi si
//          spegne: un amico porta avanti la partita fino alla classifica.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T;
  var ID = "quiz", NOME = "Lo Sapevo!";
  var PAPPONE = { nome: "IL PAPPONE", uid: "finto-il-pappone" };
  // i tempi della prova (il gioco vero: 9 s per spingere, 15 s per rispondere…)
  var TEMPI = { giro: 12000, arg: 700, pronti: 800, pronti2: 600, lettura: 500, risp: 5000, fretta: 2500, grazia: 800, tutti: 400, ris: 1300, ultima: 1000, giraMin: 900, giraPiu: 500 };
  var X = W["PROVE_" + ID] = {};
  function F(n) { return W.finestra(n); }
  function chi(C, nome) { return (vm(C).players || []).filter(function (p) { return p.nome === nome || (nome === "Paky" && p.nome === "IL PAPPONE"); })[0] || null; }
  function nomeDi(C, id) { var p = (vm(C).players || []).filter(function (x) { return x.id === id; })[0]; return p ? (p.nome === "IL PAPPONE" ? "Paky" : p.nome) : null; }
  function tessera(w) { return [].find.call(w.document.querySelectorAll(".tessera"), function (t) { return (t.querySelector("h2") || {}).textContent === NOME; }) || null; }
  function scena(w) { return w && w.document.querySelector(".quiz-scena"); }
  function errori() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" / ")); }
  function vis(w, sel) { var x = w && w.document.querySelector(sel); return x && x.offsetParent ? x : null; }
  function prima(giri) { return function (w) { w.__QUIZ_TEMPI = TEMPI; w.__QUIZ_GIRI = giri; }; }
  function tiene(C) { return F(nomeDi(C, vm(C).tiene)); }
  function H(C) { var w = tiene(C); return w && w.__quizH ? w.__quizH() : null; }
  function sovrapposti(a, b) { return a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1; }

  X.stanza = async function (amici, giri) {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima(giri) });
    var C = await W.apriStanza(P, NOME);
    for (var i = 0; i < amici.length; i++) {
      await W.apriTel(amici[i], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * ((i + 1) % 6), prima: prima(giri) });
      var n = amici[i];
      if (!await W.aspetta(function () { return !!chi(C, n); }, 8000)) no(n + " non entra in saletta");
    }
    return { C: C, P: P };
  };
  X.comincia = async function (C, P) {
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 5000)) no("l'host non ha «Comincia» («" + T(P).slice(0, 120) + "»)");
    if (!await W.aspetta(function () { return vm(C).fase === "gioco" && vm(C).passo === "ruota"; }, 9000)) no("la partita non comincia (fase " + vm(C).fase + ")");
  };
  // la spinta del dito sulla ruota (veloce: tanti giri)
  X.spingi = function (w) {
    var z = vis(w, ".quiz-ruota.sveglia"); if (!z) return false;
    var r = z.getBoundingClientRect(), x = r.left + r.width * 0.75, y = r.top + r.height * 0.3;
    function ev(t, dx, dy) { z.dispatchEvent(new w.PointerEvent(t, { clientX: x + dx, clientY: y + dy, pointerId: 5, bubbles: true, isPrimary: true, button: 0 })); }
    ev("pointerdown", 0, 0); ev("pointermove", 20, 30); ev("pointermove", 45, 75); ev("pointerup", 45, 75);
    return true;
  };
  // tirare un malus col dito: la carta, poi la persona
  X.tira = async function (w, tipo, bersaglio) {
    var nomeM = { ghiaccio: "Ghiaccio", schiuma: "Schiuma", giostra: "Giostra", tarlo: "Tarlo", specchio: "Specchio", fretta: "Fretta" }[tipo];
    var c = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll(".quiz-carta"), function (b) { return b.offsetParent && b.textContent.indexOf(nomeM) >= 0; }); }, 6000);
    if (!c) return "niente carta «" + nomeM + "» («" + T(w).slice(-160) + "»)";
    c.click();
    var b = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll(".quiz-ber"), function (x) { return x.offsetParent && x.textContent.indexOf(bersaglio) === 0; }); }, 3000);
    if (!b) return "niente «" + bersaglio + "» tra chi colpire";
    if (b.disabled) return "pieno";
    b.click();
    if (!await W.aspetta(function () { return /Malus tirato a/.test((w.document.querySelector(".quiz-vassoio") || {}).textContent || ""); }, 4000)) return "il tiro non arriva («" + ((w.document.querySelector(".quiz-vassoio") || {}).textContent || "") + "»)";
    return "";
  };
  // la schiuma si toglie strofinando a zig-zag
  X.strofina = function (w) {
    var c = w.document.querySelector(".quiz-schiuma"); if (!c) return false;
    var r = c.getBoundingClientRect();
    function ev(t, x, y) { c.dispatchEvent(new w.PointerEvent(t, { clientX: x, clientY: y, pointerId: 9, bubbles: true, isPrimary: true, button: 0 })); }
    ev("pointerdown", r.left + 4, r.top + 4);
    for (var y = r.top + 6; y < r.bottom; y += 26) { ev("pointermove", r.left + 4, y); ev("pointermove", r.right - 4, y); }
    ev("pointerup", r.right - 4, r.bottom - 4);
    return true;
  };
  // una risposta col dito: prima si rompe il ghiaccio (3 tocchi), poi il tocco vero
  X.rispondi = function (w, i) {
    var risp = w.document.querySelector(".quiz-vdom.on .quiz-risp");
    if (!risp || risp.classList.contains("nascoste") || risp.classList.contains("chiuse")) return false;
    var b = w.document.querySelectorAll(".quiz-vdom.on .quiz-r")[i]; if (!b || b.disabled) return false;
    if (w.document.querySelector(".quiz-schiuma")) X.strofina(w);
    for (var k = 0; k < 4 && b.querySelector(".quiz-gelo:not(.rotto)"); k++) b.click();
    b.click();
    return true;
  };
  // la partita online fino alla classifica: a ogni domanda tutti rispondono (Paky sempre giusto, gli altri come dice scegli)
  X.gioca = async function (C, opz) {
    opz = opz || {};
    var fatti = {}, giri = 0, controllati = {};
    while (vm(C).fase === "gioco" && giri++ < 900) {
      var v = vm(C);
      if (v.passo === "ruota" && !v.gira && opz.ruota) await opz.ruota(v);
      if (v.passo === "domanda" && v.dom) {
        var h = H(C), g = h && h.dom && h.dom.k === v.dom.k ? h.dom.g : null;
        if (opz.domanda && !controllati["d" + v.nq]) { controllati["d" + v.nq] = 1; await opz.domanda(v, g); }
        (v.players || []).forEach(function (p, i) {
          if (p.via || (v.risposto || []).indexOf(p.id) >= 0) return;
          var n = p.nome === "IL PAPPONE" ? "Paky" : p.nome, w = F(n), k = v.dom.k + "|" + n;
          if (!w || fatti[k] || g == null) return;
          var sc = opz.scegli ? opz.scegli(n, v, g, i) : (n === "Paky" ? g : (g + i) % 4);
          if (sc == null) { fatti[k] = 1; return; }
          if (X.rispondi(w, sc)) fatti[k] = 1;
        });
      }
      if (v.passo === "risultato" && v.ris && !controllati["r" + v.nq]) { controllati["r" + v.nq] = 1; controllaPunti(C, v); if (opz.risultato) opz.risultato(v); }
      await W.dorme(150);
    }
    if (vm(C).fase !== "fine") no("la partita non arriva alla classifica (giro " + vm(C).giro + ", passo " + vm(C).passo + ")");
  };
  // i punti: alle giuste da 10 a 500 a passi di 10, alle sbagliate 0; mai sotto zero
  function controllaPunti(C, v) {
    Object.keys(v.ris.presi).forEach(function (id) {
      var pt = v.ris.presi[id], giusta = v.ris.scelte[id] === v.ris.g;
      if (giusta && !(pt >= 0 && pt <= 500 && pt % 10 === 0)) no("punti strani a " + nomeDi(C, id) + ": " + pt);
      if (!giusta && pt !== 0) no(nomeDi(C, id) + " ha sbagliato ma prende " + pt);
    });
    (v.players || []).forEach(function (p) { if (p.punti < 0) no(p.nome + " è sotto zero (" + p.punti + ")"); });
  }
  // la domanda di chi riceve i malus: leggibile, niente sopra, niente girato
  function leggibile(w, v) {
    var q = vis(w, ".quiz-vdom.on .quiz-q"); if (!q) return "la domanda non si vede";
    if (q.textContent !== v.dom.q) return "il testo della domanda è cambiato («" + q.textContent + "»)";
    var cs = w.getComputedStyle(q); if (cs.transform !== "none" || +cs.opacity < 1) return "la domanda è girata o sbiadita";
    var rq = q.getBoundingClientRect(), cop = [];
    [].forEach.call(w.document.querySelectorAll(".quiz-schiuma,.quiz-gelo,.quiz-avviso span"), function (x) {
      if (+w.getComputedStyle(x).opacity > 0.05 && sovrapposti(rq, x.getBoundingClientRect())) cop.push(x.className);
    });
    var sh = w.document.querySelector(".quiz-vdom.on"); if (sh && sh.scrollHeight > sh.clientHeight + 2) cop.push("la schermata non ci sta (" + sh.scrollHeight + " > " + sh.clientHeight + ")");
    return cop.length ? "sopra la domanda: " + cop.join(", ") : "";
  }

  COPIONE.aggiungi(ID + "-b1", { nome: NOME + ": online in 4, ruota col dito, 3 malus sulla stessa persona, chi guarda, chi arriva tardi, fine e nuova partita", fai: async function () {
    var U = await W.apriTel("Ugo", { x: 740 });
    if (!await W.aspetta(function () { return U.document.querySelectorAll(".tessera").length > 5; }, 8000)) no("la home di Ugo non ha le tessere");
    if (tessera(U)) no("Ugo vede la tessera di «" + NOME + "»: il gioco deve nascere nascosto (GIOCHI_NASCOSTI in js/core.js)");
    var amici = ["Giulia", "Luca", "Marco"], Z = await X.stanza(amici, 2), C = Z.C, P = Z.P, tutti = ["Paky"].concat(amici);
    await X.comincia(C, P);
    if (!await W.aspetta(function () { return tutti.every(function (n) { return scena(F(n)); }); }, 8000)) no("non tutti vedono lo schermo del gioco");
    if (nomeDi(C, vm(C).chiGira) !== "Paky") no("al 1° giro gira " + nomeDi(C, vm(C).chiGira) + ", non chi tiene la partita");
    if (vis(F("Giulia"), ".quiz-ruota.sveglia")) no("la ruota di Giulia si sveglia ma gira Paky");
    // i malus in mano (scelti per la prova) e TRE tiri sulla stessa persona
    var idL = chi(C, "Luca").id, h = H(C), mani = { Paky: "ghiaccio", Giulia: "schiuma", Marco: "giostra", Luca: "tarlo" };
    Object.keys(mani).forEach(function (n) { P.__quizMani(chi(C, n).id, [mani[n]]); });
    for (var n0 of ["Paky", "Giulia", "Marco"]) { var e = await X.tira(F(n0), mani[n0], "Luca"); if (e) no(n0 + " non tira il malus a Luca: " + e); }
    var eL = await X.tira(F("Luca"), "tarlo", "Giulia"); if (eL) no("Luca non tira il tarlo a Giulia: " + eL);
    if ((vm(C).pieni || []).indexOf(idL) < 0) no("dopo 3 malus Luca non è «piena» (pieni: " + (vm(C).pieni || []).join(",") + ")");
    if (h.colpi.filter(function (c) { return c.a === idL; }).length !== 3) no("in arrivo su Luca non ci sono 3 malus");
    if (JSON.stringify(vm(C)).indexOf("schiuma") >= 0) no("nella foto della partita si vede chi ha tirato cosa prima della domanda");
    // Dina guarda col link, Ugo arriva a metà
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555, prima: prima(2) });
    var D = F("Dina");
    if (!await W.aspetta(function () { return scena(D) && D.document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita con la targhetta del core («" + T(D).slice(0, 140) + "»)");
    if (vis(D, ".quiz-carta") || vis(D, ".quiz-ruota.sveglia")) no("Dina che guarda ha i malus o la ruota");
    await W.apriTel("Ugo", { hash: "gioco=" + ID + "&stanza=" + C, x: 740, prima: prima(2) });
    if (!await W.aspetta(function () { return (vm(C).prossimi || []).some(function (p) { return p.nome === "Ugo"; }); }, 8000)) no("Ugo arrivato a metà non aspetta il giro dopo");
    if (chi(C, "Ugo")) no("Ugo arrivato a metà è entrato subito in partita");
    // Paky spinge la ruota col dito
    if (!await W.aspetta(function () { return X.spingi(P); }, 3000)) no("la ruota di Paky non si sveglia");
    if (!await W.aspetta(function () { return vm(C).gira || vm(C).passo !== "ruota"; }, 1500)) no("la spinta del dito non fa girare la ruota");
    var esiti = [], fotoL = null, giro2 = false, quarto = "";
    await X.gioca(C, {
      ruota: async function (v) {   // 2° giro: Ugo è dentro con 0 punti; altri 3 malus su Luca e il 4° la trova piena
        if (v.giro !== 2 || giro2) return; giro2 = true;
        var u = chi(C, "Ugo"); if (!u) no("al 2° giro Ugo non è entrato"); else if (u.punti !== 0) no("Ugo entra con " + u.punti + " punti");
        var m2 = { Paky: "tarlo", Giulia: "specchio", Marco: "fretta", Ugo: "ghiaccio" };
        Object.keys(m2).forEach(function (n) { var p = chi(C, n); if (p) tiene(C).__quizMani(p.id, [m2[n]]); });
        for (var n of ["Paky", "Giulia", "Marco"]) { var e2 = await X.tira(F(n), m2[n], "Luca"); if (e2) no(n + " al 2° giro non tira a Luca: " + e2); }
        quarto = await X.tira(F("Ugo"), "ghiaccio", "Luca");
        if (quarto !== "pieno") no("il 4° malus su Luca non è bloccato («" + quarto + "»)");
        var ug = F("Ugo").document.querySelector(".quiz-ber.no"); if (ug) ug.click();
        var e3 = await X.tira(F("Ugo"), "ghiaccio", "Giulia"); if (e3) no("Ugo non tira il ghiaccio a Giulia: " + e3);
        // chi gira lo fa col dito
        var cg = F(nomeDi(C, v.chiGira)); if (cg) await W.aspetta(function () { return X.spingi(cg); }, 2000);
      },
      domanda: async function (v, g) {
        var L = F("Luca"), mieiL = v.colpi.filter(function (c) { return c.a === idL; });
        if (v.nq === 1 || v.nq === 4) {
          if (mieiL.length !== 3) return no("alla domanda " + v.nq + " Luca ha " + mieiL.length + " malus, non 3");
          if (!await W.aspetta(function () { return L.document.querySelectorAll(".quiz-vdom.on .quiz-colpiti img,.quiz-vdom.on .quiz-colpiti .quiz-emo").length === 3; }, 3000)) no("Luca non vede i 3 malus ricevuti");
          // a tutti: le 3 icone sulla targhetta di Luca
          ["Paky", "Giulia", "Dina"].forEach(function (n) { var w = F(n), c = [].find.call(w.document.querySelectorAll(".quiz-chip"), function (x) { return /Luca/.test(x.textContent); }); if (!c || c.querySelectorAll(".mal img,.mal .quiz-emo").length !== 3) no(n + " non vede i 3 malus sulla targhetta di Luca"); });
          if (!await W.aspetta(function () { var r = L.document.querySelector(".quiz-vdom.on .quiz-risp"); return r && !r.classList.contains("nascoste"); }, 3000)) no("a Luca non compaiono le risposte");
          await W.dorme(250);
          var le = leggibile(L, v); if (le) no("domanda " + v.nq + " di Luca: " + le);
          if (v.nq === 1) {
            if (L.document.querySelectorAll(".quiz-gelo").length !== 2) no("Luca non ha 2 risposte gelate");
            if (!L.document.querySelector(".quiz-schiuma")) no("Luca non ha la schiuma");
            var o0 = [].map.call(L.document.querySelectorAll(".quiz-vdom.on .quiz-r"), function (b) { return b.style.order; }).join();
            if (!await W.aspetta(function () { return [].map.call(L.document.querySelectorAll(".quiz-vdom.on .quiz-r"), function (b) { return b.style.order; }).join() !== o0; }, 3500)) no("la giostra di Luca non sposta le risposte");
            fotoL = "ghiaccio, schiuma, giostra";
            // Giulia ha il tarlo
            if (!/•/.test([].map.call(F("Giulia").document.querySelectorAll(".quiz-vdom.on .quiz-r .tx"), function (x) { return x.textContent; }).join(""))) no("il tarlo di Giulia non mangia lettere");
          } else {
            if (!L.document.querySelector(".quiz-vdom.on .tx.specchio")) no("Luca non ha le risposte allo specchio");
            if (!L.document.querySelector(".quiz-vdom.on .quiz-riga.fretta")) no("Luca non ha la fretta");
            if (!/•/.test([].map.call(L.document.querySelectorAll(".quiz-vdom.on .quiz-r .tx"), function (x) { return x.textContent; }).join(""))) no("il tarlo di Luca non mangia lettere");
          }
          // Luca strofina, rompe il ghiaccio e risponde giusto
          if (!X.rispondi(L, g)) no("Luca non riesce a rispondere");
          if (!await W.aspetta(function () { return (vm(C).risposto || []).indexOf(idL) >= 0; }, 3000)) no("la risposta di Luca non arriva");
        }
        // chi guarda non tocca
        var bD = F("Dina").document.querySelector(".quiz-vdom.on .quiz-risp");
        if (bD && !bD.classList.contains("guardo")) no("le risposte di Dina che guarda si possono toccare");
      },
      risultato: function (v) { esiti.push(v.nq + ":" + Object.keys(v.ris.presi).map(function (id) { return nomeDi(C, id) + v.ris.presi[id]; }).join(",")); }
    });
    if (!giro2) no("il 2° giro non c'è stato");
    if (!await W.aspetta(function () { return tutti.concat(["Ugo"]).every(function (n) { return /Classifica/.test(T(F(n))); }); }, 8000)) no("non tutti vedono la classifica");
    var cl = vm(C).classifica || [];
    if (!cl.length || cl.some(function (r) { return r.punti < 0; })) no("classifica strana");
    var pk = cl.filter(function (r) { return r.nome === "IL PAPPONE"; })[0]; if (!pk || pk.giuste < 6) no("Paky ha risposto sempre giusto ma ha " + (pk ? pk.giuste : "?") + " giuste");
    if (!await W.aspetta(function () { var b = P.document.querySelector(".fine-tasti"); return b && b.querySelectorAll("button").length; }, 6000)) no("l'host non ha i tasti di fine del core");
    var b = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll("button"), function (x) { return /Nuova partita|Rivincita/.test(x.textContent) && x.offsetParent; }); }, 6000);
    if (!b) no("l'host non ha «Nuova partita»");
    b.click();
    if (!await W.aspetta(function () { return vm(C).fase === "lobby" && amici.concat(["Ugo"]).every(function (n) { return chi(C, n); }); }, 12000))
      no("alla nuova partita non sono tutti in saletta (dentro: " + (vm(C).players || []).map(function (p) { return p.nome; }).join(", ") + ")");
    errori();
    return "in 4 + Ugo dal 2° giro + Dina che guarda · Luca coi 3 malus (" + fotoL + " / tarlo, specchio, fretta), il 4° bloccato · " + cl.map(function (r) { return r.nome + " " + r.punti; }).join(", ");
  } });

  COPIONE.aggiungi(ID + "-b2", { nome: NOME + ": l'host ricarica mentre si risponde e poi si spegne (un amico porta avanti)", fai: async function () {
    var amici = ["Giulia", "Luca", "Marco"], Z = await X.stanza(amici, 2), C = Z.C, P = Z.P;
    await X.comincia(C, P);
    var idL = chi(C, "Luca").id;
    P.__quizMani(chi(C, "Giulia").id, ["specchio"]);
    var e = await X.tira(F("Giulia"), "specchio", "Luca"); if (e) no("Giulia non tira lo specchio: " + e);
    // alla prima domanda, mentre si risponde, Paky ricarica la pagina
    if (!await W.aspetta(function () { return vm(C).passo === "domanda"; }, 25000)) no("non si arriva alla domanda");
    await W.dorme(700);
    var s0 = (W.statoStanza(C) || {})._s, saletta = {};
    await W.ricarica("Paky");
    var ok = await W.aspetta(function () {
      amici.forEach(function (n) { var f = F(n); if (f && f.document.querySelector(".saletta-schermo")) saletta[n] = 1; });
      var s = W.statoStanza(C) || {};
      return s._s && s._s !== s0 && s._r && vm(C).fase === "gioco";
    }, 12000);
    if (!ok) no("dopo la ricarica dell'host la partita non riprende (fase " + vm(C).fase + ")");
    var pill = await A.pilloleDi(amici, /riprende da dove era/, 8000);
    amici.forEach(function (n) { if (!pill[n]) no(n + " non legge «… la partita riprende da dove era»"); });
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).colpi.some(function (c) { return c.a === idL && c.m === "specchio"; }); }, 30000)) no("dopo la ripresa la domanda non si rifà con lo specchio su Luca (passo " + vm(C).passo + ")");
    var ns = Object.keys(saletta); if (ns.length) no(ns.join(", ") + " è passato dalla saletta");
    await W.dorme(600);
    W.spegni("Paky");
    if (!await W.aspetta(function () { var v = vm(C); return v.tiene && v.tiene !== "host" && v.fase === "gioco"; }, 45000)) no("l'host si è spento e nessuno porta avanti la partita");
    var vice = nomeDi(C, vm(C).tiene);
    if (!vice || amici.indexOf(vice) < 0) no("la partita la tiene «" + vice + "», che non è uno degli amici");
    if (!await W.aspetta(function () { return vm(C).passo !== "ripresa" || vm(C).fase === "fine"; }, 40000)) no(vice + " porta avanti la partita ma non si riparte");
    if (vm(C).fase === "gioco") await X.gioca(C);
    if (!await W.aspetta(function () { return /Classifica/.test(T(F(amici[amici.length - 1]))); }, 8000)) no(amici[amici.length - 1] + " non vede la classifica");
    errori();
    return "ripresa dopo la ricarica (domanda rifatta, lo specchio resta su Luca) · l'host si spegne e " + vice + " porta avanti fino alla classifica";
  } });
})();
