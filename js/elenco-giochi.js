/* =========================================================
   📦 L'ELENCO DEI GIOCHI (#31, parte 2, 4 nov 2026)
   L'app si apre senza il codice dei giochi: qui c'è quello che serve per disegnare la home,
   «Come giocate?», la Sala e la saletta (le SCHEDE), e cosa scaricare quando si gioca (i PEZZI).
   Il motore che scarica sta in js/cuore/scarica.js.

   I PEZZI: pezzo("nome", "i suoi file, nell'ordine", "pezzi che servono prima").
   - Un gioco nuovo: un pezzo col suo file di dati (se c'è) e il suo file in js/games/, poi
     si rifanno le schede (sotto). NIENTE <script> in index.html per i giochi.
   - Online ogni pezzo diventa un file solo, giochi/<nome>.<impronta>.js (costruisci-versione-online.sh
     legge queste righe: una riga per pezzo, scritta così).
   - Un file che non è in nessun pezzo resta nel file principale (si carica sempre all'apertura).

   LE SCHEDE: le scrive da sola .agents/skills/nuovo-gioco/elenco-giochi.js (non toccarle a mano):
     "C:\Program Files\nodejs\node.exe" .agents/skills/nuovo-gioco/elenco-giochi.js
   Va rifatto quando si aggiunge un gioco o se ne cambia nome, icona, descrizione, giocatori, modi,
   posti online, ritardatari, riprende/riserva, tema, soloOnline, senzaSala, provaDaSolo, etichettaGiocatori.
   (Se ci si dimentica il gioco funziona lo stesso, appena arrivato vale il suo SG.registra; ma la home
   mostra la scheda vecchia finché non arriva, e la prova «el1» dice NO.)
   ========================================================= */
