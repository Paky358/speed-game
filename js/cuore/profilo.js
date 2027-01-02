/* =========================================================
   PEZZO DEL CUORE — 👤 IL PROFILO
   L'ultimo profilo ricordato su questo telefono, l'accesso (nome + password, anche in cloud),
   «Crea il tuo profilo», il profilo e l'avatar obbligatori al primo ingresso (dal 15 ott 2026),
   benvenuto, bentornato, «senza internet» e l'invito di chi arriva da un link.
   Gli aiuti di base dei profili (leggiL, scriviL, profili, profiloAttivo) restano nel cuore.
   Pezzo del cuore (js/core.js): prende gli aiuti dal cuore all'inizio («dal cuore»)
   e in fondo gli lascia quello che usano gli altri («al cuore»). Vedi AGENTS.md.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  // ---- dal cuore: gli aiuti che questo pezzo usa (non cambiano mai, si prendono una volta) ----
  var el = cuore.el, chiediConferma = cuore.chiediConferma, schermata = cuore.schermata, mostra = cuore.mostra, pillola = cuore.pillola,
      schermataHome = cuore.schermataHome, riquadroLivello = cuore.riquadroLivello, eProprietario = cuore.eProprietario,
      AVATAR_NUOVO = cuore.AVATAR_NUOVO, avatarNuoviSpenti = cuore.avatarNuoviSpenti, AVATAR_A = cuore.AVATAR_A, avatarAAmmesso = cuore.avatarAAmmesso, avatarASpento = cuore.avatarASpento, K_PROFILI = cuore.K_PROFILI, K_ATTIVO = cuore.K_ATTIVO,
      FACCINE = cuore.FACCINE, leggiL = cuore.leggiL, scriviL = cuore.scriviL, profili = cuore.profili, profiloAttivo = cuore.profiloAttivo,
      giocoDa = cuore.giocoDa, cifre = cuore.cifre, audioCtx = cuore.audioCtx;

  // ---- l'ultimo profilo usato su questo telefono: { nome, omino } (mai la password). Serve se la sessione scade
  //      (si chiede solo la password, col nome già scritto) o se all'apertura manca la rete (si entra lo stesso) ----
  var K_ULTIMO = "sg-ultimo-profilo";
  var senzaRete = false;   // la sessione è sparita e manca la rete: intanto si gioca col profilo ricordato (nome e avatar)
  function ricordoProfilo() { var r = leggiL(K_ULTIMO, null); return r && r.nome ? r : null; }
  function ricordaProfilo() {
    var io = window.SGNube && SGNube.disponibile() && SGNube.profilo() ? profiloAttivo() : null;
    if (!io || !io.cloud || !io.nome) return;
    var r = { nome: io.nome, omino: io.omino || null };
    if (JSON.stringify(r) !== JSON.stringify(ricordoProfilo())) scriviL(K_ULTIMO, r);
    if (profiloUscito()) dimenticaUscito();   // (di nuovo dentro: niente più «Entra come…»)
  }
  function dimenticaProfilo() { try { localStorage.removeItem(K_ULTIMO); } catch (e) {} }
  // 🔑 (7 dic 2026 sera) chi ha toccato «Esci» su questo telefono: { nome, omino } (mai la password). L'ingresso gli propone
  // «Entra come Paky» (basta la password) o, se il profilo non aveva la password e la sa ancora il telefono, «Rientra come Paky»
  var K_USCITO = "sg-profilo-uscito";
  function profiloUscito() { var r = leggiL(K_USCITO, null); return r && r.nome ? r : null; }
  function dimenticaUscito() { try { localStorage.removeItem(K_USCITO); } catch (e) {} }
  function profiloRicordato() { var r = ricordoProfilo(); return r ? { id: "ricordo", nome: r.nome, emoji: "🙂", omino: r.omino || null, omini: null, ominoN: 0, cloud: false, ricordo: true } : null; }
  function salvaProfilo(p) {
    var lista = profili().filter(function (x) { return x.id !== p.id; });
    lista.unshift(p);
    if (lista.length > 12) lista = lista.slice(0, 12);
    scriviL(K_PROFILI, lista); scriviL(K_ATTIVO, p.id);
  }

  // 🗂 (31 dic 2026) IL PIANO DEI VIDEO, solo per IL PAPPONE: la sua pagina PRIVATA fuori dall'app (la apre solo il suo account di Claude: per
  // chiunque altro l'indirizzo non si apre). Se un giorno la pagina cambia casa, si cambia SOLO questa riga. Vuoto = niente voce e niente #piano
  var PIANO_VIDEO = "https://claude.ai/artifact/HXAUyF3tJFqfWfmVFH3xmA";
  // revelhouse.it/#piano: aspetta di sapere chi è entrato, poi porta lì solo lui (nella stessa scheda: una scheda nuova senza un tocco il
  // browser la blocca); per tutti gli altri è la prima schermata di sempre
  function pianoDaSolo() {
    var t0 = Date.now(), url = PIANO_VIDEO; if (!url || !/^#piano$/i.test(location.hash)) return;
    (function guarda() {
      try { if (eProprietario() && document.querySelector(".home")) return window.__pianoVai ? window.__pianoVai(url) : location.replace(url); } catch (e) {}   // (__pianoVai: le prove)
      if (Date.now() - t0 < 30000) setTimeout(guarda, 300);
    })();
  }
  pianoDaSolo();

  function schermataCaricamento() {
    var s = schermata({ icona: "⚡", titolo: "Revel House", sotto: "Un attimo…" });
    s._contenuto.appendChild(el("p", { class: "modulo-nota", style: "text-align:center", text: "Sto caricando il tuo profilo…" }));
    mostra(s);
  }

  function schermataAccesso(dopo) {
    var osp = !(window.SGNube && SGNube.profilo && SGNube.profilo()) && ospite();
    if (osp) return schermataOspite(dopo, osp);   // 👤 chi gioca da ospite: il suo profilo sul telefono, con «Salva il tuo profilo»
    if (window.SGNube && SGNube.disponibile()) return schermataAccessoCloud(dopo);
    var lista = profili();
    var s = schermata({ icona: "👤", titolo: "Il tuo profilo", sotto: "Crea il tuo oppure accedi", indietro: schermataHome });
    s._contenuto.appendChild(el("p", { class: "modulo-nota",
      text: "Il profilo serve solo a non riscrivere ogni volta nome e faccina. Resta su questo telefono: non c'è nessuna password." }));
    if (lista.length) {
      s._contenuto.appendChild(el("div", { class: "etichetta", text: "Profili su questo telefono" }));
      lista.slice(0, 4).forEach(function (p) {
        s._contenuto.appendChild(el("button", { class: "profilo-riga", onclick: function () { scriviL(K_ATTIVO, p.id); dopo(); } }, [
          el("span", { class: "av", text: p.emoji }),
          el("span", { class: "nm", text: p.nome }),
          el("span", { class: "frecc", text: "›" })
        ]));
      });
    }
    s._piede.appendChild(el("button", { class: "btn btn-primario", text: "➕ Crea profilo", onclick: function () { schermataCreaProfilo(dopo, null); } }));
    var bAcc = el("button", { class: "btn btn-fantasma", text: "👤 Accedi con un profilo salvato", onclick: function () { schermataScegliProfilo(dopo); } });
    if (!lista.length) bAcc.disabled = true;
    s._piede.appendChild(bAcc);
    mostra(s);
  }

  function schermataScegliProfilo(dopo) {
    var s = schermata({ icona: "👤", titolo: "Accedi", sotto: "Scegli il tuo profilo", indietro: function () { schermataAccesso(dopo); } });
    profili().forEach(function (p) {
      s._contenuto.appendChild(el("button", { class: "profilo-riga", onclick: function () { scriviL(K_ATTIVO, p.id); dopo(); } }, [
        el("span", { class: "av", text: p.emoji }),
        el("span", { class: "nm", text: p.nome }),
        el("span", { class: "frecc", text: "›" })
      ]));
    });
    mostra(s);
  }

  function schermataCreaProfilo(dopo, esistente) {
    var scelta = { emoji: (esistente && esistente.emoji) || FACCINE[0] };
    var s = schermata({ icona: "👤", titolo: esistente ? "Modifica profilo" : "Crea profilo",
      indietro: function () { schermataAccesso(dopo); } });
    var nome = el("input", { class: "link-campo", type: "text", maxlength: "16",
      placeholder: "Come ti chiami?", value: (esistente && esistente.nome) || "" });
    s._contenuto.appendChild(nome);
    s._contenuto.appendChild(el("div", { class: "etichetta", text: "Scegli la faccina" }));
    var griglia = el("div", { class: "faccine" });
    FACCINE.forEach(function (e) {
      griglia.appendChild(el("button", { class: "faccina" + (e === scelta.emoji ? " attiva" : ""), text: e,
        onclick: function () {
          scelta.emoji = e;
          [].forEach.call(griglia.children, function (c) { c.className = "faccina" + (c.textContent === e ? " attiva" : ""); });
        } }));
    });
    s._contenuto.appendChild(griglia);
    var avviso = el("div", { class: "link-avviso" });
    s._contenuto.appendChild(avviso);
    s._piede.appendChild(el("button", { class: "btn btn-primario", text: "Salva ▶", onclick: function () {
      var n = (nome.value || "").trim();
      if (n.length < 2) { avviso.textContent = "Scrivi il tuo nome."; return; }
      salvaProfilo({ id: (esistente && esistente.id) || ("p" + Date.now() + Math.floor(Math.random() * 999)), nome: n, emoji: scelta.emoji });
      dopo();
    }}));
    mostra(s);
  }

  // ---- profili in cloud (Firebase): nome + password, ti seguono ovunque ----
  function schermataAccessoCloud(dopo) {
    var p = SGNube.profilo();
    if (p) {   // già dentro: mostra il profilo, le statistiche e il tasto esci
      var gIco = cuore.mioGettone && cuore.mioGettone();   // (coi gettoni in cima la sua emoji, non la faccina gialla del profilo)
      var sp = schermata({ icona: (gIco && gIco.e) || p.emoji || "👤", titolo: p.nome, sotto: "Il tuo profilo", indietro: function () { (dopo || schermataHome)(); } });   // dalla città si torna in città
      if (!dopo || dopo === schermataHome) sp._menu = "profilo";   // 📱 aperto dalla home o dal menu: col menu sotto
      // 🔒 (7 dic 2026) chi è entrato senza password: la mette qui (per ritrovare il profilo su un altro telefono); chi ce l'ha la cambia.
      //  Finché la password non c'è il tasto sta IN CIMA, ben visibile (il proprietario: «noi glielo ricordiamo sempre»); poi torna giù.
      var senzaPw = senzaPassword(p);
      var bPw = el("button", { class: "st-tasto st-password" + (senzaPw ? " da-fare in-cima" : ""), onclick: function () { schermataPassword(p, function () { schermataAccessoCloud(dopo); }); } }, [
        el("span", { class: "st-tasto-ico", text: "🔒" }),
        el("span", { class: "st-tasto-testo" }, senzaPw
          ? [ el("b", { text: "Metti una password" }), el("small", { text: "Così nessuno entra col tuo profilo e lo ritrovi anche su un altro telefono" }) ]
          : [ el("b", { text: "Cambia la password" }), el("small", { text: "Quella che usi per entrare col tuo nome" }) ]),
        el("span", { class: "st-tasto-va", text: "›" })
      ]);
      if (senzaPw) sp._contenuto.appendChild(bPw);
      if (cuore.GETTONI && window.SGGettone) {   // 😀 il gettone e il tasto per cambiarlo
        var gP = cuore.mioGettone && cuore.mioGettone();
        sp._contenuto.appendChild(el("div", { class: "omino-profilo gt-profilo" }, [
          el("div", { class: "omino-palco gt-palco", html: SGGettone.svg(gP || SGGettone.riserva(p.nome), { quadrato: true }) }),
          el("button", { class: "btn btn-fantasma", text: "✏️ Cambia emoji e colore", onclick: function () { cuore.schermataGettone(function () { schermataAccessoCloud(dopo); }, function () { schermataAccessoCloud(dopo); }); } })
        ]));
      }
      else if (window.SGOmino) sp._contenuto.appendChild(el("div", { class: "omino-profilo" }, [
        el("div", { class: "omino-palco" + (p.omino ? "" : " vuoto"), html: SGOmino.svg(p.omino || SGOmino.casuale(p.nome)) }),
        el("button", { class: "btn " + (p.omino ? "btn-fantasma" : "btn-primario"), text: p.omino ? "✏️ Modifica il tuo avatar" : "🧍 Crea il tuo avatar",
          onclick: function () { cuore.schermataOmino(function () { schermataAccessoCloud(dopo); }); } })
      ]));
      try { var bhP = cuore.bacheca && cuore.bacheca.sezioneProfilo(); if (bhP) sp._contenuto.appendChild(bhP); } catch (e) {}   // 🏛️ la bacheca delle stagioni della Mini Asta
      if (cuore.voci && cuore.voci.acceso()) sp._contenuto.appendChild(cuore.voci.rigaProfilo(function () { schermataAccessoCloud(dopo); }));   // 🔊 lo shop delle voci d'ingresso
      if (window.SGLivelli && SGNube.progressione) {
        sp._contenuto.appendChild(el("div", { class: "etichetta", text: "⭐ Livello e Speed Coins" }));
        sp._contenuto.appendChild(riquadroLivello(SGNube.progressione()));
      }
      // le statistiche di tutti i giochi stanno in una schermata a parte
      var tot = cuore.totaliGiocato(SGNube.giocato ? SGNube.giocato() : {});
      sp._contenuto.appendChild(el("button", { class: "st-tasto", onclick: function () { cuore.schermataStatistiche(function () { schermataAccessoCloud(dopo); }); } }, [
        el("span", { class: "st-tasto-ico", text: "📊" }),
        el("span", { class: "st-tasto-testo" }, [ el("b", { text: "Le tue statistiche" }), el("small", { text: tot.p ? cifre(tot.p) + (tot.p === 1 ? " partita" : " partite") + " · " + cuore.tempoGiocato(tot.t) + " giocati" : "Vittorie, sconfitte e tempo di ogni gioco" }) ]),
        el("span", { class: "st-tasto-va", text: "›" })
      ]));
      if (!senzaPw) sp._contenuto.appendChild(bPw);   // (🔒 «Cambia la password»: al suo posto di sempre)
      // 🏠📦 (26 nov 2026) il profilo su un altro telefono senza password (o nell'app reinstallata su iPhone)
      if (window.SGTrasloco && SGTrasloco.acceso()) sp._contenuto.appendChild(el("button", { class: "st-tasto st-trasloco", onclick: function () { portaSuAltroTelefono(this); } }, [
        el("span", { class: "st-tasto-ico", text: "📲" }),
        el("span", { class: "st-tasto-testo" }, [ el("b", { text: "Porta il profilo su un altro telefono" }), el("small", { text: "Un codice per entrare senza password" }) ]),
        el("span", { class: "st-tasto-va", text: "›" })
      ]));
      // solo il proprietario: come sono fatti i bot di tutti i giochi
      if (eProprietario() && window.SGOmino) sp._contenuto.appendChild(el("button", { class: "st-tasto st-bot", onclick: function () { cuore.schermataBot(function () { schermataAccessoCloud(dopo); }); } }, [
        el("span", { class: "st-tasto-ico", text: "🤖" }),
        el("span", { class: "st-tasto-testo" }, [ el("b", { text: "I Bot" }), el("small", { text: "Avatar, nomi e livelli dei bot di tutti i giochi" }) ]),
        el("span", { class: "st-tasto-va", text: "›" })
      ]));
      // 📊 (13 dic 2026) solo il proprietario: i numeri anonimi di chi entra, torna e gioca (js/cuore/numeri.js)
      if (eProprietario() && cuore.numeriAcceso && cuore.numeriAcceso()) sp._contenuto.appendChild(el("button", { class: "st-tasto st-numeri", onclick: function () { cuore.schermataNumeri(function () { schermataAccessoCloud(dopo); }); } }, [
        el("span", { class: "st-tasto-ico", text: "📊" }),
        el("span", { class: "st-tasto-testo" }, [ el("b", { text: "Numeri" }), el("small", { text: "Chi arriva, chi torna e chi gioca: oggi, 7 e 28 giorni" }) ]),
        el("span", { class: "st-tasto-va", text: "›" })
      ]));
      // 🗂 (31 dic 2026) solo il proprietario: il calendario dei video da pubblicare, in una scheda nuova (PIANO_VIDEO)
      if (eProprietario() && PIANO_VIDEO) sp._contenuto.appendChild(el("a", { class: "st-tasto st-piano", href: PIANO_VIDEO, target: "_blank", rel: "noopener noreferrer" }, [
        el("span", { class: "st-tasto-ico" }, [ el("span", { class: "emo", "data-e": "📅", "aria-hidden": "true", text: "📅" }) ]),
        el("span", { class: "st-tasto-testo" }, [ el("b", { text: "Piano dei video" }), el("small", { text: "I video da pubblicare, giorno per giorno" }) ]),
        el("span", { class: "st-tasto-va", text: "›" })
      ]));
      // 🎨 (16 nov 2026) solo il proprietario: le facce di TUTTI i calciatori della Mini Asta, oggi e tutte le stagioni (l'editor sta nel gioco: si scarica)
      // (17 nov 2026: anche chi lo aiuta, cuore.aiutaFacce: le sue facce vanno nella sua scheda)
      if (eProprietario() || (cuore.aiutaFacce && cuore.aiutaFacce())) sp._contenuto.appendChild(el("button", { class: "st-tasto st-facce", onclick: function () {
        var g = cuore.giocoDa && cuore.giocoDa("astafanta");
        var apri = function () { if (window.SGAstaAspetto && SGAstaAspetto.facce) SGAstaAspetto.facce(); };
        if (!cuore.aspettaGioco(g, apri, { indietro: function () { schermataAccessoCloud(dopo); } })) apri();

      } }, [
        el("span", { class: "st-tasto-ico", text: "🎨" }),
        el("span", { class: "st-tasto-testo" }, [ el("b", { text: "Facce dei calciatori" }), el("small", { text: "Tutti i calciatori della Mini Asta, di oggi e di tutte le stagioni" }) ]),
        el("span", { class: "st-tasto-va", text: "›" })
      ]));
      // 🎙️ (5 dic 2026) solo il proprietario: la voce della Tombola, numero per numero (lo strumento sta nel gioco: si scarica)
      if (eProprietario()) sp._contenuto.appendChild(el("button", { class: "st-tasto st-voce-tombola", onclick: function () {
        var g = cuore.giocoDa && cuore.giocoDa("tombola"), torna = function () { schermataAccessoCloud(dopo); };
        var apri = function () { if (window.SGTombolaVoce) SGTombolaVoce.apri(torna); };
        if (!cuore.aspettaGioco(g, apri, { indietro: torna })) apri();
      } }, [
        el("span", { class: "st-tasto-ico", text: "🎙️" }),
        el("span", { class: "st-tasto-testo" }, [ el("b", { text: "Voce della Tombola" }), el("small", { text: "I 90 numeri e la smorfia, registrati uno per uno" }) ]),
        el("span", { class: "st-tasto-va", text: "›" })
      ]));

      // 🎨 gli avatar «illustrati» (strada A): solo gli account di prova (IL PAPPONE e MARIO), finché li provano loro (l'app si riapre, così ogni gioco li ridisegna)
      if (AVATAR_A === "proprietario" && avatarAAmmesso() && window.SGOmino) sp._contenuto.appendChild(el("button", { class: "st-tasto st-avnuovi st-ava", onclick: function () {
        try { localStorage.setItem("sg-avatar-a", avatarASpento() ? "1" : "0"); } catch (e) {}
        location.reload();
      } }, [
        el("span", { class: "st-tasto-ico", text: "🎨" }),
        el("span", { class: "st-tasto-testo" }, [ el("b", { text: avatarASpento() ? "Avatar illustrati: spenti" : "Avatar illustrati: accesi" }),
          el("small", { text: avatarASpento() ? "Tocca per vedere il disegno nuovo. Per ora lo vedono solo pochi account" : "Il disegno nuovo: per ora lo vedono solo pochi account. Tocca per tornare a quello di oggi" }) ]),
        el("span", { class: "st-tasto-va", text: "›" })
      ]));
      // solo il proprietario, finché gli avatar nuovi li prova lui: si spengono e si riaccendono (l'app si riapre, così ogni gioco li ridisegna)
      if (AVATAR_NUOVO === "proprietario" && eProprietario() && window.SGOmino) sp._contenuto.appendChild(el("button", { class: "st-tasto st-avnuovi", onclick: function () {
        try { localStorage.setItem("sg-avatar-stile", avatarNuoviSpenti() ? "rifinito" : "classico"); } catch (e) {}
        location.reload();
      } }, [
        el("span", { class: "st-tasto-ico", text: "🧍" }),
        el("span", { class: "st-tasto-testo" }, [ el("b", { text: avatarNuoviSpenti() ? "Avatar nuovi: spenti" : "Avatar nuovi: accesi" }),
          el("small", { text: avatarNuoviSpenti() ? "Tocca per vedere il disegno nuovo («Mii rifinito»). Lo vedi solo tu" : "Il disegno nuovo («Mii rifinito»): lo vedi solo tu. Tocca per tornare a quello di oggi" }) ]),
        el("span", { class: "st-tasto-va", text: "›" })
      ]));
      // 📜 (26 nov 2026) privacy, regole e crediti (pagine del sito, si aprono a parte) e la cancellazione del profilo
      sp._contenuto.appendChild(cuore.lineaLegale ? cuore.lineaLegale("pf-legale") : el("div"));
      if (SGNube.cancella) sp._contenuto.appendChild(el("button", { class: "pf-cancella", text: "🗑️ Cancella il mio profilo", onclick: function () {
        chiediConferma("Cancellare il profilo per sempre?", "Spariscono nome, gettone, livello, Speed Coins, trofei, statistiche e amici. Non si può tornare indietro.", "🗑️ Continua", function () {
          schermataCancellaProfilo(p, function () { schermataAccessoCloud(dopo); });
        });
      } }));
      sp._piede.appendChild(el("button", { class: "btn btn-fantasma", text: "🚪 Esci dal profilo", onclick: function () {
        var esci = function () {
          dimenticaProfilo();   // uscito apposta: all'apertura non si rientra da soli…
          scriviL(K_USCITO, { nome: p.nome, omino: p.omino || null });   // …ma l'ingresso propone «Entra come Paky» (o «Rientra come Paky»: la password nascosta resta su questo telefono)
          SGNube.esci().then(function () { schermataBenvenuto(schermataHome); });   // il profilo serve: si crea o si entra con un altro
        };
        if (senzaPassword(p)) return cuore.chiediScelta("Uscire dal profilo?", "Il tuo profilo non ha ancora una password: lo ritrovi solo su questo telefono («Rientra come " + p.nome + "»). Con una password lo ritrovi su ogni telefono.", [
          { testo: "🔒 Prima metto la password", classe: "btn-primario", fn: function () { schermataPassword(p, function () { schermataAccessoCloud(dopo); }); } },
          { testo: "🚪 Esci lo stesso", classe: "btn-rosso", fn: esci }
        ]);
        chiediConferma("Sei sicuro di voler uscire dal profilo?", "Se non ricordi la password non potrai più accedere.", "🚪 Esci", esci);
      } }));
      mostra(sp); return;
    }
    // senza profilo: il benvenuto (o, se questo telefono ricorda il profilo, solo la password)
    var ric = ricordoProfilo();
    if (ric) return schermataBentornato(dopo || schermataHome, ric, { indietro: dopo || schermataHome });
    schermataBenvenuto(dopo || schermataHome);
  }

  // 🗑️ (26 nov 2026) la cancellazione del profilo: per sicurezza si riscrive la password, poi Firebase (SGNube.cancella) e il telefono
  function svuotaTelefono() {
    try {
      var via = [];
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^sg-/.test(k)) via.push(k); }
      via.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) {}
    try { sessionStorage.clear(); } catch (e) {}
  }
  function schermataCancellaProfilo(p, indietro) {
    var s = schermataProfiloBase("bp-cancella", indietro), c = s._contenuto, auto = pwAuto(p.nome);
    c.appendChild(testaProfilo("Cancella il profilo", auto ? "Dopo, il profilo «" + p.nome + "» non c'è più: né qui né su nessun altro telefono."
      : "Per sicurezza scrivi la password di «" + p.nome + "». Dopo, il profilo non c'è più: né qui né su nessun altro telefono."));
    var nome = el("input", { type: "text", autocomplete: "username", value: p.nome, hidden: "hidden", "aria-hidden": "true" });
    var pwd = el("input", { class: "link-campo bp-pwd", type: "password", maxlength: "40", placeholder: "La tua password", autocomplete: "current-password", enterkeyhint: "go" });
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    if (!auto) { c.appendChild(nome); c.appendChild(pwd); }   // (senza password: la sa già il telefono)
    c.appendChild(avviso);
    if (!auto) c.appendChild(el("p", { class: "bp-nota", text: "Non ricordi la password? Scrivi a revelhouse.app@gmail.com col nome del profilo: lo cancelliamo noi." }));
    var bVia = el("button", { class: "btn btn-rosso", text: "🗑️ Cancella per sempre", onclick: vai });
    function vai() {
      if (bVia.disabled) return;
      var pw = auto || pwd.value || "";
      if (!pw) { avviso.textContent = "Scrivi la tua password."; pwd.focus(); return; }
      bVia.disabled = true; avviso.textContent = "Cancello il profilo…";
      SGNube.cancella(pw).then(function () {
        try { if (window.SGAmiciOnline) SGAmiciOnline.ferma(); } catch (e) {}
        svuotaTelefono();
        var f = schermataProfiloBase("bp-cancellato");
        f._contenuto.appendChild(testaProfilo("Profilo cancellato", "Abbiamo cancellato il profilo e quello che questo telefono ricordava. Grazie di aver giocato con noi!"));
        f._piede.appendChild(el("button", { class: "btn btn-primario", text: "Ricomincia ▶", onclick: function () { svuotaTelefono(); location.replace(location.pathname); } }));
        mostra(f);
      }).catch(function (e) {
        bVia.disabled = false;
        var cod = (e && e.code) || "";
        avviso.textContent = /wrong-password|invalid-credential|invalid-login/.test(cod) ? "Password sbagliata." : erroreProfilo(e, p.nome);
      });
    }
    pwd.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); vai(); } });
    s._piede.appendChild(bVia);
    s._piede.appendChild(el("button", { class: "btn btn-fantasma bp-gia", text: "‹ No, tengo il profilo", onclick: indietro }));
    mostra(s);
    if (!auto) setTimeout(function () { try { pwd.focus(); } catch (e) {} }, 300);
  }

  // 🔒 (7 dic 2026) «Metti una password» (chi è entrato senza: la vecchia la sa il telefono) o «Cambia la password»
  function schermataPassword(p, indietro) {
    var auto = pwAuto(p.nome);
    var s = schermataProfiloBase("bp-password", indietro), c = s._contenuto;
    c.appendChild(testaProfilo(auto ? "Metti una password" : "Cambia la password", auto
      ? "Con il tuo nome «" + p.nome + "» e questa password ritrovi il profilo (livello, Speed Coins, trofei) su ogni telefono."
      : "Scrivi la password di adesso e quella nuova."));
    var vecchia = el("input", { class: "link-campo bp-pwd", type: "password", maxlength: "40", placeholder: "La password di adesso", name: "password", autocomplete: "current-password", enterkeyhint: "next" });
    var nuova = el("input", { class: "link-campo bp-pwd", type: "password", maxlength: "40", placeholder: auto ? "Scegli una password (almeno 6)" : "La password nuova (almeno 6)", name: "new-password", autocomplete: "new-password", enterkeyhint: "go" });
    var bVedi = el("button", { class: "bp-vedi", type: "button", text: "👁 Mostra", onclick: function () {
      var t = nuova.type === "password" ? "text" : "password"; nuova.type = t; if (!auto) vecchia.type = t; bVedi.textContent = t === "text" ? "🙈 Nascondi" : "👁 Mostra";
    } });
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    var invia = modulo(c, auto ? [nomeNascosto(p.nome), nuova] : [nomeNascosto(p.nome), vecchia, nuova], salva);
    c.appendChild(el("div", { class: "bp-vedi-riga" }, [ bVedi ]));
    c.appendChild(avviso);
    var bSalva = el("button", { class: "btn btn-primario", text: "🔒 Salva la password", onclick: function () { invia(); } });
    function salva() {
      if (bSalva.disabled) return;
      var v = auto || vecchia.value || "", n = nuova.value || "";
      if (!auto && !v) { avviso.textContent = "Scrivi la password di adesso."; vecchia.focus(); return; }
      if (n.length < 6) { avviso.textContent = "La password deve avere almeno 6 caratteri."; nuova.focus(); return; }
      bSalva.disabled = true; avviso.textContent = "Un attimo…";
      SGNube.cambiaPassword(v, n).then(function () {
        if (auto) mettiPwAuto(p.nome, null);   // adesso la password la sa lui (e il suo portachiavi)
        try { localStorage.setItem("sg-pw-promemoria", "1"); } catch (e) {}
        pillola("password", "🔒 Fatto! Ora entri col nome «" + p.nome + "» e la tua password, anche su un altro telefono.", "verde", 4200);
        indietro();
      }).catch(function (e) {
        bSalva.disabled = false;
        var cod = (e && e.code) || "";
        avviso.textContent = /wrong-password|invalid-credential|invalid-login/.test(cod) ? (auto ? "Qualcosa è andato storto: riprova." : "La password di adesso è sbagliata.")
          : cod === "auth/requires-recent-login" ? "Per sicurezza esci e rientra, poi riprova." : erroreProfilo(e, p.nome);
      });
    }
    s._piede.appendChild(bSalva);
    s._piede.appendChild(el("button", { class: "btn btn-fantasma bp-gia", text: "‹ Indietro", onclick: indietro }));
    mostra(s);
    setTimeout(function () { try { (auto ? nuova : vecchia).focus(); } catch (e) {} }, 300);
  }
  // 🔒 IL PROMEMORIA DELLA PASSWORD (7 dic 2026, il proprietario: «mettono la password quando vogliono, ovviamente noi glielo ricordiamo
  //  sempre, se no qualcuno può entrare col loro profilo»; «Top idea»). Finché la password vera non c'è: il pallino sul «Profilo» del
  //  menu in basso (core.js, menuSotto) e «🔒 Metti una password» in cima al profilo; non blocca niente. In più, quando c'è qualcosa da
  //  perdere, UNA riga sopra il menu della home con «🔒 Mettila ora» e «Dopo»: la prima volta dopo 3 partite o al primo trofeo, poi a
  //  ogni trofeo nuovo o pacchetto della Mini Asta arrivato. Al massimo una volta al giorno (sg-pw-giorno); solo nella home (mai a
  //  partita in corso né mentre si apre un pacchetto); dopo gli avvisi dei trofei, mai sopra (cuore.avvisiTrofei). I conti di trofei e
  //  pacchetti dell'ultima volta stanno in sg-pw-conti (per profilo): «nuovo» = più di allora.
  var K_PW_CONTI = "sg-pw-conti", K_PW_GIORNO = "sg-pw-giorno";
  function oggiPw() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function contiPw(p) {
    var t = 0, k = 0;
    try { t = cuore.trofeiSbloccati ? Object.keys(cuore.trofeiSbloccati(p)).length : 0; } catch (e) {}
    try { var pk = ((SGNube.statGioco ? SGNube.statGioco("astafanta") : null) || {}).pk || {}; for (var s in pk) k += Math.max(0, +pk[s] || 0); } catch (e) {}
    return { t: t, k: k };
  }
  function testoPw(cosa, c, partite) {
    if (cosa === "k") return "🔒 Hai " + (c.k === 1 ? "un pacchetto di figurine" : cifre(c.k) + " pacchetti di figurine") + ": metti una password così non " + (c.k === 1 ? "lo" : "li") + " perdi";
    if (cosa === "t") return "🔒 Hai " + (c.t === 1 ? "un trofeo" : cifre(c.t) + " trofei") + ": metti una password così non " + (c.t === 1 ? "lo" : "li") + " perdi";
    return "🔒 Hai già giocato " + cifre(partite) + " partite: metti una password così non perdi il profilo";
  }
  function promemoriaPassword(home) {
    var osp = !(window.SGNube && SGNube.profilo && SGNube.profilo()) && ospite();
    if (osp) return;   // 👤 (l'ospite ha il suo avviso in cima: avvisoOspite)
    var p = window.SGNube && SGNube.profilo && SGNube.profilo();
    if (!p || !senzaPassword(p) || !home || !home.isConnected) return;
    var c = contiPw(p), prima = leggiL(K_PW_CONTI, null), mai = false;
    if (prima && prima.u !== (p.uid || p.nome)) prima = null;   // (un altro profilo su questo telefono)
    try { mai = !localStorage.getItem("sg-pw-promemoria"); } catch (e) { return; }
    var partite = ((cuore.totaliGiocato ? cuore.totaliGiocato(SGNube.giocato ? SGNube.giocato() : {}) : null) || {}).p || 0;
    var cosa = null;
    if (prima && c.k > prima.k) cosa = "k";
    if (prima && c.t > prima.t) cosa = "t";
    if (!cosa && mai && (c.t || partite >= 3)) cosa = c.t ? "t" : "p";
    function segna() { scriviL(K_PW_CONTI, { u: p.uid || p.nome, t: c.t, k: c.k }); }
    if (!cosa || leggiL(K_PW_GIORNO, null) === oggiPw()) return segna();   // niente di nuovo, o già detto oggi
    var giri = 0;
    (function prova() {   // (se la home non c'è più non si segna niente: ci riprova la prossima volta)
      if (!home.isConnected || !senzaPassword(p)) return;
      if ((cuore.avvisiTrofei && cuore.avvisiTrofei()) || document.querySelector(".conferma-sfondo")) { if (++giri < 60) setTimeout(prova, 1000); return; }
      segna(); scriviL(K_PW_GIORNO, oggiPw());
      try { localStorage.setItem("sg-pw-promemoria", "1"); } catch (e) {}
      rigaPassword(home, p, testoPw(cosa, c, partite));
    })();
  }
  function rigaPassword(home, p, testo, siTesto, siFai) {
    var vecchia = home.querySelector(".pw-ricorda"); if (vecchia) vecchia.remove();
    var box = el("div", { class: "pw-ricorda", role: "status" }, [
      el("div", { class: "pw-r-testo", text: testo }),
      el("button", { class: "pw-r-dopo", type: "button", text: "Dopo", onclick: chiudi }),
      el("button", { class: "pw-r-si", type: "button", text: siTesto || "🔒 Mettila ora", onclick: function () { box.remove(); if (siFai) siFai(); else schermataPassword(p, schermataHome); } })
    ]);
    var m = home.querySelector(".menu-sotto");
    box.style.bottom = ((m ? m.offsetHeight : 0) + 10) + "px";
    home.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add("dentro"); }); });
    function chiudi() { box.classList.remove("dentro"); setTimeout(function () { if (box.parentNode) box.remove(); }, 320); }
  }

  function attendiProfilo(cb) {
    var n = 0;
    (function chk() {
      if ((window.SGNube && SGNube.profilo()) || n++ > 30) return cb();
      setTimeout(chk, 200);
    })();
  }

  // =========================================================
  //  PROFILO E AVATAR OBBLIGATORI (dal 15 ott 2026)
  //  Chi apre l'app la prima volta crea il profilo (nome + password) e l'avatar prima di tutto, anche se arriva
  //  dal link di un amico (dopo entra da solo nella stanza o nella Sala del link). Chi ha già usato un profilo su
  //  questo telefono entra da solo, senza domande (la sessione di Firebase resta salvata).
  // =========================================================
  // dopo = dove si va (la home, o la stanza/Sala del link). o = { daLink, invito: "🎉 Ti aspettano…" }
  function garantisciProfilo(dopo, o) {
    o = o || {};
    var io = profiloAttivo(), N = window.SGNube, ric = ricordoProfilo();
    if (io) {
      // 😀 i gettoni (13 nov 2026): TUTTI, anche chi ha già il profilo, scelgono emoji e colori prima di entrare (anche dal link di un amico)
      if (cuore.GETTONI && cuore.schermataGettone && !cuore.haGettone()) return cuore.schermataGettone(dopo, null, { benvenuto: true, daLink: !!o.daLink });
      if (cuore.GETTONI) return dopo();
      // un profilo di prima senza avatar: lo fa adesso, una volta (non arrivando da un link: lì si entra e basta)
      if (io.cloud && !io.omino && !o.daLink && window.SGOmino) return cuore.schermataOmino(dopo, null, { benvenuto: true });
      if (window.SGOmino && io.nome && leggiL("sg-primo-avatar", null) === io.nome) return cuore.schermataOmino(dopo, null, { benvenuto: true });   // (aveva chiuso l'app prima di scegliere l'avatar)
      return dopo();
    }
    if (!N || !N.disponibile()) { if (ric) return dopo(); try { if (cuore.numeriMuro) cuore.numeriMuro(); } catch (e) {} return schermataBenvenuto(dopo, o); }   // la parte dei profili non si è caricata: si gioca da ospite (👤 21 dic 2026: prima «Serve internet»)
    // 👤 (21 dic 2026) un telefono nuovo (mai un profilo qui): niente attesa di Firebase, subito «Come ti chiami?»
    if (!N.pronto() && !ric && !(N.haSessione && N.haSessione()) && !(N.utente && N.utente())) { try { if (cuore.numeriMuro) cuore.numeriMuro(); } catch (e) {} return schermataBenvenuto(dopo, o); }
    if (!N.pronto()) {   // Firebase sta ancora ritrovando la sessione: si aspetta un po', poi chi ha il profilo entra lo stesso
      schermataCaricamento();
      var fatto = false;
      N.onCambio(function () { if (!fatto && N.pronto()) { fatto = true; garantisciProfilo(dopo, o); } });
      setTimeout(function () { if (!fatto) { fatto = true; if (ric || (N.utente && N.utente())) dopo(); else schermataBenvenuto(dopo, o); } }, 8000);   // (👤 senza profilo: si gioca da ospite)
      return;
    }
    if (N.utente && N.utente()) return dopo();   // dentro, ma il profilo non arriva (rete): si entra lo stesso, arriverà
    if (N.inRiserva && N.inRiserva() && ric) { senzaRete = true; return dopo(); }   // 🔑 Google ha avuto un guasto: si entra col profilo ricordato (js/nube.js, la copia di riserva)
    if (ric && pwAuto(ric.nome) && navigator.onLine !== false) {   // 🔒 entrato senza password: la sa il telefono, si rientra da soli
      schermataCaricamento();
      return SGNube.accedi(ric.nome, pwAuto(ric.nome)).then(function () { attendiProfilo(function () { ricordaProfilo(); dopo(); }); })
        .catch(function (e) { if (e && e.code === "auth/network-request-failed") { senzaRete = true; dopo(); } else schermataBentornato(dopo, ric, o); });
    }
    if (ric) return navigator.onLine === false ? (senzaRete = true, dopo()) : schermataBentornato(dopo, ric, o);   // sessione scaduta: basta la password
    try { if (cuore.numeriMuro) cuore.numeriMuro(); } catch (e) {}   // 📊 i numeri: chi vede il primo ingresso
    schermataBenvenuto(dopo, o);
  }
  // il messaggio giusto per chi crea il profilo o entra
  function erroreProfilo(e, nome) {
    var c = (e && e.code) || "";
    if (c === "auth/email-already-in-use") return "Il nome «" + nome + "» è già preso: scegline un altro (tocca 🎲). Se è il tuo, tocca «Hai già un profilo? Entra».";
    if (c === "auth/network-request-failed" || (e && e.message === "offline")) return "Serve internet: controlla il Wi-Fi o i dati e riprova.";
    if (/auth\/(invalid-credential|wrong-password|user-not-found|invalid-login-credentials|invalid-email)/.test(c)) return "Nome o password sbagliati.";
    if (c === "auth/too-many-requests") return "Troppi tentativi: aspetta un minuto e riprova.";
    if (c === "auth/weak-password") return "La password deve avere almeno 6 caratteri.";
    return "Qualcosa è andato storto: riprova.";
  }
  // le schermate del profilo: tutto in uno schermo, anche con la tastiera aperta (si stringe l'avatar, mai il tasto)
  function schermataProfiloBase(cls, indietro) {
    var s = schermata({ indietro: indietro || null });
    s.classList.add("benvenuto-profilo"); if (cls) s.classList.add(cls); if (indietro) s.classList.add("con-indietro");
    function misura() {
      if (!s.isConnected) { window.removeEventListener("resize", misura); if (window.visualViewport) visualViewport.removeEventListener("resize", misura); return; }
      var h = window.visualViewport ? visualViewport.height : window.innerHeight;
      s.classList.toggle("stretta", h < 500); s.classList.toggle("strettissima", h < 380);
    }
    window.addEventListener("resize", misura); if (window.visualViewport) visualViewport.addEventListener("resize", misura);
    setTimeout(misura, 0);
    return s;
  }
  function testaProfilo(titolo, sotto) {
    return el("div", { class: "bp-testa" }, [ el("div", { class: "bp-logo", "aria-hidden": "true", html: "<img src=\"app/icona.svg\" alt=\"\">" }), el("h1", { text: titolo }), sotto ? el("p", { class: "bp-sotto", text: sotto }) : null ]);
  }
  // 🔑 (29 nov 2026) nome e password dentro un modulo vero: così il portachiavi dell'iPhone e quello di Google li salvano
  // e la volta dopo li riempiono da soli (col dito o con la faccia). Il tasto «Entra» manda il modulo; il modulo chiama fai()
  function modulo(c, campi, fai) {
    var f = el("form", { class: "bp-modulo", action: "#", method: "post" }, campi);
    f.addEventListener("submit", function (e) { e.preventDefault(); fai(); });
    c.appendChild(f);
    return function () { if (f.requestSubmit) { try { return f.requestSubmit(); } catch (e) {} } fai(); };
  }
  // il nome già scritto (Bentornato): per i portachiavi c'è, ma non si vede
  function nomeNascosto(nome) {
    return el("input", { class: "bp-nome-nascosto", type: "text", name: "username", autocomplete: "username", value: nome, tabindex: "-1", "aria-hidden": "true" });
  }
  // 📲 (29 nov 2026) arrivati da un link nel browser (su iPhone i link di WhatsApp si aprono SEMPRE in Safari, che non ha la memoria
  // dell'app): chi ha già l'app la apre e scrive il codice della stanza, senza password. Nell'app installata non serve
  function installata() { try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; } }
  // corto = una riga sola (l'ingresso: il gettone resta grande; 7 dic 2026 sera, il Cervello)
  function aiutoApp(o, corto) {
    var cod = o && o.codice ? String(o.codice).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8) : "";
    if (!cod || installata()) return null;
    var b = el("button", { class: "bp-app-copia", type: "button", text: corto ? "Copia" : "📋 Copia il codice", onclick: function () {
      var fatto = function () { b.textContent = corto ? "✅" : "✅ Copiato"; };
      try { navigator.clipboard.writeText(cod).then(fatto, fatto); } catch (e) { fatto(); }
    } });
    if (corto) return el("div", { class: "bp-app corto" }, [ el("span", { class: "bp-app-c", text: "📲 Hai già l'app? Aprila e scrivi" }), el("b", { class: "bp-app-cod", text: cod }), b ]);
    return el("div", { class: "bp-app" }, [
      el("div", { class: "bp-app-t", text: "📲 Hai già Revel House sul telefono?" }),
      el("div", { class: "bp-app-s", text: "Aprila dall'icona, tocca «🔑 Ho un codice» e scrivi:" }),
      el("div", { class: "bp-app-riga" }, [ el("b", { class: "bp-app-cod", text: cod }), b ]),
      el("div", { class: "bp-app-s", text: "Se no, entra qui sotto." })
    ]);
  }
  // Invio nel primo campo porta al secondo, nel secondo preme il tasto
  function invioCampi(a, b, fai) {
    a.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); b.focus(); } });
    b.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); fai(); } });
  }

  // =========================================================
  //  🚪 L'INGRESSO IN UN TOCCO (7 dic 2026, chat «🚪 Ingresso facile», dal Cervello: «chi apre l'app, anche dal link di
  //  un amico o da un video, gioca SUBITO»). Chi apre l'app la prima volta (anche dal link di un amico o da un video) trova UNA
  //  schermata già riempita a caso: il gettone grande, il nome (animale o oggetto + aggettivo) col 🎲, l'emoji col 🎲 e
  //  «Scegli tu», il colore col 🎲, e «▶ Gioca». Un tocco e si entra (dal link di un amico: poi dritti nella stanza).
  //  NIENTE password: il profilo (nome + password di Firebase, come prima) nasce al tocco di «Gioca» con una password lunga a
  //  caso tenuta su questo telefono (sg-accesso-auto; va anche col trasloco). Per non perderlo e usarlo su un altro telefono,
  //  nel profilo «🔒 Metti una password» (e un promemoria gentile UNA volta, dopo qualche partita). Chi ha già il profilo non
  //  cambia niente: «🔑 Ho già un profilo» (nome e password) e il trasloco come prima.
  // =========================================================
  var K_AUTO = "sg-accesso-auto";   // { chiave del nome (come l'email di Firebase): la password messa dall'app }
  function chiaveN(n) { try { if (window.SGNube && SGNube.chiaveNome) return SGNube.chiaveNome(n); } catch (e) {} return String(n || "").trim().toLowerCase(); }
  function tutteAuto() { var a = leggiL(K_AUTO, null); return a && typeof a === "object" && !Array.isArray(a) ? a : {}; }
  function pwAuto(nome) { var a = tutteAuto(), k = chiaveN(nome); return nome && typeof a[k] === "string" && a[k] ? a[k] : null; }
  function mettiPwAuto(nome, pw) { var a = tutteAuto(), k = chiaveN(nome); if (pw) a[k] = pw; else delete a[k]; scriviL(K_AUTO, a); }
  // 🔑 (13 dic 2026) entrato scrivendo a mano una password DIVERSA da quella dell app (cambiata da un altro telefono o da Firebase):
  // quella dell app non vale più e si scorda. Se no il Profilo mostrava «Metti una password» e la usava, «Cancella il profilo»
  // non andava e a ogni sessione persa l app riprovava quella vecchia prima di chiedere la vera
  function scordaPwAuto(nome, pw) { try { var v = pwAuto(nome); if (v && v !== pw) mettiPwAuto(nome, null); } catch (e) {} }
  function pwCasuale() {
    var A = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = "", r = [];
    try { var u = new Uint32Array(28); crypto.getRandomValues(u); r = [].slice.call(u); } catch (e) { for (var j = 0; j < 28; j++) r.push(Math.floor(Math.random() * 1e9)); }
    r.forEach(function (x) { s += A.charAt(x % A.length); });
    return s;
  }
  // il profilo che ho adesso è «senza password» (l'ha messa l'app: solo questo telefono la conosce)?
  function senzaPassword(p) { p = p || (window.SGNube && SGNube.profilo && SGNube.profilo()); return !!(p && p.nome && pwAuto(p.nome)); }

  // 🎲 il nome a caso: animale o oggetto + aggettivo accordati, che sta intero nei posti più stretti (data/nomi-caso.js)
  // → { nome, e } (e = l'emoji 3D dell'animale o dell'oggetto). prima = il nome di adesso (mai uguale).
  // 2 volte su 3 un aggettivo buffo (i primi D.BUFFI: «Giraffa Grassa»), se no uno dei positivi; il dado non ripete le ultime
  // 60 cose né gli ultimi 30 aggettivi usciti (NC_VISTI), così tocco dopo tocco escono sempre parole nuove
  var NC_VISTI = { c: [], a: [] };
  function nomeCaso(prima) {
    var D = window.SG_NOMI_CASO;
    if (!D || !D.cose || !D.cose.length || !D.agg || !D.agg.length) return { nome: prima === "Panda Goloso" ? "Gufo Saggio" : "Panda Goloso", e: null };
    var nB = Math.max(0, Math.min(+D.BUFFI || 0, D.agg.length)), pc = String(prima || "").split(" ")[0];
    for (var i = 0; i < 400; i++) {
      var nuove = i < 300, buffo = nB && nB < D.agg.length ? Math.random() < 2 / 3 : !!nB;
      var c = D.cose[Math.floor(Math.random() * D.cose.length)];
      var a = buffo ? D.agg[Math.floor(Math.random() * nB)] : D.agg[nB + Math.floor(Math.random() * (D.agg.length - nB))], f = c[1] === "f";
      var ag = f ? a[1] : a[0], n = c[0] + " " + ag, w = (+c[3] || 0) + (+D.SPAZIO || 0.18) + (+(f ? a[3] : a[2]) || 0);
      if (ag === c[0] || n.length > 16 || w > (+D.MAX || 7.6) || n === prima) continue;
      if (nuove && (c[0] === pc || NC_VISTI.c.indexOf(c[0]) >= 0 || NC_VISTI.a.indexOf(a[0]) >= 0)) continue;
      NC_VISTI.c.push(c[0]); NC_VISTI.a.push(a[0]);
      if (NC_VISTI.c.length > 60) NC_VISTI.c.shift(); if (NC_VISTI.a.length > 30) NC_VISTI.a.shift();
      return { nome: n, e: c[2] && window.SGGettone && SGGettone.emojiOk(c[2]) ? c[2] : null };
    }
    return { nome: prima === "Panda Goloso" ? "Gufo Saggio" : "Panda Goloso", e: null };
  }
  function emojiCaso(prima) {
    var L = window.SGGettone ? SGGettone.lista().map(function (x) { return x.e; }) : ["⚡"];
    for (var i = 0; i < 20; i++) { var e = L[Math.floor(Math.random() * L.length)]; if (e !== prima) return e; }
    return L[0];
  }
  function coloreCaso(prima) {
    var L = window.SGGettone ? SGGettone.COLORI.map(function (x) { return x.k; }) : ["oro"];
    for (var i = 0; i < 20; i++) { var k = L[Math.floor(Math.random() * L.length)]; if (k !== prima) return k; }
    return L[0];
  }

  // =========================================================
  //  👤 PRIMA APERTURA: «COME TI CHIAMI?» E SI GIOCA DA OSPITE (21 dic 2026, deciso dal proprietario col Cervello per chi arriva
  //  da TikTok: «possiamo dare un nome provvisorio a chiunque che poi va cambiato nel profilo», «noi nomi casuali inventati già ce
  //  l'abbiamo, possiamo usare quelli»). UNA schermata: il nome già scritto a caso (lo stile dei personaggi di «Trova la partita»,
  //  mai uno di loro né un Bot), un solo tasto lampone «▶ Gioca», sotto piccolo «Ho già un profilo: entra». Niente password né
  //  scelta del gettone (a caso: si cambia dal Profilo). Da ospite niente va su Firebase (js/nube.js, «L'OSPITE»): il profilo vero
  //  nasce quando salva (nome + password), con quello che ha guadagnato. Chi ha già un profilo non vede niente di nuovo.
  // =========================================================
  function nomeDiAltri(n) {
    var k = String(n || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (cuore.personaggi && cuore.personaggi.eNome(k)) return true;   // (i personaggi coi nomi come questi: js/cuore/personaggi.js)
    try { return (cuore.botTutti ? cuore.botTutti() : []).some(function (b) { return b && String(b.nome || "").trim().toLowerCase() === k; }); } catch (e) { return false; }
  }
  function nomeOspite(prima) {
    for (var i = 0; i < 40; i++) { var n = nomeCaso(prima); if (!nomeDiAltri(n.nome)) return n; prima = n.nome; }
    return nomeCaso(prima);
  }
  function nomeBuono(n, avviso, campo, salva) {   // (salva = un profilo vero: vedi nomeRiservato in core.js)
    if (n.length < 2) { avviso.textContent = "Scrivi il tuo nome (almeno 2 lettere), o tocca 🎲."; campo.focus(); return false; }
    if (!/[a-z0-9]/i.test(n)) { avviso.textContent = "Nel nome serve almeno una lettera o un numero."; campo.focus(); return false; }
    if (cuore.nomeRiservato && cuore.nomeRiservato(n, salva)) { avviso.textContent = "Questo nome è già di un altro profilo: scegline un altro, o tocca «Ho già un profilo»."; campo.focus(); return false; }
    return true;
  }
  // l'ospite che c'è su questo telefono ({ id, nome, … } o null)
  function ospite() { try { var o = window.SGNube && SGNube.ospite ? SGNube.ospite() : leggiL("sg-ospite", null); return o && o.id && o.nome ? o : null; } catch (e) { return null; } }
  // il gettone si tiene per nome (js/cuore/gettone.js): cambiando nome lo si porta dietro
  function portaGettone(da, a) {
    try { var t = leggiL("sg-gettone", null), kd = String(da || "").trim().toLowerCase(), ka = String(a || "").trim().toLowerCase();
      if (t && typeof t === "object" && t[kd] && kd !== ka) { t[ka] = t[kd]; scriviL("sg-gettone", t); } } catch (e) {}
  }

  function schermataIngresso(dopo, o) {
    o = o || {};
    var G = window.SGGettone;
    if (!G || !cuore.GETTONI) return schermataBenvenutoVecchio(dopo, o);   // (con gli avatar accesi: il benvenuto di prima)
    var nc = o.nome ? { nome: String(o.nome).slice(0, 16), e: null } : nomeOspite(), eNome = nc.e;
    var s = schermataProfiloBase("bp-come"), c = s._contenuto;
    s.classList.add("bp-ingresso");   // (la classe dell'ingresso di prima: la cercano le prove e i pezzi che lo riconoscono)
    var testa = testaProfilo("Come ti chiami?", "Tieni questo nome o scrivi il tuo: lo cambi quando vuoi.");
    testa.classList.add("bp-ing-testa");   // (con la tastiera aperta, o il link di un amico su uno schermo basso, il titolo lascia il posto)
    c.appendChild(testa);
    if (o.invito) { c.appendChild(el("div", { class: "bp-invito", text: o.invito })); s.classList.add("con-invito"); }
    var app = aiutoApp(o, true); if (app) { c.appendChild(app); s.classList.add("con-app"); }
    var nome = el("input", { class: "link-campo bp-ing-nome", type: "text", maxlength: "16", placeholder: "Il tuo nome", name: "nickname", autocomplete: "off",
      autocapitalize: "words", spellcheck: "false", enterkeyhint: "go", "aria-label": "Il tuo nome" });
    nome.value = nc.nome;
    var bDado = el("button", { class: "sl-dado", type: "button", "aria-label": "Un altro nome a caso", text: "🎲", onclick: function () {
      var n = nomeOspite(nome.value.trim()); nome.value = n.nome; nc = n; eNome = n.e;
      bDado.classList.remove("gira"); void bDado.offsetWidth; bDado.classList.add("gira"); avviso.textContent = "";
    } });
    nome.addEventListener("input", function () { avviso.textContent = ""; });
    nome.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); try { nome.blur(); } catch (x) {} gioca(); } });
    c.appendChild(el("div", { class: "sl-nome-campo bp-ing-campo" }, [ nome, bDado ]));
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    c.appendChild(avviso);
    var bGioca = el("button", { class: "btn btn-primario bp-gioca", type: "button", text: "▶ Gioca", onclick: function () { gioca(); } });
    s._piede.appendChild(bGioca);
    // sotto, piccolo: «Ho già un profilo: entra» (chi è uscito da questo telefono: «Entra come Paky» o «Rientra come Paky»)
    var usc = profiloUscito(), pwU = usc && pwAuto(usc.nome), qui = function () { schermataIngresso(dopo, o); };
    var sotto = el("div", { class: "bp-ing-sotto" });
    var bGia = el("button", { class: "bp-ing-link bp-gia-link bp-gia-grande", type: "button", text: usc ? (pwU ? "🔑 Rientra come " : "🔑 Entra come ") + usc.nome : "🔑 Ho già un profilo: entra", onclick: function () {
      if (bGia.disabled) return;
      if (!usc) return schermataEntraProfilo(dopo, Object.assign({}, o, { nome: "", indietro: qui }));
      if (!pwU) return schermataBentornato(dopo, usc, Object.assign({}, o, { indietro: qui }));
      bGia.disabled = bGioca.disabled = true; avviso.textContent = "Un attimo…"; audioCtx();
      SGNube.accedi(usc.nome, pwU).then(function () { attendiProfilo(function () { ricordaProfilo(); dimenticaUscito(); dopo(); }); })
        .catch(function (e) {
          bGia.disabled = bGioca.disabled = false;
          if (e && e.code === "auth/network-request-failed") { avviso.textContent = erroreProfilo(e, usc.nome); return; }
          schermataBentornato(dopo, usc, Object.assign({}, o, { indietro: qui }));   // (intanto ha messo la password da un altro telefono)
        });
    } });
    sotto.appendChild(bGia);
    if (usc) sotto.appendChild(el("button", { class: "bp-ing-link bp-altro", type: "button", text: "Un altro profilo", onclick: function () { schermataEntraProfilo(dopo, Object.assign({}, o, { nome: "", indietro: qui })); } }));
    if (window.SGTrasloco && SGTrasloco.acceso()) sotto.appendChild(el("button", { class: "bp-ing-link bp-trasloco", type: "button", text: "Ho un codice per il mio profilo", onclick: function () { schermataCodiceTrasloco(dopo, o); } }));
    s._piede.appendChild(sotto);
    function gioca() {
      if (bGioca.disabled) return;
      var n = String(nome.value || "").replace(/\s+/g, " ").trim().slice(0, 16);
      if (!nomeBuono(n, avviso, nome)) return;
      bGioca.disabled = true;
      audioCtx();   // (il tocco sblocca i suoni per dopo)
      var e = (n === nc.nome && eNome) || emojiCaso(), k = coloreCaso();
      diventaOspite(n);
      try { if (cuore.salvaMioGettone) cuore.salvaMioGettone({ g: 1, e: e, c: G.conRiserva(k) }); } catch (x) {}
      try { if (cuore.numeriOspite) cuore.numeriOspite("gioca"); } catch (x) {}
      try { if (navigator.vibrate) navigator.vibrate([12, 40, 12]); } catch (x) {}
      dopo();
      pillola("benvenuto", "🎉 Benvenuto, " + n + "!", "verde", 2000);
    }
    // (un telefono che aveva un profilo ma niente memoria di Firebase sul telefono: se intanto il profilo arriva, si entra con quello)
    try { if (window.SGNube && SGNube.onCambio) SGNube.onCambio(function () { if (s.isConnected && !bGioca.disabled && SGNube.profilo && SGNube.profilo()) { bGioca.disabled = true; ricordaProfilo(); dopo(); } }); } catch (e) {}
    mostra(s);
  }
  function diventaOspite(n) {
    if (window.SGNube && SGNube.diventaOspite) return SGNube.diventaOspite(n);
    var o = leggiL("sg-ospite", null); if (!o || !o.id) o = { id: "o" + Math.random().toString(36).slice(2, 12), nato: Date.now(), level: 1, xp: 0, coins: 1000, prestige: 0, xpTot: 0, giocato: {} };
    o.nome = n; scriviL("sg-ospite", o); return o;
  }

  // 👤 il Profilo di chi gioca da ospite: in cima «💾 Salva il tuo profilo», poi gettone, nome, livello e statistiche
  function schermataOspite(dopo, osp) {
    var gIco = cuore.mioGettone && cuore.mioGettone(), torna = function () { schermataAccesso(dopo); };
    var sp = schermata({ icona: (gIco && gIco.e) || "👤", titolo: osp.nome, sotto: "Giochi come ospite", indietro: function () { (dopo || schermataHome)(); } });
    if (!dopo || dopo === schermataHome) sp._menu = "profilo";
    sp._contenuto.appendChild(el("button", { class: "st-tasto st-password st-salva-ospite da-fare in-cima", onclick: function () { try { if (cuore.numeriOspite) cuore.numeriOspite("apre", "profilo"); } catch (e) {} schermataSalvaOspite(osp, torna, torna); } }, [
      el("span", { class: "st-tasto-ico", text: "💾" }),
      el("span", { class: "st-tasto-testo" }, [ el("b", { text: "Salva il tuo profilo" }), el("small", { text: "Per non perdere i punti e salire in classifica: serve solo una password" }) ]),
      el("span", { class: "st-tasto-va", text: "›" })
    ]));
    if (window.SGGettone) sp._contenuto.appendChild(el("div", { class: "omino-profilo gt-profilo" }, [
      el("div", { class: "omino-palco gt-palco", html: SGGettone.svg(gIco || SGGettone.riserva(osp.nome), { quadrato: true }) }),
      el("button", { class: "btn btn-fantasma", text: "✏️ Cambia emoji e colore", onclick: function () { cuore.schermataGettone(torna, torna); } })
    ]));
    sp._contenuto.appendChild(el("button", { class: "st-tasto st-nome-ospite", onclick: function () { schermataNomeOspite(osp, torna); } }, [
      el("span", { class: "st-tasto-ico", text: "✏️" }),
      el("span", { class: "st-tasto-testo" }, [ el("b", { text: "Cambia il nome" }), el("small", { text: "Adesso sei «" + osp.nome + "»" }) ]),
      el("span", { class: "st-tasto-va", text: "›" })
    ]));
    try { var bhP = cuore.bacheca && cuore.bacheca.sezioneProfilo(); if (bhP) sp._contenuto.appendChild(bhP); } catch (e) {}   // 🏛️ la bacheca delle stagioni della Mini Asta
    if (cuore.voci && cuore.voci.acceso()) sp._contenuto.appendChild(cuore.voci.rigaProfilo(torna));   // 🔊 le voci d'ingresso (da ospite le tre gratis)
    if (window.SGLivelli && SGNube.progressione) {
      sp._contenuto.appendChild(el("div", { class: "etichetta", text: "⭐ Livello e Speed Coins" }));
      sp._contenuto.appendChild(riquadroLivello(SGNube.progressione()));
    }
    var tot = cuore.totaliGiocato(SGNube.giocato ? SGNube.giocato() : {});
    sp._contenuto.appendChild(el("button", { class: "st-tasto", onclick: function () { cuore.schermataStatistiche(torna); } }, [
      el("span", { class: "st-tasto-ico", text: "📊" }),
      el("span", { class: "st-tasto-testo" }, [ el("b", { text: "Le tue statistiche" }), el("small", { text: tot.p ? cifre(tot.p) + (tot.p === 1 ? " partita" : " partite") + " · " + cuore.tempoGiocato(tot.t) + " giocati" : "Vittorie, sconfitte e tempo di ogni gioco" }) ]),
      el("span", { class: "st-tasto-va", text: "›" })
    ]));
    sp._contenuto.appendChild(cuore.lineaLegale ? cuore.lineaLegale("pf-legale") : el("div"));
    sp._piede.appendChild(el("button", { class: "btn btn-fantasma", text: "🔑 Ho già un profilo: entra", onclick: function () {
      chiediConferma("Entrare con il tuo profilo?", "Quello che hai fatto qui da ospite (livello e statistiche) non passa nel tuo profilo.", "🔑 Entra", function () {
        schermataEntraProfilo(dopo || schermataHome, { nome: "", indietro: torna });
      });
    } }));
    mostra(sp);
  }
  // ✏️ il nome dell'ospite (resta sul telefono)
  function schermataNomeOspite(osp, indietro) {
    var s = schermataProfiloBase("bp-nome-ospite", indietro), c = s._contenuto;
    c.appendChild(testaProfilo("Come ti chiami?", "Il nome che vedono gli altri quando giochi."));
    var nome = el("input", { class: "link-campo bp-ing-nome", type: "text", maxlength: "16", placeholder: "Il tuo nome", autocomplete: "off", autocapitalize: "words", spellcheck: "false", enterkeyhint: "done" });
    nome.value = osp.nome;
    var bDado = el("button", { class: "sl-dado", type: "button", "aria-label": "Un nome a caso", text: "🎲", onclick: function () { nome.value = nomeOspite(nome.value.trim()).nome; avviso.textContent = ""; } });
    c.appendChild(el("div", { class: "sl-nome-campo bp-ing-campo" }, [ nome, bDado ]));
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    c.appendChild(avviso);
    function salva() {
      var n = String(nome.value || "").replace(/\s+/g, " ").trim().slice(0, 16);
      if (!nomeBuono(n, avviso, nome)) return;
      if (n !== osp.nome) { portaGettone(osp.nome, n); diventaOspite(n); }
      indietro();
    }
    nome.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); salva(); } });
    s._piede.appendChild(el("button", { class: "btn btn-primario", text: "Fatto", onclick: salva }));
    s._piede.appendChild(el("button", { class: "btn btn-fantasma bp-gia", text: "‹ Indietro", onclick: indietro }));
    mostra(s);
  }
  // 💾 salvare il profilo: nome (già scritto, si può cambiare) + password. Il profilo nasce con quello che l'ospite ha guadagnato
  // (foglio: aperto sopra la partita, dal podio: la schermata del gioco non si tocca)
  function contaApre(dove) { try { if (cuore.numeriOspite) cuore.numeriOspite("apre", dove); } catch (e) {} }   // 📊 (da dove si salva: js/cuore/numeri.js)
  function schermataSalvaOspite(osp, fatto, indietro, foglio) {
    var velo = null, punti = puntiDaOspite();
    if (foglio) {
      var fa0 = fatto, in0 = indietro, via = function () { if (velo && velo.parentNode) velo.parentNode.removeChild(velo); };
      fatto = function () { via(); if (fa0) fa0(); }; indietro = function () { via(); if (in0) in0(); };
    }
    var s = schermataProfiloBase("bp-salva-ospite", indietro), c = s._contenuto;
    c.appendChild(testaProfilo("Salva il tuo profilo", punti ? "Con il tuo nome e una password entri in classifica coi tuoi " + cifre(punti) + " punti, tieni livello e statistiche e ritrovi tutto su ogni telefono." : "Con il tuo nome e una password tieni livello e statistiche, sali in classifica e ritrovi tutto su ogni telefono."));
    var nome = el("input", { class: "link-campo", type: "text", maxlength: "16", placeholder: "Il tuo nome", name: "username", autocomplete: "username", autocapitalize: "words", enterkeyhint: "next" });
    var pwd = el("input", { class: "link-campo bp-pwd", type: "password", maxlength: "40", placeholder: "Scegli una password (almeno 6)", name: "password", autocomplete: "new-password", enterkeyhint: "go" });
    nome.value = osp.nome;
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    var invia = modulo(c, [nome, pwd], salva); c.appendChild(avviso);
    var bSalva = el("button", { class: "btn btn-primario", text: "💾 Salva il profilo", onclick: function () { invia(); } });
    function salva() {
      if (bSalva.disabled) return;
      var n = String(nome.value || "").replace(/\s+/g, " ").trim().slice(0, 16), pw = pwd.value || "";
      if (!nomeBuono(n, avviso, nome, true)) return;
      if (pw.length < 6) { avviso.textContent = "La password deve avere almeno 6 caratteri."; pwd.focus(); return; }
      if (!(window.SGNube && SGNube.disponibile())) { avviso.textContent = "Serve internet: controlla il Wi-Fi o i dati e riprova."; return; }
      bSalva.disabled = true; avviso.textContent = "Salvo il tuo profilo…";
      audioCtx();
      var g = cuore.mioGettone && cuore.mioGettone();   // (il gettone dell'ospite: si tiene per nome, il nome può cambiare)
      SGNube.crea(n, pw, "🙂").then(function () {
        attendiProfilo(function () {
          if (!SGNube.profilo()) { bSalva.disabled = false; avviso.textContent = "Il profilo è salvato ma non arriva: controlla la rete e tocca «Ho già un profilo: entra»."; return; }
          try { if (g && cuore.salvaMioGettone) cuore.salvaMioGettone(g); } catch (e) {}
          ricordaProfilo();
          try { if (cuore.passaSola) cuore.passaSola(osp.id, profiloAttivo().id); } catch (e) {}   // 🔁 (la partita da solo lasciata a metà resta sua)
          try { localStorage.setItem("sg-pw-promemoria", "1"); } catch (e) {}
          try { if (cuore.numeriOspite) cuore.numeriOspite("salva"); } catch (e) {}
          try { if (navigator.vibrate) navigator.vibrate([12, 40, 12]); } catch (e) {}
          pillola("salvato", "💾 Fatto! Il profilo «" + n + "» è salvato: entri col nome e la password anche su un altro telefono.", "verde", 4200);
          fatto();
        });
      }).catch(function (e) {
        bSalva.disabled = false;
        if (e && e.code === "auth/email-already-in-use") { avviso.textContent = "Il nome «" + n + "» è già di un altro profilo: scegline un altro."; nome.focus(); try { nome.select(); } catch (x) {} return; }
        avviso.textContent = erroreProfilo(e, n);
      });
    }
    invioCampi(nome, pwd, function () { invia(); });
    s._piede.appendChild(bSalva);
    s._piede.appendChild(el("button", { class: "btn btn-fantasma bp-gia", text: "‹ Dopo", onclick: indietro }));
    if (foglio) { if (window.SGStile) SGStile.marca(s); velo = el("div", { class: "osp-foglio", role: "dialog", "aria-modal": "true", "aria-label": "Salva il tuo profilo" }, [ s ]); document.body.appendChild(velo); }
    else mostra(s);
    setTimeout(function () { try { pwd.focus(); } catch (e) {} }, 300);
  }
  // 💾 (27 dic 2026, il proprietario: «quando uno rientra ogni volta sull'app mettiamo un avviso che ti ricorda di salvare il tuo profilo») L'AVVISO
  // IN CIMA ALLA PRIMA SCHERMATA, per l'ospite che ha già giocato: coi suoi numeri veri, sopra le categorie (mai sopra le tessere). Un tocco
  // apre «Salva il profilo»; col ✕ sparisce fino a quando l'app si riapre (o torna davanti dopo RIENTRO_MS). Mai dentro le partite
  var avvisoChiuso = false, viaDa = 0, RIENTRO_MS = 30 * 60000;
  try { document.addEventListener("visibilitychange", function () {
    if (document.hidden) { viaDa = Date.now(); return; }
    if (!viaDa || Date.now() - viaDa < RIENTRO_MS) return;
    avvisoChiuso = false; var h = document.querySelector("#app > .home"); if (h) avvisoOspite(h);
  }); } catch (e) {}
  // quello che l'ospite ha solo su questo telefono, in parole: «3 partite e 1.240 Speed Coins» (le 1.000 di partenza le hanno tutti: non contano)
  function tesoroOspite() {
    var pr = SGNube.progressione ? SGNube.progressione() : {}, n = ((cuore.totaliGiocato ? cuore.totaliGiocato(SGNube.giocato ? SGNube.giocato() : {}) : null) || {}).p || 0;
    if (n < 1) return "";
    var cose = [n === 1 ? "1 partita" : cifre(n) + " partite"];
    var pt = puntiDaOspite(); if (pt > 1) cose.push(cifre(pt) + " punti da allenatore");
    if ((pr.level || 1) > 1) cose.push("il livello " + pr.level);
    if (cose.length < 3 && (pr.coins || 0) > (SGNube.moneteStart || 1000)) cose.push(cifre(pr.coins) + " Speed\u00a0Coins");
    return cose.length > 1 ? cose.slice(0, -1).join(", ") + " e " + cose[cose.length - 1] : cose[0];
  }
  function puntiDaOspite() { try { var m = cuore.allenatori && cuore.allenatori.puntiOspite(); return m ? m.p : 0; } catch (e) { return 0; } }   // 🏆 (js/cuore/allenatori.js)
  function avvisoOspite(home) {
    var osp = ospite(), c = home && home._contenuto; if (!osp || avvisoChiuso || !c || home.querySelector(".osp-avviso")) return;
    var t = tesoroOspite(); if (!t) return;
    var box = el("div", { class: "osp-avviso" }, [
      el("button", { class: "osp-av-va", type: "button", onclick: function () { contaApre("avviso"); schermataSalvaOspite(osp, schermataHome, schermataHome); } }, [
        segnoOspite(), el("span", { class: "osp-av-t" }, [ el("b", { text: "Salva il tuo profilo" }), el("small", { text: "Hai " + t + " solo su questo " + (window.SG && SG.computer && SG.computer() ? "computer" : "telefono") }) ]) ]),
      el("button", { class: "osp-av-x", type: "button", "aria-label": "Nascondi l'avviso", text: "✕", onclick: function () { avvisoChiuso = true; box.remove(); } })
    ]);
    var hero = c.querySelector(".home-hero"); c.insertBefore(box, hero ? hero.nextSibling : c.firstChild);
  }
  // il punto esclamativo a linea nel tondo lampone (menu sotto e avviso)
  function segnoOspite(cls) {
    return el("span", { class: "osp-segno" + (cls ? " " + cls : ""), "aria-hidden": "true", html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M12 5.2v8.2M12 18.8h.01"/></svg>' });
  }
  // 🏆 L'INVITO SUL PODIO (lo mette il gioco nel suo piede, sopra i tasti; null se non sono un ospite). o = { testo, sotto }. Compare un attimo dopo
  // (il posto c'è già: niente si sposta) e apre il salvataggio in un foglio SOPRA la partita, che resta com'è
  // chiave: la partita. Se il piede si ridisegna (la partita passa a un altro telefono) l'invito c'è già: subito visibile, e salvato resta salvato
  var invitoVisto = {};
  function invitoPodio(o) {
    var osp = ospite(); if (!osp || !o || !o.testo) return null;
    var k = o.chiave || "-", t0 = invitoVisto[k] || (invitoVisto[k] = Date.now());
    var tx = el("b", { text: o.testo }), so = o.sotto ? el("small", { text: o.sotto }) : null;
    var b = el("button", { class: "osp-podio", type: "button", onclick: function () {
      if (b.classList.contains("fatto")) return;
      var ora = ospite(); if (!ora) return fatto();
      contaApre("podio"); schermataSalvaOspite(ora, fatto, function () {}, true);
    } }, [ el("span", { class: "osp-av-t" }, [ tx, so ]), el("span", { class: "osp-pd-va", text: "Salva" }) ]);
    function fatto() {   // (tutti quelli sullo schermo: intanto il piede può essersi ridisegnato)
      [].forEach.call(document.querySelectorAll(".osp-podio"), function (x) { x.classList.add("fatto", "on"); x.disabled = true; x.textContent = ""; x.appendChild(el("b", { text: "Profilo salvato" })); });
    }
    var manca = 1500 - (Date.now() - t0); if (manca <= 0) b.classList.add("on"); else setTimeout(function () { b.classList.add("on"); }, manca);
    return b;
  }
  // il «!» sul «Profilo» del menu: l'ospite che ha già giocato e non ha salvato
  function ospiteDaSalvare() { var o = ospite(); return !!(o && o.giocato && Object.keys(o.giocato).length); }
  // il benvenuto di prima (nome + password, poi l'avatar): resta solo se gli avatar si riaccendono (GETTONI spento)
  // ⏱️ (19 dic 2026) arrivato dal link di un gioco (l'invito di un amico, la pagina per Google): il gioco comincia a scaricarsi
  // GIÀ ADESSO, mentre si guarda l'ingresso, e non dopo «▶ Gioca» (era 1 secondo di «Un attimo: il gioco si scarica»)
  function schermataBenvenuto(dopo, o) {
    try { var lp = cuore.linkParams, g = lp && lp.gioco && cuore.giocoDa(lp.gioco); if (g && !(cuore.lancioFuori && cuore.lancioFuori(g.id))) cuore.precarica(g); } catch (e) {}
    return schermataIngresso(dopo, o);
  }
  function schermataBenvenutoVecchio(dopo, o) {
    o = o || {};
    var s = schermataProfiloBase(), c = s._contenuto;
    c.appendChild(testaProfilo("Benvenuto in Revel House!", "Crea il tuo profilo: scegli un nome, una password e poi il tuo avatar."));
    if (o.invito) c.appendChild(el("div", { class: "bp-invito", text: o.invito }));
    var app = aiutoApp(o); if (app) { c.appendChild(app); s.classList.add("con-app"); }
    var ant = el("div", { class: "sl-anteprima bp-anteprima", "aria-hidden": "true" });   // l'avatar che avrai (nasce dal nome: col 🎲 cambiano tutti e due)
    var nome = el("input", { class: "link-campo", type: "text", maxlength: "16", placeholder: "Come ti chiami?", name: "username", autocomplete: "username", autocapitalize: "words", enterkeyhint: "next" });
    var pwd = el("input", { class: "link-campo bp-pwd", type: "password", maxlength: "40", placeholder: "Scegli una password (almeno 6)", name: "password", autocomplete: "new-password", enterkeyhint: "go" });
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    c.appendChild(ant); var invia = modulo(c, [nome, pwd], avanti); c.appendChild(avviso);
    if (o.nome) nome.value = o.nome;
    cuore.dadoNome(nome, ant);   // 🎲 un nome buffo a caso (se è vuoto mette il nome dell'ultima volta)
    var bAvanti = el("button", { class: "btn btn-primario", text: "Avanti ▶", onclick: function () { invia(); } });
    function avanti() {
      if (bAvanti.disabled) return;
      var n = (nome.value || "").trim().slice(0, 16), pw = pwd.value || "";
      if (n.length < 2) { avviso.textContent = "Scrivi il tuo nome (almeno 2 lettere)."; nome.focus(); return; }
      if (!/[a-z0-9]/i.test(n)) { avviso.textContent = "Nel nome serve almeno una lettera o un numero."; nome.focus(); return; }
      if (pw.length < 6) { avviso.textContent = "La password deve avere almeno 6 caratteri."; pwd.focus(); return; }
      bAvanti.disabled = true; avviso.textContent = "Creo il tuo profilo…";
      audioCtx();   // (il tocco sblocca i suoni per dopo)
      SGNube.crea(n, pw, "🙂").then(function () {
        attendiProfilo(function () {
          if (!SGNube.profilo()) { bAvanti.disabled = false; avviso.textContent = "Il profilo è creato ma non arriva: controlla la rete e tocca «Hai già un profilo? Entra»."; return; }
          // l'avatar si salva subito (quello dell'anteprima): così nessuno resta senza, anche se chiude l'app adesso
          if (!cuore.GETTONI && window.SGOmino && !SGNube.profilo().omino) {   // (😀 coi gettoni il campo omino, l'avatar vero, non si scrive)
            var cfg = SGOmino.norm(SGOmino.casuale(n));
            SGNube.salvaOmino(cfg, [cfg, SGOmino.norm(cuore.secondoOmino(cfg, n))], 0);
          }
          ricordaProfilo();
          if (cuore.GETTONI && cuore.schermataGettone) return cuore.schermataGettone(function () { dopo(); pillola("benvenuto", "🎉 Benvenuto, " + n + "!", "verde", 2000); }, null, { benvenuto: true });   // 😀 (se chiude l'app adesso, alla prossima apertura glielo richiede: niente gettone scelto)
          scriviL("sg-primo-avatar", n);   // (l'avatar è ancora da scegliere: se chiude l'app adesso, alla prossima apertura glielo richiede)
          if (!window.SGOmino) return dopo();
          cuore.schermataOmino(function () { dopo(); pillola("benvenuto", "🎉 Benvenuto, " + n + "!", "verde", 2000); }, null, { benvenuto: true });
        });
      }).catch(function (e) { bAvanti.disabled = false; avviso.textContent = erroreProfilo(e, n); });
    }
    invioCampi(nome, pwd, function () { invia(); });
    s._piede.appendChild(bAvanti);
    s._piede.appendChild(el("button", { class: "btn btn-fantasma bp-gia", text: "Hai già un profilo? Entra", onclick: function () {
      schermataEntraProfilo(dopo, Object.assign({}, o, { nome: (nome.value || "").trim() }));
    } }));
    if (window.SGTrasloco && SGTrasloco.acceso()) s._piede.appendChild(tastoCodiceTrasloco(dopo, o));
    mostra(s);
  }
  // 🏠📦 (26 nov 2026, Revel House; dal 21 dic 2026 si chiama «Ho un codice per il mio profilo»: «trasloco» confondeva chi è nuovo): il profilo arriva da un altro telefono (o dalla vecchia app SPeeD GAME)
  // senza password. Il codice lo dà la vecchia app (porta di trasloco) o «📲 Porta il profilo su un altro telefono» nel profilo.
  function tastoCodiceTrasloco(dopo, o) {
    return el("button", { class: "btn btn-fantasma bp-gia bp-trasloco", text: "📦 Ho un codice per il mio profilo", onclick: function () { schermataCodiceTrasloco(dopo, o); } });
  }
  function schermataCodiceTrasloco(dopo, o) {
    var s = schermataProfiloBase("bp-trasloco"), c = s._contenuto;
    c.appendChild(testaProfilo("Il codice del tuo profilo", "Scrivi il codice di 8 lettere che ti ha dato la vecchia app SPeeD GAME (o il tuo altro telefono): entri col tuo profilo, senza password."));
    var campo = el("input", { class: "link-campo bp-codice", type: "text", maxlength: "9", placeholder: "ABCD-EFGH", autocomplete: "off", autocapitalize: "characters", spellcheck: "false", enterkeyhint: "go" });
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    c.appendChild(campo); c.appendChild(avviso);
    campo.addEventListener("input", function () {
      var v = campo.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
      campo.value = v.length > 4 ? v.slice(0, 4) + "-" + v.slice(4) : v;
    });
    var bVai = el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: vai });
    function vai() {
      if (bVai.disabled) return;
      var cod = campo.value;
      if (!SGTrasloco.codiceValido(cod)) { avviso.textContent = "Il codice ha 8 lettere e numeri, come ABCD-EFGH."; campo.focus(); return; }
      bVai.disabled = true; avviso.textContent = "📦 Arrivano le tue cose…";
      SGTrasloco.ricevi(cod).then(function (r) { SGTrasloco.segnaArrivo(cod, r); location.reload(); })
        .catch(function (e) {
          bVai.disabled = false;
          avviso.textContent = /non c'è/.test(e && e.message) ? "Questo codice non c'è o è scaduto (vale 2 ore). Riapri la vecchia app per averne uno nuovo."
            : "Non riesco a prendere le tue cose: controlla la rete e riprova.";
        });
    }
    campo.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); vai(); } });
    s._piede.appendChild(bVai);
    s._piede.appendChild(el("button", { class: "btn btn-fantasma bp-gia", text: "‹ Indietro", onclick: function () { schermataBenvenuto(dopo, o); } }));
    mostra(s);
    setTimeout(function () { try { campo.focus(); } catch (e) {} }, 300);
  }
  // 📲 dal profilo: il codice per portare questo profilo su un altro telefono (vale 2 ore)
  function portaSuAltroTelefono(bottone) {
    if (bottone) bottone.disabled = true;
    SGTrasloco.prepara({ altroTelefono: true }).then(function (r) {
      if (bottone) bottone.disabled = false;
      SGTrasloco.riquadro("📲 Il codice del tuo profilo", [
        { t: r.codice, cls: "trasloco-codice grande" },
        "Sull'altro telefono apri revelhouse.it (o l'app Revel House), tocca «Ho un codice per il mio profilo» e scrivilo: entri col tuo profilo, senza password.",
        "Vale fino alle " + SGTrasloco.ora(r.scade) + ". Non mandarlo a nessuno: è come la tua password."
      ], "Fatto 👍");
    }).catch(function () {
      if (bottone) bottone.disabled = false;
      pillola("trasloco", "📶 Non riesco a preparare il codice: controlla la rete e riprova.", "rosso", 3500);
    });
  }

  // "Hai già un profilo? Entra" (per chi cambia telefono): nome + password, poi dritto dove doveva andare
  function schermataEntraProfilo(dopo, o) {
    o = o || {};
    var s = schermataProfiloBase("bp-entra", o.indietro || null), c = s._contenuto;
    c.appendChild(testaProfilo("Entra col tuo profilo", "Scrivi il nome e la password che hai scelto quando l'hai creato."));
    if (o.invito) c.appendChild(el("div", { class: "bp-invito", text: o.invito }));
    var app = aiutoApp(o); if (app) { c.appendChild(app); s.classList.add("con-app"); }
    var nome = el("input", { class: "link-campo", type: "text", maxlength: "20", placeholder: "Il tuo nome", name: "username", autocomplete: "username", autocapitalize: "words", enterkeyhint: "next" });
    var pwd = el("input", { class: "link-campo bp-pwd", type: "password", maxlength: "40", placeholder: "La tua password", name: "password", autocomplete: "current-password", enterkeyhint: "go" });
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    nome.value = o.nome || "";
    var invia = modulo(c, [nome, pwd], entra); c.appendChild(avviso);
    var bEntra = el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () { invia(); } });
    function entra() {
      if (bEntra.disabled) return;
      var n = (nome.value || "").trim(), pw = pwd.value || "";
      if (n.length < 2 || !pw) { avviso.textContent = "Scrivi nome e password."; (n.length < 2 ? nome : pwd).focus(); return; }
      bEntra.disabled = true; avviso.textContent = "Un attimo…";
      audioCtx();
      SGNube.accedi(n, pw).then(function () { scordaPwAuto(n, pw); attendiProfilo(function () { ricordaProfilo(); dopo(); }); })
        .catch(function (e) { bEntra.disabled = false; avviso.textContent = erroreProfilo(e, n); });
    }
    invioCampi(nome, pwd, function () { invia(); });
    s._piede.appendChild(bEntra);
    if (window.SGTrasloco && SGTrasloco.acceso()) s._piede.appendChild(tastoCodiceTrasloco(dopo, o));   // 🏠📦 (password dimenticata, o l'app reinstallata su iPhone)
    s._piede.appendChild(el("button", { class: "btn btn-fantasma bp-gia", text: o.indietro ? "‹ Indietro" : "‹ Non ho un profilo", onclick: function () { if (o.indietro) o.indietro(); else schermataBenvenuto(dopo, o); } }));
    mostra(s);
  }

  // il telefono ricorda il profilo ma la sessione è sparita: "Bentornato, Luca!", solo la password (una volta)
  // o.indietro: si può tornare indietro (dalla home, quando si era entrati senza rete)
  function schermataBentornato(dopo, ric, o) {
    o = o || {};
    var s = schermataProfiloBase("bp-bentornato", o.indietro), c = s._contenuto;
    c.appendChild(testaProfilo("Bentornato, " + ric.nome + "! 👋", "Per sicurezza scrivi la tua password: poi entri da solo."));
    if (o.invito) c.appendChild(el("div", { class: "bp-invito", text: o.invito }));
    var app = aiutoApp(o); if (app) { c.appendChild(app); s.classList.add("con-app"); }
    if (window.SGOmino) c.appendChild(el("div", { class: "sl-anteprima bp-anteprima", "aria-hidden": "true", html: SGOmino.svg(ric.omino || SGOmino.casuale(ric.nome)) }));
    var nome = nomeNascosto(ric.nome);   // (per chi salva le password: il nome c'è già, ma non si vede)
    var pwd = el("input", { class: "link-campo bp-pwd", type: "password", maxlength: "40", placeholder: "La tua password", name: "password", autocomplete: "current-password", enterkeyhint: "go" });
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    var invia = modulo(c, [nome, pwd], entra); c.appendChild(avviso);
    var bEntra = el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () { invia(); } });
    var bLoStesso = el("button", { class: "btn btn-fantasma bp-gia", text: "▶ Gioca lo stesso (senza rete)", hidden: "hidden", onclick: function () { senzaRete = true; dopo(); } });
    function entra() {
      if (bEntra.disabled) return;
      var pw = pwd.value || "";
      if (!pw) { avviso.textContent = "Scrivi la tua password."; pwd.focus(); return; }
      bEntra.disabled = true; avviso.textContent = "Un attimo…";
      audioCtx();
      SGNube.accedi(ric.nome, pw).then(function () { scordaPwAuto(ric.nome, pw); attendiProfilo(function () { ricordaProfilo(); dopo(); }); })
        .catch(function (e) {
          bEntra.disabled = false; avviso.textContent = erroreProfilo(e, ric.nome);
          if (e && e.code === "auth/network-request-failed") bLoStesso.hidden = false;   // senza rete si gioca lo stesso
        });
    }
    pwd.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); invia(); } });
    s._piede.appendChild(bEntra);
    s._piede.appendChild(bLoStesso);
    s._piede.appendChild(el("button", { class: "btn btn-fantasma bp-gia", text: "Non sei " + ric.nome + "? Cambia profilo", onclick: function () {
      dimenticaProfilo(); dimenticaUscito(); schermataBenvenuto(dopo, { invito: o.invito, daLink: o.daLink, codice: o.codice });
    } }));
    mostra(s);
  }

  // prima apertura senza rete (o Firebase che non risponde): il profilo non si può creare
  function senzaInternet(dopo, o) {
    var s = schermataProfiloBase("bp-rete"), c = s._contenuto;
    c.appendChild(el("div", { class: "bp-rete-ico", "aria-hidden": "true", text: "📶" }));
    c.appendChild(testaProfilo("Serve internet per creare il profilo", "Il profilo ti segue su ogni telefono: per crearlo serve la rete. Controlla il Wi-Fi o i dati e tocca Riprova."));
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    c.appendChild(avviso);
    function riprova() {
      window.removeEventListener("online", riprova);
      if (!s.isConnected) return;
      var N = window.SGNube;
      if (N && N.disponibile()) { if (N.riprova) N.riprova(); return garantisciProfilo(dopo, o); }
      if (navigator.onLine === false) { avviso.textContent = "Ancora niente rete: riprova tra un attimo."; window.addEventListener("online", riprova); return; }
      avviso.textContent = "Un attimo…";
      location.reload();   // la parte dei profili non si era caricata: si ricarica (il link aperto resta segnato: dopo si entra lo stesso)
    }
    window.addEventListener("online", riprova);   // torna la rete: si riprova da soli
    s._piede.appendChild(el("button", { class: "btn btn-primario", text: "🔄 Riprova", onclick: riprova }));
    mostra(s);
  }
  // il link aperto all'avvio, in parole per chi gioca ("🎉 Ti aspettano per giocare a ❌ Tris!")
  function invitoDi(L) {
    if (!L) return "";
    if (L.gruppo) return "🎉 I tuoi amici ti aspettano" + (L.n ? " in «" + (L.e ? L.e + " " : "") + String(L.n).slice(0, 24) + "»" : " nella compagnia " + L.gruppo) + "!";
    if (L.sala) return "🎉 I tuoi amici ti aspettano nella Sala " + String(L.sala).toUpperCase() + "!";
    var g = L.gioco && giocoDa(L.gioco);
    return g && L.stanza ? "🎉 Ti aspettano per giocare a " + (g.icona ? g.icona + " " : "") + g.nome + "!" : "";
  }


  // ---- al cuore: quello di questo pezzo che usano il cuore e gli altri pezzi ----
  cuore.garantisciProfilo = garantisciProfilo; cuore.invitoDi = invitoDi; cuore.profiloRicordato = profiloRicordato;
  cuore.ricordaProfilo = ricordaProfilo; cuore.salvaProfilo = salvaProfilo; cuore.schermataAccesso = schermataAccesso;
  cuore.schermataCaricamento = schermataCaricamento; cuore.schermataProfiloBase = schermataProfiloBase;
  cuore.nomeCaso = nomeCaso; cuore.senzaPassword = senzaPassword; cuore.ospiteDaSalvare = ospiteDaSalvare; cuore.avvisoOspite = avvisoOspite; cuore.segnoOspite = segnoOspite; cuore.invitoPodio = invitoPodio; cuore.salvaOspite = function (fatto, indietro) { var o = ospite(); if (!o) return fatto(); contaApre("classifica"); schermataSalvaOspite(o, fatto, indietro); }; cuore.nomeOspite = nomeOspite; cuore.schermataPassword = schermataPassword; cuore.promemoriaPassword = promemoriaPassword;
  Object.defineProperty(cuore, "senzaRete", { get: function () { return senzaRete; }, configurable: true });
})();
