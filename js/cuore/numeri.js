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
  // 📊 (27 dic 2026) IL CRUSCOTTO: i conti nuovi stanno tutti dentro «m» (la regola di Firebase accetta già qualunque chiave lì).
  // DAL = il primo giorno intero coi conti nuovi: l'imbuto e i ritorni per provenienza contano solo chi è arrivato da qui in poi
  var DAL = "2026-12-28", PRIMO = "2026-12-13";   // (PRIMO = il primo giorno di tutti i numeri)
  var IMBUTO_GIORNI = 28;   // (chi comincia, finisce o salva entro 28 giorni dall'arrivo; le code più vecchie di 40 giorni si buttano)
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
  // =========================================================
  //  IL CRUSCOTTO (27 dic 2026): chi arriva → comincia → finisce → salva il profilo, sul giorno d'ARRIVO e per provenienza
  //  m.i_<gruppo>_a / _c / _f / _p / _e / _r1 / _r7 = ha aperto l'app / cominciato / finito una partita / salvato un profilo nuovo /
  //  entrato con un profilo che aveva già / tornato il giorno dopo / entro 7 giorni; m.ip_a / _r1 / _r7 = gli stessi, solo chi il
  //  giorno dell'arrivo aveva il profilo (gli altri sono ospiti). Una volta sola per telefono: M.ic tiene i passi fatti.
  // =========================================================
  function dal() { var P = prova(); return (P && P.dal) || DAL; }
  function gruppoDi(f) {
    f = String(f || "");
    if (!f) return "xx";                                    // (usava l'app prima dei numeri: non si sa)
    if (f === "diretto") return "di";
    if (/^(sala|comp|invito)$/.test(f)) return "am";        // (il link di un amico)
    if (/^g[pa]_/.test(f)) return "gg";                     // (le pagine per Google)
    var x = f.replace(/^(da|sito|app)_/, "");
    if (/tiktok|^tt$|^tk$|musical_ly/.test(x)) return "tk";
    if (/instagram|^ig$|^insta$/.test(x)) return "ig";
    if (/youtu|^yt$/.test(x)) return "yt";
    if (/^sito_/.test(f) && /google|bing|duckduckgo|ecosia|yahoo|qwant/.test(x)) return "gg";
    return "al";
  }
  function coorte(passo) {
    if (spento() || !M.p || M.p < dal() || distanza(M.p, giorno()) > IMBUTO_GIORNI) return;
    if (!M.ic || typeof M.ic !== "object") M.ic = {};
    if (M.ic[passo]) return;
    M.ic[passo] = 1; conta("m.i_" + gruppoDi(M.f) + "_" + passo, M.p);
  }
  // il telefono ha un profilo: se è il giorno in cui è arrivato, nei ritorni sta tra i «profili» e non tra gli «ospiti»
  function conProfilo() {
    if (spento() || M.pd || !M.p || M.p < dal() || M.p !== giorno()) return;
    M.pd = 1; conta("m.ip_a", M.p);
  }
  function oraRoma() {
    try { return ("0" + (parseInt(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", hour: "2-digit", hour12: false }).format(new Date()), 10) % 24)).slice(-2); }
    catch (e) { return ("0" + new Date().getHours()).slice(-2); }
  }
  function installata() { try { return !!(navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)").matches)); } catch (e) { return false; } }
  function eTelefono() { try { return /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent || "") || (navigator.maxTouchPoints > 1 && /macintosh/i.test(navigator.userAgent || "")); } catch (e) { return true; } }
  // ⏱️ i minuti con l'app davanti (e toccata negli ultimi 5 minuti). Non fanno partire invii loro: viaggiano col primo che parte
  // («M.mi» = minuti da mandare); solo quando l'app va in secondo piano con almeno 5 minuti da parte partono da soli
  var toccata = 0, mezzi = 0;
  function orologioMinuti() {
    var tocco = function () { toccata = Date.now(); };
    tocco();
    ["pointerdown", "keydown"].forEach(function (e) { window.addEventListener(e, tocco, { passive: true, capture: true }); });
    setInterval(function () {
      try {
        if (spento() || document.visibilityState === "hidden" || Date.now() - toccata > 300000) return;
        if (++mezzi < 2) return;
        mezzi = 0; oggiMinuti(); M.mi.n++; salva();
      } catch (e) {}
    }, 30000);
  }
  function oggiMinuti() { var g = giorno(); if (!M.mi) M.mi = { g: g, n: 0 }; if (M.mi.g !== g) { minutiInCoda(); M.mi = { g: g, n: 0 }; } }
  function minutiInCoda() {
    if (!M.mi || !(M.mi.n > 0)) return;
    var q = M.q[M.mi.g] = M.q[M.mi.g] || {}; q["m.min"] = (q["m.min"] || 0) + M.mi.n; M.mi.n = 0;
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
      if (Object.keys(M.q).length || (fine && M.mi && M.mi.n >= 5)) minutiInCoda();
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
          if (N && N.profilo && N.profilo()) { unaVoltaOggi("ap"); conProfilo(); }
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
    try {   // (27 dic 2026) senza segno né sito di partenza, ma la pagina è aperta dentro TikTok o Instagram
      var ua = navigator.userAgent || "";
      if (/tiktok|musical_ly|bytedance|trill/i.test(ua)) return "app_tiktok";
      if (/instagram/i.test(ua)) return "app_instagram";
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
      aspettaChi(); orologioMinuti();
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
    if (!M.ia) { M.ia = 1; if (!M.o) { conta("ia"); coorte("a"); } }   // (la prima volta che apre l'app: magari era arrivato da una pagina per Google)
    if (M.p && M.u && M.u !== oggi) {
      var d = distanza(M.p, oggi);
      if (d === 1 && !M.r1) { M.r1 = 1; conta("r1", M.p); ritorno("r1"); }
      if (d >= 1 && d <= 7 && !M.r7) { M.r7 = 1; conta("r7", M.p); ritorno("r7"); }
      if (d >= 1 && d <= 28 && !M.r28) { M.r28 = 1; conta("r28", M.p); }
    }
    M.u = oggi;
    var primaVolta = !oggiSegni().a;
    unaVoltaOggi("a");
    if (primaVolta) {   // (una volta al giorno, insieme ad «a»: nessun invio in più)
      conta("m.da_" + gruppoDi(M.f)); conta(eTelefono() ? "m.d_t" : "m.d_c"); if (installata()) conta("m.d_i");
    }
    if (fonte || primaVolta) unaVoltaOggi("m.h_" + oraRoma());   // (a che ora aprono: una volta per ora a testa)
    salva();
  }
  function ritorno(c) { coorte(c); if (M.pd && M.p >= dal()) conta("m.ip_" + c, M.p); }

  // ---- il muro del profilo ----
  function muro() { try { if (spento() || M.mv) return; M.mv = 1; conta("m.v"); } catch (e) {} }
  // 👤 (21 dic 2026) l'ospite: ha toccato «Gioca» col nome (m.o), poi ha salvato il profilo (m.s). Una volta per telefono
  // (27 dic 2026) «apre» + da dove (home, profilo, podio, avviso…): ha aperto la schermata per salvarlo; se poi lo salva conta per quel punto
  var daDove = null;
  function ospite(cosa, dove) { try { if (spento()) return; if (cosa === "apre") { daDove = chiave(dove).slice(0, 12) || "altro"; unaVoltaOggi("m.sa_" + daDove); return; } if (cosa === "salva" && daDove) { conta("m.sd_" + daDove); daDove = null; } if (cosa === "salva") { if (M.os) return; M.os = 1; conta("m.s"); } else { if (M.oo) return; M.oo = 1; conta("m.o"); } } catch (e) {} }
  function avvolgi(nome, campo) {
    var N = window.SGNube; if (!N || typeof N[nome] !== "function" || N[nome].__nu) return;
    var f = N[nome];
    N[nome] = function () {
      var r = f.apply(this, arguments);
      try { if (r && typeof r.then === "function") r.then(function () { try { if (!spento() && M.mv && !M.mr) { M.mr = 1; conta(campo); } if (!spento() && !ePadrone()) { if (campo === "m.f") coorte("p"); else if (!(M.ic && M.ic.p)) coorte("e"); conProfilo(); } } catch (e) {} }, function () {}); } catch (e) {}
      return r;
    };
    N[nome].__nu = 1;
  }

  // ---- le partite ----
  // ctx: la partita aperta su questo telefono { g gioco, m modo "o" online / "t" Trova la partita / "l" stesso telefono / "b" Bot, cod la stanza, f0 }
  var ctx = null;
  function modoDi(imp, online) { if (online) return "o"; var m = String((imp && imp.modo) || ""); if (m === "trova") return "t"; return /^bot/.test(m) ? "b" : "l"; }
  function inRete() { return !!ctx && (ctx.m === "o" || ctx.m === "t"); }   // (🔎 27 dic 2026: «Trova la partita» finiva tra «stesso telefono»)
  // ha cominciato / finito: per gioco come sempre, più quante persone giocano in ogni modo (m.q_o, m.q_t, m.q_l, m.q_b; m.q_x = in tutto) e l'imbuto
  function comincia() { unaVoltaOggi("g." + ctx.g + "_" + ctx.m + "_c"); unaVoltaOggi("m.q_" + ctx.m); unaVoltaOggi("m.q_x"); coorte("c"); }
  function finisce() { comincia(); unaVoltaOggi("g." + ctx.g + "_" + ctx.m + "_f"); coorte("f"); }
  function apre(gid, imp, o) {
    try {
      o = o || {};
      if (spento() || !gid) { ctx = null; return; }
      if (o.guarda) { ctx = null; return; }   // (chi guarda soltanto non gioca)
      ctx = { g: chiave(gid), m: modoDi(imp, o.online), cod: o.stanza ? String(o.stanza).toUpperCase() : null, f0: 0 };
      if (inRete()) unaVoltaOggi("g." + ctx.g + "_" + ctx.m + "_s");   // (entrato nella saletta, o cerca una partita: comincia dopo)
      else comincia();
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
      if (spento() || !inRete() || !cod || ctx.g !== chiave(gid)) return;
      cod = String(cod).toUpperCase(); if (!ctx.cod) ctx.cod = cod;
      var st = stanza(cod); st.vf = 1;
      if (f === "gioco" && !st.s) { st.s = 1; salva(); comincia(); }
      else if (f === "lobby" && st.s) { st.s = 0; salva(); }
    } catch (e) {}
  }
  // partita finita (da premiaPartita: host, Bot e stesso telefono; chi entra all'arrivo di «__esito», con la stanza)
  function finita(gid, cod, classifica, soloSeCi) {
    try {
      if (spento() || !ctx || ctx.g !== chiave(gid)) return;
      var ora = Date.now();
      if (inRete()) {
        if (soloSeCi) {   // (chi entra: solo se nella classifica c'è il mio nome)
          var mio = cod && cuore.nomeStanza ? cuore.nomeStanza(cod) : "";
          if (mio && !(classifica || []).some(function (r) { return r && !r.bot && cuore.stessoNome(r.nome, mio); })) return;
        }
        var C = String(cod || ctx.cod || "?").toUpperCase(), st = stanza(C);
        if (!(st.s || (!st.vf && ora - (st.f0 || 0) > 60000))) return;   // (la stessa partita detta di nuovo, anche dopo una ricarica)
        st.s = 0; st.f0 = ora; salva();
        finisce();
        if (!cod) conta("g." + ctx.g + "_" + ctx.m + "_n");   // (le partite le conta chi le tiene)
        if (!M.eo) { M.eo = 1; conta("eo"); }
      } else {
        if (ora - (ctx.f0 || 0) < 15000) return;   // (risultato + fine della stessa partita)
        ctx.f0 = ora;
        finisce();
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
  function leggi() {   // (tutti i giorni dal primo: 4 letture al giorno contato)
    if (LETTI && Date.now() - LETTI.t < 60000) return Promise.resolve(LETTI.docs);
    var oggi = giorno(), da = PRIMO;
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
    if (/^app_/.test(k)) return "📲 Dentro l'app " + ({ tiktok: "TikTok", instagram: "Instagram" }[k.slice(4)] || k.slice(4));
    if (/^sito_/.test(k)) return "🌍 " + k.slice(5).replace(/_/g, ".");
    return k;
  }
  function num(v) { return cifre(Math.round(v || 0)); }
  // la percentuale: sotto il 10% con un decimale (7,5%); «—» se non c'è su cosa farla
  function perc(a, b) { if (!b) return "—"; var v = a * 100 / b; return (v > 0 && v < 9.95 ? v.toFixed(1).replace(".", ",").replace(",0", "") : String(Math.round(v))) + "%"; }
  var MESI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"], SETT = ["dom", "lun", "mar", "mer", "gio", "ven", "sab"];
  function dataCorta(g) { var p = g.split("-"); return +p[2] + " " + MESI[+p[1] - 1]; }
  function sett(g) { return new Date(msDi(g)).getUTCDay(); }
  function lunedi(g) { return piu(g, -((sett(g) + 6) % 7)); }
  var GRUPPI = [["tk", "TikTok"], ["ig", "Instagram"], ["gg", "Google e simili"], ["yt", "YouTube"], ["di", "Diretto o app"], ["am", "Link di un amico"], ["al", "Altro"]];
  var MODI = [["o", "🌐", "Con gli amici, ognuno dal suo telefono"], ["t", "🔎", "«Trova la partita»"], ["l", "📱", "Tutti sullo stesso telefono"], ["b", "🤖", "Contro i Bot"]];
  var DOVE_SALVA = { home: "Avviso nella prima schermata", profilo: "Dal Profilo", podio: "Dal podio", avviso: "Avviso al rientro", segno: "Dal segno sul Profilo" };

  function schermataNumeri(indietro) {
    var s = schermata({ icona: "📊", titolo: "Numeri", sotto: "Solo tu li vedi", indietro: indietro });
    s.classList.add("nu-pagina");
    var c = s._contenuto, scelta = 7, media = 7, gruppo = "", tempo = "g", grafico = "g", aperti = { imbuto: 1, tempo: 1 };
    var docs = null, oggi = giorno(), k = CAMPIONE > 1 ? CAMPIONE : 1, inizio = dal();
    var ora = el("span", { class: "nu-ora", text: "Un attimo…" });
    var bAgg = el("button", { class: "nu-agg", type: "button", text: "↻ Aggiorna", onclick: function () { LETTI = null; prendi(); } });
    var corpo = el("div", { class: "nu-corpo" });
    c.appendChild(el("div", { class: "nu-cima" }, [ ora, bAgg ])); c.appendChild(corpo);

    // ---- i conti ----
    function D(g) { return (docs && docs[g]) || {}; }
    function mm(g, campo) { return ((D(g).m || {})[campo] || 0) * k; }
    function giorni(da, a) { var l = []; for (var g = da; g <= a; g = piu(g, 1)) if (g >= PRIMO || docs[g]) l.push(g); return l; }   // (dal più vecchio)
    function ultimi(n, fino) { fino = fino || oggi; return giorni(piu(fino, 1 - n), fino); }
    function tot(lista, fn) { return lista.reduce(function (t, g) { return t + (fn(g) || 0); }, 0); }
    function campo(nome) { return function (g) { return (D(g)[nome] || 0) * k; }; }
    function campoM(nome) { return function (g) { return mm(g, nome); }; }
    function nuoviDa(g, gr) { var f = D(g).f || {}; if (!gr) return (D(g).n || 0) * k; return Object.keys(f).reduce(function (t, x) { return t + (gruppoDi(x) === gr ? f[x] : 0); }, 0) * k; }
    function passo(g, gr, p) { return gr ? mm(g, "i_" + gr + "_" + p) : GRUPPI.reduce(function (t, x) { return t + mm(g, "i_" + x[0] + "_" + p); }, 0); }
    function partite(g) { var G = D(g).g || {}; return Object.keys(G).reduce(function (t, x) { return t + (/_[olbt]_n$/.test(x) ? G[x] : 0); }, 0) * k; }
    function somme(lista) { var X = {}; lista.forEach(function (g) { somma(X, D(g)); }); return X; }

    // ---- i pezzi ----
    function tabella(testa, righe) {
      var t = el("table", { class: "nu-tab" });
      if (testa) t.appendChild(el("tr", null, testa.map(function (x, i) { return el("th", { text: x, class: i ? "n" : "" }); })));
      righe.forEach(function (r) { t.appendChild(el("tr", { class: r.cls || "" }, r.c.map(function (x, i) { return Array.isArray(x) ? el("td", { class: "n" }, [ el("span", { text: x[0] }), x[1] ? el("small", { text: x[1] }) : null ]) : el("td", { text: typeof x === "number" ? num(x) : String(x), class: i ? "n" : "" }); }))); });
      return t;
    }
    function nota(t) { return el("p", { class: "nu-nota", text: t }); }
    function sotto(t) { return el("div", { class: "nu-sotto", text: t }); }
    function levetta(voci, ora, fn, nome) {
      var d = el("div", { class: "nu-lev", role: "group", "aria-label": nome });
      voci.forEach(function (v) { d.appendChild(el("button", { type: "button", class: v[0] === ora ? "on" : "", "aria-pressed": v[0] === ora ? "true" : "false", text: v[1], onclick: function () { fn(v[0]); } })); });
      return d;
    }
    function riquadro(etichetta, valore, riga, extra) {
      return el("div", { class: "nu-q" + ((extra && extra.cls) || "") }, [
        el("div", { class: "nu-q-t" }, [ el("span", { text: etichetta }), extra && extra.lev ]),
        el("div", { class: "nu-q-v" }, [ el("b", { text: valore }), extra && extra.segno ]),
        el("small", { text: riga })
      ]);
    }
    function confronto(ora, prima) {
      if (!prima) return null;
      var v = Math.round((ora - prima) * 100 / prima);
      return el("span", { class: "nu-cfr" + (v > 0 ? " su" : v < 0 ? " giu" : ""), text: (v > 0 ? "▲ +" : v < 0 ? "▼ " : "= ") + cifre(v) + "%" });
    }
    // una riga con la barra: nome, numero, larghezza (0-1), una riga piccola
    function barra(nome, valore, largo, o) {
      o = o || {};
      return el("div", { class: "nu-b" + (o.cls || "") }, [
        el("div", { class: "nu-b-r" }, [ el("span", null, [ el("span", { text: nome }), o.lato ? el("small", { text: " " + o.lato }) : null ]), el("b", { text: valore }) ]),
        el("div", { class: "nu-b-f" }, [ el("i", { style: "width:" + Math.max(largo > 0 ? 1.5 : 0, Math.min(100, largo * 100)).toFixed(1) + "%" }) ]),
        o.giu ? el("small", { class: "nu-b-g", text: o.giu }) : null
      ]);
    }
    // una sezione che si apre e si chiude (nel titolo il riassunto, come una riga di giornale)
    function sezione(id, titolo, riassunto, riempi) {
      var d = el("details", { class: "nu-box", "data-id": id }), dentro = el("div", { class: "nu-dentro" }), pieno = false;
      d.appendChild(el("summary", null, [ el("b", { class: "nu-tit", text: titolo }), el("span", { class: "nu-ria", text: riassunto || "" }) ]));
      d.appendChild(dentro);
      function fai() { pieno = true; dentro.innerHTML = ""; riempi(dentro, fai); }
      if (aperti[id]) d.open = true;
      d.addEventListener("toggle", function () { aperti[id] = d.open ? 1 : 0; if (d.open && !pieno) fai(); });
      if (d.open) fai();
      return d;
    }

    // ---- 1) in alto: i riquadri grandi ----
    function riquadri(box) {
      box.innerHTML = "";
      var a = campo("a"), n = campo("n"), ieri = piu(oggi, -1), tutti = giorni(PRIMO < Object.keys(docs).sort()[0] ? PRIMO : (Object.keys(docs).sort()[0] || PRIMO), oggi);
      var ora7 = ultimi(media, ieri), pri = ultimi(media, piu(ieri, -media)), m1 = ora7.length ? tot(ora7, a) / ora7.length : 0, m0 = pri.length === media ? tot(pri, a) / media : 0;
      box.appendChild(riquadro("Giocatori al giorno", num(m1), "telefoni diversi, media " + (ora7.length < media ? "di " + ora7.length + " giorni" : "degli ultimi " + media + " giorni") + " fino a ieri" + (m0 ? " · confronto coi " + media + " prima" : ""),
        { cls: " largo", segno: confronto(m1, m0), lev: levetta([[7, "7 g"], [30, "30 g"]], media, function (v) { media = v; riquadri(box); }, "Media di") }));
      box.appendChild(riquadro("Oggi finora", num(a(oggi)), num(n(oggi)) + " nuovi"));
      var h = oraRoma(), hp = ("0" + ((+h + 23) % 24)).slice(-2), gp = +h ? oggi : ieri;
      box.appendChild(riquadro("In quest'ora", num(mm(oggi, "h_" + h)), "l'hanno aperta dalle " + (+h) + ":00 · l'ora prima " + num(mm(gp, "h_" + hp))));
      var rec = tutti.reduce(function (r, g) { return a(g) > a(r) ? g : r; }, tutti[0] || oggi);
      box.appendChild(riquadro("Record in un giorno", num(a(rec)), SETT[sett(rec)] + " " + dataCorta(rec)));
      box.appendChild(riquadro("Telefoni in tutto", num(tot(tutti, n)), "arrivati dal " + dataCorta(tutti[0] || oggi)));
      var rg = ultimi(7, piu(oggi, -2)), r1 = tot(rg, campo("r1")), ia = tot(rg, campo("ia"));
      box.appendChild(riquadro("Tornano il giorno dopo", perc(r1, ia), ia ? num(r1) + " su " + num(ia) + " nuovi di 7 giorni" : "ancora pochi dati"));
      var s7 = ultimi(7), ps = tot(s7, campoM("f")), n7 = tot(s7, campo("ia"));
      box.appendChild(riquadro("Profili salvati", num(ps), "in 7 giorni, su " + num(n7) + " nuovi"));
    }

    // ---- 2) l'imbuto ----
    var PASSI = [["n", "Telefoni nuovi"], ["a", "Hanno aperto l'app"], ["c", "Hanno cominciato una partita"], ["f", "L'hanno finita"], ["p", "Hanno salvato il profilo"]];
    function contiImbuto(lista, gr) { var o = { n: tot(lista, function (g) { return nuoviDa(g, gr); }) }; ["a", "c", "f", "p", "e"].forEach(function (p) { o[p] = tot(lista, function (g) { return passo(g, gr, p); }); }); return o; }
    function imbuto(b, rifai) {
      var per = ultimi(scelta), buoni = per.filter(function (g) { return g >= inizio; });
      var chip = el("div", { class: "nu-chip", role: "group", "aria-label": "Da dove arrivano" });
      [["", "Tutti"]].concat(GRUPPI).forEach(function (x) {
        chip.appendChild(el("button", { type: "button", class: x[0] === gruppo ? "on" : "", "aria-pressed": x[0] === gruppo ? "true" : "false", text: x[1], onclick: function () { gruppo = x[0]; rifai(); } }));
      });
      b.appendChild(chip);
      var nomeG = gruppo ? GRUPPI.filter(function (x) { return x[0] === gruppo; })[0][1] : "";
      if (!buoni.length) b.appendChild(nota("L'imbuto parte da chi arriva dal " + dataCorta(inizio) + ". Prima si contavano solo gli arrivi."));
      else {
        var I = contiImbuto(buoni, gruppo);
        PASSI.forEach(function (p) { b.appendChild(barra(p[1], num(I[p[0]]), I.n ? I[p[0]] / I.n : 0, { cls: p[0] === "p" ? " forte" : "", giu: p[0] === "n" ? "" : perc(I[p[0]], I.n) + " dei nuovi" })); });
        // il passo che perde più gente
        var peggio = null;
        PASSI.forEach(function (p, i) { if (!i || !I[PASSI[i - 1][0]]) return; var via = I[PASSI[i - 1][0]] - I[p[0]]; if (via > 0 && (!peggio || via > peggio.via)) peggio = { via: via, i: i }; });
        if (I.n >= 10 && peggio) b.appendChild(el("p", { class: "nu-buco", text: "Se ne perdono di più tra «" + PASSI[peggio.i - 1][1].toLowerCase() + "» e «" + PASSI[peggio.i][1].toLowerCase() + "»: " + num(peggio.via) + " su " + num(I[PASSI[peggio.i - 1][0]]) + "." }));
        if (I.e) b.appendChild(nota("Più " + num(I.e) + (I.e === 1 ? " entrato" : " entrati") + " con un profilo che avevano già."));
        if (buoni.length < per.length) b.appendChild(nota("Contati gli arrivi dal " + dataCorta(inizio) + ": prima questi passi non c'erano."));
        b.appendChild(sotto("Per provenienza"));
        b.appendChild(tabella(["Da dove", "Nuovi", "Comin.", "Finisc.", "Salvano"], GRUPPI.map(function (x) { var o = contiImbuto(buoni, x[0]); return { o: o, c: [x[1], o.n, perc(o.c, o.n), perc(o.f, o.n), perc(o.p, o.n)] }; })
          .filter(function (r) { return r.o.n; }).sort(function (x, y) { return y.o.n - x.o.n; })));
      }
      b.appendChild(el("div", { class: "nu-riga" }, [ sotto((tempo === "g" ? "Giorno per giorno" : "Settimana per settimana") + (nomeG ? " · " + nomeG : "")), levetta([["g", "Giorni"], ["s", "Settimane"]], tempo, function (v) { tempo = v; rifai(); }, "Dividi per") ]));
      var righe = [];
      function riga(nome, lista) {
        var tn = tot(lista, function (g) { return nuoviDa(g, gruppo); }), l2 = lista.filter(function (g) { return g >= inizio; }), o = contiImbuto(l2, gruppo);
        righe.push({ c: [nome, tn].concat(["c", "f", "p"].map(function (p) { return l2.length ? [num(o[p]), o.n ? perc(o[p], o.n) : ""] : "—"; })) });
      }
      if (tempo === "g") ultimi(14).reverse().forEach(function (g) { riga(g === oggi ? "oggi" : g === piu(oggi, -1) ? "ieri" : SETT[sett(g)] + " " + dataCorta(g), [g]); });
      else settimane(8).forEach(function (w) { riga(w.nome, w.giorni); });
      b.appendChild(tabella([tempo === "g" ? "Arrivati" : "Settimana", "Nuovi", "Comin.", "Finisc.", "Salvano"], righe));
      var X = somme(per).m || {}, dove = {};
      Object.keys(X).forEach(function (x) { var q = /^s([ad])_(.+)$/.exec(x); if (q) (dove[q[2]] = dove[q[2]] || { a: 0, d: 0 })[q[1]] += X[x] * k; });
      if (Object.keys(dove).length) {
        b.appendChild(sotto("Da dove salvano il profilo"));
        b.appendChild(tabella(["Punto", "Aprono", "Salvano"], Object.keys(dove).sort(function (x, y) { return dove[y].a - dove[x].a; }).map(function (x) { return { c: [DOVE_SALVA[x] || x, dove[x].a, [num(dove[x].d), dove[x].a ? perc(dove[x].d, dove[x].a) : ""]] }; })));
      }
      b.appendChild(nota("Ogni telefono conta nel giorno in cui è arrivato la prima volta, anche se comincia o salva nei giorni dopo (fino a " + IMBUTO_GIORNI + ")."));
    }
    function settimane(quante) {
      var l = [], lu = lunedi(oggi);
      for (var i = 0; i < quante; i++) { var da = piu(lu, -7 * i), a = piu(da, 6), gg = giorni(da, a > oggi ? oggi : a); if (!gg.length || a < PRIMO && !gg.some(function (g) { return docs[g]; })) break;
        var p1 = da.split("-"), p2 = a.split("-"); l.push({ da: da, corso: i === 0, giorni: gg, nome: (p1[1] === p2[1] ? +p1[2] : dataCorta(da)) + "–" + dataCorta(a) }); }
      return l;
    }

    // ---- 3) il grafico nel tempo ----
    function graficoTempo(b, rifai) {
      var giorniTutti = ultimi(30, piu(oggi, -1)), punti;
      if (grafico === "g") punti = giorniTutti.map(function (g) { return { x: dataCorta(g), v: campo("a")(g), t: SETT[sett(g)] + " " + dataCorta(g), n: campo("n")(g) }; });
      else punti = settimane(12).reverse().map(function (w) { var gg = w.giorni.filter(function (g) { return g < oggi; }); return { x: dataCorta(w.da), v: gg.length ? tot(gg, campo("a")) / gg.length : 0, t: w.nome + (w.corso ? " (in corso)" : ""), n: tot(gg, campo("n")), sett: 1 }; }).filter(function (p, i, l) { return i < l.length - 1 || p.v; });
      b.appendChild(el("div", { class: "nu-riga" }, [ nota(grafico === "g" ? "Giocatori al giorno, fino a ieri: tocca un punto" : "Media al giorno di ogni settimana: tocca un punto"), levetta([["g", "Giorni"], ["s", "Settimane"]], grafico, function (v) { grafico = v; rifai(); }, "Dividi per") ]));
      if (!punti.length) return b.appendChild(nota("Ancora nessun giorno finito."));
      var tela = el("div", { class: "nu-graf" }), leggenda = el("p", { class: "nu-letto", "aria-live": "polite" });
      b.appendChild(tela); b.appendChild(leggenda);
      var L = 0, sc = punti.length - 1;
      function scrivi() { var p = punti[sc]; leggenda.innerHTML = ""; leggenda.appendChild(el("b", { text: p.t })); leggenda.appendChild(document.createTextNode(" · " + num(p.v) + (p.sett ? " al giorno" : p.v === 1 ? " giocatore" : " giocatori") + " · " + num(p.n) + " nuovi")); }
      function disegna() {
        var w = Math.floor(tela.clientWidth); if (!w || w === L) return; L = w;
        var H = 170, sx = 34, dx = 8, su = 10, giu = 22, max = Math.max.apply(null, punti.map(function (p) { return p.v; })) || 1;
        var ord = Math.pow(10, Math.floor(Math.log(max / 3) / Math.LN10)), passoY = [1, 2, 2.5, 5, 10].map(function (x) { return x * ord; }).filter(function (x) { return x * 4 >= max && (x >= 1 && x % 1 === 0); })[0] || Math.max(1, Math.ceil(max / 3)), cima = Math.ceil(max / passoY) * passoY;
        sx = 10 + num(cima).length * 7;   // (i numeri a sinistra interi, anche 10.000)
        var X = function (i) { return punti.length === 1 ? (sx + w - dx) / 2 : sx + i * (w - sx - dx) / (punti.length - 1); }, Y = function (v) { return su + (1 - v / cima) * (H - su - giu); };
        var NS = "http://www.w3.org/2000/svg", nodo = function (t, a, x) { var e = document.createElementNS(NS, t); Object.keys(a).forEach(function (q) { e.setAttribute(q, a[q]); }); if (x != null) e.textContent = x; return e; };
        tela.innerHTML = "";
        var g = nodo("svg", { width: w, height: H, viewBox: "0 0 " + w + " " + H, role: "img", "aria-label": "Giocatori nel tempo, da " + punti[0].t + " a " + punti[punti.length - 1].t });
        for (var y = 0; y <= cima + 0.001; y += passoY) { g.appendChild(nodo("line", { x1: sx, x2: w - dx, y1: Y(y), y2: Y(y), class: "nu-g-riga" })); g.appendChild(nodo("text", { x: sx - 6, y: Y(y) + 4, "text-anchor": "end", class: "nu-g-t" }, num(y))); }
        var linea = punti.map(function (p, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(p.v).toFixed(1); }).join("");
        if (punti.length > 1) { g.appendChild(nodo("path", { d: linea + "L" + X(punti.length - 1).toFixed(1) + " " + Y(0) + "L" + X(0).toFixed(1) + " " + Y(0) + "Z", class: "nu-g-area" })); g.appendChild(nodo("path", { d: linea, class: "nu-g-linea" })); }
        var et = punti.length > 4 ? [0, Math.floor((punti.length - 1) / 2), punti.length - 1] : punti.map(function (p, i) { return i; });
        et.forEach(function (i) { g.appendChild(nodo("text", { x: X(i), y: H - 5, "text-anchor": punti.length === 1 ? "middle" : i === 0 ? "start" : i === punti.length - 1 ? "end" : "middle", class: "nu-g-t" }, punti[i].x)); });
        var asta = nodo("line", { y1: su, y2: H - giu, class: "nu-g-asta" }), tondo = nodo("circle", { r: 5, class: "nu-g-tondo" });
        g.appendChild(asta); g.appendChild(tondo);
        var segna = function () { asta.setAttribute("x1", X(sc)); asta.setAttribute("x2", X(sc)); tondo.setAttribute("cx", X(sc)); tondo.setAttribute("cy", Y(punti[sc].v)); scrivi(); };
        var tocco = function (e) { if (e.type === "pointermove" && e.pointerType !== "mouse" && !e.buttons) return; var r = g.getBoundingClientRect(), q = (e.clientX - r.left) * w / (r.width || w); var i = punti.length === 1 ? 0 : Math.round((q - sx) / ((w - sx - dx) / (punti.length - 1))); i = Math.max(0, Math.min(punti.length - 1, i)); if (i !== sc) { sc = i; segna(); } };
        g.addEventListener("pointerdown", tocco); g.addEventListener("pointermove", tocco);
        tela.appendChild(g); segna();
      }
      disegna();
      if (window.ResizeObserver) new ResizeObserver(disegna).observe(tela); else setTimeout(disegna, 60);
    }

    // ---- 4) tornano? (chi è arrivato: si contano solo i giorni che hanno avuto tutto il tempo di tornare) ----
    function tornano(b) {
      var l1 = ultimi(28, piu(oggi, -2)), l7 = ultimi(28, piu(oggi, -8)), l28 = ultimi(28, piu(oggi, -29));
      var b1 = l1.filter(function (g) { return g >= inizio; }), b7 = l7.filter(function (g) { return g >= inizio; });
      function cella(r, n) { return n ? [perc(r, n), num(r) + " su " + num(n)] : "presto"; }
      var ip = function (x) { return campoM("ip_" + x); }, tt = function (x) { return function (g) { return passo(g, "", x); }; };
      var righe = [ { c: ["Tutti", cella(tot(l1, campo("r1")), tot(l1, campo("ia"))), cella(tot(l7, campo("r7")), tot(l7, campo("ia")))] } ];
      righe.push({ c: ["👤 Ospiti", cella(tot(b1, tt("r1")) - tot(b1, ip("r1")), tot(b1, tt("a")) - tot(b1, ip("a"))), cella(tot(b7, tt("r7")) - tot(b7, ip("r7")), tot(b7, tt("a")) - tot(b7, ip("a")))] });
      righe.push({ c: ["💾 Col profilo", cella(tot(b1, ip("r1")), tot(b1, ip("a"))), cella(tot(b7, ip("r7")), tot(b7, ip("a")))] });
      GRUPPI.forEach(function (x) {
        var f = function (p) { return function (g) { return passo(g, x[0], p); }; }; if (!tot(b1, f("a"))) return;
        righe.push({ c: [x[1], cella(tot(b1, f("r1")), tot(b1, f("a"))), cella(tot(b7, f("r7")), tot(b7, f("a")))] });
      });
      b.appendChild(tabella(["Chi è arrivato", "Il giorno dopo", "Entro 7 giorni"], righe));
      var r28 = tot(l28, campo("r28")), n28 = tot(l28, campo("ia"));
      if (n28) b.appendChild(nota("Entro 28 giorni, tutti: " + perc(r28, n28) + " (" + num(r28) + " su " + num(n28) + ")."));
      b.appendChild(nota("«Col profilo» = l'hanno salvato lo stesso giorno in cui sono arrivati. Ospiti, profili e provenienza si contano per chi arriva dal " + dataCorta(inizio) + "."));
    }

    // ---- 5) da dove ----
    function daDoveVengono(b) {
      var per = ultimi(scelta), X = somme(per), m = X.m || {}, gr = GRUPPI.map(function (x) { return { nome: x[1], pres: (m["da_" + x[0]] || 0) * k, nuovi: tot(per, function (g) { return nuoviDa(g, x[0]); }) }; });
      if (m.da_xx) gr.push({ nome: "C'erano già da prima", pres: m.da_xx * k, nuovi: 0 });
      var conPres = gr.some(function (x) { return x.pres; }), max = Math.max.apply(null, gr.map(function (x) { return conPres ? x.pres : x.nuovi; })) || 1;
      gr = gr.filter(function (x) { return x.pres || x.nuovi; }).sort(function (x, y) { return conPres ? y.pres - x.pres : y.nuovi - x.nuovi; });
      b.appendChild(sotto(conPres ? "Chi gioca, da dove è arrivato la prima volta" : "I telefoni nuovi"));
      gr.forEach(function (x) { b.appendChild(barra(x.nome, num(conPres ? x.pres : x.nuovi), (conPres ? x.pres : x.nuovi) / max, { lato: conPres && x.nuovi ? num(x.nuovi) + " nuovi" : "" })); });
      if (!gr.length) b.appendChild(nota("Ancora nessuno."));
      var f = X.f || {}, fk = Object.keys(f).sort(function (x, y) { return f[y] - f[x]; });
      if (fk.length) { b.appendChild(sotto("I nuovi, link per link")); b.appendChild(tabella(null, fk.map(function (x) { return { c: [nomeFonte(x), f[x] * k] }; }))); }
      var pg = X.pg || {}, pk = Object.keys(pg).sort(function (x, y) { return pg[y] - pg[x]; });
      if (pk.length) { b.appendChild(sotto("Pagine per Google lette")); b.appendChild(tabella(null, pk.map(function (x) { return { c: ["«" + x.replace(/_/g, "-") + "»", pg[x] * k] }; }))); }
    }

    // ---- 6) quando ----
    function orePer(m) { var l = []; for (var h = 0; h < 24; h++) l.push((m["h_" + ("0" + h).slice(-2)] || 0) * k); return l; }
    function quando(b) {
      var m = somme(ultimi(scelta)).m || {}, ore = orePer(m), max = Math.max.apply(null, ore), sc = ore.indexOf(max);
      if (!max) return b.appendChild(nota("Le ore si contano dal 27 dicembre: ancora niente in questo periodo."));
      b.appendChild(sotto("A che ora aprono l'app (ora italiana)"));
      var letto = el("p", { class: "nu-letto", "aria-live": "polite" }), riga = el("div", { class: "nu-ore" });
      function scrivi() { letto.innerHTML = ""; letto.appendChild(el("b", { text: "ore " + sc })); letto.appendChild(document.createTextNode(" · " + num(ore[sc]) + (ore[sc] === 1 ? " apertura" : " aperture"))); [].forEach.call(riga.children, function (x, i) { x.classList.toggle("on", i === sc); }); }
      ore.forEach(function (v, h) { riga.appendChild(el("button", { type: "button", "aria-label": "ore " + h + ": " + num(v), onclick: function () { sc = h; scrivi(); } }, [ el("i", { style: "height:" + (v ? Math.max(2, v * 70 / max) : 0).toFixed(0) + "px" }), el("small", { text: h % 6 === 0 ? String(h) : "" }) ])); });
      b.appendChild(riga); b.appendChild(letto); scrivi();
      var tel = (m.d_t || 0) * k, pc = (m.d_c || 0) * k, inst = (m.d_i || 0) * k, t = tel + pc;
      b.appendChild(sotto("Con cosa"));
      b.appendChild(tabella(null, [ { c: ["📱 Telefono", num(tel) + " · " + perc(tel, t)] }, { c: ["💻 Computer", num(pc) + " · " + perc(pc, t)] }, { c: ["⬇️ Con l'app installata", num(inst) + " · " + perc(inst, t)] } ]));
    }

    // ---- 7) i giochi ----
    function contiGiochi(X) {
      var g = X.g || {}, o = {};
      Object.keys(g).forEach(function (x) { var p = x.split("_"), t = p.pop(), mo = p.pop(), id = p.join("_"); (o[id] = o[id] || {})[mo + t] = g[x] * k; });
      Object.keys(o).forEach(function (id) { var G = o[id]; G.c = G.f = G.n = 0; MODI.forEach(function (m) { G.c += G[m[0] + "c"] || 0; G.f += G[m[0] + "f"] || 0; G.n += G[m[0] + "n"] || 0; }); });
      return { G: o, ids: Object.keys(o).sort(function (x, y) { return o[y].c - o[x].c || (o[y].os || 0) - (o[x].os || 0); }) };
    }
    function iGiochi(b) {
      var X = somme(ultimi(scelta)), m = X.m || {}, C = contiGiochi(X), max = C.ids.length ? C.G[C.ids[0]].c || 1 : 1;
      if (m.q_x) {
        b.appendChild(sotto("Con chi giocano (" + num(m.q_x * k) + (scelta === 1 ? " persone)" : " persone, una al giorno)")));
        MODI.forEach(function (x) { var v = (m["q_" + x[0]] || 0) * k; b.appendChild(barra(x[1] + " " + x[2], num(v), v / (m.q_x * k), { giu: "" })); });
      }
      b.appendChild(sotto("Quale gioco cominciano, e quanti lo finiscono"));
      if (!C.ids.length) b.appendChild(nota("Ancora nessuna partita."));
      C.ids.forEach(function (id) {
        var G = C.G[id];
        b.appendChild(barra(nomeGioco(id), num(G.c), G.c / max, { giu: (G.c ? "finiscono " + num(G.f) + " · " + perc(G.f, G.c) : "solo in saletta: " + num((G.os || 0) + (G.ts || 0))) + MODI.filter(function (x) { return G[x[0] + "c"]; }).map(function (x) { return "  " + x[1] + " " + num(G[x[0] + "c"]) + "→" + num(G[x[0] + "f"]); }).join("") }));
      });
      C.ids.forEach(function (id) {   // 🎡 fin dove arrivano nei giochi a manche
        var G = C.G[id], usati = MODI.filter(function (x) { return G[x[0] + "m1"] || G[x[0] + "c"]; });
        if (!MODI.some(function (x) { return G[x[0] + "m1"]; })) return;
        var qui = function (t) { return usati.map(function (x) { return G[x[0] + t] || 0; }); };
        b.appendChild(sotto(nomeGioco(id) + ": fin dove arrivano"));
        b.appendChild(tabella(["Persone"].concat(usati.map(function (x) { return x[1]; })), [ { c: ["Cominciano"].concat(qui("c")) } ].concat([1, 2, 3, 4, 5].map(function (q) {
          return { c: [q < 5 ? "Finiscono la manche " + q : "Dalla quinta in poi"].concat(qui("m" + q)) }; }), [ { c: ["Arrivano alla classifica"].concat(qui("f")) } ])));
      });
      var pf = 0, po = 0, sal = 0, oc = 0;
      C.ids.forEach(function (id) { var G = C.G[id]; pf += G.n; po += G.on || 0; sal += G.os || 0; oc += G.oc || 0; });
      b.appendChild(sotto("In tutto"));
      b.appendChild(tabella(null, [ { c: ["Partite finite", pf] }, { c: ["… di cui online tra amici", po] }, { c: ["Entrati in una saletta online", sal] }, { c: ["… e la partita è cominciata", oc] },
        { c: ["Hanno finito la loro prima partita", (X.e1 || 0) * k] }, { c: ["Hanno finito la loro prima partita online", (X.eo || 0) * k] } ]));
      b.appendChild(nota("Fino al 27 dicembre «Trova la partita» della Mini Asta finiva tra «stesso telefono» 📱; ora ha il suo 🔎."));
    }
    function trovaPartita(b, tp) {
      var n = function (v) { return (v || 0) * k; }, via = [1, 2, 3, 4].map(function (q) { return n(tp["via_" + q]); });
      b.appendChild(tabella(null, [ { c: ["Ricerche", n(tp.cerca)] }, { c: ["Persone diverse che cercano (una al giorno)", n(tp.utenti)] }, { c: ["Partite partite: 1 · 2 · 3 · 4 persone vere", via.map(num).join(" · ")] }, { c: ["Finite", n(tp.fine)] },
        { c: ["«🔎 Un'altra partita» alla fine", n(tp.altra)] }, { c: ["Usciti prima del via", n(tp.annulla)] }, { c: ["Usciti a metà partita", n(tp.esce)] }, { c: ["Entrati al posto di un Bot", n(tp.posto_bot)] },
        { c: ["Due tavoli uniti in uno", n(tp.unione)] }, { c: ["Senza rete: coi Bot sul telefono", n(tp.senza_rete)] } ]));
    }

    // ---- 8) le settimane ----
    function contiSettimana(w) { var l = w.giorni; return { a: tot(l, campo("a")), n: tot(l, campo("n")), p: tot(l, campoM("f")), h: tot(l, campoM("min")) / 60, pf: tot(l, partite) }; }
    function leSettimane(b) {
      var W = settimane(8), conti = W.map(contiSettimana);
      W.forEach(function (w, i) {
        var x = conti[i], p = !w.corso && W[i + 1] && W[i + 1].giorni.length === 7 ? conti[i + 1] : null, C = contiGiochi(somme(w.giorni)), oreSi = w.giorni.some(function (g) { return g >= piu(inizio, -1); });
        b.appendChild(el("div", { class: "nu-set" }, [
          el("div", { class: "nu-set-t" }, [ el("b", { text: w.nome }), el("small", { text: w.corso ? "in corso" : "" }) ]),
          el("div", { class: "nu-set-q" }, [ [num(x.a), "presenze", confronto(x.a, p && p.a)], [num(x.n), "nuovi", confronto(x.n, p && p.n)], [num(x.p), "profili", confronto(x.p, p && p.p)], [oreSi ? num(x.h) + " h" : "—", "nell'app", confronto(x.h, p && p.h)] ].map(function (y) { return el("div", null, [ el("b", { text: y[0] }), el("small", { text: y[1] }), y[2] ]); })),
          (function () {
            var v = []; for (var d = 0; d < 7; d++) { var g = piu(w.da, d); v.push(g > oggi || (g < PRIMO && !docs[g]) ? null : campo("a")(g)); }
            var mx = Math.max.apply(null, v.map(function (z) { return z || 0; })) || 1;
            return el("div", { class: "nu-set-b" }, v.map(function (z, d) { return el("div", null, [ el("small", { text: z == null ? "" : num(z) }), el("i", { style: "height:" + (z ? Math.max(2, z * 34 / mx) : 0).toFixed(0) + "px" }), el("small", { text: "LMMGVSD".charAt(d) }) ]); }));
          })(),
          nota((function () {
            var l = w.giorni.filter(function (g) { return g <= piu(oggi, -2); }), r = tot(l, campo("r1")), ia = tot(l, campo("ia"));
            return (ia ? "Tornati il giorno dopo " + num(r) + " su " + num(ia) + " (" + perc(r, ia) + ") · " : "") + num(x.pf) + " partite finite" + (C.ids.length && C.G[C.ids[0]].c ? " · più avviato " + nomeGioco(C.ids[0]) : "");
          })())
        ]));
      });
    }

    // ---- 9) l'ingresso e giorno per giorno (le tabelle di prima) ----
    function ingresso(b) {
      var m = somme(ultimi(scelta)).m || {}, n = function (v) { return (v || 0) * k; }, fermi = Math.max(0, n(m.v) - n(m.f) - n(m.e) - n(m.o) + n(m.s));   // (chi salva da ospite è già tra «Profilo fatto»)
      b.appendChild(tabella(null, [ { c: ["Hanno visto «Come ti chiami?»", n(m.v)] }, { c: ["Giocano da ospiti (solo il nome)", n(m.o)] }, { c: ["… ospiti che poi salvano il profilo", n(m.s)] }, { c: ["Profilo fatto (tutti)", n(m.f)] },
        { c: ["Entrati col profilo che avevano", n(m.e)] }, { c: ["Fermi lì (non sono entrati)", fermi], cls: fermi ? "male" : "" } ]));
    }
    function giornoPerGiorno(b) {
      b.appendChild(tabella(["Giorno", "Nuovi", "Nell'app", "Profili", "Partite"], ultimi(28).reverse().map(function (g, i) { return { c: [i === 0 ? "oggi" : i === 1 ? "ieri" : SETT[sett(g)] + " " + dataCorta(g), campo("n")(g), campo("a")(g), mm(g, "f"), partite(g)] }; })));
    }

    // ---- la pagina ----
    var alto = el("div", { class: "nu-qq" }), schede = el("div", { class: "nu-schede", role: "group", "aria-label": "Periodo" }), sezioni = el("div");
    [[1, "Oggi"], [7, "7 giorni"], [28, "28 giorni"]].forEach(function (x) {
      schede.appendChild(el("button", { class: "nu-scheda" + (x[0] === scelta ? " on" : ""), type: "button", "data-n": String(x[0]), text: x[1], onclick: function () {
        scelta = x[0]; [].forEach.call(schede.children, function (y) { y.classList.toggle("on", y.getAttribute("data-n") === String(scelta)); });
        leSezioni();
      } }));
    });
    function leSezioni() {
      sezioni.innerHTML = "";
      var per = ultimi(scelta), X = somme(per), m = X.m || {}, buoni = per.filter(function (g) { return g >= inizio; }), I = contiImbuto(buoni, "");
      sezioni.appendChild(sezione("imbuto", "Chi arriva e chi resta", I.n ? num(I.n) + " nuovi → " + num(I.p) + (I.p === 1 ? " profilo" : " profili") : num(X.n * k) + " nuovi", imbuto));
      var ie = campo("a")(piu(oggi, -1));
      sezioni.appendChild(sezione("tempo", "Giocatori nel tempo", "ieri " + num(ie), graficoTempo));
      var l1 = ultimi(28, piu(oggi, -2));
      sezioni.appendChild(sezione("tornano", "Tornano?", perc(tot(l1, campo("r1")), tot(l1, campo("ia"))) + " il giorno dopo", tornano));
      var gr = GRUPPI.map(function (x) { return [x[1], tot(per, function (g) { return nuoviDa(g, x[0]); })]; }).sort(function (x, y) { return y[1] - x[1]; });
      sezioni.appendChild(sezione("dove", "Da dove", gr[0][1] ? "più nuovi da " + gr[0][0] : "", daDoveVengono));
      var ore = orePer(m), mo = Math.max.apply(null, ore);
      sezioni.appendChild(sezione("quando", "Quando e con cosa", mo ? "più gente alle " + ore.indexOf(mo) : "", quando));
      var C = contiGiochi(X);
      sezioni.appendChild(sezione("giochi", "I giochi", C.ids.length ? nomeGioco(C.ids[0]) : "", iGiochi));
      var tp = {};   // 🔎 «Trova la partita» della Mini Asta (19 dic 2026; dal 21 dic in m.tp_…, la regola di Firebase non vuole «tp»)
      Object.keys(X.tp || {}).forEach(function (x) { tp[x] = (tp[x] || 0) + X.tp[x]; });
      Object.keys(m).forEach(function (x) { if (/^tp_/.test(x)) tp[x.slice(3)] = (tp[x.slice(3)] || 0) + m[x]; });
      if (Object.keys(tp).length) sezioni.appendChild(sezione("trova", "Trova la partita", num((tp.utenti || 0) * k) + " persone", function (b) { trovaPartita(b, tp); }));
      var W0 = settimane(1)[0]; sezioni.appendChild(sezione("settimane", "Settimane", W0 ? "questa: " + num(tot(W0.giorni, campo("a"))) + " presenze" : "", leSettimane));
      sezioni.appendChild(sezione("ingresso", "Il primo ingresso", num((m.v || 0) * k) + " l'hanno visto", ingresso));
      sezioni.appendChild(sezione("giorni", "Giorno per giorno", "", giornoPerGiorno));
      sezioni.appendChild(el("p", { class: "nu-nota fine", text: "Contano tutti tranne te, le prove e i robot. Niente nomi: solo dei «+1» per giorno. Fino al 21 dicembre qualche telefono non riusciva a mandare i suoi." + (CAMPIONE > 1 ? " Si conta 1 telefono su " + CAMPIONE + ": i numeri sono già moltiplicati." : "") }));
    }
    function disegna() {
      corpo.innerHTML = ""; oggi = giorno();
      riquadri(alto); leSezioni();
      corpo.appendChild(alto); corpo.appendChild(schede); corpo.appendChild(sezioni);
    }
    function prendi() {
      bAgg.disabled = true;
      leggi().then(function (d) {
        docs = d; bAgg.disabled = false; ora.textContent = "Aggiornato alle " + new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }); disegna();
      }, function (e) {
        bAgg.disabled = false;
        var negata = e && /permission/i.test(String(e.code || e.message || ""));
        if (docs) { ora.textContent = "Non si aggiorna: controlla la rete"; return; }
        ora.textContent = ""; corpo.innerHTML = "";
        corpo.appendChild(el("p", { class: "modulo-nota", text: negata ? "Firebase non fa leggere i numeri: manca la regola «numeri» (vedi docs/regole-comuni.md, «📊 I numeri»)." : "Non riesco a leggere i numeri: controlla la rete e riprova." }));
      });
    }
    prendi();
    mostra(s);
  }

  // ---- all'avvio del file ----
  if (NUMERI) try {
    avvolgi("crea", "m.f"); avvolgi("accedi", "m.e");
    if (window.SGNube && SGNube.onCambio) SGNube.onCambio(function () {
      try {
        if (!puoi()) return;
        if (ePadrone()) return spegni();
        if (chiSo && SGNube.profilo && SGNube.profilo()) { unaVoltaOggi("ap"); conProfilo(); }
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
  window.SGNumeri = { acceso: function () { return NUMERI; }, memoria: function () { carica(); return JSON.parse(JSON.stringify(M)); }, giorno: giorno, manda: function (fine) { manda(!!fine); }, _ctx: function () { return ctx; },
    _gruppo: gruppoDi, _scorda: function () { LETTI = null; }, _minuti: function (n) { oggiMinuti(); M.mi.n += n; salva(); } };
})();