(function () {
  "use strict";
  var pezzo = SG.pezzo, scheda = SG.scheda;

  // ---- i PEZZI (una riga ciascuno) ----
  // 📺 LO STUDIO TV È SPENTO (11 nov 2026, il proprietario: «rimuoviamo anche lo studio… così tutto è più fluido»): l'INTERRUTTORE è questa riga.
  //   "js/studio-piatto.js" = i giochi a tutto schermo, senza pubblico, podi e telecamera (per tutti; nessuno scarica lo studio);
  //   "js/studio.js" = lo studio del game show di prima (non è cancellato: per riaccenderlo basta rimettere questo nome).
  pezzo("studio", "js/studio-piatto.js");   // (in comune: Ruota, Balla, Prezzo, Linea del tempo, Nomi Cose e Città, Patata, Parola d'ordine)
  pezzo("emoji", "data/emoji-tutte.js");   // 😀 l'elenco di tutte le emoji dei gettoni con le parole italiane per cercarle: solo quando si apre la scelta
  pezzo("numeri", "js/numeri-pagina.js");   // 📊 la pagina dei numeri: solo quando IL PAPPONE la apre (js/cuore/numeri.js)
  pezzo("avatar-a", "js/omino-a.js js/omino-a-pezzi.js");   // gli avatar «illustrati» (strada A): solo per chi li vede (AVATAR_A in core.js)
  pezzo("timeline", "data/eventi-storia.js data/eventi-invenzioni.js data/eventi-calcio.js data/eventi-rap.js data/eventi-cinema.js data/eventi-musica.js data/eventi-tv.js data/eventi-giochi.js data/eventi-sport.js data/eventi-italia.js data/linea-foto.js js/games/timeline.js", "studio");
  pezzo("asta", "data/asta-icone.js data/asta-fanta.js data/nomi-giusti.js data/fanta-quotazioni.js data/fanta-statistiche.js data/fanta-squadre.js data/fanta-numeri.js data/fanta-altezze.js data/fanta-ruoli.js data/fanta-aspetto.js data/fanta-ids.js data/fanta-facce-bot.js data/fanta-aspetto-pid.js data/fanta-campo.js data/fanta-moduli.js data/album-oggi.js data/album-arrivi.js data/album-copertine.js data/album-citta.js js/asta-sala-arte.js js/asta-stadio-arte.js js/asta-maglie.js js/asta-calciatori.js js/album-scudetti.js js/album-sfondi.js js/games/asta.js");   // L'Asta e la Mini Asta Fantacalcio: il gioco e quello che serve alla Mini Asta
  pezzo("asta-temi", "data/asta-carte.js data/asta-rapina.js data/asta-scuderia.js data/asta-naufraghi.js js/asta-zombie.js js/asta-zombie-vista.js", "asta");   // 🔨 (19 dic 2026, per chi arriva da TikTok) i temi de L'Asta (Zombie, Colpo in Banca…) e il loro racconto: si scaricano solo quando si apre L'Asta (PEZZO_DEL_GIOCO nel kit), la Mini Asta non li scarica più
  // 📦 (25 dic 2026) la storia di ogni tema de L'Asta: arriva solo quando il tema si sceglie o si gioca (caricaTema in js/games/asta.js). I temi in prova hanno qui anche le carte
  pezzo("asta-vecchi", "data/asta-pizza.js data/asta-panino.js data/asta-supereroi.js data/asta-appuntamento.js data/asta-giardino.js data/asta-vacanza.js data/asta-coinquilino.js data/asta-calcetto.js data/asta-palestra.js data/asta-capodanno.js data/asta-universita.js data/asta-roadtrip.js data/asta-playstation.js data/asta-halloween.js data/asta-natale.js data/asta-matrimonio.js data/asta-gita.js data/asta-trasloco.js data/asta-karaoke.js data/asta-campeggio.js data/asta-reality.js data/asta-tempo.js", "asta-temi");   // 💤 i temi col voto di una volta: nascosti a tutti, non li scarica nessuno (li chiedono solo le prove)
  pezzo("asta-t-zombie", "data/asta-zombie.js", "asta-temi");
  pezzo("asta-t-rapina", "data/asta-rapina-frasi.js", "asta-temi");
  pezzo("asta-t-scuderia", "data/asta-scuderia-frasi.js", "asta-temi");
  pezzo("asta-t-naufraghi", "data/asta-naufraghi-frasi.js", "asta-temi");
  pezzo("asta-t-superpoteri", "data/asta-superpoteri.js data/asta-superpoteri-frasi.js", "asta-temi");
  pezzo("asta-t-pirati", "data/asta-pirati.js data/asta-pirati-frasi.js", "asta-temi");
  pezzo("asta-t-gladiatori", "data/asta-gladiatori.js data/asta-gladiatori-frasi.js", "asta-temi");
  pezzo("asta-t-marte", "data/asta-marte.js data/asta-marte-frasi.js", "asta-temi");
  pezzo("asta-t-dinosauri", "data/asta-dinosauri.js data/asta-dinosauri-frasi.js", "asta-temi");
  pezzo("asta-t-farwest", "data/asta-farwest.js data/asta-farwest-frasi.js", "asta-temi");
  pezzo("asta-t-villa", "data/asta-villa.js data/asta-villa-frasi.js", "asta-temi");
  pezzo("asta-t-drago", "data/asta-drago.js data/asta-drago-frasi.js", "asta-temi");
  pezzo("asta-t-casastregata", "data/asta-casastregata.js data/asta-casastregata-frasi.js", "asta-temi");
  pezzo("asta-2017", "data/fanta-2017.js data/album-2017.js");   // 📅 la Serie A 2017-18 della Mini Asta: solo quando chi tiene la partita sceglie quella stagione
  pezzo("asta-2022", "data/fanta-2022.js data/album-2022.js");   // 📅 la Serie A 2022-23 (come sopra: solo se si sceglie quella stagione)
  pezzo("asta-2018", "data/fanta-2018.js data/album-2018.js");   // 📅 la Serie A 2018-19 (solo se si sceglie quella stagione)
  pezzo("asta-2015", "data/fanta-2015.js data/album-2015.js");   // 📅 la Serie A 2015-16 (solo se si sceglie quella stagione)
  pezzo("asta-2016", "data/fanta-2016.js data/album-2016.js");   // 📅 la Serie A 2016-17 (solo se si sceglie quella stagione)
  pezzo("asta-2020", "data/fanta-2020.js data/album-2020.js");   // 📅 la Serie A 2020-21 (solo se si sceglie quella stagione)
  pezzo("asta-2021", "data/fanta-2021.js data/album-2021.js");   // 📅 la Serie A 2021-22 (solo se si sceglie quella stagione)
  pezzo("asta-2019", "data/fanta-2019.js data/album-2019.js");   // 📅 la Serie A 2019-20 (solo se si sceglie quella stagione)
  pezzo("asta-2023", "data/fanta-2023.js data/album-2023.js");   // 📅 la Serie A 2023-24 (solo se si sceglie quella stagione)
  pezzo("asta-2024", "data/fanta-2024.js data/album-2024.js");   // 📅 la Serie A 2024-25 (solo se si sceglie quella stagione)
  pezzo("asta-2025", "data/fanta-2025.js data/album-2025.js");   // 📅 la Serie A 2025-26 (solo se si sceglie quella stagione)
  pezzo("asta-superlega", "data/fanta-superlega-2026.js data/fanta-superlega-squadre.js");   // 🌍 le Grandi d'Europa (nome provvisorio) della Mini Asta: solo se si sceglie quel modo (il file lo fa la chat dei dati, ramo superlega)
  pezzo("asta-nazionali", "data/fanta-nazionali-2026.js data/fanta-nazionali-squadre.js");   // 🌐 le 20 nazionali della Mini Asta (in prova, solo IL PAPPONE): si scarica solo scegliendo «Nazionali»
  pezzo("nomicose", "data/ncc-categorie.js js/games/nomicoseecitta.js", "studio");

  pezzo("impostore", "data/impostore-parole.js js/games/impostore.js");
  pezzo("sipero", "data/sipero-carte.js js/games/sipero.js");
  pezzo("scalinata", "js/games/scalinata.js");
  pezzo("horto", "js/games/horto.js");
  pezzo("pendolo", "js/games/pendolo.js");
  pezzo("patata", "data/patata-categorie.js js/games/patata.js", "studio");
  pezzo("hockey", "js/games/hockey.js");
  pezzo("tris", "js/games/tris.js", "scopa");   // (le frasi durante la partita stanno in scopa.js: SGChiacchiere)
  pezzo("trisgigante", "js/games/trisgigante.js");
  pezzo("drop4", "js/games/drop4.js", "scopa");
  pezzo("navale", "js/games/navale.js", "scopa");
  pezzo("tavolo", "js/tavolo-viola.js");   // 🟣 il tavolo viola (panno, noce e filo d'ottone) in comune: Scopa, Scopa a coppie, Scopone, Black Jack e Poker
  pezzo("scopa", "data/scopa-battute.js js/games/scopa.js", "tavolo");   // (anche le carte, la musica e le frasi per gli altri giochi)
  pezzo("scopa2", "js/games/scopa2.js", "scopa");
  pezzo("scopone", "js/games/scopone.js", "scopa");
  pezzo("blackjack", "js/games/blackjack.js", "tavolo");
  pezzo("poker", "js/games/poker.js", "blackjack");   // (il tavolo e le fiches del Black Jack)
  pezzo("ruota", "data/ruota-frasi.js data/ruota-nuove-a.js data/ruota-nuove-b.js data/ruota-nuove-c.js data/ruota-nuove-d.js data/ruota-speciali.js js/games/ruota.js", "studio");
  pezzo("ordine", "data/ordine-parole.js js/games/ordine.js", "studio");
  pezzo("scarabocchio", "js/games/scarabocchio.js");
  pezzo("taboo", "data/taboo-carte.js js/games/taboo.js");
  pezzo("balla", "data/balla-domande.js data/balla-finale.js js/games/balla.js", "studio");
  pezzo("calciobiliardo", "js/games/calciobiliardo.js", "scopa");
  pezzo("pallamatta", "js/games/pallamatta.js");
  pezzo("biliardo", "js/games/biliardo-fisica.js js/games/biliardo-disegno.js js/games/biliardo.js");   // 🎱 Biliardo, palla 8 (4 dic 2026, ramo biliardo)
  pezzo("garapesca", "js/games/garapesca.js");   // (la pesca, js/pesca.js, resta nel file principale: serve anche alla città)
  pezzo("lanterne", "js/games/lanterne.js");
  pezzo("lunghezza", "data/lunghezza-scale.js data/lunghezza-parole.js js/games/lunghezza.js");
  pezzo("chidinoi", "data/chidinoi-1.js data/chidinoi-2.js data/chidinoi-3.js data/chidinoi-4.js data/chidinoi-5.js js/chidinoi-arte.js js/chidinoi-foto.js js/games/chidinoi.js");
  pezzo("prezzo", "data/prezzo-1.js data/prezzo-2.js data/prezzo-3.js data/prezzo-4.js data/prezzo-5.js data/prezzo-6.js data/prezzo-7.js data/prezzo-foto.js js/games/prezzo-disegni.js js/games/prezzo-scena.js js/games/prezzo.js js/games/prezzo-premi-piu.js js/games/prezzo-premi-a.js js/games/prezzo-premi-b.js js/games/prezzo-premi-c.js js/games/prezzo-premi-d.js js/games/prezzo-premi-e.js", "studio");
  pezzo("unaparola", "data/unaparola-parole.js js/games/unaparola.js");
  pezzo("dadoveviene", "data/dadoveviene-paesi.js data/dadoveviene-carte.js js/games/dadoveviene.js");
  pezzo("memata", "data/memata.js js/games/memata.js");
  pezzo("muro", "data/muro-domande.js js/games/muro.js");   // 🧱 Il Muro (10 nov 2026)
  pezzo("pecoranera", "data/pecoranera-domande.js js/games/pecoranera.js");   // 🐑 Pecora Nera (26 nov 2026)
  pezzo("tombola", "data/tombola-smorfia-napoletana.js data/tombola-smorfia-bambini.js data/tombola-smorfia-calcio.js data/tombola-smorfia-film.js data/tombola-nonno.js js/games/tombola-voce.js js/games/tombola.js");   // 🧺 Tombola (4 dic 2026)
  pezzo("arena", "js/games/arena-motore.js js/games/arena-racconto.js data/arena-frasi.js js/games/arena-famosi.js js/games/arena.js");   // 🏟️ L'Arena (2 dic 2026, ramo arena)
  pezzo("stima", "data/stima-domande.js data/stima-gruppo.js js/games/stima.js");   // 🎯 Indovina il Numero (4 dic 2026, crea-gioco.js)
  pezzo("quiz", "data/quiz-domande.js data/quiz-smista.js data/quiz-abbina.js js/games/quiz.js");   // 💡 Il Quiz (4 dic 2026, crea-gioco.js)
  pezzo("tabellone", "data/tabellone-amici.js js/games/tabellone.js");   // 🎲 Il Tabellone (13 dic 2026, crea-gioco.js)
  pezzo("rime", "data/rime-basi.js data/rime-parole.js js/games/rime.js");   // 🎤 Rime a ritmo (14 dic 2026, crea-gioco.js)

  // ---- 🎬 LA PAGINA DEL GIOCO (4 dic 2026): la frase corta e la durata di ogni gioco, sotto la copertina di «Come giocate?» ----
  // Scritte a mano (non sono nelle SCHEDE: le schede le rifà il programma). La frase: una riga o due, cosa si fa, per chi gioca,
  // mai nomi di giochi o marchi di altri. La durata: quanto dura di solito una partita («⏱ 15 min»). Un gioco senza riga qui
  // mostra la sua descrizione e niente durata. Un gioco nuovo: aggiungi la sua riga.
  SG.presenta({
    timeline:        ["Metti ogni carta al suo posto nella storia: prima o dopo?", "10 min"],
    asta:            ["Compra all'asta il tuo kit: poi il racconto dice chi ce la fa.", "15 min"],
    astafanta:       ["Compra 5 calciatori veri all'asta, poi guardate la giornata insieme.", "8-15 min"],
    nomicose:        ["Esce una lettera: riempi le categorie, poi votate quali valgono.", "10 min"],
    impostore:       ["Tutti hanno la stessa parola, tranne uno: scoprite chi bluffa.", "10 min"],
    sipero:          ["Costruisci la vita perfetta coi Bonus e rovina quella degli altri.", "15 min"],
    scalinata:       ["Scegli in segreto quanti gradini salire: avanza solo chi è da solo.", "5 min"],
    horto:           ["Frusta a ritmo e dosa l'energia: primo al traguardo.", "2 min"],
    pendolo:         ["Lancia la palla e butta in acqua chi sta sulla trave.", "5 min"],
    patata:          ["Di' una parola e passa la bomba prima che esploda.", "10 min"],
    hockey:          ["Disco al neon: difendi la tua porta e segna in quella di fronte.", "3 min"],
    tris:            ["Allinea tre simboli prima dell'altro.", "2 min"],
    trisgigante:     ["Nove tris in uno: la tua mossa decide dove gioca l'altro.", "5 min"],
    drop4:           ["Fai cadere le pedine e allinea quattro del tuo colore.", "5 min"],
    navale:          ["Nascondi la flotta e affonda quella dell'altro.", "10 min"],
    scopa:           ["Prendi le carte dal tavolo e fai scopa.", "10 min"],
    scopa2v2:        ["La scopa in quattro: tu e il compagno contro due.", "15 min"],
    scopone:         ["Lo scopone a coppie, scientifico o classico.", "15 min"],
    blackjack:       ["Arriva a 21 senza sballare e batti il banco.", "10 min"],
    poker:           ["Texas Hold'em o all'italiana, con le tue Speed Coins.", "15 min"],
    ruota:           ["Gira la ruota, chiama le lettere e indovina la frase.", "15 min"],
    ordine:          ["Un indizio, e la squadra trova le parole.", "10 min"],
    scarabocchio:    ["Uno disegna, gli altri indovinano: più in fretta, più punti.", "10 min"],
    taboo:           ["Spiega la parola senza dire quelle vietate.", "15 min"],
    balla:           ["Inventa una balla credibile e scova la notizia vera.", "15 min"],
    calciobiliardo:  ["Tira il disco come una fionda, colpisci la palla e fai gol.", "5 min"],
    pallamatta:      ["Spara la pallina sui pioli e fai scoppiare gli arancioni.", "5 min"],
    biliardo:        ["Mira col dito, dosa la forza e manda le palle in buca.", "10 min"],
    garapesca:       ["Tutti nello stesso laghetto: vince chi pesca più chili.", "5 min"],
    lunghezza:       ["Trova il bersaglio sulla scala: indovina cosa pensano gli amici.", "10 min"],
    chidinoi:        ["A turno uno è sotto torchio: vince chi la pensa come gli amici.", "15 min"],
    prezzo:          ["Quanto costa? Chi ci va più vicino vince, come in TV.", "15 min"],
    unaparola:       ["Un indizio a testa: quelli uguali si cancellano.", "10 min"],
    dadoveviene:     ["Da che paese viene questo piatto? Hai tre tentativi.", "10 min"],
    memata:          ["Scrivi la battuta sul meme: vince chi fa ridere di più.", "10 min"],
    muro:            ["Uno risponde, il compagno scommette le palline sul muro.", "15 min"],
    pecoranera:      ["Scrivi la risposta più scontata: vince chi la pensa come il gregge.", "10 min"],
    tombola:         ["Le cartelle sul telefono, il cartellone e la smorfia.", "15 min"],
    arena:           ["24 sfidanti su un'isola: fate le coppie e guardate chi resta.", "10 min"],
    stima:           ["Spara il tuo numero: vince chi ci va più vicino.", "10 min"],
    quiz:            ["Rispondi in fretta e manda i poteri agli amici.", "10 min"],
    tabellone:       ["Tira il dado e scopri chi beve", "60 min"],
    rime:            ["Improvvisa in rima sulla base", "5 min"]
  });

  // ---- i giochi IN PROVA (scritti a mano, fuori dalle schede) ----
  // La tessera la vedono solo questi account; gli altri entrano lo stesso se invitati (link, codice, Sala).
  // Sta qui e non nel gioco perché il codice del gioco arriva solo al primo tocco: prima la tessera si vedeva a tutti
  // (Lanterne, chat di Mario De Viva, 5 nov 2026; la stessa lista è in AMMESSI di js/games/lanterne.js).
  var IN_PROVA = { lanterne: ["IL PAPPONE", "GAY", "MARIO"] };
  (function () {
    var st = document.createElement("style");
    st.textContent = Object.keys(IN_PROVA).map(function (id) { return 'html:not(.sg-prova-' + id + ') [data-gioco="' + id + '"]{display:none!important}'; }).join("\n");
    (document.head || document.documentElement).appendChild(st);
    function nome() { try { var p = window.SGNube && SGNube.profilo && SGNube.profilo(); return String((p && p.nome) || "").trim().toUpperCase(); } catch (e) { return ""; } }
    function aggiorna() { var n = nome(); Object.keys(IN_PROVA).forEach(function (id) { document.documentElement.classList.toggle("sg-prova-" + id, !!window.LT_PROVA || IN_PROVA[id].indexOf(n) >= 0); }); }
    aggiorna(); setInterval(aggiorna, 1500);
  })();

  // ---- le SCHEDE (fatte da elenco-giochi.js: non toccarle a mano) ----
  // >>> SCHEDE
  scheda("timeline", "timeline", {"riprende":true,"riserva":true,"nome":"La Linea del Tempo","icona":"📜","descrizione":"Metti gli avvenimenti nell'ordine giusto e sfida gli amici a punti.","giocatoriMin":1,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Vi passate il telefono, uno alla volta","amici":true}],"giocatoriMax":10,"postiOnline":10,"ritardatari":"turno","difficolta":2});
  scheda("asta", "asta-temi", {"nome":"L'Asta","icona":"🔨","descrizione":"Compra all'asta quello che ti serve contro gli zombie, in banca, al Gran Premio o su un'isola: il racconto dirà chi ce la fa.","giocatoriMin":2,"provaDaSolo":true,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"In mezzo al tavolo: ognuno tocca il suo gettone","amici":true}],"giocatoriMax":10,"postiOnline":10,"ritardatari":"partita","riprende":true,"riserva":true,"difficolta":3});
  scheda("astafanta", "asta", {"nome":"Mini Asta del Fanta","icona":"⚽","descrizione":"Compra all'asta 5 calciatori veri di Serie A, poi gioca la giornata: vince chi fa più fantapunti.","giocatoriMin":2,"provaDaSolo":true,"modi":[{"modo":"trova","icona":"🔎","nome":"Trova la partita","sotto":"Si gioca subito in 4 con chi c'è · 8 min","diretto":true,"primo":true,"min":1},{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"In mezzo al tavolo: ognuno tocca il suo gettone","amici":true},{"modo":"bot","icona":"🤖","nome":"Gioca coi Bot","sotto":"Tu contro 3 Bot, subito","min":1}],"giocatoriMax":12,"postiOnline":12,"ritardatari":"partita","riprende":true,"riserva":true,"difficolta":3,"provaAlbo":{},"provaAlbum":{"suoni":{"presi":false,"b":{},"ultimo":{},"prima":{},"vibra":0},"cat":{"s":null,"lista":null,"palco":null,"ind":null,"sez":[],"coda":[],"raf":0,"vicino":null,"lontano":null,"fermo":0,"festeggia":false,"att":-1,"apre":false,"col":4,"fw":80,"gap":7},"PK_GIORNO":10,"speciali":{"rara":"viola","ex":"nero"},"img":{"cartella":"carte/album/","copertina":"copertina-stadio","pacchetto":true,"pacchettiStagione":[],"festa":["Napoli","Roma","Lazio","Atalanta","Bologna","Cagliari","Como","Fiorentina","Frosinone","Genoa","Inter","Juventus","Lecce","Milan","Monza","Parma","Sassuolo","Torino","Udinese","Venezia"]},"colori":{"2015-16":"#e03a3a","2016-17":"#f27a1c","2017-18":"#8cc63f","2018-19":"#22a35a","2019-20":"#12b5a6","2020-21":"#22c3e6","2021-22":"#3d8bf0","2022-23":"#2340b8","2023-24":"#d23ad0","2024-25":"#ff6fa5","2025-26":"#9a1d3f","oggi":"#4a6274"},"busti":{}}});
  scheda("nomicose", "nomicose", {"nome":"Nomi, Cose e Città","icona":"✍️","descrizione":"Esce una lettera, riempi le categorie con parole che iniziano così, poi votate insieme quali valgono.","giocatoriMin":2,"giocatoriMax":10,"postiOnline":10,"riprende":true,"riserva":true,"ritardatari":"turno","difficolta":2,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Vi passate il telefono: scrive uno alla volta","amici":true}]});
  scheda("impostore", "impostore", {"nome":"L'Infiltrato","ricordaGente":true,"icona":"🕵️","tema":"oro","descrizione":"Il gioco dell'infiltrato: tutti hanno la stessa parola tranne uno, e forse qualcuno ne ha una simile. Scoprite chi bluffa prima che la faccia franca.","giocatoriMin":3,"giocatoriMax":10,"difficolta":2,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Vi passate il telefono e guardate la parola in segreto","amici":true}],"postiOnline":10,"ritardatari":"mano","riprende":true,"riserva":true});
  scheda("sipero", "sipero", {"tema":"oro","nome":"Una Vita Perfetta… Quasi","icona":"🤨","descrizione":"Costruite la vita perfetta a colpi di Bonus… e rovinate quella degli altri coi Malus. Il giudice sceglie chi vince.","giocatoriMin":3,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Vi passate il telefono: le carte restano segrete","amici":true}],"giocatoriMax":10,"postiOnline":10,"ritardatari":"turno","riprende":true,"riserva":true,"difficolta":2});
  scheda("scalinata", "scalinata", {"riprende":true,"riserva":true,"ritardatari":"partita","nome":"La Scalinata","tema":"oro","icona":"🪜","descrizione":"Tutti sulla scala, fino a 8: scegli in segreto quanti gradini salire. Avanza solo chi sceglie un numero che nessun altro ha scelto. Primo in cima, vince.","giocatoriMin":1,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Da 1 a 8, anche con i Bot: vi passate il telefono","amici":true}],"giocatoriMax":8,"postiOnline":8,"difficolta":2});
  scheda("horto", "horto", {"modi":[{"modo":"bot","icona":"🤖","nome":"Contro i Bot","sotto":"Corri da solo contro i cavalli dei Bot"}],"nome":"Al Galoppo!","icona":"🐎","descrizione":"Corsa di cavalli: frusta a ritmo per accelerare, ma occhio all'energia! Contro i bot o online, ognuno dal suo telefono.","giocatoriMin":1,"giocatoriMax":1,"difficolta":1,"etichettaGiocatori":"👥 1–8 giocatori","postiOnline":8,"riprende":true,"ritardatari":"partita"});
  scheda("pendolo", "pendolo", {"modi":[{"modo":"bot","icona":"🎯","nome":"Da solo","sotto":"Contro i Bot: lanci tu o schivi sulla trave"}],"nome":"Palla a Pendolo","icona":"🎯","descrizione":"Mira e lancia la palla-pendolo per buttare in acqua chi sta sulla trave. Da solo contro i Bot, oppure online: uno lancia, gli altri scappano e saltano.","giocatoriMin":1,"giocatoriMax":1,"difficolta":1,"etichettaGiocatori":"👥 1–4 giocatori","postiOnline":4,"riprende":true,"ritardatari":"partita"});
  scheda("patata", "patata", {"nome":"La Patata Bollente","icona":"💣","descrizione":"Esce una categoria: dici una parola a voce e lanci la bomba a chi vuoi. A chi scade il tempo, esplode! Si va avanti finché ne resta uno.","giocatoriMin":2,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Vi passate il telefono con la bomba!","amici":true}],"giocatoriMax":10,"postiOnline":10,"ritardatari":"partita","riprende":true,"riserva":true,"difficolta":2});
  scheda("hockey", "hockey", {"nome":"Air Hockey","icona":"🏒","descrizione":"Air hockey al neon: sfida il Bot (Facile, Medio o Difficile) o un amico sullo stesso telefono. Colpisci il disco col dito e segna nella porta di fronte.","giocatoriMin":1,"giocatoriMax":2,"difficolta":2,"etichettaGiocatori":"🤖 Contro il Bot · 👥 in due","modi":[{"modo":"bot","icona":"🤖","nome":"Contro il Bot","sotto":"Facile, Medio o Difficile"},{"modo":"due","icona":"👥","nome":"In due su questo telefono","sotto":"Uno da una parte, uno dall'altra: si gioca insieme","amici":true}]});
  scheda("tris", "tris", {"tema":"oro","nome":"Tris","icona":"⭕","descrizione":"Il filetto classico: allinea tre simboli. Da solo contro il Bot, in due sullo stesso telefono o online. C'è anche il Tris che sparisce!","giocatoriMin":1,"giocatoriMax":6,"difficolta":1,"postiOnline":2,"riprende":true,"ritardatari":"partita","modi":[{"modo":"bot","icona":"🤖","nome":"Contro il Bot","sotto":"Giochi da solo"},{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"In due (o di più: chi vince resta)","amici":true}]});
  scheda("trisgigante", "trisgigante", {"tema":"oro","nome":"Tris Gigante","icona":"❌","descrizione":"Nove tris dentro un tris: la casella che scegli decide dove gioca l'altro. Contro il Bot, in due sullo stesso telefono o online.","giocatoriMin":1,"giocatoriMax":6,"difficolta":2,"postiOnline":2,"riprende":true,"ritardatari":"partita","modi":[{"modo":"bot","icona":"🤖","nome":"Contro il Bot","sotto":"Giochi da solo"},{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"In due (o di più: chi vince resta)","amici":true}]});
  scheda("drop4", "drop4", {"tema":"oro","nome":"Quattro in Fila","icona":"🔴","descrizione":"Quattro in fila a gravità: fai cadere le pedine in colonna e allinea quattro dello stesso colore. Contro il Bot, in due o online.","giocatoriMin":1,"giocatoriMax":2,"difficolta":2,"postiOnline":2,"riprende":true,"ritardatari":"partita","modi":[{"modo":"bot","icona":"🤖","nome":"Contro il Bot","sotto":"Giochi da solo"},{"modo":"telefono","icona":"📱","nome":"In due su questo telefono","sotto":"Vi passate il telefono a ogni mossa","amici":true}]});
  scheda("navale", "navale", {"nome":"Battaglia Navale","icona":"🚢","descrizione":"La battaglia navale classica: sistemi la tua flotta e affondi quella dell'avversario. Contro il Bot o online, uno contro uno.","giocatoriMin":1,"giocatoriMax":1,"difficolta":2,"etichettaGiocatori":"👥 1–2 giocatori","postiOnline":2,"tema":"oro","riprende":true,"ritardatari":"partita","modi":[{"modo":"bot","icona":"🤖","nome":"Contro il Bot","sotto":"Giochi da solo contro il Bot"}]});
  scheda("scopa", "scopa", {"nome":"Scopa","icona":"🃏","tema":"oro","descrizione":"Il classico gioco di carte napoletane: prendi le carte del tavolo e fai scopa. In due o in tre, contro il Bot o online, ognuno dal suo telefono.","giocatoriMin":1,"giocatoriMax":2,"difficolta":3,"etichettaGiocatori":"👥 1–3 giocatori","inTre":true,"postiOnline":2,"riprende":true,"ritardatari":"partita","modi":[{"modo":"bot","icona":"🤖","nome":"Contro il Bot","sotto":"Giochi da solo"},{"modo":"bot3","icona":"🃏","nome":"In tre contro due Bot","sotto":"Ognuno per sé: tu e due Bot"}]});
  scheda("scopa2v2", "scopa2", {"nome":"Scopa 2 vs 2","icona":"🃏","tema":"oro","descrizione":"La Scopa a squadre, in quattro al tavolo: tu e il tuo compagno contro due. Contro i Bot o online, ognuno dal suo telefono (i posti vuoti li fanno i Bot).","giocatoriMin":1,"giocatoriMax":1,"difficolta":3,"etichettaGiocatori":"👥 1–4 giocatori","postiOnline":4,"riprende":true,"riserva":true,"ritardatari":"partita","modi":[{"modo":"bot","icona":"🤖","nome":"Contro i Bot","sotto":"Tu e un Bot contro due Bot"}]});
  scheda("scopone", "scopone", {"nome":"Scopone","icona":"🃏","tema":"oro","descrizione":"Lo scopone in quattro, a coppie: tu e il tuo compagno contro due avversari. Scientifico o classico, contro i Bot o online, ognuno dal suo telefono (i posti vuoti li fanno i Bot).","giocatoriMin":1,"giocatoriMax":1,"difficolta":3,"etichettaGiocatori":"👥 1–4 giocatori","postiOnline":4,"riprende":true,"riserva":true,"modi":[{"modo":"bot","icona":"🤖","nome":"Contro i Bot","sotto":"Tu e un Bot contro due Bot"}]});
  scheda("blackjack", "blackjack", {"nome":"Black Jack","icona":"🃏","descrizione":"Il 21 contro il banco: punta le monete, chiedi carta o stai, raddoppia e dividi. Carte francesi vere, 6 mazzi. Da 1 a 10 giocatori.","giocatoriMin":1,"giocatoriMax":10,"difficolta":2,"postiOnline":10,"tema":"oro","ritardatari":"mano","riprende":true,"riserva":true,"modi":[{"modo":"locale","icona":"📱","nome":"Su questo telefono","sotto":"Da soli contro il banco, o insieme passandovi il telefono","amici":true}]});
  scheda("poker", "poker", {"nome":"Poker","icona":"♠️","tema":"oro","descrizione":"Texas Hold'em o Poker all'italiana con le carte francesi, contro i Bot o online. Si gioca con le tue Speed Coins.","giocatoriMin":1,"giocatoriMax":1,"difficolta":3,"etichettaGiocatori":"👥 2–10 giocatori","postiOnline":10,"ritardatari":"mano","riprende":true,"riserva":true,"modi":[{"modo":"bot","icona":"🤖","nome":"Contro i Bot","sotto":"Tu e i Bot al tavolo"}]});
  scheda("ruota", "ruota", {"nome":"La Ruota Fortunata","icona":"🎡","descrizione":"Gira la ruota, chiama le consonanti, compra le vocali e indovina la frase! Come in TV: si comincia con la frase lampo, prima di ogni manche due giochi veloci (uno a tema: GiraMondo, animali, canzoni, feste, libri; poi la frase lampo), la manche del CruciRuota, Raddoppia, 3 spicchi Express, Mistero e il giro veloce. Dopo ogni manche scegliete voi se continuare o finire: vince chi ha più soldi. Più di 7.000 frasi, e potete metterci le vostre!","giocatoriMin":1,"giocatoriMax":4,"difficolta":2,"etichettaGiocatori":"👥 1–4 giocatori","postiOnline":4,"riprende":true,"ritardatari":"partita","riserva":true,"modi":[{"modo":"bot","icona":"🤖","nome":"Contro i Bot","sotto":"Tu contro i Bot, come in TV"},{"modo":"telefono","icona":"📱","nome":"Sullo stesso telefono","sotto":"Da 2 a 4, tutti davanti allo stesso schermo","min":2,"amici":true}]});
  scheda("ordine", "ordine", {"nome":"Parole in Codice","icona":"🕵️","descrizione":"Il capo dà un indizio (una parola, o un nome come SAN GENNARO), la squadra trova le sue parole sul tabellone. Occhio alla parola nera! A 2 o 3 squadre, o in pochi contro il Bot, ognuno dal suo telefono.","giocatoriMin":2,"giocatoriMax":12,"difficolta":2,"etichettaGiocatori":"👥 2–12 giocatori","postiOnline":12,"ritardatari":"subito","modi":[{"modo":"prova","icona":"🧪","nome":"Prova da solo","sotto":"Solo per te: tu e un Bot contro due Bot","soloPer":"IL PAPPONE"}],"soloOnline":true,"riprende":true,"riserva":true});
  scheda("scarabocchio", "scarabocchio", {"tema":"oro","nome":"Disegna e Indovina","icona":"🎨","descrizione":"Uno disegna una parola segreta, gli altri la indovinano scrivendo in chat: prendi tanti punti quanti secondi mancano. Si gioca online, ognuno dal suo telefono. Da 2 a 10.","giocatoriMin":2,"giocatoriMax":10,"difficolta":1,"postiOnline":10,"riprende":true,"riserva":true,"ritardatari":"turno","modi":[],"soloOnline":true,"etichettaGiocatori":"🔗 Online · 2–10"});
  scheda("taboo", "taboo", {"nome":"Taboo","icona":"🤐","tema":"oro","descrizione":"Spiega la parola senza dire quelle vietate! Su un telefono solo che passa di mano, o online ognuno col suo. Anche in tre round: spiega, una parola sola, mimo.","giocatoriMin":4,"giocatoriMax":16,"difficolta":1,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Chi spiega tiene il telefono, un avversario guarda e preme BUZZ","amici":true,"min":4}],"postiOnline":16,"ritardatari":"partita","riprende":true,"riserva":true});
  scheda("balla", "balla", {"nome":"La Balla Colossale","icona":"🤥","descrizione":"Notizie vere ma incredibili, con un pezzo mancante. Inventate una balla credibile e scovate quella vera in mezzo alle vostre!","giocatoriMin":3,"giocatoriMax":8,"postiOnline":8,"riprende":true,"riserva":true,"ritardatari":"turno","difficolta":2,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Vi passate il telefono per scrivere e votare","amici":true}]});
  scheda("calciobiliardo", "calciobiliardo", {"nome":"Calcio a Dischi","icona":"⚽","descrizione":"Il calcio coi dischi: tiri indietro un calciatore come una fionda, colpisci la palla e fai gol. In 1 contro 1 o a squadre fino a 2 contro 2, anche coi Bot: contro il Bot, sullo stesso telefono o online.","giocatoriMin":1,"giocatoriMax":4,"difficolta":2,"postiOnline":2,"aSquadre":4,"riprende":true,"ritardatari":"partita","modi":[{"modo":"bot","icona":"🤖","nome":"Contro il Bot","sotto":"Giochi da solo"},{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"In due, o a squadre fino a 4, anche coi Bot","amici":true}]});
  scheda("pallamatta", "pallamatta", {"nome":"Palla Matta","icona":"🔴","descrizione":"Spara la pallina dall'alto e falla rimbalzare sui pioli: fai scoppiare tutti gli arancioni con 10 palline. Livelli, poteri e la febbre finale!","giocatoriMin":1,"giocatoriMax":4,"difficolta":2,"postiOnline":4,"riprende":true,"ritardatari":"partita","modi":[{"modo":"solo","icona":"🎯","nome":"Da solo","sotto":"I livelli, uno dopo l'altro","diretto":true,"min":1},{"modo":"amici","icona":"📱","nome":"Sfida su questo telefono","sotto":"Da 2 a 4: un tiro a testa, vi passate il telefono","amici":true,"min":2}]});
  scheda("biliardo", "biliardo", {"tema":"oro","nome":"Biliardo","icona":"🎱","descrizione":"Palla 8, 9 o 10 sul tavolo viola: mira col dito, dosa la forza, metti l'effetto. Contro il Bot, in due sullo stesso telefono o online.","giocatoriMin":1,"giocatoriMax":8,"difficolta":2,"postiOnline":2,"riprende":true,"ritardatari":"partita","modi":[{"modo":"bot","icona":"🤖","nome":"Contro il Bot","sotto":"Giochi da solo"},{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"In due (o di più: chi vince resta)","amici":true}]});
  scheda("garapesca", "garapesca", {"nome":"Gara di Pesca","icona":"🎣","tema":"oro","descrizione":"Tutti nello stesso laghetto, ognuno dal suo telefono: in pochi minuti vince chi pesca più chili!","giocatoriMin":2,"giocatoriMax":8,"difficolta":1,"postiOnline":8,"ritardatari":"partita","riprende":true,"modi":[],"soloOnline":true});
  scheda("lanterne", "lanterne", {"nome":"Lanterne","icona":"🏮","senzaSala":true,"descrizione":"Una notte al palazzo: gli ospiti fanno i compiti, le ombre spengono le lanterne. Scoprite chi sono e votatele fuori.","giocatoriMin":4,"giocatoriMax":10,"difficolta":2,"modi":[],"soloOnline":true,"postiOnline":10,"ritardatari":"partita","riprende":true,"riserva":false});
  scheda("lunghezza", "lunghezza", {"nome":"Stessa Lunghezza d'Onda","icona":"📡","descrizione":"Il sensitivo sa dov'è il bersaglio sulla scala, gli altri muovono la lancetta per trovarlo. Indovina cosa pensano i tuoi amici!","giocatoriMin":2,"giocatoriMax":16,"difficolta":1,"modi":[{"modo":"telefono","icona":"📱","nome":"Sullo stesso telefono","sotto":"Il telefono in mezzo al tavolo, tutti intorno","amici":true,"min":2}],"postiOnline":16,"riprende":true,"riserva":true,"ritardatari":"turno"});
  scheda("chidinoi", "chidinoi", {"nome":"Chi di Noi?","icona":"🫵","descrizione":"A turno uno di voi è sotto torchio, in 20 posti buffi: scegliete l'immagine giusta per lui, scrivete la battuta, disegnate su di lui. Vince chi la pensa come gli amici!","giocatoriMin":3,"giocatoriMax":10,"difficolta":1,"modi":[],"soloOnline":true,"postiOnline":10,"riprende":true,"riserva":true});
  scheda("prezzo", "prezzo", {"nome":"Indovina il Prezzo","icona":"🏷️","descrizione":"Quanto costa? Come nel programma della TV: l'Offerta col sipario, i giochi a premi, la Ruota del 100 e la Vetrina finale. Oppure solo il prezzo, un oggetto dopo l'altro. Ognuno dal suo telefono, tutti insieme.","giocatoriMin":2,"giocatoriMax":8,"difficolta":2,"postiOnline":8,"riprende":true,"riserva":true,"ritardatari":"turno","modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Da 2 a 8, a turno","amici":true,"min":2},{"modo":"bot","icona":"🤖","nome":"Contro il Bot","sotto":"Tu contro 3 Bot, come in TV","min":1,"diretto":true}]});
  scheda("unaparola", "unaparola", {"nome":"Una Parola Sola","icona":"☝️","tema":"oro","descrizione":"Uno indovina, gli altri scrivono di nascosto un indizio di una parola sola. Ma gli indizi uguali si cancellano!","giocatoriMin":3,"giocatoriMax":10,"difficolta":1,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Vi passate il telefono: chi indovina non guarda","amici":true,"min":3}],"postiOnline":10,"ritardatari":"turno","riprende":true,"riserva":true});
  scheda("dadoveviene", "dadoveviene", {"nome":"Indovina il Paese","icona":"🍹","tema":"oro","descrizione":"Esce la foto di un piatto o di un drink da tutto il mondo: da che paese viene? Tre tentativi, con distanza e direzione.","giocatoriMin":1,"giocatoriMax":10,"difficolta":2,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Un telefono in mezzo al tavolo: si discute e si risponde insieme","amici":true,"min":1}],"postiOnline":10,"ritardatari":"turno","riprende":true,"riserva":true});
  scheda("memata", "memata", {"nome":"Memata","icona":"😂","descrizione":"Esce un meme famoso coi riquadri vuoti: scrivi il tuo testo, votate i meme degli altri e scoprite chi li ha fatti.","giocatoriMin":2,"giocatoriMax":10,"difficolta":1,"tema":"oro","modi":[],"soloOnline":true,"postiOnline":10,"ritardatari":"turno","riprende":true,"riserva":true});
  scheda("muro", "muro", {"nome":"Il Muro","icona":"🧱","descrizione":"A squadre: uno risponde nella stanza, l'altro scommette le palline sul muro senza vedere la domanda.","giocatoriMin":4,"giocatoriMax":10,"difficolta":2,"tema":"oro","modi":[],"soloOnline":true,"postiOnline":10,"ritardatari":"turno","riprende":true,"riserva":true});
  scheda("pecoranera", "pecoranera", {"nome":"Tutti d'Accordo","icona":"🐑","tema":"oro","descrizione":"Tutti rispondono alla stessa domanda: vince chi scrive la cosa più scontata, come il resto del gregge!","giocatoriMin":3,"giocatoriMax":10,"difficolta":1,"provaDaSolo":true,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Vi passate il telefono: ognuno scrive di nascosto","amici":true,"min":3}],"postiOnline":10,"ritardatari":"turno","riprende":true,"riserva":true});
  scheda("tombola", "tombola", {"nome":"Tombola","icona":"🧺","tema":"oro","descrizione":"La tombola di Natale: ognuno con le sue cartelle sul telefono, oppure il cartellone che estrae per le cartelle di carta. Con la smorfia!","giocatoriMin":1,"giocatoriMax":12,"difficolta":1,"modi":[{"modo":"cartellone","icona":"📺","nome":"Il cartellone","sotto":"Questo telefono (o la TV) estrae i numeri: giocate con le cartelle di carta","diretto":true,"min":1}],"postiOnline":12,"ritardatari":"partita","riprende":true,"riserva":true});
  scheda("arena", "arena", {"nome":"L'Arena","icona":"🏟️","tema":"oro","descrizione":"24 sfidanti, un'isola e un solo vincitore: fate le vostre coppie e guardate come va a finire.","giocatoriMin":1,"giocatoriMax":12,"difficolta":1,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Ognuno fa la sua coppia, poi si guarda tutti insieme","amici":true,"min":1}],"postiOnline":12,"ritardatari":"partita","riprende":true,"riserva":true});
  scheda("stima", "stima", {"nome":"Indovina il Numero","icona":"🎯","tema":"oro","descrizione":"Quante volte al minuto batte il cuore di un colibrì? Tutti danno un numero in segreto, poi il numero vero sale: vince chi ci va più vicino.","giocatoriMin":2,"giocatoriMax":10,"difficolta":1,"provaDaSolo":true,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Vi passate il telefono: ognuno dà il suo numero di nascosto","amici":true,"min":2}],"postiOnline":10,"ritardatari":"turno","riprende":true,"riserva":true});
  scheda("quiz", "quiz", {"nome":"Il Quiz","icona":"💡","tema":"oro","descrizione":"Votate la categoria e rispondete tutti insieme: giusta prendi punti, sbagliata li perdi. E intanto mandate i poteri agli amici!","giocatoriMin":2,"giocatoriMax":10,"difficolta":2,"modi":[{"modo":"prova","icona":"🧪","nome":"Prova da solo","sotto":"Solo per te: tu contro 3 Bot, 15 domande","soloPer":"IL PAPPONE","diretto":true}],"soloOnline":true,"postiOnline":10,"ritardatari":"turno","riprende":true,"riserva":true});
  scheda("tabellone", "tabellone", {"nome":"Il Tabellone","icona":"🎲","tema":"oro","descrizione":"Il percorso a caselle da bere: dado, pedine e una sfida per casella","giocatoriMin":2,"giocatoriMax":12,"difficolta":1,"faccine":"tutte","modi":[{"modo":"telefono","icona":"🖥️","nome":"Sul computer","sotto":"Tutti davanti alla TV","amici":true,"min":2}]});
  scheda("rime", "rime", {"nome":"Rime a Ritmo","icona":"🎤","tema":"oro","descrizione":"Una pallina salta a tempo di musica: chiudi la frase sulla parola giusta.","giocatoriMin":1,"giocatoriMax":10,"difficolta":1,"modi":[{"modo":"telefono","icona":"📱","nome":"Su questo telefono","sotto":"Lo appoggiate o ve lo passate","amici":true,"min":1}]});
  // <<< SCHEDE
})();
