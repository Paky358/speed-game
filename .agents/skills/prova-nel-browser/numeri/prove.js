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
// nu8: la pagina «📊 Numeri» di IL PAPPONE coi dati finti (foto in D:/SG-numeri-prove con --foto): i riquadri, l'imbuto, le sezioni.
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
  function azzera() { W.__NU.invii = []; W.__NU.giu = false; }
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

  // i dati finti: gg giorni fino a oggi, con l'imbuto per provenienza (dal giorno «nuoviDa» giorni fa)
  function datiFinti(oggi, gg, conNuovi) {
    var piu = function (g, n) { var p = g.split("-"); var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]) + n * 864e5); return d.toISOString().slice(0, 10); };
    var l = [], R = Math.round, Q = { tk: ["da_tiktok", .46, .5, .3, .05], gg: ["gp_mini_asta", .2, .4, .28, .09], am: ["invito", .16, .85, .74, .24], di: ["diretto", .1, .6, .45, .15], ig: ["da_instagram", .06, .55, .36, .08], yt: ["sito_youtube_com", .02, .5, .25, .1] };
    for (var d = 0; d < gg; d++) {
      var nn = R((60 + 25 * Math.sin(d / 3) + (d % 7) * 9) * (d === 0 ? .6 : 1) * 4), D = { n: 0, ia: 0, a: R(nn * 2.1), ap: R(nn * .5), r1: d >= 1 ? R(nn * .16) : 0, r7: d >= 7 ? R(nn * .24) : 0, r28: d >= 28 ? R(nn * .31) : 0, e1: R(nn * .33), eo: R(nn * .14), m: {}, f: {}, g: {}, pg: { mini_asta: R(nn * .2), linea_del_tempo: R(nn * .06) } };
      Object.keys(Q).forEach(function (g) {
        var q = Q[g], n = R(nn * q[1]); D.f[q[0]] = n; D.n += n; var a = R(n * (g === "gg" ? .55 : .93)); D.ia += a;
        if (d < conNuovi) { D.m["i_" + g + "_a"] = a; D.m["i_" + g + "_c"] = R(n * q[2]); D.m["i_" + g + "_f"] = R(n * q[3]); D.m["i_" + g + "_p"] = R(n * q[4]); if (d >= 1) D.m["i_" + g + "_r1"] = R(a * (g === "am" ? .4 : .12)); if (d >= 7) D.m["i_" + g + "_r7"] = R(a * (g === "am" ? .5 : .18)); D.m["da_" + g] = R(n * 1.9); }
      });
      var m = D.m; m.v = R(D.ia * .97); m.o = R(D.ia * .8); m.f = R(D.n * .085); m.s = R(D.n * .07); m.e = R(D.n * .01); m.tp_cerca = 80; m.tp_utenti = 61; m.tp_via_1 = 22; m.tp_via_2 = 9; m.tp_via_3 = 3; m.tp_via_4 = 1; m.tp_fine = 25; m.tp_altra = 14; m.tp_esce = 9;
      if (d < conNuovi) {
        m.ip_a = R(D.ia * .06); if (d >= 1) m.ip_r1 = R(m.ip_a * .45); if (d >= 7) m.ip_r7 = R(m.ip_a * .6); m.i_di_e = 2; m.da_xx = 14; m.min = R(nn * 11); m.d_t = R(D.a * .86); m.d_c = D.a - m.d_t; m.d_i = R(D.a * .12);
        for (var h = 0; h < 24; h++) m["h_" + ("0" + h).slice(-2)] = R(nn * .1 * Math.max(.05, Math.sin((h - 7) / 17 * Math.PI)) + (h === 21 ? nn * .09 : 0));
        m.q_x = R(nn * .7); m.q_o = R(nn * .3); m.q_t = R(nn * .34); m.q_l = R(nn * .08); m.q_b = R(nn * .12); m.sa_home = 30; m.sd_home = 7; m.sa_profilo = 12; m.sd_profilo = 6; m.sa_podio = 41; m.sd_podio = 9;
      }
      D.g = { astafanta_o_s: 60, astafanta_o_c: 52, astafanta_o_f: 47, astafanta_o_n: 9, astafanta_t_s: 64, astafanta_t_c: 58, astafanta_t_f: 39, astafanta_t_n: 21, astafanta_b_c: 12, astafanta_b_f: 8, astafanta_b_n: 9, quiz_o_s: 36, quiz_o_c: 31, quiz_o_f: 28, quiz_o_n: 6, quiz_b_c: 12, quiz_b_f: 9, quiz_b_n: 10,
        ruota_o_s: 30, ruota_o_c: 27, ruota_o_f: 15, ruota_o_n: 5, ruota_b_c: 9, ruota_b_f: 3, ruota_b_n: 3, ruota_o_m1: 25, ruota_o_m2: 22, ruota_o_m3: 18, ruota_o_m4: 16, ruota_b_m1: 7, ruota_b_m2: 5, timeline_o_s: 23, timeline_o_c: 20, timeline_o_f: 16, timeline_o_n: 4, timeline_l_c: 7, timeline_l_f: 5, timeline_l_n: 6, impostore_l_c: 9, impostore_l_f: 8, impostore_l_n: 11, tris_o_s: 2 };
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
    if (P.document.documentElement.scrollWidth > P.innerWidth + 1) { var chi = [].filter.call(P.document.querySelectorAll(".nu-pagina *"), function (e) { return e.getBoundingClientRect().right > P.innerWidth + 1; }).slice(0, 3).map(function (e) { return e.tagName + "." + (e.getAttribute("class") || "") + " «" + e.textContent.slice(0, 40) + "»"; }); no(dove + ": la pagina va fuori di lato (" + P.document.documentElement.scrollWidth + " su " + P.innerWidth + "): " + chi.join(" | ")); }
    [].forEach.call(P.document.querySelectorAll(".nu-pagina table, .nu-pagina .nu-q, .nu-pagina .nu-b, .nu-pagina .nu-set-q > div, .nu-pagina svg"), function (e) { var r = e.getBoundingClientRect(), b = e.closest(".nu-box, .nu-q").getBoundingClientRect(); if (r.width && r.right > b.right + 1) no(dove + ": esce dal riquadro: «" + e.textContent.slice(0, 60) + "»"); });
  }

  COPIONE.aggiungi("nu8", { nome: "La pagina «📊 Numeri» di IL PAPPONE coi dati finti: riquadri, imbuto, sezioni, 360 e 412", fai: async function () {
    azzera();
    var P = await apriPagina("Padrone8"), oggi = P.SGNumeri.giorno();
    W.__NU.finti = datiFinti(oggi, 40, 40);
    P.SGCuore.schermataNumeri(function () {});
    if (!await W.aspetta(function () { return pieghe(P).length >= 8; }, 8000)) no("la pagina dei numeri non si riempie («" + T(P).slice(0, 120) + "»)");
    W.misuraTel("Padrone8", 360, 740, 0); await W.dorme(700);
    // i conti dell'imbuto, rifatti qui a mano (7 giorni, tutti)
    var sette = W.__NU.finti.slice(0, 7), n = 0, p = 0; sette.forEach(function (x) { n += x.dati.n; ["tk", "gg", "am", "di", "ig", "yt"].forEach(function (g) { p += x.dati.m["i_" + g + "_p"]; }); });
    var c = P.SGCuore.cifre, im = piega(P, "imbuto").textContent;
    if (im.indexOf(c(n) + " nuovi → " + c(p) + " profili") < 0) no("l'imbuto non dice " + c(n) + " → " + c(p) + ": «" + im.slice(0, 120) + "»");
    ["Telefoni nuovi", "Hanno aperto l'app", "Hanno cominciato una partita", "L'hanno finita", "Hanno salvato il profilo", "Se ne perdono di più", "Dal podio"].forEach(function (x) { if (im.indexOf(x) < 0) no("nell'imbuto manca «" + x + "»"); });
    // solo TikTok
    var nt = 0; sette.forEach(function (x) { nt += x.dati.f.da_tiktok; });
    [].filter.call(piega(P, "imbuto").querySelectorAll(".nu-chip button"), function (b) { return b.textContent === "TikTok"; })[0].click(); await W.dorme(150);
    var primo = piega(P, "imbuto").querySelector(".nu-b b").textContent; if (primo !== c(nt)) no("TikTok: " + primo + " invece di " + c(nt));
    if (!/Giorno per giorno · TikTok/.test(piega(P, "imbuto").textContent)) no("la tabella dei giorni non è di TikTok");
    [].filter.call(piega(P, "imbuto").querySelectorAll(".nu-lev button"), function (b) { return b.textContent === "Settimane"; })[0].click(); await W.dorme(150);
    if (!/Settimana per settimana/.test(piega(P, "imbuto").textContent)) no("le settimane dell'imbuto non si aprono");
    // la media, il record, i 30 giorni
    var a7 = 0; for (var i = 1; i <= 7; i++) a7 += W.__NU.finti[i].dati.a;
    var g0 = P.document.querySelector(".nu-q.largo"); if (g0.querySelector("b").textContent !== c(Math.round(a7 / 7))) no("giocatori al giorno: " + g0.textContent + " invece di " + c(Math.round(a7 / 7)));
    if (!/%/.test(g0.textContent)) no("manca il confronto coi 7 giorni prima");
    [].filter.call(g0.querySelectorAll("button"), function (b) { return b.textContent === "30 g"; })[0].click(); await W.dorme(100);
    if (!/ultimi 30 giorni/.test(P.document.querySelector(".nu-q.largo").textContent)) no("«30 g» non cambia la media");
    // il grafico: si tocca un punto e la riga sotto cambia
    var sv = piega(P, "tempo").querySelector("svg"); if (!sv) no("manca il grafico");
    var l0 = piega(P, "tempo").querySelector(".nu-letto").textContent, rs = sv.getBoundingClientRect();
    sv.dispatchEvent(new P.PointerEvent("pointerdown", { bubbles: true, clientX: rs.left + rs.width * .4, clientY: rs.top + 50 })); await W.dorme(80);
    if (piega(P, "tempo").querySelector(".nu-letto").textContent === l0) no("toccando il grafico non cambia il giorno");
    ["tornano", "dove", "quando", "giochi", "trova", "settimane", "ingresso", "giorni"].forEach(function (x) { apri1(P, x); }); await W.dorme(400);
    var t = P.document.querySelector(".nu-pagina").textContent;
    ["👤 Ospiti", "💾 Col profilo", "C'erano già da prima", "Google · pagina «mini-asta»", "A che ora aprono", "Con l'app installata", "«Trova la partita»", "Mini Asta", "fin dove arrivano", "presenze", "Hanno visto «Come ti chiami?»"].forEach(function (x) { if (t.indexOf(x) < 0) no("manca «" + x + "»"); });
    if (/NaN|undefined|Infinity/.test(t)) no("c'è un conto rotto: «" + /.{30}(NaN|undefined|Infinity).{20}/.exec(t)[0] + "»");
    largo(P, "360"); 
    var gr = [].filter.call(P.document.querySelectorAll(".nu-corpo *"), function (e) { return parseFloat(P.getComputedStyle(e).fontSize) > 24 && e.children.length === 0 && e.textContent.trim(); }); if (gr.length) no("scritte giganti: " + gr.map(function (e) { return e.textContent; }).join(" | "));
    W.misuraTel("Padrone8", 412, 915, 0); await W.dorme(600); largo(P, "412");
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    // le foto (solo con foto.js): in alto, poi la pagina intera a pezzi
    P.SGCuore.schermataNumeri(function () {}); await W.dorme(1200); await W.scatta("Padrone8", "cruscotto-alto");
    var tut = ["imbuto", "tempo", "tornano", "dove", "quando", "giochi", "trova", "settimane", "ingresso", "giorni"];
    for (var q = 0; q < tut.length; q++) {
      pieghe(P).forEach(function (d) { d.open = false; }); var d1 = apri1(P, tut[q]); await W.dorme(250);
      W.misuraTel("Padrone8", 412, Math.max(915, P.document.documentElement.scrollHeight), 0); await W.dorme(300); await W.scatta("Padrone8", "sezione-" + tut[q]);
      W.misuraTel("Padrone8", 412, 915, 0); await W.dorme(100);
    }
    pieghe(P).forEach(function (d) { d.open = false; }); apri1(P, "tempo"); apri1(P, "imbuto"); W.misuraTel("Padrone8", 1366, 1500, 0); await W.dorme(700); largo(P, "1366"); await W.scatta("Padrone8", "cruscotto-computer");
    W.__NU.finti = null;
    return "ok: imbuto " + c(n) + " → " + c(p) + ", TikTok " + c(nt) + ", " + pieghe(P).length + " sezioni";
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
    b.click();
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
      if (!await W.aspetta(function () { return pieghe(Q).length >= 7; }, 8000)) no("giro " + giro + ": la pagina non si riempie («" + T(Q).slice(0, 120) + "»)");
      pieghe(Q).forEach(function (d) { d.open = true; }); await W.dorme(500);
      var x = Q.document.querySelector(".nu-pagina").textContent;
      if (/NaN|undefined|Infinity/.test(x)) no("giro " + giro + ": conto rotto: «" + /.{0,40}(NaN|undefined|Infinity).{0,20}/.exec(x)[0] + "»");
      if (giro && !/L'imbuto parte da chi arriva dal/.test(x)) no("giro " + giro + ": non dice da quando parte l'imbuto");
      largo(Q, "giro " + giro);
      await W.scatta("Padrone11", "primi-giorni-" + giro);
    }
    if (errori(Q).length) no("errori: " + errori(Q).join(" | "));
    W.__NU.finti = null;
    return "fuori dall'imbuto chi c'era prima; " + Object.keys(casi).length + " provenienze; pagina coi primi giorni e vuota";
  } });
})();
