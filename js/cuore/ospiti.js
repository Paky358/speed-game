/* =========================================================
   PEZZO DEL CUORE — 👤 SI GIOCA SENZA PROFILO: GLI OSPITI (13 dic 2026, passo 2 della chat «📊 Numeri e ospiti», dal Cervello)
   Chi arriva la prima volta gioca SUBITO, senza profilo:
   - dal link di un amico: la schermata d'ingresso di sempre (nome a caso che si può cambiare, emoji, colore) e «▶ Gioca»:
     UN tocco e si è nella saletta (LINK_UN_TOCCO = false: zero tocchi, si entra col nome a caso);
   - dalla prima pagina o da una pagina di Google: niente schermata, un nome a caso e si vedono subito i giochi.
   L'ospite ha nome, emoji e colore SOLO su questo telefono (sg-ospite). Gioca come tutti (online, stesso telefono, col Bot),
   ma trofei, record, Speed Coins e amici NON si salvano: glielo diciamo chiaro (Profilo, Trofei, Classifica).
   Dopo la prima partita finita, la proposta «💾 Salva i tuoi progressi»: «Salva» fa il profilo con UN tocco, senza password,
   con lo stesso modo dell'ingresso del 7 dic (v544): la password lunga a caso la tiene il telefono (sg-accesso-auto), e
   «🔒 Metti una password» resta nel profilo per ritrovarlo su un altro telefono. Nel profilo vanno il nome, l'emoji e gli XP
   delle partite giocate da ospite. «Non ora»: la proposta torna al massimo una volta al giorno, e mai più dopo 3 «Non ora».
   Online un ospite non manda «pr» né uid (rete.js): non diventa mai il vice di una Sala, non entra negli amici di nessuno.
   OSPITI = false: l'app di prima (il profilo è obbligatorio), e chi era ospite ritrova la schermata d'ingresso.
   Pezzo del cuore (js/core.js): prende gli aiuti dal cuore («dal cuore») e gli lascia i suoi («al cuore»). Vedi AGENTS.md.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  var OSPITI = false;          // l'interruttore: true = si gioca senza profilo; false = il profilo è obbligatorio (come prima)
  var LINK_UN_TOCCO = true;    // dal link di un amico: true = la schermata d'ingresso, un tocco («▶ Gioca»); false = zero tocchi
  var MAX_NON_ORA = 3;         // dopo 3 «Non ora» la proposta non torna più (resta nel Profilo, in Trofei e in Classifica)
  var MAX_XP = 3000;           // gli XP da ospite che si tengono da parte per il profilo (al massimo)
  var K = "sg-ospite";         // { nome, e, k, aCaso, xp, fatte, pv: giorno dell'ultima proposta, pn: quanti «Non ora» }

  // ---- dal cuore ----
  var el = cuore.el, schermata = cuore.schermata, mostra = cuore.mostra, leggiL = cuore.leggiL, scriviL = cuore.scriviL, cifre = cuore.cifre;

  function acceso() { return OSPITI || !!window.__ospitiProva; }   // (__ospitiProva: solo le prove nel browser accendono gli ospiti)
  function leggi() { var g = leggiL(K, null); return g && typeof g === "object" && g.nome ? g : null; }
  function scrivi(g) { scriviL(K, g); }
  function oggi() { try { return cuore.oggiStr(); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function conProfilo() { try { return !!(window.SGNube && SGNube.profilo && SGNube.profilo()); } catch (e) { return false; } }
  function conta(t) { try { if (cuore.numeriOspite) cuore.numeriOspite(t); } catch (e) {} }

  // il «profilo» dell'ospite, come lo vuole il cuore (profiloAttivo): cloud false, ospite true
  function profiloOspite() {
    if (!acceso() || conProfilo()) return null;
    var g = leggi(); if (!g) return null;
    return { id: "ospite", nome: g.nome, emoji: g.e || "🙂", omino: null, omini: null, ominoN: 0, cloud: false, ospite: true };
  }
  // diventa ospite (o cambia nome, emoji e colore): d = { nome, e, k, aCaso } o null (tutto a caso). t = il conto dei numeri
  // ("o" dalla prima pagina o da Google, "oi" dall'ingresso del link). false = il nome non si può usare
  function diventaOspite(d, t) {
    if (!d) {
      var nc = cuore.nomeCaso ? cuore.nomeCaso() : { nome: "Panda Goloso", e: null };
      d = { nome: nc.nome, e: nc.e || (cuore.emojiCaso ? cuore.emojiCaso() : "🙂"), k: cuore.coloreCaso ? cuore.coloreCaso() : "oro", aCaso: true };
    }
    var nome = String(d.nome || "").replace(/\s+/g, " ").trim().slice(0, 16);
    if (nome.length < 2 || /^il pappone$/i.test(nome)) return false;   // (il nome del proprietario no: è il suo profilo)
    var prima = leggi() || {};
    scrivi({ nome: nome, e: d.e || "🙂", k: d.k || "oro", aCaso: !!d.aCaso, xp: prima.xp || 0, fatte: prima.fatte || 0, pv: prima.pv || "", pn: prima.pn || 0 });
    scriviL("sg-nome-ospite", nome);   // (il nome che la rete usa per chi non ha il profilo)
    try { if (cuore.salvaMioGettone && window.SGGettone) cuore.salvaMioGettone({ g: 1, e: d.e || "🙂", c: SGGettone.conRiserva ? SGGettone.conRiserva(d.k || "oro") : [d.k || "oro"] }); } catch (e) {}
    if (t) conta(t);
    return true;
  }

  // ---- la partita finita (da premiaPartita, solo senza profilo): gli XP da parte e la proposta ----
  var ultimaFine = 0;
  function stessoNome(a, b) { return String(a || "").trim().toLowerCase().slice(0, 16) === String(b || "").trim().toLowerCase().slice(0, 16); }
  function ospiteFine(classifica, soloSeCi, codice, sec) {
    var g = leggi(); if (!g || !acceso()) return;
    var ora = Date.now(); if (ora - ultimaFine < 8000) return;   // (la stessa partita detta due volte: risultato + fine)
    var lista = (classifica || []).filter(Boolean), persone = lista.filter(function (r) { return !r.bot; }), mio = null;
    var nomeQui = codice && cuore.nomeStanza ? cuore.nomeStanza(codice) : "";
    persone.forEach(function (r) { if (!mio && nomeQui && stessoNome(r.nome, nomeQui)) mio = r; });
    persone.forEach(function (r) { if (!mio && stessoNome(r.nome, g.nome)) mio = r; });
    if (soloSeCi && !mio) return;
    ultimaFine = ora;
    var primo = lista[0], vinto = !!mio && (mio.pos != null ? mio.pos === 1 : mio === primo);
    var xp = 0; try { if (window.SGLivelli && SGLivelli.xpPartita) xp = SGLivelli.xpPartita({ secondi: sec || 0, vinto: vinto, primaDelGiorno: false }) || 0; } catch (e) {}
    g.xp = Math.min(MAX_XP, Math.round((g.xp || 0) + xp)); g.fatte = (g.fatte || 0) + 1;
    scrivi(g);
    setTimeout(proponi, 2600);   // (prima si vede il risultato)
  }

  // ---- «💾 Salva i tuoi progressi»: una volta al giorno al massimo, mai più dopo 3 «Non ora», mai sopra una finestra aperta ----
  function proponi() {
    var g = leggi(); if (!g || !acceso() || conProfilo()) return;
    if ((g.pn || 0) >= MAX_NON_ORA || g.pv === oggi()) return;
    if (document.querySelector(".conferma-sfondo") || !cuore.chiediScelta) return;
    var app = document.getElementById("app"), schermo = app && app.firstElementChild;
    g.pv = oggi(); scrivi(g); conta("pv");
    var chiudi = cuore.chiediScelta("💾 Salva i tuoi progressi", notaSalva(g), [
      { testo: "💾 Salva", classe: "btn-primario", fn: function () { salva(function () {}, function (msg) { cuore.pillola && cuore.pillola("ospite-err", msg, "rosso", 4000); }); } },
      { testo: "Non ora", classe: "btn-fantasma", fn: function () { var h = leggi(); if (h) { h.pn = (h.pn || 0) + 1; scrivi(h); } conta("pn"); } }
    ], null);
    var box = document.querySelector(".conferma-sfondo");
    if (box) box.classList.add("ospite-proposta");
    // la partita va avanti (rivincita, gioco nuovo): la proposta si chiude da sola, senza contare «Non ora»
    var giro = setInterval(function () {
      if (!box || !box.isConnected) return clearInterval(giro);
      if (app && app.firstElementChild !== schermo) { clearInterval(giro); chiudi(); }
    }, 400);
  }
  function notaSalva(g) {
    return "Trofei, record, Speed Coins e amici: col profilo restano tuoi, su ogni telefono. Un tocco, senza password." +
      (g && g.xp ? " Le tue partite di oggi (+" + cifre(g.xp) + " XP) entrano nel profilo." : "");
  }

  // il profilo dall'ospite, come l'ingresso del 7 dic (v544): nome dell'ospite, password lunga a caso tenuta da questo telefono.
  // fatto() a profilo pronto; errore(testo) se non va. Il nome è già di un altro: se era a caso un altro a caso (al massimo 6 volte,
  // come all'ingresso), se l'aveva scelto lui la schermata d'ingresso col nome scritto e l'avviso (lì «▶ Gioca» fa il profilo)
  function salva(fatto, errore, tent) {
    var g = leggi(), N = window.SGNube;
    if (!g) return fatto();
    if (!N || !N.disponibile || !N.disponibile()) return errore("Serve internet per salvare il profilo: controlla il Wi-Fi o i dati e riprova.");
    var n = g.nome, pw = cuore.pwCasuale();
    cuore.mettiPwAuto(n, pw);   // (prima di creare: se l'app si chiude a metà, il telefono la conosce già)
    N.crea(n, pw, "🙂").then(function () {
      cuore.attendiProfilo(function () {
        if (!N.profilo()) return errore("Il profilo è creato ma non arriva: controlla la rete e riprova.");
        try { if (cuore.salvaMioGettone && window.SGGettone) cuore.salvaMioGettone({ g: 1, e: g.e, c: SGGettone.conRiserva(g.k) }); } catch (e) {}
        cuore.ricordaProfilo();   // (qui dentro ospiteDiventaProfilo: gli XP nel profilo, l'ospite si dimentica)
        try { if (navigator.vibrate) navigator.vibrate([12, 40, 12]); } catch (e) {}
        if (cuore.pillola) cuore.pillola("benvenuto", "🎉 Profilo salvato, " + n + "!", "verde", 3000);
        fatto();
      });
    }).catch(function (e) {
      cuore.mettiPwAuto(n, null);
      if (e && e.code === "auth/email-already-in-use") {
        if (g.aCaso && (tent || 0) < 6) {
          var nc = cuore.nomeCaso(n); g.nome = nc.nome; scrivi(g); scriviL("sg-nome-ospite", nc.nome);
          return salva(fatto, errore, (tent || 0) + 1);
        }
        return cuore.schermataIngresso(function () { (cuore.schermataHome)(); }, { avviso: "Il nome «" + n + "» è già preso: scegline un altro (tocca 🎲). Se è il tuo, tocca «🔑 Ho già un profilo»." },
          { nome: n, aCaso: false, e: g.e, eDalNome: false, k: g.k });
      }
      errore(cuore.erroreProfilo ? cuore.erroreProfilo(e, n) : "Qualcosa è andato storto: riprova.");
    });
  }
  // l'ospite ora ha un profilo (fatto adesso o col «🔑 Ho già un profilo»): gli XP da ospite vanno lì, l'ospite si dimentica
  function ospiteDiventaProfilo() {
    var g = leggi(); if (!g || !conProfilo()) return;
    try { localStorage.removeItem(K); } catch (e) {}
    conta("ps");
    try { if (g.xp > 0 && SGNube.aggiungiXp) SGNube.aggiungiXp(g.xp, null); } catch (e) {}
  }

  // ---- le pagine dell'ospite ----
  function tastiSalva(piede, avviso, dopoSalvato, dopo) {
    var bSalva = el("button", { class: "btn btn-primario os-salva", type: "button", text: "💾 Salva i tuoi progressi", onclick: function () {
      if (bSalva.disabled) return;
      bSalva.disabled = true; avviso.textContent = "Un attimo…";
      salva(function () { avviso.textContent = ""; dopoSalvato(); }, function (msg) { bSalva.disabled = false; avviso.textContent = msg; });
    } });
    piede.appendChild(bSalva);
    piede.appendChild(el("button", { class: "btn btn-fantasma os-gia", type: "button", text: "🔑 Ho già un profilo", onclick: function () {
      cuore.schermataEntraProfilo(dopoSalvato, { nome: "", indietro: dopo });
    } }));
  }
  // il Profilo dell'ospite (dal menu sotto o dalla home)
  function schermataOspite(dopo) {
    var g = leggi(); if (!g) return (dopo || cuore.schermataHome)();
    dopo = dopo || cuore.schermataHome;
    var s = schermata({ icona: g.e || "👤", titolo: g.nome, sotto: "Stai giocando da ospite", indietro: dopo });
    if (dopo === cuore.schermataHome) s._menu = "profilo";
    s.classList.add("os-pagina");
    var c = s._contenuto;
    c.appendChild(el("div", { class: "os-box" }, [
      el("div", { class: "os-tit", text: "👤 Sei ospite" }),
      el("p", { text: "Le partite valgono e ti diverti uguale. Ma da ospite trofei, record, Speed Coins e amici non si salvano." }),
      el("p", { text: "💾 Col profilo restano tuoi, su ogni telefono. Un tocco, senza password." + (g.xp ? " Le tue partite di oggi (+" + cifre(g.xp) + " XP) entrano nel profilo." : "") })
    ]));
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    c.appendChild(avviso);
    tastiSalva(s._piede, avviso, function () { cuore.schermataAccesso(dopo); }, function () { schermataOspite(dopo); });
    s._piede.appendChild(el("button", { class: "btn btn-fantasma os-cambia", type: "button", text: "😀 Cambia nome, emoji e colore", onclick: function () {
      cuore.schermataIngresso(function () { schermataOspite(dopo); }, { ospite: true, cambia: true }, { nome: g.nome, aCaso: !!g.aCaso, e: g.e, eDalNome: false, k: g.k });
    } }));
    mostra(s);
  }
  // in Trofei e in Classifica, al posto di «Ti serve il profilo»: true = fatto (la pagina poi si mostra da sé)
  function riquadroOspite(s, dove, ritorno) {
    var g = profiloOspite(); if (!g) return false;
    s._contenuto.appendChild(el("div", { class: "os-box" }, [
      el("div", { class: "os-tit", text: "👤 Stai giocando da ospite" }),
      el("p", { text: dove === "classifica" ? "Per entrare in classifica, aggiungere amici e confrontare i trofei serve il profilo."
        : "I trofei si sbloccano e restano tuoi solo col profilo: da ospite le partite non si salvano." }),
      el("p", { text: "💾 Salvalo con un tocco, senza password: ti segue su ogni telefono." })
    ]));
    var avviso = el("div", { class: "link-avviso bp-avviso", "aria-live": "polite" });
    s._contenuto.appendChild(avviso);
    tastiSalva(s._piede, avviso, ritorno, ritorno);
    return true;
  }

  // ---- al cuore ----
  cuore.ospitiAcceso = acceso;
  cuore.ospiteLinkUnTocco = function () { return LINK_UN_TOCCO; };
  cuore.profiloOspite = profiloOspite;
  cuore.diventaOspite = diventaOspite;
  cuore.ospiteFine = ospiteFine;
  cuore.ospiteDiventaProfilo = ospiteDiventaProfilo;
  cuore.schermataOspite = schermataOspite;
  cuore.riquadroOspite = riquadroOspite;
  cuore.ospiteProponi = proponi;   // (per le prove)
  window.SGOspiti = { acceso: acceso, leggi: leggi, proponi: proponi };
})();
