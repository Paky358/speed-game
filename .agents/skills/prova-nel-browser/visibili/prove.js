// 👀 IL QUIZ E INDOVINA IL NUMERO VISIBILI A TUTTI (6 dic 2026, il proprietario tramite il Cervello: tolti da GIOCHI_NASCOSTI in js/core.js).
// Si carica dopo copione-prova.js:
//   "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8996 --carica visibili/prove.js --prova qv1,qv2
// qv1 un amico qualunque (Luca, non IL PAPPONE): in home le due tessere con la copertina vera (carte/giochi/quiz.jpg e stima.jpg, non
//     l'emoji); toccandole «Come giocate?» (il Quiz: solo «Online», niente «Prova da solo»; Indovina il Numero: «Online» e «Su questo
//     telefono»); nella pagina dei trofei tutti e due, coi loro trofei (24 e 16); i 4 «⚡» del Quiz dicono «prima che i punti comincino a
//     scendere» (non più «vale ancora 500»).
// qv2 la Sala (IL PAPPONE, Luca e Giulia): in «Scegli un gioco» le due tessere con la copertina e la riga dei posti; «Chi gioca?» col
//     nome del gioco; il voto «Scegliamo insieme» coi due giochi (anche sui telefoni degli amici); il Quiz scelto dalla Sala porta
//     tutti nella sua saletta.
// qv3 il Biliardo visibile a tutti (6 dic 2026 sera): Luca, non IL PAPPONE, vede la tessera con la copertina; «Come giocate?» con
//     «Contro il Bot», «Su questo telefono» e «Online»; «Contro il Bot» apre «Prepariamo la partita»; i trofei si aprono (il Biliardo
//     per ora non ne ha: la lista la manda il proprietario).
// qv4 il Biliardo nella Sala (IL PAPPONE, Luca e Giulia): la tessera con la copertina e la riga dei posti; in 3 «Si gioca in 2: come
//     fate?» con «Torneo» e «Una sfida»; «Chi gioca?» con «👑 Chi vince resta»; il voto «Scegliamo insieme» col Biliardo su tutti.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T, vm = A.vm;
  var GIOCHI = [{ id: "quiz", nome: "Il Quiz", trofei: 24 }, { id: "stima", nome: "Indovina il Numero", trofei: 16 }];
  function errori(w) { return (w.__err || []).slice(); }
  // la tessera c'è, si vede, ha il nome e la copertina vera caricata (non l'emoji)
  async function tesseraBuona(w, sel, g, dove) {
    var t = w.document.querySelector(sel);
    if (!t) no(dove + ": manca la tessera di «" + g.nome + "»");
    t.scrollIntoView({ block: "center" });
    var h = t.querySelector("h2"); if (!h || h.textContent !== g.nome) no(dove + ": la tessera di «" + g.nome + "» dice «" + (h && h.textContent) + "»");
    var img = await W.aspetta(function () { var i = t.querySelector("img.illustr"); return i && i.complete && i.naturalWidth > 0 ? i : null; }, 8000);
    if (!img) no(dove + ": la tessera di «" + g.nome + "» non ha la copertina (" + (t.querySelector("img.illustr") ? "non si carica" : "c'è solo l'emoji") + ")");
    if (!/carte\/giochi\/[a-z]+\.jpg/.test(img.src) || img.src.indexOf(g.id + ".jpg") < 0) no(dove + ": la copertina di «" + g.nome + "» è " + img.src);
    var r = img.getBoundingClientRect(); if (r.width < 60 || r.height < 40) no(dove + ": la copertina di «" + g.nome + "» è di " + Math.round(r.width) + "x" + Math.round(r.height));
    if (!t.offsetParent) no(dove + ": la tessera di «" + g.nome + "» è nascosta");
    return t;
  }
  COPIONE.aggiungi("qv1", { nome: "Il Quiz e Indovina il Numero visibili a tutti: home con la copertina, «Come giocate?», trofei", fai: async function () {
    var L = await W.apriTel("Luca", { x: 0 }), C;
    if (!await W.aspetta(function () { return L.document.querySelectorAll(".home [data-gioco]").length > 5; }, 15000)) no("la home di Luca non ha le tessere");
    C = L.SGCuore;
    if (C.eProprietario && C.eProprietario()) no("Luca risulta IL PAPPONE: la prova non vale");
    var detto = [];
    for (var i = 0; i < GIOCHI.length; i++) {
      var g = GIOCHI[i];
      if (!C.giochi.some(function (x) { return x.id === g.id; })) no("«" + g.nome + "» non è nella lista dei giochi di Luca (Sala, torneo, voto, trofei)");
      var t = await tesseraBuona(L, ".home [data-gioco='" + g.id + "']", g, "home");
      if (t.getAttribute("data-cat") !== "parole") no("la tessera di «" + g.nome + "» ha la categoria «" + t.getAttribute("data-cat") + "»");
      t.click();
      var modi = await W.aspetta(function () { var m = A.modiVisti(L); return m.length ? m : null; }, 10000);
      if (!modi) no("dopo la tessera di «" + g.nome + "» niente «Come giocate?» («" + T(L).slice(0, 120) + "»)");
      var tm = modi.join(" / ");
      if (!/Online/.test(tm)) no("«" + g.nome + "»: in «Come giocate?» manca «Online» (" + tm + ")");
      if (g.id === "quiz" && /Prova da solo/.test(tm)) no("Luca vede «Prova da solo» del Quiz (" + tm + ")");
      if (g.id === "stima" && !/Su questo telefono/.test(tm)) no("Indovina il Numero: manca «Su questo telefono» (" + tm + ")");
      if (!/Come giocate/.test(T(L))) no("«" + g.nome + "»: la schermata non dice «Come giocate?» («" + T(L).slice(0, 100) + "»)");
      detto.push(g.nome + ": " + tm);
      C.tornaHome(); await W.dorme(500);
    }
    // i trofei
    C.schermataSfide(); await W.dorme(600);
    var tx = L.document.body.textContent;
    GIOCHI.forEach(function (g) { if (tx.indexOf(g.nome) < 0) no("nella pagina dei trofei manca «" + g.nome + "»"); if (C.trofeiDi(g.id).length !== g.trofei) no("«" + g.nome + "» ha " + C.trofeiDi(g.id).length + " trofei"); });
    var lampo = C.trofeiDi("quiz").filter(function (x) { return x.icona === "⚡"; });
    if (lampo.length !== 4) no("i trofei ⚡ del Quiz sono " + lampo.length);
    lampo.forEach(function (x) { if (/500/.test(x.desc) || !/prima che i punti comincino a scendere/.test(x.desc)) no("il trofeo «" + x.nome + "» dice «" + x.desc + "»"); });
    // la pagina del Quiz: il tocco sul gioco nell'elenco dei trofei
    var riga = [].find.call(L.document.querySelectorAll(".schermata button, .schermata [role=button], .schermata .sfida-gioco, .schermata li, .schermata .tr-gioco"), function (b) { return b.textContent.indexOf("Il Quiz") >= 0 && b.textContent.length < 120; });
    if (!riga) no("nella pagina dei trofei non trovo la riga del Quiz da toccare");
    riga.click(); await W.dorme(700);
    var tq = L.document.body.textContent;
    if (tq.indexOf("Più Veloce della Luce") < 0 || tq.indexOf("prima che i punti comincino a scendere") < 0) no("la pagina dei trofei del Quiz non ha i ⚡ col testo nuovo («" + tq.slice(0, 160) + "»)");
    var e = errori(L); if (e.length) no("errori: " + e.slice(0, 3).join(" / "));
    return detto.join(" · ") + " · trofei: 24 + 16, i ⚡ col testo nuovo";
  } });

  COPIONE.aggiungi("qv2", { nome: "Il Quiz e Indovina il Numero nella Sala: «Scegli un gioco», «Chi gioca?», il voto «Scegliamo insieme», la saletta", fai: async function () {
    var Z = await A.salaConAmici(["Luca", "Giulia"]), S = Z.S, P = Z.w.Paky, L = Z.w.Luca, G = Z.w.Giulia, C = P.SGCuore;
    // «Scegli un gioco»
    if (!await W.aspetta(function () { return W.clicca(P, /Scegli (un|il primo) gioco|Prossimo gioco/); }, 5000)) no("non trovo «Scegli un gioco» nella Sala");
    if (!await W.aspetta(function () { return P.document.querySelector(".griglia-giochi .tessera"); }, 5000)) no("«Scegli un gioco» non ha le tessere");
    var righe = [];
    for (var i = 0; i < GIOCHI.length; i++) {
      var g = GIOCHI[i], t = await tesseraBuona(P, ".griglia-giochi .tessera[data-gioco='" + g.id + "']", g, "Sala");
      var et = t.querySelector(".tess-adue"); if (!et || !/Fino a 10/.test(et.textContent)) no("Sala: la tessera di «" + g.nome + "» dice «" + (et && et.textContent) + "» (in 3 doveva dire «Fino a 10»)");
      righe.push(g.nome + " «" + et.textContent + "»");
    }
    // «Chi gioca?» (compare quando si è più dei posti: qui la si apre a mano, col gioco vero)
    var gq = C.giochi.filter(function (x) { return x.id === "quiz"; })[0];
    C.schermataChiGioca(gq, function () {}, null); await W.dorme(500);
    if (!/Chi gioca al Quiz?/.test(T(P))) no("«Chi gioca?» non dice «Chi gioca al Quiz?» («" + T(P).slice(0, 140) + "»)");
    // il voto «Scegliamo insieme»
    C.salaVotoApri(["quiz", "stima", "tris"]);
    var voti = await W.aspetta(function () { return [P, L, G].every(function (w) { var x = w.document.querySelector(".sala-voto"); return x && x.textContent.indexOf("Il Quiz") >= 0 && x.textContent.indexOf("Indovina il Numero") >= 0; }); }, 8000);
    if (!voti) no("il voto non mostra i due giochi a tutti (Paky «" + T(P).slice(0, 80) + "», Luca «" + T(L).slice(0, 80) + "», Giulia «" + T(G).slice(0, 80) + "»)");
    // si annulla il voto e si sceglie il Quiz dalla Sala: tutti nella sua saletta
    C.salaScegliGioco({ scelgoIo: true }); await W.dorme(600);
    var tq = await W.aspetta(function () { return P.document.querySelector(".griglia-giochi .tessera[data-gioco='quiz']"); }, 5000);
    if (!tq) no("dopo il voto non torna «Scegli un gioco»");
    tq.click();
    var Cq = await W.aspetta(function () { var c = A.codiceSaletta(P); return P.document.querySelector(".saletta-schermo") && c && c !== S ? c : null; }, 15000);
    if (!Cq) no("dopo «Il Quiz» l'host non è nella saletta del gioco («" + T(P).slice(0, 100) + "»)");
    if (!await W.aspetta(function () { return ((vm(Cq) || {}).players || []).length === 3; }, 15000)) no("nella saletta del Quiz non arrivano tutti e 3 (" + JSON.stringify(((vm(Cq) || {}).players || []).map(function (p) { return p.nome; })) + ")");
    [P, L, G].forEach(function (w, k) { var e = errori(w); if (e.length) no(["IL PAPPONE", "Luca", "Giulia"][k] + ", errori: " + e.slice(0, 2).join(" / ")); });
    return righe.join(" · ") + " · «Chi gioca?» e il voto coi nomi giusti · tutti e 3 nella saletta del Quiz";
  } });
  var BIL = { id: "biliardo", nome: "Biliardo" };
  COPIONE.aggiungi("qv3", { nome: "Il Biliardo visibile a tutti: home con la copertina, «Come giocate?», «Prepariamo la partita», trofei", fai: async function () {
    var L = await W.apriTel("Luca", { x: 0 }), C;
    if (!await W.aspetta(function () { return L.document.querySelectorAll(".home [data-gioco]").length > 5; }, 15000)) no("la home di Luca non ha le tessere");
    C = L.SGCuore;
    if (C.eProprietario && C.eProprietario()) no("Luca risulta IL PAPPONE: la prova non vale");
    if (!C.giochi.some(function (x) { return x.id === BIL.id; })) no("il Biliardo non è nella lista dei giochi di Luca (Sala, torneo, voto, trofei)");
    var t = await tesseraBuona(L, ".home [data-gioco='biliardo']", BIL, "home");
    if (t.getAttribute("data-cat") !== "sfida") no("la tessera del Biliardo ha la categoria «" + t.getAttribute("data-cat") + "»");
    t.click();
    var modi = await W.aspetta(function () { var m = A.modiVisti(L); return m.length ? m : null; }, 10000);
    if (!modi) no("dopo la tessera del Biliardo niente «Come giocate?» («" + T(L).slice(0, 120) + "»)");
    var tm = modi.join(" / ");
    [/Contro il Bot/, /Su questo telefono/, /Online/].forEach(function (re) { if (!re.test(tm)) no("Biliardo: in «Come giocate?» manca " + re + " (" + tm + ")"); });
    // «Contro il Bot»: la schermata nuova (testata col nome, «Regole»); «Su questo telefono»: anche la fila di chi gioca
    if (!W.clicca(L, /Contro il Bot/, ".modo-grande")) no("non riesco a toccare «Contro il Bot»");
    if (!await W.aspetta(function () { return L.document.querySelector(".schermata.pp .pp-nome"); }, 15000)) no("«Contro il Bot» non apre la schermata nuova («" + T(L).slice(0, 160) + "»)");
    var nome = L.document.querySelector(".pp-nome"); if (!nome || nome.textContent !== "Biliardo") no("la testata della schermata nuova dice «" + (nome && nome.textContent) + "»");
    if (L.document.documentElement.scrollHeight > L.innerHeight + 1) no("la schermata del Biliardo contro il Bot scorre");
    C.tornaHome(); await W.dorme(500);
    t = await tesseraBuona(L, ".home [data-gioco='biliardo']", BIL, "home"); t.click();
    if (!await W.aspetta(function () { return W.clicca(L, /Su questo telefono/, ".modo-grande"); }, 8000)) no("non riesco a toccare «Su questo telefono»");
    if (!await W.aspetta(function () { return L.document.querySelector(".schermata.pp .pp-gente"); }, 15000)) no("«Su questo telefono» non apre «Prepariamo la partita» («" + T(L).slice(0, 160) + "»)");
    if (!/Prepariamo la partita/i.test((L.document.querySelector(".pp-passo") || {}).textContent || "")) no("la testata non dice «Prepariamo la partita»");
    if (L.document.documentElement.scrollHeight > L.innerHeight + 1) no("«Prepariamo la partita» del Biliardo scorre");
    C.tornaHome(); await W.dorme(500);
    C.schermataSfide(); await W.dorme(600);
    var nt = C.trofeiDi(BIL.id).length;
    var e = errori(L); if (e.length) no("errori: " + e.slice(0, 3).join(" / "));
    return "Come giocate?: " + tm + " · Prepariamo la partita ok · trofei del Biliardo: " + nt;
  } });

  COPIONE.aggiungi("qv4", { nome: "Il Biliardo nella Sala: la tessera, torneo e sfida, «Chi gioca?», il voto «Scegliamo insieme»", fai: async function () {
    var Z = await A.salaConAmici(["Luca", "Giulia"]), P = Z.w.Paky, L = Z.w.Luca, G = Z.w.Giulia, C = P.SGCuore;
    if (!await W.aspetta(function () { return W.clicca(P, /Scegli (un|il primo) gioco|Prossimo gioco/); }, 5000)) no("non trovo «Scegli un gioco» nella Sala");
    if (!await W.aspetta(function () { return P.document.querySelector(".griglia-giochi .tessera"); }, 5000)) no("«Scegli un gioco» non ha le tessere");
    var t = await tesseraBuona(P, ".griglia-giochi .tessera[data-gioco='biliardo']", BIL, "Sala");
    var et = t.querySelector(".tess-adue"), riga = et ? et.textContent : "(nessuna)";
    t.click();
    if (!await W.aspetta(function () { return /Si gioca in 2/.test(T(P)); }, 8000)) no("il Biliardo in 3 non chiede «Si gioca in 2: come fate?» («" + T(P).slice(0, 140) + "»)");
    if (!/Torneo/.test(T(P)) || !/Una sfida/.test(T(P))) no("in «Biliardo in 3» mancano «Torneo» o «Una sfida» («" + T(P).slice(0, 200) + "»)");
    var gb = C.giochi.filter(function (x) { return x.id === BIL.id; })[0];
    C.schermataChiGioca(gb, function () {}, { resta: function () {} }); await W.dorme(500);
    if (!/Chi gioca/.test(T(P)) || !/Biliardo/.test(T(P))) no("«Chi gioca?» non dice il Biliardo («" + T(P).slice(0, 140) + "»)");
    if (!P.document.querySelector(".cg-resta")) no("in «Chi gioca?» manca «👑 Chi vince resta»");
    C.salaVotoApri(["biliardo", "quiz", "tris"]);
    var voti = await W.aspetta(function () { return [P, L, G].every(function (w) { var x = w.document.querySelector(".sala-voto"); return x && x.textContent.indexOf("Biliardo") >= 0; }); }, 8000);
    if (!voti) no("il voto non mostra il Biliardo a tutti (Paky «" + T(P).slice(0, 80) + "», Luca «" + T(L).slice(0, 80) + "», Giulia «" + T(G).slice(0, 80) + "»)");
    [P, L, G].forEach(function (w, k) { var e = errori(w); if (e.length) no(["IL PAPPONE", "Luca", "Giulia"][k] + ", errori: " + e.slice(0, 2).join(" / ")); });
    return "Sala «" + riga + "» · torneo e sfida · «Chi gioca?» con Chi vince resta · il voto su tutti e 3";
  } });
})();
