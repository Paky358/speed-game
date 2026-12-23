// 🎡 RUOTA FORTUNATA, GIRO 1 DEL RIPASSO (15 dic 2026): le prove di quello che il ripasso ha sistemato.
// Uso: prova.js --porta P --carica preferiti/ruota2.js,ruota-ripasso/prove.js --prova rp1,rp2,rp3 --rifai
// (con foto: ruota-ripasso/foto.js <porta> <cartella> rp1 preferiti/ruota2.js '{"locali":["…/ruota-ripasso/prove.js"]}')
//
// rp1 nomi e punteggi interi: sullo stesso telefono in 2, 3 e 4 coi nomi lunghi (12-13 lettere), a 360x640, 390x844 e 412x915,
//     totali a 6 cifre: nessun nome né numero tagliato, nessun riquadro fuori dallo schermo, il «+1.000» sopra il numero e mai
//     sopra il nome; scegliendo la consonante sul telefono alto la ruota piccola c'è (e non copre la tastiera).
// rp2 la classifica che si svela: online in 4 (360x640, nomi lunghi), una manche risolta subito; su tutti i telefoni le righe
//     arrivano dall'ultimo al secondo, nello stesso ordine, a ~2,2 s l'una; poi chi vince grande; poi la classifica coi tasti,
//     tutto entro 16 s. Durante la partita i riquadri dei punteggi coi nomi interi anche online.
// rp3 le frasi: mai due una dentro l'altra nella stessa partita; prima quelle mai viste, poi quelle viste solo dagli amici, poi le
//     mie uscite da più tempo; fuori solo i titoli dei due programmi che rifacciamo (i marchi nei contenuti vanno bene: 16 dic 2026).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(p) { throw new Error("NO: " + p); }
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  function vm(C) { return W.vmDi(C) || {}; }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  async function finche(fino, ms, perche) {
    var t = Date.now() + (ms || 60000);
    while (Date.now() < t) { var x = fino(); if (x) return x; await W.dorme(200); }
    no(typeof perche === "function" ? perche() : perche || "non si arriva al punto della prova");
  }
  function impronta(frase) { var s = String(frase || "").toUpperCase(), h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  // i guai dei riquadri dei punteggi su un telefono: nomi e numeri tagliati, riquadri fuori, il «+1.000» sopra il nome
  function guaiPunti(w, nomi) {
    var g = [], chips = qa(w, ".ru-chip.tab2:not(.ru-leg)");
    if (nomi && chips.length !== nomi.length) g.push("riquadri " + chips.length + " invece di " + nomi.length);
    chips.forEach(function (ch) {
      var n = ch.querySelector(".n"), nome = n ? n.textContent : "?";
      if (!n || n.scrollWidth > n.clientWidth + 1) g.push("nome tagliato «" + nome + "» (" + (n && n.scrollWidth) + " > " + (n && n.clientWidth) + ")");
      if (n && parseFloat(w.getComputedStyle(n).fontSize) < 7.9) g.push("nome troppo piccolo «" + nome + "»");
      [].forEach.call(ch.querySelectorAll(".r b"), function (b) { if (b.scrollWidth > b.clientWidth + 1) g.push("numero tagliato «" + b.textContent + "» di " + nome); });
      var rc = ch.getBoundingClientRect(); [n].concat([].slice.call(ch.querySelectorAll(".r b"))).forEach(function (e) { if (!e) return; var re = e.getBoundingClientRect(); if (re.width && (re.right > rc.right + 1 || re.left < rc.left - 1)) g.push("«" + e.textContent + "» esce dal riquadro di " + nome); });
      var r = ch.getBoundingClientRect(); if (r.left < -0.5 || r.right > w.innerWidth + 0.5) g.push("riquadro di " + nome + " fuori dallo schermo (" + Math.round(r.left) + "-" + Math.round(r.right) + ")");
      var d = ch._d; if (d && n) {
        var cl = d.className, tx = d.textContent; d.textContent = "+1.000"; d.className = "ru-delta su"; d.style.opacity = "1";
        var dr = d.getBoundingClientRect(), rg = w.document.createRange(); rg.selectNodeContents(n); var nr = rg.getBoundingClientRect();   // (il testo del nome, non la sua riga intera)
        if (dr.top < nr.bottom - 4 && dr.bottom > nr.top + 4 && dr.left < nr.right - 4 && dr.right > nr.left + 4) g.push("il «+1.000» copre il nome di " + nome + " (" + [dr.top, dr.bottom, nr.top, nr.bottom].map(Math.round).join(",") + ")");
        d.textContent = tx; d.className = cl; d.style.opacity = "";
      }
    });
    return g;
  }
  async function stessoTelefono(nome, nomi, imp) {
    var w = W.finestra(nome);
    var ts = await W.aspetta(function () { return A.tessera(w, "La Ruota Fortunata"); }, 8000); if (!ts) no("non trovo la Ruota"); ts.click(); await W.dorme(500);
    if (!W.clicca(w, /Sullo stesso telefono/, ".modo-grande")) no("non c'è «Sullo stesso telefono»");
    if (!await W.aspetta(function () { return w.document.querySelector(".sala-riga input"); }, 4000)) no("non si scrivono i nomi");
    while (w.document.querySelectorAll(".sala-riga input").length < nomi.length) { if (!W.clicca(w, /Aggiungi giocatore/)) break; await W.dorme(120); }
    var ins = qa(w, ".sala-riga input"); if (ins.length !== nomi.length) no("righe dei nomi " + ins.length + " invece di " + nomi.length);
    ins.forEach(function (c, k) { c.value = nomi[k]; c.dispatchEvent(new w.Event("input", { bubbles: true })); });
    await W.dorme(300);
    if (!W.clicca(w, /Comincia/)) no("niente «Comincia»");
    await finche(function () { var Q = w.__RUOTA && w.__RUOTA.ultima; return Q && Q.fase === "gira" && !(w.__RUOTA.H && w.__RUOTA.H.sigla) && w.document.querySelector(".ru-chip.tab2"); }, 40000, "la manche non comincia");
    return w;
  }

  var LUNGHI = ["Pierfrancesco", "Mariagiovanna", "Massimiliano", "Gianfrancesco"];
  COPIONE.aggiungi("rp1", { nome: "Ruota: nomi e punteggi interi in 2, 3 e 4 a 360, 390 e 412 (stesso telefono, totali a 6 cifre)", fai: async function () {
    var out = [], MIS = [[360, 640], [390, 844], [412, 915]], imp = { manche: 3, prenota: false, veloce: false, mistero: false, cruci: false, express: false }, k = 0;
    for (var a = 0; a < MIS.length; a++) for (var n = 2; n <= 4; n++) {
      var nome = "T" + (++k), m = MIS[a];
      var solo = (W.__pfOpz || {}).solo; if (solo && solo.indexOf(m.join("x") + "-" + n) < 0) continue;
      await W.apriTel(nome, { x: 0, spiaRv: true, prima: function (w) { w.__impR = imp; w.__RUOTA_SPIEGA = false; } }); W.misuraTel(nome, m[0], m[1], 0);
      var w = await stessoTelefono(nome, LUNGHI.slice(0, n), imp), Q = w.__RUOTA.ultima;
      Q.giocatori.forEach(function (g, i) { g.totale = 123450 + i * 1000; g.soldi = 12350; });
      for (var tr = 0; tr < 4 && Q.fase === "gira"; tr++) { w.__RUOTA.ui().cb.onAzione("gira", { f: 0.55, d: 1 }); await W.dorme(1500); }
      await finche(function () { return Q.fase !== "gira" && Q.fase !== "girando"; }, 15000, "la ruota non si ferma");
      await W.dorme(1300);
      var g = guaiPunti(w, LUNGHI.slice(0, n));
      if (Q.fase === "consonante" && m[1] >= 840) {
        var al = w.document.querySelector(".ru-alto"), kb = w.document.querySelector(".ru-qwerty");
        if (!al || al.classList.contains("nascosta") || !al.getClientRects().length) g.push("scegliendo la consonante a " + m.join("x") + " niente ruota");
        else if (kb && kb.getClientRects().length) { var ra = al.querySelector(".ru-piatto, canvas") || al, rr = ra.getBoundingClientRect(), rk = kb.getBoundingClientRect(); if (rr.bottom > rk.top + 2 && rr.height > 20) g.push("la ruota piccola entra nella tastiera"); }
      }
      await W.scatta(nome, "rp1-" + m.join("x") + "-in" + n + "-" + Q.fase);
      var pu = w.document.querySelector(".ru-punti"), dg = "iw " + w.innerWidth + " punti " + Math.round(pu.getBoundingClientRect().left) + "-" + Math.round(pu.getBoundingClientRect().right) + " chip " + qa(w, ".ru-chip.tab2").map(function (c) { var r = c.getBoundingClientRect(), nn = c.querySelector(".n"); return Math.round(r.left) + "-" + Math.round(r.right) + "/" + (nn ? nn.scrollWidth + ">" + nn.clientWidth + "@" + w.getComputedStyle(nn).fontSize : ""); }).join(",");
      out.push(m.join("x") + " in " + n + " (" + dg + " " + Q.fase + ", legenda " + (w.document.querySelector(".ru-punti.leg") ? "sì" : "no") + "): " + (g.length ? "GUAI " + g.join("; ") : "ok"));
      if (g.length) no(out.join(" | "));
      var f = document.getElementById("tel-" + nome); if (f) f.style.display = "none";
    }
    return out.join(" | ");
  } });

  COPIONE.aggiungi("rp2", { nome: "Ruota online in 4: la classifica si svela dall'ultimo al secondo, uguale per tutti, poi chi vince", fai: async function () {
    var imp = { manche: 1, prenota: false, veloce: false, mistero: false, cruci: false, express: false }, nomi = ["Paky", "Pierfrancesco", "Mariagiovanna", "Massimiliano"], out = [];
    var P = await W.apriTel("Paky", { x: 0, spiaRv: true, prima: function (w) { w.__impR = imp; w.__RUOTA_SPIEGA = false; } }); W.misuraTel("Paky", 360, 640, 0);
    var C = await W.apriStanza(P, "La Ruota Fortunata");
    for (var i = 1; i < 4; i++) { await W.apriTel(nomi[i], { hash: "gioco=ruota&stanza=" + C, prima: function (w) { w.__RUOTA_SPIEGA = false; } }); W.misuraTel(nomi[i], 360, 640, i * 376); }
    await finche(function () { return A.contaDentro(vm(C)) === 4; }, 20000, "in saletta non sono in 4");
    await W.dorme(500);
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 6000)) no("niente «Comincia»");
    await finche(function () { return vm(C).fase === "gira" && !vm(C).sigla; }, 60000, "la manche non comincia");
    var Q = P.__RUOTA.ultima, ID = {}; (vm(C).giocatori || []).forEach(function (x) { ID[x.id] = x.nome; });
    // i totali diversi (la classifica: Massimiliano, Mariagiovanna, Pierfrancesco, Paky) e i riquadri coi nomi interi su tutti
    Q.giocatori.forEach(function (g) { g.totale = { Paky: 1000, Pierfrancesco: 22300, Mariagiovanna: 45600, Massimiliano: 123450 }[g.nome] || 0; g.soldi = 12350; });
    function az(n, a, x) { if (n === "Paky") P.__cbR.onMsg("host", { t: "azione", a: a, x: x }); else W.reteDi(n).invia({ t: "azione", a: a, x: x }); }
    await W.dorme(1200);
    nomi.forEach(function (n) { var g = guaiPunti(W.finestra(n), nomi); if (g.length) no(n + ": " + g.join("; ")); });
    await W.scatta("Pierfrancesco", "rp2-punti-in4-360");
    // si risolve: chi è di turno scrive la frase giusta (i totali li rimette l'host: chi risolve incassa i soldi della manche)
    var chi = ID[vm(C).turno]; az(chi, "risolvi"); await W.dorme(300); az(chi, "soluzione", Q.frase);
    await finche(function () { return vm(C).fase === "finemanche"; }, 10000, "la manche non finisce");
    var kAv = vm(C).kAv; nomi.forEach(function (n) { az(n, "avanti", kAv); });
    await finche(function () { return vm(C).fase === "fine"; }, 15000, "la partita non finisce");
    var t0 = Date.now(), cl = vm(C).classifica.slice(), atteso = cl.slice(1).reverse().map(function (r) { return r.nome; });
    var visto = {}, tempi = {}, vince = {}, lista = {}, fotoR = false;
    nomi.forEach(function (n) { visto[n] = []; tempi[n] = []; });
    while (Date.now() - t0 < 20000 && nomi.some(function (n) { return !lista[n]; })) {
      nomi.forEach(function (n) {
        var w = W.finestra(n);
        qa(w, ".ru-rivela .riga .nome").forEach(function (e) { var x = e.textContent.replace(" (tu)", ""); if (visto[n].indexOf(x) < 0) { visto[n].push(x); tempi[n].push(Date.now() - t0); if (e.scrollWidth > e.clientWidth + 1) no(n + ": nome tagliato nella classifica che si svela «" + x + "»"); } });
        var v = w.document.querySelector(".stp-vince .chi"); if (v && !vince[n]) vince[n] = { t: Date.now() - t0, x: v.textContent };
        if (w.document.querySelector("ol.classifica") && !lista[n]) lista[n] = Date.now() - t0;
      });
      if (!fotoR && visto.Paky.length === atteso.length) { fotoR = true; await W.scatta("Paky", "rp2-classifica-svelata"); }
      if (vince.Paky && !W.__rp2Vince) { W.__rp2Vince = 1; await W.scatta("Pierfrancesco", "rp2-chi-vince"); }
      await W.dorme(150);
    }
    W.__rp2Vince = 0;
    nomi.forEach(function (n) {
      if (JSON.stringify(visto[n]) !== JSON.stringify(atteso)) no(n + ": righe svelate " + JSON.stringify(visto[n]) + " invece di " + JSON.stringify(atteso));
      for (var j = 1; j < tempi[n].length; j++) { var d = tempi[n][j] - tempi[n][j - 1]; if (d < 1500 || d > 3200) no(n + ": tra una riga e l'altra " + d + " ms"); }
      if (!vince[n] || vince[n].x.indexOf(cl[0].nome) < 0) no(n + ": chi vince non si vede (" + JSON.stringify(vince[n]) + ")");
      if (vince[n].t < tempi[n][tempi[n].length - 1]) no(n + ": chi vince prima della fine delle righe");
      if (!lista[n] || lista[n] > 16000) no(n + ": la classifica coi tasti arriva a " + lista[n] + " ms");
    });
    await W.scatta("Massimiliano", "rp2-classifica-finale");
    nomi.forEach(function (n) { out.push(n + ": righe a " + tempi[n].map(function (x) { return (x / 1000).toFixed(1); }).join("/") + " s, vince a " + (vince[n].t / 1000).toFixed(1) + " s, lista a " + (lista[n] / 1000).toFixed(1) + " s"); });
    return "ordine " + atteso.join(" → ") + " → " + cl[0].nome + " · " + out.join(" · ");
  } });

  COPIONE.aggiungi("rp3", { nome: "Ruota: mai due frasi una dentro l'altra, l'ordine delle frasi viste, fuori i titoli dei programmi che rifacciamo", fai: async function () {
    var w = await W.apriTel("Prova", { x: 0 }); if (!w.__RUOTA && w.SGCuore && w.SGCuore.scaricaGioco) await w.SGCuore.scaricaGioco(w.SGCuore.giocoDa("ruota"));
    var R = w.__RUOTA, vere = w.SG_RUOTA_FRASI, tempo = w.SG_RUOTA_TEMPO, out = [];
    // i marchi nei contenuti vanno bene (il proprietario, 16 dic 2026); fuori solo i titoli dei programmi che rifacciamo
    var PROT = /RUOTA DELLA FORTUNA|PREZZO È GIUSTO/;
    var brutte = vere.concat(tempo || []).map(function (x) { return x.f; }).concat((w.SG_RUOTA_CRUCI || []).map(function (x) { return x.c + " " + x.p.join(" "); })).filter(function (f) { return PROT.test(String(f).toUpperCase()); });
    if (brutte.length) no("titoli dei programmi: " + brutte.join(" / "));
    out.push("titoli dei programmi: nessuno (" + vere.length + " frasi)");
    var gg = [{ id: "a", nome: "Paky" }, { id: "b", nome: "Luca" }];
    function partita(amici) { return R.creaPartita(gg, 6, { prenota: false, express: false, veloce: false, finale: false, mistero: false, cruci: false, modo: "online", visteAmici: function () { return amici || {}; } }); }
    try {
      w.SG_RUOTA_TEMPO = [];
      // una dentro l'altra: mai insieme
      w.SG_RUOTA_FRASI = [{ c: "Luoghi", f: "LA TORRE DI PISA" }, { c: "Arte", f: "LA TORRE DI PISA È PENDENTE" }, { c: "Film", f: "IL GATTO E LA VOLPE" }, { c: "Cibo", f: "PIZZA MARGHERITA" }, { c: "Cibo2", f: "PIZZA" }, { c: "Sport", f: "IL GIRO D'ITALIA" }, { c: "Musica", f: "UN GIORNO DI SOLE" }];
      for (var r = 0; r < 25; r++) {
        w.localStorage.setItem("sg-ruota-viste", "[]");
        var Q = partita(), uscite = [];
        for (var m = 0; m < 4; m++) { Q.nuovaManche(); uscite.push(Q.frase); }
        var t = uscite.join("|");
        if (uscite.indexOf("LA TORRE DI PISA") >= 0 && uscite.indexOf("LA TORRE DI PISA È PENDENTE") >= 0) no("una dentro l'altra nella stessa partita: " + t);
        if (uscite.indexOf("PIZZA") >= 0 && uscite.indexOf("PIZZA MARGHERITA") >= 0) no("una dentro l'altra nella stessa partita: " + t);
      }
      out.push("una dentro l'altra: mai (25 partite da 4 manche)");
      // l'ordine: D mai vista, C vista solo dagli amici, A e B viste da me (A da più tempo)
      w.SG_RUOTA_FRASI = [{ c: "Uno", f: "ALFA BETA GAMMA" }, { c: "Due", f: "BRAVO CHARLIE DELTA" }, { c: "Tre", f: "CIAO COME STAI" }, { c: "Quattro", f: "DOMANI È UN ALTRO GIORNO" }];
      for (var r2 = 0; r2 < 10; r2++) {
        w.localStorage.setItem("sg-ruota-viste", JSON.stringify([impronta("ALFA BETA GAMMA"), impronta("BRAVO CHARLIE DELTA")]));
        var amici = {}; amici[impronta("CIAO COME STAI")] = 1;
        var Q2 = partita(amici), ord = [];
        for (var m2 = 0; m2 < 4; m2++) { Q2.nuovaManche(); ord.push(Q2.frase); }
        var giusto = ["DOMANI È UN ALTRO GIORNO", "CIAO COME STAI", "ALFA BETA GAMMA", "BRAVO CHARLIE DELTA"];
        if (JSON.stringify(ord) !== JSON.stringify(giusto)) no("ordine delle frasi " + JSON.stringify(ord));
      }
      out.push("ordine: mai vista → vista dagli amici → la mia più vecchia → la mia più nuova (10 volte)");
    } finally { w.SG_RUOTA_FRASI = vere; w.SG_RUOTA_TEMPO = tempo; w.localStorage.setItem("sg-ruota-viste", "[]"); }
    return out.join(" · ");
  } });

  // rp4 (16 dic 2026, giro 2): «La so!» non c'è più da nessuna parte (regole, descrizione, tasti, scritte) e niente faccine in partita
  //     (online in 3 a 360x640: chi aspetta vede di chi è il turno); il Mistero vale 5.000; le finestre che spiegano per intero
  //     nella prima partita della serata, dalla seconda solo il titolo per 2 s su tutti i telefoni.
  COPIONE.aggiungi("rp4", { nome: "Ruota giro 2: niente «La so!» né faccine, Mistero 5.000, finestre corte dalla seconda partita", fai: async function () {
    var out = [], nomi = ["Paky", "Mariagiovanna", "Luca"], imp = { manche: 2, prenota: false, veloce: false, mistero: true, cruci: false, express: false };
    var P = await W.apriTel("Paky", { x: 0, spiega: true, spiaRv: true, prima: function (w) { w.__impR = imp; } }); W.misuraTel("Paky", 360, 640, 0);
    if (!P.__RUOTA && P.SGCuore && P.SGCuore.scaricaGioco) await P.SGCuore.scaricaGioco(P.SGCuore.giocoDa("ruota"));
    var g = P.SGCuore.giocoDa("ruota"), testi = (g.regole || []).join(" ") + " " + (g.descrizione || "");
    if (/La so!|«La so»|bloccare la soluzione/.test(testi)) no("regole o descrizione parlano ancora di «La so!»");
    if (testi.replace(/<[^>]+>/g, "").indexOf("vale 5.000 in più") < 0) no("le regole non dicono che il Mistero vale 5.000");
    out.push("regole e descrizione senza «La so!», Mistero 5.000");
    P.localStorage.removeItem("sg-ruota-serata");
    async function partita(n) {
      var H0 = n === 1 ? "Paky" : "Dina"; nomi[0] = H0; var C = await W.apriStanza(W.finestra(H0), "La Ruota Fortunata");
      for (var i = 1; i < 3; i++) { if (n === 1) await W.apriTel(nomi[i], { hash: "gioco=ruota&stanza=" + C, spiega: true }); else await W.chiudiApp(nomi[i], { hash: "gioco=ruota&stanza=" + C, spiega: true }); W.misuraTel(nomi[i], 360, 640, i * 376); }
      await finche(function () { return A.contaDentro(vm(C)) === 3; }, 20000, "in saletta non sono in 3");
      await W.dorme(500);
      if (!await W.aspetta(function () { return W.clicca(W.finestra(H0), /Comincia/); }, 6000)) no("niente «Comincia»");
      await finche(function () { return vm(C).fase === "spiega" && !vm(C).sigla; }, 60000, function () { return "la prima finestra non arriva (" + JSON.stringify({ f: vm(C).fase, s: vm(C).sigla, g: vm(C).giocoFase, n: A.contaDentro(vm(C)) }) + ")"; });
      await W.dorme(900);
      var sp = vm(C).spg, righe = nomi.map(function (x) { return qa(W.finestra(x), ".ru-spg.on .ru-spg-righe p").length; }), tasti = nomi.map(function (x) { return qa(W.finestra(x), ".ru-spg.on button").length; });
      await W.scatta("Mariagiovanna", "rp4-finestra-partita" + n);
      if (n === 1 && (sp.corta || sp.ms < 4000 || righe.some(function (r) { return !r; }))) no("prima partita: finestra corta (" + JSON.stringify(sp) + " righe " + righe + ")");
      if (n === 2 && (!sp.corta || sp.ms !== 2000 || righe.some(function (r) { return r; }) || tasti.some(function (r) { return r; }))) no("seconda partita: finestra intera (" + JSON.stringify(sp) + " righe " + righe + " tasti " + tasti + ")");
      out.push("partita " + n + ": finestra " + (sp.corta ? "corta " : "intera ") + sp.ms + " ms, righe " + righe.join("/"));
      return C;
    }
    var C = await partita(1);
    // in partita: nessun «La so!», nessuna faccina; chi aspetta vede di chi è il turno
    var visti = 0, t0 = Date.now();
    while (Date.now() - t0 < 40000 && visti < 3) {
      var f = vm(C).fase;
      if (["gira", "consonante", "vocale", "girando"].indexOf(f) >= 0) {
        nomi.forEach(function (x) {
          var w = W.finestra(x), tx = (w.document.body.innerText || "");
          if (/La so!|La so:/.test(tx) || w.document.querySelector(".ru-btn.segreta")) no(x + ": c'è ancora «La so!» (" + f + ")");
          if (w.document.querySelector(".ru-sopra ~ * .sl-faccine, .ru-azioni .sl-faccine, .ru-facc")) no(x + ": ci sono ancora le faccine in partita");
          var turno = vm(C).turno, mio = (vm(C).giocatori || []).filter(function (p) { return p.nome === x; })[0];
          if (mio && mio.id !== turno && f !== "girando") { var on = w.document.querySelector(".ru-chip.tab2.on .n"), nt = (vm(C).giocatori || []).filter(function (p) { return p.id === turno; })[0]; if (!on || !nt || on.textContent !== nt.nome) no(x + ": non si vede di chi è il turno (" + f + ")"); }
        });
        if (!visti) await W.scatta("Luca", "rp4-aspetta-" + f);
        visti++; await W.dorme(2500);
      } else await W.dorme(300);
    }
    if (!visti) no("non si arriva a un turno di gioco");
    out.push("in partita: niente «La so!» né faccine, il turno si vede (" + visti + " controlli)");
    // chiude e ne apre un'altra: dalla seconda le finestre sono corte
    var serata = W.finestra("Paky").localStorage.getItem("sg-ruota-serata"); if (!serata) no("la prima partita non ha segnato la serata");
    var fP = document.getElementById("tel-Paky"); if (fP) fP.style.display = "none";
    await W.apriTel("Dina", { x: 0, spiega: true, spiaRv: true, prima: function (w) { w.__impR = imp; w.localStorage.setItem("sg-ruota-serata", serata); } }); W.misuraTel("Dina", 360, 640, 0);
    await partita(2);
    var mo = W.finestra("Dina").__RUOTA; if (mo && mo.creaPartita) { var Q = mo.creaPartita([{ id: "a", nome: "A" }, { id: "b", nome: "B" }], 3, { mistero: true, modo: "online" }); if (Q.puoSegreta && Q.puoSegreta("b")) no("il motore accetta ancora «La so!»"); }
    return out.join(" · ");
  } });
  // rp5 (22 dic 2026) due giochi veloci di fila presi dalla stessa persona: nel secondo gli altri NON vedono le lettere scritte nel primo e
  // chi scrive ha di nuovo «Rinuncio»; alla fine «hai vinto» (XP, livelli) esce solo dopo «X vince!»
  COPIONE.aggiungi("rp5", { nome: "Ruota: secondo gioco veloce pulito, «hai vinto» dopo la classifica svelata", fai: async function () {
    var out = [], imp = { manche: 1, prenota: true, veloce: false, mistero: false, cruci: false, express: false };
    var P = await W.apriTel("Paky", { x: 0, spiaRv: true, prima: function (w) { w.__impR = imp; } }), C = await W.apriStanza(P, "La Ruota Fortunata");
    var G = await W.apriTel("Giulia", { hash: "gioco=ruota&stanza=" + C, x: 380 }); W.misuraTel("Paky", 360, 640, 0); W.misuraTel("Giulia", 360, 640, 380);
    await finche(function () { return A.contaDentro(vm(C)) === 2; }, 20000, "in saletta non sono in 2"); await W.dorme(500);
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 6000)) no("niente «Comincia»");
    var Q = await finche(function () { var x = P.__RUOTA && P.__RUOTA.ultima; return x && x.fase === "lampo" && x.lampo ? x : null; }, 60000, "la frase lampo non parte");
    Q.lampoCoda = ["classica"]; Q.lampo.poi = 1;   // (come prima delle manche dalla seconda in poi: due giochi veloci di fila)
    function tasto(w, re) { return qa(w, "button").filter(function (b) { return re.test(b.textContent) && !b.disabled && b.offsetParent; })[0]; }
    async function prenota(n) {
      await finche(function () { return Q.fase === "lampo" && Q.lampo && !Q.lampo.chi && Q.lampo.n >= 2 && tasto(G, /PRENOTO/); }, 60000, "gioco veloce " + n + ": niente «PRENOTO»");
      W.toccaDito ? W.toccaDito(G, tasto(G, /PRENOTO/)) : (function (b) { ["pointerdown", "pointerup"].forEach(function (t) { b.dispatchEvent(new G.PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 5, pointerType: "touch", isPrimary: true })); }); b.click(); })(tasto(G, /PRENOTO/));
      await finche(function () { return Q.lampo.chi; }, 5000, "gioco veloce " + n + ": Giulia non prenota"); await W.dorme(900);
      if (qa(P, ".ru-cella.vivo").length) no("gioco veloce " + n + ": Paky vede lettere che Giulia non ha scritto («" + (vm(C).scr || {}).s + "»)");
      if (!tasto(G, /Rinuncio|Indietro/)) no("gioco veloce " + n + ": a Giulia manca «Rinuncio»");
      await W.scatta("Paky", "rp5-lampo" + n + "-guarda"); await W.scatta("Giulia", "rp5-lampo" + n + "-scrive");
    }
    async function scrive(frase, tab, n) {
      var let2 = []; for (var i = 0; i < tab.length; i++) if (tab.charAt(i) === "_") let2.push(frase.charAt(i).normalize("NFD").charAt(0));
      for (i = 0; i < let2.length; i++) { var b = qa(G, ".ru-qwerty .ru-btn.lettera").filter(function (x) { return x.textContent === let2[i] && x.offsetParent; })[0]; if (!b) no("manca il tasto " + let2[i]); b.dispatchEvent(new G.PointerEvent("pointerdown", { bubbles: true, cancelable: true, pointerId: 5, pointerType: "touch", isPrimary: true })); b.dispatchEvent(new G.PointerEvent("pointerup", { bubbles: true, cancelable: true, pointerId: 5, pointerType: "touch", isPrimary: true })); b.click(); await W.dorme(130); if (i === 3 && n) { await W.dorme(700); if (!qa(P, ".ru-cella.vivo").length) no("Paky non vede dal vivo quello che scrive Giulia"); } }
      tasto(G, /✓ Risolvi/).click();
    }
    await prenota(1); await scrive(Q.lampo.frase, Q.lampoTab(), 1);
    await finche(function () { return Q.fase === "lampo" && Q.lampo.bis; }, 30000, "il secondo gioco veloce non arriva");
    await prenota(2); await scrive(Q.lampo.frase, Q.lampoTab(), 0);
    out.push("due giochi veloci di fila a Giulia: nel secondo tabellone pulito e «Rinuncio» c'è");
    await finche(function () { return Q.fase === "gira"; }, 30000, "la manche non comincia"); await W.dorme(600);
    var br = await finche(function () { return tasto(G, /Risolvi/); }, 8000, "niente «Risolvi»"); br.click();
    await finche(function () { return Q.fase === "risolvi"; }, 8000, "non si risolve"); await W.dorme(500); await scrive(Q.frase, Q.vista().tab, 0);
    var visto = null, prima = null, t0 = Date.now();
    while (Date.now() - t0 < 45000 && (visto == null || prima == null)) {
      [P, G].forEach(function (w) { var b = tasto(w, /Avanti/); if (b && !b.__t) { b.__t = 1; b.click(); } });
      if (prima == null && qa(G, ".stp-vince").length) prima = Date.now();
      if (visto == null && qa(G, ".avviso-trofeo").length) { visto = Date.now(); if (prima == null) no("l'avviso «" + qa(G, ".avviso-trofeo")[0].textContent.slice(0, 40) + "» esce prima che si sappia chi ha vinto"); }
      await W.dorme(60);
    }
    if (prima == null) no("«X vince!» non si vede");
    out.push(visto ? "avviso degli XP " + ((visto - prima) / 1000).toFixed(1) + " s dopo «X vince!»" : "nessun avviso di XP (partita troppo corta)");
    return out.join(" · ");
  } });
  // rp6 le frasi nuove di data/ruota-nuove-d.js: caricate, senza doppioni, il gioco le pesca e le più lunghe stanno nel tabellone a 360x640
  COPIONE.aggiungi("rp6", { nome: "Ruota: le frasi nuove si pescano e le più lunghe stanno nel tabellone a 360", fai: async function () {
    var out = [], testo = await (await fetch("data/ruota-nuove-d.js?" + Date.now())).text(), fin = {}; new Function("window", testo)(fin); var N = fin.SG_RUOTA_FRASI, viste = {};
    var lung = N.slice().sort(function (a, b) { return b.f.length - a.f.length; }), scelte = lung.slice(0, 2).concat([N.slice().sort(function (a, b) { return Math.max.apply(0, b.f.split(" ").map(function (x) { return x.length; })) - Math.max.apply(0, a.f.split(" ").map(function (x) { return x.length; })); })[0]]);
    for (var i = 0; i < scelte.length; i++) {
      var nome = "L" + i; await W.apriTel(nome, { x: 0, spiaRv: true, prima: function (w) { w.__RUOTA_SPIEGA = false; w.__impR = { manche: 3, prenota: false, veloce: false, mistero: false, cruci: false, express: false }; } }); W.misuraTel(nome, 360, 640, 0);
      var w = W.finestra(nome); if (!w.__RUOTA) await w.SGCuore.scaricaGioco(w.SGCuore.giocoDa("ruota"));
      var T = w.SG_RUOTA_FRASI; if (!i) { T.forEach(function (x) { if (viste[x.f]) no("doppia: " + x.f); viste[x.f] = 1; }); N.forEach(function (x) { if (!viste[x.f]) no("non caricata: " + x.f); }); out.push(T.length + " frasi, " + N.length + " nuove, nessuna doppia"); }
      w.SG_RUOTA_TEMPO = []; w.SG_RUOTA_FRASI = [{ c: scelte[i].c, f: scelte[i].f }];   // (così la manche pesca per forza questa)
      await stessoTelefono(nome, ["Paky", "Giulia"]); var Q = w.__RUOTA.ultima; if (Q.frase !== scelte[i].f) no("pescata «" + Q.frase + "»");
      await W.dorme(600); var cas = qa(w, ".ru-tab .ru-cella:not(.vuota)"), lett = Q.frase.replace(/ /g, "").length, piene = 0;
      cas.forEach(function (c) { var r = c.getBoundingClientRect(); if (!r.width) return; piene++; if (r.left < -0.5 || r.right > w.innerWidth + 0.5 || r.top < -0.5 || r.bottom > w.innerHeight) no("casella fuori con «" + Q.frase + "»"); });
      if (piene < lett) no("caselle " + piene + " per " + lett + " lettere"); await W.scatta(nome, "rp6-" + i);
      out.push("«" + Q.cat + ": " + Q.frase + "» intera");
    }
    return out.join(" · ");
  } });
  // rp7 (23 dic 2026) TUTTE le frasi della Ruota (vecchie e nuove) messe scoperte nel tabellone vero a 360x640: righe giuste, niente parole spezzate,
  //     ogni lettera dentro la sua casella e dentro lo schermo, la categoria intera. Con foto.js e W.__pfOpz.gruppo fotografa: "lunghe" (le 30 più lunghe, anche mentre si risolve) o
  //     "segni" (tutte quelle con accenti o apostrofi: file s0001…, l'elenco nella console come [pf] JSON)
  COPIONE.aggiungi("rp7", { nome: "Ruota: tutte le frasi scoperte nel tabellone a 360x640", fai: async function () {
    var fin = {}, nuove = {}; for (var nf of ["frasi", "nuove-a", "nuove-b", "nuove-c", "nuove-d"]) { var testo = await (await fetch("data/ruota-" + nf + ".js?" + Date.now())).text(); new Function("window", testo)(fin); if (nf === "nuove-d") new Function("window", testo)(nuove); }
    var N = fin.SG_RUOTA_FRASI, D = nuove.SG_RUOTA_FRASI, gruppo = (W.__pfOpz || {}).gruppo;
    var w = await W.apriTel("T", { x: 0, spiaRv: true, prima: function (w) { w.__RUOTA_SPIEGA = false; w.__impR = { manche: 3, prenota: false, veloce: false, mistero: false, cruci: false, express: false }; } }); W.misuraTel("T", 360, 640, 0);
    await stessoTelefono("T", ["Paky", "Giulia"]); var Q = w.__RUOTA.ultima, ui = w.__RUOTA.ui(), guai = [], cat = {}, prima = Q.frase, COL = 12;
    if (!ui || !ui.cb || !ui.cb.onAzione) no("non trovo i comandi della partita");
    function metti(x, risolvi) {   // (la mossa «annulla» senza aver scritto niente ridisegna e basta)
      Q.frase = x.f; Q.cat = x.c; Q.chiamate = {}; Q.rivelate = {}; "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(function (L) { Q.rivelate[L] = 1; });
      if (risolvi) delete Q.rivelate[w.__RUOTA.solo(x.f).slice(-1)];
      Q.annullato = false; Q.fase = "risolvi"; ui.cb.onAzione("annulla", "vuoto"); if (Q.fase !== "gira") no("non si ridisegna: " + Q.fase);
      if (risolvi) { Q.annullato = false; ui.cb.onAzione("risolvi"); if (Q.fase !== "risolvi") no("non si apre «Risolvi»: " + Q.fase); }
    }
    function misura(x, dove) {
      var g = [], rr = w.__RUOTA.righe(x.f), lette = [];
      for (var r = 0; r < 4; r++) { var t = ""; for (var c = 0; c < COL; c++) { var d = ui.celle[r * COL + c]; t += d.className.indexOf("vuota") >= 0 ? " " : d.textContent || "_"; } if (t.trim()) lette.push(t.trim()); }
      if (rr.length > 4) g.push(rr.length + " righe"); if (lette.join("/").replace(/_/g, "") !== (dove ? rr.join("/").split("").filter(function (ch) { return Q.rivelate[ch.normalize("NFD").charAt(0)] || !/[A-ZÀÈÉÌÒÙ]/.test(ch); }).join("") : rr.join("/"))) g.push("righe lette «" + lette.join("/") + "»");
      ui.celle.forEach(function (d) { if (d.hidden || d.className.indexOf("vuota") >= 0 || !d.textContent) return; var b = d.getBoundingClientRect(), rg = w.document.createRange(); rg.selectNodeContents(d); var q = rg.getBoundingClientRect();
        if (b.left < 0 || b.right > w.innerWidth || b.top < 0 || b.bottom > w.innerHeight) g.push("casella fuori"); if (q.width > b.width + 0.5) g.push("«" + d.textContent + "» più larga della casella"); });
      if (ui.cat && (ui.cat.scrollWidth > ui.cat.clientWidth + 1 || ui.cat.scrollHeight > ui.cat.clientHeight + 2)) g.push("categoria tagliata"); if (ui.cat && !cat[x.c]) cat[x.c] = 1;
      if (g.length) guai.push((dove || "") + "«" + x.f + "» (" + x.c + "): " + g.filter(function (a, i) { return g.indexOf(a) === i; }).join(", "));
    }
    for (var i = 0; i < N.length; i++) { metti(N[i]); misura(N[i]); if (i % 40 === 0) await W.dorme(0); }
    var perL = (gruppo ? D : N).slice().sort(function (a, b) { return w.__RUOTA.righe(b.f).length - w.__RUOTA.righe(a.f).length || b.f.length - a.f.length; }).slice().sort(function (a, b) { return b.f.length - a.f.length; }).slice(0, 30);
    for (i = 0; i < perL.length; i++) { metti(perL[i], true); await W.dorme(60); misura(perL[i], "mentre si risolve "); if (gruppo === "lunghe") { await W.dorme(700); await W.scatta("T", "l" + String(i + 1).padStart(2, "0") + "r"); metti(perL[i]); await W.dorme(700); await W.scatta("T", "l" + String(i + 1).padStart(2, "0")); } else metti(perL[i]); }
    if (gruppo === "segni") { var S = D.filter(function (x) { return /[ÀÈÉÌÒÙ']/.test(x.f); }); console.log("[pf] " + JSON.stringify(S.map(function (x) { return x.f; })));
      for (i = 0; i < S.length; i++) { metti(S[i]); await W.dorme(i ? 40 : 1000); await W.scatta("T", "s" + String(i + 1).padStart(4, "0")); } }
    if (guai.length) no(guai.length + " guai: " + guai.slice(0, 12).join(" · "));
    return N.length + " frasi e " + Object.keys(cat).length + " categorie misurate, 30 anche mentre si risolve: nessun guaio" + (W.erroriTel().length ? " · ERRORI " + W.erroriTel().slice(0, 3).join(" / ") : "");
  } });
})();
