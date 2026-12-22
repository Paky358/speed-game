// PROVE di «Indovina il Numero» (id stima), 4 dic 2026. Partite intere giocate dai telefoni finti col dito finto sulla scala.
//   (la cartella del progetto servita da un server statico sulla porta 8991, poi)
//   "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8991 --carica stima/prove.js --prova stima-b1,stima-b2,stima-b3,stima-b4
// (22 dic 2026) le fiche solo da 4 in su: b1, b3, b7, b9 lo controllano; stima-b11 la percentuale vera, 35 s, le viste.
// stima-b1 online: la tessera la vede anche un amico qualunque (visibile a tutti dal 6 dic 2026); saletta, «Comincia», partita intera in 3 domande (una sul
//          gruppo): la stima segreta (mai nella foto), le stime in fila con le quote, le fiche, il numero vero, i punti giusti
//          (+300 al più vicino, 🎯 Centro, fiche × quota, ultima doppia); Dina guarda col link (niente scala, targhetta del
//          core); Ugo arriva a metà ed entra alla domanda dopo con 0 punti; classifica, tasti di fine, nuova partita.
// stima-b2 online: l'host ricarica mentre si stima (la stima già data resta, nessuno torna in saletta), poi si spegne: un
//          amico porta avanti la partita fino alla classifica.
// stima-b3 sullo stesso telefono: in 3 passandosi il telefono, dalla tessera alla classifica del core.
// stima-b4 i trofei (dal 6 dic 2026 il gioco è visibile a tutti): un amico qualunque li vede e li conta nei totali come IL PAPPONE.
// stima-b5 la caccia ai difetti (vedi sotto); stima-b6 la colonna (5 dic 2026): la scala di ogni domanda, le tacche, la vibrazione
//          col suo limite, il suono, la precisione e ‹ ›, la rivelazione; e su tutte le 303 domande il massimo e dove cade la risposta.
// (6 dic 2026, si gioca da 2) stima-b7 online in 2: la domanda su di noi diventa una vera, le due stime uguali (niente fiche),
//          le due diverse (tutte e due ×2), Dina guarda, Ugo arriva a metà e da 3 la domanda su di noi resta (punti 300/150/50);
//          stima-b8 online in 2 con l'host che ricarica, fino alla classifica, niente domande su di noi e niente trofei;
//          stima-b9 sullo stesso telefono in 2.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T;
  var ID = "stima", NOME = "Indovina il Numero", MIN = 2, MAX = 10;
  var PAPPONE = { nome: "IL PAPPONE", uid: "finto-il-pappone" };
  var X = W["PROVE_" + ID] = {};
  function F(n) { return W.finestra(n); }
  function chi(C, nome) { return (vm(C).players || []).filter(function (p) { return p.nome === nome || (nome === "Paky" && p.nome === "IL PAPPONE"); })[0] || null; }
  function nomeDi(C, id) { var p = (vm(C).players || []).filter(function (x) { return x.id === id; })[0]; return p ? (p.nome === "IL PAPPONE" ? "Paky" : p.nome) : null; }
  function tessera(w) { return [].find.call(w.document.querySelectorAll(".tessera"), function (t) { return (t.querySelector("h2") || {}).textContent === NOME; }) || null; }
  function scena(w) { return w && w.document.querySelector("." + ID + "-scena"); }
  function errori() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" / ")); }
  function vis(w, sel) { var x = w && w.document.querySelector(sel); return x && x.offsetParent ? x : null; }
  function sovrapposti(a, b) { return Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1; }
  // (5 dic 2026, la colonna) le righe delle stime accanto alla colonna: dentro lo schermo, mai una sopra l'altra, il numero mai
  // sotto le fiche, il nome intero; le scritte della scala mai sopra una riga
  // (6 dic 2026) solo le righe già messe al loro posto: appena nate non hanno ancora «top» (lo mette il ResizeObserver prima che il
  // telefono le disegni) e tra i due momenti la prova le vedeva una sopra l'altra
  function controllaRighe(w, n, segna) {
    var d = w.document, rr = [].slice.call(d.querySelectorAll(".stima-colstime .stima-riga")).filter(function (r) { return r.style.top; }).map(function (r) { return { t: (r.querySelector(".stima-rv b") || {}).textContent, n: r, r: r.getBoundingClientRect() }; });
    rr.forEach(function (a, i) {
      if (a.r.left < -0.5 || a.r.right > w.innerWidth + 0.5 || a.r.top < -0.5 || a.r.bottom > w.innerHeight + 0.5) segna("la riga «" + a.t + "» esce dallo schermo (" + n + ")");
      rr.slice(i + 1).forEach(function (b) { if (sovrapposti(a.r, b.r)) segna("le righe «" + a.t + "» e «" + b.t + "» una sopra l'altra (" + n + ")"); });
      var b = a.n.querySelector(".stima-rv b"), f1 = a.n.querySelector(".stima-fi .stima-fiche");
      if (b && f1 && b.getBoundingClientRect().right > f1.getBoundingClientRect().left + 1) segna("sulla riga «" + a.t + "» il numero finisce sotto le fiche (" + n + ")");
      var s = a.n.querySelector(".stima-rv small");
      if (s && (s.scrollWidth > s.clientWidth + 1 || s.scrollHeight > s.clientHeight + 1)) segna("sulla riga «" + a.t + "» il nome «" + s.textContent + "» si taglia (" + n + ")");
    });
    [].forEach.call(d.querySelectorAll(".stima-colstime .stima-et"), function (e) {
      if (+w.getComputedStyle(e).opacity < 0.5) return;
      var re = e.getBoundingClientRect(); rr.forEach(function (a) { if (sovrapposti(re, a.r)) segna("la scritta «" + e.textContent + "» della scala tocca la riga «" + a.t + "» (" + n + ")"); });
    });
  }
  function numero(w) { var b = w.document.querySelector(".stima-num"); return b ? +b.textContent.replace(/[.%\s]/g, "") : NaN; }
  var PXF = 10;   // (come PX_FINE del gioco: un passo della 3ª cifra con la precisione)
  function passo3(v) { return Math.max(1, Math.pow(10, Math.floor(Math.log10(Math.max(1, v))) - 2)); }
  function conPunto(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  // il dito sulla scala: un tocco all'altezza frac (0 = in cima) e «✅ Fatto»
  X.stima = function (w, frac) {
    var z = vis(w, ".stima-zona"); if (!z) return false;
    var r = z.getBoundingClientRect(), y = r.top + r.height * frac, x = r.left + r.width / 2;
    ["pointerdown", "pointerup"].forEach(function (t) { z.dispatchEvent(new w.PointerEvent(t, { clientX: x, clientY: y, pointerId: 7, bubbles: true, isPrimary: true, button: 0 })); });
    var b = vis(w, ".stima-fatto"); if (!b) return false; b.click(); return true;
  };
  X.fiche = function (w, k) {
    var righe = w.document.querySelectorAll(".stima-riga"); if (!righe.length || !vis(w, ".stima-fatto")) return false;
    righe[k % righe.length].click(); righe[(k + 1) % righe.length].click();
    w.document.querySelector(".stima-fatto").click(); return true;
  };
  X.avanti = function (w) { var b = vis(w, ".stima-fatto"); if (b && /Avanti|classifica/.test(b.textContent)) { b.click(); return true; } return false; };
  // una partita online fino alla classifica: ogni domanda tutti stimano (frazioni diverse), puntano, poi chi tiene la partita va avanti
  X.gioca = async function (C, opz) {
    opz = opz || {};
    var visti = {}, giri = 0;
    while (vm(C).fase === "gioco" && giri++ < 400) {
      var v = vm(C), k = v.qi + "|" + v.passo;
      if (opz.giro) opz.giro(v);
      if (v.passo === "stima" || v.passo === "fiche") {
        (v.players || []).forEach(function (p, i) {
          if (p.via) return;
          var n = p.nome === "IL PAPPONE" ? "Paky" : p.nome, w = F(n), fatti = v.passo === "stima" ? v.fattiS : v.fattiF;
          if (!w || fatti.indexOf(p.id) >= 0 || visti[k + "|" + n]) return;
          if (opz.ogni) opz.ogni(v, n);
          if (v.passo === "stima" ? X.stima(w, opz.frac ? opz.frac(v, i) : 0.15 + 0.11 * i) : X.fiche(w, i)) visti[k + "|" + n] = 1;
        });
      } else if (v.passo === "rivela") {
        if (opz.rivela && !visti[k]) { visti[k] = 1; opz.rivela(v); }
        var h = F(nomeDi(C, v.tiene));
        if (h) X.avanti(h);
      }
      await W.dorme(250);
    }
    if (vm(C).fase !== "fine") no("la partita non arriva alla classifica (domanda " + (vm(C).qi + 1) + ", passo " + vm(C).passo + ")");
  };
  X.stanza = async function (amici) {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    P.__stimaDomande = 3;
    var C = await W.apriStanza(P, NOME);
    for (var i = 0; i < amici.length; i++) {
      await W.apriTel(amici[i], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * ((i + 1) % 6) });
      var n = amici[i];
      if (!await W.aspetta(function () { return !!chi(C, n); }, 8000)) no(n + " non entra in saletta");
    }
    return { C: C, P: P };
  };
  X.comincia = async function (C, P) {
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 5000)) no("l'host non ha «Comincia» («" + T(P).slice(0, 120) + "»)");
    if (!await W.aspetta(function () { return vm(C).fase === "gioco"; }, 9000)) no("la partita non comincia (fase " + vm(C).fase + ")");
  };
  // i conti di una rivelazione, rifatti qui da capo e confrontati con quelli del gioco
  function controllaConti(v, prima) {
    var es = v.esito; if (!es) return no("rivelazione senza esito");
    var k = es.doppia ? 2 : 1, atteso = {};
    function dai(id, n) { atteso[id] = (atteso[id] || 0) + n * k; }
    if (es.k === "v") {
      var best = Math.min.apply(null, v.linea.map(function (s) { return Math.abs(s.v - es.r); }));
      v.linea.forEach(function (s, i) {
        if (Math.abs(s.v - es.r) === best) { s.ids.forEach(function (id) { dai(id, 300); }); Object.keys(es.fiche).forEach(function (id) { es.fiche[id].forEach(function (x) { if (x === s.v) dai(id, 100 * (s.q || 0)); }); }); }
        if (Math.abs(s.v - es.r) <= (v.q.p ? 1 : es.r * 0.01)) s.ids.forEach(function (id) { dai(id, 200); });
      });
    } else {
      // (6 dic 2026) in 2 il secondo prende 0: conta chi gioca la domanda (presente, o che ha dato il numero)
      var quanti = (v.players || []).filter(function (p) { return !p.via || es.ord.some(function (o) { return o.id === p.id; }); }).length, tab = quanti < 3 ? [300] : [300, 150, 50];
      es.ord.forEach(function (o) { if (tab[o.pos - 1]) dai(o.id, tab[o.pos - 1]); });
    }
    (v.players || []).forEach(function (p) {
      var a = (prima[p.id] || 0) + (atteso[p.id] || 0);
      if (p.punti !== a) no(p.nome + " ha " + p.punti + " punti, dovevano essere " + a + " (domanda " + (v.qi + 1) + ")");
    });
  }

  COPIONE.aggiungi(ID + "-b1", { nome: NOME + ": online in 3, Dina guarda, Ugo arriva a metà, conti, fine e nuova partita", fai: async function () {
    var U = await W.apriTel("Ugo", { x: 740 });
    if (!await W.aspetta(function () { return U.document.querySelectorAll(".tessera").length > 5; }, 8000)) no("la home di Ugo non ha le tessere");
    if (!tessera(U)) no("Ugo non vede la tessera di «" + NOME + "»: dal 6 dic 2026 è visibile a tutti");
    var amici = ["Giulia", "Luca"], Z = await X.stanza(amici), C = Z.C, P = Z.P;
    await X.comincia(C, P);
    var tutti = ["Paky"].concat(amici);
    if (!await W.aspetta(function () { return tutti.every(function (n) { return vis(F(n), ".stima-zona"); }); }, 8000)) no("non tutti vedono la scala (" + tutti.filter(function (n) { return !vis(F(n), ".stima-zona"); }).join(", ") + ")");
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555 });
    var D = F("Dina");
    if (!await W.aspetta(function () { return scena(D) && /Guardi/.test(T(D)) && D.document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita con la targhetta del core («" + T(D).slice(0, 140) + "»)");
    if (vis(D, ".stima-zona")) no("Dina che guarda ha la scala per stimare");
    if (chi(C, "Dina")) no("Dina che guarda è tra i giocatori");
    await W.apriTel("Ugo", { hash: "gioco=" + ID + "&stanza=" + C, x: 740 });
    if (!await W.aspetta(function () { return (vm(C).prossimi || []).some(function (p) { return p.nome === "Ugo"; }); }, 8000)) no("Ugo arrivato a metà non aspetta la domanda dopo");
    if (chi(C, "Ugo")) no("Ugo arrivato a metà è entrato subito in partita");
    if (!await W.aspetta(function () { return /Entri alla (domanda \d|prossima)/.test(T(F("Ugo"))); }, 6000)) no("Ugo non legge quando entra («" + T(F("Ugo")).slice(0, 120) + "»)");
    var fichePassi = {}, prima = {}, rivelazioni = 0, gruppo = 0, entrato = false, spoiler = [], salvati = [];
    // 🏆 i trofei: si salvano solo a fine partita, una volta, mai per chi guarda (Dina)
    W.__spiaProgressi = function (nome, a) { if (a && a[1] === ID) salvati.push({ nome: nome, incr: a[2] || [], set: a[4] || [], fase: vm(C).fase }); };
    await X.gioca(C, {
      giro: function (v) { if (v.passo === "fiche") fichePassi[v.qi] = 1; },
      ogni: function (v) {
        var s = JSON.stringify(v);
        if (v.esito || /"r":/.test(s) || /"stime"/.test(s)) spoiler.push("domanda " + (v.qi + 1) + " " + v.passo);
        if (v.passo === "stima" && v.linea) spoiler.push("le stime in fila mentre si stima");
        if (v.qi >= 1 && chi(C, "Ugo")) entrato = true;
      },
      rivela: function (v) {
        rivelazioni++; if (v.q.k === "g") gruppo++;
        controllaConti(v, v.esito.prima);
        if (v.qi === v.n - 1 && !v.esito.doppia) no("l'ultima domanda non vale doppio");
        if (v.q.k === "v" && v.linea.some(function (s, i) { return i && s.v > v.linea[i - 1].v; })) no("le stime non sono in fila dalla più alta");
      }
    });
    if (spoiler.length) no("nella foto della partita c'erano cose segrete: " + spoiler.slice(0, 3).join(", "));
    if (rivelazioni !== 3) no("le domande rivelate sono " + rivelazioni + " invece di 3");
    // (22 dic 2026) le fiche solo da 4 in su: alla 1ª domanda sono in 3, all'ultima in 4 (c'è Ugo)
    if (fichePassi[0]) no("in 3 si puntano ancora le fiche");
    if (!fichePassi[2]) no("in 4 (con Ugo) non si puntano le fiche");
    if (gruppo !== 1) no("domande sul gruppo: " + gruppo + " invece di 1");
    if (!entrato) no("Ugo non è entrato alla domanda dopo");
    if (!await W.aspetta(function () { return tutti.concat(["Ugo", "Dina"]).every(function (n) { return /Classifica/.test(T(F(n))); }); }, 8000)) no("non tutti vedono la classifica");
    var prestoT = salvati.filter(function (x) { return x.fase !== "fine"; });
    if (prestoT.length) no("trofei salvati prima della fine: " + prestoT.map(function (x) { return x.nome; }).join(", "));
    if (!await W.aspetta(function () { return tutti.concat(["Ugo"]).every(function (n) { return salvati.some(function (x) { return x.nome === n; }); }); }, 6000))
      no("i trofei non li salvano tutti a fine partita (salvati: " + salvati.map(function (x) { return x.nome; }).join(", ") + ")");
    if (salvati.some(function (x) { return x.nome === "Dina"; })) no("Dina che guarda ha salvato i trofei");
    var vinc = (vm(C).classifica || []).filter(function (r) { return r.pos === 1; }).map(function (r) { return r.nome; });
    tutti.concat(["Ugo"]).forEach(function (n) {
      var mie = salvati.filter(function (x) { return x.nome === n; }); if (mie.length !== 1) no(n + " ha salvato i trofei " + mie.length + " volte");
      var inc = {}; (mie[0] ? mie[0].incr : []).forEach(function (p) { inc[p[0]] = p[1]; });
      if (inc.partite !== 1) no(n + ": «partite» non è +1");
      if ((inc.vittorie || 0) !== (vinc.indexOf(n) >= 0 ? 1 : 0)) no(n + ": la vittoria contata male (" + (inc.vittorie || 0) + ")");
    });
    var nTrofei = salvati.length;
    if (!await W.aspetta(function () { var b = P.document.querySelector(".fine-tasti"); return b && b.querySelectorAll("button").length; }, 6000)) no("l'host non ha i tasti di fine del core");
    var b = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll("button"), function (x) { return /Nuova partita|Rivincita/.test(x.textContent) && x.offsetParent; }); }, 6000);
    if (!b) no("l'host non ha «Nuova partita»");
    b.click();
    if (!await W.aspetta(function () { return vm(C).fase === "lobby" && amici.concat(["Ugo"]).every(function (n) { return chi(C, n); }); }, 12000))
      no("alla nuova partita non sono tutti in saletta (dentro: " + (vm(C).players || []).map(function (p) { return p.nome; }).join(", ") + ")");
    if (salvati.length !== nTrofei) no("i trofei si sono salvati di nuovo con la nuova partita");
    W.__spiaProgressi = null;
    errori();
    return "in 3 + Ugo arrivato a metà + Dina che guarda · 3 domande (1 sul gruppo) · conti giusti · niente segreti nella foto · trofei salvati una volta a fine partita (non da Dina) · nuova partita";
  } });

  COPIONE.aggiungi(ID + "-b2", { nome: NOME + ": l'host ricarica mentre si stima, poi si spegne (un amico porta avanti)", fai: async function () {
    var amici = ["Giulia", "Luca", "Marco"], Z = await X.stanza(amici), C = Z.C;
    await X.comincia(C, Z.P);
    if (!await W.aspetta(function () { return vis(F("Giulia"), ".stima-zona"); }, 8000)) no("Giulia non vede la scala");
    X.stima(F("Giulia"), 0.4);
    if (!await W.aspetta(function () { return (vm(C).fattiS || []).length === 1; }, 6000)) no("la stima di Giulia non arriva");
    await W.dorme(900);
    var s0 = (W.statoStanza(C) || {})._s, saletta = {};
    await W.ricarica("Paky");
    var ok = await W.aspetta(function () {
      amici.forEach(function (n) { var f = F(n); if (f && f.document.querySelector(".saletta-schermo")) saletta[n] = 1; });
      var s = W.statoStanza(C) || {};
      return s._s && s._s !== s0 && s._r && vm(C).fase === "gioco";
    }, 12000);
    if (!ok) no("dopo la ricarica dell'host la partita non riprende (fase " + vm(C).fase + ")");
    if (!await W.aspetta(function () { return vm(C).passo === "stima"; }, 30000)) no("dopo il respiro non si torna a stimare (passo " + vm(C).passo + ")");
    if ((vm(C).fattiS || []).length !== 1) no("dopo la ripresa la stima di Giulia non c'è più");
    if (!await W.aspetta(function () { return /aspettiamo gli altri/.test(T(F("Giulia"))); }, 6000)) no("Giulia non ritrova la sua stima fatta («" + T(F("Giulia")).slice(0, 120) + "»)");
    var ns = Object.keys(saletta); if (ns.length) no(ns.join(", ") + " è passato dalla saletta");
    await W.dorme(900);
    W.spegni("Paky");
    if (!await W.aspetta(function () { var v = vm(C); return v.tiene && v.tiene !== "host" && v.fase === "gioco"; }, 45000)) no("l'host si è spento e nessuno porta avanti la partita");
    var vice = nomeDi(C, vm(C).tiene);
    if (!vice || amici.indexOf(vice) < 0) no("la partita la tiene «" + vice + "», che non è uno degli amici");
    await X.gioca(C);
    if (!await W.aspetta(function () { return amici.every(function (n) { return /Classifica/.test(T(F(n))); }); }, 8000)) no("non tutti vedono la classifica");
    errori();
    return "ripresa con la stima di Giulia ancora lì · l'host si spegne e " + vice + " porta avanti fino alla classifica";
  } });

  COPIONE.aggiungi(ID + "-b3", { nome: NOME + ": sullo stesso telefono in 3, dalla tessera alla classifica", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    P.__stimaDomande = 3;
    var tess = await W.aspetta(function () { return tessera(P); }, 8000);
    if (!tess) no("IL PAPPONE non trova la tessera di «" + NOME + "»"); tess.click();
    var bm = await W.aspetta(function () { return P.document.querySelector(".sala-riga input") || [].find.call(P.document.querySelectorAll("button"), function (b) { return /Su questo telefono/.test(b.textContent) && b.offsetParent; }); }, 6000);
    if (!bm) no("non c'è «Su questo telefono» («" + T(P).slice(0, 140) + "»)"); if (bm.tagName === "BUTTON") bm.click();
    var nomi = ["Paky", "Giulia", "Luca"];
    if (!await W.aspetta(function () { return P.document.querySelector(".sala-riga input"); }, 5000)) no("non si scrivono i nomi di chi gioca");
    while (P.document.querySelectorAll(".sala-riga input").length < 3) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
    [].forEach.call(P.document.querySelectorAll(".sala-riga input"), function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    for (var k = 0; k < 8 && !scena(P) && !/Passa il telefono/.test(T(P)); k++) {
      await W.dorme(300);
      var b = [].find.call(P.document.querySelectorAll(".schermata .piede button"), function (x) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(x.textContent) && !x.disabled && x.offsetParent; });
      if (b) b.click();
    }
    var passaggi = 0, stime = 0, fiche = 0, avanti = 0, i = 0;
    for (var g = 0; g < 300 && !/Fine partita/.test(T(P)); g++) {
      await W.dorme(200);
      var sono = [].find.call(P.document.querySelectorAll("button"), function (x) { return /^Sono .+▶/.test(x.textContent) && x.offsetParent; });
      if (sono) { sono.click(); passaggi++; continue; }
      if (vis(P, ".stima-zona") && X.stima(P, 0.2 + 0.2 * (i++ % 3))) { stime++; continue; }
      if (vis(P, ".stima-riga") && vis(P, ".stima-fatto") && !/Avanti|classifica/.test(P.document.querySelector(".stima-fatto").textContent) && X.fiche(P, i++)) { fiche++; continue; }
      if (X.avanti(P)) avanti++;
    }
    if (!/Fine partita/.test(T(P))) no("non arriva la classifica del core («" + T(P).slice(0, 160) + "»)");
    if (stime < 9) no("le stime fatte sono " + stime + " invece di 9");
    if (fiche) no("in 3 sullo stesso telefono si puntano ancora le fiche (" + fiche + ")");
    if (passaggi < 6) no("il telefono è passato di mano " + passaggi + " volte");
    if (avanti < 2) no("«Avanti» toccato " + avanti + " volte");
    errori();
    return "in 3 sullo stesso telefono: " + stime + " stime, " + fiche + " puntate, " + passaggi + " passaggi di mano, fino alla classifica del core";
  } });

  // stima-b4 (4 dic 2026 sera): i trofei di un gioco nascosto non si vedono a chi non vede il gioco, nemmeno nei totali per livello
  // in cima alla pagina dei trofei; IL PAPPONE (Paky) li vede.
  COPIONE.aggiungi(ID + "-b4", { nome: NOME + ": i trofei visibili a tutti e contati nei totali (dal 6 dic 2026 il gioco non è più nascosto)", fai: async function () {
    function tot(w) { var c = w.document.querySelector(".tl-bronzo"); return c ? +((c.textContent.match(/\/\s*([\d.]+)/) || [])[1] || "").replace(/\./g, "") : NaN; }
    var U = await W.apriTel("Ugo", { x: 740 }), P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    await W.aspetta(function () { return U.SGCuore && U.SGCuore.schermataSfide && P.SGCuore && P.SGCuore.schermataSfide; }, 8000);
    U.SGCuore.schermataSfide(); P.SGCuore.schermataSfide(); await W.dorme(500);
    var tu = tot(U), tp = tot(P), sU = U.SGCuore.trofeiDi(ID).length;
    if (!(tu > 0) || !(tp > 0)) no("non trovo i totali del bronzo (Ugo " + tu + ", Paky " + tp + ")");
    if (!/Indovina il Numero/.test(U.document.body.textContent)) no("Ugo non vede «" + NOME + "» nella pagina dei trofei");
    if (!/Indovina il Numero/.test(P.document.body.textContent)) no("Paky (IL PAPPONE) non vede «" + NOME + "» nella pagina dei trofei");
    if (!(sU >= 4)) no("Ugo ha solo " + sU + " trofei di «" + NOME + "»");
    // (la differenza tra i due bronzi = solo i giochi che vede IL PAPPONE e Ugo no: i nascosti, mai più questo)
    var gu = U.SGCuore.giochi.map(function (g) { return g.id; }), soloP = P.SGCuore.giochi.map(function (g) { return g.id; }).filter(function (id) { return gu.indexOf(id) < 0; });
    if (gu.indexOf(ID) < 0) no("«" + NOME + "» non è tra i giochi di Ugo (Sala, torneo, voto, trofei)");
    if (soloP.indexOf(ID) >= 0) no("«" + NOME + "» lo vede solo IL PAPPONE");
    var att = soloP.reduce(function (n, id) { return n + P.SGCuore.trofeiDi(id).filter(function (t) { return t.livello === "bronzo"; }).length; }, 0);
    if (tp - tu !== att) no("il bronzo di Ugo (" + tu + ") e quello di Paky (" + tp + "): la differenza doveva essere " + att + " (i bronzi dei giochi nascosti: " + soloP.join(",") + ")");
    errori();
    return "bronzo: Ugo " + tu + ", Paky " + tp + " · i " + sU + " trofei di «" + NOME + "» li vedono tutti";
  } });

  // stima-b5 (5 dic 2026, la caccia ai difetti): online in 3 (IL PAPPONE, Giulia, Luca), Dina guarda col link, Ugo arriva a metà;
  //          la grandine, una domanda sul gruppo, le macchie della Carica dei 101. Ugo legge «✋ Entri alla domanda 2» intero (prima «Entri alla prossima ·
  //          Do…» tagliato); Dina non legge «Guardi» in alto (c'è la targhetta); i nomi nei punteggi e sulle righe delle stime mai
  //          tagliati («IL PAPPO…», «IL / PAPPO»); mentre il numero (o la media) sale, sotto c'è solo il riquadro nascosto uguale per
  //          ogni esito, mai quello vero (prima, nascosto ma alto quanto i vincitori, stringeva le stime prima del tempo); nella domanda
  //          sul gruppo le scritte coi nomi non si toccano e non escono dallo schermo.
  COPIONE.aggiungi(ID + "-b5", { nome: NOME + ": la caccia ai difetti (chi arriva tardi, nomi interi, niente indizi mentre il numero sale, scritte che non si toccano)", fai: async function () {
    var DOM = ["Quanti grammi pesava il chicco di grandine più pesante", "Che percentuale di noi riuscirebbe a non ridere", "Quante macchie nere sono state disegnate in tutto nel cartone"];
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: function (w) { w.__stimaForza = DOM.slice(); w.__stimaDomande = 3; } });
    P.__stimaForza = DOM.slice(); P.__stimaDomande = 3;
    var C = await W.apriStanza(P, NOME), amici = ["Giulia", "Luca"], tutti = ["Paky"].concat(amici), visti = {};
    for (var i = 0; i < amici.length; i++) {
      await W.apriTel(amici[i], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * (i + 1) });
      var nn = amici[i]; if (!await W.aspetta(function () { return !!chi(C, nn); }, 8000)) no(nn + " non entra in saletta");
    }
    await X.comincia(C, P);
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555 });
    await W.apriTel("Ugo", { hash: "gioco=" + ID + "&stanza=" + C, x: 740 });
    var D = F("Dina"), U = F("Ugo");
    if (!await W.aspetta(function () { return scena(D) && D.document.querySelector(".sg-guardo"); }, 8000)) no("Dina che guarda non vede la partita con la targhetta");
    var tit = await W.aspetta(function () { var t = U.document.querySelector(".stima-tit"); return t && /Entri/.test(t.textContent) ? t : null; }, 8000);
    if (!tit) no("Ugo arrivato a metà non legge quando entra");
    if (tit.textContent !== "✋ Entri alla domanda 2") no("Ugo legge «" + tit.textContent + "» invece di «✋ Entri alla domanda 2»");
    if (tit.scrollWidth > tit.clientWidth + 1) no("il titolo di Ugo si taglia («" + tit.textContent + "»)");
    if (/Guardi/.test((D.document.querySelector(".stima-tit") || {}).textContent || "")) no("Dina che guarda col link legge «Guardi» in alto e nella targhetta");
    function segna(k) { visti[k] = (visti[k] || 0) + 1; }
    // i nomi interi e le scritte della domanda sul gruppo, su tutti i telefoni
    function guarda(quando) {
      tutti.concat(["Dina", "Ugo"]).forEach(function (n) {
        var w = F(n), d = w.document;
        [].forEach.call(d.querySelectorAll(".stima-chip b"), function (b) { if (b.scrollWidth > b.clientWidth + 1) segna("il nome «" + b.textContent + "» si taglia nei punteggi (" + n + ", " + quando + ")"); });
        [].forEach.call(d.querySelectorAll(".stima-rv small"), function (s) { if (s.offsetParent && (s.scrollWidth > s.clientWidth + 1 || s.scrollHeight > s.clientHeight + 1)) segna("il nome «" + s.textContent + "» si taglia sulla riga della stima (" + n + ", " + quando + ")"); });
        controllaRighe(w, n, segna);
      });
    }
    // mentre il numero sale: sotto solo il riquadro nascosto uguale per tutti; quando si ferma, quello vero
    var salite = 0, arrivi = 0;
    async function salita(v) {
      var fine = Date.now() + 7000, q = v.qi;
      while (Date.now() < fine && vm(C).qi === q && vm(C).passo === "rivela") {
        tutti.concat(["Dina", "Ugo"]).forEach(function (n) {
          var d = F(n).document, so = d.querySelector(".stima-sotto-riv"); if (!so) return;
          var fermo = d.querySelector(".stima-segno.fermo, .stima-media.fermo");
          if (!fermo) {
            salite++;
            if (so.querySelector(".stima-esito:not(.finto)")) segna("mentre sale c'è già il riquadro vero dei punti (" + n + ", domanda " + (q + 1) + ")");
            if (/Fiche giuste|Centro!|Più vicin[oi]: [^—]|🥈|🥉/.test(so.textContent)) segna("mentre sale si legge già chi vince nel riquadro nascosto (" + n + ")");
          } else {
            arrivi++;
            if (so.querySelector(".finto") || !so.querySelector(".stima-esito.su")) segna("a numero fermo il riquadro dei punti non è quello vero (" + n + ")");
          }
        });
        guarda("domanda " + (q + 1) + ", rivelazione");
        await W.dorme(150);
      }
    }
    var corse = [];
    await X.gioca(C, {
      ogni: function (v, n) {
        if (v.passo === "fiche") guarda("domanda " + (v.qi + 1) + ", fiche");
        // la colonna (prima di toccarla): la scritta «👆 Trascina su e giù» non tocca la colonna né le scritte della scala, ed è
        // dentro lo schermo
        var w = F(n), a = vis(w, ".stima-aiuto");
        if (v.passo === "stima" && a && +w.getComputedStyle(a).opacity > 0.5) {
          var ra = a.getBoundingClientRect(), z = w.document.querySelector(".stima-colzona");
          [].forEach.call(z.querySelectorAll(".stima-col, .stima-et"), function (x) { if (sovrapposti(ra, x.getBoundingClientRect())) segna("la scritta «Trascina su e giù» tocca " + (x.classList.contains("stima-col") ? "la colonna" : "«" + x.textContent + "»") + " (" + n + ", domanda " + (v.qi + 1) + ")"); });
          if (ra.right > w.innerWidth + 0.5 || ra.bottom > z.getBoundingClientRect().bottom + 0.5) segna("la scritta «Trascina su e giù» esce (" + n + ")");
        }
      },
      rivela: function (v) { corse.push(salita(v)); }
    });
    await Promise.all(corse);
    Object.keys(visti).forEach(function (k) { no(k + (visti[k] > 1 ? " ×" + visti[k] : "")); });
    if (!salite || !arrivi) no("non ho visto il numero salire (" + salite + ") e fermarsi (" + arrivi + ")");
    if (!await W.aspetta(function () { return tutti.concat(["Ugo", "Dina"]).every(function (n) { return /Classifica/.test(T(F(n))); }); }, 8000)) no("non tutti vedono la classifica");
    errori();
    return "Ugo legge «✋ Entri alla domanda 2» · nomi interi · mentre sale solo il riquadro uguale per tutti (" + salite + " controlli), poi quello vero (" + arrivi + ") · le scritte della domanda sul gruppo non si toccano";
  } });

  // stima-b6 (5 dic 2026, la colonna scelta dal proprietario): online in 3 (IL PAPPONE, Giulia, Luca), tre domande scelte (il
  //          il pesce gatto del Mekong, l'Opera House, una su di noi). Sul telefono di Giulia: la colonna va da 1 al massimo della domanda (il campo m
  //          dei dati, lo stesso nella foto); le tacche forti sono 1, 10, 100… e il massimo; il dito appoggiato non fa niente;
  //          trascinando su e giù vibra a ogni tacca ma mai due volte a meno di 60 ms, forte (24 ms) passando i numeri tondi; il
  //          cricchetto sale con la colonna e scende con lei, il «toc» quando si lascia; fermo un attimo arriva la precisione (un
  //          passo della 3ª cifra ogni 10 px); ‹ › spostano la 3ª cifra senza una seconda vibrazione oltre a quella del tasto; la
  //          domanda su di noi va da 0 a 100% (‹ › di 1%). Nella rivelazione le scritte della scala non sbucano dietro il numero, le
  //          righe stanno a posto, e nella domanda su di noi si accendono solo i puntini di chi vince. In più, su tutte le domande:
  //          il massimo c'è, è tondo, sta sopra la risposta, e la risposta non cade sempre alla stessa altezza della colonna.
  COPIONE.aggiungi(ID + "-b6", { nome: NOME + ": la colonna (scala della domanda, tacche, vibrazione col limite, suono, precisione, ‹ ›, rivelazione)", fai: async function () {
    var DOM = ["Quanti chili pesava il pesce gatto gigante del Mekong", "Quante piastrelle di ceramica coprono il tetto dell'Opera House", "Che percentuale di noi sopravviverebbe a un'apocalisse zombie"];
    var visti = {}; function segna(k) { visti[k] = (visti[k] || 0) + 1; }
    function spia(w) {
      w.__vib = []; w.__stimaSpiaSuoni = [];
      var fv = function (p) { w.__vib.push({ t: w.performance.now(), p: p }); return true; };
      try { Object.defineProperty(w.navigator, "vibrate", { configurable: true, writable: true, value: fv }); } catch (e) { w.navigator.vibrate = fv; }
    }
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE, prima: function (w) { w.__stimaForza = DOM.slice(); w.__stimaDomande = 3; } });
    P.__stimaForza = DOM.slice(); P.__stimaDomande = 3;
    var C = await W.apriStanza(P, NOME), amici = ["Giulia", "Luca"];
    for (var i = 0; i < amici.length; i++) {
      await W.apriTel(amici[i], { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * (i + 1), prima: spia });
      var nn = amici[i]; if (!await W.aspetta(function () { return !!chi(C, nn); }, 8000)) no(nn + " non entra in saletta");
    }
    await X.comincia(C, P);
    var G = F("Giulia"), z = await W.aspetta(function () { var x = vis(G, ".stima-zona"); return x && x.__tacche && x.__tacche().length ? x : null; }, 8000);
    if (!z) no("Giulia non vede la colonna");
    // 1) la scala della domanda
    var dati = (G.SG_STIMA_DOMANDE || []).filter(function (q) { return q.d.indexOf(DOM[0]) === 0; })[0];
    if (!dati || !(dati.m > dati.r)) no("la domanda del pesce gatto non ha il massimo nei dati");
    if (vm(C).q.mx !== dati.m) no("nella foto il massimo è " + vm(C).q.mx + " invece di " + dati.m);
    var S = z.__scala; if (S.pct || S.lo !== 1 || S.hi !== dati.m) no("la colonna va da " + S.lo + " a " + S.hi + " invece che da 1 a " + dati.m);
    var ets = [].map.call(z.querySelectorAll(".stima-et"), function (e) { return e.textContent; });
    if (ets.indexOf("1") < 0 || ets.indexOf(conPunto(dati.m)) < 0) no("le scritte della colonna non vanno da «1» a «" + conPunto(dati.m) + "» (" + ets.join(" ") + ")");
    var tk = z.__tacche(), ty = tk.map(function (x) { return z.__y(x.v); });
    tk.forEach(function (x, j) {
      var tondo = Math.abs(Math.log10(x.v) - Math.round(Math.log10(x.v))) < 1e-9 || x.v === dati.m;
      if (!!x.forte !== tondo) segna("la tacca del " + x.v + (x.forte ? " è forte" : " non è forte"));
      if (j && Math.abs(ty[j] - ty[j - 1]) < 8.9) segna("due tacche a " + Math.abs(ty[j] - ty[j - 1]).toFixed(1) + " px (" + tk[j - 1].v + ", " + x.v + ")");
    });
    // 2) il dito: appoggiato zitto, poi su fino in cima e giù fino a 100, poi si lascia
    function ev(tipo, y) { var r = z.getBoundingClientRect(); z.dispatchEvent(new G.PointerEvent(tipo, { clientX: r.left + r.width * 0.5, clientY: r.top + y, pointerId: 9, bubbles: true, isPrimary: true, button: 0, buttons: tipo === "pointerup" ? 0 : 1 })); }
    spia(G);
    var y1 = z.__y(1), yTop = z.__y(dati.m), y100 = z.__y(100), y;
    ev("pointerdown", y1); await W.dorme(150);
    if (G.__vib.length || G.__stimaSpiaSuoni.length) segna("il dito appena appoggiato fa già vibrare o suonare");
    for (y = y1 - 4; y >= yTop; y -= 4) { ev("pointermove", y); await W.dorme(16); }
    var tGiu = G.performance.now();
    for (y = yTop + 4; y <= y100; y += 4) { ev("pointermove", y); await W.dorme(16); }
    ev("pointerup", y100); await W.dorme(120);
    var vib = G.__vib.slice(), suoni = G.__stimaSpiaSuoni.slice();
    if (vib.length < 5) segna("trascinando la colonna vibra solo " + vib.length + " volte");
    vib.forEach(function (x, j) {
      if (x.p !== 8 && x.p !== 24) segna("una vibrazione di " + JSON.stringify(x.p) + " ms (solo 8 o 24)");
      if (j && x.t - vib[j - 1].t < 60) segna("due vibrazioni a " + Math.round(x.t - vib[j - 1].t) + " ms (raffica)");
    });
    if (!vib.some(function (x) { return x.p === 24; })) segna("nessuna vibrazione forte passando 10, 100, 1.000");
    if (!vib.some(function (x) { return x.p === 8; })) segna("nessuna vibrazione leggera sulle tacche");
    var sc = suoni.filter(function (s) { return s.tipo === "scatto"; }), suS = sc.filter(function (s) { return s.t < tGiu; }), giuS = sc.filter(function (s) { return s.t >= tGiu; });
    if (suS.length < 5 || giuS.length < 2) segna("pochi scatti del cricchetto (" + suS.length + " salendo, " + giuS.length + " scendendo)");
    suS.forEach(function (s, j) { if (j && s.p < suS[j - 1].p - 1e-6) segna("il suono scende mentre la colonna sale"); });
    giuS.forEach(function (s, j) { if (j && s.p > giuS[j - 1].p + 1e-6) segna("il suono sale mentre la colonna scende"); });
    if (suS.length > 1 && suS[suS.length - 1].p - suS[0].p < 0.5) segna("il suono non sale con la colonna (" + suS[0].p.toFixed(2) + " → " + suS[suS.length - 1].p.toFixed(2) + ")");
    sc.forEach(function (s, j) { if (j && s.t - sc[j - 1].t < 30) segna("due scatti del suono a " + Math.round(s.t - sc[j - 1].t) + " ms"); });
    if (!suoni.length || suoni[suoni.length - 1].tipo !== "toc") segna("lasciando la colonna non c'è il «toc»");
    var vN = numero(G); if (!(vN >= 85 && vN <= 120)) segna("lasciata all'altezza del 100 la colonna dice " + vN);
    // 3) la precisione: fermo un attimo sul 2.000, poi 10 px = un passo della 3ª cifra
    spia(G);
    var y2 = z.__y(2000); ev("pointerdown", y2); await W.dorme(500);
    if (!G.document.querySelector(".stima-lente.su")) segna("fermo col dito sul 2.000 non arriva la precisione");
    var v0 = numero(G), p = passo3(v0);
    ev("pointermove", y2 - PXF); await W.dorme(60);
    if (numero(G) !== v0 + p) segna("con la precisione 10 px più su non è la 3ª cifra +1 (" + v0 + " → " + numero(G) + ")");
    ev("pointermove", y2 - 3 * PXF); await W.dorme(60);
    if (numero(G) !== v0 + 3 * p) segna("con la precisione 30 px più su non è la 3ª cifra +3 (" + v0 + " → " + numero(G) + ")");
    ev("pointerup", y2 - 3 * PXF); await W.dorme(100);
    if (G.document.querySelector(".stima-lente.su")) segna("lasciato il dito la precisione resta accesa");
    if (G.__vib.some(function (x, j) { return j && x.t - G.__vib[j - 1].t < 60; })) segna("con la precisione due vibrazioni a meno di 60 ms");
    // 4) ‹ ›: la 3ª cifra, il tic, e nessuna vibrazione oltre a quella del tasto (il cuore)
    spia(G);
    var vA = numero(G), piu = G.document.querySelector(".stima-fr[aria-label='Più']"), meno = G.document.querySelector(".stima-fr[aria-label='Meno']");
    if (!piu || !meno) no("non ci sono ‹ ›");
    piu.click(); await W.dorme(80);
    if (numero(G) !== vA + passo3(vA)) segna("› non sposta la 3ª cifra (" + vA + " → " + numero(G) + ")");
    meno.click(); await W.dorme(80);
    if (numero(G) !== vA) segna("‹ non torna indietro di un passo (" + numero(G) + " invece di " + vA + ")");
    if (G.__vib.some(function (x) { return x.p !== 10; })) segna("‹ › fanno vibrare due volte (" + G.__vib.map(function (x) { return x.p; }).join(", ") + ")");
    if (G.__stimaSpiaSuoni.filter(function (s) { return s.tipo === "scatto"; }).length < 2) segna("‹ › non fanno il tic");
    var fatto = vis(G, ".stima-fatto"); if (!fatto) no("Giulia non ha «Fatto»"); fatto.click();
    // 5) il resto della partita: la domanda su di noi da 0 a 100%, e le rivelazioni
    var corse = [], gruppo = 0, rivG = 0;
    async function rivela(v) {
      var q = v.qi, g = v.q.k === "g", visto = false, d = G.document;
      // (il numero fermo lo guarda un osservatore: chi tiene la partita va avanti appena può, il momento è corto)
      function guardaFermo() {
        if (visto || !d.querySelector(".stima-segno.fermo")) return;
        visto = true;
        if (g) {
          rivG++;
          var accesi = d.querySelectorAll(".stima-punto.preso").length, vinte = d.querySelectorAll(".stima-riga.vinta").length;
          if (!vinte || accesi !== vinte) segna("nella domanda su di noi a media ferma " + accesi + " puntini accesi e " + vinte + " righe vinte");
        }
      }
      var mo = new G.MutationObserver(guardaFermo); mo.observe(d.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
      var fine = Date.now() + 9000;
      while (Date.now() < fine && vm(C).qi === q && vm(C).passo === "rivela") {
        var seg = d.querySelector(".stima-segno"), pill = seg && seg.querySelector(".stima-pill");
        if (pill && !visto) {
          var rp = pill.getBoundingClientRect();
          [].forEach.call(d.querySelectorAll(".stima-colstime .stima-et"), function (e) { if (+G.getComputedStyle(e).opacity > 0.9 && sovrapposti(rp, e.getBoundingClientRect())) segna("la scritta «" + e.textContent + "» della scala sbuca dietro il numero che sale (domanda " + (q + 1) + ")"); });
          if (g && !seg.classList.contains("fermo") && d.querySelectorAll(".stima-punto.preso").length) segna("nella domanda su di noi i puntini si accendono mentre la media sale");
        }
        controllaRighe(G, "Giulia", segna);
        await W.dorme(100);
      }
      mo.disconnect(); guardaFermo();
      if (!visto) segna("il numero della domanda " + (q + 1) + " non si ferma");
    }
    await X.gioca(C, {
      ogni: function (v, n) {
        if (n !== "Giulia" || v.passo !== "stima" || v.q.k !== "g") return;
        gruppo++;
        var zg = vis(G, ".stima-zona"), Sg = zg && zg.__scala;
        if (!Sg || !Sg.pct || Sg.lo !== 0 || Sg.hi !== 100) return segna("la domanda su di noi non va da 0 a 100%");
        var e2 = [].map.call(zg.querySelectorAll(".stima-et"), function (e) { return e.textContent; });
        if (e2.indexOf("0%") < 0 || e2.indexOf("100%") < 0) segna("le scritte della domanda su di noi non vanno da 0% a 100% (" + e2.join(" ") + ")");
        G.document.querySelector(".stima-fr[aria-label='Più']").click();
        if (G.document.querySelector(".stima-num").textContent !== "51%") segna("nella domanda su di noi › dal tocco vuoto non dà 51% («" + G.document.querySelector(".stima-num").textContent + "»)");
      },
      rivela: function (v) { corse.push(rivela(v)); }
    });
    await Promise.all(corse);
    if (!gruppo) segna("la domanda su di noi non è arrivata a Giulia");
    if (!rivG) segna("non ho visto ferma la media della domanda su di noi");
    // 6) tutte le domande: il massimo c'è, è tondo, sta sopra la risposta; la risposta cade a tutte le altezze (fasce del 10%)
    var gg = G.SGCuore.giocoDa && G.SGCuore.giocoDa(ID), scala = gg && gg._scala, Q = G.SG_STIMA_DOMANDE || [], fasce = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    if (!scala) no("la scala del gioco non si trova (_scala)");
    Q.forEach(function (q) {
      if (!(q.m > 0)) return segna("«" + q.d.slice(0, 40) + "…» senza massimo");
      if (q.m < 1.25 * q.r) segna("«" + q.d.slice(0, 40) + "…»: il massimo " + q.m + " è troppo vicino alla risposta " + q.r);
      var k = q.m / Math.pow(10, Math.floor(Math.log10(q.m) + 1e-9));
      if (![1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5].some(function (s) { return Math.abs(s - k) < 1e-9; })) segna("«" + q.d.slice(0, 40) + "…»: il massimo " + q.m + " non è tondo");
      var Sq = scala({ k: "v", mx: q.m, p: q.p }), pq = Sq.pos(q.r); fasce[Math.min(9, Math.floor(pq * 10))]++;
      if (Math.abs(Sq.val(pq) - q.r) > Math.max(1, q.r * 0.01)) segna("«" + q.d.slice(0, 40) + "…»: la colonna non torna sul numero giusto");
    });
    var nq = Q.length, quattro = [fasce[1] + fasce[2], fasce[3] + fasce[4], fasce[5] + fasce[6], fasce[7] + fasce[8]];
    if (nq < 250) no("solo " + nq + " domande");
    if (quattro.some(function (c) { return c < nq * 0.15; }) || Math.max.apply(null, fasce) > nq * 0.25) segna("la risposta cade troppo spesso alla stessa altezza (fasce del 10%: " + fasce.join(" ") + ")");
    var Sg2 = scala({ k: "g" }); if (!Sg2.pct || Sg2.hi !== 100) segna("la scala delle domande su di noi non è da 0 a 100%");
    Object.keys(visti).forEach(function (k) { no(k + (visti[k] > 1 ? " ×" + visti[k] : "")); });
    if (!await W.aspetta(function () { return ["Paky", "Giulia", "Luca"].every(function (n) { return /Classifica/.test(T(F(n))); }); }, 8000)) no("non tutti vedono la classifica");
    errori();
    return "colonna da 1 a " + conPunto(dati.m) + " (anche nella foto) · " + vib.length + " vibrazioni salendo e scendendo, mai a meno di 60 ms, forti sui tondi · " + suS.length + " scatti che salgono, " + giuS.length + " che scendono, il «toc» · precisione e ‹ › sulla 3ª cifra · su di noi 0-100% · rivelazioni a posto · " + nq + " domande col massimo, risposte per fasce: " + fasce.join(" ");
  } });

  // =========================================================
  //  (6 dic 2026) SI GIOCA DA 2
  // =========================================================
  // stima-b7 online in 2: 4 domande scelte (su di noi, vera, vera, su di noi). La 1ª, in 2, diventa una vera e le due stime sono
  // uguali: una riga sola, niente fiche, tutti e due +300. La 2ª: due stime diverse, tutte e due ×2. Dina guarda col link; Ugo
  // arriva durante la 2ª ed entra alla 3ª: in 3 l'ultima domanda su di noi resta (300/150/50, doppia).
  COPIONE.aggiungi(ID + "-b7", { nome: NOME + ": online in 2 (su di noi diventa vera, stime uguali e diverse), Dina guarda, Ugo arriva", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    P.__stimaForza = ["Che percentuale di noi sopravviverebbe", "Quanti autogol ha fatto in Serie A Riccardo Ferri", "Quanti gol fece l'Australia alle Samoa", "Che percentuale di noi saprebbe montare"];
    var C = await W.apriStanza(P, NOME);
    await W.apriTel("Giulia", { hash: "gioco=" + ID + "&stanza=" + C, x: 185 });
    if (!await W.aspetta(function () { return !!chi(C, "Giulia"); }, 8000)) no("Giulia non entra in saletta");
    var g = P.SGCuore && P.SGCuore.giocoDa && P.SGCuore.giocoDa(ID);
    if (!g || g.giocatoriMin !== 2 || !g.modi || g.modi[0].min !== 2) no("il gioco non dice «da 2» (giocatoriMin " + (g && g.giocatoriMin) + ", modo " + (g && g.modi && g.modi[0].min) + ")");
    await X.comincia(C, P);
    var tutti = ["Paky", "Giulia"], passi = {}, rivs = [], ugoQi = -1, difetti = [], dinaAperta = false;
    function segna(t) { if (difetti.indexOf(t) < 0) difetti.push(t); }
    await X.gioca(C, {
      frac: function (v, i) { return v.qi === 0 ? 0.3 : 0.2 + 0.25 * i; },
      giro: function (v) {
        (passi[v.qi] = passi[v.qi] || []).indexOf(v.passo) < 0 && passi[v.qi].push(v.passo);
        if (v.qi === 1 && v.passo === "stima" && !F("Ugo")) W.apriTel("Ugo", { hash: "gioco=" + ID + "&stanza=" + C, x: 555 });
        if (v.qi === 0 && v.passo === "stima" && !dinaAperta) { dinaAperta = true; W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 740 }); }
        if (ugoQi < 0 && chi(C, "Ugo")) ugoQi = v.qi;
        if ((v.passo === "fiche" || v.passo === "rivela") && v.qi < 2) tutti.forEach(function (n) { if (F(n)) controllaRighe(F(n), n + " domanda " + (v.qi + 1) + " " + v.passo, segna); });
      },
      rivela: function (v) { rivs.push(JSON.parse(JSON.stringify(v))); controllaConti(v, v.esito.prima); }
    });
    if (rivs.length !== 4) no("le domande rivelate sono " + rivs.length + " invece di 4");
    var r1 = rivs[0], r2 = rivs[1], r4 = rivs[3];
    if (r1.q.k !== "v") no("in 2 la domanda su di noi non è diventata una domanda vera");
    if ((passi[0] || []).indexOf("fiche") >= 0) no("con le due stime uguali si puntano lo stesso le fiche");
    if (!r1.linea || r1.linea.length !== 1 || r1.linea[0].ids.length !== 2) no("le due stime uguali non sono una riga sola con due nomi (" + JSON.stringify(r1.linea) + ")");
    ["Paky", "Giulia"].forEach(function (n) { var p = r1.players.filter(function (x) { return x.nome === n || (n === "Paky" && x.nome === "IL PAPPONE"); })[0]; if (!p || (r1.esito.punti[p.id] || 0) < 300) no(n + " con la stima uguale non prende +300"); });
    if (!r2.linea || r2.linea.length !== 2) no("alla 2ª domanda le stime in fila non sono 2 (" + (r2.linea || []).length + ")");
    else if (r2.linea.some(function (s) { return s.q; })) no("in 2 si vedono ancora le quote delle fiche");
    if (Object.keys(passi).some(function (k) { return passi[k].indexOf("fiche") >= 0; })) no("in 2 o in 3 si puntano ancora le fiche");
    if (ugoQi !== 2) no("Ugo non è entrato alla 3ª domanda (entrato alla " + (ugoQi + 1) + ")");
    if (r4.q.k !== "g") no("in 3 l'ultima domanda su di noi è stata cambiata");
    else if (!r4.esito.doppia) no("l'ultima domanda non vale doppio");
    else if (r4.esito.ord.length === 3 && !r4.esito.ord.some(function (o) { return o.pos > 1 && o.pt > 0; }) && r4.esito.ord.some(function (o) { return o.pos > 1; })) no("in 3 il secondo della domanda su di noi non prende punti");
    if (difetti.length) no(difetti.slice(0, 3).join(" / "));
    if (!await W.aspetta(function () { return tutti.concat(["Ugo", "Dina"]).every(function (n) { return F(n) && /Classifica/.test(T(F(n))); }); }, 8000)) no("non tutti vedono la classifica");
    if (F("Dina") && F("Dina").document.querySelector(".stima-zona") && vis(F("Dina"), ".stima-zona")) no("Dina che guarda ha la colonna");
    errori();
    return "in 2: su di noi → vera · stime uguali = una riga, niente fiche, +300 a tutti e due · stime diverse senza fiche né quote · Ugo dentro alla 3ª · in 3 su di noi resta (doppia) · conti giusti · Dina guarda";
  } });

  // stima-b8 online in 2: 3 domande (con «su di noi» acceso: in 2 non ne esce nessuna), l'host ricarica mentre si stima e la partita
  // riprende; classifica; in 2 nessuno salva i trofei.
  COPIONE.aggiungi(ID + "-b8", { nome: NOME + ": online in 2, l'host ricarica, niente domande su di noi né trofei", fai: async function () {
    var Z = await X.stanza(["Giulia"]), C = Z.C, salvati = [], gruppo = 0;
    W.__spiaProgressi = function (nome, a) { if (a && a[1] === ID) salvati.push(nome); };
    await X.comincia(C, Z.P);
    if (!await W.aspetta(function () { return vis(F("Giulia"), ".stima-zona"); }, 8000)) no("Giulia non vede la colonna");
    X.stima(F("Giulia"), 0.4);
    if (!await W.aspetta(function () { return (vm(C).fattiS || []).length === 1; }, 6000)) no("la stima di Giulia non arriva");
    await W.dorme(900);
    var s0 = (W.statoStanza(C) || {})._s, saletta = false;
    await W.ricarica("Paky");
    var ok = await W.aspetta(function () {
      var f = F("Giulia"); if (f && f.document.querySelector(".saletta-schermo")) saletta = true;
      var s = W.statoStanza(C) || {}; return s._s && s._s !== s0 && s._r && vm(C).fase === "gioco";
    }, 12000);
    if (!ok) no("dopo la ricarica dell'host la partita non riprende (fase " + vm(C).fase + ")");
    if (!await W.aspetta(function () { return vm(C).passo === "stima"; }, 30000)) no("dopo il respiro non si torna a stimare (passo " + vm(C).passo + ")");
    if ((vm(C).fattiS || []).length !== 1) no("dopo la ripresa la stima di Giulia non c'è più");
    if (saletta) no("Giulia è passata dalla saletta");
    await X.gioca(C, { giro: function (v) { if (v.q && v.q.k === "g") gruppo++; }, rivela: function (v) { controllaConti(v, v.esito.prima); } });
    if (gruppo) no("in 2 è uscita una domanda su di noi");
    if (!await W.aspetta(function () { return ["Paky", "Giulia"].every(function (n) { return /Classifica/.test(T(F(n))); }); }, 8000)) no("non tutti e due vedono la classifica");
    await W.dorme(2500);
    W.__spiaProgressi = null;
    if (salvati.length) no("in 2 i trofei si sono salvati (" + salvati.join(", ") + ")");
    errori();
    return "in 2: ripresa dopo la ricarica dell'host con la stima di Giulia · 3 domande, nessuna su di noi · conti giusti · classifica · niente trofei";
  } });

  // stima-b9 sullo stesso telefono in 2, dalla tessera alla classifica del core
  COPIONE.aggiungi(ID + "-b9", { nome: NOME + ": sullo stesso telefono in 2, dalla tessera alla classifica", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    P.__stimaDomande = 3;
    var tess = await W.aspetta(function () { return tessera(P); }, 8000);
    if (!tess) no("IL PAPPONE non trova la tessera di «" + NOME + "»");
    if (!/2[–-]10/.test(tess.textContent)) no("la tessera non dice 2–10 («" + tess.textContent.replace(/\s+/g, " ").slice(0, 80) + "»)");
    tess.click();
    var bm = await W.aspetta(function () { return P.document.querySelector(".sala-riga input") || [].find.call(P.document.querySelectorAll("button"), function (b) { return /Su questo telefono/.test(b.textContent) && b.offsetParent; }); }, 6000);
    if (!bm) no("non c'è «Su questo telefono» («" + T(P).slice(0, 140) + "»)"); if (bm.tagName === "BUTTON") bm.click();
    var nomi = ["Paky", "Giulia"];
    if (!await W.aspetta(function () { return P.document.querySelector(".sala-riga input"); }, 5000)) no("non si scrivono i nomi di chi gioca");
    while (P.document.querySelectorAll(".sala-riga input").length < 2) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
    while (P.document.querySelectorAll(".sala-riga input").length > 2) { var x = [].find.call(P.document.querySelectorAll(".sala-riga button"), function (b) { return b.offsetParent && /✕|×|Togli/.test(b.textContent + (b.title || "")); }); if (!x) break; x.click(); await W.dorme(80); }
    [].forEach.call(P.document.querySelectorAll(".sala-riga input"), function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    for (var k = 0; k < 8 && !scena(P) && !/Passa il telefono/.test(T(P)); k++) {
      await W.dorme(300);
      var b = [].find.call(P.document.querySelectorAll(".schermata .piede button"), function (x) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(x.textContent) && !x.disabled && x.offsetParent; });
      if (b) b.click();
    }
    var passaggi = 0, stime = 0, fiche = 0, avanti = 0, i = 0, gruppo = 0;
    for (var g = 0; g < 300 && !/Fine partita/.test(T(P)); g++) {
      await W.dorme(200);
      if (P.document.querySelector(".stima-dom.gruppo")) gruppo++;
      var sono = [].find.call(P.document.querySelectorAll("button"), function (x) { return /^Sono .+▶/.test(x.textContent) && x.offsetParent; });
      if (sono) { sono.click(); passaggi++; continue; }
      if (vis(P, ".stima-zona") && X.stima(P, 0.2 + 0.25 * (i++ % 2))) { stime++; continue; }
      if (vis(P, ".stima-riga") && vis(P, ".stima-fatto") && !/Avanti|classifica/.test(P.document.querySelector(".stima-fatto").textContent) && X.fiche(P, i++)) { fiche++; continue; }
      if (X.avanti(P)) avanti++;
    }
    if (!/Fine partita/.test(T(P))) no("non arriva la classifica del core («" + T(P).slice(0, 160) + "»)");
    if (fiche) no("in 2 sullo stesso telefono si puntano ancora le fiche (" + fiche + ")");
    if (stime !== 6) no("le stime fatte sono " + stime + " invece di 6");
    if (passaggi < 4) no("il telefono è passato di mano " + passaggi + " volte");
    if (gruppo) no("in 2 sullo stesso telefono è uscita una domanda su di noi");
    errori();
    return "in 2 sullo stesso telefono: tessera 2–10, " + stime + " stime, " + fiche + " puntate, " + passaggi + " passaggi di mano, nessuna domanda su di noi, fino alla classifica del core";
  } });
  // 👥 stima-b10 (8 dic 2026, come nel Quiz: prima ospita uno, poi un altro, e tornavano le stesse domande): due partite di fila in 2 con
  //   6 domande in tutto (le stesse sui due telefoni), 3 a partita. La 1ª la ospita Paky con Giulia, la 2ª Giulia con Paky: nella 2ª
  //   nessuna domanda della 1ª (Giulia da ospite le ricorda, Paky entrando manda le sue).
  COPIONE.aggiungi(ID + "-b10", { nome: NOME + ": 👥 le domande già viste da tutti: ospita Paky, poi ospita Giulia, nessuna domanda ripetuta", fai: async function () {
    function prepara(w) { w.SG_STIMA_DOMANDE = w.SG_STIMA_DOMANDE.slice(0, 6); w.__stimaDomande = 3; }
    function mem(w) { try { return (JSON.parse(w.localStorage.getItem("sg-stima-uscite") || "{}").v) || []; } catch (e) { return []; } }
    async function partita(C) { var viste = []; await X.gioca(C, { giro: function (v) { if (v.q && v.q.id && viste.indexOf(v.q.id) < 0) viste.push(v.q.id); } }); return viste; }
    var r = await X.stanza(["Giulia"]), C = r.C, P = r.P;
    if (!await W.aspetta(function () { return P.SG_STIMA_DOMANDE && P.SG_STIMA_DOMANDE.length; }, 8000)) return no("le domande non arrivano sul telefono di Paky");
    prepara(P);
    await X.comincia(C, P);
    var uno = await partita(C);
    if (uno.length !== 3) no("nella 1ª partita " + uno.length + " domande (dovevano essere 3)");
    await W.dorme(600);
    var mG = mem(F("Giulia")), mancano = uno.filter(function (id) { return mG.indexOf(id) < 0; });
    if (mancano.length) no("Giulia da ospite non ricorda " + mancano.length + " domande che ha visto");
    // il giorno dopo: si riapre l'app dalla prima schermata (niente rientro nella stanza di prima)
    function pulisci(n) { var m = W.BR.mem[n]; if (!m) return; ["sg-ultima-stanza", "sg-mia-stanza", "sg-ripresa", "sg-mia-sala"].forEach(function (k) { delete m.l[k]; }); Object.keys(m.s || {}).forEach(function (k) { delete m.s[k]; }); }
    pulisci("Giulia"); pulisci("Paky");
    var G = await W.apriTel("Giulia", { x: 0 });
    var C2 = await W.apriStanza(G, NOME);
    if (!await W.aspetta(function () { return G.SG_STIMA_DOMANDE && G.SG_STIMA_DOMANDE.length; }, 8000)) return no("le domande non arrivano sul telefono di Giulia");
    prepara(G);
    await W.apriTel("Paky", { hash: "gioco=" + ID + "&stanza=" + C2, x: 185 });
    if (!await W.aspetta(function () { return !!chi(C2, "Paky"); }, 8000)) return no("Paky non entra nella stanza di Giulia");
    await X.comincia(C2, G);
    var due = await partita(C2), rip = due.filter(function (id) { return uno.indexOf(id) >= 0; });
    if (due.length !== 3) no("nella 2ª partita " + due.length + " domande (dovevano essere 3)");
    if (rip.length) no("nella 2ª partita (ospita Giulia) " + rip.length + " domande della 1ª: " + rip.join(", "));
    errori();
    return "1ª partita ospitata da Paky: " + uno.join(", ") + " (Giulia da ospite le ricorda) · 2ª ospitata da Giulia: " + due.join(", ") + ", nessuna ripetuta";
  } });
  // stima-b11 (22 dic 2026): online in 2 con una percentuale vera, la domanda più lunga e la risposta più lunga: la colonna della
  //   percentuale va da 0 a 100 senza il segno % e › parte da 51; 🎯 Centro a 1 punto; si stima in 35 s; niente fiche, niente quote, niente
  //   «fiche» scritto da nessuna parte; una domanda è «vista» solo quando compare (su tutti e due i telefoni).
  COPIONE.aggiungi(ID + "-b11", { nome: NOME + ": in 2 senza fiche, la percentuale vera, 35 s, viste solo quando compaiono", fai: async function () {
    var DOM = ["Quanti italiani su 100, dai 6 anni in su, in un anno non leggono", "Quanti giorni furono «saltati»", "Quante piastrelle di ceramica coprono"];
    function mem(w) { try { return (JSON.parse(w.localStorage.getItem("sg-stima-uscite") || "{}").v) || []; } catch (e) { return []; } }
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    P.__stimaForza = DOM.slice(); P.__stimaDomande = 3;
    var C = await W.apriStanza(P, NOME);
    await W.apriTel("Giulia", { hash: "gioco=" + ID + "&stanza=" + C, x: 185 });
    if (!await W.aspetta(function () { return !!chi(C, "Giulia"); }, 8000)) no("Giulia non entra in saletta");
    await X.comincia(C, P);
    var G = F("Giulia"), z = await W.aspetta(function () { return vis(G, ".stima-zona") && vis(P, ".stima-zona") && vis(G, ".stima-et") ? vis(G, ".stima-zona") : null; }, 8000);
    if (!z) no("la colonna non si vede");
    if (vm(C).resta > 35 || vm(C).resta < 25) no("per stimare restano " + vm(C).resta + " s (dovevano essere 35)");
    var ets = [].map.call(z.querySelectorAll(".stima-et"), function (e) { return e.textContent; });
    if (ets.indexOf("0") < 0 || ets.indexOf("100") < 0 || /%/.test(ets.join(""))) no("la colonna della percentuale non va da 0 a 100 (" + ets.join(" ") + ")");
    if (Math.abs(z.__y(50) - (z.__y(0) + z.__y(100)) / 2) > 1) no("il 50 non sta a metà della colonna");
    G.document.querySelector(".stima-fr[aria-label='Più']").click();
    if (G.document.querySelector(".stima-num").textContent !== "51") no("› dal tocco vuoto non dà 51 («" + G.document.querySelector(".stima-num").textContent + "»)");
    var id0 = vm(C).q.id;
    ["Paky", "Giulia"].forEach(function (n) { var m = mem(F(n)); if (m.length !== 1 || m[0] !== id0) no(n + ": alla 1ª domanda ne ha segnate viste " + m.length); });
    // Giulia mette 61 (il vero è 60: Centro a 1 punto)
    for (var i = 0; i < 10; i++) G.document.querySelector(".stima-fr[aria-label='Più']").click();
    vis(G, ".stima-fatto").click();
    var passi = {}, parole = 0, rivs = [];
    await X.gioca(C, {
      giro: function (v) { passi[v.passo] = 1; ["Paky", "Giulia"].forEach(function (n) { if (/fiche|puntat|×[234]\b(?!.*Domanda)/i.test(T(F(n)).replace(/×2/, ""))) parole++; }); },
      rivela: function (v) { rivs.push(v); controllaConti(v, v.esito.prima); }
    });
    if (passi.fiche) no("in 2 c'è ancora la puntata");
    if (parole) no("in 2 si legge ancora di fiche o di quote (" + parole + " volte)");
    var g = chi(C, "Giulia"), e0 = rivs[0] && rivs[0].esito;
    if (!e0 || e0.r !== 60 || e0.centro.indexOf(g.id) < 0) no("Giulia col 61 non fa Centro (vero " + (e0 && e0.r) + ")");
    ["Paky", "Giulia"].forEach(function (n) { if (mem(F(n)).length !== 3) no(n + " a fine partita ricorda " + mem(F(n)).length + " domande invece di 3"); });
    if (!await W.aspetta(function () { return ["Paky", "Giulia"].every(function (n) { return /Classifica/.test(T(F(n))); }); }, 8000)) no("non vedono la classifica");
    if (/fiche/i.test(T(P) + T(G))) no("la classifica parla di fiche");
    errori();
    return "percentuale da 0 a 100, › dà 51, Centro a 1 punto · 35 s · niente fiche né quote · viste solo quando compaiono";
  } });
})();
