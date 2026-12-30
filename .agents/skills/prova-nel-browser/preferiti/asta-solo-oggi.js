// 🚀 MINI ASTA: SOLO LA STAGIONE DI QUEST'ANNO COL LANCIO ACCESO (22 dic 2026, il proprietario: «gli anni passati sono nascosti. Quando
// pubblichiamo l'app a tutti l'asta si può fare solamente per i giocatori di quest'anno»). Caricare: preferiti/asta.js,preferiti/asta-solo-oggi.js
// so1 Dove si scelgono le regole (stesso telefono, coi Bot, la saletta con gli amici) a 412 e 360: ospite nuovo e profilo finto non vedono gli anni
//     né il titolino «📅 Stagione»; IL PAPPONE (finto) sì; col lancio spento il profilo finto li vede come prima. «Trova la partita»: chi vede gli anni sceglie tra quest'anno e la
//     stagione del giorno e basta, gli altri cercano subito quest'anno.
// so2 Una regola ricordata dice 2017-18: col lancio acceso Giulia apre la stanza e coi Bot e trova quest'anno (foto e riga delle regole), si
//     comincia senza errori; IL PAPPONE con la 2017-18 ospita Giulia e Luca (lancio acceso anche da loro): giocano tutti la 2017-18.
// 🔓 Dalla sera del 27 dic 2026 le stagioni sono APERTE A TUTTI (ANNI_A_TUTTI): so1-so3 provano l'interruttore spento (se un giorno si richiude);
// so4 Aperte a tutti: ospite nuovo, profilo normale e lancio spento vedono la scelta dell'anno a 412 e 360 sullo stesso telefono, coi Bot e nella
//     saletta, senza scorrere e con le scritte a misura; «Trova la partita» solo quest'anno e la stagione del giorno; toccato un anno si legge sotto e nella riga delle regole.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, S17 = "2017-18", ANNI = /📅 Stagione|20(1[5-9]|2[0-5])-\d\d/;
  var foto = W.scatta || async function () {};
  function vis(e) { return !!e && e.getClientRects().length > 0; }
  function vm(C) { return W.vmDi(C) || {}; }
  function misura(nome, L, H) { var f = document.getElementById("tel-" + nome); f.style.cssText = "position:absolute;top:0;left:0;border:0;width:" + L + "px;height:" + H + "px"; f.contentWindow.dispatchEvent(new Event("resize")); }
  function chiudi() { [].forEach.call(document.querySelectorAll("iframe"), function (f) { f.remove(); }); W.BR.tel = {}; }
  // il testo delle regole a vista, anche dentro «Altre regole» (chiuse)
  function anni(d) { var m = ANNI.exec(d.body.textContent || ""); return m ? m[0] : null; }
  async function tessera(w) {
    var t = await W.aspetta(function () { return w.document.querySelector('.tessera[data-gioco="astafanta"]'); }, 25000); if (!t) no("niente tessera della Mini Asta");
    t.click(); await W.aspetta(function () { return w.document.querySelector(".modo-grande"); }, 25000); await W.dorme(500);
  }
  // 🔎 (28 dic 2026) «Trova la partita» chiede quest'anno o la stagione del giorno, a chi può scegliere l'anno (di solito tutti): due riquadri e basta,
  // mai la griglia degli anni né un'altra stagione. Con l'interruttore spento chi non può (sceglie = false) cerca subito quest'anno, senza vedere anni. Torna che cosa non va
  async function trovaMale(w, sceglie) {
    if (!sceglie) {
      if (!await W.aspetta(function () { return w.document.querySelector(".tp-attesa .tp-testa"); }, 6000)) return "non comincia a cercare";
      await W.dorme(500); var no1 = anni(w.document); return w.document.querySelector(".tp-anno") ? "si può scegliere la stagione" : no1 ? "si vede «" + no1 + "»" : null;
    }
    var l = await W.aspetta(function () { var q = w.document.querySelectorAll(".tp-anno"); return q.length ? [].slice.call(q) : null; }, 6000); if (!l) return "manca la scelta tra quest'anno e la stagione del giorno";
    var g = w.SGCuore.stagioneGiorno.oggi(), tx = l.map(function (b) { return b.textContent; }), altri = (w.document.body.textContent.match(/20(1[5-9]|2[0-5])-\d\d/g) || []).filter(function (a) { return a !== g; });
    if (l.length !== 2 || !vis(l[0]) || !vis(l[1]) || !/^Quest'anno/.test(tx[0]) || tx[1].indexOf("La stagione del giorno") !== 0 || tx[1].indexOf("Serie A " + g) < 0) return "i riquadri sono " + JSON.stringify(tx) + " (la stagione del giorno è " + g + ")";
    if (altri.length || w.document.querySelector(".as-anni")) return "si vede anche " + (altri[0] || "la griglia degli anni");
    return null;
  }
  function modi(w) { return [].filter.call(w.document.querySelectorAll(".modo-grande"), vis).map(function (b) { return b.textContent.trim().slice(0, 24); }).join(" / "); }
  function opz(nome, lancio, tipo, altro) {
    return Object.assign({ x: 0, pa: true, soloVisibili: true, senzaVecchiaSala: W.__SG_ANNI_A_TUTTI === undefined, prima: function (w) { w.__lancio = lancio; if (altro) w.__imp = altro; } }, tipo === "ospite" ? { profilo: false } : tipo === "pap" ? { profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } } : {});
  }
  async function apri(nome, lancio, tipo, L, H) {
    chiudi(); var w = await W.apriTel(nome, opz(nome, lancio, tipo)); misura(nome, L, H);
    if (tipo === "ospite") {   // (la prima volta «Come ti chiami?», poi è già ospite)
      var g = await W.aspetta(function () { return w.document.querySelector(".bp-gioca") || w.document.querySelector(".tessera"); }, 25000); if (!g) no("ospite: non si apre");
      if (g.classList.contains("bp-gioca")) { g.click(); await W.dorme(800); }
      var io = await W.aspetta(function () { return w.SGCuore.profiloAttivo(); }, 8000); if (!io || !io.ospite) no("non è un ospite");
    }
    return w;
  }
  async function giro(aperte) {
    chiuse(!aperte);
    var casi = [["Nuovo", true, "ospite", false], ["Giulia", true, "profilo", false], ["Pap", true, "pap", true], ["Sara", false, "profilo", true]], out = [];
    if (aperte) casi = casi.filter(function (k) { return k[0] !== "Pap"; }).map(function (k) { return [k[0], k[1], k[2], true]; });
    for (var m = 0; m < 2; m++) for (var i = 0; i < casi.length; i++) {
      var K = casi[i], L = m ? 360 : 412, H = m ? 640 : 915, et = K[0] + " " + L;
      var vie = [["telefono", /Su questo telefono/], ["bot", /Gioca coi Bot/], ["amici", /apro io|Con gli amici/], ["trova", /Trova la partita/]];
      for (var j = 0; j < vie.length; j++) {
        var V = vie[j], nm = K[0] + L + j, w = await apri(nm, K[1], K[2], L, H); await tessera(w);
        if (!W.clicca(w, V[1], ".modo-grande")) no(et + ": manca il modo " + V[0] + " (" + modi(w) + ")");
        await W.dorme(1200);
        if (V[0] === "amici") {   // le regole prima della stanza, se ci sono, poi quelle dentro la saletta
          var a0 = anni(w.document); if (/Apri la stanza/.test(w.document.body.textContent) && !!a0 !== K[3]) no(et + ", regole prima della stanza: " + (a0 || "niente anni"));
          W.clicca(w, /Apri la stanza/);
          if (!await W.aspetta(function () { return [].filter.call(w.document.querySelectorAll(".sl-regole"), vis)[0]; }, 25000)) no(et + ": niente ⚙️ Regole in saletta");
          await W.dorme(500); [].filter.call(w.document.querySelectorAll(".sl-regole"), vis)[0].click(); await W.dorme(700);
        }
        if (V[0] === "trova") { var tm = await trovaMale(w, K[3]); if (tm) no(et + ", trova: " + tm); if ((w.__err || []).length) no(et + ", trova: " + w.__err[0]); await foto(nm, [aperte ? "aperte" : "spento", L, K[0], "trova"].join("-")); continue; }
        var a = anni(w.document), vuole = K[3];
        var regole = /Come si compra|Asta normale/.test(w.document.body.textContent);
        if (aperte && vuole && a) {   // la griglia degli anni: tutta in vista senza scorrere, 12 tasti, nessuna scritta tagliata; poi si tocca il 2015-16
          var chip = [].filter.call(w.document.querySelectorAll(".modo-chip"), function (b) { return vis(b) && /^(Oggi|20\d\d-\d\d)$/.test((b.querySelector(".mt") || {}).textContent || ""); }); if (chip.length !== 12) no(et + ", " + V[0] + ": gli anni sono " + chip.length);
          await foto(nm, "aperte-" + [L, K[0], V[0]].join("-"));
          chip.forEach(function (b) { var r = b.getBoundingClientRect(), m = b.querySelector(".mt"), s = b.closest(".pp-corpo, .schermata, body"), g = parseFloat(w.getComputedStyle(m).fontSize); var su = w.document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); if (!su || !b.contains(su)) no(et + ", " + V[0] + ": «" + m.textContent + "» è coperto"); if (r.top < 0 || r.bottom > H - 60 || r.left < 0 || r.right > L) no(et + ", " + V[0] + ": «" + m.textContent + "» non è in vista (" + Math.round(r.top) + "-" + Math.round(r.bottom) + ")"); if (m.scrollWidth > m.clientWidth + 1) no(et + ": «" + m.textContent + "» tagliato"); if (g > 18) no(et + ": scritte da " + g); });
          var c15 = chip[11]; c15.click(); await W.dorme(300); if (!/attiva/.test(c15.className) || !/36 gol di Higuaín/.test(w.document.body.textContent)) no(et + ", " + V[0] + ": toccato il 2015-16 non si accende"); await foto(nm, "aperte-" + [L, K[0], V[0], "toccato"].join("-"));
          chip[0].click(); await W.dorme(100);
        }
        if (!aperte) await foto(nm, [L, K[0], V[0]].join("-"));
        if (V[0] === "bot" && !regole) { regole = true; vuole = !!a && K[3]; }   // (coi Bot si può partire dritti, senza regole)
        if (!regole) no(et + ", " + V[0] + ": non sono alle regole («" + A.T(w).slice(0, 90) + "»)");
        if (!!a !== vuole) no(et + ", " + V[0] + ": " + (a ? "si vede «" + a + "»" : "la scelta dell'anno non c'è"));
        if ((w.__err || []).length) no(et + ", " + V[0] + ": " + w.__err[0]);
      }
      out.push(et + (K[3] ? " vede gli anni" : " niente anni"));
    }
    chiudi(); return out.join("; ");
  }
  function chiuse(si) { if (si) W.__SG_ANNI_A_TUTTI = false; else delete W.__SG_ANNI_A_TUTTI; }
  COPIONE.aggiungi("so1", { nome: "Mini Asta, interruttore spento: chi vede la scelta dell'anno", fai: function () { return giro(false); } });
  COPIONE.aggiungi("so4", { nome: "Mini Asta, stagioni aperte a tutti: la scelta dell'anno la vede anche un ospite, senza scorrere", fai: function () { return giro(true); } });
  // so5 (27 dic 2026) La scelta della stagione con le tre figurine, sullo stesso telefono a 360x640: ogni anno prende il dito per almeno 44 px, la fascia dice
  //     l'anno, la riga e i tre campioni giusti; cambiando anno la fascia non resta mai vuota e non cambia misura, e il resto della schermata non si tocca; una
  //     foto che non arriva lascia anno e riga. La scelta va nelle regole e resta segnata.
  COPIONE.aggiungi("so5", { nome: "Mini Asta: la fascia con le tre figurine di ogni stagione", fai: async function () { chiuse(false);
    var L = 360, H = 640, w = await apri("Anna", true, "profilo", L, H); await tessera(w); if (!W.clicca(w, /Su questo telefono/, ".modo-grande")) no("manca il modo"); 
    var d = w.document, F = await W.aspetta(function () { return d.querySelector(".pp-regole .as-annata"); }, 15000); if (!F) no("niente fascia");
    var chip = [].slice.call(d.querySelectorAll(".as-anni .modo-chip")).filter(function (b) { return !/Europa|Nazionali/.test(b.getAttribute("aria-label") || b.textContent); }); /* (🌍 «Europa» e 🌐 «Nazionali», in prova solo per IL PAPPONE, non sono anni) */ if (chip.length !== 12) no("gli anni sono " + chip.length);
    F.scrollIntoView({ block: "center" }); await W.dorme(400);
    function src() { var i = F.querySelector("img"); return i && i.complete && i.naturalWidth ? (/asta-stagioni\/(?:stemmi\/)?([^.]+)\./.exec(i.src) || [])[1] : null; }
    if (!await W.aspetta(function () { return src() === "oggi"; }, 8000)) no("su Oggi non ci sono le figurine di oggi: " + src());
    await W.dorme(4000);   // (le altre foto arrivano da sole, una alla volta)
    var minimo = 99;
    chip.forEach(function (b) { var r = b.getBoundingClientRect(), x = (r.left + r.right) / 2, n = 0; for (var y = Math.floor(r.top) - 20; y < r.bottom + 20; y++) { var e = d.elementFromPoint(x, y); if (e && b.contains(e)) n++; } minimo = Math.min(minimo, n); });
    if (minimo < 44) no("un anno prende il dito solo per " + minimo + " px");
    // 🌍🌐 (30 dic 2026) chi vede Europa e Nazionali: le voci a parole su una riga loro, larghe quanto la scritta, mai accavallate; gli anni sotto, 6 per riga, senza vuoto in più
    var par = [].slice.call(d.querySelectorAll(".as-anni .as-parole > .modo-chip")), tutte = [].slice.call(d.querySelectorAll(".as-anni .modo-chip"));
    if (par.length) {
      if (par.map(function (b) { return b.textContent.trim(); }).join() !== "Oggi,Europa,Nazionali") no("la prima riga dice " + par.map(function (b) { return b.textContent.trim(); }).join());
      par.forEach(function (b) { var m = b.querySelector(".mt"); if (m.scrollWidth > b.clientWidth + 1) no(b.textContent + ": la scritta è tagliata"); var r = b.getBoundingClientRect(), x = (r.left + r.right) / 2, n = 0; for (var y = Math.floor(r.top) - 20; y < r.bottom + 20; y++) { var e = d.elementFromPoint(x, y); if (e && b.contains(e)) n++; } if (n < 44) no(b.textContent + " prende il dito solo per " + n + " px"); });
      var R = tutte.map(function (b) { return b.getBoundingClientRect(); });
      for (var i1 = 0; i1 < R.length; i1++) for (var i2 = i1 + 1; i2 < R.length; i2++) if (R[i1].left < R[i2].right - 1 && R[i2].left < R[i1].right - 1 && R[i1].top < R[i2].bottom - 1 && R[i2].top < R[i1].bottom - 1) no(tutte[i1].textContent + " si accavalla con " + tutte[i2].textContent);
      var yP = par[0].getBoundingClientRect().bottom, anni = chip.filter(function (b) { return !b.closest(".as-parole"); }), y1 = anni[0].getBoundingClientRect().top, y2 = anni[6].getBoundingClientRect().top;
      if (anni.slice(0, 6).some(function (b) { return Math.abs(b.getBoundingClientRect().top - y1) > 1; }) || anni.length !== 11) no("gli anni non sono 6 per riga");
      if (y2 - y1 > 37) no("tra le righe degli anni c'è un vuoto di " + Math.round(y2 - y1 - 36) + " px"); if (y1 < yP) no("gli anni stanno sopra le voci");
      ["Europa", "Nazionali"].forEach(function (t) { var b = par.filter(function (x) { return x.textContent.trim() === t; })[0], m = b.querySelector(".mt"), fs0 = parseFloat(w.getComputedStyle(m).fontSize), fs1 = parseFloat(w.getComputedStyle(anni[0].querySelector(".mt")).fontSize); if (Math.abs(fs0 - fs1) > 0.5) no(t + ": scritta di " + fs0 + " px, gli anni " + fs1); });
    }
    var h0 = F.offsetHeight, vuota = 0, altro = [], box = F.closest(".pp-regole");
    var oss = new w.MutationObserver(function (l) { l.forEach(function (m) { if (!F.contains(m.target) && m.target.closest && !m.target.closest(".as-anni")) altro.push(m.target.className); }); if (!F.querySelector("img")) vuota++; }); oss.observe(box, { subtree: true, childList: true, attributes: true, characterData: true });
    var alte = {};
    for (var g = 0; g < 2; g++) for (var i = 11; i >= 0; i--) {
      chip[i].click(); await W.dorme(60); var an = chip[i].textContent, k = an === "Oggi" ? "oggi" : an, dice = F.querySelector("b").textContent, riga = F.querySelector(".as-ann-dice span");
      if (src() !== k || dice !== (k === "oggi" ? "2026-27" : k) || !riga.textContent) no(an + ": la fascia dice " + dice + ", foto " + src());
      if (F.offsetHeight !== h0) no(an + ": la fascia cambia misura, " + F.offsetHeight + " invece di " + h0); if (riga.offsetHeight > 56 || riga.scrollWidth > riga.clientWidth + 1) no(an + ": la riga non ci sta (" + riga.offsetHeight + ")");
      if (chip.filter(function (b) { return /attiva/.test(b.className); }).length !== 1 || !/attiva/.test(chip[i].className)) no(an + " non è l'unico acceso"); alte[Math.round(riga.offsetHeight)] = 1;
    }
    oss.disconnect(); if (vuota) no("cambiando anno la fascia resta vuota " + vuota + " volte"); if (altro.length) no("cambiando anno si tocca altro: " + altro.slice(0, 3));
    // una foto che non arriva
    var V = w.Image; w = await apri("Rita", true, "profilo", L, H); await tessera(w); await W.dorme(500);
    var VI = w.Image; w.Image = function () { var im = new VI(), ds = Object.getOwnPropertyDescriptor(w.HTMLImageElement.prototype, "src"); Object.defineProperty(im, "src", { set: function (u) { ds.set.call(im, /asta-stagioni\/(stemmi\/)?2018/.test(u) ? "carte/asta-stagioni/non-ce.webp" : u); }, get: function () { return ds.get.call(im); } }); return im; };
    W.clicca(w, /Su questo telefono/, ".modo-grande"); F = await W.aspetta(function () { return w.document.querySelector(".pp-regole .as-annata"); }, 15000); await W.dorme(2500);
    var c18 = [].filter.call(w.document.querySelectorAll(".as-anni .modo-chip"), function (b) { return b.textContent === "2018-19"; })[0]; c18.click(); await W.dorme(700);
    if (F.querySelector("img") || F.querySelector("b").textContent !== "2018-19" || !/Cristiano Ronaldo/.test(F.textContent)) no("senza la foto del 2018-19: «" + F.textContent + "», foto " + !!F.querySelector("img"));
    if ((w.__err || []).length) no(w.__err[0]); chiudi();
    return "12 anni, ognuno prende il dito per almeno " + minimo + " px; fascia alta " + h0 + " px sempre, mai vuota; senza foto restano anno e riga";
  } });
  async function stanza(P) {
    await tessera(P); if (!W.clicca(P, /apro io|Con gli amici/, ".modo-grande")) no("niente online"); await W.dorme(500); W.clicca(P, /Apri la stanza/);
    var c = await W.aspetta(function () { var b = P.document.querySelector(".sl-cod b"); return b && /^[A-Z0-9]{4}$/.test(b.textContent) ? b.textContent : null; }, 25000); if (!c) no("la stanza non si apre"); return c;
  }
  // so3 Gli amici del proprietario (ANNI_ANCHE): «Il Duce» e « IL  DUCE 2 » (profili finti) vedono gli anni; Mario, «Il Duce 3» e un ospite che si
  //     chiama «il duce» no; IL PAPPONE sì; in «Trova la partita» chi vede gli anni ha quest'anno e la stagione del giorno, gli altri niente. Poi «Il Duce» ospita la 2017-18: un amico e un ospite nuovo la giocano.
  COPIONE.aggiungi("so3", { nome: "Mini Asta, lancio: gli anni anche agli amici del proprietario", fai: async function () { chiuse(true);
    var casi = [["Il Duce", "Il Duce", true], ["Il Duce 2", " IL  DUCE 2 ", true], ["Pap", "IL PAPPONE", true], ["Mario", "Mario", false], ["Il Duce 3", "Il Duce 3", false], ["Ospite", null, false]];
    var vie = [["telefono", /Su questo telefono/], ["trova", /Trova la partita/]], out = [];
    for (var i = 0; i < casi.length; i++) {
      var K = casi[i], id = "D" + i, L = i % 2 ? 360 : 412, H = i % 2 ? 640 : 915, w;
      if (!K[1]) {   // (un ospite che si scrive «il duce»)
        chiudi(); w = await W.apriTel(id, opz(id, true, "ospite")); misura(id, L, H);
        var b = await W.aspetta(function () { return w.document.querySelector(".bp-gioca"); }, 25000), c = w.document.querySelector(".bp-ing-nome"); if (!b || !c) no("ospite: manca «Come ti chiami?»");
        c.value = "il duce"; c.dispatchEvent(new w.Event("input", { bubbles: true })); await W.dorme(200); b.click(); await W.dorme(1000);
      }
      for (var j = 0; j < 2; j++) {
        if (!K[1]) w = await apri(id, true, "ospite", L, H);
        else { chiudi(); w = await W.apriTel(id, Object.assign(opz(id, true, ""), { profilo: { nome: K[1], uid: "finto-" + i } })); misura(id, L, H); }
        var io = w.SGCuore.profiloAttivo() || {};
        if (K[1] ? io.ospite || io.nome !== K[1] : !io.ospite || io.nome !== "il duce") no(K[0] + ": il profilo di prova è «" + io.nome + "», ospite " + !!io.ospite);
        await tessera(w); if (!W.clicca(w, vie[j][1], ".modo-grande")) no(K[0] + ": manca " + vie[j][0]);
        await W.dorme(1200); await foto(id, ["so3", K[0], vie[j][0]].join("-"));
        if (!j && !/Come si compra|Asta normale/.test(w.document.body.textContent)) no(K[0] + ": non sono alle regole");
        if (j) { var tm = await trovaMale(w, K[2]); if (tm) no(K[0] + ", trova: " + tm); if ((w.__err || []).length) no(K[0] + ": " + w.__err[0]); continue; }
        var a = anni(w.document); if (!!a !== K[2]) no(K[0] + ", " + vie[j][0] + ": " + (a ? "si vede «" + a + "»" : "la scelta dell'anno non c'è"));
        if ((w.__err || []).length) no(K[0] + ": " + w.__err[0]);
      }
      out.push(K[0] + (K[2] ? " sì" : " no"));
    }
    chiudi();
    var P = await W.apriTel("Duce", Object.assign(opz("Duce", true, "", { formato: "fanta", stagione: S17 }), { profilo: { nome: "Il Duce", uid: "finto-duce" } })), C = await stanza(P);
    await W.apriTel("Luca", Object.assign(opz("", true, "profilo"), { hash: "gioco=astafanta&stanza=" + C, x: 185 }));
    var n = await W.apriTel("Nina", Object.assign(opz("", true, "ospite"), { hash: "gioco=astafanta&stanza=" + C, x: 370 }));
    var g = await W.aspetta(function () { return n.document.querySelector(".bp-gioca"); }, 15000); if (g) g.click();
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3; }, 20000)) no("non sono in 3 ma in " + (vm(C).giocatori || []).length);
    if (vm(C).stagione !== S17) no("nella saletta del Duce la stagione è " + vm(C).stagione);
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase === "asta" && vm(C).asta && vm(C).asta.carta; }, 30000)) no("l'asta del Duce non comincia");
    await W.dorme(1500);
    ["Duce", "Luca", "Nina"].forEach(function (k) {
      var f = W.finestra(k), S = (f.SG_FANTA_STAGIONI || {})[S17];
      if (!S || f.SG_FANTA_QUOTAZIONI !== S.QUOTAZIONI || !f.document.querySelector(".as-stagione")) no("su " + k + " non è la 2017-18");
    });
    await foto("Nina", "so3-ospite-in-partita");
    var e = W.erroriTel(); if (e.length) no(e.slice(0, 2).join(" | "));
    out.push("Il Duce ospita la 2017-18, la giocano un amico e un ospite (" + vm(C).asta.carta.nome + ")");
    chiudi(); return out.join("; ");
  } });
  COPIONE.aggiungi("so2",{ nome: "Mini Asta, lancio: la regola ricordata con un anno passato, e il proprietario che ospita la 2017-18", fai: async function () { chiuse(true);
    var x = [], i, IMP = { formato: "fanta", stagione: S17 }, casi = [["Giulia", "", null], ["Pap", "pap", S17]];
    for (i = 0; i < 2; i++) {
      chiudi(); var K = casi[i], P = await W.apriTel(K[0], opz(K[0], true, K[1], IMP)), C = await stanza(P);
      for (var j = 0; j < 2; j++) await W.apriTel(["Luca", "Marta"][j], Object.assign(opz("", true, "profilo"), { hash: "gioco=astafanta&stanza=" + C, x: 185 * (j + 1) }));
      if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3; }, 15000)) no("non sono in 3");
      if ((vm(C).stagione || null) !== K[2]) no(K[0] + ": in saletta la stagione è " + vm(C).stagione);
      var r = P.__giochiAsta.astafanta.riassunto(P.__t.impostazioni); if (/2017-18/.test(r) !== !!K[2]) no(K[0] + ": la riga delle regole dice «" + r + "»");
      W.clicca(P, /Comincia/);
      if (!await W.aspetta(function () { return vm(C).fase === "asta" && vm(C).asta && vm(C).asta.carta; }, 30000)) no(K[0] + ": l'asta non comincia");
      await W.dorme(1500);
      [K[0], "Luca", "Marta"].forEach(function (n) { var w = W.finestra(n), s = !!w.document.querySelector(".as-stagione"), S = (w.SG_FANTA_STAGIONI || {})[S17];
        if (s !== !!K[2]) no(K[0] + " ospita: su " + n + " la scritta dell'anno " + (s ? "c'è" : "non c'è"));
        if ((!!S && w.SG_FANTA_QUOTAZIONI === S.QUOTAZIONI) !== !!K[2]) no(K[0] + " ospita: su " + n + " i calciatori non sono dell'anno giusto"); });
      var e = W.erroriTel(); if (e.length) no(e.slice(0, 2).join(" | "));
      x.push(K[0] + " ospita: " + (K[2] || "quest'anno") + " su 3 telefoni (" + vm(C).asta.carta.nome + ")");
    }
    // coi Bot, con la regola ricordata
    chiudi(); var B = await W.apriTel("Bice", opz("Bice", true, "", IMP)); await tessera(B); W.clicca(B, /Gioca coi Bot/, ".modo-grande"); await W.dorme(1000); W.clicca(B, /Comincia|Gioca ▶/, ".btn-primario");
    if (!await W.aspetta(function () { return B.__t && B.document.querySelector(".st-stadio"); }, 20000)) no("coi Bot non comincia («" + A.T(B).slice(0, 90) + "»)");
    if (B.document.querySelector(".as-stagione") || B.__t.impostazioni.stagione) no("coi Bot è partito un anno passato");
    x.push("coi Bot quest'anno"); if (W.erroriTel().length) no(W.erroriTel()[0]);
    chiudi(); return x.join("; ");
  } });
})();
