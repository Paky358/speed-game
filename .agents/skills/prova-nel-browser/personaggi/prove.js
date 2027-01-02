// 👥 I personaggi della Mini Asta in classifica (27 dic 2026): js/cuore/personaggi.js, js/cuore/allenatori.js (componi), js/games/asta.js.
//   prova.js --porta <porta> --carica personaggi/prove.js --prova pg1,pg2,pg3,pg4,pg5,pg6,pg7,pg8 --rifai
// pg1: 35 giorni ora per ora: ogni salto è quello di UNA partita (puntiPer), al massimo 5 in un giorno (4 più una dopo la mezzanotte di prima), a inizio mese due gradini più giù; un altro
//      telefono che calcola tutto in un colpo dà gli stessi numeri; i record sempre tra la settimana scorsa e questa.
// pg2: la pagina vista da Giulia (persone e personaggi in ordine, nessun segno, chi le sta intorno) e da IL PAPPONE (il comando, il segno). Foto.
// pg3: una persona con lo stesso nome di un personaggio: il personaggio sparisce. pg4: i record con la formazione. pg5: il gradino al tavolo di
//      «Trova la partita» uguale a quello in classifica (20 personaggi). pg6: l'ospite. pg7: l'interruttore spento. pg8: al tavolo arriva una
//      persona col nome di un personaggio seduto.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  if (!W.scatta) W.scatta = async function () {};
  function mis(nome, L, Al, x) { var f = document.getElementById("tel-" + nome); if (!f) return; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px"; try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {} }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function errori(w) { return (w.__err || []).filter(function (e) { return !/ResizeObserver/.test(e); }); }
  async function apri(nome, prof, x, prima) {
    var w = await W.apriTel(nome, { x: x || 0, profilo: prof === false ? false : prof || { nome: nome, uid: "finto-" + nome.toLowerCase() }, prima: prima });
    if (!await W.aspetta(function () { return (w.document.querySelector(".home") || prof === false) && w.SGCuore && w.SGCuore.personaggi && w.SGCuore.allenatori; }, 12000)) no(nome + ": la home non arriva");
    return w;
  }
  var ORA = Date.UTC(2026, 11, 27, 20, 0);
  function finti(w, quanti, da, passo) {   // le persone vere (finte) del mese
    var Al = w.SGCuore.allenatori._, M = Al.numMese(Al.meseDi(Date.now())), B = W.BR; B.pubblici = {};
    for (var i = 0; i < quanti; i++) { var p = Math.round(da - i * passo); B.pubblici["finto-v" + i] = { uid: "finto-v" + i, nome: "Persona" + i, emoji: "🦊", al_astafanta: M * 100000 + p, alx_astafanta: { m: M, n: Math.ceil(p / 25) + 2 } }; }
  }
  function mio(w, uid, nome, p, n) {
    var Al = w.SGCuore.allenatori._, m = Al.meseDi(Date.now()), M = Al.numMese(m); w.SGNube.profilo().allenatori = { astafanta: { m: m, p: p, n: n, s: 0, u: [], x: 4 } };
    W.BR.pubblici[uid] = { uid: uid, nome: nome, emoji: "🐼", al_astafanta: M * 100000 + p, alx_astafanta: { m: M, n: n } };
  }
  async function pagina(w) { w.SGCuore.schermataClassifica("allenatori"); if (!await W.aspetta(function () { return qa(w, ".al-lista .al-riga").length > 0; }, 8000)) no("la classifica non arriva: «" + T(w).slice(0, 200) + "»"); await W.dorme(300); return qa(w, ".al-lista .al-riga"); }
  function nomeR(r) { return r.querySelector(".al-nome b").textContent; }
  function puntiR(r) { return +r.querySelector(".al-punti").textContent.replace(/\./g, ""); }

  COPIONE.aggiungi("pg1", { nome: "35 giorni simulati: nessun salto impossibile, il cambio di mese, uguali su due telefoni, i record", fai: async function () {
    W.BR.pubblici = {}; var w = await apri("Giulia", null), w2 = await apri("Marco", null, 420), P = w.SGCuore.personaggi, Al = w.SGCuore.allenatori._, k = P.LISTA.map(function (p) { return p.k; });
    if (k.length !== 150) no("i personaggi: " + k.length);
    var ms = ORA, prima = P.stati(ms), salti = 0, partite = {}, cambi = 0, maxG = 0;
    prima = JSON.parse(JSON.stringify(prima));
    for (var h = 1; h <= 35 * 24; h++) {
      var t = ORA + h * 36e5, ora = P.stati(t), g = P._.giornoDi(t);
      k.forEach(function (x) {
        var a = prima[x], b = ora[x], n = b.n - a.n;
        if (b.m !== a.m) { cambi++; var gr = Al.gradoDi(a.p), att = Al.GRADI[Math.max(0, gr - 2)].soglia; if (b.n === 0 && b.p !== att && ![1, 2, 3, 4].some(function (q) { return Al.GRADI[Math.max(0, Al.gradoDi(a.p + Al.puntiPer(gr, q, 4)) - 2)].soglia === b.p; }))   /* (l'ultima partita del mese può cadere in quest'ora) */ no(x + " al cambio di mese: da " + a.p + " a " + b.p + ", attesi " + att); return; }
        if (n < 0 || n > 2) no(x + ": " + n + " partite in un'ora");
        if (!n && b.p !== a.p) no(x + ": punti cambiati senza giocare " + a.p + " → " + b.p);
        if (n) { partite[x + g] = (partite[x + g] || 0) + n; if (partite[x + g] > maxG) maxG = partite[x + g]; }
        if (n === 1) { var d = b.p - a.p, G = Al.gradoDi(a.p), ok = [1, 2, 3, 4].some(function (q) { return Al.puntiPer(G, q, 4) === d; }) || (d <= 0 && (b.p === 0 || b.p === Al.GRADI[G].soglia)); if (!ok) no(x + ": salto impossibile " + a.p + " → " + b.p); salti++; }
      });
      if (h % 24 === 0) { w.__pgOra = t; var wk = P._.settimanaDi(t); P.record(wk, false).forEach(function (y) { if (y.r.t > t || (y.r.w !== wk && y.r.w !== wk - 1) || P._.settimanaDi(y.r.t) !== y.r.w || y.r.p > 40) no(y.p.k + ": il record " + JSON.stringify(y.r)); }); }
      prima = JSON.parse(JSON.stringify(ora));
    }
    var u = w2.SGCuore.personaggi.stati(ORA + 35 * 864e5); k.forEach(function (x) { if (u[x].p !== prima[x].p || u[x].n !== prima[x].n) no(x + ": due telefoni diversi " + u[x].p + " / " + prima[x].p); });
    if (maxG > 5) no("in un giorno " + maxG + " partite");   // (4 dal mattino a notte: quella dopo mezzanotte conta nel giorno dopo)
    if (errori(w).length) no("errori: " + errori(w).join(" | "));
    return "ok: " + salti + " partite in 35 giorni, " + cambi + " cambi di mese, al massimo " + maxG + " al giorno, due telefoni uguali";
  } });

  COPIONE.aggiungi("pg2", { nome: "La pagina: Giulia non vede nessun segno e trova chi le sta intorno; IL PAPPONE ha il comando", fai: async function () {
    W.BR.pubblici = {}; var w = await apri("Giulia", null, 0, function (x) { x.__pgOra = ORA; }); mis("Giulia", 360, 640, 0);
    finti(w, 30, 380, 11); mio(w, "finto-giulia", "Giulia", 150, 9);
    var R = await pagina(w), P = w.SGCuore.personaggi, nomi = R.map(nomeR), pg = nomi.filter(P.eNome);
    if (R.length !== 15) no("righe " + R.length); if (!pg.length || pg.length > 9) no("personaggi tra le righe: " + pg.length);
    var top = R.slice(0, 10).map(puntiR); if (top.some(function (p, i) { return i && p > top[i - 1]; })) no("non in ordine: " + top);
    var m = w.document.querySelector(".al-riga.io"); if (R.indexOf(m) !== 12) no("la mia riga: " + R.indexOf(m));
    var S = P.stati(ORA), pos = 1 + P.LISTA.filter(function (p) { return S[p.k].n && S[p.k].p > 150; }).length + Object.values(W.BR.pubblici).filter(function (x) { return x.al_astafanta % 100000 > 150; }).length;
    if (m.querySelector(".al-pos").textContent !== pos + "°") no("il mio posto: " + m.querySelector(".al-pos").textContent + ", atteso " + pos);
    if (w.document.querySelector(".al-pg, .al-pg-sw") || /personagg|solo persone|persone vere|\bBot\b|🤖/i.test(T(w))) no("Giulia vede qualcosa: «" + T(w).slice(0, 300) + "»");
    if (w.document.documentElement.scrollWidth > w.innerWidth + 1) no("va fuori di lato");
    if (W.BR.ricerchePg !== 1) no("ricerche dei nomi: " + W.BR.ricerchePg);
    await W.scatta("Giulia", "pg-giulia"); m.scrollIntoView({ block: "center" }); await W.dorme(300); await W.scatta("Giulia", "pg-giulia-intorno");
    var w2 = await apri("Pap", { nome: "IL PAPPONE", uid: "finto-pappone" }, 400, function (x) { x.__pgOra = ORA; }); mis("Pap", 360, 640, 400); mio(w2, "finto-pappone", "IL PAPPONE", 370, 20);
    var R2 = await pagina(w2), c = w2.document.querySelector(".al-pg-sw"); if (!c || !/con i personaggi/.test(c.textContent)) return no("IL PAPPONE non ha il comando");
    var P2 = w2.SGCuore.personaggi; R2.forEach(function (r) { if (!!r.querySelector(".al-pg") !== P2.eNome(nomeR(r))) no("il segno di " + nomeR(r)); });
    c.scrollIntoView({ block: "center" }); await W.dorme(300); await W.scatta("Pap", "pg-pappone-con"); c.click(); await W.dorme(500);
    R2 = qa(w2, ".al-lista .al-riga"); if (R2.some(function (r) { return P2.eNome(nomeR(r)); }) || !/solo persone/.test(c.textContent)) no("«solo persone»: " + R2.map(nomeR));
    if (w2.document.querySelectorAll(".al-riga.io .al-pos")[0].textContent !== "🥈") no("il mio posto tra le persone: " + w2.document.querySelector(".al-riga.io .al-pos").textContent);
    await W.scatta("Pap", "pg-pappone-solo"); c.click(); await W.dorme(400); if (!w2.document.querySelector(".al-pg")) no("non tornano");
    [w, w2].forEach(function (x) { if (errori(x).length) no("errori: " + errori(x).join(" | ")); });
    return "ok: Giulia " + pos + "ª con 2 sopra e 2 sotto, " + pg.length + " personaggi su 14 righe, nessun segno; IL PAPPONE con e senza";
  } });

  COPIONE.aggiungi("pg3", { nome: "La persona vince: un profilo vero con lo stesso nome", fai: async function () {
    W.BR.pubblici = {}; W.BR.ricerchePg = 0; var w = await apri("Giulia", null, 0, function (x) { x.__pgOra = ORA; }), P = w.SGCuore.personaggi;
    var cima = P.inClassifica([]).slice(0, 2); finti(w, 5, 300, 20); mio(w, "finto-giulia", "Giulia", 150, 9);
    W.BR.pubblici["finto-x"] = { uid: "finto-x", nome: cima[0].nome.toUpperCase().replace(/_/g, " "), emoji: "🦊" };   // (non gioca nemmeno: basta il profilo; «Tommy 75» è lo stesso nome di «Tommy_75»)
    var R = (await pagina(w)).map(nomeR); if (R.indexOf(cima[0].nome) >= 0) no(cima[0].nome + " c'è ancora"); if (R.indexOf(cima[1].nome) < 0) no("manca " + cima[1].nome);
    if (P.liberi().length !== 149) no("liberi " + P.liberi().length);
    // senza il profilo letto (la copia vuota): basta che la persona sia nella lista
    if (P.inClassifica([{ nome: cima[1].nome }]).some(function (r) { return r.nome === cima[1].nome; })) no("doppione in lista");
    await P.aggiornaPresi(); if (W.BR.ricerchePg !== 1) no("ricerche " + W.BR.ricerchePg);
    return "ok: " + cima[0].nome + " lascia il posto alla persona";
  } });

  COPIONE.aggiungi("pg4", { nome: "I record: settimana e di sempre, la formazione, gli amici, la vista di IL PAPPONE", fai: async function () {
    W.BR.pubblici = {}; var w = await apri("Giulia", null); mis("Giulia", 360, 640, 0); var P = w.SGCuore.personaggi, C = w.SGCuore;
    async function vai(x) { x.SGCuore.schermataClassifica("record"); await W.dorme(500); return W.aspetta(function () { return qa(x, ".alb-riga").length; }, 20000); }
    if (!await vai(w)) return no("i record non arrivano: «" + T(w).slice(0, 200) + "»");
    var n = qa(w, ".alb-riga").length, tx = T(w); if (n !== 30) no("righe " + n); if (w.document.querySelector(".al-pg, .al-pg-sw")) no("Giulia vede il segno");
    var wk = P._.settimanaDi(Date.now()), quanti = P.record(wk, true).length;
    await W.scatta("Giulia", "pg-record"); var nome1 = qa(w, ".alb-riga .am-nome")[0].textContent, p1 = qa(w, ".alb-riga .albo-num b")[0].textContent;
    qa(w, ".alb-riga")[0].click(); if (!await W.aspetta(function () { return w.document.querySelector(".alb-rec-velo.on"); }, 4000)) no("la formazione non si apre"); await W.dorme(1500);
    var box = w.document.querySelector(".alb-rec-box"), voti = [].map.call(box.querySelectorAll(".st-bf-v"), function (v) { return +v.textContent.replace(",", "."); }), tot = +box.querySelector(".st-bf-tot").textContent.replace(",", ".");
    if (voti.length !== 5 || Math.abs(voti.reduce(function (a, b) { return a + b; }, 0) - tot) > 0.01) no("la formazione: " + voti + " = " + tot);
    var rosa = +(/rosa da (\d+)/.exec(box.textContent) || [])[1]; if (!(rosa >= 50 && rosa <= 112)) no("la rosa da " + rosa);
    await W.scatta("Giulia", "pg-record-formazione"); w.document.querySelector(".alb-rec-x").click(); await W.dorme(500);
    qa(w, ".alb-sw button")[3].click(); await W.dorme(1200); if (qa(w, ".alb-riga").length !== 30) no("di sempre: " + qa(w, ".alb-riga").length);
    qa(w, ".alb-sw button")[1].click(); await W.dorme(1200); if (qa(w, ".alb-riga").some(function (r) { return P.eNome(r.querySelector(".am-nome").textContent); })) no("un personaggio tra gli amici");
    var w2 = await apri("Pap", { nome: "IL PAPPONE", uid: "finto-pappone" }, 400); mis("Pap", 360, 640, 400); await vai(w2);
    var c = w2.document.querySelector(".cl-record .al-pg-sw"); if (!c || !w2.document.querySelector(".alb-riga .al-pg")) return no("IL PAPPONE: niente comando o segno");
    await W.scatta("Pap", "pg-record-pappone"); c.click(); await W.dorme(1200); if (qa(w2, ".alb-riga").length) no("solo persone: " + qa(w2, ".alb-riga").length);
    [w, w2].forEach(function (x) { if (errori(x).length) no("errori: " + errori(x).join(" | ")); });
    return "ok: " + quanti + " record questa settimana, primo «" + nome1 + "» " + p1 + ", la formazione torna";
  } });

  async function gioco(w) { var C = w.SGCuore; await new Promise(function (r) { if (!C.aspettaGioco(C.giocoDa("astafanta"), r, { viva: function () { return true; } })) r(); setTimeout(r, 10000); }); }
  async function cerca(w) {   // «Come giocate?» → «🔎 Trova la partita»; quando ci sono 4 posti occupati → [{ nome, grado }]
    var C = w.SGCuore; await gioco(w); C.schermataModo(C.giocoDa("astafanta")); await W.dorme(500);
    var b = qa(w, "button, .modo-grande, [role=button]").filter(function (x) { return /Trova la partita/.test(x.textContent); })[0]; if (!b) { no("manca «Trova la partita»: «" + T(w).slice(0, 200) + "»"); return []; }
    b.click(); return true;
  }
  function posti(w) { return qa(w, ".tp-posto.pieno").map(function (n) { var g = n.querySelector(".sl-grado"); return { nome: n.querySelector(".tp-nome").textContent.trim(), grado: g ? g.textContent.trim() : "", tutto: n.textContent }; }); }
  // aspetta che si siedano n personaggi (il posto più pieno visto: appena il tavolo è pieno la partita parte e la schermata cambia)
  async function seduti(w, n) { var P = w.SGCuore.personaggi, b = [], fine = Date.now() + 50000; while (Date.now() < fine) { var l = posti(w); if (l.length >= b.length && l.length) b = l; if (b.filter(function (x) { return P.eNome(x.nome) && x.grado; }).length >= n) break; if (b.length && !l.length) break; await W.dorme(60); } return b; }
  COPIONE.aggiungi("pg5", { nome: "Al tavolo: il gradino sotto il nome è quello della classifica", fai: async function () {
    W.BR.pubblici = {}; var visti = {}, gia = [], giri = 0, w;
    while (Object.keys(visti).length < 20 && giri < 20) {
      if (giri) document.getElementById("tel-G" + giri).remove();   // (ogni tavolo un telefono nuovo: quello di prima rientrerebbe nella sua partita)
      giri++; w = await apri("G" + giri, null, 0, function (x) { x.__trovaProva = 1; x.localStorage.setItem("sg_tp_visti", JSON.stringify(gia)); });
      var P = w.SGCuore.personaggi, Al = w.SGCuore.allenatori; await cerca(w);
      var TAV = await seduti(w, 3); if (TAV.filter(function (x) { return P.eNome(x.nome); }).length < 2) { no("giro " + giri + ": al tavolo «" + TAV.map(function (x) { return x.tutto; }).join(" | ") + "» " + T(w).slice(0, 160)); break; }
      if (giri === 1) await W.scatta("G1", "pg-tavolo");
      var L = P.inClassifica([]);
      TAV.forEach(function (x) { if (!P.eNome(x.nome)) return; var r = L.filter(function (y) { return y.nome === x.nome; })[0]; if (!r) { no(x.nome + " non è in classifica"); return; } var e = Al.etichetta(r.g).corto; if (x.grado.indexOf(e) < 0) no(x.nome + ": al tavolo «" + x.grado + "», in classifica «" + e + "» (" + r.p + ")"); visti[x.nome] = e; });
      TAV.forEach(function (x) { gia.unshift(x.nome.toLowerCase().replace(/[^a-z]/g, "")); }); gia = gia.slice(0, 30);   // (come dopo una partita: si cambia gente)
    }
    if (Object.keys(visti).length < 20) no("solo " + Object.keys(visti).length + " personaggi incontrati");
    return "ok: " + Object.keys(visti).length + " personaggi in " + giri + " tavoli: " + Object.keys(visti).map(function (n) { return n + " " + visti[n]; }).join(", ");
  } });

  COPIONE.aggiungi("pg6", { nome: "L'ospite senza profilo: niente classifica, i personaggi al tavolo sì", fai: async function () {
    W.BR.pubblici = {}; W.BR.ricerchePg = 0; var w = await apri("Osp", false, 0, function (x) { x.__trovaProva = 1; });
    if (await W.aspetta(function () { return w.document.querySelector(".bp-gioca"); }, 8000)) { w.document.querySelector(".bp-gioca").click(); await W.dorme(2500); }
    w.SGCuore.schermataClassifica("allenatori"); await W.dorme(1500); if (qa(w, ".al-riga, .alb-riga, .al-pg-sw").length) no("l'ospite vede righe"); await W.scatta("Osp", "pg-ospite");
    await cerca(w); var P = w.SGCuore.personaggi, TAV = await seduti(w, 3); if (TAV.filter(function (x) { return P.eNome(x.nome) && x.grado; }).length < 2) no("al tavolo: " + TAV.map(function (x) { return x.tutto; }).join(" | ") + " «" + T(w).slice(0, 200) + "»");
    if (W.BR.ricerchePg) no("l'ospite legge i nomi"); if (errori(w).length) no("errori: " + errori(w).join(" | "));
    return "ok";
  } });

  COPIONE.aggiungi("pg7", { nome: "L'interruttore spento: classifica e record di sole persone, gradini di prima", fai: async function () {
    W.BR.pubblici = {}; var sp = function (x) { x.__pgClassifica = false; x.__trovaProva = 1; }, w = await apri("Giulia", null, 0, sp), P = w.SGCuore.personaggi; finti(w, 12, 380, 20); mio(w, "finto-giulia", "Giulia", 150, 9);
    if ((await pagina(w)).map(nomeR).some(P.eNome)) no("personaggi in classifica"); if (P.record(P._.settimanaDi(Date.now()), false).length) no("personaggi nei record");
    var w2 = await apri("Pap", { nome: "IL PAPPONE", uid: "finto-pappone" }, 400, sp); w2.SGCuore.schermataClassifica("allenatori"); await W.dorme(1500); if (w2.document.querySelector(".al-pg-sw")) no("il comando c'è");
    await cerca(w); var TAV = await seduti(w, 3); if (TAV.length < 3) no("al tavolo non si siede nessuno");
    TAV.forEach(function (x) { if (/Serie|Champions/.test(x.grado)) no(x.nome + " troppo in alto: " + x.grado); });
    return "ok";
  } });

  COPIONE.aggiungi("pg8", { nome: "Al tavolo arriva una persona col nome di un personaggio seduto", fai: async function () {
    W.BR.pubblici = {}; var pr = function (x) { x.__trovaProva = 1; }, w = await apri("Giulia", null, 0, pr), P = w.SGCuore.personaggi; await cerca(w);
    if (!await W.aspetta(function () { return posti(w).filter(function (x) { return P.eNome(x.nome); }).length >= 1; }, 45000)) return no("nessuno si siede");
    var chi = posti(w).filter(function (x) { return P.eNome(x.nome); })[0].nome, w2 = await apri("Doppio", { nome: chi, uid: "finto-doppio" }, 400, pr); await cerca(w2);
    if (!await W.aspetta(function () { return w.SGCuore && qa(w2, ".tp-posto.pieno").length > 1 || !qa(w, ".tp-posto.pieno").length; }, 30000)) no("la seconda persona non entra");
    await W.dorme(2500); var l = posti(w).map(function (x) { return x.nome; }), q = l.filter(function (n) { return n === chi; }).length;
    if (l.length && q !== 1) no("al tavolo «" + chi + "» c'è " + q + " volte: " + l.join(", "));
    if (!l.length) { var tt = T(w).split(chi).length - 1; return "a partita cominciata: «" + chi + "» scritto " + tt + " volte"; }
    return "ok: «" + chi + "» una volta sola: " + l.join(", ");
  } });
})();
