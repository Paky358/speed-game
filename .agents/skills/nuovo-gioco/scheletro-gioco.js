/* =========================================================
   __ICONA__ __NOME__ (id «__ID__») — 🧰 creato il __DATA__ con .agents/skills/nuovo-gioco/crea-gioco.js
   È lo SCHELETRO di un gioco: parte già online (saletta, chi guarda, chi arriva tardi, ripresa, host di riserva,
   classifica coi tasti del core)__SOTTO_LOCALE__, e in partita mostra una schermata vuota con «🏁 Fine».
   Scrivi il gioco SOLO nelle parti segnate con «QUI»: il resto è il contratto dell'online, già provato
   (prove: .agents/skills/prova-nel-browser/__ID__/prove.js). Un gioco completo da guardare come esempio
   (giri, «Prossimo giro» col conto, segreti a un telefono solo): .agents/skills/nuovo-gioco/modello-gioco-online.js.
   ========================================================= */
(function () {
  "use strict";

  var ID = "__ID__";
  var MIN = __MIN__, MAX = __MAX__;    // QUI: quanti giocatori (uguali a giocatoriMin e giocatoriMax di SG.registra)
  var RESPIRO = 5;                     // i secondi di respiro quando la partita riprende (gli amici intanto rientrano)
  // chi arriva a partita cominciata: "partita" = guarda ed entra alla prossima (va bene sempre); "turno" = entra dal giro
  // dopo con 0 punti (solo se un giro non dipende da quelli di prima); "mano" = come "turno", per i giochi di carte
  var RITARDATARI = "__RITARDATARI__";

  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }   // 1.000
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  // la classifica: dai punti, pari merito = stesso posto (1, 1, 3)
  function classificaDa(lista) {
    var ord = lista.slice().sort(function (a, b) { return b.punti - a.punti; });
    return ord.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, pos: 1 + ord.filter(function (q) { return q.punti > p.punti; }).length }; });
  }

  // =========================================================
  //  HOST: tiene la partita vera e manda a tutti la "foto" (vm)
  // =========================================================
  function host(t) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var imp = t.impostazioni || {};
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    // io che tengo la partita: "host", oppure (host di riserva) l'id da amico di chi ha preso il posto dell'host sparito.
    // Scrivi SEMPRE IO dove intendi "io che tengo la partita", MAI "host" fisso
    var IO = t.mioId || "host";
    // QUI: lo stato della partita. Solo cose semplici (niente timer né nodi della pagina: H.to resta fuori da ricorda)
    var H = { fase: "lobby", codice: "…", pronta: false, giri: imp.giri || 5, giro: 0, partita: 0, passo: "gioca", classifica: null, scadenza: 0, to: null,
      rip: 0,   // quante volte la partita è ripresa (nelle chiavi dei conti: così ripartono da capo su tutti i telefoni)
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), punti: 0 }],
      guarda: [],     // chi è entrato ma questa volta guarda (nella Sala non è tra gli scelti di "Chi gioca?"): { id, nome }
      prossimi: [] }; // (RITARDATARI "turno"/"mano") chi è arrivato a partita cominciata ed entra al giro dopo: { id, nome, omino }
    // ----- la partita di prima (t.ripresa): l'host ha ricaricato la pagina o riaperto l'app, oppure (t.ripresa.daRiserva)
    // l'host è sparito e questo telefono la porta avanti. Si riprende solo una partita cominciata (in saletta non c'è niente)
    var R = t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players), respiroMs = 0, attesi = [];
    if (riprendo) {
      H = R.stato;   // QUI: se il tuo stato ha mazzi o liste salvati in breve, ricostruiscili qui
      H.to = null; H.pronta = false; H.rip = H.rip || 0;
      H.prossimi = [];   // chi aspettava il giro dopo rimanda il suo join da solo e torna in "prossimi"
      // gli altri sono "via" finché il loro join (lo ripete da solo il collegamento, stesso id) non li rimette al loro posto
      H.players.forEach(function (p) {
        if (p.id !== IO && !p.via && p.id !== (R.daRiserva && R.vecchioHost)) attesi.push(p.id);
        p.forse = false; p.via = p.id !== IO; if (p.id === IO) p.omino = t.mioOmino(p.nome);
      });
      // QUI: per ogni fase decidi se si rifà da capo o si passa alla successiva (MAI punti dati due volte).
      // Le ore salvate sono dell'orologio di chi teneva la partita: si convertono con R.ora(...)
      if (H.fase === "gioco") { H.passo = "ripresa"; respiroMs = RESPIRO * 1000; }
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function inProssimi(id) { return H.prossimi.some(function (x) { return x.id === id; }); }
    // (RITARDATARI "turno"/"mano") all'inizio di un giro chi aspettava entra, con 0 punti
    function entrano() {
      H.prossimi.forEach(function (x) { if (!pById(x.id) && presenti().length < MAX) H.players.push({ id: x.id, nome: x.nome, omino: x.omino, punti: 0 }); });
      H.prossimi = [];
    }
    function ferma() { if (H.to) { clearTimeout(H.to); H.to = null; } }

    // "⚙️ Regole" nella saletta: l'host cambia le impostazioni quando vuole (QUI: le tue impostazioni)
    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.giri = im.giri || 5; bd(); };

    var rete = SGNet.ospita(ID, {
      onCodice: function (c) { H.codice = c; bd(); },
      onConnesso: function () { H.pronta = true; bd(); },
      // la stanza non si è proprio aperta (il primo collegamento non è riuscito in 15 secondi): si riprova da capo.
      // Dopo, onErrore non arriva più: la rete che salta la gestisce il core ("📶 Mi ricollego…")
      onErrore: function () {
        if (H.pronta) return;
        ferma(); if (rete) rete.chiudi();
        erroreRete(t, "Non riesco ad aprire la stanza.", function () { host(t); });
      },
      // un amico è sparito senza salutare (schermo bloccato, rete persa): 📶 accanto al nome finché non torna
      onForse: function (id) { var p = pById(id); if (p && !p.forse) { p.forse = true; bd(); } },
      onTornato: function (id) { var p = pById(id); if (p && p.forse) { p.forse = false; bd(); } },
      // uscito apposta, oppure sparito da più di 20 secondi
      onAddio: function (id) {
        if (H.guarda.some(function (x) { return x.id === id; })) { H.guarda = H.guarda.filter(function (x) { return x.id !== id; }); bd(); return; }
        if (inProssimi(id)) { H.prossimi = H.prossimi.filter(function (x) { return x.id !== id; }); bd(); return; }
        var p = pById(id); if (!p) return;
        p.forse = false;
        // nella saletta si toglie e basta (squadre e posti degli altri restano come sono)
        if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); bd(); return; }
        p.via = true;                                   // a partita iniziata resta in classifica, ma non gioca più
        if (H.fase === "gioco" && H.passo !== "ripresa" && presenti().length < MIN) return fine();   // (nel respiro decide dopoRespiro)
        bd();
      },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (m.t === "join") {
          var p = pById(id), nome = String(m.nome || "Amico").slice(0, 16);
          // nella Sala, se siamo più dei posti, l'host ha scelto chi gioca ("Chi gioca?"): gli altri entrano e guardano
          // (col loro id nella foto: così il collegamento sa che sono dentro e smette di ripetere il "join")
          if (!p && !t.puoSedersi(id, nome)) {
            if (!H.guarda.some(function (x) { return x.id === id; })) H.guarda.push({ id: id, nome: nome });
            bd(); return;
          }
          // chi arriva a partita cominciata ("turno"/"mano"): aspetta in "prossimi" (col suo id nella foto) ed entra al giro dopo.
          // Con "partita" non si fa niente: riceve le foto e guarda, e alla "Nuova partita" il suo join lo porta in saletta
          if (!p && H.fase === "gioco" && RITARDATARI !== "partita") {
            if (!inProssimi(id) && presenti().length + H.prossimi.length < MAX) H.prossimi.push({ id: id, nome: nome, omino: avatarValido(m.omino) });
            bd(); return;
          }
          if (!p && H.fase === "lobby" && H.players.length < MAX)
            H.players.push({ id: id, nome: nome, omino: avatarValido(m.omino), punti: 0 });
          // chi rientra (pagina ricaricata, telefono riacceso, partita ripresa) ha lo STESSO id: ritrova il suo posto e i suoi punti
          if (p) { p.forse = false; if (p.via && H.fase !== "lobby") p.via = false; if (!p.omino) p.omino = avatarValido(m.omino); }
          bd();   // sempre: rimanda la foto a chi è entrato o rientrato (QUI: e i suoi segreti, con privato)
          return;
        }
        if (H.fase !== "gioco" || H.passo === "ripresa") return;
        var pm = pById(id); if (!pm || pm.via) return;   // chi guarda soltanto non fa mosse
        if (m.t === "mossa") mossa(pm, m);               // QUI: le mosse degli ospiti
      }
    }, { ripresa: riprendo });   // con la partita ripresa gli amici NON tornano in saletta (leggono "🔁 … la partita riprende")
    if (!rete) return senzaRete(t);
    if (riprendo && rete.codice) H.codice = rete.codice;
    // la "foto" per tutti: SEMPRE con gli id e con "fase" (il core la legge per riaprire la stanza); MAI segreti
    function vm() {
      return { fase: H.fase, codice: H.codice, pronta: H.pronta, giri: H.giri, giro: H.giro, partita: H.partita, passo: H.passo, classifica: H.classifica,
        tiene: IO, rip: H.rip,   // chi tiene la partita (la corona in saletta) e quante volte è ripresa
        // i secondi che mancano (non l'ora: gli orologi dei telefoni sono diversi). Nella MEMORIA invece l'ora (vedi ricorda)
        resta: H.passo === "ripresa" ? Math.max(1, Math.ceil((H.scadenza - Date.now()) / 1000)) : 0,
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" ? (p.omino || null) : undefined }; }),
        guarda: H.guarda,
        prossimi: H.prossimi.map(function (x) { return { id: x.id, nome: x.nome }; }) };   // (con gli id: chi aspetta sa di essere dentro)
    }
    // un messaggio per un telefono solo (carta, ruolo, avviso): inviaVeloce con "to", così non resta in stanza
    function privato(id, m) {
      if (id === IO) { avviso(m.testo); return; }
      m.to = id; rete.inviaVeloce(m);
    }
    // la partita da ricordare (se l'host ricarica, o se la porta avanti un amico): un oggetto SEMPLICE, senza timer né nodi,
    // con gli id dei giocatori e le scadenze come ORE (Date.now() + ms). Gli avatar restano fuori (tornano col join).
    // (QUI: i pezzi grossi che non servono a un amico, come i tratti di un disegno, vanno nel secondo argomento: soloQui)
    function ricorda() {
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {};
      Object.keys(H).forEach(function (k) { if (k !== "to" && k !== "prossimi") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, via: !!p.via }; });
      t.ricorda(s);
    }
    function bd() { var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegna(t, v, cbHost); }

    // ----- la ripresa: qualche secondo di respiro (gli amici rientrano da soli), poi si va avanti -----
    var nRespiri = 0;
    function respiro(ms) { ferma(); H.rip++; H.passo = "ripresa"; H.scadenza = Date.now() + ms; bd(); H.to = setTimeout(dopoRespiro, ms); }
    // si riparte se sono tornati tutti quelli che giocavano; se no si aspetta ancora un po' (al massimo 4 volte),
    // poi si riparte con chi c'è o, se non c'è nessuno, si chiude coi punti che c'erano
    function dopoRespiro() {
      H.to = null;
      var tutti = attesi.every(function (id) { var p = pById(id); return !p || !p.via; });
      if (tutti && presenti().length >= MIN) return riparti();
      if (++nRespiri < 4) return respiro(RESPIRO * 1000);
      if (presenti().length >= MIN) return riparti();
      fine();
    }
    function riparti() { H.passo = "gioca"; t.aCheSiamo("Giro " + H.giro + " di " + H.giri); bd(); }   // QUI: dove riparte il tuo gioco

    // ----- la partita -----  QUI: la logica del tuo gioco
    function comincia() {
      if (H.fase !== "lobby" || presenti().length < MIN) return;
      H.fase = "gioco"; H.giro = 1; H.partita++; H.classifica = null; H.passo = "gioca";
      H.players.forEach(function (p) { p.punti = 0; });
      entrano();
      // a che punto è la partita, per chi è nella Sala e non gioca ("🎮 Si gioca a … · Giro 1 di 5"; al massimo 40 lettere)
      t.aCheSiamo("Giro " + H.giro + " di " + H.giri);
      bd();
    }
    // QUI: una mossa di un giocatore (p = il suo posto). Dopo ogni cambiamento bd()
    function mossa(p, m) { void p; void m; }
    // la fine: si chiama quando la partita è finita (qui la chiama il tasto «🏁 Fine» di chi tiene la partita)
    function fine() {
      if (H.fase !== "gioco") return;
      ferma();
      H.classifica = classificaDa(H.players);
      H.fase = "fine"; bd();
      // torneo online e XP: i NOMI dei giocatori col loro posto (pari merito = stesso posto; a squadre chi vince al posto 1)
      if (t.risultato) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    // "Nuova partita": stessa stanza, stessi amici, tutti tornano nella saletta (MAI chiudere e riaprire la stanza).
    // La "↻ Rivincita" dei tasti di fine del core usa questa (t.onRivincita); il 3-2-1 lo fa il core
    function nuova() { if (H.fase !== "fine") return; ferma(); H.fase = "lobby"; H.passo = "gioca"; H.classifica = null; H.players = presenti(); entrano(); H.players.forEach(function (p) { p.punti = 0; }); bd(); }
    t.onRivincita = nuova;

    var cbHost = { sonoHost: true, myId: IO, onComincia: comincia, onNuova: nuova, onFine: function () { if (H.passo === "gioca") fine(); },
      onMossa: function (m) { var p = pById(IO); if (p && H.fase === "gioco" && H.passo === "gioca") mossa(p, m); },
      onEsci: function () {
        // uscito apposta: niente da riprendere (t.ricorda(null)), poi si chiude la stanza
        function via() { ferma(); t.ricorda(null); rete.chiudi(); t.esci(); }
        // (dalla saletta il core ha già chiesto "Chiudere la stanza per tutti?")
        if (H.fase === "gioco") return t.conferma("Chiudere la partita per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };
    if (riprendo) { if (H.fase === "gioco") respiro(respiroMs); else bd(); } else bd();
  }

  // =========================================================
  //  OSPITE: disegna le foto dell'host e manda solo le sue mosse
  // =========================================================
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var S = { rete: null, myId: null, nome: "", vm: null };
    var cb = { sonoHost: false, myId: null,
      onMossa: function (m) { if (S.rete) S.rete.invia(Object.assign({ t: "mossa" }, m)); },   // QUI: le tue mosse
      onEsci: function () {
        function via() { if (S.rete) S.rete.chiudi(); t.esci(); }
        if (t.guarda) return t.conferma("Smetti di guardare?", null, "Esci", via);   // (chi guarda soltanto: non lascia un posto)
        if (S.vm && S.vm.fase === "gioco") return t.conferma("Uscire dalla partita?", null, "Esci", via);
        via();
      } };
    // col profilo si entra da soli (chi guarda soltanto non vede mai la schermata del nome)
    if (t.nomeProfilo()) { S.nome = t.nomeProfilo(); collega(); } else chiediNome();
    function chiediNome() {
      var s = t.schermata({ icona: "__ICONA__", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      var input = t.el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      s._contenuto.appendChild(input);
      s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        try { SG.audioCtx && SG.audioCtx(); } catch (e) {}
        S.nome = (input.value || "").trim().slice(0, 16) || "Amico"; collega();
      } }));
      t.mostra(s);
    }
    function collega() {
      attesa();
      S.rete = SGNet.entra(codice, {
        // il "join" lo ripete il collegamento finché il mio id non compare nella foto dell'host
        onAperto: function (id) { S.myId = id; cb.myId = id; S.rete.invia({ t: "join", nome: S.nome, omino: t.mioOmino(S.nome) }); },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== S.myId) return;          // era per un altro telefono
          if (m.t === "vm") { S.vm = m.vm; disegna(t, m.vm, cb); }
          else if (m.t === "priv") avviso(m.testo);      // QUI: i tuoi messaggi privati
        },
        // { voluto: true } = l'host ha chiuso apposta; { sparito: true } = l'host non è tornato (il core mostra già "La stanza è chiusa")
        onChiuso: function (perche) { errore(t, perche && perche.sparito ? "L'host non è tornato: la stanza è chiusa." : "L'host ha chiuso la partita."); },
        // SOLO se il primo collegamento non è riuscito: si riprova. Dopo, la rete che salta la gestisce il core
        onErrore: function () { if (S.rete) S.rete.chiudi(); erroreRete(t, "Non riesco a entrare nella stanza.", collega); }
      });
      if (!S.rete) senzaRete(t);
    }
    function attesa() {
      var s = t.schermata({ icona: "__ICONA__", titolo: "Entro nella partita…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
    }
  }

  // =========================================================
  //  SULLO STESSO TELEFONO (t.giocatori = i nomi). Stesso disegno dell'online, finisce con t.fine (la classifica del core)
  // =========================================================
  function locale(t) {
    var imp = t.impostazioni || {};
    var L = { fase: "gioco", giri: imp.giri || 5, giro: 1, partita: 1, passo: "gioca", rip: 0, tiene: "l0",
      players: (t.giocatori || []).map(function (n, i) { return { id: "l" + i, nome: n, punti: 0 }; }) };
    var cb = { sonoHost: true, locale: true, myId: null,
      onMossa: function (m) { void m; ridisegna(); },   // QUI: le mosse sullo stesso telefono (poi ridisegna)
      onFine: function () { t.fine(classificaDa(L.players).map(function (r) { return { nome: r.nome, pos: r.pos, punti: r.punti }; })); },
      onEsci: function () { t.conferma("Uscire dalla partita?", null, "Esci", t.esci); } };
    function ridisegna() { disegna(t, JSON.parse(JSON.stringify(L)), cb); }
    ridisegna();
  }

  // =========================================================
  //  DISEGNO (uguale per host, ospiti e stesso telefono): saletta, gioco, fine
  // =========================================================
  var UI = null;   // la schermata di gioco si costruisce UNA volta e poi si aggiorna a pezzi (niente lampeggio)
  var FIN = null;  // la classifica finale già a schermo: le foto che arrivano dopo non la ridisegnano
  function disegna(t, vm, cb) {
    if (vm.fase === "lobby") { UI = FIN = null; return lobby(t, vm, cb); }
    if (vm.fase === "fine") {
      UI = null;
      var kf = "fine|" + vm.partita;
      if (FIN && FIN.k === kf && FIN.t === t && document.body.contains(FIN.s)) return;
      FIN = { k: kf, t: t, s: finale(t, vm, cb) };
      return;
    }
    FIN = null;
    if (!UI || UI.t !== t || !document.body.contains(UI.s)) UI = creaSchermo(t, cb);
    aggiorna(UI, vm, cb);
  }
  function lobby(t, vm, cb) {
    var dentro = vm.players.some(function (p) { return p.id === cb.myId; });
    var guardano = vm.guarda || [], guardo = guardano.some(function (p) { return p.id === cb.myId; });
    // (le regole scelte dall'host le scrive già il core in saletta, "📜 Si gioca così": qui niente doppioni)
    var extra = [];   // QUI: le info del gioco che non sono regole (o scelte come le squadre)
    if (guardano.length) extra.push(t.el("p", { class: "modulo-nota", text: "👀 Guardano: " + guardano.map(function (p) { return p.id === cb.myId ? "tu" : p.nome; }).join(", ") }));
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: MIN,
      vuoti: Math.max(0, MIN - vm.players.length),   // solo i posti che mancano per cominciare
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome, omino: p.omino || null, host: vm.tiene ? p.id === vm.tiene : i === 0, tu: p.id === cb.myId }; }),
      extra: extra,
      spettatore: t.guarda ? "👀 Guardi soltanto" : guardo ? "👀 Questa volta guardi" : !cb.sonoHost && !dentro && vm.players.length >= MAX ? "👀 La stanza è piena: guardi la partita" : false,
      attesa: "Aspetta che l'host cominci!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  function creaSchermo(t, cb) {
    stile();
    var s = t.schermata({}); s.classList.add("__P__-piena");   // schermo intero: niente titolo, niente scorrimento
    var ui = { t: t, s: s, giro: t.el("div", { class: "__P__-giro" }), centro: t.el("div", { class: "__P__-centro" }), avviso: t.el("div", { class: "__P__-avviso" }),
      piede: t.el("div", { class: "__P__-piede" }), punti: t.el("div", { class: "__P__-punti" }), chip: {}, kPiede: null, guardo: false, faccine: null };
    var esci = t.el("button", { class: "__P__-esci", "aria-label": "Esci", text: "‹", onclick: cb.onEsci });
    // QUI: il tuo tavolo, dentro ui.centro (costruito UNA volta; in aggiorna cambiano solo testi e classi)
    ui.centro.appendChild(t.el("div", { class: "__P__-icona", text: "__ICONA__" }));
    ui.testo = t.el("div", { class: "__P__-testo" }); ui.centro.appendChild(ui.testo);
    // chi guarda soltanto (t.guarda) ha in basso la targhetta del core ("👀 Guardi · 😂 · ✕", alta 44 px): le si lascia il posto
    ui.targa = !!t.guarda && !t.eliminazione;
    s._contenuto.appendChild(t.el("div", { class: "__P__-scena" + (ui.targa ? " __P__-con-targa" : "") }, [t.el("div", { class: "__P__-barra" }, [esci, ui.giro]), ui.punti, ui.centro, ui.avviso, ui.piede]));
    t.mostra(s);
    return ui;
  }
  function aggiorna(ui, vm, cb) {   // QUI: aggiorna solo i pezzi che cambiano (testi e classi), mai tutta la schermata
    var io = null; vm.players.forEach(function (p) { if (p.id === cb.myId) io = p; });
    // il mio id non è tra i giocatori: guardo (arrivato tardi, non scelto, tolto, o t.guarda). Niente "Tu" né tasti
    ui.guardo = !cb.locale && (!io || io.via);
    var aspetto = (vm.prossimi || []).some(function (p) { return p.id === cb.myId; });
    var tg = (aspetto ? "✋ Entri al prossimo giro · " : ui.guardo ? "👀 Guardi · " : "") + "Giro " + vm.giro + " di " + vm.giri;
    if (ui.giro.textContent !== tg) ui.giro.textContent = tg;
    var chi = (vm.players.filter(function (p) { return p.id === vm.tiene; })[0] || {}).nome || "l'host";
    var tx = vm.passo === "ripresa" ? "🔁 Si riprende…" : cb.sonoHost ? "Qui il gioco: tocca «🏁 Fine» per chiudere la partita." : "Qui il gioco: " + chi + " chiude la partita.";   // QUI
    if (ui.testo.textContent !== tx) ui.testo.textContent = tx;
    // chi guarda: le faccine (t.faccine() è null se la partita non è online). Con la targhetta del core niente fila del gioco
    if (ui.guardo && !ui.targa && !ui.faccine) { ui.faccine = ui.t.faccine(); if (ui.faccine) ui.piede.parentNode.appendChild(ui.faccine); }
    if (ui.faccine) ui.faccine.style.display = ui.guardo ? "" : "none";
    // il piede si rifà UNA volta per passo (chiave): le foto che arrivano intanto non lo ricostruiscono (niente lampeggio).
    // Nella chiave anche vm.rip: dopo una ripresa il conto riparte da capo su tutti i telefoni
    var k = vm.passo === "ripresa" ? "r|" + vm.partita + "|" + (vm.rip || 0) : "g|" + vm.partita + "|" + (cb.sonoHost ? 1 : 0);
    if (k !== ui.kPiede) {
      ui.kPiede = k;
      while (ui.piede.firstChild) ui.piede.removeChild(ui.piede.firstChild);
      if (vm.passo === "ripresa") {
        var p = ui.t.el("p", { class: "__P__-conto" }); ui.piede.appendChild(p);
        ui.t.contoAvanti(p, vm.resta || RESPIRO, null, k);   // solo il conto: va avanti chi tiene la partita
      } else if (cb.sonoHost) {
        // QUI: il tasto «Fine» è solo dello scheletro. Nel gioco vero la fine arriva dalle regole; ogni attesa di un tocco
        // ha un tempo (t.contoAvanti), mai un tasto che aspetta per sempre
        ui.piede.appendChild(ui.t.el("button", { class: "btn btn-primario __P__-fine", text: "🏁 Fine", onclick: cb.onFine }));
      }
    }
    vm.players.forEach(function (p) {
      var c = ui.chip[p.id];
      if (!c) { c = ui.chip[p.id] = ui.t.el("div", { class: "__P__-chip" }); ui.punti.appendChild(c); }
      var t2 = (p.forse ? "📶 " : "") + (p.id === cb.myId ? "Tu" : p.nome) + " " + fmtN(p.punti);
      if (c.textContent !== t2) c.textContent = t2;
      c.classList.toggle("via", !!p.via || !!p.forse);
    });
  }
  function avviso(testo) {
    if (!UI || !testo) return;
    UI.avviso.textContent = testo; UI.avviso.classList.remove("su"); void UI.avviso.offsetWidth; UI.avviso.classList.add("su");
  }
  // medaglie per POSTO (come il core): 1° oro, 2° argento, 3° bronzo, poi «4°»; a pari merito lo stesso posto
  function medaglie(posti) { return posti.map(function (p) { return ["🥇", "🥈", "🥉"][p - 1] || p + "°"; }); }
  function finale(t, vm, cb) {
    var s = t.schermata({ icona: "🏆", titolo: "Classifica finale" });
    var targa = !!t.guarda && !t.eliminazione, cl = vm.classifica || [], fac = targa ? null : t.faccine();
    if (targa) s.classList.add("__P__-fine-targa");   // (il posto in basso per la targhetta del core)
    var fitta = cl.length > 6 || cl.length * 71 + 300 + (fac ? 56 : 0) > (window.innerHeight || 640);
    var ol = t.el("ol", { class: "classifica" + (fitta ? " fitta" : "") }), med = medaglie(cl.map(function (r) { return r.pos; }));
    cl.forEach(function (r, i) {
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: med[i] }),
        t.el("span", { class: "nome", text: r.id === cb.myId ? r.nome + " (tu)" : r.nome }),
        t.el("span", { class: "punti", text: fmtN(r.punti) }) ]));
    });
    s._contenuto.appendChild(ol);
    if (fac) { fac.classList.add("fine-faccine"); s._contenuto.appendChild(fac); }
    if (!cl.some(function (r) { return r.id === cb.myId; })) s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Questa partita l'hai guardata." }));
    // I TASTI DI FINE LI METTE IL CORE (Rivincita col 3-2-1, Cambia gioco, Ci sto…): mai disegnarli a mano.
    // Solo se torna false (torneo a eliminazione, chi guarda la partita di altri) i tasti di sempre
    if (!t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: cb.onEsci })) {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Nuova partita (stessi amici)", onclick: cb.onNuova }));
      else s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: targa ? "👀 Se l'host fa un'altra partita, entri anche tu nella saletta." : "Se l'host fa un'altra partita, torni da solo nella saletta." }));
      if (!targa) s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: cb.onEsci }));
    }
    t.mostra(s);
    return s;
  }
  function errore(t, testo) {
    var s = t.schermata({ icona: "⚠️", titolo: "Ops" });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }
  function erroreRete(t, testo, riprova) {
    var s = t.schermata({ icona: "📶", titolo: "Niente rete?", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo + " Controlla la connessione e riprova." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Riprova", onclick: riprova }));
    s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }
  function senzaRete(t) {
    var s = t.schermata({ icona: "🔗", titolo: "Serve il sito pubblicato", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "Questo gioco si gioca online: funziona quando l'app è aperta dal sito pubblicato." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }
  var cssFatto = false;
  function stile() {   // QUI: lo stile del gioco, sempre col prefisso «__P__-»
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      // a tutto schermo con l'altezza vera del telefono (--alt), senza titolo e senza scorrere
      ".schermata.__P__-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden}",
      ".schermata.__P__-piena>.testa,.schermata.__P__-piena>.piede{display:none}",
      ".schermata.__P__-piena>.contenuto{height:100%;margin:0;padding:0}",
      ".__P__-scena{height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:calc(8px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom));overflow:hidden;user-select:none;-webkit-user-select:none}",
      ".__P__-barra{display:flex;align-items:center;gap:10px;font-weight:800}",
      ".__P__-esci{width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:1.3rem;font-weight:900;cursor:pointer}",
      ".__P__-punti{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}",
      ".__P__-chip{padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.12);font-weight:800;font-size:.85rem}.__P__-chip.via{opacity:.4}",
      ".__P__-centro{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}",
      ".__P__-icona{font-size:clamp(3rem,18vw,5rem);line-height:1}",
      ".__P__-testo{font-weight:800;font-size:1.05rem;max-width:22em;opacity:.9}",
      ".__P__-avviso{min-height:1.4em;text-align:center;font-weight:900;color:#ffa94d;opacity:0}.__P__-avviso.su{animation:__P__Avviso 1.6s ease}",
      "@keyframes __P__Avviso{0%{opacity:0;transform:scale(.8)}15%{opacity:1;transform:scale(1.05)}80%{opacity:1}100%{opacity:0}}",
      // (alto sempre uguale: quando compare o sparisce un tasto niente sopra si sposta)
      ".__P__-piede{height:52px;flex:none;display:flex;align-items:center;justify-content:center}",
      ".__P__-fine{width:auto;min-width:60%;margin:0}.__P__-conto{margin:0;font-weight:800;opacity:.85}",
      ".__P__-scena>.sl-faccine{align-self:center;flex:none}",
      // chi guarda soltanto: il posto in basso per la targhetta del core (alta 44 px, a 10 px dal fondo)
      ".__P__-scena.__P__-con-targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.__P__-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}"
    ].join("");
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "__NOME__", icona: "__ICONA__", tema: "oro",
    descrizione: "__DESCR__",   // QUI: due righe per chi gioca (la tessera e «Come giocate?»)
    giocatoriMin: MIN, giocatoriMax: MAX, difficolta: __DIFFICOLTA__,   // difficolta 1-3: pesa i punti nel torneo
    modi: __MODI__,   // i modi LOCALI ("Online" lo aggiunge il core se l'id è in GIOCHI_ONLINE di core.js)
    __SOLO_ONLINE__postiOnline: __POSTI__,   // quanti giocano alla stessa partita online (2 = gioco a due: gli altri guardano)
    ritardatari: RITARDATARI,
    riprende: true,       // se l'host ricarica o riapre l'app la partita riprende (t.ripresa, t.ricorda)
    riserva: __RISERVA__,       // se l'host sparisce un amico la porta avanti (MAI nei giochi a due né in tempo reale)
    riassunto: function (imp) { return (imp.giri || 5) + " giri"; },   // QUI: la riga «📜 Si gioca così» della saletta
    regole: [
      "QUI: come si gioca, in righe corte per chi gioca (con <b>grassetto</b> per le parole importanti)."
    ],
    impostazioni: function (box, dove, aiuti) {
      // QUI: le scelte prima della partita, coi bottoni .modo-chip (così l'host le ritrova in «⚙️ Regole» nella saletta).
      // Deve funzionare anche col box fuori dalla pagina: niente misure né attese
      var el = aiuti.el;
      dove.giri = 5;
      box.appendChild(el("div", { class: "etichetta", text: "Quanti giri" }));
      var g = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(3,1fr)" });
      [3, 5, 10].forEach(function (n) {
        var b = el("button", { class: "modo-chip" + (n === 5 ? " attiva" : ""), style: "justify-content:center", onclick: function () {
          dove.giri = n; [].forEach.call(g.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
        } }, [el("div", { class: "mt", text: n + " giri" })]);
        g.appendChild(b);
      });
      box.appendChild(g);
    },
    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);   // entrato da un invito
      if ((t.impostazioni || {}).modo === "online") return host(t);
      return locale(t);
    }
  });
})();
