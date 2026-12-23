/* =========================================================
   PAROLA D'ORDINE — il gioco delle spie a parole, ognuno dal suo telefono.
   2 o 3 squadre (o in 2-3 contro il Bot), 25 parole sul tabellone. Il capo di ogni squadra vede di chi è ogni parola
   (e qual è la parola NERA) e dà un indizio (una parola, o un nome fino a 3 parole) più un numero (anche 0 o ∞); mentre lo
   scrive può segnare di nascosto le sue parole a cui pensa (il numero si mette da solo).
   La squadra segna le parole (un tocco mette il segno, sulla casella compare la faccina di chi l'ha segnata; un altro tocco
   lo toglie) e le gira col tasto «👆 Gira MARE» (la parola segnata da me più di recente), come su codenames.game.
   Vince la squadra che gira per prima tutte le sue parole; chi gira la parola nera perde
   (a 3 squadre esce, e le altre due continuano).
   Online l'host tiene la partita: la "chiave" (di chi è ogni parola) va SOLO ai capi.
   Chi esce e rientra torna nella sua squadra; chi arriva a metà entra nella squadra più piccola e gioca subito.
   Il capo che tocca «Esci» apposta: i compagni ne scelgono subito un altro (👑 Faccio io il capo); se torna guarda il resto della
   partita (ha visto la mappa). L'host che esce sceglie «👑 Lascia la partita a Giulia» (il vice la porta avanti) o «🏁 Chiudi per
   tutti». A 3 squadre, dopo la prima parola nera una parola di nessuno diventa la nuova nera.
   Le parole stanno in data/ordine-parole.js (window.SG_ORDINE_PAROLE).
   Partito dal modello .agents/skills/nuovo-gioco/modello-gioco-online.js
   ========================================================= */
(function () {
  "use strict";

  var ID = "ordine";
  var MIN = 4, MAX = 12;
  var BOT_ID = "botsq";   // 🤖 il Bot dei Blu nella partita «contro il Bot»
  var SQ = [
    { nome: "Rossi", em: "🔴", col: "#e03131", chiaro: "#ffe3e3" },
    { nome: "Blu", em: "🔵", col: "#1c7ed6", chiaro: "#d0ebff" },
    { nome: "Verdi", em: "🟢", col: "#2f9e44", chiaro: "#d3f9d8" }
  ];
  // 😀 il gettone di chi gioca prende il colore della SUA squadra (20 nov 2026: prima ognuno aveva il suo colore e Giulia,
  // dei Blu, aveva il cerchio rosso). Solo per i gettoni: un avatar di prima resta com'è
  var GT_SQ = ["rosso", "blu", "verde"];
  function omSq(cfg, k) { return cfg && cfg.g === 1 && GT_SQ[k] ? Object.assign({}, cfg, { k: GT_SQ[k] }) : cfg; }
  // quante parole per squadra: chi comincia ne ha una in più
  // (25 = il classico 5x5; 20 = 5x4: caselle più grandi e partite più corte)
  var DIVISIONE = {
    25: { 2: { sq: [9, 8], neutre: 7 }, 3: { sq: [7, 6, 6], neutre: 5 } },
    20: { 2: { sq: [8, 7], neutre: 4 }, 3: { sq: [6, 5, 5], neutre: 3 } }
  };
  // quante parole del gruppo finiscono in un tabellone: 5, 10, metà o tutte (il resto dal mazzo)
  function quanteDa(x) { return x === "meta" || x === "tutte" ? x : +x === 10 ? 10 : 5; }
  function nomeQuante(q) { return q === "meta" ? "metà tabellone" : q === "tutte" ? "tutte" : q + " per tabellone"; }
  function quanteN(q, tot) { return q === "meta" ? Math.floor(tot / 2) : q === "tutte" ? tot : Math.min(tot, q); }
  var MAX_AMICO = 30;   // le parole che ogni amico porta da casa (dal suo profilo) quando entra
  function ritmoDa(x) { return x === "veloce" ? "veloce" : "show"; }
  function tempoIndDa(x) { x = +x; return x === 60 || x === 120 ? x : 0; }   // ⏳ secondi per indovinare (0 = senza tempo)
  function testoSec(s) { return s === 120 ? "2 minuti" : s === 60 ? "1 minuto" : s + " secondi"; }
  // gli indizi dei bot della prova da solo (a caso: servono solo a far vedere come va il gioco)
  var PAROLE_BOT = ("CALDO FREDDO GRANDE PICCOLO VELOCE LENTO ANTICO MODERNO DOLCE AMARO GIALLO VERDE AZZURRO BIANCO MORBIDO DURO " +
    "RUMOROSO LUMINOSO BAGNATO SECCO PERICOLOSO ITALIANO ESTIVO MAGICO PICCANTE ROTONDO ALTO PESANTE LEGGERO FAMOSO").split(" ");
  var RISERVA = ("RETE PIANTA CARTA LINGUA SPINA BANCO CAMPO CHIAVE PESCA POSTA TAVOLA BOTTONE STELLA PONTE CORONA " +
    "SOLE LUNA MARE NAVE TRENO AEREO RUOTA PALLA CANE GATTO LEONE TOPO RAGNO PIPISTRELLO ORSO BALENA " +
    "PIZZA PANE LATTE MELA LIMONE TORTA GELATO CAFFÈ VINO SALE ROMA NAPOLI VENEZIA EGITTO MARTE " +
    "MEDICO CUOCO PIRATA FANTASMA DRAGO ROBOT CAVALIERE RE REGINA PRINCIPE CASTELLO TORRE PIRAMIDE " +
    "SCUOLA OSPEDALE BANCA CINEMA TEATRO STADIO PORTA FINESTRA LETTO SPECCHIO OROLOGIO TELEFONO " +
    "COMPUTER LIBRO PENNA MATITA COLLA FORBICI ANELLO SCARPA CAPPELLO GUANTO OMBRELLO NEVE FUOCO " +
    "VENTO TUONO ISOLA MONTAGNA FIUME DESERTO BOSCO RADICE FOGLIA FIORE ROSA ERBA SEME OSSO CUORE " +
    "MANO OCCHIO DENTE NASO TESTA PIEDE BRACCIO SPADA ARCO FRECCIA SCUDO BOMBA MINA RAZZO MOTORE").split(" ");

  // i mazzi (data/ordine-parole.js): il Classico (window.SG_ORDINE_PAROLE) e il 🌶️ Serata (window.SG_ORDINE_MAZZI.serata),
  // spento di partenza. I mazzi a tema (Film e TV, Sport, Serie A e Fanta, Napoli, Anni 80-90) li ha tolti il proprietario il
  // 21 ott 2026: un mazzo che non c'è più (regole salvate, Sala, partita ripresa) torna da solo al Classico (mazzoDa)
  var MAZZI = [["classico", "Classico"], ["serata", "🌶️ Serata"]];
  function mazzoDa(x) { for (var i = 0; i < MAZZI.length; i++) if (MAZZI[i][0] === x) return x; return "classico"; }
  function nomeMazzo(id) { id = mazzoDa(id); for (var i = 0; i < MAZZI.length; i++) if (MAZZI[i][0] === id) return MAZZI[i][1]; return "Classico"; }
  function tempoDa(x) { x = +x; return x === 60 || x === 90 || x === 120 ? x : 0; }   // ⏳ secondi per l'indizio (0 = senza tempo)
  function mmss(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  // il numero dell'indizio: 1-9, «∞» (n = 0: tentativi liberi) e dal 22 ott 2026 lo «0» vero della regola ufficiale (n = 0 con
  // z = 1: «nessuna nostra parola c'entra», tentativi liberi come con ∞). Lo «0» viaggia come n = 0 più z: un telefono col gioco
  // di prima lo prende per un ∞ (stessi tentativi), e le partite ricordate prima di oggi restano uguali
  function numTx(n, z) { return n === 0 ? (z ? "0" : "∞") : String(n); }
  function forza(n, z) { return n === 0 ? (z ? 0 : 99) : n; }   // (🎲 «Il temerario»: ∞ è il più audace, 0 il meno)
  var PARTITE_SALVATE = {};
  function salvaProgressiOrdine(idPartita, giocatoreId, progressi, players, spettatore) {
    try {
      if (spettatore || !progressi || !giocatoreId || !window.SGNube || !SGNube.disponibile || !SGNube.disponibile() || !SGNube.profilo || !SGNube.salvaProgressi) return;
      var profilo = SGNube.profilo(), nome = String((profilo && profilo.nome) || "").trim();
      var player = (players || []).filter(function (p) { return p.id === giocatoreId; })[0];
      if (!player || !nome || nome.toLowerCase() !== String(player.nome || "").trim().toLowerCase()) return;
      var idProfilo = String((profilo && profilo.uid) || nome).trim().toLowerCase();
      var chiave = "ordine|" + idPartita + "|" + idProfilo;
      if (PARTITE_SALVATE[chiave]) return;
      try { if (window.localStorage && localStorage.getItem("sg-progressi-" + chiave)) { PARTITE_SALVATE[chiave] = 1; return; } } catch (e) {}
      var x = progressi[giocatoreId] || {}, incrs = [];
      ["partite", "partiteOnline", "vittorie", "vittorieCapo", "indizi", "paroleGiuste", "paroleOro"].forEach(function (k) {
        if (+x[k] > 0) incrs.push([k, +x[k]]);
      });
      if (!incrs.length) return;
      PARTITE_SALVATE[chiave] = 1;
      try { if (window.localStorage) localStorage.setItem("sg-progressi-" + chiave, "1"); } catch (e) {}
      SGNube.salvaProgressi(null, ID, incrs, [], []);
    } catch (e) {}
  }
  // 🔁 niente parole ripetute: il telefono di chi tiene la partita ricorda le parole uscite negli ultimi 30 giorni (fino al
  // 21 ott 2026 erano 24 ore) e le rimette solo quando il mazzo è quasi finito (meno di un tabellone di parole mai uscite:
  // quel mazzo ricomincia da capo). Così chi gioca ogni settimana vede tutto il mazzo prima di ritrovare una parola
  var USCITE = "sg-ordine-uscite", MEMORIA = 30 * 24 * 3600 * 1000;
  function leggiUscite() {
    var u = {}; try { u = JSON.parse(localStorage.getItem(USCITE) || "{}") || {}; } catch (e) { u = {}; }
    var ora = Date.now(); Object.keys(u).forEach(function (k) { if (!(ora - u[k] < MEMORIA)) delete u[k]; });
    return u;
  }
  function salvaUscite(u) {
    try {
      var k = Object.keys(u);
      if (k.length > 2000) k.sort(function (a, b) { return u[a] - u[b]; }).slice(0, k.length - 2000).forEach(function (x) { delete u[x]; });
      localStorage.setItem(USCITE, JSON.stringify(u));
    } catch (e) {}
  }
  // 👥 (8 dic 2026, il proprietario: cambiando chi ospita tornavano le stesse domande) la memoria delle uscite la scriveva solo chi
  //   tiene la partita: ora ognuno segna quello che vede (anche da ospite), entrando manda le sue ultime VISTE_AMICI (solo le
  //   impronte, poche lettere) e chi tiene la partita pesca prima quello che non ha visto nessuno, poi quello visto solo dagli amici.
  //   L'ospite segna le 25 parole del tabellone che vede.
  var VISTE_AMICI = 600, AMICI = {}, ULTIMA_VISTA = null;
  function impronta(s) { s = String(s); var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function vistePerJoin() { var u = leggiUscite(); return Object.keys(u).sort(function (a, b) { return u[b] - u[a]; }).slice(0, VISTE_AMICI).map(impronta); }
  function prendiViste(m) { if (m && Array.isArray(m.viste)) m.viste.slice(0, VISTE_AMICI).forEach(function (h) { if (typeof h === "string" && h.length <= 8) AMICI[h] = 1; }); }
  function segnaTabellone(tab) {
    if (!Array.isArray(tab) || !tab.length) return;
    var k = tab.map(function (c) { return c && c.w; }).join("|"); if (k === ULTIMA_VISTA) return; ULTIMA_VISTA = k;
    var u = leggiUscite(), ora = Date.now(); tab.forEach(function (c) { if (c && typeof c.w === "string") u[norm(c.w)] = ora; }); salvaUscite(u);
  }
  function primaLeNuove(lista, u, quante) {   // prima quelle mai uscite (a caso: prima quelle che non ha visto nessuno, poi quelle viste solo dagli amici), poi le altre
    var nuove = [], viste = [];
    lista.forEach(function (w) { (u[norm(w)] ? viste : nuove).push(w); });
    if (nuove.length < quante) { viste.forEach(function (w) { delete u[norm(w)]; }); return mescola(lista); }
    var mai = [], amici = [];
    nuove.forEach(function (w) { (AMICI[impronta(norm(w))] ? amici : mai).push(w); });
    return mescola(mai).concat(mescola(amici), mescola(viste));
  }
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function mescola(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  var ACC = { "À": "A", "Á": "A", "È": "E", "É": "E", "Ì": "I", "Í": "I", "Ò": "O", "Ó": "O", "Ù": "U", "Ú": "U" };
  function norm(w) { return String(w || "").toUpperCase().split("").map(function (c) { return ACC[c] || c; }).join("").replace(/[^A-Z]/g, ""); }
  // la radice: GATTO/GATTI, MANO/MANI, OCA/OCHE, OCCHIO/OCCHI, LAGO/LAGHI hanno la stessa
  function radice(w) {
    var n = norm(w); if (n.length < 3) return n;
    var r = n.replace(/[AEIOU]$/, "");
    if (r.length >= 4 && /I$/.test(r)) r = r.slice(0, -1);   // OCCHIO → OCCHI → OCCH
    return r.replace(/([CG])H$/, "$1");                        // OCHE → OCH → OC
  }
  function elenco() { var f = window.SG_ORDINE_PAROLE; return f && f.length >= 60 ? f : RISERVA; }
  function mazzo(id) { id = mazzoDa(id); var m = window.SG_ORDINE_MAZZI && window.SG_ORDINE_MAZZI[id]; return id !== "classico" && m && m.length >= 40 ? m : null; }
  // le parole «sorelle» (PIZZA e PIZZERIA, LETTO e LETTERA, BOSCO e FORESTA): window.SG_ORDINE_SORELLE (data/ordine-parole.js)
  // dice quali non devono MAI finire nello stesso tabellone. Si legge com'è scritta: coppie o gruppi (["PIZZA", "PIZZERIA"]),
  // righe ("PIZZA PIZZERIA", "BOSCO|FORESTA|SELVA") o { PIZZA: ["PIZZERIA"] }. Se non c'è, non cambia niente.
  // Restituisce parola (normalizzata) → i numeri dei suoi gruppi
  function sorelle() {
    var S = window.SG_ORDINE_SORELLE, m = {}, n = 0;
    function gruppo(l) {
      var g = []; [].concat(l || []).forEach(function (w) { w = norm(w); if (w && g.indexOf(w) < 0) g.push(w); });
      if (g.length < 2) return;
      n++; g.forEach(function (w) { (m[w] = m[w] || []).push(n); });
    }
    function pezzi(x) { var s = String(x || ""), l = s.split(/[,;|\/]+/); return l.length > 1 ? l : s.split(/\s+/); }
    try {
      if (Array.isArray(S)) S.forEach(function (x) { gruppo(Array.isArray(x) ? x : pezzi(x)); });
      else if (S && typeof S === "object") Object.keys(S).forEach(function (k) { gruppo([k].concat(S[k])); });
    } catch (e) {}
    return m;
  }
  // le parole del gruppo: lettere (anche accentate), apostrofo e al massimo uno spazio in mezzo ("ZIO GINO"); fino a 12 caratteri
  var MAX_LISTA = 150;
  function pulisciParola(w) {
    w = String(w || "").trim().replace(/\s+/g, " ").toUpperCase();
    if (!w || w.length > 12 || !/^[A-ZÀÈÉÌÒÙ']+( [A-ZÀÈÉÌÒÙ']+)?$/.test(w) || norm(w).length < 2) return "";
    return w;
  }
  // la lista salvata (array) o un testo scritto di fila: "Peppe, Ibiza, Kebab"
  function leggiGruppo(x) {
    var visti = {}, out = [];
    (Array.isArray(x) ? x : String(x || "").split(/[,;\n]+/)).forEach(function (w) {
      w = pulisciParola(w); if (!w || visti[norm(w)]) return;
      visti[norm(w)] = 1; out.push(w);
    });
    return out.slice(0, MAX_LISTA);
  }
  // ---------------- IL CONTROLLO DEGLI INDIZI (22 ott 2026, decisioni del proprietario) ----------------
  // NON VALE (blocco): la stessa parola, il plurale e il femminile (anche ATTRICE, PRINCIPESSA), una doppia cambiata (GATO/GATTO),
  // gli accenti strani (MÂRE), le forme della lista (UOMO/UOMINI, CANE/CAGNOLINO, NAPOLI/NAPOLETANO), una vocale in più
  // (MAREA/MARE) e le parole COMPOSTE
  // che finiscono con una del tabellone (ASTRONAVE/NAVE, GIRASOLE/SOLE, AUTOSTRADA/STRADA).
  // SOLO AVVISO (il capo tocca di nuovo Invia): la parola del tabellone o la sua radice all'inizio dell'indizio (CANE/CANESTRO,
  // MARE/MARESCIALLO, MARTE/MARTELLO, GATTO/GATTINO: il gioco non sa distinguere GATTINO da PULCINO con PULCE) e le coppie di
  // parole diverse quasi uguali (CASA/CASO, PORTA/PORTO, CASA/CASSA, PAPA/PAPÀ).
  // Nomi di più parole: fino a 3 pezzi con lo spazio, l'apostrofo o il trattino (SAN GENNARO, NEW YORK, L'AQUILA, COCA-COLA), ognuno
  // controllato come una parola. Le parole già girate non bloccano niente. Le prove: ordine2/indizio.js (o2i1, con 280 esempi)
  // tutti gli accenti e i segni via (À, Â, Ä, Ç, Ñ…), poi solo A-Z
  function normI(w) {
    var s = String(w || "").toUpperCase();
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) {}
    return s.replace(/[^A-Z]/g, "");
  }
  function radiceN(n) {   // (come radice, ma di una parola già normalizzata)
    if (n.length < 3) return n;
    var r = n.replace(/[AEIOU]$/, "");
    if (r.length >= 4 && /I$/.test(r)) r = r.slice(0, -1);   // OCCHIO → OCCHI → OCCH
    return r.replace(/([CG])H$/, "$1");                        // OCHE → OCH → OC
  }
  function schiaccia(n) { return n.replace(/(.)\1+/g, "$1"); }   // GATTO → GATO, PIZZA → PIZA
  function vocaleFinale(n) { return /[AEIOU]$/.test(n); }
  // il testo dell'indizio com'è scritto, in ordine: maiuscolo, gli apostrofi tutti uguali (anche quelli storti dell'iPhone),
  // uno spazio solo tra le parole e niente spazi attorno all'apostrofo («L' AQUILA» → «L'AQUILA») e al trattino (revisione del
  // 22 ott 2026: i nomi col trattino, COCA-COLA, SPIDER-MAN, HIP-HOP, sono nomi di più parole come SAN GENNARO; vale anche il
  // trattino lungo che certe tastiere mettono da sole)
  function pulisciIndizio(p) {
    return String(p || "").replace(/[\u2018\u2019\u02bc\u00b4`]/g, "'").replace(/[\u2010-\u2015\u2212]/g, "-").replace(/\s+/g, " ")
      .replace(/ ?' ?/g, "'").replace(/ ?- ?/g, "-").trim().toUpperCase();
  }
  // i plurali possibili di una parola (normalizzata): CASA → CASE, CASO → CASI, BANCA → BANCHE, AMICO → AMICI/AMICHI, OLIO → OLI
  function plurali(w) {
    var l = [];
    if (/[CG]A$/.test(w)) l.push(w.slice(0, -1) + "HE");
    else if (/[CG]IA$/.test(w)) l.push(w.slice(0, -2) + "E", w.slice(0, -1) + "E");
    else if (/A$/.test(w)) l.push(w.slice(0, -1) + "E");
    if (/[CG]O$/.test(w)) l.push(w.slice(0, -1) + "HI");
    if (/IO$/.test(w)) l.push(w.slice(0, -1));
    else if (/[OE]$/.test(w)) l.push(w.slice(0, -1) + "I");
    return l;
  }
  // le forme che non cominciano come la parola (plurali strani, chi abita in una città o in un paese, i diminutivi che
  // cambiano): valgono come la parola stessa (UOMO/UOMINI, CANE/CAGNOLINO, NAPOLI/NAPOLETANO). Già senza accenti
  var IRREGOLARI = {
    UOMO: "UOMINI OMINO OMINI OMETTO OMONE", DIO: "DEI DEA DEE", BUE: "BUOI", MILLE: "MILA", TEMPIO: "TEMPLI",
    CANE: "CAGNA CAGNE CAGNOLINO CAGNOLINA CAGNOLINI CAGNOLINE CAGNOLONE CAGNETTO CAGNACCIO", MOGLIE: "MOGLI", ALA: "ALI", ARMA: "ARMI",
    ORECCHIO: "ORECCHIE", UOVO: "UOVA", LENZUOLO: "LENZUOLA", PAIO: "PAIA",
    NAPOLI: "NAPOLETANO NAPOLETANA NAPOLETANI NAPOLETANE PARTENOPEO PARTENOPEA PARTENOPEI PARTENOPEE", ROMA: "ROMANO ROMANA ROMANI ROMANE",
    FIRENZE: "FIORENTINO FIORENTINA FIORENTINI FIORENTINE", VENEZIA: "VENEZIANO VENEZIANA VENEZIANI VENEZIANE", TORINO: "TORINESE TORINESI",
    MILANO: "MILANESE MILANESI", PARIGI: "PARIGINO PARIGINA PARIGINI PARIGINE", LONDRA: "LONDINESE LONDINESI", BERLINO: "BERLINESE BERLINESI",
    MADRID: "MADRILENO MADRILENA MADRILENI MADRILENE", AMERICA: "AMERICANO AMERICANA AMERICANI AMERICANE",
    EGITTO: "EGIZIO EGIZIA EGIZI EGIZIE EGIZIANO EGIZIANA EGIZIANI EGIZIANE", INDIA: "INDIANO INDIANA INDIANI INDIANE",
    SPAGNA: "SPAGNOLO SPAGNOLA SPAGNOLI SPAGNOLE", FRANCIA: "FRANCESE FRANCESI", BRASILE: "BRASILIANO BRASILIANA BRASILIANI BRASILIANE",
    CANADA: "CANADESE CANADESI", MESSICO: "MESSICANO MESSICANA MESSICANI MESSICANE", AUSTRALIA: "AUSTRALIANO AUSTRALIANA AUSTRALIANI AUSTRALIANE",
    GIAPPONE: "GIAPPONESE GIAPPONESI", OLANDA: "OLANDESE OLANDESI", CAPRI: "CAPRESE CAPRESI", MONACO: "MONEGASCO MONEGASCA MONEGASCHI MONEGASCHE",
    ATENE: "ATENIESE ATENIESI", BOLOGNA: "BOLOGNESE BOLOGNESI", CINA: "CINESE CINESI", CUBA: "CUBANO CUBANA CUBANI CUBANE",
    GERMANIA: "TEDESCO TEDESCA TEDESCHI TEDESCHE GERMANICO GERMANICA", IRLANDA: "IRLANDESE IRLANDESI", ISLANDA: "ISLANDESE ISLANDESI",
    MAROCCO: "MAROCCHINO MAROCCHINA MAROCCHINI MAROCCHINE", PALERMO: "PALERMITANO PALERMITANA PALERMITANI PALERMITANE",
    PECHINO: "PECHINESE PECHINESI", PERU: "PERUVIANO PERUVIANA PERUVIANI PERUVIANE", PISA: "PISANO PISANA PISANI PISANE",
    RUSSIA: "RUSSO RUSSA RUSSI RUSSE", SVIZZERA: "SVIZZERO SVIZZERI", SVEZIA: "SVEDESE SVEDESI", VERONA: "VERONESE VERONESI",
    GENOVA: "GENOVESE GENOVESI", TURCHIA: "TURCO TURCA TURCHI TURCHE", VIENNA: "VIENNESE VIENNESI",
    GIAMAICA: "GIAMAICANO GIAMAICANA GIAMAICANI GIAMAICANE", PARMA: "PARMENSE PARMENSI", COMO: "COMASCO COMASCA COMASCHI COMASCHE",
    BARI: "BARESE BARESI", TIBET: "TIBETANO TIBETANA TIBETANI TIBETANE", GRECIA: "GRECO GRECA GRECI GRECHE",
    ITALIA: "ITALIANO ITALIANA ITALIANI ITALIANE", INGHILTERRA: "INGLESE INGLESI", SARDEGNA: "SARDO SARDA SARDI SARDE",
    SICILIA: "SICILIANO SICILIANA SICILIANI SICILIANE", PORTOGALLO: "PORTOGHESE PORTOGHESI", EUROPA: "EUROPEO EUROPEA EUROPEI EUROPEE",
    AFRICA: "AFRICANO AFRICANA AFRICANI AFRICANE", ASIA: "ASIATICO ASIATICA ASIATICI ASIATICHE",
    // (22 ott 2026, revisione) le parole che perdono la U (UOVO/OVETTO, RUOTA/ROTELLA, SCUOLA/SCOLARO) e altri abitanti
    RUOTA: "ROTELLA ROTELLE ROTINA ROTINE", FUOCO: "FOCHERELLO FOCHERELLI", SCUOLA: "SCOLARO SCOLARA SCOLARI SCOLARESCA SCOLASTICO SCOLASTICA",
    PADOVA: "PADOVANO PADOVANA PADOVANI PADOVANE", TRIESTE: "TRIESTINO TRIESTINA TRIESTINI TRIESTINE", CATANIA: "CATANESE CATANESI",
    CAGLIARI: "CAGLIARITANO CAGLIARITANA CAGLIARITANI CAGLIARITANE", SALERNO: "SALERNITANO SALERNITANA SALERNITANI SALERNITANE",
    LECCE: "LECCESE LECCESI", BERGAMO: "BERGAMASCO BERGAMASCA BERGAMASCHI BERGAMASCHE", BRESCIA: "BRESCIANO BRESCIANA BRESCIANI BRESCIANE",
    MANTOVA: "MANTOVANO MANTOVANA MANTOVANI MANTOVANE", MODENA: "MODENESE MODENESI", FERRARA: "FERRARESE FERRARESI", RIMINI: "RIMINESE RIMINESI",
    PERUGIA: "PERUGINO PERUGINA PERUGINI PERUGINE", ANCONA: "ANCONETANO ANCONETANA ANCONETANI ANCONETANE", PESCARA: "PESCARESE PESCARESI",
    SIENA: "SENESE SENESI", AREZZO: "ARETINO ARETINA ARETINI ARETINE", LIVORNO: "LIVORNESE LIVORNESI", LUCCA: "LUCCHESE LUCCHESI",
    TRENTO: "TRENTINO TRENTINA TRENTINI TRENTINE", TARANTO: "TARANTINO TARANTINA TARANTINI TARANTINE", MESSINA: "MESSINESE MESSINESI",
    SIRACUSA: "SIRACUSANO SIRACUSANA SIRACUSANI SIRACUSANE", AMALFI: "AMALFITANO AMALFITANA AMALFITANI AMALFITANE",
    SORRENTO: "SORRENTINO SORRENTINA SORRENTINI SORRENTINE", ISCHIA: "ISCHITANO ISCHITANA ISCHITANI ISCHITANE", CASERTA: "CASERTANO CASERTANA CASERTANI CASERTANE",
    TOSCANA: "TOSCANO TOSCANI TOSCANE", LOMBARDIA: "LOMBARDO LOMBARDA LOMBARDI LOMBARDE", PIEMONTE: "PIEMONTESE PIEMONTESI",
    CALABRIA: "CALABRESE CALABRESI", PUGLIA: "PUGLIESE PUGLIESI", LIGURIA: "LIGURE LIGURI", ABRUZZO: "ABRUZZESE ABRUZZESI",
    MARCHE: "MARCHIGIANO MARCHIGIANA MARCHIGIANI MARCHIGIANE", UMBRIA: "UMBRO UMBRA UMBRI UMBRE", LAZIO: "LAZIALE LAZIALI",
    FRIULI: "FRIULANO FRIULANA FRIULANI FRIULANE", BASILICATA: "LUCANO LUCANA LUCANI LUCANE", MOLISE: "MOLISANO MOLISANA MOLISANI MOLISANE",
    ARGENTINA: "ARGENTINO ARGENTINI ARGENTINE", DANIMARCA: "DANESE DANESI", NORVEGIA: "NORVEGESE NORVEGESI", FINLANDIA: "FINLANDESE FINLANDESI",
    POLONIA: "POLACCO POLACCA POLACCHI POLACCHE", AUSTRIA: "AUSTRIACO AUSTRIACA AUSTRIACI AUSTRIACHE", UNGHERIA: "UNGHERESE UNGHERESI",
    CROAZIA: "CROATO CROATA CROATI CROATE", ALBANIA: "ALBANESE ALBANESI", ROMANIA: "RUMENO RUMENA RUMENI RUMENE ROMENO ROMENA ROMENI ROMENE",
    SCOZIA: "SCOZZESE SCOZZESI", GALLES: "GALLESE GALLESI", ISRAELE: "ISRAELIANO ISRAELIANA ISRAELIANI ISRAELIANE",
    IRAN: "IRANIANO IRANIANA IRANIANI IRANIANE", CILE: "CILENO CILENA CILENI CILENE", COLOMBIA: "COLOMBIANO COLOMBIANA COLOMBIANI COLOMBIANE",
    COREA: "COREANO COREANA COREANI COREANE", TUNISIA: "TUNISINO TUNISINA TUNISINI TUNISINE", ALGERIA: "ALGERINO ALGERINA ALGERINI ALGERINE",
    MALTA: "MALTESE MALTESI", CIPRO: "CIPRIOTA CIPRIOTI CIPRIOTE", PRAGA: "PRAGHESE PRAGHESI", LISBONA: "LISBONESE LISBONESI"
  };
  IRREGOLARI.DUCA = "DUCHESSA DUCHESSE"; IRREGOLARI.PAPA = "PAPESSA PAPESSE"; IRREGOLARI.OSTE = "OSTESSA OSTESSE"; IRREGOLARI.ABATE = "BADESSA BADESSE";
  IRREGOLARI.POETA = "POETESSA POETESSE"; IRREGOLARI.PROFETA = "PROFETESSA PROFETESSE";
  IRREGOLARI.UOVO += " OVETTO OVETTI"; IRREGOLARI.SVIZZERA += " ELVETICO ELVETICA ELVETICI ELVETICHE";
  var IRR = {};
  Object.keys(IRREGOLARI).forEach(function (k) { IRREGOLARI[k].split(" ").forEach(function (v) { (IRR[k] = IRR[k] || {})[v] = 1; (IRR[v] = IRR[v] || {})[k] = 1; }); });
  // parole DIVERSE che si scrivono quasi uguali (cambia l'ultima vocale): niente blocco, solo l'avviso «è un'altra parola?».
  // Valgono anche i loro plurali (CASA/CASI, CASO/CASE)
  var DIVERSE = ("PIANTA/PIANTO POSTA/POSTO CASA/CASO PALO/PALA COLLO/COLLA COLLA/COLLE COLLO/COLLE CALCIO/CALCE PORTA/PORTO MODA/MODO " +
    "PASTA/PASTO MENTA/MENTE MENTA/MENTO MENTE/MENTO VELA/VELO TEMPO/TEMPIO TEMPO/TEMPIA TEMPIO/TEMPIA FOGLIO/FOGLIA PUNTO/PUNTA " +
    "BUSTO/BUSTA BOCCA/BOCCE BOCCA/BOCCIA PERA/PERU PERU/PERO TRATTORE/TRATTORIA BANCO/BANCA COLPO/COLPA MANICO/MANICA CORSA/CORSO " +
    "CORSA/CORSIA CORSO/CORSIA CONTO/CONTE RAZZO/RAZZA CUBA/CUBO MAZZA/MAZZO SALE/SALA FINE/FINO PIANO/PIANA TORTA/TORTO PALO/PALIO " +
    "PALA/PALIO MARCA/MARCIA ORA/ORO MORA/MORO MOSTRA/MOSTRO BUCA/BUCO FILA/FILO PANNA/PANNO TESTA/TESTO FOCA/FOCE MASSA/MASSO " +
    "TUBA/TUBO BOTTE/BOTTA CERCHIO/CERCHIA SCALA/SCALO PIZZA/PIZZO VISTA/VISTO BOLLA/BOLLO VOLTO/VOLTA TELA/TELO PEZZO/PEZZA " +
    "GRANO/GRANA MANTO/MANTA COLLETTO/COLLETTA BAR/BARA BAR/BARI BARI/BARA SET/SETA TRAM/TRAMA CERA/CERO FIERA/FIERO NOTA/NOTO " +
    "TAPPA/TAPPO COSTA/COSTO RAME/RAMO CAMICIA/CAMICE CAVO/CAVA CAVO/CAVIA PALMA/PALMO VITE/VITA SCOPA/SCOPO LIBRO/LIBRA SOLE/SOLO " +
    "CORTE/CORTO PARTE/PARTO TASSA/TASSO MANGO/MANGA LIMA/LIMO ASSE/ASSO LEGA/LEGO DUE/DUO ANGOLO/ANGOLA ASTA/ASTI ASTA/ASTIO " +
    "ATLANTE/ATLANTA BARBA/BARBIE BATTERIA/BATTERI BRACCIO/BRACCO BRASILE/BRASILIA CAMPANA/CAMPANIA CAPRA/CAPRI CARBONE/CARBONIA " +
    "CARTELLO/CARTELLA CASSETTO/CASSETTA CERVO/CERVIA COLOMBA/COLOMBIA COPPA/COPPIA CORNETTO/CORNETTA CORRIERE/CORRIERA CROCE/CROCO " +
    "FALCO/FALCE FANTE/FANTA FARAONE/FARAONA FATA/FATO FUSO/FUSA GAMBA/GAMBIA GRANITO/GRANITA IMPERO/IMPERIA LACCIO/LACCA " +
    "LANCIA/LANCIO LATTE/LATTA LENTE/LENTO LENTE/LENTA LIBERO/LIBERIA LOTTO/LOTTA LUCE/LUCIA MINA/MINI MOLO/MOLE NASO/NASA " +
    "ORCO/ORCA ORCO/ORCIO PAGELLA/PAGELLO PANCIA/PANCA PARMIGIANO/PARMIGIANA PARTITA/PARTITO PEDALE/PEDALO PESCA/PESCE PESCE/PESCO " +
    "RAMO/RAMA REGGIA/REGGIO RICCIO/RICCO ROTTA/ROTTO SCHERMO/SCHERMA SERIE/SERA SOFFITTA/SOFFITTO SPILLA/SPILLO STORIA/STORE " +
    "SVEGLIA/SVEGLIO TAGLIA/TAGLIO TANGO/TANGA TOGA/TOGO TORCIA/TORCHIO TUTA/TUTU BUFALA/BUFALO MULO/MULE " +
    // (e quelle che cambiano solo per una doppia ma sono parole vere e diverse: CASA/CASSA non è una doppia sbagliata)
    "CASA/CASSA PRESA/PRESSA FARO/FARRO POLO/POLLO LATINA/LATTINA SERA/SERRA ROSA/ROSSA NOTE/NOTTE TONO/TONNO RENE/RENNE PALA/PALLA " +
    "LOTO/LOTTO FALO/FALLO CAPELLO/CAPPELLO NONO/NONNO CARO/CARRO FATO/FATTO PENA/PENNA COPIA/COPPIA SETE/SETTE MOLA/MOLLA TUFO/TUFFO " +
    "SONO/SONNO CAMINO/CAMMINO PAPA/PAPPA NANA/NANNA STELA/STELLA COLA/COLLA TUTA/TUTTA MOTO/MOTTO ANO/ANNO DITA/DITTA ROCA/ROCCA PACO/PACCO " +
    "CANE/CANNA BACO/BACCO SETA/SETTA CASETTA/CASSETTA SERATA/SERRATA MOLE/MOLLE RISA/RISSA PEPE/PEPPE LUCA/LUCCA VALE/VALLE").split(" ");
  var DIV = {};
  DIVERSE.forEach(function (c) {
    var p = c.split("/"), a = p[0], b = p[1];
    [[a, b]].concat(plurali(b).map(function (x) { return [a, x]; }), plurali(a).map(function (x) { return [x, b]; })).forEach(function (q) {
      if (q[0] !== q[1]) DIV[q[0] + "/" + q[1]] = DIV[q[1] + "/" + q[0]] = 1;
    });
  });
  // il primo pezzo delle parole composte (ASTRO-NAVE, GIRA-SOLE, CAVA-TAPPI, AUTO-STRADA, PESCE-CANE): se la parola del tabellone
  // è il secondo pezzo, l'indizio non vale. Se davanti c'è altro (STRUMENTO non è STRU + MENTA, TOPOLINO non è TOPO + LINO) passa:
  // tante parole finiscono come una del tabellone per caso (PERCORSO e ORSO, CONVENTO e VENTO, -INO, -AZIONE…), e nemmeno l'avviso
  // (sarebbero centinaia). Per questo i primi pezzi veri vanno TUTTI qui: chi ne trova uno che manca lo aggiunge
  // (revisione del 22 ott 2026: LUNGO-MARE, MAL-TEMPO, CENTRO-CAMPO, ACQUA-VITE, MADRE-LINGUA, CAVOL-FIORE, DOPO-BARBA…)
  var TESTE = ("ASTRO AUTO AERO AGRI AGRO ALTO ANTI APRI ARCI ARCO ASCIUGA ASPIRA ATTACCA BAGNA BANCA BANCO BARO BASSO BATTI BENE BIANCA " +
    "LUNGO CENTRO ACQUA MADRE BUON BUONA MAL MALA GIRO CAVOL PIANO NORD GUARDA CANTA CARICA TEMPERA MANGIA PELA TERGI AFFILA " +
    "TORCI GRILLO RAGNA OSSO ECO ULTRA ALZA PUNTA ACCHIAPPA ACCENDI BAGNO SPARTI PALCO DOPO SENZA VOLTA MANO AVAN " +
    "BIANCO BIO BUCA CACCIA CACIO CALZA CAPO CAPOD CAPRI CASSA CAVA CENTI CENTO CERCA CINE CODI COLA CONTA CONTRO COPRI CRONO " +
    "CRUCI DOPPIO ELETTRO ETILO EXTRA FANTA FERMA FERR FICCA FINI FOTO FRANCO FUORI GIACCA GIRA GONIO GRAN GRATTA IDRO IGRO INFRA IPER " +
    "LANCIA LAVA LUCIDA LUSTRA MACRO MAPPA MARCIA MAXI MEGA MELO MEZZA MEZZO MICRO MILLE MINI MONO MONTE MOTO MULTI NERO " +
    "OLTRE PALLA PAPPA PARA PASSA PESCE PETTI PIEGA POGGIA POLI PORCO PORTA PORTO POSA PUNGI QUADRI RADIO REGGI RETRO ROMPI SALTIM " +
    "SALVA SCACCIA SCALDA SCHIACCIA SCHIUMA SCIOGLI SCOLA SEGGIO SEGNA SEMI SOPRA SOTTO SPACCA SPARGI SPAZZA SPREMI STRA STROZZA " +
    "STUZZICA SUPER TACHI TAGLIA TASSA TELE TENNIS TERMO TERRA TERRE TIRA TOSA TOSTA TOTO TRITA VIDEO").split(" ");
  var TESTA = {}; TESTE.forEach(function (w) { TESTA[w] = 1; });
  // la parola del tabellone (o la sua radice) all'INIZIO dell'altra: CANE/CANESTRO, MARE/MARESCIALLO, GATTO/GATTINO, CASA/CASETTA.
  // "uno" = c'è una vocale sola in più (MARE/MAREA): è quasi la stessa parola. Con una consonante in più (BOXE/BOXER, META/METAL)
  // di solito è un'altra parola: solo l'avviso
  var SUFF =/^(H?ETT|H?IN[OAIE]|ON[EAIC]|H?ELL|UCC|ACC|OTT|OLIN|ICIN|ICELL|UPOL|ERELL|UZZ|AR[EIOA]|AL[EI]|IC[OAIH]|OS[OAIE]|IAN|AI[OA]|IER|IST|ERI|ATOR|ATRIC)/;
  function iniziaCon(a, b) {
    var corta = a.length <= b.length ? a : b, lunga = a.length <= b.length ? b : a;
    if (corta === lunga) return "";
    if (corta.length >= 4 && lunga.indexOf(corta) === 0) return lunga.length - corta.length === 1 && vocaleFinale(corta) && vocaleFinale(lunga) ? "uno" : "si";
    var rc = radiceN(corta);
    if (rc.length >= 4 && lunga.indexOf(rc) === 0 && lunga.length - rc.length >= 2) return "si";
    // radice di 3 lettere (CASA, LAGO, SOLE): solo coi diminutivi e le parole fatte da lei (CASETTA, LAGHETTO, SOLARE)
    if (rc.length === 3 && vocaleFinale(corta) && lunga.indexOf(rc) === 0 && lunga.length - rc.length >= 3 && SUFF.test(lunga.slice(3))) return "si";
    return "";
  }
  // la parola del tabellone (o il suo plurale) alla FINE dell'altra, dopo il primo pezzo di una parola composta: ASTRONAVE,
  // GIRASOLE, CAVATAPPI, AUTOSTRADE. Se davanti c'è altro è un caso (STRUMENTO e MENTA, TOPOLINO e LINO): niente
  function finisceCon(a, b) {
    var corta = a.length <= b.length ? a : b, lunga = a.length <= b.length ? b : a;
    if (corta.length < 4 || corta === lunga) return false;
    var prove = [corta].concat(plurali(corta)), rc = radiceN(corta), i, k;
    for (k = 0; k < prove.length; k++) {
      i = lunga.length - prove[k].length;
      if (i >= 2 && lunga.slice(i) === prove[k] && TESTA[lunga.slice(0, i)]) return true;
    }
    if (rc.length >= 4 && rc !== corta) {   // col plurale delle parole lunghe: CAVATAPPI (TAPP + I), PORTACHIAVI (CHIAV + I)
      i = lunga.lastIndexOf(rc);
      // (non se la fine è un'altra parola: PASSAPORTO finisce con PORTO, non con PORTA)
      if (i >= 2 && /^H?[AEIO]$/.test(lunga.slice(i + rc.length)) && TESTA[lunga.slice(0, i)] && !DIV[corta + "/" + lunga.slice(i)]) return true;
    }
    return false;
  }
  // il femminile che cambia la fine (vale anche al plurale): ATTORE/ATTRICE, PITTORE/PITTRICE, PRINCIPE/PRINCIPESSA,
  // LEONE/LEONESSA, STUDENTE/STUDENTESSA (solo dalle parole in -E: PROMO/PROMESSA, COMMA/COMMESSA no; POETA/POETESSA nella lista)
  function femminile(a, b) {
    function f(base, fem) {
      var t = base.match(/^(..+)TOR[EI]$/), r;
      if (t && fem.replace(/TRIC[EI]$/, "") === t[1] && /TRIC[EI]$/.test(fem)) return true;
      if (base.length < 4 || !/E$/.test(base)) return false;
      r = radiceN(base);
      return r.length >= 4 && fem.indexOf(r) === 0 && /^H?ESS[AE]$/.test(fem.slice(r.length));   // (RIMA/RIMESSA no: le corte stanno nella lista)
    }
    return f(a, b) || f(b, a);
  }
  // parole diverse che cambiano solo per l'accento: niente blocco, solo l'avviso (le altre con l'accento sono la stessa parola:
  // CAFFÈ/CAFFE, PERÙ/PERU, MÂRE/MARE)
  var ACCENTO = { "PAPA|PAPÀ": 1, "COMO|COMÒ": 1, "META|METÀ": 1, "PERO|PERÒ": 1 };
  function conAccento(w) { return String(w).toUpperCase().replace(/Á/g, "À").replace(/É/g, "È").replace(/Í/g, "Ì").replace(/Ó/g, "Ò").replace(/Ú/g, "Ù"); }
  function soloAccento(a, b) { a = conAccento(a); b = conAccento(b); return a !== b && !!(ACCENTO[a + "|" + b] || ACCENTO[b + "|" + a]); }
  // un pezzo dell'indizio (u) contro una parola (o un pezzo di parola) del tabellone (m). tutto = tutti i controlli; se no solo
  // «è la stessa?». Restituisce null o { b: tipo } (blocca) o { d: 1 } (avviso)
  function confronta(u, m, tutto) {
    if (u === m) return { b: "stessa" };
    if (!tutto || u.length < 3 || m.length < 3) return null;
    if (IRR[m] && IRR[m][u]) return { b: "forma" };
    if (femminile(u, m)) return { b: "forma" };
    if (DIV[m + "/" + u]) return { d: 1 };
    if (schiaccia(m) === schiaccia(u)) return { b: "doppia" };
    if (vocaleFinale(m) && vocaleFinale(u) && radiceN(m) === radiceN(u)) return { b: "forma" };
    if (finisceCon(u, m)) return { b: u.length > m.length ? "contiene" : "dentro" };
    var ini = iniziaCon(u, m);
    if (ini === "uno") return { b: "quasi" };
    if (ini) return { d: 1 };
    return null;
  }
  var MAX_IND = 24;   // lettere (con spazi e apostrofi) di un indizio: SAN GIOVANNI ROTONDO ci sta
  function controllaIndizio(parola, tab) {
    var p = pulisciIndizio(parola);
    if (!p) return { blocca: "Scrivi l'indizio." };
    if (/[0-9]/.test(p)) return { blocca: "Scrivi i numeri in lettere (OTTO)." };
    if (!/^[A-ZÀ-ÖØ-Þ' -]+$/.test(p) || /^['-]|['-]$/.test(p)) return { blocca: "Solo lettere, niente simboli." };
    var pezziP = p.split(/[ '-]+/).filter(Boolean);
    if (pezziP.length > 3) return { blocca: "Al massimo 3 parole, solo per i nomi (SAN GENNARO)." };
    if (p.length > MAX_IND) return { blocca: "Troppo lungo: al massimo " + MAX_IND + " lettere." };
    var n = normI(p);
    if (n.length < 2) return { blocca: "Troppo corto." };
    // i pezzi dell'indizio: tutto attaccato (MA RE = MARE) e, se sono più parole, ognuna (KING KONG: KONG)
    var unita = [{ n: n, tutto: pezziP.length === 1 }];
    if (pezziP.length > 1) pezziP.forEach(function (x) { var nx = normI(x); if (nx.length >= 2) unita.push({ n: nx, tutto: nx.length >= 3, pezzo: 1 }); });
    var blocca = "", dubbio = "";
    (tab || []).forEach(function (c) {
      if (blocca || !c || c.g) return;   // (le parole già girate non bloccano niente)
      var w = String(c.w).toUpperCase(), m = normI(w);
      var pezziM = w.split(/[\s']+/).map(normI).filter(function (x) { return x.length >= 2 && x !== m; });
      var tutteM = [{ n: m }].concat(pezziM.map(function (x) { return { n: x, pezzo: 1 }; }));
      for (var i = 0; i < unita.length && !blocca; i++) {
        for (var j = 0; j < tutteM.length && !blocca; j++) {
          var U = unita[i], M = tutteM[j], e = confronta(U.n, M.n, U.tutto && (!M.pezzo || M.n.length >= 3));
          if (!e) continue;
          if (e.b === "stessa" && !U.pezzo && !M.pezzo && soloAccento(p, w)) e = { d: 1 };   // (PAPÀ con PAPA: un'altra parola)
          if (e.d) { if (!dubbio) dubbio = "«" + p + "» somiglia a «" + w + "», che è sul tabellone: è un'altra parola?"; continue; }
          blocca = testoBlocco(e.b, p, w, U, M);
        }
      }
    });
    if (blocca) return { blocca: blocca };
    if (dubbio) return { dubbio: dubbio };
    return {};
  }
  function testoBlocco(tipo, p, w, U, M) {
    var nv = "è sul tabellone: non vale!";
    if (M.pezzo) return "«" + p + "» " + (U.n === M.n ? "è dentro" : "somiglia troppo a") + " «" + w + "», che " + nv;
    if (U.pezzo) return "«" + p + "» contiene «" + w + "», che " + nv;
    if (tipo === "stessa") return p === w ? "«" + w + "» " + nv : "«" + p + "» è come «" + w + "», che " + nv;
    if (tipo === "forma") return "«" + p + "» è un'altra forma di «" + w + "», che " + nv;
    if (tipo === "doppia") return "«" + p + "» è quasi «" + w + "» (cambia una doppia), che " + nv;
    if (tipo === "quasi") return "«" + p + "» è quasi uguale a «" + w + "», che " + nv;
    if (tipo === "contiene") return "«" + p + "» contiene «" + w + "», che " + nv;
    if (tipo === "dentro") return "«" + p + "» è dentro «" + w + "», che " + nv;
    return "«" + w + "» " + nv;
  }
  function erroreIndizio(parola, tab) { return controllaIndizio(parola, tab).blocca || ""; }

  // =========================================================
  //  HOST: tiene la partita vera e manda a tutti la "foto" (vm)
  // =========================================================
  // LA PARTITA NON SI PERDE (Passo 5, lo fa il core: riprende + riserva in SG.registra). L'host ricorda la partita a ogni
  // foto (t.ricorda, senza gli avatar e con la chiave del tabellone, che resta sul suo telefono e su quello dei vice):
  // - se gli si ricarica la pagina o si chiude l'app, riaprendo la partita riprende da lui, stesso tabellone (t.ripresa);
  // - se sparisce del tutto, dopo pochi secondi un amico (vice) la porta avanti dal suo telefono con la stessa copia
  //   (t.ripresa.daRiserva, t.mioId = il suo id); quando l'host torna rientra come giocatore, nella sua squadra.
  function host(t) {
    var imp = t.impostazioni || {};
    var prova = imp.modo === "prova";   // 🧪 prova da solo (solo per il proprietario): tu e un bot contro due bot, senza rete
    if (!prova && !(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var IO = t.mioId || "host";   // il mio id nella partita ("host", o l'amico che ha preso il posto dell'host)
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    // la partita di prima (solo a tabellone aperto o sulla classifica: in saletta si riparte dalla saletta)
    var R0 = !prova && t.ripresa && t.ripresa.stato;
    var ripresa = !!(R0 && Array.isArray(R0.players) && R0.tab && (R0.fase === "gioco" || R0.fase === "fine"));
    var attesi = {}, tAttesi = null;   // dopo la ripresa: gli amici che devono ancora rientrare (rientrano da soli col loro "join")
    var H = ripresa ? (function (r) {
      var h = JSON.parse(JSON.stringify(r)), ora = t.ripresa.ora, vecchio = t.ripresa.daRiserva ? t.ripresa.vecchioHost : null, adesso = Date.now();
      h.codice = "…"; h.pronta = false; h.hostId = IO; h.msg = "";
      h.progressi = h.progressi || {}; h.prossimi = h.prossimi || []; h.salta = h.salta || {}; h.nTurni = h.nTurni || 0; h.guarda = h.guarda || [];
      h.prop = h.prop || {}; h.storia = h.storia || []; h.fuori = h.fuori || []; h.capo = h.capo || [null, null, null];
      h.esce = h.esce || {}; h.visto = h.visto || {}; h.forse = {};   // (🚪 chi è uscito apposta, 🗺️ chi ha visto la mappa, 📶 chi si ricollega)
      // (c15) il Bot tiene il suo avatar fisso (SG.bot, cercato per nome): la partita ricordata non ha gli avatar
      var bots = window.SG && SG.bot && SG.bot.tutti ? SG.bot.tutti() : [];
      h.players.forEach(function (p) {
        if (p.id === IO) { p.via = false; p.omino = t.mioOmino(p.nome); }
        else if (p.id === vecchio) { p.via = true; delete h.prop[p.id]; }   // l'host di prima è sparito: se torna, rientra come giocatore
        else if (!p.via && !p.bot) attesi[p.id] = 1;
        if (p.bot && !p.omino) { var b = bots.filter(function (x) { return x.nome === p.nome; })[0]; if (b) p.omino = avatarValido(b.omino); }
      });
      // le scadenze erano ore dell'host di prima: nell'orologio di questo telefono, e almeno 10 secondi di respiro
      if (h.attesa && h.attesa.fino) h.attesa.fino = Math.max(ora(h.attesa.fino), adesso + 10000);
      if (h.cless && h.cless.fino) h.cless.fino = Math.max(ora(h.cless.fino), adesso + 10000);
      if (h.indDa) h.indDa = ora(h.indDa);   // (quando il capo ha cominciato a pensare: per i titoli di fine partita)
      if (h.presFino) h.presFino = ora(h.presFino);   // (fino a quando c'è la presentazione: la clessidra aspetta)
      h.rivedi = null;   // (fino al 21 ott 2026 «Cosa intendevi?» aveva un conto che bloccava la fine: non c'è più)
      h.st = h.st || {};   // 🎭 i numeri di ognuno per i titoli scherzosi
      h.ind = h.ind || [];   // 🤔 gli indizi con le parole pensate dai capi (sono nella partita ricordata: non si perdono)
      h.serie = h.serie || { v: [0, 0, 0], n: 0 }; h.ritmo = ritmoDa(h.ritmo); h.tempoInd = tempoIndDa(h.tempoInd); h.quante = quanteDa(h.quante); h.mazzo = mazzoDa(h.mazzo);
      return h;
    })(R0) : { fase: "lobby", codice: "…", pronta: false, nsq: +imp.squadre === 3 ? 3 : 2, vsBot: imp.squadre === "bot", nparole: +imp.parole === 20 ? 20 : 25,
      usaMie: imp.usaMie !== false, gruppoNome: nomeHost, gruppo: imp.usaMie === false ? [] : leggiGruppo(imp.gruppo), quante: quanteDa(imp.quante), oro: imp.oro !== false, tempo: tempoDa(imp.tempo), mazzo: mazzoDa(imp.mazzo),
      ritmo: ritmoDa(imp.ritmo), tempoInd: tempoIndDa(imp.tempoInd),   // 🎬/⚡ il ritmo, ⏳ il tempo per indovinare
      serie: { v: [0, 0, 0], n: 0 }, rivModo: "capo", regSquadre: String(imp.squadre || 2),   // 🏆 la serata a squadre («Rossi 2 – 1 Blu») e come si rifanno le squadre alla rivincita
      intendi: imp.intendi !== false, ind: [], cosa: null,   // 🤔 «Cosa intendevi?»
      st: {}, titoli: null, fineCome: null, punti: null, recBot: 0,   // 🎭 titoli scherzosi, come è finita, 🎯 i punti contro il Bot
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), team: 0 }], capo: [null, null, null],
      tab: null, bid: 0, turno: 0, passo: "indizio", indizio: null, tentativi: 0, girate: 0, prop: {}, storia: [], fuori: [],
      vince: -1, classifica: null, msg: "", ultima: null, nGirate: 0, hostId: IO, progressi: {}, prossimi: [], salta: {}, nTurni: 0,
      esce: {}, visto: {}, forse: {}, ferma: false,   // 🚪 usciti apposta, 🗺️ chi ha visto la mappa dei capi, 📶 chi si ricollega, ⏸ clessidra ferma
      guarda: [] };   // guarda: nella Sala, chi non è stato scelto per giocare (guarda soltanto, col suo id nella foto)
    if (prova) {   // i bot fissi del gruppo (SG.bot): il primo in squadra con te, gli altri due nell'altra. Giocano a caso: livello facile
      H.vsBot = false;
      H.nsq = 2;
      var cast = window.SG && SG.bot ? SG.bot.prendi(3, { livello: "facile", escludi: [nomeHost] }) : [];
      ["bot1", "bot2", "bot3"].forEach(function (id, i) {
        var b = cast[i] || { nome: "Bot " + (i + 1), omino: window.SGOmino ? SGOmino.casuale("Bot " + (i + 1)) : null };
        H.players.push({ id: id, nome: b.nome, team: i ? 1 : 0, bot: true, omino: avatarValido(b.omino) });
      });
      H.capo = [imp.capoIo === false ? "bot1" : IO, "bot2", null];
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function membri(k) { return H.players.filter(function (p) { return p.team === k && !p.via; }); }
    // chi della squadra può giocare adesso: non chi guarda il resto della partita perché ha visto la mappa dei capi (👀 gu)
    function attivi(k) { return membri(k).filter(function (p) { return !p.gu; }); }
    // la squadra più piccola (per chi arriva); a partita in corso mai una squadra già fuori con la parola nera (c14)
    function piuPiccola() {
      if (H.vsBot) return 0;
      var best = -1, n = 1e9;
      for (var k = 0; k < H.nsq; k++) { if (H.fase === "gioco" && H.fuori.indexOf(k) >= 0) continue; var m = attivi(k).length; if (m < n) { n = m; best = k; } }
      return best < 0 ? 0 : best;
    }
    function capoVivo(k) { var c = pById(H.capo[k]); return !!(c && !c.via && c.team === k); }
    // il capo della squadra k è uscito APPOSTA (ha toccato «Esci»): la squadra non lo aspetta
    function capoUscito(k) { var c = pById(H.capo[k]); return !!(c && c.via && H.esce[c.id]); }
    // ogni squadra ha un capo: se manca (o ha cambiato squadra) lo diventa il primo della squadra
    function sistemaCapi() {
      for (var k = 0; k < 3; k++) {
        if (k >= H.nsq) { H.capo[k] = null; continue; }
        if (H.vsBot && k === 1) { H.capo[1] = BOT_ID; continue; }   // 🤖 contro il Bot: i Blu sono lui
        var c = pById(H.capo[k]);
        if (!c || c.team !== k || (H.fase === "lobby" && c.via)) { var m = membri(k); H.capo[k] = m.length ? m[0].id : null; }
      }
    }
    function resto(k) { var n = 0; (H.tab || []).forEach(function (c) { if (c.c === k && !c.g) n++; }); return n; }
    // la "chat" della partita: gli indizi dei capi e le parole girate (con chi le ha girate); ogni voce ha il suo numero
    function scrivi(e) { H.log = H.log || []; H.logN = (H.logN || 0) + 1; e.n = H.logN; H.log.push(e); if (H.log.length > 60) H.log.shift(); }
    function vive() { var v = []; for (var k = 0; k < H.nsq; k++) if (H.fuori.indexOf(k) < 0) v.push(k); return v; }
    function omini() { var o = {}; H.players.forEach(function (p) { o[p.id] = p.omino || null; }); return o; }
    function umani() { return H.players.filter(function (p) { return !p.bot; }); }
    // 🤖 in 2-3 (o anche di più) contro il Bot: tutti nei Rossi, i Blu sono un Bot fisso del gruppo (sempre lo stesso: si riconosce).
    // Dopo ogni vostro turno il Bot scopre da solo una sua parola: dovete trovare le vostre prima che lui finisca le sue
    function mettiBot(si) {
      var era = !!H.vsBot;
      H.vsBot = !!si && !prova;
      H.players = H.players.filter(function (p) { return p.id !== BOT_ID; });
      if (H.vsBot) {
        H.nsq = 2;
        var b = (window.SG && SG.bot ? SG.bot.prendi(1, { escludi: H.players.map(function (p) { return p.nome; }) }) : [])[0] || { nome: "Bot", omino: null };
        H.players.forEach(function (p) { p.team = 0; });
        H.players.push({ id: BOT_ID, nome: b.nome, team: 1, bot: true, omino: avatarValido(b.omino) });
      } else if (era) {   // si torna alle squadre: metà e metà (il capo dei Rossi resta)
        var tutti = H.players.slice().sort(function (a, b) { return (b.id === H.capo[0]) - (a.id === H.capo[0]); });
        tutti.forEach(function (p, i) { p.team = i % H.nsq; });
        H.capo[1] = null;
      }
      if (era !== H.vsBot) azzeraSerie();
      sistemaCapi();
      if (t.impostazioni) t.impostazioni.squadre = H.vsBot ? "bot" : H.nsq;   // (così le regole della Sala lo sanno)
      if (H.codice !== "…") rete.inviaVeloce({ t: "omini", omini: omini() });
      bd();
    }
    // 🏆 la serata a squadre: quante partite ha vinto ogni colore («Rossi 2 – 1 Blu»). Riparte se cambiano le squadre
    function azzeraSerie() { H.serie = { v: [0, 0, 0], n: 0 }; H.recBot = 0; }

    // 📝 le parole vostre: quelle dell'host (dalle regole) più quelle che ogni amico porta dal suo profilo quando entra, senza doppioni
    function poolGruppo() {
      var l = [], visti = {}, da = [];
      if (H.usaMie === false) return { l: l, da: da };
      function metti(lista, nome) {
        var n = 0;
        (lista || []).forEach(function (w) { var k = norm(w); if (!k || visti[k]) return; visti[k] = 1; l.push(w); n++; });
        if (n && nome && da.indexOf(nome) < 0) da.push(nome);
      }
      metti(H.gruppo, H.gruppoNome || nomeHost);
      H.players.forEach(function (p) { if (p.id !== IO && !p.via && !p.bot) metti(p.parole, p.nome); });
      return { l: l, da: da };
    }
    // "⚙️ Regole" nella saletta: squadre e parole del gruppo
    t.onRegole = function (im) {
      if (H.fase !== "lobby") return;
      var nsq0 = H.nsq, bot0 = !!H.vsBot;
      H.nsq = +im.squadre === 3 ? 3 : 2; H.nparole = +im.parole === 20 ? 20 : 25; H.usaMie = im.usaMie !== false; H.gruppo = im.usaMie === false ? [] : leggiGruppo(im.gruppo); H.oro = im.oro !== false; H.tempo = tempoDa(im.tempo); H.mazzo = mazzoDa(im.mazzo); H.intendi = im.intendi !== false;
      H.quante = quanteDa(im.quante); H.ritmo = ritmoDa(im.ritmo); H.tempoInd = tempoIndDa(im.tempoInd);
      // «contro il Bot» cambia solo se nelle regole è cambiata la scelta delle squadre (il tasto 🤖 della saletta non si perde
      // quando l'host cambia un'altra regola)
      var sq = String(im.squadre), cambiata = sq !== String(H.regSquadre); H.regSquadre = sq;
      if (cambiata && (sq === "bot") !== bot0) return mettiBot(sq === "bot");
      if (!cambiata && bot0) { H.nsq = 2; sistemaCapi(); return bd(); }
      if (H.vsBot) { sistemaCapi(); return bd(); }
      if (H.nsq !== nsq0) azzeraSerie();   // squadre diverse: il conto della serata riparte
      H.players.forEach(function (p) { if (p.team >= H.nsq) p.team = -1; });
      H.players.forEach(function (p) { if (p.team < 0) p.team = piuPiccola(); });
      // passando a 3 squadre i Verdi sarebbero vuoti: ci vanno gli ultimi arrivati delle squadre più grandi (non i capi)
      for (var giri = 0; giri < MAX; giri++) {
        var k0 = piuPiccola(), grande = -1, n = 0;
        for (var k = 0; k < H.nsq; k++) if (membri(k).length > n) { n = membri(k).length; grande = k; }
        if (membri(k0).length >= 2 || n <= 2 || n - membri(k0).length < 2) break;
        var chi = membri(grande).filter(function (p) { return p.id !== H.capo[grande]; }).pop();
        if (!chi) break;
        chi.team = k0;
      }
      sistemaCapi(); bd();
    };

    var ripresaFatta = !ripresa, ceduto = false;
    var callbacks = {
      onCodice: function (c) { H.codice = c; if (SGNet.ricordaId) SGNet.ricordaId(c, IO); bd(); },   // se rientro come ospite, torno la stessa persona
      onConnesso: function () {
        H.pronta = true;
        if (!ripresaFatta) {   // la partita è appena ripresa: le chiavi ai capi, e chi non rientra entro 10 secondi è uscito
          ripresaFatta = true; mandaChiavi();
          if (H.sospeso) { clearTimeout(tSosp); tSosp = setTimeout(rivela, 1500); }   // c'era una parola in sospeso: la scopro io
          clearTimeout(tAttesi);
          tAttesi = setTimeout(function () {
            if (spento()) return;
            var cambia = false;
            Object.keys(attesi).forEach(function (id) { var p = pById(id); if (p && !p.via) { p.via = true; delete H.prop[id]; cambia = true; } });
            attesi = {};
            if (!cambia) return;
            if (H.fase === "gioco") controllaTurno();
            bd();
          }, 10000);
          if (H.fase === "gioco") controllaTurno();
        }
        bd();
      },
      // 📶 chi sparisce senza salutare (telefono bloccato, rete persa): subito il 📶 sulla sua faccina; se torna in tempo, via
      onForse: function (id) { if (spento() || H.forse[id] || !pById(id)) return; H.forse[id] = 1; if (H.fase !== "lobby") bd(); },
      onTornato: function (id) { if (spento() || !H.forse[id]) return; delete H.forse[id]; if (H.fase !== "lobby") bd(); },
      // 👀 arriva uno che guarda soltanto (link «guarda» o «👀 Guarda» nella Sala): gli avatar veri anche a lui (c11), come a chi entra
      onGuarda: function () { if (!spento() && H.codice !== "…") rete.inviaVeloce({ t: "omini", omini: omini() }); },
      onAddio: function (id) {
        delete attesi[id]; delete H.forse[id];
        var np = (H.prossimi || []).length;
        H.prossimi = (H.prossimi || []).filter(function (x) { return x.id !== id; });
        var ng = H.guarda.length; H.guarda = H.guarda.filter(function (x) { return x !== id; });
        var p = pById(id); if (!p) { if (H.prossimi.length !== np || H.guarda.length !== ng) bd(); return; }
        if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); sistemaCapi(); bd(); return; }
        p.via = true; delete H.prop[id];   // a partita iniziata resta nella sua squadra: se torna, rientra
        if (H.fase === "gioco") controllaTurno();
        bd();
      },
      onMsg: function (id, m) { azione(id, m); }
    };
    // (codice imposto, host di riserva e foto di chi tiene la partita: li fa il core. { ripresa: true } = gli amici non
    // tornano in saletta)
    var rete = prova ? { invia: function () {}, inviaVeloce: function () {}, chiudi: function () {}, lascia: function () {} }
      : SGNet.ospita(ID, callbacks, { ripresa: ripresa, keepalive: 10 });
    if (prova) setTimeout(function () { H.codice = "PROVA"; H.pronta = true; comincia(); }, 0);   // in prova niente saletta: si comincia subito
    // la mia stanza non c'è più (sono uscito, o il core mi ha fatto rientrare come giocatore perché la partita la tiene un
    // altro): da qui niente foto, niente timer, niente schermate
    function spento() {
      if (!ceduto && rete && rete._chiusa) { ceduto = true; clearTimeout(tAttesa); clearTimeout(tSosp); clearTimeout(tCless); clearTimeout(tAttesi); clearTimeout(tBotSq); }
      return ceduto;
    }
    // la partita com'è adesso, per riprenderla (t.ricorda): tutto H tranne gli avatar (li rimanda ognuno rientrando).
    // C'è anche la chiave del tabellone: resta sul mio telefono e va solo ai vice (mai nella foto). In saletta niente
    var ricordata = !!t.ripresa;   // (una ripresa vecchia che non vale più si scorda alla prima foto)
    function ricorda() {
      if (prova) return;
      if (H.fase !== "gioco" && H.fase !== "fine") { if (ricordata) { ricordata = false; t.ricorda(null); } return; }
      ricordata = true;
      t.ricorda(JSON.parse(JSON.stringify(H, function (k, v) { return k === "omino" ? undefined : v; })));
    }
    // la "foto" per tutti: SEMPRE con gli id; la chiave del tabellone MAI (va solo ai capi)
    function vm() {
      var fine = H.fase === "fine", r = [];
      for (var k = 0; k < H.nsq; k++) r.push(resto(k));
      var ora = Date.now(), att = null, cl = null;
      if (H.fase === "gioco" && H.attesa) att = { k: H.attesa.k, chi: H.attesa.chi || "", ms: Math.max(0, H.attesa.fino - ora), capo: H.attesa.capo ? 1 : 0, scad: H.attesa.scaduta ? 1 : 0, usc: H.attesa.usc ? 1 : undefined };
      // (⏸ ferma: l'host ha fermato la clessidra, ms = quanto mancava)
      // (⏳ la clessidra di sicurezza, con «Senza»: si vede solo nell'ultimo minuto)
      if (H.fase === "gioco" && H.cless && !H.attesa && !(H.cless.sic && !H.ferma && H.cless.resta == null && H.cless.fino - ora > SIC_VEDI * 1000)) cl = { ms: Math.max(0, H.cless.resta != null ? H.cless.resta : H.cless.fino - ora), p: H.cless.p, doppio: H.cless.doppio ? 1 : 0, ferma: H.ferma ? 1 : undefined };
      var pg = poolGruppo();
      return { fase: H.fase, codice: H.codice, pronta: H.pronta, nsq: H.nsq, gruppoN: pg.l.length, gruppoDa: pg.da, quante: H.quante, tempo: H.tempo || 0, tempoInd: H.tempoInd || 0, mazzo: mazzoDa(H.mazzo),
        ritmo: H.ritmo, vsBot: !!H.vsBot, serie: H.serie && H.serie.n ? { v: H.serie.v.slice(0, H.nsq), n: H.serie.n } : null, rivModo: H.rivModo || "capo",
        attesa: att, cless: cl, prossimi: (H.prossimi || []).map(function (p) { return { id: p.id, nome: p.nome }; }),
        // (fs = 📶 si sta ricollegando; gu = 👀 ha visto la mappa dei capi e guarda il resto della partita; esc = 🚪 è uscito apposta)
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, team: p.team, via: !!p.via, bot: p.bot ? 1 : undefined, omino: H.fase === "lobby" ? (p.omino || null) : undefined,
          fs: H.forse[p.id] && !p.via ? 1 : undefined, gu: p.gu && H.fase === "gioco" ? 1 : undefined, esc: p.via && H.esce[p.id] && H.fase === "gioco" ? 1 : undefined }; }),
        capo: H.capo.slice(0, H.nsq),
        tab: H.tab ? H.tab.map(function (c) { return { w: c.w, g: c.g, c: (c.g || fine) ? c.c : null, oro: (c.g || fine) && c.oro ? 1 : 0 }; }) : null, oro: H.oro,
        bid: H.bid, nt: H.nTurni || 0, turno: H.turno, passo: H.passo, indizio: H.indizio, tentativi: H.tentativi, girate: H.girate, prop: H.prop,
        storia: H.storia.slice(-8), log: (H.log || []).slice(-40), fuori: H.fuori.slice(), vince: H.vince, classifica: H.classifica, msg: H.msg, ultima: H.ultima, resto: r,
        hostId: H.hostId, sospeso: H.sospeso || null, guarda: (H.guarda || []).slice(),
        pres: H.fase === "gioco" ? H.pres || null : null,   // 🎬 la presentazione di questa partita (intera, solo i capi nuovi, niente)
        // 🤔 le parole pensate dai capi: MAI durante la partita (nemmeno all'altro capo), solo a partita finita
        intendi: !!H.intendi, cosa: fine ? H.cosa || null : null,
        // a partita finita: come è finita (💣 chi ha girato la parola nera…), i 🎭 titoli scherzosi (uno a testa, li decido io),
        // 🎯 i punti contro il Bot e il miglior indizio (per la 📸 foto della partita)
        fineCome: fine ? H.fineCome || null : null, titoli: fine ? H.titoli || null : null, punti: fine ? H.punti || null : null,
        migliore: fine ? H.migliore || null : null,
        progressiFine: fine ? H.progressi : null };
    }
    function progresso(id) {
      if (!H.progressi[id]) H.progressi[id] = { indizi: 0, paroleGiuste: 0, paroleOro: 0 };
      return H.progressi[id];
    }
    // 🎭 i numeri di ognuno in questa partita, per i titoli scherzosi di fine partita (non sono trofei)
    function stat(id) {
      H.st = H.st || {};
      if (!H.st[id]) H.st[id] = { giuste: 0, regali: 0, neutre: 0, oro: 0, nera: 0, passi: 0, segni: 0, indizi: 0, tInd: 0, nInd: 0 };
      return H.st[id];
    }
    // la prossima squadra ancora in gioco dopo k (per le scritte «tocca ai Blu»)
    function dopoDi(k) { for (var s = 1; s <= H.nsq; s++) { var x = (k + s) % H.nsq; if (H.fuori.indexOf(x) < 0) return x; } return k; }
    function privato(id, m) {
      if (id === IO) { if (m.t === "avviso") avviso(m.testo); return; }
      m.to = id; rete.inviaVeloce(m);
    }
    var chiaveHost = null;
    function chiave() { return H.tab ? H.tab.map(function (c) { return c.c; }) : null; }
    function mandaChiave(id) {
      if (!id || id === BOT_ID || H.fase !== "gioco") return;
      H.visto[id] = 1;   // 🗺️ ha visto la mappa: se poi non è più il capo, questa partita la guarda (non indovina)
      // int = gli indizi di questo capo per cui ha già detto (o saltato) le parole che intendeva: chi rientra non se lo vede richiedere
      // (anche l'host che fa il capo e ricarica la pagina, o il vice capo che prende la partita: c17)
      var int = []; (H.ind || []).forEach(function (I, x) { if (I.id === id && I.pensate) int.push(x); });
      if (id === IO) { chiaveHost = { bid: H.bid, col: chiave() }; int.forEach(function (x) { INTESI[H.bid + "|" + x] = 1; }); return; }
      privato(id, { t: "chiave", bid: H.bid, col: chiave(), int: int });
    }
    function mandaChiavi() { for (var k = 0; k < H.nsq; k++) mandaChiave(H.capo[k]); }
    // (i vice si scelgono prima di ricordare la partita: la copia parte già verso i capi)
    function bd() { if (spento()) return; var v = vm(); rete.invia({ t: "vm", vm: v }); disegna(t, v, cbHost); if (!prova) aggiornaVici(); ricorda(); if (prova) pianificaBot(); else puntoSala(); }
    // (c12) i vice (chi porta avanti la partita se sparisco, con la copia completa: chiave compresa) prima tra i capi, che la mappa
    // la conoscono già, e chi l'ha vista (👀); poi il core ci aggiunge i primi arrivati. (La copia e la chiave passano comunque sul
    // canale della stanza: le butta il telefono di chi non è il destinatario. Per chiuderla del tutto serve un canale privato in net.js)
    var viciK = null;
    function aggiornaVici() {
      if (!t.vici) return;
      var l = [], capi = H.capo.slice(0, H.nsq);
      // (i capi nell'ordine in cui sono arrivati, come i vice di sempre: il primo capo arrivato è il primo vice)
      H.players.forEach(function (p) { if (capi.indexOf(p.id) >= 0 && p.id !== IO && !p.bot && l.indexOf(p.id) < 0) l.push(p.id); });
      H.players.forEach(function (p) { if (p.gu && p.id !== IO && l.indexOf(p.id) < 0) l.push(p.id); });
      var k = l.join("|"); if (k === viciK) return;
      viciK = k; t.vici(l.length ? l : null);
    }
    // 🎮 nella Sala, a che punto è la partita (il riquadro «🎮 Si gioca a Parola d'ordine · 🔴 4 · 🔵 6 da trovare»)
    var NBSP = String.fromCharCode(160);   // (lo spazio che non va a capo)
    function puntoSala() {
      if (!t.aCheSiamo) return;
      var tx = "";
      if (H.fase === "gioco" && H.tab) {
        var vivi = [], fuori = [];
        for (var k = 0; k < H.nsq; k++) {
          var em = H.vsBot && k === 1 ? "🤖" : SQ[k].em;
          if (H.fuori.indexOf(k) >= 0) fuori.push(em + NBSP + "💣"); else vivi.push(em + NBSP + resto(k));
        }
        tx = vivi.join(NBSP + "·" + NBSP) + NBSP + "da" + NBSP + "trovare" + (fuori.length ? NBSP + "·" + NBSP + fuori.join(NBSP) : "");   // (spazi che non vanno a capo: nel riquadro della Sala la riga va a capo prima, tutta insieme)
      }
      t.aCheSiamo(tx);
    }

    // ----- le mosse (dell'host e degli ospiti passano tutte da qui) -----
    function azione(id, m) {
      if (!m || !m.t) return;
      var p = pById(id);
      if (m.t === "join") {
        prendiViste(m);
        var nuovo = { id: id, nome: String(m.nome || "Amico").slice(0, 16), omino: avatarValido(m.omino) };
        if (m.parole) nuovo.parole = leggiGruppo(m.parole).slice(0, MAX_AMICO);   // 📝 le parole che porta dal suo profilo (le vede solo l'host)
        var gia = (H.prossimi || []).some(function (x) { return x.id === id; });
        delete attesi[id]; delete H.forse[id];   // (dopo una ripresa: è rientrato)
        if (p) {   // rientra: è di nuovo nella sua squadra (col suo avatar e le sue parole)
          // 🗺️ ha visto la mappa dei capi (era il capo) e intanto il capo è diventato un altro: il resto della partita lo guarda
          // (non indovina e non fa il capo); alla prossima partita gioca come sempre. Se invece è ancora lui il capo, riprende
          if (H.fase === "gioco" && H.visto[id] && H.capo[p.team] !== id && !p.bot) p.gu = 1;
          if (p.via && !p.gu) delete H.salta[p.team];
          p.via = false; if (!p.omino && nuovo.omino) p.omino = nuovo.omino; if (nuovo.parole) p.parole = nuovo.parole;
          delete H.esce[id];
        }
        else if (gia) {   // aspetta già la prossima partita (c15: dopo una ricarica dell'host l'avatar torna col suo "join")
          var x = H.prossimi.filter(function (q) { return q.id === id; })[0];
          if (x) { if (nuovo.omino) x.omino = nuovo.omino; if (nuovo.parole) x.parole = nuovo.parole; }
        }
        else if (H.guarda.indexOf(id) >= 0 || (t.puoSedersi && !t.puoSedersi(id, nuovo.nome))) {   // nella Sala gioca solo chi è stato scelto: gli altri guardano
          if (H.guarda.indexOf(id) < 0) H.guarda.push(id);
          rete.inviaVeloce({ t: "omini", omini: omini() }); bd(); return;
        }
        else if (H.players.length + H.prossimi.length >= MAX) { privato(id, { t: "piena" }); return; }   // la stanza è piena: glielo dico
        else if (H.fase === "fine") H.prossimi.push(nuovo);   // partita appena finita: entra nella prossima
        else {
          p = nuovo; p.team = piuPiccola();
          H.players.push(p);
          delete H.salta[p.team];   // (c16) la sua squadra non è più da saltare: c'è di nuovo chi gioca
        }
        sistemaCapi();
        if (H.fase === "gioco") controllaTurno();
        rete.inviaVeloce({ t: "omini", omini: omini() });
        bd();   // anche se c'era già: rimanda la foto (serve a chi si ricollega)
        if (p && H.fase === "gioco" && H.capo.indexOf(id) >= 0) mandaChiave(id);
        return;
      }
      if (!p) return;
      if (m.t === "chiedi_chiave") { if (H.fase === "gioco" && H.capo[p.team] === id) mandaChiave(id); return; }
      if (H.fase === "lobby") {
        if (p.bot) return;
        if (m.t === "squadra" && +m.s >= 0 && +m.s < H.nsq && !H.vsBot) { p.team = +m.s; sistemaCapi(); bd(); }
        else if (m.t === "capo" && !(H.vsBot && p.team !== 0)) { H.capo[p.team] = id; bd(); }
        else if (m.t === "mischia" && id === IO && !H.vsBot) mischia();
        else if (m.t === "vsbot" && id === IO && !prova) mettiBot(!!m.si);   // 🤖 «Siete in 3: giocate contro il Bot» (o di nuovo a squadre)
        return;
      }
      // a fine partita l'host sceglie come si rifanno le squadre alla rivincita
      if (m.t === "rivmodo") {
        if (id !== IO || H.fase !== "fine" || ["capo", "stessi", "caso"].indexOf(m.v) < 0) return;
        H.rivModo = m.v; bd(); return;
      }
      // (fino al 21 ott 2026 c'era «⏩ Avanti» sotto «🤔 Cosa intendevi?», messaggio "rivisto": ora la fine non aspetta nessuno)
      // 🚪 «Esci» toccato apposta (non la rete che salta, non WhatsApp): il telefono lo dice prima di uscire. Se era il capo, i
      // compagni vedono SUBITO «👑 Faccio io il capo» (decidono loro: mai cambiato da solo). Il messaggio può arrivare anche dopo
      // che il core l'ha già dato per uscito (onAddio): vale lo stesso
      if (m.t === "esco") {
        if (H.fase !== "gioco" || id === IO || H.esce[id]) return;
        H.esce[id] = 1;
        scrivi({ t: "sis", testo: "🚪 " + p.nome + (H.capo[p.team] === id && H.fuori.indexOf(p.team) < 0 ? ", il capo dei " + SQ[p.team].nome + "," : "") + " ha lasciato la partita" });
        if (p.via && H.capo[p.team] === id) controllaTurno();
        bd(); return;
      }
      if (H.fase !== "gioco" || p.via) return;
      if (m.t === "chiudi" && id === IO) return chiudiPartita();   // 🏁 solo l'host: finisce qui, vince chi ha meno parole da trovare
      // ⏸ l'host tocca la clessidra: si ferma per tutti (la pizza, il citofono); un altro tocco la fa ripartire da dove era
      if (m.t === "pausa" && id === IO) {
        if (!H.tempo && !H.tempoInd && !(H.cless && H.cless.sic)) return;   // (con «Senza» si ferma solo la clessidra dell'ultimo minuto)
        H.ferma = !H.ferma;
        scrivi({ t: "sis", testo: H.ferma ? "⏸ " + p.nome + " ha fermato la clessidra" : "▶ La clessidra riparte" });
        oraClessidra(); bd(); return;
      }
      // 🤔 il capo dice (di nascosto) quali parole intendeva col suo indizio: le tiene solo l'host, si scoprono a fine partita
      if (m.t === "intendo") {
        var I = (H.ind || [])[Math.floor(+m.x)];
        if (!H.intendi || !I || I.id !== id || I.pensate) return;   // una volta sola per indizio
        if (m.salta) I.pensate = [];
        else {
          var max = I.n > 0 ? I.n : 9, l = [];
          [].concat(m.l || []).forEach(function (i) { i = Math.floor(+i); if (H.tab[i] && H.tab[i].c === I.k && (!H.tab[i].g || I.tocchi.some(function (x) { return x.i === i; })) && l.indexOf(i) < 0 && l.length < max) l.push(i); });
          if (!l.length) return;
          I.pensate = l;
        }
        // (nella foto solo «ha già risposto», mai quali: così il capo che ricarica, o il vice, non se lo vede richiedere)
        if (H.indizio && H.indizio.x === Math.floor(+m.x)) H.indizio.pen = 1;
        ricorda(); return;
      }
      var miaSquadra = p.team === H.turno, sonoCapo = H.capo[p.team] === id;
      if (p.gu) return;   // 👀 ha visto la mappa: questa partita la guarda
      // a partita iniziata: solo se il capo della squadra non c'è più e la squadra l'ha aspettato 3 minuti, oppure SUBITO se il capo
      // è uscito apposta (🚪 Esci). Mai mentre la sua squadra sta indovinando (l'indizio c'è già: il capo serve al prossimo turno)
      if (m.t === "capo") {
        if (capoVivo(p.team) || H.fuori.indexOf(p.team) >= 0 || attivi(p.team).length < 2) return;
        var usc = capoUscito(p.team) && !(miaSquadra && H.passo === "indovina");
        if (!usc && !(H.attesa && H.attesa.k === p.team && H.attesa.capo && H.attesa.scaduta)) return;
        H.capo[p.team] = id; delete H.prop[id]; mandaChiave(id); H.msg = p.nome + " fa il capo dei " + SQ[p.team].nome + ".";
        scrivi({ t: "sis", testo: "👑 " + p.nome + " fa il capo dei " + SQ[p.team].nome });
        controllaTurno(); bd(); return;
      }
      if (m.t === "indizio") {
        if (!miaSquadra || !sonoCapo || H.passo !== "indizio") return;
        var n = Math.floor(+m.n); if (!(n >= 0 && n <= 9)) return;
        var zero = n === 0 && !!m.z ? 1 : 0;   // «0»: nessuna parola della squadra c'entra (tentativi liberi come con ∞)
        var err = erroreIndizio(m.parola, H.tab);
        if (err) { privato(id, { t: "avviso", testo: err }); return; }
        var parola = pulisciIndizio(m.parola);
        H.ind = H.ind || [];
        H.indizio = { parola: parola, n: n, k: H.turno, id: id, nome: p.nome, giuste: 0, x: H.ind.length };
        if (zero) H.indizio.z = 1;
        var I = { k: H.turno, p: parola, n: n, id: id, nome: p.nome, tocchi: [], pensate: null };
        if (zero) I.z = 1;
        // 🤔 le parole a cui pensava, segnate dal capo MENTRE scriveva (le tiene solo l'host, come sempre: si scoprono a fine turno
        // quelle trovate e a fine partita tutte). Con lo «0» non ce ne sono. Se non ne ha segnate, gliele chiede dopo come prima
        if (zero) I.pensate = [];
        else if (H.intendi && m.l) {
          var lp = [];
          [].concat(m.l).forEach(function (i) { i = Math.floor(+i); if (H.tab[i] && H.tab[i].c === H.turno && !H.tab[i].g && lp.indexOf(i) < 0 && lp.length < 9) lp.push(i); });
          if (lp.length) I.pensate = lp;
        }
        if (I.pensate) H.indizio.pen = 1;   // (nella foto solo «non chiedergliele», mai quali)
        H.ind.push(I);
        H.cless = null; clearTimeout(tCless);
        progresso(id).indizi++;
        // 🎭 quanto ci ha pensato il capo (il primo indizio della partita no: c'è la presentazione)
        var sI = stat(id); sI.indizi++;
        if (H.storia.length && H.indDa && !H.attesa) { sI.tInd += Math.max(0, Math.min(600000, Date.now() - H.indDa)); sI.nInd++; }
        if (!sI.osa || forza(n, zero) > forza(sI.osa.n, sI.osa.z)) sI.osa = { p: parola, n: n, z: zero || undefined };   // 🎲 l'indizio più audace
        H.tentativi = n === 0 ? 99 : n + 1; H.girate = 0; H.passo = "indovina"; H.prop = {}; H.msg = "";
        H.storia.push({ k: H.turno, parola: parola, n: n, z: zero || undefined }); oraClessidra();   // ⏳ (se accesa) la clessidra di chi indovina
        scrivi({ t: "ind", k: H.turno, id: id, nome: p.nome, p: parola, num: n, z: zero || undefined });
        bd(); return;
      }
      if (!miaSquadra || sonoCapo || H.passo !== "indovina" || H.sospeso) return;   // mentre una parola è in sospeso non si tocca niente
      // i segni: un tocco segna la parola (proponi), un altro tocco toglie il segno (togli); si gira col tasto «👆 Gira» (gira)
      if (m.t === "proponi") {
        var i = Math.floor(+m.i);
        if (i === -1) delete H.prop[id];   // (togli tutti i miei segni)
        else if (H.tab[i] && !H.tab[i].g) {   // ognuno può segnare più parole: si aggiungono (al massimo 9; l'ultima è quella che «👆 Gira» scopre)
          var mie = (H.prop[id] || []).filter(function (x) { return x !== i && H.tab[x] && !H.tab[x].g; });
          // (🎭 «Il consigliere»: le PAROLE segnate, ognuna una volta sola: togliere e rimettere il segno non conta di più)
          var sS = stat(id); sS.viste = sS.viste || [];
          if (sS.viste.indexOf(i) < 0) { sS.viste.push(i); sS.segni++; }
          mie.push(i); H.prop[id] = mie.slice(-9);
        }
        bd(); return;
      }
      if (m.t === "togli") {
        var it = Math.floor(+m.i), l0 = H.prop[id] || [];
        if (l0.indexOf(it) < 0) return;
        var l1 = l0.filter(function (x) { return x !== it; });
        if (l1.length) H.prop[id] = l1; else delete H.prop[id];
        bd(); return;
      }
      if (m.t === "gira") { sospendi(Math.floor(+m.i), id); return; }
      if (m.t === "passo" && H.girate >= 1) { H.msg = p.nome + " passa la mano."; stat(id).passi++; scrivi({ t: "passo", k: p.team, id: id, nome: p.nome, dopo: dopoDi(p.team) }); fineTurno(); }
    }
    function mischia(zitto) {
      var tutti = mescola(H.players.filter(function (p) { return !p.via; }));
      tutti.forEach(function (p, i) { p.team = i % H.nsq; });
      H.capo = [null, null, null]; sistemaCapi(); azzeraSerie();   // squadre nuove: la serata a squadre riparte da 0 – 0
      if (!zitto) bd();
    }

    // ----- la partita -----
    function pronti() {
      if (H.vsBot) return membri(0).length >= 2;   // 🤖 contro il Bot: basta un capo e uno che indovina
      if (presenti().length < (H.nsq === 3 ? 6 : MIN)) return false;
      for (var k = 0; k < H.nsq; k++) if (membri(k).length < 2) return false;
      return true;
    }
    function comincia() {
      if (H.fase !== "lobby" || !pronti()) return;
      sistemaCapi();
      H.progressi = {};
      // 25 parole: qualcuna del gruppo (se ci sono) e le altre dal mazzo scelto (se non bastano, dal classico),
      // senza doppioni, senza due parole con la stessa radice (PESCA e PESCE, BANCO e BANCA) e senza due «sorelle»
      // (PIZZA e PIZZERIA, BOSCO e FORESTA: window.SG_ORDINE_SORELLE)
      var usate = {}, parole = [], tot = H.nparole || 25, sor = sorelle();
      function metti(w) {
        w = String(w).toUpperCase(); var r = radice(w), gs = sor[norm(w)] || [];
        if (parole.length >= tot || usate[norm(w)] || usate["r" + r]) return;
        if (gs.some(function (g) { return usate["s" + g]; })) return;
        usate[norm(w)] = 1; usate["r" + r] = 1; gs.forEach(function (g) { usate["s" + g] = 1; }); parole.push(w);
      }
      var u = leggiUscite(), pg = poolGruppo().l;
      mescola(pg).slice(0, quanteN(H.quante, tot)).forEach(metti);   // 📝 le parole vostre: 5, 10, metà o tutte
      var nGruppo = parole.length;
      primaLeNuove(mazzo(H.mazzo) || [], u, tot).forEach(metti);   // 🔁 prima quelle che stasera non sono ancora uscite
      primaLeNuove(elenco(), u, tot).forEach(metti);
      var ora = Date.now(); parole.slice(nGruppo).forEach(function (w) { u[norm(w)] = ora; });
      salvaUscite(u);
      parole = mescola(parole);
      var d = DIVISIONE[H.nparole || 25][H.nsq], primo = H.vsBot ? 0 : Math.floor(Math.random() * H.nsq), colori = [];
      d.sq.forEach(function (q, j) { var k = (primo + j) % H.nsq; for (var x = 0; x < q; x++) colori.push(k); });
      for (var x = 0; x < d.neutre; x++) colori.push("n");
      colori.push("x");
      colori = mescola(colori);
      H.tab = parole.map(function (w, i) { return { w: w, c: colori[i], g: false }; });
      if (H.oro) {   // la parola d'oro: una di nessuno, segreta a tutti (anche ai capi)
        var neutre = []; H.tab.forEach(function (c, i) { if (c.c === "n") neutre.push(i); });
        if (neutre.length) H.tab[neutre[Math.floor(Math.random() * neutre.length)]].oro = true;
      }
      H.bid = 1 + Math.floor(Math.random() * 1e9); H.turno = primo; H.passo = "indizio"; H.indizio = null; H.tentativi = 0; H.girate = 0;
      H.prop = {}; H.storia = []; H.fuori = []; H.vince = -1; H.classifica = null; H.ultima = null; H.nGirate = 0;
      H.salta = {}; H.nTurni = 0; H.attesa = null; H.cless = null; H.migliore = null; H.ind = []; H.cosa = null; H.rivedi = null;
      H.st = {}; H.titoli = null; H.fineCome = null; H.punti = null; H.indDa = Date.now();
      H.esce = {}; H.visto = {}; H.ferma = false; H.players.forEach(function (p) { delete p.gu; });   // (una partita nuova: chi guardava gioca)
      H.msg = "Cominciano i " + SQ[primo].nome + "!";
      H.log = []; H.logN = 0; scrivi({ t: "via", k: primo });
      // 🎬 la presentazione (p10): intera solo alla prima partita di questa stanza; alla rivincita solo i capi nuovi, o niente se
      // i capi sono gli stessi. Il primo indizio aspetta che finisca: la clessidra parte quando il tabellone si vede (p13)
      H.nPart = (H.nPart || 0) + 1;
      var nuovi = [];
      for (var kq = 0; kq < H.nsq; kq++) if (!(H.vsBot && kq === 1) && H.capiPrima && H.capiPrima[kq] !== H.capo[kq]) nuovi.push(kq);
      H.pres = H.nPart === 1 ? { t: "tutta" } : nuovi.length ? { t: "capi", k: nuovi } : null;
      H.capiPrima = H.capo.slice();
      H.presFino = Date.now() + durataPres(H.pres, H.nsq, H.vsBot);
      H.fase = "gioco"; chiaveHost = null;
      mandaChiavi(); controllaTurno(); bd();
    }
    // la suspense: la parola scelta resta "in sospeso" qualche secondo (sui telefoni: vignetta di chi la dice, casella che trema,
    // il pubblico che fa "ooooh"), poi si scopre. La decide l'host, così il colore non viaggia prima del tempo.
    // 🎬 Show: la suspense lunga solo sulle parole che contano (la prima di ogni indizio, l'ultimo tentativo, l'ultima parola che
    // manca per vincere); sulle altre un attimo, così quando la squadra è sicura il ritmo non cala. ⚡ Veloce: sempre un attimo.
    // (Non dipende MAI dal colore della parola: una suspense lunga non deve far capire niente)
    var SOSPENSE_MS = 2300, SOSPENSE_BREVE = 800, SOSPENSE_VELOCE = 650, SOSPENSE_BOT = 450, tSosp = null;
    function sospendi(i, id) {
      var c = H.tab[i]; if (!c || c.g || H.sospeso) return;
      H.nSosp = (H.nSosp || 0) + 1;
      var lungo = H.ritmo !== "veloce" && (H.girate === 0 || (H.tentativi > 0 && H.tentativi < 99 && H.tentativi === 1) || resto(H.turno) === 1);
      if (id === BOT_ID) lungo = H.ritmo !== "veloce" && resto(1) <= 2;   // 🤖 il Bot: suspense solo quando sta per vincere
      // (🤖 il Bot scopre la sua parola in circa un secondo, col tabellone in vista: p14)
      var ms = lungo ? SOSPENSE_MS : id === BOT_ID ? SOSPENSE_BOT : H.ritmo === "veloce" ? SOSPENSE_VELOCE : SOSPENSE_BREVE;
      H.sospeso = { i: i, id: id, k: H.turno, n: H.nSosp, lungo: lungo ? 1 : 0 };   // gli altri segni restano: si può continuare con quelle
      bd();
      clearTimeout(tSosp); tSosp = setTimeout(rivela, ms);
    }
    function rivela() {
      var s = H.sospeso; if (!s || spento()) return;
      H.sospeso = null;
      if (H.fase !== "gioco" || H.turno !== s.k) return bd();
      gira(s.i, s.id);
    }
    function togliSegno(i) {   // la parola girata non è più segnata da nessuno (le altre restano)
      Object.keys(H.prop).forEach(function (id) { var l = (H.prop[id] || []).filter(function (x) { return x !== i; }); if (l.length) H.prop[id] = l; else delete H.prop[id]; });
    }
    function gira(i, id) {
      var c = H.tab[i]; if (!c || c.g) return;
      var k = H.turno, p = pById(id);
      c.g = true; H.girate++; togliSegno(i);
      var I = H.indizio && H.indizio.k === k && H.ind ? H.ind[H.indizio.x] : null;
      if (I) I.tocchi.push({ i: i, c: c.c, oro: c.oro ? 1 : 0 });   // 🤔 le parole toccate con questo indizio (per «Cosa intendevi?»)
      if (p && !(H.vsBot && id === BOT_ID)) {   // per i trofei: le parole della propria squadra e la parola d'oro (🤖 il Bot no)
        var pg = progresso(id);
        if (c.c === p.team) pg.paroleGiuste++;
        if (c.oro) pg.paroleOro++;
        var sg = stat(id);   // 🎭 e per i titoli scherzosi
        if (c.c === k) sg.giuste++; else if (c.oro) sg.oro++; else if (c.c === "n") sg.neutre++; else if (c.c === "x") { sg.nera = 1; sg.neraW = c.w; } else sg.regali++;
        if (c.oro) sg.oroW = c.w;
      }
      if (c.c === k && H.indizio) {   // per il riepilogo finale: l'indizio che ha fatto trovare più parole
        H.indizio.giuste = (H.indizio.giuste || 0) + 1;
        if (!H.migliore || H.indizio.giuste > H.migliore.giuste) H.migliore = { nome: H.indizio.nome, p: H.indizio.parola, n: H.indizio.n, z: H.indizio.z, giuste: H.indizio.giuste };
      }
      H.ultima = { i: i, k: k, c: c.c, oro: c.oro ? 1 : 0, n: ++H.nGirate };
      var chi = p ? p.nome : SQ[k].nome;
      // la riga della chat; per la scritta grande sopra il tabellone ci aggiungo cosa succede dopo: dopo = la squadra che tocca
      // adesso (se il turno passa), fin = finiti i tentativi, r = quante parole mancano ancora al Bot
      var e = { t: "gira", k: k, id: id, nome: chi, w: c.w, c: c.c, oro: c.oro ? 1 : 0 };
      scrivi(e);
      if (c.c === "x") {   // la parola nera
        H.fuori.push(k);
        H.msg = "💣 " + chi + " ha girato la parola nera: i " + SQ[k].nome + " " + (H.nsq === 2 ? "perdono!" : "sono fuori!");
        var v = vive();
        if (v.length === 1) { H.fineCome = { t: "nera", k: k, id: id, nome: chi, w: c.w }; return fine(v[0]); }   // 💣 «Vincono i Rossi: Marco ha girato la parola nera!»
        e.dopo = dopoDi(k);
        // 💣 a 3 squadre la partita va avanti: una parola di nessuno ancora coperta diventa la NUOVA parola nera (deciso dal
        // proprietario il 22 ott 2026: il pericolo resta fino alla fine). I capi la vedono sulla mappa col teschio (la chiave
        // nuova va solo a loro), gli altri leggono «💣 Attenti: c'è una nuova parola nera!»
        if (nuovaNera() >= 0) { e.nn = 1; scrivi({ t: "sis", testo: "💣 Attenti: c'è una nuova parola nera!" }); mandaChiavi(); }
        return fineTurno();
      }
      if (typeof c.c === "number" && H.fuori.indexOf(c.c) < 0 && resto(c.c) === 0) {   // girata l'ultima parola di una squadra: vince lei
        H.fineCome = { t: c.c === k ? "tutte" : "regalo", k: k, id: id, nome: chi, w: c.w };   // (regalo: l'ha girata un'altra squadra)
        return fine(c.c);
      }
      if (H.vsBot && k === 1) { H.msg = "🤖 " + chi + " scopre " + c.w + ": gliene mancano " + resto(1) + "."; e.r = resto(1); e.dopo = dopoDi(1); return fineTurno(); }   // il Bot ha fatto la sua mossa
      if (c.c === k) {
        H.tentativi--; H.msg = "✅ " + c.w + ": giusta!";
        if (H.tentativi <= 0) { H.msg = "✅ " + c.w + ": giusta! Finiti i tentativi."; e.fin = 1; e.dopo = dopoDi(k); return fineTurno(); }
        bd(); return;
      }
      if (c.oro) { H.msg = "⭐ " + c.w + ": la parola d'oro! I " + SQ[k].nome + " continuano a indovinare."; bd(); return; }   // si va avanti con lo stesso indizio, senza perdere un tentativo
      H.msg = c.c === "n" ? "😐 " + c.w + ": di nessuno. Tocca agli altri." : "😬 " + c.w + ": era dei " + SQ[c.c].nome + "!";
      e.dopo = dopoDi(k);
      fineTurno();
    }
    // la nuova parola nera: a caso tra quelle di nessuno ancora coperte, non la parola d'oro se ce n'è un'altra (se resta solo la
    // d'oro, diventa nera lei e la parola d'oro non c'è più). Nessuna parola di nessuno coperta: niente nuova nera (-1)
    function nuovaNera() {
      var l = [], oro = -1;
      H.tab.forEach(function (c, i) { if (c.c === "n" && !c.g) { if (c.oro) oro = i; else l.push(i); } });
      if (!l.length && oro >= 0) l.push(oro);
      if (!l.length) return -1;
      var j = l[Math.floor(Math.random() * l.length)];
      H.tab[j].c = "x"; delete H.tab[j].oro;
      return j;
    }
    function nuovoTurno(k2) {   // tocca alla squadra k2: si riparte dall'indizio
      H.indizio = null; H.prop = {}; H.passo = H.vsBot && k2 === 1 ? "bot" : "indizio"; H.girate = 0; H.tentativi = 0;
      H.turno = k2; H.nTurni = (H.nTurni || 0) + 1; H.attesa = null; H.indDa = Date.now();
    }
    // 💭 a fine turno: le parole a cui pensava il capo e che la squadra ha trovato («Paky pensava a: ONDA ✅ SALE ✅ · 1 🤫»).
    // Quelle non trovate restano segrete (sono parole della squadra ancora coperte): si scoprono a fine partita in «Cosa intendevi?»
    function pensavaA() {
      var I = H.intendi && H.indizio && H.ind ? H.ind[H.indizio.x] : null;
      if (!I || !I.pensate || !I.pensate.length || I.detto || H.fase !== "gioco") return;
      I.detto = 1;
      var ok = I.pensate.filter(function (i) { return I.tocchi.some(function (x) { return x.i === i; }); });
      scrivi({ t: "pens", k: I.k, id: I.id, nome: I.nome, p: I.p, ok: ok.map(function (i) { return H.tab[i].w; }), nasc: I.pensate.length - ok.length });
    }
    // 🤖 il turno del Bot (contro il Bot): un attimo (si legge «✋ Passate · Tocca a Matt»), poi scopre una sua parola a caso:
    // in tutto circa un secondo, col tabellone sempre in vista (fino al 22 ott 2026 erano 8 secondi a ogni giro: p14)
    var tBotSq = null;
    function turnoBot() {
      clearTimeout(tBotSq); tBotSq = null;
      if (spento() || !H.vsBot || H.fase !== "gioco" || H.turno !== 1 || H.passo !== "bot" || H.sospeso) return;
      tBotSq = setTimeout(function () {
        tBotSq = null;
        if (spento() || H.fase !== "gioco" || H.turno !== 1 || H.passo !== "bot" || H.sospeso) return;
        var sue = []; H.tab.forEach(function (c, i) { if (c.c === 1 && !c.g) sue.push(i); });
        if (!sue.length) return fine(1);
        sospendi(sue[Math.floor(Math.random() * sue.length)], BOT_ID);
      }, H.ritmo === "veloce" ? 450 : 650);
    }
    function fineTurno() {
      pensavaA();
      var k2 = H.turno;
      for (var s = 1; s <= H.nsq; s++) { var x = (H.turno + s) % H.nsq; if (H.fuori.indexOf(x) < 0) { k2 = x; break; } }
      nuovoTurno(k2);
      controllaTurno(); bd();
    }
    // Chi serve alla squadra di turno per andare avanti ADESSO ("" = c'è tutto):
    // per l'indizio servono il capo e almeno uno che poi indovini; per indovinare basta uno che indovina
    // (il capo non serve più: l'indizio l'ha già dato).
    function manca(k) {
      var m = attivi(k), altri = m.filter(function (p) { return p.id !== H.capo[k]; }).length;
      if (H.passo === "indovina") return altri >= 1 ? "" : "indovino";
      if (!capoVivo(k)) return "capo";
      return altri >= 1 ? "" : "indovino";
    }
    function chiManca(k, cosa) {   // i nomi di chi aspettiamo (per la scritta "Aspettiamo Giulia…")
      if (cosa === "capo") { var c = pById(H.capo[k]); return c ? c.nome : "il capo"; }
      var via = H.players.filter(function (p) { return p.team === k && p.via && p.id !== H.capo[k]; }).map(function (p) { return p.nome; });
      return via.length ? via.slice(0, 2).join(" e ") : "i compagni";
    }
    // Se manca qualcuno (es. è andato su WhatsApp) si aspetta, e tutti vedono chi e per quanto ("⏳ Aspettiamo Giulia… 0:45").
    // Se manca il CAPO lo si aspetta e basta (deciso dal proprietario il 20 ott 2026: «non ha senso che il capo diventi un altro»):
    // niente capo nuovo da solo. Dopo 3 minuti, se non è tornato, i compagni vedono «👑 Faccio io il capo» (lo decidono loro);
    // se in squadra non c'è nessuno che possa prendere il suo posto, tocca alla squadra dopo.
    // Se manca chi indovina, scaduto il tempo tocca alla squadra dopo, e da lì in poi i turni di quella squadra si saltano subito
    // finché non torna qualcuno (niente attese a ogni giro). La scadenza sta nella partita, così vale anche se intanto cambia l'host.
    var ATTESA_SQUADRA = 60000, ATTESA_INDOVINO = 30000, ATTESA_CAPO = 180000, tAttesa = null;
    function controllaTurno() {
      clearTimeout(tAttesa); tAttesa = null;
      if (H.fase !== "gioco") { H.attesa = null; H.cless = null; clearTimeout(tCless); return; }
      if (H.vsBot && H.turno === 1) { H.attesa = null; H.cless = null; clearTimeout(tCless); return turnoBot(); }   // 🤖 tocca al Bot: non aspetta nessuno
      var k = H.turno, cosa = manca(k);
      if (!cosa) { H.attesa = null; return oraClessidra(); }
      H.cless = null; clearTimeout(tCless);   // la clessidra riparte da capo quando la squadra è di nuovo al completo
      var m = attivi(k), puoCapo = cosa === "capo" && m.length >= 2;
      if (H.salta[k] && !puoCapo) return salta(k);
      if (!H.attesa || H.attesa.k !== k || H.attesa.passo !== H.passo || H.attesa.n !== H.nTurni || !!H.attesa.capo !== (cosa === "capo"))
        H.attesa = { k: k, passo: H.passo, n: H.nTurni, capo: cosa === "capo" ? 1 : 0,
          fino: Date.now() + (cosa === "capo" ? ATTESA_CAPO : cosa === "indovino" && H.passo === "indovina" ? ATTESA_INDOVINO : ATTESA_SQUADRA) };
      // 🚪 il capo è uscito apposta: niente 3 minuti, i compagni possono subito fare loro il capo (o, se non c'è chi, tocca ai prossimi)
      if (cosa === "capo" && capoUscito(k) && !H.attesa.usc) { H.attesa.usc = 1; H.attesa.fino = Date.now(); }
      H.attesa.chi = chiManca(k, cosa);
      function riprova(ms) { tAttesa = setTimeout(function () { if (!spento()) { controllaTurno(); bd(); } }, ms); }
      if (Date.now() < H.attesa.fino) { riprova(H.attesa.fino - Date.now() + 50); return; }
      if (puoCapo) { H.attesa.scaduta = 1; return; }   // il capo non torna: si aspetta ancora, i compagni possono fare loro il capo
      H.salta[k] = 1;
      salta(k);
    }
    function salta(k) {   // la squadra k non può giocare: tocca alla prossima che può
      for (var s = 1; s < H.nsq; s++) {
        var k2 = (k + s) % H.nsq;
        if (H.fuori.indexOf(k2) >= 0 || attivi(k2).length < 2) continue;
        pensavaA();
        H.msg = "⏭️ Ai " + SQ[k].nome + " manca qualcuno: tocca ai " + SQ[k2].nome + ".";
        scrivi({ t: "sis", testo: "⏭️ Ai " + SQ[k].nome + " manca qualcuno: tocca ai " + SQ[k2].nome, ban: ["⏭️ Ai " + SQ[k].nome + " manca qualcuno", "Tocca ai " + SQ[k2].nome], k: k2 });
        nuovoTurno(k2);
        return controllaTurno();
      }
      // nessuna squadra può giocare: si aspetta ancora (l'host può chiudere la partita)
      if (!H.attesa) H.attesa = { k: k, passo: H.passo, n: H.nTurni, chi: chiManca(k, manca(k)) };
      H.attesa.fino = Date.now() + 30000;
      tAttesa = setTimeout(function () { if (!spento()) { controllaTurno(); bd(); } }, 30050);
    }
    // ⏳ le clessidre (se l'host le ha accese): quella del capo per l'indizio e quella della squadra per indovinare.
    // Il primo indizio della partita ha il tempo doppio (anche per chi indovina). Allo scadere il turno passa da solo
    var tCless = null;
    // ⏳ «Senza» tempo non vuol dire una partita ferma per sempre (ripasso del 16 dic 2026: un capo che non scriveva più ha
    // tenuto fermi 10 amici per 2 minuti e mezzo, e sarebbe andata avanti così. Regola fissa: online nessuna schermata resta
    // ferma). Senza clessidra non si vede niente per 3 minuti; poi compare la clessidra dell'ultimo minuto e, se non succede
    // niente, il turno passa come con le clessidre. Il primo indizio non ha il tempo doppio (3 minuti bastano a tutti)
    var SIC_TOT = 240, SIC_VEDI = 60, tSicVedi = null;
    function oraClessidra() {
      clearTimeout(tCless); tCless = null; clearTimeout(tSicVedi); tSicVedi = null;
      var p = H.passo, sec = p === "indizio" ? H.tempo : p === "indovina" ? H.tempoInd : 0, sic = false;
      if (!sec && !prova && (p === "indizio" || p === "indovina")) { sec = SIC_TOT; sic = true; }
      if (!sec || H.fase !== "gioco") { H.cless = null; return; }
      // 🎬 durante la presentazione il tabellone non si vede: la clessidra parte dopo, quando torna in vista (p13)
      if (H.presFino && Date.now() < H.presFino - 50 && !H.cless) {
        tCless = setTimeout(function () { tCless = null; if (!spento() && H.fase === "gioco" && !H.cless) { oraClessidra(); bd(); } }, H.presFino - Date.now() + 30);
        return;
      }
      var doppio = !sic && H.storia.length === (p === "indizio" ? 0 : 1);
      var key = H.turno + "|" + H.nTurni + "|" + p;
      if (!H.cless || H.cless.key !== key) H.cless = { key: key, p: p, doppio: doppio, fino: Date.now() + sec * (doppio ? 2 : 1) * 1000, sic: sic ? 1 : undefined };
      // (la clessidra di sicurezza compare da sola all'ultimo minuto: una foto nuova in quel momento)
      if (H.cless.sic && !H.ferma) { var vedi = H.cless.fino - SIC_VEDI * 1000 - Date.now(); if (vedi > 0) tSicVedi = setTimeout(function () { tSicVedi = null; if (!spento() && H.fase === "gioco" && H.cless && H.cless.key === key) bd(); }, vedi + 40); }
      // ⏸ ferma (l'host l'ha toccata): resta quello che mancava, niente scadenza. Riparte da lì (anche dopo una ricarica: resta)
      if (H.ferma) { if (H.cless.resta == null) H.cless.resta = Math.max(0, H.cless.fino - Date.now()); return; }
      if (H.cless.resta != null) { H.cless.fino = Date.now() + H.cless.resta; delete H.cless.resta; }
      tCless = setTimeout(function scade() {
        tCless = null;
        if (spento() || H.fase !== "gioco" || !H.cless || H.cless.key !== H.turno + "|" + H.nTurni + "|" + H.passo) return;
        if (H.sospeso) { tCless = setTimeout(scade, 300); return; }   // c'è una parola in sospeso: prima si scopre
        // (ban = la scritta grande sopra il tabellone: cosa è successo e a chi tocca)
        var dopo = H.vsBot && H.turno === 0 ? "Tocca a " + (pById(BOT_ID) || { nome: "Bot" }).nome : "Tocca ai " + SQ[dopoDi(H.turno)].nome;
        if (H.passo === "indizio") {
          H.msg = "⏳ Tempo scaduto per i " + SQ[H.turno].nome + "!";
          scrivi({ t: "sis", testo: "⏳ Tempo scaduto per il capo dei " + SQ[H.turno].nome, ban: ["⏳ Tempo scaduto!", dopo], k: H.turno });
        } else {
          H.msg = "⏳ Tempo scaduto: i " + SQ[H.turno].nome + " si fermano qui!";
          scrivi({ t: "sis", testo: "⏳ Tempo scaduto per i " + SQ[H.turno].nome, ban: ["⏳ Tempo scaduto!", dopo], k: H.turno });
        }
        fineTurno();
      }, Math.max(0, H.cless.fino - Date.now()) + 50);
    }
    // 🏁 l'host chiude la partita (es. una squadra non c'è più): vince chi ha meno parole da trovare
    function chiudiPartita() {
      var v = vive(); if (!v.length) return;
      v.sort(function (a, b) { return resto(a) - resto(b) || membri(b).length - membri(a).length; });
      scrivi({ t: "sis", testo: "🏁 L'host ha chiuso la partita" });
      H.fineCome = { t: "chiusa" };
      fine(v[0], "🏁 Partita chiusa: vincono i " + SQ[v[0]].nome + " (meno parole da trovare)!");
    }
    function fine(k, motivo) {
      pensavaA();
      H.fase = "fine"; H.vince = k; H.prop = {}; H.indizio = null; H.attesa = null; H.cless = null;
      clearTimeout(tAttesa); clearTimeout(tCless); clearTimeout(tBotSq);
      H.fineCome = H.fineCome || { t: motivo ? "chiusa" : "tutte", k: k };
      // 🎯 contro il Bot: se vincete, tanti punti quante parole mancavano al Bot (la regola ufficiale quando si è in pochi).
      // La partita chiusa dall'host (🏁) non dà punti né record: si vince trovando tutte le parole
      H.punti = null;
      if (H.vsBot && k === 0 && H.fineCome.t !== "chiusa") { var np = resto(1), prima = H.recBot || 0; H.recBot = Math.max(prima, np); H.punti = { n: np, rec: prima }; }
      // posti: 1 chi vince, 2 chi era ancora in gioco, 3 chi è uscito con la parola nera (il Bot non è in classifica)
      var restaAltro = vive().some(function (x) { return x !== k; });
      H.classifica = H.players.filter(function (p) { return p.id !== BOT_ID; }).map(function (p) {
        return { id: p.id, nome: p.nome, team: p.team, pos: p.team === k ? 1 : H.fuori.indexOf(p.team) >= 0 && restaAltro ? 3 : 2 };
      }).sort(function (a, b) { return a.pos - b.pos; });
      // 🏆 la serata a squadre: un punto al colore che vince (contro il Bot: voi o lui)
      H.serie = H.serie || { v: [0, 0, 0], n: 0 };
      if (k >= 0 && k < 3) { H.serie.v[k]++; H.serie.n++; }
      var bot = H.vsBot ? pById(BOT_ID) : null;
      // la scritta di come è finita (uguale per tutti nella chat; in alto ognuno la legge per sé: «Avete battuto…»)
      H.msg = titoloFine(!!H.vsBot, bot ? bot.nome : "Bot", H.fineCome, k, null); scrivi({ t: "fine", k: k, testo: H.msg });
      // il riepilogo nella chat: il miglior indizio, chi ha trovato più parole, la parola nera
      if (H.migliore && H.migliore.giuste >= 2) scrivi({ t: "sis", testo: "🏅 Miglior indizio: " + H.migliore.p + " " + numTx(H.migliore.n, H.migliore.z) + " di " + H.migliore.nome + " (" + H.migliore.giuste + " parole)" });
      var top = null;
      H.players.forEach(function (p) {
        if (H.vsBot && p.id === BOT_ID) return;   // 🤖 (il Bot scopre una sua parola a ogni turno: non è una gara con voi)
        var g = (H.progressi[p.id] || {}).paroleGiuste || 0; if (g > 0 && (!top || g > top.g)) top = { nome: p.nome, g: g };
      });
      if (top) scrivi({ t: "sis", testo: "🔎 Più parole trovate: " + top.nome + " (" + top.g + ")" });
      // (a 3 squadre, dopo la prima, c'era anche la nuova parola nera)
      var nere = (H.tab || []).filter(function (c) { return c.c === "x"; }).map(function (c) { return c.w; });
      if (nere.length === 1) scrivi({ t: "sis", testo: "💣 La parola nera era " + nere[0] });
      else if (nere.length) scrivi({ t: "sis", testo: "💣 Le parole nere erano " + nere.slice(0, -1).join(", ") + " e " + nere[nere.length - 1] });
      H.players.forEach(function (p) {
        if (p.bot && !prova) return;
        var pg = progresso(p.id);
        pg.partite = 1; pg.partiteOnline = 1;
        pg.vittorie = p.team === k ? 1 : 0;
        pg.vittorieCapo = p.team === k && H.capo[k] === p.id ? 1 : 0;
      });
      preparaCosa();
      H.titoli = titoliFine();   // 🎭 uno a testa, deciso qui (va nella foto: tutti leggono gli stessi)
      if (!prova && !t.guarda) salvaProgressiOrdine(H.codice + "|" + H.bid, IO, vm().progressiFine, H.players, t.guarda);
      bd();
      // torneo online: i NOMI dei giocatori; a squadre chi vince al posto 1, gli altri dopo
      if (t.risultato && !prova) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    // 🤔 «Cosa intendevi?» a fine partita: per ogni indizio di cui il capo ha detto le parole pensate, cosa pensava e cosa ha
    // toccato la squadra. Premio «🧠 Più in sintonia» alla squadra con più parole pensate e poi trovate (a pari, la più precisa).
    // Dal 21 ott 2026 non si apre più da sola e non blocca la Rivincita: è la scheda del tasto «🤔 Cosa intendevi?» a fine partita
    function preparaCosa() {
      H.cosa = null; H.rivedi = null;
      if (!H.intendi) return;
      var l = [], per = {};
      (H.ind || []).forEach(function (I) {
        if (!I.pensate || !I.pensate.length) return;
        function w(i) { return (H.tab[i] || {}).w || "?"; }
        var toccata = function (i) { return I.tocchi.some(function (x) { return x.i === i; }); };
        var trovate = I.pensate.filter(toccata).length;
        l.push({ k: I.k, p: I.p, n: I.n, z: I.z, nome: I.nome,
          pen: I.pensate.map(function (i) { return { w: w(i), ok: toccata(i) ? 1 : 0 }; }),
          toc: I.tocchi.map(function (x) { return { w: w(x.i), c: x.c, oro: x.oro, pen: I.pensate.indexOf(x.i) >= 0 ? 1 : 0 }; }) });
        var s = per[I.k] || (per[I.k] = { k: I.k, t: 0, p: 0, nomi: [] });
        s.t += trovate; s.p += I.pensate.length;
        if (s.nomi.indexOf(I.nome) < 0) s.nomi.push(I.nome);
      });
      if (!l.length) return;
      var sq = Object.keys(per).map(function (k) { return per[k]; }).filter(function (s) { return s.t > 0; });
      sq.sort(function (a, b) { return b.t - a.t || b.t / b.p - a.t / a.p; });
      var primi = sq.filter(function (s) { return sq.length && s.t === sq[0].t && s.t / s.p === sq[0].t / sq[0].p; });
      H.cosa = { l: l, premio: primi };
    }
    // 🎭 I TITOLI SCHERZOSI di fine partita (non sono trofei, come all'Asta): UNO A TESTA, anche a chi perde e a chi è uscito.
    // Prima i titoli "veri" (a chi è primo da solo in quella cosa, tra chi non ne ha ancora uno), poi a chi resta un titolo
    // gentile secondo quello che ha fatto (capo o chi indovina). Deterministici: solo i numeri della partita, niente a caso.
    // Mai offensivi. Il 🤖 Bot della partita «contro il Bot» no (i bot della prova da solo sì: sono compagni)
    function titoliFine() {
      var L = H.players.filter(function (p) { return !(H.vsBot && p.id === BOT_ID); }).map(function (p) {
        return { id: p.id, nome: p.nome, s: stat(p.id), best: 0, bestI: null };
      });
      (H.ind || []).forEach(function (I) {   // il miglior indizio di ogni capo (quante parole giuste ha fatto trovare)
        var x = L.filter(function (q) { return q.id === I.id; })[0]; if (!x) return;
        var g = I.tocchi.filter(function (t) { return t.c === I.k; }).length;
        if (g > x.best) { x.best = g; x.bestI = I; }
      });
      var out = {};
      function libero(x) { return !out[x.id]; }
      function dai(x, icona, titolo, dett) { out[x.id] = { id: x.id, nome: x.nome, icona: icona, titolo: titolo, dett: dett }; }
      // il primo da solo (tra chi non ha ancora un titolo) con il valore più alto, se arriva al minimo
      function primo(f, min, alto) {
        var top = null, pari = false;
        L.filter(libero).forEach(function (x) {
          var v = f(x); if (v == null || !(alto === false ? v <= min : v >= min)) return;
          if (!top || (alto === false ? v < top.v : v > top.v)) { top = { x: x, v: v }; pari = false; } else if (v === top.v) pari = true;
        });
        return top && !pari ? top : null;
      }
      function prova(icona, titolo, f, min, dett, alto) { var p = primo(f, min, alto); if (p) dai(p.x, icona, titolo, dett(p.v, p.x)); }
      function media(x) { return x.s.nInd ? x.s.tInd / x.s.nInd : null; }
      var nomeBot = H.vsBot ? (pById(BOT_ID) || { nome: "Bot" }).nome : "";
      var capiT = L.filter(function (x) { return x.s.nInd > 0; }).length;
      // (la parola nera dal tabellone: a 3 squadre la nera non chiude la partita, e fineCome.w è l'ultima parola girata)
      // (la parola girata da lui. A 3 squadre le nere possono essere due, girate da due persone: il titolo a tutti e due)
      L.filter(libero).forEach(function (x) {
        if (x.s.nera) dai(x, "💣", "L'artificiere", "ha girato " + (x.s.neraW || (((H.tab || []).filter(function (c) { return c.c === "x" && c.g; })[0] || {}).w) || "") + ", la parola nera");
      });
      prova("🍀", "Il fortunato", function (x) { return x.s.oro || null; }, 1, function (v, x) { return "ha trovato " + (x.s.oroW || "") + ", la parola d'oro"; });
      prova("🧠", "Il telepate", function (x) { return x.best || null; }, 2, function (v, x) { return "«" + x.bestI.p + " " + numTx(x.bestI.n, x.bestI.z) + "»: " + v + " parole trovate"; });
      prova("🎯", "Il cecchino", function (x) { return x.s.giuste || null; }, 2, function (v) { return v + " parole giuste girate"; });
      if (capiT >= 2) prova("🐌", "Il filosofo", media, 30000, function (v) { return "in media " + mmss(v) + " per un indizio"; });
      prova("⚡", "Il fulmine", media, 25000, function (v) { return "in media " + mmss(v) + " per un indizio"; }, false);
      prova("🎲", "Il temerario", function (x) { return x.s.osa ? forza(x.s.osa.n, x.s.osa.z) : null; }, 4, function (v, x) { return "ha osato «" + x.s.osa.p + " " + numTx(x.s.osa.n, x.s.osa.z) + "»"; });
      prova("🎁", "Il generoso", function (x) { return x.s.regali || null; }, 1, function (v) { return v === 1 ? "ha regalato una parola " + (H.vsBot ? "a " + nomeBot : "agli avversari") : "ha regalato " + v + " parole " + (H.vsBot ? "a " + nomeBot : "agli avversari"); });
      prova("🧭", "L'esploratore", function (x) { return x.s.neutre || null; }, 2, function (v) { return v + " parole di nessuno girate"; });
      prova("🗣️", "Il consigliere", function (x) { return x.s.segni || null; }, 4, function (v) { return v + " parole segnate ai compagni"; });
      prova("✋", "Il prudente", function (x) { return x.s.passi || null; }, 2, function (v) { return "ha detto «basta così» " + v + " volte"; });
      prova("🧘", "Lo zen", function (x) { return x.s.giuste >= 1 && !x.s.regali && !x.s.neutre && !x.s.nera ? x.s.giuste : null; }, 1, function (v) { return v === 1 ? "una parola girata, zero errori" : v + " parole girate, zero errori"; });
      // a chi resta: un titolo gentile secondo quello che ha fatto (diversi tra loro finché ce ne sono)
      // (nomi corti: il mio titolo sta sul tasto piccolo della barra di fine, accanto a «🤔 Cosa intendevi?» e «📸 Foto»)
      var CAPO = [["👑", "Il regista"], ["🎙️", "Il narratore"], ["🗺️", "Lo stratega"]];
      var GIRA = [["🕵️", "Il detective"], ["🤝", "Il gregario"], ["🔦", "Il segugio"]];
      var NIENTE = [["👀", "L'osservatore"], ["🧩", "Il paziente"], ["🎒", "Il fedele"], ["🍿", "Lo spettatore"]];
      var usati = {}; Object.keys(out).forEach(function (id) { usati[out[id].titolo] = 1; });
      function gentile(lista, x, dett) {
        var t = lista.filter(function (q) { return !usati[q[1]]; })[0] || lista[0];
        usati[t[1]] = 1; dai(x, t[0], t[1], dett);
      }
      L.filter(libero).forEach(function (x) {
        var girate = x.s.giuste + x.s.regali + x.s.neutre + x.s.oro + x.s.nera;
        if (x.s.indizi) gentile(CAPO, x, x.s.indizi === 1 ? "un indizio dato" : x.s.indizi + " indizi dati");
        else if (girate) gentile(GIRA, x, girate === 1 ? "una parola girata" : girate + " parole girate");
        else gentile(NIENTE, x, "ha lasciato girare i compagni");
      });
      return L.map(function (x) { return out[x.id]; });
    }
    // "Nuova partita": stessa stanza, stessi amici, stesse squadre; il capo passa al prossimo della squadra.
    // Chi era arrivato a partita finita entra adesso, nella squadra più piccola.
    // Alla rivincita l'host sceglie (a fine partita): «👑 Capo nuovo» (stesse squadre, il capo passa al prossimo: come sempre),
    // «Stessi capi» o «🔀 Squadre a caso» (e allora la serata a squadre riparte da 0 – 0)
    function nuova() {
      H.fase = "lobby"; H.classifica = null; H.tab = null; H.players = presenti(); H.msg = ""; chiaveHost = null;
      H.players.forEach(function (p) { delete p.gu; }); H.esce = {}; H.visto = {}; H.ferma = false;   // (👀 chi guardava perché aveva visto la mappa: alla prossima gioca)
      H.cosa = null; H.rivedi = null; H.ind = []; H.titoli = null; H.fineCome = null; H.punti = null; H.st = {}; clearTimeout(tBotSq);
      var modo = H.rivModo || "capo";
      if (modo === "capo") for (var k = 0; k < H.nsq; k++) {
        if (H.vsBot && k === 1) continue;
        var m = membri(k), i = -1;
        m.forEach(function (p, j) { if (p.id === H.capo[k]) i = j; });
        H.capo[k] = m.length ? m[(i + 1) % m.length].id : null;
      }
      (H.prossimi || []).forEach(function (p) { if (H.players.length < MAX && !pById(p.id)) { p.team = piuPiccola(); H.players.push(p); } });
      H.prossimi = [];
      if (modo === "caso" && !H.vsBot && !prova) mischia(true);
      if (prova) { H.capo = [imp.capoIo === false ? "bot1" : IO, "bot2", null]; return comincia(); }   // in prova si ricomincia subito
      sistemaCapi(); rete.inviaVeloce({ t: "omini", omini: omini() }); bd();
    }

    // ----- 🧪 i bot della prova da solo: danno indizi a caso e indovinano un po' a naso (sbirciano la chiave 7 volte su 10) -----
    var tBot = null;
    function pianificaBot() {
      clearTimeout(tBot); tBot = null;
      if (H.fase !== "gioco") return;
      var k = H.turno, capo = pById(H.capo[k]);
      if (H.sospeso) return;   // c'è una parola in sospeso: i bot aspettano
      // (il Bot capo dà l'indizio a presentazione finita: prima lo dava a 1,8 s, sopra lo studio della presentazione)
      if (H.passo === "indizio") { if (capo && capo.bot) tBot = setTimeout(function () { botIndizio(k); }, Math.max(1800, (H.presFino || 0) - Date.now() + 1800)); return; }
      var umani = membri(k).filter(function (p) { return !p.bot && p.id !== H.capo[k]; });
      var bot = membri(k).filter(function (p) { return p.bot && p.id !== H.capo[k]; })[0];
      if (umani.length || !bot) return;   // se in squadra indovini tu, il bot ti lascia fare
      var segnate = H.prop[bot.id] || [];
      if (segnate.length) tBot = setTimeout(function () { azione(bot.id, { t: "gira", i: segnate[segnate.length - 1] }); }, 1000);
      else tBot = setTimeout(function () { botScegli(k, bot.id); }, H.girate ? 1800 : 2400);   // dopo l'indizio, prima la scritta grande dell'indizio
    }
    function botIndizio(k) {
      if (H.fase !== "gioco" || H.turno !== k || H.passo !== "indizio") return;
      var lista = mescola(PAROLE_BOT), parola = "BOH";
      for (var i = 0; i < lista.length; i++) { var cI = controllaIndizio(lista[i], H.tab); if (!cI.blocca && !cI.dubbio) { parola = lista[i]; break; } }
      // 🤔 anche il capo bot segna (di nascosto) le parole a cui pensa mentre «scrive», come i capi veri: a caso tra le sue, così a
      // fine prova c'è «Cosa intendevi?»
      var n = Math.random() < 0.5 ? 1 : 2, sue = []; H.tab.forEach(function (c, i) { if (c.c === k && !c.g) sue.push(i); });
      azione(H.capo[k], { t: "indizio", parola: parola, n: n, l: mescola(sue).slice(0, n) });
    }
    function botScegli(k, id) {
      if (H.fase !== "gioco" || H.turno !== k || H.passo !== "indovina") return;
      if (H.girate >= 1 && Math.random() < 0.35) return azione(id, { t: "passo" });
      var coperte = []; H.tab.forEach(function (c, i) { if (!c.g) coperte.push(i); });
      var mie = coperte.filter(function (i) { return H.tab[i].c === k; });
      var i = mie.length && Math.random() < 0.7 ? mie[Math.floor(Math.random() * mie.length)] : coperte[Math.floor(Math.random() * coperte.length)];
      azione(id, { t: "proponi", i: i });   // prima l'avatar sulla parola, poi la gira
    }

    var cbHost = { sonoHost: true, myId: IO, onComincia: comincia, onNuova: nuova,
      pronti: pronti,
      omini: omini,
      chiave: function () { return chiaveHost && chiaveHost.bid === H.bid && H.fase === "gioco" && H.capo.indexOf(IO) >= 0 ? chiaveHost.col : null; },
      manda: function (m) { azione(IO, m); },
      // ‹ in alto (a partita in corso) o «🏠 Esci» di fine partita. gia = già confermato (a fine partita non si chiede)
      onEsci: function (gia) {
        function ferma() {
          clearTimeout(tBot); clearTimeout(tAttesa); clearTimeout(tCless); clearTimeout(tSosp); clearTimeout(tAttesi); clearTimeout(tBotSq);
          ceduto = true;   // da qui niente più foto né schermate
          if (UI && UI.S && ST) try { ST.fermaTimer(UI.S); } catch (e) {}
        }
        function via() { ferma(); rete.chiudi(); t.esci(); }
        if (H.fase !== "gioco" || gia) return via();
        if (prova) return t.conferma("Uscire dalla prova?", null, "Esci", via);
        // (c1) a partita in corso l'host sceglie: la lascia a un amico (il vice la porta avanti, come quando l'host sparisce) o la
        // chiude per tutti. Nella Sala no: lì uscire dal gioco vuol dire tornare tutti nella Sala
        var inSala = !!(t.impostazioni && t.impostazioni.sala), v = inSala ? null : viceProbabile();
        var io = pById(IO), capoQ = io && H.capo[io.team] === IO && H.fuori.indexOf(io.team) < 0 ? " Sei il capo dei " + SQ[io.team].nome + ": i compagni ne scelgono un altro." : "";
        if (!v) return t.conferma("Chiudere la partita per tutti?", inSala ? "La partita finisce per tutti: si torna nella Sala." : "La partita finisce anche per gli amici.", "🏁 Chiudi per tutti", via);
        scelta(t, "Esci dalla partita?", v.nome + " può portarla avanti al posto tuo, oppure la chiudi per tutti." + capoQ, [
          { testo: "👑 Lascia la partita a " + v.nome, classe: "btn-primario", fn: function () { lasciaA(v); } },
          { testo: "🏁 Chiudi per tutti", classe: "btn-rosso", fn: via }
        ]);
        // 👑 la partita la porta avanti il vice: sono uscito apposta (se ero il capo, la squadra non mi aspetta), l'ultima copia
        // parte ai vice (al massimo una al secondo) e poi esco come se fossi sparito: dopo pochi secondi la prende lui
        function lasciaA(x) {
          if (spento() || H.fase !== "gioco") return;
          H.esce[IO] = 1;
          scrivi({ t: "sis", testo: "👋 " + (io ? io.nome : "L'host") + " lascia la partita a " + x.nome });
          bd();
          avviso("👑 Passo la partita a " + x.nome + "…");
          ferma();
          setTimeout(function () { try { if (rete.sparisci) rete.sparisci(); else rete.lascia(); } catch (e) {} t.esci(); }, 1300);
        }
      } };
    // chi prenderà la partita se esco (come sceglie il core i vice: prima i capi, poi chi è arrivato prima; presente, non 📶)
    function viceProbabile() {
      var ok = function (p) { return p && p.id !== IO && !p.bot && !p.via && !H.forse[p.id] && !attesi[p.id]; }, l = [], capi = H.capo.slice(0, H.nsq);
      H.players.forEach(function (p) { if (capi.indexOf(p.id) >= 0 && ok(p)) l.push(p); });
      H.players.forEach(function (p) { if (p.gu && ok(p)) l.push(p); });
      H.players.forEach(function (p) { if (ok(p)) l.push(p); });
      (H.prossimi || []).forEach(function (p) { if (ok(p)) l.push(p); });
      return l[0] || null;
    }
    // la Rivincita dei tasti di fine comuni: tutti di nuovo nella saletta, stesse squadre (il core fa il 3-2-1).
    // Vale anche per l'amico che porta avanti la partita al posto dell'host (host di riserva)
    if (!prova) t.onRivincita = function () { if (H.fase === "fine" && !spento()) nuova(); };
    if (ripresa) mandaChiave(IO);   // (se sono capo: la chiave del tabellone è nella partita ripresa)
    if (!prova) { if (H.vsBot && !ripresa) mettiBot(true); else bd(); }   // (🤖 contro il Bot: il Bot si siede subito nei Blu)
  }

  // =========================================================
  //  OSPITE: disegna le foto dell'host e manda solo le sue mosse
  // =========================================================
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var S = { rete: null, myId: null, nome: "", vm: null, omini: {}, chiave: null, chiesta: 0 };
    var cb = { sonoHost: false, myId: null,
      omini: function () { return S.omini; },
      chiave: function () { return S.chiave && S.vm && S.vm.fase === "gioco" && S.chiave.bid === S.vm.bid ? S.chiave.col : null; },
      manda: function (m) { if (S.rete) S.rete.invia(m); },
      onEsci: function (gia) {
        // (🚪 prima di uscire lo dico all'host: «Esci» toccato apposta. Se sono il capo, i compagni ne scelgono subito un altro)
        function via() {
          if (UI && UI.S && ST) try { ST.fermaTimer(UI.S); } catch (e) {}
          if (S.rete) { if (S.vm && S.vm.fase === "gioco") try { S.rete.invia({ t: "esco" }); } catch (e) {} S.rete.chiudi(); }
          t.esci();
        }
        if (S.vm && S.vm.fase === "gioco" && !gia) {
          var io = trova(S.vm, S.myId), capo = !!io && S.vm.capo[io.team] === S.myId && S.vm.fuori.indexOf(io.team) < 0;
          return t.conferma("Uscire dalla partita?", capo ? "Sei il capo dei " + SQ[io.team].nome + ": i compagni ne scelgono subito un altro." : null, "Esci", via);
        }
        via();
      } };
    if (t.nomeProfilo()) { S.nome = t.nomeProfilo(); collega(); } else chiediNome();   // col profilo si entra da soli
    function chiediNome() {
      var s = t.schermata({ chiara: true, icona: "🕵️", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      var input = t.el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      s._contenuto.appendChild(input);
      s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        try { SG.audioCtx && SG.audioCtx(); } catch (e) {}
        S.nome = (input.value || "").trim().slice(0, 16) || "Amico"; collega();
      } }));
      t.mostra(s);
    }
    // se sono capo e non ho la chiave di questo tabellone, la chiedo (il messaggio può perdersi)
    function controllaChiave() {
      var v = S.vm; if (!v || v.fase !== "gioco" || !S.myId) return;
      var io = null; v.players.forEach(function (p) { if (p.id === S.myId) io = p; });
      if (!io || v.capo[io.team] !== S.myId || (S.chiave && S.chiave.bid === v.bid)) return;
      if (Date.now() - S.chiesta < 2500) return;
      S.chiesta = Date.now(); S.rete.invia({ t: "chiedi_chiave" });
    }
    function collega() {
      attesa();
      S.rete = SGNet.entra(codice, {
        onAperto: function (id) {
          S.myId = id; cb.myId = id;
          // 📝 porto le mie parole (quelle del mio profilo, al massimo 30): l'host le mescola a quelle del gruppo
          var mie = []; try { mie = leggiGruppo(window.SG && SG.listaProfilo ? SG.listaProfilo("ordine") : []).slice(0, MAX_AMICO); } catch (e) {}
          S.rete.invia({ t: "join", nome: S.nome, omino: t.mioOmino(S.nome), parole: mie.length ? mie : undefined, viste: vistePerJoin() });
        },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== S.myId) return;          // era per un altro telefono
          if (m.t === "vm") {
            var faseDi = S.vm ? S.vm.fase : null;
            S.vm = m.vm;
            if (m.vm && m.vm.fase === "gioco") segnaTabellone(m.vm.tab);
            if (m.vm.fase === "fine" && !t.guarda) salvaProgressiOrdine(m.vm.codice + "|" + m.vm.bid, S.myId, m.vm.progressiFine, m.vm.players, t.guarda);
            // com'è finita, anche da chi gioca senza tenere la stanza (una volta, solo se la fine l'ha vista arrivare: non
            // rientrando a partita finita). Nella Sala, se l'host è sparito e la partita l'ha finita un amico (host di riserva),
            // i punti della serata li conta chi ha preso la Sala, che qui è un giocatore. (Gli XP non raddoppiano: il core
            // tiene una volta sola la stessa partita detta due volte)
            if (m.vm.fase === "fine" && faseDi === "gioco" && m.vm.classifica && !t.guarda && t.risultato && trova(m.vm, S.myId)) {
              t.risultato(m.vm.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
            }
            disegna(t, m.vm, cb); controllaChiave();
          }
          else if (m.t === "chiave") {
            S.chiave = { bid: m.bid, col: m.col };
            (m.int || []).forEach(function (x) { INTESI[m.bid + "|" + x] = 1; });   // 🤔 indizi per cui ho già detto cosa intendevo
            if (S.vm) disegna(t, S.vm, cb);
          }
          // gli avatar: si tengono quelli che ho già (dopo una ripresa arrivano man mano che gli amici rientrano)
          else if (m.t === "omini") { var om = m.omini || {}; Object.keys(om).forEach(function (k) { if (om[k] || !(k in S.omini)) S.omini[k] = om[k]; }); if (S.vm) disegna(t, S.vm, cb); }
          else if (m.t === "avviso") avviso(m.testo);
          else if (m.t === "piena" && S.rete) {   // la stanza ha già 12 giocatori: esco e lo dico
            var r = S.rete; S.rete = null; try { r.chiudi(); } catch (e) {}
            UI = null;
            errore(t, "La stanza è piena: ci sono già " + MAX + " giocatori.");
          }
        },
        // (c19) chiusa apposta o host sparito senza nessuno che prenda il suo posto: due frasi diverse
        onChiuso: function (perche) {
          UI = null;
          errore(t, perche && perche.sparito && !perche.voluto ? "📶 L'host non è più tornato: la partita è finita." : "🚪 La partita è stata chiusa dall'host.");
        },
        // il primo collegamento non riesce: «↻ Riprova» (e «🏠 Torna alla home»)
        onErrore: function () {
          var r = S.rete; S.rete = null; try { if (r) r.chiudi(); } catch (e) {}
          UI = null;
          errore(t, "📶 Non riesco a entrare nella partita: controlla la rete e riprova.", function () { collega(); });
        }
      });
    }
    function attesa() {
      var s = t.schermata({ chiara: true, icona: "🕵️", titolo: "Entro nella partita…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
    }
  }

  // =========================================================
  //  DISEGNO (uguale per host e ospiti): saletta, tabellone, fine
  // =========================================================
  // 🎬 quanto dura la presentazione d'inizio partita (la sa anche l'host: la clessidra del primo indizio aspetta che finisca).
  // Intera (solo la prima partita della stanza): lo studio, poi ogni squadra al suo bancone (contro il Bot: voi e il Bot);
  // «capi»: alla rivincita solo i capi nuovi, uno per uno
  function durataPres(pres, nsq, vsBot) {
    if (!pres || !pres.t) return 0;
    if (pres.t === "capi") return 400 + 1000 * (pres.k || []).length + 100;
    return 600 + 650 * (vsBot ? 2 : nsq) + 400 + 100;
  }
  // i SEGNI delle squadre, nel DOM (non trucchi del CSS): ▲ Rossi, ● Blu, ■ Verdi, il teschio della parola nera e la stella della
  // parola d'oro. Prendono il colore della scritta (currentColor): le girate si distinguono anche senza vedere bene i colori
  // (a 3 squadre ci sono insieme il rosso e il verde). Sulle caselle, sui pannelli delle squadre, sull'indizio e nella chat
  var SEGNI = {
    0: ["0 0 12 12", "<path d='M6 1.6L10.7 10.2H1.3z' stroke='currentColor' stroke-width='1.4' stroke-linejoin='round'/>"],
    1: ["0 0 12 12", "<circle cx='6' cy='6' r='5'/>"],
    2: ["0 0 12 12", "<rect x='1.3' y='1.3' width='9.4' height='9.4' rx='1.6'/>"],
    x: ["0 0 24 24", "<path fill-rule='evenodd' d='M12 2.2C6.7 2.2 3.3 5.8 3.3 10.5c0 2.7 1.2 4.7 3.1 5.9V19c0 .9.7 1.6 1.6 1.6h8c.9 0 1.6-.7 1.6-1.6v-2.6c1.9-1.2 3.1-3.2 3.1-5.9C20.7 5.8 17.3 2.2 12 2.2zM8.7 9a2.4 2.4 0 1 1 0 4.8a2.4 2.4 0 1 1 0-4.8zM15.3 9a2.4 2.4 0 1 1 0 4.8a2.4 2.4 0 1 1 0-4.8zM12 14.3l1.5 2.5h-3zM10.1 18h1v2.7h-1zM12.9 18h1v2.7h-1z'/>"],
    oro: ["0 0 24 24", "<path d='M12 1.8l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.6l-6.2 3.3L7 14 2 9.1l6.9-1z' stroke='#a86b00' stroke-width='1.8' stroke-linejoin='round'/>"]
  };
  var segniFatti = {};
  function svgSegno(k) {
    var s = SEGNI[k]; if (!s) return null;
    if (!segniFatti[k]) {
      var d = document.createElement("span");
      d.innerHTML = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='" + s[0] + "' fill='currentColor' aria-hidden='true' focusable='false'>" + s[1] + "</svg>";
      segniFatti[k] = d.firstChild;
    }
    return segniFatti[k].cloneNode(true);
  }
  // il segno della squadra k ("x" = la nera, "oro" = la parola d'oro) in uno <span class="or-sg">; vuoto se non c'è
  function segno(k, cls) {
    var sp = document.createElement("span"), s = svgSegno(k);
    sp.className = "or-sg" + (cls ? " " + cls : "");
    if (s) { sp.appendChild(s); sp.setAttribute("data-s", String(k)); }
    return sp;
  }
  // cambia il segno dentro uno <span class="or-sg"> già messo (le caselle: il colore si scopre a metà partita)
  function metteSegno(sp, k) {
    var att = sp.getAttribute("data-s"), vuole = k == null || !SEGNI[k] ? null : String(k);
    if (att === vuole || (!att && !vuole)) return;
    while (sp.firstChild) sp.removeChild(sp.firstChild);
    if (vuole) { sp.appendChild(svgSegno(k)); sp.setAttribute("data-s", vuole); } else sp.removeAttribute("data-s");
  }
  var UI = null;   // la schermata di gioco si costruisce UNA volta per tabellone e poi si aggiorna a pezzi
  function disegna(t, vm, cb) {
    if (vm.fase === "lobby" || !vm.tab) { UI = null; return lobby(t, vm, cb); }
    // (da capo anche se il tavolo è un altro: l'amico che prende il posto dell'host sparito, Passo 5, non usa la schermata di quando era ospite)
    if (!UI || UI.t !== t || UI.bid !== vm.bid || !UI.S || !UI.S.vivo()) UI = creaSchermo(t, vm, cb);
    UI.cb = cb; UI.vm = vm;
    aggiorna(UI, vm, cb);
  }
  // quanti avatar ci sono (le chiavi dei pezzi da ridisegnare: cambiano anche quando un avatar arriva dopo, es. dopo una ripresa)
  function nAvatar(om) { var n = 0; for (var k in om || {}) if (om[k]) n++; return n; }
  // gli id (tra questi) che hanno già l'avatar: la chiave per ridisegnare una faccina solo quando arriva la SUA (niente lampeggi)
  function conOm(cb, ids) { var om = (cb.omini && cb.omini()) || {}; return ids.filter(function (id) { return !!om[id]; }).sort().join(","); }
  function trova(vm, id) { for (var i = 0; i < vm.players.length; i++) if (vm.players[i].id === id) return vm.players[i]; return null; }
  function nomeBot(vm) { var b = (vm.players || []).filter(function (p) { return p.id === BOT_ID; })[0]; return b ? b.nome : "Bot"; }
  function nomeSq(vm, k) { return vm.vsBot && k === 1 ? nomeBot(vm) : SQ[k].nome; }   // contro il Bot i Blu si chiamano col suo nome
  // «tocca ai Blu» / contro il Bot «tocca a Matt» (k = la squadra)
  function toccaA(vm, k) { return vm.vsBot ? (k === 1 ? "Tocca a " + nomeBot(vm) : "Tocca a voi") : SQ[k] ? "Tocca ai " + SQ[k].nome : ""; }
  // come è finita, in una riga (in alto a fine partita, nella chat e nella 📸 foto). fc = vm.fineCome; mia = io sono nella
  // squadra che ha giocato contro il Bot (null = chi guarda, o la riga uguale per tutti della chat)
  function titoloFine(vsBot, bot, fc, vince, mia) {
    fc = fc || {};
    if (!(vince >= 0)) return "Partita finita";
    if (fc.t === "chiusa") return "🏁 Partita chiusa: " + (vsBot ? (vince === 0 ? "vincete voi" : "vince " + bot) : "vincono i " + SQ[vince].nome) + " (meno parole da trovare)!";
    if (vsBot) {
      if (vince === 0) return (mia ? "🎉 Avete battuto " : "🎉 Battuto ") + bot + "!";
      if (fc.t === "nera") return "💣 Vince " + bot + ": " + fc.nome + " ha girato la parola nera!";
      if (fc.t === "regalo") return "🤖 Vince " + bot + ": " + fc.nome + " ha girato la sua ultima parola!";
      return "🤖 Vince " + bot + ": ha scoperto tutte le sue parole!";
    }
    var base = "Vincono i " + SQ[vince].nome;
    if (fc.t === "nera") return "💣 " + base + ": " + fc.nome + " ha girato la parola nera!";
    if (fc.t === "regalo") return "🎁 " + base + ": " + fc.nome + " ha girato la loro ultima parola!";
    return "🎉 " + base + "!";
  }
  // 🎯 i punti contro il Bot: tante quante le parole che gli mancavano («8: telepatici!»)
  var FRASI_PUNTI = ["", "😮‍💨 per un pelo!", "😅 di misura!", "🙂 niente male!", "👏 bravi!", "😎 bravissimi!", "🔥 da applausi!", "🤯 fenomenali!", "🧠 telepatici!"];
  function testoPunti(P) {
    if (!P || !(P.n >= 0)) return "";
    var n = P.n, tx = "🎯 " + n + (n === 1 ? " punto: " : " punti: ") + FRASI_PUNTI[Math.max(1, Math.min(8, n))];
    if (P.rec > 0 && n > P.rec) tx += " · 🆕 record della serata!";
    else if (P.rec > n) tx += " · record della serata: " + P.rec;
    return tx;
  }
  function vibra(x) { try { if (navigator.vibrate) navigator.vibrate(x); } catch (e) {} }   // (solo nei momenti che contano, mai a raffica)
  function minVm(vm) { return vm.vsBot ? 2 : vm.nsq === 3 ? 6 : MIN; }
  // 🏆 «🔴 Rossi 2 – 1 Blu 🔵» (contro il Bot: «Voi 2 – 1 Matt»)
  function testoSerie(vm) {
    var s = vm.serie; if (!s || !s.n) return "";
    if (vm.vsBot) return "🏆 Voi " + s.v[0] + " – " + s.v[1] + " " + nomeBot(vm);
    if (vm.nsq === 2) return "🏆 " + SQ[0].em + " " + SQ[0].nome + " " + s.v[0] + " – " + s.v[1] + " " + SQ[1].nome + " " + SQ[1].em;
    return "🏆 " + [0, 1, 2].map(function (k) { return SQ[k].em + " " + SQ[k].nome + " " + s.v[k]; }).join(" · ");
  }
  function prontiVm(vm) {
    var vivi = vm.players.filter(function (p) { return !p.via; });
    if (vm.vsBot) return vivi.filter(function (p) { return p.team === 0 && !p.bot; }).length >= 2;
    if (vivi.length < (vm.nsq === 3 ? 6 : MIN)) return false;
    for (var k = 0; k < vm.nsq; k++) if (vivi.filter(function (p) { return p.team === k; }).length < 2) return false;
    return true;
  }
  function lobby(t, vm, cb) {
    stile();
    var el = t.el, io = trova(vm, cb.myId), box = el("div", { class: "or-squadre" });
    var umani = vm.players.filter(function (p) { return !p.bot; }), presenti = umani.filter(function (p) { return !p.via; }).length;
    var serie = testoSerie(vm);
    if (serie) box.appendChild(el("div", { class: "or-serie", text: serie }));   // 🏆 com'è andata finora stasera
    // (20 nov 2026, il proprietario: «voglio assolutamente che sia intuitivo il modo per cambiare squadra»; scelta la A: i campi
    // delle squadre affiancati come su codenames.game). Contro il Bot resta la riga di prima (c'è una squadra sola)
    var campi = !vm.vsBot;
    if (campi) squadreCampi(el, box, vm, cb, io);
    else {
    // (22 ott 2026, p17: a 360x640 l'host vede tutte le squadre senza scorrere: una riga per squadra col suo segno, i nomi di
    // fila, «Vengo qui» in fondo alla riga; «👑 Faccio io il capo» e «🔀 Squadre a caso» insieme in una riga sotto)
    for (var k = 0; k < vm.nsq; k++) (function (k) {
      var mem = vm.players.filter(function (p) { return p.team === k; });
      if (vm.vsBot && k === 1) return;   // (🤖 l'avversario sta nella testa della vostra squadra: «Voi contro Matt (Bot)»)
      mem.sort(function (a, b) { return (b.id === vm.capo[k]) - (a.id === vm.capo[k]); });   // il capo per primo
      var nomi = el("span", { class: "or-sq-membri" }), mia = !!io && io.team === k;
      mem.forEach(function (p, j) {
        if (j) nomi.appendChild(document.createTextNode(" · "));
        nomi.appendChild(el("span", { class: "or-membro" + (p.id === cb.myId ? " tu" : ""), text: (vm.capo[k] === p.id ? "👑 " : "") + p.nome + (p.id === cb.myId ? " (tu)" : "") }));
      });
      if (!mem.length) nomi.appendChild(el("span", { class: "or-vuota", text: "Nessuno: servono almeno 2" }));
      box.appendChild(el("div", { class: "or-sq s" + k + (mia ? " mia" : ""), style: "--c:" + SQ[k].col }, [
        el("b", { class: "or-sq-nome" }, [ segno(k), document.createTextNode(vm.vsBot ? "Voi contro il Bot (🤖 " + nomeBot(vm) + ")" : SQ[k].nome) ]),
        nomi,
        io && !mia && !vm.vsBot ? el("button", { class: "or-sq-b", text: "Vengo qui", onclick: function () { cb.manda({ t: "squadra", s: k }); } }) : null ]));
    })(k);
    var tastiSq = el("div", { class: "or-sq-tasti" });
    if (io && io.team >= 0 && vm.capo[io.team] !== cb.myId && !(vm.vsBot && io.team !== 0)) tastiSq.appendChild(el("button", { class: "or-sq-b", text: "👑 Faccio io il capo", onclick: function () { cb.manda({ t: "capo" }); } }));
    if (cb.sonoHost && !vm.vsBot) tastiSq.appendChild(el("button", { class: "or-sq-b", text: "🔀 Squadre a caso", onclick: function () { cb.manda({ t: "mischia" }); } }));
    if (tastiSq.firstChild) box.appendChild(tastiSq);
    }
    // 🤖 in pochi: un tocco e si gioca contro il Bot (e se arrivano gli amici, un tocco e si torna alle squadre)
    if (cb.sonoHost && !vm.vsBot && vm.nsq === 2 && presenti >= 2 && presenti < MIN)
      box.appendChild(el("button", { class: "btn btn-primario btn-piccolo or-vsbot", text: "🤖 Siete in " + presenti + ": giocate contro il Bot", onclick: function () { cb.manda({ t: "vsbot", si: 1 }); } }));
    if (cb.sonoHost && vm.vsBot && presenti >= MIN)
      box.appendChild(el("button", { class: "btn btn-fantasma btn-piccolo or-vsbot", text: "👥 Siete in " + presenti + ": fate 2 squadre", onclick: function () { cb.manda({ t: "vsbot", si: 0 }); } }));
    var ok = prontiVm(vm), min = minVm(vm);
    var nota = vm.vsBot ? "Contro il Bot: almeno 2 giocatori (un capo e chi indovina). Dopo ogni vostro turno il Bot scopre da solo una sua parola." : vm.nsq === 3 ? "A 3 squadre: almeno 6 giocatori, 2 per squadra." : "Almeno 4 giocatori, 2 per squadra (in 2 o 3 si gioca contro il Bot).";
    var info = [];
    if (mazzoDa(vm.mazzo) !== "classico") info.push("Mazzo " + nomeMazzo(vm.mazzo));
    if (vm.ritmo === "veloce") info.push("⚡ Ritmo veloce");
    if (vm.oro) info.push("⭐ Parola d'oro accesa");
    if (vm.intendi) info.push("🤔 Cosa intendevi?");
    if (vm.tempo) info.push("⏳ " + testoSec(vm.tempo) + " per l'indizio");
    if (vm.tempoInd) info.push("⏳ " + testoSec(vm.tempoInd) + " per indovinare");
    if (vm.gruppoN) info.push("📝 " + vm.gruppoN + (vm.gruppoN === 1 ? " parola vostra" : " parole vostre") + ((vm.gruppoDa || []).length ? " (di " + vm.gruppoDa.slice(0, 4).join(", ") + (vm.gruppoDa.length > 4 ? "…" : "") + ")" : "") + ", " + nomeQuante(vm.quante || 5));
    // (la frase finisce col punto, ma non dopo «Cosa intendevi?»: niente «?.»)
    var coda = info.length ? " " + info.join(" · ") + (/[?!]$/.test(info[info.length - 1]) ? "" : ".") : "";
    nota += coda;
    // a squadre, pronti a partire: la nota dell'host dice solo quello che la riga «📜 Si gioca così» non dice già (le parole
    // vostre e di chi), così le squadre ci stanno tutte senza scorrere (p17). Agli amici e contro il Bot com'era
    var notaOk = vm.vsBot ? "Tutti insieme contro il Bot: dopo ogni vostro turno scopre da solo una sua parola. Il capo ha la 👑." + coda
      : cb.sonoHost ? info.filter(function (x) { return /^📝|Ritmo veloce/.test(x); }).join(" · ") : "Ognuno sceglie la sua squadra; il capo ha la 👑." + coda;
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: min,
      vuoti: Math.max(0, min - umani.length),   // solo i posti che mancano per cominciare
      giocatori: (!campi ? umani : umani.slice().sort(function (a, b) { return (a.team < 0 ? 9 : a.team) - (b.team < 0 ? 9 : b.team); }))   // (sul palco vicini quelli della stessa squadra)
        .map(function (p, i) { return { id: p.id, nome: p.nome, omino: omSq(p.omino, p.team) || null, host: vm.hostId ? p.id === vm.hostId : p === umani[0], tu: p.id === cb.myId }; }),
      extra: [ box ], puoComincia: ok,
      spettatore: !cb.sonoHost && !io && (vm.guarda || []).indexOf(cb.myId) >= 0 ? "👀 Questa volta guardi" : null,   // nella Sala: non scelto, guarda
      nota: ok ? notaOk : nota, testoComincia: "Comincia ▶",
      attesa: "Scegli la squadra: comincia l'host!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  // ---- le squadre nella saletta (20 nov 2026): un campo per squadra, affiancati come su codenames.game. In alto il capo, sotto
  // gli altri, in fondo «Entra nei Rossi» (o, nel tuo campo, «👑 Faccio io il capo»). Il tuo campo è acceso del suo colore ----
  var FACCE_L = {};
  function facciaL(el, cfg, nome, k, cls) {
    var c = omSq(cfg, k), src = null;
    if (c && window.SGOmino) {
      var kk = JSON.stringify(c);
      if (!FACCE_L[kk]) {
        var svg = SGOmino.svg(c, { busto: true });
        if (SGOmino.illustrato && SGOmino.illustrato()) svg = svg.replace("viewBox='66 13 68 69.6'", "viewBox='76 9 48 48'");
        FACCE_L[kk] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      }
      src = FACCE_L[kk];
    }
    return el("span", { class: "or-f" + (cls ? " " + cls : "") }, [ src ? el("img", { src: src, alt: "" }) : el("b", { text: String(nome || "?").charAt(0).toUpperCase() }) ]);
  }
  function squadreCampi(el, box, vm, cb, io) {
    var mia = io && io.team >= 0 ? io.team : -1, capoIo = mia >= 0 && vm.capo[mia] === cb.myId;
    function membri(k) { var m = vm.players.filter(function (p) { return p.team === k && !p.bot; }); m.sort(function (a, b) { return (b.id === vm.capo[k]) - (a.id === vm.capo[k]); }); return m; }
    function vai(k) { cb.manda({ t: "squadra", s: k }); }
    function capo() { cb.manda({ t: "capo" }); }
    function nomeDi(p) { return p.id === cb.myId ? "Tu" : p.nome; }
    {
      box.classList.add("or-campi", "n" + vm.nsq);
      var riga = el("div", { class: "or-campi-riga" });
      for (var k = 0; k < vm.nsq; k++) (function (k) {
        var mem = membri(k), cp = mem[0] && mem[0].id === vm.capo[k] ? mem[0] : null, qui = mia === k;
        var capoEl = el("div", { class: "or-campo-capo" }, cp ? [ facciaL(el, cp.omino, cp.nome, k), el("span", { class: "or-campo-n", text: nomeDi(cp) }), el("small", { text: "👑 CAPO" }) ]
          : [ el("span", { class: "or-campo-vuoto", text: "👑 Manca il capo" }) ]);
        var altri = el("div", { class: "or-campo-altri" }, mem.filter(function (p) { return p !== cp; }).map(function (p) {
          return el("div", { class: "or-campo-p" + (p.id === cb.myId ? " tu" : "") }, [ facciaL(el, p.omino, p.nome, k), el("span", { class: "or-campo-n", text: nomeDi(p) }) ]);
        }));
        if (!mem.length) altri.appendChild(el("div", { class: "or-campo-vuoto", text: "Nessuno: servono 2" }));
        var piede = qui ? (capoIo ? el("div", { class: "or-campo-qui", text: "✓ Sei il capo" }) : el("button", { class: "or-campo-b capo", text: vm.nsq === 3 ? "👑 Faccio io" : "👑 Faccio io il capo", onclick: capo }))
          : io ? el("button", { class: "or-campo-b", onclick: function () { vai(k); } }, [ document.createTextNode(vm.nsq === 3 ? "Entra ›" : "Entra nei " + SQ[k].nome) ]) : null;   // (a 3 squadre le colonne sono strette: «Entra ›» su una riga)
        riga.appendChild(el("div", { class: "or-campo s" + k + (qui ? " mia" : ""), style: "--c:" + SQ[k].col }, [
          el("div", { class: "or-campo-testa" }, [ segno(k), el("b", { text: SQ[k].nome }), qui ? el("span", { class: "or-campo-tu", text: "LA TUA" }) : el("span", { class: "or-campo-num", text: String(mem.length) }) ]),
          capoEl, altri, piede ]));
      })(k);
      box.appendChild(riga);
    }
    if (cb.sonoHost) box.appendChild(el("div", { class: "or-sq-tasti" }, [ el("button", { class: "or-sq-b", text: "🔀 Squadre a caso", onclick: function () { cb.manda({ t: "mischia" }); } }) ]));
    stringiNomi(box);
  }
  // ✂️ niente nomi tagliati nelle squadre della saletta (ripasso del 16 dic 2026: a 360 «Mariagio…», «Massimil…» accanto a
  // «👑 CAPO»): se un nome non ci sta, prima «👑 CAPO» diventa solo «👑», poi la scritta si stringe (fino a 9 px)
  function stringiNomi(box) {
    function fai() {
      [].forEach.call(box.querySelectorAll(".or-campo-n"), function (n) {
        if (!n.clientWidth || n.scrollWidth <= n.clientWidth + 1) return;
        var sm = n.parentNode && n.parentNode.querySelector("small");
        if (sm && sm.textContent !== "👑") sm.textContent = "👑";
        var f = parseFloat(getComputedStyle(n).fontSize) || 13;
        while (n.scrollWidth > n.clientWidth + 1 && f > 9) { f -= 0.5; n.style.fontSize = f + "px"; }
      });
      // ↕️ niente scorrimento nella saletta (ripasso del 16 dic 2026: in 12 a 3 squadre a 360x640 «🔀 Squadre a caso» usciva di
      // 11 px): se la saletta non ci sta, le squadre si fanno più fitte (prima spazi, poi faccine e tasti più piccoli)
      var cont = box.closest && box.closest(".contenuto");
      if (!cont || !cont.clientHeight) return;
      ["fitto", "fitto2"].forEach(function (c) { if (cont.scrollHeight > cont.clientHeight + 1) box.classList.add(c); });
    }
    if (window.requestAnimationFrame) requestAnimationFrame(fai); else setTimeout(fai, 0);
  }
  // Lo schermo di gioco nello STUDIO TV (come gli altri giochi di Quiz & parole):
  // - in alto, ai lati del maxischermo, i capi sui loro podi (del colore della squadra);
  // - sul maxischermo il tabellone nello stile pulito e moderno: squadre con le faccine, indizio, caselle, chat della partita;
  // - in basso un bancone grande per squadra, con tutti i giocatori dietro;
  // - quando il capo dà l'indizio la telecamera va su di lui, l'indizio esce da una vignetta sopra la sua testa, poi torna al tabellone.
  var ST = null;
  function postiCapi(S, n) {   // i podi dei capi: in alto a sinistra e a destra (il terzo sotto a sinistra)
    var VW = S.VW, VH = S.VH, w = 0.34 * VW;
    var p = [{ cx: 0.245 * VW, top: 0.12 * VH, w: w, fila: 0 }, { cx: 1.755 * VW, top: 0.12 * VH, w: w, fila: 0 }, { cx: 0.245 * VW, top: 0.6 * VH, w: 0.3 * VW, fila: 0 }];
    return p.slice(0, Math.max(1, n));
  }
  function capiDi(ui, vm, cb) {   // chi sta sui podi (e se uno di loro sono io)
    var om = (cb.omini && cb.omini()) || {}, lista = [], io = -1, k2 = [];
    for (var k = 0; k < vm.nsq; k++) {
      var p = trova(vm, vm.capo[k]);
      lista.push({ nome: p ? p.nome : SQ[k].nome, omino: p ? (om[p.id] || null) : null, col: SQ[k].col });
      if (p && p.id === cb.myId) io = k;
      k2.push(p ? p.id : "");
    }
    return { lista: lista, io: io, k: k2.join(",") + "|" + nAvatar(om) + "|" + cb.myId };
  }
  function posizionaBanchi(ui, S) {   // i banconi delle squadre, in basso (si risistemano se cambia la misura dello schermo)
    if (!ui.banchi || !ui.banchi.length) return;
    var n = ui.banchi.length, VW = S.VW, VH = S.VH, larg = 1.92 * VW / n;
    ui.banchi.forEach(function (B, k) {
      var w = larg - 0.05 * VW, x = 0.04 * VW + k * larg + 0.025 * VW, top = 1.24 * VH, h = 0.52 * VH, s = B.el.style;
      if (n === 1) { w = 1.3 * VW; x = VW - w / 2; }   // (contro il Bot: un bancone solo, al centro)
      B.box = { x: x, y: top, w: w, h: h };
      s.left = x + "px"; s.top = top + "px"; s.width = w + "px"; s.height = h + "px"; s.fontSize = (Math.min(w, 0.92 * VW) * 0.045).toFixed(1) + "px";
    });
  }
  function srcAvatarBanco(ui, id, nome, faccia) {   // l'avatar di chi sta al bancone (anche con la faccia contenta o triste), come immagine
    var om = (ui.cb.omini && ui.cb.omini()) || {}, k = id + "|" + (faccia || "") + "|" + (om[id] ? 1 : 0);
    ui.facceB = ui.facceB || {};
    if (!ui.facceB[k]) { var svg = ST.avatarDi({ nome: nome, omino: om[id] || null }, faccia); ui.facceB[k] = svg ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg) : ""; }
    return ui.facceB[k];
  }
  function aggiornaBanchi(ui, vm) {
    var om = (ui.cb.omini && ui.cb.omini()) || {};
    ui.banchi.forEach(function (B, k) {
      var mem = vm.players.filter(function (p) { return p.team === k && p.id !== vm.capo[k]; });
      var key = mem.map(function (p) { return p.id + (p.via ? "-" : "") + (B.facce[p.id] || ""); }).join(",") + "|" + nAvatar(om);
      if (key === B.k) return;
      B.k = key;
      while (B.gente.firstChild) B.gente.removeChild(B.gente.firstChild);
      mem.forEach(function (p) {
        B.gente.appendChild(ui.el("div", { class: "or-persona" + (p.via ? " via" : "") + (B.facce[p.id] === "evviva" ? " evviva" : ""), "data-id": p.id }, [
          ui.el("img", { src: srcAvatarBanco(ui, p.id, p.nome, B.facce[p.id]), alt: "" }), ui.el("span", { text: p.nome }) ]));
      });
    });
  }
  // la regia: le scene della telecamera una dopo l'altra, senza accavallarsi (se ne arrivano troppe, le vecchie si saltano)
  function scena(ui, passi, subito) {   // subito = taglia la scena in corso (es. la suspense di una parola, la fine)
    if (subito) {
      ui.inPres = false;   // (una presentazione tagliata non c'è più: un tocco dopo non deve tagliare altro)
      (ui.tScena || []).forEach(clearTimeout); ui.tScena = []; ui.coda = []; ui.inScena = false; if (ui.vignetta) ui.vignetta.classList.remove("su");
      try { ST.viaTerzo(ui.S); } catch (e) {}   // (una presentazione tagliata a metà non lascia la scritta «Il capo dei Blu» sopra tutto)
    }
    ui.coda.push(passi);
    while (ui.coda.length > 2) ui.coda.shift();
    if (!ui.inScena) prossimaScena(ui);
  }
  function prossimaScena(ui) {
    var passi = ui.coda.shift(); if (!passi || !ui.S.vivo()) { ui.inScena = false; return; }
    ui.inScena = true; var t0 = 0; ui.tScena = [];
    var f = ui.veloce ? 0.6 : 1;   // ⚡ ritmo veloce: le scene della telecamera durano meno
    passi.forEach(function (p) { t0 += Math.round(p[0] * f); ui.tScena.push(setTimeout(function () { if (ui.S.vivo()) p[1](); }, t0)); });
    ui.tScena.push(setTimeout(function () { prossimaScena(ui); }, t0 + 60));
  }
  function scenaSospeso(ui, vm, s) {   // chi gira la parola la dice: vignetta sopra la sua testa al bancone; poi la casella trema e il pubblico fa "ooooh"
    var S = ui.S, B = ui.banchi[s.k], parola = (vm.tab[s.i] || {}).w || "", passi = [];
    // 🤖 il Bot: la sua casella trema un attimo sul tabellone (niente telecamera: p14); solo quando sta per vincere va sul suo
    // podio e la dice lui
    if (s.id === BOT_ID && !s.lungo) { scena(ui, [[0, function () { ST.suSchermo(S, 250); }], [250, function () {}]], true); return; }
    if (s.id === BOT_ID) {   // 🤖 il Bot dal suo podio dice la parola che scopre
      scena(ui, [[0, function () { ST.suLeggio(S, s.k, 450); ST.faccia(S, s.k, "pensa"); }],
        [450, function () { fumettoCapo(ui, s.k, "🤖 " + parola + "!"); suona("indizio"); }],
        [s.lungo ? 1100 : 500, function () { ui.vignetta.classList.remove("su"); ST.faccia(S, s.k, null); ST.suSchermo(S, 400); }],
        [400, function () { if (s.lungo) ST.FX.ohh(); }], [200, function () {}]], true);
      return;
    }
    if (!s.lungo) {   // 🎬 una parola "normale" (la squadra va sicura): resta il tabellone, la casella trema un attimo
      scena(ui, [[0, function () { ST.suSchermo(S, 250); }], [250, function () {}]], true);
      return;
    }
    var persona = B ? B.gente.querySelector("[data-id='" + s.id + "']") : null;
    function dove() { var b = B.box; return { x: b.x + persona.offsetLeft + persona.offsetWidth / 2, y: b.y + persona.offsetTop, b: b }; }
    if (B && persona) {
      passi.push([0, function () {
        var d = dove(), w = Math.min(d.b.w * 1.05, S.VW * 0.95), h = w * S.VH / S.VW;
        ST.inquadra(S, function () { return { x: d.x - w / 2, y: d.b.y + d.b.h * 0.42 - h / 2, w: w, h: h }; }, 450);
      }]);
      passi.push([450, function () {
        var d = dove(), V = ui.vignetta;
        V.style.left = d.x + "px"; V.style.top = (d.y + 2) + "px"; V.style.fontSize = (d.b.w * 0.07).toFixed(1) + "px";
        while (V.firstChild) V.removeChild(V.firstChild);
        V.appendChild(document.createTextNode(parola + "!")); V.style.setProperty("--c", SQ[s.k].col);
        V.classList.add("su"); suona("indizio");
      }]);
      passi.push([750, function () { ui.vignetta.classList.remove("su"); ST.suSchermo(S, 400); }]);
    } else passi.push([0, function () { ST.suSchermo(S, 300); }]);
    passi.push([400, function () { ST.FX.ohh(); }]);   // intanto la casella trema (classe "sospesa")
    passi.push([300, function () {}]);
    scena(ui, passi, true);
  }
  // (fino al 22 ott 2026 c'erano anche scenaTurno, la telecamera sul capo che pensa a ogni cambio di turno, e scenaIndizio,
  // la telecamera sul podio del capo che dà l'indizio: il tabellone spariva 2-5 secondi a ogni turno. Ora il tabellone resta
  // sempre in vista: il capo che pensa è nell'indizio, l'indizio esce grande sopra il tabellone: cartelloIndizio)
  // chi vince: coriandoli, applausi e telecamera sul bancone della squadra (tutti contenti), poi il tabellone svelato e, sopra,
  // il mio titolo scherzoso per un attimo. dopo = viene dopo un'altra scena (l'esplosione della parola nera): non la taglia
  function scenaFine(ui, k, dopo) {
    var S = ui.S, B = ui.banchi[k];
    if (ui.vm && ui.vm.vsBot && k === 1) {   // 🤖 ha vinto il Bot: niente coriandoli, lui esulta sul podio e voi vi disperate
      scena(ui, [[0, function () {
          ST.suLeggio(S, 1, 700); ST.faccia(S, 1, "esulta"); try { ST.FX.ohh(); } catch (e) {}
          var B0 = ui.banchi[0];
          if (B0) { B0.facce = {}; (ui.vm.players || []).forEach(function (p) { if (p.team === 0) B0.facce[p.id] = "triste"; }); aggiornaBanchi(ui, ui.vm); }
        }],
        [900, function () { fumettoCapo(ui, 1, "🤖 Ho vinto io!"); }],
        [1900, function () { ui.vignetta.classList.remove("su"); ST.suSchermo(S, 900); }], [900, function () { mioTitolo(ui); }]], !dopo);
      return;
    }
    scena(ui, [[0, function () {
        ST.coriandoli(); ST.FX.applauso("forte"); ST.faccia(S, k, "esulta");
        if (B) {
          (ui.vm.players || []).forEach(function (p) { if (p.team === k) B.facce[p.id] = "esulta"; });
          aggiornaBanchi(ui, ui.vm);
          ST.inquadra(S, function () { var b = B.box, w = b.w * 1.15, h = w * S.VH / S.VW; return { x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - h / 2, w: w, h: h }; }, 900);
        }
      }],
      [2800, function () { ST.suSchermo(S, 900); }], [900, function () { mioTitolo(ui); }]], !dopo);
  }
  // 💣 la parola nera che chiude la partita: prima un secondo e mezzo per il capo della squadra che l'ha girata, che esplode
  // (e chi l'ha girata al bancone), poi la festa di chi vince (scenaFine dopo)
  function scenaNera(ui, k, id) {
    var S = ui.S, B = ui.banchi[k];
    scena(ui, [[0, function () {
        if (B && id && ui.vm && id !== ui.vm.capo[k]) { B.facce = {}; B.facce[id] = "esploso"; aggiornaBanchi(ui, ui.vm); }
        ST.suLeggio(S, k, 400); ST.faccia(S, k, "esploso");
      }],
      [450, function () { fumettoCapo(ui, k, "💣 Noooo!"); }],
      [1050, function () { ui.vignetta.classList.remove("su"); ST.faccia(S, k, null); if (B) { B.facce = {}; aggiornaBanchi(ui, ui.vm); } }]], true);
  }
  // la telecamera sul bancone di una squadra (tutti i giocatori dentro l'inquadratura)
  function suBanco(ui, k, ms) {
    var S = ui.S, B = ui.banchi[k]; if (!B) return;
    ST.inquadra(S, function () { var b = B.box, w = b.w * 1.15, h = w * S.VH / S.VW; return { x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - h / 2, w: w, h: h }; }, ms);
  }
  function festaBanco(ui, k, si) {   // la squadra al bancone esulta col braccio alzato (o torna normale)
    var B = ui.banchi[k], vm = ui.vm; if (!B) return;
    B.facce = {};
    if (si) (vm.players || []).forEach(function (p) { if (p.team === k && p.id !== vm.capo[k]) B.facce[p.id] = "evviva"; });
    aggiornaBanchi(ui, vm);
  }
  function fumettoCapo(ui, k, testo) {   // il capo dice qualcosa dal suo podio (la stessa vignetta dell'indizio)
    if (ST.piatto) { var nc = trova(ui.vm, ui.vm && ui.vm.capo[k]); return cartello(ui, testo, nc ? nc.nome : "", SQ[k] ? SQ[k].col : null, 1500); }   // 📺 senza studio: la scritta grande sul tabellone
    var S = ui.S, p = S.posti[k] || S.posti[0], V = ui.vignetta;
    V.style.left = p.cx + "px"; V.style.top = (p.top + p.w * 0.04) + "px"; V.style.fontSize = (p.w * 0.12).toFixed(1) + "px";
    while (V.firstChild) V.removeChild(V.firstChild);
    V.appendChild(document.createTextNode(testo)); V.style.setProperty("--c", SQ[k] ? SQ[k].col : "#1f1f1f");
    V.classList.remove("su"); void V.offsetWidth; V.classList.add("su");
  }
  // 📢 la scritta grande, per un secondo e mezzo: cosa è appena successo e a chi tocca («😬 BOCCA era dei Blu!» / «Tocca ai
  // Blu»), con la faccia di chi conta (il capo che si arrabbia, chi esulta: le reazioni dello studio senza portare via il
  // tabellone). Sta sopra l'indizio e le squadre, non sopra le caselle: il tabellone resta leggibile. Non prende i tocchi e se
  // ne va da sola (si muovono solo opacità e transform). grande: un testo o un pezzo già fatto (la fascia dell'indizio);
  // fac = { id, nome, f } la faccia (f = l'espressione dello studio: "arrabbiato", "esploso", "esulta"…); cls = "ind" per l'indizio
  function cartello(ui, grande, piccolo, col, ms, fac, cls) {
    if (!ui.S.vivo()) return;
    clearTimeout(ui.tCartDopo);   // (una scritta che doveva uscire dopo questa, es. «c'è una nuova parola nera»: la nuova vince)
    if (!ui.cart) {
      ui.cartF = ui.el("span", { class: "or-cart-f" }); ui.cartB = ui.el("b"); ui.cartS = ui.el("small");
      // (prima la scritta grande e poi la piccola, anche nel testo; per l'indizio la piccola va sopra solo a vedersi: order)
      ui.cart = ui.el("div", { class: "or-cart" }, [ ui.cartF, ui.el("div", { class: "or-cart-tx" }, [ ui.cartB, ui.cartS ]) ]); ui.S.vista.appendChild(ui.cart);
    }
    var C = ui.cart;
    while (ui.cartB.firstChild) ui.cartB.removeChild(ui.cartB.firstChild);
    if (grande && grande.nodeType) ui.cartB.appendChild(grande); else ui.cartB.textContent = grande || "";
    ui.cartS.textContent = piccolo || ""; ui.cartS.style.display = piccolo ? "" : "none";
    while (ui.cartF.firstChild) ui.cartF.removeChild(ui.cartF.firstChild);
    var src = fac ? srcAvatarBanco(ui, fac.id, fac.nome, fac.f) : "";
    if (src) ui.cartF.appendChild(ui.el("img", { src: src, alt: "" }));
    C.className = "or-cart" + (src ? " con-f" : "") + (cls ? " " + cls : "");
    C.style.setProperty("--c", col || "#fff");
    // (23 dic 2026: «MONTAGN…», l'indizio di 9-14 lettere larghe era tagliato sui telefoni stretti: si stringe quanto basta)
    var pw = cls === "ind" && ui.cartB.querySelector(".or-fascia-w");
    if (pw) for (var fz = parseFloat(getComputedStyle(pw).fontSize) || 20; fz > 14 && pw.scrollWidth > pw.clientWidth; ) { fz--; pw.style.fontSize = fz + "px"; }
    posCartello(ui);
    void C.offsetWidth; C.classList.add("su");
    clearTimeout(ui.tCart); ui.tCart = setTimeout(function () { C.classList.remove("su"); }, ms || 1500);
  }
  // la scritta grande sta a metà dell'indizio (tra le squadre e il tabellone): sul maxischermo la vista e lo schermo coincidono
  function posCartello(ui) {
    try {
      var sch = ui.indZona && ui.indZona.offsetParent; if (!sch) return;
      var su = sch.offsetTop + (sch.offsetParent ? sch.offsetParent.offsetTop || 0 : 0);
      var y = su + ui.indZona.offsetTop + ui.indZona.offsetHeight / 2;
      // (revisione del 22 ott 2026) una scritta alta (a 360 px va su due righe, o l'indizio con la faccia) sale un po', sopra le
      // squadre: non deve coprire le caselle della prima riga
      var h = ui.cart.offsetHeight, tabTop = su + ui.tab.offsetTop;
      if (h && ui.tab.offsetHeight && y + h / 2 > tabTop - 3) y = Math.max(h / 2 + 4, tabTop - 3 - h / 2);
      ui.cart.style.setProperty("--or-cart-y", Math.round(y) + "px");
    } catch (e) {}
  }
  // la faccia per la scritta grande: chi ha girato, o il capo di una squadra
  function facDi(vm, id, f) { var p = trova(vm, id); return p ? { id: id, nome: p.nome, f: f || null } : null; }
  // la scritta di una mossa (dalla riga nuova della chat): solo quando cambia qualcosa che non si vede da sé
  // (ripasso del 16 dic 2026: la scritta che chiude un turno, «😐 DISCO: di nessuno · Tocca ai Blu», restava 1,5 s, uno stacco
  // troppo breve per leggerla tutta: ora 2,3 s. Il gioco intanto va avanti sotto: il capo di turno può già scrivere)
  var CAMBIO_MS = 2300;
  function cartelloMossa(ui, vm, e) {
    var col = SQ[e.k] ? SQ[e.k].col : "#fff", dopo = e.dopo != null ? toccaA(vm, e.dopo) : "", capo = vm.capo[e.k];
    if (e.t === "passo") return cartello(ui, vm.vsBot ? "✋ Passate" : "✋ I " + SQ[e.k].nome + " passano", dopo, col, CAMBIO_MS, facDi(vm, e.id));
    if (e.t === "sis" && e.ban) return cartello(ui, e.ban[0], e.ban[1], SQ[e.k] ? SQ[e.k].col : "#fff", CAMBIO_MS);
    if (e.t !== "gira") return;
    if (vm.fase === "fine" && e.c !== "x") return;   // (l'ultima parola che chiude la partita: lo dice la fine, in alto)
    if (e.id === BOT_ID && vm.vsBot) return cartello(ui, "🤖 " + nomeBot(vm) + " scopre " + e.w, e.r != null ? (e.r === 1 ? "Gliene manca una!" : "Gliene mancano " + e.r) : "", SQ[1].col, 0, facDi(vm, BOT_ID, "esulta"));
    if (e.oro) return cartello(ui, "⭐ " + e.w + ": la parola d'oro!", vm.vsBot ? "Continuate a indovinare" : "I " + SQ[e.k].nome + " continuano", "#fcc419", 0, facDi(vm, e.id, "esulta"));
    if (e.c === "x") {
      cartello(ui, "💣 " + e.w + ": la parola nera!", vm.fase === "fine" ? "" : (vm.vsBot ? "" : "I " + SQ[e.k].nome + " sono fuori · ") + dopo, "#e03131", 1600, facDi(vm, capo, "esploso"));
      // (a 3 squadre la partita va avanti con una nuova parola nera: subito dopo, la seconda scritta per tutti)
      if (e.nn && vm.fase !== "fine") ui.tCartDopo = setTimeout(function () {
        if (ui.S.vivo()) cartello(ui, "💣 Attenti: c'è una nuova parola nera!", "I capi la vedono sulla loro mappa", "#e03131", 2600);
      }, 1700);
      return;
    }
    if (e.c === e.k) { if (e.fin) cartello(ui, "✅ " + e.w + ": giusta!", "Finiti i tentativi · " + dopo, col, CAMBIO_MS, facDi(vm, e.id, "esulta")); return; }
    if (e.c === "n") return cartello(ui, "😐 " + e.w + ": di nessuno", dopo, "#a39c88", CAMBIO_MS, facDi(vm, capo, "triste"));
    if (SQ[e.c]) return cartello(ui, "😬 " + e.w + " era " + (vm.vsBot && e.c === 1 ? "di " + nomeBot(vm) : "dei " + SQ[e.c].nome) + "!", dopo, SQ[e.c].col, CAMBIO_MS, facDi(vm, capo, "arrabbiato"));
  }
  // 👑 l'indizio appena dato esce grande sopra il tabellone (la telecamera non va più sul podio del capo: p9): la faccia del capo
  // e l'indizio sulla fascia del colore della squadra col numero dorato, per un secondo e mezzo; poi resta lì sotto, nell'indizio
  function cartelloIndizio(ui, vm, e) {
    var sq = SQ[e.k] || SQ[0];
    // (revisione del 22 ott 2026) un indizio dato mentre c'è ancora la presentazione la taglia: si legge sul tabellone, non
    // sopra lo studio. E «💭 … pensava a» del turno di prima se ne va (anche se doveva ancora uscire): non copre l'indizio nuovo
    if (ui.inPres) saltaPresentazione(ui);
    clearTimeout(ui.tPens); clearTimeout(ui.tPens2); if (ui.pensEl) ui.pensEl.classList.remove("su");
    cartello(ui, fascia(ui, e.k, e.p, e.num, e.z), "👑 " + e.nome + (vm.vsBot ? "" : " · capo dei " + sq.nome), sq.col, 1500, facDi(vm, e.id, "esulta"), "ind");
    suona("indizio");
  }
  // la fascia dell'indizio: del colore (e col disegno) della squadra, col segno, la parola e il numero dorato
  function fascia(ui, k, parola, n, z) {
    var L = String(parola).length;
    return ui.el("span", { class: "or-fascia s" + k + (L > 18 ? " lunghissima" : L > 14 ? " lunga" : L > 10 ? " media" : "") }, [ segno(k), ui.el("span", { class: "or-fascia-w", text: parola }), ui.el("span", { class: "n", text: numTx(n, z) }) ]);
  }
  // 🎭 a fine partita, dopo la festa: il mio titolo scherzoso, grande per un attimo («🎯 Il cecchino · 5 parole giuste girate»)
  function mioTitolo(ui) {
    var vm = ui.vm; if (!vm || vm.fase !== "fine" || !ui.cb) return;
    if (ui.foglio) return;   // (ha già aperto una scheda, es. «🎭 I titoli»: niente scritta grande sopra)
    var x = (vm.titoli || []).filter(function (q) { return q && q.id === ui.cb.myId; })[0];
    if (x) cartello(ui, x.icona + " " + x.titolo, "Il tuo titolo: " + x.dett, "#fcc419", 2600);
  }
  // 💭 a fine turno, al posto dell'indizio (tra le squadre e il tabellone: non copre più la prima riga di parole né i punteggi,
  // p11): «Paky pensava a: ONDA ✓ SALE ✓ +1 🤫» con la battuta dello studio, dopo la scritta grande della mossa (contro il Bot
  // dopo che il Bot ha scoperto la sua parola); a fine partita no: lì c'è «🤔 Cosa intendevi?» con tutto
  function mostraPensava(ui, e) {
    if (!ui.vm || ui.vm.fase !== "gioco") return;
    var el = ui.el, ok = e.ok || [], n = e.nasc || 0, sq = SQ[e.k] || SQ[0];
    var battuta = !ok.length ? "🤫 Nessuna trovata: si scopre a fine partita!" : !n ? (ok.length >= 2 ? "🧠 Sintonia perfetta!" : "🧠 Proprio quella!") : "🤝 Quasi! " + (n === 1 ? "Una resta segreta" : n + " restano segrete") + " fino alla fine";
    if (!ui.pensEl || ui.pensEl.parentNode !== ui.indZona) { ui.pensEl = el("div", { class: "or-pens" }); ui.indZona.appendChild(ui.pensEl); }
    var P = ui.pensEl, giri = 0;
    clearTimeout(ui.tPens); clearTimeout(ui.tPens2); P.classList.remove("su");   // (quello di prima, se c'è ancora, se ne va)
    function mostra() {
      if (!ui.S.vivo() || !ui.vm || ui.vm.fase !== "gioco") return;
      // (mai insieme alla scritta grande di una mossa, né mentre il Bot sta per scoprire la sua parola: si aspetta un attimo)
      if (giri++ < 16 && ((ui.cart && ui.cart.classList.contains("su")) || (ui.vm.vsBot && ui.vm.passo === "bot"))) { ui.tPens = setTimeout(mostra, 250); return; }
      while (P.firstChild) P.removeChild(P.firstChild);
      P.style.setProperty("--c", sq.col);
      var chips = ok.map(function (w) { return el("span", { class: "or-pens-c s" + e.k }, [ segno(e.k), document.createTextNode(w + " ✓") ]); });
      var segr = n ? el("span", { class: "or-pens-c segreta", text: (ok.length ? "+" : "") + n + " 🤫" }) : null;
      var tit = el("div", { class: "or-pens-tit" }, [ faccia(ui, e.id, e.nome), el("b", { text: "💭 " + e.nome + " pensava a:" }) ].concat(chips).concat(segr ? [ segr ] : []));
      var bat = el("div", { class: "or-pens-bat", text: battuta });
      P.appendChild(tit); P.appendChild(bat);
      // sta tutto al posto dell'indizio (mai sopra il tabellone o i punteggi): se non ci sta, prima via la battuta, poi le
      // parole in più diventano «+2»
      var alto = ui.indZona.offsetHeight + 1;
      if (P.offsetHeight > alto) bat.style.display = "none";
      // (22 dic 2026: prima di togliere le parole si toglie il nome, c'è già la sua faccia: in due parole a 360 px si leggeva
      // «GORGONZOLA +1». E il «+1» si conta mentre si misura: messo dopo mandava la riga a capo sul tabellone)
      if (P.offsetHeight > alto) tit.querySelector("b").textContent = "💭";
      var tolte = 0, piu = null;
      while (P.offsetHeight > alto && chips.length > 1) {
        tit.removeChild(chips.pop()); tolte++;
        if (!piu) { piu = el("span", { class: "or-pens-c s" + e.k }); if (segr) tit.insertBefore(piu, segr); else tit.appendChild(piu); }
        piu.textContent = "+" + tolte + " ✓";
      }
      P.classList.add("su"); suona(ok.length && !n ? "giusta" : "indizio");
      if (ok.length && !n) { var io = trova(ui.vm, ui.cb.myId); if (io && io.team === e.k) try { if (navigator.vibrate) navigator.vibrate(30); } catch (x) {} }   // sintonia perfetta: un colpetto alla squadra
      ui.tPens2 = setTimeout(function () { P.classList.remove("su"); }, ui.veloce ? 2600 : 3600);
    }
    ui.tPens = setTimeout(mostra, ui.veloce ? 900 : 1500);
  }
  // (fino al 22 ott 2026 c'era anche «reazione»: a ogni parola sbagliata la telecamera andava sul capo che si arrabbiava e a
  // ogni ultima parola giusta sul bancone che esultava, 2-5 secondi senza tabellone. Ora le facce sono nella scritta grande)
  // 🎬 all'inizio della partita (p10). Intera (solo la prima partita della stanza): tutto lo studio con le squadre che
  // esultano, poi ogni squadra al suo bancone col nome del capo (contro il Bot: voi, poi il Bot sul suo podio), poi il
  // tabellone: circa 2 secondi e mezzo (3 a tre squadre). «capi» (alla rivincita): solo i capi nuovi sui loro podi, un secondo a testa.
  // Dura quanto dice durataPres (l'host ci conta per la clessidra). Un tocco la salta: saltaPresentazione
  function presentazione(ui, pres) {
    var S = ui.S, vm = ui.vm, passi = [];
    function nomiDi(k) {
      var capo = trova(vm, vm.capo[k]), altri = (vm.players || []).filter(function (p) { return p.team === k && p.id !== vm.capo[k] && !p.via; }).map(function (p) { return p.nome; });
      return (capo ? ["👑 " + capo.nome] : []).concat(altri).join(" · ");
    }
    if (pres.t === "capi") {
      (pres.k || []).forEach(function (k, j) {
        var capo = trova(vm, vm.capo[k]); if (!capo) return;
        passi.push([j ? 1000 : 0, function () { ST.suLeggio(S, k, 400); ST.faccia(S, k, "esulta"); ST.terzo(S, k, capo.nome, "Il capo dei " + SQ[k].nome, "👑"); }]);
      });
      if (!passi.length) return;
      passi.push([1000, function () { (pres.k || []).forEach(function (k) { ST.faccia(S, k, null); }); ST.viaTerzo(S); ST.suSchermo(S, 400); }], [400, function () { ui.inPres = false; }]);
    } else {
      passi.push([0, function () {
        ST.largo(S, 0); ST.FX.applauso("piano");
        ui.banchi.forEach(function (B, k) { festaBanco(ui, k, true); });
        for (var k = 0; k < vm.nsq; k++) ST.faccia(S, k, "esulta");
        ST.terzo(S, null, "Parole in Codice", vm.vsBot ? "Voi contro il Bot" : vm.nsq === 3 ? "Rossi, Blu e Verdi" : "Rossi contro Blu", "🕵️");
      }]);
      var squadre = vm.vsBot ? [0, 1] : [0, 1, 2].slice(0, vm.nsq);
      squadre.forEach(function (k, j) {
        passi.push([j ? 650 : 600, function () {
          if (vm.vsBot && k === 1) { var bot = trova(vm, BOT_ID); ST.suLeggio(S, 1, 350); ST.terzo(S, 1, bot ? bot.nome : "Bot", trova(vm, ui.cb.myId) ? "Il vostro avversario (Bot)" : "L'avversario (Bot)", "🤖"); return; }
          suBanco(ui, k, 350); ST.terzo(S, null, vm.vsBot ? "Voi!" : "I " + SQ[k].nome + "!", nomiDi(k), vm.vsBot ? "👥" : SQ[k].em);
        }]);
      });
      passi.push([650, function () {
        ST.viaTerzo(S); ST.suSchermo(S, 400);
        ui.banchi.forEach(function (B, k) { festaBanco(ui, k, false); });
        for (var k = 0; k < vm.nsq; k++) ST.faccia(S, k, null);
      }], [400, function () { ui.inPres = false; }]);
    }
    scena(ui, passi, true);
    ui.inPres = true;
  }
  // un tocco durante la presentazione la salta (solo su questo telefono): subito il tabellone
  function saltaPresentazione(ui) {
    if (!ui.inPres) return;
    ui.inPres = false;
    var S = ui.S, vm = ui.vm;
    scena(ui, [[0, function () {
      ST.viaTerzo(S); ST.suSchermo(S, 300);
      ui.banchi.forEach(function (B, k) { festaBanco(ui, k, false); });
      for (var k = 0; k < (vm ? vm.nsq : 0); k++) ST.faccia(S, k, null);
    }], [300, function () {}]], true);
  }
  function creaSchermo(t, vm, cb) {
    stile(); ST = window.SGStudio;
    var el = t.el;
    var ui = { t: t, el: el, bid: vm.bid, cb: cb, vm: vm, carte: [], kSotto: "", pan: [], ultimaN: vm.ultima ? vm.ultima.n : 0, facce: {}, logN: 0,
      nsq: vm.nsq, banchi: [], coda: [], inScena: false, avviato: false, veloce: vm.ritmo === "veloce" };
    var capi = capiDi(ui, vm, cb);
    ui.kCapi = capi.k;
    if (window.__ORDINE) window.__ORDINE.ui = ui;   // (per le prove)
    ui.S = ST.crea(t, capi.lista, { io: capi.io, esci: function () { ui.cb.onEsci(true); }, titolo: "Parole in Codice", logo: ["PAROLE", "IN CODICE"],
      posti: function (S) { return postiCapi(S, ui.nsq); }, dopoLayout: function (S) { posizionaBanchi(ui, S); adattaScritte(ui); },
      punti: false });   // 📺 senza studio: le squadre con le faccine sono già sul tabellone (niente podi dei capi né banconi)
    var S = ui.S;
    S.vista.classList.add("or-studio");
    // (c1) il ‹ dello studio chiede sempre «Uscire dalla partita?»: qui lo chiede il gioco, con la domanda giusta (l'host: «👑 Lascia
    // la partita a Giulia» o «🏁 Chiudi per tutti»; il capo: «i compagni ne scelgono un altro»). Il tasto resta lo stesso, col
    // suo posto e il suo aspetto: cambia solo cosa fa (una copia senza il comando dello studio)
    var bEsci = S.vista.querySelector(".st-esci");
    if (bEsci && bEsci.parentNode) {
      var bE2 = bEsci.cloneNode(true);
      bEsci.parentNode.replaceChild(bE2, bEsci);
      bE2.addEventListener("click", function () { if (ui.cb && ui.cb.onEsci) ui.cb.onEsci(false); });
    }
    if (t.guarda && !t.eliminazione) S.vista.classList.add("st-con-targa");   // chi guarda soltanto: il posto della targhetta del core in basso
    // il tabellone finisce sopra la barra dei tasti anche quando la barra cresce da sola (es. «👥 Avete giocato con» che arriva dopo)
    try { if (window.ResizeObserver && S.barraEl) new ResizeObserver(function () { if (S.barraEl.offsetHeight) S.vista.style.setProperty("--or-barra", (S.barraEl.offsetHeight + 6) + "px"); }).observe(S.barraEl); } catch (e) {}
    for (var k = 0; k < vm.nsq; k++) ST.testoLeggio(S, k, nomeSq(vm, k).toUpperCase());
    // il maxischermo (stile «C · Moderna e chiara», 22 ott 2026): squadre con le faccine, indizio, il TABELLONE che prende tutto
    // lo spazio libero, e sotto la chat in una striscia di 2 righe (si apre toccandola)
    var pannelli = el("div", { class: "or-pannelli" });
    for (k = 0; k < vm.nsq; k++) {
      var P = { n: el("b", { class: "or-pan-n" }), facce: el("div", { class: "or-facce" }), kf: "" };
      P.el = el("div", { class: "or-pan s" + k, style: "--c:" + SQ[k].col }, [ el("div", { class: "or-pan-testa" }, [
        el("span", { class: "or-pan-nome" }, [ segno(k), document.createTextNode((vm.vsBot && k === 1 ? "🤖 " : "") + nomeSq(vm, k)) ]), P.n ]), P.facce ]);
      ui.pan.push(P); pannelli.appendChild(P.el);
    }
    ui.ind = el("div", { class: "or-ind" });
    ui.indZona = el("div", { class: "or-ind-zona" }, [ ui.ind ]);   // (sopra l'indizio, per un attimo, «💭 Luca pensava a…»)
    ui.tab = el("div", { class: "or-tab" + (vm.tab.length <= 20 ? " venti" : "") });
    vm.tab.forEach(function (c, i) {
      var piu = /\s/.test(c.w);   // (le parole vostre con lo spazio, «ZIO GINO», vanno a capo solo lì)
      var w = el("span", { class: "or-w" + (piu ? " piu" : ""), text: c.w }), pr = el("span", { class: "or-pr" }), sg = segno(null);   // pr = le faccine di chi l'ha segnata (sul bordo); sg = il segno della squadra
      var b = el("button", { class: "or-carta" }, [ sg, w, pr ]);
      b.addEventListener("click", function () { tocca(ui, i); });
      b.addEventListener("mousedown", function (e) { if (ui.scrive) e.preventDefault(); });   // (il capo che scrive: la tastiera resta aperta)
      ui.carte.push({ b: b, pr: pr, w: w, sg: sg, parola: c.w, cls: "" }); ui.tab.appendChild(b);
    });
    ui.log = el("div", { class: "or-log" });
    ui.chat = el("div", { class: "or-chat" }, [ ui.log ]);
    // la chat: chiusa è una striscia con le ultime 2 righe; un tocco la apre sopra il tabellone (tutta, scorre), un altro la
    // chiude. Aperta, toccando la riga di una parola girata si chiude e la casella si illumina sul tabellone
    ui.log.addEventListener("click", function (ev) {
      if (!ui.chatAperta) { apriChat(ui, true); return; }
      var riga = ev.target && ev.target.closest ? ev.target.closest(".or-l") : null, parole = riga && riga._parole;
      apriChat(ui, false);
      if (parole && parole.length) lampoParole(ui, parole);
    });
    // 💬 (20 nov 2026, il proprietario: «che in partita si capisca che c'è una chat con le parole scritte di tutti e il numero»;
    // scelta la A) chiusa, la striscia dice cos'è, «💬 Chat della partita · Apri ▲», e sotto mette in fila gli indizi di tutte le
    // squadre col numero e il colore (quante parole giuste ha fatto trovare). Un tocco la apre sopra il tabellone, come prima
    ui.chAi = el("div", { class: "or-chA-ind" });
    ui.chA = el("div", { class: "or-chA" }, [ el("div", { class: "or-chA-testa" }, [ el("b", { text: "💬 Chat della partita" }), el("span", { class: "or-chA-apri", text: "Apri ▲" }) ]), ui.chAi ]);
    ui.chA.addEventListener("click", function () { apriChat(ui, true); });
    ui.chat.appendChild(ui.chA); ui.chat.classList.add("pA");
    ST.vuota(S.sch);
    S.sch.appendChild(el("div", { class: "or-sch" }, [ pannelli, ui.indZona, ui.tab, ui.chat ]));
    // le scritte delle caselle si rimisurano quando il tabellone cambia misura (la barra in basso cresce o cala)
    try { if (window.ResizeObserver) { ui.roTab = new ResizeObserver(function () { if (!ui.S.vivo()) { ui.roTab.disconnect(); return; } adattaScritte(ui); interiStriscia(ui); if (ui.cart && ui.cart.classList.contains("su")) posCartello(ui); });   // (22 dic 2026: la scritta grande si prendeva il posto PRIMA che il tabellone cambiasse misura, chiusa la tastiera del capo: finiva sul ruolo in alto o sulla prima riga)
      ui.roTab.observe(ui.tab); } } catch (e) {}
    // i banconi delle squadre e la vignetta del capo, nello studio
    ui.banchiEl = el("div", { class: "or-banchi" }); S.mondo.appendChild(ui.banchiEl);
    for (k = 0; k < (ST.piatto ? 0 : vm.nsq); k++) {   // (senza studio niente banconi: le squadre sono sul tabellone)
      if (vm.vsBot && k === 1) continue;   // (il Bot non ha un bancone: sta sul suo podio)
      var B = { gente: el("div", { class: "or-banco-gente" }), facce: {}, k: "" };
      B.el = el("div", { class: "or-banco", style: "--c:" + SQ[k].col }, [ B.gente, el("div", { class: "or-banco-fronte" }, [ el("span", { text: SQ[k].nome.toUpperCase() }) ]) ]);
      ui.banchiEl.appendChild(B.el); ui.banchi.push(B);
    }
    posizionaBanchi(ui, S);
    ui.vignetta = el("div", { class: "or-vignetta" }); S.mondo.appendChild(ui.vignetta);
    // in basso i tasti (nella barra dello studio), e un avviso che compare sopra
    ui.sotto = el("div", { class: "or-sotto" });
    ST.barra(S, [ ui.sotto ]);
    ui.msg = el("div", { class: "or-toast" }); S.vista.appendChild(ui.msg);
    // il mio ruolo, sempre scritto in alto tra ‹ e la musica («🔴 Sei nei Rossi · indovini tu», «👑 Sei il capo dei Blu», «👀 Guardi»)
    ui.ruoloEl = el("div", { class: "or-ruolo" }); S.vista.appendChild(ui.ruoloEl);
    // i conti alla rovescia (attesa di chi manca, clessidra del capo): cambia solo il numero, una volta al secondo
    ui.conti = {};
    ui.tConti = setInterval(function () {
      if (!S.vivo()) { clearInterval(ui.tConti); return; }
      Object.keys(ui.conti).forEach(function (k) {
        var c = ui.conti[k]; if (!c.el.isConnected || c.fermo) return; var resta = c.fino - Date.now(), tx = mmss(resta); if (c.el.textContent !== tx) c.el.textContent = tx;
        if (k === "cless") {   // ⏳ gli ultimi 10 secondi: rossa, e il tic a chi ha la clessidra
          var rosso = resta <= 10000 && resta > 0, box = c.el.parentNode;
          if (box && box.classList.contains("or-cless") && box.classList.contains("rosso") !== rosso) box.classList.toggle("rosso", rosso);
          if (rosso && ui.ticMio) suona("tic");
        }
      });
    }, 1000);
    // all'inizio di una partita uno sguardo a tutto lo studio, poi il tabellone
    ST.suSchermo(S, 0);
    adattaScritte(ui); setTimeout(function () { adattaScritte(ui); }, 80);   // (appena lo schermo ha le sue misure)
    // 🎬 la presentazione (p10): intera solo alla prima partita della stanza, alla rivincita solo i capi nuovi (o niente);
    // un tocco sullo schermo la salta (solo per chi tocca)
    if ((vm.log || []).length <= 1 && vm.fase === "gioco" && vm.pres && vm.pres.t) presentazione(ui, vm.pres);
    S.vista.addEventListener("pointerdown", function () { if (ui.inPres) saltaPresentazione(ui); }, { passive: true });
    return ui;
  }
  // la scritta di ogni casella: la più grande che ci sta in larghezza (misurata davvero) e in proporzione all'altezza della
  // casella (sui telefoni lunghi fino a 17 px), mai sotto i 9 px. Una parola che a 9 px non ci sta si STRINGE (scaleX): mai a
  // capo a metà (TRANSFORME/RS, CATAMARAN/O: p3). Niente margine ai lati dentro le carte: IPPOPOTAMO e MATRIMONIO su una riga
  var misuratore = null;
  function adattaScritte(ui) {
    if (!ui.carte || !ui.carte.length) return;
    var b0 = ui.carte[0].b, L = b0.clientWidth, H = b0.clientHeight; if (L <= 0 || H <= 0) return;
    // (caselle basse: il segno della squadra più piccolo e più nell'angolo, così non tocca la parola)
    var basse = H < 46; if (ui.basse !== basse) { ui.basse = basse; ui.tab.classList.toggle("basse", basse); }
    var cs = getComputedStyle(ui.carte[0].w), font = (cs.fontWeight || "800") + " 100px " + cs.fontFamily,
        chiave = L + "x" + H + "|" + font + "|" + ui.carte.map(function (C) { return C.parola; }).join(",");
    if (ui.misureScritte === chiave) return;   // (le stesse misure di prima: niente da rifare)
    ui.misureScritte = chiave;
    if (!misuratore) misuratore = document.createElement("canvas").getContext("2d");
    misuratore.font = font;
    var spazio = L - 3, max = Math.max(11, Math.min(pcLargo() ? 30 : 17, H * 0.27)), alto = H - 9;
    // (7 nov 2026, il proprietario: le parole tutte della STESSA grandezza, per chi indovina e per il capo: la misura è quella
    // in cui ci sta la parola più lunga del tabellone. Prima ogni parola aveva la sua e il tabellone sembrava disordinato)
    var misure = ui.carte.map(function (C) {
      var pezzi = String(C.parola).split(" "), largo = 0;
      // (la larghezza di 1 px di scritta, con lo spazio tra le lettere di .or-w: -0,02em a lettera)
      pezzi.forEach(function (p) { largo = Math.max(largo, misuratore.measureText(p).width / 100 - 0.02 * p.length); });
      var fs = Math.min(max, spazio / (largo || 1));
      if (pezzi.length > 1) fs = Math.min(fs, alto / (pezzi.length * 1.1));
      return fs;
    });
    var uguale = Math.min.apply(null, misure);
    ui.carte.forEach(function (C, i) {
      var fs = uguale, stringi = 1;
      // (sotto i 9 px non si scende: lì si stringono in larghezza solo le parole che non ci stanno)
      if (fs < 9) { stringi = Math.min(1, Math.max(0.6, misure[i] / 9)); fs = 9; }
      var tx = fs.toFixed(1) + "px", tr = stringi < 0.995 ? "scaleX(" + stringi.toFixed(3) + ")" : "";
      if (C.w.style.fontSize !== tx) C.w.style.fontSize = tx;
      if (C.w.style.transform !== tr) C.w.style.transform = tr;
    });
  }
  // 💬 gli indizi di tutti, in ordine: { k, p, num, z, ok = parole giuste trovate con quell'indizio }
  function indiziTutti(vm) {
    var l = [], cur = null;
    (vm.log || []).forEach(function (e) {
      if (e.t === "ind") { cur = { k: e.k, p: e.p, num: e.num, z: e.z, ok: 0 }; l.push(cur); }
      else if (e.t === "gira" && cur && e.k === cur.k && e.c === e.k) cur.ok++;
    });
    return l;
  }
  function chipIndizio(ui, x, cls) {
    return ui.el("span", { class: "or-ch-c s" + x.k + (cls ? " " + cls : ""), style: "--c:" + SQ[x.k].col }, [ segno(x.k), ui.el("b", { text: x.p + " " + numTx(x.num, x.z) }) ]
      .concat(x.ok ? [ ui.el("small", { text: "✓" + x.ok }) ] : []));
  }
  function striscia(ui, vm) {   // la striscia della chat chiusa: gli indizi in fila, il più nuovo per primo a sinistra
    var L = indiziTutti(vm), kk = L.map(function (x) { return x.k + x.p + x.num + "/" + x.ok; }).join(",");
    if (ui.kChP === kk) return; ui.kChP = kk;
    while (ui.chAi.firstChild) ui.chAi.removeChild(ui.chAi.firstChild);
    if (!L.length) ui.chAi.appendChild(ui.el("span", { class: "or-chA-vuoto", text: "Qui gli indizi di tutte le squadre" }));
    L.slice().reverse().forEach(function (x, i) { ui.chAi.appendChild(chipIndizio(ui, x, i === 0 ? "ultimo" : "")); });
    interiStriscia(ui);
  }
  // (il Cervello, 20 nov: «che si legga sempre intero») un indizio che non ci sta tutto nella striscia non si mostra a metà
  function interiStriscia(ui) {
    if (!ui.chAi) return;
    var W = ui.chAi.clientWidth; if (!W) return;
    [].forEach.call(ui.chAi.children, function (c) { c.style.display = ""; });
    [].forEach.call(ui.chAi.children, function (c, i) { if (i && c.offsetLeft - ui.chAi.offsetLeft + c.offsetWidth > W + 0.5) c.style.display = "none"; });
  }
  // la chat si apre (sopra il tabellone, dall'alto del tabellone fino alla barra) o si chiude (la striscia con le ultime 2 righe)
  function apriChat(ui, si) {
    si = !!si;
    if (ui.chatAperta === si && ui.chat.classList.contains("aperta") === si) return;
    ui.chatAperta = si;
    if (si) altezzaChat(ui);
    ui.chat.classList.toggle("aperta", si);
    giuChat(ui);
  }
  function altezzaChat(ui) {   // la chat aperta va dall'alto del tabellone fino alla barra (anche se intanto la barra cambia)
    var h = Math.max(ui.chat.offsetHeight, ui.chat.offsetTop + ui.chat.offsetHeight - ui.tab.offsetTop) + "px";
    if (ui.chat.style.getPropertyValue("--or-chat-h") !== h) ui.chat.style.setProperty("--or-chat-h", h);
  }
  // la chat scende sempre fino all'ultima riga (p7): chiusa lo fa da sola (le righe stanno in fondo), aperta la porto giù io
  function giuChat(ui) { if (ui.log) ui.log.scrollTop = ui.log.scrollHeight; }
  // un conto alla rovescia che si aggiorna da solo (ms = quanto manca adesso)
  function conto(ui, nome, ms, fermo) {   // fermo: ⏸ resta com'è (la clessidra fermata dall'host)
    var c = ui.conti[nome];
    if (!c) c = ui.conti[nome] = { el: ui.el("b", { class: "or-conto" }) };
    c.fino = Date.now() + ms; c.fermo = !!fermo; c.el.textContent = mmss(ms);
    return c.el;
  }
  // chi sono io in questa partita
  function ruolo(vm, cb) {
    var io = trova(vm, cb.myId), team = io ? io.team : -1;
    var gu = !!(io && io.gu && vm.fase === "gioco");   // 👀 ho visto la mappa dei capi (ero il capo): questa partita la guardo
    var capo = team >= 0 && vm.capo[team] === cb.myId;
    var cP = team >= 0 ? trova(vm, vm.capo[team]) : null;
    var capoVia = team >= 0 && vm.fase === "gioco" && vm.fuori.indexOf(team) < 0 && (!cP || !!cP.via);
    var capoEsc = capoVia && !!(cP && cP.esc);   // 🚪 il nostro capo è uscito apposta (ha toccato «Esci»)
    // altri = in squadra c'è ancora qualcuno oltre a me che può indovinare (se no fare il capo non serve)
    var altri = team >= 0 && vm.players.some(function (p) { return p.team === team && !p.via && !p.gu && p.id !== cb.myId && p.id !== vm.capo[team]; });
    var prossimo = (vm.prossimi || []).some(function (p) { return p.id === cb.myId; });
    // 🤔 io capo ho appena dato l'indizio: posso dire (di nascosto) quali parole intendevo, finché la squadra cerca (se non le ho
    // già segnate mentre scrivevo: ind.pen)
    var ind = vm.indizio, intendo = vm.fase === "gioco" && !!vm.intendi && capo && team === vm.turno && vm.passo === "indovina" &&
      !!ind && ind.id === cb.myId && ind.x != null && !ind.pen && !INTESI[vm.bid + "|" + ind.x];
    // 👑 posso fare io il capo: se la mia squadra l'ha aspettato 3 minuti e non è tornato, oppure SUBITO se è uscito apposta
    // (ma non mentre stiamo indovinando: l'indizio c'è già, il capo serve al prossimo turno)
    var prendi = !gu && capoVia && altri && ((!!vm.attesa && vm.attesa.k === team && !!vm.attesa.capo && !!vm.attesa.scad) ||
      (capoEsc && !(team === vm.turno && vm.passo === "indovina")));
    // ✍️ tocca a me dare l'indizio (turno = il mio turno di capo; scrivo = c'è il campo: se manca qualcuno si aspetta e il campo non c'è)
    var turnoInd = vm.fase === "gioco" && capo && team === vm.turno && vm.passo === "indizio" && vm.fuori.indexOf(team) < 0;
    return { io: io, team: team, capo: capo, capoVia: capoVia, capoEsc: capoEsc, altri: altri, prendi: prendi, prossimo: prossimo, gu: gu,
      mioTurno: vm.fase === "gioco" && team === vm.turno && !gu,
      indovino: vm.fase === "gioco" && team === vm.turno && !capo && !gu && vm.passo === "indovina", intendo: intendo, turnoInd: turnoInd, scrivo: turnoInd && !vm.attesa };
  }
  // 🤔 le parole che il capo sta segnando come "intese" (solo sul suo telefono, finché non tocca «Fatto»)
  var INTESI = {}, SEL = { k: "", l: [] };
  function selDi(vm) { var k = vm.bid + "|" + (vm.indizio ? vm.indizio.x : ""); if (SEL.k !== k) SEL = { k: k, l: [] }; return SEL.l; }
  function maxSel(vm) { return vm.indizio && vm.indizio.n > 0 ? vm.indizio.n : 9; }
  function tocca(ui, i) {
    var vm = ui.vm, r = ruolo(vm, ui.cb), c = vm.tab[i];
    // ✍️ il capo che scrive l'indizio segna le SUE parole a cui pensa (come su codenames.game): le vede solo lui, il numero si
    // mette da solo (3 segnate = 3) e dopo l'invio non gli si chiede più «Quali parole intendevi?»
    if (r.scrivo && c && ui.bozza) {
      var B = ui.bozza, chK = ui.cb.chiave(), colK = chK ? chK[i] : null, jj = B.segnate.indexOf(i);
      if (jj < 0 && c.g) { avviso("Quella è già girata: segna quelle ancora coperte"); return; }
      if (jj < 0 && colK !== r.team) { avviso("Segna solo le parole dei " + SQ[r.team].nome + " (i segni li vedi solo tu)"); return; }
      if (jj >= 0) B.segnate.splice(jj, 1);
      else if (B.segnate.length >= 9) { avviso("Al massimo 9 parole"); return; }
      else B.segnate.push(i);
      // il numero segue le parole segnate, finché il capo non ne sceglie uno lui (∞ resta ∞; lo «0» con delle parole non ha senso)
      // (dal 28 nov 2026 il numero parte da 0: senza parole segnate torna a 0)
      if (!B.scelto || B.n === 0 || B.n == null || B.auto) { B.n = B.segnate.length || 0; B.auto = !!B.segnate.length; B.scelto = false; }
      apriNumeri(ui, false);
      if (B.msg && B.msg.c === "manca") B.msg = null;   // (il numero adesso c'è)
      aggiorna(ui, vm, ui.cb); aggiornaScrivi(ui);   // (cambiano solo il bordo delle caselle, il numero e la riga d'aiuto)
      return;
    }
    if (r.intendo && c) {
      var key = ui.cb.chiave(), col = c.c != null ? c.c : key ? key[i] : null;
      if (col !== r.team) { avviso("Tocca le parole della tua squadra (" + SQ[r.team].nome + ")"); return; }
      if (c.g) {   // una parola già girata vale solo se l'ha girata la squadra con questo indizio
        var log = vm.log || [], da = -1;
        log.forEach(function (e, j) { if (e.t === "ind") da = j; });
        if (!log.slice(da + 1).some(function (e) { return e.t === "gira" && e.w === c.w; })) { avviso("Quella era già girata prima: tocca quelle ancora coperte"); return; }
      }
      var l = selDi(vm), j = l.indexOf(i), max = maxSel(vm);
      if (j >= 0) l.splice(j, 1);
      else if (l.length >= max) { avviso("Al massimo " + max + (max === 1 ? " parola: togli prima l'altra" : " parole: togline una")); return; }
      else l.push(i);
      aggiorna(ui, vm, ui.cb);   // (cambia solo il bordo delle caselle e il numero sul tasto)
      return;
    }
    if (!c) return;
    if (!r.indovino) { if (!c.g) avvisoTurno(ui, vm, r); return; }   // non tocca a me: un avviso breve («Ora tocca ai Blu»)
    if (c.g || vm.sospeso) return;   // (mentre una parola è in sospeso non si tocca niente)
    // un tocco mette il MIO segno, un altro lo toglie (come su codenames.game): per girare c'è «👆 Gira». Il segno cambia SUBITO
    // sul mio telefono (poi l'host conferma con la foto); così anche un doppio tocco veloce non gira niente: segna e toglie
    var on = mieSegnate(ui, vm, ui.cb.myId).indexOf(i) < 0, k = chiaveSegni(vm);
    if (!ui.pend || ui.pend.k !== k) ui.pend = { k: k, ops: [] };
    ui.pend.ops = ui.pend.ops.filter(function (o) { return o.i !== i; });
    ui.pend.ops.push({ i: i, on: on, t: Date.now() });
    aggiorna(ui, vm, ui.cb);
    ui.cb.manda(on ? { t: "proponi", i: i } : { t: "togli", i: i });
  }
  // i segni valgono per un indizio: con l'indizio nuovo l'host li azzera
  function chiaveSegni(vm) { return vm.bid + "|" + vm.turno + "|" + (vm.indizio ? vm.indizio.x : "-"); }
  // le parole che ho segnato io, in ordine (l'ultima è quella che «👆 Gira» scopre): quelle della foto più i miei tocchi che
  // l'host non ha ancora visto (un tocco «in viaggio» vale al massimo 4 secondi: poi conta solo la foto)
  function mieSegnate(ui, vm, id) {
    var l = [].concat((vm.prop && vm.prop[id]) || []), P = ui && ui.pend;
    if (P && P.k === chiaveSegni(vm)) {
      var ora = Date.now();
      P.ops = P.ops.filter(function (o) { return ora - o.t < 4000 && (o.on ? l.indexOf(o.i) < 0 : l.indexOf(o.i) >= 0); });   // (quelli già arrivati all'host si tolgono)
      P.ops.forEach(function (o) { var j = l.indexOf(o.i); if (o.on) { if (j < 0) l.push(o.i); } else if (j >= 0) l.splice(j, 1); });
    }
    return l.filter(function (i) { return vm.tab[i] && !vm.tab[i].g; }).slice(-9);
  }
  // «👆 Gira MARE»: scopre la parola che ho segnato più di recente
  function giraMia(ui) {
    var vm = ui.vm, r = ruolo(vm, ui.cb); if (!r.indovino || vm.sospeso) return;
    var l = mieSegnate(ui, vm, ui.cb.myId); if (!l.length) return;
    var i = l[l.length - 1];
    if (giraInCorso(ui, vm)) return;   // (un tocco solo: la parola è già partita)
    ui.giraIn = { i: i, t: Date.now(), k: chiaveSegni(vm) };
    ui.cb.manda({ t: "gira", i: i });
    if (ui.vm) aggiornaGira(ui, ui.vm, ui.cb);
    clearTimeout(ui.tGira); ui.tGira = setTimeout(function () { if (ui.vm && ui.S.vivo()) aggiornaGira(ui, ui.vm, ui.cb); }, 3100);
  }
  function giraInCorso(ui, vm) {
    var g = ui.giraIn;
    return !!(g && g.k === chiaveSegni(vm) && Date.now() - g.t < 3000 && vm.tab[g.i] && !vm.tab[g.i].g && !vm.sospeso);
  }
  // il tasto «👆 Gira», la riga d'aiuto e «✋ Basta così» di chi indovina: cambia solo quello che serve, senza rifare la barra
  function aggiornaGira(ui, vm, cb) {
    if (!ui.bGira || !ui.bGira.isConnected) return;
    var l = mieSegnate(ui, vm, cb.myId), i = l.length ? l[l.length - 1] : -1;
    var tx = i >= 0 ? "👆 Gira " + vm.tab[i].w : "Segna una parola";
    if (ui.bGiraTx.textContent !== tx) ui.bGiraTx.textContent = tx;
    var spento = i < 0 || !!vm.sospeso || giraInCorso(ui, vm);
    if (ui.bGira.disabled !== spento) ui.bGira.disabled = spento;
    ui.bGira.classList.toggle("pronto", i >= 0);
    var aiuto = vm.sospeso ? "🥁 Vediamo se è giusta…" : i >= 0 ? "Ritocca una parola per togliere il segno" : "Tocca una parola per segnarla";
    if (ui.aiutoEl && ui.aiutoEl.textContent !== aiuto) ui.aiutoEl.textContent = aiuto;
    if (ui.bPasso) { var ps = !(vm.girate > 0) || !!vm.sospeso; if (ui.bPasso.disabled !== ps) ui.bPasso.disabled = ps; }
  }
  // tocco una parola quando non posso: un avviso breve, non un muro
  function avvisoTurno(ui, vm, r) {
    if (vm.fase !== "gioco") return;
    var tx = "";
    if (!r.io) tx = "👀 Stai guardando: toccano i giocatori";
    else if (vm.fuori.indexOf(r.team) >= 0) tx = "La vostra squadra è fuori";
    else if (r.gu) tx = "👀 Hai visto la mappa del capo: questa partita la guardi";
    else if (vm.sospeso) return;
    else if (vm.passo === "bot") tx = "Ora tocca a " + nomeBot(vm) + " (Bot)";
    else if (!r.mioTurno) tx = "Ora tocca ai " + SQ[vm.turno].nome;
    else if (r.capo) tx = vm.passo === "indizio" ? (vm.attesa ? "Si aspetta chi manca: poi scrivi l'indizio" : "Prima l'indizio: scrivilo qui sotto") : "Sei il capo: indovinano i tuoi compagni";
    else if (vm.passo === "indizio") tx = "Aspetta l'indizio del tuo capo";
    if (tx) avviso(tx);
  }
  // il mio ruolo in alto («🔴 Sei nei Rossi · indovini tu», «👑 Sei il capo dei Blu», «👀 Guardi»)
  function testoRuolo(ui, vm, r) {
    if (vm.fase !== "gioco" || conTarga(ui.t)) return "";   // (chi guarda col link ha già la targhetta «👀 Guardi» del core)
    if (r.prossimo) return "👀 Guardi · giochi dalla prossima";
    if (!r.io) return "👀 Guardi";
    var sq = SQ[r.team]; if (!sq) return "";
    if (vm.fuori.indexOf(r.team) >= 0) return sq.em + " Sei nei " + sq.nome + " · siete fuori";
    if (r.gu) return "👀 Sei nei " + sq.nome + " · guardi fino alla fine";
    if (r.capo) return "👑 Sei il capo dei " + sq.nome;
    return sq.em + " Sei nei " + sq.nome + " · indovini tu";
  }
  function aggiornaRuolo(ui, vm, r) {
    var E = ui.ruoloEl; if (!E) return;
    var tx = testoRuolo(ui, vm, r), c = r.team >= 0 && SQ[r.team] ? SQ[r.team].col : "rgba(255,255,255,.5)";
    if (E.textContent !== tx) E.textContent = tx;
    if (E._c !== c) { E._c = c; E.style.setProperty("--c", c); }
  }
  // gli indizi vecchi della squadra di turno che hanno ancora parole da trovare («🔴 MARE 2 · 1 trovata»): col tentativo in
  // più si recupera senza cercare nella chat. Si contano dalla chat della partita (le parole della squadra girate dopo
  // quell'indizio, prima del successivo); l'indizio di adesso no (è scritto grande), e nemmeno gli ∞.
  // Le parole giuste in più di un indizio (oltre il suo numero: il tentativo in più) vanno all'indizio vecchio ancora aperto
  // più recente: è proprio il recupero («MARE 2 · 1 trovata», poi SOLE 1 e col tentativo in più l'altra di MARE: MARE è chiuso)
  function indiziAperti(vm) {
    if (vm.fase !== "gioco" || vm.passo !== "indovina" || !vm.indizio) return [];
    var k = vm.turno, l = [], cur = null;
    (vm.log || []).forEach(function (e) {
      if (e.t === "ind") { cur = e.k === k ? { p: e.p, n: e.num, ok: 0 } : null; if (cur) l.push(cur); }
      else if (e.t === "gira" && cur && e.k === k && e.c === k) {
        var dove = cur;
        if (cur.n > 0 && cur.ok >= cur.n) for (var j = l.length - 2; j >= 0; j--) if (l[j].n > 0 && l[j].ok < l[j].n) { dove = l[j]; break; }
        dove.ok++;
      }
    });
    l.pop();   // (l'ultimo è l'indizio di adesso)
    return l.filter(function (x) { return x.n > 0 && x.ok < x.n; }).reverse().slice(0, 3);
  }
  // tocco una riga della chat con una parola: la sua casella si illumina un attimo sul tabellone («qual era BOCCA?»)
  function lampoParole(ui, parole) {
    (parole || []).forEach(function (w) {
      ui.carte.forEach(function (C) {
        if (C.parola !== w) return;
        var vecchio = C.b.querySelector(".or-lampo"); if (vecchio) vecchio.parentNode.removeChild(vecchio);
        var s = ui.el("span", { class: "or-lampo" }); C.b.appendChild(s);
        setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1700);
      });
    });
  }
  // la faccina di un giocatore: l'avatar diventa un'immagine una volta sola e poi si riusa ovunque (squadre, chat, caselle)
  function srcFaccia(ui, id) {
    var cfg = (ui.cb.omini && ui.cb.omini() || {})[id];
    if (!cfg || !window.SGOmino) return null;
    var pT = ui.vm && trova(ui.vm, id); if (pT) cfg = omSq(cfg, pT.team);   // (il cerchio del colore della squadra)
    var k = id + "|" + JSON.stringify(cfg).length + "|" + (cfg.k || "");
    // (7 nov 2026: nei tondini piccoli il «viso largo», testa e collo, così la faccia si riconosce; il busto la faceva minuscola)
    if (!ui.facce[k]) {
      var svg = SGOmino.svg(cfg, { busto: true });
      if (SGOmino.illustrato && SGOmino.illustrato()) svg = svg.replace("viewBox='66 13 68 69.6'", "viewBox='76 9 48 48'");
      ui.facce[k] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }
    return ui.facce[k];
  }
  function faccia(ui, id, nome, cls) {
    var src = srcFaccia(ui, id);
    return ui.el("span", { class: "or-f" + (cls ? " " + cls : "") }, [ src ? ui.el("img", { src: src, alt: nome || "" }) : ui.el("b", { text: String(nome || "?").charAt(0).toUpperCase() }) ]);
  }
  // la faccina con un'espressione dello studio («pensa», «esulta»…): la stessa del podio e dei banconi
  function facciaEspr(ui, id, nome, f, cls) {
    var src = srcAvatarBanco(ui, id, nome, f);
    return ui.el("span", { class: "or-f espr" + (cls ? " " + cls : "") }, [ src ? ui.el("img", { src: src, alt: nome || "" }) : ui.el("b", { text: String(nome || "?").charAt(0).toUpperCase() }) ]);
  }
  // le faccine sulle caselle segnate: si vede chi vorrebbe girare la parola. Piccole, sul bordo in alto della casella (non
  // coprono le lettere); l'avatar vero come immagine fatta col DOM (prima era scritta a mano e si rompeva: p1, 21 ott 2026)
  function testaAvatar(ui, id, nome, team) {
    var src = srcFaccia(ui, id);
    return ui.el("span", { class: "or-av", style: "--c:" + (SQ[team] ? SQ[team].col : "#888") }, [
      src ? ui.el("img", { src: src, alt: "" }) : ui.el("b", { text: String(nome || "?").charAt(0).toUpperCase() }) ]);
  }
  // una riga della chat della partita
  // (le righe con una parola girata hanno _parole: toccandole, a chat aperta, la loro casella si illumina sul tabellone)
  function rigaLog(ui, vm, e) {
    var el = ui.el, col = SQ[e.k] ? SQ[e.k].col : "#888";
    // (finché è l'unica riga, nella striscia della chat diventa grande: «▲ COMINCIANO I ROSSI»)
    if (e.t === "via") return el("div", { class: "or-l sis via k" + e.k, style: "--c:" + col }, [ segno(e.k), el("span", { text: vm.vsBot ? "Cominciate voi" : "Cominciano i " + SQ[e.k].nome }) ]);
    if (e.t === "fine") return el("div", { class: "or-l sis fine" }, [ el("span", { text: e.testo || "🎉 Vincono i " + SQ[e.k].nome + "!" }) ]);
    if (e.t === "pens") {   // 💭 a fine turno: le parole a cui pensava il capo (quelle trovate; le altre restano segrete)
      var rp = el("div", { class: "or-l or-l-pens" + ((e.ok || []).length ? " tocca" : "") }, [ faccia(ui, e.id, e.nome), el("span", { class: "or-l-nome k" + e.k, style: "--c:" + col, text: e.nome }), el("span", { class: "or-l-txt", text: "💭 pensava a" }) ]
        .concat((e.ok || []).map(function (w) { return el("span", { class: "or-l-w c" + e.k }, [ segno(e.k), document.createTextNode(w + " ✓") ]); }))
        .concat(e.nasc ? [ el("span", { class: "or-l-nasc", text: (e.ok && e.ok.length ? "+" : "") + e.nasc + " 🤫" }) ] : []));
      rp._parole = e.ok || [];
      return rp;
    }
    if (e.t === "sis") return el("div", { class: "or-l sis" }, [ el("span", { text: e.testo || "" }) ]);   // avvisi: capo nuovo, turno saltato, tempo scaduto, riepilogo
    // (il nome col colore della squadra: --c e la classe k0/k1/k2, così sul tavolo blu notte prende la versione chiara)
    var testa = [ faccia(ui, e.id, e.nome), el("span", { class: "or-l-nome k" + e.k, style: "--c:" + col, text: e.nome }) ];
    if (e.t === "ind") return el("div", { class: "or-l" }, testa.concat([ el("span", { class: "or-l-txt", text: "👑" }), el("span", { class: "or-l-ind k" + e.k + (String(e.p).length > 12 ? " lungo" : ""), style: "--c:" + col, text: e.p + " " + numTx(e.num, e.z) }) ]));
    if (e.t === "passo") return el("div", { class: "or-l" }, testa.concat([ el("span", { class: "or-l-txt", text: "passa" }) ]));
    var esito = e.oro ? "⭐ d'oro: si continua!" : e.c === "x" ? "💣 la parola nera!" : e.c === e.k ? (e.fin ? "✓ · finiti i tentativi" : "✓") : e.c === "n" ? "di nessuno" :
      vm.vsBot && e.c === 1 ? "era di " + nomeBot(vm) : "era dei " + SQ[e.c].nome;   // (contro il Bot i Blu non ci sono: c'è lui)
    // (una parola girata: toccando la riga, a chat aperta, la sua casella si illumina sul tabellone; la parola col segno)
    var rg = el("div", { class: "or-l tocca" }, testa.concat([ el("span", { class: "or-l-w c" + e.c + (e.oro ? " oro" : "") }, [ segno(e.oro ? "oro" : e.c === "n" ? null : e.c), document.createTextNode(e.w) ]),
      el("span", { class: "or-l-esito" + (e.c === e.k && !e.oro ? " ok" : ""), text: esito }) ]));
    rg._parole = [e.w];
    return rg;
  }
  function aggiorna(ui, vm, cb) {
    var S = ui.S, r = ruolo(vm, cb), key = vm.fase === "gioco" && r.capo ? cb.chiave() : null, fine = vm.fase === "fine";
    // ---- i capi sui podi (se cambia un capo, o arrivano gli avatar, si rifanno i podi) ----
    var capi = capiDi(ui, vm, cb);
    if (capi.k !== ui.kCapi) { ui.kCapi = capi.k; S.impostaGiocatori(capi.lista, capi.io); for (var kk = 0; kk < vm.nsq; kk++) ST.testoLeggio(S, kk, nomeSq(vm, kk).toUpperCase()); }
    for (var kc = 0; kc < vm.nsq; kc++) { var pc = trova(vm, vm.capo[kc]); ST.fuori(S, kc, !pc || !!pc.via || vm.fuori.indexOf(kc) >= 0); }
    ST.accendiSolo(S, fine ? vm.vince : vm.turno);
    aggiornaBanchi(ui, vm);
    // ---- sul maxischermo, in alto: le squadre, quante parole mancano, le faccine (il capo con la corona) ----
    ui.pan.forEach(function (P, k) {
      var tx = String(vm.resto[k] != null ? vm.resto[k] : "");
      if (P.n.textContent !== tx) P.n.textContent = tx;
      P.el.classList.toggle("turno", !fine && vm.turno === k);
      P.el.classList.toggle("vince", fine && vm.vince === k);
      P.el.classList.toggle("fuori", vm.fuori.indexOf(k) >= 0);
      var mem = vm.players.filter(function (p) { return p.team === k; });
      mem.sort(function (a, b) { return (b.id === vm.capo[k]) - (a.id === vm.capo[k]); });   // il capo per primo
      // (📶 chi si sta ricollegando, 👀 chi guarda il resto della partita perché ha visto la mappa)
      var kf = mem.map(function (p) { return p.id + (p.via ? "-" : "") + (p.id === vm.capo[k] ? "*" : "") + (p.fs ? "~" : "") + (p.gu ? "g" : ""); }).join(",") + "|" + cb.myId + "|" + conOm(cb, mem.map(function (p) { return p.id; }));
      if (P.kf !== kf) {
        P.kf = kf;
        while (P.facce.firstChild) P.facce.removeChild(P.facce.firstChild);
        mem.forEach(function (p) { P.facce.appendChild(faccia(ui, p.id, p.nome, (p.id === vm.capo[k] ? "capo" : "") + (p.via ? " via" : "") + (p.fs ? " forse" : "") + (p.gu ? " gu" : "") + (p.id === cb.myId ? " tu" : ""))); });
      }
    });
    // ---- l'indizio, grande ----
    var ki;
    ui.veloce = vm.ritmo === "veloce";
    var capoT = !fine && vm.turno >= 0 ? trova(vm, vm.capo[vm.turno]) : null;
    if (fine) ki = "f|" + vm.vince + "|" + JSON.stringify(vm.fineCome || null) + "|" + testoSerie(vm) + "|" + JSON.stringify(vm.punti || null) + "|" + (r.io ? r.team : "g");
    else if (vm.passo === "bot") ki = "b|" + vm.turno + "|" + nAvatar(cb.omini && cb.omini());
    else if (vm.passo === "indizio") ki = "a|" + vm.turno + "|" + (r.mioTurno && r.capo) + "|" + !!vm.cless + "|" + (vm.cless ? vm.cless.doppio + (vm.cless.ferma ? "f" : "") : "") + "|" + (capoT ? capoT.id + (capoT.via ? "-" : "") + (capoT.esc ? "e" : "") : "") + "|" + conOm(cb, capoT ? [capoT.id] : []) + "|" + !!cb.sonoHost;
    else ki = "i|" + vm.turno + "|" + vm.indizio.parola + "|" + vm.indizio.n + "|" + (vm.indizio.z ? "z" : "") + "|" + vm.tentativi + "|" + !!vm.cless + "|" + (vm.cless ? vm.cless.doppio + (vm.cless.ferma ? "f" : "") : "") + "|" + (r.team === vm.turno) + "|" + !!cb.sonoHost;
    if (ui.kInd !== ki) {
      ui.kInd = ki; var el = ui.el, I = ui.ind;
      while (I.firstChild) I.removeChild(I.firstChild);
      I.style.setProperty("--c", fine ? (SQ[vm.vince] || SQ[0]).col : SQ[vm.turno].col);
      // ⏳ la clessidra (del capo o di chi indovina): gli ultimi 10 secondi diventa rossa e fa tic. ⏸ L'host la tocca e si ferma
      // per tutti (la pizza, il citofono: «⏸ ferma 0:42»); un altro tocco la fa ripartire da lì
      var cl = function () {
        var f = !!vm.cless.ferma, sp = el("span", { class: "or-cless" + (f ? " ferma" : "") + (cb.sonoHost ? " tocca" : "") }, [
          document.createTextNode(f ? "⏸ ferma " : (vm.cless.doppio ? "⏳ tempo doppio " : "⏳ ")), conto(ui, "cless", vm.cless.ms, f) ]);
        if (cb.sonoHost) {
          sp.appendChild(el("span", { class: "or-cless-b", "aria-hidden": "true", text: f ? "▶" : "⏸" }));
          sp.setAttribute("role", "button"); sp.setAttribute("aria-label", f ? "Fai ripartire la clessidra" : "Ferma la clessidra per tutti");
          sp.addEventListener("click", function (ev) { ev.stopPropagation(); cb.manda({ t: "pausa" }); });
        }
        return sp;
      };
      if (fine) {   // a fine partita: chi ha vinto e perché («💣 Vincono i Rossi: Marco ha girato la parola nera!»), sotto la serata
        I.appendChild(el("div", { class: "or-ind-stato or-fine-tit", text: titoloFine(!!vm.vsBot, nomeBot(vm), vm.fineCome, vm.vince, !!(r.io && r.team === 0)) }));
        var sotto = [testoPunti(vm.punti), testoSerie(vm)].filter(Boolean).join(" · ");
        if (sotto) I.appendChild(el("div", { class: "or-ind-tent or-fine-sotto", text: sotto }));
      }
      else if (vm.passo === "bot") I.appendChild(el("div", { class: "or-ind-stato" }, [ faccia(ui, BOT_ID, nomeBot(vm)), el("span", { text: "🤖 " + nomeBot(vm) + " scopre una sua parola…" }) ]));
      else if (vm.passo === "indizio") {
        // il capo di turno che pensa (la sua faccia: lo studio, ma sul tabellone. Fino al 22 ott la telecamera andava sul suo podio)
        I.appendChild(el("div", { class: "or-ind-stato" }, (capoT ? [ facciaEspr(ui, capoT.id, capoT.nome, "pensa", capoT.via ? "via" : "") ] : [])
          .concat([ el("span", { text: r.mioTurno && r.capo ? "👑 Tocca a te: dai l'indizio"
            // (il capo non c'è: uscito apposta, o si aspetta che torni)
            : capoT && capoT.via ? (capoT.esc ? "🚪 Il capo dei " + SQ[vm.turno].nome + " ha lasciato la partita" : "⏳ Si aspetta il capo dei " + SQ[vm.turno].nome + "…")
            : "Il capo dei " + SQ[vm.turno].nome + " pensa all'indizio…" }) ])));
        if (vm.cless) I.appendChild(el("div", { class: "or-ind-tent" }, [ cl() ]));
      }
      else {
        // l'indizio sulla fascia del colore della squadra, col numero dorato; sotto di chi è, i tentativi e la clessidra
        I.appendChild(fascia(ui, vm.turno, vm.indizio.parola, vm.indizio.n, vm.indizio.z));
        // (lo «0» si spiega da solo, al posto di «INDIZIO DEI ROSSI»: «0: nessuna nostra parola c'entra, tentativi liberi»)
        var testaT = vm.indizio.z ? [ document.createTextNode("0: nessuna " + (r.team === vm.turno ? "nostra" : "loro") + " parola c'entra, tentativi liberi") ]
          : [ el("small", { text: "INDIZIO DEI " + SQ[vm.turno].nome.toUpperCase() }), document.createTextNode(" · " + (vm.tentativi >= 99 ? "tentativi liberi" : "ancora " + vm.tentativi + (vm.tentativi === 1 ? " tentativo" : " tentativi"))) ];
        I.appendChild(el("div", { class: "or-ind-tent" + (vm.indizio.z ? " zero" : "") }, testaT.concat(vm.cless ? [ document.createTextNode(" · "), cl() ] : [])));
        // gli indizi vecchi della squadra con parole ancora da trovare (cambiano solo con l'indizio: stanno in questa chiave)
        var ap = indiziAperti(vm), sq = SQ[vm.turno];
        if (ap.length) I.appendChild(el("div", { class: "or-aperti" }, ap.map(function (x) {
          return el("span", { class: "or-aperto", text: sq.em + " " + x.p + " " + x.n + " · " + x.ok + (x.ok === 1 ? " trovata" : " trovate") });
        })));
      }
    }
    if (vm.cless && !fine) conto(ui, "cless", vm.cless.ms, !!vm.cless.ferma);   // il tempo giusto a ogni foto
    ui.ticMio = !fine && !!vm.cless && !vm.cless.ferma && r.mioTurno && (vm.passo === "indizio" ? r.capo : !r.capo);   // (il tic lo sente chi ha la clessidra)
    if (vm.attesa && !fine) conto(ui, "attesa", vm.attesa.ms);
    // ---- il tabellone (solo le carte che cambiano) ----
    // chi ha segnato ogni parola: gli altri dalla foto, io dai miei tocchi (subito, senza aspettare la foto) e per ultimo
    var mie = r.indovino ? mieSegnate(ui, vm, cb.myId) : [], chi = {};
    Object.keys(vm.prop || {}).forEach(function (id) { if (id === cb.myId && r.indovino) return; [].concat(vm.prop[id]).forEach(function (i) { (chi[i] = chi[i] || []).push(id); }); });
    mie.forEach(function (i) { (chi[i] = chi[i] || []).push(cb.myId); });
    // ✍️ la bozza dell'indizio (testo, numero, parole segnate) vale per il mio turno di capo: finito il turno, via
    if (!r.turnoInd || (ui.bozza && ui.bozza.k !== chiaveBozza(vm))) ui.bozza = null;
    if (!r.scrivo && ui.aiutoF) chiudiAiuto(ui);
    // 🤔 le parole che sto segnando come "intese" (dopo l'indizio, o mentre lo scrivo)
    var sel = r.intendo ? selDi(vm) : r.turnoInd && ui.bozza ? ui.bozza.segnate : null;
    // (il capo, a partita in corso: le girate un po' spente, così risaltano le coperte ancora da trovare)
    var tabCls = "or-tab" + (vm.tab.length <= 20 ? " venti" : "") + (key && !fine ? " capo" : "") + (ui.basse ? " basse" : "");
    if (ui.tab.className !== tabCls) ui.tab.className = tabCls;
    vm.tab.forEach(function (c, i) {
      var C = ui.carte[i], col = c.c != null ? c.c : (key ? key[i] : null);
      // il segno della squadra nell'angolo (girate, chiave del capo, fine partita): ▲ ● ■, il teschio, la stella d'oro
      metteSegno(C.sg, c.oro ? "oro" : col === "n" ? null : col);
      var cls = "or-carta" + (c.g ? " g" : "") + (col != null ? " c" + col : "") + (!c.g && key ? " chiave" : "") + (fine && !c.g ? " svelata" : "") + (c.oro ? " oro" : "") + (vm.sospeso && vm.sospeso.i === i && !c.g ? " sospesa" : "") +
        (r.indovino && !c.g && !vm.sospeso ? " attiva" : "") + (mie.indexOf(i) >= 0 ? " mia" : "") +
        (sel && (r.scrivo || r.intendo) && col === r.team && !c.g ? " attiva" : "") + (sel && sel.indexOf(i) >= 0 ? " pensata" : "");
      if (C.cls !== cls) {
        var eraX = / cx(\s|$)/.test(C.cls); C.b.className = cls; C.cls = cls;
        // (💣 la nuova parola nera sulla mappa del capo: uno scatto, così la nota)
        if (key && !c.g && !eraX && / cx(\s|$)/.test(cls) && ui.avviato) { void C.b.offsetWidth; C.b.classList.add("appena"); }
      }
      var l = c.g ? [] : chi[i] || [];
      var kp = l.join(",") + "|" + conOm(cb, l);   // si ridisegna anche quando arriva l'avatar di chi l'ha segnata (non quando entra o esce un altro)
      if (C.kp !== kp) {
        C.kp = kp;
        while (C.pr.firstChild) C.pr.removeChild(C.pr.firstChild);
        // al massimo 3 faccine; dalla quarta «+2»
        l.slice(0, l.length > 3 ? 2 : 3).forEach(function (id) { var p = trova(vm, id); C.pr.appendChild(testaAvatar(ui, id, p && p.nome, p ? p.team : -1)); });
        if (l.length > 3) C.pr.appendChild(ui.el("span", { class: "or-av piu", text: "+" + (l.length - 2) }));
      }
    });
    // la parola appena girata: un piccolo scatto e il suo suono (uguale su tutti i telefoni)
    if (vm.ultima && vm.ultima.n !== ui.ultimaN) {
      ui.ultimaN = vm.ultima.n;
      var C = ui.carte[vm.ultima.i]; if (C) { C.b.classList.remove("appena"); void C.b.offsetWidth; C.b.classList.add("appena"); }
      suona(vm.ultima.oro ? "oro" : vm.ultima.c === "x" ? "nera" : vm.ultima.c === vm.ultima.k ? "giusta" : vm.ultima.c === "n" ? "neutra" : "sbagliata");
      if (ui.avviato && (vm.ultima.oro || vm.ultima.c === vm.ultima.k)) ST.FX.applauso("piano");   // giusta: il pubblico applaude
      if (ui.avviato && vm.ultima.c === "x") ST.scossa(ui.S);
      // 📳 un colpo breve alla squadra che trova la parola d'oro (il jolly) o che gira la parola nera (regola del 15 ott 2026)
      if (ui.avviato && r.io && r.team === vm.ultima.k) { if (vm.ultima.oro) vibra(40); else if (vm.ultima.c === "x") vibra(120); }
    }
    // una parola appena scelta: la suspense (uguale su tutti i telefoni)
    if (vm.sospeso && vm.sospeso.n !== ui.sospN) { ui.sospN = vm.sospeso.n; if (ui.avviato) scenaSospeso(ui, vm, vm.sospeso); }
    // ---- la chat: si aggiungono solo le righe nuove, e si scende in fondo; con le righe nuove partono anche le scene ----
    // (se arrivano gli avatar dopo le righe, es. chi rientra, le righe già scritte si rifanno una volta con le facce giuste)
    // (ripasso del 16 dic 2026: prima si rifaceva TUTTA la chat, e le faccine delle carte, a ogni avatar in più o in meno, cioè
    // ogni volta che uno entrava o usciva: 300 pezzi rifatti su tutti i telefoni. Ora solo se arriva una faccia che mancava)
    var idsLog = []; (vm.log || []).forEach(function (e) { if (e.id && e.n <= ui.logN && idsLog.indexOf(e.id) < 0) idsLog.push(e.id); });
    var nOm = conOm(cb, idsLog), nuovaFaccia = ui.logOm != null && nOm.split(",").some(function (x) { return x && ("," + ui.logOm + ",").indexOf("," + x + ",") < 0; });
    if (ui.logOm !== nOm) {
      if (nuovaFaccia && ui.logN) {
        while (ui.log.firstChild) ui.log.removeChild(ui.log.firstChild);
        (vm.log || []).forEach(function (e) { if (e.n <= ui.logN) ui.log.appendChild(rigaLog(ui, vm, e)); });
        giuChat(ui);
      }
      ui.logOm = nOm;
    }
    var nuove = (vm.log || []).filter(function (e) { return e.n > ui.logN; });
    if (nuove.length) {
      nuove.forEach(function (e) {
        ui.log.appendChild(rigaLog(ui, vm, e)); ui.logN = e.n;
        if (!ui.avviato) return;   // aprendo lo schermo a partita iniziata (es. rientro) non si rifanno le scene vecchie
        // (il tabellone resta in vista: niente telecamera sul podio del capo né sul bancone; le facce stanno nella scritta grande)
        if (e.t === "ind") cartelloIndizio(ui, vm, e);
        else if (e.t === "gira" || e.t === "passo" || (e.t === "sis" && e.ban)) cartelloMossa(ui, vm, e);
        else if (e.t === "fine") {
          var neraFine = vm.fineCome && vm.fineCome.t === "nera";   // 💣 la partita finisce con la parola nera
          ui.finita = true; ui.fineOra = Date.now();
          if (neraFine) scenaNera(ui, vm.fineCome.k, vm.fineCome.id);   // prima l'esplosione (un secondo e mezzo), poi la festa
          scenaFine(ui, e.k, neraFine);
          if (r.io && r.team === e.k) vibra([60, 40, 120]);   // 📳 la vittoria
        }
        else if (e.t === "pens") mostraPensava(ui, e);
      });
      while (ui.log.children.length > 60) ui.log.removeChild(ui.log.firstChild);
      giuChat(ui);
    }
    // la striscia della chat: finché c'è solo «Cominciano i Rossi», grande col colore e il segno della squadra
    ui.log.classList.toggle("solo", ui.log.children.length <= 1);
    striscia(ui, vm);
    // la chat aperta si chiude da sola quando cambia il turno o finisce la partita (il tabellone torna in vista)
    var kt = vm.fase + "|" + vm.turno + "|" + vm.passo;
    if (ui.kTurnoChat !== kt) { ui.kTurnoChat = kt; if (ui.chatAperta) apriChat(ui, false); }
    if (ui.chatAperta) altezzaChat(ui);
    ui.avviato = true;
    // ---- in basso: cosa posso fare io (si ricostruisce solo se cambia il mio ruolo o la fase) ----
    // (mentre il capo segna le parole che intendeva, la sua barra resta quella: niente lampeggi a ogni parola girata)
    var ks = r.intendo ? ["int", vm.bid, vm.indizio.x, vm.attesa ? vm.attesa.k + "/" + vm.attesa.chi + (vm.attesa.scad ? "/s" : "") : "", r.prendi, cb.sonoHost && puoChiudere(vm), !!cb.sonoHost].join("|")
      // (chi indovina: la parola in sospeso e le parole girate cambiano solo il tasto «👆 Gira» e la riga d'aiuto, aggiornaGira)
      : [vm.fase, vm.passo, vm.turno, r.team, r.capo, r.indovino ? "" : vm.girate > 0, vm.fuori.join(""), r.indovino ? "" : !!vm.sospeso, r.prendi, r.gu, r.capoEsc,
      vm.attesa ? vm.attesa.k + "/" + vm.attesa.chi + (vm.attesa.scad ? "/s" : "") + (vm.attesa.usc ? "/u" : "") : "", r.prossimo, cb.sonoHost && puoChiudere(vm), !!cb.sonoHost, !!vm.cosa,
      (vm.titoli || []).length, vm.sospeso && vm.sospeso.id === BOT_ID ? "b" : "", r.turnoInd ? chiaveBozza(vm) : ""].join("|");   // (sonoHost: l'amico che prende il posto dell'host ha i tasti giusti; chiaveBozza: un turno di capo nuovo, il campo si rifà vuoto)
    if (ks !== ui.kSotto) { ui.kSotto = ks; disegnaSotto(ui, vm, cb, r); }
    // (il campo dell'indizio non c'è più, o non è più quello in cui scrivo: il tabellone torna come prima. Un campo tolto dalla
    // pagina mentre ci scrivevo non sempre dice «blur»)
    if (ui.scrive) { var ae = document.activeElement; if (!(ae && ae.classList && ae.classList.contains("or-input") && ui.sotto.contains(ae))) scrive(ui, false); }
    if (r.intendo) aggiornaSel(ui, vm);
    if (r.indovino) aggiornaGira(ui, vm, cb);
    aggiornaRuolo(ui, vm, r);
    fogliFine(ui, vm);
    S.vista.classList.toggle("or-fine-v", vm.fase === "fine");   // (a fine partita la barra è alta: la chat lascia il posto al tabellone)
    S.vista.classList.toggle("or-capo-ind", !!r.scrivo);   // (il capo che dà l'indizio: la sua barra è più alta, «Tocca a te» si stringe)
    S.vista.style.setProperty("--or-barra", (S.barraEl.offsetHeight + 6) + "px");   // il tabellone sul maxischermo finisce sopra la barra dei tasti
  }
  // 🤔 il tasto «Fatto» del capo dice quante parole ha segnato
  function aggiornaSel(ui, vm) {
    if (!ui.selOk) return;
    var n = selDi(vm).length, max = maxSel(vm), t = "✅ Fatto · " + n + (vm.indizio && vm.indizio.n > 0 ? "/" + max : "");
    if (ui.selOk.textContent !== t) ui.selOk.textContent = t;
    ui.selOk.disabled = !n;
  }
  // LE SCHEDE DI FINE PARTITA (sopra il tabellone svelato, si aprono SOLO col loro tasto e si chiudono con ✕; una alla volta):
  // «🤔 Cosa intendevi?» (un indizio alla volta, ‹ ›) e «🎭 I titoli» (uno a testa). Fino al 21 ott 2026 «Cosa intendevi?» si
  // apriva da sola e bloccava la Rivincita per un minuto: ora prima si vede il tabellone, e i tasti di fine sono subito pronti
  function apriFoglio(ui, tipo) {
    var vm = ui.vm; if (!vm || vm.fase !== "fine") return;
    if (tipo === "cosa" && !(vm.cosa && vm.cosa.l && vm.cosa.l.length)) return;
    if (tipo === "titoli" && !(vm.titoli && vm.titoli.length)) return;
    ui.foglio = tipo;
    if (ui.cart) { clearTimeout(ui.tCart); ui.cart.classList.remove("su"); }   // (la scritta grande, se c'è, lascia il posto alla scheda)
    try { ui.S.vista.style.setProperty("--or-barra", (ui.S.barraEl.offsetHeight + 6) + "px"); } catch (e) {}   // (la barra può essere cresciuta coi tasti di fine)
    suona("indizio");
    fogliFine(ui, vm);
  }
  function chiudiFoglio(ui) { ui.foglio = null; if (ui.vm) fogliFine(ui, ui.vm); }
  function fogliFine(ui, vm) {
    var fine = vm.fase === "fine", tipo = fine ? ui.foglio : null;
    if (tipo === "cosa" && !(vm.cosa && vm.cosa.l && vm.cosa.l.length)) tipo = null;
    if (tipo === "titoli" && !(vm.titoli && vm.titoli.length)) tipo = null;
    if (tipo === "cosa" && !ui.riv) ui.riv = creaRivedi(ui, vm.cosa, vm);
    if (tipo === "titoli" && (!ui.titF || ui.titF.k !== JSON.stringify(vm.titoli))) creaTitoli(ui, vm);
    if (ui.riv) ui.riv.el.classList.toggle("su", tipo === "cosa");
    if (ui.titF) ui.titF.el.classList.toggle("su", tipo === "titoli");
    // il tasto della barra del foglio aperto si accende
    [].forEach.call(ui.sotto.querySelectorAll(".or-chip[data-f]"), function (b) { b.classList.toggle("on", b.getAttribute("data-f") === tipo); });
  }
  // 🎭 la scheda dei titoli: uno a testa, la mia riga in evidenza
  function creaTitoli(ui, vm) {
    var el = ui.el, F = ui.titF;
    if (F && F.el.parentNode) F.el.parentNode.removeChild(F.el);
    F = ui.titF = { k: JSON.stringify(vm.titoli) };
    var lista = el("div", { class: "or-riv-corpo or-tit-lista" }, (vm.titoli || []).filter(Boolean).map(function (x) {
      var p = trova(vm, x.id), col = p && SQ[p.team] ? SQ[p.team].col : "#888";
      return el("div", { class: "or-tit" + (x.id === ui.cb.myId ? " mio" : ""), style: "--c:" + col }, [
        faccia(ui, x.id, x.nome),
        el("div", { class: "or-tit-tx" }, [ el("b", { text: x.icona + " " + x.titolo }), el("span", { class: "or-tit-nome", text: x.nome + (x.id === ui.cb.myId ? " (tu)" : "") }), el("small", { text: x.dett }) ]) ]);
    }));
    F.el = el("div", { class: "or-riv or-tit-f" }, [
      el("div", { class: "or-riv-testa" }, [ el("div", { class: "or-riv-tit" }, [ el("b", { text: "🎭 I titoli della partita" }), el("small", { class: "or-riv-num", text: "Non sono trofei: sono sfottò" }) ]),
        el("button", { class: "or-riv-x", "aria-label": "Chiudi", text: "✕", onclick: function () { chiudiFoglio(ui); } }) ]),
      lista ]);
    ui.S.vista.appendChild(F.el);
  }
  function creaRivedi(ui, c, vm) {
    var el = ui.el, R = { c: c, i: 0 };
    R.num = el("small", { class: "or-riv-num" });
    R.prec = el("button", { class: "or-riv-fr", "aria-label": "Indizio prima", text: "‹", onclick: function () { if (R.i > 0) { R.i--; paginaRivedi(ui, R); } } });
    R.succ = el("button", { class: "or-riv-fr", "aria-label": "Indizio dopo", text: "›", onclick: function () { if (R.i < R.c.l.length - 1) { R.i++; paginaRivedi(ui, R); } } });
    R.chiudi = el("button", { class: "or-riv-x", "aria-label": "Chiudi", text: "✕", onclick: function () { chiudiFoglio(ui); } });
    R.corpo = el("div", { class: "or-riv-corpo" });
    var pr = c.premio || [], prTx;
    if (vm && vm.vsBot) {   // 🤖 contro il Bot c'è una squadra sola: niente premio, solo quante parole pensate avete trovato
      var tt = 0, pp = 0; c.l.forEach(function (e) { pp += e.pen.length; tt += e.pen.filter(function (x) { return x.ok; }).length; });
      prTx = "🧠 Sintonia: " + tt + " su " + pp + (pp === 1 ? " parola pensata trovata" : " parole pensate trovate");
    } else if (pr.length) {
      var s0 = pr[0];
      prTx = "🧠 Più in sintonia: " + pr.map(function (s) { return SQ[s.k].em + " " + SQ[s.k].nome + " (" + s.nomi.join(", ") + ")"; }).join(" e ") +
        (pr.length > 1 ? ", a pari" : "") + " · " + s0.t + " su " + s0.p + (s0.p === 1 ? " parola pensata trovata" : " parole pensate trovate");
    } else prTx = "🧠 Più in sintonia: nessuno, questa volta! Le parole pensate non le ha trovate nessuno.";
    R.el = el("div", { class: "or-riv" }, [
      el("div", { class: "or-riv-testa" }, [ R.prec, el("div", { class: "or-riv-tit" }, [ el("b", { text: "🤔 Cosa intendevi?" }), R.num ]), R.succ, R.chiudi ]),
      R.corpo,
      el("div", { class: "or-riv-premio", text: prTx }) ]);
    ui.S.vista.appendChild(R.el);
    paginaRivedi(ui, R);
    return R;
  }
  function paginaRivedi(ui, R) {
    var el = ui.el, e = R.c.l[R.i], sq = SQ[e.k] || SQ[0], B = R.corpo;
    while (B.firstChild) B.removeChild(B.firstChild);
    R.num.textContent = (R.i + 1) + " di " + R.c.l.length;
    R.prec.disabled = R.i === 0; R.succ.disabled = R.i === R.c.l.length - 1;
    B.appendChild(el("div", { class: "or-riv-ind", style: "--c:" + sq.col }, [ el("span", { text: sq.em }), el("b", { text: e.p }), el("span", { class: "n", text: numTx(e.n, e.z) }) ]));
    B.appendChild(el("div", { class: "or-riv-et", text: "👑 " + e.nome + " pensava:" }));
    B.appendChild(el("div", { class: "or-riv-w" }, e.pen.map(function (x) { return el("span", { class: "or-riv-c " + (x.ok ? "si" : "manca"), text: x.w + (x.ok ? " ✅" : "") }); })));
    B.appendChild(el("div", { class: "or-riv-et", text: "La squadra ha toccato:" }));
    var usati = {};   // la legenda dice solo i segni che ci sono
    B.appendChild(e.toc.length ? el("div", { class: "or-riv-w" }, e.toc.map(function (x) {
      var segno = x.pen ? "✅" : x.oro ? "⭐" : x.c === e.k ? "🍀" : x.c === "x" ? "💣" : "❌";
      usati[segno] = 1;
      return el("span", { class: "or-riv-c t c" + x.c + (x.pen ? " si" : ""), text: x.w + " " + segno });
    })) : el("div", { class: "or-riv-vuoto", text: "Nessuna parola toccata con questo indizio." }));
    var t = e.pen.filter(function (x) { return x.ok; }).length;
    B.appendChild(el("div", { class: "or-riv-esito", text: t === e.pen.length ? "🧠 Tutte trovate: in perfetta sintonia!" : t ? "🤝 " + t + " su " + e.pen.length + " trovate" : "😅 Nessuna di quelle che pensava" }));
    var LEG = [["✅", "quella che intendeva"], ["🍀", "giusta per fortuna"], ["⭐", "la parola d'oro"], ["❌", "sbagliata"], ["💣", "la parola nera"]];
    if (Object.keys(usati).some(function (s) { return s !== "✅"; })) B.appendChild(el("div", { class: "or-riv-leg", text: LEG.filter(function (l) { return usati[l[0]] || l[0] === "✅"; }).map(function (l) { return l[0] + " " + l[1]; }).join(" · ") }));
  }
  // l'host può chiudere la partita quando qualcuno manca (si aspetta, o una squadra non ha più abbastanza persone)
  function puoChiudere(vm) {
    if (vm.fase !== "gioco") return false;
    if (vm.attesa) return true;
    for (var k = 0; k < vm.nsq; k++) {
      if (vm.fuori.indexOf(k) >= 0 || (vm.vsBot && k === 1)) continue;
      if (vm.players.filter(function (p) { return p.team === k && !p.via && !p.gu; }).length < 2) return true;
    }
    return false;
  }
  // chi guarda soltanto (link con guarda=1): in basso la targhetta del core "👀 Guardi · 😂 · ✕": faccine e uscita le dà lei
  function conTarga(t) { return !!(t && t.guarda && !t.eliminazione); }
  // ✍️ L'INDIZIO DEL CAPO. Dall'alto: la riga d'aiuto (o l'errore, o l'avviso «è un'altra parola?») e UNA riga: la casella del
  // numero, il campo e «Invia». (28 nov 2026, il proprietario dopo il tabellone schiacciato sul suo Samsung S25: «vicino al tuo
  // indizio mettiamo anche una casella con il numero 0 iniziale. Si clicca quella casella e si apre sopra con tutti i numeri, così
  // si recupera spazio». Prima, dal 22 ott, due file di numeri sopra il campo e nessun numero già scelto.) Il numero parte da 0;
  // se il capo segna le sue parole si mette da solo. L'Invio della tastiera la chiude; manda l'indizio solo se vale.
  // Tutto quello che il capo ha fatto sta nella «bozza» (ui.bozza): se la barra si rifà, o se intanto si aspetta qualcuno,
  // testo, numero e parole segnate tornano come erano (c3)
  var INF = "inf";
  // (la bozza vale per un turno di capo: partita e numero del turno. Se il telefono si perde delle foto, es. è rimasto in
  // tasca per due turni, al turno nuovo il campo riparte vuoto e non con le parole segnate due turni fa)
  function chiaveBozza(vm) { return vm.bid + "|" + (vm.nt || 0); }
  function bozzaDi(ui, vm) {
    // (scelto = il capo ha toccato un numero lui: lo 0 di partenza no)
    if (!ui.bozza || ui.bozza.k !== chiaveBozza(vm)) ui.bozza = { k: chiaveBozza(vm), testo: "", n: 0, scelto: false, auto: false, segnate: [], conferma: "", msg: null };
    return ui.bozza;
  }
  // 🔢 il pannellino dei numeri, sopra la riga dell'indizio: si apre e si chiude toccando la casella del numero
  function apriNumeri(ui, si) {
    var X = ui.scr; if (!X) return;
    si = !!si; if (X.aperto === si) return;
    X.aperto = si; X.pop.classList.toggle("su", si); X.box.classList.toggle("aperto", si);
    X.box.setAttribute("aria-expanded", String(si));
    if (si) chiudiAiuto(ui);
  }
  function creaScrivi(ui, vm, cb) {
    var el = ui.el, B = bozzaDi(ui, vm), X = ui.scr = { k: B.k, nums: [] };
    // (i tocchi sui numeri, su «Invia» e sulle caselle non tolgono il cursore dal campo: la tastiera resta aperta)
    function tieniTastiera(b) { b.addEventListener("mousedown", function (e) { if (ui.scrive) e.preventDefault(); }); return b; }
    // (28 nov 2026, il proprietario dal Samsung S25: sopra la tastiera Chrome metteva la barra del riempimento automatico, chiave,
    // carta e posizione, che ruba altezza al tabellone. Con «off» Chrome la mostra lo stesso: un nome che non è un tipo di dato
    // («indizio») gli dice che qui non c'è niente da riempire; e i gestori di password lo saltano)
    X.input = el("input", { type: "text", class: "or-input", placeholder: "Il tuo indizio", maxlength: "24", autocomplete: "indizio",
      autocorrect: "off", autocapitalize: "characters", spellcheck: "false", enterkeyhint: "done",
      "data-lpignore": "true", "data-1p-ignore": "true", "data-bwignore": "true", "data-form-type": "other" });
    X.input.value = B.testo;
    X.tx = el("span", { class: "tx" });
    X.msg = el("div", { class: "or-scr-msg" }, [ X.tx ]);
    X.numeri = el("div", { class: "or-numeri" });
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, INF].forEach(function (n) {
      var b = tieniTastiera(el("button", { class: "or-num" + (n === INF ? " inf" : n === 0 ? " zero" : ""), "data-n": String(n), text: n === INF ? "∞" : String(n), onclick: function () {
        var B = ui.bozza; if (!B) return;
        B.n = n; B.scelto = true; B.auto = false; if (B.msg && B.msg.c === "manca") B.msg = null;   // (l'avviso «è un'altra parola?» resta: è sulla parola)
        if (n === 0 && B.segnate.length) { B.segnate = []; if (ui.vm) aggiorna(ui, ui.vm, ui.cb); }   // (lo «0»: nessuna nostra parola c'entra)
        apriNumeri(ui, false);
        aggiornaScrivi(ui);
      } }));
      X.nums.push(b); X.numeri.appendChild(b);
    });
    X.numeri.appendChild(tieniTastiera(el("button", { class: "or-num or-aiuto-b", "aria-label": "Come si dà l'indizio", text: "?", onclick: function () { apriNumeri(ui, false); apriAiuto(ui); } })));
    X.pop = el("div", { class: "or-numpop", role: "dialog", "aria-label": "Il numero dell'indizio" }, [
      el("div", { class: "or-numpop-t", text: "Quante parole vostre c'entrano?" }), X.numeri ]);
    // la casella del numero, accanto al campo: dice il numero (0 di partenza) e apre il pannellino
    X.boxN = el("b", { class: "or-numbox-n" });
    X.box = tieniTastiera(el("button", { class: "or-numbox", type: "button", "aria-label": "Scegli il numero", "aria-expanded": "false",
      onclick: function () { apriNumeri(ui, !X.aperto); } }, [ X.boxN, el("i", { text: "▴" }) ]));
    X.invia = tieniTastiera(el("button", { class: "or-btn or-invia", onclick: function () { apriNumeri(ui, false); mandaIndizio(ui, false); } }));
    X.input.addEventListener("input", function () {
      var B = ui.bozza; if (!B) return;
      B.testo = X.input.value; B.msg = null;
      if (B.conferma && B.conferma !== pulisciIndizio(B.testo)) B.conferma = "";
      aggiornaScrivi(ui);
    });
    // (revisione del 22 ott 2026) mentre il capo scrive, sul telefono la tastiera si prende mezzo schermo: il tabellone, che
    // serve proprio adesso, prende il posto della chat e delle faccine (a 360x640 senza questo le caselle sparivano: 4 px)
    X.input.addEventListener("focus", function () { scrive(ui, true); chiudiAiuto(ui); });
    X.input.addEventListener("blur", function () { scrive(ui, false); });
    X.input.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.keyCode === 13) { e.preventDefault(); mandaIndizio(ui, true); } });
    X.el = el("div", { class: "or-scr" }, [ X.msg, X.pop, el("div", { class: "or-riga" }, [ X.box, X.input, X.invia ]) ]);
    aggiornaScrivi(ui);
  }
  // quello che dice la riga d'aiuto, quale numero è acceso e cosa dice «Invia» (cambia solo quello che serve)
  function aggiornaScrivi(ui) {
    var X = ui.scr, B = ui.bozza, vm = ui.vm; if (!X || !B || !vm) return;
    X.nums.forEach(function (b) { var on = String(B.n) === b.getAttribute("data-n"); if (b.classList.contains("on") !== on) b.classList.toggle("on", on); });
    var testo = pulisciIndizio(B.testo), msg = B.msg, cls = msg ? msg.c : "";
    if (!msg) {
      var nomi = B.segnate.map(function (i) { return vm.tab[i] ? vm.tab[i].w : ""; }).filter(Boolean);
      msg = { t: B.n === 0 && B.scelto ? "0 = nessuna vostra parola c'entra · tentativi liberi"
        : B.n === INF ? "∞ = tentativi liberi, anche per gli indizi di prima"
        : nomi.length ? "🤔 Pensi a: " + nomi.join(", ")
        : "👆 Segna le tue parole, o tocca il numero" };
    }
    if (X.tx.textContent !== msg.t) X.tx.textContent = msg.t;
    var mc = "or-scr-msg" + (cls ? " " + cls : ""); if (X.msg.className !== mc) X.msg.className = mc;
    var nb = B.n === INF ? "∞" : String(B.n == null ? 0 : B.n); if (X.boxN.textContent !== nb) X.boxN.textContent = nb;
    X.box.classList.toggle("inf", B.n === INF);
    var pronto = B.n != null, conf = !!B.conferma && B.conferma === testo;
    var it = !pronto ? "Scegli il numero" : conf ? "Sì, invia" : "Invia";
    if (X.invia.textContent !== it) X.invia.textContent = it;
    // (spento a vedersi ma si tocca lo stesso: dice «Scegli il numero qui sopra»)
    if (X.invia.getAttribute("aria-disabled") !== String(!pronto)) X.invia.setAttribute("aria-disabled", String(!pronto));
    X.invia.classList.toggle("conferma", pronto && conf);
    X.invia.classList.toggle("manca", !pronto);
  }
  // «Invia» (o l'Invio della tastiera: daTastiera). L'indizio parte solo col numero scelto e se vale; se somiglia a una parola del
  // tabellone ma può essere un'altra (CANESTRO con CANE) ci vuole un secondo tocco su «Sì, invia» (l'Invio della tastiera la
  // chiude e basta: non conferma mai)
  function mandaIndizio(ui, daTastiera) {
    var X = ui.scr, B = ui.bozza, vm = ui.vm; if (!X || !B || !vm) return;
    var r = ruolo(vm, ui.cb); if (!r.scrivo) return;
    B.testo = X.input.value;
    var testo = pulisciIndizio(B.testo), c = controllaIndizio(testo, vm.tab);
    function chiudi() { try { X.input.blur(); } catch (e) {} }
    if (c.blocca) { B.msg = { t: "⛔ " + c.blocca, c: "err" }; aggiornaScrivi(ui); if (daTastiera) chiudi(); return; }
    if (B.n == null) { B.msg = { t: "👆 Scegli il numero qui sopra: quante parole vostre c'entrano", c: "manca" }; aggiornaScrivi(ui); if (daTastiera) chiudi(); return; }
    if (c.dubbio && B.conferma !== testo) {
      B.conferma = testo;
      B.msg = { t: "⚠️ " + c.dubbio, c: "dub" }; aggiornaScrivi(ui);   // (il tasto diventa «Sì, invia», giallo: dice lui cosa fare)
      if (daTastiera) chiudi();
      return;
    }
    if (c.dubbio && daTastiera) { chiudi(); return; }   // (già avvisato: si conferma col tocco, non con l'Invio)
    var m = { t: "indizio", parola: testo, n: B.n === INF ? 0 : B.n };
    if (B.n === 0) m.z = 1;
    else if (vm.intendi && B.segnate.length) m.l = B.segnate.filter(function (i) { return vm.tab[i] && !vm.tab[i].g; });
    ui.cb.manda(m);
    chiudi();
  }
  // ❔ come si dà l'indizio: una scheda piccola sopra la barra (un tocco la chiude), con gli esempi
  function apriAiuto(ui) {
    if (ui.aiutoF && ui.aiutoF.parentNode) { chiudiAiuto(ui); return; }
    var el = ui.el;
    ui.aiutoF = el("div", { class: "or-aiuto", onclick: function () { chiudiAiuto(ui); } }, [
      el("b", { text: "👑 Come si dà l'indizio" }),
      el("div", { text: "Una parola e un numero: quante parole vostre c'entrano. Vanno bene i nomi fino a 3 parole (SAN GENNARO, NEW YORK)." }),
      el("div", { text: "Niente MAREA se c'è MARE · niente GATTI se c'è GATTO · niente ASTRONAVE se c'è NAVE." }),
      el("div", { text: "CANESTRO con CANE: il gioco ti chiede se è un'altra parola." }),
      el("div", { text: "I numeri in lettere (OTTO). 0 = nessuna vostra parola c'entra · ∞ = tentativi liberi." }),
      el("div", { text: "Tocca le tue parole sul tabellone: le vedi solo tu e il numero si mette da solo." }) ]);
    ui.S.vista.appendChild(ui.aiutoF);
  }
  function chiudiAiuto(ui) { if (ui.aiutoF && ui.aiutoF.parentNode) ui.aiutoF.parentNode.removeChild(ui.aiutoF); ui.aiutoF = null; }
  // il capo sta scrivendo l'indizio (il campo ha il cursore): .or-scrive sullo schermo (vedi lo stile)
  function scrive(ui, si) {
    si = !!si; if (ui.scrive === si || !ui.S || !ui.S.vista) return;
    ui.scrive = si; ui.S.vista.classList.toggle("or-scrive", si);
  }
  function disegnaSotto(ui, vm, cb, r) {
    var el = ui.el, box = ui.sotto;
    // (c3) il campo dell'indizio che il capo sta scrivendo NON si rifà: resta lì com'è (testo, numero, tastiera aperta) anche se
    // intanto qualcuno esce o rientra e cambiano gli altri tasti della barra
    var tieni = r.scrivo && ui.scr && ui.scr.el.parentNode === box && ui.scr.k === chiaveBozza(vm) ? ui.scr.el : null;
    [].slice.call(box.childNodes).forEach(function (x) { if (x !== tieni) box.removeChild(x); });
    function stato(tx) { var d = el("div", { class: "or-stato", text: tx }); box.appendChild(d); return d; }
    // la fila delle faccine (online), dove si aspetta: il turno degli altri, la squadra fuori, la fine
    function faccine() { if (conTarga(ui.t)) return; var f = ui.t.faccine ? ui.t.faccine() : null; if (f) { f.classList.add("or-faccine"); box.appendChild(f); } }
    ui.selOk = ui.bGira = ui.bPasso = ui.aiutoEl = null; clearTimeout(ui.tPasso);
    // ---- A FINE PARTITA (21 ott 2026): il tabellone svelato resta in vista (chi ha vinto e perché è scritto sopra) e qui sotto,
    // in poco spazio: com'è andata per me, i tasti piccoli «🎭 il mio titolo», «🤔 Cosa intendevi?», «📸 Foto» (aprono una scheda
    // sopra il tabellone, mai da sole), e SUBITO i tasti di fine (Rivincita, Cambia gioco…): niente conti che bloccano ----
    if (vm.fase === "fine") {
      var mia = !!r.io && r.team >= 0, txF;
      if (r.prossimo) txF = "✋ Sei dentro! Giochi dalla prossima partita.";
      else if (conTarga(ui.t)) txF = "👀 Hai guardato: entri alla prossima";   // (se l'host fa un'altra partita, entra anche lui)
      else if (!mia) txF = (vm.guarda || []).indexOf(cb.myId) >= 0 ? "👀 Questa volta hai guardato." : "👀 Hai guardato la partita.";
      else if (r.team === vm.vince) txF = "🏆 Avete vinto!";
      else txF = vm.vsBot ? "😞 Avete perso: rivincita?" : "😞 Avete perso: la prossima è vostra!";   // (chi perde lo legge)
      stato(txF).classList.add("or-fine-stato");
      var chips = el("div", { class: "or-chips" }), mt = (vm.titoli || []).filter(function (x) { return x && x.id === cb.myId; })[0];
      if ((vm.titoli || []).length) chips.appendChild(el("button", { class: "or-chip" + (mt ? " mio" : ""), "data-f": "titoli", text: mt ? mt.icona + " " + mt.titolo : "🎭 Titoli",
        onclick: function () { if (ui.foglio === "titoli") chiudiFoglio(ui); else apriFoglio(ui, "titoli"); } }));
      if (vm.cosa && vm.cosa.l && vm.cosa.l.length) chips.appendChild(el("button", { class: "or-chip", "data-f": "cosa", text: "🤔 Cosa intendevi?",
        onclick: function () { if (ui.foglio === "cosa") chiudiFoglio(ui); else apriFoglio(ui, "cosa"); } }));
      chips.appendChild(el("button", { class: "or-chip or-chip-foto", text: "📸 Foto", onclick: function () { fotoPartita(ui.vm, cb.myId); } }));
      box.appendChild(chips);
      faccine();
      // all'host: come si rifanno le squadre alla rivincita (si sceglie prima di toccare «Rivincita»)
      var prova = ui.t.impostazioni && ui.t.impostazioni.modo === "prova";
      if (cb.sonoHost && !prova) {
        var modi = vm.vsBot ? [["capo", "👑 Capo nuovo"], ["stessi", "👑 Stesso capo"]] : [["capo", "👑 Capo nuovo"], ["stessi", "Stessi capi"], ["caso", "🔀 Squadre a caso"]];
        var rm = el("div", { class: "or-riv-modo" }, [ el("span", { class: "or-rm-et", text: "Rivincita:" }) ]);
        modi.forEach(function (m) {
          rm.appendChild(el("button", { class: "or-rm" + ((vm.rivModo || "capo") === m[0] ? " on" : ""), "data-v": m[0], text: m[1], onclick: function () {
            [].forEach.call(rm.querySelectorAll(".or-rm"), function (b) { b.classList.toggle("on", b === this); }, this);
            cb.manda({ t: "rivmodo", v: m[0] });
          } }));
        });
        box.appendChild(rm);
      }
      var riga = el("div", { class: "or-riga" });
      box.appendChild(riga);
      // i tasti di fine comuni (all'host del momento, anche se è l'amico che ha preso il posto dell'host, e a chi ha giocato):
      // se li disegna il core nella riga, niente tasti nostri. In prova (da solo) restano i nostri
      var tf = ui.t.tastiFine && !(ui.t.impostazioni && ui.t.impostazioni.modo === "prova") && (cb.sonoHost || r.team >= 0 || conTarga(ui.t))
        ? (cb.sonoHost ? { host: true, nuova: cb.onNuova, esci: function () { cb.onEsci(); } } : { host: false, esci: function () { cb.onEsci(); } }) : null;
      if (tf && ui.t.tastiFine(riga, tf)) { riga.classList.add("or-fine"); return; }   // (in colonna: sopra i tasti il core può mettere «👥 Avete giocato con»)
      if (conTarga(ui.t)) return;   // (si esce dalla targhetta: la riga sopra lo dice già)
      if (cb.sonoHost) riga.appendChild(el("button", { class: "or-btn", text: "↻ Nuova partita", onclick: cb.onNuova }));
      riga.appendChild(el("button", { class: "or-btn chiaro", text: "🏠 Esci", onclick: function () { cb.onEsci(); } }));
      if (!cb.sonoHost && !r.prossimo && mia) stato("Se l'host fa un'altra partita, tornate da soli nella saletta.");
      return;
    }
    // i tasti "di servizio": fare il capo al posto di chi è uscito, e (solo l'host) chiudere la partita
    var servizio = el("div", { class: "or-riga" });
    if (r.prendi) servizio.appendChild(el("button", { class: "or-btn", text: "👑 Faccio io il capo", onclick: function () { cb.manda({ t: "capo" }); } }));
    if (cb.sonoHost && puoChiudere(vm)) servizio.appendChild(el("button", { class: "or-btn chiaro", text: "🏁 Chiudi la partita", onclick: function () {
      ui.t.conferma("Chiudere la partita?", "Vince la squadra che ha meno parole da trovare.", "🏁 Chiudi", function () { cb.manda({ t: "chiudi" }); });
    } }));
    function fineServizio() { if (servizio.firstChild) box.appendChild(servizio); }
    if (r.team >= 0 && vm.fuori.indexOf(r.team) >= 0) { stato("La vostra squadra è fuori: guardate come va a finire."); faccine(); return fineServizio(); }
    // 👀 ero il capo e intanto il capo l'ha preso un altro: ho visto la mappa, quindi questa partita la guardo
    if (r.gu) { stato("👀 Hai visto la mappa del capo: questa partita la guardi. Alla prossima giochi!"); faccine(); return fineServizio(); }
    var capoN = (trova(vm, vm.capo[r.team]) || {}).nome || "il capo";
    // 🤔 ho appena dato l'indizio: quali parole intendevo? (facoltativo: il gioco intanto va avanti, la clessidra non si ferma)
    if (r.intendo && !vm.attesa) {
      var x = vm.indizio.x, kk = vm.bid + "|" + x;
      stato("🤔 Quali parole intendevi con «" + vm.indizio.parola + "»? Toccale sul tabellone: si scopre a fine partita.");
      var chiudiSel = function (msg) { INTESI[kk] = 1; cb.manda(msg); ui.kSotto = ""; aggiorna(ui, ui.vm, cb); };
      ui.selOk = el("button", { class: "or-btn", disabled: "disabled", onclick: function () {
        var l = selDi(ui.vm); if (!l.length || INTESI[kk]) return;
        chiudiSel({ t: "intendo", x: x, l: l.slice() });
      } });
      box.appendChild(el("div", { class: "or-riga" }, [ ui.selOk, el("button", { class: "or-btn chiaro corto", text: "Salta", onclick: function () {
        if (!INTESI[kk]) chiudiSel({ t: "intendo", x: x, salta: 1 });
      } }) ]));
      aggiornaSel(ui, vm);
      return fineServizio();
    }
    if (vm.sospeso && !r.indovino) {   // (chi indovina: lo dice la sua riga d'aiuto)
      stato(vm.vsBot && vm.sospeso.id === BOT_ID ? "🤖 " + nomeBot(vm) + " scopre una sua parola…" : "🥁 Vediamo se è giusta…"); return;
    }
    // manca qualcuno: tutti vedono chi aspettiamo e per quanto
    if (vm.attesa) {
      // 🚪 il capo è uscito apposta: nessuna attesa, i compagni scelgono chi lo sostituisce
      if (vm.attesa.usc && vm.attesa.capo) {
        stato(vm.attesa.k === r.team ? "🚪 " + vm.attesa.chi + ", il vostro capo, ha lasciato la partita: uno di voi prende il suo posto."
          : "🚪 I " + SQ[vm.attesa.k].nome + ": il capo ha lasciato la partita, ne scelgono un altro…");
        return fineServizio();
      }
      // (il capo: lo si aspetta; passati i 3 minuti niente più conto, e i suoi compagni possono fare loro il capo)
      var d = stato("⏳ " + (vm.attesa.k === r.team ? "Aspettiamo " : "I " + SQ[vm.attesa.k].nome + ": aspettiamo ") + (vm.attesa.capo ? "il capo, " : "") + vm.attesa.chi + "… ");
      if (!vm.attesa.scad) d.appendChild(conto(ui, "attesa", vm.attesa.ms));
      if (r.prendi) stato("Il vostro capo non è ancora tornato: se volete, uno di voi può prendere il suo posto.");
      return fineServizio();
    }
    if (vm.passo === "bot") { stato("🤖 Tocca a " + nomeBot(vm) + ": scopre una sua parola…" + (r.capo ? " Intanto pensa al prossimo indizio." : "")); faccine(); return fineServizio(); }
    if (!r.mioTurno) {
      // (🚪 il nostro capo è uscito apposta mentre giocano gli altri: lo sostituiamo subito, senza aspettare il nostro turno)
      if (r.prendi && r.capoEsc) stato("🚪 " + capoN + ", il vostro capo, ha lasciato la partita: uno di voi prende il suo posto.");
      else stato("Tocca ai " + SQ[vm.turno].nome + "…" + (r.capo ? " Intanto pensa al prossimo indizio." : ""));
      faccine(); return fineServizio();
    }
    if (vm.passo === "indizio") {
      if (!r.capo) { stato("Il vostro capo sta pensando all'indizio…"); faccine(); return fineServizio(); }
      if (tieni) aggiornaScrivi(ui); else { creaScrivi(ui, vm, cb); box.appendChild(ui.scr.el); }
      return fineServizio();
    }
    if (r.capo) { stato("La tua squadra sta cercando… Tu non puoi aiutarli!"); faccine(); return fineServizio(); }   // (le faccine: la barra resta alta uguale, il tabellone non cambia misura)
    // chi indovina: un tocco segna (o toglie il segno), «👆 Gira MARE» scopre la parola segnata più di recente,
    // «✋ Basta così, passo» vuole un secondo tocco («Sicuri? ✋ Passo», torna normale dopo 3 s). La riga e i tasti poi li
    // aggiorna aggiornaGira (niente barra rifatta a ogni segno o parola girata)
    ui.aiutoEl = stato("");
    ui.bGiraTx = el("span", { class: "tx" });
    ui.bGira = el("button", { class: "or-btn or-gira", onclick: function () { giraMia(ui); } }, [ ui.bGiraTx ]);
    var PASSO = "✋ Basta così, passo", bP = ui.bPasso = el("button", { class: "or-btn chiaro or-passo", text: PASSO, onclick: function () {
      if (bP.disabled) return;
      var ora = Date.now();
      if (!bP.classList.contains("sicuri")) {
        bP.classList.add("sicuri"); bP.textContent = "Sicuri? ✋ Passo"; bP._t = ora;
        clearTimeout(ui.tPasso); ui.tPasso = setTimeout(function () { bP.classList.remove("sicuri"); bP.textContent = PASSO; }, 3000);
        return;
      }
      if (ora - (bP._t || 0) < 400) return;   // (un doppio tocco veloce per sbaglio non passa il turno)
      clearTimeout(ui.tPasso); bP.disabled = true; bP.classList.remove("sicuri"); bP.textContent = PASSO;
      cb.manda({ t: "passo" });
    } });
    box.appendChild(el("div", { class: "or-riga" }, [ ui.bGira, bP ]));
    aggiornaGira(ui, vm, cb);
    fineServizio();
  }
  // =========================================================
  //  📸 LA FOTO DELLA PARTITA da mandare nel gruppo (come la foto delle rose all'Asta): il tabellone svelato, chi ha vinto e
  //  perché, il miglior indizio, il «pensava a» più buffo, i titoli scherzosi e il nome dell'app. Disegnata a mano su
  //  un'immagine (niente immagini esterne: si può sempre salvare). Sul telefono si apre la condivisione (WhatsApp…); se non
  //  c'è, l'immagine si scarica.
  // =========================================================
  var SITO = "revelhouse.it", FONT_F = "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
  function rettF(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
  function cortoF(x, s, max) { s = String(s || ""); if (x.measureText(s).width <= max) return s; while (s.length > 1 && x.measureText(s + "…").width > max) s = s.slice(0, -1); return s + "…"; }
  function righeF(x, s, max, n) {   // il testo a capo in al massimo n righe (l'ultima coi puntini)
    var parole = String(s || "").split(" "), out = [], cur = "";
    parole.forEach(function (p) { var prova = cur ? cur + " " + p : p; if (x.measureText(prova).width <= max || !cur) cur = prova; else { out.push(cur); cur = p; } });
    if (cur) out.push(cur);
    if (out.length > n) { out = out.slice(0, n); out[n - 1] = cortoF(x, out[n - 1] + " …", max); }
    return out.map(function (r) { return cortoF(x, r, max); });
  }
  // il «pensava a» più buffo: l'indizio in cui la squadra ha girato più parole che il capo non pensava (o non ne ha trovata nessuna)
  function pensavaBuffo(vm) {
    var best = null;
    ((vm.cosa && vm.cosa.l) || []).forEach(function (e) {
      var fuori = e.toc.filter(function (t) { return !t.pen; }), mancate = e.pen.filter(function (x) { return !x.ok; }).length;
      var s = fuori.length * 2 + mancate + (fuori.some(function (t) { return t.c === "x"; }) ? 3 : 0);
      if (s > 0 && (!best || s > best.s)) best = { s: s, e: e, fuori: fuori };
    });
    if (!best) {   // tutti in sintonia: l'indizio con più parole pensate (e trovate)
      var top = null; ((vm.cosa && vm.cosa.l) || []).forEach(function (e) { if (e.pen.length >= 2 && (!top || e.pen.length > top.pen.length)) top = e; });
      return top ? "🧠 «" + top.p + " " + numTx(top.n, top.z) + "»: " + top.nome + " pensava a " + top.pen.length + " parole, trovate tutte!" : "";
    }
    var e = best.e, nomi = function (l) { return l.length === 1 ? l[0] : l.slice(0, -1).join(", ") + " e " + l[l.length - 1]; };
    var tx = "🤔 «" + e.p + " " + numTx(e.n, e.z) + "»: " + e.nome + " pensava a " + nomi(e.pen.map(function (x) { return x.w; }));
    // («anche» se qualcuna di quelle pensate l'hanno trovata: se no sembra che abbiano girato solo quelle)
    if (best.fuori.length) tx += (e.pen.some(function (x) { return x.ok; }) ? ", la squadra ha girato anche " : ", la squadra ha girato ") + nomi(best.fuori.slice(0, 3).map(function (t) { return t.w + (t.c === "x" ? " 💣" : ""); }));
    return tx;
  }
  function fotoPartita(vm, mioId) {
    try {
      if (!vm || !vm.tab) return;
      var W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      var x = cv.getContext("2d"), F = FONT_F, y;
      var bg = x.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#1b1152"); bg.addColorStop(0.5, "#120a38"); bg.addColorStop(1, "#07041a");
      x.fillStyle = bg; x.fillRect(0, 0, W, H);
      x.textAlign = "center"; x.textBaseline = "alphabetic";
      x.fillStyle = "#ffd43b"; x.font = "900 34px " + F; x.fillText("🕵️ PAROLE IN CODICE", W / 2, 64);
      // chi ha vinto e perché
      x.fillStyle = "#fff"; x.font = "900 48px " + F;
      y = 128;
      righeF(x, titoloFine(!!vm.vsBot, nomeBot(vm), vm.fineCome, vm.vince, null), W - 100, 2).forEach(function (r) { x.fillText(r, W / 2, y); y += 56; });
      var sotto = [testoPunti(vm.punti), testoSerie(vm)].filter(Boolean).join(" · ");
      if (sotto) { x.fillStyle = "#ffe066"; x.font = "800 32px " + F; x.fillText(cortoF(x, sotto, W - 100), W / 2, y); y += 44; }
      // il tabellone svelato: le girate a colori pieni, le altre chiare (come sul telefono a fine partita)
      var n = vm.tab.length, rows = Math.ceil(n / 5), gap = 10, gx = 50, cw = (W - 2 * gx - 4 * gap) / 5, ch = n <= 20 ? 104 : 90, top = y + 6;
      var PIENO = { 0: ["#fa5252", "#fff"], 1: ["#339af0", "#fff"], 2: ["#40c057", "#fff"], n: ["#e9e4d6", "#8a8576"], x: ["#1f1f1f", "#fff"] };
      var CHIARO = { 0: ["#ffe3e3", "#c92a2a", "#fa5252"], 1: ["#e7f5ff", "#1864ab", "#339af0"], 2: ["#ebfbee", "#2b8a3e", "#40c057"], n: ["#f4efe2", "#6b6658", null], x: ["#1f1f1f", "#fff", null] };
      vm.tab.forEach(function (c, i) {
        var cx = gx + (i % 5) * (cw + gap), cy = top + Math.floor(i / 5) * (ch + gap), k = c.c == null ? "n" : c.c, fondo, testo, riga = null;
        if (c.oro) { fondo = c.g ? "#fcc419" : "#fff3bf"; testo = "#5c3d00"; }
        else if (c.g) { fondo = (PIENO[k] || PIENO.n)[0]; testo = (PIENO[k] || PIENO.n)[1]; }
        else { fondo = (CHIARO[k] || CHIARO.n)[0]; testo = (CHIARO[k] || CHIARO.n)[1]; riga = (CHIARO[k] || CHIARO.n)[2]; }
        rettF(x, cx, cy, cw, ch, 14); x.fillStyle = fondo; x.fill();
        if (riga) { x.save(); rettF(x, cx, cy, cw, ch, 14); x.clip(); x.fillStyle = riga; x.fillRect(cx, cy + ch - 8, cw, 8); x.restore(); }
        if (k === "x") { x.lineWidth = 5; x.strokeStyle = "#fa5252"; rettF(x, cx + 2.5, cy + 2.5, cw - 5, ch - 5, 12); x.stroke(); }
        if (c.g && !c.oro && k !== "n") { x.fillStyle = "rgba(255,255,255,.85)"; x.font = "900 20px " + F; x.textAlign = "right"; x.fillText("✓", cx + cw - 10, cy + 26); }
        if (c.oro) { x.font = "22px " + F; x.textAlign = "left"; x.fillText("⭐", cx + 8, cy + 28); }
        if (k === "x") { x.font = "22px " + F; x.textAlign = "left"; x.fillText("💣", cx + 8, cy + 28); }
        x.textAlign = "center"; x.fillStyle = testo;
        var fs = 30; x.font = "900 " + fs + "px " + F;
        while (fs > 15 && x.measureText(c.w).width > cw - 18) { fs--; x.font = "900 " + fs + "px " + F; }
        x.fillText(cortoF(x, c.w, cw - 14), cx + cw / 2, cy + ch / 2 + fs * 0.36);
      });
      y = top + rows * ch + (rows - 1) * gap + 52;
      // il miglior indizio e il «pensava a» più buffo
      x.textAlign = "left"; x.font = "800 30px " + F;
      var M = vm.migliore;
      if (M && M.giuste >= 2) { x.fillStyle = "#fff"; x.fillText(cortoF(x, "🏅 Miglior indizio: «" + M.p + " " + numTx(M.n, M.z) + "» di " + M.nome + " · " + M.giuste + " parole", W - 100), 50, y); y += 46; }
      var buffo = pensavaBuffo(vm);
      if (buffo) { x.fillStyle = "#e6e9ff"; x.font = "700 28px " + F; righeF(x, buffo, W - 100, 2).forEach(function (r) { x.fillText(r, 50, y); y += 40; }); y += 6; }
      // i titoli scherzosi: due colonne, uno a testa
      var tit = (vm.titoli || []).filter(Boolean), fondoTit = H - 120;
      if (tit.length) {
        y += 8;
        x.fillStyle = "#ffd43b"; x.font = "900 30px " + F; x.fillText("🎭 I titoli della partita", 50, y); y += 18;
        var col = tit.length > 4 ? 2 : 1, righe = Math.ceil(tit.length / col), rh = Math.max(34, Math.min(col === 1 ? 90 : 70, (fondoTit - y) / righe)), lw = (W - 100 - (col - 1) * 20) / col;
        var due = rh >= 72;   // c'è posto: sotto ogni titolo anche il perché, più piccolo
        tit.forEach(function (t, i) {
          var tx0 = 50 + (i % col) * (lw + 20), ty = y + Math.floor(i / col) * rh;
          rettF(x, tx0, ty + 4, lw, rh - 8, 14); x.fillStyle = t.id === mioId ? "rgba(255,212,59,.22)" : "rgba(255,255,255,.08)"; x.fill();
          var fs2 = Math.round(Math.min(28, rh * (due ? 0.34 : 0.42))), base = due ? ty + rh * 0.45 : ty + rh / 2 + fs2 * 0.36;
          x.font = "900 " + fs2 + "px " + F; x.fillStyle = "#ffe066"; x.textAlign = "left";
          var a = t.icona + " " + t.titolo; x.fillText(cortoF(x, a, lw * 0.62), tx0 + 14, base);
          var wa = Math.min(x.measureText(a).width, lw * 0.62);
          x.fillStyle = "#fff"; x.font = "800 " + fs2 + "px " + F; x.fillText(cortoF(x, "· " + t.nome, lw - wa - 34), tx0 + 22 + wa, base);
          if (due && t.dett) { x.fillStyle = "rgba(230,233,255,.75)"; x.font = "700 " + Math.round(fs2 * 0.8) + "px " + F; x.fillText(cortoF(x, t.dett, lw - 28), tx0 + 14, base + fs2 * 1.15); }
        });
      }
      // il nome dell'app
      x.textAlign = "center"; x.fillStyle = "rgba(255,255,255,.92)"; x.font = "900 34px " + F; x.fillText("🕵️ Parole in Codice · Revel House", W / 2, H - 66);
      x.fillStyle = "rgba(255,255,255,.62)"; x.font = "700 26px " + F; x.fillText("Giocate con noi: " + SITO, W / 2, H - 28);
      if (window.__ORDINE) window.__ORDINE.foto = cv;   // (per le prove)
      condividiFoto(cv, "parole-in-codice.png", "La nostra partita a Parole in Codice 🕵️");
    } catch (e) {}
  }
  // la condivisione si apre subito, dentro il tocco (l'immagine è già pronta): se il telefono non la sa fare, si scarica
  function condividiFoto(cv, nomeFile, testo) {
    var url = cv.toDataURL("image/png");
    if (window.__ORDINE && window.__ORDINE.fotoFinta) { window.__ORDINE.fotoFinta(url); return; }   // (le prove: niente condivisione vera)
    try {
      var bin = atob(url.split(",")[1]), arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      var file = typeof File === "function" ? new File([arr], nomeFile, { type: "image/png" }) : null;
      if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: testo + " · " + SITO }).catch(function () {});
        return;
      }
    } catch (e) {}
    try { var a = document.createElement("a"); a.href = url; a.download = nomeFile; document.body.appendChild(a); a.click(); a.parentNode.removeChild(a); } catch (e2) {}
  }
  // un avviso breve (es. indizio non valido): compare sopra i tasti e sparisce da solo
  function avviso(testo) {
    if (!UI || !testo) return;
    UI.msg.textContent = testo; UI.msg.classList.add("su");
    clearTimeout(UI.tMsg); UI.tMsg = setTimeout(function () { if (UI) UI.msg.classList.remove("su"); }, 2600);
  }
  // suoni brevi (niente vibrazione qui: vibra solo il tasto che tocchi tu)
  function suona(tipo) {
    var ctx = SG.audioCtx && SG.audioCtx(); if (!ctx) return;
    var note = { tic: [[1400, 0]], indizio: [[660, 0], [990, 0.07]], oro: [[784, 0], [988, 0.09], [1175, 0.18], [1568, 0.27]], giusta: [[784, 0], [1046, 0.1]], neutra: [[392, 0]], sbagliata: [[311, 0], [233, 0.14]], nera: [[160, 0], [110, 0.18], [70, 0.36]] }[tipo] || [];
    note.forEach(function (x) {
      try {
        var t0 = ctx.currentTime + x[1], o = ctx.createOscillator(), g = ctx.createGain();
        o.type = tipo === "nera" ? "sawtooth" : "triangle"; o.frequency.setValueAtTime(x[0], t0);
        var dur = tipo === "tic" ? 0.06 : 0.28;   // (il tic della clessidra: corto e piano)
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(tipo === "tic" ? 0.05 : 0.09, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + 0.3);
      } catch (e) {}
    });
  }
  // la finestra al centro dell'app (la stessa di t.conferma) ma con più scelte in colonna, e «Resta» in fondo che chiude e basta:
  // tasti = [{ testo, classe, fn }], attivi dopo un attimo (niente tocchi doppi). Serve all'host che esce (c1)
  function scelta(t, domanda, nota, tasti) {
    if (document.querySelector(".conferma-sfondo")) return;
    var el = t.el, sfondo = null;
    function chiudi() { if (sfondo && sfondo.parentNode) sfondo.parentNode.removeChild(sfondo); }
    var bt = tasti.map(function (x) { return el("button", { class: "btn " + (x.classe || "btn-fantasma"), text: x.testo, disabled: "disabled", onclick: function () { chiudi(); if (x.fn) x.fn(); } }); });
    sfondo = el("div", { class: "conferma-sfondo", onclick: function (e) { if (e.target === sfondo) chiudi(); } }, [
      el("div", { class: "conferma-box", role: "dialog" }, [
        el("div", { class: "conferma-domanda", text: domanda }),
        nota ? el("div", { class: "conferma-nota", text: nota }) : null,
        el("div", { class: "conferma-tasti colonna" }, bt.concat([ el("button", { class: "btn btn-fantasma", text: "Resta", onclick: chiudi }) ])) ]) ]);
    document.body.appendChild(sfondo);
    setTimeout(function () { bt.forEach(function (b) { b.removeAttribute("disabled"); }); }, 700);
  }
  function errore(t, testo, riprova) {   // riprova (facoltativo): il tasto «↻ Riprova» (il collegamento non è riuscito)
    var s = t.schermata({ chiara: true, icona: "⚠️", titolo: "Ops" });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo }));
    if (riprova) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Riprova", onclick: riprova }));
    s._piede.appendChild(t.el("button", { class: "btn " + (riprova ? "btn-fantasma" : "btn-primario"), text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }
  function senzaRete(t) {
    var s = t.schermata({ chiara: true, icona: "🔗", titolo: "Serve il sito pubblicato", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "Questo gioco si gioca online: funziona quando l'app è aperta dal sito pubblicato." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }
  var cssFatto = false;
  // 🖥️ (8 dic 2026, «💻 Tutti i giochi belli sul computer») sul computer il tabellone largo come lo schermo: carte di traverso come quelle
  // vere e le parole più grandi (adattaScritte arriva a 30 px). Sul telefono niente. false = la colonna di prima
  var PC_LARGO = true;
  function pcLargo() { return (PC_LARGO || window.__pcLargo === true) && !!(window.SG && SG.computer && SG.computer()); }
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    // i disegni delle squadre (stile «C · Moderna e chiara», scelto dal proprietario il 22 ott 2026): Rossi a righe, Blu a
    // puntini (leggeri, sotto la scritta bianca), Verdi a quadretti. Solo sfondi: niente filtri, blur, mask o clip-path
    var R0 = "repeating-linear-gradient(135deg,rgba(255,255,255,.13) 0,rgba(255,255,255,.13) 4px,rgba(255,255,255,0) 4px,rgba(255,255,255,0) 10px)";
    var P1 = "radial-gradient(circle,rgba(255,255,255,.14) 0,rgba(255,255,255,.14) 1.2px,rgba(255,255,255,0) 1.8px) 0 0/9px 9px,radial-gradient(circle,rgba(255,255,255,.14) 0,rgba(255,255,255,.14) 1.2px,rgba(255,255,255,0) 1.8px) 4.5px 4.5px/9px 9px";
    var Q2 = "linear-gradient(90deg,rgba(255,255,255,.1) 50%,rgba(255,255,255,0) 50%) 0 0/10px 10px,linear-gradient(rgba(255,255,255,.1) 50%,rgba(255,255,255,0) 50%) 0 0/10px 10px";
    var F0 = R0 + ",linear-gradient(160deg,#ef4545,#cb2525)", F1 = P1 + ",linear-gradient(160deg,#2a8be4,#166abd)", F2 = Q2 + ",linear-gradient(160deg,#38b051,#26883a)";
    st.textContent = [
      // ---- i segni delle squadre (nel DOM: <span class="or-sg"><svg>): prendono il colore della scritta ----
      ".or-sg{display:inline-block;flex:none;width:.8em;height:.8em;line-height:0;vertical-align:-.06em}.or-sg:empty{display:none}.or-sg svg{display:block;width:100%;height:100%}",
      // ---- il maxischermo (🌙 Notte vivace, 29 ott 2026): il tavolo blu notte con due luci morbide (lampone in alto a
      // sinistra, viola in basso a destra); i tasti nella barra scura in basso. I colori della notte sono in fondo (cerca «🌙») ----
      ".or-studio .st-sch-in{padding:calc(46px + env(safe-area-inset-top)) 8px var(--or-barra,110px)!important;" +
        "background:radial-gradient(70% 40% at 12% 0%,rgba(224,34,90,.2),rgba(224,34,90,0) 70%),radial-gradient(80% 45% at 100% 100%,rgba(120,80,255,.18),rgba(120,80,255,0) 70%),linear-gradient(180deg,#151a34 0%,#0f1328 55%,var(--o-fondo,#0d1020) 100%)}",
      ".or-sch{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;color:#1f1f1f}",
      // ---- in alto le squadre: il nome col segno, quante parole mancano, le faccine (il capo con la corona) ----
      ".or-pannelli{flex:none;display:flex;gap:6px;min-width:0}",
      ".or-pan{flex:1;min-width:0;border-radius:16px;padding:5px 8px 6px;background:linear-gradient(180deg,#fff,#fbf9f3);box-shadow:0 0 0 1px rgba(70,55,20,.08),0 1px 1px rgba(70,55,20,.06),0 4px 10px -3px rgba(70,55,20,.18);display:flex;flex-direction:column;gap:3px}",
      ".or-pan-testa{display:flex;justify-content:space-between;align-items:center;gap:4px;font-weight:900;font-size:.8rem;color:var(--c)}",
      ".or-pan-nome{display:flex;align-items:center;gap:4px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".or-pan-n{font-size:1.3rem;line-height:1}",
      ".or-pan.turno,.or-pan.vince{box-shadow:0 0 0 1px rgba(0,0,0,.06),0 6px 14px -4px rgba(0,0,0,.35)}.or-pan.turno .or-pan-testa,.or-pan.vince .or-pan-testa{color:#fff}",
      ".or-pan.s0.turno,.or-pan.s0.vince{background:" + F0 + "}.or-pan.s1.turno,.or-pan.s1.vince{background:" + F1 + "}.or-pan.s2.turno,.or-pan.s2.vince{background:" + F2 + "}",
      ".or-pan.fuori{opacity:.4}",
      // (le faccine un po' una sopra l'altra: in 12 a 3 squadre stanno su una riga)
      ".or-facce{display:flex;flex-wrap:nowrap;align-items:center;min-height:34px;padding-top:8px;box-sizing:border-box;min-width:0;overflow:hidden}.or-facce .or-f+.or-f{margin-left:-5px}",
      ".or-f{position:relative;flex:none;width:26px;height:26px;border-radius:50%;background:#f1efe8;box-shadow:0 0 0 2px #fff;display:flex;align-items:center;justify-content:center;font-size:.7rem;color:#6b6658}",
      ".or-f img{width:100%;height:100%;border-radius:50%;display:block}",
      ".or-f.capo:after{content:'👑';position:absolute;top:-9px;left:50%;transform:translateX(-50%);font-size:10px;line-height:1}",
      ".or-f.via{opacity:.35}",
      // 📶 si sta ricollegando (grigia, col segnale nell'angolo); 👀 guarda il resto della partita (ha visto la mappa del capo)
      ".or-f.forse img,.or-f.gu img{opacity:.5}.or-f.forse:before,.or-f.gu:before{position:absolute;left:-4px;bottom:-1px;font-size:10px;line-height:1;z-index:1}",
      ".or-f.forse:before{content:'📶'}.or-f.gu:before{content:'👀'}",
      ".or-f.tu{box-shadow:0 0 0 2px #1f1f1f}",
      // ---- l'indizio: sulla fascia del colore (e col disegno) della squadra, col numero dorato; sotto, di chi è e i tentativi.
      // (nello stesso posto per un attimo «💭 Luca pensava a…», e sopra la scritta grande delle mosse) ----
      ".or-ind-zona{position:relative;flex:none}",
      ".or-ind{min-height:52px;text-align:center;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px}",
      ".or-fascia{display:inline-flex;align-items:center;gap:7px;max-width:100%;box-sizing:border-box;padding:3px 5px 3px 11px;border-radius:12px;color:#fff;background:#1f1f1f;box-shadow:0 2px 0 rgba(0,0,0,.12),0 4px 10px -4px rgba(0,0,0,.35)}",
      ".or-fascia.s0{background:" + F0 + "}.or-fascia.s1{background:" + F1 + "}.or-fascia.s2{background:" + F2 + "}",
      ".or-fascia .or-sg{width:.62em;height:.62em;font-size:1.45rem}",
      ".or-fascia-w{min-width:0;font-size:1.45rem;font-weight:900;letter-spacing:.02em;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 1px rgba(0,0,0,.28)}",
      ".or-fascia.media .or-fascia-w{font-size:1.2rem}.or-fascia.lunga .or-fascia-w{font-size:1rem}.or-fascia.lunghissima .or-fascia-w{font-size:.86rem}",
      ".or-fascia .n{flex:none;min-width:27px;box-sizing:border-box;padding:1px 7px;border-radius:9px;background:linear-gradient(180deg,#ffe066,#fab005);color:#5c3d00;font-size:1.1rem;font-weight:900;line-height:1.3;text-align:center;text-shadow:0 1px 0 rgba(255,255,255,.5);box-shadow:inset 0 -2px 0 rgba(160,100,0,.35),0 1px 2px rgba(0,0,0,.25)}",
      ".or-ind-tent{font-size:.7rem;color:#8a8576;font-weight:800;line-height:1.25}.or-ind-tent small{font-size:inherit;letter-spacing:.08em}.or-ind-tent.zero{color:#6b6658;font-weight:900}",
      ".or-ind-stato{display:flex;align-items:center;justify-content:center;gap:7px;font-weight:900;font-size:1rem;line-height:1.2;color:var(--c)}",
      ".or-ind-stato .or-f{width:30px;height:30px;box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--c)}",
      ".or-fine-tit{font-size:.95rem;line-height:1.2}.or-fine-sotto{color:#6b6658;font-size:.76rem;font-weight:800;margin-top:1px}",
      ".or-conto{font-variant-numeric:tabular-nums;font-weight:900}.or-cless{color:#e67700;font-size:.8rem}",
      // ⏳ la clessidra: gli ultimi 10 secondi rossa e col battito (solo transform). (Le cifre sono un <b> dentro l'indizio:
      // prendono il colore della clessidra, così negli ultimi 10 secondi diventano rosse davvero: p12)
      ".or-cless.rosso{color:#e03131;display:inline-block;animation:orBatti 1s ease-in-out infinite}@keyframes orBatti{50%{transform:scale(1.15)}}",
      ".or-ind .or-cless .or-conto{color:inherit;font-size:inherit;line-height:inherit}",
      // ⏸ la clessidra dell'host si tocca (ferma / riparte): un po' più grande da toccare; ferma è grigia
      ".or-cless.tocca{display:inline-flex;align-items:center;gap:3px;padding:3px 8px;margin:-3px 0;border-radius:999px;background:rgba(230,119,0,.13);cursor:pointer;-webkit-tap-highlight-color:transparent}",
      ".or-cless-b{font-size:.75em;line-height:1}.or-cless.ferma{color:#6b6658}.or-cless.ferma.tocca{background:rgba(31,31,31,.08)}",
      // gli indizi vecchi ancora aperti, sotto quello di adesso
      ".or-aperti{display:flex;justify-content:center;gap:5px;max-width:100%;min-width:0;overflow:hidden;white-space:nowrap}",
      ".or-aperto{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:.68rem;font-weight:800;color:#6b6658;background:#ebe7da;border-radius:999px;padding:1px 8px}",
      // ---- IL TABELLONE: prende tutto lo spazio libero (p2); il vassoio, e sopra le carte ----
      ".or-tab{flex:1 1 0;min-height:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(5,minmax(0,1fr));gap:5px 4px;margin:0 -4px;padding:5px 4px;border-radius:16px;background:linear-gradient(180deg,#e8e2d2,#e2dbc8);box-shadow:inset 0 1px 3px rgba(70,55,20,.22),0 1px 0 rgba(255,255,255,.9)}",
      ".or-tab.venti{grid-template-rows:repeat(4,minmax(0,1fr))}",
      // la carta coperta: bianca, un filo di spessore sotto, ombra morbida; niente margine ai lati (le parole lunghe su una riga)
      ".or-carta{position:relative;min-width:0;min-height:0;margin:0;border:0;border-radius:12px;padding:2px 0 5px;color:#211e18;font:inherit;font-weight:800;display:flex;align-items:center;justify-content:center;overflow:visible;cursor:default;-webkit-tap-highlight-color:transparent;touch-action:manipulation;text-shadow:0 1px 0 rgba(255,255,255,.8);background:linear-gradient(180deg,#fff 0%,#fdfbf7 60%,#f8f4ea 100%);box-shadow:inset 0 -3px 0 #ebe4d2,0 0 0 1px rgba(70,55,20,.09),0 1px 1px rgba(70,55,20,.08),0 2px 4px -1px rgba(70,55,20,.16)}",
      // la parola: mai a capo a metà (se non ci sta si stringe: adattaScritte); a capo solo tra due parole («ZIO GINO»)
      ".or-w{position:relative;z-index:1;display:block;flex:none;line-height:1.05;letter-spacing:-.02em;white-space:nowrap;text-align:center;transform-origin:50% 50%}",
      ".or-w.piu{white-space:normal;overflow-wrap:normal;word-break:keep-all;max-width:100%}",
      ".or-carta.attiva{cursor:pointer}.or-carta.attiva:active{transform:scale(.96)}",
      // la mia (segnata da me): il bordo scuro
      ".or-carta.mia{box-shadow:inset 0 -3px 0 #ebe4d2,0 0 0 2.5px #1f1f1f,0 4px 8px -2px rgba(0,0,0,.35);z-index:1}",
      // il segno della squadra nell'angolo in alto a sinistra (girate, chiave del capo, fine partita)
      ".or-carta>.or-sg{position:absolute;top:4px;left:4px;z-index:2;width:10px;height:10px;pointer-events:none}",
      ".or-carta>.or-sg[data-s=x]{top:3px;left:3px;width:13px;height:13px}.or-carta>.or-sg[data-s=oro]{top:3px;left:3px;width:12px;height:12px;color:#fff8db}",
      // le faccine di chi ha segnato la parola: tonde, a cavallo del bordo in alto a destra (non coprono le lettere; non prendono
      // i tocchi). Per questo la casella non taglia quello che esce (overflow visibile)
      ".or-pr{position:absolute;top:-7px;right:-2px;z-index:3;display:flex;flex-direction:row-reverse;pointer-events:none}",
      ".or-av{flex:none;width:18px;height:18px;border-radius:50%;overflow:hidden;background:var(--c);display:flex;align-items:center;justify-content:center;color:#fff;font-size:9px;font-weight:900;line-height:1;box-shadow:0 0 0 1.5px var(--c),0 0 0 3px #fff,0 2px 4px 1px rgba(0,0,0,.25)}.or-av+.or-av{margin-right:-5px}.or-av img{width:100%;height:100%;display:block}",
      ".or-av.piu{background:#1f1f1f;font-size:8px;letter-spacing:-.04em;box-shadow:0 0 0 1.5px #fff}",
      // la chiave del capo (e la fine partita): coperte con un colore pieno ma più chiaro delle girate, il bordo spesso della
      // squadra e il suo disegno (22 ott 2026, il proprietario: «i colori per il capo sono un po' troppo spenti»)
      ".or-carta.chiave.c0,.or-carta.svelata.c0{color:#7d1212;background:repeating-linear-gradient(135deg,rgba(224,49,49,.16) 0,rgba(224,49,49,.16) 4px,rgba(224,49,49,0) 4px,rgba(224,49,49,0) 10px),linear-gradient(180deg,#ffc9c9,#ff9f9f);box-shadow:inset 0 -5px 0 #e03131,0 0 0 1px rgba(224,49,49,.45),0 1px 1px rgba(70,55,20,.1),0 3px 5px -2px rgba(70,55,20,.25)}",
      ".or-carta.chiave.c1,.or-carta.svelata.c1{color:#0a3d75;background:radial-gradient(circle,rgba(28,126,214,.2) 0,rgba(28,126,214,.2) 1.4px,rgba(28,126,214,0) 2px) 0 0/9px 9px,radial-gradient(circle,rgba(28,126,214,.2) 0,rgba(28,126,214,.2) 1.4px,rgba(28,126,214,0) 2px) 4.5px 4.5px/9px 9px,linear-gradient(180deg,#cfe6ff,#9fcbf5);box-shadow:inset 0 -5px 0 #1c7ed6,0 0 0 1px rgba(28,126,214,.45),0 1px 1px rgba(70,55,20,.1),0 3px 5px -2px rgba(70,55,20,.25)}",
      ".or-carta.chiave.c2,.or-carta.svelata.c2{color:#124f22;background:linear-gradient(90deg,rgba(47,158,68,.13) 50%,rgba(47,158,68,0) 50%) 0 0/10px 10px,linear-gradient(rgba(47,158,68,.13) 50%,rgba(47,158,68,0) 50%) 0 0/10px 10px,linear-gradient(180deg,#cff3d6,#9fdeac);box-shadow:inset 0 -5px 0 #2f9e44,0 0 0 1px rgba(47,158,68,.45),0 1px 1px rgba(70,55,20,.1),0 3px 5px -2px rgba(70,55,20,.25)}",
      ".or-carta.chiave.cn,.or-carta.svelata.cn{color:#4a4536;background:linear-gradient(180deg,#fffdf8,#f2ecde);box-shadow:inset 0 -4px 0 #d6ccb4,0 0 0 1px rgba(70,55,20,.12),0 1px 1px rgba(70,55,20,.1),0 3px 5px -2px rgba(70,55,20,.25)}",
      ".or-carta.chiave.c0>.or-sg,.or-carta.svelata.c0>.or-sg{color:#e03131}.or-carta.chiave.c1>.or-sg,.or-carta.svelata.c1>.or-sg{color:#1c7ed6}.or-carta.chiave.c2>.or-sg,.or-carta.svelata.c2>.or-sg{color:#2f9e44}",
      // la parola NERA coperta (vista del capo, e a fine partita): a righe scure col teschio bianco, com'è nella proposta C scelta
      // dal proprietario. (Revisione del 22 ott 2026: per qualche ora era nella cornice a strisce gialle e nere, che nella
      // proposta C non c'era, e le parole lunghe ci finivano sopra: CAVATAPPI e ASTRONAVE a 360 px)
      ".or-carta.chiave.cx,.or-carta.svelata.cx{color:#fff;text-shadow:0 1px 1px #000;background:repeating-linear-gradient(135deg,#2e2e2e 0,#2e2e2e 5px,#1d1d1d 5px,#1d1d1d 10px);box-shadow:inset 0 -4px 0 #000,0 0 0 1px #000,0 3px 6px -2px rgba(0,0,0,.5)}",
      ".or-carta.chiave.cx>.or-sg,.or-carta.svelata.cx>.or-sg{color:#fff}",
      // le girate: colore pieno e il disegno della squadra, schiacciate nel vassoio (scritta bianca con un'ombra: si legge)
      ".or-carta.g{color:#fff;padding-bottom:2px;text-shadow:0 1px 2px rgba(0,0,0,.4);box-shadow:inset 0 2px 3px rgba(0,0,0,.2),inset 0 0 0 1px rgba(0,0,0,.08)}",
      ".or-carta.g>.or-sg{color:#fff}",
      ".or-carta.g.c0{background:" + F0 + "}.or-carta.g.c1{background:" + F1 + "}.or-carta.g.c2{background:" + F2 + "}",
      ".or-carta.g.cn{background:#e0d9c6;color:#a59d87;text-shadow:0 1px 0 rgba(255,255,255,.5);box-shadow:inset 0 2px 4px rgba(70,55,20,.22)}",
      ".or-carta.g.cx{color:#fff;background:radial-gradient(110% 90% at 30% 15%,#3b3b3b,#0f0f0f 70%);box-shadow:0 0 0 2.5px #e03131,0 0 12px 1px rgba(224,49,49,.55)}.or-carta.g.cx>.or-sg{color:#ff6b6b}",
      // la parola d'oro: oro con un riflesso e la stella (girata), oro chiaro a fine partita
      ".or-carta.g.oro{color:#5a3b00;text-shadow:0 1px 0 rgba(255,255,255,.55);background:linear-gradient(115deg,rgba(255,255,255,0) 32%,rgba(255,255,255,.5) 46%,rgba(255,255,255,0) 60%),linear-gradient(160deg,#ffe066,#f5a800);box-shadow:inset 0 0 0 1px rgba(150,95,0,.3),0 0 0 2px #fff3bf,0 3px 8px -2px rgba(160,100,0,.5)}",
      ".or-carta.svelata.oro{color:#7a5200;background:linear-gradient(180deg,#fffbe6,#ffe88a);box-shadow:inset 0 -4px 0 #f0a800,0 0 0 1px rgba(240,168,0,.4),0 1px 1px rgba(70,55,20,.1),0 3px 5px -2px rgba(70,55,20,.25)}",
      // il capo, a partita in corso: le girate col loro colore pieno (come le vede la squadra) e una ✓ nell'angolo, così si
      // distinguono dalle coperte ancora da trovare senza sbiadire tutto il tabellone
      ".or-tab.capo .or-carta.g:after{content:'✓';position:absolute;right:5px;bottom:3px;z-index:2;font-size:13px;font-weight:900;line-height:1;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45);pointer-events:none}",
      ".or-tab.capo .or-carta.g.cn:after{color:#8f8770;text-shadow:none}",
      // (caselle basse, es. a fine partita sui telefoni piccoli: il segno più piccolo e più nell'angolo, non tocca la parola)
      ".or-tab.basse .or-carta>.or-sg{top:2px;left:2px;width:7px;height:7px}.or-tab.basse .or-carta>.or-sg[data-s=x],.or-tab.basse .or-carta>.or-sg[data-s=oro]{top:2px;left:2px;width:9px;height:9px}",
      // la carta appena girata: si gira (si schiaccia e torna: solo transform e opacità)
      ".or-carta.appena{animation:orGira .45s ease-out}",
      "@keyframes orGira{0%{transform:scale(1.08,.12);opacity:.4}55%{transform:scale(1.06);opacity:1}100%{transform:none}}",
      // la casella scelta trema finché non si scopre (solo transform)
      ".or-carta.sospesa{animation:orTrema .14s linear infinite;box-shadow:0 0 0 3px #fcc419;z-index:2}",
      "@keyframes orTrema{0%,100%{transform:translate(0,0) rotate(0)}25%{transform:translate(-1.5px,.5px) rotate(-1.5deg)}50%{transform:translate(1px,-1px) rotate(1deg)}75%{transform:translate(1.5px,.5px) rotate(1.5deg)}}",
      // tocco una riga della chat con una parola: la sua casella si illumina un attimo (si muove solo l'opacità)
      ".or-lampo{position:absolute;left:-3px;top:-3px;right:-3px;bottom:-3px;border-radius:14px;background:rgba(252,196,25,.28);box-shadow:0 0 0 3px #fcc419,0 0 12px 2px rgba(252,196,25,.85);pointer-events:none;z-index:4;opacity:0;animation:orLampo 1.6s ease-out}",
      "@keyframes orLampo{0%,30%,62%{opacity:1}15%,46%{opacity:.45}100%{opacity:0}}",
      // ---- la chat: chiusa è una striscia con le ultime 2 righe (scende sempre fino all'ultima: le righe stanno in fondo), un
      // tocco la apre sopra il tabellone (scorre), un altro la chiude ----
      ".or-chat{flex:none;position:relative;z-index:6;height:52px}",
      ".or-log{position:absolute;left:0;right:0;bottom:0;height:100%;box-sizing:border-box;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:3px;padding:7px 9px 5px;border-radius:14px;background:rgba(255,255,255,.72);box-shadow:inset 0 0 0 1px rgba(70,55,20,.1),inset 0 1px 2px rgba(70,55,20,.06);cursor:pointer;-webkit-tap-highlight-color:transparent}",
      ".or-log:before{content:'';position:absolute;top:3px;left:50%;width:26px;height:3px;margin-left:-13px;border-radius:2px;background:rgba(70,55,20,.22)}",   // (la maniglia: si apre)
      ".or-chat.aperta .or-log{left:-4px;right:-4px;height:var(--or-chat-h,300px);justify-content:flex-start;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-top:12px;background:#fffdf8;box-shadow:0 -8px 24px rgba(30,20,60,.25),inset 0 0 0 1px rgba(70,55,20,.12)}",
      ".or-chat.aperta .or-l.tocca{cursor:pointer}",
      ".or-l{flex:none;display:flex;align-items:center;gap:5px;font-size:.78rem;line-height:1.2;min-width:0}",
      ".or-chat:not(.aperta) .or-l{flex-wrap:nowrap;white-space:nowrap;overflow:hidden}.or-chat:not(.aperta) .or-l:not(:nth-last-child(-n+2)){display:none}",   // (chiusa: solo le ultime 2 righe, intere)
      ".or-l .or-f{width:19px;height:19px;box-shadow:none}",
      ".or-l-nome{font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:34%;color:var(--c,#888)}",
      ".or-l-txt{color:#8a8576;font-weight:700}",
      ".or-l-ind{font-weight:900;background:#1f1f1f;color:#fff;border-radius:7px;padding:1px 7px;letter-spacing:.02em;white-space:nowrap}.or-l-ind.lungo{font-size:.7rem;letter-spacing:0}",
      ".or-l-w{display:inline-flex;align-items:center;gap:3px;font-weight:900;border-radius:6px;padding:1px 6px;background:#e9e4d6;color:#6b6658;white-space:nowrap}.or-l-w .or-sg{width:.7em;height:.7em}",
      ".or-l-w.c0{background:" + F0 + ";color:#fff}.or-l-w.c1{background:" + F1 + ";color:#fff}.or-l-w.c2{background:" + F2 + ";color:#fff}.or-l-w.cx{background:#1f1f1f;color:#fff}.or-l-w.cx .or-sg{color:#ff6b6b}.or-l-w.oro{background:linear-gradient(160deg,#ffe066,#f5a800);color:#5c3d00}",
      ".or-l-esito{color:#8a8576;font-size:.72rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.or-l-esito.ok{color:#2f9e44;font-weight:900;font-size:.88rem}",
      ".or-l.sis{justify-content:center;color:#8a8576;font-weight:800;font-size:.72rem}.or-l.sis span{min-width:0;overflow:hidden;text-overflow:ellipsis}.or-l.fine{color:#1f1f1f;font-size:.9rem}",
      ".or-l.via{color:var(--c)}.or-l.via .or-sg{width:.8em;height:.8em}",
      // (finché è l'unica riga: «▲ COMINCIANO I ROSSI», grande col colore e il segno della squadra, in mezzo alla striscia)
      ".or-log.solo{justify-content:center}.or-log.solo .or-l.via{font-size:1.02rem;font-weight:900;letter-spacing:.07em;text-transform:uppercase;gap:7px}",
      ".or-l-pens{row-gap:3px}.or-chat.aperta .or-l-pens{flex-wrap:wrap}.or-l-nasc{font-weight:800;color:#8a8576;font-size:.72rem}",
      // 💬 (20 nov 2026) l'indizio come gettone: segno e parola col colore della squadra, quante trovate
      ".or-ch-c{flex:none;display:inline-flex;align-items:center;gap:4px;border-radius:8px;padding:2px 7px;background:color-mix(in srgb,var(--c) 30%,rgba(13,16,32,.8));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 70%,transparent);color:#fff;font-size:.74rem;white-space:nowrap}",
      ".or-ch-c .or-sg{width:.7em;height:.7em}.or-ch-c b{font-weight:900;letter-spacing:.02em}.or-ch-c small{font-weight:900;color:#8ce99a}",
      ".or-ch-c.ultimo{background:var(--c)}",
      ".or-chA-apri{margin-left:auto;font-size:.7rem;font-weight:900;color:var(--on-sec,#a6acc8)}",
      ".or-chA-vuoto{font-size:.72rem;font-weight:700;color:var(--on-sec,#a6acc8)}",
      // la striscia della chat: la scritta e gli indizi in fila
      ".or-studio .or-l .or-l-ind{background:color-mix(in srgb,var(--c) 45%,rgba(13,16,32,.8));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 80%,transparent)}",
      ".or-chat.pA .or-log{visibility:hidden}.or-chat.pA.aperta .or-log{visibility:visible}",
      ".or-chA{position:absolute;inset:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:4px;padding:5px 9px;border-radius:14px;background:rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 0 0 1px rgba(255,255,255,.12);cursor:pointer;-webkit-tap-highlight-color:transparent}",
      ".or-chat.pA.aperta .or-chA{visibility:hidden}",
      // (a fine partita la striscia torna quella di prima: il riepilogo, «🔎 Più parole trovate…», «💣 La parola nera era…»)
      ".or-fine-v .or-chat.pA .or-chA{visibility:hidden}.or-fine-v .or-chat.pA .or-log{visibility:visible}",
      ".or-chA-testa{display:flex;align-items:center;gap:6px;font-size:.72rem;color:#fff}",
      ".or-chA-ind{display:flex;gap:5px;overflow:hidden;min-width:0;justify-content:flex-start}",
      // ---- il mio ruolo, in alto tra ‹ e la musica (sparisce quando la telecamera va sui podi: lì c'è «IN ONDA») ----
      ".or-ruolo{position:absolute;left:50%;top:calc(13px + env(safe-area-inset-top));transform:translateX(-50%);z-index:25;max-width:calc(100% - 104px);box-sizing:border-box;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.74rem;font-weight:900;line-height:1.2;color:#fff;background:rgba(0,0,0,.5);border-radius:999px;padding:4px 11px;pointer-events:none;box-shadow:inset 0 0 0 2px var(--c,transparent);transition:opacity .3s}",
      ".or-ruolo:empty{display:none}.st-rec.on~.or-ruolo{opacity:0}",
      // ---- in fondo: i tasti (nella barra scura dello studio) ----
      ".or-sotto{flex:none;display:flex;flex-direction:column;gap:6px}",
      ".or-studio .or-sotto{min-height:74px;justify-content:center}",   // (sempre almeno così: il tabellone non cambia misura a ogni turno)
      ".or-stato{text-align:center;font-weight:800;font-size:.85rem;line-height:1.3;padding:2px 0;color:#6b6658}",
      ".or-riga{display:flex;gap:6px}.or-riga.or-fine{flex-direction:column;align-items:stretch}",
      ".or-btn{flex:1;min-height:46px;border:0;border-radius:14px;font:inherit;font-weight:900;font-size:.92rem;color:#fff;background:#1f1f1f;cursor:pointer;touch-action:manipulation}.or-btn.chiaro{background:#ebe7da;color:#1f1f1f}.or-btn.corto{flex:0 0 auto;padding:0 18px}.or-btn:disabled{opacity:.3}",
      // chi indovina: «👆 Gira MARE» grande e «✋ Basta così, passo» (con la conferma «Sicuri?»)
      ".or-btn.or-gira{flex:1 1 auto;min-width:0;padding:0 10px}.or-gira .tx{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".or-btn.or-passo{flex:0 0 36%;padding:0 6px;font-size:.8rem;line-height:1.1}",
      ".or-studio .or-btn.or-gira.pronto:not(:disabled){background:#fcc419;color:#1f1f1f}",
      ".or-studio .or-btn.or-passo.sicuri{background:#e03131;color:#fff}",
      ".or-input{flex:1;min-width:0;height:46px;border:1.5px solid #e4e0d4;border-radius:14px;padding:0 14px;font:inherit;font-size:1.05rem;font-weight:800;text-transform:uppercase;color:#1f1f1f;background:#fff}",
      // ✍️ il capo che dà l'indizio (22 ott 2026): la riga d'aiuto, i numeri su due file SOPRA il campo (si vedono anche con la
      // tastiera aperta), «Invia» spento con «Scegli il numero» finché il numero non c'è
      ".or-scr{display:flex;flex-direction:column;gap:5px}",
      ".or-scr-msg{display:flex;align-items:center;min-height:16px}",
      ".or-scr-msg .tx{flex:1;min-width:0;text-align:center;font-size:.74rem;font-weight:800;line-height:1.2;color:#6b6658;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".or-scr-msg.err .tx,.or-scr-msg.dub .tx{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}",
      ".or-scrive .or-scr-msg:not(.err):not(.dub):not(.manca){display:none}",
      ".or-numeri{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}",
      ".or-num{height:37px;border:0;border-radius:11px;padding:0;font:inherit;font-weight:900;font-size:1.15rem;line-height:1;color:#1f1f1f;background:#ebe7da;cursor:pointer;touch-action:manipulation}.or-num.on{background:#1f1f1f;color:#fff}",
      "@media(min-height:760px){.or-num{height:42px;font-size:1.25rem}}.or-num.inf{font-size:1.35rem}.or-num.or-aiuto-b{font-size:.95rem;background:transparent;box-shadow:inset 0 0 0 1.5px #ebe7da}",
      ".or-scr .or-input,.or-scr .or-btn{height:44px;min-height:44px}",
      ".or-btn.or-invia{flex:0 0 auto;min-width:92px;padding:0 14px}",
      ".or-btn.or-invia.manca{width:104px;min-width:0;padding:0 8px;font-size:.74rem;line-height:1.1;opacity:.45}",
      ".or-aiuto{position:absolute;left:10px;right:10px;bottom:calc(var(--or-barra,110px) + 6px);z-index:8;display:flex;flex-direction:column;gap:5px;padding:12px 14px;border-radius:16px;background:#171036;color:#e6e9ff;font-size:.8rem;font-weight:700;line-height:1.35;box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 0 0 2px rgba(255,255,255,.2)}.or-aiuto b{color:#fff;font-size:.9rem}",
      ".or-toast{position:absolute;left:50%;bottom:calc(118px + env(safe-area-inset-bottom));transform:translateX(-50%);max-width:88%;text-align:center;background:#1f1f1f;color:#fff;border-radius:999px;padding:8px 14px;font-weight:800;font-size:.82rem;opacity:0;pointer-events:none;transition:opacity .25s;z-index:5}.or-toast.su{opacity:1}",
      ".or-studio .st-barra{gap:6px;padding:10px 10px calc(10px + env(safe-area-inset-bottom));border-radius:18px 18px 0 0;background:linear-gradient(rgba(7,4,26,.88),rgba(7,4,26,.96) 40%);box-shadow:0 -4px 14px rgba(30,20,60,.18)}",   // (scura per tutta la partita: niente scritte chiare su fondo chiaro, p18)
      ".or-studio.st-con-targa .st-barra{padding-bottom:calc(64px + env(safe-area-inset-bottom))}",   // chi guarda: il posto della targhetta
      ".or-studio .or-btn{background:#fff;color:#1f1f1f}.or-studio .or-btn.chiaro{background:rgba(255,255,255,.18);color:#fff}",
      ".or-studio .or-stato{color:#e6e9ff}",
      ".or-studio .or-num{background:rgba(255,255,255,.18);color:#fff}.or-studio .or-num.on{background:#fff;color:#1f1f1f}",
      ".or-studio .or-scr-msg .tx{color:#e6e9ff}.or-studio .or-scr-msg.err .tx{color:#ffa8a8}.or-studio .or-scr-msg.dub .tx,.or-studio .or-scr-msg.manca .tx{color:#ffe066}",
      ".or-studio .or-num.or-aiuto-b{background:transparent;color:#e6e9ff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.3)}",
      ".or-studio .or-btn.or-invia.conferma{background:#fcc419;color:#1f1f1f}",
      ".or-studio .or-toast{bottom:calc(var(--or-barra,110px) + 8px)}",
      ".or-sotto .or-faccine{flex:none}",
      // il capo che scrive l'indizio (revisione del 22 ott 2026): la tastiera si prende mezzo schermo, e il tabellone prende il
      // posto della chat, delle faccine delle squadre, della scritta «Tocca a te» e di «pensava a» (la clessidra resta)
      ".or-scrive .or-chat,.or-scrive .or-facce,.or-scrive .or-ind-stato,.or-scrive .or-pens{display:none}.or-scrive .or-ind{min-height:0}",
      // (22 ott 2026) il capo che dà l'indizio ha la barra coi numeri su due file: «👑 Tocca a te» resta ma senza spazio vuoto
      // attorno, così le caselle restano alte almeno 44 px anche a 360x640
      ".or-capo-ind .or-ind{min-height:0}",
      // ⌨️ il capo che scrive l'indizio (28 nov 2026, il proprietario dal Samsung S25 con la tastiera aperta: il tabellone era una
      // striscia di 40 px con le parole una sopra l'altra; «togli le squadre, fai rimanere solamente le parole»). Mentre scrive
      // restano SOLO il tabellone e la riga dell'indizio: via squadre e punteggi, «👑 Sei il capo dei…» e il ‹ (tornano appena il
      // campo perde il cursore: mandato l'indizio o chiusa la tastiera). La clessidra, se c'è, resta. Le caselle mai sotto 25 px:
      // se proprio non c'è posto il tabellone scorre, ma le parole non si schiacciano mai una sull'altra
      ".or-studio.or-scrive .st-sch-in{padding-top:calc(8px + env(safe-area-inset-top))!important}",
      ".or-scrive .or-ruolo,.or-scrive .or-pannelli,.or-studio.or-scrive .st-esci{display:none}",
      ".or-studio.or-scrive .or-tab{grid-template-rows:repeat(5,minmax(25px,1fr));gap:3px 4px;padding:3px 4px;overflow-y:auto;overscroll-behavior:contain}",
      ".or-studio.or-scrive .or-tab.venti{grid-template-rows:repeat(4,minmax(25px,1fr))}",
      ".or-studio.or-scrive .st-barra{padding-top:8px;padding-bottom:calc(8px + env(safe-area-inset-bottom))}",
      // 🔢 la casella del numero accanto al campo e il pannellino che si apre sopra (0-9, ∞, ?)
      ".or-scr{position:relative}",
      ".or-numbox{flex:0 0 auto;width:56px;height:44px;border:0;border-radius:14px;padding:0;display:flex;align-items:center;justify-content:center;gap:3px;font:inherit;cursor:pointer;touch-action:manipulation;background:#ebe7da;color:#1f1f1f}",
      ".or-numbox-n{font-size:1.35rem;font-weight:900;line-height:1}.or-numbox.inf .or-numbox-n{font-size:1.5rem}.or-numbox i{font-style:normal;font-size:.9rem;line-height:1;opacity:.8;transition:transform .15s}.or-numbox.aperto i{transform:rotate(180deg)}",
      ".or-numpop{position:absolute;left:0;right:0;bottom:calc(100% + 8px);z-index:9;display:none;flex-direction:column;gap:7px;padding:10px;border-radius:16px;background:#171036;box-shadow:0 12px 30px rgba(0,0,0,.55),inset 0 0 0 1.5px rgba(255,255,255,.22)}.or-numpop.su{display:flex}",
      ".or-numpop-t{text-align:center;font-size:.78rem;font-weight:800;color:#e6e9ff}",
      ".or-numpop .or-numeri{gap:6px}.or-numpop .or-num{height:42px}",
      // ---- a fine partita (21 ott 2026): il tabellone svelato sta TUTTO sopra la barra (p4): le righe si abbassano quanto serve,
      // la chat sui telefoni bassi lascia il posto ----
      "@media(max-height:760px){.or-fine-v .or-chat{display:none}.or-fine-v .or-facce{display:none}.or-fine-v .or-ind{min-height:0}.or-fine-v .or-fine-tit{font-size:.86rem;line-height:1.15}}",   // (sui telefoni bassi, a fine partita, anche le faccine delle squadre lasciano il posto: nella Sala le caselle da 26 a 33 px)
      ".or-studio .or-stato.or-fine-stato{color:#fff;font-size:.9rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".or-chips{display:flex;gap:6px;min-width:0}",
      ".or-chip{flex:1 1 auto;min-width:0;min-height:34px;border:0;border-radius:999px;padding:3px 8px;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-weight:900;font-size:.78rem;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;touch-action:manipulation}",
      ".or-chip.mio{background:rgba(252,196,25,.22);box-shadow:inset 0 0 0 1.5px rgba(252,196,25,.7);color:#ffe066}.or-chip.on{background:#fff;color:#1f1f1f;box-shadow:none}.or-chip-foto{flex:0 0 auto}",
      ".or-fine-v .or-sotto .or-faccine .sl-fa{height:30px;font-size:1.2rem}",
      ".or-fine-v .or-riv-modo .or-rm{min-height:30px}",
      ".or-studio .st-barra .fine-tasti .btn{min-height:46px;padding-top:6px;padding-bottom:6px}",
      // 📢 la scritta grande di una mossa (o dell'indizio appena dato): sopra l'indizio, tra le squadre e il tabellone, per un
      // secondo e mezzo, con la faccia di chi conta. Non prende i tocchi (si muovono solo opacità e transform)
      ".or-cart{position:absolute;left:50%;top:var(--or-cart-y,30%);z-index:9;display:flex;align-items:center;gap:10px;width:max-content;max-width:calc(100% - 24px);box-sizing:border-box;padding:10px 18px 11px;border-radius:18px;background:#171036;color:#fff;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.4),inset 0 0 0 3px var(--c,#fff);opacity:0;transform:translate(-50%,-50%) scale(.9);pointer-events:none;transition:opacity .2s,transform .25s cubic-bezier(.3,1.5,.5,1)}",
      ".or-cart.su{opacity:1;transform:translate(-50%,-50%)}",
      ".or-cart.con-f{padding-left:10px;text-align:left}",
      ".or-cart-f{display:none;flex:none;width:46px;height:46px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.14);box-shadow:0 0 0 2.5px var(--c,#fff)}.or-cart.con-f .or-cart-f{display:block}.or-cart-f img{width:100%;height:100%;display:block}",
      ".or-cart-tx{min-width:0;display:flex;flex-direction:column}",
      ".or-cart b{display:block;order:1;font-size:1.25rem;font-weight:900;line-height:1.15;overflow-wrap:break-word}.or-cart small{display:block;order:2;margin-top:3px;font-size:.86rem;font-weight:800;opacity:.85}",
      // (l'indizio appena dato: la fascia grande, sopra «👑 Luca · capo dei Rossi»)
      ".or-cart.ind{padding:9px 14px 10px 10px;background:#fffdf8;color:#1f1f1f;box-shadow:0 10px 30px rgba(0,0,0,.35),inset 0 0 0 2px var(--c,#1f1f1f)}",
      ".or-cart.ind small{order:0;margin:0 0 4px;color:#6b6658;opacity:1}.or-cart.ind .or-fascia .or-fascia-w{font-size:1.7rem}.or-cart.ind .or-fascia.media .or-fascia-w{font-size:1.4rem}.or-cart.ind .or-fascia.lunga .or-fascia-w{font-size:1.15rem}.or-cart.ind .or-fascia.lunghissima .or-fascia-w{font-size:.98rem}",
      ".or-cart.ind .or-fascia.lunga .or-fascia-w,.or-cart.ind .or-fascia.lunghissima .or-fascia-w{white-space:normal;overflow-wrap:anywhere;text-overflow:clip;line-height:1.1}",   // (i nomi lunghi nella scritta grande vanno a capo tra una parola e l'altra: mai tagliati)
      ".or-cart.ind .or-fascia .n{font-size:1.3rem}",
      // 💭 a fine turno, al posto dell'indizio (non copre le parole né i punteggi): le parole a cui pensava il capo
      ".or-pens{position:absolute;left:0;right:0;top:0;min-height:100%;box-sizing:border-box;z-index:6;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;padding:4px 10px;border-radius:14px;background:#fff;color:#1f1f1f;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.18),inset 0 -3px var(--c,#1f1f1f);opacity:0;transform:scale(.97);pointer-events:none;transition:opacity .25s,transform .25s}",
      ".or-pens.su{opacity:1;transform:none}.or-ind-zona:has(>.or-pens.su)>.or-ind{opacity:0}",   // (la faccia di sotto spuntava sopra e sotto la riga)
      ".or-pens-tit{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 5px;font-size:.84rem;line-height:1.2}.or-pens-tit .or-f{width:22px;height:22px;box-shadow:none}",
      ".or-pens-c{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:999px;font-weight:900;font-size:.82rem;background:var(--c,#1f1f1f);color:#fff}.or-pens-c .or-sg{width:.7em;height:.7em}",
      ".or-pens-c.s0{background:" + F0 + "}.or-pens-c.s1{background:" + F1 + "}.or-pens-c.s2{background:" + F2 + "}.or-pens-c.segreta{background:#ebe7da;color:#6b6658}",
      ".or-pens-bat{font-weight:900;font-size:.76rem;color:#6b6658}",
      // ---- nello studio: i banconi delle squadre, in basso, con tutti i giocatori dietro ----
      ".or-banchi{left:0;top:0;width:0;height:0}",
      ".or-banco{position:absolute;display:flex;flex-direction:column}",
      ".or-banco-gente{flex:1 1 auto;min-height:0;display:flex;justify-content:center;align-items:flex-end;gap:3%;padding:0 4%}",
      ".or-persona{position:relative;flex:0 1 auto;min-width:0;max-width:31%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}",
      ".or-persona.evviva img{animation:orSalta .5s ease-in-out 3}@keyframes orSalta{50%{transform:translateY(-9%)}}",   // chi esulta fa due saltelli (solo transform)
      ".st-vista .st-terzo{bottom:calc(var(--or-barra, 98px) + 8px + env(safe-area-inset-bottom))}",   // la scritta di chi è (presentazione) sopra i tasti, non sotto
      ".or-persona img{height:84%;width:auto;max-width:100%;object-fit:contain;display:block}",
      ".or-persona span{font-size:.8em;font-weight:900;color:#fff;margin-top:-.2em;text-shadow:0 .1em .2em rgba(0,0,0,.6);white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}",
      ".or-persona.via{opacity:.3}",
      ".or-banco-fronte{flex:0 0 38%;position:relative;border-radius:.7em .7em .35em .35em;background:linear-gradient(#36268a,#1b1152 55%,#0d0730);border-top:.45em solid #d8d2ff;display:flex;align-items:center;justify-content:center;box-shadow:0 .4em 1em rgba(0,0,0,.45)}",
      ".or-banco-fronte:after{content:'';position:absolute;left:5%;right:5%;bottom:.35em;height:.4em;border-radius:.3em;background:var(--c);box-shadow:0 0 .9em var(--c)}",
      ".or-banco-fronte span{font-weight:900;color:#fff;font-size:2em;letter-spacing:.08em;text-shadow:0 .08em 0 rgba(0,0,0,.45)}",
      // la vignetta: la parola che dice chi la gira (suspense lunga), il Bot che sta per vincere, il capo che esplode a fine partita
      ".or-vignetta{position:absolute;z-index:8;transform:translate(-50%,-110%) scale(.3);transform-origin:50% 100%;opacity:0;pointer-events:none;background:#fff;color:#1f1f1f;border-radius:1em;padding:.35em .75em;font-weight:900;white-space:nowrap;box-shadow:0 .3em 1em rgba(0,0,0,.4),0 0 0 .15em var(--c,#1f1f1f);transition:transform .35s cubic-bezier(.3,1.5,.5,1),opacity .2s}",
      ".or-vignetta.su{opacity:1;transform:translate(-50%,-110%) scale(1)}",
      ".or-vignetta:after{content:'';position:absolute;left:50%;bottom:-.55em;margin-left:-.55em;border:.55em solid transparent;border-bottom:0;border-top-color:#fff}",
      ".or-vignetta .n{display:inline-block;margin-left:.35em;border-radius:.4em;background:#1f1f1f;color:#fff;padding:0 .35em}",
      // ---- saletta (nello stile scuro dell'app): una riga per squadra (a 360x640 l'host le vede tutte senza scorrere, p17) ----
      ".or-squadre{display:flex;flex-direction:column;gap:4px;margin:2px 0}",
      ".or-sq{display:flex;align-items:center;gap:6px;min-height:28px;box-sizing:border-box;border-radius:12px;padding:3px 5px 3px 9px;background:rgba(255,255,255,.06);box-shadow:inset 4px 0 var(--c)}",
      ".or-sq.mia{background:rgba(255,255,255,.12)}",
      ".or-sq-nome{flex:none;display:flex;align-items:center;gap:4px;font-weight:900;font-size:.86rem;color:#fff}.or-sq-nome .or-sg{color:var(--c)}",
      ".or-sq.s1 .or-sq-nome .or-sg{color:#4dabf7}.or-sq.s0 .or-sq-nome .or-sg{color:#ff6b6b}.or-sq.s2 .or-sq-nome .or-sg{color:#69db7c}",   // (più chiari sul fondo scuro)
      ".or-sq-membri{flex:1 1 auto;min-width:0;font-size:.78rem;font-weight:700;line-height:1.3;color:rgba(255,255,255,.75)}",
      ".or-membro{color:#fff;font-weight:800}.or-membro.tu{text-decoration:underline;text-decoration-color:var(--c);text-decoration-thickness:2px;text-underline-offset:3px}",
      ".or-vuota{font-size:.8rem;opacity:.7}",
      ".or-sq-b{flex:none;min-height:26px;border:0;border-radius:999px;padding:2px 9px;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:.72rem;font-weight:900;white-space:nowrap;cursor:pointer;touch-action:manipulation}",
      ".or-sq-tasti{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}",
      // (20 nov 2026) le faccine piccole delle squadre
      ".or-squadre .or-f{width:22px;height:22px;flex:none}.or-squadre .or-f.capo{box-shadow:0 0 0 2px #ffd43b}",
      // i campi delle squadre affiancati
      ".or-campi-riga{display:flex;gap:6px;align-items:stretch}",
      ".or-campo{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:4px;border-radius:14px;padding:6px 6px 6px;background:rgba(255,255,255,.06);box-shadow:inset 0 3px 0 var(--c),inset 0 0 0 1px rgba(255,255,255,.1)}",
      ".or-campo.mia{background:color-mix(in srgb,var(--c) 26%,rgba(13,16,32,.7));box-shadow:inset 0 0 0 2px var(--c)}",
      ".or-campo-testa{display:flex;align-items:center;gap:4px;font-size:.88rem;color:#fff}.or-campo-testa b{flex:1;min-width:0}.or-campo-testa .or-sg{width:.8em;height:.8em}",
      ".or-campo.s0 .or-campo-testa .or-sg{color:#ff6b6b}.or-campo.s1 .or-campo-testa .or-sg{color:#74c0fc}.or-campo.s2 .or-campo-testa .or-sg{color:#69db7c}",
      ".or-campo-num{font-size:.72rem;font-weight:900;color:rgba(255,255,255,.6)}.or-campo-tu{font-size:.6rem;font-weight:900;letter-spacing:.06em;background:var(--c);color:#fff;border-radius:999px;padding:1px 6px}",
      ".or-campi.n3 .or-campo-capo small{display:none}.or-campi.n3 .or-campo-capo .or-f{box-shadow:0 0 0 2px #ffd43b}.or-campi.n3 .or-campo-tu{font-size:0;padding:1px 4px}.or-campi.n3 .or-campo-tu:after{content:'✓';font-size:.7rem}.or-campi.n3 .or-campo-testa{font-size:.82rem}",
      ".or-campo-capo{display:flex;align-items:center;gap:5px;min-width:0;padding:3px 5px;border-radius:10px;background:rgba(255,212,59,.12)}.or-campo-capo small{margin-left:auto;font-size:.56rem;font-weight:900;color:#ffd43b;white-space:nowrap}",
      ".or-campo-altri{display:flex;flex-direction:column;gap:3px;flex:1}",
      ".or-campo-p{display:flex;align-items:center;gap:5px;min-width:0;padding:0 5px}",
      ".or-campo-n{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.8rem;font-weight:800;color:#fff}.or-campo-p.tu .or-campo-n{text-decoration:underline;text-decoration-color:var(--c);text-decoration-thickness:2px;text-underline-offset:3px}",
      ".or-campo-vuoto{font-size:.72rem;font-weight:700;color:rgba(255,255,255,.55);padding:2px 5px}",
      ".or-campo-b{border:0;border-radius:10px;min-height:32px;padding:3px 6px;font:inherit;font-size:.76rem;font-weight:900;line-height:1.1;color:#fff;background:var(--c);box-shadow:inset 0 1px 0 rgba(255,255,255,.3);cursor:pointer;touch-action:manipulation}",
      ".or-campo-b.capo{background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}",
      ".or-campi.fitto .or-campo{gap:2px;padding:4px 5px}.or-campi.fitto .or-campo-altri{gap:1px}.or-campi.fitto .or-campo-capo{padding:1px 5px}.or-campi.fitto .or-campo-b,.or-campi.fitto .or-campo-qui{min-height:28px}",   // ↕️ (stringiNomi)
      ".or-campi.fitto2 .or-campo-p .or-f,.or-campi.fitto2 .or-campo-capo .or-f{width:18px;height:18px;flex-basis:18px}.or-campi.fitto2 .or-campo-b,.or-campi.fitto2 .or-campo-qui{min-height:26px}",
      ".or-campo-qui{min-height:32px;display:flex;align-items:center;justify-content:center;font-size:.76rem;font-weight:900;color:#ffd43b}",
      // ---- le tue parole nelle impostazioni: una alla volta, ognuna con la sua ✕ ----
      ".or-aggiungi{display:flex;gap:6px;align-items:center}.or-aggiungi .link-campo{flex:1;min-width:0;margin:0}",
      ".or-esito{min-height:1.2em;margin:4px 0 0}",
      ".or-conta{font-size:.8rem;font-weight:800;opacity:.8;margin:6px 0 4px}",
      ".or-lista{display:flex;flex-wrap:wrap;gap:6px}",
      ".or-parola{display:inline-flex;align-items:center;gap:4px;padding:4px 4px 4px 10px;border-radius:999px;background:rgba(255,255,255,.12);font-weight:800;font-size:.85rem}",
      ".or-x{width:24px;height:24px;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;font:inherit;font-size:.75rem;font-weight:900;cursor:pointer;touch-action:manipulation}",
      ".or-lista-tasti{display:flex;gap:6px;margin-top:8px}",
      ".or-copia{display:block;width:100%;box-sizing:border-box;margin:8px 0 0;font-size:.85rem;resize:none}",
      // ---- 🤔 «Cosa intendevi?»: il capo segna le parole che intendeva (bordo arancio e 🤔 sulla casella, a destra: a sinistra c'è il segno) ----
      ".or-carta.pensata{outline:3px solid #f59f00;outline-offset:-3px;z-index:1}.or-carta.pensata:after{content:'🤔';position:absolute;top:2px;right:3px;font-size:11px;line-height:1;z-index:2}",
      ".or-tab.basse .or-carta.pensata:after{top:-5px;right:-4px;font-size:10px}",   // (caselle basse, es. con la tastiera aperta: il 🤔 sull'angolo, fuori dalla parola)
      // a fine partita: un indizio alla volta, sopra il tabellone (si muovono solo opacità e transform)
      ".or-riv{position:absolute;left:8px;right:8px;top:calc(46px + env(safe-area-inset-top));bottom:var(--or-barra,110px);z-index:7;display:flex;flex-direction:column;gap:8px;padding:10px 10px 12px;border-radius:18px;background:#f7f5ef;color:#1f1f1f;box-shadow:0 10px 30px rgba(0,0,0,.45);opacity:0;visibility:hidden;transform:translateY(12px) scale(.97);pointer-events:none;transition:opacity .25s,transform .25s,visibility 0s .25s;overflow:hidden}",
      ".or-riv.su{opacity:1;visibility:visible;transform:none;pointer-events:auto;transition:opacity .25s,transform .25s}",
      ".or-riv-testa{display:flex;align-items:center;gap:6px;flex:none}",
      ".or-riv-fr{width:40px;height:40px;flex:none;border:0;border-radius:50%;background:#1f1f1f;color:#fff;font:inherit;font-size:1.5rem;font-weight:900;line-height:1;cursor:pointer;touch-action:manipulation}.or-riv-fr:disabled{opacity:.18}",
      ".or-riv-tit{flex:1;min-width:0;text-align:center;display:flex;flex-direction:column;line-height:1.15}.or-riv-tit b{font-size:1.05rem;font-weight:900}.or-riv-num{font-size:.72rem;font-weight:800;color:#8a8576}",
      ".or-riv-x{width:32px;height:32px;flex:none;border:0;border-radius:50%;background:#ebe7da;color:#1f1f1f;font:inherit;font-weight:900;cursor:pointer}",
      // (il corpo scorre dentro di sé se è lungo, es. un indizio ∞ con tante parole: c23; se è corto sta in mezzo)
      ".or-riv-corpo{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:7px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}",
      ".or-riv-corpo>:first-child{margin-top:auto}.or-riv-corpo>:last-child{margin-bottom:auto}",
      ".or-riv-ind{flex:none;display:flex;align-items:center;justify-content:center;gap:8px;padding:8px;border-radius:14px;background:#fff;box-shadow:inset 0 -4px var(--c)}.or-riv-ind b{font-size:1.45rem;font-weight:900;color:var(--c);letter-spacing:.02em;overflow-wrap:anywhere}",
      ".or-riv-ind .n{border-radius:8px;background:#1f1f1f;color:#fff;font-weight:900;padding:1px 8px}",
      ".or-riv-et{font-size:.78rem;font-weight:900;color:#6b6658;margin-top:2px}",
      ".or-riv-w{display:flex;flex-wrap:wrap;gap:5px}",
      ".or-riv-c{padding:5px 10px;border-radius:999px;font-weight:900;font-size:.86rem;background:#fff;box-shadow:0 0 0 1.5px #e4e0d4}",
      ".or-riv-c.si{background:#d3f9d8;box-shadow:0 0 0 2px #2f9e44;color:#1b5e20}.or-riv-c.manca{background:transparent;box-shadow:none;border:1.5px dashed #a39c88;color:#8a8576}",
      ".or-riv-c.t.c0{background:#ffe3e3;color:#c92a2a}.or-riv-c.t.c1{background:#e7f5ff;color:#1864ab}.or-riv-c.t.c2{background:#ebfbee;color:#2b8a3e}.or-riv-c.t.cn{background:#f1efe8;color:#6b6658}.or-riv-c.t.cx{background:#1f1f1f;color:#fff}",
      ".or-riv-c.t.si{background:#d3f9d8;color:#1b5e20;box-shadow:0 0 0 2px #2f9e44}",
      ".or-riv-vuoto{font-size:.85rem;font-weight:700;color:#8a8576}",
      ".or-riv-esito{margin-top:8px;text-align:center;font-weight:900;font-size:1rem}",
      ".or-riv-leg{text-align:center;font-size:.7rem;font-weight:700;color:#8a8576}",
      ".or-riv-premio{flex:none;border-radius:14px;padding:8px 10px;background:#1f1f1f;color:#fff;font-weight:900;font-size:.8rem;line-height:1.3;text-align:center}",
      // 🎭 la scheda dei titoli (stessa scheda di «Cosa intendevi?»)
      ".or-tit-lista{gap:6px}.or-tit{display:flex;align-items:center;gap:9px;padding:7px 10px;border-radius:14px;background:#fff;box-shadow:inset 4px 0 var(--c,#888)}",
      ".or-tit.mio{background:#fff3bf;box-shadow:inset 4px 0 var(--c,#888),0 0 0 2px #fcc419}",
      ".or-tit .or-f{width:34px;height:34px;box-shadow:none}.or-tit-tx{min-width:0;display:flex;flex-direction:column;line-height:1.2}",
      ".or-tit-tx b{font-size:.95rem;font-weight:900}.or-tit-nome{font-size:.8rem;font-weight:900;color:#6b6658}.or-tit-tx small{font-size:.74rem;font-weight:700;color:#8a8576}",
      // 🏆 la serata a squadre e 🤖 contro il Bot (saletta), la scelta della rivincita (fine partita)
      ".or-serie{text-align:center;font-weight:900;font-size:.92rem;padding:5px 10px;border-radius:12px;background:rgba(255,255,255,.1)}",
      ".or-vsbot{align-self:stretch}",
      ".or-riv-modo{display:flex;gap:5px;align-items:center}.or-rm-et{flex:none;font-size:.72rem;font-weight:800;color:#e6e9ff;opacity:.85}",
      ".or-rm{flex:1;min-width:0;min-height:32px;border:0;border-radius:10px;padding:2px 4px;font:inherit;font-weight:800;font-size:.72rem;line-height:1.1;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;touch-action:manipulation}.or-rm.on{background:#fff;color:#1f1f1f}",
      "@media(max-height:700px){.or-riv{gap:5px;padding:8px 8px 9px}.or-riv-fr{width:36px;height:36px}.or-riv-ind{padding:5px}.or-riv-ind b{font-size:1.25rem}.or-riv-c{padding:4px 9px;font-size:.8rem}}",
      // ==== 🌙 NOTTE VIVACE (29 ott 2026, proposta «tavolo notte, carte crema» approvata dal proprietario): tavolo blu notte,
      // carte color crema con la parola scura; le girate tengono colori e disegni delle squadre (▲ righe Rossi, ● puntini Blu,
      // ■ quadretti Verdi), la nera il teschio. Solo colori, ombre e sfondi (nessuna misura cambia, niente filtri). Vale solo
      // dentro .or-studio (la partita): saletta e schermate dell'app non cambiano. Colori dell'app (--o-*) dove sono gli stessi ====
      ".or-studio{--on-carta:#f3ead6;--on-carta-2:#eadfc4;--on-carta-bordo:#d6c7a0;--on-inchiostro:#241c10;--on-testo:var(--o-testo,#f4f5fb);--on-sec:var(--o-tenue,#a6acc8);--on-filo:rgba(255,255,255,.12);--on-vetro:rgba(255,255,255,.07);--on-r:#ff6b6b;--on-b:#74c0fc;--on-v:#69db7c}",
      ".or-studio .or-sch{color:var(--on-testo)}",
      // le squadre in alto: vetro scuro; quella di turno (e quella che vince) si accende col suo colore e il suo disegno
      ".or-studio .or-pan{background:var(--on-vetro);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 0 0 1px var(--on-filo),0 8px 18px -8px rgba(0,0,0,.6)}",
      ".or-studio .or-pan.s0 .or-pan-testa{color:var(--on-r)}.or-studio .or-pan.s1 .or-pan-testa{color:var(--on-b)}.or-studio .or-pan.s2 .or-pan-testa{color:var(--on-v)}",
      ".or-studio .or-pan.turno .or-pan-testa,.or-studio .or-pan.vince .or-pan-testa{color:#fff}",
      ".or-studio .or-pan.turno,.or-studio .or-pan.vince{box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 0 0 1px rgba(255,255,255,.18),0 8px 20px -6px rgba(0,0,0,.65)}",
      ".or-studio .or-pan.fuori{opacity:.5}",
      ".or-studio .or-f{background:#2a3050;color:var(--on-sec);box-shadow:0 0 0 2px var(--on-carta)}.or-studio .or-f.tu{box-shadow:0 0 0 2px var(--n-lampone,#e0225a)}",
      ".or-studio .or-av{box-shadow:0 0 0 1.5px var(--c),0 0 0 3px var(--on-carta),0 2px 4px 1px rgba(0,0,0,.4)}.or-studio .or-av.piu{background:#2a3050;box-shadow:0 0 0 1.5px var(--on-carta)}",
      // l'indizio e le scritte sotto (la fine partita: «Vincono i Rossi» in bianco, il colore pieno sul blu notte non si legge)
      ".or-studio .or-ind-tent{color:var(--on-sec)}.or-studio .or-ind-tent.zero{color:var(--on-testo)}",
      ".or-studio .or-ind-stato{color:var(--on-testo)}.or-studio .or-ind-stato .or-f{box-shadow:0 0 0 2px var(--on-carta),0 0 0 3.5px var(--c)}",
      ".or-studio .or-fine-sotto{color:var(--on-sec)}",
      ".or-studio .or-cless{color:#ffb84d}.or-studio .or-cless.rosso{color:#ff6b6b}.or-studio .or-cless.tocca{background:rgba(255,184,77,.16)}.or-studio .or-cless.ferma{color:var(--on-sec)}.or-studio .or-cless.ferma.tocca{background:rgba(255,255,255,.1)}",
      ".or-studio .or-aperto{color:var(--on-sec);background:rgba(255,255,255,.09)}",
      // il tabellone: un vassoio di vetro scuro con un filo di luce sopra
      ".or-studio .or-tab{background:linear-gradient(180deg,rgba(255,255,255,.075),rgba(255,255,255,.035));box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.07),0 14px 30px -14px rgba(0,0,0,.7)}",
      // le carte crema: parola scura (14:1), un filo di spessore sotto, ombra morbida che le stacca dal tavolo
      ".or-studio .or-carta:not(.g):not(.chiave):not(.svelata){color:var(--on-inchiostro);text-shadow:0 1px 0 rgba(255,255,255,.55);background:linear-gradient(180deg,#faf3e1 0%,var(--on-carta) 58%,var(--on-carta-2) 100%);box-shadow:inset 0 -3px 0 var(--on-carta-bordo),0 0 0 1px rgba(0,0,0,.28),0 6px 10px -4px rgba(0,0,0,.6)}",
      // la mia (segnata da me): il bordo bianco con un alone; quella che sta per girarsi: l'anello giallo (vince sul bordo bianco)
      ".or-studio .or-carta.mia:not(.g):not(.chiave):not(.svelata){box-shadow:inset 0 -3px 0 var(--on-carta-bordo),0 0 0 2.5px #fff,0 0 14px 2px rgba(255,255,255,.35),0 6px 10px -4px rgba(0,0,0,.6)}",
      ".or-studio .or-tab .or-carta.sospesa:not(.g):not(.chiave):not(.svelata){box-shadow:inset 0 -3px 0 var(--on-carta-bordo),0 0 0 3px #ffd24a,0 0 16px 3px rgba(255,210,74,.55)}",
      // le girate: restano coi colori e i disegni delle squadre; sul tavolo scuro un alone del loro colore
      ".or-studio .or-carta.g{box-shadow:inset 0 2px 3px rgba(0,0,0,.25),inset 0 0 0 1px rgba(255,255,255,.12),0 0 14px -2px var(--sq,transparent)}",
      ".or-studio .or-carta.g.c0{--sq:rgba(239,69,69,.45)}.or-studio .or-carta.g.c1{--sq:rgba(42,139,228,.45)}.or-studio .or-carta.g.c2{--sq:rgba(56,176,81,.45)}",
      // la parola di nessuno girata: spenta e scura, non si confonde con quelle crema ancora da scoprire (5:1)
      ".or-studio .or-carta.g.cn{background:linear-gradient(180deg,#2a3050,#222844);color:#98a0c4;text-shadow:none;box-shadow:inset 0 2px 4px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.06)}",
      ".or-studio .or-tab.capo .or-carta.g.cn:not(.oro):after{color:#98a0c4}",
      // la parola d'oro girata (è «di nessuno»: va dopo la regola qui sopra): oro col riflesso e la stella, come prima
      ".or-studio .or-carta.g.oro{color:#5a3b00;text-shadow:0 1px 0 rgba(255,255,255,.55);background:linear-gradient(115deg,rgba(255,255,255,0) 32%,rgba(255,255,255,.5) 46%,rgba(255,255,255,0) 60%),linear-gradient(160deg,#ffe066,#f5a800);box-shadow:inset 0 0 0 1px rgba(150,95,0,.3),0 0 0 2px #fff3bf,0 0 14px -2px rgba(255,200,40,.55)}",
      // la nera girata: nera con l'anello rosso e il teschio
      ".or-studio .or-carta.g.cx{background:radial-gradient(110% 90% at 30% 15%,#2c2c3a,#08080d 70%);box-shadow:0 0 0 2.5px #ff4d6d,0 0 16px 2px rgba(255,77,109,.6)}",
      // la mappa del capo (e la fine partita): carte crema tinte col colore della squadra, il filo spesso sotto e il disegno;
      // la nera scura col bordo chiaro; l'oro (solo a fine partita) oro chiaro
      ".or-studio .or-carta.chiave.c0,.or-studio .or-carta.svelata.c0{color:#6e1010;background:repeating-linear-gradient(135deg,rgba(224,49,49,.2) 0,rgba(224,49,49,.2) 4px,rgba(224,49,49,0) 4px,rgba(224,49,49,0) 10px),linear-gradient(180deg,#fbd4c8,#f1a99a);box-shadow:inset 0 -5px 0 #e03131,0 0 0 1px rgba(0,0,0,.3),0 6px 10px -4px rgba(0,0,0,.6)}",
      ".or-studio .or-carta.chiave.c1,.or-studio .or-carta.svelata.c1{color:#0a3568;background:radial-gradient(circle,rgba(28,126,214,.24) 0,rgba(28,126,214,.24) 1.4px,rgba(28,126,214,0) 2px) 0 0/9px 9px,radial-gradient(circle,rgba(28,126,214,.24) 0,rgba(28,126,214,.24) 1.4px,rgba(28,126,214,0) 2px) 4.5px 4.5px/9px 9px,linear-gradient(180deg,#d3e4f7,#a4c5ea);box-shadow:inset 0 -5px 0 #1c7ed6,0 0 0 1px rgba(0,0,0,.3),0 6px 10px -4px rgba(0,0,0,.6)}",
      ".or-studio .or-carta.chiave.c2,.or-studio .or-carta.svelata.c2{color:#0f4a1f;background:linear-gradient(90deg,rgba(47,158,68,.17) 50%,rgba(47,158,68,0) 50%) 0 0/10px 10px,linear-gradient(rgba(47,158,68,.17) 50%,rgba(47,158,68,0) 50%) 0 0/10px 10px,linear-gradient(180deg,#d6efd2,#a6d6a4);box-shadow:inset 0 -5px 0 #2f9e44,0 0 0 1px rgba(0,0,0,.3),0 6px 10px -4px rgba(0,0,0,.6)}",
      ".or-studio .or-carta.chiave.cn,.or-studio .or-carta.svelata.cn{color:#5e5338;background:linear-gradient(180deg,#efe5cc,#e2d5b5);box-shadow:inset 0 -4px 0 #cbbb92,0 0 0 1px rgba(0,0,0,.28),0 6px 10px -4px rgba(0,0,0,.6)}",
      ".or-studio .or-carta.chiave.cx,.or-studio .or-carta.svelata.cx{color:#fff;text-shadow:0 1px 1px #000;background:repeating-linear-gradient(135deg,#2e2e3c 0,#2e2e3c 5px,#1a1a24 5px,#1a1a24 10px);box-shadow:inset 0 -4px 0 #000,0 0 0 2px rgba(255,255,255,.55),0 0 14px 1px rgba(255,77,109,.35)}",
      ".or-studio .or-carta.svelata.oro{color:#6a4700;background:linear-gradient(180deg,#fff3c4,#f9d86a);box-shadow:inset 0 -4px 0 #e8a000,0 0 0 1px rgba(0,0,0,.28),0 6px 10px -4px rgba(0,0,0,.6)}",
      // la chat: una striscia di vetro scuro; aperta, vetro pieno. Le parole girate in crema (com'è nella foto approvata),
      // la nera nera, l'oro oro
      ".or-studio .or-log{background:rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 0 0 1px var(--on-filo)}.or-studio .or-log:before{background:rgba(255,255,255,.28)}",
      ".or-studio .or-chat.aperta .or-log{background:var(--o-carta-piena,#151a2e);box-shadow:0 -10px 28px rgba(0,0,0,.6),inset 0 0 0 1px var(--on-filo)}",
      ".or-studio .or-l-txt{color:var(--on-sec)}.or-studio .or-l-ind{background:rgba(255,255,255,.14);color:#fff}",
      ".or-studio .or-l-w{background:var(--on-carta);color:var(--on-inchiostro)}.or-studio .or-l-w.cx{background:#08080d;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.4)}.or-studio .or-l-w.oro{background:linear-gradient(160deg,#ffe066,#f5a800);color:#5c3d00}",
      ".or-studio .or-l-esito,.or-studio .or-l-nasc,.or-studio .or-l.sis{color:var(--on-sec)}.or-studio .or-l-esito.ok{color:var(--on-v)}.or-studio .or-l.fine{color:var(--on-testo)}",
      // i nomi nella chat e «Cominciano i Rossi» col colore della squadra: sul blu notte le versioni chiare (5:1 e più)
      ".or-studio .or-l-nome.k0,.or-studio .or-l.via.k0{color:var(--on-r)}.or-studio .or-l-nome.k1,.or-studio .or-l.via.k1{color:var(--on-b)}.or-studio .or-l-nome.k2,.or-studio .or-l.via.k2{color:var(--on-v)}",
      // la barra dei tasti: vetro scuro; UN solo tasto lampone pieno (quello che serve adesso), gli altri vetro
      ".or-studio .st-barra{background:linear-gradient(rgba(13,16,32,.9),rgba(13,16,32,.98) 40%);box-shadow:0 -1px 0 rgba(255,255,255,.1),0 -10px 24px rgba(0,0,0,.35)}",
      ".or-studio .or-btn{background:rgba(255,255,255,.1);color:var(--on-testo);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 0 0 1px var(--on-filo)}.or-studio .or-btn.chiaro{background:rgba(255,255,255,.07);color:var(--on-testo)}",
      ".or-studio .or-btn.or-gira.pronto:not(:disabled),.or-studio .or-btn.or-invia:not(.manca),.or-studio .or-btn.or-invia.conferma{background:var(--o-tasto,#e0225a);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 16px -6px rgba(224,34,90,.7)}",
      ".or-studio .or-btn.or-passo.sicuri{background:var(--o-rosso,#d63c4a);color:#fff}",
      ".or-studio .or-stato{color:var(--on-sec)}",
      ".or-studio .or-input{background:rgba(255,255,255,.08);color:var(--on-testo);border:1.5px solid rgba(255,255,255,.2)}.or-studio .or-input::placeholder{color:rgba(166,172,200,.7)}",
      ".or-studio .or-numbox{background:var(--on-carta);color:var(--on-inchiostro);box-shadow:0 0 0 1px rgba(255,255,255,.2)}.or-studio .or-numbox.aperto{box-shadow:0 0 0 2.5px #fcc419}",
      ".or-studio .or-num{background:rgba(255,255,255,.1);color:var(--on-testo);box-shadow:inset 0 0 0 1px var(--on-filo)}.or-studio .or-num.on{background:var(--on-carta);color:var(--on-inchiostro);box-shadow:none}",
      ".or-studio .or-chip{background:rgba(255,255,255,.1)}.or-studio .or-chip.mio{background:rgba(252,196,25,.22)}.or-studio .or-chip.on{background:var(--on-carta);color:var(--on-inchiostro)}",
      ".or-studio .or-toast{background:var(--o-carta-piena,#151a2e);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 8px 22px rgba(0,0,0,.5)}",
      // le scritte che compaiono sul tavolo (l'indizio, la mossa, «pensava a») e il fumetto: vetro scuro pieno col bordo della squadra
      ".or-studio .or-cart{background:#161b32;box-shadow:0 12px 32px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.14),inset 0 0 0 3px var(--c,#fff)}",
      ".or-studio .or-cart.ind{background:#1a1f38;color:var(--on-testo);box-shadow:0 12px 32px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.14),inset 0 0 0 2px var(--c,#fff)}.or-studio .or-cart.ind small{color:var(--on-sec)}",
      ".or-studio .or-pens{background:#1a1f38;color:var(--on-testo);box-shadow:0 8px 22px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.14),inset 0 -3px var(--c,#fff)}.or-studio .or-pens-bat{color:var(--on-sec)}.or-studio .or-pens-c.segreta{background:rgba(255,255,255,.14);color:var(--on-testo)}",
      ".or-studio .or-vignetta{background:var(--on-carta);color:var(--on-inchiostro);box-shadow:0 .3em 1em rgba(0,0,0,.55),0 0 0 .15em var(--c,#fff)}.or-studio .or-vignetta:after{border-top-color:var(--on-carta)}.or-studio .or-vignetta .n{background:var(--on-inchiostro);color:var(--on-carta)}",
      // 🌙 le schede di fine partita «🤔 Cosa intendevi?» e «🎭 Titoli» (erano chiare): vetro pieno scuro; le parole restano carte crema o coi colori delle squadre
      ".or-studio .or-riv{background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,0)),var(--o-carta-piena,#151a2e);color:var(--on-testo);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),inset 0 1px 0 rgba(255,255,255,.08),0 18px 40px -12px rgba(0,0,0,.85)}",
      ".or-studio .or-riv-fr{background:rgba(255,255,255,.1);color:var(--on-testo);box-shadow:inset 0 0 0 1px var(--on-filo)}.or-studio .or-riv-x{background:rgba(255,255,255,.1);color:var(--on-testo)}",
      ".or-studio .or-riv-num,.or-studio .or-riv-et,.or-studio .or-riv-vuoto,.or-studio .or-riv-leg{color:var(--on-sec)}.or-studio .or-riv-esito{color:var(--on-testo)}",
      ".or-studio .or-riv-ind{background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px var(--on-filo),inset 0 -4px var(--c)}.or-studio .or-riv-ind b{color:var(--on-testo)}.or-studio .or-riv-ind .n{background:var(--on-carta);color:var(--on-inchiostro)}",
      ".or-studio .or-riv-c{background:var(--on-carta);color:var(--on-inchiostro);box-shadow:0 0 0 1.5px var(--on-carta-bordo)}",
      ".or-studio .or-riv-c.manca{background:transparent;color:var(--on-sec);border-color:rgba(255,255,255,.3)}",
      ".or-studio .or-riv-c.t.cx{background:#08080d;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.4)}",
      ".or-studio .or-riv-premio{background:rgba(255,194,71,.12);color:var(--on-testo);box-shadow:inset 0 0 0 1px rgba(255,194,71,.45)}",
      ".or-studio .or-tit{background:rgba(255,255,255,.06);box-shadow:inset 4px 0 var(--c,#888),inset 0 0 0 1px var(--on-filo)}",
      ".or-studio .or-tit.mio{background:var(--o-carta-viva,rgba(224,34,90,.16));box-shadow:inset 4px 0 var(--c,#888),0 0 0 2px var(--n-monete,#ffc247)}",
      ".or-studio .or-tit-nome,.or-studio .or-tit-tx small{color:var(--on-sec)}",
      // 🖥️ sul computer il tabellone largo (vedi PC_LARGO) e, dal ripasso del 16 dic 2026, l'indizio più grande (era piccolo sopra un tabellone enorme)
      (PC_LARGO || window.__pcLargo === true) ? "@media (hover:hover) and (pointer:fine) and (min-width:900px) and (min-aspect-ratio:5/4){#app:has(> .schermata.g-ordine .or-tab){max-width:var(--col-largo,1320px)}.or-ind>.or-fascia{padding:5px 8px 5px 16px;border-radius:16px}.or-ind>.or-fascia .or-fascia-w{font-size:2.3rem}.or-ind>.or-fascia.media .or-fascia-w{font-size:2rem}.or-ind>.or-fascia.lunga .or-fascia-w{font-size:1.7rem}.or-ind>.or-fascia.lunghissima .or-fascia-w{font-size:1.4rem}.or-ind>.or-fascia .or-sg{font-size:2rem}.or-ind>.or-fascia .n{font-size:1.6rem;min-width:40px;border-radius:12px}.or-ind .or-ind-tent{font-size:.92rem}.or-ind .or-ind-stato{font-size:1.35rem}}" : ""
    ].join("");
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "Parole in Codice", icona: "🕵️",
    descrizione: "Il capo dà un indizio (una parola, o un nome come SAN GENNARO), la squadra trova le sue parole sul tabellone. Occhio alla parola nera! A 2 o 3 squadre, o in pochi contro il Bot, ognuno dal suo telefono.",
    giocatoriMin: 2, giocatoriMax: MAX, difficolta: 2, etichettaGiocatori: "👥 2–12 giocatori",   // (in 2-3 si gioca contro il Bot)
    postiOnline: MAX,   // posti online (12)
    // chi arriva a partita cominciata entra subito nella squadra più piccola (mai in una già fuori) e gioca già da adesso: il
    // core gli scrive «🎉 Sei dentro! Giochi già da adesso» (fino al 22 ott diceva «dal prossimo turno», ma non era vero: c20)
    ritardatari: "subito",
    // "Prova da solo" la vede solo il proprietario (account IL PAPPONE): per vedere com'è il gioco anche senza amici
    modi: [ { modo: "prova", icona: "🧪", nome: "Prova da solo", sotto: "Solo per te: tu e un Bot contro due Bot", soloPer: "IL PAPPONE" } ], soloOnline: true,
    // se all'host si ricarica la pagina la partita riprende da lui; se sparisce del tutto, un amico la porta avanti (il core)
    riprende: true, riserva: true,
    regole: [
      "Si gioca a <b>2 o 3 squadre</b>. Sul tabellone ci sono 25 parole (o 20, se chi ospita sceglie così): alcune sono di una squadra, alcune di nessuno e una è la <b>parola nera</b>.",
      "Solo il <b>capo</b> di ogni squadra (👑) vede di chi è ogni parola. Nel suo turno dà un <b>indizio di una parola</b> (o un nome fino a 3 parole: SAN GENNARO, NEW YORK) e un numero: quante parole sue c'entrano (es. «Caldo, 2»). Mentre scrive può toccare le sue parole a cui pensa (le vede solo lui): il numero si mette da solo.",
      "La squadra ne discute: tocca una parola per <b>segnarla</b> (sulla casella compare la tua faccina; un altro tocco toglie il segno) e la giri col tasto <b>«👆 Gira»</b>, una alla volta. Si possono girare fino al numero dell'indizio <b>più una</b>. Se giri una parola di un'altra squadra o di nessuno, il turno passa; «✋ Basta così» (con un secondo tocco per sicurezza) lo passa quando volete.",
      "Chi gira la <b>parola nera</b> perde. A 3 squadre esce dalla partita e le altre due continuano, ma attenti: una parola di nessuno diventa la <b>nuova parola nera</b> (i capi la vedono sulla loro mappa). Vince la squadra che trova per prima tutte le sue parole.",
      "✍️ <b>L'indizio</b>: una parola, o un nome fino a 3 parole (SAN GENNARO, NEW YORK, L'AQUILA). Non vale una parola del tabellone né una sua forma: niente <b>MAREA</b> se c'è MARE, niente <b>GATTI</b> se c'è GATTO, niente <b>CAGNOLINO</b> se c'è CANE, niente <b>ASTRONAVE</b> se c'è NAVE (le parole composte che finiscono con una del tabellone). Se somiglia a una parola del tabellone ma è un'altra parola (<b>CANESTRO</b> con CANE, CASO con CASA) il gioco chiede «è un'altra parola?» e il capo conferma toccando di nuovo Invia. I numeri si scrivono in lettere (OTTO).",
      "🔢 <b>Il numero</b>: da 1 a 9, quante parole della squadra c'entrano. Il capo può dare anche «<b>0</b>» (nessuna parola della squadra c'entra: serve a tenerla lontana da una parola) o «<b>∞</b>»: con tutti e due i tentativi sono liberi.",
      "🤖 <b>In 2 o 3? Contro il Bot.</b> Siete tutti nella stessa squadra (uno fa il capo, gli altri indovinano) e dall'altra parte c'è un Bot: dopo ogni vostro turno scopre da solo una sua parola. Trovate tutte le vostre prima che lui finisca le sue!",
      "⏳ <b>Clessidre</b> (se chi ospita le accende): il capo ha 90 secondi o 2 minuti per l'indizio, la squadra 1 o 2 minuti per indovinare. Il primo indizio della partita ha il <b>tempo doppio</b>; negli ultimi 10 secondi la clessidra diventa rossa. Allo zero il turno passa. L'host può <b>fermare la clessidra</b> toccandola (⏸: la pizza, il citofono) e farla ripartire con un altro tocco. <b>Senza clessidre</b> non c'è fretta, ma la partita non resta mai ferma: se per 3 minuti non arriva l'indizio (o la squadra non finisce di indovinare), compare la clessidra dell'ultimo minuto.",
      "👑 <b>Se il capo esce</b> un attimo (WhatsApp, telefono bloccato…) la sua squadra lo aspetta; se dopo 3 minuti non è tornato, un compagno può prendere il suo posto (👑 Faccio io il capo). Se invece tocca «Esci» ed esce dalla partita, un compagno lo sostituisce subito; se poi torna, la mappa l'ha vista: guarda il resto della partita e gioca alla prossima.",
      "🎬 <b>Ritmo</b>: con «Show» la suspense lunga c'è sulle parole che contano (la prima di ogni indizio, l'ultimo tentativo, l'ultima parola che manca); con «⚡ Veloce» si scopre tutto in un attimo.",
      "⭐ <b>Parola d'oro</b> (se chi ospita la lascia accesa): tra le parole di nessuno una è d'oro, e non lo sa nessuno, nemmeno i capi. Chi la gira non perde il turno: la squadra continua a indovinare con lo stesso indizio, senza consumare un tentativo.",
      "🤔 <b>Cosa intendevi?</b> (se chi ospita lo lascia acceso): le parole che il capo tocca mentre scrive l'indizio restano segrete (se non le tocca, dopo l'indizio il gioco gliele chiede, o «Salta»). A fine turno si vede «💭 Paky pensava a…» con le parole già trovate (le altre restano segrete). A fine partita, col tasto «🤔 Cosa intendevi?», si rivedono gli indizi uno per uno («Paky pensava: ONDA, SALE · la squadra ha toccato: ONDA ✅, PESCE ❌») e la squadra che ha trovato più parole pensate vince il premio <b>🧠 Più in sintonia</b>.",
      "🎭 A fine partita ognuno ha il suo <b>titolo scherzoso</b> (non sono trofei): 💣 l'artificiere, 🎯 il cecchino, 🧠 il telepate, 🐌 il filosofo… e con <b>📸 Foto</b> mandate nel gruppo il tabellone svelato coi titoli. Contro il Bot, se vincete, fate tanti <b>punti</b> quante parole gli mancavano.",
      "📝 <b>Le parole vostre</b>: ognuno porta le parole del suo profilo (i nomi degli amici, i posti, le battute del gruppo) e finiscono sul tabellone insieme a quelle del mazzo: 5, 10, metà o tutte, lo sceglie chi ospita. Le parole del mazzo non si ripetono: prima escono tutte quelle che non avete ancora visto (il telefono di chi apre la partita se le ricorda per 30 giorni).",
      "🏆 Tra una partita e l'altra si tiene il conto della serata («Rossi 2 – 1 Blu»); alla rivincita chi ospita sceglie se cambiare capo, tenere gli stessi capi o rifare le squadre a caso."
    ],
    // la riga «📜 Si gioca così» che leggono gli amici nella Sala
    riassunto: function (imp) {
      imp = imp || {};
      var x = [imp.squadre === "bot" ? "🤖 contro il Bot" : +imp.squadre === 3 ? "3 squadre" : "2 squadre", (+imp.parole === 20 ? "20" : "25") + " parole"];
      if (mazzoDa(imp.mazzo) !== "classico") x.push("mazzo " + nomeMazzo(imp.mazzo));   // (un mazzo a tema che non c'è più: Classico, non si dice)
      if (ritmoDa(imp.ritmo) === "veloce") x.push("⚡ ritmo veloce");
      var tp = tempoDa(imp.tempo); if (tp) x.push("⏳ " + testoSec(tp) + " per l'indizio");
      var ti = tempoIndDa(imp.tempoInd); if (ti) x.push("⏳ " + testoSec(ti) + " per indovinare");
      if (imp.oro !== false) x.push("⭐ parola d'oro");
      if (imp.intendi !== false) x.push("🤔 Cosa intendevi?");
      var n = leggiGruppo(imp.gruppo).length;
      if (imp.usaMie !== false && (n || quanteDa(imp.quante) !== 5)) {   // (di partenza, senza parole dell'host, non lo dice: è la solita regola)
        var qv = quanteDa(imp.quante);   // (corta: «parole vostre: 10 per tabellone» nella saletta finiva coi puntini)
        x.push((qv === "meta" ? "📝 metà parole vostre" : qv === "tutte" ? "📝 tutte le parole vostre" : "📝 " + qv + " parole vostre") + (n ? " (" + n + " dell'host + quelle di chi entra)" : ""));
      }
      return x.join(" · ");
    },
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      stile();
      dove.sala = aiuti.sala ? 1 : 0;   // (nella Sala l'host che esce dalla partita riporta tutti nella Sala: niente «👑 Lascia la partita a…»)
      var prova = aiuti.modo === "prova";
      dove.squadre = 2; dove.parole = 25; dove.oro = true; dove.usaMie = true; dove.capoIo = true; dove.mazzo = "classico"; dove.tempo = 0; dove.intendi = true;
      dove.ritmo = "show"; dove.tempoInd = 0; dove.quante = 5;
      // in 2 o 3 si parte già «contro il Bot» (con gli amici della serata che si conoscono già)
      var quanti = aiuti.giocatori ? aiuti.giocatori.length : 0;
      if (!prova && quanti >= 2 && quanti < MIN) dove.squadre = "bot";
      // le scelte con bottoni .modo-chip: così l'host le ritrova in "⚙️ Regole" nella saletta
      function chips(titolo, valori, chiave, nota) {
        box.appendChild(el("div", { class: "etichetta", style: "margin-top:10px", text: titolo }));
        var g = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(" + (valori.length === 4 ? 4 : Math.min(3, valori.length)) + ",1fr)" });
        valori.forEach(function (v) {
          var b = el("button", { class: "modo-chip" + (dove[chiave] === v[0] ? " attiva" : ""), style: "justify-content:center", onclick: function () {
            dove[chiave] = v[0]; [].forEach.call(g.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
          } }, [ el("div", { class: "mt", text: v[1] }) ]);
          g.appendChild(b);
        });
        box.appendChild(g);
        if (nota) box.appendChild(el("p", { class: "modulo-nota", text: nota }));
      }
      if (prova) chips("Nella tua squadra il capo è…", [[true, "Io"], [false, "Bot"]], "capoIo", "I bot danno indizi a caso e indovinano un po' a naso: la prova serve a vedere come funziona il gioco.");
      else chips("Quante squadre", [[2, "2 squadre"], [3, "3 squadre (da 6)"], ["bot", "🤖 Contro il Bot (da 2)"]], "squadre", "Contro il Bot: tutti nella stessa squadra; dopo ogni vostro turno il Bot scopre da solo una sua parola.");
      chips("Quante parole sul tabellone", [[25, "25 (classico)"], [20, "20 (più grandi)"]], "parole", "Con 20 le caselle sono più grandi e la partita dura un po' meno.");
      chips("🃏 Il mazzo delle parole", MAZZI, "mazzo", "🌶️ Serata è per le serate tra adulti: maliziosa, ma senza volgarità.");
      chips("🎬 Ritmo", [["show", "🎬 Show"], ["veloce", "⚡ Veloce"]], "ritmo", "Show: la suspense lunga sulle parole che contano. Veloce: ogni parola si scopre in un attimo.");
      chips("⏳ Tempo per l'indizio", [[0, "Senza"], [90, "90 secondi"], [120, "2 minuti"]], "tempo", "Se il capo non dà l'indizio in tempo, il turno passa all'altra squadra. Il primo indizio della partita ha il tempo doppio.");
      chips("⏳ Tempo per indovinare", [[0, "Senza"], [60, "1 minuto"], [120, "2 minuti"]], "tempoInd", "Dopo l'indizio la squadra ha questo tempo per girare le parole (doppio al primo indizio), poi il turno passa.");
      chips("⭐ Parola d'oro", [[true, "Sì"], [false, "No"]], "oro", "Una parola di nessuno è d'oro, e non lo sa nessuno: chi la gira continua a indovinare con lo stesso indizio.");
      chips("🤔 Cosa intendevi?", [[true, "Sì"], [false, "No"]], "intendi", "Il capo segna di nascosto le parole a cui pensa (mentre scrive l'indizio, o subito dopo): a fine partita si scopre chi era più in sintonia.");
      // 📝 le TUE parole: restano salvate sul profilo. Si scrivono di fila ("Peppe, Ibiza, Kebab"), così gli amici se le passano;
      // dopo si vedono una alla volta, ognuna con la sua ✕
      var lista = leggiGruppo(window.SG && SG.listaProfilo ? SG.listaProfilo("ordine") : []);
      dove.gruppo = lista.slice();
      box.appendChild(el("div", { class: "etichetta", style: "margin-top:14px", text: "📝 Le tue parole" }));
      box.appendChild(el("p", { class: "modulo-nota", text: "Restano salvate sul tuo profilo. Scrivile di fila, separate da virgola e spazio (es. Peppe, Ibiza, Kebab): così le puoi copiare e passare agli amici." }));
      var input = el("input", { type: "text", class: "link-campo", maxlength: "2000", placeholder: "Peppe, Ibiza, Kebab", autocomplete: "parole",   // (come l'indizio: niente riempimento automatico)
        "data-lpignore": "true", "data-1p-ignore": "true", "data-bwignore": "true", "data-form-type": "other" });
      var esito = el("p", { class: "modulo-nota or-esito" });
      var elenco = el("div", { class: "or-lista" });
      var conta = el("div", { class: "or-conta" });
      // 📋 se il telefono non lascia copiare da solo, le parole compaiono qui sotto già selezionate (niente finestra del browser)
      var copiaCampo = el("textarea", { class: "link-campo or-copia", readonly: "readonly", rows: "3", style: "display:none" });
      var bCopia = el("button", { class: "btn btn-fantasma btn-piccolo", text: "📋 Copia tutte", onclick: function () {
        var tx = lista.map(function (w) { return w.charAt(0) + w.slice(1).toLowerCase(); }).join(", ");
        function fatto() { copiaCampo.style.display = "none"; bCopia.textContent = "✅ Copiate!"; setTimeout(function () { bCopia.textContent = "📋 Copia tutte"; }, 1600); }
        function aMano() {
          copiaCampo.value = tx; copiaCampo.style.display = "";
          esito.textContent = "Il telefono non le copia da solo: tieni premuto sul testo qui sotto e scegli «Copia».";
          try { copiaCampo.focus(); copiaCampo.select(); } catch (e) {}
        }
        try { navigator.clipboard.writeText(tx).then(fatto, aMano); } catch (e) { aMano(); }
      } });
      var bSvuota = el("button", { class: "btn btn-fantasma btn-piccolo", text: "🗑️ Cancella tutte", onclick: function () {
        if (!lista.length) return;
        function via() { lista = []; salva(); disegnaLista(); }
        if (window.SG && SG.conferma) SG.conferma("Cancellare tutte le tue " + lista.length + " parole?", "Si cancellano anche dal tuo profilo.", "🗑️ Cancella", via);
        else via();
      } });
      function salva() {
        if (window.SG && SG.salvaListaProfilo) SG.salvaListaProfilo("ordine", lista.slice());
        dove.gruppo = lista.slice();   // così anche "⚙️ Regole" in saletta se ne accorge
      }
      function disegnaLista() {
        while (elenco.firstChild) elenco.removeChild(elenco.firstChild);
        lista.forEach(function (w, i) {
          elenco.appendChild(el("span", { class: "or-parola" }, [ el("span", { text: w }),
            el("button", { class: "or-x", "aria-label": "Cancella " + w, text: "✕", onclick: function () { lista.splice(i, 1); salva(); disegnaLista(); } }) ]));
        });
        conta.textContent = lista.length ? (lista.length === 1 ? "1 parola" : lista.length + " parole") + " · insieme a quelle degli amici" : "Ancora nessuna parola.";
        bCopia.style.display = bSvuota.style.display = lista.length ? "" : "none";
      }
      function aggiungi() {
        var nuove = String(input.value || "").split(/[,;\n]+/), messe = 0, scartate = [];
        nuove.forEach(function (w) {
          if (!w.trim()) return;
          var p = pulisciParola(w);
          if (!p) { scartate.push(w.trim()); return; }
          if (lista.some(function (x) { return norm(x) === norm(p); })) return;   // c'è già
          if (lista.length >= MAX_LISTA) { scartate.push(w.trim()); return; }
          lista.push(p); messe++;
        });
        input.value = "";
        if (messe) { salva(); disegnaLista(); }
        esito.textContent = (messe ? "✅ Aggiunte: " + messe + ". " : "") + (scartate.length ? "Non valgono (max 12 lettere, niente numeri): " + scartate.slice(0, 5).join(", ") + (scartate.length > 5 ? "…" : "") : "");
      }
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); aggiungi(); } });
      box.appendChild(el("div", { class: "or-aggiungi" }, [ input, el("button", { class: "btn btn-primario btn-piccolo", text: "➕ Aggiungi", onclick: aggiungi }) ]));
      box.appendChild(esito);
      box.appendChild(conta);
      box.appendChild(elenco);
      box.appendChild(el("div", { class: "or-lista-tasti" }, [ bCopia, bSvuota ]));
      box.appendChild(copiaCampo);
      disegnaLista();
      chips("Le parole vostre nel tabellone", [[true, "Sì"], [false, "No"]], "usaMie", "Anche gli amici portano le parole del loro profilo quando entrano.");
      chips("📝 Quante parole vostre in un tabellone", [[5, "5"], [10, "10"], ["meta", "Metà"], ["tutte", "Tutte"]], "quante", "Le altre si prendono dal mazzo. Se le parole vostre sono poche, si usano tutte quelle che ci sono.");
    },
    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);   // entrato da un invito
      return host(t);
    }
  });
  window.__ORDINE = { erroreIndizio: erroreIndizio, leggiGruppo: leggiGruppo, radice: radice, mazzoDa: mazzoDa, sorelle: sorelle, MAZZI: MAZZI, MEMORIA: MEMORIA,
    titoloFine: titoloFine, testoPunti: testoPunti, fotoPartita: fotoPartita, pensavaBuffo: pensavaBuffo,
    controllaIndizio: controllaIndizio, pulisciIndizio: pulisciIndizio, numTx: numTx,
    aggiorna: function (ui, vm) { ui.vm = vm; aggiorna(ui, vm, ui.cb); } };   // (per le prove: una foto finta, es. un turno nuovo)
})();
