// RIPASSO della 🎡 Ruota Fortunata (15 dic 2026, chat del ripasso avviata dal Cervello). NON cambia il gioco.
// Una partita intera giocata da sola (online, contro i Bot o sullo stesso telefono) con:
//  - foto di OGNI telefono scelto a ogni cambio di schermata (W.scatta, da foto.js), più i momenti speciali;
//  - W.__ripFasi: il cronometro delle fasi (chi tiene la partita), W.__ripAtt: cosa fa ogni giocatore ogni 250 ms
//    (gioca / prenota / legge / lasò = può solo bloccare «La so!» / guarda);
//  - W.__ripGuai: tagli, cose fuori, scorrimento, numeri senza punto, lampeggi (tanti nodi rifatti), spoiler nella foto online;
//  - W.__ripVib: le vibrazioni (fase, schema), W.__ripNote: ricariche, uscite, cambio di chi tiene la partita, tempi di attesa.
// Si carica dopo copione-prova.js e preferiti/ruota2.js (la spia delle regole: apriTel(nome, { spiaRv: true }), w.__impR).
// W.__pfOpz = { nome, modo: "online"|"bot"|"stesso", amici:[nomi che giocano], guarda:[nomi col link «guarda»],
//   tardi:{nome, manche}, ricarica:{nome, fase, manche}, esce:{nome, manche, via ms}, cambiaHost:{manche},
//   fermo:{nome, fasi:[...], manche} (una volta non tocca niente: misura quanto aspetta la partita), indietro:{nome, manche},
//   misure:{nome:[L,A]}, foto:[nomi], imp:{…regole}, lunghe:true (solo frasi da 3-4 righe), nBot, x0, ms, ritmo:{min,max} }
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(p) { throw new Error("NO: " + p); }
  if (!W.scatta) W.scatta = async function () {};
  W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  var VOC = "AEIOU", CONS = "BCDFGHJKLMNPQRSTVWXYZ";
  function base(ch) { return { "À": "A", "È": "E", "É": "E", "Ì": "I", "Ò": "O", "Ù": "U" }[ch] || ch; }
  function vis(e) { if (!e || !e.getClientRects().length) return false; var r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; var w = e.ownerDocument.defaultView, cs = w.getComputedStyle(e); return cs.visibility !== "hidden" && +cs.opacity > 0.05; }
  function tocca(w, b) {
    if (!w || !b) return false;
    var Ev = w.PointerEvent || w.MouseEvent;
    ["pointerdown", "pointerup"].forEach(function (t) { b.dispatchEvent(new Ev(t, { bubbles: true, cancelable: true, pointerId: 5, pointerType: "touch", isPrimary: true })); });
    b.click(); return true;
  }
  function tasto(w, re) { return w && [].find.call(w.document.querySelectorAll(".ru-azioni button, .ru-scrivi-riga button, .ru-form button, .ru-prenoti button, .ru-spg button, button"), function (b) { return re.test(b.textContent) && !b.disabled && b.getClientRects().length > 0; }) || null; }
  function lettera(w, L) { return w && [].find.call(w.document.querySelectorAll(".ru-qwerty .ru-btn.lettera, .ru-azioni .ru-btn.lettera"), function (b) { return b.textContent === L && !b.disabled && b.getClientRects().length > 0; }) || null; }
  function Pdi(w) { return w && w.__RUOTA && w.__RUOTA.ultima; }
  function ordineCaselle(w, tab) { var R = w.__RUOTA, o = R && R.ordineBuchi ? R.ordineBuchi(tab) : null, b = []; for (var i = 0; i < tab.length; i++) if (tab.charAt(i) === "_") b.push(i); return o ? o.map(function (k) { return b[k]; }) : b; }
  async function scrivi(w, frase, tab) {
    var cc = ordineCaselle(w, tab);
    for (var k = 0; k < cc.length; k++) { var b = lettera(w, base(frase.charAt(cc[k]))); if (!b) return false; tocca(w, b); await W.dorme(140); }
    var ok = tasto(w, /✓ Risolvi|Risolvo|✓/); if (!ok) return false;
    tocca(w, ok); return true;
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  // ---- cosa fa un giocatore adesso (dal suo schermo) ----
  function statoTel(w) {
    try {
      var d = w.document;
      if (vis(d.querySelector(".ru-spg.on"))) return "legge";
      if (vis(d.querySelector(".ru-alto.tocca .ru-piatto-alto"))) return "gioca";
      var kb = d.querySelector(".ru-qwerty"); if (kb && vis(kb) && [].some.call(kb.querySelectorAll(".ru-btn"), function (b) { return !b.disabled && vis(b); })) return "gioca";
      var az = [].filter.call(d.querySelectorAll(".ru-azioni button"), function (b) { return !b.disabled && vis(b) && !b.classList.contains("segreta") && !b.closest(".ru-facc"); });
      if (az.some(function (b) { return /PRENOTO|🔔/.test(b.textContent); })) return "prenota";
      if (az.some(function (b) { return /Risolvi|Compro|Gioco|Express|Mistero|Risolvo|Mi fermo/.test(b.textContent); })) return "gioca";
      var seg = d.querySelector(".segreta"); if (seg && !seg.disabled && vis(seg)) return "laso";
      return "guarda";
    } catch (e) { return "guarda"; }
  }
  // ---- i guai di uno schermo: tagliato, fuori, ruota sopra, scorre, numeri senza punto, «Tocca» sul computer ----
  function guai(w) {
    var d = w.document, pb = [];
    try {
      var tx = (d.body.innerText || "").replace(/\s+/g, " ").trim();
      d.querySelectorAll(".ru-sopra *, .ru-azioni *, .ru-qwerty .ru-btn, .ru-stato, .ru-msg, .ru-cat, .ru-striscia *, .stp-chip, .stp-chip *, .ru-quadro *, .ru-punti *, .ru-spg *, .ru-fm *, .ru-classifica *, .st-vista *").forEach(function (e) {
        if (!vis(e) || !e.childElementCount && !e.textContent.trim()) return;
        var r = e.getBoundingClientRect(), cs = w.getComputedStyle(e);
        if (r.right > w.innerWidth + 1 || r.left < -1 || r.bottom > w.innerHeight + 1 || r.top < -1) pb.push("FUORI " + String(e.className || e.tagName).split(" ")[0] + "«" + e.textContent.trim().slice(0, 18) + "»");
        else if (!e.childElementCount && e.scrollWidth > e.clientWidth + 2 && /hidden|clip|ellipsis/.test(cs.overflow + cs.overflowX + cs.textOverflow)) pb.push("TAGLIATO " + String(e.className || e.tagName).split(" ")[0] + "«" + e.textContent.trim().slice(0, 18) + "»");
      });
      var al = d.querySelector(".ru-alto.on .ru-piatto-alto");
      if (al && vis(al)) {
        var a = al.getBoundingClientRect();
        d.querySelectorAll(".ru-stato, .ru-msg, .ru-tab, .ru-cat, .ru-azioni button, .ru-qwerty, .stp-chip").forEach(function (e) { if (!vis(e)) return; var r = e.getBoundingClientRect(), ix = Math.min(a.right, r.right) - Math.max(a.left, r.left), iy = Math.min(a.bottom, r.bottom) - Math.max(a.top, r.top); if (ix > 6 && iy > 6) pb.push("RUOTA SOPRA " + String(e.className || e.tagName).split(" ")[0]); });
        if (a.top < -1 || a.bottom > w.innerHeight + 1) pb.push("RUOTA TAGLIATA (" + Math.round(a.top) + "-" + Math.round(a.bottom) + ")");
      }
      var se = d.scrollingElement; if (se && se.scrollHeight > w.innerHeight + 2) pb.push("SCORRE " + se.scrollHeight);
      d.querySelectorAll(".schermata *").forEach(function (e) { if (!vis(e)) return; var cs = w.getComputedStyle(e); if ((cs.overflowY === "auto" || cs.overflowY === "scroll") && e.scrollHeight > e.clientHeight + 4 && e.clientHeight > 30) pb.push("SCORRE-DENTRO " + String(e.className).split(" ")[0]); });
      var num = (tx.match(/(?<![\d.,])\d{4,}(?![\d.,])/g) || []).filter(function (x) { return !/^(1[0-9]|20)\d\d$/.test(x); });
      if (num.length) pb.push("NUMERI SENZA PUNTO " + num.slice(0, 4).join(","));
      if (W.__pfOpz && W.__pfOpz.pc) { var m = tx.match(/\b[Tt]occa(?! a te| a [A-Z]|re)[^.!?]{0,30}/g); if (m) pb.push("TOCCA SUL COMPUTER «" + m.slice(0, 2).join(" / ") + "»"); }
    } catch (e) { pb.push("(controllo: " + e.message + ")"); }
    return pb.filter(function (x, i, l) { return l.indexOf(x) === i; }).slice(0, 10);
  }

  COPIONE.aggiungi("rip", { nome: "Ripasso Ruota: partita intera con foto e tempi", fai: async function () {
    var o = W.__pfOpz || {}, run = o.nome || "r", modo = o.modo || "online", amici = o.amici || ["Luca"];
    var misure = o.misure || { Paky: [360, 640] }, fotoDi = o.foto || Object.keys(misure);
    var imp = Object.assign({ manche: 4, prenota: true, express: true, veloce: true, mistero: true, cruci: true }, o.imp || {});
    var ritmo = o.ritmo || { min: 700, max: 2200 };
    W.__pfLog = W.__pfLog && o.continua ? W.__pfLog : []; W.__ripFrasi = []; W.__ripFasi = []; W.__ripAtt = {}; W.__ripGuai = []; W.__ripNote = []; W.__ripVib = []; W.__ripFlash = [];
    if (o.memoria) Object.keys(o.memoria).forEach(function (n) { var m = W.BR.mem[n] = W.BR.mem[n] || { l: {}, s: {} }; m.l["sg-sala-sempre"] = "0"; Object.assign(m.l, o.memoria[n]); });
    var HOST = o.host || "Paky", T0 = Date.now(), nf = 0, xFoto = o.x0 != null ? o.x0 : 0, hostNome = HOST, C = null, morto = {};
    function ts() { return +((Date.now() - T0) / 1000).toFixed(1); }
    function nota(s) { W.__ripNote.push(ts() + " s · " + s); console.log("[pf] " + run + " " + ts() + "s " + s); }
    var posX = {};
    function metti(nome) { var m = misure[nome] || misure["*"]; if (!m) return; if (posX[nome] == null) { posX[nome] = xFoto; xFoto += m[0] + 16; } W.misuraTel(nome, m[0], m[1], posX[nome]); }
    function H() { return W.finestra(hostNome); }
    function P() { return Pdi(H()); }
    // le vibrazioni e i lampeggi (nodi tolti tutti insieme) di un telefono
    function spia(nome) {
      var w = W.finestra(nome); if (!w || w.__ripSpia) return; w.__ripSpia = 1;
      try { var v0 = w.navigator.vibrate; w.navigator.vibrate = function (p) { var Q = P() || {}; W.__ripVib.push({ t: ts(), n: nome, f: Q.fase, p: JSON.stringify(p) }); return true; }; } catch (e) {}
      try {
        var tolti = 0, tm = null;
        new w.MutationObserver(function (ms) {
          ms.forEach(function (m) { [].forEach.call(m.removedNodes, function (x) { if (x.nodeType === 1 && x.childElementCount > 0) tolti += 1 + x.getElementsByTagName("*").length; }); });
          if (!tm) tm = setTimeout(function () { if (tolti > 60) { var Q = P() || {}; W.__ripFlash.push({ t: ts(), n: nome, f: Q.fase, nodi: tolti }); } tolti = 0; tm = null; }, 120);
        }).observe(w.document.body, { childList: true, subtree: true });
      } catch (e) {}
    }
    async function apri(nome, opz) { var w = await W.apriTel(nome, Object.assign({ spiega: true, x: 3000 }, opz || {})); metti(nome); spia(nome); return w; }
    async function foto(nome, cosa) {
      var w = W.finestra(nome); if (!w || !w.document || morto[nome]) return;
      var Q = P() || {}, file = run + "-" + String(++nf).padStart(3, "0") + "-" + nome + "-" + String(cosa).replace(/[^\w-]/g, "");
      var g = guai(w); if (g.length) W.__ripGuai.push({ file: file, t: ts(), g: g });
      W.__pfLog.push({ file: file, nome: nome, t: ts(), fase: Q.fase, manche: Q.manche, stato: statoTel(w), testo: (w.document.body.innerText || "").replace(/\s+/g, " ").slice(0, 400), guai: g });
      await W.scatta(nome, file);
    }

    // ================= l'avvio =================
    var tw = {}, wP, giocano = [];
    if (modo === "online") {
      wP = await apri(HOST, { x: 0, spiaRv: true, prima: function (w) { w.__impR = imp; } });
      C = await W.apriStanza(wP, "La Ruota Fortunata");
      if (o.pool) { wP.SG_RUOTA_FRASI = wP.SG_RUOTA_FRASI.filter(function (x) { return o.pool.indexOf(x.f) >= 0; }); wP.SG_RUOTA_TEMPO = []; nota("frasi solo dal mazzo di prova: " + wP.SG_RUOTA_FRASI.length); }
      if (o.lunghe) { var R = wP.__RUOTA, F = wP.SG_RUOTA_FRASI, lun = F.filter(function (x) { return R.righe(String(x.f).toUpperCase()).length >= 3 || x.l || /Animali|Canzoni|Feste|Libri/.test(x.c); }); wP.SG_RUOTA_FRASI = lun; nota("solo frasi lunghe: " + lun.length + " su " + F.length); }
      for (var i = 0; i < amici.length; i++) await apri(amici[i], { hash: "gioco=ruota&stanza=" + C });
      if (!await W.aspetta(function () { return A.contaDentro(W.vmDi(C) || {}) >= amici.length + 1; }, 20000)) no("in saletta non sono in " + (amici.length + 1));
      await W.dorme(1200);
      for (var j = 0; j < fotoDi.length; j++) if (W.finestra(fotoDi[j])) await foto(fotoDi[j], "saletta");
      W.__ripT0 = Date.now();
      if (!await W.aspetta(function () { return W.clicca(wP, /Comincia/); }, 8000)) no("niente «Comincia»");
      giocano = [HOST].concat(amici);
    } else if (modo === "bot") {
      wP = await apri("Paky", { x: 0, spiaRv: true, prima: function (w) { w.__impR = imp; } });
      var tess = await W.aspetta(function () { return A.tessera(wP, "La Ruota Fortunata"); }, 8000); if (!tess) no("non trovo la Ruota"); tess.click(); await W.dorme(700);
      await foto("Paky", "come-giocate");
      if (!await W.aspetta(function () { return W.clicca(wP, /Contro i Bot/, ".modo-grande"); }, 6000)) no("niente «Contro i Bot»");
      await W.dorme(700);
      var nb = o.nBot || 2, chip = [].find.call(wP.document.querySelectorAll(".modo-chip"), function (x) { return x.textContent.trim() === String(nb); }); if (chip) chip.click();
      await W.dorme(300); await foto("Paky", "regole");
      if (!W.clicca(wP, /Comincia/)) no("niente «Comincia»");
      giocano = ["Paky"];
    } else {
      wP = await apri("Paky", { x: 0, spiaRv: true, prima: function (w) { w.__impR = imp; } });
      var ts2 = await W.aspetta(function () { return A.tessera(wP, "La Ruota Fortunata"); }, 8000); if (!ts2) no("non trovo la Ruota"); ts2.click(); await W.dorme(500);
      if (!W.clicca(wP, /Sullo stesso telefono/, ".modo-grande")) no("non c'è «Sullo stesso telefono»");
      if (!await W.aspetta(function () { return wP.document.querySelector(".sala-riga input"); }, 4000)) no("non si scrivono i nomi");
      var nomiS = ["Paky"].concat(amici);
      while (wP.document.querySelectorAll(".sala-riga input").length < nomiS.length) { if (!W.clicca(wP, /Aggiungi giocatore/)) break; await W.dorme(120); }
      [].forEach.call(wP.document.querySelectorAll(".sala-riga input"), function (c, k) { c.value = nomiS[k] || ""; c.dispatchEvent(new wP.Event("input", { bubbles: true })); });
      await W.dorme(400); await foto("Paky", "regole");
      if (!W.clicca(wP, /Comincia/)) no("niente «Comincia»");
      giocano = ["Paky"];
    }
    W.__ripT0 = W.__ripT0 || Date.now();
    if (!await W.aspetta(function () { var Q = P(); return Q && Q.fase !== "lobby" && Q.fase !== "pronti"; }, 60000)) no("la partita non comincia");
    nota("dal «Comincia» al primo momento di gioco: " + ((Date.now() - W.__ripT0) / 1000).toFixed(1) + " s");

    // ================= il cronometro (fasi) e le attività (ogni 250 ms) =================
    var ultF = null, giro = 0;
    function tipoManche(Q) { return Q.cruci ? "cruci" : Q.veloce ? "veloce" : (Q.mist ? "mistero" : "normale"); }
    function attore(Q) {
      var f = Q.fase, L = Q.lampo;
      if (f === "lampo" || f === "lampofine") return L && (L.chi || L.vince);
      return Q.giocatori[Q.turno] && Q.giocatori[Q.turno].id;
    }
    var idF = setInterval(function () {
      var Q = P(); if (!Q) return;
      var L = Q.lampo, f = Q.fase + (Q.fase === "spiega" && Q.spg ? ":" + Q.spg.t : "") + ((Q.fase === "lampo" || Q.fase === "lampofine") && L ? ":" + (L.tipo || "classica") + (L.chi ? ":chi" : "") : "");
      var key = f + "|" + Q.manche + "|" + Q.turno + "|" + (Q.giroN || 0);
      if (Q.frase && W.__ripFrasi.indexOf(Q.frase) < 0 && Q.fase !== "lampo" && Q.fase !== "lampofine") W.__ripFrasi.push(Q.frase);
      if (key !== ultF) {
        ultF = key; var v = C ? (W.vmDi(C) || {}) : {};
        W.__ripFasi.push({ t: ts(), f: f, m: Q.manche, tm: tipoManche(Q), chi: attore(Q), resta: v.resta || v.restaFase || null });
      }
      if (++giro % 2) return;
      var nomiAtt = modo === "online" ? giocano.concat(o.guarda || []) : ["Paky"];
      nomiAtt.forEach(function (n) {
        var w = W.finestra(n); if (!w || !w.document || morto[n]) return;
        var s = statoTel(w), a = W.__ripAtt[n] = W.__ripAtt[n] || {}, x = a[Q.fase] = a[Q.fase] || { gioca: 0, prenota: 0, legge: 0, laso: 0, guarda: 0 };
        x[s]++;
      });
      // ⚠️ spoiler: la frase intera (o le parole del cruciverba) nella foto online prima della fine
      if (C) {
        var vv = W.vmDi(C) || {}, sv = JSON.stringify(vv), fr = Q.frase && Q.frase.length > 6 ? Q.frase : "";
        if (fr && sv.indexOf(fr) >= 0 && ["finemanche", "fine", "lampofine"].indexOf(vv.fase) < 0 && W.__ripNote.indexOf("SPOILER " + vv.fase) < 0) { W.__ripNote.push("SPOILER " + vv.fase); nota("⚠️ SPOILER: la frase intera nella foto in fase " + vv.fase); }
        if (L && L.frase && L.frase.length > 6 && sv.indexOf(L.frase) >= 0 && vv.fase === "lampo" && W.__ripNote.indexOf("SPOILER lampo") < 0) { W.__ripNote.push("SPOILER lampo"); nota("⚠️ SPOILER: la frase lampo intera nella foto durante il lampo"); }
      }
    }, 125);

    // ================= le foto a ogni cambio di schermata =================
    var fk = {}, fFatte = {};
    function chiaveFoto(n, Q) {
      var w = W.finestra(n), L = Q.lampo, mio = false;
      try { var me = Q.giocatori.filter(function (g) { return g.nome === n; })[0]; mio = me && attore(Q) === me.id; } catch (e) {}
      var m = "";
      try { var cl = (w.document.querySelector("[class*='ru-m-']") || {}).className || ""; m = (String(cl).match(/ru-m-\w+/) || [""])[0]; } catch (e) {}
      return [Q.fase, tipoManche(Q), Q.manche === 1 ? "m1" : "", Q.spg ? Q.spg.t : "", L ? (L.tipo || "classica") + (L.chi ? "chi" : "") : "", modo === "stesso" ? "" : mio ? "io" : "altro", m].join("|");
    }
    async function fotoCambi() {
      var Q = P(); if (!Q) return;
      for (var i = 0; i < fotoDi.length; i++) {
        var n = fotoDi[i]; if (!W.finestra(n) || morto[n]) continue;
        var k = chiaveFoto(n, Q), s = fk[n];
        if (!s || s.k !== k) { fk[n] = { k: k, da: Date.now() }; continue; }
        if (fFatte[n + "#" + k]) continue;
        var att = Q.fase === "girando" ? 2400 : 700;
        if (Date.now() - s.da < att) continue;
        fFatte[n + "#" + k] = 1;
        await foto(n, k.split("|").filter(Boolean).join("-"));
      }
    }

    // ================= il pilota =================
    var k0 = "", agisciDa = 0, finFatti = {}, sbaglio = {}, vocale = {}, capito = null, capDa = 0, avDa = {};
    var speciali = { tardi: 0, ricarica: 0, esce: 0, cambia: 0, fermo: 0, indietro: 0 }, fermoDa = 0, fino = Date.now() + (o.ms || 1500000);
    function telDi(id) {
      var Q = P(); if (!Q) return null; var g = Q.trova(id); if (!g || g.bot) return null;
      if (modo !== "online") return wP;
      if (morto[g.nome]) return null;
      return W.finestra(g.nome);
    }
    while (Date.now() < fino) {
      await fotoCambi();
      var Q = P();
      if (!Q) { await W.dorme(200); continue; }
      if (Q.fase === "fine" || (Q.classifica && Q.fase !== "finemanche")) break;
      // ---- i momenti speciali ----
      if (o.tardi && !speciali.tardi && Q.manche >= o.tardi.manche && Q.fase === "gira") {
        speciali.tardi = 1; nota(o.tardi.nome + " arriva a partita cominciata (manche " + Q.manche + ")");
        await apri(o.tardi.nome, { hash: "gioco=ruota&stanza=" + C }); giocano.push(o.tardi.nome);
        await W.dorme(2500); await foto(o.tardi.nome, "arriva-tardi");
        var Qt = P(); nota(o.tardi.nome + (Qt.giocatori.some(function (g) { return g.nome === o.tardi.nome; }) ? " è tra chi gioca" : " NON è tra chi gioca (guarda)"));
      }
      if (o.guarda && !speciali.guarda && Q.fase === "gira") {
        speciali.guarda = 1;
        for (var gi = 0; gi < o.guarda.length; gi++) await apri(o.guarda[gi], { hash: "gioco=ruota&stanza=" + C + "&guarda=1" });
        await W.dorme(2500); for (gi = 0; gi < o.guarda.length; gi++) await foto(o.guarda[gi], "guarda-col-link");
        nota(o.guarda.join(", ") + " guardano col link");
      }
      if (o.ricarica && !speciali.ricarica && Q.manche >= o.ricarica.manche && Q.fase === o.ricarica.fase) {
        speciali.ricarica = 1; var nr = o.ricarica.nome, tR = Date.now(); nota(nr + " ricarica la pagina in " + Q.fase + " (manche " + Q.manche + ")");
        await W.ricarica(nr, { spiega: true }); metti(nr); W.finestra(nr).__ripSpia = 0; spia(nr);
        var ok = await W.aspetta(function () { var w = W.finestra(nr); return w && vis(w.document.querySelector(".ru-tab")); }, 25000);
        nota(nr + (ok ? " torna nella partita dopo " + ((Date.now() - tR) / 1000).toFixed(1) + " s" : " NON torna nella partita in 25 s"));
        await W.dorme(500); await foto(nr, "dopo-ricarica"); await W.dorme(2500); await foto(nr, "dopo-ricarica-3s");
      }
      if (o.esce && !speciali.esce && Q.manche >= o.esce.manche && Q.fase === "gira") {
        speciali.esce = 1; var ne = o.esce.nome, we = W.finestra(ne); nota(ne + " esce dalla partita col ‹");
        var bx = we.document.querySelector("[aria-label='Esci'], .st-esci, .esci, .indietro");
        if (bx) tocca(we, bx); else we.history.back();
        await W.dorme(900); await foto(ne, "esce-domanda");
        W.clicca(we, /^Esci$/); await W.dorme(1500); await foto(ne, "esce-fuori");
        var Qe = P(); nota("dopo l'uscita: " + ne + " in partita = " + (Qe.giocatori.filter(function (g) { return g.nome === ne; }).map(function (g) { return g.via ? "via" : "c'è"; })[0] || "no"));
        await W.dorme(o.esce.via || 12000);
        var tE = Date.now(); await apri(ne, { hash: "gioco=ruota&stanza=" + C });
        var ok2 = await W.aspetta(function () { var w = W.finestra(ne); return w && vis(w.document.querySelector(".ru-tab")); }, 25000);
        await W.dorme(1500); await foto(ne, "rientra");
        var Qr = P(); nota(ne + (ok2 ? " rientra dal link dopo " + ((Date.now() - tE) / 1000).toFixed(1) + " s" : " NON rientra in 25 s") + "; nella partita: " + (Qr.giocatori.filter(function (g) { return g.nome === ne; }).map(function (g) { return g.via ? "via" : "gioca"; })[0] || "no"));
      }
      if (o.indietro && !speciali.indietro && Q.manche >= o.indietro.manche && Q.fase === "gira") {
        speciali.indietro = 1; var ni = o.indietro.nome, wi = W.finestra(ni); nota(ni + " preme il tasto «indietro» del telefono");
        wi.history.back(); await W.dorme(1000); await foto(ni, "indietro");
        var dentro = vis(wi.document.querySelector(".ru-tab")); nota("dopo «indietro»: " + (dentro ? "ancora nella partita" : "FUORI dalla partita") + " · scritte: " + (wi.document.body.innerText || "").replace(/\s+/g, " ").slice(0, 120));
        var ann = tasto(wi, /Annulla|Resta|No|Continua/); if (ann) tocca(wi, ann); await W.dorme(600);
      }
      if (o.cambiaHost && !speciali.cambia && Q.manche >= o.cambiaHost.manche && Q.fase === "gira") {
        speciali.cambia = 1; var vecchio = Q, tC = Date.now(); nota("Paky (chi tiene la partita) sparisce: telefono spento");
        W.congela("Paky"); W.spegni("Paky"); morto.Paky = 1;
        var nuovo = await W.aspetta(function () { var tutti = giocano.concat(o.guarda || []); for (var a = 0; a < tutti.length; a++) { if (tutti[a] === "Paky") continue; var x = Pdi(W.finestra(tutti[a])); if (x && x !== vecchio) return tutti[a]; } return null; }, 60000);
        if (!nuovo) no("nessuno prende la partita dopo 60 s");
        hostNome = nuovo; nota("la partita la tiene " + nuovo + " dopo " + ((Date.now() - tC) / 1000).toFixed(1) + " s");
        var vis2 = fotoDi.filter(function (n) { return n !== "Paky"; }); for (var q = 0; q < vis2.length; q++) await foto(vis2[q], "dopo-cambio-host");
        continue;
      }
      // ---- il pilota vero ----
      var f = Q.fase, L = Q.lampo, att = f === "lampo" ? L && L.chi : Q.giocatori[Q.turno] && Q.giocatori[Q.turno].id, w = att && telDi(att);
      if (f === "spiega" && Q.spg) {
        if (capito !== Q.spg.n) { capito = Q.spg.n; capDa = Date.now(); }
        if (Date.now() - capDa > 2600) giocano.forEach(function (n) { var x = modo === "online" ? W.finestra(n) : wP; if (!x || morto[n]) return; var hb = x.document.querySelector(".ru-spg.on .ru-btn.gira"); if (hb && !hb.disabled) tocca(x, hb); });
        await W.dorme(200); continue;
      }
      if (f === "finemanche") {   // 🏁 dopo 3 s chi ha i tasti sceglie «Un'altra manche», alla quarta (o.manche) «Fine partita»
        var km = "fm" + Q.manche; if (!avDa[km]) avDa[km] = Date.now();
        if (Date.now() - avDa[km] > 3000 && !avDa[km + "x"]) { avDa[km + "x"] = 1; giocano.forEach(function (n) { var x = modo === "online" ? W.finestra(n) : wP; if (!x || morto[n]) return; var b = tasto(x, Q.manche >= (o.manche || 4) ? /Fine partita/ : /Un'altra manche/); if (b) tocca(x, b); }); }
        await W.dorme(200); continue;
      }
      var k = [f, Q.manche, Q.giroN, att, Object.keys(Q.chiamate).length, L ? L.n + ":" + L.prove : ""].join("|");
      if (k !== k0) { k0 = k; agisciDa = Date.now() + rnd(ritmo.min, ritmo.max); }
      if (Date.now() < agisciDa) { await W.dorme(120); continue; }
      agisciDa = Date.now() + 1100;   // (se la mossa non cambia niente si riprova tra poco)
      // ⏸️ una volta chi è «fermo» non tocca niente: quanto aspetta la partita?
      if (o.fermo && w && !speciali.fermo && Q.manche >= o.fermo.manche && o.fermo.fasi.indexOf(f) >= 0 && Q.trova(att).nome === o.fermo.nome) {
        if (!fermoDa) { fermoDa = Date.now(); nota(o.fermo.nome + " non tocca niente in «" + f + "»"); await foto(o.fermo.nome, "fermo-" + f); }
        await W.dorme(200); continue;
      }
      if (fermoDa && !speciali.fermo) { speciali.fermo = 1; nota("la partita va avanti da sola dopo " + ((Date.now() - fermoDa) / 1000).toFixed(1) + " s (ora fase " + f + ")"); }
      try {
        if (f === "lampo" && L && !L.chi) {
          if (L.n >= 3 + (Q.manche % 2)) {
            var ids = Q.giocatori.filter(function (g) { return !g.bot && !g.via && telDi(g.id) && !(L.fuori && (L.fuori.indexOf ? L.fuori.indexOf(g.id) >= 0 : L.fuori[g.id])); });
            if (ids.length) { var gp = ids[Q.manche % ids.length], wp = telDi(gp.id); var bpr = tasto(wp, /PRENOTO/) || tasto(wp, new RegExp("🔔 ?" + gp.nome)); if (bpr) tocca(wp, bpr); }
          }
        } else if (!w) { /* un Bot, o un momento che va avanti da solo */ }
        else if (f === "lampo" && L && L.chi) { await scrivi(w, L.frase, Q.lampoTab()); }
        else if (f === "gira") {
          var nc = Object.keys(Q.chiamate).length, sold = (Q.giocatori[Q.turno] || {}).soldi || 0;
          if (!vocale[Q.manche] && sold >= 300 && Q.vocaliNascoste() > 0) {
            var v = Q.frase.split("").map(base).filter(function (ch) { return VOC.indexOf(ch) >= 0 && !Q.chiamate[ch]; })[0];
            vocale[Q.manche] = 1;
            if (v && lettera(w, v)) { tocca(w, lettera(w, v)); await W.dorme(700); var bc = tasto(w, /Compro/) || lettera(w, v); tocca(w, bc); }
          } else if (nc < 5 + (Q.manche % 3) && Q.consonantiNascoste() > 1 && w.document.querySelector(".ru-alto.tocca .ru-piatto-alto")) { await W.spingiRuota(w, 0.3 + 0.6 * ((Q.giroN * 7) % 10) / 10); }
          else { var br = tasto(w, /💡 Risolvi|Risolvi/); if (br) tocca(w, br); }
        }
        else if (f === "consonante" || f === "express" || f === "vlettera") {
          var dentro2 = Q.frase.split("").map(base).filter(function (ch) { return CONS.indexOf(ch) >= 0 && !Q.chiamate[ch]; });
          var fuori = CONS.split("").filter(function (ch) { return !Q.chiamate[ch] && dentro2.indexOf(ch) < 0 && "JKWXY".indexOf(ch) < 0; });
          var sb = !sbaglio[Q.manche] && Q.manche % 2 === 0 && fuori.length;
          var c = sb ? fuori[0] : dentro2[0];
          if (f === "express" && (Object.keys(Q.chiamate).length > 7 || !dentro2.length)) { var bf = tasto(w, /Mi fermo/); if (bf) { tocca(w, bf); c = null; } }
          if (c && lettera(w, c)) { if (sb) sbaglio[Q.manche] = 1; tocca(w, lettera(w, c)); await W.dorme(800); var b2 = lettera(w, c); if (b2 && P().fase === f) tocca(w, b2); }
        }
        else if (f === "vocale") { var vv2 = Q.frase.split("").map(base).filter(function (ch) { return VOC.indexOf(ch) >= 0 && !Q.chiamate[ch]; })[0]; if (vv2 && lettera(w, vv2)) { tocca(w, lettera(w, vv2)); await W.dorme(700); var b3 = lettera(w, vv2); if (b3 && P().fase === f) tocca(w, b3); } }
        else if (f === "mistero") tocca(w, tasto(w, /Apri il Mistero|Mistero/));
        else if (f === "sceltaexp") tocca(w, tasto(w, Q.manche % 2 ? /Prendo l'Express|Express/ : /Gioco/));
        else if (f === "risolvi") { await scrivi(w, Q.frase, Q.vista().tab); }
        else if (f === "vdecidi") tocca(w, tasto(w, /Risolvo/));
      } catch (e) { nota("pilota: " + e.message); }
      await W.dorme(150);
    }
    var fineT = ts();
    await W.dorme(3000);
    for (var z = 0; z < fotoDi.length; z++) await foto(fotoDi[z], "fine");
    await W.dorme(4000);
    for (z = 0; z < fotoDi.length; z++) await foto(fotoDi[z], "fine-dopo");
    clearInterval(idF);
    var Qf = P() || {};
    var viste = {}; fotoDi.concat(giocano).forEach(function (n) { var w = W.finestra(n); if (w) try { viste[n] = JSON.parse(w.localStorage.getItem("sg-ruota-viste") || "[]"); } catch (e) {} });
    W.__ripViste = viste; W.__ripFrasi = (W.__ripFrasi || []);
    W.__pfLog.push({ frasi: W.__ripFrasi.slice(), viste: viste, fasi: W.__ripFasi, att: W.__ripAtt, guai: W.__ripGuai, note: W.__ripNote, vib: W.__ripVib, flash: W.__ripFlash, totale: fineT, classifica: Qf.classifica || null, errori: W.erroriTel() });
    if (Qf.fase !== "fine" && !Qf.classifica) no("la partita non arriva alla fine (fase " + Qf.fase + ")");
    return nf + " foto · " + fineT + " s · " + (Qf.classifica || []).map(function (r) { return r.nome + " " + r.punti; }).join(", ") + " · " + (W.erroriTel().length ? "ERRORI: " + W.erroriTel().slice(0, 4).join(" / ") : "nessun errore");
  } });
})();
// ◀ il tasto «indietro» del telefono e il ‹ nella Ruota online. Coi telefoni finti la cronologia è una sola per tutti (un history.back() in un
// telefono fa tornare indietro un altro o la pagina delle prove): qui si chiede a js/cuore/indietro.js cosa farebbe «indietro» (azione()) e lo si fa.
(function () {
  var W = window, A = COPIONE.aiuti;
  function I(w) { return w.SGCuore && w.SGCuore.indietro; }
  function fin(w) { var f = w.document.querySelector('.conferma-sfondo'); return f ? f.innerText.replace(/\s+/g, ' ').trim() : ''; }
  function dentro(w) { var t = w.document.querySelector('.ru-tab'); return !!(t && t.getClientRects().length); }
  async function indietro(w, nome, etich, out) {
    var a = null; try { a = I(w).azione(); } catch (e) {}
    if (!a) { out.push(etich + ': «indietro» non ha niente da fare (uscirebbe dall\'app!) · nel gioco ' + dentro(w)); return; }
    var sch = I(w).schermo(); out.push(etich + ' prima: ' + (sch ? sch.className : '?') + ' fogli ' + I(w).fogli().length); a(); out.push(etich + ' subito: domanda ' + !!w.document.querySelector('.conferma-sfondo')); await W.dorme(900); await W.scatta(nome, 'ind-' + etich);
    out.push(etich + ': ' + (fin(w) ? 'domanda «' + fin(w).slice(0, 70) + '»' : 'nessuna domanda') + ' · finestra che spiega ' + (w.document.querySelector('.ru-spg.on') ? 'aperta' : 'chiusa') + ' · nel gioco ' + dentro(w));
  }
  COPIONE.aggiungi('rind', { nome: 'Ripasso Ruota: il tasto indietro e il ‹', fai: async function () {
    var out = [], P = await W.apriTel('Paky', { x: 0, spiega: true }); W.misuraTel('Paky', 360, 740, 0);
    var C = await W.apriStanza(P, 'La Ruota Fortunata');
    var G = await W.apriTel('Giulia', { hash: 'gioco=ruota&stanza=' + C, spiega: true }); W.misuraTel('Giulia', 360, 740, 380);
    await W.aspetta(function () { return A.contaDentro(W.vmDi(C) || {}) >= 2; }, 15000); await W.dorme(800);
    W.clicca(P, /Comincia/);
    var ok0 = await W.aspetta(function () { return G.document.querySelector('.ru-spg.on'); }, 30000).then(function(){return true;},function(){return false;}); await W.dorme(800); await W.scatta('Paky','ind-0-Paky-prima'); await W.scatta('Giulia','ind-0-Giulia-prima'); out.push('prima: finestra di Giulia ' + ok0 + ' · dentro G ' + dentro(G) + ' P ' + dentro(P) + ' · schermata G ' + (I(G) && I(G).schermo() ? I(G).schermo().className : '?') + ' · vm ' + JSON.stringify((W.vmDi(C)||{}).fase));
    await indietro(G, 'Giulia', '1-finestra', out);
    if (fin(G)) { await indietro(G, 'Giulia', '1b-ancora', out); }
    await W.aspetta(function () { var v = W.vmDi(C) || {}; return v.fase === 'gira' || v.fase === 'consonante'; }, 90000); await W.dorme(600);
    await indietro(G, 'Giulia', '2-manche', out);
    if (fin(G)) await indietro(G, 'Giulia', '2b-ancora', out);
    await indietro(P, 'Paky', '3-host', out);
    if (fin(P)) await indietro(P, 'Paky', '3b-ancora', out);
    // il ‹ in alto a sinistra, toccato una volta
    var bx = G.document.querySelector("[aria-label='Esci']"); out.push('il ‹ di Giulia: ' + (bx ? bx.className + ' «' + bx.textContent + '»' : 'non trovato'));
    if (bx) { bx.click(); await W.dorme(900); await W.scatta('Giulia', 'ind-4-freccia'); out.push('dopo il ‹: ' + (fin(G) ? 'domanda «' + fin(G).slice(0, 60) + '»' : 'nessuna domanda') + ' · nel gioco ' + dentro(G)); }
    return out.join(' | ');
  } });
})();
// 👥 niente ripetizioni quando cambia chi ospita: un mazzo di 6 frasi; partita 1 la ospita Paky con Giulia, partita 2 la ospita Luca (mai visto niente) con Paky
COPIONE.aggiungi("rviste", { nome: "Ripasso Ruota: le frasi viste da chi entra non tornano", fai: async function () {
  var W = window, base = W.__pfOpz || {}, imp = { manche: 3, prenota: false, veloce: false, mistero: false, cruci: false, express: false };
  var pool = base.pool;
  W.__pfOpz = Object.assign({}, base, { nome: "v1", host: "Paky", amici: ["Giulia"], imp: imp, misure: { Paky: [360, 640], Giulia: [360, 640] } });
  await COPIONE.prova("rip"); var f1 = W.__ripFrasi.slice(), vP = (W.__ripViste || {}).Paky || [], vG = (W.__ripViste || {}).Giulia || [];
  var memP1 = ((W.BR.mem.Paky || {}).l || {})["sg-ruota-viste"] || "[]";
  W.__pfOpz = Object.assign({}, base, { nome: "v2", host: "Luca", amici: ["Paky"], imp: imp, continua: true, memoria: { Paky: { "sg-ruota-viste": memP1 } }, misure: { Luca: [360, 640], Paky: [360, 640] } });
  await COPIONE.prova("rip"); var f2 = W.__ripFrasi.slice();
  var wl = W.finestra('Luca'), Hh = wl && wl.__RUOTA && wl.__RUOTA.H, memP = ((W.BR.mem.Paky || {}).l || {})['sg-ruota-viste'] || '[]';
  var diag = ' · DIAG: amici visti da Luca ' + (Hh && Hh.visteAmici ? Object.keys(Hh.visteAmici).join(',') : '?') + ' · memoria Paky ' + memP + ' · memoria Luca ' + (((W.BR.mem.Luca || {}).l || {})['sg-ruota-viste'] || '[]');
  var rip = f2.filter(function (x) { return f1.indexOf(x) >= 0; });
  return "partita 1 (ospita Paky): " + f1.join(" / ") + " · viste segnate: Paky " + vP.length + ", Giulia (ospite) " + vG.length + " · partita 2 (ospita Luca, entra Paky): " + f2.join(" / ") + " · RIPETUTE: " + (rip.length ? rip.join(" / ") : "nessuna") + diag;
} });
