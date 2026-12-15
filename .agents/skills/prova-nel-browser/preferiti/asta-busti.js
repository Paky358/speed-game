// PROVA DEL FINALE A MEZZI BUSTI DELLA MINI ASTA (11 dic 2026, il proprietario: «mezzo busto, appena finisce il busto c'è il voto del calciatore»;
// «cliccando su avanti ti porta direttamente alla fine di quel giocatore e ti passa al prossimo giocatore»; «servirebbe anche uno skip alla fine»).
// Uso (dopo copione-prova.js): await COPIONE.carica("preferiti/asta-busti.js"); await COPIONE.prova("bf4")
// Con Edge invisibile: prova.js --porta 8991 --carica preferiti/asta-busti.js --prova bf2,bf4,bf10 --timeout 1500
//
// (12 dic 2026, il proprietario: «facciamo così: pagelle di prima e busti solo al campione») ORA: al fischio finale le pagelle di prima (Paky «Avanti ▶»),
//     poi UNA schermata «🏆 Vince la giornata» col campione a mezzi busti (a pari merito tutti i primi), uguale su tutti, senza tasti, che va da sola al
//     podio; poi «📋 Le pagelle» e la foto coi mezzi busti come prima. Sotto, com'era il finale a mezzi busti per ogni rosa (FINALE_BUSTI, spento):
// bf2, bf4, bf10 Online in 2, 4 e 10 (Paky tiene la partita): asta veloce, la giornata col ⏩, le pagelle dell'intervallo come prima; al fischio
//     finale una rosa alla volta su TUTTI i telefoni, la stessa nello stesso momento, dall'ultimo in classifica al primo; 5 mezzi busti in foto
//     (mai disegni SVG) col fantavoto sotto, che sommati fanno il totale; il cartellino ci sta nel telefono (360x740); va avanti da sola; solo
//     Paky ha «Avanti ▶» (e «⏭ Alla fine» quando restano almeno 3 rose): il suo «Avanti ▶» porta tutti alla rosa dopo, «⏭ Alla fine» al vincitore
//     (più grande, «vince»); poi il podio per tutti, «📋 Le pagelle» apre le pagelle di prima con tutte le rose; la foto coi mezzi busti si disegna.
//     W.__bfFoto[n]: la foto (per chi fa le foto da mandare).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  W.__bfFoto = W.__bfFoto || {};
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function visibile(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && visibile(b); })[0] || null; }
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function manda(nome, m) { if (nome === "Paky") return false; var r = W.reteDi(nome); if (!r) return false; r.invia(m); return true; }   // (un telefono ancora senza collegamento: ci riprova al giro dopo)
  var TUTTI = ["Paky", "Giulia", "Luca", "Sara", "Bea", "Ugo", "Marta", "Tommi", "Anna", "Pino"];
  function carta(w) { var p = q(w, ".st-pag.st-bf.on"); if (!p) return null; var n = p.querySelector(".st-bf-nome"), po = p.querySelector(".st-bf-pos"); return n ? { nome: n.textContent, pos: po ? po.textContent : "", vince: p.classList.contains("vince"), p: p } : null; }

  async function giro(N) {
    var NOMI = TUTTI.slice(0, N), x = [], IMP = { formato: "fanta" };
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = IMP; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    for (var i = 1; i < N; i++) await W.apriTel(NOMI[i], { hash: "gioco=astafanta&stanza=" + C, x: (N > 4 ? 70 : 185) * i });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === N; }, 30000)) no("non sono entrati in " + N + " (" + (vm(C).giocatori || []).length + ")");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    // (in più di 4: i telefoni in mezzo restano in partita ma si nascondono da subito, così il PC di prova non disegna 10 schermi insieme)
    if (N > 4) NOMI.slice(2, N - 1).forEach(function (n) { var fr = W.document.getElementById("tel-" + n); if (fr) fr.style.display = "none"; });
    // l'asta veloce (come pg1): se nessuno ha offerto lo prende il primo che può, poi passano gli altri
    var fino = Date.now() + 900000, visti = {};
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C), a = v.asta;
      if (v.fase !== "asta" || !a || visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]) { await W.dorme(200); continue; }
      visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId] = 1;
      var elegg = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
      if (!a.leaderId) { var pr = v.giocatori.filter(function (g) { return elegg.indexOf(g.nome) >= 0 && g.max >= a.offerta; })[0]; if (pr) { if (pr.nome === "Paky") { var bt = bott(P, ".st-piede .btn", /Lo prendo a/); if (bt) bt.click(); } else if (!manda(pr.nome, { t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta })) delete visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]; } }
      else elegg.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(P, ".st-piede .btn", /^Passo$/); if (bp) bp.click(); } else if (!manda(n, { t: "passa", n: a.nCarta })) delete visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]; });
      await W.dorme(250);
    }
    if (vm(C).fase !== "fine") no("il fanta online non finisce");
    var tel = NOMI.map(function (n) { return W.finestra(n); }), L = tel[N - 1];
    var tel0 = N > 4 ? [tel[0], tel[1], tel[N - 1]] : tel;
    for (i = 0; i < tel.length; i++) { var w = tel[i]; if (!await W.aspetta(function () { return q(w, ".st-rivela"); }, 20000)) no("niente classifica delle rose su " + NOMI[i]); if (tel0.indexOf(w) >= 0) W.clicca(w, /Salta/); else { var bs = qa(w, ".sa-tasto").filter(function (b) { return /Salta/.test(b.textContent); })[0]; if (bs) bs.click(); } }   // (anche sui telefoni nascosti)
    if (!await W.aspetta(function () { return tel0.every(function (w) { return q(w, ".st-bar-vel"); }); }, 10000)) no("la giornata non parte su tutti i telefoni");
    tel0.forEach(function (w) { var b = q(w, ".st-bar-vel"); if (b && !b.classList.contains("on")) b.click(); });
    // (in più di 4: i telefoni in mezzo restano in partita ma si nascondono, così il PC di prova non disegna 10 stadi insieme; i controlli su Paky, Giulia e l'ultimo)
    if (N > 4) { tel = [tel[0], tel[1], tel[N - 1]]; x.push("controllati Paky, Giulia e " + NOMI[N - 1] + " (gli altri " + (N - 3) + " in partita, nascosti)"); }
    // ⏸️ l'intervallo: come prima (Paky «Avanti ▶»)
    if (!await W.aspetta(function () { return bott(P, ".st-pag.on .st-pag-av", /Avanti/); }, N > 4 ? 480000 : 150000)) no("le pagelle del primo tempo non arrivano a Paky (" + stato(P) + " | " + NOMI[N - 1] + ": " + stato(L) + ")");
    var tocchi = 0, fino2 = Date.now() + (N > 4 ? 1500000 : 300000);   // (con tante rose l'intervallo ha più pagine: Paky tocca «Avanti ▶» a ognuna; poi le pagelle del fischio finale)
    function oroDi(w) { var o = qa(w, ".st-pag.on .st-pfb.st-oro"); return o.length ? o.map(function (b) { return b.querySelector(".st-pf-testa span").textContent; }).join(" e ") : null; }   // 🏆 (15 dic 2026) la pagella d'oro al posto dei mezzi busti
    while (Date.now() < fino2 && !(oroDi(P) && oroDi(L))) { var bi = bott(P, ".st-pag.on:not(.st-bf) .st-pag-av", /Avanti/); if (bi && !bi.__toccato) { bi.__toccato = 1; bi.click(); tocchi++; } await W.dorme(400); }
    // 🏁 (12 dic 2026) le pagelle di prima (Paky «Avanti ▶», il giro qui sopra le tocca tutte), poi UNA schermata col campione a mezzi busti
    if (!await W.aspetta(function () { return oroDi(P) && oroDi(L); }, 30000)) no("la pagella d'oro non arriva su Paky e " + NOMI[N - 1] + " (Paky: " + stato(P) + " | " + NOMI[N - 1] + ": " + stato(L) + ")");
    var cl = (vm(C).classifica || []).slice(), vinc = cl.filter(function (r) { return r.pos === 1; }).map(function (r) { return r.nome; });
    if (q(L, ".st-bfc") || q(P, ".st-bfc")) no("ci sono ancora i mezzi busti del campione");
    var oroL = qa(L, ".st-pag.on .st-pfb.st-oro");
    if (oroL.length !== vinc.length) no(oroL.length + " pagelle d'oro, vincono in " + vinc.length);
    oroL.forEach(function (b) { var nm = b.querySelector(".st-pf-testa span").textContent, po = b.querySelector(".st-pf-pos").textContent; if (vinc.indexOf(nm) < 0) no("in oro «" + nm + "», vince " + vinc.join(" e ")); if (!(vinc.length > 1 ? /Pari merito/ : /🏆 Vince/).test(po)) no("accanto al totale «" + po + "»"); });
    if (tocchi < 2) no("le pagelle finali: Paky ha toccato «Avanti ▶» solo " + tocchi + " volte (intervallo e fischio finale)");
    var diversi = tel.filter(function (w) { return oroDi(w) !== oroDi(P); }).length;
    if (diversi) no(diversi + " telefoni (su " + tel.length + ") non hanno in oro gli stessi di Paky (" + oroDi(P) + ")");
    x.push("fischio finale: le pagelle con «Avanti ▶» (" + tocchi + " tocchi in tutto), poi in oro «" + oroDi(L) + "» (" + oroL[0].querySelector(".st-pf-pos").textContent + ") uguale su " + tel.length + " telefoni");
    if (false) {
    var cl = (vm(C).classifica || []).slice(), vinc = cl.filter(function (r) { return r.pos === 1; }).map(function (r) { return r.nome; });
    var c0 = carta(L);
    if (!c0.vince || !q(L, ".st-pag.st-bfc")) no("dopo le pagelle non c'è la schermata del campione");
    if (vinc.indexOf(c0.nome) < 0) no("il campione non è chi vince: «" + c0.nome + "», vince " + vinc.join(" e "));
    if (!/Vince la giornata|Vince le 3 giornate|Pari merito/.test(c0.pos)) no("il titolo del campione: «" + c0.pos + "»");
    if (qa(L, ".st-bfc-uno").length !== vinc.length) no(qa(L, ".st-bfc-uno").length + " campioni sulla schermata, vincono in " + vinc.length);
    if (qa(P, ".st-bf-tasti .btn").length || qa(L, ".st-bf-tasti .btn").length) no("nella schermata del campione ci sono dei tasti (va avanti da sola)");
    if (tocchi < 2) no("le pagelle finali: Paky ha toccato «Avanti ▶» solo " + tocchi + " volte (intervallo e fischio finale)");
    await W.dorme(300);
    var diversi = tel.filter(function (w) { var c = carta(w); return !c || c.nome !== carta(P).nome; }).length;
    if (diversi) no(diversi + " telefoni (su " + tel.length + ") non mostrano lo stesso campione di Paky (" + carta(P).nome + ")");
    var nB = 5 * vinc.length;
    if (!await W.aspetta(function () { return qa(L, ".st-bf-c.on").length === nB; }, 12000)) no("i mezzi busti del campione non escono tutti (" + qa(L, ".st-bf-c.on").length + " su " + nB + ")");
    var imgs = qa(L, ".st-bf-c img");
    if (imgs.length !== nB || imgs.some(function (im) { return !/^data:image\/png/.test(im.src); })) no("i mezzi busti non sono " + nB + " foto (" + imgs.length + ")");
    if (qa(L, ".st-bf svg").length) no("nel campione c'è un disegno SVG");
    qa(L, ".st-bfc-uno").forEach(function (u) { var somma = 0, tot = +(u.querySelector(".st-bf-tot").textContent.replace(",", ".")); [].forEach.call(u.querySelectorAll(".st-bf-v"), function (b) { somma += +b.textContent.replace(",", "."); }); if (Math.abs(somma - tot) > 0.01) no("i fantavoti (" + somma + ") non fanno il totale (" + tot + ")"); });
    var pg = q(L, ".st-pag.st-bf"), inn = q(L, ".st-bf-in"), rp = pg.getBoundingClientRect(), ri = inn.getBoundingClientRect();
    if (ri.top < rp.top - 1 || ri.bottom > rp.bottom + 1) no("il campione non ci sta nel telefono (" + Math.round(ri.height) + " su " + Math.round(rp.height) + ")");
    var b0 = imgs[0].getBoundingClientRect(), v0 = q(L, ".st-bf-v").getBoundingClientRect();
    if (v0.top > b0.bottom + 4 || v0.top < b0.bottom - 12) no("il voto non sta subito sotto il busto (busto fino a " + Math.round(b0.bottom) + ", voto da " + Math.round(v0.top) + ")");
    var fs = parseFloat(P.getComputedStyle(q(P, ".st-bf-tot")).fontSize);
    x.push("fischio finale: le pagelle di prima con «Avanti ▶» (" + tocchi + " tocchi in tutto), poi il campione «" + c0.nome + "» (" + c0.pos + ") uguale su " + tel.length + " telefoni, " + nB + " mezzi busti in foto, voti " + numeri(L) + ", totale a " + Math.round(fs) + " px, nessun tasto");
    }   // (fino a qui: i controlli dei mezzi busti di prima, spenti)
    // va da solo al podio
    var tC = performance.now();
    // il podio per tutti, «📋 Le pagelle»
    if (!await W.aspetta(function () { return tel.every(function (w) { return q(w, ".st-gradini"); }); }, 20000)) no("alla fine il podio non arriva per tutti");
    x.push("il podio da solo dopo " + Math.round((performance.now() - tC) / 100) / 10 + " s");
    var bp = q(P, ".st-pagelle-tasto"); if (!bp) no("sul podio non c'è «📋 Le pagelle»");
    bp.click();
    if (!await W.aspetta(function () { return q(P, ".st-pagf"); }, 3000)) no("«📋 Le pagelle» non apre niente");
    var nr = qa(P, ".st-pagf .st-pag-p").length, nt = qa(P, ".st-pagf .st-pv").length;
    if (nr !== N || nt !== N * 5) no("nelle pagelle " + nr + " rose e " + nt + " calciatori (dovevano essere " + N + " e " + N * 5 + ")");
    var ch = q(P, ".st-pagf [aria-label='Chiudi']"); if (!ch) no("le pagelle non hanno «Chiudi»"); ch.click();
    if (q(P, ".st-pagf")) no("«Chiudi» non chiude le pagelle");
    x.push("podio per tutti, «📋 Le pagelle» con " + nr + " rose");
    // la foto coi mezzi busti
    var cv = P.__astaFoto && P.__astaFoto.busti ? P.__astaFoto.busti(vm(C).classifica, true) : null;
    if (!cv || cv.width !== 1080 || cv.height < 1080) no("la foto coi mezzi busti non si disegna");   // (📏 12 dic 2026: alta quanto serve, almeno 1080)
    W.__bfFoto[N] = cv.toDataURL("image/png");
    W.__bfRighe = W.__bfRighe || {}; W.__bfRighe[N] = vm(C).classifica; W.__bfP = P;   // (per le foto: le rose vere di questa partita)
    x.push("foto " + cv.width + "x" + cv.height);
    return x.join(" · ");
  }
  function stato(w) { var b = q(w, ".st-bar"), p = q(w, ".st-pag.on"), v = q(w, ".st-bar-vel"), sc = q(w, ".schermata"); return "barra «" + (b ? b.textContent.trim().slice(0, 60) : "-") + "», ⏩ " + (v ? v.className : "-") + ", pagelle " + (p ? p.className + " «" + p.textContent.trim().slice(0, 80) + "»" : "no") + ", schermata " + (sc ? sc.className : "-") + ", errori " + ((w.__errori || []).length); }
  function numeri(w) { return qa(w, ".st-bf-v").map(function (b) { return b.textContent; }).join(" + "); }
  COPIONE.aggiungi("bf2", { nome: "Mini Asta online in 2: al fischio finale le pagelle di prima, poi il campione a mezzi busti, il podio, le pagelle, la foto", fai: function () { return giro(2); } });
  COPIONE.aggiungi("bf4", { nome: "Mini Asta online in 4: al fischio finale le pagelle di prima, poi il campione a mezzi busti, il podio, le pagelle, la foto", fai: function () { return giro(4); } });
  COPIONE.aggiungi("bf8", { nome: "Mini Asta online in 8: al fischio finale le pagelle di prima, poi il campione a mezzi busti, il podio, le pagelle, la foto", fai: function () { return giro(8); } });
  COPIONE.aggiungi("bf10", { nome: "Mini Asta online in 10: al fischio finale le pagelle di prima, poi il campione a mezzi busti, il podio, le pagelle, la foto", fai: function () { return giro(10); } });
})();
