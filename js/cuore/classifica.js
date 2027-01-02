/* =========================================================
   PEZZO DEL CUORE — 📊 AMICI, CLASSIFICA E STATISTICHE
   Gli amici (richieste, aggiungere, togliere), la classifica dei trofei tra amici e i trofei
   di un amico, le pagine «Proposte» e «Segnala un problema», le statistiche di ogni gioco
   (partite, vinte, % di vittorie, tempo giocato) e la riga dei giocatori di un gioco.
   Pezzo del cuore (js/core.js): prende gli aiuti dal cuore all'inizio («dal cuore»)
   e in fondo gli lascia quello che usano gli altri («al cuore»). Vedi AGENTS.md.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  // ---- dal cuore: gli aiuti che questo pezzo usa (non cambiano mai, si prendono una volta) ----
  var giochi = cuore.giochi, el = cuore.el, svuota = cuore.svuota, chiediConferma = cuore.chiediConferma, schermata = cuore.schermata,
      mostra = cuore.mostra, tornaHome = cuore.tornaHome, schermataHome = cuore.schermataHome, CITTA_VISIBILE = cuore.CITTA_VISIBILE,
      cifre = cuore.cifre;

  // ---- Amici e classifica trofei ----
  // Gli amici si aggiungono scrivendo il loro nome del profilo. La classifica
  // mette in fila te e i tuoi amici, da chi ha più trofei a chi ne ha meno.
  var ALBO_ASTA = true;   // 🏅 (12 dic 2026) i record della Mini Asta (js/games/asta.js): dal 22 dic la sezione «📈 Record»; false = sparisce
  var cacheAmici = null;   // ultime schede lette: la lista compare subito, poi si aggiorna
  function totTrofeiTutti() { return cuore.TROFEI.length + giochi.filter(function (g) { return cuore.trofeiDi(g.id).length; }).length; }
  // 🔢 (13 dic 2026, il proprietario: «si ferma a 69 ma ce ne sono 10 che sono 69esimi») ognuno il SUO posto: a pari trofei passa
  // avanti chi ha i trofei più rari, poi chi ha più Prestigio e più livello (stanno nella scheda pubblica); il nome mette solo in fila.
  // Numeri MAI ripetuti (13 dic, il Cervello): chi è uguale in tutto lo mette in fila il nome, e ognuno prende il numero dopo.
  // Le classifiche delle partite, della Sala e dei tornei non c entrano (lì a pari punti stesso posto, voluto).
  var METALLI = ["platino", "diamante", "oro", "argento", "bronzo"];
  function confrontaClassifica(a, b) {
    function v(x, k) { return (x.liv && x.liv[k]) || 0; }
    var d = (b.trofei || 0) - (a.trofei || 0);
    for (var i = 0; !d && i < METALLI.length; i++) d = v(b, METALLI[i]) - v(a, METALLI[i]);
    return d || (b.prestigio || 0) - (a.prestigio || 0) || (b.livello || 1) - (a.livello || 1);
  }
  function ordinaClassifica(l) {
    return l.slice().sort(function (a, b) { return confrontaClassifica(a, b) || String(a.nome).localeCompare(String(b.nome)); });
  }
  function faccina(sch, cls) {
    return el("span", { class: cls, html: sch.omino && window.SGOmino ? SGOmino.svg(sch.omino, { busto: true }) : "<span class='am-emo'>" + cuore.testoSicuro(cuore.emojiSicura(sch.emoji)) + "</span>" });
  }
  function erroreAmici(e) {
    var c = e && e.code || "";
    if (c === "permission-denied") return "La lista amici non è ancora attiva sul server. Riprova tra poco.";
    if (c === "unavailable" || (e && e.message === "offline")) return "Nessuna connessione: riprova.";
    return "Qualcosa è andato storto, riprova.";
  }
  // richieste di amicizia (arrivate/inviate): lette all'apertura e ricordate
  var cacheRich = null, richLette = 0, errRich = null;
  function aggiornaRichieste(forza) {
    if (!(window.SGNube && SGNube.disponibile() && SGNube.profilo() && SGNube.richieste)) return Promise.resolve(null);
    if (!forza && cacheRich && Date.now() - richLette < 30000) return Promise.resolve(cacheRich);
    richLette = Date.now();
    return SGNube.richieste().then(function (r) {
      cacheRich = r;
      // il pallino sul tasto Amici in home, senza ridisegnare la home
      var b = document.querySelector(".home-amici");
      if (b) { var p = b.querySelector(".pallino"); if (r.arrivate.length && !p) b.appendChild(el("span", { class: "pallino" })); if (!r.arrivate.length && p) b.removeChild(p); }
      return r;
    }).catch(function (e) { errRich = e; return cacheRich; });
  }
  // che rapporto ho con questo giocatore
  function rapporto(uid) {
    var prof = SGNube.profilo();
    if (prof && uid === prof.uid) return "io";
    if (SGNube.amici().indexOf(uid) >= 0) return "amico";
    if (cacheRich) {
      if (cacheRich.arrivate.some(function (r) { return r.da === uid; })) return "arrivata";
      if (cacheRich.inviate.some(function (r) { return r.a === uid; })) return "inviata";
    }
    return "nessuno";
  }
  // manda la richiesta (o accetta se lui l'aveva già mandata) e dice com'è andata
  function chiediA(sch, fatto) {
    return SGNube.chiediAmicizia(sch).then(function (esito) {
      return aggiornaRichieste(true).then(function () {
        if (fatto) fatto(esito === "amici" ? "✅ Tu e " + sch.nome + " ora siete amici!" : "📨 Richiesta mandata a " + sch.nome + ".");
      });
    });
  }
  function laMiaScheda(prof) {
    var io = { uid: prof.uid, nome: prof.nome, omino: prof.omino || null, emoji: prof.emoji, io: true, giochi: {}, livello: prof.level || 1, prestigio: prof.prestige || 0 };
    var set = cuore.trofeiSbloccati(prof), liv = { platino: 0, diamante: 0, oro: 0, argento: 0, bronzo: 0 };
    io.trofei = 0;
    for (var k in set) { io.trofei++; if (liv[set[k].livello] != null) liv[set[k].livello]++; io.giochi[set[k].gioco] = (io.giochi[set[k].gioco] || 0) + 1; }
    io.liv = liv;
    return io;
  }

  // 🏆 LA CLASSIFICA A SEZIONI (22 dic 2026, il proprietario: «per vedere i migliori della settimana o di sempre della mini asta devi andare su
  // classifica, poi classifica, poi su albo d'oro e fai amici e trofei… c'è molta confusione… ci inventiamo una classifica che si apre a sezioni»).
  // «Classifica» nel menu sotto apre UNA pagina: in alto le sezioni, un tocco e si cambia (si rifà solo il pezzo sotto, mai la schermata).
  // UNA SEZIONE IN PIÙ = UNA RIGA QUI: { id, nome, sotto (la scritta piccola), si() si vede?, disegna(corpo, qui) riempie il suo pezzo,
  // ospite(corpo) per chi non ha il profilo, sopra(corpo) (facoltativo) quello che sta in cima per tutti, tasto (facoltativo) quello in fondo }. Per un altro gioco con le partite classificate (es. la Scopa):
  // una riga in GIOCHI di js/cuore/allenatori.js e qui  sezAllenatori("scopa", "🃏 Scopa", "classificate", "scopa").
  // L'ORDINE delle sezioni è questa riga sola (la prima è quella che si apre dal menu). 2 gen 2027, il proprietario: «la classifica dei trofei
  // come principale e poi la classifica della mini asta».
  var ORDINE = ["trofei", "allenatori", "record"];
  var SEZIONI = [
    sezAllenatori("allenatori", "⚽ Allenatori", "Mini Asta", "astafanta"),
    { id: "record", nome: "📈 Record", sotto: "Mini Asta", si: function () { return ALBO_ASTA && !!giocoRecord(); }, disegna: sezRecord,
      ospite: serveProfilo("📈", "I punteggi più alti", "Il punteggio più alto fatto in una giornata, della settimana e di sempre. Per vederli ed entrarci serve il profilo."),
      tasto: { testo: "⚽ Gioca e batti il record", fai: function () { cuore.allenatori.apriGioco("astafanta"); } } },
    { id: "trofei", nome: "🏆 Trofei", sotto: "Tutti i giochi", disegna: sezTrofei,
      ospite: serveProfilo("🏆", "Chi ha più trofei", "I trofei di tutti i giochi, tra tutti e tra i tuoi amici. Per vederli ed entrarci serve il profilo."), sopra: function (corpo) { if (cuore.tasselliTrofei) corpo.appendChild(cuore.tasselliTrofei()); } }   // (i propri trofei e l'album: anche da ospite)
  ];
  SEZIONI.sort(function (a, b) { return (ORDINE.indexOf(a.id) + 1 || 99) - (ORDINE.indexOf(b.id) + 1 || 99); });
  function sezAllenatori(id, nome, sotto, gioco) {
    return { id: id, nome: nome, sotto: sotto, gioco: gioco, si: function () { return !!(cuore.allenatori && cuore.allenatori.visibile()); },
      disegna: function (corpo, qui) { cuore.allenatori.sezione(corpo, gioco, qui); }, ospite: function (corpo) { cuore.allenatori.sezioneOspite(corpo, gioco, function () { var torna = function () { schermataClassifica(id); }; cuore.salvaOspite(torna, torna); }); },
      tasto: { testo: "⚽ Gioca e sali", fai: function () { cuore.allenatori.apriGioco(gioco); } } };
  }
  function serveProfilo(icona, titolo, testo) {
    return function (corpo) { corpo.appendChild(el("div", { class: "al-mio vuoto" }, [ el("span", { class: "cl-ico", "aria-hidden": "true", text: icona }), el("div", { class: "al-mio-t" }, [ el("b", { class: "al-mio-nome", text: titolo }), el("span", { class: "al-mio-manca", text: testo }) ]) ])); };
  }
  function giocoRecord() { return giochi.filter(function (g) { return g.id === "astafanta"; })[0] || null; }
  // le scelte piccole dentro una sezione («📅 Dicembre · ♾️ Di sempre»): stessa forma di quelle dei record della Mini Asta (.alb-sw)
  function scelte(voci, accesa, fai) {
    var g = el("div", { class: "cl-sw", role: "group" });
    voci.forEach(function (v) {
      g.appendChild(el("button", { class: v[0] === accesa ? "on" : "", "aria-pressed": v[0] === accesa ? "true" : "false", onclick: function () {
        if (this.className === "on") return;
        [].forEach.call(g.children, function (b, i) { var s = voci[i][0] === v[0]; b.className = s ? "on" : ""; b.setAttribute("aria-pressed", s ? "true" : "false"); });
        fai(v[0]);
      } }, [ el("span", { text: v[1] }) ]));
    });
    return g;
  }
  var ultimaSezione = null;   // (dagli amici e dai trofei di un giocatore si torna qui; dal menu si apre sempre la prima)
  function schermataClassifica(quale) {
    var vedo = SEZIONI.filter(function (z) { return !z.si || z.si(); });
    var ora = vedo.filter(function (z) { return z.id === quale; })[0] || vedo[0];
    var prof = (window.SGNube && SGNube.disponibile()) ? SGNube.profilo() : null;
    var s = schermata({ icona: "🏆", titolo: "Classifica", indietro: tornaHome }); s._menu = "classifica"; s.classList.add("cl-pagina");
    var conta = el("span", { class: "am-conta", hidden: "hidden" });
    function segna() { var n = cacheRich ? cacheRich.arrivate.length : 0; conta.textContent = "" + n; conta.hidden = !n; }
    if (prof) {
      s.querySelector(".testa").appendChild(el("button", { class: "cl-amici", onclick: function () { paginaAmici(); } }, [ el("span", { text: "👥 Amici" }), conta ]));
      segna(); aggiornaRichieste().then(segna);
      cuore.controllaTrofei();   // la mia scheda pubblica è aggiornata prima di leggere le altre
    }
    var fila = el("div", { class: "am-schede cl-sezioni", role: "group" }), corpi = {}, tasti = {}, mostrata = false;
    s._contenuto.appendChild(fila);
    if (prof) s._piede.appendChild(el("button", { class: "btn btn-primario cl-tasto", onclick: function () { if (ora.tasto) ora.tasto.fai(); } }));
    else if (cuore.salvaOspite && cuore.allenatori && cuore.allenatori.puntiOspite()) s._piede.appendChild(el("button", { class: "btn btn-primario cl-salva-giu", text: "Salva il profilo", onclick: salva }));   // 👤 (27 dic 2026: negli Allenatori il tasto sta sotto la sua riga)
    else s._piede.appendChild(el("button", { class: "btn btn-primario", text: "👤 Crea / accedi al profilo", onclick: function () { cuore.schermataAccesso(function () { schermataClassifica(ora.id); }); } }));
    vedo.forEach(function (z) {
      tasti[z.id] = el("button", { class: "am-tab", onclick: function () { if (z !== ora) apri(z); } }, [ el("span", { text: z.nome }), el("small", { text: z.sotto }) ]);
      fila.appendChild(tasti[z.id]);
    });
    function salva() { var torna = function () { schermataClassifica(ora.id); }; cuore.salvaOspite(torna, torna); }
    function apri(z) {   // si cambia solo il pezzo sotto; una sezione già aperta è ancora lì, senza ricaricarla
      if (corpi[ora.id]) corpi[ora.id].hidden = true;
      ora = z; ultimaSezione = z.id;
      vedo.forEach(function (y) { tasti[y.id].classList.toggle("attiva", y === z); tasti[y.id].setAttribute("aria-pressed", y === z ? "true" : "false"); });
      var t = s._piede.querySelector(".cl-tasto");
      if (t) { t.hidden = !z.tasto; if (z.tasto) t.textContent = z.tasto.testo; }
      var sg = s._piede.querySelector(".cl-salva-giu"); if (sg) sg.hidden = !!z.gioco;
      var c = corpi[z.id];
      if (c) { c.hidden = false; return; }
      c = corpi[z.id] = el("div", { class: "cl-corpo cl-" + z.id }); s._contenuto.appendChild(c);
      if (z.sopra) z.sopra(c);
      if (prof) z.disegna(c, function () { return !mostrata || !!s.parentNode; }); else z.ospite(c);   // (la prima si disegna prima di mostrare la pagina)
    }
    apri(ora);
    mostra(s); mostrata = true;
  }

  // ---- 📈 i record della Mini Asta: la lista la disegna il gioco (arriva al primo tocco, coi calciatori e i mezzi busti) ----
  function sezRecord(corpo, qui) {
    var g = giocoRecord(), attesa = el("p", { class: "modulo-nota am-carica", text: "Carico i record…" });
    function vai() { if (!qui()) return; svuota(corpo); if (g.albo) g.albo(corpo, {}); else corpo.appendChild(el("p", { class: "link-avviso", text: "Qualcosa è andato storto, riprova." })); }
    if (!cuore.giocoPronto || cuore.giocoPronto(g)) { vai(); return; }
    corpo.appendChild(attesa);
    cuore.scaricaGioco(g).then(vai, function () {   // (non arriva: la schermata d'attesa di tutti i giochi, che riprova da sola e sa se è uscita una versione nuova)
      if (!qui() || corpo.hidden) { if (qui()) attesa.textContent = "I record non sono arrivati: torna tra un attimo."; return; }
      if (!cuore.aspettaGioco(g, function () { schermataClassifica("record"); }, { indietro: function () { schermataClassifica(); } })) vai();
    });
  }

  // ---- 🏆 chi ha più trofei: tra tutti o tra gli amici ----
  // una riga; pos = il posto (0 = «–», null = senza posto); alPiu = cosa fare dopo ➕ / ✓ (se manca, niente tasto dell'amicizia)
  function rigaTrofei(x, pos, torna, alPiu) {
    var medaglia = pos === 1 ? "🥇" : pos === 2 ? "🥈" : pos === 3 ? "🥉" : pos ? pos + "°" : "–";
    var l = x.liv || {};
    var dett = [["💠", l.platino], ["💎", l.diamante], ["🥇", l.oro], ["🥈", l.argento], ["🥉", l.bronzo]]
      .filter(function (d) { return d[1]; }).map(function (d) { return el("span", { class: "am-met", text: d[0] + "\u00a0" + d[1] }); });   // (ogni metallo col suo numero in un pezzo solo: non vanno mai a capo separati)
    var rap = rapporto(x.uid), azione = null;
    if (alPiu) {
      if (rap === "amico") azione = el("span", { class: "am-stato", text: "👥" });
      else if (rap === "inviata") azione = el("span", { class: "am-stato", text: "⏳" });
      else if (rap === "arrivata" || rap === "nessuno") {
        azione = el("button", { class: "am-piu" + (rap === "arrivata" ? " si" : ""), text: rap === "arrivata" ? "✓" : "➕", "aria-label": "Amicizia con " + x.nome, onclick: function (e) {
          e.stopPropagation(); azione.disabled = true;
          chiediA(x, alPiu).catch(function (er) { azione.disabled = false; alert(erroreAmici(er)); });
        } });
      }
    }
    return el("button", { class: "am-riga" + (x.io ? " io" : "") + (pos && pos <= 3 ? " podio p" + pos : ""), onclick: function () { schermataTrofeiAmico(x, torna); } }, [
      pos === null ? null : el("span", { class: "am-pos" + (pos >= 100 ? " c3" : pos >= 10 ? " c2" : ""), text: medaglia }),   // (🕰️ fino al 100°: a 2 e 3 cifre più piccolo)
      faccina(x, "am-fac"),
      el("div", { class: "am-info" }, [
        el("div", { class: "am-nome", text: x.nome + (x.io ? " (tu)" : "") }),
        dett.length ? el("div", { class: "am-dett am-metalli" }, dett) : el("div", { class: "am-dett", text: "Nessun trofeo ancora" })
      ]),
      el("div", { class: "am-num" }, [ el("b", { text: "" + (x.trofei || 0) }), el("span", { text: "/" + totTrofeiTutti() }) ]),
      azione
    ]);
  }
  var TROFEI_VISTA = "tutti";   // tutti | amici (resta quella finché l'app è aperta)
  function sezTrofei(corpo, qui) {
    var io = laMiaScheda(SGNube.profilo()), lista = el("div", { class: "am-corpo" }), giro = 0;
    corpo.appendChild(scelte([["tutti", "🌍 Tutti"], ["amici", "👥 Amici"]], TROFEI_VISTA, function (v) { TROFEI_VISTA = v; carica(); }));
    corpo.appendChild(lista);
    // la lista vecchia resta (più chiara) finché non è pronta la nuova: niente lampeggio
    function metti(righe, nota) {
      svuota(lista); lista.classList.remove("cl-carica");
      righe.forEach(function (n) { lista.appendChild(n); });
      lista.appendChild(el("p", { class: "modulo-nota am-nota", text: nota }));
    }
    function carica() {
      var mio = ++giro, amici = TROFEI_VISTA === "amici";
      if (lista.firstChild) lista.classList.add("cl-carica"); else lista.appendChild(el("p", { class: "modulo-nota am-carica", text: "Carico la classifica…" }));
      (amici ? leggiAmici() : Promise.all([SGNube.classificaGenerale(100), aggiornaRichieste()]).then(function (rr) { return rr[0]; })).then(function (l) {
        if (!qui() || mio !== giro) return;
        // mette in fila e numera: ognuno il suo posto, numeri mai ripetuti (vedi ordinaClassifica)
        function inFila(ll, piu) { return ordinaClassifica(ll).map(function (x, i) { return rigaTrofei(x, i + 1, "generale", piu); }); }
        var altri = l.filter(function (x) { return x.uid !== io.uid; });
        if (amici) return metti(inFila(altri.concat([io])), altri.length ? "Tocca un nome per vedere i suoi trofei." : "Non hai ancora amici: aggiungili da «👥 Amici», qui in alto.");
        var dentro = l.length > altri.length || l.length < 100, piu = function () { if (qui()) carica(); };
        metti(dentro ? inFila(altri.concat([io]), piu) : inFila(altri, piu).concat([ el("div", { class: "am-sep", text: "…" }), rigaTrofei(io, 0, "generale") ]),   // (non sono tra i primi 100: la classifica e poi io in fondo)
          "Tocca ➕ per chiedere l'amicizia, o un nome per vedere i suoi trofei. Chi non apre l'app da 2 mesi non compare, finché non torna.");
      }).catch(function (e) { if (!qui() || mio !== giro) return; metti([], erroreAmici(e)); });
    }
    carica();
  }

  // ---- 👥 gli amici: le richieste, cercarne uno, la lista ----
  function leggiAmici(forza) {   // (prima le richieste: intanto si sistemano le amicizie accettate/tolte dagli altri)
    return aggiornaRichieste(forza).then(function () { var u = SGNube.amici(); return u.length ? SGNube.schede(u) : []; }).then(function (l) { cacheAmici = l; return l; });
  }
  // le strade di prima: dal menu la Classifica (la prima sezione di ORDINE); «generale» i trofei, «albo» i record, «amici» e «richieste» gli amici
  function schermataAmici(scheda) {
    if (scheda === "amici" || scheda === "richieste") return paginaAmici();
    schermataClassifica(scheda === "generale" ? "trofei" : scheda === "albo" ? "record" : null);
  }
  function paginaAmici() {
    var prof = (window.SGNube && SGNube.disponibile()) ? SGNube.profilo() : null;
    if (!prof) return schermataClassifica(ultimaSezione);
    var s = schermata({ icona: "👥", titolo: "Amici", indietro: function () { schermataClassifica(ultimaSezione); } }); s._menu = "classifica:dentro"; s.classList.add("cl-pagina-amici");
    var corpo = el("div", { class: "am-corpo" });
    function qui() { return !!s.parentNode; }
    var campo = el("input", { class: "link-campo", type: "text", maxlength: "20", placeholder: "Cerca un nome…" });
    var bCerca = el("button", { class: "btn btn-primario am-agg", text: "➕ Chiedi" });
    var avviso = el("div", { class: "link-avviso" });
    function cerca() {
      var n = (campo.value || "").trim();
      if (n.length < 2) { avviso.textContent = "Scrivi il nome del profilo del tuo amico."; return; }
      if (SGNube.chiaveNome(n) === SGNube.chiaveNome(prof.nome)) { avviso.textContent = "Quello sei tu 😄"; return; }
      bCerca.disabled = true; avviso.textContent = "Cerco…";
      SGNube.cercaNome(n).then(function (sch) {
        if (!sch) { bCerca.disabled = false; avviso.textContent = "Non trovo nessuno con questo nome. Deve aver aperto l'app almeno una volta dopo l'aggiornamento."; return; }
        var rap = rapporto(sch.uid);
        if (rap === "amico") { bCerca.disabled = false; avviso.textContent = sch.nome + " è già tuo amico."; return; }
        if (rap === "inviata") { bCerca.disabled = false; avviso.textContent = "Hai già mandato la richiesta a " + sch.nome + ": aspetta che accetti."; return; }
        return chiediA(sch, function (msg) { bCerca.disabled = false; campo.value = ""; avviso.textContent = msg; carica(); });
      }).catch(function (e) { bCerca.disabled = false; avviso.textContent = erroreAmici(e); });
    }
    bCerca.onclick = cerca;
    campo.addEventListener("keydown", function (e) { if (e.key === "Enter") cerca(); });
    s._contenuto.appendChild(el("div", { class: "am-cerca-box" }, [ el("div", { class: "am-cerca" }, [campo, bCerca]), avviso ]));
    s._contenuto.appendChild(corpo);
    function persona(nome, omino, emoji) { return { nome: nome || "?", omino: omino || null, emoji: emoji }; }
    function titolo(t) { corpo.appendChild(el("div", { class: "etichetta am-etich", text: t })); }
    function disegna(amici) {
      svuota(corpo);
      var r = cacheRich || { arrivate: [], inviate: [] };
      if (r.arrivate.length) titolo("Vogliono essere tuoi amici");
      r.arrivate.forEach(function (q) {
        var bSi = el("button", { class: "am-piu si", text: "✓", "aria-label": "Accetta", onclick: function () {
          bSi.disabled = true;
          SGNube.accetta(q).then(function () { return aggiornaRichieste(true); }).then(carica).catch(function (e) { bSi.disabled = false; alert(erroreAmici(e)); });
        } });
        var bNo = el("button", { class: "am-togli", text: "✕", "aria-label": "Rifiuta", onclick: function () {
          SGNube.rifiuta(q).then(function () { return aggiornaRichieste(true); }).then(carica).catch(function () {});
        } });
        corpo.appendChild(el("div", { class: "am-riga" }, [
          faccina(persona(q.daNome, q.daOmino, q.daEmoji), "am-fac"),
          el("div", { class: "am-info" }, [ el("div", { class: "am-nome", text: q.daNome || "?" }), el("div", { class: "am-dett", text: "vuole essere tuo amico" }) ]),
          bNo, bSi
        ]));
      });
      titolo("I tuoi amici");
      if (!amici.length) corpo.appendChild(el("p", { class: "modulo-nota am-nota", text: "Non hai ancora amici. Cerca il loro nome qui sopra, oppure chiedi l'amicizia dalla classifica dei Trofei." }));
      ordinaClassifica(amici).forEach(function (x) { corpo.appendChild(rigaTrofei(x, null, "amici")); });
      if (r.inviate.length) titolo("Mandate da te");
      r.inviate.forEach(function (q) {
        corpo.appendChild(el("div", { class: "am-riga" }, [
          el("span", { class: "am-fac" }, [ el("span", { class: "am-emo", text: "⏳" }) ]),
          el("div", { class: "am-info" }, [ el("div", { class: "am-nome", text: q.aNome || "?" }), el("div", { class: "am-dett", text: "in attesa che accetti" }) ]),
          el("button", { class: "am-togli", text: "✕", "aria-label": "Annulla", onclick: function () {
            SGNube.annulla(q).then(function () { return aggiornaRichieste(true); }).then(carica).catch(function () {});
          } })
        ]));
      });
    }
    function carica() {
      return leggiAmici(true).then(function (l) { if (!qui()) return; if (errRich && !cacheRich) throw errRich; disegna(l); })
        .catch(function (e) { if (!qui()) return; var c = corpo.querySelector(".am-carica"); if (c) c.textContent = erroreAmici(e); else avviso.textContent = erroreAmici(e); });
    }
    // quello che si sa già si vede subito, poi si aggiorna
    var miei = SGNube.amici(), noti = (cacheAmici || []).filter(function (x) { return miei.indexOf(x.uid) >= 0; });
    if (cacheRich && noti.length === miei.length) disegna(noti); else corpo.appendChild(el("p", { class: "modulo-nota am-carica", text: "Carico gli amici…" }));
    // "🟢 Fatti vedere online dagli amici" (Passo 6): spento, gli amici non ti vedono col pallino verde (gli inviti arrivano lo stesso)
    if (window.SGAmiciOnline && SGAmiciOnline.visibile) {
      var chkOn = el("input", { type: "checkbox", "aria-label": "Fatti vedere online dagli amici" });
      chkOn.checked = SGAmiciOnline.visibile();
      chkOn.addEventListener("change", function () { SGAmiciOnline.visibile(!!chkOn.checked); });
      s._contenuto.appendChild(el("div", { class: "sl-viva-opz am-presenza" }, [
        el("label", { class: "sl-interruttore" }, [ el("span", { text: "🟢 Fatti vedere online dagli amici" }), chkOn ]),
        el("small", { text: "Vedono quando hai l'app aperta e ti chiamano nella loro Sala. Spento non ti vedono, ma i loro inviti ti arrivano lo stesso." })
      ]));
    }
    mostra(s);
    carica();
  }
  // i trofei di un giocatore, gioco per gioco (+ il tasto per l'amicizia)
  function schermataTrofeiAmico(x, torna) {
    torna = torna || "generale";
    var s = schermata({ titolo: x.nome, sotto: "🏆 " + (x.trofei || 0) + " trofei", indietro: function () { schermataAmici(torna); } });
    s._contenuto.appendChild(el("div", { class: "am-grande" }, [ faccina(x, "am-fac-grande") ]));
    if (!x.io && CITTA_VISIBILE && window.SGCasa) s._contenuto.appendChild(el("button", { class: "btn btn-primario am-casa", text: "🏠 Vai a casa sua", onclick: function () { cuore.schermataCasaAmico(x, torna); } }));
    var l = x.liv || {};
    function cella(cls, ico, nome, f) {
      return el("div", { class: "sm-liv " + cls }, [ el("div", { class: "sm-ico", text: ico }), el("div", { class: "sm-num", html: "<b>" + ((+f) || 0) + "</b>" }), el("div", { class: "sm-nome", text: nome }) ]);
    }
    s._contenuto.appendChild(el("div", { class: "sfide-sommario" }, [
      el("div", { class: "sm-livelli" }, [
        cella("tl-bronzo", "🥉", "Bronzo", l.bronzo), cella("tl-argento", "🥈", "Argento", l.argento),
        cella("tl-oro", "🥇", "Oro", l.oro), cella("tl-diamante", "💎", "Diamante", l.diamante), cella("tl-platino", "💠", "Platino", l.platino)
      ])
    ]));
    var perGioco = x.giochi || {};
    // prima i giochi dove ha più trofei
    giochi.slice().sort(function (a, b) { return (perGioco[b.id] || 0) - (perGioco[a.id] || 0); }).forEach(function (g) {
      var tot = cuore.trofeiDi(g.id).length; if (!tot) return;
      tot++;   // + il Platino del gioco
      var f = (+perGioco[g.id]) || 0, pct = Math.floor(f * 100 / tot), plat = f >= tot;
      s._contenuto.appendChild(el("div", { class: "sfida-gioco" + (plat ? " platinato" : "") }, [
        el("span", { class: "sg-ico", text: g.icona || "🎮" }),
        el("div", { class: "sg-corpo" }, [
          el("div", { class: "sg-nome", text: g.nome }),
          el("div", { class: "sg-sub", html: f + "/" + tot + " trofei" + (plat ? "  ·  💠 Platino!" : "") + " <span class='sg-pct'>" + pct + "%</span>" }),
          el("div", { class: "sg-barra" }, [ el("div", { class: "sg-fill", style: "width:" + pct + "%" }) ])
        ])
      ]));
    });
    var rap = x.io ? "io" : rapporto(x.uid), avviso = el("div", { class: "link-avviso" });
    if (rap === "nessuno" || rap === "arrivata") {
      var b = el("button", { class: "btn btn-primario", text: rap === "arrivata" ? "✅ Accetta l'amicizia" : "➕ Chiedi l'amicizia", onclick: function () {
        b.disabled = true;
        chiediA(x, function (msg) { avviso.textContent = msg; b.textContent = msg.charAt(0) === "✅" ? "👥 Siete amici" : "⏳ Richiesta mandata"; })
          .catch(function (e) { b.disabled = false; avviso.textContent = erroreAmici(e); });
      } });
      s._piede.appendChild(avviso); s._piede.appendChild(b);
    } else if (rap === "inviata") {
      s._piede.appendChild(el("button", { class: "btn btn-fantasma", text: "⏳ Richiesta mandata, aspetta che accetti", disabled: "disabled" }));
    } else if (rap === "amico") {
      s._piede.appendChild(el("button", { class: "btn btn-fantasma", text: "✕ Togli dagli amici", onclick: function () {
        chiediConferma("Togliere " + x.nome + " dagli amici?", "Sparirete dalla lista amici l'uno dell'altro. Potrai sempre richiedere l'amicizia.", "✕ Togli", function () {
          SGNube.togliAmico(x.uid).catch(function () {});
          cacheAmici = (cacheAmici || []).filter(function (y) { return y.uid !== x.uid; });
          paginaAmici();
        });
      } }));
    }
    s._piede.appendChild(el("button", { class: "btn btn-fantasma", text: "‹ Indietro", onclick: function () { schermataAmici(torna); } }));
    mostra(s);
  }

  // ---- Proposte e segnalazioni ----
  // I messaggi arrivano per email a chi gestisce Revel House (revelhouse.app@gmail.com) passando da Web3Forms
  // (26 nov 2026: prima andavano ai moduli di Netlify, che su GitHub Pages non ci sono). La chiave NON è una password:
  // dice solo a Web3Forms a quale email spedire, e sta nel codice apposta (si crea su web3forms.com con l'email).
  var WEB3FORMS_CHIAVE = "5db615ee-c166-4a3e-97de-a02f343c1091";
  var OGGETTO_MODULO = { proposte: "💡 Proposta da Revel House", bug: "🐞 Problema su Revel House" };
  function inviaModulo(nomeModulo, dati) {
    if (!WEB3FORMS_CHIAVE) return Promise.reject(new Error("manca la chiave"));
    var corpo = { access_key: WEB3FORMS_CHIAVE, subject: OGGETTO_MODULO[nomeModulo] || "Revel House", from_name: "Revel House", botcheck: "" };
    for (var k in dati) corpo[k] = dati[k] == null ? "" : dati[k];
    return fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(corpo)
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) {
      if (!r.ok || !j.success) throw new Error("invio non riuscito"); return true;
    }); });
  }

  function schermataModulo(opts) {
    var s = schermata({ icona: opts.icona, titolo: opts.titolo, sotto: opts.sotto, indietro: schermataHome });
    s._contenuto.appendChild(el("p", { class: "modulo-nota", text: opts.nota }));
    var nome = el("input", { class: "link-campo", type: "text", placeholder: "Il tuo nome (facoltativo)", maxlength: "24" });
    var testo = el("textarea", { class: "modulo-testo", placeholder: opts.placeholder, rows: "6" });
    var avviso = el("div", { class: "link-avviso" });
    s._contenuto.appendChild(nome);
    s._contenuto.appendChild(testo);
    s._contenuto.appendChild(avviso);
    var invia = el("button", { class: "btn btn-primario", text: opts.bottone, onclick: function () {
      var msg = (testo.value || "").trim();
      if (msg.length < 3) { avviso.textContent = "Scrivi prima il messaggio."; return; }
      invia.disabled = true; avviso.textContent = "Invio in corso…";
      var dati = { nome: (nome.value || "").trim() || "Anonimo", messaggio: msg };
      if (opts.contesto) dati.contesto = opts.contesto();
      inviaModulo(opts.modulo, dati).then(function () { grazie(opts.grazie); })
        .catch(function () {
          invia.disabled = false;
          avviso.textContent = "Non sono riuscito a inviare: controlla la rete e riprova, oppure copia il testo e scrivilo a revelhouse.app@gmail.com.";
          testo.focus(); testo.select();
        });
    }});
    s._piede.appendChild(invia);
    mostra(s);
  }

  function grazie(testo) {
    var s = schermata({});
    s._contenuto.appendChild(el("div", { class: "passa" }, [
      el("div", { class: "emoji", text: "🙏" }),
      el("div", { class: "grande", text: "Grazie!" }),
      el("p", { class: "tenue centro", text: testo })
    ]));
    s._piede.appendChild(el("button", { class: "btn btn-primario", text: "🏠 Torna ai giochi", onclick: schermataHome }));
    mostra(s);
  }

  function schermataProposte() {
    schermataModulo({
      modulo: "proposte", icona: "💡", titolo: "Proposte", sotto: "Hai un'idea? Scrivila qui",
      nota: "Un gioco nuovo, una carta da aggiungere, una regola da cambiare… scrivi pure. La legge soltanto chi gestisce il gioco.",
      placeholder: "La mia idea è…", bottone: "Invia la proposta",
      grazie: "La tua proposta è arrivata. Se è buona, la vedrai comparire nel gioco!"
    });
  }

  function schermataBug() {
    schermataModulo({
      modulo: "bug", icona: "🐞", titolo: "Segnala un problema", sotto: "Qualcosa non funziona?",
      nota: "Racconta cosa stavi facendo e cosa è andato storto. Più sei preciso, più in fretta lo sistemiamo.",
      placeholder: "Stavo giocando a… e invece di… è successo…",
      bottone: "Invia la segnalazione",
      grazie: "Segnalazione ricevuta: ci aiuta a sistemare il gioco.",
      contesto: function () {
        var v = (window.SG_NOVITA && window.SG_NOVITA[0] && window.SG_NOVITA[0].v) || window.SG_NOVITA_V || "?";
        return "versione " + v + " · schermo " + window.innerWidth + "x" + window.innerHeight + " · " + navigator.userAgent;
      }
    });
  }

  // ---- 📊 le statistiche di ogni gioco: partite, vinte, perse, % di vittorie, tempo giocato, serie migliore ----
  //      (le scrive premiaPartita a fine partita; contano dal 10 ottobre 2026. Il Black Jack ha anche le sue mani di sempre)
  function tempoGiocato(sec) {
    var m = Math.round((sec || 0) / 60);
    if (m < 1) return sec > 0 ? "meno di 1 min" : "0 min";
    if (m < 60) return m + " min";
    var h = Math.floor(m / 60), r = m % 60;
    return cifre(h) + " h" + (r && h < 100 ? " " + r + " min" : "");
  }
  function quandoGiocato(ms) {
    if (!ms) return "";
    var oggi = new Date(); oggi.setHours(0, 0, 0, 0);
    var giorni = Math.floor((oggi.getTime() - new Date(ms).setHours(0, 0, 0, 0)) / 86400000);
    return giorni <= 0 ? "oggi" : giorni === 1 ? "ieri" : giorni < 7 ? giorni + " giorni fa" : giorni < 30 ? Math.floor(giorni / 7) + (giorni < 14 ? " settimana fa" : " settimane fa") : "più di un mese fa";
  }
  function totaliGiocato(gi) {
    var t = { p: 0, v: 0, s: 0, t: 0 };
    Object.keys(gi || {}).forEach(function (k) { var x = gi[k] || {}; t.p += x.p || 0; t.v += x.v || 0; t.s += x.s || 0; t.t += x.t || 0; });
    return t;
  }
  function percVittorie(x) { var n = (x.v || 0) + (x.s || 0); return n ? Math.round((x.v || 0) * 100 / n) + "%" : "—"; }
  function schermataStatistiche(dopo) {
    var p = SGNube.profilo(); if (!p) return (dopo || schermataHome)();
    var gi = (SGNube.giocato && SGNube.giocato()) || {}, tot = totaliGiocato(gi);
    var s = schermata({ icona: "📊", titolo: "Statistiche", sotto: p.nome, indietro: function () { (dopo || schermataHome)(); } });
    function cella(valore, nome, cls) { return el("div", { class: "st-cella" + (cls ? " " + cls : "") }, [ el("b", { text: "" + valore }), el("small", { text: nome }) ]); }
    // in alto i totali
    s._contenuto.appendChild(el("div", { class: "st-griglia st-totali" }, [ cella(tempoGiocato(tot.t), "Tempo giocato"), cella(cifre(tot.p), "Partite"), cella(percVittorie(tot), "Vittorie") ]));
    var gf = p.giorniFila || 0, gm = p.giorniFilaMax || gf;   // 🔥 i giorni di fila in cui sei entrato
    if (gf) {
      var pp = cuore.prossimoPremioGiorni(gf);
      s._contenuto.appendChild(el("div", { class: "st-fuoco" }, [
        el("span", { class: "st-fuoco-ico", text: "🔥" }),
        el("span", { class: "st-fuoco-testo" }, [ el("b", { text: gf + (gf === 1 ? " giorno di fila" : " giorni di fila") }), el("small", { text: "Record: " + gm + " · prossimo premio a " + pp.giorno + " giorni: " + cifre(pp.monete) + " 🪙" }) ])
      ]));
    }
    var lista = giochi.filter(function (g) { return gi[g.id] && gi[g.id].p; }).sort(function (a, b) { return (gi[b.id].t || 0) - (gi[a.id].t || 0) || gi[b.id].p - gi[a.id].p; });
    if (lista.length) s._contenuto.appendChild(el("p", { class: "modulo-nota", html: "Il tuo gioco preferito: <b>" + lista[0].icona + " " + lista[0].nome + "</b> (" + tempoGiocato(gi[lista[0].id].t) + ")" }));
    // un riquadro per ogni gioco giocato, dal più giocato
    lista.forEach(function (g) {
      var x = gi[g.id], q = quandoGiocato(x.u);
      var r = el("div", { class: "st-gioco" }, [
        el("div", { class: "st-testa" }, [ el("span", { class: "st-ico", text: g.icona || "🎲" }), el("b", { text: g.nome }), el("small", { text: q ? "ultima volta " + q : "" }) ]),
        el("div", { class: "st-griglia" }, [ cella(cifre(x.p), "Partite"), cella(cifre(x.v || 0), "Vinte", "verde"), cella(cifre(x.s || 0), "Perse", "rosso"), cella(percVittorie(x), "% vittorie") ]),
        el("div", { class: "st-riga" }, [ el("span", { text: "⏱️ " + tempoGiocato(x.t) }), x.serieMax ? el("span", { text: "🔥 Serie migliore: " + x.serieMax + (x.serieMax === 1 ? " vittoria" : " vittorie di fila") }) : null, x.rec ? el("span", { text: "🏅 Record: " + cifre(x.rec) + " punti" }) : null ])
      ]);
      if (g.id === "blackjack") {   // il Black Jack conta anche le mani (da sempre)
        var bj = (p.stat && p.stat.blackjack) || {};
        if (bj.maniGiocate) r.appendChild(el("div", { class: "st-riga" }, [ el("span", { text: "🃏 Mani: " + cifre(bj.maniVinte || 0) + " vinte su " + cifre(bj.maniGiocate) }), el("span", { text: "✨ Black Jack fatti: " + cifre(bj.blackjackFatti || 0) }), bj.vincitaMax ? el("span", { text: "💰 Vincita più alta: " + cifre(bj.vincitaMax) }) : null ]));
      }
      s._contenuto.appendChild(r);
    });
    if (!lista.length) s._contenuto.appendChild(el("p", { class: "modulo-nota", text: "Ancora niente qui: gioca una partita col tuo profilo e le statistiche si riempiono." }));
    s._contenuto.appendChild(el("p", { class: "modulo-nota st-nota", text: "Contano le partite giocate col profilo dal 10 ottobre 2026. Le partite sullo stesso telefono in cui non giochi col tuo nome contano nelle partite e nel tempo, non nelle vittorie." }));
    mostra(s);
  }

  // dopo il login il profilo (Firestore) arriva un istante dopo: aspetta che ci sia

  // ---- al cuore: quello di questo pezzo che usano il cuore e gli altri pezzi ----
  cuore.aggiornaRichieste = aggiornaRichieste; cuore.chiediA = chiediA; cuore.rapporto = rapporto; cuore.schermataAmici = schermataAmici;
  cuore.schermataClassifica = schermataClassifica; cuore.scelteClassifica = scelte;
  cuore.schermataBug = schermataBug; cuore.schermataProposte = schermataProposte; cuore.schermataStatistiche = schermataStatistiche;
  cuore.schermataTrofeiAmico = schermataTrofeiAmico; cuore.tempoGiocato = tempoGiocato; cuore.totaliGiocato = totaliGiocato;
  Object.defineProperty(cuore, "cacheRich", { get: function () { return cacheRich; }, configurable: true });
})();
