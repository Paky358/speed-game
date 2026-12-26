/* =========================================================
   PEZZO DEL CUORE — 📊 I NUMERI (13 dic 2026, chat «📊 Contare chi entra e chi torna»)
   Conta chi arriva, chi torna e chi gioca, in forma ANONIMA, per capire se l'app piace a chi non ci conosce.
   - Il telefono si ricorda da solo (localStorage «sg-numeri») il primo e l'ultimo giorno in cui è entrato e da dove
     è arrivato la prima volta. Fuori escono SOLO dei «+1» su un foglio per giorno (Firestore numeri/<giorno>_<0-3>):
     niente nomi, niente profili, niente codici del telefono, niente cookie, nessun servizio di altri.
   - I «+1» si raggruppano: un invio poco dopo l'arrivo, poi al massimo uno ogni 3 minuti, e quando l'app va in secondo
     piano. Senza rete restano nel telefono e partono la volta dopo. Se qualcosa si rompe il gioco non se ne accorge.
   - NON contano: IL PAPPONE (un telefono che lo vede anche una volta non conta più), le prove (fuori da revelhouse.it
     e dal vecchio indirizzo), i browser comandati (prova.js) e i robot.
   - La pagina «📊 Numeri» la vede solo IL PAPPONE (Profilo, sotto «🤖 I Bot»): la regola di Firebase la fa leggere
     solo a il-pappone@sg.local. Le decisioni: docs/regole-comuni.md («📊 I numeri»).
   Pezzo del cuore (js/core.js): prende gli aiuti dal cuore («dal cuore») e gli lascia quello che usa («al cuore»).
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  var NUMERI = true;     // l'interruttore: false = l'app di prima (niente conti, niente pagina)
  var CAMPIONE = 1;      // conta 1 telefono su N (la pagina moltiplica): per stringere se le scritture diventano troppe.
                         // (lo stesso numero sta in pagine/conta.js, le pagine per Google)
  var PEZZI = 4;         // il foglio del giorno è diviso in 4 (con tanta gente le scritture non si pestano i piedi)
  var OGNI = 600000;     // (20 dic: 10 minuti, non 3: Firebase gratis dura di più) al massimo un invio ogni 10 minuti (più quello quando l'app va in secondo piano)
  var K = "sg-numeri";
  var PROGETTO = "speed-game-33c5b", CHIAVE = "AIzaSyCxCbBMyn8Y_Xjfl2raDwGw-YmfgVeZj4g";   // (la chiave è pubblica per natura: è quella di nube.js)
  var SITI = /^(www\.)?revelhouse\.it$|^paky358\.github\.io$/i;
  var ROBOT = /googlebot|bingbot|yandex|baiduspider|duckduckbot|applebot|petalbot|ahrefs|semrush|mj12bot|crawl|spider|slurp|lighthouse|headless|inspectiontool|pagespeed|facebookexternalhit|bot\/|bot;|\bbot\b/i;
  var PROPRIETARIO = /^\s*il pappone\s*$/i;

  // ---- dal cuore ----
  var el = cuore.el, schermata = cuore.schermata, mostra = cuore.mostra, cifre = cuore.cifre, giocoDa = cuore.giocoDa,
      eProprietario = cuore.eProprietario;

  // ---- chi ha già usato l'app prima di questa versione: NON è nuovo (guardato appena il file si carica, prima che l'app scriva) ----
  var VECCHIO = (function () {
    try {
      if (localStorage.getItem(K)) return false;
      var ign = (window.__numeriProva && window.__numeriProva.ignora) || [];   // (le prove: le chiavi che mettono i telefoni finti)
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || "";
        if (ign.indexOf(k) < 0 && (/^sg-/.test(k) || /^firebase:/.test(k))) return true;
      }
    } catch (e) {}
    return false;
  })();

  // ---- si conta? ----
  function prova() { return window.__numeriProva || null; }
  function puoi() {
    if (!NUMERI) return false;
    try {
      if (prova()) return true;
      if (!SITI.test(location.hostname)) return false;
      if (navigator.webdriver) return false;
      if (ROBOT.test(navigator.userAgent || "")) return false;
      return true;
    } catch (e) { return false; }
  }

  // ---- il giorno (ora italiana) ----
  function giorno(ms) {
    var d = new Date(ms == null ? Date.now() : ms);
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit" }).format(d); }
    catch (e) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  }
  function msDi(g) { var p = String(g).split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function distanza(a, b) { return Math.round((msDi(b) - msDi(a)) / 864e5); }
  function piu(g, n) { var d = new Date(msDi(g) + n * 864e5); return d.getUTCFullYear() + "-" + ("0" + (d.getUTCMonth() + 1)).slice(-2) + "-" + ("0" + d.getUTCDate()).slice(-2); }

  // ---- la memoria del telefono ----
  // { p primo giorno, o 1 = usava già l'app, u ultimo giorno, f fonte, ia ha aperto l'app, mv/mr muro visto/risolto,
  //   r1/r7/r28 tornato, e1/eo prima partita finita/online, s pezzo, c nel campione, no non contare,
  //   d { g giorno, k {segni di oggi} }, q { giorno: { campo: n } } la coda, st { CODICE: stanza } }
  var M = null;
  function carica() {
    if (M) return M;
    try { M = JSON.parse(localStorage.getItem(K) || "null"); } catch (e) { M = null; }
    if (!M || typeof M !== "object") M = {};
    if (M.s == null) M.s = Math.floor(Math.random() * PEZZI);
    if (M.c == null) M.c = Math.random() < 1 / CAMPIONE ? 1 : 0;
    if (!M.q || typeof M.q !== "object") M.q = {};
    if (!M.st || typeof M.st !== "object") M.st = {};
    if (M.v) { delete M.v; }   // (un invio partito quando la pagina si è chiusa: lo si dà per arrivato, mai due volte)
    // 🔧 (21 dic 2026) i conti di «Trova la partita» stavano sotto «tp», che la regola di Firebase non accetta (hasOnly): il foglio
    // intero veniva rifiutato e il telefono non mandava più niente (nemmeno l'arrivo «da tiktok»). Ora stanno in «m.tp_…»:
    // quelli rimasti in coda si spostano lì
    Object.keys(M.q).forEach(function (g) { var q = M.q[g]; if (!q || typeof q !== "object") return; Object.keys(q).forEach(function (c) { if (/^tp\./.test(c)) { var n = "m.tp_" + c.slice(3); q[n] = (q[n] || 0) + q[c]; delete q[c]; } }); });
    return M;
  }
  function salva() { try { localStorage.setItem(K, JSON.stringify(M)); } catch (e) {} }
  function spento() { return !puoi() || !carica() || M.no || !M.c; }

  // il telefono del proprietario: non conta più, per sempre (e la coda si butta)
  function spegni() { carica(); M.no = 1; M.q = {}; M.st = {}; salva(); }
  function ePadrone() {
    try { if (eProprietario && eProprietario()) return true; } catch (e) {}
    try { var r = JSON.parse(localStorage.getItem("sg-ultimo-profilo") || "null"); if (r && PROPRIETARIO.test(r.nome || "")) return true; } catch (e) {}
    return false;
  }

  // ---- contare ----
  function conta(campo, g) {
    if (spento()) return;
    g = g || giorno();
    var q = M.q[g] = M.q[g] || {};
    q[campo] = (q[campo] || 0) + 1;
    salva(); programma();
  }
  function oggiSegni() { var g = giorno(); if (!M.d || M.d.g !== g) M.d = { g: g, k: {} }; return M.d.k; }
  function unaVoltaOggi(campo) {
    if (spento()) return;
    var k = oggiSegni(); if (k[campo]) return;
    k[campo] = 1; conta(campo);
  }
  function chiave(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 30); }

  // ---- mandare ----
  var timer = null, ultimo = 0, inVolo = false, chiSo = false, negato = 0;
  function programma() {
    if (!chiSo || timer || inVolo) return;
    var P = prova(), og = P && P.ogni != null ? P.ogni : OGNI;   // (le prove mandano più spesso)
    var tra = Math.max(P && P.ogni != null ? 50 : 3000, og - (Date.now() - ultimo));
    timer = setTimeout(function () { timer = null; manda(false); }, tra);
  }
  function scritture(lotto) {
    var base = "projects/" + PROGETTO + "/databases/(default)/documents/numeri/";
    return Object.keys(lotto).map(function (g) {
      return { update: { name: base + g + "_" + M.s, fields: {} }, updateMask: { fieldPaths: [] },
        updateTransforms: Object.keys(lotto[g]).map(function (c) { return { fieldPath: c, increment: { integerValue: String(lotto[g][c]) } }; }) };
    });
  }
  function rimetti(lotto) {
    carica();
    Object.keys(lotto).forEach(function (g) {
      var q = M.q[g] = M.q[g] || {};
      Object.keys(lotto[g]).forEach(function (c) { q[c] = (q[c] || 0) + lotto[g][c]; });
    });
  }
  function manda(fine) {
    try {
      if (!chiSo || inVolo) return;
      if (spento()) { if (M && (M.no || !M.c)) { M.q = {}; salva(); } return; }
      if (ePadrone()) return spegni();
      if (fine && negato && Date.now() - negato < 6 * 36e5) return;   // (la regola su Firebase manca: si tiene la coda)
      if (navigator.onLine === false && !prova()) return;
      var limite = piu(giorno(), -40);
      Object.keys(M.q).forEach(function (g) { if (g < limite || !Object.keys(M.q[g]).length) delete M.q[g]; });   // (più vecchi di 40 giorni: via)
      var giorni = Object.keys(M.q).sort().slice(0, 6);
      if (!giorni.length) return;
      var lotto = {}; giorni.forEach(function (g) { lotto[g] = M.q[g]; delete M.q[g]; });
      M.v = 1; salva(); inVolo = true; ultimo = Date.now();
      var fatto = function (ok, stato) {
        inVolo = false; carica(); delete M.v;
        if (!ok) { rimetti(lotto); if (stato === 403) negato = Date.now(); }
        salva();
        if (ok && Object.keys(M.q).length) programma();
      };
      var P = prova();
      if (P && P.manda) {
        Promise.resolve().then(function () { return P.manda(JSON.parse(JSON.stringify(lotto)), M.s, !!fine); })
          .then(function (r) { fatto(r !== false, r === false ? 403 : 200); }, function () { fatto(false, 0); });
        return;
      }
      fetch("https://firestore.googleapis.com/v1/projects/" + PROGETTO + "/databases/(default)/documents:commit?key=" + CHIAVE, {
        method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, credentials: "omit", keepalive: !!fine,
        body: JSON.stringify({ writes: scritture(lotto) })
      }).then(function (r) { fatto(r.ok, r.status); }, function () { fatto(false, 0); });
    } catch (e) { inVolo = false; }
  }

  // ---- chi è entrato? Il primo invio aspetta di saperlo (IL PAPPONE non deve mai partire) ----
  function aspettaChi() {
    var t0 = Date.now();
    (function guarda() {
      try {
        if (ePadrone()) return spegni();
        var N = window.SGNube, dentro = N && N.utente && N.utente(), ok = false;
        if (!N || !N.disponibile || !N.disponibile()) ok = Date.now() - t0 > 3000;   // (i profili non si caricano: senza rete)
        else if (N.pronto && N.pronto()) ok = !dentro || !!(N.profilo && N.profilo());
        if (!ok && !dentro && Date.now() - t0 > 25000) ok = true;
        if (!ok && Date.now() - t0 > 60000) return;   // (dentro, ma il profilo non arriva: niente invii stavolta, la coda resta)
        if (ok) {
          if (ePadrone()) return spegni();
          chiSo = true;
          if (N && N.profilo && N.profilo()) unaVoltaOggi("ap");
          return programma();
        }
      } catch (e) {}
      setTimeout(guarda, 400);
    })();
  }

  // ---- l'arrivo (il core lo chiama appena ha letto il link) ----
  function fonteDi(lp, da) {
    if (lp.da === "g" && lp.gioco) return "ga_" + chiave(lp.gioco);
    if (lp.sala) return "sala";
    if (lp.gruppo) return "comp";
    if (lp.stanza) return "invito";
    if (da) return "da_" + chiave(da);
    try {
      var r = document.referrer ? new URL(document.referrer) : null;
      if (r && r.hostname && r.hostname !== location.hostname && !SITI.test(r.hostname)) return "sito_" + chiave(r.hostname.replace(/^www\./, ""));
    } catch (e) {}
    return "diretto";
  }
  // il segno nostro nel link (?da=tiktok o #da=tiktok): lettere e numeri, fino a 20; poi si toglie dall'indirizzo
  function leggiSegno(lp) {
    var da = null;
    try {
      var u = new URL(location.href);
      if (u.searchParams.get("da")) { da = u.searchParams.get("da"); u.searchParams.delete("da"); history.replaceState(history.state, "", u.pathname + u.search + u.hash); }
    } catch (e) {}
    if (!da && lp.da && lp.da !== "g") da = lp.da;
    da = chiave(da).slice(0, 20);
    return da || null;
  }
  var arrivato = false;
  function arrivo(lp) {
    try {
      lp = lp || {};
      var da = leggiSegno(lp);
      if (!puoi() || arrivato) return;
      arrivato = true;
      carica();
      if (lp.numeri === "no") return spegni();   // (#numeri=no: un telefono del proprietario senza il suo profilo)
      if (ePadrone()) return spegni();
      if (M.no || !M.c) return;
      giornoNuovo(fonteDi(lp, da));
      aspettaChi();
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "hidden") manda(true);
        else giornoNuovo(null);   // (l'app rimasta aperta oltre la mezzanotte)
      });
      window.addEventListener("pagehide", function () { manda(true); });
      window.addEventListener("online", function () { if (Object.keys((M && M.q) || {}).length) programma(); });
    } catch (e) {}
  }
  function giornoNuovo(fonte) {
    if (spento()) return;
    var oggi = giorno();
    if (!M.p && !M.o) {
      if (VECCHIO) M.o = 1;
      else { M.p = oggi; M.f = fonte || "diretto"; conta("n"); conta("f." + M.f); }
    }
    if (!M.ia) { M.ia = 1; if (!M.o) conta("ia"); }   // (la prima volta che apre l'app: magari era arrivato da una pagina per Google)
    if (M.p && M.u && M.u !== oggi) {
      var d = distanza(M.p, oggi);
      if (d === 1 && !M.r1) { M.r1 = 1; conta("r1", M.p); }
      if (d >= 1 && d <= 7 && !M.r7) { M.r7 = 1; conta("r7", M.p); }
      if (d >= 1 && d <= 28 && !M.r28) { M.r28 = 1; conta("r28", M.p); }
    }
    M.u = oggi;
    unaVoltaOggi("a");
    salva();
  }

  // ---- il muro del profilo ----
  function muro() { try { if (spento() || M.mv) return; M.mv = 1; conta("m.v"); } catch (e) {} }
  // 👤 (21 dic 2026) l'ospite: ha toccato «Gioca» col nome (m.o), poi ha salvato il profilo (m.s). Una volta per telefono
  function ospite(cosa) { try { if (spento()) return; if (cosa === "salva") { if (M.os) return; M.os = 1; conta("m.s"); } else { if (M.oo) return; M.oo = 1; conta("m.o"); } } catch (e) {} }
  function avvolgi(nome, campo) {
    var N = window.SGNube; if (!N || typeof N[nome] !== "function" || N[nome].__nu) return;
    var f = N[nome];
    N[nome] = function () {
      var r = f.apply(this, arguments);
      try { if (r && typeof r.then === "function") r.then(function () { try { if (!spento() && M.mv && !M.mr) { M.mr = 1; conta(campo); } } catch (e) {} }, function () {}); } catch (e) {}
      return r;
    };
    N[nome].__nu = 1;
  }

  // ---- le partite ----
  // ctx: la partita aperta su questo telefono { g gioco, m modo "o" online / "l" stesso telefono / "b" Bot, cod la stanza, f0 }
  var ctx = null;
  function modoDi(imp, online) { if (online) return "o"; var m = String((imp && imp.modo) || ""); return /^bot/.test(m) ? "b" : "l"; }
  function apre(gid, imp, o) {
    try {
      o = o || {};
      if (spento() || !gid) { ctx = null; return; }
      if (o.guarda) { ctx = null; return; }   // (chi guarda soltanto non gioca)
      ctx = { g: chiave(gid), m: modoDi(imp, o.online), cod: o.stanza ? String(o.stanza).toUpperCase() : null, f0: 0 };
      if (ctx.m === "o") unaVoltaOggi("g." + ctx.g + "_o_s");   // (entrato nella saletta: la partita comincia dopo)
      else unaVoltaOggi("g." + ctx.g + "_" + ctx.m + "_c");
    } catch (e) {}
  }
  function stanza(cod) {
    var st = M.st[cod] = M.st[cod] || {};
    st.t = Date.now();
    var vecchie = Object.keys(M.st).filter(function (c) { return Date.now() - (M.st[c].t || 0) > 864e5; });
    vecchie.forEach(function (c) { delete M.st[c]; });
    return st;
  }
  // la fase di una partita online (dalla saletta si gioca davvero: «cominciata», una volta sola anche ricaricando)
  function fase(gid, cod, f) {
    try {
      if (spento() || !ctx || ctx.m !== "o" || !cod || ctx.g !== chiave(gid)) return;
      cod = String(cod).toUpperCase(); if (!ctx.cod) ctx.cod = cod;
      var st = stanza(cod); st.vf = 1;
      if (f === "gioco" && !st.s) { st.s = 1; salva(); unaVoltaOggi("g." + ctx.g + "_o_c"); }
      else if (f === "lobby" && st.s) { st.s = 0; salva(); }
    } catch (e) {}
  }
  // partita finita (da premiaPartita: host, Bot e stesso telefono; chi entra all'arrivo di «__esito», con la stanza)
  function finita(gid, cod, classifica, soloSeCi) {
    try {
      if (spento() || !ctx || ctx.g !== chiave(gid)) return;
      var ora = Date.now();
      if (ctx.m === "o") {
        if (soloSeCi) {   // (chi entra: solo se nella classifica c'è il mio nome)
          var mio = cod && cuore.nomeStanza ? cuore.nomeStanza(cod) : "";
          if (mio && !(classifica || []).some(function (r) { return r && !r.bot && cuore.stessoNome(r.nome, mio); })) return;
        }
        var C = String(cod || ctx.cod || "?").toUpperCase(), st = stanza(C);
        if (!(st.s || (!st.vf && ora - (st.f0 || 0) > 60000))) return;   // (la stessa partita detta di nuovo, anche dopo una ricarica)
        st.s = 0; st.f0 = ora; salva();
        unaVoltaOggi("g." + ctx.g + "_o_c");
        unaVoltaOggi("g." + ctx.g + "_o_f");
        if (!cod) conta("g." + ctx.g + "_o_n");   // (le partite le conta chi le tiene)
        if (!M.eo) { M.eo = 1; conta("eo"); }
      } else {
        if (ora - (ctx.f0 || 0) < 15000) return;   // (risultato + fine della stessa partita)
        ctx.f0 = ora;
        unaVoltaOggi("g." + ctx.g + "_" + ctx.m + "_c");
        unaVoltaOggi("g." + ctx.g + "_" + ctx.m + "_f");
        conta("g." + ctx.g + "_" + ctx.m + "_n");
      }
      if (!M.e1) { M.e1 = 1; conta("e1"); }
    } catch (e) {}
  }

  // 🎡 (26 dic 2026) i giochi a manche: persone arrivate alla fine della manche 1, 2, 3, 4, 5 (5 = dalla quinta in poi), una al giorno a
  // testa come «cominciano». Sta tra i giochi («g.<gioco>_<o|l|b>_m1»), quindi la regola di Firebase lo accetta già
  function manche(gid, n) {
    try {
      if (spento() || !ctx || ctx.g !== chiave(gid) || !(n >= 1)) return;
      unaVoltaOggi("g." + ctx.g + "_" + ctx.m + "_m" + Math.min(5, Math.floor(n)));
    } catch (e) {}
  }

  // =========================================================
  //  📊 LA PAGINA DEI NUMERI (solo IL PAPPONE)
  // =========================================================
  var LETTI = null;   // { t, docs: { giorno: {somma dei 4 pezzi} } } (per un minuto non si rilegge)
  function somma(a, b) {
    Object.keys(b || {}).forEach(function (k) {
      var v = b[k];
      if (v && typeof v === "object") somma(a[k] = a[k] || {}, v);
      else if (typeof v === "number") a[k] = (a[k] || 0) + v;
    });
    return a;
  }
  function leggi(giorni) {
    if (LETTI && Date.now() - LETTI.t < 60000) return Promise.resolve(LETTI.docs);
    var oggi = giorno(), da = piu(oggi, -(giorni - 1));
    var P = prova();
    var q = P && P.leggi ? Promise.resolve(P.leggi(da, oggi)) : (function () {
      var db = firebase.firestore(), id = firebase.firestore.FieldPath.documentId();
      return db.collection("numeri").where(id, ">=", da + "_0").where(id, "<=", oggi + "_9").get()
        .then(function (s) { var l = []; s.forEach(function (d) { l.push({ id: d.id, dati: d.data() }); }); return l; });
    })();
    return q.then(function (lista) {
      var docs = {};
      (lista || []).forEach(function (x) { var g = String(x.id).split("_")[0]; docs[g] = somma(docs[g] || {}, x.dati); });
      LETTI = { t: Date.now(), docs: docs };
      return docs;
    });
  }
  function nomeGioco(id) { var g = giocoDa && giocoDa(id); return g ? (g.icona || "🎲") + " " + g.nome : id; }
  function nomeFonte(k) {
    if (k === "diretto") return "🏠 Diretto (prima pagina, app installata)";
    if (k === "sala") return "🔗 Invito alla Sala";
    if (k === "comp") return "📌 Link di una Compagnia";
    if (k === "invito") return "🔗 Invito a una partita";
    if (/^gp_/.test(k)) return "🔎 Google · pagina «" + k.slice(3).replace(/_/g, "-") + "»";
    if (/^ga_/.test(k)) return "🔎 Google · " + nomeGioco(k.slice(3));
    if (/^da_/.test(k)) return "🏷️ Segno «" + k.slice(3) + "»";
    if (/^sito_/.test(k)) return "🌍 " + k.slice(5).replace(/_/g, ".");
    return k;
  }
  function perc(a, b) { return b ? Math.round(a * 100 / b) + "%" : "—"; }
  function schermataNumeri(indietro) {
    var s = schermata({ icona: "📊", titolo: "Numeri", sotto: "Solo tu li vedi", indietro: indietro });
    s.classList.add("nu-pagina");
    var c = s._contenuto, scelta = 1;
    var schede = el("div", { class: "nu-schede", role: "tablist" });
    var corpo = el("div", { class: "nu-corpo" }, [ el("p", { class: "modulo-nota", text: "Un attimo…" }) ]);
    [[1, "Oggi"], [7, "7 giorni"], [28, "28 giorni"]].forEach(function (x) {
      schede.appendChild(el("button", { class: "nu-scheda" + (x[0] === scelta ? " on" : ""), type: "button", "data-n": String(x[0]), text: x[1], onclick: function () {
        scelta = x[0]; [].forEach.call(schede.children, function (b) { b.classList.toggle("on", b.getAttribute("data-n") === String(scelta)); });
        disegna();
      } }));
    });
    c.appendChild(schede); c.appendChild(corpo);
    var docs = null;
    function riquadro(titolo, righe, testa) {
      var t = el("table", { class: "nu-tab" });
      if (testa) t.appendChild(el("tr", null, testa.map(function (x, i) { return el("th", { text: x, class: i ? "n" : "" }); })));
      righe.forEach(function (r) { t.appendChild(el("tr", { class: r.cls || "" }, r.c.map(function (x, i) { return el("td", { text: typeof x === "number" ? cifre(x) : String(x), class: i ? "n" : "" }); }))); });
      return el("div", { class: "nu-box" }, [ el("b", { class: "nu-tit", text: titolo }), t ]);
    }
    function disegna() {
      corpo.innerHTML = "";
      if (!docs) return;
      var oggi = giorno(), X = {};
      for (var i = 0; i < scelta; i++) somma(X, docs[piu(oggi, -i)] || {});
      var k = CAMPIONE > 1 ? CAMPIONE : 1, n = function (v) { return Math.round((v || 0) * k); };
      var m = X.m || {}, a = n(X.a), ia = n(X.ia);
      corpo.appendChild(riquadro("👥 Persone", [
        { c: ["Nuovi arrivati (sito o app)", n(X.n)] },
        { c: ["Hanno aperto l'app la prima volta", ia] },
        { c: [scelta === 1 ? "Nell'app oggi" : "Presenze nell'app (una al giorno a testa)", a] },
        { c: ["… di cui tornati (non nuovi)", Math.max(0, a - ia)] },
        { c: ["… di cui col profilo", n(X.ap)] }
      ]));
      var fermi = Math.max(0, n(m.v) - n(m.f) - n(m.e) - n(m.o) + n(m.s));   // (chi salva da ospite è già tra «Profilo fatto»)
      corpo.appendChild(riquadro("🚪 Il profilo al primo ingresso", [
        { c: ["L'hanno visto", n(m.v)] },
        { c: ["Profilo fatto", n(m.f)] },
        { c: ["Entrati col profilo che avevano", n(m.e)] },
        { c: ["Giocano da ospiti (solo il nome)", n(m.o)] },
        { c: ["… ospiti che poi salvano il profilo", n(m.s)] },
        { c: ["Fermi lì (non sono entrati)", fermi], cls: fermi ? "male" : "" }
      ]));
      var f = X.f || {}, fk = Object.keys(f).sort(function (x, y) { return f[y] - f[x]; });
      corpo.appendChild(riquadro("🧭 Da dove arrivano i nuovi", fk.length ? fk.map(function (x) { return { c: [nomeFonte(x), n(f[x])] }; }) : [ { c: ["Ancora nessuno", ""] } ]));
      var g = X.g || {}, giochi = {};
      Object.keys(g).forEach(function (x) { var p = x.split("_"), t = p.pop(), mo = p.pop(), id = p.join("_"); (giochi[id] = giochi[id] || {})[mo + t] = g[x]; });
      var ids = Object.keys(giochi).sort(function (x, y) {
        var tx = 0, ty = 0; ["o", "l", "b"].forEach(function (mo) { tx += (giochi[x][mo + "c"] || 0) + (giochi[x][mo + "s"] || 0); ty += (giochi[y][mo + "c"] || 0) + (giochi[y][mo + "s"] || 0); });
        return ty - tx;
      });
      var cel = function (G, mo) { var cc = n(G[mo + "c"]), ff = n(G[mo + "f"]); return cc || ff ? cifre(cc) + " → " + cifre(ff) : "·"; };
      corpo.appendChild(riquadro("🎮 Partite: persone che cominciano → finiscono", ids.length ? ids.map(function (id) { var G = giochi[id]; return { c: [nomeGioco(id), cel(G, "o"), cel(G, "l"), cel(G, "b")] }; }) : [ { c: ["Ancora nessuna", "", "", ""] } ], ["Gioco", "🌐", "📱", "🤖"]));
      ids.forEach(function (id) {   // 🎡 fin dove arrivano nei giochi a manche
        var G = giochi[id], qui = function (t) { return ["o", "l", "b"].map(function (mo) { return n(G[mo + t]); }); };
        if (!["o", "l", "b"].some(function (mo) { return G[mo + "m1"]; })) return;
        corpo.appendChild(riquadro(nomeGioco(id) + ": fin dove arrivano", [ { c: ["Cominciano"].concat(qui("c")) } ].concat([1, 2, 3, 4, 5].map(function (q) {
          return { c: [q < 5 ? "Finiscono la manche " + q : "Dalla quinta in poi"].concat(qui("m" + q)) }; }), [ { c: ["Arrivano alla classifica"].concat(qui("f")) } ]), ["Persone", "🌐", "📱", "🤖"]));
      });
      var pf = 0, po = 0, sal = 0, oc = 0;
      ids.forEach(function (id) { var G = giochi[id]; pf += (G.on || 0) + (G.ln || 0) + (G.bn || 0); po += G.on || 0; sal += G.os || 0; oc += G.oc || 0; });
      corpo.appendChild(riquadro("🏁 Partite finite e prime volte", [
        { c: ["Partite finite (tutte)", n(pf)] },
        { c: ["… di cui online", n(po)] },
        { c: ["Entrati in una saletta online", n(sal)] },
        { c: ["… e la partita è cominciata", n(oc)] },
        { c: ["Hanno finito la loro PRIMA partita", n(X.e1)] },
        { c: ["Hanno finito la loro prima partita ONLINE", n(X.eo)] }
      ]));
      // tornano? (per giorno di arrivo: si contano solo i giorni che hanno avuto il tempo di tornare)
      var rit = function (campo, dal, al) { var nn = 0, rr = 0; for (var d = dal; d <= al; d++) { var D = docs[piu(oggi, -d)] || {}; nn += D.n || 0; rr += D[campo] || 0; } return [rr, nn]; };
      var r1 = rit("r1", 1, 28), r7 = rit("r7", 7, 34), r28 = rit("r28", 28, 55);
      corpo.appendChild(riquadro("🔁 Tornano?", [
        { c: ["Il giorno dopo", r1[1] ? cifre(n(r1[0])) + " su " + cifre(n(r1[1])) + " · " + perc(r1[0], r1[1]) : "ancora pochi dati"] },
        { c: ["Entro 7 giorni", r7[1] ? cifre(n(r7[0])) + " su " + cifre(n(r7[1])) + " · " + perc(r7[0], r7[1]) : "ancora pochi dati"] },
        { c: ["Entro 28 giorni", r28[1] ? cifre(n(r28[0])) + " su " + cifre(n(r28[1])) + " · " + perc(r28[0], r28[1]) : "ancora pochi dati"] }
      ]));
      var tp = {};   // 🔎 «Trova la partita» della Mini Asta (19 dic 2026; dal 21 dic in m.tp_…, la regola di Firebase non vuole «tp»)
      Object.keys(X.tp || {}).forEach(function (x) { tp[x] = (tp[x] || 0) + X.tp[x]; });
      Object.keys(X.m || {}).forEach(function (x) { if (/^tp_/.test(x)) tp[x.slice(3)] = (tp[x.slice(3)] || 0) + X.m[x]; });
      if (Object.keys(tp).length) {
        var via = [1, 2, 3, 4].map(function (q) { return n(tp["via_" + q]); });
        corpo.appendChild(riquadro("🔎 Trova la partita", [
          { c: ["Ricerche", n(tp.cerca)] },
          { c: ["Persone diverse che cercano (una al giorno)", n(tp.utenti)] },
          { c: ["Partite partite: 1 · 2 · 3 · 4 persone vere", via.map(cifre).join(" · ")] },
          { c: ["Finite", n(tp.fine)] },
          { c: ["«🔎 Un'altra partita» alla fine", n(tp.altra)] },
          { c: ["Usciti prima del via", n(tp.annulla)] },
          { c: ["Usciti a metà partita", n(tp.esce)] },
          { c: ["Entrati al posto di un Bot", n(tp.posto_bot)] },
          { c: ["Due tavoli uniti in uno", n(tp.unione)] },
          { c: ["Senza rete: coi Bot sul telefono", n(tp.senza_rete)] }
        ]));
      }
      var pg = X.pg || {}, pk = Object.keys(pg).sort(function (x, y) { return pg[y] - pg[x]; });
      if (pk.length) corpo.appendChild(riquadro("🔎 Pagine per Google lette (una al giorno a testa)", pk.map(function (x) { return { c: ["«" + x.replace(/_/g, "-") + "»", n(pg[x])] }; })));
      // giorno per giorno: gli ultimi 14
      var righe = [];
      for (var d = 0; d < 14; d++) {
        var D = docs[piu(oggi, -d)] || {}, pfD = 0;
        Object.keys(D.g || {}).forEach(function (x) { if (/_[olb]_n$/.test(x)) pfD += D.g[x]; });
        var gg = piu(oggi, -d).split("-");
        righe.push({ c: [d === 0 ? "oggi" : d === 1 ? "ieri" : +gg[2] + "/" + +gg[1], n(D.n), n(D.a), n((D.m || {}).f), n(pfD)] });
      }
      corpo.appendChild(riquadro("📅 Giorno per giorno", righe, ["Giorno", "Nuovi", "Nell'app", "Profili", "Partite"]));
      corpo.appendChild(el("p", { class: "modulo-nota", text: "Contano tutti tranne te, le prove e i robot. Niente nomi: solo dei «+1» per giorno." + (CAMPIONE > 1 ? " Si conta 1 telefono su " + CAMPIONE + ": i numeri sono già moltiplicati." : "") }));
    }
    leggi(56).then(function (d) { docs = d; disegna(); }, function (e) {
      corpo.innerHTML = "";
      var negata = e && /permission/i.test(String(e.code || e.message || ""));
      corpo.appendChild(el("p", { class: "modulo-nota", text: negata ? "Firebase non fa leggere i numeri: manca la regola «numeri» (vedi docs/regole-comuni.md, «📊 I numeri»)." : "Non riesco a leggere i numeri: controlla la rete e riprova." }));
    });
    mostra(s);
  }

  // ---- all'avvio del file ----
  if (NUMERI) try {
    avvolgi("crea", "m.f"); avvolgi("accedi", "m.e");
    if (window.SGNube && SGNube.onCambio) SGNube.onCambio(function () {
      try {
        if (!puoi()) return;
        if (ePadrone()) return spegni();
        if (chiSo && SGNube.profilo && SGNube.profilo()) unaVoltaOggi("ap");
      } catch (e) {}
    });
  } catch (e) {}

  // ---- al cuore ----
  cuore.numeriAcceso = function () { return NUMERI; };
  cuore.numeriArrivo = NUMERI ? arrivo : function () {};
  cuore.numeriMuro = NUMERI ? muro : function () {};
  cuore.numeriOspite = NUMERI ? ospite : function () {};
  cuore.numeriApre = NUMERI ? apre : function () {};
  cuore.numeriFase = NUMERI ? fase : function () {};
  cuore.numeriFine = NUMERI ? finita : function () {};
  cuore.numeriManche = NUMERI ? manche : function () {};
  // 🔎 (19 dic 2026, chat «Trova la partita») i conti di «Trova la partita» della Mini Asta: tp_cerca, tp_utenti (una volta al giorno),
  // tp_via_1…tp_via_4 (partite partite con N persone vere), tp_fine, tp_altra («Un'altra partita»), tp_esce, tp_unione, tp_posto_bot,
  // tp_senza_rete, tp_annulla. Solo «+1», come gli altri (nel foglio del giorno sotto «tp»: la pagina li mostra nel riquadro «🔎 Trova la partita»)
  cuore.numeriTrova = NUMERI ? function (campo, una) { var m = /^tp_([a-z0-9_]{1,20})$/.exec(String(campo)); if (!m) return; if (una) unaVoltaOggi("m.tp_" + m[1]); else conta("m.tp_" + m[1]); } : function () {};
  cuore.schermataNumeri = schermataNumeri;
  // (le prove: la memoria e il giorno)
  window.SGNumeri = { acceso: function () { return NUMERI; }, memoria: function () { carica(); return JSON.parse(JSON.stringify(M)); }, giorno: giorno, manda: function () { manda(false); }, _ctx: function () { return ctx; } };
})();
