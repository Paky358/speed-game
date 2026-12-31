/* =========================================================
   LA RUOTA DELLA FORTUNA — come il quiz della TV.
   Si gira la ruota, si chiama una consonante (lo spicchio vale per ogni lettera trovata),
   si comprano le vocali, si risolve la frase. Bancarotta, Passa e Jolly come in TV.
   Vince chi accumula di più in tutte le manche.
   I round speciali del programma vero (si accendono e si spengono nelle regole, accesi di base):
   - "Prenota", la frase lampo in apertura di ogni manche: le lettere compaiono da sole, chi la sa prenota;
   - 3 spicchi "Express": niente più giri, 1.000 a consonante; un errore e l'Express finisce (perdi il turno, i soldi restano);
   - l'ultimo round veloce: la ruota gira una volta sola, una lettera a testa e 5 secondi per risolvere;
   - (SPENTE dall'8 dic 2026: FINALE e BUSTA) la finale per tutti, 3 tabelloni ognuno sul suo telefono, poi la busta di chi vince;
   - ❓ lo spicchio Mistero nelle ultime due manche normali (+5.000 o Bancarotta, lo decide l'host solo quando si apre).
   ✍️ Le frasi degli amici: quelle scritte nel ⚙️ (restano sul telefono dell'host) e quelle mandate da chi guarda
   (vanno solo all'host, mai nella foto). Online, a fine manche «⏩ Avanti» a maggioranza.
   Modi: contro i Bot (tu + i bot del gruppo fisso, SG.bot), sullo stesso telefono (da 2 a 4,
   tutti davanti allo stesso schermo), online (fino a 4, l'host può aggiungere bot).
   Online l'host tiene la partita e manda a tutti la foto (vm) con la frase COPERTA:
   la frase vera non viaggia mai finché non è risolta.
   Le frasi stanno in data/ruota-frasi.js (window.SG_RUOTA_FRASI).
   ========================================================= */
(function () {
  "use strict";

  var ID = "ruota";
  var MAX = 4;
  var COSTO_VOCALE = 300, MINIMO_RISOLVI = 1000;   // chi risolve prende almeno 1.000
  var BOT_SEL = 800, BOT_SCRIVE = 250;   // il Bot: quanto tiene accesa la lettera prima di chiamarla, quanto ci mette a scrivere una lettera
  var T_MOSSA = 15000, T_RISOLVI = 60000;          // online: tempo per decidere (poi perde il turno); per risolvere (8 dic 2026, il proprietario: «una quindicina» di secondi in più: era 45)
  // 🧩 il CruciRuota (manche): per risolvere si scrive tutto il cruciverba, quindi il tempo va con le caselle da riempire
  var CRUCI_T_BASE = 30000, CRUCI_T_CASELLA = 2500, CRUCI_T_MAX = 120000;
  var T_GIRO = 3400;
  var GIRO_MIN = 215, GIRO_MAX = 595;              // 🎡 quanto gira la ruota (gradi): la spinta più leggera e la più forte (1,7 giri)                               // quanto gira la ruota
  var SIGLA_CORTA = 2600;                          // quando si rigioca: niente presentazione lunga
  // ---- i round speciali ----
  var PREMIO_LAMPO = 1000;                         // la frase lampo (Prenota): premio fisso, nel totale della partita
  var LAMPO_PRIMA = 1600, LAMPO_PASSO = 1800;      // la prima lettera, poi una ogni 1,8 secondi
  var LAMPO_FINESTRA = 500;                        // online: dal primo "Prenoto!" arrivato si aspettano gli altri per mezzo secondo
  var LAMPO_RIFLESSI = 150;                        // nessuno è più veloce di così (un tempo più basso non vale)
  var T_LAMPO_RISOLVI = 35000, LAMPO_ULTIMA = 5000;   // tempo per scriverla (8 dic 2026: +15 s, era 20); uscite tutte le lettere, quanto si aspetta ancora
  var TRI_BONUS = 2000, CRUCI_PAROLA = 500;           // il Triplete (tutte e 3 alla stessa persona) e ogni parola del CruciRuota
  var LAMPO_PRIMA_TEMA = 3400, CRUCI_PASSO = 1100;  // i giochi a tema: un attimo in più per leggere cosa sono; il CruciRuota ha tante lettere
  // 🎪 (8 dic 2026, il proprietario: «più giochi veloci col pulsante tra le manche», come in TV) i giochi veloci a tema: frasi lampo
  // di una categoria sola. Prima della manche 1 la frase lampo; prima di ogni altra manche DUE giochi veloci: uno a tema (a turno,
  // in ordine sparso: GiraMondo o uno di questi) e poi la frase lampo, che decide chi comincia la manche
  var TEMI = {
    animali: { c: ["Animali"], ico: "🐾", tit: "IL REGNO DEGLI ANIMALI", nome: "Il Regno degli Animali!", sotto: "Una frase sugli animali. Chi la sa prenota", spiega: "Una frase sul mondo degli animali." },
    musica: { c: ["Canzoni italiane"], ico: "🎵", tit: "IL ROUND MUSICALE", nome: "Il round musicale!", sotto: "Il titolo di una canzone italiana. Chi la sa prenota", spiega: "Il titolo di una canzone italiana famosa." },
    feste: { c: ["Feste e tradizioni"], ico: "🎄", tit: "LA RUOTA DELLE FESTE", nome: "La Ruota delle feste!", sotto: "Feste e tradizioni. Chi la sa prenota", spiega: "Una festa, una tradizione, un momento da festeggiare." },
    libri: { c: ["Libri e romanzi"], ico: "📚", tit: "LA BIBLIOTECA", nome: "La biblioteca!", sotto: "Il titolo di un libro famoso. Chi la sa prenota", spiega: "Il titolo di un libro o di un romanzo famoso." }
  };
  var SCALETTA = ["mondo", "animali", "musica", "feste", "libri"];   // 🔔 (27 nov 2026, il proprietario) all'inizio SOLO la frase lampo. Il CruciRuota dall'8 dic 2026 è una manche vera (come in TV: vedi cruciManche), non più un gioco veloce. Il Triplete (3 di fila) e la Ruota del tempo non ci sono più: le frasi della Ruota del tempo sono una categoria delle manche («ANNO 79»)
  var EXPRESS_V = 1000;                            // l'Express: ogni consonante vale 1.000
  var BONUS_VELOCE = 1000;                         // il round veloce: lo spicchio + 1.000 a consonante
  var T_VEL_LETTERA = 12000, T_VEL_DECIDI = 5000, T_VEL_RISOLVI = 35000;   // (8 dic 2026: per scrivere la frase +15 s, era 20)
  var FIN_DATE = ["R", "S", "T", "L", "N", "E"], FIN_CONS = 3, FIN_VOC = 1;   // la finale: lettere regalate e da scegliere
  var T_FIN_BUSTA = 20000, T_FIN_LETTERE = 10000;
  var FIN_GRAZIA = 1500;   // online: la soluzione arriva un po' dopo, non la si perde per la rete
  // 🏆 la finale «delle meraviglie» (come quella di adesso in TV), ma PER TUTTI INSIEME (31 ott 2026, il proprietario):
  // dopo l'ultima manche giocano tutti, Bot compresi, ognuno sul suo telefono, 3 tabelloni con la stessa frase per tutti:
  // 1) «Le tue lettere»: R S T L N E + 3 consonanti e 1 vocale scelte in segreto (10 s), poi 30 s per risolvere;
  // 2) Testacoda: la prima e l'ultima lettera di ogni parola, 30 s; 3) Rubasecondi: si chiamano lettere a volontà
  // (una vocale sola), ogni lettera che non c'è toglie 3 secondi SOLO a chi l'ha chiamata, 40 s.
  // Ogni tabellone risolto vale 500 + 1.000 × (tempo che restava / tempo del tabellone), arrotondato a 50: va nel totale.
  // Solo online e contro i Bot (sullo stesso telefono si vedrebbe tutto). Le buste le sceglie poi chi vince la partita.
  var FIN_T = [30000, 30000, 40000], FIN_RUBA = 3000, FIN_TABELLONI = 3, FIN_BASE = 500, FIN_BONUS = 1000;
  var FIN_NOMI = ["Le tue lettere", "Testacoda", "Rubasecondi"];
  // 🚫 (8 dic 2026, il proprietario: «toglierei la busta finale, quelle 3 manche finali, alla fine sono divertenti ma non hanno
  // senso. Togliamo le 3 manche finali») la partita finisce dopo l'ultima manche e vince chi ha il totale più alto. Il codice della
  // finale e delle buste resta, spento: true per riaccenderlo (tornano anche il tasto nelle regole, le regole e la descrizione).
  var FINALE = false, BUSTA = false;
  if (window.__RUOTA_FINALE) FINALE = BUSTA = true;   // (solo per le prove della finale e delle buste: preferiti/ruota2.js, rv1 e rv3-rv6)
  var BUSTE = [500, 1000, 1000, 2000, 5000];       // ✉️ la busta di chi vince la partita, in Speed Coins (contro il computer un decimo)
  var PREMIO_MAX = 5000;
  // i momenti che vanno avanti da soli (l'host aspetta tanto così)
  var DURATE = { spiega: 5000, girando: T_GIRO, finemanche: 4500, lampofine: 3800, vgiro: 3000, fintro: 6000, frivela: 2600, fcambio: 3200, fesito: 7500, mapre: 1800, mrivela: 3200 };
  var FASI_FIN = ["fintro", "flettere", "frivela", "ftempo", "fcambio"];   // la finale per tutti
  var FASI_BUSTA = ["fbusta", "fesito"];                                   // ✉️ chi vince sceglie la busta, poi si apre
  var VOCALI = ["A", "E", "I", "O", "U"];
  var CONSONANTI = "BCDFGHJKLMNPQRSTVWXYZ".split("");
  var QWERTY = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];   // ⌨️ la tastiera fissa in basso (3 nov 2026)
  var FASI_SEL = ["gira", "consonante", "vocale", "express", "vlettera"];   // dove chi gioca accende una lettera e tutti la vedono
  var FREQ_C = "NRTLSCDMPVGBFZHQKJWXY".split("");   // consonanti dalla più frequente in italiano
  var FREQ_V = ["E", "A", "I", "O", "U"];
  // i bot: quelli del gruppo fisso (SG.bot: sempre gli stessi nomi e avatar in tutti i giochi), scelti per la bravura;
  // escludi = i nomi di chi gioca e gli id dei bot già alla ruota
  function prendiBot(livello, escludi) {
    var b = null;
    try { if (window.SG && SG.bot && SG.bot.prendi) b = SG.bot.prendi(1, { livello: livello, escludi: escludi })[0]; } catch (e) {}
    return b || null;
  }
  var COL = 12, RIGHE = 4;
  var PARTITE_SALVATE = {}, INCASSI = {};
  // la ruota: 24 spicchi (valori, 2 Bancarotta, 1 Passa, 1 Jolly, 1 Raddoppia (i soldi della manche × 2); con l'Express tre spicchi, un 300 e due 400, diventano "Express")
  var SPICCHI = [
    { v: 500 }, { s: "raddoppia" }, { s: "bancarotta" }, { v: 700 }, { v: 400 }, { v: 250 },
    { v: 800 }, { s: "passa" }, { v: 350 }, { v: 600 }, { v: 1000 }, { v: 300 },
    { s: "jolly" }, { v: 450 }, { v: 200 }, { v: 900 }, { s: "bancarotta" }, { v: 500 },
    { v: 650 }, { v: 2000 }, { v: 400 }, { v: 550 }, { v: 300 }, { v: 750 }
  ];
  var POSTI_EXPRESS = [4, 11, 20];   // 🚂 (8 dic 2026, il proprietario: «come in TV») 3 spicchi Express, lontani tra loro
  // ❓ lo spicchio Mistero (nelle ultime due manche normali): un 300 diventa Mistero; si gioca come un 1.000 e,
  // se la consonante c'è, si può aprire: metà delle volte +5.000, metà Bancarotta. Aperto, torna un 1.000 normale.
  var POSTO_MISTERO = 22, MIST_V = 1000, MIST_PREMIO = 5000;   // (16 dic 2026, il proprietario: il Mistero vale 5.000, non più 10.000)
  // 🔒 «La so!»: chi aspetta il suo turno blocca in segreto la soluzione (una volta per manche, mai nei giochi veloci).
  // Si può solo finché è scoperto meno del 40% delle lettere; vale 500 a tabellone vuoto e giù dritto fino a 0 al 40%
  // (lo decide il momento in cui la blocchi). A fine manche: giusta = + il valore; sbagliata = − metà del valore (31 ott 2026)
  var SPIEGA_MS = { "lampo:classica": 6000, "lampo:mondo": 6500, "lampo:animali": 6000, "lampo:musica": 6000, "lampo:feste": 6000, "lampo:libri": 6000, "lampo:cruci": 7000, manche: 4500, cruci: 7500, veloce: 6500, express: 7000, buste: 5000 };   // 📖 quanto resta aperta la finestra
  // 📖 (16 dic 2026, il proprietario) per intero solo nella prima partita della serata; dalla seconda solo il titolo per 2 s
  // (la serata: una partita cominciata su questo telefono nelle ultime 6 ore; lo decide chi tiene la partita). Le regole intere restano in «📖 Come si gioca».
  var SPIEGA_CORTA = 2000, SERATA_KEY = "sg-ruota-serata", SERATA_MS = 6 * 3600 * 1000;
  function serataGiaCominciata() { try { var t = +localStorage.getItem(SERATA_KEY) || 0; return Date.now() - t < SERATA_MS && Date.now() >= t; } catch (e) { return false; } }
  function segnaSerata() { try { localStorage.setItem(SERATA_KEY, String(Date.now())); } catch (e) {} }
  var SPIEGA_PRIMA = { manche: 3000 };   // (la prima manche spiega anche come si gioca: un po' di più)
  // 🚫 (16 dic 2026, il proprietario: «vorrei togliere anche quella sezione che si chiama la so, perché non ha senso… fai solo i
  // pochi punti di là so piuttosto che magari giocare il tuo turno facendo punti») «La so!» è SPENTO: niente tasto, regola, punti,
  // finestra né Bot. Il codice resta (LA_SO = true lo riaccende), ma nessuno lo vede più.
  var LA_SO = false;
  var FACCINE = false;   // (16 dic 2026) le faccine in partita: spente
  var SEG_MAX = 500, SEG_QUOTA = 0.4, SEG_GRAZIA = 20000;   // (SEG_GRAZIA: un «La so!» toccato poco prima di una lettera nuova vale ancora quanto diceva il tasto)
  // quanto vale bloccarla adesso (q = parte delle lettere già scoperte, da 0 a 1); 0 = non si può più
  function valoreSeg(q) { return q >= SEG_QUOTA ? 0 : Math.max(0, Math.round(SEG_MAX * (1 - q / SEG_QUOTA) / 10) * 10); }
  function forteSp(s) { return !!s && (s.s === "bancarotta" || s.s === "raddoppia" || s.s === "jolly" || s.s === "express" || s.s === "mistero" || s.v >= 1000); }   // (spicchi da batticuore)
  function mezzoSeg(v) { return Math.round(v / 2 / 10) * 10; }
  // la stessa quota calcolata dal tabellone della foto (sul telefono): lettere scoperte / lettere della frase
  function quotaTab(tab) { var noti = solo(tab).length, buchi = (String(tab || "").match(/_/g) || []).length; return noti + buchi ? noti / (noti + buchi) : 0; }
  var FASI_SEG = ["gira", "girando", "consonante", "vocale", "risolvi", "sceltaexp", "express", "mistero", "mapre", "mrivela", "vgiro", "vlettera", "vdecidi"];
  // 🏁 (26 dic 2026, il proprietario: «ogni round puoi scegliere se continuare o no… non voglio una fine vera, finché non si clicca»)
  // a fine manche due tasti: «Un'altra manche» e «Fine partita». Online li tocca chi tiene la partita e c'è un tempo: senza tocchi
  // parte un'altra manche fino a mancheTot (la partita di prima, 4), poi finisce da sola. Sullo stesso telefono e coi Bot si aspetta il tocco
  var T_SCELTA = 15000;      // online: il tempo per scegliere
  var T_SCELTO = 1300;       // online: per quanto gli altri leggono cosa ha scelto
  var SCELTA_DOPO = 2200;    // i due tasti compaiono quando il «+N» è già finito nel totale
  // mist: null (niente Mistero), "on" (da aprire), "aperto" (già aperto: vale 1.000)
  function spicchiDi(express, mist) {
    return SPICCHI.map(function (s, i) {
      if (express && POSTI_EXPRESS.indexOf(i) >= 0) return { s: "express", v: EXPRESS_V };
      if (mist && i === POSTO_MISTERO) return mist === "aperto" ? { v: MIST_V } : { s: "mistero", v: MIST_V };
      return s;
    });
  }
  // ✍️ le frasi degli amici: devono stare nel tabellone come quelle del gioco
  var NOSTRE_KEY = "sg-ruota-nostre", NOSTRE_MAX = 5, CODA_MAX = 8, MIN_LETTERE = 8, CAT_MAX = 24;
  var SOSTITUISCI = { "’": "'", "‘": "'", "`": "'", "´": "'", "Á": "À", "Í": "Ì", "Ó": "Ò", "Ú": "Ù", "Ê": "E", "Ë": "E", "Î": "I", "Ô": "O", "Û": "U", "Â": "A", "Ä": "A", "Ö": "O", "Ü": "U", "Ï": "I" };
  // controlla una frase scritta da un amico: { ok: true, c, f } oppure { err: "perché non va" }
  function controllaFrase(cat, frase) {
    var c = String(cat || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim();
    var f = String(frase || "").toUpperCase().replace(/[’‘`´ÁÍÓÚÊËÎÔÛÂÄÖÜÏ]/g, function (x) { return SOSTITUISCI[x] || x; }).replace(/\s+/g, " ").trim();
    if (!c) return { err: "Scrivi la categoria (es. «Il motto di Paky»)" };
    if (c.length > CAT_MAX) return { err: "Categoria troppo lunga: al massimo " + CAT_MAX + " caratteri" };
    if (!f) return { err: "Scrivi la frase" };
    var strano = f.replace(/[A-ZÀÈÉÌÒÙ' !?,.\-]/g, "");
    if (strano) return { err: "Il tabellone non sa mostrare «" + strano.charAt(0) + "»: solo lettere, spazi e ' ! ? , . -" };
    var lunga = f.split(" ").filter(function (w) { return w.length > COL; })[0];
    if (lunga) return { err: "«" + lunga + "» è troppo lunga: ogni parola al massimo " + COL + " lettere" };
    if (righe(f).length > RIGHE) return { err: "Non sta nel tabellone: al massimo " + RIGHE + " righe da " + COL + " caselle. Accorciala un po'" };
    if (solo(f).length < MIN_LETTERE) return { err: "Troppo corta: servono almeno " + MIN_LETTERE + " lettere" };
    return { ok: true, c: c, f: f };
  }
  function leggiNostre() {
    var l = [];
    try { l = JSON.parse(localStorage.getItem(NOSTRE_KEY) || "[]") || []; } catch (e) {}
    return (Array.isArray(l) ? l : []).map(function (x) { return x && controllaFrase(x.c, x.f); }).filter(function (x) { return x && x.ok; }).slice(0, NOSTRE_MAX).map(function (x) { return { c: x.c, f: x.f }; });
  }
  function salvaNostre(l) { try { localStorage.setItem(NOSTRE_KEY, JSON.stringify(l.slice(0, NOSTRE_MAX))); } catch (e) {} }
  // 🎨 giro 3: colori pieni e accesi come in TV (rosso, arancio, giallo, verde, azzurro, viola, rosa)
  var COLORI = ["#e8262f", "#ff7f11", "#ffd21f", "#21b34c", "#1aa3ff", "#8b3dff", "#ff4fa8"];
  var COLORI_TESTO = { "#ffd21f": "#2a1a00" };   // sul giallo la scritta è scura (sennò non si legge)
  var ACC = { "À": "A", "È": "E", "É": "E", "Ì": "I", "Ò": "O", "Ù": "U" };
  var FRASI_RISERVA = [
    { c: "Proverbi", f: "CHI DORME NON PIGLIA PESCI" }, { c: "Proverbi", f: "TRA IL DIRE E IL FARE C'È DI MEZZO IL MARE" },
    { c: "Modi di dire", f: "AVERE LE MANI IN PASTA" }, { c: "Cibo e cucina", f: "SPAGHETTI ALLA CARBONARA" },
    { c: "Luoghi", f: "LA TORRE DI PISA" }, { c: "Cose di casa", f: "LA LAVATRICE NUOVA" },
    { c: "Sport", f: "CALCIO DI RIGORE" }, { c: "In vacanza", f: "OMBRELLONE IN SPIAGGIA" },
    { c: "Animali", f: "IL GATTO NERO" }, { c: "Cose di casa", f: "IL CUSCINO" }
  ];

  function base(ch) { return ACC[ch] || ch; }
  // la firma della frase degli amici: "" = scritta nel ⚙️ (da voi), se no il nome di chi l'ha mandata
  function firmaTesto(f) { return f ? "✍️ di " + f : "✍️ scritta da voi"; }
  function eLettera(ch) { return /^[A-ZÀÈÉÌÒÙ]$/.test(ch); }
  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }
  function secTx(ms) { return Math.max(1, Math.round((+ms || 0) / 1000)) + " s"; }   // "in 12 s"
  function mischiaArr(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function stessoNome(a, b) { return String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase(); }
  function profiloAttivo() {
    try { if (window.SGNube && SGNube.disponibile && SGNube.disponibile() && SGNube.profilo) return SGNube.profilo() || null; } catch (e) {}
    return null;
  }
  // i trofei: si salvano quando la classifica è pronta (anche se poi c'è la finale), una volta per partita
  function salvaTrofei(vm, giocatoreId, modo, liv) {
    try {
      if (modo === "prova" || !vm || !vm.classifica || !vm.statFine || !vm.gameId) return;
      var profilo = profiloAttivo(); if (!profilo || !SGNube.salvaProgressi) return;
      var lista = vm.giocatori || [];
      // giocatoreId = il giocatore di questo telefono (host o amico online, tu contro i bot).
      // Sullo stesso telefono si cerca il nome del profilo; se non c'è, si conta almeno la partita giocata.
      var giocatore = giocatoreId ? lista.filter(function (p) { return p.id === giocatoreId; })[0] :
        lista.filter(function (p) { return stessoNome(p.nome, profilo.nome); })[0];
      if (!giocatore && giocatoreId) return;
      var idGiocatore = giocatore ? giocatore.id : null;
      var chiave = "ruota|" + vm.gameId + "|" + String(profilo.uid || profilo.nome).trim().toLowerCase();
      if (PARTITE_SALVATE[chiave]) return;
      var chiaveSalvataggio = "sg-ruota-ultima-partita-" + String(profilo.uid || profilo.nome).trim().toLowerCase();
      try { if (window.localStorage && localStorage.getItem(chiaveSalvataggio) === String(vm.gameId)) { PARTITE_SALVATE[chiave] = 1; return; } } catch (e) {}
      var s = (vm.statFine || {})[idGiocatore] || {}, esito = (vm.classifica || []).filter(function (r) { return r.id === idGiocatore; })[0], vinta = !!(esito && esito.pos === 1);
      var incrs = [["partite", 1]], record = [];
      ["giri", "consonantiIndovinate", "vocaliIndovinate", "frasiRisolte"].forEach(function (k) {
        if (+s[k] > 0) incrs.push([k, +s[k]]);
      });
      if ((modo !== "bot" || liv !== "facile") && +s.mancheDa5000 > 0) incrs.push(["mancheDa5000", +s.mancheDa5000]);
      if (vinta) {
        if (modo !== "bot" || liv !== "facile") incrs.push(["vittorieSfida", 1]);
        if (modo === "bot" && liv === "medio") incrs.push(["vittorieMedio", 1]);
        if (modo === "bot" && liv === "difficile") {
          incrs.push(["vittorieDifficile", 1]);
          if (!s.bancarotte) incrs.push(["vittorieDifficileSenzaBancarotta", 1]);
          if (s.mancheVinte === vm.manche && vm.manche >= 3) incrs.push(["vittorieDifficileTutteLeManche", 1]);
        }
      }
      PARTITE_SALVATE[chiave] = 1;
      try { if (window.localStorage) localStorage.setItem(chiaveSalvataggio, String(vm.gameId)); } catch (e) {}
      SGNube.salvaProgressi(null, ID, incrs, record, []);
    } catch (e) {}
  }
  // la finale vinta: le Speed Coins vanno a chi ha un profilo, sul SUO telefono, una volta sola per partita.
  // Restituisce "ok" (incassate), "gia" (già incassate), "noprofilo".
  function incassa(gameId, premio) {
    premio = Math.max(0, Math.min(PREMIO_MAX, Math.round(+premio || 0)));
    if (!gameId || !premio) return null;
    if (INCASSI[gameId]) return INCASSI[gameId];
    var p = profiloAttivo();
    if (!p || !SGNube.cambiaMonete) return (INCASSI[gameId] = "noprofilo");
    var k = "sg-ruota-premio|" + gameId;
    try { if (localStorage.getItem(k)) return (INCASSI[gameId] = "ok"); localStorage.setItem(k, "1"); } catch (e) {}
    INCASSI[gameId] = "ok";
    try { SGNube.cambiaMonete(premio); } catch (e) {}
    return "ok";
  }
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function svuota(n) { while (n && n.firstChild) n.removeChild(n.firstChild); }
  var FRASI_TUTTE = null;
  function frasi() {
    var f = window.SG_RUOTA_FRASI; if (!(f && f.length)) return FRASI_RISERVA;
    // ⏳ (27 nov 2026, il proprietario: «come categoria possiamo scrivere di tutto, anche un numero 79») le frasi della Ruota del tempo
    // sono frasi normali delle manche: la categoria è l'anno («ANNO 79»); g = il gruppo, così in una partita ne esce al massimo una
    if (!FRASI_TUTTE || FRASI_TUTTE.base !== f) {
      var t = Array.isArray(window.SG_RUOTA_TEMPO) ? window.SG_RUOTA_TEMPO : [];
      FRASI_TUTTE = f.concat(t.filter(function (x) { return x && x.f && x.anno != null; }).map(function (x) { return { c: "ANNO " + annoTesto(x.anno).replace(" a.C.", " A.C."), f: x.f, g: "tempo" }; }));
      FRASI_TUTTE.base = f;
    }
    return FRASI_TUTTE;
  }
  function solo(testo) { return String(testo || "").toUpperCase().split("").map(base).filter(function (c) { return /[A-Z]/.test(c); }).join(""); }
  // le frasi giuste per la finale (le più corte: si devono poter risolvere in 10 secondi) e per la frase lampo
  function corta(x) { var s = solo(x.f); return s.length >= 8 && s.length <= 13 && String(x.f).split(" ").length <= 3 && !/[JKWXY]/.test(s); }
  function media(x) { var n = solo(x.f).length; return n >= 10 && n <= 20; }
  function lampoOk(x) { return !!x.l || media(x); }   // le frasi lampo: quelle medie, più le famose e corte (l: 1) che nelle manche si indovinerebbero subito
  // i contenuti dei giochi a tema (data/ruota-speciali.js) e la frase che finisce sul tabellone
  function listaSp(tipo) { var l = tipo === "tempo" ? window.SG_RUOTA_TEMPO : tipo === "mondo" ? window.SG_RUOTA_MONDO : tipo === "cruci" ? window.SG_RUOTA_CRUCI : null; return Array.isArray(l) ? l : []; }
  // un gioco veloce si può fare se ci sono i suoi contenuti (quelli a tema: almeno una frase lampo della categoria)
  function temaOk(t) { return TEMI[t] ? frasi().some(function (x) { return TEMI[t].c.indexOf(x.c) >= 0 && lampoOk(x); }) : listaSp(t).length > 0; }
  function chiaveSp(tipo, it) { return tipo === "cruci" ? it.p.join("|").toUpperCase() : String(it.f).toUpperCase(); }
  function annoTesto(a) { a = Math.round(+a || 0); return a < 0 ? -a + " a.C." : String(a); }   // (gli anni senza il punto delle migliaia)
  // 🧩 (28 nov 2026, il proprietario: «le parole si devono incastrare tra di loro… una lettera posizionata in un punto preciso
  // fa indovinare anche altre parole») il CruciRuota è un cruciverba vero: la griglia come testo, righe separate da «|», «#» = casella
  // nera. Lo schema di ogni tema (s: [x, y, "o"|"v"] per parola, w, h) lo fa .agents/skills/prova-nel-browser/ruota-cruci/schemi.js
  var RIGHE_MAX = 9;
  var KB_RISERVA = 258;   // (lo spazio della tastiera in basso con la sua scritta e i tasti, sul telefono)
  var FORMA_CELLA = 1.35;   // (28 nov 2026) la casella del tabellone: alta 1,35 volte la sua larghezza, sempre   // (le righe che il tabellone può avere: 4 per le frasi, fino a 9 per il cruciverba)
  function griglia(it) {
    var g = [], y, j;
    for (y = 0; y < it.h; y++) { g.push([]); for (j = 0; j < it.w; j++) g[y].push("#"); }
    it.p.forEach(function (w, i) { var s = it.s[i]; w = String(w).toUpperCase(); for (j = 0; j < w.length; j++) g[s[1] + (s[2] === "v" ? j : 0)][s[0] + (s[2] === "o" ? j : 0)] = w.charAt(j); });
    return g.map(function (r) { return r.join(""); }).join("|");
  }
  function celleParola(it, i) { var s = it.s[i], out = []; for (var j = 0; j < it.p[i].length; j++) out.push((s[1] + (s[2] === "v" ? j : 0)) * (it.w + 1) + s[0] + (s[2] === "o" ? j : 0)); return out; }
  function eCruci(tab) { return String(tab || "").indexOf("#") >= 0; }
  // le parole lette dal disegno della griglia (ogni fila di 2 o più caselle, in riga e in colonna): i numeri e i conti di chi scrive
  function paroleDi(tab) {
    var rr = String(tab || "").split("|"), h = rr.length, w = rr[0].length, out = [], x, y, st;
    function c(x, y) { return y >= 0 && y < h && x >= 0 && x < w && rr[y].charAt(x) !== "#"; }
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      if (c(x, y) && !c(x - 1, y) && c(x + 1, y)) { st = []; for (var a = x; c(a, y); a++) st.push(y * (w + 1) + a); out.push({ d: "o", celle: st }); }
      if (c(x, y) && !c(x, y - 1) && c(x, y + 1)) { st = []; for (var b = y; c(x, b); b++) st.push(b * (w + 1) + x); out.push({ d: "v", celle: st }); }
    }
    return out;
  }
  // il tabellone: righe da 12 caselle, a capo tra una parola e l'altra
  function righe(frase) {
    var out = [], riga = "";
    frase.split(" ").forEach(function (w) {
      if (!riga) riga = w;
      else if ((riga + " " + w).length <= COL) riga += " " + w;
      else { out.push(riga); riga = w; }
    });
    if (riga) out.push(riga);
    return out;
  }
  // le stesse righe, come pezzi della frase (da dove partono e quanto sono lunghe): così ogni casella sa che lettera è
  function righeIdx(frase) {
    var out = [], i = 0, cur = null;
    if (frase.indexOf("|") >= 0) { frase.split("|").forEach(function (w) { out.push({ start: i, len: w.length }); i += w.length + 1; }); return out; }   // il CruciRuota: una parola per riga
    frase.split(" ").forEach(function (w) {
      if (cur && cur.len + 1 + w.length <= COL) cur.len += 1 + w.length;
      else { if (cur) out.push(cur); cur = { start: i, len: w.length }; }
      i += w.length + 1;
    });
    if (cur) out.push(cur);
    return out;
  }
  // la frase con le lettere non ancora uscite al posto "_" (è questa che viaggia online)
  function coperta(frase, rivelate) {
    return frase.split("").map(function (ch) { return eLettera(ch) && !rivelate[base(ch)] ? "_" : ch; }).join("");
  }
  // le ultime frasi uscite su questo telefono: tra una partita e l'altra non tornano subito
  // (30 ott 2026: si ricordano TUTTE, fino a 5.000, come impronte corte; online anche quelle viste dagli amici che giocano)
  var VISTE_KEY = "sg-ruota-viste", VISTE_MAX = 9000, VISTE_AMICI = 800;
  function impronta(frase) {   // 6-7 caratteri al posto della frase intera (le frasi vecchie salvate intere si convertono da sole)
    var s = String(frase || "").toUpperCase(), h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function listaViste() {
    try { return (JSON.parse(localStorage.getItem(VISTE_KEY) || "[]") || []).map(function (f) { return String(f).length > 8 ? impronta(f) : String(f); }); } catch (e) { return []; }
  }
  function frasiViste() { var o = {}; listaViste().forEach(function (h) { o[h] = 1; }); return o; }
  function segnaVista(frase) {
    try {
      var h = impronta(frase), l = listaViste().filter(function (x) { return x !== h; });
      l.push(h); localStorage.setItem(VISTE_KEY, JSON.stringify(l.slice(-VISTE_MAX)));
    } catch (e) {}
  }

  // =========================================================
  //  MOTORE (uguale contro il computer, sullo stesso telefono e per l'host online)
  // =========================================================
  function creaPartita(giocatori, mancheTot, regole) {
    var cfg = regole || {};
    var RG = { prenota: !!cfg.prenota, express: !!cfg.express, veloce: !!cfg.veloce && mancheTot >= 2, finale: FINALE && !!cfg.finale && cfg.modo !== "telefono", mistero: !!cfg.mistero, cruci: !!cfg.cruci && listaSp("cruci").some(function (it) { return it.s; }), frasi: cfg.frasi === "nostre" ? "nostre" : "gioco" };
    var P = { giocatori: giocatori.map(function (g) { return { id: g.id, nome: g.nome, bot: !!g.bot, omino: g.omino || null, totale: 0, soldi: 0, jolly: 0, via: false,
      stat: { giri: 0, consonantiIndovinate: 0, vocaliIndovinate: 0, frasiRisolte: 0, mancheVinte: 0, mancheDa5000: 0, bancarotte: 0, lampo: 0, finali: 0 } }; }),
      modo: cfg.modo || "bot", difficolta: cfg.difficolta || "medio", regole: RG, spicchi: spicchiDi(RG.express), decimo: !!cfg.decimo,
      mancheTot: mancheTot, manche: 0, turno: 0, fase: "pronti", frase: "", cat: "", rivelate: {}, chiamate: {},
      spicchio: -1, angolo: 0, giroN: 0, msg: "", ultime: [], usate: {}, catUsate: {}, vince: null, classifica: null, ev: null,
      lampo: null, exp: false, expTot: 0, veloce: false, velValore: 0, fin: null,
      mist: null, mres: null, firma: null, ultimaAmica: false, amiche: 0, segrete: {},
      // la scaletta dei giochi veloci: in ordine sparso, solo quelli che hanno i contenuti
      scaletta: window.__RUOTA_SCALETTA ? window.__RUOTA_SCALETTA.slice() : mischiaArr(SCALETTA.filter(temaOk)), vecchia: !!window.__RUOTA_SCALETTA, lampoCoda: [] };   // (vecchia: le prove di prima, un gioco veloce per manche)
    // il Mistero: chi lo apre vince o va in Bancarotta, a sorte (lo decide l'host solo quando viene aperto). Per le prove si può forzare.
    P.sorteMistero = function () { return Math.random() < 0.5; };
    function g() { return P.giocatori[P.turno]; }
    function trova(id) { for (var i = 0; i < P.giocatori.length; i++) if (P.giocatori[i].id === id) return P.giocatori[i]; return null; }
    P.trova = trova;
    function ev(t, id) { P.ev = { n: (P.ev ? P.ev.n : 0) + 1, t: t, id: id || null }; }   // un fatto da far vedere e sentire a tutti
    function occ(L) { var n = 0; P.frase.split("").forEach(function (ch) { if (eLettera(ch) && base(ch) === L) n++; }); return n; }
    function nascoste(lista) { var n = 0; P.frase.split("").forEach(function (ch) { var b = base(ch); if (eLettera(ch) && !P.rivelate[b] && lista.indexOf(b) >= 0) n++; }); return n; }
    P.consonantiNascoste = function () { return nascoste(CONSONANTI); };
    P.vocaliNascoste = function () { return nascoste(VOCALI); };
    P.tutteFuori = function () { return P.consonantiNascoste() + P.vocaliNascoste() === 0; };
    P.occ = occ;
    function attivi() { return P.giocatori.filter(function (x) { return !x.via; }); }
    // una frase dalla lista (filtro: le corte per la finale, le medie per la frase lampo); mai due volte nella stessa partita
    // le frasi già viste: su questo telefono e (online) da chi gioca con me
    // 👥 (15 dic 2026, ripasso; la regola comune «niente domande ripetute quando cambia chi ospita») prima le frasi che non ha visto
    // nessuno, poi quelle viste solo dagli amici, poi le mie uscite da più tempo
    function giaVista() {
      var mie = {}, a = cfg.visteAmici ? cfg.visteAmici() || {} : {};
      listaViste().forEach(function (h, k) { mie[h] = k + 1; });   // (1 = la più vecchia)
      var f = function (testo) { var h = impronta(testo); return !!(mie[h] || a[h]); };
      f.mia = function (testo) { return mie[impronta(testo)] || 0; };
      return f;
    }
    // 🪆 (15 dic 2026, ripasso) mai due frasi una dentro l'altra nella stessa partita («LA TORRE DI PISA» e «LA TORRE DI PISA È PENDENTE»)
    function dentroUsate(f) {
      var t = " " + String(f).toUpperCase() + " ";
      return (P.testiUsati || []).some(function (u) { var v = " " + u + " "; return v.indexOf(t) >= 0 || t.indexOf(v) >= 0; });
    }
    function pesca(filtro) {
      var lista = frasi(), cand = [], vista = giaVista();
      function ok(x, i) { return !P.usate[i] && (!filtro || filtro(x)) && !dentroUsate(x.f); }
      // meglio una categoria nuova per ogni manche (se ce ne sono ancora)
      lista.forEach(function (x, i) { if (ok(x, i) && !vista(x.f) && !P.catUsate[x.g || x.c]) cand.push(i); });
      if (!cand.length) lista.forEach(function (x, i) { if (ok(x, i) && !vista(x.f)) cand.push(i); });
      if (!cand.length) lista.forEach(function (x, i) { if (ok(x, i) && !vista.mia(x.f)) cand.push(i); });   // viste solo dagli amici
      if (!cand.length) {   // viste tutte anche da me: le mie uscite da più tempo
        var piuVecchia = Infinity;
        lista.forEach(function (x, i) { if (ok(x, i)) { var k = vista.mia(x.f); if (k < piuVecchia) { piuVecchia = k; cand = [i]; } else if (k === piuVecchia) cand.push(i); } });
      }
      if (!cand.length) lista.forEach(function (x, i) { if (!P.usate[i] && (!filtro || filtro(x))) cand.push(i); });
      if (!cand.length) lista.forEach(function (x, i) { if (!filtro || filtro(x)) cand.push(i); });
      if (!cand.length) cand = lista.map(function (x, i) { return i; });
      var i = cand[Math.floor(Math.random() * cand.length)]; P.usate[i] = 1; P.catUsate[lista[i].g || lista[i].c] = 1;
      var f = String(lista[i].f).toUpperCase();
      (P.testiUsati = P.testiUsati || []).push(f);
      segnaVista(f);
      return { f: f, c: lista[i].c };
    }
    // ---- i giochi veloci della scaletta (uno prima di ogni manche, come in TV) ----
    // i contenuti dei giochi a tema (data/ruota-speciali.js): mai due volte nella stessa partita, meglio se mai visti
    function pescaSp(tipo) {
      var l = listaSp(tipo), cand = [], vista = giaVista();
      P.usateSp = P.usateSp || {};
      l.forEach(function (it, i) { if (!P.usateSp[tipo + i] && !vista(chiaveSp(tipo, it))) cand.push(i); });
      if (!cand.length) l.forEach(function (it, i) { if (!P.usateSp[tipo + i] && !vista.mia(chiaveSp(tipo, it))) cand.push(i); });   // (viste solo dagli amici)
      if (!cand.length) { var pv = Infinity; l.forEach(function (it, i) { if (P.usateSp[tipo + i]) return; var k = vista.mia(chiaveSp(tipo, it)); if (k < pv) { pv = k; cand = [i]; } else if (k === pv) cand.push(i); }); }   // (le mie da più tempo)
      if (!cand.length) return null;
      var i = cand[Math.floor(Math.random() * cand.length)]; P.usateSp[tipo + i] = 1;
      segnaVista(chiaveSp(tipo, l[i]));
      return l[i];
    }
    // il Triplete: un argomento con almeno 3 frasi lampo ancora libere (meglio uno non ancora uscito)
    function catTriplete() {
      var lista = frasi(), vista = giaVista(), n = {}, nuove = [], tutte = [];
      lista.forEach(function (x, i) { if (!P.usate[i] && lampoOk(x) && !vista(x.f)) n[x.c] = (n[x.c] || 0) + 1; });
      Object.keys(n).forEach(function (c) { if (n[c] >= 3) { tutte.push(c); if (!P.catUsate[c]) nuove.push(c); } });
      var l = nuove.length ? nuove : tutte;
      return l.length ? l[Math.floor(Math.random() * l.length)] : null;
    }
    function nuovoLampo(tipo, tri) {
      var fr = null, cat = "", it, x;
      if (tipo === "tempo" && (it = pescaSp("tempo"))) { fr = String(it.f).toUpperCase(); cat = annoTesto(it.anno); }
      else if (tipo === "mondo" && (it = pescaSp("mondo"))) { fr = String(it.f).toUpperCase(); cat = it.paese + ": " + String(it.parola).toUpperCase(); }
      else if (tipo === "cruci" && (it = pescaSp("cruci")) && it.s) { fr = griglia(it); cat = it.c; }   // 🧩 il cruciverba
      else if (TEMI[tipo]) { x = pesca(function (y) { return lampoOk(y) && TEMI[tipo].c.indexOf(y.c) >= 0; }); if (TEMI[tipo].c.indexOf(x.c) >= 0) { fr = x.f; cat = x.c; } }   // 🎪 a tema
      else if (tipo === "triplete") {
        var c = tri ? tri.c : catTriplete();
        if (c) { x = pesca(function (y) { return lampoOk(y) && y.c === c; }); fr = x.f; cat = x.c; tri = tri || { n: 0, di: 3, c: c, vinti: {}, ultimo: null }; tri.n++; }
      }
      if (!fr) { x = pesca(lampoOk); fr = x.f; cat = x.c; tipo = "classica"; tri = null; }
      var pos = [];
      fr.split("").forEach(function (ch, k) { if (eLettera(ch)) pos.push(k); });
      var L = { tipo: tipo, frase: fr, cat: cat, pos: mischiaArr(pos), n: 0, T: [Date.now()], fuori: {}, chi: null, cand: [], prove: 0, vince: null };
      if (tri) L.tri = tri;
      if (P.lampoCoda && P.lampoCoda.length) L.poi = 1;   // (dopo c'è un altro gioco veloce: chi vince questo non comincia la manche)
      if (tipo === "cruci") { L.ok = it.p.map(function () { return 0; }); L.parole = {}; L.par = it.p.map(function (w, i) { return { p: String(w).toUpperCase(), celle: celleParola(it, i) }; }); }
      return L;
    }
    function apriLampo(L) {
      P.lampo = L; P.fase = "lampo";
      P.msg = L.tipo === "tempo" ? "⏳ La ruota del tempo! Cosa è successo nel " + L.cat + "? Vale " + fmtN(PREMIO_LAMPO) :
        L.tipo === "mondo" ? "🌍 GiraMondo! Cosa vuol dire " + L.cat.split(": ")[1] + "? Vale " + fmtN(PREMIO_LAMPO) :
        TEMI[L.tipo] ? TEMI[L.tipo].ico + " " + TEMI[L.tipo].nome + " Chi la sa prenota: vale " + fmtN(PREMIO_LAMPO) :
        L.tipo === "cruci" ? "🧩 CruciRuota! Un cruciverba di quattro parole sul tema: " + fmtN(CRUCI_PAROLA) + " l'una" :
        L.tipo === "triplete" ? "🎯 Triplete, frase " + L.tri.n + " di 3: " + fmtN(PREMIO_LAMPO) + (L.tri.n === 1 ? " l'una, tutte e 3 alla stessa persona +" + fmtN(TRI_BONUS) : "") :
        "🔔 Frase lampo! Chi la sa prenota: vale " + fmtN(PREMIO_LAMPO) + " e comincia la manche";
    }
    function avantiTurno() {
      var n = P.giocatori.length;
      for (var k = 1; k <= n; k++) { var j = (P.turno + k) % n; if (!P.giocatori[j].via) { P.turno = j; return; } }
    }
    function prossimo() { avantiTurno(); P.exp = false; P.annullato = false; P.fase = P.veloce ? "vlettera" : "gira"; }
    // lettera sbagliata, Passa o soluzione sbagliata: il Jolly fa giocare ancora (non salva da Bancarotta e tempo scaduto)
    function perdeTurno(msg) {
      var p = g();
      if (p.jolly > 0 && !P.veloce) { p.jolly--; P.msg = msg + " Ma c'è il Jolly: " + p.nome + " gioca ancora!"; P.fase = "gira"; return; }
      P.msg = msg; prossimo();
    }
    // 🚂 (8 dic 2026, il proprietario: «come in TV… senza Bancarotta») l'Express finito male: si scende e si perde il turno, i soldi
    // della manche restano. Lettera o soluzione sbagliata: il Jolly fa giocare ancora (come sempre); tempo scaduto o rinuncia no
    function fineExpress(msg, errore) {
      var p = g(); P.exp = false;
      msg += " 🚂 Fine dell'Express (i soldi restano): " + p.nome + " perde il turno.";
      if (errore) { ev("no", p.id); perdeTurno(msg); } else { P.msg = msg; prossimo(); }
    }
    function giraVerso(i) {   // (il giro finale: la ruota la gira il gioco e si ferma su una cifra)
      var meta = (360 - ((i + 0.5) * 15 + (Math.random() * 9 - 4.5)) % 360) % 360;   // lo spicchio i sotto la freccia (in alto)
      var giri = 1, prima = P.angolo;   // (27 nov 2026: come in TV, poco più di un giro)
      P.angolo = P.angolo + giri * 360 + ((meta - (P.angolo % 360)) + 720) % 360;
      P.giroMs = durataGiro(P.angolo - prima); P.giroDir = 1;
      P.spicchio = i; P.giroN++; P.fase = "girando"; P.ultime = [];
    }
    // 👆 la girata col dito: più forte = gira di più (la forza conta davvero), più un po' di caso.
    // Una volta su tre si ferma a un soffio dal confine tra due spicchi (lo «scavalca» o no: si vede solo alla fine).
    function giraForza(x) {
      // (per le prove: se il caso è "fermo", due numeri uguali di fila, si va dritti sullo spicchio che dice, come prima)
      var r1 = Math.random(), r2 = Math.random(); if (r1 === r2) return giraVerso(Math.floor(r1 * 24) % 24);
      var f = x && isFinite(+x.f) ? Math.max(0.1, Math.min(1, +x.f)) : 0.3 + Math.random() * 0.45, dir = x && +x.d === -1 ? -1 : 1;
      // 🎡 (27 nov 2026, il proprietario: «come in TV… al massimo un giro e mezzo, uno e tre quarti») la spinta leggera fa poco più di
      // mezzo giro, la più forte un giro e tre quarti: la forza del dito conta davvero (e c'è sempre un minimo)
      var giro = GIRO_MIN + (GIRO_MAX - GIRO_MIN) * (f - 0.1) / 0.9 + Math.random() * 25, fin = P.angolo + dir * giro;
      var rel = ((-fin % 360) + 360) % 360, idx = Math.floor(rel / 15) % 24, fr = rel / 15 - Math.floor(rel / 15);
      // 🥁 la suspense (14 nov 2026): se lo spicchio che stava per arrivare (o quello appena passato) è la BANCAROTTA o un premio
      // grosso, più spesso si ferma lì a un soffio. Cambia solo il punto dentro lo stesso spicchio: chi vince cosa resta uguale.
      // (con dir 1 l'indice scende: arriva idx-1 = confine a fr 0; con dir -1 arriva idx+1 = confine a fr 1)
      var spp = P.spicchi || [], arriva = spp[(idx + (dir === 1 ? 23 : 1)) % 24], passato = spp[(idx + (dir === 1 ? 1 : 23)) % 24];
      var lato = 0, rr = Math.random();
      if (forteSp(arriva) && rr < 0.55) lato = dir === 1 ? -1 : 1;          // si ferma PRIMA, col piolo che preme sulla linguetta
      else if (forteSp(passato) && rr < 0.45) lato = dir === 1 ? 1 : -1;    // l'ha appena scavalcato
      else if (rr < 0.22) lato = Math.random() < 0.5 ? 1 : -1;
      if (lato) {   // a un soffio dal confine: da 0,5 a 1,4 gradi
        var nf = 0.035 + Math.random() * 0.06; nf = lato < 0 ? nf : 1 - nf;
        fin -= (nf - fr) * 15;   // (stesso spicchio: si sposta di meno di 15 gradi)
      }
      var prima = P.angolo;
      P.angolo = Math.round(fin * 100) / 100; P.giroDir = dir;
      P.spicchio = Math.floor(((((-P.angolo) % 360) + 360) % 360) / 15) % 24;
      P.giroMs = durataGiro(Math.abs(P.angolo - prima), g().bot);
      P.giroN++; P.fase = "girando"; P.ultime = [];
    }
    P.nuovaManche = function () {
      P.manche++;
      // ✍️ una manche su due al massimo con una frase degli amici (se ce ne sono)
      var fr = null;
      // 🧩 (8 dic 2026, il proprietario: «come il programma di Gerry Scotti») il CruciRuota è una MANCHE: l'ultima manche normale
      // prima del giro finale, al posto di una delle manche col Mistero. Il tabellone è il cruciverba, le lettere si chiamano
      // girando la ruota come sempre; per risolvere si scrivono TUTTE le parole
      var ultimaN = RG.veloce ? P.mancheTot - 1 : P.mancheTot, cr = null;
      P.cruci = RG.cruci && ultimaN >= 2 && P.manche === ultimaN && (cr = pescaSp("cruci")) && cr.s ? 1 : 0;
      if (P.cruci) fr = { f: griglia(cr), c: cr.c };
      else if (RG.frasi === "nostre" && !P.ultimaAmica && cfg.amica) fr = cfg.amica(P);
      P.ultimaAmica = !!fr && !P.cruci; if (P.ultimaAmica) P.amiche++;
      if (!fr) fr = pesca(function (x) { return !x.l; });   // (le frasi famose e corte, l: 1, solo nei giochi veloci)
      P.frase = fr.f; P.cat = fr.c; P.firma = fr.firma != null ? fr.firma : null;
      P.rivelate = {}; P.chiamate = {}; P.ultime = []; P.vince = null; P.spicchio = -1; P.annullato = false; P.exp = false; P.expTot = 0; P.segrete = {};
      P.veloce = RG.veloce && P.manche === P.mancheTot; P.velValore = 0;
      // ❓ il Mistero nelle ultime due manche normali (mai nel round veloce né nella finale)
      P.mist = RG.mistero && !P.veloce && !P.cruci && P.manche >= ultimaN - 1 && P.manche <= ultimaN ? "on" : null; P.mres = null;   // (nella manche del CruciRuota niente Mistero: in TV l'ha sostituito)
      P.spicchi = spicchiDi(RG.express, P.mist);
      P.giocatori.forEach(function (x) { x.soldi = 0; x.jolly = 0; });
      P.turno = (P.manche - 1) % P.giocatori.length; if (P.giocatori[P.turno].via) avantiTurno();
      if (RG.prenota) {   // 🎪 prima della manche 1 la frase lampo; poi un gioco a tema e la frase lampo (quella decide chi comincia)
        var tipo = P.vecchia ? P.scaletta[(P.manche - 1) % P.scaletta.length] : P.manche > 1 && P.scaletta.length ? P.scaletta[(P.manche - 2) % P.scaletta.length] : "classica";
        P.lampoCoda = !P.vecchia && tipo !== "classica" ? ["classica"] : [];
        apriLampo(nuovoLampo(tipo, null)); spiega("lampo:" + (P.lampo.tipo || "classica"), "lampo");
      }
      else iniziaManche();
    };
    function iniziaManche() {
      P.lampo = null;
      if (P.giocatori[P.turno].via) avantiTurno();
      if (P.veloce) { P.fase = "vgiro"; P.msg = "⚡ Giro veloce! La ruota gira una volta sola…"; }
      else { P.fase = "gira"; P.msg = ""; }   // (27 nov 2026: manche, categoria e Mistero li dice la finestra che spiega e il titolo in alto)
      spiega(P.veloce ? "veloce" : P.cruci ? "cruci" : "manche", P.fase);
    }
    // 📖 (27 nov 2026, il proprietario: «ogni manche spiegata») la finestra grande che dice cosa succede ADESSO, uguale su tutti i
    // telefoni: la partita aspetta (P.fase = "spiega", il tempo lo dà SPIEGA_MS), poi va a «poi». Si chiude prima con «⏩ Ho capito».
    P.spiegati = {};
    function spiega(tipo, poi) {
      if (window.__RUOTA_SPIEGA === false) { P.fase = poi; return; }   // (solo per le prove vecchie, scritte prima delle finestre)
      var prima = !P.spiegati[tipo]; P.spiegati[tipo] = (P.spiegati[tipo] || 0) + 1;
      var ms = (SPIEGA_MS[tipo] || 5000) + (prima && SPIEGA_PRIMA[tipo] ? SPIEGA_PRIMA[tipo] : 0);
      if (cfg.corte) ms = SPIEGA_CORTA;
      P.spg = { t: tipo, poi: poi, n: (P.spg ? P.spg.n : 0) + 1, ms: ms, prima: prima, chi: g() ? g().id : null, corta: cfg.corte ? 1 : undefined };
      P.fase = "spiega";
    }
    P.spiega = spiega;
    P.dopoSpiega = function () {
      if (P.fase !== "spiega" || !P.spg) return;
      var poi = P.spg.poi; P.spg.via = 1; P.fase = poi;
      if (poi === "lampo" && P.lampo) P.lampo.T[0] = Date.now();   // (le lettere partono adesso: i riflessi si misurano da qui)
    };

    // ---- PRENOTA, la frase lampo ----
    P.lampoTab = function () {
      var L = P.lampo, vis = {}, tutta = P.fase === "lampofine";
      for (var k = 0; k < L.n; k++) vis[L.pos[k]] = 1;
      if (L.ok && L.par) L.par.forEach(function (q, r) { if (L.ok[r]) q.celle.forEach(function (i) { vis[i] = 1; }); });   // (le parole trovate: tutte le loro caselle)
      return L.frase.split("").map(function (ch, i) { return eLettera(ch) && !vis[i] && !tutta ? "_" : ch; }).join("");
    };
    P.lampoRivela = function () {   // compare una lettera (in un posto a caso)
      var L = P.lampo;
      if (P.fase !== "lampo" || !L || L.chi || L.cand.length || L.n >= L.pos.length) return false;
      L.n++; L.T[L.n] = Date.now(); return true;
    };
    // "Prenoto!": n = l'ultima lettera che quel telefono ha visto, ms = quanto ci ha messo da quando l'ha vista
    // (misurato lì): così vince il più veloce di riflessi, non chi ha internet più veloce
    P.prenota = function (id, n, ms) {
      var L = P.lampo, p = trova(id), ora = Date.now();
      if (P.fase !== "lampo" || !L || L.chi || !p || p.via || L.fuori[id]) return false;
      if (L.cand.some(function (c) { return c.id === id; })) return false;
      n = Math.max(0, Math.min(L.n, Math.floor(+n || 0)));
      var t0 = L.T[n] || L.T[0], quanto = Math.max(LAMPO_RIFLESSI, Math.min(+ms || 0, ora - t0));
      L.cand.push({ id: id, a: t0 + quanto });
      return true;
    };
    P.lampoAssegna = function () {   // tra quelli arrivati, il più veloce
      var L = P.lampo; if (P.fase !== "lampo" || !L || L.chi || !L.cand.length) return null;
      var primo = L.cand.slice().sort(function (a, b) { return a.a - b.a; })[0];
      L.cand = []; L.chi = primo.id;
      var p = trova(primo.id);
      ev("prenota", p.id);
      P.msg = "🔔 " + p.nome + " prenota! Scrive la soluzione…";
      return primo.id;
    };
    function lampoFuori(id, pre) {
      var L = P.lampo, p = trova(id);
      L.fuori[id] = 1; L.chi = null; L.prove++;
      L.cand = L.cand.filter(function (c) { return c.id !== id; });
      ev("lampono", id);
      if (!attivi().some(function (x) { return !L.fuori[x.id]; })) { lampoChiudi(null, pre + " Nessuno l'ha indovinata: si gioca senza premio."); return; }
      P.msg = pre + " " + (p ? p.nome : "") + " è fuori da questa frase: le lettere ripartono!";
    }
    P.lampoSoluzione = function (id, testo) {
      var L = P.lampo; if (P.fase !== "lampo" || !L || L.chi !== id) return false;
      var p = trova(id);
      if (L.tipo === "cruci") { cruciSoluzione(p, testo); return true; }
      if (solo(testo) === solo(L.frase)) lampoChiudi(p, "🎉 " + p.nome + (L.tri ? " indovina la frase " + L.tri.n + " del Triplete! +" : L.tipo === "tempo" || L.tipo === "mondo" || TEMI[L.tipo] ? " indovina! +" : " indovina la frase lampo! +") + fmtN(PREMIO_LAMPO) + (L.tri && L.tri.n < L.tri.di || L.poi ? "" : " e comincia la manche"));
      else lampoFuori(id, "❌ Sbagliato!");
      return true;
    };
    // 🧩 il CruciRuota: chi prenota scrive le parole che sa (anche una sola). Ogni parola giusta vale CRUCI_PAROLA e resta
    // scoperta; una parola scritta tutta e sbagliata (o nessuna parola) = fuori dal CruciRuota, come nella frase lampo
    function cruciSoluzione(p, testo) {
      var L = P.lampo, viste = P.lampoTab(), t = String(testo || ""), nuove = [], sbagliata = false;
      L.par.forEach(function (q, r) {
        if (L.ok[r]) return;
        if (!q.celle.some(function (i) { return viste.charAt(i) === "_"; })) return;   // (già tutta scoperta dalle lettere: non la scrive nessuno)
        var x = q.celle.map(function (i) { return t.charAt(i); }).join("");
        if (x.indexOf("?") >= 0 || x.indexOf("_") >= 0 || solo(x).length !== solo(q.p).length) return;   // (parola lasciata vuota o a metà)
        if (solo(x) === solo(q.p)) nuove.push(r); else sbagliata = true;
      });
      var vere = L.par.map(function (q) { return q.p; });
      if (sbagliata || !nuove.length) { lampoFuori(p.id, sbagliata ? "❌ Sbagliato!" : "🏳️ Nessuna parola!"); return; }
      nuove.forEach(function (r) { L.ok[r] = p.id; });
      // le lettere di quelle parole non escono più una per una (negli incroci la lettera è già scoperta: aiuta anche l'altra parola)
      var trovata = {}; L.par.forEach(function (q, r) { if (L.ok[r]) q.celle.forEach(function (i) { trovata[i] = 1; }); });
      L.pos = L.pos.slice(0, L.n).concat(L.pos.slice(L.n).filter(function (k) { return !trovata[k]; }));
      var premio = CRUCI_PAROLA * nuove.length;
      p.totale += premio; p.stat.lampo++; L.parole[p.id] = (L.parole[p.id] || 0) + nuove.length; L.ultimo = p.id;
      L.chi = null; L.cand = []; L.prove++;
      ev("cruci", p.id);
      var dette = nuove.map(function (r) { return vere[r]; }), dette1 = dette.pop(); dette = dette.length ? dette.join(", ") + " e " + dette1 : dette1;
      if (L.ok.every(function (x) { return x; })) { lampoChiudi(null, "🧩 " + p.nome + " trova " + dette + "! +" + fmtN(premio) + " · CruciRuota finito!"); return; }
      P.msg = "✅ " + p.nome + " trova " + dette + "! +" + fmtN(premio) + " · le lettere ripartono";
    }
    P.lampoTempo = function () { var L = P.lampo; if (P.fase !== "lampo" || !L || !L.chi) return false; lampoFuori(L.chi, "⏰ Tempo scaduto!"); return true; };
    P.lampoRinuncia = function () { var L = P.lampo; if (P.fase !== "lampo" || !L || !L.chi) return false; lampoFuori(L.chi, "🏳️ Rinuncia!"); return true; };
    P.lampoNessuno = function () {
      var L = P.lampo; if (P.fase !== "lampo" || !L || L.chi || L.cand.length) return false;
      lampoChiudi(null, "Nessuno ha prenotato: si gioca senza premio."); return true;
    };
    function lampoChiudi(p, msg) {
      var L = P.lampo; L.chi = null; L.cand = [];
      if (L.tipo === "cruci") {   // comincia la manche chi ha trovato più parole (a pari merito chi ne ha trovata una per ultimo)
        var best = null;
        P.giocatori.forEach(function (x) { var n = L.parole[x.id] || 0; if (n && !x.via && (!best || n > (L.parole[best.id] || 0) || (n === (L.parole[best.id] || 0) && x.id === L.ultimo))) best = x; });
        if (best) { L.vince = best.id; P.turno = P.giocatori.indexOf(best); }
        P.fase = "lampofine"; P.msg = msg + (best ? " Comincia la manche " + best.nome + "." : "");
        return;
      }
      if (p) { p.totale += PREMIO_LAMPO; p.stat.lampo++; L.vince = p.id; P.turno = P.giocatori.indexOf(p); }
      var T = L.tri;
      if (T) {
        if (p) { T.vinti[p.id] = (T.vinti[p.id] || 0) + 1; T.ultimo = p.id; }
        if (T.n >= T.di) {   // l'ultima frase: tutte e 3 alla stessa persona = il bonus; comincia chi ne ha fatte di più
          var tutte = p && T.vinti[p.id] === T.di;
          if (tutte) { p.totale += TRI_BONUS; ev("triplete", p.id); msg += " 🎯 TRIPLETE! +" + fmtN(TRI_BONUS); }
          var mx = null;
          P.giocatori.forEach(function (x) { var n = T.vinti[x.id] || 0; if (n && !x.via && (!mx || n > (T.vinti[mx.id] || 0) || (n === (T.vinti[mx.id] || 0) && x.id === T.ultimo))) mx = x; });
          if (mx) { P.turno = P.giocatori.indexOf(mx); if (!p || mx !== p) msg += " Comincia la manche " + mx.nome + "."; }
        }
      }
      P.fase = "lampofine"; P.msg = msg;
    }
    P.dopoLampo = function () {
      if (P.fase !== "lampofine") return;
      var L = P.lampo;
      if (L && L.tri && L.tri.n < L.tri.di) return apriLampo(nuovoLampo("triplete", L.tri));   // 🎯 la prossima frase del Triplete
      if (P.lampoCoda && P.lampoCoda.length) {   // 🎪 il secondo gioco veloce prima della manche
        var Ln = nuovoLampo(P.lampoCoda.shift(), null); Ln.bis = 1; apriLampo(Ln); spiega("lampo:" + (Ln.tipo || "classica"), "lampo"); return;
      }
      iniziaManche();
    };

    P.puo = function () {   // cosa può fare chi è di turno
      var p = g(), f = P.fase;
      return { gira: f === "gira" && P.consonantiNascoste() > 0,
        compra: (f === "gira" || f === "express") && p.soldi >= COSTO_VOCALE && P.vocaliNascoste() > 0,
        risolvi: f === "gira" || f === "express" };
    };
    P.gira = function (x) {
      if (!P.puo().gira) return false;
      giraForza(x);
      g().stat.giri++; P.msg = g().nome + " gira la ruota…";
      return true;
    };
    // il round veloce: la ruota la gira il gioco, una volta sola, e si ferma sempre su una cifra
    P.giraVeloce = function () {
      if (P.fase !== "vgiro") return false;
      var vals = []; P.spicchi.forEach(function (s, i) { if (!s.s && s.v) vals.push(i); });
      giraVerso(vals[Math.floor(Math.random() * vals.length)]);
      P.msg = "⚡ La ruota gira una volta sola…";
      return true;
    };
    P.dopoGiro = function () {   // la ruota si è fermata
      if (P.fase !== "girando") return;
      var s = P.spicchi[P.spicchio], p = g();
      if (P.veloce) {
        P.velValore = (s.v || 500) + BONUS_VELOCE;
        if (p.via) avantiTurno();
        P.fase = "vlettera"; P.msg = "⚡ Ogni consonante vale " + fmtN(P.velValore) + "! " + g().nome + ": chiama una lettera";
        return;
      }
      if (p.via) { P.msg = "👋 " + p.nome + " ha lasciato la partita."; prossimo(); return; }   // ha girato ed è uscito: tocca al prossimo
      if (s.s === "express") { P.fase = "sceltaexp"; P.msg = "🚂 Express! " + p.nome + ": lo prendi o giochi " + fmtN(EXPRESS_V) + " a lettera?"; if (!P.spiegati.express) spiega("express", "sceltaexp"); }
      else if (s.s === "mistero") { P.fase = "consonante"; P.msg = "❓ Mistero! " + p.nome + ": " + fmtN(MIST_V) + " a lettera. Se la consonante c'è, puoi aprirlo!"; }
      else if (s.v) { P.fase = "consonante"; P.msg = p.nome + ": " + fmtN(s.v) + " a lettera, scegli una consonante"; }
      else if (s.s === "bancarotta") { p.soldi = 0; p.stat.bancarotte++; P.msg = "💥 Bancarotta! " + p.nome + " perde i soldi di questa manche (il totale resta)."; prossimo(); }
      else if (s.s === "passa") perdeTurno("⏭️ Passa! " + p.nome + " perde il turno.");
      else if (s.s === "raddoppia") {   // ✖️2 i soldi della manche raddoppiano (e si gira ancora)
        P.fase = "gira";
        if (p.soldi > 0) { p.soldi *= 2; ev("raddoppia", p.id); P.msg = "✖️2 Raddoppia! " + p.nome + " ora ha " + fmtN(p.soldi) + " nella manche e gira ancora!"; }
        else P.msg = "✖️2 Raddoppia… ma zero per due fa zero! " + p.nome + " gira ancora.";
      }
      else { p.jolly++; P.fase = "gira"; P.msg = "🃏 Jolly per " + p.nome + "! Lo tiene e gira ancora."; }
    };
    // ---- l'Express: lo prendi o giochi lo spicchio come uno normale ----
    P.sceltaExpress = function (si) {
      if (P.fase !== "sceltaexp") return false;
      var p = g();
      if (si) {
        P.exp = true; P.expTot = 0; P.fase = "express"; ev("express", p.id);
        P.msg = "🚂 " + p.nome + " sale sull'Express! " + fmtN(EXPRESS_V) + " a consonante senza girare. Un errore e si scende!";
      } else { P.fase = "consonante"; P.msg = p.nome + ": " + fmtN(EXPRESS_V) + " a lettera, scegli una consonante"; }
      return true;
    };
    // ---- ❓ il Mistero: tenersi i soldi o aprirlo ----
    P.mistero = function (apri) {
      if (P.fase !== "mistero") return false;
      var p = g();
      if (!apri) { P.fase = "gira"; P.msg = "💰 " + p.nome + " si tiene i soldi: il Mistero resta chiuso."; return true; }
      P.fase = "mapre"; P.msg = "❓ " + p.nome + " apre il Mistero… +" + fmtN(MIST_PREMIO) + " o Bancarotta?"; ev("mapre", p.id);
      return true;
    };
    // si apre: l'host decide adesso (prima non lo sa nessuno, nemmeno la foto)
    P.mistRivela = function () {
      if (P.fase !== "mapre") return false;
      var p = g(), vinto = !!P.sorteMistero();
      P.mist = "aperto"; P.spicchi = spicchiDi(RG.express, P.mist);
      P.mres = { id: p.id, vinto: vinto };
      if (vinto) { p.soldi += MIST_PREMIO; P.msg = "❓ Mistero: +" + fmtN(MIST_PREMIO) + " per " + p.nome + "! 🎉"; ev("mvinto", p.id); }
      else { p.soldi = 0; p.stat.bancarotte++; P.msg = "❓ Mistero: Bancarotta per " + p.nome + "! 💥"; ev("mbanca", p.id); }
      P.fase = "mrivela";
      return true;
    };
    P.dopoMistero = function () {
      if (P.fase !== "mrivela") return;
      var p = g(), r = P.mres;
      if (p.via) { P.msg = "👋 " + p.nome + " ha lasciato la partita."; prossimo(); return; }
      if (r && r.vinto) { P.fase = "gira"; P.msg = "🎉 " + p.nome + " ha " + fmtN(p.soldi) + " nella manche e gira ancora!"; }
      else { P.msg = "💥 " + p.nome + " perde i soldi della manche."; prossimo(); }
    };
    P.consonante = function (L) {
      var inExp = P.fase === "express";
      if ((P.fase !== "consonante" && !inExp) || CONSONANTI.indexOf(L) < 0 || P.chiamate[L]) return false;
      var p = g(), n = occ(L), val = inExp ? EXPRESS_V : P.spicchi[P.spicchio].v;
      P.chiamate[L] = 1;
      if (n > 0) {
        P.rivelate[L] = 1; P.ultime = [L];
        if (P.modo !== "bot" || P.difficolta !== "facile") p.stat.consonantiIndovinate++;
        p.soldi += val * n; if (inExp) P.expTot += val * n;
        P.msg = p.nome + ": " + (n === 1 ? "c'è una " + L : "ci sono " + n + " " + L) + "! +" + fmtN(val * n) + (inExp ? " · Express: +" + fmtN(P.expTot) : "");
        if (P.tutteFuori()) return vinceManche(p), true;
        P.fase = inExp ? "express" : "gira";
        if (!inExp && (P.spicchi[P.spicchio] || {}).s === "mistero") {   // ❓ ora può aprire il Mistero
          P.fase = "mistero"; P.msg += " · ❓ Si tiene i soldi o apre il Mistero?";
        }
      } else if (inExp) fineExpress("Nessuna " + L + "!", true);
      else { ev("no", p.id); perdeTurno("Nessuna " + L + " per " + p.nome + "."); }
      return true;
    };
    P.compra = function () { if (!P.puo().compra) return false; g().soldi -= COSTO_VOCALE; P.fase = "vocale"; P.msg = g().nome + " compra una vocale…"; return true; };
    P.vocale = function (V) {
      if (P.fase !== "vocale" || VOCALI.indexOf(V) < 0 || P.chiamate[V]) return false;
      var p = g(), n = occ(V);
      P.chiamate[V] = 1;
      if (n > 0) {
        P.rivelate[V] = 1; P.ultime = [V];
        if (P.modo !== "bot" || P.difficolta !== "facile") p.stat.vocaliIndovinate++;
        P.msg = p.nome + ": " + (n === 1 ? "c'è una " + V : "ci sono " + n + " " + V) + "!";
        if (P.tutteFuori()) return vinceManche(p), true;
        P.fase = P.exp ? "express" : "gira";
      } else if (P.exp) fineExpress("Nessuna " + V + "!", true);
      else { ev("no", p.id); perdeTurno("Nessuna " + V + " per " + p.nome + "."); }
      return true;
    };
    P.risolvi = function () { if (!P.puo().risolvi) return false; P.fase = "risolvi"; P.msg = g().nome + (P.exp ? " si ferma e prova a risolvere…" : " prova a risolvere…"); return true; };
    P.soluzione = function (testo) {
      if (P.fase !== "risolvi") return false;
      var p = g();
      if (solo(testo) === solo(P.frase)) { if (P.modo !== "bot" || P.difficolta !== "facile") p.stat.frasiRisolte++; vinceManche(p); }
      else if (P.exp) fineExpress("❌ Soluzione sbagliata!", true);
      else if (P.veloce) { ev("no", p.id); P.msg = "❌ " + p.nome + " sbaglia la soluzione."; prossimo(); }
      else { ev("no", p.id); perdeTurno("❌ " + p.nome + " sbaglia la soluzione."); }
      return true;
    };
    // "Annulla" senza aver scritto niente: si torna a scegliere (una volta per turno), senza perdere il turno (non nel round veloce)
    P.annullaRisolvi = function () {
      if (P.fase !== "risolvi" || P.annullato || P.veloce) return false;
      P.annullato = true; P.fase = P.exp ? "express" : "gira"; P.msg = g().nome + " ci ripensa."; return true;
    };
    P.rinuncia = function (tempo) {   // tempo scaduto o rinuncia: perde il turno (anche sull'Express)
      var f = P.fase, p = g();
      if (f === "sceltaexp") return P.sceltaExpress(false);   // nessuna scelta: si gioca lo spicchio normale
      if (f === "mistero") return P.mistero(false);           // nessuna scelta: si tiene i soldi
      if (P.exp && ["express", "vocale", "risolvi"].indexOf(f) >= 0) { fineExpress(tempo ? "⏰ Tempo scaduto sull'Express!" : "🏳️ " + p.nome + " scende dall'Express.", false); return true; }
      if (P.veloce && ["vlettera", "vdecidi", "risolvi"].indexOf(f) >= 0) { P.msg = (tempo ? "⏰ Tempo scaduto: " : "🏳️ ") + p.nome + " passa la mano."; prossimo(); return true; }
      if (["gira", "consonante", "vocale", "risolvi"].indexOf(f) < 0) return false;
      P.msg = (tempo ? "⏰ Tempo scaduto: " : "🏳️ ") + p.nome + " perde il turno."; prossimo(); return true;
    };
    // ---- il round veloce: una lettera a testa (consonanti col valore della ruota, vocali gratis), poi 5 secondi per risolvere ----
    P.velLettera = function (L) {
      if (P.fase !== "vlettera" || !/^[A-Z]$/.test(L || "") || P.chiamate[L]) return false;
      var p = g(), n = occ(L), cons = CONSONANTI.indexOf(L) >= 0;
      P.chiamate[L] = 1;
      if (n > 0) {
        P.rivelate[L] = 1; P.ultime = [L];
        if (cons) { p.soldi += P.velValore * n; if (P.modo !== "bot" || P.difficolta !== "facile") p.stat.consonantiIndovinate++; }
        else if (P.modo !== "bot" || P.difficolta !== "facile") p.stat.vocaliIndovinate++;
        if (P.tutteFuori()) return vinceManche(p), true;
        P.fase = "vdecidi";
        P.msg = p.nome + ": " + (n === 1 ? "c'è una " + L : "ci sono " + n + " " + L) + "!" + (cons ? " +" + fmtN(P.velValore * n) + "." : "") + " Risolve?";
      } else { ev("no", p.id); P.msg = "Nessuna " + L + " per " + p.nome + "."; prossimo(); }
      return true;
    };
    P.velRisolvi = function () { if (P.fase !== "vdecidi") return false; P.fase = "risolvi"; P.msg = g().nome + " prova a risolvere…"; return true; };
    P.velPassa = function (tempo) { if (P.fase !== "vdecidi") return false; P.msg = (tempo ? "⏰ " : "⏭️ ") + g().nome + " passa."; prossimo(); return true; };
    // 🔒 una soluzione bloccata in segreto (da chi non è di turno): resta solo all'host, nella foto va solo CHI l'ha bloccata
    // (qPrima: la quota che c'era un attimo fa, quando il telefono ha mostrato il valore; la decide l'host, vedi azione)
    P.puoSegreta = function (id, qPrima) {
      if (!LA_SO) return false;
      var p = trova(id), tp = g();
      return !!p && !p.via && FASI_SEG.indexOf(P.fase) >= 0 && P.fase !== "risolvi" && (!tp || tp.id !== id) && !P.segrete[id] && P.consonantiNascoste() + P.vocaliNascoste() > 0 &&
        valoreSeg(qPrima != null ? qPrima : quotaNota(P)) > 0 &&   // (solo finché è scoperto meno del 40% delle lettere)
        p.totale >= mezzoSeg(valoreSeg(qPrima != null ? qPrima : quotaNota(P)));   // 🔒 (27 nov 2026, il proprietario) solo chi ha i punti che perderebbe sbagliando
    };
    P.segreta = function (id, testo, qPrima) {
      if (!P.puoSegreta(id, qPrima)) return false;
      var t = String(testo || "").toUpperCase().slice(0, 80);
      if (solo(t).length !== solo(P.frase).length) return false;
      var q = qPrima != null ? qPrima : quotaNota(P);
      P.segrete[id] = { t: t, q: Math.round(q * 1000) / 1000, v: valoreSeg(q) };   // (il valore scritto sul tasto quando l'ha toccato)
      ev("segreta", id);
      return true;
    };
    function vinceManche(p) {
      // 🔒 prima di scoprire tutto: chi aveva bloccato la soluzione (giusta: + il valore; sbagliata: − metà, mai sotto zero)
      var seg = [];
      Object.keys(P.segrete || {}).forEach(function (id) {
        var x = trova(id), s = P.segrete[id]; if (!x || !s) return;   // (vale anche per chi è uscito: se torna, il totale è già giusto)
        var v = s.v != null ? s.v : valoreSeg(s.q || 0);
        if (solo(s.t) === solo(P.frase)) { x.totale += v; seg.push({ id: id, b: v, pct: Math.round((s.q || 0) * 100) }); }
        else { var m = Math.min(x.totale, mezzoSeg(v)); x.totale -= m; seg.push({ id: id, no: 1, m: m, pct: Math.round((s.q || 0) * 100) }); }
      });
      CONSONANTI.concat(VOCALI).forEach(function (L) { P.rivelate[L] = 1; });
      var vincita = Math.max(p.soldi, MINIMO_RISOLVI);
      p.totale += vincita;
      p.stat.mancheVinte++;
      if (vincita >= 5000) p.stat.mancheDa5000++;
      P.giocatori.forEach(function (x) { if (x !== p) x.soldi = 0; });
      p.soldi = vincita; P.exp = false;
      P.vince = { id: p.id, vincita: vincita, frase: P.frase, seg: seg.length ? seg : undefined };
      P.fase = "finemanche"; P.msg = "🎉 " + p.nome + " risolve! +" + fmtN(vincita) + seg.map(function (s) {
        return s.b ? " · 🔒 " + trova(s.id).nome + " l'aveva capita: +" + fmtN(s.b) : " · 🔒 " + trova(s.id).nome + " ha sbagliato" + (s.m ? ": −" + fmtN(s.m) : "");
      }).join("");
    }
    // scelta: "altra" (un'altra manche), "fine" (basta così); niente = tempo scaduto, si va avanti da soli fino a mancheTot
    P.dopoManche = function (scelta) {
      if (P.fase !== "finemanche") return;
      if (scelta === "fine" || scelta !== "altra" && P.manche >= P.mancheTot) {
        // 🏆 la finale per tutti (online e contro i Bot): i suoi punti vanno nel totale, poi la classifica e la busta
        if (RG.finale && attivi().length) iniziaFinale();
        else chiudiPartita();
      } else P.nuovaManche();
    };
    // la classifica (chi è uscito a metà va in fondo, segnato "uscito"); poi chi vince, se è una persona, sceglie la busta
    function chiudiPartita() {
      P.lampo = null; P.exp = false; P.veloce = false; P.mist = null; P.mres = null; P.vince = null;
      var dentro = attivi().sort(function (a, b) { return b.totale - a.totale; });
      var fuori = P.giocatori.filter(function (x) { return x.via; });
      P.classifica = dentro.map(function (x) { return { id: x.id, nome: x.nome, punti: x.totale, pos: 1 + dentro.filter(function (q) { return q.totale > x.totale; }).length }; })
        .concat(fuori.map(function (x, k) { return { id: x.id, nome: x.nome, punti: x.totale, pos: dentro.length + 1 + k, uscito: true }; }));
      // ✉️ chi vince, se è una persona; a pari merito al primo posto una busta a testa, una dopo l'altra in ordine di
      // classifica (i Bot pari merito no; a 0 punti niente pari merito: sceglie solo il primo, come sempre)
      var primo = dentro[0];
      var vinc = !primo ? [] : primo.totale > 0 ? dentro.filter(function (x) { return x.totale === primo.totale && !x.bot; }) : primo.bot ? [] : [primo];
      P.buste = []; P.bustaCoda = vinc.slice(1).map(function (x) { return x.id; });
      P.bustaPari = vinc.length; P.bustaNomi = vinc.map(function (x) { return x.nome; });
      if (BUSTA && vinc.length) { iniziaBusta(vinc[0], true); spiega("buste", "fbusta"); }
      else { P.fase = "fine"; P.msg = ""; }
    }
    function nomiE(l) { return l.length > 1 ? l.slice(0, -1).join(", ") + " e " + l[l.length - 1] : l.join(""); }   // "Luca, Giulia e Bea"
    // ---- ✉️ la busta di chi vince la partita (in tutti i modi): una sola, tra 5 mescolate ----
    // (i premi si mescolano solo quando la busta si apre: prima, nello stato, ci sono solo i valori possibili, così nemmeno
    // la copia per il vice dice dov'è la busta grossa)
    function iniziaBusta(p, prima) {
      P.busta = { id: p.id, nome: p.nome, n: BUSTE.length, valori: BUSTE.map(function (v) { return P.decimo ? Math.round(v / 10) : v; }), premi: null, scelta: null, premio: 0 };
      P.turno = P.giocatori.indexOf(p);
      P.fase = "fbusta";
      P.msg = !(P.bustaPari > 1) ? "🏆 " + p.nome + " vince la partita e sceglie una busta!" :
        prima ? "🏆 Pari merito! " + nomiE(P.bustaNomi || []) + ": una busta a testa. Comincia " + p.nome + "!" : "✉️ Ora tocca a " + p.nome + ": sceglie la sua busta!";
    }
    P.finBusta = function (k) {
      k = Math.floor(+k); var B = P.busta;
      if (P.fase !== "fbusta" || !B || !(k >= 0 && k < B.n)) return false;
      B.premi = mischiaArr(B.valori.slice());
      B.scelta = k; B.premio = B.premi[k];
      (P.buste = P.buste || []).push({ id: B.id, nome: B.nome, premio: B.premio });   // (le buste aperte: chi le incassa e la classifica)
      P.fase = "fesito"; P.msg = "✉️ " + B.nome + " apre la busta " + (k + 1) + "…";
      return true;
    };
    // 🚫 la finale e la busta spente (FINALE, BUSTA): una partita ripresa a metà (salvata prima) finisce subito con la classifica
    // dei totali (i tabelloni della finale già risolti restano nel totale; una busta già aperta resta di chi l'ha aperta)
    P.finisciSenza = function () {
      var f = P.fase, poi = f === "spiega" && P.spg ? P.spg.poi : f;
      if (!FINALE && FASI_FIN.indexOf(poi) >= 0) { P.fin = null; chiudiPartita(); return true; }
      if (!BUSTA && FASI_BUSTA.indexOf(poi) >= 0) { if (poi !== "fesito") P.busta = null; P.fase = "fine"; P.msg = ""; return true; }
      return false;
    };
    P.bustaAuto = function () { var B = P.busta; if (P.fase !== "fbusta" || !B) return false; return P.finBusta(Math.floor(Math.random() * B.n)); };   // (tempo scaduto: a caso)
    P.dopoFinale = function () {
      if (P.fase !== "fesito") return;
      // a pari merito: la busta del prossimo (anche se è uscito un attimo: se torna in 20 secondi sceglie lui, se no si
      // apre a caso e la incassa quando rientra)
      while (P.bustaCoda && P.bustaCoda.length) { var p = trova(P.bustaCoda.shift()); if (p) return iniziaBusta(p); }
      P.fase = "fine"; P.msg = "";
    };

    // ---- 🏆 la finale per tutti: stessa frase, ognuno il suo tabellone e il suo tempo ----
    // P.fin = { b (1-3), ids (chi gioca la finale), g: { id: { ch (le sue lettere), scelte, voc, pen (ms tolti), ok, passo, scad,
    //   ms (in quanto l'ha risolta), punti, prove, tot, esiti, risolte } }, T (tempo del tabellone), da (ora dell'host in cui è
    //   partito il tempo), scadeL (fine della scelta delle lettere), vis (Testacoda), svela, bot (cosa faranno i Bot) }
    var GRAZIA = cfg.modo === "online" ? FIN_GRAZIA : 0;   // online la soluzione arriva un po' dopo: vale lo stesso
    function iniziaFinale() {
      P.lampo = null; P.exp = false; P.veloce = false; P.firma = null; P.mist = null; P.mres = null; P.vince = null; P.segrete = {};
      var ids = attivi().map(function (x) { return x.id; });
      P.fin = { b: 0, ids: ids, g: {}, T: 0, da: 0, scadeL: 0, vis: null, svela: false, bot: {} };
      ids.forEach(function (id) { P.fin.g[id] = { tot: 0, esiti: [], risolte: 0, ch: [] }; });
      P.frase = ""; P.cat = ""; P.rivelate = {}; P.chiamate = {}; P.ultime = [];
      P.fase = "fintro"; P.msg = "🏆 La finale! Tre tabelloni per tutti: chi risolve prima prende di più";
    }
    // la frase del tabellone (1: corta; 2, Testacoda: anche più lunga; 3: corta): la stessa per tutti
    function nuovoTabellone(b) {
      var F = P.fin, fr = pesca(b === 2 ? function (x) { return !x.l && media(x); } : corta);
      F.b = b; F.T = FIN_T[b - 1]; F.da = 0; F.scadeL = 0; F.svela = false; F.vis = null; F.bot = {};
      P.frase = fr.f; P.cat = fr.c; P.rivelate = {}; P.chiamate = {}; P.ultime = [];
      if (b === 1) FIN_DATE.forEach(function (L) { P.chiamate[L] = 1; if (occ(L)) P.rivelate[L] = 1; });
      if (b === 2) {   // Testacoda: la prima e l'ultima lettera di ogni parola
        F.vis = {}; var inizio = -1;
        P.frase.split("").concat([" "]).forEach(function (ch, k) {
          if (eLettera(ch)) { if (inizio < 0) inizio = k; return; }
          if (inizio >= 0) { F.vis[inizio] = 1; F.vis[k - 1] = 1; inizio = -1; }
        });
      }
      F.ids.forEach(function (id) { var g = F.g[id]; g.ch = b === 1 ? FIN_DATE.slice() : []; g.scelte = null; g.voc = 0; g.pen = 0; g.ok = false; g.scritta = false; g.passo = false; g.scad = false; g.ms = 0; g.punti = 0; g.prove = 0; });
    }
    // il tabellone con queste lettere scoperte (e, nel Testacoda, la prima e l'ultima di ogni parola)
    function finTab(lettere) {
      var F = P.fin, o = {}; (lettere || []).forEach(function (L) { o[L] = 1; });
      return P.frase.split("").map(function (ch, k) { return eLettera(ch) && !o[base(ch)] && !(F.vis && F.vis[k]) ? "_" : ch; }).join("");
    }
    P.finTab = finTab;
    // chi ha la frase tutta davanti (l'ha risolta, o le sue lettere la scoprono tutta): il suo tabellone NON va nella foto
    // (la vedrebbero gli altri); la frase gli arriva da sola, in un messaggio solo per lui (vedi bd)
    function finTutta(id) {
      var F = P.fin, g = F && F.g[id];
      return !!g && !!F.b && !F.svela && P.fase !== "flettere" && FASI_FIN.indexOf(P.fase) >= 0 && (g.ok || finTab(g.ch).indexOf("_") < 0);
    }
    P.finTutta = finTutta;
    function finResta(id, ora) { var F = P.fin, g = F && F.g[id]; if (!g) return 0; return F.da ? F.T - ((ora || Date.now()) - F.da) - (g.pen || 0) : F.T - (g.pen || 0); }
    P.finResta = finResta;
    function finFatto(id) { var g = P.fin.g[id], p = trova(id); return !g || !p || p.via || g.ok || g.passo || g.scad; }
    P.finFatto = finFatto;
    function grazia(id) { var p = trova(id); return p && p.bot ? 0 : GRAZIA; }
    function lettereAuto(caso) {   // le più frequenti in italiano (i Bot ne cambiano qualcuna)
      var c = FREQ_C.filter(function (L) { return FIN_DATE.indexOf(L) < 0; }), v = FREQ_V.filter(function (L) { return FIN_DATE.indexOf(L) < 0; });
      if (caso) { c = mischiaArr(c.slice(0, 6)); v = mischiaArr(v.slice(0, 2)); }
      return c.slice(0, FIN_CONS).concat(v.slice(0, FIN_VOC));
    }
    function tuttiScelto() { return P.fin.ids.every(function (id) { var p = trova(id); return !p || p.via || P.fin.g[id].scelte; }); }
    P.finInizia = function () {
      if (P.fase !== "fintro") return false;
      nuovoTabellone(1);
      P.fin.scadeL = Date.now() + T_FIN_LETTERE;
      P.fin.ids.forEach(function (id) { var p = trova(id); if (p && p.bot) P.fin.g[id].scelte = lettereAuto(true); });
      P.fase = "flettere"; P.msg = "Tabellone 1: ecco R S T L N E! Ognuno sceglie in segreto " + FIN_CONS + " consonanti e " + FIN_VOC + " vocale";
      if (tuttiScelto()) applicaScelte();
      return true;
    };
    // (parz: il tempo è finito a metà scelta; quelle che ha toccato restano, le altre sono le più frequenti)
    P.finLettere = function (id, lista, parz) {
      var g = P.fin && P.fin.g[id], p = trova(id);
      if (P.fase !== "flettere" || !g || !p || p.via || g.scelte || !Array.isArray(lista)) return false;
      var c = [], v = [];
      lista.forEach(function (L) {
        L = String(L || "").toUpperCase();
        if (FIN_DATE.indexOf(L) >= 0 || c.indexOf(L) >= 0 || v.indexOf(L) >= 0) return;
        if (CONSONANTI.indexOf(L) >= 0) c.push(L); else if (VOCALI.indexOf(L) >= 0) v.push(L);
      });
      if (parz) { FREQ_C.forEach(function (L) { if (c.length < FIN_CONS && FIN_DATE.indexOf(L) < 0 && c.indexOf(L) < 0) c.push(L); });
        FREQ_V.forEach(function (L) { if (v.length < FIN_VOC && FIN_DATE.indexOf(L) < 0 && v.indexOf(L) < 0) v.push(L); }); }
      if (c.length !== FIN_CONS || v.length !== FIN_VOC) return false;
      g.scelte = c.concat(v);
      if (tuttiScelto()) applicaScelte();
      return true;
    };
    P.finAuto = function () {   // finito il tempo per scegliere: a chi non ha scelto, le lettere più frequenti
      if (P.fase !== "flettere") return false;
      P.fin.ids.forEach(function (id) { if (!P.fin.g[id].scelte) P.fin.g[id].scelte = lettereAuto(); });
      applicaScelte(); return true;
    };
    function applicaScelte() {
      var F = P.fin;
      F.ids.forEach(function (id) { var g = F.g[id]; g.ch = FIN_DATE.concat(g.scelte || []); });
      P.fase = "frivela"; P.msg = "🥁 Ecco le vostre lettere…";
    }
    function avviaTempo() { P.fase = "ftempo"; P.fin.da = Date.now(); pianoBot(); }
    P.finVia = function () {   // il tempo comincia a scorrere (uguale per tutti; il Rubasecondi toglie secondi solo a chi sbaglia)
      if (P.fase !== "frivela") return false;
      avviaTempo(); P.msg = "⏱️ Via! " + (P.fin.T / 1000) + " secondi per risolvere";
      // (tabellone 1: a chi le sue lettere scoprono tutta la frase, è già risolta, col tempo pieno)
      var tutte = P.fin.ids.filter(function (id) { var g = P.fin.g[id]; return !finFatto(id) && finTab(g.ch).indexOf("_") < 0; });
      tutte.forEach(function (id) { risolta(id, 0, true); });
      if (tutte.length) finControlla();
      return true;
    };
    // i Bot nella finale: quando risolvono (o se non ce la fanno) secondo la bravura; nel Rubasecondi chiamano qualche lettera
    function pianoBot() {
      var F = P.fin, liv = P.difficolta, prob = { facile: 0.45, medio: 0.75, difficile: 0.92 }[liv] || 0.75,
        fr = { facile: [0.55, 0.97], medio: [0.3, 0.75], difficile: [0.12, 0.5] }[liv] || [0.3, 0.75];
      F.bot = {};
      F.ids.forEach(function (id) {
        var p = trova(id); if (!p || !p.bot) return;
        var sa = Math.random() < prob, x = { t: sa ? Math.round(F.T * (fr[0] + Math.random() * (fr[1] - fr[0]))) : null, no: null, passa: null, lettere: [] };
        if (F.b === FIN_TABELLONI) {
          var ll = mischiaArr(FREQ_C.slice(0, 10)).slice(0, 2 + Math.floor(Math.random() * 3));
          if (Math.random() < 0.7) ll.splice(1, 0, mischiaArr(FREQ_V.slice())[0]);
          x.lettere = ll.map(function (L, k) { return { t: 2200 * (k + 1) + Math.round(Math.random() * 600), L: L }; });
          if (x.t != null) x.t = Math.max(x.t, x.lettere[x.lettere.length - 1].t + 1800);
        }
        if (x.t != null) { x.t = Math.min(x.t, F.T - 600); if (Math.random() < 0.25) x.no = Math.round(x.t * (0.5 + Math.random() * 0.3)); }   // ogni tanto prima sbaglia
        else x.passa = Math.round(F.T * (0.6 + Math.random() * 0.3));   // non la sa: a un certo punto passa
        F.bot[id] = x;
      });
    }
    // il prossimo fatto dei Bot: tra quanti millisecondi (null = nessuno)
    P.finBotProssimo = function () {
      var F = P.fin; if (P.fase !== "ftempo" || !F || !F.da) return null;
      var min = null, ora = Date.now() - F.da;
      Object.keys(F.bot || {}).forEach(function (id) {
        if (finFatto(id)) return;
        var x = F.bot[id], tt = [x.no, x.t, x.passa].concat(x.lettere.filter(function (l) { return !l.f; }).map(function (l) { return l.t; }));
        tt.forEach(function (t) { if (t != null && (min == null || t < min)) min = t; });
      });
      return min == null ? null : Math.max(0, min - ora);
    };
    P.finBotAgisci = function () {
      var F = P.fin; if (P.fase !== "ftempo" || !F || !F.da) return false;
      var ora = Date.now() - F.da, fatto = false;
      Object.keys(F.bot || {}).forEach(function (id) {
        var x = F.bot[id];
        function puo() { return P.fase === "ftempo" && !finFatto(id); }
        x.lettere.forEach(function (l) { if (!l.f && l.t <= ora && puo()) { l.f = 1; if (P.finLettera(id, l.L)) fatto = true; } });
        if (x.no != null && x.no <= ora && puo()) { x.no = null; P.finSoluzione(id, "?"); fatto = true; }
        if (x.t != null && x.t <= ora && puo()) { x.t = null; P.finSoluzione(id, P.frase); fatto = true; }
        if (x.passa != null && x.passa <= ora && puo()) { x.passa = null; P.finPassa(id); fatto = true; }
      });
      return fatto;
    };
    P.finSoluzione = function (id, testo) {
      var F = P.fin, g = F && F.g[id], ora = Date.now();
      if (P.fase !== "ftempo" || !g || finFatto(id)) return false;
      if (finResta(id, ora) + grazia(id) <= 0) { g.scad = true; finControlla(); return true; }
      if (solo(testo) === solo(P.frase)) { risolta(id, ora - F.da); g.scritta = true; }   // (scritta: la frase ce l'ha già sul telefono)
      else { g.prove++; ev("fino", id); }   // (niente penalità: si riprova finché c'è tempo)
      return true;
    };
    // risolta: 500 + 1.000 × il tempo che restava / il tempo del tabellone, arrotondato a 50 (da 500 a 1.500)
    function risolta(id, usati, quieto) {
      var F = P.fin, g = F.g[id], p = trova(id), r = Math.max(0, Math.min(F.T, F.T - usati - (g.pen || 0)));
      g.ok = true; g.ms = Math.max(0, Math.round(usati));
      g.punti = Math.round((FIN_BASE + FIN_BONUS * r / F.T) / 50) * 50;
      g.tot += g.punti; g.risolte++; g.esiti[F.b - 1] = g.punti; p.totale += g.punti;
      ev("finok", id);
      P.msg = "✅ " + p.nome + " l'ha risolta in " + secTx(g.ms) + "! +" + fmtN(g.punti);
      if (!quieto) finControlla();
    }
    P.finPassa = function (id) {
      var g = P.fin && P.fin.g[id]; if (P.fase !== "ftempo" || !g || finFatto(id)) return false;
      g.passo = true; finControlla(); return true;
    };
    // 🕵️ Rubasecondi: si chiamano lettere (consonanti a volontà, una vocale); una lettera che non c'è toglie 3 secondi a chi l'ha chiamata
    P.finLettera = function (id, L) {
      var F = P.fin, g = F && F.g[id], ora = Date.now(); L = String(L || "").toUpperCase();
      if (P.fase !== "ftempo" || !g || F.b !== FIN_TABELLONI || finFatto(id) || !/^[A-Z]$/.test(L) || g.ch.indexOf(L) >= 0) return false;
      var voc = VOCALI.indexOf(L) >= 0; if (voc && g.voc >= 1) return false;
      if (finResta(id, ora) + grazia(id) <= 0) { g.scad = true; finControlla(); return true; }
      if (voc) g.voc++;
      g.ch.push(L);
      if (occ(L)) { if (finTab(g.ch).indexOf("_") < 0) risolta(id, ora - F.da); return true; }   // tutte le lettere fuori: è risolta
      g.pen += FIN_RUBA; ev("ruba", id);
      if (finResta(id, ora) <= 0) { g.scad = true; finControlla(); }
      return true;
    };
    // finito il tempo di qualcuno: chi non ha risolto è fuori da questo tabellone
    P.finTempo = function () {
      var F = P.fin; if (P.fase !== "ftempo" || !F) return false;
      var ora = Date.now(), cambia = false;
      F.ids.forEach(function (id) { if (!finFatto(id) && finResta(id, ora) + grazia(id) <= 0) { F.g[id].scad = true; cambia = true; } });
      if (cambia) finControlla();
      return cambia;
    };
    // tra quanti millisecondi scade il tempo del prossimo (con la tolleranza della rete); null = hanno finito tutti
    P.finProssimaScadenza = function () {
      var F = P.fin; if (P.fase !== "ftempo" || !F) return null;
      var min = null, ora = Date.now();
      F.ids.forEach(function (id) { if (finFatto(id)) return; var r = finResta(id, ora) + grazia(id); if (min == null || r < min) min = r; });
      return min == null ? null : Math.max(0, min);
    };
    function finControlla() {
      var F = P.fin; if (P.fase !== "ftempo") return;
      // le persone hanno finito: i Bot non si aspettano (risolvono quando l'avrebbero fatto, o passano)
      if (F.ids.every(function (id) { var p = trova(id); return !p || p.bot || finFatto(id); })) chiudiBot();
      if (F.ids.every(finFatto)) finFineTab();
    }
    // (le lettere del Rubasecondi che il Bot avrebbe chiamato prima di risolvere contano lo stesso: quelle che non ci sono
    // gli tolgono i loro 3 secondi, come se il tabellone fosse andato avanti)
    function chiudiBot() {
      var F = P.fin;
      F.ids.forEach(function (id) {
        var p = trova(id), x = (F.bot || {})[id], g = F.g[id]; if (!p || !p.bot || finFatto(id)) return;
        if (x && x.t != null) (x.lettere || []).forEach(function (l) {
          if (l.f || l.t > x.t || g.ch.indexOf(l.L) >= 0) return;
          var voc = VOCALI.indexOf(l.L) >= 0; l.f = 1;
          if (voc && g.voc >= 1) return;
          if (voc) g.voc++;
          g.ch.push(l.L); if (!occ(l.L)) g.pen += FIN_RUBA;
        });
        if (x && x.t != null && F.T - x.t - (g.pen || 0) > 0) { var t = x.t; x.t = null; risolta(id, t, true); } else g.passo = true;
      });
    }
    function finFineTab() {
      var F = P.fin;
      F.svela = true;
      F.ids.forEach(function (id) { var g = F.g[id]; if (g.esiti[F.b - 1] == null) g.esiti[F.b - 1] = 0; });
      CONSONANTI.concat(VOCALI).forEach(function (L) { P.rivelate[L] = 1; });
      var chi = F.ids.filter(function (id) { return F.g[id].ok; }).sort(function (a, b) { return F.g[a].ms - F.g[b].ms; });
      P.fase = "fcambio";
      P.msg = (chi.length ? "✅ " + chi.map(function (id) { return trova(id).nome + " in " + secTx(F.g[id].ms); }).join(", ") : "Nessuno l'ha risolta") +
        (F.b < FIN_TABELLONI ? " · ora il tabellone " + (F.b + 1) + ": " + FIN_NOMI[F.b] : " · la finale è finita!");
    }
    P.dopoCambio = function () {
      if (P.fase !== "fcambio") return;
      var F = P.fin;
      if (F.b < FIN_TABELLONI) {
        nuovoTabellone(F.b + 1); avviaTempo();
        P.msg = F.b === 2 ? "🔤 Testacoda: la prima e l'ultima lettera di ogni parola. " + (F.T / 1000) + " secondi!" :
          "🕵️ Rubasecondi: chiama le lettere che vuoi (una vocale), ma ogni lettera che non c'è ti costa 3 secondi!";
        return;
      }
      // finita la finale. Il contatore «finali» (nelle statistiche della partita, oggi senza trofeo): +1 a chi ha risolto
      // almeno 2 tabelloni su 3 (prima contava la finale vinta da soli: ora la giocano tutti)
      F.ids.forEach(function (id) { var p = trova(id); if (p && F.g[id].risolte >= 2) p.stat.finali++; });
      chiudiPartita();
    };

    P.esce = function (id, sparito) {
      P.giocatori.forEach(function (x, i) {
        if (x.id !== id || x.via) return;
        x.via = true; x.sparito = !!sparito;
        if (!sparito) { x.soldi = 0; x.jolly = 0; }
        var L = P.lampo;
        if (P.fase === "lampo" && L) {   // la frase lampo: chi esce non conta più
          L.cand = L.cand.filter(function (c) { return c.id !== id; });
          if (L.chi === id) lampoFuori(id, "👋 " + x.nome + " ha lasciato la partita.");
          else if (!attivi().some(function (y) { return !L.fuori[y.id]; })) lampoChiudi(null, "Nessuno l'ha indovinata: si gioca senza premio.");
          return;
        }
        // la finale: chi esce non blocca gli altri (se era l'ultimo che mancava, il tabellone finisce)
        if (P.fin && FASI_FIN.indexOf(P.fase) >= 0) { if (P.fase === "flettere" && tuttiScelto()) applicaScelte(); else if (P.fase === "ftempo") finControlla(); return; }
        if (P.busta && P.fase === "fbusta" && P.busta.id === id) { P.bustaAuto(); return; }   // (chi vince esce prima di scegliere: busta a caso)
        if (i === P.turno && ["gira", "consonante", "vocale", "risolvi", "sceltaexp", "express", "vlettera", "vdecidi", "mistero"].indexOf(P.fase) >= 0) { P.msg = "👋 " + x.nome + " ha lasciato la partita."; prossimo(); }
        // (se esce mentre la ruota gira, il turno passa quando si ferma: vedi dopoGiro)
      });
    };
    // chi era stato tolto (telefono spento più di 20 secondi) e torna: tiene il totale e rientra nel giro
    P.torna = function (id) {
      var ok = false;
      P.giocatori.forEach(function (x) { if (x.id === id && x.via) { x.via = false; if (!x.sparito) { x.soldi = 0; x.jolly = 0; } x.sparito = false; ok = true; if (["finemanche", "lampofine"].indexOf(P.fase) < 0 && FASI_FIN.indexOf(P.fase) < 0 && FASI_BUSTA.indexOf(P.fase) < 0) P.msg = "👋 " + x.nome + " è di nuovo in gioco!"; } });
      return ok;
    };
    // la foto: MAI la frase vera (solo coperta), finché non è risolta
    P.vista = function () {
      var tp = P.giocatori[P.turno], f = P.fase, L = P.lampo, spg = f === "spiega" && P.spg ? P.spg : null, inLampo = !!L && (f === "lampo" || f === "lampofine" || !!spg && spg.poi === "lampo");
      var piena = f === "finemanche" || f === "fine" || FASI_BUSTA.indexOf(f) >= 0, inFin = !!P.fin && FASI_FIN.indexOf(f) >= 0;
      var v = { fase: f, manche: P.manche, mancheTot: P.mancheTot, cat: inLampo ? L.cat : P.cat,
        // (la finale: il tabellone «di base», uguale per tutti; quello di ognuno sta in fin.g, la frase vera solo quando il tabellone è finito)
        tab: spg && (spg.poi === "lampo" || spg.poi === "fbusta") ? "" : inLampo ? P.lampoTab() : piena ? P.frase : inFin ? (P.fin.svela ? P.frase : finTab(P.fin.b === 1 ? FIN_DATE : [])) : coperta(P.frase, P.rivelate),
        chiamate: inLampo ? [] : Object.keys(P.chiamate), ultime: inLampo ? [] : P.ultime.slice(), turno: tp ? tp.id : null, spicchio: P.spicchio, angolo: P.angolo, giroN: P.giroN, giroMs: P.giroMs || T_GIRO, giroDir: P.giroDir || 1, msg: P.msg, ev: P.ev,
        puo: tp ? P.puo() : null, indietro: f === "risolvi" && !P.annullato && !P.veloce, cons: P.consonantiNascoste(), voc: P.vocaliNascoste(), vince: P.vince, classifica: P.classifica,
        statFine: P.classifica ? P.giocatori.reduce(function (a, x) { a[x.id] = x.stat; return a; }, {}) : null,
        regole: RG, cruci: P.cruci && !inLampo && !inFin ? 1 : undefined, veloce: P.veloce || undefined, velValore: P.velValore || undefined, exp: P.exp || undefined, expTot: P.exp ? P.expTot : undefined, decimo: P.decimo || undefined,
        lock: Object.keys(P.segrete || {}).length ? Object.keys(P.segrete) : undefined,
        mist: P.mist || undefined, mres: f === "mrivela" && P.mres ? { id: P.mres.id, vinto: P.mres.vinto } : undefined, firma: inLampo || P.firma == null ? undefined : P.firma,
        giocatori: P.giocatori.map(function (x) { return { id: x.id, nome: x.nome, bot: x.bot, totale: x.totale, soldi: x.soldi, jolly: x.jolly, via: x.via || undefined }; }) };
      if (spg) v.spg = { t: spg.t, n: spg.n, ms: spg.ms, corta: spg.corta || undefined, prima: spg.prima || undefined, chi: spg.chi, poi: spg.poi, mist: P.mist ? 1 : undefined, firma: P.firma != null ? P.firma : undefined, busta: P.busta ? P.busta.nome : undefined };
      if (inLampo) v.lampo = { n: L.n, tot: L.pos.length, chi: L.chi, fuori: Object.keys(L.fuori), vince: L.vince, prove: L.prove, k: P.manche + (L.tri ? "t" + L.tri.n : "") + (L.bis ? "b" : ""), poi: L.poi || undefined,
        tipo: L.tipo || "classica", tri: L.tri ? { n: L.tri.n, di: L.tri.di } : undefined, ok: L.ok ? L.ok.slice() : undefined, parole: L.parole || undefined };
      if (P.fin) {
        // per ognuno: il SUO tabellone (solo le sue lettere; chi ha risolto non lo vede scoperto qui: la frase la sa solo lui),
        // come sta andando e il tempo che gli resta in millisecondi (mai le ore dei telefoni)
        var F = P.fin, ora = Date.now(), gv = {};
        F.ids.forEach(function (id) {
          var g = F.g[id]; if (!g) return;
          var x = { tot: g.tot, esiti: g.esiti.slice(), risolte: g.risolte };
          if (inFin && F.b) {
            var mie = f === "flettere" ? FIN_DATE : g.ch;
            if (!F.svela) x.tab = finTutta(id) ? finTab(F.b === 1 ? FIN_DATE : []) : finTab(mie);   // (frase tutta scoperta: il tabellone di base)
            x.ch = mie.join(""); x.ok = g.ok || undefined; x.passo = g.passo || undefined; x.scad = g.scad || undefined; x.scelto = !!g.scelte || undefined;
            if (g.ok) { x.ms = g.ms; x.punti = g.punti; }
            if (F.b === FIN_TABELLONI) { x.voc = g.voc; x.pen = g.pen; }
            if (f === "ftempo" && !finFatto(id)) x.resta = Math.max(0, Math.round(finResta(id, ora)));
          }
          gv[id] = x;
        });
        v.fin = { b: F.b, T: F.T, svela: F.svela || undefined, g: gv, rip: F.rip || undefined,
          restaL: f === "flettere" ? Math.max(0, F.scadeL - ora) : undefined, restaB: f === "ftempo" && F.da ? Math.max(0, Math.round(F.T - (ora - F.da))) : undefined };
      }
      if (P.busta) {
        var B = P.busta, aperta = f === "fesito" || f === "fine";
        v.busta = { id: B.id, nome: B.nome, n: B.n || BUSTE.length, scelta: B.scelta, premio: aperta ? B.premio : undefined, premi: aperta && B.premi ? B.premi.slice() : undefined,
          pari: P.bustaPari > 1 ? P.bustaPari : undefined, dopo: P.bustaCoda && P.bustaCoda.length ? P.bustaCoda.slice() : undefined };
      }
      if (P.buste && P.buste.length) v.buste = P.buste.map(function (x) { return { id: x.id, nome: x.nome, premio: x.premio }; });
      return v;
    };
    return P;
  }

  // =========================================================
  //  BOT
  // =========================================================
  // I bot NON sbirciano la frase: vedono il tabellone come tutti e "conoscono" una parte delle frasi
  // (il Facile poche, il Difficile quasi tutte). Con quello che vedono cercano le frasi che ci stanno.
  var CONOSCE = { facile: 30, medio: 50, difficile: 70 };
  function conosce(nomeBot, frase, liv) {
    var s = nomeBot + "|" + frase, h = 7;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return Math.abs(h) % 100 < (CONOSCE[liv] || 50);
  }
  function candidati(P, nomeBot, liv) {
    var tab = coperta(P.frase, P.rivelate), n = tab.length;
    // con il tabellone quasi vuoto non si riconosce niente (servono un po' di lettere)
    var tot = solo(P.frase).length, noti = solo(tab.replace(/_/g, "")).length;
    if (!tot || noti / tot < ({ facile: 0.35, medio: 0.25, difficile: 0.15 }[liv] || 0.25)) return [];
    return frasi().filter(function (x) {
      var f = String(x.f).toUpperCase();
      if (x.c !== P.cat || f.length !== n) return false;
      for (var i = 0; i < n; i++) {
        var a = tab.charAt(i), b = f.charAt(i);
        if (a === "_") { if (!eLettera(b) || P.chiamate[base(b)]) return false; }
        else if (a !== b) return false;
      }
      return conosce(nomeBot, f, liv);
    });
  }
  // 🧩 quanto tempo per scrivere tutto il cruciverba (online): 30 s + 2,5 s a casella coperta, almeno quanto una frase, al massimo 2 minuti
  function tempoCruci(tab) { var n = (String(tab || "").match(/_/g) || []).length; return Math.max(T_RISOLVI, Math.min(CRUCI_T_MAX, CRUCI_T_BASE + CRUCI_T_CASELLA * n)); }
  function quotaNota(P) { var tot = solo(P.frase).length, noti = solo(coperta(P.frase, P.rivelate).replace(/_/g, "")).length; return tot ? noti / tot : 0; }
  var BASTA = { facile: 0.65, medio: 0.5, difficile: 0.4 }, SOGLIA = { facile: 0.85, medio: 0.75, difficile: 0.65 }, LEGGE = { facile: 0.7, medio: 0.85, difficile: 0.95 };
  function provaBot(P, cand, liv) {   // la soluzione che il bot scrive quando ci prova
    if (cand.length) return cand[Math.floor(Math.random() * cand.length)].f;
    return Math.random() < (LEGGE[liv] || 0.85) ? P.frase : "SBAGLIATA";
  }
  function decidiBot(P, liv) {
    var p = P.giocatori[P.turno], puo = P.puo(), quota = quotaNota(P);
    var cand = candidati(P, p.nome, liv);
    // sa la frase (ne conosce una sola che ci sta): risolve quando ha visto abbastanza
    if (cand.length === 1 && (quota >= (BASTA[liv] || 0.5) || (!puo.gira && !puo.compra))) return { a: "risolvi", testo: cand[0].f };
    // tabellone quasi pieno: ci prova lo stesso (si legge quasi tutto, come farebbe chiunque)
    if (quota >= (SOGLIA[liv] || 0.75) || (!puo.gira && !puo.compra)) return { a: "risolvi", testo: provaBot(P, cand, liv) };
    if (puo.compra && (!puo.gira || (p.soldi >= 1500 && Math.random() < 0.35))) return { a: "compra" };
    if (puo.gira) return { a: "gira" };
    return { a: "risolvi", testo: "SBAGLIATA" };
  }
  // l'Express: lo prende chi ha coraggio (e solo se restano consonanti)
  function prendeExpress(P, liv) { return P.consonantiNascoste() >= 2 && Math.random() < ({ facile: 0.3, medio: 0.5, difficile: 0.65 }[liv] || 0.5); }
  function decidiExpress(P, liv) {
    var p = P.giocatori[P.turno], quota = quotaNota(P), cand = candidati(P, p.nome, liv);
    if (cand.length === 1 && quota >= (BASTA[liv] || 0.5) - 0.1) return { a: "risolvi", testo: cand[0].f };
    if (quota >= (SOGLIA[liv] || 0.75)) return { a: "risolvi", testo: provaBot(P, cand, liv) };
    if (P.consonantiNascoste() > 0) { var L = letteraBot(P, liv, CONSONANTI, FREQ_C); if (L) return { a: "lettera", L: L }; }
    if (P.puo().compra) return { a: "compra" };
    return { a: "risolvi", testo: provaBot(P, cand, liv) };
  }
  // ❓ il Mistero: il Bot lo apre solo se è indietro in classifica (qualcuno ha un totale più alto del suo)
  function apreMistero(P) {
    var p = P.giocatori[P.turno];
    return P.giocatori.some(function (x) { return x !== p && !x.via && x.totale > p.totale; });
  }
  // il round veloce: nei 5 secondi risolve solo se la sa o se si legge quasi tutto
  function decidiVeloce(P, liv) {
    var p = P.giocatori[P.turno], quota = quotaNota(P), cand = candidati(P, p.nome, liv);
    if (cand.length === 1 && quota >= (BASTA[liv] || 0.5) - 0.1) return cand[0].f;
    if (quota >= (SOGLIA[liv] || 0.75)) return provaBot(P, cand, liv);
    return null;
  }
  // la lettera: chi ragiona sceglie quella che sta nelle frasi possibili, se no va per frequenza in italiano
  function letteraBot(P, liv, lista, freq) {
    var p = P.giocatori[P.turno];
    var libere = freq.filter(function (L) { return lista.indexOf(L) >= 0 && !P.chiamate[L]; });
    if (!libere.length) return null;
    var ragiona = { facile: 0.3, medio: 0.65, difficile: 0.9 }[liv] || 0.65;
    if (Math.random() < ragiona) {
      var cand = candidati(P, p.nome, liv), meglio = null, max = 0;
      libere.forEach(function (L) {
        var n = cand.filter(function (x) { return solo(x.f).indexOf(L) >= 0; }).length;
        if (n > max) { max = n; meglio = L; }
      });
      if (meglio) return meglio;
    }
    if (liv === "facile") return libere[Math.floor(Math.random() * Math.min(libere.length, 8))];
    if (liv === "medio") return libere[Math.floor(Math.random() * Math.min(libere.length, 3))];
    return libere[0];
  }

  // =========================================================
  //  SUONI (niente vibrazione: vibra solo quando tocchi tu)
  // =========================================================
  function bip(f, dur, tipo, vol, ritardo) {
    var ctx = SG.audioCtx && SG.audioCtx(); if (!ctx) return;
    try {
      var t0 = ctx.currentTime + (ritardo || 0), o = ctx.createOscillator(), gg = ctx.createGain();
      o.type = tipo || "triangle"; o.frequency.setValueAtTime(f, t0);
      gg.gain.setValueAtTime(0.0001, t0); gg.gain.exponentialRampToValueAtTime(vol || 0.08, t0 + 0.01); gg.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(gg); gg.connect(ctx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) {}
  }
  function suonoGiro() { for (var k = 0; k < 18; k++) bip(900, 0.03, "square", 0.025, k * 0.06 + k * k * 0.004); }
  // la curva con cui la ruota rallenta (la stessa della transizione: cubic-bezier(.12,.7,.18,1))
  // quanto dura un giro (tutta la fase): più gradi = più lungo, con la coda lenta che mette l'ansia
  function durataGiro(gradi, bot) {
    // 🤖 (19 nov 2026, il proprietario: «giri dei Bot più corti») il giro lungo con la suspense è per le persone; i Bot girano in fretta
    if (bot) return Math.round(Math.max(3600, Math.min(5200, 2800 + Math.abs(gradi) * 3.6)));
    return Math.round(Math.max(4600, Math.min(8200, 3500 + Math.abs(gradi) * 7)));   // (27 nov 2026: pochi giri, frenata lunga e continua)
  }   // (14 nov 2026: un po' più lunga, per la suspense del finale)
  function curvaGiro(x) {
    var a = 0, b = 1, s = x;
    function bx(t) { return 3 * (1 - t) * (1 - t) * t * 0.12 + 3 * (1 - t) * t * t * 0.18 + t * t * t; }
    for (var k = 0; k < 22; k++) { s = (a + b) / 2; if (bx(s) < x) a = s; else b = s; }
    return 3 * (1 - s) * (1 - s) * s * 0.7 + 3 * (1 - s) * s * s + s * s * s;
  }
  function suonoGiroVero(da, a, dur) {
    var ultimo = null, tPrec = -1000, n = 0;
    for (var ms = 0; ms <= dur && n < 90; ms += 6) {
      var k = Math.floor((da + (a - da) * curvaGiro(ms / dur)) / 15);
      if (ultimo === null) { ultimo = k; continue; }
      if (k !== ultimo) { ultimo = k; if (ms - tPrec >= 42) { bip(1650, 0.022, "square", 0.028, ms / 1000); tPrec = ms; n++; } }
    }
  }
  // 🔤 (27 nov 2026, il proprietario: «tessere come in TV che si accendono una alla volta col suono») un «ding» per ogni tessera, nello
  // stesso momento in cui si accende (passoTessere: lo stesso passo dell'animazione del tabellone)
  function passoTessere(n) { return n > 10 ? 0.12 : n > 5 ? 0.22 : 0.34; }
  function suonoLettera(n) { var p = passoTessere(n); for (var k = 0; k < Math.min(n, 14); k++) { bip(1046, 0.2, "triangle", 0.08, k * p); bip(2093, 0.12, "sine", 0.03, k * p); } }   // un "ding" per casella
  function suonoNo() { bip(220, 0.35, "sawtooth", 0.05); }
  function suonoVinto() { [523, 659, 784, 1046].forEach(function (f, k) { bip(f, 0.25, "triangle", 0.09, k * 0.12); }); }
  function suonoCampanella() { [1568, 2093, 1568, 2093].forEach(function (f, k) { bip(f, 0.22, "triangle", 0.07, k * 0.11); }); }   // din-din-din: frase lampo!
  function suonoTic() { bip(1760, 0.06, "triangle", 0.04); }   // una lettera della frase lampo
  function suonoBuzzer() { bip(155, 0.45, "sawtooth", 0.09); bip(207, 0.45, "square", 0.05); }   // "Prenoto!"
  function suonoTreno() { bip(587, 0.32, "triangle", 0.08); bip(740, 0.32, "triangle", 0.08); bip(880, 0.45, "triangle", 0.08, 0.34); bip(1109, 0.45, "triangle", 0.06, 0.34); }   // il fischio dell'Express
  function suonoMistero() { [784, 740, 698, 659].forEach(function (f, k) { bip(f, 0.22, "sine", 0.07, k * 0.14); }); }   // ❓ la musichetta del Mistero
  function suonoVeloce() { for (var k = 0; k < 8; k++) bip(500 + k * 120, 0.06, "square", 0.03, k * 0.05); }

  // =========================================================
  //  LA PARTITA SU QUESTO TELEFONO: contro il computer, sullo stesso telefono, oppure host online
  // =========================================================
  function regoleDa(im) { im = im || {}; return { prenota: im.prenota !== false, express: im.express !== false, veloce: im.veloce !== false, finale: FINALE && im.finale !== false,
    mistero: im.mistero !== false, cruci: im.cruci !== false, frasi: im.frasi === "nostre" ? "nostre" : "gioco" }; }
  function partita(t, modo) {
    var online = modo === "online";
    if (online && !(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var imp = t.impostazioni || {}, liv = imp.difficolta || "medio", mancheTot = Math.max(1, Math.min(6, Math.floor(+imp.manche || 4))), reg = regoleDa(imp);
    var nome = (t.giocatori && t.giocatori[0]) || (t.nomeProfilo && t.nomeProfilo()) || "Tu";
    var IO = t.mioId || "host";   // io che tengo la partita ("host", o l'amico che ha preso il posto dell'host)
    var posti = [];   // chi gioca: { id, nome, bot, omino }
    var guarda = [];  // nella Sala: chi non è stato scelto per giocare ({ id, nome }): guarda la partita
    var H = { fase: online ? "lobby" : "gioco", codice: "…", pronta: !online, omini: {}, gameId: "" };
    // un bot del gruppo fisso col suo nome e il suo avatar (va anche in H.omini: così lo vedono uguale tutti i telefoni)
    function nuovoBot(salta) {
      var escludi = posti.filter(function (p) { return p !== salta; }).map(function (p) { return p.bot ? p.botId : p.nome; })
        .concat(guarda.map(function (g) { return g.nome; }));
      var b = prendiBot(liv, escludi), n = b ? b.nome : "Bot " + (posti.length + 1);
      var p = { id: "bot-" + (b ? b.id : Math.random().toString(36).slice(2, 7)), botId: b ? b.id : null, nome: n, bot: true,
        omino: (b && b.omino) || (window.SGOmino ? SGOmino.casuale(n) : null) };
      H.omini[p.id] = p.omino;
      return p;
    }
    function aggiungiBot() { posti.push(nuovoBot(null)); }
    // cambiata la bravura in saletta: alla ruota vanno i bot di quel livello (stessi posti)
    function rifaiBot() {
      posti.forEach(function (p, i) { if (!p.bot) return; delete H.omini[p.id]; posti[i] = nuovoBot(p); });
      if (rete) rete.inviaVeloce({ t: "omini", omini: H.omini });
    }
    if (modo === "telefono") {
      var PR = window.SGCuore && SGCuore.prepara;   // (22 dic 2026: i gettoni scelti in «Prepariamo la partita»; prima ne comparivano altri)
      (t.giocatori || []).slice(0, MAX).forEach(function (n, i) { posti.push({ id: "p" + i, nome: n, omino: PR && PR.gettoneScelto && PR.gettoneScelto(n, i) || (window.SGOmino ? SGOmino.casuale(n) : null) }); });
      while (posti.length < 2) aggiungiBot();
    } else {
      posti.push({ id: IO, nome: nome, omino: t.mioOmino ? t.mioOmino(nome) : null });
      if (!online) { var nb = Math.max(1, Math.min(MAX - 1, Math.floor(+imp.avversari || 2))); for (var b = 0; b < nb; b++) aggiungiBot(); }
    }
    posti.forEach(function (p) { if (p.omino) H.omini[p.id] = p.omino; });   // (22 dic 2026: tutti, non solo il primo: sullo stesso telefono gli altri avevano un gettone a caso)
    var P = null, rete = null, tBot = null, tTempo = null, tFase = null, tLampo = null, tWin = null, tBotL = [];
    // online, la partita di prima (l'host ha ricaricato la pagina o riaperto l'app: t.ripresa): stessa frase, stesse
    // lettere, stessi soldi, tocca a chi toccava (vedi riprendi). Gli amici si aspettano ("attesi") e rientrano da soli;
    // chi non torna entro 10 secondi esce
    var R0 = online && t.ripresa && t.ripresa.stato, ripresa = !!(R0 && R0.P && (R0.fase === "gioco" || R0.fase === "fine")), attesi = {}, tAttesi = null;
    if (ripresa) {
      mancheTot = R0.mancheTot || mancheTot; liv = R0.liv || liv; reg = R0.reg || reg; guarda = R0.guarda || [];
      H.omini = R0.omini || H.omini;
      posti = (R0.posti || []).map(function (p) { return Object.assign({}, p, { omino: H.omini[p.id] || null }); });
      P = creaPartita(posti, mancheTot, { modo: modo, difficolta: liv, prenota: reg.prenota, express: reg.express, veloce: reg.veloce, finale: reg.finale, decimo: !!R0.P.decimo,
        mistero: reg.mistero, cruci: reg.cruci, frasi: reg.frasi, amica: amica, visteAmici: function () { return H.visteAmici; } });
      Object.keys(R0.P).forEach(function (k) { if (typeof P[k] !== "function" && k !== "regole" && k !== "spicchi") P[k] = R0.P[k]; });
      P.spicchi = spicchiDi(P.regole.express, P.mist);   // (❓ lo spicchio Mistero c'è ancora, o è già stato aperto)
      P.giocatori.forEach(function (g) { g.omino = H.omini[g.id] || null; if (!g.bot && g.id !== IO && !g.via) attesi[g.id] = 1; });
      H.fase = R0.fase; H.gameId = R0.gameId || ""; H.giocate = R0.giocate || 1; H.risultato = !!R0.risultato; H.pagato = +R0.pagato || 0;
      if (window.__RUOTA) { window.__RUOTA.ultima = P; window.__RUOTA.H = H; }   // (per le prove: la partita ripresa)
    }
    H.mosse = 0;        // cresce a ogni mossa vera: il tempo per decidere riparte solo allora
    H.kFase = "";       // per quale momento è partito il timer dei momenti che vanno avanti da soli
    H.kTempo = ""; H.scade = 0;   // il tempo per decidere: per chi e fino a quando
    H.kLampo = ""; H.risposta = {}; H.botSoglia = {}; H.segVisto = {};
    H.visteAmici = {};   // le frasi già viste da chi gioca con me (online: le manda ognuno quando entra; solo qui, mai nella foto)   // frase lampo: il timer della prossima lettera, cosa scrivono i bot
    H.pronti = { k: "", ids: [] }; H.fineFase = 0;   // «⏩ Avanti» a fine manche: chi l'ha toccato (per quella manche)
    // ✍️ le frasi mandate da chi guarda: restano SOLO qui (mai nella foto) finché non escono; { id, nome, c, f }
    H.coda = []; H.nomi = {}; H.nostreUsate = {};
    if (ripresa) {   // ✍️ ⏩ le frasi degli amici (solo su questo telefono: mai al vice) e chi aveva già toccato «Avanti»
      var Q = t.ripresa.soloQui || {};
      H.coda = Q.coda || []; H.nomi = Q.nomi || {}; H.nostreUsate = Q.nostreUsate || {}; H.visteAmici = Q.visteAmici || {};
      if (P) P.segrete = Q.segrete || {};   // (il vice che prende la partita non le ha: le segrete di questa manche si perdono)
      H.nostre = reg.frasi === "nostre" ? leggiNostre() : [];
      if (R0.pronti) H.pronti = R0.pronti;
    }

    function fermaTempo() { clearTimeout(tTempo); tTempo = null; H.scade = 0; H.kTempo = ""; }
    function fermaBotLampo() { tBotL.forEach(clearTimeout); tBotL = []; H.botAspetta = {}; }
    function fermaLampo() { clearTimeout(tLampo); clearTimeout(tWin); tLampo = tWin = null; H.kLampo = ""; fermaBotLampo(); }
    function ferma() { clearTimeout(tBot); clearTimeout(tFase); tBot = tFase = null; H.kFase = ""; fermaTempo(); fermaLampo(); fermaFin(); }
    // 🏆 la finale per tutti: l'orologio di chi finisce il tempo per primo (con la tolleranza della rete) e i Bot
    var tFin = null, tFinBot = null, tFinRic = null;
    function fermaFin() { clearTimeout(tFin); clearTimeout(tFinBot); clearInterval(tFinRic); tFin = tFinBot = tFinRic = null; }
    function cicloFin() {
      fermaFin();
      var F = P.fin; if (!F) return;
      // (online la partita si ricorda ogni 2 secondi: se ricarico, il tempo che restava a ognuno è quello di quel momento)
      if (online) tFinRic = setInterval(function () { if (P && (P.fase === "ftempo" || P.fase === "flettere")) ricorda(); }, 2000);
      if (P.fase === "flettere") {   // 10 secondi per scegliere le lettere (finisce prima, se hanno scelto tutti)
        tFin = setTimeout(function () { tFin = null; if (P.finAuto()) { H.mosse++; dopo(); } }, Math.max(0, F.scadeL + (online ? FIN_GRAZIA : 0) - Date.now()));
        return;
      }
      var ps = P.finProssimaScadenza();
      if (ps != null) tFin = setTimeout(function () { tFin = null; if (P.finTempo()) { H.mosse++; dopo(); } else cicloFin(); }, ps + 30);
      var pb = P.finBotProssimo();
      if (pb != null) tFinBot = setTimeout(function () { tFinBot = null; if (P.finBotAgisci()) { H.mosse++; dopo(); } else cicloFin(); }, pb + 20);
    }
    function vm() {
      if (H.fase !== "gioco" && H.fase !== "fine") return { fase: H.fase, codice: H.codice, pronta: H.pronta, mancheTot: mancheTot, gameId: H.gameId, modo: modo, difficolta: liv, regole: reg,
        giocatori: posti.map(function (p) { return { id: p.id, nome: p.nome, bot: !!p.bot }; }), guarda: guarda.slice(), piuBot: posti.length + mancano() < MAX };
      var v = P.vista(); v.guarda = guarda.slice(); v.fase = H.fase === "fine" ? "fine" : v.fase; v.codice = H.codice; v.giocoFase = H.fase; v.sigla = H.sigla || false;
      v.gameId = H.gameId; v.modo = modo; v.difficolta = liv;
      // il riepilogo di fine manche: quanto manca (in millisecondi) e chi ha toccato «⏩ Avanti»
      if (H.fase === "gioco" && P.fase === "spiega") { v.kAv = kAv(); v.pronti = prontiVeri(); v.servono = online ? servono() : 1; v.restaFase = Math.max(0, H.fineFase - Date.now()); }
      if (H.fase === "gioco" && P.fase === "finemanche") {   // 🏁 un'altra manche o fine partita? (online: chi decide, quanto manca e cosa ha scelto)
        v.kAv = kAv(); if (H.scelta && H.scelta.k === v.kAv) v.scelta = H.scelta.c;
        if (online) { v.decide = nome; v.restaFase = Math.max(0, H.fineFase - Date.now()); }
      }
      if (reg.frasi === "nostre") v.coda = H.coda.map(function (x) { return x.id; });   // (solo CHI ha una frase in coda, mai la frase)
      // il tempo che resta a chi deve toccare (in millisecondi: gli orologi dei telefoni non sono uguali) e quanto era in tutto
      if (H.scade && H.fase === "gioco") { v.resta = Math.max(0, H.scade - Date.now()); v.tempoTot = H.tempoTot; v.kTempo = H.kTempo; }
      // ⌨️ la lettera accesa da chi gioca (finché non fa la mossa) e ✍️ la soluzione che sta scrivendo (finché non la manda)
      if (H.fase === "gioco" && H.sel && H.sel.m === H.mosse && FASI_SEL.indexOf(P.fase) >= 0) v.sel = { id: H.sel.id, L: H.sel.L };
      if (H.fase === "gioco" && H.scr && H.scr.k === kScr()) v.scr = { id: H.scr.id, s: H.scr.s };
      return v;
    }
    // 🏆 chi ha la frase della finale tutta davanti senza averla scritta (l'ultima lettera chiamata l'ha scoperta, o le sue
    // lettere la scoprono tutta) o chi l'aveva scritta e rientra (pagina ricaricata): gliela mando in un messaggio solo per
    // lui («to», come i segreti degli altri giochi), prima della foto, che per lui ha il tabellone di base; a me la metto qui
    H.finSuaInv = {}; H.finSuaRientro = {};
    function finSua() {
      if (!P || !P.fin || !P.fin.b || !P.finTutta) return;
      var kk = (H.gameId || "") + ":" + P.fin.b;
      P.fin.ids.forEach(function (id) {
        var p = P.trova(id); if (!p || p.bot || !P.finTutta(id)) return;
        if (id === IO) { if (cb) { cb.finSua = cb.finSua || {}; cb.finSua[kk] = P.frase; } return; }
        if (!rete || H.finSuaInv[kk + "|" + id] || P.fin.g[id].scritta && !H.finSuaRientro[id]) return;
        H.finSuaInv[kk + "|" + id] = 1; rete.inviaA(id, { t: "finSua", to: id, k: kk, f: P.frase });
      });
    }
    // 🔒 le quote di lettere scoperte di poco fa: un «La so!» toccato un attimo prima che uscisse una lettera vale quanto
    // c'era scritto sul tasto (la mossa arriva dopo, per la rete)
    var segStoria = [], segQ = null;
    function segSegna() {
      var ora = Date.now(), q = P && P.frase && FASI_SEG.indexOf(P.fase) >= 0 ? quotaNota(P) : null;
      if (q !== segQ && segQ != null) segStoria.push({ q: segQ, fino: ora + SEG_GRAZIA, m: P ? P.manche : 0 });
      segQ = q; segStoria = segStoria.filter(function (x) { return x.fino > ora; });
    }
    function bd() {
      segSegna(); finSua();
      var v = vm(); if (rete) { rete.invia({ t: "vm", vm: v }); ricordaPosti(); ricorda(); vici(); }
      if (rete && t.aCheSiamo && H.fase === "gioco" && P) t.aCheSiamo(P.fin ? "la finale" : "manche " + Math.max(1, P.manche || 0));   // (nella Sala: a che punto è, per chi è fuori)
      disegna(t, v, cb);
    }
    // (host di riserva) chi porta avanti la partita se sparisco: prima chi guarda (non gioca: non ha niente da perdere)
    var viciK = "";
    function vici() {
      var l = guarda.map(function (g) { return g.id; }), k = l.join(",");
      if (k !== viciK && t.vici) { viciK = k; t.vici(l.length ? l : null); }
    }
    // online: la partita com'è adesso, per riprenderla se ricarico la pagina (in saletta niente). Gli avatar una volta sola
    // (in omini), non anche nei posti e nei giocatori
    function senzaOmino(o) { var x = Object.assign({}, o); delete x.omino; return x; }
    function ricorda() {
      if (H.fase !== "gioco" && H.fase !== "fine" || !P) return t.ricorda(null);
      var p = {};
      Object.keys(P).forEach(function (k) { if (typeof P[k] !== "function" && k !== "regole" && k !== "spicchi" && k !== "segrete") p[k] = P[k]; });
      p.giocatori = P.giocatori.map(senzaOmino);
      t.ricorda({ fase: H.fase, P: p, posti: posti.map(senzaOmino), guarda: guarda, mancheTot: mancheTot, liv: liv, reg: reg, omini: H.omini,
        gameId: H.gameId, giocate: H.giocate, risultato: !!H.risultato, pagato: +H.pagato || 0, risposta: H.risposta, pronti: H.pronti },
        { coda: H.coda, nomi: H.nomi, nostreUsate: H.nostreUsate, segrete: P.segrete || {}, visteAmici: H.visteAmici });   // (le ✍️ frasi degli amici restano segrete: solo su questo telefono)
    }
    // online: se l'host ricarica (la stanza si riapre con lo stesso codice), per 15 secondi i posti alla ruota restano
    // a chi stava giocando, non a chi guardava ed è stato più svelto a rientrare (come il Tris)
    var riserva = null, scritti = "", tScritti = 0;   // riserva: { ids: chi giocava, fino }
    function ricordaPosti() {
      if (!online || !H.codice || H.codice === "…" || (riserva && Date.now() < riserva.fino)) return;
      var ids = posti.filter(function (p) { return !p.bot && p.id !== IO; }).map(function (p) { return p.id; });
      var k = H.codice + "|" + ids.join(",");
      if (k === scritti && Date.now() - tScritti < 60000) return;   // (si riscrive solo se cambia, o una volta al minuto)
      scritti = k; tScritti = Date.now();
      try { localStorage.setItem("sg-ruota-posti", JSON.stringify({ c: H.codice, ids: ids, t: Date.now() })); } catch (e) {}
    }
    function leggiRiserva(c) {
      try { var x = JSON.parse(localStorage.getItem("sg-ruota-posti") || "null"); if (x && x.c === c && x.ids && x.ids.length && Date.now() - x.t < 20 * 60000) return { ids: x.ids, fino: Date.now() + 15000 }; } catch (e) {}
      return null;
    }
    // c'è posto per chi entra adesso? (i posti tenuti per chi giocava e non è ancora tornato non sono liberi)
    function postoPer(id) {
      if (posti.length >= MAX) return false;
      if (!riserva || Date.now() >= riserva.fino || riserva.ids.indexOf(id) >= 0) return true;
      var attesi = riserva.ids.filter(function (x) { return !posti.some(function (p) { return p.id === x; }); }).length;
      if (posti.length + attesi < MAX) return true;
      clearTimeout(riserva.tm); riserva.tm = setTimeout(bd, riserva.fino - Date.now() + 200);   // finito il tempo, chi aspetta chiede di nuovo
      return false;
    }
    // nella Sala: quanti degli scelti non sono ancora arrivati (i loro posti non vanno ai bot)
    function mancano() {
      var sc = online && t.scelti; if (!sc || !sc.length) return 0;
      return sc.filter(function (x) {
        var id = x && typeof x === "object" ? x.id : x, nm = x && typeof x === "object" ? x.nome : x;
        return id !== IO && !posti.some(function (p) { return !p.bot && (p.id === id || (!!nm && stessoNome(p.nome, nm))); });
      }).length;
    }
    function attoreHost() {
      var f = P.fase;
      if (f === "lampo") return P.lampo && P.lampo.chi;
      if (FASI_BUSTA.indexOf(f) >= 0) return P.busta && P.busta.id;
      var p = P.giocatori[P.turno]; return p && p.id;
    }
    // quanto tempo ha chi deve toccare (0 = senza limite: le mosse normali contro il computer e sullo stesso telefono)
    function tempoPer() {
      var f = P.fase;
      if (f === "vlettera") return T_VEL_LETTERA;
      if (f === "vdecidi") return T_VEL_DECIDI;
      if (f === "risolvi" && P.veloce) return T_VEL_RISOLVI;
      if (f === "fbusta") return T_FIN_BUSTA;
      if (f === "lampo") return P.lampo && P.lampo.chi ? T_LAMPO_RISOLVI : 0;
      if (!online) return 0;
      if (f === "risolvi") return P.cruci ? tempoCruci(coperta(P.frase, P.rivelate)) : T_RISOLVI;
      return ["gira", "consonante", "vocale", "express", "sceltaexp", "mistero"].indexOf(f) >= 0 ? T_MOSSA : 0;
    }
    // ✍️ la soluzione dal vivo: vale per questo tentativo (manche, fase, chi, giro, frase lampo)
    function kScr() { var L = P.lampo; return [P.manche, P.fase, attoreHost(), P.giroN, L && P.fase === "lampo" ? L.prove + ":" + (L.tri ? L.tri.n : 0) + (L.bis ? "b" : "") : ""].join("|"); }   // (22 dic 2026: «b» = il secondo gioco veloce della manche; senza, chi li prenotava tutti e due si ritrovava sul tabellone le lettere di prima e niente «Rinuncio»)
    function scrDi(id, s) {
      var tab = P.fase === "lampo" ? P.lampoTab() : coperta(P.frase, P.rivelate), n = (tab.match(/_/g) || []).length;
      s = String(s || "").toUpperCase().slice(0, n).replace(/[^A-Z_]/g, "_");
      H.scr = { id: id, s: s, k: kScr() }; bd();
    }
    function scrLettere() { return !!(H.scr && H.scr.k === kScr() && /[A-Z]/.test(H.scr.s)); }
    // allo scadere vale quello che ha scritto (incompleta = sbagliata); senza lettere scritte, come prima
    function testoScr() {
      if (!scrLettere()) return null;
      var tab = P.fase === "lampo" ? P.lampoTab() : coperta(P.frase, P.rivelate), k = 0, s = H.scr.s;
      return tab.replace(/_/g, function () { var c = s.charAt(k++); return c && c !== "_" ? c : "?"; });
    }
    function scaduto() {
      var f = P.fase, tx = f === "lampo" || f === "risolvi" ? testoScr() : null;
      if (f === "lampo") return tx && P.lampo && P.lampo.chi ? P.lampoSoluzione(P.lampo.chi, tx) : P.lampoTempo();
      if (f === "risolvi" && tx) return P.soluzione(tx);
      if (f === "vdecidi") return P.velPassa(true);
      if (f === "fbusta") return P.bustaAuto();
      return P.rinuncia(true);
    }
    // il giro: i momenti che vanno avanti da soli, i bot, la frase lampo, il tempo per decidere.
    // Se ciclo() viene richiamato senza che sia successo niente di nuovo (es. un amico esce), i timer già partiti restano come sono.
    function ciclo() {
      clearTimeout(tBot); tBot = null;
      if (H.fase !== "gioco" || !P || H.sigla) { fermaTempo(); fermaLampo(); return; }
      var f = P.fase;
      if (f !== "lampo") fermaLampo();
      if (f !== "flettere" && f !== "ftempo") fermaFin();
      if (DURATE[f]) {
        fermaTempo();
        var kf = f + ":" + P.manche + ":" + P.giroN + (f === "spiega" && P.spg ? ":" + P.spg.n : "");
        if (H.kFase === kf && tFase) return;   // già in corso
        clearTimeout(tFase); tFase = null; H.kFase = kf;
        if (f === "finemanche" && !online) return;   // 🏁 (qui non c'è fretta: si aspetta il tocco su uno dei due tasti)
        var dur = durata(f); H.fineFase = Date.now() + dur;
        tFase = setTimeout(function () { tFase = null; H.kFase = ""; avanza(f); }, dur);
        return;
      }
      if (f === "fine") return;
      if (f === "flettere" || f === "ftempo") { fermaTempo(); return cicloFin(); }
      if (f === "lampo" && !P.lampo.chi) { fermaTempo(); return cicloLampo(); }
      var chi = attoreHost(), p = P.trova(chi);
      if (!p) { fermaTempo(); return; }
      var nuovo = H.ultimoTurno !== P.turno + ":" + P.manche; H.ultimoTurno = P.turno + ":" + P.manche;
      if (p.bot) {   // il bot aspetta un po' di più a inizio turno: prima la telecamera arriva al suo leggio
        fermaTempo();
        if (f === "lampo") { tBot = setTimeout(rispostaLampoBot, 2200); return; }
        var att = f === "risolvi" ? 1800 : f === "vdecidi" ? 1300 + Math.random() * 1300 : 1100 + Math.random() * 700;
        tBot = setTimeout(mossaBot, att + (nuovo && f !== "vdecidi" ? 1700 : 0));
        return;
      }
      var ms = tempoPer();
      if (!ms) { fermaTempo(); return; }
      var kt = f === "lampo" ? "l:" + P.manche + (P.lampo.bis ? "b" : "") + ":" + chi + ":" + P.lampo.prove : P.manche + ":" + f + ":" + chi + ":" + H.mosse;
      if (H.kTempo === kt && tTempo) return;   // stesso momento: il tempo non riparte da capo
      clearTimeout(tTempo); H.kTempo = kt;
      H.tempoTot = ms; H.scade = Date.now() + ms;
      tTempo = setTimeout(function () { tTempo = null; H.scade = 0; if (scaduto()) { H.mosse++; dopo(); } }, ms);
    }
    function durata(f) { return f === "finemanche" ? T_SCELTA : f === "spiega" && P && P.spg ? P.spg.ms : f === "girando" && P && P.giroMs ? P.giroMs : DURATE[f]; }
    // 🏁 a fine manche: un'altra manche o la classifica. Decide solo chi tiene la partita (anche se guarda soltanto)
    function scegli(id, c) {
      if (!P || P.fase !== "finemanche" || id !== IO || !c || c.k !== kAv() || c.c !== "altra" && c.c !== "fine") return;
      if (H.scelta && H.scelta.k === c.k) return;   // (ha già scelto: un secondo tocco non cambia niente)
      H.scelta = { k: c.k, c: c.c };
      clearTimeout(tFase); tFase = null;
      if (!online) { H.kFase = ""; return avanza("finemanche"); }
      tFase = setTimeout(function () { tFase = null; H.kFase = ""; avanza("finemanche"); }, T_SCELTO);   // (il tempo di leggerlo sugli altri telefoni)
      bd();
    }
    // ---- «⏩ Ho capito» sulla finestra che spiega: si parte subito se lo tocca più di metà di chi gioca ed è presente ----
    function kAv() { return P.fase === "spiega" && P.spg ? "sp:" + String(H.gameId).slice(-6) + ":" + P.spg.n : "fm:" + String(H.gameId).slice(-6) + ":" + P.manche; }   // (📖 anche la finestra che spiega: «⏩ Ho capito»)
    function umaniPresenti() { return P.giocatori.filter(function (x) { return !x.bot && !x.via; }); }
    function servono() { return Math.floor(umaniPresenti().length / 2) + 1; }
    function prontiVeri() {
      if (!P || H.pronti.k !== kAv()) return [];
      return H.pronti.ids.filter(function (id) { var p = P.trova(id); return p && !p.bot && !p.via; });
    }
    function maggioranza() { return online && P && P.fase === "spiega" && prontiVeri().length > 0 && prontiVeri().length >= servono(); }
    function avantiDa(id, k) {
      if (!P || P.fase !== "spiega" || k !== kAv()) return;   // un tocco vecchio (di un'altra finestra) non vale
      if (!online && P.fase === "spiega") { var pu = P.trova(id); if (modo === "telefono" || pu && !pu.bot) { clearTimeout(tFase); tFase = null; H.kFase = ""; return avanza("spiega"); } return; }   // (📖 contro i Bot e sullo stesso telefono basta un tocco)
      if (!online) return;
      var p = P.trova(id); if (!p || p.bot || p.via) return;                    // chi guarda e i Bot non contano
      if (H.pronti.k !== k) H.pronti = { k: k, ids: [] };
      if (H.pronti.ids.indexOf(id) < 0) H.pronti.ids.push(id);
      if (maggioranza()) { clearTimeout(tFase); tFase = null; H.kFase = ""; return avanza(P.fase); }
      bd();
    }
    function avanza(f) {
      if (f === "spiega") P.dopoSpiega();
      else if (f === "girando") P.dopoGiro();
      else if (f === "finemanche") P.dopoManche(H.scelta && H.scelta.k === kAv() ? H.scelta.c : null);
      else if (f === "lampofine") P.dopoLampo();
      else if (f === "vgiro") P.giraVeloce();
      else if (f === "fintro") P.finInizia();
      else if (f === "frivela") P.finVia();
      else if (f === "fcambio") P.dopoCambio();
      else if (f === "fesito") P.dopoFinale();
      else if (f === "mapre") P.mistRivela();
      else if (f === "mrivela") P.dopoMistero();
      H.mosse++; dopo();
    }
    // ---- la frase lampo: le lettere compaiono da sole; il primo "Prenoto!" apre la finestra, poi vince il più veloce ----
    function cicloLampo() {
      var L = P.lampo;
      if (L.cand.length) return;   // la finestra è aperta: decide lei
      var kl = P.manche + (L.bis ? "b" : "") + ":" + L.n + ":" + L.prove;
      if (H.kLampo === kl && tLampo) return;
      clearTimeout(tLampo); H.kLampo = kl;
      // (i giochi a tema aspettano un attimo in più all'inizio: si legge cosa sono; il CruciRuota va più svelto, ha tante lettere)
      var prima = !L.tipo || L.tipo === "classica" || (L.tri && L.tri.n > 1) ? LAMPO_PRIMA : LAMPO_PRIMA_TEMA;
      if (L.n < L.pos.length) tLampo = setTimeout(function () { tLampo = null; if (P.lampoRivela()) botLampo(); dopo(); }, L.n === 0 && !L.prove ? prima : L.tipo === "cruci" ? CRUCI_PASSO : LAMPO_PASSO);
      else tLampo = setTimeout(function () { tLampo = null; if (P.lampoNessuno()) { H.mosse++; dopo(); } }, LAMPO_ULTIMA);
    }
    function prenotaDa(id, n, ms) {
      if (!P || H.fase !== "gioco" || P.fase !== "lampo") return;
      if (!P.prenota(id, n, ms)) return;
      if (P.lampo.cand.length > 1) return;   // la finestra è già aperta
      clearTimeout(tLampo); tLampo = null; H.kLampo = "";
      function chiudi() { tWin = null; if (P.lampoAssegna()) { fermaBotLampo(); H.mosse++; } dopo(); }
      if (online) { clearTimeout(tWin); tWin = setTimeout(chiudi, LAMPO_FINESTRA); } else chiudi();
    }
    // i bot e la frase lampo: prenotano quando ne hanno viste abbastanza (prima chi la conosce), con i loro riflessi
    function botLampo() {
      var L = P.lampo; if (!L || P.fase !== "lampo" || L.chi) return;
      var tot = solo(L.frase).length, noti = solo(P.lampoTab().replace(/_/g, "")).length, q = tot ? noti / tot : 0, tutte = L.n >= L.pos.length;
      H.botAspetta = H.botAspetta || {};
      if (L.tipo === "cruci") return botCruci();
      P.giocatori.forEach(function (b) {
        if (!b.bot || b.via || L.fuori[b.id] || H.botAspetta[b.id]) return;
        var sa = conosce(b.nome, L.frase, liv), soglia = ({ facile: 0.72, medio: 0.58, difficile: 0.45 }[liv] || 0.58) + (sa ? 0 : 0.2) + Math.random() * 0.12;
        if (!tutte && q < soglia) return;
        if (tutte && Math.random() < 0.3) return;
        var r = { facile: [1100, 2400], medio: [800, 1800], difficile: [550, 1300] }[liv] || [800, 1800], d = r[0] + Math.random() * (r[1] - r[0]), n = L.n;
        H.risposta[b.id] = (sa || Math.random() < 0.5 + q * 0.45) ? L.frase : "SBAGLIATA";
        H.botAspetta[b.id] = true;
        tBotL.push(setTimeout(function () { H.botAspetta[b.id] = false; prenotaDa(b.id, n, d); }, d));
      });
    }
    function rispostaLampoBot() {
      var L = P && P.lampo; if (!L || P.fase !== "lampo" || !L.chi) return;
      var tx = L.tipo === "cruci" ? (cruciBot(P.trova(L.chi)) || "") : H.risposta[L.chi] || "SBAGLIATA";
      if (botScrive(P.trova(L.chi), tx, P.lampoTab(), rispostaLampoBot)) return;
      P.lampoSoluzione(L.chi, tx); H.mosse++; dopo();
    }
    // 🧩 le parole che un bot sa scrivere adesso (le altre restano "?"): null se non ne riconosce nessuna
    function cruciBot(b) {
      var L = P.lampo; if (!b || !L || !L.ok || !L.par) return null;
      var viste = P.lampoTab(), out = viste.split(""), sa = false;
      L.par.forEach(function (q, r) {
        if (L.ok[r]) return;
        var buchi = q.celle.filter(function (i) { return viste.charAt(i) === "_"; }).length; if (!buchi) return;
        var qq = 1 - buchi / q.celle.length;
        if (conosce(b.nome, q.p, liv) && qq >= ({ facile: 0.55, medio: 0.4, difficile: 0.28 }[liv] || 0.4) + (H.botSoglia[b.id + r] || 0)) { sa = true; q.celle.forEach(function (i, j) { out[i] = q.p.charAt(j); }); }
      });
      return sa ? out.join("").replace(/_/g, "?") : null;
    }
    function botCruci() {
      var L = P.lampo; H.botSoglia = H.botSoglia || {};
      P.giocatori.forEach(function (b) {
        if (!b.bot || b.via || L.fuori[b.id] || H.botAspetta[b.id]) return;
        L.par.forEach(function (w, r) { if (H.botSoglia[b.id + r] == null) H.botSoglia[b.id + r] = Math.random() * 0.15; });
        if (!cruciBot(b)) return;
        var rr = { facile: [1100, 2400], medio: [800, 1800], difficile: [550, 1300] }[liv] || [800, 1800], d = rr[0] + Math.random() * (rr[1] - rr[0]), n = L.n;
        H.botAspetta[b.id] = true;
        tBotL.push(setTimeout(function () { H.botAspetta[b.id] = false; prenotaDa(b.id, n, d); }, d));
      });
    }
    function segreteBot() {
      if (!P || FASI_SEG.indexOf(P.fase) < 0) return;
      P.giocatori.forEach(function (b) {
        if (!b.bot || !P.puoSegreta(b.id) || H.segVisto[b.id + ":" + P.manche + ":" + P.giroN]) return;
        H.segVisto[b.id + ":" + P.manche + ":" + P.giroN] = 1;   // (ci pensa una volta per giro di ruota)
        var c = candidati(P, b.nome, liv), q = quotaNota(P);
        // (31 ott) solo se la riconosce (una frase sola che ci sta) e finché si può: sotto il 40% di lettere scoperte; ogni tanto
        if (c.length === 1 && q < SEG_QUOTA && Math.random() < 0.45) P.segreta(b.id, c[0].f);
      });
    }
    function dopo() {
      segreteBot();
      // (qualcuno è uscito durante la finestra che spiega: se ora più di metà ha toccato «⏩ Ho capito», si va avanti)
      if (H.fase === "gioco" && !H.sigla && maggioranza()) { clearTimeout(tFase); tFase = null; H.kFase = ""; return avanza(P.fase); }
      if (P && P.classifica && !H.risultato) { H.risultato = true; risultato(); }
      if (P && P.fase === "fesito" && (+H.pagato || 0) < (P.buste || []).length) { H.pagato = (P.buste || []).length; pagaQui(); }
      if (P && P.fase === "fine" && H.fase === "gioco") return finePartita();
      ciclo(); bd();
    }
    function botSel(p, L) { H.sel = { id: p.id, L: L, m: H.mosse, bot: 1 }; bd(); tBot = setTimeout(mossaBot, BOT_SEL); }
    // ✍️ il Bot scrive: una lettera ogni 0,25 s nelle caselle coperte, poi manda (true = sta ancora scrivendo)
    function botScrive(p, testo, tab, rifai) {
      var k = kScr(), B = H.botScr;
      if (!B || B.k !== k) {
        var stessa = String(testo).length === tab.length, lett = [], libere = CONSONANTI.filter(function (L) { return !P.chiamate[L]; });
        for (var i = 0; i < tab.length; i++) if (tab.charAt(i) === "_") {
          var c = stessa ? base(String(testo).charAt(i).toUpperCase()) : "";
          lett.push(/^[A-Z]$/.test(c) ? c : stessa ? "_" : libere[Math.floor(Math.random() * libere.length)] || "R");   // (non ci sta: lettere a caso, tanto è sbagliata)
        }
        var ord = ordineBuchi(tab), rk = lett.map(function (c, j) { return j; });   // 🧩 (nel cruciverba scrive una parola alla volta, come il cursore)
        if (ord) ord.forEach(function (j, q) { rk[j] = q; });
        B = H.botScr = { k: k, l: lett, n: 0, rk: rk, o: ord || rk };
      }
      while (B.n < B.l.length && B.l[B.o[B.n]] === "_") B.n++;
      if (B.n < B.l.length) {
        B.n++; H.scr = { id: p.id, s: B.l.map(function (c, j) { return B.rk[j] < B.n ? c : "_"; }).join(""), k: k };
        bd(); tBot = setTimeout(rifai, BOT_SCRIVE); return true;
      }
      H.botScr = null; return false;
    }
    function mossaBot() {
      var p = P.giocatori[P.turno], f = P.fase; if (!p || !p.bot) return;
      if (H.sel && H.sel.bot && H.sel.id === p.id && H.sel.m === H.mosse && FASI_SEL.indexOf(f) >= 0) {   // la lettera accesa prima: ora la chiama
        var Ls = H.sel.L; H.sel = null;
        if (f === "vocale") P.vocale(Ls); else if (f === "vlettera") P.velLettera(Ls); else P.consonante(Ls);
        H.mosse++; return dopo();
      }
      if (f === "gira") {
        var d = decidiBot(P, liv);
        if (d.a === "gira") P.gira({ f: 0.2 + Math.random() * 0.7, d: 1 });   // (anche il Bot lancia la ruota, con la sua forza)
        else if (d.a === "compra") P.compra();
        else { P.risolvi(); p._testo = d.testo; }
      } else if (f === "sceltaexp") P.sceltaExpress(prendeExpress(P, liv));
      else if (f === "express") {
        var de = decidiExpress(P, liv);
        if (de.a === "lettera") return botSel(p, de.L);
        else if (de.a === "compra") P.compra();
        else { P.risolvi(); p._testo = de.testo; }
      }
      else if (f === "consonante") { var L = letteraBot(P, liv, CONSONANTI, FREQ_C); if (L) return botSel(p, L); P.rinuncia(); }
      else if (f === "vocale") { var V = letteraBot(P, liv, VOCALI, FREQ_V); if (V) return botSel(p, V); P.rinuncia(); }
      else if (f === "risolvi") { if (botScrive(p, p._testo || "SBAGLIATA", coperta(P.frase, P.rivelate), mossaBot)) return; P.soluzione(p._testo || "SBAGLIATA"); }
      else if (f === "vlettera") { var X = letteraBot(P, liv, CONSONANTI, FREQ_C) || letteraBot(P, liv, VOCALI, FREQ_V); if (X) return botSel(p, X); P.rinuncia(); }
      else if (f === "vdecidi") { var dv = decidiVeloce(P, liv); if (dv) { P.velRisolvi(); p._testo = dv; } else P.velPassa(); }
      else if (f === "mistero") P.mistero(apreMistero(P));
      H.mosse++;
      dopo();   // (i suoni li fa il disegno, uguale su tutti i telefoni)
    }
    // la classifica è pronta (anche se poi c'è la finale): trofei, XP e torneo
    function risultato() {
      var v = vm();
      salvaTrofei(v, modo === "telefono" ? null : IO, modo, liv);
      if (t.risultato && P.classifica) t.risultato(P.classifica.filter(function (r) { var x = posti.filter(function (p) { return p.id === r.id; })[0]; return x && !x.bot && !r.uscito; }).map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    // ✉️ la busta di chi vince, se gioca su questo telefono: le Speed Coins (sullo stesso telefono solo se chi vince ha il nome del profilo)
    function pagaQui() {
      var pr = profiloAttivo();
      (P.buste || []).forEach(function (B) {
        if (!B.premio) return;
        var mio = modo === "telefono" ? !!(pr && stessoNome(pr.nome, B.nome)) : B.id === IO;
        if (mio) incassa(H.gameId, B.premio);
      });
    }
    function finePartita() {
      if (H.fase === "fine") return;   // una volta sola
      ferma();
      H.fase = "fine";
      bd();
    }
    // ✍️ la frase degli amici per la prossima manche: prima quelle mandate da chi guarda (non a chi l'ha scritta, se gioca:
    // resta in coda per un'altra partita), poi quelle scritte nel ⚙️ (mai due volte nella stessa partita)
    function amica(Pp) {
      var giocano = Pp.giocatori.filter(function (x) { return !x.bot; });
      for (var i = 0; i < H.coda.length; i++) {
        var x = H.coda[i];
        if (giocano.some(function (g) { return g.id === x.id || stessoNome(g.nome, x.nome); })) continue;
        H.coda.splice(i, 1);
        return { f: x.f, c: x.c, firma: x.nome };
      }
      var lista = (H.nostre || []).filter(function (n) { return !H.nostreUsate[n.f]; });
      if (!lista.length) return null;
      var n = lista[Math.floor(Math.random() * lista.length)]; H.nostreUsate[n.f] = 1;
      return { f: n.f, c: n.c, firma: "" };
    }
    // una frase mandata da chi guarda: va solo all'host (il controllo è lo stesso del ⚙️); la risposta solo a lui
    function riceviFrase(id, m) {
      function rispondi(ok, msg) { if (rete) rete.inviaVeloce({ t: "frasemsg", to: id, ok: ok, msg: msg }); }
      if (reg.frasi !== "nostre") return rispondi(false, "Questa volta l'host gioca solo con le frasi del gioco.");
      if (posti.some(function (p) { return p.id === id; }) && (!P || P.giocatori.some(function (g) { return g.id === id && !g.via; }))) return rispondi(false, "Chi gioca non può scrivere frasi: le scrive chi guarda.");
      if (H.coda.some(function (x) { return x.id === id; })) return rispondi(false, "Hai già una frase in coda: aspetta che esca.");
      if (H.coda.length >= CODA_MAX) return rispondi(false, "Ci sono già tante frasi in coda: riprova più tardi.");
      var c = controllaFrase(m && m.c, m && m.f);
      if (!c.ok) return rispondi(false, c.err);
      var g0 = guarda.filter(function (g) { return g.id === id; })[0];
      var nome = String((g0 && g0.nome) || H.nomi[id] || (m && m.nome) || "un amico").slice(0, 16);
      H.coda.push({ id: id, nome: nome, c: c.c, f: c.f });
      rispondi(true, "✅ Frase arrivata! Uscirà in una delle prossime manche, con la tua firma.");
      bd();
    }
    function comincia() {
      if (posti.length < 2) return;
      ferma();
      H.gameId = (online ? H.codice : modo) + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
      var umani = posti.filter(function (p) { return !p.bot; }).length;
      // ✉️ la busta vale tutta solo online con almeno un amico vero; contro il computer o sullo stesso telefono un decimo
      H.nostre = reg.frasi === "nostre" ? leggiNostre() : []; H.nostreUsate = {}; H.pronti = { k: "", ids: [] };
      var corte = !!H.giocate || serataGiaCominciata(); segnaSerata();   // 📖 dalla seconda partita della serata le finestre sono corte
      P = creaPartita(posti, mancheTot, { modo: modo, difficolta: liv, prenota: reg.prenota, express: reg.express, veloce: reg.veloce, finale: reg.finale, decimo: !(online && umani >= 2), corte: corte,
        mistero: reg.mistero, cruci: reg.cruci, frasi: reg.frasi, amica: amica, visteAmici: function () { return H.visteAmici; } });
      if (window.__RUOTA) { window.__RUOTA.ultima = P; window.__RUOTA.H = H; }   // (per le prove: la partita di questo telefono)
      P.nuovaManche(); H.fase = "gioco"; H.ultimoTurno = null; H.mosse = 0; H.risultato = false; H.pagato = false; H.risposta = {};
      // prima la sigla dello studio (presenta i concorrenti), poi si gioca. Quando si rigioca, una sigla corta.
      H.sigla = H.giocate ? "corta" : "intera"; H.giocate = (H.giocate || 0) + 1; bd();
      var dur = !window.SGStudio ? 0 : H.sigla === "corta" ? SIGLA_CORTA : SGStudio.durataApertura(posti.length) + 1200;   // (+1,2 s: i telefoni lenti finiscono la presentazione dopo)
      function via() { if (!H.sigla) return; clearTimeout(tFase); tFase = null; H.sigla = false; if (P && P.lampo) P.lampo.T[0] = Date.now(); dopo(); }
      tFase = setTimeout(via, online ? dur : dur + 15000);
      H.siglaVia = online ? null : via;
    }
    // le mosse di chi è di turno su questo telefono (o, sullo stesso telefono, di chiunque sia di turno)
    function mia(id) {
      var p = P.giocatori[P.turno];
      return p && !p.bot && (modo === "telefono" || p.id === id);
    }
    function azione(id, a, x) {
      if (!P || H.fase !== "gioco" || H.sigla) return;
      var f = P.fase, ok = false, L = P.lampo;
      if (a === "avanti") return avantiDa(id, x);   // «⏩ Ho capito»
      if (a === "scelta") return scegli(id, x);     // 🏁 «Un'altra manche» o «Fine partita»
      if (a === "segreta") {   // 🔒 «La so!»: chi aspetta blocca in segreto la soluzione (non sullo stesso telefono: lì si vede tutto)
        if (modo === "telefono") return;
        var ps = P.trova(id); if (!ps || ps.bot) return;
        // (x: la soluzione, o { t: la soluzione, v: il valore che c'era scritto sul tasto })
        var testoS = x && typeof x === "object" ? x.t : x, vS = x && typeof x === "object" ? +x.v : 0, qS = null;
        if (vS > 0 && valoreSeg(quotaNota(P)) !== vS) segStoria.forEach(function (e) { if (qS == null && e.m === P.manche && e.fino > Date.now() && valoreSeg(e.q) === vS) qS = e.q; });
        if (P.segreta(id, testoS, qS)) { H.mosse++; dopo(); }
        return;
      }
      if (a === "prenoto") {   // la frase lampo: prenotano tutti (sullo stesso telefono x.p dice chi ha toccato)
        if (f !== "lampo") return;
        var chi = modo === "telefono" ? String((x && x.p) || "") : id, pc = P.trova(chi);
        if (!pc || pc.bot) return;
        prenotaDa(chi, x && x.n, x && x.ms);
        return;
      }
      if (f === "lampo") {
        if (!L || !L.chi) return;
        var lc = P.trova(L.chi);
        if (!lc || lc.bot || (modo !== "telefono" && L.chi !== id)) return;
        if (a === "scr") return scrDi(L.chi, x);
        if (a === "soluzione") ok = P.lampoSoluzione(L.chi, x);
        else if (a === "annulla") ok = !scrLettere() && P.lampoRinuncia();   // (dopo la prima lettera non si torna indietro)
      } else if (FASI_FIN.indexOf(f) >= 0) {   // 🏆 la finale per tutti: ognuno le sue mosse (mai sullo stesso telefono)
        var pf = P.trova(id); if (!P.fin || modo === "telefono" || !pf || pf.bot) return;
        if (a === "passa") ok = P.finPassa(id);
        else if (a === "lettera") ok = P.finLettera(id, x);
        else if (a === "lettere") ok = Array.isArray(x) ? P.finLettere(id, x) : !!x && P.finLettere(id, x.l, !!x.parz);   // (parz: il tempo è finito a metà scelta)
        else if (a === "soluzione") ok = P.finSoluzione(id, x);
      } else if (FASI_BUSTA.indexOf(f) >= 0) {   // ✉️ la busta: solo chi ha vinto (sullo stesso telefono, chi ha il telefono)
        if (!P.busta || (modo !== "telefono" && P.busta.id !== id)) return;
        if (a === "busta") ok = P.finBusta(x);
      } else {
        if (!mia(id)) return;
        var tid = P.giocatori[P.turno].id;
        if (a === "sel") { var Lx = String(x || "").toUpperCase(); if (/^[A-Z]$/.test(Lx) && FASI_SEL.indexOf(f) >= 0) { H.sel = { id: tid, L: Lx, m: H.mosse }; bd(); } return; }
        if (a === "scr") { if (f === "risolvi") scrDi(tid, x); return; }
        if (a === "gira") ok = P.gira(x && typeof x === "object" ? x : null);
        else if (a === "compra") ok = P.compra();
        else if (a === "risolvi") ok = f === "vdecidi" ? P.velRisolvi() : P.risolvi();
        else if (a === "express") ok = P.sceltaExpress(!!x);
        else if (a === "mistero") ok = P.mistero(!!x);
        else if (a === "passa") ok = P.velPassa(false);
        else if (a === "lettera") { var Lt = String(x || "").toUpperCase(); ok = f === "vocale" ? P.vocale(Lt) : f === "vlettera" ? P.velLettera(Lt) : P.consonante(Lt); }
        else if (a === "vocale") { var Vx = String(x || "").toUpperCase(); if (VOCALI.indexOf(Vx) >= 0) { var cp = f !== "vocale" && P.compra(); ok = (f === "vocale" || cp) && P.vocale(Vx) || cp; } }
        else if (a === "soluzione") ok = P.soluzione(x);
        else if (a === "annulla") ok = f === "risolvi" && !scrLettere() && (x === "vuoto" && P.annullaRisolvi() || P.rinuncia());   // senza aver scritto niente si torna indietro
      }
      if (ok) { H.mosse++; dopo(); }
    }
    var cb = { sonoHost: true, online: online, telefono: modo === "telefono", myId: IO,
      onSiglaFinita: function () { if (H.siglaVia) { var f = H.siglaVia; H.siglaVia = null; f(); } },   // (subito: i tasti compaiono adesso, un tocco non va perso)
      omini: function () { return H.omini; },
      onAzione: function (a, x) { azione(IO, a, x); },
      onComincia: comincia,
      onBot: function (piu, quale) {
        if (H.fase !== "lobby") return;
        if (piu && posti.length + mancano() < MAX) { aggiungiBot(); if (rete) rete.inviaVeloce({ t: "omini", omini: H.omini }); }   // (prima l'avatar, poi la foto)
        else if (!piu) { for (var i = posti.length - 1; i > 0; i--) if (posti[i].bot && (quale == null || posti[i].id === quale)) { delete H.omini[posti[i].id]; posti.splice(i, 1); break; } }
        bd();
      },
      onNuova: function () {
        ferma();
        // chi è uscito e non è tornato lascia il posto (se torna dopo, rientra dalla saletta)
        if (online) { posti = posti.filter(function (p) { return !P || !P.giocatori.some(function (g) { return g.id === p.id && g.via; }); });
          // chi tiene la partita è il primo (in saletta ha la corona); se l'ha presa guardando (host di riserva), si siede (se c'è posto)
          if (!posti.some(function (p) { return p.id === IO; }) && posti.length < MAX) {
            guarda = guarda.filter(function (g) { return g.id !== IO; });
            posti.push({ id: IO, nome: nome, omino: t.mioOmino ? t.mioOmino(nome) : null }); H.omini[IO] = posti[posti.length - 1].omino;
          }
          posti.sort(function (a, b) { return (b.id === IO) - (a.id === IO); }); H.fase = "lobby"; P = null; bd(); }
        else { P = null; comincia(); }
      },
      onEsci: function (gia) {   // gia = l'ha già confermato il tasto ‹ dello studio
        var via = function () { ferma(); clearTimeout(tAttesi); if (rete) { t.ricorda(null); rete.chiudi(); } t.esci(); };
        if (H.fase === "gioco" && !gia) return t.conferma(online ? "Chiudere la partita per tutti?" : "Uscire dalla partita?", null, "Esci", via);   // la finestra dell'app
        via();
      } };
    if (online) t.onRivincita = cb.onNuova;   // la Rivincita della Sala
    // "⚙️ Regole" nella saletta: quante manche, bravura dei bot, round speciali
    t.onRegole = function (im) {
      if (H.fase !== "lobby") return;
      im = im || {};
      var prima = liv;
      mancheTot = Math.max(1, Math.min(6, Math.floor(+im.manche || mancheTot))); liv = im.difficolta || liv; reg = regoleDa(im);
      if (liv !== prima) rifaiBot();
      bd();
    };

    // la ripresa: stessa frase e stesse lettere, tocca a chi toccava col suo tempo intero. La ruota non gira da sola:
    // se stava girando, chi l'aveva girata la rigira; se due avevano appena prenotato la frase lampo, vince il più veloce
    function riprendi() {
      tAttesi = setTimeout(function () { Object.keys(attesi).forEach(function (id) { cbRete.onAddio(id); }); }, 10000);
      H.risposta = R0.risposta || {};
      if (H.fase === "fine") return bd();
      H.sigla = false;
      if (P.finisciSenza()) { H.mosse++; return dopo(); }   // (🚫 ripresa a metà della finale o della busta, ora spente)
      var f = P.fase, g = P.giocatori[P.turno];
      if (f === "girando") {
        if (P.veloce) P.fase = "vgiro";   // (nel round veloce la ruota la gira il gioco)
        else { P.fase = "gira"; if (g) { if (g.stat.giri) g.stat.giri--; P.msg = "🔁 La partita è ripresa: " + g.nome + ", gira di nuovo la ruota!"; } }
      }
      // 🏆 la finale: le ore dell'host di prima nell'orologio di questo telefono; se è l'host che ha ricaricato, il tempo che
      // restava resta quello (mentre ricaricava nessuno poteva mandare la soluzione)
      if (P.fin) {
        var ferma = t.ripresa.daRiserva ? 0 : Math.min(60000, +t.ripresa.eta || 0);
        if (P.fin.da) P.fin.da = t.ripresa.ora(P.fin.da) + (P.fase === "ftempo" ? ferma : 0);
        if (P.fin.scadeL) P.fin.scadeL = t.ripresa.ora(P.fin.scadeL) + (P.fase === "flettere" ? ferma : 0);
        P.fin.rip = (P.fin.rip || 0) + 1;   // (cambia la chiave del tempo: gli orologi degli amici ripartono dal tempo vero)
      }
      var L = P.lampo;
      if (L && P.fase === "lampo") {
        L.T = (L.T || []).map(function (x) { return t.ripresa.ora(x); });
        if (L.cand && L.cand.length) P.lampoAssegna();
      }
      // 🔁 (15 dic 2026, ripasso) la prende un amico perché chi la teneva è sparito: la finestra che spiega non riparte da capo
      // (l'avevano già vista tutti) e chi la teneva non si aspetta 10 s (se torna, rientra nel giro col suo totale)
      if (t.ripresa.daRiserva) {
        if (P.fase === "spiega" && P.spg) P.dopoSpiega();
        var vh = t.ripresa.vecchioHost;
        if (vh && attesi[vh]) setTimeout(function () { if (attesi[vh] && cbRete) cbRete.onAddio(vh); }, 300);
      }
      H.mosse++; dopo();
    }
    if (online) {
      var cbRete = {
        onCodice: function (c) { H.codice = c; if (!riserva) riserva = leggiRiserva(c); bd(); },
        onConnesso: function () { H.pronta = true; bd(); },
        onForse: function (id) { H.forseR = H.forseR || {}; H.forseR[id] = 1; },
        onTornato: function (id) { if (H.forseR) delete H.forseR[id]; },
        onAddio: function (id) {
          var sparito = !!(H.forseR && H.forseR[id]); if (H.forseR) delete H.forseR[id];   // (sparito senza salutare: non ha toccato «Esci»)
          delete attesi[id];
          var g0 = guarda.length; guarda = guarda.filter(function (g) { return g.id !== id; });
          if (H.fase === "lobby") { posti = posti.filter(function (p) { return p.id !== id; }); bd(); return; }
          if (guarda.length !== g0) return bd();
          if (P) { P.esce(id, sparito); dopo(); }
        },
        onMsg: function (id, m) {
          if (!m || !m.t) return;
          if (m.t === "frase") return riceviFrase(id, m);   // ✍️ una frase da chi guarda
          if (m.t === "join") {
            delete attesi[id];   // (dopo una ripresa: è tornato)
            H.finSuaInv = {}; H.finSuaRientro[id] = 1;   // (🏆 chi rientra nella finale ritrova la sua frase risolta)
            var gia = posti.some(function (p) { return p.id === id; }), nomeJ = String(m.nome || "Amico").slice(0, 16);
            H.nomi[id] = nomeJ;
            if (Array.isArray(m.viste)) m.viste.slice(-VISTE_AMICI).forEach(function (h) { if (typeof h === "string" && h.length <= 8) H.visteAmici[h] = 1; });
            if (!gia && t.puoSedersi && !t.puoSedersi(id, nomeJ)) {   // nella Sala non è tra gli scelti: questa volta guarda
              if (!guarda.some(function (g) { return g.id === id; }) && guarda.length < 12) guarda.push({ id: id, nome: nomeJ });
              H.omini[id] = avatarValido(m.omino);
            }
            else if (!gia && H.fase === "lobby" && postoPer(id)) {
              var p = { id: id, nome: String(m.nome || "Amico").slice(0, 16), omino: avatarValido(m.omino) };
              posti.push(p); H.omini[id] = p.omino;
              if (posti.some(function (q) { return q.bot && stessoNome(q.nome, p.nome); })) rifaiBot();   // un bot col suo stesso nome: cambia bot
            }
            // era stato tolto (telefono spento più di 20 secondi) e torna: rientra nella partita
            if (gia && P && H.fase === "gioco" && P.torna(id)) { ciclo(); }
            rete.inviaVeloce({ t: "omini", omini: H.omini });
            bd();   // anche a chi rientra: si rivede la partita al suo posto
            return;
          }
          if (m.t === "azione") azione(id, m.a, m.x);
        },
        // (con la rete nuova arriva solo se la stanza non si apre proprio: a partita cominciata ci pensa il core)
        onErrore: function () { ferma(); clearTimeout(tAttesi); t.ricorda(null); errore(t, "Non riesco ad aprire la stanza. Controlla internet e riprova."); }
      };
      rete = SGNet.ospita(ID, cbRete, { ripresa: ripresa });   // (con la ripresa gli amici non tornano in saletta)
      if (ripresa) { if (rete && rete.codice) H.codice = rete.codice; riprendi(); } else bd();
    } else comincia();
  }

  // =========================================================
  //  OSPITE ONLINE: disegna le foto dell'host e manda solo le sue mosse
  // =========================================================
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var S = { rete: null, myId: null, nome: "", vm: null, omini: {}, ultimoJoin: 0 };
    // guardo soltanto (link con guarda=1): lo studio come chi guarda, niente tasti, niente join, niente trofei; in basso la targhetta del core
    var GUARDA = !!t.guarda;
    var cb = { sonoHost: false, online: true, myId: null, guarda: GUARDA, targa: GUARDA && !t.eliminazione, finSua: {},
      omini: function () { return S.omini; },
      onAzione: function (a, x) { if (S.rete) S.rete.invia({ t: "azione", a: a, x: x }); },
      onFrase: function (c, f) { if (S.rete) S.rete.invia({ t: "frase", c: c, f: f, nome: S.nome }); },   // ✍️ va solo all'host
      onEsci: function (gia) {
        var via = function () { if (S.rete) S.rete.chiudi(); t.esci(); };
        if (GUARDA && !gia) return t.conferma("Smetti di guardare?", "Torni dove eri prima.", "Esci", via);
        if (S.vm && S.vm.giocoFase === "gioco" && !gia) return t.conferma("Uscire dalla partita?", null, "Esci", via);   // la finestra dell'app
        via();
      } };
    if (t.nomeProfilo && t.nomeProfilo()) { S.nome = t.nomeProfilo(); collega(); } else chiediNome();
    function chiediNome() {
      var s = t.schermata({ chiara: true, icona: "🎡", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      var input = t.el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      s._contenuto.appendChild(input);
      s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        try { SG.audioCtx && SG.audioCtx(); } catch (e) {}
        S.nome = (input.value || "").trim().slice(0, 16) || "Amico"; collega();
      } }));
      t.mostra(s);
    }
    function join() { S.ultimoJoin = Date.now(); S.rete.invia({ t: "join", nome: S.nome, omino: t.mioOmino ? t.mioOmino(S.nome) : null, viste: listaViste().slice(-VISTE_AMICI) }); }
    function collega() {
      var s = t.schermata({ chiara: true, icona: GUARDA ? "👀" : "🎡", titolo: GUARDA ? "Guardo la partita…" : "Entro nella partita…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
      S.rete = SGNet.entra(codice, {
        onAperto: function (id) { S.myId = id; cb.myId = id; join(); },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== S.myId) return;
          if (m.t === "vm") {
            var v = S.vm = m.vm;
            // non sono (più) tra i giocatori ma c'è posto, oppure l'host mi aveva tolto: ripeto "join"
            var me = (v.giocatori || []).filter(function (p) { return p.id === S.myId; })[0];
            var guardo = GUARDA || (v.guarda || []).some(function (g) { return g.id === S.myId; });   // (nella Sala: non sono tra gli scelti; o guardo soltanto)
            if (S.myId && !guardo && (v.fase === "lobby" ? !me && v.giocatori.length < MAX : me && me.via && v.giocoFase === "gioco") && Date.now() - S.ultimoJoin > 2500) join();
            if (v.classifica && v.statFine && !GUARDA) salvaTrofei(v, S.myId, v.modo, v.difficolta);
            if (v.tab && v.tab.indexOf("_") < 0 && ["finemanche", "lampofine", "fcambio"].indexOf(v.fase) >= 0 && S.vistaK !== v.tab) { S.vistaK = v.tab; segnaVista(v.tab); }
            if (v.buste && !GUARDA && (FASI_BUSTA.indexOf(v.fase) >= 0 || v.fase === "fine")) v.buste.forEach(function (b) { if (b.id === S.myId && b.premio) incassa(v.gameId, b.premio); });   // ✉️ ho vinto io: le Speed Coins sul mio telefono
            disegna(t, v, cb);
          }
          else if (m.t === "omini") { S.omini = m.omini || {}; if (S.vm) disegna(t, S.vm, cb); }
          else if (m.t === "finSua" && m.to === S.myId && m.k) { cb.finSua[m.k] = String(m.f || ""); if (S.vm) disegna(t, S.vm, cb); }   // 🏆 la frase della finale che ho tutta davanti
          else if (m.t === "frasemsg" && m.to === S.myId && R && R.cb === cb) rispostaFrase(R, !!m.ok, String(m.msg || ""));
        },
        // chiusa apposta dall'host: sulla classifica finale la classifica resta (cambia solo la scritta), se no si avvisa
        onChiuso: function () {
          if (S.vm && S.vm.fase === "fine" && cb._notaFine && document.body.contains(cb._notaFine)) { cb._notaFine.textContent = "🚪 L'host ha chiuso la stanza."; return; }
          errore(t, "La partita è stata chiusa dall'host.");
        },
        // (arriva solo se il primo collegamento non riesce: a partita cominciata la rete si ricollega da sola)
        onErrore: function () { errore(t, "Problema di collegamento. Riprova."); }
      });
    }
  }

  // =========================================================
  //  DISEGNO: la saletta, poi lo STUDIO TV (come gli altri giochi di quiz).
  //  Il tabellone sta fisso in alto (sempre visibile, non si muove con la telecamera), la ruota sul maxischermo
  //  (al suo posto la campanella della frase lampo e le buste della finale), i concorrenti ai leggii, i tasti in basso.
  //  Suoni, facce e telecamera nascono dalle differenze tra una foto e l'altra: uguali su tutti i telefoni.
  // =========================================================
  var ST = null;   // lo studio del game show (js/studio.js)
  var R = null;    // la regia della partita in corso su questo telefono
  function disegna(t, vm, cb) {
    ST = window.SGStudio;
    if (vm.fase === "lobby") { R = null; return lobby(t, vm, cb); }
    if (vm.fase === "fine") {
      if (R && R.finita) return;   // la chiusura della puntata è già partita
      if (R && R.S.vivo() && !R.sigla) {   // "Fine della puntata!": telecamera sul vincitore, poi la classifica
        var ui = R; ui.finita = true; ui.cb = cb; fermaRegia(ui); ritmo(ui, null);
        ui.sopra.classList.add("via");
        var vinc = vm.classifica && vm.classifica.length ? ui.ids.indexOf(vm.classifica[0].id) : -1;
        // con la busta chi ha vinto l'abbiamo già festeggiato: basta un saluto
        var pari = vm.classifica && vm.classifica.length > 1 && vm.classifica[1].pos === 1 && !vm.classifica[1].uscito;
        var chiusura = vm.busta || vm.fin ? fineCorta(ui.S) : rivelaClassifica(ui, vm).then(function () {
          if (ui.S.vivo()) { ui.S.vista.classList.add("st-finita"); setTimeout(function () { try { SGCuore.prossimoAvviso(); } catch (e) {} }, 1200); }   // 🤫 adesso si sa chi ha vinto
          return ui.S.vivo() ? ST.finale(ui.S, vinc, pari ? "Pari merito! 🎡" : "Ha vinto La Ruota Fortunata! 🎡") : null; });
        Promise.resolve(chiusura).catch(function () {}).then(function () {
          if (R === ui && ui.S.vivo()) { R = null; finale(t, vm, ui.cb); }
        });
        return;
      }
      R = null; return finale(t, vm, cb);
    }
    // (da capo anche se il tavolo è un altro: l'amico che prende il posto dell'host sparito, Passo 5, non usa lo studio di quando era ospite)
    if (R && R.t !== t) { try { fermaRegia(R); } catch (e) {} R = null; }
    if (!R || !R.S.vivo()) R = creaStudioRuota(t, vm, cb);
    vm = vmMia(R, vm, cb);   // 🏆 nella finale ognuno vede il SUO tabellone e il SUO tempo
    R.cb = cb; R.vm = vm;
    if (R.sigla && !vm.sigla && vm.fase !== "lampo" || R.sigla && vm.lampo && vm.lampo.n > 0) R.taglia();   // (la partita è già andata avanti)
    if (!R.sigla) aggiorna(R, vm);
  }
  // 🏆 la finale per tutti: la foto vista da questo telefono. Chi gioca la finale ha il suo tabellone (solo le sue lettere;
  // quando l'ha risolta, la frase che ha scritto lui, che resta solo qui), le sue lettere chiamate e il suo tempo; chi guarda
  // (o chi ha già finito) vede il tabellone di base e il tempo del tabellone
  function vmMia(ui, vm, cb) {
    var F = vm.fin;
    if (!F || FASI_FIN.indexOf(vm.fase) < 0 || !F.b) return vm;
    var me = !cb.telefono && F.g ? F.g[cb.myId] : null, x = Object.assign({}, vm), k = (vm.gameId || "") + ":" + F.b, kt = k + ":" + (F.rip || 0);   // (F.rip: l'host ha ricaricato, il tempo riparte)
    x.ultime = []; x.resta = 0; x.kTempo = ""; x.grazia = 0; x.miaFin = me || null;
    if (me && !F.svela) {
      // (la frase tutta: me la manda l'host, solo a me; se no quella che ho scritto io)
      x.tab = cb.finSua && cb.finSua[k] || (me.ok && ui.finTesto && ui.finTesto[k]) || me.tab || vm.tab;
      x.chiamate = String(me.ch || "").split("").filter(function (c) { return c; });
      if (vm.fase === "frivela") x.ultime = x.chiamate.filter(function (L) { return FIN_DATE.indexOf(L) < 0; });
      else if (F.b === FIN_TABELLONI && x.chiamate.length) x.ultime = [x.chiamate[x.chiamate.length - 1]];
    }
    var gioca = !!me && !me.ok && !me.passo && !me.scad;
    if (vm.fase === "flettere" && F.restaL != null) { x.resta = F.restaL; x.kTempo = "fl:" + kt; x.tempoTot = T_FIN_LETTERE; }
    else if (vm.fase === "ftempo" && gioca && me.resta != null) { x.resta = me.resta; x.kTempo = "ft:" + kt + ":" + (me.pen || 0); x.tempoTot = F.T; }
    else if (vm.fase === "ftempo" && F.restaB != null) { x.resta = F.restaB; x.kTempo = "fb:" + kt; x.tempoTot = F.T; }
    return x;
  }
  // 🏁 (15 dic 2026, ripasso; il proprietario: «sempre suspense») la classifica si svela dall'ultimo al secondo, una riga alla volta
  // (2,2 s; 1,5 s da 5 in su), poi «E chi vince è…» e chi vince grande a tutto schermo. L'ordine è quello della foto di chi tiene
  // la partita (vm.classifica): uguale per tutti; i tempi sono fissi, niente a sorte. Ogni attesa finisce da sola.
  function rivelaClassifica(ui, vm) {
    var S = ui.S, el = S.t.el, cl = (vm.classifica || []).slice();
    if (cl.length < 2 || !S.vivo()) return Promise.resolve();
    var passo = cl.length > 4 ? 1500 : 2200, med = ["🥇", "🥈", "🥉"], cb = ui.cb || {};
    var lista = el("div", { class: "lista" }), box = el("div", { class: "ru-rivela" }, [ el("div", { class: "tit", text: "Classifica finale" }), lista ]);
    S.vista.appendChild(box); void box.offsetWidth; box.classList.add("on");
    function riga(r) {
      var nome = el("span", { class: "nome", text: r.nome + (r.id === cb.myId && !cb.telefono ? " (tu)" : "") });
      lista.insertBefore(el("div", { class: "riga" + (r.uscito ? " uscito" : "") }, [ el("span", { class: "pos", text: r.uscito ? "🚪" : med[r.pos - 1] || (r.pos + "°") }), nome, el("span", { class: "pt", text: fmtN(r.punti) }) ]), lista.firstChild);
      var fs = 19; while (fs > 12 && nome.scrollWidth > nome.clientWidth + 1) { fs -= 1; nome.style.fontSize = fs + "px"; }   // (il nome intero)
      bip(r.uscito ? 440 : 660 + 110 * Math.max(0, 4 - r.pos), 0.14, "triangle", 0.06);
    }
    return new Promise(function (fatto) {
      var k = cl.length - 1;
      function via() { box.classList.remove("on"); setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 450); }
      function prossima() {
        if (!S.vivo()) { via(); return fatto(); }
        if (k >= 1) { riga(cl[k--]); setTimeout(prossima, passo); return; }
        box.appendChild(el("div", { class: "attesa", text: "E chi vince è…" }));
        try { ST.FX.rullo(1.2); } catch (e) {}
        setTimeout(function () { fatto(); setTimeout(via, 250); }, 1500);
      }
      setTimeout(prossima, 600);
    });
  }
  function fineCorta(S) {
    ST.viaBarra(S); ST.logoSchermo(S); ST.cartelliGiu(S);
    ST.largo(S, 1000);
    ST.terzo(S, null, "Fine della puntata!", "Grazie a tutti e alla prossima!", "🎡");
    ST.pubblico(S, "applauso");
    return new Promise(function (fatto) { setTimeout(function () { ST.viaTerzo(S); fatto(); }, 2600); });
  }
  function nomiRound(r) {
    if (!r) return "";
    return [r.prenota ? "🔔" : "", r.express ? "🚂" : "", r.veloce ? "⚡" : "", r.finale ? "🏆" : "", r.mistero ? "❓" : "", r.cruci ? "🧩" : ""].join("");
  }
  function lobby(t, vm, cb) {
    var el = t.el, sp = nomiRound(vm.regole);
    var extra = [el("p", { class: "modulo-nota sl-doppione", text: "Da 2 a 4 alla ruota · " + "dopo ogni manche scegliete se continuare" + (sp ? " · round speciali " + sp : "") + (vm.regole && vm.regole.frasi === "nostre" ? " · ✍️ anche le vostre frasi" : "") + "." })];
    var dentro = vm.giocatori.some(function (p) { return p.id === cb.myId; });
    if (cb.sonoHost) {
      var nb = vm.giocatori.filter(function (p) { return p.bot; }).length;
      extra.push(el("div", { class: "ru-bot-riga sl-doppione" }, [
        el("span", { text: "🤖 Bot alla ruota: " + nb }),
        el("button", { class: "btn btn-fantasma btn-piccolo", text: "−", disabled: nb ? null : "disabled", onclick: function () { cb.onBot(false); } }),
        el("button", { class: "btn btn-fantasma btn-piccolo", text: "+", disabled: vm.giocatori.length < MAX && vm.piuBot !== false ? null : "disabled", onclick: function () { cb.onBot(true); } }) ]));
    }
    var guardo = !dentro && (vm.guarda || []).some(function (g) { return g.id === cb.myId; });   // nella Sala: non sono tra gli scelti
    var piena = !cb.sonoHost && !dentro && !guardo && !cb.guarda && vm.giocatori.length >= MAX;
    if (vm.guarda && vm.guarda.length) extra.push(el("p", { class: "modulo-nota", text: "👀 Guardano: " + vm.guarda.map(function (g) { return g.id === cb.myId ? "tu" : g.nome; }).join(", ") }));
    var s = t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: 2, puoiDaSolo: vm.giocatori.length >= 2, vuoti: Math.max(0, 2 - vm.giocatori.length),
      giocatori: vm.giocatori.map(function (p, i) { return { id: p.id, nome: p.nome, omino: (cb.omini() || {})[p.id] || (p.bot && window.SGOmino ? SGOmino.casuale(p.nome) : null), host: i === 0, tu: p.id === cb.myId, bot: p.bot }; }),
      bot: cb.sonoHost ? { piu: function () { cb.onBot(true); }, via: function (id) { cb.onBot(false, id); }, pieno: !(vm.giocatori.length < MAX && vm.piuBot !== false) } : null,   // (il «+» della fila dei gettoni)
      extra: extra, attesa: cb.guarda ? "Guardi la partita: si gira la ruota tra poco! 🎡" : cb.sonoHost || dentro ? "Aspetta che l'host cominci: si gira la ruota! 🎡" :
        guardo ? "Questa partita la guardi: si gira la ruota tra poco! 👀" : piena ? "Quando comincia, guarderai la partita. 👀" : "Un attimo: ti metto alla ruota…",
      // "Sei dentro!" e "Sto entrando…" li scrive il core; la ruota piena (4 posti) la sa solo il gioco
      spettatore: cb.guarda ? "👀 Guardi la partita" : guardo ? "👀 Questa volta guardi" : piena ? "👀 La ruota è piena: guarderai la partita" : null,
      onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  function creaStudioRuota(t, vm, cb) {
    stile();
    var el = t.el, ids = vm.giocatori.map(function (p) { return p.id; });
    var ui = { t: t, el: el, cb: cb, vm: vm, ids: ids, kTab: "", kTast: "", giroN: -1, scritto: [], cur: 0, prec: null, mostrati: {}, inq: "", barraH: -1, timer: [],
      fuori: {}, jolly: {}, kTempo: "", tabPrec: "", nuove: {}, lampoVisto: {}, schTipo: "", kOrol: "", finSel: [], finSelK: "" };
    ui.S = ST.crea(t, vm.giocatori.map(function (p) { return { nome: p.nome, omino: (cb.omini() || {})[p.id] || (window.SGOmino ? SGOmino.casuale(p.nome) : null) }; }),
      { io: cb.telefono ? -1 : ids.indexOf(cb.myId), esci: function () { fermaRegia(ui); ritmo(ui, null); ui.cb.onEsci(true); }, titolo: "La Ruota Fortunata", logo: ["LA RUOTA", "FORTUNATA"],
        senzaSchermo: true,   // 🎡 giro 3: niente maxischermo in mezzo; la ruota sta sul pavimento davanti ai concorrenti
        punti: false,         // 📺 senza studio: i punteggi sono quelli della Ruota (sotto il tabellone)
        dopoLayout: function () { if (ui.ruotaEl) mettiRuota(ui); } });
    var S = ui.S; S.vista.classList.add("sg-suspense");   // 🤫 (22 dic 2026) XP, livello e trofei («hai vinto») aspettano che la classifica finale dica chi ha vinto (js/cuore/trofei.js, avvisiFermi)
    // 📺 SENZA STUDIO (11 nov 2026, idea del proprietario): il tabellone sempre in alto; sotto, la ruota grande quando si gira
    // e la tastiera disegnata quando si scelgono le lettere (la ruota resta piccola sopra, se c'è posto)
    ui.flat = !!ST.piatto;
    if (ui.flat) S.vista.classList.add("ru-flat");
    ui.pc = ui.flat && pcRuota();   // 🖥️ sul computer le due colonne (la ruota più nitida: tela grande)
    if (ui.flat && pcLargo()) stilePc(ui);
    S.sopraLibero = 0.6;   // la telecamera può salire sopra lo studio: lassù c'è il tabellone
    S.vista.classList.add("ru-studio");
    if (cb.targa) S.vista.classList.add("ru-targa");   // chi guarda soltanto: la barra in basso lascia il posto alla targhetta del core
    // in alto, fisso: categoria, tabellone, cosa succede (e l'orologio dei momenti col fiato sospeso)
    ui.cat = el("div", { class: "ru-cat" });
    ui.tab = el("div", { class: "ru-tab" }); ui.celle = [];
    for (var r = 0; r < RIGHE_MAX; r++) for (var c = 0; c < COL; c++) {
      var d = el("div", { class: "ru-cella vuota" }); if (r >= RIGHE) d.hidden = true; ui.celle.push(d); ui.tab.appendChild(d);   // (le righe in più solo per il cruciverba)
      // mentre risolvi: tocchi una casella coperta per scriverci
      d.addEventListener("click", function (e) { var b = e.currentTarget._buco; if (ui.scrivi && b != null) { ui.cur = b; ui.ridisegna(); } });
    }
    ui.msg = el("div", { class: "ru-msg" });
    ui.orolN = el("b");
    ui.orol = el("div", { class: "ru-orol" }, [ ui.orolN ]);
    ui.punti = el("div", { class: "ru-punti" }); ui.chip = {};
    vm.giocatori.forEach(function (p, i) {
      var colI = (ST.COLORI || [])[i % 10] || "#ffc247", v = el("b"), tt = el("small"), c = el("span", { class: "ru-chip" }, [ el("i", { style: "background:" + colI }), el("span", { class: "n", text: p.nome }), v, tt ]);
      c._col = colI;
      if (ui.flat) {   // 🔢 (27 nov 2026, il proprietario: «priorità al nome e non all'emoticon»; «si vede il totale e i punti in gioco in quel round»):
        // il NOME intero in alto (niente faccina), sotto due numeri con l'etichetta, sempre uguali per tutti: MANCHE (i soldi di questa
        // manche, quelli che la Bancarotta porta via) e TOTALE (quelli al sicuro). Il colore di chi è: una lineetta sopra il nome.
        var mv = el("b", { class: "mv" }), tv = el("b", { class: "tv" });
        c.textContent = ""; c.className = "ru-chip tab2"; c.style.setProperty("--col", colI);
        c._n = el("span", { class: "n", text: p.nome });
        c._rm = el("span", { class: "r m" }, [ el("i", { text: "Manche" }), mv ]);
        c._rt = el("span", { class: "r t" }, [ el("i", { text: "Totale" }), tv ]);
        c._d = el("span", { class: "ru-delta" });   // il «+800» che salta fuori quando si incassa
        c._vola = el("span", { class: "ru-vola" });  // il «+1.200» che vola da Manche a Totale a fine manche
        c._rm.appendChild(c._d);   // (dentro la riga «Manche»: la copre giusta anche coi nomi lunghi rimpiccioliti)
        [ c._n, c._rm, c._rt, c._vola ].forEach(function (x) { c.appendChild(x); });
        v = mv; tt = tv;
      }
      c._v = v; c._t = tt; ui.chip[p.id] = c; ui.punti.appendChild(c);
      if (!ui.fitSu) { ui.fitSu = function () { if (!ui.S || !ui.S.vivo()) { window.removeEventListener("resize", ui.fitSu); return; } setTimeout(function () { Object.keys(ui.chip).forEach(function (id) { ui.chip[id]._fk = ""; }); fitChips(ui); }, 120); }; window.addEventListener("resize", ui.fitSu); }
    });
    if (ui.flat) {   // 🏷️ (15 dic 2026, ripasso) con i riquadri stretti (4 a 360 px) le etichette «Manche» e «Totale» una volta sola, a sinistra:
      // nei riquadri restano il nome intero e i due numeri interi
      ui.leg = el("span", { class: "ru-chip tab2 ru-leg", "aria-hidden": "true" }, [ el("span", { class: "n", text: "\u00a0" }),
        el("span", { class: "r m" }, [ el("i", { text: "Manche" }), el("b", { text: "0" }) ]), el("span", { class: "r t" }, [ el("i", { text: "Totale" }), el("b", { text: "0" }) ]) ]);
      ui.punti.insertBefore(ui.leg, ui.punti.firstChild);
    }
    ui.striscia = el("div", { class: "ru-striscia" }); ui.striscia.hidden = true;   // 🔔 i giochi veloci: campanella e «vale…» sotto il tabellone
    ui.sbagli = el("div", { class: "ru-sbagli" }); ui.sbagli.hidden = true;   // ❌ le lettere chiamate che non ci sono (14 nov 2026: la tastiera non c'è sempre)
    // 🎡 (19 nov 2026, il proprietario: «il tabellone non si deve muovere da là… fisso sopra»): categoria, tabellone e punteggi
    // SEMPRE nello stesso posto e della stessa misura; sotto cambia solo ruota ↔ tastiera (e la fine manche)
    ui.fm = el("div", { class: "ru-fm" }); ui.fm.hidden = true;   // 🏁 la fine manche: chi incassa, chi perde i soldi in gioco
    ui.sopra = el("div", { class: "ru-sopra" }, ST.piatto ? [ ui.cat, ui.tab, ui.punti, ui.sbagli, ui.striscia, ui.msg, ui.orol, ui.fm ] : [ ui.cat, ui.tab, ui.sbagli, ui.striscia, ui.msg, ui.punti, ui.orol ]);
    S.vista.appendChild(ui.sopra);
    // la ruota (sul pavimento dello studio, davanti ai concorrenti) e i tasti (nella barra in basso)
    ui.canvas = el("canvas", { class: "ru-disco", width: "600", height: "600" });
    ui.kRuota = (vm.regole && vm.regole.express ? "e" : "") + ":" + (vm.mist || "");
    // ❓ la scritta grande del Mistero (si apre… / +5.000! / BANCAROTTA!)
    ui.mistIco = el("div", { class: "ico", text: "❓" }); ui.mistTx = el("div", { class: "tx" }); ui.mistSub = el("div", { class: "sub" });
    ui.mist = el("div", { class: "ru-mist" }, [ ui.mistIco, ui.mistTx, ui.mistSub ]);
    ui.passaTx = el("b"); ui.passa = el("div", { class: "ru-passa" }, [ ui.passaTx ]); S.vista.appendChild(ui.passa);   // 📱 sullo stesso telefono: «Tocca a Giulia»
    S.vista.appendChild(ui.mist);
    // ✍️ chi guarda può mandare una frase all'host (online, con «Frasi: Anche le nostre»)
    ui.scriviNota = el("div", { class: "ru-scrivi-nota" });
    ui.scriviBtn = el("button", { class: "ru-btn scrivi", type: "button", text: "✍️ Scrivi una frase", onclick: function () { apriFormFrase(ui); } });
    ui.scriviR = el("div", { class: "ru-scrivi-riga" }, [ ui.scriviNota, ui.scriviBtn ]);
    ui.scriviR.hidden = true;
    creaRuota(ui);
    if (ui.flat) fondoStudio(ui);   // 🌌 (27 nov 2026) dietro, le luci dello studio che si muovono piano
    // la frase lampo sul maxischermo: la campanella
    ui.campana = el("div", { class: "ru-campana", text: "🔔" });
    ui.lampoSub = el("div", { class: "ru-sch-sub" });
    ui.lampoTit = el("div", { class: "ru-sch-tit", text: "PRENOTA!" });
    ui.panLampo = el("div", { class: "ru-quadro ru-lampo-sch" }, [ ui.campana, ui.lampoTit, ui.lampoSub ]);
    ui.striscia.appendChild(ui.panLampo);
    // la finale sul maxischermo: le buste
    ui.busteTit = el("div", { class: "ru-sch-tit piccolo" });
    ui.busteRiga = el("div", { class: "ru-buste" }); ui.buste = [];
    for (var k = 0; k < BUSTE.length; k++) {
      var bv = el("b", { class: "v" }), bu = el("div", { class: "ru-busta" }, [ el("span", { class: "n", text: String(k + 1) }), bv ]);
      bu._v = bv; ui.buste.push(bu); ui.busteRiga.appendChild(bu);
    }
    ui.busteSub = el("div", { class: "ru-sch-sub" });
    ui.panBuste = el("div", { class: "ru-quadro ru-buste-sch" }, [ ui.busteTit, ui.busteRiga, ui.busteSub ]);
    // 🏆 la finale per tutti sul maxischermo: che tabellone è e chi l'ha già risolta
    ui.finTit = el("div", { class: "ru-sch-tit piccolo" }); ui.finSub = el("div", { class: "ru-sch-sub" });
    ui.finLista = el("div", { class: "ru-fin-lista" }); ui.finRighe = {};
    ui.panFin = el("div", { class: "ru-quadro ru-fin-sch" }, [ ui.finTit, ui.finSub, ui.finLista ]);
    // (il riquadro nella scena, al posto del maxischermo: le buste e chi ha risolto la finale)
    ui.quadroIn = el("div", { class: "ru-quadro-in" });
    ui.quadro = el("div", { class: "ru-quadro-box" }, [ ui.quadroIn ]);
    S.vista.appendChild(ui.quadro);
    ui.azioni = el("div", { class: "ru-azioni" });
    ui.kb = creaTastiera(ui);   // ⌨️ fissa in basso per tutti
    // 📺 senza studio: se il tabellone o i tasti in basso cambiano altezza (una riga in più, una faccina che arriva), la ruota si rimette in mezzo
    if (ui.flat && window.ResizeObserver) {
      ui.ro = new ResizeObserver(function () {
        if (!S.vivo()) { ui.ro.disconnect(); return; }
        if (ui.rafMis) return;   // (le misure al fotogramma dopo: cambiare il tabellone dentro la notifica la farebbe ripartire in tondo)
        ui.rafMis = requestAnimationFrame(function () { ui.rafMis = 0; if (!S.vivo()) return; if (ui.kCatW !== ui.cat.clientWidth) { ui.kCatW = ui.cat.clientWidth; catInDueRighe(ui); ui.kCatW = ui.cat.clientWidth; } adattaTab(ui); if (ui.alta) posAlto(ui); if (ui.quadro.classList.contains("on")) posQuadro(ui); nienteSopraBarra(ui); });
      });
      ui.ro.observe(S.barraEl); ui.ro.observe(ui.sopra);
    }
    // la barretta del tempo che resta a chi deve toccare (si accorcia da sola, senza ridisegnare i tasti)
    ui.tempoBar = el("i"); ui.tempo = el("div", { class: "ru-tempo" }, [ ui.tempoBar ]);
    // il Jolly sul leggio di chi ce l'ha
    // (senza studio: sui punteggi della Ruota)
    ui.jb = S.L.map(function (X, i) { var j = el("div", { class: "ru-jolly" }); (ui.flat && ui.chip[ids[i]] || X.el).appendChild(j); return j; });
    ui.lk = S.L.map(function (X, i) { var j = el("div", { class: "ru-lock", text: "🔒" }); if (!ui.flat) X.el.appendChild(j); return j; });   // (senza studio il 🔒 sta già nei punti)
    vm.giocatori.forEach(function (p, i) { ST.puntiLeggio(S, i, p.soldi); ui.mostrati[p.id] = p.soldi; });
    function via() { ui.schTipo = ""; ui.kTab = ""; ui.sopra.classList.remove("sigla"); schermo(ui, ui.vm); var kbGiu = ui.kb.el; ST.barra(S, ui.cb.guarda ? [ ui.tempo, ui.azioni, kbGiu ] : [ ui.tempo, ui.azioni, kbGiu, ui.scriviR ]); ui.sopra.classList.remove("via"); }   // ⌨️ (27 nov 2026) la tastiera IN BASSO, vicino al pollice; la scritta che aiuta, una sola, sopra   // (chi guarda col link non scrive frasi: la riga non c’è proprio)
    if (vm.sigla) {   // a inizio partita la sigla dello studio (il tabellone compare dopo); quando si rigioca, una corta
      ui.sigla = true; ui.sopra.classList.add("sigla"); if (!ui.flat) nomeSulTabellone(ui);   // (senza studio niente scritta sul tabellone: finiva sotto i nomi della presentazione)
      Promise.resolve(vm.sigla === "corta" ? siglaCorta(S) : ST.apertura(S)).catch(function () {}).then(function () {
        if (ui.cb.onSiglaFinita) ui.cb.onSiglaFinita();
        if (ui.tagliata) return;
        ui.sigla = false;
        if (!S.vivo() || R !== ui || ui.finita) return;
        via(); aggiorna(ui, ui.vm);
      });
    } else via();
    ui.taglia = function () { if (!ui.sigla) return; ui.sigla = false; ui.tagliata = true; ST.viaTerzo(S); if (ST.fineApertura) ST.fineApertura(S); via(); };   // (senza studio: via anche il velo della presentazione)
    return ui;
  }
  // quando si rigioca: un saluto veloce invece della presentazione dei concorrenti
  function siglaCorta(S) {
    ST.viaBarra(S); ST.logoSchermo(S);
    ST.largo(S, 0);
    ST.terzo(S, null, "Si gioca ancora!", "La Ruota Fortunata", "🎡");
    ST.pubblico(S, "applauso");
    return new Promise(function (fatto) { setTimeout(function () { ST.viaTerzo(S); fatto(); }, SIGLA_CORTA); });
  }
  // 🎡 giro 3 (7 nov 2026): la ruota come nel programma vero. Sta sul pavimento DAVANTI ai concorrenti (vista in prospettiva);
  // quando tocca girare la telecamera va SOPRA la ruota (vista dall'alto, grande) e si gira col dito: si trascina e si lancia.
  // Pezzi: il disco (canvas che gira, disegnato una volta), l'anello d'oro e le lampadine (fermi: le lampadine «corrono»
  // accendendosi a turno, solo trasparenza), la lancetta che batte sui chiodi, la mano di chi gira. Si anima solo transform/opacity.
  function disegnaRuota(cv, spicchi) {
    var c = cv.getContext("2d"), Rr = 300, Rs = 274, passo = Math.PI * 2 / spicchi.length, sc = cv.width / 600;
    c.setTransform(sc, 0, 0, sc, 0, 0); c.clearRect(0, 0, 600, 600);   // (si ridisegna quando arriva o si apre il Mistero; tela piccola = stessa ruota in scala)
    c.translate(Rr, Rr);
    c.beginPath(); c.arc(0, 0, Rs + 2, 0, Math.PI * 2); c.fillStyle = "#1a0f00"; c.fill();
    spicchi.forEach(function (sp, i) {
      var a0 = -Math.PI / 2 + i * passo, a1 = a0 + passo, s = sp.s;
      var col = s === "bancarotta" ? "#0b0b12" : s === "passa" ? "#f4f5fa" : s === "jolly" ? "#14b39a" : s === "express" ? "#c2187a" : s === "mistero" ? "#10133a" : s === "raddoppia" ? "#ffc247" : COLORI[i % COLORI.length];
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, Rs, a0, a1); c.closePath();
      c.fillStyle = col; c.fill();
      if (s === "raddoppia" || s === "jolly") {   // gli spicchi speciali luccicano un po' (oro, smeraldo)
        var gl = c.createLinearGradient(Math.cos(a0) * Rs, Math.sin(a0) * Rs, Math.cos(a1) * Rs, Math.sin(a1) * Rs);
        gl.addColorStop(0, "rgba(255,255,255,.35)"); gl.addColorStop(0.5, "rgba(255,255,255,0)"); gl.addColorStop(1, "rgba(255,255,255,.25)");
        c.fillStyle = gl; c.fill();
      }
      // luce morbida: un po' più scuro vicino al perno, un filo di luce verso il bordo (la ruota sembra in rilievo)
      var g = c.createRadialGradient(0, 0, 20, 0, 0, Rs);
      g.addColorStop(0, "rgba(0,0,0,.42)"); g.addColorStop(0.42, "rgba(0,0,0,.05)"); g.addColorStop(0.9, "rgba(255,255,255,.08)"); g.addColorStop(1, "rgba(0,0,0,.18)");
      c.fillStyle = g; c.fill();
      c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 2.5; c.stroke();
      // la scritta lungo il raggio, grande e leggibile (bordo scuro sui colori, chiaro sul bianco e sull'oro)
      if (sp.v && !s) {   // 🔢 (27 nov 2026, il proprietario: «008» al posto di 800) le cifre una sotto l'altra, dritte verso il bordo, come in TV:
        // sotto la lancetta (dove si guarda) si leggono sempre dritte, e nessuna metà della ruota le mostra al contrario
        var cifre = fmtN(sp.v).split(""), fz = cifre.length > 3 ? 31 : 36, rr0 = Rs - 32, am = a0 + passo / 2, tc = COLORI_TESTO[col] || "#fff";
        c.font = "900 " + fz + "px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round";
        cifre.forEach(function (ch) {
          var punto = ch === ".", rr = rr0 - (punto ? fz * 0.12 : 0);
          c.save(); c.rotate(am); c.translate(rr, 0); c.rotate(Math.PI / 2);
          if (punto) { c.beginPath(); c.arc(0, -fz * 0.05, 3.6, 0, Math.PI * 2); c.fillStyle = tc; c.fill(); }
          else { c.lineWidth = 5; c.strokeStyle = COLORI_TESTO[col] ? "rgba(255,255,255,.5)" : "rgba(0,0,0,.55)"; c.strokeText(ch, 0, 0); c.fillStyle = tc; c.fillText(ch, 0, 0); }
          c.restore();
          rr0 -= punto ? fz * 0.42 : fz * 0.86;
        });
        return;
      }
      c.save(); c.rotate(a0 + passo / 2); c.textAlign = "right"; c.textBaseline = "middle";
      var tx = s === "bancarotta" ? "BANCAROTTA" : s === "passa" ? "PASSA" : s === "jolly" ? "JOLLY" : s === "express" ? "EXPRESS" : s === "mistero" ? "? MISTERO ?" : s === "raddoppia" ? "RADDOPPIA ×2" : fmtN(sp.v);
      var chiaro = s === "passa" || s === "raddoppia" || COLORI_TESTO[col];
      c.font = "900 " + (s ? (tx.length > 9 ? 21 : 25) : sp.v >= 1000 ? 35 : 40) + "px system-ui, sans-serif";
      c.lineJoin = "round"; c.lineWidth = 6; c.strokeStyle = chiaro ? "rgba(255,255,255,.55)" : "rgba(0,0,0,.6)";
      c.strokeText(tx, Rs - 33, 1);
      c.fillStyle = s === "passa" || s === "raddoppia" ? "#1b1f3a" : s === "express" ? "#ffe9a8" : s === "mistero" ? "#ffc247" : s === "jolly" ? "#fff7d6" : (COLORI_TESTO[col] || "#fff");
      c.fillText(tx, Rs - 33, 1);
      c.restore();
    });
    // i chiodi: quelli grandi sul confine tra uno spicchio e l'altro, quelli piccoli (metà) a metà spicchio. La lancetta batte
    // su tutti e due, e il tic si sente SOLO quando passa un chiodo che si vede (19 nov 2026, il proprietario: «crea suspense»).
    // Stesso stile dei pallini della ruotina della Mini Asta (oro con la luce in alto a sinistra, ombra, filo scuro)
    pallini(c, spicchi.length * 2, 12, Rs - 5 - 12);
  }
  function pallini(c, n, pg, rp) {
    var h, an, rr, px, py, gp;
    c.save(); c.shadowColor = "rgba(0,0,0,.5)"; c.shadowBlur = 3; c.shadowOffsetY = 1;
    for (h = 0; h < n; h++) {
      an = -Math.PI / 2 + h * Math.PI * 2 / n; rr = h % 2 ? pg / 2 : pg; px = Math.cos(an) * rp; py = Math.sin(an) * rp;
      gp = c.createRadialGradient(px - rr * 0.35, py - rr * 0.35, rr * 0.1, px, py, rr);
      gp.addColorStop(0, "#fffbe6"); gp.addColorStop(0.55, "#ffd66b"); gp.addColorStop(1, "#d99a12");
      c.beginPath(); c.arc(px, py, rr, 0, Math.PI * 2); c.fillStyle = gp; c.fill();
    }
    c.restore();
    for (h = 0; h < n; h++) { an = -Math.PI / 2 + h * Math.PI * 2 / n; rr = h % 2 ? pg / 2 : pg; c.beginPath(); c.arc(Math.cos(an) * rp, Math.sin(an) * rp, rr, 0, Math.PI * 2); c.lineWidth = 1.5; c.strokeStyle = "rgba(110,64,0,.6)"; c.stroke(); }
  }
  // l'anello d'oro intorno al disco (fermo) con gli attacchi delle lampadine
  var N_LAMP = 48;
  function disegnaAnello(cv) {
    var c = cv.getContext("2d"), k;
    c.setTransform(cv.width / 600, 0, 0, cv.width / 600, 0, 0); c.clearRect(0, 0, 600, 600); c.translate(300, 300);
    var g = c.createRadialGradient(0, 0, 268, 0, 0, 300);
    g.addColorStop(0, "#6a3f00"); g.addColorStop(0.18, "#ffd76a"); g.addColorStop(0.45, "#c3830f"); g.addColorStop(0.75, "#ffe9a6"); g.addColorStop(1, "#7a4c04");
    c.beginPath(); c.arc(0, 0, 299, 0, Math.PI * 2); c.arc(0, 0, 271, 0, Math.PI * 2, true); c.fillStyle = g; c.fill();
    c.beginPath(); c.arc(0, 0, 271, 0, Math.PI * 2); c.lineWidth = 2; c.strokeStyle = "#3a2200"; c.stroke();
    // (27 nov 2026, il proprietario: le lampadine fuori «proprio orribile») niente lampadine: un bordo d'oro liscio, con un filo di luce
    c.beginPath(); c.arc(0, 0, 296, 0, Math.PI * 2); c.lineWidth = 2; c.strokeStyle = "rgba(255,246,214,.55)"; c.stroke();
    c.beginPath(); c.arc(0, 0, 285, -Math.PI * 0.95, -Math.PI * 0.55); c.lineWidth = 3; c.lineCap = "round"; c.strokeStyle = "rgba(255,255,255,.45)"; c.stroke();
  }
  // le lampadine accese: una tela per quelle pari e una per quelle dispari (girando si accendono a turno e sembrano correre)
  function disegnaLampadine(cv, par) {
    var c = cv.getContext("2d"), k;
    c.setTransform(cv.width / 600, 0, 0, cv.width / 600, 0, 0); c.clearRect(0, 0, 600, 600); c.translate(300, 300);
    for (k = par; k < N_LAMP; k += 2) {
      var al = -Math.PI / 2 + (k + 0.5) * Math.PI * 2 / N_LAMP, x = Math.cos(al) * 285.5, y = Math.sin(al) * 285.5;
      var g = c.createRadialGradient(x, y, 0, x, y, 15); g.addColorStop(0, "rgba(255,245,200,.95)"); g.addColorStop(0.35, "rgba(255,214,110,.6)"); g.addColorStop(1, "rgba(255,190,60,0)");
      c.fillStyle = g; c.beginPath(); c.arc(x, y, 15, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(x, y, 4.6, 0, Math.PI * 2); c.fillStyle = "#fffbe8"; c.fill();
    }
  }
  var SVG_LANCETTA = "<svg viewBox='0 0 30 46'><path d='M8.5 12 L15 44 L21.5 12 Z' fill='#e8262f' stroke='#fff' stroke-width='2.2' stroke-linejoin='round'/>" +
    "<circle cx='15' cy='9.5' r='8' fill='#ffd76a' stroke='#7a4a00' stroke-width='2'/><circle cx='15' cy='9.5' r='3.4' fill='#7a4a00'/></svg>";
  // la mano (un guanto del colore di chi gira) che scende sul bordo e spinge un piolo
  var SVG_MANO = "<svg viewBox='0 0 40 50'><path d='M9 3h22a4 4 0 0 1 4 4v15c0 3-1 5-2 7l-1 3v12a3.2 3.2 0 0 1-6.4 0V34h-.8v10.5a3.2 3.2 0 0 1-6.4 0V34h-.8v8a3.2 3.2 0 0 1-6.4 0V30l-3.4-4.3C5.6 23 5 21 5 18V7a4 4 0 0 1 4-4z' " +
    "style='fill:var(--col,#ffc247)' stroke='#fff' stroke-width='2.4' stroke-linejoin='round'/><rect x='7' y='1.5' width='26' height='8' rx='3' fill='#fff' opacity='.92'/></svg>";
  // Due ruote uguali che girano insieme: quella sul pavimento dello studio (piccola, in prospettiva, ui.canvas) e quella
  // «vista dall'alto» (ui.canvasA): quando tocca girare compare grande al centro della parte libera dello schermo e lo studio
  // intorno si scurisce (come la telecamera che va sopra la ruota). Così è sempre intera e grande, su ogni telefono.
  function creaRuota(ui) {
    var el = ui.el, S = ui.S;
    // sul pavimento: tele più piccole (la ruota lì è piccola)
    ui.canvas.width = ui.canvas.height = 300;
    function tela(cls, w) { return el("canvas", { class: cls, width: String(w), height: String(w) }); }
    var an = tela("ru-anello", 300), la = tela("ru-lamp a", 300), lb = tela("ru-lamp b", 300);
    if (!ui.flat) { disegnaAnello(an); disegnaLampadine(la, 0); disegnaLampadine(lb, 1); }   // (senza studio la ruota sul pavimento non c'è: niente disegni inutili)
    ui.lancPav = el("div", { class: "ru-lancetta", html: SVG_LANCETTA });
    ui.piatto = el("div", { class: "ru-piatto" }, [ ui.canvas, an, la, lb, el("div", { class: "ru-centro" }), ui.lancPav ]);
    ui.ombra = el("div", { class: "ru-ombra" });
    ui.ruotaEl = el("div", { class: "ru-ruota" }, [ ui.ombra, ui.piatto ]);
    if (!ui.flat) S.mondo.appendChild(ui.ruotaEl);   // (senza studio non c'è il pavimento: la ruota è solo quella grande)
    // vista dall'alto: grande, sopra lo studio (sotto il tabellone e la tastiera)
    ui.canvasA = tela("ru-disco", ui.pc ? 1200 : 600);
    ui.anello = tela("ru-anello", ui.pc ? 1200 : 600); disegnaAnello(ui.anello);
    ui.lampA = tela("ru-lamp a", 600); disegnaLampadine(ui.lampA, 0);
    ui.lampB = tela("ru-lamp b", 600); disegnaLampadine(ui.lampB, 1);
    ui.lancetta = el("div", { class: "ru-lancetta", html: SVG_LANCETTA });
    ui.oro = el("div", { class: "ru-oro" });
    ui.luce = tela("ru-luce", 600);   // ✨ la luce sullo spicchio vinto (ferma, in alto sotto la lancetta: lì si ferma sempre lo spicchio)
    // (27 nov 2026) senza studio niente lampadine; il disco sta in un contenitore che dondola piano quando tocca a me girare,
    // e intorno l'anello di luce che pulsa (la ruota «si sveglia»: niente mani né scritte)
    ui.dondola = el("div", { class: "ru-dondola" }, [ ui.canvasA, ui.luce ]);
    ui.piattoA = el("div", { class: "ru-piatto-alto" }, (ui.flat ? [ ui.dondola, ui.anello, el("div", { class: "ru-sveglia" }) ] : [ ui.canvasA, ui.luce, ui.anello, ui.lampA, ui.lampB ]).concat([ el("div", { class: "ru-centro" }), el("div", { class: "ru-invito" }), ui.oro, ui.lancetta ]));
    ui.manoEl = el("div", { class: "ru-mano", html: SVG_MANO });
    ui.buio = el("div", { class: "ru-buio" });
    ui.altoEl = el("div", { class: "ru-alto" }, [ ui.buio, ui.piattoA, ui.manoEl ]);
    S.vista.appendChild(ui.altoEl);
    ridisegnaRuote(ui, spicchiDi(ui.vm.regole && ui.vm.regole.express, ui.vm.mist));
    mettiRuota(ui);
    trascinaRuota(ui);
  }
  // 🌌 (27 nov 2026, il proprietario: «qualcosa di più, forse animato, con delle lucine viola… non deve appesantire per nessun motivo»)
  // lo sfondo dello studio: tre luci morbide (viola, lampone, ciano) su una tela piccolissima (72 px) che il telefono ingrandisce, come
  // lo sfondo dell'app; al massimo 20 disegni al secondo, ferma mentre la ruota gira (la ruota prima di tutto), con l'app in secondo
  // piano e con «riduci movimento» (lì un disegno solo). Più un faretto fermo dietro la ruota (CSS).
  var LUCI_STUDIO = [
    { c: "140,90,255", a: 0.34, r: 0.95, x: 0.12, y: 0.18, ax: 0.2, ay: 0.12, tx: 23, ty: 17 },
    { c: "224,34,90", a: 0.26, r: 0.85, x: 0.92, y: 0.42, ax: 0.16, ay: 0.16, tx: 19, ty: 27 },
    { c: "79,216,255", a: 0.14, r: 0.9, x: 0.2, y: 0.9, ax: 0.22, ay: 0.08, tx: 29, ty: 21 },
    { c: "170,80,255", a: 0.2, r: 0.7, x: 0.75, y: 0.95, ax: 0.18, ay: 0.06, tx: 31, ty: 13 }
  ];
  function fondoStudio(ui) {
    var S = ui.S, cv = ui.el("canvas", { class: "ru-fondo", width: "72", height: "128" }), c = cv.getContext("2d"), ult = 0, giro = 0;
    S.vista.insertBefore(cv, S.vista.firstChild);
    var fermo = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    function disegna(t) {
      var W = 72, H = 128, s = t / 1000;
      c.clearRect(0, 0, W, H);
      LUCI_STUDIO.forEach(function (l) {
        var x = (l.x + l.ax * Math.sin(s * 6.283 / l.tx)) * W, y = (l.y + l.ay * Math.cos(s * 6.283 / l.ty)) * H, r = l.r * W;
        var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(" + l.c + "," + l.a + ")"); g.addColorStop(1, "rgba(" + l.c + ",0)");
        c.fillStyle = g; c.fillRect(0, 0, W, H);
      });
    }
    function passo(t) {
      giro = 0;
      if (!S.vivo() || ui.finita) return;
      if (!document.hidden && !ui.rafGiro && t - ult > 50) { ult = t; disegna(t); }
      if (!fermo) giro = requestAnimationFrame(passo);
    }
    disegna(performance.now());
    if (!fermo) giro = requestAnimationFrame(passo);
    document.addEventListener("visibilitychange", function () { if (!document.hidden && !giro && !fermo && S.vivo()) giro = requestAnimationFrame(passo); });
  }
  function ridisegnaRuote(ui, spicchi) { if (!ui.flat) disegnaRuota(ui.canvas, spicchi); disegnaRuota(ui.canvasA, spicchi); }
  // ✨ la luce sullo spicchio vinto: si disegna una volta quando la ruota si ferma (rossa sulla Bancarotta), poi solo trasparenza
  function luceSu(ui, s, off) {
    var cv = ui.luce; if (!cv || !cv.getContext) return;
    var o = (+off || 0) * Math.PI / 180;
    var c = cv.getContext("2d"), col = s && s.s === "bancarotta" ? "255,70,95" : s && s.s === "passa" ? "200,206,230" : "255,232,150", a0 = -Math.PI / 2 - Math.PI / 24 + o, a1 = -Math.PI / 2 + Math.PI / 24 + o;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 600, 600); c.translate(300, 300);
    c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 272, a0, a1); c.closePath();
    var g = c.createRadialGradient(0, 0, 50, 0, 0, 272);
    g.addColorStop(0, "rgba(" + col + ",0)"); g.addColorStop(0.5, "rgba(" + col + ",.22)"); g.addColorStop(1, "rgba(" + col + ",.62)");
    c.fillStyle = g; c.fill();
    c.lineJoin = "round"; c.shadowColor = "rgba(" + col + ",1)"; c.shadowBlur = 16; c.lineWidth = 7; c.strokeStyle = "rgba(" + col + ",.95)"; c.stroke();
    c.shadowBlur = 0; c.lineWidth = 2.5; c.strokeStyle = "rgba(255,255,255,.95)"; c.stroke();
    rianima(cv, "on");
  }
  function luceVia(ui) { if (ui.luce && ui.luce.classList.contains("on")) ui.luce.classList.remove("on"); }
  function ruotaA(ui, ang) { var tr = "rotate(" + (+ang || 0).toFixed(2) + "deg)"; ui.canvas.style.transform = tr; ui.canvasA.style.transform = tr; }
  // dove sta la ruota nello studio: sul pavimento, davanti ai leggii, larga quasi tutto lo studio; schiacciata in prospettiva (k)
  function mettiRuota(ui) {
    var S = ui.S, VW = S.VW, VH = S.VH, H = S.H, W = S.W, bott = 0;
    (S.posti || []).forEach(function (p) { bott = Math.max(bott, p.top + 1.35 * p.w); });
    var D = Math.min(1.62 * VW, 0.9 * H), yb = H - 0.012 * VH, k = Math.max(0.24, Math.min(0.42, (yb - bott + 0.05 * VW) / D));
    ui.G = { cx: W / 2, yb: yb, D: D, k: k };
    var e = ui.ruotaEl.style; e.left = (W / 2 - D / 2).toFixed(1) + "px"; e.top = (yb - D).toFixed(1) + "px"; e.width = e.height = D.toFixed(1) + "px";
    ui.ruotaEl.style.setProperty("--k", k.toFixed(4)); ui.ruotaEl.style.setProperty("--sp", (D * 0.028).toFixed(1) + "px");
    if (ui.alta) posAlto(ui);
    if (ui.quadro && ui.quadro.classList.contains("on")) posQuadro(ui);
  }
  // la ruota vista dall'alto: al centro della parte di schermo tra il tabellone e la tastiera, grande quanto ci sta
  function posAlto(ui) {
    if (ui.flat) return posAltoFlat(ui);
    var S = ui.S, b = banda(ui), h = b.bot - b.top, d = Math.max(120, Math.min(S.VW * 0.94, h * 0.95));
    var x = (S.VW - d) / 2, y = b.top + (h - d) / 2, k = Math.round(x) + "|" + Math.round(y) + "|" + Math.round(d);
    if (k === ui.kAlto) return;
    ui.kAlto = k; ui.A = { x: x, y: y, d: d };
    var p = ui.piattoA.style; p.left = x.toFixed(1) + "px"; p.top = y.toFixed(1) + "px"; p.width = p.height = d.toFixed(1) + "px";
    ui.buio.style.background = "radial-gradient(circle at " + (x + d / 2).toFixed(0) + "px " + (y + d / 2).toFixed(0) + "px,rgba(4,5,14,.25) " + (d * 0.48).toFixed(0) + "px,rgba(4,5,14,.86) " + (d * 0.62).toFixed(0) + "px,rgba(4,5,14,.93))";
    ui.manoEl.style.width = ui.manoEl.style.height = (d * 0.17).toFixed(1) + "px";
  }
  // 📺 senza studio: la ruota ha una grandezza sola (larga quasi quanto lo schermo) e si rimpicciolisce con transform (niente scatti).
  // Sta SOLO nella striscia libera tra i punteggi e la riga che dice cosa fare (la striscia taglia quello che esce: mai sopra le
  // scritte). Quando è la protagonista (si gira, o si guarda dov'è finita) è più grande che può: se non ci sta intera esce un po'
  // in fondo (si vede grande la parte che conta, in alto sotto la lancetta). Piccola e intera sopra la tastiera, nascosta se non ci sta.
  function posAltoFlat(ui) {
    var S = ui.S, b = banda(ui, true), h = Math.max(0, b.bot - b.top), D0 = Math.round(S.VW * 0.98);
    var su = 0.06, giu = 0.02;   // (la lancetta sporge sopra la ruota del 5%; 15 nov 2026, il proprietario: «tagliata in basso non mi va bene»: sempre INTERA)
    var d = Math.max(0, Math.min(D0, h / (1 + su + giu)));
    d = Math.min(d, S.VW * (ui.modo === "ruota" ? 0.97 : 0.8));   // (28 nov 2026, il proprietario: «la ruota è la cosa principale, facciamola più grande possibile»)   // 🎡 (27 nov 2026) sempre della stessa misura, grande quanto ci sta (intera)
    var serve = d * (1 + su + giu), y = (serve <= h ? (h - serve) / 2 : 0) + d * su, x = (S.VW - d) / 2;   // (y: dentro la striscia)
    var k = [Math.round(b.top), Math.round(h), Math.round(x), Math.round(y), Math.round(d), D0].join("|");
    if (k === ui.kAlto) return;
    ui.kAlto = k; ui.A = { x: x, y: y, d: d };
    var ae = ui.altoEl.style; ae.top = b.top.toFixed(1) + "px"; ae.height = h.toFixed(1) + "px";
    var p = ui.piattoA.style; p.left = "0px"; p.top = "0px"; p.width = p.height = D0 + "px";
    var s = d / D0;
    p.setProperty("--tx", x.toFixed(1) + "px"); p.setProperty("--ty", y.toFixed(1) + "px"); p.setProperty("--s", s.toFixed(4));
    // 🔍 vicino (lo zoom degli ultimi 1,5 s): la ruota grande più di due volte, la lancetta in alto al centro della striscia
    var sv = Math.min(D0 * 2.3, Math.max(D0 * 1.6, h * 1.9)) / D0, dv = D0 * sv;
    p.setProperty("--txv", ((S.VW - dv) / 2).toFixed(1) + "px"); p.setProperty("--tyv", (dv * su + 6).toFixed(1) + "px"); p.setProperty("--sv", sv.toFixed(4));
    ui.altoEl.classList.toggle("nascosta", d < (ui.modo === "lettere" ? 130 : 72));
    ui.manoEl.style.width = ui.manoEl.style.height = (d * 0.17).toFixed(1) + "px";
    var vs = S.vista.style; vs.setProperty("--ru-mezzo", b.top.toFixed(0) + "px");   // (le scritte di passaggio stanno qui, sotto il tabellone)
  }
  // 📺 senza studio, quando la ruota non c'è: il tabellone si allunga nello spazio libero (caselle più alte, lettere più grandi)
  // ---- 🖥️ SUL COMPUTER: la Ruota a due colonne (8 dic 2026, il proprietario ha scelto la proposta B della chat del computer) ----
  // Solo col mouse e lo schermo largo (la stessa media di SG.computer()): a sinistra la ruota grandissima, sempre intera, anche mentre
  // si sceglie la consonante (ferma sullo spicchio preso); a destra la categoria, il tabellone, i punteggi e, a chi sceglie, la tastiera;
  // nei giochi veloci niente ruota e il tabellone grande al centro. Niente zoom alla fine del giro: la ruota è già grande.
  // Le misure dipendono dallo schermo, quindi lo stile si scrive qui e si riscrive quando cambia la finestra; sta tutto dentro la
  // media del computer: sul telefono e sul tablet non cambia niente. PC_LARGO = false: la colonna di prima.
  var PC_LARGO = true;
  var MQ_PC = "@media (hover:hover) and (pointer:fine) and (min-width:900px) and (min-aspect-ratio:5/4){";
  function pcLargo() { return PC_LARGO || window.__pcLargo === true; }
  function pcRuota() { return pcLargo() && !!(window.SG && SG.computer && SG.computer()); }
  // il tabellone con la casella alta FORMA_CELLA volte la sua larghezza (12 colonne, bordo 7, spazio 3), dato il posto
  function tabPc(maxH, maxW, righe) {
    righe = righe || RIGHE;
    var daW = Math.floor((maxW - 14 - 3 * (COL - 1)) / COL), daH = Math.floor((maxH - 14 - 3 * (righe - 1)) / righe / FORMA_CELLA);
    var cw = Math.max(16, Math.min(daW, daH)), ch = Math.floor(cw * FORMA_CELLA);
    return { ch: ch, Hb: righe * ch + 3 * (righe - 1) + 14, Wb: cw * COL + 3 * (COL - 1) + 14 };
  }
  function cssPc(W, H) {
    var V = Math.min(W - 64, 1500), pad = 16, Lc = Math.round(V * 0.53);
    var D = Math.floor(Math.min(Lc - 24, (H - 28) / 1.08));
    var wx = Math.round((Lc - D) / 2) + 6, wy = Math.round((H - D * 1.08) / 2 + D * 0.06);
    var Rx = Lc + 14, Rc = V - Rx - pad, t = tabPc(0.36 * H, Rc), kh = Math.round(0.062 * H);
    var kbH = 8 + 42 + 7 + 4 * kh + 18 + 14 + 6, sopraH = 49 + t.Hb + 6 + 66 + 24;   // la tastiera; categoria, tabellone, punteggi e la riga dei messaggi
    var T = Math.max(12, Math.round((H - kbH - sopraH - 10) / 2)), barTop = T + sopraH + 10;
    var pren = Math.round(0.11 * H), larga = Math.min(V - 2 * pad, 1180);
    var tl = tabPc(0.47 * H, larga), tc = tabPc(H - 46 - 70 - pren - 70, 1180, 9), kbL = Math.min(tl.Wb, 900);
    var tw = tabPc(Math.min(0.47 * H, H - (3 * kh + 150) - 12 - 49 - 66 - 40), larga);   // (mentre si scrive il tabellone si stringe: il titolo resta in vista)
    // 🧩 la manche del CruciRuota: il cruciverba (fino a 9 righe) e sotto la tastiera, senza coprire i punteggi
    // (i tasti un po' più bassi solo in questa manche: più posto al cruciverba)
    var khc = Math.round(0.052 * H), kbHc = 8 + 42 + 7 + 4 * khc + 18 + 14 + 6;
    var tcm = tabPc(H - kbHc - (49 + 6 + 66 + 24) - 10 - 24, Rc, 9), sopraC = 49 + tcm.Hb + 6 + 66 + 24;
    var Tc = Math.max(12, Math.round((H - kbHc - sopraC - 10) / 2)), barTopC = Tc + sopraC + 10;
    var SENZA_LAMPO = ":not(:has(.ru-sopra.lampo))";   // (la ruota resta sempre al suo posto, anche quando si scrive o finisce la manche; nei giochi veloci no)
    return [
      "#app:has(> .schermata.g-ruota){max-width:" + V + "px!important}",
      ".ru-flat .ru-alto{left:0!important;right:auto!important;width:" + Lc + "px!important;top:0!important;height:100%!important}",
      ".ru-flat .ru-piatto-alto,.ru-flat .ru-alto.on .ru-piatto-alto,.ru-flat .ru-alto.on.vicino .ru-piatto-alto{width:" + D + "px!important;height:" + D + "px!important;transform:translate(" + wx + "px," + wy + "px)!important;transition:none!important}",
      ".ru-flat" + SENZA_LAMPO + " .ru-alto,.ru-flat" + SENZA_LAMPO + " .ru-alto.on.nascosta{opacity:1!important;visibility:visible!important}",
      ".ru-flat .ru-sopra{left:" + Rx + "px!important;right:auto!important;width:" + Rc + "px!important;top:" + T + "px!important;transform:none!important}",
      ".ru-flat .ru-tab:not(.cruci){--ru-ch:" + t.ch + "px!important;max-width:" + t.Wb + "px!important;width:100%!important;margin-left:auto!important;margin-right:auto!important}",
      ".ru-flat .ru-tab.alta .ru-cella{font-size:calc(var(--ru-ch) * .58)!important}",
      ".ru-flat .ru-sopra:not(.lampo):has(.ru-tab.cruci){top:" + Tc + "px!important}",
      ".ru-flat .ru-sopra:not(.lampo) .ru-tab.cruci{--ru-ch:" + tcm.ch + "px!important;max-width:" + tcm.Wb + "px!important;width:100%!important;margin-left:auto!important;margin-right:auto!important}",
      ".ru-flat:has(.ru-sopra:not(.lampo) .ru-tab.cruci) .st-barra{top:" + barTopC + "px}",
      ".ru-flat:has(.ru-sopra:not(.lampo) .ru-tab.cruci) .ru-qr .ru-btn.lettera{min-height:" + khc + "px!important}",
      ".ru-flat .ru-chip.tab2 .n,.ru-flat .ru-chip.tab2 .n:before{font-size:1.02rem}.ru-flat .ru-chip.tab2 .r b{font-size:1.12rem}.ru-flat .ru-chip.tab2 .r i{font-size:.62rem}",
      ".ru-flat .ru-striscia,.ru-flat .ru-msg{margin-top:4px!important}",
      ".ru-flat .st-barra{left:" + Rx + "px!important;right:auto!important;width:" + Rc + "px!important;box-sizing:border-box;top:" + barTop + "px;bottom:auto;background:none}",
      ".ru-flat .st-terzo{left:" + (Rx + 8) + "px!important;max-width:" + (Rc - 16) + "px;top:auto!important;bottom:14px!important}",
      ".ru-flat .ru-qr.a .ru-btn.lettera{min-height:" + kh + "px!important}",
      ".ru-flat .ru-btn.segreta.angolo{left:auto;right:10px}",
      ".ru-flat .ru-sopra.lampo{left:" + Math.round((V - tl.Wb) / 2) + "px!important;width:" + tl.Wb + "px!important;top:12px!important;bottom:" + (pren + 46) + "px;justify-content:center}",
      ".ru-flat.ru-m-lettere .ru-sopra.lampo{bottom:" + (3 * kh + 150) + "px}",
      ".ru-flat .ru-sopra.lampo .ru-tab:not(.cruci){--ru-ch:" + tl.ch + "px!important;max-width:" + tl.Wb + "px!important}",
      ".ru-flat.ru-m-lettere .ru-sopra.lampo .ru-tab:not(.cruci){--ru-ch:" + tw.ch + "px!important;max-width:" + tw.Wb + "px!important}",
      ".ru-flat .ru-sopra.lampo .ru-tab.cruci{--ru-ch:" + tc.ch + "px!important;max-width:" + tc.Wb + "px!important;width:100%!important;margin-left:auto!important;margin-right:auto!important}",
      ".ru-flat .ru-sopra.lampo .ru-punti{max-width:" + Math.min(tl.Wb, 900) + "px;width:100%;margin:6px auto 0}",
      ".ru-flat:has(.ru-sopra.lampo) .st-barra{left:" + Math.round((V - kbL) / 2) + "px!important;width:" + kbL + "px!important;top:auto;bottom:0}",
      ".ru-flat:has(.ru-sopra.lampo) .ru-qr.q .ru-btn.lettera{min-height:" + kh + "px}",
      ".ru-flat.ru-m-lampo .ru-btn.prenoto.grande{min-height:" + pren + "px!important;font-size:1.9rem}",
      ".ru-flat .st-terzo:not(.on){opacity:0!important}"
    ].join("");
  }
  function stilePc(ui) {
    function scrivi() {
      var st = document.getElementById("ru-pc");
      if (!st) { st = document.createElement("style"); st.id = "ru-pc"; document.head.appendChild(st); }
      var W = window.innerWidth, H = window.innerHeight, k = W + "x" + H;
      if (st.dataset.k !== k) { st.dataset.k = k; st.textContent = W >= 900 ? MQ_PC + cssPc(W, H) + "}" : ""; }
    }
    scrivi();
    var su = function () { if (!ui.S || !ui.S.vivo()) { window.removeEventListener("resize", su); return; } scrivi(); };
    window.addEventListener("resize", su);
  }
  function adattaTab(ui) {
    if (!ui.flat) return;
    // 🎡 (19 nov 2026) una misura sola per tutta la partita: caselle alte una volta e mezza, mai più di un dodicesimo dello schermo
    var S = ui.S, cella = ui.celle[0], cw = cella ? cella.offsetWidth : 0;
    var lampo = ui.modo === "lampo";   // (27 nov 2026: nei giochi veloci la ruota non c'è: il tabellone si prende lo spazio)
    // (28 nov 2026, il proprietario: «quel quadratino bianco non deve essere una volta più stretto, una volta più lungo… scegliamo una forma
    // e basta») la casella è SEMPRE alta FORMA_CELLA volte la sua larghezza, in ogni manche, gioco veloce e telefono; il tabellone può essere
    // più grande o più piccolo (se le righe non ci stanno si stringe tutto, casella compresa), mai la casella allungata o schiacciata
    var nR = ui.vm && eCruci(ui.vm.tab) ? ui.vm.tab.split("|").length : RIGHE, hMax = S.VH * (nR > RIGHE ? 0.5 : lampo ? 0.36 : 0.27);
    // 🧩 (8 dic 2026) la manche del CruciRuota: il cruciverba ha la stessa misura per tutta la manche, e sotto ci devono stare i punteggi e
    // la tastiera con la sua scritta (sul telefono basso, alto 9 righe, finiva sotto la scritta e lasciava la ruota piccolissima)
    if (nR > RIGHE && !lampo && S.VH) {
      var spazio = S.VH - ui.tab.getBoundingClientRect().top - (ui.punti.offsetHeight || 44) - KB_RISERVA;
      if (spazio > 120) hMax = Math.min(hMax, spazio);
    }
    var largo = ui.tab.parentNode ? ui.tab.parentNode.clientWidth : 0, gap = 3, pad = 14;
    var cwPieno = largo ? (largo - pad - gap * (COL - 1)) / COL : cw, cwOk = Math.min(cwPieno, (hMax - pad - gap * (nR - 1)) / nR / FORMA_CELLA);
    var lw = cwOk < cwPieno - 0.5 ? Math.floor(cwOk * COL + gap * (COL - 1) + pad) + "px" : "";
    if (ui.tab.style.maxWidth !== lw) { ui.tab.style.maxWidth = lw; ui.tab.style.marginLeft = ui.tab.style.marginRight = lw ? "auto" : ""; ui.tab.style.width = lw ? "100%" : ""; }
    var ch = cw > 0 ? Math.floor(cwOk * FORMA_CELLA) : 0;
    if (ch === ui.chTab) return;
    ui.chTab = ch;
    ui.tab.classList.toggle("alta", ch > 0);
    if (ch > 0) ui.tab.style.setProperty("--ru-ch", ch + "px"); else ui.tab.style.removeProperty("--ru-ch");
  }
  // la telecamera sopra la ruota (vicino = sulla lancetta, alla fine del giro)
  function ruotaAlta(ui, on, vicino) {
    if (ui.flat) vicino = !!ui.zoomOn;   // (senza studio lo zoom lo decide solo il giro, sempre 1,5 s prima della fine)
    if (on) posAlto(ui);
    if (ui.alta !== on) { ui.alta = on; ui.altoEl.classList.toggle("on", on); }
    var v = !!(on && vicino); if (ui.altoEl.classList.contains("vicino") !== v) ui.altoEl.classList.toggle("vicino", v);
  }
  // il riquadro nella scena (buste, finale): al centro della parte di studio che si vede
  function posQuadro(ui) {
    var S = ui.S, b = banda(ui), h = b.bot - b.top, VW = S.VW, s = Math.min(0.96 * VW, 0.96 * h) / VW;
    var x = (VW - VW * s) / 2, y = b.top + (h - VW * s) / 2, q = ui.quadro.style;
    q.width = q.height = VW + "px";
    q.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + s.toFixed(4) + ")";
  }
  // il giro: veloce all'inizio, poi rallenta piano piano; negli ultimi spicchi quasi al rallentatore. La lancetta batte su ogni
  // chiodo (tic sempre più radi), «ooh» del pubblico se passa piano sulla Bancarotta, rullo di tamburi e telecamera sulla lancetta.
  // Uguale su tutti i telefoni: partenza, arrivo e durata li decide chi tiene la partita (mai le ore dei telefoni).
  function fermaGiro(ui) {
    ui.giroK = (ui.giroK || 0) + 1;
    if (ui.flat && (ui.girando || ui.zoomOn)) { ui.girando = false; ui.zoomOn = false; ui.kAlto = ""; if (ui.alta) { posAlto(ui); ruotaAlta(ui, true, false); } }
    if (ui.rafGiro) cancelAnimationFrame(ui.rafGiro); clearTimeout(ui.tGiroFine); ui.rafGiro = 0;
    if (ui.altoEl) { ui.altoEl.classList.remove("gira"); ui.ruotaEl.classList.remove("gira"); }
    if (ui.lancetta) { ui.lancetta.style.transition = ""; ui.lancetta.style.transform = ""; }
    luceVia(ui);
  }
  // 🥁 la suspense (14 nov 2026, il proprietario: «la voglio proprio bellissima la ruota, deve essere proprio con suspense»):
  // la linguetta si piega quando il piolo che arriva la tocca e torna a posto con un colpo di molla quando lo scavalca (si vede
  // e si sente sempre più lento); se la ruota si ferma col piolo che preme, resta piegata: «a un soffio!». Poi la luce sullo
  // spicchio vinto e una vibrazione breve. Tutto viene dall'angolo deciso da chi tiene la partita: uguale su ogni telefono.
  var CURVA_GIRO = 2.3, ZOOM_DA = 0.36;   // 🎡 (27 nov 2026) la frenata (2 = frenata costante) e quando parte lo zoom (parte del tempo del giro)
  var PIEGA = 5.5, PIEGA_P = 3;   // (gradi: da quanto prima il piolo grande / quello piccolo tocca la linguetta)
  function giraRuota(ui, da, a, ms, dir) {
    fermaGiro(ui);
    var S = ui.S, k = ui.giroK, t0 = performance.now(), D = a - da, ult = Math.floor(da / 7.5), tSuono = -1e9, ohh = false, rullo = false, lan = ui.lancetta, piegata = false, finito = false;
    var vm0 = ui.vm || {}, sp = spicchiDi(vm0.regole && vm0.regole.express, vm0.mist);
    function sotto(ang) { return Math.floor(((((-ang) % 360) + 360) % 360) / 15) % 24; }
    function manca(ang) { return dir === 1 ? (((-ang) % 15) + 15) % 15 : ((ang % 15) + 15) % 15; }   // gradi prima che il prossimo piolo GRANDE arrivi alla lancetta
    // il prossimo piolo, grande o piccolo (ce n'è uno ogni 7,5 gradi): quanto manca, da quando piega la linguetta e di quanto
    function prossimo(ang) { var q = manca(ang); return q > 7.5 ? { q: q - 7.5, p: PIEGA_P, g: 18 } : { q: q, p: PIEGA, g: 30 }; }
    function linguetta(ang, molla) {
      var pr = prossimo(ang), q = pr.q;
      if (q < pr.p) { piegata = true; lan.style.transition = "none"; lan.style.transform = "rotate(" + (-pr.g * dir * (1 - q / pr.p)).toFixed(1) + "deg)"; }
      else if (piegata || molla) { piegata = false; lan.style.transition = "transform .2s cubic-bezier(.3,1.7,.5,1)"; lan.style.transform = "rotate(0deg)"; }
    }
    function fine() {
      if (k !== ui.giroK || finito) return;
      finito = true;
      ruotaA(ui, a); ui.altoEl.classList.remove("gira"); ui.ruotaEl.classList.remove("gira");
      linguetta(a, true);   // (col piolo che preme resta piegata: si è fermata a un soffio)
      ui.rafGiro = 0; clearTimeout(ui.tGiroFine);
      // ✨ la luce copre ESATTAMENTE lo spicchio vinto (19 nov 2026): si gira della distanza tra il centro dello spicchio e la lancetta
      var off = ((((sotto(a) + 0.5) * 15 + a) % 360) + 540) % 360 - 180;
      luceSu(ui, sp[sotto(a)], off);
      // 🔍 poco dopo la fermata lo zoom torna indietro: la ruota di nuovo intera (il 15 nov il proprietario: «tagliata in basso non mi va bene»)
      if (ui.flat && ui.zoomOn) { clearTimeout(ui.tZoom); ui.tZoom = setTimeout(function () { if (S.vivo() && k === ui.giroK && ui.zoomOn && !ui.rafGiro) { ui.zoomOn = false; ui.kAlto = ""; if (ui.alta) posAlto(ui); ruotaAlta(ui, !!ui.alta, false); } }, 1200); }   // (non un «dopo»: il cambio di fase non deve cancellarlo)
      if (ui.cb.telefono || (ui.vm && ui.vm.turno === ui.cb.myId)) vibra(30);   // 📳 (15 dic 2026, ripasso) la fermata vibra solo a chi ha girato
      var arriva = sp[(sotto(a) + (dir === 1 ? 23 : 1)) % 24];   // (fermata col piolo sulla linguetta proprio prima della Bancarotta: sospiro di sollievo)
      if (manca(a) < PIEGA && arriva && arriva.s === "bancarotta") { try { ST.FX.applauso("piano"); } catch (e) {} }
    }
    function passo(now) {
      if (k !== ui.giroK || !S.vivo() || finito) return;
      var u = Math.min(1, (now - t0) / ms), ang = da + D * (1 - Math.pow(1 - u, CURVA_GIRO));   // (27 nov 2026: frenata lunga e continua, come una ruota vera)
      ruotaA(ui, ang);
      var vel = CURVA_GIRO * Math.abs(D) / ms * Math.pow(1 - u, CURVA_GIRO - 1) * 1000;   // gradi al secondo
      var seg = Math.floor(ang / 7.5);
      if (seg !== ult) {   // un piolo scavalca la linguetta: tic (quando va piano è un «toc» più forte; il piolo piccolo un filo più leggero)
        var grande = Math.max(seg, ult) % 2 === 0;   // (i pioli grandi sono sui multipli di 15 gradi)
        ult = seg;
        if (now - tSuono > 45) { var lento = vel < 75, vol = grande ? 1 : 0.7; bip(grande ? 1650 : 1900, 0.022, "square", (lento ? 0.045 : 0.03) * vol); if (lento) bip(grande ? 380 : 460, 0.05, "triangle", 0.06 * vol); tSuono = now; }
      }
      linguetta(ang, false);
      var qui = sp[sotto(ang)];
      if (!ohh && vel < 55 && u < 0.985 && qui && qui.s === "bancarotta") { ohh = true; try { ST.FX.ohh(); } catch (e) {} }
      if (!rullo && ms > 2400 && ms * (1 - u) < 2300) { rullo = true; try { ST.FX.rullo(2.1); } catch (e) {} inquadra(ui, "lancetta", null, 1200); }
      // 🔍 lo zoom sulla lancetta: SEMPRE allo stesso punto del giro (mai deciso da dove si ferma), uguale per Bot e online
      if (ui.flat && !ui.zoomOn && !(ui.pc && SG.computer()) && ms > 2400 && u > (window.__RUOTA_ZOOM_DA || ZOOM_DA)) { ui.zoomOn = true; ruotaAlta(ui, true, true); }   // (27 nov 2026: molto prima, così si vedono passare gli spicchi rallentando)
      if (u < 1) ui.rafGiro = requestAnimationFrame(passo); else fine();
    }
    ui.altoEl.classList.add("gira"); ui.ruotaEl.classList.add("gira");
    if (ui.flat) { ui.girando = true; ui.zoomOn = false; ui.kAlto = ""; posAlto(ui); ruotaAlta(ui, !!ui.ruotaSi, false); }   // 🎡 intera mentre gira
    ui.rafGiro = requestAnimationFrame(passo);
    ui.tGiroFine = setTimeout(fine, ms + 150);   // (arriva comunque, anche se lo schermo non ridisegna)
  }
  // la mano di chi gira: scende dal suo lato (i concorrenti stanno dietro la ruota, in alto) sul bordo e spinge un piolo nel verso del giro
  function mano(ui, i, dir) {
    var A0 = ui.A, m = ui.manoEl, n = (ui.ids || []).length || 1;
    if (!A0 || !m.animate) return;
    var d = A0.d, R = d * 0.47, cx = A0.x + d / 2, cy = A0.y + d / 2, dx = Math.max(-0.3 * d, Math.min(0.3 * d, (i - (n - 1) / 2) * 0.22 * d)), dy = -Math.sqrt(R * R - dx * dx), yr = cy + dy;
    var w = d * 0.17, ux = -dy / R * dir, uy = dx / R * dir, push = 0.15 * d;
    m.style.setProperty("--col", (ST.COLORI || [])[i % 10] || "#ffc247");
    function tr(X, Y, r) { return "translate(" + (X - w / 2).toFixed(1) + "px," + (Y - w * 0.92).toFixed(1) + "px) rotate(" + r + "deg)"; }
    try {
      m.animate([
        { transform: tr(cx + dx, yr - 0.3 * d, 0), opacity: 0 },
        { transform: tr(cx + dx, yr + 0.01 * d, 0), opacity: 1, offset: 0.38 },
        { transform: tr(cx + dx + ux * push, yr + 0.01 * d + uy * push, -14 * dir), opacity: 1, offset: 0.6 },
        { transform: tr(cx + dx + ux * push * 1.25, yr - 0.28 * d, 0), opacity: 0 }
      ], { duration: 980, easing: "ease-in-out" });
    } catch (e) {}
  }
  // 👆 si gira col dito: si trascina la ruota e la si lascia andare; più veloce il gesto, più forte la girata
  function trascinaRuota(ui) {
    // 👆 (27 nov 2026, il proprietario: «la puoi muovere praticamente del tutto, è fastidioso»; «clicchi, gira e gira da sola, non ha
    // senso») il dito dà solo la SPINTA: si afferra il bordo e si tira; la ruota segue il dito al massimo di mezzo spicchio (come un
    // piolo afferrato) e parte solo con un gesto vero (abbastanza lungo e veloce). Un tocco non la fa girare. La forza = la velocità
    // del dito quando lo si lascia: spinta leggera = poco più di mezzo giro, spinta forte = un giro e tre quarti.
    var g = null, R0 = ui.piattoA, TIRA = 8;
    function rimetti(dolce) { if (dolce && ui.dondola && ui.dondola.animate) { try { ui.dondola.animate([{ transform: "rotate(0deg)" }], { duration: 1 }); } catch (e) {} } ruotaA(ui, ui.ang || 0); }
    R0.addEventListener("pointerdown", function (e) {
      if (!ui.puoGirare || !ui.alta || ui.trascinato != null || ui.rafGiro) return;
      if (Date.now() - (ui.svegliaDa || 0) < 450) return;   // (appena sveglia: un tocco rimasto dalla lettera di prima non vale)
      var r = R0.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      g = { id: e.pointerId, cx: cx, cy: cy, a: Math.atan2(e.clientY - cy, e.clientX - cx), tot: 0, strada: 0, x: e.clientX, y: e.clientY, s: [{ t: performance.now(), v: 0, x: e.clientX, y: e.clientY }] };
      try { R0.setPointerCapture(e.pointerId); } catch (x) {}
      if (e.cancelable) e.preventDefault();
    });
    R0.addEventListener("pointermove", function (e) {
      if (!g || e.pointerId !== g.id) return;
      var a = Math.atan2(e.clientY - g.cy, e.clientX - g.cx), d = a - g.a, now = performance.now();
      if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
      g.a = a; g.tot += d * 180 / Math.PI; g.strada += Math.hypot(e.clientX - g.x, e.clientY - g.y); g.x = e.clientX; g.y = e.clientY;
      ruotaA(ui, (ui.ang || 0) + TIRA * Math.tanh(g.tot / TIRA / 1.6));   // (la ruota «tira» un poco, poi si ferma: si spinge, non si trascina)
      g.s.push({ t: now, v: g.tot, x: e.clientX, y: e.clientY }); while (g.s.length > 2 && now - g.s[0].t > 120) g.s.shift();
    });
    function lascia(e) {
      if (!g || e.pointerId !== g.id) return;
      var x = g; g = null;
      var now = performance.now(), s0 = x.s[0], dt = Math.max(16, now - s0.t) / 1000;
      var w = (x.tot - s0.v) / dt, raggio = Math.max(40, Math.hypot(x.x - x.cx, x.y - x.cy)), v = Math.abs(w) * Math.PI / 180 * raggio;   // gradi al secondo → punti al secondo sul bordo
      if (e.type === "pointercancel" || !ui.puoGirare || x.strada < 26 || Math.abs(x.tot) < 6 || v < 220) { rimetti(true); return; }   // (un tocco o un gesto timido: niente giro)
      var forza = Math.max(0.1, Math.min(1, 0.1 + 0.9 * (v - 220) / 1900)), dir = (Math.abs(w) > 30 ? w : x.tot) >= 0 ? 1 : -1;
      ui.angVis = (ui.ang || 0) + TIRA * Math.tanh(x.tot / TIRA / 1.6); ui.trascinato = ui.vm ? ui.vm.giroN : 0;
      vibra(18);
      ui.cb.onAzione("gira", { f: Math.round(forza * 100) / 100, d: dir });
      var kk = ui.trascinato;
      setTimeout(function () { if (ui.trascinato === kk && ui.vm && ui.vm.giroN === kk) { ui.trascinato = null; ui.angVis = null; rimetti(); } }, 2500);   // (non è partita: torna com'era)
    }
    R0.addEventListener("pointerup", lascia);
    R0.addEventListener("pointercancel", lascia);
  }
  // la sigla: il tabellone scrive lui il nome del gioco, una casella dopo l'altra (come in TV)
  function nomeSulTabellone(ui) {
    var n = 0;
    ui.celle.forEach(function (d) { d.className = "ru-cella vuota"; d.textContent = ""; d.style.animationDelay = ""; d._buco = null; });
    ["LA", "RUOTA", "DELLA", "FORTUNA"].forEach(function (w, r) {
      var x0 = Math.floor((COL - w.length) / 2);
      for (var j = 0; j < w.length; j++) { var d = ui.celle[r * COL + x0 + j]; if (!d) continue; d.className = "ru-cella nuova"; d.style.animationDelay = (0.6 + n++ * 0.09).toFixed(2) + "s"; d.textContent = w.charAt(j); }
    });
    ui.kTab = ""; ui.tabPrec = "";
  }

  // ---- la telecamera: la parte di studio che si vede sta tra il tabellone (sopra) e la barra dei tasti (sotto) ----
  function banda(ui, vera) {
    var S = ui.S, top = ui.sopra.offsetTop + ui.sopra.offsetHeight + 4;
    var bar = S.barraEl.classList.contains("on") ? S.barraEl.offsetHeight : 0, bot = S.VH - bar - 2;
    if (!vera && bot - top < S.VH * 0.22) { top = S.VH * 0.32; bot = S.VH * 0.72; }
    return { top: top, bot: bot };
  }
  // l'inquadratura che mette il soggetto (centro cx,cy; largo w, alto h, in misure dello studio) al centro di quella parte
  function nellaBanda(ui, cx, cy, w, h) {
    var S = ui.S, b = banda(ui), s = Math.min(S.VW * 0.96 / w, (b.bot - b.top) * 0.94 / h);
    var W = S.VW / s, HH = S.VH / s, ccy = cy - ((b.top + b.bot) / 2 - S.VH / 2) / s;
    return { x: cx - W / 2, y: ccy - HH / 2, w: W, h: HH };
  }
  // (dietro la ruota vista dall'alto: i concorrenti e la ruota sul pavimento, tutti insieme)
  function shotPavimento(ui) { var S = ui.S, G = ui.G, y0 = G.yb - G.D * G.k; (S.posti || []).forEach(function (p) { y0 = Math.min(y0, p.top - 0.05 * p.w); }); return nellaBanda(ui, G.cx, (y0 + G.yb) / 2, G.D * 1.08, (G.yb - y0) * 1.04); }
  function shotLeggio(ui, i) { var S = ui.S, p = S.posti[i] || S.posti[0]; return nellaBanda(ui, p.cx, p.top + p.w * 0.62, Math.max(0.6 * S.VW, p.w * 1.3), p.w * 1.34); }
  function shotTutti(ui) {   // tutti i concorrenti insieme (la frase lampo: si vede chi prenota)
    var S = ui.S, x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    S.posti.forEach(function (p) { x0 = Math.min(x0, p.cx - p.w * 0.62); x1 = Math.max(x1, p.cx + p.w * 0.62); y0 = Math.min(y0, p.top - p.w * 0.05); y1 = Math.max(y1, p.top + p.w * 1.3); });
    return nellaBanda(ui, (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0);
  }
  function inquadra(ui, cosa, i, ms) {
    if (cosa === "leggio" && !(i >= 0)) return;
    if (cosa === "ruota" && (ui.schTipo === "fin" || ui.schTipo === "buste")) cosa = "quadro";   // (le buste e la finale: il riquadro nella scena)
    var k = cosa + ":" + (i == null ? "" : i);
    if (k === ui.inq) return;
    ui.inq = k;
    ruotaAlta(ui, ui.flat ? !!ui.ruotaSi && cosa !== "quadro" : cosa === "ruota" || cosa === "lancetta", !ui.flat && cosa === "lancetta");   // (senza studio la ruota c'è quando serve: la decide modoMezzo; mai col riquadro)
    ui.quadro.classList.toggle("on", cosa === "quadro"); if (cosa === "quadro") posQuadro(ui);
ST.inquadra(ui.S, cosa === "ruota" || cosa === "lancetta" ? function () { return shotPavimento(ui); } :
      cosa === "tutti" || cosa === "quadro" ? function () { return shotTutti(ui); } : function () { return shotLeggio(ui, i); }, ms == null ? 700 : ms);
  }
  // dove guarda la telecamera in ogni momento della partita
  function inquadraFase(ui, vm, ms) {
    var f = vm.fase, ids = ui.ids, L = vm.lampo;
    if (f === "girando" || f === "finemanche" || f === "fintro") return;   // (ci pensano la ruota, la festa e lo spettacolo)
    if (f === "vgiro" || f === "fbusta" || f === "fesito" || f === "fcambio") return inquadra(ui, "ruota", null, ms);
    if (FASI_FIN.indexOf(f) >= 0) {   // 🏆 la finale per tutti: mentre gioco, il mio leggio (sopra c'è la tastiera); se no il maxischermo con chi l'ha risolta
      var mf = vm.miaFin, io = ids.indexOf(ui.cb.myId);
      return mf && io >= 0 && (f === "flettere" ? !mf.scelto : f === "ftempo" && !(mf.ok || mf.passo || mf.scad)) ? inquadra(ui, "leggio", io, ms) : inquadra(ui, "ruota", null, ms);
    }
    if (f === "gira") return inquadra(ui, "ruota", null, ms);   // 🎡 tocca girare: la ruota dall'alto, grande (si gira col dito)
    if (f === "lampo") return L && L.chi ? inquadra(ui, "leggio", ids.indexOf(L.chi), ms) : inquadra(ui, "tutti", null, ms);
    if (f === "lampofine") return L && L.vince ? inquadra(ui, "leggio", ids.indexOf(L.vince), ms) : inquadra(ui, "tutti", null, ms);
    inquadra(ui, "leggio", ids.indexOf(vm.turno), ms);
  }
  function dopo(ui, ms, fn) { ui.timer.push(setTimeout(function () { if (ui.S.vivo() && !ui.finita) fn(); }, ms)); }
  function fermaRegia(ui) { ui.timer.forEach(clearTimeout); ui.timer = []; ui.show = false; }
  function facciaPerUnPo(ui, i, f) {
    if (!(i >= 0)) return;
    ST.faccia(ui.S, i, f);
    clearTimeout(ui["tf" + i]); ui["tf" + i] = setTimeout(function () { if (ui.S.vivo()) ST.faccia(ui.S, i, null); }, 1900);
  }
  function rianima(n, cls) { if (!n) return; n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls); }
  function trovaG(vm, id) { for (var i = 0; i < vm.giocatori.length; i++) if (vm.giocatori[i].id === id) return vm.giocatori[i]; return null; }
  function conta(tab, L) { var n = 0; tab.split("").forEach(function (ch) { if (eLettera(ch) && base(ch) === L) n++; }); return n; }
  // chi deve toccare adesso (la frase lampo: chi ha prenotato; la finale: il campione)
  var GIOCHI_VELOCI = {
    classica: { ico: "🔔", tit: "PRENOTA!", nome: "Frase lampo!", sotto: "Chi la sa prenota: vale " + fmtN(PREMIO_LAMPO) },
    tempo: { ico: "⏳", tit: "LA RUOTA DEL TEMPO", nome: "La ruota del tempo!", sotto: "Cosa è successo in quell'anno? Chi la sa prenota: " + fmtN(PREMIO_LAMPO) },
    mondo: { ico: "🌍", tit: "GIRAMONDO", nome: "GiraMondo!", sotto: "Cosa vuol dire questa parola straniera? Chi la sa prenota: " + fmtN(PREMIO_LAMPO) },
    triplete: { ico: "🎯", tit: "TRIPLETE", nome: "Triplete!", sotto: "3 frasi sullo stesso tema: " + fmtN(PREMIO_LAMPO) + " l'una, tutte e 3 +" + fmtN(TRI_BONUS) },
    cruci: { ico: "🧩", tit: "CRUCIRUOTA", nome: "CruciRuota!", sotto: "un cruciverba di 4 parole sul tema, " + fmtN(CRUCI_PAROLA) + " l'una: prenota e scrivi quelle che sai" }
  };
  Object.keys(TEMI).forEach(function (t) { var x = TEMI[t]; GIOCHI_VELOCI[t] = { ico: x.ico, tit: x.tit, nome: x.nome, sotto: x.sotto + ": " + fmtN(PREMIO_LAMPO) }; });   // 🎪 quelli a tema
  // la riga sopra il tabellone nei giochi veloci
  function titoloLampo(L, cat) {
    var t = L && L.tipo;
    if (TEMI[t]) return TEMI[t].ico + " " + TEMI[t].tit;
    if (t === "tempo") return "⏳ LA RUOTA DEL TEMPO · " + cat;
    if (t === "mondo") return "🌍 " + cat + " VUOL DIRE…";
    if (t === "cruci") return "🧩 CRUCIRUOTA · " + cat;
    if (t === "triplete") return "🎯 TRIPLETE " + (L.tri ? L.tri.n + "/" + L.tri.di : "") + " · " + cat;
    return "🔔 " + (cat.length <= 20 ? cat.replace(/ /g, "\u00a0") : cat) + "\u00a0· frase\u00a0lampo";   // (se va a capo, va a capo dopo la categoria)
  }
  function attore(vm) {
    if (vm.fase === "lampo") return vm.lampo && vm.lampo.chi;
    if (vm.fase === "spiega" && vm.spg && vm.spg.poi !== "gira" && vm.spg.poi !== "sceltaexp") return null;   // (prima del gioco veloce e delle buste nessuno è di turno)
    if (FASI_FIN.indexOf(vm.fase) >= 0) return null;   // (la finale la giocano tutti insieme)
    if (FASI_BUSTA.indexOf(vm.fase) >= 0) return vm.busta && vm.busta.id;
    return vm.turno;
  }
  // sui leggii i totali della partita (non i soldi della manche) in questi momenti
  function totali(f) { return f === "finemanche" || f === "lampo" || f === "lampofine" || FASI_FIN.indexOf(f) >= 0 || FASI_BUSTA.indexOf(f) >= 0; }
  var ACCESI = ["gira", "consonante", "vocale", "risolvi", "girando", "sceltaexp", "express", "vlettera", "vdecidi", "lampo", "fbusta", "fesito", "mistero", "mapre", "mrivela"];

  function aggiorna(ui, vm) {
    var S = ui.S, cb = ui.cb, prec = ui.prec || {}, f = vm.fase, ids = ui.ids, L = vm.lampo, F = vm.fin;
    var att = attore(vm), ia = ids.indexOf(att), it = ids.indexOf(vm.turno), ip = ids.indexOf(prec.turno);
    var mioTurno = !!att && (cb.telefono ? !isBot(vm, att) : att === cb.myId);
    ui.puoGirare = mioTurno && f === "gira" && !!(vm.puo && vm.puo.gira) && !cb.guarda;   // 👆 si può trascinare la ruota
    var meF = FASI_FIN.indexOf(f) >= 0 ? vm.miaFin : null, meG = trovaG(vm, cb.myId);   // 🏆 io nella finale per tutti
    if (meF) ia = ids.indexOf(cb.myId);
    if (FASI_FIN.indexOf(f) >= 0) mioTurno = !!meF && !!meG && !meG.via && (f === "flettere" ? !meF.scelto : f === "ftempo" && !meF.ok && !meF.passo && !meF.scad);
    // 🔒 «La so!»: si scrive in segreto mentre gioca un altro (si chiude da solo quando tocca a me o finisce la manche)
    var tardi = !mioTurno && FASI_SEG.indexOf(f) >= 0 && valoreSeg(quotaTab(vm.tab)) <= 0 && !(vm.lock && vm.lock.indexOf(cb.myId) >= 0);   // 🔒 ormai è scoperto il 40%
    if (ui.segreto && ui.segreto === segK(vm) && tardi) ui.segNota = segK(vm);   // (stavo scrivendo: lo dico, se no sembra sparito tutto)
    if (ui.segInv && (ui.segInv !== segK(vm) || vm.lock && vm.lock.indexOf(cb.myId) >= 0)) ui.segInv = null;
    else if (ui.segInv && tardi) { ui.segNota = ui.segInv; ui.segInv = null; }   // (avevo toccato «Blocca», ma è arrivato troppo tardi)
    if (ui.segreto && (ui.segreto !== segK(vm) || mioTurno || !puoSegretaQui(ui, vm))) { ui.segreto = null; ui.kTast = ""; ui.scritto = []; ui.cur = 0; }
    if (ui.segreto || mioTurno && f === "ftempo") rimappaSegreto(ui, vm);   // (anche nel Rubasecondi escono lettere mentre si scrive)
    var chiama = f === "ftempo" && F && F.b === 3 && ui.finScrivi !== (vm.gameId || "") + ":rs";   // (Rubasecondi: sto chiamando lettere)
    var inRisolvi = mioTurno && (f === "risolvi" || f === "ftempo" && !chiama || (f === "lampo" && !!(L && L.chi))) || !!ui.segreto;
    if (!inRisolvi) { ui.scritto = []; ui.cur = 0; ui.curCr = null; }
    else if (ui.curCr !== vm.tab && !ui.scritto.some(function (x) { return x; })) { ui.curCr = vm.tab; var o0 = ordineBuchi(vm.tab); if (o0 && o0.length) ui.cur = o0[0]; }   // 🧩 (il cursore parte dalla parola 1)
    ui.sopra.classList.toggle("scrivi", inRisolvi);
    ui.sopra.classList.toggle("express", !!vm.exp);
    ui.sopra.classList.toggle("veloce", !!vm.veloce && f !== "finemanche");
    ui.sopra.classList.toggle("finale", FASI_FIN.indexOf(f) >= 0);
    ui.sopra.classList.toggle("lampo", f === "lampo" || f === "lampofine");
    if (ui.flat) modoMezzo(ui, vm, inRisolvi, mioTurno);
    var cat = (vm.cat || "").toUpperCase();
    if (vm.cruci) cat = "🧩 CRUCIRUOTA · " + cat;   // (la manche del cruciverba)
    var firma = vm.firma != null ? "  " + firmaTesto(vm.firma) : "";   // ✍️ la frase degli amici: la firma accanto alla categoria
    var fT = f === "spiega" && vm.spg ? vm.spg.poi : f;   // (la finestra che spiega: il titolo di quello che viene dopo)
    var tc = fT === "lampo" || f === "lampofine" ? titoloLampo(L, cat) : FASI_BUSTA.indexOf(fT) >= 0 && vm.busta ? "✉️ LA BUSTA DI " + String(vm.busta.nome || "").toUpperCase() : FASI_FIN.indexOf(f) >= 0 ? (F && F.b ? "🏆 FINALE " + F.b + "/3 · " + FIN_NOMI[F.b - 1].toUpperCase() + " · " + cat : "🏆 FINALE · TRE TABELLONI PER TUTTI") :
      vm.veloce ? "⚡ " + cat + firma + " · giro veloce" : cat + firma + "  ·  manche " + vm.manche;
    if (!ui.flat) { if (ui.cat.textContent !== tc) ui.cat.textContent = tc; }
    else {
      // 🎡 senza studio (19 nov 2026, il proprietario): «manche 1/4» è una pastiglia sulla stessa riga della categoria, mai spezzata;
      // se la categoria è lunga va a capo lei (e se non ci sta in due righe si rimpicciolisce)
      var normaleC = !(fT === "lampo" || f === "lampofine" || FASI_BUSTA.indexOf(fT) >= 0 && vm.busta || FASI_FIN.indexOf(f) >= 0 || vm.veloce);
      var tcT = normaleC ? cat + firma : tc, tcM = normaleC ? "manche " + vm.manche : "";
      var kc = tcT + "|" + tcM;
      if (ui.kCat !== kc) {
        ui.kCat = kc; ui.cat.textContent = "";
        ui.cat.appendChild(ui.el("span", { class: "t", text: tcT.replace(/ +· +/g, "\u00a0· ") }));
        if (tcM) ui.cat.appendChild(ui.el("span", { class: "m", text: tcM }));
        catInDueRighe(ui);
      }
    }
    // ❓ la ruota si ridisegna solo quando cambia (Mistero che arriva o che viene aperto)
    var kr = (vm.regole && vm.regole.express ? "e" : "") + ":" + (vm.mist || "");
    if (kr !== ui.kRuota) { ui.kRuota = kr; ridisegnaRuote(ui, spicchiDi(vm.regole && vm.regole.express, vm.mist)); }
    misteroGrande(ui, vm);
    scriviRiga(ui, vm);
    // la frase lampo: quando questo telefono ha visto comparire ogni lettera (serve a misurare i riflessi)
    if (f === "lampo" && L) { var kv = L.k + ":" + L.n; if (!ui.lampoVisto[kv]) ui.lampoVisto[kv] = performance.now(); }
    tabellone(ui, vm, inRisolvi);
    sbagliate(ui, vm);
    // (27 nov 2026: mai la stessa cosa due volte) la riga delle notizie tace quando ripete la scritta sopra la tastiera o la finestra
    var mtx = vm.msg || "";
    if (ui.flat && (f === "spiega" || f === "fintro" || f === "finemanche" && vm.vince || ["fbusta", "fesito", "frivela", "fcambio"].indexOf(f) >= 0 || mioTurno && FASI_FIN.indexOf(f) >= 0 || f === "lampo" && L && !L.chi || mioTurno && (f === "consonante" || f === "vocale" || f === "vlettera" || f === "express" || f === "sceltaexp" || f === "mistero"))) mtx = "";
    else if (ui.flat && f === "gira" && !vm.cons && !vm.exp && !mioTurno && att) mtx = "Consonanti finite: " + nomeDi(vm, cb, att, true) + " compra una vocale o risolve";
    // (28 nov 2026, il proprietario: «sto Sery gira la ruota… tanto già è illuminato, non serve scrivere tutte queste cose»)
    else if (ui.flat && (f === "girando" || /(gira la ruota|compra una vocale|prova a risolvere|ci ripensa)…?\.?$/.test(mtx))) mtx = "";
    if (ui.msg.textContent !== mtx) ui.msg.textContent = mtx;
    tempo(ui, vm);
    orologio(ui, vm);
    ritmo(ui, vm.exp && ["express", "vocale", "risolvi"].indexOf(f) >= 0 ? "express" : vm.veloce && ["vlettera", "vdecidi", "risolvi"].indexOf(f) >= 0 ? "veloce" : null);
    schermo(ui, vm);
    // ---- i leggii: i soldi della manche (nella frase lampo, a fine manche e nella finale il totale), chi è uscito, il Jolly ----
    var tot = totali(f) || f === "spiega" && !!vm.spg && ["gira", "sceltaexp", "vgiro"].indexOf(vm.spg.poi) < 0;   // (📖 prima del gioco veloce e delle buste: i totali)
    ids.forEach(function (id, i) {
      var p = trovaG(vm, id), fu = !p || !!p.via;
      if (!!ui.fuori[id] !== fu) { ui.fuori[id] = fu; ST.fuori(S, i, fu); }
      var nj = p && !fu ? p.jolly || 0 : 0;
      if (ui.jb[i] && ui.jolly[id] !== nj) {
        ui.jolly[id] = nj; ui.jb[i].textContent = nj > 1 ? "🃏×" + nj : "🃏"; ui.jb[i].classList.toggle("on", nj > 0);
      }
      var lkOn = !fu && !!vm.lock && vm.lock.indexOf(id) >= 0 && FASI_SEG.indexOf(f) >= 0;
      if (ui.lk[i] && ui.lk[i]._on !== lkOn) { ui.lk[i]._on = lkOn; ui.lk[i].classList.toggle("on", lkOn); }
      var ch = ui.chip[id], gf = F && F.g && FASI_FIN.indexOf(f) >= 0 ? F.g[id] : null;   // 🏆 nella finale: ✅ a chi l'ha risolta
      if (ch) {
        // (i soldi di questa manche grandi, il totale piccolo; a fine manche chi risolve incassa: «+1.200», e il totale è già cresciuto)
        var soloTot = FASI_FIN.indexOf(f) >= 0 || FASI_BUSTA.indexOf(f) >= 0, inc = !fu && f === "finemanche" && !!vm.vince && vm.vince.id === id;
        var cv, ct, ctCls = "";
        if (ui.flat) {   // 🔢 (27 nov 2026) due numeri con l'etichetta: Manche (cv) e Totale (ct)
          var ban = ch._banca && ch._banca.fino > Date.now() ? ch._banca : null;
          cv = fu ? "—" : ban ? "−" + fmtN(ban.v) : inc ? "0" : f === "finemanche" ? "0" : soloTot || tot ? "–" : fmtN(p.soldi);
          ct = fu ? "🚪 uscito" : (ch._totFermo != null ? fmtN(ch._totFermo) : fmtN(p.totale)) + (gf && gf.ok ? " ✅" : gf && (gf.passo || gf.scad) ? " ⏭️" : "");
          ctCls = ban ? "banca" : inc ? "inc" : p.soldi > 0 && !tot ? "su" : "";
          if (ch._lk !== lkOn) { ch._lk = lkOn; ch.classList.toggle("lk", lkOn); }
          if (ch._fu !== fu) { ch._fu = fu; ch.classList.toggle("fuori", fu); }
          if (ch._v.textContent !== cv) ch._v.textContent = cv;
          if (ch._t.textContent !== ct) ch._t.textContent = ct;
          if (ch._tc !== ctCls) { ch._tc = ctCls; ch._rm.className = "r m " + ctCls; }
        } else {
          cv = fu ? "🚪" : (inc ? "+" : "") + fmtN(soloTot ? p.totale : p.soldi) + (lkOn ? " 🔒" : "") + (gf && gf.ok ? " ✅" : gf && (gf.passo || gf.scad) ? " ⏭️" : "");
          ct = fu || soloTot ? "" : "tot " + fmtN(p.totale);
        }
        if (!ui.flat) {
          if (ch._v.textContent !== cv) ch._v.textContent = cv;
          if (ch._t.textContent !== ct) ch._t.textContent = ct;
          if (ch._tc !== ctCls) { ch._tc = ctCls; ch._t.className = ctCls; }
        }
        if (ch._inc !== inc) { ch._inc = inc; ch.classList.toggle("incassa", inc); }
        var on = id === att && !tot; if (ch._on !== on) { ch._on = on; ch.classList.toggle("on", on); }
      }
      if (fu) return;
      var val = tot ? p.totale : p.soldi;
      if (ui.mostrati[id] === val && ui.modoLeggii === tot) return;
      var d = 0;
      if (f === "finemanche" && prec.fase && prec.fase !== "finemanche") d = vm.vince && vm.vince.id === id ? vm.vince.vincita : 0;
      else if ((f === "lampofine" || f === "lampo") && ui.modoLeggii === tot && prec.manche === vm.manche) d = val - (ui.mostrati[id] || 0);
      else if ((FASI_FIN.indexOf(f) >= 0 || FASI_BUSTA.indexOf(f) >= 0) && ui.modoLeggii === tot && prec.fase) d = val - (ui.mostrati[id] || 0);   // (i punti della finale)
      else if (!tot && prec.manche === vm.manche && ui.modoLeggii === tot) d = val - (ui.mostrati[id] || 0);
      ST.puntiLeggio(S, i, val, d);
      if (ui.flat && f === "finemanche" && d > 0) volaTotale(ui, id, d, p.totale); else popChip(ui, id, d);
      ui.mostrati[id] = val;
    });
    ui.modoLeggii = tot;
    if (ui.flat) fitChips(ui);
    // le luci: nella frase lampo restano accese tutte quelle di chi può ancora prenotare
    if (!ui.show) {
      if (f === "lampo" && L && !L.chi) ids.forEach(function (id, i) { var p = trovaG(vm, id); ST.accendi(S, i, !!p && !p.via && L.fuori.indexOf(id) < 0); });
      else if (FASI_FIN.indexOf(f) >= 0 && F && F.g) ids.forEach(function (id, i) { var p = trovaG(vm, id), g = F.g[id]; ST.accendi(S, i, !!p && !p.via && !!g && (f !== "ftempo" || !(g.ok || g.passo || g.scad))); });   // 🏆 accesi quelli che giocano ancora
      else ST.accendiSolo(S, ACCESI.indexOf(f) >= 0 ? (f === "girando" ? it : ia) : -1);
    }
    // ---- cosa è successo: telecamera, suoni e facce (uguali su tutti i telefoni) ----
    var tieni = 0;   // per quanto la telecamera resta su un momento prima di tornare a chi è di turno
    if (vm.giroN !== ui.giroN) {   // un giro nuovo: la telecamera va sulla ruota e la ruota gira
      var primoGiro = ui.giroN === -1; ui.giroN = vm.giroN;
      if (!primoGiro && f === "girando") {
        fermaRegia(ui); ui.inq = ""; inquadra(ui, "ruota", null, 600);
        // 👆 l'ho lanciata io col dito: parte subito da dove l'ho lasciata; gli altri vedono la mano di chi gira che spinge un piolo
        var ang = vm.angolo, mio = ui.trascinato != null && ui.trascinato + 1 === vm.giroN, dir = vm.giroDir === -1 ? -1 : 1;
        var da = mio && ui.angVis != null ? ui.angVis : ui.ang == null ? ang - 1440 * dir : ui.ang;
        ui.ang = ang; ui.angVis = null; ui.trascinato = null;
        var durA = Math.max(1500, (vm.giroMs || T_GIRO) - 700);   // (27 nov 2026, il proprietario: «non voglio nessuna manina») la ruota gira e basta
        dopo(ui, mio ? 0 : 120, function () { giraRuota(ui, da, ang, durA, dir); });
      } else { fermaGiro(ui); ruotaA(ui, vm.angolo); ui.ang = vm.angolo; ui.angVis = null; }
    }
    if (prec.fase) {
      if (prec.fase === "girando" && f !== "girando") {   // la ruota si è fermata: un attimo sulla ruota
        var sp = spicchiDi(vm.regole && vm.regole.express, vm.mist)[vm.spicchio] || {};
        tieni = 650;
        if (sp.s === "mistero") { rianima(ui.oro, "on"); suonoMistero(); tieni = 900; }
        if (sp.s === "bancarotta" || sp.s === "passa") {   // poi sul concorrente sfortunato, poi su chi tocca
          if (sp.s === "bancarotta") { ST.FX.ohh(); ST.scossa(S); }
          dopo(ui, 650, function () { inquadra(ui, "leggio", ip, 600); facciaPerUnPo(ui, ip, sp.s === "bancarotta" ? "esploso" : "triste"); });
          if (ip !== it) tieni = 2300;
        } else if (sp.s === "jolly") ST.FX.applauso("piano");
        else if (sp.s === "raddoppia") { rianima(ui.oro, "on"); tieni = 900; }
        else if (sp.s === "express") { rianima(ui.oro, "on"); suonoTreno(); ST.FX.applauso("piano"); tieni = 900; }
        else if (sp.v >= 2000 || (vm.veloce && sp.v)) {   // lo spicchio d'oro (e il valore del round veloce): luce dorata sulla ruota e applauso
          rianima(ui.oro, "on");
          ST.FX.applauso("piano"); bip(1318, 0.3, "triangle", 0.07); bip(1760, 0.4, "triangle", 0.07, 0.12);
          if (vm.veloce) tieni = 1300;
        }
      }
      if (vm.ultime.length && vm.ultime.join("") !== (prec.ultime || []).join("")) {   // una lettera trovata
        var n = 0; vm.ultime.forEach(function (x) { n += conta(vm.tab, x); });
        if (n) { suonoLettera(n); facciaPerUnPo(ui, ia >= 0 ? ia : ip, "esulta"); }
        if (n >= 3) ST.FX.applauso("piano");
      }
      if (vm.ev && (!prec.ev || prec.ev.n !== vm.ev.n)) effetto(ui, vm, vm.ev);
      if (f === "finemanche" && prec.fase !== "finemanche" && vm.vince && vm.vince.seg) {
        vm.vince.seg.forEach(function (s, k) {
          var is = ids.indexOf(s.id); if (is < 0) return;
          // 🔒 il numero sale (o scende) sul leggio; vibra solo il telefono di chi l'aveva bloccata
          dopo(ui, 1600 + k * 900, function () {
            facciaPerUnPo(ui, is, s.b ? "evviva" : "triste");
            if (s.b) { ST.puntiLeggio(S, is, ui.mostrati[s.id] || 0, s.b); popChip(ui, s.id, s.b); bip(1318, 0.2, "triangle", 0.06); if (s.id === cb.myId && !cb.telefono) vibra([25, 35, 25]); }
            else { if (s.m) { ST.puntiLeggio(S, is, ui.mostrati[s.id] || 0, -s.m); popChip(ui, s.id, -s.m); } suonoNo(); if (s.id === cb.myId && !cb.telefono) vibra(70); }
          });
        });
      }
      if (f === "finemanche" && prec.fase !== "finemanche") {   // qualcuno ha risolto
        if (!cb.guarda && (cb.telefono || trovaG(vm, cb.myId))) try { SGCuore.numeriManche(ID, vm.manche); } catch (e) {}   // 📊 (i conti anonimi: a che manche arriva la gente)
        var iv = ids.indexOf(vm.vince && vm.vince.id);
        fermaRegia(ui); ST.FX.applauso("forte"); ST.coriandoli(); suonoVinto();
        if (iv >= 0) { ST.lampo(S); ST.accendiSolo(S, iv); ST.faccia(S, iv, "esulta"); inquadra(ui, "leggio", iv, 800); }
      }
      // ---- i round speciali: i loro momenti di spettacolo ----
      if (f === "lampo" && prec.fase !== "lampo" && prec.fase !== "spiega" && L && !ui.flat || f === "spiega" && prec.fase !== "spiega" && L && vm.spg && vm.spg.poi === "lampo") {   // si apre un gioco veloce
        suonoCampanella(); rianima(ui.campana, "suona");
        var gv0 = GIOCHI_VELOCI[L.tipo] || GIOCHI_VELOCI.classica;
        if (!ui.flat && (!L.tri || L.tri.n === 1)) {
          ST.terzo(S, null, gv0.nome, gv0.sotto, gv0.ico);
          dopo(ui, L.tipo && L.tipo !== "classica" ? 3200 : 2400, function () { ST.viaTerzo(S); });
        }
      }
      if (f === "lampo" && L && prec.lampoN != null && L.n > prec.lampoN && prec.lampoK === L.k) suonoTic();
      if (f === "lampofine" && prec.fase !== "lampofine") {
        var il = ids.indexOf(L && L.vince);
        fermaRegia(ui);
        if (il >= 0) { suonoVinto(); ST.FX.applauso("forte"); ST.lampo(S); ST.accendiSolo(S, il); ST.faccia(S, il, "evviva"); setTimeout(function () { if (S.vivo()) ST.faccia(S, il, null); }, 3000); }
        else ST.FX.ohh();
      }
      if (f === "vgiro" && prec.fase !== "vgiro") {
        suonoCampanella(); suonoVeloce(); ST.lampo(S); rianima(ui.oro, "on");
        if (!ui.flat) { ST.terzo(S, null, "⚡ Giro veloce!", "La ruota gira una volta sola: ogni consonante vale la cifra + " + fmtN(BONUS_VELOCE), "⚡"); dopo(ui, 2800, function () { ST.viaTerzo(S); }); }
      }
      if (f === "fintro" && prec.fase !== "fintro" && F) showFinale(ui, vm);
      if (f === "fcambio" && prec.fase !== "fcambio" && F && F.g) {   // 🏆 un tabellone finito: chi l'ha risolta e in quanto (3 secondi), poi il prossimo
        var risolta = Object.keys(F.g).filter(function (id) { return F.g[id].ok; });
        if (risolta.length) ST.FX.applauso("forte"); else ST.FX.ohh();
        ST.terzo(S, null, F.b < FIN_TABELLONI ? "Ora il tabellone " + (F.b + 1) + " di 3" : "La finale è finita!", F.b < FIN_TABELLONI ? FIN_NOMI[F.b] : "Vediamo la classifica…", "🏆");
        dopo(ui, 2600, function () { ST.viaTerzo(S); });
      }
      if (f === "fbusta" && prec.fase !== "fbusta" && vm.busta) showVincitore(ui, vm);
      if (f === "fesito" && prec.fase !== "fesito" && vm.busta) showEsito(ui);
      if (vm.manche !== prec.manche) ST.tutteNormali(S);
      if (vm.manche !== prec.manche || f === "finemanche" || f === "lampo") luceVia(ui);   // (la luce dello spicchio vale per il giro, non per la manche dopo)
    } else if (f === "fesito") ui.bustaAperta = true;   // arrivato adesso (es. pagina ricaricata): la busta è già aperta
    // ---- poi la telecamera va su chi deve toccare ----
    if (!ui.show && f !== "girando" && f !== "finemanche") {
      if (tieni) dopo(ui, tieni, function () { inquadraFase(ui, ui.vm, 700); });
      else inquadraFase(ui, vm, prec.fase ? 700 : 0);
    }
    if (cb.telefono && ui.flat && prec.fase && vm.turno && vm.turno !== prec.turno && (f === "gira" || f === "vlettera") && !isBot(vm, vm.turno) && vm.giocatori.filter(function (p) { return !p.bot; }).length > 1) {
      ui.passaTx.textContent = "📱 Tocca a " + nomeDi(vm, cb, vm.turno, true); rianima(ui.passa, "on");
    }
    ui.prec = { fase: f, turno: vm.turno, manche: vm.manche, ultime: vm.ultime.slice(), msg: vm.msg, ev: vm.ev, lampoN: L ? L.n : null, lampoK: L ? L.k : null };
    disegnaAzioni(ui, vm, mioTurno, att);
    spiegaFase(ui, vm);   // 📖 la finestra che spiega cosa succede adesso
    if (ui.flat) fineManche(ui, vm);
    if (!totali(f)) { ui.soldiPrec = {}; vm.giocatori.forEach(function (p) { ui.soldiPrec[p.id] = p.soldi || 0; }); }
    // la barra ha cambiato altezza (es. è comparsa la tastiera): rimetto a fuoco l'inquadratura
    var bh = S.barraEl.offsetHeight;
    if (ui.flat) centraScritte(ui, (ui.modo === "lampo" || ui.modo === "tab") && f !== "finemanche");
    if (ui.flat) { var bmz = banda(ui, true), kmz = Math.round(bmz.top) + "|" + Math.round(bmz.bot);
      if (kmz !== ui.kMezzo) { ui.kMezzo = kmz; S.vista.style.setProperty("--ru-mezzo", bmz.top.toFixed(0) + "px"); S.vista.style.setProperty("--ru-basso", Math.max(0, S.VH - bmz.bot).toFixed(0) + "px"); } }
    if (bh !== ui.barraH) { var primaB = ui.barraH === -1; ui.barraH = bh; if (!primaB && S.shot) ST.camera(S, S.shot(), 350); if (ui.quadro.classList.contains("on")) posQuadro(ui); if (ui.alta) posAlto(ui); }
    if (ui.flat) { adattaTab(ui); if (ui.alta) posAlto(ui); nienteSopraBarra(ui); }
    // 🎡 (27 nov 2026: la ruota tagliata in basso sul telefono del proprietario) dopo che la pagina si è sistemata, si rimisura: la ruota
    // sta SEMPRE intera tra i punteggi e i tasti, anche se la barra in basso è cambiata dopo
    if (ui.flat && !ui.rafVerifica) ui.rafVerifica = requestAnimationFrame(function () {
      ui.rafVerifica = 0; if (!ui.S.vivo()) return;
      if (ui.alta) posAlto(ui);
      // 🔔 (27 nov 2026, il proprietario: «metà schermo vuoto») nei giochi veloci tabellone e punteggi scendono verso il centro dello spazio libero
      var off = 0;
      if (ui.modo === "lampo") { var bh2 = S.barraEl.classList.contains("on") ? S.barraEl.offsetHeight : 0; off = Math.max(0, Math.floor((S.VH - bh2 - (ui.sopra.offsetTop + ui.sopra.offsetHeight) - 12) * 0.42)); }
      if (ui.kOff !== off) { ui.kOff = off; ui.sopra.style.transform = off ? "translateY(" + off + "px)" : ""; }
    });   // (📺 la tastiera è arrivata o andata via: tabellone e ruota si rimettono nello spazio vero)
    if (ui.altoEl.classList.contains("tocca") !== !!ui.puoGirare) { ui.altoEl.classList.toggle("tocca", !!ui.puoGirare); if (ui.puoGirare) ui.svegliaDa = Date.now(); }
  }
  // 📺 senza studio: cosa c'è sotto il tabellone. «ruota» (si gira: la ruota grande, niente tastiera), «lettere» (si scelgono o si
  // scrivono le lettere: la tastiera grande, la ruota piccola sopra se c'è posto), «quadro» (buste e finale), «lampo» (si prenota)
  // (14 nov 2026, il proprietario: «la tastiera appare solo quando è il turno di qualcuno di inserirla… così abbiamo una ruota bella,
  // grande e fatta bene»). Si decide telefono per telefono:
  //   «lettere» QUESTO telefono sceglie o scrive le lettere: la tastiera; sopra, piccola, la ruota (solo quando si sceglie la consonante);
  //   «ruota»   la ruota grande (si gira, o si guarda dove si è fermata e cosa fa chi gioca), niente tastiera;
  //   «tab»     la ruota non serve più (sull'Express, nel round veloce, a fine manche): niente ruota né tastiera, il tabellone si allunga;
  //   «quadro»  le buste e la finale; «lampo» i giochi veloci (si prenota): senza ruota, il tabellone si allunga.
  var SENZA_RUOTA = ["express", "vlettera", "vdecidi", "risolvi", "finemanche", "fintro"];   // (risolvi: chi aspetta guarda il tabellone, grande)
  // come la tastiera di questo telefono: «turno» (sceglie una lettera), «scrivi» (risolve), «fsel»/«rs» (la finale), «off» (niente)
  function modoKb(ui, vm, mioTurno, inRisolvi) {
    var f = vm.fase, F = vm.fin, mf = vm.miaFin;
    if (mioTurno && f === "ftempo" && !!F && F.b === FIN_TABELLONI && ui.finScrivi !== (vm.gameId || "") + ":rs") return "rs";
    if (inRisolvi) return "scrivi";
    if (mioTurno && f === "flettere" && mf && !mf.scelto) return "fsel";
    return mioTurno && FASI_SEL.indexOf(f) >= 0 ? "turno" : "off";
  }
  function modoMezzo(ui, vm, inRisolvi, mioTurno) {
    var f = vm.fase, m, kbm = modoKb(ui, vm, mioTurno, inRisolvi), normale = !vm.exp && !vm.veloce;
    var scrive = kbm !== "off" && !(f === "gira" && kbm === "turno");   // (quando tocca girare: la ruota grande; le vocali, se si possono comprare, in una fila sotto)
    if (f === "spiega") m = vm.spg && vm.spg.poi === "lampo" ? "lampo" : vm.spg && vm.spg.poi === "fbusta" ? "tab" : "ruota";
    else if (scrive) m = "lettere";
    else if (FASI_BUSTA.indexOf(f) >= 0 || FASI_FIN.indexOf(f) >= 0 && f !== "fintro") m = "quadro";
    else if (f === "lampo" || f === "lampofine") m = "lampo";
    else if (f === "gira" || f === "girando" || f === "vgiro" || normale && SENZA_RUOTA.indexOf(f) < 0) m = "ruota";
    else m = "tab";
    var ruota = m === "ruota" || !ui.flat && m === "lettere" && normale && (f === "consonante" || f === "gira" || f === "girando");   // (19 nov 2026: senza studio, mentre si sceglie la lettera la ruota sparisce)
    if (ui.flat && m === "lettere" && normale && f === "consonante") ruota = true;   // 🎡 (15 dic 2026, ripasso) ma sul telefono alto c'è posto: piccola sopra la tastiera, ferma sullo spicchio preso (nascosta se non ci sta grande almeno 130 px)
    var gv = f === "gira" && kbm === "turno" && !!(vm.puo && vm.puo.compra);   // si può comprare una vocale: sotto la ruota la fila delle vocali
    if (ui.flat && f === "gira" && !ui.rafGiro && (ui.girando || ui.zoomOn)) { ui.girando = false; ui.zoomOn = false; ui.kAlto = ""; if (ui.alta) { posAlto(ui); ruotaAlta(ui, true, false); } }
    if (m === ui.modo && gv === ui.modoVoc && ruota === ui.ruotaSi) return;
    var cambia = m !== ui.modo || ruota !== ui.ruotaSi;
    ui.modo = m; ui.modoVoc = gv; ui.ruotaSi = ruota;
    var v = ui.S.vista; ["ruota", "lettere", "quadro", "lampo", "tab"].forEach(function (x) { v.classList.toggle("ru-m-" + x, x === m); });
    v.classList.toggle("ru-m-voc", gv);
    if (cambia) { ui.kAlto = ""; if (!ruota) ui.zoomOn = false; ruotaAlta(ui, ruota && !ui.quadro.classList.contains("on"), ruota && ui.altoEl.classList.contains("vicino")); }
  }
  // 🎡 la categoria ha sempre il posto per due righe (così il tabellone non si sposta mai): se non ci sta, il carattere si rimpicciolisce
  function catInDueRighe(ui) {
    var c = ui.cat; if (!c || !c.isConnected) return;
    c.style.fontSize = ""; c.style.height = "";
    var fs0 = parseFloat(getComputedStyle(c).fontSize) || 16, alt = c.getBoundingClientRect().height || fs0 * 2.36 + 2;   // (l'altezza di due righe del carattere normale, dal CSS)
    c.style.height = alt + "px";
    var fz = fs0;
    while (c.scrollHeight > alt + 1 && fz > 10) { fz -= 1; c.style.fontSize = fz + "px"; }
  }
  // 🏁 la fine manche (19 nov 2026, il proprietario: «niente mezzo schermo vuoto»): sotto il tabellone che resta lì, chi ha risolto e
  // quanto incassa, chi perde i soldi in gioco, la classifica. Si disegna una volta per manche (niente lampeggio).
  function fineManche(ui, vm) {
    var on = vm.fase === "finemanche" && !!vm.vince, k = on ? (vm.gameId || "") + ":" + vm.manche : "";
    if (ui.fm.hidden !== !on) ui.fm.hidden = !on;
    if (!on || ui.fmK === k) return;
    ui.fmK = k;
    var el = ui.el, cb = ui.cb, V = vm.vince, pv = trovaG(vm, V.id) || {}, prima = ui.soldiPrec || {};
    function fac(p, px) { var c = ST.faccina ? ST.faccina({ nome: p.nome, omino: (cb.omini() || {})[p.id] || null }, null, px, true) : el("span"); c.className = "fac"; return c; }
    ui.fm.textContent = "";
    var tot1 = pv.totale || 0, tot0 = Math.max(0, tot1 - (V.vincita || 0));
    ui.fm.appendChild(el("div", { class: "ru-fm-box" }, [
      el("div", { class: "ru-fm-tit", text: "MANCHE " + vm.manche + " · RISOLTA DA" }),
      el("div", { class: "ru-fm-chi" }, [ fac(pv, 56), el("div", {}, [ el("b", { class: "nm", text: pv.nome || "" }), el("b", { class: "piu", text: "+" + fmtN(V.vincita || 0) }) ]) ]),
      el("div", { class: "ru-fm-nota", html: "i soldi in gioco vanno nel totale: <b>" + fmtN(tot0) + " → " + fmtN(tot1) + "</b>" }) ]));
    if (V.seg && V.seg.length) ui.fm.appendChild(el("div", { class: "ru-fm-box ru-fm-seg" }, V.seg.map(function (s) {   // 🔒 «La so!»
      var nm = (trovaG(vm, s.id) || {}).nome || "";
      return el("div", { class: s.b ? "si" : "no", text: s.b ? "🔒 " + nm + " l'aveva capita: +" + fmtN(s.b) : "🔒 " + nm + " ha sbagliato" + (s.m ? ": −" + fmtN(s.m) : "") });
    })));
    var persi = vm.giocatori.filter(function (p) { return p.id !== V.id && !p.via && (prima[p.id] || 0) > 0; });
    if (persi.length) ui.fm.appendChild(el("div", { class: "ru-fm-box ru-fm-persi" }, persi.slice(0, 3).map(function (p) {
      return el("div", {}, [ el("small", { text: p.nome.toUpperCase() + " perde" }), el("b", { text: "−" + fmtN(prima[p.id]) + " in gioco" }) ]); })));
    var cl = vm.giocatori.filter(function (p) { return !p.via; }).slice().sort(function (a, b) { return (b.totale || 0) - (a.totale || 0); });
    if (!ui.flat) ui.fm.appendChild(el("div", { class: "ru-fm-box ru-fm-cl" }, [ el("div", { class: "ru-fm-tit", text: "CLASSIFICA" }) ].concat(cl.map(function (p, i) {
      return el("div", { class: "riga" }, [ el("b", { class: "pos", text: (i + 1) + "°" }), fac(p, 30), el("span", { class: "nm", text: p.nome }), el("b", { class: "v", text: fmtN(p.totale || 0) }) ]); }))));
  }
  // 🔢 (23 nov 2026) il punteggio sta sempre intero: se il riquadro è stretto (in 4 sul telefono basso) la faccina va piccola in alto
  // accanto al nome e il numero prende tutta la larghezza; se non basta ancora, numero e «in gioco» si rimpiccioliscono (mai tagliati)
  function fitChips(ui) {   // (stretti tutti insieme o nessuno: la misura la dà la riga intera, così i riquadri restano uguali)
    var ids = Object.keys(ui.chip), W = ui.punti.clientWidth; if (!W || !ids.length) return;
    var st = !ui.flat && W / ids.length < 112;
    var leg = !!(ui.flat && ui.leg) && (W - 6 * (ids.length - 1)) / ids.length < 104;   // 🏷️ (15 dic 2026) stretti: le etichette a sinistra, una volta sola
    if (ui.leg && ui.punti.classList.contains("leg") !== leg) { ui.punti.classList.toggle("leg", leg); ids.forEach(function (id) { ui.chip[id]._fk = ""; }); }
    ids.forEach(function (id) { var ch = ui.chip[id]; if (ch.classList.contains("stretto") !== st) { ch.classList.toggle("stretto", st); ch._fk = ""; } });
    ids.forEach(function (id) { fitChip(ui.chip[id]); });
  }
  // esce dal suo posto? (23 dic 2026) il nome si misura al decimo di punto: con un punto in più il telefono metteva già i puntini («Frisbee Pigro…»)
  function esce(e, ch) {
    if (e.scrollWidth > e.clientWidth + 1) return true;
    if (e !== ch._n) return false;
    try {
      var r = document.createRange(), c = getComputedStyle(e); r.selectNodeContents(e);
      return r.getBoundingClientRect().width > e.getBoundingClientRect().width - (parseFloat(c.paddingLeft) || 0) - (parseFloat(c.paddingRight) || 0) + 0.05;
    } catch (x) { return false; }
  }
  function fitChip(ch) {
    if (!ch || !ch._v) return;
    var w = ch.clientWidth, k = (ch._n ? ch._n.textContent : "") + "|" + ch._v.textContent + "|" + (ch._t ? ch._t.textContent : "") + "|" + w + "|" + ch.className;
    if (!w || ch._fk === k) return;
    ch._fk = k;
    (ch._n ? [[ch._n, 8], [ch._v, 8], [ch._t, 8]] : [[ch._v, 10], [ch._t, 7]]).forEach(function (x) {   // (il nome si rimpicciolisce prima di tagliarsi; 15 dic 2026: fino a 8 px, mai tagliato)
      var e = x[0]; if (!e) return;
      e.style.fontSize = "";
      if (e === ch._n) { e.classList.remove("due"); e.style.height = ""; }
      if (!esce(e, ch)) return;
      var s = parseFloat(getComputedStyle(e).fontSize) || 14;
      while (s > x[1] && esce(e, ch)) { s -= 0.5; e.style.fontSize = s + "px"; }
      if (e === ch._n && esce(e, ch)) {   // (23 dic 2026: il nome lunghissimo si tagliava a metà lettera: su due righe nella stessa altezza, i numeri non si spostano)
        var h = e.offsetHeight; e.classList.add("due"); e.style.height = h + "px"; e.style.fontSize = "9px";
        if (e.scrollHeight > h + 1) e.style.fontSize = "8px";
      }
    });
  }
  // 📐 (23 nov 2026, scelta C del proprietario) senza la ruota in mezzo la striscia e la riga che spiega scendono al centro dello spazio
  // libero tra i punteggi e i tasti: niente si ingrandisce, si sposta soltanto (sul telefono alto prima metà schermo restava vuota)
  function centraScritte(ui, on) {
    var S = ui.S; [ui.striscia, ui.msg].forEach(function (e) { if (e.style.marginTop) e.style.marginTop = ""; });
    if (!on) return;
    var el = !ui.striscia.hidden && ui.striscia.offsetHeight ? ui.striscia : ui.msg.offsetHeight ? ui.msg : null; if (!el) return;
    var ult = ui.msg.offsetHeight ? ui.msg : el, vr = S.vista.getBoundingClientRect();
    var bar = S.barraEl.classList.contains("on") ? S.barraEl.offsetHeight : 0, libero = (S.VH - bar - 8) - (ult.getBoundingClientRect().bottom - vr.top);
    if (libero > 60) el.style.marginTop = Math.floor(libero / 2) + "px";
  }
  // (29 nov 2026) se non c'è posto (chi scrive nel CruciRuota sul telefono piccolo) le righe di passaggio non finiscono MAI sopra la barra
  // in basso (la scritta sopra la tastiera, «Risolvi», i tasti): si nascondono finché non torna il posto
  function nienteSopraBarra(ui) {
    if (!ui.flat) return;
    var S = ui.S, righe = [ui.striscia, ui.msg, ui.sbagli]; righe.forEach(function (e) { if (e.style.visibility) e.style.visibility = ""; });
    if (!S.barraEl.classList.contains("on") || !S.barraEl.offsetHeight) return;
    var su = S.barraEl.getBoundingClientRect().top;
    righe.forEach(function (e) { if (e.offsetHeight && e.getBoundingClientRect().bottom > su - 2) e.style.visibility = "hidden"; });
  }
  // 🏁 (27 nov 2026) a fine manche i soldi della manche passano nel Totale: «+1.200» vola dalla riga Manche alla riga Totale, poi il Totale cresce
  function volaTotale(ui, id, d, tot) {
    var ch = ui.chip[id]; if (!ch || !ch._vola) return;
    ch._totFermo = tot - d; ch._t.textContent = fmtN(tot - d);
    ch._vola.textContent = "+" + fmtN(d); rianima(ch._vola, "on");
    clearTimeout(ch._tVola);
    ch._tVola = setTimeout(function () { ch._totFermo = null; if (!ui.S.vivo()) return; ch._t.textContent = fmtN(tot); rianima(ch._rt, "pulsa"); bip(1318, 0.12, "triangle", 0.05); }, 950);
  }
  // il «+800» (o «−400») che salta fuori sul punteggio di chi incassa o perde
  function popChip(ui, id, d) {
    var ch = ui.chip[id]; if (!ui.flat || !d || !ch || !ch._d) return;
    ch._d.textContent = (d > 0 ? "+" : "−") + fmtN(Math.abs(d)); ch._d.className = "ru-delta " + (d > 0 ? "su" : "giu");
    rianima(ch._d, "on");
  }
  // i fatti della partita (vm.ev): uguali su tutti i telefoni
  function effetto(ui, vm, e) {
    var S = ui.S, i = ui.ids.indexOf(e.id);
    if (e.t === "no") { suonoNo(); facciaPerUnPo(ui, i, "triste"); }
    else if (e.t === "bancarotta") {
      suonoNo(); ST.FX.ohh(); ST.scossa(S); facciaPerUnPo(ui, i, "esploso");
      var chB = ui.chip[e.id], persi = (ui.soldiPrec || {})[e.id] || 0;   // 💥 (19 nov 2026) i soldi in gioco che se ne vanno, sul suo punteggio
      if (ui.flat && chB && persi > 0) { chB._banca = { v: persi, fino: Date.now() + 4000 }; chB._v.textContent = "−" + fmtN(persi); chB._tc = "banca"; if (chB._rm) chB._rm.className = "r m banca"; rianima(chB, "scuoti");
        dopo(ui, 4100, function () { if (R === ui) aggiorna(ui, ui.vm); }); }
    }
    else if (e.t === "prenota") { suonoBuzzer(); ST.lampo(S); rianima(ui.campana, "suona"); facciaPerUnPo(ui, i, "pensa"); }
    else if (e.t === "lampono") { suonoNo(); ST.FX.ohh(); facciaPerUnPo(ui, i, "triste"); }
    else if (e.t === "segreta") { bip(660, 0.08, "square", 0.05); bip(990, 0.12, "triangle", 0.05, 0.08); facciaPerUnPo(ui, i, "pensa"); if (ui.lk[i]) rianima(ui.lk[i], "scatta"); }
    else if (e.t === "cruci") { suonoLettera(3); ST.FX.applauso("forte"); ST.lampo(S); facciaPerUnPo(ui, i, "evviva"); vibra(40); }
    else if (e.t === "triplete") { suonoVinto(); ST.pubblico(S, "ovazione"); ST.coriandoli(); facciaPerUnPo(ui, i, "evviva"); vibra([30, 40, 70]); }
    else if (e.t === "raddoppia") { suonoVinto(); ST.FX.applauso("forte"); ST.lampo(S); facciaPerUnPo(ui, i, "evviva"); vibra([25, 35, 25]); }
    else if (e.t === "express") { suonoTreno(); ST.FX.applauso("piano"); facciaPerUnPo(ui, i, "esulta"); }
    // 🏆 la finale per tutti: suono, scossa e vibrazione solo sul telefono di chi ha toccato; agli altri la faccia sul leggio
    else if (e.t === "ruba") { facciaPerUnPo(ui, i, "paura"); if (e.id === ui.cb.myId) { suonoNo(); rianima(ui.orol, "no"); vibra(60); } }
    else if (e.t === "fino") { facciaPerUnPo(ui, i, "paura"); if (e.id === ui.cb.myId) { suonoNo(); rianima(ui.tab, "no"); } }
    else if (e.t === "finok") {
      facciaPerUnPo(ui, i, "evviva");
      if (e.id === ui.cb.myId) { suonoVinto(); ST.FX.applauso("forte"); ST.lampo(S); vibra([30, 40, 70]); }
      else { bip(1318, 0.2, "triangle", 0.06); ST.FX.applauso("piano"); }
    }
    // ❓ il Mistero: il rullo mentre si apre, poi l'applauso o «Ahi!» (e una vibrazione breve)
    else if (e.t === "mapre") { ST.FX.rullo(1.6); suonoMistero(); facciaPerUnPo(ui, i, "paura"); }
    else if (e.t === "mvinto") { suonoVinto(); ST.lampo(S); ST.pubblico(S, "ovazione"); ST.coriandoli(); facciaPerUnPo(ui, i, "evviva"); vibra([30, 40, 70]); }
    else if (e.t === "mbanca") { suonoNo(); ST.pubblico(S, "ohh"); ST.scossa(S); facciaPerUnPo(ui, i, "esploso"); vibra(90); }
  }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  // la scritta grande del Mistero: si vede finché si apre e quando si scopre (anche a chi rientra in quel momento)
  function misteroGrande(ui, vm) {
    var f = vm.fase, k = f === "mapre" ? "apre" : f === "mrivela" && vm.mres ? (vm.mres.vinto ? "vinto" : "banca") : "";
    if (k === ui.kMist) return;
    ui.kMist = k;
    var n = ui.mist;
    n.classList.toggle("on", !!k); n.classList.toggle("apre", k === "apre"); n.classList.toggle("vinto", k === "vinto"); n.classList.toggle("banca", k === "banca");
    if (!k) return;
    var chi = nomeDi(vm, ui.cb, vm.mres ? vm.mres.id : vm.turno, true);
    ui.mistIco.textContent = k === "apre" ? "❓" : k === "vinto" ? "💰" : "💥";
    ui.mistTx.textContent = k === "apre" ? "MISTERO…" : k === "vinto" ? "+" + fmtN(MIST_PREMIO) + "!" : "BANCAROTTA!";
    ui.mistSub.textContent = k === "apre" ? chi + " apre il Mistero" : k === "vinto" ? "Che colpo, " + chi + "!" : "Ahi! " + chi + " perde i soldi della manche";
    if (k !== "apre") rianima(n, "rivela");
  }
  // ✍️ la riga di chi guarda: «Scrivi una frase» (o «la tua frase è in coda»)
  function guardoIo(ui, vm) { var cb = ui.cb; return !!cb.online && !cb.telefono && !cb.sonoHost && !cb.guarda && !trovaG(vm, cb.myId); }   // (chi guarda soltanto col link no: le sue mosse il core le butta)
  function scriviRiga(ui, vm) {
    var si = guardoIo(ui, vm) && !!(vm.regole && vm.regole.frasi === "nostre");
    if (ui.scriviR.hidden === si) ui.scriviR.hidden = !si;
    if (!si) { if (ui.form) ui.form.classList.remove("on"); return; }
    var coda = (vm.coda || []).indexOf(ui.cb.myId) >= 0;
    var nota = coda ? "✅ La tua frase è in coda: esce in una prossima manche" : ui.notaFrase || "Chi guarda può dare una frase alla ruota";
    if (ui.scriviNota.textContent !== nota) ui.scriviNota.textContent = nota;
    if (ui.scriviBtn.hidden !== coda) ui.scriviBtn.hidden = coda;
    if (coda && ui.form) ui.form.classList.remove("on");
  }
  // il foglio per scrivere la frase (in alto, sopra al tabellone: la tastiera del telefono non lo copre)
  function apriFormFrase(ui) {
    var el = ui.el;
    if (!ui.form) {
      ui.fCat = el("input", { type: "text", class: "ru-f-in", maxlength: String(CAT_MAX), placeholder: "Categoria (es. Il motto di Paky)", autocomplete: "off" });
      ui.fFr = el("input", { type: "text", class: "ru-f-in maiu", maxlength: "48", placeholder: "La frase (es. CHI DORME NON PIGLIA PESCI)", autocomplete: "off", autocapitalize: "characters" });
      ui.fNota = el("div", { class: "ru-f-nota", text: "Solo lettere, spazi e ' ! ? , . — al massimo 4 righe da 12. Va solo all'host: nessuno la vede prima." });
      ui.fManda = el("button", { class: "ru-btn risolvi", type: "button", text: "📨 Manda all'host", onclick: function () {
        var c = controllaFrase(ui.fCat.value, ui.fFr.value);
        if (!c.ok) { ui.fNota.textContent = "⚠️ " + c.err; ui.fNota.classList.add("err"); rianima(ui.fNota, "no"); return; }
        ui.fNota.textContent = "📨 La mando all'host…"; ui.fNota.classList.remove("err");
        ui.cb.onFrase(c.c, c.f);
      } });
      ui.form = el("div", { class: "ru-form" }, [ el("b", { text: "✍️ Una frase per la ruota" }), ui.fCat, ui.fFr, ui.fNota,
        el("div", { class: "ru-riga" }, [ el("button", { class: "ru-btn annulla", type: "button", text: "Annulla", onclick: function () { ui.form.classList.remove("on"); } }), ui.fManda ]) ]);
      ui.S.vista.appendChild(ui.form);
    }
    ui.fNota.classList.remove("err");
    ui.form.classList.add("on");
  }
  // la risposta dell'host (solo a chi l'ha mandata)
  function rispostaFrase(ui, ok, msg) {
    if (!ui.S.vivo()) return;
    if (ok) {
      if (ui.form) { ui.form.classList.remove("on"); ui.fCat.value = ""; ui.fFr.value = ""; }
      ui.notaFrase = msg;
    } else if (ui.form && ui.form.classList.contains("on")) { ui.fNota.textContent = "⚠️ " + msg; ui.fNota.classList.add("err"); rianima(ui.fNota, "no"); }
    else ui.notaFrase = "⚠️ " + msg;
    if (ui.vm) scriviRiga(ui, ui.vm);
  }
  // 🏁 a fine manche: «Un'altra manche» (lampone) e «Fine partita» (a linea). Compaiono quando il «+N» è finito nel totale; il loro posto
  // c'è già da prima, così niente salta. Online li ha chi tiene la partita; gli altri leggono chi decide, poi cosa ha scelto
  function tastiScelta(ui, vm) {
    var el = ui.el, cb = ui.cb, k = vm.kAv, decide = !cb.online || cb.telefono || cb.sonoHost, ultima = vm.manche >= vm.mancheTot;
    if (ui.scK !== k) { ui.scK = k; ui.scDa = Date.now(); }
    var box = el("div", { class: "ru-scelta" }), manca = SCELTA_DOPO - (Date.now() - ui.scDa);
    if (manca > 0) { box.style.visibility = "hidden"; setTimeout(function () { box.style.visibility = ""; }, manca); }
    function tasto(cls, tx, c) {
      return el("button", { class: "ru-btn " + cls, type: "button", text: tx, onclick: function () {
        [].forEach.call(box.querySelectorAll("button"), function (b) { b.disabled = true; });
        cb.onAzione("scelta", { k: k, c: c });
      } });
    }
    if (vm.scelta) box.appendChild(el("div", { class: "ru-stato", text: vm.scelta === "fine" ? "🏁 Fine partita: ecco la classifica!" : "🎡 Si gioca un'altra manche!" }));
    else {
      if (cb.online && !cb.telefono) {
        if (!decide) box.appendChild(el("div", { class: "ru-stato piccolo", text: (vm.decide || "Chi ospita") + " sceglie: un'altra manche o fine partita?" }));
        var conto = el("div", { class: "ru-conto" }); box.appendChild(conto);
        if (ui.t.contoAvanti) ui.t.contoAvanti(conto, Math.max(1, Math.ceil((vm.restaFase != null ? vm.restaFase : T_SCELTA) / 1000)), null, "ruota-sc|" + k, ultima ? "La partita finisce tra " : "Un'altra manche tra ");
      }
      if (decide) box.appendChild(el("div", { class: "ru-riga" }, [ tasto("annulla", "🏁 Fine partita", "fine"), tasto("avanti", "🎡 Un'altra manche", "altra") ]));
    }
    ui.azioni.appendChild(box);
    if (ui.facc) ui.azioni.appendChild(ui.facc);
  }
  // 🏆 la finale per tutti: si presenta (tutti i concorrenti, il rullo, la scritta), poi i tabelloni
  function showFinale(ui, vm) {
    var S = ui.S;
    fermaRegia(ui); ui.show = true;
    ST.accendiSolo(S, -1); ui.inq = ""; inquadra(ui, "tutti", null, 800);
    ST.FX.rullo(1.2);
    dopo(ui, 1300, function () {
      ST.lampo(S); ui.ids.forEach(function (id, i) { var p = trovaG(ui.vm, id); ST.accendi(S, i, !!p && !p.via); });
      if (!ui.flat) ST.terzo(S, null, "La finale!", "Tre tabelloni per tutti: chi risolve prima prende di più", "🏆");
      ST.pubblico(S, "ovazione"); ST.FX.fanfara();
    });
    dopo(ui, 5400, function () { ST.viaTerzo(S); ui.show = false; });
  }
  // ✉️ chi vince la partita: festa sul suo leggio, poi le buste sul maxischermo
  function showVincitore(ui, vm) {
    var S = ui.S, iv = ui.ids.indexOf(vm.busta.id);
    fermaRegia(ui); ui.show = true; ui.inq = "";
    ST.lampo(S); ST.accendiSolo(S, iv); inquadra(ui, ui.flat ? "ruota" : "leggio", iv, 800); ST.faccia(S, iv, "evviva");   // (senza studio «ruota» = il riquadro delle buste)
    var pari = vm.busta.pari > 1, prima = !(vm.buste && vm.buste.length), fino = "fino a " + fmtN(vm.decimo ? PREMIO_MAX / 10 : PREMIO_MAX) + " Speed Coins";
    ST.terzo(S, iv, !pari ? vm.busta.nome + " vince la partita!" : prima ? "Pari merito! Una busta a testa" : "Ora tocca a " + vm.busta.nome,
      !pari ? "Ora sceglie una busta: " + fino : vm.busta.nome + " sceglie la sua busta: " + fino, "🏆");
    ST.pubblico(S, "ovazione"); ST.coriandoli(); ST.FX.fanfara(); suonoVinto();
    dopo(ui, 3000, function () { ST.viaTerzo(S); ST.faccia(S, iv, null); ui.show = false; ui.inq = ""; inquadraFase(ui, ui.vm, 700); });
  }
  function showEsito(ui) {
    var S = ui.S;
    fermaRegia(ui); ST.viaTerzo(S); ui.bustaAperta = false; ui.inq = ""; inquadra(ui, "ruota", null, 700);
    aggiornaBuste(ui, ui.vm);
    ST.FX.rullo(1.4);
    dopo(ui, 1500, function () {
      var B = ui.vm.busta, iv = B ? ui.ids.indexOf(B.id) : -1;
      ui.bustaAperta = true; aggiornaBuste(ui, ui.vm); if (ui.ridisegna) ui.ridisegna();
      ST.lampo(S); ST.pubblico(S, "ovazione"); ST.coriandoli(); ST.FX.fanfara(); if (iv >= 0) ST.faccia(S, iv, "evviva");
      if (B && B.id === ui.cb.myId && !ui.cb.telefono) vibra([30, 40, 70]);
    });
  }
  // il tabellone: 4 righe da 12, la frase al centro. Le caselle appena scoperte si girano una dopo l'altra.
  function tabellone(ui, vm, inRisolvi) {
    var vivo = !inRisolvi && vm.scr && vm.scr.id === attore(vm) && (vm.fase === "risolvi" || vm.fase === "lampo") ? vm.scr.s : "";   // ✍️ chi risolve sta scrivendo: lo vedono tutti
    var kt = vm.tab + "|" + (inRisolvi ? ui.scritto.join(",") + "|" + ui.cur : vivo);
    if (kt === ui.kTab) return;
    ui.kTab = kt;
    if (vm.tab !== ui.tabPrec) {   // quali caselle si sono appena scoperte (solo se è la stessa frase di prima)
      var a = ui.tabPrec, b = vm.tab, nu = {};
      var stessa = !!a && a.length === b.length && a.split("").every(function (ch, k) { return ch === "_" ? b.charAt(k) !== " " : ch === b.charAt(k); });
      if (stessa) for (var k = 0; k < b.length; k++) if (a.charAt(k) === "_" && b.charAt(k) !== "_") nu[k] = 1;
      ui.nuove = nu; ui.tabPrec = b;
    }
    var nn = Object.keys(ui.nuove).length, passo = passoTessere(nn), nuove = 0, buco = 0;
    var cr = eCruci(vm.tab), rr = righeIdx(vm.tab), nR = cr ? Math.min(RIGHE_MAX, rr.length) : RIGHE, su = cr ? 0 : Math.floor((RIGHE - Math.min(RIGHE, rr.length)) / 2);
    // 🧩 il cruciverba: le caselle fuori dallo schema sono nere, la prima casella di ogni parola ha il suo numero
    var num = {}; if (cr) { var nn0 = 0; paroleDi(vm.tab).map(function (q) { return q.celle[0]; }).sort(function (a, b) { return a - b; }).forEach(function (i) { if (!num[i]) num[i] = ++nn0; }); }
    if (ui.tab.classList.contains("cruci") !== cr) { ui.tab.classList.toggle("cruci", cr); ui.chTab = -1; }
    var vu = cr ? "ru-cella nero" : "ru-cella vuota";
    ui.celle.forEach(function (d, i) { var hid = i >= nR * COL; if (d.hidden !== hid) d.hidden = hid; if (d.className !== vu) d.className = vu; if (d.textContent) d.textContent = ""; d._buco = null; if (d.hasAttribute("data-n")) d.removeAttribute("data-n"); });
    rr.slice(0, nR).forEach(function (riga, r) {
      var x0 = Math.floor((COL - riga.len) / 2);
      for (var j = 0; j < riga.len; j++) {
        var k = riga.start + j, ch = vm.tab.charAt(k), d = ui.celle[(su + r) * COL + x0 + j];
        if (!d || ch === " " || ch === "#") continue;
        if (num[k]) d.setAttribute("data-n", num[k]);
        if (ch === "_") {
          var sv = vivo && vivo.charAt(buco) !== "_" ? vivo.charAt(buco) : "", sc = inRisolvi && ui.scritto[buco] || sv;
          d.className = "ru-cella " + (sc ? "scritta" + (sv ? " vivo" : "") : "coperta") + (inRisolvi && buco === ui.cur ? " cursore" : ""); d.textContent = sc || "";
          d._buco = inRisolvi ? buco : null; buco++;
        } else {
          var nu2 = !!ui.nuove[k];
          d.className = "ru-cella" + (nu2 ? " nuova" : "");
          // come in TV: le caselle della lettera si girano una dopo l'altra
          var rit = nu2 ? (nuove++ * passo).toFixed(2) + "s" : "";
          if (d.style.animationDelay !== rit) { d.style.animationDelay = rit; d.style.setProperty("--rit", rit || "0s"); }
          d.textContent = ch;
        }
      }
    });
  }
  // ❌ le lettere già chiamate che nel tabellone NON ci sono: rosse e sbarrate, in una striscia sottile sotto il tabellone (quelle
  // che ci sono si vedono già nel tabellone). Prima lo diceva la tastiera, che ora c'è solo quando si scelgono o si scrivono le lettere.
  function sbagliate(ui, vm) {
    var inTab = {}; String(vm.tab || "").split("").forEach(function (c) { var b = base(c); if (/^[A-Z]$/.test(b)) inTab[b] = 1; });
    var no = (vm.chiamate || []).filter(function (L) { return !inTab[L]; }), k = no.join("");
    if (k === ui.kSbagli) return;
    ui.kSbagli = k; svuota(ui.sbagli); ui.sbagli.hidden = !no.length;
    if (!no.length) return;
    ui.sbagli.appendChild(ui.el("span", { class: "t", text: "Non ci sono" }));
    no.forEach(function (L) { ui.sbagli.appendChild(ui.el("b", { class: "no", text: L })); });   // (27 nov 2026: la lettera intera, con una barretta obliqua sottile: mai la riga sopra, la T sembrava «Ŧ»)
  }
  // al posto del maxischermo: la campanella dei giochi veloci (striscia sotto il tabellone), la finale e le buste (riquadro nella scena)
  function schermo(ui, vm) {
    var f = vm.fase, tipo = f === "lampo" || f === "lampofine" ? "lampo" : FASI_FIN.indexOf(f) >= 0 && f !== "fintro" ? "fin" : FASI_BUSTA.indexOf(f) >= 0 ? "buste" : "ruota";
    if (tipo !== ui.schTipo) {
      ui.schTipo = tipo; ui.striscia.hidden = tipo !== "lampo";
      ST.vuota(ui.quadroIn); if (tipo === "buste" || tipo === "fin") ui.quadroIn.appendChild(tipo === "buste" ? ui.panBuste : ui.panFin);
      if (tipo !== "buste" && tipo !== "fin" && ui.quadro.classList.contains("on")) { ui.quadro.classList.remove("on"); ui.inq = ""; }
    }
    var sH = !(tipo === "lampo" && (!ui.flat || vm.lampo && vm.lampo.tipo === "cruci"));   // (27 nov 2026: nella frase lampo una scritta sola; resta solo il conto del CruciRuota)
    if (ui.striscia.hidden !== sH) ui.striscia.hidden = sH;
    if (tipo === "lampo") {
      var L = vm.lampo, gv = L ? GIOCHI_VELOCI[L.tipo] || GIOCHI_VELOCI.classica : null, cruci = L && L.tipo === "cruci";
      var tit = !L ? "PRENOTA!" : L.tri ? "TRIPLETE " + L.tri.n + "/" + L.tri.di : gv.tit;
      if (ui.lampoTit.textContent !== tit) ui.lampoTit.textContent = tit;
      var ic = gv ? gv.ico : "🔔"; if (ui.campana.textContent !== ic) ui.campana.textContent = ic;
      var trovate = cruci && L.ok ? L.ok.filter(function (x) { return x; }).length : 0;
      var tx = !L ? "" : f === "lampofine" ? (cruci ? (L.vince ? "🧩 " + nomeDi(vm, ui.cb, L.vince, true) + " comincia la manche" : "Nessuna parola trovata") :
          L.vince ? "🎉 " + nomeDi(vm, ui.cb, L.vince, true) + " +" + fmtN(PREMIO_LAMPO) : "Nessuno l'ha indovinata") :
        L.chi && !cruci ? "✍️ " + nomeDi(vm, ui.cb, L.chi, true) + " risponde…" :   // (il CruciRuota tiene il conto delle parole: chi risponde lo dice già la riga sotto)
        cruci ? fmtN(CRUCI_PAROLA) + " a parola · trovate " + trovate + " di 4" : "Vale " + fmtN(PREMIO_LAMPO) + " · lettere " + L.n + "/" + L.tot;
      if (ui.lampoSub.textContent !== tx) ui.lampoSub.textContent = tx;
    } else if (tipo === "buste") aggiornaBuste(ui, vm);
    else if (tipo === "fin") aggiornaFin(ui, vm);
  }
  // 🏆 il maxischermo della finale: che tabellone è e, per ognuno, com'è andata (✅ in quanti secondi, ⏳ ci sta provando)
  function aggiornaFin(ui, vm) {
    var F = vm.fin; if (!F || !F.g) return;
    var tit = "🏆 FINALE", sub = F.b ? "TABELLONE " + F.b + " DI 3 · " + FIN_NOMI[F.b - 1].toUpperCase() : "";
    if (ui.finTit.textContent !== tit) ui.finTit.textContent = tit;
    if (ui.finSub.textContent !== sub) ui.finSub.textContent = sub;
    vm.giocatori.forEach(function (p) {
      var g = F.g[p.id], r = ui.finRighe[p.id];
      if (!r) { r = ui.finRighe[p.id] = { el: ui.el("div", { class: "ru-fin-riga" }, [ ui.el("span", { class: "n", text: p.nome }) ]), st: ui.el("b"), pt: ui.el("i") }; r.el.appendChild(r.st); r.el.appendChild(r.pt); ui.finLista.appendChild(r.el); }
      var st = !g ? "" : p.via ? "🚪" : g.ok ? "✅ " + secTx(g.ms) : g.passo ? "⏭️ passa" : g.scad ? "⏰ tempo" : vm.fase === "flettere" ? (g.scelto ? "✅ lettere" : "🔤 sceglie…") : vm.fase === "fcambio" ? "❌" : "⏳";
      var pt = g && g.tot ? "+" + fmtN(g.tot) : "";
      var cls = "ru-fin-riga" + (!g ? " via" : g.ok ? " ok" : "");
      if (r.el.className !== cls) r.el.className = cls;
      if (r.st.textContent !== st) r.st.textContent = st;
      if (r.pt.textContent !== pt) r.pt.textContent = pt;
    });
  }
  // ✉️ la busta di chi vince: 5 buste mescolate, se ne sceglie una; poi si aprono tutte
  function aggiornaBuste(ui, vm) {
    var B = vm.busta; if (!B) return;
    var aperta = vm.fase === "fesito" && ui.bustaAperta && B.premi;
    var tit = aperta ? "🎉 " + fmtN(B.premio || 0) + "!" : "✉️ LA BUSTA";
    if (ui.busteTit.textContent !== tit) ui.busteTit.textContent = tit;
    ui.buste.forEach(function (b, k) {
      var sc = B.scelta === k, cls = "ru-busta" + (k >= (B.n || BUSTE.length) ? " via" : "") + (sc ? " scelta" : B.scelta != null ? " spenta" : "") + (aperta ? " aperta" : "") + (aperta && sc ? " vince" : "");
      if (b.className !== cls) b.className = cls;
      var v = aperta && B.premi[k] != null ? fmtN(B.premi[k]) : "";
      if (b._v.textContent !== v) b._v.textContent = v;
    });
    var sub = aperta ? "+" + fmtN(B.premio || 0) + " Speed Coins per " + B.nome + " 🪙" :
      vm.fase === "fbusta" ? B.nome + " sceglie una busta: da " + fmtN(vm.decimo ? 50 : 500) + " a " + fmtN(vm.decimo ? PREMIO_MAX / 10 : PREMIO_MAX) + " Speed Coins" : B.nome + " apre la busta " + (B.scelta + 1) + "…";
    if (ui.busteSub.textContent !== sub) ui.busteSub.textContent = sub;
  }
  function isBot(vm, id) { for (var i = 0; i < vm.giocatori.length; i++) if (vm.giocatori[i].id === id) return vm.giocatori[i].bot; return false; }
  function nomeDi(vm, cb, id, terza) { for (var i = 0; i < vm.giocatori.length; i++) if (vm.giocatori[i].id === id) return id === cb.myId && !cb.telefono && !terza ? "te" : vm.giocatori[i].nome; return "?"; }
  // la barretta del tempo: parte solo quando l'host dà un tempo nuovo, poi si accorcia da sola (CSS)
  function tempo(ui, vm) {
    var k = vm.resta && vm.kTempo ? vm.kTempo : "";
    if (k === ui.kTempo) return;
    ui.kTempo = k;
    var b = ui.tempoBar;
    b.style.animation = "none";
    ui.tempo.classList.toggle("on", !!k);
    if (!k) return;
    var tot = Math.max(vm.tempoTot || 0, vm.resta);
    void b.offsetWidth;
    b.style.animation = "ruTempo " + tot + "ms linear -" + Math.max(0, tot - vm.resta) + "ms forwards";
  }
  // l'orologio grande dei momenti col fiato sospeso (5 secondi del round veloce, 10 della finale): ticchetta
  function orologio(ui, vm) {
    var k = (vm.fase === "vdecidi" || vm.fase === "ftempo") && vm.resta && vm.kTempo ? vm.kTempo : "";
    if (k === ui.kOrol) return;
    ui.kOrol = k; clearInterval(ui.tOrol); ui.tOrol = null;
    ui.orol.classList.toggle("on", !!k);
    if (!k) return;
    if (ui.flat) ui.orol.style.top = Math.max(0, ui.tab.offsetTop - 8) + "px";   // (23 nov 2026: prima finiva sopra la riga che spiega o sopra la tastiera)
    var fine = Date.now() + vm.resta - (vm.grazia || 0), ultimo = -1;
    // (nella finale ticchetta solo per chi sta ancora giocando, e solo negli ultimi 10 secondi: chi ha finito o guarda, silenzio)
    var suona = vm.fase === "vdecidi" ? 99 : k.indexOf("ft:") === 0 ? 10 : 0;
    function tic() {
      if (!ui.S.vivo() || ui.kOrol !== k || ui.finita) { clearInterval(ui.tOrol); return; }
      var s = Math.max(0, Math.ceil((fine - Date.now()) / 1000));
      if (s === ultimo) return;
      ultimo = s; ui.orolN.textContent = String(s);
      ui.orol.classList.toggle("urgente", s <= 3);
      rianima(ui.orol, "tic");
      if (s > 0 && s <= suona) bip(s <= 3 ? 1480 : 1150, 0.07, "square", 0.04);
    }
    tic(); ui.tOrol = setInterval(tic, 200);
  }
  // il sottofondo dei momenti speciali: il cuore che batte sull'Express, il ticchettio del round veloce
  function ritmo(ui, tipo) {
    if (ui.ritmoTipo === tipo) return;
    ui.ritmoTipo = tipo; clearInterval(ui.tRitmo); ui.tRitmo = null;
    if (!tipo) return;
    var k = 0;
    ui.tRitmo = setInterval(function () {
      if (!ui.S.vivo() || ui.finita) { clearInterval(ui.tRitmo); ui.tRitmo = null; return; }
      k++;
      if (tipo === "express") { bip(98, 0.13, "triangle", 0.14); bip(82, 0.12, "triangle", 0.1, 0.19); }
      else bip(k % 2 ? 1900 : 1450, 0.025, "square", 0.016);
    }, tipo === "express" ? 950 : 460);
  }
  // scrivere la soluzione: la lettera va nella casella col cursore, poi il cursore va alla prossima vuota
  // 🧩 (8 dic 2026) nel cruciverba il cursore va PAROLA PER PAROLA, nell'ordine dei numeri (non riga per riga: una parola in
  // verticale si scrive tutta di fila). Dà le caselle coperte (il loro numero di buco) in quell'ordine; null = una frase normale
  function ordineBuchi(tab) {
    if (!eCruci(tab)) return null;
    var buco = {}, b = 0, out = [], gia = {};
    for (var i = 0; i < tab.length; i++) if (tab.charAt(i) === "_") buco[i] = b++;
    paroleDi(tab).sort(function (x, y) { return x.celle[0] - y.celle[0] || (x.d === "o" ? -1 : 1); }).forEach(function (q) {
      q.celle.forEach(function (i) { if (buco[i] != null && !gia[buco[i]]) { gia[buco[i]] = 1; out.push(buco[i]); } });
    });
    for (var k = 0; k < b; k++) if (!gia[k]) out.push(k);
    return out;
  }
  function scriviLettera(ui, L) {
    var buchi = (ui.vm.tab.match(/_/g) || []).length;
    if (!buchi || ui.vm.chiamate.indexOf(L) >= 0) return;
    ui.scritto[ui.cur] = L;
    var ord = ordineBuchi(ui.vm.tab) || null, pos = ord ? ord.indexOf(ui.cur) : ui.cur;
    for (var k = 1; k <= buchi; k++) { var j = ord ? ord[(pos + k) % buchi] : (ui.cur + k) % buchi; if (!ui.scritto[j]) { ui.cur = j; break; } }
    ui.ridisegna(); inviaScritto(ui);
  }
  function cancellaLettera(ui) {
    var ord = ordineBuchi(ui.vm.tab), pos = ord ? ord.indexOf(ui.cur) : ui.cur;
    if (ui.scritto[ui.cur]) ui.scritto[ui.cur] = "";
    else if (pos > 0) { ui.cur = ord ? ord[pos - 1] : ui.cur - 1; ui.scritto[ui.cur] = ""; }
    ui.ridisegna(); inviaScritto(ui);
  }
  // ✍️ la soluzione dal vivo (non «La so!», che è segreta, e non la finale, dove ognuno ha la sua)
  function inviaScritto(ui) {
    var vm = ui.vm, f = vm.fase;
    if (ui.segreto || !(f === "risolvi" || f === "lampo" && vm.lampo && vm.lampo.chi)) return;
    var n = (vm.tab.match(/_/g) || []).length, s = "";
    for (var i = 0; i < n; i++) s += ui.scritto[i] || "_";
    if (s === ui.scrInv) return;
    ui.scrInv = s; clearTimeout(ui.tScr);
    function manda() { ui.tScr = null; if (R !== ui || !ui.S.vivo()) return; ui.scrT = Date.now(); ui.cb.onAzione("scr", ui.scrInv); }
    var att = 170 - (Date.now() - (ui.scrT || 0));
    if (att <= 0) manda(); else ui.tScr = setTimeout(manda, att);
  }
  // ⌨️ la tastiera QWERTY: fissa in basso, uguale per tutti per tutta la manche; si cambiano solo classi e «spento» dei tasti
  // ⌨️ (19 nov 2026, il proprietario) per SCEGLIERE la lettera la tastiera in ordine alfabetico, 7 per riga (lettere grandi, vocali gialle);
  // per RISOLVERE la QWERTY, sempre nostra (mai quella del telefono). In tutte e due le lettere già chiamate sono spente e non si toccano.
  var ALFA = ["ABCDEFG", "HIJKLMN", "OPQRSTU", "VWXYZ"];
  function creaTastiera(ui) {
    var el = ui.el, kb = { tasti: {}, Q: {}, A: {}, modo: "off", col: "" };
    kb.el = el("div", { class: "ru-qwerty" + (ui.flat ? " alfa" : "") });
    function righe(lista, mappa, cls, conCanc) {
      lista.forEach(function (r, ri) {
        var riga = el("div", { class: "ru-qr " + cls });
        r.split("").forEach(function (Lt) {
          var b = el("button", { class: "ru-btn lettera" + (VOCALI.indexOf(Lt) >= 0 ? " voc" : ""), type: "button", text: Lt, onclick: function () { tastoQ(ui, Lt, mappa); } });
          b.disabled = true; mappa[Lt] = b; riga.appendChild(b);
        });
        if (conCanc && ri === lista.length - 1) {
          kb.canc = el("button", { class: "ru-btn lettera canc nasc", type: "button", text: "⌫", onclick: function () { if (kb.modo === "scrivi") cancellaLettera(ui); } });
          kb.canc.disabled = true; riga.appendChild(kb.canc);
        }
        kb.el.appendChild(riga);
      });
    }
    righe(QWERTY, kb.Q, "q", true);
    if (ui.flat) righe(ALFA, kb.A, "a", false);
    kb.tasti = kb.Q;
    if (ui.flat) {   // 📺 senza studio: quando si gira la tastiera non c'è, ma se si può comprare una vocale c'è la fila delle vocali (in basso, vicino a «Gira»)
      kb.voc = {}; kb.vocEl = el("div", { class: "ru-qv" });
      VOCALI.forEach(function (Lt) { var b = el("button", { class: "ru-btn lettera voc", type: "button", text: Lt, onclick: function () { tastoQ(ui, Lt, kb.voc); } }); b.disabled = true; kb.voc[Lt] = b; kb.vocEl.appendChild(b); });
    }
    return kb;
  }
  // la lettera accesa vale finché non cambia il momento (fase, turno, giro, lettere chiamate)
  function kSel(vm) { return [vm.gameId, vm.manche, vm.giroN, vm.fase, vm.turno, (vm.chiamate || []).length].join("|"); }
  function selMia(ui, vm) { return ui.sel && ui.sel.k === kSel(vm) ? ui.sel.L : null; }
  function tastoQ(ui, Lt, mappa) {
    var kb = ui.kb, b = (mappa || kb.tasti)[Lt];
    if (!b || b.disabled || !ui.S.vivo()) return;
    if (kb.modo === "scrivi") return scriviLettera(ui, Lt);
    if (kb.modo === "fsel") { if (ui.finTocca) ui.finTocca(Lt); return; }
    if (kb.modo === "rs") { vibra(15); ui.cb.onAzione("lettera", Lt); return; }
    if (kb.modo !== "turno") return;
    if (selMia(ui, ui.vm) === Lt) return chiamaSel(ui);   // il secondo tocco sulla stessa lettera la chiama
    ui.sel = { L: Lt, k: kSel(ui.vm) }; ui.cb.onAzione("sel", Lt);   // il primo la accende: la vedono tutti
    if (R === ui) ui.ridisegna();
  }
  function chiamaSel(ui) {
    var vm = ui.vm, L = selMia(ui, vm); if (!L) return;
    ui.sel = null; vibra(15);
    if (VOCALI.indexOf(L) >= 0 && vm.fase !== "vlettera") ui.cb.onAzione("vocale", L);   // (si compra e si chiama in un tocco)
    else ui.cb.onAzione("lettera", L);
    if (R === ui) ui.ridisegna();
  }
  function tastieraAgg(ui, vm, mioTurno, att) {
    var kb = ui.kb; if (!kb) return;
    var f = vm.fase, F = vm.fin, mf = vm.miaFin;
    var rs = mioTurno && f === "ftempo" && !!F && F.b === FIN_TABELLONI && ui.finScrivi !== (vm.gameId || "") + ":rs";   // 🕵️ Rubasecondi: si chiamano lettere
    var modo = rs ? "rs" : ui.scrivi ? "scrivi" : mioTurno && f === "flettere" && mf && !mf.scelto ? "fsel" : mioTurno && FASI_SEL.indexOf(f) >= 0 ? "turno" : "off";
    kb.modo = modo;
    if ((modo === "scrivi") !== kb.el.hasAttribute("data-novibra")) kb.el.toggleAttribute("data-novibra", modo === "scrivi");   // 📳 (15 dic 2026, ripasso) scrivendo la soluzione niente vibrazione a ogni lettera
    var alfa = !!ui.flat && modo !== "scrivi";
    kb.tasti = alfa ? kb.A : kb.Q;
    if (kb.el.classList.contains("alfa") !== alfa) kb.el.classList.toggle("alfa", alfa);
    var nasc = FASI_BUSTA.indexOf(f) >= 0;   // (la busta: lì servono solo le buste)
    if (kb.el.hidden !== nasc) kb.el.hidden = nasc;
    if (kb.el.classList.contains("attiva") !== (modo !== "off")) kb.el.classList.toggle("attiva", modo !== "off");
    var ch = {}, inTab = {}, sel = null, pc = !!(vm.puo && vm.puo.compra);
    (vm.chiamate || []).forEach(function (L) { ch[L] = 1; });
    String(vm.tab || "").split("").forEach(function (c) { var b = base(c); if (/^[A-Z]$/.test(b)) inTab[b] = 1; });
    if (modo === "turno") { var sm = selMia(ui, vm); if (sm) sel = { id: att, L: sm }; }
    else if (modo === "off" && vm.sel && vm.sel.id === att && FASI_SEL.indexOf(f) >= 0) sel = vm.sel;
    if (sel) { var col = (ST.COLORI || [])[Math.max(0, ui.ids.indexOf(sel.id)) % 10] || "#ffc247"; if (kb.col !== col) { kb.col = col; kb.el.style.setProperty("--sel", col); } }
    var tutte = [kb.Q]; if (kb.A && Object.keys(kb.A).length) tutte.push(kb.A);
    tutte.forEach(function (mappa) { Object.keys(mappa).forEach(function (L) {
      var b = mappa[L], voc = VOCALI.indexOf(L) >= 0, usata = !!ch[L], on = false;
      if (modo === "scrivi" || modo === "fsel") on = !usata;
      else if (modo === "rs") on = !usata && !(voc && mf && mf.voc >= 1);
      else if (modo === "turno") on = !usata && (voc ? f === "vocale" || f === "vlettera" || (f === "gira" || f === "express") && pc : f === "consonante" || f === "vlettera" || f === "express" && vm.cons > 0);
      var cls = "ru-btn lettera" + (voc ? " voc" : "") + (usata ? (inTab[L] ? " si" : " no") : "") + (sel && sel.L === L ? " sel" : "") +
        (modo === "fsel" && (ui.finSel || []).indexOf(L) >= 0 ? " scelta" : "");
      if (b.className !== cls) b.className = cls;
      if (b.disabled !== !on) b.disabled = !on;
      var bv = mappa === kb.Q && kb.voc && kb.voc[L];   // (la fila delle vocali, senza studio: uguale ai tasti della tastiera)
      if (bv) { if (bv.className !== cls) bv.className = cls; if (bv.disabled !== !on) bv.disabled = !on; }
    }); });
    var cOn = modo === "scrivi";
    if (kb.canc.disabled !== !cOn) { kb.canc.disabled = !cOn; kb.canc.classList.toggle("nasc", !cOn); }
  }
  // su computer si può scrivere anche con la tastiera vera
  var tastieraPronta = false;
  function tastiera() {
    if (tastieraPronta) return; tastieraPronta = true;
    document.addEventListener("keydown", function (e) {
      var ui = R;
      if (!ui || !ui.scrivi || !ui.S.vivo() || e.ctrlKey || e.metaKey || e.altKey) return;
      var k = String(e.key || "").toUpperCase();
      if (/^[A-Z]$/.test(k)) scriviLettera(ui, k);
      else if (e.key === "Backspace") cancellaLettera(ui);
      else if (e.key === "ArrowLeft") { ui.cur = Math.max(0, ui.cur - 1); ui.ridisegna(); }
      else if (e.key === "ArrowRight") { ui.cur = Math.min((ui.vm.tab.match(/_/g) || []).length - 1, ui.cur + 1); ui.ridisegna(); }
      else if (e.key === "Enter") { if (ui.okBtn && !ui.okBtn.disabled) ui.okBtn.click(); }
      else return;
      e.preventDefault();
    });
  }
  // il conto alla rovescia sul tasto di chi deve toccare (quello del core): conta il tempo che dà l'host
  function contoSu(ui, vm, nodo) {
    if (!nodo || !vm.resta || !vm.kTempo || !ui.t.contoAvanti) return;
    var sec = Math.max(1, Math.ceil((vm.resta - (vm.grazia || 0)) / 1000));
    ui.t.contoAvanti(nodo, sec, null, "ruota|" + (vm.gameId || "") + "|" + vm.kTempo);
  }
  // "Prenoto!": quanto ci ho messo da quando ho visto l'ultima lettera (misurato qui, così la rete lenta non conta)
  function prenoto(ui, pid) {
    var vm = ui.vm, L = vm && vm.lampo;
    if (!L || L.chi || vm.fase !== "lampo") return;
    var t0 = ui.lampoVisto[L.k + ":" + L.n], ms = t0 ? Math.round(performance.now() - t0) : 0;
    if (!ui.cb.telefono) { ui.premuto = L.k + ":" + L.prove; ui.kTast = ""; disegnaAzioni(ui, vm, false, null); }
    ui.cb.onAzione("prenoto", { n: L.n, ms: ms, p: pid || null });
  }
  // un tasto che risponde appena il dito tocca (conta per i riflessi), una volta sola per tocco
  function tastoSubito(el, cls, html, fn) {
    var b = el("button", { class: "ru-btn " + cls, html: html }), ult = 0;
    function via(e) { if (b.disabled || Date.now() - ult < 600) return; ult = Date.now(); if (e && e.cancelable && e.type === "pointerdown") e.preventDefault(); fn(); }
    b.addEventListener("pointerdown", via);
    b.addEventListener("click", via);
    return b;
  }
  function disegnaAzioni(ui, vm, mioTurno, att) { disegnaAzioni0(ui, vm, mioTurno, att); tastieraAgg(ui, vm, mioTurno, att); }
  function disegnaAzioni0(ui, vm, mioTurno, att) {
    var cb = ui.cb, el = ui.el, f = vm.fase, L = vm.lampo, F = vm.fin, sl = mioTurno ? selMia(ui, vm) : null;   // sl: la lettera che ho acceso
    var me = trovaG(vm, cb.myId);
    var chiave = [f, att, vm.turno, vm.chiamate.join(""), mioTurno, JSON.stringify(vm.puo), f === "lampo" ? "" : vm.tab, me ? (me.via ? "via" : "in") : "no", vm.kTempo || "", vm.cons,
      L ? [L.chi, L.fuori.join(","), L.prove, L.k].join("/") : "", ui.segreto || "", (vm.lock || []).join(","), F ? [F.b, vm.miaFin ? [vm.miaFin.ok, vm.miaFin.passo, vm.miaFin.scad, vm.miaFin.scelto, vm.miaFin.ch, vm.miaFin.voc].join(",") : "-", ui.finScrivi || ""].join("/") : "",
      vm.busta ? vm.busta.id + "/" + vm.busta.scelta + "/" + (ui.bustaAperta ? 1 : 0) : "", ui.premuto || "", vm.kAv || "", vm.scelta || "", vm.mres ? vm.mres.vinto : "", ui.segNota === segK(vm) ? "tardi" : "", sl || "", !mioTurno && vm.sel && vm.sel.id === att ? vm.sel.L : ""].join("|");
    ui.scrivi = mioTurno && (f === "risolvi" || f === "ftempo" || (f === "lampo" && !!(L && L.chi))) || !!ui.segreto;
    if (chiave === ui.kTast) { if (ui.scrivi) statoScritto(ui); if (ui.avAgg) ui.avAgg(vm); if (ui.finAgg) ui.finAgg(vm); return; }   // (cambia solo il numero di «⏩ Avanti», o chi ha risolto la finale)
    ui.kTast = chiave; svuota(ui.azioni); ui.okBtn = null; ui.annBtn = null; ui.rsStato = null; ui.avAgg = null; ui.finAgg = null;
    if (ui.facc === undefined && !FACCINE) ui.facc = null;   // 🙂 (16 dic 2026, il proprietario: «le faccine rimuovile»): in partita niente faccine, come nella Linea del tempo (restano nella classifica finale)
    if (ui.facc === undefined) { ui.facc = cb.online && !cb.telefono && !cb.targa && ui.t.faccine ? ui.t.faccine() : null; if (ui.facc && ui.flat) ui.facc.classList.add("ru-facc"); }   // la fila delle faccine (online; senza studio nell'angolo in basso a destra)
    function stato(txt, cls) { var d = el("div", { class: "ru-stato" + (cls ? " " + cls : ""), text: txt }); ui.azioni.appendChild(d); return d; }
    function aspetta(txt) { stato(txt); if (ui.facc) ui.azioni.appendChild(ui.facc); }   // chi guarda: cosa succede e le faccine
    function btn(cls, txt, fn, off) { var b = el("button", { class: "ru-btn " + cls, text: txt, onclick: fn }); if (off) b.disabled = true; return b; }
    function riga(n) { ui.azioni.appendChild(el("div", { class: "ru-riga" }, n)); }
    ui.ridisegna = function () { ui.kTab = ""; aggiorna(ui, ui.vm); };
    var chi = cb.telefono && att ? nomeDi(vm, cb, att) + ", " : "", nAtt = att ? nomeDi(vm, cb, att, true) : "";
    if (!mioTurno && ui.segreto) return tastiSegreto(ui, vm);   // 🔒 si scrive in segreto anche mentre la ruota gira
    if (f === "spiega") { if (ui.facc && !ui.flat) ui.azioni.appendChild(ui.facc); return; }   // 📖 la finestra che spiega ha già tutto (anche «⏩ Ho capito»)
    if (f === "girando" && (mioTurno || !segStato(ui, vm))) { if (ui.facc) ui.azioni.appendChild(ui.facc); return; }   // (27 nov 2026: mentre gira niente scritte: si vede; «La so!» resta)
    if (f === "vgiro") return aspetta("⚡ Giro veloce: la ruota gira una volta sola!");
    if (f === "mapre") return aspetta("❓ " + nAtt + " apre il Mistero… +" + fmtN(MIST_PREMIO) + " o Bancarotta?");
    if (f === "mrivela") return aspetta(vm.mres && vm.mres.vinto ? "💰 Mistero: +" + fmtN(MIST_PREMIO) + " per " + nAtt + "!" : "💥 Mistero: Bancarotta per " + nAtt + "!");
    if (f === "finemanche") {
      return tastiScelta(ui, vm);
    }
    if (f === "lampofine" && L && L.tri && L.tri.n < L.tri.di) return aspetta((L.vince ? "🎉 " + nomeDi(vm, cb, L.vince, true) + " la indovina! " : "Nessuno l'ha indovinata. ") + "Ora la frase " + (L.tri.n + 1) + " di " + L.tri.di + " del Triplete…");
    if (f === "lampofine" && ui.flat) { if (ui.facc) ui.azioni.appendChild(ui.facc); return; }   // (27 nov 2026: lo dice già la riga sopra)
    if (f === "lampofine" && L && L.poi) return aspetta((L.vince ? "🎉 " + nomeDi(vm, cb, L.vince, true) + " la indovina! " : "Nessuno l'ha indovinata. ") + "Ora la frase lampo…");
    if (f === "lampofine") return aspetta(L && L.vince ? "🎉 " + nomeDi(vm, cb, L.vince, true) + " comincia la manche!" : "Si gioca senza premio: comincia la manche…");
    // ---- PRENOTA ----
    if (f === "lampo" && L && !L.chi) {
      if (cb.telefono) {   // un tasto per ognuno, col suo colore
        var gr = el("div", { class: "ru-prenoti" + (vm.giocatori.filter(function (p) { return !p.bot; }).length > 2 ? " quattro" : "") });
        vm.giocatori.forEach(function (p, i) {
          if (p.bot) return;
          var fu = p.via || L.fuori.indexOf(p.id) >= 0;
          var b = tastoSubito(el, "prenoto", "🔔 " + escapeHtml(p.nome), function () { prenoto(ui, p.id); });
          b.style.background = (ST.COLORI || [])[i % ((ST.COLORI || []).length || 1)] || "#ff6b6b";
          if (fu) { b.disabled = true; b.textContent = "❌ " + p.nome; }
          gr.appendChild(b);
        });
        ui.azioni.appendChild(gr);
        return;
      }
      if (!me) return aspetta("👀 " + (L.tipo === "cruci" ? "CruciRuota: chi sa una parola prenota!" : String((GIOCHI_VELOCI[L.tipo] || GIOCHI_VELOCI.classica).nome).replace(/!$/, "") + ": chi la sa prenota!"));
      if (me.via) return aspetta("Rientro nella partita…");
      if (L.fuori.indexOf(cb.myId) >= 0) return aspetta("❌ Sei fuori da questa frase: tocca agli altri");
      if (ui.premuto === L.k + ":" + L.prove) { stato("⏳ Prenotato! Vediamo chi è stato più veloce…"); return; }
      ui.azioni.appendChild(tastoSubito(el, "prenoto grande", "🔔 PRENOTO!", function () { prenoto(ui, null); }));   // (27 nov 2026: una scritta sola, quella del tasto)
      return;
    }
    // ---- ✉️ LA BUSTA DI CHI HA VINTO ----
    if ((f === "fesito" || f === "fbusta" && !mioTurno) && ui.flat) { if (ui.facc) ui.azioni.appendChild(ui.facc); return; }   // (27 nov 2026: lo dice il riquadro delle buste)
    if (f === "fesito" && vm.busta && !ui.bustaAperta) return aspetta("✉️ " + vm.busta.nome + " apre la busta " + ((vm.busta.scelta || 0) + 1) + "…");
    if (f === "fesito") return aspetta(vm.busta ? "🎉 " + vm.busta.nome + " vince " + fmtN(vm.busta.premio || 0) + " Speed Coins!" + (vm.busta.dopo ? (!cb.telefono && vm.busta.dopo[0] === cb.myId ? " Ora tocca a te!" : " Ora la busta di " + nomeDi(vm, cb, vm.busta.dopo[0], true) + "…") : "") : "");
    if (f === "fbusta") {
      var B = vm.busta || {};
      if (!mioTurno) return aspetta("✉️ " + (B.nome || "") + " sceglie una busta…" + (!cb.telefono && B.dopo && B.dopo.indexOf(cb.myId) >= 0 ? " Poi tocca a te!" : ""));
      stato((chi ? chi + "hai vinto" : "Hai vinto") + "! Scegli una busta" + (vm.decimo ? " (qui valgono un decimo)" : ""), "piccolo");
      var rb = el("div", { class: "ru-riga ru-buste-tasti" });
      for (var k = 0; k < (B.n || BUSTE.length); k++) (function (k) { rb.appendChild(btn("busta", "✉️ " + (k + 1), function () { cb.onAzione("busta", k); })); })(k);
      ui.azioni.appendChild(rb);
      var caso = btn("annulla", "🎲 Scegli tu per me", function () { cb.onAzione("busta", Math.floor(Math.random() * (B.n || BUSTE.length))); });
      riga([caso]); contoSu(ui, vm, caso);
      return;
    }
    // ---- 🏆 LA FINALE PER TUTTI: ognuno sul suo telefono ----
    if (FASI_FIN.indexOf(f) >= 0) {
      var mf = vm.miaFin, gioco = !!mf && !!me && !me.via;
      // sotto, come va agli altri (✅ chi l'ha risolta): cambia da sola, senza ridisegnare i tasti
      var altri = function (pre) {
        var d = stato("", "piccolo");
        ui.finAgg = function (v) { var tx = pre + (finProgressi(v, cb) ? " · " + finProgressi(v, cb) : ""); if (d.textContent !== tx) d.textContent = tx; };
        ui.finAgg(vm);
        if (ui.facc) ui.azioni.appendChild(ui.facc);
      };
      if (f === "fintro" && ui.flat) { if (ui.facc) ui.azioni.appendChild(ui.facc); return; }
      if (f === "fintro") return aspetta("🏆 La finale! Tre tabelloni, tutti insieme" + (gioco ? ": giochi dal tuo telefono" : ""));
      if (f === "frivela") return aspetta(gioco ? "🥁 Ecco le tue lettere…" : "🥁 Ecco le lettere…");
      if (f === "fcambio") return aspetta(F.b < FIN_TABELLONI ? "🏆 Arriva il tabellone " + (F.b + 1) + ": " + FIN_NOMI[F.b] + "…" : "🏆 La finale è finita: vediamo la classifica…");
      if (!gioco) return altri("👀 Finale, tabellone " + F.b + " di 3");
      if (f === "flettere") return mf.scelto ? altri("✅ Lettere scelte! Aspettiamo gli altri") : letterePerFinale(ui, vm, "");
      if (mf.ok) return altri("✅ Risolta in " + secTx(mf.ms) + ": +" + fmtN(mf.punti || 0) + " · aspettiamo gli altri");
      if (mf.passo) return altri("⏭️ Hai passato · aspettiamo gli altri");
      if (mf.scad) return altri("⏰ Tempo scaduto · aspettiamo gli altri");
      // 🕵️ Rubasecondi: si chiamano le lettere (ogni lettera che non c'è costa 3 secondi), poi si passa a scrivere
      if (F.b === FIN_TABELLONI && ui.finScrivi !== (vm.gameId || "") + ":rs") {
        stato("Chiama una lettera: se non c'è perdi 3 secondi" + (mf.voc ? " (vocale già usata)" : " · una vocale sola"), "piccolo");
        var bs = btn("risolvi", "💡 La so: scrivo", function () { ui.finScrivi = (vm.gameId || "") + ":rs"; ui.kTast = ""; ui.ridisegna(); });
        riga([ btn("annulla", "⏭️ Passo", function () { cb.onAzione("passa"); }), bs ]);
        return;
      }
      // (scrivo la soluzione: più giù, come quando si risolve una manche)
    }
    if (!mioTurno) {
      var guarda = !cb.telefono && !cb.sonoHost && !me;   // stanza piena o partita già cominciata
      var sgS = segStato(ui, vm);
      if (sgS) {
        // 🔒 (27 nov 2026, il proprietario: «occupa spazio») «La so!» è un tasto piccolo, senza la scritta lunga: la regola la spiega
        // la finestra la prima volta. Si tocca solo con almeno i punti che si perderebbero sbagliando (se no è spento e dice perché).
        if (vm.sel && vm.sel.id === att && FASI_SEL.indexOf(f) >= 0) stato("👆 " + nAtt + " sceglie… la " + vm.sel.L + "?", "piccolo");
        else if (f === "sceltaexp" || f === "mistero" || vm.exp) stato(f === "sceltaexp" ? "🚂 " + nAtt + " decide: Express o no?" : f === "mistero" ? "❓ " + nAtt + " decide: apre il Mistero?" : "🚂 " + nAtt + " è sull'Express" + (vm.expTot ? ": +" + fmtN(vm.expTot) : "") + "…", "piccolo");
        var bSeg = btn("segreta corto angolo" + (sgS.ok ? "" : " spento"), "", function () {
          if (!sgS.ok) { rianima(bSeg, "no"); return; }
          function apri() { ui.segreto = segK(vm); ui.segTab = vm.tab; ui.scritto = []; ui.cur = 0; ui.kTast = ""; ui.ridisegna(); }
          if (!ui.segSpiegata) { ui.segSpiegata = true; return spiegaLocale(ui, "laso", apri); }   // 📖 la prima volta: la finestra che spiega
          apri();
        });
        // (28 nov 2026, il proprietario: «sto La so! gigante… facciamolo più piccolo») un tasto piccolo in due righe: «🔒 La so!» e quanto vale
        bSeg.textContent = ""; bSeg.appendChild(el("b", { text: "🔒 La so!" })); bSeg.appendChild(el("small", { text: sgS.ok ? "vale " + fmtN(sgS.v) : "servono " + fmtN(sgS.serve) }));
        if (!sgS.ok) bSeg.setAttribute("aria-disabled", "true");
        riga(ui.facc ? [ bSeg, ui.facc ] : [ bSeg ]);
        return;
      }
      if (me && !cb.telefono && vm.lock && vm.lock.indexOf(cb.myId) >= 0 && FASI_SEG.indexOf(f) >= 0)
        return aspetta("🔒 Soluzione bloccata! A fine manche: giusta, prendi i punti; sbagliata, ne perdi metà · Tocca a " + nomeDi(vm, cb, att) + "…");
      if (me && !cb.telefono && ui.segNota === segK(vm) && FASI_SEG.indexOf(f) >= 0 && !(vm.lock && vm.lock.indexOf(cb.myId) >= 0))
        return aspetta("⏰ Troppo tardi per «La so!»: ormai è scoperto il 40% delle lettere · Tocca a " + nomeDi(vm, cb, att) + "…");
      if (f === "lampo" && L && L.chi) return aspetta(ui.flat ? "" : L.tipo === "cruci" ? "🧩 " + nAtt + " risponde alla CruciRuota…" : "✍️ " + nAtt + " prova a risolvere " + ({ tempo: "la ruota del tempo", mondo: "il GiraMondo", triplete: "la frase del Triplete" }[L.tipo] || "la frase lampo") + "…");   // (28 nov 2026) senza studio lo dice già la riga delle notizie («Giulia prenota! Scrive la soluzione…»): mai due volte
      if (me && me.via) return aspetta("Rientro nella partita…");
      var tx = f === "sceltaexp" ? "🚂 " + nAtt + " decide: Express o no?" : f === "mistero" ? "❓ " + nAtt + " decide: apre il Mistero?" :
        vm.exp ? "🚂 " + nAtt + " è sull'Express" + (vm.expTot ? ": +" + fmtN(vm.expTot) : "") + "… si ferma?" :
        f === "vdecidi" ? "⏱️ " + nAtt + ": risolve o passa?" : vm.veloce ? "⚡ Tocca a " + nomeDi(vm, cb, att) + "…" : "Tocca a " + nomeDi(vm, cb, att) + "…";
      if (vm.sel && vm.sel.id === att && FASI_SEL.indexOf(f) >= 0) tx = "👆 " + nAtt + " sceglie… la " + vm.sel.L + "?";   // la lettera accesa, dal vivo
      else if (f === "risolvi") tx = "✍️ " + nAtt + " sta risolvendo: guarda il tabellone…";
      else if (ui.flat && /^(⚡ )?Tocca a /.test(tx)) tx = "";   // (27 nov 2026: «se uno sta attento al gioco capisce»: il nome di chi gioca è già illuminato)
      if (!tx && !guarda) { if (ui.facc) ui.azioni.appendChild(ui.facc); return; }
      return aspetta(guarda ? "👀 Stai guardando: entri nella prossima partita" + (tx ? "\u00a0· " + tx : "") : tx);   // (16 dic 2026, il proprietario: chi arriva a partita cominciata guarda fino alla fine, «No, guarda»)
    }
    var tp = trovaG(vm, att), jolly = tp && tp.jolly ? " · 🃏 hai " + (tp.jolly > 1 ? tp.jolly + " Jolly" : "un Jolly") : "";
    if (f === "gira") {
      // 🎡 (27 nov 2026, il proprietario: «toglierei anche il tasto Gira, che senso ha? È ovvio che bisogna girarla») niente tasto Gira né
      // scritte: la ruota si «sveglia» (luce che pulsa) e si gira col dito. Sotto, in una riga sola: le vocali (se si possono comprare) e «Risolvi».
      var pc = vm.puo && vm.puo.compra;
      if (!vm.cons) stato((chi ? chi + "le" : "Le") + " consonanti sono finite: " + (pc ? "compra una vocale o risolvi" : "risolvi"), "aiuto");
      else if (sl) stato("Tocca ancora la " + sl + " per comprarla (" + fmtN(COSTO_VOCALE) + ")", "aiuto");
      var rG = [ btn("risolvi corto", "💡 Risolvi", function () { cb.onAzione("risolvi"); }) ];
      if (ui.flat && pc) rG.unshift(ui.kb.vocEl);
      else if (!ui.flat) rG.unshift(btn("gira", vm.cons ? "🎡 Gira" : "🎡 Finite", function () { cb.onAzione("gira"); }, !(vm.puo && vm.puo.gira)));
      riga(rG);
      return;
    }
    if (f === "sceltaexp") {   // "Mi fermo o rischio?" comincia qui
      stato(chi + "🚂 Express! Niente più giri: " + fmtN(EXPRESS_V) + " a consonante. Un errore e si scende: perdi il turno, i soldi restano.", "piccolo");
      var bn = btn("vocale", "🎡 Gioco " + fmtN(EXPRESS_V) + " e basta", function () { cb.onAzione("express", false); });
      riga([ btn("express", "🚂 Prendo l'Express!", function () { cb.onAzione("express", true); }), bn ]);
      contoSu(ui, vm, bn);
      return;
    }
    if (f === "mistero") {   // ❓ tenersi i soldi o aprire il Mistero
      stato((chi ? chi + "ti" : "Ti") + " tieni i soldi o apri il Mistero? Metà delle volte +" + fmtN(MIST_PREMIO) + ", metà Bancarotta!", "piccolo");
      var bt = btn("vocale", "💰 Mi tengo i soldi", function () { cb.onAzione("mistero", false); });
      riga([ btn("mistero", "❓ Apri il Mistero", function () { cb.onAzione("mistero", true); }), bt ]);
      contoSu(ui, vm, bt);
      return;
    }
    if (f === "express") {
      stato(chi + "🚂 " + (vm.expTot ? "Express: +" + fmtN(vm.expTot) + " finora. " : "") + "Sbagli una lettera: si scende e perdi il turno", "piccolo rosso");
      if (!vm.cons) stato("Consonanti finite: compra una vocale o risolvi", "piccolo");
      var bf = btn("risolvi", "✋ Mi fermo e risolvo", function () { cb.onAzione("risolvi"); });
      riga([ sl ? btn("gira", (VOCALI.indexOf(sl) >= 0 ? "✓ Compro la " : "✓ Chiama la ") + sl, function () { chiamaSel(ui); }) : null, bf ].filter(Boolean));
      contoSu(ui, vm, bf);
      return;
    }
    if (f === "consonante" || f === "vocale" || f === "vlettera") {
      // ⌨️ (27 nov 2026, il proprietario: «la stessa cosa detta tre volte») UNA riga sopra la tastiera: cosa scegliere e quanto vale;
      // toccata la lettera, al suo posto il tasto «✓ Chiama la R» (anche toccarla di nuovo la chiama)
      var spV = f === "consonante" && vm.spicchio >= 0 ? (spicchiDi(vm.regole && vm.regole.express, vm.mist)[vm.spicchio] || {}).v : 0;
      if (sl) riga([ btn("gira chiama", (f !== "vlettera" && VOCALI.indexOf(sl) >= 0 ? "✓ Compro la " : "✓ Chiama la ") + sl, function () { chiamaSel(ui); }) ]);
      else stato(chi + (f === "vocale" ? (chi ? "scegli" : "Scegli") + " una vocale" + (vm.exp ? " · se non c'è, l'Express finisce" : "") :
        f === "vlettera" ? (chi ? "scegli" : "Scegli") + " una lettera · consonante\u00a0" + fmtN(vm.velValore || 0) + ", vocale gratis" : (chi ? "scegli" : "Scegli") + " una consonante" + (spV ? " · " + fmtN(spV) + "\u00a0a\u00a0lettera" : "")), "aiuto");
      return;
    }
    if (f === "vdecidi") {
      stato((chi ? chi + "c'è" : "C'è") + "! Hai 5 secondi: risolvi?", "piccolo");
      var br = btn("risolvi", "💡 Risolvo!", function () { cb.onAzione("risolvi"); });
      riga([ btn("annulla", "⏭️ Passo", function () { cb.onAzione("passa"); }), br ]);
      contoSu(ui, vm, br);
      return;
    }
    if (f === "risolvi" || f === "ftempo" || (f === "lampo" && L && L.chi)) {
      tastiera();
      ui.rsChi = chi;
      ui.rsStato = stato("", "piccolo");
      // (le lettere le scrive la tastiera fissa in basso; quelle già chiamate sono spente)
      var kS = [vm.gameId, vm.manche, f, att, vm.giroN, L ? (L.k || "") + ":" + L.prove : "", F ? F.b : ""].join("|");   // un tentativo nuovo: si può tornare indietro finché non si scrive
      if (ui.scrK !== kS) { ui.scrK = kS; ui.haScritto = false; ui.scrInv = null; clearTimeout(ui.tScr); }
      if (f !== "ftempo") ui.annBtn = btn("annulla", "↩ Indietro", function () {
        var vuoto = !ui.scritto.some(function (x) { return x; });
        ui.scritto = []; ui.cur = 0; cb.onAzione("annulla", vuoto ? "vuoto" : "");
      });
      if (f === "ftempo") ui.passaBtn = F && F.b === 3 ? btn("annulla", "↩ Chiamo lettere", function () { ui.finScrivi = null; ui.kTast = ""; ui.ridisegna(); }) :
        btn("annulla", "⏭️ Passo", function () { cb.onAzione("passa"); });
      ui.okBtn = btn("gira", "✓ Risolvi", function () {
        clearTimeout(ui.tScr); ui.tScr = null;
        var k = 0, testo = ui.vm.tab.replace(/_/g, function () { return ui.scritto[k++] || "?"; });
        if (ui.vm.fase !== "ftempo") { ui.scritto = []; ui.cur = 0; }   // nella finale le lettere restano: se è sbagliata si correggono
        else if (ui.vm.fin) { ui.finTesto = ui.finTesto || {}; ui.finTesto[(ui.vm.gameId || "") + ":" + ui.vm.fin.b] = testo; }   // (se è giusta, la frase la vedo io e basta)
        cb.onAzione("soluzione", testo);
      }, true);
      riga(ui.annBtn ? [ ui.annBtn, ui.okBtn ] : f === "ftempo" ? [ ui.passaBtn, ui.okBtn ] : [ ui.okBtn ]);
      contoSu(ui, vm, ui.okBtn);
      statoScritto(ui);
    }
  }
  // 🏆 come va agli altri nella finale: «Luca ✅ · Giulia ⏳»
  function finProgressi(vm, cb) {
    var F = vm.fin; if (!F || !F.g) return "";
    return vm.giocatori.filter(function (p) { return F.g[p.id] && p.id !== cb.myId && !p.via; }).map(function (p) {
      var g = F.g[p.id];
      return p.nome + " " + (vm.fase === "flettere" ? (g.scelto ? "✅" : "…") : g.ok ? "✅" : g.passo || g.scad ? "⏭️" : "⏳");
    }).join(" · ");
  }
  function escapeHtml(s) { return String(s || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]; }); }
  // la finale: 3 consonanti e 1 vocale da scegliere (si cambiano solo i tasti toccati, niente ridisegno)
  function letterePerFinale(ui, vm, chi) {
    var el = ui.el, cb = ui.cb, key = (vm.gameId || "") + ":" + vm.manche;
    if (ui.finSelK !== key) { ui.finSelK = key; ui.finSel = []; }
    var st = el("div", { class: "ru-stato piccolo" }); ui.azioni.appendChild(st);
    var tasti = ui.kb.tasti;
    var ok = el("button", { class: "ru-btn gira", text: "✓ Ecco le mie lettere", onclick: function () { cb.onAzione("lettere", ui.finSel.slice()); } });
    function nc() { return ui.finSel.filter(function (x) { return VOCALI.indexOf(x) < 0; }).length; }
    function nv() { return ui.finSel.length - nc(); }
    function rifai() {
      var tx = chi + "scegli " + FIN_CONS + " consonanti (" + nc() + "/" + FIN_CONS + ") e " + FIN_VOC + " vocale (" + nv() + "/" + FIN_VOC + ")";
      if (st.textContent !== tx) st.textContent = tx;
      Object.keys(tasti).forEach(function (Lt) { var s = ui.finSel.indexOf(Lt) >= 0; if (tasti[Lt].classList.contains("scelta") !== s) tasti[Lt].classList.toggle("scelta", s); });
      ok.disabled = !(nc() === FIN_CONS && nv() === FIN_VOC);
    }
    ui.finTocca = function (Lt) {
      var voc = VOCALI.indexOf(Lt) >= 0, i = ui.finSel.indexOf(Lt);
      if (ui.finSelK !== key || ui.vm.chiamate.indexOf(Lt) >= 0) return;
      if (i >= 0) ui.finSel.splice(i, 1);
      else if (voc) { ui.finSel = ui.finSel.filter(function (x) { return VOCALI.indexOf(x) < 0; }); ui.finSel.push(Lt); }   // la vocale si cambia con un tocco
      else if (nc() < FIN_CONS) ui.finSel.push(Lt);
      else { rianima(st, "no"); return; }
      rifai();
    };
    ui.azioni.appendChild(el("div", { class: "ru-riga" }, [ ok ]));
    rifai();
    contoSu(ui, vm, ok);
    // (il tempo finisce a metà scelta: le lettere che ho toccato le mando lo stesso, le altre le sceglie il gioco)
    clearTimeout(ui.tSel);
    if (vm.resta > 0) ui.tSel = setTimeout(function () {
      var v = ui.vm;
      if (!ui.S.vivo() || !v || v.fase !== "flettere" || !v.miaFin || v.miaFin.scelto || ui.finSelK !== key || !ui.finSel.length) return;
      cb.onAzione("lettere", { l: ui.finSel.slice(), parz: 1 });
    }, Math.max(0, vm.resta - (vm.grazia || 0) - 350));
  }
  // mentre scrivi la soluzione cambiano solo il contatore e i due tasti (la tastiera resta com'è)
  function statoScritto(ui) {
    if (!ui.rsStato) return;
    var buchi = (ui.vm.tab.match(/_/g) || []).length, pieni = ui.scritto.filter(function (x) { return x; }).length;
    var cruci = ui.vm.fase === "lampo" && ui.vm.lampo && ui.vm.lampo.tipo === "cruci", intere = cruci ? paroleIntere(ui) : 0;
    var tx = ui.rsChi + (cruci ? "scrivi le parole che sai, anche una sola (" + intere + (intere === 1 ? " parola pronta)" : " parole pronte)") :
      ui.vm.cruci && eCruci(ui.vm.tab) ? "scrivi TUTTE le parole (" + pieni + "\u00a0di\u00a0" + buchi + ")" :
      (ui.vm.fase === "ftempo" ? "presto! " : "") + "scrivi le lettere che mancano (" + pieni + "\u00a0di\u00a0" + buchi + ")");
    if (!ui.rsChi) tx = tx.charAt(0).toUpperCase() + tx.slice(1);
    if (ui.rsStato.textContent !== tx) ui.rsStato.textContent = tx;
    ui.okBtn.disabled = cruci ? !intere : pieni < buchi;
    if (!ui.annBtn) return;
    // senza aver scritto niente si torna indietro (una volta per turno); se no si rinuncia e si perde il turno
    var tb = !pieni && ui.vm.indietro ? "↩ Indietro" : ui.vm.exp ? "🏳️ Scendo dall'Express" : "🏳️ Rinuncio";
    if (ui.annBtn.textContent !== tb) ui.annBtn.textContent = tb;
    if (pieni) ui.haScritto = true;
    if (ui.annBtn.hidden !== !!ui.haScritto) ui.annBtn.hidden = !!ui.haScritto;
  }
  // 🔒 «La so!»: si può bloccare la soluzione? (online e contro i Bot, non sullo stesso telefono; una volta per manche)
  function segK(vm) { return (vm.gameId || "") + ":" + vm.manche; }
  function puoSegretaQui(ui, vm) { var s = segStato(ui, vm); return !!s && s.ok; }
  // 🔒 «La so!» per questo telefono: null = non c'è; { ok, v (quanto vale adesso), serve (i punti che servono: quelli che si perderebbero) }
  function segStato(ui, vm) {
    if (!LA_SO) return null;
    var cb = ui.cb, me = trovaG(vm, cb.myId);
    if (cb.telefono || cb.guarda || !me || me.via || FASI_SEG.indexOf(vm.fase) < 0 || vm.fase === "risolvi" || vm.turno === cb.myId) return null;
    if (vm.lock && vm.lock.indexOf(cb.myId) >= 0 || !((vm.cons + vm.voc) > 0)) return null;
    var v = valoreSeg(quotaTab(vm.tab)); if (v <= 0) return null;   // (solo sotto il 40% di lettere scoperte)
    var serve = mezzoSeg(v);
    return { ok: (me.totale || 0) >= serve, v: v, serve: serve };
  }
  // 📖 (27 nov 2026, il proprietario: «ogni manche spiegata… una finestra grande e corta che dice cosa succede ADESSO») i testi delle
  // finestre: una regola per riga, frasi brevi. Uguali su tutti i telefoni (vm.spg); sullo stesso telefono «tocca il tuo nome».
  function testoSpiega(ui, vm) {
    var S0 = vm.spg || {}, t = S0.t || "", cb = ui.cb, chi = S0.chi ? nomeDi(vm, cb, S0.chi, true) : "", tu = !cb.telefono && S0.chi === cb.myId;
    var prenota = cb.telefono ? "tocca il tasto col suo nome" : "tocca 🔔 PRENOTO";
    if (t === "lampo:classica" || t === "lampo:triplete" || t === "lampo:tempo") return { ico: "🔔", tit: vm.manche <= 1 ? "Si comincia: frase lampo!" : "Frase lampo!", righe: [
      "Le lettere della frase compaiono una alla volta.", "Chi la sa " + prenota + " e scrive tutta la frase: se sbaglia, è fuori.",
      "Vale " + fmtN(PREMIO_LAMPO) + " punti e " + (vm.manche <= 1 ? "gira per primo la ruota nella prima manche." : "comincia la manche.") ] };
    if (t === "lampo:mondo") return { ico: "🌍", tit: "GiraMondo!", righe: [ "In alto c'è una parola straniera: cosa vuol dire?", "Le lettere della risposta compaiono una alla volta: chi la sa " + prenota + " e la scrive.", "Vale " + fmtN(PREMIO_LAMPO) + " punti" + (vm.lampo && vm.lampo.poi ? ". Poi la frase lampo, che decide chi comincia la manche." : " e comincia la manche.") ] };
    if (t.indexOf("lampo:") === 0 && TEMI[t.slice(6)]) { var tm = TEMI[t.slice(6)]; return { ico: tm.ico, tit: tm.nome, righe: [ tm.spiega, "Le lettere compaiono una alla volta: chi la sa " + prenota + " e la scrive. Se sbaglia, è fuori.",
      "Vale " + fmtN(PREMIO_LAMPO) + " punti" + (vm.lampo && vm.lampo.poi ? ". Poi la frase lampo, che decide chi comincia la manche." : " e comincia la manche.") ] }; }
    if (t === "lampo:cruci") return { ico: "🧩", tit: "CruciRuota!", righe: [ "Un piccolo cruciverba: quattro parole sullo stesso tema che si incrociano, in orizzontale e in verticale. Una lettera in un incrocio aiuta due parole.", "Le lettere compaiono piano: chi ne sa una " + prenota + " e scrive quelle che sa.", fmtN(CRUCI_PAROLA) + " punti a parola. Comincia la manche chi ne trova di più." ] };
    if (t === "manche") {
      var r = [ "Categoria: " + String(vm.cat || "").toUpperCase() + (S0.firma != null ? " · " + firmaTesto(S0.firma) : ""), (tu ? "Cominci tu" : "Comincia " + chi) + ": gira la ruota col dito." ];
      if (S0.prima) r.push("Chiami una consonante: prendi lo spicchio per ogni volta che c'è. Le vocali costano " + fmtN(COSTO_VOCALE) + ".", "💥 Bancarotta: perdi i soldi della manche. Quando la sai, 💡 Risolvi.");
      if (S0.mist) r.push("❓ C'è il Mistero: se la consonante c'è puoi aprirlo. +" + fmtN(MIST_PREMIO) + " o Bancarotta!");
      return { ico: "🎡", tit: "Manche " + vm.manche, righe: r };
    }
    if (t === "cruci") return { ico: "🧩", tit: "Manche " + vm.manche + ": CruciRuota!", righe: [
      "Un cruciverba sul tema «" + String(vm.cat || "").toUpperCase() + "»: 4 parole che si incrociano. Una lettera in un incrocio aiuta due parole.",
      "Si gioca come sempre: " + (tu ? "cominci tu" : "comincia " + chi) + ", gira la ruota e chiama le consonanti; le vocali si comprano.",
      "Per risolvere scrivi TUTTE le parole: chi ci riesce si tiene i soldi della manche." ] };
    if (t === "veloce") return { ico: "⚡", tit: "Giro veloce!", righe: [ "La ruota gira una volta sola: ogni consonante vale quella cifra + " + fmtN(BONUS_VELOCE) + ".", "Una lettera a testa (le vocali sono gratis), poi 5 secondi per risolvere." ] };
    if (t === "express") return { ico: "🚂", tit: "Express!", righe: [ chi + " sceglie: prenderlo o giocare " + fmtN(EXPRESS_V) + " a lettera.", "Sull'Express si chiamano consonanti senza girare: " + fmtN(EXPRESS_V) + " l'una.", "Una lettera sbagliata e si scende: perdi il turno, ma i soldi restano." ] };
    if (t === "buste") return { ico: "✉️", tit: "La busta!", righe: [ (S0.busta || chi) + " ha vinto e sceglie una busta tra 5.", "Dentro ci sono Speed Coins: da " + fmtN(vm.decimo ? 50 : 500) + " a " + fmtN(vm.decimo ? PREMIO_MAX / 10 : PREMIO_MAX) + "." ] };
    if (t === "finale") return { ico: "🏆", tit: "La finale!", righe: [ "Tutti insieme, ognuno sul suo telefono: 3 tabelloni con la stessa frase.", "Chi risolve prima prende più punti: la classifica può ancora cambiare." ] };
    return { ico: "🎡", tit: "", righe: [] };
  }
  // la finestra: icona, titolo, righe, la barretta del tempo e il tasto. opz: { ms, tasto, annulla, poi, onTasto, k (non si rifà se uguale) }
  function finestraSpiega(ui, T, opz) {
    var el = ui.el;
    if (!ui.spgEl) { ui.spgEl = el("div", { class: "ru-spg" }); ui.S.vista.appendChild(ui.spgEl); }
    if (opz.k && ui.spgK === opz.k) return;
    ui.spgK = opz.k || "loc:" + Date.now(); ui.spgAgg = null;
    svuota(ui.spgEl);
    var bar = el("i"), tempo = el("div", { class: "ru-spg-tempo" }, [ bar ]);
    function chiudi() { if (ui.spgEl) ui.spgEl.classList.remove("on"); clearTimeout(ui.tSpg); ui.spgK = ""; ui.spgAgg = null; }
    ui.chiudiSpg = chiudi;
    var bt = el("button", { class: "ru-btn gira", type: "button", text: opz.tasto || "⏩ Ho capito", onclick: function () {
      if (opz.onTasto) { opz.onTasto(bt); return; }
      chiudi(); if (opz.poi) opz.poi();
    } });
    var tasti = [ bt ];
    if (opz.annulla) tasti.unshift(el("button", { class: "ru-btn annulla", type: "button", text: opz.annulla, onclick: chiudi }));
    ui.spgEl.appendChild(el("div", { class: "ru-spg-box" }, [
      el("div", { class: "ru-spg-ico", text: T.ico || "" }), el("div", { class: "ru-spg-tit", text: T.tit || "" }),
      el("div", { class: "ru-spg-righe" }, (T.righe || []).map(function (r) { return el("p", { text: r }); })),
      tempo, opz.corta ? null : el("div", { class: "ru-riga" }, tasti) ]));
    rianima(ui.spgEl, "on");
    var ms = Math.max(800, +opz.ms || 6000);
    bar.style.animation = "ruTempo " + ms + "ms linear forwards";
    clearTimeout(ui.tSpg); ui.tSpg = setTimeout(function () { if (!opz.k) chiudi(); }, ms + 400);   // (quella della partita la chiude la partita)
    return bt;
  }
  // la finestra della partita (vm.fase === "spiega"): uguale su tutti i telefoni; «⏩ Ho capito» = come «Avanti» (online a maggioranza)
  function spiegaFase(ui, vm) {
    var on = vm.fase === "spiega" && !!vm.spg && !ui.sigla, fi = vm.fase === "fintro";
    if (!on && !fi) { if (ui.spgK && /^(sp|fi):/.test(ui.spgK) && ui.chiudiSpg) ui.chiudiSpg(); return; }
    var cb = ui.cb, me = trovaG(vm, cb.myId), gioca = cb.telefono || !!me && !me.via;
    if (fi) { finestraSpiega(ui, testoSpiega(ui, { spg: { t: "finale" } }), { k: "fi:" + (vm.gameId || ""), ms: DURATE.fintro - 400, tasto: "🏆 Pronti!", onTasto: function (b) { b.disabled = true; } }); return; }
    var k = "sp:" + vm.kAv, nuova = ui.spgK !== k;
    var Tsp = testoSpiega(ui, vm); if (vm.spg.corta) Tsp = { ico: Tsp.ico, tit: Tsp.tit, righe: [] };   // 📖 (16 dic 2026) dalla seconda partita: solo il titolo
    var bt = finestraSpiega(ui, Tsp, { k: k, corta: !!vm.spg.corta, ms: vm.restaFase != null ? vm.restaFase : vm.spg.ms, tasto: "⏩ Ho capito", onTasto: function (b) {
      if (!gioca || b.disabled) return;
      ui.mioAv = vm.kAv; b.disabled = true; if (ui.spgAgg) ui.spgAgg(ui.vm); cb.onAzione("avanti", vm.kAv);
    } });
    if (nuova && bt) {
      ui.spgBt = bt;
      if (!gioca) bt.hidden = true;
      ui.spgAgg = function (v) {
        if (!v || v.kAv !== vm.kAv || !ui.spgBt) return;
        var l = v.pronti || [], mio = ui.mioAv === v.kAv || l.indexOf(cb.myId) >= 0, n = l.length + (mio && l.indexOf(cb.myId) < 0 ? 1 : 0), s = v.servono || 1;
        var tx = (mio ? "✅ Ho capito" : "⏩ Ho capito") + (s > 1 ? " · " + Math.min(n, s) + " su " + s : "");
        if (ui.spgBt.textContent !== tx) ui.spgBt.textContent = tx;
        ui.spgBt.disabled = mio;
      };
    }
    if (ui.spgAgg) ui.spgAgg(vm);
  }
  // 📖 una finestra che spiega, solo su questo telefono (la prima volta di «La so!»): non ferma la partita
  function spiegaLocale(ui, tipo, poi) {
    var vm = ui.vm, v = valoreSeg(quotaTab(vm.tab));
    var T = tipo === "laso" ? { ico: "🔒", tit: "La so!", righe: [ "Mentre gioca un altro, scrivi la soluzione in segreto.", "Giusta: prendi i punti che vale adesso (ora " + fmtN(v) + ").", "Sbagliata: ne perdi la metà (" + fmtN(mezzoSeg(v)) + "). Più lettere escono, meno vale." ] } : null;
    if (!T) { if (poi) poi(); return; }
    finestraSpiega(ui, T, { ms: 9000, tasto: "✍️ La scrivo", annulla: "Non ora", poi: poi });
  }
  // mentre scrivo in segreto escono altre lettere: le mie restano nelle caselle giuste
  function rimappaSegreto(ui, vm) {
    if (ui.segTab === vm.tab) return;
    var prima = [], dopo2 = [], k;
    for (k = 0; k < (ui.segTab || "").length; k++) if (ui.segTab.charAt(k) === "_") prima.push(k);
    for (k = 0; k < vm.tab.length; k++) if (vm.tab.charAt(k) === "_") dopo2.push(k);
    ui.scritto = dopo2.map(function (p) { var j = prima.indexOf(p); return j >= 0 ? ui.scritto[j] || "" : ""; });
    ui.cur = Math.max(0, ui.scritto.indexOf("")); if (ui.cur >= dopo2.length) ui.cur = 0;
    ui.segTab = vm.tab; ui.kTab = "";
  }
  function tastiSegreto(ui, vm) {
    var el = ui.el, cb = ui.cb;
    tastiera();
    ui.rsChi = "🔒 In segreto: ";
    ui.rsStato = el("div", { class: "ru-stato piccolo" });
    ui.azioni.appendChild(ui.rsStato);
    ui.annBtn = null;
    var ann = el("button", { class: "ru-btn annulla", text: "↩ Lascia stare", onclick: function () { ui.segreto = null; ui.scritto = []; ui.cur = 0; ui.kTast = ""; ui.ridisegna(); } });
    ui.okBtn = el("button", { class: "ru-btn segreta", text: "🔒 Blocca · vale " + fmtN(valoreSeg(quotaTab(vm.tab))), onclick: function () {
      var k = 0, testo = ui.vm.tab.replace(/_/g, function () { return ui.scritto[k++] || "?"; }), v = valoreSeg(quotaTab(ui.vm.tab)), kS = segK(ui.vm);
      // 🔒 (27 nov 2026, il proprietario) prima di bloccare: «Sei sicuro?». Il valore resta quello di quando ho toccato (l'host lo tiene)
      function blocca() {
        if (R !== ui || !ui.S.vivo()) return;
        ui.segreto = null; ui.scritto = []; ui.cur = 0; ui.kTast = ""; ui.segInv = kS;
        cb.onAzione("segreta", { t: testo, v: v }); vibra(20);   // (il valore scritto sul tasto: l'host lo tiene, se è arrivato un attimo dopo una lettera)
        ui.ridisegna();
      }
      if (ui.t.conferma) ui.t.conferma("Sei sicuro? Se sbagli perdi " + fmtN(mezzoSeg(v)) + " punti", "Giusta vale " + fmtN(v) + " punti, a fine manche.", "🔒 Sì, la so", blocca);
      else blocca();
    } });
    ui.azioni.appendChild(el("div", { class: "ru-riga" }, [ ann, ui.okBtn ]));
    statoScritto(ui);
  }
  // 🧩 quante parole del CruciRuota sono scritte tutte (le caselle coperte di una riga piene)
  function paroleIntere(ui) {   // (le parole del cruciverba con tutte le caselle coperte scritte; negli incroci la stessa casella conta per tutte e due)
    var tab = ui.vm.tab, buco = {}, b = 0;
    for (var i = 0; i < tab.length; i++) if (tab.charAt(i) === "_") buco[i] = b++;
    return paroleDi(tab).filter(function (q) {
      var cop = q.celle.filter(function (i) { return buco[i] != null; });
      return cop.length && cop.every(function (i) { return !!ui.scritto[buco[i]]; });
    }).length;
  }
  function finale(t, vm, cb) {
    stile();   // (chi arriva proprio alla fine non ha mai aperto lo studio: il riquadro della finale ha bisogno delle regole di stile)
    var s = t.schermata({ chiara: true, icona: "🏆", titolo: "Classifica finale", sotto: "La Ruota Fortunata" });
    var ol = t.el("ol", { class: "classifica" }), med = ["🥇", "🥈", "🥉"];
    (vm.classifica || []).forEach(function (r) {
      ol.appendChild(t.el("li", { class: r.pos === 1 && !r.uscito ? "vincitore" : "", style: r.uscito ? "opacity:.55" : null }, [
        t.el("span", { class: "pos", text: r.uscito ? "🚪" : med[r.pos - 1] || (r.pos + "°") }),
        t.el("span", { class: "nome", text: (r.id === cb.myId && !cb.telefono ? r.nome + " (tu)" : r.nome) + (r.uscito ? " · uscito" : "") }),
        t.el("span", { class: "punti", text: fmtN(r.punti) }) ]));
    });
    s._contenuto.appendChild(ol);
    s._tuttoInVista = true;   // (23 dic 2026: in 6 su un 360x640 la busta finiva sotto i tasti)
    // ✉️ la busta di chi ha vinto (e dove sono finite le Speed Coins) e 🏆 com'è andata la finale per tutti
    var F = vm.fin, BB = (vm.buste || []).filter(function (b) { return b.premio; }), righeF = [];
    if (BB.length) {
      righeF.push(BB.length === 1 ? "✉️ " + BB[0].nome + " ha vinto e ha aperto la busta: " + fmtN(BB[0].premio) + " Speed Coins! 🪙" :
        "✉️ Pari merito, una busta a testa: " + BB.map(function (b) { return b.nome + " " + fmtN(b.premio); }).join(" · ") + " Speed Coins! 🪙");
      var es = INCASSI[vm.gameId];
      var prP = cb.telefono && BB.length > 1 && es === "ok" ? profiloAttivo() : null, suaB = prP ? BB.filter(function (b) { return stessoNome(prP.nome, b.nome); })[0] : null;
      if (suaB) righeF.push("Le " + fmtN(suaB.premio) + " Speed Coins di " + suaB.nome + " sono già nel suo salvadanaio: vanno solo a chi ha il profilo su questo telefono.");
      else if (es === "ok" && (cb.telefono || BB.some(function (b) { return b.id === cb.myId; }))) righeF.push("Sono già nel tuo salvadanaio!");
      else if (es === "noprofilo") righeF.push("Per incassare le Speed Coins serve un profilo.");
      else if (cb.telefono && !es) {
        var pr = profiloAttivo();
        righeF.push(pr && pr.nome ? "Le Speed Coins vanno solo a " + pr.nome + ", che ha il profilo su questo telefono." : "Per incassare le Speed Coins serve un profilo.");
      }
      if (vm.decimo) righeF.push("(Contro i Bot e sullo stesso telefono le buste valgono un decimo.)");
    }
    if (F && F.g) {
      var fl = vm.giocatori.filter(function (p) { return F.g[p.id]; }).sort(function (a, b) { return (F.g[b.id].tot || 0) - (F.g[a.id].tot || 0); });
      righeF.push("🏆 Finale: " + fl.map(function (p) { var g = F.g[p.id]; return p.nome + " +" + fmtN(g.tot || 0) + " (" + (g.risolte || 0) + " su 3)"; }).join(" · "));
    }
    if (righeF.length) s._contenuto.appendChild(t.el("div", { class: "ru-fin-box" + (BB.length ? " vinto" : "") }, righeF.map(function (x, i) { return t.el(i ? "small" : "b", { text: x }); })));
    var fac = cb.online && !cb.telefono && !cb.targa && t.faccine ? t.faccine() : null;   // online: le faccine mentre si guarda la classifica
    if (fac) s._contenuto.appendChild(t.el("div", { class: "ru-fac-fine" }, [ fac ]));
    // online: i tasti di fine uguali per tutti i giochi (Rivincita, Ci sto…); se il core non li mette, quelli di sempre
    if (cb.online && !cb.telefono && t.tastiFine && t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: function () { cb.onEsci(true); } })) cb._notaFine = null;
    else {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: cb.online ? "↻ Nuova partita (stessi amici)" : "↻ Gioca ancora", onclick: function () { (t.rigiocaRegole && t.rigiocaRegole()) || cb.onNuova(); } }));
      else s._contenuto.appendChild(cb._notaFine = t.el("p", { class: "modulo-nota", style: "text-align:center", text: cb.guarda ? "👀 Se l'host fa un'altra partita, entri anche tu nella saletta." : "Se l'host fa un'altra partita, torni da solo nella saletta." }));
      if (cb.targa) s._piede.style.paddingBottom = "calc(62px + env(safe-area-inset-bottom))";   // chi guarda soltanto: una sola uscita (il ✕ della targhetta) e il suo posto in basso
      else s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: function () { cb.onEsci(true); } }));
    }
    t.mostra(s);
  }
  // ⚙️ «Frasi: Del gioco / Anche le nostre»: con «Anche le nostre» si scrivono fino a 5 frasi della compagnia, con la categoria.
  // Restano su QUESTO telefono (mai nelle regole: quelle le vedono anche gli amici). Funziona anche col box fuori dalla pagina.
  function frasiNostreBox(box, dove, aiuti) {
    var el = aiuti.el;
    stile();
    if (dove.frasi !== "nostre") dove.frasi = "gioco";
    box.appendChild(el("div", { class: "etichetta", style: "margin-top:10px", text: "Frasi" }));
    var gf = el("div", { style: "display:flex;gap:8px" });
    var corpo = el("div", { class: "ru-nostre" });
    [["gioco", "📖 Del gioco"], ["nostre", "✍️ Anche le nostre"]].forEach(function (v) {
      var b = el("button", { class: "modo-chip" + (dove.frasi === v[0] ? " attiva" : ""), type: "button", style: "flex:1;justify-content:center;text-align:center", onclick: function () {
        dove.frasi = v[0];
        [].forEach.call(gf.children, function (c) { c.classList.toggle("attiva", c === b); });
        corpo.hidden = v[0] !== "nostre";
      } }, [ el("div", { class: "mt", text: v[1] }) ]);
      gf.appendChild(b);
    });
    box.appendChild(gf);
    corpo.hidden = dove.frasi !== "nostre";
    var lista = el("div", { class: "ru-n-lista" });
    var cat = el("input", { type: "text", class: "ru-n-in", maxlength: String(CAT_MAX), placeholder: "Categoria (es. Il motto di Paky)", autocomplete: "off" });
    var fr = el("input", { type: "text", class: "ru-n-in maiu", maxlength: "48", placeholder: "Frase (es. CHI DORME NON PIGLIA PESCI)", autocomplete: "off", autocapitalize: "characters" });
    var nota = el("div", { class: "ru-n-nota" });
    var agg = el("button", { class: "btn btn-primario", type: "button", style: "width:100%;margin:0", text: "➕ Aggiungi la frase", onclick: function () {
      var l = leggiNostre(), c = controllaFrase(cat.value, fr.value);
      if (!c.ok) return avviso("⚠️ " + c.err, true);
      if (l.some(function (x) { return x.f === c.f; })) return avviso("⚠️ Questa frase c'è già", true);
      if (l.length >= NOSTRE_MAX) return avviso("⚠️ Al massimo " + NOSTRE_MAX + " frasi: togline una con ✕", true);
      l.push({ c: c.c, f: c.f }); salvaNostre(l);
      cat.value = ""; fr.value = "";
      rifai(); avviso(l.length >= NOSTRE_MAX ? "✅ Aggiunta! Sono " + NOSTRE_MAX + ", il massimo: per cambiarne una, toglila con ✕." : "✅ Aggiunta! Esce in una manche su due (mai due di fila).", false);
    } });
    function avviso(tx, err) { nota.textContent = tx; nota.classList.toggle("err", !!err); }
    function coperta2(f) { return f.replace(/[A-ZÀÈÉÌÒÙ]/g, "•"); }
    function rifai() {
      var l = leggiNostre();
      svuota(lista);
      if (!l.length) lista.appendChild(el("div", { class: "ru-n-vuota", text: "Nessuna frase ancora: scrivi la prima qui sotto." }));
      l.forEach(function (x, k) {
        var testo = el("span", { class: "f", text: coperta2(x.f) }), vista = false;
        lista.appendChild(el("div", { class: "ru-n-riga" }, [
          el("div", { class: "ru-n-tx" }, [ el("b", { text: x.c }), testo ]),
          // la frase resta coperta (sullo stesso telefono la vedrebbero tutti): 👁 per controllarla
          el("button", { class: "ru-n-tasto", type: "button", text: "👁", "aria-label": "Mostra la frase", onclick: function () { vista = !vista; testo.textContent = vista ? x.f : coperta2(x.f); } }),
          el("button", { class: "ru-n-tasto", type: "button", text: "✕", "aria-label": "Togli la frase", onclick: function () {
            var m = leggiNostre().filter(function (y) { return y.f !== x.f; }); salvaNostre(m); rifai(); avviso("Tolta.", false);
          } }) ]));
      });
      conta.textContent = l.length + " di " + NOSTRE_MAX;
      agg.disabled = l.length >= NOSTRE_MAX;
    }
    var conta = el("span", { class: "ru-n-conta" });
    corpo.appendChild(el("div", { class: "ru-n-tit" }, [ el("span", { text: "✍️ Le frasi della compagnia" }), conta ]));
    corpo.appendChild(lista);
    corpo.appendChild(cat); corpo.appendChild(fr); corpo.appendChild(agg); corpo.appendChild(nota);
    corpo.appendChild(el("p", { class: "modulo-nota", style: "margin:4px 0 0", text: "Restano su questo telefono. Escono al massimo una manche su due, con «✍️» accanto alla categoria. Online anche chi guarda può mandarne una dal suo telefono." }));
    rifai();
    box.appendChild(corpo);
  }
  function errore(t, testo) {
    var s = t.schermata({ chiara: true, icona: "⚠️", titolo: "Ops" });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }
  function senzaRete(t) {
    var s = t.schermata({ chiara: true, icona: "🔗", titolo: "Serve il sito pubblicato", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "La Ruota online funziona quando l'app è aperta dal sito pubblicato. Intanto puoi giocare contro i Bot o sullo stesso telefono." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }
  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      // il tabellone: in alto, fisso sopra lo studio (sotto ai tasti ‹ e 🎵 dello studio)
      ".ru-sopra{position:absolute;left:8px;right:8px;top:calc(48px + env(safe-area-inset-top));z-index:21;display:flex;flex-direction:column;gap:4px;pointer-events:none;transition:opacity .5s}",
      ".ru-sopra.via{opacity:0}",
      ".ru-cat{text-align:center;font-weight:900;font-size:.82rem;letter-spacing:.05em;color:var(--o-oro-testo);text-shadow:0 0 6px rgba(13,16,32,.95),0 2px 4px rgba(0,0,0,.9);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".ru-tab{position:relative;display:grid;grid-template-columns:repeat(12,1fr);gap:3px;padding:5px;border-radius:12px;background:#0b5e3c;box-shadow:inset 0 0 0 3px #12804f,0 6px 18px rgba(0,0,0,.55)}",
      // i round speciali colorano la cornice del tabellone (una luce che pulsa: solo trasparenza)
      ".ru-tab:after{content:'';position:absolute;inset:-4px;border-radius:15px;pointer-events:none;opacity:0;transition:opacity .4s}",
      ".ru-sopra.express .ru-tab:after{box-shadow:0 0 0 3px #ff3b5c,0 0 22px 4px rgba(255,59,92,.75);animation:ruPulsa .95s ease-in-out infinite alternate}",
      ".ru-sopra.veloce .ru-tab:after{box-shadow:0 0 0 3px #ffd43b,0 0 20px 3px rgba(255,212,59,.6);animation:ruPulsa .46s ease-in-out infinite alternate}",
      ".ru-sopra.finale .ru-tab:after{opacity:1;box-shadow:0 0 0 3px #ffe066,0 0 26px 6px rgba(255,200,40,.55)}",
      ".ru-sopra.lampo .ru-tab:after{opacity:1;box-shadow:0 0 0 3px #4dabf7,0 0 18px 3px rgba(77,171,247,.55)}",
      "@keyframes ruPulsa{from{opacity:.35}to{opacity:1}}",
      ".ru-tab.no{animation:ruNo .45s ease-in-out}",
      "@keyframes ruNo{0%,100%{transform:none}20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}",
      ".ru-cella{aspect-ratio:1/1.08;border-radius:4px;background:#fff;color:#14113a;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:clamp(.78rem,4.4vw,1.2rem);line-height:1}",
      ".ru-cella.vuota{background:#118a54;box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)}",
      ".ru-cella.coperta{background:#f8f9fa}",
      ".ru-cella.scritta{background:#d0ebff;color:#1864ab}",
      // la casella della lettera trovata: prima si accende di blu (vuota), poi compare la lettera; una dopo l'altra (animation-delay)
      ".ru-cella.nuova{animation:ruNuova .9s ease-out backwards}",
      "@keyframes ruNuova{0%{background:#4dabf7;color:transparent;transform:scale(1.15)}30%{color:transparent}45%{color:#14113a}100%{background:#fff;transform:none}}",
      // mentre risolvi: le caselle coperte si toccano, quella col cursore pulsa piano
      ".ru-sopra.scrivi .ru-tab{pointer-events:auto}.ru-sopra.scrivi .ru-cella.coperta,.ru-sopra.scrivi .ru-cella.scritta{cursor:pointer}",
      ".ru-cella.cursore{position:relative;box-shadow:inset 0 0 0 2px #fab005}",
      ".ru-cella.cursore:after{content:'';position:absolute;inset:0;border-radius:4px;background:#ffe066;animation:ruCursore 1.1s ease-in-out infinite alternate}",
      "@keyframes ruCursore{from{opacity:.15}to{opacity:.45}}",
      // l'orologio grande (5 secondi del round veloce, 10 della finale)
      ".ru-orol{position:absolute;right:2px;top:100%;margin-top:6px;width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#3b2f8f,#14113a);box-shadow:0 0 0 3px #ffd43b,0 6px 14px rgba(0,0,0,.6);color:#fff;font-size:1.6rem;font-weight:900;opacity:0;transform:scale(.6);transition:opacity .25s,transform .25s;font-variant-numeric:tabular-nums}",
      ".ru-orol.on{opacity:1;transform:none}.ru-orol.urgente{box-shadow:0 0 0 3px #ff4d6d,0 0 18px rgba(255,77,109,.8)}",
      ".ru-orol.on.tic b{animation:ruTic .35s ease-out}",
      ".ru-flat .ru-orol{right:-4px;margin-top:0;width:42px;height:42px;font-size:1.25rem;z-index:3}",
      "@keyframes ruTic{from{transform:scale(1.45)}to{transform:none}}",
      // la luce dorata sulla ruota (spicchio da 2.000, Express, round veloce)
      ".ru-oro{position:absolute;inset:-8%;border-radius:50%;background:radial-gradient(circle,rgba(255,224,102,0) 45%,rgba(255,212,59,.85) 62%,rgba(255,212,59,0) 74%);opacity:0;pointer-events:none}",
      ".ru-oro.on{animation:ruOro 1.8s ease-out}",
      ".ru-luce{opacity:0;pointer-events:none;transition:opacity .4s}.ru-luce.on{animation:ruLuce 2.4s ease-out forwards}",
      "@keyframes ruLuce{0%{opacity:0}12%{opacity:1}30%{opacity:.4}48%{opacity:1}68%{opacity:.5}100%{opacity:.9}}",
      "@keyframes ruOro{0%,100%{opacity:0}15%,45%{opacity:1}30%{opacity:.5}}",
      // il Jolly sul leggio
      ".st-leggio .ru-jolly{position:absolute;z-index:6;right:-4%;top:2%;padding:.15em .4em;border-radius:.6em;background:#7048e8;color:#fff;font-weight:900;font-size:1.5em;line-height:1.2;box-shadow:0 .1em .3em rgba(0,0,0,.5);opacity:0;transform:scale(.3);transition:opacity .3s,transform .35s cubic-bezier(.3,1.6,.5,1);pointer-events:none}",
      ".st-leggio .ru-jolly.on{opacity:1;transform:none}",
      // la barretta del tempo
      ".ru-tempo{height:5px;border-radius:3px;background:rgba(255,255,255,.15);overflow:hidden;opacity:0;transition:opacity .3s}.ru-tempo.on{opacity:1}",
      ".ru-tempo i{display:block;height:100%;background:#69db7c;transform-origin:left center}",
      "@keyframes ruTempo{0%{transform:scaleX(1);background:#69db7c}60%{background:#ffd43b}100%{transform:scaleX(0);background:#ff6b6b}}",
      ".ru-msg{align-self:center;max-width:100%;text-align:center;font-weight:800;font-size:.8rem;line-height:1.2;padding:3px 10px;border-radius:99px;background:rgba(7,4,26,.75);color:#fff}",
      ".ru-msg:empty{display:none}",
      ".ru-sbagli{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:3px 5px;min-height:20px;font-weight:900;line-height:1}.ru-sbagli[hidden]{display:none}",
      ".ru-sbagli .t{font-size:.75rem;font-weight:800;color:var(--o-tenue,#a6acc8);margin-right:2px}",
      ".ru-sbagli s{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 3px;border-radius:5px;background:rgba(255,59,92,.16);box-shadow:inset 0 0 0 1px rgba(255,90,110,.6);color:#ff6b81;font-size:.9rem;text-decoration:line-through;text-decoration-thickness:2px}",
      ".ru-punti{display:flex;justify-content:center;flex-wrap:wrap;gap:4px 6px}",
      ".ru-chip{display:inline-flex;align-items:center;gap:4px;max-width:46%;padding:1px 8px 1px 6px;border-radius:99px;background:rgba(7,4,26,.72);color:#dfe2f5;font-size:.72rem;font-weight:700;line-height:1.5;border:1px solid transparent;transition:border-color .25s,background .25s}",
      ".ru-chip i{flex:none;width:7px;height:7px;border-radius:50%}",
      ".ru-chip .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}",
      ".ru-chip b{flex:none;color:#fff;font-weight:900;font-variant-numeric:tabular-nums}",
      ".ru-chip small{flex:none;font-size:.6rem;font-weight:700;color:#aeb3d6;font-variant-numeric:tabular-nums}.ru-chip small:empty{display:none}",
      ".ru-chip.incassa{border-color:var(--o-oro);background:rgba(70,48,10,.85)}.ru-chip.incassa b{color:var(--o-oro)}",
      ".ru-chip.on{border-color:var(--o-oro);background:rgba(40,24,70,.9)}",
      ".st-leggio .ru-lock{position:absolute;z-index:6;left:-4%;top:2%;padding:.1em .3em;border-radius:.6em;background:#1b1f3a;font-size:1.5em;line-height:1.2;box-shadow:0 0 0 .08em #ffc247,0 .1em .3em rgba(0,0,0,.5);opacity:0;transform:scale(.3);transition:opacity .3s,transform .35s cubic-bezier(.3,1.6,.5,1);pointer-events:none}",
      ".st-leggio .ru-lock.on{opacity:1;transform:scale(1)}",
      ".st-leggio .ru-lock.scatta{animation:ruScatta .5s ease-out}",
      "@keyframes ruScatta{0%{transform:scale(1.6)}100%{transform:scale(1)}}",
      ".ru-btn.segreta{background:#1b1f3a;color:#ffd77a;box-shadow:inset 0 0 0 2px #ffc247}",
      // 🎡 giro 3: la ruota sul pavimento davanti ai concorrenti (ellisse in prospettiva); quando tocca girare si «alza» (vista dall'alto)
      ".ru-ruota{pointer-events:none;z-index:2}",
      ".ru-piatto,.ru-ombra{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:50%;transform-origin:50% 100%}",
      ".ru-piatto{transform:scaleY(var(--k,.3))}",
      ".ru-ombra{background:radial-gradient(closest-side,#6a4506 0%,#3a2404 86%,rgba(0,0,0,0) 100%);transform:translateY(var(--sp,10px)) scaleY(var(--k,.3));box-shadow:0 0 50px 16px rgba(0,0,0,.55)}",
      ".ru-ruota canvas,.ru-piatto-alto canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}",
      ".ru-disco{border-radius:50%;will-change:transform}",
      ".ru-ruota.gira .ru-lamp.a,.ru-alto.gira .ru-lamp.a{animation:ruLampA .3s steps(1) infinite}.ru-ruota.gira .ru-lamp.b,.ru-alto.gira .ru-lamp.b{animation:ruLampB .3s steps(1) infinite}",
      "@keyframes ruLampA{0%{opacity:1}50%{opacity:.12}}@keyframes ruLampB{0%{opacity:.12}50%{opacity:1}}",
      ".ru-centro{position:absolute;left:50%;top:50%;width:16%;height:16%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff2c2,#e8a91e 62%,#9a6200);box-shadow:0 0 0 5px #3a2200,0 0 0 9px #ffd76a,0 4px 12px rgba(0,0,0,.6)}",
      ".ru-piatto .ru-centro{box-shadow:0 0 0 3px #3a2200,0 0 0 5px #ffd76a}",
      ".ru-lancetta{position:absolute;left:50%;top:-4.6%;width:10%;height:15.3%;margin-left:-5%;transform-origin:50% 20.6%;z-index:3;filter:drop-shadow(0 3px 3px rgba(0,0,0,.5))}.ru-lancetta svg{display:block;width:100%;height:100%}",
      ".ru-invito{position:absolute;inset:-1.5%;border-radius:50%;box-shadow:0 0 0 6px rgba(255,255,255,.85),0 0 30px 8px rgba(255,214,110,.75);opacity:0;pointer-events:none}",
      ".ru-alto.tocca .ru-invito{animation:ruInvito 1.1s ease-in-out infinite alternate}",
      "@keyframes ruInvito{from{opacity:.1}to{opacity:.85}}",
      // la ruota vista dall'alto: sopra lo studio (che si scurisce), sotto il tabellone e la tastiera
      ".ru-alto{position:absolute;inset:0;z-index:18;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .45s,visibility 0s .45s}",
      ".ru-alto.on{opacity:1;visibility:visible;transition:opacity .45s}",
      ".ru-buio{position:absolute;inset:0;pointer-events:none}",
      ".ru-piatto-alto{position:absolute;border-radius:50%;box-shadow:0 12px 34px rgba(0,0,0,.65);transform:scale(.84);transform-origin:50% 0;transition:transform .55s cubic-bezier(.3,1.25,.5,1);will-change:transform}",
      ".ru-alto.on .ru-piatto-alto{transform:scale(1)}",
      ".ru-alto.on.vicino .ru-piatto-alto{transform:scale(1.42);transition:transform 1.1s cubic-bezier(.4,0,.2,1)}",
      ".ru-alto.tocca .ru-piatto-alto{pointer-events:auto;cursor:grab;touch-action:none}",
      ".ru-mano{position:absolute;left:0;top:0;pointer-events:none;opacity:0;z-index:4;will-change:transform,opacity}.ru-mano svg{display:block;width:100%;height:100%;filter:drop-shadow(0 4px 4px rgba(0,0,0,.5))}",
      // al posto del maxischermo: il riquadro nella scena (buste, finale) e la striscia dei giochi veloci sotto il tabellone
      ".ru-quadro-box{position:absolute;left:0;top:0;z-index:19;transform-origin:0 0;opacity:0;pointer-events:none;transition:opacity .35s;border-radius:24px;background:radial-gradient(120% 60% at 50% 0%,rgba(255,79,134,.18),rgba(13,16,32,.96) 62%);box-shadow:0 0 0 4px #0a0c18,0 0 0 7px rgba(255,194,71,.6),0 18px 40px rgba(0,0,0,.6)}",
      ".ru-quadro-box.on{opacity:1}.ru-quadro-in{position:absolute;inset:0}",
      ".ru-striscia{display:flex;justify-content:center}.ru-striscia[hidden]{display:none}",
      ".ru-striscia .ru-quadro{position:static;transform:none;aspect-ratio:auto;flex-direction:row;gap:7px;padding:2px 12px;border-radius:99px;background:rgba(7,4,26,.84);box-shadow:inset 0 0 0 1.5px rgba(77,171,247,.75);max-width:100%;min-width:0}",
      ".ru-striscia .ru-campana{font-size:19px}.ru-striscia .ru-sch-tit{font-size:15px;text-shadow:0 2px 0 #a85c00;white-space:nowrap}",
      ".ru-striscia .ru-sch-sub{font-size:11.5px;min-height:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}",
      // la sigla: il tabellone scrive il nome del gioco; il resto arriva dopo
      ".ru-sopra.sigla .ru-cat,.ru-sopra.sigla .ru-msg,.ru-sopra.sigla .ru-punti,.ru-sopra.sigla .ru-orol,.ru-sopra.sigla .ru-striscia,.ru-sopra.sigla .ru-sbagli{visibility:hidden}",
      // i quadri del maxischermo (la campanella della frase lampo, le buste della finale): nel quadrato al centro, come la ruota
      ".ru-quadro{position:absolute;left:4%;right:4%;top:50%;aspect-ratio:1;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;color:#fff}",
      ".ru-campana{font-size:110px;line-height:1;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5));transform-origin:50% 12%}",
      ".ru-campana.suona{animation:ruCampana .9s ease-in-out}",
      "@keyframes ruCampana{0%,100%{transform:none}15%{transform:rotate(18deg)}30%{transform:rotate(-15deg)}45%{transform:rotate(11deg)}60%{transform:rotate(-7deg)}75%{transform:rotate(3deg)}}",
      ".ru-sch-tit{font-size:50px;font-weight:900;letter-spacing:.04em;color:#ffd43b;text-shadow:0 4px 0 #a85c00,0 0 22px rgba(255,160,40,.55);line-height:1}",
      ".ru-sch-tit.piccolo{font-size:38px}",
      ".ru-sch-sub{font-size:20px;font-weight:800;color:#e7ecff;max-width:94%;line-height:1.25;min-height:1.25em}",
      ".ru-buste{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;width:96%}",
      ".ru-busta{position:relative;width:29%;aspect-ratio:1.45;border-radius:10px;background:linear-gradient(160deg,#fff4d6,#f2d48a);box-shadow:0 6px 14px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;color:#7a4b00;transition:transform .35s,opacity .35s}",
      ".ru-busta:before{content:'';position:absolute;left:0;right:0;top:0;height:55%;background:linear-gradient(to bottom right,transparent 49%,rgba(122,75,0,.25) 50%) left/50% 100% no-repeat,linear-gradient(to bottom left,transparent 49%,rgba(122,75,0,.25) 50%) right/50% 100% no-repeat}",
      ".ru-busta .n{position:relative;font-size:30px;font-weight:900;transition:transform .35s,opacity .35s}.ru-busta.aperta .n{transform:translateY(-38%) scale(.7);opacity:.55}",
      ".ru-busta .v{position:absolute;left:0;right:0;bottom:6px;font-size:15px;font-weight:900;color:#2b8a3e;opacity:0;transition:opacity .4s}",
      ".ru-busta.via{display:none}.ru-busta.spenta{opacity:.38;transform:scale(.9)}",
      ".ru-busta.scelta{transform:translateY(-8px) scale(1.12);box-shadow:0 0 0 4px #ffd43b,0 0 26px rgba(255,212,59,.85)}",
      ".ru-busta.aperta .v{opacity:1}.ru-busta.aperta.spenta{opacity:.7}",
      ".ru-busta.aperta.scelta .v{font-size:20px}",
      ".ru-busta.aperta.vince{box-shadow:0 0 0 4px #51cf66,0 0 30px rgba(81,207,102,.9)}",
      // 🏆 la finale per tutti sul maxischermo: una riga per concorrente (nome, com'è andata, punti della finale)
      ".ru-fin-sch{box-sizing:border-box}",   // (chi ha finito o guarda vede il maxischermo da vicino: con la telecamera su tutti, metà stava dietro il tabellone)
      ".ru-fin-lista{display:flex;flex-direction:column;gap:10px;width:92%}",
      ".ru-fin-riga{display:flex;align-items:center;gap:10px;padding:8px 14px;border-radius:14px;background:rgba(255,255,255,.08);font-size:24px;font-weight:800;color:#e7ecff;transition:background .3s}",
      ".ru-fin-riga .n{flex:1 1 auto;min-width:3.2em;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".ru-fin-riga b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ru-fin-riga i:empty{display:none}",
      ".ru-fin-riga b{flex:none;font-weight:900}.ru-fin-riga i{flex:none;min-width:3.6em;text-align:right;font-style:normal;font-weight:900;color:#ffd43b;font-variant-numeric:tabular-nums}",
      ".ru-fin-riga.ok{background:rgba(81,207,102,.22);box-shadow:inset 0 0 0 2px rgba(81,207,102,.7)}.ru-fin-riga.via{opacity:.4}",
      // i tasti, nella barra dello studio
      ".ru-studio .st-barra{gap:6px;padding:10px 8px calc(10px + env(safe-area-inset-bottom))}",
      ".ru-azioni{display:flex;flex-direction:column;gap:6px;color:#fff}",
      ".ru-targa .st-barra{padding-bottom:calc(64px + env(safe-area-inset-bottom))}",
      ".ru-stato{text-align:center;font-weight:800;font-size:.92rem;padding:4px 0}.ru-stato.piccolo{padding:0;font-size:.85rem}.ru-stato.rosso{color:#ffa8b8}",
      ".ru-stato.no{animation:ruNo .45s ease-in-out}",
      ".ru-riga{display:flex;gap:6px}.ru-riga>:not(.ru-btn){flex:0 0 auto;align-self:center;margin:0}",
      ".ru-btn{flex:1;min-height:48px;border:0;border-radius:14px;font:inherit;font-weight:900;font-size:.88rem;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}",
      ".ru-btn:disabled{opacity:.35}",
      ".ru-btn.gira{background:var(--o-tasto);color:var(--o-tasto-testo)}.ru-btn.vocale{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta-piena);box-shadow:inset 0 0 0 1.5px var(--n-sfida)}.ru-btn.risolvi{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta-piena);box-shadow:inset 0 0 0 1.5px var(--o-verde)}.ru-btn.annulla{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta-piena);box-shadow:inset 0 0 0 1px var(--o-filo)}",
      ".ru-btn.express{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta-piena);box-shadow:inset 0 0 0 1.5px #d6338f}",
      ".ru-btn.busta{background:linear-gradient(160deg,#fff4d6,#f2d48a);color:#7a4b00;min-height:52px;font-size:.95rem;padding:0}",
      ".ru-btn.prenoto{background:var(--o-tasto);min-height:56px;font-size:1.05rem;color:var(--o-tasto-testo);letter-spacing:.02em}",
      ".ru-prenoti .ru-btn.prenoto{white-space:normal;line-height:1.1;padding-left:8px;padding-right:8px;letter-spacing:0;overflow-wrap:anywhere}",   // (23 dic 2026: «Mela Curioso…»: il nome va a capo, mai coi puntini)
      ".ru-btn.prenoto.grande{min-height:72px;font-size:1.45rem;color:#fff;border-radius:999px;background:var(--o-tasto);box-shadow:0 6px 0 #7a0f33,0 0 0 2px rgba(255,255,255,.28) inset}",
      ".ru-btn.prenoto.grande:active{transform:translateY(4px);box-shadow:0 2px 0 #7a0f33,0 0 0 2px rgba(255,255,255,.28) inset}",
      ".ru-prenoti{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ru-prenoti .ru-btn{min-height:64px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 6px}",
      ".ru-prenoti.quattro .ru-btn{min-height:54px}",
      ".ru-lettere{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}.ru-lettere.vocali{grid-template-columns:repeat(5,1fr)}",
      ".ru-btn.lettera{min-height:38px;background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta-piena);box-shadow:inset 0 0 0 1px var(--o-filo-oro);color:var(--o-testo);font-size:1.02rem}.ru-btn.lettera:disabled{opacity:.25}",
      ".ru-btn.lettera.voc{box-shadow:inset 0 0 0 1.5px var(--n-sfida)}",
      ".ru-btn.lettera.scelta{background:var(--o-tasto);color:var(--o-tasto-testo);box-shadow:0 0 0 2px #fff inset}",
      ".ru-qwerty{display:flex;flex-direction:column;gap:4px}.ru-qwerty[hidden]{display:none}",
      ".ru-qr{display:flex;gap:3px;justify-content:center}",
      ".ru-qr .ru-btn.lettera{flex:0 0 calc((100% - 27px) / 10);min-width:0;min-height:36px;padding:0;border-radius:8px;font-size:.98rem;transition:background .15s,transform .15s,opacity .15s}",
      ".ru-qr .ru-btn.canc{flex-basis:calc((100% - 27px) / 10 * 1.5)}.ru-qr .ru-btn.canc.nasc{visibility:hidden}",
      ".ru-qwerty .ru-btn.lettera:disabled{opacity:.6}.ru-qwerty.attiva .ru-btn.lettera:disabled{opacity:.3}",
      ".ru-qwerty .ru-btn.lettera.voc{color:#9fe7ff}",
      ".ru-qwerty .ru-btn.lettera.si{background:rgba(255,194,71,.2);color:#ffd27a;box-shadow:inset 0 0 0 1px rgba(255,194,71,.55)}",
      ".ru-qwerty .ru-btn.lettera.no{text-decoration:line-through;text-decoration-thickness:2px;opacity:.25}",
      ".ru-qwerty .ru-btn.lettera.sel{background:var(--sel,#ffc247);color:#0d1020;opacity:1;box-shadow:inset 0 0 0 2px #fff,0 0 12px var(--sel,#ffc247);transform:translateY(-3px)}",
      ".ru-cella.scritta.vivo{background:#ffe7a3;color:#a14b00}",
      "@media (max-height:700px){.ru-qr .ru-btn.lettera{min-height:32px}.ru-azioni .ru-btn{min-height:40px}}",
      "@media (min-height:820px){.ru-qr .ru-btn.lettera{min-height:42px}}",
      ".ru-btn.canc{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta-piena);box-shadow:inset 0 0 0 1.5px var(--o-rosso);color:var(--o-rosso-testo)}",
      ".ru-bot-riga{display:flex;align-items:center;gap:8px;justify-content:center;font-weight:800}",
      // la classifica: com'è andata la finale e le faccine
      ".ru-fin-box{display:flex;flex-direction:column;gap:3px;margin-top:10px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.07);text-align:center;line-height:1.3}",
      ".ru-fin-box.vinto{background:rgba(255,212,59,.14);box-shadow:inset 0 0 0 1.5px rgba(255,212,59,.45)}",
      ".ru-fin-box small{opacity:.8}",
      ".ru-fac-fine{display:flex;justify-content:center;margin-top:10px}",
      // 🌙 Notte vivace: la classifica finale è una schermata dell'app (lo studio con la ruota resta com'è).
      // Il riquadro «com'è andata la finale» è vetro scuro; se la finale è vinta ha il filo d'oro come il primo della classifica
      // (la sfumatura gialla sul blu notte veniva marrone)
      ".oro .ru-fin-box{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta);color:var(--o-testo);box-shadow:inset 0 0 0 1px var(--o-filo),inset 0 1px 0 rgba(255,255,255,.06),0 10px 24px -14px rgba(0,0,0,.8)}",
      ".oro .ru-fin-box.vinto{background:radial-gradient(120% 160% at 0% 0%,color-mix(in srgb,var(--n-monete) 13%,transparent),color-mix(in srgb,var(--n-monete) 0%,transparent) 58%),linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta);box-shadow:inset 0 0 0 1.5px var(--n-monete),inset 0 1px 0 rgba(255,255,255,.08),0 12px 26px -12px color-mix(in srgb,var(--n-monete) 50%,transparent)}",
      ".oro .ru-fin-box small{color:var(--o-tenue);opacity:1}",
      // ❓ il Mistero: la scritta grande in mezzo allo studio (solo trasformazioni e trasparenza)
      ".ru-mist{position:absolute;left:50%;top:58%;z-index:22;width:86%;max-width:360px;padding:14px 12px 16px;border-radius:22px;text-align:center;color:#fff;pointer-events:none;background:radial-gradient(circle at 50% 30%,#3b3f9e,#1b1f5e);box-shadow:0 0 0 3px #ffd43b,0 10px 30px rgba(0,0,0,.6);opacity:0;transform:translate(-50%,-50%) scale(.4);transition:opacity .3s,transform .35s cubic-bezier(.3,1.5,.5,1)}",
      ".ru-mist.on{opacity:1;transform:translate(-50%,-50%) scale(1)}",
      ".ru-mist .ico{font-size:64px;line-height:1.05}.ru-mist .tx{font-size:38px;font-weight:900;letter-spacing:.03em;line-height:1.1;color:#ffd43b;text-shadow:0 3px 0 #a85c00}",
      ".ru-mist .sub{font-size:15px;font-weight:800;margin-top:4px;opacity:.92}",
      ".ru-mist.apre .ico{animation:ruMistero .55s ease-in-out infinite alternate}",
      "@keyframes ruMistero{from{transform:scale(.88) rotate(-8deg)}to{transform:scale(1.12) rotate(8deg)}}",
      ".ru-mist.vinto{background:radial-gradient(circle at 50% 30%,#2f9e44,#0b5e3c);box-shadow:0 0 0 3px #ffe066,0 0 40px 8px rgba(255,212,59,.6)}",
      ".ru-mist.banca{background:radial-gradient(circle at 50% 30%,#495057,#111);box-shadow:0 0 0 3px #ff6b6b,0 10px 30px rgba(0,0,0,.7)}.ru-mist.banca .tx{color:#ff8787;text-shadow:0 3px 0 #5c0b0b;font-size:34px}",
      ".ru-mist.rivela{animation:ruRivela .5s cubic-bezier(.3,1.6,.5,1)}",
      "@keyframes ruRivela{from{transform:translate(-50%,-50%) scale(.6)}to{transform:translate(-50%,-50%) scale(1)}}",
      ".ru-btn.mistero{background:linear-gradient(135deg,#3b3f9e,#1b1f5e);box-shadow:0 0 0 2px #ffd43b inset;color:#ffd43b}",
      // «⏩ Avanti» sul riepilogo (il mio tocco resta «✅ Avanti») e il conto
      ".ru-btn.avanti{background:var(--o-tasto);color:var(--o-tasto-testo)}.ru-scelta{display:flex;flex-direction:column;gap:6px}",
      ".ru-conto{text-align:center;font-size:.8rem;font-weight:800;opacity:.85;min-height:1.2em}",
      // ✍️ chi guarda: scrivere una frase
      ".ru-scrivi-riga{display:flex;align-items:center;gap:8px;margin-top:2px}.ru-scrivi-riga[hidden]{display:none}",
      ".ru-scrivi-nota{flex:1;font-size:.76rem;font-weight:700;line-height:1.2;color:#e7ecff;opacity:.9}",
      ".ru-btn.scrivi{flex:0 0 auto;min-height:40px;padding:0 12px;background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta-piena);box-shadow:inset 0 0 0 1.5px var(--n-sfida);font-size:.82rem}.ru-btn.scrivi[hidden]{display:none}",
      ".ru-form{position:absolute;left:8px;right:8px;top:calc(48px + env(safe-area-inset-top));z-index:30;display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:16px;background:var(--o-carta-piena);box-shadow:0 0 0 2px var(--o-oro),0 12px 30px rgba(0,0,0,.7);color:#fff;opacity:0;transform:translateY(-12px);pointer-events:none;transition:opacity .25s,transform .25s}",
      ".ru-form.on{opacity:1;transform:none;pointer-events:auto}",
      ".ru-f-in{width:100%;box-sizing:border-box;min-height:44px;padding:0 12px;border-radius:12px;border:0;font:inherit;font-size:16px;font-weight:700;color:#14113a;background:#fff}",
      ".ru-f-in.maiu{text-transform:uppercase}",
      ".ru-f-nota{font-size:.78rem;font-weight:700;line-height:1.25;opacity:.85}.ru-f-nota.err{color:#ffc9c9;opacity:1}.ru-f-nota.no{animation:ruNo .45s ease-in-out}",
      // ⚙️ le frasi della compagnia
      ".ru-nostre{display:flex;flex-direction:column;gap:8px;margin-top:8px;padding:10px;border-radius:14px;background:rgba(127,127,127,.12)}.ru-nostre[hidden]{display:none}",
      ".ru-n-tit{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:.9rem}.ru-n-conta{font-size:.8rem;opacity:.7}",
      ".ru-n-lista{display:flex;flex-direction:column;gap:6px}.ru-n-vuota{font-size:.82rem;opacity:.7}",
      ".ru-n-riga{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:10px;background:rgba(127,127,127,.14)}",
      ".ru-n-tx{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2}.ru-n-tx b{font-size:.82rem}.ru-n-tx .f{font-size:.78rem;font-weight:800;letter-spacing:.04em;overflow-wrap:anywhere}",
      ".ru-n-tasto{flex:0 0 auto;width:38px;height:38px;border:0;border-radius:10px;background:rgba(127,127,127,.25);font-size:1rem;cursor:pointer;color:inherit}",
      ".ru-n-in{width:100%;box-sizing:border-box;min-height:44px;padding:0 12px;border-radius:12px;border:1px solid rgba(127,127,127,.4);font:inherit;font-size:16px;font-weight:700;background:#fff;color:#14113a}",
      ".ru-n-in.maiu{text-transform:uppercase}",
      ".ru-n-nota{font-size:.82rem;font-weight:700;min-height:1.2em}.ru-n-nota.err{color:#e03131}",
      // 📺 SENZA STUDIO (11 nov 2026): tabellone in alto (subito sotto il tasto per uscire), sotto la ruota o la tastiera, in fondo i tasti
      ".ru-flat .st-esci{left:6px;top:calc(4px + env(safe-area-inset-top));width:30px;height:30px;font-size:1.05rem;background:var(--o-carta-piena);box-shadow:inset 0 0 0 1px var(--o-filo)}",
      ".ru-flat .ru-sopra{top:calc(4px + env(safe-area-inset-top));left:6px;right:6px}",
      ".ru-flat .ru-cat{min-height:30px;line-height:30px;padding:0 36px;font-size:.86rem}",
      ".ru-flat .ru-buio{display:none}",
      ".ru-flat .ru-alto{transition:opacity .3s,visibility 0s .3s}.ru-flat .ru-alto.on{transition:opacity .3s}.ru-flat .ru-alto.on.nascosta{opacity:0}",
      ".ru-flat .ru-piatto-alto{transform-origin:0 0;transform:translate(var(--tx,0),var(--ty,0)) scale(var(--s,1));transition:transform .45s cubic-bezier(.3,1.1,.5,1)}",
      ".ru-flat .ru-alto.on .ru-piatto-alto{transform:translate(var(--tx,0),var(--ty,0)) scale(var(--s,1))}",
      ".ru-flat .ru-alto.on.vicino .ru-piatto-alto{transform:translate(var(--txv,0),var(--tyv,0)) scale(var(--sv,1));transition:transform .55s cubic-bezier(.3,0,.2,1)}",
      ".ru-flat .st-terzo{bottom:auto;top:calc(var(--ru-mezzo,40%) + 8px)}",
      ".ru-flat.ru-m-ruota .st-terzo{top:auto;bottom:calc(var(--ru-basso,30%) + 8px)}",
      // (23 nov 2026) quando si scrive con la tastiera il riquadro della finale non si vede in trasparenza sotto i tasti
      ".ru-flat.ru-m-lettere .ru-quadro-box{visibility:hidden;opacity:0}",
      // i punteggi: la faccina piccola al posto del pallino, il Jolly accanto, il «+800» che salta fuori
      ".ru-flat .ru-punti{flex-wrap:nowrap;gap:5px}",
      ".ru-flat .ru-chip{position:relative;flex:1 1 0;min-width:0;max-width:none;height:38px;display:flex;flex-wrap:wrap;align-content:center;column-gap:4px;row-gap:0;padding:0 6px 0 33px;border-radius:12px;",
        "font-size:.78rem;line-height:1.15;background:var(--o-carta-piena);box-shadow:inset 0 0 0 1px var(--o-filo)}",
      ".ru-flat .ru-chip canvas.fac{position:absolute;left:4px;top:50%;margin-top:-13px;width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.08)}",
      ".ru-flat .ru-chip .n{flex:0 0 100%;font-size:.7rem;font-weight:700;color:var(--o-tenue)}",
      ".ru-flat .ru-chip b{font-size:.95rem}.ru-flat .ru-chip small{align-self:center;font-size:.6rem}",
      ".ru-flat .ru-chip.on{border-color:var(--o-oro);box-shadow:inset 0 0 0 1.5px var(--o-oro),0 0 12px -2px rgba(255,194,71,.6);background:rgba(40,30,70,.95)}.ru-flat .ru-chip.on .n{color:var(--o-testo)}",
      ".ru-flat .ru-chip .ru-jolly{position:absolute;right:-3px;top:-6px;font-size:.7rem;line-height:1;padding:2px 4px;border-radius:6px;background:#7048e8;color:#fff;display:none}.ru-flat .ru-chip .ru-jolly.on{display:inline-block}",
      ".ru-delta{position:absolute;left:50%;top:50%;z-index:3;font-weight:900;font-size:15px;white-space:nowrap;pointer-events:none;opacity:0;padding:1px 7px;border-radius:9px;background:rgba(7,4,26,.92);box-shadow:0 2px 8px rgba(0,0,0,.5);transform:translate(-50%,-50%)}",
      ".ru-delta.su{color:#6ff0a6}.ru-delta.giu{color:#ff8d98}",
      ".ru-passa{position:absolute;left:50%;top:46%;z-index:30;pointer-events:none;opacity:0;transform:translate(-50%,-50%)}",
      ".ru-passa b{display:block;padding:12px 22px;border-radius:18px;background:rgba(13,16,32,.94);box-shadow:inset 0 0 0 2px var(--o-oro,#ffc247),0 12px 30px rgba(0,0,0,.6);color:#fff;font-size:1.55rem;font-weight:900;white-space:nowrap}",
      ".ru-passa.on{animation:ruPassa 1.7s ease-out}",
      "@keyframes ruPassa{0%{opacity:0;transform:translate(-50%,-50%) scale(.7)}12%{opacity:1;transform:translate(-50%,-50%) scale(1.06)}20%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%)}}",
      ".ru-delta.on{animation:ruDelta 1.5s ease-out}",
      "@keyframes ruDelta{0%{opacity:0;transform:translate(-50%,-20%) scale(.6)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.12)}75%{opacity:1;transform:translate(-50%,-50%)}100%{opacity:0;transform:translate(-50%,-95%)}}",
      // la tastiera: c'è solo quando si scelgono o si scrivono le lettere, coi tasti grandi; le vocali (da comprare) azzurre
      ".ru-flat.ru-m-ruota .ru-qwerty .ru-qr,.ru-flat.ru-m-quadro .ru-qwerty .ru-qr,.ru-flat.ru-m-lampo .ru-qwerty .ru-qr,.ru-flat.ru-m-tab .ru-qwerty .ru-qr{display:none}",
      // 📺 la ruota sta solo nella striscia libera (14 nov 2026): quello che esce si taglia, mai sopra le scritte
      ".ru-flat .ru-alto{bottom:auto;overflow:hidden}",
      // il tabellone che si allunga quando la ruota non c'è
      ".ru-tab.alta .ru-cella{aspect-ratio:auto;height:var(--ru-ch);font-size:min(calc(var(--ru-ch) * .56),6.4vw,2.1rem)}",
      ".ru-flat .ru-qwerty{gap:6px}.ru-flat .ru-qr{gap:4px}",
      ".ru-flat .ru-qr .ru-btn.lettera{flex-basis:calc((100% - 36px) / 10);min-height:calc(var(--alt,640px) * .068);font-size:clamp(1.05rem,calc(var(--alt,640px) * .028),1.5rem);border-radius:10px}",
      ".ru-flat .ru-qr .ru-btn.canc{flex-basis:calc((100% - 36px) / 10 * 1.5)}",
      ".ru-flat .ru-qwerty .ru-btn.lettera.voc{background:linear-gradient(180deg,rgba(63,216,255,.2),rgba(63,216,255,.1));box-shadow:inset 0 0 0 1.5px #3fd8ff;color:#c8f4ff}",
      ".ru-flat .ru-qwerty .ru-btn.lettera.voc.si{background:rgba(255,194,71,.2);color:#ffd27a;box-shadow:inset 0 0 0 1px rgba(255,194,71,.55)}",
      ".ru-flat .ru-qwerty .ru-btn.lettera.sel{background:var(--sel,#ffc247);color:#0d1020;box-shadow:inset 0 0 0 2px #fff,0 0 12px var(--sel,#ffc247)}",
      ".ru-qv{display:none;gap:6px;justify-content:center}.ru-flat.ru-m-ruota.ru-m-voc .ru-qv{display:flex}",
      ".ru-qv .ru-btn.lettera{flex:0 0 calc((100% - 24px) / 5);max-width:64px;min-height:44px;padding:0;border-radius:10px;font-size:1.25rem}",
      ".ru-flat .ru-btn.prenoto.grande{min-height:calc(var(--alt,640px) * .13)}",
      ".ru-flat .ru-cat{white-space:normal;overflow:hidden;text-overflow:clip;min-height:0;height:calc(2.36em + 2px);box-sizing:border-box;margin-bottom:3px;line-height:1.18;font-size:clamp(.95rem,4.6vw,1.18rem);display:flex;align-items:center;justify-content:center;gap:8px;padding:0 38px;color:#ffd0dd;letter-spacing:.03em;text-shadow:0 0 14px rgba(224,34,90,.45),0 2px 4px rgba(0,0,0,.9);text-wrap:balance}",
      ".ru-flat .ru-tab{background:linear-gradient(180deg,#171d38,#0f1328);box-shadow:0 0 0 1.5px rgba(224,34,90,.55),0 0 22px rgba(224,34,90,.25),inset 0 1px 0 rgba(255,255,255,.1);padding:6px;gap:3px;border-radius:16px}",
      ".ru-flat .ru-cella{border-radius:6px;background:linear-gradient(180deg,#fbf8f1,#e6e0d1);color:#14182c;box-shadow:inset 0 -2px 0 rgba(0,0,0,.12)}",
      ".ru-flat .ru-cella.vuota{background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px rgba(255,255,255,.04)}",
      ".ru-flat .ru-cella.coperta{background:linear-gradient(180deg,#fbf8f1,#e6e0d1)}",
      ".ru-flat .ru-cella.scritta{background:linear-gradient(180deg,#ffe7ef,#ffd0de);color:#9c0f3c}",
      ".ru-flat .ru-cella.scritta.vivo{background:linear-gradient(180deg,#fff2c8,#ffe3a0);color:#8a4b00}",
      ".ru-flat .ru-tab.alta .ru-cella{font-size:min(calc(var(--ru-ch) * .62),7vw,2.2rem)}",
      ".ru-flat .ru-chip{height:62px;padding:5px 6px 5px 40px;row-gap:1px;align-content:center}",
      ".ru-flat .ru-chip canvas.fac{left:5px;width:31px;height:31px;margin-top:-15.5px}",
      ".ru-flat .ru-chip .n{font-size:.7rem;line-height:1.1}",
      ".ru-flat .ru-chip b{flex:0 0 100%;font-size:clamp(1.12rem,5.4vw,1.45rem);line-height:1.08;white-space:nowrap}",
      ".ru-flat .ru-chip small{flex:0 0 auto;align-self:flex-start;margin-top:1px;font-size:.56rem;font-weight:800;line-height:1.5;padding:0 5px;border-radius:99px;background:rgba(255,255,255,.07);color:var(--o-tenue);white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}",
      ".ru-flat .ru-chip small.su{background:rgba(224,34,90,.3);color:#ffd3df}",
      ".ru-flat .ru-chip small.banca{background:#d4204f;color:#fff}",
      ".ru-flat .ru-chip small.inc{background:rgba(111,240,166,.2);color:#6ff0a6}",
      ".ru-flat .ru-chip.scuoti{animation:pzScuotiR .45s}@keyframes pzScuotiR{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}",
      ".ru-flat .ru-chip.incassa b{color:var(--o-oro)}",
      // (23 nov 2026) il riquadro stretto: faccina piccola in alto accanto al nome, numero e «in gioco» su tutta la larghezza
      ".ru-flat .ru-chip.stretto{padding:4px 4px 3px;align-content:flex-start;row-gap:0}",
      ".ru-flat .ru-chip.stretto canvas.fac{left:4px;top:4px;margin-top:0;width:18px;height:18px}",
      ".ru-flat .ru-chip.stretto .n{box-sizing:border-box;padding-left:21px;line-height:18px;font-size:.66rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".ru-flat .ru-chip.stretto b{font-size:1.06rem;line-height:1.2;text-align:center;overflow:hidden}",
      ".ru-flat .ru-chip.stretto small{margin:0 auto;font-size:.54rem;padding:0 4px;text-overflow:clip}",
      ".ru-msg.nascosto{display:none}",
      ".ru-flat .ru-cat .t{flex:0 1 auto;min-width:0;text-align:center}",
      ".ru-flat .ru-cat .m{flex:none;white-space:nowrap;font-size:.66em;letter-spacing:.02em;line-height:1;padding:4px 8px;border-radius:99px;color:var(--o-testo);background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);text-shadow:none}",
      ".ru-flat .ru-sopra .ru-qwerty{pointer-events:auto;margin-top:6px}",
      ".ru-qwerty.alfa .ru-qr.q,.ru-qwerty:not(.alfa) .ru-qr.a{display:none}",
      ".ru-flat .ru-qr.a{gap:6px}",
      ".ru-flat .ru-qr.a .ru-btn.lettera{flex:0 0 calc((100% - 36px) / 7);min-height:calc(var(--alt,640px) * .064);font-size:clamp(1.3rem,calc(var(--alt,640px) * .034),1.9rem);border-radius:12px}",
      ".ru-flat .ru-qr.q .ru-btn.lettera{font-size:clamp(1.12rem,calc(var(--alt,640px) * .03),1.6rem)}",
      ".ru-flat .ru-qwerty .ru-btn.lettera.voc,.ru-flat .ru-qv .ru-btn.lettera.voc{background:linear-gradient(180deg,rgba(255,194,71,.18),rgba(255,194,71,.06));box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.6);color:#ffc247}",
      ".ru-flat .ru-qwerty .ru-btn.lettera.si,.ru-flat .ru-qwerty .ru-btn.lettera.no,.ru-flat .ru-qv .ru-btn.lettera.si,.ru-flat .ru-qv .ru-btn.lettera.no{opacity:.18;text-decoration:none;background:var(--o-carta-piena);box-shadow:none;color:var(--o-testo)}",
      ".ru-flat .ru-qwerty .ru-btn.lettera.sel,.ru-flat .ru-qv .ru-btn.lettera.sel{opacity:1;background:linear-gradient(180deg,#f0306a,#c81a4e);color:#fff;box-shadow:0 0 0 2.5px #fff,0 0 18px rgba(224,34,90,.8);transform:translateY(-2px)}",
      ".ru-fm{display:flex;flex-direction:column;gap:7px;margin-top:4px;pointer-events:auto}.ru-fm[hidden]{display:none}",
      ".ru-fm-box{padding:9px 12px;border-radius:18px;background:var(--o-carta-piena);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 0 0 1px var(--o-filo);text-align:center;color:var(--o-testo)}",
      ".ru-fm-tit{font-size:.7rem;letter-spacing:.12em;font-weight:800;color:var(--o-tenue)}",
      ".ru-fm-chi{display:flex;align-items:center;justify-content:center;gap:12px;margin:5px 0 2px}",
      ".ru-fm-chi .fac{width:52px;height:52px;border-radius:50%}",
      ".ru-fm-chi .nm{display:block;font-size:1.2rem;text-align:left}.ru-fm-chi .piu{display:block;font-size:1.65rem;line-height:1.05;color:#6ff0a6;text-align:left}",
      ".ru-fm-nota{font-size:.78rem;color:var(--o-tenue);font-weight:700}.ru-fm-nota b{color:var(--o-testo)}",
      ".ru-fm-persi{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:6px;text-align:left}",
      ".ru-fm-persi small{display:block;font-size:.64rem;color:var(--o-tenue);font-weight:800}.ru-fm-persi b{font-size:1rem;color:#ff6b8b}",
      ".ru-fm-cl .riga{display:flex;align-items:center;gap:8px;padding:2px}",
      ".ru-fm-cl .pos{width:24px;color:var(--o-oro)}.ru-fm-cl .fac{width:28px;height:28px;border-radius:50%}",
      ".ru-fm-cl .nm{flex:1;text-align:left;font-weight:800}.ru-fm-cl .v{font-size:1.08rem}",
      "@media (max-height:740px){.ru-fm-cl{display:none}.ru-fm-chi .fac{width:40px;height:40px}.ru-fm-chi .piu{font-size:1.35rem}}",
      // ===== 🎡 LA RUOTA RIFATTA (27 nov 2026, la notte dei 30 punti del proprietario) =====
      // lo sfondo dello studio (luci che si muovono piano) e il faretto dietro la ruota
      ".ru-flat .ru-sopra{transition:opacity .5s,transform .35s ease-out}",
      ".ru-fondo{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:.95}",
      ".ru-flat .ru-alto:before{content:'';position:absolute;left:50%;top:52%;width:118%;aspect-ratio:1;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(150,110,255,.2),rgba(150,110,255,.06) 45%,rgba(150,110,255,0) 64%);pointer-events:none}",
      // 🔢 i punteggi: il nome intero, poi Manche e Totale con l'etichetta (niente faccina)
      ".ru-flat .ru-punti{gap:6px;align-items:stretch}",
      ".ru-flat .ru-chip.tab2{position:relative;flex:1 1 0;min-width:0;max-width:none;height:auto;display:flex;flex-direction:column;align-items:stretch;align-content:stretch;gap:0;padding:6px 8px 5px;border-radius:12px;border:0;background:rgba(18,22,46,.86);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);line-height:1.2;overflow:visible}",
      ".ru-flat .ru-chip.tab2:before{content:'';position:absolute;left:10px;right:10px;top:0;height:3px;border-radius:0 0 3px 3px;background:var(--col,#ffc247)}",
      ".ru-flat .ru-chip.tab2 .n{flex:none;display:block;min-width:0;font-size:.86rem;font-weight:850;color:var(--o-testo);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left;line-height:1.3;padding-bottom:.14em;margin-bottom:-.06em}",
      ".ru-flat .ru-chip.tab2 .n:before{content:'\u200b';font-size:.86rem}",   // (il nome rimpicciolito tiene la stessa altezza: i numeri dei quattro restano in riga)
      ".ru-flat .ru-chip.tab2.lk .n:after{content:' \u{1F512}';font-size:.8em}",
      ".ru-flat .ru-chip.tab2 .r{display:flex;align-items:baseline;justify-content:space-between;gap:4px;min-width:0;line-height:1.25}",
      ".ru-flat .ru-chip.tab2 .r i{width:auto;height:auto;border-radius:0;background:none;flex:none;font-style:normal;font-size:.56rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--o-tenue)}",
      ".ru-flat .ru-chip.tab2 .r b{flex:0 1 auto;min-width:0;font-size:.95rem;font-weight:900;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;line-height:1.25;color:#fff}",
      ".ru-flat .ru-chip.tab2 .r.m b{color:#f0f2ff}.ru-flat .ru-chip.tab2 .r.m.su b{color:#ff9cbc}.ru-flat .ru-chip.tab2 .r.m.banca b{color:#ff5a7a}.ru-flat .ru-chip.tab2 .r.m.inc b{color:#6ff0a6}",
      ".ru-flat .ru-chip.tab2 .r.t b{color:var(--o-oro,#ffc247)}",
      ".ru-flat .ru-chip.tab2.on{background:rgba(48,32,86,.96);box-shadow:inset 0 0 0 2px var(--o-oro,#ffc247),0 0 16px -2px rgba(255,194,71,.55)}",
      ".ru-flat .ru-chip.tab2.on .n{color:#fff}",
      ".ru-flat .ru-chip.tab2.fuori{opacity:.45}",
      ".ru-flat .ru-chip.tab2 .ru-jolly{position:absolute;right:-3px;top:-7px;font-size:.7rem;line-height:1;padding:2px 4px;border-radius:6px;background:#7048e8;color:#fff;display:none}.ru-flat .ru-chip.tab2 .ru-jolly.on{display:inline-block}",
      ".ru-flat .ru-chip.tab2 .r.m{position:relative}.ru-flat .ru-chip.tab2 .ru-delta{position:absolute;left:-5px;right:-5px;top:0;bottom:0;display:flex;align-items:center;justify-content:flex-end;transform:none;padding:0 5px;border-radius:7px;background:#151a34;text-align:right;line-height:1.2;z-index:3;font-weight:900;font-size:1rem;white-space:nowrap;pointer-events:none;opacity:0;text-shadow:0 2px 0 rgba(0,0,0,.5)}",
      ".ru-flat .ru-chip.tab2 .ru-delta.su{color:#6ff0a6}.ru-flat .ru-chip.tab2 .ru-delta.giu{color:#ff6b8b}",
      ".ru-flat .ru-chip.tab2 .ru-delta.on{animation:ruDelta 1.4s ease-out}",
      "@keyframes ruDelta{0%{opacity:0;transform:translateY(-4px)}15%{opacity:1;transform:none}85%{opacity:1;transform:none}100%{opacity:0;transform:none}}",
      ".ru-flat .ru-chip.tab2.vola .r.m b{visibility:hidden}",
      // 🏷️ (15 dic 2026, ripasso) i riquadri stretti: le etichette una volta sola, a sinistra; nei riquadri il nome e i numeri interi
      ".ru-flat .ru-leg{display:none!important}",
      ".ru-flat .ru-chip.tab2{flex-wrap:nowrap}",
      ".ru-flat .ru-punti.leg .ru-chip.tab2 .ru-delta{font-size:.8rem}",   // (con «wrap» la colonna prendeva la larghezza del nome intero e usciva dal riquadro: il nome non si rimpiccioliva mai)
      ".ru-flat .ru-punti.leg .ru-leg{display:flex!important;flex:0 0 auto;background:none;box-shadow:none;padding:6px 1px 5px 0}.ru-flat .ru-punti.leg .ru-leg:before{display:none}",
      ".ru-flat .ru-leg .r b{visibility:hidden;width:0;overflow:hidden}.ru-flat .ru-leg .r i{font-size:.5rem;letter-spacing:.04em}",
      ".ru-flat .ru-punti.leg{gap:5px}.ru-flat .ru-punti.leg .ru-chip.tab2:not(.ru-leg){padding-left:5px;padding-right:5px}",
      ".ru-flat .ru-punti.leg .ru-chip.tab2:not(.ru-leg) .r i{display:none}.ru-flat .ru-punti.leg .ru-chip.tab2 .r{justify-content:flex-end}",
      ".ru-flat .ru-punti.leg .ru-chip.tab2:not(.ru-leg) .n{text-overflow:clip}",
      ".ru-flat .ru-punti .ru-chip.tab2:not(.ru-leg) .n.due{white-space:normal;overflow-wrap:anywhere;line-height:1.05;padding-bottom:0;box-sizing:border-box}.ru-flat .ru-chip.tab2 .n.due:before{content:none}",
      // 🏁 (15 dic 2026, ripasso) la classifica che si svela dall'ultimo al primo, poi chi vince grande
      ".ru-rivela{position:absolute;inset:0;z-index:22;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:calc(20px + env(safe-area-inset-top)) 16px 24px;background:#0b0d1c;opacity:0;transition:opacity .3s}",
      ".ru-rivela.on{opacity:1}",
      ".ru-rivela .tit{font-size:14px;font-weight:850;letter-spacing:.2em;text-transform:uppercase;color:var(--o-tenue)}",
      ".ru-rivela .lista{display:flex;flex-direction:column;gap:8px;width:100%;max-width:420px}",
      ".ru-rivela .riga{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);animation:ruRiga .45s cubic-bezier(.3,1.4,.5,1)}",
      ".ru-rivela .riga .pos{flex:none;min-width:34px;font-size:21px;font-weight:900;text-align:center}",
      ".ru-rivela .riga .nome{flex:1 1 auto;min-width:0;font-size:19px;font-weight:850;white-space:nowrap;overflow:hidden}",
      ".ru-rivela .riga .pt{flex:none;font-size:20px;font-weight:900;color:var(--o-oro,#ffc247);font-variant-numeric:tabular-nums}",
      ".ru-rivela .riga.uscito{opacity:.55}",
      ".ru-rivela .attesa{font-size:22px;font-weight:900;color:#fff;animation:ruRiga .45s ease both}",
      "@keyframes ruRiga{0%{opacity:0;transform:translateY(16px) scale(.92)}100%{opacity:1;transform:none}}",
      ".ru-vola{position:absolute;right:8px;top:calc(1.3em + 9px);z-index:4;font-weight:900;font-size:1rem;color:#6ff0a6;opacity:0;pointer-events:none;text-shadow:0 0 10px rgba(111,240,166,.6),0 2px 0 rgba(0,0,0,.5)}",
      ".ru-vola.on{animation:ruVola 1s ease-in-out forwards}",
      "@keyframes ruVola{0%{opacity:0;transform:scale(.8)}18%{opacity:1;transform:scale(1.2)}40%{opacity:1;transform:scale(1)}85%{opacity:1;transform:translateY(1.25em)}100%{opacity:0;transform:translateY(1.3em)}}",
      ".ru-flat .ru-chip.tab2 .r.t.pulsa b{animation:ruTotPulsa .55s ease-out}",
      "@keyframes ruTotPulsa{0%{transform:scale(1)}35%{transform:scale(1.22)}100%{transform:scale(1)}}",
      ".ru-flat .ru-fm .fac{display:none}.ru-flat .ru-fm-chi .nm,.ru-flat .ru-fm-chi .piu{text-align:center}",   // (senza faccina: nome e punti al centro)
      ".ru-stato,.ru-msg,.ru-spg-righe p,.ru-mist .sub{text-wrap:balance}",   // (mai una parola sola a capo)
      ".ru-fm-seg{display:flex;flex-direction:column;gap:3px;font-weight:800;font-size:.92rem}.ru-fm-seg .si{color:#6ff0a6}.ru-fm-seg .no{color:#ff8fa3}",
      // 🔤 il tabellone come in TV: cornice d'oro, caselle vuote blu, tessere bianche che si accendono di luce una alla volta (col «ding»)
      ".ru-flat .ru-tab{background:linear-gradient(180deg,#0d1846,#091134);padding:7px;gap:3px;border-radius:14px;box-shadow:0 0 0 2px #c9962e,0 0 0 5px rgba(201,150,46,.18),0 0 30px rgba(120,90,255,.3),inset 0 0 20px rgba(0,0,0,.55)}",
      ".ru-flat .ru-cella{position:relative;border-radius:5px;background:linear-gradient(180deg,#ffffff,#e6eaf3);color:#0f1a44;box-shadow:inset 0 -3px 0 rgba(15,26,68,.16),inset 0 1px 0 #fff}",
      ".ru-flat .ru-cella.vuota{background:linear-gradient(180deg,#16276e,#101c55);box-shadow:inset 0 0 0 1px rgba(130,170,255,.14),inset 0 -2px 4px rgba(0,0,0,.35)}",
      ".ru-flat .ru-cella.coperta{background:linear-gradient(180deg,#ffffff,#e6eaf3)}",
      // 🧩 il cruciverba: caselle nere fuori dallo schema, il numero piccolo in alto a sinistra sulla prima casella di ogni parola
      ".ru-cella[hidden]{display:none}",
      ".ru-flat .ru-tab.cruci .ru-cella.nero{background:#04061a;box-shadow:inset 0 0 0 1px rgba(255,255,255,.03)}",
      ".ru-flat .ru-tab.cruci .ru-cella[data-n]:before{content:attr(data-n);position:absolute;left:2px;top:1px;font-size:max(9px,calc(var(--ru-ch,30px) * .26));font-weight:800;line-height:1;color:#46557f;z-index:2}",
      ".ru-flat .ru-cella.nuova{animation:none}",
      ".ru-flat .ru-cella.nuova:after{content:'';position:absolute;inset:-1px;border-radius:5px;background:radial-gradient(circle at 50% 40%,#e9f7ff,#5cc0ff 55%,#2e8fff);box-shadow:0 0 14px 3px rgba(79,180,255,.85);opacity:0;animation:ruAccende 1s ease-out backwards;animation-delay:var(--rit,0s);pointer-events:none}",
      "@keyframes ruAccende{0%{opacity:0}8%{opacity:1}58%{opacity:1}100%{opacity:0}}",
      ".ru-flat .ru-sopra.lampo .ru-tab{box-shadow:0 0 0 2px #4dabf7,0 0 0 5px rgba(77,171,247,.2),0 0 30px rgba(77,171,247,.35),inset 0 0 20px rgba(0,0,0,.55)}",
      // ❌ le lettere che non ci sono: intere e leggibili, rosse, con una piccola ✕ nell'angolo (mai una riga sopra: la T sembrava «Ŧ»)
      ".ru-sbagli b.no{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:23px;height:23px;padding:0 4px;border-radius:6px;background:rgba(255,59,92,.15);box-shadow:inset 0 0 0 1px rgba(255,90,110,.55);color:#ffc2cc;font-size:.95rem;font-weight:900;line-height:1}",
      ".ru-sbagli b.no:after{content:'✕';position:absolute;right:-5px;top:-6px;width:12px;height:12px;border-radius:50%;background:#e8264f;color:#fff;font-size:.5rem;line-height:12px;text-align:center;font-weight:900}",
      ".ru-flat .ru-qwerty .ru-btn.lettera.si,.ru-flat .ru-qv .ru-btn.lettera.si{opacity:.22;background:transparent;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);color:var(--o-testo)}",
      ".ru-flat .ru-qwerty .ru-btn.lettera.no,.ru-flat .ru-qv .ru-btn.lettera.no{opacity:.75;position:relative;background:rgba(255,59,92,.1);box-shadow:inset 0 0 0 1px rgba(255,90,110,.4);color:#ff8fa3;text-decoration:none}",
      ".ru-flat .ru-qwerty .ru-btn.lettera.no:after,.ru-flat .ru-qv .ru-btn.lettera.no:after{content:'✕';position:absolute;right:3px;top:2px;font-size:.55rem;color:#ff5a7a}",
      ".ru-flat .ru-qwerty.attiva .ru-btn.lettera:disabled:not(.si):not(.no){opacity:.4}",
      // ⌨️ la tastiera in basso, la scritta (una sola) sopra; «Risolvi» e «La so!» piccoli
      ".ru-flat .st-barra{gap:7px;padding-top:8px}",
      ".ru-flat .ru-qwerty{margin-top:0}",
      ".ru-stato.aiuto{min-height:42px;display:flex;align-items:center;justify-content:center;padding:0 6px;font-size:.98rem;font-weight:800;line-height:1.2;color:var(--o-testo)}",
      ".ru-btn.gira.chiama{min-height:42px;font-size:1.02rem}",
      ".ru-btn.risolvi.corto{flex:0 0 auto;min-height:42px;padding:0 16px;font-size:.92rem;border-radius:99px}",
      ".ru-riga .ru-qv{flex:1 1 auto;display:flex;justify-content:flex-start;gap:5px;min-width:0}.ru-riga .ru-qv .ru-btn.lettera{flex:1 1 0;max-width:54px;min-height:42px;font-size:1.15rem}",
      ".ru-azioni>.ru-riga:has(>.ru-btn.risolvi.corto:only-child){justify-content:center}",
      ".ru-btn.segreta.corto{flex:0 0 auto;min-height:40px;padding:0 18px;font-size:.9rem;border-radius:99px;margin:0 auto}",
      ".ru-btn.segreta.corto.spento{opacity:.55;color:#c9c2a8;box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.35)}",
      ".ru-btn.segreta.corto.no{animation:ruNo .45s ease-in-out}",
      // (28 nov 2026) «La so!» e le faccine negli angoli in basso, appena sopra la barra del tempo, ai lati della ruota (la ruota è tonda: lì c'è posto), mai su una riga loro
      ".ru-flat .ru-btn.segreta.angolo{position:absolute;left:10px;bottom:calc(100% + 4px);margin:0;min-height:0;height:auto;padding:5px 12px 6px;border-radius:14px;display:flex;flex-direction:column;align-items:flex-start;gap:1px;line-height:1.1;font-size:.86rem;max-width:42%;z-index:3}",
      ".ru-flat .ru-btn.segreta.angolo b{font-weight:900;white-space:nowrap}.ru-flat .ru-btn.segreta.angolo small{font-size:.72rem;font-weight:800;opacity:.85;white-space:nowrap}",
      ".ru-flat .ru-azioni .ru-facc{position:absolute;right:10px;bottom:calc(100% + 2px);margin:0;z-index:3}",
      // (15 dic 2026, ripasso) negli ultimi secondi del giro la ruota si ingrandisce sulla lancetta: «La so!» e le faccine spariscono per un attimo (mai sopra la ruota)
      ".ru-flat .ru-btn.segreta.angolo,.ru-flat .ru-azioni .ru-facc{transition:opacity .2s}",
      ".ru-flat:has(.ru-alto.vicino) .ru-btn.segreta.angolo,.ru-flat:has(.ru-alto.vicino) .ru-azioni .ru-facc{opacity:0;pointer-events:none}",
      ".ru-flat .ru-azioni>.ru-riga:has(>.angolo):not(:has(>:not(.angolo):not(.ru-facc))){min-height:0;height:0}",
      // 🎡 la ruota che «si sveglia» quando tocca a me girarla: l'anello di luce pulsa e il disco dondola piano (niente mani, niente scritte)
      ".ru-dondola{position:absolute;inset:0;border-radius:50%}",
      ".ru-sveglia{position:absolute;inset:0.6%;border-radius:50%;box-shadow:inset 0 0 0 4px rgba(255,236,160,.95),inset 0 0 18px 6px rgba(255,214,107,.75),0 0 22px 6px rgba(255,194,71,.7);opacity:0;pointer-events:none}",
      ".ru-alto.tocca .ru-sveglia{animation:ruSveglia 1.25s ease-in-out infinite alternate}",
      ".ru-alto.tocca .ru-dondola{animation:ruDondola 2.8s ease-in-out infinite}",
      "@keyframes ruSveglia{from{opacity:.2}to{opacity:1}}",
      "@keyframes ruDondola{0%,100%{transform:rotate(0deg)}30%{transform:rotate(-2.4deg)}65%{transform:rotate(1.6deg)}}",
      ".ru-flat .ru-invito,.ru-flat .ru-mano{display:none}",
      "@media (prefers-reduced-motion: reduce){.ru-alto.tocca .ru-dondola{animation:none}.ru-alto.tocca .ru-sveglia{animation:none;opacity:.8}}",
      // 📖 la finestra che spiega cosa succede adesso (uguale su tutti i telefoni)
      ".ru-spg{position:absolute;inset:0;z-index:40;display:none;align-items:center;justify-content:center;padding:18px 14px;background:rgba(6,8,20,.64)}",
      ".ru-spg.on{display:flex;animation:ruSpgIn .3s ease-out}",
      "@keyframes ruSpgIn{from{opacity:0}to{opacity:1}}",
      ".ru-spg-box{width:100%;max-width:410px;padding:18px 16px 14px;border-radius:22px;background:linear-gradient(180deg,#232a5a,#151a3a);box-shadow:0 0 0 1.5px rgba(255,194,71,.55),0 20px 50px rgba(0,0,0,.6);text-align:center;color:var(--o-testo)}",
      ".ru-spg-ico{font-size:2.5rem;line-height:1.1}",
      ".ru-spg-tit{font-size:1.5rem;font-weight:900;margin:6px 0 10px;color:#fff;line-height:1.15}",
      ".ru-spg-righe p{margin:0 0 8px;font-size:1.04rem;line-height:1.32;font-weight:700;color:#e2e6ff}",
      ".ru-spg-righe p:first-child{color:#fff}",
      ".ru-spg-tempo{height:5px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden;margin:12px 0 12px}",
      ".ru-spg-tempo i{display:block;height:100%;transform-origin:0 50%}",
      ".ru-spg .ru-btn{min-height:48px;font-size:1.02rem}",
      "@media (max-height:660px){.ru-spg-ico{font-size:2rem}.ru-spg-tit{font-size:1.25rem;margin:4px 0 6px}.ru-spg-righe p{font-size:.94rem;margin-bottom:6px}}",
      // 🔔 la frase lampo: il tabellone grande, il tasto grande
      ".ru-flat.ru-m-lampo .ru-btn.prenoto.grande{min-height:calc(var(--alt,640px) * .16);font-size:1.7rem}",
      ".ru-flat .ru-sopra.lampo .ru-striscia .ru-sch-sub,.ru-flat .ru-sopra.lampo .ru-striscia .ru-quadro{white-space:normal;overflow:visible;text-overflow:clip;max-width:none}",
      ".ru-flat .ru-sopra.lampo .ru-striscia .ru-campana,.ru-flat .ru-sopra.lampo .ru-striscia .ru-sch-tit{display:none}"
    ].join("");
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "La Ruota Fortunata", icona: "🎡",
    descrizione: "Gira la ruota, chiama le consonanti, compra le vocali e indovina la frase! Come in TV: si comincia con la frase lampo, prima di ogni manche due giochi veloci (uno a tema: GiraMondo, animali, canzoni, feste, libri; poi la frase lampo), la manche del CruciRuota, Raddoppia, 3 spicchi Express, Mistero e il giro veloce. Dopo ogni manche scegliete voi se continuare o finire: vince chi ha più soldi. Più di 7.000 frasi, e potete metterci le vostre!",
    giocatoriMin: 1, giocatoriMax: MAX, difficolta: 2, etichettaGiocatori: "👥 1–4 giocatori",
    postiOnline: MAX,   // 4 alla ruota: nella Sala, se siete di più, gioca chi sceglie l'host e gli altri guardano
    riprende: true,     // online: se l'host ricarica a metà partita, la partita riprende (stessa frase, tocca a chi toccava)
    ritardatari: "partita",   // chi arriva a partita cominciata la guarda ed entra alla prossima
    riserva: true,   // online: se l'host sparisce del tutto (telefono spento), un amico porta avanti la partita
    modi: [
      { modo: "bot", icona: "🤖", nome: "Contro i Bot", sotto: "Tu contro i Bot, come in TV" },
      { modo: "telefono", icona: "📱", nome: "Sullo stesso telefono", sotto: "Da 2 a 4, tutti davanti allo stesso schermo", min: 2, amici: true }
    ],
    regole: [
      "Si indovina una <b>frase nascosta</b>: si sa solo la categoria.",
      "Nel tuo turno <b>giri la ruota col dito</b> (spingila: più forte, più gira) e chiami una <b>consonante</b>: guadagni quello che dice lo spicchio per ogni lettera che c'è. Se la lettera non c'è, il turno passa.",
      "<b>Bancarotta</b>: perdi i soldi della manche. <b>Passa</b>: perdi il turno. <b>Raddoppia</b>: i soldi della manche diventano il doppio e giri ancora. <b>Jolly</b>: lo tieni (lo vedi sul tuo leggio); se chiami una lettera che non c'è, sbagli la soluzione o esce Passa, ti fa giocare ancora.",
      "Con almeno " + COSTO_VOCALE + " puoi <b>comprare una vocale</b>. Quando pensi di saperla, <b>risolvi</b>: scrivi le lettere che mancano (tocca una casella per scriverci).",
      "Chi risolve si tiene i soldi della manche (almeno " + fmtN(MINIMO_RISOLVI) + "). Vince chi alla fine ne ha di più.",
      "🏁 <b>Quanto dura? Decidete voi</b>: dopo ogni manche si sceglie «Un'altra manche» (i soldi vinti restano) o «Fine partita», e lì esce la classifica. Online sceglie chi ospita: se non tocca niente si va avanti da soli, e dopo la quarta manche la partita finisce. Dalla quinta in poi le manche sono normali.",
      "🔔 <b>Giochi veloci</b>: la partita comincia con la frase lampo (chi la vince prende " + fmtN(PREMIO_LAMPO) + " e gira per primo); poi prima di ogni manche ci sono due giochi senza ruota: uno a tema e la frase lampo. Le lettere compaiono da sole: chi la sa tocca <b>Prenoto!</b> e la scrive; chi sbaglia è fuori da quel gioco. Online vince chi ha i riflessi più pronti, non chi ha internet più veloce.",
      "I giochi veloci valgono " + fmtN(PREMIO_LAMPO) + " l'uno. 🔔 <b>Frase lampo</b>: chi la vince comincia la manche. Quelli a tema, a turno: 🌍 <b>GiraMondo</b> (una parola straniera curiosa: cosa vuol dire?), 🐾 <b>Il Regno degli Animali</b>, 🎵 <b>Il round musicale</b> (il titolo di una canzone italiana), 🎄 <b>La Ruota delle feste</b>, 📚 <b>La biblioteca</b> (il titolo di un libro famoso). Nelle manche la categoria può essere anche un anno («ANNO 79»): cosa è successo quell'anno?",
      "🧩 <b>CruciRuota</b>: la terza manche è un cruciverba. 4 parole sul tema che si incrociano in orizzontale e in verticale, ognuna col suo numero. Si gioca come una manche normale: giri, chiami le consonanti, compri le vocali. Per risolvere scrivi TUTTE le parole (il cursore va una parola alla volta); online hai più tempo, secondo quante caselle mancano.",
      LA_SO && "🔒 <b>La so!</b> Mentre gioca un altro puoi scrivere la soluzione in segreto e bloccarla (una volta per manche), ma solo all'inizio: finché è scoperto meno del 40% delle lettere. Il tasto ti dice quanto vale adesso: " + fmtN(SEG_MAX) + " a tabellone vuoto, poi sempre meno. Nessuno la vede: a fine manche, se era giusta prendi quei punti, se era sbagliata ne perdi metà. Si può solo se hai almeno i punti che perderesti. Online e contro i Bot, non sullo stesso telefono.",
      "🚂 <b>Express</b>: sulla ruota ci sono 3 spicchi Express. Se la ruota si ferma lì, puoi salire: chiami consonanti senza girare (" + fmtN(EXPRESS_V) + " l'una), compri vocali e quando vuoi ti fermi e risolvi. Se sbagli una lettera o la soluzione l'Express finisce: perdi il turno, ma i soldi restano. Oppure giochi lo spicchio come uno normale.",
      "⚡ <b>Giro veloce</b>: nella quarta manche la ruota gira una volta sola. Ogni consonante vale quella cifra più " + fmtN(BONUS_VELOCE) + ", le vocali sono gratis ma non valgono niente. A turno si chiama una lettera e, se c'è, hai 5 secondi per decidere se risolvere.",
      FINALE && "🏆 <b>Finale</b>: dopo l'ultima manche giocano tutti insieme, ognuno sul suo telefono, Bot compresi: 3 tabelloni con la stessa frase per tutti. 1) <b>Le tue lettere</b>: vedi R S T L N E e scegli in segreto 3 consonanti e una vocale (10 secondi), poi hai 30 secondi; 2) <b>Testacoda</b>: vedi la prima e l'ultima lettera di ogni parola, 30 secondi; 3) <b>Rubasecondi</b>: chiami le lettere che vuoi (una vocale sola), ma ogni lettera che non c'è ti toglie 3 secondi, 40 secondi. Ogni tabellone risolto vale da " + fmtN(FIN_BASE) + " a " + fmtN(FIN_BASE + FIN_BONUS) + ": più tempo ti restava, più prendi. Se sbagli riprovi; puoi anche passare. I punti vanno nel totale e possono cambiare chi vince. Online e contro i Bot (sullo stesso telefono non c'è).",
      BUSTA && "✉️ <b>La busta</b>: alla fine chi vince la partita (se non è un Bot) sceglie una busta tra cinque: da 500 a 5.000 Speed Coins. A pari merito al primo posto, una busta a testa (uno dopo l'altro). Le Speed Coins vanno a chi ha un profilo; contro i Bot e sullo stesso telefono le buste valgono un decimo.",
      "❓ <b>Mistero</b>: nella seconda manche uno spicchio è il Mistero. Ci cadi e chiami una consonante da " + fmtN(MIST_V) + ": se c'è, scegli se tenerti i soldi o <b>aprire il Mistero</b>. Metà delle volte vale " + fmtN(MIST_PREMIO) + " in più, metà delle volte è <b>Bancarotta</b>! Aperto una volta, torna uno spicchio da " + fmtN(MIST_V) + ".",
      "✍️ <b>Le vostre frasi</b>: con «Frasi: Anche le nostre» chi ospita scrive nelle impostazioni fino a 5 frasi della compagnia (restano sul suo telefono). Online anche chi guarda può mandarne una con «✍️ Scrivi una frase»: nessuno la vede prima e, se gioca, chi l'ha scritta non la riceve. Escono al massimo una manche su due, con la firma accanto alla categoria.",
      "Online hai " + (T_MOSSA / 1000) + " secondi per ogni mossa e " + (T_RISOLVI / 1000) + " per risolvere (nel giro veloce 12 e 35): la barretta sopra i tasti ti dice quanto tempo resta. I round speciali si accendono e si spengono nelle impostazioni."
    ].filter(Boolean),   // (🚫 la finale e la busta, spente: FINALE, BUSTA)
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      // torneo sullo stesso telefono: giocano tutti quelli del torneo (niente bot che prendono il posto degli amici)
      if (aiuti.torneo) { aiuti = Object.assign({}, aiuti, { modo: "telefono" }); dove.modo = "telefono"; }
      dove.manche = 4; dove.difficolta = "medio"; dove.avversari = 2;
      // (26 dic 2026: «Quante manche» non c'è più: si sceglie dopo ogni manche. Il 4 è la scaletta — normale, Mistero, CruciRuota, giro veloce — e, online, dove finisce da sola)
      if (aiuti.modo === "bot" || !aiuti.modo) {
        box.appendChild(el("div", { class: "etichetta", style: "margin-top:10px", text: "Quanti avversari" }));
        var ga = el("div", { style: "display:flex;gap:8px" });
        [1, 2, 3].forEach(function (n) {
          var b = el("button", { class: "modo-chip" + (n === 2 ? " attiva" : ""), style: "flex:1;justify-content:center;min-width:0;padding-left:6px;padding-right:6px", onclick: function () {
            dove.avversari = n; [].forEach.call(ga.children, function (c) { c.className = "modo-chip"; c.style.flex = "1"; }); b.className = "modo-chip attiva";
          } }, [ el("div", { class: "mt", text: n === 1 ? "1 bot" : n + " bot" }) ]);
          b.style.flex = "1"; ga.appendChild(b);
        });
        box.appendChild(ga);
      }
      if (aiuti.modo !== "telefono") {
        box.appendChild(el("div", { class: "etichetta", style: "margin-top:10px", text: "Bravura dei Bot" }));
        var dg = el("div", { style: "display:flex;gap:8px" });
        [["facile", "Facile"], ["medio", "Medio"], ["difficile", "Difficile"]].forEach(function (d) {
          var b = el("button", { class: "modo-chip" + (d[0] === "medio" ? " attiva" : ""), style: "flex:1;justify-content:center;text-align:center;min-width:0;padding-left:6px;padding-right:6px", onclick: function () {
            dove.difficolta = d[0]; [].forEach.call(dg.children, function (c) { c.className = "modo-chip"; c.style.flex = "1"; }); b.className = "modo-chip attiva";
          } }, [ el("div", { class: "mt", text: d[1] }) ]);
          b.style.flex = "1"; dg.appendChild(b);
        });
        box.appendChild(dg);
      }
      // i round speciali del programma vero: si accendono e si spengono uno per uno (accesi di base)
      box.appendChild(el("div", { class: "etichetta", style: "margin-top:10px", text: "Round speciali, come in TV" }));
      var gs = el("div", { "data-pp": "multi", style: "display:grid;grid-template-columns:1fr 1fr;gap:8px" });   // (data-pp: per «Prepariamo la partita» si accendono una per una, come le categorie)
      [["prenota", "🔔 Giochi veloci"], ["express", "🚂 Express"], ["veloce", "⚡ Giro veloce"], ["finale", "🏆 Finale"], ["mistero", "❓ Mistero"], ["cruci", "🧩 CruciRuota"]].forEach(function (r) {
        dove[r[0]] = true;
        if (r[0] === "finale" && (!FINALE || aiuti.modo === "telefono")) return;   // (🚫 spenta dall'8 dic 2026)   // (la finale per tutti si gioca ognuno sul suo telefono: sullo stesso telefono non c'è)
        var b = el("button", { class: "modo-chip attiva", style: "justify-content:center;text-align:center", onclick: function () {
          dove[r[0]] = !dove[r[0]]; b.className = "modo-chip" + (dove[r[0]] ? " attiva" : "");
        } }, [ el("div", { class: "mt", text: r[1] }) ]);
        gs.appendChild(b);
      });
      box.appendChild(gs);
      frasiNostreBox(box, dove, aiuti);
    },
    // la riga "📜 Si gioca così" che leggono gli amici in saletta
    riassunto: function (imp) {
      imp = imp || {};
      var r = regoleDa(imp), sp = nomiRound(r);
      return "Dopo ogni manche scegliete se continuare" + (sp ? " · " + sp : "") + (r.frasi === "nostre" ? " · ✍️ anche le vostre frasi" : "");
    },
    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);   // entrato da un invito
      var modo = (t.impostazioni || {}).modo;
      return partita(t, modo === "online" ? "online" : modo === "telefono" ? "telefono" : "bot");
    }
  });

  // per le prove
  window.__RUOTA = { ui: function () { return R; }, fitCat: function () { if (R) catInDueRighe(R); }, creaPartita: creaPartita, controllaFrase: controllaFrase, spicchiDi: spicchiDi, apreMistero: apreMistero, leggiNostre: leggiNostre, righe: righe, righeIdx: righeIdx, coperta: coperta, solo: solo, corta: corta, valoreSeg: valoreSeg, quotaTab: quotaTab, decidiBot: decidiBot, letteraBot: letteraBot, SPICCHI: SPICCHI, BUSTE: BUSTE, INCASSI: INCASSI, frasi: frasi, durataGiro: durataGiro, GIRO_MIN: GIRO_MIN, GIRO_MAX: GIRO_MAX, griglia: griglia, paroleDi: paroleDi, celleParola: celleParola, tempoCruci: tempoCruci, ordineBuchi: ordineBuchi, eCruci: eCruci, T_RISOLVI: T_RISOLVI, TEMI: TEMI, SCALETTA: SCALETTA, testoSpiega: testoSpiega };
})();
