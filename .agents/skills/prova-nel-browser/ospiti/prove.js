// 👤 PROVE DEGLI OSPITI (13 dic 2026, chat «📊 Numeri e ospiti», passo 2: si gioca senza profilo; js/cuore/ospiti.js)
// Uso: prova.js --carica ospiti/prove.js --prova os1,os2,os3,os4,os5,os6
// Foto (412x915): prezzo/difetti/foto.js <porta> D:/SG-numeri-prove/ospiti os7 ospiti/prove.js
// L'interruttore OSPITI resta spento nel codice: qui lo accendono i telefoni con { ospiti: true } (window.__ospitiProva).
// I «+1» dei numeri vanno a W.__NU.invii (come numeri/prove.js), mai a Firebase.
// os1: ospite dal link della Sala (UN tocco, col suo nome) + 2 amici col profilo: una Scalinata intera, ricarica a metà (rientro),
//      a fine partita la proposta «💾 Salva i tuoi progressi»; nessun uid né «pr» per l'ospite; i numeri dell'ospite.
// os2: ospite dalla prima pagina (zero schermate), Tris col Bot fino alla fine: proposta, «Non ora» (conta), la partita dopo niente
//      proposta (una volta al giorno), il giorno dopo sì; dopo 3 «Non ora» mai più.
// os3: ospite che salva il profilo dalla proposta: profilo col suo nome, senza password (la sa il telefono), stesso gettone,
//      XP da ospite nel profilo, l'ospite dimenticato; ricaricando entra da solo col profilo. Nome preso: un altro a caso.
// os4: chi ha il profilo vede quello di prima (Profilo, Trofei, Classifica); OSPITI spento: il telefono nuovo trova l'ingresso
//      e «▶ Gioca» fa il profilo come prima; un ospite non può chiamarsi «IL PAPPONE» e non è mai il proprietario.
// os5: pagina per Google (link con da=g): l'ospite arriva dritto al gioco; Trofei e Classifica dicono «Stai giocando da ospite».
// os6: la Linea del tempo da soli (stesso telefono, 1 giocatore) per un ospite: si apre e si gioca.
// os7: le foto per il proprietario.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  if (!W.scatta) W.scatta = async function () {};
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  var IGNORA = ["sg-sala-sempre", "sg-riserva"];
  W.__NU = W.__NU || { invii: [], giu: false };
  function azzera() { W.__NU.invii = []; W.__NU.giu = false; }
  if (!W.__prepOs && W.preparaFinestra) {
    W.__prepOs = W.preparaFinestra;
    W.preparaFinestra = function (w, nome, opz) {
      W.__prepOs(w, nome, opz);
      var o = (W.BR && W.BR.tel && W.BR.tel[nome] && W.BR.tel[nome].opz) || {};
      if ((opz && opz.ospiti) || o.ospiti) w.__ospitiProva = true;
      if (!w.__numeriProva) w.__numeriProva = { ogni: 400, ignora: IGNORA,
        manda: function (lotto, pezzo, fine) { if (W.__NU.giu) return Promise.reject(new Error("niente rete")); W.__NU.invii.push({ tel: nome, lotto: lotto, pezzo: pezzo, fine: fine }); return true; },
        leggi: function () { return W.__NU.finti || []; } };
      w.addEventListener("error", function (e) { (w.__erroriOs = w.__erroriOs || []).push(String(e.message)); });
    };
  }
  function tutti(tel) {
    var r = {};
    W.__NU.invii.forEach(function (x) { if (tel && x.tel !== tel) return; Object.keys(x.lotto).forEach(function (g) { Object.keys(x.lotto[g]).forEach(function (c) { r[c] = (r[c] || 0) + x.lotto[g][c]; }); }); });
    return r;
  }
  async function svuota(w) { await W.dorme(300); try { w.SGNumeri.manda(); } catch (e) {} await W.dorme(700); }
  function attesi(nome, cosa, ecc) { Object.keys(ecc).forEach(function (c) { if ((cosa[c] || 0) !== ecc[c]) no(nome + ": «" + c + "» è " + (cosa[c] || 0) + " invece di " + ecc[c] + " (" + JSON.stringify(cosa) + ")"); }); }
  function proposta(w) { var b = w.document.querySelector(".conferma-sfondo.ospite-proposta"); return b && /Salva i tuoi progressi/.test(b.textContent) ? b : null; }
  function ospite(w) { try { return JSON.parse(w.localStorage.getItem("sg-ospite") || "null"); } catch (e) { return null; } }
  function tabProfilo(w) { var t = w.document.querySelector(".menu-sotto .ms-io small"); return t ? t.textContent : ""; }
  function errori(w) { return (w.__erroriOs || []).concat(w.__err || []); }
  // un Tris col Bot fino alla fine (l'ospite tocca la prima casella libera)
  async function trisColBot(w, ms) {
    var fino = Date.now() + (ms || 90000);
    var fine = function () { return [].some.call(w.document.querySelectorAll("#app button"), function (b) { return /(Nuova partita|Rivincita|Gioca ancora)/.test(b.textContent) && !/\?|saletta|stessi amici/.test(b.textContent) && b.getClientRects().length; }); };
    while (Date.now() < fino && !fine()) {
      var c = [].find.call(w.document.querySelectorAll(".tr-cella"), function (b) { return !b.disabled && !b.textContent.trim() && !b.querySelector("svg"); });
      if (c) c.click();
      await W.dorme(300);
    }
    return fine();
  }

  // ---------- os1: dal link della Sala, una Scalinata intera con due amici col profilo ----------
  COPIONE.aggiungi("os1", { nome: "Ospite dal link della Sala: un tocco, Scalinata intera con 2 amici col profilo, rientro, proposta", fai: async function () {
    azzera();
    var R = await A.salaConAmici(["Giulia"]), S = R.S, P = R.w.Paky, G = R.w.Giulia;
    var O = await W.apriTel("Marta", { hash: "sala=" + S, x: 370, salaSempre: true, profilo: false, ospiti: true });
    if (!await W.aspetta(function () { return O.document.querySelector(".bp-ingresso"); }, 10000)) no("dal link l'ospite non vede l'ingresso («" + T(O).slice(0, 100) + "»)");
    var inv = O.document.querySelector(".bp-invito"); if (!inv || !/Sala/.test(inv.textContent)) no("manca «I tuoi amici ti aspettano nella Sala…» («" + (inv ? inv.textContent : "") + "»)");
    // il suo nome: tra amici conta
    var campo = O.document.querySelector(".bp-ing-nome"); campo.value = "Marta"; campo.dispatchEvent(new O.Event("input", { bubbles: true }));
    if (!W.clicca(O, /Gioca/, ".bp-gioca")) no("non c'è «▶ Gioca»");
    if (!await W.aspetta(function () { return (A.vm(S).membri || []).length === 3; }, 10000)) no("con un tocco l'ospite non entra nella Sala (" + (A.vm(S).membri || []).length + " dentro; «" + T(O).slice(0, 100) + "»)");
    if (O.SGNube.profilo()) no("all'ospite è stato fatto il profilo");
    var og = ospite(O); if (!og || og.nome !== "Marta") no("l'ospite non si chiama Marta: " + JSON.stringify(og));
    var m = (A.vm(S).membri || []).filter(function (x) { return x.nome === "Marta"; })[0];
    if (!m) no("nella Sala non c'è «Marta»: " + JSON.stringify(A.vm(S).membri));
    if (m && (m.uid || m.pr)) no("l'ospite nella Sala ha uid o pr: " + JSON.stringify(m));
    var C = await A.lanciaDallaSala("Paky", S, "La Scalinata");
    if (!await W.aspetta(function () { return A.ids(C).length === 3; }, 10000)) no("non arrivano in 3 nella Scalinata (" + A.ids(C).length + ")");
    W.clicca(P, /Comincia/, ".sl-go");
    if (!await W.aspetta(function () { return A.vm(C).fase === "scelta"; }, 8000)) no("la Scalinata non comincia («" + A.vm(C).fase + "»)");
    // a metà partita l'ospite ricarica: torna dentro da solo, sempre Marta, senza ingresso
    await W.dorme(1200);
    O = await W.ricarica("Marta");
    if (!await W.aspetta(function () { return /Round|gradin/i.test(T(O)) && !O.document.querySelector(".bp-ingresso"); }, 12000)) no("ricaricando l'ospite non torna nella partita («" + T(O).slice(0, 100) + "»)");
    if (O.document.querySelector(".bp-ingresso")) no("ricaricando l'ospite ritrova l'ingresso");
    if (!await A.scalinataFinoAllaFine(C, ["Giulia", "Marta"], "Paky")) no("la Scalinata non finisce");
    var cl = (A.vm(C).classifica || A.vm(C).podio || []).map(function (r) { return r.nome; });
    await W.dorme(500);
    if (!await W.aspetta(function () { return proposta(W.finestra("Marta")); }, 8000)) no("a fine partita l'ospite non vede «💾 Salva i tuoi progressi» («" + T(W.finestra("Marta")).slice(0, 100) + "»)");
    if (proposta(P) || proposta(G)) no("la proposta compare a chi ha il profilo");
    O = W.finestra("Marta");
    await svuota(O);
    var t = tutti("Marta");
    attesi("i numeri dell'ospite", t, { n: 1, "m.v": 1, "m.oi": 1, "m.o": 1, "m.f": 0, "m.pv": 1, "g.scalinata_o_s": 1, "g.scalinata_o_c": 1, "g.scalinata_o_f": 1, eo: 1 });
    if (!(ospite(O).xp > 0)) no("gli XP da ospite non sono messi da parte: " + JSON.stringify(ospite(O)));
    [P, G, O].forEach(function (w, i) { if (errori(w).length) no(["Paky", "Giulia", "Marta"][i] + ": errori " + errori(w).join(" | ")); });
    return "Marta entra con un tocco, gioca la Scalinata intera in 3 (classifica " + cl.join(", ") + "), rientra ricaricando, vede la proposta · " + JSON.stringify(t);
  } });

  // ---------- os2: dalla prima pagina, Tris col Bot; «Non ora» ----------
  COPIONE.aggiungi("os2", { nome: "Ospite dalla prima pagina: subito i giochi; Tris col Bot; «Non ora» una volta al giorno, mai dopo 3", fai: async function () {
    azzera();
    var O = await W.apriTel("Solo", { x: 0, profilo: false, ospiti: true });
    if (!await W.aspetta(function () { return O.document.querySelector(".home"); }, 10000)) no("dalla prima pagina l'ospite non vede subito i giochi («" + T(O).slice(0, 100) + "»)");
    if (O.document.querySelector(".bp-ingresso")) no("c'è l'ingresso");
    if (!/Ospite/.test(tabProfilo(O))) no("nel menu sotto non c'è «Ospite» («" + tabProfilo(O) + "»)");
    var og = ospite(O); if (!og || !og.nome || !og.aCaso) no("niente ospite a caso: " + JSON.stringify(og));
    if (!O.SGCuore.haGettone()) no("l'ospite non ha il gettone");
    O = await W.apriTel("Solo", { x: 0, hash: "gioco=tris&modo=bot" });
    if (!await trisColBot(O)) no("il Tris col Bot non finisce («" + T(O).slice(0, 100) + "»)");
    if (!await W.aspetta(function () { return proposta(O); }, 8000)) no("dopo il Tris niente proposta");
    if (!W.clicca(O, /^Non ora$/, ".conferma-sfondo button")) { await W.dorme(800); if (!W.clicca(O, /^Non ora$/, ".conferma-sfondo button")) no("non c'è «Non ora»"); }
    await W.dorme(300);
    if (proposta(O)) no("«Non ora» non chiude");
    if ((ospite(O).pn || 0) !== 1) no("«Non ora» non segnato: " + JSON.stringify(ospite(O)));
    // un'altra partita lo stesso giorno: niente proposta
    W.clicca(O, /(Rivincita|Nuova partita|Gioca ancora)/);
    await W.dorme(1500);
    if (!await trisColBot(O)) no("il secondo Tris non finisce");
    await W.dorme(3500);
    if (proposta(O)) no("la proposta torna lo stesso giorno");
    await svuota(O);
    attesi("i numeri", tutti("Solo"), { n: 1, "m.o": 1, "m.oi": 0, "m.v": 0, "m.pv": 1, "m.pn": 1, "g.tris_b_c": 1, "g.tris_b_f": 1 });   // (le persone del giorno, non le partite)
    // il giorno dopo sì; dopo 3 «Non ora» mai più
    var h = ospite(O); h.pv = "2000-01-01"; O.localStorage.setItem("sg-ospite", JSON.stringify(h));
    O.SGCuore.ospiteProponi();
    if (!proposta(O)) no("il giorno dopo la proposta non torna");
    await W.dorme(800); W.clicca(O, /^Non ora$/, ".conferma-sfondo button"); await W.dorme(300);
    h = ospite(O); h.pv = "2000-01-01"; h.pn = 3; O.localStorage.setItem("sg-ospite", JSON.stringify(h));
    O.SGCuore.ospiteProponi();
    if (proposta(O)) no("dopo 3 «Non ora» la proposta torna ancora");
    if (errori(O).length) no("errori: " + errori(O).join(" | "));
    return "ospite «" + og.nome + "» subito nei giochi; Tris col Bot ×2; proposta una volta, «Non ora» rispettato · " + JSON.stringify(tutti("Solo"));
  } });

  // ---------- os3: salva il profilo dalla proposta ----------
  COPIONE.aggiungi("os3", { nome: "Ospite che salva il profilo dalla proposta: un tocco, senza password, stesso gettone, XP portati", fai: async function () {
    azzera();
    var O = await W.apriTel("Salvo", { x: 0, profilo: false, ospiti: true, hash: "gioco=tris&modo=bot" });
    if (!await trisColBot(O)) no("il Tris col Bot non finisce («" + T(O).slice(0, 100) + "»)");
    if (!await W.aspetta(function () { return proposta(O); }, 8000)) no("dopo il Tris niente proposta");
    var og = ospite(O), gt = O.SGCuore.mioGettone(), xpDato = null;
    if (!(og.xp > 0)) no("XP da ospite a zero: " + JSON.stringify(og));
    O.SGNube.aggiungiXp = function (x) { xpDato = x; return null; };
    await W.dorme(800);
    if (!W.clicca(O, /Salva/, ".conferma-sfondo button")) no("non c'è «💾 Salva»");
    if (!await W.aspetta(function () { return O.SGNube.profilo(); }, 8000)) no("il profilo non nasce");
    await W.dorme(600);
    var p = O.SGNube.profilo();
    if (p.nome !== og.nome) no("il profilo si chiama «" + p.nome + "» invece di «" + og.nome + "»");
    if (ospite(O)) no("l'ospite non è stato dimenticato");
    var auto = JSON.parse(O.localStorage.getItem("sg-accesso-auto") || "{}"); if (!Object.keys(auto).length) no("la password non è sul telefono (sg-accesso-auto)");
    var g2 = O.SGCuore.mioGettone(); if (!g2 || g2.e !== gt.e) no("il gettone è cambiato: " + JSON.stringify(gt) + " → " + JSON.stringify(g2));
    if (xpDato !== og.xp) no("gli XP da ospite (" + og.xp + ") non vanno nel profilo (" + xpDato + ")");
    if (!O.SGCuore.senzaPassword()) no("il profilo dovrebbe risultare «senza password» (🔒 Metti una password)");
    await svuota(O);
    attesi("i numeri", tutti("Salvo"), { "m.pv": 1, "m.ps": 1, "m.f": 0, "m.o": 1 });
    // ricaricando: dentro col profilo, niente ingresso, nel menu «Profilo»
    O = await W.ricarica("Salvo", { hash: "" });
    if (!await W.aspetta(function () { return O.document.querySelector(".home, .modo-scelta, .fine-tasti, .schermata"); }, 10000)) no("ricaricando non entra");
    await W.dorme(800);
    if (O.document.querySelector(".bp-ingresso")) no("ricaricando ritrova l'ingresso");
    if (!O.SGNube.profilo()) no("ricaricando il profilo non c'è");
    // il nome scelto già preso: un altro a caso (l'ospite aveva il nome a caso), senza fermarsi
    W.BR.conti = W.BR.conti || {};
    var Q = await W.apriTel("Preso", { x: 185, profilo: false, ospiti: true });
    await W.aspetta(function () { return Q.document.querySelector(".home"); }, 10000);
    var oq = ospite(Q);
    await new Promise(function (ok) { Q.SGNube.crea(oq.nome, "unapassword", "🙂").then(ok, ok); });   // (qualcun altro ha già quel nome: lo prendo io da un altro «telefono»)
    Q.SGNube.profilo && Q.SGNube.esci && await Q.SGNube.esci();
    Q.localStorage.setItem("sg-ospite", JSON.stringify(oq));
    var finito = false, msg = "";
    Q.SGCuore.schermataOspite(); await W.dorme(300);
    W.clicca(Q, /Salva i tuoi progressi/);
    await W.aspetta(function () { return Q.SGNube.profilo(); }, 8000);
    var pq = Q.SGNube.profilo();
    if (!pq) no("col nome già preso il profilo non nasce («" + T(Q).slice(0, 100) + "»)");
    else if (pq.nome === oq.nome) no("col nome già preso ha lo stesso nome");
    return "profilo «" + p.nome + "» senza password, gettone " + g2.e + ", +" + xpDato + " XP; nome preso «" + oq.nome + "» → «" + (pq && pq.nome) + "» · " + JSON.stringify(tutti("Salvo"));
  } });

  // ---------- os4: chi ha il profilo come prima; OSPITI spento come prima ----------
  COPIONE.aggiungi("os4", { nome: "Col profilo tutto come prima; OSPITI spento: l'ingresso fa il profilo; niente ospite «IL PAPPONE»", fai: async function () {
    azzera();
    var P = await W.apriTel("Paky", { x: 0, ospiti: true });
    await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000);
    if (tabProfilo(P) !== "Profilo") no("chi ha il profilo vede «" + tabProfilo(P) + "» nel menu");
    if (ospite(P)) no("a chi ha il profilo è stato fatto un ospite");
    P.SGCuore.schermataSfide(); await W.dorme(300);
    if (P.document.querySelector(".os-box")) no("in Trofei chi ha il profilo vede «Stai giocando da ospite»");
    P.SGCuore.schermataAmici(); await W.dorme(300);
    if (P.document.querySelector(".os-box")) no("in Classifica chi ha il profilo vede «Stai giocando da ospite»");
    P.SGCuore.schermataAccesso(P.SGCuore.schermataHome); await W.dorme(300);
    if (P.document.querySelector(".os-pagina")) no("nel Profilo chi ha il profilo vede la pagina dell'ospite");
    // OSPITI spento (nessun __ospitiProva): ingresso e profilo come prima
    var N = await W.apriTel("Nuovo", { x: 185, profilo: false });
    if (!await W.aspetta(function () { return N.document.querySelector(".bp-ingresso"); }, 10000)) no("OSPITI spento: niente ingresso («" + T(N).slice(0, 80) + "»)");
    if (N.SGCuore.ospitiAcceso()) no("OSPITI risulta acceso");
    W.clicca(N, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return N.SGNube.profilo() && N.document.querySelector(".home"); }, 10000)) no("OSPITI spento: «▶ Gioca» non fa il profilo");
    if (ospite(N)) no("OSPITI spento: è nato un ospite");
    // un ospite «IL PAPPONE»: no
    var Z = await W.apriTel("Furbo", { x: 370, profilo: false, ospiti: true });
    await W.aspetta(function () { return Z.document.querySelector(".home"); }, 10000);
    if (Z.SGCuore.diventaOspite({ nome: "IL PAPPONE", e: "🙂", k: "oro" })) no("un ospite può chiamarsi IL PAPPONE");
    var oz = ospite(Z); oz.nome = "Il Pappone"; Z.localStorage.setItem("sg-ospite", JSON.stringify(oz));
    if (Z.SGCuore.eProprietario()) no("un ospite risulta il proprietario");
    [P, N, Z].forEach(function (w) { if (errori(w).length) no("errori: " + errori(w).join(" | ")); });
    return "col profilo: menu «Profilo», Trofei e Classifica come prima; OSPITI spento: ingresso → profilo; niente ospite proprietario";
  } });

  // ---------- os5: pagina per Google; Trofei e Classifica ----------
  COPIONE.aggiungi("os5", { nome: "Pagina per Google → dritto al gioco; Trofei e Classifica dicono «Stai giocando da ospite»", fai: async function () {
    azzera();
    var O = await W.apriTel("Goog", { x: 0, profilo: false, ospiti: true, hash: "gioco=prezzo&da=g" });
    if (!await W.aspetta(function () { return O.document.querySelector(".modo-scelta, .pp-vista, .prepara, .home"); }, 12000)) no("dalla pagina per Google non si arriva al gioco («" + T(O).slice(0, 100) + "»)");
    if (O.document.querySelector(".bp-ingresso")) no("c'è l'ingresso");
    await W.dorme(600);
    var dove = T(O).slice(0, 60).replace(/\s+/g, " ");
    O.SGCuore.schermataSfide(); await W.dorme(300);
    var box = O.document.querySelector(".os-box"); if (!box || !/ospite/.test(box.textContent)) no("in Trofei non si dice «Stai giocando da ospite»");
    if (!/Salva i tuoi progressi/.test(T(O))) no("in Trofei manca «💾 Salva i tuoi progressi»");
    O.SGCuore.schermataAmici(); await W.dorme(300);
    box = O.document.querySelector(".os-box"); if (!box || !/classifica/.test(box.textContent)) no("in Classifica non si dice «Stai giocando da ospite»");
    O.SGCuore.schermataAccesso(O.SGCuore.schermataHome); await W.dorme(300);
    if (!O.document.querySelector(".os-pagina")) no("il Profilo dell'ospite non è la pagina dell'ospite («" + T(O).slice(0, 80) + "»)");
    await svuota(O);
    attesi("i numeri", tutti("Goog"), { n: 1, "m.o": 1, "f.ga_prezzo": 1 });
    if (errori(O).length) no("errori: " + errori(O).join(" | "));
    return "Google → «" + dove + "»; Trofei, Classifica e Profilo coi riquadri dell'ospite · " + JSON.stringify(tutti("Goog"));
  } });

  // ---------- os6: la Linea del tempo da soli ----------
  COPIONE.aggiungi("os6", { nome: "La Linea del tempo da soli per un ospite: si apre e si gioca", fai: async function () {
    azzera();
    var O = await W.apriTel("Linea", { x: 0, profilo: false, ospiti: true });
    await W.aspetta(function () { return O.document.querySelector(".home"); }, 10000);
    var g = O.SGCuore.giochi.filter(function (x) { return x.id === "timeline"; })[0];
    if (!g) no("la Linea del tempo non c'è tra i giochi");
    if (!(g.giocatoriMin <= 1)) no("la Linea del tempo vuole almeno " + g.giocatoriMin + " giocatori");
    O.SGCuore.apriGioco(g);
    if (!await W.aspetta(function () { return O.document.querySelector(".modo-scelta, .pp-vista, .prepara"); }, 10000)) no("la Linea del tempo non si apre («" + T(O).slice(0, 100) + "»)");
    await W.dorme(500);
    // sullo stesso telefono
    W.clicca(O, /Stesso telefono|stesso telefono|Su questo telefono/, ".modo-grande, button");
    await W.dorme(1500);
    var tasto = await W.aspetta(function () { return [].find.call(O.document.querySelectorAll("button"), function (b) { return /^(▶ )?(Gioca|Comincia|Inizia)/.test(b.textContent.trim()) && !b.disabled && b.getClientRects().length; }); }, 8000);
    if (!tasto) no("niente «Gioca» per la Linea del tempo da soli («" + T(O).slice(0, 160) + "»)");
    tasto.click();
    if (!await W.aspetta(function () { return O.document.querySelector(".tl-scroll, .tl-vista, .g-timeline .tl-carta, .tl-tavolo"); }, 15000)) no("la Linea del tempo da soli non parte («" + T(O).slice(0, 160) + "»)");
    await W.dorme(1500);
    if (errori(O).length) no("errori: " + errori(O).join(" | "));
    return "Linea del tempo da soli: partita aperta («" + T(O).slice(0, 80).replace(/\s+/g, " ") + "»)";
  } });

  // ---------- os7: le foto ----------
  COPIONE.aggiungi("os7", { nome: "Le foto degli ospiti a 412x915", fai: async function () {
    azzera();
    // 1) dal link di un amico: l'ingresso (un tocco)
    var R = await A.salaConAmici(["Giulia"]), S = R.S;
    var O = await W.apriTel("Marta", { hash: "sala=" + S, x: 0, salaSempre: true, profilo: false, ospiti: true });
    await W.aspetta(function () { return O.document.querySelector(".bp-ingresso"); }, 10000);
    W.misuraTel("Marta", 412, 915, 0); await W.dorme(700);
    await W.scatta("Marta", "1-link-di-un-amico");
    W.clicca(O, /Gioca/, ".bp-gioca");
    await W.aspetta(function () { return (A.vm(S).membri || []).length === 3; }, 10000); await W.dorme(1200);
    await W.scatta("Marta", "1b-link-dentro-la-sala");
    O.remove && O.remove();
    // 2) da una pagina per Google
    var G = await W.apriTel("Goog", { x: 0, profilo: false, ospiti: true, hash: "gioco=prezzo&da=g" });
    W.misuraTel("Goog", 412, 915, 0);
    await W.aspetta(function () { return G.document.querySelector(".modo-scelta, .pp-vista, .prepara"); }, 12000); await W.dorme(1200);
    await W.scatta("Goog", "2-pagina-di-google");
    // 3) la prima pagina con «Ospite»
    var H = await W.apriTel("Home", { x: 0, profilo: false, ospiti: true });
    W.misuraTel("Home", 412, 915, 0);
    await W.aspetta(function () { return H.document.querySelector(".home"); }, 10000); await W.dorme(1200);
    await W.scatta("Home", "3-prima-pagina-ospite");
    // 4) Trofei, Classifica e Profilo dell'ospite
    H.SGCuore.schermataSfide(); await W.dorme(700); await W.scatta("Home", "5-trofei-ospite");
    H.SGCuore.schermataAmici(); await W.dorme(700); await W.scatta("Home", "6-classifica-ospite");
    H.SGCuore.schermataAccesso(H.SGCuore.schermataHome); await W.dorme(700); await W.scatta("Home", "7-profilo-ospite");
    // 5) la proposta dopo la prima partita (Tris col Bot)
    var B = await W.apriTel("Home", { x: 0, hash: "gioco=tris&modo=bot" });
    W.misuraTel("Home", 412, 915, 0);
    await trisColBot(B);
    await W.aspetta(function () { return proposta(B); }, 8000); await W.dorme(900);
    await W.scatta("Home", "4-proposta-dopo-la-partita");
    return "foto fatte";
  } });
})();
