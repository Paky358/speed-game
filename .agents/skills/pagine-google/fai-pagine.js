/* 🔎 LE PAGINE PER GOOGLE (26 nov 2026, chat «🔎 Farsi trovare su Google»)
   Costruisce le pagine statiche che Google legge (l'app si disegna con JavaScript e Google ne legge pochissimo):
     sito/giochi/<pagina>/index.html   una pagina per ogni gioco visibile (testo vero, copertina, «▶ Gioca ora»)
     sito/giochi/index.html            tutti i giochi, divisi per categoria
     sito/sitemap.xml, sito/robots.txt la mappa del sito per Google e Bing
     app/ingresso.html                 il testo della pagina d'ingresso (revelhouse.it): l'app lo copre appena parte
   e mette titolo e descrizione giusti in app/testa.html e index.html (le due teste restano uguali).
   costruisci-versione-online.sh copia sito/ in dist/ e mette app/ingresso.html in dist/index.html.

   Si rifà quando cambia un testo (testi-*.js, sito-testi.js), un gioco (nome, giocatori, modi) o la lista dei nascosti:
     "C:\Program Files\nodejs\node.exe" .agents/skills/pagine-google/fai-pagine.js
   I giochi nascosti (GIOCHI_NASCOSTI in js/core.js) e quelli di NO_PAGINA qui sotto non hanno la pagina.
   Un gioco nuovo: il suo testo in un testi-*.js (vedi LEGGIMI.md) e il suo posto in PAGINE; se manca, il programma si ferma. */
"use strict";
var fs = require("fs"), path = require("path");
var R = path.resolve(__dirname, "../../..");   // la cartella del progetto
function leggi(f) { return fs.readFileSync(path.join(R, f), "utf8"); }
function scrivi(f, s) { var p = path.join(R, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); }

