// PROVE di «Il Quiz» (id quiz), 4 dic 2026 sera (le regole nuove: il voto delle categorie, i punti che si perdono, i malus).
//   (la cartella del progetto servita da un server statico, poi)
//   "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8993 --carica quiz/prove.js --prova quiz-b1,quiz-b2
// quiz-b1 online in 4 (Paky, Giulia, Luca, Marco): la tessera la vede solo IL PAPPONE (nascosto); 4 malus a testa, diversi; il voto
//          delle 3 categorie (pari → la luce salta e sceglie; poi la più votata; una categoria giocata non torna); alla prima
//          domanda niente malus; i punti (giusta = + il valore, sbagliata subito = −500, nessuna risposta = 0); al risultato della
//          1ª TRE malus su Luca (🟢 melma da Paky, 💣 bombe da Giulia, 🧊 ghiaccio da Marco), coi nomi; la melma copre la domanda;
//          una bomba sopra una risposta: il tocco prende la bomba (fumo), mai la risposta, e col fumo non si risponde; si strofina,
//          4 tocchi al ghiaccio (nessuno diventa una risposta) e Luca risponde giusto in tempo; Paky non può colpire Luca di nuovo
//          nella stessa categoria («già colpito»), né col tasto né con una mossa diretta; alla categoria dopo sì; Dina guarda col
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
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T;
  var ID = "quiz", NOME = "Il Quiz";
  var PAPPONE = { nome: "IL PAPPONE", uid: "finto-il-pappone" };
  // i tempi della prova (il gioco vero: 8 s per votare, 500 fermo per 4 s e poi giù in 12 s…)
  var TEMPI = { voto: 4000, tutti: 300, luce: 900, vince: 500, arg: 2600, arg1: 900, fermo: 4000, scende: 8000, fermoF: 2000, scendeF: 4000, grazia: 700, ris: 6000, ris3: 900, fumo: 1200 };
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
  // tirare un malus col dito: la carta, poi la persona
  var NOMI_M = { melma: "Melma", bombe: "Bombe", ghiaccio: "Ghiaccio", giostra: "Giostra", tarlo: "Tarlo", specchio: "Specchio", fretta: "Fretta" };
  X.tira = async function (w, tipo, bersaglio) {
    var nomeM = NOMI_M[tipo];
    var c = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll("button.quiz-carta"), function (b) { return b.offsetParent && b.textContent.indexOf(nomeM) >= 0; }); }, 6000);
    if (!c) return "niente carta «" + nomeM + "» («" + ((w.document.querySelector(".quiz-vassoio") || {}).textContent || "") + "»)";
    c.click();
    var b = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll(".quiz-ber"), function (x) { return x.offsetParent && x.textContent.indexOf(bersaglio) === 0; }); }, 3000);
    if (!b) return "niente «" + bersaglio + "» tra chi colpire";
    if (b.disabled) return "spento: " + b.textContent;
    b.click();
    if (!await W.aspetta(function () { return /Malus tirato a/.test((w.document.querySelector(".quiz-vassoio") || {}).textContent || ""); }, 4000)) return "il tiro non arriva («" + ((w.document.querySelector(".quiz-vassoio") || {}).textContent || "") + "»)";
    return "";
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
      if (j < 0) return "una chiazza non sta sopra un riquadro (" + Math.round(r.top) + "," + Math.round(r.height) + ")";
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
    var risp = box.querySelector(".quiz-risp"); if (!risp || risp.classList.contains("chiuse")) return false;
    if (box.querySelector(".quiz-fumo:not(.via)")) return false;
    X.strofina(w);
    var g = box.querySelector(".quiz-ghiaccio:not(.rotto)");
    if (g) { for (var k = 0; k < 4; k++) g.dispatchEvent(new w.PointerEvent("pointerdown", { bubbles: true, cancelable: true, pointerId: 3 })); return false; }
    var b = box.querySelectorAll(".quiz-r")[i]; if (!b || b.disabled) return false;
    b.click();
    return true;
  };
  // la partita online fino alla classifica
  X.gioca = async function (C, opz) {
    opz = opz || {};
    var giri = 0, controllati = {}, saldo = {};
    while (vm(C).fase === "gioco" && giri++ < 1500) {
      var v = vm(C);
      if (v.passo === "voto" && !controllati["v" + v.giro]) {
        controllati["v" + v.giro] = 1;
        if (opz.voto) await opz.voto(v);
        else (v.players || []).forEach(function (p) { var n = p.nome === "IL PAPPONE" ? "Paky" : p.nome; if (!p.via) X.vota(F(n), 0); });
      }
      if (v.passo === "argomento" && opz.argomento && !controllati["a" + v.giro]) { controllati["a" + v.giro] = 1; await opz.argomento(v); }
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
    if (!await W.aspetta(function () { return box.querySelector(".quiz-melma") && box.querySelectorAll(".quiz-bomba").length === 3 && box.querySelector(".quiz-ghiaccio"); }, 3000))
      return no("Luca non ha melma, 3 bombe e ghiaccio («" + box.className + "»)");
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
    if (box.querySelector(".quiz-ghiaccio:not(.rotto)")) no("dopo 4 tocchi il ghiaccio non si rompe");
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
        if (v.giro === 1) {   // alla prima domanda della partita niente malus
          if (vm(C).puo) no("all'annuncio della 1ª categoria si possono tirare malus");
          await W.dorme(150);
          if (vis(P, "button.quiz-carta")) no("all'annuncio della 1ª categoria Paky ha le carte dei malus da tirare");
          if (!/niente malus/.test((P.document.querySelector(".quiz-vassoio") || {}).textContent || "")) no("Paky non legge che alla prima domanda niente malus");
        } else {   // categoria nuova: Paky può colpire di nuovo Luca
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
          if (!vm(C).puo) no("al risultato della 1ª domanda non si possono tirare malus");
          // tre malus su Luca, coi nomi: melma da Paky, bombe da Giulia, ghiaccio da Marco; Luca tira il tarlo a Giulia
          var m1 = { Paky: "melma", Giulia: "bombe", Marco: "ghiaccio", Luca: "tarlo" };
          Object.keys(m1).forEach(function (n) { tiene(C).__quizMani(chi(C, n).id, [m1[n], "giostra"]); });
          for (var n0 of ["Paky", "Giulia", "Marco"]) { var e = await X.tira(F(n0), m1[n0], "Luca"); if (e) no(n0 + " non tira " + m1[n0] + " a Luca: " + e); }
          var eL = await X.tira(F("Luca"), "tarlo", "Giulia"); if (eL) no("Luca non tira il tarlo a Giulia: " + eL);
          if ((vm(C).pieni || []).indexOf(idL) < 0) no("dopo 3 malus Luca non è «pieno»");
          if (JSON.stringify(vm(C)).indexOf("\"da\"") >= 0) no("nella foto della partita si vede chi ha tirato a chi prima della domanda");
          if (vis(D, "button.quiz-carta")) no("Dina che guarda ha i malus da tirare");
        }
        if (v.nq === 2) {
          if (!(v.ris.presi[idL] > 0)) no("Luca coi 3 malus ha risposto giusto ma prende " + v.ris.presi[idL]);
          var tiri = (P.document.querySelector(".quiz-tiri") || {}).textContent || "";
          if (!/Luca/.test(tiri) || !/Giulia/.test(tiri)) no("nel risultato non si vede chi ha tirato a chi («" + tiri + "»)");
          // stessa categoria: Paky ha già colpito Luca → spento, «già colpito»
          tiene(C).__quizMani(idP, ["giostra"]); tiene(C).__quizMani(idG, ["specchio"]);
          giaColpito = await X.tira(P, "giostra", "Luca");
          if (!/già colpito/.test(giaColpito)) no("Paky può colpire Luca due volte nella stessa categoria («" + giaColpito + "»)");
          if (!/alla prossima categoria/.test((P.document.querySelector(".quiz-vassoio") || {}).textContent || "")) no("Paky non legge «alla prossima categoria»");
          var an = P.document.querySelector(".quiz-ber.no"); if (an) an.click();
          // anche una mossa diretta (dal telefono di Giulia, che ha già colpito Luca con le bombe) non passa
          var prima0 = H(C).colpi.length;
          tiene(C).__quizMossa(idG, { a: "tira", m: "specchio", chi: idL });
          if (H(C).colpi.length !== prima0) no("Giulia colpisce Luca due volte nella stessa categoria con una mossa diretta");
          var e3 = await X.tira(P, "giostra", "Giulia"); if (e3) no("Paky non tira la giostra a Giulia: " + e3);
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
    var TS = { voto: 3000, tutti: 300, luce: 800, vince: 400, arg: 2200, arg1: 700, fermo: 2500, scende: 5000, fermoF: 1500, scendeF: 2500, grazia: 500, ris: 3500, ris3: 700, fumo: 900 };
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
    var votiBot = 0, rispBot = 0, giusteBot = 0, sbagliateBot = 0, suDiMe = {}, mioTiro = "", vistoSuBot = false, nd = 0, viste = {}, melmaOk = 0;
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
        if (!h.risp[IO]) X.rispondi(w, h.dom.g);
      }
      if (h.passo === "risultato" && h.ris && !viste["r" + h.nq]) {
        viste["r" + h.nq] = 1;
        idB.forEach(function (id) { if (h.ris.scelte[id] == null) return; rispBot++; if (h.ris.scelte[id] === h.ris.g) giusteBot++; else sbagliateBot++; });
        // al primo risultato utile Paky tira un malus a un Bot (col dito: la carta, poi il nome)
        if (!mioTiro && h.nd < 3 && (h.mani[IO] || []).length) {
          // il Bot con meno malus in arrivo, e un malus che non ha già
          var ord = bots.slice().sort(function (x, y) { return h.colpi.filter(function (c) { return c.a === x.id; }).length - h.colpi.filter(function (c) { return c.a === y.id; }).length; });
          var bers = ord[0], su = h.colpi.filter(function (c) { return c.a === bers.id; }).map(function (c) { return c.m; });
          var tipo = (h.mani[IO] || []).filter(function (m) { return su.indexOf(m) < 0; })[0];
          var e = tipo ? await X.tira(w, tipo, bers.nome) : "niente malus da tirare";
          mioTiro = e ? "ERR " + e : tipo + " a " + bers.nome;
        }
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
    return "Giulia non la vede · Paky contro " + nomiB.join(", ") + " · 15 domande · Bot: " + votiBot + " voti, " + giusteBot + " giuste e " + sbagliateBot + " sbagliate · su Paky " + JSON.stringify(suDiMe) + (melmaOk ? " (melma a chiazze vista " + melmaOk + " volte)" : "") + " · Paky tira " + mioTiro + " · classifica " + cl.map(function (r) { return r.nome + " " + r.punti; }).join(", ") + " · niente XP · un'altra prova riparte";
  } });
  function BOT_VISTI_OK(su) { return !!(su.melma || su.bombe || su.ghiaccio); }

  COPIONE.aggiungi(ID + "-b2", { nome: NOME + ": l'host ricarica mentre si risponde e poi si spegne (un amico porta avanti)", fai: async function () {
    var amici = ["Giulia", "Luca", "Marco"], Z = await X.stanza(amici, 2), C = Z.C, P = Z.P;
    await X.comincia(C, P);
    var idL = chi(C, "Luca").id;
    ["Paky", "Giulia", "Luca", "Marco"].forEach(function (n) { X.vota(F(n), 0); });
    // al risultato della 1ª domanda Giulia tira lo specchio a Luca
    if (!await W.aspetta(function () { return vm(C).passo === "risultato"; }, 30000)) no("non si arriva al risultato della 1ª domanda");
    P.__quizMani(chi(C, "Giulia").id, ["specchio"]);
    var e = await X.tira(F("Giulia"), "specchio", "Luca"); if (e) no("Giulia non tira lo specchio: " + e);
    // alla 2ª domanda, mentre si risponde, Paky ricarica la pagina
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).nq === 2; }, 15000)) no("non si arriva alla 2ª domanda");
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
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && (vm(C).colpi || []).some(function (c) { return c.a === idL && c.m === "specchio"; }); }, 30000)) no("dopo la ripresa la domanda non si rifà con lo specchio su Luca (passo " + vm(C).passo + ")");
    var ns = Object.keys(saletta); if (ns.length) no(ns.join(", ") + " è passato dalla saletta");
    await W.dorme(600);
    W.spegni("Paky");
    if (!await W.aspetta(function () { var v = vm(C); return v.tiene && v.tiene !== "host" && v.fase === "gioco"; }, 45000)) no("l'host si è spento e nessuno porta avanti la partita");
    var vice = nomeDi(C, vm(C).tiene);
    if (!vice || amici.indexOf(vice) < 0) no("la partita la tiene «" + vice + "», che non è uno degli amici");
    if (!await W.aspetta(function () { return vm(C).passo !== "ripresa" || vm(C).fase === "fine"; }, 40000)) no(vice + " porta avanti la partita ma non si riparte");
    if (vm(C).fase === "gioco") await X.gioca(C, { scegli: function (n, v, g) { return g; } });
    if (!await W.aspetta(function () { return /Classifica/.test(T(F(amici[amici.length - 1]))); }, 8000)) no(amici[amici.length - 1] + " non vede la classifica");
    errori();
    return "ripresa dopo la ricarica (domanda rifatta, lo specchio resta su Luca) · l'host si spegne e " + vice + " porta avanti fino alla classifica";
  } });

  // quiz-b4 (5 dic 2026, la caccia ai difetti): online in 7 + Dina che guarda col link. Il «+500 / −380» resta sopra il numero dei punti, dentro il
  //          suo riquadro (prima saliva sopra la riga in alto e sui nomi vicini); in alto mai «Domanda 1 di 3» (lo dice la riga della categoria) e,
  //          per chi guarda col link, mai «Guardi» (lo dice la targhetta); all'annuncio della categoria chi gioca legge solo «3 domande» (i malus
  //          li spiega il vassoio); quando gli ALTRI tirano un malus le mie carte non si rifanno; dopo il tiro niente avviso «Tirato a…» (il vassoio
  //          dice già «Malus tirato a…»); nella classifica stretta il nome non si taglia e le giuste stanno accanto ai punti.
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
        if (!/niente malus/.test((D.document.querySelector(".quiz-adn") || {}).textContent || "")) no("Dina che guarda non legge che alla prima domanda niente malus");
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
        // le carte di Paky non si rifanno quando tirano gli altri; dopo il suo tiro niente avviso «Tirato a…»
        cartePrima = await W.aspetta(function () { return P.document.querySelector(".quiz-vassoio .quiz-carte"); }, 3000);
        P.__quizMani(chi(C, "Giulia").id, ["bombe", "tarlo"]); P.__quizMani(chi(C, "Marco").id, ["ghiaccio", "tarlo"]); P.__quizMani(chi(C, "Paky").id, ["melma", "tarlo"]);
        cartePrima = await W.aspetta(function () { return P.document.querySelector(".quiz-vassoio .quiz-carte"); }, 3000);
        var e1 = await X.tira(F("Giulia"), "bombe", "Luca"), e2 = await X.tira(F("Marco"), "ghiaccio", "Luca");
        if (e1 || e2) no("i malus degli altri non partono: " + e1 + " " + e2);
        await W.dorme(300);
        carteStesse = P.document.querySelector(".quiz-vassoio .quiz-carte") === cartePrima;
        if (!carteStesse) no("quando Giulia e Marco tirano un malus, le carte di Paky si rifanno tutte (lampeggio)");
        var e3 = await X.tira(P, "melma", "Luca"); if (e3) no("Paky non tira la melma: " + e3);
        await W.dorme(200);
        avvisoTiro = ((P.document.querySelector(".quiz-avviso") || {}).textContent || "");
        if (/Tirato a/.test(avvisoTiro)) no("dopo il tiro Paky legge due volte la stessa cosa: «" + avvisoTiro + "» e il vassoio");
        if (!/Malus tirato a Luca/.test((P.document.querySelector(".quiz-vassoio") || {}).textContent || "")) no("il vassoio di Paky non dice «Malus tirato a Luca»");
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
    return "bolle dei punti guardate " + nBolle + " volte, sempre nel loro riquadro · carte di Paky ferme quando tirano gli altri · niente «Tirato a…» · classifica stretta intera";
  } });

  // 🟢 quiz-b5 (5 dic 2026) la melma a chiazze: una per risposta, la domanda libera; strofinando il centro di un riquadro la sua chiazza
  //    va via; un tocco fermo su melma vera non risponde mai; dove era già pulito sì; le chiazze seguono la giostra e lo schermo che cambia
  //    misura; anche sul telefono di chi tiene la partita.
  COPIONE.aggiungi(ID + "-b5", { nome: NOME + ": la melma a chiazze sui riquadri delle risposte (pulire il centro, tocco fermo, giostra, schermo che cambia)", fai: async function () {
    var TL = Object.assign({}, TEMPI, { fermo: 12000, scende: 12000 });   // la domanda dura 24 s: la giostra arriva a 7,2 s
    function primaL(w) { w.__QUIZ_TEMPI = TL; w.__QUIZ_GIRI = 1; }
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: primaL }), C = await W.apriStanza(P, NOME);
    for (var a0 = 0, am = ["Luca", "Marco"]; a0 < am.length; a0++) {
      await W.apriTel(am[a0], { hash: "gioco=" + ID + "&stanza=" + C, x: 370 * (a0 + 1), prima: primaL });
      var n0 = am[a0]; if (!await W.aspetta(function () { return !!chi(C, n0); }, 8000)) no(n0 + " non entra in saletta");
    }
    var L = F("Luca"), idL = chi(C, "Luca").id, idP = chi(C, "Paky").id;
    await X.comincia(C, P);   // (le carte si danno all'inizio: si cambiano dopo)
    P.__quizMani(idP, ["melma", "tarlo", "fretta", "specchio"]); P.__quizMani(chi(C, "Marco").id, ["giostra", "tarlo", "fretta", "specchio"]); P.__quizMani(idL, ["melma", "tarlo", "fretta", "specchio"]);
    ["Paky", "Luca", "Marco"].forEach(function (n) { X.vota(F(n), 0); });
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).dom && vm(C).nd === 1; }, 20000)) no("non arriva la 1ª domanda");
    var g = H(C).dom.g;
    ["Paky", "Luca", "Marco"].forEach(function (n) { X.rispondi(F(n), g); });
    if (!await W.aspetta(function () { return vm(C).passo === "risultato"; }, 30000)) no("non arriva il risultato della 1ª domanda");
    var e1 = await X.tira(P, "melma", "Luca"); if (e1) no("Paky non tira la melma a Luca: " + e1);
    var e2 = await X.tira(F("Marco"), "giostra", "Luca"); if (e2) no("Marco non tira la giostra a Luca: " + e2);
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).dom && vm(C).nd === 2; }, 20000)) no("non arriva la 2ª domanda");
    g = H(C).dom.g;
    var d = L.document, box = d.querySelector(".quiz-vdom.on"), t0 = Date.now();
    if (!await W.aspetta(function () { return box.querySelectorAll(".quiz-melma").length === 4; }, 3000)) no("Luca non ha 4 chiazze («" + box.querySelectorAll(".quiz-melma").length + "»)");
    var em = X.controllaMelma(L); if (em) no("melma di Luca: " + em);
    if (F("Paky").document.querySelector(".quiz-vdom.on .quiz-melma") || F("Marco").document.querySelector(".quiz-vdom.on .quiz-melma")) no("la melma è anche sui telefoni di chi non è stato colpito");
    var rs = [].slice.call(box.querySelectorAll(".quiz-r"));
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
    var ord0 = rs.map(function (b) { return b.style.order; }).join(",");
    if (!await W.aspetta(function () { return rs.map(function (b) { return b.style.order; }).join(",") !== ord0; }, 12000)) no("la giostra non arriva");
    await W.dorme(700);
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
    var e3 = await X.tira(L, "melma", "IL PAPPONE"); if (e3) no("Luca non tira la melma a Paky: " + e3);
    if (!await W.aspetta(function () { return vm(C).passo === "domanda" && vm(C).dom && vm(C).nd === 3; }, 20000)) no("non arriva la 3ª domanda");
    g = H(C).dom.g;
    var bp = P.document.querySelector(".quiz-vdom.on");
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
          if (v.nq === 1) { tiene(C).__quizMani(idP, ["melma"]); var e = await X.tira(P, "melma", "Giulia"); if (e) no("Paky non tira la melma a Giulia: " + e); }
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
})();
