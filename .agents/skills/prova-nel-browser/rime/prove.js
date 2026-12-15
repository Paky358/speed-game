// PROVE di «🎤 Rime a ritmo» (id rime) — 14 dic 2026. Solo sullo stesso telefono (niente online).
//   (la cartella del progetto servita da un server statico sulla porta 8994, poi)
//   "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8994 --carica rime/prove.js --prova rime-b3,rime-t8
// MAI con --veloce: qui si misura il tempo (la pallina sull'orologio dell'audio).
// Sul computer di prova l'audio è muto e fermo (blocchetto in index.html): l'orologio si fa andare col resume vero
// (AudioContext.prototype.resume), i suoni restano spenti. Così si misura senza disturbare nessuno.
// rime-b3  dalla tessera alla fine in 3 (base Difficile, 8 barre; l'anteprima delle prime 4 parole e «🔀 Altre parole»): «▶ Via», il cambio di turno col nome in grande, il riepilogo
//          (durata, 8 barre, 4 rime, le parole), «↻ Rifai» e «🏁 Fine».
// rime-t8  8 barre: a ogni colpo la pallina è sul rettangolo giusto della riga giusta (scarto ≤ 40 ms), i colpi dell'audio
//          esattamente a T0 + n × colpo.
// rime-t64 64 barre con la base vera più veloce (⚡ Sprint, in file, 87 rimbalzi; ~3 min): come t8, e alla fine nessuno sfasamento (le ultime barre come le prime).
//          t8 e t64 vanno con le basi in FILE: il file deve arrivare, il primo colpo trovato dal segno (0,2 s + il ritardo del decodificatore) e il giro lungo giusto.
// rime-l   le parole lunghe (13 lettere) a 360x640: «Le vostre parole» con coppie lunghe, nessuna parola tagliata, tutto dentro lo schermo.
// rime-v   «✍️ Le vostre parole»: si aggiungono, restano dopo aver ricaricato la pagina, si cancellano con ✕; una coppia doppia no.
// rime-p   pausa e uscita: ⏸ ferma l'orologio e la pallina, ▶ Riprendi riparte; ‹ chiede «Uscire dalla partita?» ed esce, la base tace.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T;
  var ID = "rime", NOME = "Rime a ritmo";
  var PAPPONE = { nome: "IL PAPPONE", uid: "finto-il-pappone" };
  var X = W["PROVE_" + ID] = {};
  function tessera(w) { return [].find.call(w.document.querySelectorAll(".tessera"), function (t) { return (t.querySelector("h2") || {}).textContent === NOME; }) || null; }
  function scena(w) { return w && w.document.querySelector("." + ID + "-scena"); }
  function errori() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" / ")); }
  function chip(w, re) { return [].find.call(w.document.querySelectorAll(".modo-chip"), function (b) { return re.test(b.textContent.trim()) && b.offsetParent; }); }

  // dalla tessera alla schermata del gioco: o = { nomi, base: /Veloce/, barre: 8, cat: /Calcio/, turno: /2 barre/, prima(P) }
  X.entra = async function (o) {
    o = o || {};
    var P = W.finestra("Paky") || await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    var tess = await W.aspetta(function () { return tessera(P); }, 8000);
    if (!tess) no("IL PAPPONE non trova la tessera di «" + NOME + "»"); tess.click();
    var bm = await W.aspetta(function () { return P.document.querySelector(".sala-riga input") || [].find.call(P.document.querySelectorAll("button"), function (b) { return /Su questo telefono/.test(b.textContent) && b.offsetParent; }); }, 6000);
    if (!bm) no("non c'è «Su questo telefono» («" + T(P).slice(0, 140) + "»)"); if (bm.tagName === "BUTTON") bm.click();
    var nomi = o.nomi || ["Paky"];
    if (!await W.aspetta(function () { return P.document.querySelector(".sala-riga input"); }, 5000)) no("non si scrivono i nomi di chi gioca");
    while (P.document.querySelectorAll(".sala-riga input").length < nomi.length) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
    [].forEach.call(P.document.querySelectorAll(".sala-riga input"), function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    await W.dorme(300);
    [["base", o.base], ["barre", o.barre ? new RegExp("^" + o.barre + "$") : null], ["cat", o.cat], ["turno", o.turno]].forEach(function (x) {
      if (!x[1]) return; var b = chip(P, x[1]); if (!b) no("non trovo la scelta " + x[0] + " " + x[1]); b.click();
    });
    if (o.prima) await o.prima(P);
    for (var k = 0; k < 8 && !scena(P); k++) {
      await W.dorme(300);
      var b = [].find.call(P.document.querySelectorAll(".schermata .piede button"), function (x) { return /Avanti|Comincia|Gioca|Inizia|▶/.test(x.textContent) && !x.disabled && x.offsetParent; });
      if (b) b.click();
    }
    if (!await W.aspetta(function () { return scena(P); }, 5000)) no("la partita non parte («" + T(P).slice(0, 160) + "»)");
    return P;
  };
  // «▶ Via» e l'orologio dell'audio che va (sul computer di prova è fermo apposta: resume vero, suoni sempre spenti)
  X.via = async function (P) {
    var v = await W.aspetta(function () { var b = P.document.querySelector(".rime-via"); return b && b.offsetParent && !b.disabled ? b : null; }, 5000);
    if (!v || !/Via/.test(v.textContent)) no("non c'è «▶ Via»");
    v.click();
    if (!await W.aspetta(function () { return P.__rime && P.__rime.ctx; }, 3000)) no("dopo «Via» la partita non parte");
    await P.AudioContext.prototype.resume.call(P.__rime.ctx);
    if (!await W.aspetta(function () { return P.__rime.ctx.state === "running"; }, 3000)) no("l'orologio dell'audio non parte (" + P.__rime.ctx.state + ")");
    return P.__rime;
  };
  // la sonda: al primo fotogramma dopo ogni colpo n, dov'è la pallina rispetto al rettangolo del colpo (riga n/4, cella n%4)
  X.sonda = function (P) {
    var log = [], ultimo = -1, fermo = false, fuori = [];
    function f() {
      if (fermo) return;
      var r = P.__rime;
      if (r && r.stato() === "gioco" && r.M) {
        var ora = r.ora(), bf = (ora - r.M.T0) / r.M.spb, n = Math.floor(bf), tot = 4 * ((r.attesa || 1) + r.barre);
        // a ogni fotogramma la pallina sta dentro la fascia della riga accesa (mai disegnata sulla riga sopra)
        var mi = r.mis && r.mis(), pb = r.palla.getBoundingClientRect(), vt = r.vista.getBoundingClientRect().top;
        if (mi && bf >= 0 && bf < tot) { var su = vt + mi.fuoco - pb.top, giu = pb.bottom - (vt + mi.fuoco + mi.rh); if (su > 1 || giu > 1) fuori.push(Math.floor(bf) + ":" + Math.round(Math.max(su, giu))); }
        if (n > ultimo && n >= 0 && n < tot) {
          ultimo = n;
          var pr = r.palla.getBoundingClientRect(), riga = r.righe[Math.floor(n / 4)], c = riga._celle[n % 4].getBoundingClientRect();
          var cx = r.righe[1]._celle.map(function (x) { var q = x.getBoundingClientRect(); return q.left + q.width / 2; });
          var v0 = r.vista.getBoundingClientRect().left, X = cx.map(function (q) { return q - v0; });
          var px = pr.left + pr.width / 2 - v0, dx = px - X[n % 4];
          // l'istante che la pallina disegnata rappresenta: sul salto che finisce al colpo n o su quello che parte da lì
          // (dalla x: tra il rettangolo a e il b la pallina va dritta col tempo), confrontato con l'orologio dell'audio
          var sf = 9, tStima = null;
          [n - 1, n].forEach(function (m) {
            if (m < 0) return;
            var A = X[m % 4], B = X[(m + 1) % 4], q = B === A ? 0 : (px - A) / (B - A);
            if (q < -0.05 || q > 1.05) return;
            var t = m + Math.max(0, Math.min(1, q)), e = Math.abs(t - bf) * r.M.spb;
            if (e < sf) { sf = e; tStima = t; }
          });
          log.push({ n: n, dt: ora - (r.M.T0 + n * r.M.spb), dx: dx, sfasa: sf * 1000, tStima: tStima, bfS: bf, bfG: r.bf, ora: riga.classList.contains("ora"), centro: (pr.top + pr.height / 2) - (c.top + c.height / 2) });
        }
      }
      P.requestAnimationFrame(f);
    }
    P.requestAnimationFrame(f);
    return { log: log, fuori: fuori, ferma: function () { fermo = true; } };
  };
  // il giudizio della sonda: tutti i colpi visti, la pallina sul rettangolo giusto entro 40 ms, la riga giusta accesa, i colpi dell'audio senza sfasamento
  X.giudica = function (P, S, barre) {
    var r = P.__rime, A4 = 4 * (r.attesa || 1), L = S.log, tot = A4 + 4 * barre, peggio = 0, ritardo = 0, peggioN = -1, mancano = 0, righeNo = [], alti = [];
    var visti = {}; L.forEach(function (x) { visti[x.n] = x; });
    for (var n = 0; n < tot; n++) {
      var x = visti[n];
      if (!x) { mancano++; continue; }
      var e = x.sfasa;   // la pallina disegnata rispetto all'orologio dell'audio in quel fotogramma
      if (e > peggio) { peggio = e; peggioN = n; W.__rimePeggio = x; }
      ritardo = Math.max(ritardo, Math.abs(x.dt) * 1000);   // (quanto tardi arriva il fotogramma dopo il colpo: solo detto)
      if (!x.ora && n % 4 !== 3) righeNo.push(n);
      if (Math.abs(x.centro) > 10) alti.push(n + ":" + Math.round(x.centro));
    }
    if (S.fuori.length) no("la pallina esce dalla riga accesa: " + S.fuori.slice(0, 6).join(", ") + " (" + S.fuori.length + " fotogrammi)");
    if (mancano > tot * 0.03) no("la sonda non ha visto " + mancano + " colpi su " + tot);
    if (peggio > 40 || ritardo > 80) no("la pallina è fuori tempo di " + Math.round(peggio) + " ms al colpo " + peggioN + " (fotogramma in ritardo fino a " + Math.round(ritardo) + " ms) " + JSON.stringify(W.__rimePeggio));
    if (righeNo.length) no("al colpo la riga accesa non è quella giusta: " + righeNo.slice(0, 6).join(", "));
    if (alti.length) no("la pallina non atterra al centro del rettangolo: " + alti.slice(0, 6).join(", "));
    // l'audio: ogni colpo esattamente a T0 + n × colpo
    var M = r.M, sf = 0; M.colpi.forEach(function (t, k) { sf = Math.max(sf, Math.abs(t - (M.T0 + k * M.spb))); });
    if (M.colpi.length < tot) no("l'audio ha suonato " + M.colpi.length + " colpi su " + tot);
    if (sf > 0.001) no("i colpi dell'audio sono sfasati di " + Math.round(sf * 1000) + " ms");
    // prime barre e ultime barre: stesso scarto (niente deriva)
    function media(a) { return a.length ? a.reduce(function (s, x) { return s + x.sfasa; }, 0) / a.length : 0; }
    var pri = L.filter(function (x) { return x.n < A4 + 16; }), ult = L.filter(function (x) { return x.n >= tot - 16; });
    return { ritardo: Math.round(ritardo), peggio: Math.round(peggio), mancano: mancano, inizio: Math.round(media(pri)), fine: Math.round(media(ult)), colpi: M.colpi.length };
  };
  X.aspettaFine = async function (P, ms) {
    if (!await W.aspetta(function () { return /Fatto!/.test(T(P)) && P.document.querySelector(".rime-numeri"); }, ms)) no("la partita non arriva al riepilogo («" + T(P).slice(0, 160) + "»)");
  };

  COPIONE.aggiungi(ID + "-b3", { nome: NOME + ": in 3 sullo stesso telefono, dalla tessera al riepilogo", fai: async function () {
    var nomi = ["Paky", "Giulia", "Luca"];
    var ante1 = "", ante2 = "";
    var P = await X.entra({ nomi: nomi, base: /Difficile/, barre: 8, turno: /^2 barre$/, prima: async function (P) {
      function leggiA() { return [].map.call(P.document.querySelectorAll(".rime-ante-p"), function (x) { return x.textContent; }).join(","); }
      ante1 = leggiA();
      for (var k = 0; k < 4 && (!ante2 || ante2 === ante1); k++) { W.clicca(P, /Altre parole/); await W.dorme(120); ante2 = leggiA(); }
      if (!/90 volte al minuto/.test(T(P))) no("la base non dice quante volte al minuto salta la pallina");
    } });
    if (ante1.split(",").length !== 4) no("l'anteprima non ha 4 parole («" + ante1 + "»)");
    if (ante2 === ante1) no("«🔀 Altre parole» non cambia le parole");
    var tx = T(P); if (!/Comincia Paky/.test(tx)) no("il velo d'inizio non dice chi comincia («" + tx.slice(0, 120) + "»)");
    if (P.document.querySelectorAll(".rime-riga").length !== 10) no("le righe non sono 2 d'attesa + 8 (" + P.document.querySelectorAll(".rime-riga").length + ")");
    var rr = P.document.querySelectorAll(".rime-riga");
    if (!rr[0].classList.contains("rime-attesa") || !/pronti/.test(rr[0].textContent) || !rr[1].classList.contains("rime-conto") || rr[1].textContent !== "4321" || rr[2].querySelector(".rime-parola>span") === null) no("le due barre d'attesa non sono «pronti» e poi 4 3 2 1 («" + rr[0].textContent + "», «" + rr[1].textContent + "»)");
    var tag = [].map.call(P.document.querySelectorAll(".rime-tag"), function (x) { return x.textContent; }).join(",");
    if (tag !== "🎤 Paky,🎤 Giulia,🎤 Luca,🎤 Paky") no("i nomi sulle righe dei turni non tornano: " + tag);
    var r = await X.via(P);
    if (r.parole.slice(0, 4).join(",") !== ante2) no("le prime 4 parole della partita (" + r.parole.slice(0, 4).join(",") + ") non sono quelle dell'anteprima (" + ante2 + ")");
    // il nome in grande un colpo prima del cambio: la barra 3 (Giulia) comincia al colpo 8 + 2×4 = 16 (2 barre d'attesa da 4 colpi)
    var visto = "";
    await W.aspetta(function () { var b = P.document.querySelector(".rime-banner.su"); if (b && /Giulia/.test(b.textContent)) visto = String(((r.ora() - r.M.T0) / r.M.spb).toFixed(2)); return !!visto; }, 15000);
    if (!visto) no("il nome di Giulia in grande non compare al cambio di turno");
    if (+visto < 14.9 || +visto > 15.3) no("il nome di Giulia compare al colpo " + visto + " (deve essere un colpo prima, al 15)");
    await X.aspettaFine(P, 30000);
    var t2 = T(P);
    if (!/\b8\b[\s\S]*barre/.test(t2) || !/\b4\b[\s\S]*rime/.test(t2)) no("il riepilogo non dice 8 barre e 4 rime («" + t2.slice(0, 200) + "»)");
    if (P.document.querySelectorAll(".rime-coppia").length !== 4) no("il riepilogo non ha le 4 coppie di parole");
    if (!/Paky 4 · Giulia 2 · Luca 2/.test(t2)) no("il riepilogo non dice le barre di ognuno («" + t2.slice(0, 200) + "»)");
    var parole = r.parole.slice();
    if (!W.clicca(P, /Rifai/)) no("non c'è «↻ Rifai»");
    if (!await W.aspetta(function () { return scena(P) && P.document.querySelector(".rime-via"); }, 5000)) no("«Rifai» non riparte");
    var es = P.document.querySelector("button[aria-label=Esci]"); if (!es) no("non c'è ‹"); es.click();
    await W.dorme(400);
    if (scena(P)) no("‹ prima del «Via» non esce");
    errori();
    return "anteprima " + ante2 + " = le prime 4 della partita · in 3, banner di Giulia al colpo " + visto + " · riepilogo con 8 barre e 4 rime (" + parole.slice(0, 4).join(", ") + "…) · Rifai, uscita";
  } });

  async function tempo(barre, base) {
    var P = await X.entra({ base: base, barre: barre, cat: /po' di tutto/ });
    await W.dorme(500);
    var r = await X.via(P), S = X.sonda(P), fi = "";
    var bb = (P.SGRimeBasi || []).filter(function (x) { return base.test(x.nome); })[0];
    if (bb && bb.file) {
      if (!r.M.file) no("la base in file (" + bb.file + ") non è arrivata: suona la riserva");
      if (Math.abs(r.M.pc - 0.2) > 0.06) no("il primo colpo del file è a " + r.M.pc.toFixed(3) + " s (atteso 0,2 s più il ritardo del decodificatore)");
      if (Math.abs(r.M.giro - bb.battute * 4 * r.M.spb) > 0.002) no("il giro del file è lungo " + r.M.giro.toFixed(3) + " s invece di " + (bb.battute * 4 * r.M.spb).toFixed(3));
      fi = " · base in file: primo colpo a " + r.M.pc.toFixed(3) + " s, giro di " + r.M.giro.toFixed(2) + " s che si ripete";
    }
    await X.aspettaFine(P, ((4 * (r.attesa || 1) + barre * 4) * r.M.spb + 8) * 1000);
    S.ferma();
    var g = X.giudica(P, S, barre);
    errori();
    return barre + " barre a " + Math.round(60 / r.M.spb) + " rimbalzi al minuto · " + g.colpi + " colpi · sfasamento massimo " + g.peggio + " ms (il fotogramma dopo il colpo arriva al massimo " + g.ritardo + " ms dopo) · media delle prime barre " + g.inizio + " ms, delle ultime " + g.fine + " ms · colpi non visti " + g.mancano + fi;
  }
  COPIONE.aggiungi(ID + "-t8", { nome: NOME + ": 8 barre, la pallina a tempo", fai: function () { return tempo(8, /Trap/); } });
  COPIONE.aggiungi(ID + "-t64", { nome: NOME + ": 64 barre, la pallina a tempo fino alla fine", fai: function () { return tempo(64, /Sprint/); } });
  // le basi vere della raccolta «Gamer Beats» (15 dic 2026): 64 barre ognuna, il file arriva, il primo colpo dal segno, il giro giusto
  COPIONE.aggiungi(ID + "-t64a", { nome: NOME + ": 64 barre sulla base Arcade", fai: function () { return tempo(64, /Arcade/); } });
  COPIONE.aggiungi(ID + "-t64b", { nome: NOME + ": 64 barre sulla base Boss", fai: function () { return tempo(64, /Boss/); } });

  COPIONE.aggiungi(ID + "-l", { nome: NOME + ": parole lunghe a 360x640", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    var lunghe = [["sbatacchiarsi", "rannicchiarsi"], ["precipitevole", "irrefrenabile"], ["ingarbugliato", "spettacolato"], ["chiacchierone", "pasticcione"]];
    P.localStorage.setItem("sg-rime-vostre", JSON.stringify(lunghe));
    var f = P.frameElement; f.style.height = "640px"; P.dispatchEvent(new P.Event("resize"));
    await W.dorme(300);
    P = await X.entra({ base: /Trap/, barre: 8, cat: /vostre/ });
    await W.dorme(600);
    var tagli = [], fuori = [];
    [].forEach.call(P.document.querySelectorAll(".rime-parola>span"), function (s) {
      if (s.scrollWidth > s.parentNode.clientWidth - 4) tagli.push(s.textContent + " " + s.scrollWidth + ">" + s.parentNode.clientWidth);
    });
    var lungh = [].filter.call(P.document.querySelectorAll(".rime-parola>span"), function (s) { return s.textContent.length >= 13; }).length;
    if (lungh < 4) no("le parole lunghe non sono in griglia (" + lungh + ")");
    if (tagli.length) no("parole tagliate: " + tagli.join(" | "));
    P.document.querySelectorAll(".rime-barra button, .rime-chi, .rime-via, .rime-vista").forEach(function (e) {
      var q = e.getBoundingClientRect(); if (q.width && (q.right > P.innerWidth + 1 || q.left < -1 || q.bottom > P.innerHeight + 1 || q.top < -1)) fuori.push(e.className);
    });
    if (fuori.length) no("fuori dallo schermo a 360x640: " + fuori.join(", "));
    var sc = [].filter.call(P.document.querySelectorAll(".schermata, .schermata .contenuto, .rime-scena"), function (c) { return c.offsetParent && c.scrollHeight > c.clientHeight + 2; });
    if (sc.length) no("a 360x640 la schermata scorre");
    var m = [].map.call(P.document.querySelectorAll(".rime-parola>span"), function (s) { return s.textContent.length >= 13 ? s.style.fontSize || "?" : ""; }).filter(Boolean);
    errori();
    return lungh + " parole da 13+ lettere, nessuna tagliata (scritta " + m.slice(0, 3).join(", ") + ") · tutto dentro 360x640";
  } });

  // rime-c (14 dic 2026): la categoria «Calciatori» (nomi dal listone della Mini Asta di oggi): le 4 dell'anteprima sono le prime 4 della
  // partita, «🔀 Altre parole» le cambia, in griglia solo coppie della categoria (anche i nomi con lo spazio), nessuna tagliata a 360x640
  COPIONE.aggiungi(ID + "-c", { nome: NOME + ": la categoria Calciatori", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    var f = P.frameElement; f.style.height = "640px"; P.dispatchEvent(new P.Event("resize"));
    await W.dorme(300);
    var ante = function (P) { return [].map.call(P.document.querySelectorAll(".rime-ante-p"), function (x) { return x.textContent.trim(); }).join(","); }, a1 = "", a2 = "";
    P = await X.entra({ base: /Trap/, barre: 16, cat: /Calciatori/, prima: async function (P) {
      a1 = ante(P); if (!W.clicca(P, /Altre parole/)) no("manca «🔀 Altre parole»"); await W.dorme(300); a2 = ante(P);
      if (!a1 || a1 === a2) no("«🔀 Altre parole» non cambia l'anteprima (" + a1 + " → " + a2 + ")");
    } });
    await W.dorme(600);
    var cat = (P.SGRimeParole.categorie || []).filter(function (c) { return c.id === "calciatori"; })[0];
    if (!cat || cat.coppie.length < 80) no("la categoria Calciatori ha " + (cat ? cat.coppie.length : 0) + " coppie");
    var tutte = {}; cat.coppie.forEach(function (c) { tutte[c[0]] = 1; tutte[c[1]] = 1; });
    var pr = [].map.call(P.document.querySelectorAll(".rime-parola>span"), function (x) { return x.textContent; }), fuori = pr.filter(function (w) { return !tutte[w]; });
    if (fuori.length) no("in griglia parole che non sono della categoria: " + fuori.join(", "));
    if (pr.slice(0, 4).join(",") !== a2) no("l'anteprima (" + a2 + ") non è l'inizio della partita (" + pr.slice(0, 4).join(",") + ")");
    var tagli = [];
    [].forEach.call(P.document.querySelectorAll(".rime-parola>span"), function (s) { if (s.scrollWidth > s.parentNode.clientWidth - 4) tagli.push(s.textContent); });
    if (tagli.length) no("nomi tagliati: " + tagli.join(", "));
    errori();
    return cat.coppie.length + " coppie · anteprima " + a1 + " → " + a2 + " · in griglia " + pr.slice(0, 8).join(", ") + "… · niente tagliato a 360x640";
  } });

  COPIONE.aggiungi(ID + "-v", { nome: NOME + ": le vostre parole restano e si cancellano", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, profilo: PAPPONE });
    P.localStorage.removeItem("sg-rime-vostre");
    var tess = await W.aspetta(function () { return tessera(P); }, 8000); tess.click();
    var bm = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll("button"), function (b) { return /Su questo telefono/.test(b.textContent) && b.offsetParent; }) || P.document.querySelector(".rime-agg"); }, 6000);
    if (bm && bm.tagName === "BUTTON") bm.click();
    async function metti(a, b) {
      var ins = await W.aspetta(function () { var x = P.document.querySelectorAll(".rime-agg input"); return x.length === 2 ? x : null; }, 5000);
      if (!ins) no("non ci sono le due caselle delle vostre parole");
      ins[0].value = a; ins[1].value = b;
      W.clicca(P, /Aggiungi$/, ".rime-agg button");
      await W.dorme(150);
    }
    await metti("Pizza", "Brizza"); await metti("Mojito", "Finito"); await metti("brizza", "pizza");
    var n = P.document.querySelectorAll(".rime-vostra").length;
    if (n !== 2) no("dopo 3 aggiunte (una doppia) le coppie sono " + n);
    if (!/c'è già/.test(T(P))) no("la coppia doppia non dice «c'è già»");
    await W.ricarica("Paky");
    P = W.finestra("Paky");
    tess = await W.aspetta(function () { return tessera(P); }, 8000); tess.click();
    bm = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll("button"), function (b) { return /Su questo telefono/.test(b.textContent) && b.offsetParent; }) || P.document.querySelector(".rime-agg"); }, 6000);
    if (bm && bm.tagName === "BUTTON") bm.click();
    if (!await W.aspetta(function () { return P.document.querySelectorAll(".rime-vostra").length === 2; }, 5000)) no("dopo aver ricaricato le vostre parole non ci sono più");
    var tx = [].map.call(P.document.querySelectorAll(".rime-vostra span"), function (s) { return s.textContent; }).join(" | ");
    P.document.querySelector(".rime-vostra .rime-x").click();
    await W.dorme(150);
    var dopo = JSON.parse(P.localStorage.getItem("sg-rime-vostre") || "[]");
    if (dopo.length !== 1 || P.document.querySelectorAll(".rime-vostra").length !== 1) no("✕ non cancella la coppia");
    errori();
    return "aggiunte " + tx + " (la doppia rifiutata), ritrovate dopo la ricarica, ✕ cancella";
  } });

  COPIONE.aggiungi(ID + "-p", { nome: NOME + ": pausa e uscita", fai: async function () {
    var P = await X.entra({ base: /Trap/, barre: 16 });
    var r = await X.via(P);
    await W.dorme(3000);
    P.document.querySelector("button[aria-label=Pausa]").click();
    await W.dorme(300);
    if (r.ctx.state !== "suspended") no("in pausa l'audio non si ferma (" + r.ctx.state + ")");
    if (!/In pausa/.test(T(P))) no("non si vede «In pausa»");
    var x1 = r.palla.style.transform, o1 = r.ora();
    await W.dorme(1500);
    if (r.palla.style.transform !== x1 || Math.abs(r.ora() - o1) > 0.05) no("in pausa la pallina va avanti");
    W.clicca(P, /Riprendi/);
    await P.AudioContext.prototype.resume.call(r.ctx);   // (sul computer di prova il resume dell'app è finto)
    await W.dorme(1200);
    if (r.palla.style.transform === x1) no("dopo «Riprendi» la pallina non riparte");
    // ‹ = uscita con la conferma (anche il tasto indietro del telefono usa questo)
    P.document.querySelector("button[aria-label=Esci]").click();
    await W.dorme(300);
    if (!/Uscire dalla partita\?/.test(T(P))) no("‹ non chiede «Uscire dalla partita?»");
    var M = r.M;
    var si = await W.aspetta(function () { var b = P.document.querySelector(".conferma-box .btn-rosso"); return b && !b.disabled ? b : null; }, 8000);
    if (!si) no("non c'è il tasto «Esci» della conferma"); si.click();
    await W.dorme(600);
    if (scena(P)) no("dopo «Esci» si è ancora nella partita");
    if (M.vivo()) no("dopo l'uscita la base suona ancora");
    errori();
    return "⏸ ferma audio e pallina, ▶ riparte, ‹ chiede conferma ed esce, la base tace";
  } });
})();
