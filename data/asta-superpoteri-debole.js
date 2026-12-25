/* =========================================================
   💔 L'ASTA · I SUPERPOTERI · il quarto round alternativo «Il Punto Debole» (25 dic 2026, il proprietario: «del supereroe mi piace sia l'identità segreta
   che il punto debole»). SPENTO: il file non sta in js/elenco-giochi.js e l'interruttore è QUARTO_A_CASO in js/games/asta.js. È una VARIANTE del tema
   superpoteri (variante: "superpoteri"): non si sceglie mai dal ⚙️; se l'interruttore è acceso, chi tiene la partita estrae all'inizio quale dei due
   quarti round si gioca. I primi tre round, le loro frasi e il mondo sono quelli del tema base: va caricato DOPO data/asta-superpoteri-frasi.js.
   A = il punto debole meno grave (non capita quasi mai), C = il più grave (è dappertutto).
   ========================================================= */
(function () {
  "use strict";
  var W = window, base = (W.SG_ASTA_TEMI || []).filter(function (x) { return x.id === "superpoteri"; })[0], M = (W.SG_ASTA_MONDI || {}).superpoteri, F = W.SG_ASTA_SUPERPOTERI;
  if (!base || !M || !F) return;
  function con(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }   // (una copia di a coi pezzi di b)
  var quarto = {
    nome: "Il Punto Debole", icona: "💔",
    A: [
      { nome: "Le Cipolle", emoji: "🧅", f: "cibo" },
      { nome: "L'Ananas sulla Pizza", emoji: "🍍", f: "cibo" },
      { nome: "I Ghiaccioli al Limone", emoji: "🍋" },
      { nome: "Le Cornamuse", emoji: "🎶", f: "suoni" },
      { nome: "I Cactus", emoji: "🌵" },
      { nome: "La Liquirizia", emoji: "🍬" },
      { nome: "I Pinguini", emoji: "🐧", f: "uccelli" },
      { nome: "Le Mongolfiere", emoji: "🎈", f: "palloni" },
      { nome: "Il Latino", emoji: "🏛️" },
      { nome: "La Giostra dei Cavalli", emoji: "🎠", f: "giri" },
      { nome: "I Cruciverba", emoji: "✏️" },
      { nome: "Il Curling", emoji: "🥌" },
      { nome: "I Cappelli di Paglia", emoji: "👒" },
      { nome: "I Fenicotteri", emoji: "🦩", f: "uccelli" },
      { nome: "Il Formaggio di Capra", emoji: "🐐", f: "cibo" },
      { nome: "Le Eclissi", emoji: "🌘" },
      { nome: "I Vulcani", emoji: "🌋" },
      { nome: "Il Valzer", emoji: "💃" },
      { nome: "Gli Igloo", emoji: "❄️", f: "freddo" },
      { nome: "I Dinosauri di Plastica", emoji: "🦖" }
    ],
    B: [
      { nome: "Il Solletico", emoji: "🤣" },
      { nome: "Gli Starnuti", emoji: "🤧", f: "naso" },
      { nome: "Le Vertigini", emoji: "🎢" },
      { nome: "Il Buio", emoji: "🌑" },
      { nome: "I Ragni", emoji: "🕷️" },
      { nome: "Il Singhiozzo", emoji: "😮" },
      { nome: "I Gatti Neri", emoji: "🐈" },
      { nome: "I Palloncini che Scoppiano", emoji: "🎉", f: "palloni" },
      { nome: "Le Rotonde", emoji: "🔄", f: "giri" },
      { nome: "Le Punture", emoji: "💉" },
      { nome: "I Cani Piccoli", emoji: "🐕" },
      { nome: "Il Peperoncino", emoji: "🌶️", f: "cibo" },
      { nome: "I Clown", emoji: "🤡" },
      { nome: "Le Porte Girevoli", emoji: "🚪", f: "giri" },
      { nome: "Il Karaoke", emoji: "🎤", f: "suoni" },
      { nome: "I Film che Fanno Piangere", emoji: "🎬" },
      { nome: "Le Api", emoji: "🐝" },
      { nome: "I Temporali", emoji: "⛈️" },
      { nome: "Il Polline", emoji: "🌼", f: "naso" },
      { nome: "Le Calamite", emoji: "🧲" },
      { nome: "Le Barzellette", emoji: "😂" },
      { nome: "I Gelati", emoji: "🍦" },
      { nome: "Il Mal d'Auto", emoji: "🚗" },
      { nome: "Le Zanzare", emoji: "🦟" }
    ],
    C: [
      { nome: "L'Acqua", emoji: "💧" },
      { nome: "Il Sole", emoji: "☀️", f: "caldo" },
      { nome: "Il Sonno", emoji: "😴" },
      { nome: "La Fame", emoji: "🍽️" },
      { nome: "Il Vento", emoji: "💨" },
      { nome: "Il Rumore", emoji: "🔊", f: "suoni" },
      { nome: "Le Scale", emoji: "🏢" },
      { nome: "Il Lunedì", emoji: "📅" },
      { nome: "I Complimenti", emoji: "🥰" },
      { nome: "Il Telefono che Squilla", emoji: "📱", f: "suoni" },
      { nome: "Il Caffè", emoji: "☕" },
      { nome: "La Polvere", emoji: "🧹", f: "naso" },
      { nome: "Il Freddo", emoji: "🥶", f: "freddo" },
      { nome: "Il Caldo", emoji: "🥵", f: "caldo" },
      { nome: "Dire le Bugie", emoji: "🤥" },
      { nome: "Il Traffico", emoji: "🚦" },
      { nome: "Il Colore Rosso", emoji: "🔴" },
      { nome: "La Mamma che Chiama", emoji: "👩" },
      { nome: "Dire di No", emoji: "🙅" },
      { nome: "I Piccioni", emoji: "🐦" }
    ]
  };
  var ogg = {
    "Le Cipolle": { tag: "",
      colpo: {
        ok: ["Malumore affetta cipolle sotto il naso di {A}, ma comincia a piangere lui e va a sbattere contro il frigo.",
          "Il cattivo lancia una treccia di cipolle: {A} ha il raffreddore, non sente odori e tira dritto. ¦ Etciù."],
        perde: ["Al telegiornale Malumore sbuccia una cipolla: «{A} ci si scioglie». Ora lo sa tutta la città."],
        ferito: ["Malumore tira a {A} un soffritto intero: ginocchia di ricotta e mantello che sa di trattoria."],
        male: ["Malumore pianta cipolle in tutte le aiuole. {A} molla il mantello, va al mare e affitta pedalò."]
      },
      caso: {
        ok: ["Sul più bello spunta il carretto delle cipolle: {A} si tappa il naso col mantello e salva tutti.",
          "Cade una cassa di cipolle: a {A} cedono le gambe proprio sul passaggio del ladro, che inciampa. ¦ Tattica."],
        perde: ["{A} sviene davanti a una frittata di cipolle alla sagra: ora lo sanno pure i paesi vicini."],
        ferito: ["Nel salvare un gattino {A} passa sopra un orto di cipolle e ne esce con la voce da paperella."],
        male: ["Per colpa dei minestroni {A} salta tre salvataggi di fila. Via il mantello: meglio assaggiare torte."]
      } },
    "L'Ananas sulla Pizza": { tag: "",
      colpo: {
        ok: ["Malumore ordina una pizza all'ananas per {A}, ma il pizzaiolo napoletano rifiuta e lo caccia.",
          "Malumore sventola una fetta all'ananas: un gabbiano gliela ruba al volo e {A} riprende le forze. ¦ Grazie."],
        perde: ["Malumore proietta un'hawaiana gigante sul municipio con scritto «{A} si squaglia». Ormai lo sanno tutti."],
        ferito: ["Malumore infila un pezzo d'ananas in tasca a {A}: gambe di burro e mantello che sa di Hawaii."],
        male: ["Malumore rende l'ananas obbligatorio in ogni pizzeria. {A} si ritira a fare la piadina in Romagna."]
      },
      caso: {
        ok: ["Un fattorino rovescia l'hawaiana sul ladro in fuga: {A} guarda altrove e lo blocca col cartone.",
          "Spunta un'hawaiana e {A} crolla in ginocchio: il ladro ride così tanto che inciampa nel tombino."],
        perde: ["A cena {A} sviene davanti all'ananas sulla pizza: il cameriere lo urla in cucina e poi su internet."],
        ferito: ["In pieno salvataggio passa un'hawaiana: {A} cade di faccia nella mozzarella e resta col baffo filante."],
        male: ["La pizzeria di famiglia mette l'ananas su tutto. {A} molla i tetti per presidiare il forno giorno e notte."]
      } },
    "I Ghiaccioli al Limone": { tag: "",
      colpo: {
        ok: ["Malumore corre da {A} col ghiacciolo al limone, ma fa caldo e gli resta solo il bastoncino.",
          "Il cattivo porge a {A} un ghiacciolo al limone, ma gli viene voglia e se lo mangia lui. ¦ Poi fa il bis."],
        perde: ["Malumore stampa mille volantini: «{A} teme il ghiacciolo al limone». Il gelataio li espone."],
        ferito: ["Malumore infila un ghiacciolo al limone nel colletto di {A}: singhiozzo acido per tutto il giorno."],
        male: ["Malumore apre chioschi di ghiaccioli al limone ovunque. {A} lascia i tetti e va a sorvegliare spiagge al Polo."]
      },
      caso: {
        ok: ["Un ghiacciolo al limone in mano a un bimbo: {A} lo regala al ladro, che si ferma a leccarlo. ¦ Preso.",
          "Il ghiacciolo al limone cade a un passante: il tirapiedi ci scivola sopra prima che arrivi a {A}."],
        perde: ["{A} si affloscia davanti a un cono al limone e il gelataio urla «Il limone!» col megafono."],
        ferito: ["{A} passa sotto il banco dei gelati e un limone gocciola sul costume: spalle molli per un'ora."],
        male: ["Un ghiacciolo al limone si appiccica al mantello e non viene più via: {A} lascia i tetti e apre una tintoria."]
      } },
    "Le Cornamuse": { tag: "r",
      colpo: {
        ok: ["Malumore soffia in una cornamusa, ma ha il fiato di un criceto: esce un sospiro e {A} passa fischiettando.",
          "Malumore assolda una banda scozzese, che chiede la merenda prima di suonare. {A} finisce il lavoro."],
        perde: ["Malumore suona la cornamusa sotto il municipio: {A} crolla in diretta e la città prende appunti."],
        ferito: ["Malumore strombazza nell'orecchio di {A}: le gambe fanno la danza scozzese da sole per tutto il pomeriggio."],
        male: ["Malumore regala una cornamusa a ogni inquilino. {A} trasloca in una biblioteca e fa carriera nel silenzio."]
      },
      caso: {
        ok: ["Passa un matrimonio con cornamuse: {A} si tappa le orecchie coi calzini e riacchiappa lo scippatore.",
          "Alla prima nota {A} si accascia sul sacco del ladro e lo tiene fermo finché finisce la canzone. ¦ Lunga."],
        perde: ["{A} sviene al saggio di cornamusa del circolo: il maestro lo racconta a tutte le cene, e sono tante."],
        ferito: ["Un suonatore di strada attacca mentre {A} salta un muretto: atterraggio nel cassonetto dell'umido."],
        male: ["Il nuovo dirimpettaio studia cornamusa. {A} consegna il mantello e va a vivere in un faro."]
      } },
    "I Cactus": { tag: "",
      colpo: {
        ok: ["Malumore circonda {A} di cactus, ma si punge lui sistemando l'ultimo e corre in farmacia.",
          "Il cattivo lancia un cactus, {A} apre l'ombrello e il vaso torna indietro. ¦ Boomerang verde."],
        perde: ["Malumore mette su ogni balcone un cactus con scritto il nome di {A}. Ora lo sa tutta la via."],
        ferito: ["Malumore fa rotolare un cactus verso {A}: il costume resta pieno di spine e si cammina storti."],
        male: ["Malumore regala un cactus a ogni condomino. {A} lascia il mantello e va a vivere su una boa."]
      },
      caso: {
        ok: ["Davanti ai cactus del fiorista {A} chiude gli occhi, corre alla cieca e placca il ladro. ¦ Che mira.",
          "{A} si siede su un cactus e schizza così in alto da afferrare il palloncino in fuga. ¦ Ahi, ma bene."],
        perde: ["{A} scappa urlando da un cactus finto in vetrina: un passante filma e il video fa il giro."],
        ferito: ["Salvando una tartaruga, {A} urta un cactus e torna a casa col sedere a puntaspilli."],
        male: ["{A} atterra in un vivaio di cactus: dopo tre ore di pinzette, basta voli, meglio cucire calzini."]
      } },
    "La Liquirizia": { tag: "",
      colpo: {
        ok: ["Malumore tende a {A} una rotella di liquirizia, ma la srotola troppo e ci si annoda come un arrosto.",
          "Malumore lancia caramelle nere: i bambini le intercettano tutte al volo, e a {A} non ne arriva una."],
        perde: ["Malumore fa volare un aereo con lo striscione «LIQUIRIZIA = {A} molle». Lo legge tutta la spiaggia."],
        ferito: ["Malumore spalma liquirizia sulla maschera di {A}: dita nere, ginocchia di gelatina e lingua di carbone."],
        male: ["Malumore asfalta il quartiere con la liquirizia. {A} apre un banco di frutta in montagna."]
      },
      caso: {
        ok: ["Un venditore offre liquirizia: {A} la passa al rapinatore, che si incolla i denti e non può più fuggire.",
          "{A} scivola su una rotella di liquirizia, fa un capitombolo e atterra proprio sul ladro. ¦ Dolcezza."],
        perde: ["Dal tabaccaio {A} si affloscia davanti alle liquirizie: la coda intera lo racconta a mezza città."],
        ferito: ["Inseguendo un furfante {A} calpesta una liquirizia fusa: una scarpa resta lì per sempre."],
        male: ["Un camion di liquirizia si ribalta sotto casa di {A}. In attesa che lo spostino, si scopre il cucito."]
      } },
    "I Pinguini": { tag: "",
      colpo: {
        ok: ["Malumore porta un pinguino per spegnere {A}, ma la bestiola ha caldo e si tuffa in fontana.",
          "Il cattivo si traveste da pinguino: inciampa nelle pinne e {A} non ha nemmeno il tempo di tremare."],
        perde: ["Malumore fa sfilare pinguini in piazza col cartello «{A} trema qui». La città lo impara a memoria."],
        ferito: ["Malumore libera un pinguino nello zaino di {A}: mantello floscio e odore di sardina."],
        male: ["Malumore regala pinguini a tutto il quartiere. {A} chiude col mantello e apre un'agenzia nel Sahara."]
      },
      caso: {
        ok: ["Un pinguino evaso dallo zoo distrae il ladro, e {A} passa alle spalle senza nemmeno guardarlo.",
          "Davanti a un pinguino {A} si blocca, ma la bestiola scivola di pancia e stende il bandito. ¦ Cinque!"],
        perde: ["{A} si scioglie davanti a un pinguino di peluche: la cassiera avvisa l'intera coda del supermercato."],
        ferito: ["Durante il salvataggio un pinguino saluta {A} con la pinna: gambe molli e tuffo nella piscina."],
        male: ["{A} prende in casa un pinguino per abituarsi. Gambe molli da mattina a sera: addio tetti, c'è il divano."]
      } },
    "Le Mongolfiere": { tag: "",
      colpo: {
        ok: ["Malumore arriva in mongolfiera per fiaccare {A}, ma sbaglia il vento e finisce oltre la tangenziale.",
          "Il pallone di Malumore scende troppo sul mercato: si impiglia nelle mutande stese e {A} si riprende."],
        perde: ["Malumore scrive su una mongolfiera «{A} ha paura di me». La vede perfino chi è in ferie."],
        ferito: ["La mongolfiera di Malumore passa sopra {A}: gambe di stoppa, e il mantello resta impigliato al cesto."],
        male: ["Malumore lancia cento mongolfiere sulla città. {A} scende in cantina e diventa sommelier."]
      },
      caso: {
        ok: ["Spunta una mongolfiera: {A} si tira il cappuccio sugli occhi e prende il ladro andando a tentoni.",
          "La mongolfiera della fiera copre il sole: il ladro resta lì a guardarla e {A}, da terra, lo agguanta."],
        perde: ["{A} si butta sotto un tavolo davanti a una mongolfiera sul calendario: lo sa subito tutto l'ufficio."],
        ferito: ["Durante un salvataggio passa una mongolfiera: {A} si affloscia e cade nel carretto delle angurie."],
        male: ["Il festival delle mongolfiere dura un mese. {A} si chiude a fare conserve e scopre che è un'arte."]
      } },
    "Il Latino": { tag: "",
      colpo: {
        ok: ["Malumore recita in latino per fiaccare {A}, ma sbaglia la prima declinazione e si offende da solo.",
          "Il cattivo legge latino al megafono: {A} si mette i tappi e gli spegne il microfono. ¦ Amen."],
        perde: ["Malumore appende striscioni in latino «{A} qui si sgonfia». Un professore li traduce in tv."],
        ferito: ["Malumore sussurra «rosa, rosae» all'orecchio di {A}, che resta con la lingua annodata."],
        male: ["Malumore mette le insegne in latino. {A} lascia il mantello ed emigra dove si parla solo a gesti."]
      },
      caso: {
        ok: ["Un prof interroga in latino il ladro in fuga: il ladro si siede a studiare e {A} lo porta via.",
          "Sulla lapide c'è latino: {A} legge solo la data, corre via a occhi bassi e arriva in tempo."],
        perde: ["{A} si accascia sentendo «carpe diem» al bar. Il barista lo scrive sulla lavagna fuori."],
        ferito: ["Un latinista ferma {A} per chiedere l'ora in latino: palpebre pesanti e sbadiglio a catena."],
        male: ["Il vicino di {A} studia latino a voce alta. Basta eroismi: trasloco e un lavoro da fornaio di notte."]
      } },
    "La Giostra dei Cavalli": { tag: "",
      colpo: {
        ok: ["Malumore prova la sua giostra prima di portarci {A}, non sa più scendere e gira fino a sera.",
          "La giostra di Malumore è a gettoni: finiti i gettoni si ferma, {A} si alza e riparte. ¦ Un giro basta."],
        perde: ["Malumore regala giri gratis con la scritta «così crolla {A}». Il quartiere fa la fila e impara."],
        ferito: ["Malumore accende i cavallucci davanti a {A}: testa che gira e naso stampato su un pony di legno."],
        male: ["Malumore mette un carillon e un cavalluccio a ogni angolo. {A} parte per allevare cavalli veri."]
      },
      caso: {
        ok: ["La musica della giostra piega le ginocchia a {A}, che cade sul cavallo di legno e travolge lo scippatore.",
          "Il ladro salta sulla giostra: {A} la spegne a occhi chiusi e lui resta lì in groppa al cigno."],
        perde: ["{A} si accascia davanti al carosello del luna park: il microfono del giostraio lo annuncia a tutti."],
        ferito: ["Passando dal luna park {A} vede i cavallucci: mani molli, e il costume si incastra in una criniera."],
        male: ["La giostra si piazza sotto il balcone di {A}: basta tetti, si trasloca in campagna dagli asini veri."]
      } },
    "I Cruciverba": { tag: "",
      colpo: {
        ok: ["Malumore porge a {A} un cruciverba, ma ci resta lui: non trova il sette verticale e si siede a pensare.",
          "Il cattivo sventola un cruciverba davanti a {A}, ma la zia l'ha già riempito a penna: effetto zero."],
        perde: ["Malumore stampa sul giornale il cruciverba «Tre lettere: chi crolla qui?». La risposta è {A}."],
        ferito: ["Malumore fa volare un cruciverba sulla faccia di {A}: un'ora a chiedersi «Fiume di tre lettere»."],
        male: ["Malumore riempie la città di parole crociate. {A} lascia i tetti e diventa campione di sudoku."]
      },
      caso: {
        ok: ["Il ladro in fuga trova un cruciverba e si ferma a finirlo: {A} lo prende senza guardare le caselle.",
          "Un cruciverba svolazza in strada: {A} lo tira sul muso al drone, che si mette a cercare le definizioni."],
        perde: ["{A} crolla davanti a una rivista di enigmistica in edicola: l'edicolante lo grida a tutta la piazza."],
        ferito: ["Nel salvataggio spunta un cruciverba in mano al tassista e a {A} si incrocia pure la vista."],
        male: ["{A} si inchioda sul 12 orizzontale e il ladro se ne va. Tanto vale lasciare il mantello e fare rebus."]
      } },
    "Il Curling": { tag: "",
      colpo: {
        ok: ["Malumore scopa il ghiaccio davanti a {A} con tanta foga che parte lui e vola dalla finestra. ¦ Punto!",
          "Malumore lancia la pietra da curling, ma pesa troppo: resta sul suo piede e {A} passa oltre."],
        perde: ["Malumore commenta il curling in tv: «A questo punto {A} crolla». Ora lo ripetono anche al bar."],
        ferito: ["Malumore agita una scopa da curling sotto il naso di {A}: ginocchia di pongo e una scivolata lunghissima."],
        male: ["Malumore fa ghiacciare la piazza per un torneo eterno. {A} si trasferisce a coltivare peperoni."]
      },
      caso: {
        ok: ["In tv c'è il curling: {A} si accascia, scivola sul parquet come la pietra e abbatte il ladro. ¦ Centro!",
          "Una signora spazza il marciapiede tipo curling: {A} molla, e il ladro inciampa nella scopa al posto suo."],
        perde: ["{A} si addormenta di colpo alla finale di curling al circolo: il presidente lo mette in bacheca."],
        ferito: ["Un bidello lucida il pavimento da curling mentre {A} corre: spaccata involontaria e cuciture saltate."],
        male: ["In paese aprono una palestra di curling e tutti spazzano. {A} lascia i tetti e cura le aiuole."]
      } },
    "I Cappelli di Paglia": { tag: "",
      colpo: {
        ok: ["Malumore si mette un cappello di paglia, ma una capra gli mangia la tesa prima che {A} lo veda.",
          "Il cattivo lancia cappelli di paglia: {A} li fa indossare ai tirapiedi, che vanno subito in spiaggia."],
        perde: ["Malumore regala cappelli di paglia a tutta la città «per fiaccare {A}». Il segreto è in testa a tutti."],
        ferito: ["Malumore infila un cappello di paglia in testa a {A}: orecchie calde e passo da vacanziere."],
        male: ["Malumore impone la moda del cappello di paglia. {A} lascia il mantello e va ad allevare lumache in grotta."]
      },
      caso: {
        ok: ["Un colpo di vento porta via il cappello di paglia del contadino: {A} ringrazia l'aria e riparte.",
          "Il cappello di paglia di un turista copre il ladro fino al naso: {A} lo ferma mentre cerca la strada."],
        perde: ["{A} si affloscia davanti al mercatino dei cappelli: la venditrice lo ripete a chi compra."],
        ferito: ["Un cappello di paglia vola in faccia a {A} durante il salto: atterraggio nel cesto dei calzini."],
        male: ["{A} passa per sbaglio al raduno dei cappelli di paglia, si affloscia e resta a vendere angurie: basta voli."]
      } },
    "I Fenicotteri": { tag: "",
      colpo: {
        ok: ["Il fenicottero di Malumore si mette su una zampa e non fa più un passo: {A} saluta e se ne va.",
          "I fenicotteri di Malumore scoprono uno stagno di gamberetti e se ne vanno. {A} torna in forma."],
        perde: ["Malumore pianta un fenicottero rosa in ogni giardino, con scritto «così si ferma {A}». Tutti imparano."],
        ferito: ["Un fenicottero di Malumore becca il mantello di {A} e lo colora di rosa, insieme alle ginocchia molli."],
        male: ["Malumore dipinge i piccioni di rosa e li mette su un piede. {A} emigra dove ci sono solo marmotte."]
      },
      caso: {
        ok: ["Un fenicottero gonfiabile spunta in piazza: {A} lo lancia a occhi chiusi e incastra il ladro nel buco.",
          "{A} crolla davanti a un fenicottero, il ladro in fuga ci inciampa sopra e finiscono nello stagno. Preso."],
        perde: ["{A} trema davanti al fenicottero di plastica della zia di qualcuno: la foto finisce sul giornale."],
        ferito: ["Allo zoo un fenicottero sbircia {A}: gambe molli e mezz'ora su un piede solo per non cadere."],
        male: ["La spiaggia si riempie di salvagenti a fenicottero. {A} smette con le missioni e va a esplorare grotte."]
      } },
    "Il Formaggio di Capra": { tag: "",
      colpo: {
        ok: ["Malumore tira formaggio di capra a {A}, ma lo prende al volo una capra affamata. ¦ Grazie.",
          "Il cattivo stende caprino a terra per {A}, ma i tirapiedi affamati lo spalmano sul pane. ¦ Via libera."],
        perde: ["Malumore mette in vetrina una forma di capra con la foto di {A}: «Ecco il punto debole». Visitatissima."],
        ferito: ["Malumore spalma caprino sulla maschera di {A}: naso arricciato e gambe molli fino a sera."],
        male: ["Malumore apre una latteria di capra a ogni angolo. {A} molla il mantello e va a coltivare pompelmi."]
      },
      caso: {
        ok: ["Il camion del caprino perde il carico: il ladro ci pattina sopra e finisce ai piedi di {A}. ¦ Consegnato.",
          "{A} annusa il caprino, starnutisce a cannone e spedisce il ladro nel carrello della spesa. ¦ Salute."],
        perde: ["{A} sviene sul bancone dei formaggi: il salumiere lo racconta a ogni cliente con l'etto in mano."],
        ferito: ["Un assaggio gratis di capra passa sotto il naso di {A}: capelli dritti e lingua impastata."],
        male: ["Sotto casa di {A} apre un caseificio. Addio mantello: si cambia quartiere e si insegna yoga."]
      } },
    "Le Eclissi": { tag: "",
      colpo: {
        ok: ["Malumore annuncia un'eclissi, ma ha letto il calendario dell'anno prossimo. {A} fa merenda e lo ferma.",
          "Malumore copre il sole con un coperchio: il vento glielo porta via e {A} si rialza. ¦ Era di pentola."],
        perde: ["Malumore vende occhialini con scritto «oggi {A} è fuori uso». Ne vende trentamila, e ora si sa."],
        ferito: ["Malumore spegne il sole con un telone: {A} si affloscia al buio e si sveglia con un sandalo per cappello."],
        male: ["Malumore impara a fabbricare eclissi a comando. {A} va a sfornare pane, che si lavora di notte comunque."]
      },
      caso: {
        ok: ["Arriva l'eclissi: {A} si accascia sul bandito che guardava in su, e restano lì finché torna il sole.",
          "Un'eclissi confonde il ladro, che va a dormire su una panchina: {A} si sveglia e lo trova lì."],
        perde: ["Durante l'eclissi {A} si scioglie in piazza, davanti a tremila persone con gli occhialini puntati."],
        ferito: ["L'eclissi parte mentre {A} è sul cornicione: atterraggio nei panni stesi e calzino in testa."],
        male: ["L'astronomo dice che ci saranno eclissi ogni mese. {A} si arrende alla luna e apre un bar notturno."]
      } },
    "I Vulcani": { tag: "",
      colpo: {
        ok: ["Malumore punta su {A} un vulcano di cartapesta, che fa «puf» e si accartoccia. ¦ Che paura.",
          "Il cattivo accende un finto vulcano: ne esce solo schiuma. {A} fa il bagno e lo ringrazia."],
        perde: ["Malumore porta in piazza un vulcano con la scritta «Paura, {A}?». La banda suona e tutti capiscono."],
        ferito: ["Malumore fa eruttare bicarbonato addosso a {A}: cenere nei capelli e voce da caverna."],
        male: ["Malumore mette un vulcano in ogni giardino. {A} lascia i tetti e va a vendere gelati in pianura."]
      },
      caso: {
        ok: ["Il vulcanino della scuola erutta sul ladro, che si ferma a pulirsi: {A} non deve neanche guardarlo.",
          "{A} scambia una pizza ribollente per un vulcano, corre via e travolge in pieno il furfante. ¦ Bingo."],
        perde: ["{A} sbianca davanti a una cartolina del Vesuvio: il tabaccaio la appende in vetrina col suo nome."],
        ferito: ["Un documentario sull'Etna parte dal televisore del bar: {A} si scioglie sul pavimento."],
        male: ["La scuola fa la mostra dei vulcani sotto casa di {A}: basta mantello, ora si vendono ventagli."]
      } },
    "Il Valzer": { tag: "",
      colpo: {
        ok: ["Malumore accende un valzer, poi non resiste e balla coi tirapiedi fino allo sfinimento. {A} li supera.",
          "Malumore attacca il Danubio Blu, ma la cassa è scarica a metà ritornello: {A} si rialza e lo acchiappa."],
        perde: ["Malumore mette il valzer al megafono: {A} si scioglie in mezzo al mercato. Ora basta un fischio."],
        ferito: ["Malumore fischia un valzer a {A}: un-due-tre, i piedi vanno da soli e il mantello finisce nel minestrone."],
        male: ["Malumore iscrive {A} a una scuola di ballo, e lì si scopre una passione. Addio mantello, si volteggia."]
      },
      caso: {
        ok: ["Parte un valzer alla radio: {A} afferra il ladro e lo fa girare finché quello, verde, confessa tutto.",
          "Suona un valzer e a {A} cedono le gambe: cadendo, lo sgambetto al fuggitivo viene perfetto. ¦ Tre quarti."],
        perde: ["Alle nozze del portiere {A} crolla alla prima nota: lo sanno gli sposi, i parenti e il fotografo."],
        ferito: ["Un carillon suona il valzer mentre {A} è sulla scala: piroetta finale dentro la vasca dei pesci."],
        male: ["Il condominio organizza valzer ogni sera. {A} si trasferisce in un eremo e scopre l'uncinetto."]
      } },
    "Gli Igloo": { tag: "",
      colpo: {
        ok: ["Malumore costruisce un igloo per intrappolare {A}, ma il sole di agosto lo scioglie in un minuto.",
          "Il cattivo costruisce un igloo per {A}, ci entra a provarlo e la porta si blocca. ¦ Fa freschino."],
        perde: ["Malumore piazza un igloo di polistirolo in piazza: «Qui {A} si arrende». Selfie di tutta la città."],
        ferito: ["Malumore rovescia un igloo di ghiaccio finto su {A}: mantello rigido come un baccalà."],
        male: ["Malumore trasforma i condomini in igloo. {A} scappa ai tropici e apre un bar sulla spiaggia."]
      },
      caso: {
        ok: ["Al bar spunta un igloo di zucchero: {A} scappa per non vederlo e travolge il ladro che usciva. ¦ Dolce.",
          "Alla fiera polare c'è un igloo: un tirapiedi ci entra a ripararsi e {A} chiude la tendina."],
        perde: ["{A} si incanta davanti a un igloo di cartone al supermercato: la commessa lo annuncia in filodiffusione."],
        ferito: ["Inseguendo il ladro {A} finisce nell'igloo dei giochi: ginocchia molli e schiena a forma di cupola."],
        male: ["Sotto casa di {A} aprono un igloo permanente. Il mantello diventa una coperta e basta voli."]
      } },
    "I Dinosauri di Plastica": { tag: "",
      colpo: {
        ok: ["Malumore schiera cento dinosauri di plastica contro {A}, inciampa sul primo e li travolge tutti.",
          "Malumore punta un dinosauro verde su {A}: un cagnolino glielo porta via di corsa e il gioco è finito."],
        perde: ["Malumore lascia un dinosauro di plastica in ogni bar, col cartellino «anti {A}». Capito il messaggio."],
        ferito: ["Malumore mette un velociraptor di gomma nella maschera di {A}: ginocchia molli e denti stampati sul naso."],
        male: ["Malumore riempie il quartiere di dinosauri di gomma. {A} parte per gli scavi veri, in Argentina."]
      },
      caso: {
        ok: ["Un bambino fa ruggire un dinosauro di plastica: {A} glielo scambia con un lecca-lecca e salva il gatto.",
          "Lo scippatore pesta scalzo un triceratopo di plastica e ulula: {A} lo acciuffa a occhi chiusi."],
        perde: ["{A} crolla al negozio di giocattoli davanti a un dinosauro: il commesso lo racconta a ogni cliente."],
        ferito: ["Nel saltare da un balcone {A} scorge un T-rex di plastica: caduta goffa in una tinozza di sugo."],
        male: ["Il nipote del portiere apre un museo di dinosauri di plastica sotto casa. {A} si ritira in campagna."]
      } },
    "Il Solletico": { tag: "r",
      colpo: {
        ok: ["Malumore si avvicina a {A} con la piuma, se la passa sul naso per sbaglio e ride fino a cadere in un cesto.",
          "Il cattivo manda il robot piumino: {A} indossa tre maglioni e la piuma non passa. ¦ Caldo, però."],
        perde: ["Al telegiornale Malumore mostra {A} che ride per una piuma. Ora in città girano tutti con la piuma."],
        ferito: ["Malumore passa una piuma sotto i piedi di {A}: a furia di ridere, addio voce."],
        male: ["Malumore distribuisce piume a ogni cittadino. {A} appende il mantello e va a vivere in fondo al mare."]
      },
      caso: {
        ok: ["Uno spolverino solletica {A}: la risata è così forte che il ladro si gira a vedere e va a sbattere.",
          "Il cane del palazzo lecca il piede di {A}, che scalcia ridendo e colpisce il sacco del bottino. ¦ Gol."],
        perde: ["{A} ride fino a rotolare per un'etichetta nel costume: il quartiere scopre che basta un dito."],
        ferito: ["Mentre salva un gatto, la coda fa solletico a {A}: caduta nei panni stesi e calzino in testa."],
        male: ["{A} ride in piena rapina per una mosca sul collo, e il bandito si offende. Basta eroi: meglio il circo."]
      } },
    "Gli Starnuti": { tag: "",
      colpo: {
        ok: ["Malumore spruzza pepe per far starnutire {A}, ma il vento gira e starnutisce lui fino a mezzanotte.",
          "Al primo starnuto di {A} il piano segreto di Malumore vola dalla scrivania, dritto in mano ai vigili."],
        perde: ["Malumore stampa la foto di uno starnuto di {A} sui manifesti: «Ecco quando colpire». Tutti la vedono."],
        ferito: ["Malumore agita un piumino davanti a {A}: cinque starnuti di fila e il mantello si arrotola sulla testa."],
        male: ["Malumore riempie la città di polline finto. {A} apre una fabbrica di fazzoletti, e va alla grande."]
      },
      caso: {
        ok: ["{A} starnutisce in mezzo alla rapina: il botto fa volare i sacchi e i ladri restano a raccogliere.",
          "{A} starnutisce sulle candeline di una festa: nel buio il ladro in fuga inciampa nella torta. ¦ Auguri!"],
        perde: ["Un video di {A} che starnutisce e cade dalla scala fa il giro di ogni telefono in città."],
        ferito: ["Nel momento clou {A} starnutisce, si aggroviglia nel mantello e fa tre capriole giù per la scalinata."],
        male: ["Uno starnuto di {A} fa volare la parrucca del sindaco in diretta. Meglio cambiare aria: fa l'orto."]
      } },
    "Le Vertigini": { tag: "",
      colpo: {
        ok: ["Malumore trascina {A} su un tetto, ma soffre lui di vertigini e si aggrappa al camino.",
          "Il cattivo alza il ponteggio, {A} guarda solo le proprie scarpe e arriva in fondo senza tremare."],
        perde: ["Malumore appende alla gru un manifesto: «{A} gira la testa oltre il primo piano». Lo legge tutta la città."],
        ferito: ["Malumore solleva {A} con la scala dei pompieri: stomaco a lavatrice e passo a zig zag."],
        male: ["Malumore alza grattacieli finti dappertutto. {A} lascia il mantello e va a contare pesci in fondo al mare."]
      },
      caso: {
        ok: ["Il gatto è sull'albero: {A} chiude gli occhi, sale a tentoni e lo acchiappa senza guardare giù.",
          "{A} ha il capogiro sul balcone e vede il ladro doppio: acchiappa quello vero per puro caso. ¦ Cinquanta."],
        perde: ["{A} abbraccia il lampione a un metro di altezza: un passante filma e la città sa la verità."],
        ferito: ["{A} salva un palloncino dal terzo gradino, guarda giù e torna a casa col costume storto e la faccia verde."],
        male: ["In cima a una scaletta di tre gradini {A} si blocca. Il mantello scende, e pure la carriera."]
      } },
    "Il Buio": { tag: "",
      colpo: {
        ok: ["Malumore stacca la corrente, poi non trova più l'interruttore e implora aiuto: {A} gli porta una torcia.",
          "Malumore spegne la luce su {A}, ma le lucciole del parco si radunano tutte e fanno giorno."],
        perde: ["Malumore vende torce con lo slogan «{A} al buio non va». Ne ha una ogni famiglia."],
        ferito: ["Malumore spegne tutte le lampade: {A} brancola e abbraccia un palo appena verniciato. ¦ Verde pisello."],
        male: ["Malumore oscura la città ogni sera alle sette. {A} chiude con le missioni e va a vivere in un faro."]
      },
      caso: {
        ok: ["Salta la luce: {A} agita lo schermo del telefono e il ladro, abbagliato, si siede a contare le stelline.",
          "Nel buio {A} stringe forte qualcosa per farsi coraggio: era la caviglia del rapinatore. ¦ Ops, bene."],
        perde: ["{A} chiama la mamma in cantina al primo blackout, con il citofono acceso: l'intero palazzo ascolta."],
        ferito: ["Il lampione si spegne a metà volo: {A} atterra nella cuccia di un cane che russa e si addormenta lì."],
        male: ["La bolletta della città non viene pagata: notte perenne. {A} si ritira a letto, e ci sta benissimo."]
      } },
    "I Ragni": { tag: "",
      colpo: {
        ok: ["Malumore lancia ragni di gomma: {A} li prende tutti al volo, li cuce in una sciarpa e tira dritto.",
          "Il cattivo libera un ragno, ma gli si arrampica sul naso. Strilla lui e {A} passa fischiettando."],
        perde: ["Malumore appende ragnatele con la scritta «{A} trema qui» tra i lampioni. Nessuno può non leggerle."],
        ferito: ["Malumore infila un ragno di peluche nel casco di {A}: capelli dritti e voce a fischietto."],
        male: ["Malumore alleva ragni in ogni cantina. {A} fa le valigie e va a vivere sul ghiacciaio."]
      },
      caso: {
        ok: ["Un ragnetto si affaccia: {A} scatta all'indietro e travolge il ladro che stava scappando. ¦ Olé.",
          "Nel magazzino c'è un ragno: {A} chiede «mi indichi la strada?» e lui cala sull'uscita giusta."],
        perde: ["{A} sale sulla sedia urlando per un ragnetto: la portinaia avvisa ogni scala del palazzo."],
        ferito: ["Un ragno cala davanti a {A} nel mezzo del volo: atterraggio nel bidone dell'umido."],
        male: ["{A} scappa da un ragno fino in campagna e non torna più: ora coltiva basilico e controlla gli angoli."]
      } },
    "Il Singhiozzo": { tag: "",
      colpo: {
        ok: ["Malumore fa «BU!» a {A} per peggiorare il singhiozzo, e invece glielo fa passare. ¦ Bravo.",
          "Ogni singhiozzo di {A} fa sobbalzare il drone di Malumore, finché precipita nel cortile."],
        perde: ["Malumore registra un singhiozzo di {A} e lo usa come suoneria per tutti: ora lo sa la città."],
        ferito: ["Malumore versa bibita gassata nel bicchiere di {A}: singhiozzo a oltranza e mantello macchiato di aranciata."],
        male: ["Malumore rende la gazzosa gratis in ogni bar. {A} si trasferisce a fare apnea tra le barriere coralline."]
      },
      caso: {
        ok: ["Il singhiozzo di {A} fa suonare l'allarme del museo: i ladri scappano dritti dai carabinieri.",
          "{A} fa «hic!» durante l'appostamento: il ladro, spaventato, molla il bottino e scappa a mani vuote."],
        perde: ["{A} singhiozza in diretta al telegiornale per due minuti: i cattivi prendono nota dell'intervallo."],
        ferito: ["Un «hic!» sul cornicione e {A} finisce nella siepe del condominio, con foglie fin nelle orecchie."],
        male: ["Il singhiozzo dura tre giorni e sveglia il quartiere. {A} si prende la pensione e un bicchiere d'acqua."]
      } },
    "I Gatti Neri": { tag: "",
      colpo: {
        ok: ["Malumore libera un gatto nero contro {A}, ma la bestiola gli passa tra i piedi: inciampa solo lui.",
          "Il cattivo aizza un gatto nero, ma {A} agita i croccantini e il micio cambia squadra. ¦ Affare."],
        perde: ["Malumore porta un gatto nero in tv e dice «{A} si spegne così». Tutta la città ne adotta uno."],
        ferito: ["Malumore appende un gatto nero di pezza sulla porta di {A}: un brutto inciampo e costume scucito."],
        male: ["Malumore riempie i cortili di gatti neri. {A} si ritira e apre un canile."]
      },
      caso: {
        ok: ["Un gatto nero attraversa: {A} resta di sasso e il ladro in fuga inciampa sul mantello. ¦ Sfortuna sua.",
          "{A} accarezza per sbaglio un gatto nero, che fa le fusa: la sfortuna va tutta a Malumore, che buca."],
        perde: ["{A} cambia marciapiede strillando davanti a un micio nero: il vigile lo racconta alla fermata."],
        ferito: ["Un gatto nero salta sulla schiena di {A} a metà salvataggio: graffi sul mantello e spalle molli."],
        male: ["Un gattone nero si installa sul balcone di {A}. Il mantello resta nell'armadio: meglio fare la maglia."]
      } },
    "I Palloncini che Scoppiano": { tag: "r",
      colpo: {
        ok: ["Malumore gonfia un palloncino per {A}, ma soffia troppo: scoppia in faccia a lui e gli resta il baffo.",
          "Malumore porta palloncini e spillo, ma un bambino glieli frega e scappa. {A} tira il fiato."],
        perde: ["Malumore fa scoppiare palloncini alla sagra: la gente vede {A} saltare sul lampadario e prende appunti."],
        ferito: ["Un palloncino di Malumore scoppia in faccia a {A}: capelli dritti e un orecchio che fischia fino a sera."],
        male: ["Malumore decora ogni finestra di palloncini. {A} va a lavorare in biblioteca, lontano dalle feste."]
      },
      caso: {
        ok: ["Scoppia un palloncino: {A} fa un salto di due metri e afferra al volo il ladro che scavalcava il muro.",
          "Il palloncino fa bum: il ladro crede a una sirena, si arrende da solo e {A} finge di niente."],
        perde: ["A un compleanno {A} si nasconde sotto il tavolo al primo botto: la festeggiata lo posta subito."],
        ferito: ["Nel salvare un gatto, pop: {A} perde la presa e cade di sedere nella torta di compleanno."],
        male: ["Il nuovo vicino fa il clown delle feste. {A} consegna il mantello e affitta un alpeggio silenzioso."]
      } },
    "Le Rotonde": { tag: "",
      colpo: {
        ok: ["Malumore rinchiude {A} in una rotonda, ma ci gira anche lui e non trova l'uscita. ¦ Terzo giro.",
          "Il cattivo costruisce una rotonda finta: {A} taglia dritto sul prato e passa senza girare."],
        perde: ["Malumore mette il cartello «{A}: dopo due giri si stordisce» alla rotonda grande. Code per leggerlo."],
        ferito: ["Malumore spinge {A} in una rotonda con dieci uscite: tre giri e sguardo da pesce lesso."],
        male: ["Malumore trasforma ogni incrocio in rotonda. {A} va a vivere in un paese con un'unica strada."]
      },
      caso: {
        ok: ["In rotonda {A} perde il conto dei giri, ma il ladro pure: al decimo si arrende per nausea.",
          "Il furgone dei tirapiedi gira in tondo dietro {A}, finisce la benzina e si ferma. ¦ Pazienza."],
        perde: ["{A} fa undici giri di rotonda col costume al vento: il quartiere saluta e ormai lo sa."],
        ferito: ["Inseguendo il bandito, {A} imbocca la rotonda: testa che gira e mantello attorcigliato."],
        male: ["{A} gira la stessa rotonda fino a sera, poi molla le missioni e apre una pizzeria lì in mezzo."]
      } },
    "Le Punture": { tag: "",
      colpo: {
        ok: ["Malumore brandisce una siringa di gomma, ma sviene lui al solo guardarla. {A} passa sopra di lui.",
          "Malumore si veste da medico per pungere {A}: un'infermiera vera lo acciuffa e gli fa il richiamo."],
        perde: ["Malumore fa sventolare un camice e un ago finto in piazza: {A} sviene e in città tutti prendono appunti."],
        ferito: ["Malumore mostra a {A} un ago enorme di cartone: gambe molli e naso contro il citofono."],
        male: ["Malumore apre ambulatori a ogni angolo. {A} si ritira su una barca senza medico a bordo."]
      },
      caso: {
        ok: ["Il ladro si rifugia nella sala prelievi: {A} chiude gli occhi, tira la porta e lo lascia in fila.",
          "Davanti a un ago {A} sviene sul rapinatore: l'infermiere li copre con un plaid. ¦ Missione compiuta."],
        perde: ["{A} sviene alle analisi strillando «mamma»: in sala d'attesa c'è la cronista del paese."],
        ferito: ["{A} incrocia un'infermiera con la siringa in pieno inseguimento: impallidisce e finisce nell'aiuola."],
        male: ["Il medico prescrive a {A} un mese di punture. Il mantello diventa un telo mare e si scappa in ferie."]
      } },
    "I Cani Piccoli": { tag: "r",
      colpo: {
        ok: ["Malumore libera un chihuahua contro {A}, ma il cagnolino preferisce mordergli il polpaccio. ¦ Bravo cane.",
          "Il cattivo manda dieci barboncini: {A} lancia una pallina e li porta tutti fuori strada. ¦ Riporto."],
        perde: ["Malumore porta un chihuahua in piazza col cartello «{A} trema». La città compra cagnolini a frotte."],
        ferito: ["Malumore aizza un bassotto contro {A}: orlo del costume strappato e calzini in vista."],
        male: ["Malumore regala un cagnolino a ogni famiglia. {A} lascia i tetti e va ad allevare tartarughe."]
      },
      caso: {
        ok: ["Un chihuahua abbaia a {A}, che scatta in aria e afferra il ladro sul cornicione. ¦ Grazie, Fuffi.",
          "Un bassotto attraversa: {A} si pietrifica in mezzo alla strada e il furgone dei ladri deve inchiodare."],
        perde: ["{A} scappa davanti a un volpino col fiocco: la padrona lo racconta al parco a tutti i padroni."],
        ferito: ["Un barboncino salta in braccio a {A} a metà salto: caduta nella siepe e rametti nei capelli."],
        male: ["Il cagnolino della portinaia non molla la caviglia di {A}. Fine delle missioni: si portano a spasso cani."]
      } },
    "Il Peperoncino": { tag: "",
      colpo: {
        ok: ["Malumore mette peperoncino nella minestra di {A}, la assaggia per controllare e beve fino all'alba.",
          "Il cattivo lancia peperoncini a {A}: una signora calabrese li afferra tutti al volo per la conserva."],
        perde: ["Malumore appende collane di peperoncini sotto casa di {A} e spiega a tutta la via il perché."],
        ferito: ["Malumore spruzza peperoncino nel costume di {A}: per un'ora saltella come su una piastra rovente."],
        male: ["Malumore rende piccante ogni piatto della città. {A} si mette a vendere gelati in Trentino."]
      },
      caso: {
        ok: ["Il kebabbaro aggiunge peperoncino e {A} sputa fiamme d'aria addosso al ladro, che scappa urlando.",
          "Con la lingua in fiamme {A} corre alla fontana e travolge per caso lo scippatore che ci stava bevendo."],
        perde: ["{A} piange davanti a un piatto di penne all'arrabbiata: il ristoratore appende la foto al muro."],
        ferito: ["Durante un salvataggio {A} morde un panino piccante: faccia bordò e voce da fischietto."],
        male: ["La nuova moglie del portiere cucina piccante per tutti. {A} molla le missioni e apre una latteria."]
      } },
    "I Clown": { tag: "",
      colpo: {
        ok: ["Malumore si trucca da clown, ma suda e il naso rosso gli scivola via prima che {A} alzi gli occhi.",
          "Il cattivo manda un clown contro {A}, ma è un tirapiedi svogliato che resta a gonfiare palloncini."],
        perde: ["Malumore riempie la città di manifesti: «{A} non regge un naso rosso». Lo comprano tutti."],
        ferito: ["Malumore spara un fiore che spruzza addosso a {A}: trucco da pagliaccio e voce da trombetta."],
        male: ["Malumore porta il circo in città per sempre. {A} molla il mantello e si imbarca su un peschereccio."]
      },
      caso: {
        ok: ["Alla festa c'è un clown: {A} si nasconde dietro la torta e il ladro la prende in faccia. ¦ Panna.",
          "Un clown in fila alle poste porge un palloncino: {A} lo lega al ladro, che resta al guinzaglio. ¦ Buffo."],
        perde: ["{A} si rifugia sotto il banco vedendo un pagliaccio al mercato: ora ne parlano tutte le bancarelle."],
        ferito: ["Durante il salvataggio un clown saluta {A} con la tromba: singhiozzo e gambe di budino."],
        male: ["{A} strilla davanti al tendone del circo e scappa fino a un vivaio: lì resta, a fare talee, senza mantello."]
      } },
    "Le Porte Girevoli": { tag: "",
      colpo: {
        ok: ["Malumore si infila nella porta girevole per spingere {A}: girano tre ore, e il primo a cedere è lui.",
          "La porta girevole di Malumore si inceppa: lui resta dentro col mantello impigliato e {A} saluta."],
        perde: ["Malumore monta una porta girevole in piazza e invita la città a guardare {A} che non ne esce."],
        ferito: ["Malumore fa girare la porta a tutta velocità: {A} ne esce con la testa a trottola e una scarpa sola."],
        male: ["Malumore mette porte girevoli a tutti i negozi. {A} va a vivere in tenda, dove c'è la cerniera."]
      },
      caso: {
        ok: ["{A} si perde nella porta girevole dell'hotel e, al quinto giro, stende il ladro che ci entrava.",
          "Il ladro fugge in banca: {A} gira a vuoto nella porta girevole e lo frulla finché molla il sacco."],
        perde: ["{A} gira nella porta dell'albergo da mezz'ora: il portiere filma e lo mostra a tutti i clienti."],
        ferito: ["Rincorrendo un furfante {A} entra nella porta girevole: ne esce a naso piatto e mantello attorcigliato."],
        male: ["Al centro commerciale {A} fa il giro numero cento e resta lì: ora dà il benvenuto ai clienti."]
      } },
    "Il Karaoke": { tag: "r",
      colpo: {
        ok: ["Malumore accende il karaoke per stendere {A}, ma vuole cantare lui e si fulmina il microfono in mano.",
          "Il cattivo offre il microfono a {A}, che lo passa a un nonno scatenato: tre ore di Romagna mia."],
        perde: ["Malumore trasmette il karaoke con scritto «{A} si scioglie così». Il bar sport fa le prove."],
        ferito: ["Malumore costringe {A} a un ritornello in falsetto: voce sparita e mantello afflosciato."],
        male: ["Malumore mette il karaoke sotto ogni finestra. {A} molla il mantello e va in una baita senza corrente."]
      },
      caso: {
        ok: ["Parte il karaoke della festa: {A} tira il filo e il cavo lega le caviglie del ladro. ¦ Bis.",
          "Il barista avvia il karaoke, {A} fa solo il coro muto e il ladro, stonato, scappa da solo."],
        perde: ["{A} crolla sulle ginocchia al primo ritornello in piazza: filmato e condiviso da tutti."],
        ferito: ["Il ritornello di un karaoke arriva fin sul tetto: {A} perde l'equilibrio e sbatte l'alluce."],
        male: ["Il bar sotto casa fa karaoke ogni sera. Il mantello finisce nell'armadio e {A} dorme coi tappi."]
      } },
    "I Film che Fanno Piangere": { tag: "",
      colpo: {
        ok: ["Malumore proietta un film triste in piazza, scoppia a piangere lui e {A} gli sfila i piani di tasca.",
          "Nel film di Malumore il cane torna a casa: {A} smette di singhiozzare e gli spegne il proiettore."],
        perde: ["Malumore manda il video di {A} che piange col finale del cane al maxischermo dello stadio."],
        ferito: ["Malumore accende un film strappalacrime: {A} allaga il costume di lacrime e prende il raffreddore."],
        male: ["Malumore trasmette drammoni a ogni ora. {A} apre un negozio di fazzoletti e si chiude lì dentro."]
      },
      caso: {
        ok: ["Da una finestra arriva un film triste: {A} singhiozza addosso al ladro, che si commuove e rende la refurtiva.",
          "{A} piange tanto da allagare il marciapiede: il bandito scivola fino ai piedi dei vigili. ¦ Snif."],
        perde: ["In sala {A} piange per un cartone animato: la maschera lo racconta a tutti quelli in coda."],
        ferito: ["Un trailer commovente sul tabellone: {A} vede appannato e finisce nel carrello della spazzatura."],
        male: ["Sotto casa aprono un cinema di soli drammi. {A} getta la spugna, ormai gocciolante, e va a vivere in Svizzera."]
      } },
    "Le Api": { tag: "",
      colpo: {
        ok: ["Malumore apre l'arnia contro {A}, ma ha addosso il maglione a fiori: le api scelgono lui.",
          "Il cattivo libera uno sciame: {A} gli mette in mano un barattolo di miele e le api cambiano bersaglio."],
        perde: ["Malumore disegna in cielo con le api «{A} trema qui». Tutta la città alza il naso e legge."],
        ferito: ["Malumore soffia un'ape nel colletto di {A}: corsa a saltelli e schiena tutta rigida."],
        male: ["Malumore regala un alveare a ogni balcone. {A} si trasferisce dove crescono solo sassi."]
      },
      caso: {
        ok: ["Un'ape ronza vicino a {A}, che agita le braccia e sbilancia il ladro col bottino. ¦ Ronzata.",
          "Il camion del miele si rovescia: le api assediano i tirapiedi e {A} passa di fianco in punta di piedi."],
        perde: ["{A} si butta sotto il tavolo per un'ape alla sagra: il fioraio lo racconta a ogni cliente."],
        ferito: ["Nel salvare un gattino in un prato fiorito, {A} si prende un pizzico sul naso: naso a patata."],
        male: ["Il nuovo vicino di {A} tiene api. Basta con i tetti: meglio compilare moduli a finestre chiuse."]
      } },
    "I Temporali": { tag: "",
      colpo: {
        ok: ["Malumore accende la macchina dei tuoni contro {A}, poi si spaventa lui e corre sotto il letto.",
          "Malumore annaffia il quartiere per fingere un temporale: un arcobaleno spunta e {A} si riprende."],
        perde: ["Malumore batte pentole sotto il municipio: {A} si infila sotto un tavolo e il video fa il giro."],
        ferito: ["Malumore fa partire un tuono finto: {A} salta nella credenza e ne esce con un colino per elmo."],
        male: ["Malumore accende la pioggia finta tutto l'anno. {A} si trasferisce nel deserto a vendere ombrelloni."]
      },
      caso: {
        ok: ["Al primo tuono {A} abbraccia chi c'è vicino: era il rapinatore, che resta immobilizzato. ¦ Coccole.",
          "Il temporale lava via la scritta del ladro dal muro, poi lo fa scivolare. {A} lo raccoglie con l'ombrello."],
        perde: ["{A} si rintana sotto il banco del mercato ai primi tuoni: il fruttivendolo lo racconta a tutti."],
        ferito: ["Un fulmine lontano: {A} si tuffa in una pozzanghera e il costume resta a chiazze di fango."],
        male: ["Il meteo annuncia temporali fino a giugno. {A} si arrende sotto il piumone e scopre di dormire bene."]
      } },
    "Il Polline": { tag: "",
      colpo: {
        ok: ["Malumore soffia polline verso {A} col ventilatore, controvento: starnutisce lui fino al tramonto.",
          "Il cattivo spara polline: {A} mette la mascherina da imbianchino e gli sfila la leva. ¦ Salute."],
        perde: ["Malumore scrive coi fiori «{A} non resiste al polline» nell'aiuola grande. La fotografano tutti."],
        ferito: ["Malumore rovescia un sacco di polline su {A}: occhi a mandarino e naso che cola."],
        male: ["Malumore semina prati in ogni via. {A} apre una pescheria al chiuso, senza fiori né mantello."]
      },
      caso: {
        ok: ["Uno starnuto da polline di {A} è così forte che spegne la miccia del petardo del cattivo.",
          "Il polline fa lacrimare {A}: il ladro crede a un pianto e si commuove, restituisce tutto. ¦ Etciù."],
        perde: ["{A} starnutisce venti volte davanti al fiorista: il quartiere capisce e prende appunti."],
        ferito: ["Attraversando il parco in fiore {A} perde la mira e finisce a testa in giù in un cespuglio."],
        male: ["La primavera non finisce mai. {A} mette il mantello nell'armadio con i fazzoletti, per sempre."]
      } },
    "Le Calamite": { tag: "",
      colpo: {
        ok: ["Malumore accende la calamita gigante: si attacca lui, con la cintura, e {A} passa di fianco.",
          "Il cattivo lancia calamite: si incollano tutte al frigo del bar e {A} ha il tempo di reagire."],
        perde: ["Malumore vende calamite da frigo con scritto «{A} molle qui». Ogni casa ne ha una."],
        ferito: ["Malumore appiccica calamite sul costume di {A}: resta incollata la padella e si suona a ogni passo."],
        male: ["Malumore mette calamite sotto ogni marciapiede. {A} si trasferisce su un gommone di plastica."]
      },
      caso: {
        ok: ["Dal frigo cadono cento calamite: {A} molla, si sdraia e il ladro ci scivola sopra come su biglie.",
          "Passa la gru a calamita dello sfasciacarrozze: {A} si affloscia, ma il furgone dei ladri vola in cielo."],
        perde: ["{A} si sgonfia davanti al frigo del nipote pieno di calamite: la zia lo annuncia al mercato."],
        ferito: ["Durante il salvataggio passa un negozio di souvenir: {A} molla e un'insegna resta nel mantello."],
        male: ["La collezione del portiere arriva a mille calamite. {A} trasloca su un peschereccio. Di legno."]
      } },
    "Le Barzellette": { tag: "",
      colpo: {
        ok: ["Malumore racconta una barzelletta, ma dimentica il finale. {A} aspetta, sbadiglia e lo ferma.",
          "Il cattivo legge il libro delle barzellette: non le capisce nessuno, nemmeno lui. {A} passa oltre."],
        perde: ["Malumore racconta in tv la barzelletta che stende {A}. Ora la sanno anche i bambini. ¦ Toc toc."],
        ferito: ["Malumore urla il finale di una barzelletta vecchia: {A} ride tanto che gli esce il caffè dal naso."],
        male: ["Malumore assume un comico per seguire {A} ovunque. Meglio lavorare al catasto, dove non ride nessuno."]
      },
      caso: {
        ok: ["Il panettiere racconta una barzelletta: {A} ride, lascia cadere il sacco di farina e acceca il ladro.",
          "La barzelletta del tassista fa ridere così tanto che anche il ladro si piega, e {A} riprende il bottino."],
        perde: ["{A} rotola ridendo per una barzelletta sul pinguino in pieno salvataggio: il video è ovunque."],
        ferito: ["Un bambino grida una barzelletta a {A} in pieno volo: capriola dal ridere e mantello nel gelato."],
        male: ["Una barzelletta sentita in ascensore fa ridere {A} per una settimana. Il mantello? Può aspettare per sempre."]
      } },
    "I Gelati": { tag: "",
      colpo: {
        ok: ["Malumore offre un cono gigante a {A}: si scioglie prima di arrivare e gli cola nella manica.",
          "Il camioncino di Malumore insegue {A} con la musichetta: cinquanta bambini lo circondano e lo svuotano."],
        perde: ["Malumore porta il gelato davanti alle telecamere: {A} si affloscia e il segreto esce in diretta."],
        ferito: ["Malumore lancia una coppa al pistacchio su {A}: gambe di panna e un capello verde fino a sera."],
        male: ["Malumore apre gelaterie in ogni via. {A} parte per il Polo Sud a studiare i pinguini."]
      },
      caso: {
        ok: ["Passa il gelataio: {A} si mette in coda a occhi chiusi e il ladro resta imbottigliato nella fila.",
          "A {A} cade il gelato sulla faccia del rapinatore, che non vede più niente e si arrende. ¦ Fragola."],
        perde: ["Al parco {A} si accascia davanti a un cono: il gelataio lo scrive sul cartello del chiosco."],
        ferito: ["Sfiorando un cono in corsa {A} perde forza e finisce col naso nella vaschetta del cioccolato."],
        male: ["La zia del piano di sopra porta a {A} il gelato ogni sera. Con le gambe di panna, meglio il divano."]
      } },
    "Il Mal d'Auto": { tag: "",
      colpo: {
        ok: ["Malumore carica {A} sul furgone, ma guida così male che si sente male lui e spalanca le portiere.",
          "Il cattivo fa curve a raffica: {A} guarda fisso l'orizzonte e gli dà indicazioni sbagliate. ¦ Sinistra!"],
        perde: ["Malumore scrive sul bus di linea «{A} sta male in curva». La città lo vede passare ogni mezz'ora."],
        ferito: ["Malumore porta {A} in giro sui tornanti: faccia verde pisello e costume tutto spiegazzato."],
        male: ["Malumore compra tutte le navette. {A} appende il mantello e si iscrive al club dei pedoni."]
      },
      caso: {
        ok: ["Sul taxi {A} ha la nausea e chiede di fermarsi: il taxi inchioda davanti al covo del ladro. ¦ Casualità.",
          "{A} guarda fuori per la nausea e vede il bottino sul furgone accanto. Segnalato e recuperato."],
        perde: ["{A} sbianca sul bus del centro, in piena missione: la signora col carrello avvisa tutti i passeggeri."],
        ferito: ["Sul taxi della missione {A} si sente girare: scende di corsa e il mantello resta chiuso nella portiera."],
        male: ["Ogni missione vuole un passaggio in auto. {A} cambia mestiere: ora va a piedi e porta la posta."]
      } },
    "Le Zanzare": { tag: "",
      colpo: {
        ok: ["Malumore libera una zanzara addestrata contro {A}, ma la bestiola sceglie il collo del padrone.",
          "Malumore lancia zanzare su {A}: il pipistrello del campanile le mangia tutte e chiede il bis."],
        perde: ["Malumore stampa adesivi «{A} + zanzara = fine». Sono attaccati su tutte le zanzariere."],
        ferito: ["Malumore chiude {A} con dieci zanzare: all'uscita è un pomfo unico, e si gratta fino a Pasqua."],
        male: ["Malumore crea una palude in centro. {A} si trasferisce in alta montagna a fare il formaggio."]
      },
      caso: {
        ok: ["Una zanzara si posa sul ladro: {A} lo schiaffeggia via per sbaglio e lui molla il bottino. ¦ Ciac!",
          "Lo zampirone di {A} fa così tanto fumo che il ladro tossisce e si arrende, senza neanche vederci."],
        perde: ["{A} scappa sventolando il mantello per una sola zanzara: l'intera sagra ha il video."],
        ferito: ["In pieno appostamento {A} si prende un pomfo sul naso: gambe molli e un naso da pomodoro."],
        male: ["Il nuovo laghetto del parco sforna zanzare tutta l'estate. {A} si chiude in zanzariera e legge."]
      } },
    "L'Acqua": { tag: "",
      colpo: {
        ok: ["Malumore tira la pompa del giardino, ma la tiene al contrario e si lava i baffi. {A} applaude.",
          "Il cattivo arriva coi gavettoni: {A} apre un ombrello enorme e l'acqua rimbalza sui tirapiedi. ¦ Doccia."],
        perde: ["Malumore scrive sulla fontana grande «{A} si affloscia se si bagna». Tutti riempiono i secchi."],
        ferito: ["Malumore rovescia un secchio su {A}: costume ristretto di due taglie, a maniche corte."],
        male: ["Malumore mette idranti in ogni via. {A} lascia il mantello e va nel deserto con un cammello."]
      },
      caso: {
        ok: ["Comincia a piovere: {A} si ripara sotto il tendone del fruttivendolo, proprio dove scappava il ladro.",
          "Una pozzanghera schizza verso {A}: salto da pantera e atterraggio sulla schiena del furfante. ¦ Che scatto."],
        perde: ["{A} si sgonfia per un bicchiere rovesciato al bar: il cameriere avvisa l'intero marciapiede."],
        ferito: ["La signora innaffia i gerani e centra {A} in pieno volo: mantello che gocciola e raffreddore."],
        male: ["In città piove da giorni e {A} si arrende: apre una lavanderia a secco, senza mantello."]
      } },
    "Il Sole": { tag: "",
      colpo: {
        ok: ["Malumore punta uno specchio al sole su {A}, ma riflette in pieno sulla sua pelata. ¦ Scottatura.",
          "{A} apre l'ombrellone del bar, ordina una granita e aspetta: Malumore suda e crolla per primo."],
        perde: ["Malumore scrive in cielo con il fumo «Al sole {A} è uno straccio». Tutti alzano il naso."],
        ferito: ["Malumore accende riflettori da spiaggia su {A}: faccia rosso pomodoro col segno degli occhiali."],
        male: ["Malumore sposta le nuvole via per tutta l'estate. {A} si mette a lavorare solo di notte."]
      },
      caso: {
        ok: ["Col sole a picco {A} si ripara sotto un balcone, proprio dove il ladro voleva atterrare. Preso.",
          "{A} si scioglie in mezzo alla strada: il rapinatore gli inciampa addosso e perde tutto il bottino."],
        perde: ["In spiaggia {A} si squaglia e implora un ombrellone: il bagnino lo urla col megafono."],
        ferito: ["Un salvataggio a mezzogiorno: {A} finisce col mantello fumante e il naso da peperone."],
        male: ["Arriva un'estate infinita. {A} chiude con le missioni e va a lavorare nelle celle frigo."]
      } },
    "Il Sonno": { tag: "",
      colpo: {
        ok: ["Malumore canta una ninna nanna, ma la sa così bene che si addormenta lui. {A} gli rimbocca la coperta.",
          "Il cattivo sparge camomilla in piazza: {A} tira fuori la moka della zia e resta in piedi. ¦ Doppia."],
        perde: ["Malumore mette cuscini giganti con la scritta «{A} crolla qui». Tutta la città ne compra uno."],
        ferito: ["Malumore accende un film lentissimo davanti a {A}: russata, bava e torcicollo da divano."],
        male: ["Malumore regala materassi a tutti. {A} ne prova uno e da quel giorno li collauda: basta mantello."]
      },
      caso: {
        ok: ["{A} si appisola sul marciapiede e il ladro ci inciampa sopra, col sacco in mano. ¦ Missione a letto.",
          "Sbadigliando, {A} fa sbadigliare il ladro, che si siede e si addormenta prima della volante."],
        perde: ["{A} russa in diretta mentre salva un gatto: ora tutta la città sa a che ora crolla."],
        ferito: ["{A} si addormenta a metà volo: risveglio sul tetto di un pollaio con le piume in bocca."],
        male: ["{A} si addormenta in missione e scopre che il mantello è un ottimo pigiama. Fine dei voli."]
      } },
    "La Fame": { tag: "",
      colpo: {
        ok: ["Malumore sventola lasagne davanti a {A}, che gliele mangia tutte, teglia quasi compresa, e si rialza.",
          "Il cattivo si mangia un panino in faccia a {A}: un gabbiano glielo strappa e lui resta a digiuno."],
        perde: ["Malumore trasmette la pancia di {A} che brontola in diretta: ora lo sanno tutti i fornai."],
        ferito: ["Malumore nasconde il pranzo di {A}: per un'ora si morde il mantello e ci resta il segno dei denti."],
        male: ["Malumore chiude tutti i forni della città. {A} apre una trattoria e non esce più dalla cucina."]
      },
      caso: {
        ok: ["A metà inseguimento {A} sente la focaccia: segue il profumo e trova il ladro che ne comprava un pezzo.",
          "La pancia di {A} brontola così forte che i rapinatori scambiano il rumore per un cane e scappano."],
        perde: ["{A} sviene dal fornaio davanti alla pizza bianca: la coda intera lo annota in agenda."],
        ferito: ["Per la fame {A} morde un lingotto della refurtiva credendolo un torrone: un dente resta ballerino."],
        male: ["La fame vince: durante un allarme {A} resta al tavolo del matrimonio. Meglio recensire ristoranti."]
      } },
    "Il Vento": { tag: "",
      colpo: {
        ok: ["Malumore accende la ventola gigante contro {A}, ma gli risucchia il parrucchino: la spegne di corsa.",
          "Il cattivo scatena un turbine: {A} si ancora al lampione col mantello e aspetta che finisca la corrente."],
        perde: ["Malumore appende girandole in tutta la città con scritto «{A} vola via». Nessuno può non capire."],
        ferito: ["Malumore soffia il ventilatore industriale su {A}: capelli dritti e occhi che lacrimano."],
        male: ["Malumore monta turbine a ogni angolo. {A} lascia i tetti e va a sorvegliare una cantina."]
      },
      caso: {
        ok: ["Una folata porta via {A} col mantello e lo deposita proprio sul tetto del ladro. ¦ Servizio porta a porta.",
          "Una folata strappa il bottino al ladro e lo spinge dritto tra le braccia di {A}. ¦ Grazie, vento."],
        perde: ["{A} vola come un sacchetto davanti al mercato: il fruttivendolo lo grida a tutte le bancarelle."],
        ferito: ["Il vento incolla il mantello in faccia a {A} durante il salto: atterraggio tra le mutande stese."],
        male: ["Ogni giorno tira tramontana. Il mantello diventa un aquilone e {A} resta al parco a farlo volare."]
      } },
    "Il Rumore": { tag: "r",
      colpo: {
        ok: ["Malumore porta un martello pneumatico, ma odia il rumore: lo spegne subito e chiede scusa. {A} ride.",
          "Il cattivo suona una tromba da stadio: {A} usa le cuffie del nipote e gli spegne il generatore."],
        perde: ["Malumore appende un campanaccio ad ogni drone: {A} si accartoccia e la città capisce come si fa."],
        ferito: ["Malumore batte un coperchio dietro a {A}: orecchie che fischiano e capelli dritti per tutto il giorno."],
        male: ["Malumore regala un trapano a ogni condomino. {A} si ritira in un monastero a potare le rose."]
      },
      caso: {
        ok: ["Passa un camion dei rifiuti: {A} si tappa le orecchie con due bignè e scivola dritto sul rapinatore.",
          "Il rumore fa crollare {A} a terra, proprio mentre il ladro ci inciampa: caduta doppia, bottino salvo."],
        perde: ["Allo stadio {A} si rannicchia al primo coro: diecimila tifosi capiscono come si vince la partita."],
        ferito: ["Un martello pneumatico durante il salvataggio: {A} sobbalza e finisce nel secchio della malta."],
        male: ["Sotto casa aprono un cantiere di tre anni. {A} consegna il mantello e affitta una baita sperduta."]
      } },
    "Le Scale": { tag: "",
      colpo: {
        ok: ["Malumore blocca l'ascensore di {A}, ma deve salire anche lui: al terzo piano è a terra e si arrende.",
          "Il cattivo costruisce dieci rampe: {A} scivola giù sulla ringhiera e passa senza fare un gradino. ¦ Uiii."],
        perde: ["Malumore scrive sulla scalinata del duomo «{A} crolla al quarto gradino». I turisti lo leggono."],
        ferito: ["Malumore obbliga {A} a salire sei piani a piedi: fiatone da mantice e polpacci di pietra."],
        male: ["Malumore toglie tutti gli ascensori. {A} lascia il mantello e va a vivere in una casetta a un piano."]
      },
      caso: {
        ok: ["Il gatto è al quinto piano senza ascensore: {A} chiama da sotto con la scatoletta e il gatto scende.",
          "{A} si blocca sul secondo gradino per il fiatone, e il ladro, che scendeva, ci inciampa in pieno."],
        perde: ["{A} si siede a metà rampa ansimando: l'intero condominio si affaccia e segna il segreto."],
        ferito: ["Per le scale mobili rotte {A} arriva in cima con le gambe tremanti e il fiato a pezzi."],
        male: ["Chiamano {A} dal nono piano senza ascensore. Il mantello resta in portineria: basta missioni."]
      } },
    "Il Lunedì": { tag: "",
      colpo: {
        ok: ["Malumore attacca di lunedì, ma si sveglia tardi pure lui: arriva martedì e {A} è in gran forma.",
          "{A} strappa il calendario di Malumore alla pagina di venerdì: il cattivo va in weekend e lascia tutto."],
        perde: ["Malumore stampa calendari con ogni lunedì cerchiato e la faccia di {A} floscia. Vanno a ruba."],
        ferito: ["Malumore suona una sveglia da lunedì nell'orecchio di {A}: pigiama sotto il costume e occhi a mezz'asta."],
        male: ["Malumore rende tutti i giorni lunedì. {A} si prende la pensione, dove è sempre domenica."]
      },
      caso: {
        ok: ["È lunedì: {A} dorme in piedi contro la saracinesca, che cade sul ladro proprio all'uscita.",
          "Lunedì mattina il ladro sbadiglia quanto {A}: si siedono insieme a fare colazione e lui confessa."],
        perde: ["Di lunedì {A} si presenta in ciabatte al salvataggio: ora i cattivi segnano la data in rosso."],
        ferito: ["È lunedì: {A} infila la tuta al rovescio, inciampa nelle maniche e si sbuccia l'orgoglio."],
        male: ["Il lavoro nuovo ha turni del lunedì all'alba. {A} dice basta ai tetti e sceglie solo il divano."]
      } },
    "I Complimenti": { tag: "",
      colpo: {
        ok: ["Malumore prova a dire «che bel costume», ma gli viene il mal di pancia dallo sforzo. {A} scappa.",
          "Il cattivo legge complimenti dal foglietto con voce da segreteria: {A} non sente nemmeno un brivido."],
        perde: ["Malumore mette un altoparlante che dice «Che bravura!» con la foto di {A}. Ora tutti lo ripetono."],
        ferito: ["Malumore grida «che mascella!» a {A}: guance di fuoco, ginocchia molli e mantello a terra."],
        male: ["Malumore assume cento ammiratori finti. {A} si ritira per timidezza e passa a lavorare di notte."]
      },
      caso: {
        ok: ["La signora grida «che eroismo!»: {A} arrossisce a tal punto che il ladro, al semaforo, si ferma.",
          "Un bimbo dice a {A} «sei un mito»: gambe molli, caduta, e il ladro finisce sotto. ¦ Che tonfo utile."],
        perde: ["{A} si liquefa davanti a un «bel ciuffo» del barbiere: la voce gira in ogni bottega."],
        ferito: ["Una pensionata fa i complimenti a {A} sul più bello: rossore fino alle orecchie e passo a budino."],
        male: ["Tutto il quartiere loda {A} senza tregua. Per non sciogliersi del tutto, il mantello va in cantina."]
      } },
    "Il Telefono che Squilla": { tag: "r",
      colpo: {
        ok: ["Malumore chiama {A} a raffica, ma c'è il silenzioso: si scarica soltanto la batteria del cattivo.",
          "Malumore chiama {A}, ma sbaglia numero e risponde un venditore di materassi: due ore al palo."],
        perde: ["Malumore stampa il numero di {A} sui muri con «chiama ora»: la città intera sa cosa succede."],
        ferito: ["Malumore fa squillare venti telefoni insieme: {A} si contorce e si aggroviglia nel filo del citofono."],
        male: ["Malumore dà il numero di {A} a ogni call center. Il mantello va in soffitta, il telefono nel fiume."]
      },
      caso: {
        ok: ["Nel buio squilla il telefono del ladro: {A} si affloscia, ma i vigili ora sanno dove cercare.",
          "{A} lancia il telefono che squilla dalla finestra e centra il cappello del rapinatore in fuga."],
        perde: ["Squilla il telefono in piena missione: {A} si affloscia tra i passanti, con la suoneria al massimo."],
        ferito: ["Al primo trillo {A} sobbalza e si tira il costume fin sulle orecchie, poi cade nella fioriera."],
        male: ["Il telefono suona ogni notte per la riunione di condominio. {A} va a pascolare pecore, dove non c'è campo."]
      } },
    "Il Caffè": { tag: "",
      colpo: {
        ok: ["Malumore offre un espresso a {A}, ma la macchinetta è rotta ed esce solo brodino. ¦ Che fortuna.",
          "Il cattivo apre la moka gigante per {A}: i tirapiedi sentono l'aroma e chiedono la pausa. ¦ Puntuali."],
        perde: ["Malumore accende l'insegna «Un caffè e {A} crolla». Ogni barista della città lo sa a memoria."],
        ferito: ["Malumore versa un ristretto nel termos di {A}: mani che tremano e baffi di schiuma."],
        male: ["Malumore apre un bar in ogni condominio. {A} va a pascolare pecore dove si beve solo latte."]
      },
      caso: {
        ok: ["Il barista inciampa e il caffè macchia il ladro: {A} segue le gocce a naso tappato e lo trova.",
          "{A} sente odore di caffè, tappa il naso col mantello e scatta: il ladro non se lo aspettava."],
        perde: ["{A} collassa sul bancone per un cappuccino: la cassiera lo scrive sullo scontrino di tutti."],
        ferito: ["Un cameriere passa col vassoio dei caffè sotto il naso di {A}: palpebre a serranda."],
        male: ["Ogni salvataggio finisce con un caffè offerto a {A}. Basta: via il mantello, ora si vendono tisane."]
      } },
    "La Polvere": { tag: "",
      colpo: {
        ok: ["Malumore sbatte un tappeto in faccia a {A}, ci si arrotola dentro e finisce giù in cortile.",
          "Malumore soffia polvere su {A}: l'aspirapolvere della portinaia si accende e risucchia i suoi piani."],
        perde: ["Malumore scrive «{A} qui sviene» col dito su tutte le auto impolverate della città."],
        ferito: ["Malumore rovescia un sacco di polvere su {A}: starnuti a mitraglia e capelli grigi da centenario."],
        male: ["Malumore smonta tutti gli aspirapolvere del mondo. {A} emigra su un'isola con il vento forte."]
      },
      caso: {
        ok: ["Durante il salvataggio {A} alza polvere in soffitta: il ladro, accecato, finisce nel baule.",
          "In cantina {A} crolla sulla polvere e dopo un po' si vedono le impronte del ladro. Trovato."],
        perde: ["Al mercatino dell'usato {A} sviene sollevando un centrino: i rigattieri fanno girare la voce."],
        ferito: ["Spostando un armadio per cercare un gatto, {A} esce grigio topo e con un ragno in testa."],
        male: ["La nuova casa di {A} è piena di polvere. La pulizia dura anni: niente più tetti, si lucidano mobili."]
      } },
    "Il Freddo": { tag: "",
      colpo: {
        ok: ["Malumore accende i condizionatori, ma si gela lui nel cappotto leggero. {A} gli presta una sciarpa.",
          "Il cattivo spara neve finta: {A} indossa tre paia di calze e il passamontagna di lana. ¦ Calduccio."],
        perde: ["Malumore scrive sul termometro del corso «{A} si blocca sotto i dieci gradi». Tutti controllano."],
        ferito: ["Malumore apre il freezer davanti a {A}: naso rosso, denti a nacchere e voce tremolante."],
        male: ["Malumore abbassa il riscaldamento a tutta la città. {A} va a vendere noci di cocco ai tropici."]
      },
      caso: {
        ok: ["{A} trema così forte per il gelo che scuote il banco del ladro e la refurtiva cade. ¦ Vibrazione.",
          "Si spalanca la cella frigo: {A} si rifugia nel forno spento della pizzeria e ci trova il ladro. ¦ Caldo."],
        perde: ["{A} batte i denti in diretta davanti al reparto surgelati: il quartiere lo sa prima di sera."],
        ferito: ["Un gelato cade nel colletto di {A} a metà salto: schiena rigida come una tavola."],
        male: ["Arriva l'inverno e il mantello non scalda niente: {A} lo trasforma in plaid e resta sul divano."]
      } },
    "Il Caldo": { tag: "",
      colpo: {
        ok: ["Malumore accende stufe in piazza per {A}, ma nel mantello di velluto crolla prima lui.",
          "Malumore alza il termostato della città: la corrente salta, torna il fresco e {A} lo acchiappa."],
        perde: ["Malumore pubblica il bollettino: «Sopra i 30 gradi {A} è uno straccio». Il meteo lo ripete."],
        ferito: ["Malumore regala a {A} una tuta di lana e la chiama «estiva»: costume incollato e faccia color aragosta."],
        male: ["Malumore porta il deserto in centro. {A} si ritira a stagionare formaggi in una grotta fresca."]
      },
      caso: {
        ok: ["{A} apre un frigo del supermercato per rinfrescarsi: il ladro nascosto tra i surgelati si arrende.",
          "Per il caldo {A} si tuffa nella vasca del parco: l'onda travolge il ladro col bottino. ¦ Splash."],
        perde: ["Al mercato {A} si scioglie su una cassa di meloni: il fruttivendolo racconta tutto ai clienti."],
        ferito: ["Un salvataggio a quaranta gradi: {A} si appiccica alla panchina e si strappa i pantaloni."],
        male: ["Arriva un'ondata di caldo lunga un anno. {A} lascia il costume in freezer e passa a vendere gelati."]
      } },
    "Dire le Bugie": { tag: "",
      colpo: {
        ok: ["Malumore chiede «sono bello?»: {A} non può mentire, dice «no» e lui corre a piangere allo specchio.",
          "Il cattivo pretende da {A} una bugia sul suo alito, riceve la verità e scappa a lavarsi i denti."],
        perde: ["Malumore porta in tv la macchina della verità: «{A} non può mentire senza crollare». Ora tutti chiedono."],
        ferito: ["Malumore strappa a {A} un «sì» falso: lingua annodata e naso che pizzica tutto il giorno."],
        male: ["Malumore fa domande imbarazzanti in diretta. {A} lascia il mantello e sparisce dove nessuno chiede niente."]
      },
      caso: {
        ok: ["Il ladro travestito chiede «sembro il postino?»: {A} risponde «no» e lo consegna al vigile. ¦ Onestà.",
          "{A} non riesce a fingere sorpresa e dice «lo so chi sei»: il furfante si arrende per l'imbarazzo."],
        perde: ["{A} dice «non ho paura» e crolla a terra: tutta la piazza capisce che basta una bugia."],
        ferito: ["La nonna chiede se il ragù era buono, {A} mente ed eccole: gambe di ricotta per tutta la missione."],
        male: ["{A} dice «bella giacca» a una giacca orrenda e crolla. Basta cortesie e tetti: si va a vivere in un faro."]
      } },
    "Il Traffico": { tag: "",
      colpo: {
        ok: ["Malumore crea un ingorgo per bloccare {A}, ma ci resta dentro col furgone e il clacson rotto.",
          "{A} molla il traffico, prende la bici del panettiere e passa tra le auto. Malumore è ancora in coda."],
        perde: ["Malumore scrive sui pannelli luminosi «{A} in coda si spegne». Lo leggono tutti i pendolari."],
        ferito: ["Malumore intasa la rotonda attorno a {A}: clacson nelle orecchie e il mantello schiacciato in portiera."],
        male: ["Malumore toglie tutti i semafori. {A} molla e va ad allevare capre in una valle senza strade."]
      },
      caso: {
        ok: ["{A} si arena nel traffico: per noia apre la portiera e il ladro in motorino ci finisce contro.",
          "In coda {A} sbadiglia e stira le braccia: il rapinatore che scappa tra le auto ci sbatte contro."],
        perde: ["In pieno ingorgo {A} piange sul volante: un autista fa il video e lo manda a mezza città."],
        ferito: ["Il salvataggio finisce in tangenziale: {A} scende dal tetto di un camion e perde una scarpa."],
        male: ["La nuova ZTL chiude il quartiere e l'ingorgo è eterno. {A} appende il mantello allo specchietto."]
      } },
    "Il Colore Rosso": { tag: "",
      colpo: {
        ok: ["Malumore sventola un drappo rosso contro {A}, ma un caprone di passaggio carica proprio lui. ¦ Olé.",
          "Il cattivo dipinge tutto di rosso: {A} mette gli occhiali verdi da saldatore e passa indenne. ¦ Verde."],
        perde: ["Malumore dipinge di rosso il municipio con la scritta «{A} si spegne così». Tutti corrono a comprare vernice."],
        ferito: ["Malumore lancia un palloncino di vernice rossa su {A}: gambe molli e costume color peperone."],
        male: ["Malumore tinge ogni muro di rosso. {A} lascia il mantello e apre un negozio di vernici solo blu."]
      },
      caso: {
        ok: ["Il semaforo diventa rosso: {A} chiude gli occhi, allunga il piede alla cieca e il ladro ci inciampa.",
          "Passano i pompieri: {A} si gira per non vedere rosso e si trova naso a naso col ladro. ¦ Eccolo."],
        perde: ["{A} si affloscia davanti a un cocomero aperto: il fruttivendolo lo annuncia a tutto il mercato."],
        ferito: ["Un vestito rosso in vetrina coglie {A} a metà volo: atterraggio sul carrello della spesa."],
        male: ["A Natale la città è tutta rossa: {A} chiude il mantello nel cassetto e va a impacchettare regali blu."]
      } },
    "La Mamma che Chiama": { tag: "",
      colpo: {
        ok: ["Malumore imita la voce della mamma, ma sbaglia il soprannome: {A} se ne accorge e gli toglie il megafono.",
          "Il cattivo chiama la mamma di {A} per spiare: lei gli parla due ore di bollette e lui si arrende."],
        perde: ["Malumore stampa la chat «torna a casa» sui manifesti: ora sanno tutti chi comanda {A}."],
        ferito: ["Malumore suona al megafono un vocale della mamma: {A} infila la maglia di lana sul costume. Ad agosto."],
        male: ["Malumore dice tutto alla mamma di {A}. Lei ordina «a casa», e il mantello diventa uno strofinaccio."]
      },
      caso: {
        ok: ["Chiama la mamma a metà salvataggio: {A} le mette il vivavoce e la sua ramanzina fa piangere il ladro.",
          "La mamma strilla «copriti!»: {A} si infila il cappuccio e passa senza farsi vedere dai banditi."],
        perde: ["La mamma arriva in piazza con la sciarpa e {A} obbedisce subito: la folla prende nota."],
        ferito: ["Mentre {A} lotta col ladro, mamma richiama: nella fretta di rispondere il mantello resta nella porta."],
        male: ["La mamma ha bisogno di un passaggio ogni giorno. {A} lascia i tetti e fa da autista in famiglia."]
      } },
    "Dire di No": { tag: "",
      colpo: {
        ok: ["Malumore chiede il portafoglio per favore: {A} non dice no, gli dà i buoni sconto scaduti.",
          "Il cattivo chiede di arrendersi: {A} risponde «sì, domani», segna la data e nel frattempo lo ferma. ¦ Agenda."],
        perde: ["Malumore va in radio: «Chiedete qualsiasi cosa a {A}, non sa rifiutare». Il telefono non smette più."],
        ferito: ["Malumore chiede a {A} di portargli una valigia di sassi: non sa dire no, e la schiena si blocca."],
        male: ["Malumore chiede a {A} di lasciare i tetti, per favore. Non sa dire no: il mantello va in lavatrice."]
      },
      caso: {
        ok: ["Il ladro chiede «mi tieni la borsa?»: {A} dice sì, la tiene, e il bottino è recuperato. ¦ Gentilezza.",
          "Una signora chiede di reggerle il cane: il ladro inciampa nel guinzaglio teso in mano a {A}. ¦ Prego."],
        perde: ["{A} accetta tre traslochi e due torte nella stessa mattina: il quartiere capisce e si mette in coda."],
        ferito: ["Durante il salvataggio uno chiede a {A} di spingergli l'auto: impossibile rifiutare, pantaloni strappati."],
        male: ["Il condominio chiede a {A} di fare l'amministratore. Impossibile rifiutare: il mantello resta appeso."]
      } },
    "I Piccioni": { tag: "",
      colpo: {
        ok: ["Malumore sparge mangime su {A}: i piccioni si abbuffano, poi sporcano il cappello a Malumore.",
          "Il cattivo libera piccioni su {A}, ma il gatto del bar si stira e li fa volare tutti via."],
        perde: ["Malumore addestra i piccioni a portare volantini «{A} li teme». Ne arrivano su ogni balcone."],
        ferito: ["Malumore fa piovere piccioni su {A}: gambe molli e il mantello con una firma bianca."],
        male: ["Malumore porta in città diecimila piccioni. {A} emigra su un faro dove vivono solo i gabbiani."]
      },
      caso: {
        ok: ["Uno stormo si alza: {A} cade a terra, il ladro si gira a guardare e sbatte contro il chiosco.",
          "I piccioni assalgono il panino del rapinatore e lo fanno scappare. {A} li guarda tremando da lontano."],
        perde: ["In piazza Duomo un piccione si posa su {A}, che urla: i turisti fotografano e postano."],
        ferito: ["Durante il salvataggio un piccione becca il casco: {A} sviene sulla bancarella dei formaggi."],
        male: ["Un piccione fa il nido nel costume di {A}. Sfrattarlo è impossibile: si va in pensione."]
      } }
  };
  var senza = {
    colpo: {
      ok: ["Tutti sanno il punto debole di {A}, e così tutta la via lo nasconde in cantina prima che arrivi Malumore.",
        "Malumore ha comprato il punto debole di {A} in offerta, tre per due. Scaduto. ¦ Tutti e tre.",
        "Malumore svela in piazza il punto debole di {A}. «Lo sappiamo!» risponde la piazza. Gli passa la voglia.",
        "Malumore punta contro {A} il suo famoso punto debole, ma tiene la scatola al contrario. Crolla lui."],
      ferito: ["Ormai il punto debole di {A} si vende in edicola. Malumore ne ha una bustina: mantello floscio per giorni.",
        "Malumore lancia il punto debole contro {A}, che si abbassa. Quasi abbastanza: ciuffo afflosciato.",
        "Il punto debole di {A} è pure sui cartelloni. Malumore ne stacca uno: gambe molli e passo da budino.",
        "{A} fa finta di niente davanti al suo punto debole. La faccia tiene, le ginocchia fanno «gnic»."],
      male: ["Il punto debole di {A} è diventato una canzone dell'estate. Così non si lavora: mantello in soffitta.",
        "Malumore apre un negozio col punto debole di {A} sotto casa. Più facile cambiare lavoro che strada.",
        "Tutta la città conosce il punto debole di {A} e manda consigli. Alla centesima lettera, addio tetti.",
        "Malumore regala a {A} il suo punto debole col fiocco. Che pensiero gentile: basta litigare, basta mantello."]
    },
    caso: {
      ok: ["Nel mezzo del salvataggio spunta il punto debole di {A}. Tutta la fila dell'autobus ci si mette davanti.",
        "Ormai la città è attenta: dove passa {A}, il punto debole lo spostano prima i netturbini. Via libera.",
        "Un signore vede {A} e nasconde il punto debole sotto il cappello. Salvataggio riuscito, cappello perso.",
        "Sul posto c'è il punto debole di {A}, ma anche un cartello: «Attenzione, eroe sensibile». Aggirato."],
      ferito: ["Tutti gridano a {A} «attenzione, il tuo punto debole!». Nel girarsi a ringraziare ci finisce dentro.",
        "Un turista offre a {A} il famoso punto debole per una foto. Bella foto. ¦ Mantello molle.",
        "{A} evita il punto debole a destra e lo trova a sinistra. Metà costume si affloscia, l'altra saluta.",
        "Il quartiere dedica a {A} una statua del suo punto debole. All'inaugurazione gambe di gelatina."],
      male: ["A ogni salvataggio qualcuno chiede a {A} «ma è vero che…?». È vero. Il mantello va nell'umido.",
        "Il punto debole di {A} spunta in diretta tv e il pubblico ride di gusto. Nuova carriera: il cabaret.",
        "Per evitare il punto debole {A} fa giri sempre più larghi. Al quarto arriva al mare e ci resta.",
        "Un'azienda paga {A} per fare pubblicità al suo punto debole. Stipendio fisso, niente più tetti."]
    }
  };
  var ruba = ["{A} perde la sfida e per pegno confessa il punto debole. {B} se lo prende: era il più comodo della città.",
    "Chi vince sceglie: {B} vuole il punto debole di {A}, che non capita quasi mai. Affare fatto, segreto uscito.",
    "{B} vince ai dadi e si fa dare il punto debole di {A}. Il suo era molto più scomodo.",
    "Sfida a obbligo o verità: {A} dice la verità. {B} si tiene quel punto debole e tutta la città lo viene a sapere."], guai = ["«Non resiste a quella cosa!» urla la spalla di {A} durante la sfida. {B} vince e si prende il punto debole.",
    "La spalla di {A} porta alla sfida la lista dei punti deboli. {B} la legge, vince e sceglie il migliore."], corsa = {
    con: ["Sulla strada del municipio non c'è traccia del punto debole di {A}. {B} invece trova subito il suo. ¦ In saldo.",
      "{A} gira largo intorno al suo punto debole e arriva sotto il municipio. {B} ha scelto la scorciatoia sbagliata.",
      "Malumore ha sparso punti deboli dappertutto, ma quello di {A} era finito. {B} avanza in punta di piedi.",
      "{A} supera il suo punto debole a occhi chiusi, contando fino a dieci. {B} arriva appena a tre.",
      "Il punto debole di {A} oggi ha il giorno di riposo: strada libera. {B} fa i conti col proprio."],
    senza: ["Tutti sanno il punto debole di {A}, e tutti lo tolgono di mezzo al suo passaggio. {B} non ha chi sgombera.",
      "{A} corre gridando «lo so, lo so!» al proprio punto debole. {B} si ferma a guardare la scena.",
      "La città fa un cordone per tenere lontano il punto debole di {A}. {B} resta dalla parte sbagliata del cordone.",
      "Il punto debole di {A} è così famoso che ha l'agente: oggi è impegnato altrove. {B} rincorre."]
  };

  W.SG_ASTA_TEMI.push(con(base, { id: "superpoteri-debole", variante: "superpoteri", round: base.round.slice(0, 3).concat([quarto]) }));
  var I = F.eventi.incontro, D = F.eventi.duello, E = M.emergenze, T = M.testi;
  var frasi = con(F, { ogg: con(F.ogg, ogg), senza: con(F.senza, senza), eventi: con(F.eventi, {
    incontro: con(I, { ruba: con(I.ruba, { debole: ruba }), guai: con(I.guai, { debole: guai }) }), duello: con(D, { corsa: corsa }) }) });
  function giro(l) { return l.map(function (t) { return t === "giornalista" ? "caso" : t === "sospetto" ? "colpo" : t; }); }
  W.SG_ASTA_MONDI["superpoteri-debole"] = con(M, {
    id: "superpoteri-debole", posti: ["potere", "spalla", "covo", "debole"],
    emergenze: { attacco: E.attacco, robot: E.robot, rapina: E.rapina, trappola: E.trappola, caccia: E.caccia, assalto: E.assalto,
      colpo: { posto: "debole", nome: "Colpo al punto debole", e: "🎯" }, caso: { posto: "debole", nome: "Proprio quello!", e: "😱" } },
    notte: giro(M.notte), giorno: giro(M.giorno), duello: con(M.duello, { corsa: "debole" }),
    N: con(M.N, { peso: {"pochi":{"potere":0.725,"spalla":1.071,"covo":1.427,"debole":1.017},"medi":{"potere":0.822,"spalla":1.086,"covo":1.241,"debole":1.09},"tanti":{"potere":0.836,"spalla":1.009,"covo":1.249,"debole":1.146}} }),
    testi: con(T, {
      posto: con(T.posto, { debole: "💔 Debolezza" }), senza: con(T.senza, { debole: "Segreto uscito" }),
      spiega: con(T.spiega, { colpo: "Malumore colpisce dove fa più male: tocca ai punti deboli.", caso: "In piena missione spunta proprio il punto debole.",
        resa: "Malumore è all'angolo, lo ferma uno solo: decidono il punto debole e il potere." }),
      perde: con(T.perde, { debole: "❌ Tutti sanno il punto debole di {n}" }) }),
    frasi: frasi
  });
})();
