/* =========================================================
   📊 LA PAGINA DEI NUMERI (27 dic 2026, il proprietario: «posso avere una schermata a parte un po' più sistemata… che mi spiega nello
   specifico ogni cosa e quante persone online ci sono in ogni momento»). Solo IL PAPPONE: dal Profilo o da revelhouse.it/#numeri.
   È il pezzo «numeri» di js/elenco-giochi.js: lo scarica solo lui, col suo stile dentro. Chi conta (e cosa) sta in js/cuore/numeri.js.
   Dall'alto: ADESSO (si aggiorna da solo), oggi ora per ora, poi il periodo scelto: le persone, da dove arrivano, i profili salvati,
   chi torna, i giochi; in fondo l'andamento e i dettagli chiusi. OGNI numero ha sotto la riga che dice cosa conta («spiega»), e dove i
   dati sono pochi o poco sicuri lo dice lì accanto. Le decisioni: docs/regole-comuni.md («📊 Il cruscotto», «🟢 Adesso»).
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore, U = cuore.numeriAiuti;
  var el = cuore.el, schermata = cuore.schermata, mostra = cuore.mostra, cifre = cuore.cifre, giocoDa = cuore.giocoDa;
  var prova = U.prova, giorno = U.giorno, msDi = U.msDi, piu = U.piu, gruppoDi = U.gruppoDi, oraRoma = U.oraRoma, PRIMO = U.PRIMO, CAMPIONE = U.CAMPIONE, IMBUTO_GIORNI = U.IMBUTO_GIORNI;
  // i traguardi (dall'amico esperto del proprietario, 27 dic 2026): profili salvati sui telefoni nuovi, e chi torna il giorno dopo
  var META_PROFILI = 12, META_TORNA = [19, 22];
  var TEMPO_DAL = "2026-12-28";   // ⏱️ il primo giorno intero coi minuti (sono partiti il 27 dic alle 15)
  var VIVO = 200000;          // 🟢 un biglietto fermo da più di così non conta (il telefono lo rinnova ogni 90 secondi)
  // 📅 le bacheche di «Trova la partita»: "" = quest'anno, poi la stagione del giorno e quella di ieri (chi era entrato prima di mezzanotte): vedi canaleTrova in js/games/asta.js
  function anniTrova() { var S = cuore.stagioneGiorno; return [""].concat(S ? [S.oggi(), S.ieri()] : []).filter(function (a, i, l) { return l.indexOf(a) === i; }); }

  var LETTI = null;   // { t, docs: { giorno: {somma dei 4 pezzi} } }
  cuore.numeriScorda = function () { LETTI = null; };
  function somma(a, b) {
    Object.keys(b || {}).forEach(function (k) {
      var v = b[k];
      if (v && typeof v === "object") somma(a[k] = a[k] || {}, v);
      else if (typeof v === "number") a[k] = (a[k] || 0) + v;
    });
    return a;
  }
  // tutti i giorni dal primo (4 letture al giorno contato); poi, mentre la pagina è aperta, si rilegge solo oggi (4 letture)
  function leggi(soloOggi) {
    if (!soloOggi && LETTI && Date.now() - LETTI.t < 60000) return Promise.resolve(LETTI.docs);
    var oggi = giorno(), P = prova(), da = soloOggi && LETTI ? oggi : PRIMO;
    var q = P && P.leggi ? Promise.resolve(P.leggi(da, oggi)) : (function () {
      var db = firebase.firestore(), id = firebase.firestore.FieldPath.documentId();
      return db.collection("numeri").where(id, ">=", da + "_0").where(id, "<=", oggi + "_9").get()
        .then(function (s) { var l = []; s.forEach(function (d) { l.push({ id: d.id, dati: d.data() }); }); return l; });
    })();
    return q.then(function (lista) {
      var docs = {}, vecchi = (da === oggi && LETTI && LETTI.docs) || {};
      Object.keys(vecchi).forEach(function (g) { if (g < da) docs[g] = vecchi[g]; });
      (lista || []).forEach(function (x) { var g = String(x.id).split("_")[0]; if (g >= da || !docs[g]) docs[g] = somma(docs[g] || {}, x.dati); });
      LETTI = { t: Date.now(), docs: docs };
      return docs;
    });
  }
  // 🟢 i biglietti di adesso (Realtime Database, solo IL PAPPONE): [{ s, g, m, v }] dei telefoni vivi
  function leggiAdesso() {
    var P = prova();
    if (P && P.leggiAdesso) return Promise.resolve(P.leggiAdesso());
    var base = U.adesso() + "/adesso.json", N = window.SGNube, u = firebase.auth().currentUser;
    if (!u) return Promise.reject(new Error("senza accesso"));
    return Promise.all([u.getIdToken(), N && N.oraServer ? N.oraServer() : null]).then(function (x) {
      var ora = x[1] || Date.now(), auth = "&auth=" + encodeURIComponent(x[0]);
      if (!PULITO) {   // (una volta: via i biglietti rimasti di chi ha chiuso di colpo, più vecchi di 2 ore)
        PULITO = true;
        fetch(base + "?orderBy=%22t%22&endAt=" + Math.round(ora - 7200000) + "&limitToFirst=300" + auth).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
          var via = {}, n = 0; Object.keys(v || {}).forEach(function (k) { via[k] = null; n++; });
          if (n) fetch(base + "?print=silent&x-http-method-override=PATCH" + auth, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(via) });
        }).catch(function () {});
      }
      // (al massimo 1.000: se qualcuno ci riempie di biglietti finti, la pagina non si mangia il gratuito)
      return fetch(base + "?orderBy=%22t%22&startAt=" + Math.round(ora - VIVO) + "&limitToLast=1000" + auth, { cache: "no-store" }).then(function (r) {
        if (!r.ok) { var e = new Error("adesso " + r.status); e.negata = r.status === 401 || r.status === 403 || r.status === 404; throw e; }
        return r.json();
      }).then(function (v) { return Object.keys(v || {}).map(function (k) { return v[k] || {}; }); });
    });
  }
  var PULITO = false;

  function nomeGioco(id) { var g = giocoDa && giocoDa(id); return g ? (g.icona || "🎲") + " " + g.nome : id; }
  function nomeFonte(k) {
    if (k === "diretto") return "🏠 Diretto (prima pagina, app installata)";
    if (k === "sala") return "🔗 Invito alla Sala";
    if (k === "comp") return "📌 Link di una Compagnia";
    if (k === "invito") return "🔗 Invito a una partita";
    if (/^gp_/.test(k)) return "🔎 Pagina per Google «" + k.slice(3).replace(/_/g, "-") + "»";
    if (/^ga_/.test(k)) return "🔎 Tasto di una pagina per Google · " + nomeGioco(k.slice(3));
    if (/^da_/.test(k)) return "🏷️ Segno «" + k.slice(3) + "»";
    if (/^app_/.test(k)) return "📲 Dentro l'app " + ({ tiktok: "TikTok", instagram: "Instagram" }[k.slice(4)] || k.slice(4));
    if (/^sito_/.test(k)) return "🌍 " + k.slice(5).replace(/_/g, ".");
    return k;
  }
  function num(v) { return cifre(Math.round(v || 0)); }
  // la percentuale: sotto il 10% con un decimale (7,5%); «—» se non c'è su cosa farla
  function perc(a, b) { if (!b) return "—"; var v = a * 100 / b; return (v > 0 && v < 9.95 ? v.toFixed(1).replace(".", ",").replace(",0", "") : String(Math.round(v))) + "%"; }
  var MESI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"], SETT = ["dom", "lun", "mar", "mer", "gio", "ven", "sab"],
      SETT_L = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function dataCorta(g) { var p = g.split("-"); return +p[2] + " " + MESI[+p[1] - 1]; }
  function sett(g) { return new Date(msDi(g)).getUTCDay(); }
  function lunedi(g) { return piu(g, -((sett(g) + 6) % 7)); }
  var GRUPPI = [["tk", "TikTok"], ["ig", "Instagram"], ["gg", "Google e simili"], ["yt", "YouTube"], ["di", "Diretto o app"], ["am", "Link di un amico"], ["al", "Altro"]];
  var MODI = [["o", "🌐", "Con gli amici, ognuno dal suo telefono"], ["t", "🔎", "«Trova la partita»"], ["l", "📱", "Tutti sullo stesso telefono"], ["b", "🤖", "Contro i Bot"]];
  var DOVE_SALVA = { avviso: "Dall'avviso quando rientrano", podio: "Dal podio, a fine partita", classifica: "Dalla Classifica", profilo: "Dalla pagina Profilo", home: "Dalla vecchia riga in prima schermata", segno: "Dal segno sul Profilo" };

  var STILE = [
    "#app:has(> .schermata.np){ max-width:1240px; }",
    ".np{ --np-dati:#8ea2ff; --np-dati-tenue:rgba(142,162,255,.28); }",
    ".np > .testa{ gap:10px; margin:2px 0 12px; }",
    ".np > .testa > div{ flex:1; min-width:0; }",
    ".np.oro > .testa h1{ font-size:1.4rem; }",
    ".np.oro > .testa .sotto{ font-size:.78rem; }",
    ".np .contenuto{ padding-bottom:24px; }",
    ".np button{ cursor:pointer; }",
    ".np-agg{ flex:none; min-height:40px; padding:0 14px; border:0; border-radius:12px; font:inherit; font-size:.84rem; font-weight:700; color:var(--o-testo); background:var(--o-carta); box-shadow:inset 0 0 0 1px var(--o-filo); }",
    ".np-agg:disabled{ opacity:.5; }",
    ".np-box{ min-width:0; padding:14px; border-radius:18px; background:var(--o-carta); box-shadow:inset 0 0 0 1px var(--o-filo); }",
    ".np-box > h2{ margin:0; font-size:1rem; font-weight:800; line-height:1.25; color:var(--o-testo); }",
    ".np-sp{ margin:3px 0 0; font-size:.78rem; line-height:1.42; color:var(--o-tenue); }",
    ".np-sp b{ color:var(--o-testo); font-weight:700; }",
    ".np-h3{ margin:16px 0 0; font-size:.84rem; font-weight:700; color:var(--o-testo); }",
    "/* adesso */",
    ".np-adesso{ background:linear-gradient(150deg, rgba(224,34,90,.2), rgba(30,36,62,.58) 46%); box-shadow:inset 0 0 0 1px rgba(255,79,134,.34); }",
    ".np-adesso > h2{ display:flex; align-items:center; gap:9px; }",
    ".np-vivo{ position:relative; flex:none; width:10px; height:10px; border-radius:50%; background:var(--o-tenue); }",
    ".np-vivo.on{ background:var(--o-verde); }",
    ".np-vivo.on::after{ content:\"\"; position:absolute; inset:0; border-radius:50%; background:var(--o-verde); animation:npVivo 2.4s ease-out infinite; }",
    "@keyframes npVivo{ from{ transform:scale(1); opacity:.6; } to{ transform:scale(2.8); opacity:0; } }",
    "@media (prefers-reduced-motion: reduce){ .np-vivo.on::after{ animation:none; opacity:0; } }",
    ".np-quando{ margin-left:auto; font-size:.74rem; font-weight:600; color:var(--o-tenue); }",
    ".np-ad{ display:grid; gap:14px; margin-top:12px; }",
    ".np-tre{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; align-content:start; }",
    ".np-tre .np-n.primo{ grid-column:1 / -1; }",
    ".np-tre .np-n.primo b{ font-size:2.1rem; line-height:1.15; }",
    ".np-n{ min-width:0; padding:10px 12px; border-radius:14px; background:rgba(8,10,22,.34); }",
    ".np-n > span{ display:block; font-size:.8rem; font-weight:600; line-height:1.25; color:var(--o-testo); }",
    ".np-n-v{ display:flex; flex-wrap:wrap; align-items:center; gap:2px 8px; margin:3px 0 1px; }",
    ".np-n b{ font-size:1.4rem; line-height:1.25; font-weight:800; font-variant-numeric:tabular-nums; color:var(--o-testo); }",
    ".np-n small{ display:block; font-size:.74rem; line-height:1.4; color:var(--o-tenue); }",
    ".np-n .np-cfr-t{ margin-top:4px; color:var(--o-testo); }",
    ".np-col{ min-width:0; }",
    ".np-tav{ display:flex; flex-direction:column; gap:6px; margin-top:8px; }",
    ".np-tav > div{ display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 10px; border-radius:12px; font-size:.82rem; color:var(--o-testo); background:rgba(8,10,22,.34); }",
    ".np-tav b{ font-weight:800; }",
    ".np-tav small{ flex:none; font-size:.74rem; color:var(--o-tenue); }",
    ".np-posti{ display:inline-flex; gap:4px; margin-right:8px; vertical-align:-1px; }",
    ".np-posti i{ width:10px; height:10px; border-radius:50%; box-shadow:inset 0 0 0 1.5px var(--o-tenue); }",
    ".np-posti i.on{ background:var(--o-verde); box-shadow:none; }",
    ".np-avviso{ margin:12px 0 0; padding:9px 11px; border-radius:12px; font-size:.78rem; line-height:1.42; color:var(--o-testo); background:rgba(255,181,71,.12); box-shadow:inset 0 0 0 1px rgba(255,181,71,.28); }",
    "/* le ore */",
    ".np-ore{ display:flex; gap:2px; height:112px; margin-top:12px; }",
    ".np-ore button{ position:relative; flex:1; min-width:0; padding:0; border:0; background:none; }",
    ".np-ore i{ position:absolute; left:0; right:0; bottom:16px; border-radius:3px 3px 0 0; background:var(--o-oro); }",
    ".np-ore u{ position:absolute; left:0; right:0; height:2px; border-radius:1px; background:var(--o-tenue); }",
    ".np-ore button.on::before{ content:\"\"; position:absolute; inset:0 -1px 16px; border-radius:4px; background:rgba(255,255,255,.08); }",
    ".np-ore small{ position:absolute; left:0; bottom:0; font-size:.68rem; line-height:13px; color:var(--o-tenue); }",
    ".np-leg{ display:flex; flex-wrap:wrap; gap:4px 14px; margin-top:8px; font-size:.74rem; color:var(--o-tenue); }",
    ".np-leg i{ display:inline-block; width:10px; height:10px; margin-right:6px; border-radius:3px; background:var(--o-oro); vertical-align:-1px; }",
    ".np-leg i.riga{ height:2px; background:var(--o-tenue); vertical-align:3px; }",
    "/* il periodo */",
    ".np-per{ margin:20px 0 10px; }",
    ".np-per > p{ margin:0 0 8px; font-size:.8rem; color:var(--o-tenue); }",
    ".np-per > div{ display:flex; gap:6px; }",
    ".np-per button{ flex:1; min-width:0; min-height:42px; padding:0 4px; border:0; border-radius:12px; font:inherit; font-size:.86rem; font-weight:700; color:var(--o-tenue); background:var(--o-carta); box-shadow:inset 0 0 0 1px var(--o-filo); }",
    ".np-per button.on{ color:var(--o-scuro-testo); background:var(--o-scuro); box-shadow:none; }",
    ".np-sei{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }",
    ".np-sei .np-n{ background:var(--o-carta); box-shadow:inset 0 0 0 1px var(--o-filo); }",
    ".np-due{ display:grid; gap:10px; margin-top:10px; }",
    ".np-pochi{ display:inline-block; padding:1px 7px; border-radius:8px; font-size:.7rem; font-weight:700; white-space:nowrap; color:var(--o-ambra); background:rgba(255,181,71,.13); }",
    ".nu-cfr{ display:inline-block; padding:2px 7px; border-radius:9px; font-size:.72rem; font-weight:800; white-space:nowrap; color:var(--o-tenue); background:rgba(255,255,255,.07); }",
    ".nu-cfr.su{ color:var(--o-verde); background:var(--o-verde-tenue); }",
    ".nu-cfr.giu{ color:var(--o-rosso-testo); background:rgba(214,60,74,.16); }",
    "/* il traguardo */",
    ".np-meta{ display:flex; align-items:baseline; flex-wrap:wrap; gap:4px 10px; margin-top:10px; }",
    ".np-meta b{ font-size:1.7rem; line-height:1.15; font-weight:800; color:var(--o-testo); }",
    ".np-meta span{ font-size:.8rem; line-height:1.4; color:var(--o-tenue); }",
    ".np-pista{ position:relative; height:12px; margin:10px 0 24px; border-radius:6px; background:rgba(255,255,255,.08); }",
    ".np-pista > i{ position:absolute; left:0; top:0; bottom:0; border-radius:6px; background:var(--np-dati); }",
    ".np-pista > i.ok{ background:var(--o-verde); }",
    ".np-pista > u{ position:absolute; top:-3px; bottom:-3px; min-width:2px; border-radius:2px; background:rgba(255,181,71,.55); }",
    ".np-pista > small{ position:absolute; top:18px; transform:translateX(-50%); white-space:nowrap; font-size:.72rem; color:var(--o-ambra); }",
    "/* barre, tabelle, grafico, dettagli */",
    ".nu-b{ margin-top:10px; }",
    ".nu-b-r{ display:flex; align-items:baseline; justify-content:space-between; gap:10px; font-size:.85rem; color:var(--o-testo); }",
    ".nu-b-r > span{ min-width:0; }",
    ".nu-b-r small{ margin-left:7px; }",
    ".nu-b-r small, .nu-b-g{ font-size:.74rem; line-height:1.4; color:var(--o-tenue); }",
    ".nu-b-r b{ flex:none; font-weight:800; font-variant-numeric:tabular-nums; }",
    ".nu-b-f{ height:8px; margin-top:4px; border-radius:4px; overflow:hidden; background:rgba(255,255,255,.07); }",
    ".nu-b-f i{ display:block; height:100%; border-radius:4px; background:var(--np-dati); }",
    ".nu-b-g{ display:block; margin-top:3px; }",
    ".nu-lev{ display:inline-flex; flex:none; padding:2px; border-radius:11px; background:rgba(0,0,0,.28); }",
    ".nu-lev button{ min-height:32px; padding:0 11px; border:0; border-radius:9px; font:inherit; font-size:.76rem; font-weight:700; color:var(--o-tenue); background:none; }",
    ".nu-lev button.on{ color:var(--o-testo); background:var(--o-carta-2); }",
    ".nu-riga{ display:flex; align-items:center; justify-content:space-between; gap:10px; margin-top:10px; }",
    ".nu-riga .nu-sotto, .nu-riga .np-sp{ margin:0; }",
    ".nu-sotto{ margin:14px 0 4px; font-size:.8rem; font-weight:700; color:var(--o-testo); }",
    ".nu-buco{ margin:10px 0 0; padding:8px 10px; border-radius:12px; font-size:.8rem; line-height:1.4; color:var(--o-testo); background:var(--o-crema); }",
    ".nu-letto{ margin:8px 0 0; font-size:.82rem; line-height:1.4; color:var(--o-tenue); }",
    ".nu-letto b{ color:var(--o-testo); }",
    ".nu-chip{ display:flex; flex-wrap:wrap; gap:6px; margin:8px 0 6px; }",
    ".nu-chip button{ min-height:34px; padding:0 11px; border:0; border-radius:17px; font:inherit; font-size:.78rem; font-weight:700; color:var(--o-tenue); background:rgba(255,255,255,.06); }",
    ".nu-chip button.on{ color:var(--o-scuro-testo); background:var(--o-scuro); }",
    ".nu-graf{ margin-top:8px; height:190px; touch-action:pan-y; }",
    ".nu-graf svg{ display:block; cursor:crosshair; }",
    ".nu-g-riga{ stroke:var(--o-filo); stroke-width:1; }",
    ".nu-g-t{ fill:var(--o-tenue); font-size:11px; }",
    ".nu-g-linea{ fill:none; stroke:var(--np-dati); stroke-width:2; stroke-linejoin:round; stroke-linecap:round; }",
    ".nu-g-area{ fill:var(--np-dati); opacity:.1; }",
    ".nu-g-asta{ stroke:var(--o-tenue); stroke-width:1; stroke-dasharray:3 3; }",
    ".nu-g-tondo{ fill:var(--np-dati); stroke:var(--o-carta-piena); stroke-width:2; }",
    ".nu-tab{ width:100%; border-collapse:collapse; margin-top:4px; font-size:.82rem; color:var(--o-testo); }",
    ".nu-tab td, .nu-tab th{ padding:7px 2px; border-top:1px solid var(--o-filo); text-align:left; vertical-align:top; }",
    ".nu-tab tr:first-child td, .nu-tab tr:first-child th{ border-top:0; }",
    ".nu-tab th{ font-size:.72rem; font-weight:700; color:var(--o-tenue); }",
    ".nu-tab .n{ text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; font-weight:700; padding-left:6px; }",
    ".nu-tab .n small{ display:block; font-size:.72rem; font-weight:500; color:var(--o-tenue); }",
    ".np-altro{ margin:22px 2px 0; font-size:1rem; font-weight:800; color:var(--o-testo); }",
    ".nu-box{ margin-top:8px; border-radius:16px; background:var(--o-carta); box-shadow:inset 0 0 0 1px var(--o-filo); }",
    ".nu-box summary{ display:flex; align-items:center; gap:10px; min-height:50px; padding:6px 14px; cursor:pointer; list-style:none; }",
    ".nu-box summary::-webkit-details-marker{ display:none; }",
    ".nu-box summary::after{ content:\"\"; flex:none; width:7px; height:7px; margin:0 3px; border:solid var(--o-tenue); border-width:0 2px 2px 0; transform:translateY(-2px) rotate(45deg); }",
    ".nu-box[open] summary::after{ transform:translateY(2px) rotate(225deg); }",
    ".nu-tit{ flex:none; font-size:.9rem; color:var(--o-testo); }",
    ".nu-ria{ flex:1; min-width:0; text-align:right; font-size:.78rem; line-height:1.25; color:var(--o-tenue); }",
    ".nu-dentro{ padding:0 14px 14px; }",
    ".nu-set{ padding:12px 0 4px; border-top:1px solid var(--o-filo); }",
    ".nu-set-t{ display:flex; align-items:baseline; gap:8px; font-size:.86rem; color:var(--o-testo); }",
    ".nu-set-t small{ font-size:.76rem; color:var(--o-tenue); }",
    ".nu-set-q{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; margin-top:8px; }",
    ".nu-set-q > div{ min-width:0; padding:7px 8px; border-radius:11px; background:rgba(255,255,255,.05); }",
    ".nu-set-q b{ display:block; font-size:.96rem; font-weight:800; color:var(--o-testo); }",
    ".nu-set-q small{ display:block; font-size:.72rem; color:var(--o-tenue); }",
    ".nu-set-q .nu-cfr{ margin:4px 0 0 -2px; padding:1px 4px; font-size:.66rem; }",
    ".nu-set-b{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:6px; align-items:end; margin-top:10px; text-align:center; }",
    ".nu-set-b i{ display:block; border-radius:4px 4px 0 0; background:var(--np-dati); }",
    ".nu-set-b small{ display:block; font-size:.68rem; line-height:1.4; color:var(--o-tenue); }",
    ".np-fine{ margin:16px 2px 0; }",
    "@media (min-width:900px){",
    "  .np-box{ padding:18px 20px; }",
    "  .np > .testa{ margin:10px 0 16px; }",
    "  .np-ad{ grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,1fr); gap:24px; }",
    "  .np-ore{ height:150px; gap:5px; }",
    "  .np-sei{ grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; }",
    "  .np-sei .np-n{ padding:14px 16px; }",
    "  .np-due{ grid-template-columns:repeat(2,minmax(0,1fr)); align-items:start; }",
    "  .np-per{ display:flex; align-items:center; justify-content:space-between; gap:16px; }",
    "  .np-per > p{ margin:0; }",
    "  .np-per button{ flex:none; padding:0 18px; }",
    "  .nu-graf{ height:220px; }",
    "  .nu-dentro{ max-width:760px; }",
    "}"
  ].join("\n");

  cuore.numeriPagina = function (indietro) {
    if (!document.getElementById("np-stile")) document.head.appendChild(el("style", { id: "np-stile", text: STILE }));
    function via() { try { sessionStorage.removeItem(U.K_PAG); } catch (e) {} ferma(); (indietro || cuore.tornaHome)(); }
    var s = schermata({ icona: "📊", titolo: "Numeri", sotto: "Un attimo…", indietro: via });
    s.classList.add("np");
    try { sessionStorage.setItem(U.K_PAG, "1"); } catch (e) {}   // (ricaricando la pagina si resta qui)
    var c = s._contenuto, docs = null, oggi = giorno(), k = CAMPIONE > 1 ? CAMPIONE : 1, inizio = U.dal();
    var periodo = "oggi", gruppo = "", tempo = "g", grafico = "g", aperti = {}, oraScelta = null;
    var ora = s.querySelector(".testa .sotto");
    var bAgg = el("button", { class: "np-agg", type: "button", text: "↻ Aggiorna", onclick: function () { LETTI = null; prendi(false); giroAdesso(true); } });
    s.querySelector(".testa").appendChild(bAgg);
    var boxAdesso = el("section", { class: "np-box np-adesso", "aria-label": "Adesso" }), sotto1 = el("div");
    c.appendChild(boxAdesso); c.appendChild(sotto1);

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
    function orePer(m) { var l = []; for (var h = 0; h < 24; h++) l.push((m["h_" + ("0" + h).slice(-2)] || 0) * k); return l; }
    function contiGiochi(X) {
      var g = X.g || {}, o = {};
      Object.keys(g).forEach(function (x) { var p = x.split("_"), t = p.pop(), mo = p.pop(), id = p.join("_"); (o[id] = o[id] || {})[mo + t] = g[x] * k; });
      Object.keys(o).forEach(function (id) { var G = o[id]; G.c = G.f = G.n = 0; MODI.forEach(function (m) { G.c += G[m[0] + "c"] || 0; G.f += G[m[0] + "f"] || 0; G.n += G[m[0] + "n"] || 0; }); });
      return { G: o, ids: Object.keys(o).sort(function (x, y) { return o[y].c - o[x].c || (o[y].os || 0) - (o[x].os || 0); }) };
    }
    // il periodo scelto: i suoi giorni, quelli prima (per il confronto) e come si chiama
    function per() {
      var ieri = piu(oggi, -1);
      if (periodo === "oggi") return { giorni: [oggi], prima: [ieri], nome: "oggi", finora: true, prec: "ieri" };
      if (periodo === "ieri") return { giorni: [ieri], prima: [piu(oggi, -2)], nome: "ieri", prec: "il giorno prima" };
      var n = +periodo, p = ultimi(n, piu(ieri, -n));
      return { giorni: ultimi(n, ieri), prima: p.length === n ? p : [], nome: "ultimi " + n + " giorni, fino a ieri", prec: "nei " + n + " giorni prima", tanti: n };
    }
    function nuoviGr(g, gr) { return g >= inizio ? passo(g, gr, "a") : nuoviDa(g, gr); }
    function giochiDi(g, t) { var G = D(g).g || {}; return Object.keys(G).reduce(function (n, x) { return n + (new RegExp("_[olbt]_" + t + "$").test(x) ? G[x] : 0); }, 0) * k; }

    // ---- i pezzi ----
    function tabella(testa, righe) {
      var t = el("table", { class: "nu-tab" });
      if (testa) t.appendChild(el("tr", null, testa.map(function (x, i) { return el("th", { text: x, class: i ? "n" : "" }); })));
      righe.forEach(function (r) { t.appendChild(el("tr", { class: r.cls || "" }, r.c.map(function (x, i) { return Array.isArray(x) ? el("td", { class: "n" }, [ el("span", { text: x[0] }), x[1] ? el("small", { text: x[1] }) : null ]) : el("td", { text: typeof x === "number" ? num(x) : String(x), class: i ? "n" : "" }); }))); });
      return t;
    }
    function sotto(t) { return el("div", { class: "nu-sotto", text: t }); }
    function levetta(voci, ora, fn, nome) {
      var d = el("div", { class: "nu-lev", role: "group", "aria-label": nome });
      voci.forEach(function (v) { d.appendChild(el("button", { type: "button", class: v[0] === ora ? "on" : "", "aria-pressed": v[0] === ora ? "true" : "false", text: v[1], onclick: function () { fn(v[0]); } })); });
      return d;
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
    function spiega(t) { return el("p", { class: "np-sp", text: t }); }
    function titolo(t) { return el("h2", { text: t }); }
    function pochi(t) { return el("span", { class: "np-pochi", text: t || "pochi dati" }); }
    function box(tit, sp, figli) { return el("section", { class: "np-box" }, [ titolo(tit), sp ? spiega(sp) : null ].concat(figli || [])); }
    // un numero: nome, valore, la riga del confronto, che cosa conta
    function numero(nome, valore, sp, o) {
      o = o || {};
      return el("div", { class: "np-n" + (o.cls || "") }, [ el("span", { text: nome }), el("div", { class: "np-n-v" }, [ el("b", { text: valore }), o.segno, o.pochi ? pochi(o.pochi) : null ]),
        el("small", { text: sp }), o.cfr ? el("small", { class: "np-cfr-t", text: o.cfr }) : null ]);
    }
    // il confronto di un numero col periodo prima (oggi: niente freccia, la giornata non è finita)
    function cfr(P, fn, scrivi, dal) {   // (dal = il primo giorno intero di quel conto: prima niente confronto né «di solito», sarebbero falsi)
      scrivi = scrivi || num;
      var ori = tot(P.giorni, fn), buoni = P.prima.filter(function (g) { return (g >= PRIMO || docs[g]) && (!dal || g >= dal); });
      if (!buoni.length || (dal && buoni.length < P.prima.length)) return { v: ori };
      var pr = tot(buoni, fn), sett7 = P.tanti ? [] : ultimi(7, piu(P.giorni[0], -1)).filter(function (g) { return !dal || g >= dal; }), med = sett7.length > 1 ? tot(sett7, fn) / sett7.length : 0;
      return { v: ori, segno: P.finora ? null : confronto(ori, pr),
        cfr: P.prec.charAt(0).toUpperCase() + P.prec.slice(1) + (P.finora ? " in tutto " : " ") + scrivi(pr) + (med ? " · di solito " + scrivi(med) + " al giorno" : "") };
    }

    // =====================================================
    //  1) 🟢 ADESSO
    // =====================================================
    var anniB = "", AN = { stato: U.adessoSu() ? "attesa" : "spento", l: [], t: 0 }, TAV = {}, B = null, firmaAd = "";
    function tavoliVivi() {   // i tavoli di «Trova la partita» che si vedono sulla bacheca (chi ospita li riscrive ogni 2 secondi)
      var P = prova(), ora1 = Date.now(); if (P && P.tavoli) return P.tavoli();
      return Object.keys(TAV).filter(function (x) { return ora1 - TAV[x].t < 7000; }).map(function (x) { return TAV[x].m; });
    }
    function ascoltaTavoli() {
      if ((prova() && prova().tavoli) || !window.SGNet || !SGNet.bacheca) return;
      var anni = anniTrova(); if (B && anniB === anni.join()) return;
      if (B) { B.chiudi(false); B = null; } anniB = anni.join();   // (la pagina è rimasta aperta a mezzanotte: si ascolta la stagione nuova)
      try {
        var L = anni.map(function (anno) { return SGNet.bacheca("astafanta-" + (anno || "oggi"), { onAnnuncio: function (chi, m, vecchio) {
          if (!m) delete TAV[chi]; else if (!vecchio && m.t === "coda") TAV[chi] = { m: { a: anno, n: Math.max(0, +m.n || 0), p: Math.max(1, Math.min(8, +m.p || 4)), via: m.via ? 1 : 0 }, t: Date.now() };   // (rimasto lì da prima: può essere di un telefono sparito)
          disegnaAdesso();
        } }, {}); }).filter(Boolean);
        B = L.length ? { chiudi: function (x) { L.forEach(function (b) { try { b.chiudi(x); } catch (e) {} }); } } : null;
      } catch (e) { B = null; }
    }
    function giroAdesso(subito) {
      if (!U.adessoSu() || (!subito && Date.now() - AN.t < 10000) || AN.volo) return;
      AN.volo = true; AN.t = Date.now();
      leggiAdesso().then(function (l) { AN.volo = false; AN.stato = "ok"; AN.l = l.filter(function (x) { return x && typeof x === "object"; }); disegnaAdesso(); },
        function (e) { AN.volo = false; if (e && e.negata) AN.stato = "negata"; else if (AN.stato !== "negata") AN.stato = "rete"; disegnaAdesso(); });
    }
    function posti(n, p) { var q = el("span", { class: "np-posti", "aria-hidden": "true" }); for (var i = 0; i < p; i++) q.appendChild(el("i", { class: i < n ? "on" : "" })); return q; }
    function persone(n) { return n === 1 ? "1 persona vera" : num(n) + " persone vere"; }
    function disegnaAdesso() {
      if (!docs) return;
      var su = AN.stato === "ok", l = AN.l, tav = tavoliVivi(), h = oraRoma(), hp = ("0" + ((+h + 23) % 24)).slice(-2), gp = +h ? oggi : piu(oggi, -1);
      var attesa = tav.filter(function (t) { return !t.via; }), inGioco = tav.filter(function (t) { return t.via; }), tp = [1, 2, 3, 4].map(function (q) { return mm(oggi, "tp_via_" + q); });
      var firma = JSON.stringify([AN.stato, l, tav, h, mm(oggi, "h_" + h), mm(gp, "h_" + hp), tp]);
      if (firma === firmaAd) return; firmaAd = firma;   // (si ridisegna solo se è cambiato qualcosa)
      boxAdesso.innerHTML = "";
      boxAdesso.appendChild(el("h2", null, [ el("span", { class: "np-vivo" + (su || B || (prova() && prova().tavoli) ? " on" : "") }), "Adesso", el("span", { class: "np-quando", text: "si aggiorna da solo" }) ]));
      var uno = el("div", { class: "np-tre" }), due = el("div", { class: "np-col" }), tre = el("div", { class: "np-col" });
      boxAdesso.appendChild(el("div", { class: "np-ad" }, [ uno, due, tre ]));

      // a sinistra: quanti
      var gioca = l.filter(function (x) { return x.s === "gioco"; }), trova = l.filter(function (x) { return x.m === "t"; }), sale = l.filter(function (x) { return x.s === "sala"; });
      if (su) {
        uno.appendChild(numero("Telefoni dentro l'app", num(l.length), "Con l'app aperta davanti in questo momento. Chi gioca in sei su un telefono solo conta uno. Tu non sei contato.", { cls: " primo" }));
        uno.appendChild(numero("Giocano", num(gioca.length), "Dentro una partita cominciata"));
        uno.appendChild(numero("Trova la partita", num(trova.length), "Persone vere che cercano o giocano lì, senza i Bot"));
        uno.appendChild(numero("In saletta", num(sale.length), "Aspettano gli amici per cominciare"));
      } else {
        uno.appendChild(numero("In quest'ora", num(mm(oggi, "h_" + h)), "Telefoni che hanno aperto l'app dalle " + (+h) + ":00 a ora. Nell'ora prima: " + num(mm(gp, "h_" + hp)) + ". Arriva con qualche minuto di ritardo.", { cls: " primo" }));
      }

      // al centro: a cosa
      due.appendChild(el("h3", { class: "np-h3", style: "margin-top:0", text: "A cosa giocano adesso" }));
      if (su) {
        var G = {}; gioca.forEach(function (x) { var q = G[x.g] = G[x.g] || { n: 0, m: {} }; q.n++; q.m[x.m] = (q.m[x.m] || 0) + 1; });
        var ids = Object.keys(G).sort(function (a, b) { return G[b].n - G[a].n; });
        due.appendChild(spiega(ids.length ? "Quanti telefoni in ogni gioco, e in che modo." : "In questo momento nessuno ha una partita cominciata."));
        ids.slice(0, 6).forEach(function (id) { due.appendChild(barra(nomeGioco(id), num(G[id].n), G[id].n / G[ids[0]].n, { giu: inParole(function (m) { return G[id].m[m]; }) })); });
        if (ids.length > 6) due.appendChild(spiega("E altri " + (ids.length - 6) + " giochi."));
      } else due.appendChild(el("p", { class: "np-avviso", text: AN.stato === "attesa" ? "Sto leggendo chi c'è…" : AN.stato === "rete" ? "Non riesco a leggere chi c'è adesso: controlla la rete. Riprovo da solo."
        : AN.stato === "negata" ? "Firebase non fa leggere chi c'è adesso: mancano le righe nuove, o non sono state pubblicate. Appena ci sono, questo riquadro si accende da solo."
        : "Quanti sono dentro l'app e a cosa giocano non è ancora acceso: servono delle righe nuove su Firebase, che puoi mettere solo tu. Il resto della pagina funziona già." }));

      // a destra: i tavoli di «Trova la partita»
      tre.appendChild(el("h3", { class: "np-h3", style: "margin-top:0", text: "I tavoli di «Trova la partita»" }));
      var T = {}; gioca.forEach(function (x) { if (x.m === "t") { var q = x.v || "?"; T[q] = (T[q] || 0) + 1; } });
      var giocati = su ? Object.keys(T).map(function (x) { return { n: T[x], p: 4 }; }) : inGioco;
      tre.appendChild(spiega((attesa.length || giocati.length ? "Un pallino verde è una persona vera, uno vuoto è un posto libero o un Bot." : "Nessun tavolo con persone vere in questo momento.") + (su ? " Se giochi tu, a quel tavolo c'è una persona in più." : " Per ora si vedono i tavoli che cercano gente e i primi 2 minuti di partita. Se giochi tu, sei contato anche tu.")));
      var lt = el("div", { class: "np-tav" });
      attesa.map(function (t) { return [t, "cerca gente" + (t.a ? " · " + t.a : "")]; }).concat(giocati.map(function (t) { return [t, "in partita" + (t.a ? " · " + t.a : "")]; })).sort(function (a, b) { return b[0].n - a[0].n; }).slice(0, 8)
        .forEach(function (x) { lt.appendChild(el("div", null, [ el("span", null, [ posti(x[0].n, x[0].p), el("b", { text: persone(x[0].n) }) ]), el("small", { text: x[1] }) ])); });
      if (lt.children.length) tre.appendChild(lt);
      var pt = tp[0] + tp[1] + tp[2] + tp[3], vere = tp[1] + tp[2] + tp[3];
      tre.appendChild(el("h3", { class: "np-h3", text: "Oggi" }));
      tre.appendChild(spiega(!pt ? "Ancora nessuna partita cominciata con «Trova la partita»." : num(pt) + (pt === 1 ? " partita cominciata" : " partite cominciate") + " con «Trova la partita»: in " + num(vere) + " c'erano almeno 2 persone vere, in " + num(tp[0]) + " una persona sola coi Bot."));
    }

    // ---- oggi, ora per ora ----
    function oraPerOra() {
      var o = orePer(D(oggi).m || {}), y = orePer(D(piu(oggi, -1)).m || {}), adesso = +oraRoma(), haIeri = y.some(function (v) { return v; });
      var max = Math.max.apply(null, o.concat(y)) || 1, sc = oraScelta == null ? adesso : oraScelta;
      var riga = el("div", { class: "np-ore" }), letto = el("p", { class: "nu-letto", "aria-live": "polite" }), minuti = D(oggi).m || {};
      function scrivi() {
        var h2 = ("0" + sc).slice(-2), mh = (minuti["mh_" + h2] || 0) * k, durata = sc === adesso ? Math.max(5, new Date().getMinutes()) : 60, ins = mh / durata;
        letto.innerHTML = ""; letto.appendChild(el("b", { text: "Dalle " + sc + " alle " + ((sc + 1) % 24) }));
        letto.appendChild(document.createTextNode((sc > adesso ? ": oggi deve ancora arrivare" : ": " + num(o[sc]) + (o[sc] === 1 ? " telefono" : " telefoni")) + (haIeri ? " · ieri " + num(y[sc]) : "")
          + (mh ? " · in media " + (ins < 10 ? ins.toFixed(1).replace(".", ",") : num(ins)) + " insieme nello stesso momento" : "")));
        [].forEach.call(riga.children, function (x, i) { x.classList.toggle("on", i === sc); });
      }
      o.forEach(function (v, h) {
        riga.appendChild(el("button", { type: "button", "aria-label": "Dalle " + h + ": oggi " + num(v) + (haIeri ? ", ieri " + num(y[h]) : ""), onclick: function () { sc = oraScelta = h; scrivi(); } }, [
          el("i", { style: "height:calc((100% - 24px) * " + (v / max).toFixed(3) + ")" }), haIeri && y[h] ? el("u", { style: "bottom:calc(15px + (100% - 24px) * " + (y[h] / max).toFixed(3) + ")" }) : null, el("small", { text: h % 6 === 0 ? String(h) : "" }) ]));
      });
      scrivi();
      return el("section", { class: "np-box", style: "margin-top:10px" }, [ titolo("Oggi, ora per ora"), spiega("Quanti telefoni diversi hanno aperto l'app in ogni ora (ora italiana). Chi la tiene aperta conta solo nell'ora in cui l'ha aperta. Tocca un'ora per leggerla."), riga,
        el("div", { class: "np-leg" }, [ el("span", null, [ el("i"), "oggi" ]), haIeri ? el("span", null, [ el("i", { class: "riga" }), "ieri alla stessa ora" ]) : null ]), letto ]);
    }

    // =====================================================
    //  2) il periodo e i suoi numeri
    // =====================================================
    function scegliPeriodo() {
      return el("div", { class: "np-per" }, [ el("p", { text: "Da qui in giù i numeri sono di:" }), el("div", { role: "group", "aria-label": "Periodo" }, [["oggi", "Oggi"], ["ieri", "Ieri"], ["7", "7 giorni"], ["28", "28 giorni"]].map(function (x) {
        return el("button", { type: "button", class: x[0] === periodo ? "on" : "", "aria-pressed": x[0] === periodo ? "true" : "false", "data-p": x[0], text: x[1], onclick: function () { periodo = x[0]; sotto2(); } });
      })) ]);
    }
    function oreMin(v) { return v < 60 ? num(v) + " min" : num(v / 60) + (Math.round(v / 60) === 1 ? " ora" : " ore"); }
    function leSei(P) {
      var a = campo("a"), ia = campo("ia"), molti = P.tanti ? " Chi viene in più giorni conta una volta al giorno." : "";
      function q(nome, fn, sp, scrivi, extra, dal) { var x = cfr(P, fn, scrivi, dal); return numero(nome, (scrivi || num)(x.v), sp, Object.assign({ segno: x.segno, cfr: x.cfr }, extra || {})); }
      var com = tot(P.giorni, function (g) { return giochiDi(g, "c"); }), fin = tot(P.giorni, function (g) { return giochiDi(g, "f"); });
      return el("div", { class: "np-sei" }, [
        q("Persone", a, "Telefoni e computer diversi che hanno aperto l'app." + molti),
        q("Telefoni nuovi", ia, "Hanno aperto Revel House per la prima volta. Qualche robot travestito da telefono può finire qui."),
        q("Chi torna", function (g) { return Math.max(0, a(g) - ia(g)); }, "L'avevano già aperta in un giorno passato." + molti),
        q("Cominciano una partita", function (g) { return giochiDi(g, "c"); }, "Persone (un telefono vale una persona). Ognuna conta una volta al giorno per ogni gioco e per ogni modo: con gli amici, coi Bot…" + (com ? " Arrivano in fondo in " + num(fin) + ": " + perc(fin, com) + "." : "")),
        q("Partite finite", partite, "Partite intere, arrivate alla classifica finale: una partita in quattro conta una. La Mini Asta conta quando finisce l'asta, prima della giornata."),
        q("Tempo nell'app", campoM("min"), "Di tutti insieme, con l'app davanti e toccata negli ultimi 5 minuti. Si conta dal pomeriggio del 27 dicembre.", oreMin, null, TEMPO_DAL)
      ]);
    }
    function daDove(P) {
      var L = GRUPPI.map(function (x) { var buoni = P.giorni.filter(function (g) { return g >= inizio; }); return { nome: x[1], n: tot(P.giorni, function (g) { return nuoviGr(g, x[0]); }), pr: tot(P.prima, function (g) { return nuoviGr(g, x[0]); }), a: tot(buoni, function (g) { return passo(g, x[0], "a"); }), c: tot(buoni, function (g) { return passo(g, x[0], "c"); }) }; })
        .filter(function (x) { return x.n; }).sort(function (x, y) { return y.n - x.n; });
      var t = tot(L, function (x) { return x.n; }), prima = P.giorni.filter(function (g) { return g < inizio; });
      // chi ha letto solo una pagina per Google: dal primo giorno dell'imbuto NON è nelle barre (contano chi ha aperto l'app), prima c'era dentro
      var solo = tot(P.giorni, function (g) { return g >= inizio ? campo("n")(g) - passo(g, "", "a") : 0; }), soloP = tot(prima, campo("n")) - tot(prima, campo("ia"));
      var b = box("Da dove arrivano", "I telefoni nuovi (" + P.nome + ") e il posto da cui sono arrivati la prima volta.", []);
      if (t && t < 30) b.firstChild.appendChild(el("span", null, [ " ", pochi() ]));
      L.forEach(function (x) { b.appendChild(barra(x.nome, num(x.n), x.n / L[0].n, { lato: perc(x.n, t), giu: (x.a ? num(x.c) + (x.c === 1 ? " ha" : " hanno") + " cominciato una partita (" + perc(x.c, x.a) + ")" : "") + (P.prima.length && x.pr ? (x.a ? " · " : "") + P.prec + " " + num(x.pr) : "") })); });
      if (!L.length) b.appendChild(spiega("Ancora nessun telefono nuovo."));
      b.appendChild(el("p", { class: "np-sp", style: "margin-top:12px", text: "«Diretto o app»: hanno scritto l'indirizzo, o il link non diceva da dove. «Link di un amico»: l'invito a una partita, a una Sala o a una Compagnia. «Google e simili»: i motori di ricerca e le nostre pagine fatte per Google." }));
      if (solo > 0) b.appendChild(spiega("In più " + num(solo) + (solo === 1 ? " ha" : " hanno") + " letto solo una di quelle pagine, senza aprire l'app: non " + (solo === 1 ? "è contato" : "sono contati") + " nelle barre."));
      if (prima.length || P.prima.some(function (g) { return g < inizio; })) b.appendChild(spiega("Attenzione ai giorni prima del " + dataCorta(inizio) + ": lì in «Google e simili» c'è anche chi ha letto solo una di quelle pagine, senza aprire l'app" + (soloP > 0 ? " (qui sono " + num(soloP) + ")" : "") + (prima.length ? ", e chi ha cominciato una partita non si contava ancora per provenienza." : ".")));
      return b;
    }
    // la pista col traguardo: p e il traguardo in punti su 100
    function pista(p, da, a, ok) {
      p = Math.round(p);   // (la cifra che si legge)
      var cima = Math.max(a * 1.7, p * 1.15), q = el("div", { class: "np-pista" }, [ el("i", { class: ok ? "ok" : "", style: "width:" + Math.min(100, p * 100 / cima).toFixed(1) + "%" }) ]);
      q.appendChild(el("u", { style: "left:" + (da * 100 / cima).toFixed(1) + "%;width:" + ((a - da) * 100 / cima).toFixed(1) + "%" }));
      q.appendChild(el("small", { style: "left:" + ((da + a) * 50 / cima).toFixed(1) + "%", text: "traguardo " + (da === a ? da : da + "–" + a) + "%" }));
      return q;
    }
    function profili(P) {
      var v = tot(P.giorni, campoM("f")), ia = tot(P.giorni, campo("ia")), p = ia ? v * 100 / ia : 0, ok = Math.round(p) >= META_PROFILI, x = cfr(P, campoM("f"));
      var b = box("Profili salvati", "Chi ha creato un profilo con nome e password (" + P.nome + "; uno per telefono), e quanti sono rispetto ai telefoni nuovi degli stessi giorni. Chi salva può essere arrivato anche prima.", []);
      b.appendChild(el("div", { class: "np-meta" }, [ el("b", { text: num(v) }), x.segno, el("span", { text: ia ? "su " + num(ia) + " telefoni nuovi: " + perc(v, ia) : "ancora nessun telefono nuovo" }), ia && ia < 50 ? pochi() : null ]));
      if (x.cfr) b.appendChild(spiega(x.cfr));
      if (ia) {
        b.appendChild(pista(p, META_PROFILI, META_PROFILI, ok));
        b.appendChild(spiega(ok ? "Traguardo raggiunto: ogni 100 telefoni nuovi, " + Math.round(p) + " salvano il profilo." : "Il traguardo è 12 profili ogni 100 telefoni nuovi: ora " + (Math.round(p) === 1 ? "è 1" : "sono " + Math.round(p)) + "."));
      }
      var X = somme(P.giorni).m || {}, dove = {};
      ["avviso", "podio", "classifica", "profilo"].forEach(function (q) { dove[q] = { a: 0, d: 0 }; });
      Object.keys(X).forEach(function (q) { var m = /^s([ad])_(.+)$/.exec(q); if (m) (dove[m[2]] = dove[m[2]] || { a: 0, d: 0 })[m[1]] += X[q] * k; });
      b.appendChild(el("h3", { class: "np-h3", text: "Da dove lo salvano" })); b.appendChild(spiega("Il punto dell'app in cui hanno toccato «Salva il profilo»."));
      var K = Object.keys(dove).sort(function (q, w) { return dove[w].d - dove[q].d || dove[w].a - dove[q].a; }), noti = 0, max = Math.max(1, dove[K[0]].d);
      K.forEach(function (q) { noti += dove[q].d; });
      if (v > noti) max = Math.max(max, v - noti);
      K.forEach(function (q) { b.appendChild(barra(DOVE_SALVA[q] || q, num(dove[q].d), dove[q].d / max, { giu: dove[q].a ? num(dove[q].a) + (dove[q].a === 1 ? " ha aperto" : " hanno aperto") + " la schermata, " + perc(dove[q].d, dove[q].a) + " l'ha finita" : "nessuno ha aperto la schermata da qui" })); });
      if (v > noti) b.appendChild(barra("Da un altro punto", num(v - noti), (v - noti) / max, { giu: "per esempio al primo ingresso, o prima del 27 dicembre, quando il punto non si contava" }));
      return b;
    }
    function torna() {
      var l = ultimi(7, piu(oggi, -2)), pr = ultimi(7, piu(oggi, -9)), r = tot(l, campo("r1")), n = tot(l, campo("ia")), p = n ? r * 100 / n : 0, ok = Math.round(p) >= META_TORNA[0];
      var rp = tot(pr, campo("r1")), np = tot(pr, campo("ia"));
      var b = box("Chi torna il giorno dopo", "Su 100 telefoni nuovi, quanti riaprono l'app il giorno dopo. Vale sempre per chi è arrivato negli ultimi 7 giorni finiti (fino all'altro ieri): per gli altri il giorno dopo non è ancora passato.", []);
      b.appendChild(el("div", { class: "np-meta" }, [ el("b", { text: n ? perc(r, n) : "—" }), el("span", { text: n ? num(r) + " tornati su " + num(n) + " telefoni nuovi" : "ancora presto per dirlo" }), n && n < 50 ? pochi() : null ]));
      if (np && pr.length === 7) b.appendChild(spiega("Nei 7 giorni prima: " + perc(rp, np) + "."));
      if (n) {
        b.appendChild(pista(p, META_TORNA[0], META_TORNA[1], ok));
        b.appendChild(spiega(ok ? "Siamo nel traguardo (da 19 a 22 su 100)" + (Math.round(p) > META_TORNA[1] ? ", anzi sopra." : ".") : "Il traguardo è da 19 a 22 su 100: ora " + (Math.round(p) === 1 ? "ne torna 1" : "ne tornano " + Math.round(p)) + "."));
      }
      var l28 = ultimi(28, piu(oggi, -2)), l7 = ultimi(28, piu(oggi, -8)), b1 = l28.filter(function (g) { return g >= inizio; });
      var os = tot(b1, function (g) { return passo(g, "", "r1"); }) - tot(b1, campoM("ip_r1")), on = tot(b1, function (g) { return passo(g, "", "a"); }) - tot(b1, campoM("ip_a")), ps = tot(b1, campoM("ip_r1")), pn = tot(b1, campoM("ip_a"));
      function cella(x, y) { return y ? [perc(x, y), num(x) + " su " + num(y)] : "ancora presto"; }
      b.appendChild(el("h3", { class: "np-h3", text: "Chi torna di più?" })); b.appendChild(spiega("Chi è arrivato in 28 giorni, fino all'altro ieri («entro 7 giorni»: fino a 8 giorni fa, per dare a tutti il tempo di tornare). «Col profilo»: il giorno dell'arrivo l'avevano già, salvato lì o di prima. Ospiti e profili si contano dal " + dataCorta(inizio) + "."));
      b.appendChild(tabella(null, [ { c: ["Ospiti, il giorno dopo", cella(os, on)] }, { c: ["Col profilo, il giorno dopo", cella(ps, pn)] }, { c: ["Tutti, entro 7 giorni", cella(tot(l7, campo("r7")), tot(l7, campo("ia")))] } ]));
      return b;
    }
    // «con gli amici 364 · Trova la partita 406»
    function inParole(fn) { return [["o", "online con gli amici"], ["t", "Trova la partita"], ["l", "sullo stesso telefono"], ["b", "coi Bot"]].filter(function (x) { return fn(x[0]); }).map(function (x) { return x[1] + " " + num(fn(x[0])); }).join(" · "); }
    function piuGiocati(P) {
      var C = contiGiochi(somme(P.giorni)), ids = C.ids.filter(function (id) { return C.G[id].c; }), Q = P.prima.length ? contiGiochi(somme(P.prima)).G : {};
      var b = box("I giochi più giocati", "Quante persone li hanno cominciati (" + P.nome + "; una volta al giorno a testa per ogni modo) e quante sono arrivate in fondo. Nella Mini Asta «in fondo» è la fine dell'asta, prima della giornata.", []);
      if (!ids.length) b.appendChild(spiega("Ancora nessuna partita."));
      ids.slice(0, 8).forEach(function (id) {
        var G = C.G[id], p0 = Q[id] && Q[id].c;
        b.appendChild(barra(nomeGioco(id), num(G.c), G.c / C.G[ids[0]].c, { lato: p0 ? P.prec + " " + num(p0) : "", giu: "arrivati in fondo " + num(G.f) + " (" + perc(G.f, G.c) + ") · " + inParole(function (m) { return G[m + "c"]; }) }));
      });
      if (ids.length > 8) b.appendChild(spiega("Altri " + (ids.length - 8) + " giochi: " + num(tot(ids.slice(8), function (id) { return C.G[id].c; })) + " persone, contate una volta per ogni gioco."));
      if (P.giorni[0] < "2026-12-28") b.appendChild(spiega("Fino al 27 dicembre «Trova la partita» finiva per sbaglio tra «sullo stesso telefono»."));
      return b;
    }

    // =====================================================
    //  3) l'andamento e i dettagli
    // =====================================================
    function andamento() {
      var tutti = giorni(PRIMO < (Object.keys(docs).sort()[0] || PRIMO) ? PRIMO : Object.keys(docs).sort()[0] || PRIMO, oggi), a = campo("a"), rec = tutti.reduce(function (r, g) { return a(g) > a(r) ? g : r; }, tutti[0] || oggi);
      var b = box("Come sta andando", "Quante persone al giorno, un giorno dopo l'altro.", []), d = el("div");
      function rifai() { d.innerHTML = ""; graficoTempo(d, rifai); } rifai(); b.appendChild(d);
      b.appendChild(spiega("Record: " + num(a(rec)) + " persone, " + SETT_L[sett(rec)] + " " + dataCorta(rec) + ". Telefoni nuovi in tutto, dal " + dataCorta(tutti[0] || oggi) + ": " + num(tot(tutti, campo("ia"))) + "."));
      b.style.marginTop = "10px";
      return b;
    }
    var PASSI = [["n", "Telefoni nuovi"], ["c", "Hanno cominciato una partita"], ["f", "L'hanno finita"], ["p", "Hanno salvato il profilo"]];
    function contiImbuto(lista, gr) { var o = { n: tot(lista, function (g) { return passo(g, gr, "a"); }) }; ["a", "c", "f", "p", "e"].forEach(function (p) { o[p] = tot(lista, function (g) { return passo(g, gr, p); }); }); return o; }
    function imbuto(b, rifai, P) {
      b.appendChild(spiega("Quanti dei telefoni nuovi arrivano a ogni passo, e dove si fermano. Chi salva il profilo conta anche se non ha finito una partita."));
      var per = P.giorni, buoni = per.filter(function (g) { return g >= inizio; });
      var chip = el("div", { class: "nu-chip", role: "group", "aria-label": "Da dove arrivano" });
      [["", "Tutti"]].concat(GRUPPI).forEach(function (x) {
        chip.appendChild(el("button", { type: "button", class: x[0] === gruppo ? "on" : "", "aria-pressed": x[0] === gruppo ? "true" : "false", text: x[1], onclick: function () { gruppo = x[0]; rifai(); } }));
      });
      b.appendChild(chip);
      var nomeG = gruppo ? GRUPPI.filter(function (x) { return x[0] === gruppo; })[0][1] : "";
      if (!buoni.length) b.appendChild(spiega("Questi passi si contano per chi arriva dal " + dataCorta(inizio) + "."));
      else {
        var I = contiImbuto(buoni, gruppo);
        PASSI.forEach(function (p) { b.appendChild(barra(p[1], num(I[p[0]]), I.n ? I[p[0]] / I.n : 0, { cls: p[0] === "p" ? " forte" : "", giu: p[0] === "n" ? "" : perc(I[p[0]], I.n) + " dei nuovi" })); });
        // il passo che perde più gente
        var peggio = null;
        PASSI.forEach(function (p, i) { if (!i || !I[PASSI[i - 1][0]]) return; var via = I[PASSI[i - 1][0]] - I[p[0]]; if (via > 0 && (!peggio || via > peggio.via)) peggio = { via: via, i: i }; });
        if (I.n >= 10 && peggio) b.appendChild(el("p", { class: "nu-buco", text: "Se ne perdono di più tra «" + PASSI[peggio.i - 1][1].toLowerCase() + "» e «" + PASSI[peggio.i][1].toLowerCase() + "»: " + num(peggio.via) + " su " + num(I[PASSI[peggio.i - 1][0]]) + "." }));
        if (I.e) b.appendChild(spiega("Tra i nuovi, " + num(I.e) + (I.e === 1 ? " è entrato con un profilo che aveva" : " sono entrati con un profilo che avevano") + " già."));
        if (buoni.length < per.length) b.appendChild(spiega("Contati gli arrivi dal " + dataCorta(inizio) + ": prima questi passi non c'erano."));
        b.appendChild(sotto("Per provenienza"));
        b.appendChild(tabella(["Da dove", "Nuovi", "Giocano", "Finiscono", "Salvano"], GRUPPI.map(function (x) { var o = contiImbuto(buoni, x[0]); return { o: o, c: [x[1], o.n, perc(o.c, o.n), perc(o.f, o.n), perc(o.p, o.n)] }; })
          .filter(function (r) { return r.o.n; }).sort(function (x, y) { return y.o.n - x.o.n; })));
      }
      b.appendChild(el("div", { class: "nu-riga" }, [ sotto((tempo === "g" ? "Giorno per giorno" : "Settimana per settimana") + (nomeG ? " · " + nomeG : "")), levetta([["g", "Giorni"], ["s", "Settimane"]], tempo, function (v) { tempo = v; rifai(); }, "Dividi per") ]));
      var righe = [], righeVecchie = false;
      function riga(nome, lista) {
        if (lista.some(function (g) { return g < inizio; })) righeVecchie = true;
        var tn = tot(lista, function (g) { return nuoviGr(g, gruppo); }), l2 = lista.filter(function (g) { return g >= inizio; }), o = contiImbuto(l2, gruppo);
        righe.push({ c: [nome, tn].concat(["c", "f", "p"].map(function (p) { return l2.length ? [num(o[p]), o.n ? perc(o[p], o.n) : ""] : "—"; })) });
      }
      if (tempo === "g") ultimi(14).reverse().forEach(function (g) { riga(g === oggi ? "oggi" : g === piu(oggi, -1) ? "ieri" : SETT[sett(g)] + " " + dataCorta(g), [g]); });
      else settimane(8).forEach(function (w) { riga(w.nome, w.giorni); });
      b.appendChild(tabella([tempo === "g" ? "Arrivati" : "Settimana", "Nuovi", "Giocano", "Finiscono", "Salvano"], righe));
      b.appendChild(spiega("Ogni telefono conta nel giorno in cui è arrivato la prima volta, anche se comincia o salva nei giorni dopo (fino a " + IMBUTO_GIORNI + ")." + (righeVecchie ? " Prima del " + dataCorta(inizio) + " tra i nuovi c'è anche chi ha letto solo una pagina per Google, senza aprire l'app." : "")));
    }
    function settimane(quante) {
      var l = [], lu = lunedi(oggi);
      for (var i = 0; i < quante; i++) { var da = piu(lu, -7 * i), a = piu(da, 6), gg = giorni(da, a > oggi ? oggi : a); if (!gg.length || a < PRIMO && !gg.some(function (g) { return docs[g]; })) break;
        var p1 = da.split("-"), p2 = a.split("-"); l.push({ da: da, corso: i === 0, giorni: gg, nome: (p1[1] === p2[1] ? +p1[2] : dataCorta(da)) + "–" + dataCorta(a) }); }
      return l;
    }
    function graficoTempo(b, rifai) {
      var giorniTutti = ultimi(30, piu(oggi, -1)), punti;
      if (grafico === "g") punti = giorniTutti.map(function (g) { return { x: dataCorta(g), v: campo("a")(g), t: SETT[sett(g)] + " " + dataCorta(g), n: campo("ia")(g) }; });
      else punti = settimane(12).reverse().map(function (w) { var gg = w.giorni.filter(function (g) { return g < oggi; }); return { x: dataCorta(w.da), v: gg.length ? tot(gg, campo("a")) / gg.length : 0, t: w.nome + (w.corso ? " (in corso)" : ""), n: tot(gg, campo("n")), sett: 1 }; }).filter(function (p, i, l) { return i < l.length - 1 || p.v; });
      b.appendChild(el("div", { class: "nu-riga" }, [ spiega(grafico === "g" ? "Tocca un giorno per leggerlo (fino a ieri)" : "Media al giorno di ogni settimana: tocca un punto per leggerla"), levetta([["g", "Giorni"], ["s", "Settimane"]], grafico, function (v) { grafico = v; rifai(); }, "Dividi per") ]));
      if (!punti.length) return b.appendChild(spiega("Ancora nessun giorno finito."));
      var tela = el("div", { class: "nu-graf" }), leggenda = el("p", { class: "nu-letto", "aria-live": "polite" });
      b.appendChild(tela); b.appendChild(leggenda);
      var L = 0, sc = punti.length - 1;
      function scrivi() { var p = punti[sc]; leggenda.innerHTML = ""; leggenda.appendChild(el("b", { text: p.t })); leggenda.appendChild(document.createTextNode(" · " + num(p.v) + (p.sett ? " al giorno" : p.v === 1 ? " persona" : " persone") + " · " + num(p.n) + (p.sett ? " nuovi in tutta la settimana, compreso chi ha letto solo una pagina per Google" : " nuovi"))); }
      function disegna() {
        var w = Math.floor(tela.clientWidth); if (!w || w === L) return; L = w;
        var H = tela.clientHeight || 190, sx = 34, dx = 8, su = 10, giu = 22, max = Math.max.apply(null, punti.map(function (p) { return p.v; })) || 1;
        var ord = Math.pow(10, Math.floor(Math.log(max / 3) / Math.LN10)), passoY = [1, 2, 2.5, 5, 10].map(function (x) { return x * ord; }).filter(function (x) { return x * 4 >= max && (x >= 1 && x % 1 === 0); })[0] || Math.max(1, Math.ceil(max / 3)), cima = Math.ceil(max / passoY) * passoY;
        sx = 10 + num(cima).length * 7;   // (i numeri a sinistra interi, anche 10.000)
        var X = function (i) { return punti.length === 1 ? (sx + w - dx) / 2 : sx + i * (w - sx - dx) / (punti.length - 1); }, Y = function (v) { return su + (1 - v / cima) * (H - su - giu); };
        var NS = "http://www.w3.org/2000/svg", nodo = function (t, a, x) { var e = document.createElementNS(NS, t); Object.keys(a).forEach(function (q) { e.setAttribute(q, a[q]); }); if (x != null) e.textContent = x; return e; };
        tela.innerHTML = "";
        var g = nodo("svg", { width: w, height: H, viewBox: "0 0 " + w + " " + H, role: "img", "aria-label": "Persone al giorno, da " + punti[0].t + " a " + punti[punti.length - 1].t });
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
    function tornano(b) {
      var l1 = ultimi(28, piu(oggi, -2)), l7 = ultimi(28, piu(oggi, -8)), l28 = ultimi(28, piu(oggi, -29));
      var b1 = l1.filter(function (g) { return g >= inizio; }), b7 = l7.filter(function (g) { return g >= inizio; });
      function cella(r, n) { return n ? [perc(r, n), num(r) + " su " + num(n)] : "ancora presto"; }
      var ip = function (x) { return campoM("ip_" + x); }, tt = function (x) { return function (g) { return passo(g, "", x); }; };
      var righe = [ { c: ["Tutti", cella(tot(l1, campo("r1")), tot(l1, campo("ia"))), cella(tot(l7, campo("r7")), tot(l7, campo("ia")))] } ];
      righe.push({ c: ["Ospiti", cella(tot(b1, tt("r1")) - tot(b1, ip("r1")), tot(b1, tt("a")) - tot(b1, ip("a"))), cella(tot(b7, tt("r7")) - tot(b7, ip("r7")), tot(b7, tt("a")) - tot(b7, ip("a")))] });
      righe.push({ c: ["Col profilo", cella(tot(b1, ip("r1")), tot(b1, ip("a"))), cella(tot(b7, ip("r7")), tot(b7, ip("a")))] });
      GRUPPI.forEach(function (x) {
        var f = function (p) { return function (g) { return passo(g, x[0], p); }; }; if (!tot(b1, f("a"))) return;
        righe.push({ c: [x[1], cella(tot(b1, f("r1")), tot(b1, f("a"))), cella(tot(b7, f("r7")), tot(b7, f("a")))] });
      });
      b.appendChild(tabella(["Chi è arrivato", "Il giorno dopo", "Entro 7 giorni"], righe));
      var r28 = tot(l28, campo("r28")), n28 = tot(l28, campo("ia"));
      if (n28) b.appendChild(spiega("Entro 28 giorni, tutti: " + perc(r28, n28) + " (" + num(r28) + " su " + num(n28) + ")."));
      b.appendChild(spiega("Chi è arrivato in 28 giorni: fino all'altro ieri per «il giorno dopo», fino a 8 giorni fa per «entro 7 giorni». «Col profilo»: il giorno dell'arrivo l'avevano già, salvato lì o di prima. Chi il primo giorno aveva letto solo una pagina per Google e poi apre l'app conta tra i tornati. Ospiti, profili e provenienza si contano per chi arriva dal " + dataCorta(inizio) + "."));
    }
    function trovaPartita(b, tp) {
      b.appendChild(spiega("Che cosa succede a chi tocca «Trova la partita» nella Mini Asta. Le persone vere sono quelle col loro telefono: gli altri posti li tengono i Bot. Chi cerca insieme agli amici dalla saletta non è nelle prime due righe, ma le sue partite sì."));
      var n = function (v) { return (v || 0) * k; }, via = [1, 2, 3, 4].map(function (q) { return n(tp["via_" + q]); });
      b.appendChild(tabella(null, [ { c: ["Volte che hanno cercato una partita", n(tp.cerca)] }, { c: ["Persone che cercano (ognuna una volta al giorno)", n(tp.utenti)] }, { c: ["Partite con 1 persona vera (gli altri Bot)", via[0]] }, { c: ["Partite con 2 persone vere", via[1]] }, { c: ["Partite con 3 persone vere", via[2]] }, { c: ["Partite con 4 persone vere", via[3]] }, { c: ["Aste arrivate alla fine (poi c'è la giornata)", n(tp.fine)] },
        { c: ["Alla fine hanno toccato «Un'altra partita»", n(tp.altra)] }, { c: ["Hanno smesso mentre si cercava il tavolo", n(tp.annulla)] }, { c: ["Usciti a partita cominciata (asta o giornata)", n(tp.esce)] }, { c: ["Entrati al posto di un Bot", n(tp.posto_bot)] },
        { c: ["Due tavoli uniti in uno", n(tp.unione)] }, { c: ["Nessun tavolo (rete o tavoli pieni): coi Bot sul telefono", n(tp.senza_rete)] } ]));
    }
    function contiSettimana(w) { var l = w.giorni; return { a: tot(l, campo("a")), n: tot(l, campo("ia")), p: tot(l, campoM("f")), h: tot(l, campoM("min")) / 60, pf: tot(l, partite) }; }
    function leSettimane(b) {
      b.appendChild(spiega("Presenze: le persone di ogni giorno, sommate. Nuovi: telefoni che hanno aperto l'app la prima volta. Profili: quelli creati. Nell'app: le ore di tutti insieme, dal 27 dicembre. La percentuale è il confronto con la settimana prima."));
      var W = settimane(8), conti = W.map(contiSettimana);
      W.forEach(function (w, i) {
        var x = conti[i], p = !w.corso && W[i + 1] && W[i + 1].giorni.length === 7 ? conti[i + 1] : null, C = contiGiochi(somme(w.giorni)), oreSi = w.giorni.some(function (g) { return g >= piu(inizio, -1); });
        b.appendChild(el("div", { class: "nu-set", style: "margin-top:10px" }, [
          el("div", { class: "nu-set-t" }, [ el("b", { text: w.nome }), el("small", { text: w.corso ? "in corso" : "" }) ]),
          el("div", { class: "nu-set-q" }, [ [num(x.a), "presenze", confronto(x.a, p && p.a)], [num(x.n), "nuovi", confronto(x.n, p && p.n)], [num(x.p), "profili", confronto(x.p, p && p.p)], [oreSi ? num(x.h) + " ore" : "—", "nell'app", confronto(x.h, p && W[i + 1].da >= TEMPO_DAL && p.h)] ].map(function (y) { return el("div", null, [ el("b", { text: y[0] }), el("small", { text: y[1] }), y[2] ]); })),
          (function () {
            var v = []; for (var d = 0; d < 7; d++) { var g = piu(w.da, d); v.push(g > oggi || (g < PRIMO && !docs[g]) ? null : campo("a")(g)); }
            var mx = Math.max.apply(null, v.map(function (z) { return z || 0; })) || 1;
            return el("div", { class: "nu-set-b" }, v.map(function (z, d) { return el("div", null, [ el("small", { text: z == null ? "" : num(z) }), el("i", { style: "height:" + (z ? Math.max(2, z * 34 / mx) : 0).toFixed(0) + "px" }), el("small", { text: "LMMGVSD".charAt(d) }) ]); }));
          })(),
          spiega((function () {
            var l = w.giorni.filter(function (g) { return g <= piu(oggi, -2); }), r = tot(l, campo("r1")), ia = tot(l, campo("ia"));
            return (ia ? "Tornati il giorno dopo " + num(r) + " su " + num(ia) + " (" + perc(r, ia) + ") · " : "") + num(x.pf) + " partite finite" + (C.ids.length && C.G[C.ids[0]].c ? " · più avviato " + nomeGioco(C.ids[0]) : "");
          })())
        ]));
      });
    }
    function ingresso(b, m) {
      b.appendChild(spiega("Che cosa fa chi apre l'app senza un profilo e trova «Come ti chiami?». Ogni telefono conta una volta sola per riga, nel giorno in cui lo fa."));
      var n = function (v) { return (v || 0) * k; }, fermi = Math.max(0, n(m.v) - n(m.f) - n(m.e) - n(m.o) + n(m.s));   // (chi salva da ospite è già tra «Profilo fatto»)
      b.appendChild(tabella(null, [ { c: ["Hanno visto «Come ti chiami?»", n(m.v)] }, { c: ["Giocano da ospiti (solo il nome)", n(m.o)] }, { c: ["… ospiti che poi salvano il profilo", n(m.s)] }, { c: ["Profilo fatto (tutti)", n(m.f)] },
        { c: ["Entrati col profilo che avevano", n(m.e)] }, { c: ["Fermi lì, circa (né ospiti né col profilo)", fermi] } ]));
    }
    function giornoPerGiorno(b) {
      b.appendChild(spiega("Gli ultimi 28 giorni. Nuovi: telefoni che hanno aperto l'app la prima volta. Persone: chi ha aperto l'app. Profili: quelli creati. Partite: quelle intere arrivate alla classifica finale (la Mini Asta: alla fine dell'asta)."));
      b.appendChild(tabella(["Giorno", "Nuovi", "Persone", "Profili", "Partite"], ultimi(28).reverse().map(function (g, i) { return { c: [i === 0 ? "oggi" : i === 1 ? "ieri" : SETT[sett(g)] + " " + dataCorta(g), campo("ia")(g), campo("a")(g), mm(g, "f"), partite(g)] }; })));
    }
    function linkPerLink(b, X) {
      var f = X.f || {}, fk = Object.keys(f).sort(function (x, y) { return f[y] - f[x]; }), pg = X.pg || {}, pk = Object.keys(pg).sort(function (x, y) { return pg[y] - pg[x]; });
      b.appendChild(spiega("Il link preciso da cui è arrivato ogni telefono nuovo, compreso chi ha letto solo una delle nostre pagine fatte per Google, senza aprire l'app. «Segno» è la parolina che mettiamo noi nei link dei social."));
      b.appendChild(fk.length ? tabella(null, fk.map(function (x) { return { c: [nomeFonte(x), f[x] * k] }; })) : spiega("Ancora nessuno."));
      if (pk.length) { b.appendChild(sotto("Le nostre pagine fatte per Google")); b.appendChild(spiega("Quante persone le hanno lette, una volta al giorno a testa per ogni pagina, anche chi usa già l'app.")); b.appendChild(tabella(null, pk.map(function (x) { return { c: ["«" + x.replace(/_/g, "-") + "»", pg[x] * k] }; }))); }
    }
    // 🎡 (28 dic 2026) fin dove arrivano, nei giochi che lo contano (cuore.numeriManche e cuore.numeriPunto). dal = il primo giorno intero contato:
    // «Cominciano» e «Arrivano alla classifica» si sommano solo da lì, se no le percentuali sarebbero false
    var FINDOVE = {
      ruota: { dal: "2026-12-26", passi: [["m1", "Finiscono la manche 1"], ["m2", "Finiscono la manche 2"], ["m3", "Finiscono la manche 3"], ["m4", "Finiscono la manche 4"], ["m5", "Arrivano alla quinta o più in là"]] },
      prezzo: { dal: "2026-12-29", passi: [["m1", "Finiscono il giro 1"], ["m2", "Finiscono il giro 2"], ["m3", "Finiscono il giro 3"], ["m4", "Finiscono il giro 4"], ["ruota", "Arrivano alla Ruota finale"], ["vetrina", "Arrivano alla Vetrina finale"]],
        nota: "Un giro è un'offerta con il suo gioco a premi: la partita veloce ne ha 2, la puntata 3, la serata lunga 4.",
        premi: { piuomeno: "Più o meno", alpinista: "L'Alpinista", ordine: "Mettili in ordine", troppo: "È troppo!", plinko: "La Cascata", spesa: "La Spesa", cassaforte: "La Cassaforte", dadi: "Il Gioco dei Dadi", mirino: "Il Mirino", prova5: "La Prova del 5", togli: "Togli la cifra" } },
      timeline: { dal: "2026-12-29", passi: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return ["m" + n, n < 10 ? "Giocano la carta " + n : "Giocano la carta 10 o più in là"]; }),
        nota: "Di solito le carte sono 5 a testa." }
    };
    function contiFinDove(P) {
      return Object.keys(FINDOVE).map(function (id) {
        var pv = U.prova(), F = FINDOVE[id], l = P.giorni.filter(function (g) { return g >= ((pv && pv.dal) || F.dal); }), G = contiGiochi(somme(l)).G[id] || {};
        return { id: id, F: F, v: function (p) { return p === "c" || p === "f" ? G[p] || 0 : MODI.reduce(function (t, m) { return t + (G[m[0] + p] || 0); }, 0); }, tutti: Object.keys(G) };
      });
    }
    function finDove(b, P) {
      b.appendChild(spiega("Di chi comincia, quanti arrivano a ogni punto della partita: dove il numero cala di più, lì se ne vanno. Persone, una volta al giorno a testa per ogni modo di giocare."));
      contiFinDove(P).forEach(function (x) {
        var c = x.v("c"), riga = function (p) { var n = x.v(p[0]); return { c: [p[1], [num(n), perc(n, c)]] }; };
        b.appendChild(sotto(nomeGioco(x.id)));
        if (P.giorni[0] < x.F.dal) b.appendChild(spiega("Si conta dal " + dataCorta(x.F.dal) + "."));
        if (!c) return b.appendChild(spiega("Ancora nessuno."));
        b.appendChild(tabella(null, [ { c: ["Cominciano", num(c)] } ].concat(x.F.passi.filter(function (p) { return x.v(p[0]); }).map(riga), [ riga(["f", "Arrivano alla classifica finale"]) ])));
        if (x.F.nota) b.appendChild(spiega(x.F.nota));
        if (!x.F.premi) return;
        var og = {}; x.tutti.forEach(function (y) { var r = /^[otlb]og(\d+)$/.exec(y); if (r) og[r[1]] = 1; });
        og = Object.keys(og).map(Number).sort(function (p, q) { return p - q; });
        if (og.length) { b.appendChild(sotto("Partite a soli oggetti: a quale arrivano")); b.appendChild(tabella(null, og.map(function (n) { return { c: ["Oggetto " + n, num(x.v("og" + n))] }; }))); }
        var pr = Object.keys(x.F.premi).map(function (t) { var i = x.v("pi" + t), f = Math.min(i, x.v("pf" + t)); return { i: i, via: i - f, c: [x.F.premi[t], i, i - f] }; }).filter(function (r) { return r.i; }).sort(function (p, q) { return q.via - p.via || q.i - p.i; });
        if (pr.length) { b.appendChild(sotto("In quale gioco a premi si fermano")); b.appendChild(tabella(["Gioco a premi", "Cominciano", "Si fermano lì"], pr)); }
      });
    }
    function conCosa(b, m) {
      var tel = (m.d_t || 0) * k, pc = (m.d_c || 0) * k, inst = (m.d_i || 0) * k, t = tel + pc;
      b.appendChild(spiega("Una volta al giorno a testa, dal 27 dicembre. «App installata»: l'hanno aperta dal segno messo tra le app del telefono o del computer."));
      b.appendChild(tabella(null, [ { c: ["Telefono o tablet", [num(tel), perc(tel, t)]] }, { c: ["Computer", [num(pc), perc(pc, t)]] }, { c: ["Con l'app installata", [num(inst), perc(inst, t)]] } ]));
      if (!m.q_x) return;
      b.appendChild(sotto("Con chi giocano")); b.appendChild(spiega("Persone che hanno cominciato almeno una partita, una volta al giorno a testa: " + num(m.q_x * k) + ". Chi gioca in due modi conta in tutti e due."));
      MODI.forEach(function (x) { var v = (m["q_" + x[0]] || 0) * k; b.appendChild(barra(x[2], num(v), v / (m.q_x * k), { giu: perc(v, m.q_x * k) })); });
    }
    function dettagli(P) {
      var d = el("div"), X = somme(P.giorni), m = X.m || {}, buoni = P.giorni.filter(function (g) { return g >= inizio; }), I = contiImbuto(buoni, "");
      d.appendChild(el("h2", { class: "np-altro", text: "Per chi vuole guardare meglio" }));
      d.appendChild(sezione("imbuto", "Chi arriva e chi resta", I.n ? num(I.n) + " nuovi → " + num(I.p) + (I.p === 1 ? " profilo" : " profili") : "", function (b, r) { imbuto(b, r, P); }));
      d.appendChild(sezione("tornano", "Chi torna, per provenienza", "", tornano));
      d.appendChild(sezione("link", "Link per link", num(tot(P.giorni, campo("n"))) + " arrivi", function (b) { linkPerLink(b, X); }));
      d.appendChild(sezione("findove", "Fin dove arrivano nelle partite", "", function (b) { finDove(b, P); }));
      var so = [["ig", "Instagram"], ["tk", "TikTok"], ["yt", "YouTube"]].map(function (x) { return [x[1], (m["so_" + x[0]] || 0) * k]; }), soT = so.reduce(function (a, x) { return a + x[1]; }, 0);
      d.appendChild(sezione("social", "I nostri social", num(soT) + (soT === 1 ? " tocco" : " tocchi"), function (b) {
        b.appendChild(spiega("Quante volte toccano i segni di Instagram, TikTok e YouTube nella prima schermata. Ogni tocco conta, anche due volte la stessa persona."));
        b.appendChild(tabella(null, so.map(function (x) { return { c: [x[0], num(x[1])] }; })));
      }));
      d.appendChild(sezione("quando", "Con cosa e con chi giocano", "", function (b) { conCosa(b, m); }));
      var tp = {};
      Object.keys(X.tp || {}).forEach(function (x) { tp[x] = (tp[x] || 0) + X.tp[x]; });
      Object.keys(m).forEach(function (x) { if (/^tp_/.test(x)) tp[x.slice(3)] = (tp[x.slice(3)] || 0) + m[x]; });
      d.appendChild(sezione("trova", "Trova la partita", num((tp.utenti || 0) * k) + " persone", function (b) { trovaPartita(b, tp); }));
      var W0 = settimane(1)[0]; d.appendChild(sezione("settimane", "Settimana per settimana", W0 ? "questa: " + num(tot(W0.giorni, campo("a"))) + " presenze" : "", leSettimane));
      d.appendChild(sezione("giorni", "Giorno per giorno", "", giornoPerGiorno));
      d.appendChild(sezione("ingresso", "Il primo ingresso", num((m.v || 0) * k) + " l'hanno visto", function (b) { ingresso(b, m); }));
      d.appendChild(el("p", { class: "np-sp np-fine", text: "Un telefono o un computer vale una persona: chi gioca in sei su un telefono conta uno, chi cambia telefono o cancella la memoria conta come nuovo. Si contano tutti tranne te (nemmeno le partite online che tieni tu), le nostre prove e i robot che si riconoscono. Nessun nome: solo dei «+1». I numeri arrivano dai telefoni al massimo ogni 10 minuti, quindi oggi è sempre un po' indietro. Si parte dal 13 dicembre, e fino al 21 mancano i conti di qualche telefono." + (CAMPIONE > 1 ? " Si conta 1 telefono su " + CAMPIONE + ": i numeri sono già moltiplicati." : "") }));
      d.appendChild(el("p", { class: "np-sp", style: "margin:8px 2px 0", text: "Per tenerla aperta sul computer: revelhouse.it/#numeri" }));
      return d;
    }

    // ---- la pagina ----
    var parte2 = el("div");
    function sotto2() {
      var P = per(); parte2.innerHTML = "";
      [ scegliPeriodo(), leSei(P), el("div", { class: "np-due" }, [ daDove(P), profili(P), torna(), piuGiocati(P) ]), andamento(), dettagli(P) ].forEach(function (x) { parte2.appendChild(x); });
    }
    function disegna() {
      oggi = giorno(); firmaAd = ""; disegnaAdesso();
      sotto1.innerHTML = ""; sotto1.appendChild(oraPerOra()); sotto1.appendChild(parte2); sotto2();
    }
    var firmaDocs = "";
    function prendi(soloOggi) {
      bAgg.disabled = true;
      leggi(soloOggi).then(function (d) {
        bAgg.disabled = false; docs = d; ora.textContent = "Aggiornati alle " + new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
        var f = giorno() + JSON.stringify(d); if (f === firmaDocs) return; firmaDocs = f;   // (niente di nuovo: la pagina resta com'è)
        var y = window.scrollY; disegna(); if (soloOggi) window.scrollTo(0, y);
      }, function (e) {
        bAgg.disabled = false;
        if (docs) { ora.textContent = "Non si aggiorna: controlla la rete"; return; }
        ora.textContent = ""; sotto1.innerHTML = "";
        sotto1.appendChild(el("p", { class: "np-avviso", text: e && /permission/i.test(String(e.code || e.message || "")) ? "Firebase non fa leggere i numeri: manca la regola «numeri»." : "Non riesco a leggere i numeri: controlla la rete e riprova." }));
      });
    }
    // da sola: chi c'è adesso ogni 10 secondi, i tavoli ogni 2, i conti di oggi ogni 2 minuti; con la pagina nascosta sta ferma
    var tDocs = Date.now(), giro = setInterval(function () {
      if (!s.isConnected) { try { sessionStorage.removeItem(U.K_PAG); } catch (e) {} return ferma(); }
      if (document.visibilityState === "hidden") return;
      giroAdesso(false); ascoltaTavoli(); disegnaAdesso();
      if (Date.now() - tDocs > 120000) { tDocs = Date.now(); if (docs) prendi(true); }
    }, 2000);
    function ferma() { clearInterval(giro); if (B) { try { B.chiudi(false); } catch (e) {} B = null; } }
    mostra(s); prendi(false); giroAdesso(true); ascoltaTavoli();
  };
})();
