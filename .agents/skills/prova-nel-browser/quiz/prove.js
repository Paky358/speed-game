// PROVE di «Il Quiz» (id quiz), 4 dic 2026 sera (le regole nuove: il voto delle categorie, i punti che si perdono, i malus).
//   (la cartella del progetto servita da un server statico, poi)
//   "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8993 --carica quiz/prove.js --prova quiz-b1,quiz-b2
// quiz-b1 online in 4 (Paky, Giulia, Luca, Marco): la tessera la vede anche un amico qualunque (visibile a tutti dal 6 dic 2026); 4 malus a testa, diversi; il voto
//          delle 3 categorie (pari → la luce salta e sceglie; poi la più votata; una categoria giocata non torna); alla prima
//          domanda niente malus; i punti (giusta = + il valore, sbagliata subito = − il valore pieno, 400 alla facile, nessuna risposta = 0); nella schermata dei poteri dopo la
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
// quiz-b10 👀 (6 dic 2026) a ogni categoria tutti vedono le scelte di tutti, chi tiene la partita compreso (sotto, accanto alla prova).
// quiz-b11 👀 (6 dic 2026) la rivelazione a passi: prima le sbagliate una alla volta, poi la giusta, poi i punti, uguale su tutti (NON con --veloce).
// quiz-b12 👀 (6 dic 2026) chi tiene la partita va via un attimo, un amico la prende, lui torna da giocatore: tutti vedono ancora le sue scelte.
// quiz-b13 ⭐ (6 dic 2026) facile, media e difficile: 400, 500 e 600, più tempo alla difficile, le stelline, la Fretta uguale, la memoria per livello.
// quiz-b17 ½ (13 dic 2026) se non rispondi perdi la metà: giù fino alla metà, la Fretta, la linea che cade (sotto, accanto alla prova).
// quiz-b18 👀 (13 dic 2026) lo svelamento in due tempi: prima tutti i gettoni, poi si accende tutto insieme (niente spoiler; sotto).
// quiz-b19 💣🔦👻 (13 dic 2026) le bombe che corrono e scoppiano (fumo 1,5 s), il Buio col tocco secco, Una alla volta, tre poteri insieme (sotto).
// quiz-b22 📐 (22 dic 2026) a 360 px niente scritte montate, spezzate o fuori dalla riga (sotto, accanto alla prova).
// quiz-b21 🗳️ (21 dic 2026) il voto della categoria in 10 con nomi lunghi: niente esce dalle schede, che non cambiano mai altezza (sotto, accanto alla prova).
// quiz-b23 🖐️ (26 dic 2026) la mano piccola: 3, 4 o 5 poteri, chi arriva tardi, la ripresa e chi porta avanti la partita (sotto, accanto alla prova).
// quiz-b16 👥 (8 dic 2026) le domande già viste da tutti: ospita Paky, poi Giulia: nessuna domanda ripetuta.
// ⚡ Dal 5 dic 2026 sera i malus si chiamano «poteri» e si mandano nella LORO schermata, prima di ogni domanda tranne la prima della
//    partita: le prove li tirano lì (X.tira: il potere, poi la persona) e X.gioca tocca «Non tiro» per chi non ha un compito (opz.poteri
//    per fare qualcosa in quella schermata). Al risultato e all'annuncio non si tira più.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T;
  var ID = "quiz", NOME = "Il Quiz";
  var PAPPONE = { nome: "IL PAPPONE", uid: "finto-il-pappone" };
  // i tempi della prova (il gioco vero: 8 s per votare, 500 fermo per 4 s e poi giù in 12 s…)
  var TEMPI = { voto: 4000, tutti: 300, luce: 900, vince: 500, arg: 2600, arg1: 900, fermo: 4000, scende: 8000, fermoF: 2000, scendeF: 4000, grazia: 700, ris: 3500, ris3: 900, fumo: 1200, poteri: 9000, poteriTutti: 300, scrivi: 4, rivVia: 200, rivPasso: 250, rivPausa: 150, rivPunti: 150 };   // (✍️ la domanda si scrive in fretta: 4 ms a lettera; la b9 la prova vera)
  var X = W["PROVE_" + ID] = {};
  function F(n) { return W.finestra(n); }
  function chi(C, nome) { return (vm(C).players || []).filter(function (p) { return p.nome === nome || (nome === "Paky" && p.nome === "IL PAPPONE"); })[0] || null; }
  function nomeDi(C, id) { var p = (vm(C).players || []).filter(function (x) { return x.id === id; })[0]; return p ? (p.nome === "IL PAPPONE" ? "Paky" : p.nome) : null; }
  function tessera(w) { return [].find.call(w.document.querySelectorAll(".tessera"), function (t) { return (t.querySelector("h2") || {}).textContent === NOME; }) || null; }
  function scena(w) { return w && w.document.querySelector(".quiz-scena"); }
  function errori() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" / ")); }
  function vis(w, sel) { var x = w && w.document.querySelector(sel); return x && x.offsetParent ? x : null; }
  function prima(giri, sm) { return function (w) { w.__QUIZ_TEMPI = TEMPI; w.__QUIZ_GIRI = giri; w.__QUIZ_SMISTA = sm == null ? false : sm; }; }   // (🔀 lo Smistamento: spento nelle prove di prima, quiz/smista.js lo accende)
  X.prima = prima;
  function tiene(C) { return F(nomeDi(C, vm(C).tiene)); }
  function H(C) { var w = tiene(C); return w && w.__quizH ? w.__quizH() : null; }
  // ⭐ (6 dic 2026) ogni domanda vale 400, 500 o 600 (facile, media, difficile) e il tempo cresce col valore, come tDom nel gioco
  var PUNTI_D = { 1: 400, 2: 500, 3: 600 };
  function livD(d) { d = +d; return d === 1 || d === 3 ? d : 2; }
  function maxD(d) { return PUNTI_D[livD(d)]; }
  function tD(T, d) { d = livD(d); return { fermo: Math.round(T.fermo * (d + 2) / 4), scende: Math.round(T.scende * PUNTI_D[d] / 500), max: PUNTI_D[d], d: d }; }
  function domD(C) { var h = H(C); return h && h.dom ? livD(h.dom.d) : 2; }
  function risposto(C, id) { return (vm(C).risposto || []).indexOf(id) >= 0; }
  function chipDi(w, re) { return w && [].find.call(w.document.querySelectorAll(".quiz-chip"), function (x) { return re.test((x.querySelector(".nm") || {}).textContent || ""); }) || null; }
  function okVista(w, re) { var c = chipDi(w, re), o = c && c.querySelector(".ok"); return !!(o && o.offsetParent); }
  X.TEMPI = TEMPI;

  X.stanza = async function (amici, giri, sm) {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima(giri, sm) });
    var C = await W.apriStanza(P, NOME);
    for (var i = 0; i < amici.length; i++) {
      await W.apriTel(amici[i], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * ((i + 1) % 6), prima: prima(giri, sm) });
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
      var bomba = [].some.call(w.document.querySelectorAll(".quiz-vdom.on .quiz-bomba"), function (b) { var q = b.getBoundingClientRect(); return Math.hypot(x - q.left - q.width / 2, y - q.top - q.height / 2) < q.width * 0.42 + 14; });   // (💣 dal 13 dic 2026 le bombe non prendono il tocco: lo giudica il gioco, dove si vedono)
      if (top && !bomba && !top.closest(".quiz-fumo")) return { x: x, y: y };
    }
    return null;
  };
  // ⚡ mandare un potere col dito, nella schermata dei poteri: il potere, poi la persona (bersaglio = il nome scritto sotto il gettone)
  var NOMI_M = { melma: "Melma", bombe: "Bombe", ghiaccio: "Ghiaccio", giostra: "Giostra", tarlo: "Tarlo", fretta: "Fretta", buio: "Buio", fantasma: "Una alla volta" };   // (🔦👻 dal 13 dic 2026)   // (🪞 lo Specchio non c'è più dal 5 dic 2026 sera)
  var BOMBE = 4, TUTTI_P = 4;   // 💣 quante bombe (13 dic 2026: 4 piccole e velocissime; 5 dic 2026 sera: 5, prima 3); 🖐️ TUTTI_P: i poteri in mano a testa nella Normale (dal 26 dic 2026 4, a caso; dal 13 dic tutti e 8)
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
  X.nonTiro = function (w) { var b = w && (w.document.querySelector(".quiz-vpot.on .quiz-pno:not(.via)") || w.document.querySelector(".quiz-vpot.on .quiz-pcarta.quiz-pnon:not(:disabled)")); if (!b || !b.offsetParent) return false; b.click(); return true; };   // (⚡ dal 13 dic 2026 «Non tiro» è l'ultimo riquadro)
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
    if (box.classList.contains("buio")) {   // 🔦 (13 dic 2026) al buio si risponde col tocco secco: giù e su, fermo, poi il click
      var rb = b.getBoundingClientRect(), o = { clientX: rb.left + rb.width / 2, clientY: rb.top + rb.height / 2, pointerId: 13, pointerType: "touch", bubbles: true, cancelable: true, isPrimary: true, button: 0 };
      b.dispatchEvent(new w.PointerEvent("pointerdown", o)); b.dispatchEvent(new w.PointerEvent("pointerup", o));
    }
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
      if (opz.altro) await opz.altro(v);   // (🔀 per lo Smistamento: quiz/smista.js)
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
        if (opz.domanda && g != null && !controllati["d" + v.nq]) {
          controllati["d" + v.nq] = 1;
          // (22 dic 2026: se durante il compito della prova, per esempio chi tiene la partita che ricarica, passa un risultato, i suoi punti si contano
          //  lo stesso: prima la prova b10 lo perdeva e diceva «i punti non tornano»)
          var errP = null, visto = null, spia = setInterval(function () {
            var x = vm(C); if (errP || controllati["r" + x.nq]) return;
            // chi tiene la partita ha ricaricato proprio al risultato: i punti sono già dati (una volta sola) ma il risultato non si è visto
            if (x.passo === "ripresa" && (x.players || []).some(function (p) { return p.punti !== (saldo[p.id] || 0); })) {
              controllati["r" + x.nq] = 1;
              x.players.forEach(function (p) { var d = p.punti - (saldo[p.id] || 0); if (d % 10 || Math.abs(d) > 700) errP = new Error("dopo la ricarica punti strani a " + p.nome + ": " + d); saldo[p.id] = p.punti; });
              return;
            }
            if (x.passo !== "risultato" || !x.ris) return;
            visto = x;   // (se è ancora lì quando il compito finisce lo guarda per bene il giro qui sotto)
          }, 50);
          try { await opz.domanda(v, g); } finally { clearInterval(spia); }
          if (!errP && visto && !controllati["r" + visto.nq] && !(vm(C).passo === "risultato" && vm(C).nq === visto.nq)) { controllati["r" + visto.nq] = 1; controllaPunti(C, visto, saldo); }
          if (errP) throw errP;
        }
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
  // i punti: giusta = da +metà a +600 a passi di 10 (⭐ 400, ⭐⭐ 500, ⭐⭐⭐ 600), sbagliata = da −metà a −600; ½ (13 dic 2026) nessuna
  // risposta = − la metà del valore pieno (200, 250, 300) per chi c'era, niente per chi era fuori; il totale torna
  function controllaPunti(C, v, saldo) {
    var meta = !!(v.T && v.T.meta), mx = maxD(v.dom && v.dom.d), mn = meta ? mx / 2 : 0;
    // ⚡ (13 dic 2026) il premio al più veloce: solo tra chi ha risposto giusto, il più veloce (a pari tempo tutti), +100; qui si toglie prima dei conti
    var VE = v.ris.veloce || {}, hh = H(C), giusti = Object.keys(v.ris.scelte).filter(function (id) { return v.ris.scelte[id] === v.ris.g; });
    Object.keys(VE).forEach(function (id) { if (giusti.indexOf(id) < 0) no(nomeDi(C, id) + " prende il premio del più veloce senza aver risposto giusto"); });
    if (hh && hh.risp && giusti.length && giusti.every(function (id) { return hh.risp[id]; })) {
      var tMin = Math.min.apply(null, giusti.map(function (id) { return hh.risp[id].ms; }));
      giusti.forEach(function (id) { var dovrebbe = hh.risp[id].ms === tMin; if (!!VE[id] !== dovrebbe) no((dovrebbe ? "" : "non ") + "doveva prendere il premio del più veloce: " + nomeDi(C, id) + " (" + hh.risp[id].ms + " ms, il più veloce " + tMin + ")"); });
    }
    Object.keys(v.ris.scelte).forEach(function (id) {
      var pt = (v.ris.presi[id] || 0) - (VE[id] || 0), giusta = v.ris.scelte[id] === v.ris.g;
      if (pt % 10 !== 0 || Math.abs(pt) > 600) no("punti strani a " + nomeDi(C, id) + ": " + pt);
      if (giusta && pt < 0) no(nomeDi(C, id) + " ha risposto giusto ma perde " + pt);
      if (!giusta && pt > 0) no(nomeDi(C, id) + " ha sbagliato ma prende " + pt);
      if (meta && (Math.abs(pt) < mn || Math.abs(pt) > mx)) no(nomeDi(C, id) + " ha " + pt + " punti: con la metà dovevano stare tra " + mn + " e " + mx);
      saldo[id] = (saldo[id] || 0) + pt + (VE[id] || 0);
    });
    Object.keys(v.ris.presi).forEach(function (id) {
      if (v.ris.scelte[id] != null) return;
      if (!meta) no(nomeDi(C, id) + " non ha risposto ma ha " + v.ris.presi[id] + " punti");
      else if (v.ris.presi[id] !== -mn) no(nomeDi(C, id) + " non ha risposto e ha " + v.ris.presi[id] + " punti invece di −" + mn);
      saldo[id] = (saldo[id] || 0) + v.ris.presi[id];
    });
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
      if (!el) no("nel punto della bomba non c'è niente da toccare");   // (💣 dal 13 dic 2026 la bomba non prende il tocco: lo giudica il gioco, dove si vede; sotto il fumo)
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
    var td = tD(TEMPI, h && h.dom && h.dom.d);
    return { ms: r ? r.ms : null, test: Date.now() - t0, lim: td.fermo + td.scende };
  };

  COPIONE.aggiungi(ID + "-b1", { nome: NOME + ": online in 4, il voto, i punti col meno, 3 malus sulla stessa persona, una volta per categoria, chi guarda, chi arriva tardi", fai: async function () {
    var U = await W.apriTel("Ugo", { x: 740 });
    if (!await W.aspetta(function () { return U.document.querySelectorAll(".tessera").length > 5; }, 8000)) no("la home di Ugo non ha le tessere");
    if (!tessera(U)) no("Ugo non vede la tessera di «" + NOME + "»: dal 6 dic 2026 è visibile a tutti (GIOCHI_NASCOSTI in js/core.js)");
    var amici = ["Giulia", "Luca", "Marco"], Z = await X.stanza(amici, 2), C = Z.C, P = Z.P, tutti = ["Paky"].concat(amici);
    await X.comincia(C, P);
    if (!await W.aspetta(function () { return tutti.every(function (n) { return F(n).document.querySelectorAll(".quiz-vvoto.on .quiz-opz").length === 3; }); }, 8000)) no("non tutti vedono le 3 categorie da votare");
    var h0 = H(C);
    Object.keys(h0.mani).forEach(function (id) { var m = h0.mani[id]; if (m.length !== TUTTI_P || new Set(m).size !== TUTTI_P) no(nomeDi(C, id) + " non ha " + TUTTI_P + " poteri diversi (" + m.join(",") + ")"); });   // (🖐️ dal 26 dic 2026 4 a caso)
    if (new Set(Object.keys(h0.mani).map(function (id) { return h0.mani[id].slice().sort().join(","); })).size !== Object.keys(h0.mani).length) no("due hanno gli stessi 4 poteri");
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
            ugoMani = (H(C).mani[u.id] || []).length; if (ugoMani !== TUTTI_P) no("Ugo entra con " + ugoMani + " poteri, non " + TUTTI_P);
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
          // chi ha mandato cosa a chi si vede: Dina sotto la classifica (🏆 13 dic 2026 sera), Luca nella riga sotto
          var vD = await W.aspetta(function () { var t = (D.document.querySelector(".quiz-vpot.on .quiz-ptiri") || {}).textContent || ""; return /IL PAPPONE → Luca/.test(t) && /Giulia → Luca/.test(t) && /Marco → Luca/.test(t) ? t : null; }, 2500);
          if (!vD) no("Dina che guarda non vede chi manda i poteri a chi («" + testoPot(D).slice(0, 160) + "»)");
          var vL = await W.aspetta(function () { var t = (F("Luca").document.querySelector(".quiz-vpot.on .quiz-ptiri") || {}).textContent || ""; return /a te da /.test(t) && /IL PAPPONE/.test(t) && /Marco/.test(t) ? t : null; }, 2500);
          if (!vL) no("Luca non vede chi gli manda i poteri («" + testoPot(F("Luca")).slice(0, 160) + "»)");
          var eL = await X.tira(F("Luca"), "tarlo", "Giulia"); if (eL) no("Luca non manda il tarlo a Giulia: " + eL);
        }
        // ⚡ (13 dic 2026) UN POTERE PER CATEGORIA: alla 2ª domanda hanno tirato tutti e 4, quindi prima della 3ª niente schermata
        if (v.giro === 1 && v.ndP === 3) no("prima della 3ª domanda della 1ª categoria c'è la schermata dei poteri, ma tutti hanno già tirato nella categoria");
        if (v.giro === 2 && v.ndP === 1) {   // categoria nuova: Paky può colpire di nuovo Luca
          tiene(C).__quizMani(idP, ["fretta", "giostra"]);
          nuovaCat = await X.tira(P, "fretta", "Luca");
          if (nuovaCat) no("alla categoria nuova Paky non può colpire Luca: " + nuovaCat);
        }
        if (v.giro === 2 && v.ndP === 2) {   // ha già tirato in questa categoria: niente poteri da toccare, la scritta; nemmeno con una mossa diretta
          await W.dorme(200);
          giaColpito = testoPot(P).slice(0, 90);
          giaColpito = testoPot(P).slice(0, 400);
          if (!/La classifica/.test(giaColpito) || !/per questa categoria l'hai già usato/.test(giaColpito) || !/stanno scegliendo/.test(giaColpito)) no("Paky ha già tirato nella categoria ma legge «" + giaColpito + "»");
          giaColpito = giaColpito.slice(0, 90);
          if (vis(P, ".quiz-vpot.on .quiz-pcarta")) no("Paky ha già tirato nella categoria ma ha ancora i poteri da toccare");
          var prima0 = H(C).colpi.length;
          tiene(C).__quizMossa(idP, { a: "tira", m: "giostra", chi: idG });
          if (H(C).colpi.length !== prima0) no("Paky tira due volte nella stessa categoria con una mossa diretta");
        }
      },
      scegli: function (n, v, g) {
        if (v.nq === 1) return n === "Giulia" ? (g + 1) % 4 : n === "Luca" ? null : g;   // Giulia sbaglia subito, Luca non risponde
        if (v.nq === 2 && n === "Luca") return null;   // Luca risponde da solo, coi 3 malus (sotto)
        return n === "Paky" ? g : n === "Giulia" ? (g + 2) % 4 : g;
      },
      domanda: async function (v, g) {
        if (v.nq === 1 && (v.colpi || []).length) no("alla prima domanda c'è già un malus");
        // (22 dic 2026) la bolla «+380» della domanda prima non riparte quando i punteggi tornano dopo la schermata dei poteri
        ["Paky", "Luca"].forEach(function (n) { if (W.finestra(n).document.querySelector(".quiz-bolla.su")) no("domanda " + v.nq + ", " + n + ": in alto riparte la bolla dei punti di prima"); });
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
          var avD = await W.aspetta(function () { var s = D.document.querySelector(".quiz-vdom.on .quiz-colpi.guarda.on"); return s && s.offsetParent && s.querySelectorAll(".quiz-colpo").length === 4 ? s : null; }, 2500);
          if (!avD) no("Dina che guarda non vede chi ha tirato i malus nella riga dei poteri («" + ((D.document.querySelector(".quiz-vdom.on .quiz-colpi") || {}).textContent || "") + "»)");
          else { tiriDina = avD.textContent; if (!/IL PAPPONE → Luca/.test(tiriDina) || !/Giulia → Luca/.test(tiriDina) || !/Marco → Luca/.test(tiriDina) || !/Luca → Giulia/.test(tiriDina)) no("Dina legge male chi ha tirato a chi («" + tiriDina + "»)"); }
          if (avD) { var t0 = avD.querySelector(".quiz-colpo"), cs = t0 && D.getComputedStyle(t0), csR = D.getComputedStyle(avD); if (!cs || +cs.opacity < 0.99 || +csR.opacity < 0.99 || cs.visibility === "hidden" || csR.visibility === "hidden") no("le scritte di chi tira a chi non si vedono (opacità " + (cs && cs.opacity) + ", riga " + csR.opacity + ")"); var hA = avD.getBoundingClientRect().height; if (hA > 110) no("il riquadro di chi tira a chi è alto " + Math.round(hA) + " px"); }
          ["Paky", "Giulia", "Luca", "Marco"].forEach(function (n) { if (F(n).document.querySelector(".quiz-colpi.guarda")) no(n + " che gioca vede la riga dei tiri di chi guarda"); });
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
          var m1 = maxD(domD(C)), m1t = "−" + m1;   // (⭐ la 1ª domanda: di solito la facile, 400)
          if (v.ris.presi[idG] !== -m1) no("Giulia ha sbagliato subito ma prende " + v.ris.presi[idG] + " (non " + m1t + ")");
          if (v.ris.scelte[idL] != null || v.ris.presi[idL] !== -m1 / 2) no("Luca non ha risposto ma ha " + v.ris.presi[idL] + " (½ dal 13 dic 2026 doveva perdere la metà, −" + m1 / 2 + ")");
          if (!await W.aspetta(function () { return (F("Giulia").document.querySelector(".quiz-esito") || {}).textContent.indexOf(m1t) >= 0; }, 4000)) no("Giulia non legge «" + m1t + "»");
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
    return "voto pari → luce (" + cat1 + "), poi la più votata (" + cat2 + ") · Giulia perde il valore pieno · Luca coi 3 malus risponde dopo " + (tre ? (tre.ms / 1000).toFixed(1) + " s (prova " + (tre.test / 1000).toFixed(1) + " s)" : "?") +
      " · già colpito: «" + giaColpito + "» · Dina vede la ✓ (" + (okDina ? "sì" : "no") + ") e «" + tiriDina + "» · Ugo dentro con " + ugoMani + " malus · " + cl.map(function (r) { return r.nome + " " + r.punti; }).join(", ");
  } });

  COPIONE.aggiungi(ID + "-b3", { nome: NOME + ": 🧪 Prova da solo di IL PAPPONE coi Bot, fino alla classifica", fai: async function () {
    var TS = { scrivi: 30, voto: 3000, tutti: 300, luce: 800, vince: 400, arg: 2200, arg1: 700, fermo: 2500, scende: 5000, fermoF: 1500, scendeF: 2500, grazia: 500, ris: 3500, ris3: 700, fumo: 900, poteri: 4000, poteriTutti: 300, rivVia: 200, rivPasso: 300, rivPausa: 200, rivPunti: 200 };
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
    var v0 = vm(C), s2 = {}; (v0.players || []).forEach(function (p) { s2[p.id] = p.punti - (v0.passo === "risultato" && v0.ris ? (v0.ris.presi[p.id] || 0) : 0); });   // (½ dal 13 dic 2026 chi non risponde perde la metà: un risultato arrivato mentre la prova aspettava il vice conta)
    if (vm(C).fase === "gioco") await X.gioca(C, { saldo: s2, scegli: function (n, v, g) { return g; } });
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
      var fine = Date.now() + 6000, n = 0;   // (26 dic 2026: in 7 la rivelazione dura di più e i punti salgono dopo: 2,2 s dal primo «+500», che si aspetta al massimo 6 s)
      while (Date.now() < fine) {
        tutti.concat(["Dina"]).forEach(function (nm) {
          var w = F(nm), ri = w.document.querySelector(".quiz-info"), rI = ri && ri.getBoundingClientRect();
          [].forEach.call(w.document.querySelectorAll(".quiz-bolla.su"), function (b) {
            if (+w.getComputedStyle(b).opacity < 0.05) return;
            if (!n) fine = Date.now() + 2200;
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
        // ⭐ (6 dic 2026) all'annuncio solo la scala delle tre domande: ⭐ 400 · ⭐⭐ 500 · ⭐⭐⭐ 600
        function scala(w) { return [].map.call(w.document.querySelectorAll(".quiz-varg.on .quiz-adn .quiz-ascala"), function (c) { return c.querySelectorAll(".quiz-stella").length + "|" + c.textContent; }).join(" "); }
        tutti.concat(["Dina"]).forEach(function (n) { var t = scala(F(n)), tx = (F(n).document.querySelector(".quiz-varg.on .quiz-adn") || {}).textContent; if (t !== "1|400 2|500 3|600" || tx !== "400500600") no(n + " all'annuncio della categoria legge «" + t + "» / «" + tx + "» (doveva essere solo ⭐ 400 · ⭐⭐ 500 · ⭐⭐⭐ 600)"); });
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
        await W.aspetta(function () { return P.document.querySelectorAll(".quiz-vpot.on .quiz-pcarta").length === 3; }, 3000);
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
            var p = v.ris.presi[id] - ((v.ris.veloce || {})[id] || 0); if (!(p > 0) || !att[id]) return;   // (⚡ senza il premio del più veloce)
            att[id].giuste++; if (p === maxD(v.dom && v.dom.d)) att[id].a500++; if (colpiti[id]) att[id].sottoMalus++;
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
    var h = H(C), t0 = h.esce || h.avvio, g = h.dom.g, prec = null, nCamp = 0, fermoNo = "", suNo = "", passoNo = "", td1 = tD(T7, h.dom.d);   // (⭐ la 1ª: di solito la facile, 400 fermo 3 s)
    if (vis(P, ".quiz-vdom.on .quiz-barra") || vis(P, ".quiz-vdom.on .quiz-barrat")) no("c'è ancora la lineetta del tempo");
    while (Date.now() - t0 < td1.fermo + 1300) {
      var e = Date.now() - t0, n = num(P);
      if (n != null) {
        nCamp++;
        if (e < td1.fermo - 250 && n !== td1.max && !fermoNo) fermoNo = n + " dopo " + e + " ms";
        if (n % 10 && !passoNo) passoNo = String(n);
        if (prec != null && n > prec && !suNo) suNo = prec + " → " + n;
        prec = n;
      }
      await W.dorme(80);
    }
    if (!nCamp) no("Paky non vede il numero dei punti sulla domanda");
    if (fermoNo) no("il " + td1.max + " non resta fermo per i primi " + td1.fermo + " ms (" + fermoNo + ")");
    if (suNo) no("il numero sale (" + suNo + ")");
    if (passoNo) no("il numero non scende a passi di 10 (" + passoNo + ")");
    if (!(prec < td1.max && prec > 0)) no("dopo " + (td1.fermo + 1300) + " ms il numero non è sceso («" + prec + "»)");
    var nG = num(G); if (!(nG < td1.max)) no("sul telefono di Giulia il numero non scende («" + nG + "»)");
    // Paky risponde giusto: il numero si ferma sul valore con la ✓, uguale ai punti presi
    X.rispondi(P, g);
    await W.dorme(250);
    var rP = riga(P), preso = num(P), ok = rP && rP.querySelector(".quiz-rok");
    if (!rP || !rP.classList.contains("preso") || !ok || !ok.offsetParent) no("risposto, il numero di Paky non si ferma con la ✓");
    await W.dorme(900);
    if (num(P) !== preso) no("risposto, il numero di Paky si muove ancora (" + preso + " → " + num(P) + ")");
    X.rispondi(G, g); X.rispondi(L, (g + 1) % 4);
    if (!await W.aspetta(function () { return vm(C).passo === "risultato"; }, 6000)) return no("non arriva il risultato della 1ª domanda");
    var presi = vm(C).ris.presi[idP] - ((vm(C).ris.veloce || {})[idP] || 0);   // (⚡ senza il premio del più veloce)
    if (!(Math.abs(presi - preso) <= 10)) no("il numero fermo di Paky dice " + preso + " ma i punti presi sono " + presi);
    out.push(td1.max + " fermo (" + "⭐⭐⭐".slice(0, td1.d) + "), poi giù fino a " + preso + " (presi " + presi + ")");
    // 2) la schermata dei poteri prima della 2ª domanda
    if (!await W.aspetta(function () { return vm(C).passo === "poteri"; }, 9000)) return no("dopo la 1ª domanda non arriva la schermata dei poteri");
    // 🖐️ (26 dic 2026) la fila: i 4 poteri e «Non tiro», uno per riga, tutti uguali e interi, con l'immagine e la spiegazione su UNA riga
    P.__quizMani(idP, ["melma", "bombe", "fretta", "fantasma"]); P.__quizMani(idG, ["melma", "fretta"]); P.__quizMani(idL, ["tarlo"]);
    var pc = await W.aspetta(function () { var cc = P.document.querySelectorAll(".quiz-vpot.on .quiz-pcarta"); return cc.length === 5 && [].every.call(cc, function (c) { return c.offsetParent && piena(c.querySelector(".quiz-pimg")); }) ? cc : null; }, 3000);
    if (!pc) no("Paky non vede i suoi 4 poteri e «Non tiro» con l'immagine («" + testoPot(P).slice(0, 160) + "»)");
    else {
      var r0 = pc[0].getBoundingClientRect(), colonne = {};
      [].forEach.call(pc, function (c) {
        var nm = (c.querySelector("b") || {}).textContent, d = (c.querySelector(".d") || {}).textContent || "", im = c.querySelector(".quiz-pimg"), r = c.getBoundingClientRect();
        var dd = c.querySelector(".d"); if (dd.getBoundingClientRect().height > parseFloat(P.getComputedStyle(dd).lineHeight) * 1.5) no("la spiegazione di «" + nm + "» va su due righe");
        if (parseFloat(P.getComputedStyle(dd).fontSize) < 12.5) no("la spiegazione di «" + nm + "» è piccola (" + P.getComputedStyle(dd).fontSize + ")");
        if (d.length < 8) no("il riquadro «" + nm + "» non dice cosa fa («" + d + "»)");
        if (!(im.offsetWidth >= 30)) no("l'immagine del riquadro «" + nm + "» è piccola (" + im.offsetWidth + " px)");
        if (c.scrollHeight > c.clientHeight + 1) no("il riquadro «" + nm + "» è tagliato");
        if (Math.abs(r.width - r0.width) > 1 || Math.abs(r.height - r0.height) > 1) no("i riquadri non sono tutti uguali («" + nm + "» " + Math.round(r.width) + "x" + Math.round(r.height) + ")");
        colonne[Math.round(r.left)] = 1;
      });
      if (Object.keys(colonne).length !== 1) no("i riquadri non sono uno per riga (" + Object.keys(colonne).length + " colonne)");
      if ((pc[4].querySelector("b") || {}).textContent !== "Non tiro") no("l'ultimo riquadro non è «Non tiro»");
      var box7 = P.document.querySelector(".quiz-vpot.on"), sc7 = "";
      if (!await W.aspetta(function () { sc7 = box7.scrollHeight + " > " + box7.clientHeight + " (" + box7.className + ", " + P.innerWidth + "x" + P.innerHeight + ")"; return box7.scrollHeight <= box7.clientHeight + 2; }, 1200)) no("la schermata dei poteri scorre: " + sc7);
    }
    var tit = (P.document.querySelector(".quiz-vpot.on .quiz-ptit") || {}).textContent, so = (P.document.querySelector(".quiz-vpot.on .quiz-psotto") || {}).textContent || "";
    if (!/I tuoi poteri/.test(tit) || !/Uno per categoria/.test(so) || !/Arriva alla domanda 2/.test(so)) no("Paky legge «" + tit + " · " + so + "»");
    var co = +((P.document.querySelector(".quiz-vpot.on .quiz-pconto") || {}).textContent);
    if (!(co >= 1 && co <= Math.ceil(T7.poteri / 1000))) no("il conto alla rovescia dei poteri dice «" + co + "»");
    if (!vis(P, ".quiz-vpot.on .quiz-pnon")) no("Paky non ha il riquadro «Non tiro»");
    if (vis(P, ".quiz-vpot.on .quiz-pno")) no("Paky ha ancora il «Non tiro» piccolo sotto");
    // Dina che guarda: chi manda cosa, niente da toccare
    if (!await W.aspetta(function () { var b = D.document.querySelector(".quiz-vpot.on"); return b && b.classList.contains("guarda"); }, 2500)) no("Dina che guarda non vede la schermata dei poteri da spettatrice («" + testoPot(D).slice(0, 120) + "»)");
    if (vis(D, ".quiz-vpot.on .quiz-pcarta") || vis(D, ".quiz-vpot.on .quiz-pno")) no("Dina che guarda può mandare poteri");
    if (!/Ancora nessun potere/.test(testoPot(D)) || !/Scelgono/.test(testoPot(D)) || !/Stanno scegliendo i poteri/.test(testoPot(D))) no("Dina legge «" + testoPot(D).slice(0, 140) + "»");
    // 🏆 (13 dic 2026 sera) chi aspetta vede la classifica di quel momento: tutti, in ordine di punti, 👑 al primo, i punti come in alto, niente tagliato
    var clD = [].map.call(D.document.querySelectorAll(".quiz-vpot.on .quiz-pclas li"), function (li) { return { pos: li.querySelector(".pos").textContent, nm: li.querySelector(".nm"), pt: +li.querySelector("b").textContent.replace(/\./g, "").replace("−", "-") }; });
    var ptV = (vm(C).players || []).map(function (p) { return p.punti; }).sort(function (a, b) { return b - a; });
    if (clD.length !== (vm(C).players || []).length || clD.some(function (r, i) { return r.pt !== ptV[i]; })) no("la classifica di Dina non è quella dei punti («" + clD.map(function (r) { return r.pos + r.nm.textContent + r.pt; }).join(" ") + "»)");
    else if (clD[0].pos !== "👑") no("il primo della classifica non ha la 👑");
    clD.forEach(function (r) { if (r.nm.scrollWidth > r.nm.clientWidth + 1) no("nella classifica il nome «" + r.nm.textContent + "» è tagliato"); });
    var boxD = D.document.querySelector(".quiz-vpot.on"); if (boxD.scrollHeight > boxD.clientHeight + 2) no("la classifica di chi guarda scorre");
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
    if (vis(P, ".quiz-vpot.on .quiz-ptok") || P.document.querySelectorAll(".quiz-vpot.on .quiz-pcarta").length !== 5) no("«‹ Indietro» non torna ai 5 riquadri");
    if (H(C).colpi.length) no("«‹ Indietro» ha mandato un potere");
    var e1 = await X.tira(P, "melma", "Luca"); if (e1) no("Paky non manda la melma a Luca: " + e1);
    var stP = (P.document.querySelector(".quiz-vpot.on .quiz-pstato") || {}).textContent || "";
    if (!/✅ Melma a Luca: arriva alla domanda 2/.test(stP)) no("Paky legge «" + stP + "»");
    if (!volaP.n) no("sul telefono di Paky la Melma non vola su Luca");
    // 🏆 dopo il volo Paky aspetta: la classifica, con la sua riga «tu», e la riga sotto
    if (!await W.aspetta(function () { return P.document.querySelector(".quiz-vpot.on.guarda .quiz-pclas li.io em"); }, 1500)) no("dopo il tiro Paky non vede la classifica con la sua riga («" + testoPot(P).slice(0, 140) + "»)");
    else if (!/✅ Melma a Luca\. Gli altri stanno scegliendo/.test(testoPot(P))) no("dopo il tiro Paky legge «" + testoPot(P).slice(0, 200) + "»");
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
    h = H(C); t0 = h.esce || h.avvio; g = h.dom.g; var td2 = tD(T7, h.dom.d);
    P.__quizMani(idP, []); P.__quizMani(idG, []); P.__quizMani(idL, ["tarlo"]);   // (⚡ prima della 3ª tira solo Luca: Paky e Giulia hanno già tirato nella categoria)
    var rL = await W.aspetta(function () { var r = riga(L); return r && r.classList.contains("fretta") ? r : null; }, 2500);
    if (!rL) no("la riga del numero di Luca non è quella della Fretta");
    else {
      var col = L.getComputedStyle(rL.querySelector(".quiz-pt")).color.match(/\d+/g).map(Number);
      if (!(col[0] > 200 && col[1] < 120)) no("il numero di Luca con la Fretta non è rosso (" + col.join(",") + ")");
    }
    while (Date.now() - t0 < T7.fermoF + 900) await W.dorme(60);
    var nL = num(L), nP = num(P);
    if (!(nL < td2.max)) no("con la Fretta il numero di Luca non scende prima («" + nL + "»)");
    if (nP !== td2.max) no("senza Fretta il numero di Paky doveva essere ancora " + td2.max + " («" + nP + "»)");
    if (rL && !rL.classList.contains("corre")) no("il numero di Luca che scende non corre");
    var ptL = L.document.querySelector(".quiz-vdom.on .quiz-pt").getBoundingClientRect(), sopra = [].filter.call(L.document.querySelectorAll(".quiz-vdom.on .quiz-melma:not(.via)"), function (m) { var r = m.getBoundingClientRect(); return r.left < ptL.right && r.right > ptL.left && r.top < ptL.bottom && r.bottom > ptL.top; });
    if (!L.document.querySelector(".quiz-vdom.on .quiz-melma")) no("Luca non ha la Melma");
    if (sopra.length) no("la melma copre il numero di Luca");
    if (!(+L.getComputedStyle(rL).zIndex > 0)) no("la riga del numero non sta sopra i poteri (z-index " + L.getComputedStyle(rL).zIndex + ")");
    X.rispondi(P, g); X.rispondi(G, g);
    if (!await W.aspetta(function () { X.rispondi(L, g); return risposto(C, idL); }, 5000)) no("Luca con Fretta e Melma non riesce a rispondere");
    out.push("Fretta: numero di Luca rosso e già sotto " + td2.max + " (" + nL + ") quando Paky è a " + td2.max + ", sopra la melma");
    // 4) prima della 3ª domanda Paky e Giulia hanno già tirato nella categoria (⚡ uno per categoria): guardano, in grande, Luca che manda il Tarlo
    if (!await W.aspetta(function () { return vm(C).passo === "poteri"; }, 12000)) return no("prima della 3ª domanda niente schermata dei poteri (Luca non ha ancora tirato)");
    for (var w4 of [P, G]) {
      var nm4 = w4 === P ? "Paky" : "Giulia";
      if (!await W.aspetta(function () { var b = w4.document.querySelector(".quiz-vpot.on"); return b && b.classList.contains("guarda") && /per questa categoria l'hai già usato/.test(testoPot(w4)); }, 2500)) no(nm4 + " che ha già tirato legge «" + testoPot(w4).slice(0, 120) + "»");
      if (vis(w4, ".quiz-vpot.on .quiz-pcarta") || vis(w4, ".quiz-vpot.on .quiz-pno")) no(nm4 + " che ha già tirato ha ancora qualcosa da toccare");
      if (!/Scelgono: Luca/.test(testoPot(w4))) no(nm4 + " non vede che sceglie Luca («" + testoPot(w4).slice(0, 140) + "»)");
    }
    var eT = await X.tira(L, "tarlo", "IL PAPPONE"); if (eT) no("Luca non manda il Tarlo a Paky: " + eT);
    if (!await W.aspetta(function () { return /Luca → te/.test(testoPot(P)) && /Luca → IL PAPPONE/.test(testoPot(G)); }, 1100)) no("chi ha già tirato non vede Luca che manda il Tarlo (Paky «" + testoPot(P).slice(0, 100) + "», Giulia «" + testoPot(G).slice(0, 100) + "»)");
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).nd === 3 && H(C).dom; }, 6000)) return no("la 3ª domanda non arriva");
    out.push("Paky e Giulia, che hanno già tirato, vedono «Luca → te / IL PAPPONE»");
    // 5) nessuno ha più poteri: alla 2ª categoria la schermata non c'è
    P.__quizMani(idL, []);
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
    [].forEach.call(box.querySelectorAll(".quiz-buio"), function (b) { var r = rt(b); if (!dentro(r, R, 1.5)) out.push("il buio fuori dalle risposte"); vieta("il buio", r); });   // 🔦 (13 dic 2026)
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
  COPIONE.aggiungi(ID + "-b8", { nome: NOME + ": 📐 tutti e 8 i malus solo dentro i riquadri delle risposte (4 bombe, i morsi del tarlo, la giostra ogni 2 s, il buio)", fai: async function () {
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
    var mettere = { 1: ["melma", "bombe", "ghiaccio"], 2: ["tarlo", "giostra"], 3: ["fretta"], 4: ["buio", "fantasma"] };   // (🔦👻 dal 13 dic 2026)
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
            var gl = b.querySelector(".quiz-ghiaccio .quiz-gvel") || b.querySelector(".quiz-ghiaccio"), a = gl ? alfa(L.getComputedStyle(gl).backgroundColor) * +L.getComputedStyle(gl).opacity : 0;   // (❄️ dall'8 dic lo smeriglio sta nel velo)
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
          // ❄️ (8 dic 2026, il proprietario: «con un colpo più o meno riesce a leggere qualcosina… quando manca l'ultimo colpo… sfocata ma
          //   leggibile») a passi: a ogni colpo il velo più chiaro e la scritta meno sfocata; manca l'ultimo = sfocatura sotto 1 px, velo sotto 0,35
          function sfoc(b) { var m = /blur\(([\d.]+)px\)/.exec(L.getComputedStyle(b.querySelector(".tx")).filter); return m ? +m[1] : 0; }
          function velo(b) { var x = b.querySelector(".quiz-ghiaccio:not(.rotto) .quiz-gvel"); return x ? +L.getComputedStyle(x).opacity : 0; }
          var bc = rr[(g + 2) % 4], passi = [[sfoc(bc), velo(bc)]];
          for (k = 0; k < 3; k++) { var gc = bc.querySelector(".quiz-ghiaccio:not(.rotto)"); if (gc) gc.dispatchEvent(new L.PointerEvent("pointerdown", { bubbles: true, cancelable: true, pointerId: 4 })); await W.dorme(380); passi.push([sfoc(bc), velo(bc)]); }
          var pTxt = passi.map(function (p) { return p[0] + "px/" + p[1].toFixed(2); }).join(" → ");
          if (conto(bc) !== "1") no("3 colpi e la lastra non dice 1 («" + conto(bc) + "»)");
          for (k = 1; k < passi.length; k++) if (!(passi[k][0] < passi[k - 1][0] && passi[k][1] < passi[k - 1][1])) no("il ghiaccio non si schiarisce a ogni colpo (" + pTxt + ")");
          if (!(passi[0][0] >= 3.5 && passi[0][1] > 0.95)) no("appena messo il ghiaccio la scritta non è quasi illeggibile (" + pTxt + ")");
          if (!(passi[3][0] > 0 && passi[3][0] <= 1 && passi[3][1] <= 0.35)) no("manca l'ultimo colpo ma la scritta non è sfocata e leggibile (" + pTxt + ")");
          if (risposto(C, idL)) no("i colpi sul ghiaccio sono diventati una risposta");
          out.push("❄️ a passi: " + pTxt);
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
        } else if (m.indexOf("buio") >= 0) {   // 🔦👻 il buio solo sopra le risposte (anche quando lo schermo cambia misura); una alla volta non mette niente
          if (!box.querySelector(".quiz-buio") || !box.querySelector(".quiz-risp.fanta")) no("Luca non ha Buio e Una alla volta");
          var nB = await guarda(1000, cosa);
          await piccolo(cosa);
          var rB8 = rt(box.querySelector(".quiz-buio")), rs8 = [].map.call(box.querySelectorAll(".quiz-r"), rt);
          if (rs8.some(function (r) { return r.left < rB8.left - 3 || r.right > rB8.right + 3 || r.top < rB8.top - 3 || r.bottom > rB8.bottom + 3; })) no("dopo il cambio di misura il buio non copre più tutte le risposte");
          if (!await W.aspetta(function () { X.rispondi(L, g); return risposto(C, idL); }, 4000)) no("con Buio e Una alla volta Luca non risponde");
          out.push("🔦👻 il buio guardato " + nB + " volte, anche a 360x620: solo sulle risposte");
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
  // 👀 quiz-b10 (6 dic 2026, il proprietario dopo una partita online: «all'ospite non faceva manco più vedere cosa avevo votato io a partire
  //   dal secondo giro»): online in 3 (Paky tiene la partita, Giulia, Luca) + Dina che guarda col link, 4 categorie da 3 domande. A OGNI
  //   voto e a OGNI risultato, su tutti e 4 i telefoni: chi ha votato quale categoria e chi ha scelto quale risposta, Paky compreso («tu»
  //   sul proprio). Le scelte cambiano a ogni domanda (Paky a volte sbaglia). Alla 2ª categoria Giulia ricarica a metà domanda; alla 3ª
  //   Paky, che tiene la partita, ricarica a metà domanda (la partita riprende).
  //   I telefoni hanno misure diverse (Giulia 375x560 come un iPhone con le barre di Safari): un nome tagliato dal riquadro della
  //   risposta conta come NON visto («✂»). (Va bene anche col gioco di prima: legge i gettoni della rivelazione se ci sono, se no la riga dei nomi.)
  // un nome tagliato da un riquadro che non fa uscire niente (overflow non visibile: la risposta taglia quello che non ci sta) o fuori
  //   dallo schermo non si vede: lo segno «✂»
  function fuori(r, rb) { return r.bottom > rb.bottom + 0.5 || r.top < rb.top - 0.5 || r.right > rb.right + 0.5 || r.left < rb.left - 0.5; }
  function tagliato(w, x, r) {
    if (!r.width) return true;
    if (r.bottom > w.innerHeight + 0.5 || r.top < -0.5 || r.right > w.innerWidth + 0.5 || r.left < -0.5) return true;
    for (var a = x.parentElement; a && a !== w.document.documentElement; a = a.parentElement) {
      var cs = w.getComputedStyle(a);
      if ((cs.overflowX !== "visible" || cs.overflowY !== "visible") && fuori(r, a.getBoundingClientRect())) return true;
    }
    return false;
  }
  function nomiTesto(w, box, c, sep, pulisci) {   // i nomi di una riga di testo, ognuno col suo pezzo misurato davvero
    var s = c ? c.textContent || "" : "", out = [], da = 0, tn = c && c.firstChild;
    if (!s.trim()) return out;
    s.split(sep).forEach(function (pz) {
      var i = s.indexOf(pz, da); da = i + pz.length;
      var nome = pulisci(pz), tag = "";
      if (tn && tn.nodeType === 3 && i >= 0 && c.childNodes.length === 1) {
        var rg = w.document.createRange(); rg.setStart(tn, i); rg.setEnd(tn, i + pz.length);
        if ([].some.call(rg.getClientRects(), function (r) { return r.width > 1 && tagliato(w, c, r); })) tag = "✂";
      } else if (tagliato(w, c, c.getBoundingClientRect())) tag = "✂";
      if (nome) out.push(nome + tag);
    });
    return out;
  }
  function nomiSu(w, i) {   // i nomi che si vedono DAVVERO sulla risposta i (in ordine di pagina: la giostra cambia solo il posto)
    var b = w && w.document.querySelectorAll(".quiz-vdom.on .quiz-r")[i]; if (!b) return null;
    var tk = b.querySelectorAll(".quiz-tk");
    if (tk.length) return [].filter.call(tk, function (x) { var cs = w.getComputedStyle(x); return x.offsetWidth && cs.visibility !== "hidden" && +cs.opacity > 0.5; })
      .map(function (x) { var n = x.querySelector(".n") || x; return (n.textContent || "").trim() + (tagliato(w, n, n.getBoundingClientRect()) ? "✂" : ""); });
    return nomiTesto(w, b, b.querySelector(".quiz-chi"), " · ", function (x) { return x.replace(/\s*[+−-]?[\d.]+\s*$/, "").trim(); });
  }
  function nomiVoto(w) {   // categoria (in ordine) → i nomi di chi l'ha votata (anche qui «✂» se non si vedono)
    return [].map.call(w.document.querySelectorAll(".quiz-vvoto.on .quiz-opz"), function (b) {
      return [].map.call(b.querySelectorAll(".vt .v"), function (x) { return x.textContent + (tagliato(w, x, x.getBoundingClientRect()) ? "✂" : ""); });   // (👥 21 dic 2026: ogni nome la sua etichetta)
    });
  }
  // 🗳️ (21 dic 2026, il proprietario: «quando molte persone scelgono una categoria si bugga graficamente e i nomi e la categoria vanno fuori scala»)
  //   in 10 con nomi lunghi e con le emoji, su telefoni di misure diverse: tutti sulla stessa categoria, in due gruppi, in tre. Ogni volta: niente
  //   esce dalla sua scheda, il nome della categoria sempre grande uguale, le schede alte come prima di votare (niente si sposta), «tu» si vede,
  //   i nomi che si vedono più il «+3» fanno il numero dei voti, niente scorre; poi in 2 le schede sono alte come in 10.
  // quiz-b22 📐 (22 dic 2026, la partita intera di controllo): in 3 su telefoni da 360x640, una col nome lungo che è sempre la più veloce. All'annuncio i
  //   nomi degli 8 poteri stanno nei riquadri e non si toccano; «A chi lo mandi?» non spezza il nome a metà parola; alla domanda dopo i poteri la bolla
  //   dei punti di prima non riparte; «Giusta! · ⚡ Nome +100» sta su una riga; in classifica «N giuste» non si spezza e la barra dei tasti non ha il
  //   rettangolo scuro.
  COPIONE.aggiungi(ID + "-b22", { nome: NOME + ": 📐 a 360 px niente scritte montate, spezzate o fuori dalla riga", fai: async function () {
    var LU = "Mariantonietta B", TEL = ["Paky", "Giulia", LU], r = await X.stanza(["Giulia", LU], 1), C = r.C, visti = {};
    TEL.forEach(function (n) { var fr = W.document.getElementById("tel-" + n); fr.style.width = "360px"; fr.style.height = "640px"; });
    await X.comincia(C, r.P);
    function righe(w, n) { var g = w.document.createRange(); g.selectNodeContents(n); var y = {}; [].forEach.call(g.getClientRects(), function (q) { if (q.width) y[Math.round(q.top / 6)] = 1; }); return Object.keys(y).length; }
    await X.gioca(C, {
      argomento: async function () {
        await W.dorme(500);
        TEL.forEach(function (n) {
          var c = [].slice.call(F(n).document.querySelectorAll(".quiz-vassoio .quiz-carta")); if (c.length !== 4) no("su " + n + " all'annuncio " + c.length + " poteri invece di 4");
          c.forEach(function (x) { var s = x.lastChild, g = F(n).document.createRange(); g.selectNodeContents(s); if (fuori(g.getBoundingClientRect(), x.getBoundingClientRect())) no("su " + n + " «" + s.textContent + "» esce dal riquadro del potere"); });
          visti.poteri = 1;
        });
      },
      poteri: async function () {
        var w = F("Giulia"), b = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll(".quiz-vpot.on button.quiz-pcarta:not(.quiz-pnon)"), function (x) { return x.offsetParent && !x.disabled; }); }, 1500);
        if (b) { b.click(); await W.dorme(350); var nm = [].find.call(w.document.querySelectorAll(".quiz-ptok .nm"), function (x) { return x.textContent === LU; }); if (!nm) no("niente «" + LU + "» tra chi colpire");
          if (righe(w, nm) > 2 || nm.scrollWidth > nm.clientWidth + 1 || w.getComputedStyle(nm).overflowWrap !== "normal") no("«" + LU + "» si spezza a metà parola"); visti.chi = parseFloat(w.getComputedStyle(nm).fontSize); w.document.querySelector(".quiz-pindietro").click(); }
        TEL.forEach(function (n) { X.nonTiro(F(n)); });
      },
      scegli: function () { return null; },
      domanda: async function (v, g) {
        TEL.forEach(function (n) { if (F(n).document.querySelector(".quiz-bolla.su")) no("domanda " + v.nq + ", " + n + ": in alto riparte la bolla dei punti di prima"); });
        for (var k = 0; k < 3; k++) { var n = [LU, "Giulia", "Paky"][k]; if (!await W.aspetta(function () { X.rispondi(F(n), k === 2 ? (g + 1) % 4 : g); return risposto(C, chi(C, n).id); }, 9000)) no(n + " non risponde"); await W.dorme(120); }
      },
      risultato: async function () {
        var fatti = {};
        await W.aspetta(function () { TEL.forEach(function (n) { var x = F(n).document.querySelector(".quiz-vdom.ris .quiz-esito"); if (!x || !x.textContent) return; if (x.scrollWidth > x.clientWidth + 1 || righe(F(n), x) > 1) no("su " + n + " «" + x.textContent + "» non sta su una riga"); fatti[n] = x.textContent; }); return Object.keys(fatti).length === 3; }, 6000);
        if (Object.keys(fatti).length !== 3) no("manca la riga dell'esito"); visti.esito = fatti.Giulia;
      }
    });
    await W.dorme(900);
    TEL.forEach(function (n) {
      var w = F(n), gi = w.document.querySelectorAll(".quiz-giuste"), pi = w.document.querySelector(".quiz-fine>.piede"); if (!gi.length || !pi) no("su " + n + " niente classifica");
      [].forEach.call(gi, function (x) { if (righe(w, x) > 1) no("su " + n + " «" + x.textContent + "» si spezza"); });
      var st = w.getComputedStyle(pi); if (st.backgroundColor !== "rgba(0, 0, 0, 0)" || st.backgroundImage !== "none") no("su " + n + " c'è ancora il rettangolo scuro dietro i tasti");
    });
    if (!visti.poteri || !visti.chi) no("non ho visto l'annuncio o la scelta della persona");
    errori();
    return "nome lungo a " + visti.chi + " px, esito «" + visti.esito + "»";
  } });
  // 🖐️ quiz-b23 (26 dic 2026, il proprietario: «tu hai solo 4 poteri da lanciare per 5 round»): nella Corta 3 e nella Lunga 5 a testa; nella Normale
  //   online in 4: 4 a testa, tutti diversi tra loro e mai la stessa mano di un altro. Paky ne usa uno: alla categoria dopo ne vede 3 (quello usato
  //   non c'è più) coi riquadri alti uguale. Ugo arriva tardi: 4 anche lui. Paky ricarica: le mani restano quelle; una partita con 8 poteri in mano
  //   (l'app di prima) ne tiene 4 meno quelli già usati. Poi Paky si spegne: un amico porta avanti con le stesse mani.
  COPIONE.aggiungi(ID + "-b23", { nome: NOME + ": 🖐️ la mano piccola (4 a caso; Corta 3, Lunga 5), chi arriva tardi, la ripresa, chi porta avanti", fai: async function () {
    function firma(m) { return (m || []).slice().sort().join(","); }
    function buone(h, n, dove) {
      var k = {}; h.players.forEach(function (p) { var m = h.mani0[p.id] || []; if (m.length !== n || new Set(m).size !== n) no(dove + ": " + p.nome + " ha «" + m.join(",") + "», non " + n + " poteri diversi"); if (k[firma(m)]) no(dove + ": due hanno la stessa mano"); k[firma(m)] = 1; });
    }
    for (var lu of [["corta", 3], ["lunga", 5]]) {
      var Z0 = await X.stanza(["Giulia"], 1); Z0.P.__quizH().lung = lu[0]; await X.comincia(Z0.C, Z0.P); buone(H(Z0.C), lu[1], lu[0]);
      if (vm(Z0.C).mano !== lu[1]) no(lu[0] + ": la foto dice " + vm(Z0.C).mano + " poteri"); A.pulisci();
    }
    var amici = ["Giulia", "Luca", "Marco"], Z = await X.stanza(amici, 4), C = Z.C, P = Z.P, idP, alto = 0, maniPrima = null, fatto = {}, mie = null;
    await X.comincia(C, P); idP = chi(C, "Paky").id; buone(H(C), 4, "normale"); mie = H(C).mani[idP].slice();
    function riquadri(w) { return [].slice.call(w.document.querySelectorAll(".quiz-vpot.on .quiz-pcarta")).filter(function (x) { return x.offsetParent; }); }
    function tutteNon() { ["Paky"].concat(amici, ["Ugo"]).forEach(function (n) { if (F(n)) X.nonTiro(F(n)); }); }
    function tuttiVotano() { ["Paky"].concat(amici, ["Ugo"]).forEach(function (n) { if (F(n)) X.vota(F(n), 0); }); }
    async function fino(cond, ms, chi0) { return await W.aspetta(function () { var v = vm(C); if (v.passo === "voto") tuttiVotano(); if (cond(v)) return true; if (v.passo === "poteri") tutteNon(); return false; }, ms); }
    if (!await fino(function (v) { return v.passo === "poteri" && v.nq === 1; }, 40000)) return no("non arriva la prima schermata dei poteri");
    await W.dorme(300);
    var r1 = riquadri(P); if (r1.length !== 5) no("Paky vede " + r1.length + " riquadri, non 4 poteri e «Non tiro»");
    alto = r1[0] ? r1[0].getBoundingClientRect().height : 0;
    var NM = { melma: "Melma", bombe: "Bombe", ghiaccio: "Ghiaccio", giostra: "Giostra", tarlo: "Tarlo", fretta: "Fretta", buio: "Buio", fantasma: "Una alla volta" };
    var e = await X.tira(P, mie[0], "Luca"); if (e) no("Paky non manda " + mie[0] + ": " + e);
    // Ugo arriva tardi, mentre si gioca la 1ª categoria
    await W.apriTel("Ugo", { hash: "gioco=" + ID + "&stanza=" + C, x: 740, prima: prima(4) });
    if (!await fino(function (v) { return v.passo === "poteri" && v.giro === 2; }, 60000)) return no("non arriva la schermata dei poteri della 2ª categoria");
    await W.dorme(300);
    var r2 = riquadri(P), nomi2 = r2.map(function (x) { return x.querySelector("b").textContent; });
    if (r2.length !== 4 || nomi2.indexOf(NM[mie[0]]) >= 0) no("dopo un tiro Paky vede «" + nomi2.join(", ") + "» (dovevano essere gli altri 3 e «Non tiro»)");
    if (r2[0] && Math.abs(r2[0].getBoundingClientRect().height - alto) > 1.5) no("con 3 poteri i riquadri cambiano misura (da " + Math.round(alto) + " a " + Math.round(r2[0].getBoundingClientRect().height) + ")");
    var u = chi(C, "Ugo"); if (!u) return no("Ugo non è entrato alla 2ª categoria"); buone(H(C), 4, "con Ugo arrivato tardi");
    if (!await W.aspetta(function () { return riquadri(F("Ugo")).length === 5; }, 3000)) no("Ugo vede " + riquadri(F("Ugo")).length + " riquadri, non 5");
    // Marco ha la mano di un'app di prima: 8 poteri, 2 già usati → alla ripresa gliene restano 2
    var idM = chi(C, "Marco").id, h = H(C); h.mani0[idM] = Object.keys(NM); h.mani[idM] = Object.keys(NM).slice(2);
    tutteNon();
    if (!await fino(function (v) { return v.passo === "domanda" && v.giro === 2; }, 15000)) no("la domanda non arriva");
    await W.dorme(900);
    h = H(C); maniPrima = {}; h.players.forEach(function (p) { maniPrima[p.id] = firma(h.mani[p.id]); });
    var s0 = (W.statoStanza(C) || {})._s; await W.ricarica("Paky");
    if (!await W.aspetta(function () { var s = W.statoStanza(C) || {}; return s._s && s._s !== s0 && s._r && vm(C).fase === "gioco"; }, 12000)) return no("dopo la ricarica la partita non riprende");
    if (!await W.aspetta(function () { return vm(C).passo === "domanda"; }, 30000)) no("dopo la ripresa non torna la domanda");
    h = H(C);
    h.players.forEach(function (p) { if (p.id !== idM && firma(h.mani[p.id]) !== maniPrima[p.id]) no("dopo la ripresa " + p.nome + " ha «" + firma(h.mani[p.id]) + "», prima «" + maniPrima[p.id] + "»"); });
    if (h.mani[idM].length !== 2) no("la mano di 8 (2 usati) alla ripresa diventa di " + h.mani[idM].length + ", non 2");
    maniPrima[idM] = firma(h.mani[idM]);
    await W.dorme(700); W.spegni("Paky");
    if (!await W.aspetta(function () { var v = vm(C); return v.tiene && v.tiene !== "host" && v.fase === "gioco"; }, 45000)) return no("Paky si è spento e nessuno porta avanti la partita");
    h = H(C); var vice = nomeDi(C, vm(C).tiene);
    if (!h) no("non trovo la partita di " + vice); else h.players.forEach(function (p) { if (p.id !== idP && firma(h.mani[p.id]) !== maniPrima[p.id]) no("con " + vice + " che porta avanti " + p.nome + " ha «" + firma(h.mani[p.id]) + "», prima «" + maniPrima[p.id] + "»"); });
    if (!await fino(function (v) { return v.passo === "poteri" && v.giro === 3; }, 90000)) no("con " + vice + " non arriva la schermata dei poteri della 3ª categoria");
    else { await W.dorme(500); amici.concat(["Ugo"]).forEach(function (n) { var c = chi(C, n), q = riquadri(F(n)).length, m = H(C).mani[c.id].length; if (q !== m + 1) no(n + " vede " + q + " riquadri con " + m + " poteri in mano"); }); }
    errori();
    return "Corta 3, Normale 4, Lunga 5 · dopo un tiro «" + nomi2.join(", ") + "», alti sempre " + Math.round(alto) + " px · Ugo arrivato tardi 4 · dopo la ricarica e con " + vice + " le stesse mani";
  } });
  COPIONE.aggiungi(ID + "-b21", { nome: NOME + ": 🗳️ il voto della categoria in tanti: nomi e categoria sempre dentro la scheda, che non cambia altezza", fai: async function () {
    var AMICI = ["Mariantonietta B", "Luca 🦊", "Marco Antonio 🎸", "Francescopaolo77", "Giovannibattista", "Sara", "Teo", "Ugo 🍕🍕", "Elisabetta"], alte = {}, piu = 0;
    var MIS = [[360, 640], [375, 560], [412, 915], [360, 780]];
    var vecchi = { voto: TEMPI.voto, tutti: TEMPI.tutti }; TEMPI.voto = 90000; TEMPI.tutti = 90000;
    try {
      for (var gi = 0; gi < 2; gi++) {
        var am = gi ? AMICI.slice(0, 1) : AMICI, TEL = ["Paky"].concat(am);
        if (gi) A.pulisci();
        var r = await X.stanza(am, 1), C = r.C; await X.comincia(C, r.P);
        TEL.forEach(function (n, i) { var fr = W.document.getElementById("tel-" + n), m = MIS[i % 4]; fr.style.width = m[0] + "px"; fr.style.height = m[1] + "px"; });
        await W.dorme(900);
        var guarda = function (dove) {
          TEL.forEach(function (n, i) {
            var w = F(n), m = MIS[i % 4].join("x"), box = w.document.querySelector(".quiz-vvoto.on"), qui = " (" + dove + ", in " + TEL.length + ", su " + n + " " + m + ")"; if (!box) no("niente voto" + qui);
            if (box.scrollHeight > box.clientHeight + 1) no("la schermata è più lunga dello schermo di " + (box.scrollHeight - box.clientHeight) + " px" + qui);
            [].forEach.call(box.querySelectorAll(".quiz-opz"), function (b) {
              var R = b.getBoundingClientRect(), nm = b.querySelector(".nm"), voti = +(b.querySelector(".n").textContent || 0), vis = 0, nasc = 0;
              if (nm.scrollWidth > nm.clientWidth + 1 || fuori(nm.getBoundingClientRect(), R)) no("«" + nm.textContent + "» esce dalla scheda" + qui);
              if (Math.abs(parseFloat(w.getComputedStyle(nm).fontSize) - 20) > 0.6) no("«" + nm.textContent + "» scritto a " + w.getComputedStyle(nm).fontSize + qui);
              [].forEach.call(b.querySelectorAll(".vt .v"), function (x) {
                if (w.getComputedStyle(x).display === "none") return;
                if (tagliato(w, x, x.getBoundingClientRect())) no("«" + x.textContent + "» tagliato sotto «" + nm.textContent + "»" + qui);
                if (x.classList.contains("piu")) { nasc = +x.textContent.slice(1); piu++; } else vis++;
              });
              if (vis + nasc !== voti) no("«" + nm.textContent + "» dice " + voti + " voti ma se ne contano " + vis + "+" + nasc + qui);
              if (b.classList.contains("mio") && !b.querySelector(".vt .io")) no("non vedo il mio voto" + qui);
              if (alte[m] == null) alte[m] = R.height; else if (Math.abs(alte[m] - R.height) > 1) no("la scheda «" + nm.textContent + "» è alta " + Math.round(R.height) + " invece di " + Math.round(alte[m]) + qui);
            });
          });
        };
        guarda("nessun voto");
        var giri = [["tutti sulla stessa", 1], ["in due gruppi", 2], ["in tre", 3]];
        for (var q = 0; q < 3; q++) {
          var d = giri[q][1];
          var ok = await W.aspetta(function () { TEL.forEach(function (n, i) { X.vota(F(n), i % d); }); var h = H(C); return h && TEL.every(function (n, i) { var p = chi(C, n); return p && h.voti[p.id] === h.opz[i % d]; }); }, 8000);
          if (!ok) no("i voti non arrivano (" + giri[q][0] + ")");
          await W.dorme(500); guarda(giri[q][0]);
        }
      }
    } finally { TEMPI.voto = vecchi.voto; TEMPI.tutti = vecchi.tutti; }
    if (!piu) no("con 10 nomi lunghi sulla stessa categoria non è mai uscito il «+3»");
    errori();
    return "in 10 e in 2, 4 misure: schede alte " + Object.keys(alte).map(function (m) { return Math.round(alte[m]) + " (" + m + ")"; }).join(", ") + "; niente esce";
  } });
  COPIONE.aggiungi(ID + "-b10", { nome: NOME + ": 👀 a ogni categoria tutti vedono le scelte di tutti, chi tiene la partita compreso (online in 3 + chi guarda, 4 categorie, due ricariche)", fai: async function () {
    var r = await X.stanza(["Giulia", "Luca"], 4), C = r.C, P = r.P;
    await X.comincia(C, P);
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555, prima: prima(4) });
    if (!await W.aspetta(function () { return scena(F("Dina")); }, 8000)) no("Dina che guarda non vede la partita");
    // 📱 telefoni di misure diverse: Giulia un iPhone con le barre di Safari aperte (375x560), Luca 360x640, Dina 360x700, Paky 360x740
    var misura = function (n, L, A) { var fr = W.document.getElementById("tel-" + n); if (!fr) return; fr.style.width = L + "px"; fr.style.height = A + "px"; fr.contentWindow.dispatchEvent(new fr.contentWindow.Event("resize")); };
    var MIS = { Giulia: [375, 560], Luca: [360, 640], Dina: [360, 700] };
    Object.keys(MIS).forEach(function (n) { misura(n, MIS[n][0], MIS[n][1]); });
    var TEL0 = ["Paky", "Giulia", "Luca", "Dina"], visti = { voti: 0, ris: 0 }, ric = [], vuoti = [], marco = "";
    var TEL = TEL0;
    function telDi() { var m = chi(C, "Marco"); TEL = m && !m.via && F("Marco") ? TEL0.concat(["Marco"]) : TEL0; return TEL; }
    var nomeVisto = function (tel, n) { return tel === n ? "tu" : n === "Paky" ? "IL PAPPONE" : n; };
    // 🗳️ il voto: Paky la 1ª categoria, Giulia la 2ª, Luca la 3ª (a giro), poi su ogni telefono chi ha votato cosa
    async function voto(v) {
      var ultimo = "", chiVota = { Paky: (v.giro) % 3, Giulia: (v.giro + 1) % 3, Luca: (v.giro + 2) % 3 };
      telDi();
      await W.aspetta(function () { return ["Paky", "Giulia", "Luca"].every(function (n) { return F(n).document.querySelectorAll(".quiz-vvoto.on .quiz-opz").length === 3; }); }, 6000);
      ["Paky", "Giulia", "Luca"].forEach(function (n) { X.vota(F(n), chiVota[n]); });
      var atteso = function (tel) { return [0, 1, 2].map(function (j) { return ["Paky", "Giulia", "Luca"].filter(function (n) { return chiVota[n] === j; }).map(function (n) { return nomeVisto(tel, n); }).sort().join(","); }); };
      var ok = await W.aspetta(function () {
        var hv = (H(C) || {}).voti || {};   // (un voto che non è arrivato a chi tiene la partita si ritocca: qui si guarda cosa si VEDE)
        ["Paky", "Giulia", "Luca"].forEach(function (n) { var p = chi(C, n); if (p && !hv[p.id]) X.vota(F(n), chiVota[n]); });
        if (nomiVoto(F("Paky")).length) ultimo = TEL.map(function (tel) { return tel + " vede «" + nomiVoto(F(tel)).map(function (a) { return a.join(",") || "—"; }).join(" | ") + "»"; }).join("; ");
        return TEL.every(function (tel) { var vis = nomiVoto(F(tel)).map(function (a) { return a.slice().sort().join(","); }); return atteso(tel).join("|") === vis.join("|"); });
      }, 4000);
      if (!ok) no("categoria " + v.giro + ": al voto non tutti vedono chi ha votato cosa (l ultima volta: " + ultimo + "; dovevano: " + TEL.map(function (tel) { return tel + " «" + atteso(tel).join(" | ") + "»"; }).join("; ") + ")");
      visti.voti++;
    }
    // ✅ il risultato: su ogni telefono, sulla risposta scelta da ognuno il suo nome (e solo lì), anche a chi tiene la partita
    async function risultato(v) {
      var sc = v.ris.scelte, chiHa = {};
      telDi(); if (TEL.indexOf("Marco") >= 0 && !marco) marco = "Marco (arrivato alla 1ª categoria) gioca dalla categoria " + v.giro;
      (v.players || []).forEach(function (p) { if (sc[p.id] != null) chiHa[p.nome === "IL PAPPONE" ? "Paky" : p.nome] = sc[p.id]; });
      if (!("Paky" in chiHa)) vuoti.push(v.giro + "." + v.nd);
      var atteso = function (tel) { return [0, 1, 2, 3].map(function (i) { return Object.keys(chiHa).filter(function (n) { return chiHa[n] === i; }).map(function (n) { return nomeVisto(tel, n); }).sort().join(","); }); };
      var vede = function (tel) { return [0, 1, 2, 3].map(function (i) { return (nomiSu(F(tel), i) || []).slice().sort().join(","); }); };
      var ok = await W.aspetta(function () { return vm(C).passo !== "risultato" || TEL.every(function (tel) { return F(tel) && atteso(tel).join("|") === vede(tel).join("|"); }); }, 9000);
      if (!ok || vm(C).passo !== "risultato") no("categoria " + v.giro + ", domanda " + v.nd + ": al risultato non tutti vedono chi ha scelto cosa (" + TEL.map(function (tel) { return tel + " vede «" + vede(tel).map(function (x) { return x || "—"; }).join(" | ") + "», doveva «" + atteso(tel).join(" | ") + "»"; }).join("; ") + ")");
      visti.ris++;
    }
    // ⚡ come in una serata vera: a ogni schermata dei poteri chi ne ha ancora ne manda uno (Paky e Luca a Giulia, Giulia a Paky; se il
    //   bersaglio è già colpito in questa categoria, all altro), così dal secondo giro ci sono i malus e la riga di chi ha tirato cosa a chi
    var tiri = [];
    async function poteri(v) {
      var h = H(C); if (!h) return;
      var BERS = { Paky: ["Giulia", "Luca"], Giulia: ["Paky", "Luca"], Luca: ["Giulia", "Paky"] };
      for (var n of ["Paky", "Giulia", "Luca"]) {
        h = H(C); if (!h || h.passo !== "poteri") break;
        var me = chi(C, n), mano = (h.mani && h.mani[me.id]) || [], fatto = false;
        if (mano.length && !(h.tirato || {})[me.id]) for (var b of BERS[n]) {
          var bid = chi(C, b).id, su = h.colpi.filter(function (c) { return c.a === bid; }).map(function (c) { return c.m; });
          var tipo = mano.filter(function (m) { return su.indexOf(m) < 0; })[0]; if (!tipo) continue;
          var e = await X.tira(F(n), tipo, b === "Paky" ? "IL PAPPONE" : b);
          if (!e) { tiri.push(n + "→" + b + " " + tipo + " (" + v.giro + "." + (v.ndP || v.nd) + ")"); fatto = true; break; }
          if (!/spento/.test(e)) break;
        }
        if (!fatto) X.nonTiro(F(n));
      }
      if (F("Marco")) await W.aspetta(function () { return X.nonTiro(F("Marco")) || vm(C).passo !== "poteri"; }, 2000);   // (Marco, arrivato tardi: «Non tiro»)
    }
    await X.gioca(C, {
      voto: voto,
      poteri: poteri,
      scegli: function (n, v, g) {
        var q = v.nq || 0;
        if (n === "Paky") return q % 3 === 0 ? (g + 1) % 4 : g;
        if (n === "Giulia") return q % 2 ? (g + 2) % 4 : g;
        return q % 3 === 1 ? g : (g + 3) % 4;
      },
      domanda: async function (v) {
        // alla 2ª domanda della 1ª categoria arriva Marco (gioca dalla categoria dopo); alla 2ª della 2ª Giulia ricarica; alla 2ª della 3ª Paky
        if (v.giro === 1 && v.nd === 2 && !F("Marco")) {
          await W.apriTel("Marco", { hash: "gioco=" + ID + "&stanza=" + C, x: 740, prima: prima(4) });
          if (!await W.aspetta(function () { return scena(F("Marco")); }, 8000)) no("Marco arrivato tardi non vede la partita");
          return;
        }
        if (v.nd !== 2 || (v.giro !== 2 && v.giro !== 3)) return;
        var n = v.giro === 2 ? "Giulia" : "Paky";
        await W.dorme(300);
        if (n === "Giulia") { await W.ricarica("Giulia", { hash: "gioco=" + ID + "&stanza=" + C, prima: prima(4) }); misura("Giulia", MIS.Giulia[0], MIS.Giulia[1]); }
        else {
          var s0 = (W.statoStanza(C) || {})._s;
          await W.ricarica("Paky");
          if (!await W.aspetta(function () { var s = W.statoStanza(C) || {}; return s._s && s._s !== s0 && vm(C).fase === "gioco"; }, 15000)) no("dopo la ricarica di Paky la partita non riprende");
        }
        if (!await W.aspetta(function () { return scena(F(n)); }, 10000)) no(n + " dopo la ricarica non torna in partita");
        ric.push(n + " alla categoria " + v.giro);
      },
      risultato: risultato
    });
    if (visti.voti < 4) no("voti guardati solo " + visti.voti + " volte su 4");
    if (visti.ris < 10) no("risultati guardati solo " + visti.ris + " volte (dovevano essere almeno 10 su 12: due possono passare mentre si ricarica)");
    if (!marco) no("Marco, arrivato tardi, non è mai entrato a giocare");
    errori();
    if (tiri.length < 4) no("poteri tirati solo " + tiri.length + " volte (" + tiri.join(", ") + ")");
    return "voti guardati " + visti.voti + " volte e risultati " + visti.ris + " volte su 4 telefoni (Paky, Giulia 375x560, Luca 360x640, Dina che guarda 360x700): ognuno vede le scelte di tutti, Paky compreso · " + marco + " e vede anche lui le scelte di tutti · poteri: " + tiri.join(", ") + " · ricariche: " + ric.join(", ") +
      (vuoti.length ? " · Paky senza risposta alle domande " + vuoti.join(", ") : "");
  } });
  // 👀 quiz-b11 (6 dic 2026, il proprietario: «escono i puntini di quello che le persone hanno risposto, a partire da chi ha sbagliato fino
  //   a chi ha fatto giusto… non tutto insieme»): online in 5 (Paky tiene la partita, Giulia, Luca, Marco, Ugo) + Dina che guarda col
  //   link, con la rete lenta (150 ms a messaggio) e gli orologi sfasati (Giulia +1,2 s, Luca −1,5 s, Ugo +2,5 s, Dina +0,8 s); i tempi
  //   veri della rivelazione (partenza 0,6 s, un passo ogni 0,9 s, pausa 0,6 s, punti dopo 0,8 s). Tre domande:
  //   1ª tutti diversi (Paky, Giulia e Luca su tre sbagliate, Ugo con Paky, Marco giusta); 2ª tutti giusti tranne Ugo che non risponde;
  //   3ª Paky e Giulia sulla stessa sbagliata. Su ogni telefono: le sbagliate scelte una alla volta nell'ordine della foto, poi la
  //   giusta, poi i punti; i momenti all'ora di chi tiene la partita (tra chi gioca al massimo 100 ms di differenza, Dina un viaggio di
  //   rete dopo); i passi lunghi uguali; le sbagliate che nessuno ha scelto spente subito; i gettoni nascosti finché la loro risposta non
  //   esce (poi i nomi giusti); i punti in alto fermi fino ai punti; i riquadri che non si spostano; «Senza risposta: Ugo» solo ai punti.
  //   NON con --veloce: misura i millisecondi.
  COPIONE.aggiungi(ID + "-b11", { nome: NOME + ": 👀 la rivelazione a passi (in 5 + chi guarda, rete lenta, orologi sfasati): prima le sbagliate una alla volta, poi la giusta, poi i punti, uguale su tutti", fai: async function () {
    var T11 = Object.assign({}, TEMPI, { fermo: 2500, scende: 2500, ris: 1500, ris3: 900, rivVia: 600, rivPasso: 900, rivPausa: 600, rivPunti: 800 });
    function prima11(w) { w.__QUIZ_TEMPI = T11; w.__QUIZ_GIRI = 1; w.__QUIZ_SVELA = false; }   // (👀 dal 13 dic 2026 lo svelamento è in due tempi, quiz-b18: questa prova guarda quello a passi, che resta dietro l'interruttore)
    var rit0 = W.BR.ritardo, out = [];
    W.BR.ritardo = 150;   // 🐢 ogni messaggio ci mette 150 ms
    try {
      var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima11 }), C = await W.apriStanza(P, NOME);
      var amici = [["Giulia", 1200], ["Luca", -1500], ["Marco", 0], ["Ugo", 2500]];
      for (var a0 = 0; a0 < amici.length; a0++) {
        await W.apriTel(amici[a0][0], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * (a0 + 1), prima: prima11, orologio: amici[a0][1] });
        var n0 = amici[a0][0]; if (!await W.aspetta(function () { return !!chi(C, n0); }, 10000)) no(n0 + " non entra in saletta");
      }
      await X.comincia(C, P);
      await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 1110, prima: prima11, orologio: 800 });
      var GIOC = ["Paky", "Giulia", "Luca", "Marco", "Ugo"], TUTTI = GIOC.concat(["Dina"]), log = {}, RIS = {}, PUNTI = {}, spiati = {};
      // 🕵️ in ogni telefono, a ogni cambio delle risposte: chi è rossa/verde/spenta, quanti gettoni si vedono, i punti in alto, i posti
      function stato(w) {
        var box = w.document.querySelector(".quiz-vdom.on"); if (!box || !box.classList.contains("ris")) return null;
        var b = [].slice.call(box.querySelectorAll(".quiz-r")), r = box.querySelector(".quiz-risp");
        var sz = [].find.call(box.querySelectorAll(".quiz-tiri .t"), function (x) { return /Senza risposta/.test(x.textContent); });
        return { cl: b.map(function (x) { return x.classList.contains("giusta") ? "G" : x.classList.contains("rossa") || x.classList.contains("sbagliata") ? "R" : x.classList.contains("spenta") ? "s" : "-"; }).join(""),
          vis: b.map(function (x) { var c = x.querySelector(".quiz-chi"); return !c || c.classList.contains("nasc") ? 0 : c.querySelectorAll(".quiz-tk").length; }),
          nomi: b.map(function (x) { return [].map.call(x.querySelectorAll(".quiz-tk .n"), function (n) { return n.textContent; }).sort().join(","); }),
          punti: !!(r && r.classList.contains("punti")),
          chips: [].map.call(w.document.querySelectorAll(".quiz-chip"), function (c) { return ((c.querySelector(".nm") || {}).textContent || "") + "=" + ((c.querySelector("b") || {}).textContent || ""); }).join(" "),
          top: b.map(function (x) { return Math.round(x.getBoundingClientRect().top * 2) / 2; }).join(","),
          senza: sz ? (sz.classList.contains("nasc") ? "nascosto" : "visto") + ": " + sz.textContent : "" };
      }
      function spia(nome) {
        var w = F(nome), box = w.document.querySelector(".quiz-vdom"); if (!box || spiati[nome] === box) return; spiati[nome] = box;
        var ult = "";
        var f = function () {
          var s = stato(w); if (!s) { ult = ""; return; }
          var k = s.cl + "|" + s.vis.join(",") + "|" + s.punti; if (k === ult) return; ult = k;
          var h = H(C); (log[nome] = log[nome] || []).push(Object.assign({ t: W.performance.now(), dn: w.Date.now(), nq: h ? h.nq : 0 }, s));
        };
        new w.MutationObserver(f).observe(box, { attributes: true, subtree: true, attributeFilter: ["class"] });
      }
      await X.gioca(C, {
        voto: async function () { GIOC.forEach(function (n) { X.vota(F(n), 0); }); },
        scegli: function (n, v, g) {
          if (v.nd === 1) return { Paky: (g + 1) % 4, Giulia: (g + 2) % 4, Luca: (g + 3) % 4, Marco: g, Ugo: (g + 1) % 4 }[n];
          if (v.nd === 2) return n === "Ugo" ? null : g;
          return n === "Paky" || n === "Giulia" ? (g + 2) % 4 : g;
        },
        domanda: async function () { TUTTI.forEach(spia); },
        risultato: async function (v) {
          var h = H(C); RIS[v.nq] = JSON.parse(JSON.stringify(h.ris));
          PUNTI[v.nq] = {}; h.players.forEach(function (p) { PUNTI[v.nq][p.nome] = p.punti; });
        }
      });
      // 📏 i conti, domanda per domanda
      var offP = (log.Paky || []).map(function (e) { return e.dn - e.t; }).sort(function (a, b) { return a - b; });
      offP = offP[Math.floor(offP.length / 2)];   // (l'ora di Paky, che tiene la partita, sull'orologio delle prove)
      var scarti = [], dinaS = [], passi = [];
      Object.keys(RIS).forEach(function (q) {
        var R = RIS[q], n = R.ord.length, parte = R.parte - offP, cosa = "domanda " + q;
        var sc = R.scelte, scelte = {}; Object.keys(sc).forEach(function (id) { scelte[sc[id]] = (scelte[sc[id]] || 0) + 1; });
        var voluto = R.ord.map(function (i, k) { return { i: i, t: parte + k * R.passo, c: "R" }; }).concat([{ i: R.g, t: parte + n * R.passo + R.pausa, c: "G" }]);
        var tPunti = parte + n * R.passo + R.pausa + R.punti;
        var giuste = [0, 1, 2, 3].filter(function (i) { return i !== R.g && !scelte[i]; });
        TUTTI.forEach(function (tel) {
          var L = (log[tel] || []).filter(function (e) { return e.nq === +q; });
          if (!L.length) return no(cosa + ": " + tel + " non ha visto il risultato");
          var e0 = L[0];
          // all'inizio: spente le sbagliate di nessuno, niente gettoni, niente punti
          giuste.forEach(function (i) { if (e0.cl[i] !== "s") no(cosa + ": " + tel + " non vede spenta subito la sbagliata che nessuno ha scelto (" + e0.cl + ")"); });
          if (e0.vis.some(function (x) { return x; }) && e0.t < parte - 50) no(cosa + ": " + tel + " vede i gettoni prima della rivelazione (" + e0.vis.join(",") + ")");
          // i passi: in ordine, all'ora giusta
          var tempi = [];
          voluto.forEach(function (x, k) {
            var e = L.filter(function (e) { return e.cl[x.i] === x.c; })[0];
            if (!e) return no(cosa + ": " + tel + " non vede mai la risposta " + (x.i + 1) + " diventare " + (x.c === "G" ? "verde" : "rossa"));
            var d = e.t - x.t; tempi.push(e.t);
            if (tel === "Dina") dinaS.push(Math.round(d)); else scarti.push(Math.round(d));
            if (tel !== "Dina" && (d < -40 || d > 120)) no(cosa + ": " + tel + " vede il passo " + (k + 1) + " a " + Math.round(d) + " ms dall'ora di chi tiene la partita");
            if (tel === "Dina" && (d < -40 || d > W.BR.ritardo + 200)) no(cosa + ": Dina che guarda vede il passo " + (k + 1) + " a " + Math.round(d) + " ms");
            if (e.vis[x.i] !== (scelte[x.i] || 0)) no(cosa + ": " + tel + " al passo " + (k + 1) + " vede " + e.vis[x.i] + " gettoni sulla risposta " + (x.i + 1) + " (dovevano essere " + (scelte[x.i] || 0) + ")");
            // le risposte che escono dopo: ancora senza gettoni
            voluto.slice(k + 1).forEach(function (y) { if (e.vis[y.i]) no(cosa + ": " + tel + " vede i gettoni della risposta " + (y.i + 1) + " prima del suo passo"); if (e.cl[y.i] === "R" || e.cl[y.i] === "G") no(cosa + ": " + tel + " vede la risposta " + (y.i + 1) + " prima del suo passo"); });
            if (x.c === "G" && e.punti) no(cosa + ": " + tel + " vede i punti insieme alla giusta");
            if (x.c === "G" && tel !== "Dina") {   // i punti in alto: ancora quelli di prima
              GIOC.forEach(function (n2) { var nm = n2 === "Paky" ? "IL PAPPONE" : n2, idn = chi(C, n2).id, pr = PUNTI[q][nm] - (R.presi[idn] || 0);
                var re = new RegExp("(^| )(📶 )?" + nm + "=([^ ]+)"), m = e.chips.match(re), vale = m ? m[3].replace(/\./g, "").replace("−", "-") : null;
                if (vale !== null && +vale !== pr) no(cosa + ": " + tel + " vede i punti di " + nm + " già cambiati prima dei punti (" + m[3] + " invece di " + pr + ")"); });
            }
          });
          if (tel === "Paky") for (var k2 = 1; k2 < n; k2++) passi.push(Math.round(tempi[k2] - tempi[k2 - 1]));
          var eP = L.filter(function (e) { return e.punti; })[0];
          if (!eP) no(cosa + ": " + tel + " non arriva ai punti");
          else {
            var dP = eP.t - tPunti; if (tel !== "Dina" && (dP < -40 || dP > 120)) no(cosa + ": " + tel + " vede i punti a " + Math.round(dP) + " ms dall'ora giusta");
            if (L.some(function (e) { return e.top !== e0.top; })) no(cosa + ": " + tel + ": i riquadri delle risposte si spostano durante la rivelazione (" + e0.top + " → " + L.filter(function (e) { return e.top !== e0.top; })[0].top + ")");
            // i nomi sui gettoni: tutti quelli che hanno scelto quella risposta
            var attesi = [0, 1, 2, 3].map(function (i) { return GIOC.filter(function (n2) { return sc[chi(C, n2).id] === i; }).map(function (n2) { return n2 === tel ? "tu" : n2 === "Paky" ? "IL PAPPONE" : n2; }).sort().join(","); });
            if (eP.nomi.join("|") !== attesi.join("|")) no(cosa + ": " + tel + " legge sui gettoni «" + eP.nomi.join(" | ") + "» (dovevano «" + attesi.join(" | ") + "»)");
            if (+q === 2 && tel !== "Ugo") {
              var prima2 = L.filter(function (e) { return !e.punti; }).map(function (e) { return e.senza; });
              if (prima2.some(function (s) { return /visto/.test(s); })) no(cosa + ": " + tel + " legge «Senza risposta» prima dei punti");
              if (!/visto: .*Senza risposta: Ugo/.test(eP.senza)) no(cosa + ": " + tel + " non legge «Senza risposta: Ugo» ai punti («" + eP.senza + "»)");
            }
            if (+q === 2 && tel === "Ugo" && /Senza risposta/.test(eP.senza)) no("Ugo legge «Senza risposta» su sé stesso: lo dice già la sua riga");
          }
        });
        out.push(cosa + ": " + n + " sbagliate scelte (" + R.ord.map(function (i) { return i + 1; }).join(", ") + "), poi la " + (R.g + 1));
      });
      if (Object.keys(RIS).length < 3) no("risultati visti solo " + Object.keys(RIS).length + " volte su 3");
      if (passi.some(function (p) { return Math.abs(p - 900) > 40; })) no("i passi non sono lunghi uguali (" + passi.join(", ") + " ms invece di 900)");
      scarti.sort(function (a, b) { return a - b; }); dinaS.sort(function (a, b) { return a - b; });
      out.push("tra chi gioca i passi arrivano da " + scarti[0] + " a " + scarti[scarti.length - 1] + " ms dall'ora di chi tiene la partita, Dina che guarda da " + dinaS[0] + " a " + dinaS[dinaS.length - 1] + " ms (rete a 150 ms)");
      out.push("passi di " + passi.join(", ") + " ms");
      errori();
    } finally { W.BR.ritardo = rit0; }
    return out.join(" · ");
  } });
  // 👀 quiz-b12 (6 dic 2026, il difetto dell'ospite: un'altra strada) online in 3 + Dina che guarda. Alla 2ª domanda della 1ª categoria il
  //   telefono di Paky, che tiene la partita, perde la rete (come l'app ferma in un'altra app): dopo pochi secondi la partita la
  //   porta avanti un amico; poi il telefono di Paky torna e rientra da giocatore. Da lì a OGNI voto e a OGNI risultato, su tutti e 4 i
  //   telefoni, chi ha votato e scelto cosa, Paky compreso («tu» sul suo).
  COPIONE.aggiungi(ID + "-b12", { nome: NOME + ": 👀 chi tiene la partita va via un attimo, un amico la prende, lui torna da giocatore: tutti vedono ancora le sue scelte", fai: async function () {
    var r = await X.stanza(["Giulia", "Luca"], 3), C = r.C, P = r.P;
    await X.comincia(C, P);
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555, prima: prima(3) });
    if (!await W.aspetta(function () { return scena(F("Dina")); }, 8000)) no("Dina che guarda non vede la partita");
    var TEL = ["Paky", "Giulia", "Luca", "Dina"], GIOC = ["Paky", "Giulia", "Luca"], visti = { voti: 0, ris: 0 }, fatto = false, vice = null, dopo = false, pill = "";
    var nomeVisto = function (tel, n) { return tel === n ? "tu" : n === "Paky" ? "IL PAPPONE" : n; };
    async function voto(v) {
      var chiVota = { Paky: (v.giro) % 3, Giulia: (v.giro + 1) % 3, Luca: (v.giro + 2) % 3 }, ultimo = "";
      await W.aspetta(function () { return GIOC.every(function (n) { return F(n).document.querySelectorAll(".quiz-vvoto.on .quiz-opz").length === 3; }); }, 6000);
      GIOC.forEach(function (n) { X.vota(F(n), chiVota[n]); });
      if (!dopo) return;
      var atteso = function (tel) { return [0, 1, 2].map(function (j) { return GIOC.filter(function (n) { return chiVota[n] === j; }).map(function (n) { return nomeVisto(tel, n); }).sort().join(","); }); };
      var ok = await W.aspetta(function () {
        if (nomiVoto(F("Paky")).length) ultimo = TEL.map(function (tel) { return tel + " vede «" + nomiVoto(F(tel)).map(function (a) { return a.join(",") || "—"; }).join(" | ") + "»"; }).join("; ");
        return TEL.every(function (tel) { return atteso(tel).join("|") === nomiVoto(F(tel)).map(function (a) { return a.slice().sort().join(","); }).join("|"); });
      }, 4000);
      if (!ok) no("categoria " + v.giro + " (dopo il cambio): al voto non tutti vedono chi ha votato cosa (l ultima volta: " + ultimo + ")");
      visti.voti++;
    }
    async function risultato(v) {
      if (!dopo) return;
      var sc = v.ris.scelte, chiHa = {};
      (v.players || []).forEach(function (p) { if (sc[p.id] != null) chiHa[p.nome === "IL PAPPONE" ? "Paky" : p.nome] = sc[p.id]; });
      if (!("Paky" in chiHa)) no("categoria " + v.giro + ", domanda " + v.nd + ": la risposta di Paky non è arrivata a chi tiene la partita (" + vice + ")");
      var atteso = function (tel) { return [0, 1, 2, 3].map(function (i) { return Object.keys(chiHa).filter(function (n) { return chiHa[n] === i; }).map(function (n) { return nomeVisto(tel, n); }).sort().join(","); }); };
      var vede = function (tel) { return [0, 1, 2, 3].map(function (i) { return (nomiSu(F(tel), i) || []).slice().sort().join(","); }); };
      var ok = await W.aspetta(function () { return vm(C).passo !== "risultato" || TEL.every(function (tel) { return F(tel) && atteso(tel).join("|") === vede(tel).join("|"); }); }, 9000);
      if (!ok || vm(C).passo !== "risultato") no("categoria " + v.giro + ", domanda " + v.nd + " (dopo il cambio): al risultato non tutti vedono chi ha scelto cosa (" + TEL.map(function (tel) { return tel + " vede «" + vede(tel).map(function (x) { return x || "—"; }).join(" | ") + "», doveva «" + atteso(tel).join(" | ") + "»"; }).join("; ") + ")");
      visti.ris++;
    }
    await X.gioca(C, {
      voto: voto,
      scegli: function (n, v, g) { var q = v.nq || 0; if (n === "Paky") return q % 2 ? g : (g + 1) % 4; if (n === "Giulia") return q % 3 ? g : (g + 2) % 4; return (g + 3) % 4; },
      domanda: async function (v) {
        if (fatto || v.giro !== 1 || v.nd !== 2) return;
        fatto = true;
        await W.dorme(300);
        W.spegni("Paky");   // 📵 il telefono di Paky perde la rete (come l app che resta in un altra app e il telefono la ferma)
        if (!await W.aspetta(function () { var t = vm(C).tiene; return t && t !== "host" && vm(C).fase === "gioco"; }, 25000)) no("il telefono di Paky si è fermato e nessuno porta avanti la partita");
        vice = nomeDi(C, vm(C).tiene);
        await W.dorme(1500);
        W.riaccendi("Paky");   // 📱 torna
        if (!await W.aspetta(function () { var p = chi(C, "Paky"); return p && !p.via && vm(C).tiene !== "host"; }, 20000)) no("Paky tornato non rientra da giocatore (" + JSON.stringify((vm(C).players || []).map(function (p) { return p.nome + (p.via ? " via" : ""); })) + ")");
        if (!await W.aspetta(function () { return scena(F("Paky")); }, 8000)) no("Paky tornato non vede la partita");
        pill = ((F("Paky").document.querySelector(".pillola,.sg-pillola,[class*=pillol]") || {}).textContent || "").trim().slice(0, 80);
        dopo = true;
      },
      risultato: risultato
    });
    if (!vice) no("nessun cambio di chi tiene la partita");
    if (visti.voti < 2) no("voti guardati dopo il cambio solo " + visti.voti + " volte");
    if (visti.ris < 6) no("risultati guardati dopo il cambio solo " + visti.ris + " volte");
    errori();
    return "il telefono di Paky si ferma alla 2ª domanda, la partita la prende " + vice + (pill ? " (Paky legge «" + pill + "»)" : "") + "; dopo: voti guardati " + visti.voti + " volte e risultati " + visti.ris + " volte su 4 telefoni: tutti vedono le scelte di tutti, Paky compreso";
  } });
  // ⭐ quiz-b13 (6 dic 2026, il proprietario tramite il Cervello: «cerchiamo di renderlo un po' competitivo»): online in 3 + Dina che guarda,
  //   2 categorie. In ogni categoria la 1ª domanda facile (400), la 2ª media (500), la 3ª difficile (600): il valore parte da lì, resta fermo
  //   3, 4 o 5 s (qui in proporzione) e scende SEMPRE alla stessa velocità, quindi la difficile dura di più. Su tutti e 4 i telefoni: la scala
  //   ⭐ 400 · ⭐⭐ 500 · ⭐⭐⭐ 600 all'annuncio, le stelline della domanda, il numero che parte dal suo valore e a metà discesa vale la metà.
  //   Paky risponde giusto ancora fermo (tutti i punti), Giulia giusta a metà discesa (i punti di quel momento), Luca sbagliata subito (meno
  //   tutti i punti). 1ª categoria: le facili sono tutte già uscite su questo telefono → la facile uscita da più tempo (la memoria per livello).
  //   2ª categoria: le facili non ci sono più → il livello più vicino (media, media, difficile). Alla difficile della 2ª Luca ha la Fretta:
  //   600 fermo come tutti i malus di Fretta (2 s), poi a 0 nel tempo della Fretta.
  COPIONE.aggiungi(ID + "-b13", { nome: NOME + ": ⭐ facile, media e difficile: 400, 500 e 600, più tempo alla difficile, le stelline, la Fretta uguale, la memoria per livello, il livello vicino", fai: async function () {
    var T13 = Object.assign({}, TEMPI, { arg: 2600, arg1: 2600, fermo: 4000, scende: 6000, fermoF: 1500, scendeF: 3000, grazia: 700 });
    function prima13(w) { w.__QUIZ_TEMPI = T13; w.__QUIZ_GIRI = 2; }
    function hq(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
    function valT(ms, td, fr) { var f = fr ? T13.fermoF : td.fermo, s = fr ? T13.scendeF : td.scende, m = td.max / 2; if (ms <= f) return td.max; return Math.max(m, m + Math.ceil((td.max - m) / 10 * (1 - Math.min(ms - f, s) / s)) * 10); }   // (½ dal 13 dic 2026 giù fino alla metà)
    function num(w) { var p = w.document.querySelector(".quiz-vdom.on .quiz-pt"); if (!p || !p.offsetParent || !p.textContent) return null; return +p.textContent.replace(/\./g, "").replace("−", "-"); }
    function stelleDi(w) { var s = w.document.querySelector(".quiz-vdom.on .quiz-dstelle"); return s && s.offsetParent ? s.querySelectorAll(".quiz-stella").length : -1; }
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima13 }), C = await W.apriStanza(P, NOME);
    for (var a0 = 0, am = ["Giulia", "Luca"]; a0 < am.length; a0++) {
      await W.apriTel(am[a0], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * (a0 + 1), prima: prima13 });
      var n0 = am[a0]; if (!await W.aspetta(function () { return !!chi(C, n0); }, 8000)) no(n0 + " non entra in saletta");
    }
    await X.comincia(C, P);
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555, prima: prima13 });
    if (!await W.aspetta(function () { return scena(F("Dina")) && F("Dina").document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita");
    var TEL = ["Paky", "Giulia", "Luca", "Dina"], idP = chi(C, "Paky").id, idG = chi(C, "Giulia").id, idL = chi(C, "Luca").id;
    var seq = [], vecchia = null, cat2 = null, attesi = {}, out = [], fr6 = false;
    await X.gioca(C, {
      argomento: async function (v) {
        var w = tiene(C), cat = v.cat, dom = w.SG_QUIZ_DOM[cat];
        if (v.giro === 1) {   // la memoria: tutte le facili di questa categoria già uscite su questo telefono, la prima della lista è la più vecchia
          var fac = dom.filter(function (q) { return q[0] === 1; }).map(function (q) { return cat + "|" + hq(q[1]); });
          w.localStorage.setItem("sg-quiz-uscite", JSON.stringify(fac)); vecchia = fac[0];
        } else { w.SG_QUIZ_DOM[cat] = dom.filter(function (q) { return q[0] !== 1; }); cat2 = cat; }   // le facili finite: il livello vicino
        await W.dorme(250);
        TEL.forEach(function (n) {
          var t = [].map.call(F(n).document.querySelectorAll(".quiz-varg.on .quiz-adn .quiz-ascala"), function (c) { return c.querySelectorAll(".quiz-stella").length + "|" + c.textContent; }).join(" ");
          if (t !== "1|400 2|500 3|600") no(n + " all'annuncio della categoria " + v.giro + " non vede ⭐ 400 · ⭐⭐ 500 · ⭐⭐⭐ 600 («" + t + "»)");
        });
      },
      scegli: function () { return null; },   // (rispondono nella domanda, ai momenti giusti)
      poteri: async function (v) {
        if (v.nq === 5) {   // prima della difficile della 2ª categoria: Giulia manda la Fretta a Luca
          tiene(C).__quizMani(idG, ["fretta"]);
          var e = await X.tira(F("Giulia"), "fretta", "Luca"); if (e) no("Giulia non manda la Fretta a Luca: " + e); else fr6 = true;
        }
        ["Paky", "Giulia", "Luca"].forEach(function (n) { X.nonTiro(F(n)); });
      },
      domanda: async function (v, g) {
        var h = H(C), d = livD(h.dom.d), td = tD(T13, d), atteso = v.giro === 1 ? v.nd : v.nd === 3 ? 3 : 2, frL = v.nq === 6 && fr6;
        seq.push(d);
        if (d !== atteso) no("categoria " + v.giro + ", domanda " + v.nd + ": livello " + d + " (doveva essere " + atteso + ")");
        if (v.dom.d !== d) no("nella foto la domanda " + v.nq + " ha il livello " + v.dom.d + " invece di " + d);
        if (v.giro === 2 && h.dom.k.indexOf(cat2 + "|") !== 0) no("la 2ª categoria non è quella senza facili");
        if (v.nq === 1 && h.dom.k !== vecchia) no("con le facili tutte già uscite non prende la facile uscita da più tempo (" + h.dom.k + " invece di " + vecchia + ")");
        if (Math.abs((h.scadenza - h.esce) - (td.fermo + td.scende)) > 3) no("domanda " + v.nq + " (livello " + d + "): dura " + (h.scadenza - h.esce) + " ms invece di " + (td.fermo + td.scende));
        while (Date.now() < h.esce + 250) await W.dorme(30);
        await W.dorme(150);
        TEL.forEach(function (n) {
          var st = stelleDi(F(n)), nm = num(F(n));
          if (st !== d) no(n + " alla domanda " + v.nq + " vede " + st + " stelline invece di " + d);
          if (nm !== td.max) no(n + " alla domanda " + v.nq + " (livello " + d + ") vede partire il numero da " + nm + " invece di " + td.max);
        });
        // Paky: giusta ancora ferma (tutti i punti); Luca: sbagliata subito (meno tutti i punti), o con la Fretta giusta a metà della sua discesa
        X.rispondi(F("Paky"), g);
        if (!frL) X.rispondi(F("Luca"), (g + 1) % 4);
        else {
          if (!F("Luca").document.querySelector(".quiz-vdom.on .quiz-riga.fretta")) no("alla difficile Luca non ha la Fretta");
          var tL = h.esce + T13.fermoF + T13.scendeF / 2; while (Date.now() < tL) await W.dorme(20);
          var nL = num(F("Luca")); if (!(Math.abs(nL - 450) <= 40)) no("con la Fretta a metà della sua discesa il numero di Luca dice " + nL + " (circa 450: ½ da 600 alla metà)");
          X.rispondi(F("Luca"), g);
        }
        // Giulia: guarda il numero a metà discesa (la metà del valore), poi risponde giusto
        var tG = h.esce + td.fermo + td.scende / 2; while (Date.now() < tG) await W.dorme(20);
        var nG = num(F("Giulia"));
        if (!(Math.abs(nG - td.max * 3 / 4) <= 30)) no("domanda " + v.nq + ": a metà discesa il numero di Giulia dice " + nG + " (circa " + td.max * 3 / 4 + ": ½ a metà strada tra il pieno e la metà)");
        X.rispondi(F("Giulia"), g);
        attesi[v.nq] = { d: d, td: td, frL: frL, nG: nG };
      },
      risultato: async function (v) {
        var a = attesi[v.nq]; if (!a) return no("domanda " + v.nq + ": la prova non l'ha vista");
        var h = H(C), rG = h.risp[idG], rL = h.risp[idL], ve = v.ris.veloce || {};
        v = Object.assign({}, v, { ris: Object.assign({}, v.ris, { presi: {} }) }); Object.keys(h.ris.presi).forEach(function (id) { v.ris.presi[id] = h.ris.presi[id] - (ve[id] || 0); });   // (⚡ senza il premio del più veloce)
        if (v.ris.presi[idP] !== a.td.max) no("domanda " + v.nq + ": Paky giusta ancora ferma prende " + v.ris.presi[idP] + " invece di " + a.td.max);
        if (!rG || v.ris.presi[idG] !== valT(rG.ms, a.td, false)) no("domanda " + v.nq + ": Giulia giusta a " + (rG && rG.ms) + " ms prende " + v.ris.presi[idG] + " invece di " + (rG && valT(rG.ms, a.td, false)));
        if (rG && Math.abs(rG.ms - (a.td.fermo + a.td.scende / 2)) > 400) no("domanda " + v.nq + ": Giulia ha risposto a " + rG.ms + " ms, lontano dalla metà discesa");
        if (!a.frL && v.ris.presi[idL] !== -a.td.max) no("domanda " + v.nq + ": Luca sbagliata subito prende " + v.ris.presi[idL] + " invece di −" + a.td.max);
        if (a.frL && (!rL || v.ris.presi[idL] !== valT(rL.ms, a.td, true) || !(v.ris.presi[idL] < a.td.max))) no("domanda " + v.nq + ": Luca con la Fretta prende " + v.ris.presi[idL] + " a " + (rL && rL.ms) + " ms");
        if (a.frL) out.push("Fretta sulla difficile: Luca " + v.ris.presi[idL] + " a " + rL.ms + " ms");
        TEL.forEach(function (n) { var st = stelleDi(F(n)); if (st !== a.d) no(n + " al risultato della domanda " + v.nq + " vede " + st + " stelline invece di " + a.d); });
        out.push("d" + v.nq + " " + "⭐⭐⭐".slice(0, a.d) + " Giulia " + v.ris.presi[idG]);
      }
    });
    if (seq.join("") !== "123223") no("i livelli delle domande: " + seq.join(" ") + " (dovevano essere 1 2 3, poi 2 2 3)");
    if (!fr6) no("la Fretta alla difficile della 2ª categoria non è partita");
    errori();
    return "livelli " + seq.join(" ") + " · la 1ª è la facile uscita da più tempo · " + out.join(" · ");
  } });
  // 👀 quiz-b14 / quiz-b15 (6 dic 2026, il Cervello: il proprietario dice che «dal 2° giro l'ospite non vedeva più il voto dell'host»):
  //   la prova mirata, SENZA ritocchi (un voto che non arriva NON si rifà: si guarda solo cosa si vede). Online in 2 (b14: Paky e Giulia)
  //   e in 3 (b15: Paky, Giulia, Luca), 4 categorie, rete lenta (150 ms a messaggio), Giulia col telefono avanti di 1,3 s (e Luca indietro
  //   di 0,9 s). A ogni categoria chi tiene la partita vota in un modo diverso: 1ª per primo, 2ª per ultimo (dopo gli altri), 3ª vota e
  //   poi CAMBIA voto, 4ª vota mentre Giulia è un attimo fuori dall'app. Tra una categoria e l'altra (risultato della 3ª domanda) Giulia
  //   mette l'app in secondo piano per 3 s (rete ferma) e torna; alla 4ª anche il voto di Giulia parte con la rete ferma e alla 2ª domanda della 3ª
  //   la sua risposta (si perdono per strada: il telefono li deve rimandare). A ogni voto, su ogni telefono, i nomi giusti sotto ogni categoria (Paky
  //   compreso, e «tu» per sé); a ogni risultato, su ogni telefono, i nomi giusti su ogni risposta (Paky compreso). Dalla 2ª categoria
  //   chi può manda un potere (come in una serata vera).
  function nascondi14(w, si) {
    Object.defineProperty(w.document, "hidden", { configurable: true, get: function () { return !!si; } });
    Object.defineProperty(w.document, "visibilityState", { configurable: true, get: function () { return si ? "hidden" : "visible"; } });
    w.document.dispatchEvent(new w.Event("visibilitychange"));
  }
  async function prova14(amici) {
    W.BR.ritardo = 150; var voto0 = TEMPI.voto; TEMPI.voto = 8000;   // (8 s per votare, come nel gioco vero: qui si vota con calma, guardando dopo ogni voto)
    try {
      var r = await X.stanza(amici, 4), C = r.C, P = r.P, TUTTI = ["Paky"].concat(amici);
      W.spostaOrologio("Giulia", 1300); if (amici.indexOf("Luca") >= 0) W.spostaOrologio("Luca", -900);
      await X.comincia(C, P);
      var nomeVisto = function (tel, n) { return tel === n ? "tu" : n === "Paky" ? "IL PAPPONE" : n; };
      var diario = [], visti = { voti: 0, ris: 0 }, fuori = [];
      // chi vede cosa sulle carte del voto (o «—»); atteso: carta → nomi
      function vedeVoto(tel) { return nomiVoto(F(tel)).map(function (a) { return a.slice().sort().join(",") || "—"; }).join(" | "); }
      function attesoVoto(tel, scelte) { return [0, 1, 2].map(function (j) { return Object.keys(scelte).filter(function (n) { return scelte[n] === j; }).map(function (n) { return nomeVisto(tel, n); }).sort().join(",") || "—"; }).join(" | "); }
      async function guardaVoto(g, scelte, cosa) {
        var ultimo = "";
        var ok = await W.aspetta(function () {
          if (vm(C).passo !== "voto" && vm(C).passo !== "scelta") return false;
          ultimo = TUTTI.map(function (tel) { return tel + " «" + vedeVoto(tel) + "»"; }).join("; ");
          return TUTTI.every(function (tel) { return vedeVoto(tel) === attesoVoto(tel, scelte); });
        }, 5000);
        if (!ok) {
          var hv = (H(C) || {}).voti || {}, pk = chi(C, "Paky");
          no("categoria " + g + " (" + cosa + "): al voto non tutti vedono chi ha votato cosa · vedono: " + ultimo + " · dovevano: " + TUTTI.map(function (tel) { return tel + " «" + attesoVoto(tel, scelte) + "»"; }).join("; ") +
            " · chi tiene la partita ha i voti di: " + Object.keys(hv).map(function (id) { return nomeDi(C, id); }).join(",") + (pk && !hv[pk.id] ? " (NON quello di Paky)" : "") + " · passo " + vm(C).passo);
        }
      }
      async function voto(v) {
        var g = v.giro, s = {};
        await W.aspetta(function () { return TUTTI.every(function (n) { return F(n).document.querySelectorAll(".quiz-vvoto.on .quiz-opz").length === 3; }); }, 6000);
        var amiciVota = function () { amici.forEach(function (n, i) { s[n] = (g + i + 1) % 3; X.vota(F(n), s[n]); }); };
        if (g === 1) { s.Paky = 0; X.vota(P, 0); await guardaVoto(g, s, "Paky per primo"); amiciVota(); await guardaVoto(g, s, "poi gli amici"); }
        else if (g === 2) { amiciVota(); await guardaVoto(g, s, "gli amici prima"); await W.dorme(400); s.Paky = 1; X.vota(P, 1); await guardaVoto(g, s, "Paky per ultimo"); }
        else if (g === 3) { s.Paky = 2; X.vota(P, 2); await guardaVoto(g, s, "Paky vota"); s.Paky = 0; X.vota(P, 0); await guardaVoto(g, s, "Paky cambia voto"); amiciVota(); await guardaVoto(g, s, "poi gli amici"); }
        else {
          // Giulia esce un attimo dall'app (la rete si ferma: quello che passa intanto lo perde) mentre Paky vota
          nascondi14(F("Giulia"), true); W.congela("Giulia");
          s.Giulia = (g + 1) % 3; X.vota(F("Giulia"), s.Giulia);   // (📸 il suo voto parte mentre è fuori: si perde per strada, il telefono lo rimanda)
          s.Paky = 1; X.vota(P, 1); await W.dorme(1800);
          W.scongela("Giulia"); nascondi14(F("Giulia"), false);
          fuori.push("Giulia fuori dall'app mentre Paky vota (categoria 4)");
          await guardaVoto(g, s, "Paky ha votato mentre Giulia era fuori");
          amiciVota(); await guardaVoto(g, s, "poi gli amici");
        }
        visti.voti++; diario.push(g + "ª: " + TUTTI.map(function (tel) { return tel + " «" + vedeVoto(tel) + "»"; }).join(", "));
      }
      async function risultato(v) {
        var sc = v.ris.scelte, chiHa = {};
        (v.players || []).forEach(function (p) { if (sc[p.id] != null) chiHa[p.nome === "IL PAPPONE" ? "Paky" : p.nome] = sc[p.id]; });
        if (!("Paky" in chiHa)) no("categoria " + v.giro + ", domanda " + v.nd + ": la risposta di Paky non è arrivata a chi tiene la partita");
        var atteso = function (tel) { return [0, 1, 2, 3].map(function (i) { return Object.keys(chiHa).filter(function (n) { return chiHa[n] === i; }).map(function (n) { return nomeVisto(tel, n); }).sort().join(","); }); };
        var vede = function (tel) { return [0, 1, 2, 3].map(function (i) { return (nomiSu(F(tel), i) || []).slice().sort().join(","); }); };
        var ok = await W.aspetta(function () { return vm(C).passo !== "risultato" || TUTTI.every(function (tel) { return atteso(tel).join("|") === vede(tel).join("|"); }); }, 9000);
        if (!ok || vm(C).passo !== "risultato") no("categoria " + v.giro + ", domanda " + v.nd + ": al risultato non tutti vedono chi ha scelto cosa (" + TUTTI.map(function (tel) { return tel + " vede «" + vede(tel).map(function (x) { return x || "—"; }).join(" | ") + "», doveva «" + atteso(tel).join(" | ") + "»"; }).join("; ") + ")");
        visti.ris++;
        // tra una categoria e l'altra Giulia mette l'app in secondo piano per 3 s (dopo il risultato della 3ª domanda)
        if (v.nd === 3 && v.giro < 4) {
          nascondi14(F("Giulia"), true); W.congela("Giulia"); await W.dorme(3000);
          W.scongela("Giulia"); nascondi14(F("Giulia"), false);
          fuori.push("Giulia in secondo piano dopo la categoria " + v.giro);
        }
      }
      var tiri = [];
      async function poteri(v) {
        for (var n of TUTTI) {
          var h = H(C); if (!h || h.passo !== "poteri") break;
          var me = chi(C, n), mano = (h.mani && h.mani[me.id]) || [], fatto = false;
          if (v.giro >= 2 && mano.length && !(h.tirato || {})[me.id]) for (var b of TUTTI.filter(function (x) { return x !== n; })) {
            var bid = chi(C, b).id, su = h.colpi.filter(function (c) { return c.a === bid; }).map(function (c) { return c.m; });
            var tipo = mano.filter(function (m) { return su.indexOf(m) < 0 && m !== "ghiaccio" && m !== "bombe"; })[0]; if (!tipo) continue;
            var e = await X.tira(F(n), tipo, b === "Paky" ? "IL PAPPONE" : b);
            if (!e) { tiri.push(n + "→" + b + " " + tipo); fatto = true; break; }
            if (!/spento/.test(e)) break;
          }
          if (!fatto) X.nonTiro(F(n));
        }
      }
      // 📸 alla 2ª domanda della 3ª categoria la risposta di Giulia parte mentre la sua rete è ferma (si perde): il telefono la rimanda
      var persa = "";
      async function domanda(v, g) {
        if (v.giro !== 3 || v.nd !== 2) return;
        var gi = chi(C, "Giulia");
        // (prima la domanda deve arrivare sul suo telefono, con le risposte fuori: poi la rete si ferma e lei tocca)
        if (!await W.aspetta(function () { var bx = F("Giulia").document.querySelector(".quiz-vdom.on"); return bx && !bx.classList.contains("scrive") && bx.querySelector(".quiz-risp:not(.chiuse)"); }, 8000)) no("a Giulia non arriva la domanda 3.2");
        W.congela("Giulia");
        var ok = await W.aspetta(function () { return X.rispondi(F("Giulia"), g); }, 8000);
        await W.dorme(1200); W.scongela("Giulia");
        if (!ok) no("Giulia non riesce a rispondere alla domanda 3.2");
        if (!await W.aspetta(function () { return risposto(C, gi.id) || vm(C).passo !== "domanda"; }, 6000) || !risposto(C, gi.id)) no("la risposta di Giulia partita con la rete ferma non arriva mai a chi tiene la partita");
        persa = "la risposta di Giulia persa per strada arriva lo stesso (3.2)";
      }
      await X.gioca(C, {
        voto: voto, poteri: poteri, risultato: risultato, domanda: domanda,
        scegli: function (n, v, g) { var q = v.nq || 0; if (n === "Giulia" && v.giro === 3 && v.nd === 2) return null; if (n === "Paky") return q % 3 === 1 ? (g + 1) % 4 : g; if (n === "Giulia") return q % 2 ? (g + 2) % 4 : g; return q % 3 === 2 ? g : (g + 3) % 4; }
      });
      if (visti.voti < 4) no("voti guardati solo " + visti.voti + " volte su 4");
      if (visti.ris < 12) no("risultati guardati solo " + visti.ris + " volte su 12");
      errori();
      if (!persa) no("la prova della risposta persa per strada non è partita");
      return "in " + TUTTI.length + ": voti guardati " + visti.voti + " volte e risultati " + visti.ris + " su ogni telefono, Paky sempre visto da tutti · " + fuori.join(", ") + " · il voto di Giulia partito con la rete ferma arriva lo stesso (4ª) · " + persa + " · poteri: " + (tiri.join(", ") || "—") + " · " + diario.join(" · ");
    } finally { W.BR.ritardo = 4; TEMPI.voto = voto0; }
  }
  COPIONE.aggiungi(ID + "-b14", { nome: NOME + ": 👀 online in 2, a ogni categoria l'ospite vede il voto e le risposte di chi tiene la partita (rete lenta, orologio sfasato, app in secondo piano, voto cambiato)", fai: function () { return prova14(["Giulia"]); } });
  COPIONE.aggiungi(ID + "-b15", { nome: NOME + ": 👀 online in 3, a ogni categoria tutti vedono il voto e le risposte di chi tiene la partita (rete lenta, orologi sfasati, app in secondo piano, voto cambiato)", fai: function () { return prova14(["Giulia", "Luca"]); } });
  // 👥 quiz-b16 (8 dic 2026, il proprietario: prima ha ospitato lui, poi la sua fidanzata, «sono riapparse alcune delle stesse domande»):
  //   due partite di fila, 3 categorie con 2 domande per livello (le stesse nelle due partite). La 1ª la ospita Paky con Giulia; la 2ª la
  //   ospita Giulia con Paky. Giulia da ospite ricorda le domande che ha visto; Paky entrando manda le sue: nella 2ª nessuna domanda della 1ª.
  COPIONE.aggiungi(ID + "-b16", { nome: NOME + ": 👥 le domande già viste da tutti: ospita Paky, poi ospita Giulia, nessuna domanda ripetuta", fai: async function () {
    var CAT = ["calcio", "storia", "cinema"];
    function prepara(w) {   // 2 domande per livello nelle 3 categorie, sempre le stesse; le 3 categorie in ogni partita
      CAT.forEach(function (c) { var l = w.SG_QUIZ_DOM[c], out = []; [1, 2, 3].forEach(function (d) { out = out.concat(l.filter(function (q) { return q[0] === d; }).slice(0, 2)); }); w.SG_QUIZ_DOM[c] = out; });
      w.__quizOpz = [CAT.slice(), CAT.slice(1).concat(CAT[0]), [CAT[2], CAT[0], CAT[1]]];
    }
    function mem(w) { try { return JSON.parse(w.localStorage.getItem("sg-quiz-uscite") || "[]"); } catch (e) { return []; } }
    async function partita(C, host) {
      var viste = [];
      await X.gioca(C, { domanda: async function (v) { var h = H(C); if (h && h.dom && viste.indexOf(h.dom.k) < 0) viste.push(h.dom.k); } });
      return viste;
    }
    // 1ª partita: ospita Paky, Giulia entra
    var r = await X.stanza(["Giulia"], 3), C = r.C, P = r.P;
    if (!await W.aspetta(function () { return P.SG_QUIZ_DOM && P.SG_QUIZ_DOM[CAT[0]]; }, 8000)) return no("le domande non arrivano sul telefono di Paky");
    prepara(P);
    await X.comincia(C, P);
    var uno = await partita(C);
    if (uno.length !== 9) no("nella 1ª partita " + uno.length + " domande (dovevano essere 9)");
    await W.dorme(600);
    var mG = mem(F("Giulia")), mancano = uno.filter(function (k) { return mG.indexOf(k) < 0; });
    if (mancano.length) no("Giulia da ospite non ricorda " + mancano.length + " domande che ha visto");
    // 2ª partita: ospita Giulia, Paky entra (con le domande che ha visto lui)
    // il giorno dopo: si riapre l'app dalla prima schermata (niente rientro nella stanza di prima)
    function pulisci(n) { var m = W.BR.mem[n]; if (!m) return; ["sg-ultima-stanza", "sg-mia-stanza", "sg-ripresa", "sg-mia-sala"].forEach(function (k) { delete m.l[k]; }); Object.keys(m.s || {}).forEach(function (k) { delete m.s[k]; }); }
    pulisci("Giulia"); pulisci("Paky");
    var G = await W.apriTel("Giulia", { x: 0, prima: prima(3) });
    var C2 = await W.apriStanza(G, NOME);
    if (!await W.aspetta(function () { return G.SG_QUIZ_DOM && G.SG_QUIZ_DOM[CAT[0]]; }, 8000)) return no("le domande non arrivano sul telefono di Giulia");
    prepara(G);
    await W.apriTel("Paky", { hash: "gioco=" + ID + "&stanza=" + C2, x: 185, prima: prima(3) });
    if (!await W.aspetta(function () { return !!chi(C2, "Paky"); }, 8000)) return no("Paky non entra nella stanza di Giulia");
    var hG = G.__quizH && G.__quizH(), nv = hG && hG.visteAmici ? Object.keys(hG.visteAmici).length : 0;
    if (nv < 9) no("Giulia che ospita ha ricevuto solo " + nv + " domande già viste da Paky");
    await X.comincia(C2, G);
    var due = await partita(C2);
    var ripetute = due.filter(function (k) { return uno.indexOf(k) >= 0; });
    if (due.length !== 9) no("nella 2ª partita " + due.length + " domande (dovevano essere 9)");
    if (ripetute.length) no("nella 2ª partita (ospita Giulia) " + ripetute.length + " domande della 1ª: " + ripetute.join(", "));
    errori();
    return "1ª partita ospitata da Paky: 9 domande, Giulia da ospite le ricorda tutte · Paky entrando ne manda " + nv + " · 2ª partita ospitata da Giulia: 9 domande, nessuna ripetuta";
  } });
  // ½ quiz-b17 (13 dic 2026, il proprietario tramite il Cervello: «se non rispondi perdi la metà»): online in 4 + Dina che guarda, 1 categoria
  //   (facile 400, media 500, difficile 600: giù fino a 200, 250, 300). D1: Paky e Ugo giusta subito (tutti i punti), Giulia sbaglia
  //   all'ultimo (circa −200), Luca non risponde (−200: sul suo telefono «⏰ Nessuna risposta: −200»). D2: Giulia con la Fretta sbaglia
  //   all'ultimo del SUO tempo (circa −250), Ugo non risponde (allo scadere il suo numero dice «−250», poi −250), Luca perde la rete a domanda
  //   uscita senza rispondere (c'era: −250). D3: Luca è fuori da prima che esca (niente), Ugo non risponde (−300), Paky giusta, Giulia sbaglia
  //   all'ultimo. Ogni volta i punti di ognuno uguali su tutti i telefoni (anche chi guarda) a quelli di chi tiene la partita.
  COPIONE.aggiungi(ID + "-b17", { nome: NOME + ": ½ se non rispondi perdi la metà (giù fino alla metà, la Fretta, la linea che cade)", fai: async function () {
    var T17 = Object.assign({}, TEMPI, { arg: 2600, arg1: 2600, fermo: 3000, scende: 5000, fermoF: 1500, scendeF: 3000, grazia: 700, poteri: 40000, ris: 2500, ris3: 900 });
    function prima17(w) { w.__QUIZ_TEMPI = T17; w.__QUIZ_GIRI = 1; w.__QUIZ_SMISTA = false; w.__QUIZ_ABBINA = false; }
    function num(w) { var p = w.document.querySelector(".quiz-vdom.on .quiz-pt"); if (!p || !p.offsetParent || !p.textContent) return null; return +p.textContent.replace(/\./g, "").replace("−", "-"); }
    function puntiChip(w, nome) { var c = chipDi(w, new RegExp("^(📶 )?" + nome + "$")); var b = c && c.querySelector("b"); return b ? +b.textContent.replace(/\./g, "").replace("−", "-") : null; }
    async function finoA(t) { while (Date.now() < t) await W.dorme(15); }
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima17 }), C = await W.apriStanza(P, NOME);
    var AM = ["Giulia", "Luca", "Ugo"];
    for (var a0 = 0; a0 < AM.length; a0++) {
      await W.apriTel(AM[a0], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * (a0 + 1), prima: prima17 });
      var n0 = AM[a0]; if (!await W.aspetta(function () { return !!chi(C, n0); }, 8000)) no(n0 + " non entra in saletta");
    }
    await X.comincia(C, P);
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 740, prima: prima17 });
    if (!await W.aspetta(function () { return scena(F("Dina")) && F("Dina").document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita");
    var id = {}; ["Paky", "Giulia", "Luca", "Ugo"].forEach(function (n) { id[n] = chi(C, n).id; });
    var out = [], frG = false, lucaVia = false, attesi = {};
    await X.gioca(C, {
      scegli: function () { return null; },
      poteri: async function (v) {
        if (v.nq === 1) {   // (prima della domanda 2: nq è ancora 1) Ugo manda la Fretta a Giulia
          tiene(C).__quizMani(id.Ugo, ["fretta"]);
          var e = await X.tira(F("Ugo"), "fretta", "Giulia"); if (e) no("Ugo non manda la Fretta a Giulia: " + e); else frG = true;
        }
        if (v.nq === 2) {   // (prima della domanda 3) Luca è fuori da prima che esca la domanda
          if (!await W.aspetta(function () { var l = chi(C, "Luca"); return l && l.via; }, 30000)) no("Luca senza rete non risulta mai uscito");
          else lucaVia = true;
        }
        ["Paky", "Giulia", "Ugo", "Luca"].forEach(function (n) { if (!(lucaVia && n === "Luca")) X.nonTiro(F(n)); });
      },
      domanda: async function (v, g) {
        var h = H(C), d = livD(h.dom.d), td = tD(T17, d), lim = td.fermo + td.scende, limF = T17.fermoF + T17.scendeF, sb = (g + 1) % 4;
        attesi[v.nq] = { max: td.max, mn: td.max / 2 };
        await finoA(h.esce + 120);
        X.rispondi(F("Paky"), g);
        if (v.nq === 1) {
          X.rispondi(F("Ugo"), g);
          await finoA(h.esce + lim - 350); X.rispondi(F("Giulia"), sb);
        } else if (v.nq === 2) {
          if (!frG) no("alla domanda 2 Giulia non ha la Fretta");
          await W.dorme(300); W.spegni("Luca");   // 📵 la linea di Luca cade con la domanda già uscita
          await finoA(h.esce + limF - 300); X.rispondi(F("Giulia"), sb);
          await finoA(h.esce + lim + 150);
          var nU = num(F("Ugo")); if (nU !== -td.max / 2) no("allo scadere il numero di Ugo (senza risposta) dice " + nU + " invece di −" + td.max / 2);
          else out.push("allo scadere Ugo legge −" + td.max / 2);
        } else {
          await finoA(h.esce + lim - 350); X.rispondi(F("Giulia"), sb);
        }
      },
      risultato: async function (v) {
        var a = attesi[v.nq], ve = v.ris.veloce || {}, pr = {}, mn = a.mn, h = H(C);
        Object.keys(v.ris.presi).forEach(function (id) { pr[id] = v.ris.presi[id] - (ve[id] || 0); });   // (⚡ senza il premio: lo controlla controllaPunti)
        if (!ve[id.Paky]) no("domanda " + v.nq + ": Paky, il più veloce a rispondere giusto, non ha il premio");
        function vale(n, x) { if (pr[id[n]] !== x) no("domanda " + v.nq + ": " + n + " prende " + pr[id[n]] + " invece di " + x); }
        vale("Paky", a.max);
        var g = pr[id.Giulia]; if (!(g <= -mn && g >= -mn - 30)) no("domanda " + v.nq + ": Giulia che sbaglia all'ultimo prende " + g + " (circa −" + mn + ")");
        if (v.nq === 1) { vale("Ugo", a.max); vale("Luca", -mn); }
        if (v.nq === 2) { vale("Ugo", -mn); vale("Luca", -mn); }
        if (v.nq === 3) { vale("Ugo", -mn); if (pr[id.Luca] != null) no("domanda 3: Luca era già fuori ma prende " + pr[id.Luca]); if (h.cerano && h.cerano[id.Luca]) no("domanda 3: Luca risulta presente all'uscita"); }
        out.push("d" + v.nq + " " + ["Paky", "Giulia", "Luca", "Ugo"].map(function (n) { return n + " " + (pr[id[n]] == null ? "–" : pr[id[n]]) + (ve[id[n]] ? "⚡+" + ve[id[n]] : ""); }).join(", "));
        await W.dorme(2400);   // (la rivelazione arriva ai punti: 👀 dal 13 dic 2026 i punti escono quando si accende, 1,5 s dopo i gettoni)
        var hp = {}; H(C).players.forEach(function (p) { hp[p.id] = p.punti; });
        ["Paky", "Giulia", "Ugo", "Dina"].concat(v.nq === 1 ? ["Luca"] : []).forEach(function (tel) {
          ["Paky", "Giulia", "Luca", "Ugo"].forEach(function (n) {
            var x = puntiChip(F(tel), n === "Paky" ? "IL PAPPONE" : n); if (x !== hp[id[n]]) no("domanda " + v.nq + ": sul telefono di " + tel + " " + n + " ha " + x + " punti invece di " + hp[id[n]]);
          });
        });
        if (v.nq === 1) { var es = (F("Luca").document.querySelector(".quiz-esito") || {}).textContent || ""; if (es !== "⏰ Nessuna risposta: −200") no("Luca legge «" + es + "» invece di «⏰ Nessuna risposta: −200»"); }
      }
    });
    errori();
    return out.join(" · ");
  } });
  // 👀 quiz-b18 (13 dic 2026, il proprietario: «i primi nomi sono sempre quelli che hanno dato la risposta sbagliata… facciamo uscire prima
  //   tutte le emoticon di chi ha votato cosa e alla fine si accendono tutte insieme»): online in 4 + Dina che guarda, 3 domande con la
  //   giusta in A, poi in B, poi in D (sempre le stesse scelte: Paky A, Giulia B, Luca B, Ugo niente). Su ogni telefono, fino a quando si
  //   accende, la parte delle risposte, l'esito e la riga sotto sono IDENTICI nelle tre domande (stessi elementi, stesse classi, stessi nomi,
  //   niente punti); i gettoni escono tutti insieme; si accende tutto insieme (giusta verde, sbagliate rosse, quelle di nessuno spente) coi
  //   punti, all'ora decisa da chi tiene la partita (tra i telefoni al massimo 150 ms); i gettoni non si spostano quando si accende; i punti in
  //   alto fermi fino all'accensione; dura meno di prima. NON con --veloce.
  //   👀 Dal 13 dic 2026 sera (la fila): rispondono sempre Luca, poi Paky, poi Giulia: i gettoni escono uno alla volta in quest'ordine (la
  //   fila nella foto), a ogni passo la schermata di ognuno è identica nelle 3 domande, un gettone in più a passo, all'ora giusta su tutti.
  COPIONE.aggiungi(ID + "-b18", { nome: NOME + ": 👀 lo svelamento in due tempi: i gettoni uno alla volta (chi ha risposto prima), poi si accende tutto insieme coi punti (niente spoiler)", fai: async function () {
    var T18 = Object.assign({}, TEMPI, { fermo: 2500, scende: 2500, ris: 3000, ris3: 3000, rivVia: 600, rivAcc: 1500 });
    function prima18(w) { w.__QUIZ_TEMPI = T18; w.__QUIZ_GIRI = 1; }
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima18 }), C = await W.apriStanza(P, NOME);
    var AM = ["Giulia", "Luca", "Ugo"];
    for (var a0 = 0; a0 < AM.length; a0++) {
      await W.apriTel(AM[a0], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * (a0 + 1), prima: prima18 });
      var n0 = AM[a0]; if (!await W.aspetta(function () { return !!chi(C, n0); }, 8000)) no(n0 + " non entra in saletta");
    }
    P.__quizG = [0, 1, 3];
    await X.comincia(C, P);
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 740, prima: prima18 });
    if (!await W.aspetta(function () { return scena(F("Dina")) && F("Dina").document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita");
    var TEL = ["Paky", "Giulia", "Luca", "Ugo", "Dina"], SCELTA = { Paky: 0, Giulia: 1, Luca: 1 };
    // la foto di quello che si vede nella parte delle risposte (senza i testi delle risposte e della domanda, che cambiano per forza)
    function foto(w) {
      var box = w.document.querySelector(".quiz-vdom.on"); if (!box) return "(niente domanda)";
      var r = [].map.call(box.querySelectorAll(".quiz-r"), function (b, i) {
        var chiE = b.querySelector(".quiz-chi"), cs = chiE ? w.getComputedStyle(chiE) : null;
        var nomi = chiE && cs.visibility !== "hidden" ? [].filter.call(chiE.querySelectorAll(".quiz-tk"), function (t) { return w.getComputedStyle(t).visibility !== "hidden"; }).map(function (t) { var p = t.querySelector(".p"); return (t.querySelector(".n") || {}).textContent + "[" + (p && w.getComputedStyle(p).visibility !== "hidden" ? p.textContent : "") + "]"; }).join(",") : "-";
        return [].filter.call(b.classList, function (c) { return c !== "festa"; }).sort().join(".") + ":" + nomi;
      }).join(" | ");
      var es = (box.querySelector(".quiz-esito") || {}).textContent || "", ti = (box.querySelector(".quiz-tiri") || {}).innerText || "";
      return r + " || esito «" + es + "» || riga «" + ti.replace(/\s+/g, " ").trim() + "»";
    }
    function posti(w) { return [].map.call(w.document.querySelectorAll(".quiz-vdom.on .quiz-tk"), function (t) { var b = t.getBoundingClientRect(); return [b.left, b.top]; }); }
    function spostati(a, b) { if (a.length !== b.length) return true; return a.some(function (x, i) { return Math.abs(x[0] - b[i][0]) > 2 || Math.abs(x[1] - b[i][1]) > 2; }); }   // (2 px: gli arrotondamenti)
    function alto(w) { return [].map.call(w.document.querySelectorAll(".quiz-chip"), function (c) { return c.textContent; }).join("|"); }
    var prima = {}, out = [], durate = [];
    await X.gioca(C, {
      scegli: function () { return null; },
      domanda: async function () {   // (sempre nello stesso ordine: Luca, Paky, Giulia; Ugo niente)
        var h = H(C); while (Date.now() < h.esce + 200) await W.dorme(15);
        for (var nn of ["Luca", "Paky", "Giulia"]) { var ww = F(nn); if (!await W.aspetta(function () { X.rispondi(ww, SCELTA[nn]); return risposto(C, chi(C, nn).id); }, 3000)) no(nn + " non risponde"); await W.dorme(200); }
      },
      risultato: async function (v) {
        var R = v.ris, h = H(C);
        if (R.acc == null) return no("domanda " + v.nq + ": la foto non ha lo svelamento in due tempi");
        var gAtt = [0, 1, 3][v.nq - 1]; if (R.g !== gAtt) no("domanda " + v.nq + ": la giusta è in " + R.g + " invece di " + gAtt);
        var parte = h.ris.parte, accende = parte + R.acc, fP = R.fPasso;
        var fila = (R.fila || []).map(function (id) { return nomeDi(C, id); });
        if (fila.join(",") !== "Luca,Paky,Giulia" || !(fP > 0)) no("domanda " + v.nq + ": la fila è «" + fila.join(",") + "» passo " + fP + " invece di Luca,Paky,Giulia");
        // 👀 a ogni passo della fila: un gettone in più, nell'ordine della fila, uguale nelle 3 domande (e su tutti i telefoni all'ora giusta)
        var passi = {};
        for (var k = 0; k < fila.length; k++) {
          while (Date.now() < parte + k * fP + 170) await W.dorme(8);
          TEL.forEach(function (n) {
            var w = F(n), vis = [].filter.call(w.document.querySelectorAll(".quiz-vdom.on .quiz-tk"), function (t) { return w.getComputedStyle(t).visibility !== "hidden" && w.getComputedStyle(t.parentNode).visibility !== "hidden"; }).length;
            if (vis !== k + 1) no("domanda " + v.nq + ", passo " + (k + 1) + ": su " + n + " si vedono " + vis + " gettoni invece di " + (k + 1));
            (passi[n] = passi[n] || []).push(foto(w));
          });
        }
        TEL.forEach(function (n) {
          var ff = passi[n].join(" ## ");
          if (/giusta|rossa|sbagliata|spenta|\[[^\]]+\]/.test(ff)) no("domanda " + v.nq + ": su " + n + " durante la fila si vede un segno o dei punti: " + ff);
          var k0 = "fila-" + n; if (prima[k0] == null) prima[k0] = ff; else if (prima[k0] !== ff) no("su " + n + " la fila della domanda " + v.nq + " è diversa da quella della domanda 1: «" + prima[k0] + "» / «" + ff + "»");
        });
        while (Date.now() < parte + (fila.length - 1) * fP + 250) await W.dorme(10);
        var f1 = {}, a1 = {}, p1 = {}; TEL.forEach(function (n) { f1[n] = foto(F(n)); a1[n] = alto(F(n)); p1[n] = posti(F(n)); });
        while (Date.now() < accende - 200) await W.dorme(10);
        var f2 = {}; TEL.forEach(function (n) { f2[n] = foto(F(n)); });
        TEL.forEach(function (n) {
          if (f1[n] !== f2[n]) no("domanda " + v.nq + ": su " + n + " cambia qualcosa nel primo tempo («" + f1[n] + "» → «" + f2[n] + "»)");
          if (/giusta|rossa|sbagliata|spenta/.test(f1[n])) no("domanda " + v.nq + ": su " + n + " si vede un segno prima dell'accensione: " + f1[n]);
          if (/\[[^\]]+\]/.test(f1[n])) no("domanda " + v.nq + ": su " + n + " si vedono punti prima dell'accensione: " + f1[n]);
          if (prima[n] == null) prima[n] = f1[n];
          else if (prima[n] !== f1[n]) no("su " + n + " il primo tempo della domanda " + v.nq + " è diverso da quello della domanda 1: «" + prima[n] + "» / «" + f1[n] + "»");
        });
        // quando si accende: su ogni telefono l'ora in cui compare la giusta
        var visto = {};
        while (Date.now() < accende + 1200 && Object.keys(visto).length < TEL.length) {
          TEL.forEach(function (n) { if (visto[n] == null && F(n).document.querySelector(".quiz-vdom.on .quiz-r.giusta")) visto[n] = Date.now() - accende; });
          await W.dorme(8);
        }
        TEL.forEach(function (n) { if (visto[n] == null) no("domanda " + v.nq + ": su " + n + " non si accende"); else if (visto[n] < -60 || visto[n] > (n === "Dina" ? 450 : 200)) no("domanda " + v.nq + ": su " + n + " si accende " + visto[n] + " ms dopo l'ora giusta"); });
        await W.dorme(900);   // (dopo la festa sulla giusta, che la fa crescere un attimo)
        TEL.forEach(function (n) {
          var f3 = foto(F(n)), parti = f3.split(" || ")[0].split(" | ");
          parti.forEach(function (x, i) {
            var cl = x.split(":")[0];
            if (i === R.g && !/giusta/.test(cl)) no("domanda " + v.nq + ": su " + n + " la giusta non è verde («" + x + "»)");
            if (i !== R.g && /giusta/.test(cl)) no("domanda " + v.nq + ": su " + n + " una sbagliata è verde");
            var scelta = Object.keys(SCELTA).some(function (k) { return SCELTA[k] === i; });
            if (i !== R.g && scelta && !/rossa|sbagliata/.test(cl)) no("domanda " + v.nq + ": su " + n + " la sbagliata scelta " + "ABCD"[i] + " non è rossa («" + cl + "»)");
            if (i !== R.g && !scelta && !/spenta/.test(cl)) no("domanda " + v.nq + ": su " + n + " la " + "ABCD"[i] + " di nessuno non è spenta");
          });
          if (!/\[[+−-]?[⚡\d]/.test(f3)) no("domanda " + v.nq + ": su " + n + " dopo l'accensione non ci sono i punti: " + f3);
          if (spostati(p1[n], posti(F(n)))) no("domanda " + v.nq + ": su " + n + " i gettoni si sono spostati quando si è acceso (" + JSON.stringify(p1[n]) + " → " + JSON.stringify(posti(F(n))) + ")");
          if (n !== "Dina" && n !== "Ugo" && !/[✅❌]/.test((F(n).document.querySelector(".quiz-vdom.on .quiz-esito") || {}).textContent || "")) no("domanda " + v.nq + ": " + n + " non legge l'esito");
        });
        // i punti in alto: fermi nel primo tempo, cambiati dopo
        TEL.forEach(function (n) { if (alto(F(n)) === a1[n] && v.nq === 1) no("domanda 1: su " + n + " i punti in alto non cambiano all'accensione"); });
        durate.push(rivFine(h.ris) - h.ris.parte);
        out.push("d" + v.nq + " giusta " + "ABCD"[R.g] + ", accesa a +" + Math.max.apply(null, TEL.map(function (n) { return visto[n] || 0; })) + " ms");
      }
    });
    function rivFine(R) { return R.acc != null ? R.parte + R.acc + R.punti : R.parte + (R.ord || []).length * R.passo + R.pausa + R.punti; }
    errori();
    return out.join(" · ") + " · la fila (Luca, Paky, Giulia) e il primo tempo identici nelle 3 domande su tutti i 5 telefoni · dai gettoni all'accensione " + durate[0] + " ms";
  } });
  // 💣🔦👻 quiz-b19 (13 dic 2026, il giro dei poteri: il proprietario ha giocato in 7 e ha deciso bombe nuove, Buio e Una alla volta): online
  //   in 2 (Paky tiene la partita, Luca), 2 categorie; i poteri messi direttamente su Luca. D2 💣: 4 bombe piccole e veloci, sempre dentro la
  //   zona delle risposte, passano da una risposta all'altra; il dito su una bomba (dove si vede) la fa scoppiare: niente risposta, il fumo
  //   copre tutte e 4 le risposte, col fumo né il click né il tocco rispondono, il fumo dura 1,5 s, poi un tocco pulito risponde giusto.
  //   D3 🔦: tutto buio, la luce va dove scende il dito; strisciare (anche col click alla fine) o tenere premuto non risponde; il tocco secco sì.
  //   D4 👻: si vede una risposta sola alla volta, a giro tutte e 4, ogni 0,65 s circa; il tocco su un riquadro vuoto vale. D5: Buio, Ghiaccio
  //   e Una alla volta insieme: si rompe la lastra al buio e si risponde lo stesso, giusto.
  COPIONE.aggiungi(ID + "-b19", { nome: NOME + ": 💣🔦👻 le bombe che corrono (fumo 1,5 s), il Buio col tocco secco, Una alla volta, tre poteri insieme", fai: async function () {
    var T19 = Object.assign({}, TEMPI, { arg: 1500, arg1: 1500, fermo: 20000, scende: 6000, fermoF: 20000, scendeF: 6000, fumo: 1500, poteri: 20000, ris: 1500, ris3: 900, grazia: 700 });
    function prima19(w) { w.__QUIZ_TEMPI = T19; w.__QUIZ_GIRI = 2; w.__QUIZ_SMISTA = false; w.__QUIZ_ABBINA = false; }
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima19 }), C = await W.apriStanza(P, NOME);
    await W.apriTel("Luca", { hash: "gioco=" + ID + "&stanza=" + C, x: 185, prima: prima19 });
    if (!await W.aspetta(function () { return !!chi(C, "Luca"); }, 8000)) no("Luca non entra in saletta");
    await X.comincia(C, P);
    var L = F("Luca"), idP = chi(C, "Paky").id, idL = chi(C, "Luca").id, out = [], giuste = {};
    var SU = { 1: ["bombe"], 2: ["buio"], 3: ["fantasma"], 4: ["buio", "ghiaccio", "fantasma"] };   // (i poteri su Luca prima della domanda nq + 1)
    function rett(x) { return x.getBoundingClientRect(); }
    function bottoni() { return [].slice.call(L.document.querySelectorAll(".quiz-vdom.on .quiz-r")); }
    function evento(el, tipo, x, y) { el.dispatchEvent(new L.PointerEvent(tipo, { clientX: x, clientY: y, pointerId: 21, pointerType: "touch", bubbles: true, cancelable: true, isPrimary: true, button: 0 })); }
    async function pronta() { if (!await W.aspetta(function () { var b = L.document.querySelector(".quiz-vdom.on"); return b && !b.classList.contains("scrive") && bottoni().length === 4; }, 6000)) no("le risposte di Luca non escono"); await W.dorme(250); return L.document.querySelector(".quiz-vdom.on"); }
    await X.gioca(C, {
      poteri: async function (v) {
        (SU[v.nq] || []).forEach(function (m) { H(C).colpi.push({ m: m, da: idP, a: idL }); });
        await W.aspetta(function () { ["Paky", "Luca"].forEach(function (n) { X.nonTiro(F(n)); }); return vm(C).passo !== "poteri"; }, 6000);
      },
      scegli: function (n, v, g) { return n === "Paky" || v.nq === 1 || v.nq === 6 ? g : null; },
      domanda: async function (v, g) {
        var box, bs;
        if (v.nq === 2) {   // 💣
          box = await pronta();
          if (!await W.aspetta(function () { return box.querySelectorAll(".quiz-bomba").length === BOMBE; }, 3000)) return no("Luca non ha " + BOMBE + " bombe");
          bs = [].map.call(box.querySelectorAll(".quiz-bomba"), function (b) { return b.offsetWidth; });
          if (Math.max.apply(null, bs) > 48) no("le bombe sono grandi (" + bs.join(",") + " px)");
          var visite = bs.map(function () { return {}; }), strada = 0, passi = 0, prec = null, fuori = "";
          for (var k = 0; k < 30; k++) {
            var pos = [].map.call(box.querySelectorAll(".quiz-bomba"), function (b) { var r = rett(b); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }), rb = bottoni().map(rett);
            pos.forEach(function (p, i) { rb.forEach(function (r, j) { if (p.x > r.left && p.x < r.right && p.y > r.top - 4 && p.y < r.bottom + 4) visite[i][j] = 1; }); if (prec && prec[i]) { strada += Math.hypot(p.x - prec[i].x, p.y - prec[i].y); passi++; } });
            prec = pos; var f = X.malusFuori(L); if (f && !fuori) fuori = f;
            await W.dorme(100);
          }
          var vel = Math.round(strada / Math.max(1, passi) * 10), giro = visite.filter(function (o) { return Object.keys(o).length >= 3; }).length;
          if (fuori) no("una bomba fuori dalle risposte: " + fuori);
          if (vel < 150) no("le bombe vanno piano (" + vel + " px/s)");
          if (giro < 3) no("in 3 s solo " + giro + " bombe su " + BOMBE + " passano su almeno 3 risposte");
          // il dito su una bomba, dove si vede adesso
          var b0 = box.querySelector(".quiz-bomba"), r0 = rett(b0);
          X.tocca(L, r0.left + r0.width / 2, r0.top + r0.height / 2);
          var tF = Date.now(), fumo = box.querySelector(".quiz-fumo:not(.via)");
          if (!fumo) return no("la bomba toccata non scoppia (niente fumo)");
          if (box.querySelectorAll(".quiz-bomba").length !== BOMBE - 1) no("dopo lo scoppio le bombe sono " + box.querySelectorAll(".quiz-bomba").length);
          bottoni()[g].click(); var cg = rett(bottoni()[g]); X.tocca(L, cg.left + cg.width / 2, cg.top + cg.height / 2);
          await W.dorme(300);   // (il fumo entra gonfiandosi: si misura dopo)
          var rf = rett(fumo), coperte = bottoni().filter(function (b) { var r = rett(b); return r.left >= rf.left - 3 && r.right <= rf.right + 3 && r.top >= rf.top - 3 && r.bottom <= rf.bottom + 3; }).length;
          if (coperte !== 4) no("il fumo copre " + coperte + " risposte su 4 (fumo " + [rf.left, rf.top, rf.right, rf.bottom].map(Math.round) + ")");
          if (risposto(C, idL)) no("col fumo (o toccando la bomba) è partita una risposta");
          if (!await W.aspetta(function () { return !box.querySelector(".quiz-fumo:not(.via)"); }, 4000)) no("il fumo non va via");
          var durF = Date.now() - tF; if (durF < 1300 || durF > 2000) no("il fumo dura " + durF + " ms invece di 1,5 s");
          await W.dorme(400);
          var preso = await W.aspetta(function () { var pt = X.libero(L, bottoni()[g]); if (pt) X.tocca(L, pt.x, pt.y); return risposto(C, idL); }, 4000);
          if (!preso) no("dopo il fumo un tocco pulito non risponde");
          out.push("💣 " + BOMBE + " bombe da " + Math.max.apply(null, bs) + " px a " + vel + " px/s, " + giro + " su 3+ risposte in 3 s; presa una: fumo su 4 risposte per " + (durF / 1000).toFixed(1) + " s, niente risposta");
        }
        if (v.nq === 3) {   // 🔦
          box = await pronta();
          var buio = box.querySelector(".quiz-buio"), luce = box.querySelector(".quiz-luce");
          if (!buio || !luce || !box.classList.contains("buio")) return no("Luca non ha il buio");
          var rB = rett(buio), rL = rett(luce);
          if (bottoni().some(function (b) { var r = rett(b); return r.left < rB.left - 3 || r.right > rB.right + 3 || r.top < rB.top - 3 || r.bottom > rB.bottom + 3; })) no("il buio non copre tutte le risposte");
          if (rL.right > rB.left && rL.left < rB.right && rL.bottom > rB.top && rL.top < rB.bottom) no("all'inizio la luce è già sulle risposte");
          var bg = bottoni()[g], c = rett(bg), cx = c.left + c.width / 2, cy = c.top + c.height / 2;
          evento(bg, "pointerdown", cx - 50, cy); evento(bg, "pointermove", cx - 25, cy); evento(bg, "pointermove", cx, cy); evento(bg, "pointerup", cx, cy); bg.click();
          await W.dorme(350);
          if (risposto(C, idL)) no("al buio strisciando il dito è partita una risposta");
          rL = rett(luce); if (Math.abs(rL.left + rL.width / 2 - cx) > 3 || Math.abs(rL.top + rL.height / 2 - cy) > 3) no("la luce non segue il dito (" + Math.round(rL.left + rL.width / 2) + "," + Math.round(rL.top + rL.height / 2) + " invece di " + Math.round(cx) + "," + Math.round(cy) + ")");
          evento(bg, "pointerdown", cx, cy); await W.dorme(500); evento(bg, "pointerup", cx, cy); bg.click();
          await W.dorme(350);
          if (risposto(C, idL)) no("al buio tenendo premuto per leggere è partita una risposta");
          evento(bg, "pointerdown", cx, cy); evento(bg, "pointerup", cx, cy); bg.click();
          if (!await W.aspetta(function () { return risposto(C, idL); }, 2000)) no("al buio il tocco secco non risponde");
          out.push("🔦 buio su tutte e 4, la luce segue il dito; strisciare e tenere premuto non rispondono, il tocco secco sì");
        }
        if (v.nq === 4) {   // 👻
          box = await pronta();
          if (!box.querySelector(".quiz-risp.fanta")) return no("Luca non ha Una alla volta");
          var viste = [], cambi = [], ultima = null, t0 = Date.now(), male = "";
          while (Date.now() - t0 < 3200) {
            var on = bottoni().map(function (b, i) { return b.classList.contains("vede") ? i : -1; }).filter(function (i) { return i >= 0; });
            if (on.length !== 1 && !male) male = "si vedono " + on.length + " risposte insieme";
            bottoni().forEach(function (b, i) { var tx = b.querySelector(".tx"), vis2 = L.getComputedStyle(tx).visibility !== "hidden"; if (vis2 !== (on.indexOf(i) >= 0) && !male) male = "la risposta " + (i + 1) + (vis2 ? " si legge ma non tocca a lei" : " tocca a lei ma non si legge"); });
            if (on[0] !== ultima) { if (ultima !== null) cambi.push(Date.now()); ultima = on[0]; if (viste.indexOf(on[0]) < 0) viste.push(on[0]); }
            await W.dorme(40);
          }
          if (male) no("Una alla volta: " + male);
          if (viste.length !== 4) no("in 3 s si vedono solo " + viste.length + " risposte su 4");
          var ogni = cambi.length > 1 ? Math.round((cambi[cambi.length - 1] - cambi[0]) / (cambi.length - 1)) : 0;
          if (ogni < 550 || ogni > 800) no("una risposta resta accesa " + ogni + " ms invece di 0,65 s");
          await W.aspetta(function () { return !bottoni()[g].classList.contains("vede"); }, 2000);
          bottoni()[g].click();
          if (!await W.aspetta(function () { return risposto(C, idL); }, 2000)) no("con Una alla volta il tocco sul riquadro vuoto non risponde");
          out.push("👻 una alla volta, tutte e 4 a giro ogni " + ogni + " ms; il riquadro vuoto si tocca");
        }
        if (v.nq === 5) {   // 🔦🧊👻 insieme
          box = await pronta();
          if (!box.classList.contains("buio") || !box.querySelector(".quiz-ghiaccio") || !box.querySelector(".quiz-risp.fanta")) return no("Luca non ha Buio, Ghiaccio e Una alla volta insieme");
          if (!await W.aspetta(function () { X.rispondi(L, g); return risposto(C, idL); }, 5000)) no("con Buio, Ghiaccio e Una alla volta Luca non riesce a rispondere");
          else out.push("🔦🧊👻 insieme: lastra rotta al buio e risposta col tocco secco");
        }
      },
      risultato: async function (v) { if (v.nq >= 2 && v.nq <= 5) giuste[v.nq] = v.ris.scelte[idL] === v.ris.g; }
    });
    [2, 3, 4, 5].forEach(function (q) { if (!giuste[q]) no("alla domanda " + q + " la risposta di Luca non è quella giusta"); });
    errori();
    return out.join(" · ");
  } });
  // 👀 quiz-b20 (13 dic 2026 sera, la fila dei gettoni): online in 8 (Paky tiene la partita), 1 categoria. D1: rispondono tutti e 8 in un
  //   ordine fisso; D2: rispondono solo in 3 (gli altri niente). Su OGNI telefono si guarda quando compare ogni gettone: l'ordine è quello di
  //   chi ha risposto prima, ogni passo all'ora di chi tiene la partita (al massimo 150 ms di scarto), il passo 0,45 s in 3 e più corto in 8,
  //   la fila mai più lunga di 2,7 s, poi si accende tutto insieme. A ×1 (NON con --veloce).
  COPIONE.aggiungi(ID + "-b20", { nome: NOME + ": 👀 la fila dei gettoni in 8 e in 3: l'ordine di chi ha risposto prima, i passi all'ora giusta su tutti, la durata", fai: async function () {
    var T20 = Object.assign({}, TEMPI, { fermo: 6000, scende: 3000, ris: 2500, ris3: 2500, rivVia: 600, rivAcc: 1500 });
    function prima20(w) { w.__QUIZ_TEMPI = T20; w.__QUIZ_GIRI = 1; w.__QUIZ_SMISTA = false; w.__QUIZ_ABBINA = false; }
    var TEL = ["Paky", "Giulia", "Luca", "Ugo", "Dina", "Marco", "Sara", "Teo"];
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: prima20 }), C = await W.apriStanza(P, NOME);
    for (var a0 = 1; a0 < TEL.length; a0++) {
      await W.apriTel(TEL[a0], { hash: "gioco=" + ID + "&stanza=" + C, x: 110 * a0, prima: prima20 });
      var n0 = TEL[a0]; if (!await W.aspetta(function () { return !!chi(C, n0); }, 8000)) no(n0 + " non entra in saletta");
    }
    await X.comincia(C, P);
    var ORD = { 1: ["Sara", "Paky", "Teo", "Giulia", "Ugo", "Luca", "Marco", "Dina"], 2: ["Teo", "Giulia", "Paky"] }, out = [];
    // 👥 (13 dic 2026 sera) in 8 i punteggi in alto vanno a capo: tutti dentro lo schermo, nessun nome tagliato (con la classifica grande non ci sono)
    function dentro(dove) {
      TEL.forEach(function (n) {
        var w = F(n), sc = w.document.querySelector(".quiz-scena"); if (!sc) return;
        var pu = w.document.querySelector(".quiz-punti"); if (!pu || !pu.offsetParent) return;
        var W0 = w.document.documentElement.clientWidth, cc = [].slice.call(pu.querySelectorAll(".quiz-chip"));
        if (cc.length !== TEL.length) no(dove + ": su " + n + " in alto " + cc.length + " punteggi invece di " + TEL.length);
        cc.forEach(function (c) { var r = c.getBoundingClientRect(), nm = c.querySelector(".nm"); if (r.left < -1 || r.right > W0 + 1) no(dove + ": su " + n + " il punteggio di «" + nm.textContent + "» esce dallo schermo"); if (nm.scrollWidth > nm.clientWidth + 1) no(dove + ": su " + n + " il nome «" + nm.textContent + "» in alto è tagliato"); });
        var on = w.document.querySelector(".quiz-v.on"); if (on && on.scrollHeight > on.clientHeight + 4) no(dove + ": su " + n + " la schermata scorre (" + on.scrollHeight + " > " + on.clientHeight + ")");
      });
    }
    await X.gioca(C, {
      scegli: function () { return null; },
      poteri: async function (v) {
        await W.dorme(400); dentro("poteri prima della " + (v.nq + 1));   // 👥 chi sceglie vede tutti i punteggi interi
        TEL.forEach(function (n) { X.nonTiro(F(n)); });
      },
      domanda: async function (v) {
        await W.dorme(300); dentro("domanda " + v.nq);
        var o = ORD[v.nq]; if (!o) return;
        var h = H(C); while (Date.now() < h.esce + 200) await W.dorme(15);
        for (var k = 0; k < o.length; k++) { var nn = o[k], ww = F(nn); if (!await W.aspetta(function () { X.rispondi(ww, k % 4); return risposto(C, chi(C, nn).id); }, 3000)) no(nn + " non risponde"); await W.dorme(130); }
      },
      risultato: async function (v) {
        var o = ORD[v.nq]; if (!o) return;
        dentro("risultato " + v.nq);
        var R = v.ris, h = H(C), parte = h.ris.parte, fP = R.fPasso, fila = (R.fila || []).map(function (id) { return nomeDi(C, id); });
        if (fila.join(",") !== o.join(",")) no("in " + o.length + ": la fila è «" + fila.join(",") + "» invece di «" + o.join(",") + "»");
        var attP = Math.min(450, Math.round(2700 / o.length)); if (fP !== attP) no("in " + o.length + ": il passo è " + fP + " ms invece di " + attP);
        if ((o.length - 1) * fP > 2700) no("in " + o.length + ": la fila dura " + (o.length - 1) * fP + " ms");
        // su ogni telefono: quando compare ogni gettone (nome; «tu» sul proprio)
        var visti = {}; TEL.forEach(function (n) { visti[n] = []; });
        while (Date.now() < parte + R.acc + 300) {
          TEL.forEach(function (n) {
            var w = F(n);
            [].forEach.call(w.document.querySelectorAll(".quiz-vdom.on .quiz-tk"), function (t) {
              var nm = (t.querySelector(".n") || {}).textContent; if (nm === "tu") nm = n; if (nm === "IL PAPPONE") nm = "Paky";
              if (visti[n].some(function (x) { return x[0] === nm; })) return;
              if (w.getComputedStyle(t).visibility !== "hidden" && w.getComputedStyle(t.parentNode).visibility !== "hidden") visti[n].push([nm, Date.now() - parte]);
            });
          });
          await W.dorme(6);
        }
        var scarti = [];
        TEL.forEach(function (n) {
          var ord = visti[n].map(function (x) { return x[0]; }).join(",");
          if (ord !== o.join(",")) no("in " + o.length + ": su " + n + " escono «" + ord + "»");
          visti[n].forEach(function (x, k) { var d = x[1] - k * fP; scarti.push(d); if (d < -40 || d > 150) no("in " + o.length + ": su " + n + " il gettone di " + x[0] + " esce a " + x[1] + " ms invece di " + k * fP); });
          if (F(n).document.querySelector(".quiz-vdom.on .quiz-r.giusta") == null) no("in " + o.length + ": su " + n + " non si accende");
          // (13 dic 2026 sera) in alto nessun nome tagliato né coperto dalla bolla dei punti che sale («Sar» +500)
          [].forEach.call(F(n).document.querySelectorAll(".quiz-chip"), function (c) {
            var nm = c.querySelector(".nm"), bo = c.querySelector(".quiz-bolla"), rn = nm.getBoundingClientRect(), rb = bo.getBoundingClientRect();
            if (nm.scrollWidth > nm.clientWidth + 1) no("in " + o.length + ": su " + n + " il nome «" + nm.textContent + "» in alto è tagliato");
            if (bo.textContent && rb.width && rb.left < rn.right - 1) no("in " + o.length + ": su " + n + " la bolla «" + bo.textContent + "» copre il nome «" + nm.textContent + "» (" + Math.round(rn.right - rb.left) + " px)");
          });
        });
        out.push("in " + o.length + ": passo " + fP + " ms, fila " + (o.length - 1) * fP + " ms, accensione a " + R.acc + " ms, scarto tra i telefoni " + Math.min.apply(null, scarti) + "…" + Math.max.apply(null, scarti) + " ms");
      }
    });
    errori();
    return out.join(" · ");
  } });
})();
