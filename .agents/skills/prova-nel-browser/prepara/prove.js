// 🧩 «PREPARIAMO LA PARTITA» (6 dic 2026, dal Cervello: il proprietario ha visto i fogli e ha detto «vai»). Si carica dopo copione-prova.js:
//   prova.js --porta 8971 --carica prepara/prove.js --prova pp1,pp2,pp3,pp4,pp5,pp6,pp7
// pp1: sullo stesso telefono (La Patata Bollente, dalla tessera della home): una schermata sola, la testata (nome, «Prepariamo la partita»),
//      niente «La sala», chi gioca in fila col «+», l'amico nuovo col gettone dell'animaletto, «Comincia» spento finché manca qualcuno,
//      le regole fini in «⚙️ Altre regole» (aperte da sole se ci stanno), il conto delle cambiate (anche quelle nascoste da un'altra scelta), tutto senza scorrere
//      a 360x780, la partita parte.
// pp2: i giochi che guardano quanti siete: un gioco finto con una scelta e la stima «In N»: aggiungere e togliere qualcuno NON cancella la
//      scelta fatta, la stima si rifà (aiuti.alCambioGiocatori, aiuti.giocatori vivo); le regole di partenza senza la memoria del telefono.
// pp3: online nella Sala (La Patata Bollente): la saletta con la testata e il codice della Sala GRANDE (lo stesso del codice vero), anche
//      sul telefono dell'amico; (dal 30 dic 2026) la fila dei gettoni e le regole sotto: chi ospita cambia «2 vite», l'amica la vede uguale,
//      illuminata e non toccabile.
// pp4: «Contro il Bot» (Tris) con la testata e le regole nei riquadri; con l'interruttore spento (window.__prepara = "no") un gioco torna com'era (La sala di prima).
// pp5: Indovina il prezzo sullo stesso telefono in 3: formato e durata in vista, le categorie (10 riquadri) in «Altre regole»; «Si può sforare?» (solo col formato «Solo il prezzo»)
//      sparisce tutto quando il gioco lo nasconde, anche la sua frase, e ricompare cambiando formato.
// pp6: «⚙️ Altre regole» APERTE da sole se aperte ci stanno senza scorrere (Patata a 360x780), chiuse se no (360x600, Indovina il
//      prezzo); si rimisura quando cambia la misura dello schermo, mai a un tocco; chiuse a mano restano chiuse.
// pp7: il gruppo 3 a 360x780 in 4: Nomi, Cose e Città (categorie fitte in vista, niente «Tutte», i pacchetti nei loro gruppi che si aprono
//      in «Altre regole»), Lunghezza d'Onda (i temi fitti in vista, «Si vince a» in «Altre regole»), La linea del tempo («Carte da piazzare»
//      su una riga, Epoca e ricordi col loro tasto in «Altre regole»): nessuna parola che esce dal gettone, una schermata sola.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  function misura(nome, L, H) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = H + "px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  }
  function q(P, s) { return P.document.querySelector(s); }
  function qa(P, s) { return [].slice.call(P.document.querySelectorAll(s)); }
  function tx(n) { return n ? (n.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function chip(P, dentro, testo) {
    var l = qa(P, dentro + " .modo-chip, " + dentro + " .cat-chip");
    return l.filter(function (c) { return tx(c.querySelector(".mt") || c) === testo; })[0] || l.filter(function (c) { return tx(c).indexOf(testo) >= 0; })[0];
  }
  async function conto(P, atteso, cosa) {
    var ok = await W.aspetta(function () { var n = q(P, ".pp-altre-n"); return n && tx(n) === atteso; }, 3000);
    if (!ok) no(cosa + ": «Altre regole» dice «" + tx(q(P, ".pp-altre-n")) + "», doveva dire «" + atteso + "»");
  }
  // «⚙️ Altre regole»: aperte o chiuse col tocco del giocatore (se il gioco le ha già aperte da solo, niente tocco)
  async function altre(P, su, dentro) {
    var Ar = q(P, (dentro || "") + " .pp-altre"); if (!Ar) no("niente «Altre regole»");
    if (Ar.classList.contains("aperta") !== su) { Ar.querySelector(".pp-altre-t").click(); await W.dorme(150); }
    if (Ar.classList.contains("aperta") !== su) no("«Altre regole» non si " + (su ? "aprono" : "chiudono"));
    return Ar;
  }
  function sta(P, cosa) {
    var C = q(P, ".schermata.pp > .contenuto"); if (!C) no(cosa + ": niente schermata nuova");
    if (C.scrollHeight > C.clientHeight + 2) no(cosa + ": si scorre (" + C.scrollHeight + " px in " + C.clientHeight + ")");
  }

  COPIONE.aggiungi("pp1", { nome: "Prepariamo la partita: sullo stesso telefono, una schermata sola (Patata)", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true });
    misura("Paky", 360, 780); await W.dorme(300);
    var g = P.SGCuore.giocoDa("patata");
    var tess = await W.aspetta(function () { return qa(P, ".tessera").filter(function (t) { return tx(t.querySelector("h2")) === g.nome; })[0]; }, 6000);
    if (!tess) no("non trovo la tessera della Patata");
    tess.click();
    // «Come giocate?» → «Su questo telefono»
    if (!await W.aspetta(function () { return W.clicca(P, /Su questo telefono/); }, 6000)) no("niente «Su questo telefono»");
    if (!await W.aspetta(function () { return q(P, ".schermata.pp .pp-gente"); }, 15000)) no("niente schermata nuova («" + T(P).slice(0, 160) + "»)");
    if (/La sala/.test(tx(q(P, ".schermata .testa")))) no("c'è ancora «La sala»");
    if (tx(q(P, ".pp-nome")) !== g.nome) no("la testata non dice il nome del gioco: «" + tx(q(P, ".pp-nome")) + "»");
    if (!/Prepariamo la partita/i.test(tx(q(P, ".pp-passo")))) no("la testata non dice «Prepariamo la partita»");
    if (!q(P, ".pp-amb")) no("niente sfondo dalla copertina");
    if (qa(P, ".pp-g").length !== 1) no("all'inizio in fila doveva esserci solo il profilo (" + qa(P, ".pp-g").length + ")");
    var com = qa(P, ".piede .btn-primario").filter(function (b) { return /Comincia/.test(tx(b)); })[0];
    if (!com || !com.disabled) no("«Comincia» doveva essere spento con un giocatore solo");
    // l'amico nuovo dal «+»
    q(P, ".pp-piu").click();
    var campo = await W.aspetta(function () { return q(P, ".pp-foglio input[type=text]"); }, 3000);
    if (!campo) no("il «+» non apre il foglio");
    campo.value = "Giulia"; campo.dispatchEvent(new P.Event("input", { bubbles: true }));
    if (!W.clicca(P, /^Aggiungi$/, ".pp-foglio button")) no("niente «Aggiungi» nel foglio");
    await W.dorme(200);
    var gg = qa(P, ".pp-g");
    if (gg.length !== 2 || tx(gg[1].querySelector(".pp-n")) !== "Giulia") no("Giulia non è in fila (" + gg.map(tx).join(", ") + ")");
    if (!gg[1].querySelector(".pp-disco svg")) no("il gettone di Giulia non c'è");
    var em = P.SGCuore.gruppo[1] && P.SGCuore.gruppo[1].emoji;
    if (P.SGCuore.prepara.EMO.indexOf(em) < 0) no("Giulia non ha un animaletto (" + em + ")");
    if (com.disabled) no("«Comincia» doveva accendersi in due");
    // «Altre regole»: a 360x780 ci stanno, quindi sono APERTE da sole; nessuna cambiata, tutto senza scorrere
    var Ar = q(P, ".pp-altre");
    if (!Ar) no("niente «Altre regole»");
    if (!await W.aspetta(function () { return Ar.classList.contains("aperta"); }, 2000)) no("a 360x780 «Altre regole» ci stanno: dovevano essere aperte da sole");
    if (!chip(P, ".pp-regole > .pp-riq", "Anche difficili")) no("le categorie dovevano restare in vista");
    await conto(P, "", "all'inizio");
    sta(P, "360x780");
    // si cambia, si conta
    var vite3 = chip(P, ".pp-altre-c", "3"); if (!vite3) no("niente «3» nelle vite"); vite3.click();
    await conto(P, "· 1 cambiata", "le vite a 3");
    var seg = chip(P, ".pp-altre-c", "Segreta"); if (!seg) no("niente «Segreta»"); seg.click();
    await conto(P, "· 2 cambiate", "la miccia segreta");
    // con la miccia segreta il tempo non serve: si nasconde (e non si conta)
    var tempo = qa(P, ".pp-altre-c > .pp-riq").filter(function (r) { return /Tempo per passarla/.test(tx(r.querySelector(".etichetta"))); })[0];
    if (!tempo) no("il tempo per passarla non è in «Altre regole»");
    if (!await W.aspetta(function () { return tempo.hidden; }, 2000)) no("con la miccia segreta il tempo doveva sparire");
    chip(P, ".pp-altre-c", "A vista").click();
    await conto(P, "· 1 cambiata", "la miccia di nuovo a vista");
    if (!await W.aspetta(function () { return !tempo.hidden; }, 2000)) no("con la miccia a vista il tempo doveva tornare");
    await altre(P, false);
    if (P.getComputedStyle(Ar.querySelector(".pp-altre-c")).display !== "none") no("le regole fini si vedono da chiuse");
    await conto(P, "· 1 cambiata", "da chiuse");
    // si parte
    com.click();
    if (!await W.aspetta(function () { return !q(P, ".pp-gente"); }, 8000)) no("«Comincia» non fa partire la partita");
    var imp = P.SGCuore.ultimaPartita ? P.SGCuore.ultimaPartita.impostazioni : null;
    return "una schermata, Giulia col gettone, «Altre regole · 1 cambiata», la partita parte" + (imp ? " (vite " + imp.vite + ")" : "");
  } });

  COPIONE.aggiungi("pp2", { nome: "Prepariamo la partita: aggiungere qualcuno non cancella le scelte", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true, prima: function (w) {
      w.__prepara = "tutti";
      try { w.localStorage.setItem("sg-finto-pp-round", "7"); } catch (e) {}
      w.SG.registra({ id: "finto-pp", nome: "Gioco finto", icona: "🧪", categoria: "festa", giocatoriMin: 2, giocatoriMax: 8,
        modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "prova", amici: true }],
        impostazioni: function (box, dove, a) {
          var el = a.el, mem = null; try { mem = w.localStorage.getItem("sg-finto-pp-round"); } catch (e) {}
          dove.round = mem ? +mem : 3; dove.extra = false;
          var stima = el("p", { class: "modulo-nota pp-stima" });
          function agg() { stima.textContent = "In " + a.giocatori.length + " circa " + (a.giocatori.length * dove.round) + " minuti"; }
          box.appendChild(el("div", { class: "etichetta", text: "Quanti round" }));
          var gr = el("div", { class: "modo-griglia" });
          [3, 5, 7].forEach(function (n) {
            var b = el("button", { class: "modo-chip" + (dove.round === n ? " attiva" : ""), onclick: function () { dove.round = n; [].forEach.call(gr.children, function (c) { c.classList.toggle("attiva", c === b); }); agg(); } }, [ el("div", { class: "mt", text: String(n) }) ]);
            gr.appendChild(b);
          });
          box.appendChild(gr); box.appendChild(stima); agg();
          if (a.alCambioGiocatori) a.alCambioGiocatori(agg);
          [["Bonus", "extra"], ["Malus", "malus"]].forEach(function (x) {
            box.appendChild(el("div", { class: "etichetta", text: x[0] }));
            var g2 = el("div", { class: "modo-griglia" });
            [["Sì", true], ["No", false]].forEach(function (v) { var b = el("button", { class: "modo-chip" + (v[1] === !!dove[x[1]] ? " attiva" : ""), onclick: function () { dove[x[1]] = v[1]; [].forEach.call(g2.children, function (c) { c.classList.toggle("attiva", c === b); }); } }, [ el("div", { class: "mt", text: v[0] }) ]); g2.appendChild(b); });
            box.appendChild(g2);
          });
        },
        avvia: function (t) { t.schermata({ titolo: "Gioco finto" }); }
      });
    } });
    misura("Paky", 360, 780); await W.dorme(300);
    var C = P.SGCuore, g = C.giocoDa("finto-pp");
    C.gruppo.splice(0, C.gruppo.length); C.gruppo.push({ nome: "Paky", emoji: "🙂" }, { nome: "Giulia", emoji: "🦊" });
    C.schermataSala(g, { modo: "telefono" });
    if (!await W.aspetta(function () { return q(P, ".schermata.pp .pp-stima"); }, 8000)) no("niente schermata nuova del gioco finto");
    // la memoria del telefono diceva 7: in vista il 7, e «Altre regole» non c'è (ce n'è una sola fine... anzi due: Bonus e Malus)
    var attivo = function () { return tx(q(P, ".pp-scelte .modo-chip.attiva")); };
    if (attivo() !== "7") no("la regola ricordata (7) non c'è: «" + attivo() + "»");
    if (!/In 2 circa 14/.test(tx(q(P, ".pp-stima")))) no("la stima di partenza è sbagliata: «" + tx(q(P, ".pp-stima")) + "»");
    chip(P, ".pp-scelte", "5").click(); await W.dorme(100);
    // un amico in più dal «+»
    q(P, ".pp-piu").click();
    var campo = await W.aspetta(function () { return q(P, ".pp-foglio input[type=text]"); }, 3000);
    campo.value = "Luca"; W.clicca(P, /^Aggiungi$/, ".pp-foglio button"); await W.dorme(200);
    if (attivo() !== "5") no("aggiungendo Luca la scelta è cambiata: «" + attivo() + "»");
    if (!/In 3 circa 15/.test(tx(q(P, ".pp-stima")))) no("la stima non si è rifatta: «" + tx(q(P, ".pp-stima")) + "»");
    // e uno in meno
    qa(P, ".pp-g")[1].click();
    if (!await W.aspetta(function () { return W.clicca(P, /^Togli$/, ".pp-foglio button"); }, 3000)) no("niente «Togli»");
    await W.dorme(200);
    if (attivo() !== "5") no("togliendo Giulia la scelta è cambiata: «" + attivo() + "»");
    if (!/In 2 circa 10/.test(tx(q(P, ".pp-stima")))) no("la stima non si è rifatta dopo «Togli»: «" + tx(q(P, ".pp-stima")) + "»");
    // la memoria: ancora 7 (le regole di partenza si disegnano senza leggerla e senza scriverla)
    if (P.localStorage.getItem("sg-finto-pp-round") !== "7") no("la memoria del telefono è cambiata");
    // «Altre regole» (Bonus e Malus): conta le cambiate rispetto alle regole di partenza
    var Ar = q(P, ".pp-altre"); if (!Ar) no("niente «Altre regole» (Bonus e Malus)");
    await conto(P, "", "all'inizio");
    await altre(P, true);
    chip(P, ".pp-altre-c", "Sì").click();
    await conto(P, "· 1 cambiata", "Bonus sì");
    return "la scelta resta (5) con 3 e con 2, la stima si rifà, la memoria non si tocca, il conto delle cambiate";
  } });

  COPIONE.aggiungi("pp3", { nome: "Prepariamo la partita: online, la saletta col codice grande e la finestra delle regole", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, salaSempre: true, senzaVecchiaSala: true });
    misura("Paky", 360, 780); await W.dorme(300);
    var C = P.SGCuore, g = C.giocoDa("patata");
    C.sceltoModo(g, { modo: "online" });
    var cod = await W.aspetta(function () { var c = C.sala && C.sala.codice; return c && /^[A-Z0-9]{4}$/.test(c) ? c : null; }, 15000);
    if (!cod) no("la Sala non si apre");
    if (!await W.aspetta(function () { return q(P, ".saletta-schermo.pp .pp-cod"); }, 5000)) { C.salaPreparaGioco(g); }
    var cd = await W.aspetta(function () { return q(P, ".saletta-schermo.pp .pp-cod"); }, 8000);
    if (!cd) no("la saletta non ha il codice nella testata («" + T(P).slice(0, 160) + "»)");
    if (tx(cd) !== cod) no("il codice nella testata («" + tx(cd) + "») non è quello della Sala (" + cod + ")");
    var fs = parseFloat(P.getComputedStyle(cd).fontSize); if (fs < 24) no("il codice non è grande (" + fs + " px)");
    var G = await W.apriTel("Giulia", { x: 200, hash: "sala=" + cod, salaSempre: true, senzaVecchiaSala: true });
    var cg = await W.aspetta(function () { return q(G, ".saletta-schermo.pp .pp-cod"); }, 15000);
    if (!cg || tx(cg) !== cod) no("l'amica non vede il codice nella testata (" + tx(cg) + ")");
    // 🧩 (30 dic 2026) le regole stanno nella saletta, sotto la fila dei gettoni: chi ospita le cambia lì, l'amica le vede uguali e non le tocca
    if (!q(P, ".saletta-schermo.sl-fila")) {
      // (con la saletta di prima: la finestra «⚙️ Regole»)
      if (!await W.aspetta(function () { return W.clicca(P, /Regole/, ".sl-regole"); }, 5000)) no("niente «⚙️ Regole»");
      if (!await W.aspetta(function () { return q(P, ".pp-finestra .pp-regole"); }, 5000)) no("la finestra delle regole non è quella nuova");
      await altre(P, true, ".pp-finestra");
      chip(P, ".pp-finestra .pp-altre-c", "2").click();
      await conto(P, "· 1 cambiata", "due vite");
      W.clicca(P, /Fatto/, ".pp-finestra button"); await W.dorme(300);
      return "codice " + cod + " grande (" + fs + " px) per tutti e due, la finestra delle regole (saletta di prima)";
    }
    if (q(P, ".sf-reg .pp-regole .pp-riq") == null) no("chi ospita non ha le regole nei riquadri sotto i gettoni");
    if (!q(P, ".sf-fila .sf-g")) no("niente fila di gettoni");
    if (!await W.aspetta(function () { return qa(P, ".sf-fila .sf-g").length === 2 && qa(G, ".sf-fila .sf-g").length === 2; }, 8000)) no("nella fila non sono in 2");
    var corona = q(P, ".sf-fila .sf-g .sf-cor"); if (!corona) no("chi ospita non è segnato");
    if (!await W.aspetta(function () { return q(G, ".sf-reg .sf-sola .pp-riq"); }, 8000)) no("l'amica non vede le regole nei riquadri");
    if (P.getComputedStyle(q(G, ".sf-sola .pp-riq")).pointerEvents !== "none") no("l'amica può toccare le regole");
    if (q(P, ".pp-finestra")) no("si è aperta una finestra");
    await altre(P, true, ".sf-reg");
    await conto(P, "", "nella saletta");
    chip(P, ".sf-reg .pp-altre-c", "2").click();
    await conto(P, "· 1 cambiata", "due vite");
    // l'amica: la stessa scelta accesa, e il riquadro che si illumina
    var ok = await W.aspetta(function () { var c = chip(G, ".sf-reg .pp-altre-c", "2"); return c && c.classList.contains("attiva"); }, 6000);
    if (!ok) no("l'amica non vede la regola cambiata («2» non acceso)");
    var luce = await W.aspetta(function () { return q(G, ".sf-reg .pp-riq.sf-acceso"); }, 3000);
    if (!luce) no("il riquadro cambiato non si illumina dall'amica");
    // l'amica tocca un'altra scelta: non cambia niente
    var c3 = chip(G, ".sf-reg .pp-altre-c", "3"); if (c3) { c3.click(); await W.dorme(400); if (!chip(G, ".sf-reg .pp-altre-c", "2").classList.contains("attiva")) no("l'amica ha cambiato una regola"); }
    if (!chip(P, ".sf-reg .pp-altre-c", "2").classList.contains("attiva")) no("chi ospita ha perso la scelta");
    return "codice " + cod + " grande (" + fs + " px) per tutti e due, fila coi gettoni (chi ospita segnato), le regole sotto: «2 vite» arriva all'amica uguale, illuminata e non toccabile";
  } });

  COPIONE.aggiungi("pp4", { nome: "Prepariamo la partita: Contro il Bot (Tris) e l'interruttore spento", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true });
    misura("Paky", 360, 780); await W.dorme(300);
    var C = P.SGCuore;
    C.sceltoModo(C.giocoDa("tris"), { modo: "bot" });
    if (!await W.aspetta(function () { return q(P, ".schermata.pp .pp-regole"); }, 10000)) no("Contro il Bot: niente schermata nuova («" + T(P).slice(0, 160) + "»)");
    if (q(P, ".pp-gente")) no("contro il Bot non serve la fila di chi gioca");
    if (!/Regole/.test(tx(q(P, ".pp-passo")))) no("la testata contro il Bot non dice «Regole»: «" + tx(q(P, ".pp-passo")) + "»");
    if (!chip(P, ".pp-regole", "Difficile") && !chip(P, ".pp-regole", "Medio")) no("la bravura del Bot non si vede");
    sta(P, "Tris contro il Bot");
    // l'interruttore spento: «La sala» di prima (la Linea del tempo; dal gruppo 3 tutti i giochi sono passati, tranne Lanterne)
    var tl = C.giocoDa("timeline");
    if (!C.prepara.on(tl)) no("la Linea del tempo doveva essere passata (gruppo 3)");
    P.__prepara = "no";
    if (C.prepara.on(tl)) no("con window.__prepara = no la Linea del tempo resta nuova");
    C.gruppo.splice(0, C.gruppo.length); C.gruppo.push({ nome: "Paky", emoji: "🙂" });
    C.schermataSala(tl, { modo: "telefono" });
    if (!await W.aspetta(function () { return q(P, ".sala-riga input"); }, 6000)) no("la Linea del tempo doveva avere «La sala» di prima");
    if (q(P, ".schermata.pp")) no("la Linea del tempo ha la testata nuova");
    P.__prepara = "";
    return "Tris contro il Bot nuovo, la Linea del tempo passata e, con l'interruttore spento, com'era";
  } });
  COPIONE.aggiungi("pp5", { nome: "Prepariamo la partita: Indovina il prezzo, formato in vista e niente riquadri vuoti", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true });
    misura("Paky", 360, 780); await W.dorme(300);
    var C = P.SGCuore, g = C.giocoDa("prezzo");
    C.gruppo.splice(0, C.gruppo.length); [["Paky", "🙂"], ["Giulia", "🦊"], ["Marco", "🐯"]].forEach(function (p) { C.gruppo.push({ nome: p[0], emoji: p[1] }); });
    C.schermataPreGioco(g, { modo: "telefono" });
    if (!await W.aspetta(function () { return q(P, ".schermata.pp .pp-regole .pp-altre"); }, 10000)) no("niente schermata nuova con «Altre regole» («" + T(P).slice(0, 160) + "»)");
    await W.dorme(400);
    var riq = qa(P, ".pp-regole .pp-riq").filter(function (r) { return !r.classList.contains("pp-altre"); });
    function di(re) { return riq.filter(function (r) { return re.test(tx(r.querySelector(":scope > .etichetta"))); })[0]; }
    var cat = di(/categorie/i), form = di(/^formato/i), sf = di(/sforare/i);
    if (!cat || !cat.closest(".pp-altre")) no("le categorie (10 riquadri) dovevano stare in «Altre regole», se no si scorre");
    if (!form || form.closest(".pp-altre")) no("il formato doveva restare in vista");
    if (!sf) no("non trovo «Si può sforare?»");
    // il formato «Come in TV» nasconde «Si può sforare?»: il riquadro sparisce tutto (anche la sua frase)
    if (sf.offsetHeight > 0 || P.getComputedStyle(sf).display !== "none") no("«Si può sforare?» col formato «Come in TV»: il riquadro si vede ancora (" + tx(sf) + ")");
    sta(P, "Indovina il prezzo in 3");
    if (q(P, ".pp-altre").classList.contains("aperta")) no("Indovina il prezzo aperto si scorre: «Altre regole» dovevano restare chiuse");
    await altre(P, true); await W.dorme(150);
    if (sf.offsetHeight > 0) no("aperte le Altre regole, «Si può sforare?» si vede col formato «Come in TV»");
    // «Solo il prezzo»: ricompare, e il conto dice 1 cambiata
    var solo = chip(P, ".pp-regole", "🎯 Solo il prezzo"); if (!solo) no("niente «Solo il prezzo»");
    solo.click(); await W.dorme(300);
    if (!(sf.offsetHeight > 0)) no("con «Solo il prezzo» «Si può sforare?» doveva ricomparire");
    if (/sopra o sotto/.test(tx(q(P, ".pp-regole")).split("Altre regole")[0] || "")) no("la frase di «Si può sforare?» sta fuori dal suo riquadro");
    solo = chip(P, ".pp-regole", "📺 Come in TV"); if (solo) solo.click(); await W.dorme(300);
    if (sf.offsetHeight > 0) no("tornati a «Come in TV», «Si può sforare?» si vede ancora");
    return "formato in vista, categorie in Altre regole; «Si può sforare?» sparisce e torna col formato";
  } });
  COPIONE.aggiungi("pp6", { nome: "Prepariamo la partita: «Altre regole» aperte se ci stanno, chiuse se si scorre, il tocco vale per quella volta", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true });
    var C = P.SGCuore, g = C.giocoDa("patata");
    async function apri(L, H) {
      misura("Paky", L, H); await W.dorme(300);
      C.gruppo.splice(0, C.gruppo.length); [["Paky", "🙂"], ["Giulia", "🦊"], ["Marco", "🐯"]].forEach(function (p) { C.gruppo.push({ nome: p[0], emoji: p[1] }); });
      C.schermataPreGioco(g, { modo: "telefono" });
      if (!await W.aspetta(function () { return q(P, ".schermata.pp .pp-altre"); }, 8000)) no("niente «Altre regole» (" + L + "x" + H + ")");
      await W.dorme(700);
      return q(P, ".schermata.pp .pp-altre");
    }
    // 360x780: ci stanno, aperte da sole e niente si scorre
    var Ar = await apri(360, 780);
    if (!Ar.classList.contains("aperta")) no("a 360x780 «Altre regole» dovevano essere aperte");
    sta(P, "360x780 con «Altre regole» aperte");
    // lo schermo diventa basso (senza toccare niente): si chiudono da sole
    misura("Paky", 360, 600); await W.dorme(700);
    if (Ar.classList.contains("aperta")) no("a 360x600 aperte si scorrerebbe: dovevano chiudersi da sole");
    misura("Paky", 360, 780); await W.dorme(700);
    if (!Ar.classList.contains("aperta")) no("tornato a 360x780, dovevano riaprirsi da sole");
    // un tocco su un'altra scelta non le muove
    var vite = chip(P, ".pp-altre-c", "2"); if (vite) { vite.click(); await W.dorme(500); }
    if (!Ar.classList.contains("aperta")) no("un tocco su una regola le ha chiuse");
    // il tocco del giocatore vale per quella volta: chiuse a mano restano chiuse anche se lo schermo cambia
    await altre(P, false);
    misura("Paky", 360, 800); await W.dorme(700);
    if (Ar.classList.contains("aperta")) no("chiuse a mano, si sono riaperte da sole");
    // 360x640: la schermata nuova parte chiusa (aperte si scorrerebbe)
    var A2 = await apri(360, 600);
    if (A2.classList.contains("aperta")) no("a 360x600 «Altre regole» dovevano partire chiuse");
    sta(P, "360x600 con «Altre regole» chiuse");
    // Indovina il prezzo (categorie in Altre regole): a 360x780 chiuse
    C.gruppo.splice(1);
    misura("Paky", 360, 780); await W.dorme(300);
    C.gruppo.push({ nome: "Giulia", emoji: "🦊" });
    C.schermataPreGioco(C.giocoDa("prezzo"), { modo: "telefono" });
    if (!await W.aspetta(function () { return q(P, ".schermata.pp .pp-altre"); }, 8000)) no("Indovina il prezzo: niente «Altre regole»");
    await W.dorme(700);
    if (q(P, ".schermata.pp .pp-altre").classList.contains("aperta")) no("Indovina il prezzo a 360x780: aperte si scorre, dovevano restare chiuse");
    return "Patata aperte a 360x780 e chiuse a 360x600 (anche cambiando misura), il tocco del giocatore resta; Indovina il prezzo chiuse";
  } });
  COPIONE.aggiungi("pp7", { nome: "Prepariamo la partita: il gruppo 3 (categorie fitte, gruppi che si aprono, «− 5 +» su una riga)", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: true });
    misura("Paky", 360, 780); await W.dorme(300);
    var C = P.SGCuore, fatti = [];
    async function apri(id) {
      C.gruppo.splice(0, C.gruppo.length); [["Paky", "🙂"], ["Giulia", "🦊"], ["Marco", "🐯"], ["Sara", "🦄"]].forEach(function (p) { C.gruppo.push({ nome: p[0], emoji: p[1] }); });
      [].forEach.call(P.document.querySelectorAll(".schermata.pp"), function (s) { s.classList.add("vecchia-pp7"); });
      C.schermataPreGioco(C.giocoDa(id), { modo: "telefono" });
      if (!await W.aspetta(function () { return q(P, ".schermata.pp:not(.vecchia-pp7) .pp-regole .pp-altre"); }, 10000)) no(id + ": niente schermata nuova con «Altre regole» («" + T(P).slice(0, 160) + "»)");
      await W.dorme(1500);   // (le parole lunghe si misurano quando il carattere è arrivato)
      return q(P, ".schermata.pp:not(.vecchia-pp7) .pp-regole");
    }
    function riqDi(box, re) { return [].filter.call(box.querySelectorAll(".pp-riq"), function (r) { var e = r.querySelector(":scope > .etichetta, :scope > details > summary.etichetta"); return e && re.test(tx(e)); })[0]; }
    function senzaParoleRotte(box, cosa) {
      [].forEach.call(box.querySelectorAll(".pp-fitto > .cat-chip"), function (c) {
        var t = [].filter.call(c.children, function (x) { return x.tagName === "SPAN" && !/\b(ci|spunta)\b/.test(x.className); })[0];
        if (t && t.scrollWidth > t.clientWidth + 1) no(cosa + ": «" + tx(t) + "» esce dal suo gettone (" + t.scrollWidth + " px in " + t.clientWidth + ", " + c.className + ")");
      });
    }
    // Nomi, Cose e Città: le categorie classiche fitte e in vista, niente «Tutte» (massimo 8), i pacchetti nei loro <details> interi
    var B = await apri("nomicose");
    var cl = riqDi(B, /categorie classiche/i);
    if (!cl || cl.closest(".pp-altre")) no("Nomi, Cose e Città: le categorie classiche dovevano restare in vista");
    if (!cl.querySelector(".pp-fitto")) no("Nomi, Cose e Città: 16 categorie, dovevano essere gettoni fitti");
    if (cl.querySelector(".pp-tutte")) no("Nomi, Cose e Città: «Tutte» con al massimo 8 categorie non ha senso");
    var dd = [].slice.call(B.querySelectorAll("details"));
    if (dd.length < 4) no("Nomi, Cose e Città: i pacchetti dovevano essere gruppi che si aprono (" + dd.length + ")");
    dd.forEach(function (d) { var s = d.firstElementChild; if (!s || s.tagName !== "SUMMARY" || !s.classList.contains("etichetta")) no("Nomi, Cose e Città: un pacchetto ha perso il suo titolo (si legge «Dettagli»)"); if (!d.closest(".pp-dett")) no("Nomi, Cose e Città: un pacchetto fuori dal suo riquadro"); });
    if (!dd[0].closest(".pp-altre")) no("Nomi, Cose e Città: i pacchetti dovevano stare in «Altre regole»");
    senzaParoleRotte(B, "Nomi, Cose e Città");
    sta(P, "Nomi, Cose e Città in 4");
    fatti.push("Nomi, Cose e Città");
    // Lunghezza d'Onda: i 16 temi fitti in vista, «Si vince a» in «Altre regole», una schermata sola
    B = await apri("lunghezza");
    var te = riqDi(B, /temi delle scale/i);
    if (!te || te.closest(".pp-altre") || !te.querySelector(".pp-fitto")) no("Lunghezza d'Onda: i temi dovevano restare in vista, fitti");
    var sv = riqDi(B, /si vince/i);
    if (!sv || !sv.closest(".pp-altre")) no("Lunghezza d'Onda: «Si vince a» doveva stare in «Altre regole»");
    senzaParoleRotte(B, "Lunghezza d'Onda");
    sta(P, "Lunghezza d'Onda in 4");
    fatti.push("Lunghezza d'Onda");
    // La linea del tempo: «Carte da piazzare» su una riga col «− 5 +», l'Epoca e i ricordi (col tasto per scriverli) in «Altre regole»
    B = await apri("timeline");
    var ca = riqDi(B, /carte da piazzare/i);
    if (!ca || ca.closest(".pp-altre") || !ca.classList.contains("pp-in-riga")) no("La linea del tempo: «Carte da piazzare» doveva restare in vista su una riga");
    var ep = riqDi(B, /epoca/i);
    if (!ep || !ep.closest(".pp-altre")) no("La linea del tempo: l'Epoca doveva stare in «Altre regole»");
    var ri = riqDi(B, /nostri ricordi/i);
    if (!ri || !ri.closest(".pp-altre") || !ri.querySelector(".tl-ric-btn")) no("La linea del tempo: il tasto dei ricordi doveva stare nel riquadro dei ricordi");
    senzaParoleRotte(B, "La linea del tempo");
    sta(P, "La linea del tempo in 4");
    fatti.push("La linea del tempo");
    return fatti.join(", ") + ": in una schermata, ognuno com'è giusto";
  } });
})();