var T = require("./sito-testi.js"), SITO = T.sito;
// 🚀 IL LANCIO (17 dic 2026, il proprietario col Cervello; SPENTO): si accende insieme a LANCIO in js/core.js, il giorno della pubblicità
// (prima quello dell'app, poi questo, poi si rifanno le pagine e si pubblica). Da spento le pagine escono identiche a prima.
// Da acceso: «più di N giochi» → «K giochi pronti e tanti in arrivo» (K = i giochi di LANCIO_GIOCHI in js/core.js, mai scritto a mano);
// le pagine dei giochi in arrivo restano (anche nella mappa del sito) con «🔜 Arriva presto: intanto prova…» e i tasti alla prima schermata;
// le vetrine e «Altri giochi» mostrano solo i giochi in vista; la pagina di tutti i giochi li mette prima, poi «🔜 Altri giochi in arrivo».
var LANCIO = false;
// i giochi SENZA pagina oltre ai nascosti: Lanterne è di Mario (non si tocca); Palla a Pendolo e Taboo stanno per essere nascosti
// arena: gioco nuovo (dic 2026), la sua pagina non è ancora scritta: quando ci sarà il testo, via da qui e un posto in PAGINE
var NO_PAGINA = { lanterne: 1, pendolo: 1, taboo: 1, arena: 1 };
// 🕓 le pagine IN ATTESA: si preparano in sito-in-attesa/ (la costruzione NON la copia), fuori dalla mappa, dagli elenchi e dai link.
// Per pubblicarne una: via da qui, rifai le pagine e la costruzione. Mini Asta, Ruota e Prezzo hanno aspettato i nomi nuovi
// fino al 27 nov 2026 (il proprietario li ha scelti: ora sono accese).
var IN_ATTESA = { arena: 1 };   // 🏟️ L'Arena (3 dic 2026): pubblicata per provarla, il nome non è ancora deciso
// 🏷️ i nomi nuovi dei giochi (scelti dal proprietario il 27 nov 2026): li mette nell'app la chat dei nomi (ramo nomi-nuovi); qui valgono
// già, così le pagine escono coi nomi giusti anche se le schede dicono ancora quelli di prima. Quando le schede li hanno, si può togliere.
var NOMI = {
  scarabocchio: "Disegna e Indovina", impostore: "L'Infiltrato", pecoranera: "Tutti d'Accordo", ordine: "Parole in Codice",
  drop4: "Quattro in Fila", calciobiliardo: "Calcio a Dischi", dadoveviene: "Indovina il Paese", sipero: "Una Vita Perfetta… Quasi",
  horto: "Al Galoppo!", ruota: "La Ruota Fortunata", prezzo: "Indovina il Prezzo", astafanta: "Mini Asta del Fanta", hockey: "Air Hockey"
};
// l'ordine delle pagine (i più forti prima) e l'indirizzo di ognuna: revelhouse.it/giochi/<indirizzo>/ (NON cambiarli: Google li ricorda)
var PAGINE = [
  ["astafanta", "mini-asta"], ["pecoranera", "tutti-d-accordo"], ["impostore", "infiltrato"], ["timeline", "linea-del-tempo"],
  ["ordine", "parole-in-codice"], ["scarabocchio", "disegna-e-indovina"], ["lunghezza", "stessa-lunghezza-d-onda"], ["balla", "balla-colossale"],
  ["memata", "memata"], ["sipero", "una-vita-perfetta"], ["chidinoi", "chi-di-noi"], ["nomicose", "nomi-cose-citta"], ["unaparola", "una-parola-sola"],
  ["patata", "patata-bollente"], ["dadoveviene", "indovina-il-paese"], ["quiz", "quiz"], ["stima", "indovina-il-numero"], ["muro", "il-muro"], ["prezzo", "prezzo"], ["ruota", "ruota"],
  ["asta", "asta"], ["scalinata", "scalinata"], ["horto", "al-galoppo"], ["pallamatta", "palla-matta"], ["calciobiliardo", "calcio-a-dischi"], ["biliardo", "biliardo"],
  ["scopa", "scopa"], ["scopa2v2", "scopa-a-coppie"], ["scopone", "scopone"], ["blackjack", "blackjack"], ["poker", "poker"],
  ["tris", "tris"], ["trisgigante", "tris-gigante"], ["drop4", "quattro-in-fila"], ["hockey", "air-hockey"]
];
// quanti giocatori, scritto a mano dove il conto delle schede direbbe una cosa strana (i giochi a due, le coppie)
var GIOCATORI = {
  tris: "In due, o contro il Bot", trisgigante: "In due, o contro il Bot", drop4: "In due, o contro il Bot", hockey: "In due, o contro il Bot",
  calciobiliardo: "Da 2 a 4, anche coi Bot", biliardo: "In due, o contro il Bot", scopa: "In 2 o in 3, anche contro il Bot", scopa2v2: "In 4 a coppie: i posti vuoti li fanno i Bot",
  scopone: "In 4 a coppie: i posti vuoti li fanno i Bot", poker: "Da 2 a 10, anche contro i Bot"
};

// ---- i testi ----
var TESTI = {};
fs.readdirSync(__dirname).filter(function (f) { return /^testi-.*\.js$/.test(f); }).forEach(function (f) {
  var t = require("./" + f); for (var k in t) { if (TESTI[k]) throw new Error("Il gioco " + k + " ha due testi (" + f + ")"); TESTI[k] = t[k]; }
});

