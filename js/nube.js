/* =========================================================
   NUBE — profili e dati in cloud con Firebase.
   Login con NOME + PASSWORD (l'email vera e' finta: nome@sg.local,
   cosi' l'utente inserisce solo nome e password).
   Salva i dati di ogni giocatore (es. le Speed Coins, che al Casinò sono le fiches)
   in modo che si portino avanti tra una partita e l'altra.
   La apiKey qui e' pubblica per progetto: la sicurezza sta nelle
   regole del database (impostate nella console Firebase).
   ========================================================= */
(function () {
  "use strict";
  var CONFIG = {
    apiKey: "AIzaSyCxCbBMyn8Y_Xjfl2raDwGw-YmfgVeZj4g",
    authDomain: "speed-game-33c5b.firebaseapp.com",
    projectId: "speed-game-33c5b",
    storageBucket: "speed-game-33c5b.firebasestorage.app",
    messagingSenderId: "768605679598",
    appId: "1:768605679598:web:11ea341e4f41327755e8ff"
  };
  // UNA MONETA SOLA (dal 4 ott 2026): le fiches del Casinò sono le Speed Coins del profilo (campo "coins").
  // Si parte con 1.000 monete; ogni giorno si gira la ruota del giorno (monete o XP, torna a mezzanotte).
  var MONETE_START = 1000;
  var BONUS = 1000;   // il vecchio regalo fisso (resta per ritiraBonus; ora si usa la ruota qui sotto)
  // la ruota del giorno: spicchi in ordine (monete e XP alternati), ognuno esce 1 volta su 12
  var RUOTA = [
    { monete: 5000, top: true }, { xp: 250 }, { monete: 1000 }, { xp: 500 }, { monete: 500 }, { xp: 1000 },
    { monete: 2000 }, { xp: 250 }, { monete: 1000 }, { xp: 2000, top: true }, { monete: 1500 }, { xp: 500 }
  ];
  function giornoDi(ms) { var d = new Date(ms); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function regaloPronto() { return !!(profilo && (!profilo.bonusUltimo || giornoDi(profilo.bonusUltimo) !== giornoDi(Date.now()))); }
  function finoAMezzanotte() { var d = new Date(); d.setHours(24, 0, 0, 0); return Math.max(0, d.getTime() - Date.now()); }
  var cacheCampo = {}, oraOff = null, oraP = null;   // 🏅 (gli albi d'oro: le classifiche lette, lo scarto dell'ora del sito)
  var auth = null, db = null, pronto = false, utente = null, profilo = null, ascolta = [], ultimaScheda = null,
    cacheClass = null, ASSENTE_MS = 60 * 864e5, TIENI_CLASS = 600000;   // 🕰️ la classifica letta (tenuta 10 minuti dal 20 dic, prima 1: Firebase gratis dura di più) e i 60 giorni di assenza che la nascondono
  // il saldo che il gioco del Casinò in corso "conosce" (letto all'inizio o salvato l'ultima volta):
  // i giochi salvano il loro saldo e qui si aggiunge solo la differenza, così le monete prese
  // intanto (livelli, bonus) non si cancellano mai
  var visto = null;

  function notifica() { ascolta.forEach(function (cb) { try { cb(profilo); } catch (e) {} }); }
  // 👤 L'OSPITE (21 dic 2026, deciso col proprietario per chi arriva da TikTok): chi apre l'app la prima volta gioca SUBITO col
  // solo nome, senza profilo su Firebase. Tutto resta su questo telefono (localStorage «sg-ospite»): un id fisso, il nome, e quello
  // che guadagna giocando (livello, XP, Speed Coins dei livelli, le statistiche dei giochi). Quando salva il profilo (crea, con la
  // password) queste cose entrano nel profilo nuovo con UNA scrittura sola, poi l'ospite si cancella. Finché è ospite niente si
  // scrive su Firebase e non è nelle classifiche che vedono gli altri; dal 27 dic 2026 tiene anche i punti da allenatore (js/cuore/allenatori.js) (Firebase gratis regge di più). Con un profilo dentro l'ospite non c'è mai.
  var K_OSPITE = "sg-ospite";
  function ospite() {
    if (utente || profilo) return null;
    try { var o = JSON.parse(localStorage.getItem(K_OSPITE) || "null"); return o && typeof o === "object" && o.id && o.nome ? o : null; } catch (e) { return null; }
  }
  function salvaOspite(o) { try { localStorage.setItem(K_OSPITE, JSON.stringify(o)); } catch (e) {} }
  function togliOspite() { try { localStorage.removeItem(K_OSPITE); } catch (e) {} }
  function idOspite() {
    var A = "abcdefghijkmnpqrstuvwxyz23456789", s = "o";
    try { var u = new Uint32Array(10); crypto.getRandomValues(u); for (var i = 0; i < u.length; i++) s += A.charAt(u[i] % A.length); }
    catch (e) { s += Math.random().toString(36).slice(2, 12); }
    return s;
  }
  // quello che l'ospite porta nel profilo nuovo (p = il profilo che sta per nascere)
  function conOspite(p, o) {
    if (!o) return p;
    var q = JSON.parse(JSON.stringify(p));
    if (+o.level > 0) q.level = Math.round(+o.level);
    if (+o.xp >= 0) q.xp = Math.round(+o.xp || 0);
    if (+o.prestige > 0) q.prestige = Math.round(+o.prestige);
    if (+o.xpTot > 0) q.xpTot = Math.round(+o.xpTot);
    if (o.xpGiorno) q.xpGiorno = String(o.xpGiorno).slice(0, 12);
    if (+o.coins > MONETE_START) q.coins = Math.round(+o.coins);
    if (o.giocato && typeof o.giocato === "object") q.giocato = o.giocato;
    try { var al = o.allenatori && window.SGAllenatori && SGAllenatori.perProfilo(o.allenatori); if (al) q.allenatori = al; } catch (e) {}   // 🏆 i punti da allenatore del mese
    if (o.targhe && typeof o.targhe === "object") q.targhe = o.targhe;   // 🏛️ le targhe dei mesi chiusi (js/cuore/bacheca.js)
    // 🏅 i record fatti da ospite (la copia nel profilo, in testo; la scheda pubblica la scrive entraAlbo)
    if (o.albo) Object.keys(o.albo).forEach(function (g) { ["S", "W"].forEach(function (z) { var v = o.albo[g][z]; if (v && v.testo) setNested(q, "stat." + g + "." + v.nome, v.testo); }); });
    return q;
  }
  // 🏅 (31 dic 2026, il proprietario: «ha fatto il profilo dopo e non è apparso in classifica») I RECORD FATTI DA OSPITE. Sul podio il gioco li lascia nell'ospite
  // (alboOspite: albo.<gioco> = { S: di sempre, W: della settimana }, ognuno { nome: il campo della copia nel profilo, testo: il record, p, q, w, fine: quando
  // finisce la sua settimana, campi: quelli della scheda pubblica }). Salvando il profilo entrano in classifica: si segnano in K_ALBO e restano lì finché
  // Firebase non li ha presi (senza rete ci riprova la prossima apertura). Quello della settimana entra solo se la sua settimana non è finita; mai sopra un
  // record più alto fatto nel frattempo. Entrando in un profilo che c'era già NON passano, come i punti da allenatore: può essere di un'altra persona
  var K_ALBO = "sg-albo-entra";
  function alboInAttesa() { try { var x = JSON.parse(localStorage.getItem(K_ALBO) || "null"); return x && x.uid && x.a ? x : null; } catch (e) { return null; } }
  function entraAlbo(albo) {
    var S = window.SGNube, P = S.profilo(), u = S.utente && S.utente(), io = (u && u.uid) || (P && P.uid); if (!P || !io) return Promise.resolve(null);
    if (albo && Object.keys(albo).length) try { localStorage.setItem(K_ALBO, JSON.stringify({ uid: io, a: albo })); } catch (e) {}
    var x = alboInAttesa() || (albo ? { uid: io, a: albo } : null); if (!x || x.uid !== io) return Promise.resolve(null);
    return Promise.resolve(S.oraServer()).then(function (ora) {
      if (ora == null) ora = Date.now(); var campi = {}, n = 0;
      Object.keys(x.a).forEach(function (g) {
        var st = S.statGioco(g) || {}, copie = [];
        ["S", "W"].forEach(function (z) {
          var v = x.a[g] && x.a[g][z], c = null; if (!v || !v.testo || !v.campi || (z === "W" && !(ora < v.fine))) return;
          try { c = JSON.parse(st[v.nome] || "null"); } catch (e) {}
          if (c && z === "W" && c.w !== v.w) c = null;
          if (c && st[v.nome] !== v.testo && (c.p > v.p || (c.p === v.p && c.q <= v.q))) return;   // (nel frattempo ne ha fatto uno migliore)
          if (st[v.nome] !== v.testo) copie.push([v.nome, v.testo]);
          Object.keys(v.campi).forEach(function (k) { campi[k] = v.campi[k]; }); n++;
        });
        if (copie.length) S.salvaProgressi(null, g, [], [], copie);
      });
      function fatto() { try { localStorage.removeItem(K_ALBO); } catch (e) {} return n; }
      return n ? S.scriviScheda(campi).then(fatto) : fatto();
    }).catch(function () { return null; });
  }
  function getNested(o, path) { var p = path.split("."); for (var i = 0; i < p.length; i++) { if (o == null) return undefined; o = o[p[i]]; } return o; }
  function setNested(o, path, v) { var p = path.split("."); for (var i = 0; i < p.length - 1; i++) { if (o[p[i]] == null) o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = v; }
  // dal nome utente ricava un'email interna stabile (non mostrata a nessuno)
  function emailDa(nome) {
    var n = String(nome || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return (n || "amico") + "@sg.local";
  }
  function messaggioErrore(e) {
    var c = e && e.code || "";
    if (c === "auth/email-already-in-use") return "Esiste gia' un profilo con questo nome.";
    if (c === "auth/invalid-credential" || c === "auth/wrong-password" || c === "auth/user-not-found") return "Nome o password sbagliati.";
    if (c === "auth/weak-password") return "La password deve avere almeno 6 caratteri.";
    if (c === "auth/network-request-failed") return "Nessuna connessione: riprova.";
    return "Qualcosa e' andato storto, riprova.";
  }

  function init() {
    if (typeof firebase === "undefined" || !firebase.initializeApp) return;   // SDK non caricato
    try {
      firebase.initializeApp(CONFIG);
      auth = firebase.auth();
      db = firebase.firestore();
      // la sessione resta salvata: riaprendo l'app si e' gia' loggati
      auth.onAuthStateChanged(function (u) {
        utente = u || null; ultimaScheda = null; cacheClass = null; cacheCampo = {};
        if (u) { salvaRiserva(u); caricaProfilo(u.uid); }
        else if (riserva() && !uscitaVoluta) { profilo = null; recupera(pronto); }   // 🔑 fuori senza aver toccato «Esci»: prima si chiede a Google
        else { profilo = null; pronto = true; notifica(); }
      });
      // all'apertura mancava la rete e il profilo non è arrivato: appena torna la rete si rilegge da solo
      window.addEventListener("online", function () { if (utente && !profilo) caricaProfilo(utente.uid); });
    } catch (e) { auth = null; pronto = true; }
  }
  // 😀 i gettoni (13 nov 2026): con gli avatar spenti (window.SGGettone acceso) il profilo mostra il gettone al posto dell avatar:
  // .omino = il gettone (tutto il resto dell app lo usa come prima l avatar), .ominoAvatar = l avatar vero, che resta salvato
  // in Firestore (il campo omino non si riscrive mai): se gli avatar si riaccendono ognuno ritrova il suo
  function gtAcceso() { return !!(window.SGGettone && SGGettone.acceso()); }
  function conGettone(d) {
    if (!d || !gtAcceso()) return d;
    if (!("ominoAvatar" in d)) d.ominoAvatar = d.omino || null;
    var base = d.gettone && SGGettone.eGettone(d.gettone) ? SGGettone.norm(d.gettone) : null;
    // 🎨 (18 nov 2026) .omino col colore della serata: i giochi che prendono il mio gettone dal profilo (chi tiene la partita)
    // lo mandano col colore deciso stasera, non col 1° scelto (vedi cuore.gtMio in js/cuore/rete.js)
    Object.defineProperty(d, "omino", { configurable: true, enumerable: true,
      get: function () { var c = window.SGCuore; try { return base && c && c.gtMio ? c.gtMio(base, d.nome) : base; } catch (e) { return base; } },
      set: function (v) { base = v; } });
    return d;
  }
  // 🔑 LA COPIA DI RISERVA DELL'ACCESSO (29 nov 2026). A ogni apertura Firebase chiede a Google se l'accesso vale ancora:
  // se Google risponde con un SUO errore (guasto 5xx, troppe richieste 429) Firebase cancella l'accesso dal telefono e alla
  // volta dopo si chiedeva la password. Qui il telefono ne tiene una copia (la stessa cosa che tiene Firebase): se ci si
  // ritrova fuori senza aver toccato «Esci», si chiede a Google con la copia. Accesso ancora buono = lo si rimette e la
  // pagina si riapre (una volta); «password cambiata / profilo cancellato» = fuori davvero; guasto o niente rete = lo si
  // rimette per la prossima apertura e intanto si entra col profilo ricordato, come senza rete.
  var RISERVA_K = "sg-accesso-riserva", RIC_K = "sg-accesso-ricaricato", uscitaVoluta = false, inRiserva = false;
  var KEY_FB = CONFIG.apiKey;
  var DEFINITIVI = /TOKEN_EXPIRED|INVALID_REFRESH_TOKEN|USER_DISABLED|USER_NOT_FOUND|INVALID_GRANT_TYPE|MISSING_REFRESH_TOKEN|INVALID_ID_TOKEN|PROJECT_NUMBER_MISMATCH/;
  function riserva() { try { var r = JSON.parse(localStorage.getItem(RISERVA_K) || "null"); return r && r.uid && r.stsTokenManager && r.stsTokenManager.refreshToken ? r : null; } catch (e) { return null; } }
  function togliRiserva() { try { localStorage.removeItem(RISERVA_K); } catch (e) {} }
  function salvaRiserva(u) {
    try { var j = u.toJSON ? u.toJSON() : null; if (j && j.uid && j.stsTokenManager && j.stsTokenManager.refreshToken) localStorage.setItem(RISERVA_K, JSON.stringify(j)); } catch (e) {}
  }
  function fuoriDavvero() { togliRiserva(); profilo = null; pronto = true; notifica(); }
  function entraDiRiserva() { inRiserva = true; pronto = true; notifica(); }
  function recupera(giaDentro) {   // giaDentro = l'app era già partita (Firebase ci butta fuori a partita in corso): niente ricarica
    var r = riserva(), st = r.stsTokenManager, fermo = null;
    var ctrl = window.AbortController ? new AbortController() : null;
    var tempo = setTimeout(function () { if (ctrl) ctrl.abort(); }, 6000);
    fetch("https://securetoken.googleapis.com/v1/token?key=" + KEY_FB, {
      method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, signal: ctrl ? ctrl.signal : undefined,
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(st.refreshToken)
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (j) { return { ok: res.ok, stato: res.status, j: j }; });
    }).then(function (x) {
      clearTimeout(tempo);
      var msg = (x.j && x.j.error && (x.j.error.message || x.j.error.status)) || "";
      if (!x.ok && x.stato >= 400 && x.stato < 500 && x.stato !== 429 && DEFINITIVI.test(String(msg))) return fuoriDavvero();   // l'accesso non vale più
      if (!x.ok) fermo = true;   // guasto di Google: si rimette la copia e si entra come senza rete
      else if (x.j) { st.accessToken = x.j.id_token || x.j.access_token || st.accessToken; st.refreshToken = x.j.refresh_token || st.refreshToken; st.expirationTime = Date.now() + (+x.j.expires_in || 3600) * 1000; }
      rimetti(r, !fermo && !giaDentro);
    }, function () { clearTimeout(tempo); rimetti(r, false); });   // niente rete (o troppo lenta)
  }
  // rimette la copia dove la cerca Firebase. riapri = l'accesso è buono: la pagina si riapre (mai due volte in un minuto)
  function rimetti(r, riapri) {
    r.apiKey = KEY_FB; r.appName = "[DEFAULT]";
    try { localStorage.setItem(RISERVA_K, JSON.stringify(r)); } catch (e) {}
    var scrivi = window.SGTrasloco && SGTrasloco.scriviAccesso ? SGTrasloco.scriviAccesso(r) : Promise.reject(new Error("no"));
    scrivi.then(function () {
      var prima = 0; try { prima = +sessionStorage.getItem(RIC_K) || 0; } catch (e) {}
      if (riapri && Date.now() - prima > 60000) {
        try { sessionStorage.setItem(RIC_K, String(Date.now())); } catch (e) {}
        if (+(sessionStorage.getItem(RIC_K) || 0) > 0) return location.reload();
      }
      entraDiRiserva();
    }, function () { entraDiRiserva(); });
  }
  function caricaProfilo(uid) {
    db.collection("profili").doc(uid).get().then(function (doc) {
      profilo = conGettone(doc.exists ? doc.data() : null);
      if (profilo) togliOspite();   // 👤 (con un profilo vero l'ospite non serve più)
      unisciMonete();
      pronto = true; notifica();
      if (profilo && alboInAttesa()) entraAlbo();   // 🏅 (un record fatto da ospite che non era ancora arrivato in classifica)
    }).catch(function () { pronto = true; notifica(); });
  }
  // una volta per profilo: le fiches del Black Jack si sommano alle Speed Coins
  // e chi in tutto ha meno di 1.000 monete sale a 1.000
  function unisciMonete() {
    if (!profilo || profilo.moneteUnite || !utente) return;
    var f = (profilo.fiches && profilo.fiches.blackjack) || 0;
    var tot = Math.max(MONETE_START, (profilo.coins || 0) + f);
    profilo.coins = tot; profilo.moneteUnite = true;
    if (profilo.fiches) delete profilo.fiches.blackjack;
    var patch = { coins: tot, moneteUnite: true };
    patch["fiches.blackjack"] = firebase.firestore.FieldValue.delete();
    db.collection("profili").doc(utente.uid).update(patch).catch(function () {});
  }
  function monete() { return (profilo && profilo.coins) || 0; }
  function progressione() {
    var p = profilo || ospite() || {};   // (👤 l'ospite: dal telefono)
    return { level: p.level || 1, xp: p.xp || 0, coins: p.coins || 0, prestige: p.prestige || 0, xpTot: p.xpTot || 0, xpGiorno: p.xpGiorno || "" };
  }
  // aggiunge (o toglie) monete: in cloud con "increment", così non si perde niente
  function cambiaMonete(delta) {
    delta = Math.round(delta || 0);
    if (!auth || !utente || !profilo || !delta) return Promise.resolve(monete());
    profilo.coins = monete() + delta;
    notifica();
    return db.collection("profili").doc(utente.uid).update({ coins: firebase.firestore.FieldValue.increment(delta) })
      .catch(function () {}).then(function () { return monete(); });
  }

  window.SGNube = {
    disponibile: function () { return !!auth; },
    pronto: function () { return pronto; },
    utente: function () { return utente; },
    profilo: function () { return profilo; },
    moneteStart: MONETE_START,
    messaggioErrore: messaggioErrore,
    // chiamato quando lo stato e' pronto e ad ogni cambio (login/logout/dati)
    onCambio: function (cb) { ascolta.push(cb); if (pronto) cb(profilo); },
    // "Riprova" (il profilo non era arrivato per la rete): lo rilegge, e pronto() torna vero quando risponde
    riprova: function () { if (auth && utente && !profilo) { pronto = false; caricaProfilo(utente.uid); } },

    crea: function (nome, pwd, emoji) {
      if (!auth) return Promise.reject(new Error("offline"));
      var osp = ospite();   // 👤 (preso PRIMA: appena nasce l'utente l'ospite non si vede più)
      return auth.createUserWithEmailAndPassword(emailDa(nome), pwd).then(function (cred) {
        var p = {
          uid: cred.user.uid, nome: String(nome).trim().slice(0, 20), emoji: emoji || "🙂",
          stat: {}, creato: Date.now(),
          level: 1, xp: 0, coins: MONETE_START, prestige: 0,   // livello, XP, Speed Coins e Prestigio (regole in livelli.js)
          moneteUnite: true   // una moneta sola: niente fiches a parte
        };
        var ref = db.collection("profili").doc(cred.user.uid), pO = conOspite(p, osp);
        // 👤 con quello che l'ospite ha guadagnato; se Firebase lo rifiutasse, il profilo nasce lo stesso (come prima)
        return ref.set(pO).then(function () { return pO; }, function (e) { if (pO === p) throw e; return ref.set(p).then(function () { return p; }); })
          .then(function (fatto) { if (osp) togliOspite(); profilo = conGettone(fatto); notifica(); if (osp && (fatto.allenatori || fatto.targhe)) try { SGAllenatori.entra(); } catch (e) {} if (osp && osp.albo) entraAlbo(osp.albo); return fatto; });   // (🏆 entra: coi suoi punti nella classifica di tutti)
      });
    },
    // 👤 l'ospite (vedi sopra): ospite() = { id, nome, … } o null; diventaOspite(nome) lo crea (o gli cambia il nome); lasciaOspite() lo cancella
    ospite: ospite,
    diventaOspite: function (nome) {
      var o = ospite() || { id: idOspite(), nato: Date.now(), level: 1, xp: 0, coins: MONETE_START, prestige: 0, xpTot: 0, giocato: {} };
      o.nome = String(nome || "").replace(/\s+/g, " ").trim().slice(0, 16);
      salvaOspite(o); return o;
    },
    lasciaOspite: togliOspite,
    alboOspite: function (gioco, dati) {   // 🏅 un record dell'ospite: { S, W } (solo quelli nuovi; gli altri restano)
      var o = ospite(); if (!o || !dati) return false;
      o.albo = o.albo || {}; var a = o.albo[gioco] = o.albo[gioco] || {}; ["S", "W"].forEach(function (z) { if (dati[z]) a[z] = dati[z]; });
      salvaOspite(o); return true;
    },
    entraAlbo: entraAlbo,
    haSessione: function () { return !!riserva(); },   // (questo telefono è mai entrato con un profilo e non è uscito? Subito, senza aspettare Firebase)
    accedi: function (nome, pwd) {
      if (!auth) return Promise.reject(new Error("offline"));
      return auth.signInWithEmailAndPassword(emailDa(nome), pwd);
    },
    // 🔒 (7 dic 2026, ingresso facile) cambia la password: Firebase vuole un accesso fresco, quindi prima la vecchia
    // (per chi è entrato senza password è quella lunga messa dall'app, che il telefono conosce). → Promise
    cambiaPassword: function (vecchia, nuova) {
      if (!auth || !utente) return Promise.reject(new Error("offline"));
      var u = auth.currentUser || utente;
      var cred = firebase.auth.EmailAuthProvider.credential(u.email || emailDa(profilo && profilo.nome), String(vecchia || ""));
      return u.reauthenticateWithCredential(cred).then(function () { return u.updatePassword(String(nuova || "")); }).then(function () { salvaRiserva(u); });   // (la copia di riserva col token nuovo)
    },
    esci: function () { uscitaVoluta = true; togliRiserva(); return auth ? auth.signOut() : Promise.resolve(); },
    inRiserva: function () { return inRiserva && !utente; },   // 🔑 fuori per un guasto di Google: si gioca col profilo ricordato (alla prossima apertura si rientra)
    // 🗑️ (26 nov 2026) cancella il profilo per sempre (diritto alla cancellazione, vedi privacy.html).
    // Per sicurezza Firebase vuole un accesso fresco: si chiede la password e si rientra (reauthenticate), poi
    // 1) le richieste di amicizia mandate e ricevute, 2) la scheda pubblica, 3) il profilo, 4) l'account.
    // Se il profilo non si cancella si ferma lì (l'account resta, così si può riprovare). → Promise
    cancella: function (pwd) {
      if (!auth || !utente) return Promise.reject(new Error("offline"));
      var u = auth.currentUser || utente, uid = u.uid, R = db.collection("richieste");
      var email = u.email || emailDa(profilo && profilo.nome);
      var cred = firebase.auth.EmailAuthProvider.credential(email, String(pwd || ""));
      function via(q) { return Promise.all(q.docs.map(function (d) { return d.ref.delete().catch(function () {}); })); }
      return u.reauthenticateWithCredential(cred).then(function () {
        return Promise.all([R.where("a", "==", uid).get().then(via), R.where("da", "==", uid).get().then(via)]).catch(function () {});
      }).then(function () {
        // la scheda pubblica (nome, gettone, trofei): se le regole non lasciassero cancellare, la si svuota
        return db.collection("pubblici").doc(uid).delete().catch(function () {
          return db.collection("pubblici").doc(uid).set({ cancellato: true }).catch(function () {});
        });
      }).then(function () {
        return db.collection("profili").doc(uid).delete().catch(function (e) { ultimaScheda = null; throw e; });   // (resta: la scheda si ripubblica)
      }).then(function () {
        profilo = null; ultimaScheda = null;
        uscitaVoluta = true; togliRiserva();
        return u.delete();
      });
    },

    // ---- il portafoglio: Speed Coins (al Casinò si vedono come fiches) ----
    monete: monete,                 // solo da leggere/mostrare
    cambiaMonete: cambiaMonete,     // + o − (premi, negozio…)
    // i giochi del Casinò: fiches() all'inizio della partita (il saldo da cui partono),
    // salvaFiches(gioco, n) col loro saldo nuovo: si salva solo la differenza
    fiches: function (gioco) {
      if (!profilo) return null;
      visto = monete(); return visto;
    },
    salvaFiches: function (gioco, n) {
      if (!auth || !utente || !profilo || n == null) return Promise.resolve();
      var d = n - (visto == null ? monete() : visto); visto = n;
      return cambiaMonete(d);
    },

    // ---- omino personalizzato (stile Mii) ----
    // omini = i due avatar della persona, n = quale usa nei giochi (omino = quello in uso)
    salvaOmino: function (cfg, omini, n) {
      if (!auth || !utente || !profilo) return Promise.resolve();
      var patch = { omino: cfg };
      if (omini) { patch.omini = omini; patch.ominoN = n || 0; }
      for (var k in patch) profilo[k] = patch[k];
      notifica();
      var doc = db.collection("profili").doc(utente.uid);
      // in due passi: l'avatar in uso si salva comunque anche se il secondo pezzo non passasse
      return doc.update({ omino: cfg }).then(function () { if (omini) return doc.update({ omini: omini, ominoN: n || 0 }); }).catch(function () {});
    },

    // ---- 😀 il gettone (emoji + 3 colori in ordine): nel profilo e nella scheda pubblica (gli amici lo vedono uguale) ----
    salvaGettone: function (g) {
      if (!auth || !utente || !profilo || !window.SGGettone) return Promise.resolve();
      g = SGGettone.norm(g); if (!g) return Promise.resolve();
      delete g.k; delete g.r;
      profilo.gettone = g; if (gtAcceso()) profilo.omino = g;
      notifica();
      var pr = db.collection("profili").doc(utente.uid).update({ gettone: g }).catch(function () {});
      db.collection("pubblici").doc(utente.uid).set({ gettone: g }, { merge: true }).catch(function () {});
      return pr;
    },

    // ---- livello, XP, Speed Coins e Prestigio (i profili di prima partono da livello 1 e 0 XP) ----
    progressione: progressione,
    // aggiunge gli XP al profilo e salva tutto in un colpo; ritorna { stato, eventi } (livelli saliti, prestigio)
    aggiungiXp: function (punti, giorno) {
      var osp = !profilo && ospite();
      if (osp && window.SGLivelli && punti > 0) {   // 👤 l'ospite: sul telefono (passa nel profilo quando lo salva)
        var ro = window.SGLivelli.aggiungi(progressione(), punti), so = ro.stato;
        osp.level = so.level; osp.xp = so.xp; osp.coins = so.coins; osp.prestige = so.prestige; osp.xpTot = (+osp.xpTot || 0) + Math.round(punti);
        if (giorno) osp.xpGiorno = giorno;
        salvaOspite(osp); return ro;
      }
      if (!auth || !utente || !profilo || !window.SGLivelli || !(punti > 0)) return null;
      var r = window.SGLivelli.aggiungi(progressione(), punti), s = r.stato, n = Math.round(punti);
      var piuMonete = s.coins - monete();   // i premi dei livelli: aggiunti, mai riscritti (il Casinò può averle cambiate intanto)
      var patch = { level: s.level, xp: s.xp, prestige: s.prestige, xpTot: firebase.firestore.FieldValue.increment(n) };
      if (piuMonete) patch.coins = firebase.firestore.FieldValue.increment(piuMonete);
      if (giorno) patch.xpGiorno = giorno;
      profilo.level = s.level; profilo.xp = s.xp; profilo.coins = s.coins; profilo.prestige = s.prestige;
      profilo.xpTot = (profilo.xpTot || 0) + n; if (giorno) profilo.xpGiorno = giorno;
      db.collection("profili").doc(utente.uid).update(patch).catch(function () {});
      notifica();
      return r;
    },

    // i premi dei trofei: XP e monete in un colpo, e il segno "già premiato" (premiTrofei.<chiave>) per non darli due volte
    premiaTrofei: function (chiavi, punti, piuMonete) {
      if (!auth || !utente || !profilo || !window.SGLivelli || !chiavi || !chiavi.length) return null;
      var FV = firebase.firestore.FieldValue, n = Math.round(punti || 0);
      var r = window.SGLivelli.aggiungi(progressione(), n), s = r.stato;
      var delta = (s.coins - monete()) + Math.round(piuMonete || 0);   // i premi dei livelli + le monete dei trofei
      var patch = { level: s.level, xp: s.xp, prestige: s.prestige };
      if (n) patch.xpTot = FV.increment(n);
      if (delta) patch.coins = FV.increment(delta);
      profilo.premiTrofei = profilo.premiTrofei || {};
      chiavi.forEach(function (k) { patch["premiTrofei." + k] = true; profilo.premiTrofei[k] = true; });
      profilo.coins = monete() + delta; profilo.level = s.level; profilo.xp = s.xp; profilo.prestige = s.prestige; profilo.xpTot = (profilo.xpTot || 0) + n;
      db.collection("profili").doc(utente.uid).update(patch).catch(function () {});
      notifica();
      return r;
    },

    // ---- liste personali (es. le parole di Parola d'ordine): un campo del profilo, salvato così com'è ----
    lista: function (nome) { return (profilo && profilo.liste && profilo.liste[nome]) || []; },
    // ---- 🔥 i giorni di fila in cui entri nell'app col profilo (il giorno cambia a mezzanotte, come la ruota).
    //      Premi: 7 giorni 500, 30 giorni 2.000, ogni 100 giorni 5.000 Speed Coins. Saltando un giorno si riparte da 1.
    //      segnaGiorno() conta oggi (una volta sola) e dice { n, premio, max } oppure null se oggi era già contato ----
    premioGiorni: function (n) { return n === 7 ? 500 : n === 30 ? 2000 : (n > 0 && n % 100 === 0) ? 5000 : 0; },
    segnaGiorno: function () {
      if (!auth || !utente || !profilo) return null;
      var oggi = giornoDi(Date.now()); if (profilo.giornoUltimo === oggi) return null;
      var d = new Date(); d.setDate(d.getDate() - 1);
      var n = profilo.giornoUltimo === giornoDi(d.getTime()) ? (profilo.giorniFila || 0) + 1 : 1, premio = SGNube.premioGiorni(n);
      var patch = { giornoUltimo: oggi, giorniFila: n };
      profilo.giornoUltimo = oggi; profilo.giorniFila = n;
      if (n > (profilo.giorniFilaMax || 0)) { patch.giorniFilaMax = n; profilo.giorniFilaMax = n; }
      if (premio) { patch.coins = firebase.firestore.FieldValue.increment(premio); profilo.coins = monete() + premio; if (visto != null) visto += premio; }
      db.collection("profili").doc(utente.uid).update(patch).catch(function () {});
      return { n: n, premio: premio, max: profilo.giorniFilaMax || n };
    },
    // ---- le statistiche di ogni gioco (le scrive core.js a fine partita, per tutti i giochi):
    //      giocato.<gioco> = { p: partite, v: vinte, s: perse, t: secondi giocati, serie, serieMax, u: l'ultima volta }
    //      esito: "vinta", "persa" oppure null (partita sullo stesso telefono senza il tuo nome in classifica) ----
    giocato: function () { var p = profilo || ospite(); return (p && p.giocato) || {}; },
    contaPartita: function (gioco, esito, secondi, punti) {   // punti: il tuo punteggio (per il record), se il gioco lo dà
      var osp = !profilo && gioco && ospite();   // 👤 l'ospite: le statistiche sul telefono (passano nel profilo quando lo salva)
      if (!osp && (!auth || !utente || !profilo || !gioco)) return;
      var P = osp || profilo, FV = osp ? null : firebase.firestore.FieldValue, b = "giocato." + gioco + ".", patch = {}, sec = Math.max(0, Math.min(7200, Math.round(secondi || 0)));
      function piu(k, n) { if (!n) return; if (FV) patch[b + k] = FV.increment(n); setNested(P, b + k, (getNested(P, b + k) || 0) + n); }
      function metti(k, v) { patch[b + k] = v; setNested(P, b + k, v); }
      piu("p", 1); piu("t", sec);
      if (esito === "vinta") { piu("v", 1); var serie = (getNested(P, b + "serie") || 0) + 1; metti("serie", serie); if (serie > (getNested(P, b + "serieMax") || 0)) metti("serieMax", serie); }
      if (esito === "persa") { piu("s", 1); metti("serie", 0); }
      if (typeof punti === "number" && isFinite(punti) && punti > 0 && punti > (getNested(P, b + "rec") || 0)) metti("rec", Math.round(punti));   // il record del punteggio
      metti("u", Date.now());
      if (osp) return salvaOspite(osp);
      db.collection("profili").doc(utente.uid).update(patch).catch(function () {});
    },
    // ---- la casa da arredare (js/casa.js): sta tutta in un campo del profilo, così non si perde cambiando telefono ----
    casa: function () { return (profilo && profilo.casa) || null; },
    salvaCasa: function (dati) {
      if (!auth || !utente || !profilo || !dati) return Promise.resolve();
      profilo.casa = dati;
      return db.collection("profili").doc(utente.uid).update({ casa: dati }).catch(function () {});
    },
    // la casa che vedono gli amici (solo le stanze): sta nella scheda pubblica, che leggono tutti
    salvaVetrinaCasa: function (v) {
      if (!auth || !utente || !profilo || !v) return Promise.resolve();
      return db.collection("pubblici").doc(utente.uid).set({ casa: v }, { merge: true }).catch(function () {});
    },
    casaDi: function (uid) {
      if (!auth || !utente) return Promise.reject(new Error("offline"));
      return db.collection("pubblici").doc(uid).get().then(function (d) { return d.exists ? (d.data().casa || null) : null; });
    },
    // ---- la pesca (js/pesca.js): album, cesto ed esche in un campo del profilo ----
    pesca: function () { return (profilo && profilo.pesca) || null; },
    salvaPesca: function (dati) {
      if (!auth || !utente || !profilo || !dati) return Promise.resolve();
      profilo.pesca = dati;
      return db.collection("profili").doc(utente.uid).update({ pesca: dati }).catch(function () {});
    },
    // ---- il giardino (js/giardino.js): piante, orto, decorazioni e cesto in un campo del profilo ----
    giardino: function () { return (profilo && profilo.giardino) || null; },
    salvaGiardino: function (dati) {
      if (!auth || !utente || !profilo || !dati) return Promise.resolve();
      profilo.giardino = dati;
      return db.collection("profili").doc(utente.uid).update({ giardino: dati }).catch(function () {});
    },
    // ---- gli scavi (js/scavi.js): museo, zaino, colpi e il campo del giorno in un campo del profilo ----
    scavi: function () { return (profilo && profilo.scavi) || null; },
    salvaScavi: function (dati) {
      if (!auth || !utente || !profilo || !dati) return Promise.resolve();
      profilo.scavi = dati;
      return db.collection("profili").doc(utente.uid).update({ scavi: dati }).catch(function () {});
    },
    // 🏆 (19 dic 2026) la Classifica degli allenatori (js/cuore/allenatori.js): allenatori.<gioco> = { m, p, n, s, u: [testi], x }
    salvaAllenatori: function (gioco, dati) {
      var osp = !profilo && ospite();   // 👤 l'ospite: i punti sul telefono (passano nel profilo quando lo salva)
      if (osp) { osp.allenatori = osp.allenatori || {}; osp.allenatori[gioco] = dati; salvaOspite(osp); return Promise.resolve(); }
      if (!auth || !utente || !profilo) return Promise.resolve();
      profilo.allenatori = profilo.allenatori || {}; profilo.allenatori[gioco] = dati;
      var patch = {}; patch["allenatori." + gioco] = dati;
      return db.collection("profili").doc(utente.uid).update(patch).catch(function () {});
    },
    // 🏛️ (2 gen 2027) le targhe dei mesi chiusi (js/cuore/bacheca.js): targhe.<gioco> = una lista di testi corti
    salvaTarghe: function (gioco, lista) {
      var osp = !profilo && ospite();
      if (osp) { osp.targhe = osp.targhe || {}; osp.targhe[gioco] = lista; salvaOspite(osp); return Promise.resolve(); }
      if (!auth || !utente || !profilo) return Promise.resolve();
      profilo.targhe = profilo.targhe || {}; profilo.targhe[gioco] = lista;
      var patch = {}; patch["targhe." + gioco] = lista;
      return db.collection("profili").doc(utente.uid).update(patch).catch(function () {});
    },
    salvaLista: function (nome, lista) {
      if (!auth || !utente || !profilo) return Promise.resolve();
      profilo.liste = profilo.liste || {}; profilo.liste[nome] = lista;
      var patch = {}; patch["liste." + nome] = lista;
      return db.collection("profili").doc(utente.uid).update(patch).catch(function () {});
    },

    // ---- il regalo del giorno: 1.000 monete, una volta al giorno (torna a mezzanotte) ----
    bonusImporto: BONUS,
    puoRitirareBonus: regaloPronto,
    prossimoBonusMs: function () { return regaloPronto() ? 0 : finoAMezzanotte(); },
    ritiraBonus: function () {
      if (!auth || !utente || !profilo) return Promise.reject(new Error("offline"));
      if (!regaloPronto()) return Promise.reject(new Error("presto"));
      // in monete; se un gioco del Casinò è aperto, aggiunge anche lui il regalo al suo saldo
      var nuovo = monete() + BONUS;
      profilo.coins = nuovo; profilo.bonusUltimo = Date.now();
      if (visto != null) visto += BONUS;
      var patch = { bonusUltimo: profilo.bonusUltimo, coins: firebase.firestore.FieldValue.increment(BONUS) };
      // conta i bonus ritirati (serve per i trofei) e aggiorna il record fiches
      patch["stat.blackjack.bonusRitirati"] = firebase.firestore.FieldValue.increment(1);
      setNested(profilo, "stat.blackjack.bonusRitirati", (getNested(profilo, "stat.blackjack.bonusRitirati") || 0) + 1);
      if (nuovo > (getNested(profilo, "stat.blackjack.recordFiches") || 0)) { patch["stat.blackjack.recordFiches"] = nuovo; setNested(profilo, "stat.blackjack.recordFiches", nuovo); }
      return db.collection("profili").doc(utente.uid).update(patch).then(function () { notifica(); return nuovo; });
    },
    // ---- la ruota del giorno (al posto del regalo fisso): un giro al giorno, torna a mezzanotte.
    //      12 spicchi uguali, ognuno esce 1 volta su 12: in media circa 900 monete e 375 XP al giorno ----
    ruota: RUOTA,
    // sceglie lo spicchio e lo salva SUBITO (prima che la ruota finisca di girare: chiudere l'app non fa rigirare)
    // ritorna { i, premio, coins, eventi } oppure null
    giraRuota: function () {
      if (!auth || !utente || !profilo || !regaloPronto()) return null;
      var FV = firebase.firestore.FieldValue, i = Math.floor(Math.random() * RUOTA.length), pr = RUOTA[i];
      var patch = { bonusUltimo: Date.now() }, eventi = [], delta = 0;
      if (pr.xp && window.SGLivelli) {
        var r = window.SGLivelli.aggiungi(progressione(), pr.xp), s = r.stato;
        delta = s.coins - monete(); eventi = r.eventi;   // i premi dei livelli saliti
        patch.level = s.level; patch.xp = s.xp; patch.prestige = s.prestige; patch.xpTot = FV.increment(pr.xp);
        profilo.level = s.level; profilo.xp = s.xp; profilo.prestige = s.prestige; profilo.xpTot = (profilo.xpTot || 0) + pr.xp;
      } else delta = pr.monete || 0;
      var nuovo = monete() + delta;
      profilo.coins = nuovo; profilo.bonusUltimo = patch.bonusUltimo;
      if (delta) { patch.coins = FV.increment(delta); if (visto != null) visto += delta; }   // un gioco del Casinò aperto lo aggiunge al suo saldo
      // conta i giri (servono ai trofei del regalo del giorno) e aggiorna il record di monete
      patch["stat.blackjack.bonusRitirati"] = FV.increment(1);
      setNested(profilo, "stat.blackjack.bonusRitirati", (getNested(profilo, "stat.blackjack.bonusRitirati") || 0) + 1);
      if (nuovo > (getNested(profilo, "stat.blackjack.recordFiches") || 0)) { patch["stat.blackjack.recordFiches"] = nuovo; setNested(profilo, "stat.blackjack.recordFiches", nuovo); }
      db.collection("profili").doc(utente.uid).update(patch).catch(function () {});
      // avvisa() quando la ruota si ferma: così i trofei che scattano non escono mentre gira
      return { i: i, premio: pr, coins: nuovo, eventi: eventi, avvisa: notifica };
    },
    // ---- amici e classifica trofei ----
    // Ognuno pubblica una "scheda" leggibile da tutti (nome, avatar, quanti trofei)
    // nella raccolta "pubblici"; i dati veri restano privati in "profili".
    // Gli amici sono una lista di uid nel proprio profilo (aggiunti col nome).
    chiaveNome: function (nome) { return emailDa(nome).replace("@sg.local", ""); },
    pubblica: function (dati) {
      if (!auth || !utente || !profilo) return Promise.resolve();
      var sch = { uid: utente.uid, nome: profilo.nome, chiave: SGNube.chiaveNome(profilo.nome), omino: ("ominoAvatar" in profilo ? profilo.ominoAvatar : profilo.omino) || null, emoji: profilo.emoji || "🙂",
        livello: profilo.level || 1, prestigio: profilo.prestige || 0 };   // il livello lo vedono anche gli amici
      for (var k in dati) sch[k] = dati[k];
      if (profilo.commessa) sch.commessa = profilo.commessa;
      if (profilo.gettone) sch.gettone = profilo.gettone;   // (solo il proprietario: la commessa del negozio)
      var firma = JSON.stringify(sch);
      if (firma === ultimaScheda) return Promise.resolve();   // niente di nuovo: non riscrive
      // (20 dic 2026) anche riaprendo l'app: la stessa scheda già scritta nelle ultime 24 ore non si riscrive (un salvataggio in meno a
      // ogni apertura; «agg» serve solo a nascondere dalla classifica chi manca da 60 giorni)
      var K_SCH = "sg-scheda-scritta", uidS = utente.uid;
      if (ultimaScheda === null) try {
        var g = JSON.parse(localStorage.getItem(K_SCH) || "null");
        if (g && g.u === uidS && g.f === firma && Date.now() - g.t < 864e5) { ultimaScheda = firma; return Promise.resolve(); }
      } catch (e) {}
      ultimaScheda = firma;
      sch.agg = Date.now();
      return db.collection("pubblici").doc(uidS).set(sch, { mergeFields: Object.keys(sch) }).then(function () {
        try { localStorage.setItem(K_SCH, JSON.stringify({ u: uidS, f: firma, t: sch.agg })); } catch (e) {}
      }, function () { ultimaScheda = null; try { localStorage.removeItem(K_SCH); } catch (e) {} });   // riscrive solo i suoi campi: la casa per gli amici resta
    },
    // la commessa del negozio: il proprietario la salva nel suo profilo e nella sua scheda pubblica, tutti la leggono da lì
    salvaCommessa: function (cfg) {
      if (!auth || !utente || !profilo) return Promise.resolve();
      profilo.commessa = cfg; ultimaScheda = null;
      db.collection("profili").doc(utente.uid).update({ commessa: cfg }).catch(function () {});
      return db.collection("pubblici").doc(utente.uid).set({ commessa: cfg }, { merge: true }).catch(function () {});
    },
    commessa: function (nome) {
      if (!auth || !utente) return Promise.resolve(null);
      return SGNube.cercaNome(nome).then(function (sch) { return (sch && sch.commessa) || null; });
    },
    amici: function () { return (profilo && profilo.amici) || []; },
    // cerca un giocatore col nome esatto (maiuscole e spazi non contano)
    // 👤 (22 dic 2026) chi NON ha fatto l'accesso (l'ospite) legge una scheda pubblica solo così, per uid: una lettura, niente scritture.
    //   Serve la regola di Firestore che lascia leggere a tutti quelle due schede (il proprietario e chi fa le facce): senza, è rifiutata
    //   e il chiamante resta com'era. conAccesso(): c'è un utente di Firebase (un profilo vero)?
    conAccesso: function () { return !!utente; },
    schedaUid: function (uid) {
      if (!db || !uid) return Promise.reject(new Error("offline"));
      return db.collection("pubblici").doc(uid).get().then(function (d) { var x = d.exists && d.data(); return x && !x.cancellato ? conGettone(x) : null; });
    },
    cercaNome: function (nome) {
      if (!auth || !utente) return Promise.reject(new Error("offline"));
      return db.collection("pubblici").where("chiave", "==", SGNube.chiaveNome(nome)).limit(1).get()
        .then(function (q) { var d = !q.empty && q.docs[0].data(); return d && !d.cancellato ? conGettone(d) : null; });
    },
    // (27 dic 2026) quali di questi nomi (chiavi) sono già di un profilo: solo letture, 30 nomi per ricerca (js/cuore/personaggi.js)
    schedePerNomi: function (chiavi) {
      if (!auth || !utente) return Promise.reject(new Error("offline"));
      var gruppi = []; for (var i = 0; i < (chiavi || []).length; i += 30) gruppi.push(chiavi.slice(i, i + 30));
      return Promise.all(gruppi.map(function (g) { return db.collection("pubblici").where("chiave", "in", g).get(); })).then(function (l) {
        var out = []; l.forEach(function (s) { s.docs.forEach(function (d) { var x = d.data(); if (!x.cancellato) out.push({ nome: x.nome, chiave: x.chiave }); }); }); return out;
      });
    },
    // aggiunge/toglie un uid dalla MIA lista amici (solo il mio profilo)
    mettiAmico: function (uid) {
      if (!auth || !utente || !profilo) return Promise.reject(new Error("offline"));
      var l = profilo.amici || []; if (l.indexOf(uid) < 0) l.push(uid);
      profilo.amici = l;
      return db.collection("profili").doc(utente.uid).update({ amici: firebase.firestore.FieldValue.arrayUnion(uid) });
    },
    levaAmico: function (uid) {
      if (!auth || !utente || !profilo) return Promise.reject(new Error("offline"));
      profilo.amici = (profilo.amici || []).filter(function (x) { return x !== uid; });
      return db.collection("profili").doc(utente.uid).update({ amici: firebase.firestore.FieldValue.arrayRemove(uid) });
    },
    // le schede pubbliche di una lista di uid (chi non si trova viene saltato)
    schede: function (uids) {
      if (!auth || !utente) return Promise.reject(new Error("offline"));
      return Promise.all((uids || []).map(function (u) {
        return db.collection("pubblici").doc(u).get().then(function (d) { return d.exists && !d.data().cancellato ? conGettone(d.data()) : null; });
      })).then(function (l) { return l.filter(Boolean); });
    },
    // classifica di TUTTI: chi ha più trofei (i primi n)
    // 🕰️ (27 nov 2026) solo chi ha aperto l'app col profilo negli ultimi 60 giorni (SGNube.attivo): si leggono
    // pagine da 150 schede (in ordine di trofei) finché i posti visibili sono n, al massimo 6 pagine (900 letture);
    // per un minuto si tiene quella letta (cambiare scheda o chiedere l'amicizia non la rilegge)
    classificaGenerale: function (n) {
      if (!auth || !utente) return Promise.reject(new Error("offline"));
      n = n || 100;
      if (cacheClass && cacheClass.n === n && Date.now() - cacheClass.t < TIENI_CLASS) return Promise.resolve(cacheClass.l.slice());
      var ora = Date.now(), tenuti = [], PAG = Math.max(n + 50, 150), giri = 0;
      function pagina(dopo) {
        var q = db.collection("pubblici").orderBy("trofei", "desc");
        if (dopo) q = q.startAfter(dopo);
        return q.limit(PAG).get().then(function (s) {
          s.docs.forEach(function (d) { var x = d.data(); if (tenuti.length < n && SGNube.attivo(x, ora)) tenuti.push(conGettone(x)); });
          if (tenuti.length >= n || s.docs.length < PAG || ++giri >= 6) { cacheClass = { n: n, t: Date.now(), l: tenuti }; return tenuti.slice(); }
          return pagina(s.docs[s.docs.length - 1]);
        });
      }
      return pagina(null);
    },
    // 🏅 (12 dic 2026) GLI ALBI D'ORO DEI GIOCHI (il primo: i record della Mini Asta, js/games/asta.js). Stanno nella MIA scheda pubblica
    // (la leggono tutti, la scrive solo il suo padrone: le regole di Firebase di sempre), in campi col nome del gioco; la classifica è un
    // numero d'ordine (più alto = più su), così Firestore la mette in fila da solo, con l'indice di un campo solo (niente indici nuovi).
    // scriviScheda(campi): unisce i campi alla mia scheda; { __piu: n } = aggiungi n, { __ora: 1 } = l'ora del server (anche dentro una mappa)
    scriviScheda: function (campi) {
      if (!auth || !utente || !profilo) return Promise.reject(new Error("offline"));
      var FV = firebase.firestore.FieldValue; cacheCampo = {};   // (la classifica letta prima non vale più)
      function conv(v, giu) {
        if (v && typeof v === "object" && !Array.isArray(v)) {
          if (v.__piu != null) return FV.increment(v.__piu);
          if (v.__ora) return FV.serverTimestamp();
          if (giu) { var o = {}; Object.keys(v).forEach(function (k) { o[k] = conv(v[k], false); }); return o; }
        }
        return v;
      }
      var d = {}; Object.keys(campi || {}).forEach(function (k) { d[k] = conv(campi[k], true); });
      return db.collection("pubblici").doc(utente.uid).set(d, { merge: true });
    },
    // le schede coi numeri d'ordine più alti del campo, al massimo n. opz: min / max = solo i numeri tra questi due (compresi: così una
    // riga manomessa con un numero assurdo non sta in cima e non ruba posti), sopra = solo quelli più alti di questo, valido(scheda) = chi
    // conta davvero: se dopo il controllo ne restano meno di n si leggono i successivi (al massimo opz.pagine pagine, di partenza 4).
    // Le ore del server (dentro le mappe) tornano in millisecondi. Per un minuto si tiene quello letto (cambiare scelta non rilegge).
    classificaCampo: function (campo, n, opz) {
      if (!auth || !utente) return Promise.reject(new Error("offline"));
      opz = opz || {};
      var k = [campo, n, opz.min, opz.max, opz.sopra].join("|"), c = cacheCampo[k], valido = opz.valido || function () { return true; };
      function fuori(l) { var v = l.filter(function (x) { return valido(x); }); return v.slice(0, n); }
      if (c && Date.now() - c.t < TIENI_CLASS) return Promise.resolve(fuori(c.l));
      var base = db.collection("pubblici"), letti = [], giri = 0, max = opz.pagine || 4;
      if (opz.min != null) base = base.where(campo, ">=", opz.min);
      if (opz.sopra != null) base = base.where(campo, ">", opz.sopra);
      if (opz.max != null) base = base.where(campo, "<=", opz.max);
      base = base.orderBy(campo, "desc");
      function pagina(dopo) {
        var q = dopo ? base.startAfter(dopo) : base;
        return q.limit(n).get().then(function (s) {
          s.docs.forEach(function (d) {
            var x = d.data(); if (x.cancellato) return; if (!x.uid) x.uid = d.id;
            Object.keys(x).forEach(function (kk) { var m = x[kk]; if (m && typeof m === "object" && !Array.isArray(m)) Object.keys(m).forEach(function (j) { if (m[j] && typeof m[j].toMillis === "function") m[j] = m[j].toMillis(); }); });
            letti.push(conGettone(x));
          });
          if (fuori(letti).length >= n || s.docs.length < n || ++giri >= max) { cacheCampo[k] = { t: Date.now(), l: letti }; return fuori(letti); }
          return pagina(s.docs[s.docs.length - 1]);
        });
      }
      return pagina(null);
    },
    // l'ora vera (del sito, non del telefono): la data che il server mette nella risposta; si chiede una volta, poi si tiene lo scarto
    oraServer: function () {
      if (oraOff != null) return Promise.resolve(Date.now() + oraOff);
      if (oraP) return oraP;
      var t0 = Date.now();
      oraP = fetch("sw.js?ora=" + t0, { method: "HEAD", cache: "no-store" }).then(function (r) {
        var d = Date.parse(r.headers.get("Date") || ""), t1 = Date.now(); if (!(d > 0)) throw new Error("senza data");
        oraOff = d + 500 - (t0 + t1) / 2; return Date.now() + oraOff;   // (la data ha i secondi interi: +½ s in media)
      }).catch(function () { oraP = null; return null; });
      return oraP;
    },
    oraNota: function () { return oraOff != null ? Date.now() + oraOff : null; },
    // 🕰️ chi compare in classifica: la scheda pubblica si riscrive (campo agg, l'ora) ogni volta che si apre l'app col
    // profilo, quindi agg = l'ultima volta che c'è stato. Più di 60 giorni = nascosto (NON cancellato: amici, richieste
    // e ricerca per nome come prima; se torna, la sua scheda si riscrive e ricompare). Senza agg (non dovrebbe esserci:
    // c'è da quando c'è la classifica, 25 set 2026) conta il gettone: chi non ce l'ha non è più entrato dal 13 nov.
    attivo: function (d, ora) {
      if (!d || d.cancellato) return false;
      if (typeof d.agg === "number" && d.agg > 0) return (ora || Date.now()) - d.agg <= ASSENTE_MS;
      return !!d.gettone;
    },

    // ---- richieste di amicizia ----
    // Raccolta "richieste", un doc per coppia (id = mittente_destinatario):
    //   stato "attesa"    -> il destinatario la vede e accetta o rifiuta (rifiuta = cancella)
    //   stato "accettata" -> il destinatario ha già messo il mittente tra gli amici;
    //                        il mittente, alla prossima lettura, fa lo stesso e la cancella
    //   stato "rimosso"   -> chi ha tolto l'amicizia avvisa l'altro, che lo toglie a sua volta
    // Nessuno scrive mai nel profilo di un altro: ognuno aggiorna solo il suo.
    richieste: function () {
      if (!auth || !utente || !profilo) return Promise.reject(new Error("offline"));
      var me = utente.uid, R = db.collection("richieste"), lavori = [];
      return Promise.all([R.where("a", "==", me).get(), R.where("da", "==", me).get()]).then(function (qq) {
        var arrivate = [], inviate = [];
        qq[0].docs.forEach(function (d) {
          var r = d.data(); r.id = d.id;
          if (r.stato === "attesa") arrivate.push(r);
          else if (r.stato === "rimosso") { lavori.push(SGNube.levaAmico(r.da)); lavori.push(d.ref.delete()); }
        });
        qq[1].docs.forEach(function (d) {
          var r = d.data(); r.id = d.id;
          if (r.stato === "attesa") inviate.push(r);
          else if (r.stato === "accettata") { lavori.push(SGNube.mettiAmico(r.a)); lavori.push(d.ref.delete()); }
        });
        return Promise.all(lavori.map(function (p) { return p.catch(function () {}); })).then(function () {
          return { arrivate: arrivate, inviate: inviate };
        });
      });
    },
    // manda la richiesta a una scheda pubblica (se lui l'aveva già chiesta a me, la accetta)
    chiediAmicizia: function (sch) {
      if (!auth || !utente || !profilo) return Promise.reject(new Error("offline"));
      var me = utente.uid, R = db.collection("richieste");
      return R.where("a", "==", me).where("da", "==", sch.uid).get().then(function (q) {
        var sua = q.docs.filter(function (d) { return d.data().stato === "attesa"; })[0];
        if (sua) { var r = sua.data(); r.id = sua.id; return SGNube.accetta(r).then(function () { return "amici"; }); }
        return R.doc(me + "_" + sch.uid).set({
          da: me, a: sch.uid, daNome: profilo.nome, aNome: sch.nome || "",
          daOmino: profilo.omino || null, daEmoji: profilo.emoji || "🙂", stato: "attesa", t: Date.now()
        }).then(function () { return "inviata"; });
      });
    },
    accetta: function (r) {
      return SGNube.mettiAmico(r.da).then(function () {
        return db.collection("richieste").doc(r.id).update({ stato: "accettata" });
      });
    },
    rifiuta: function (r) { return db.collection("richieste").doc(r.id).delete(); },
    annulla: function (r) { return db.collection("richieste").doc(r.id).delete(); },
    // toglie l'amicizia da tutte e due le parti
    togliAmico: function (uid) {
      if (!auth || !utente || !profilo) return Promise.reject(new Error("offline"));
      var me = utente.uid;
      return SGNube.levaAmico(uid).then(function () {
        return db.collection("richieste").doc(me + "_" + uid).set({ da: me, a: uid, stato: "rimosso", t: Date.now() });
      });
    },

    // ---- 🔊 le voci d'ingresso della saletta (js/cuore/voci.js): voci = { scelta, mie: [nomi], reg: "la registrata, un testo solo", regK } ----
    scegliVoce: function (id) {
      if (!auth || !utente || !profilo) return Promise.resolve();
      setNested(profilo, "voci.scelta", id);
      return db.collection("profili").doc(utente.uid).update({ "voci.scelta": id }).catch(function () {});
    },
    // compra una voce ({ id, prezzo }) o conferma la registrata ({ reg, regK, prezzo }): dentro una transazione si guardano le monete vere sul
    // server; pagamento e voce si salvano insieme o niente. La stessa voce (o la stessa registrazione, regK) non si paga mai due volte.
    // Errori: «pochi» = le monete non bastano; altro = non salvata (niente rete)
    pagaVoce: function (o) {
      if (!auth || !utente || !profilo || !db.runTransaction || !(o.prezzo > 0)) return Promise.reject(new Error("profilo"));
      var ref = db.collection("profili").doc(utente.uid), FV = firebase.firestore.FieldValue, pagato = 0, vv = null;
      return db.runTransaction(function (tr) {
        return tr.get(ref).then(function (d) {
          var x = d.exists ? d.data() : {}, patch = {}; vv = x.voci || {}; pagato = 0;
          var mie = Array.isArray(vv.mie) ? vv.mie.slice() : [];
          if (!(o.reg ? vv.regK === o.regK : mie.indexOf(o.id) >= 0)) {
            if ((+x.coins || 0) < o.prezzo) throw new Error("pochi");
            pagato = o.prezzo; patch.coins = FV.increment(-o.prezzo);
            if (!o.reg) { mie.push(o.id); patch["voci.mie"] = mie; }
          }
          if (o.reg) { patch["voci.reg"] = o.reg; patch["voci.regK"] = o.regK; }
          patch["voci.scelta"] = o.reg ? "reg" : o.id;
          vv = { mie: mie, reg: o.reg || vv.reg, regK: o.reg ? o.regK : vv.regK, scelta: patch["voci.scelta"] };
          tr.update(ref, patch);
        });
      }).then(function () { profilo.voci = vv; profilo.coins = monete() - pagato; notifica(); return { pagato: pagato }; });
    },

    // legge le statistiche di un gioco, es. statGioco("blackjack")
    statGioco: function (gioco) { return (profilo && profilo.stat && profilo.stat[gioco]) || {}; },
    // salva in un colpo: saldo del Casinò (fiches = monete) + contatori (incrementi) + record (max) + valori da impostare
    //   incrs / recs / sets = liste di coppie [chiave, valore]
    //   (sets serve per cose che possono anche scendere, es. la serie di risposte giuste in corso)
    // 🔐 (28 nov 2026, i pacchetti dell'album) una scrittura SICURA sulle statistiche di un gioco: dentro una transazione legge il profilo
    // vero dal server, fn(stat del gioco) decide e torna { set: [[campo, valore], …] } (o null = niente); due telefoni con lo stesso
    // profilo non possono contare due volte. Senza rete la transazione non riesce e non scrive niente (la promessa fallisce).
    transazioneStat: function (gioco, fn) {
      if (!auth || !utente || !profilo || !db.runTransaction) return Promise.reject(new Error("profilo"));
      var ref = db.collection("profili").doc(utente.uid), esito = null;
      return db.runTransaction(function (tr) {
        return tr.get(ref).then(function (d) {
          var st = ((d.exists ? d.data() : {}).stat || {})[gioco] || {};
          esito = fn(JSON.parse(JSON.stringify(st))); if (!esito || !esito.set || !esito.set.length) return;
          var patch = {}; esito.set.forEach(function (kv) { patch["stat." + gioco + "." + kv[0]] = kv[1]; });
          tr.update(ref, patch);
        });
      }).then(function () { if (esito && esito.set) esito.set.forEach(function (kv) { setNested(profilo, "stat." + gioco + "." + kv[0], kv[1]); }); return esito; });
    },
    salvaProgressi: function (fichesN, gioco, incrs, recs, sets) {
      if (!auth || !utente || !profilo) return Promise.resolve();
      var FV = firebase.firestore.FieldValue, patch = {};
      if (fichesN != null) {   // come salvaFiches: solo la differenza dall'ultimo saldo visto
        var d = Math.round(fichesN - (visto == null ? monete() : visto)); visto = fichesN;
        if (d) { patch.coins = FV.increment(d); profilo.coins = monete() + d; }
      }
      (incrs || []).forEach(function (kv) {
        if (!kv[1]) return;
        var k = "stat." + gioco + "." + kv[0];
        patch[k] = FV.increment(kv[1]);
        setNested(profilo, k, (getNested(profilo, k) || 0) + kv[1]);
      });
      (recs || []).forEach(function (kv) {
        var k = "stat." + gioco + "." + kv[0];
        if (kv[1] > (getNested(profilo, k) || 0)) { patch[k] = kv[1]; setNested(profilo, k, kv[1]); }
      });
      (sets || []).forEach(function (kv) {
        var k = "stat." + gioco + "." + kv[0];
        patch[k] = kv[1]; setNested(profilo, k, kv[1]);
      });
      var vuoto = true; for (var x in patch) { vuoto = false; break; }
      if (vuoto) return Promise.resolve();
      return db.collection("profili").doc(utente.uid).update(patch).catch(function () {});
    }
  };
  // 🏠📦 (26 nov 2026) col codice di un trasloco nel link, prima arrivano accesso e cose del telefono (js/trasloco.js), poi la pagina si riapre
  if (window.SGTrasloco && SGTrasloco.prima) SGTrasloco.prima(init); else init();
})();
