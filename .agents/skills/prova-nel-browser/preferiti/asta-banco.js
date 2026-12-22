// =========================================================================================================================
// L'ASTA DEI TEMI SENZA LA SALA (3 dic 2026 sera, il proprietario: «voglio che torni come era una volta, con l'oggetto all'asta, senza la sala
// dove uno alza il cartellino… preferisco uno sfondo più pulito… magari uno personalizzato per ogni tema»). Si carica dopo preferiti/asta.js.
// ab1 Online in 3 + chi guarda (Zombie, round misti): l'oggetto grande al centro, l'offerta, il tempo, i tasti; niente banditore, sedie,
//     palette né fumetto; lo sfondo del tema mai sopra l'oggetto; chi rilancia si accende; «AGGIUDICATO!» resta come scritta.
// ab2 Stesso telefono in 4: si offre toccando il proprio gettone, «passo», il salto del rilancio; nessuno sopra l'altro, niente scorre.
// abf (per le foto) online in 3 o 6 e stesso telefono in 3: con W.__scatta (strumento D:/SG-asta-prove/asta-banco/foto.js) le foto
//     a 360x780 e 360x640 dell'asta (dopo un rilancio) e di «AGGIUDICATO!». Funziona anche col gioco di prima (le foto «prima»).
// Uso: await COPIONE.carica("preferiti/asta.js"); await COPIONE.carica("preferiti/asta-banco.js"); await COPIONE.prova("ab1")
// =========================================================================================================================
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T;
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function visibile(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && visibile(b); })[0] || null; }
  function prezzo(w) { var b = q(w, ".sa-prezzo b"); return b ? parseInt(b.textContent, 10) : null; }
  function capoNome(w) { var p = qa(w, ".sa-pers.guida")[0]; return p ? p.querySelector("b").textContent : null; }
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function nomeDiId(C, id) { var g = (vm(C).giocatori || []).filter(function (x) { return x.id === id; })[0]; return g ? g.nome : null; }
  function manda(nome, m) { if (nome === "Paky") return false; W.reteDi(nome).invia(m); return true; }
  var MISURE = [[360, 780], [360, 640]];
  // la foto di un telefono a misura vera
  async function scatta(nome, cosa, misure) {
    if (!W.__scatta) return;
    if (!misure && W.__abMisure) misure = W.__abMisure;   // (le misure scelte da chi fa le foto, es. anche 412x915)
    var f = document.getElementById("tel-" + nome), w = W.finestra(nome), vecchio = f.style.cssText;
    for (var i = 0; i < (misure || MISURE).length; i++) {
      var m = (misure || MISURE)[i];
      f.style.cssText = "position:fixed;top:0;left:0;width:" + m[0] + "px;height:" + m[1] + "px;border:0;z-index:99999;background:#000;transform:none";
      w.dispatchEvent(new w.Event("resize")); await W.dorme(500);
      await W.__scatta(cosa + "-" + m[0] + "x" + m[1], m[0], m[1]);
    }
    f.style.cssText = vecchio; w.dispatchEvent(new w.Event("resize")); await W.dorme(150);
  }
  async function online(nomi, imp, guarda) {
    var P = await W.apriTel("Paky", { x: 0, pa: true, soloVisibili: true, prima: function (w) { w.__imp = imp; } }), C = await W.apriStanza(P, "L'Asta");
    for (var i = 1; i < nomi.length; i++) await W.apriTel(nomi[i], { hash: "gioco=asta&stanza=" + C, x: 185 * i, soloVisibili: true });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === nomi.length; }, 15000)) no("non sono entrati in " + nomi.length);
    if (guarda) await W.apriTel(guarda, { hash: "gioco=asta&stanza=" + C + "&guarda=1", x: 185 * nomi.length, soloVisibili: true });
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    return { P: P, C: C };
  }
  // online: si va avanti fino alla prossima asta a voce (round normale, lotto doppio o pacco); torna la sua fase
  async function finoAllAsta(P, C, fino) {
    while (Date.now() < fino) {
      var v = vm(C);
      if (v.fase === "asta" && v.asta) return v;
      if (v.fase === "racconto" || v.fase === "voto" || v.fase === "fine") return null;
      if (v.fase === "scelta") {
        if (v.sceglieId === "host") { var cc = qa(P, ".as-griglia .as-carta:not([disabled])")[0]; if (cc) cc.click(); }
        else manda(nomeDiId(C, v.sceglieId), { t: "scegli", idx: 0, n: v.nScelta, nome: v.tavolo[0].nome });
        await W.aspetta(function () { return vm(C).fase !== "scelta" || vm(C).nScelta !== v.nScelta; }, 4000); continue;
      }
      if (v.fase === "busta" && v.busta) {
        var b = v.busta;
        b.gara.forEach(function (id) { var n = nomeDiId(C, id); if (n && n !== "Paky" && b.chiusi.indexOf(id) < 0) manda(n, { t: "busta", n: b.n, q: 1 }); });
        var okP = bott(P, ".as-bus-piede .btn", /Chiudo la busta|Non offro/); if (okP) okP.click();
        await W.aspetta(function () { return vm(C).fase !== "busta" || (vm(C).busta || {}).n !== b.n; }, 17000); continue;
      }
      W.clicca(P, /Vedi le carte|Avanti/); await W.dorme(300);
    }
    return null;
  }
  // tutti passano tranne chi guida: l'asta si chiude
  function passanoTutti(P, C, nomi) {
    var z = vm(C); if (!z.asta) return;
    nomi.forEach(function (n) { if (idDi(n) === z.asta.leaderId) return; if (n === "Paky") { var bp = bott(P, ".sa-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: z.asta.n }); });
  }

  // sullo stesso telefono: si arriva all'asta della prima carta coi nomi dati
  async function locale(NL, IMP) {
    var L = await W.apriTel("Paky", { x: 0, pa: true, soloVisibili: true, prima: function (w) { w.__imp = IMP; } });
    var tess = await W.aspetta(function () { return A.tessera(L, "L'Asta"); }, 6000); if (!tess) no("non trovo la tessera dell'Asta");
    tess.click(); await W.dorme(400);
    if (!W.clicca(L, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
    await W.aspetta(function () { return q(L, ".sala-riga input"); }, 3000);
    while (qa(L, ".sala-riga input").length < NL.length) { if (!W.clicca(L, /Aggiungi giocatore/)) break; await W.dorme(80); }
    qa(L, ".sala-riga input").forEach(function (c, k) { c.value = NL[k] || ""; c.dispatchEvent(new L.Event("input", { bubbles: true })); });
    for (var k = 0; k < 10 && !L.__t; k++) { await W.dorme(300); if (L.__t) break; var b = qa(L, ".schermata .piede button").filter(function (y) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(y.textContent) && !y.disabled; })[0]; if (b) b.click(); }
    var fin = Date.now() + 60000;
    while (Date.now() < fin && !(q(L, ".sa-pers") && prezzo(L) != null)) {
      if (/Passa il telefono a/.test(T(L))) { W.clicca(L, /^Sono /); await W.dorme(150); continue; }
      var carte = qa(L, ".as-carta:not([disabled])"); if (carte.length) { carte[0].click(); await W.dorme(250); continue; }
      W.clicca(L, /Vedi le carte|Avanti/); await W.dorme(250);
    }
    if (!q(L, ".sa-pers")) no("stesso telefono: non arrivo all'asta");
    return L;
  }
  // 📏 la schermata a una misura: niente sala, niente scorre, l'oggetto intero, niente sopra un'altra cosa
  function tocca(a, b) { return a.width && b.width && a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1; }
  function controlla(w, dove) {
    var x = [], r = q(w, ".schermata.sa-sala.ab");
    if (!r) return [dove + ": non c'è la schermata nuova dell'asta"];
    [".sa-ban", ".sa-sedia", ".sa-paletta", ".sa-bolla", ".sa-platea", ".sa-leggio", ".sa-martello"].forEach(function (s) { if (q(w, s)) x.push(dove + ": c'è ancora " + s); });
    if (r.scrollHeight > r.clientHeight + 1) x.push(dove + ": la schermata va oltre lo schermo (" + r.scrollHeight + " > " + r.clientHeight + ")");
    var c = q(w, ".ab-centro"); if (c.scrollHeight > c.clientHeight + 1) x.push(dove + ": l'oggetto è tagliato (" + c.scrollHeight + " > " + c.clientHeight + ")");
    var pan = q(w, ".ab-pannello").getBoundingClientRect(), tempo = q(w, ".sa-tempo").getBoundingClientRect(), testa = q(w, ".sa-testa").getBoundingClientRect();
    if (pan.bottom > tempo.top + 1) x.push(dove + ": l'oggetto tocca la barra del tempo");
    if (pan.top < testa.bottom - 1) x.push(dove + ": l'oggetto sale sotto la testata");
    var sf = q(w, ".ab-sfondo"); if (sf && +w.getComputedStyle(sf).zIndex >= +w.getComputedStyle(q(w, ".ab-centro")).zIndex) x.push(dove + ": lo sfondo sta sopra l'oggetto");
    var pp = qa(w, ".ab-gente .sa-pers").map(function (e) { return { n: e.querySelector("b").textContent, r: e.getBoundingClientRect() }; });
    var piede = qa(w, ".sa-piede > *").filter(visibile).map(function (e) { return e.getBoundingClientRect(); });
    pp.forEach(function (p, i) {
      if (p.r.bottom > w.innerHeight + 1 || p.r.top < 0) x.push(dove + ": " + p.n + " esce dallo schermo");
      if (p.r.top < tempo.bottom - 1) x.push(dove + ": " + p.n + " sopra la barra del tempo");
      pp.slice(i + 1).forEach(function (o) { if (tocca(p.r, o.r)) x.push(dove + ": " + p.n + " sopra " + o.n); });
      piede.forEach(function (b) { if (tocca(p.r, b)) x.push(dove + ": " + p.n + " sopra i tasti"); });
    });
    piede.forEach(function (b) { if (b.bottom > w.innerHeight + 1) x.push(dove + ": i tasti escono dallo schermo"); });
    var em = q(w, ".ab-pannello .sa-carta-in .em"); if (!em || em.getBoundingClientRect().width < 40) x.push(dove + ": l'oggetto è troppo piccolo");
    return x;
  }
  var PROVA_MIS = [[360, 640], [360, 780], [412, 915]];
  async function aMisure(nome, dove) {
    var f = document.getElementById("tel-" + nome), w = W.finestra(nome), vecchio = f.style.cssText, x = [];
    for (var i = 0; i < PROVA_MIS.length; i++) {
      var m = PROVA_MIS[i];
      f.style.width = m[0] + "px"; f.style.height = m[1] + "px"; w.dispatchEvent(new w.Event("resize")); await W.dorme(450);
      x = x.concat(controlla(w, dove + " " + nome + " " + m.join("x")));
    }
    f.style.cssText = vecchio; w.dispatchEvent(new w.Event("resize")); await W.dorme(150);
    return x;
  }

  // ===================================================================== ab1 online in 3 + chi guarda
  COPIONE.aggiungi("ab1", { nome: "🔨 l'asta dei temi senza la sala, online in 3 + chi guarda: oggetto al centro, gettoni, «AGGIUDICATO!»", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], IMP = { formato: "temi", tema: "zombie", crediti: 15, round: "misti", maledetta: false }, x = [];
    var o = await online(NOMI, IMP, "Bea"), P = o.P, C = o.C, fino = Date.now() + 150000, aste = 0, viste = {};
    while (aste < 2 && Date.now() < fino) {
      var v = await finoAllAsta(P, C, fino); if (!v) break;
      var nAsta = v.asta.n, base = v.asta.offerta;
      if (!await W.aspetta(function () { return ["Paky", "Giulia", "Bea"].every(function (n) { return q(W.finestra(n), ".schermata.sa-sala.ab:not(.chiusa) .sa-pers"); }); }, 6000)) no("la schermata dell'asta non arriva a tutti");
      var c0 = vm(C).asta.carta || {}; viste[c0.pacco ? "pacco" : c0.bonus ? "doppio" : "normale"] = 1;
      // rilanciano gli amici ancora senza carta: il primo +1, il secondo +3 sopra (salto grosso: la battuta)
      var gara = (vm(C).giocatori || []).filter(function (g) { return !g.haCarta && g.id !== "host"; }).map(function (g) { return g.nome; });
      var A1 = gara[0], B1 = gara[1] || null;
      if (A1) { manda(A1, { t: "rilancia", n: nAsta, prezzo: base + 1, vista: base }); await W.aspetta(function () { return (vm(C).asta || {}).offerta === base + 1; }, 4000); }
      if (B1) { manda(B1, { t: "rilancia", n: nAsta, prezzo: base + 4, vista: base + 1 }); await W.aspetta(function () { return (vm(C).asta || {}).offerta === base + 4; }, 4000); }
      await W.dorme(700);
      var capo = B1 || A1, fin = B1 ? base + 4 : base + 1;
      if (capo) ["Paky", "Giulia", "Bea"].forEach(function (n) {
        var w = W.finestra(n), cn = capoNome(w), pz = prezzo(w);
        if (cn !== capo) x.push(n + ": chi ha l'offerta acceso è «" + cn + "» e non " + capo);
        if (pz !== fin) x.push(n + ": l'offerta dice " + pz + " e non " + fin);
      });
      if (!aste) {
        if (B1 && (q(W.finestra("Giulia"), ".ab-voce") || {}).textContent.indexOf(B1) < 0) x.push("Giulia: la riga sotto l'oggetto non dice la battuta del salto («" + ((q(W.finestra("Giulia"), ".ab-voce") || {}).textContent || "") + "»)");
        var giri = [["Bea", "asta (guarda)"], ["Giulia", "asta"]];
        for (var gi = 0; gi < giri.length; gi++) {
          var z = vm(C).asta || {}, chi = gara.filter(function (n) { return idDi(n) !== z.leaderId; })[0];   // (un rilancio prima delle misure: il tempo riparte)
          if (chi && z.n === nAsta) { manda(chi, { t: "rilancia", n: nAsta, prezzo: z.offerta + 1, vista: z.offerta }); await W.aspetta(function () { return (vm(C).asta || {}).offerta === z.offerta + 1; }, 4000); }
          x = x.concat(await aMisure(giri[gi][0], giri[gi][1]));
        }
        if (q(W.finestra("Bea"), ".sa-piede .btn")) x.push("Bea (guarda) ha i tasti per offrire");
        var sf = q(P, ".ab-sfondo"), su = sf && /url\("?([^")]+)"?\)/.exec(sf.style.backgroundImage || "");   // (4 dic 2026: gli sfondi di Gemini ci sono, ma il file deve esistere)
        if (su) { var rs = await P.fetch(su[1], { cache: "no-store" }).catch(function () { return null; }); if (!rs || !rs.ok) x.push("l'immagine di sfondo non arriva: " + su[1]); }
      }
      passanoTutti(P, C, NOMI);
      if (!await W.aspetta(function () { return q(W.finestra("Giulia"), ".sa-aggiudicato") && q(W.finestra("Bea"), ".sa-aggiudicato"); }, 9000)) x.push("niente «AGGIUDICATO!» (asta " + (aste + 1) + ")");
      else {
        var voce = (q(W.finestra("Giulia"), ".ab-voce") || {}).textContent || "";
        if (!NOMI.some(function (n) { return voce.indexOf(n) >= 0; })) x.push("la riga non dice a chi va («" + voce + "»)");
        var tb = q(W.finestra("Giulia"), ".sa-aggiudicato").getBoundingClientRect(), pn = q(W.finestra("Giulia"), ".ab-pannello").getBoundingClientRect();
        if (!(tb.top >= pn.top - 20 && tb.bottom <= pn.bottom + 20)) x.push("«AGGIUDICATO!» non è sopra l'oggetto");
      }
      await W.aspetta(function () { var z = vm(C); return z.fase !== "asta" || !z.asta || z.asta.n !== nAsta; }, 10000);
      aste++;
    }
    if (aste < 2) no("online: solo " + aste + " aste viste");
    var e = W.erroriTel(); if (e.length) x.push("errori: " + e.slice(0, 3).join(" / "));
    if (x.length) no(x.slice(0, 8).join(" · "));
    return "in 3 + Bea che guarda: " + aste + " aste (" + Object.keys(viste).join(", ") + "), niente sala, l'oggetto intero e i gettoni a posto a 360x640, 360x780 e 412x915, la battuta e «AGGIUDICATO!» sopra l'oggetto";
  } });

  // ===================================================================== ab2 stesso telefono in 4 e in 10
  COPIONE.aggiungi("ab2", { nome: "🔨 l'asta dei temi senza la sala, stesso telefono in 4 e in 10: si offre toccando il gettone, «passo», niente scorre", fai: async function () {
    var IMP = { formato: "temi", tema: "zombie", crediti: 15, round: "normali", maledetta: false }, x = [], fatto = [];
    var GRUPPI = [["Paky", "Giulia", "Luca", "Marta"], ["Paky", "Giulia", "Luca", "Marta", "Sara", "Tommi", "Bea", "Dario", "Ele", "Fede"]];
    for (var g = 0; g < GRUPPI.length; g++) {
      var NL = GRUPPI[g], L = await locale(NL, IMP);
      await W.dorme(400);
      var p0 = prezzo(L), pp = qa(L, ".sa-pers");
      if (pp.length !== NL.length) x.push("in " + NL.length + ": ci sono " + pp.length + " gettoni");
      pp[1].click(); await W.dorme(400);
      if (capoNome(L) !== "Giulia") x.push("in " + NL.length + ": toccando Giulia l'offerta non è sua (" + capoNome(L) + ")");
      if (prezzo(L) <= p0) x.push("in " + NL.length + ": l'offerta non sale (" + p0 + " → " + prezzo(L) + ")");
      var ps = qa(L, ".sa-pers")[2].querySelector(".sa-passo"); if (!ps || !visibile(ps)) x.push("in " + NL.length + ": Luca non ha «passo»"); else { ps.click(); await W.dorme(300); if (!qa(L, ".sa-pers")[2].classList.contains("fuori")) x.push("in " + NL.length + ": dopo «passo» Luca non è spento"); }
      x = x.concat(await aMisure("Paky", "in " + NL.length));
      fatto.push(NL.length);
      await W.dorme(300);   // (il telefono dopo prende il posto di questo)
    }
    var e = W.erroriTel(); if (e.length) x.push("errori: " + e.slice(0, 3).join(" / "));
    if (x.length) no(x.slice(0, 8).join(" · "));
    return "stesso telefono in " + fatto.join(" e in ") + ": tocco sul gettone = offerta, «passo» spegne, a 360x640, 360x780 e 412x915 niente scorre e niente sopra un'altra cosa";
  } });

  // ===================================================================== abf (le foto)
  COPIONE.aggiungi("abf", { nome: "🔨 (foto) l'asta dei temi: online e stesso telefono, a 360x780 e 360x640", fai: async function (opz) {
    opz = opz || {}; var n = opz.n || 3, x = [];
    var NOMI = ["Paky", "Giulia", "Luca", "Marta", "Sara", "Tommi"].slice(0, n), IMP = { formato: "temi", tema: opz.tema || "zombie", crediti: 15, round: opz.round || "normali", maledetta: false };   // (opz.tema: le foto di un altro tema, es. "rapina")
    if (!opz.solo || opz.solo === "online") {
      var o = await online(NOMI, IMP), P = o.P, C = o.C, fino = Date.now() + 120000;
      var v = await finoAllAsta(P, C, fino); if (!v) no("online: non arrivo all'asta");
      while (opz.tipo && !((v.asta.carta || {})[opz.tipo === "doppio" ? "bonus" : "pacco"])) {   // (foto del lotto doppio o del pacco: si passa finché non arriva)
        var nn = v.asta.n; await W.dorme(400); passanoTutti(P, C, NOMI); await W.aspetta(function () { var z = vm(C); return !z.asta || z.asta.n !== nn; }, 15000);
        v = await finoAllAsta(P, C, fino); if (!v) no("online: niente " + opz.tipo);
      }
      await W.dorme(600);
      manda("Giulia", { t: "rilancia", n: v.asta.n, prezzo: v.asta.offerta + 1, vista: v.asta.offerta }); await W.dorme(500);
      manda("Luca", { t: "rilancia", n: v.asta.n, prezzo: v.asta.offerta + 4, vista: v.asta.offerta + 1 }); await W.dorme(900);
      await scatta("Giulia", "1-asta-online-" + n + (opz.tipo ? "-" + opz.tipo : "") + "-Giulia"); await scatta("Paky", "1-asta-online-" + n + (opz.tipo ? "-" + opz.tipo : "") + "-Paky");
      passanoTutti(P, C, NOMI);
      if (await W.aspetta(function () { return q(W.finestra("Giulia"), ".sa-aggiudicato"); }, 9000)) { await W.dorme(150); await scatta("Giulia", "2-aggiudicato-online-" + n + "-Giulia", [[360, 780]]); }
      else x.push("niente AGGIUDICATO");

    }
    if (!opz.solo || opz.solo === "locale") {
      var NL = ["Paky", "Giulia", "Luca"].concat(opz.nl ? ["Marta", "Sara", "Tommi", "Bea", "Dario", "Ele", "Fede"].slice(0, opz.nl - 3) : []), L = await locale(NL, IMP);
      await W.dorme(500);
      var pp = qa(L, ".sa-pers"); if (pp[1]) pp[1].click(); await W.dorme(400);
      await scatta("Paky", "3-asta-stesso-telefono-" + NL.length);

    }
    return "foto fatte" + (x.length ? " (" + x.join(", ") + ")" : "");
  } });
})();