// ---- i giochi, dalle schede (js/elenco-giochi.js) e da js/core.js ----
var SCHEDE = {};
leggi("js/elenco-giochi.js").replace(/^\s*scheda\("([a-z0-9]+)", "[a-z0-9-]+", (\{.*\})\);\s*$/gm, function (_, id, j) { SCHEDE[id] = JSON.parse(j); });
var core = leggi("js/core.js");
function oggetto(nome) { var m = new RegExp("var " + nome + " = (\\{[^}]*\\})").exec(core); if (!m) throw new Error("Non trovo " + nome + " in js/core.js"); return Function("return " + m[1])(); }
var NASCOSTI = oggetto("GIOCHI_NASCOSTI"), ONLINE = oggetto("GIOCHI_ONLINE"), CAT = oggetto("CAT_GIOCO");
var visibili = Object.keys(SCHEDE).filter(function (id) { return !NASCOSTI[id] && !NO_PAGINA[id]; });
var giochi = PAGINE.filter(function (p) { return visibili.indexOf(p[0]) >= 0; }).map(function (p) {
  var id = p[0], s = SCHEDE[id], t = TESTI[id];
  if (!t) throw new Error("Manca il testo della pagina di " + id + " (testi-*.js)");
  var modi = (s.modi || []).filter(function (m) { return !m.soloPer; });
  var online = !!ONLINE[id], telefono = modi.some(function (m) { return m.amici; }), bot = modi.some(function (m) { return /^bot/.test(m.modo); }) || id === "ordine";
  var min = Math.min.apply(null, [s.giocatoriMin].concat(modi.map(function (m) { return m.min || s.giocatoriMin; })));
  var max = Math.max(s.giocatoriMax || 1, online ? s.postiOnline || 0 : 0);
  if (id === "horto" || id === "scalinata") min = 1;
  var foto = fs.existsSync(path.join(R, "carte/giochi/" + id + ".jpg")) ? "/carte/giochi/" + id + ".jpg" : null;
  return { id: id, url: "/giochi/" + p[1] + "/", s: s, t: t, nome: NOMI[id] || s.nome, icona: s.icona, cat: CAT[id] || "festa", online: online, telefono: telefono, bot: bot,
    soloOnline: !!s.soloOnline, min: min, max: max, gioc: GIOCATORI[id] || (min === max ? "In " + min : "Da " + min + " a " + max) + " giocatori", foto: foto };
});
// 🎮 (7 dic 2026) «più di N giochi»: N si calcola dai giochi visibili nell app (le schede meno i nascosti), MAI scritto a mano:
// le decine sotto il conto (37 → 30, 40 → 30: «più di» dev essere sempre vero). {N} nei testi diventa questo numero.
var QUANTI = Object.keys(SCHEDE).filter(function (id) { return !NASCOSTI[id]; }).length, PIU_DI = Math.floor((QUANTI - 1) / 10) * 10;
function conN(s) { return LANCIO ? conK(s) : String(s).split("{N}").join(PIU_DI); }
var FRASE_N = "🎮 Su Revel House ci sono più di " + PIU_DI + " giochi da fare con gli amici";
// 🚀 da acceso: i giochi in vista e il loro numero, dalla lista dell'app
var IN_VISTA = (function () { var m = /var LANCIO_GIOCHI = (\[[^\]]*\])/.exec(core); if (!m) throw new Error("Non trovo LANCIO_GIOCHI in js/core.js"); return Function("return " + m[1])(); })()
  .filter(function (id) { return !NASCOSTI[id]; });
