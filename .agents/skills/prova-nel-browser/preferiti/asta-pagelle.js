// PROVE DELLE PAGELLE DELLA GIORNATA DOPO L'ASTA (22 ott 2026, il proprietario: «le pagelle finali fa che durano un po' di più e
// che poi le skippo io… metti un coso che poi l'host va avanti»).
// Uso (dopo copione-prova.js): await COPIONE.carica("preferiti/asta.js"); await COPIONE.carica("preferiti/asta-pagelle.js");
// await COPIONE.prova("pg1") (preferiti/asta.js serve per la spia che mette le regole della partita: il formato fantacalcio)
//
// pg1 Online fantacalcio in 3 (Paky tiene la partita, Giulia e Luca): asta veloce, poi la giornata (col ⏩ su tutti i telefoni).
//     All'intervallo Paky ha «Avanti ▶ (…)», Luca e Giulia «⏳ Aspettiamo Paky…» e restano fermi finché Paky non tocca; poi
//     vanno avanti anche loro. Al fischio finale lo stesso, pagella per pagella: Luca aspetta Paky, e quando Paky va avanti
//     anche Luca passa alla pagella dopo; alla fine il podio per tutti. (11 dic 2026) Al fischio finale il finale a mezzi busti: Luca senza
//     tasti, al tocco di «Avanti ▶» di Paky anche Luca passa alla rosa dopo; dal podio «📋 Le pagelle» con i bonus che tornano.
// pg2 (12 nov 2026, il proprietario: «nessuno deve vedere chi ha vinto prima degli altri») Online in 3: nella giornata chi tiene la
//     partita NON ha più «Salta ⏭» (nascosto; anche toccato apposta non porta al podio né libera gli amici); col ⏩ e i suoi «Avanti ▶»
//     Paky arriva al podio insieme a Luca e Giulia, mai prima.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function visibile(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && visibile(b); })[0] || null; }
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function manda(nome, m) { if (nome === "Paky") return false; W.reteDi(nome).invia(m); return true; }
  async function telefoniOnline(imp, nomi) {
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = imp; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");   // (16 nov 2026: la Mini Asta è un gioco a sé dal 29 ott; dalla Stagione 2017-18 «L'Asta» apre i temi)
    for (var i = 1; i < nomi.length; i++) await W.apriTel(nomi[i], { hash: "gioco=astafanta&stanza=" + C, x: 185 * i });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === nomi.length; }, 12000)) no("non sono entrati in " + nomi.length + " (" + (vm(C).giocatori || []).length + ")");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    return { P: P, C: C };
  }
  // 🧾 (16 nov 2026, il proprietario: gli assist e i gialli non si vedevano; poi «niente numeri, come nel fantacalcio vero») sotto ogni calciatore
  // uscito: ogni simbolo è DISEGNATO (niente emoji del telefono, niente numeri), si vede (nessuno ridotto a una riga in cima al riquadro), niente
  // simboli tagliati, ripetuto quante volte serve, e il conto torna: voto + simboli = fantavoto
  var VAL_BONUS = { "⚽": 3, "👟": 1, "🧤": 3, "❌": -3, "🙈": -2, "🟨": -0.5, "🟥": -1, "🥅": -1, "🔒": 1 }, simboliVisti = {};
  function bonusOk(w, dove) {
    var ko = [], n = 0;
    qa(w, ".st-pag.on .st-pv").forEach(function (t) {
      if (t.classList.contains("nasc")) return; var em = t.querySelector(".st-pv-ic"), bs = t.querySelectorAll(".st-pv-c b"); if (!em || bs.length < 2) return; n++;
      [].slice.call(em.querySelectorAll("i")).forEach(function (i) { var cs = w.getComputedStyle(i), r = i.getBoundingClientRect(); if (cs.position === "absolute" || r.height < 8 || r.width < 6) ko.push("simbolo invisibile o troppo piccolo " + i.getAttribute("aria-label") + " (" + Math.round(r.width) + "x" + Math.round(r.height) + ")"); if (!/ic-(carta|scarpa|b)/.test(i.className)) ko.push("simbolo non disegnato " + i.getAttribute("aria-label")); });
      if (em.scrollWidth > em.clientWidth + 1 || em.scrollHeight > em.clientHeight + 1) ko.push("simboli tagliati (" + em.querySelectorAll("i").length + ")");
      if (em.textContent.trim()) ko.push("nei simboli c'è del testo o un'emoji del telefono («" + em.textContent.trim() + "»)");
      var somma = 0, cur = null;
      [].slice.call(em.childNodes).forEach(function (x) { var tx = x.nodeType === 3 ? x.textContent : x.tagName === "I" ? x.getAttribute("aria-label") : x.tagName === "SMALL" ? x.textContent : "";
        if (x.tagName === "SMALL") { var k = +tx.replace(/[^0-9]/g, ""); if (cur) somma += VAL_BONUS[cur] * (k - 1); return; }
        Array.from(tx).forEach(function (ch) { if (VAL_BONUS[ch] != null) { cur = ch; somma += VAL_BONUS[ch]; simboliVisti[ch] = (simboliVisti[ch] || 0) + 1; } }); });
      var v = +bs[0].textContent.replace(",", "."), f = +bs[1].textContent.replace(",", ".");   // (il rosso per il secondo giallo: solo 🟥, −1 in tutto)
      if (!(Math.abs(v + somma - f) < 0.01)) ko.push("il conto non torna: " + bs[0].textContent + " + «" + [].slice.call(em.childNodes).map(function (x) { return x.nodeType === 3 ? x.textContent : x.getAttribute("aria-label") || x.textContent; }).join("") + "» ≠ " + bs[1].textContent);
    });
    if (ko.length) no(dove + ": " + ko.slice(0, 4).join(" · "));
    return n;
  }
  function pagelle(w) { var p = q(w, ".st-pag.on"); return p && !p.classList.contains("live") ? p : null; }   // (le pagelle aperte, non la scheda toccata)
  function titoloPag(w) { var p = pagelle(w), t = p && p.querySelector(".st-pag-tit"), nn = p ? p.querySelectorAll(".st-pf-testa span") : [], n = nn.length ? nn[nn.length - 1] : null; return p ? (t ? t.textContent : "") + (n ? " · " + n.textContent : "") : ""; }

  COPIONE.aggiungi("pg1", { nome: "Asta fantacalcio online in 3: le pagelle (intervallo e fischio finale) aspettano «Avanti ▶» di chi tiene la partita, gli altri «⏳ Aspettiamo Paky…»", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], o = await telefoniOnline({ formato: "fanta" }, NOMI), P = o.P, C = o.C, x = [], fino = Date.now() + 300000, visti = {};
    // l'asta veloce: se nessuno ha offerto lo prende il primo che può, poi passano gli altri
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C), a = v.asta;
      if (v.fase !== "asta" || !a || visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]) { await W.dorme(250); continue; }
      visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId] = 1;
      var elegg = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
      if (!a.leaderId) { var pr = v.giocatori.filter(function (g) { return elegg.indexOf(g.nome) >= 0 && g.max >= a.offerta; })[0]; if (pr) { if (pr.nome === "Paky") { var bt = bott(P, ".st-piede .btn", /Lo prendo a/); if (bt) bt.click(); } else manda(pr.nome, { t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta }); } }
      else elegg.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(P, ".st-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: a.nCarta }); });
      await W.dorme(300);
    }
    if (vm(C).fase !== "fine") no("il fanta online non finisce");
    var L = W.finestra("Luca"), G = W.finestra("Giulia"), tutti = [P, G, L];
    tutti.forEach(function (w) { w.__stacchi = []; w.__stVisti = 0; w.SG_PROVA_STACCO = function (o) { w.__stacchi.push(o.casa + " " + o.m + "' " + Math.round(o.ms)); if (o.visto) w.__stVisti++; }; });   // 📺 (lo stacco sulla panchina nei gol decisivi)
    // la classifica delle rose → la giornata (un «Salta» a testa), poi ⏩ su tutti i telefoni
    for (var i = 0; i < tutti.length; i++) { var w = tutti[i]; if (!await W.aspetta(function () { return q(w, ".st-rivela"); }, 15000)) no("niente classifica delle rose"); W.clicca(w, /Salta/); }
    if (!await W.aspetta(function () { return tutti.every(function (w) { return q(w, ".st-bar-vel"); }); }, 8000)) no("la giornata non parte su tutti i telefoni");
    tutti.forEach(function (w) { var b = q(w, ".st-bar-vel"); if (b && !b.classList.contains("on")) b.click(); });
    // ⏸️ l'intervallo: Paky ha «Avanti ▶», Luca e Giulia aspettano
    if (!await W.aspetta(function () { return pagelle(P) && pagelle(L) && pagelle(G); }, 120000)) no("le pagelle del primo tempo non arrivano su tutti (Paky " + !!pagelle(P) + ", Luca " + !!pagelle(L) + ", Giulia " + !!pagelle(G) + ")");
    var avP = bott(P, ".st-pag-av", /Avanti/), attL = q(L, ".st-pag-attesa"), attG = q(G, ".st-pag-attesa"), nBon = bonusOk(P, "pagelle del primo tempo (Paky)") + bonusOk(L, "pagelle del primo tempo (Luca)");
    if (!avP) no("all'intervallo Paky non ha «Avanti ▶»");
    if (!attL || !/Aspettiamo Paky/.test(attL.textContent) || bott(L, ".st-pag-av", /Avanti/)) no("all'intervallo Luca non legge «⏳ Aspettiamo Paky…» (o ha un «Avanti»): " + (attL ? attL.textContent : "niente"));
    if (!attG) no("all'intervallo Giulia non aspetta");
    await W.dorme(3500);
    if (!pagelle(L) || !pagelle(G)) no("Luca e Giulia non hanno aspettato Paky: le pagelle sono sparite da sole");
    var pagP = titoloPag(P);
    avP.click();
    if (!await W.aspetta(function () { return !pagelle(L) || titoloPag(L) !== pagP; }, 10000)) no("Paky va avanti ma Luca resta alle pagelle del primo tempo");   // (chi aspetta ha almeno qualche secondo per leggere la sua pagina: fino a 8 s)
    x.push("intervallo: Paky «" + avP.textContent.trim() + "», Luca «" + attL.textContent.trim() + "», poi tutti avanti al tocco di Paky");
    // 🏁 il fischio finale (12 dic 2026, il proprietario: «facciamo così: pagelle di prima e busti solo al campione»): pagella per pagella, Luca aspetta
    // Paky; dopo l'ultima UNA schermata col campione a mezzi busti, uguale per tutti e senza tasti, che va da sola al podio; dal podio «📋 Le pagelle»
    if (!await W.aspetta(function () { return pagelle(P) && pagelle(P).classList.contains("fin") && pagelle(L) && pagelle(L).classList.contains("fin"); }, 150000)) no("le pagelle finali non arrivano su Paky e Luca");
    // 🏆 (15 dic 2026, giro 2) niente più mezzi busti: chi vince si accende in oro nella sua pagella (l'ultima), «🏆 Vince», poi da solo il podio
    function camp(w) { var o = q(w, ".st-pag.on .st-pfb.st-oro"), n = o && o.querySelector(".st-pf-testa span"); return n ? n.textContent : null; }
    var carte = 0, campione = null;
    for (var giro = 0; giro < 6; giro++) {
      var av = await W.aspetta(function () { return bott(P, ".st-pag.on:not(.st-bf) .st-pag-av", /Avanti/); }, 15000);   // (dopo che i voti sono usciti tutti)
      if (!av) no("nelle pagelle finali Paky non ha «Avanti ▶»");
      if (!await W.aspetta(function () { return q(L, ".st-pag-attesa"); }, 12000)) no("nelle pagelle finali Luca non aspetta Paky");
      nBon += bonusOk(P, "pagelle finali (Paky)") + bonusOk(L, "pagelle finali (Luca)");
      var prima = titoloPag(L);
      await W.dorme(2000);
      if (titoloPag(L) !== prima) no("Luca è andato avanti da solo nelle pagelle finali");
      av.click(); carte++;
      if (!await W.aspetta(function () { return titoloPag(L) !== prima || camp(L); }, 5000)) no("Paky va avanti ma Luca resta sulla stessa pagella (" + prima + ")");
      if (await W.aspetta(function () { return camp(P) && camp(L); }, 4000)) { campione = camp(L); break; }
    }
    if (!campione) no("dopo le pagelle finali chi vince non si accende in oro");
    if (q(P, ".st-bfc") || q(L, ".st-bfc")) no("ci sono ancora i mezzi busti del campione");
    var poso = q(L, ".st-pag.on .st-pfb.st-oro .st-pf-pos"); if (!poso || !/🏆 (Vince|Pari merito)/.test(poso.textContent)) no("accanto al totale non c'è «🏆 Vince»: «" + (poso && poso.textContent) + "»");
    var vinc = (vm(C).classifica || []).filter(function (r) { return r.pos === 1; }).map(function (r) { return r.nome; });
    if (vinc.indexOf(campione) < 0 || camp(P) !== campione) no("il campione: Paky «" + camp(P) + "», Luca «" + campione + "», vince " + vinc.join(" e "));
    var tOro = performance.now();
    if (!await W.aspetta(function () { return q(P, ".st-gradini") && q(L, ".st-gradini"); }, 20000)) no("dopo la pagella d'oro il podio non arriva per tutti");
    var dOro = Math.round((performance.now() - tOro) / 100) / 10;
    var bpg = q(P, ".st-pagelle-tasto"); if (!bpg) no("sul podio non c'è «📋 Le pagelle»");
    bpg.click(); if (!await W.aspetta(function () { return q(P, ".st-pagf"); }, 3000)) no("«📋 Le pagelle» non si aprono");
    nBon += bonusOk(P, "pagelle dal podio (Paky)");
    x.push("fischio finale: " + carte + " pagelle, ognuna aspettata da Luca e passata al tocco di Paky; poi «" + campione + "» in oro con «🏆 Vince» su tutti e da solo il podio dopo " + dOro + " s; «📋 Le pagelle» dal podio");
    // 📺 (12 dic 2026, lavoro N) lo stacco sulla panchina: gli stessi gol, la stessa panchina e lo stesso tempo su tutti i telefoni (al massimo 4)
    var sP = P.__stacchi.join(" / "), sL = L.__stacchi.join(" / ");
    if (sP !== sL) no("lo stacco sulla panchina non è uguale: Paky «" + sP + "», Luca «" + sL + "»");
    if (P.__stacchi.length > 4) no("più di 4 stacchi sulla panchina: " + sP);
    x.push("stacchi sulla panchina uguali per Paky e Luca: " + (P.__stacchi.length ? sP + " (visti davvero: Paky " + P.__stVisti + ", Luca " + L.__stVisti + "; chi resta indietro e recupera li salta)" : "nessuno in questa giornata"));
    x.push("bonus e malus: " + nBon + " calciatori controllati, ogni simbolo visibile e il conto torna (" + Object.keys(simboliVisti).map(function (k) { return k + " " + simboliVisti[k]; }).join(", ") + ")");
    return x.join(" · ");
  } });

  // pg2: online nella giornata niente «Salta» per chi tiene la partita: arriva al podio con gli amici, mai prima
  COPIONE.aggiungi("pg2", { nome: "Asta fantacalcio online in 3: nella giornata chi tiene la partita non ha «Salta» e non vede il podio prima degli amici", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], o = await telefoniOnline({ formato: "fanta" }, NOMI), P = o.P, C = o.C, x = [], fino = Date.now() + 300000, visti = {};
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C), a = v.asta;
      if (v.fase !== "asta" || !a || visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]) { await W.dorme(250); continue; }
      visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId] = 1;
      var elegg = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
      if (!a.leaderId) { var pr = v.giocatori.filter(function (g) { return elegg.indexOf(g.nome) >= 0 && g.max >= a.offerta; })[0]; if (pr) { if (pr.nome === "Paky") { var bt = bott(P, ".st-piede .btn", /Lo prendo a/); if (bt) bt.click(); } else manda(pr.nome, { t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta }); } }
      else elegg.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(P, ".st-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: a.nCarta }); });
      await W.dorme(300);
    }
    if (vm(C).fase !== "fine") no("il fanta online non finisce");
    var L = W.finestra("Luca"), G = W.finestra("Giulia"), tutti = [P, G, L];
    for (var i = 0; i < tutti.length; i++) { var w = tutti[i]; if (!await W.aspetta(function () { return q(w, ".st-rivela"); }, 15000)) no("niente classifica delle rose"); W.clicca(w, /Salta/); }
    if (!await W.aspetta(function () { return tutti.every(function (w) { return q(w, ".st-bar-vel"); }); }, 8000)) no("la giornata non parte su tutti i telefoni");
    await W.dorme(1500);
    var bs = qa(P, ".sa-testa .sa-tasto").filter(function (b) { return /Salta/.test(b.textContent); })[0];
    if (!bs) no("non trovo il tasto in alto di Paky");
    if (getComputedStyle(bs).visibility !== "hidden") no("nella giornata Paky ha ancora «Salta ⏭»");
    bs.click(); await W.dorme(2500);   // (anche toccato apposta)
    if (q(P, ".st-gradini")) no("col «Salta» nascosto Paky arriva lo stesso al podio");
    if ((vm(C).passi || {}).libero) no("il «Salta» nascosto ha liberato gli amici (passi.libero)");
    x.push("giornata: «Salta» nascosto, toccato apposta non fa niente");
    var bv = q(P, ".st-bar-vel"); if (bv && !bv.classList.contains("on")) bv.click();
    var finoP = Date.now() + 360000, prima = null;
    while (Date.now() < finoP && !q(P, ".st-gradini")) {
      var avP = bott(P, ".st-pag-av", /Avanti|Mostra tutta/); if (avP && !avP.disabled) avP.click();
      await W.dorme(150);
    }
    if (!q(P, ".st-gradini")) no("Paky non arriva al podio");
    var tP = performance.now();
    if (!await W.aspetta(function () { return q(L, ".st-gradini") && q(G, ".st-gradini"); }, 6000)) no("Paky è sul podio ma Luca e Giulia no (dopo 6 secondi)");
    prima = Math.round(performance.now() - tP);
    x.push("podio: Luca e Giulia ci arrivano " + prima + " ms dopo Paky (col ⏩ e gli «Avanti ▶» di Paky)");
    return x.join(" · ");
  } });
})();
