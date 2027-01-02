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
   - La pagina «📊 Numeri» (js/numeri-pagina.js) la vede solo IL PAPPONE (Profilo, o revelhouse.it/#numeri): la regola di Firebase la fa leggere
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
  var el = cuore.el, schermata = cuore.schermata, mostra = cuore.mostra, eProprietario = cuore.eProprietario;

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
  function conta(campo, g, zitto) {   // (zitto = non fa partire un invio suo: viaggia col primo che parte)
    if (spento()) return;
    g = g || giorno();
    var q = M.q[g] = M.q[g] || {};
    q[campo] = (q[campo] || 0) + 1;
    salva(); if (!zitto) programma();
  }
  function oggiSegni() { var g = giorno(); if (!M.d || M.d.g !== g) M.d = { g: g, k: {} }; return M.d.k; }
  function unaVoltaOggi(campo, zitto) {
    if (spento()) return;
    var k = oggiSegni(); if (k[campo]) return;
    k[campo] = 1; conta(campo, null, zitto);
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
        mezzi = 0; oggiMinuti(); M.mi.n++;
        if (adessoSu()) { var hh = oraRoma(); M.mi.h = M.mi.h || {}; M.mi.h[hh] = (M.mi.h[hh] || 0) + 1; }   // (🟢 i minuti di ogni ora: minuti ÷ 60 = quante persone insieme, in media)
        salva();
      } catch (e) {}
    }, 30000);
  }
  function oggiMinuti() { var g = giorno(); if (!M.mi) M.mi = { g: g, n: 0 }; if (M.mi.g !== g) { minutiInCoda(); M.mi = { g: g, n: 0 }; } }
  function minutiInCoda() {
    if (!M.mi || !(M.mi.n > 0)) return;
    var q = M.q[M.mi.g] = M.q[M.mi.g] || {}; q["m.min"] = (q["m.min"] || 0) + M.mi.n; M.mi.n = 0;
    Object.keys(M.mi.h || {}).forEach(function (h) { q["m.mh_" + h] = (q["m.mh_" + h] || 0) + M.mi.h[h]; }); M.mi.h = null;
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
          adessoParte();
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
  // (28 dic 2026) massimo = l'ultimo numero contato (di partenza 5). Con numeriPunto un punto col suo nome («ruota», «pimirino»…): solo
  // lettere e numeri. Non fanno partire invii loro: viaggiano col primo che parte (di solito quando l'app va in secondo piano)
  function manche(gid, n, massimo) { if (n >= 1) punto(gid, "m" + Math.min(massimo || 5, Math.floor(n))); }
  function punto(gid, p) {
    try {
      p = String(p || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20);
      if (p.length < 2 || spento() || !ctx || ctx.g !== chiave(gid)) return;   // (una lettera sola è di s, c, f, n)
      unaVoltaOggi("g." + ctx.g + "_" + ctx.m + "_" + p, true);
    } catch (e) {}
  }

  // =========================================================
  //  🟢 ADESSO (27 dic 2026, il proprietario: «quante persone online ci sono in ogni momento»). ACCESO dal 2 gen 2027; con ADESSO vuoto è spento.
  //  Una bacheca a parte (Firebase Realtime Database: non consuma i salvataggi di profili e punti): ogni telefono con l'app davanti ci
  //  lascia un biglietto { t ora del server, s dove sta, g gioco, m modo, v tavolo } sotto un numero a caso, nuovo a ogni apertura e mai
  //  salvato; lo rinnova ogni 90 secondi, lo cambia quando comincia una partita e lo toglie quando l'app va in secondo piano. Niente
  //  nomi, niente codici del telefono. Un biglietto fermo da più di 200 secondi non conta. Li legge solo IL PAPPONE.
  //  Regola da incollare, costi e accensione: docs/regole-comuni.md («🟢 Adesso»).
  // =========================================================
  var ADESSO = "https://speed-game-33c5b-default-rtdb.europe-west1.firebasedatabase.app";   // l'indirizzo della bacheca; "" = spento
  var ADESSO_OGNI = 90000;
  var AD = { id: "", ult: "", t: 0, no: 0, dentro: false };
  function adessoSu() { var P = prova(); return !!(P ? P.adesso : ADESSO); }   // (nelle prove MAI la bacheca vera: solo quella finta, se c'è)
  function siglaTavolo(cod) { var h = 2166136261; String(cod).split("").forEach(function (c) { h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; }); return h.toString(36).slice(0, 6); }
  // dove sta questo telefono: s = "app" (gira nell'app) / "sala" (saletta o Sala) / "cerca" (Trova la partita, si aspetta) / "gioco"
  function doveSono() {
    var P = cuore.partitaCorrente, dentro = !!(P && P.viva && P.viva() && P.vista && document.body.contains(P.vista));
    if (dentro && ctx) {
      var st = (ctx.cod && M.st[ctx.cod]) || {}, via = !inRete() || !!st.s || (ctx.m === "t" && !!st.f0), o = { s: via ? "gioco" : ctx.m === "t" ? "cerca" : "sala", g: ctx.g, m: ctx.m };
      if (via && ctx.m === "t" && ctx.cod) o.v = siglaTavolo(ctx.cod);   // (chi ha la stessa sigla sta allo stesso tavolo: la stanza non si legge)
      return o;
    }
    return { s: cuore.sala || cuore.salaG ? "sala" : "app" };
  }
  function biglietto(metodo, dati) {
    var P = prova();
    if (P && P.adesso) { P.adesso(metodo, AD.id, dati); return; }
    var corpo = null; if (dati) { dati.t = { ".sv": "timestamp" }; corpo = JSON.stringify(dati); }
    fetch(ADESSO + "/adesso/" + AD.id + ".json?" + (metodo === "PUT" ? "print=silent&" : "") + "x-http-method-override=" + metodo,
      { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, credentials: "omit", keepalive: true, body: corpo })
      .then(function (r) { AD.no = r.ok ? 0 : AD.no + 1; }, function () {});
  }
  function adessoGiro() {
    try {
      if (!chiSo || spento() || AD.no >= 3) return;   // (tre rifiuti di fila: le righe non ci sono, si smette fino alla prossima apertura)
      var d = doveSono(), ora = Date.now();
      if (document.visibilityState === "hidden" || ora - toccata > (d.s === "gioco" ? 1200000 : 600000)) return adessoVia();
      var k = JSON.stringify(d);
      if (AD.dentro && k === AD.ult && ora - AD.t < ADESSO_OGNI) return;
      if (AD.dentro && ora - AD.t < 4000) return;   // (mai a raffica)
      AD.dentro = true; AD.ult = k; AD.t = ora; biglietto("PUT", d);
    } catch (e) {}
  }
  function adessoVia() { if (!AD.dentro) return; AD.dentro = false; AD.ult = ""; try { biglietto("DELETE", null); } catch (e) {} }
  function adessoParte() {
    if (!adessoSu() || AD.id) return;
    for (var i = 0; i < 16; i++) AD.id += "abcdefghijkmnpqrstuvwxyz23456789".charAt(Math.floor(Math.random() * 32));
    setInterval(adessoGiro, 3000); adessoGiro();
    window.addEventListener("pagehide", adessoVia);
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") adessoVia(); else { toccata = Date.now(); adessoGiro(); } });
  }

  // =========================================================
  //  📊 LA PAGINA DEI NUMERI (solo IL PAPPONE): sta in js/numeri-pagina.js, il pezzo «numeri» che scarica solo lui
  // =========================================================
  function schermataNumeri(indietro) {
    if (cuore.numeriPagina) return cuore.numeriPagina(indietro);
    var s = schermata({ icona: "📊", titolo: "Numeri", sotto: "Un attimo…", indietro: indietro }); mostra(s);
    cuore.caricaPezzo("numeri").then(function () { if (s.isConnected) cuore.numeriPagina(indietro); }, function () { if (s.isConnected) s._contenuto.appendChild(el("p", { class: "modulo-nota", text: "La pagina non arriva: controlla la rete e riprova." })); });
  }
  // revelhouse.it/#numeri: la apre da sola (per tenerla aperta sul computer); ricaricando la pagina resta lì finché non si tocca ‹
  var K_PAG = "sg-numeri-pag", VOGLIO = false;
  try { VOGLIO = /^#numeri$/i.test(location.hash) || sessionStorage.getItem(K_PAG) === "1"; } catch (e) {}
  function apriDaSola() {
    if (!VOGLIO) return;
    var t0 = Date.now();
    (function guarda() {
      try {
        if (eProprietario && eProprietario() && document.querySelector(".home")) { VOGLIO = false; return schermataNumeri(function () { cuore.tornaHome(); }); }
      } catch (e) {}
      if (Date.now() - t0 < 30000) setTimeout(guarda, 300); else VOGLIO = false;
    })();
  }

  // ---- all'avvio del file ----
  if (NUMERI) try {
    apriDaSola();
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
  cuore.numeriPunto = NUMERI ? punto : function () {};
  // 📣 (28 dic 2026) i tocchi sui segni dei nostri social nella prima schermata: m.so_ig / so_tk / so_yt, ogni tocco un «+1»
  cuore.numeriSocial = NUMERI ? function (k) { if (/^(ig|tk|yt)$/.test(k)) conta("m.so_" + k, null, true); } : function () {};
  // 🔎 (19 dic 2026, chat «Trova la partita») i conti di «Trova la partita» della Mini Asta: tp_cerca, tp_utenti (una volta al giorno),
  // tp_via_1…tp_via_4 (partite partite con N persone vere), tp_fine, tp_altra («Un'altra partita»), tp_esce, tp_unione, tp_posto_bot,
  // tp_senza_rete, tp_annulla. Solo «+1», come gli altri (nel foglio del giorno sotto «tp»: la pagina li mostra nel riquadro «🔎 Trova la partita»)
  cuore.numeriTrova = NUMERI ? function (campo, una) { var m = /^tp_([a-z0-9_]{1,20})$/.exec(String(campo)); if (!m) return; if (una) unaVoltaOggi("m.tp_" + m[1]); else conta("m.tp_" + m[1]); } : function () {};
  cuore.schermataNumeri = schermataNumeri;
  // (per la pagina: gli aiuti che servono anche a lei)
  cuore.numeriAiuti = { prova: prova, giorno: giorno, msDi: msDi, piu: piu, dal: dal, gruppoDi: gruppoDi, oraRoma: oraRoma, siglaTavolo: siglaTavolo, adessoSu: adessoSu,
    PRIMO: PRIMO, CAMPIONE: CAMPIONE, IMBUTO_GIORNI: IMBUTO_GIORNI, K_PAG: K_PAG, adesso: function () { return ADESSO; } };
  // (le prove: la memoria e il giorno)
  window.SGNumeri = { acceso: function () { return NUMERI; }, memoria: function () { carica(); return JSON.parse(JSON.stringify(M)); }, giorno: giorno, manda: function (fine) { manda(!!fine); }, _ctx: function () { return ctx; },
    _gruppo: gruppoDi, _scorda: function () { if (cuore.numeriScorda) cuore.numeriScorda(); }, _minuti: function (n) { oggiMinuti(); M.mi.n += n; salva(); }, _dove: doveSono, _giro: adessoGiro };
})();