var K = IN_VISTA.length, FRASE_K = K + " giochi pronti e tanti in arrivo";
if (LANCIO) FRASE_N = "🎮 Su Revel House ci sono " + FRASE_K;
// la frase col numero: si toglie il pezzo che dice «più di N» (dall'ultima virgola o dai due punti, o tutta la frase) e la frase nuova va dopo
function conK(s) {
  s = String(s); var i = s.indexOf("{N}"); if (i < 0) return s;
  var fine = s.indexOf(".", i); if (fine < 0) fine = s.length; else fine++;
  var ini = Math.max(s.lastIndexOf(". ", i) + 2, s.lastIndexOf("! ", i) + 2, s.lastIndexOf("? ", i) + 2, 0);
  var pezzo = Math.max(s.lastIndexOf(", ", i), s.lastIndexOf(": ", i));
  var prima = pezzo >= ini ? s.slice(0, pezzo) + ". " : s.slice(0, ini);
  return (prima + FRASE_K + "." + (fine < s.length ? " " + s.slice(fine).trim() : "")).replace(/\s+$/, "");
}
// i giochi vicini: gli stessi della riga «Prova anche» a fine partita (PROVA_ANCHE in js/cuore/consigliati.js)
var VICINI = (function () {
  var c = leggi("js/cuore/consigliati.js"), a = c.indexOf("var PROVA_ANCHE = {"), b = c.indexOf("};", a);
  if (a < 0 || b < 0) throw new Error("Non trovo PROVA_ANCHE in js/cuore/consigliati.js");
  return Function("return " + c.slice(a + "var PROVA_ANCHE = ".length, b + 1))();
})();
giochi.forEach(function (g) { g.t.descr = conN(g.t.descr); });
if (LANCIO) { T.tutti.descr = T.lancio.tutti.split("{K}").join(K); T.ingresso.descr = T.lancio.ingresso.split("{K}").join(K); }
T.tutti.descr = conN(T.tutti.descr); T.ingresso.descr = conN(T.ingresso.descr);
var pubblici = giochi.filter(function (g) { return !IN_ATTESA[g.id]; });   // quelli che vanno online (gli altri: sito-in-attesa/)
// 🚀 quelli da mostrare nelle vetrine (da acceso solo i giochi in vista, nell'ordine dell'app) e quelli in arrivo
function inArrivo(g) { return LANCIO && IN_VISTA.indexOf(g.id) < 0; }
var vetrinabili = LANCIO ? IN_VISTA.map(function (id) { return pubblici.filter(function (g) { return g.id === id; })[0]; }).filter(Boolean) : pubblici;
visibili.forEach(function (id) { if (!giochi.some(function (g) { return g.id === id; })) throw new Error("Il gioco " + id + " è visibile ma non ha il suo posto in PAGINE (fai-pagine.js)"); });

