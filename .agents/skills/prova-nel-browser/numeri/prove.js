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
// nu8: la pagina «📊 Numeri» di IL PAPPONE coi dati finti (foto in D:/SG-numeri-prove con --foto).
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
  function azzera() { W.__NU.invii = []; W.__NU.giu = false; }
  if (!W.__prepNu && W.preparaFinestra) {
    W.__prepNu = W.preparaFinestra;
    W.preparaFinestra = function (w, nome, opz) {
      W.__prepNu(w, nome, opz);
      if (opz && opz.senzaNumeri) return;
      w.__numeriProva = { ogni: 400, ignora: IGNORA,
        manda: function (lotto, pezzo, fine) {
          if (W.__NU.giu) return Promise.reject(new Error("niente rete"));
          W.__NU.invii.push({ tel: nome, lotto: lotto, pezzo: pezzo, fine: fine });
          return true;
        },
        leggi: function () { return W.__NU.finti || []; } };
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

  COPIONE.aggiungi("nu8", { nome: "La pagina «📊 Numeri» di IL PAPPONE coi dati finti", fai: async function () {
    azzera();
    var oggi = null;
    var P = await W.apriTel("Padrone8", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } });
    await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000);
    oggi = P.SGNumeri.giorno();
    var piu = function (g, n) { var p = g.split("-"); var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]) + n * 864e5); return d.toISOString().slice(0, 10); };
    var finti = [];
    for (var d = 0; d < 40; d++) {
      var nn = Math.round(40 + 25 * Math.sin(d / 3) + (d % 7) * 4), sc = 1 + (d % 5) / 10;
      finti.push({ id: piu(oggi, -d) + "_0", dati: {
        n: Math.round(nn * sc), ia: Math.round(nn * sc * 0.82), a: Math.round(nn * 2.6 * sc), ap: Math.round(nn * 1.9 * sc),
        r1: d >= 1 ? Math.round(nn * sc * 0.31) : 0, r7: d >= 7 ? Math.round(nn * sc * 0.44) : 0, r28: d >= 28 ? Math.round(nn * sc * 0.52) : 0,
        e1: Math.round(nn * sc * 0.6), eo: Math.round(nn * sc * 0.34),
        m: { v: Math.round(nn * 0.8), f: Math.round(nn * 0.62), e: Math.round(nn * 0.05) },
        f: { gp_mini_asta: Math.round(nn * 0.35), invito: Math.round(nn * 0.2), sala: Math.round(nn * 0.14), diretto: Math.round(nn * 0.12), da_tiktok: Math.round(nn * 0.1), gp_linea_del_tempo: Math.round(nn * 0.05), sito_google_com: Math.round(nn * 0.04) },
        g: { astafanta_o_s: 60, astafanta_o_c: 52, astafanta_o_f: 47, astafanta_o_n: 9, quiz_o_s: 36, quiz_o_c: 31, quiz_o_f: 28, quiz_o_n: 6, quiz_b_c: 12, quiz_b_f: 9, quiz_b_n: 10,
          timeline_o_s: 23, timeline_o_c: 20, timeline_o_f: 16, timeline_o_n: 4, timeline_l_c: 7, timeline_l_f: 5, timeline_l_n: 6, prezzo_o_s: 21, prezzo_o_c: 18, prezzo_o_f: 15, prezzo_o_n: 4, scopa_b_c: 25, scopa_b_f: 19, scopa_b_n: 30, impostore_l_c: 9, impostore_l_f: 8, impostore_l_n: 11 },
        pg: { mini_asta: Math.round(nn * 0.6), linea_del_tempo: Math.round(nn * 0.2), prezzo: Math.round(nn * 0.15), tutti: Math.round(nn * 0.1) } } });
    }
    W.__NU.finti = finti;
    // dal profilo: il tasto «📊 Numeri»
    P.SGCuore.schermataNumeri(function () {});
    if (!await W.aspetta(function () { return P.document.querySelectorAll(".nu-box").length >= 5; }, 8000)) no("la pagina dei numeri non si riempie («" + T(P).slice(0, 120) + "»)");
    var testo = T(P);
    if (!/Nuovi arrivati/.test(testo) || !/Mini Asta/.test(testo)) no("mancano righe: «" + testo.slice(0, 200) + "»");
    if (P.document.documentElement.scrollWidth > P.innerWidth + 1) no("la pagina va fuori di lato");
    // le foto (solo con foto.js): a 412x915 le tre schede, poi la pagina intera di «Oggi»
    if (W.misuraTel) {
      W.misuraTel("Padrone8", 412, 915, 0); await W.dorme(600);
      if (P.document.documentElement.scrollWidth > P.innerWidth + 1) no("a 412 la pagina va fuori di lato");
      var schede = [].slice.call(P.document.querySelectorAll(".nu-scheda"));
      await W.scatta("Padrone8", "numeri-oggi");
      schede[1].click(); await W.dorme(300); await W.scatta("Padrone8", "numeri-7-giorni");
      schede[2].click(); await W.dorme(300); await W.scatta("Padrone8", "numeri-28-giorni");
      schede[0].click(); await W.dorme(300);
      var alta = Math.max(915, P.document.querySelector(".schermata").scrollHeight + 40, P.document.documentElement.scrollHeight);
      W.misuraTel("Padrone8", 412, alta, 0); await W.dorme(600); await W.scatta("Padrone8", "numeri-oggi-intera");
    }
    W.__NU.finti = null;
    return "ok: " + P.document.querySelectorAll(".nu-box").length + " riquadri";
  } });
})();
