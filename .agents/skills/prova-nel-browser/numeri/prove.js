// 📊 PROVE DEI NUMERI ANONIMI (13 dic 2026, chat «📊 Contare chi entra e chi torna»; js/cuore/numeri.js, pagine/conta.js)
// Uso: prova.js --carica numeri/prove.js --prova nu1,nu2,nu3,nu4,nu5,nu6,nu7
// I telefoni finti mandano i «+1» a W.__NU.invii al posto di Firebase (window.__numeriProva). Tutti con l'orologio giusto.
// nu1: telefono nuovo senza profilo: «nuovo» UNA volta (anche ricaricando), il muro visto, «▶ Gioca» = profilo fatto, fonte «diretto».
// nu2: lo stesso telefono il giorno dopo: «tornato» (r1, r7, r28 sul giorno d'arrivo), attivo di nuovo, nuovo no; il terzo giorno niente r1 nuovo.
// nu3: IL PAPPONE non conta mai (nemmeno senza profilo dopo averlo visto); senza la prova (localhost, browser comandato) niente invii.
// nu4: senza rete: nessun errore, la coda resta nel telefono e parte quando la rete torna (una volta sola).
// nu5: link di una pagina per Google col Bot (#gioco=scopa&modo=bot&da=g): fonte «Google · Scopa», cominciata e finita UNA volta
//      (risultato + fine, poi la pagina ricaricata), modo Bot; «prima partita finita».
// nu6: Tris online nella Sala (Paky ospita, Giulia entra col link della Sala): saletta, cominciata, finita una volta a testa;
//      la partita la conta solo chi ospita; Giulia ricarica a fine partita e non conta di nuovo. 
// nu7: chi usava già l'app prima (ha memoria «sg-…») non è nuovo; la pagina per Google di un gioco conta il nuovo e la pagina letta.
// nu8: la pagina a parte dei numeri (js/numeri-pagina.js) coi dati finti: adesso, oggi, periodi, traguardi (foto con foto.js).
// nu12: 🟢 adesso, i biglietti di un telefono vero e quello che ne vede IL PAPPONE. nu13: revelhouse.it/#numeri.
// nu14: (28 dic 2026) «Fin dove arrivano nelle partite» nella pagina: manche della Ruota, giri e giochi a premi del Prezzo, carte della Linea.
// nu18: (29 dic 2026) le frasi sotto i numeri dicono quello che si conta davvero, a 360x640 e 412x915.
// nu15, nu16, nu17: i punti contati in partite vere del Prezzo (Bot, Bot a soli oggetti, online in 3 con chi ricarica): prima si carica prezzo/base.js.
// nu9: (27 dic 2026) l'imbuto vero: da TikTok, ospite, una partita finita, salva il profilo dal Profilo, torna il giorno dopo.
// nu10: «Trova la partita»: ha il suo modo (t), non più «stesso telefono»; comincia, finisce e i minuti che viaggiano col primo invio.
// nu11: chi era arrivato prima dei conti nuovi non entra nell'imbuto; le provenienze; la pagina con pochi giorni e senza dati nuovi.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  var IGNORA = ["sg-sala-sempre", "sg-riserva"];   // (le chiavi che mettono i telefoni finti a ogni apertura)
  W.__NU = W.__NU || { invii: [], giu: false };
  function azzera() { W.__NU.invii = []; W.__NU.giu = false; W.__NU.segnali = []; W.__NU.biglietti = {}; W.__NU.adessoSu = false; W.__NU.adessoFinti = null; W.__NU.adessoErr = null; W.__NU.tavoli = null; W.__NU.finti = null; }
  if (!W.__prepNu && W.preparaFinestra) {
    W.__prepNu = W.preparaFinestra;
    W.preparaFinestra = function (w, nome, opz) {
      W.__prepNu(w, nome, opz);
      if (opz && opz.senzaNumeri) return;
      w.__numeriProva = { ogni: 400, ignora: IGNORA, dal: (opz && opz.numeriDal) || W.__NU.dal || "2026-01-01",
        manda: function (lotto, pezzo, fine) {
          if (W.__NU.giu) return Promise.reject(new Error("niente rete"));
          W.__NU.invii.push({ tel: nome, lotto: lotto, pezzo: pezzo, fine: fine });
          return true;
        },
        leggi: function (da) { return (W.__NU.finti || []).filter(function (x) { return x.id >= da; }); } };
      if (W.__NU.adessoSu || (opz && opz.adesso)) {   // 🟢 la bacheca di «adesso», finta: i biglietti stanno in W.__NU.biglietti, il diario in W.__NU.segnali
        w.__numeriProva.adesso = function (metodo, id, dati) { W.__NU.segnali.push({ tel: nome, m: metodo, id: id, d: dati && JSON.parse(JSON.stringify(dati)) }); if (metodo === "DELETE") delete W.__NU.biglietti[id]; else W.__NU.biglietti[id] = dati; };
        w.__numeriProva.leggiAdesso = function () { if (W.__NU.adessoErr) return Promise.reject(W.__NU.adessoErr); return W.__NU.adessoFinti || Object.keys(W.__NU.biglietti).map(function (k) { return W.__NU.biglietti[k]; }); };
      }
      if (W.__NU.tavoli) w.__numeriProva.tavoli = function () { return W.__NU.tavoli || []; };
    };
  }
  // la somma di tutti gli invii (di un telefono, o di tutti): { giorno: { campo: n } }
  function totali(tel) {
    var o = {};
    W.__NU.invii.forEach(function (x) {
      if (tel && x.tel !== tel) return;
      Object.keys(x.lotto).forEach(function (g) { var d = o[g] = o[g] || {}; Object.keys(x.lotto[g]).forEach(function (c) { d[c] = (d[c] || 0) + x.lotto[g][c]; }); });
    });
    return o;
  }
  function di(tel, g, c) { var t = totali(tel); return (t[g] && t[g][c]) || 0; }
  function tutti(tel) { var t = totali(tel), r = {}; Object.keys(t).forEach(function (g) { Object.keys(t[g]).forEach(function (c) { r[c] = (r[c] || 0) + t[g][c]; }); }); return r; }
  async function svuota(w) { await W.dorme(300); try { w.SGNumeri.manda(); } catch (e) {} await W.dorme(700); }
  function giornoDi(w) { return w.SGNumeri.giorno(); }
  function errori(w) {
    w.__erroriNu = w.__erroriNu || [];
    if (!w.__spiaErr) { w.__spiaErr = 1; w.addEventListener("error", function (e) { w.__erroriNu.push(String(e.message)); }); w.addEventListener("unhandledrejection", function (e) { w.__erroriNu.push("promessa: " + String(e.reason && e.reason.message || e.reason)); }); }
    return w.__erroriNu;
  }
  function attesi(nome, cosa, ecc) { Object.keys(ecc).forEach(function (c) { if ((cosa[c] || 0) !== ecc[c]) no(nome + ": «" + c + "» è " + (cosa[c] || 0) + " invece di " + ecc[c] + " (" + JSON.stringify(cosa) + ")"); }); }

  COPIONE.aggiungi("nu1", { nome: "Telefono nuovo senza profilo: nuovo una volta, muro visto, profilo fatto", fai: async function () {
    azzera();
    var P = await W.apriTel("Nuovo1", { x: 0, profilo: false });
    if (!await W.aspetta(function () { return P.document.querySelector(".bp-ingresso"); }, 10000)) no("non si apre l'ingresso («" + T(P).slice(0, 80) + "»)");
    await svuota(P);
    var g = giornoDi(P);
    attesi("all'arrivo", tutti("Nuovo1"), { n: 1, ia: 1, a: 1, "m.v": 1, "f.diretto": 1 });
    P = await W.ricarica("Nuovo1");
    await W.aspetta(function () { return P.document.querySelector(".bp-ingresso"); }, 10000);
    await svuota(P);
    attesi("ricaricando", tutti("Nuovo1"), { n: 1, ia: 1, a: 1, "m.v": 1 });
    if (!W.clicca(P, /Gioca/, ".bp-gioca")) no("non c'è «▶ Gioca»");
    if (!await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000)) no("dopo «▶ Gioca» non si arriva ai giochi («" + T(P).slice(0, 80) + "»)");
    await svuota(P);
    attesi("dopo «▶ Gioca» (👤 dal 21 dic 2026 da ospite: niente profilo)", tutti("Nuovo1"), { n: 1, "m.v": 1, "m.o": 1, "m.f": 0, "m.e": 0, ap: 0 });
    if (!di("Nuovo1", g, "n")) no("il nuovo non è sul foglio di oggi (" + g + ")");
    var M = P.SGNumeri.memoria();
    if (M.p !== g || M.f !== "diretto") no("memoria: " + JSON.stringify(M));
    if (Object.keys(M.q).length) no("la coda non si è svuotata: " + JSON.stringify(M.q));
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return "nuovo 1, muro 1, profilo 1, ricaricando niente di doppio · " + JSON.stringify(tutti("Nuovo1"));
  } });

  COPIONE.aggiungi("nu2", { nome: "Lo stesso telefono il giorno dopo: tornato (r1, r7, r28 sul giorno d'arrivo)", fai: async function () {
    azzera();
    var P = await W.apriTel("Nuovo2", { x: 0 });
    await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000);
    await svuota(P);
    var g1 = giornoDi(P);
    attesi("primo giorno", tutti("Nuovo2"), { n: 1, a: 1, r1: 0 });
    W.spostaOrologio("Nuovo2", 864e5);
    P = await W.ricarica("Nuovo2");
    await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000);
    await svuota(P);
    var g2 = giornoDi(P);
    if (g2 === g1) no("l'orologio non è andato al giorno dopo (" + g2 + ")");
    if (di("Nuovo2", g1, "r1") !== 1 || di("Nuovo2", g1, "r7") !== 1 || di("Nuovo2", g1, "r28") !== 1) no("i tornati non sono sul giorno d'arrivo: " + JSON.stringify(totali("Nuovo2")));
    if (di("Nuovo2", g2, "a") !== 1 || di("Nuovo2", g2, "n") !== 0 || di("Nuovo2", g2, "ia") !== 0) no("il giorno dopo: " + JSON.stringify(totali("Nuovo2")[g2]));
    W.spostaOrologio("Nuovo2", 2 * 864e5);
    P = await W.ricarica("Nuovo2");
    await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000);
    await svuota(P);
    attesi("in tre giorni", tutti("Nuovo2"), { n: 1, a: 3, r1: 1, r7: 1, r28: 1 });
    W.spostaOrologio("Nuovo2", 0);
    return JSON.stringify(totali("Nuovo2"));
  } });

  COPIONE.aggiungi("nu3", { nome: "IL PAPPONE e le prove senza interruttore non contano", fai: async function () {
    azzera();
    var P = await W.apriTel("Padrone", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } });
    await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000);
    await svuota(P);
    if (W.__NU.invii.some(function (x) { return x.tel === "Padrone"; })) no("IL PAPPONE ha mandato: " + JSON.stringify(totali("Padrone")));
    if (!P.SGNumeri.memoria().no) no("il telefono di IL PAPPONE non si è segnato «non contare»");
    // lo stesso telefono, uscito dal profilo: resta spento
    P = await W.ricarica("Padrone");
    await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000);
    await svuota(P);
    if (W.__NU.invii.some(function (x) { return x.tel === "Padrone"; })) no("dopo la ricarica IL PAPPONE ha mandato");
    // senza __numeriProva: localhost e browser comandato → niente, e nessuna chiamata a Firebase
    var Q = await W.apriTel("Senza", { x: 190, profilo: false, senzaNumeri: true });
    var chiamate = 0, ff = Q.fetch; Q.fetch = function (u) { if (/firestore\.googleapis/.test(String(u))) chiamate++; return ff.apply(this, arguments); };
    await W.aspetta(function () { return Q.document.querySelector(".bp-ingresso"); }, 10000);
    await W.dorme(1500);
    try { Q.SGNumeri.manda(); } catch (e) {}
    await W.dorme(500);
    if (chiamate) no("senza la prova ha chiamato Firebase " + chiamate + " volte");
    if (Q.SGNumeri.memoria().p) no("senza la prova si è segnato un primo giorno");
    return "IL PAPPONE: niente invii, segnato «non contare»; localhost senza prova: niente";
  } });

  COPIONE.aggiungi("nu4", { nome: "Senza rete: nessun errore, la coda resta e parte dopo una volta sola", fai: async function () {
    azzera(); W.__NU.giu = true;
    var P = await W.apriTel("Nuovo4", { x: 0, profilo: false });
    var err = errori(P);
    await W.aspetta(function () { return P.document.querySelector(".bp-ingresso"); }, 10000);
    await svuota(P); await svuota(P);
    if (W.__NU.invii.length) no("con la rete giù è passato qualcosa");
    var q = P.SGNumeri.memoria().q, g = giornoDi(P);
    if (!q[g] || q[g].n !== 1) no("la coda non tiene il nuovo: " + JSON.stringify(q));
    if (err.length) no("errori senza rete: " + err.join(" | "));
    W.__NU.giu = false;
    await svuota(P);
    attesi("rete tornata", tutti("Nuovo4"), { n: 1, a: 1, "m.v": 1 });
    P = await W.ricarica("Nuovo4");
    await W.aspetta(function () { return P.document.querySelector(".bp-ingresso"); }, 10000);
    await svuota(P);
    attesi("e dopo una ricarica", tutti("Nuovo4"), { n: 1, a: 1, "m.v": 1 });
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return "coda tenuta e mandata una volta · " + JSON.stringify(tutti("Nuovo4"));
  } });

  // la Scopa contro il Bot dal link di una pagina per Google: la fine la chiamiamo noi (risultato + fine, come i giochi)
  function spiaTavolo() {
    if (W.__prepNu2) return;
    W.__prepNu2 = W.preparaFinestra;
    W.preparaFinestra = function (w, nome, opz) {
      W.__prepNu2(w, nome, opz);
      var d = Object.getOwnPropertyDescriptor(w, "SG");
      Object.defineProperty(w, "SG", { configurable: true, get: d.get, set: function (v) {
        d.set(v);
        var reg = v.registra;
        v.registra = function (g) { if (g && !g.__nuAv) { g.__nuAv = 1; var av = g.avvia; g.avvia = function (t) { w.__tav = t; return av.apply(this, arguments); }; } return reg.apply(this, arguments); };
      } });
    };
  }
  COPIONE.aggiungi("nu5", { nome: "Pagina per Google → Scopa col Bot: fonte, cominciata e finita una volta", fai: async function () {
    azzera(); spiaTavolo();
    var P = await W.apriTel("Nuovo5", { x: 0, hash: "gioco=scopa&modo=bot&da=g" });
    if (!await W.aspetta(function () { return P.__tav; }, 15000)) no("la Scopa non parte («" + T(P).slice(0, 80) + "»)");
    await W.dorme(800);
    var cl = [{ nome: "Nuovo5", pos: 1, punti: 11 }, { nome: "Bot", pos: 2, punti: 4, bot: true }];
    P.__tav.risultato(cl); await W.dorme(200); P.__tav.fine(cl);
    await svuota(P);
    attesi("Scopa col Bot", tutti("Nuovo5"), { n: 1, "f.ga_scopa": 1, "g.scopa_b_c": 1, "g.scopa_b_f": 1, "g.scopa_b_n": 1, e1: 1, eo: 0 });
    P = await W.ricarica("Nuovo5");
    await W.aspetta(function () { return P.document.querySelector(".home, .modo-scelta"); }, 10000);
    await svuota(P);
    attesi("dopo la ricarica", tutti("Nuovo5"), { n: 1, "g.scopa_b_c": 1, "g.scopa_b_f": 1, "g.scopa_b_n": 1, e1: 1 });
    return JSON.stringify(tutti("Nuovo5"));
  } });

  COPIONE.aggiungi("nu6", { nome: "Tris online nella Sala: ognuno conta una volta, la partita solo chi ospita, ricaricando niente di doppio", fai: async function () {
    azzera();
    var R = await A.salaConAmici(["Giulia"]), S = R.S, P = R.w.Paky, G = R.w.Giulia;
    var C = await A.lanciaDallaSala("Paky", S, "Tris");
    if (!await W.aspetta(function () { return A.vm(C).avvId && A.dentro(G); }, 8000)) no("Giulia non entra nella saletta del Tris");
    W.clicca(P, /Comincia/, ".sl-go");
    if (!await W.aspetta(function () { return A.vm(C).fase === "gioco"; }, 6000)) no("il Tris non comincia");
    await W.dorme(800);
    // a metà partita Giulia ricarica: non comincia due volte
    G = await W.ricarica("Giulia");
    await W.dorme(2500);
    G = W.finestra("Giulia");
    if (!await A.trisFinoAllaFine(C, "Paky", "Giulia")) no("il Tris non finisce");
    await W.dorme(1500);
    G = await W.ricarica("Giulia");
    await W.dorme(3000);
    await svuota(W.finestra("Paky")); await svuota(W.finestra("Giulia"));
    var tp = tutti("Paky"), tg = tutti("Giulia");
    attesi("Paky (ospita)", tp, { "g.tris_o_s": 1, "g.tris_o_c": 1, "g.tris_o_f": 1, "g.tris_o_n": 1, eo: 1, e1: 1 });
    attesi("Giulia (entra)", tg, { "g.tris_o_s": 1, "g.tris_o_c": 1, "g.tris_o_f": 1, "g.tris_o_n": 0, eo: 1, e1: 1 });
    return "Paky " + JSON.stringify(tp) + " · Giulia " + JSON.stringify(tg);
  } });

  COPIONE.aggiungi("nu7", { nome: "Chi usava già l'app non è nuovo; la pagina per Google conta nuovo e pagina letta", fai: async function () {
    azzera();
    // un telefono che aveva già l'app (memoria «sg-…»): attivo sì, nuovo no
    W.__NU.vecchio = true;
    var BRm = W.BR.mem["Vecchio7"] = { l: { "sg-ultimo-profilo": JSON.stringify({ nome: "Marta" }), "sg-suoni": "1" }, s: {} };
    var P = await W.apriTel("Vecchio7", { x: 0 });
    await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000);
    await svuota(P);
    attesi("vecchio", tutti("Vecchio7"), { n: 0, ia: 0, a: 1 });
    if (!P.SGNumeri.memoria().o) no("non si è segnato «usava già l'app»");
    // la pagina per Google della Mini Asta in un iframe con la stessa memoria finta di un telefono nuovo
    var mem = W.BR.mem["Pagina7"] = { l: {}, s: {} };
    var f = document.createElement("iframe"); f.style.cssText = "position:absolute;left:200px;top:0;width:360px;height:600px;transform:scale(.5);transform-origin:0 0";
    f.src = "/sito/giochi/mini-asta/index.html";
    document.body.appendChild(f);
    W.preparaFinestra(f.contentWindow, "Pagina7", {});
    await W.aspetta(function () { return W.__NU.invii.some(function (x) { return x.tel === "Pagina7"; }); }, 8000);
    await W.dorme(2500);
    var t = tutti("Pagina7");
    attesi("pagina per Google", t, { n: 1, "f.gp_mini_asta": 1, "pg.mini_asta": 1 });
    var M = JSON.parse(mem.l["sg-numeri"] || "{}");
    f.remove();
    // poi tocca «Gioca»: apre l'app, che NON lo conta di nuovo come nuovo (solo «ha aperto l'app»)
    var Q = await W.apriTel("Pagina7", { x: 0, hash: "gioco=astafanta&da=g" });
    await W.dorme(2500); await svuota(Q);
    attesi("poi l'app", tutti("Pagina7"), { n: 1, ia: 1, a: 1, "f.ga_astafanta": 0, "pg.mini_asta": 1 });
    return "vecchio: " + JSON.stringify(tutti("Vecchio7")) + " · pagina: " + JSON.stringify(tutti("Pagina7")) + " · memoria " + JSON.stringify({ p: M.p, f: M.f });
  } });

  // i dati finti: gg giorni fino a oggi, con l'imbuto per provenienza (dal giorno «nuoviDa» giorni fa)
  function datiFinti(oggi, gg, conNuovi) {
    var piu = function (g, n) { var p = g.split("-"); var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]) + n * 864e5); return d.toISOString().slice(0, 10); };
    var l = [], R = Math.round, Q = { tk: ["da_tiktok", .46, .5, .3, .05], gg: ["gp_mini_asta", .2, .4, .28, .09], am: ["invito", .16, .85, .74, .24], di: ["diretto", .1, .6, .45, .15], ig: ["da_instagram", .06, .55, .36, .08], yt: ["sito_youtube_com", .02, .5, .25, .1] };
    for (var d = 0; d < gg; d++) {
      var nn = R((60 + 25 * Math.sin(d / 3) + (d % 7) * 9) * (d === 0 ? .7 : 1) * 1.6), D = { n: 0, ia: 0, a: R(nn * 2.1), ap: R(nn * .5), r1: d >= 1 ? R(nn * .16) : 0, r7: d >= 7 ? R(nn * .24) : 0, r28: d >= 28 ? R(nn * .31) : 0, e1: R(nn * .33), eo: R(nn * .14), m: {}, f: {}, g: {}, pg: { mini_asta: R(nn * .2), linea_del_tempo: R(nn * .06) } };
      Object.keys(Q).forEach(function (g) {
        var q = Q[g], n = R(nn * q[1]); D.f[q[0]] = n; D.n += n; var a = R(n * (g === "gg" ? .55 : .93)); D.ia += a;
        if (d < conNuovi) { D.m["i_" + g + "_a"] = a; D.m["i_" + g + "_c"] = R(n * q[2]); D.m["i_" + g + "_f"] = R(n * q[3]); D.m["i_" + g + "_p"] = R(n * q[4]); if (d >= 1) D.m["i_" + g + "_r1"] = R(a * (g === "am" ? .4 : .12)); if (d >= 7) D.m["i_" + g + "_r7"] = R(a * (g === "am" ? .5 : .18)); D.m["da_" + g] = R(n * 1.9); }
      });
      var m = D.m; m.v = R(D.ia * .97); m.o = R(D.ia * .8); m.f = R(D.n * .085); m.s = R(D.n * .07); m.e = R(D.n * .01); m.tp_cerca = 80; m.tp_utenti = 61; m.tp_via_1 = 22; m.tp_via_2 = 9; m.tp_via_3 = 3; m.tp_via_4 = 1; m.tp_fine = 25; m.tp_altra = 14; m.tp_esce = 9;
      if (d < conNuovi) {
        m.f = Object.keys(Q).reduce(function (t, x) { return t + (m["i_" + x + "_p"] || 0); }, 0); m.ip_a = R(D.ia * .06); if (d >= 1) m.ip_r1 = R(m.ip_a * .45); if (d >= 7) m.ip_r7 = R(m.ip_a * .6); m.i_di_e = 2; m.da_xx = 14; m.min = R(nn * 11); m.d_t = R(D.a * .86); m.d_c = D.a - m.d_t; m.d_i = R(D.a * .12);
        for (var h = 0; h < 24; h++) m["h_" + ("0" + h).slice(-2)] = R(nn * .1 * Math.max(.05, Math.sin((h - 7) / 17 * Math.PI)) + (h === 21 ? nn * .09 : 0));
        m.q_x = R(nn * .7); m.q_o = R(nn * .3); m.q_t = R(nn * .34); m.q_l = R(nn * .08); m.q_b = R(nn * .12); m.sa_avviso = R(D.ia * .16); m.sd_avviso = R(D.ia * 0.035); m.sa_podio = R(D.ia * .21); m.sd_podio = R(D.ia * 0.043); m.sa_classifica = R(D.ia * .04); m.sd_classifica = R(D.ia * 0.011); m.sa_profilo = R(D.ia * .05); m.sd_profilo = R(D.ia * 0.020);
        if (d === 0) { var hOra = +new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", hour: "2-digit", hour12: false }).format(new Date()) % 24; for (h = 0; h < 24; h++) { var ch = ("0" + h).slice(-2); if (h > hOra) delete m["h_" + ch]; else m["mh_" + ch] = R(m["h_" + ch] * 9); } }
      }
      D.g = { astafanta_o_s: 60, astafanta_o_c: 52, astafanta_o_f: 47, astafanta_o_n: 9, astafanta_t_s: 64, astafanta_t_c: 58, astafanta_t_f: 39, astafanta_t_n: 21, astafanta_b_c: 12, astafanta_b_f: 8, astafanta_b_n: 9, quiz_o_s: 36, quiz_o_c: 31, quiz_o_f: 28, quiz_o_n: 6, quiz_b_c: 12, quiz_b_f: 9, quiz_b_n: 10,
        ruota_o_s: 30, ruota_o_c: 27, ruota_o_f: 15, ruota_o_n: 5, ruota_b_c: 9, ruota_b_f: 3, ruota_b_n: 3, ruota_o_m1: 25, ruota_o_m2: 22, ruota_o_m3: 18, ruota_o_m4: 16, ruota_b_m1: 7, ruota_b_m2: 5, timeline_o_s: 23, timeline_o_c: 20, timeline_o_f: 16, timeline_o_n: 4, timeline_l_c: 7, timeline_l_f: 5, timeline_l_n: 6, impostore_l_c: 9, impostore_l_f: 8, impostore_l_n: 11, tris_o_s: 2,
        prezzo_o_s: 14, prezzo_o_c: 12, prezzo_o_f: 6, prezzo_o_n: 2, prezzo_b_c: 8, prezzo_b_f: 3, prezzo_b_n: 3, prezzo_o_m1: 11, prezzo_o_m2: 9, prezzo_b_m1: 5, prezzo_b_m2: 4, prezzo_o_ruota: 8, prezzo_b_ruota: 4, prezzo_o_vetrina: 7, prezzo_b_vetrina: 3,
        prezzo_o_pimirino: 8, prezzo_o_pfmirino: 7, prezzo_b_pimirino: 4, prezzo_b_pfmirino: 1, prezzo_o_piplinko: 9, prezzo_o_pfplinko: 9, prezzo_b_og1: 6, prezzo_b_og10: 2, prezzo_b_og2: 5, timeline_o_m1: 19, timeline_o_m2: 18, timeline_o_m5: 16, timeline_l_m1: 7, timeline_l_m10: 1 };
      Object.keys(D.g).forEach(function (x) { D.g[x] = R(D.g[x] * nn / 110); });
      l.push({ id: piu(oggi, -d) + "_0", dati: D });
    }
    return l;
  }
  async function apriPagina(nome) {
    var P = await W.apriTel(nome, { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } }); errori(P);
    await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000);
    return P;
  }
  function pieghe(P) { return [].slice.call(P.document.querySelectorAll("details.nu-box")); }
  function piega(P, id) { return P.document.querySelector('details.nu-box[data-id="' + id + '"]'); }
  function apri1(P, id) { var d = piega(P, id); if (!d) no("manca la sezione «" + id + "»"); d.open = true; return d; }
  function largo(P, dove) {
    if (P.document.documentElement.scrollWidth > P.innerWidth + 1) { var chi = [].filter.call(P.document.querySelectorAll(".np *"), function (e) { return e.getBoundingClientRect().right > P.innerWidth + 1; }).slice(0, 3).map(function (e) { return e.tagName + "." + (e.getAttribute("class") || "") + " «" + e.textContent.slice(0, 40) + "»"; }); no(dove + ": la pagina va fuori di lato (" + P.document.documentElement.scrollWidth + " su " + P.innerWidth + "): " + chi.join(" | ")); }
    [].forEach.call(P.document.querySelectorAll(".np table, .np .np-n, .np .nu-b, .np .nu-set-q > div, .np svg, .np .np-tav > div, .np .np-pista > small"), function (e) { var r = e.getBoundingClientRect(), b = e.closest(".nu-box, .np-box, .np-sei").getBoundingClientRect(); if (r.width && r.right > b.right + 1) no(dove + ": esce dal riquadro: «" + e.textContent.slice(0, 60) + "»"); });
  }

  function q(P, sel) { return P.document.querySelector(sel); }
  function boxDi(P, tit) { return [].filter.call(P.document.querySelectorAll(".np-box"), function (x) { var h = x.querySelector("h2"); return h && h.textContent.indexOf(tit) >= 0; })[0]; }
  function numeroDi(P, nome) { var n = [].filter.call(P.document.querySelectorAll(".np-n"), function (x) { return x.querySelector("span").textContent === nome; })[0]; return n ? n.querySelector("b").textContent : null; }
  // chi c'è adesso, finto: 23 telefoni
  function adessoFinto() {
    var l = [], g = function (n, o) { for (var i = 0; i < n; i++) l.push(o); };
    g(2, { s: "gioco", g: "astafanta", m: "t", v: "aa" }); g(3, { s: "gioco", g: "astafanta", m: "t", v: "bb" }); g(1, { s: "gioco", g: "astafanta", m: "t", v: "cc" }); g(1, { s: "cerca", g: "astafanta", m: "t" });
    g(4, { s: "gioco", g: "astafanta", m: "o" }); g(1, { s: "gioco", g: "timeline", m: "l" }); g(2, { s: "gioco", g: "quiz", m: "b" }); g(3, { s: "sala" }); g(6, { s: "app" });
    return l;
  }
  async function aspettaPagina(P) { if (!await W.aspetta(function () { return pieghe(P).length >= 8; }, 10000)) no("la pagina dei numeri non si riempie («" + T(P).slice(0, 120) + "»)"); }
  function giganti(P) { var gr = [].filter.call(P.document.querySelectorAll(".np .contenuto *"), function (e) { return parseFloat(P.getComputedStyle(e).fontSize) > 36 && !e.children.length && e.textContent.trim(); }); if (gr.length) no("scritte giganti: " + gr.map(function (e) { return e.textContent; }).join(" | ")); }
  // tutta la pagina in una foto: il telefono finto diventa alto quanto la pagina
  async function intera(P, nome, L, file) { W.misuraTel(nome, L, 900, 0); await W.dorme(500); W.misuraTel(nome, L, P.document.documentElement.scrollHeight + 4, 0); await W.dorme(500); await W.scatta(nome, file); }

  COPIONE.aggiungi("nu8", { nome: "La pagina a parte dei numeri: adesso, oggi, periodi, conti giusti, telefono e computer", fai: async function () {
    azzera(); W.__NU.adessoSu = true; W.__NU.adessoFinti = adessoFinto(); W.__NU.tavoli = [{ n: 1, p: 4, via: 0 }];
    var P = await apriPagina("Padrone8"), oggi = P.SGNumeri.giorno(), c = P.SGCuore.cifre;
    if (P.SGCuore.numeriPagina) no("la pagina dei numeri si scarica anche prima di aprirla");
    var F = W.__NU.finti = datiFinti(oggi, 40, 40), D = function (i) { return F[i].dati; };
    P.SGCuore.schermataNumeri(function () { P.__tornato = 1; }); await aspettaPagina(P);
    W.misuraTel("Padrone8", 360, 740, 0); await W.dorme(600);
    // ADESSO
    var ad = q(P, ".np-adesso"); if (numeroDi(P, "Telefoni dentro l'app") !== "23" || numeroDi(P, "Giocano") !== "13" || numeroDi(P, "Trova la partita") !== "7" || numeroDi(P, "In saletta") !== "3") no("adesso: " + ad.textContent.slice(0, 400));
    if (ad.querySelectorAll(".np-tav > div").length !== 4) no("i tavoli sono " + ad.querySelectorAll(".np-tav > div").length + " invece di 4");
    ["3 persone vere", "1 persona vera", "cerca gente", "in partita", "almeno 2 persone vere"].forEach(function (x) { if (ad.textContent.indexOf(x) < 0) no("in «Adesso» manca «" + x + "»"); });
    // si aggiorna da solo (10 secondi), senza rifare il resto
    var sotto = q(P, ".np-sei"); W.__NU.adessoFinti = adessoFinto().slice(0, 10);
    if (!await W.aspetta(function () { return numeroDi(P, "Telefoni dentro l'app") === "10"; }, 15000)) no("«Adesso» non si aggiorna da solo"); if (q(P, ".np-sei") !== sotto) no("aggiornando «Adesso» si è rifatto anche il resto"); W.__NU.adessoFinti = adessoFinto();
    // OGGI: i conti rifatti a mano
    if (numeroDi(P, "Persone") !== c(D(0).a) || numeroDi(P, "Telefoni nuovi") !== c(D(0).ia) || numeroDi(P, "Chi torna") !== c(D(0).a - D(0).ia)) no("oggi: " + q(P, ".np-sei").textContent.slice(0, 300));
    if (q(P, ".np-sei .nu-cfr")) no("oggi ha la freccia del confronto (la giornata non è finita)"); if (!/Ieri in tutto/.test(q(P, ".np-sei").textContent)) no("oggi non dice ieri");
    var com = 0, fin = 0; Object.keys(D(0).g).forEach(function (x) { if (/_c$/.test(x)) com += D(0).g[x]; if (/_[olbt]_n$/.test(x)) fin += D(0).g[x]; });
    if (numeroDi(P, "Cominciano una partita") !== c(com) || numeroDi(P, "Partite finite") !== c(fin)) no("partite: " + numeroDi(P, "Cominciano una partita") + " / " + numeroDi(P, "Partite finite") + " invece di " + com + " / " + fin);
    // ogni numero ha la sua spiegazione
    [].forEach.call(P.document.querySelectorAll(".np-n"), function (x) { var t = x.querySelector("small"); if (!t || t.textContent.length < 12) no("senza spiegazione: «" + x.textContent + "»"); });
    [].forEach.call(P.document.querySelectorAll(".np-box > h2"), function (x) { var t = x.nextElementSibling; if (!x.closest(".np-adesso") && !(t && t.classList.contains("np-sp"))) no("il riquadro «" + x.textContent + "» non spiega cosa conta"); });
    // profili e traguardi
    var pr = boxDi(P, "Profili salvati").textContent; if (pr.indexOf(c(D(0).m.f)) < 0 || pr.indexOf("su " + c(D(0).ia) + " telefoni nuovi") < 0) no("profili: " + pr.slice(0, 200));
    ["Dall'avviso quando rientrano", "Dal podio", "Dalla Classifica", "Dalla pagina Profilo", "traguardo 12%"].forEach(function (x) { if (pr.indexOf(x) < 0) no("nei profili manca «" + x + "»"); });
    var r1 = 0, ia = 0; for (var i = 2; i < 9; i++) { r1 += D(i).r1; ia += D(i).ia; }
    var to = boxDi(P, "Chi torna il giorno dopo").textContent; if (to.indexOf(c(r1) + " tornati su " + c(ia)) < 0 || !/traguardo 19–22%/.test(to)) no("chi torna: " + to.slice(0, 260));
    if (!/Mini Asta/.test(boxDi(P, "I giochi più giocati").querySelector(".nu-b").textContent)) no("il primo gioco non è la Mini Asta");
    // le ore: si tocca e si legge
    var ore = P.document.querySelectorAll(".np-ore button"); ore[8].click(); if (!/^Dalle 8 alle 9/.test(boxDi(P, "Oggi, ora per ora").querySelector(".nu-letto").textContent)) no("toccando un'ora non si legge");
    // 7 giorni
    q(P, '.np-per button[data-p="7"]').click(); await W.dorme(200); var a7 = 0; for (i = 1; i <= 7; i++) a7 += D(i).a;
    if (numeroDi(P, "Persone") !== c(a7)) no("7 giorni: " + numeroDi(P, "Persone") + " invece di " + c(a7)); if (!q(P, ".np-sei .nu-cfr")) no("7 giorni senza confronto");
    pieghe(P).forEach(function (d) { d.open = true; }); await W.dorme(500);
    var t = q(P, ".np").textContent; if (/NaN|undefined|Infinity/.test(t)) no("c'è un conto rotto: «" + /.{0,30}(NaN|undefined|Infinity).{0,20}/.exec(t)[0] + "»");
    largo(P, "360"); giganti(P);
    W.misuraTel("Padrone8", 412, 915, 0); await W.dorme(500); largo(P, "412");
    W.misuraTel("Padrone8", 1366, 768, 0); await W.dorme(700); largo(P, "1366"); giganti(P); if (q(P, ".np-due").getBoundingClientRect().width < 1000) no("sul computer la pagina non è larga: " + q(P, ".np-due").getBoundingClientRect().width);
    // indietro
    q(P, ".testa button[aria-label='Indietro']").click(); if (!P.__tornato) no("‹ non torna indietro"); if (P.sessionStorage.getItem("sg-numeri-pag")) no("resta segnata aperta");
    // le foto (solo con foto.js): accesa e spenta, telefono e computer
    var Q = P, chi = "Padrone8";
    for (var giro = 0; giro < 2; giro++) {
      if (giro) { W.__NU.adessoSu = false; W.__NU.adessoFinti = null; Q = await apriPagina(chi = "Padrone8b"); }
      Q.SGCuore.schermataNumeri(function () {}); await aspettaPagina(Q); await W.dorme(500);
      var nome = giro ? "adesso-spento" : "adesso-acceso";
      if (giro && !/non è ancora acceso/.test(q(Q, ".np-adesso").textContent)) no("spento, non lo dice"); if (giro && Q.__numeriProva.adesso) no("spento, ma i segnali ci sono");
      W.misuraTel(chi, 412, 915, 0); await W.dorme(500); await W.scatta(chi, "telefono-" + nome + "-in-alto"); await intera(Q, chi, 412, "telefono-" + nome + "-intera");
      W.misuraTel(chi, 1366, 768, 0); await W.dorme(600); await W.scatta(chi, "computer-" + nome + "-in-alto"); await intera(Q, chi, 1366, "computer-" + nome + "-intera");
      if (!giro) { q(Q, '.np-per button[data-p="7"]').click(); await intera(Q, chi, 1366, "computer-7-giorni"); pieghe(Q).forEach(function (d) { d.open = true; }); await W.dorme(300); await intera(Q, chi, 412, "telefono-7-giorni-tutto-aperto"); }
      if (errori(Q).length) no("errori: " + errori(Q).join(" | "));
    }
    azzera();
    return "23 dentro, 13 giocano, 7 in Trova la partita; oggi e 7 giorni giusti; 360, 412 e 1366";
  } });

  COPIONE.aggiungi("nu14", { nome: "Fin dove arrivano nelle partite: Ruota, Prezzo (giri e giochi a premi), Linea del Tempo", fai: async function () {
    azzera(); var P = await apriPagina("Padrone14"), oggi = P.SGNumeri.giorno(), F = W.__NU.finti = datiFinti(oggi, 12, 12), g = F[1].dati.g, c = P.SGCuore.cifre;
    P.SGCuore.schermataNumeri(function () {}); await aspettaPagina(P); q(P, '.np-per button[data-p="ieri"]').click(); await W.dorme(200);
    var d = apri1(P, "findove"), t = d.textContent; await W.dorme(200);
    function riga(nome) { var r = [].filter.call(d.querySelectorAll("tr"), function (x) { return x.firstChild.textContent === nome; }); if (!r.length) no("manca la riga «" + nome + "» («" + t.slice(0, 500) + "»)"); return r[0].textContent.slice(nome.length); }
    function vale(nome, n) { if (riga(nome).indexOf(c(n)) !== 0) no("«" + nome + "» dice " + riga(nome) + " invece di " + n); }
    vale("Finiscono la manche 1", g.ruota_o_m1 + g.ruota_b_m1); vale("Finiscono la manche 4", g.ruota_o_m4); vale("Finiscono il giro 2", g.prezzo_o_m2 + g.prezzo_b_m2); vale("Arrivano alla Vetrina finale", g.prezzo_o_vetrina + g.prezzo_b_vetrina);
    vale("Oggetto 10", g.prezzo_b_og10); vale("Giocano la carta 1", g.timeline_o_m1 + g.timeline_l_m1); vale("Giocano la carta 10 o più in là", g.timeline_l_m10);
    var mi = g.prezzo_o_pimirino + g.prezzo_b_pimirino, vi = mi - g.prezzo_o_pfmirino - g.prezzo_b_pfmirino; if (riga("Il Mirino") !== c(mi) + c(vi)) no("Il Mirino: " + riga("Il Mirino") + " invece di " + mi + " e " + vi);
    if (t.indexOf("Il Mirino") > t.indexOf("La Cascata")) no("il gioco dove si fermano di più non è il primo"); if (t.indexOf("Oggetto 2") > t.indexOf("Oggetto 10")) no("gli oggetti non sono in fila");
    if (/La Spesa|manche 5|NaN|undefined/.test(t)) no("righe che non dovevano esserci: " + t.slice(0, 600));
    // i numeri di sempre non cambiano: chi comincia non somma i punti nuovi
    var com = 0; Object.keys(g).forEach(function (x) { if (/_c$/.test(x)) com += g[x]; }); if (numeroDi(P, "Cominciano una partita") !== c(com)) no("cominciano: " + numeroDi(P, "Cominciano una partita") + " invece di " + com);
    W.misuraTel("Padrone14", 360, 740, 0); await W.dorme(500); largo(P, "360"); await intera(P, "Padrone14", 412, "telefono-fin-dove"); W.misuraTel("Padrone14", 1366, 768, 0); await W.dorme(500); largo(P, "1366"); await intera(P, "Padrone14", 1366, "computer-fin-dove");
    if (errori(P).length) no("errori: " + errori(P).join(" | ")); azzera(); return "righe giuste, in ordine, a 360 e 1366";
  } });
  // nu18 (29 dic 2026): le frasi sotto i numeri dicono quello che si conta, a cavallo del primo giorno dell'imbuto; 360x640 e 412x915
  COPIONE.aggiungi("nu18", { nome: "Le frasi della pagina Numeri: chi ha letto solo una pagina, prima e dopo il primo giorno dell'imbuto", fai: async function () {
    azzera(); var P = await apriPagina("Padrone18"), oggi = P.SGNumeri.giorno(), F = W.__NU.finti = datiFinti(oggi, 40, 4), c = P.SGCuore.cifre;
    P.__numeriProva.dal = F[3].id.split("_")[0];   // (l'imbuto parte 3 giorni fa: «7 giorni» sta a cavallo)
    var aperti = function (d) { return Object.keys(d.m).reduce(function (t, x) { return t + (/^i_.._a$/.test(x) ? d.m[x] : 0); }, 0); }, dopo = 0, prima = 0;
    for (var i = 1; i <= 7; i++) if (i <= 3) dopo += F[i].dati.n - aperti(F[i].dati); else prima += F[i].dati.n - F[i].dati.ia;
    P.SGCuore.schermataNumeri(function () {}); await aspettaPagina(P);
    var o = F[0].dati, t = boxDi(P, "Da dove arrivano").textContent, so = o.n - aperti(o);
    if (t.indexOf("In più " + c(so) + " hanno letto solo una di quelle pagine, senza aprire l'app: non sono contati nelle barre.") < 0 || /Attenzione/.test(t)) no("oggi: " + t.slice(-500));
    q(P, '.np-per button[data-p="7"]').click(); await W.dorme(200); t = boxDi(P, "Da dove arrivano").textContent;
    if (t.indexOf("In più " + c(dopo) + " hanno") < 0 || t.indexOf("(qui sono " + c(prima) + ")") < 0) no("7 giorni, attesi " + dopo + " e " + prima + ": " + t.slice(-600));
    // le barre: quello che dice la frase (prima ci sono dentro, dopo no)
    var att = 0; for (i = 1; i <= 7; i++) att += i <= 3 ? F[i].dati.m.i_gg_a : F[i].dati.f.gp_mini_asta;
    var gg = [].filter.call(boxDi(P, "Da dove arrivano").querySelectorAll(".nu-b"), function (x) { return /^Google e simili/.test(x.textContent); })[0]; if (gg.querySelector("b").textContent !== c(att)) no("Google e simili " + gg.querySelector("b").textContent + " invece di " + att);
    pieghe(P).forEach(function (d) { d.open = true; }); await W.dorme(500);
    var x = q(P, ".np").textContent; ["prima della giornata", "per ogni modo", "Tra i nuovi, ", "tra i nuovi c'è anche chi ha letto solo", "Aste arrivate alla fine", "Le nostre pagine fatte per Google", "Telefono o tablet", "presenze"].forEach(function (y) { if (x.indexOf(y) < 0) no("manca «" + y + "»"); });
    if (/trovata su Google|Usciti a metà|NaN|undefined/.test(x)) no("c'è ancora una frase vecchia o un conto rotto");
    var mis = [[360, 640], [412, 915]];
    for (i = 0; i < 2; i++) {
      W.misuraTel("Padrone18", mis[i][0], mis[i][1], 0); await W.dorme(600); largo(P, mis[i].join("x")); giganti(P);
      [].forEach.call(P.document.querySelectorAll(".np p, .np small, .np td, .np th, .np .nu-ria, .np .nu-tit"), function (e) { var r = e.getBoundingClientRect(); if (r.width && (r.right > P.innerWidth - 6 || r.left < 6 || e.scrollWidth > e.clientWidth + 1 && P.getComputedStyle(e).display !== "inline")) no(mis[i].join("x") + ": frase tagliata «" + e.textContent.slice(0, 70) + "»"); });
      await W.scatta("Padrone18", "frasi-" + mis[i][0] + "-in-alto"); await intera(P, "Padrone18", mis[i][0], "frasi-" + mis[i][0] + "-intera");
    }
    if (errori(P).length) no("errori: " + errori(P).join(" | ")); azzera(); return "oggi " + so + " solo lette; 7 giorni " + dopo + " fuori e " + prima + " dentro; frasi intere a 360x640 e 412x915";
  } });
  // i punti di una partita vera: si gioca con le prove del Prezzo (prezzo/base.js), poi si guarda cosa ha contato ogni telefono
  function puntiPrezzo(tel, m) { var t = tutti(tel), o = {}; Object.keys(t).forEach(function (x) { var r = new RegExp("^g\\.prezzo_" + m + "_(.+)$").exec(x); if (r) o[r[1]] = t[x]; }); return o; }
  async function giocata(prova, nomi, m) { azzera(); if (!COPIONE.scenari[prova]) no("manca prezzo/base.js"); await COPIONE.scenari[prova].fai(); var o = {}; for (var i = 0; i < nomi.length; i++) { await svuota(W.finestra(nomi[i])); o[nomi[i]] = puntiPrezzo(nomi[i], m); } return o; }
  function tvGiusta(chi, o) {
    attesi(chi, o, { c: 1, f: 1, m1: 1, m2: 1, m3: 0, ruota: 1, vetrina: 1 });
    var pi = Object.keys(o).filter(function (x) { return /^pi/.test(x); }), pf = Object.keys(o).filter(function (x) { return /^pf/.test(x); });
    if (pi.length !== 2 || pf.length !== 2 || pi.some(function (x) { return !o["pf" + x.slice(2)] || o[x] !== 1; })) no(chi + ": i giochi a premi " + JSON.stringify(o));
  }
  COPIONE.aggiungi("nu15", { nome: "Prezzo col Bot (come in TV, veloce): 2 giri, 2 giochi a premi, Ruota e Vetrina, una volta sola", fai: async function () { var o = await giocata("pz2", ["Paky"], "b"); tvGiusta("Paky", o.Paky); return JSON.stringify(o); } });
  COPIONE.aggiungi("nu16", { nome: "Prezzo col Bot a soli oggetti: contati gli oggetti, niente giri né premi", fai: async function () {
    var o = (await giocata("pz3", ["Paky"], "b")).Paky; attesi("Paky", o, { c: 1, f: 1, og1: 1, og3: 1, og6: 1, og7: 0, m1: 0, ruota: 0 }); return JSON.stringify(o);
  } });
  COPIONE.aggiungi("nu17", { nome: "Prezzo online in 3, uno ricarica: ognuno conta i suoi punti una volta sola", fai: async function () { var o = await giocata("pz5", ["Paky", "Luca", "Sara"], "o"); ["Paky", "Luca", "Sara"].forEach(function (n) { tvGiusta(n, o[n]); }); return JSON.stringify(o); } });

  COPIONE.aggiungi("nu12", { nome: "🟢 Adesso: i biglietti di un telefono (app → cerca → gioca → via), IL PAPPONE mai, spento niente", fai: async function () {
    azzera(); W.__NU.adessoSu = true;
    var prima = W.preparaFinestra; W.preparaFinestra = function (w, nome, opz) { prima(w, nome, opz); w.__trovaProva = 1; };
    var P, Z; try { P = await W.apriTel("Ade12", { x: 0, profilo: false, hash: "trova" }); } finally { W.preparaFinestra = prima; }
    errori(P);
    if (!await W.aspetta(function () { return q(P, ".bp-gioca"); }, 10000)) no("non si apre «Come ti chiami?»");
    W.clicca(P, /Gioca/, ".bp-gioca");
    var S = function () { return W.__NU.segnali.filter(function (x) { return x.tel === "Ade12"; }); }, ult = function () { var l = S(); return l.length ? l[l.length - 1] : { d: {} }; };
    if (!await W.aspetta(function () { return S().length; }, 15000)) no("nessun biglietto");
    if (S()[0].m !== "PUT" || S()[0].d.s !== "app" || !/^[a-z0-9]{16}$/.test(S()[0].id)) no("il primo biglietto: " + JSON.stringify(S()[0]));
    var b = await W.aspetta(function () { return [].filter.call(P.document.querySelectorAll(".modo-grande"), function (x) { return /Trova la partita/.test(x.textContent); })[0]; }, 15000); if (!b) no("manca «Trova la partita»"); b.click(); await W.scegliAnno(P);
    if (!await W.aspetta(function () { return ult().d && ult().d.s === "cerca"; }, 15000)) no("cercando: " + JSON.stringify(ult()));
    // la pagina di IL PAPPONE vede il tavolo vero sulla bacheca, con una persona
    Z = await apriPagina("Padrone12"); W.__NU.finti = datiFinti(Z.SGNumeri.giorno(), 3, 3); Z.SGCuore.schermataNumeri(function () {}); await aspettaPagina(Z);
    if (!await W.aspetta(function () { return /1 persona veracerca gente/.test(q(Z, ".np-adesso").textContent); }, 20000)) no("il tavolo che cerca gente non si vede: " + q(Z, ".np-adesso").textContent.slice(-420));
    // 📅 (28 dic 2026) anche i tavoli della stagione 2018-19, con l'anno accanto
    var B18 = P.SGNet.bacheca("astafanta-2018-19", {}, { io: "prova2018x" }), n18 = 0, iv18 = setInterval(function () { B18.scrivi({ t: "coda", n: 2, p: 4, k: ++n18 }); }, 1000), v18 = await W.aspetta(function () { return /2 persone verecerca gente · 2018-19/.test(q(Z, ".np-adesso").textContent); }, 15000);
    clearInterval(iv18); B18.chiudi(true); if (!v18) no("il tavolo del 2018-19 non si vede: " + q(Z, ".np-adesso").textContent.slice(-420));
    if (!await W.aspetta(function () { return ult().d && ult().d.s === "gioco"; }, 60000)) no("la partita è cominciata ma il biglietto dice " + JSON.stringify(ult()));
    var g = ult().d; if (g.g !== "astafanta" || g.m !== "t" || !/^[a-z0-9]{1,6}$/.test(g.v || "")) no("in gioco: " + JSON.stringify(g));
    if (Object.keys(g).some(function (x) { return ["s", "g", "m", "v"].indexOf(x) < 0; })) no("il biglietto dice troppo: " + JSON.stringify(g));
    if (!await W.aspetta(function () { return numeroDi(Z, "Telefoni dentro l'app") === "1" && numeroDi(Z, "Trova la partita") === "1" && /1 persona verain partita/.test(q(Z, ".np-adesso").textContent); }, 20000)) no("la pagina non vede chi gioca: " + q(Z, ".np-adesso").textContent.slice(0, 500));
    if (W.__NU.segnali.some(function (x) { return x.tel === "Padrone12"; })) no("IL PAPPONE ha lasciato un biglietto");
    var n = S().length; await W.dorme(7000); if (S().length > n + 1) no("troppi biglietti: " + (S().length - n) + " in 7 secondi");
    P.dispatchEvent(new P.Event("pagehide")); if (ult().m !== "DELETE" || Object.keys(W.__NU.biglietti).length) no("andando via il biglietto resta: " + JSON.stringify(ult()));
    // le righe che mancano
    var e = new Error("adesso 401"); e.negata = true; W.__NU.adessoErr = e;
    if (!await W.aspetta(function () { return /mancano le righe nuove/.test(q(Z, ".np-adesso").textContent); }, 15000)) no("senza la regola non lo dice"); W.__NU.adessoErr = null;
    if (!await W.aspetta(function () { return numeroDi(Z, "Telefoni dentro l'app") != null; }, 15000)) no("quando le righe arrivano non si accende da sola");
    var seg = S().map(function (x) { return x.m + " " + (x.d ? x.d.s : ""); }).join(", ");
    // spento: nessun biglietto
    azzera(); var Y = await W.apriTel("Spe12", { x: 0, profilo: false }); await W.dorme(6000); W.clicca(Y, /Gioca/, ".bp-gioca"); await W.dorme(4000); if (W.__NU.segnali.length) no("spento, ma parte: " + JSON.stringify(W.__NU.segnali[0]));
    if (errori(P).length || errori(Z).length) no("errori: " + errori(P).concat(errori(Z)).join(" | "));
    return seg;
  } });

  COPIONE.aggiungi("nu13", { nome: "revelhouse.it/#numeri apre la pagina da sola a IL PAPPONE, ricaricando resta; agli altri niente", fai: async function () {
    azzera();
    var P = await W.apriTel("Padrone13", { x: 0, hash: "numeri", profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } }); errori(P);
    W.__NU.finti = datiFinti(P.SGNumeri.giorno(), 5, 5); await aspettaPagina(P);
    P = await W.ricarica("Padrone13"); errori(P); await aspettaPagina(P);
    q(P, ".testa button[aria-label='Indietro']").click(); if (!await W.aspetta(function () { return q(P, ".home"); }, 5000)) no("‹ non porta alla home");
    var G = await W.apriTel("Giulia13", { x: 0, hash: "numeri" }); errori(G); await W.aspetta(function () { return q(G, ".home"); }, 10000); await W.dorme(2500); if (q(G, ".np") || !q(G, ".home")) no("un'altra persona vede la pagina");
    if (errori(P).length || errori(G).length) no("errori: " + errori(P).concat(errori(G)).join(" | "));
    azzera(); return "si apre, resta dopo la ricarica, ‹ va in home; Giulia vede la home";
  } });

  // 🗂 (31 dic 2026) il piano dei video: la voce nel Profilo e revelhouse.it/#piano, solo per IL PAPPONE (la pagina vera non si apre mai: __pianoVai)
  COPIONE.aggiungi("nu14", { nome: "«Piano dei video»: la voce e #piano solo a IL PAPPONE; a un altro profilo e all'ospite niente", fai: async function () {
    azzera(); var andati = {}, chi = [];
    function apri(nome, o) { o.hash = "piano"; o.x = 0; o.prima = function (w) { w.__pianoVai = function (u) { andati[nome] = u; }; }; return W.apriTel(nome, o); }
    var P = await apri("Padrone14", { profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } }); errori(P);
    if (!await W.aspetta(function () { return andati.Padrone14; }, 12000)) no("#piano non porta IL PAPPONE alla sua pagina");
    P.SGCuore.schermataAccesso(); var v = await W.aspetta(function () { return q(P, ".st-piano"); }, 6000); if (!v) no("nel Profilo di IL PAPPONE manca «Piano dei video»");
    if (v.previousElementSibling !== q(P, ".st-numeri")) no("la voce non sta subito sotto «Numeri»");
    if (v.href !== andati.Padrone14 || v.target !== "_blank" || !/noopener/.test(v.rel) || !/Piano dei video/.test(v.textContent)) no("la voce è sbagliata: " + v.outerHTML.slice(0, 200));
    v.scrollIntoView({ block: "center" }); await W.dorme(400); if (W.scatta) await W.scatta("Padrone14", "piano-profilo");
    var url = v.href, s1 = P.getComputedStyle(v), s2 = P.getComputedStyle(q(P, ".st-numeri"));
    ["width", "paddingTop", "fontSize", "color", "textDecorationLine", "backgroundColor"].forEach(function (k) { if (s1[k] !== s2[k]) no("la voce non è uguale a «Numeri»: " + k + " " + s1[k] + " / " + s2[k]); });
    var altri = [["Giulia14", {}], ["Ospite14", { profilo: false }]];
    for (var i = 0; i < altri.length; i++) { var n = altri[i][0], G = await apri(n, altri[i][1]); errori(G);
      if (n === "Ospite14") { if (!await W.aspetta(function () { return q(G, ".bp-gioca"); }, 12000)) no("l'ospite non vede «Come ti chiami?»"); W.clicca(G, /Gioca/, ".bp-gioca"); }
      if (!await W.aspetta(function () { return q(G, ".home"); }, 12000)) no(n + " non vede la prima schermata"); await W.dorme(2500);
      if (n === "Ospite14" && !(G.SGCuore.profiloAttivo() || {}).ospite) no("la prova dell'ospite non è da ospite");
      if (andati[n]) no(n + " viene portato alla pagina del piano");
      G.SGCuore.schermataAccesso(); await W.dorme(1500); if (!q(G, ".st-tasto, .st-salva-ospite")) no(n + ": il Profilo non si apre");
      if (q(G, ".st-piano, .st-numeri") || G.document.documentElement.innerHTML.indexOf(url) >= 0 || /Piano dei video/.test(T(G))) no(n + " vede il piano dei video");
      if (errori(G).length) no("errori: " + errori(G).join(" | ")); chi.push(n); }
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    azzera(); return "IL PAPPONE: voce e #piano; " + chi.join(" e ") + ": niente";
  } });

  COPIONE.aggiungi("nu9", { nome: "L'imbuto: da TikTok, ospite, partita finita, profilo salvato, tornato il giorno dopo", fai: async function () {
    azzera(); spiaTavolo();
    var P = await W.apriTel("Tik9", { x: 0, profilo: false, cerca: "da=tiktok", hash: "gioco=scopa&modo=bot" }); errori(P);
    if (!await W.aspetta(function () { return P.document.querySelector(".bp-gioca"); }, 10000)) no("non si apre «Come ti chiami?»");
    await svuota(P); var g1 = giornoDi(P);
    attesi("arrivato", tutti("Tik9"), { n: 1, "f.da_tiktok": 1, "m.i_tk_a": 1, "m.i_tk_c": 0, "m.da_tk": 1 });
    var t = tutti("Tik9"), ore = Object.keys(t).filter(function (x) { return /^m\.h_\d\d$/.test(x); });
    if (ore.length !== 1) no("l'ora dell'apertura: " + ore.join(",")); if ((t["m.d_t"] || 0) + (t["m.d_c"] || 0) !== 1) no("telefono o computer: " + JSON.stringify(t));
    W.clicca(P, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return P.__tav; }, 15000)) no("la Scopa col Bot non parte");
    var nome = P.SGCuore.profiloAttivo().nome, cl = [{ nome: nome, pos: 1, punti: 11 }, { nome: "Bot", pos: 2, punti: 4, bot: true }];
    await svuota(P); attesi("cominciata", tutti("Tik9"), { "m.i_tk_c": 1, "m.i_tk_f": 0, "m.q_b": 1, "m.q_x": 1 });
    P.__tav.risultato(cl); await W.dorme(200); P.__tav.fine(cl); await svuota(P);
    attesi("finita", tutti("Tik9"), { "m.i_tk_c": 1, "m.i_tk_f": 1, "m.i_tk_p": 0, "m.q_b": 1 });
    // salva dal Profilo
    P.SGCuore.tornaHome(); await W.aspetta(function () { return P.document.querySelector(".home"); }, 5000);
    P.SGCuore.schermataAccesso(); if (!await W.aspetta(function () { return P.document.querySelector(".st-salva-ospite"); }, 5000)) no("il Profilo dell'ospite non ha «Salva»");
    P.document.querySelector(".st-salva-ospite").click();
    var pwd = await W.aspetta(function () { return P.document.querySelector(".bp-salva-ospite input[type=password]"); }, 5000), cn = P.document.querySelector(".bp-salva-ospite input[name=username]");
    [[cn, "Tik Nove"], [pwd, "segreto9"]].forEach(function (x) { x[0].value = x[1]; x[0].dispatchEvent(new P.Event("input", { bubbles: true })); });
    W.clicca(P, /Salva il profilo/, ".bp-salva-ospite .btn-primario");
    if (!await W.aspetta(function () { return P.__fp && P.document.querySelector(".tessera, .omino-profilo"); }, 8000)) no("il profilo non si salva");
    await svuota(P);
    attesi("salvato", tutti("Tik9"), { "m.i_tk_p": 1, "m.i_tk_e": 0, "m.ip_a": 1, "m.sa_profilo": 1, "m.sd_profilo": 1, "m.f": 1, "m.s": 1 });
    // il giorno dopo
    W.spostaOrologio("Tik9", 864e5); P = await W.ricarica("Tik9");
    await W.aspetta(function () { return P.document.querySelector(".tessera, .modo-grande"); }, 10000); await svuota(P);
    var T9 = totali("Tik9"), g2 = giornoDi(P);
    attesi("tornato, sul giorno d'arrivo", T9[g1], { "m.i_tk_a": 1, "m.i_tk_c": 1, "m.i_tk_f": 1, "m.i_tk_p": 1, "m.i_tk_r1": 1, "m.i_tk_r7": 1, "m.ip_r1": 1, "m.ip_r7": 1 });
    if (Object.keys(T9[g2]).some(function (x) { return /^m\.i/.test(x); })) no("l'imbuto è finito sul giorno sbagliato: " + JSON.stringify(T9[g2]));
    attesi("il secondo giorno", T9[g2], { "m.da_tk": 1, a: 1, n: 0 });
    W.spostaOrologio("Tik9", 0);
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    // tutte le chiavi stanno in quelle che la regola di Firebase accetta
    var ok = ["n", "ia", "a", "ap", "r1", "r7", "r28", "e1", "eo", "m", "f", "g", "pg"], strane = Object.keys(tutti("Tik9")).filter(function (x) { return ok.indexOf(x.split(".")[0]) < 0 || x.split(".").length > 2 || !/^[a-z0-9_.]+$/.test(x); });
    if (strane.length) no("chiavi che la regola rifiuta: " + strane.join(", "));
    var invii = W.__NU.invii.filter(function (x) { return x.tel === "Tik9"; }).length;
    return JSON.stringify(T9[g1]) + " · " + invii + " invii (nelle prove ogni 0,4 s)";
  } });

  COPIONE.aggiungi("nu10", { nome: "«Trova la partita» ha il suo modo, comincia quando parte davvero; i minuti viaggiano con gli altri", fai: async function () {
    azzera();
    var prima = W.preparaFinestra; W.preparaFinestra = function (w, nome, opz) { prima(w, nome, opz); w.__trovaProva = 1; };
    var P; try { P = await W.apriTel("Tro10", { x: 0, profilo: false, cerca: "da=instagram", hash: "trova" }); } finally { W.preparaFinestra = prima; }
    errori(P);
    if (!await W.aspetta(function () { return P.document.querySelector(".bp-gioca"); }, 10000)) no("non si apre «Come ti chiami?»");
    W.clicca(P, /Gioca/, ".bp-gioca");
    var b = await W.aspetta(function () { return [].filter.call(P.document.querySelectorAll(".modo-grande"), function (x) { return /Trova la partita/.test(x.textContent); })[0]; }, 15000); if (!b) no("manca «Trova la partita»");
    b.click(); await W.scegliAnno(P);
    if (!await W.aspetta(function () { return (P.SGNumeri._ctx() || {}).m; }, 15000)) no("la ricerca non parte");
    if (P.SGNumeri._ctx().m !== "t") no("il modo è «" + P.SGNumeri._ctx().m + "» invece di «t»");
    await svuota(P); attesi("cerca", tutti("Tro10"), { "g.astafanta_t_s": 1, "g.astafanta_t_c": 0, "g.astafanta_l_c": 0, "m.i_ig_c": 0, "m.tp_cerca": 1 });
    if (!await W.aspetta(function () { var q = tutti("Tro10"); if (!q["g.astafanta_t_c"]) P.SGNumeri.manda(); return q["g.astafanta_t_c"]; }, 60000)) no("la partita trovata non è mai «cominciata»: " + JSON.stringify(tutti("Tro10")) + " «" + T(P).slice(0, 100) + "»");
    attesi("cominciata", tutti("Tro10"), { "g.astafanta_t_c": 1, "g.astafanta_t_f": 0, "m.i_ig_c": 1, "m.q_t": 1, "m.q_x": 1, "m.q_l": 0 });
    P.SGCuore.numeriFine("astafanta", null, [{ nome: P.SGCuore.profiloAttivo().nome, pos: 1 }], false); await svuota(P);
    attesi("finita", tutti("Tro10"), { "g.astafanta_t_f": 1, "g.astafanta_t_n": 1, "m.i_ig_f": 1, e1: 1, eo: 1 });
    // i minuti: tenuti da parte, mai un invio per loro soli finché sono meno di 5
    P.SGNumeri._minuti(3); var q0 = W.__NU.invii.length; await W.dorme(1500); if (W.__NU.invii.length !== q0) no("3 minuti hanno fatto partire un invio");
    P.SGNumeri.manda(true); await W.dorme(300); if (W.__NU.invii.length !== q0) no("con 3 minuti l'app in secondo piano ha mandato");
    P.SGNumeri._minuti(4); P.SGNumeri.manda(true); await W.dorme(500);
    if (tutti("Tro10")["m.min"] !== 7) no("i minuti: " + tutti("Tro10")["m.min"] + " invece di 7");
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return JSON.stringify(tutti("Tro10"));
  } });

  COPIONE.aggiungi("nu11", { nome: "Chi era arrivato prima resta fuori dall'imbuto; le provenienze; la pagina coi primi giorni", fai: async function () {
    azzera(); spiaTavolo();
    W.__NU.dal = "2099-01-01";
    var P = await W.apriTel("Pri11", { x: 0, cerca: "da=tiktok", hash: "gioco=scopa&modo=bot" }); W.__NU.dal = null;
    if (!await W.aspetta(function () { return P.__tav; }, 15000)) no("la Scopa col Bot non parte");
    P.__tav.risultato([{ nome: "Pri11", pos: 1, punti: 11 }, { nome: "Bot", pos: 2, punti: 4, bot: true }]); await svuota(P);
    var t = tutti("Pri11"); if (Object.keys(t).some(function (x) { return /^m\.i[p_]/.test(x); })) no("uno di prima è nell'imbuto: " + JSON.stringify(t));
    attesi("gli altri conti sì", t, { n: 1, e1: 1, "m.da_tk": 1, "m.q_b": 1 });
    var G = P.SGNumeri._gruppo, casi = { da_tiktok: "tk", sito_tiktok_com: "tk", app_tiktok: "tk", da_instagram: "ig", sito_l_instagram_com: "ig", app_instagram: "ig", sito_google_com: "gg", sito_google_it: "gg", sito_bing_com: "gg", gp_mini_asta: "gg", ga_scopa: "gg", sito_youtube_com: "yt", da_youtube: "yt", sito_youtu_be: "yt", diretto: "di", sala: "am", invito: "am", comp: "am", sito_facebook_com: "al", da_volantino: "al", "": "xx" };
    Object.keys(casi).forEach(function (x) { if (G(x) !== casi[x]) no("provenienza «" + x + "»: " + G(x) + " invece di " + casi[x]); });
    // la pagina coi primi giorni: 3 giorni in tutto, solo oggi coi conti nuovi; poi vuota del tutto
    var Q = await apriPagina("Padrone11"), oggi = Q.SGNumeri.giorno();
    for (var giro = 0; giro < 3; giro++) {
      W.__NU.finti = giro === 0 ? datiFinti(oggi, 3, 1) : giro === 1 ? datiFinti(oggi, 15, 0) : [];
      Q.__numeriProva.dal = giro === 0 ? oggi : "2099-01-01";
      Q.SGNumeri._scorda(); Q.SGCuore.schermataNumeri(function () {});
      if (!await W.aspetta(function () { return pieghe(Q).length >= 8; }, 8000)) no("giro " + giro + ": la pagina non si riempie («" + T(Q).slice(0, 120) + "»)");
      pieghe(Q).forEach(function (d) { d.open = true; }); await W.dorme(500);
      var x = Q.document.querySelector(".np").textContent;
      if (/NaN|undefined|Infinity/.test(x)) no("giro " + giro + ": conto rotto: «" + /.{0,40}(NaN|undefined|Infinity).{0,20}/.exec(x)[0] + "»");
      if (giro && !/Questi passi si contano per chi arriva dal/.test(x)) no("giro " + giro + ": non dice da quando parte l'imbuto");
      largo(Q, "giro " + giro);
      await W.scatta("Padrone11", "primi-giorni-" + giro);
    }
    if (errori(Q).length) no("errori: " + errori(Q).join(" | "));
    W.__NU.finti = null;
    return "fuori dall'imbuto chi c'era prima; " + Object.keys(casi).length + " provenienze; pagina coi primi giorni e vuota";
  } });
})();