// ---- aiuti per l'HTML ----
function h(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function ld(o) { return '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, "\\u003c") + "</script>"; }
var OGGI = new Date().toISOString().slice(0, 10);
var MARCHIO = '<a class="pg-marchio" href="/"><img src="/app/icona.svg" alt="" width="36" height="36"><span>Revel <b>House</b></span></a>';
function testa(o) {   // o: { titolo, descr, url, foto, extra }
  return '<!DOCTYPE html>\n<html lang="it">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + h(o.titolo) + "</title>\n" +
    '<meta name="description" content="' + h(o.descr) + '">\n<meta name="theme-color" content="#0d1020">\n' +
    '<link rel="canonical" href="' + SITO + o.url + '">\n' +
    '<link rel="icon" type="image/svg+xml" href="/app/icona-piccola.svg">\n<link rel="icon" type="image/png" sizes="32x32" href="/app/icona-32.png">\n<link rel="apple-touch-icon" href="/app/icona-piena-180.png">\n' +
    '<meta property="og:type" content="website">\n<meta property="og:site_name" content="Revel House">\n<meta property="og:locale" content="it_IT">\n' +
    '<meta property="og:title" content="' + h(o.ogTitolo || o.titolo) + '">\n<meta property="og:description" content="' + h(o.descr) + '">\n' +
    '<meta property="og:url" content="' + SITO + o.url + '">\n<meta property="og:image" content="' + SITO + (o.foto || "/app/anteprima.png") + '">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<link rel="preload" href="/pagine/sg-testo.woff2" as="font" type="font/woff2" crossorigin>\n' +
    '<link rel="stylesheet" href="/pagine/pagine.css">\n<link rel="stylesheet" href="/pagine/giochi.css">\n' +
    '<script src="/pagine/conta.js" async></script>\n' + (o.extra || "") + "</head>\n";
}
function piede(nota) {
  return '  <footer class="pg-piede">\n    <nav><a href="/">Gioca</a><a href="/giochi/">Tutti i giochi</a><a href="/privacy.html">Privacy</a><a href="/regole.html">Regole d\'uso</a><a href="/crediti.html">Crediti</a></nav>\n' +
    (nota ? '    <p class="gc-marchi">' + h(nota) + "</p>\n" : "") + '    <p class="gc-marchi">' + h(T.marchiTutti) + "</p>\n  </footer>\n";
}
function scheda(g, piccola) {   // la tessera di un gioco (come in home: foto, nome, categoria, giocatori)
  var cat = T.categorie.filter(function (c) { return c.id === g.cat; })[0];
  return '<a class="gc-tessera" href="' + g.url + '">' +
    (g.foto ? '<img src="' + g.foto + '" alt="" width="800" height="500" loading="lazy" decoding="async">' : '<span class="gc-senza" aria-hidden="true">' + h(g.icona) + "</span>") +
    "<b>" + h(g.nome) + "</b><small>" + (piccola === false ? "" : h(cat ? cat.nome.replace(/^\S+\s/, "") : "") + " · ") + h(g.gioc.replace(/ giocatori$/, "")) + "</small></a>";
}
function sezioni(l) {
  return l.map(function (s) {
    return '  <section>\n    <h2>' + h(s.t) + "</h2>\n" + (s.p || []).map(function (p) { return "    <p>" + h(p) + "</p>\n"; }).join("") +
      (s.li && s.li.length ? "    <ul>\n" + s.li.map(function (x) { return "      <li>" + h(x) + "</li>\n"; }).join("") + "    </ul>\n" : "") +
      // vedi: [[indirizzo, nome, frase]] = i link ad altre pagine (7 dic 2026, le tre Scope si linkano tra loro)
      (s.vedi && s.vedi.length ? "    <ul>\n" + s.vedi.map(function (v) { return '      <li><a href="' + v[0] + '">' + h(v[1]) + "</a>: " + h(v[2]) + "</li>\n"; }).join("") + "    </ul>\n" : "") + "  </section>\n";
  }).join("");
}
function fatti(g) {
  var l = ["👥 " + g.gioc];
  if (g.online) l.push("📶 Online, ognuno dal suo telefono");
  if (g.telefono) l.push("📱 Anche con un telefono solo");
  if (g.bot && g.id !== "ordine") l.push("🤖 Anche contro i Bot");
  l.push("🎁 Gratis, senza pubblicità");
  return '  <ul class="gc-fatti">' + l.map(function (x) { return "<li>" + h(x) + "</li>"; }).join("") + "</ul>\n";
}
// (7 dic 2026) &da=g: l'app sa che si arriva da una pagina per Google e in «Come giocate?» mette «🎮 Tutti i giochi»
function gioca(g, testo) { if (inArrivo(g)) return '<a class="gc-gioca" href="/">▶ Apri Revel House</a>'; return '<a class="gc-gioca" href="/#gioco=' + g.id + '&amp;da=g">' + h(testo || "▶ Gioca ora") + "</a>"; }
// ▶ (7 dic 2026) «Gioca subito contro il Bot»: il link porta il modo (&modo=bot), l'app salta «Come giocate?» e parte con le regole
// di sempre (chi apre per la prima volta passa prima dall'ingresso). Solo i giochi col modo Bot (mai Parole in Codice: il suo è «Prova da solo»)
function modoBot(g) { return g.id === "ordine" ? null : (g.s.modi || []).filter(function (m) { return !m.soloPer && !m.amici && /^bot/.test(m.modo); })[0] || null; }
function giocaBot(g) {
  var m = modoBot(g); if (!m || inArrivo(g)) return "";
  return '<a class="gc-gioca gc-bot" href="/#gioco=' + g.id + "&amp;modo=" + m.modo + '&amp;da=g">▶ Gioca subito ' + (/i Bot/.test(m.nome) ? "contro i Bot" : "contro il Bot") + "</a>";
}
// 🎮 (7 dic 2026) la striscia sotto «Gioca ora»: «più di N giochi» e le copertine che scorrono (prima i vicini, poi i più amati), poi «Vedi tutti ›»
function vetrina(g) {
  var l = [], dentro = {}; dentro[g.id] = 1;
  function metti(x) { if (x && !dentro[x.id] && l.length < 9) { l.push(x); dentro[x.id] = 1; } }
  (VICINI[g.id] || []).forEach(function (id) { metti(vetrinabili.filter(function (x) { return x.id === id; })[0]); });
  vetrinabili.filter(function (x) { return x.cat === g.cat; }).slice(0, 3).forEach(metti);
  vetrinabili.forEach(metti);
  return '  <section class="gc-vetrina" aria-label="Altri giochi di Revel House">\n    <p class="gc-vetrina-tit">' + h(FRASE_N) + "</p>\n" +
    '    <div class="gc-scorri">' + l.map(function (x) { return scheda(x, false); }).join("") + '<a class="gc-scorri-tutti" href="/giochi/">Vedi tutti ›</a></div>\n  </section>\n';
}

// 🚀 «🔜 Arriva presto: intanto prova…» con 4 giochi in vista (prima quelli vicini) (solo da acceso, sui giochi in arrivo)
// il primo gioco proposto, dove è deciso (17 dic 2026: nella pagina de L'Asta la Mini Asta del Fanta)
var PRIMA_ARRIVO = { asta: "astafanta" };
function avvisoArrivo(g) {
  if (!inArrivo(g)) return "";
  var l = [], dentro = {};
  function metti(x) { if (x && !dentro[x.id] && l.length < 4) { l.push(x); dentro[x.id] = 1; } }
  [PRIMA_ARRIVO[g.id]].concat(VICINI[g.id] || []).forEach(function (id) { metti(vetrinabili.filter(function (x) { return x.id === id; })[0]); });
  vetrinabili.filter(function (x) { return x.cat === g.cat; }).forEach(metti); vetrinabili.forEach(metti);
  return '  <section class="gc-arrivo" aria-label="In arrivo">\n    <p class="gc-arrivo-tit">🔜 ' + h(g.nome) + " arriva presto: intanto prova…</p>\n" +
    '    <div class="gc-griglia">' + l.map(function (x) { return scheda(x); }).join("") + "</div>\n  </section>\n";
}

// ---- la pagina di ogni gioco ----
["sito/giochi", "sito-in-attesa"].forEach(function (d) { fs.rmSync(path.join(R, d), { recursive: true, force: true }); });   // (via le pagine vecchie)
giochi.forEach(function (g, i) {
  var t = g.t, url = SITO + g.url;
  var altri = vetrinabili.filter(function (x) { return x !== g && x.cat === g.cat; }).concat(vetrinabili.filter(function (x) { return x !== g && x.cat !== g.cat; })).slice(0, 6);
  var dati = [
    { "@context": "https://schema.org", "@type": "Game", name: g.nome, description: t.descr, url: url, inLanguage: "it",
      image: SITO + (g.foto || "/app/anteprima.png"), numberOfPlayers: { "@type": "QuantitativeValue", minValue: g.min, maxValue: g.max },
      isAccessibleForFree: true, publisher: { "@type": "Organization", name: "Revel House", url: SITO + "/" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Revel House", item: SITO + "/" },
      { "@type": "ListItem", position: 2, name: "Giochi", item: SITO + "/giochi/" },
      { "@type": "ListItem", position: 3, name: g.nome, item: url }] }
  ];
  var html = testa({ titolo: t.titolo + " · Revel House", ogTitolo: g.nome + " · Revel House", descr: t.descr, url: g.url, foto: g.foto, extra: ld(dati) + "\n" }) +
    '<body>\n<main class="pg gc">\n  <header class="pg-testa">\n    ' + MARCHIO + '\n    <a class="pg-torna" href="' + (inArrivo(g) ? "/" : "/#gioco=" + g.id + "&amp;da=g") + '">▶ Gioca</a>\n  </header>\n' +
    '  <nav class="gc-briciole" aria-label="Dove sei"><a href="/">Revel House</a> › <a href="/giochi/">Giochi</a> › <span>' + h(g.nome) + "</span></nav>\n" +
    "  <h1>" + h(t.h1) + "</h1>\n" + avvisoArrivo(g) +
    (g.foto ? '  <figure class="gc-foto"><img src="' + g.foto + '" alt="' + h(g.nome) + ': la copertina del gioco" width="800" height="500" fetchpriority="high"></figure>\n'
            : '  <figure class="gc-foto gc-foto-senza"><span aria-hidden="true">' + h(g.icona) + "</span></figure>\n") +
    (modoBot(g) ? '  <div class="gc-due">' + gioca(g) + giocaBot(g) + "</div>\n" : "  " + gioca(g) + "\n") + '  <p class="gc-sotto"><span class="gc-tel">Si apre subito sul telefono: niente da scaricare.</span><span class="gc-pc">Si gioca dal browser, anche dal computer: gli amici entrano dal loro telefono.</span></p>\n' +
    vetrina(g) +
    fatti(g) +
    '  <p class="pg-intro">' + h(t.intro) + "</p>\n" +
    sezioni(t.sezioni) +
    "  " + gioca(g, "▶ Comincia una partita") + "\n" +
    '  <section class="gc-altri">\n    <h2>Altri giochi da fare con gli amici</h2>\n    <div class="gc-griglia">' + altri.map(function (x) { return scheda(x); }).join("") + "</div>\n" +
    '    <p class="gc-tutti"><a href="/giochi/">Tutti i giochi ›</a></p>\n  </section>\n' +
    piede(T.marchi[g.id]) + "</main>\n</body>\n</html>\n";
  scrivi((IN_ATTESA[g.id] ? "sito-in-attesa" : "sito") + g.url + "index.html", html);
});

// ---- la pagina di tutti i giochi ----
(function () {
  var t = T.tutti, url = "/giochi/";
  var dati = { "@context": "https://schema.org", "@type": "ItemList", name: t.h1, itemListElement: pubblici.map(function (g, i) { return { "@type": "ListItem", position: i + 1, name: g.nome, url: SITO + g.url }; }) };
  var gruppi = T.categorie.map(function (c) {
    var l = vetrinabili.filter(function (g) { return g.cat === c.id; }); if (!l.length) return "";
    return '  <section class="gc-cat">\n    <h2>' + h(c.nome) + '</h2>\n    <p class="tenue">' + h(c.sotto) + '</p>\n    <div class="gc-griglia">' + l.map(function (g) { return scheda(g, false); }).join("") + "</div>\n  </section>\n";
  }).join("");
  var arrivo = pubblici.filter(inArrivo);
  if (arrivo.length) gruppi += '  <section class="gc-cat">\n    <h2>🔜 Altri giochi in arrivo</h2>\n    <p class="tenue">Li stiamo rifinendo: arrivano presto</p>\n    <div class="gc-griglia">' + arrivo.map(function (g) { return scheda(g, false); }).join("") + "</div>\n  </section>\n";
  var html = testa({ titolo: t.titolo + " · Revel House", descr: t.descr, url: url, extra: ld(dati) + "\n" }) +
    '<body>\n<main class="pg gc">\n  <header class="pg-testa">\n    ' + MARCHIO + '\n    <a class="pg-torna" href="/">▶ Gioca</a>\n  </header>\n' +
    "  <h1>" + h(t.h1) + '</h1>\n  <p class="pg-intro">' + h(t.intro) + '</p>\n  <p class="gc-vetrina-tit">' + h(FRASE_N) + "</p>\n  " + '<a class="gc-gioca" href="/">▶ Apri Revel House</a>\n' +
    gruppi + sezioni(t.sezioni) + piede() + "</main>\n</body>\n</html>\n";
  scrivi("sito/giochi/index.html", html);
})();

// ---- il testo della pagina d'ingresso (dentro dist/index.html, dopo <div id="app">): l'app lo nasconde subito ----
(function () {
  var I = T.ingresso;
  var dati = [
    { "@context": "https://schema.org", "@type": "WebSite", name: "Revel House", alternateName: ["Revel House giochi", "SPeeD GAME"], url: SITO + "/", inLanguage: "it", description: I.descr },
    { "@context": "https://schema.org", "@type": "Organization", name: "Revel House", url: SITO + "/", logo: SITO + "/app/icona-512.png", email: "revelhouse.app@gmail.com" },
    { "@context": "https://schema.org", "@type": "ItemList", name: "I giochi di Revel House", itemListElement: pubblici.map(function (g, i) { return { "@type": "ListItem", position: i + 1, name: g.nome, url: SITO + g.url }; }) }
  ];
  var s = "<!-- 🔎 Il testo per Google (fatto da .agents/skills/pagine-google/fai-pagine.js: non toccarlo a mano).\n" +
    "     Chi apre l'app non lo vede mai: la riga qui sotto lo nasconde prima che arrivi. Si legge solo senza JavaScript. -->\n" +
    '<script>document.documentElement.classList.add("sg-js")</script>\n' +
    "<style>.sg-js #sito{display:none!important}#sito{max-width:720px;margin:0 auto;padding:24px 16px 40px;color:#f4f5fb;background:#0d1020;font:16px/1.55 system-ui,sans-serif}#sito a{color:#ff6d97}#sito h1{font-size:1.7rem;line-height:1.2}#sito li{margin:0 0 8px}</style>\n" +
    '<div id="sito">\n  <h1>' + h(I.h1) + "</h1>\n  <p>" + h(FRASE_N) + "</p>\n" + I.p.map(function (p) { return "  <p>" + h(p) + "</p>\n"; }).join("") +
    "  <h2>I giochi</h2>\n  <ul>\n" + vetrinabili.concat(pubblici.filter(inArrivo)).map(function (g) { return '    <li><a href="' + g.url + '">' + h(g.nome) + "</a>" + (inArrivo(g) ? " (in arrivo)" : "") + " · " + h(g.t.intro.split(/(?<=[.!?])\s/)[0]) + "</li>\n"; }).join("") +
    '  </ul>\n  <p><a href="/giochi/">Tutti i giochi</a> · <a href="/privacy.html">Privacy</a> · <a href="/regole.html">Regole d\'uso</a> · <a href="/crediti.html">Crediti</a></p>\n</div>\n' +
    ld(dati) + "\n";
  scrivi("app/ingresso.html", s);
  // titolo, descrizione e indirizzo giusto nelle due teste (app/testa.html e index.html)
  ["app/testa.html", "index.html"].forEach(function (f) {
    var x = leggi(f), y = x.replace(/<title>[^<]*<\/title>/, "<title>" + h(I.titolo) + "</title>")
      .replace(/(<meta name="description" content=")[^"]*(">)/, "$1" + h(I.descr) + "$2");
    if (!/rel="canonical"/.test(y)) y = y.replace(/(\n([ \t]*)<meta name="application-name"[^\n]*)/, '\n$2<link rel="canonical" href="' + SITO + '/">$1');
    if (y !== x) scrivi(f, y);
  });
})();

// ---- la mappa del sito e robots.txt ----
(function () {
  var l = ["/", "/giochi/"].concat(pubblici.map(function (g) { return g.url; }), ["/privacy.html", "/regole.html", "/crediti.html"]);
  scrivi("sito/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    l.map(function (u) { return "  <url><loc>" + SITO + u + "</loc><lastmod>" + OGGI + "</lastmod></url>\n"; }).join("") + "</urlset>\n");
  scrivi("sito/robots.txt", "# Revel House: tutto si può leggere, tranne i pezzi di pagina che l'app usa per costruirsi\nUser-agent: *\nDisallow: /app/testa.html\nDisallow: /app/ingresso.html\n\nSitemap: " + SITO + "/sitemap.xml\n");
})();

console.log((LANCIO ? "🚀 LANCIO ACCESO: " + K + " giochi in vista. " : "") + "Fatte " + pubblici.length + " pagine dei giochi (più " + (giochi.length - pubblici.length) + " in attesa in sito-in-attesa/), la pagina di tutti i giochi, sitemap.xml (" + (pubblici.length + 5) + " indirizzi), robots.txt e app/ingresso.html");
