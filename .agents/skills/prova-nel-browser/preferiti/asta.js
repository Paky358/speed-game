// PROVE DELL'ASTA "FATTA PIÙ BELLA" (preferiti, 16 ott 2026): rilanci a salto, crediti e posti sotto ogni avatar,
// i 4 round diversi dei temi (normale, ✉️ busta chiusa, 📦 lotto doppio, 🎁 pacco a sorpresa), il voto a un tocco con la
// carta-scenario, il banditore che sfotte, i titoli scherzosi di fine partita, la 📸 foto della rosa / del kit.
// Il RIALZO DA SOLI resta sempre (regola fissa del proprietario): qui si riprova anche coi salti.
// Uso (dopo copione-prova.js): await COPIONE.carica("preferiti/asta.js"); await COPIONE.prova("pa1")
//
// pa0 Senza telefoni: riassunto, regole, ⚙️ «🎭 I round» (di base «Tutti diversi», riaprendo resta), scenari dei 26 temi (4 di tutti, 22 vecchi).
// pa1 Stesso telefono, temi in 3: selettore «Rilancio di +1 +3» (+3 → 4, poi torna +1, rialzo da solo +3), nota «max» sotto gli
//     avatar; round 2 ✉️ busta chiusa passando il telefono (3, 5, 0 → vince 5; poi a pari offerta vince chi ha chiuso prima);
//     round 3 📦 lotto doppio (2 carte nel kit); round 4 🎁 pacco coperto che si scopre; voto a un tocco (3 passaggi); fasce
//     svelate con «⭐ da…», titoli e 📸 (la foto si fa davvero: un PNG); classifica.
// pa2 Stesso telefono, fantacalcio in 3: selettore +1 +2 +5 (+5 senza offerte → 5; +2 → 7), riquadri delle squadre (5 posti vuoti, «20 💰 · max 16»),
//     partita intera, podio con «📸 Foto», titoli dopo il podio, foto delle rose, classifica.
// pa3 Online temi, host + 2 amici + Bea che arriva tardi e guarda: tasti +1/+3 (e +3 spento oltre il massimo), offerta vecchia →
//     «Troppo tardi di un soffio», doppio messaggio non conta; ✉️ busta: nella foto mai le offerte, Giulia chiude la busta e
//     ricarica la pagina (ritrova «Busta chiusa: 4 💰»), Luca la chiude col tasto, Bea guarda; 📦 e 🎁 (coperto nella foto,
//     scoperto quando lo vince); voto a un tocco (Giulia ricarica e ritrova la sua ⭐, si cambia idea), titoli, «⭐ da…», 📸;
//     misure a 360x640 e 412x915 di busta e voto. Con { dieci: true } in 10 (8 giocano + 2 guardano).
// pa4 Online fantacalcio in 3: +5 senza offerte → 5, tasti +1/+2/+5/Passo, il +5 spento oltre il massimo, partita intera,
//     podio con «📸 Foto» e i titoli che girano sul maxischermo.
// paP La ripresa di Passo 5 (finta finché il core non ha t.ricorda / t.ripresa): l'host ricarica a busta chiusa (la busta si
//     riapre da capo e nella copia ricordata non ci sono le offerte segrete), a metà di un'asta (il lotto riparte da 1) e
//     durante il voto (continua coi voti già dati), fino alla classifica.
// paM 🧨 La carta maledetta sullo stesso telefono in 3 (paga 1, 2, 3, il primo se la prende) col voto a un tocco e il −0,5.
// paMo 🧨 La carta maledetta online in 3 + Bea che guarda, Luca che ricarica a metà, voto a un tocco e −0,5 in classifica.
//     (paM e paMo prendono il posto di g8a1 e g8a2, fatte per il voto a mezze stelle e i «Kit completi» che non ci sono più.)
// paR Le prove di prima (ar1-ar4, ac1-ac4, g8a0, 223, 223f) coi round dei temi «Tutti normali» dove serve:
//     await COPIONE.prova("paR") (lunga: 15-20 minuti; { solo: ["ar1", "ac1"] } per farne alcune).
// 🔨 Dal 3 dic 2026 notte i round speciali dei temi (✉️ busta, 📦 lotto doppio, 🎁 pacco) sono SPENTI per tutti (ROUND_SPECIALI in asta.js):
//     le prove di prima li riaccendono con la spia (w.__astaRoundSpeciali, tranne con soloVisibili o roundSpeciali: false), così provano
//     ancora il codice spento. Com'è per chi gioca davvero lo provano nr0 e nr1:
// nr0 Senza telefoni: riassunto e regole senza round, il ⚙️ senza «🎭 I round» (anche con la regola ricordata «misti»); la Mini Asta del
//     Fanta con le sue buste come prima (riassunto e regole).
// nr1 Online in 3 (Zombie, regola ricordata «misti»): 4 round tutti normali, mai busta, lotto doppio o pacco, fino al racconto; poi una
//     partita cominciata coi round speciali e ripresa a busta chiusa (l'host ricarica col gioco di adesso): la stessa carta va all'asta
//     normale, scelta da chi l'aveva scelta, e si arriva al racconto senza errori.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T;
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function visibile(e) { return !!e && e.getClientRects().length > 0; }
  function prezzo(w) { var b = q(w, ".sa-prezzo b, .st-prezzo b"); return b ? parseInt(b.textContent, 10) : null; }
  function persDi(w, nome) { return qa(w, ".sa-pers").filter(function (p) { var b = p.querySelector("b"); return b && b.textContent === nome; })[0] || null; }
  function capoNome(w) { var p = qa(w, ".sa-pers.guida")[0]; return p ? p.querySelector("b").textContent : null; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && visibile(b); })[0] || null; }
  function senzaAnimazioni(w) { var st = w.document.createElement("style"); st.textContent = ".schermata,.as-mal-carta,.as-scen,.as-sorpresa,.as-buste .r{animation:none!important;opacity:1!important} .btn.as-auto::after{animation:none!important}"; w.document.head.appendChild(st); }

  // ---- la spia (apriTel(nome, { pa: true })): w.__t = il tavolo, w.__imp = le regole per la prova ----
  {   // (si rimette a ogni caricamento del file: la spia è sempre quella nuova)
    if (!W.__prepPA) W.__prepPA = W.preparaFinestra;
    W.preparaFinestra = function (w, nome, opz) {
      W.__prepPA(w, nome, opz);
      if (!opz || !opz.pa) return;
      if (!opz.soloVisibili) w.__astaTuttiTemi = true;   // 🧟 (3 dic 2026) le prove giocano anche i temi nascosti (un tema alla volta); soloVisibili: come chi gioca davvero
      if (!opz.soloVisibili && opz.roundSpeciali !== false) w.__astaRoundSpeciali = true;   // 🔨 (3 dic 2026 notte) le prove di prima provano ancora i round speciali spenti
      var d = Object.getOwnPropertyDescriptor(w, "SG");
      Object.defineProperty(w, "SG", { configurable: true, get: d.get, set: function (v) {
        d.set(v);
        var reg = v.registra;
        v.registra = function (g) {
          if (g && (g.id === "asta" || g.id === "astafanta")) {   // (dal 29 ott 2026 la Mini Asta Fantacalcio è un gioco a sé, con lo stesso motore)
            (w.__giochiAsta = w.__giochiAsta || {})[g.id] = g;   // (le registrazioni, per le prove che leggono il riassunto sul telefono)
            var av = g.avvia;
            g.avvia = function (t) {
              // 📦 (25 dic 2026) i temi col voto di una volta stanno in un pezzo che il gioco non scarica più: le prove che li giocano se lo prendono qui
              if (g.id === "asta" && w.__astaTuttiTemi && !(w.SG_ASTA_TEMI || []).some(function (y) { return y.id === "pizza"; })) { w.SGCuore.caricaPezzo("asta-vecchi").then(function () { g.avvia(t); }); return; }
              w.__t = t;
              if (w.__imp && t.impostazioni) Object.keys(w.__imp).forEach(function (k) { t.impostazioni[k] = w.__imp[k]; });
              // 🔄 (13 nov 2026) gli scambi a fine asta: le prove di prima vanno dritte alla classifica delle rose; li accendono solo le prove degli scambi (scambi: true)
              if (t.impostazioni && !(w.__imp && w.__imp.scambi === true)) t.impostazioni.scambi = false;
              // 🧟 (3 dic 2026) il primo tema della lista è «Sopravvivenza Zombie», che finisce col racconto e non col voto: le prove senza un tema scelto giocano la pizza
              if (g.id === "asta") { if (t.impostazioni && (t.impostazioni.formato || "temi") === "temi" && !(w.__imp && w.__imp.tema) && !w.__temaDalGioco) t.impostazioni.tema = "pizza"; }   // (w.__temaDalGioco: resta il tema scelto nel ⚙️)
              // la ripresa di Passo 5 finta (questo core non ha ancora t.ricorda / t.ripresa): la copia va in W.__ricordo
              // (col core di Passo 5 la copia si legge lo stesso, e il t.ricorda vero continua a lavorare)
              if (w.__ricordaSpia) { var ric0 = t.ricorda; t.ricorda = function (s) { W.__ricordo = s ? JSON.parse(JSON.stringify(s)) : null; if (ric0) return ric0.apply(t, arguments); }; }
              if (w.__ripresa && !t.ripresa) { t.ripresa = { stato: w.__ripresa, io: "host", gen: 1, eta: 1000, ora: function (x) { return x; } }; w.__ripresa = null; }
              return av.apply(this, arguments);
            };
          }
          return reg.apply(this, arguments);
        };
      } });
    };
  }
  // la foto: invece di aprire la condivisione, la tengo (w.__foto = { nome, byte })
  function spiaFoto(w) {
    w.__foto = null;
    try {
      Object.defineProperty(w.navigator, "canShare", { configurable: true, value: function () { return true; } });
      Object.defineProperty(w.navigator, "share", { configurable: true, value: function (d) { var f = d && d.files && d.files[0]; w.__foto = { nome: f && f.name, byte: f && f.size, testo: d.text }; return Promise.resolve(); } });
    } catch (e) { no("non riesco a spiare la condivisione: " + e.message); }
  }
  async function fotoFatta(w, cosa) {
    if (!await W.aspetta(function () { return w.__foto; }, 3000)) no("la foto " + cosa + " non parte");
    if (!(w.__foto.byte > 20000) || !/\.png$/.test(w.__foto.nome || "")) no("la foto " + cosa + " è strana: " + JSON.stringify(w.__foto));
    if (!/revelhouse\.it/.test(w.__foto.testo || "")) no("nella condivisione non c'è il sito: «" + w.__foto.testo + "»");
    var r = cosa + " " + Math.round(w.__foto.byte / 1024) + " KB"; w.__foto = null; return r;
  }
  function dentroSchermo(w, sels) {
    var d = w.document, x = [];
    if (d.scrollingElement.scrollHeight > w.innerHeight + 2) x.push("la pagina scorre (" + d.scrollingElement.scrollHeight + ")");
    sels.forEach(function (s) {
      var e = d.querySelector(s); if (!e) { x.push("manca " + s); return; }
      var r = e.getBoundingClientRect();
      if (r.width <= 0 || r.left < -1 || r.top < -1 || r.right > w.innerWidth + 1 || r.bottom > w.innerHeight + 1) x.push(s + " fuori schermo (" + Math.round(r.top) + "-" + Math.round(r.bottom) + " su " + w.innerHeight + ")");
    });
    return x.join(", ");
  }
  async function misura(nome, cosa, sels) {
    var f = document.getElementById("tel-" + nome), w = W.finestra(nome), out = [], M = [[360, 640], [412, 915]];
    for (var i = 0; i < M.length; i++) {
      f.style.width = M[i][0] + "px"; f.style.height = M[i][1] + "px"; void w.document.documentElement.offsetHeight; w.dispatchEvent(new w.Event("resize"));
      await W.dorme(350);
      var e = dentroSchermo(w, sels); if (e) out.push(cosa + " a " + M[i][0] + "x" + M[i][1] + ": " + e);
    }
    f.style.width = "360px"; f.style.height = "740px"; w.dispatchEvent(new w.Event("resize")); await W.dorme(150);
    return out;
  }
  async function caricaGioco() {
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), g = {};
    new Function("SG", src)({ registra: function (x) { if (x.id === "asta") Object.assign(g, x); }, bot: W.SG && SG.bot });   // (L'Asta: la Mini Asta Fantacalcio si registra dopo)
    return g;
  }
  var mk = function (tag, a, figli) { var e = document.createElement(tag); a = a || {}; Object.keys(a).forEach(function (k) { if (k === "text") e.textContent = a[k]; else if (k === "class") e.className = a[k]; else if (k === "style") e.style.cssText = a[k]; else if (k === "onclick") e.onclick = a[k]; else if (k === "hidden") e.hidden = true; else if (k === "html") e.innerHTML = a[k]; else e.setAttribute(k, a[k]); }); (figli || []).forEach(function (f) { if (f) e.appendChild(typeof f === "string" ? document.createTextNode(f) : f); }); return e; };
  // 📦 (30 dic 2026) le carte dei temi, prese dagli stessi pezzi che scarica l'app (js/elenco-giochi.js): "asta-temi" = i temi di tutti, "asta-vecchi" = quelli col
  // voto di una volta. Senza le carte il gioco conosce solo le schede dei temi in prova e il riassunto dice un tema che chi gioca non vede. Torna gli id caricati
  A.temiAsta = async function (pezzo) {
    var m = new RegExp('pezzo\\("' + pezzo + '", "([^"]+)"').exec(await (await fetch("/js/elenco-giochi.js?" + Date.now())).text()); if (!m) no("nell'elenco non c'è il pezzo «" + pezzo + "»");
    var fatti = W.__temiAsta = W.__temiAsta || {};
    if (!fatti[pezzo]) {
      var n0 = (W.SG_ASTA_TEMI || []).length, l = m[1].split(" ").filter(function (x) { return x.indexOf("data/") === 0; });
      for (var i = 0; i < l.length; i++) (0, eval)(await (await fetch("/" + l[i] + "?" + Date.now())).text());
      fatti[pezzo] = (W.SG_ASTA_TEMI || []).slice(n0).map(function (t) { return t.id; });
    }
    return fatti[pezzo];
  };
  // 🚀 (30 dic 2026) dal lancio L'Asta coi temi sta tra i giochi in arrivo: la tessera ce l'ha solo IL PAPPONE, e
  // il link di una sua stanza rimanda alla prima schermata (voluto: lancio/hl.js). In queste prove i telefoni la vedono come prima del lancio
  function vedeAsta(w) { if (w.__lancio == null) w.__lancio = false; }
  function chipBox(box, re) { return [].find.call(box.querySelectorAll(".modo-chip"), function (b) { return re.test(b.textContent); }); }

  // la tessera del gioco delle regole: dal 29 ott 2026 il fantacalcio è la «Mini Asta Fantacalcio» (le prove pg1 e pg2 partono
  // ancora dall'Asta col formato del fanta e col link «gioco=asta»: così si prova anche che le regole e i link di prima aprono il fanta)
  function tesseraDi(imp) { return imp && imp.formato === "fanta" ? "Mini Asta Fantacalcio" : "L'Asta"; }
  function idDiImp(imp) { return imp && imp.formato === "fanta" ? "astafanta" : "asta"; }
  // stesso telefono: dalla home fino al gioco (nomi e regole della prova)
  async function partitaLocale(imp, nomi, prima) {
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { if (idDiImp(imp) === "asta") vedeAsta(w); w.__imp = imp; if (prima) prima(w); } });
    senzaAnimazioni(P); spiaFoto(P);
    var tess = await W.aspetta(function () { return A.tessera(P, tesseraDi(imp)); }, 6000);
    if (!tess) no("non trovo la tessera dell'Asta");
    tess.click(); await W.dorme(400);
    if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
    await W.aspetta(function () { return q(P, ".sala-riga input"); }, 3000);
    while (qa(P, ".sala-riga input").length < nomi.length) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
    qa(P, ".sala-riga input").forEach(function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    for (var k = 0; k < 8 && !P.__t; k++) {
      await W.dorme(300);
      if (P.__t) break;
      var b = qa(P, ".schermata .piede button").filter(function (x) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(x.textContent) && !x.disabled; })[0];
      if (b) b.click();
    }
    if (!await W.aspetta(function () { return P.__t; }, 3000)) no("l'Asta non parte («" + T(P).slice(0, 70) + "»)");
    return P;
  }

  // ===================================================================== pa0
  COPIONE.aggiungi("pa0", { nome: "Asta: riassunto, regole, ⚙️ «🎭 I round», scenari dei temi", fai: async function () {
    W.__astaRoundSpeciali = true;   // 🔨 (3 dic 2026 notte) i round speciali sono spenti per tutti: qui si prova il codice spento (com'è davvero: nr0)
    try { await A.temiAsta("asta-temi"); var g = await caricaGioco(); } finally { delete W.__astaRoundSpeciali; }
    var x = [];
    W.__astaRoundSpeciali = true;
    try {
    var r0 = g.riassunto({ crediti: 15 }), r1 = g.riassunto({ crediti: 15, round: "normali" }), r2 = g.riassunto({ formato: "fanta" });
    if (!/🎭 round ✉️ 📦 🎁/.test(r0) || !/🔨 round tutti normali/.test(r1) || !/^⚽ 20 crediti · rosa da 5/.test(r2)) no("riassunti: «" + r0 + "» / «" + r1 + "» / «" + r2 + "»");
    var reg = g.regole.join(" ");
    [/<b>\+1<\/b> o <b>\+3<\/b>/, /busta chiusa/, /lotto doppio/, /pacco a sorpresa/, /Alla fine il racconto/, /Il Colpo in Banca/, /Chi ha già l'offerta più alta <b>può rialzare ancora<\/b>/, /titoli scherzosi/].forEach(function (re) { if (!re.test(reg)) no("le regole non dicono " + re); });
    var tieni = localStorage.getItem("sg_asta_formato"); localStorage.removeItem("sg_asta_formato");
    try {
      var box = document.createElement("div"), dove = {};
      g.impostazioni(box, dove, { el: mk, modo: "online" });
      if (dove.round !== "misti" || !/attiva/.test(chipBox(box, /Tutti diversi/).className)) no("di base i round non sono «Tutti diversi»: " + dove.round);
      chipBox(box, /Tutti normali/).click(); if (dove.round !== "normali") no("«Tutti normali» non si accende");
      var wrap = chipBox(box, /Tutti normali/).parentNode.parentNode;
      // (dal 29 ott 2026 niente «Modalità»: il fantacalcio è la Mini Asta Fantacalcio, un gioco a sé; le sue impostazioni le prova dv1)
      if (chipBox(box, /Mini asta Fantacalcio/) || chipBox(box, /Temi classici/)) no("nelle impostazioni dell'Asta c'è ancora la scelta tra temi e fantacalcio");
      if (wrap.hidden) no("«🎭 I round» non si vede");
      var box2 = document.createElement("div"); g.impostazioni(box2, dove, { el: mk, modo: "online" });
      if (dove.round !== "normali" || !/attiva/.test(chipBox(box2, /Tutti normali/).className)) no("riaprendo il ⚙️ i round tornano «Tutti diversi»");
    } finally { if (tieni == null) localStorage.removeItem("sg_asta_formato"); else localStorage.setItem("sg_asta_formato", tieni); }
    } finally { delete W.__astaRoundSpeciali; }
    // (25 dic 2026: i temi stanno in due pezzi, i 4 di tutti e i 22 col voto di una volta, che restano per quando si riaccende il voto)
    var diTutti = await A.temiAsta("asta-temi"), vecchi = await A.temiAsta("asta-vecchi"), temi = W.SG_ASTA_TEMI || [];
    if (diTutti.join() !== "zombie,rapina,scuderia,naufraghi" || vecchi.length !== 22 || temi.length !== 26) no("i temi: di tutti " + diTutti.join() + ", vecchi " + vecchi.length + ", in tutto " + temi.length);
    temi.forEach(function (tm) {
      var s = tm.scenari || [];
      if (s.length < (vecchi.indexOf(tm.id) >= 0 ? 2 : 1)) no("il tema " + tm.id + " ha " + s.length + " scenari");   // (i 4 di tutti finiscono col racconto: la carta-scenario esce solo se si torna al voto, ne basta una)
      s.forEach(function (c) { if (!c.emoji || !c.testo || c.testo.length > 80 || !/\?$|»$/.test(c.testo)) no("scenario strano in " + tm.id + ": " + JSON.stringify(c)); });
    });
    x.push("«" + r0 + "»", temi.length + " temi con " + temi.reduce(function (a, t) { return a + t.scenari.length; }, 0) + " scenari");
    return x.join(" · ");
  } });

  // ===================================================================== pa1
  COPIONE.aggiungi("pa1", { nome: "Asta stesso telefono (temi in 3): salti, busta chiusa, lotto doppio, pacco, voto a un tocco, titoli, foto", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"];
    var P = await partitaLocale({ formato: "temi", crediti: 15, round: "misti", maledetta: false }, NOMI);
    var visto = { salti: "", buste: [], doppio: "", pacco: "", voto: 0, misure: [] }, fino = Date.now() + 240000, nBusta = 0, primaAsta = true;
    while (Date.now() < fino) {
      var d = P.document, tx = T(P);
      if (/Fasce svelate/.test(tx)) break;
      if (/Passa il telefono a/.test(tx)) { W.clicca(P, /^Sono /); await W.dorme(150); continue; }
      // ✉️ la busta di chi ha il telefono
      var bus = q(P, ".schermata.as-bus");
      if (bus) {
        var chi = (q(P, ".as-bus-testa span").textContent.split("· ")[1] || "").trim(), piu = bott(P, ".as-bst button", /^\+$/), piu3 = bott(P, ".as-bst button", /^\+3$/);
        var ok = bott(P, ".schermata .piede button", /Chiudo la busta|Non offro/);
        if (!ok || !piu) no("la busta non ha i tasti («" + T(P).slice(0, 120) + "»)");
        if (nBusta === 0 && !visto.buste.length) { visto.misure = visto.misure.concat(await misura("Paky", "la busta", [".as-bus-carta", ".as-bst", ".schermata .piede .btn"])); }
        var v0 = parseInt(q(P, ".as-bst .v").textContent, 10), k = visto.buste.length;
        // 1ª busta: chi ha scelto 3, il secondo 5, il terzo 0; 2ª busta: tutti e due 2 (vince chi ha chiuso prima)
        var vuoi = nBusta === 0 ? [3, 5, 0][k] : 2;
        if (k === 0 && v0 !== 1) no("chi ha scelto la carta non parte da 1 nella busta (" + v0 + ")");
        if (k === 1 && v0 !== 0) no("chi non ha scelto non parte da 0 (" + v0 + ")");
        if (vuoi - v0 >= 3) { piu3.click(); v0 += 3; }
        while (v0 < vuoi) { piu.click(); v0++; }
        visto.buste.push(chi + ":" + vuoi);
        ok.click(); await W.dorme(200); continue;
      }
      var buste = q(P, ".as-buste");
      if (buste && nBusta < 2 && !P.__bustaVista) {
        P.__bustaVista = true;
        var righe = qa(P, ".as-buste .r").map(function (r) { return r.textContent.replace(/\s+/g, " "); }), vince = (q(P, ".as-buste .r.vince") || {}).textContent || "";
        if (nBusta === 0) {
          var nome5 = visto.buste[1].split(":")[0];
          if (righe.length !== 3 || vince.indexOf(nome5) < 0 || vince.indexOf("5") < 0) no("1ª busta: righe " + JSON.stringify(righe) + " vince «" + vince + "» (voluto " + nome5 + " a 5)");
          if (!/per 5 💰/.test(T(P))) no("la 1ª busta non dice «per 5 💰»");
        } else {
          var primo = visto.buste[visto.buste.length - 2].split(":")[0];
          if (vince.indexOf(primo) < 0) no("2ª busta a pari offerta (2 e 2) non vince chi ha chiuso prima (" + primo + "): «" + vince + "»");
        }
        nBusta++; visto.buste.push("|");
        W.clicca(P, /Avanti/); await W.dorme(200); P.__bustaVista = false; continue;
      }
      // l'esito del pacco e del lotto doppio
      if (/Dentro il pacco c'era/.test(tx) && !visto.pacco) { var nm = (q(P, ".as-big .nm") || {}).textContent; if (!nm || /Pacco a sorpresa/.test(nm)) no("il pacco vinto non si scopre: «" + nm + "»"); visto.pacco = nm; }
      if (/Lotto doppio: tutte e due nel kit/.test(tx) && !visto.doppio) visto.doppio = (q(P, ".as-big .nm") || {}).textContent;
      // ⭐ la passerella (11 nov 2026): un kit alla volta in grande, i due giudici danno da 1 a 5 stelle (il primo kit 5 da tutti, gli altri 3)
      if (q(P, ".as-pas")) {
        if (!q(P, ".as-pas .as-scen")) no("nella passerella non c'è la carta-scenario");
        if (qa(P, ".as-giudice").length !== 2) no("nella passerella ci sono " + qa(P, ".as-giudice").length + " giudici invece di 2 (chi ha il kit non vota)");
        if (qa(P, ".as-pas-o").length < 4) no("il kit in passerella ha " + qa(P, ".as-pas-o").length + " oggetti");
        if (!visto.voto) visto.misure = visto.misure.concat(await misura("Paky", "la passerella", [".as-pas .as-scen", ".as-pas-o", ".as-giudice", ".schermata .piede .btn"]));
        var av0 = bott(P, ".schermata .piede .btn", /Mancano 2 voti/); if (!av0) no("prima dei voti il tasto non dice «Mancano 2 voti»");
        qa(P, ".as-giudice").forEach(function (gd) { gd.querySelectorAll(".as-stelle button")[visto.voto === 0 ? 4 : 2].click(); });
        await W.dorme(150);
        var av1 = bott(P, ".schermata .piede .btn", /Prossimo kit|Classifica/); if (!av1 || av1.disabled) no("votato tutti, il tasto non va avanti");
        av1.click(); visto.voto++;
        await W.dorme(500); continue;
      }
      // la scelta della carta: prima il lotto doppio e il pacco (se ci sono)
      var carte = qa(P, ".as-carta:not([disabled])");
      if (carte.length) {
        var dp = q(P, ".as-carta.doppio:not([disabled])"), pc = q(P, ".as-carta.pacco:not([disabled])");   // (dall'11 nov 2026 la carta venduta resta al suo posto, spenta)
        if (pc && /🎁/.test(pc.textContent) && !/Pacco a sorpresa/.test(pc.textContent)) no("il pacco non è coperto");
        (dp || pc || carte[0]).click(); await W.dorme(250); continue;
      }
      // la sala: alla prima asta i salti; poi passano tutti tranne chi guida
      if (q(P, ".sa-pers") && prezzo(P) != null && !q(P, ".sa-aggiudicato")) {
        if (primaAsta) {
          primaAsta = false;
          var sel = qa(P, ".as-sel button").map(function (b) { return b.textContent; }).join(",");
          if (sel !== "+1,+3") no("il selettore dei salti è «" + sel + "»");
          if (!qa(P, ".sa-pers small").some(function (s) { return /max \d/.test(s.textContent); })) no("sotto gli avatar non c'è «max» (" + qa(P, ".sa-pers small").map(function (s) { return s.textContent; }).join(",") + ")");
          var capo = capoNome(P), altro = NOMI.filter(function (n) { return n !== capo; })[0], p0 = prezzo(P);
          bott(P, ".as-sel button", /^\+3$/).click(); await W.dorme(80);
          if (!q(P, ".as-sel button.on") || q(P, ".as-sel button.on").textContent !== "+3") no("toccando +3 il selettore non si accende");
          persDi(P, altro).click(); await W.dorme(150);
          if (prezzo(P) !== p0 + 3 || capoNome(P) !== altro) no("+3 di " + altro + ": " + prezzo(P) + " di " + capoNome(P) + " (voluto " + (p0 + 3) + ")");
          if (q(P, ".as-sel button.on").textContent !== "+1") no("dopo il rilancio il salto non torna +1");
          bott(P, ".as-sel button", /^\+3$/).click(); persDi(P, altro).click(); await W.dorme(150);   // rialzo da solo, a salto
          if (prezzo(P) !== p0 + 6 || capoNome(P) !== altro) no("il rialzo da solo +3 di " + altro + ": " + prezzo(P));
          visto.salti = altro + " " + p0 + "→" + (p0 + 3) + "→" + (p0 + 6) + " (" + ((q(P, ".sa-bolla") || {}).textContent || "") + ")";
        }
        var c2 = capoNome(P);
        qa(P, ".sa-pers").forEach(function (p) { var b = p.querySelector("b").textContent, ps = p.querySelector(".sa-passo"); if (b !== c2 && ps && ps.style.visibility !== "hidden" && !p.classList.contains("fuori")) ps.click(); });
        await W.dorme(300); continue;
      }
      W.clicca(P, /Vedi le carte|Avanti ▶|Avanti/); await W.dorme(250);
    }
    if (!/Fasce svelate/.test(T(P))) no("la partita non arriva alle fasce svelate («" + T(P).slice(0, 100) + "»)");
    if (!visto.salti) no("i salti non si sono visti");
    if (nBusta < 2) no("le buste chiuse viste: " + nBusta);
    if (!visto.doppio || !/ \+ /.test(visto.doppio)) no("il lotto doppio non si è visto («" + visto.doppio + "»)");
    if (!visto.pacco) no("il pacco a sorpresa non si è scoperto");
    if (visto.voto !== 3) no("voti dati: " + visto.voto);
    // le fasce svelate: chi ha votato chi, un kit da 5 carte (il lotto doppio), i titoli, la foto
    var kits = qa(P, ".as-kit").map(function (k) { return k.querySelectorAll(".riga").length; });
    if (kits.indexOf(5) < 0) no("nessun kit ha 5 carte (lotto doppio): " + kits.join(","));
    if (qa(P, ".as-voti-da").length !== 3) no("«5 ⭐ da…» non c'è in tutti i kit");
    var tot = qa(P, ".as-voti-da").reduce(function (a, e) { var m = e.textContent.match(/5 ⭐ da (.*)$/); return a + (m ? m[1].split(",").length : 0); }, 0);
    if (tot !== 2) no("i 5 ⭐ dati sono " + tot + " invece di 2 (il primo kit in passerella)");
    var titoli = qa(P, ".as-tit").map(function (t) { return t.textContent; });
    if (!titoli.length) no("non c'è nessun titolo scherzoso");
    visto.misure = visto.misure.concat(await misura("Paky", "le fasce svelate", [".schermata .piede .btn-primario"]));
    W.clicca(P, /Foto dei kit/); var foto = await fotoFatta(P, "dei kit");
    W.clicca(P, /Classifica finale/); await W.dorme(400);
    if (qa(P, ".classifica li").length !== 3) no("la classifica non ha 3 righe («" + T(P).slice(0, 120) + "»)");
    if (!/⭐/.test(T(P))) no("la classifica non dice le stelle");
    if (!/^5 ⭐/.test((q(P, ".classifica li .punti") || {}).textContent || "")) no("il primo in classifica non ha la media 5 ⭐: «" + ((q(P, ".classifica li") || {}).textContent || "") + "»");
    if (visto.misure.length) no(visto.misure.join(" / "));
    return "salti " + visto.salti + " · buste " + visto.buste.join(" ") + " · doppio «" + visto.doppio + "» · pacco «" + visto.pacco + "» · titoli: " + titoli.join(" | ") + " · " + foto;
  } });

  // ===================================================================== pa2
  COPIONE.aggiungi("pa2", { nome: "Asta stesso telefono (fanta in 3): salti +1 +2 +5, posti che mancano, podio con 📸, titoli", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"];
    var P = await partitaLocale({ formato: "fanta" }, NOMI), x = [];
    var ok0 = await W.aspetta(function () { if (q(P, ".st-stadio .sa-pers")) return true; W.clicca(P, /Comincia l'asta/); return false; }, 8000);
    if (!ok0) no("non arrivo allo stadio");
    await W.dorme(300);
    var sel = qa(P, ".as-sel button").map(function (b) { return b.textContent; }).join(",");
    if (sel !== "+1,+2,+5") no("il selettore del fanta è «" + sel + "»");
    // (dal 21 ott le squadre sono nei riquadri dello stadio: 5 posti vuoti a testa e i crediti sotto il nome; la panchina ha solo le faccine)
    var manca = qa(P, ".st-sq").map(function (c) { return c.querySelectorAll(".st-slot.vuoto").length; });
    if (manca.length !== 3 || manca.some(function (m) { return m !== 5; })) no("i posti vuoti all'inizio: " + JSON.stringify(manca));
    var note0 = qa(P, ".st-sq-nomi small").map(function (m) { return m.textContent; });
    if (note0.length !== 3 || note0.some(function (m) { return m !== "20 💰 · max 16"; })) no("nei riquadri delle squadre all'inizio: " + JSON.stringify(note0) + " (voluto «20 💰 · max 16»)");
    var gara = qa(P, ".sa-pers.puo").map(function (p) { return p.querySelector("b").textContent; });
    if (gara.length < 2) no("all'inizio possono offrire in " + gara.length);
    bott(P, ".as-sel button", /^\+5$/).click(); persDi(P, gara[0]).click(); await W.dorme(150);
    if (prezzo(P) !== 5 || capoNome(P) !== gara[0]) no("+5 senza offerte: " + prezzo(P) + " di " + capoNome(P) + " (voluto 5)");
    bott(P, ".as-sel button", /^\+2$/).click(); persDi(P, gara[1]).click(); await W.dorme(150);
    if (prezzo(P) !== 7 || capoNome(P) !== gara[1]) no("+2 di " + gara[1] + ": " + prezzo(P));
    x.push(gara[0] + " 5, " + gara[1] + " 7 (" + ((q(P, ".st-ticker") || {}).textContent || "") + ")");
    // il resto: il primo che può lo prende, gli altri passano
    var fino = Date.now() + 200000, ruoliPieni = false;
    while (Date.now() < fino && !q(P, ".st-rivela")) {
      if (q(P, ".st-stadio .sa-pers") && !q(P, ".sa-aggiudicato") && prezzo(P) != null) {
        var c = capoNome(P);
        if (!c) { var pu = q(P, ".sa-pers.puo"); if (pu) pu.click(); }
        else qa(P, ".sa-pers").forEach(function (p) { var b = p.querySelector("b").textContent, ps = p.querySelector(".sa-passo"); if (b !== c && ps && ps.style.visibility !== "hidden" && !p.classList.contains("fuori")) ps.click(); });
        if (!ruoliPieni && qa(P, ".st-sq .st-slot:not(.vuoto)").length) ruoliPieni = true;   // (le maglie comprate entrano nei campetti)
      }
      await W.dorme(250);
    }
    if (!q(P, ".st-rivela")) no("il fanta non arriva alla classifica delle rose");
    if (!ruoliPieni) no("nei campetti non entra nessuna maglia");
    // (dal 21 ott: «Salta» salta il valore delle rose e porta alla ⚽ giornata; un altro «Salta» porta al podio)
    if (!await W.aspetta(function () { return bott(P, ".sa-testa .sa-tasto", /📸 Foto/) || (W.clicca(P, /Salta/), false); }, 8000)) no("sul podio non c'è «📸 Foto»");
    bott(P, ".sa-testa .sa-tasto", /📸 Foto/).click(); x.push(await fotoFatta(P, "delle rose (podio)"));
    W.clicca(P, /Avanti/); await W.dorme(300);
    if (!/I titoli della serata/.test(T(P))) no("dopo il podio non ci sono i titoli («" + T(P).slice(0, 80) + "»)");
    var tit = qa(P, ".as-tit").map(function (t) { return t.textContent; });
    x.push("titoli: " + (tit.join(" | ") || "(nessuno: " + T(P).slice(0, 60) + ")"));
    var m = await misura("Paky", "i titoli del fanta", [".schermata .piede .btn-primario"]); if (m.length) no(m.join(" / "));
    W.clicca(P, /Foto delle rose/); x.push(await fotoFatta(P, "delle rose"));
    W.clicca(P, /Classifica finale/); await W.dorme(300);
    if (qa(P, ".classifica li").length !== 3) no("la classifica del fanta non ha 3 righe");
    return x.join(" · ");
  } });

  // ===================================================================== pa3 (online temi)
  async function telefoniOnline(imp, nomi, guardano) {
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { if (idDiImp(imp) === "asta") vedeAsta(w); w.__imp = imp; } }), C = await W.apriStanza(P, tesseraDi(imp));
    senzaAnimazioni(P); spiaFoto(P);
    for (var i = 1; i < nomi.length; i++) { var w = await W.apriTel(nomi[i], { hash: "gioco=" + idDiImp(imp) + "&stanza=" + C, x: 185 * i, prima: idDiImp(imp) === "asta" ? vedeAsta : null }); senzaAnimazioni(w); spiaFoto(w); }
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === nomi.length; }, 12000)) no("non sono entrati in " + nomi.length + " (" + (vm(C).giocatori || []).length + ")");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    for (var j = 0; j < (guardano || []).length; j++) { var g = await W.apriTel(guardano[j], { hash: "gioco=" + idDiImp(imp) + "&stanza=" + C, x: 185 * (nomi.length + j), prima: idDiImp(imp) === "asta" ? vedeAsta : null }); senzaAnimazioni(g); }
    return { P: P, C: C };
  }
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function nomeDiId(C, id) { var g = (vm(C).giocatori || []).filter(function (x) { return x.id === id; })[0]; return g ? g.nome : null; }
  function manda(nome, m) { if (nome === "Paky") return false; W.reteDi(nome).invia(m); return true; }

  COPIONE.aggiungi("pa3", { nome: "Asta online (temi): salti, busta chiusa segreta con ricarica, lotto doppio, pacco coperto, voto a un tocco, titoli, foto, chi guarda", fai: async function (opz) {
    var dieci = opz && opz.dieci;
    var NOMI = dieci ? ["Paky", "Giulia", "Luca", "Marta", "Sara", "Tommi", "Anna", "Pino"] : ["Paky", "Giulia", "Luca"], GUARDA = dieci ? ["Bea", "Ugo"] : ["Bea"];
    var o = await telefoniOnline({ formato: "temi", crediti: 15, round: "misti", maledetta: false }, NOMI, GUARDA), P = o.P, C = o.C, x = [], misure = [];
    var fatto = { salti: false, tardi: false, busta: false, ricarica: false, doppio: false, pacco: false, guarda: [] };
    var fino = Date.now() + (dieci ? 600000 : 300000);
    while (Date.now() < fino && vm(C).fase !== "voto" && vm(C).fase !== "fine") {
      var v = vm(C);
      // Bea (arrivata tardi) guarda: niente tasti, «Guardi questa partita» all'asta e «Stai guardando» alle buste
      if (GUARDA.indexOf("Bea") >= 0 && fatto.guarda.indexOf(v.fase) < 0 && (v.fase === "asta" || v.fase === "busta")) {
        var B = W.finestra("Bea");
        var gd = v.fase === "asta" ? /👀 Guardi questa partita · entri nella prossima/ : /Stai guardando: le buste/;   // (15 dic 2026: all'asta chi arriva tardi legge anche quando gioca)
        if (await W.aspetta(function () { return gd.test(T(B)); }, 3000)) fatto.guarda.push(v.fase);
        if (qa(B, ".sa-piede .btn, .as-bus-piede .btn").length) no("Bea (guarda) ha dei tasti in fase " + v.fase);
      }
      if (v.fase === "scelta") {
        var dp = v.tavolo.findIndex(function (c) { return c.bonus; }), pc = v.tavolo.findIndex(function (c) { return c.pacco; }), idx = dp >= 0 ? dp : pc >= 0 ? pc : 0;
        if (pc >= 0) { var cp = v.tavolo[pc]; if (cp.nome !== "Pacco a sorpresa" || cp.tier !== "x" || cp.emoji !== "🎁" || Object.keys(cp).sort().join() !== "emoji,nome,pacco,tier") no("nella foto il pacco non è coperto: " + JSON.stringify(cp)); }
        if (v.sceglieId === "host") { var cc = qa(P, ".as-carta:not([disabled])")[idx]; if (cc) cc.click(); }
        else manda(nomeDiId(C, v.sceglieId), { t: "scegli", idx: idx, n: v.nScelta, nome: v.tavolo[idx].nome });
        await W.dorme(400); continue;
      }
      if (v.fase === "busta" && v.busta) {
        var b = v.busta, s0 = JSON.stringify(v.busta);
        if (/"q"|offert/.test(s0)) no("nella foto della busta ci sono le offerte: " + s0);
        if (!fatto.busta) {
          fatto.busta = true;
          // Giulia chiude la busta a 4 (a messaggio) e ricarica la pagina: ritrova la sua busta chiusa
          var gi = b.gara.indexOf(idDi("Giulia")) >= 0 ? "Giulia" : null;
          if (gi) {
            var gmax = (v.giocatori.filter(function (g) { return g.nome === "Giulia"; })[0] || {}).max, attesa = Math.max(b.chooserId === idDi("Giulia") ? 1 : 0, Math.min(4, gmax));
            manda("Giulia", { t: "busta", n: b.n, q: 4 });   // (l'host la tiene dentro il suo massimo)
            if (!await W.aspetta(function () { return (vm(C).busta || {}).chiusi && vm(C).busta.chiusi.indexOf(idDi("Giulia")) >= 0; }, 3000)) no("la busta di Giulia non arriva");
            if (!/✉️ chiusa/.test(T(P))) no("l'host non vede «✉️ chiusa» accanto a Giulia");
            await W.ricarica("Giulia"); var G = W.finestra("Giulia"); senzaAnimazioni(G);
            if (!await W.aspetta(function () { return new RegExp("Busta chiusa: " + attesa + " 💰").test(T(G)); }, 8000)) no("Giulia ricaricata non ritrova «Busta chiusa: " + attesa + " 💰» («" + T(G).slice(-160) + "»)");
            fatto.ricarica = true;
          }
          // Luca la chiude col tasto (+3, poi «Chiudo la busta»)
          if (b.gara.indexOf(idDi("Luca")) >= 0) {
            var L = W.finestra("Luca");
            misure = misure.concat(await misura("Luca", "la busta", [".as-bus-carta", ".as-bst", ".as-bus-piede .btn"]));
            var p3 = await W.aspetta(function () { return bott(L, ".as-bst button", /^\+3$/); }, 3000); if (!p3) no("Luca non ha il +3 nella busta");
            p3.click(); await W.dorme(100);
            var okL = bott(L, ".as-bus-piede .btn", /Chiudo la busta: 3 💰/); if (!okL) no("il tasto di Luca non dice «Chiudo la busta: 3 💰» («" + T(L).slice(-120) + "»)");
            okL.click();
          }
          if (b.chooserId === "host") { var okP = await W.aspetta(function () { return bott(P, ".as-bus-piede .btn", /Chiudo la busta|Non offro/); }, 2000); if (okP) okP.click(); }
          if (!await W.aspetta(function () { return vm(C).fase === "esito" && vm(C).esito && vm(C).esito.buste; }, 17000)) no("le buste non si aprono");
          var e = vm(C).esito;
          if (!await W.aspetta(function () { return qa(W.finestra("Luca"), ".as-buste .r").length === e.buste.length; }, 3000)) no("Luca non vede le buste aperte («" + T(W.finestra("Luca")).slice(0, 160) + "»)");
          x.push("busta: " + e.buste.map(function (z) { return z.nome + " " + z.q; }).join(", ") + " → " + e.chiNome + " per " + e.prezzo);
          continue;
        }
        // le altre buste: chi può la chiude a 1-2 (a messaggio), poi aspetto
        b.gara.forEach(function (id) { var n = nomeDiId(C, id); if (n && n !== "Paky" && b.chiusi.indexOf(id) < 0) manda(n, { t: "busta", n: b.n, q: 1 + (n.length % 2) }); });
        await W.aspetta(function () { return vm(C).fase !== "busta" || (vm(C).busta || {}).n !== b.n; }, 17000);
        continue;
      }
      if (v.fase !== "asta" || !v.asta) {
        if (v.fase === "esito" && v.esito && v.esito.carta) {
          if (v.esito.carta.bonus && !fatto.doppio) fatto.doppio = v.esito.chiNome + ": " + v.esito.carta.nome + " + " + v.esito.carta.bonus.nome;
          if (v.esito.carta.pacco && !fatto.pacco) {
            fatto.pacco = v.esito.chiNome + ": " + v.esito.carta.nome;
            if (v.esito.carta.nome === "Pacco a sorpresa") no("il pacco vinto non si scopre nella foto");
            var wv = W.finestra(v.esito.chiNome === "Paky" ? "Paky" : v.esito.chiNome);
            if (wv && !await W.aspetta(function () { return /Dentro il pacco c'era/.test(T(wv)); }, 4000)) no("chi ha vinto il pacco non legge «Dentro il pacco c'era…»");
          }
        }
        W.clicca(P, /Vedi le carte|Avanti/); await W.dorme(400); continue;
      }
      var a = v.asta, nA = a.n;
      if (!fatto.salti) {
        fatto.salti = true;
        // i tasti di Giulia: +1 grande, +3 e Passo accanto
        var G2 = W.finestra("Giulia");
        if (!await W.aspetta(function () { return bott(G2, ".as-salti .btn", /^\+3/); }, 3000)) no("Giulia non ha il tasto +3");
        if (!bott(G2, ".as-salti .btn", /^Passo$/) && a.leaderId !== idDi("Giulia")) no("Giulia non ha «Passo» accanto ai salti");
        manda("Giulia", { t: "rilancia", n: nA, prezzo: a.offerta + 3, vista: a.offerta });
        if (!await W.aspetta(function () { var y = vm(C).asta; return y && y.offerta === a.offerta + 3 && y.leaderId === idDi("Giulia"); }, 3000)) no("il +3 di Giulia non passa: " + JSON.stringify(vm(C).asta && [vm(C).asta.offerta, vm(C).asta.leaderNome]));
        // Luca manda un'offerta con l'offerta vecchia: «Troppo tardi di un soffio»
        manda("Luca", { t: "rilancia", n: nA, prezzo: a.offerta + 1, vista: a.offerta });
        if (!await W.aspetta(function () { return /Troppo tardi di un soffio/.test(T(W.finestra("Luca"))); }, 3000)) no("Luca (offerta vecchia) non legge «Troppo tardi di un soffio»");
        if (vm(C).asta.leaderId !== idDi("Giulia")) no("l'offerta vecchia di Luca ha contato");
        // il doppio messaggio di Giulia (stessa vista) non conta; un salto che non esiste (+2) neanche
        manda("Giulia", { t: "rilancia", n: nA, prezzo: a.offerta + 3, vista: a.offerta });
        manda("Luca", { t: "rilancia", n: nA, prezzo: a.offerta + 5, vista: a.offerta + 3 });
        await W.dorme(500);
        if (vm(C).asta.offerta !== a.offerta + 3) no("un messaggio doppio o un salto finto ha cambiato l'offerta: " + vm(C).asta.offerta);
        // l'host rilancia col suo +3 (tasto), Giulia rialza da sola col +3 (rialzo da solo, regola fissa)
        var h3 = await W.aspetta(function () { return bott(P, ".as-salti .btn", /^\+3/); }, 2000);
        if (h3 && !h3.disabled) { h3.click(); if (!await W.aspetta(function () { return vm(C).asta && vm(C).asta.leaderId === "host"; }, 2000)) no("il +3 dell'host non passa"); }
        var y2 = vm(C).asta; manda("Giulia", { t: "rilancia", n: nA, prezzo: y2.offerta + 3, vista: y2.offerta });
        await W.aspetta(function () { return vm(C).asta && vm(C).asta.leaderId === idDi("Giulia"); }, 2000);
        var y3 = vm(C).asta; manda("Giulia", { t: "rilancia", n: nA, prezzo: y3.offerta + 3, vista: y3.offerta });   // rialzo da solo, se ci arriva
        await W.dorme(500);
        var G3 = W.finestra("Giulia"), gg = (vm(C).giocatori || []).filter(function (g) { return g.nome === "Giulia"; })[0], ya = vm(C).asta;
        if (ya) {
          var t3 = bott(G3, ".as-salti .btn", /^\+3/), serve = ya.offerta + 3;
          if (t3 && t3.disabled !== (gg.max < serve)) no("il +3 di Giulia è " + (t3.disabled ? "spento" : "acceso") + " ma il suo massimo è " + gg.max + " (servono " + serve + ")");
        }
        x.push("salti: offerta " + a.offerta + " → " + ((vm(C).asta || {}).offerta || "chiusa") + " · bolla «" + ((q(P, ".sa-bolla") || {}).textContent || "") + "»");
      }
      // tutti passano tranne chi guida
      var z = vm(C); if (!z.asta || z.asta.n !== nA) continue;
      var capo = z.asta.leaderId;
      NOMI.forEach(function (n) { if (idDi(n) === capo) return; if (n === "Paky") { var bp = bott(P, ".sa-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: nA }); });
      await W.aspetta(function () { return !vm(C).asta || vm(C).asta.n !== nA; }, 12000);
    }
    if (vm(C).fase !== "voto") no("non si arriva al voto (fase " + vm(C).fase + ")");
    if (!fatto.doppio) no("il lotto doppio non si è visto");
    if (!fatto.pacco) no("il pacco a sorpresa non si è visto");
    if (GUARDA.indexOf("Bea") >= 0 && fatto.guarda.length < 2) no("Bea non ha guardato asta e busta: " + fatto.guarda.join(","));
    // ---- ⭐ la passerella (11 nov 2026): un kit alla volta in grande, tutti gli altri danno da 1 a 5 stelle ----
    var V = vm(C);
    if (!V.scenario || !V.scenario.testo) no("nella passerella non c'è lo scenario");
    if (!V.voto || V.voto.n !== NOMI.length) no("la passerella non ha " + NOMI.length + " kit: " + JSON.stringify(V.voto));
    var Gw = W.finestra("Giulia"), Lw = W.finestra("Luca"), Bw = W.finestra("Bea"), atteso = {}, giri = 0, cambiato = false;
    while (vm(C).fase === "voto" && giri < NOMI.length + 2) {
      var Q = vm(C).voto, k0 = Q.k, per = nomeDiId(C, Q.per), dai = k0 === 1 ? 5 : 4; giri++;
      atteso[per] = dai;
      var Ow = W.finestra(per);
      if (!await W.aspetta(function () { return q(Ow, ".as-pas") && /È il tuo kit/.test(T(Ow)); }, 5000)) no(per + " non legge «È il tuo kit» («" + T(Ow).slice(0, 120) + "»)");
      if (q(Ow, ".as-pas .as-stelle")) no(per + " può votare il suo kit");
      var chi = NOMI.filter(function (n) { return n !== per; }), Vw = W.finestra(chi.indexOf("Luca") >= 0 ? "Luca" : "Giulia");
      if (!await W.aspetta(function () { return qa(Vw, ".as-pas-o").length >= 4 && qa(Vw, ".as-stelle button").length === 5; }, 4000)) no("il kit di " + per + " non si vede in grande con le 5 stelle");
      if (k0 === 0) {
        misure = misure.concat(await misura(chi.indexOf("Luca") >= 0 ? "Luca" : "Giulia", "la passerella", [".as-pas .as-scen", ".as-pas-o", ".as-stelle", ".schermata .piede"]));
        if (Bw && !/Stai guardando/.test(T(Bw))) no("Bea nella passerella non legge «Stai guardando»");
        if (Bw && qa(Bw, ".as-stelle button:not([disabled])").length) no("Bea può votare");
      }
      for (var j = 0; j < chi.length; j++) {
        var n = chi[j];
        if (n === "Giulia" && !cambiato) {   // Giulia: 2 stelle, poi cambia idea, ricarica e ritrova il suo voto
          cambiato = true;
          qa(Gw, ".as-stelle button")[1].click(); await W.dorme(300);
          if (!(vm(C).hannoVotato || []).some(function (x) { return x === idDi("Giulia"); })) no("il voto di Giulia non arriva");
          qa(Gw, ".as-stelle button")[dai - 1].click(); await W.dorme(300);
          await W.ricarica("Giulia"); Gw = W.finestra("Giulia"); senzaAnimazioni(Gw);
          if (!await W.aspetta(function () { return new RegExp("Hai dato " + dai + " ⭐").test(T(Gw)) && qa(Gw, ".as-stelle button.on").length === dai; }, 8000)) no("Giulia ricaricata non ritrova «Hai dato " + dai + " ⭐» («" + T(Gw).slice(0, 160) + "»)");
          continue;
        }
        var w = W.finestra(n);
        if (n === "Paky" || n === "Luca" || n === "Giulia") { var bs = qa(w, ".as-stelle button"); if (bs.length !== 5) no(n + " non ha le 5 stelle"); else bs[dai - 1].click(); }
        else manda(n, { t: "voto", per: Q.per, v: dai, s: V.sessione });
        await W.dorme(60);
      }
      if (!await W.aspetta(function () { var z = vm(C); return z.fase !== "voto" || (z.voto && z.voto.k !== k0); }, 5000)) no("votato tutti, il kit di " + per + " non va avanti (" + JSON.stringify(vm(C).voto) + ")");
    }
    if (vm(C).fase !== "fine") no("finita la passerella non si arriva alla classifica (fase " + vm(C).fase + ")");
    var F = vm(C), x5 = null;
    F.giocatori.forEach(function (g) { if (g.stelle !== atteso[g.nome]) no(g.nome + " ha la media " + g.stelle + " invece di " + atteso[g.nome]); if (atteso[g.nome] === 5) x5 = g; });
    if (!x5 || x5.votiDa.length !== NOMI.length - 1 || x5.cinque !== NOMI.length - 1) no("i 5 ⭐ non sono contati: " + JSON.stringify(x5 && [x5.votiDa, x5.cinque]));
    var nomeScelto = x5 ? x5.nome : "";
    if (F.classifica[0].nome !== nomeScelto) no("in testa non c'è chi ha avuto 5 da tutti: " + F.classifica[0].nome);
    if (!F.titoli) no("nella foto di fine non ci sono i titoli");
    if (!await W.aspetta(function () { return /Classifica finale/.test(T(Lw)) && q(Lw, ".as-voti-da") && q(Lw, ".classifica .as-cl-kit"); }, 4000)) no("Luca non vede la classifica coi kit e «5 ⭐ da…»");
    var foto = bott(Lw, ".as-foto .btn", /📸 Foto/); if (!foto || !/Manda il tuo kit/.test(foto.title)) no("Luca non ha «📸 Foto» (manda il tuo kit)");
    foto.click(); x.push(await fotoFatta(Lw, "del kit di Luca"));
    misure = misure.concat(await misura("Luca", "la classifica", [".classifica", ".schermata .piede .btn"]));
    if (misure.length) no(misure.join(" / "));
    x.push("voto «" + F.scenario.testo + "»: " + F.classifica.map(function (r) { return r.nome + " " + r.punti; }).join(", "));
    x.push("titoli: " + (F.titoli || []).map(function (t) { return t.icona + " " + t.chi; }).join(" "));
    if (fatto.ricarica) x.push("ricariche ok (busta e voto)");
    return x.join(" · ");
  } });

  // ===================================================================== pa4 (online fanta)
  COPIONE.aggiungi("pa4", { nome: "Asta online (fantacalcio in 3): salti +1 +2 +5, partita intera, podio con 📸 e titoli", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"];
    var o = await telefoniOnline({ formato: "fanta" }, NOMI, []), P = o.P, C = o.C, x = [], primo = true, fino = Date.now() + 300000, visti = {};
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C), a = v.asta;
      if (v.fase !== "asta" || !a || visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]) { await W.dorme(250); continue; }
      visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId] = 1;
      var elegg = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
      if (primo && !a.leaderId && elegg.indexOf("Giulia") >= 0 && elegg.indexOf("Paky") >= 0) {
        primo = false;
        manda("Giulia", { t: "rilancia", n: a.nCarta, prezzo: 5, vista: 1 });
        if (!await W.aspetta(function () { var y = vm(C).asta; return y && y.offerta === 5 && y.leaderId === idDi("Giulia"); }, 3000)) no("il +5 di Giulia senza offerte non porta a 5: " + JSON.stringify(vm(C).asta && [vm(C).asta.offerta, vm(C).asta.leaderNome]));
        var tasti = await W.aspetta(function () { var t = qa(P, ".st-piede .btn").map(function (b) { return b.textContent.replace(/\s+/g, " ").trim(); }); return t.length >= 4 && t; }, 3000);
        if (!tasti || !/Rilancio: 6/.test(tasti[0]) || !tasti.some(function (t) { return /^\+2 ?7/.test(t); }) || !tasti.some(function (t) { return /^\+5 ?10/.test(t); }) || !tasti.some(function (t) { return t === "Passo"; })) no("i tasti dell'host: " + JSON.stringify(tasti));
        var hmax = vm(C).giocatori.filter(function (g) { return g.id === "host"; })[0].max, b5 = bott(P, ".st-piede .btn", /^\+5/);
        if (b5.disabled !== (hmax < 10)) no("il +5 dell'host (max " + hmax + ") è " + (b5.disabled ? "spento" : "acceso"));
        bott(P, ".st-piede .btn", /^\+2/).click();
        if (!await W.aspetta(function () { var y = vm(C).asta; return y && y.offerta === 7 && y.leaderId === "host"; }, 2000)) no("il +2 dell'host non porta a 7");
        manda("Luca", { t: "rilancia", n: a.nCarta, prezzo: 6, vista: 5 });   // offerta vecchia: troppo tardi
        if (!await W.aspetta(function () { return /Troppo tardi di un soffio/.test(T(W.finestra("Luca"))); }, 3000) && elegg.indexOf("Luca") >= 0) no("Luca non legge «Troppo tardi di un soffio»");
        x.push("Giulia +5 → 5, host +2 → 7, tasti " + tasti.join(" / "));
        continue;
      }
      // il resto: se nessuno ha offerto lo prende il primo che può, poi passano gli altri
      if (!a.leaderId) { var pr = v.giocatori.filter(function (g) { return elegg.indexOf(g.nome) >= 0 && g.max >= a.offerta; })[0]; if (pr) { if (pr.nome === "Paky") { var bt = bott(P, ".st-piede .btn", /Lo prendo a/); if (bt) bt.click(); } else manda(pr.nome, { t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta }); } }
      else elegg.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(P, ".st-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: a.nCarta }); });
      await W.dorme(300);
    }
    if (vm(C).fase !== "fine") no("il fanta online non finisce");
    var F = vm(C);
    if (!F.titoli) no("nella foto di fine non ci sono i titoli");
    var L = W.finestra("Luca");
    // online «Salta» e ⏩ li tocca solo chi tiene la partita (29 ott 2026: la giornata uguale su tutti i telefoni): Paky salta le rose,
    // accende il ⏩ e manda avanti le pagelle; Luca arriva al podio con lui (e lì ha «📸 Foto»)
    await W.aspetta(function () { return W.clicca(P, /Salta/); }, 10000);
    var finoP = Date.now() + 240000, velFatto = false;
    while (Date.now() < finoP && !bott(L, ".sa-testa .sa-tasto", /📸 Foto/)) {
      var bv = q(P, ".st-bar-vel"); if (!velFatto && bv && visibile(bv)) { velFatto = true; if (!bv.classList.contains("on")) bv.click(); }
      var avP = bott(P, ".st-pag-av", /Avanti|Mostra tutta/); if (avP && !avP.disabled) avP.click();
      await W.dorme(400);
    }
    if (!await W.aspetta(function () { return bott(L, ".sa-testa .sa-tasto", /📸 Foto/); }, 6000)) no("sul podio di Luca non c'è «📸 Foto»");
    bott(L, ".sa-testa .sa-tasto", /📸 Foto/).click(); x.push(await fotoFatta(L, "della rosa di Luca"));
    if ((F.titoli || []).length) {   // (16 nov 2026: chiusa la foto; i titoli di Luca, 🦉 e 🍀 compresi; se non girano si dice cosa c'è sul maxischermo)
      var chiudiF = qa(L, ".sg-foglio button, .foto-chiudi, button").filter(function (b) { return /Chiudi|✕/.test(b.textContent) && visibile(b); })[0]; if (chiudiF) chiudiF.click();
      var visto = [], tk = await W.aspetta(function () { var t = qa(L, ".st-ticker").map(function (e) { return e.textContent || ""; }).join(" | "); if (visto.indexOf(t) < 0) visto.push(t); return /(^|\| )(💎|🎯|💸|🧊|🤡|🔥|🛍️|🚀|📣|⚽|🍀|🦉) /.test(t) && t; }, 15000);
      if (!tk) no("i titoli non girano sul maxischermo (visto: «" + visto.slice(0, 4).join("» «").slice(0, 300) + "»; titoli: " + (F.titoli || []).map(function (t) { return t.icona + " " + t.titolo; }).join(", ") + ")"); else x.push("ticker «" + tk + "»");
    }
    x.push("titoli: " + (F.titoli || []).map(function (t) { return t.icona + " " + t.titolo + " " + t.chi + " (" + t.dett + ")"; }).join(" | "));
    return x.join(" · ");
  } });

  // ===================================================================== paM / paMo: 🧨 la carta maledetta col voto a un tocco
  // (le prove g8a1 e g8a2 di prima erano fatte per il voto a mezze stelle e i «Kit completi», che non ci sono più: le rifanno queste)
  COPIONE.aggiungi("paM", { nome: "Asta stesso telefono in 3 con 🧨: paga 1, 2, 3, il primo se la prende; crediti, voto a un tocco col bordo nero, −0,5 in classifica", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"];
    var P = await partitaLocale({ formato: "temi", crediti: 15, round: "normali", maledetta: true }, NOMI, function (w) { w.__astaMalProva = { round: 1, quando: 2 }; });
    var visti = [], esito = "", cr = null, voto = null, fasce = null, misure = [], fino = Date.now() + 240000;
    while (Date.now() < fino) {
      var d = P.document, tx = T(P);
      if (/Fasce svelate/.test(tx)) break;
      if (/Passa il telefono a/.test(tx)) { W.clicca(P, /^Sono /); await W.dorme(150); continue; }
      var M = q(P, ".schermata.as-mal");
      if (M) {
        var paga = M.querySelector(".as-mal-tasti .btn-verde"), prendo = M.querySelector(".as-mal-tasti .btn-rosso"), chi = (M.querySelector(".as-mal-p.ora b") || {}).textContent;
        if (!visti.length) misure = misure.concat(await misura("Paky", "la carta maledetta", [".as-mal-carta", ".as-mal-tasti", ".as-mal-gente"]));
        if (visti.length < 3) {
          if (!paga || paga.disabled || paga.textContent.indexOf("Pago " + (visti.length + 1)) < 0) no("al giro " + (visti.length + 1) + " il tasto è «" + (paga && paga.textContent) + "»");
          visti.push(chi + ":paga" + (visti.length + 1)); paga.click();
        } else {
          if (chi !== visti[0].split(":")[0]) no("al 4° giro tocca a " + chi + " (non al primo)");
          visti.push(chi + ":prendo"); prendo.click(); await W.dorme(250);
          esito = T(P); cr = {}; qa(P, ".as-pt").forEach(function (p) { cr[p.querySelector(".n").textContent] = +p.querySelector(".c").textContent.replace(/\D/g, ""); });
        }
        await W.dorme(200); continue;
      }
      if (q(P, ".as-pas")) {   // ⭐ la passerella (11 nov 2026): i giudici danno 3 stelle a ogni kit
        var mr = q(P, ".as-pas-o.maled"); if (mr && !voto) voto = { badge: (mr.querySelector(".ml") || {}).textContent, carta: true };
        qa(P, ".as-giudice").forEach(function (gd) { gd.querySelectorAll(".as-stelle button")[2].click(); });
        await W.dorme(100); var avP = bott(P, ".schermata .piede .btn", /Prossimo kit|Classifica/); if (avP) avP.click(); await W.dorme(400); continue;
      }
      var carte = qa(P, ".as-carta:not([disabled])");
      if (carte.length) { carte[0].click(); await W.dorme(250); continue; }
      if (q(P, ".sa-pers") && prezzo(P) != null && !q(P, ".sa-aggiudicato")) {
        var c2 = capoNome(P);
        qa(P, ".sa-pers").forEach(function (p) { var b = p.querySelector("b").textContent, ps = p.querySelector(".sa-passo"); if (b !== c2 && ps && ps.style.visibility !== "hidden" && !p.classList.contains("fuori")) ps.click(); });
        await W.dorme(300); continue;
      }
      W.clicca(P, /Vedi le carte|Avanti ▶|Avanti/); await W.dorme(250);
    }
    if (visti.length !== 4) no("la carta maledetta: " + JSON.stringify(visti));
    var n1 = visti[3].split(":")[0];
    if (!new RegExp("😩 " + n1 + " se la prende!").test(esito)) no("l'esito non dice che se la prende " + n1);
    visti.slice(0, 3).forEach(function (v, i) { var nn = v.split(":")[0];
      if (nn === n1) { if (!new RegExp(nn + " si riprende i suoi " + (i + 1) + " 💰").test(esito)) no("l'esito non dice che " + nn + " si riprende " + (i + 1)); }
      else if (!new RegExp(nn + " paga " + (i + 1) + " 💰").test(esito)) no("l'esito non dice che " + nn + " paga " + (i + 1)); });
    if (!voto || voto.badge !== "🧨 −0,5 ⭐" || !voto.carta) no("nel voto la carta maledetta: " + JSON.stringify(voto));
    if (!/Fasce svelate/.test(T(P))) no("non arriva alle fasce svelate");
    fasce = { riga: !!q(P, ".as-kit .riga.maled"), tier: !!q(P, ".as-kit .riga.maled .tier-M") };
    if (!fasce.riga || !fasce.tier) no("nelle fasce svelate: " + JSON.stringify(fasce));
    W.clicca(P, /Classifica finale/); await W.dorme(400);
    var riga = qa(P, ".classifica li").filter(function (li) { return li.textContent.indexOf(n1) >= 0; })[0];
    if (!riga || !/🧨 −0,5/.test(riga.textContent)) no("in classifica " + n1 + " non ha il 🧨 −0,5 («" + (riga && riga.textContent) + "»)");
    if (misure.length) no(misure.join(" / "));
    return "giri " + visti.join(", ") + " · crediti " + JSON.stringify(cr) + " · voto " + voto.badge + " · " + riga.textContent.replace(/\s+/g, " ");
  } });

  COPIONE.aggiungi("paMo", { nome: "Asta online in 3 + Bea che guarda: 🧨 a turni, Luca ricarica a metà, voto a un tocco e −0,5 in classifica", fai: async function () {
    var IMP = { formato: "temi", crediti: 15, round: "normali", maledetta: true };
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = IMP; w.__astaMalProva = { round: 1, quando: 2 }; } }), C = await W.apriStanza(P, "L'Asta");
    senzaAnimazioni(P);
    for (var i = 1; i < 3; i++) { var w0 = await W.apriTel(["Paky", "Giulia", "Luca"][i], { hash: "gioco=asta&stanza=" + C, x: 185 * i, prima: vedeAsta }); senzaAnimazioni(w0); }
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3; }, 12000)) no("non sono entrati in 3");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    var B = await W.apriTel("Bea", { hash: "gioco=asta&stanza=" + C, x: 555 }); senzaAnimazioni(B);
    var x = [], giri = [], ricaricato = false, beaOk = false, fino = Date.now() + 240000;
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C);
      if (v.fase === "round" || v.fase === "esito" || v.fase === "malEsito") { W.clicca(P, /Vedi le carte|Avanti/); await W.dorme(300); continue; }
      if (v.fase === "scelta") {
        if (v.sceglieId === "host") { var cc = qa(P, ".as-carta:not([disabled])")[0]; if (cc) cc.click(); }
        else { var n0 = nomeDiId(C, v.sceglieId); if (n0) manda(n0, { t: "scegli", idx: 0, n: v.nScelta, nome: v.tavolo[0].nome }); }
        await W.dorme(400); continue;
      }
      if (v.fase === "asta" && v.asta) {
        var a = v.asta;
        v.giocatori.forEach(function (g) { if (g.haCarta || g.id === a.leaderId || a.passati.indexOf(g.id) >= 0) return; if (g.nome === "Paky") { var bp = bott(P, ".sa-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(g.nome, { t: "passa", n: a.n }); });
        await W.dorme(400); continue;
      }
      if (v.fase === "maledetta" && v.mal) {
        var M = v.mal, chi = nomeDiId(C, M.turnoId);
        if (!beaOk) {
          if (!await W.aspetta(function () { return /Stai guardando/.test(T(B)); }, 4000)) no("Bea non legge «Stai guardando» alla carta maledetta («" + T(B).slice(-120) + "»)");
          if (qa(B, ".as-mal-tasti .btn").length) no("Bea (guarda) ha i tasti della carta maledetta");
          beaOk = true;
        }
        if (giri.length === 1 && !ricaricato) {   // Luca ricarica a metà e ritrova la carta maledetta
          ricaricato = true; await W.ricarica("Luca"); var L = W.finestra("Luca"); senzaAnimazioni(L);
          if (!await W.aspetta(function () { return q(L, ".schermata.as-mal") && /offre 1 💰/.test(T(L)); }, 8000)) no("Luca ricaricato non ritrova la carta maledetta con l'offerta di prima («" + T(L).slice(0, 160) + "»)");
          continue;
        }
        if (giri.length < 2) {
          if (chi === "Paky") { var bP = await W.aspetta(function () { return bott(P, ".as-mal-tasti .btn-verde", /Pago/); }, 3000); if (bP) bP.click(); }
          else manda(chi, { t: "mal", n: M.n, a: "paga", prezzo: M.prezzo + 1 });
          giri.push(chi + ":paga" + (M.prezzo + 1));
        } else {
          if (chi === "Paky") { var bR = await W.aspetta(function () { return bott(P, ".as-mal-tasti .btn-rosso", /Me la prendo/); }, 3000); if (bR) bR.click(); }
          else manda(chi, { t: "mal", n: M.n, a: "prendo", g: M.giro });
          giri.push(chi + ":prendo");
        }
        var g0 = M.giro; await W.aspetta(function () { var z = vm(C); return z.fase !== "maledetta" || (z.mal && z.mal.giro !== g0); }, 4000);
        continue;
      }
      if (v.fase === "voto" && v.voto) {   // ⭐ la passerella: 3 stelle da tutti al kit che sfila
        v.giocatori.forEach(function (g) {
          if ((v.hannoVotato || []).indexOf(g.id) >= 0 || g.id === v.voto.per) return;
          if (g.nome === "Paky") { var kk = qa(P, ".as-pas-sc .as-stelle button")[2]; if (kk) kk.click(); } else manda(g.nome, { t: "voto", per: v.voto.per, v: 3, s: v.sessione });
        });
        await W.dorme(600); continue;
      }
      await W.dorme(300);
    }
    if (vm(C).fase !== "fine") no("la partita non finisce (fase " + vm(C).fase + ")");
    if (giri.length !== 3) no("i giri della carta maledetta: " + giri.join(", "));
    var F = vm(C), conMal = F.giocatori.filter(function (g) { return g.kit.some(function (c) { return c.maledetta; }); });
    if (conMal.length !== 1) no("la carta maledetta è in " + conMal.length + " kit");
    var r = (F.classifica || []).filter(function (z) { return z.nome === conMal[0].nome; })[0];
    if (!r || !/🧨 −0,5/.test(r.punti)) no("in classifica chi ha la carta maledetta non ha il 🧨: " + JSON.stringify(r));
    var Bc = await W.aspetta(function () { return q(B, ".classifica") && T(B); }, 5000); if (!Bc || !/🧨 −0,5/.test(Bc)) no("Bea non vede la classifica col 🧨");
    x.push("giri " + giri.join(", "), "Luca ricarica ok", "classifica " + F.classifica.map(function (z) { return z.nome + " " + z.punti; }).join(" | "));
    return x.join(" · ");
  } });

  // ===================================================================== paP: la ripresa (Passo 5) finta
  // Questo core non ha ancora t.ricorda / t.ripresa: la spia li finge (w.__ricordaSpia, w.__ripresa). L'host ricarica la pagina
  // 1) a busta chiusa (Giulia aveva già chiuso a 2): nella copia ricordata NON ci sono le offerte, la busta si riapre da capo;
  // 2) a metà di un'asta (+3 di Luca: 4): il lotto riparte da 1 da chi l'aveva scelto; 3) durante il voto (Giulia ha votato):
  // il voto continua col suo voto; si arriva alla classifica.
  COPIONE.aggiungi("paP", { nome: "Asta online: la ripresa finta di Passo 5 (busta da capo senza segreti, lotto da capo, voto che continua)", fai: async function () {
    var IMP = { formato: "temi", crediti: 15, round: "misti", maledetta: false };
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { vedeAsta(w); w.__imp = IMP; w.__ricordaSpia = true; } }), C = await W.apriStanza(P, "L'Asta");
    senzaAnimazioni(P);
    var NOMI = ["Paky", "Giulia", "Luca"];
    for (var i = 1; i < NOMI.length; i++) { var w0 = await W.apriTel(NOMI[i], { hash: "gioco=asta&stanza=" + C, x: 185 * i, prima: vedeAsta }); senzaAnimazioni(w0); }
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3; }, 12000)) no("non sono entrati in 3");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    var x = [], fatto = { busta: false, asta: false, voto: false };
    async function ricaricaHost(cosa) {
      var R = W.__ricordo; if (!R) no("t.ricorda non ha ricevuto niente (" + cosa + ")");
      P = await W.ricarica("Paky", { pa: true, prima: function (w) { vedeAsta(w); w.__imp = IMP; w.__ricordaSpia = true; w.__ripresa = R; } }); senzaAnimazioni(P);
      if (!await W.aspetta(function () { return P.__t; }, 8000)) no("dopo la ricarica l'Asta non riparte sull'host («" + T(P).slice(0, 100) + "»)");
      return R;
    }
    var fino = Date.now() + 260000;
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C);
      if (v.fase === "round" || v.fase === "esito" || v.fase === "malEsito") { W.clicca(P, /Vedi le carte|Avanti/); await W.dorme(300); continue; }
      if (v.fase === "scelta") {
        if (v.sceglieId === "host") { var cc = qa(P, ".as-carta:not([disabled])")[0]; if (cc) cc.click(); }
        else { var n0 = nomeDiId(C, v.sceglieId); if (n0) manda(n0, { t: "scegli", idx: 0, n: v.nScelta, nome: v.tavolo[0].nome }); }
        await W.dorme(400); continue;
      }
      if (v.fase === "busta" && v.busta) {
        var b = v.busta;
        if (!fatto.busta && b.gara.indexOf(idDi("Giulia")) >= 0) {
          fatto.busta = true;
          manda("Giulia", { t: "busta", n: b.n, q: 2 });
          if (!await W.aspetta(function () { return (vm(C).busta || {}).chiusi && vm(C).busta.chiusi.indexOf(idDi("Giulia")) >= 0; }, 3000)) no("la busta di Giulia non arriva");
          await W.dorme(200);
          var R1 = await ricaricaHost("busta");
          if (!R1.busta || R1.fase !== "busta") no("la copia ricordata non è nella busta: " + R1.fase);
          else if (JSON.stringify(R1.busta.offerte) !== "{}") no("nella copia ricordata ci sono le offerte segrete: " + JSON.stringify(R1.busta.offerte));
          if (!await W.aspetta(function () { var z = vm(C); return z.fase === "busta" && z.busta && z.busta.n !== b.n; }, 8000)) no("dopo la ricarica la busta non si riapre da capo (fase " + vm(C).fase + ")");
          var z1 = vm(C).busta;
          if (z1.chiusi.length) no("la busta riaperta ha già delle buste chiuse: " + z1.chiusi.join());
          if (z1.chooserId !== b.chooserId || z1.carta.nome !== b.carta.nome) no("la busta riaperta non è la stessa carta o non l'ha scelta lo stesso");
          var G = W.finestra("Giulia");
          if (!await W.aspetta(function () { return bott(G, ".as-bus-piede .btn", /Chiudo la busta|Non offro/); }, 5000)) no("Giulia non può richiudere la busta riaperta («" + T(G).slice(-120) + "»)");
          x.push("busta riaperta da capo (n " + b.n + " → " + z1.n + ")");
        }
        var b2 = vm(C).busta;
        if (b2) b2.gara.forEach(function (id) { var n = nomeDiId(C, id); if (b2.chiusi.indexOf(id) >= 0) return; if (n === "Paky") { var ok = bott(P, ".as-bus-piede .btn", /Chiudo la busta|Non offro/); if (ok) ok.click(); } else if (n) manda(n, { t: "busta", n: b2.n, q: 1 }); });
        await W.aspetta(function () { return vm(C).fase !== "busta"; }, 6000);
        continue;
      }
      if (v.fase === "asta" && v.asta) {
        var a = v.asta, chooser = v.asta.leaderId;
        if (!fatto.asta && fatto.busta && a.offerta === 1) {
          // Luca (o Giulia, se Luca ha già la carta) rilancia di +3 (a 4), poi l'host ricarica
          var chi = ["Luca", "Giulia"].filter(function (n) { var g = v.giocatori.filter(function (y) { return y.nome === n; })[0]; return g && !g.haCarta && idDi(n) !== a.leaderId; })[0];
          if (chi) {
            fatto.asta = true;
            manda(chi, { t: "rilancia", n: a.n, prezzo: 4, vista: 1 });   // (+3)
            if (!await W.aspetta(function () { return (vm(C).asta || {}).offerta === 4; }, 3000)) no("il +3 di " + chi + " (a 4) non arriva");
            await W.dorme(200);
            var R2 = await ricaricaHost("asta");
            if (!R2.asta || R2.fase !== "asta") no("la copia ricordata non è nell'asta: " + R2.fase);
            if (!await W.aspetta(function () { var z = vm(C); return z.fase === "asta" && z.asta && z.asta.n !== a.n; }, 8000)) no("dopo la ricarica il lotto non riparte (fase " + vm(C).fase + ")");
            var z2 = vm(C).asta;
            if (z2.offerta !== 1 || z2.leaderId !== chooser || z2.carta.nome !== a.carta.nome) no("il lotto ripreso: " + JSON.stringify({ offerta: z2.offerta, leader: z2.leaderId, carta: z2.carta.nome }) + " (voluto 1 di " + chooser + ", " + a.carta.nome + ")");
            var cr = v.giocatori.map(function (g) { return g.crediti; }).join(), cr2 = vm(C).giocatori.map(function (g) { return g.crediti; }).join();
            if (cr !== cr2) no("i crediti sono cambiati con la ripresa: " + cr + " → " + cr2);
            x.push("lotto «" + a.carta.nome + "» ripartito da 1");
            continue;
          }
        }
        // gli altri passano
        v.giocatori.forEach(function (g) { if (g.haCarta || g.id === a.leaderId || a.passati.indexOf(g.id) >= 0) return; if (g.nome === "Paky") { var bp = bott(P, ".sa-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(g.nome, { t: "passa", n: a.n }); });
        await W.dorme(400); continue;
      }
      if (v.fase === "voto" && v.voto) {   // ⭐ la passerella: 4 stelle da tutti a ogni kit
        if (!fatto.voto && v.voto.per !== idDi("Giulia")) {
          fatto.voto = true;
          var k0 = v.voto.k;
          manda("Giulia", { t: "voto", per: v.voto.per, v: 4, s: v.sessione });
          if (!await W.aspetta(function () { return (vm(C).hannoVotato || []).indexOf(idDi("Giulia")) >= 0; }, 3000)) no("il voto di Giulia non arriva");
          await W.ricarica("Giulia"); var G2 = W.finestra("Giulia"); senzaAnimazioni(G2);
          var R3 = await ricaricaHost("voto");
          if (R3.fase !== "voto") no("la copia ricordata non è nella passerella: " + R3.fase);
          if (!await W.aspetta(function () { var z = vm(C); return z.fase === "voto" && z.voto && z.voto.k === k0 && (z.hannoVotato || []).indexOf(idDi("Giulia")) >= 0 && z.restaVoto > 0; }, 8000)) no("dopo la ricarica la passerella non continua dallo stesso kit col voto di Giulia (" + JSON.stringify({ fase: vm(C).fase, voto: vm(C).voto }) + ")");
          if (!await W.aspetta(function () { return /Hai dato 4 ⭐/.test(T(W.finestra("Giulia"))); }, 6000)) no("Giulia ricaricata non ritrova «Hai dato 4 ⭐»");
          x.push("passerella ripresa (" + Math.round(vm(C).restaVoto / 1000) + " s)");
        }
        var vv = vm(C);
        if (vv.fase === "voto" && vv.voto) vv.giocatori.forEach(function (g) {
          if (g.id === vv.voto.per || (vv.hannoVotato || []).indexOf(g.id) >= 0) return;
          if (g.nome === "Paky") { var kk = qa(P, ".as-pas-sc .as-stelle button")[3]; if (kk) kk.click(); } else manda(g.nome, { t: "voto", per: vv.voto.per, v: 4, s: vv.sessione });
        });
        await W.dorme(500); continue;
      }
      await W.dorme(300);
    }
    if (vm(C).fase !== "fine") no("la partita ripresa non arriva alla classifica (fase " + vm(C).fase + ")");
    if (!fatto.busta || !fatto.asta || !fatto.voto) no("non ho provato tutto: " + JSON.stringify(fatto));
    var cl = vm(C).classifica || [];
    if (cl.length !== 3) no("la classifica ha " + cl.length + " righe");
    var sl = cl.map(function (r) { return r.nome + " " + r.stelle; }).join(", ");
    if (cl.some(function (r) { return r.stelle !== 4; })) no("le medie non sono tutte 4: " + sl);
    x.push("classifica " + sl);
    return x.join(" · ");
  } });

  // ===================================================================== nr0 (🔨 3 dic 2026 notte: niente round speciali)
  COPIONE.aggiungi("nr0", { nome: "🔨 L'Asta dei temi senza round speciali: riassunto, regole, ⚙️ senza «🎭 I round»; la Mini Asta del Fanta con le sue buste come prima", fai: async function () {
    delete W.__astaRoundSpeciali; await A.temiAsta("asta-temi");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), g = {}, gf = {}, x = [];
    new Function("SG", src)({ registra: function (q) { if (q.id === "asta") Object.assign(g, q); if (q.id === "astafanta") Object.assign(gf, q); }, bot: W.SG && SG.bot });
    var r0 = g.riassunto({ crediti: 15, round: "misti" }), r1 = g.riassunto({ crediti: 15, round: "normali" }), r2 = g.riassunto({ crediti: 15, tema: "zombie" });
    if (/round|✉️|📦|🎭/.test(r0 + r1 + r2)) no("il riassunto parla ancora dei round: «" + r0 + "» / «" + r1 + "»");
    if (!/^🧟 Sopravvivenza Zombie · 20 crediti$/.test(r2)) no("il riassunto dello Zombie: «" + r2 + "»");
    var reg = g.regole.join(" ");
    [/busta chiusa/, /lotto doppio/, /pacco a sorpresa/, /Quattro round diversi/].forEach(function (re) { if (re.test(reg)) no("le regole dicono ancora " + re); });
    [/<b>\+1<\/b> o <b>\+3<\/b>/, /Chi ha già l'offerta più alta <b>può rialzare ancora<\/b>/, /Alla fine il racconto/, /Il Colpo in Banca/].forEach(function (re) { if (!re.test(reg)) no("le regole non dicono più " + re); });
    var tieni = localStorage.getItem("sg_asta_formato"); localStorage.removeItem("sg_asta_formato");
    try {
      var box = document.createElement("div"), dove = { round: "misti" };
      g.impostazioni(box, dove, { el: mk, modo: "online" });
      var ch = chipBox(box, /Tutti diversi/);
      if (ch && !ch.parentNode.parentNode.hidden) no("nel ⚙️ si vede ancora «🎭 I round»");
      if ([].some.call(box.querySelectorAll(".etichetta"), function (e) { return /I round/.test(e.textContent) && e.getClientRects().length && !e.parentNode.hidden; })) no("nel ⚙️ c'è ancora l'etichetta «🎭 I round»");
    } finally { if (tieni == null) localStorage.removeItem("sg_asta_formato"); else localStorage.setItem("sg_asta_formato", tieni); }
    // la Mini Asta del Fanta: le sue buste restano
    var f1 = gf.riassunto({ formato: "fanta", compra: "buste" }), f2 = gf.riassunto({ formato: "fanta", compra: "big" }), f3 = gf.riassunto({ formato: "fanta" });
    if (!/✉️ tutta a buste/.test(f1) || !/✉️ buste per i big/.test(f2) || !/^⚽ 20 crediti · rosa da 5/.test(f3)) no("i riassunti della Mini Asta: «" + f1 + "» / «" + f2 + "» / «" + f3 + "»");
    var regF = gf.regole.join(" ");
    if (!/tutta a buste/.test(regF) || !/buste solo per i big/.test(regF) || !/Chi ha già l'offerta più alta <b>può rialzare ancora<\/b>/.test(regF)) no("le regole della Mini Asta non dicono più le buste o il rialzo da soli");
    x.push("«" + r0 + "»", "regole " + g.regole.length + " paragrafi senza round", "Mini Asta «" + f1 + "»");
    return x.join(" · ");
  } });

  // ===================================================================== nr1, nr2 (aiuti comuni)
  var NR_NOMI = ["Paky", "Giulia", "Luca"], NR_IMP = { formato: "temi", tema: "zombie", crediti: 15, round: "misti", maledetta: false };
    async function apri(speciali) {
      var o = { x: 0, pa: true, soloVisibili: !speciali, roundSpeciali: !!speciali, prima: function (w) { vedeAsta(w); w.__imp = NR_IMP; w.__ricordaSpia = true; } };
      var P = await W.apriTel("Paky", o), C = await W.apriStanza(P, "L'Asta");
      senzaAnimazioni(P);
      for (var i = 1; i < NR_NOMI.length; i++) { var w0 = await W.apriTel(NR_NOMI[i], { hash: "gioco=asta&stanza=" + C, x: 185 * i, soloVisibili: !speciali, roundSpeciali: !!speciali, prima: vedeAsta }); senzaAnimazioni(w0); }
      if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3; }, 12000)) no("non sono entrati in 3");
      W.clicca(P, /Comincia/);
      if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
      return { P: P, C: C };
    }
    // fino al racconto: chi sceglie prende la prima carta, gli altri passano (l'asta si chiude subito); ogni(v) guarda ogni foto
    async function finoAlRacconto(o, fino, ogni) {
      var P = o.P, C = o.C;
      while (Date.now() < fino) {
        var v = vm(C); if (ogni) { var stop = await ogni(v); if (stop) return v; }
        if (v.fase === "racconto" || v.fase === "voto" || v.fase === "fine") return v;
        if (v.fase === "scelta") {
          if (v.sceglieId === "host") { var cc = qa(o.P, ".as-griglia .as-carta:not([disabled])")[0]; if (cc) cc.click(); }
          else manda(nomeDiId(C, v.sceglieId), { t: "scegli", idx: 0, n: v.nScelta, nome: v.tavolo[0].nome });
          await W.aspetta(function () { return vm(C).fase !== "scelta" || vm(C).nScelta !== v.nScelta; }, 4000); continue;
        }
        if (v.fase === "busta" && v.busta) {
          var b = v.busta;
          b.gara.forEach(function (id) { var n = nomeDiId(C, id); if (n && n !== "Paky" && b.chiusi.indexOf(id) < 0) manda(n, { t: "busta", n: b.n, q: 1 }); });
          var okP = bott(o.P, ".as-bus-piede .btn", /Chiudo la busta|Non offro/); if (okP) okP.click();
          await W.aspetta(function () { return vm(C).fase !== "busta" || (vm(C).busta || {}).n !== b.n; }, 17000); continue;
        }
        if (v.fase === "asta" && v.asta) {
          var a = v.asta;
          NR_NOMI.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(o.P, ".sa-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: a.n }); });
          await W.aspetta(function () { return vm(C).fase !== "asta" || (vm(C).asta || {}).n !== a.n; }, 15000); continue;
        }
        W.clicca(o.P, /Vedi le carte|Avanti/); await W.dorme(300);
      }
      return vm(C);
    }
    function speciale(v) {   // quello che non deve esserci più
      var c = (v.tavolo || []).filter(function (q) { return q && (q.bonus || q.pacco); })[0] || (v.asta && v.asta.carta && (v.asta.carta.bonus || v.asta.carta.pacco) ? v.asta.carta : null);
      if (v.fase === "busta") return "la busta chiusa";
      if (c) return "la carta «" + (c.pacco ? "pacco" : c.nome + " + " + c.bonus.nome) + "» sul tavolo";
      if ((v.tipi || []).some(function (t) { return t !== "normale"; })) return "i round " + v.tipi.join(", ");
      if (v.tipo && v.tipo !== "normale") return "il round «" + v.tipo + "»";
      return null;
    }
  COPIONE.aggiungi("nr1", { nome: "🔨 L'Asta online in 3 senza round speciali: la regola ricordata «misti» fa 4 round normali fino al racconto", fai: async function () {
    var x = [];
    // com'è per chi gioca: la regola ricordata «misti» fa 4 round normali
    var o1 = await apri(false), giri = {}, aste = 0, nA = -1;
    var v1 = await finoAlRacconto(o1, Date.now() + 150000, function (v) {
      var sp = speciale(v); if (sp) no("round " + ((v.roundIdx || 0) + 1) + ": c'è ancora " + sp);
      if (v.roundIdx != null && v.roundIdx < 4) giri[v.roundIdx] = 1;
      if (v.fase === "asta" && v.asta && v.asta.n !== nA) { nA = v.asta.n; aste++; }
    });
    if (v1.fase !== "racconto") no("la partita senza round speciali non arriva al racconto (fase " + v1.fase + ")");
    if (Object.keys(giri).length !== 4) no("i round visti sono " + Object.keys(giri).join());
    var kit = (vm(o1.C).giocatori || []).map(function (g) { return (g.kit || []).length; });
    if (kit.some(function (n) { return n !== 4; })) no("i kit non hanno 4 carte a testa: " + kit.join());
    x.push("regola «misti»: 4 round normali, " + aste + " aste, kit da 4");
    return x.join(" · ");
  } });

  // ===================================================================== nr2
  COPIONE.aggiungi("nr2", { nome: "🔨 L'Asta online in 3: una partita cominciata coi round speciali e ripresa a busta chiusa continua con l'asta normale fino al racconto", fai: async function () {
    var x = [];
    // una partita cominciata coi round speciali (la spia li riaccende) e ripresa a busta chiusa col gioco di adesso
    var o2 = await apri(true), b0 = null;
    var v2 = await finoAlRacconto(o2, Date.now() + 120000, function (v) { if (v.fase === "busta" && v.busta && v.busta.gara.length >= 2) { b0 = v.busta; return true; } });
    if (!b0) no("non arrivo alla busta chiusa coi round speciali accesi (fase " + v2.fase + ")");
    await W.dorme(300);
    var R = W.__ricordo; if (!R || R.fase !== "busta") no("la copia ricordata non è nella busta: " + (R && R.fase));
    if ((R.tipi || []).join() !== "normale,busta,doppio,pacco") no("la copia ricordata non ha i round speciali: " + (R.tipi || []).join());
    o2.P = await W.ricarica("Paky", { pa: true, soloVisibili: true, roundSpeciali: false, prima: function (w) { vedeAsta(w); w.__imp = NR_IMP; w.__ricordaSpia = true; w.__ripresa = R; } }); senzaAnimazioni(o2.P);
    if (o2.P.__astaRoundSpeciali) no("dopo la ricarica l'host ha ancora la spia dei round speciali");
    if (!await W.aspetta(function () { var z = vm(o2.C); return z.fase === "asta" && z.asta && z.asta.carta && z.asta.carta.nome === b0.carta.nome; }, 10000)) no("dopo la ricarica la carta della busta non va all'asta normale (fase " + vm(o2.C).fase + ")");
    var z = vm(o2.C);
    if (z.asta.leaderId !== b0.chooserId || z.asta.offerta !== 1) no("l'asta ripresa: leader " + z.asta.leaderId + " offerta " + z.asta.offerta + " (voluto " + b0.chooserId + ", 1)");
    x.push("ripresa a busta chiusa → «" + b0.carta.nome + "» all'asta normale da 1");
    var v3 = await finoAlRacconto(o2, Date.now() + 150000, function (v) { var sp = speciale(v); if (sp) no("dopo la ripresa, round " + ((v.roundIdx || 0) + 1) + ": c'è ancora " + sp); });
    if (v3.fase !== "racconto") no("la partita ripresa non arriva al racconto (fase " + v3.fase + ")");
    var kit2 = (vm(o2.C).giocatori || []).map(function (g) { return (g.kit || []).length; });
    x.push("poi round normali fino al racconto (kit " + kit2.join(", ") + ")");
    return x.join(" · ");
  } });

  // ===================================================================== paR: le prove di prima
  COPIONE.aggiungi("paR", { nome: "Le prove di prima dell'Asta (rialzo da soli, carta maledetta, Sala), coi round normali dove servono", fai: async function (opz) {
    var lista = (opz && opz.solo) || ["ar1", "ar2", "ar3", "ar4", "ac1", "ac2", "ac3", "ac4", "g8a0", 223, "223f"], out = [];
    if (!COPIONE.scenari.ar1) await COPIONE.carica("migliora/asta-rialzo.js");
    if (!COPIONE.scenari.ac1) await COPIONE.carica("migliora/asta-rialzo-controllo.js");
    if (!COPIONE.scenari.g8a0) await COPIONE.carica("migliora2/g8-asta-pesca.js");
    if (!COPIONE.scenari[223]) await COPIONE.carica("passo2/gruppo-c.js");
    // (le prove di prima sono fatte per l'asta a rilanci: i temi coi round «Tutti normali»)
    var apri = W.apriTel;
    W.apriTel = function (nome, o) {
      o = Object.assign({}, o || {}, { pa: true }); var prima = o.prima;
      o.prima = function (w) { if (prima) prima(w); w.__imp = Object.assign({ round: "normali" }, w.__imp || {}); };
      return apri.call(this, nome, o);
    };
    try {
      for (var i = 0; i < lista.length; i++) { var r = await COPIONE.prova(lista[i]); out.push(r.slice(0, 260)); }
    } finally { W.apriTel = apri; }
    var nos = out.filter(function (r) { return / NO · /.test(r); });
    if (nos.length) no(nos.join(" ||| "));
    return out.map(function (r) { return r.split(" · ")[0]; }).join(", ");
  } });
  // ===================================================================== bu1-bu5: ✉️ IL FANTA A BUSTE (2 nov 2026, il proprietario)
  // bu1 ⚙️ «💰 Come si compra» (3 scelte, di base l'asta normale), riassunto e regole; i conti delle buste (pari, spareggio, nessuno)
  // bu2 stesso telefono in 3, «Tutta a buste»: buste segrete passando il telefono; 1ª: 3, 5, passo → vince 5 (chi passa per primo, poi a caso);
  //     2ª: tutti 2 → spareggio solo tra loro, tutti 3 → la ruota; 3ª: tutti passano → «NESSUNO!»; poi fino alla classifica
  // bu3 da solo come IL PAPPONE, «Tutta a buste», fino alla classifica
  // bu4 online in 3, «Tutta a buste»: nella foto mai le offerte; Giulia chiude a 4 e ricarica (ritrova «Busta chiusa: 4 💰»), Luca ricarica
  //     mentre scrive e poi passa; spareggio (Luca guarda), ruota uguale su tutti; misure a 360x640 e 412x915; fino alla classifica
  // bu5 stesso telefono in 3, «Buste solo per i big»: a busta solo chi vale da BIG_DA in su, gli altri all'asta normale
  // bu6 🎲 (18 nov 2026, il proprietario: «spargi le buste a caso, così non si capisce prima: è la nostra regola di non fare spoiler»; prima si
  //     aprivano dalla più bassa e l'ultima era SEMPRE chi vince): 6.000 aperture a caso (da 2 a 10 in gara, chi passa, spareggi): chi passa
  //     sempre per primo; le altre in ordine a caso e chi vince esce in OGNI posizione, circa una volta su n (mai sempre l'ultima); la 👑 del
  //     piano sempre sulla busta più alta finora (pari: «pari»), l'ultima busta contro la 👑 e chi vince è una delle due; stesso tempo tra una
  //     busta e l'altra; ogni apertura col suo seme
  // bu7 🎡 (18 nov 2026, il proprietario: lo spareggio è inutile se nessuno dei pari può alzare, «fa solo perdere tempo») i conti (tuttiAlMax) e
  //     stesso telefono in 3: 1ª Paky e Giulia scrivono il loro massimo, Luca passa → NIENTE spareggio, subito la ruota («Tutti al massimo»),
  //     chi vince paga il massimo; 2ª pari tra chi ha vinto (ora al massimo) e uno che può ancora alzare → lo spareggio come prima; poi fino
  //     alla classifica
  // bu8 🎡 online in 3: chi tiene la partita (Paky) ricarica mentre si scrive la prima busta (la busta riparte da capo), poi Paky e Giulia
  //     al massimo e Luca passa → subito la ruota su tutti i telefoni («Tutti al massimo»), mai la busta dello spareggio; fino alla classifica
  // ru2 ● LA RUOTINA, PALLINI E TIC (19 nov 2026, il proprietario: il tic si sentiva anche dove non c'era nessun pallino; «crea suspense»).
  //     ru2 online in 3 (Paky e Giulia al massimo, Luca passa → subito la ruota; tutti e 3 i telefoni), ru3 sullo stesso telefono: sul disco un
  //     pallino GRANDE dove cambia lo spicchio e uno PICCOLO (metà) a metà spicchio (si guardano i pixel); fotogramma per fotogramma la
  //     lancetta scatta SOLO e SEMPRE quando un pallino le passa sotto, anche quando rallenta; il suono del tic solo nei fotogrammi del tic e,
  //     quando rallenta (tic a più di 55 ms l'uno dall'altro), su ogni pallino. (ru1, la ruota online uguale su tutti, sta in asta-ruota.js)
  function testoDi(w, s) { var e = q(w, s); return e ? e.textContent : ""; }
  function credDi(w, nome) { var sq = qa(w, ".st-sq").filter(function (x) { var b = x.querySelector(".st-sq-nomi b"); return b && b.textContent === nome; })[0]; var m = sq && /(\d+) 💰/.exec(sq.querySelector(".st-sq-nomi small").textContent); return m ? +m[1] : null; }
  function righeApri(w) { return qa(w, ".st-apri .as-buste .r").map(function (r) { return [].map.call(r.childNodes, function (c) { return c.textContent; }).join(" ").replace(/\s+/g, " ").trim(); }); }
  // (stesso telefono) chi ha il telefono scrive la sua busta: vuoi(nome, spareggio) = l'offerta (0 = passo, o «resto»)
  async function scriviBusta(P, vuoi) {
    var testa = testoDi(P, ".as-bus-testa"), nome = testa.replace(/^.*· /, "").trim(), sp = /Spareggio/.test(testa), x = vuoi(nome, sp);
    if (!x) { var ps = bott(P, ".schermata .piede .btn", /Passo|Resto a/); if (!ps) no("nella busta di " + nome + " non c'è «Passo» («" + T(P).slice(-120) + "»)"); ps.click(); return nome + " 0"; }
    var v = function () { return parseInt(testoDi(P, ".as-bst .v"), 10); }, piu = bott(P, ".as-bst button", /^\+$/);
    if (!piu) no("nella busta di " + nome + " non c'è il + («" + T(P).slice(-120) + "»)");
    for (var k = 0; k < 40 && v() < x; k++) piu.click();
    var ok = bott(P, ".schermata .piede .btn", new RegExp("Chiudo: " + x + " 💰"));
    if (!ok) no("il tasto di " + nome + " non dice «Chiudo: " + x + " 💰» (è a " + v() + ")");
    ok.click(); return nome + " " + x;
  }
  async function motoreAsta(w) {   // il file del gioco con le funzioni delle buste portate fuori (solo per la prova)
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), fuori = {}, ag = "function costruisciMazzoFanta(n) {";
    src = src.replace(ag, "FUORI.contaBuste = contaBuste; FUORI.apertura = apertura; FUORI.apriMs = apriMs; FUORI.righeDi = righeDi; FUORI.pianoApri = pianoApri; FUORI.tuttiAlMax = tuttiAlMax; FUORI.maxFanta = maxFanta; FUORI.BIG = BIG_DA; " + ag);
    var g = {}; new w.Function("SG", "FUORI", src)({ registra: function (x) { g[x.id] = x; }, bot: w.SG && w.SG.bot }, fuori);
    fuori.giochi = g; return fuori;
  }
  COPIONE.aggiungi("bu1", { nome: "Fanta a buste: ⚙️ «💰 Come si compra», riassunto, regole e i conti delle buste", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), M = await motoreAsta(w), f = M.giochi.astafanta, x = [];
    var box = document.createElement("div"), dove = {};
    var el = function (tag, a, figli) { var e = document.createElement(tag); a = a || {}; Object.keys(a).forEach(function (k) { if (k === "text") e.textContent = a[k]; else if (k === "class") e.className = a[k]; else if (k === "style") e.style.cssText = a[k]; else if (k === "onclick") e.onclick = a[k]; else e.setAttribute(k, a[k]); }); (figli || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }); return e; };
    document.body.appendChild(box); f.impostazioni(box, dove, { el: el, modo: "telefono" });
    var chips = [].slice.call(box.querySelectorAll(".modo-chip")).map(function (b) { return b.textContent; }).join(" | ");
    if (!/Come si compra/.test(box.textContent) || !/Asta normale/.test(chips) || !/Tutta a buste/.test(chips) || !/Buste solo per i big/.test(chips)) no("le tre scelte non ci sono: " + chips);
    if (dove.compra !== "normale") no("di base non è l'asta normale: " + dove.compra);
    [].slice.call(box.querySelectorAll(".modo-chip")).filter(function (b) { return /Tutta a buste/.test(b.textContent); })[0].click();
    if (dove.compra !== "buste") no("toccando «Tutta a buste» resta " + dove.compra);
    box.remove();
    if (!/tutta a buste/.test(f.riassunto({ compra: "buste" })) || !/buste per i big/.test(f.riassunto({ compra: "big" })) || /buste/.test(f.riassunto({}))) no("i riassunti: " + f.riassunto({ compra: "buste" }) + " / " + f.riassunto({ compra: "big" }) + " / " + f.riassunto({}));
    var reg = f.regole.join(" ");
    if (!/Come si compra/.test(reg) || !/spareggio/.test(reg) || !/ruota/.test(reg) || !/Mai «vince chi ha chiuso prima»/.test(reg)) no("le regole non spiegano le buste");
    var C = M.contaBuste;
    var r1 = C([{ id: "a", q: 3 }, { id: "b", q: 5 }, { id: "c", q: 0 }], 0); if (r1.prezzo !== 5 || r1.primi.length !== 1 || r1.primi[0].id !== "b") no("3, 5, passo: " + JSON.stringify(r1));
    var r2 = C([{ id: "a", q: 4 }, { id: "b", q: 4 }, { id: "c", q: 2 }], 0); if (r2.prezzo !== 4 || r2.primi.length !== 2) no("4, 4, 2 non è pari: " + JSON.stringify(r2));
    var r3 = C([{ id: "a", q: 0 }, { id: "b", q: 0 }], 4); if (r3.prezzo !== 4 || r3.primi.length !== 2) no("spareggio con tutti e due «resto» non è ancora pari: " + JSON.stringify(r3));
    var r4 = C([{ id: "a", q: 6 }, { id: "b", q: 0 }], 4); if (r4.prezzo !== 6 || r4.primi[0].id !== "a") no("spareggio 6 contro «resto a 4»: " + JSON.stringify(r4));
    var r5 = C([{ id: "a", q: 0 }, { id: "b", q: 0 }], 0); if (!r5.nessuno) no("tutti passano non è «nessuno»: " + JSON.stringify(r5));
    var ap = M.apertura({ n: 1, sp: 0 }, [{ id: "a", nome: "A", q: 3 }, { id: "b", nome: "B", q: 5 }, { id: "c", nome: "C", q: 0 }], r1);
    if (ap.buste[0].q !== 0 || ap.buste.slice(1).map(function (b) { return b.q; }).sort().join(",") !== "3,5" || ap.fine !== "vince") no("l'apertura: chi passa non è per primo, o le buste non sono quelle scritte: " + JSON.stringify(ap));
    var ms = M.apriMs(M.righeDi(ap)), ms10 = M.apriMs(10); if (ms < 5000 || ms > 8000 || ms10 > 10500) no("l'apertura dura " + ms + " ms in 3 e " + ms10 + " ms in 10");
    x.push("3 scelte (di base l'asta normale), riassunti e regole; conti: vince, pari, spareggio, resto, nessuno; apertura in 3 " + ms + " ms, in 10 " + ms10 + " ms; big da " + M.BIG);
    return x.join(" · ");
  } });
  COPIONE.aggiungi("bu2", { nome: "Fanta a buste sullo stesso telefono in 3: buste passando il telefono, apertura, spareggio, ruota, nessuno, fino alla classifica", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], P = await partitaLocale({ formato: "fanta", compra: "buste", giornata: false }, NOMI), x = [], fase = 0, fino = Date.now() + 300000, primo = null, misure = [], prima = null, apriK = null, aperto = -1;
    W.clicca(P, /Comincia l'asta/);
    var piano = [function (n) { return { Paky: 3, Giulia: 5, Luca: 0 }[n]; }, function (n, sp) { return sp ? 3 : 2; }, function () { return 0; }];
    while (Date.now() < fino && !q(P, ".st-rivela")) {
      if (/Passa il telefono a/.test(T(P))) { W.clicca(P, /^Sono /); await W.dorme(100); continue; }
      if (q(P, ".as-bus-testa")) {
        if (!misure.length) misure = misure.concat(await misura("Paky", "la busta", [".as-bus-carta", ".as-bst", ".schermata .piede .btn"]), ["x"]);
        if (fase < 3) await scriviBusta(P, piano[fase]);
        else await scriviBusta(P, function (n) { if (primo === null) { primo = n; return 1; } return 0; });
        await W.dorme(100); continue;
      }
      var ap = q(P, ".st-apri"), k = ap && (ap.classList.contains("st-ruota") ? "ruota" : testoDi(P, ".st-apri h4"));
      if (ap && !ap.__visto) {
        ap.__visto = true; apriK = k; primo = null; aperto = fase; await W.dorme(250);
        var rr = righeApri(P), fine = testoDi(P, ".st-apri .fine");
        if (fase === 0) {
          if (rr.length !== 3 || !/Luca passa/.test(rr[0]) || !rr.some(function (r) { return /Paky.*3 💰/.test(r); }) || !rr.some(function (r) { return /🏆.*Giulia.*5 💰/.test(r); })) no("1ª apertura: " + JSON.stringify(rr));
          misure = misure.concat(await misura("Paky", "l'apertura delle buste", [".st-apri"]));
          prima = credDi(P, "Giulia"); x.push("1ª: " + rr.join(" / "));
        } else if (fase === 1 && !/Spareggio/.test(k) && k !== "ruota") {
          if (!/Spareggio tra/.test(fine) || rr.filter(function (r) { return /⚔️/.test(r); }).length < 2) no("2ª, tutti a 2: niente spareggio («" + fine + "», " + JSON.stringify(rr) + ")");
          x.push("2ª: " + fine);
        } else if (fase === 1 && /Spareggio/.test(k)) {
          if (!/decide la ruota/.test(fine)) no("spareggio tutti a 3: niente ruota («" + fine + "», " + JSON.stringify(rr) + ")");
          prima = NOMI.map(function (n) { return credDi(P, n); });
        } else if (fase === 1 && k === "ruota") {
          misure = misure.concat(await misura("Paky", "la ruota", [".st-ruota .rg-tutto"]));
          var cvR = q(P, ".st-ruota canvas.disco"), nmR = cvR ? cvR.getAttribute("data-nomi").split(",") : [], kR = cvR ? +cvR.getAttribute("data-spicchi") : 0;
          if (nmR.length !== 3) no("la ruota non ha i 3 nomi: " + nmR.join(", "));
          if (kR < 12 || kR % 3) no("la ruota (6 nov) ha tanti spicchi coi nomi alternati: qui " + kR);
          x.push("🎡 ruota tra " + nmR.join(", ") + " (" + kR + " spicchi)");
        } else if (fase === 2) {
          if (!/Nessuno lo vuole/.test(fine) || !/passano/.test(rr[0] || "")) no("3ª, tutti passano: «" + fine + "» " + JSON.stringify(rr));
        }
        continue;
      }
      var tb = testoDi(P, ".sa-aggiudicato");
      if (tb && !ap && fase < 3 && aperto === fase) {
        if (fase === 0) { if (tb !== "AGGIUDICATO!" || credDi(P, "Giulia") !== prima - 5) no("1ª: Giulia non paga 5 (" + prima + " → " + credDi(P, "Giulia") + ", «" + tb + "»)"); fase = 1; }
        else if (fase === 1 && apriK === "ruota") {
          var dopo = NOMI.map(function (n) { return credDi(P, n); }), pagato = NOMI.filter(function (n, i) { return prima[i] - dopo[i] === 3; });
          if (tb !== "AGGIUDICATO!" || pagato.length !== 1) no("dopo la ruota non paga 3 uno solo: " + JSON.stringify(prima) + " → " + JSON.stringify(dopo));
          x.push("la ruota dà il calciatore a " + pagato[0] + " per 3"); fase = 2;
        }
        else if (fase === 2 && apriK) { if (tb !== "NESSUNO!") no("3ª: tutti passano ma c'è «" + tb + "»"); fase = 3; }
        aperto = -1;
      }
      await W.dorme(150);
    }
    if (!q(P, ".st-rivela")) no("il fanta a buste non arriva alla classifica (fase " + fase + ", «" + T(P).slice(0, 100) + "»)");
    if (fase < 3) no("non sono passate tutte le buste di prova (fase " + fase + ")");
    misure = misure.filter(function (m) { return m !== "x"; }); if (misure.length) no(misure.join(" / "));
    return x.join(" · ") + " · classifica OK; misure a 360x640 e 412x915 OK";
  } });
  COPIONE.aggiungi("bu3", { nome: "Fanta a buste da solo (IL PAPPONE), fino alla classifica", fai: async function () {
    var P = await W.apriTel("IL PAPPONE", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta", compra: "buste", giornata: false }; } }), n = 0, fino = Date.now() + 120000;
    senzaAnimazioni(P);
    var tess = await W.aspetta(function () { return A.tessera(P, "Mini Asta Fantacalcio"); }, 6000); if (!tess) no("non trovo la tessera del fanta");
    tess.click(); await W.dorme(400);
    if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
    await W.aspetta(function () { return q(P, ".sala-riga input"); }, 3000);
    while (qa(P, ".sala-riga input").length > 1) { var tg = bott(P, ".sala-riga button", /✕|Togli|−/); if (!tg) break; tg.click(); await W.dorme(60); }
    qa(P, ".sala-riga input").forEach(function (c) { c.value = "IL PAPPONE"; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    for (var k = 0; k < 10 && !q(P, ".as-bus-testa") && !/Passa il telefono/.test(T(P)); k++) { await W.dorme(300); var b = qa(P, ".schermata .piede button").filter(function (x) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); }
    while (Date.now() < fino && !q(P, ".st-rivela")) {
      if (/Passa il telefono a/.test(T(P))) { W.clicca(P, /^Sono /); await W.dorme(100); continue; }
      if (q(P, ".as-bus-testa")) { await scriviBusta(P, function () { return 1; }); n++; await W.dorme(100); continue; }
      await W.dorme(200);
    }
    if (!q(P, ".st-rivela")) no("da solo non arriva alla classifica (" + n + " buste, «" + T(P).slice(0, 100) + "»)");
    if (n !== 5) no("da solo le buste sono " + n + " (voluto 5: la rosa)");
    return "5 buste da 1 credito, la rosa completa e la classifica";
  } });
  // su1 🃏 (10 nov 2026, il proprietario: «si sente solamente il suono iniziale… ed esce solamente il primo, poi gli altri sono senza suono»): alla
  //     scoperta della rosa ogni figurina che si gira ha il suo suono (fruscio + due note che salgono), l'ultima (la più cara) il piatto e quattro
  //     note; il «ti ti ti» della carica solo all'inizio. Da solo come IL PAPPONE, a buste, con l'orecchio finto (audioFinto: registra le note)
  COPIONE.aggiungi("su1", { nome: "Fanta: alla scoperta della rosa un suono per ogni figurina, più forte l'ultima", fai: async function () {
    var P = await W.apriTel("IL PAPPONE", { x: 0, pa: true, prima: function (w) { A.audioFinto(w); w.__imp = { formato: "fanta", compra: "buste", giornata: false }; } }), fino = Date.now() + 120000;
    senzaAnimazioni(P);
    var tess = await W.aspetta(function () { return A.tessera(P, "Mini Asta Fantacalcio"); }, 6000); if (!tess) no("non trovo la tessera del fanta");
    tess.click(); await W.dorme(400);
    if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
    await W.aspetta(function () { return q(P, ".sala-riga input"); }, 3000);
    while (qa(P, ".sala-riga input").length > 1) { var tg = bott(P, ".sala-riga button", /✕|Togli|−/); if (!tg) break; tg.click(); await W.dorme(60); }
    qa(P, ".sala-riga input").forEach(function (c) { c.value = "IL PAPPONE"; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    for (var k = 0; k < 10 && !q(P, ".as-bus-testa") && !/Passa il telefono/.test(T(P)); k++) { await W.dorme(300); var b = qa(P, ".schermata .piede button").filter(function (x) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); }
    while (Date.now() < fino && !q(P, ".st-rivela")) {
      if (/Passa il telefono a/.test(T(P))) { W.clicca(P, /^Sono /); await W.dorme(100); continue; }
      if (q(P, ".as-bus-testa")) { await scriviBusta(P, function () { return 1; }); await W.dorme(100); continue; }
      await W.dorme(200);
    }
    if (!q(P, ".st-rivela")) no("non arriva alla scoperta della rosa");
    var t0 = (P.__note.length ? P.__note[P.__note.length - 1].t : 0) + 0.01;   // (le note da qui in poi: la scoperta)
    // (16 nov 2026: dal 15 nov la scoperta è la classifica delle rose a figurine, «.cr»: ogni rosa esce intera col suo suono, l'ultima, la più
    // forte, col piatto e quattro note; la scoperta di prima, una figurina alla volta col «° posto», non c'è più. Da solo: una rosa, la più forte)
    if (!await W.aspetta(function () { var r = qa(P, ".cr .cr-r"); return r.length && r.every(function (x) { return x.classList.contains("su"); }); }, 12000)) no("la scoperta non finisce");
    await W.dorme(500);
    var l = P.__note.filter(function (x) { return x.t >= t0; });
    var top = [784, 988, 1175, 1568].every(function (f) { return l.some(function (x) { return x.f === f; }); }) ? l.filter(function (x) { return x.f === 1568; })[0].t : null;
    if (top == null) no("la rosa più forte non ha il suono forte (note: " + l.map(function (x) { return x.f; }).join(",") + ")");
    var tic = l.filter(function (x) { return x.f >= 520 && x.f <= 1220 && x.f !== 784 && x.f !== 988 && x.f !== 1175 && x.t < top - 0.05; });   // (FX.tic: 520 + 700 × p, prima della rosa)
    if (tic.length) no("si sente ancora il «ti ti ti» della carica (11 nov 2026, il proprietario: «non mettiamolo proprio»): " + tic.map(function (x) { return x.f; }).join(","));
    var figs = qa(P, ".cr .cr-r.su .cr-fimg, .cr .cr-r.su .cr-fnome").length; if (figs !== 5) no("nella rosa ci sono " + figs + " figurine");
    return "la rosa esce intera con le 5 figurine e il suono forte (piatto e quattro note); niente «ti ti ti»";
  } });
  COPIONE.aggiungi("bu4", { nome: "Fanta a buste online in 3: offerte segrete, chi ricarica, spareggio, ruota, misure, fino alla classifica", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], o = await telefoniOnline({ formato: "fanta", compra: "buste", giornata: false }, NOMI), P = o.P, C = o.C, x = [], misure = [], fatto = 0, fino = Date.now() + 360000, vistoN = 0;
    function win(n) { return n === "Paky" ? P : W.finestra(n); }
    async function chiudiUI(n, quanto) {   // con i tasti: + fino a quanto, poi «Chiudo»; 0 = «Passo» o «Resto»
      var w = win(n), ok;
      if (!quanto) { ok = await W.aspetta(function () { return bott(w, ".st-bf-tasti .btn", /Passo|Resto a/); }, 4000); if (!ok) no(n + " non ha «Passo» («" + T(w).slice(-140) + "»)"); ok.click(); return; }
      var piu = await W.aspetta(function () { return bott(w, ".st-bst button", /^\+$/); }, 4000); if (!piu) no(n + " non ha il + della busta («" + T(w).slice(-140) + "»)");
      for (var k = 0; k < 40 && parseInt(testoDi(w, ".st-bst .v"), 10) < quanto; k++) piu.click();
      ok = bott(w, ".st-bf-tasti .btn", new RegExp("Chiudo: " + quanto + " 💰")); if (!ok) no(n + ": il tasto non dice «Chiudo: " + quanto + " 💰» («" + T(w).slice(-140) + "»)"); ok.click();
    }
    async function aspettaFase(f, ms) { return W.aspetta(function () { return vm(C).fase === f; }, ms || 18000); }
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C);
      if (v.fase !== "busta" || !v.busta || v.busta.n === vistoN) { await W.dorme(150); continue; }
      var b = v.busta, gara = b.gara.map(function (id) { return nomeDiId(C, id); });
      vistoN = b.n;
      if (/"q"|offert/.test(JSON.stringify(b))) no("nella foto della busta ci sono le offerte: " + JSON.stringify(b));
      if (fatto === 0 && gara.length === 3) {
        misure = misure.concat(await misura("Giulia", "la busta (online)", [".st-bst", ".st-bf-tasti .btn", ".st-schermo"]));
        await chiudiUI("Giulia", 4);
        if (!await W.aspetta(function () { return (vm(C).busta || {}).chiusi && vm(C).busta.chiusi.indexOf(idDi("Giulia")) >= 0; }, 3000)) no("la busta di Giulia non arriva all'host");
        if (/"q"|offert/.test(JSON.stringify(vm(C).busta))) no("dopo la busta di Giulia la foto dice le offerte");
        if (!/Giulia[\s\S]{0,40}busta chiusa/.test(T(P))) no("l'host non vede «busta chiusa» sotto Giulia");
        await W.ricarica("Giulia"); senzaAnimazioni(W.finestra("Giulia"));
        if (!await W.aspetta(function () { return /Busta chiusa: 4 💰/.test(T(W.finestra("Giulia"))); }, 9000)) no("Giulia ricaricata non ritrova «Busta chiusa: 4 💰» («" + T(W.finestra("Giulia")).slice(-160) + "»)");
        await W.ricarica("Luca"); senzaAnimazioni(W.finestra("Luca"));   // (Luca ricarica mentre scrive: ritrova la busta da scrivere)
        await chiudiUI("Luca", 0); await chiudiUI("Paky", 2);
        if (!await aspettaFase("apri")) no("le buste non si aprono");
        var ap = vm(C).apri;
        if (ap.fine !== "vince" || ap.prezzo !== 4 || ap.primi[0] !== idDi("Giulia") || ap.buste[0].q !== 0 || ap.buste.slice(1).map(function (z) { return z.q; }).sort().join(",") !== "2,4") no("1ª apertura: " + JSON.stringify(ap));
        if (!await W.aspetta(function () { return righeApri(W.finestra("Luca")).length === 3; }, 3000)) no("Luca non vede le buste aperte");
        var ordL = qa(W.finestra("Luca"), ".st-tavolo .tav .bt").map(function (z) { return z.getAttribute("data-id"); }).join(","), ordH = ap.buste.map(function (z) { return z.id; }).join(",");
        if (ordL !== ordH) no("sul tavolo di Luca le buste non sono nell'ordine di chi tiene la partita: " + ordL + " / " + ordH);
        var duoL = qa(W.finestra("Luca"), ".st-tavolo .duo .bt").map(function (z) { return z.getAttribute("data-id"); }).sort().join(",");
        if (duoL !== [idDi("Paky"), idDi("Giulia")].sort().join(",")) no("su Luca l'ultima busta non va contro la 👑: " + duoL);
        misure = misure.concat(await misura("Luca", "l'apertura (online)", [".st-apri"]));
        if (!await aspettaFase("esito", 9000) || vm(C).esito.chiId !== idDi("Giulia") || vm(C).esito.prezzo !== 4) no("1ª: non va a Giulia per 4 (" + JSON.stringify(vm(C).esito) + ")");
        x.push("1ª: Giulia 4 (ricaricata), Paky 2, Luca passa (ricaricato) → Giulia per 4"); fatto = 1; continue;
      }
      if (fatto >= 1 && fatto <= 2 && gara.length >= 2) {
        var a1 = gara[0], a2 = gara[1], resto = gara.slice(2), pari = fatto === 1 ? 3 : 2;
        for (var i = 0; i < gara.length; i++) await chiudiUI(gara[i], i < 2 ? pari : 0);
        if (!await aspettaFase("apri") || vm(C).apri.fine !== "spareggio") no("pari a " + pari + ": niente spareggio (" + JSON.stringify(vm(C).apri) + ")");
        if (!await W.aspetta(function () { return vm(C).fase === "busta" && vm(C).busta && vm(C).busta.sp === pari; }, 9000)) no("lo spareggio non parte");
        var sb = vm(C).busta; if (sb.gara.length !== 2) no("nello spareggio non ci sono solo i due pari: " + JSON.stringify(sb.gara));
        if (sb.durata !== 10000) no("lo spareggio non dura 10 secondi: " + sb.durata);
        resto.forEach(function (n) { if (q(win(n), ".st-bf-tasti")) no(n + " non era pari ma può scrivere nello spareggio"); });
        if (fatto === 1) {   // ⚔️ il primo rilancia di 1, il secondo resta: vince il primo
          await chiudiUI(a1, pari + 1); await chiudiUI(a2, 0);
          if (!await aspettaFase("esito", 12000) || vm(C).esito.chiId !== idDi(a1) || vm(C).esito.prezzo !== pari + 1) no("spareggio: non vince " + a1 + " a " + (pari + 1) + " (" + JSON.stringify(vm(C).esito) + ")");
          x.push("2ª: " + a1 + " e " + a2 + " pari a " + pari + " → spareggio (" + (resto.join(", ") || "nessuno") + " guarda) → " + a1 + " per " + (pari + 1));
        } else {   // 🎡 tutti e due restano: la ruota, uguale su tutti
          await chiudiUI(a1, 0); await chiudiUI(a2, 0);
          if (!await aspettaFase("ruota", 12000)) no("ancora pari: niente ruota");
          var ru = vm(C).ruota;
          if (!await W.aspetta(function () { return NOMI.every(function (n) { return q(win(n), ".st-ruota .disco"); }); }, 3000)) no("la ruota non c'è su tutti i telefoni");
          if (!ru.piano || ru.piano.K < 12 || ru.piano.sp % ru.nomi.length !== ru.vince) no("il piano della ruota non va: " + JSON.stringify(ru.piano));
          if (!await aspettaFase("esito", 16000) || vm(C).esito.chiId !== ru.ids[ru.vince] || vm(C).esito.prezzo !== pari) no("la ruota non dà il calciatore a chi ha vinto (" + JSON.stringify(vm(C).esito) + ")");
          x.push("3ª: pari due volte → 🎡 ruota → " + ru.nomi[ru.vince] + " per " + pari);
        }
        fatto++; continue;
      }
      // le altre: chi è primo in gara offre 1, gli altri passano
      for (var j = 0; j < gara.length; j++) {
        var n = gara[j];
        if (n === "Paky") await chiudiUI("Paky", j === 0 ? 1 : 0);
        else manda(n, { t: "bustaF", n: b.n, q: j === 0 ? 1 : 0 });
      }
      await W.aspetta(function () { return vm(C).fase !== "busta" || (vm(C).busta || {}).n !== b.n; }, 18000);
    }
    if (vm(C).fase !== "fine") no("il fanta a buste online non arriva alla fine (" + vm(C).fase + ")");
    if (fatto < 3) no("non sono passate tutte le buste di prova (" + fatto + ")");
    if (!await W.aspetta(function () { return NOMI.every(function (n) { return q(win(n), ".st-rivela"); }); }, 8000)) no("la classifica non arriva a tutti");
    if (misure.length) no(misure.join(" / "));
    return x.join(" · ") + " · classifica su tutti; misure a 360x640 e 412x915 OK";
  } });
  COPIONE.aggiungi("bu5", { nome: "Fanta «Buste solo per i big» sullo stesso telefono in 3: a busta solo chi vale da 18 in su", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], P = await partitaLocale({ formato: "fanta", compra: "big", giornata: false }, NOMI), fino = Date.now() + 300000, nB = 0, nA = 0, primo = null, cartaA = "", ko = [];
    W.clicca(P, /Comincia l'asta/);
    var Q = Object.assign({}, P.SG_FANTA_QUOTAZIONI.valori), BIG = 18; Object.keys(Q).forEach(function (k) { var m = /^(.*) (\(.+\))$/.exec(k), g = m && (P.SG_NOMI_GIUSTI || {})[m[1]]; if (g) Q[g + " " + m[2]] = Q[k]; });   // (28 dic 2026: a schermo i nomi sono scritti giusti, con gli accenti)
    while (Date.now() < fino && !q(P, ".st-rivela")) {
      if (/Passa il telefono a/.test(T(P))) { W.clicca(P, /^Sono /); await W.dorme(100); continue; }
      if (q(P, ".as-bus-testa")) {
        if (primo === null) { var nm = testoDi(P, ".as-bus-carta .nm"), sq = testoDi(P, ".as-bus-carta .sm").replace(/^.* · /, ""), val = Q[nm + " (" + sq + ")"]; nB++; if (!(val >= BIG)) ko.push("a busta " + nm + " (" + val + ")"); }
        await scriviBusta(P, function (n) { if (primo === null) { primo = n; return 1; } return 0; });
        await W.dorme(100); continue;
      }
      primo = q(P, ".st-apri") ? primo : null;
      if (q(P, ".st-stadio .sa-pers") && !q(P, ".sa-aggiudicato") && !q(P, ".st-uff") && !q(P, ".st-apri") && prezzo(P) != null) {   // (.st-uff: il calciatore d'ufficio, 3 s prima del timbro)
        var k = testoDi(P, ".st-nome") + " (" + testoDi(P, ".st-squadra") + ")";
        if (k !== cartaA) { cartaA = k; nA++; if (!(Q[k] < BIG)) ko.push("all'asta normale " + k + " (" + Q[k] + ")"); }
        var c = capoNome(P);
        if (!c) { var pu = q(P, ".sa-pers.puo"); if (pu) pu.click(); }
        else qa(P, ".sa-pers").forEach(function (p) { var b = p.querySelector("b").textContent, ps = p.querySelector(".sa-passo"); if (b !== c && ps && ps.style.visibility !== "hidden" && !p.classList.contains("fuori")) ps.click(); });
      }
      await W.dorme(200);
    }
    if (!q(P, ".st-rivela")) no("«buste per i big» non arriva alla classifica (" + nB + " buste, " + nA + " aste)");
    if (ko.length) no(ko.join(" · "));
    if (!nB || !nA) no("in una partita " + nB + " buste e " + nA + " aste normali (volute tutte e due)");
    return nB + " big a busta, " + nA + " all'asta normale, fino alla classifica";
  } });
  COPIONE.aggiungi("bu6", { nome: "Fanta a buste: le buste si aprono in ordine a caso (chi vince esce in ogni posizione), 👑 su chi è in testa, l'ultima contro la 👑", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), M = await motoreAsta(w), pos = {}, ko = [], semi = {}, N = 6000;
    function rnd(n) { return Math.floor(Math.random() * n); }
    for (var k = 0; k < N && ko.length < 6; k++) {
      var n = 2 + rnd(9), sp = rnd(4) === 0 ? 1 + rnd(5) : 0, l = [];
      for (var i = 0; i < n; i++) l.push({ id: "g" + i, nome: "G" + i, q: rnd(3) === 0 ? 0 : (sp ? sp + 1 : 1) + rnd(12) });
      var r = M.contaBuste(l, sp), ap = M.apertura({ n: 1, sp: sp }, l, r), P = M.pianoApri(ap), val = function (b) { return b.q || sp; };
      if (!ap.seme) ko.push("l'apertura non ha il seme"); else semi[ap.seme] = 1;
      var passano = ap.buste.filter(function (b) { return !val(b); }), conti = ap.buste.filter(function (b) { return val(b); });
      if (ap.buste.slice(0, passano.length).some(function (b) { return val(b); })) ko.push("chi passa non è per primo: " + JSON.stringify(ap.buste));
      if (ap.buste.length !== n || l.some(function (o) { return !ap.buste.filter(function (b) { return b.id === o.id && b.q === o.q; }).length; })) ko.push("le buste non sono quelle scritte");
      if (r.nessuno || conti.length < 2) continue;
      var m = conti.length, top = 0, capo = null;   // la 👑: sempre sulla più alta finora
      conti.slice(0, m - 1).forEach(function (b) { var v = val(b), re = P.re[b.id]; if (v > top) { top = v; capo = b; if (re !== "testa") ko.push("busta da " + v + ", la più alta finora, senza «testa» (" + re + ")"); } else if (v === top) { if (re !== "pari") ko.push("busta pari con la 👑 senza «pari» (" + re + ")"); } else if (re) ko.push("busta da " + v + " più bassa della 👑 con «" + re + "»"); });
      if (P.duo.length !== 2 || P.duo[0] !== capo.id || P.duo[1] !== conti[m - 1].id) ko.push("il testa a testa non è la 👑 contro l'ultima: " + JSON.stringify(P.duo));
      if (!r.primi.some(function (x) { return x.id === capo.id || x.id === conti[m - 1].id; })) ko.push("chi vince non è né la 👑 né l'ultima busta");
      var tg = conti.slice(0, m - 1).map(function (b) { return P.giro[b.id]; }), d = tg.slice(1).map(function (t, j) { return Math.round((t - tg[j]) * 1000); });
      if (d.some(function (x) { return x !== d[0]; })) ko.push("il tempo tra una busta e l'altra cambia: " + d.join(","));
    }
    if (Object.keys(semi).length < N * 0.95) ko.push("i semi si ripetono: " + Object.keys(semi).length + " su " + N);
    for (var m2 = 2; m2 <= 10; m2++) for (var k2 = 0; k2 < 800; k2++) {   // in che posizione esce chi vince: 800 aperture per ogni numero di buste
      var l2 = []; for (var i2 = 0; i2 < m2; i2++) l2.push({ id: "g" + i2, nome: "G" + i2, q: 1 + rnd(30) });
      var r2 = M.contaBuste(l2, 0); if (r2.primi.length !== 1) continue;
      var a2 = M.apertura({ n: 1, sp: 0 }, l2, r2), iw = a2.buste.map(function (b) { return b.id; }).indexOf(r2.primi[0].id);
      pos[m2] = pos[m2] || []; while (pos[m2].length < m2) pos[m2].push(0); pos[m2][iw]++;
    }
    var righe = [];
    Object.keys(pos).forEach(function (m) {
      var c = pos[m], tot = c.reduce(function (a, b) { return a + b; }, 0);
      if (tot < 400) { ko.push("con " + m + " buste solo " + tot + " aperture"); return; }
      c.forEach(function (v, j) { if (v / tot < 0.4 / m || v / tot > 2 / m) ko.push("con " + m + " buste chi vince esce il " + Math.round(100 * v / tot) + "% delle volte per " + (j + 1) + "ª"); });
      righe.push(m + ": " + c.map(function (v) { return Math.round(100 * v / tot); }).join("/"));
    });
    if (ko.length) no(ko.slice(0, 6).join(" · "));
    return N + " aperture: chi passa sempre per primo, 👑 sempre sulla più alta finora, l'ultima busta sempre contro la 👑, stesso tempo tra le buste, un seme per apertura; in che posizione esce chi vince (% dalla 1ª all'ultima, per quante buste): " + righe.join(" · ");
  } });
  function maxDa(w) { var m = /fino a (\d+)/.exec(((w.document.querySelectorAll(".as-bus-regola")[1] || {}).textContent) || ""); return m ? +m[1] : null; }
  COPIONE.aggiungi("bu7", { nome: "Fanta a buste: pari e tutti al massimo = subito la ruota (niente spareggio); se uno dei pari può alzare, lo spareggio come prima", fai: async function () {
    var E = await W.apriTel("Bea", { x: 700 }), M = await motoreAsta(E), x = [], P;
    var gs = { a: { crediti: 20, conta: {} }, b: { crediti: 20, conta: {} }, c: { crediti: 21, conta: {} } }, g = function (id) { return gs[id]; };
    if (M.maxFanta(gs.a) !== 16) no("all'inizio il massimo non è 16: " + M.maxFanta(gs.a));
    var r1 = M.contaBuste([{ id: "a", q: 16 }, { id: "b", q: 16 }, { id: "x", q: 0 }], 0), r2 = M.contaBuste([{ id: "a", q: 16 }, { id: "c", q: 16 }], 0), r3 = M.contaBuste([{ id: "a", q: 16 }, { id: "b", q: 0 }], 15), r4 = M.contaBuste([{ id: "a", q: 16 }, { id: "b", q: 9 }], 0);
    if (!M.tuttiAlMax(r1, 0, g)) no("16 e 16, tutti e due al massimo: non va subito alla ruota");
    if (M.tuttiAlMax(r2, 0, g)) no("16 e 16 ma uno può arrivare a 17: salta lo spareggio");
    if (M.tuttiAlMax(r3, 15, g)) no("già nello spareggio: la regola nuova non c'entra");
    if (M.tuttiAlMax(r4, 0, g)) no("uno solo con l'offerta più alta: non è un pari");
    if (!M.tuttiAlMax(M.contaBuste([{ id: "a", q: 16 }, { id: "via", q: 16 }], 0), 0, g)) no("chi non c'è più non può alzare: dev'essere subito la ruota");
    r1.max = true; r2.max = false;
    if (M.apertura({ n: 1, sp: 0 }, [{ id: "a", nome: "A", q: 16 }, { id: "b", nome: "B", q: 16 }], r1).fine !== "massimo" || M.apertura({ n: 1, sp: 0 }, [{ id: "a", nome: "A", q: 16 }, { id: "c", nome: "C", q: 16 }], r2).fine !== "spareggio") no("la fine dell'apertura non è «massimo» / «spareggio»");
    x.push("conti: tutti al massimo → ruota; uno può alzare, già spareggio o vincitore solo → come prima");
    var NOMI = ["Paky", "Giulia", "Luca"]; P = await partitaLocale({ formato: "fanta", compra: "buste", giornata: false }, NOMI);
    W.clicca(P, /Comincia l'asta/);
    var fase = 0, fino = Date.now() + 300000, W1 = null, altro = null, spVista = false, ruote = [], prima = null, aperto = -1, fini = [];
    while (Date.now() < fino && !q(P, ".st-rivela")) {
      if (/Passa il telefono a/.test(T(P))) { W.clicca(P, /^Sono /); await W.dorme(100); continue; }
      if (q(P, ".as-bus-testa")) {
        var sp = /Spareggio/.test(testoDi(P, ".as-bus-testa"));
        if (fase === 0) { if (sp) no("1ª: tutti al massimo ma parte lo spareggio"); await scriviBusta(P, function (n) { return n === "Luca" ? 0 : maxDa(P); }); }
        else if (fase === 1) {
          if (sp) { spVista = true; await scriviBusta(P, function () { return 0; }); }
          else await scriviBusta(P, function (n) { if (n !== W1 && !altro) altro = n; return 1; });   // (tutti a 1: chi ha vinto la 1ª è al suo massimo, gli altri possono alzare)
        }
        else await scriviBusta(P, function (n) { if (prima === null) { prima = n; return 1; } return 0; });
        await W.dorme(100); continue;
      }
      var ap = q(P, ".st-apri");
      if (ap && !ap.__visto) {
        ap.__visto = true; aperto = fase; prima = null;
        if (ap.classList.contains("st-ruota")) { await W.dorme(200); ruote.push(fase + ": " + testoDi(P, ".st-apri h4")); }
        else { await W.dorme(250); fini.push(fase + ": " + testoDi(P, ".st-apri .fine")); }
        continue;
      }
      var tb = testoDi(P, ".sa-aggiudicato");
      if (tb && !ap && aperto === fase && fase < 2) {
        if (fase === 0) {
          var cr = NOMI.map(function (n) { return credDi(P, n); }), paga = NOMI.filter(function (n, i) { return cr[i] === 4; });
          if (paga.length !== 1 || paga[0] === "Luca") no("1ª: non paga 16 uno solo tra Paky e Giulia (" + cr.join(", ") + ")");
          if (!ruote.length || !/Tutti al massimo/.test(ruote[0])) no("1ª: niente ruota «Tutti al massimo» (" + ruote.join(" | ") + ")");
          if (!/tutti al massimo/.test(fini[0] || "")) no("1ª: alla fine dell'apertura non c'è «tutti al massimo» (" + fini.join(" | ") + ")");
          W1 = paga[0]; x.push("1ª: Paky e Giulia a 16 (il loro massimo), Luca passa → subito la ruota («" + ruote[0].replace(/^0: /, "") + "») → " + W1 + " paga 16"); fase = 1;
        } else if (fase === 1) {
          if (!spVista) no("2ª: un pari poteva alzare ma lo spareggio non c'è (" + fini.join(" | ") + ")");
          if (ruote.length > 1 && /Tutti al massimo/.test(ruote[1])) no("2ª: dopo lo spareggio la ruota dice «Tutti al massimo»");
          x.push("2ª: " + W1 + " al massimo e " + altro + " pari → spareggio come prima" + (ruote.length > 1 ? ", poi " + ruote[1].replace(/^1: /, "") : ""));
          fase = 2;
        }
        aperto = -1;
      }
      await W.dorme(120);
    }
    if (!q(P, ".st-rivela")) no("non arriva alla classifica (fase " + fase + ", «" + T(P).slice(0, 100) + "»)");
    if (fase < 2) no("non sono passate le due buste di prova (fase " + fase + ")");
    return x.join(" · ") + " · classifica OK";
  } });
  COPIONE.aggiungi("bu8", { nome: "Fanta a buste online in 3: chi tiene la partita ricarica, poi pari tutti al massimo = subito la ruota su tutti i telefoni", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], o = await telefoniOnline({ formato: "fanta", compra: "buste", giornata: false }, NOMI), C = o.C, x = [];
    function win(n) { return W.finestra(n); }
    if (!await W.aspetta(function () { return vm(C).fase === "busta" && vm(C).busta && vm(C).busta.gara.length === 3; }, 15000)) no("la prima busta non arriva");
    var n0 = vm(C).busta.n; await W.dorme(800);
    await W.ricarica("Paky"); senzaAnimazioni(win("Paky"));
    if (!await W.aspetta(function () { var w = win("Paky"); return w && bott(w, ".st-bf-tasti .btn", /Passo/); }, 20000)) no("dopo la ricarica Paky non ritrova la busta da scrivere («" + T(win("Paky")).slice(-140) + "»)");
    await W.aspetta(function () { return vm(C).busta; }, 15000);   // (12 dic 2026: la foto arriva a Giulia un attimo dopo il tasto di Paky)
    var b = vm(C).busta; if (!b || b.sp) no("dopo la ricarica non c'è la busta: " + JSON.stringify(b));
    x.push("Paky ricarica: la busta riparte (" + n0 + " → " + b.n + ")");
    var ru = null, spareggio = false, t0 = Date.now();
    var w = win("Paky"), piu = await W.aspetta(function () { return bott(w, ".st-bst button", /^\+$/); }, 4000), mx = 16;
    for (var k = 0; k < 40 && parseInt(testoDi(w, ".st-bst .v"), 10) < mx; k++) piu.click();
    var ok = bott(w, ".st-bf-tasti .btn", /Chiudo: 16 /); if (!ok) no("Paky non arriva a «Chiudo: 16» (" + testoDi(w, ".st-bst .v") + ")"); ok.click();
    manda("Giulia", { t: "bustaF", n: b.n, q: 16 }); manda("Luca", { t: "bustaF", n: b.n, q: 0 });
    while (Date.now() - t0 < 30000) { var v = vm(C); if (v.fase === "busta" && v.busta && v.busta.sp) spareggio = true; if (v.fase === "ruota" && v.ruota) { ru = v.ruota; break; } await W.dorme(100); }
    if (spareggio) no("tutti al massimo ma parte la busta dello spareggio");
    if (!ru) no("tutti al massimo: la ruota non parte (fase " + vm(C).fase + ")");
    if (!ru.massimo) no("nella foto della ruota manca «massimo»: " + JSON.stringify(ru).slice(0, 200));
    if (!await W.aspetta(function () { return NOMI.every(function (n) { return /Tutti al massimo/.test(testoDi(win(n), ".st-ruota h4")); }); }, 4000)) no("non tutti vedono «Tutti al massimo: decide la ruota!»: " + NOMI.map(function (n) { return n + " «" + testoDi(win(n), ".st-ruota h4") + "»"; }).join(", "));
    if (!await W.aspetta(function () { return vm(C).fase === "esito"; }, 16000) || vm(C).esito.chiId !== ru.ids[ru.vince] || vm(C).esito.prezzo !== 16) no("la ruota non dà il calciatore a chi vince per 16 (" + JSON.stringify(vm(C).esito) + ")");
    x.push("Paky e Giulia a 16, Luca passa → subito la ruota su tutti («Tutti al massimo») → " + ru.nomi[ru.vince] + " per 16");
    async function chiudiUI(n, quanto) {
      var w = win(n), ok; if (!quanto) { ok = await W.aspetta(function () { return bott(w, ".st-bf-tasti .btn", /Passo|Resto a/); }, 4000); if (ok) ok.click(); return; }
      var piu = await W.aspetta(function () { return bott(w, ".st-bst button", /^\+$/); }, 4000); if (!piu) no(n + " non ha il + della busta");
      for (var k = 0; k < 40 && parseInt(testoDi(w, ".st-bst .v"), 10) < quanto; k++) piu.click();
      ok = bott(w, ".st-bf-tasti .btn", new RegExp("Chiudo: " + quanto + " ")); if (!ok) no(n + " non arriva a «Chiudo: " + quanto + "»"); ok.click();
    }
    var vistoN = -1, fino = Date.now() + 240000;
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v2 = vm(C); if (v2.fase !== "busta" || !v2.busta || v2.busta.n === vistoN) { await W.dorme(150); continue; }
      var b2 = v2.busta, gara = b2.gara.map(function (id) { return nomeDiId(C, id); }); vistoN = b2.n;
      for (var j = 0; j < gara.length; j++) { var n = gara[j]; if (n === "Paky") await chiudiUI("Paky", j === 0 ? 1 : 0); else manda(n, { t: "bustaF", n: b2.n, q: j === 0 ? 1 : 0 }); }
      await W.aspetta(function () { return vm(C).fase !== "busta" || (vm(C).busta || {}).n !== b2.n; }, 18000);
    }
    if (vm(C).fase !== "fine") no("non arriva alla fine (" + vm(C).fase + ")");
    return x.join(" · ") + " · fino alla classifica";
  } });
  function osservaRuota(w) {   // ogni fotogramma della ruota: l'angolo che si vede, se la lancetta scatta, le note del tic suonate fin lì
    var cv = w.document.querySelector(".st-ruota canvas.disco"), fr = w.document.querySelector(".st-ruota .rg-freccia"), tt = w.document.querySelector(".st-ruota .rg-tutto"), d = { f: [], cv: cv };
    var mo = new w.MutationObserver(function (l) {
      var a = null, tic = false, fine = false;
      l.forEach(function (m) { if (m.target === cv) { var x = /rotate\(([-\d.]+)deg\)/.exec(cv.style.transform || ""); if (x) a = +x[1]; } if (m.target === fr) tic = true; if (m.target === tt && tt.classList.contains("vinto")) fine = true; });
      d.f.push({ a: a, tic: tic, fine: fine, t: w.Date.now(), note: (w.__note || []).filter(function (n) { return n.f === 1900; }).length });
    });
    mo.observe(cv, { attributes: true, attributeFilter: ["style"] }); mo.observe(fr, { attributes: true, attributeFilter: ["class"] }); mo.observe(tt, { attributes: true, attributeFilter: ["class"] });
    d.stop = function () { mo.disconnect(); }; return d;
  }
  function controllaRuota(nome, d) {   // tic e pallini coincidono; i pallini si vedono, grandi e piccoli
    var cv = d.cv, K = +cv.getAttribute("data-spicchi"), p = (cv.getAttribute("data-pallini") || "").split(",").map(Number), h = 360 / K / 2, ko = [];
    if (p[3] !== 2) no(nome + ": sul disco non ci sono due pallini per spicchio (" + cv.getAttribute("data-pallini") + ")");
    var prima = null, nPrima = 0, ultimoTic = 0, tic = 0, lenti = 0, suoni = 0, giro = 0;
    d.f.forEach(function (f) {
      if (f.a != null && prima != null && !f.fine) {
        var passa = Math.floor(f.a / h) !== Math.floor(prima.a / h), suona = f.note > nPrima;
        if (f.tic !== passa) ko.push((f.tic ? "tic nel vuoto" : "pallino senza tic") + " a " + f.a + "° (prima " + prima.a + "°)");
        if (suona && !f.tic) ko.push("suono senza tic a " + f.a + "°");
        if (f.tic) { tic++; if (ultimoTic && f.t - ultimoTic > 55) { lenti++; if (!suona) ko.push("tic senza suono a " + f.a + "° (" + (f.t - ultimoTic) + " ms dal tic prima)"); } ultimoTic = f.t; }
        if (suona) suoni++;
        giro = f.a;
      } else if (f.fine && f.tic) ko.push("tic alla fermata");
      if (f.a != null) prima = f; nPrima = f.note;
    });
    if (tic < 40) ko.push("troppo pochi tic: " + tic);
    if (lenti < 8) ko.push("troppo pochi tic quando rallenta: " + lenti);
    // i pallini sul disco (fermo): al centro di ognuno l'oro; a 2/3 del pallino grande ancora oro sul grande, già lo spicchio sul piccolo
    var c = cv.getContext("2d"), dpr = p[2], r = cv.width / dpr / 2, rp = p[0], pg = p[1];
    function px(x, y) { return c.getImageData(Math.round((r + x) * dpr), Math.round((r + y) * dpr), 1, 1).data; }
    function oro(q) { return q[0] > 180 && q[1] > 120; }   // (oro o il riflesso chiaro: gli spicchi rosa, viola e azzurri no)
    for (var j = 0; j < K * 2; j++) {
      var an = -Math.PI / 2 + j * Math.PI / K, cx = Math.cos(an) * rp, cy = Math.sin(an) * rp, grande = j % 2 === 0;
      if (!oro(px(cx, cy))) ko.push("il pallino " + (grande ? "grande" : "piccolo") + " " + j + " non si vede (" + [].slice.call(px(cx, cy), 0, 3) + ")");
      var z = px(cx - Math.sin(an) * pg * 0.68, cy + Math.cos(an) * pg * 0.68);
      if (oro(z) !== grande) ko.push("il pallino " + j + " non è " + (grande ? "grande" : "piccolo (metà)") + " (" + [].slice.call(z, 0, 3) + ")");
    }
    if (ko.length) no(nome + ": " + ko.slice(0, 5).join(" · ") + (ko.length > 5 ? " (… " + ko.length + " in tutto)" : ""));
    return nome + " " + K + " spicchi, " + (K * 2) + " pallini, " + tic + " tic in " + d.f.length + " fotogrammi (" + lenti + " quando rallenta, " + suoni + " suonati), fermo a " + giro + "°";
  }
  COPIONE.aggiungi("ru2", { nome: "🎡 La ruotina online in 3: pallini grandi e piccoli sul disco, il tic solo e sempre quando un pallino passa sotto la lancetta, su tutti i telefoni", fai: async function () {
    var imp = { formato: "fanta", compra: "buste", giornata: false }, x = [];
    // online in 3
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = imp; A.audioFinto(w); } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    for (var i = 1; i < 3; i++) await W.apriTel(["Paky", "Giulia", "Luca"][i], { hash: "gioco=astafanta&stanza=" + C, x: 185 * i, prima: function (w) { A.audioFinto(w); } });
    var NOMI = ["Paky", "Giulia", "Luca"], win = function (n) { return W.finestra(n); };
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3; }, 15000)) no("non entrano in 3");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase === "busta" && vm(C).busta && vm(C).busta.gara.length === 3; }, 20000)) no("la prima busta in 3 non arriva");
    var b = vm(C).busta; await W.dorme(800);
    var piu = await W.aspetta(function () { return bott(P, ".st-bst button", /^\+$/); }, 4000); for (var k2 = 0; k2 < 40 && parseInt(testoDi(P, ".st-bst .v"), 10) < 16; k2++) piu.click();
    var ok = bott(P, ".st-bf-tasti .btn", /Chiudo: 16 /); if (!ok) no("Paky non arriva a «Chiudo: 16»"); ok.click();
    manda("Giulia", { t: "bustaF", n: b.n, q: 16 }); manda("Luca", { t: "bustaF", n: b.n, q: 0 });
    var oss = {}, t0 = Date.now();
    while (Date.now() - t0 < 25000 && Object.keys(oss).length < 3) { NOMI.forEach(function (n) { if (!oss[n] && q(win(n), ".st-ruota canvas.disco")) oss[n] = osservaRuota(win(n)); }); await new Promise(function (r) { setTimeout(r, 20); }); }
    if (Object.keys(oss).length < 3) no("la ruota non arriva su tutti (" + Object.keys(oss).join(", ") + ")");
    if (!await W.aspetta(function () { return NOMI.every(function (n) { return q(win(n), ".st-ruota .rg-tutto.vinto"); }); }, 16000)) no("la ruota non si ferma su tutti");
    await W.dorme(300); NOMI.forEach(function (n) { oss[n].stop(); x.push(controllaRuota(n, oss[n])); });
    return "online: " + x.join(" · ");
  } });
  COPIONE.aggiungi("ru3", { nome: "🎡 La ruotina sullo stesso telefono: pallini grandi e piccoli, il tic solo e sempre quando un pallino passa sotto la lancetta", fai: async function () {
    var imp = { formato: "fanta", compra: "buste", giornata: false }, NOMI = ["Paky", "Giulia", "Luca"];
    var P = await partitaLocale(imp, NOMI, function (w) { A.audioFinto(w); });
    W.clicca(P, /Comincia l'asta/);
    var o = null, fino = Date.now() + 90000;
    while (Date.now() < fino && !o) {
      if (/Passa il telefono a/.test(T(P))) { W.clicca(P, /^Sono /); await W.dorme(100); continue; }
      if (q(P, ".as-bus-testa")) { await scriviBusta(P, function (n) { return n === "Luca" ? 0 : maxDa(P); }); await W.dorme(60); continue; }
      if (q(P, ".st-ruota canvas.disco")) { o = osservaRuota(P); break; }
      await new Promise(function (r) { setTimeout(r, 20); });
    }
    if (!o) no("sullo stesso telefono la ruota non arriva");
    if (!await W.aspetta(function () { return q(P, ".st-ruota .rg-tutto.vinto"); }, 16000)) no("sullo stesso telefono la ruota non si ferma");
    await W.dorme(300); o.stop();
    return "stesso telefono: " + controllaRuota("Paky", o);
  } });
})();
