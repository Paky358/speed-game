// ◀ PROVE DEL TASTO «INDIETRO» DEL TELEFONO (4 dic 2026, js/cuore/indietro.js). Profili finti, mai account veri.
// Uso (dopo copione-prova.js): await COPIONE.carica("indietro/prove.js"); await COPIONE.prova("ind1")
// Con Edge invisibile: prova.js --porta <porta> --carica indietro/prove.js --prova ind1,ind2,ind3,ind4,ind5,ind6
// «indietro» = w.history.back() nel telefono finto (il popstate è quello vero). I telefoni finti sono riquadri di una pagina sola e
// la cronologia è una sola per tutti: la voce in più la crea SOLO il telefono che si prova (w.__SG_INDIETRO_PROVA = come se
// avesse appena toccato lo schermo), gli altri non la creano mai (i loro tocchi finti non sono tocchi veri).
// ind1 schermate del cuore: in home niente voce (si esce); Novità, Trofei, Classifica, Profilo → home; la pagina del gioco → home
//      col volo della copertina e la lista dove eri; Come si gioca → la pagina del gioco → home; due «indietro» di fila; una
//      conferma aperta in home si chiude e basta.
// ind2 la Sala e la saletta (Paky tiene, Giulia entra): un foglio si chiude; il ‹ dell'host apre la sua scelta (Passa la Sala /
//      Chiudi per tutti) e un altro «indietro» la chiude; nella saletta del Tris «Cambia gioco / Chiudi la stanza» (dal 14 dic 2026) e un altro
//      «indietro» la chiude; Giulia nella saletta: il suo foglio «Si gioca così» si chiude, poi il ‹ (esce dalla saletta).
// ind3 il Tris online: per Paky e per Giulia «indietro» apre l'uscita del gioco con la sua domanda, un altro «indietro» la chiude,
//      la partita resta; mai fuori senza domanda.
// ind4 i fogli e le finestre (finti, delle forme che ha l'app): ✕ «Chiudi», tocco fuori, «Ho capito 👍», la stanza ferma, la
//      scheda «tocca per chiudere» dentro la schermata; un ✕ «Rifiuta» non si tocca mai; una pillola piccola non conta.
// ind5 Indovina il prezzo contro il Bot (gioco a tutto schermo, il ‹ dei punteggi): «indietro» → «Uscire dalla partita?»,
//      «indietro» la chiude; senza nessuna uscita visibile la conferma del core; «Esci» porta in home e la voce se ne va.
//      Finto iPhone: nel Prezzo (si trascina) niente voce, nel Tris sì.
// ind6 il link #sala=: l'indirizzo resta senza #, nessun hashchange, col finto iPhone la voce nella Sala resta (non è un gioco),
//      Giulia con «indietro» esce dalla Sala come col ‹ e in home la voce se ne va.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(p) { throw new Error(p); }
  function pausa(ms) { return W.dorme(ms); }
  function I(w) { return w.SGCuore && w.SGCuore.indietro; }
  function conG(w) { return !!(I(w) && I(w).suG()); }
  function schermo(w) { return w.document.querySelector("#app > *"); }
  function inHome(w) { return !!w.document.querySelector("#app > .home"); }
  function menuDi(w) { var s = schermo(w); return s ? s._menu || null : null; }
  function finestra(w) { return w.document.querySelector(".conferma-sfondo"); }
  function testoFin(w) { var f = finestra(w); return f ? f.innerText.replace(/\s+/g, " ").trim() : ""; }
  // «indietro» del telefono: la cronologia vera torna di un passo; poi il tempo di fare la cosa e rimettere la voce
  async function indietro(w, ms) { w.history.back(); await pausa(ms == null ? 450 : ms); }
  async function aspettaG(w, si, chi) {
    if (!await W.aspetta(function () { return conG(w) === si; }, 3000)) no(chi + ": la voce in più " + (si ? "non c'è" : "c'è ancora"));
  }
  function apri(nome, o) {
    o = o || {}; var p = o.prima;
    o.prima = function (w2) { w2.__SG_INDIETRO_PROVA = true; if (p) p(w2); };
    return W.apriTel(nome, o);
  }
  function tab(w, re) { return [].filter.call(w.document.querySelectorAll(".menu-sotto .ms-tab"), function (b) { return re.test(b.textContent); })[0]; }

  COPIONE.aggiungi("ind1", { nome: "Indietro: home, menu sotto, pagina del gioco, Come si gioca, due di fila, conferma", fai: async function () {
    var w = await apri("Paky", { x: 0 });
    if (!await W.aspetta(function () { return w.document.querySelector(".tessera"); }, 6000)) no("la home non si apre («" + A.T(w).slice(0, 160) + "»)");
    await pausa(600);
    if (!I(w)) no("il pezzo js/cuore/indietro.js non c'è");
    I(w).sync(); await pausa(200);
    if (conG(w)) no("in home c'è la voce in più (indietro non uscirebbe dall'app)");
    if (I(w).azione()) no("in home «indietro» ha qualcosa da fare");
    var fatti = [];
    // il menu sotto: ogni schermata → la home
    var MENU = [[/Novit/, "novita"], [/Trofei/, "trofei"], [/Classifica/, "classifica"], [/Profilo/, "profilo"]];
    for (var i = 0; i < MENU.length; i++) {
      var b = tab(w, MENU[i][0]); if (!b) { fatti.push(MENU[i][1] + " (manca nel menu)"); continue; }
      b.click();
      if (!await W.aspetta(function () { return !inHome(w) && schermo(w); }, 4000)) no("toccando " + MENU[i][1] + " non si lascia la home");
      await aspettaG(w, true, MENU[i][1]);
      await indietro(w);
      if (!await W.aspetta(function () { return inHome(w); }, 3000)) no("da " + MENU[i][1] + " «indietro» non torna alla home («" + A.T(w).slice(0, 100) + "»)");
      await aspettaG(w, false, MENU[i][1] + " → home");
      fatti.push(MENU[i][1]);
    }
    // la pagina del gioco: la copertina torna nella sua tessera, la lista dove eri
    var tess = [].slice.call(w.document.querySelectorAll(".home .tessera"));
    var t = tess[Math.min(7, tess.length - 1)];
    t.scrollIntoView({ block: "center" }); await pausa(300);
    if (w.scrollY < 50) { w.scrollTo(0, 300); await pausa(200); }
    var y = w.scrollY, nomeG = (t.querySelector("h2") || {}).textContent;
    t.click();
    if (!await W.aspetta(function () { return w.document.querySelector(".modo-grande"); }, 4000)) no("toccando " + nomeG + " non si apre la pagina del gioco");
    await aspettaG(w, true, "pagina di " + nomeG);
    await pausa(700);
    await indietro(w, 120);
    var volo = !!w.document.querySelector(".pg-volo");
    await pausa(600);
    if (!inHome(w)) no("dalla pagina di " + nomeG + " «indietro» non torna alla home");
    var yDopo = w.scrollY;
    if (Math.abs(w.scrollY - y) > 40) no("tornando dalla pagina di " + nomeG + " la home non è dove era (" + Math.round(w.scrollY) + " invece di " + Math.round(y) + ")");
    if (w.document.querySelector(".pg-volo, .pg-fantasma")) no("dopo il ritorno resta la copertina che vola");
    await aspettaG(w, false, "pagina del gioco → home");
    // Come si gioca → la pagina del gioco → la home
    t = [].slice.call(w.document.querySelectorAll(".home .tessera"))[0]; w.scrollTo(0, 0); await pausa(200);
    t.click();
    if (!await W.aspetta(function () { return w.document.querySelector(".mg-come"); }, 4000)) no("nella pagina del gioco non c'è «Come si gioca»");
    await pausa(500);
    w.document.querySelector(".mg-come").click();
    if (!await W.aspetta(function () { return !w.document.querySelector(".modo-grande") && !inHome(w); }, 4000)) no("«Come si gioca» non si apre");
    await aspettaG(w, true, "Come si gioca");
    await indietro(w);
    if (!await W.aspetta(function () { return w.document.querySelector(".modo-grande"); }, 3000)) no("da «Come si gioca» «indietro» non torna alla pagina del gioco");
    await aspettaG(w, true, "di nuovo la pagina del gioco");
    await indietro(w, 900);
    if (!inHome(w)) no("dalla pagina del gioco (seconda volta) «indietro» non torna alla home");
    await aspettaG(w, false, "home");
    // due «indietro» di fila, senza toccare niente in mezzo
    w.document.querySelector(".home .tessera").click();
    if (!await W.aspetta(function () { return w.document.querySelector(".mg-come"); }, 4000)) no("la pagina del gioco non si apre (2)");
    await pausa(500); w.document.querySelector(".mg-come").click(); await pausa(500);
    await aspettaG(w, true, "Come si gioca (2)");
    w.history.back(); await pausa(30); w.history.back();
    if (!await W.aspetta(function () { return inHome(w); }, 3000)) no("due «indietro» di fila da «Come si gioca» non arrivano alla home («" + A.T(w).slice(0, 100) + "»)");
    await aspettaG(w, false, "due di fila → home");
    // una conferma aperta in home: si chiude e basta
    var detto = 0;
    w.SGCuore.chiediConferma("Prova?", null, "Sì", function () { detto++; });
    await aspettaG(w, true, "conferma in home");
    await indietro(w);
    if (finestra(w)) no("in home «indietro» non chiude la conferma");
    if (detto) no("«indietro» ha detto Sì alla conferma");
    if (!inHome(w)) no("chiudendo la conferma si è lasciata la home");
    await aspettaG(w, false, "conferma chiusa");
    if (w.location.hash) no("nell'indirizzo è comparso un # (" + w.location.hash + ")");
    return "home senza voce; " + fatti.join(", ") + " → home; pagina di " + nomeG + " → home (" + (volo ? "copertina che vola, " : "") + "la lista torna a " + Math.round(yDopo) + " come prima, " + Math.round(y) + "); Come si gioca → pagina → home; due di fila → home; conferma chiusa";
  } });

  COPIONE.aggiungi("ind2", { nome: "Indietro: la Sala e la saletta (host e chi entra)", fai: async function () {
    var S0 = await A.salaConAmici(["Giulia"]), S = S0.S, P = S0.w.Paky, G = S0.w.Giulia;
    G.__SG_INDIETRO_NO = true;   // (prima prova Paky)
    P.__SG_INDIETRO_PROVA = true;
    await pausa(600);
    await aspettaG(P, true, "Sala, Paky");
    // il ‹ dell'host: la sua scelta; un altro «indietro» la chiude
    await indietro(P);
    if (!finestra(P)) no("nella Sala «indietro» di Paky non apre la scelta del ‹ («" + A.T(P).slice(0, 100) + "»)");
    var scelta = testoFin(P);
    await indietro(P);
    if (finestra(P)) no("un altro «indietro» non chiude «" + scelta + "»");
    if (!P.document.querySelector(".saletta-schermo")) no("Paky non è più nella Sala");
    if (!(A.vm(S).membri || []).some(function (m) { return m.nome === "Giulia"; })) no("Giulia non è più nella Sala");
    // la saletta del Tris
    var C = await A.lanciaDallaSala("Paky", S, "Tris");
    if (!await W.aspetta(function () { return A.vm(C).avvId && A.dentro(G); }, 8000)) no("Giulia non entra nella saletta del Tris");
    await pausa(600);
    await aspettaG(P, true, "saletta, Paky");
    // un foglio: «⚙️ Regole» dell'host
    var reg = [].filter.call(P.document.querySelectorAll(".saletta-schermo button"), function (b) { return /Regole/.test(b.textContent); })[0];
    var foglio = "niente ⚙️ Regole";
    if (reg) {
      reg.click(); await pausa(400);
      if (P.document.querySelector(".sl-velo")) {
        await indietro(P);
        if (P.document.querySelector(".sl-velo")) no("«indietro» non chiude il foglio delle regole");
        if (!P.document.querySelector(".saletta-schermo")) no("chiudendo il foglio si è lasciata la saletta");
        foglio = "foglio delle regole chiuso";
      }
    }
    await indietro(P);
    if (!/Cambia gioco/.test(testoFin(P)) || !/Chiudi la stanza/.test(testoFin(P))) no("nella saletta «indietro» di Paky non propone «Cambia gioco» e «Chiudi la stanza» («" + testoFin(P) + "»)");   // (14 dic 2026, #81: prima «Cambia gioco», poi «Chiudi la stanza»)
    await indietro(P);
    if (finestra(P)) no("un altro «indietro» non chiude la domanda");
    if (!P.document.querySelector(".saletta-schermo") || !A.dentro(G)) no("dopo la domanda chiusa la saletta non c'è più");
    // Giulia (Paky spento: la sua voce resta dov'è)
    P.__SG_INDIETRO_NO = true; G.__SG_INDIETRO_NO = false; G.__SG_INDIETRO_PROVA = true;
    await aspettaG(G, true, "saletta, Giulia");
    var riga = G.document.querySelector(".sl-regole-riga");
    var fG = "niente riga delle regole";
    if (riga && !riga.hidden) {
      riga.click(); await pausa(400);
      if (G.document.querySelector(".sl-velo")) {
        await indietro(G);
        if (G.document.querySelector(".sl-velo")) no("«indietro» di Giulia non chiude «Si gioca così»");
        fG = "«Si gioca così» chiuso";
      }
    }
    await indietro(G, 800);
    if (G.document.querySelector(".saletta-schermo") && /Tris/.test(A.T(G).slice(0, 60))) no("il ‹ di Giulia (uscire dalla saletta) non è stato fatto");
    return "Sala: «" + scelta.slice(0, 60) + "» aperta e chiusa; saletta: " + foglio + ", «Cambia gioco / Chiudi la stanza» aperta e chiusa; Giulia: " + fG + ", uscita dalla saletta (ora «" + A.T(G).slice(0, 40) + "»)";
  } });

  COPIONE.aggiungi("ind3", { nome: "Indietro: il Tris online (host e chi entra), mai fuori senza domanda", fai: async function () {
    var S0 = await A.salaConAmici(["Giulia"]), S = S0.S, P = S0.w.Paky, G = S0.w.Giulia;
    G.__SG_INDIETRO_NO = true;
    var C = await A.lanciaDallaSala("Paky", S, "Tris");
    if (!await W.aspetta(function () { return A.vm(C).avvId && A.dentro(G); }, 8000)) no("Giulia non entra nella saletta del Tris");
    W.clicca(P, /Comincia/, ".sl-go");
    if (!await W.aspetta(function () { return A.vm(C).fase === "gioco" && P.document.querySelector(".tr-cella") && G.document.querySelector(".tr-cella"); }, 8000)) no("il Tris non comincia");
    await pausa(700);
    var dom = [];
    for (var k = 0; k < 2; k++) {
      var w = k ? G : P, chi = k ? "Giulia" : "Paky";
      if (k) { P.__SG_INDIETRO_NO = true; G.__SG_INDIETRO_NO = false; }
      w.__SG_INDIETRO_PROVA = true;
      await aspettaG(w, true, "Tris, " + chi);
      await indietro(w);
      if (!finestra(w)) no("nel Tris «indietro» di " + chi + " non apre la domanda per uscire («" + A.T(w).slice(0, 100) + "»)");
      dom.push(chi + ": «" + testoFin(w).slice(0, 50) + "»");
      await indietro(w);
      if (finestra(w)) no("un altro «indietro» di " + chi + " non chiude la domanda");
      if (!w.document.querySelector(".tr-cella") || A.vm(C).fase !== "gioco") no("dopo la domanda chiusa " + chi + " non è più in partita");
      await aspettaG(w, true, "Tris dopo la domanda, " + chi);
    }
    // la fine della partita (niente ‹): Giulia «🏠 Torna in Sala»; Paky (tiene la Sala) «🎮 Cambia gioco»
    await A.trisFinoAllaFine(C, "Paky", "Giulia");
    if (!await W.aspetta(function () { return A.tastiFineDi(P).length && A.tastiFineDi(G).length; }, 8000)) no("la fine del Tris non arriva");
    await pausa(600);
    await indietro(G, 900);
    if (G.document.querySelector(".fine-tasti")) no("alla fine «indietro» di Giulia non fa niente (tasti: " + A.tastiFineDi(G).join(" | ") + ")");
    var doveG = A.T(G).slice(0, 50);
    // (Paky senza la cronologia: due telefoni non possono provarla insieme, si guarda cosa farebbe)
    var a = I(P).azione(); if (!a) no("alla fine per Paky «indietro» non ha niente da fare (uscirebbe dall'app)");
    a(); await pausa(900);
    if (P.document.querySelector(".fine-tasti")) no("alla fine «indietro» di Paky non fa niente");
    return dom.join("; ") + "; la partita resta; alla fine Giulia → «" + doveG + "», Paky → «" + A.T(P).slice(0, 50) + "»";
  } });

  COPIONE.aggiungi("ind4", { nome: "Indietro: fogli e finestre (✕ Chiudi, tocco fuori, Ho capito, stanza ferma, tocca per chiudere)", fai: async function () {
    var w = await apri("Paky", { x: 0 });
    if (!await W.aspetta(function () { return w.document.querySelector(".tessera"); }, 6000)) no("la home non si apre");
    await pausa(500);
    var d = w.document, n = { rifiuta: 0, ferma: 0, tocca: 0 };
    tab(w, /Novit/).click();
    if (!await W.aspetta(function () { return menuDi(w) === "novita"; }, 4000)) no("Novità non si apre");
    await aspettaG(w, true, "Novità");
    function velo(html, onfuori) {
      var v = d.createElement("div"); v.className = "sl-velo prova"; v.style.cssText = "position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.5);display:flex;align-items:flex-end";
      v.innerHTML = "<div class='sl-foglio' style='width:100%;background:#151a2e;padding:20px'>" + html + "</div>";
      if (onfuori) v.addEventListener("click", function (e) { if (e.target === v) v.remove(); });
      d.body.appendChild(v); return v;
    }
    // a) il ✕ «Chiudi» (e un ✕ «Rifiuta» accanto, che non si tocca mai)
    var a = velo("<button aria-label='Rifiuta' class='am-togli'>✕</button> <button aria-label='Chiudi' class='sl-foglio-x'>✕</button>");
    a.querySelector("[aria-label='Rifiuta']").onclick = function () { n.rifiuta++; };
    a.querySelector("[aria-label='Chiudi']").onclick = function () { a.remove(); };
    await pausa(100);
    var dbg = "fogli " + I(w).fogli().map(function (x) { return x.className; }).join(",") + " · tasto " + ((I(w).tastoChiudi(a) || {}).outerHTML || "nessuno") + " · G " + conG(w);
    await indietro(w);
    if (a.isConnected) no("il foglio col ✕ «Chiudi» resta aperto (" + dbg + ")");
    // b) solo il tocco fuori
    var b = velo("<p>niente tasti</p>", true);
    await indietro(w);
    if (b.isConnected) no("il foglio che si chiude toccando fuori resta aperto (" + I(w).diario.slice(-8).join(" | ") + ")");
    // c) la finestra «Ho capito 👍» (come il trasloco: niente tocco fuori)
    var c = d.createElement("div"); c.className = "conferma-sfondo"; c.innerHTML = "<div class='conferma-box' role='dialog'><div>Fatto</div><div class='conferma-tasti'><button class='btn btn-primario'>Ho capito 👍</button></div></div>";
    c.querySelector("button").onclick = function () { c.remove(); }; d.body.appendChild(c);
    await indietro(w);
    if (c.isConnected) no("la finestra «Ho capito 👍» resta aperta");
    // d) la stanza ferma: il suo «🏠 Torna alla home»
    var f = d.createElement("div"); f.className = "sg-ferma"; f.setAttribute("role", "dialog");
    f.style.cssText = "position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.7)";
    f.innerHTML = "<div class='sg-ferma-box'><h2>Ferma</h2><button class='btn btn-primario'>🏠 Torna alla home</button></div>";
    f.querySelector("button").onclick = function () { n.ferma++; f.remove(); }; d.body.appendChild(f);
    await indietro(w);
    if (n.ferma !== 1 || f.isConnected) no("sulla stanza ferma «indietro» non tocca «Torna alla home»");
    // e) dentro la schermata: la scheda «tocca per chiudere»
    var p = d.createElement("div"); p.className = "st-pag live on"; p.style.cssText = "position:absolute;left:10px;top:120px;width:300px;height:300px;background:#222";
    p.onclick = function () { n.tocca++; p.classList.remove("on", "live"); };
    schermo(w).appendChild(p);
    await indietro(w);
    if (n.tocca !== 1) no("la scheda «tocca per chiudere» non si chiude");
    p.remove();
    if (n.rifiuta) no("«indietro» ha toccato un ✕ «Rifiuta»");
    // f) una pillola piccola non conta: «indietro» fa il ‹ di Novità
    var pil = d.createElement("div"); pil.className = "sg-pillole"; pil.style.cssText = "position:fixed;left:20px;bottom:20px;width:120px;height:30px"; d.body.appendChild(pil);
    await indietro(w);
    if (!await W.aspetta(function () { return inHome(w); }, 3000)) no("con una pillola in basso «indietro» non fa il ‹ di Novità");
    pil.remove();
    await aspettaG(w, false, "home");
    return "✕ Chiudi, tocco fuori, Ho capito 👍, stanza ferma, tocca per chiudere; ✕ Rifiuta mai toccato; pillola ignorata → home";
  } });

  COPIONE.aggiungi("ind5", { nome: "Indietro: Indovina il prezzo col Bot (uscita del gioco, conferma del core, finto iPhone)", fai: async function () {
    var w = await apri("Paky", { x: 0, spiaPrezzo: true });
    var tess = await W.aspetta(function () { return [].filter.call(w.document.querySelectorAll(".tessera"), function (t) { return /Prezzo è Giusto|Indovina il prezzo/i.test(t.textContent); })[0]; }, 6000);
    if (!tess) no("in home non c'è Indovina il prezzo");
    tess.click(); await pausa(400);
    if (!W.clicca(w, /Contro il Bot/)) no("non c'è «Contro il Bot»");
    if (!await W.aspetta(function () { return w.__prezzoH && w.__prezzoH.fase !== "lobby" && w.document.querySelector(".stp-esci, .st-esci"); }, 8000)) no("la partita col Bot non parte");
    await pausa(800);
    await aspettaG(w, true, "Prezzo col Bot");
    await indietro(w);
    if (!/Uscire dalla partita/.test(testoFin(w))) no("nel Prezzo «indietro» non apre «Uscire dalla partita?» («" + testoFin(w) + "»)");
    await indietro(w);
    if (finestra(w)) no("un altro «indietro» non chiude la domanda");
    if (inHome(w) || !w.__prezzoH || w.__prezzoH.fase === "fine") no("dopo la domanda chiusa la partita non c'è più");
    // senza un'uscita visibile: la conferma del core
    var st = w.document.createElement("style"); st.textContent = ".stp-esci,.st-esci{display:none !important}"; w.document.head.appendChild(st);
    await pausa(100);
    await indietro(w);
    var tf = testoFin(w);
    if (!/Uscire dalla partita/.test(tf) || !/si perde/.test(tf)) no("senza uscita visibile non c'è la conferma del core («" + tf + "»)");
    await indietro(w);
    if (finestra(w)) no("la conferma del core non si chiude");
    st.remove();
    // finto iPhone: nel Prezzo (si trascina il dito) niente voce
    w.__SG_INDIETRO_IOS = true; I(w).sync(); await pausa(300);
    await aspettaG(w, false, "finto iPhone nel Prezzo");
    w.__SG_INDIETRO_IOS = false; I(w).sync(); await pausa(300);
    await aspettaG(w, true, "di nuovo Android nel Prezzo");
    // «Esci» davvero: home e la voce se ne va
    await indietro(w);
    var si = [].filter.call((finestra(w) || w.document).querySelectorAll(".btn-rosso"), function (b) { return /Esci/.test(b.textContent); })[0];
    if (!si) no("nella domanda non c'è «Esci»");
    await pausa(800); si.click();
    if (!await W.aspetta(function () { return inHome(w); }, 4000)) no("«Esci» non porta alla home");
    await aspettaG(w, false, "home dopo Esci");
    return "«Uscire dalla partita?» aperta e chiusa; senza uscita la conferma del core; finto iPhone niente voce; Esci → home senza voce";
  } });

  COPIONE.aggiungi("ind6", { nome: "Indietro: il link #sala= (niente #, niente hashchange) e il finto iPhone nella Sala", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, salaSempre: true });
    var S = await A.apriSalaNuova("Paky");
    var cambi = 0;
    var G = await apri("Giulia", { hash: "sala=" + S, x: 185, salaSempre: true, prima: function (w2) { w2.addEventListener("hashchange", function () { cambi++; }); } });
    if (!await W.aspetta(function () { return ((A.vm(S).membri) || []).length === 2; }, 10000)) no("Giulia non entra nella Sala dal link");
    if (G.location.hash) no("dopo il link l'indirizzo ha ancora il # (" + G.location.hash + ")");
    await aspettaG(G, true, "Sala, Giulia");
    if (G.location.hash) no("con la voce in più l'indirizzo ha il #");
    // finto iPhone: nella Sala la voce resta (non è un gioco)
    G.__SG_INDIETRO_IOS = true; I(G).sync(); await pausa(300);
    await aspettaG(G, true, "finto iPhone nella Sala");
    G.__SG_INDIETRO_IOS = false;
    await indietro(G, 900);
    if (G.document.querySelector(".saletta-schermo")) no("«indietro» di Giulia nella Sala non fa il ‹ (esce dalla Sala)");
    if (!await W.aspetta(function () { return !((A.vm(S).membri) || []).some(function (m) { return m.nome === "Giulia"; }); }, 5000)) no("per Paky Giulia è ancora nella Sala");
    if (G.location.hash) no("dopo «indietro» l'indirizzo ha il # (" + G.location.hash + ")");
    if (cambi) no("ci sono stati " + cambi + " hashchange");
    if (!inHome(G)) no("Giulia uscita dalla Sala non è in home («" + A.T(G).slice(0, 80) + "»)");
    await aspettaG(G, false, "Giulia in home");
    return "link #sala= tolto dall'indirizzo, voce in più senza #, nessun hashchange; «indietro» = ‹ della Sala (Giulia esce, in home la voce se ne va)";
  } });
})();
