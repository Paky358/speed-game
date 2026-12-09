// PROVE dell'🔗 ABBINAMENTO del Quiz (9 dic 2026, il proprietario tramite il Cervello: la seconda sfida a sorpresa). Si caricano DOPO
// quiz/prove.js e quiz/smista.js (ne usano gli aiuti):
//   prova.js --porta 8996 --carica quiz/prove.js,quiz/smista.js,quiz/abbina.js --prova quiz-ab1,quiz-ab2,quiz-ab3,quiz-ab5,quiz-ab6,quiz-ab7
// quiz-ab1 online in 3 + Dina che guarda col link + Ugo che arriva durante la sfida: lo stacco su tutti, le stesse 25 coppie in un ordine
//          DIVERSO per ognuno, nelle stesse 5 mai due pezzi uguali, le due colonne in ordini diversi; Paky unisce 5 coppie giuste col dito
//          (e arrivano le 5 dopo), Giulia 3 giuste e 2 sbagliate coi tasti, Luca 3 giuste, ricarica (ritrova le sue 3, «🔗 3 / 25») e una
//          sbagliata; Dina e Ugo vedono quante coppie ha fatto ognuno; ai risultati +500, +100, +200 una volta sola nei punti, «Re degli
//          abbinamenti: IL PAPPONE»; vibra al massimo UNA volta a testa.
// quiz-ab2 online in 3: chi tiene la partita ricarica a metà sfida: riprende, ognuno con le sue coppie, punti contati una volta; poi si spegne
//          e un amico porta avanti la partita.
// quiz-ab3 🧪 la prova da solo di IL PAPPONE coi 3 Bot: i Bot uniscono coppie (più giuste che sbagliate), lui coi tasti 1-5 e A-E.
// quiz-ab4 ⏱️ la misura dei secondi (NON con --veloce): il tempo vero (30 s, 25 coppie); Paky fa una coppia ogni 1,2 s, Giulia ogni 2 s, Luca
//          ogni 3 s: quante ne fanno.
// quiz-ab5 👥 le coppie già viste da Giulia non escono (tema forzato «capitali»); Giulia si segna quelle che vede.
// quiz-ab6 ⚙️ una riga per sfida: tutte e due accese di partenza; spento l'Abbinamento = «niente Abbinamento», spente tutte e due = «niente
//          sfide» e nessuna sfida in partita.
// quiz-ab7 🎲 quale sfida esce: con tutte e due accese una sola a metà (meglio non quella della partita prima), nella Lunga due (una per tipo,
//          dopo la 2ª e la 5ª); con una sola accesa, quella; una regola di prima «Sfide speciali: No» le spegne tutte e due.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T, X = W.PROVE_quiz;
  if (!X || !X.sm) throw new Error("carica prima quiz/prove.js e quiz/smista.js");
  var ID = "quiz", idDi = X.sm.idDi;
  X.TEMPI.abIntro = 3000; X.TEMPI.abRis = 4000; X.TEMPI.abSec = 15000;   // (la sfida delle prove: 15 s; quiz-ab4 usa il tempo vero)
  function F(n) { return W.finestra(n); }
  function hashQ(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function temaDi(w, id) { return ((w && w.SG_QUIZ_ABBINA) || []).filter(function (t) { return t.id === id; })[0] || null; }
  function errori() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" / ")); }
  function modo(w) { var b = w && w.document.querySelector(".quiz-vab.on"); return b ? b.getAttribute("data-m") : null; }
  function pezzi(w, l) { return w ? [].slice.call(w.document.querySelectorAll(".quiz-vab.on .quiz-abgr:not(.esce) .quiz-abp." + (l ? "dx" : "sx"))) : []; }
  function liberi(w, l) { return pezzi(w, l).filter(function (b) { return !b.classList.contains("fatto"); }); }
  function tocca(w, b) { var r = b.getBoundingClientRect(); b.dispatchEvent(new w.PointerEvent("pointerdown", { pointerId: 7, bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerType: "touch", isPrimary: true })); }
  function tasto(w, k) { w.document.dispatchEvent(new w.KeyboardEvent("keydown", { key: k, bubbles: true })); }
  // una coppia: giusta (lo stesso posto) o sbagliata (due posti diversi), col dito o coi tasti
  function unisci(w, giusta, coiTasti) {
    var sx = liberi(w, 0), dx = liberi(w, 1); if (!sx.length) return false;
    var a = sx[Math.floor(Math.random() * sx.length)], d = null;
    if (giusta) d = dx.filter(function (b) { return b.__x === a.__x; })[0];
    else { var al = dx.filter(function (b) { return b.__x !== a.__x; }); d = al[Math.floor(Math.random() * al.length)]; }
    if (!d) return false;
    if (coiTasti) { tasto(w, String(pezzi(w, 0).indexOf(a) + 1)); tasto(w, "ABCDE".charAt(pezzi(w, 1).indexOf(d))); }
    else if (Math.random() < 0.5) { tocca(w, a); tocca(w, d); } else { tocca(w, d); tocca(w, a); }
    return true;
  }
  async function fai(nome, quante, sbagliate, coiTasti) {
    for (var k = 0; k < quante; k++) {
      var giusta = k < quante - sbagliate, w = F(nome);
      if (!await W.aspetta(function () { return liberi(w, 0).length >= (giusta ? 1 : 2); }, 3000)) { no(nome + " non ha pezzi liberi (" + (k + 1) + "ª coppia)"); return; }
      unisci(w, giusta, coiTasti);
      await W.dorme(80);
    }
  }
  function spiaVibra(w) { try { Object.defineProperty(w.navigator, "vibrate", { configurable: true, value: function () { w.__vib = (w.__vib || 0) + 1; return true; } }); } catch (e) {} }
  function conPrima(giri, ab, altro) { var p = X.prima(giri, false); return function (w) { p(w); w.__QUIZ_ABBINA = ab; spiaVibra(w); if (altro) altro(w); }; }
  async function stanza(amici, altro, giri) {
    var P = await W.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima: conPrima(giri || 2, 1, altro && altro.Paky) });
    var C = await W.apriStanza(P, "Il Quiz");
    for (var i = 0; i < amici.length; i++) {
      var n = amici[i];
      await W.apriTel(n, { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * (i + 1), prima: conPrima(giri || 2, 1, altro && altro[n]) });
      if (!await W.aspetta(function () { return !!idDi(C, n); }, 8000)) no(n + " non entra in saletta");
    }
    return { C: C, P: P };
  }
  async function giocaAb(C, altro) {
    var saldo = {}, visti = {};
    return X.gioca(C, { saldo: saldo, altro: async function (v) {
      if (v.passo === "abRis" && v.ab && v.ab.ris && !visti[v.giro]) { visti[v.giro] = 1; v.ab.ris.righe.forEach(function (x) { saldo[x.id] = (saldo[x.id] || 0) + x.pt; }); }
      if (altro) await altro(v);
    } });
  }
  function conSec(ms, fn) { return async function () { var v0 = X.TEMPI.abSec; X.TEMPI.abSec = ms; try { return await fn(); } finally { X.TEMPI.abSec = v0; } }; }
  function punti(C) { var o = {}; (vm(C).players || []).forEach(function (p) { o[p.id] = p.punti; }); return o; }
  function fatti(w) { return pezzi(w, 0).filter(function (b) { return b.classList.contains("fatto"); }).length; }
  // nelle stesse 5 mai due pezzi uguali, per ognuno
  function controllaGruppi(v, t, ids) {
    Object.keys(ids).forEach(function (n) {
      var o = v.ab.ord[ids[n]] || [];
      for (var g = 0; g * 5 < o.length; g++) {
        var sa = {}, sb = {};
        o.slice(g * 5, g * 5 + 5).forEach(function (i) {
          var c = t.p[v.ab.par[i]], ka = c[0].toLowerCase(), kb = c[1].toLowerCase();
          if (sa[ka] || sb[kb]) no(n + ": nelle stesse 5 due volte «" + (sa[ka] ? c[0] : c[1]) + "»");
          sa[ka] = sb[kb] = 1;
        });
      }
    });
  }
  X.ab = { unisci: unisci, fai: fai, modo: modo, pezzi: pezzi, liberi: liberi, tocca: tocca };

  // ----- quiz-ab1 -----
  COPIONE.aggiungi(ID + "-ab1", { nome: "🔗 Abbinamento online in 3 + chi guarda + chi arriva durante la sfida", fai: conSec(25000, async function () {
    var S = await stanza(["Giulia", "Luca"]), C = S.C, P = S.P, note = [];
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555, prima: conPrima(2, 1) });
    await X.comincia(C, P);
    var fatto = {}, prima = null, vib0 = {}, ids = {};
    await giocaAb(C, async function (v) {
      if (/^sm/.test(v.passo)) no("con solo l'Abbinamento acceso arriva lo Smistamento");
      if (v.passo === "abIntro" && !fatto.intro) {
        fatto.intro = 1;
        if (v.giro !== 1) no("la sfida arriva dopo la categoria " + v.giro + " (doveva essere dopo la 1ª)");
        var t = temaDi(P, v.ab && v.ab.tema); if (!t) no("nella foto non c'è un tema che conosco (" + (v.ab && v.ab.tema) + ")");
        for (var n of ["Paky", "Giulia", "Luca", "Dina"]) {
          if (!await W.aspetta(function () { return modo(F(n)) === "intro"; }, 3000)) no(n + " non vede lo stacco della sfida");
          else if (t && T(F(n)).indexOf(t.nome) < 0) no(n + " nello stacco non legge «" + t.nome + "»");
          else if (!/Sfida a sorpresa/i.test(T(F(n)))) no(n + " nello stacco non legge «Sfida a sorpresa»");
        }
        note.push("stacco: «" + (t && t.nome) + "»");
      }
      if (v.passo === "abbina" && !fatto.gioco) {
        fatto.gioco = 1; prima = punti(C);
        ["Paky", "Giulia", "Luca"].forEach(function (n) { ids[n] = idDi(C, n); vib0[n] = F(n).__vib || 0; });
        var ab = v.ab, t2 = temaDi(P, ab.tema);
        if (ab.par.length !== 25) no("le coppie sono " + ab.par.length + " (dovevano essere 25)");
        var ord = ["Paky", "Giulia", "Luca"].map(function (n) { return (ab.ord[ids[n]] || []).join(","); });
        if (ord[0] === ord[1] || ord[1] === ord[2] || ord[0] === ord[2]) no("due persone hanno lo stesso ordine delle coppie");
        if (ord.some(function (o) { return o.split(",").slice().sort().join() !== ord[0].split(",").slice().sort().join(); })) no("non hanno tutti le stesse coppie");
        controllaGruppi(v, t2, ids);
        for (var n2 of ["Paky", "Giulia", "Luca"]) {
          var w2 = F(n2);
          if (!await W.aspetta(function () { return pezzi(w2, 0).length === 5 && pezzi(w2, 1).length === 5; }, 3000)) { no(n2 + " non ha le due colonne da 5"); continue; }
          var sx = pezzi(w2, 0), dx = pezzi(w2, 1);
          sx.concat(dx).forEach(function (b) {
            if (!(b.__x >= 0 && b.__x < 5)) no(n2 + ": un pezzo che non è delle sue prime 5 (posto " + b.__x + ")");
            var c = t2.p[ab.par[ab.ord[ids[n2]][b.__x]]], att = c[b.__l];
            if ((b.querySelector(".tx") || {}).textContent !== att) no(n2 + " vede «" + (b.querySelector(".tx") || {}).textContent + "» invece di «" + att + "»");
          });
          if (sx.map(function (b) { return b.__x; }).join() === dx.map(function (b) { return b.__x; }).join()) no(n2 + ": le due colonne sono nello stesso ordine");
        }
        if (modo(F("Dina")) !== "guarda") no("Dina (guarda col link) non vede la sfida da fuori (" + modo(F("Dina")) + ")");
        await W.apriTel("Ugo", { hash: "gioco=" + ID + "&stanza=" + C, x: 740, prima: conPrima(2, 1) });
        await fai("Paky", 5, 0);
        if (!await W.aspetta(function () { return liberi(F("Paky"), 0).length === 5 && /5 \/ 25/.test(T(F("Paky"))); }, 3000)) no("finite le prime 5, a Paky non arrivano le 5 dopo («🔗 5 / 25»)");
        await fai("Giulia", 5, 2, true);
        await fai("Luca", 3, 0);
        if (!await W.aspetta(function () { return String(((vm(C).ab || {}).r || {})[ids.Luca] || "").replace(/[^1]/g, "").length === 3; }, 4000)) no("chi tiene la partita non ha le 3 coppie di Luca");
        await W.ricarica("Luca", { hash: "gioco=" + ID + "&stanza=" + C, prima: conPrima(2, 1) });
        if (!await W.aspetta(function () { return pezzi(F("Luca"), 0).length === 5; }, 8000)) no("Luca dopo la ricarica non ritrova la sfida");
        else {
          if (fatti(F("Luca")) !== 3) no("Luca dopo la ricarica ha " + fatti(F("Luca")) + " coppie unite (dovevano essere 3)");
          if (!/3 \/ 25/.test(T(F("Luca")))) no("Luca dopo la ricarica non legge «🔗 3 / 25»");
          if (F("Luca").document.querySelectorAll(".quiz-vab.on .quiz-abl").length < 3) no("Luca dopo la ricarica non vede le linee delle sue coppie");
          var fr = F("Luca").frameElement, h0 = fr ? fr.style.height : ""; if (fr) { fr.style.height = (fr.offsetHeight - 140) + "px"; await W.dorme(400); }
          var storte = [].filter.call(F("Luca").document.querySelectorAll(".quiz-vab.on .quiz-abl"), function (l) {
            if (!l.__a) return false; var r = l.getBoundingClientRect(), ra = l.__a.getBoundingClientRect(), rd = l.__d.getBoundingClientRect();
            var ya = ra.top + ra.height / 2, yd = rd.top + rd.height / 2; return Math.abs(Math.min(ya, yd) - r.top) > 8 || Math.abs(Math.max(ya, yd) - r.bottom) > 8;
          }).length;
          if (storte) no("col telefono più basso " + storte + " linee di Luca non stanno più tra i loro pezzi");
          if (fr) { fr.style.height = h0; await W.dorme(300); }
          vib0.Luca = F("Luca").__vib || 0;
        }
        // Luca sbaglia la stessa coppia di una di Giulia? (la trappola): la prima sbagliata di Giulia
        await fai("Luca", 1, 1);
        if (!await W.aspetta(function () { return modo(F("Ugo")) === "guarda"; }, 6000)) no("Ugo, arrivato durante la sfida, non la guarda (" + modo(F("Ugo")) + ")");
        else if (!/prossima categoria/.test(T(F("Ugo")))) no("Ugo non legge che entra alla prossima categoria");
        if (!await W.aspetta(function () { return /5\/25/.test(T(F("Dina"))); }, 4000)) no("Dina non vede quante coppie ha fatto Paky («5/25»)");
        if (pezzi(F("Dina"), 0).length) no("Dina (guarda) ha i pezzi da toccare");
        // le colonne di Paky e Giulia sono diverse anche quando hanno le stesse coppie
        note.push("ordini diversi, Luca ricarica e ritrova le sue coppie");
      }
      if (v.passo === "abRis" && !fatto.ris) {
        fatto.ris = 1;
        var R = v.ab.ris || { righe: [] }, att = { Paky: [5, 0, 500], Giulia: [3, 2, 100], Luca: [3, 1, 200] };
        Object.keys(att).forEach(function (n) {
          var x = R.righe.filter(function (r) { return r.id === ids[n]; })[0], a = att[n];
          if (!x) return no(n + " non è nei risultati della sfida");
          if (x.g !== a[0] || x.e !== a[1] || x.pt !== a[2]) no(n + ": " + x.g + " giuste e " + x.e + " sbagliate = " + x.pt + " (doveva essere " + a.join(" / ") + ")");
          var d = punti(C)[ids[n]] - prima[ids[n]]; if (d !== a[2]) no("i punti di " + n + " cambiano di " + d + " (dovevano cambiare di " + a[2] + ")");
        });
        if (R.top !== ids.Paky) no("«Re degli abbinamenti» non è IL PAPPONE");
        for (var n4 of ["Paky", "Giulia", "Luca", "Dina"]) {
          if (!await W.aspetta(function () { return modo(F(n4)) === "ris"; }, 3000)) no(n4 + " non vede i risultati della sfida");
          else if (!/Re degli abbinamenti/.test(T(F(n4)))) no(n4 + " non legge «Re degli abbinamenti»");
          else if (!/3 ✓ · 2 ✗/.test(T(F(n4)))) no(n4 + " non legge «3 ✓ · 2 ✗» di Giulia");
        }
        ["Paky", "Giulia", "Luca"].forEach(function (n) { var d = (F(n).__vib || 0) - vib0[n]; if (d > 1) no(n + " ha vibrato " + d + " volte durante la sfida (al massimo una)"); });
        note.push("risultati +500 / +100 / +200");
      }
    });
    if (!fatto.ris) no("la sfida non è arrivata ai risultati");
    if (!(vm(C).players || []).some(function (p) { return p.nome === "Ugo"; })) no("Ugo non è entrato alla categoria dopo la sfida");
    errori();
    return note.join(" · ");
  }) });

  // ----- quiz-ab2 -----
  COPIONE.aggiungi(ID + "-ab2", { nome: "🔗 Abbinamento: chi tiene la partita ricarica a metà sfida, poi si spegne", fai: conSec(25000, async function () {
    var S = await stanza(["Giulia", "Luca"]), C = S.C, P = S.P, note = [], fatto = {}, prima = null, ids = {};
    await X.comincia(C, P);
    await giocaAb(C, async function (v) {
      if (v.passo === "abbina" && !fatto.gioco) {
        fatto.gioco = 1; prima = punti(C); ["Paky", "Giulia", "Luca"].forEach(function (n) { ids[n] = idDi(C, n); });
        await fai("Paky", 3, 0);
        await fai("Giulia", 4, 1);
        await W.dorme(900);
        var s0 = (W.statoStanza(C) || {})._s;
        await W.ricarica("Paky");
        if (!await W.aspetta(function () { var s = W.statoStanza(C) || {}; return s._s && s._s !== s0 && vm(C).passo === "abbina"; }, 25000)) { no("dopo la ricarica di chi tiene la partita la sfida non riprende (" + vm(C).passo + ")"); return; }
        if (!await W.aspetta(function () { return pezzi(F("Giulia"), 0).length === 5 && pezzi(F("Paky"), 0).length === 5; }, 6000)) no("dopo la ripresa Giulia o Paky non hanno le colonne");
        else {
          if (fatti(F("Giulia")) !== 3) no("dopo la ripresa Giulia ha " + fatti(F("Giulia")) + " coppie unite (dovevano essere 3)");
          if (fatti(F("Paky")) !== 3) no("dopo la ripresa Paky ha " + fatti(F("Paky")) + " coppie unite (dovevano essere 3)");
        }
        await fai("Paky", 2, 0);
        await fai("Luca", 2, 1);
        await fai("Giulia", 1, 0);
        note.push("ripresa a metà sfida: ognuno con le sue coppie");
      }
      if (v.passo === "abRis" && !fatto.ris) {
        fatto.ris = 1;
        var R = v.ab.ris || { righe: [] }, att = { Paky: [5, 0, 500], Giulia: [4, 1, 300], Luca: [1, 1, 0] };
        Object.keys(att).forEach(function (n) {
          var x = R.righe.filter(function (r) { return r.id === ids[n]; })[0], a = att[n];
          if (!x) return no(n + " non è nei risultati");
          if (x.g !== a[0] || x.e !== a[1] || x.pt !== a[2]) no(n + ": " + x.g + " / " + x.e + " = " + x.pt + " (doveva essere " + a.join(" / ") + ")");
          var d = punti(C)[ids[n]] - prima[ids[n]]; if (d !== a[2]) no("i punti di " + n + " cambiano di " + d + " (dovevano cambiare di " + a[2] + ")");
        });
        note.push("punti contati una volta");
      }
      if (v.passo === "voto" && v.giro === 2 && fatto.ris && !fatto.spento) {
        fatto.spento = 1; await W.dorme(500); W.spegni("Paky");
        if (!await W.aspetta(function () { var x = vm(C); return x.tiene && x.tiene !== "host" && x.fase === "gioco"; }, 45000)) no("l'host si è spento e nessuno porta avanti la partita");
        else note.push("poi la porta avanti un amico");
      }
    });
    if (!fatto.ris) no("la sfida non è arrivata ai risultati");
    errori();
    return note.join(" · ");
  }) });

  // ----- quiz-ab3 -----
  COPIONE.aggiungi(ID + "-ab3", { nome: "🔗 Abbinamento nella prova da solo coi Bot", fai: async function () {
    var TS = Object.assign({}, X.TEMPI, { voto: 2500, arg: 1500, arg1: 700, fermo: 1500, scende: 3000, poteri: 2500, ris: 1500, ris3: 600 });
    var w = await W.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima: function (x) { x.__QUIZ_TEMPI = TS; x.__QUIZ_GIRI = 2; x.__QUIZ_SMISTA = false; x.__QUIZ_ABBINA = 1; spiaVibra(x); } });
    var tess = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll(".tessera"), function (t) { return (t.querySelector("h2") || {}).textContent === "Il Quiz"; }); }, 6000);
    if (!tess) no("niente tessera del Quiz"); tess.click();
    if (!await W.aspetta(function () { return W.clicca(w, /Prova da solo/, ".modo-grande"); }, 8000)) no("niente «Prova da solo»");
    function H() { return w.__quizH && w.__quizH(); }
    if (!await W.aspetta(function () { return H() && H().passo === "abbina"; }, 90000)) no("la sfida non arriva (passo " + (H() && H().passo) + ")");
    var vib0 = w.__vib || 0;   // (le vibrazioni della sfida: quelle delle domande prima non contano)
    for (var k = 0; k < 7; k++) {
      if (!await W.aspetta(function () { return liberi(w, 0).length > 0; }, 3000)) { no("non ho pezzi da unire"); break; }
      unisci(w, true, true); await W.dorme(300);
    }
    if (!await W.aspetta(function () { return H().passo === "abRis"; }, 20000)) no("la sfida non finisce");
    var R = H().ab.ris, mio = H().players[0].id, righe = R.righe.map(function (x) { var p = H().players.filter(function (q) { return q.id === x.id; })[0]; return (p.bot ? "🤖 " : "") + p.nome + " " + x.g + "✓ " + x.e + "✗ " + (x.pt > 0 ? "+" : "") + x.pt; });
    var io = R.righe.filter(function (x) { return x.id === mio; })[0];
    if (!io || io.g !== 7 || io.e) no("le mie 7 coppie coi tasti non sono 7 giuste (" + JSON.stringify(io) + ")");
    var gB = 0, eB = 0;
    R.righe.forEach(function (x) {
      var p = H().players.filter(function (q) { return q.id === x.id; })[0]; if (!p.bot) return;
      gB += x.g; eB += x.e;
      // (quante ne prova dipende dal suo passo, 1,7-2,7 s: tra 4 e 12 in 15 s; quante ne azzecca dal caso, 3 su 4: almeno 2, se no è un Bot fermo o tutto a caso)
      if (x.g + x.e < 4 || x.g + x.e > 12 || x.g < 2) no("il Bot " + p.nome + " in 15 s ha provato " + (x.g + x.e) + " coppie (tra 4 e 12) e ne ha unite " + x.g + " giuste (almeno 2)");
    });
    // (un Bot da solo, in 15 s, ne sbaglia più che giuste una volta su 17: si guardano i tre insieme, simulato 100.000 volte: mai)
    if (eB > gB) no("i Bot insieme ne hanno sbagliate più che giuste (" + gB + " / " + eB + ")");
    if (!await W.aspetta(function () { return modo(w) === "ris" && /✓/.test(T(w)); }, 3000)) no("non vedo i risultati della sfida");
    if ((w.__vib || 0) - vib0 > 1) no("nella sfida ho vibrato " + ((w.__vib || 0) - vib0) + " volte");
    if (!await W.aspetta(function () { return H().passo === "voto" && H().giro === 2; }, 15000)) no("dopo la sfida la partita non continua");
    errori();
    return "tema «" + H().ab.tema + "» · " + righe.join(" · ");
  } });

  // ----- quiz-ab4 (NON con --veloce) -----
  COPIONE.aggiungi(ID + "-ab4", { nome: "⏱️ Abbinamento: quante coppie si fanno nel tempo vero a 1,2, 2 e 3 secondi a coppia", fai: conSec(0, async function () {
    var TEMA = W.__abTemaProva || "capitali";
    var S = await stanza(["Giulia", "Luca"], { Paky: function (w) { w.__quizAbTema = TEMA; } }), C = S.C, P = S.P, fatto = {}, conti = {}, sec = 0, ids = {};
    await X.comincia(C, P);
    var ritmi = { Paky: 1200, Giulia: 2000, Luca: 3000 };
    await giocaAb(C, async function (v) {
      if (v.passo === "abRis" && !fatto.ris) { fatto.ris = 1; (v.ab.ris.righe || []).forEach(function (x) { Object.keys(ids).forEach(function (n) { if (ids[n] === x.id) conti[n] = x.g; }); }); }
      if (v.passo !== "abbina" || fatto.gioco) return;
      fatto.gioco = 1; sec = v.ab.sec; Object.keys(ritmi).forEach(function (n) { ids[n] = idDi(C, n); });
      await W.aspetta(function () { return Object.keys(ritmi).every(function (n) { return liberi(F(n), 0).length === 5; }); }, 3000);
      await Promise.all(Object.keys(ritmi).map(async function (n) {
        var t0 = performance.now(), k = 0;
        for (;;) {
          await W.dorme(Math.max(0, t0 + (k + 1) * ritmi[n] - performance.now()));
          if (vm(C).passo !== "abbina") break;
          if (!liberi(F(n), 0).length) { await W.aspetta(function () { return liberi(F(n), 0).length > 0 || vm(C).passo !== "abbina"; }, 1500); if (!liberi(F(n), 0).length) break; }
          unisci(F(n), true); k++;
        }
      }));
    });
    if (conti.Luca > 13) no("chi fa una coppia ogni 3 secondi ne ha fatte " + conti.Luca + ": troppe");
    errori();
    return "tema «" + TEMA + "», " + sec + " s, 25 coppie · contate da chi tiene la partita: a 1,2 s " + conti.Paky + ", a 2 s " + conti.Giulia + ", a 3 s " + conti.Luca;
  }) });

  // ----- quiz-ab5 -----
  COPIONE.aggiungi(ID + "-ab5", { nome: "👥 Abbinamento: le coppie già viste da Giulia non escono", fai: async function () {
    var TEMA = "capitali", lasciati = {};
    ["Paky", "Giulia", "Luca"].forEach(function (n) { var m = W.BR.mem[n]; if (m) { delete m.l["sg-quiz-abbina-viste"]; delete m.l["sg-quiz-abbina-temi"]; } });
    var S = await stanza(["Giulia", "Luca"], { Paky: function (w) { w.__quizAbTema = TEMA; } }), C = S.C, P = S.P;
    var t = temaDi(P, TEMA); if (!t) no("niente tema " + TEMA);
    t.p.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 26).forEach(function (x) { lasciati[x[0] + "|" + x[1]] = 1; });
    var viste = t.p.filter(function (x) { return !lasciati[x[0] + "|" + x[1]]; }).map(function (x) { return hashQ(TEMA + "|" + x[0] + "|" + x[1]); });
    W.spegni("Giulia"); await W.dorme(300);
    var mG = W.BR.mem.Giulia || (W.BR.mem.Giulia = { l: { "sg-sala-sempre": "0" }, s: {} });
    mG.l["sg-quiz-abbina-viste"] = JSON.stringify(viste);
    await W.apriTel("Giulia", { hash: "gioco=" + ID + "&stanza=" + C, x: 185, prima: conPrima(2, 1) });
    if (!await W.aspetta(function () { return !!idDi(C, "Giulia"); }, 8000)) no("Giulia non rientra");
    await X.comincia(C, P);
    var fatto = {}, pescate = [];
    await giocaAb(C, async function (v) {
      if (v.passo === "abbina" && !fatto.g) {
        fatto.g = 1;
        if (v.ab.tema !== TEMA) no("il tema non è quello forzato");
        pescate = v.ab.par.map(function (i) { return t.p[i]; });
        var viste2 = pescate.filter(function (x) { return !lasciati[x[0] + "|" + x[1]]; });
        if (viste2.length) no("Paky pesca coppie già viste da Giulia: " + viste2.slice(0, 4).map(function (x) { return x[0]; }).join(", "));
        await fai("Giulia", 2, 0);
      }
    });
    var mem = []; try { mem = JSON.parse(W.BR.mem.Giulia.l["sg-quiz-abbina-viste"] || "[]"); } catch (e) {}
    var sue = pescate.filter(function (x) { return mem.indexOf(hashQ(TEMA + "|" + x[0] + "|" + x[1])) >= 0; });
    if (sue.length < 5) no("Giulia da ospite non si è segnata le coppie che ha visto (" + sue.length + ")");
    errori();
    return "tema " + TEMA + ": " + t.p.length + " coppie, Giulia ne aveva viste " + viste.length + " · Paky ha pescato 25 tutte tra le 26 mai viste · Giulia se ne è segnate " + sue.length;
  } });

  // ----- quiz-ab6 -----
  COPIONE.aggiungi(ID + "-ab6", { nome: "⚙️ Una riga per sfida: accese di partenza, spente una per una", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima: function (w) { X.prima(2, 1)(w); w.__QUIZ_ABBINA = 1; } });
    var C = await W.apriStanza(P, "Il Quiz");
    await W.apriTel("Giulia", { hash: "gioco=" + ID + "&stanza=" + C, x: 185, prima: function (w) { X.prima(2, 1)(w); w.__QUIZ_ABBINA = 1; } });
    if (!await W.aspetta(function () { return !!idDi(C, "Giulia"); }, 8000)) no("Giulia non entra");
    var G = F("Giulia");
    function riga(w) { var r = w && w.document.querySelector(".sl-regole-riga"); return r && !r.hidden ? (r.querySelector(".sl-rr-testo") || r).textContent : ""; }
    if (/niente/.test(riga(G))) no("con le regole di partenza la saletta dice già «niente» («" + riga(G) + "»)");
    async function regole(spegni) {
      if (!await W.aspetta(function () { return W.clicca(P, /Regole/); }, 4000)) return no("l'host non ha «⚙️ Regole» in saletta");
      if (!await W.aspetta(function () { return P.document.querySelector("[data-sfida=ab-si]"); }, 3000)) return no("nelle regole non c'è la riga dell'Abbinamento");
      ["sm", "ab"].forEach(function (k) { var tt = P.document.querySelectorAll("[data-sfida=" + k + "-" + (spegni.indexOf(k) >= 0 ? "no" : "si") + "]"), b = tt[tt.length - 1]; if (b) b.click(); else no("manca il tasto " + k); });   // (l'ultimo foglio delle regole aperto)
      await W.dorme(150);
      if (!W.clicca(P, /Fatto/)) no("non trovo «✅ Fatto» nelle regole");
    }
    if (!await W.aspetta(function () { return W.clicca(P, /Regole/); }, 4000)) no("l'host non ha «⚙️ Regole» in saletta");
    var si = await W.aspetta(function () { return P.document.querySelector("[data-sfida=sm-si]") && P.document.querySelector("[data-sfida=ab-si]"); }, 3000);
    if (!si) no("nelle regole non ci sono le due righe «🔀 Smistamento» e «🔗 Abbinamento»");
    else {
      if (!P.document.querySelector("[data-sfida=sm-si]").classList.contains("attiva") || !P.document.querySelector("[data-sfida=ab-si]").classList.contains("attiva")) no("le due sfide non sono accese di partenza");
      if (!/Smistamento/i.test(T(P)) || !/Abbinamento/i.test(T(P))) no("nelle regole non si leggono «Smistamento» e «Abbinamento»");
    }
    W.clicca(P, /Fatto/); await W.dorme(300);
    await regole(["ab"]);
    if (!await W.aspetta(function () { return /niente Abbinamento/.test(riga(G)); }, 5000)) no("spento l'Abbinamento, nel riassunto non c'è «niente Abbinamento» («" + riga(G) + "»)");
    var r1 = riga(G).trim();
    await W.dorme(1900);   // (il tasto «⚙️ Regole» dice «✅ Fatto» per 1,6 s dopo che sono cambiate)
    await regole(["sm", "ab"]);
    if (!await W.aspetta(function () { return /niente sfide/.test(riga(G)); }, 5000)) no("spente tutte e due, nel riassunto non c'è «niente sfide» («" + riga(G) + "»)");
    var r2 = riga(G).trim();
    await X.comincia(C, P);
    var visto = false;
    await X.gioca(C, { altro: async function (v) { if (/^(sm|ab)/.test(v.passo)) visto = true; } });
    if (visto) no("con le sfide spente arriva lo stesso una sfida");
    errori();
    return "di partenza accese · «" + r1 + "» · «" + r2 + "» · partita solo di categorie";
  } });

  // ----- quiz-ab7 -----
  COPIONE.aggiungi(ID + "-ab7", { nome: "🎲 Quale sfida esce: una a caso, due nella Lunga, mai quella di prima se si può", fai: async function () {
    var note = [];
    // il piano della partita lo dice chi tiene la partita (H.sfPiano), appena comincia: si prova con le regole vere (niente __QUIZ_SMISTA)
    var nPiano = 0;
    async function piano(giri, ult, imp) {
      var pa = "Pa" + (++nPiano), gi = "Gi" + nPiano;   // (telefoni nuovi a ogni giro: chi è stato spento in partita la riprenderebbe)
      var w = await W.apriTel(pa, { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima: function (x) {
        x.__QUIZ_TEMPI = X.TEMPI; x.__QUIZ_GIRI = giri; delete x.__QUIZ_SMISTA; delete x.__QUIZ_ABBINA;
        try { if (ult) x.localStorage.setItem("sg-quiz-sfida-ult", ult); else x.localStorage.removeItem("sg-quiz-sfida-ult"); } catch (e) {}
      } });
      var C = await W.apriStanza(w, "Il Quiz");
      await W.apriTel(gi, { hash: "gioco=" + ID + "&stanza=" + C, x: 185, prima: function (x) { x.__QUIZ_TEMPI = X.TEMPI; x.__QUIZ_GIRI = giri; } });
      if (!await W.aspetta(function () { return !!idDi(C, gi); }, 8000)) no(gi + " non entra");
      if (imp) { var H0 = w.__quizH(); Object.keys(imp).forEach(function (k) { H0[k] = imp[k]; }); }
      await X.comincia(C, w);
      var p = await W.aspetta(function () { var h = w.__quizH(); return h && h.fase === "gioco" && h.sfPiano; }, 5000);
      var out = p ? w.__quizH().sfPiano.map(function (x) { return x.tipo + "@" + x.dopo; }).join(" ") : "?";
      W.spegni(gi); W.spegni(pa); await W.dorme(300);
      return out;
    }
    var a = await piano(5, "sm");
    if (a !== "ab@3") no("Normale con lo Smistamento nella partita prima: «" + a + "» (doveva essere «ab@3»)");
    var b = await piano(5, "ab");
    if (b !== "sm@3") no("Normale con l'Abbinamento nella partita prima: «" + b + "» (doveva essere «sm@3»)");
    var c = await piano(7, "sm");
    if (c !== "ab@2 sm@5") no("Lunga: «" + c + "» (doveva essere «ab@2 sm@5»)");
    var d = await piano(4, "ab", { sfSm: false });
    if (d !== "ab@2") no("Corta con solo l'Abbinamento acceso: «" + d + "» (doveva essere «ab@2»)");
    var e = await piano(7, null, { sfAb: false });
    if (e !== "sm@4") no("Lunga con solo lo Smistamento acceso: «" + e + "» (doveva essere «sm@4»)");
    var f = await piano(5, null, { sfSm: null, sfAb: null, sfide: false });
    if (f !== "") no("una regola di prima «Sfide speciali: No»: «" + f + "» (dovevano essere spente tutte e due)");
    note.push("Normale " + a + " / " + b + " · Lunga " + c + " · solo una accesa " + d + ", " + e + " · regola di prima «No»: nessuna");
    errori();
    return note.join(" · ");
  } });
})();
