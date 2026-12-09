// PROVE dello 🔀 SMISTAMENTO del Quiz (8 dic 2026, il proprietario tramite il Cervello: la sfida a sorpresa a metà partita, come in
// «Sapere è Potere»). Si caricano DOPO quiz/prove.js (ne usano gli aiuti):
//   prova.js --porta 8996 --carica quiz/prove.js,quiz/smista.js --prova quiz-sm1,quiz-sm2,quiz-sm3,quiz-sm5,quiz-sm6
// quiz-sm1 online in 3 + Dina che guarda col link + Ugo che arriva durante la sfida: lo stacco su tutti, le stesse 20 parole in un ordine
//          DIVERSO per ognuno (tra 9 e 11 per parte), sul telefono la carta giusta; Paky trascina 5 parole giuste col dito, Giulia ne fa 3
//          giuste e 2 sbagliate con le frecce, Luca 3 giuste, ricarica (riprende dalla 4ª, «✓ 3 / 20») e 2 sbagliate; Dina e Ugo vedono
//          quante parole ha fatto ognuno (Ugo «entri alla prossima categoria»); ai risultati +500, +100, +100 una volta sola nei punti,
//          «Smistatore migliore: IL PAPPONE»; vibra al massimo UNA volta a testa; Ugo entra alla categoria dopo.
// quiz-sm2 online in 3: chi tiene la partita (Paky) ricarica a metà sfida: la sfida riprende, ognuno dalla sua parola (Giulia non ricomincia),
//          i punti contati una volta; poi Paky si spegne alla categoria dopo e un amico porta avanti la partita fino alla classifica.
// quiz-sm3 🧪 la prova da solo di IL PAPPONE coi 3 Bot: i Bot smistano (tra 5 e 14 parole in 15 s, giuste più spesso che sbagliate), lui
//          con le frecce ← →; i risultati e poi la partita continua.
// quiz-sm4 ⏱️ la misura dei secondi (NON con --veloce): online in 3 col tempo vero del tema (25 s, 20 parole); col dito Paky fa una parola
//          ogni 1,2 s, Giulia ogni 2 s, Luca ogni 3 s: quante ne fanno (il proprietario: «quelli lenti non devono poter finire la categoria»).
// quiz-sm5 👥 le parole già viste: Giulia ha già visto tutte le parole del tema tranne 11 per parte; Paky ospita e pesca solo tra quelle;
//          Giulia, da ospite, si segna quelle che vede.
// quiz-sm7 🔀 le sfide nel ⚙️ (una riga per sfida dal 9 dic 2026): accese di partenza, spente tutte e due = «niente sfide» e niente sfida.
// quiz-sm6 👥 i temi: tra tutti hanno già avuto di recente tutti i temi tranne uno: esce l'unico che nessuno ha avuto; Giulia se lo segna.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no, T = A.T, X = W.PROVE_quiz;
  if (!X) throw new Error("carica prima quiz/prove.js");
  var ID = "quiz";
  X.TEMPI.smIntro = 3000; X.TEMPI.smRis = 4000; X.TEMPI.smSec = 15000;   // (la sfida delle prove: 15 s; quiz-sm4 usa il tempo vero)
  function F(n) { return W.finestra(n); }
  function idDi(C, nome) { var p = (vm(C).players || []).filter(function (x) { return x.nome === nome || (nome === "Paky" && x.nome === "IL PAPPONE"); })[0]; return p ? p.id : null; }
  function nomeDi(C, id) { var p = (vm(C).players || []).filter(function (x) { return x.id === id; })[0]; return p ? (p.nome === "IL PAPPONE" ? "Paky" : p.nome) : null; }
  function hashQ(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function temaDi(w, id) { return ((w && w.SG_QUIZ_SMISTA) || []).filter(function (t) { return t.id === id; })[0] || null; }
  function errori() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" / ")); }
  function modo(w) { var b = w && w.document.querySelector(".quiz-vsm.on"); return b ? b.getAttribute("data-m") : null; }
  function fronte(w) { return w && [].filter.call(w.document.querySelectorAll(".quiz-vsm.on .quiz-smcarta"), function (c) { return !c.classList.contains("dietro") && c.style.pointerEvents !== "none"; })[0] || null; }
  // il dito: giù sulla carta, sei passi di lato (45% della carta), su
  function trascina(w, l) {
    var c = fronte(w); if (!c) return false;
    var r = c.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, P = w.PointerEvent, dx = (l ? 1 : -1) * r.width * 0.45;
    function ev(t, xx) { c.dispatchEvent(new P(t, { pointerId: 9, bubbles: true, cancelable: true, clientX: xx, clientY: y, pointerType: "touch", isPrimary: true })); }
    ev("pointerdown", x); for (var k = 1; k <= 6; k++) ev("pointermove", x + dx * k / 6); ev("pointerup", x + dx);
    return true;
  }
  function freccia(w, l) { if (!fronte(w)) return false; w.document.dispatchEvent(new w.KeyboardEvent("keydown", { key: l ? "ArrowRight" : "ArrowLeft", bubbles: true })); return true; }
  // il lato giusto della carta davanti (dal tema nei dati del telefono e dall'ordine nella foto)
  function giusto(C, nome) {
    var w = F(nome), c = fronte(w), v = vm(C).sm, id = idDi(C, nome); if (!c || !v || !id) return null;
    var t = temaDi(w, v.tema), i = v.par[v.ord[id][c.__pos]]; return t && t.p[i] ? t.p[i][1] : null;
  }
  function parolaDi(C, nome, pos) { var v = vm(C).sm, id = idDi(C, nome), t = temaDi(F(nome), v.tema); return t.p[v.par[v.ord[id][pos]]][0]; }
  async function fai(C, nome, quante, sbagliate, comeFreccia) {
    for (var k = 0; k < quante; k++) {
      if (!await W.aspetta(function () { return giusto(C, nome) != null; }, 3000)) { no(nome + " non ha la carta davanti (" + (k + 1) + "ª)"); return; }
      var g = giusto(C, nome), l = k < quante - sbagliate ? g : 1 - g;
      (comeFreccia ? freccia : trascina)(F(nome), l);
      await W.dorme(60);
    }
  }
  // il dito fermo a metà (q = quanto della carta, verso l): torna la funzione che lascia andare (per le foto)
  function tieni(w, l, q) {
    var c = fronte(w); if (!c) return null;
    var r = c.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, P = w.PointerEvent, dx = (l ? 1 : -1) * r.width * q;
    function ev(t, xx) { c.dispatchEvent(new P(t, { pointerId: 8, bubbles: true, cancelable: true, clientX: xx, clientY: y, pointerType: "touch", isPrimary: true })); }
    ev("pointerdown", x); for (var k = 1; k <= 4; k++) ev("pointermove", x + dx * k / 4);
    return function () { ev("pointermove", x + dx * 1.8); ev("pointerup", x + dx * 1.8); };
  }
  function spiaVibra(w) { try { Object.defineProperty(w.navigator, "vibrate", { configurable: true, value: function () { w.__vib = (w.__vib || 0) + 1; return true; } }); } catch (e) {} }
  function conPrima(giri, sm, altro) { var p = X.prima(giri, sm); return function (w) { p(w); spiaVibra(w); if (altro) altro(w); }; }
  async function stanza(amici, altro) {
    var P = await W.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima: conPrima(2, 1, altro && altro.Paky) });
    var C = await W.apriStanza(P, "Il Quiz");
    for (var i = 0; i < amici.length; i++) {
      var n = amici[i];
      await W.apriTel(n, { hash: "gioco=" + ID + "&stanza=" + C, x: 185 * (i + 1), prima: conPrima(2, 1, altro && altro[n]) });
      if (!await W.aspetta(function () { return !!idDi(C, n); }, 8000)) no(n + " non entra in saletta");
    }
    return { C: C, P: P };
  }
  // X.gioca controlla che i punti siano la somma delle domande: ai risultati della sfida si aggiungono i suoi
  async function giocaSm(C, altro) {
    var saldo = {}, visti = {};
    return X.gioca(C, { saldo: saldo, altro: async function (v) {
      if (v.passo === "smRis" && v.sm && v.sm.ris && !visti[v.giro]) { visti[v.giro] = 1; v.sm.ris.righe.forEach(function (x) { saldo[x.id] = (saldo[x.id] || 0) + x.pt; }); }
      if (altro) await altro(v);
    } });
  }
  function conSec(ms, fn) { return async function () { var v0 = X.TEMPI.smSec; X.TEMPI.smSec = ms; try { return await fn(); } finally { X.TEMPI.smSec = v0; } }; }
  function punti(C) { var o = {}; (vm(C).players || []).forEach(function (p) { o[p.id] = p.punti; }); return o; }

  X.sm = { fronte: fronte, trascina: trascina, freccia: freccia, tieni: tieni, giusto: giusto, fai: fai, giocaSm: giocaSm, modo: modo, idDi: idDi };

  // ----- quiz-sm1 -----
  COPIONE.aggiungi(ID + "-sm1", { nome: "🔀 Smistamento online in 3 + chi guarda + chi arriva durante la sfida", fai: conSec(25000, async function () {
    var S = await stanza(["Giulia", "Luca"]), C = S.C, P = S.P, note = [];
    await W.apriTel("Dina", { hash: "gioco=" + ID + "&stanza=" + C + "&guarda=1", x: 555, prima: conPrima(2, 1) });
    await X.comincia(C, P);
    var fatto = {}, prima = null, vib0 = {}, ids = {};
    await giocaSm(C, async function (v) {
      if (v.passo === "smIntro" && !fatto.intro) {
        fatto.intro = 1;
        if (v.giro !== 1) no("la sfida arriva dopo la categoria " + v.giro + " (doveva essere dopo la 1ª, __QUIZ_SMISTA = 1)");
        var t = temaDi(P, v.sm && v.sm.tema); if (!t) no("nella foto non c'è un tema che conosco (" + (v.sm && v.sm.tema) + ")");
        for (var n of ["Paky", "Giulia", "Luca", "Dina"]) {
          if (!await W.aspetta(function () { return modo(F(n)) === "intro"; }, 3000)) no(n + " non vede lo stacco della sfida");
          else if (t && T(F(n)).indexOf(t.nome) < 0) no(n + " nello stacco non legge «" + t.nome + "»");
          else if (!/Sfida a sorpresa/i.test(T(F(n)))) no(n + " nello stacco non legge «Sfida a sorpresa»");
        }
        note.push("stacco: «" + (t && t.nome) + "»");
      }
      if (v.passo === "smista" && !fatto.gioco) {
        fatto.gioco = 1; prima = punti(C);
        ["Paky", "Giulia", "Luca"].forEach(function (n) { ids[n] = idDi(C, n); vib0[n] = F(n).__vib || 0; });
        var sm = v.sm, t2 = temaDi(P, sm.tema), sx = sm.par.filter(function (i) { return !t2.p[i][1]; }).length;
        if (sm.par.length !== 20) no("le parole sono " + sm.par.length + " (dovevano essere 20)");
        if (sx < 9 || sx > 11) no(sx + " parole a sinistra su 20 (dovevano essere tra 9 e 11)");
        var ord = ["Paky", "Giulia", "Luca"].map(function (n) { return (sm.ord[ids[n]] || []).join(","); });
        if (ord[0] === ord[1] || ord[1] === ord[2] || ord[0] === ord[2]) no("due persone hanno lo stesso ordine delle parole");
        if (ord.some(function (o) { return o.split(",").slice().sort().join() !== ord[0].split(",").slice().sort().join(); })) no("non hanno tutti le stesse parole");
        for (var n2 of ["Paky", "Giulia", "Luca"]) {
          if (!await W.aspetta(function () { return !!fronte(F(n2)); }, 3000)) { no(n2 + " non ha la carta davanti"); continue; }
          var at = parolaDi(C, n2, 0), vista = (fronte(F(n2)).querySelector(".w") || {}).textContent;
          if (vista !== at) no(n2 + " vede «" + vista + "» ma la sua 1ª parola è «" + at + "»");
        }
        for (var n3 of ["Dina"]) if (modo(F(n3)) !== "guarda") no(n3 + " (guarda col link) non vede la sfida da fuori (" + modo(F(n3)) + ")");
        // Ugo arriva durante la sfida
        await W.apriTel("Ugo", { hash: "gioco=" + ID + "&stanza=" + C, x: 740, prima: conPrima(2, 1) });
        await fai(C, "Paky", 5, 0);
        await fai(C, "Giulia", 5, 2, true);
        await fai(C, "Luca", 3, 0);
        if (!await W.aspetta(function () { var r = (vm(C).sm || {}).r || {}; return /^[01]{3}/.test(String(r[ids.Luca] || "").replace(/\./g, "").padEnd(3, ".")) && String(r[ids.Luca]).replace(/\./g, "").length === 3; }, 4000)) no("chi tiene la partita non ha le 3 parole di Luca");
        await W.ricarica("Luca", { hash: "gioco=" + ID + "&stanza=" + C, prima: conPrima(2, 1) });
        if (!await W.aspetta(function () { return !!fronte(F("Luca")); }, 8000)) no("Luca dopo la ricarica non ritrova la sfida");
        else {
          var c4 = fronte(F("Luca")), at4 = parolaDi(C, "Luca", 3);
          if (c4.__pos !== 3 || (c4.querySelector(".w") || {}).textContent !== at4) no("Luca dopo la ricarica non riparte dalla 4ª parola («" + (c4.querySelector(".w") || {}).textContent + "», doveva essere «" + at4 + "»)");
          if (!/3 \/ 20/.test(T(F("Luca")))) no("Luca dopo la ricarica non legge «✓ 3 / 20»");
          vib0.Luca = F("Luca").__vib || 0;
        }
        await fai(C, "Luca", 2, 2);
        var Ugo = F("Ugo");
        if (!await W.aspetta(function () { return modo(F("Ugo")) === "guarda"; }, 6000)) no("Ugo, arrivato durante la sfida, non la guarda (" + modo(F("Ugo")) + ")");
        else if (!/prossima categoria/.test(T(Ugo))) no("Ugo non legge che entra alla prossima categoria");
        if (!await W.aspetta(function () { return /5\/20/.test(T(F("Dina"))); }, 4000)) no("Dina non vede quante parole ha fatto Paky («5/20»)");
        if (/smcarta/.test(F("Dina").document.querySelector(".quiz-vsm.on") ? F("Dina").document.querySelector(".quiz-vsm.on").innerHTML : "") && fronte(F("Dina"))) no("Dina (guarda) ha una carta da trascinare");
        note.push("ordini diversi, Luca ricarica e riparte dalla 4ª");
      }
      if (v.passo === "smRis" && !fatto.ris) {
        fatto.ris = 1;
        var R = v.sm.ris || { righe: [] }, att = { Paky: [5, 5, 500], Giulia: [3, 5, 100], Luca: [3, 5, 100] };
        Object.keys(att).forEach(function (n) {
          var x = R.righe.filter(function (r) { return r.id === ids[n]; })[0], a = att[n];
          if (!x) return no(n + " non è nei risultati della sfida");
          if (x.g !== a[0] || x.f !== a[1] || x.pt !== a[2]) no(n + ": " + x.g + " giuste su " + x.f + " = " + x.pt + " (doveva essere " + a[0] + " su " + a[1] + " = " + a[2] + ")");
          var d = punti(C)[ids[n]] - prima[ids[n]]; if (d !== a[2]) no("i punti di " + n + " cambiano di " + d + " (dovevano cambiare di " + a[2] + ")");
        });
        if (R.top !== ids.Paky) no("«Smistatore migliore» non è IL PAPPONE");
        for (var n4 of ["Paky", "Giulia", "Luca", "Dina"]) {
          if (!await W.aspetta(function () { return modo(F(n4)) === "ris"; }, 3000)) no(n4 + " non vede i risultati della sfida");
          else if (!/Smistatore migliore/.test(T(F(n4)))) no(n4 + " non legge «Smistatore migliore»");
        }
        ["Paky", "Giulia", "Luca"].forEach(function (n) { var d = (F(n).__vib || 0) - vib0[n]; if (d > 1) no(n + " ha vibrato " + d + " volte durante la sfida (al massimo una)"); });
        note.push("risultati +500 / +100 / +100");
      }
    });
    if (!fatto.ris) no("la sfida non è arrivata ai risultati");
    if (!(vm(C).players || []).some(function (p) { return p.nome === "Ugo"; })) no("Ugo non è entrato alla categoria dopo la sfida");
    errori();
    return note.join(" · ");
  }) });

  // ----- quiz-sm2 -----
  COPIONE.aggiungi(ID + "-sm2", { nome: "🔀 Smistamento: chi tiene la partita ricarica a metà sfida, poi si spegne", fai: conSec(25000, async function () {
    var S = await stanza(["Giulia", "Luca"]), C = S.C, P = S.P, note = [], fatto = {}, prima = null, ids = {};
    await X.comincia(C, P);
    await giocaSm(C, async function (v) {
      if (v.passo === "smista" && !fatto.gioco) {
        fatto.gioco = 1; prima = punti(C); ["Paky", "Giulia", "Luca"].forEach(function (n) { ids[n] = idDi(C, n); });
        await fai(C, "Paky", 3, 0);
        await fai(C, "Giulia", 4, 1);
        await W.dorme(700);
        var s0 = (W.statoStanza(C) || {})._s;
        fatto.ric = 1;
        await W.ricarica("Paky");
        if (!await W.aspetta(function () { var s = W.statoStanza(C) || {}; return s._s && s._s !== s0 && vm(C).passo === "smista"; }, 25000)) { no("dopo la ricarica di chi tiene la partita la sfida non riprende (" + vm(C).passo + ")"); return; }
        if (!await W.aspetta(function () { return !!fronte(F("Giulia")) && !!fronte(F("Paky")); }, 6000)) no("dopo la ripresa Giulia o Paky non hanno la carta");
        else {
          if (fronte(F("Giulia")).__pos !== 4) no("dopo la ripresa Giulia è alla parola " + (fronte(F("Giulia")).__pos + 1) + " (doveva essere la 5ª)");
          if (fronte(F("Paky")).__pos !== 3) no("dopo la ripresa Paky è alla parola " + (fronte(F("Paky")).__pos + 1) + " (doveva essere la 4ª)");
        }
        await fai(C, "Paky", 2, 0);
        await fai(C, "Luca", 2, 1);
        note.push("ripresa a metà sfida: ognuno dalla sua parola");
      }
      if (v.passo === "smRis" && !fatto.ris) {
        fatto.ris = 1;
        var R = v.sm.ris || { righe: [] }, att = { Paky: [5, 5, 500], Giulia: [3, 4, 200], Luca: [1, 2, 0] };
        Object.keys(att).forEach(function (n) {
          var x = R.righe.filter(function (r) { return r.id === ids[n]; })[0], a = att[n];
          if (!x) return no(n + " non è nei risultati");
          if (x.g !== a[0] || x.f !== a[1] || x.pt !== a[2]) no(n + ": " + x.g + " su " + x.f + " = " + x.pt + " (doveva essere " + a.join("/") + ")");
          var d = punti(C)[ids[n]] - prima[ids[n]]; if (d !== a[2]) no("i punti di " + n + " cambiano di " + d + " (dovevano cambiare di " + a[2] + ")");
        });
        note.push("punti contati una volta");
      }
      if (v.passo === "voto" && v.giro === 2 && fatto.ris && !fatto.spento) {
        fatto.spento = 1; await W.dorme(500); W.spegni("Paky");
        if (!await W.aspetta(function () { var x = vm(C); return x.tiene && x.tiene !== "host" && x.fase === "gioco"; }, 45000)) no("l'host si è spento e nessuno porta avanti la partita");
        else note.push("poi la tiene " + nomeDi(C, vm(C).tiene));
      }
    });
    if (!fatto.ris) no("la sfida non è arrivata ai risultati");
    errori();
    return note.join(" · ");
  }) });

  // ----- quiz-sm3 -----
  COPIONE.aggiungi(ID + "-sm3", { nome: "🔀 Smistamento nella prova da solo coi Bot", fai: async function () {
    var TS = Object.assign({}, X.TEMPI, { voto: 2500, arg: 1500, arg1: 700, fermo: 1500, scende: 3000, poteri: 2500, ris: 1500, ris3: 600 });
    var w = await W.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima: function (x) { x.__QUIZ_TEMPI = TS; x.__QUIZ_GIRI = 2; x.__QUIZ_SMISTA = 1; spiaVibra(x); } });
    var tess = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll(".tessera"), function (t) { return (t.querySelector("h2") || {}).textContent === "Il Quiz"; }); }, 6000);
    if (!tess) no("niente tessera del Quiz"); tess.click();
    if (!await W.aspetta(function () { return W.clicca(w, /Prova da solo/, ".modo-grande"); }, 8000)) no("niente «Prova da solo»");
    function H() { return w.__quizH && w.__quizH(); }
    if (!await W.aspetta(function () { return H() && H().passo === "smista"; }, 90000)) no("la sfida non arriva (passo " + (H() && H().passo) + ")");
    var h = H(), t = temaDi(w, h.sm.tema), mio = h.players[0].id;
    for (var k = 0; k < 6; k++) {
      if (!await W.aspetta(function () { return !!fronte(w); }, 3000)) { no("non ho la carta davanti"); break; }
      var c = fronte(w), g = t.p[h.sm.par[h.sm.ord[mio][c.__pos]]][1];
      freccia(w, g); await W.dorme(250);
    }
    if (!await W.aspetta(function () { return H().passo === "smRis"; }, 20000)) no("la sfida non finisce");
    var R = H().sm.ris, righe = R.righe.map(function (x) { var p = H().players.filter(function (q) { return q.id === x.id; })[0]; return (p.bot ? "🤖 " : "") + p.nome + " " + x.g + "/" + x.f + " " + (x.pt > 0 ? "+" : "") + x.pt; });
    var io = R.righe.filter(function (x) { return x.id === mio; })[0];
    if (!io || io.f !== 6 || io.g !== 6) no("le mie 6 parole con le frecce non sono 6 giuste (" + JSON.stringify(io) + ")");
    R.righe.forEach(function (x) {
      var p = H().players.filter(function (q) { return q.id === x.id; })[0]; if (!p.bot) return;
      if (x.f < 5 || x.f > 14) no("il Bot " + p.nome + " ha smistato " + x.f + " parole in 15 s (dovevano essere tra 5 e 14)");
      if (x.g < x.f / 2) no("il Bot " + p.nome + " ne ha sbagliate più di metà (" + x.g + " su " + x.f + ")");
    });
    if (!await W.aspetta(function () { return modo(w) === "ris" && /Smistatore|giuste su/.test(T(w)); }, 3000)) no("non vedo i risultati della sfida");
    if (!await W.aspetta(function () { return H().passo === "voto" && H().giro === 2; }, 15000)) no("dopo la sfida la partita non continua");
    errori();
    return "tema «" + t.nome + "» · " + righe.join(" · ");
  } });

  // ----- quiz-sm4 (NON con --veloce) -----
  COPIONE.aggiungi(ID + "-sm4", { nome: "⏱️ Smistamento: quante parole si fanno nel tempo vero a 1,2, 2 e 3 secondi a parola", fai: conSec(0, async function () {
    var TEMA = W.__smTemaProva || "calcant";
    var S = await stanza(["Giulia", "Luca"], { Paky: function (w) { w.__quizSmTema = TEMA; } }), C = S.C, P = S.P, fatto = {}, conti = {}, sec = 0, ids = {};
    await X.comincia(C, P);
    var ritmi = { Paky: 1200, Giulia: 2000, Luca: 3000 };
    await giocaSm(C, async function (v) {
      if (v.passo === "smRis" && !fatto.ris) { fatto.ris = 1; (v.sm.ris.righe || []).forEach(function (x) { Object.keys(ids).forEach(function (n) { if (ids[n] === x.id) conti[n + "H"] = x.f; }); }); }
      if (v.passo !== "smista" || fatto.gioco) return;
      fatto.gioco = 1; sec = v.sm.sec; Object.keys(ritmi).forEach(function (n) { ids[n] = idDi(C, n); });
      await W.aspetta(function () { return Object.keys(ritmi).every(function (n) { return !!fronte(F(n)); }); }, 3000);
      await Promise.all(Object.keys(ritmi).map(async function (n) {
        var t0 = performance.now(), k = 0;
        for (;;) {
          await W.dorme(Math.max(0, t0 + (k + 1) * ritmi[n] - performance.now()));
          if (vm(C).passo !== "smista" || !fronte(F(n))) break;
          var g = giusto(C, n); if (g == null) break;
          trascina(F(n), g); k++;
        }
        conti[n] = k;
      }));
    });
    if (conti.LucaH > 15) no("chi fa una parola ogni 3 secondi ne ha fatte " + conti.LucaH + ": troppe");
    if (conti.PakyH < 18) no("chi fa una parola ogni 1,2 secondi ne ha fatte solo " + conti.PakyH);
    errori();
    return "tema «" + TEMA + "», " + sec + " s, 20 parole · contate da chi tiene la partita: a 1,2 s " + conti.PakyH + ", a 2 s " + conti.GiuliaH + ", a 3 s " + conti.LucaH;
  }) });

  // ----- quiz-sm5 -----
  COPIONE.aggiungi(ID + "-sm5", { nome: "👥 Smistamento: le parole già viste da Giulia non escono", fai: async function () {
    var TEMA = "calcant", lasciati = {}, mG = null;
    ["Paky", "Giulia", "Luca"].forEach(function (n) { var m = W.BR.mem[n]; if (m) { delete m.l["sg-quiz-smista-viste"]; delete m.l["sg-quiz-smista-temi"]; } });
    var S = await stanza(["Giulia", "Luca"], { Paky: function (w) { w.__quizSmTema = TEMA; } }), C = S.C, P = S.P;
    // Giulia esce e rientra con la memoria: tutte le parole del tema tranne 11 per parte
    var t = temaDi(P, TEMA); if (!t) no("niente tema " + TEMA);
    var sx = t.p.filter(function (x) { return !x[1]; }), dx = t.p.filter(function (x) { return x[1]; });
    function scegli(l) { return l.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 11); }
    scegli(sx).concat(scegli(dx)).forEach(function (x) { lasciati[x[0]] = 1; });
    var viste = t.p.filter(function (x) { return !lasciati[x[0]]; }).map(function (x) { return hashQ(TEMA + "|" + x[0]); });
    W.spegni("Giulia"); await W.dorme(300);
    mG = W.BR.mem.Giulia || (W.BR.mem.Giulia = { l: { "sg-sala-sempre": "0" }, s: {} });
    mG.l["sg-quiz-smista-viste"] = JSON.stringify(viste);
    await W.apriTel("Giulia", { hash: "gioco=" + ID + "&stanza=" + C, x: 185, prima: conPrima(2, 1) });
    if (!await W.aspetta(function () { return !!idDi(C, "Giulia"); }, 8000)) no("Giulia non rientra");
    await X.comincia(C, P);
    var fatto = {}, pescate = [];
    await giocaSm(C, async function (v) {
      if (v.passo === "smista" && !fatto.g) {
        fatto.g = 1;
        if (v.sm.tema !== TEMA) no("il tema non è quello forzato");
        pescate = v.sm.par.map(function (i) { return t.p[i][0]; });
        var viste2 = pescate.filter(function (w) { return !lasciati[w]; });
        if (viste2.length) no("Paky pesca parole già viste da Giulia: " + viste2.slice(0, 4).join(", "));
        await fai(C, "Giulia", 2, 0);
      }
    });
    var mem = []; try { mem = JSON.parse(W.BR.mem.Giulia.l["sg-quiz-smista-viste"] || "[]"); } catch (e) {}
    var sue = pescate.filter(function (w) { return mem.indexOf(hashQ(TEMA + "|" + w)) >= 0; });
    if (sue.length < 2) no("Giulia da ospite non si è segnata le parole che ha visto (" + sue.length + ")");
    errori();
    return "tema " + TEMA + ": " + t.p.length + " parole, Giulia ne aveva viste " + viste.length + " · Paky ha pescato 20 tutte tra le 22 mai viste · Giulia se ne è segnate " + sue.length;
  } });

  // ----- quiz-sm6 -----
  COPIONE.aggiungi(ID + "-sm6", { nome: "👥 Smistamento: esce il tema che nessuno ha avuto di recente", fai: async function () {
    ["Paky", "Giulia", "Luca"].forEach(function (n) { var m = W.BR.mem[n]; if (m) { delete m.l["sg-quiz-smista-viste"]; delete m.l["sg-quiz-smista-temi"]; } });
    var S = await stanza(["Giulia", "Luca"]), C = S.C, P = S.P;
    var tutti = (P.SG_QUIZ_SMISTA || []).map(function (t) { return t.id; });
    if (tutti.length < 4) no("solo " + tutti.length + " temi");
    var resta = tutti[Math.floor(Math.random() * tutti.length)], altri = tutti.filter(function (x) { return x !== resta; });
    // Paky ha avuto gli ultimi 3, Giulia e Luca gli altri (ognuno manda i suoi ultimi 3)
    P.localStorage.setItem("sg-quiz-smista-temi", JSON.stringify(altri.slice(0, 3)));
    for (var n of ["Giulia", "Luca"]) {
      var parte = n === "Giulia" ? altri.slice(3, 6) : altri.slice(6);
      W.spegni(n); await W.dorme(300);
      var m = W.BR.mem[n] || (W.BR.mem[n] = { l: { "sg-sala-sempre": "0" }, s: {} }); m.l["sg-quiz-smista-temi"] = JSON.stringify(parte);
      await W.apriTel(n, { hash: "gioco=" + ID + "&stanza=" + C, x: n === "Giulia" ? 185 : 370, prima: conPrima(2, 1) });
      if (!await W.aspetta(function () { return !!idDi(C, n); }, 8000)) no(n + " non rientra");
    }
    await X.comincia(C, P);
    var fatto = {}, uscito = null;
    await giocaSm(C, async function (v) { if (v.passo === "smIntro" && !fatto.i) { fatto.i = 1; uscito = v.sm.tema; } });
    if (uscito !== resta) no("è uscito il tema «" + uscito + "», ma l'unico che nessuno aveva avuto era «" + resta + "»");
    var mG = []; try { mG = JSON.parse(W.BR.mem.Giulia.l["sg-quiz-smista-temi"] || "[]"); } catch (e) {}
    if (mG[mG.length - 1] !== resta) no("Giulia non si è segnata il tema della sfida");
    errori();
    return tutti.length + " temi, " + (tutti.length - 1) + " avuti di recente da qualcuno: esce «" + uscito + "»";
  } });

  // ----- quiz-sm7 -----
  COPIONE.aggiungi(ID + "-sm7", { nome: "🔀 Sfide speciali: accese di partenza, spente nel ⚙️ = solo le categorie", fai: async function () {
    var S = await stanza(["Giulia"]), C = S.C, P = S.P, G = F("Giulia");
    function riga(w) { var r = w && w.document.querySelector(".sl-regole-riga"); return r && !r.hidden ? (r.querySelector(".sl-rr-testo") || r).textContent : ""; }
    if (/sfide/.test(riga(G))) no("con le regole di partenza la saletta parla già di sfide («" + riga(G) + "»)");
    if (!await W.aspetta(function () { return W.clicca(P, /Regole/); }, 4000)) no("l'host non ha «⚙️ Regole» in saletta");
    var si = await W.aspetta(function () { return P.document.querySelector("[data-sfida=sm-si]"); }, 3000);   // (9 dic 2026: una riga per sfida)
    if (!si) no("nelle regole non c'è «🔀 Smistamento»");
    if (!si.classList.contains("attiva")) no("le sfide speciali non sono accese di partenza");
    if (!/Smistamento/i.test(T(P))) no("nelle regole non si legge «🔀 Smistamento»");
    P.document.querySelector("[data-sfida=sm-no]").click(); P.document.querySelector("[data-sfida=ab-no]").click(); await W.dorme(150);
    if (!W.clicca(P, /Fatto/)) no("non trovo «✅ Fatto» nelle regole");
    if (!await W.aspetta(function () { return /niente sfide/.test(riga(G)); }, 5000)) no("nel riassunto della saletta di Giulia non c'è «niente sfide» («" + riga(G) + "»)");
    var rr = riga(G).trim();
    await X.comincia(C, P);
    var visto = false;
    await giocaSm(C, async function (v) { if (/^sm/.test(v.passo)) visto = true; });
    if (visto) no("con le sfide spente lo Smistamento arriva lo stesso");
    errori();
    return "di partenza accese · spente nel ⚙️: «" + rr + "» · la partita solo di categorie fino alla classifica";
  } });
})();
