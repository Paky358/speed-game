// PROVE di «Il Quiz» (id quiz), 4 dic 2026 sera (le regole nuove: il voto delle categorie, i punti che si perdono, i malus).
//   (la cartella del progetto servita da un server statico, poi)
//   "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8993 --carica quiz/prove.js --prova quiz-b1,quiz-b2
// quiz-b1 online in 4 (Paky, Giulia, Luca, Marco): la tessera la vede solo IL PAPPONE (nascosto); 4 malus a testa, diversi; il voto
//          delle 3 categorie (pari → la luce salta e sceglie; poi la più votata; una categoria giocata non torna); alla prima
//          domanda niente malus; i punti (giusta = + il valore, sbagliata subito = −500, nessuna risposta = 0); nella schermata dei poteri dopo la
//          1ª TRE malus su Luca (🟢 melma da Paky, 💣 bombe da Giulia, 🧊 ghiaccio da Marco), coi nomi; la melma copre la domanda;
//          una bomba sopra una risposta: il tocco prende la bomba (fumo), mai la risposta, e col fumo non si risponde; si strofina,
//          4 tocchi al ghiaccio (nessuno diventa una risposta) e Luca risponde giusto in tempo; Paky non può colpire Luca di nuovo
//          nella stessa categoria (Luca spento con «Già colpito», «‹ Indietro»), né con una mossa diretta; alla categoria dopo sì; Dina guarda col
//          link (niente voto, niente malus); Ugo arriva a metà ed entra alla categoria dopo con 0 punti e 4 malus; classifica (anche
//          sotto zero), tasti di fine, nuova partita con tutti in saletta. 👀 (5 dic 2026) Dina che guarda vede la ✓ di chi ha già
//          risposto (mai cosa: le risposte solo al risultato) e, all'inizio della domanda, chi ha tirato i malus a chi
//          («IL PAPPONE → Luca»…); chi gioca non vede né la ✓ né quella riga.
// quiz-b2 online: l'host ricarica mentre si risponde (la partita riprende, nessuno torna in saletta, il malus resta), poi si
//          spegne: un amico porta avanti la partita fino alla classifica.
// quiz-b3 🧪 «Prova da solo» (5 dic 2026): la vede solo IL PAPPONE (Giulia no, nemmeno dal link); parte subito, senza saletta, con
//          3 Bot di SG.bot; tutte le 15 domande (5 categorie): i Bot votano, rispondono (giuste e sbagliate), gli tirano i malus
//          (melma, bombe o ghiaccio compresi) e lui li tira a loro; arriva alla classifica con «↻ Un'altra prova» e senza XP né
//          statistiche; «Un'altra prova» ricomincia subito.
// quiz-b5 🟢 la melma a chiazze (5 dic 2026, il proprietario: «copre solamente i riquadri»): online in 3, Paky tira la melma e Marco
//          la giostra a Luca: 4 chiazze esattamente sui riquadri delle risposte, la domanda libera, il bordo che non è dritto e le gocce;
//          un tocco fermo sulla melma non risponde; strofinato il centro di una risposta la sua chiazza va via (le altre restano) e la
//          risposta si legge; la giostra e lo schermo che cambia misura: ogni chiazza resta sulla sua risposta; il 2° tocco fermo dove
//          era già pulito risponde (giusto); alla 3ª domanda la melma di Luca su Paky, che tiene la partita.
//          (melma-foto.js qui accanto fa le foto della melma prima/dopo.)
// quiz-b6 🏆 i trofei (5 dic 2026): online in 3 + Dina che guarda; niente si salva prima della classifica; sulla classifica ognuno
//          salva UNA volta i suoi numeri (partite, giuste, giuste a 500, malus tirati, 3 su 3, giuste con un malus addosso, vittoria
//          solo per il primo e solo in almeno 3), uguali a quelli contati da chi tiene la partita; Dina niente; Giulia ricarica sulla
//          classifica e non salva di nuovo. (Nella prova da solo, quiz-b3, niente trofei.)
// quiz-b7 ⚡ (5 dic 2026 sera) il 500 che scende e la schermata dei poteri (sotto, accanto alla prova).
// quiz-b8 📐 (5 dic 2026 sera) tutti e 6 i malus SOLO dentro i riquadri delle risposte (sotto, accanto alla prova).
// quiz-b9 ✍️ (5 dic 2026 sera) la domanda che si scrive e le risposte che escono insieme (sotto, accanto alla prova).
// ⚡ Dal 5 dic 2026 sera i malus si chiamano «poteri» e si mandano nella LORO schermata, prima di ogni domanda tranne la prima della
//    partita: le prove li tirano lì (X.tira: il potere, poi la persona) e X.gioca tocca «Non tiro» per chi non ha un compito (opz.poteri
//    per fare qualcosa in quella schermata). Al risultato e all'annuncio non si tira più.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T;
  var ID = "quiz", NOME = "Il Quiz";
  var PAPPONE = { nome: "IL PAPPONE", uid: "finto-il-pappone" };
  // i tempi della prova (il gioco vero: 8 s per votare, 500 fermo per 4 s e poi giù in 12 s…)
  var TEMPI = { voto: 4000, tutti: 300, luce: 900, vince: 500, arg: 2600, arg1: 900, fermo: 4000, scende: 8000, fermoF: 2000, scendeF: 4000, grazia: 700, ris: 3500, ris3: 900, fumo: 1200, poteri: 9000, poteriTutti: 300, scrivi: 4 };   // (✍️ la domanda si scrive in fretta: 4 ms a lettera; la b9 la prova vera)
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
  function risposto(C, id) { return (vm(C).risposto || []).indexOf(id) >= 0; }
  function chipDi(w, re) { return w && [].find.call(w.document.querySelectorAll(".quiz-chip"), function (x) { return re.test((x.querySelector(".nm") || {}).textContent || ""); }) || null; }
  function okVista(w, re) { var c = chipDi(w, re), o = c && c.querySelector(".ok"); return !!(o && o.offsetParent); }
  X.TEMPI = TEMPI;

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
    if (!await W.aspetta(function () { return vm(C).fase === "gioco" && vm(C).passo === "voto"; }, 9000)) no("la partita non comincia col voto (fase " + vm(C).fase + ", passo " + vm(C).passo + ")");
  };
  // il voto col dito: la carta numero i
  X.vota = function (w, i) { var b = w && w.document.querySelectorAll(".quiz-vvoto.on .quiz-opz")[i]; if (!b || b.disabled) return false; b.click(); return true; };
  // un tocco vero nel punto (x, y): arriva a quello che c'è davvero sopra in quel punto (bomba, ghiaccio, melma o risposta)
  X.tocca = function (w, x, y) {
    var el = w.document.elementFromPoint(x, y); if (!el) return null;
    var o = { clientX: x, clientY: y, pointerId: 7, bubbles: true, cancelable: true, isPrimary: true, button: 0 };
    el.dispatchEvent(new w.PointerEvent("pointerdown", o)); el.dispatchEvent(new w.PointerEvent("pointerup", o)); el.dispatchEvent(new w.MouseEvent("click", o));
    return el;
  };
  // un punto dentro el dove non passa una bomba
  X.libero = function (w, el) {
    var r = el.getBoundingClientRect();
    for (var fy = 0.5; fy < 1; fy += 0.2) for (var fx = 0.2; fx < 1; fx += 0.15) {
      var x = r.left + r.width * fx, y = r.top + r.height * fy, top = w.document.elementFromPoint(x, y);
      if (top && !top.closest(".quiz-bomba") && !top.closest(".quiz-fumo")) return { x: x, y: y };
    }
    return null;
  };
  // ⚡ mandare un potere col dito, nella schermata dei poteri: il potere, poi la persona (bersaglio = il nome scritto sotto il gettone)
  var NOMI_M = { melma: "Melma", bombe: "Bombe", ghiaccio: "Ghiaccio", giostra: "Giostra", tarlo: "Tarlo", fretta: "Fretta" };   // (🪞 lo Specchio non c'è più dal 5 dic 2026 sera)
  var BOMBE = 5;   // 💣 quante bombe (5 dic 2026 sera: 5, prima 3)
  function potDi(w) { return w && w.document.querySelector(".quiz-vpot.on"); }
  function testoPot(w) { var p = potDi(w); return p ? p.textContent.replace(/\s+/g, " ") : "(niente schermata dei poteri: «" + T(w).slice(0, 100) + "»)"; }
  X.tira = async function (w, tipo, bersaglio) {
    var nomeM = NOMI_M[tipo];
    var c = await W.aspetta(function () { var p = potDi(w); return p && [].find.call(p.querySelectorAll("button.quiz-pcarta"), function (b) { return b.offsetParent && !b.disabled && (b.querySelector("b") || {}).textContent === nomeM; }); }, 6000);
    if (!c) return "niente potere «" + nomeM + "» da toccare («" + testoPot(w).slice(0, 160) + "»)";
    c.click();
    var b = await W.aspetta(function () { var p = potDi(w); return p && [].find.call(p.querySelectorAll(".quiz-ptok"), function (x) { return x.offsetParent && ((x.querySelector(".nm") || {}).textContent || "") === bersaglio; }); }, 3000);
    if (!b) return "niente «" + bersaglio + "» tra chi colpire («" + testoPot(w).slice(0, 160) + "»)";
    if (b.disabled) return "spento: " + b.textContent;
    b.click();
    if (!await W.aspetta(function () { return /^✅ /.test(((potDi(w) || w.document).querySelector(".quiz-pstato") || {}).textContent || ""); }, 4000)) return "il tiro non arriva («" + testoPot(w).slice(0, 160) + "»)";
    return "";
  };
  // «Non tiro» (torna false se il tasto non c'è: chi ha già deciso, chi non ha poteri, chi guarda)
  X.nonTiro = function (w) { var b = w && w.document.querySelector(".quiz-vpot.on .quiz-pno:not(.via)"); if (!b || !b.offsetParent) return false; b.click(); return true; };
  // un'immagine dei poteri che si vede: la foto arrivata, o l'emoji del telefono al suo posto (mai un riquadro vuoto)
  function piena(im) { if (!im || !(im.offsetWidth > 0)) return false; return im.tagName === "IMG" ? !!(im.complete && im.naturalWidth > 0) : !!im.textContent.trim(); }
  // le tesserine dei poteri all'annuncio della 1ª categoria: tutte con la loro immagine o emoji (prima Giostra, Melma e Fretta restavano vuote)
  X.tessereVuote = async function (w) {
    var msg = "";
    await W.aspetta(function () {
      var cc = [].slice.call(w.document.querySelectorAll(".quiz-vassoio .quiz-carta"));
      if (!cc.length) { msg = "nessuna tesserina"; return false; }
      var v = cc.filter(function (c) { return !piena(c.querySelector("img,.quiz-emo")); });
      msg = v.length ? v.length + " vuote su " + cc.length + " («" + v.map(function (c) { return c.textContent; }).join(", ") + "»)" : "";
      return !msg;
    }, 2500);
    return msg;
  };
  // la melma (dal 5 dic 2026 una chiazza per risposta) si toglie strofinando il centro di ogni riquadro, avanti e indietro
  X.strofina = function (w) {
    var cc = [].slice.call(w.document.querySelectorAll(".quiz-vdom.on .quiz-melma:not(.via)")); if (!cc.length) return false;
    cc.forEach(function (c) { X.strofinaUna(w, c, 0.08, 0.92); });
    return true;
  };
  // un colpo di dito su una chiazza c: da (da) a (a) della sua larghezza, a metà altezza, andata e ritorno
  X.strofinaUna = function (w, c, da, a) {
    var r = c.getBoundingClientRect(), y = r.top + r.height / 2;
    function ev(t, x, yy) { c.dispatchEvent(new w.PointerEvent(t, { clientX: x, clientY: yy, pointerId: 9, bubbles: true, cancelable: true, isPrimary: true, button: 0 })); }
    var x0 = r.left + r.width * da, x1 = r.left + r.width * a;
    ev("pointerdown", x0, y);
    for (var k = 1; k <= 10; k++) ev("pointermove", x0 + (x1 - x0) * k / 10, y);
    for (k = 9; k >= 0; k--) ev("pointermove", x0 + (x1 - x0) * k / 10, y);
    ev("pointerup", x0, y);
  };
  // 🟢 com'è la melma su un telefono: una chiazza per risposta, esattamente sopra il suo riquadro, la domanda libera,
  //    il bordo che non è un rettangolo e le gocce che colano sotto. Torna "" se va bene, se no cosa non va
  X.controllaMelma = function (w, quante) {
    var box = w.document.querySelector(".quiz-vdom.on"); if (!box) return "niente domanda";
    var cc = [].slice.call(box.querySelectorAll(".quiz-melma:not(.via)")), rs = [].slice.call(box.querySelectorAll(".quiz-r"));
    if (cc.length !== (quante == null ? 4 : quante)) return "le chiazze sono " + cc.length;
    var q = box.querySelector(".quiz-q"), rq = q.getBoundingClientRect(), sopra = w.document.elementFromPoint(rq.left + rq.width / 2, rq.top + rq.height / 2);
    if (!sopra || !q.contains(sopra)) return "la domanda è coperta («" + (sopra && (sopra.className || sopra.tagName)) + "»)";
    var usati = {};
    for (var i = 0; i < cc.length; i++) {
      var r = cc[i].getBoundingClientRect(), j = rs.findIndex(function (b) { var rb = b.getBoundingClientRect(); return Math.abs(rb.left - r.left) < 2.5 && Math.abs(rb.top - r.top) < 2.5 && Math.abs(rb.width - r.width) < 2.5 && Math.abs(rb.height - r.height) < 2.5; });
      if (j < 0) return "una chiazza non sta sopra un riquadro (" + Math.round(r.top) + "," + Math.round(r.height) + "; i riquadri " + rs.map(function (x) { var q = x.getBoundingClientRect(); return Math.round(q.top) + "," + Math.round(q.height) + (x.getAnimations && x.getAnimations().length ? "↕" : ""); }).join(" ") + "; " + box.className + ")";
      if (usati[j]) return "due chiazze sullo stesso riquadro"; usati[j] = 1;
      var cv = cc[i].querySelector("canvas"), x = cv.getContext("2d"), W2 = cv.width, H2 = cv.height, sx = W2 / parseFloat(cv.style.width), sy = H2 / parseFloat(cv.style.height), F = -parseFloat(cv.style.left) * sx, Fy = -parseFloat(cv.style.top) * sy;
      var bh = r.height * sy, bw = r.width * sx;
      function a(px, py) { return x.getImageData(Math.max(0, Math.min(W2 - 1, Math.round(px))), Math.max(0, Math.min(H2 - 1, Math.round(py))), 1, 1).data[3]; }
      // il bordo: tutto intorno ci sono punti pieni e punti vuoti fuori dal riquadro (non è un rettangolo)
      var pieni = 0, vuoti = 0;
      for (var t = 0.05; t < 0.95; t += 0.05) { var v1 = a(F + bw * t, Fy * 0.5); if (v1 > 128) pieni++; else if (v1 < 20) vuoti++; }
      if (!pieni || !vuoti) return "il bordo di sopra della chiazza è dritto (pieni " + pieni + ", vuoti " + vuoti + ")";
      // le gocce: sotto il riquadro qualcosa cola, ma non tutto
      var gp = 0, gv = 0;
      for (var t2 = 0.02; t2 < 0.98; t2 += 0.01) { var v2 = a(F + bw * t2, Fy + bh + 10.5 * sy); if (v2 > 128) gp++; else if (v2 < 20) gv++; }
      if (!gp || !gv) return "niente gocce che colano (piene " + gp + ", vuote " + gv + ")";
      // la scritta della risposta è coperta (la melma è piena al centro)
      if (quante == null && a(F + bw / 2, Fy + bh / 2) < 200) return "il centro di una chiazza è già trasparente";   // (appena arrivata)
    }
    return "";
  };
  // una risposta col dito (si toglie quello che c'è sopra); torna true quando il tocco sulla risposta è partito
  X.rispondi = function (w, i) {
    var box = w.document.querySelector(".quiz-vdom.on"); if (!box) return false;
    if (box.classList.contains("scrive")) return false;   // (✍️ la domanda si sta ancora scrivendo: le risposte non ci sono)
    var risp = box.querySelector(".quiz-risp"); if (!risp || risp.classList.contains("chiuse")) return false;
    if (box.querySelector(".quiz-fumo:not(.via)")) return false;
    X.strofina(w);
    var b = box.querySelectorAll(".quiz-r")[i]; if (!b || b.disabled) return false;
    var g = b.querySelector(".quiz-ghiaccio:not(.rotto)") || box.querySelector(".quiz-risp > .quiz-ghiaccio:not(.rotto)");   // (dal 5 dic 2026 sera una lastra su ogni riquadro; prima una sola su tutte)
    if (g) { for (var k = 0; k < 4; k++) g.dispatchEvent(new w.PointerEvent("pointerdown", { bubbles: true, cancelable: true, pointerId: 3 })); return false; }
    b.click();
    return true;
  };
  // la partita online fino alla classifica
  X.gioca = async function (C, opz) {
    opz = opz || {};
    var giri = 0, controllati = {}, saldo = opz.saldo || {};   // (opz.saldo: i punti di partenza, se la prova comincia a metà partita)
    while (vm(C).fase === "gioco" && giri++ < 1500) {
      var v = vm(C);
      if (v.passo === "voto" && !controllati["v" + v.giro]) {
        controllati["v" + v.giro] = 1;
        if (opz.voto) await opz.voto(v);
        else (v.players || []).forEach(function (p) { var n = p.nome === "IL PAPPONE" ? "Paky" : p.nome; if (!p.via) X.vota(F(n), 0); });
      }
      if (v.passo === "argomento" && opz.argomento && !controllati["a" + v.giro]) { controllati["a" + v.giro] = 1; await opz.argomento(v); }
      if (v.passo === "poteri") {   // ⚡ prima il compito della prova, poi «Non tiro» per chi deve ancora decidere
        if (opz.poteri && !controllati["p" + v.nq]) { controllati["p" + v.nq] = 1; await opz.poteri(v); }
        else (v.players || []).forEach(function (p) { if (!p.via && (v.scelgono || []).indexOf(p.id) >= 0) X.nonTiro(F(p.nome === "IL PAPPONE" ? "Paky" : p.nome)); });
      }
      if (v.passo === "domanda" && v.dom) {
        var h = H(C), g = h && h.dom && h.dom.k === v.dom.k ? h.dom.g : null;
        if (g != null) (v.players || []).forEach(function (p, i) {
          if (p.via || risposto(C, p.id)) return;
          var n = p.nome === "IL PAPPONE" ? "Paky" : p.nome, w = F(n);
          var sc = opz.scegli ? opz.scegli(n, v, g, i) : (n === "Paky" ? g : (g + i) % 4);
          if (sc == null || !w) return;
          X.rispondi(w, sc);
        });
        if (opz.domanda && g != null && !controllati["d" + v.nq]) { controllati["d" + v.nq] = 1; await opz.domanda(v, g); }
      }
      if (v.passo === "risultato" && v.ris && !controllati["r" + v.nq]) {
        controllati["r" + v.nq] = 1; controllaPunti(C, v, saldo);
        if (opz.risultato) await opz.risultato(v);
      }
      await W.dorme(120);
    }
    if (vm(C).fase !== "fine") no("la partita non arriva alla classifica (categoria " + vm(C).giro + ", passo " + vm(C).passo + ")");
    return saldo;
  };
  // i punti: giusta = da 0 a +500 a passi di 10, sbagliata = da 0 a −500, nessuna risposta = niente; il totale torna
  function controllaPunti(C, v, saldo) {
    Object.keys(v.ris.scelte).forEach(function (id) {
      var pt = v.ris.presi[id] || 0, giusta = v.ris.scelte[id] === v.ris.g;
      if (pt % 10 !== 0 || Math.abs(pt) > 500) no("punti strani a " + nomeDi(C, id) + ": " + pt);
      if (giusta && pt < 0) no(nomeDi(C, id) + " ha risposto giusto ma perde " + pt);
      if (!giusta && pt > 0) no(nomeDi(C, id) + " ha sbagliato ma prende " + pt);
      saldo[id] = (saldo[id] || 0) + pt;
    });
    Object.keys(v.ris.presi).forEach(function (id) { if (v.ris.scelte[id] == null) no(nomeDi(C, id) + " non ha risposto ma ha " + v.ris.presi[id] + " punti"); });
    (v.players || []).forEach(function (p) { if ((saldo[p.id] || 0) !== p.punti) no("i punti di " + p.nome + " non tornano (" + p.punti + " invece di " + (saldo[p.id] || 0) + ")"); });
  }
  // 🟢💣🧊 i tre malus insieme sul telefono di Luca: nessun tocco finisce su una risposta per sbaglio, e si risponde in tempo
  X.treMalus = async function (C, L, g, idL, nomi) {
    var d = L.document, box = d.querySelector(".quiz-vdom.on"), t0 = Date.now();
    if (!await W.aspetta(function () { return box.querySelector(".quiz-melma") && box.querySelectorAll(".quiz-bomba").length === BOMBE && box.querySelector(".quiz-ghiaccio"); }, 3000))
      return no("Luca non ha melma, " + BOMBE + " bombe e ghiaccio («" + box.className + "»)");
    var tc = (box.querySelector(".quiz-colpi") || {}).textContent || "";
    nomi.forEach(function (s) { if (tc.indexOf(s) < 0) no("Luca non legge «" + s + "» («" + tc + "»)"); });
    // la melma (dal 5 dic 2026): una chiazza per risposta, la domanda si legge (le bombe possono passarci sopra: si guarda quando c'è posto)
    var em = ""; await W.aspetta(function () { em = X.controllaMelma(L); return !em || !/coperta/.test(em); }, 3000);
    if (em) no("melma di Luca: " + em);
    // una bomba passa sopra una risposta: il dito prende la bomba
    var colpo = await W.aspetta(function () {
      var rs = [].slice.call(box.querySelectorAll(".quiz-r"));
      return [].slice.call(box.querySelectorAll(".quiz-bomba")).map(function (b) { var r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })
        .filter(function (p) { return rs.some(function (x) { var rr = x.getBoundingClientRect(); return p.x > rr.left && p.x < rr.right && p.y > rr.top && p.y < rr.bottom; }); })[0] || null;
    }, 9000);
    if (!colpo) no("nessuna bomba passa sopra una risposta");
    else {
      var el = X.tocca(L, colpo.x, colpo.y);
      if (!el || !el.closest(".quiz-bomba")) no("sopra la risposta, nel punto della bomba, il dito tocca «" + (el && (el.className || el.tagName)) + "»");
      await W.dorme(250);
      if (!box.querySelector(".quiz-fumo")) no("la bomba toccata non fa il fumo");
      if (risposto(C, idL)) no("toccando la bomba è partita una risposta");
      box.querySelectorAll(".quiz-r")[g].click(); await W.dorme(250);
      if (risposto(C, idL)) no("col fumo si risponde lo stesso");
      if (!await W.aspetta(function () { return !box.querySelector(".quiz-fumo:not(.via)"); }, 4000)) no("il fumo non va via");
    }
    // la melma: si strofina
    X.strofina(L);
    if (!await W.aspetta(function () { return !box.querySelector(".quiz-melma:not(.via)"); }, 1500)) no("la melma non va via strofinando");
    if (risposto(C, idL)) no("strofinando la melma è partita una risposta");
    // il ghiaccio: 4 tocchi veri sul punto della risposta giusta; li prende il ghiaccio, non la risposta
    var bg = box.querySelectorAll(".quiz-r")[g], colpi = 0;
    for (var prova = 0; prova < 30 && colpi < 4; prova++) {
      var pt = X.libero(L, bg); if (!pt) { await W.dorme(120); continue; }
      var top = d.elementFromPoint(pt.x, pt.y);
      if (!top || !top.closest(".quiz-ghiaccio")) { no("sopra la risposta col ghiaccio il dito tocca «" + (top && (top.className || top.tagName)) + "»"); break; }
      X.tocca(L, pt.x, pt.y); colpi++;
      await W.dorme(110);
      if (colpi < 4 && risposto(C, idL)) no("un tocco sul ghiaccio è diventato una risposta");
    }
    if (bg.querySelector(".quiz-ghiaccio:not(.rotto)")) no("dopo 4 tocchi il ghiaccio della risposta non si rompe");
    if (box.querySelectorAll(".quiz-ghiaccio:not(.rotto)").length !== 3) no("rotto il ghiaccio di una risposta, le altre non sono più nel ghiaccio (" + box.querySelectorAll(".quiz-ghiaccio:not(.rotto)").length + " lastre intere)");
    if (risposto(C, idL)) no("il tocco che rompe il ghiaccio è diventato una risposta");
    await W.dorme(380);
    // il tocco vero sulla risposta giusta, dove non passa una bomba
    var fatto = false;
    for (var p2 = 0; p2 < 20 && !fatto; p2++) {
      var q2 = X.libero(L, bg); if (!q2) { await W.dorme(120); continue; }
      var t2 = d.elementFromPoint(q2.x, q2.y);
      if (t2 && bg.contains(t2)) { X.tocca(L, q2.x, q2.y); fatto = true; }
      else await W.dorme(120);
    }
    if (!fatto || !await W.aspetta(function () { return risposto(C, idL); }, 2000)) return no("Luca coi 3 malus non riesce a rispondere");
    var h = H(C), r = h && h.risp[idL];
    return { ms: r ? r.ms : null, test: Date.now() - t0, lim: TEMPI.fermo + TEMPI.scende };
  };

  COPIONE.aggiungi(ID + "-b1", { nome: NOME + ": online in 4, il voto, i punti col meno, 3 malus sulla stessa persona, una volta per categoria, chi guarda, chi arriva tardi", fai: async function () {
    var U = await W.apriTel("Ugo", { x: 740 });
    if (!await W.aspetta(function () { return U.document.querySelectorAll(".tessera").length > 5; }, 8000)) no("la home di Ugo non ha le tessere");
    if (tessera(U)) no("Ugo vede la tessera di «" + NOME + "»: il gioco deve nascere nascosto (GIOCHI_NASCOSTI in js/core.js)");
    var amici = ["Giulia", "Luca", "Marco"], Z = await X.stanza(amici, 2), C = Z.C, P = Z.P, tutti = ["Paky"].concat(amici);
    await X.comincia(C, P);
    if (!await W.aspetta(function () { return tutti.every(function (n) { return F(n).document.querySelectorAll(".quiz-vvoto.on .quiz-opz").length === 3; }); }, 8000)) no("non tutti vedono le 3 categorie da votare");
    var h0 = H(C);
    Object.keys(h0.mani).forEach(function (id) { var m = h0.mani[id]; if (m.length !== 4 || new Set(m).size !== 4) no(nomeDi(C, id) + " non ha 4 malus diversi (" + m.join(",") + ")"); });
    var idL = chi(C, "Luca").id, idG = chi(C, "Giulia").id, idP = chi(C, "Paky").id, cat1 = null, opz1 = null, cat2 = null;
    var luceVista = false, tre = null, giaColpito = "", nuovaCat = "", ugoMani = null, tiriDina = "", okDina = false;
    // Dina guarda col link
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555, prima: prima(2) });
    var D = F("Dina");
    if (!await W.aspetta(function () { return scena(D) && D.document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita con la targhetta del core («" + T(D).slice(0, 140) + "»)");
    await X.gioca(C, {
      voto: async function (v) {
        if (v.giro === 1) {   // pari: 2 e 2 → la luce salta e sceglie
          opz1 = v.opz.slice();
          X.vota(P, 0); X.vota(F("Giulia"), 0); X.vota(F("Luca"), 1); X.vota(F("Marco"), 1);
          var dO = D.document.querySelectorAll(".quiz-vvoto.on .quiz-opz"); if (dO.length && !dO[0].disabled) no("Dina che guarda può votare");
          if (!await W.aspetta(function () { return vm(C).passo === "scelta"; }, 4000)) no("dopo i 4 voti non si chiude il voto");
          var v2 = vm(C); if (!v2.luce || v2.luce.seq.length < 2) no("a pari voti la luce non salta (" + JSON.stringify(v2.luce) + ")");
          luceVista = !!await W.aspetta(function () { return P.document.querySelector(".quiz-opz.luce"); }, 1500);
          if (!await W.aspetta(function () { return P.document.querySelector(".quiz-opz.vince"); }, 3000)) no("la carta che vince non si accende");
          if (!await W.aspetta(function () { return vm(C).passo === "argomento"; }, 4000)) no("dopo la luce non arriva la categoria");
          cat1 = vm(C).cat;
          if ([opz1[0], opz1[1]].indexOf(cat1) < 0) no("a pari voti vince «" + cat1 + "», che non era tra le pari");
        } else {   // la più votata
          if (v.opz.indexOf(cat1) >= 0) no("la categoria già giocata («" + cat1 + "») torna nel voto");
          var u = chi(C, "Ugo"); if (!u) no("alla 2ª categoria Ugo non è entrato"); else {
            if (u.punti !== 0) no("Ugo entra con " + u.punti + " punti");
            ugoMani = (H(C).mani[u.id] || []).length; if (ugoMani !== 4) no("Ugo entra con " + ugoMani + " malus, non 4");
          }
          X.vota(P, 2); X.vota(F("Giulia"), 2); X.vota(F("Marco"), 2); X.vota(F("Luca"), 0);
          if (!await W.aspetta(function () { return vm(C).passo === "argomento"; }, 7000)) no("la 2ª categoria non arriva");
          cat2 = vm(C).cat; if (cat2 !== v.opz[2]) no("vince «" + cat2 + "» ma la più votata era «" + v.opz[2] + "»");
        }
      },
      argomento: async function (v) {
        if (v.giro === 1) {   // alla prima domanda della partita niente poteri: si vedono (tutte le tesserine piene), si mandano dalla domanda 2
          if (vm(C).puo) no("all'annuncio della 1ª categoria si possono mandare poteri");
          await W.dorme(150);
          if (vis(P, ".quiz-pcarta") || vis(P, "button.quiz-carta")) no("all'annuncio della 1ª categoria Paky ha i poteri da mandare");
          if (!/dalla domanda 2/.test((P.document.querySelector(".quiz-vassoio") || {}).textContent || "")) no("Paky non legge che i poteri si mandano dalla domanda 2");
          var vuote = await X.tessereVuote(P); if (vuote) no("all'annuncio le tesserine dei poteri di Paky: " + vuote);
        }
      },
      poteri: async function (v) {
        if (v.giro === 1 && v.ndP === 2) {   // tre poteri su Luca, coi nomi (melma da Paky, bombe da Giulia, ghiaccio da Marco); Luca il tarlo a Giulia
          if (vis(D, ".quiz-vpot.on .quiz-pcarta")) no("Dina che guarda ha i poteri da mandare");
          var m1 = { Paky: "melma", Giulia: "bombe", Marco: "ghiaccio", Luca: "tarlo" };
          Object.keys(m1).forEach(function (n) { tiene(C).__quizMani(chi(C, n).id, [m1[n], "giostra"]); });
          for (var n0 of ["Paky", "Giulia", "Marco"]) { var e = await X.tira(F(n0), m1[n0], "Luca"); if (e) no(n0 + " non manda " + m1[n0] + " a Luca: " + e); }
          if ((vm(C).pieni || []).indexOf(idL) < 0) no("dopo 3 poteri Luca non è «pieno»");
          // chi ha mandato cosa a chi si vede: Dina in grande, Luca nella riga sotto
          var vD = await W.aspetta(function () { var t = (D.document.querySelector(".quiz-vpot.on .quiz-pvetrina") || {}).textContent || ""; return /IL PAPPONE → Luca/.test(t) && /Giulia → Luca/.test(t) && /Marco → Luca/.test(t) ? t : null; }, 2500);
          if (!vD) no("Dina che guarda non vede chi manda i poteri a chi («" + testoPot(D).slice(0, 160) + "»)");
          var vL = await W.aspetta(function () { var t = (F("Luca").document.querySelector(".quiz-vpot.on .quiz-ptiri") || {}).textContent || ""; return /IL PAPPONE → te/.test(t) && /Marco → te/.test(t) ? t : null; }, 2500);
          if (!vL) no("Luca non vede chi gli manda i poteri («" + testoPot(F("Luca")).slice(0, 160) + "»)");
          var eL = await X.tira(F("Luca"), "tarlo", "Giulia"); if (eL) no("Luca non manda il tarlo a Giulia: " + eL);
        }
        if (v.giro === 1 && v.ndP === 3) {   // stessa categoria: Paky ha già colpito Luca → spento col perché, «‹ Indietro»
          tiene(C).__quizMani(idP, ["giostra"]); tiene(C).__quizMani(idG, ["tarlo"]);
          giaColpito = await X.tira(P, "giostra", "Luca");
          if (!/^spento/.test(giaColpito) || !/Già colpito/.test(giaColpito) || !/alla prossima categoria/.test(giaColpito)) no("Paky può colpire Luca due volte nella stessa categoria («" + giaColpito + "»)");
          var ind = P.document.querySelector(".quiz-vpot.on .quiz-pindietro"); if (ind) ind.click(); else no("Paky non ha «‹ Indietro»");
          await W.dorme(150);
          if (vis(P, ".quiz-vpot.on .quiz-ptok") || !vis(P, ".quiz-vpot.on .quiz-pcarta")) no("«‹ Indietro» non torna ai poteri di Paky");
          // anche una mossa diretta (dal telefono di Giulia, che ha già colpito Luca con le bombe) non passa
          var prima0 = H(C).colpi.length;
          tiene(C).__quizMossa(idG, { a: "tira", m: "tarlo", chi: idL });
          if (H(C).colpi.length !== prima0) no("Giulia colpisce Luca due volte nella stessa categoria con una mossa diretta");
          var e3 = await X.tira(P, "giostra", "Giulia"); if (e3) no("Paky non manda la giostra a Giulia: " + e3);
        }
        if (v.giro === 2 && v.ndP === 1) {   // categoria nuova: Paky può colpire di nuovo Luca
          tiene(C).__quizMani(idP, ["fretta"]);
          nuovaCat = await X.tira(P, "fretta", "Luca");
          if (nuovaCat) no("alla categoria nuova Paky non può colpire Luca: " + nuovaCat);
        }
      },
      scegli: function (n, v, g) {
        if (v.nq === 1) return n === "Giulia" ? (g + 1) % 4 : n === "Luca" ? null : g;   // Giulia sbaglia subito, Luca non risponde
        if (v.nq === 2 && n === "Luca") return null;   // Luca risponde da solo, coi 3 malus (sotto)
        return n === "Paky" ? g : n === "Giulia" ? (g + 2) % 4 : g;
      },
      domanda: async function (v, g) {
        if (v.nq === 1 && (v.colpi || []).length) no("alla prima domanda c'è già un malus");
        if (v.nq === 1) {   // Ugo arriva adesso (mentre si risponde): guarda e entra alla categoria dopo
          await W.apriTel("Ugo", { hash: "gioco=" + ID + "&stanza=" + C, x: 740, prima: prima(2) });
          if (!await W.aspetta(function () { return (vm(C).prossimi || []).some(function (p) { return p.nome === "Ugo"; }) || chi(C, "Ugo"); }, 8000)) no("Ugo arrivato a metà non aspetta la categoria dopo");
          if (chi(C, "Ugo") && vm(C).giro === 1) no("Ugo arrivato a metà è entrato subito in partita");
        }
        if (v.nq === 2) {
          var miei = (v.colpi || []).filter(function (c) { return c.a === idL; });
          if (miei.length !== 3) return no("alla domanda 2 Luca ha " + miei.length + " malus, non 3");
          // (✍️ i poteri sui punteggi si vedono quando escono le risposte)
          await W.aspetta(function () { return ["Paky", "Giulia", "Dina"].every(function (n) { var b = F(n).document.querySelector(".quiz-vdom.on"); return b && !b.classList.contains("scrive"); }); }, 4000);
          if (!await W.aspetta(function () { X.rispondi(P, g); return risposto(C, chi(C, "Paky").id); }, 3000)) no("Paky non riesce a rispondere");   // (prima delle risposte uscite il giro qui sopra non ha potuto)
          ["Paky", "Giulia", "Dina"].forEach(function (n) { var w = F(n), c = [].find.call(w.document.querySelectorAll(".quiz-chip"), function (x) { return /Luca/.test(x.textContent); }); if (!c || c.querySelectorAll(".mal img,.mal .quiz-emo").length !== 3) no(n + " non vede i 3 malus sulla targhetta di Luca"); });
          if (D.document.querySelector(".quiz-melma,.quiz-bomba,.quiz-ghiaccio")) no("Dina che guarda ha i malus di Luca sullo schermo");
          // 👀 Dina che guarda: chi ha tirato a chi (i 3 su Luca e il tarlo di Luca a Giulia), breve (chi gioca no)
          var avD = await W.aspetta(function () { var s = D.document.querySelector(".quiz-avviso span.tiri"); return s && s.querySelectorAll(".quiz-tiro").length === 4 ? s : null; }, 2500);
          if (!avD) no("Dina che guarda non vede chi ha tirato i malus («" + ((D.document.querySelector(".quiz-avviso") || {}).textContent || "") + "»)");
          else { tiriDina = avD.textContent; if (!/IL PAPPONE → Luca/.test(tiriDina) || !/Giulia → Luca/.test(tiriDina) || !/Marco → Luca/.test(tiriDina) || !/Luca → Giulia/.test(tiriDina)) no("Dina legge male chi ha tirato a chi («" + tiriDina + "»)"); }
          if (avD) { var t0 = avD.querySelector(".quiz-tiro"), cs = t0 && D.getComputedStyle(t0); if (!cs || cs.opacity !== "1" || cs.backgroundColor !== "rgba(0, 0, 0, 0)") no("le scritte di chi tira a chi non si vedono (opacità " + (cs && cs.opacity) + ")"); var hA = avD.getBoundingClientRect().height; if (hA > 110) no("il riquadro di chi tira a chi è alto " + Math.round(hA) + " px"); }
          ["Paky", "Giulia", "Luca", "Marco"].forEach(function (n) { if (F(n).document.querySelector(".quiz-avviso span.tiri")) no(n + " che gioca vede la riga dei tiri di chi guarda"); });
          // la ✓ di chi ha già risposto: Paky sì, Luca (non ancora) no; chi gioca non ha la ✓; le risposte degli altri mai prima del tempo
          okDina = !!await W.aspetta(function () { return okVista(D, /IL PAPPONE/); }, 3000);
          if (!okDina) no("Dina non vede la ✓ di Paky, che ha già risposto");
          if (okVista(D, /Luca/)) no("Dina vede la ✓ su Luca, che non ha ancora risposto");
          if (okVista(F("Giulia"), /IL PAPPONE/) || okVista(P, /Giulia/)) no("chi gioca vede la ✓ sui punteggi");
          if (vm(C).ris) no("durante la domanda la foto ha già le risposte");
          if (D.document.querySelector(".quiz-vdom.on .quiz-r.scelta,.quiz-vdom.on .quiz-r.giusta,.quiz-vdom.on .quiz-r.sbagliata")) no("Dina vede le risposte degli altri prima del tempo");
          tre = await X.treMalus(C, F("Luca"), g, idL, ["Melma da IL PAPPONE", "Bombe da Giulia", "Ghiaccio da Marco"]);
          if (tre && tre.ms != null && tre.ms >= tre.lim) no("Luca coi 3 malus risponde fuori tempo (" + tre.ms + " ms)");
        }
        var bD = D.document.querySelector(".quiz-vdom.on .quiz-risp"); if (bD && !bD.classList.contains("guardo")) no("le risposte di Dina che guarda si possono toccare");
      },
      risultato: async function (v) {
        if (v.nq === 1) {
          if (v.ris.presi[idG] !== -500) no("Giulia ha sbagliato subito ma prende " + v.ris.presi[idG] + " (non −500)");
          if (v.ris.scelte[idL] != null || v.ris.presi[idL]) no("Luca non ha risposto ma ha " + v.ris.presi[idL]);
          if (!await W.aspetta(function () { return /−500/.test((F("Giulia").document.querySelector(".quiz-esito") || {}).textContent || ""); }, 1500)) no("Giulia non legge «−500»");
          if (vm(C).puo) no("al risultato della 1ª domanda si possono ancora mandare poteri (si mandano nella loro schermata)");
        }
        if (v.nq === 2) {
          if (!(v.ris.presi[idL] > 0)) no("Luca coi 3 malus ha risposto giusto ma prende " + v.ris.presi[idL]);
          var tiri = (P.document.querySelector(".quiz-tiri") || {}).textContent || "";
          if (!/Luca/.test(tiri) || !/Giulia/.test(tiri)) no("nel risultato non si vede chi ha tirato a chi («" + tiri + "»)");
        }
      }
    });
    if (!luceVista) no("a pari voti la luce non si vede saltare sul telefono");
    if (!await W.aspetta(function () { return tutti.concat(["Ugo"]).every(function (n) { return /Classifica/.test(T(F(n))); }); }, 8000)) no("non tutti vedono la classifica");
    var cl = vm(C).classifica || [];
    if (!cl.length) no("classifica vuota");
    for (var i = 1; i < cl.length; i++) if (cl[i].punti > cl[i - 1].punti) no("classifica in disordine");
    var pk = cl.filter(function (r) { return r.nome === "IL PAPPONE"; })[0]; if (!pk || pk.giuste < 6) no("Paky ha risposto sempre giusto ma ha " + (pk ? pk.giuste : "?") + " giuste");
    var gi = cl.filter(function (r) { return r.nome === "Giulia"; })[0]; if (!gi || gi.punti >= 0) no("Giulia ha sempre sbagliato ma ha " + (gi ? gi.punti : "?") + " punti (doveva andare sotto zero)");
    if (!/−/.test(T(F("Giulia")))) no("nella classifica di Giulia non c'è il punteggio sotto zero");
    if (!await W.aspetta(function () { var b = P.document.querySelector(".fine-tasti"); return b && b.querySelectorAll("button").length; }, 6000)) no("l'host non ha i tasti di fine del core");
    var b = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll("button"), function (x) { return /Nuova partita|Rivincita/.test(x.textContent) && x.offsetParent; }); }, 6000);
    if (!b) no("l'host non ha «Nuova partita»");
    b.click();
    if (!await W.aspetta(function () { return vm(C).fase === "lobby" && amici.concat(["Ugo"]).every(function (n) { return chi(C, n); }); }, 12000))
      no("alla nuova partita non sono tutti in saletta (dentro: " + (vm(C).players || []).map(function (p) { return p.nome; }).join(", ") + ")");
    errori();
    return "voto pari → luce (" + cat1 + "), poi la più votata (" + cat2 + ") · Giulia −500 · Luca coi 3 malus risponde dopo " + (tre ? (tre.ms / 1000).toFixed(1) + " s (prova " + (tre.test / 1000).toFixed(1) + " s)" : "?") +
      " · già colpito: «" + giaColpito + "» · Dina vede la ✓ (" + (okDina ? "sì" : "no") + ") e «" + tiriDina + "» · Ugo dentro con " + ugoMani + " malus · " + cl.map(function (r) { return r.nome + " " + r.punti; }).join(", ");
  } });

  COPIONE.aggiungi(ID + "-b3", { nome: NOME + ": 🧪 Prova da solo di IL PAPPONE coi Bot, fino alla classifica", fai: async function () {
    var TS = { scrivi: 30, voto: 3000, tutti: 300, luce: 800, vince: 400, arg: 2200, arg1: 700, fermo: 2500, scende: 5000, fermoF: 1500, scendeF: 2500, grazia: 500, ris: 3500, ris3: 700, fumo: 900, poteri: 4000, poteriTutti: 300 };
    // Giulia (un profilo qualunque) dal link del gioco: niente «Prova da solo»
    var G = await W.apriTel("Giulia", { x: 370, hash: "gioco=" + ID });
    await W.dorme(1500);
    if (/Prova da solo/.test(T(G))) no("Giulia vede «Prova da solo» (" + A.modiVisti(G).join(" / ") + ")");
    W.spegni("Giulia");
    var w = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: function (x) { x.__QUIZ_TEMPI = TS; } });
    var xp = 0, conti = 0, trofeiProva = [];
    W.__spiaProgressi = function (nome, a) { if (a[1] === ID) trofeiProva.push([nome, a[2]]); };
    var tess = await W.aspetta(function () { return tessera(w); }, 6000); if (!tess) no("IL PAPPONE non ha la tessera del Quiz");
    tess.click();
    if (!await W.aspetta(function () { return W.clicca(w, /Prova da solo/, ".modo-grande"); }, 8000)) no("IL PAPPONE non vede «Prova da solo» (" + A.modiVisti(w).join(" / ") + ")");
    if (!await W.aspetta(function () { return w.__quizH && w.__quizH() && w.__quizH().fase === "gioco"; }, 10000)) no("la prova non parte («" + T(w).slice(0, 140) + "»)");
    if (w.document.querySelector(".saletta-schermo")) no("la prova passa dalla saletta");
    var aggXp = w.SGNube.aggiungiXp, contaP = w.SGNube.contaPartita;
    w.SGNube.aggiungiXp = function () { xp++; return aggXp.apply(this, arguments); };
    if (contaP) w.SGNube.contaPartita = function () { conti++; return contaP.apply(this, arguments); };
    var h = w.__quizH(), IO = h.players[0].id, bots = h.players.filter(function (p) { return p.bot; });
    if (bots.length !== 3) no("i Bot sono " + bots.length + ", non 3");
    if (bots.some(function (b) { return /^Bot \d/.test(b.nome); })) no("i Bot non hanno i nomi del gruppo fisso (" + bots.map(function (b) { return b.nome; }).join(", ") + ")");
    if (h.giri !== 5) no("la prova non è di 5 categorie (15 domande): " + h.giri);
    var nomiB = bots.map(function (b) { return b.nome; }), idB = bots.map(function (b) { return b.id; });
    var scrittiB = 0, votiBot = 0, rispBot = 0, giusteBot = 0, sbagliateBot = 0, suDiMe = {}, mioTiro = "", vistoSuBot = false, nd = 0, viste = {}, melmaOk = 0;
    var fino = Date.now() + 420000;
    while (Date.now() < fino) {
      h = w.__quizH();
      if (h.fase === "fine") break;
      if (h.passo === "voto") {
        idB.forEach(function (id) { if (h.voti[id] && !viste["v" + h.giro + id]) { viste["v" + h.giro + id] = 1; votiBot++; } });
        if (!h.voti[IO]) X.vota(w, 0);
      }
      if (h.passo === "domanda" && h.dom) {
        if (!viste["d" + h.nq]) { viste["d" + h.nq] = 1; nd++; h.colpiOra.forEach(function (c) { if (c.a === IO && idB.indexOf(c.da) >= 0) suDiMe[c.m] = (suDiMe[c.m] || 0) + 1; if (idB.indexOf(c.a) >= 0 && c.da === IO) vistoSuBot = true; }); }
        // la melma dei Bot su Paky: una chiazza per risposta, come online
        if (!viste["m" + h.nq] && h.colpiOra.some(function (c) { return c.a === IO && c.m === "melma"; })) {
          viste["m" + h.nq] = 1;
          var em3 = ""; await W.aspetta(function () { em3 = X.controllaMelma(w); return !em3; }, 2500);
          if (em3) no("melma dei Bot su Paky: " + em3); else melmaOk++;
        }
        // ✍️ i Bot rispondono solo dopo che sono uscite le risposte
        if (Date.now() < h.esce) { scrittiB++; if (idB.some(function (id) { return h.risp[id]; })) no("un Bot ha risposto mentre la domanda si scriveva"); }
        if (!h.risp[IO]) X.rispondi(w, h.dom.g);
      }
      if (h.passo === "risultato" && h.ris && !viste["r" + h.nq]) {
        viste["r" + h.nq] = 1;
        idB.forEach(function (id) { if (h.ris.scelte[id] == null) return; rispBot++; if (h.ris.scelte[id] === h.ris.g) giusteBot++; else sbagliateBot++; });
      }
      if (h.passo === "poteri" && !viste["p" + h.nq]) {
        viste["p" + h.nq] = 1;
        // alla prima schermata dei poteri Paky manda un potere a un Bot (col dito: il potere, poi il nome); dopo «Non tiro»
        if (!mioTiro && (h.mani[IO] || []).length && !h.tirato[IO]) {
          // il Bot con meno malus in arrivo, e un malus che non ha già
          var ord = bots.slice().sort(function (x, y) { return h.colpi.filter(function (c) { return c.a === x.id; }).length - h.colpi.filter(function (c) { return c.a === y.id; }).length; });
          var bers = ord[0], su = h.colpi.filter(function (c) { return c.a === bers.id; }).map(function (c) { return c.m; });
          var tipo = (h.mani[IO] || []).filter(function (m) { return su.indexOf(m) < 0; })[0];
          var e = tipo ? await X.tira(w, tipo, bers.nome) : "niente malus da tirare";
          mioTiro = e ? "ERR " + e : tipo + " a " + bers.nome;
        } else await W.aspetta(function () { return X.nonTiro(w) || w.__quizH().passo !== "poteri"; }, 3000);
      }
      await W.dorme(150);
    }
    if (w.__quizH().fase !== "fine") no("la prova non arriva alla classifica (categoria " + w.__quizH().giro + ", passo " + w.__quizH().passo + ")");
    if (nd !== 15) no("le domande sono " + nd + ", non 15");
    if (votiBot < 10) no("i Bot hanno votato solo " + votiBot + " volte su 15");
    if (!giusteBot || !sbagliateBot) no("i Bot rispondono solo giusto o solo sbagliato (giuste " + giusteBot + ", sbagliate " + sbagliateBot + ")");
    var tiriSuDiMe = Object.keys(suDiMe).reduce(function (a, k) { return a + suDiMe[k]; }, 0);
    if (tiriSuDiMe < 2) no("i Bot hanno tirato a Paky solo " + tiriSuDiMe + " malus");
    if (!BOT_VISTI_OK(suDiMe)) no("su Paky non è arrivato nessuno tra melma, bombe e ghiaccio (" + JSON.stringify(suDiMe) + ")");
    if (/^ERR/.test(mioTiro) || !mioTiro) no("Paky non riesce a tirare un malus a un Bot: " + mioTiro);
    if (!vistoSuBot) no("il malus di Paky non arriva sul Bot alla domanda dopo");
    if (!await W.aspetta(function () { return /Classifica/.test(T(w)); }, 6000)) no("Paky non vede la classifica");
    await W.dorme(800);
    if (xp || conti) no("la prova da solo ha dato XP o statistiche (XP " + xp + ", partite contate " + conti + ")");
    if (trofeiProva.length) no("la prova da solo ha salvato i trofei (" + JSON.stringify(trofeiProva[0]) + ")");
    W.__spiaProgressi = null;
    if (w.document.querySelector(".fine-tasti")) no("nella prova ci sono i tasti di fine dell'online");
    var cl = w.__quizH().classifica || [];
    if (cl.length !== 4) no("la classifica ha " + cl.length + " righe, non 4");
    var b = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll("button"), function (x) { return /Un'altra prova/.test(x.textContent) && x.offsetParent; }); }, 5000);
    if (!b) no("niente «↻ Un'altra prova»");
    var p0 = w.__quizH().partita;
    b.click();
    if (!await W.aspetta(function () { var hh = w.__quizH(); return hh.fase === "gioco" && hh.partita === p0 + 1 && hh.passo === "voto"; }, 8000)) no("«Un'altra prova» non ricomincia");
    // ‹ esce dalla prova (con la domanda)
    var esci = w.document.querySelector(".quiz-esci"); if (esci) esci.click();
    await W.dorme(300); W.clicca(w, /^Esci$/);
    if (!await W.aspetta(function () { return !w.document.querySelector(".quiz-scena"); }, 5000)) no("‹ non fa uscire dalla prova");
    errori();
    if (scrittiB < 5) no("la domanda che si scrive vista solo " + scrittiB + " volte coi Bot");
    return "Giulia non la vede · ✍️ i Bot aspettano le risposte (" + scrittiB + " sguardi mentre si scrive) · Paky contro " + nomiB.join(", ") + " · 15 domande · Bot: " + votiBot + " voti, " + giusteBot + " giuste e " + sbagliateBot + " sbagliate · su Paky " + JSON.stringify(suDiMe) + (melmaOk ? " (melma a chiazze vista " + melmaOk + " volte)" : "") + " · Paky tira " + mioTiro + " · classifica " + cl.map(function (r) { return r.nome + " " + r.punti; }).join(", ") + " · niente XP · un'altra prova riparte";
  } });
  function BOT_VISTI_OK(su) { return !!(su.melma || su.bombe || su.ghiaccio); }

  COPIONE.aggiungi(ID + "-b2", { nome: NOME + ": l'host ricarica mentre si risponde e poi si spegne (un amico porta avanti)", fai: async function () {
    var amici = ["Giulia", "Luca", "Marco"], Z = await X.stanza(amici, 2), C = Z.C, P = Z.P;
    await X.comincia(C, P);
    var idL = chi(C, "Luca").id;
    ["Paky", "Giulia", "Luca", "Marco"].forEach(function (n) { X.vota(F(n), 0); });
    // nella schermata dei poteri prima della 2ª domanda Giulia manda il tarlo a Luca; gli altri «Non tiro»
    if (!await W.aspetta(function () { return vm(C).passo === "poteri"; }, 40000)) no("non si arriva alla schermata dei poteri prima della 2ª domanda");
    P.__quizMani(chi(C, "Giulia").id, ["tarlo"]);
    var e = await X.tira(F("Giulia"), "tarlo", "Luca"); if (e) no("Giulia non manda il tarlo: " + e);
    for (var n2 of ["Paky", "Luca", "Marco"]) await W.aspetta(function () { return X.nonTiro(F(n2)) || vm(C).passo !== "poteri"; }, 3000);
    // alla 2ª domanda, mentre si risponde, Paky ricarica la pagina
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).nq === 2; }, 15000)) no("non si arriva alla 2ª domanda");
    // 🪞 una partita «di prima»: Marco ha ancora lo Specchio in mano e uno Specchio è in arrivo su Paky (lo Specchio non c'è più)
    var idM = chi(C, "Marco").id, h0 = H(C); h0.colpiOra.push({ m: "specchio", da: idM, a: h0.players[0].id }); P.__quizMani(idM, ["specchio", "melma"]);
    await W.dorme(900);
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
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && (vm(C).colpi || []).some(function (c) { return c.a === idL && c.m === "tarlo"; }); }, 30000)) no("dopo la ripresa la domanda non si rifà col tarlo su Luca (passo " + vm(C).passo + ")");
    var ns = Object.keys(saletta); if (ns.length) no(ns.join(", ") + " è passato dalla saletta");
    var hR = H(C), manoM = hR && (hR.mani[idM] || []);
    if (!hR) no("dopo la ripresa non trovo la partita");
    else {
      if ((vm(C).colpi || []).some(function (c) { return c.m === "specchio"; }) || hR.colpiOra.concat(hR.colpi).some(function (c) { return c.m === "specchio"; })) no("dopo la ripresa lo Specchio in arrivo c'è ancora");
      if (manoM.indexOf("specchio") >= 0 || manoM.length !== 2 || manoM.indexOf("melma") < 0) no("dopo la ripresa la mano di Marco è «" + manoM.join(", ") + "» (doveva essere la melma e un altro potere al posto dello Specchio)");
    }
    await W.dorme(600);
    W.spegni("Paky");
    if (!await W.aspetta(function () { var v = vm(C); return v.tiene && v.tiene !== "host" && v.fase === "gioco"; }, 45000)) no("l'host si è spento e nessuno porta avanti la partita");
    var vice = nomeDi(C, vm(C).tiene);
    if (!vice || amici.indexOf(vice) < 0) no("la partita la tiene «" + vice + "», che non è uno degli amici");
    if (!await W.aspetta(function () { return vm(C).passo !== "ripresa" || vm(C).fase === "fine"; }, 40000)) no(vice + " porta avanti la partita ma non si riparte");
    if (vm(C).fase === "gioco") await X.gioca(C, { scegli: function (n, v, g) { return g; } });
    if (!await W.aspetta(function () { return /Classifica/.test(T(F(amici[amici.length - 1]))); }, 8000)) no(amici[amici.length - 1] + " non vede la classifica");
    errori();
    return "ripresa dopo la ricarica (domanda rifatta, il tarlo resta su Luca; lo Specchio di una copia di prima: in arrivo sparisce, in mano diventa «" + (manoM || []).join(", ") + "») · l'host si spegne e " + vice + " porta avanti fino alla classifica";
  } });

  // quiz-b4 (5 dic 2026, la caccia ai difetti): online in 7 + Dina che guarda col link. Il «+500 / −380» resta sopra il numero dei punti, dentro il
  //          suo riquadro (prima saliva sopra la riga in alto e sui nomi vicini); in alto mai «Domanda 1 di 3» (lo dice la riga della categoria) e,
  //          per chi guarda col link, mai «Guardi» (lo dice la targhetta); all'annuncio della categoria tutti leggono solo «3 domande» (i poteri
  //          li spiega il vassoio); quando gli ALTRI mandano un potere i miei poteri non si rifanno; dopo il tiro niente avviso «Tirato a…» (la
  //          schermata dei poteri dice già «✅ Melma a Luca…»); nella classifica stretta il nome non si taglia e le giuste stanno accanto ai punti.
  COPIONE.aggiungi(ID + "-b4", { nome: NOME + ": la caccia ai difetti (il +500 nel suo riquadro, niente scritte doppie, le carte ferme, la classifica stretta)", fai: async function () {
    var amici = ["Giulia", "Luca", "Marco", "Sara", "Tom", "Bea"], Z = await X.stanza(amici, 1), C = Z.C, P = Z.P, tutti = ["Paky"].concat(amici), viste = {};
    await X.comincia(C, P);
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555, prima: prima(1) });
    var D = F("Dina");
    if (!await W.aspetta(function () { return scena(D) && D.document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita con la targhetta del core");
    var idL = chi(C, "Luca").id;
    function info(w) { return ((w.document.querySelector(".quiz-info") || {}).textContent || ""); }
    // la bolla dei punti dentro il suo riquadro, mai sulla riga in alto: guardata ogni 60 ms per tutta l'animazione
    async function bolle() {
      var fine = Date.now() + 2200, n = 0;
      while (Date.now() < fine) {
        tutti.concat(["Dina"]).forEach(function (nm) {
          var w = F(nm), ri = w.document.querySelector(".quiz-info"), rI = ri && ri.getBoundingClientRect();
          [].forEach.call(w.document.querySelectorAll(".quiz-bolla.su"), function (b) {
            if (+w.getComputedStyle(b).opacity < 0.05) return;
            var c = b.closest(".quiz-chip"), rb = b.getBoundingClientRect(), rc = c.getBoundingClientRect(), rp = c.querySelector("b").getBoundingClientRect(); n++;
            if (rb.top < rc.top - 1.5 || rb.bottom > rc.bottom + 1.5 || rb.right > rc.right + 1.5) viste["fuori dal riquadro (" + nm + ", " + b.textContent + ")"] = 1;
            if (rI && rb.bottom > rI.top && rb.top < rI.bottom && rb.left < rI.right && rb.right > rI.left) viste["sopra la riga in alto (" + nm + ")"] = 1;
            if (rb.left > rp.left + 1 || rb.right < rp.right - 1) viste["non copre tutto il numero dei punti (" + nm + ", " + b.textContent + ")"] = 1;
          });
        });
        await W.dorme(60);
      }
      return n;
    }
    var nBolle = 0, cartePrima = null, carteStesse = null, avvisoTiro = null;
    await X.gioca(C, {
      voto: async function (v) { tutti.forEach(function (n) { X.vota(F(n), 0); }); },
      argomento: async function (v) {
        await W.dorme(250);
        tutti.forEach(function (n) { var t = (F(n).document.querySelector(".quiz-adn") || {}).textContent; if (t !== "3 domande") no(n + " all'annuncio della categoria legge «" + t + "» (doveva essere solo «3 domande»)"); });
        var tD = (D.document.querySelector(".quiz-adn") || {}).textContent; if (tD !== "3 domande") no("Dina che guarda all'annuncio della categoria legge «" + tD + "» (doveva essere solo «3 domande»)");
      },
      scegli: function (n, v, g, i) { return i % 3 === 1 ? (g + 1) % 4 : g; },
      domanda: async function (v) {
        function lato(n) { return (F(n).document.querySelector(".quiz-dlato") || {}).textContent || ""; }
        await W.aspetta(function () { return tutti.every(function (n) { return /Domanda \d di 3/.test(lato(n)); }); }, 3000);
        tutti.forEach(function (n) { if (/Domanda/.test(info(F(n)))) no(n + " legge la domanda due volte: in alto «" + info(F(n)) + "»"); if (!/Domanda \d di 3/.test(lato(n))) no(n + " non legge «Domanda N di 3» accanto alla categoria («" + lato(n) + "»)"); });
        if (/Guardi/.test(info(D))) no("Dina che guarda col link legge «Guardi» in alto e nella targhetta («" + info(D) + "»)");
      },
      risultato: async function (v) {
        if (v.nq !== 1) return;
        nBolle = await bolle();
      },
      poteri: async function (v) {
        if (v.nq !== 1) return;
        // i poteri di Paky non si rifanno quando li mandano gli altri; dopo il suo tiro niente avviso «Tirato a…»
        P.__quizMani(chi(C, "Giulia").id, ["bombe", "tarlo"]); P.__quizMani(chi(C, "Marco").id, ["ghiaccio", "tarlo"]); P.__quizMani(chi(C, "Paky").id, ["melma", "tarlo"]);
        await W.aspetta(function () { return P.document.querySelectorAll(".quiz-vpot.on .quiz-pcarta").length === 2; }, 3000);
        await W.dorme(200);
        cartePrima = P.document.querySelector(".quiz-vpot.on .quiz-pcarta");
        var e1 = await X.tira(F("Giulia"), "bombe", "Luca"), e2 = await X.tira(F("Marco"), "ghiaccio", "Luca");
        if (e1 || e2) no("i poteri degli altri non partono: " + e1 + " " + e2);
        await W.dorme(300);
        carteStesse = !!cartePrima && cartePrima.isConnected && P.document.querySelector(".quiz-vpot.on .quiz-pcarta") === cartePrima;
        if (!carteStesse) no("quando Giulia e Marco mandano un potere, i poteri di Paky si rifanno tutti (lampeggio)");
        var e3 = await X.tira(P, "melma", "Luca"); if (e3) no("Paky non manda la melma: " + e3);
        await W.dorme(200);
        avvisoTiro = ((P.document.querySelector(".quiz-avviso") || {}).textContent || "");
        if (/Tirato a/.test(avvisoTiro)) no("dopo il tiro Paky legge due volte la stessa cosa: «" + avvisoTiro + "» e la schermata dei poteri");
        if (!/Melma a Luca/.test((P.document.querySelector(".quiz-vpot.on .quiz-pstato") || {}).textContent || "")) no("la schermata dei poteri di Paky non dice «Melma a Luca» («" + testoPot(P).slice(0, 140) + "»)");
      }
    });
    Object.keys(viste).forEach(function (k) { no("il +500 / −380 dei punti: " + k); });
    if (!nBolle) no("al risultato non si è vista nessuna bolla dei punti");
    if (!await W.aspetta(function () { return tutti.every(function (n) { return F(n).document.querySelector(".classifica"); }); }, 8000)) no("non tutti vedono la classifica");
    tutti.forEach(function (n) {
      var ol = F(n).document.querySelector(".classifica"); if (!ol.classList.contains("fitta")) no(n + ": in 7 la classifica non è quella stretta");
      [].forEach.call(ol.querySelectorAll("li"), function (li) {
        var nm = li.querySelector(".nome"), pt = li.querySelector(".punti");
        if (nm.scrollWidth > nm.clientWidth + 1) no(n + ": nella classifica il nome si taglia («" + nm.textContent + "»)");
        if (!/giust/.test(pt.textContent)) no(n + ": nella classifica le giuste non stanno accanto ai punti («" + pt.textContent + "»)");
      });
    });
    errori();
    return "bolle dei punti guardate " + nBolle + " volte, sempre nel loro riquadro · poteri di Paky fermi quando li mandano gli altri · niente «Tirato a…» · classifica stretta intera";
  } });

  // 🟢 quiz-b5 (5 dic 2026) la melma a chiazze: una per risposta, la domanda libera; strofinando il centro di un riquadro la sua chiazza
  //    va via; un tocco fermo su melma vera non risponde mai; dove era già pulito sì; le chiazze seguono la giostra e lo schermo che cambia
  //    misura; anche sul telefono di chi tiene la partita.
  COPIONE.aggiungi(ID + "-b5", { nome: NOME + ": la melma a chiazze sui riquadri delle risposte (pulire il centro, tocco fermo, giostra, schermo che cambia)", fai: async function () {
    var TL = Object.assign({}, TEMPI, { fermo: 12000, scende: 12000 });   // la domanda dura 24 s: la giostra gira ogni 2 s
    function primaL(w) { w.__QUIZ_TEMPI = TL; w.__QUIZ_GIRI = 1; }
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: primaL }), C = await W.apriStanza(P, NOME);
    for (var a0 = 0, am = ["Luca", "Marco"]; a0 < am.length; a0++) {
      await W.apriTel(am[a0], { hash: "gioco=" + ID + "&stanza=" + C, x: 370 * (a0 + 1), prima: primaL });
      var n0 = am[a0]; if (!await W.aspetta(function () { return !!chi(C, n0); }, 8000)) no(n0 + " non entra in saletta");
    }
    var L = F("Luca"), idL = chi(C, "Luca").id, idP = chi(C, "Paky").id;
    await X.comincia(C, P);   // (le carte si danno all'inizio: si cambiano dopo)
    P.__quizMani(idP, ["melma", "tarlo", "fretta", "bombe"]); P.__quizMani(chi(C, "Marco").id, ["giostra", "tarlo", "fretta", "bombe"]); P.__quizMani(idL, ["melma", "tarlo", "fretta", "bombe"]);
    ["Paky", "Luca", "Marco"].forEach(function (n) { X.vota(F(n), 0); });
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).dom && vm(C).nd === 1; }, 20000)) no("non arriva la 1ª domanda");
    var g = H(C).dom.g;
    ["Paky", "Luca", "Marco"].forEach(function (n) { X.rispondi(F(n), g); });
    if (!await W.aspetta(function () { return vm(C).passo === "poteri"; }, 35000)) no("dopo la 1ª domanda non arriva la schermata dei poteri");
    var e1 = await X.tira(P, "melma", "Luca"); if (e1) no("Paky non manda la melma a Luca: " + e1);
    var e2 = await X.tira(F("Marco"), "giostra", "Luca"); if (e2) no("Marco non manda la giostra a Luca: " + e2);
    if (!await W.aspetta(function () { return X.nonTiro(L) || vm(C).passo !== "poteri"; }, 3000)) no("Luca non ha «Non tiro»");
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).dom && vm(C).nd === 2; }, 20000)) no("non arriva la 2ª domanda");
    g = H(C).dom.g;
    var d = L.document, box = await W.aspetta(function () { return d.querySelector(".quiz-vdom.on"); }, 4000), t0 = Date.now();
    if (!await W.aspetta(function () { return box.querySelectorAll(".quiz-melma").length === 4; }, 3000)) no("Luca non ha 4 chiazze («" + box.querySelectorAll(".quiz-melma").length + "»)");
    var em = X.controllaMelma(L); if (em) no("melma di Luca: " + em);
    if (F("Paky").document.querySelector(".quiz-vdom.on .quiz-melma") || F("Marco").document.querySelector(".quiz-vdom.on .quiz-melma")) no("la melma è anche sui telefoni di chi non è stato colpito");
    var rs = [].slice.call(box.querySelectorAll(".quiz-r"));
    // 🎠 la giostra gira ogni 2 s: ogni passo che misura e tocca si fa subito dopo un giro (1,5 s di calma)
    function ordine() { return rs.map(function (b) { return b.style.order; }).join(","); }
    async function dopoGiro() { var o = ordine(); if (!await W.aspetta(function () { return ordine() !== o; }, 4000)) no("la giostra non gira"); await W.dorme(520); }
    await dopoGiro();
    function chiazzaDi(i) { var rb = rs[i].getBoundingClientRect(); return [].find.call(box.querySelectorAll(".quiz-melma:not(.via)"), function (c) { var r = c.getBoundingClientRect(); return Math.abs(r.top - rb.top) < 2.5 && Math.abs(r.left - rb.left) < 2.5; }) || null; }
    function centro(i) { var r = rs[i].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    var s1 = (g + 1) % 4, s2 = (g + 2) % 4;
    // 1) un tocco fermo sulla melma vera di una risposta sbagliata: niente risposta (il tocco pulisce un poco)
    var c1 = centro(s1), el1 = X.tocca(L, c1.x, c1.y);
    if (!el1 || !el1.closest(".quiz-melma")) no("sulla risposta coperta il dito non tocca la melma («" + (el1 && (el1.className || el1.tagName)) + "»)");
    await W.dorme(300);
    if (risposto(C, idL)) no("un tocco fermo sulla melma è diventato una risposta");
    // 2) strofinare il centro di un'altra risposta sbagliata: quella chiazza va via (splat), le altre restano, nessuna risposta
    var k2 = chiazzaDi(s2); if (!k2) no("niente chiazza sulla risposta " + (s2 + 1));
    else {
      X.strofinaUna(L, k2, 0.1, 0.9);
      if (!await W.aspetta(function () { return k2.classList.contains("via") || !k2.parentNode; }, 1500)) no("strofinando il centro la chiazza non va via");
      var c2 = centro(s2), sotto2 = d.elementFromPoint(c2.x, c2.y);
      await W.dorme(450);
      sotto2 = d.elementFromPoint(c2.x, c2.y);
      if (!sotto2 || !rs[s2].contains(sotto2)) no("pulito il centro, la risposta " + (s2 + 1) + " non si vede («" + (sotto2 && (sotto2.className || sotto2.tagName)) + "»)");
      if (box.querySelectorAll(".quiz-melma:not(.via)").length !== 3) no("strofinandone una sono andate via anche le altre (" + box.querySelectorAll(".quiz-melma:not(.via)").length + " restano)");
      if (risposto(C, idL)) no("strofinando è partita una risposta");
    }
    // 3) la giostra: le risposte cambiano posto e le chiazze le seguono (ognuna resta sulla sua risposta)
    var testi = {}; [0, 1, 2, 3].forEach(function (i) { var k = chiazzaDi(i); if (k) testi[i] = k; });
    await dopoGiro();
    Object.keys(testi).forEach(function (i) { if (chiazzaDi(+i) !== testi[i]) no("dopo la giostra la chiazza della risposta " + (+i + 1) + " non è più sopra di lei"); });
    em = X.controllaMelma(L, 3); if (em) no("dopo la giostra: " + em);
    // 4) lo schermo cambia misura: le chiazze tornano sopra i loro riquadri
    var fr = W.document.getElementById("tel-Luca"), h0 = fr.style.height, w0 = fr.style.width;
    fr.style.height = (fr.clientHeight - 110) + "px"; fr.style.width = (fr.clientWidth - 30) + "px";
    await W.dorme(600);
    Object.keys(testi).forEach(function (i) { if (chiazzaDi(+i) !== testi[i]) no("con lo schermo più piccolo la chiazza della risposta " + (+i + 1) + " non è sopra di lei"); });
    em = X.controllaMelma(L, 3); if (em) no("con lo schermo più piccolo: " + em);
    fr.style.height = h0; fr.style.width = w0;
    await W.dorme(600);
    em = X.controllaMelma(L, 3); if (em) no("con lo schermo di nuovo grande: " + em);
    // 5) la risposta giusta: il primo tocco fermo pulisce (niente risposta), il secondo nello stesso punto risponde (lì era già pulito)
    await dopoGiro();
    var cg = centro(g);
    X.tocca(L, cg.x, cg.y); await W.dorme(300);
    if (risposto(C, idL)) no("il primo tocco fermo sulla melma della risposta giusta ha risposto");
    X.tocca(L, cg.x, cg.y);
    if (!await W.aspetta(function () { return risposto(C, idL); }, 2000)) no("un tocco fermo dove era già pulito non risponde");
    if (!await W.aspetta(function () { return !box.querySelector(".quiz-melma:not(.via)"); }, 1200)) no("dopo la risposta resta la melma");
    var msL = (H(C).risp[idL] || {}).ms;
    // 6) la 3ª domanda: la melma di Luca sul telefono di chi tiene la partita
    if (!await W.aspetta(function () { return vm(C).passo === "risultato"; }, 30000)) no("non arriva il risultato della 2ª domanda");
    var rL = vm(C).ris; if (rL.scelte[idL] !== rL.g) no("Luca ha risposto " + rL.scelte[idL] + " e non la giusta " + rL.g);
    if (!await W.aspetta(function () { return vm(C).passo === "poteri"; }, 10000)) no("dopo la 2ª domanda non arriva la schermata dei poteri");
    var e3 = await X.tira(L, "melma", "IL PAPPONE"); if (e3) no("Luca non manda la melma a Paky: " + e3);
    for (var n5 of ["Paky", "Marco"]) await W.aspetta(function () { return X.nonTiro(F(n5)) || vm(C).passo !== "poteri"; }, 3000);
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).dom && vm(C).nd === 3; }, 20000)) no("non arriva la 3ª domanda");
    g = H(C).dom.g;
    var bp = await W.aspetta(function () { return P.document.querySelector(".quiz-vdom.on"); }, 4000);
    if (!await W.aspetta(function () { return bp.querySelectorAll(".quiz-melma").length === 4; }, 3000)) no("Paky (chi tiene la partita) non ha 4 chiazze");
    em = X.controllaMelma(P); if (em) no("melma di Paky: " + em);
    X.strofina(P);
    if (!await W.aspetta(function () { return !bp.querySelector(".quiz-melma:not(.via)"); }, 1500)) no("Paky strofina e la melma resta");
    if (risposto(C, idP)) no("strofinando Paky ha risposto");
    ["Paky", "Luca", "Marco"].forEach(function (n) { X.rispondi(F(n), g); });
    if (!await W.aspetta(function () { return vm(C).fase === "fine"; }, 40000)) no("la partita non arriva alla classifica");
    errori();
    return "4 chiazze sulle risposte, la domanda libera, bordo e gocce · tocco fermo sulla melma: niente · strofinato il centro: splat e si legge, le altre restano · la giostra e lo schermo che cambia: le chiazze seguono · 2° tocco dove era pulito: risponde giusto (" + msL + " ms) · anche su chi tiene la partita";
  } });
  // quiz-b6 🏆 i trofei: niente prima della classifica, una volta, coi numeri giusti, mai per chi guarda
  COPIONE.aggiungi(ID + "-b6", { nome: NOME + ": 🏆 i trofei salvati solo sulla classifica, una volta, coi numeri giusti", fai: async function () {
    var salvati = [], statF = {}, C = null;
    W.__statFinte = function (nome, g) { return g === ID ? (statF[nome] || {}) : {}; };
    W.__spiaProgressi = function (nome, a) {
      if (a[1] !== ID) return;
      salvati.push({ nome: nome, incr: a[2], val: a[4], fase: C ? vm(C).fase : "?" });
      var s = statF[nome] = statF[nome] || {}; (a[4] || []).forEach(function (kv) { s[kv[0]] = kv[1]; });
    };
    try {
      var r = await X.stanza(["Giulia", "Luca"], 2), P = r.P; C = r.C;
      await X.comincia(C, P);
      await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555, prima: prima(2) });
      var D = F("Dina");
      if (!await W.aspetta(function () { return scena(D) && D.document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita");
      var idP = chi(C, "Paky").id, idG = chi(C, "Giulia").id, idL = chi(C, "Luca").id;
      // i numeri attesi, contati dalla prova guardando la partita (mai dal gioco)
      var att = {}, perCat = {}, colpiti = {};
      [idP, idG, idL].forEach(function (id) { att[id] = { giuste: 0, a500: 0, tiri: 0, catPerfette: 0, sottoMalus: 0, vittorie: 0 }; });
      function presto(what) { if (salvati.length) no("i trofei si salvano prima della classifica (" + what + ", " + salvati[0].nome + ")"); }
      await X.gioca(C, {
        scegli: function (n, v, g) { if (n === "Luca") return (g + 1) % 4; if (n === "Giulia" && v.nq === 4) return (g + 2) % 4; return g; },
        domanda: async function (v) {
          presto("domanda " + v.nq);
          colpiti = {}; (v.colpi || []).forEach(function (c) { colpiti[c.a] = 1; att[c.da] && att[c.da].tiri++; });
        },
        risultato: async function (v) {
          presto("risultato " + v.nq);
          if (vm(C).stat || vm(C).pid) no("nella foto ci sono i numeri dei trofei prima della classifica");
          Object.keys(v.ris.presi).forEach(function (id) {
            var p = v.ris.presi[id]; if (!(p > 0) || !att[id]) return;
            att[id].giuste++; if (p === 500) att[id].a500++; if (colpiti[id]) att[id].sottoMalus++;
            var k = v.giro + "|" + id; perCat[k] = (perCat[k] || 0) + 1; if (perCat[k] === 3) att[id].catPerfette++;
          });
        },
        poteri: async function (v) {
          if (v.nq === 1) { tiene(C).__quizMani(idP, ["melma"]); var e = await X.tira(P, "melma", "Giulia"); if (e) no("Paky non manda la melma a Giulia: " + e); }
        }
      });
      (vm(C).classifica || []).forEach(function (c) { if (c.pos === 1 && att[c.id]) att[c.id].vittorie = 1; });
      if (!await W.aspetta(function () { return ["Paky", "Giulia", "Luca"].every(function (n) { return salvati.some(function (s) { return s.nome === n; }); }); }, 8000))
        no("sulla classifica non salvano tutti (salvati: " + salvati.map(function (s) { return s.nome; }).join(", ") + ")");
      await W.dorme(1500);
      var pid = vm(C).pid; if (!pid) no("nella foto della classifica non c'è il numero della partita");
      var nomi = { Paky: idP, Giulia: idG, Luca: idL }, riass = [];
      Object.keys(nomi).forEach(function (n) {
        var mie = salvati.filter(function (s) { return s.nome === n; });
        if (mie.length !== 1) return no(n + " salva i trofei " + mie.length + " volte");
        var s = mie[0], x = {}; (s.incr || []).forEach(function (kv) { x[kv[0]] = kv[1]; });
        if (s.fase !== "fine") no(n + " salva i trofei con la partita in fase «" + s.fase + "»");
        if (x.partite !== 1) no(n + ": partite " + x.partite);
        var a = att[nomi[n]];
        Object.keys(a).forEach(function (k) { if ((x[k] || 0) !== a[k]) no(n + ": " + k + " salvato " + (x[k] || 0) + ", ma nella partita è " + a[k]); });
        if (!(s.val || []).some(function (kv) { return kv[0] === "ultimaPartitaTrofei" && kv[1] === pid; })) no(n + " non segna la partita (ultimaPartitaTrofei)");
        riass.push(n + " " + JSON.stringify(x));
      });
      if (salvati.some(function (s) { return s.nome === "Dina"; })) no("Dina che guarda salva i trofei");
      if (att[idG].sottoMalus !== 1 || att[idP].tiri !== 1) no("la partita della prova non è andata come previsto (Giulia sotto malus " + att[idG].sottoMalus + ", tiri di Paky " + att[idP].tiri + ")");
      // Giulia ricarica sulla classifica: non salva di nuovo
      await W.ricarica("Giulia", { hash: "gioco=" + ID + "&stanza=" + C, prima: prima(2) });
      if (!await W.aspetta(function () { return /Classifica/.test(T(F("Giulia"))); }, 10000)) no("Giulia ricarica e non rivede la classifica («" + T(F("Giulia")).slice(0, 120) + "»)");
      await W.dorme(2000);
      var nG = salvati.filter(function (s) { return s.nome === "Giulia"; }).length; if (nG !== 1) no("Giulia ricarica e salva i trofei di nuovo (" + nG + " volte)");
      errori();
      return "niente prima della classifica · " + riass.join(" · ") + " · Dina niente · Giulia ricarica: niente di nuovo";
    } finally { W.__spiaProgressi = null; W.__statFinte = null; }
  } });

  // quiz-b7 ⚡ (5 dic 2026 sera, il proprietario: «il 500 che scende» e «facciamo vedere bene in grande i poteri»): online in 3 (Paky,
  //   Giulia, Luca) + Dina che guarda. Il numero d'oro al posto della lineetta: 500 fermo per 4 s, poi giù a passi di 10, mai su; chi risponde
  //   lo vede fermo sul valore con la ✓ (uguale ai punti presi). Prima della 2ª domanda la schermata dei poteri: i 4 poteri di Paky con
  //   immagine, nome e cosa fanno, il conto alla rovescia; Dina vede chi manda cosa ma niente da toccare; Paky tocca la Melma → «A chi lo
  //   mandi?» (niente «Non tiro»), «‹ Indietro», di nuovo la Melma → Luca: il potere vola sul punteggio di Luca (anche sui telefoni degli
  //   altri); Giulia: Luca spento con «Ha già la Melma», gli manda la Fretta; Luca «Non tiro» → la domanda arriva subito. Alla 2ª domanda il
  //   numero di Luca (Fretta) è rosso e scende prima, mai coperto dalla melma. Prima della 3ª Paky e Luca non hanno più poteri: «Hai finito
  //   i poteri» e vedono in grande Giulia che manda il Tarlo. Senza poteri per nessuno la schermata non c'è (2ª categoria).
  COPIONE.aggiungi(ID + "-b7", { nome: NOME + ": ⚡ il 500 che scende e la schermata dei poteri", fai: async function () {
    var T7 = Object.assign({}, TEMPI, { poteriTutti: 1200 });
    function prima7(w) { w.__QUIZ_TEMPI = T7; w.__QUIZ_GIRI = 2; }
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima7 }), C = await W.apriStanza(P, NOME);
    for (var a0 = 0, am = ["Giulia", "Luca"]; a0 < am.length; a0++) {
      await W.apriTel(am[a0], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * (a0 + 1), prima: prima7 });
      var n0 = am[a0]; if (!await W.aspetta(function () { return !!chi(C, n0); }, 8000)) no(n0 + " non entra in saletta");
    }
    var G = F("Giulia"), L = F("Luca");
    await X.comincia(C, P);
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555, prima: prima7 });
    var D = F("Dina");
    if (!await W.aspetta(function () { return scena(D) && D.document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita");
    var idP = chi(C, "Paky").id, idG = chi(C, "Giulia").id, idL = chi(C, "Luca").id, out = [];
    ["Paky", "Giulia", "Luca"].forEach(function (n) { X.vota(F(n), 0); });
    function num(w) { var p = w.document.querySelector(".quiz-vdom.on .quiz-pt"); if (!p || !p.offsetParent || !p.textContent) return null; return +p.textContent.replace(/\./g, "").replace("−", "-"); }
    function riga(w) { return w.document.querySelector(".quiz-vdom.on .quiz-riga"); }
    // 1) la 1ª domanda: il numero d'oro, 500 fermo per 4 s, poi giù a passi di 10, mai su
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).nd === 1 && H(C).dom; }, 20000)) return no("non arriva la 1ª domanda");
    var h = H(C), t0 = h.esce || h.avvio, g = h.dom.g, prec = null, nCamp = 0, fermoNo = "", suNo = "", passoNo = "";
    if (vis(P, ".quiz-vdom.on .quiz-barra") || vis(P, ".quiz-vdom.on .quiz-barrat")) no("c'è ancora la lineetta del tempo");
    while (Date.now() - t0 < T7.fermo + 1300) {
      var e = Date.now() - t0, n = num(P);
      if (n != null) {
        nCamp++;
        if (e < T7.fermo - 250 && n !== 500 && !fermoNo) fermoNo = n + " dopo " + e + " ms";
        if (n % 10 && !passoNo) passoNo = String(n);
        if (prec != null && n > prec && !suNo) suNo = prec + " → " + n;
        prec = n;
      }
      await W.dorme(80);
    }
    if (!nCamp) no("Paky non vede il numero dei punti sulla domanda");
    if (fermoNo) no("il 500 non resta fermo per i primi 4 s (" + fermoNo + ")");
    if (suNo) no("il numero sale (" + suNo + ")");
    if (passoNo) no("il numero non scende a passi di 10 (" + passoNo + ")");
    if (!(prec < 500 && prec > 0)) no("dopo 5,3 s il numero non è sceso («" + prec + "»)");
    var nG = num(G); if (!(nG < 500)) no("sul telefono di Giulia il numero non scende («" + nG + "»)");
    // Paky risponde giusto: il numero si ferma sul valore con la ✓, uguale ai punti presi
    X.rispondi(P, g);
    await W.dorme(250);
    var rP = riga(P), preso = num(P), ok = rP && rP.querySelector(".quiz-rok");
    if (!rP || !rP.classList.contains("preso") || !ok || !ok.offsetParent) no("risposto, il numero di Paky non si ferma con la ✓");
    await W.dorme(900);
    if (num(P) !== preso) no("risposto, il numero di Paky si muove ancora (" + preso + " → " + num(P) + ")");
    X.rispondi(G, g); X.rispondi(L, (g + 1) % 4);
    if (!await W.aspetta(function () { return vm(C).passo === "risultato"; }, 6000)) return no("non arriva il risultato della 1ª domanda");
    var presi = vm(C).ris.presi[idP];
    if (!(Math.abs(presi - preso) <= 10)) no("il numero fermo di Paky dice " + preso + " ma i punti presi sono " + presi);
    out.push("500 fermo, poi giù fino a " + preso + " (presi " + presi + ")");
    // 2) la schermata dei poteri prima della 2ª domanda
    if (!await W.aspetta(function () { return vm(C).passo === "poteri"; }, 9000)) return no("dopo la 1ª domanda non arriva la schermata dei poteri");
    P.__quizMani(idP, ["melma", "giostra", "tarlo", "bombe"]); P.__quizMani(idG, ["melma", "fretta"]); P.__quizMani(idL, ["tarlo"]);
    var pc = await W.aspetta(function () { var cc = P.document.querySelectorAll(".quiz-vpot.on .quiz-pcarta"); return cc.length === 4 && [].every.call(cc, function (c) { return c.offsetParent && piena(c.querySelector(".quiz-pimg")); }) ? cc : null; }, 3000);
    if (!pc) no("Paky non vede i suoi 4 poteri con l'immagine («" + testoPot(P).slice(0, 160) + "»)");
    else [].forEach.call(pc, function (c) {
      var nm = (c.querySelector("b") || {}).textContent, d = (c.querySelector(".d") || {}).textContent || "", im = c.querySelector(".quiz-pimg");
      if (d.length < 12) no("il potere «" + nm + "» non dice cosa fa («" + d + "»)");
      if (!(im.offsetWidth >= 30)) no("l'immagine del potere «" + nm + "» è piccola (" + im.offsetWidth + " px)");
      if (c.scrollHeight > c.clientHeight + 1) no("il potere «" + nm + "» è tagliato");
    });
    var tit = (P.document.querySelector(".quiz-vpot.on .quiz-ptit") || {}).textContent, so = (P.document.querySelector(".quiz-vpot.on .quiz-psotto") || {}).textContent || "";
    if (!/I tuoi poteri/.test(tit) || !/arriva alla domanda 2/.test(so)) no("Paky legge «" + tit + " · " + so + "»");
    var co = +((P.document.querySelector(".quiz-vpot.on .quiz-pconto") || {}).textContent);
    if (!(co >= 1 && co <= Math.ceil(T7.poteri / 1000))) no("il conto alla rovescia dei poteri dice «" + co + "»");
    if (!vis(P, ".quiz-vpot.on .quiz-pno")) no("Paky non ha «Non tiro»");
    // Dina che guarda: chi manda cosa, niente da toccare
    if (!await W.aspetta(function () { var b = D.document.querySelector(".quiz-vpot.on"); return b && b.classList.contains("guarda"); }, 2500)) no("Dina che guarda non vede la schermata dei poteri da spettatrice («" + testoPot(D).slice(0, 120) + "»)");
    if (vis(D, ".quiz-vpot.on .quiz-pcarta") || vis(D, ".quiz-vpot.on .quiz-pno")) no("Dina che guarda può mandare poteri");
    if (!/Ancora nessun potere/.test(testoPot(D)) || !/Scelgono/.test(testoPot(D))) no("Dina legge «" + testoPot(D).slice(0, 140) + "»");
    // il volo: si guarda sui telefoni di Giulia e di Dina
    function spiaVola(w) { var s = { n: 0 }; new w.MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (x) { if (x.classList && x.classList.contains("quiz-vola")) s.n++; }); }); }).observe(w.document.body, { childList: true, subtree: true }); return s; }
    var volaP = spiaVola(P), volaG = spiaVola(G), volaD = spiaVola(D);
    // Paky: la Melma → «A chi lo mandi?», «‹ Indietro», di nuovo la Melma → Luca
    var cm = [].find.call(P.document.querySelectorAll(".quiz-vpot.on .quiz-pcarta"), function (b) { return (b.querySelector("b") || {}).textContent === "Melma"; });
    if (cm) cm.click();
    await W.dorme(150);
    var tok = [].map.call(P.document.querySelectorAll(".quiz-vpot.on .quiz-ptok"), function (b) { return (b.querySelector(".nm") || {}).textContent; });
    if (!/A chi lo mandi/.test(testoPot(P)) || tok.join(",") !== "Giulia,Luca") no("toccata la Melma Paky non sceglie tra Giulia e Luca («" + tok.join(",") + "», «" + testoPot(P).slice(0, 120) + "»)");
    if (vis(P, ".quiz-vpot.on .quiz-pno")) no("mentre sceglie a chi mandarlo Paky ha ancora «Non tiro»");
    var pcs = P.document.querySelector(".quiz-vpot.on .quiz-pcarte");   // (nascosti ma al loro posto: «‹ Indietro» li ritrova uguali)
    if (pcs && pcs.offsetParent && P.getComputedStyle(pcs).visibility !== "hidden") no("mentre sceglie a chi mandarlo Paky vede ancora tutti i poteri");
    var ind = P.document.querySelector(".quiz-vpot.on .quiz-pindietro"); if (ind) ind.click(); else no("niente «‹ Indietro»");
    await W.dorme(150);
    if (vis(P, ".quiz-vpot.on .quiz-ptok") || P.document.querySelectorAll(".quiz-vpot.on .quiz-pcarta").length !== 4) no("«‹ Indietro» non torna ai 4 poteri");
    if (H(C).colpi.length) no("«‹ Indietro» ha mandato un potere");
    var e1 = await X.tira(P, "melma", "Luca"); if (e1) no("Paky non manda la melma a Luca: " + e1);
    var stP = (P.document.querySelector(".quiz-vpot.on .quiz-pstato") || {}).textContent || "";
    if (!/✅ Melma a Luca: arriva alla domanda 2/.test(stP)) no("Paky legge «" + stP + "»");
    if (!volaP.n) no("sul telefono di Paky la Melma non vola su Luca");
    if (!await W.aspetta(function () { return volaG.n && volaD.n; }, 2500)) no("il volo della Melma non si vede da Giulia (" + volaG.n + ") o da Dina (" + volaD.n + ")");
    if (!await W.aspetta(function () { return /IL PAPPONE → Luca/.test(testoPot(D)); }, 2500)) no("Dina non vede «IL PAPPONE → Luca» («" + testoPot(D).slice(0, 140) + "»)");
    // Giulia: Luca spento per la Melma (col perché), poi la Fretta
    var eG = await X.tira(G, "melma", "Luca");
    if (!/^spento/.test(eG) || !/Ha già la Melma/.test(eG)) no("Giulia può mandare a Luca una seconda Melma («" + eG + "»)");
    var ig = G.document.querySelector(".quiz-vpot.on .quiz-pindietro"); if (ig) ig.click();
    await W.dorme(150);
    var eF = await X.tira(G, "fretta", "Luca"); if (eF) no("Giulia non manda la Fretta a Luca: " + eF);
    var dS = await W.aspetta(function () { var t = testoPot(D); return /Scelgono: Luca/.test(t) && /Giulia → Luca/.test(t) ? t : null; }, 2500);
    if (!dS) no("Dina non vede che manca solo Luca («" + testoPot(D).slice(0, 160) + "»)");
    // Luca «Non tiro»: hanno deciso tutti, la domanda arriva subito
    var tL = Date.now();
    if (!X.nonTiro(L)) no("Luca non ha «Non tiro» («" + testoPot(L).slice(0, 120) + "»)");
    var stL = (L.document.querySelector(".quiz-vpot.on .quiz-pstato") || {}).textContent || "";
    if (!/Questa volta non tiri/.test(stL)) no("dopo «Non tiro» Luca legge «" + stL + "»");
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).nd === 2 && H(C).dom; }, 6000)) return no("dopo «Non tiro» di Luca la 2ª domanda non arriva");
    var dt = Date.now() - tL;
    if (dt > T7.poteriTutti + 1800) no("decisi tutti, la 2ª domanda arriva dopo " + dt + " ms");
    out.push("schermata dei poteri: Paky Melma a Luca (Indietro ok), Giulia Fretta a Luca (Melma spenta), Luca «Non tiro» → domanda dopo " + (dt / 1000).toFixed(1) + " s");
    // 3) la 2ª domanda: Luca ha Fretta e Melma; il suo numero è rosso, scende prima ed è sempre sopra la melma
    h = H(C); t0 = h.esce || h.avvio; g = h.dom.g;
    P.__quizMani(idP, []); P.__quizMani(idL, []); P.__quizMani(idG, ["tarlo"]);
    var rL = await W.aspetta(function () { var r = riga(L); return r && r.classList.contains("fretta") ? r : null; }, 2500);
    if (!rL) no("la riga del numero di Luca non è quella della Fretta");
    else {
      var col = L.getComputedStyle(rL.querySelector(".quiz-pt")).color.match(/\d+/g).map(Number);
      if (!(col[0] > 200 && col[1] < 120)) no("il numero di Luca con la Fretta non è rosso (" + col.join(",") + ")");
    }
    while (Date.now() - t0 < T7.fermoF + 900) await W.dorme(60);
    var nL = num(L), nP = num(P);
    if (!(nL < 500)) no("con la Fretta il numero di Luca non scende prima («" + nL + "»)");
    if (nP !== 500) no("senza Fretta il numero di Paky doveva essere ancora 500 («" + nP + "»)");
    if (rL && !rL.classList.contains("corre")) no("il numero di Luca che scende non corre");
    var ptL = L.document.querySelector(".quiz-vdom.on .quiz-pt").getBoundingClientRect(), sopra = [].filter.call(L.document.querySelectorAll(".quiz-vdom.on .quiz-melma:not(.via)"), function (m) { var r = m.getBoundingClientRect(); return r.left < ptL.right && r.right > ptL.left && r.top < ptL.bottom && r.bottom > ptL.top; });
    if (!L.document.querySelector(".quiz-vdom.on .quiz-melma")) no("Luca non ha la Melma");
    if (sopra.length) no("la melma copre il numero di Luca");
    if (!(+L.getComputedStyle(rL).zIndex > 0)) no("la riga del numero non sta sopra i poteri (z-index " + L.getComputedStyle(rL).zIndex + ")");
    X.rispondi(P, g); X.rispondi(G, g);
    if (!await W.aspetta(function () { X.rispondi(L, g); return risposto(C, idL); }, 5000)) no("Luca con Fretta e Melma non riesce a rispondere");
    out.push("Fretta: numero di Luca rosso e già sotto 500 (" + nL + ") quando Paky è a 500, sopra la melma");
    // 4) prima della 3ª domanda Paky e Luca non hanno più poteri: guardano, in grande, Giulia che manda il Tarlo
    if (!await W.aspetta(function () { return vm(C).passo === "poteri"; }, 12000)) return no("prima della 3ª domanda niente schermata dei poteri (Giulia ha ancora il Tarlo)");
    for (var w4 of [P, L]) {
      var nm4 = w4 === P ? "Paky" : "Luca";
      if (!await W.aspetta(function () { var b = w4.document.querySelector(".quiz-vpot.on"); return b && b.classList.contains("guarda") && /Hai finito i poteri/.test(testoPot(w4)); }, 2500)) no(nm4 + " senza poteri legge «" + testoPot(w4).slice(0, 120) + "»");
      if (vis(w4, ".quiz-vpot.on .quiz-pcarta") || vis(w4, ".quiz-vpot.on .quiz-pno")) no(nm4 + " senza poteri ha ancora qualcosa da toccare");
      if (!/Scelgono: Giulia/.test(testoPot(w4))) no(nm4 + " non vede che sceglie Giulia («" + testoPot(w4).slice(0, 140) + "»)");
    }
    var eT = await X.tira(G, "tarlo", "IL PAPPONE"); if (eT) no("Giulia non manda il Tarlo a Paky: " + eT);
    if (!await W.aspetta(function () { return /Giulia → te/.test(testoPot(P)) && /Giulia → IL PAPPONE/.test(testoPot(L)); }, 1100)) no("chi ha finito i poteri non vede Giulia che manda il Tarlo (Paky «" + testoPot(P).slice(0, 100) + "», Luca «" + testoPot(L).slice(0, 100) + "»)");
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).nd === 3 && H(C).dom; }, 6000)) return no("la 3ª domanda non arriva");
    out.push("Paky e Luca senza poteri vedono «Giulia → te / IL PAPPONE»");
    // 5) nessuno ha più poteri: alla 2ª categoria la schermata non c'è
    P.__quizMani(idG, []);
    var vistoPot = false, iv = setInterval(function () { if (vm(C).passo === "poteri") vistoPot = true; }, 40);
    var s0 = {}; (vm(C).players || []).forEach(function (p) { s0[p.id] = p.punti; });
    try { await X.gioca(C, { saldo: s0, scegli: function (n, v, gg) { return gg; } }); } finally { clearInterval(iv); }
    if (vistoPot) no("senza poteri per nessuno c'è lo stesso la schermata dei poteri");
    out.push("senza poteri per nessuno niente schermata");
    if (!await W.aspetta(function () { return ["Paky", "Giulia", "Luca"].every(function (n) { return /Classifica/.test(T(F(n))); }); }, 8000)) no("non tutti vedono la classifica");
    errori();
    return out.join(" · ");
  } });

  // quiz-b8 📐 (5 dic 2026 sera, il proprietario: «solo i rettangoli… devono avere il ghiaccio… le bombe devono girare solo attorno alle
  //   domande»): TUTTI e 7 i malus solo dentro i 4 riquadri delle risposte. Online in 2 (Paky tiene la partita, Luca), 3 domande con i
  //   malus su Luca: 🟢💣🧊 insieme, poi 🐛🪞🌀, poi ⏱️ da solo (messi direttamente nella partita, per averli tutti). Per ogni domanda, guardata
  //   ogni 80 ms per qualche secondo e con lo schermo che cambia misura (360x740 → 360x620): lastre di ghiaccio dentro il loro riquadro (fitte, la
  //   scritta sotto sfocata, ognuna col suo conto: 2 tocchi su una non toccano le altre, rotta una le altre restano chiuse e sfocate; una
  //   per riquadro, si rompe solo quella che tocchi), bombe, botto e fumo dentro il blocco delle risposte, la melma dipinta mai sulla
  //   domanda, sul numero o sui punteggi e mai lontana dalle risposte (al massimo il bordo che si gonfia e le gocce), la domanda intera e
  //   dritta, il numero dei punti mai coperto; i morsi del tarlo solo sulle risposte (le lettere restano scritte, 1-3 morsi secondo la
  //   lunghezza, mai sulla prima lettera, mai attaccati); la giostra le cambia di posto ogni 2 s e un tocco mentre scivolano vale per la
  //   risposta che è davvero sotto il dito; la Fretta non mette niente. (Dal 5 dic 2026 sera: niente Specchio, 5 bombe.)
  function rt(e) { return e.getBoundingClientRect(); }
  function dentro(a, b, t) { return a.left >= b.left - t && a.right <= b.right + t && a.top >= b.top - t && a.bottom <= b.bottom + t; }
  function incrocia(a, b) { return a.width && b.width && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top; }
  // il rettangolo delle 4 risposte, e le cose che un malus non deve mai toccare (la domanda, il numero, i punteggi, le etichette dei colpi)
  function zone(w) {
    var d = w.document, box = d.querySelector(".quiz-vdom.on"); if (!box) return null;
    var rs = [].map.call(box.querySelectorAll(".quiz-r"), rt).filter(function (r) { return r.height; });
    var R = { left: Math.min.apply(null, rs.map(function (r) { return r.left; })), right: Math.max.apply(null, rs.map(function (r) { return r.right; })), top: Math.min.apply(null, rs.map(function (r) { return r.top; })), bottom: Math.max.apply(null, rs.map(function (r) { return r.bottom; })) };
    var vietati = [["la domanda", box.querySelector(".quiz-q")], ["il numero dei punti", box.querySelector(".quiz-pt")], ["le etichette dei colpi", box.querySelector(".quiz-colpi.on")]]
      .concat([].map.call(d.querySelectorAll(".quiz-chip"), function (c) { return ["i punteggi", c]; }))
      .filter(function (x) { return x[1] && x[1].offsetParent; }).map(function (x) { return [x[0], rt(x[1])]; });
    return { box: box, R: R, rs: rs, vietati: vietati };
  }
  // tutto quello dei malus che c'è adesso sul telefono w: torna "" o cosa esce dai riquadri
  X.malusFuori = function (w) {
    var Z = zone(w); if (!Z) return "";
    var box = Z.box, R = Z.R, out = [];
    function vieta(nome, r) { Z.vietati.forEach(function (v) { if (incrocia(r, v[1])) out.push(nome + " sopra " + v[0]); }); }
    // 🧊 ogni lastra dentro il suo riquadro
    [].forEach.call(box.querySelectorAll(".quiz-ghiaccio"), function (g) {
      var b = g.closest(".quiz-r"), r = rt(g);
      if (!b) out.push("il ghiaccio non sta in un riquadro delle risposte");
      else if (!dentro(r, rt(b), 4)) out.push("il ghiaccio esce dal suo riquadro");
      var gb = g.querySelector(".quiz-gb"); if (gb && b && !dentro(rt(gb), rt(b), 1)) out.push("il bollino del ghiaccio esce dal riquadro");
    });
    // 🐛 ogni morso dentro il suo riquadro
    [].forEach.call(box.querySelectorAll(".quiz-morso"), function (m) { var b = m.closest(".quiz-r"); if (!b) out.push("un morso non sta in un riquadro delle risposte"); else if (!dentro(rt(m), rt(b), 1)) out.push("un morso esce dal suo riquadro"); });
    // 💣 le bombe (il disegno), il botto e il fumo dentro il blocco delle risposte
    [].forEach.call(box.querySelectorAll(".quiz-bomba img,.quiz-bomba .quiz-emo"), function (b) { var r = rt(b); if (!dentro(r, R, 1.5)) out.push("una bomba fuori dalle risposte (" + Math.round(r.top) + "," + Math.round(r.bottom) + " ↔ " + Math.round(R.top) + "," + Math.round(R.bottom) + ")"); vieta("una bomba", r); });
    [].forEach.call(box.querySelectorAll(".quiz-boom,.quiz-fumo:not(.via)"), function (b) { var r = rt(b); if (+w.getComputedStyle(b).opacity < 0.05) return; if (!dentro(r, R, 1.5)) out.push((b.classList.contains("quiz-boom") ? "il botto" : "il fumo") + " fuori dalle risposte"); });
    // 🟢 la melma: i pixel dipinti mai sopra le cose vietate, e al massimo il bordo (10 px) e le gocce (22 px) fuori dalle risposte
    [].forEach.call(box.querySelectorAll(".quiz-melma:not(.via) canvas"), function (cv) {
      var rc = rt(cv), x = cv.getContext("2d"); if (!rc.width || !cv.width) return;
      var sx = cv.width / rc.width, sy = cv.height / rc.height, dati = x.getImageData(0, 0, cv.width, cv.height).data, una = "";
      for (var py = 0; py < rc.height && !una; py += 3) for (var px = 0; px < rc.width && !una; px += 3) {
        if (dati[(Math.min(cv.height - 1, Math.floor(py * sy)) * cv.width + Math.min(cv.width - 1, Math.floor(px * sx))) * 4 + 3] < 40) continue;
        var X0 = rc.left + px, Y0 = rc.top + py;
        if (X0 < R.left - 11 || X0 > R.right + 11 || Y0 < R.top - 11 || Y0 > R.bottom + 23) una = "la melma lontana dalle risposte (" + Math.round(X0) + "," + Math.round(Y0) + ")";
        Z.vietati.forEach(function (v) { if (!una && X0 >= v[1].left && X0 <= v[1].right && Y0 >= v[1].top && Y0 <= v[1].bottom) una = "la melma sopra " + v[0]; });
      }
      if (una) out.push(una);
    });
    return out.filter(function (x, i) { return out.indexOf(x) === i; }).join(" · ");
  };
  COPIONE.aggiungi(ID + "-b8", { nome: NOME + ": 📐 tutti e 6 i malus solo dentro i riquadri delle risposte (5 bombe, i morsi del tarlo, la giostra ogni 2 s)", fai: async function () {
    var T8 = Object.assign({}, TEMPI, { fermo: 9000, scende: 9000, fermoF: 6000, scendeF: 6000 });
    function prima8(w) { w.__QUIZ_TEMPI = T8; w.__QUIZ_GIRI = 2; }
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima8 }), C = await W.apriStanza(P, NOME);
    await W.apriTel("Luca", { hash: "gioco=" + ID + "&stanza=" + C, x: 370, prima: prima8 });
    if (!await W.aspetta(function () { return !!chi(C, "Luca"); }, 8000)) no("Luca non entra in saletta");
    var L = F("Luca"), idL = chi(C, "Luca").id, idP = chi(C, "Paky").id, fr = W.document.getElementById("tel-Luca"), viste = {}, out = [];
    await X.comincia(C, P);
    // guarda il telefono di Luca per ms millisecondi (ogni 80 ms): niente malus fuori dalle risposte
    async function guarda(ms, cosa) {
      var fine = Date.now() + ms, n = 0;
      while (Date.now() < fine) { var e = X.malusFuori(L); n++; if (e && !viste[cosa + e]) { viste[cosa + e] = 1; no(cosa + ": " + e); } await W.dorme(80); }
      return n;
    }
    async function piccolo(cosa) {   // lo schermo cambia misura a metà domanda: tutto torna dentro
      var h0 = fr.style.height; fr.style.height = "620px"; await W.dorme(450);
      await guarda(1200, cosa + " (schermo 360x620)");
      fr.style.height = h0; await W.dorme(450);
    }
    var mettere = { 1: ["melma", "bombe", "ghiaccio"], 2: ["tarlo", "giostra"], 3: ["fretta"] };
    await X.gioca(C, {
      poteri: async function (v) {
        var m = mettere[v.nq]; if (!m) return;
        var h = H(C); m.forEach(function (tp) { h.colpi.push({ m: tp, da: idP, a: idL }); });
      },
      scegli: function (n, v, g) { return n === "Luca" && mettere[v.nq - 1] ? null : g; },   // Luca risponde nella prova qui sotto
      domanda: async function (v, g) {
        var m = mettere[v.nq - 1]; if (!m) return;
        var box = await W.aspetta(function () { var b = L.document.querySelector(".quiz-vdom.on"); return b && b.querySelector(".quiz-r") ? b : null; }, 4000);
        if (!box) return no("Luca non vede la " + v.nq + "ª domanda");
        await W.dorme(500);
        var cosa = m.join("+"), qtx = box.querySelector(".quiz-q .tx");
        // la domanda intera e dritta, sempre
        if (qtx.textContent !== H(C).dom.q) no(cosa + ": la domanda di Luca non è intera («" + qtx.textContent + "»)");
        if (L.getComputedStyle(qtx).transform !== "none") no(cosa + ": la domanda di Luca non è dritta");
        if (box.querySelector(".quiz-q .quiz-morso")) no(cosa + ": il tarlo morde la domanda");
        if (m.indexOf("melma") >= 0) {
          if (box.querySelectorAll(".quiz-melma").length !== 4 || box.querySelectorAll(".quiz-bomba").length !== BOMBE) no("Luca non ha 4 chiazze e " + BOMBE + " bombe");
          var lastre = box.querySelectorAll(".quiz-r .quiz-ghiaccio");
          if (lastre.length !== 4) no("il ghiaccio non è una lastra per riquadro (" + lastre.length + ")");
          if (box.querySelector(".quiz-risp > .quiz-ghiaccio")) no("c'è ancora la lastra di ghiaccio su tutte le risposte");
          var n1 = await guarda(2600, cosa);
          await piccolo(cosa);
          // il botto e il fumo: si tocca una bomba
          var bo = box.querySelector(".quiz-bomba"), rb = bo && rt(bo);
          if (rb) { X.tocca(L, rb.left + rb.width / 2, rb.top + rb.height / 2); await W.dorme(150); if (!box.querySelector(".quiz-fumo")) no("toccata la bomba niente fumo"); await guarda(900, "il fumo"); }
          await W.aspetta(function () { return !box.querySelector(".quiz-fumo:not(.via)"); }, 4000); await W.dorme(400);
          // il ghiaccio: si rompe solo la lastra toccata, poi si risponde (prima si pulisce la melma)
          X.strofina(L); await W.dorme(300);
          // 🧊 (5 dic 2026 sera, il proprietario: «il ghiaccio deve coprire un po' la risposta») la lastra COPRE: fitta e la scritta sotto sfocata
          var rr = [].slice.call(box.querySelectorAll(".quiz-r"));
          function alfa(c) { var m = /rgba?\(([^)]+)\)/.exec(c || ""); if (!m) return 0; var p = m[1].split(","); return p.length > 3 ? +p[3] : 1; }
          function sfocata(b) { return /blur\(/.test(L.getComputedStyle(b.querySelector(".tx")).filter); }
          function conto(b) { var x = b.querySelector(".quiz-ghiaccio:not(.rotto) .quiz-gb b"); return x ? x.textContent : "aperta"; }
          rr.forEach(function (b, j) {
            var gl = b.querySelector(".quiz-ghiaccio"), a = gl ? alfa(L.getComputedStyle(gl).backgroundColor) : 0;
            if (a < 0.7) no("il ghiaccio della risposta " + (j + 1) + " è troppo trasparente (" + a + ")");
            if (!sfocata(b)) no("sotto il ghiaccio la risposta " + (j + 1) + " si legge nitida");
          });
          // ognuna col suo conto: 2 tocchi su un'altra risposta, poi 4 su quella giusta
          var bg = rr[g], lg = bg.querySelector(".quiz-ghiaccio"), ba = rr[(g + 1) % 4], la = ba.querySelector(".quiz-ghiaccio");
          for (var k = 0; k < 2; k++) { la.dispatchEvent(new L.PointerEvent("pointerdown", { bubbles: true, cancelable: true, pointerId: 4 })); await W.dorme(90); }
          if (risposto(C, idL)) no("il primo tocco sul ghiaccio è diventato una risposta");
          if (conto(ba) !== "2" || rr.filter(function (b) { return b !== ba; }).some(function (b) { return conto(b) !== "4"; }))
            no("2 tocchi su una lastra hanno toccato anche le altre (" + rr.map(conto).join(" · ") + ")");
          for (k = 0; k < 4 && lg; k++) { lg.dispatchEvent(new L.PointerEvent("pointerdown", { bubbles: true, cancelable: true, pointerId: 4 })); await W.dorme(90); }
          await W.dorme(150);
          if (bg.querySelector(".quiz-ghiaccio:not(.rotto)")) no("4 tocchi e il ghiaccio della risposta non si rompe");
          var intere = box.querySelectorAll(".quiz-ghiaccio:not(.rotto)").length; if (intere !== 3) no("rotta una lastra, le lastre intere sono " + intere + " (dovevano essere 3)");
          if (sfocata(bg)) no("rotto il ghiaccio, la risposta resta sfocata");
          if (!sfocata(ba) || conto(ba) !== "2") no("rotta una lastra, quella toccata 2 volte non è più com'era (" + conto(ba) + ")");
          if (rr.filter(function (b) { return b !== ba && b !== bg; }).some(function (b) { return conto(b) !== "4" || !sfocata(b); })) no("rotta una lastra, si sono aperte anche le altre (" + rr.map(conto).join(" · ") + ")");
          if (risposto(C, idL)) no("rompendo il ghiaccio è partita una risposta");
          var cocci = await guarda(500, "i cocci");
          out.push("🟢💣🧊 guardati " + n1 + " volte, anche a 360x620 e col fumo: tutto nei riquadri; una lastra per riquadro, fitta e con la scritta sfocata, ognuna col suo conto (" + rr.map(conto).join(" · ") + ")");
        } else if (m.indexOf("tarlo") >= 0) {
          // 🐛 i morsi: le lettere restano scritte (niente pallini), 1 morso fino a 6 lettere, 2 fino a 16, 3 oltre (meno solo se la
          //    risposta non ha posto: parole corte), dentro il riquadro, mai sulla prima lettera, mai attaccati, non prendono il dito
          await W.aspetta(function () { return box.querySelector(".quiz-morso"); }, 2000);
          var rr8 = [].slice.call(box.querySelectorAll(".quiz-r")), dom8 = H(C).dom, cnt = [];
          rr8.forEach(function (b, j) {
            var tx = b.querySelector(".tx"), s = tx.textContent, morsi = [].slice.call(b.querySelectorAll(".quiz-morso"));
            if (/•/.test(s)) no("il tarlo mette ancora i pallini («" + s + "»)");
            if (dom8 && dom8.r && dom8.r.indexOf(s) < 0) no("il tarlo ha cambiato le lettere della risposta («" + s + "»)");
            var lettere = (s.match(/[A-Za-zÀ-ÿ0-9]/g) || []).length, atteso = lettere <= 6 ? 1 : lettere <= 16 ? 2 : 3;
            var parole = s.split(/[^A-Za-zÀ-ÿ0-9]+/).filter(function (p) { return p.length >= 3; }).length;
            if (morsi.length > atteso || (!morsi.length && parole)) no("«" + s + "» (" + lettere + " lettere) ha " + morsi.length + " morsi (dovevano essere " + atteso + ")");
            cnt.push(lettere + "→" + morsi.length);
            var rb = rt(b), nodo = tx.firstChild, rg = L.document.createRange();
            rg.setStart(nodo, 0); rg.setEnd(nodo, 1); var r0 = rg.getBoundingClientRect();
            morsi.forEach(function (m, k) {
              var r = rt(m);
              if (!dentro(r, rb, 1)) no("un morso esce dal riquadro della risposta «" + s + "»");
              if (r.left < r0.right - 0.5 && r.right > r0.left && r.top < r0.bottom && r.bottom > r0.top) no("un morso copre la prima lettera di «" + s + "»");
              if (L.getComputedStyle(m).pointerEvents !== "none") no("il morso prende il dito");
              morsi.slice(k + 1).forEach(function (m2) { var q = rt(m2); if (q.left < r.right + 2 && q.right > r.left - 2 && q.top < r.bottom && q.bottom > r.top) no("due morsi attaccati su «" + s + "»"); });
            });
          });
          // toccare un morso è toccare la risposta (si guarda solo cosa c'è sotto il dito: niente risposta qui)
          var m8 = box.querySelector(".quiz-morso"); if (m8) { var q8 = rt(m8), sotto = L.document.elementFromPoint(q8.left + q8.width / 2, q8.top + q8.height / 2); if (!sotto || !sotto.closest(".quiz-r") || sotto.closest(".quiz-morso")) no("sotto il dito, sul morso, non c'è la risposta («" + (sotto && sotto.className) + "»)"); }
          // 🎠 la giostra: ogni 2 s tutte fanno UN passo in giro (ognuna scende di un posto, l'ultima torna in cima passando dietro);
          //    un tocco mentre girano vale per quella sotto il dito
          function ordine() { return rr8.map(function (b) { return b.style.order; }).join(","); }
          var ord0 = ordine(), cambi = 0, ultimo = ord0, t8 = Date.now(), dietro = 0;
          var n2 = 0; while (Date.now() - t8 < 6600) {
            var o8 = ordine();
            if (o8 !== ultimo) {
              cambi++;
              var a8 = ultimo.split(",").map(Number), b8 = o8.split(",").map(Number);
              if (a8.some(function (x, j) { return b8[j] !== (x + 1) % 4; })) no("la giostra non fa un passo in giro: da " + ultimo + " a " + o8);
              var su8 = rr8[b8.indexOf(0)], z8 = +L.getComputedStyle(su8).zIndex || 0, zz = rr8.filter(function (b) { return b !== su8; }).map(function (b) { return +L.getComputedStyle(b).zIndex || 0; });
              if (su8.getAnimations && su8.getAnimations().length) { if (zz.some(function (z) { return z <= z8; })) no("quella che torna in cima non passa dietro le altre (z " + z8 + " contro " + zz.join(",") + ")"); else dietro++; }
              ultimo = o8;
            }
            var e8 = X.malusFuori(L); n2++; if (e8) no(cosa + ": " + e8); await W.dorme(70);
          }
          if (cambi < 3) no("in 6,6 s la giostra ha cambiato posto alle risposte " + cambi + " volte (doveva ogni 2 s)");
          await piccolo(cosa);
          // il tocco mentre scivolano: appena cambia l'ordine si tocca il centro di dove si VEDE la risposta giusta
          var prima8 = ordine();
          if (!await W.aspetta(function () { return ordine() !== prima8; }, 3000)) no("la giostra si è fermata");
          if (rr8[g].style.order === "0") {   // (quella giusta è quella che passa dietro: si aspetta il giro dopo, così si vede)
            prima8 = ordine();
            if (!await W.aspetta(function () { return ordine() !== prima8; }, 3000)) no("la giostra si è fermata");
          }
          await W.dorme(90);
          var bg8 = rr8[g], rg8 = rt(bg8), anim = bg8.getAnimations ? bg8.getAnimations().length : 1;
          var toc = X.tocca(L, rg8.left + rg8.width / 2, rg8.top + rg8.height / 2);
          if (!toc || toc.closest(".quiz-r") !== bg8) no("mentre scivola, sotto il dito c'era «" + (toc && toc.textContent) + "» e non la risposta che si vedeva lì");
          if (!await W.aspetta(function () { return risposto(C, idL); }, 2000)) no("il tocco mentre la giostra scivola non vale");
          else if (!bg8.classList.contains("scelta") || rr8.some(function (b) { return b !== bg8 && b.classList.contains("scelta"); })) no("il tocco mentre la giostra scivola ha scelto un'altra risposta");
          out.push("🐛🌀 la domanda intera e dritta; i morsi giusti (" + cnt.join(" · ") + "), dentro i riquadri, il dito passa sotto; la giostra ha fatto " + cambi + " passi in giro in 6,6 s (" + dietro + " volte vista tornare in cima dietro le altre), il tocco mentre scivola" + (anim ? "" : " (finito lo scivolamento)") + " vale per quella sotto il dito (" + n2 + " sguardi)");
        } else {
          var rg = box.querySelector(".quiz-riga"); if (!rg || !rg.classList.contains("fretta")) no("la Fretta non si vede sul numero");
          if (box.querySelector(".quiz-melma,.quiz-ghiaccio,.quiz-bomba,.quiz-fumo")) no("la Fretta mette qualcosa sulle risposte");
          await guarda(800, cosa);
          out.push("⏱️ solo il numero");
        }
        await W.aspetta(function () { X.rispondi(L, g); return risposto(C, idL); }, 6000);
        if (!risposto(C, idL)) no("Luca coi malus " + cosa + " non riesce a rispondere");
      }
    });
    if (!await W.aspetta(function () { return /Classifica/.test(T(L)); }, 8000)) no("Luca non vede la classifica");
    errori();
    return out.join(" · ");
  } });
  // ✍️ quiz-b9 (5 dic 2026 sera, il proprietario tramite il Cervello: «la domanda non compare subito insieme alle risposte e il tempo, ma
  //    si scrive pian piano; appena finisce la domanda escono le 4 risposte e parte il tempo»). Online in 3 + Dina che guarda, con la rete
  //    lenta (ogni messaggio 250 ms) e gli orologi sfasati (Luca +3,5 s, Marco −2,7 s, Dina +1,8 s), una lettera ogni 60 ms:
  //    - mentre si scrive la domanda cresce, il riquadro ha già la sua altezza, niente risposte, niente 500, niente malus (Luca ha la
  //      melma), un tocco sulla risposta non vale e una risposta arrivata prima che escano non conta;
  //    - le risposte escono nello stesso momento su tutti i telefoni (al centesimo; chi guarda col link al massimo il viaggio della rete
  //      dopo) e quando dice chi tiene la partita (inizio + lettere × 60 ms);
  //    - Marco ricarica a risposte uscite: trova la domanda già scritta.
  //    NON con --veloce: misura i millisecondi.
  COPIONE.aggiungi(ID + "-b9", { nome: NOME + ": ✍️ la domanda che si scrive, poi le risposte insieme su tutti i telefoni (rete lenta, orologi sfasati, chi guarda, chi ricarica)", fai: async function () {
    var T9 = Object.assign({}, TEMPI, { scrivi: 60, fermo: 2500, scende: 2500, grazia: 700, ris: 1500, ris3: 900, poteri: 6000 });
    function prima9(w) { w.__QUIZ_TEMPI = T9; w.__QUIZ_GIRI = 1; }
    var rit0 = W.BR.ritardo, out = [];
    W.BR.ritardo = 250;   // 🐢 ogni messaggio ci mette 250 ms
    try {
      var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima9 }), C = await W.apriStanza(P, NOME);
      var amici = [["Luca", 3500], ["Marco", -2700]];
      for (var a0 = 0; a0 < amici.length; a0++) {
        await W.apriTel(amici[a0][0], { hash: "gioco=" + ID + "&stanza=" + C, x: 370 * (a0 + 1), prima: prima9, orologio: amici[a0][1] });
        var n0 = amici[a0][0]; if (!await W.aspetta(function () { return !!chi(C, n0); }, 10000)) no(n0 + " non entra in saletta");
      }
      await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 1110, prima: prima9, orologio: 1800 });
      var idL = chi(C, "Luca").id, idM = chi(C, "Marco").id, idP = chi(C, "Paky").id;
      await X.comincia(C, P);
      P.__quizMani(idP, ["melma", "tarlo", "fretta", "bombe"]);
      // 🕵️ in ogni telefono: quando la domanda comincia a scriversi e quando escono le risposte (sull'orologio vero, quello della pagina delle prove)
      var log = {};
      async function spia(nome) {
        var w = F(nome), box = await W.aspetta(function () { return w.document.querySelector(".quiz-vdom"); }, 15000);
        if (!box) return no(nome + " non ha la schermata della domanda");
        var st = box.classList.contains("scrive"); log[nome] = log[nome] || [];
        new w.MutationObserver(function () {
          var s = box.classList.contains("scrive"); if (s === st) return; st = s;
          var h = H(C), qa = box.querySelector(".quiz-q .tx > span");
          log[nome].push({ s: s, t: W.performance.now(), dn: w.Date.now(), nq: h ? h.nq : 0, esce: h ? h.esce : 0, n: qa ? qa.textContent.length : -1 });
        }).observe(box, { attributes: true, attributeFilter: ["class"] });
      }
      if (!await W.aspetta(function () { return vm(C).passo === "argomento" || vm(C).passo === "voto"; }, 5000)) no("la partita non comincia");
      var gioco = X.gioca(C, { scegli: function (n, v, g, i) { return n === "Marco" && v.nd === 2 && !ricaricato ? null : n === "Paky" ? g : (g + i) % 4; },   // (Marco aspetta: ricarica a risposte uscite)
        voto: async function () { ["Paky", "Luca", "Marco"].forEach(function (n) { X.vota(F(n), 0); }); },
        poteri: async function (v) {
          if (v.ndP === 2) { var e = await X.tira(P, "melma", "Luca"); if (e) no("Paky non manda la melma a Luca: " + e); }
          ["Paky", "Luca", "Marco"].forEach(function (n) { X.nonTiro(F(n)); });
        } });
      await W.aspetta(function () { return F("Luca").document.querySelector(".quiz-vdom"); }, 15000);
      for (var nm of ["Paky", "Luca", "Marco", "Dina"]) await spia(nm);
      // mentre si scrive (sul telefono di Luca)
      var cresce = {}, finti = 0, ricaricato = false, ricOk = "";
      while (vm(C).fase === "gioco") {
        var h = H(C);
        if (h && h.passo === "domanda" && h.dom) {
          var nq = h.nq, L = F("Luca"), bl = L.document.querySelector(".quiz-vdom.on");
          if (bl && bl.classList.contains("scrive")) {
            var qa = bl.querySelector(".quiz-q .tx > span"), n = qa ? qa.textContent.length : -1, c = cresce[nq] = cresce[nq] || { n: [], alt: [] };
            c.n.push(n); c.alt.push(bl.querySelector(".quiz-q").offsetHeight); c.tot = h.dom.q.length;
            var b0 = bl.querySelectorAll(".quiz-r")[h.dom.g];
            if (L.getComputedStyle(b0.querySelector(".tx")).visibility !== "hidden") no("mentre si scrive la domanda si legge una risposta");
            if (+L.getComputedStyle(b0).opacity > 0.3) no("mentre si scrive i riquadri delle risposte non sono spenti (" + L.getComputedStyle(b0).opacity + ")");
            if (L.getComputedStyle(bl.querySelector(".quiz-riga")).visibility !== "hidden") no("mentre si scrive la domanda si vede il 500");
            if (bl.querySelector(".quiz-melma,.quiz-ghiaccio,.quiz-bomba,.quiz-morso")) no("mentre si scrive la domanda ci sono i malus");
            if (!c.tocco && n > 5) {
              c.tocco = 1;
              var e0 = L.document.elementFromPoint(b0.getBoundingClientRect().left + 20, b0.getBoundingClientRect().top + b0.offsetHeight / 2);
              b0.click();
              if (Date.now() < h.esce - 400) { P.__quizMossa(idM, { a: "risp", k: h.dom.k, i: h.dom.g, ms: 80 }); finti++; if (H(C).risp[idM]) no("una risposta di Marco arrivata prima che escano le risposte vale"); }
              if (e0 && e0.closest && e0.closest(".quiz-risp") && L.getComputedStyle(bl.querySelector(".quiz-risp")).pointerEvents !== "none") no("mentre si scrive le risposte prendono il dito");
            }
            if (risposto(C, idL)) no("Luca ha risposto mentre la domanda si scriveva");
          }
          // Marco ricarica alla 2ª domanda, a risposte uscite: trova la domanda già scritta
          if (!ricaricato && h.nd === 2 && Date.now() > h.esce + 300) {
            ricaricato = true;
            await W.ricarica("Marco", { hash: "gioco=" + ID + "&stanza=" + C, prima: prima9 });
            var M = F("Marco"), bm = await W.aspetta(function () { var b = M.document.querySelector(".quiz-vdom.on"); return b && b.querySelector(".quiz-q .tx > span") ? b : null; }, 8000);
            var hm = H(C);
            if (!bm) no("Marco ricaricato non torna alla domanda");
            else if (hm.passo === "domanda" && hm.nd === 2) {
              var qm = bm.querySelector(".quiz-q .tx > span").textContent;
              if (qm !== hm.dom.q) no("Marco ricaricato non trova la domanda già scritta («" + qm + "»)");
              await W.dorme(120);
              if (bm.classList.contains("scrive")) no("Marco ricaricato non vede le risposte (già uscite per tutti)");
              ricOk = "Marco ricarica e la trova già scritta";
            }
            await spia("Marco");   // (la pagina nuova: si guarda di nuovo)
          }
        }
        await W.dorme(30);
      }
      await gioco;
      // 📏 i conti
      var Q = Object.keys(cresce);
      if (Q.length < 3) no("la domanda che si scrive guardata solo " + Q.length + " volte su 3");
      Q.forEach(function (q) {
        var c = cresce[q];
        if (c.n.some(function (x, i) { return i && x < c.n[i - 1]; })) no("domanda " + q + ": le lettere tornano indietro (" + c.n.join(",") + ")");
        if (c.n.length > 4 && c.n[c.n.length - 1] <= c.n[0]) no("domanda " + q + ": la domanda non cresce (" + c.n.slice(0, 6).join(",") + "…)");
        var alt = c.alt.slice(2); if (alt.length && alt.some(function (x) { return Math.abs(x - alt[0]) > 0.5; })) no("domanda " + q + ": il riquadro della domanda cambia altezza mentre si scrive (" + alt.join(",") + ")");
      });
      var spar = [], dina = [], ora = [];
      [1, 2, 3].forEach(function (q) {
        var ev = {}; Object.keys(log).forEach(function (n) { var e = log[n].filter(function (x) { return !x.s && x.nq === q; })[0]; if (e) ev[n] = e; });
        if (!ev.Paky || !ev.Luca || !ev.Marco) { if (!(q === 2 && ricaricato && ev.Paky && ev.Luca)) no("domanda " + q + ": le risposte non escono per tutti (" + Object.keys(ev).join(", ") + ")"); }
        var gioc = ["Paky", "Luca", "Marco"].filter(function (n) { return ev[n] && !(q === 2 && n === "Marco"); }), tt = gioc.map(function (n) { return ev[n].t; });
        var d = Math.max.apply(null, tt) - Math.min.apply(null, tt); spar.push(Math.round(d));
        if (d > 80) no("domanda " + q + ": le risposte escono a " + Math.round(d) + " ms di distanza tra chi gioca (" + gioc.map(function (n) { return n + " " + Math.round(ev[n].t - ev.Paky.t); }).join(", ") + ")");
        if (ev.Dina && ev.Paky) { var dd = ev.Dina.t - ev.Paky.t; dina.push(Math.round(dd)); if (dd < -60 || dd > W.BR.ritardo + 140) no("domanda " + q + ": Dina che guarda le vede uscire a " + Math.round(dd) + " ms da Paky"); }
        if (ev.Paky) { var dp = ev.Paky.dn - ev.Paky.esce; ora.push(Math.round(dp)); if (dp < -5 || dp > 90) no("domanda " + q + ": su chi tiene la partita le risposte escono a " + Math.round(dp) + " ms dal momento giusto (inizio + lettere × 60 ms)"); }
      });
      // l'ora giusta: su chi tiene la partita escono a inizio + lettere × 60 ms (entro un fotogramma o due)
      out.push("su chi tiene la partita escono " + ora.join(" · ") + " ms dopo inizio + lettere × 60 ms");
      out.push("le risposte escono insieme: tra chi gioca " + spar.join(" · ") + " ms, Dina che guarda dopo " + dina.join(" · ") + " ms (rete a 250 ms)");
      out.push("la domanda cresce e il riquadro non cambia altezza (" + Q.map(function (q) { return cresce[q].n.length + " sguardi"; }).join(", ") + ")");
      out.push(finti + " risposte arrivate prima: nessuna vale");
      if (ricOk) out.push(ricOk); else no("Marco non ha ricaricato alla 2ª domanda");
      errori();
    } finally { W.BR.ritardo = rit0; }
    return out.join(" · ");
  } });
})();
