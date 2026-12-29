// PROVE DELL'ALBUM DELLE FIGURINE DELLA MINI ASTA (27 nov 2026; scelte del proprietario in D:/SG-album-prove/LEGGIMI.md).
// Uso (dopo copione-prova.js): await COPIONE.carica("preferiti/asta.js"); await COPIONE.carica("preferiti/asta-album.js"); await COPIONE.prova("al1")
// Con Edge invisibile: prova.js --porta 8998 --carica preferiti/asta.js,preferiti/asta-album.js --prova al1,al2,al3,al4,al5,al6,al7,al8,al9,al10,al11,al12
//
// pkP(stat): i pacchi dell'ultimo aperto (dal 29 nov 2026 un testo JSON: il Firestore vero non accetta liste dentro liste)
// al1 La partita online di tf1 (preferiti/asta-trofei.js: in 3 + Bea che guarda col link) guardando anche l'album: i numeri «con te»
//     (stat.astafanta.al_oggi.<calciatore>) si salvano SOLO sul podio, una volta, uno per calciatore della rosa (19 numeri: dal 28 nov 2026 anche il metallo preso e i pacchetti, dal 29 nov quando l'hai presa; una partita,
//     comprato all'asta o d'ufficio, i d'ufficio quanti dice il gioco); 📦 +1 pacchetto sul podio (pk.oggi); Bea niente; dopo il podio l'avviso «📒 Nell'album».
// al2 (lo scaffale e il catalogo, 29 nov 2026) Dai Trofei SUBITO lo scaffale (12 album dal più recente, il conto, le mai giocate spente),
//     il catalogo (20 squadre, 20 scudetti, 4 per riga), l'Inter in ordine senza posti vuoti, i simbolini di come l'hai presa, niente scritte
//     piccole nella griglia, la scheda «con te» senza prezzi (Martinez L., Barella in due stagioni), il fumetto di chi manca, «Ordina» (ruolo,
//     rarità, ottenimento, copie: si ricorda), «Solo quelle che ho», ‹ allo scaffale, la 2017-18; la riga «Il tuo album» della Mini Asta.
// al3 (il catalogo) La figurina nuova vola una volta sola, «NUOVO» sull'indice, la squadra appena completa (il Lecce) fa festa e prende la
//     cornice d'oro; il reparto completo («Portieri completi!»); col telefono girato 6 per riga, dritto 4.
// al5 (i pacchetti, 29 nov 2026) i due tasti, si striscia (un tocco non basta), 3 carte salvate PRIMA dell'animazione, il mazzetto si gira
//     e si butta, il riassunto; «Aprili tutti» con 60 pacchetti (al massimo 6 in fila, un tocco salta alla fine, il nastro, il riassunto);
//     l'ordine a caso (la migliore al 1°, 2° o 3° posto); i doppioni ×4 e il filtro; il metallo preso resta, quando sale «⬆ Oro!».
// al6 sullo stesso telefono (tf2) niente figurine, numeri e pacchetti; la riga «📒 Figurine e pacchetti si vincono online».
// al7 la pagina si ricarica a metà apertura: riaprendo lo stesso pacchetto, niente perso né rimescolato.
// al8 due telefoni con lo stesso profilo aprono insieme: nessun pacchetto aperto due volte né perso (la scrittura sicura).
// al9 il tetto del giorno (10), poi «torna domani».
// al4 (l'album fisso) L'ordine per ruolo e numero di maglia; chi esce dal listone resta al suo posto (la scatolina 📦 sulla sagoma se non
//     l'hai); chi entra dopo sta tra quelli del suo ruolo nel catalogo (il numero resta un'etichetta); niente «Aggiornamenti» in fondo.
// al10 lo scaffale su 360x640 e 360x780: scritte dentro e intere, i 4 calciatori di ogni copertina visibili, il tocco apre in meno di 1 s.
// al11 il suono: solo il cartone della copertina (una vibrazione al tocco); scorrendo niente.
// al12 il pacchetto che va al Firestore vero: niente liste dentro le liste.
(function () {
  "use strict";
  function pkP(st) { var p = st && st.pkUltimo && st.pkUltimo.p; return typeof p === "string" ? JSON.parse(p) : (p || []); }
  var W = window, A = COPIONE.aiuti, no = A.no;
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function testo(w, s) { var e = q(w, s); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }

  COPIONE.aggiungi("al1", { nome: "Album: i numeri «con te» salvati solo sul podio, una volta, uno per calciatore; Bea niente; l'avviso «📒 Nell'album»", fai: async function () {
    var cap = {}, orig = COPIONE.aggiungi, salvati = {}, pacchi = {}, avvisi = {}, interno = null;
    COPIONE.aggiungi = function (n, s) { cap[n] = s; return orig(n, s); };
    try { await COPIONE.carica("preferiti/asta-trofei.js"); } finally { COPIONE.aggiungi = orig; }
    if (!cap.tf1) no("non trovo la prova tf1");
    // la spia di tf1 resta la sua: qui si guardano in più i salvataggi dell'album (e chi li fa)
    Object.defineProperty(W, "__spiaProgressi", { configurable: true, get: function () { return interno && function (nome, a, w) {
      [].slice.call(a[2] || []).forEach(function (kv) { if (kv[0] === "pk.oggi") (pacchi[nome] = pacchi[nome] || []).push({ n: kv[1], podio: !!(w && w.document && w.document.querySelector(".st-gradini")) }); });
      [].slice.call(a[4] || []).forEach(function (kv) { if (/^al_/.test(kv[0])) { (salvati[nome] = salvati[nome] || []).push({ k: kv[0], x: kv[1], podio: !!(w && w.document && w.document.querySelector(".st-gradini")) }); } });
      return interno(nome, a, w);
    }; }, set: function (f) { interno = f; } });
    var guarda = setInterval(function () { ["Paky", "Giulia", "Luca"].forEach(function (n) { var w = W.finestra(n); if (!w) return; qa(w, ".avviso-trofeo").forEach(function (b) { var tx = b.textContent.replace(/\s+/g, " ").trim().slice(0, 50); W.__visti1 = W.__visti1 || {}; (W.__visti1[n] = W.__visti1[n] || []).indexOf(tx) < 0 && W.__visti1[n].push(tx); if (/Nell'album/.test(b.textContent)) avvisi[n] = b.textContent.replace(/\s+/g, " ").trim(); }); }); }, 150);
    var x = [];
    try {
      var r = await cap.tf1.fai();
      for (var at = 0; at < 30 && !(avvisi.Paky && avvisi.Luca); at++) { ["Paky", "Giulia", "Luca"].forEach(function (n) { var w = W.finestra(n); if (w && q(w, ".al-esito")) W.clicca(w, /Avanti/); }); await W.dorme(1000); }   // (gli avvisi dei trofei vengono prima; poi «📒 Nell'album»; 21 dic 2026: dietro i punti da allenatore aspettano «Avanti»)
      ["Paky", "Giulia", "Luca"].forEach(function (n) {
        var l = salvati[n] || [];
        if (l.length !== 5) no(n + ": figurine salvate " + l.length + " (voluto 5, una per calciatore)");
        l.forEach(function (s) {
          if (!s.podio) no(n + ": album salvato prima del podio (" + s.k + ")");
          if (!/^al_oggi\.(fc\d+|k[A-Za-z]+)$/.test(s.k)) no(n + ": chiave strana " + s.k);
          // 📦 (29 dic 2026: l'album solo dai pacchetti) la voce ha 26 numeri: i numeri «con te» sì, la figurina no (x[25] = 1), né il metallo né il «quando»
          if (!s.x || s.x.length !== 26) no(n + ": la voce " + s.k + " non ha 26 numeri");
          else if (s.x[25] !== 1) no(n + ": la voce " + s.k + " attacca la figurina giocando (x[25] = " + s.x[25] + ", voluto 1: solo i numeri)");
          else if (s.x[18] !== 0) no(n + ": la voce " + s.k + " dice quando l'hai presa, ma non l'hai presa (x[18] = " + s.x[18] + ")");
          else if (s.x[16] !== -1 || s.x[17] !== 0) no(n + ": la voce " + s.k + " ha metallo/pacchetti " + s.x[16] + "/" + s.x[17] + " (voluto -1/0)");
          else { if (s.x[6] !== 1) no(n + ": " + s.k + " partite " + s.x[6]); if (s.x[0] + s.x[4] + s.x[5] !== 1) no(n + ": " + s.k + " comprato/ufficio/scambio " + s.x.slice(0, 6)); if (s.x[0] && (s.x[2] !== s.x[1] || s.x[3] !== s.x[1])) no(n + ": " + s.k + " prezzo più basso e più alto sbagliati " + s.x.slice(0, 4)); }
        });
        var pk = pacchi[n] || []; if (pk.length !== 1 || (pk[0].n !== 1 && pk[0].n !== 2) || !pk[0].podio) no(n + ": pacchetti salvati " + JSON.stringify(pk) + " (voluto uno, +1 o +2 per chi vince, sul podio)");
        var pos = (r && r.pos) || null; void pos;
        if (!avvisi[n] && n !== "Giulia") no(n + ": niente avviso «📒 Nell'album» dopo il podio (visti: " + JSON.stringify((W.__visti1 || {})[n] || []) + ")");   // (Giulia in tf1 ricarica sul podio prima del suo avviso: le figurine restano salvate una volta, l'avviso non torna)
      });
      // 📦 (29 nov 2026) il «+1» con la busta sul tasto della Rivincita: chi gioca col profilo sì, Bea che guarda no; e col tetto del giorno raggiunto no
      ["Paky", "Giulia", "Luca"].forEach(function (n) { var w = W.finestra(n); if (w && !q(w, ".pk-piu")) no(n + ": a fine partita niente «+1» sulla Rivincita"); });
      var wb = W.finestra("Bea"); if (wb && q(wb, ".pk-piu")) no("Bea guarda e vede il «+1»");
      var wp = W.finestra("Paky"), pr1 = wp.SGCuore.giochi.filter(function (y) { return y.id === "astafanta"; })[0].provaAlbum, ng = wp.SGNube.statGioco, oggi = (function () { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); })();
      var caso = async function (stat, guarda) { wp.SGNube.statGioco = function () { return stat; }; var rg = wp.document.createElement("div"), bt = wp.document.createElement("button"); bt.className = "ft-primo"; rg.appendChild(bt); wp.document.body.appendChild(rg);
        pr1.piuUno({ guarda: !!guarda, linkParams: {} }, { classifica: [{ id: "a" }, { id: "b" }], sessione: "s1" }, "a", rg); await W.dorme(200); var si = !!rg.querySelector(".pk-piu"); rg.remove(); return si; };
      try {
        if (!await caso({ pkGiorno: oggi + "|8" })) no("con 8 pacchetti oggi (questa partita fa 9) niente «+1»");
        if (await caso({ pkGiorno: oggi + "|9" })) no("con 9 pacchetti oggi (questa partita fa 10, il tetto) c'è il «+1»");
        if (await caso({ pkGiorno: oggi + "|10", ultimaPartitaTrofei: "s1" })) no("al tetto c'è il «+1»");
        if (!await caso({ pkGiorno: "2020-1-1|10" })) no("col tetto di un altro giorno niente «+1»");
        if (await caso({}, true)) no("chi guarda vede il «+1»");
      } finally { wp.SGNube.statGioco = ng; }
      x.push("«+1»: Paky, Giulia e Luca sì, Bea no; il tetto del giorno lo toglie");
      // 🏆 (29 dic 2026) chi vince ne prende 2, gli altri 1: almeno uno con 2 (chi è primo; a pari punti tutti i primi), mai tutti
      var due = ["Paky", "Giulia", "Luca"].filter(function (n) { return (pacchi[n] || [])[0] && pacchi[n][0].n === 2; });
      if (!due.length) no("nessuno ha preso 2 pacchetti: chi vince doveva averne uno in più " + JSON.stringify(pacchi));
      x.push("pacchetti: " + ["Paky", "Giulia", "Luca"].map(function (n) { return n + " +" + ((pacchi[n] || [])[0] || {}).n; }).join(", "));
      if (salvati.Bea) no("Bea guarda e salva l'album");
      if (pacchi.Bea) no("Bea guarda e prende un pacchetto");
      var uff = 0; ["Paky", "Giulia", "Luca"].forEach(function (n) { (salvati[n] || []).forEach(function (s) { uff += s.x[4]; }); });
      if (uff < 3) no("d'ufficio nell'album " + uff + " (tf1 ne conta almeno uno per ruolo)");
      x.push("tf1: " + String(r).slice(0, 90) + "…");
      x.push("album: 5 voci a testa sul podio (solo i numeri, niente figurine), d'ufficio " + uff + "; Paky «" + (avvisi.Paky || "").slice(0, 60) + "»");
      var ese = (salvati.Paky || [])[0]; if (ese) x.push("es. " + ese.k + " = " + JSON.stringify(ese.x));
    } finally { clearInterval(guarda); delete W.__spiaProgressi; W.__spiaProgressi = null; }
    return x.join(" · ");
  } });


  // (29 nov 2026: l'album è lo SCAFFALE con tutte le copertine e il CATALOGO che scorre; al2, al3, al4, al10, al11 riscritte; il libro a pagine è spento)
  function album(P) { return P.SGCuore.giochi.filter(function (y) { return y.id === "astafanta"; })[0].provaAlbum; }
  async function apriScaffale(P) { P.SGCuore.apriAlbum(); if (!await W.aspetta(function () { return q(P, ".cat-scaff .cat-cop"); }, 20000)) no("lo scaffale non arriva"); }
  async function apriCatalogo(P, stag) {
    if (!q(P, ".cat-scaff")) await apriScaffale(P);
    var t = q(P, ".cat-cop[data-stag='" + (stag || "oggi") + "']"); if (!t) no("sullo scaffale manca la " + (stag || "oggi")); t.click();
    if (!await W.aspetta(function () { return q(P, ".cat-lista .cat-sq") && !album(P).cat.apre; }, 20000)) no("il catalogo " + (stag || "oggi") + " non arriva");
    await W.dorme(300);
  }
  function sezione(P, k) { return qa(P, ".cat-sq").filter(function (s) { return s.__sq === k; })[0] || null; }
  async function salta(P, k) { var b = q(P, ".cat-ind button[data-sq='" + k + "']"); if (!b) no("nell'indice manca " + k); b.click(); await W.dorme(500); }
  function carta(P, k, nome) { var s = sezione(P, k); return s ? [].filter.call(s.querySelectorAll(".lb-cas"), function (b) { return b.__c.nome === nome; })[0] || null : null; }
  async function ordina(P, k) {
    q(P, ".cat-ord").click(); await W.dorme(250); var v = qa(P, ".cat-voce"), i = ["squadra", "ruolo", "rarita", "presa", "copie"].indexOf(k); if (v.length !== 5) no("il foglio «Ordina» ha " + v.length + " voci");
    v[i].click(); if (!await W.aspetta(function () { return album(P).cat.ordine === k && q(P, ".cat-lista .cat-sq"); }, 8000)) no("l'ordine «" + k + "» non arriva"); await W.dorme(300);
  }
  function senzaScelte(P) { try { P.localStorage.removeItem("sg-alb-ordine"); P.localStorage.removeItem("sg-alb-solo"); } catch (e) {} }
  function datiFinti(P) {
    var ids = P.SG_FANTA_IDS; function id(k) { return "fc" + ids[k]; }
    var st = { al_oggi: {}, al_201718: {} };
    st.al_oggi[id("Martinez L. (Inter)")] = [2, 28, 9, 19, 1, 0, 3, 192, 231, 1, 1, 0, 0, 1, 105, "2026-11-12|Cagliari|1"];
    st.al_oggi[id("Barella (Inter)")] = [1, 14, 14, 14, 0, 0, 1, 65, 75, 0, 1, 0, 0, 0, 75, "2026-11-20|Lecce|0"];
    st.al_oggi[id("Thuram (Inter)")] = [0, 0, 0, 0, 1, 0, 1, 60, 60, 0, 0, 0, 0, 0, 60, "2026-11-21|Torino|0"];
    st.al_201718[id("Barella (Inter)")] = [1, 3, 3, 3, 0, 0, 2, 120, 126, 0, 0, 1, 0, 1, 66, "2026-11-18|Genoa|0"];
    return { st: st, id: id };
  }
  function pulisciViste(P) { Object.keys(P.localStorage).filter(function (k) { return /^sg-alb-viste/.test(k); }).forEach(function (k) { P.localStorage.removeItem(k); }); }

  COPIONE.aggiungi("al2", { nome: "Album: dai Trofei lo scaffale con tutte le copertine, il catalogo che scorre (4 per riga, l'indice degli scudetti), l'Inter in ordine, la scheda, chi manca, «Ordina» e «Solo quelle che ho», la 2017-18", fai: async function () {
    var x = [], stat = {};
    W.__statFinte = function (nome, g) { return g === "astafanta" ? stat : {}; };
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      var d = datiFinti(P); stat.al_oggi = d.st.al_oggi; stat.al_201718 = d.st.al_201718; stat.puScelto = "fc0"; pulisciViste(P);   // (29 dic 2026: il pupillo già scelto, di nessuno: la riga resta «Il tuo album») senzaScelte(P);
      // 1. la prima schermata della Mini Asta: «📒 Il tuo album · 3 figurine»
      var g = P.SGCuore.giochi.filter(function (y) { return y.id === "astafanta"; })[0]; P.SGCuore.schermataModo(g); await W.dorme(300);
      if (!/Il tuo album/.test(testo(P, ".alb-entra")) || !/3 figurine/.test(testo(P, ".alb-entra"))) no("nella prima schermata della Mini Asta: «" + testo(P, ".alb-entra") + "»");
      // 2. dai Trofei: le linguette, poi SUBITO lo scaffale (dal più recente al più vecchio, le stagioni mai giocate spente)
      P.SGCuore.schermataSfide(); await W.dorme(300);
      var tab = qa(P, ".alb-tab button"); if (tab.length !== 2 || !/Trofei/.test(tab[0].textContent) || !/Album/.test(tab[1].textContent)) no("non ci sono le linguette «Trofei · Album»");
      tab[1].click(); if (!await W.aspetta(function () { return q(P, ".cat-scaff .cat-cop"); }, 20000)) no("dai Trofei non si apre lo scaffale");
      var cop = qa(P, ".cat-cop"), ord = cop.map(function (b) { return b.dataset.stag; });
      if (cop.length !== 12 || ord[0] !== "oggi" || ord[1] !== "2025-26" || ord[11] !== "2015-16") no("lo scaffale: " + ord.join(", "));
      var tOggi = q(P, ".cat-cop[data-stag=oggi]"), t17 = q(P, ".cat-cop[data-stag='2017-18']"), t16 = q(P, ".cat-cop[data-stag='2016-17']");
      if (!/^3 \/ \d{3}$/.test(testo(P, ".cat-cop[data-stag=oggi] .cat-pc"))) no("sulla copertina di oggi: «" + testo(P, ".cat-cop[data-stag=oggi] .cat-pc") + "»");
      if (tOggi.classList.contains("spento") || t17.classList.contains("spento") || !t16.classList.contains("spento")) no("spente: oggi " + tOggi.classList.contains("spento") + ", 2017-18 " + t17.classList.contains("spento") + ", 2016-17 " + t16.classList.contains("spento") + " (volute: no, no, sì)");
      if (!q(P, ".cat-riga .tr")) no("in cima allo scaffale manca «🏆 Trofei»");
      x.push("scaffale: 12 album, oggi «" + testo(P, ".cat-cop[data-stag=oggi] .cat-pc") + "»");
      // 3. il catalogo: 20 squadre, l'indice con 20 scudetti, 4 per riga
      await apriCatalogo(P, "oggi");
      if (qa(P, ".cat-sq").length !== 20 || qa(P, ".cat-ind button").length !== 20) no("squadre " + qa(P, ".cat-sq").length + ", scudetti " + qa(P, ".cat-ind button").length + " (volute 20)");
      if (!/^3 \/ \d{3}$/.test(testo(P, ".cat-riga .lb-conto .n"))) no("in alto: «" + testo(P, ".cat-riga .lb-conto .n") + "»");
      if (album(P).cat.col !== 4) no("figurine per riga " + album(P).cat.col + " (volute 4)");
      if (P.document.documentElement.scrollWidth > P.innerWidth + 1) no("la pagina scorre di lato");
      // l'Inter: dall'indice; in ordine P, D, C, A; tutti i calciatori, niente posti vuoti; le 3 figurine
      await salta(P, "Inter"); var si = sezione(P, "Inter");
      var on = q(P, ".cat-ind button.on"); if (!on || on.dataset.sq !== "Inter") no("dopo il salto lo scudetto acceso non è l'Inter");
      var ru = si.__lista.map(function (c) { return "PDCA".indexOf(c.ruolo); }); for (var i = 1; i < ru.length; i++) if (ru[i] < ru[i - 1]) no("l'Inter non è in ordine di ruolo");
      if (si.querySelectorAll(".lb-cas").length !== si.__lista.length || si.querySelector(".lb-cas.libero")) no("nell'Inter ci sono posti vuoti di riempimento");
      if (!await W.aspetta(function () { return si.querySelectorAll(".lb-fig canvas").length >= 3; }, 8000)) no("le 3 figurine prese dell'Inter non si disegnano");
      if (!/^3 \/ \d+$/.test(si.querySelector(".cat-tit .lb-conto .n").textContent)) no("la testata dell'Inter: «" + si.querySelector(".cat-tit").textContent + "»");
      if (q(P, ".cat-lista .lb-ora") || q(P, ".cat-lista .lb-raro")) no("nella griglia ci sono ancora le scritte piccole («ora è…», «Introvabile»)");
      var ma = carta(P, "Inter", "Martinez L."), th = carta(P, "Inter", "Thuram");
      if (!ma.querySelector(".cat-come svg") || ma.querySelectorAll(".cat-come svg").length !== 1) no("Martinez L. (comprato all'asta) non ha il simbolino del campo");
      if (!th.querySelector(".cat-come svg")) no("Thuram (d'ufficio) non ha il simbolino del campo");
      x.push("catalogo: 20 squadre, 4 per riga; Inter " + si.__lista.length + " calciatori in ordine, «" + si.querySelector(".cat-tit .lb-conto .n").textContent + "»");
      // 4. la scheda «con te» di Martinez L. (senza prezzi) e di Barella (in due stagioni)
      ma.click(); await W.dorme(300);
      var sk = testo(P, ".alb-foglio");
      ["Con te nella Serie A di oggi", "6,4", "voto medio", "7,7", "fantamedia", "rigori", "autogol", "gialli", "rossi", "partite", "Figurina ", "10,5", "contro Cagliari", "12 nov"].forEach(function (t) { if (sk.indexOf(t) < 0) no("nella scheda di Martinez L. manca «" + t + "»: " + sk.slice(0, 200)); });
      if (/Comprato|pagato|Prezzo|💰|in media/.test(sk)) no("nella scheda di Martinez L. ci sono ancora i prezzi");
      var pic = qa(P, ".ask-pic>div"), cr = q(P, ".ask-corpo").getBoundingClientRect(), gr = q(P, ".ask-pic").getBoundingClientRect();   // 📊 (29 nov 2026) le statistiche fisse e centrate
      if (/volta d'ufficio|dai pacchetti|con uno scambio/.test(sk)) no("nella scheda ci sono ancora le pillole di come l'hai presa");
      if (pic.length !== 8) no("nella scheda le caselle piccole sono " + pic.length + " (volute 8, sempre le stesse)");
      if (Math.abs((gr.left - cr.left) - (cr.right - gr.right)) > 2) no("le caselle non sono centrate: " + Math.round(gr.left - cr.left) + " a sinistra, " + Math.round(cr.right - gr.right) + " a destra");
      if (q(P, ".ask-corpo").scrollHeight > q(P, ".ask-corpo").clientHeight + 1) no("la scheda scorre");
      if (/N. d/.test(sk)) no("nella scheda c'è ancora «N. …»");
      q(P, ".alb-foglio .ask-x").click(); await W.dorme(200);
      carta(P, "Inter", "Barella").click(); await W.dorme(300); sk = testo(P, ".alb-foglio");
      if (!/In tutte le stagioni/.test(sk) || !/2 · Oggi, 2017-18/.test(sk)) no("Barella non ha «In tutte le stagioni · 2 · Oggi, 2017-18»");
      q(P, ".alb-foglio .ask-x").click(); await W.dorme(200);
      // uno mai preso: il fumetto, niente scheda
      var mai = [].filter.call(si.querySelectorAll(".lb-cas"), function (b) { return !b.__c.x && !b.__c.esce && b.__c.met !== "rara"; })[0]; mai.click(); await W.dorme(300);
      if (q(P, ".alb-velo")) no("toccando uno mai preso si apre la scheda");
      if (!/Non ce l'hai ancora/.test(testo(P, ".lb-fum")) || !/pacchetti/.test(testo(P, ".lb-fum"))) no("toccando uno mai preso non c'è «Non ce l'hai ancora… si trova nei pacchetti»");   // (29 dic 2026: l'album si riempie solo dai pacchetti)
      x.push("schede: Martinez L. (senza prezzi) e Barella; mai preso: il fumetto");
      // 5. «Ordina»: per ruolo (4 sezioni, l'indice dei ruoli), per rarità, per ottenimento (le prese in alto), per copie; si ricorda
      await ordina(P, "ruolo");
      var ks = qa(P, ".cat-sq").map(function (s) { return s.__sq; }); if (ks.join(",") !== "ruolo:P,ruolo:D,ruolo:C,ruolo:A") no("per ruolo le sezioni sono " + ks.join(","));
      if (!/Portieri/.test(testo(P, ".cat-ind")) || qa(P, ".cat-ind button").length !== 4) no("per ruolo l'indice non è dei 4 ruoli");
      var po = sezione(P, "ruolo:P").__lista; if (po.some(function (c) { return c.ruolo !== "P"; })) no("tra i portieri c'è chi non è portiere");
      for (var j = 1; j < po.length; j++) if (po[j].squadra.localeCompare(po[j - 1].squadra, "it") < 0) no("i portieri non sono per squadra in ordine alfabetico");
      if (!/Portieri/.test(sezione(P, "ruolo:P").querySelector(".cat-tit").textContent)) no("la sezione dei portieri non ha la sua testata");
      await ordina(P, "rarita"); ks = qa(P, ".cat-sq").map(function (s) { return s.__sq.slice(4); });
      var giusto = ["ex", "rara", "oro", "argento", "bronzo"].filter(function (m) { return ks.indexOf(m) >= 0; }); if (ks.join(",") !== giusto.join(",")) no("per rarità l'ordine è " + ks.join(","));
      await ordina(P, "presa"); var tutte = qa(P, ".cat-lista .lb-cas"); if (qa(P, ".cat-sq").length !== 1 || q(P, ".cat-ind")) no("per ottenimento ci vuole la griglia sola, senza sezioni né indice");
      if (!tutte.slice(0, 3).every(function (b) { return b.__c.x; })) no("per ottenimento le prese non sono in alto");
      await ordina(P, "copie"); tutte = qa(P, ".cat-lista .lb-cas"); var cp = function (e) { var m = /×(\d+)/.exec(e.textContent); return m ? +m[1] : (e.__c.x ? 1 : 0); }, mx = Math.max.apply(null, tutte.map(cp)); if (cp(tutte[0]) !== mx) no("per copie in cima c'è «" + tutte[0].__c.nome + "» ×" + cp(tutte[0]) + " (la più copiata ne ha " + mx + ")");   // (29 dic 2026: le copie sono quelle dei pacchetti, più 1 se presa giocando prima)
      if (P.localStorage.getItem("sg-alb-ordine") !== "copie") no("l'ordine non si ricorda sul telefono");
      await ordina(P, "squadra");
      x.push("Ordina: ruolo (4 sezioni), rarità " + giusto.join("/") + ", ottenimento, copie (Martinez L. ×3 in cima)");
      // 6. «Solo quelle che ho»
      q(P, ".cat-solo").click(); if (!await W.aspetta(function () { return q(P, ".cat-lista.solo .cat-sq"); }, 8000)) no("«Solo quelle che ho» non si accende");
      if (sezione(P, "Inter").querySelectorAll(".lb-cas").length !== 3 || !/Ancora nessuna/.test(sezione(P, "Bologna").textContent)) no("con «Solo quelle che ho» l'Inter ha " + sezione(P, "Inter").querySelectorAll(".lb-cas").length + " figurine (volute 3)");
      if (P.localStorage.getItem("sg-alb-solo") !== "1") no("«Solo quelle che ho» non si ricorda");
      q(P, ".cat-solo").click(); await W.aspetta(function () { return q(P, ".cat-lista:not(.solo) .cat-sq"); }, 8000);
      x.push("solo quelle che ho: l'Inter 3, il Bologna «Ancora nessuna»");
      // 7. indietro allo scaffale e la 2017-18
      q(P, ".cat-riga .ind").click(); if (!await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000)) no("‹ non torna allo scaffale");
      await apriCatalogo(P, "2017-18");
      if (!/^1 \/ \d{3}$/.test(testo(P, ".cat-riga .lb-conto .n"))) no("2017-18: in alto «" + testo(P, ".cat-riga .lb-conto .n") + "»");
      if (q(P, ".lb-vola")) no("la prima volta vola una figurina (dovevano contare tutte come già viste)");
      x.push("2017-18 «" + testo(P, ".cat-riga .lb-conto .n") + "» con " + qa(P, ".cat-sq").length + " squadre");
      var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    } finally { W.__statFinte = null; }
    return x.join(" · ");
  } });

  COPIONE.aggiungi("al3", { nome: "Album (catalogo): la figurina nuova compare da sola una volta sola, «NUOVO» sull'indice, la squadra appena completa fa festa, il reparto completo fa la sua festa, col telefono girato 6 per riga", fai: async function () {
    var x = [], stat = {};
    W.__statFinte = function (nome, g) { return g === "astafanta" ? stat : {}; };
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      var d = datiFinti(P); stat.al_oggi = d.st.al_oggi; pulisciViste(P); senzaScelte(P);
      var pr = album(P), ab = pr.lista(null), lecce = ab.per.Lecce, v = function (o) { return [1, 3, 3, 3, 0, 0, 1, 60, 60, 0, 0, 0, 0, 0, 60, "2026-11-20|Inter|0", 0, 0, 0]; };
      lecce.slice(1).forEach(function (c) { stat.al_oggi[c.id] = v(); });   // (al Lecce manca solo il portiere)
      // 1. la prima volta: niente voli, niente «NUOVO»
      await apriCatalogo(P, "oggi"); await W.dorme(900);
      if (q(P, ".lb-vola") || q(P, ".cat-nuovo")) no("la prima volta vola qualcosa o c'è «NUOVO»");
      // 2. dopo una partita: il portiere del Lecce (la completa) e Dimarco
      stat.al_oggi[lecce[0].id] = v(); stat.al_oggi[d.id("Dimarco (Inter)")] = v();
      q(P, ".cat-riga .ind").click(); await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000); await apriCatalogo(P, "oggi");
      var nu = qa(P, ".cat-ind button").filter(function (b) { return b.querySelector(".cat-nuovo"); }).map(function (b) { return b.dataset.sq; });
      if (nu.join(",") !== "Inter,Lecce") no("«NUOVO» su " + nu.join(", ") + " (voluto Inter, Lecce)");
      // 3. il Lecce: vola il portiere, poi la festa
      await salta(P, "Lecce");
      if (!await W.aspetta(function () { return sezione(P, "Lecce").querySelector(".cat-tag"); }, 6000)) no("la figurina nuova del Lecce non compare col segno «NUOVA»");
      if (q(P, ".lb-vola")) no("c'è ancora il volo di prima");
      if (!await W.aspetta(function () { return /Lecce completa/.test(testo(P, ".lb-banda")); }, 8000)) no("niente «⭐ Lecce completa!»");
      await W.aspetta(function () { return !q(P, ".lb-banda") && !pr.cat.festeggia; }, 10000);
      var sl = sezione(P, "Lecce"); if (!sl.classList.contains("completa") || sl.querySelector(".lb-vuoto")) no("dopo la festa il Lecce non ha la cornice d'oro o ha ancora sagome");
      if (q(P, ".cat-ind button[data-sq=Lecce] .cat-nuovo")) no("dopo il volo il Lecce ha ancora «NUOVO»");
      if (q(P, ".cat-lista").style.overflowY === "hidden") no("dopo la festa il catalogo non scorre più");
      x.push("Lecce: compare il portiere, poi «Lecce completa!», la cornice d'oro");
      // 4. di nuovo: niente voli né feste; «NUOVO» solo sull'Inter (Dimarco non ancora visto)
      q(P, ".cat-riga .ind").click(); await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000); await apriCatalogo(P, "oggi");
      nu = qa(P, ".cat-ind button .cat-nuovo").length; if (nu !== 1) no("riaprendo, «NUOVO» su " + nu + " squadre (voluta 1: l'Inter)");
      await salta(P, "Lecce"); await W.dorme(1800); if (sezione(P, "Lecce").querySelector(".cat-tag") || q(P, ".lb-banda")) no("riaprendo il Lecce vola o festeggia di nuovo");
      // 5. il reparto completo: tutti i portieri (già visti: solo la festa del reparto)
      var por = ab.tutte.filter(function (c) { return c.ruolo === "P"; }); por.forEach(function (c) { if (!stat.al_oggi[c.id]) stat.al_oggi[c.id] = v(); });
      if (!pr.segnaViste(null, por.map(function (c) { return c.id; }))) no("non riesco a segnare i portieri come già visti");   // (già visti: solo la festa del reparto)
      q(P, ".cat-riga .ind").click(); await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000); await apriCatalogo(P, "oggi"); await ordina(P, "ruolo");
      if (!await W.aspetta(function () { return /Portieri completi/.test(testo(P, ".lb-banda")); }, 8000)) no("niente «⭐ Portieri completi!»");
      await W.aspetta(function () { return !q(P, ".lb-banda") && !pr.cat.festeggia; }, 10000);
      if (!sezione(P, "ruolo:P").classList.contains("completa")) no("i portieri completi non hanno la cornice d'oro");
      x.push("reparto: «Portieri completi!»");
      // 6. il telefono girato: 6 per riga; dritto di nuovo: 4
      await ordina(P, "squadra"); senzaScelte(P);
      var fr = W.document.getElementById("tel-Paky"), w0 = fr.style.width, h0 = fr.style.height;
      fr.style.width = "740px"; fr.style.height = "360px"; P.dispatchEvent(new P.Event("resize"));
      if (!await W.aspetta(function () { return pr.cat.col === 6; }, 4000)) no("col telefono girato le figurine per riga sono " + pr.cat.col + " (volute 6)");
      fr.style.width = w0; fr.style.height = h0; P.dispatchEvent(new P.Event("resize"));
      if (!await W.aspetta(function () { return pr.cat.col === 4; }, 4000)) no("rigirando il telefono non tornano 4 per riga");
      x.push("girato 6 per riga, dritto 4");
      var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    } finally { W.__statFinte = null; }
    return x.join(" · ");
  } });

  // al13 (22 dic 2026, il proprietario: «sei obbligato a guardare l'animazione di una singola figurina… tu scorri e le figurine appaiono molto
  //      velocemente, anche le nuove, e sei libero di scorrere»): 60 nuove; quelle in vista tutte accese in fretta, si scorre e si tocca subito,
  //      quelle sotto si accendono quando ci arrivi (non prima), il segno «NUOVA», la festa sparisce al primo tocco. (a ×1: misura i tempi)
  COPIONE.aggiungi("al13", { nome: "Album: 60 figurine nuove compaiono in fretta e insieme, si scorre e si tocca subito, la festa sparisce al primo tocco", fai: async function () {
    var x = [], stat = {}; W.__statFinte = function (nome, g) { return g === "astafanta" ? stat : {}; };
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      var d = datiFinti(P); stat.al_oggi = {}; stat.al_oggi[d.id("Dimarco (Inter)")] = d.st.al_oggi[d.id("Dimarco (Inter)")] || [1, 3, 3, 3, 0, 0, 1, 60, 60, 0, 0, 0, 0, 0, 60, "2026-11-20|Inter|0", 0, 0, 0]; pulisciViste(P); senzaScelte(P);
      var pr = album(P), ab = pr.lista(null), v = function () { return [1, 3, 3, 3, 0, 0, 1, 60, 60, 0, 0, 0, 0, 0, 60, "2026-11-20|Inter|0", 0, 0, 0]; };
      await apriCatalogo(P, "oggi"); await W.dorme(700); q(P, ".cat-riga .ind").click(); await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000);
      ab.per.Atalanta.concat(ab.per.Bologna, ab.per.Napoli.slice(0, 20)).forEach(function (c) { stat.al_oggi[c.id] = v(); });
      var L, t0, vis = function () { var R = L.getBoundingClientRect(); return qa(P, ".cat-lista .lb-cas").filter(function (b) { var r = b.getBoundingClientRect(); return r.height && r.top < R.bottom - r.height * 0.4 && r.bottom > R.top + r.height * 0.4 && b.__c.x; }); }, spente = function () { return vis().filter(function (b) { return b.classList.contains("in-arrivo"); }); };
      await apriCatalogo(P, "oggi"); L = q(P, ".cat-lista"); t0 = performance.now();
      if (vis().length < 8) no("in vista solo " + vis().length + " figurine mie"); var n = vis().length;
      if (!await W.aspetta(function () { return !spente().length; }, 6000)) no("dopo 6 s in vista ne restano spente " + spente().length);
      var t = Math.round(performance.now() - t0); W.__al13 = { t: t, n: n }; if (t > 1500) no(n + " figurine in vista accese in " + t + " ms (voluti al massimo 1500)");
      if (P.getComputedStyle(L).overflowY !== "auto") no("mentre compaiono la lista non scorre");
      var sotto = qa(P, ".lb-cas.in-arrivo").length; if (sotto < 20) no("si sono accese anche quelle fuori dallo schermo (ne restano " + sotto + ")");
      x.push(n + " in vista accese in " + t + " ms, " + sotto + " aspettano sotto");
      // si tocca subito: la scheda si apre
      vis()[0].click(); if (!await W.aspetta(function () { return q(P, ".alb-velo"); }, 1500)) no("appena comparsa, il tocco non apre la scheda"); q(P, ".alb-velo").click(); await W.dorme(60); if (q(P, ".alb-velo")) q(P, ".alb-velo").remove();
      // si scorre senza fermarsi: a ogni passo quello che si vede si accende
      var mosse = 0, y0 = L.scrollTop; for (var k = 0; k < 40; k++) { L.scrollTop += 30; await W.dorme(16); if (L.scrollTop > y0) mosse++; y0 = L.scrollTop; }
      if (mosse < 35) no("scorrendo si è fermata (" + mosse + " passi su 40)"); t0 = performance.now();
      if (!await W.aspetta(function () { return !spente().length; }, 4000)) no("fermandosi restano spente " + spente().length); t = Math.round(performance.now() - t0); if (t > 900) no("dopo lo scorrimento ancora " + t + " ms"); x.push("scorrendo: tutte accese " + t + " ms dopo");
      if (!qa(P, ".cat-tag").length) no("manca il segno «NUOVA»");
      // la festa: parte a lista ferma, non blocca, sparisce al tocco
      for (var g = 0; g < 40 && !q(P, ".lb-banda"); g++) { var re = P.document.querySelector(".lb-cas.in-arrivo"); if (re && g % 6 === 5) { L.scrollTop = Math.max(0, L.scrollTop + re.getBoundingClientRect().top - 200); } await W.dorme(300); }
      if (!await W.aspetta(function () { return q(P, ".lb-banda"); }, 4000)) no("niente festa della squadra completa: " + JSON.stringify({ spente: qa(P, ".lb-cas.in-arrivo").length, st: L.scrollTop, fermo: pr.cat.festeggia, viste: Object.keys(P.localStorage).filter(function (k) { return /viste/.test(k); }).map(function (k) { return JSON.stringify(JSON.parse(P.localStorage[k]).c); }), sez: qa(P, ".cat-sq").slice(0, 3).map(function (z) { return [z.__sq, z.__festa, z.__lista.length, z.__lista.filter(function (c) { return c.x; }).length, z.offsetTop, z.offsetHeight, z.className]; }) }));
      await W.dorme(300); if (P.getComputedStyle(L).overflowY !== "auto") no("durante la festa la lista non scorre");
      L.dispatchEvent(new P.PointerEvent("pointerdown", { bubbles: true })); await W.dorme(120); var im = q(P, ".lb-festa-img") || q(P, ".lb-banda"); if (im && +P.getComputedStyle(im).opacity > 0.05) no("al tocco la festa resta"); x.push("festa: sparisce al tocco");
      await W.aspetta(function () { return !pr.cat.festeggia; }, 8000);
      var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    } finally { W.__statFinte = null; }
    return x.join(" · ");
  } });
  COPIONE.aggiungi("al4", { nome: "Album fisso: ordine per ruolo e numero di maglia, chi esce resta (📦 sulla sagoma se non l'hai), chi entra va al suo ruolo, niente aggiornamenti in fondo", fai: async function () {
    var x = [], stat = {};
    W.__statFinte = function (nome, g) { return g === "astafanta" ? stat : {}; };
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      var d = datiFinti(P); stat.al_oggi = d.st.al_oggi; pulisciViste(P); senzaScelte(P);
      var FIS = P.SG_ALBUM_OGGI, DAT = P.SG_FANTA_CALCIATORI, NUM = Object.assign({}, P.SG_FANTA_NUMERI || {}); Object.keys((P.SG_FANTA_CAMPO || {}).calciatori || {}).forEach(function (k) { if (NUM[k] == null) NUM[k] = P.SG_FANTA_CAMPO.calciatori[k][2]; });
      if (!FIS || Object.keys(FIS).length !== 20) no("non c'è l'album fisso di oggi (data/album-oggi.js)");
      // 1. l'ordine dell'album fisso: in ogni squadra P, D, C, A e dentro il ruolo per numero di maglia (chi non l'ha in fondo)
      var male = [], num = function (v) { var n = NUM[v]; return Array.isArray(n) ? n[0] : n; };
      Object.keys(FIS).forEach(function (sq) { var l = FIS[sq], ru = "PDCA";
        for (var i = 1; i < l.length; i++) { var a = l[i - 1].split("|"), b = l[i].split("|"); if (ru.indexOf(a[0]) > ru.indexOf(b[0])) male.push(sq + ": " + l[i]); else if (a[0] === b[0]) { var na = num(a[1] + " (" + sq + ")"), nb = num(b[1] + " (" + sq + ")"); if (na != null && nb != null && na > nb) male.push(sq + ": " + l[i]); else if (na == null && nb != null) male.push(sq + ": " + l[i]); } } });
      if (male.length) no("ordine dell'album: " + male.slice(0, 4).join(" · "));
      // 2. cambia il listone: escono Martinez L. (che hai) e Bisseck (che non hai); Barella «entra dopo»
      function togli(k) { ["P", "D", "C", "A"].forEach(function (r) { ["A", "B", "C"].forEach(function (f) { var l = (DAT[r] || {})[f]; if (l) { var j = l.indexOf(k); if (j >= 0) l.splice(j, 1); } }); }); }
      var salvaD = JSON.stringify(DAT), salvaF = JSON.stringify(FIS);
      togli("Martinez L. (Inter)"); togli("Bisseck (Inter)"); FIS.Inter = FIS.Inter.filter(function (v) { return v !== "C|Barella"; });
      try {
        await apriCatalogo(P, "oggi");
        if (qa(P, ".cat-sq").length !== 20) no("nel catalogo ci sono " + qa(P, ".cat-sq").length + " sezioni (volute le 20 squadre, niente aggiornamenti in fondo)");
        await salta(P, "Inter");
        var bis = carta(P, "Inter", "Bisseck"); if (!bis || bis.querySelector(".cat-pkv")) no("Bisseck (uscito, non preso) ha ancora la scatolina 📦 (dal 29 dic 2026 tutte si trovano solo nei pacchetti: la scatolina non c'è più)");
        if (/Solo nei pacchetti/.test(bis.textContent)) no("sulla sagoma di Bisseck c'è ancora la scritta «Solo nei pacchetti»");
        bis.click(); await W.dorme(200); if (!/Solo nei pacchetti/.test(testo(P, ".lb-fum"))) no("il fumetto di Bisseck non dice «Solo nei pacchetti»");
        var mar = carta(P, "Inter", "Martinez L."); if (!mar || !mar.querySelector(".lb-fig") || !mar.__c.esce) no("Martinez L. (uscito, preso) non resta al suo posto con la figurina");
        var si = sezione(P, "Inter"), bar = carta(P, "Inter", "Barella");
        // 9 dic 2026: il primo posto libero dell'Inter è il 245, ma prima di Barella passano gli arrivi veri scritti in data/album-arrivi.js
        var arrInter = ((P.SG_ALBUM_ARRIVI || {}).oggi || {}).Inter || [], nBar = 245 + arrInter.length;
        if (!bar || !bar.__c.arrivo || bar.__c.num !== nBar) no("Barella (arrivato dopo) non ha il n. " + nBar + " (" + (bar && bar.__c.num) + ")");
        var l = si.__lista, ib = l.indexOf(bar.__c); if (ib < 0 || l.slice(0, ib).some(function (c) { return "PDCA".indexOf(c.ruolo) > 2; }) || l.slice(ib + 1).some(function (c) { return "PDCA".indexOf(c.ruolo) < 2; })) no("Barella non è tra i centrocampisti dell'Inter");
        x.push("Inter «" + si.querySelector(".cat-tit .lb-conto .n").textContent + "»: Barella arrivato dopo tra i centrocampisti (n. " + nBar + "), Martinez L. al suo posto, Bisseck senza scatolina");
      } finally { var D0 = JSON.parse(salvaD), F0 = JSON.parse(salvaF); Object.keys(D0).forEach(function (k) { DAT[k] = D0[k]; }); Object.keys(F0).forEach(function (k) { FIS[k] = F0[k]; }); }
      var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    } finally { W.__statFinte = null; }
    return x.join(" · ");
  } });


  // ---- 📦 i pacchetti (29 nov 2026): aiuti delle prove ----
  function statConSpia(stat, salvate) {
    function metti(kv, somma) { var k = kv[0].split("."), o = stat; for (var i = 0; i < k.length - 1; i++) o = o[k[i]] = o[k[i]] || {}; o[k[k.length - 1]] = somma ? (o[k[k.length - 1]] || 0) + kv[1] : kv[1]; }
    W.__statFinte = function (nome, g) { return g === "astafanta" ? stat : {}; };
    W.__spiaProgressi = function (nome, a) { if (salvate) salvate.push({ nome: nome, incr: a[2] || [], set: a[4] || [] }); (a[2] || []).forEach(function (kv) { metti(kv, true); }); (a[4] || []).forEach(function (kv) { metti(kv, false); }); };
  }
  async function gesto(P, el, da, a, passi) {   // il dito: da [x,y] a [x,y] in frazioni del rettangolo di el, sulla scena dei pacchetti
    var sc = q(P, ".pk-scena"), r = el.getBoundingClientRect(), id = 9, n = passi || 8;
    function ev(t, k) { var x = r.left + r.width * (da[0] + (a[0] - da[0]) * k), y = r.top + r.height * (da[1] + (a[1] - da[1]) * k); (document.elementFromPoint ? sc : sc).dispatchEvent(new P.PointerEvent(t, { bubbles: true, pointerId: id, clientX: x, clientY: y, button: 0 })); }
    ev("pointerdown", 0); for (var k = 1; k <= n; k++) { await W.dorme(25); ev("pointermove", k / n); } await W.dorme(60); ev("pointerup", 1);
  }
  async function apriPacchetti(P) { await apriCatalogo(P, "oggi"); if (!q(P, ".cat-riga .pkb")) no("nel catalogo non c'è il tasto dei pacchetti"); q(P, ".cat-riga .pkb").click(); if (!await W.aspetta(function () { return q(P, ".lb-pk .pk-piede button") || q(P, ".pk-mazzo") || q(P, ".pk-nastro"); }, 5000)) no("la schermata dei pacchetti non si apre"); }
  function tasto(P, re) { return qa(P, ".pk-piede button").filter(function (b) { return re.test(b.textContent); })[0]; }

  COPIONE.aggiungi("al5", { nome: "Pacchetti: i due tasti, si striscia (il tocco non basta), 3 carte salvate prima dell'animazione, il mazzetto si gira e si butta, «Aprili tutti» a onda, l'ordine a caso, i doppioni ×N, il metallo che sale", fai: async function () {
    var x = [], stat = { al_oggi: {}, pk: { oggi: 3 } }, salvate = [], migliori = [0, 0, 0, 0, 0];
    statConSpia(stat, salvate);
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      pulisciViste(P); try { P.localStorage.removeItem("sg-pk-visto"); } catch (e) {}
      var id = function (k) { return "fc" + P.SG_FANTA_IDS[k]; };
      var oro = null; P.SG_ALBUM_OGGI.Inter.forEach(function (v) { var c = { nome: v.slice(2), squadra: "Inter", ruolo: v[0] }; if (!oro && P.__FASCIA(c) === "oro") oro = c; });
      stat.al_oggi[id(oro.nome + " (Inter)")] = [1, 20, 20, 20, 0, 0, 1, 60, 60, 0, 0, 0, 0, 0, 60, "2026-11-20|Lecce|0", 0, 0];
      stat.al_oggi[id("Thuram (Inter)")] = [0, 0, 0, 0, 1, 0, 1, 60, 60, 0, 0, 0, 0, 0, 60, "2026-11-21|Torino|0"];
      stat.al_oggi[id("Barella (Inter)")] = [1, 14, 14, 14, 0, 0, 1, 65, 75, 0, 1, 0, 0, 0, 75, "2026-11-20|Lecce|0", 1, 3];   // (×4: 1 all'asta + 3 nei pacchetti)
      P.SG_PROVA_PACCO = function (pacchi) { pacchi.forEach(function (l) { var m = l.map(function (o) { return ["bronzo", "argento", "oro"].indexOf(o.met); }), best = Math.max.apply(null, m); if (m.filter(function (y) { return y === best; }).length === 1) migliori[m.indexOf(best)]++; }); return pacchi; };
      // 1. il pallino sui Trofei, lo scaffale e il catalogo con 📦 3, «⬆ ora è oro» nella scheda (non nella griglia), i doppioni ×4, i due simbolini
      P.SGCuore.schermataSfide(); await W.dorme(300);
      if (testo(P, ".alb-tab .alb-pallino") !== "3") no("il pallino dei pacchetti sui Trofei dice «" + testo(P, ".alb-tab .alb-pallino") + "»");
      await apriScaffale(P); if (testo(P, ".cat-cop[data-stag=oggi] .cat-pk") !== "📦 3") no("sulla copertina di oggi: «" + testo(P, ".cat-cop[data-stag=oggi] .cat-pk") + "»");
      await apriCatalogo(P, "oggi"); if (testo(P, ".cat-riga .pkb") !== "📦 3") no("nel catalogo: «" + testo(P, ".cat-riga .pkb") + "»");
      await salta(P, "Inter");
      var co = carta(P, "Inter", oro.nome); if (!co || co.__c.metFisso !== "bronzo" || /ora è/.test(co.textContent)) no(oro.nome + ": la carta non è bronzo, o nella griglia c'è ancora «ora è oro»");
      co.click(); await W.dorme(300); if (!/ora è oro/.test(testo(P, ".alb-foglio"))) no(oro.nome + ": nella scheda manca «⬆ ora è oro»"); q(P, ".alb-foglio .ask-x").click(); await W.dorme(200);
      var ba = carta(P, "Inter", "Barella"); if (!ba || !ba.querySelector(".lb-copie") || ba.querySelector(".lb-copie").textContent !== "×4") no("Barella non ha «×4» (" + (ba && ba.textContent) + ")");
      if (!ba.querySelector(".cat-come.due") || ba.querySelectorAll(".cat-come svg").length !== 2) no("Barella (asta e pacchetti) non ha i due simbolini");
      x.push("Barella ×4 coi due simbolini");
      // 2. la schermata dei pacchetti: i due tasti
      await apriPacchetti(P);
      if (!tasto(P, /Apri 1/) || !tasto(P, /Aprili tutti \(3\)/)) no("i due tasti: " + qa(P, ".pk-piede button").map(function (b) { return b.textContent; }).join(" | "));
      // 3. «Apri 1»: si salva SUBITO (prima della striscia): 3 carte, i pacchetti a 2, l'ultimo aperto
      var prima = salvate.length; tasto(P, /Apri 1/).click();
      if (!await W.aspetta(function () { return q(P, ".pk-busta"); }, 5000)) no("il pacchetto non arriva");
      var sv = salvate.slice(prima); if (sv.length !== 1) no("salvataggi prima della striscia: " + sv.length + " (voluto 1)");
      if (stat.pk.oggi !== 2 || !stat.pkUltimo || pkP(stat).length !== 1 || pkP(stat)[0].length !== 5) no("dopo «Apri 1»: pacchetti " + stat.pk.oggi + ", ultimo " + JSON.stringify(stat.pkUltimo).slice(0, 80));
      // 4. un tocco non basta; la striscia sì
      var b = q(P, ".pk-busta"); await gesto(P, b, [0.5, 0.5], [0.5, 0.5], 1); await W.dorme(400);
      if (q(P, ".pk-mazzo")) no("un tocco ha aperto il pacchetto");
      await gesto(P, b, [0.05, 0.14], [0.95, 0.14]);
      if (!await W.aspetta(function () { return qa(P, ".pk-mazzo .pk-carta").length === 5; }, 5000)) no("strisciando non escono le 5 carte");
      if (!await W.aspetta(function () { return q(P, ".pk-mazzo .pk-carta.girata"); }, 2500)) no("la prima carta non si vede subito");   // (29 nov 2026: le carte escono dal pacchetto, poi la prima si scopre; l'oro aspetta mezzo secondo)
      // 5. il mazzetto di faccia: trascinando piano si sbircia (non si butta), strisciando si butta; 5 volte; poi il riassunto
      var mz0 = q(P, ".pk-mazzo"); await W.dorme(400); var prima5 = qa(P, ".pk-mazzo .pk-carta").length; await gesto(P, mz0, [0.4, 0.5], [0.62, 0.5], 14); await W.dorme(500);
      if (qa(P, ".pk-mazzo .pk-carta").length !== prima5) no("sbirciando piano la carta è volata via");
      for (var k = 0; k < 5; k++) {
        var mz = q(P, ".pk-mazzo"); await W.dorme(450);
        if (!await W.aspetta(function () { return q(P, ".pk-mazzo .pk-carta.girata"); }, 3000)) no("la carta " + (k + 1) + " non si vede");
        await gesto(P, mz, [0.3, 0.5], [1.1, 0.5]); await W.dorme(600);
      }
      if (!await W.aspetta(function () { return q(P, ".pk-somma"); }, 4000)) no("niente riassunto dopo le 5 carte");
      if (!/5 figurine/.test(testo(P, ".pk-somma")) || qa(P, ".pk-griglia .pk-carta").length !== 5) no("il riassunto: «" + testo(P, ".pk-somma") + "»");
      if (!qa(P, ".pk-griglia .pk-carta.nuova").length) no("nel pacchetto nessuna «NUOVA!» (la 1ª scelta è sempre nuova)");
      x.push("Apri 1: " + testo(P, ".pk-somma"));
      // 6. «Aprili tutti» con 60 pacchetti in più: una striscia, l'onda (un tocco salta alla fine), il nastro, il riassunto
      stat.pk.oggi += 60; var tt = tasto(P, /Aprili tutti/); if (!tt) no("dopo il riassunto non c'è «Aprili tutti»"); tt.click();
      if (!await W.aspetta(function () { return q(P, ".pk-fila"); }, 6000)) no("la fila dei pacchetti non arriva");
      if (qa(P, ".pk-fila .pk-busta").length > 6) no("in fila più di 6 pacchetti: " + qa(P, ".pk-fila .pk-busta").length);
      await gesto(P, q(P, ".pk-fila"), [0.05, 0.14], [1.1, 0.14]); await W.dorme(700);
      await gesto(P, q(P, ".pk-scena"), [0.5, 0.5], [0.5, 0.5], 1);   // (un tocco: alla fine dell'onda)
      if (!await W.aspetta(function () { return q(P, ".pk-nastro"); }, 6000)) no("dopo l'onda non si scorrono le carte");
      await gesto(P, q(P, ".pk-nastro"), [0.8, 0.5], [0.2, 0.5]); await W.dorme(500);
      if (!/^2 \/ 310/.test(testo(P, ".pk-scena .pk-dito"))) no("scorrendo: «" + testo(P, ".pk-scena .pk-dito") + "»");
      tasto(P, /riassunto/).click(); if (!await W.aspetta(function () { return /310 figurine/.test(testo(P, ".pk-somma")); }, 4000)) no("il riassunto di tutti: «" + testo(P, ".pk-somma") + "»");
      if (stat.pk.oggi !== 0) no("pacchetti alla fine: " + stat.pk.oggi);
      x.push("Aprili tutti: " + testo(P, ".pk-somma"));
      // 7. l'ordine a caso: la carta migliore (quando ce n'è una sola) sta in ogni posto, nessuno ne ha più di metà (29 nov 2026: prima voleva almeno il 9% in ogni posto, e con circa 30 pacchetti a volte falliva per puro caso)
      var tot = migliori.reduce(function (a, b) { return a + b; }, 0);
      if (tot < 20 || migliori.some(function (y) { return y < 1 || y > tot * 0.5; })) no("dove sta la carta migliore nei pacchetti: " + migliori.join("/"));
      x.push("la migliore al 1°…5° posto: " + migliori.join("/"));
      // 8. il metallo che sale (come ricomprato): «⬆ Oro!» una volta
      qa(P, ".pk-piede button").pop().click(); await W.dorme(600);
      stat.al_oggi[id(oro.nome + " (Inter)")][16] = 2;
      q(P, ".cat-riga .ind").click(); await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000); await apriCatalogo(P, "oggi"); await salta(P, "Inter");
      if (!await W.aspetta(function () { return /Oro!/.test(testo(P, ".lb-su")); }, 60000)) no("niente festa «⬆ Oro!» quando il metallo sale");   // (prima volano le figurine nuove dei pacchetti)
      await W.aspetta(function () { return !album(P).cat.festeggia; }, 90000);
      // 9. per numero di copie: in cima quella con più copie
      await ordina(P, "copie"); var copieDi = function (x) { return x ? (x[17] || 0) + (x[25] === 0 || x[25] === 3 ? 1 : 0) : 0; }, cas4 = qa(P, ".cat-lista .lb-cas").slice(0, 4), cc = cas4.map(function (b) { return copieDi(b.__c.x); });   // (29 nov 2026: le copie dai DATI. Il «×N» c'è solo sulle carte già viste: quelle appena trovate nei pacchetti arrivano col loro volo, e prima la prova le leggeva vuote, a volte sì e a volte no)
      cas4.forEach(function (b) { var e = b.querySelector(".lb-copie"); if (b.querySelector(".lb-fig") && copieDi(b.__c.x) >= 2 && (!e || e.textContent !== "×" + copieDi(b.__c.x))) no(b.__c.nome + ": già nell'album ma il «×» dice «" + (e ? e.textContent : "niente") + "» (voluto ×" + copieDi(b.__c.x) + ")"); });
      if (!cc[0] || cc.some(function (n, i) { return i && n > cc[i - 1]; })) no("per copie l'ordine in cima è " + cc.join(", "));
      senzaScelte(P);
      x.push("per copie: in cima ×" + cc.join(", ×"));
      var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    } finally { W.__statFinte = null; W.__spiaProgressi = null; }
    return x.join(" · ");
  } });

  COPIONE.aggiungi("al6", { nome: "Sullo stesso telefono niente figurine, niente numeri e niente pacchetti (solo online); la riga «si vincono online»", fai: async function () {
    var cap = {}, orig = COPIONE.aggiungi, album = [], pacchi = [], interno = null, riga = false;
    COPIONE.aggiungi = function (n, s) { cap[n] = s; return orig(n, s); };
    try { await COPIONE.carica("preferiti/asta-trofei.js"); } finally { COPIONE.aggiungi = orig; }
    if (!cap.tf2) no("non trovo la prova tf2");
    Object.defineProperty(W, "__spiaProgressi", { configurable: true, get: function () { return interno && function (nome, a, w) {
      [].slice.call(a[2] || []).forEach(function (kv) { if (/^pk\./.test(kv[0])) pacchi.push(kv); });
      [].slice.call(a[4] || []).forEach(function (kv) { if (/^al_|^pk/.test(kv[0])) album.push(kv[0]); });
      return interno(nome, a, w);
    }; }, set: function (f) { interno = f; } });
    try { localStorage.removeItem("sg-alb-solo-online"); } catch (e) {}
    var guarda = setInterval(function () { var w = W.finestra("Paky"); if (w && !w.__pulito) { w.__pulito = 1; try { w.localStorage.removeItem("sg-alb-solo-online"); } catch (e) {} } if (w && [].some.call(w.document.querySelectorAll(".avviso-trofeo"), function (b) { return /si vincono online/.test(b.textContent); })) riga = true; }, 200);
    try {
      var r = await cap.tf2.fai(); await W.aspetta(function () { return riga; }, 20000);
      if (album.length) no("sullo stesso telefono salvati nell'album: " + album.slice(0, 3).join(", "));
      if (pacchi.length) no("sullo stesso telefono un pacchetto: " + JSON.stringify(pacchi));
      if (!riga) no("niente riga «📒 Figurine e pacchetti si vincono online»");
      return "tf2: " + String(r).slice(0, 80) + "… · niente album né pacchetti, la riga «si vincono online»";
    } finally { clearInterval(guarda); delete W.__spiaProgressi; W.__spiaProgressi = null; }
  } });

  COPIONE.aggiungi("al7", { nome: "Pacchetti: la pagina si ricarica a metà apertura → riaprendo, lo stesso pacchetto («Ecco il pacchetto che stavi aprendo»), niente perso né rimescolato", fai: async function () {
    var stat = { al_oggi: {}, pk: { oggi: 2 } }; statConSpia(stat);
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      pulisciViste(P); try { P.localStorage.removeItem("sg-pk-visto"); } catch (e) {}
      await apriPacchetti(P); tasto(P, /Apri 1/).click(); if (!await W.aspetta(function () { return q(P, ".pk-busta"); }, 5000)) no("il pacchetto non arriva");
      var ids = pkP(stat)[0].map(function (q0) { return q0[0]; }).join(","); if (stat.pk.oggi !== 1) no("pacchetti dopo «Apri 1»: " + stat.pk.oggi);
      // la pagina si ricarica (un telefono nuovo con lo stesso profilo e la stessa memoria)
      P = await W.apriTel("Paky", { x: 0 }); if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      await apriPacchetti(P);
      if (!/stavi aprendo/.test(testo(P, ".pk-ritrovato"))) no("riaprendo non c'è «Ecco il pacchetto che stavi aprendo»");
      var vis = qa(P, ".pk-mazzo .pk-carta").map(function (n) { return n.__o.id; }).join(",");
      if (vis !== ids) no("le carte ritrovate («" + vis + "») non sono quelle salvate («" + ids + "»)");
      if (stat.pk.oggi !== 1) no("ricaricando i pacchetti sono " + stat.pk.oggi + " (voluto 1)");
      return "dopo la ricarica: lo stesso pacchetto (" + ids.split(",").length + " carte), pacchetti " + stat.pk.oggi;
    } finally { W.__statFinte = null; W.__spiaProgressi = null; }
  } });

  COPIONE.aggiungi("al8", { nome: "Pacchetti: due telefoni con lo stesso profilo aprono insieme → nessun pacchetto aperto due volte né perso", fai: async function () {
    var stat = { al_oggi: {}, pk: { oggi: 5 } }, salvate = []; statConSpia(stat, salvate);
    try {
      var A1 = await W.apriTel("Paky", { x: 0 }), A2 = await W.apriTel("Paky2", { x: 1 });
      [A1, A2].forEach(function (P) { pulisciViste(P); });
      for (var P of [A1, A2]) { if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); }); await apriPacchetti(P); }
      var t1 = tasto(A1, /Aprili tutti/), t2 = tasto(A2, /Aprili tutti/); if (!t1 || !t2) no("«Aprili tutti» non c'è su tutti e due");
      t1.click(); t2.click(); await W.dorme(1500);
      var aperti = salvate.map(function (s) { var p = s.set.filter(function (kv) { return kv[0] === "pkUltimo"; })[0]; return p ? pkP({ pkUltimo: p[1] }).length : 0; }), somma = aperti.reduce(function (a, b) { return a + b; }, 0);
      if (somma !== 5) no("pacchetti aperti in tutto " + somma + " (" + aperti.join(" + ") + ", voluto 5)");
      if (stat.pk.oggi !== 0) no("pacchetti rimasti " + stat.pk.oggi);
      var secondo = A2.document.querySelector(".pk-fila") ? "l'onda" : testo(A2, ".pk-scena");
      return "aperti " + aperti.join(" + ") + " = 5, rimasti 0; sul secondo telefono: «" + secondo.slice(0, 60) + "»";
    } finally { W.__statFinte = null; W.__spiaProgressi = null; }
  } });

  COPIONE.aggiungi("al9", { nome: "Pacchetti: il tetto del giorno (10), poi «torna domani»; il giorno dopo si riparte", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0 }); if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
    var g = P.SGCuore.giochi.filter(function (y) { return y.id === "astafanta"; })[0], pr = g.provaAlbum, oggi = pr.dataOggi();
    var a = pr.pacchettoDiOggi({}), b = pr.pacchettoDiOggi({ pkGiorno: oggi + "|9" }), c = pr.pacchettoDiOggi({ pkGiorno: oggi + "|10" }), d = pr.pacchettoDiOggi({ pkGiorno: "2020-1-1|10" });
    if (!a.ok || a.set[0][1] !== oggi + "|1") no("il primo pacchetto del giorno: " + JSON.stringify(a));
    if (!b.ok || b.set[0][1] !== oggi + "|10") no("il decimo: " + JSON.stringify(b));
    if (c.ok) no("l'undicesimo dovrebbe essere «torna domani»: " + JSON.stringify(c));
    if (!d.ok) no("il giorno dopo si deve ripartire: " + JSON.stringify(d));
    return "tetto " + pr.PK_GIORNO + " al giorno: 1°, 10° sì, 11° no, il giorno dopo sì";
  } });
  // al10 (29 nov 2026, il proprietario: «aprire l'album non mi soddisfa per niente… sfogliarlo ci vuole una vita») Lo scaffale su 360x640 e
  //  360x780: ogni copertina (oggi e 2017-18) ha le scritte dentro la cornice e intere, i 4 calciatori arrivano e di ognuno si vede più di metà
  //  corpo (pixel veri dei busti), il conto; le stagioni mai giocate spente; il tocco accende le luci e in meno di un secondo apre il catalogo.
  COPIONE.aggiungi("al10", { nome: "Album: lo scaffale, ogni copertina con le scritte dentro e i 4 calciatori visibili, le stagioni mai giocate spente, il tocco apre il catalogo in meno di un secondo", fai: async function () {
    var x = [], stat = {}; W.__statFinte = function (nome, g) { return g === "astafanta" ? stat : {}; };
    try {
      for (var m of [[360, 640], [360, 780]]) {
        var P = await W.apriTel("Paky", { x: 0 }); if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
        var d = datiFinti(P); stat.al_oggi = d.st.al_oggi; stat.al_201718 = d.st.al_201718; pulisciViste(P); senzaScelte(P);
        var fr = document.getElementById("tel-Paky"); fr.style.width = m[0] + "px"; fr.style.height = m[1] + "px"; P.dispatchEvent(new P.Event("resize")); await W.dorme(300);
        await apriScaffale(P);
        for (var stag of ["oggi", "2017-18"]) {
          var t = q(P, ".cat-cop[data-stag='" + stag + "']"), gr = q(P, ".cat-scaff"); gr.scrollTop = Math.max(0, t.offsetTop - 10);
          if (!await W.aspetta(function () { return t.querySelectorAll(".cat-bu canvas").length === 4; }, 25000)) no(m.join("x") + " " + stag + ": i 4 calciatori della copertina non arrivano");
          await W.dorme(600);
          var tr = t.getBoundingClientRect(), cor = { left: tr.left + 5, right: tr.right - 5, top: tr.top + 5, bottom: tr.bottom - 5 }, fuori = [];
          [].forEach.call(t.querySelectorAll(".cat-an small, .cat-an b, .cat-an i, .cat-pc, .cat-pk"), function (e) { var r = e.getBoundingClientRect(); if (r.width && (r.left < cor.left - 1 || r.right > cor.right + 1 || r.top < cor.top - 1 || r.bottom > cor.bottom + 1)) fuori.push("«" + e.textContent + "» fuori dalla cornice"); if (e.scrollWidth > e.clientWidth + 1) fuori.push("«" + e.textContent + "» tagliato"); });
          if (!/^\d+ \/ \d{3}$/.test(testo(P, ".cat-cop[data-stag='" + stag + "'] .cat-pc"))) fuori.push("il conto dice «" + testo(P, ".cat-cop[data-stag='" + stag + "'] .cat-pc") + "»");
          // di ognuno più di metà corpo: dietro la 2ª (c1), poi la 3ª e la 4ª (c2, c3), davanti la campione (c0)
          var dati = [".c1", ".c2", ".c3", ".c0"].map(function (c) { var cv = t.querySelector(".cat-bu " + c + " canvas"); return { c: cv, r: cv.getBoundingClientRect(), d: cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data }; });
          var alfa = function (z, px, py) { var a = Math.floor((px - z.r.left) / z.r.width * z.c.width), b = Math.floor((py - z.r.top) / z.r.height * z.c.height); return a < 0 || b < 0 || a >= z.c.width || b >= z.c.height ? 0 : z.d[(b * z.c.width + a) * 4 + 3]; };
          var vis = dati.map(function (z, io) { var tot = 0, vede = 0; for (var i = 0; i < 40; i++) for (var j = 0; j < 40; j++) { var px = z.r.left + (i + .5) / 40 * z.r.width, py = z.r.top + (j + .5) / 40 * z.r.height; if (alfa(z, px, py) < 128) continue; tot++; if (!dati.slice(io + 1).some(function (y) { return alfa(y, px, py) >= 128; })) vede++; } return tot ? Math.round(vede / tot * 100) : 0; });
          var dove = m.join("x") + " " + stag;
          if (fuori.length) no(dove + ": " + fuori.join(" · "));
          if (vis.some(function (v) { return v <= 50; })) no(dove + ": un calciatore è nascosto (si vede " + vis.join("%, ") + "%)");
          x.push(dove + " visti " + vis.join("/") + "%");
        }
        if (!q(P, ".cat-cop[data-stag='2016-17']").classList.contains("spento")) no("la 2016-17 (mai giocata) non è spenta");
        // il tocco: le luci e il catalogo in meno di un secondo
        q(P, ".cat-scaff").scrollTop = 0; var t0 = performance.now(); q(P, ".cat-cop[data-stag=oggi]").click();
        await W.aspetta(function () { return q(P, ".cat-lista .cat-sq"); }, 5000); var ms = Math.round(performance.now() - t0);
        if (ms > 1000) no(m.join("x") + ": dal tocco al catalogo " + ms + " ms (voluto meno di un secondo)");
        x.push("tocco → catalogo " + ms + " ms");
      }
    } finally { W.__statFinte = null; }
    return "scritte dentro, calciatori visibili, spente le mai giocate; " + x.join(" · ");
  } });
  // al11 (29 nov 2026) Il suono: solo il cartone della copertina quando si apre (le pagine non si girano più: i loro suoni non si scaricano);
  //  la vibrazione: una sola al tocco della copertina (quella del cuore: è un tasto), nessuna né suoni mentre si scorre il catalogo.
  COPIONE.aggiungi("al11", { nome: "Album: il suono del cartone quando si apre una copertina (solo quello), una vibrazione sola al tocco, niente mentre si scorre", fai: async function () {
    var stat = {}; W.__statFinte = function (nome, g) { return g === "astafanta" ? stat : {}; };
    try {
      var P = await W.apriTel("Paky", { x: 0 }); if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      var d = datiFinti(P); stat.al_oggi = d.st.al_oggi; pulisciViste(P); senzaScelte(P);
      var S = album(P).suoni, vib = [], son = [];
      P.navigator.vibrate = function (p) { vib.push([P.performance.now(), p]); return true; };
      S.spia = function (tipo, k) { son.push({ tipo: tipo, k: k, t: P.performance.now() }); };
      await apriScaffale(P);
      if (!await W.aspetta(function () { return S.b.copertina; }, 15000)) no("il suono della copertina non arriva");
      await W.dorme(300); vib = []; son = [];
      q(P, ".cat-cop[data-stag=oggi]").click(); await W.aspetta(function () { return q(P, ".cat-lista .cat-sq"); }, 5000); await W.dorme(300);
      if (son.length !== 1 || son[0].tipo !== "copertina") no("al tocco della copertina i suoni sono " + JSON.stringify(son.map(function (s) { return s.tipo; })) + " (voluto: il cartone)");
      if (vib.length !== 1 || vib[0][1] > 15) no("al tocco della copertina le vibrazioni sono " + JSON.stringify(vib.map(function (v) { return v[1]; })) + " (voluta una, leggera)");
      if (Object.keys(S.b).some(function (k) { return k !== "copertina"; })) no("si scaricano anche i suoni delle pagine: " + Object.keys(S.b).join(", "));
      // scorrere: niente suoni, niente vibrazioni
      vib = []; son = []; var L = q(P, ".cat-lista");
      for (var i = 0; i < 25; i++) { L.scrollTop += 120; await W.dorme(40); }
      await W.dorme(600);
      if (vib.length || son.length) no("scorrendo: vibrazioni " + vib.length + ", suoni " + son.length);
      return "il cartone al tocco (un suono, una vibrazione leggera), solo quel suono scaricato; scorrendo niente";
    } finally { W.__statFinte = null; if (P) album(P).suoni.spia = null; }
  } });
  // al12 (29 nov 2026, il proprietario sul suo Samsung con la v471: «📦 Il pacchetto non si è aperto… riprova», sempre) la scrittura del
  //  pacchetto rispetta le regole del Firestore VERO: nessuna lista dentro una lista («Nested arrays are not supported»: l'ultimo pacchetto
  //  aperto era una lista di liste di liste e la transazione falliva sempre; i telefoni finti la accettavano). Si prendono 1 e 3 pacchetti
  //  con una transazione finta che fa lo stesso controllo del Firestore, poi la ricarica a metà li ritrova uguali (anche col formato di prima).
  //  Con Firebase vero: D:/SG-album-prove/pacchetto-firestore/verifica.js.
  COPIONE.aggiungi("al12", { nome: "Pacchetti: la scrittura che va al Firestore vero non ha liste dentro le liste (online il pacchetto non si apriva mai)", fai: async function () {
    var stat = { pk: { oggi: 4 } }, x = [];
    W.__statFinte = function (nome, g) { return g === "astafanta" ? stat : {}; };
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      var pr = P.SGCuore.giochi.filter(function (y) { return y.id === "astafanta"; })[0].provaAlbum;
      function dentro(v, dove) {   // come il Firestore: un array non può contenere un array; niente undefined, niente funzioni
        if (v === undefined || typeof v === "function") no("valore non valido per il Firestore in " + dove);
        if (Array.isArray(v)) v.forEach(function (y, i) { if (Array.isArray(y)) no("lista dentro una lista in " + dove + "[" + i + "] (il Firestore vero la rifiuta)"); dentro(y, dove + "[" + i + "]"); });
        else if (v && typeof v === "object") Object.keys(v).forEach(function (k) { dentro(v[k], dove + "." + k); });
      }
      var vera = P.SGNube.transazioneStat, campi = 0;
      P.SGNube.transazioneStat = function (g, fn) {
        var e = fn(JSON.parse(JSON.stringify(stat))); if (!e) return Promise.resolve(null);
        e.set.forEach(function (kv) { dentro(kv[1], "stat." + g + "." + kv[0]); campi++; var o = stat, k = kv[0].split("."); for (var i = 0; i < k.length - 1; i++) o = o[k[i]] = o[k[i]] || {}; o[k[k.length - 1]] = JSON.parse(JSON.stringify(kv[1])); });
        return Promise.resolve(e);
      };
      try {
        var e1 = await pr.prendi(null, 1); if (!e1 || e1.uscite.length !== 5) no("1 pacchetto: carte " + (e1 && e1.uscite.length));
        var e3 = await pr.prendi(null, 3); if (!e3 || e3.n !== 3 || e3.uscite.length !== 15) no("3 pacchetti: " + (e3 && e3.n) + " pacchetti, " + (e3 && e3.uscite.length) + " carte");
        if (stat.pk.oggi !== 0) no("pacchetti rimasti " + stat.pk.oggi + " (voluti 0)");
        if (typeof stat.pkUltimo.p !== "string") no("l'ultimo pacchetto aperto non è un testo: " + typeof stat.pkUltimo.p);
        x.push("1 + 3 pacchetti, " + campi + " campi scritti, nessuna lista dentro una lista");
      } finally { P.SGNube.transazioneStat = vera; }
      var ids = JSON.parse(stat.pkUltimo.p).map(function (l) { return l.map(function (q) { return q[0]; }).join(","); }).join(" | ");
      var att = e3.pacchi.map(function (l) { return l.map(function (o) { return o.id; }).join(","); }).join(" | ");
      if (ids !== att) no("l'ultimo aperto salvato non è quello aperto");
      x.push("l'ultimo aperto salvato uguale");
    } finally { W.__statFinte = null; }
    return x.join(" · ");
  } });

  // ===================== 📦🎁✨ 29 dic 2026: l'album solo dai pacchetti, il pupillo in regalo, la versione speciale =====================
  // al14 l'album si riempie solo dai pacchetti: la voce coi soli numeri (x[25] = 1) è una sagoma, quella di prima (presa giocando) resta, il
  //      pacchetto la attacca tenendo i numeri «con te» di prima; niente scatolina «solo nei pacchetti»; il fumetto non dice più «compralo all'asta»
  // al15 il pupillo in regalo: la riga della Mini Asta, la scelta che si apre da sola la prima volta (una volta), ‹ torna allo scaffale con la
  //      casella del regalo, la ricerca, «Ci penso» non salva, «Sì, è lui» salva UNA volta (un secondo salvataggio tiene il primo), la figurina
  //      olografica in oggi e in una stagione passata, la riga della Mini Asta torna «Il tuo album»
  // al16 la versione speciale online (la partita di tf1: Paky, Giulia, Luca + Bea che guarda): Giulia ha tutti i calciatori d'oro dai pacchetti
  //      (le arriva col join), a Paky chi tiene la partita dà il pupillo sulla sua prima carta; sugli altri telefoni la rosa all'asta, la giornata e
  //      le pagelle mostrano le carte speciali. opz.giro 1 o 2 cambia stile e misura di ogni telefono; opz.foto: le foto (W.__scatta)
  // al17 le foto della scelta del pupillo e della figurina olografica (PUP_OLO A e B) su 360x640 e 412x915 (solo con opz.foto)
  function misuraTel(w, l, h) { var fe = w.frameElement; fe.style.width = l + "px"; fe.style.height = h + "px"; try { w.dispatchEvent(new w.Event("resize")); } catch (e) {} }
  async function scattaTel(w, n) {
    if (!W.__conFoto) return; var fe = w.frameElement, tr0 = fe.style.transform, z0 = fe.style.zIndex; fe.style.transform = "none"; fe.style.zIndex = "9";
    var an = (w.document.getAnimations ? w.document.getAnimations() : []).filter(function (a) { return /^sp[AB]$/.test(a.animationName || ""); });   // (la luce che pulsa: la foto nel momento più acceso)
    an.forEach(function (a) { try { a.pause(); a.currentTime = a.effect.getTiming().duration; } catch (e) {} }); await W.dorme(160);
    var r = fe.getBoundingClientRect(); W.__scatta = { n: n, x: r.left, y: r.top, w: r.width, h: r.height }; await W.aspetta(function () { return !W.__scatta; }, 10000); W.__scatta = null; an.forEach(function (a) { try { a.play(); } catch (e) {} });
    fe.style.transform = tr0; fe.style.zIndex = z0;
  }
  COPIONE.aggiungi("al14", { nome: "📦 Album solo dai pacchetti: la voce coi soli numeri è una sagoma, quella di prima resta, il pacchetto la attacca coi numeri di prima", fai: async function () {
    var x = [], stat = { al_oggi: {}, pk: { oggi: 1 }, puScelto: "fc0" }, salvate = [];
    statConSpia(stat, salvate);
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      pulisciViste(P); senzaScelte(P); try { P.localStorage.removeItem("sg-pk-visto"); } catch (e) {}
      var id = function (k) { return "fc" + P.SG_FANTA_IDS[k]; }, iB = id("Barella (Inter)"), iL = id("Martinez L. (Inter)");
      if (!P.SG_FANTA_IDS["Martinez L. (Inter)"]) no("non trovo Martinez L. dell'Inter");
      stat.al_oggi[iB] = [1, 14, 14, 14, 0, 0, 1, 65, 75, 0, 1, 0, 0, 0, 75, "2026-11-20|Lecce|0", 1, 0, 5000000];   // (di prima: presa giocando, RESTA)
      stat.al_oggi[iL] = [1, 30, 30, 30, 0, 0, 3, 200, 230, 2, 0, 0, 0, 0, 90, "2026-12-29|Roma|2", -1, 0, 0, 0, 0, 0, 0, 0, 0, 1];   // (comprato all'asta dopo il 29 dic: solo i numeri)
      var g = P.SGCuore.giochi.filter(function (y) { return y.id === "astafanta"; })[0], rigaN = function () { var pk = stat.pk; stat.pk = {}; try { return P.SGCuore.rigaAlbum(g); } finally { stat.pk = pk; } }, riga = rigaN();   // (coi pacchetti da aprire la riga dice quelli)
      if (!riga || !/1 figurina/.test(riga.textContent)) no("la riga della Mini Asta non dice «1 figurina» (" + (riga && riga.textContent) + ")");
      await apriCatalogo(P, "oggi"); await salta(P, "Inter");
      var cb = carta(P, "Inter", "Barella"), cl = carta(P, "Inter", "Martinez L.");
      if (!cb || !cb.__c.x) no("Barella (presa giocando prima del 29 dic) non è più nell'album");
      if (!cb.querySelector(".cat-come")) no("Barella: manca il simbolino di come l'hai presa");
      if (!cl || cl.__c.x || !cl.querySelector(".lb-vuoto")) no("Martinez L. (solo i numeri, comprato all'asta) è nell'album come figurina");
      if (qa(P, ".cat-pkv").length) no("c'è ancora la scatolina «solo nei pacchetti» (" + qa(P, ".cat-pkv").length + ")");
      if (!/2 \//.test(testo(P, ".cat-riga")) && !/1 \//.test(testo(P, ".cat-riga"))) x.push("riga: " + testo(P, ".cat-riga"));
      cl.click(); await W.dorme(300); var tf = testo(P, ".lb-fum");
      if (/compralo all'asta|si attacca qui/i.test(tf) || !/pacchetti/.test(tf)) no("il fumetto di chi manca: «" + tf + "»");
      x.push("Barella resta, Martinez L. è una sagoma; fumetto «" + tf.slice(0, 60) + "»");
      P.SG_PROVA_PACCO = function (pacchi, ab) { var c = ab.tutte.filter(function (y) { return y.id === iL; })[0]; pacchi[0][0] = { c: c, id: iL, nuova: true, sale: false, met: c.met }; return pacchi; };
      var e = await album(P).prendi(null, 1); P.SG_PROVA_PACCO = null;
      var v = stat.al_oggi[iL]; if (!e || !e.uscite.length) no("il pacchetto non si apre");
      if (!e.uscite.filter(function (o) { return o.id === iL; })[0].nuova) no("Martinez L. non esce come NUOVA");
      if (!v || v[25] !== 2) no("dopo il pacchetto la voce di Martinez L. non dice «trovata in un pacchetto» (x[25] = " + (v && v[25]) + ")");
      if (!(v[18] > 0) || v[17] !== 1) no("dopo il pacchetto: quando " + v[18] + ", pacchetti " + v[17]);
      if (v[6] !== 3 || v[9] !== 2 || v[7] !== 200) no("i numeri «con te» di prima sono cambiati: partite " + v[6] + ", gol " + v[9] + ", voti " + v[7]);
      if (v[16] < 0) no("dopo il pacchetto il metallo preso è " + v[16]);
      var vb = stat.al_oggi[iB]; e.uscite.forEach(function (o) { var y = stat.al_oggi[o.id]; if (!y || (o.id !== iB && y[25] !== 2)) no(o.c.nome + ": voce dopo il pacchetto " + JSON.stringify(y)); });
      if (vb && vb[25] === 1) no("Barella è diventata «solo i numeri»");
      riga = rigaN(); var nn = (riga.textContent.match(/(\d+) figurin/) || [])[1];
      var attese = {}; attese[iB] = 1; e.uscite.forEach(function (o) { attese[o.id] = 1; });
      if (+nn !== Object.keys(attese).length) no("dopo il pacchetto la riga dice «" + riga.textContent + "» (volute " + Object.keys(attese).length + ")");
      q(P, ".cat-riga .ind").click(); await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000);
      var cc = testo(P, ".cat-cop[data-stag=oggi] .cat-pc"); if (!new RegExp("^" + Object.keys(attese).length + " / ").test(cc)) no("lo scaffale dice «" + cc + "» (volute " + Object.keys(attese).length + ")");
      await apriCatalogo(P, "oggi"); await salta(P, "Inter"); cl = carta(P, "Inter", "Martinez L.");
      if (!cl || !cl.__c.x) no("dopo il pacchetto Martinez L. non è nell'album");
      x.push("il pacchetto lo attacca coi numeri di prima (3 partite, 2 gol); scaffale «" + cc + "», riga «" + riga.textContent.replace(/\s+/g, " ").slice(0, 50) + "»");
      var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    } finally { W.__statFinte = null; W.__spiaProgressi = null; }
    return x.join(" · ");
  } });
  COPIONE.aggiungi("al15", { nome: "🎁 Il pupillo in regalo: la riga, la scelta (una volta, si apre da sola la prima volta), la conferma, salvato una volta, olografico in ogni stagione", fai: async function () {
    var x = [], stat = { al_oggi: {} }, salvate = [];
    statConSpia(stat, salvate);
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      var kReg = "sg-pup-regalo-" + (((P.SGNube.utente && P.SGNube.utente()) || {}).uid || "io");   // (la memoria dei telefoni finti ha un altro nome: la chiave si toglie per nome)
      pulisciViste(P); senzaScelte(P); P.localStorage.removeItem(kReg);
      if (!P.SGCuore.profiloVero()) no("il telefono finto non ha un profilo vero");
      var iL = "fc" + P.SG_FANTA_IDS["Martinez L. (Inter)"], g = P.SGCuore.giochi.filter(function (y) { return y.id === "astafanta"; })[0], riga = P.SGCuore.rigaAlbum(g);
      if (!riga || !/regalo/i.test(riga.textContent)) no("la riga della Mini Asta non offre il regalo (" + (riga && riga.textContent) + ")");
      riga.click(); if (!await W.aspetta(function () { return q(P, ".pup-sc .pup-c canvas"); }, 20000)) no("il tocco sulla riga non apre la scelta del pupillo");
      x.push("riga «" + riga.textContent.replace(/\s+/g, " ").slice(0, 40) + "» → la scelta");
      q(P, ".pup-sc .ind").click(); if (!await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000)) no("‹ dalla scelta non torna allo scaffale");
      await W.dorme(700); if (q(P, ".pup-sc")) no("tornato allo scaffale, la scelta si riapre da sola");
      if (!q(P, ".alb-regalo")) no("sullo scaffale manca la casella del regalo");
      // la prima volta dai Trofei (senza la riga) si apre da sola: un altro telefono, pulito
      P.localStorage.removeItem(kReg);
      P.SGCuore.apriAlbum(); if (!await W.aspetta(function () { return q(P, ".pup-sc"); }, 15000)) no("la prima volta la scelta non si apre da sola");
      q(P, ".pup-sc .ind").click(); await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000);
      P.SGCuore.apriAlbum(); await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000); await W.dorme(700);
      if (q(P, ".pup-sc")) no("la seconda volta la scelta si apre di nuovo da sola");
      q(P, ".alb-regalo").click(); if (!await W.aspetta(function () { return q(P, ".pup-sc .pup-c canvas"); }, 15000)) no("la casella del regalo non apre la scelta");
      var nSq = qa(P, ".pup-sqb").length; if (nSq !== 20) no("nella scelta ci sono " + nSq + " squadre");
      var inp = q(P, ".pup-cerca"); inp.value = "martinez l"; inp.dispatchEvent(new P.Event("input")); await W.dorme(700);
      var cel = qa(P, ".pup-c"); cel = cel.filter(function (c) { return c.getAttribute("data-id") === iL; }); if (!cel.length) no("cercando «martinez l»: " + cel.map(function (c) { return c.textContent; }).join(", "));
      cel[0].click(); await W.dorme(300);
      if (!q(P, ".pup-conf") || !/per sempre/.test(testo(P, ".pup-conf"))) no("la conferma non dice «per sempre»: " + testo(P, ".pup-conf"));
      if (!q(P, ".pup-conf .pup-olo")) no("nella conferma la figurina non è olografica");
      q(P, ".pup-tasti .sec").click(); await W.dorme(250); if (q(P, ".pup-conf") || stat.puScelto) no("«Ci penso» non chiude o salva lo stesso");
      cel[0].click(); await W.dorme(300); q(P, ".pup-si").click();
      if (!await W.aspetta(function () { return q(P, ".cat-scaff") && !q(P, ".pup-sc"); }, 8000)) no("dopo «Sì, è lui» non torna allo scaffale");
      if (stat.puScelto !== iL) no("salvato il pupillo «" + stat.puScelto + "» (voluto " + iL + ")");
      var nS = salvate.filter(function (s) { return s.set.some(function (kv) { return kv[0] === "puScelto"; }); }).length; if (nS !== 1) no("il pupillo salvato " + nS + " volte");
      if (q(P, ".alb-regalo")) no("scelto il pupillo, sullo scaffale c'è ancora il regalo");
      var e2 = await P.__astaSpec.pupSalva("fc1"); if (stat.puScelto !== iL || !e2 || e2.gia !== iL) no("un secondo salvataggio cambia il pupillo (" + stat.puScelto + ")");
      x.push("«Ci penso» non salva; «Sì, è lui» salva una volta; un secondo tentativo tiene il primo");
      await apriCatalogo(P, "oggi"); await salta(P, "Inter"); var cl = carta(P, "Inter", "Martinez L.");
      if (!cl || !cl.__c.x || !cl.__c.pup || !cl.querySelector(".pup-olo")) no("nell'album di oggi Martinez L. non è olografico");
      cl.click(); await W.dorme(500); if (!q(P, ".alb-foglio .pup-olo")) no("nella scheda la figurina non è olografica"); var ax = q(P, ".alb-foglio .ask-x"); if (ax) ax.click(); await W.dorme(200);
      q(P, ".cat-riga .ind").click(); await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000);
      await apriCatalogo(P, "2020-21"); await salta(P, "Inter"); var c2 = carta(P, "Inter", "Martinez L.") || carta(P, "Inter", "Lautaro");
      if (!c2 || !c2.__c.pup || !c2.querySelector(".pup-olo")) no("nel 2020-21 il pupillo non è olografico");
      x.push("olografico oggi e nel 2020-21");
      riga = P.SGCuore.rigaAlbum(g); if (/regalo/i.test(riga.textContent) || !/Il tuo album/.test(riga.textContent)) no("dopo la scelta la riga dice «" + riga.textContent + "»");
      var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    } finally { W.__statFinte = null; W.__spiaProgressi = null; }
    return x.join(" · ");
  } });
  COPIONE.aggiungi("al16", { nome: "✨ Versione speciale online in 3 + Bea che guarda: le carte d'oro dai pacchetti e il pupillo speciali nella rosa all'asta, nella giornata e nelle pagelle, per tutti", fai: async function (opz) {
    opz = opz || {}; var giro = +opz.giro || 1, x = [];
    var PIANO = giro === 1 ? { Paky: ["A", 412, 915], Giulia: ["A", 360, 640], Luca: ["B", 360, 640], Bea: ["C", 412, 915] } : { Paky: ["B", 412, 915], Giulia: ["B", 360, 640], Luca: ["C", 360, 640], Bea: ["A", 412, 915] };
    var NOMI = Object.keys(PIANO), cap = {}, orig = COPIONE.aggiungi;
    COPIONE.aggiungi = function (n, s) { cap[n] = s; return orig(n, s); };
    try { await COPIONE.carica("preferiti/asta-trofei.js"); } finally { COPIONE.aggiungi = orig; }
    if (!cap.tf1) no("non trovo la prova tf1");
    var fin = null, seme = null;
    function semeGiulia() {
      if (seme) return seme; var w = W.finestra("Giulia"); if (!w || !w.SG_FANTA_IDS || !w.SG_ALBUM_OGGI) return null; var al = {};
      Object.keys(w.SG_ALBUM_OGGI).forEach(function (sq) { w.SG_ALBUM_OGGI[sq].forEach(function (v) { var k = w.SG_FANTA_IDS[v.slice(2) + " (" + sq + ")"]; if (k) al["fc" + k] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, "", 2, 1, 5000000, 0, 0, 0, 0, 0, 0, 2]; }); });
      return (seme = al);
    }
    Object.defineProperty(W, "__statFinte", { configurable: true, get: function () { return fin && function (nome, g) { var o = fin(nome, g); if (g === "astafanta" && nome === "Giulia") { var s = semeGiulia(); if (s) { o.al_oggi = s; o.puScelto = "fc0"; } } return o; }; }, set: function (f) { fin = f; } });
    var fatto = false, visti = { slot: {}, pup: {}, az: {}, azPup: {} }, pag = {}, pagPup = {}, foto = {}, pupNome = null, coda = Promise.resolve();
    function foto1(nome, cosa) { var k = nome + cosa; if (foto[k] || !W.__conFoto) return; foto[k] = 1; var w = W.finestra(nome), P2 = PIANO[nome]; coda = coda.then(function () { return scattaTel(w, "g" + giro + "-" + P2[0] + "-" + P2[1] + "x" + P2[2] + "-" + cosa + "-" + nome); }); }
    function azXY(n, k) { var w = W.finestra(n); if (!w.__spXY) return; W.__trMis = W.__trMis || {}; W.__trMis[n + k] = w.__spXY.slice(); }
    function rett(k, e) { var r = e.getBoundingClientRect(); W.__trMis = W.__trMis || {}; W.__trMis[k] = [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; }
    var mon = (async function () {
      while (!fatto) {
        NOMI.forEach(function (n) {
          var w = W.finestra(n); if (!w || !w.document || !w.document.body) return;
          if (!w.__spPrep) { w.__spPrep = 1; w.__specStile = PIANO[n][0]; w.__spVisto = function (v, sx, sy, cv) { var r = cv.getBoundingClientRect(), X = r.left + sx * r.width, Y = r.top + sy * r.height, L = w.innerWidth, H = w.innerHeight; w.__spT = Date.now(); w.__spV = v; w.__spIn = X > L * 0.2 && X < L * 0.8 && Y > H * 0.3 && Y < H * 0.72; if (w.__spIn) w.__spXY = [Math.round(X), Math.round(Y)]; }; misuraTel(w, PIANO[n][1], PIANO[n][2]); if (n === "Paky") w.__stSempre = true; }
          var st = w.__stFanta; if (n === "Paky" && st && !pupNome) { var gp = st.giocatori.filter(function (y) { return y.nome === "Paky"; })[0]; if (gp && gp.kit.length) { gp.sp = Object.assign({ s: {} }, gp.sp || {}, { p: w.__astaPup.idAlbum(gp.kit[0]) }); pupNome = gp.kit[0].nome; } }
          var vis = function (e) { var r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; };
          var sl = qa(w, ".st-slot.sp" + PIANO[n][0]).filter(vis); if (sl.length) { visti.slot[n] = 1; if (!foto[n + "rosa"]) rett(n + "-rosa", sl[0]); foto1(n, "rosa"); if (!visti.dg) visti.dg = {}; if (!visti.dg[n]) { var sp0 = sl[0].querySelector("span:not(.sp-luce)"), cs = sp0 && w.getComputedStyle(sp0); visti.dg[n] = sl.map(function (e) { return (e.querySelector("span:not(.sp-luce)") || {}).textContent; }).join("/") + " " + (cs ? cs.borderTopColor + " " + cs.boxShadow.slice(0, 40) : "") + (w.document.getElementById("sg-spec") ? " css" : " NOcss") + (w.document.querySelector(".st-gr-carte.basso") ? " basso" : ""); } }
          if (qa(w, ".st-slot.sp-pup").filter(vis).length) { visti.pup[n] = 1; foto1(n, "rosa-pupillo"); }
          var pv = qa(w, ".st-pag.on .st-pv.sp"); if (pv.length) { pag[n] = Math.max(pag[n] || 0, pv.length); pagPup[n] = Math.max(pagPup[n] || 0, qa(w, ".st-pag.on .st-pv.sp-pup").length); var nTot = pv.length; if (nTot !== w.__pagN) { w.__pagN = nTot; w.__pagT = Date.now(); } if (nTot >= 3 && w.__pagT < Date.now() - 1300) { if (!foto[n + "pagelle"]) { rett(n + "-pag", pv[0]); var pp = q(w, ".st-pag.on .st-pv.sp-pup"); if (pp) rett(n + "-pagpup", pp); } foto1(n, "pagelle"); } }
          if (w.__spT && Date.now() - w.__spT < 160) { visti.az[n] = 1; if (w.__spV === 2) visti.azPup[n] = 1; if (w.__spIn && w.__spV === 1 && (w.__azN = (w.__azN || 0) + 1) === 4) { azXY(n, "-az"); foto1(n, "azione"); } if (w.__spIn && w.__spV === 2 && (w.__azP = (w.__azP || 0) + 1) === 4) { azXY(n, "-azpup"); foto1(n, "azione-pupillo"); } }
        });
        await W.dorme(130);
      }
    })();
    try {
      var r = await cap.tf1.fai();
      fatto = true; await mon; await coda;
      x.push("tf1 OK: " + String(r).slice(0, 70) + "…");
      var altri = ["Luca", "Bea"];
      if (!altri.some(function (n) { return visti.slot[n]; })) no("né Luca né Bea vedono le carte speciali di Giulia nella rosa all'asta (" + JSON.stringify(visti.slot) + ")");
      if (!NOMI.some(function (n) { return visti.az[n]; })) no("nella giornata nessuno vede un calciatore speciale in un'azione");
      var p5 = NOMI.filter(function (n) { return pag[n] >= 3; }); if (p5.length < NOMI.length) no("nelle pagelle meno di 3 carte speciali su qualche telefono: " + JSON.stringify(pag));
      NOMI.forEach(function (n) { if (pag[n] > 6) no(n + ": nelle pagelle " + pag[n] + " carte speciali (al massimo 5 di Giulia + il pupillo di Paky)"); if (pagPup[n] > 1) no(n + ": " + pagPup[n] + " pupilli nelle pagelle"); });
      if (pupNome && !NOMI.some(function (n) { return pagPup[n] === 1; })) no("il pupillo di Paky (" + pupNome + ") non è speciale nelle pagelle");
      x.push("rosa: " + JSON.stringify(visti.dg || {}) + " " + Object.keys(visti.slot).join(", ") + "; pupillo in rosa: " + (Object.keys(visti.pup).join(", ") || "-") + "; giornata: " + Object.keys(visti.az).join(", ") + " (pupillo " + (Object.keys(visti.azPup).join(", ") || "-") + "); pagelle " + JSON.stringify(pag) + ", pupillo " + JSON.stringify(pagPup) + " (" + (pupNome || "nessun pupillo") + ")");
      if (W.__conFoto) x.push("foto: " + Object.keys(foto).length);
      var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    } finally { fatto = true; delete W.__statFinte; W.__statFinte = null; }
    return x.join(" · ");
  } });
  COPIONE.aggiungi("al17", { nome: "🎁 Le foto: la scelta del pupillo, la conferma, la figurina olografica nell'album e nella scheda (A e B), su 360x640 e 412x915", fai: async function () {
    var x = [], stat = { al_oggi: {} };
    statConSpia(stat, []);
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      pulisciViste(P); senzaScelte(P); P.localStorage.setItem("sg-pup-regalo-" + (((P.SGNube.utente && P.SGNube.utente()) || {}).uid || "io"), "1");
      var iL = "fc" + P.SG_FANTA_IDS["Martinez L. (Inter)"];
      var MIS = [[360, 640], [412, 915]], n = 0;
      for (var i = 0; i < MIS.length; i++) {
        misuraTel(P, MIS[i][0], MIS[i][1]); await W.dorme(400); var M = MIS[i][0] + "x" + MIS[i][1];
        delete stat.puScelto; P.__pupOlo = "A";
        P.__astaSpec.pupScegli(function () { P.SGCuore.apriAlbum(); });
        await W.aspetta(function () { return qa(P, ".pup-c canvas").length >= 8; }, 15000); await W.dorme(600);
        await scattaTel(P, "pup-" + M + "-1-scelta"); n++;
        var inp = q(P, ".pup-cerca"); inp.value = "martinez l"; inp.dispatchEvent(new P.Event("input")); await W.dorme(800); var cL = function () { return q(P, ".pup-c[data-id='" + iL + "']") || qa(P, ".pup-c")[0]; }; cL().click(); await W.dorme(900);
        await scattaTel(P, "pup-" + M + "-2-conferma-A"); n++;
        q(P, ".pup-tasti .sec").click(); P.__pupOlo = "B"; cL().click(); await W.dorme(900);
        await scattaTel(P, "pup-" + M + "-3-conferma-B"); n++;
        q(P, ".pup-tasti .sec").click();
        stat.puScelto = iL;
        for (var o = 0; o < 2; o++) {
          P.__pupOlo = o ? "B" : "A";
          await apriCatalogo(P, "oggi"); await salta(P, "Inter"); var cl = carta(P, "Inter", "Martinez L.");
          if (cl) cl.scrollIntoView({ block: "center" }); await W.dorme(1100);
          await scattaTel(P, "pup-" + M + "-4-album-" + P.__pupOlo); n++;
          if (cl) { cl.click(); await W.dorme(1100); await scattaTel(P, "pup-" + M + "-5-scheda-" + P.__pupOlo); n++; var ax = q(P, ".alb-foglio .ask-x"); if (ax) ax.click(); await W.dorme(200); }
          q(P, ".cat-riga .ind").click(); await W.aspetta(function () { return q(P, ".cat-scaff"); }, 8000);
        }
      }
      x.push(n + " foto");
    } finally { W.__statFinte = null; W.__spiaProgressi = null; }
    return x.join(" · ");
  } });

  // al18 (29 dic 2026) il conto: quante partite servono per finire l'album di oggi, con le regole nuove (solo pacchetti: 1 a partita, +1 a chi
  //  vince) e con quelle di prima (1 pacchetto + le 5 della rosa). La pesca è quella vera del gioco (provaAlbum.pesca); 200 album a testa
  COPIONE.aggiungi("al18", { nome: "📦 Il conto: quante partite per finire l'album di oggi (prima e adesso, in 2, 4 e 8)", fai: async function (opz) {
    opz = opz || {}; var N = +opz.n || 200, P = await W.apriTel("Paky", { x: 0 });
    if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
    W.__statFinte = function () { return { al_oggi: {} }; };
    try {
      var pr = album(P), ab = pr.lista(null), tot = ab.tutte.length, asta = ab.tutte.filter(function (c) { return c.asta && !c.esce; });
      var met = {}; ab.tutte.forEach(function (c) { met[c.met] = (met[c.met] || 0) + 1; });
      function rnd(l) { return l[Math.floor(Math.random() * l.length)]; }
      function una(modo, gioc) {   // modo "prima": 1 pacchetto + 5 della rosa; "ora": 1 pacchetto, +1 se vinci (1 volta su gioc)
        var presi = {}, n = 0, part = 0, prima = 0, metà = 0, sq = {};
        while (n < tot && part < 3000) {
          part++;
          var pk = modo === "ora" ? 1 + (Math.random() < 1 / gioc ? 1 : 0) : 1;
          if (modo === "prima") for (var r = 0; r < 5; r++) { var c = rnd(asta), m = ["bronzo", "argento", "oro", "rara", "ex"].indexOf(c.met); if (presi[c.id] == null) { presi[c.id] = m; n++; } }
          for (var k = 0; k < pk; k++) pr.pesca(ab, presi).forEach(function (o) { if (o.nuova) n++; });
          if (!prima && ab.squadre.some(function (s) { return ab.per[s].every(function (c) { return presi[c.id] != null; }); })) prima = part;
          if (!metà && n >= tot / 2) metà = part;
        }
        return [prima, metà, part];
      }
      function med(l) { l = l.slice().sort(function (a, b) { return a - b; }); return l[Math.floor(l.length / 2)]; }
      var out = { figurine: tot, metalli: met, casi: {} };
      [["prima", 4], ["ora", 2], ["ora", 4], ["ora", 8]].forEach(function (cs) {
        var R = []; for (var i = 0; i < N; i++) R.push(una(cs[0], cs[1]));
        out.casi[cs[0] + (cs[0] === "ora" ? " in " + cs[1] : "")] = { primaSquadra: med(R.map(function (r) { return r[0]; })), metà: med(R.map(function (r) { return r[1]; })), tutto: med(R.map(function (r) { return r[2]; })) };
      });
      W.__trMis = out;
      return JSON.stringify(out);
    } finally { W.__statFinte = null; }
  } });

  // al19 (29 dic 2026) le quattro olografiche del pupillo (PUP_OLO A, B, C, D): la conferma su 412x915, ferma e col dito che si muove sopra
  //  (il riflesso lo segue); con opz.filmato il telefono va in alto a sinistra a grandezza vera, per la registrazione (pup-video.js)
  COPIONE.aggiungi("al19", { nome: "🌈 Le quattro olografiche del pupillo: foto ferme e il riflesso che segue il dito", fai: async function (opz) {
    opz = opz || {}; var x = [], stat = { al_oggi: {} };
    statConSpia(stat, []);
    try {
      var P = await W.apriTel("Paky", { x: 0 });
      if (!P.SG_FANTA_IDS) await new Promise(function (ok) { P.SGCuore.caricaPezzo("asta").then(ok, ok); });
      pulisciViste(P); senzaScelte(P); P.localStorage.setItem("sg-pup-regalo-" + (((P.SGNube.utente && P.SGNube.utente()) || {}).uid || "io"), "1");
      var iL = "fc" + P.SG_FANTA_IDS["Martinez L. (Inter)"], fe = P.frameElement;
      misuraTel(P, 412, 915); await W.dorme(300);
      if (opz.filmato) { fe.style.transform = "none"; fe.style.left = "0px"; fe.style.top = "0px"; fe.style.zIndex = "9"; }
      P.__astaSpec.pupScegli(function () {});
      await W.aspetta(function () { return qa(P, ".pup-c canvas").length >= 8; }, 15000);
      var inp = q(P, ".pup-cerca"); inp.value = "martinez l"; inp.dispatchEvent(new P.Event("input")); await W.dorme(800);
      var cL = function () { return q(P, ".pup-c[data-id='" + iL + "']") || qa(P, ".pup-c")[0]; };
      var dito = function (x, y) { P.dispatchEvent(new P.PointerEvent("pointermove", { bubbles: true, clientX: x, clientY: y, pointerId: 3 })); };
      var n = 0;
      for (var s of ["A", "B", "C", "D"]) {
        P.__pupOlo = s; cL().click(); await W.dorme(900);
        if (!q(P, ".pup-conf .pup-olo.o" + s + " u")) no(s + ": nella conferma manca il riflesso");
        if (!opz.filmato) { dito(330, 300); await W.dorme(700); await scattaTel(P, "olo-" + s + "-1-luce-a-destra"); dito(80, 760); await W.dorme(700); await scattaTel(P, "olo-" + s + "-2-luce-in-basso"); n += 2; }
        else {   // 3,5 s: il dito disegna un otto sopra la figurina, poi lo lascia e la luce gira piano da sola
          W.__cartello = s; var t0 = Date.now(); while (Date.now() - t0 < 3500) { var k = (Date.now() - t0) / 3500 * Math.PI * 2; dito(206 + Math.sin(k) * 170, 460 + Math.sin(k * 2) * 260); await W.dorme(30); }
          await W.dorme(2000); }
        var u = q(P, ".pup-conf .pup-olo u"), tr = u && u.style.transform; if (!/translate/.test(tr || "")) no(s + ": il riflesso non si muove (" + tr + ")");
        x.push(s + " " + tr);
        q(P, ".pup-tasti .sec").click(); await W.dorme(300);
      }
      if (q(P, ".pup-conf")) no("la conferma non si chiude");
      var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
      x.push(n + " foto");
    } finally { W.__statFinte = null; W.__spiaProgressi = null; }
    return x.join(" · ");
  } });

  // al20 (29 dic 2026) 📋 le proposte delle pagelle (PAG_STILE "", A, B, C), solo FOTO: la pagina della pagella finale col motore vero del gioco
  //  (pagineRose, misuraPv, le caselle come nel gioco e pagDecora), rose vere da 5, in 4, 3 e 2, su 360x640, 412x915 e sul computer (1366x768, la
  //  colonna del gioco). Controlla anche che niente esca dalle caselle e che i nomi siano interi. opz.n = [4,3,2], opz.mis = [[360,640],...], opz.stili
  COPIONE.aggiungi("al20", { nome: "📋 Le proposte delle pagelle: foto in 4, 3 e 2, telefoni e computer", fai: async function (opz) {
    opz = opz || {}; var x = [], ko = [];
    var P = await W.apriTel("Paky", { x: 0 }), fe = P.frameElement; fe.style.transform = "none"; fe.style.left = "0px"; fe.style.top = "0px";
    if (P.SG && P.SG.scaricaGioco) await P.SG.scaricaGioco("asta");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), F = {}, ag = "function costruisciMazzoFanta(n) {";
    src = src.replace(ag, "FUORI.pagine = pagineRose; FUORI.misuraPv = misuraPv; FUORI.nomePv = nomePv; FUORI.bonusIcone = bonusIcone; FUORI.classeVoto = classeVoto; FUORI.decora = pagDecora; FUORI.cssSpec = cssSpec; FUORI.num = numFanta; " + ag);
    new P.Function("SG", "FUORI", src)({ registra: function () {}, bot: P.SG && P.SG.bot }, F);
    if (!F.decora) no("nel gioco non c'è pagDecora");
    var el = P.SGCuore.el, d = P.document;
    // le rose: [nome, ruolo, squadra, voto, fantavoto, bonus, speciale]
    var ROSE = [
      ["Paky", "#ff6b9a", "🦊", [["Sommer", "P", "Inter", 6.5, 7.5, "inv"], ["Bastoni", "D", "Inter", 6.5, 7.5, "ass"], ["Barella", "C", "Inter", 6, 6], ["McTominay", "C", "Napoli", 7, 10, "gol", 1], ["Martinez L.", "A", "Inter", 7.5, 13.5, "gol gol", 0]]],
      ["Giulia", "#5fd3ff", "🐼", [["Maignan", "P", "Milan", 5.5, 3.5, "sub sub"], ["Di Lorenzo", "D", "Napoli", 6, 5.5, "amm"], ["Koopmeiners", "C", "Juventus", 6.5, 7.5, "ass"], ["Pellegrini", "C", "Roma", 6, 6], ["Vlahovic", "A", "Juventus", 5.5, 5.5]]],
      ["Luca", "#ffd84a", "🐯", [["Falcone", "P", "Lecce", 7, 10, "par sub"], ["Dimarco", "D", "Inter", 7, 8, "ass"], ["Zaccagni", "C", "Lazio", 6, 6], ["Ferguson", "C", "Roma", 5, 4.5, "amm"], ["Kean", "A", "Fiorentina", 6, 6]]],
      ["Marta", "#9b8cff", "🐙", [["Svilar", "P", "Roma", 6, 5, "sub"], ["Bremer", "D", "Juventus", 6, 6], ["Lobotka", "C", "Napoli", 6.5, 6.5], ["Calhanoglu", "C", "Inter", 7, 10, "gol"], ["Pulisic", "A", "Milan", 6.5, 9.5, "gol", 2]]]
    ];
    ROSE[0][3][4][6] = 1;
    if (opz.colori) { var SQ = ["Juventus", "Lazio", "Lecce", "Roma", "Milan", "Udinese", "Parma", "Verona", "Torino", "Fiorentina", "Genoa", "Cagliari", "Bologna", "Atalanta", "Napoli", "Inter", "Sassuolo", "Como", "Cremonese", "Pisa"]; ROSE.forEach(function (R, i) { R[3].forEach(function (g, k) { g[2] = SQ[i * 5 + k]; }); }); }   // (la prova dei colori: tutte le squadre, le chiare, le gialle e le rosse)   // (Martinez L.: d'oro trovato nel pacchetto; Pulisic: il pupillo)
    var EVI = { gol: "⚽", ass: "👟", amm: "🟨", esp: "🟥", sub: "🥅", par: "🧤", inv: "🔒", rig: "❌", aut: "🙈" };
    function blocco(R, pos) {
      var kit = [], cal = [];
      var tiles = R[3].map(function (g) {
        var ev = (g[5] || "").split(" ").filter(Boolean).map(function (t) { return { t: t }; }), cp = { nome: g[0], ruolo: g[1], squadra: g[2], sp: g[6] || 0 };
        kit.push(cp); cal.push({ v: g[3], fv: g[4], ev: ev });
        if (cp.sp) F.cssSpec();
        return el("div", { class: "st-pv " + F.classeVoto(g[3]) + (cp.sp ? " sp" + (cp.sp === 2 ? " sp-pup" : "") : "") }, [ el("i", { class: "as-rb-" + g[1] }), F.nomePv(el, g[0]), cp.sp ? el("i", { class: "sp-st", text: "✦" }) : null,
          el("div", { class: "st-pv-num" }, [ el("div", { class: "st-pv-c" }, [ el("b", { text: F.num(g[3]) }), el("small", { text: "voto" }) ]), el("div", { class: "st-pv-c fv" }, [ el("b", { text: F.num(g[4]) }), el("small", { text: "fanta" }) ]) ]),
          F.bonusIcone(el("em", { class: "st-pv-ic" }), ev.map(function (e) { return EVI[e.t]; }).join("")) ]);
      });
      var tot = 0; cal.forEach(function (c) { tot += c.fv; });
      if (opz.int) { var nI = el("div", { class: "st-pag-p" }, [ el("div", { class: "st-pag-testa" }, [ el("span", { class: "ps-finto", text: R[2], style: "flex:none;width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center;font-size:15px" }), el("span", { text: R[0], style: "color:" + R[1] }), el("b", { text: F.num(tot) }) ]), el("div", { class: "st-pag-voti" }, tiles) ]); F.decora(el, tiles, kit, cal, nI); return nI; }   // (📋 l'intervallo: come nel gioco, niente posizione né trofeo)
      var nodo = el("div", { class: "st-pag-p st-pfb" + (pos === 1 ? " st-oro" : "") }, [ el("div", { class: "st-pag-testa st-pf-testa" }, [ el("span", { class: "ps-finto", text: R[2], style: "flex:none;width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center;font-size:15px" }), el("span", { text: R[0], style: "color:" + R[1] }), el("i", { class: "st-pf-pos", text: pos + "°" + (pos === 1 ? " 🏆" : "") }), el("b", { class: "st-pf-tot", text: F.num(tot) }) ]), el("div", { class: "st-pag-voti" }, tiles) ]);
      F.decora(el, tiles, kit, cal, nodo);
      return nodo;
    }
    var schermo = el("div", { class: "schermata st-rivela gio oro", style: "position:fixed;left:0;top:0;z-index:99999;background:var(--o-fondo);display:flex;flex-direction:column;" });
    var gio = el("div", { class: "st-gio" }), pag = el("div", { class: "st-pag" }); gio.appendChild(pag); schermo.appendChild(gio); d.body.appendChild(schermo);
    var MIS = opz.mis || [[360, 640], [412, 915], [1366, 768]], NN = opz.n || [4, 3, 2], STILI = opz.stili || ["", "A", "B", "C"];
    for (var mi = 0; mi < MIS.length; mi++) {
      var mw = MIS[mi][0], mh = MIS[mi][1]; misuraTel(P, mw, mh); await W.dorme(300);
      var col = mw > 900 ? (P.SG.colonna ? P.SG.colonna() : 600) : mw;
      schermo.style.width = col + "px"; schermo.style.height = mh + "px"; schermo.style.left = ((mw - col) / 2) + "px"; gio.style.height = (mh - 12) + "px";
      for (var ni = 0; ni < NN.length; ni++) for (var si = 0; si < STILI.length; si++) {
        var n = NN[ni], s = STILI[si]; P.__pagStile = s; P.__pagTop = opz.top == null ? null : opz.top;
        var ord = ROSE.slice(0, n).map(function (R) { var t = 0; R[3].forEach(function (g) { t += g[4]; }); return { R: R, t: t }; }).sort(function (a, b) { return b.t - a.t; });
        var bl = ord.slice().reverse().map(function (o, i) { return blocco(o.R, n - i); });   // (come nel gioco: dall'ultimo al primo, il primo in fondo)
        var tM = el("div", { class: "st-pag-tit", text: opz.int ? "📋 Le pagelle del primo tempo" : "📋 La pagella della giornata" }), bM = el("button", { class: "btn st-pag-av", text: "Avanti ▶" });
        var sc = F.pagine(pag, bl, tM, bM, opz.int ? "st-pag" : "st-pag fin");
        var cls = pag.className; while (pag.firstChild) pag.removeChild(pag.firstChild); pag.className = cls + (opz.int ? " corta" : "") + " on"; pag.style.opacity = "1";
        pag.appendChild(tM); bl.slice(0, sc.per).forEach(function (b) { pag.appendChild(b); }); pag.appendChild(bM); F.misuraPv(pag); if (opz.mezza) [].slice.call(bl[bl.length - 1].querySelectorAll(".st-pv")).slice(-2).forEach(function (t) { t.classList.add("nasc"); });   // (la rosa di chi vince a metà: la corona non c'è ancora)
        await W.dorme(700);   // (gli stemmi arrivano, le rose finiscono di entrare)
        [].forEach.call(pag.querySelectorAll(".st-pv>span.nm,.st-pv>span:not([class])"), function (e) { if (e.scrollWidth > e.clientWidth + 1) ko.push(mw + " " + n + (s || "oggi") + ": «" + e.textContent + "» tagliato"); });
        [].forEach.call(pag.querySelectorAll(".st-pv"), function (t) { var r = t.getBoundingClientRect(); [].forEach.call(t.querySelectorAll(".st-pv-c>*,.sp-st,.ps-cor"), function (e) { var q = e.getBoundingClientRect(); if (q.width && (q.left < r.left - 0.5 || q.right > r.right + 0.5)) ko.push(mw + " " + n + (s || "oggi") + ": «" + e.textContent + "» esce dalla casella"); }); }); if (sc.per < n) ko.push(mw + " " + n + (s || "oggi") + ": non stanno in una pagina");
        var ult = pag.lastElementChild.getBoundingClientRect(), pr = pag.getBoundingClientRect(); var tt = pag.firstElementChild.getBoundingClientRect(); if (tt.top < pr.top - 1) ko.push(mw + " " + n + (s || "oggi") + ": il titolo esce in alto"); if (ult.bottom > pr.bottom + 1) ko.push(mw + " " + n + (s || "oggi") + ": esce dalla pagina");
        var c0 = pag.querySelector(".st-pv-c"); x.push(mw + "/" + n + (s || "o") + " pvf " + pag.__pvf + " cella " + (c0 && c0.clientWidth) + " " + pag.className.replace(/st-pag|fin|on/g, "").trim()); if (s === "C" && pag.querySelector(".ps-cor")) ko.push("c'è ancora la corona"); if (s === "C" && !opz.top && pag.querySelector(".ps-top")) ko.push("senza bordo ma il migliore è segnato"); await scattaTel(P, (opz.int ? "int-" : "") + (opz.top === 0 ? "nobordo-" : "") + (opz.colori ? "col-" : opz.mezza ? "mez-" : "") + "pag-" + mw + "-in" + n + "-" + (s || "oggi"));
      }
    }
    if (ko.length) no(ko.slice(0, 6).join(" · "));
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    return MIS.length * NN.length * STILI.length + " foto · " + x.join(" · ");
  } });
})();
