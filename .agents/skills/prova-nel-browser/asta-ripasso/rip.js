// RIPASSO della ⚽ Mini Asta del Fanta (14 dic 2026, chat del ripasso, dal Cervello). NON cambia il gioco.
// Una partita online intera giocata da amici finti (rilanci veri a tocchi, buste, scambi, giornata, pagelle, podio) con:
//  - foto dei telefoni scelti (W.scatta, da foto.js), a ogni cambio e a raffica nei momenti di suspense;
//  - W.__ripT: la linea del tempo (ogni 250 ms: fase, lotto, testo in alto dell'host, chi può toccare);
//  - W.__ripGuai: scorrimenti, cose fuori dallo schermo, lampeggi (tanti nodi rifatti insieme), errori.
// Si carica dopo preferiti/asta.js (la spia { pa: true }: le regole in w.__imp).
// W.__pfOpz = { nome, amici:[...], imp:{formato:"fanta",compra,scambi:true,...}, misure:{nome:[L,A]}, foto:[nomi],
//   guarda:"Bea" (entra col link e guarda), tardi:{nome,lotto}, ricarica:[{nome,lotto}|{nome,fase:"giornata",dopo:ms}],
//   ritmo:{min,max} (ms prima di un tocco), x0, ms }
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  function vm(C) { return W.vmDi(C) || {}; }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vis(e) { if (!e || !e.getClientRects().length) return false; var r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; var cs = getComputedStyle(e); return cs.visibility !== "hidden" && cs.opacity !== "0"; }
  function bott(w, re) { return qa(w, "button").filter(function (b) { return !b.disabled && re.test(b.textContent) && vis(b); })[0] || null; }
  function testoW(w) { try { return (w.document.body.innerText || "").replace(/\s+/g, " ").trim(); } catch (e) { return ""; } }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  // i tasti che si possono toccare adesso (non quelli della testata ‹ ⚙️ ↻ né il menu)
  function tasti(w) {
    return qa(w, "button, input:not([type=hidden])").filter(function (b) {
      if (b.disabled || !vis(b)) return false;
      var t = (b.textContent || b.value || b.getAttribute("aria-label") || "").trim();
      if (/^(‹|←|✕|×|⚙️?|↻|🔊|🔇|⏩|⏭)$|^⏩|Salta|Alla fine|Tutte|Prolunga|Esci|Chiudi|Regole|Come si gioca/.test(t)) return false;
      if (b.closest(".testata, .sg-top, header")) return false;
      return true;
    }).map(function (b) { return (b.textContent || b.value || "").trim().slice(0, 24); });
  }
  // cose che scorrono o escono dallo schermo (solo nei telefoni fotografati)
  function guaiSchermo(w) {
    var L = w.innerWidth, H = w.innerHeight, g = [];
    qa(w, ".schermata *").forEach(function (e) {
      if (!vis(e)) return;
      var cs = getComputedStyle(e);
      if ((cs.overflowY === "auto" || cs.overflowY === "scroll") && e.scrollHeight > e.clientHeight + 4 && e.clientHeight > 40) g.push("scorre:" + (e.className && e.className.baseVal == null ? String(e.className).split(" ")[0] : e.tagName) + "(" + e.scrollHeight + ">" + e.clientHeight + ")");
      var r = e.getBoundingClientRect();
      if (e.children.length === 0 && (e.textContent || "").trim() && (r.right > L + 2 || r.bottom > H + 2 || r.left < -2) && r.width > 4 && cs.position !== "fixed") g.push("fuori:" + (e.textContent || "").trim().slice(0, 18));
    });
    var de = w.document.scrollingElement; if (de && de.scrollHeight > H + 4) g.push("pagina-scorre(" + de.scrollHeight + ">" + H + ")");
    return g.slice(0, 8);
  }

  COPIONE.aggiungi("rip", { nome: "Ripasso Mini Asta: partita online intera con foto e tempi", fai: async function () {
    var o = W.__pfOpz || {}, run = o.nome || "r", amici = o.amici || ["Giulia"], nomi = ["Paky"].concat(amici);
    var misure = o.misure || { Paky: [412, 915] }, fotoDi = o.foto || Object.keys(misure);
    var imp = Object.assign({ formato: "fanta", scambi: true }, o.imp || {});
    var ritmo = o.ritmo || { min: 700, max: 2600 };
    W.__ripT = []; W.__ripGuai = []; W.__ripNote = []; W.__pfLog = []; W.__ripEventi = [];
    var nf = 0, T0 = Date.now(), xFoto = o.x0 != null ? o.x0 : 1300;
    function ev(s) { W.__ripEventi.push({ t: +((Date.now() - T0) / 1000).toFixed(1), e: s }); console.log("[pf] " + run + " " + ((Date.now() - T0) / 1000).toFixed(0) + "s " + s); }
    function metti(nome) { var m = misure[nome]; if (!m) return; W.misuraTel(nome, m[0], m[1], xFoto); xFoto += m[0] + 24; }
    async function foto(cosa, chi) {
      var l = chi ? [chi] : fotoDi;
      for (var i = 0; i < l.length; i++) {
        var w = W.finestra(l[i]); if (!w || !misure[l[i]]) continue;
        var file = run + "-" + String(++nf).padStart(4, "0") + "-" + l[i] + "-" + cosa;
        W.__pfLog.push({ file: file, t: +((Date.now() - T0) / 1000).toFixed(1), testo: testoW(w).slice(0, 260) });
        await W.scatta(l[i], file);
      }
    }
    // 🔦 i lampeggi: quanti nodi si tolgono in un colpo (un ridisegno di tutta la schermata = centinaia)
    function spiaLampeggi(nome) {
      var w = W.finestra(nome); if (!w) return;
      var ob = new w.MutationObserver(function (lst) {
        var tolti = 0; lst.forEach(function (m) { m.removedNodes.forEach(function (n) { tolti += n.nodeType === 1 ? 1 + n.getElementsByTagName("*").length : 0; }); });
        if (tolti > 150) W.__ripGuai.push({ t: +((Date.now() - T0) / 1000).toFixed(1), chi: nome, cosa: "rifatti " + tolti + " nodi", fase: vm(C).fase });
      });
      ob.observe(w.document.body, { childList: true, subtree: true });
    }

    // ---- saletta ----
    var P = await W.apriTel("Paky", { x: 0, pa: true, soloVisibili: true, prima: function (w) { w.__imp = imp; } });
    metti("Paky");
    var C = await W.apriStanza(P, "Mini Asta del Fanta");
    ev("stanza " + C);
    for (var i = 0; i < amici.length; i++) {
      await W.apriTel(amici[i], { hash: "gioco=astafanta&stanza=" + C, x: misure[amici[i]] ? 0 : 3000 + 40 * i });
      metti(amici[i]);
    }
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === nomi.length; }, 30000)) no("non entrano tutti (" + (vm(C).giocatori || []).length + ")");
    await W.dorme(1500);
    await foto("saletta");
    var Pp = qa(P, ".pp-altre-t")[0]; if (Pp) { Pp.click(); await W.dorme(500); await foto("saletta-regole", "Paky"); Pp.click(); }
    if (o.guardaPrima && o.guarda) { await W.apriTel(o.guarda, { hash: "gioco=astafanta&stanza=" + C, x: misure[o.guarda] ? 0 : 3500 }); metti(o.guarda); ev(o.guarda + " entra prima che cominci (guarderà?)"); await W.dorme(1500); }
    fotoDi.forEach(spiaLampeggi);
    W.__ripT0 = Date.now(); T0 = Date.now();
    if (!W.clicca(P, /Comincia/)) no("non trovo «Comincia»");
    ev("comincia");
    if (o.guarda && !o.guardaPrima) { await W.dorme(2500); await W.apriTel(o.guarda, { hash: "gioco=astafanta&stanza=" + C, x: misure[o.guarda] ? 0 : 3500 }); metti(o.guarda); spiaLampeggi(o.guarda); ev(o.guarda + " apre il link a partita cominciata"); await W.dorme(2000); await foto("guarda", o.guarda); W.__ripNote.push(o.guarda + " a partita cominciata: tra chi gioca: " + ((vm(C).giocatori || []).some(function (x) { return x.nome === o.guarda; }) ? "sì" : "no") + " · «" + testoW(W.finestra(o.guarda)).slice(0, 160) + "»"); }

    // ---- la partita ----
    var visti = {}, target = {}, tk = {}, fotoLotto = {}, ultFoto = 0, ultFase = "", ricariche = (o.ricarica || []).slice(), tardiFatto = false;
    var bustaFatta = {}, raffica = 0, fineVista = 0, ultSig = "", giornataT = 0, pagelleT = 0;
    var fino = Date.now() + (o.ms || 1500000), passi = 0;
    while (Date.now() < fino) {
      passi++;
      var v = vm(C), a = v.asta, f = v.fase || "?", now = Date.now(), tt = +((now - T0) / 1000).toFixed(2);
      var nNow = (a && a.nCarta) || (v.busta && v.busta.nCarta) || (v.esito && v.esito.nCarta) || 0;
      var Pw = W.finestra("Paky"), sopra = testoW(Pw).slice(0, 90);
      // la linea del tempo
      var chi = {}; nomi.concat(o.guarda ? [o.guarda] : []).forEach(function (n) { var w = W.finestra(n); if (w) chi[n] = tasti(w).length ? 1 : 0; });
      W.__ripT.push({ t: tt, f: f, n: nNow || (a && a.nCarta) || (v.busta && v.busta.nCarta) || 0, off: a ? a.offerta : null, lead: a ? a.leaderNome : null, s: sopra, tocca: chi, tasti: tasti(Pw).slice(0, 4).join("|") });
      if (f !== ultFase) { ev("fase " + ultFase + " → " + f); ultFase = f; await foto("f-" + f); ultFoto = now; }

      // ---- l'asta: ogni amico ha un «quanto lo vuole» per il lotto, rilancia di +1 (a volte +2, raramente rialza da solo), poi passa ----
      if (f === "asta" && a) {
        var nC = a.nCarta;
        if (!fotoLotto[nC]) { fotoLotto[nC] = 1; if (nC <= 8 || nC % 4 === 0) { await foto("lotto" + nC); ultFoto = now; } }
        var gioc = v.giocatori || [];
        gioc.forEach(function (g) {
          var k = nC + "|" + g.id; if (target[k] != null) return;
          var vuole = Math.random() < 0.25 ? 0 : Math.round(rnd(1, Math.max(1, g.max) * rnd(0.3, 0.9)));
          target[k] = { v: vuole, prossimo: now + rnd(ritmo.min, ritmo.max) };
        });
        for (var gi = 0; gi < gioc.length; gi++) {
          var g = gioc[gi], k2 = nC + "|" + g.id, tg = target[k2];
          if (!tg || now < tg.prossimo || g.via) continue;
          var pieno = (g.conta[a.ruolo] || 0) >= { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; if (pieno) continue;
          var leader = a.leaderNome === g.nome;
          var vorrei = a.leaderNome ? a.offerta + 1 : a.offerta;
          tg.prossimo = now + rnd(ritmo.min, ritmo.max);
          var faccio = null;
          if (leader) { if (Math.random() < 0.03 && g.max > a.offerta + 1) faccio = { prezzo: a.offerta + 1, salto: 1 }; }
          else if (tg.v >= vorrei && g.max >= vorrei) { var s = Math.random() < 0.15 && g.max >= vorrei + 1 && tg.v >= vorrei + 1 ? 2 : 1; faccio = { prezzo: a.leaderNome ? a.offerta + s : a.offerta + s - 1, salto: s }; }
          else if (!a.passati || a.passati.indexOf(g.id) < 0) faccio = "passo";
          if (!faccio) continue;
          if (g.nome === "Paky") {
            if (faccio === "passo") { var bp = bott(Pw, /^Passo$/); if (bp) bp.click(); }
            else { var re = faccio.salto === 2 ? /^\+2/ : /Lo prendo a|^\+1/; var bt = bott(Pw, re) || bott(Pw, /Lo prendo a|^\+1/); if (bt) bt.click(); }
          } else {
            var R = W.reteDi(g.nome); if (!R) continue;
            if (faccio === "passo") R.invia({ t: "passa", n: nC });
            else { tk[g.nome] = (tk[g.nome] || 0) + 1; R.invia({ t: "rilancia", n: nC, prezzo: faccio.prezzo, vista: a.offerta, vl: a.leaderId ? String(a.leaderId) : "", tk: tk[g.nome] }); }
          }
        }
      }
      // ---- l'esito di un lotto: una foto ogni tanto ----
      if (f === "esito" && v.esito && !visti["e" + v.esito.n]) { visti["e" + v.esito.n] = 1; if (v.esito.n <= 4 || v.esito.tipo === "forzata" || v.esito.n % 5 === 0) await foto("esito" + v.esito.n + "-" + v.esito.tipo); }
      // ---- le buste: ognuno scrive la sua (Paky col tastierino), 1-2 a raffica all'apertura ----
      if (f === "busta" && v.busta) {
        var B = v.busta;
        if (!bustaFatta["f" + B.n]) { bustaFatta["f" + B.n] = 1; await foto("busta" + B.n + (B.sp ? "-spareggio" : "")); }
        for (var bi = 0; bi < (v.giocatori || []).length; bi++) {
          var gb = v.giocatori[bi], kb = B.n + "|" + gb.id;
          if (B.gara.indexOf(gb.id) < 0 || bustaFatta[kb] || (B.chiusi || []).indexOf(gb.id) >= 0) continue;
          if (!bustaFatta["t" + kb]) bustaFatta["t" + kb] = now + rnd(2000, 9000);
          if (now < bustaFatta["t" + kb]) continue;
          bustaFatta[kb] = 1;
          var min = B.sp ? B.sp + 1 : 1, q = Math.random() < 0.2 ? 0 : Math.min(gb.max, Math.max(min, Math.round(rnd(min, Math.max(min, gb.max * 0.6)))));
          if (B.sp && Math.random() < 0.5) q = 0;
          if (gb.nome === "Paky") {
            // il tastierino della busta (cifra per cifra), poi «Chiudi»; se no «Passo»
            if (q > 0) { String(q).split("").forEach(function (c) { var b = qa(Pw, "button").filter(function (x) { return x.textContent.trim() === c && vis(x) && !x.disabled; })[0]; if (b) b.click(); }); await W.dorme(200); var bc = bott(Pw, /Chiudi la busta|Chiudi|Conferma|Offro|Invia/); if (bc) bc.click(); }
            else { var bpp = bott(Pw, /Passo|Resto/); if (bpp) bpp.click(); }
            await foto("busta" + B.n + "-paky-scritta", "Paky");
          } else { var Rb = W.reteDi(gb.nome); if (Rb) Rb.invia({ t: "bustaF", n: B.n, q: q }); }
        }
      }
      // ---- apertura delle buste e ruotina: fotogramma per fotogramma ----
      if ((f === "apri" || f === "ruota") && now - raffica > 330) { raffica = now; var kk = f + (nNow || ""); visti[kk] = (visti[kk] || 0) + 1; if (visti[kk] <= 40) await foto(f + (nNow || "") + "-fg" + String(visti[kk]).padStart(2, "0")); }
      // ---- chi arriva tardi, chi ricarica ----
      if (o.tardi && !tardiFatto && nNow >= o.tardi.lotto) {
        tardiFatto = true; ev(o.tardi.nome + " apre il link al lotto " + nNow);
        await W.apriTel(o.tardi.nome, { hash: "gioco=astafanta&stanza=" + C, x: misure[o.tardi.nome] ? 0 : 3700 }); metti(o.tardi.nome);
        await W.dorme(2500); await foto("tardi", o.tardi.nome);
        W.__ripNote.push(o.tardi.nome + " arriva al lotto " + nNow + ": «" + testoW(W.finestra(o.tardi.nome)).slice(0, 160) + "» · tra chi gioca: " + ((vm(C).giocatori || []).some(function (x) { return x.nome === o.tardi.nome; }) ? "sì" : "no"));
      }
      if (ricariche.length) {
        var r0 = ricariche[0];
        if ((r0.lotto && nNow >= r0.lotto && f === "asta") || (r0.fase && f === r0.fase && (!r0.dopo || giornataT && now - giornataT > r0.dopo))) {
          ricariche.shift(); var tR = Date.now(); ev(r0.nome + " ricarica (" + f + " lotto " + nNow + ")");
          await W.ricarica(r0.nome); if (misure[r0.nome]) { xFoto -= 0; var m0 = misure[r0.nome], f0 = document.getElementById("tel-" + r0.nome); W.misuraTel(r0.nome, m0[0], m0[1], f0 ? parseInt(f0.style.left, 10) || 0 : 0); }
          var tornato = await W.aspetta(function () { var w = W.finestra(r0.nome); return w && w.document && w.document.querySelector(".st-vista, .st-stadio, .st-gio-riga, .mc-rosa"); }, 25000);
          W.__ripNote.push(r0.nome + " ricarica in «" + f + "»: " + (tornato ? "torna dentro in " + ((Date.now() - tR) / 1000).toFixed(1) + " s" : "NON torna in 25 s") + " · «" + testoW(W.finestra(r0.nome)).slice(0, 120) + "»");
          await foto("dopo-ricarica", misure[r0.nome] ? r0.nome : null);
        }
      }
      // ---- gli scambi: si guarda il mercato, poi chi tiene la partita fa partire la giornata ----
      if (f === "scambi") {
        if (!visti.sc0) { visti.sc0 = now; }
        if (now - ultFoto > 6000) { await foto("scambi"); ultFoto = now; }
        if (now - visti.sc0 > (o.scambiMs || 12000) && !visti.scVia) { var bg = bott(Pw, /Inizia la giornata|Si gioca/); if (bg) { bg.click(); visti.scVia = 1; ev("Paky fa partire la giornata"); await W.dorme(400); W.clicca(Pw, /Iniziamo/); } }
      }
      // ---- dopo l'asta (classifica delle rose, giornata, pagelle, podio): tutto sui telefoni, si fotografa spesso ----
      if (f === "fine") {
        if (!fineVista) fineVista = now;
        var gio = Pw.document.querySelector(".st-gio-riga"), pag = Pw.document.querySelector(".st-pag.on, .st-pag-av"), podio = /Podio|podio|🥇/.test(sopra);
        var sig = (gio ? "G" : "") + (pag ? "P" : "") + (bott(Pw, /Rivincita|Altra partita|Nuova partita/) ? "F" : "");
        if (gio && !giornataT) { giornataT = now; ev("giornata in campo"); }
        if (pag && !pagelleT) { pagelleT = now; ev("pagelle"); }
        if (sig !== ultSig) { ultSig = sig; await foto("cambio-" + (sig || "x")); ultFoto = now; }
        var ogni = gio && !pag ? (o.fotoGiornata || 2500) : 3000;
        if (now - ultFoto > ogni) { await foto(gio && !pag ? "giornata" : pag ? "pagelle" : "dopo"); ultFoto = now; }
        // 🦉 / 🍀: chi tiene la partita tocca quando c'è
        var gufo = bott(Pw, /Gufa|Portafortuna/); if (gufo && Math.random() < 0.3) gufo.click();
        // «Avanti ▶» delle pagelle: chi tiene la partita aspetta di aver letto (o.avantiMs), poi tocca
        var av = bott(Pw, /^Avanti ▶/); if (av && o.avantiMs) { var ka = "av" + av.textContent.replace(/\d+/g, ""); if (!visti[ka + pagelleT]) visti[ka + pagelleT] = now; else if (now - visti[ka + pagelleT] > o.avantiMs) { av.click(); delete visti[ka + pagelleT]; } }
        // la fine: i tasti di fine partita
        if (bott(Pw, /Rivincita|Altra partita|Nuova partita|Torna ai giochi/)) { if (!visti.fineT) { visti.fineT = now; ev("tasti di fine"); } else if (now - visti.fineT > 8000) break; }
        if (now - fineVista > (o.fineMax || 900000)) { ev("fine troppo lunga: mi fermo"); break; }
      }
      // controlli dello schermo ogni 2 s sui telefoni fotografati
      if (passi % 8 === 0) fotoDi.forEach(function (n) { var w = W.finestra(n); if (!w) return; var g = guaiSchermo(w); if (g.length) W.__ripGuai.push({ t: tt, chi: n, fase: f, cosa: g.join(" ; "), s: testoW(w).slice(0, 60) }); });
      await W.dorme(250);
    }
    await foto("ultima");
    var err = W.erroriTel();
    W.__pfLog.push({ eventi: W.__ripEventi, note: W.__ripNote, errori: err.slice(0, 30) });
    return run + ": " + ((Date.now() - T0) / 1000).toFixed(0) + " s, " + nf + " foto, " + W.__ripT.length + " campioni, " + W.__ripGuai.length + " guai" + (err.length ? " · ERRORI: " + err.slice(0, 3).join(" / ") : "");
  } });
})();
