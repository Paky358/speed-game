/* 📊 (13 dic 2026) I NUMERI ANONIMI nelle pagine per Google (sito/giochi/…): chi legge la pagina di un gioco.
   È il fratello piccolo di js/cuore/numeri.js (stessa memoria «sg-numeri» del telefono, stesso foglio del giorno):
   - un telefono mai visto diventa «nuovo» con la fonte «pagina per Google X» (se poi apre l'app non è nuovo di nuovo);
   - la pagina letta si conta una volta al giorno a testa.
   Fuori escono solo dei «+1»: niente nomi, niente codici del telefono, niente cookie. Non contano il proprietario,
   le prove (fuori da revelhouse.it), i browser comandati e i robot. Se qualcosa si rompe, la pagina non se ne accorge. */
(function () {
  "use strict";
  var NUMERI = true, CAMPIONE = 1, PEZZI = 4;   // (gli stessi di js/cuore/numeri.js)
  var K = "sg-numeri", PROGETTO = "speed-game-33c5b", CHIAVE = "AIzaSyCxCbBMyn8Y_Xjfl2raDwGw-YmfgVeZj4g";
  var ROBOT = /googlebot|bingbot|yandex|baiduspider|duckduckbot|applebot|petalbot|ahrefs|semrush|mj12bot|crawl|spider|slurp|lighthouse|headless|inspectiontool|pagespeed|facebookexternalhit|bot\/|bot;|\bbot\b/i;
  // parte DOPO che la pagina è comparsa e si è caricata (un secondo e mezzo dopo, quando il telefono è libero): non rallenta niente
  function quando(fn) {
    var via = function () { setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(fn, { timeout: 3000 }); else fn(); }, 1500); };
    if (document.readyState === "complete") via(); else window.addEventListener("load", via);
  }
  quando(function () {
  try {
    var P = window.__numeriProva || null;
    if (!NUMERI) return;
    if (!P && (!/^(www\.)?revelhouse\.it$|^paky358\.github\.io$/i.test(location.hostname) || navigator.webdriver || ROBOT.test(navigator.userAgent || ""))) return;
    var m = location.pathname.match(/\/giochi\/([a-z0-9-]+)\/?(index\.html)?$/), pagina = m ? m[1] : (/\/giochi\/?(index\.html)?$/.test(location.pathname) ? "tutti" : null);
    if (!pagina) return;
    var chiave = pagina.replace(/[^a-z0-9]+/g, "_").slice(0, 30);
    try { var ult = JSON.parse(localStorage.getItem("sg-ultimo-profilo") || "null"); if (ult && /^\s*il pappone\s*$/i.test(ult.nome || "")) return; } catch (e) {}
    var M = null; try { M = JSON.parse(localStorage.getItem(K) || "null"); } catch (e) {}
    var nuovoM = !M || typeof M !== "object";
    if (nuovoM) {
      M = {};
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i) || ""; if (/^sg-/.test(k) || /^firebase:/.test(k)) { M.o = 1; break; } }   // (usava già l'app: non è nuovo)
    }
    if (M.no) return;
    if (M.s == null) M.s = Math.floor(Math.random() * PEZZI);
    if (M.c == null) M.c = Math.random() < 1 / CAMPIONE ? 1 : 0;
    if (!M.c) { localStorage.setItem(K, JSON.stringify(M)); return; }
    var d = new Date(), oggi;
    try { oggi = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit" }).format(d); }
    catch (e) { oggi = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
    var campi = {};
    if (!M.p && !M.o) { M.p = oggi; M.u = oggi; M.f = "gp_" + chiave; campi.n = 1; campi["f." + M.f] = 1; }
    if (!M.d || M.d.g !== oggi) M.d = { g: oggi, k: {} };
    if (!M.d.k["pg." + chiave]) { M.d.k["pg." + chiave] = 1; campi["pg." + chiave] = 1; }
    localStorage.setItem(K, JSON.stringify(M));
    if (!Object.keys(campi).length) return;
    if (P && P.manda) { P.manda((function () { var o = {}; o[oggi] = campi; return o; })(), M.s, true); return; }
    var nome = "projects/" + PROGETTO + "/databases/(default)/documents/numeri/" + oggi + "_" + M.s;
    fetch("https://firestore.googleapis.com/v1/projects/" + PROGETTO + "/databases/(default)/documents:commit?key=" + CHIAVE, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, credentials: "omit", keepalive: true,
      body: JSON.stringify({ writes: [ { update: { name: nome, fields: {} }, updateMask: { fieldPaths: [] },
        updateTransforms: Object.keys(campi).map(function (c) { return { fieldPath: c, increment: { integerValue: String(campi[c]) } }; }) } ] })
    }).catch(function () {});
  } catch (e) {}
  });
})();
