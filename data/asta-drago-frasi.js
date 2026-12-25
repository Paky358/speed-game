/* =========================================================
   🐉 L'ASTA · CACCIA AL DRAGO · il mondo e le frasi del racconto (25 dic 2026, il Cervello per il proprietario; bozze di un'altra chat).
   IN PROVA: lo vede solo IL PAPPONE (TEMI_IN_PROVA in js/games/asta.js). Lo stesso motore e lo stesso disegno dello zombie: qui il MONDO
   (SG_ASTA_MONDI.drago) e le FRASI (SG_ASTA_DRAGO). Le carte: data/asta-drago.js.
   LA STORIA: cavalieri improvvisati verso la tana del drago. 🐎 la cavalcatura (la partenza, sempre per prima, e la palude), ⚔️ l'arma (briganti, il drago in volo e il finale nella
   tana), 🧙 il compagno (bosco, troll; se va male se ne va), 🧪 la pozione (gigante, fattura = la cura). Nessuno muore, il drago si arrende: chi sbaglia torna al villaggio (🏘️).
   Le sorgenti e la guida: D:/SG-asta-prove/drago/ (LEGGIMI.md); questi due file li rifà D:/SG-asta-prove/monta-tema.js drago.
   ========================================================= */
window.SG_ASTA_DRAGO = {
 "ogg": {
  "Spada Magica": {
   "tag": "r",
   "briganti": {
    "ok": [
     "«O la borsa o la vita!» La spada magica di {A} si illumina e canta così bene che i briganti fanno il coro. ¦ Passaggio gratis.",
     "I briganti bloccano la strada e la spada di {A} parla: «Tu col cappello, tua mamma ti cerca». Tutti a casa."
    ],
    "perde": [
     "Il capo brigante ha paura del buio: la spada di {A} fa luce, se la tiene come lumino e saluta."
    ],
    "ferito": [
     "Ai briganti la spada canta un acuto fortissimo. Scappano tutti, e a {A} restano le orecchie che fischiano."
    ],
    "male": [
     "Davanti ai briganti la spada di {A} dice: «Stasera non mi va». Senza cantante, la spedizione è annullata."
    ]
   },
   "drago": {
    "ok": [
     "Il drago atterra per una fiammata, ma la spada di {A} gli canta una ninna nanna. Sbadiglia e va a letto.",
     "Il drago cala e si specchia nella spada di {A}. Si trova così bello che vola via a farsi fare il ritratto."
    ],
    "perde": [
     "Il drago plana, sente cantare la spada di {A} e se la porta via: nella tana mancava la musica."
    ],
    "ferito": [
     "La spada di {A} respinge la fiammata del drago, ma scotta: un lungo soffio sulle dita."
    ],
    "male": [
     "Il drago scende e la spada magica si spegne per la paura. {A} capisce l'antifona e torna a casa a cena."
    ]
   },
   "finale": [
    "Nella tana la spada di {A} canta la canzone di quando il drago era piccolo. Lui piange e apre il forziere.",
    "Il drago, abbagliato dalla spada magica di {A}, si copre gli occhi e il tesoro viene via in un attimo."
   ]
  },
  "Excalibur": {
   "tag": "r",
   "briganti": {
    "ok": [
     "«O la borsa o la vita!» {A} alza Excalibur: i briganti si inginocchiano. ¦ Credono di vedere un re.",
     "I briganti fermano {A}, riconoscono Excalibur e mettono in fila le spade: vogliono farsele benedire."
    ],
    "perde": [
     "Agguato! {A} pianta Excalibur in un sasso per fare scena. Figurone, ma la spada non esce più."
    ],
    "ferito": [
     "Contro i briganti {A} solleva Excalibur troppo in alto: la spalla fa crac e resta su, a salutare."
    ],
    "male": [
     "I briganti chiedono a {A} di provare che è Excalibur vera. Niente certificato: spada requisita e dietrofront."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende, vede Excalibur splendere e si ricorda di un vecchio re che gli stava antipatico. Via da {A}!",
     "Il drago sputa fuoco, {A} lo taglia in due con Excalibur e le due fiamme passano di lato. ¦ Precisione."
    ],
    "perde": [
     "Il drago adocchia Excalibur, se la prende per la collezione e lascia a {A} un autografo di consolazione."
    ],
    "ferito": [
     "Il drago soffia sulla lama di Excalibur, che diventa rovente: {A} si soffia sulle dita per un'ora."
    ],
    "male": [
     "Il drago dice che Excalibur è roba da re e chiede a {A} la corona. Senza corona, la caccia chiude."
    ]
   },
   "finale": [
    "Il drago si inchina a Excalibur: per legge antica il tesoro va a chi la porta, e {A} non dice di no.",
    "{A} pianta Excalibur davanti al forziere. Il drago tira per un'ora, non la sposta e si arrende. ¦ Tesoro tuo."
   ]
  },
  "Arco Elfico": {
   "tag": "",
   "briganti": {
    "ok": [
     "Briganti sulla strada! Una freccia dell'arco di {A} inchioda al pino il cappello del capo. ¦ Con inchino.",
     "I briganti litigano per una mela che non riescono a prendere. {A} la stacca con l'arco: che festa."
    ],
    "perde": [
     "Il capo brigante vuole l'arco di {A} per suonarlo come un'arpa. Se lo tiene e, in cambio, lascia passare."
    ],
    "ferito": [
     "Contro i briganti {A} tende l'arco elfico troppo vicino all'orecchio: scappano tutti, l'orecchio resta rosso."
    ],
    "male": [
     "I briganti ridono e {A} scocca l'arco: la freccia va a casa da sola. Tocca seguirla: la caccia finisce."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala a curiosare. La freccia di {A} suona una campana lontana e lui vola a vedere chi è.",
     "Una fiammata in arrivo! {A} scocca una freccia con un salsicciotto in punta: il drago la insegue come un cane."
    ],
    "perde": [
     "Il drago vede l'arco di {A}, lo vuole per la collezione di cose eleganti."
    ],
    "ferito": [
     "Il drago rimanda indietro con un soffio la freccia di {A}, che sfiora la testa: ora capelli a spazzola."
    ],
    "male": [
     "Il drago acchiappa la freccia di {A} e ci si pulisce i denti. Davanti a tanta calma, si molla."
    ]
   },
   "finale": [
    "Il drago dorme sul forziere. L'arco di {A} manda una freccia nella serratura: l'oro esce senza rumore.",
    "Il drago si vanta della mira. {A} con l'arco centra una ghianda lontanissima. Lui, battuto, paga in oro."
   ]
  },
  "Martello del Fabbro Gigante": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti sbarrano la strada con un tronco. {A} lo pianta nel terreno col martello gigante, come un chiodo.",
     "«O la borsa!» urlano i briganti. {A} batte il martello, la terra trema e le loro borse si svuotano."
    ],
    "perde": [
     "Arrivano i briganti: {A} non riesce a sollevare il martello due volte, lo molla in mezzo alla strada e scappa."
    ],
    "ferito": [
     "{A} dà un colpo per spaventare i briganti: il rimbombo fa fischiare le orecchie per tutto il giorno."
    ],
    "male": [
     "I briganti aspettano che {A} alzi il martello. Aspettano. Poi si prendono la mappa e la caccia sfuma."
    ]
   },
   "drago": {
    "ok": [
     "Il drago plana, {A} batte il martello su una roccia: DONG! Lui lo crede il gong del pranzo e vola via.",
     "Il drago cala con un corno storto. {A} lo raddrizza col martello e lui vola a farsi ammirare."
    ],
    "perde": [
     "Fiammata del drago: a {A} brucia il manico del martello, e la testa di ferro finisce nel burrone."
    ],
    "ferito": [
     "Il drago sputa fuoco sul martello, il ferro si arroventa e a {A} restano le mani che fumano."
    ],
    "male": [
     "Davanti al drago il martello tira {A} all'indietro, giù per la china fino a casa. ¦ E a casa si sta bene."
    ]
   },
   "finale": [
    "{A} batte il martello nella tana: trema la montagna, il drago corre fuori e lascia tutto l'oro.",
    "Nella tana {A} forgia al drago un anello su misura. Lui non ne ha mai avuti e in cambio dà tutto il forziere."
   ]
  },
  "Ascia da Guerra Nanica": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti hanno freddo e vogliono soldi. {A} con l'ascia nanica taglia una catasta di legna: tutti al fuoco.",
     "«La borsa!» urlano i briganti. {A} spacca un tronco in due con un colpo. ¦ Offrono loro la merenda."
    ],
    "perde": [
     "Il capo brigante prova l'ascia di {A}, ci si affeziona e se la porta a far legna, canticchiando."
    ],
    "ferito": [
     "Per spaventare i briganti {A} alza l'ascia nanica, pesantissima. Scappano, ma la schiena fa crac."
    ],
    "male": [
     "I briganti chiedono a {A} di spostare l'ascia, ma non si alza da terra. L'ascia resta lì, e anche la caccia."
    ]
   },
   "drago": {
    "ok": [
     "Il drago piomba giù, ma l'ascia di {A} è lucida come uno specchio e gli manda il sole negli occhi.",
     "Fiammata in arrivo: {A} con l'ascia taglia un abete, ci si nasconde dietro e il drago si stufa di cercare."
    ],
    "perde": [
     "Il drago arriva, riconosce l'ascia dei nani che gli devono dei soldi e la sequestra. {A} può andare."
    ],
    "ferito": [
     "L'ascia di {A} para la fiammata del drago, ma il manico scotta: vesciche sulle mani."
    ],
    "male": [
     "Il drago si siede sull'ascia di {A} per limarsi le unghie. La limatura dura giorni: addio caccia."
    ]
   },
   "finale": [
    "{A} con l'ascia nanica taglia una gamba al letto del drago. Lui rotola giù, si arrende e lascia l'oro.",
    "Il drago non riesce a tagliarsi le unghie da un secolo. {A} ci pensa con l'ascia: in cambio, il forziere."
   ]
  },
  "Scudo a Specchio": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti si vedono nello scudo di {A} e scappano urlando: non sapevano di avere quelle facce.",
     "Agguato dei briganti! {A} alza lo scudo a specchio e il capo passa mezz'ora a sistemarsi i baffi. ¦ Via libera."
    ],
    "perde": [
     "I briganti non hanno mai avuto uno specchio: ignorano la borsa di {A} e si portano via lo scudo."
    ],
    "ferito": [
     "Lo scudo di {A} abbaglia i briganti, che scappano, ma anche chi lo regge vede stelline fino a sera."
    ],
    "male": [
     "Nello scudo di {A} i briganti si vedono raddoppiati: sembrano in quaranta. Meglio tornare a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende, si vede nello scudo di {A} e si mette in posa. ¦ Ora vuole solo il profilo migliore.",
     "La fiammata rimbalza sullo scudo di {A} e brucia il ciuffo al drago, che scappa offeso."
    ],
    "perde": [
     "Il drago si innamora del suo riflesso e scappa con lo scudo stretto al petto. {A} saluta."
    ],
    "ferito": [
     "Il drago scalda lo scudo di {A} come una pentola: si va avanti con le dita bollenti."
    ],
    "male": [
     "Il drago si vede grasso nello scudo di {A} e si arrabbia tanto che conviene mollare la caccia."
    ]
   },
   "finale": [
    "{A} mostra al drago lo scudo: lui si vede spettinato, corre dal barbiere e lascia l'oro incustodito.",
    "Con lo scudo {A} fa un puntino di luce: il drago lo insegue fuori come un gatto. Forziere libero."
   ]
  },
  "Lancia da Torneo": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti cucinano in mezzo alla strada. {A} da lontano infilza il paiolo con la lancia: vogliono trattare.",
     "Briganti in fila! {A} abbassa la lancia da torneo e loro, tifosi di giostre, chiedono solo un autografo."
    ],
    "perde": [
     "I briganti vogliono la lancia di {A} per stendere le mutande. La ottengono, e la via è sgombra."
    ],
    "ferito": [
     "Davanti ai briganti la lancia di {A} si impiglia in un ramo: scappano, ma resta un bel capogiro."
    ],
    "male": [
     "I briganti mettono su la lancia di {A} un cartello: «Uscita». Indica casa, e per educazione ci si va."
    ]
   },
   "drago": {
    "ok": [
     "Il drago plana con un gran prurito sulla schiena. {A} lo gratta con la lancia e lui vola via beato.",
     "Il drago scende, ma {A} sventola un fazzoletto sulla lancia. Lui la crede una giostra e vola a fare il tifo."
    ],
    "perde": [
     "Il drago accende la punta della lancia di {A}, che diventa un fiammifero gigante e si consuma."
    ],
    "ferito": [
     "{A} punta la lancia contro il drago in volo, che la spinge con un dito: capriola e bernoccolo."
    ],
    "male": [
     "Il drago cala, ci arrostisce un panino sulla lancia di {A} e se la tiene. Senz'armi, tanto vale rientrare."
    ]
   },
   "finale": [
    "Nella tana {A} con la lancia sfila la corona dalla testa del drago. Per riaverla apre il forziere.",
    "Il drago sfida {A} a giostra. Al primo giro di lancia ha il fiatone, si siede e paga la posta in oro."
   ]
  },
  "Balestra Reale": {
   "tag": "",
   "briganti": {
    "ok": [
     "«O la borsa o la vita!» {A} tira con la balestra reale e il cappello del capo resta inchiodato a un pino.",
     "I briganti fermano {A}, che con la balestra stacca una mela per ciascuno: si fa merenda e amici come prima."
    ],
    "perde": [
     "Sotto il tiro dei briganti {A} scocca: il rinculo fa volare la balestra nel fiume, che se la porta via."
    ],
    "ferito": [
     "Caricando la balestra davanti ai briganti, {A} si pizzica il pollice. Ora lo tiene sempre in alto."
    ],
    "male": [
     "{A} punta la balestra sui briganti, ma le frecce sono sul comodino. Tocca andarle a prendere, e addio."
    ]
   },
   "drago": {
    "ok": [
     "Il drago passa in volo e {A} gli centra la medaglia al collo con la balestra: ding! Lui scappa via.",
     "La balestra reale di {A} pianta una freccia proprio davanti al muso del drago. Lui decide di non scendere."
    ],
    "perde": [
     "Il drago afferra al volo la freccia e poi la balestra: vuole provare a tirare lui. {A} lo lascia giocare."
    ],
    "ferito": [
     "Il drago soffia mentre {A} scocca: la freccia gira in tondo e porta via una ciocca di capelli."
    ],
    "male": [
     "La freccia di {A} buca l'aquilone preferito del drago. Lui strilla così tanto che si scappa a casa."
    ]
   },
   "finale": [
    "Con la balestra reale {A} colpisce la corda del lampadario: cade sopra il drago come una gabbia. ¦ Scacco.",
    "Il drago sfida {A} al tiro a segno, col tesoro in palio. La balestra reale fa centro tre volte di fila."
   ]
  },
  "Bacchetta Magica": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti agitano i randelli, {A} agita la bacchetta: ora hanno in mano mazzi di fiori. ¦ Sembrano sposi.",
     "«O la borsa!» {A} dà un colpo di bacchetta e la borsa del capo diventa un gattino. Lui non capisce più nulla."
    ],
    "perde": [
     "Il brigante più piccolo chiede di provare la bacchetta di {A} e sparisce nel bosco con lei. Tutti a cercarlo."
    ],
    "ferito": [
     "Contro i briganti la bacchetta di {A} fa cilecca e sputa scintille: restano le sopracciglia fumanti."
    ],
    "male": [
     "La bacchetta di {A} sbaglia incantesimo: in un lampo tutti a tavola, al villaggio, per la cena."
    ]
   },
   "drago": {
    "ok": [
     "Il drago soffia fuoco, la bacchetta di {A} lo trasforma in bolle di sapone. Lui le rincorre via.",
     "Il drago atterra a muso duro. {A} con la bacchetta gli cambia colore: rosa. Scappa a nascondersi."
    ],
    "perde": [
     "Il drago agguanta la bacchetta di {A} e la usa come stuzzicadenti. La tiene tra i denti tutto il giorno."
    ],
    "ferito": [
     "La bacchetta di {A} devia la fiammata del drago ma dà una scossa: capelli dritti in su."
    ],
    "male": [
     "La bacchetta di {A} trasforma il drago in un drago più grande. Qui si scappa: fine dell'avventura."
    ]
   },
   "finale": [
    "{A} tocca la tana con la bacchetta: le monete si mettono in fila e marciano fuori. Il drago resta di stucco.",
    "La bacchetta di {A} fa apparire un cuscino grandissimo. Il drago ci si butta, russa e il tesoro cambia casa."
   ]
  },
  "Bastone del Mago": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti alzano le sciabole, {A} agita il bastone del mago e le sciabole diventano carote.",
     "Il bastone del mago si accende da solo: i briganti credono a {A} quando promette di farne ranocchi."
    ],
    "perde": [
     "{A} punta il bastone sui briganti e il bastone, stufo, mette le radici e diventa un melo. Resta lì."
    ],
    "ferito": [
     "Il bastone del mago di {A} fa cilecca: i briganti fuggono per le scintille, ma i capelli sfrigolano."
    ],
    "male": [
     "Davanti ai briganti il bastone del mago sbaglia: {A} è in cucina, davanti al minestrone. E lì resta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} col bastone gli mette sopra una nuvoletta che piove solo su di lui. Scappa via.",
     "{A} agita il bastone del mago e il fuoco del drago diventa bolle di sapone. ¦ Lui le rincorre."
    ],
    "perde": [
     "Il drago usa il bastone del mago come stecchino per i denti e non lo restituisce. {A} va avanti senza."
    ],
    "ferito": [
     "La magia del bastone rimbalza sul drago: ora {A} ha un naso che fa luce."
    ],
    "male": [
     "Il drago plana e il bastone del mago porta {A} in volo fino al cortile di casa. Caccia chiusa."
    ]
   },
   "finale": [
    "{A} tocca il forziere col bastone del mago: le monete escono in fila come anatre. Il drago resta di sasso.",
    "Col bastone del mago {A} fa lucciole a ninna nanna: il drago russa e il tesoro va via in carriola."
   ]
  },
  "Catapulta con le Ruote": {
   "tag": "r",
   "briganti": {
    "ok": [
     "Briganti sul sentiero! La catapulta di {A} spara torte in faccia a tutti. Pance piene e tutti amici.",
     "«La borsa!» {A} mette la borsa nella catapulta e la lancia oltre il fiume. I briganti corrono a nuoto."
    ],
    "perde": [
     "I briganti salgono sulla catapulta di {A} per giocarci e rotolano giù per la collina con tutta la macchina."
    ],
    "ferito": [
     "La catapulta di {A} scatta troppo presto davanti ai briganti: volo in un cespuglio di spine. Loro scappano."
    ],
    "male": [
     "La catapulta di {A} perde le ruote davanti ai briganti e rotola a valle. A rincorrerla finisce il viaggio."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala dal cielo. La catapulta di {A} lancia un gomitolo gigante e lui lo rincorre come un gatto.",
     "Il drago arriva per bruciare. {A} con la catapulta gli spara una secchiata d'acqua: lui sbuffa fumo."
    ],
    "perde": [
     "Il drago si innamora delle ruote della catapulta di {A} e se la porta via volando, per giocarci."
    ],
    "ferito": [
     "Il drago atterra, la catapulta di {A} scatta a vuoto e torna sul naso di chi tira. Lui ride e va."
    ],
    "male": [
     "La fiammata manda la catapulta di {A} a marcia indietro fino alla piazza. Viaggio brevissimo."
    ]
   },
   "finale": [
    "La catapulta di {A} riempie la tana di cuscini. Il drago ci si addormenta e il tesoro cambia padrone.",
    "La catapulta di {A} lancia al drago il primo dolce che abbia mai assaggiato. Ne vuole altri e paga con l'oro."
   ]
  },
  "Tridente degli Abissi": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sbarrano la strada: {A} pianta il tridente e sotto il capo spunta una fontana. ¦ Via.",
     "{A} agita il tridente contro i briganti e piovono aringhe. Loro corrono a prendere i cesti. ¦ Via libera."
    ],
    "perde": [
     "Contro i briganti {A} chiama un'ondata: li porta via, ma si riprende pure il tridente."
    ],
    "ferito": [
     "Il tridente di {A} spruzza e i briganti fuggono, ma un granchio pizzica il didietro di chi lo regge."
    ],
    "male": [
     "Il tridente di {A} chiama il mare contro i briganti: la corrente riporta tutto a casa. Caccia finita."
    ]
   },
   "drago": {
    "ok": [
     "Il drago prende fiato: {A} alza il tridente e un'onda gli spegne il fuoco in gola. Se ne va tossendo.",
     "Dal tridente di {A} esce un polpo che si appiccica al muso del drago. Lui va a cercarsi uno specchio."
    ],
    "perde": [
     "Il drago vuole il tridente per arrostire tre salsicce insieme e se lo porta via. {A} non discute."
    ],
    "ferito": [
     "La fiammata del drago bolle l'acqua del tridente: {A} finisce come un gambero, rosso fino alle orecchie."
    ],
    "male": [
     "L'onda bagna il drago, che soffia fortissimo: {A} fa surf sul vapore fino al pozzo del villaggio."
    ]
   },
   "finale": [
    "{A} allaga la tana col tridente. Il drago non sa nuotare e offre tutto l'oro per avere un salvagente.",
    "Il tridente fa nascere nella tana una piscina. Il drago si immerge felice e lascia a {A} il forziere."
   ]
  },
  "Armatura Incantata": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti fermano la strada, ma l'armatura di {A} fa la riverenza. ¦ Fantasmi! E via di corsa.",
     "«O la borsa!» L'armatura di {A} mette la mano al petto e si offende: i briganti chiedono scusa tutti in coro."
    ],
    "perde": [
     "L'armatura di {A} si innamora di una brigantessa e la segue saltellando. Si va avanti in maglietta."
    ],
    "ferito": [
     "L'armatura di {A} si mette a ballare davanti ai briganti e non smette più: ginocchia a pezzi."
    ],
    "male": [
     "L'armatura di {A} vede i briganti e cammina via da sola, fino a casa, con dentro chi la indossa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago soffia, ma l'armatura incantata di {A} manda indietro il fumo. Lui tossisce, offeso.",
     "Il drago atterra e l'armatura di {A} gli lucida una zampa. Così contento non era da secoli: riparte lucido."
    ],
    "perde": [
     "La fiammata riscalda l'armatura di {A}, che corre a tuffarsi nel fiume e non torna più. Si va in camicia."
    ],
    "ferito": [
     "L'armatura di {A} regge la fiammata, ma si irrigidisce come un ferro da stiro: si cammina a gambe larghe."
    ],
    "male": [
     "L'armatura di {A} ha visto il drago e si è inchiodata per terra. Non c'è verso: avventura rimandata."
    ]
   },
   "finale": [
    "L'armatura di {A} si mette a ballare il valzer col drago. Gira, gira, lui cade stordito. Tesoro libero.",
    "Il drago soffia tre volte sull'armatura di {A}, che non fa una piega. Senza più fiato, si arrende e paga."
   ]
  },
  "Rete d'Acciaio": {
   "tag": "",
   "briganti": {
    "ok": [
     "«O la borsa!» {A} lancia la rete d'acciaio e la banda di briganti diventa un solo fagotto che brontola.",
     "I briganti saltano giù dall'albero proprio dentro la rete di {A}. ¦ Si sono consegnati da soli."
    ],
    "perde": [
     "{A} acchiappa i briganti nella rete, ma quelli camminano via tutti insieme portandosela addosso."
    ],
    "ferito": [
     "{A} lancia la rete sui briganti e ci finisce con un piede: loro scappano, la caviglia zoppica."
    ],
    "male": [
     "La rete di {A} parte al contrario e fa un pacco: i briganti lo spediscono a casa. Meglio rientrare a cena."
    ]
   },
   "drago": {
    "ok": [
     "Il drago plana e si impiglia nella rete d'acciaio di {A}, come un pesce. Libero, se ne va offeso.",
     "{A} stende la rete d'acciaio a mo' di amaca. Il drago non resiste, ci si sdraia e dimentica tutto."
    ],
    "perde": [
     "Il drago scappa via in volo con la rete d'acciaio attaccata alla zampa: {A} resta a guardare."
    ],
    "ferito": [
     "La rete di {A} acchiappa il drago, che parte a razzo: un volo di prova e un bernoccolo all'atterraggio."
    ],
    "male": [
     "Il drago si prende la rete per la retina da notte e congeda {A}: è ora di dormire, tutti a letto."
    ]
   },
   "finale": [
    "Il drago gira in tondo nella tana e {A} lo acchiappa nella rete: per liberarsi paga ogni moneta.",
    "{A} lancia la rete sul forziere e lo trascina fuori, mentre il drago si impiglia da solo."
   ]
  },
  "Corno da Battaglia": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti saltano fuori, {A} suona il corno: credono che arrivi un esercito e scappano in tutte le direzioni.",
     "Agguato dei briganti! Il corno di {A} suona la sveglia e il più giovane, per abitudine, va a lavarsi i denti."
    ],
    "perde": [
     "Il capo brigante prende il corno di {A} per chiamare i suoi a cena. I suoi accorrono affamati e spariscono."
    ],
    "ferito": [
     "{A} soffia nel corno con tutta la forza: i briganti fuggono, ma restano le guance a palloncino."
    ],
    "male": [
     "Il corno di {A} chiama il villaggio contro i briganti: arriva la nonna e riporta tutti a casa per cena."
    ]
   },
   "drago": {
    "ok": [
     "Il drago sbuca dalle nubi. {A} suona il corno: lui ha l'orecchio delicato, si tappa tutto e vola via offeso.",
     "Il drago si prepara alla fiammata, ma il corno di {A} suona la ritirata. Lui obbedisce: era stato soldato."
    ],
    "perde": [
     "Il drago ingoia il corno di {A} e ora quando sbadiglia suona. Ora ha il singhiozzo musicale."
    ],
    "ferito": [
     "Il corno di {A} sorprende il drago in volo, che risponde con un ruggito: orecchie tappate per giorni."
    ],
    "male": [
     "Il drago risponde al corno di {A} con un ruggito che spinge indietro dieci miglia. Basta così."
    ]
   },
   "finale": [
    "{A} suona il corno nella tana: il drago scappa dal rimbombo e lascia il forziere tutto da prendere.",
    "Il drago vuole suonare il corno. {A} lo presta in cambio del tesoro, e lui passa la notte a stonare beato."
   ]
  },
  "Alabarda della Guardia": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti fermano {A}, vedono l'alabarda della guardia e tirano fuori i documenti, tutti in fila.",
     "Alt! dicono i briganti. {A} abbassa l'alabarda come una sbarra: ora il pedaggio lo pagano loro."
    ],
    "perde": [
     "I briganti vogliono giocare alle guardie anche loro: si prendono l'alabarda e {A} fa il ladro in fuga."
    ],
    "ferito": [
     "{A} batte a terra l'alabarda per spaventare i briganti e si centra l'alluce. Loro fanno largo, ridendo."
    ],
    "male": [
     "Il capo brigante era una guardia: si riprende la sua alabarda e rimanda {A} dalla mamma."
    ]
   },
   "drago": {
    "ok": [
     "«Documenti!» dice {A} con l'alabarda in mano. Il drago non li ha, si vergogna e vola via in fretta.",
     "Il drago scende, {A} alza l'alabarda della guardia e lui crede di avere una multa da pagare: sparisce."
    ],
    "perde": [
     "Il drago strappa a {A} l'alabarda per grattarsi la schiena dove non arriva, e se la tiene."
    ],
    "ferito": [
     "{A} fa l'attenti con l'alabarda davanti al drago: la fiammata passa e strina le sopracciglia."
    ],
    "male": [
     "Il drago assume {A} come guardia a un cancello: era quello del villaggio. La caccia finisce lì."
    ]
   },
   "finale": [
    "{A} monta la guardia al forziere con l'alabarda: il drago, senza permesso scritto, non può neanche toccarlo.",
    "{A} appende all'alabarda un cartello di sfratto. Il drago lo legge due volte, fa le valigie e lascia tutto."
   ]
  },
  "Sciabola del Pirata": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti bloccano la strada. La sciabola di {A} taglia le loro cinture: devono reggersi i calzoni.",
     "«La borsa!» {A} agita la sciabola del pirata e urla «All'arrembaggio!». I briganti soffrono il mal di mare."
    ],
    "perde": [
     "Il capo brigante sognava di fare il pirata: si prende la sciabola di {A} e parte verso il mare."
    ],
    "ferito": [
     "Contro i briganti {A} fa girare la sciabola come un'elica. Scappano tutti, resta un polso slogato."
    ],
    "male": [
     "La sciabola di {A} diventa il pennone della nave dei briganti. Ci si arrende, e il viaggio finisce."
    ]
   },
   "drago": {
    "ok": [
     "Il drago si posa. {A} con la sciabola disegna per terra la mappa di un tesoro finto e lui corre a scavare.",
     "Il drago soffia, la sciabola di {A} gli taglia il fumo a fette. Ammirato, saluta alla maniera dei pirati."
    ],
    "perde": [
     "Il drago si mette la sciabola di {A} come spilla da cravatta e corre a specchiarsi."
    ],
    "ferito": [
     "La sciabola di {A} si arroventa nella fiammata del drago e brucia un baffo, uno solo."
    ],
    "male": [
     "La fiammata piega la sciabola di {A} a forma di ombrello. Per oggi basta pirateria, e la caccia finisce."
    ]
   },
   "finale": [
    "{A} apre il forziere facendo leva con la sciabola e grida «Bottino!». Il drago fa il mozzo nella banda.",
    "{A} con la sciabola mette il drago sulla passerella sopra la piscina. Ha paura dell'acqua: cede tutto."
   ]
  },
  "Mazza Chiodata": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti chiudono la strada con una barricata di casse: la mazza chiodata di {A} la riduce in coriandoli.",
     "I briganti hanno una noce durissima che non si apre. {A} la spacca con la mazza chiodata e passa tra gli applausi."
    ],
    "perde": [
     "La mazza chiodata di {A} si infilza nel carretto dei briganti, che parte in discesa e sparisce."
    ],
    "ferito": [
     "{A} fa roteare la mazza contro i briganti e il peso trascina il polso: un polso gonfio e rosso."
    ],
    "male": [
     "La mazza si impiglia nella giacca di {A} e i briganti si prendono il resto. Meglio rinunciare."
    ]
   },
   "drago": {
    "ok": [
     "Il drago ha un prurito alla schiena da cent'anni. {A} lo gratta con la mazza chiodata e lui se ne va beato.",
     "Arriva il drago e {A} mostra la mazza chiodata: lui la scambia per un riccio enorme e gira al largo."
    ],
    "perde": [
     "La mazza di {A} resta piantata nelle squame e il drago vola via con un nuovo orecchino."
    ],
    "ferito": [
     "Il drago soffia sulla mazza chiodata e i chiodi rossi di caldo toccano il polpaccio di {A}."
    ],
    "male": [
     "Il drago infila un marshmallow sulla mazza di {A} e offre un passaggio fino a casa. Accettato."
    ]
   },
   "finale": [
    "La mazza chiodata di {A} sfonda la porta segreta della tana: il drago, colto in pigiama, cede il tesoro.",
    "{A} rompe con la mazza chiodata il salvadanaio gigante del drago. Lui scoppia a piangere e lascia fare."
   ]
  },
  "Spadone a Due Mani": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti chiedono il pedaggio. {A} pianta lo spadone in mezzo: ora per passare tocca a loro pagare.",
     "Briganti in agguato! Lo spadone di {A} è così lungo che li tiene tutti a distanza, anche quelli dietro."
    ],
    "perde": [
     "I briganti vogliono lo spadone di {A} come panca. Ci si siedono in quattro e non si alzano."
    ],
    "ferito": [
     "{A} solleva lo spadone contro i briganti: scappano tutti, ma le braccia tremano per un'ora."
    ],
    "male": [
     "Lo spadone di {A} pesa come un carretto. I briganti ridono e si decide che la gloria può aspettare."
    ]
   },
   "drago": {
    "ok": [
     "Il drago passa in volo a picco. {A} alza lo spadone: con quella grandezza lui crede sia un parente e saluta.",
     "Arriva una fiammata. {A} si ripara dietro lo spadone, largo come una porta, e il drago si annoia e va."
    ],
    "perde": [
     "Il drago si prende lo spadone di {A}, gli serve un attizzatoio per il camino."
    ],
    "ferito": [
     "Lo spadone di {A} para il fuoco del drago, poi casca su un piede. Ahi: si va avanti saltellando."
    ],
    "male": [
     "Lo spadone di {A} affonda nel fango sotto il drago e non si sfila. Dopo giorni di attesa, si molla tutto."
    ]
   },
   "finale": [
    "Lo spadone di {A} stacca una stalattite sul naso del drago, che si arrende e apre il forziere.",
    "{A} usa lo spadone come leva e solleva il drago mentre dorme: sotto c'è tutto il tesoro, da caricare."
   ]
  },
  "Pugnale d'Argento": {
   "tag": "",
   "briganti": {
    "ok": [
     "Il pony dei briganti è legato a un palo: {A} taglia la corda e lui parte con tutta la banda dietro.",
     "«O la borsa!» Il pugnale di {A} taglia le bretelle del capo. La banda è piegata dal ridere."
    ],
    "perde": [
     "I briganti scambiano il pugnale d'argento di {A} per una posata di lusso e se lo portano a cena."
    ],
    "ferito": [
     "{A} lucida il pugnale: il riflesso fa fuggire i briganti, ma parte una ciocca di capelli."
    ],
    "male": [
     "I briganti comprano argento: {A} scambia il pugnale con un biglietto del carro postale. Addio drago."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} incide col pugnale un autoritratto del drago sulla corteccia. Lui vola via lusingato.",
     "Il drago ha una scheggia nella zampa. {A} la toglie col pugnale d'argento e lui ringrazia e sparisce."
    ],
    "perde": [
     "Il drago adora l'argento: porta via il pugnale di {A} tra due artigli, come una forchettina."
    ],
    "ferito": [
     "Il drago arroventa il pugnale: {A} se lo passa da una mano all'altra e si scotta tutte e due."
    ],
    "male": [
     "Il drago chiede se il pugnale è per la torta. {A} si offende e va a tagliare la torta a casa."
    ]
   },
   "finale": [
    "{A} offre il pugnale d'argento lucidato: il drago non resiste e in cambio dà l'intero forziere.",
    "Col pugnale {A} taglia la cintura al drago: lui si tiene i calzoni con due zampe e molla il tesoro."
   ]
  },
  "Fionda del Cacciatore di Giganti": {
   "tag": "",
   "briganti": {
    "ok": [
     "Briganti sul passo! La fionda di {A} lancia un macigno e fa cadere un tronco: ponte fatto.",
     "«La borsa!» La fionda di {A} punta un sasso enorme. I briganti si ricordano di avere da fare."
    ],
    "perde": [
     "I briganti provano la fionda da giganti di {A} e si lanciano da soli oltre la collina, fionda compresa."
    ],
    "ferito": [
     "La fionda di {A} si sgancia e l'elastico torna indietro: i briganti scappano, il naso è viola."
    ],
    "male": [
     "Davanti ai briganti l'elastico della fionda spedisce {A} fin sul tetto di casa. Caccia finita."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala giù. La fionda di {A} gli mette in bocca un sasso rotondo: lo mastica tutto il giorno.",
     "Il drago in volo vede la fionda di {A}, grande come un albero, e si ricorda di un impegno molto lontano."
    ],
    "perde": [
     "Il drago si prende la fionda di {A} per giocare a tirare sassi nel lago. La strada resta libera."
    ],
    "ferito": [
     "Il sasso della fionda di {A} rimbalza sulla pancia del drago e ritorna in testa. Che bozzo!"
    ],
    "male": [
     "Il drago tira la fionda di {A} come un elastico: lancio dritto fino al pollaio di casa. Fine."
    ]
   },
   "finale": [
    "La fionda di {A} colpisce il gong della tana. Il drago scappa in cantina e il tesoro si carica in pace.",
    "La fionda di {A} fa cadere la neve sulla grotta. Il drago, per una coperta, paga tutto il suo oro."
   ]
  },
  "Frusta di Cuoio Lungo": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti saltano fuori: con la frusta lunga {A} acchiappa tutti i cappelli e li appende a un ramo.",
     "Il ponte è rotto e i briganti inseguono: {A} schiocca la frusta su un ramo e li supera in volo."
    ],
    "perde": [
     "Gara di tiro alla fune: i briganti vincono la frusta di {A} e se la portano a casa."
    ],
    "ferito": [
     "Uno schiocco contro i briganti, e la frusta torna indietro a pizzicare il naso di {A}."
    ],
    "male": [
     "La frusta lega le caviglie di {A}. I briganti fanno rotolare il fagotto giù per la collina di casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende, {A} schiocca la frusta e lui si siede sulle zampe come al circo. ¦ Era la sua infanzia.",
     "Con la frusta lunga {A} ruba la merenda dalla zampa del drago, che si gira a cercarla. Passaggio libero."
    ],
    "perde": [
     "Il drago acchiappa la frusta con i denti e la succhia come uno spaghetto. {A} la lascia andare."
    ],
    "ferito": [
     "La frusta di {A} si avvolge alla coda del drago, che scatta: volo dritto in mezzo ai rovi."
    ],
    "male": [
     "Lo schiocco sveglia tutti i draghi della montagna: {A} saluta con la mano e rinuncia."
    ]
   },
   "finale": [
    "{A} schiocca la frusta e il drago salta nel cerchio. Per rifare il numero paga con le sue monete.",
    "Con la frusta {A} tira via il forziere da sotto il drago, che dorme sopra. Se ne accorge solo a cena."
   ]
  },
  "Ariete da Assedio": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti hanno sbarrato la strada con un cancello. L'ariete di {A} lo butta giù alla prima spinta.",
     "I briganti vedono arrivare {A} che spinge l'ariete da assedio e aprono il loro forte: «Prego, è casa vostra»."
    ],
    "perde": [
     "L'ariete di {A} sfonda la porta del covo, prende la discesa e va. I briganti lo inseguono."
    ],
    "ferito": [
     "{A} spinge l'ariete contro il forte dei briganti: la porta cede e loro scappano, le spalle scricchiolano."
    ],
    "male": [
     "L'ariete di {A} è troppo pesante da spingere. I briganti ne fanno una panchina: addio impresa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago si tuffa dal cielo e vede la testa di montone dell'ariete di {A}. Lui ha paura delle pecore e scappa.",
     "Fiammata! L'ariete di {A} ha un tettuccio: ci si ripara sotto e il drago, deluso, cerca un altro giocattolo."
    ],
    "perde": [
     "La fiammata del drago accende l'ariete di {A}: legna buonissima, se la porta per il camino."
    ],
    "ferito": [
     "L'ariete di {A} dà una testata al drago, che ride e vola via: il contraccolpo fa ancora battere i denti."
    ],
    "male": [
     "Il drago si siede sull'ariete di {A} a riposare e non si alza più. Impossibile aspettare: addio drago."
    ]
   },
   "finale": [
    "L'ariete di {A} bussa così forte che il drago, in pigiama, consegna il tesoro pur di tornare a letto.",
    "{A} sfonda con l'ariete il muro della stanza segreta. Il drago non sapeva di averne tanto e ne regala metà."
   ]
  },
  "Elmo dell'Eroe": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vedono arrivare {A} con l'elmo dell'eroe e si ritirano: credono alle canzoni su quell'elmo.",
     "I briganti lasciano cadere una botte sulla testa di {A}: l'elmo la spacca in due e loro fanno largo."
    ],
    "perde": [
     "Il capo dei briganti si prova l'elmo di {A}, si piace da matti e corre a mostrarlo alla mamma."
    ],
    "ferito": [
     "Un brigante suona l'elmo di {A} come una campana con un mestolo. Il din don resta nelle orecchie."
    ],
    "male": [
     "L'elmo scende sugli occhi di {A}, che marcia alla cieca fino al proprio letto. Caccia finita."
    ]
   },
   "drago": {
    "ok": [
     "La fiammata del drago scorre sull'elmo di {A} senza fare niente. Lui ci resta male e se ne va.",
     "Il drago vede l'elmo dell'eroe, si ricorda di un vecchio guaio e finge di non aver visto {A}."
    ],
    "perde": [
     "Il drago sfila l'elmo a {A} e lo usa come ditale per cucire. La testa resta all'aria."
    ],
    "ferito": [
     "La fiammata del drago scalda l'elmo: {A} ha la testa bollente e i capelli a forma di elmo."
    ],
    "male": [
     "Il drago afferra il pennacchio dell'elmo e fa a {A} una consegna volante sul tetto di casa."
    ]
   },
   "finale": [
    "Il drago scambia {A} con l'elmo per il famoso eroe delle canzoni e consegna il tesoro senza discutere.",
    "Il drago dà una testata all'elmo di {A} e vede le stelle. Sdraiato, lascia che il tesoro parta."
   ]
  },
  "Guanti di Ferro": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sbarrano la via. {A} stringe la mano al capo coi guanti di ferro: lui lascia passare subito.",
     "«La borsa!» {A} coi guanti di ferro schiaccia una noce. I briganti decidono di mangiarla e basta."
    ],
    "perde": [
     "I briganti vogliono i guanti di ferro di {A} per togliere il paiolo dal fuoco. Se li infilano, e via."
    ],
    "ferito": [
     "{A} batte i guanti di ferro fra loro: che fracasso! I briganti fuggono, ma la testa ronza."
    ],
    "male": [
     "I guanti di ferro di {A} si incastrano fra loro davanti ai briganti. Niente mani, niente caccia."
    ]
   },
   "drago": {
    "ok": [
     "Il drago soffia: {A} acchiappa la fiammata coi guanti di ferro e gliela rimette in bocca. Lui ha il bruciore.",
     "Il drago avvicina il muso e {A} coi guanti di ferro gli dà un buffetto. Lui, stizzito, parte."
    ],
    "perde": [
     "Il drago vede i guanti di {A}, ci prova una zampa, e si porta via i suoi nuovi guanti da forno."
    ],
    "ferito": [
     "Il guanto di ferro di {A} para la fiammata, poi diventa rovente: mani rosse."
    ],
    "male": [
     "Il drago salda coi suoi soffi i guanti di {A} a un cancello. Via i guanti, si torna a casa per merenda."
    ]
   },
   "finale": [
    "Il drago stringe i suoi sacchi. {A} coi guanti di ferro gli fa il solletico sotto l'ascella: molla la presa.",
    "Il forziere scotta del fuoco del drago, che ci ride sopra. {A} lo prende coi guanti e se lo porta a casa."
   ]
  },
  "Cannone del Castello": {
   "tag": "r",
   "briganti": {
    "ok": [
     "«O la borsa!» {A} dà fuoco al cannone: BUM! I briganti stanno ancora correndo.",
     "{A} spara confetti dal cannone: i briganti credono che sia un matrimonio e fanno largo."
    ],
    "perde": [
     "{A} spara sui briganti e il cannone, per il rinculo, rotola giù dalla collina e non si ferma più."
    ],
    "ferito": [
     "Contro i briganti il cannone fa BUM troppo vicino: nelle orecchie di {A} fischiano i merli."
    ],
    "male": [
     "{A} spinge il cannone verso i briganti, ma le ruote prendono la discesa. Fino in piazza."
    ]
   },
   "drago": {
    "ok": [
     "Il drago sta per soffiare, {A} spara col cannone e lui si spaventa e si nasconde dietro una nuvola.",
     "{A} tira col cannone una palla di pane nella bocca del drago: mastica tutto contento e se ne va."
    ],
    "perde": [
     "Il drago si porta via il cannone per metterlo sul camino della tana. {A} lascia fare."
    ],
    "ferito": [
     "Il drago cala, {A} accende il cannone troppo da vicino: botto e faccia nera come un comignolo."
    ],
    "male": [
     "Arriva il drago, il cannone sbaglia mira e spara {A} dritto nel pagliaio di casa. La caccia finisce in volo."
    ]
   },
   "finale": [
    "{A} punta il cannone sull'ingresso della tana. Il drago sente la miccia e sventola un lenzuolo bianco.",
    "{A} spara coriandoli dal cannone: il drago adora le feste, si iscrive alla banda e regala il tesoro."
   ]
  },
  "Libro degli Incantesimi": {
   "tag": "",
   "briganti": {
    "ok": [
     "Briganti! {A} apre il libro degli incantesimi e legge: tutti e sette diventano galline. Si passa.",
     "I briganti chiedono soldi. {A} legge una formula del libro: ora chiedono solo di pagare il conto."
    ],
    "perde": [
     "Il capo brigante ruba il libro di {A} per imparare a leggere. Si siede a studiare l'alfabeto."
    ],
    "ferito": [
     "Il libro letto al contrario mette in fuga i briganti, ma a {A} spunta una coda di maiale."
    ],
    "male": [
     "{A} apre il libro davanti ai briganti e legge «Ritorno a casa». In un lampo, la cucina e la pentola."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} legge la formula del sonno: lui vola a letto sbadigliando.",
     "Fiammata in arrivo! {A} legge un incantesimo dal libro e la fiammata diventa nevicata. Il drago scappa."
    ],
    "perde": [
     "Il drago agguanta il libro di incantesimi di {A}: cerca una formula per la forfora e non torna."
    ],
    "ferito": [
     "Il drago scappa dal libro di {A}, letto alla riga sbagliata, e chi legge si ritrova con quattro piedi."
    ],
    "male": [
     "Il drago si avvicina e il libro di {A} si apre su: «Torna a casa». Con un libro non si discute."
    ]
   },
   "finale": [
    "{A} legge dal libro «Tesoro, vieni con me!». Le monete saltellano in fila dietro, e il drago resta lì.",
    "Il drago vuole diventare piccino. {A} legge la formula: lui fa le fusa e il forziere è tutto da prendere."
   ]
  },
  "Boomerang Incantato": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti ridono del boomerang. {A} lo lancia: torna con le loro borse appese. ¦ Smettono di ridere.",
     "Il boomerang incantato gira attorno ai briganti, fa il solletico a tutti e torna in mano a {A}."
    ],
    "perde": [
     "{A} lancia il boomerang sui briganti, che lo riprendono al volo e se ne vanno a giocare al fiume."
    ],
    "ferito": [
     "{A} lancia il boomerang ai briganti e si gira a fare l'inchino: bernoccolo perfetto al ritorno."
    ],
    "male": [
     "Coi briganti davanti il boomerang torna e porta con sé {A} fin nel cortile di casa. Fine dell'avventura."
    ]
   },
   "drago": {
    "ok": [
     "Il boomerang di {A} ronza tra le corna del drago, che lo insegue a zig zag fin oltre il monte.",
     "Il drago prende il boomerang e lo lancia: torna sempre. Si diverte tanto che {A} passa di lato."
    ],
    "perde": [
     "Il drago prende al volo il boomerang di {A} e se lo tiene: è il suo nuovo gioco preferito."
    ],
    "ferito": [
     "Il boomerang torna dal drago in fiamme: {A} lo afferra e saltella scuotendo le dita."
    ],
    "male": [
     "Il boomerang centra il naso del drago, che starnutisce: {A} vola via e la caccia è andata."
    ]
   },
   "finale": [
    "Il boomerang incantato torna nella mano di {A} con la corona del drago. Per riaverla, lui paga tutto.",
    "Il boomerang di {A} gira la tana e riporta le monete un sacco alla volta. Il drago non capisce."
   ]
  },
  "Mantello Ignifugo": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti cuociono salsicce in mezzo alla via. {A} usa il mantello come presina e le porta via: inseguono.",
     "«La borsa!» {A} sventola il mantello come un torero e il capo corre nel fosso. ¦ Olé."
    ],
    "perde": [
     "Il capo brigante vuole il mantello di {A} per fare il supereroe. Lo indossa e corre a salvare gatti."
    ],
    "ferito": [
     "Il mantello di {A} si impiglia davanti ai briganti: scappano per lo spavento, ma resta il torcicollo."
    ],
    "male": [
     "I briganti fanno del mantello di {A} una tovaglia. Dopo il pranzo si torna a casa, a pancia piena."
    ]
   },
   "drago": {
    "ok": [
     "Il drago fa la fiammata più grossa, ma dal mantello di {A} non esce neanche fumo. Demoralizzato, vola via.",
     "Il drago soffia e {A} si avvolge nel mantello come in una sfoglia. Annoiato, lui torna al suo letto."
    ],
    "perde": [
     "Il drago non brucia il mantello di {A} e, curiosissimo, se lo porta via per studiarlo."
    ],
    "ferito": [
     "Il mantello di {A} resiste al fuoco del drago, ma dentro è una sauna: le guance restano rosso pomodoro."
    ],
    "male": [
     "La fiammata del drago soffia via il mantello di {A} fino a casa. Lo si segue, e a casa si resta."
    ]
   },
   "finale": [
    "Il drago soffia fuoco per un'ora, {A} resta sotto il mantello. Esausto, lascia il tesoro e va a letto.",
    "{A} getta il mantello sul drago che dorme: lui crede sia notte fonda. Il tesoro si carica con calma."
   ]
  },
  "Lampada del Genio": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vogliono la lampada: {A} la strofina e il genio li manda a fare i compiti. Ubbidiscono.",
     "{A} chiede al genio «briganti gentili»: loro portano la borsa fino in fondo al bosco."
    ],
    "perde": [
     "I briganti rubano la lampada di {A} e il genio resta con loro: sognava di fare il brigante."
    ],
    "ferito": [
     "{A} chiede al genio contro i briganti «più forza»: arriva tutta in un braccio, grosso come un tronco."
    ],
    "male": [
     "{A} dice al genio «vorrei essere nel mio letto», per sbaglio. Detto, fatto: fine dell'avventura."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala e il genio della lampada di {A} gli dice una barzelletta. Lui corre via a ripeterla.",
     "Il genio fa apparire un drago più grosso: mentre i due si guardano storto, {A} se la svigna."
    ],
    "perde": [
     "Il drago prende la lampada di {A} per fare luce nella tana, e il genio trasloca con lui."
    ],
    "ferito": [
     "Il drago soffia sul genio che esce dalla lampada: la nuvola tinge di blu il naso di {A}."
    ],
    "male": [
     "Il genio capisce male «via il drago» e manda via {A}. Destinazione: lo zerbino di casa."
    ]
   },
   "finale": [
    "Il drago chiede tre desideri alla lampada di {A}. Ne fa due per un cuscino e l'ultimo gli costa il tesoro.",
    "{A} chiede al genio un sonno grosso per il drago. Russa subito, e il genio aiuta a fare i bagagli."
   ]
  },
  "Scettro del Re": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sbarrano la strada, {A} alza lo scettro e ordina: «Pausa!». Obbediscono per abitudine.",
     "«O la borsa!» {A} tocca il capo con lo scettro e lo nomina Conte del Fosso. Lui scende a governarlo."
    ],
    "perde": [
     "Il capo brigante prende lo scettro di {A} e si proclama re. Corre a cercarsi una corona."
    ],
    "ferito": [
     "{A} agita lo scettro da re: i briganti si inchinano e fanno strada, ma il polso fa cric."
    ],
    "male": [
     "I briganti riportano sua maestà {A} in corteo al villaggio, con lo scettro in testa alla fila."
    ]
   },
   "drago": {
    "ok": [
     "Il drago atterra. {A} alza lo scettro e gli impone una tassa sulle fiamme. Lui scappa senza pagare.",
     "Il drago si inchina allo scettro di {A}: nel suo cuore è molto monarchico. Poi riparte contento."
    ],
    "perde": [
     "Il drago vuole lo scettro di {A} per la sua sala da trono e lo porta via volando."
    ],
    "ferito": [
     "Il drago brucia il pomello dello scettro di {A}, che scotta: un dito col cerotto."
    ],
    "male": [
     "Il drago ride dello scettro di {A}: «Re di che cosa?». Persa l'aria da re, si torna a casa a cena."
    ]
   },
   "finale": [
    "{A} batte lo scettro tre volte: «Il tesoro torna al popolo!». Il drago, ligio alle leggi, obbedisce.",
    "{A} nomina il drago cavaliere con lo scettro. Onoratissimo, lascia il tesoro e va a fare la guardia."
   ]
  },
  "Catena del Carceriere": {
   "tag": "r",
   "briganti": {
    "ok": [
     "{A} fa sferragliare la catena del carceriere: i briganti pensano alla prigione e scappano a gambe levate.",
     "I briganti attaccano, {A} li lega tutti al pino con la catena e lascia la chiave in cima all'albero."
    ],
    "perde": [
     "I briganti si prendono la catena di {A} per chiudere la dispensa: hanno un problema di ghiri."
    ],
    "ferito": [
     "{A} fa girare la catena contro i briganti e si annoda le caviglie: cammina a saltelli."
    ],
    "male": [
     "La catena si chiude sulle caviglie di {A} e la chiave è a casa. Si saltella a prenderla, e basta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} lega con la catena la sua coda a un masso: mentre la scioglie, via di corsa.",
     "Clang clang! Il drago scambia {A} per il carceriere venuto per le multe e sparisce in cielo."
    ],
    "perde": [
     "Il drago si mette al collo la catena di {A} come una collana e vola a farsi ammirare."
    ],
    "ferito": [
     "La catena diventa rovente sotto il fiato del drago: {A} la molla a saltelli, con le mani rosse."
    ],
    "male": [
     "Il drago tira la catena e trascina {A} giù dal monte, fino alla fontana del villaggio."
    ]
   },
   "finale": [
    "Mentre il drago dorme {A} chiude il forziere con la catena e se lo trascina via. Il drago resta fermo.",
    "{A} lega il drago con la catena e gli offre la libertà in cambio del tesoro. Affare fatto in un minuto."
   ]
  },
  "Spada nella Roccia, con la Roccia": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti sudano per estrarre la spada nella roccia di {A}. Mentre tirano, si sfila.",
     "Briganti sul sentiero! {A} lascia cadere la roccia con dentro la spada e il terreno trema: via di corsa."
    ],
    "perde": [
     "I briganti adottano la roccia di {A} e giurano di estrarre la spada: restano lì a tirare, fieri."
    ],
    "ferito": [
     "I briganti scappano alla vista della roccia con la spada di {A}, che però cade sull'alluce."
    ],
    "male": [
     "I briganti chiedono di mostrare la spada, ma non esce dal sasso. {A} fa dietrofront, sasso in spalla."
    ]
   },
   "drago": {
    "ok": [
     "Il drago plana. {A} si ripara dietro la roccia e il fuoco cuoce solo il sasso. Lui si annoia e va.",
     "Il drago prova a estrarre la spada dalla roccia di {A}. Non ci riesce e riparte con la faccia lunga."
    ],
    "perde": [
     "Il drago prende la roccia con la spada di {A} come fermaporta per la tana e la porta via volando."
    ],
    "ferito": [
     "La fiammata del drago scalda la roccia di {A}: appoggiandoci la schiena, ora c'è un bel segno."
    ],
    "male": [
     "Il drago soffia e la roccia di {A} rotola a valle fino a casa. Tanto vale seguirla e restarci."
    ]
   },
   "finale": [
    "Il drago vuole estrarre la spada: tira per giorni. {A} nel frattempo svuota il forziere con calma.",
    "{A} rotola la roccia con la spada davanti alla grotta del drago. Chiuso dentro, il drago compra la libertà."
   ]
  },
  "Durlindana": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti provano a spezzare Durlindana di {A} su un masso: si rompe il masso. ¦ E loro scappano.",
     "Agguato! {A} affida Durlindana al capo brigante: si sente paladino e scorta tutti oltre il bosco."
    ],
    "perde": [
     "I briganti vogliono Durlindana da appendere sul camino: {A} la lascia e prosegue senza quel peso."
    ],
    "ferito": [
     "Contro i briganti {A} pianta Durlindana in una roccia: il contraccolpo fa tremare il braccio per ore."
    ],
    "male": [
     "I briganti dicono che Durlindana porta sfortuna. {A} ci crede, la riporta a casa e non riparte."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende a graffiare la spada di {A}: si rompe un'unghia e vola via a limarsela. ¦ Permaloso.",
     "Fiammata in arrivo: {A} pianta Durlindana a terra e la roccia si apre in un fosso dove ripararsi."
    ],
    "perde": [
     "Il drago scommette di piegare Durlindana e se la porta in tana. A {A} resta il fodero, e avanti."
    ],
    "ferito": [
     "La fiammata scalda l'elsa di Durlindana: {A} continua soffiando su due palmi color peperone."
    ],
    "male": [
     "Il drago ha visto spade ben più famose e lo dice. {A}, di cattivo umore, fa dietrofront fino a casa."
    ]
   },
   "finale": [
    "Il drago vuole rompere Durlindana coi denti per vantarsi: resta a mordere e {A} porta via il tesoro.",
    "{A} taglia con Durlindana il masso dietro il forziere: l'oro rotola a valle. Il drago si arrende."
   ]
  },
  "Balestra a Ripetizione": {
   "tag": "r",
   "briganti": {
    "ok": [
     "«La borsa!» La balestra di {A} fa tac tac tac: i briganti si ritrovano chiusi in un recinto di frecce.",
     "I briganti portano sette cappelli: {A} li stacca uno dopo l'altro e loro corrono a raccoglierli."
    ],
    "perde": [
     "La balestra di {A} non smette di sparare: il capo brigante la porta via per cercare il tasto «basta»."
    ],
    "ferito": [
     "La manovella della balestra gira a vuoto tra i briganti: a {A} resta il braccio che gira da sé."
    ],
    "male": [
     "Frecce finite al primo colpo e briganti pieni di voglia: {A} fa un inchino e rientra al villaggio."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} scocca cento fiocchetti: la sua coda pare un pacco regalo e lui vola a scartarsi.",
     "La balestra di {A} fa tac tac tac sul tamburo delle squame: il drago ci balla e se ne va a ritmo."
    ],
    "perde": [
     "Il drago si porta via la balestra di {A} e la gira come un carillon. Si riparte a mani libere."
    ],
    "ferito": [
     "Il drago rimanda con la coda una freccia smussata: a {A} resta un bernoccolo sulla testa."
    ],
    "male": [
     "La balestra si inceppa sul più bello: il drago aspetta, si fa tardi, e {A} rinuncia al tesoro."
    ]
   },
   "finale": [
    "{A} pianta una fila di frecce attorno al drago che dorme: al risveglio è in un recinto e paga.",
    "La balestra di {A} scrive sul muro «PAGA» a colpi di frecce: il drago capisce e svuota il forziere."
   ]
  },
  "Doppia Ascia": {
   "tag": "",
   "briganti": {
    "ok": [
     "Due bande litigano su chi può rapinare: {A} mostra le due lame e ne dà una per parte. Pace.",
     "Briganti davanti e briganti dietro: la doppia ascia di {A} tiene a distanza tutti e due i lati."
    ],
    "perde": [
     "I boscaioli della banda si litigano la doppia ascia: {A} gliela lascia e sfila alle loro spalle."
    ],
    "ferito": [
     "Contro i briganti {A} fa roteare la doppia ascia e gira con lei: ora cammina storto come un granchio."
    ],
    "male": [
     "La doppia ascia di {A} taglia il ponte dai due lati, davanti ai briganti. Niente strada: si rincasa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala: le due lame di {A} gli mandano due soli negli occhi e lui, abbagliato, vola via.",
     "Fiammata in due direzioni: {A} la divide con le due lame e nessuna delle due arriva a segno."
    ],
    "perde": [
     "Il drago prende la doppia ascia di {A} per farsi vento e sparisce sventolando. La strada resta libera."
    ],
    "ferito": [
     "La doppia ascia di {A} para il fuoco da un lato, ma dall'altro arriva il caldo: un orecchio rosso."
    ],
    "male": [
     "La doppia ascia resta piantata in due alberi insieme: dopo ore di tentativi, {A} lascia perdere il drago."
    ]
   },
   "finale": [
    "La doppia ascia di {A} taglia i due lacci del sacco del drago: piovono monete e lui si arrende.",
    "{A} taglia le gambe del letto del drago: lui ruzzola sul pavimento e cede il suo oro."
   ]
  },
  "Tromba delle Mura": {
   "tag": "r",
   "briganti": {
    "ok": [
     "{A} suona la tromba delle mura: PEEE! Il villaggio corre in pigiama e i briganti si arrendono.",
     "«La borsa!» {A} intona l'allarme: i briganti, ex guardie, scattano sull'attenti e fanno strada."
    ],
    "perde": [
     "I briganti tengono la tromba di {A} per svegliare il capo, che dorme come un sasso. Via libera."
    ],
    "ferito": [
     "{A} suona la tromba a due passi dai briganti: loro scappano, ma l'orecchio destro fischia fino a sera."
    ],
    "male": [
     "La tromba suona l'adunata: la mamma crede che sia ora di cena e {A} corre a tavola. Fine."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala: {A} suona la tromba, lui crede di avere addosso un esercito intero e svolta.",
     "La tromba di {A} suona la sveglia: il drago ricorda di dover dormire ancora un secolo e va."
    ],
    "perde": [
     "Il drago ingoia la tromba di {A} e ora fa PEEE a ogni ruggito. Si prosegue a orecchie tappate."
    ],
    "ferito": [
     "La fiammata arroventa la tromba: a {A} restano le labbra a ciambella."
    ],
    "male": [
     "La tromba di {A} rotola giù per il monte al primo ruggito: la si insegue fino in piazza. Addio drago."
    ]
   },
   "finale": [
    "{A} suona la tromba nella grotta: il crollo di sassi spaventa il drago, che scappa dal retro senza oro.",
    "Il drago vuole fare il trombettiere: {A} glielo concede e lui paga l'ingaggio con il forziere."
   ]
  },
  "Anello del Potere": {
   "tag": "",
   "briganti": {
    "ok": [
     "«O la borsa!» {A} alza l'anello del potere: i briganti consegnano le proprie borse senza capire perché.",
     "I briganti saltano fuori, {A} ordina con l'anello «A sedere!»: restano buoni a terra come a scuola."
    ],
    "perde": [
     "Il capo brigante si prende l'anello di {A} e comanda la banda intera: intanto si può filare."
    ],
    "ferito": [
     "Per farsi sentire dall'anello, {A} urla gli ordini ai briganti: loro scappano e la voce pure."
    ],
    "male": [
     "L'anello si mette a comandare chi lo porta: «A casa, subito!». E {A} obbedisce senza fiatare."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e l'anello di {A} gli ordina di lavarsi le zampe: va al fiume di corsa.",
     "Il drago vede brillare l'anello e si inchina: per lui chi lo porta è il capo. {A} passa in punta di piedi."
    ],
    "perde": [
     "Il drago sfila l'anello a {A}, lo infila su un artiglio e va a vantarsi. Il sentiero è tutto libero."
    ],
    "ferito": [
     "L'anello di {A} scotta sotto la fiammata: per tutta la strada il dito resta a salsiccia."
    ],
    "male": [
     "Il drago dà ordini più forti dell'anello: «Fila!». {A} corre fino al proprio cortile."
    ]
   },
   "finale": [
    "{A} alza l'anello del potere e ordina al drago di fare le pulizie: scopa la tana e consegna l'oro.",
    "{A} scambia l'anello con il tesoro: il drago è così felice che aiuta pure a caricare il carro."
   ]
  },
  "Guanto Lancia-Saette": {
   "tag": "r",
   "briganti": {
    "ok": [
     "{A} schiocca le dita col guanto: una saetta accende il falò dei briganti, che offrono salsicce.",
     "La saetta del guanto di {A} rizza i capelli ai briganti, che corrono a mostrarseli a casa."
    ],
    "perde": [
     "Il brigante con la pipa spenta si infila il guanto di {A} e va ad accenderla in fondo al bosco."
    ],
    "ferito": [
     "Il guanto scatta a vuoto davanti ai briganti: a {A} restano i capelli ritti e le dita formicolanti."
    ],
    "male": [
     "La saetta va storta e brucia la borraccia di {A}. Senza acqua non si va lontano: si rincasa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala col muso in aria: {A} gli fa il solletico con una saetta e lui scappa ridendo.",
     "{A} disegna nel cielo un drago di saette più grande del vero. Lui lo guarda e se la dà a zampe levate."
    ],
    "perde": [
     "Il drago si porta via il guanto di {A} per accendere il camino. Le mani restano al naturale."
    ],
    "ferito": [
     "Fuoco e saette si scontrano sul guanto: a {A} resta un formicolio che fa saltare la mano."
    ],
    "male": [
     "La saetta di {A} dà la scossa al drago, che diventa velocissimo: meglio lasciargli il tesoro."
    ]
   },
   "finale": [
    "{A} lancia una saetta nella serratura del forziere: si apre da solo e il drago resta a bocca aperta.",
    "Il drago ha la gola che fa cilecca: {A} gliela accende con una saetta e lui paga con l'oro."
   ]
  },
  "Lancia del Drago": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vedono la Lancia del Drago di {A}: se punta ai draghi, figurarsi a loro. Largo!",
     "La lancia di {A} è così solenne che il capo brigante si toglie il cappello e fa passare con un inchino."
    ],
    "perde": [
     "I briganti vogliono raccontare di aver battuto un drago: la lancia resta a loro, {A} oltrepassa il bosco."
    ],
    "ferito": [
     "{A} punta la lancia sui briganti, che scappano: il manico in legno antico lascia una scheggia."
    ],
    "male": [
     "I briganti giurano che la lancia è maledetta. {A} la riporta di corsa al castello, e addio caccia."
    ]
   },
   "drago": {
    "ok": [
     "Il drago vede la sua paura più grande in mano a {A}, finge un appuntamento e vola via.",
     "Il drago scende e riconosce la lancia di famiglia: saluta con rispetto e lascia passare {A}."
    ],
    "perde": [
     "Il drago riconosce la sua lancia di quando era piccolo e se la riprende. {A} ringrazia di averla scampata."
    ],
    "ferito": [
     "La Lancia del Drago scotta quando lui è vicino: {A} continua soffiando sui palmi rossi."
    ],
    "male": [
     "La lancia di {A} fa il solletico al naso del drago, che si infuria. Meglio rinunciare e tornare in paese."
    ]
   },
   "finale": [
    "{A} posa la lancia tra il drago e il forziere: lui non osa nemmeno guardarla e scappa dal retro.",
    "Il drago riconosce la lancia dei suoi incubi e si mette sotto il letto. {A} si porta via il tesoro."
   ]
  },
  "Rostro della Nave": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti hanno un muro di tronchi: {A} spinge il rostro e lo apre come un sipario.",
     "{A} avanza col rostro di una nave sulla spalla: i briganti credono che il mare sia arrivato e fuggono."
    ],
    "perde": [
     "I briganti mettono il rostro di {A} sul tetto del covo, per darsi un'aria di mare. Meno peso, avanti."
    ],
    "ferito": [
     "Il rostro pesa come una nave intera: davanti ai briganti {A} avanza con la schiena a gancio."
    ],
    "male": [
     "I briganti fanno del rostro una panca: {A} si siede a chiacchierare e non si rialza più per la caccia."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala e vede la punta del rostro di {A}: pensa a una balena gigante e cambia cielo.",
     "La fiammata arriva: {A} si ripara dietro il rostro, abituato a tempeste, e il drago si stufa."
    ],
    "perde": [
     "Il drago usa il rostro di {A} come becco finto per la festa in maschera. Si prosegue senza zavorra."
    ],
    "ferito": [
     "La fiammata scalda il bronzo del rostro: a {A} restano due impronte rosse sulla spalla."
    ],
    "male": [
     "Il drago prende il rostro, con {A} che non lo molla, e lo appoggia sul tetto di casa. Fine."
    ]
   },
   "finale": [
    "{A} sfonda col rostro la porta del drago, che era in bagno: per farsi lasciare in pace paga tutto.",
    "Il drago sogna il mare: {A} gli regala il rostro e lui parte per la costa lasciando lì l'oro."
   ]
  },
  "Scimitarra del Sultano": {
   "tag": "",
   "briganti": {
    "ok": [
     "«La borsa!» {A} lancia un fazzoletto in aria: la scimitarra lo taglia in due. Briganti muti.",
     "I briganti vedono le gemme della scimitarra di {A}: un sultano! E si inchinano fino a terra."
    ],
    "perde": [
     "Il capo brigante stacca le gemme, poi si tiene la scimitarra intera. A {A} tocca proseguire senza."
    ],
    "ferito": [
     "{A} fa mulinare la scimitarra così a lungo che gira la testa: i briganti scappano dal ridere."
    ],
    "male": [
     "Tra i briganti c'è il sultano in vacanza: a {A} requisisce lama e mappa. Fine dell'impresa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} taglia un'anguria al volo con la scimitarra: lui si ferma a fare merenda.",
     "La scimitarra di {A} luccica come un tramonto: il drago crede che sia il tramonto e vola a letto."
    ],
    "perde": [
     "Il drago vuole restituire la scimitarra al Sultano di persona. {A} ci crede a metà e tira oltre."
    ],
    "ferito": [
     "Il drago soffia e la scimitarra manda il riflesso negli occhi di {A}, che resta a strizzarne uno."
    ],
    "male": [
     "Il drago si proclama Sultano e confisca cavallo e mappa: {A} se ne torna a casa a piedi."
    ]
   },
   "finale": [
    "{A} taglia in aria un velo di seta col filo della scimitarra: il drago, incantato, apre il forziere.",
    "Il drago sogna un turbante. {A} glielo taglia su misura dalle tende: per ringraziare gli dà il tesoro."
   ]
  },
  "Martello del Tuono": {
   "tag": "r",
   "briganti": {
    "ok": [
     "{A} alza il martello del tuono: comincia a piovere forte e i briganti corrono al riparo.",
     "Un colpo a terra del martello di {A} e la borsa del capo salta in aria: lui corre a riprenderla."
    ],
    "perde": [
     "Il martello di {A} chiama un tuono e vola in cielo con lui. I briganti restano a naso in su, incantati."
    ],
    "ferito": [
     "Il tuono del martello scuote {A} insieme ai briganti: tremano le ginocchia per tutta la strada."
    ],
    "male": [
     "Un diluvio che il martello non ferma: {A} chiede un ombrello ai briganti e se ne torna a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} fa tuonare il martello e lui, che ha paura dei temporali, si infila in grotta.",
     "Il martello di {A} chiama un acquazzone proprio sul drago: gli si spegne il fuoco e torna indietro."
    ],
    "perde": [
     "Il drago si tiene il martello di {A} per annunciare il pranzo con un tuono. Si continua senza."
    ],
    "ferito": [
     "Il tuono torna indietro a {A} come un'eco: fischio nelle orecchie e capelli dritti."
    ],
    "male": [
     "Il martello attira un temporale solo sopra {A}, che torna a casa ad asciugarsi e ci resta."
    ]
   },
   "finale": [
    "{A} fa rimbombare il martello nella tana: il drago salta sul lampadario e lascia libero il forziere.",
    "Il drago vuole un tuono tutto suo per spaventare i vicini: {A} glielo presta in cambio dell'oro."
   ]
  },
  "Fischietto per Lupi": {
   "tag": "r",
   "briganti": {
    "ok": [
     "Briganti! {A} fischia e arrivano i lupi, che vogliono solo coccole: i briganti salgono sugli alberi.",
     "Il fischietto di {A} chiama una cucciolata di lupi: il capo brigante si intenerisce e offre la strada."
    ],
    "perde": [
     "Un lupo goloso ingoia il fischietto di {A} e corre via fischiando a ogni respiro. Si continua senza."
    ],
    "ferito": [
     "{A} fischia troppo forte contro i briganti: fuggono, ma le guance restano gonfie come pagnotte."
    ],
    "male": [
     "I lupi del fischietto vogliono giocare a riporto: {A} li porta al villaggio e il gioco non finisce mai."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} fischia: un branco ulula alla sua coda e lui, stonato, vola via.",
     "Il fischio di {A} chiama i lupi che fanno la ola: il drago crede sia uno stadio e si esibisce."
    ],
    "perde": [
     "Il drago si tiene il fischietto di {A} per chiamare i suoi topi domestici, e l'avventura continua in silenzio."
    ],
    "ferito": [
     "Il drago ruggisce più forte del fischietto: a {A} resta un fischio in testa fino a sera."
    ],
    "male": [
     "I lupi sentono il drago e scappano trascinando {A} fino alla porta di casa. Lì si resta."
    ]
   },
   "finale": [
    "{A} fischia e i lupi scavano sotto il drago che dorme: il forziere rotola fuori dalla tana.",
    "Il drago non resiste ai lupetti che arrivano al fischio di {A}: per tenerne uno paga l'intero tesoro."
   ]
  },
  "Trabucco Smontabile": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} monta il trabucco davanti ai briganti: curiosi, aiutano con le viti e diventano amici.",
     "I briganti aspettano un colpo terribile: il trabucco di {A} lancia formaggio e tutti a tavola."
    ],
    "perde": [
     "I briganti si tengono il trabucco di {A} per lanciare il fieno sul tetto. Si riparte senza cento viti."
    ],
    "ferito": [
     "Montando il trabucco tra i briganti, {A} si fa cadere una trave sul piede, che diventa una zucca."
    ],
    "male": [
     "Il trabucco di {A} ha cento pezzi e nessuno sa dove vanno: i briganti ridono, la caccia chiude."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} lancia col trabucco un enorme cuscino: il drago non resiste e ci si addormenta.",
     "La fiammata parte e {A} lancia col trabucco un lenzuolo umido: il drago resta senza fuoco."
    ],
    "perde": [
     "Il drago si prende il trabucco di {A} pezzo per pezzo, per rimontarlo nella tana come un gioco."
    ],
    "ferito": [
     "Il drago soffia sul legno del trabucco: a {A} scottano le mani e si va avanti soffiandoci sopra."
    ],
    "male": [
     "Il drago si siede sul trabucco: {A} porta le viti a casa, una per una, e da lì non si muove più."
    ]
   },
   "finale": [
    "{A} lancia col trabucco una rete di fiori sul drago che dorme: per uscirne cede il tesoro.",
    "Il drago vuole volare senza fatica: {A} lo lancia col trabucco oltre la montagna e si tiene l'oro."
   ]
  },
  "Pugnale Avvelenato di Noia": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} mostra il pugnale avvelenato di noia: i briganti sbadigliano, si sdraiano e dimenticano la rapina.",
     "Il capo brigante tocca la lama di noia di {A} e racconta delle sue tasse finché la banda crolla dal sonno."
    ],
    "perde": [
     "Un brigante insonne si tiene il pugnale di {A} e dorme beato. La strada davanti ora è deserta."
    ],
    "ferito": [
     "{A} guarda troppo a lungo il pugnale della noia: resta uno sbadiglio che non finisce più."
    ],
    "male": [
     "La noia del pugnale vince {A}: davanti ai briganti non ha più voglia di draghi e torna sui suoi passi."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende, vede il pugnale di {A} e si annoia così tanto che rinuncia alla fiammata.",
     "Il drago annusa la lama di noia di {A}: di colpo volare gli pare faticosissimo e va a letto."
    ],
    "perde": [
     "Il drago tiene il pugnale di {A} per le notti in cui non riesce a dormire. Senza, si cammina più svegli."
    ],
    "ferito": [
     "Per noia {A} si siede sui propri piedi accanto al pugnale: si riparte col formicolio fino alle ginocchia."
    ],
    "male": [
     "La noia colpisce {A} prima del drago: un bel pisolino, poi la strada di casa."
    ]
   },
   "finale": [
    "{A} posa il pugnale della noia accanto al drago: a lui l'oro non dice più niente e lo regala.",
    "Il drago si annoia da matti e chiede di andare in pensione: {A} firma il modulo e tiene il tesoro."
   ]
  },
  "Scudo del Leone": {
   "tag": "",
   "briganti": {
    "ok": [
     "Il leone sullo scudo di {A} sbadiglia e mostra i denti: i briganti credono sia vivo e fuggono.",
     "Lo scudo di {A} ruggisce piano: il capo brigante, che ha un gatto, gli parla e fa strada."
    ],
    "perde": [
     "Il capo brigante si innamora del leone sullo scudo di {A} e lo porta a casa. Si prosegue senza."
    ],
    "ferito": [
     "{A} sbatte lo scudo contro i briganti: il leone dipinto, per ripicca, gli morde un dito."
    ],
    "male": [
     "Il leone dello scudo vuole tornare al castello e tira: {A} lo segue fino al portone. Caccia chiusa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala e il leone sullo scudo di {A} gli fa le fusa: confuso, lui va altrove.",
     "La fiammata arriva allo scudo di {A}: il leone soffia pfff come su una candela. Drago di stucco."
    ],
    "perde": [
     "Il drago scambia il leone dello scudo per un parente e lo invita a pranzo. A {A} resta il manico."
    ],
    "ferito": [
     "Il leone dello scudo si scalda troppo e ruggisce forte in faccia a {A}: orecchie tappate."
    ],
    "male": [
     "Il leone vede il drago e piange a dirotto: {A} lo riporta a casa a consolarlo, e lì resta."
    ]
   },
   "finale": [
    "Il leone dello scudo ruggisce nella tana e il drago si nasconde sotto il letto: {A} prende l'oro.",
    "{A} mostra lo scudo: il leone e il drago fanno a gara di sbadigli, e il drago crolla addormentato."
   ]
  },
  "Lanciafiamme del Mago": {
   "tag": "r",
   "briganti": {
    "ok": [
     "«O la borsa!» {A} accende il lanciafiamme del mago: escono fiamme rosa e i briganti fanno l'ola.",
     "I briganti hanno freddo: {A} accende il lanciafiamme e tosta castagne per tutti. ¦ Amici."
    ],
    "perde": [
     "I briganti si prendono il lanciafiamme di {A} per il barbecue di domenica. Meno peso nello zaino."
    ],
    "ferito": [
     "Davanti ai briganti il lanciafiamme fa un singhiozzo: a {A} resta il naso scottato."
    ],
    "male": [
     "La fiammata magica brucia la mappa di {A} davanti ai briganti: senza strada, si rientra al villaggio."
    ]
   },
   "drago": {
    "ok": [
     "Il drago soffia fuoco, {A} risponde col lanciafiamme: due fiamme si incastrano e lui molla la sfida.",
     "Il lanciafiamme di {A} spara stelline: il drago non ne ha mai viste e parte a inseguirle."
    ],
    "perde": [
     "Il drago tiene il lanciafiamme di {A} per quando gli si inceppa la gola. Si prosegue senza fiamme."
    ],
    "ferito": [
     "La fiamma del drago rimbalza in quella del mago: {A} continua col naso color carbone."
    ],
    "male": [
     "Il lanciafiamme parte al contrario e spinge {A} fino al forno del fornaio: la caccia si ferma lì."
    ]
   },
   "finale": [
    "{A} scalda la tana col lanciafiamme finché il drago, che odia il caldo, scappa in cantina senza l'oro.",
    "{A} fa i fuochi d'artificio col lanciafiamme del mago: il drago regala il tesoro pur di avere il bis."
   ]
  },
  "Fune Magica che Si Annoda da Sola": {
   "tag": "",
   "briganti": {
    "ok": [
     "La fune di {A} si annoda alle stringhe di tutti i briganti: un passo e rotolano sul prato.",
     "«La borsa!» La fune di {A} fa un bel fiocco sul capo brigante, che va a specchiarsi."
    ],
    "perde": [
     "I briganti si tengono la fune di {A} per stendere il bucato. La strada è libera."
    ],
    "ferito": [
     "La fune si annoda anche alla caviglia di {A}: capitombolo tra i briganti e ginocchio sbucciato."
    ],
    "male": [
     "La fune lega {A} al carretto dei briganti, che parte per il villaggio. La caccia finisce lì."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: la fune di {A} gli lega la coda a un'ala e lui gira in tondo fin via.",
     "La fune di {A} fa un fiocco sul muso del drago: niente fuoco, e lui va a sbrogliarsi."
    ],
    "perde": [
     "Il drago si tiene la fune di {A} per legare i sacchi di monete. Si riparte con un nodo in meno."
    ],
    "ferito": [
     "La fune si brucia e lascia sul polso di {A} un segno rosso che pizzica."
    ],
    "male": [
     "La fune annoda {A} a ogni albero fino al villaggio: a sbrogliarsi ci vuole una settimana a casa."
    ]
   },
   "finale": [
    "La fune di {A} annoda tutte le zampe del drago: per liberarsi paga con ogni moneta.",
    "La fune si infila nel forziere, lo lega e {A} lo trascina fuori mentre il drago sta ancora contando."
   ]
  },
  "Pinza Gigante del Fabbro": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sbarrano la via con un carro: {A} lo prende con la pinza gigante e lo parcheggia sul prato.",
     "La pinza di {A} acchiappa i cappelli dei briganti uno a uno: per riaverli, lasciano passare."
    ],
    "perde": [
     "Un brigante col mal di denti corre via con la pinza di {A}. Meglio: ora le mani sono libere."
    ],
    "ferito": [
     "{A} fa clac clac con la pinza davanti ai briganti e si pizzica il naso, che ora è viola."
    ],
    "male": [
     "La pinza si chiude sulla cintura di {A} e non si apre più: i briganti ridono, il viaggio è finito."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende col naso tappato da un sasso: {A} lo estrae con la pinza e lui ringrazia e vola via.",
     "La fiammata sta per partire: {A} stringe il muso del drago con la pinza, delicatamente, e lui sbuffa via."
    ],
    "perde": [
     "Il drago si porta la pinza di {A} per alzare il coperchio della lava. Un grazie, e si riparte."
    ],
    "ferito": [
     "La pinza si arroventa nel fuoco del drago: a {A} restano le dita rosse come salsicce."
    ],
    "male": [
     "Il drago afferra {A} con la pinza, come un ferro di cavallo, e l'appoggia sulla soglia di casa."
    ]
   },
   "finale": [
    "{A} solleva con la pinza il drago che russa e lo sposta: sotto c'era l'intero tesoro.",
    "{A} estrae con la pinza una moneta dal dente del drago: per riconoscenza arriva il resto del tesoro."
   ]
  },
  "Spada di Legno": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti si annoiano da morire. {A} li sfida a duello di spade di legno: giocano tutto il pomeriggio.",
     "«O la borsa!» Il brigante più grosso vede la spada di legno di {A}, ripensa a quando era bambino e fa strada."
    ],
    "perde": [
     "Il cane dei briganti si prende la spada di legno di {A} come un bastone e corre via. Tutti a seguirlo."
    ],
    "ferito": [
     "{A} para il randello dei briganti con la spada di legno: tiene, ma una scheggia si pianta nel dito."
    ],
    "male": [
     "La spada di legno di {A} finisce nel fuoco dei briganti. Si riparte verso il villaggio a mani vuote."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende. {A} lancia lontano la spada di legno e lui, come un cagnolone, va a riprenderla.",
     "Il drago scende, vede la spada di legno di {A} e per gioco si butta a terra, vinto. Poi vola via. ¦ Attore nato."
    ],
    "perde": [
     "La fiammata del drago riduce la spada di legno di {A} a un fiammifero. Lui sbadiglia e va."
    ],
    "ferito": [
     "La spada di legno di {A} prende fuoco al soffio del drago: naso nero di fuliggine."
    ],
    "male": [
     "Il drago fa della spada di legno di {A} un carboncino. Senza armi, meglio la merenda della mamma."
    ]
   },
   "finale": [
    "{A} con la spada di legno sfida il drago a duello giocando. Lui finge di perdere e paga col tesoro.",
    "La spada di legno di {A} è l'unica cosa che il drago non ha. Fanno scambio: un giocattolo per un forziere."
   ]
  },
  "Forcone": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti si nascondono nei covoni: {A} li pesca uno a uno col forcone, come il fieno. ¦ Uno, due, tre.",
     "I briganti vedono il forcone di {A}, credono di avere davanti un fattore furioso e chiedono scusa."
    ],
    "perde": [
     "{A} pianta il forcone nel terreno per fare paura ai briganti e non riesce più a tirarlo fuori."
    ],
    "ferito": [
     "Agguato! {A} mette il piede sul forcone e il manico scatta su fino al naso."
    ],
    "male": [
     "I briganti offrono a {A} e al forcone un posto in fienile. Meglio che cercare draghi: si resta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} gli lancia col forcone un bel covone in bocca. Mastica fieno e se ne va.",
     "Il drago crede che il forcone di {A} voglia la sua cena: corre a fare la guardia al piatto."
    ],
    "perde": [
     "Il drago prende il forcone di {A} per girare le salsicce sulla fiamma, e non lo ridà."
    ],
    "ferito": [
     "Il drago accende il covone sul forcone di {A}: si scappa per cento passi col sedere che fuma."
    ],
    "male": [
     "Il drago solleva {A} col forcone come un covone e lo deposita nel fienile di casa."
    ]
   },
   "finale": [
    "{A} infila il forcone nel mucchio d'oro e gira come fieno: il drago si perde nel vortice e si arrende.",
    "Col forcone {A} fa al drago un massaggio alla pancia. Lui fa le fusa e regala tutto il tesoro."
   ]
  },
  "Fionda": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti si mettono in posa. {A} con la fionda colpisce un nido di noci: pioggia sulla testa, via!",
     "«La borsa!» {A} con la fionda centra la fibbia del capo, i calzoni scendono e la fuga è precipitosa."
    ],
    "perde": [
     "Il brigante più piccolo si prende la fionda di {A} per giocare. Gli altri lo seguono a ruota."
    ],
    "ferito": [
     "Contro i briganti la fionda di {A} si spezza: scappano per lo schiocco, resta un segno rosso sul mento."
    ],
    "male": [
     "La fionda di {A} colpisce la pentola dei briganti, che non la prendono bene: si corre fino al proprio letto."
    ]
   },
   "drago": {
    "ok": [
     "Il drago arriva. {A} con la fionda gli lancia una ciliegia in bocca: ne vuole altre e va a cercarle.",
     "Il drago si prepara a soffiare, ma la fionda di {A} colpisce il suo specchietto e lui vola a controllarlo."
    ],
    "perde": [
     "Il drago prende la fionda di {A} tra due unghie e la mette fra i suoi ricordi d'infanzia."
    ],
    "ferito": [
     "Durante la fiammata del drago la fionda di {A} si incastra fra le dita: ora la mano fa la forchetta."
    ],
    "male": [
     "Il sasso di {A} entra nel naso del drago, che starnutisce tutto fino a casa. Basta caccia."
    ]
   },
   "finale": [
    "{A} con la fionda fa suonare la campana della tana. Il drago pensa che sia l'ora di dormire e russa.",
    "La fionda di {A} fa cadere la chiave dal collo del drago che russa. Il forziere si apre in silenzio."
   ]
  },
  "Padella di Ghisa": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti hanno fame: {A} fa una frittata nella padella di ghisa e loro lasciano passare con la bocca piena.",
     "Un brigante cala dall'albero e sbatte nella padella di {A}: DOING! Gli altri decidono di non provare."
    ],
    "perde": [
     "I briganti non hanno mai avuto una padella: si portano via quella di {A} e cominciano a cucinare."
    ],
    "ferito": [
     "{A} alza la padella di ghisa contro i briganti: pesa così tanto che il braccio si allunga di un palmo."
    ],
    "male": [
     "{A} frigge per i briganti e la cena dura tre giorni. Il drago può aspettare un'altra stagione."
    ]
   },
   "drago": {
    "ok": [
     "Il drago sputa fuoco e {A} ci frigge le uova in padella: profumo ottimo, e lui chiede il bis.",
     "Il drago prova a mordere la padella di {A}: si storta un dente e scappa dal dentista."
    ],
    "perde": [
     "Il drago si porta via la padella di {A}: gli serve per le sue colazioni da gigante."
    ],
    "ferito": [
     "La fiammata arroventa il manico della padella: {A} saltella soffiandosi sulle dita."
    ],
    "male": [
     "La padella di {A} rimanda il fuoco sui viveri. Senza merenda si torna a casa dal fornaio."
    ]
   },
   "finale": [
    "{A} sbatte la padella come un gong: DOOONG! Il drago, che odia il rumore, offre il tesoro per il silenzio.",
    "Nella tana {A} cucina crêpes in padella: il drago ne mangia cento, si addormenta e il tesoro va via."
   ]
  },
  "Mattarello": {
   "tag": "",
   "briganti": {
    "ok": [
     "Briganti affamati! {A} stende la pasta col mattarello sul prato e prepara tagliatelle per tutti. Amici.",
     "I briganti vedono il mattarello di {A} in alto, pensano alla mamma e si mettono in fila."
    ],
    "perde": [
     "Il cuoco dei briganti si prende il mattarello di {A}: senza, la banda mangiava solo sassi. Ora cenano."
    ],
    "ferito": [
     "Contro i briganti {A} fa roteare il mattarello, che rimbalza in fronte: loro fuggono, resta il bozzo."
    ],
    "male": [
     "Il mattarello di {A} non basta: i briganti vogliono pane fresco. Tocca al forno di casa, e lì si resta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago sbuca dalle nubi e {A} alza il mattarello: lui, che teme le sfoglie fatte bene, vola via.",
     "Il drago soffia, {A} stende un impasto davanti al fuoco: esce una focaccia e lui scappa a mangiarla."
    ],
    "perde": [
     "Il drago si prende il mattarello di {A} per stirare le proprie ali stropicciate. E non lo ridà."
    ],
    "ferito": [
     "La fiammata incendia il mattarello di {A}: dita bruciacchiate da fornaio."
    ],
    "male": [
     "Il drago vuole un corso di cucina e {A} non sa fare le lasagne. Che figura: meglio sparire."
    ]
   },
   "finale": [
    "Col mattarello {A} stende la pasta più grande del mondo. Il drago ci si avvolge, dorme, e il tesoro è suo.",
    "Il drago non ha mai mangiato la pizza. {A} la stende col mattarello, lui paga in monete d'oro tutta la vita."
   ]
  },
  "Remo": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti inseguono fino a un lago: {A} monta su un tronco e rema via col remo, salutando.",
     "{A} fa leva col remo e il grosso masso dei briganti rotola giù, giusto davanti a loro. ¦ Panico."
    ],
    "perde": [
     "I briganti usano il remo di {A} come spatola per girare le frittelle e non lo ridanno."
    ],
    "ferito": [
     "{A} fa roteare il remo sui briganti: il giro continua anche dopo, e la testa resta a girare."
    ],
    "male": [
     "{A} rema contro i briganti in mezzo alla polvere. Dopo un'ora, sempre lì: basta così."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} fa vento col remo: la fiamma torna indietro e gli pizzica il naso.",
     "Il drago ha l'ala indolenzita: {A} gli spiega a gesti come si rema e lui se ne va nuotando nell'aria."
    ],
    "perde": [
     "Il drago prende il remo di {A}, ci mescola il suo minestrone e lo lascia nella pentola."
    ],
    "ferito": [
     "Il drago accende la punta del remo di {A}: si va avanti con la manica affumicata."
    ],
    "male": [
     "Il drago usa il remo per spingere {A} giù per il fiume, fino al lavatoio del villaggio."
    ]
   },
   "finale": [
    "{A} usa il remo per traghettare il forziere nella cascata. Il drago ha paura dell'acqua e saluta.",
    "{A} rivolta col remo il drago che dorme, come una frittata, e sfila il tesoro da sotto."
   ]
  },
  "Scudo di Botte": {
   "tag": "",
   "briganti": {
    "ok": [
     "Briganti! {A} si accuccia sotto lo scudo fatto di botte e sembra un barile. Loro tirano dritto.",
     "I briganti lanciano patate. {A} le raccoglie nello scudo di botte e propone una cena. Tutti d'accordo."
    ],
    "perde": [
     "I briganti vogliono lo scudo di {A} come tinozza per il bagno del sabato. Ci si siedono dentro, beati."
    ],
    "ferito": [
     "Il bastone dei briganti picchietta sullo scudo di {A} e rimbalza: braccio che vibra per un'ora."
    ],
    "male": [
     "Lo scudo di {A} si sfascia in tante doghe. I briganti ridono, e la caccia diventa raccolta di legna da ardere."
    ]
   },
   "drago": {
    "ok": [
     "Il drago soffia. {A} si ripara dietro lo scudo di botte, che fa solo un buon profumo di mele. Lui va.",
     "Il drago si posa, sbatte il naso sullo scudo di {A}, si offende e torna in grotta."
    ],
    "perde": [
     "La fiammata del drago brucia lo scudo di {A} come un ceppo: restano solo i cerchi, fumanti."
    ],
    "ferito": [
     "Lo scudo di {A} scappa rotolando sotto il fuoco del drago e trascina ogni cosa: ginocchia sbucciate."
    ],
    "male": [
     "Il drago soffia e lo scudo di {A} torna botte: rotola fino in piazza con dentro tutti. La caccia finisce lì."
    ]
   },
   "finale": [
    "{A} fa rotolare lo scudo di botte verso il drago, che si mette a inseguirlo giù per la montagna.",
    "Il drago cerca un tamburo. {A} batte sullo scudo di botte: lui balla tutta la notte e al mattino crolla."
   ]
  },
  "Torcia Accesa": {
   "tag": "",
   "briganti": {
    "ok": [
     "Notte di briganti: {A} alza la torcia e la sua ombra diventa un gigante. ¦ Tutti a gambe levate.",
     "I briganti si sono persi al buio: {A} fa luce con la torcia e loro per gratitudine lasciano passare."
    ],
    "perde": [
     "Un brigante ruba la torcia di {A} per cercare i calzini nella grotta. Non torna più."
    ],
    "ferito": [
     "{A} agita la torcia davanti ai briganti e si brucia la frangia: ora è a zigzag."
    ],
    "male": [
     "La torcia mostra a {A} trenta briganti. Meglio spegnerla e sgattaiolare verso casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e scambia la torcia di {A} per un draghetto suo parente. Gli fa un saluto e va.",
     "«Fiamma contro fiamma!» {A} agita la torcia: il drago ci ride tanto che il fuoco gli si spegne."
    ],
    "perde": [
     "Il drago vuole la torcia per le candeline della torta, e se la porta via. {A} canta gli auguri."
    ],
    "ferito": [
     "Il drago raddoppia la fiamma della torcia: la mano di {A} è calda come pane di forno."
    ],
    "male": [
     "Il drago spegne la torcia con un soffio. Al buio {A} trova una sola porta: quella di casa."
    ]
   },
   "finale": [
    "{A} punta la torcia sul mucchio d'oro: il riflesso abbaglia il drago, che esce con gli occhi chiusi.",
    "{A} accende con la torcia le candele del compleanno del drago. Lui piange felice e regala tutto."
   ]
  },
  "Falce del Contadino": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti si nascondono nell'erba alta. {A} la taglia con la falce e li scopre in mutande a fare un picnic.",
     "«La borsa!» {A} falcia il grano attorno a loro in un cerchio perfetto: i briganti pensano agli alieni."
    ],
    "perde": [
     "Il brigante che sogna l'orto si prende la falce di {A} e va a mietere. La banda lo segue."
    ],
    "ferito": [
     "Contro i briganti {A} falcia così in fretta che scappano, ma la schiena resta curva come un punto."
    ],
    "male": [
     "I briganti vogliono la falce di {A} per tutto il prato. A metà lavoro si molla tutto e si torna a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago passa in volo. {A} falcia un campo a forma di drago bellissimo: lui si ammira dall'alto e va via.",
     "La fiammata cerca l'erba secca, ma la falce di {A} l'ha già tagliata. Il drago resta senza scena."
    ],
    "perde": [
     "Il drago prende la falce di {A} per farsi la barba davanti allo specchio."
    ],
    "ferito": [
     "La falce di {A} devia il fuoco del drago, ma il calore resta: il naso si spella."
    ],
    "male": [
     "Il drago fa una fiammata sul campo appena falciato e il fumo caccia {A} fino a casa, tossendo."
    ]
   },
   "finale": [
    "Il drago ha una barba di muschio che lo tormenta. {A} la taglia con la falce e riceve il tesoro.",
    "La falce di {A} fischia sopra la testa del drago, che teme i contadini: si arrende e lascia il forziere."
   ]
  },
  "Canna da Pesca": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti bloccano la strada: con la canna {A} pesca le chiavi del loro forziere. Trattano subito.",
     "La canna da pesca di {A} aggancia le mutande del capo brigante, che si arrende per la vergogna."
    ],
    "perde": [
     "Un brigante abbocca all'amo per scherzo e scappa via tirandosi dietro la canna di {A}."
    ],
    "ferito": [
     "{A} lancia l'amo contro i briganti, che scappano ridendo: ha preso il proprio cappello col ciuffo."
    ],
    "male": [
     "I briganti vogliono un maestro di pesca: {A} resta tre giorni al laghetto e la caccia salta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} gli fa dondolare davanti una sardina: lui la segue fino a un altro monte.",
     "Con la canna {A} pesca la corona del drago dall'alto: il drago si gira a cercarla e la strada è libera."
    ],
    "perde": [
     "Il drago abbocca alla lenza e vola via come un pesce, portandosi la canna di {A}."
    ],
    "ferito": [
     "Il drago tira la lenza di {A}: volo di prova e atterraggio sul sedere."
    ],
    "male": [
     "Il drago avvolge la lenza e riporta {A} in paese come un grosso luccio. Caccia chiusa."
    ]
   },
   "finale": [
    "{A} pesca le monete dal mucchio una alla volta. Il drago, ipnotizzato dal filo, si addormenta.",
    "Con la canna {A} sfila la chiave dal collo del drago mentre russa. ¦ Il forziere era aperto."
   ]
  },
  "Campana del Villaggio": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti assaltano la strada. {A} suona la campana di mezzogiorno: tutti a mangiare, strada vuota.",
     "Briganti! La campana di {A} rintocca e loro, per abitudine, si tolgono il cappello e restano immobili."
    ],
    "perde": [
     "I briganti si tengono la campana di {A} per chiamarsi a pranzo. Al primo rintocco corrono tutti a tavola."
    ],
    "ferito": [
     "{A} suona la campana e i briganti scappano: la testa rimbomba come un secchio."
    ],
    "male": [
     "La campana di {A} suona contro i briganti: accorre il villaggio e riporta tutti a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala giù. {A} suona la campana: lui pensa sia l'ora della sua nanna e va a dormire.",
     "La fiammata sta per partire, ma la campana di {A} fa DONG. Il drago salta per aria e se la fila."
    ],
    "perde": [
     "Il drago si mette la campana di {A} al collo come una mucca elegante e vola via, scampanando."
    ],
    "ferito": [
     "La campana di {A} devia il fuoco del drago, ma il batacchio cade sul piede: si va avanti zoppicando."
    ],
    "male": [
     "Il drago con la coda spedisce la campana di {A} fino al campanile di casa. La si segue, e si resta."
    ]
   },
   "finale": [
    "{A} suona la campana nella grotta. Il drago, stordito dal rimbombo, molla il forziere e si tappa tutto.",
    "Il drago vuole essere il campanaro del villaggio. {A} gli affida la campana e lui cede tutto il tesoro."
   ]
  },
  "Coltello del Pane": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti litigano per la pagnotta: {A} la taglia in parti uguali col coltello. Pace fatta, strada libera.",
     "I briganti hanno legato il ponte: {A} sega la corda col coltello del pane, con molta calma, e passa."
    ],
    "perde": [
     "I briganti si tengono il coltello di {A}: finalmente potranno affettare il loro pane duro."
    ],
    "ferito": [
     "{A} brandisce il coltello sui briganti, che scappano, ma si affetta l'orlo dei pantaloni."
    ],
    "male": [
     "I briganti assumono {A} per affettare il pane della banda. Al centesimo panino, si molla tutto."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} gli affetta una bruschetta: la assaggia, chiede l'olio e va a cercarlo.",
     "Il coltello del pane di {A} toglie la spina dalla zampa del drago. Lui fa un salto e vola via."
    ],
    "perde": [
     "Il drago prende il coltello di {A} per la sua pagnotta lunga come un carro, e se lo tiene."
    ],
    "ferito": [
     "Il drago arroventa il coltello di {A}, che cade sul piede: si va avanti zoppicando."
    ],
    "male": [
     "Il drago vuole pane fresco e posa {A} davanti al fornaio del villaggio. Di lì non si riparte."
    ]
   },
   "finale": [
    "{A} affetta il pane del drago in fette perfette: lui, mai servito così, paga con tutto l'oro.",
    "Col coltello {A} sega la mensola: il forziere scivola fuori dalla tana come su uno scivolo."
   ]
  },
  "Mazza da Croquet": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti occupano la strada. {A} propone il croquet con la mazza: mentre giocano, si sguscia via.",
     "«La borsa!» La mazza di {A} manda una palla tra le gambe del capo, che inciampa. Punto!"
    ],
    "perde": [
     "Il capo brigante adora il croquet: si tiene la mazza di {A} e apre un circolo. Buon divertimento a loro."
    ],
    "ferito": [
     "{A} colpisce la palla con la mazza, che rimbalza sull'albero dei briganti e torna sullo stinco."
    ],
    "male": [
     "I briganti vincono a croquet e il premio è accompagnare {A} a casa, mazza in spalla."
    ]
   },
   "drago": {
    "ok": [
     "Il drago atterra, {A} gli tira una palla con la mazza: lui la rincorre e sparisce tra gli alberi.",
     "Il drago soffia e {A} rimanda la fiammata a mazzate, come una palla. Lui si offende per il gioco scorretto."
    ],
    "perde": [
     "Il drago si prende la mazza di {A} per giocare a golf con le nuvole."
    ],
    "ferito": [
     "La mazza di {A} manda indietro la fiammata, ma la paglia delle scarpe prende fuoco: piedi scottati."
    ],
    "male": [
     "La palla di {A} finisce nel naso del drago, che starnutisce tutto fino a casa. Partita chiusa."
    ]
   },
   "finale": [
    "{A} sfida il drago a croquet: chi perde paga. Lui inciampa nella propria coda e consegna il tesoro.",
    "Il drago conta le monete che {A} fa rotolare con la mazza, si addormenta e il forziere cambia padrone."
   ]
  },
  "Coperchio della Pentola Grande": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti lanciano mele marce: {A} le para tutte col coperchio grande e le restituisce in macedonia.",
     "{A} sbatte il coperchio su un sasso: CLANG! I briganti credono che arrivi l'esercito e vanno a nascondersi."
    ],
    "perde": [
     "I briganti si prendono il coperchio di {A} per la loro pentola grande: mancava da anni."
    ],
    "ferito": [
     "{A} para il colpo dei briganti col coperchio e il rimbombo fa tremare il braccio per tutto il giorno."
    ],
    "male": [
     "I briganti si siedono sul coperchio di {A} e non si alzano più. Senza scudo, si torna indietro."
    ]
   },
   "drago": {
    "ok": [
     "Il drago soffia, {A} para con il coperchio e il vapore gli torna sul muso: se ne va a fare aerosol.",
     "Il drago vede il coperchio di {A}, pensa alle sue lenticchie sul fuoco e vola a casa."
    ],
    "perde": [
     "Il drago si mette in testa il coperchio di {A} e va a farsi ammirare dalle pecore."
    ],
    "ferito": [
     "Il drago scalda il coperchio di {A}, che ci si ripara la testa: capelli stampati a cerchio."
    ],
    "male": [
     "Il drago prende il coperchio dal pomello, con {A} sotto, e lo posa in piazza come un arrosto."
    ]
   },
   "finale": [
    "{A} mette il coperchio sul naso del drago: il fumo torna indietro e lui chiede tregua col tesoro in mano.",
    "{A} suona il coperchio come un piatto da banda. Il drago si unisce e, per restare in gruppo, offre tutto."
   ]
  },
  "Liuto": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti sbarrano la via. Il liuto di {A} li fa ballare in cerchio e si sfila fischiettando.",
     "«O la borsa!» {A} improvvisa una canzone sul capo dei briganti. Lui, commosso, non chiede più niente."
    ],
    "perde": [
     "Il brigante più sentimentale si prende il liuto di {A} per fare la serenata a una pecora."
    ],
    "ferito": [
     "{A} suona per i briganti fino all'ultima corda, che si rompe e fa male al dito: un bel cerotto."
    ],
    "male": [
     "Ai briganti il liuto di {A} piace: un bis dopo l'altro, e all'alba si torna a casa senza voce."
    ]
   },
   "drago": {
    "ok": [
     "Il drago si tuffa dal cielo. {A} suona il liuto: lui canta a squarciagola, stona e sparisce.",
     "La fiammata si ferma a metà: il drago ascolta il liuto di {A}, si siede, e dopo un po' russa di gusto."
    ],
    "perde": [
     "Il drago si prende il liuto di {A}: gli mancava per le serate in tana, e parte suonando."
    ],
    "ferito": [
     "Il liuto di {A} para il fuoco del drago e le corde scattano: un graffio sul naso."
    ],
    "male": [
     "Il drago detesta il liuto di {A} e sbuffa tanto che voce e coraggio volano via. Meglio rientrare a cena."
    ]
   },
   "finale": [
    "{A} suona al drago la canzone della sua infanzia. Lui piange, apre il forziere e prende un fazzoletto.",
    "Il drago vuole una canzone sulla sua bellezza. {A} la suona sul liuto e lui la paga a peso d'oro."
   ]
  },
  "Freccette da Osteria": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti giocano d'azzardo: {A} li sfida alle freccette e vince il permesso di passare.",
     "La freccetta di {A} inchioda il cappello del capo al tronco: lui resta appeso per la tesa."
    ],
    "perde": [
     "I briganti si innamorano delle freccette di {A} e le portano via per il torneo di sabato."
    ],
    "ferito": [
     "{A} lancia una freccetta ai briganti, che rimbalza su un ramo e si pianta nel proprio stivale."
    ],
    "male": [
     "I briganti battono {A} cinque volte di fila: in palio c'era la caccia, e la caccia è loro."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} gli disegna un bersaglio nell'aria: il drago vuole vincere e resta a tirare.",
     "Con una freccetta {A} fa scoppiare il palloncino di fumo del drago: lui starnuta via dall'altra parte."
    ],
    "perde": [
     "Il drago raccoglie le freccette di {A} e se le tiene: stasera le gioca con la nonna."
    ],
    "ferito": [
     "Il drago incendia le freccette di {A}: una torna indietro e scotta la punta del naso."
    ],
    "male": [
     "Il drago vince la mappa a freccette. Senza mappa {A} conosce una strada sola, quella di casa."
    ]
   },
   "finale": [
    "Partita a freccette col drago, in palio il tesoro: {A} fa centro all'ultimo tiro. ¦ Paga senza fiatare.",
    "La freccetta di {A} taglia il filo del sacco sul soffitto: giù una pioggia di monete, e il drago applaude."
   ]
  },
  "Scala a Pioli": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti chiudono la strada con un muro. {A} appoggia la scala a pioli, sale e passa di là.",
     "«La borsa!» {A} sale sulla scala appoggiata a niente e resta in equilibrio. Loro applaudono il numero."
    ],
    "perde": [
     "I briganti prendono la scala di {A} per arrivare alle mele più alte. Buon divertimento a loro."
    ],
    "ferito": [
     "{A} fa dondolare la scala sui briganti, che fuggono. L'ultimo piolo però finisce sul piede."
    ],
    "male": [
     "I briganti rubano un piolo alla scala di {A}, che finisce nel fieno. Si torna a casa per cena."
    ]
   },
   "drago": {
    "ok": [
     "Il drago arriva. {A} sale sulla scala e gli guarda nelle orecchie: che sporco! Lui scappa a lavarsi.",
     "Il drago vede {A} in cima alla scala, più in alto di lui. Vanitoso, mette il broncio e va."
    ],
    "perde": [
     "Il drago si porta via la scala di {A}: gli serviva per cambiare la lampadina della tana."
    ],
    "ferito": [
     "La fiammata brucia il primo piolo mentre {A} sale: scivolone e mento a terra."
    ],
    "male": [
     "Il drago incendia la scala di {A} a metà salita. Giù di corsa fino a casa: caccia finita."
    ]
   },
   "finale": [
    "Il tesoro sta in alto. La scala di {A} ci arriva, e il drago russa mentre l'oro scende un piolo alla volta.",
    "{A} mette la scala accanto al drago e gli gratta il punto irraggiungibile. Grato, cede tutto l'oro."
   ]
  },
  "Pala da Pizza": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti hanno un forno e nessuna idea: con la pala {A} sforna pizze finché diventano amici.",
     "I briganti tirano sassi: {A} li rimanda con la pala da pizza, come a tennis. Si ritirano."
    ],
    "perde": [
     "I briganti si portano via la pala di {A}: aprono una pizzeria in mezzo al bosco."
    ],
    "ferito": [
     "Il manico della pala da pizza ruota troppo veloce tra i briganti e dà a {A} un colpo sul ginocchio."
    ],
    "male": [
     "I briganti ordinano trenta pizze: {A} e la pala lavorano fino a notte, poi si va a casa a dormire."
    ]
   },
   "drago": {
    "ok": [
     "Il drago sputa fuoco: {A} infila la pala con una pizza e la cuoce in un secondo. Lui se la mangia.",
     "Con la pala da pizza {A} schiaffeggia via la fiamma del drago, che ci rimane di stucco e se ne va."
    ],
    "perde": [
     "Il drago vuole la pala di {A} per il suo forno di pietra e se la porta in volo."
    ],
    "ferito": [
     "Il drago accende la pala di legno di {A}: agitandola resta un dito nero di fuliggine."
    ],
    "male": [
     "Il drago scambia {A} per il fattorino e rimanda la consegna al mittente: il villaggio."
    ]
   },
   "finale": [
    "{A} infila la pala nel forziere e sforna monete una infornata alla volta. Il drago aspetta la pizza.",
    "{A} porta al drago la sua pizza preferita sulla pala: in cambio il bestione cede tutto il tesoro."
   ]
  },
  "Rastrello": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sono tra le foglie. {A} rastrella e li ammucchia tutti in un bel mucchio. Saluti dal mucchio.",
     "Il capo brigante pesta il rastrello di {A}, il manico gli dà uno scappellotto e la banda scappa."
    ],
    "perde": [
     "Il brigante con la passione per il giardino prende il rastrello di {A} e va a sistemare l'aiuola."
    ],
    "ferito": [
     "{A} pettina i briganti col rastrello e loro fuggono, ma sul manico si inciampa: naso per terra."
    ],
    "male": [
     "I briganti col rastrello spingono {A} gentilmente fino a casa. Invito accettato: caccia finita."
    ]
   },
   "drago": {
    "ok": [
     "Il drago atterra, {A} gli gratta la pancia col rastrello. Fa le fusa e si addormenta lì.",
     "La fiammata cerca le foglie secche, ma il rastrello di {A} le ha già portate via. Lui sbuffa e parte."
    ],
    "perde": [
     "Il drago prende il rastrello di {A} per pettinarsi le squame e vola via con la cresta perfetta."
    ],
    "ferito": [
     "Davanti al drago {A} pesta il rastrello: lui ride fino a volare via, e resta un bel naso rosso."
    ],
    "male": [
     "Il drago accende il rastrello di {A} e l'entusiasmo va in cenere: si torna a casa a mani vuote."
    ]
   },
   "finale": [
    "{A} col rastrello raccoglie le monete sparse per la tana. Il drago, felice dell'ordine, le regala.",
    "{A} rastrella la tana e il drago si sente a casa sua per la prima volta. Occhi lucidi, dona il tesoro."
   ]
  },
  "Secchio d'Acqua": {
   "tag": "",
   "briganti": {
    "ok": [
     "«O la borsa!» {A} alza il secchio d'acqua: i briganti, che non si lavano da anni, scappano urlando.",
     "I briganti hanno acceso un fuoco per spaventare {A}: una secchiata e restano al buio. ¦ Fine dello show."
    ],
    "perde": [
     "Un brigante assetato prende il secchio di {A} e se lo porta via per abbeverare il suo asino."
    ],
    "ferito": [
     "{A} tira il secchio ai briganti, scivola nella pozzanghera e il ginocchio fa cric."
    ],
    "male": [
     "I briganti vogliono un bagno completo nella tinozza del villaggio: {A} li accompagna e ci resta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago soffia: {A} gli versa il secchio in bocca, PSSS! Lui resta senza fiamma e va a casa.",
     "Il drago ha il muso sporco di cenere: {A} gli lava la faccia col secchio e lui vola via lucido."
    ],
    "perde": [
     "La fiammata fa evaporare l'acqua e scioglie il secchio di {A}: restano due manici."
    ],
    "ferito": [
     "Il drago sbuffa nel secchio e uno schizzo bollente colpisce la mano di {A}: un bel rosso vivo."
    ],
    "male": [
     "Il drago rovescia il secchio su {A}, che scivola sull'acqua per tre colline, fino a casa."
    ]
   },
   "finale": [
    "{A} minaccia di spegnere il camino preferito del drago col secchio. Lui consegna il tesoro all'istante.",
    "{A} fa la doccia al drago che dorme: si sveglia strillando, scappa fuori e la tana resta vuota."
   ]
  },
  "Tamburo di Guerra": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti saltano fuori, ma {A} batte il tamburo: marciano a tempo dritti dritti giù dal sentiero.",
     "«La borsa!» Il tamburo di {A} sembra il galoppo di cento cavalli: i briganti si nascondono."
    ],
    "perde": [
     "I briganti vogliono il tamburo di {A} per le serate di ballo. La strada si libera a ritmo."
    ],
    "ferito": [
     "{A} batte il tamburo finché i briganti scappano: ora le braccia continuano a battere da sole."
    ],
    "male": [
     "Il tamburo di {A} richiama la banda del paese, che marcia indietro. Ci si mette in fila."
    ]
   },
   "drago": {
    "ok": [
     "Il drago plana e {A} batte il tamburo: lui ci balla sopra, inciampa e vola via imbarazzato.",
     "Al rullo del tamburo di {A} il drago in volo si ferma ad aspettare il finale, e si stufa. ¦ Se ne va."
    ],
    "perde": [
     "Il drago buca il tamburo di {A} con un'unghia, per curiosità. Delusi tutti, lui si scusa e parte."
    ],
    "ferito": [
     "La pelle del tamburo di {A} scoppia al soffio del drago: orecchie che fischiano."
    ],
    "male": [
     "Il drago batte il tamburo di {A} con la coda: a ogni colpo un passo indietro, per sette miglia."
    ]
   },
   "finale": [
    "{A} batte il tamburo e il drago non riesce a smettere di ballare. Crolla stremato e molla il tesoro.",
    "Il drago vuole un batterista. {A} batte un assolo, lui regala il tesoro per un concerto privato."
   ]
  },
  "Piccone del Minatore": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti arrivano di corsa: col piccone {A} scava un solco e ci cascano dentro tutti, a mucchio.",
     "I briganti cercano l'oro da anni: due colpi di piccone e {A} ne trova. Via libera e scorta."
    ],
    "perde": [
     "I briganti si prendono il piccone di {A}: hanno un sacco di buche da fare."
    ],
    "ferito": [
     "{A} batte il piccone per spaventare i briganti, che scappano: la vibrazione arriva fino ai denti."
    ],
    "male": [
     "{A} scava col piccone un tunnel per evitare i briganti e sbuca nella propria cantina. Si resta lì."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} si scava una buca in un lampo. Lui guarda in giro, non trova nessuno e se ne va.",
     "Col piccone {A} stacca un cristallo dalla roccia: il drago lo vuole e insegue il luccichio altrove."
    ],
    "perde": [
     "Il drago addenta il piccone di {A} come un bastoncino e se lo porta nella tana."
    ],
    "ferito": [
     "La fiammata arroventa la punta del piccone: {A} lo lascia cadere sul piede."
    ],
    "male": [
     "Il drago cala e {A} scava col piccone tanto che spunta nell'orto della zia, al villaggio. Ci si ferma."
    ]
   },
   "finale": [
    "{A} scava un buco sotto il forziere: tutto il tesoro scivola giù nel tunnel. Il drago resta di sale.",
    "Col piccone {A} apre un lucernario nel tetto della tana: il drago prende il sole e molla il tesoro."
   ]
  },
  "Corda da Bucato": {
   "tag": "",
   "briganti": {
    "ok": [
     "Briganti in agguato! La corda da bucato di {A} si tende: ora il capo dei briganti pende come un calzino.",
     "I briganti vedono la corda di {A} e portano i panni sporchi. Stendono tutti insieme, e diventano amici."
    ],
    "perde": [
     "I briganti prendono la corda di {A} per saltare a turno. Saltano ancora: c'è posto per scivolare di lato."
    ],
    "ferito": [
     "La corda di {A} lega i briganti ma anche un dito, che ora è gonfio come una salsiccia."
    ],
    "male": [
     "Davanti ai briganti la corda di {A} fa un nodo enorme. A sera non è sciolto: la gita finisce qui."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e vede la corda di {A}. Pensa ai panni del bucato, ricorda i suoi e torna a ritirarli.",
     "{A} fa girare la corda da bucato: il drago ci salta dentro, si diverte e saluta ridacchiando."
    ],
    "perde": [
     "Il drago si porta la corda di {A} per stendere le proprie tovaglie. La strada resta vuota."
    ],
    "ferito": [
     "La corda di {A} brucia al soffio del drago: mani scottate dalla presa."
    ],
    "male": [
     "La corda di {A} si attorciglia al drago, che trascina tutti fino al campanile del villaggio."
    ]
   },
   "finale": [
    "La corda di {A} fa un fiocco alla coda del drago. Per scioglierlo lui promette tutto il tesoro.",
    "{A} stende la corda all'ingresso della tana. Il drago inciampa, ride di sé e si arrende volentieri."
   ]
  },
  "Sacco di Farina": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} rovescia la farina sui briganti: si vedono bianchi, gridano «i fantasmi!» e scappano dai compagni.",
     "I briganti hanno fame: {A} scambia il sacco di farina con il passaggio. Impastano già le tagliatelle."
    ],
    "perde": [
     "{A} lancia il sacco intero sui briganti: loro lo tengono e fanno il pane per un mese."
    ],
    "ferito": [
     "La farina lanciata sui briganti torna indietro: scappano, ma {A} tossisce bianco."
    ],
    "male": [
     "{A} si perde nella propria nuvola di farina e cammina fino al panettiere del villaggio. Basta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago inspira per fare fuoco: {A} apre il sacco, lui starnuta farina e vola a lavarsi la faccia.",
     "Con la farina {A} scrive per terra «C'è una torta laggiù». Il drago legge, ci crede e parte."
    ],
    "perde": [
     "Il drago soffia sul sacco di {A} e lo cuoce in una pagnotta gigante: se la porta via."
    ],
    "ferito": [
     "Il drago accende la farina di {A} con uno scoppietto: si va avanti con la faccia color biscotto."
    ],
    "male": [
     "Il drago soffia sul sacco di farina: in quel nebbione {A} sbaglia strada e sbuca a casa. ¦ Resta lì."
    ]
   },
   "finale": [
    "{A} svuota il sacco sulle tracce del drago: lui si vede le impronte, crede a un intruso e fugge.",
    "{A} impasta col drago una torta gigante: lui si fissa tanto sul forno che lascia il tesoro aperto."
   ]
  },
  "Armatura di Due Taglie in Più": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vedono arrivare un'armatura vuota che parla. È {A}, ma loro non lo sanno. Scappano.",
     "«La borsa!» {A} sparisce in fondo all'armatura enorme. La borsa non si trova e i briganti si arrendono."
    ],
    "perde": [
     "Il brigante più grosso prova l'armatura di {A}: gli sta a pennello. Se la tiene e saluta."
    ],
    "ferito": [
     "{A} nell'armatura larga risuona come una pentola e i briganti scappano. Resta un gran mal di testa."
    ],
    "male": [
     "I briganti spingono l'armatura di {A}, che rotola come una botte fino a casa. Il drago può aspettare."
    ]
   },
   "drago": {
    "ok": [
     "Il drago soffia, ma dentro l'armatura larga {A} si sposta in fondo, al fresco. Lui si annoia.",
     "Il drago bussa sull'armatura di {A} e sente rimbombare: crede che non ci sia nessuno e tira dritto."
    ],
    "perde": [
     "Il drago prende l'armatura di {A} come cuccia di lusso e se la porta in tana."
    ],
    "ferito": [
     "La fiammata scalda l'armatura di {A}: si esce con la pelle rosa come un prosciutto."
    ],
    "male": [
     "Il drago fa crollare a pezzi l'armatura di {A}. Senza, niente eroismi: stasera si dorme bene."
    ]
   },
   "finale": [
    "{A} nell'armatura gigante pare un mostro di metallo. Il drago si spaventa e offre il tesoro per pace.",
    "{A} lascia l'armatura in piedi a fare la guardia. Il drago ci chiacchiera e intanto l'oro sparisce."
   ]
  },
  "Asta della Bandiera": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} sventola la bandiera del villaggio: i briganti credono che ci sia un esercito dietro e scappano.",
     "Il fiume è dalla parte dei briganti: {A} lo salta con l'asta della bandiera, sopra le loro teste."
    ],
    "perde": [
     "I briganti si prendono l'asta di {A} per la loro bandiera: era da tanto che volevano una squadra."
    ],
    "ferito": [
     "La bandiera di {A} si arrotola sul viso: i briganti scappano dal ridere, resta il naso stampato."
    ],
    "male": [
     "{A} sventola la bandiera bianca per sbaglio: i briganti, molto corretti, fanno da scorta al ritorno."
    ]
   },
   "drago": {
    "ok": [
     "Il drago vede la bandiera di {A}, crede che sia una parata, si mette in fila e marcia via.",
     "{A} sventola la bandiera rossa come ai tori: il drago carica, sbaglia e vola dritto in cielo."
    ],
    "perde": [
     "La bandiera di {A} piace al drago: se la lega al collo come mantello e vola via."
    ],
    "ferito": [
     "Il drago accende la bandiera e l'asta rimbalza in testa a {A}: un bel bernoccolo."
    ],
    "male": [
     "Il drago pianta l'asta nel campanile del villaggio con tutto {A} in cima. Fine dei giochi."
    ]
   },
   "finale": [
    "{A} pianta la bandiera sul mucchio d'oro: per la legge dei draghi è territorio conquistato. Il drago cede.",
    "Con l'asta della bandiera {A} fa il salto oltre il drago, atterra sul forziere e se lo porta via."
   ]
  },
  "Lanterna": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti aspettano al buio. {A} alza la lanterna e li coglie in pigiama: scappano per la vergogna.",
     "Con la lanterna {A} proietta sul muro un'ombra da orco. I briganti si scusano con l'ombra e vanno."
    ],
    "perde": [
     "I briganti hanno paura del buio e si tengono la lanterna di {A}. In cambio, fanno strada con l'inchino."
    ],
    "ferito": [
     "{A} punta la lanterna sui briganti e scappano: la luce abbaglia però anche chi la regge."
    ],
    "male": [
     "La lanterna di {A} si spegne fra i briganti. Al buio si sbaglia strada e si bussa a casa propria."
    ]
   },
   "drago": {
    "ok": [
     "Dall'alto arriva il drago. {A} gli mette la lanterna sotto il muso e lui si vede doppio e va a sbattere.",
     "Il drago sta per soffiare, ma {A} fa ombre cinesi con la lanterna: lui applaude e vola via."
    ],
    "perde": [
     "Il drago scambia la lanterna di {A} per una lucciola e se la porta nella tana."
    ],
    "ferito": [
     "La fiammata fa lampeggiare la lanterna di {A}: macchie verdi dappertutto."
    ],
    "male": [
     "Il drago soffia e la lanterna di {A} si spegne. Senza luce, ogni passo è di troppo: si rinuncia."
    ]
   },
   "finale": [
    "{A} alza la lanterna nella tana: il drago vede il disordine, si vergogna e butta fuori il tesoro.",
    "La lanterna di {A} fa un drago enorme sul muro. Quello vero, offeso, se ne va e lascia l'oro."
   ]
  },
  "Palla da Bocce": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti stanno in fila sul ponte: {A} lancia la palla da bocce e li butta giù come birilli, nel fieno.",
     "I briganti giocano a bocce ogni sera: {A} li sfida col boccino e vince il passaggio. ¦ Lo sport unisce."
    ],
    "perde": [
     "La palla di {A} rotola tra i piedi dei briganti, giù per la valle, e non la si trova più."
    ],
    "ferito": [
     "La palla lanciata ai briganti torna giù dalla salita sull'alluce di {A}: loro ridono e fanno largo."
    ],
    "male": [
     "I briganti fanno un torneo di bocce con la palla di {A} fino all'alba: poi si torna a casa a dormire."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} fa rotolare la palla: lui la insegue come un gatto fino in fondo alla valle.",
     "La palla di {A} rimbalza su tre rocce e stacca una pigna sul naso del drago, che vola via."
    ],
    "perde": [
     "Il drago prende la palla di {A}: ci farà un boccino d'oro gigante nella tana."
    ],
    "ferito": [
     "Il drago rilancia la palla da bocce a {A}: bernoccolo tondo in fronte."
    ],
    "male": [
     "Il drago usa {A} come boccino: un lancio solo di palla, dritto a casa. Basta imprese per oggi."
    ]
   },
   "finale": [
    "Partita a bocce col drago, in palio il tesoro: {A} si avvicina al boccino di un dito. Il drago paga.",
    "La palla di {A} fa rotolare il mucchio d'oro come una valanga, giù per la tana, fino alla porta."
   ]
  },
  "Mestolo di Ferro": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti cucinano male. Col mestolo di ferro {A} salva la cena e loro lasciano passare.",
     "«La borsa!» {A} batte il mestolo sul paiolo dei briganti. Fanno silenzio e si siedono, come a scuola."
    ],
    "perde": [
     "Il cuoco brigante dice che il mestolo di {A} è il più bello del mondo. Se lo tiene e bacia il manico."
    ],
    "ferito": [
     "{A} agita il mestolo tra i briganti, che fuggono: il brodo però finisce tutto nelle scarpe."
    ],
    "male": [
     "I briganti mettono {A} e il mestolo in cucina. Alla prima cena si scappa di corsa, dritto a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago sbuca dalle nubi. {A} gli allunga un mestolo di minestra: lui assaggia, sputa e fa l'offeso.",
     "Il drago soffia e il mestolo di {A} raccoglie la fiamma e accende un focherello. Lui, deluso, va."
    ],
    "perde": [
     "Il drago lecca il mestolo di {A}, sa di arrosto, e se lo porta via per tenerselo."
    ],
    "ferito": [
     "Il drago arroventa il mestolo di {A}: si va avanti con la mano rossa e una smorfia."
    ],
    "male": [
     "Il mestolo di {A} finisce nella pancia del drago come una caramella. Addio spedizione."
    ]
   },
   "finale": [
    "Il drago mangia sempre freddo. {A} gli serve un piatto col mestolo: lui paga il pranzo col forziere.",
    "{A} suona il mestolo sul tegame del drago: ora di cena! Lui corre a tavola e lascia il tesoro incustodito."
   ]
  },
  "Ferro di Cavallo": {
   "tag": "",
   "briganti": {
    "ok": [
     "«O la borsa!» {A} mostra il ferro di cavallo portafortuna e proprio allora un nido cade sul capo brigante.",
     "I briganti lanciano ferri al palo: {A} li batte tre volte di fila col suo ferro e vince il passo."
    ],
    "perde": [
     "I briganti superstiziosi si prendono il ferro fortunato di {A} da appendere al covo."
    ],
    "ferito": [
     "{A} tira il ferro ai briganti, che scappano, ma quello centra un ramo e torna in testa."
    ],
    "male": [
     "La fortuna del ferro passa ai briganti: trovano la borsa di {A}. Al verde si torna a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} ha fortuna: un temporale improvviso gli bagna il muso e lui torna indietro.",
     "{A} infila il ferro al collo del drago: lui si crede fortunato e vola a comprare la lotteria."
    ],
    "perde": [
     "Il drago prende il ferro fortunato di {A}: da oggi la sua tana ha il portafortuna."
    ],
    "ferito": [
     "Il drago arroventa il ferro di cavallo: {A} lo passa da una mano all'altra urlando."
    ],
    "male": [
     "Il ferro porta fortuna al drago: trova la mappa di {A} e la brucia. Buonanotte caccia."
    ]
   },
   "finale": [
    "{A} lancia il ferro di cavallo: rimbalza, apre il forziere e tappa la bocca al drago. ¦ Che fortuna.",
    "{A} regala al drago il ferro per la porta. Il drago, mai ricevuto un regalo, gli dà in cambio il tesoro."
   ]
  },
  "Bastone da Pastore": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sono un gregge disordinato. {A} li raduna col bastone da pastore e li porta nel recinto.",
     "«La borsa!» {A} aggancia la caviglia del capo col bastone: lui inciampa e la banda capisce l'antifona."
    ],
    "perde": [
     "Il brigante col cuore da pastore prende il bastone di {A} e va a cercare pecore. Tutti dietro."
    ],
    "ferito": [
     "{A} mulina il bastone e i briganti scappano, ma l'uncino resta impigliato nel proprio orecchio."
    ],
    "male": [
     "Il gregge dei briganti segue il bastone di {A} fino al villaggio. Arrivati, si disfa lo zaino."
    ]
   },
   "drago": {
    "ok": [
     "Il drago si posa, {A} lo aggancia col bastone e lo accompagna fuori strada come una pecora smarrita.",
     "{A} fischia e batte il bastone: il drago, che da piccolo stava in un gregge, si mette in fila e va."
    ],
    "perde": [
     "Il drago si prende il bastone di {A} per appoggiarsi nelle passeggiate. Buona passeggiata a lui."
    ],
    "ferito": [
     "La fiammata cuoce l'uncino del bastone di {A}, che ci inciampa sopra: caviglia gonfia."
    ],
    "male": [
     "Il drago scambia {A} per un pastore e chiede di pascolare le sue pecore. La risposta è una corsa all'indietro."
    ]
   },
   "finale": [
    "Col bastone da pastore {A} conta le monete come pecore. Il drago si addormenta al ventesimo.",
    "{A} guida il drago col bastone fino al villaggio: farà il cane del gregge, e il tesoro cambia padrone."
   ]
  },
  "Trappola per Orsi Arrugginita": {
   "tag": "r",
   "briganti": {
    "ok": [
     "{A} mette per terra la trappola: SNAC! Si richiude sul niente e i briganti scappano per lo spavento.",
     "La trappola di {A} cigola così forte che i briganti scambiano il rumore per la suocera del capo: via!"
    ],
    "perde": [
     "La trappola arrugginita di {A} si chiude sul carretto dei briganti, che se la porta via."
    ],
    "ferito": [
     "{A} mostra la trappola ai briganti, che scappano allo scatto: ma il dito si gonfia come un fico."
    ],
    "male": [
     "La trappola morde il mantello di {A} davanti ai briganti e non molla: tanto vale tornare a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e la trappola di {A} fa SNAC! Lui salta dallo spavento e scappa sulle nuvole.",
     "La trappola di {A} cigola e al drago vengono i brividi ai denti: via, con le zampe sulle orecchie."
    ],
    "perde": [
     "Il drago usa la trappola di {A} come schiaccianoci e se la porta nella tana."
    ],
    "ferito": [
     "{A} salta indietro dal drago e finisce col tacco nella trappola: stivale rotto e caviglia gonfia."
    ],
    "male": [
     "La trappola si chiude sulla giacca di {A} e il drago spedisce il pacco alla posta del paese."
    ]
   },
   "finale": [
    "La trappola di {A} si chiude sulla coda del drago, che compra la libertà con tutto il forziere.",
    "{A} fa cigolare la trappola arrugginita finché il drago non regge più: dà il tesoro per il silenzio."
   ]
  },
  "Peperoncino in Polvere": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vogliono pranzo e borsa. Il peperoncino di {A} finisce nella loro pentola: corrono al fiume.",
     "«La borsa!» {A} soffia un pizzico di peperoncino nell'aria: i briganti piangono per un'ora."
    ],
    "perde": [
     "Il capo brigante adora il piccante: si prende tutto il sacchetto di {A} e se lo mangia a cucchiaiate."
    ],
    "ferito": [
     "{A} lancia il peperoncino controvento: i briganti scappano, ma gli occhi lacrimano per ore."
    ],
    "male": [
     "{A} assaggia il peperoncino per farsi coraggio e corre fino al pozzo di casa. A casa, e senza fretta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago passa in volo, {A} gli offre del peperoncino: lui adora il piccante, fa «wow» e va a cercarne.",
     "Il drago apre la bocca, {A} ci soffia il peperoncino: starnutisce tra le nuvole e non torna."
    ],
    "perde": [
     "Il drago si porta via il sacchetto di peperoncino di {A} per condire la cena di tutta la settimana."
    ],
    "ferito": [
     "La fiammata tosta il peperoncino di {A}: tutti tossiscono, e resta il singhiozzo piccante."
    ],
    "male": [
     "Il peperoncino fa starnutire il drago, che col botto spinge {A} fino al paese. Lì si sta bene: basta draghi."
    ]
   },
   "finale": [
    "Il drago assaggia il peperoncino di {A}, butta fuoco per mezz'ora e resta senza fiato. Tesoro libero.",
    "{A} regala al drago il peperoncino più forte del mondo. Per averne altro firma la resa e paga in oro."
   ]
  },
  "Specchio della Contessa": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} porge lo specchio della contessa ai briganti: si pettinano a turno e dimenticano il rapinato.",
     "I briganti guardano nello specchio e si vedono nobili: fanno l'inchino a {A} e cedono il passo."
    ],
    "perde": [
     "Il capo dei briganti si innamora dello specchio di {A} e se lo porta via per la sposa."
    ],
    "ferito": [
     "{A} usa lo specchio per guardare i briganti alle spalle e inciampa: loro ridono, ginocchio sbucciato."
    ],
    "male": [
     "I briganti vedono nello specchio di {A} la borsa piena e la prendono. Al verde si torna a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} gli porge lo specchio: vede le occhiaie e va a fare un sonnellino di bellezza.",
     "«Che pelle splendida!» dice {A} porgendo lo specchio al drago. Lui arrossisce e vola via a farsi i ricci."
    ],
    "perde": [
     "Il drago vuole lo specchio per la toeletta e si porta via quello di {A}."
    ],
    "ferito": [
     "Il drago soffia sul suo riflesso: lo specchio si arroventa e {A} si scotta le dita."
    ],
    "male": [
     "Il drago si vede vecchio nello specchio di {A} e si offende a morsi d'aria: via di corsa, e a casa."
    ]
   },
   "finale": [
    "{A} mostra al drago quanto starebbe bene senza tutto quell'oro. Lui si convince e lo regala.",
    "Lo specchio di {A} convince il drago che gli serve una vacanza: parte e lascia le chiavi."
   ]
  },
  "Vanga": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} finge di seppellire la borsa con la vanga: i briganti scavano tutto il giorno nel posto sbagliato.",
     "Il sentiero è pieno di fango e briganti: {A} scava un canale e la piena se li porta via tutti."
    ],
    "perde": [
     "I briganti si fissano col tesoro sepolto e scavano a caso con la vanga di {A}, che ne approfitta."
    ],
    "ferito": [
     "{A} pianta la vanga davanti ai briganti con troppo slancio: scappano, ma c'era sotto il suo alluce."
    ],
    "male": [
     "I briganti chiedono a {A} di vangare il loro orto. Alla decima aiuola molla tutto e va a riposare a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} gli disegna con la vanga un letto di terra morbida: si sdraia e ci russa.",
     "Fiammata in arrivo: {A} lancia una palata di terra umida e il fuoco si spegne con un ciuf."
    ],
    "perde": [
     "Il drago usa la vanga di {A} per rimestare la brace e se la porta nel camino. Si continua senza."
    ],
    "ferito": [
     "La fiamma scalda il manico della vanga: a {A} restano calli freschi e brucianti sui palmi."
    ],
    "male": [
     "Il drago seppellisce la vanga di {A} per scherzo. Senza attrezzo la voglia passa: si rincasa."
    ]
   },
   "finale": [
    "{A} scava con la vanga un fossato attorno al drago che dorme: al risveglio non passa, e paga.",
    "Il drago non sa dove tenere l'oro al sicuro: {A} glielo seppellisce con la vanga nel proprio orto."
   ]
  },
  "Girarrosto": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} mette il pollo sul girarrosto: i briganti, ipnotizzati, si siedono e dimenticano la rapina.",
     "«La borsa!» {A} fa girare veloce il girarrosto: i briganti, a guardarlo, prendono il mal di mare."
    ],
    "perde": [
     "I briganti volevano giusto un girarrosto per la domenica: si tengono quello di {A}. Si passa fra i profumi."
    ],
    "ferito": [
     "La manovella del girarrosto scappa tra i briganti e centra il gomito di {A}: che scossa!"
    ],
    "male": [
     "I briganti vogliono un banchetto intero: {A} gira lo spiedo fino a notte, poi va a dormire in paese."
    ]
   },
   "drago": {
    "ok": [
     "Il drago soffia: il girarrosto di {A} cuoce la cena in un attimo e lui si siede a mangiare.",
     "{A} fa girare il girarrosto con la zucca: il drago resta a guardare fino ad addormentarsi."
    ],
    "perde": [
     "Il drago si porta via il girarrosto di {A}: è stufo della carne cruda. Si continua senza."
    ],
    "ferito": [
     "La fiammata scalda la manovella: a {A} resta una mano che fuma come un forno."
    ],
    "male": [
     "Il drago ordina a {A} di girare la sua cena finché è cotta: ci vorrà un mese. Si getta la spugna."
    ]
   },
   "finale": [
    "{A} cucina sul girarrosto il miglior arrosto del mondo: il drago scambia un piatto con tutto l'oro.",
    "{A} fa girare un pollo dorato sotto il naso del drago: lui lo segue fuori e il forziere è libero."
   ]
  },
  "Chiave Inglese del Carpentiere": {
   "tag": "",
   "briganti": {
    "ok": [
     "Il carretto dei briganti blocca la via: {A} svita le ruote con la chiave inglese. Passo libero.",
     "I briganti hanno un cancello che cigola da mesi: {A} stringe il bullone e loro ringraziano con la strada."
    ],
    "perde": [
     "Il capo brigante ha il rubinetto che perde: si prende la chiave di {A} e corre al covo con tutti."
    ],
    "ferito": [
     "{A} stringe il bullone del ponte dei briganti e anche la punta del proprio dito: ora è blu."
    ],
    "male": [
     "La chiave di {A} non stringe neppure un bullone: i briganti ridono fino a sera e l'impresa sfuma."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cigola come un portone: {A} gli stringe un bullone sulla coda e lui vola liscio liscio.",
     "{A} alza la chiave inglese e il drago crede che sia un idraulico: scappa prima di pagare il conto."
    ],
    "perde": [
     "Il drago prende la chiave di {A} per la tubatura della sua vasca di lava. Saluti, e si prosegue."
    ],
    "ferito": [
     "La fiammata arroventa la chiave di {A}: l'impronta del manico resta stampata sulla mano."
    ],
    "male": [
     "Il drago prende la chiave di {A} e svita tutto il ponte: di là non si passa, si torna a casa."
    ]
   },
   "finale": [
    "{A} smonta la serratura del forziere con la chiave inglese, sotto il naso del drago. Lui non ci crede.",
    "Il drago si chiude in gabbia per fare un pisolino: {A} stringe tutti i bulloni e tratta sul tesoro."
   ]
  },
  "Rete da Pescatore": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} lancia la rete sul bosco e pesca tutte le mele: i briganti fanno merenda e salutano.",
     "I briganti si tuffano dal ramo per la rapina: {A} li raccoglie nella rete come sardine."
    ],
    "perde": [
     "I briganti si prendono la rete di {A} e corrono al lago a imparare a pescare. Il sentiero è sgombro."
    ],
    "ferito": [
     "La rete di {A} parte sui briganti, torna indietro e i piombini fanno spuntare un bernoccolo."
    ],
    "male": [
     "La rete torna indietro e avvolge {A}: i briganti spediscono il pacco al villaggio, e lì si resta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} finge di pescarlo dal cielo e lui, permaloso come un tonno, se ne va.",
     "La rete di {A} raccoglie le bolle di fumo del drago: lui si mette a contarle e si distrae."
    ],
    "perde": [
     "Il drago si porta via la rete di {A} per pescare nel suo laghetto privato. Si tira dritto."
    ],
    "ferito": [
     "La fiammata brucia un angolo di rete: a {A} restano le dita scottate che sanno di frittura."
    ],
    "male": [
     "Il drago ha voglia di frittura: {A} va al villaggio a comprare le sardine e non torna più indietro."
    ]
   },
   "finale": [
    "{A} lancia la rete sul mucchio d'oro e tira a riva tutto il tesoro: il drago resta a zampe vuote.",
    "{A} cala la rete sul drago che dorme: avvolto come un tonno, paga la libertà con ogni moneta."
   ]
  },
  "Ago da Materassaio": {
   "tag": "",
   "briganti": {
    "ok": [
     "I calzoni del capo brigante si strappano: {A} li cuce con l'ago gigante, e in cambio ottiene un passaggio.",
     "«La borsa!» Con l'ago da materassaio {A} cuce le maniche dei briganti fra loro: si tirano e cadono."
    ],
    "perde": [
     "Un brigante col materasso bucato si prende l'ago di {A} e corre a rattoppare. La via è sgombra."
    ],
    "ferito": [
     "{A} agita l'ago contro i briganti, che scappano: nello slancio si punge tre dita in fila."
    ],
    "male": [
     "I briganti consegnano a {A} venti materassi da cucire: al terzo ci dorme sopra e la caccia finisce."
    ]
   },
   "drago": {
    "ok": [
     "Il drago ha un buco nell'ala: {A} lo rammenda con l'ago da materassaio e lui vola lontanissimo a collaudarlo.",
     "Il drago scende e {A} brandisce l'ago: lui teme le punture e sparisce dietro la montagna."
    ],
    "perde": [
     "Il drago tiene l'ago di {A} per ricucire il cuscino di monete. Si riparte con solo il filo in tasca."
    ],
    "ferito": [
     "La fiammata brucia il filo sull'ago e a {A} rimangono i polpastrelli rosso fiamma."
    ],
    "male": [
     "Il drago si fa cucire il materasso: {A} lo prova, è così morbido che ci dorme e non riparte più."
    ]
   },
   "finale": [
    "{A} cuce le coperte del drago mentre dorme: al risveglio è legato come un salame e il tesoro cambia padrone.",
    "Il drago ha una pantofola scucita da mille anni: {A} la rammenda e lui, grato, svuota il forziere."
   ]
  },
  "Cesoie da Giardino": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti si nascondono dietro una siepe: {A} la pota con le cesoie e li scopre in pigiama.",
     "«La borsa!» Le cesoie di {A} fanno zac zac e il capo brigante trova finalmente la sua frangia."
    ],
    "perde": [
     "Un brigante si tiene le cesoie di {A} per la sua barba di tre anni: la banda si ferma a guardare. Si passa."
    ],
    "ferito": [
     "{A} fa tanto zac zac davanti ai briganti che il braccio si blocca in un crampo."
    ],
    "male": [
     "I briganti vogliono potato tutto il bosco: {A} taglia fino a sera e poi rinuncia al drago."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende col pelo lungo: {A} gli fa una tosatura al volo e lui se ne va leggero.",
     "Le cesoie di {A} fanno zac vicino alla coda: il drago crede di perderla e se la fila."
    ],
    "perde": [
     "Il drago si porta via le cesoie di {A} per le sue unghie, con un grazie solenne. Si continua."
    ],
    "ferito": [
     "La fiammata scalda le cesoie di {A}, che pizzicano un dito: ora è gonfio come un fagiolo."
    ],
    "male": [
     "Il drago ha venti siepi da potare: {A} si arrende alla fatica e torna al villaggio."
    ]
   },
   "finale": [
    "{A} taglia la siepe intorno alla tana e scopre il forziere: il drago, scoperto, resta a zampe alzate.",
    "{A} pota le unghie del drago con le cesoie: lui, finalmente comodo, paga con tutto il suo oro."
   ]
  },
  "Mortaio e Pestello": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti hanno fame: {A} pesta nel mortaio un pesto da leccarsi i baffi e loro fanno largo.",
     "«La borsa!» {A} fa TOC TOC col pestello: i briganti credono che la mamma cucini e corrono a casa."
    ],
    "perde": [
     "Il cuoco dei briganti si tiene mortaio e pestello di {A}: prima pestava coi sassi, e ora fa festa."
    ],
    "ferito": [
     "{A} pesta peperoncino davanti ai briganti, che scappano, e poi piange per due ore."
    ],
    "male": [
     "I briganti vogliono salsa verde a secchi: {A} pesta finché le braccia dicono basta, e si va a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} pesta menta nel mortaio e lui, col fiato fresco, va a farsi annusare.",
     "{A} pesta nel mortaio aglio a più non posso: il drago storce il naso e cambia rotta."
    ],
    "perde": [
     "Il drago adora il toc toc e si porta via il mortaio di {A} per fare musica a colazione."
    ],
    "ferito": [
     "La fiammata sbuffa sul pepe del mortaio: {A} tossisce e lacrima per tutto il pomeriggio."
    ],
    "male": [
     "Il drago ordina a {A} mille spezie pestate: un lavoro che non finisce più, e la caccia salta."
    ]
   },
   "finale": [
    "{A} pesta nel mortaio le erbe del sonno: il drago annusa, si appisola e il forziere cambia padrone.",
    "Il drago mastica solo sassi: {A} gli prepara il pesto vero e lui paga con l'oro, al settimo cielo."
   ]
  },
  "Trombone": {
   "tag": "r",
   "briganti": {
    "ok": [
     "{A} suona il trombone: i briganti non hanno mai ballato tanto e lasciano passare a passo di danza.",
     "«La borsa!» Il trombone di {A} risponde con un POOOT enorme: i briganti ridono e cadono."
    ],
    "perde": [
     "Il capo brigante sognava la banda: scappa col trombone di {A}. Gli altri gli vanno dietro battendo le mani."
    ],
    "ferito": [
     "{A} soffia il trombone sui briganti con troppo entusiasmo: la guancia resta a palloncino."
    ],
    "male": [
     "Il trombone di {A} sveglia il cane dei briganti: la corsa a perdifiato finisce nel letto di casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala: {A} soffia nel trombone, lui chiede il bis e poi vola a insegnarlo agli amici.",
     "La nota grave del trombone di {A} fa vibrare il drago come una gelatina: se ne va traballando."
    ],
    "perde": [
     "Il drago vuole suonare in bagno: si porta via il trombone di {A}. Si prosegue a orecchie felici."
    ],
    "ferito": [
     "La fiammata risale tutto il trombone: a {A} restano le labbra bruciacchiate."
    ],
    "male": [
     "Il drago stona più forte del trombone: {A} si tappa le orecchie e fila a casa senza voltarsi."
    ]
   },
   "finale": [
    "{A} suona il trombone nella tana: l'eco è così forte che il drago offre il tesoro per il silenzio.",
    "Il drago vuole entrare nella banda di {A}: la quota di iscrizione è il suo tesoro. La paga tutta."
   ]
  },
  "Schiaccianoci": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti hanno un sacco di noci e denti rotti: {A} le apre tutte e si guadagna la strada.",
     "Il capo brigante vuole il pedaggio: {A} fa crac con lo schiaccianoci vicino al suo orecchio. Scappa."
    ],
    "perde": [
     "I briganti hanno un sacco di frutta secca: si tengono lo schiaccianoci di {A}, che si rifà coi sassi."
    ],
    "ferito": [
     "{A} chiude lo schiaccianoci con slancio contro i briganti e ci lascia il pollice in mezzo."
    ],
    "male": [
     "I briganti portano cento sacchi di noci: {A} schiaccia fino a notte, poi saluta tutti e se ne torna a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende con una noce incastrata tra i denti: crac, {A} la rompe e lui vola via sollevato.",
     "Lo schiaccianoci di {A} fa crac: il drago crede di essersi rotto un dente e scappa dal dentista."
    ],
    "perde": [
     "Il drago ha noci di cocco giganti da aprire: si porta via lo schiaccianoci e {A} tira avanti senza."
    ],
    "ferito": [
     "La fiammata arroventa lo schiaccianoci: {A} lo passa da una mano all'altra urlando ahi."
    ],
    "male": [
     "Il drago regala a {A} un sacco di noci da sgranocchiare sul divano. Offerta accettata: si rientra."
    ]
   },
   "finale": [
    "{A} rompe con lo schiaccianoci la noce dove il drago nascondeva la chiave: il forziere si apre.",
    "Il drago adora le noci ma non sa aprirle: {A} le schiaccia una a una, lui paga in monete d'oro."
   ]
  },
  "Bolas del Mandriano": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} lancia le bolas: si avvolgono alle gambe del capo, che si siede di colpo e si arrende.",
     "Le bolas di {A} fischiano sopra le teste: i briganti si buttano a terra e restano giù. Via libera."
    ],
    "perde": [
     "Le bolas di {A} si attorcigliano su un ramo altissimo. I briganti le guardano rapiti: si sfila via."
    ],
    "ferito": [
     "{A} fa roteare le bolas tra i briganti e una pallina torna dritta sul suo ginocchio."
    ],
    "male": [
     "Le bolas legano le caviglie di {A}: i briganti fanno rotolare il pacco fino a casa. Fine."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: le bolas di {A} gli legano le corna come un fiocco e lui va a toglierselo.",
     "Le bolas di {A} girano fischiando: il drago crede a un nido di vespe e sfreccia via."
    ],
    "perde": [
     "Il drago si appende le bolas di {A} al collo e vola via a vantarsi. La via resta sgombra."
    ],
    "ferito": [
     "Il drago rimanda le bolas con la coda: a {A} resta una pallina di livido sul braccio."
    ],
    "male": [
     "Le bolas si agganciano alla zampa del drago e trascinano {A} fino al recinto del villaggio."
    ]
   },
   "finale": [
    "Le bolas di {A} legano le zampe del drago mentre si alza: casca sul sedere e consegna l'oro.",
    "{A} usa le bolas come yo-yo gigante: il drago, incantato, le vuole e paga con tutto il tesoro."
   ]
  },
  "Pallone di Cuoio": {
   "tag": "",
   "briganti": {
    "ok": [
     "«La borsa!» {A} lancia il pallone: i briganti dimenticano la rapina e fanno una partita.",
     "Il pallone di {A} rimbalza tra i piedi dei briganti: cadono a domino, ridendo, e il passaggio è libero."
    ],
    "perde": [
     "Il portiere dei briganti para il pallone di {A} e non lo molla più: scappa via esultando, banda compresa."
    ],
    "ferito": [
     "{A} tira il pallone contro un albero davanti ai briganti: rimbalza in pieno naso."
    ],
    "male": [
     "I briganti vincono sette a zero e in palio c'era la caccia: {A} paga il pegno e torna a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} gli passa il pallone di testa: lui palleggia fino alla valle, felice.",
     "Il drago prova a soffiare: {A} calcia il pallone tra le fauci e lui ci gioca come un bambino."
    ],
    "perde": [
     "Il drago buca il pallone di {A} con un artiglio, si scusa e se lo porta via a ripararlo."
    ],
    "ferito": [
     "Il drago rimanda il pallone con la coda: {A} si prende un bernoccolo di cuoio."
    ],
    "male": [
     "Il drago calcia il pallone fino al villaggio e {A} gli corre dietro. Una volta lì, ci resta."
    ]
   },
   "finale": [
    "{A} sfida il drago ai rigori: lui prende il palo all'ultimo tiro e paga col tesoro.",
    "Il drago non ha mai visto un pallone: per tenerlo offre a {A} tutto il tesoro. Cambio fatto."
   ]
  },
  "Stivale Ferrato": {
   "tag": "",
   "briganti": {
    "ok": [
     "Un formicaio blocca il capo brigante: {A} gli presta lo stivale ferrato per passarci e si fa amico.",
     "{A} batte lo stivale ferrato su un sasso: scintille! I briganti corrono via gridando al fuoco."
    ],
    "perde": [
     "Un brigante a piedi nudi si infila lo stivale di {A}: gliene mancava giusto uno. Si va in calzini."
    ],
    "ferito": [
     "{A} vuole pestare i piedi ai briganti e sbaglia mira: l'alluce pulsa come un tamburo."
    ],
    "male": [
     "I briganti cuociono il sugo dentro lo stivale: {A}, con un piede scalzo, rinuncia e rincasa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} batte lo stivale e le scintille fanno sembrare il terreno rovente. Va via.",
     "{A} fa la marcia con lo stivale ferrato: il drago crede a un esercito di uno solo e si spaventa."
    ],
    "perde": [
     "Il drago infila lo stivale di {A} sul dito piccolo e zoppica via beato. Avanti con un piede scalzo."
    ],
    "ferito": [
     "La fiammata scalda i chiodi dello stivale: {A} continua saltellando su un piede solo."
    ],
    "male": [
     "Il drago si tiene lo stivale di {A}: con un piede scalzo, l'unica strada sensata è quella di casa."
    ]
   },
   "finale": [
    "{A} pesta con lo stivale sulla coda del drago che dorme: salta in aria e lascia il forziere.",
    "{A} lancia lo stivale sul gong della tana: DONG! Il drago scappa dal rumore senza il tesoro."
   ]
  },
  "Zappa": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sbarrano la via: {A} zappa un fossato tra sé e loro e li saluta dall'altra parte.",
     "«O la borsa!» {A} zappa due patate giganti e propone il baratto: i briganti dicono subito sì."
    ],
    "perde": [
     "Un brigante con la passione dell'orto prende la zappa di {A} e molla la banda. Gli altri lo seguono."
    ],
    "ferito": [
     "Minacciando i briganti {A} si dà la zappa sui piedi, proprio come nel proverbio."
    ],
    "male": [
     "I briganti fanno seminare a {A} un campo intero: al primo raccolto, la caccia è un ricordo."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende nel campo: {A} zappa senza alzare la testa e lui, che i contadini lo annoiano, va via.",
     "La fiammata cerca erba secca: {A} l'ha già rivoltata con la zappa e il drago si ritrova senza fiamme."
    ],
    "perde": [
     "Il drago si prende la zappa di {A} per coltivare peperoncini. Il manico rimasto fa da bastone."
    ],
    "ferito": [
     "La zappa di {A} devia il fuoco ma salta in alto: un bel bernoccolo al centro della fronte."
    ],
    "male": [
     "Il drago prende la zappa di {A} e scava un burrone in mezzo al sentiero: si torna a casa."
    ]
   },
   "finale": [
    "{A} zappa sotto il letto del drago e trova un forziere segreto: lui si vergogna e non protesta.",
    "Con la zappa {A} devia il ruscello nella tana: il drago, che odia i piedi bagnati, esce e cede l'oro."
   ]
  },
  "Vassoio d'Argento": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti lanciano sassi: {A} li para col vassoio d'argento, TIN TIN, e loro finiscono le pietre.",
     "{A} porge ai briganti il vassoio coi pasticcini: educati, si siedono e dimenticano la borsa."
    ],
    "perde": [
     "Il capo brigante si tiene il vassoio di {A} per servire la banda con classe. Gli altri fanno un inchino."
    ],
    "ferito": [
     "{A} para il bastone dei briganti col vassoio: il colpo vibra fino al gomito."
    ],
    "male": [
     "I briganti assumono {A} come cameriere: dopo cento portate, di draghi non si parla più."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala: il vassoio di {A} manda un lampo di sole proprio negli occhi e lui si ritira.",
     "Il drago sta per soffiare: {A} scivola sul vassoio giù per il pendio e la fiammata resta indietro."
    ],
    "perde": [
     "Il drago vuole la colazione a letto e si porta via il vassoio di {A}. Si riparte a mani libere."
    ],
    "ferito": [
     "Il drago scalda il vassoio come una pentola: {A} lo molla e si soffia sulle mani."
    ],
    "male": [
     "Il drago si fa servire il tè da {A} e non smette più di ordinare: la caccia finisce tra le tazzine."
    ]
   },
   "finale": [
    "{A} mette sul vassoio un dolce gigante: il drago si avvicina col muso e il forziere resta libero.",
    "{A} scivola col vassoio giù per la tana portando il forziere: il drago non riesce a fermare la corsa."
   ]
  },
  "Tridente per il Fieno": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vogliono un letto morbido: {A} fa tre mucchi di fieno col tridente e loro si addormentano.",
     "«La borsa!» {A} fa volare paglia col tridente e i briganti spariscono in una nuvola gialla. Via."
    ],
    "perde": [
     "Il brigante stalliere riconosce il suo tridente e se lo riprende. {A} non discute e passa oltre."
    ],
    "ferito": [
     "{A} agita il tridente sui briganti e un mucchio di paglia finisce nel colletto: che prurito!"
    ],
    "male": [
     "I briganti pagano bene chi fa il pagliaio: {A} lo fa così bene che ci dorme dentro. Caccia finita."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} fa col tridente uno spaventapasseri a forma di drago: lui ha paura di se stesso.",
     "Il drago vuole un nido morbido: {A} gli ammucchia paglia col tridente e lui ci si acciambella."
    ],
    "perde": [
     "Il drago si gratta tra le squame col tridente di {A} e non lo rende più: si riparte senza."
    ],
    "ferito": [
     "Il fieno sul tridente prende fuoco al soffio del drago: {A} continua tossendo come un camino."
    ],
    "male": [
     "La fiammata incendia il fieno e {A} corre a mollo nello stagno del villaggio. Da lì non si muove."
    ]
   },
   "finale": [
    "{A} infilza col tridente il mucchio di fieno nella tana: sotto c'è l'oro e il drago alza le zampe.",
    "Il drago è allergico al fieno: {A} ne agita una forcata e lui starnutisce via corona e tesoro."
   ]
  },
  "Chiavi del Castello": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} mostra le chiavi del castello: il capo brigante crede di vedere il conte e fa strada.",
     "I briganti hanno perso la chiave del loro forziere: {A} le prova tutte e in cambio passa."
    ],
    "perde": [
     "I briganti credono che le chiavi di {A} aprano ogni porta: se le prendono e corrono a provarle."
    ],
    "ferito": [
     "{A} fa tintinnare il mazzo di chiavi contro i briganti e se lo lascia cadere sul piede."
    ],
    "male": [
     "I briganti rubano la mappa: senza strada, {A} torna al castello con le sue chiavi e ci resta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} scuote le chiavi, lui crede sia il portinaio e se ne va per non pagare l'affitto.",
     "Il drago ha perso la chiave di casa: {A} gliene presta una e lui corre a provarla."
    ],
    "perde": [
     "Il drago vuole sapere cosa aprono le chiavi di {A} e vola via a controllare. Il sentiero è tutto libero."
    ],
    "ferito": [
     "La fiammata arroventa le chiavi: a {A} resta il disegno di una chiave sul palmo."
    ],
    "male": [
     "Il drago cerca la chiave di una certa porta: {A} la va a cercare al villaggio e non torna più."
    ]
   },
   "finale": [
    "Il forziere ha la stessa serratura del castello: {A} lo apre al primo giro e il drago resta muto.",
    "{A} chiude la tana a chiave col drago dentro: per uscire, lui passa tutto l'oro dalla finestrella."
   ]
  },
  "Spada di Cartone": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vedono la spada di cartone di {A}, fatta coi pennarelli, e chiedono chi l'ha disegnata. Amici.",
     "«La borsa!» Il capo vede la spada di cartone di {A}, la giudica brutta e ne fa una migliore. Si passa."
    ],
    "perde": [
     "Un brigante bambino vuole la spada di cartone di {A}: la prende e la banda lo porta a giocare."
    ],
    "ferito": [
     "La spada di cartone di {A} si piega davanti ai briganti, che scappano dal ridere: restano i crampi."
    ],
    "male": [
     "Una goccia di pioggia e la spada di {A} diventa poltiglia. Davanti ai briganti si decide: meglio rinunciare."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala giù, {A} alza la spada di cartone: lui scoppia a ridere, si sbellica e non soffia più.",
     "{A} dipinge la spada di cartone di argento. Il drago ci casca, saluta rispettoso e vola via."
    ],
    "perde": [
     "Una fiammata e la spada di cartone di {A} è cenere. Il drago si sente cattivo e chiede scusa."
    ],
    "ferito": [
     "La spada di cartone di {A} prende fuoco: si spegne agitandola, ma il pollice resta bruciacchiato."
    ],
    "male": [
     "Il drago ride fino alle lacrime della spada di {A} e la voglia di lottare passa: basta draghi, c'è il divano."
    ]
   },
   "finale": [
    "{A} disegna sulla spada di cartone una faccia buffa. Il drago ride tanto che cade e si arrende.",
    "Il drago colleziona giocattoli: in cambio della spada di cartone di {A} paga tutto il suo oro."
   ]
  },
  "Cucchiaio di Legno": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti litigano su chi mescola: {A} col cucchiaio di legno assegna i turni e passa tra le proteste.",
     "{A} suona due cucchiai sulle ginocchia: i briganti ballano e la strada resta vuota. ¦ Che ritmo."
    ],
    "perde": [
     "Il brigante cuoco si prende il cucchiaio di legno di {A}: il suo si era spezzato."
    ],
    "ferito": [
     "{A} brandisce il cucchiaio contro i briganti e il manico scheggiato lascia una spina nel pollice."
    ],
    "male": [
     "I briganti vogliono altri assaggi dal cucchiaio di {A} fino a notte. La caccia si fredda."
    ]
   },
   "drago": {
    "ok": [
     "Il drago ha mal di gola: {A} gli allunga un cucchiaio di miele e lui, addolcito, se ne va.",
     "{A} picchietta il cucchiaio sul naso del drago come a un bambino goloso. Lui si vergogna e va a casa."
    ],
    "perde": [
     "Il drago si prende il cucchiaio di legno di {A} per assaggiare la sua lava."
    ],
    "ferito": [
     "La fiammata brucia la punta del cucchiaio e il fumo pizzica: {A} lacrima per un'ora."
    ],
    "male": [
     "Il drago spezza il cucchiaio di {A} con due dita. Senz'armi, meglio tornare al pranzo della nonna."
    ]
   },
   "finale": [
    "Il drago cucina da mille anni e non ha il mestolo. {A} gli presta il cucchiaio e lui paga con l'oro.",
    "{A} tamburella col cucchiaio sulle squame: il drago scopre di saper suonare e lascia il tesoro alla banda."
   ]
  },
  "Piumino per la Polvere": {
   "tag": "",
   "briganti": {
    "ok": [
     "Briganti! {A} fa il solletico al capo col piumino: ride finché cade per terra. Si passa.",
     "Il covo dei briganti è pieno di polvere: {A} passa il piumino e loro offrono il passaggio."
    ],
    "perde": [
     "Il brigante col naso delicato prende il piumino di {A} e si mette a pulire casa."
    ],
    "ferito": [
     "{A} scuote il piumino sui briganti: scappano starnutendo, e anche il proprio naso non si ferma più."
    ],
    "male": [
     "I briganti rubano il piumino, {A} insegue e si ritrova in salotto, a casa. Il divano vince la sfida."
    ]
   },
   "drago": {
    "ok": [
     "Il drago si tuffa dal cielo. {A} gli spolvera il naso col piumino: fa un eccì che lo spinge oltre i monti.",
     "Il drago soffia, ma {A} fa il solletico sotto la zampa col piumino. Ride e perde il fiato."
    ],
    "perde": [
     "La fiammata trasforma il piumino di {A} in un rametto nudo. Il drago è soddisfatto e va."
    ],
    "ferito": [
     "Il drago dà fuoco al piumino di {A}: agitandolo, restano piume bruciacchiate tra i capelli."
    ],
    "male": [
     "Il drago vede il piumino e offre a {A} dieci stanze da spolverare. Piuttosto si torna a casa."
    ]
   },
   "finale": [
    "{A} fa il solletico col piumino sotto le ali del drago. Lui ride, rotola e molla tutto il tesoro.",
    "La tana è piena di polvere. {A} la toglie col piumino e il drago, commosso dal lindore, regala l'oro."
   ]
  },
  "Scolapasta in Testa": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vedono {A} con lo scolapasta in testa: pensano al re degli spaghetti e si inginocchiano.",
     "Un brigante lancia un uovo: finisce nello scolapasta di {A}, che ne fa una frittata per tutti."
    ],
    "perde": [
     "I briganti vogliono lo scolapasta di {A} per la pasta di stasera e se lo portano via."
    ],
    "ferito": [
     "I briganti suonano col mestolo lo scolapasta in testa a {A} e se ne vanno: resta il rimbombo."
    ],
    "male": [
     "Lo scolapasta scende sugli occhi di {A}, che dai buchi vede solo briganti. Si fa marcia indietro."
    ]
   },
   "drago": {
    "ok": [
     "Il drago soffia e dallo scolapasta di {A} escono mille fischi. Lui, che odia i fischi, se ne va.",
     "Il drago vede brillare lo scolapasta di {A}, pensa a un grande eroe e vola a nascondersi."
    ],
    "perde": [
     "Il drago prende lo scolapasta di {A} per scolare i suoi maccheroni giganti."
    ],
    "ferito": [
     "Il drago soffia dai buchi dello scolapasta: ora {A} ha i capelli a pois bruciacchiati."
    ],
    "male": [
     "Il drago soffia nello scolapasta e {A} plana come un aquilone sul tetto di casa. Missione chiusa, pantofole."
    ]
   },
   "finale": [
    "{A} usa lo scolapasta come setaccio nel mucchio del drago: restano le gemme e il drago non capisce.",
    "Il drago vede {A} con lo scolapasta, ride così tanto che si sfiata e si arrende per le risate."
   ]
  },
  "Ombrello Rotto": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vedono l'ombrello rotto di {A}, con le stecche in fuori, e credono sia un mostro. Scappano.",
     "Piove sui briganti. {A} offre l'ombrello rotto al capo: lui, intenerito, fa da scorta nel bosco."
    ],
    "perde": [
     "Il capo brigante vuole l'ombrello di {A} come antenna. Lo porta in cima a un albero e non torna."
    ],
    "ferito": [
     "L'ombrello di {A} si apre di scatto in faccia a tutti: i briganti fuggono, il naso resta schiacciato."
    ],
    "male": [
     "Contro i briganti piove e l'ombrello di {A} fa acqua: meglio tornare a casa vicino al camino."
    ]
   },
   "drago": {
    "ok": [
     "Il drago arriva. {A} apre l'ombrello rotto e fa il pipistrello. Lui odia i pipistrelli e scappa.",
     "La fiammata si infila nei buchi dell'ombrello di {A} senza toccare niente. Il drago si arrende e va."
    ],
    "perde": [
     "Il drago prende l'ombrello di {A} come parasole per il pisolino e se lo porta via."
    ],
    "ferito": [
     "L'ombrello di {A} fa da scudo a metà contro il drago: si va avanti con un fianco strinato."
    ],
    "male": [
     "Il drago cuoce l'ombrello di {A} fino alle stecche. Senz'armi né voglia, si rientra fischiettando."
    ]
   },
   "finale": [
    "Il drago teme la pioggia. {A} apre l'ombrello rotto sotto la cascata e lo schizza: lui cede il tesoro.",
    "{A} infila le stecche dell'ombrello rotto nella serratura del forziere. Click! Il drago non sa come."
   ]
  },
  "Stuzzicadenti": {
   "tag": "",
   "briganti": {
    "ok": [
     "Il capo dei briganti ha uno spinacio tra i denti: {A} lo toglie con lo stuzzicadenti. Gratitudine eterna.",
     "I briganti si sfidano a lanciare stuzzicadenti nella bottiglia: {A} vince e il passo è libero."
    ],
    "perde": [
     "Un brigante chiede in prestito lo stuzzicadenti di {A} dopo pranzo, e non lo rende."
    ],
    "ferito": [
     "{A} punta lo stuzzicadenti sui briganti, che scappano ridendo, starnutisce e si punge il labbro."
    ],
    "male": [
     "I briganti ridono un'ora dello stuzzicadenti di {A} e, per pietà, chiamano un carretto per casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago ha un osso incastrato tra le zanne: {A} lo sfila con lo stuzzicadenti e lui ringrazia.",
     "Il drago vede lo stuzzicadenti di {A}, ricorda il dentista e scappa a bocca chiusa."
    ],
    "perde": [
     "Il drago si tiene lo stuzzicadenti di {A} in bocca per fare il duro, e se ne va."
    ],
    "ferito": [
     "Il drago accende lo stuzzicadenti come un cerino: {A} si scotta le dita."
    ],
    "male": [
     "Il drago scambia {A} per un'oliva, ci pensa e la rimette in dispensa: cioè al villaggio."
    ]
   },
   "finale": [
    "{A} infila lo stuzzicadenti nel lucchetto del forziere e clic. Il drago resta a fissare la stecchetta.",
    "{A} fa il solletico al drago con lo stuzzicadenti sotto l'unghia: ride fino a cedere tutto il tesoro."
   ]
  },
  "Ventaglio": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sudano sulla strada. {A} li sventaglia: si addormentano al fresco, uno sull'altro.",
     "«La borsa!» {A} apre il ventaglio con un gran schiocco. Il capo crede sia un segnale e fa dietrofront."
    ],
    "perde": [
     "La moglie del capo brigante vuole il ventaglio di {A}. Lui glielo porta di corsa, e la strada si libera."
    ],
    "ferito": [
     "{A} sventola il ventaglio in faccia ai briganti finché scappano: il polso cigola come una porta."
    ],
    "male": [
     "I briganti mettono {A} a sventagliarli col ventaglio. Di notte si sguscia via, fino a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago atterra per soffiare. {A} sventola il ventaglio e il fuoco torna indietro. Lui scappa.",
     "Il drago è accaldato. {A} gli fa vento: lui chiude gli occhi, sospira e si addormenta fresco."
    ],
    "perde": [
     "La fiammata fa volare il ventaglio di {A} lontanissimo, fra le nuvole. Il drago va a cercarlo."
    ],
    "ferito": [
     "Il ventaglio di {A} ravviva la fiammata del drago: si va avanti con una frangia abbrustolita."
    ],
    "male": [
     "Il drago vuole il ventaglio di {A} per tre mesi di vento non stop. Meglio il proprio divano."
    ]
   },
   "finale": [
    "{A} sventola il ventaglio sul drago che russa, lui dorme ancora più sodo. Il tesoro esce in punta di piedi.",
    "{A} rinfresca la pancia rovente del drago col ventaglio. Lui giura amore e regala tutto il tesoro."
   ]
  },
  "Baguette Rafferma": {
   "tag": "",
   "briganti": {
    "ok": [
     "Un brigante affamato morde la baguette di {A} e perde un dente. Gli altri lasciano passare in silenzio.",
     "{A} para la sciabola con la baguette: si piega la sciabola. ¦ Pane di tre settimane."
    ],
    "perde": [
     "I briganti si mettono a inzuppare la baguette di {A} nella loro minestra: finirà per cena."
    ],
    "ferito": [
     "{A} brandisce la baguette contro i briganti, che rimbalza su un sasso e torna sullo stinco."
    ],
    "male": [
     "I briganti inzuppano nella zuppa la baguette di {A}: dopo tre piatti si torna a casa a dormire."
    ]
   },
   "drago": {
    "ok": [
     "Il drago tosta la baguette di {A} con una fiammata, la assaggia e si mette a cercare il burro.",
     "{A} lancia la baguette e il drago la insegue come un cane col bastone, fino al fiume."
    ],
    "perde": [
     "Il drago afferra la baguette di {A} e la usa come stuzzicadenti. Addio pane."
    ],
    "ferito": [
     "Il drago incendia la baguette di {A}: il fumo di pane bruciato fa lacrimare chi la regge."
    ],
    "male": [
     "La baguette si rompe sul muso del drago: senza pranzo né difesa, {A} si ritira a merenda."
    ]
   },
   "finale": [
    "{A} pianta la baguette tra le fauci del drago: non si chiudono più. Tesoro in cambio di aiuto.",
    "Il drago morde la baguette di {A} e si scheggia un dente: per il dentista paga con l'oro."
   ]
  },
  "Fischietto": {
   "tag": "r",
   "briganti": {
    "ok": [
     "Briganti! {A} fischia il rigore: litigano su chi ha fatto fallo per ore.",
     "Il fischietto di {A} suona e i briganti, ex scolari, si mettono in fila per due. Via libera."
    ],
    "perde": [
     "Il brigante più piccolo prende il fischietto di {A} e fischia senza sosta. Gli altri lo inseguono."
    ],
    "ferito": [
     "{A} fischia così forte che i briganti scappano, ma le labbra restano a ciuccio."
    ],
    "male": [
     "Coi briganti davanti {A} fischia aiuto: arriva il nonno col carretto e si torna a casa. Era ora."
    ]
   },
   "drago": {
    "ok": [
     "Il drago plana e {A} fischia: lui pensa sia il richiamo della mamma e corre a casa di corsa.",
     "Fischio! Il drago si ferma a metà fiammata, guarda l'arbitro {A} e si allontana con la coda bassa."
    ],
    "perde": [
     "Il drago prende il fischietto di {A}: con quello chiamerà gli uccelli. E parte fischiettando."
    ],
    "ferito": [
     "Il drago scalda col fuoco il fischietto di {A}: labbra scottate, ora si parla con la esse."
    ],
    "male": [
     "Il drago risponde al fischio con un ruggito da stadio: {A} scappa fino all'altra curva, a casa."
    ]
   },
   "finale": [
    "{A} fischia la fine della partita: il drago, sportivo, stringe la zampa e consegna la coppa piena d'oro.",
    "Il drago non resiste ai fischi: {A} lo addestra col fischietto a portare il forziere fino al paese."
   ]
  },
  "Cuscino di Piume": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti non dormono da giorni: {A} porge il cuscino e il primo russa. Gli altri si mettono in coda.",
     "{A} fa scoppiare il cuscino: piume dappertutto e i briganti, che sembrano polli, scappano."
    ],
    "perde": [
     "Il capo dei briganti si addormenta sul cuscino di {A} e nessuno ha il coraggio di toglierlo."
    ],
    "ferito": [
     "{A} scuote il cuscino in faccia ai briganti: una piuma nel naso, e il prurito resta."
    ],
    "male": [
     "{A} appoggia la testa sul cuscino, solo un attimo. Si risveglia a casa, coi briganti lontani."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende stanco: {A} gli sistema il cuscino sotto il mento e lui si mette a russare.",
     "{A} scuote il cuscino: il drago crede che nevichi, si ricorda di avere freddo e va a casa."
    ],
    "perde": [
     "Il drago si prende il cuscino di {A}: era proprio quello che mancava sul mucchio d'oro."
    ],
    "ferito": [
     "Il drago accende il cuscino: piume calde appiccicate ai capelli di {A}."
    ],
    "male": [
     "{A} si addormenta sul cuscino mentre il drago parla. Offeso, lui riporta tutto a casa. Fine."
    ]
   },
   "finale": [
    "{A} infila il cuscino sotto la testa del drago: russa come un mulino e il forziere parte in punta di piedi.",
    "Le piume volano in tana, il drago starnutisce via la corona e le monete. {A} le raccoglie tutte."
   ]
  },
  "Pantofola": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vedono {A} alzare la pantofola e pensano a casa, alle loro mamme. Spariscono in un lampo.",
     "Il capo ha i piedi freddi: {A} gli presta la pantofola calda. Lui, al calduccio, libera la strada."
    ],
    "perde": [
     "Il capo si infila la pantofola di {A}, sospira di piacere e va a letto. La banda lo segue."
    ],
    "ferito": [
     "{A} brandisce la pantofola contro i briganti che scappano, e rimane un piede nudo sulle pietre."
    ],
    "male": [
     "Davanti ai briganti la pantofola di {A} chiama il divano. Si obbedisce subito e si torna a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende. {A} agita la pantofola: lui da piccolo ne aveva paura e scappa piagnucolando.",
     "La pantofola di {A} emana un odore tale che la fiammata si spegne. Il drago si tappa il naso e va."
    ],
    "perde": [
     "La pantofola di {A} piace al drago, che se la porta a letto. La strada ora è libera."
    ],
    "ferito": [
     "Il drago affumica la pantofola di {A}: rimessa al piede, abbrustolisce la pianta."
    ],
    "male": [
     "Il drago mangiucchia la pantofola di {A} come un cucciolo. Con un piede scalzo, la spedizione salta."
    ]
   },
   "finale": [
    "{A} sventola la pantofola e il drago si mette a cuccia obbediente. Il tesoro esce dalla porta.",
    "{A} infila il dito del drago nella pantofola morbidissima: lui si addormenta e l'oro è libero."
   ]
  },
  "Mazzo di Fiori": {
   "tag": "",
   "briganti": {
    "ok": [
     "Il capo dei briganti non ha mai ricevuto fiori: {A} gli porge il mazzo e lui piange e lascia passare.",
     "I briganti aspettano un assalto, {A} offre il mazzo di fiori: si litigano le margherite e la strada è libera."
    ],
    "perde": [
     "Il brigante più timido si porta via il mazzo di {A}: deve dichiararsi alla sua bella."
    ],
    "ferito": [
     "{A} agita i fiori sui briganti, che fuggono, ma un'ape punge il naso: ora è come una ciliegia."
    ],
    "male": [
     "I briganti vogliono un giardino: {A} lo pianta per tre settimane e la caccia appassisce."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} offre il mazzo: lui lo annusa, diventa rosso e vola via a metterlo nel vaso.",
     "I fiori di {A} fanno venire al drago il naso rosso: starnutisce fino all'altro lato della montagna."
    ],
    "perde": [
     "Il drago si mette il mazzo di {A} dietro l'orecchio e se ne va a farsi vedere."
    ],
    "ferito": [
     "Il drago incenerisce il mazzo di {A} e le spine calde pungono le dita."
    ],
    "male": [
     "Il drago vede il mazzo di {A} e lo crede un invito al ballo: fuga fino a casa. Stasera si dorme bene."
    ]
   },
   "finale": [
    "{A} dà al drago il mazzo di fiori: nessuno gliene aveva mai dato uno. Piange e regala tutto il tesoro.",
    "Sotto i petali {A} ha messo un po' di ortica: il drago annusa, si gratta il naso e cede il forziere."
   ]
  },
  "Cravattino": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti bloccano la via, {A} sistema il cravattino: lo credono un gran signore e si inchinano.",
     "Il capo brigante va a un matrimonio e non ha il cravattino. {A} glielo annoda e lui lascia passare."
    ],
    "perde": [
     "Il capo si prende il cravattino di {A} per far colpo su una fanciulla. La banda lo accompagna."
    ],
    "ferito": [
     "Contro i briganti {A} stringe il cravattino troppo forte: scappano, ma la voce resta da topo."
    ],
    "male": [
     "Il cravattino di {A} è elegante: i briganti offrono una cena così lunga che la caccia salta."
    ]
   },
   "drago": {
    "ok": [
     "Dall'alto arriva il drago. {A} sfoggia il cravattino: lui si vede trasandato e corre a cambiarsi.",
     "Il drago è vanitoso: {A} gli annoda il cravattino al collo. Corre a specchiarsi in un lago."
    ],
    "perde": [
     "Il drago vuole il cravattino di {A} per la festa di gala e lo porta via, tutto impettito."
    ],
    "ferito": [
     "Il drago dà fuoco al cravattino di {A}: si spegne subito, ma resta il mento nero di fumo."
    ],
    "male": [
     "«Fuori moda!» dice il drago del cravattino di {A}. L'offesa è troppa: si torna a casa a cambiarsi."
    ]
   },
   "finale": [
    "{A} mette il cravattino al drago e lo porta a una festa. Lui, per non sporcarsi, dà in custodia l'oro.",
    "Il drago vuole fare il maggiordomo. {A} gli annoda il cravattino e lui consegna il tesoro sul vassoio."
   ]
  },
  "Forchetta": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti cuociono salsicce: {A} le rigira con la forchetta così bene che offrono pure il passo.",
     "Con la forchetta {A} infilza la mappa del tesoro dei briganti e la porta via. Restano a discutere."
    ],
    "perde": [
     "I briganti hanno una sola forchetta in venti: ne chiedono in prestito una a {A} e la tengono."
    ],
    "ferito": [
     "{A} punta la forchetta sui briganti, inciampa e si punge il sedere. Loro ridono e fanno largo."
    ],
    "male": [
     "I briganti invitano la forchetta di {A} a tavola: con quella pancia non si parte, la caccia finisce lì."
    ]
   },
   "drago": {
    "ok": [
     "Il drago ha un prurito tra le squame: {A} lo gratta con la forchetta e lui chiude gli occhi e se ne va.",
     "{A} batte la forchetta sul bicchiere come per un brindisi: il drago si aspetta un discorso e scappa."
    ],
    "perde": [
     "Il drago si prende la forchetta di {A} per la sua collezione di posate."
    ],
    "ferito": [
     "Il drago arroventa la forchetta di {A}: si va avanti succhiandosi le dita."
    ],
    "male": [
     "Il drago infilza il colletto di {A} e lo appoggia sul tavolo dell'osteria del villaggio. Fine."
    ]
   },
   "finale": [
    "{A} suona con la forchetta i calici del tesoro: il drago si addormenta ad ascoltare.",
    "{A} fa leva con la forchetta sotto la pietra del forziere: si apre, e il drago non ci può credere."
   ]
  },
  "Palla di Neve": {
   "tag": "",
   "briganti": {
    "ok": [
     "Briganti sul sentiero! La palla di neve di {A} scende nel colletto del capo: balla e scappa.",
     "I briganti hanno un bruttissimo sole in testa. {A} offre la palla di neve: tregua rinfrescante."
    ],
    "perde": [
     "Il brigante col mal di denti mette la palla di neve di {A} sulla guancia, finalmente beato."
    ],
    "ferito": [
     "La palla di neve di {A} si scioglie in mano mentre i briganti scappano: dita gelate e blu."
    ],
    "male": [
     "La palla di neve di {A} è diventata acqua. Senza arma e con le maniche zuppe, si rientra a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago sbuca dalle nubi. La palla di neve di {A} gli finisce nel naso: brividi, e la fiamma resta un fumino.",
     "Il drago si prepara a soffiare. {A} gli posa la neve sulla lingua: lui fa «mmm» e vuole il gelato."
    ],
    "perde": [
     "La fiammata trasforma la palla di neve di {A} in vapore. Il drago si crede un mago."
    ],
    "ferito": [
     "Il drago scioglie la neve di {A} e l'acqua bollente schizza sul dito: un bell'urletto."
    ],
    "male": [
     "Il drago scioglie la neve di {A}. Con le scarpe allagate si torna a casa ad asciugarsi."
    ]
   },
   "finale": [
    "{A} posa la palla di neve sulla pancia del drago: un singhiozzo gelato lo stende e il tesoro è libero.",
    "Il drago non ha mai visto la neve. {A} gliela regala: lui la custodisce e dimentica tutto l'oro."
   ]
  },
  "Calzino con un Sasso": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} fa roteare il calzino col sasso: l'odore arriva prima del sasso e i briganti scappano a naso chiuso.",
     "Il calzino di {A} passa vicino al capo dei briganti: lui si tappa il naso e alza le mani."
    ],
    "perde": [
     "I briganti si prendono il calzino di {A} per tenere le zanzare lontane dal covo."
    ],
    "ferito": [
     "{A} fa roteare il calzino sui briganti, che scappano: il sasso però torna sullo stinco."
    ],
    "male": [
     "Il sasso vola via: i briganti vedono solo un calzino di {A}. Si torna a casa a cercare l'altro."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e annusa il calzino di {A}. Con quel naso finissimo, vola via a tossire.",
     "Il calzino di {A} fa toc sul naso del drago: nessun male, ma la puzza lo convince a sparire."
    ],
    "perde": [
     "Il drago prende il calzino di {A} come spaventapasseri per la tana. Nessun ladro si avvicinerà."
    ],
    "ferito": [
     "La fiammata del drago affumica il calzino e a {A} resta addosso un odore di formaggio."
    ],
    "male": [
     "Il drago si infila il calzino sul naso, si arrabbia e {A} fugge a piedi nudi verso casa."
    ]
   },
   "finale": [
    "{A} appende il calzino sul naso del drago che dorme: lui scappa fuori e lascia il tesoro.",
    "{A} lancia il calzino nella tana: il drago scappa fuori tossendo e non vuole più sentire nominare l'oro."
   ]
  },
  "Annaffiatoio": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti hanno un orto secco. {A} lo annaffia con l'annaffiatoio e loro portano cestini di pomodori.",
     "«La borsa!» {A} innaffia i briganti, che odiano il bagno. Corrono via gocciolando."
    ],
    "perde": [
     "Il brigante giardiniere prende l'annaffiatoio di {A} e va a salvare i suoi gerani."
    ],
    "ferito": [
     "{A} annaffia i briganti che fuggono, ma scivola nella pozza: fondoschiena dolorante."
    ],
    "male": [
     "L'annaffiatoio di {A} è vuoto e i briganti ridono. Al pozzo c'è coda: la caccia salta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago accende la fiamma e {A} la spegne con l'annaffiatoio. Offeso e fumante, lui vola via.",
     "Il drago si posa assetato. {A} gli versa acqua in gola: gargarismi felici e via nel cielo."
    ],
    "perde": [
     "Il drago si prende l'annaffiatoio di {A} per bagnare i suoi cactus di tana."
    ],
    "ferito": [
     "L'acqua sul fuoco del drago fa un vapore bollente: a {A} restano le guance rosse come mele."
    ],
    "male": [
     "Il drago fa bollire l'annaffiatoio di {A}. Ottimo per un tè: si torna a casa a berlo."
    ]
   },
   "finale": [
    "Il drago ha un prurito di fuoco. {A} gli versa l'annaffiatoio in testa: sollievo, e tesoro in regalo.",
    "L'annaffiatoio di {A} fa spuntare un prato nella tana. Il drago ci dorme e l'oro si carica con comodo."
   ]
  },
  "Lettera di Reclamo": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti fermano {A} e ricevono la lettera di reclamo: la leggono, si scusano e restituiscono i pedaggi.",
     "{A} legge ai briganti il reclamo sulla strada piena di buche: loro si offrono di ripararla."
    ],
    "perde": [
     "I briganti non sanno leggere: usano il reclamo di {A} per accendere il fuoco."
    ],
    "ferito": [
     "{A} sventola il reclamo sui briganti, che scappano: la carta però fa un taglietto sul naso."
    ],
    "male": [
     "I briganti aprono uno sportello reclami e mettono {A} in coda: tre giorni, poi si rinuncia."
    ]
   },
   "drago": {
    "ok": [
     "{A} consegna al drago il reclamo per il fumo. Permaloso com'è, va a casa a scrivere la risposta.",
     "Il drago legge la lettera di {A}: c'è scritto che russa. Offeso, se ne va in volo senza salutare."
    ],
    "perde": [
     "Il drago brucia il reclamo appena {A} glielo porge, come da regolamento draghesco."
    ],
    "ferito": [
     "Il drago accende la lettera in mano a {A}: dita nere di inchiostro e fuliggine."
    ],
    "male": [
     "Il drago vuole il reclamo timbrato: {A} trova l'ufficio chiuso e resta al villaggio."
    ]
   },
   "finale": [
    "{A} consegna al drago il reclamo di tutto il villaggio, lungo tre metri. Si vergogna e rende il tesoro.",
    "Il reclamo di {A} cita cento articoli sul furto di tesori. Il drago non ha un avvocato e paga."
   ]
  },
  "Grattugia": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti mangiano pasta in mezzo alla via. {A} grattugia il formaggio per tutti: festa e strada libera.",
     "«La borsa!» {A} fa stridere la grattugia sul sasso. Il rumore è tale che scappano coi denti stretti."
    ],
    "perde": [
     "Il brigante goloso ha il formaggio ma non la grattugia: prende quella di {A} e corre a tavola."
    ],
    "ferito": [
     "{A} agita la grattugia contro i briganti, che fuggono, ma si gratta un gomito sul più bello."
    ],
    "male": [
     "I briganti chiedono chili di formaggio grattato. {A} finisce le forze e molla l'impresa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago passa in volo. {A} gli offre formaggio grattugiato: assaggia, sorride e va a cercare la pasta.",
     "La grattugia di {A} manda un riflesso negli occhi del drago. Lui sbatte le palpebre e sbanda lontano."
    ],
    "perde": [
     "Il drago prende la grattugia di {A} per limarsi le unghie e la porta via con sé."
    ],
    "ferito": [
     "Il drago arroventa la grattugia di {A}: sulla mano resta un disegnino a quadretti."
    ],
    "male": [
     "La fiammata fonde il formaggio e la grattugia di {A} diventa una piadina. Si mangia la piadina e si rinuncia."
    ]
   },
   "finale": [
    "{A} grattugia un formaggio stagionato davanti alla tana. Il drago esce in estasi e lascia il forziere.",
    "Il drago ha la squama che prude. {A} la gratta con la grattugia: per sdebitarsi regala tutto l'oro."
   ]
  },
  "Campanellino": {
   "tag": "r",
   "briganti": {
    "ok": [
     "I briganti saltano fuori: {A} suona il campanellino e loro credono che sia pronto il pranzo. Corrono via.",
     "{A} lega il campanellino allo stivale del capo: i briganti non riescono più a fare agguati di nascosto."
    ],
    "perde": [
     "Il capo dei briganti si attacca il campanellino di {A} al cappello: ha sempre voluto suonare."
    ],
    "ferito": [
     "{A} scuote il campanellino sui briganti, che scappano: nelle orecchie din din tutto il giorno."
    ],
    "male": [
     "{A} suona il campanellino e arrivano trenta briganti: tutti vogliono la borsa. Ritirata."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} suona il campanellino. Lui crede sia il maggiordomo del bagno e corre.",
     "Din din: il campanellino di {A} ricorda al drago le campane della sera. Va a casa a sbadigliare."
    ],
    "perde": [
     "Il drago si mette il campanellino di {A} alla coda e scappa via a suon di musica."
    ],
    "ferito": [
     "Il drago soffia sul campanellino di {A}, che diventa rovente e scotta il polso."
    ],
    "male": [
     "Il drago crede che suoni la sveglia, la zittisce con un soffio e spedisce {A} a dormire a casa."
    ]
   },
   "finale": [
    "{A} fa dondolare il campanellino: il drago segue il suono fino alla piazza e il villaggio mette il lucchetto.",
    "{A} lega il campanellino alla coda del drago: a ogni passo suona, lui impazzisce e offre l'oro."
   ]
  },
  "Paletta per le Mosche": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sono assediati dalle mosche. {A} le scaccia con la paletta: eroe! Si passa in trionfo.",
     "{A} schiaffeggia il tavolo dei briganti con la paletta. Loro, da bambini sgridati, si mettono in riga."
    ],
    "perde": [
     "Il capo brigante ha una mosca che lo perseguita. Prende la paletta di {A} e la insegue lontano."
    ],
    "ferito": [
     "{A} mena la paletta tra i briganti, che scappano, ma l'ultimo colpo finisce sul proprio naso."
    ],
    "male": [
     "I briganti affidano a {A} e alla paletta le mosche del covo. Di notte si scappa dritti a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago cala giù e una mosca gli ronza sul naso. {A} la scaccia: lui ringrazia con un inchino.",
     "{A} sventola la paletta: il drago, che da piccolo è stato scambiato per un insetto, si ritira indignato."
    ],
    "perde": [
     "Il drago prende la paletta di {A} come scacciamosche personale per la tana. Regalo involontario."
    ],
    "ferito": [
     "Il drago fonde la paletta di {A} e una goccia cade sull'orecchio: si va avanti col rossore."
    ],
    "male": [
     "La paletta di {A} contro il drago è niente: lui la piega, e si torna a casa senza insistere."
    ]
   },
   "finale": [
    "Il drago non dorme per una zanzara. {A} la caccia con la paletta: lui, grato, spalanca il forziere.",
    "{A} dà un colpetto di paletta sul naso al drago, che si offende, scappa in montagna e lascia l'oro."
   ]
  },
  "Gessetto": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sbarrano la strada: {A} disegna col gessetto una porta nella roccia e passa dall'altra parte.",
     "{A} disegna per terra la campana: i briganti non resistono a saltarci dentro e la strada si libera."
    ],
    "perde": [
     "I briganti vogliono fare la mappa del tesoro: chiedono il gessetto a {A} e non lo ridanno."
    ],
    "ferito": [
     "{A} disegna un muro davanti ai briganti e ci sbatte contro: bernoccolo di gesso."
    ],
    "male": [
     "{A} disegna col gessetto la via di casa per sfuggire ai briganti: è così bella che ci si resta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} disegna col gessetto un drago più grande. Lui lo guarda, deglutisce e vola via.",
     "{A} disegna al drago un ritratto col gessetto: si piace così tanto che resta lì a guardarlo."
    ],
    "perde": [
     "Il drago prende il gessetto di {A} per fare i conti del suo tesoro e se ne va a contare."
    ],
    "ferito": [
     "Il drago scioglie il gessetto in mano a {A}: ora la mano è bianca come di un fornaio e prude."
    ],
    "male": [
     "Il drago cancella con la coda i disegni di {A}, e anche il sentiero. Si rientra a tentoni."
    ]
   },
   "finale": [
    "{A} disegna col gessetto una crepa sul muro della tana: il drago crede che crolli e scappa fuori.",
    "{A} disegna il forziere vuoto e lo appende sopra quello vero. Il drago ci crede e se ne va a cercare."
   ]
  },
  "Righello": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti litigano sulle parti del bottino. {A} misura col righello e li mette d'accordo: tutti contenti.",
     "«La borsa!» {A} misura il capo col righello: «Basso per fare il brigante». Lui va a mangiare spinaci."
    ],
    "perde": [
     "Il brigante sarto ruba il righello di {A} per fare i calzoni a tutta la banda. Vanno in bottega."
    ],
    "ferito": [
     "{A} brandisce il righello e i briganti fuggono, ma il colpo di ritorno finisce sul ginocchio."
    ],
    "male": [
     "I briganti vogliono misurare tutto il covo col righello di {A}. Si scappa a casa a gambe lunghe."
    ]
   },
   "drago": {
    "ok": [
     "Il drago si tuffa dal cielo. {A} gli misura la coda: cortissima! Lui corre a controllarla allo specchio.",
     "Il drago vede {A} col righello e pensa alla scuola: smette subito di fare il prepotente e va."
    ],
    "perde": [
     "La fiammata accartoccia il righello di {A}. Il drago si mette a misurare quello che resta e va."
    ],
    "ferito": [
     "Il drago incurva col fuoco il righello di {A}: resta una riga rossa sul palmo."
    ],
    "male": [
     "Il drago è troppo grande per il righello di {A}: servirebbe un anno. Meglio tornare a casa."
    ]
   },
   "finale": [
    "{A} misura col righello il drago e dice che è cresciuto. Vanitoso, lui salta di gioia e regala l'oro.",
    "Il drago vuole una tana più grande. {A} la disegna col righello e in pagamento prende il forziere."
   ]
  },
  "Spazzola per Capelli": {
   "tag": "",
   "briganti": {
    "ok": [
     "Il capo dei briganti ha i capelli annodati da un anno: {A} lo spazzola e ha il lasciapassare.",
     "I briganti stanno in agguato tra i rovi, pieni di spine: {A} li spazzola uno a uno e diventano docili."
    ],
    "perde": [
     "I briganti si prendono la spazzola di {A}: devono farsi belli per la fiera."
    ],
    "ferito": [
     "{A} para col dorso della spazzola e le setole si impigliano nei capelli: un nodo grande così."
    ],
    "male": [
     "I briganti vogliono tutti la piega: {A} spazzola fino a sera e apre un salone, addio drago."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende col ciuffo arruffato: {A} glielo sistema con la spazzola e lui vola a farsi vedere.",
     "{A} spazzola le squame del drago al verso giusto: lui fa le fusa, chiude gli occhi e si appisola."
    ],
    "perde": [
     "Il drago si prende la spazzola di {A} per il pettine della coda."
    ],
    "ferito": [
     "Il drago strina la spazzola: {A} ha in testa un odorino di capelli bruciati."
    ],
    "male": [
     "Il drago vuole la messa in piega per la festa del villaggio e porta {A} in tana a mettergli i bigodini."
    ]
   },
   "finale": [
    "{A} spazzola il drago finché russa beato. Intanto il tesoro passa sul carretto, moneta per moneta.",
    "{A} fa al drago una treccia bellissima. Lui si specchia nel fiume e lascia la tana senza pensare all'oro."
   ]
  },
  "Libro delle Favole": {
   "tag": "",
   "briganti": {
    "ok": [
     "Briganti! {A} apre il libro delle favole e legge: si siedono in cerchio e crollano tutti.",
     "Il capo brigante non ha mai sentito la fine di una favola. {A} gliela legge e lui piange e fa largo."
    ],
    "perde": [
     "I briganti si prendono il libro di {A} per leggersi la buonanotte. Vanno al covo prestissimo."
    ],
    "ferito": [
     "{A} legge tanto che i briganti crollano, ma la voce se n'è andata: solo sussurri."
    ],
    "male": [
     "I briganti vogliono tutte le favole del libro di {A}. All'alba, senza voce, l'impresa si chiude in cucina."
    ]
   },
   "drago": {
    "ok": [
     "Il drago arriva. {A} comincia «C'era una volta»: lui si sdraia ad ascoltare e perde la voglia di soffiare.",
     "{A} legge la favola del drago buono: lui ci si riconosce, si commuove e vola via a fare del bene."
    ],
    "perde": [
     "Il drago si prende il libro delle favole di {A}: nella tana nessuno gli legge da secoli."
    ],
    "ferito": [
     "La fiammata brucia un angolo del libro di {A} e anche un ciuffo di capelli."
    ],
    "male": [
     "Il drago vuole il libro di {A} letto ogni sera per un mese. Meglio scappare dritti a casa."
    ]
   },
   "finale": [
    "{A} legge al drago la favola della principessa. Lui singhiozza e si addormenta: il tesoro è libero.",
    "{A} legge la favola del drago che regala il suo oro. Il drago vero vuole imitarlo e lo regala tutto."
   ]
  },
  "Tappo di Sughero": {
   "tag": "",
   "briganti": {
    "ok": [
     "Il capo brigante suona il corno per radunare la banda: {A} infila il tappo e il corno tace. Passano.",
     "I briganti giocano al gioco del tappo nella bottiglia: {A} vince e il passo è libero."
    ],
    "perde": [
     "I briganti si prendono il tappo di {A} per chiudere il loro sciroppo."
    ],
    "ferito": [
     "{A} stappa il tappo davanti ai briganti: lo schiocco rimbalza e lascia un bernoccolo sulla fronte."
    ],
    "male": [
     "I briganti ridono del tappo e mandano {A} a casa a prendere la bottiglia giusta. Non torna più."
    ]
   },
   "drago": {
    "ok": [
     "Il drago prende fiato: {A} gli tappa una narice e il fumo gli esce dalle orecchie. Va a soffiarsi il naso.",
     "{A} butta il tappo nel laghetto: il drago lo guarda galleggiare incantato per un'ora."
    ],
    "perde": [
     "Il drago si prende il tappo di {A} per il suo barattolo di fuoco."
    ],
    "ferito": [
     "Il drago spara indietro il tappo: sul naso di {A} resta un cerchio rosso."
    ],
    "male": [
     "Il drago infila {A} in un barile, chiude col tappo e fa rotolare tutto fino al villaggio. Caccia finita."
    ]
   },
   "finale": [
    "{A} infila il tappo nella narice del drago: non riesce a starnutire e per liberarsi paga il tesoro.",
    "Il forziere è una botte: {A} scambia il tappo con quello vero e il tesoro esce a fiotti sul carretto."
   ]
  },
  "Rana di Gomma": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti fermano {A}. La rana di gomma fa «squic» e il capo, che ha paura delle rane, salta sul ramo.",
     "Il bandito più piccolo vede la rana di {A} e ride: tutta la banda si ferma a giocare. Si passa."
    ],
    "perde": [
     "Il capo brigante vuole la rana di {A} per il bagno della domenica. La prende e va a scaldare l'acqua."
    ],
    "ferito": [
     "{A} schiaccia la rana in faccia ai briganti, che scappano: lo squic resta nelle orecchie."
    ],
    "male": [
     "Davanti ai briganti la rana di {A} si buca: fiiit. Se ne va pure il coraggio: al drago ci pensino altri."
    ]
   },
   "drago": {
    "ok": [
     "Il drago atterra. La rana di gomma di {A} fa squic e lui, pauroso, salta su una roccia e scappa.",
     "Il drago apre la bocca e {A} ci lancia la rana: squic a ogni fiato. Imbarazzato, vola via."
    ],
    "perde": [
     "Il drago adora lo squic e si porta via la rana di {A} per il bagnetto."
    ],
    "ferito": [
     "Il drago scioglie la rana di {A}, che si incolla alle dita: si va avanti con le dita appiccicose."
    ],
    "male": [
     "La rana di {A} si fonde sotto la fiammata. Il lutto è tale che si rinuncia a tutto."
    ]
   },
   "finale": [
    "{A} fa fare squic alla rana dietro al drago che russa. Lui scappa urlando e lascia il tesoro.",
    "Il drago cerca un amico piccolo. {A} gli regala la rana di gomma e lui, felice, paga con l'oro."
   ]
  },
  "Pigna": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti contano i pinoli della pigna di {A} per decidere chi comanda. Mentre litigano, via.",
     "{A} lancia la pigna nella barba del capo: uno scoiattolo ci si tuffa dentro e i briganti si distraggono."
    ],
    "perde": [
     "Uno scoiattolo complice dei briganti ruba la pigna a {A} e sparisce sull'albero."
    ],
    "ferito": [
     "{A} lancia la pigna ai briganti, che scappano: quella rimbalza su un tronco e torna sull'occhio."
    ],
    "male": [
     "I briganti mettono {A} a sgusciare la pigna per la torta: a sera si torna a casa a pancia piena."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} gli offre la pigna: lui non ha mai visto una cosa simile e la studia tanto.",
     "La pigna di {A} si apre col caldo e fa crac: il drago crede a un uovo di drago che nasce e scappa."
    ],
    "perde": [
     "Il drago si prende la pigna di {A} per mettersela in collezione, tra le gemme."
    ],
    "ferito": [
     "Il drago scalda la pigna: un pinolo rovente salta sul naso di {A}."
    ],
    "male": [
     "Il drago vede la pigna, crede {A} un seme di pino e lo pianta nell'orto di casa. Caccia finita."
    ]
   },
   "finale": [
    "{A} mette la pigna sul trono del drago: lui ci si siede, salta per aria e il tesoro resta libero.",
    "{A} regala la pigna al drago come primo regalo vero. Lui, commosso fino alle squame, dà il tesoro."
   ]
  },
  "Candela": {
   "tag": "",
   "briganti": {
    "ok": [
     "Briganti al buio! {A} accende la candela sotto il mento e fa la voce da fantasma. Volano via.",
     "I briganti litigano per chi ha il compleanno. {A} ficca la candela in una pagnotta: festa e via libera."
    ],
    "perde": [
     "Il capo brigante prende la candela di {A} per cercare i calzini. Si infila nel covo e sparisce."
    ],
    "ferito": [
     "{A} minaccia i briganti con la candela, che scappano, ma una goccia di cera cade sul dito."
    ],
    "male": [
     "La candela di {A} si consuma davanti ai briganti. Al buio si ritrova solo la strada di casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago plana, {A} alza la candela e dice: «Anch'io faccio fuoco». Lui, colpito, si ritira.",
     "Il drago soffia sulla candela di {A}, la spegne, esprime un desiderio e corre a realizzarlo."
    ],
    "perde": [
     "Il drago prende la candela di {A} per la sua torta di compleanno. Auguri, e la porta via."
    ],
    "ferito": [
     "La fiammata squaglia la candela di {A} in un istante: la cera resta incollata al polso."
    ],
    "male": [
     "Il drago spegne con un soffio la candela e il coraggio di {A}, che se ne torna a casa fischiettando."
    ]
   },
   "finale": [
    "{A} accende la candela e racconta al drago storie paurose. Lui si nasconde sotto la coperta.",
    "La candela di {A} scalda una ciotola di cioccolato: il drago paga tutto l'oro per leccare il fondo."
   ]
  },
  "Uncinetto": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti hanno freddo alle orecchie: con l'uncinetto {A} fa berretti per tutti e passa fra gli applausi.",
     "{A} aggancia con l'uncinetto i lacci del capo: i briganti cadono in fila, uno sull'altro, nel fieno."
    ],
    "perde": [
     "Una nonna dei briganti confisca l'uncinetto di {A}: la sua coperta aspetta da anni."
    ],
    "ferito": [
     "{A} punta l'uncinetto sui briganti, che scappano: ma resta agganciata la manica, mezza sfilata."
    ],
    "male": [
     "I briganti vogliono una coperta a testa: {A} lavora fino a primavera e la caccia resta lì."
    ]
   },
   "drago": {
    "ok": [
     "Il drago ha le corna fredde: {A} gli fa all'uncinetto due cappellini. Vola a mostrarli alla mamma.",
     "{A} aggancia con l'uncinetto un filo della nuvola e la tira sul muso del drago, che se ne va."
    ],
    "perde": [
     "Il drago strappa a {A} l'uncinetto per farsi una sciarpa, serio serio."
    ],
    "ferito": [
     "Il drago scalda l'uncinetto di {A}: si va avanti con un dito a salsiccia."
    ],
    "male": [
     "Il drago vuole un maglione su misura: {A} va al villaggio per la lana e ci resta davanti al camino."
    ]
   },
   "finale": [
    "{A} lega all'uncinetto le zampe del drago con un centrino gigante. Per slacciarsi, paga il tesoro.",
    "{A} insegna al drago l'uncinetto: lui si mette a lavorare e non si accorge del forziere che va via."
   ]
  },
  "Pettine senza Denti": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} pettina i baffi del capo brigante col pettine senza denti: tanta delicatezza lo conquista.",
     "I briganti ridono tanto del pettine senza denti di {A} che si rotolano nel fosso. ¦ Si passa."
    ],
    "perde": [
     "Il brigante pelato si prende il pettine di {A}: finalmente uno adatto a lui. E va a pettinarsi."
    ],
    "ferito": [
     "I briganti vedono il pettine senza denti, lo credono stregato e scappano. A {A} resta il prurito in testa."
    ],
    "male": [
     "Il pettine di {A} non spaventa nessuno. I briganti sbarrano ancora: si torna a casa senza fiatare."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende. {A} gli liscia la cresta col pettine liscio liscio: lui fa le fusa e riparte.",
     "Il drago ride del pettine senza denti di {A} e gli va di traverso il fumo e tossisce per ore."
    ],
    "perde": [
     "Il drago si porta via il pettine di {A}: ha gli stessi denti suoi, cioè pochi."
    ],
    "ferito": [
     "Il pettine si fonde sul capo di {A} durante la fiammata: la chioma resta appiccicata in un ciuffo."
    ],
    "male": [
     "Il drago chiede di farsi lisciare le squame una per una. Sono milioni. {A} saluta e molla il colpo."
    ]
   },
   "finale": [
    "{A} liscia il drago col pettine finché si addormenta. Che bel sonno! E che bel forziere, portato via.",
    "Il drago ha un solo capello. {A} glielo pettina col pettine liscio e lui, in lacrime, regala l'oro."
   ]
  },
  "Bastone da Passeggio del Nonno": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti vedono {A} col bastone del nonno e, educati, offrono il braccio e portano oltre il ponte.",
     "I briganti minacciano: {A} batte il bastone del nonno e inizia a raccontare. Scappano prima della fine."
    ],
    "perde": [
     "Il brigante più vecchio prende il bastone del nonno di {A}: aveva proprio male al ginocchio."
    ],
    "ferito": [
     "{A} fa girare il bastone sui briganti, che scappano, ma colpisce il proprio ginocchio: passo da nonno."
    ],
    "male": [
     "I briganti riconoscono il bastone: il nonno è loro amico. {A} torna a casa da lui per la tombola."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} agita il bastone del nonno gridando «giovinotto!». Lui abbassa la testa e va.",
     "Toc toc del bastone di {A} sul naso: il drago ripensa a suo nonno e va a fargli visita."
    ],
    "perde": [
     "Il drago si prende il bastone del nonno di {A}: lo userà per le passeggiate in montagna."
    ],
    "ferito": [
     "Il drago accende il bastone del nonno e una scintilla salta sul piede di {A}, che saltella."
    ],
    "male": [
     "Il nonno fischia: rivuole il bastone. Mentre il drago aspetta, {A} va a casa a cena. La caccia finisce lì."
    ]
   },
   "finale": [
    "{A} agita il bastone del nonno e racconta di quando era giovane: il drago dorme, il forziere parte.",
    "{A} batte a terra il bastone del nonno: il drago scatta sull'attenti e consegna il tesoro."
   ]
  },
  "Spaventapasseri": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} mette lo spaventapasseri in mezzo alla via. I briganti chiedono a lui la borsa: aspettano ancora.",
     "Il capo saluta lo spaventapasseri come un nuovo brigante: gli fa la predica. {A} passa alle spalle."
    ],
    "perde": [
     "I briganti eleggono lo spaventapasseri di {A} capo banda: parla poco. Se lo portano al covo."
    ],
    "ferito": [
     "{A} si nasconde nello spaventapasseri, i briganti scappano, e la paglia pizzica dappertutto."
    ],
    "male": [
     "I briganti spogliano lo spaventapasseri di {A}, ma quei vestiti erano prestati. Caccia finita, in mutande."
    ]
   },
   "drago": {
    "ok": [
     "Il drago vede lo spaventapasseri di {A}, lo crede un gigante magrissimo e vola al largo.",
     "Il drago strina lo spaventapasseri di {A}, si crede il vincitore e vola via gongolando."
    ],
    "perde": [
     "La fiammata fa dello spaventapasseri di {A} un falò bellissimo. Il drago si scalda le zampe e va."
    ],
    "ferito": [
     "Il drago accende lo spaventapasseri di {A} e un tizzone salta sulla giacca: ora è tutta buchi."
    ],
    "male": [
     "Il drago prende a braccetto lo spaventapasseri e sparisce: {A} resta senza arma e rinuncia."
    ]
   },
   "finale": [
    "{A} mette lo spaventapasseri davanti alla tana: il drago gli parla tutta la notte e l'oro sparisce.",
    "Il drago scambia lo spaventapasseri per un esattore e gli consegna il tesoro. {A} lo raccoglie sereno."
   ]
  },
  "Libretto delle Barzellette": {
   "tag": "",
   "briganti": {
    "ok": [
     "«La borsa!» {A} legge una barzelletta: i briganti ridono tanto che cadono uno sull'altro.",
     "Il capo brigante ha la luna storta: {A} legge il libretto, lui ride fino alle lacrime e fa largo."
    ],
    "perde": [
     "Il brigante più triste si tiene il libretto di {A}: ha da ridere per un anno. Si passa fra le risate."
    ],
    "ferito": [
     "{A} ride della propria barzelletta davanti ai briganti e si fa venire il mal di pancia."
    ],
    "male": [
     "La barzelletta di {A} è così lunga che i briganti offrono la cena: si mangia, si dorme e non si riparte."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} legge una barzelletta sui draghi e lui, permaloso, se ne va col muso.",
     "{A} legge la barzelletta della pecora: il drago non la capisce e vola a pensarci su."
    ],
    "perde": [
     "Il drago si porta via il libretto di {A} per fare ridere i suoi ospiti. Ne ha zero, ma ci prova."
    ],
    "ferito": [
     "Il drago soffia mentre {A} legge: le pagine bruciano e le dita restano rosse."
    ],
    "male": [
     "Il drago ride così forte che il vento della risata riporta {A} fin sul divano di casa."
    ]
   },
   "finale": [
    "{A} legge la barzelletta più bella: il drago rotola dal ridere e il forziere resta incustodito.",
    "Il drago non ride da un secolo: {A} gliene legge dieci di fila e lui paga ogni risata in oro."
   ]
  },
  "Guanto da Forno": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti mollano una padella bollente in mezzo alla via: {A} la sposta col guanto. Sono ammirati.",
     "{A} sfida il capo brigante a braccio di ferro: col guanto da forno la sua stretta non fa niente. Vittoria!"
    ],
    "perde": [
     "Il brigante cuoco si infila il guanto di {A}: le sue patate scottavano sempre, e corre a cucinare."
    ],
    "ferito": [
     "Il guanto da forno ha un buco: {A} acchiappa il pentolino dei briganti e si scotta il mignolo."
    ],
    "male": [
     "I briganti mettono in forno la cena e {A} deve sfornarla. Cena lunga, caccia finita."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e sputa una palla di fuoco: {A} la afferra col guanto come una pagnotta.",
     "{A} dà al drago il batti cinque col guanto da forno: lui, che non ha amici, se ne va raggiante."
    ],
    "perde": [
     "Il drago ha le zampe fredde: si infila il guanto di {A} sul mignolo. Si riparte senza protezioni."
    ],
    "ferito": [
     "Il guanto è uno solo: sotto la fiammata l'altra mano di {A} diventa rossa come un pomodoro."
    ],
    "male": [
     "Il drago chiede a {A} di sorvegliare la sua torta: tre ore di forno e addio viaggio."
    ]
   },
   "finale": [
    "Il drago dorme su un lingotto rovente: {A} lo sfila col guanto da forno e si prende tutto il mucchio.",
    "{A} tira fuori col guanto le monete dal forno del drago: ne esce una teglia intera di tesoro."
   ]
  },
  "Penna d'Oca": {
   "tag": "",
   "briganti": {
    "ok": [
     "«O la borsa!» Con la penna d'oca {A} fa il solletico al capo brigante, che ride e cade.",
     "I briganti non sanno scrivere: {A} firma per loro le cartoline ai parenti, con la penna d'oca."
    ],
    "perde": [
     "Il capo brigante vuole la penna di {A} per il cappello. Con la piuma in testa saluta e fa largo."
    ],
    "ferito": [
     "{A} scrive un avviso ai briganti con tanta furia che la mano si blocca in un bel crampo."
    ],
    "male": [
     "I briganti vogliono venti lettere d'amore: {A} scrive fino a sera e poi rinuncia per sfinimento."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} gli scrive per terra «sei bellissimo». Lui arrossisce e vola via.",
     "La piuma di {A} finisce nel naso del drago: ride a singhiozzi e perde quota fino alla valle."
    ],
    "perde": [
     "Il drago si tiene la penna di {A} per firmare autografi. Ne fa pochissimi, però."
    ],
    "ferito": [
     "La fiammata accende la penna e il fumo pizzica: {A} continua a furia di starnuti."
    ],
    "male": [
     "Il drago chiede a {A} di scrivergli la biografia: tre secoli da raccontare. Troppo, si rientra."
    ]
   },
   "finale": [
    "{A} fa il solletico sotto le squame del drago con la piuma: ride e apre il forziere con la coda.",
    "Il drago firma senza leggere il foglio che {A} gli porge con la penna: cede tutto il tesoro."
   ]
  },
  "Buccia di Banana": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} lancia la buccia davanti ai briganti: il capo scivola e tutti dietro, a catena, nel fieno.",
     "I briganti corrono all'attacco: la buccia di {A} li fa pattinare giù per il prato."
    ],
    "perde": [
     "La scimmia dei briganti acchiappa la buccia di {A} e scappa sull'albero. Tutti a naso in su a chiamarla."
    ],
    "ferito": [
     "{A} mette la buccia per i briganti e poi ci scivola sopra senza accorgersene: gran botta al sedere."
    ],
    "male": [
     "Sulla buccia {A} scivola per tutta la discesa fino alla piazza. Per la caccia basta così."
    ]
   },
   "drago": {
    "ok": [
     "Il drago atterra proprio sulla buccia di {A}: fa una piroetta e scivola giù dal monte.",
     "{A} lancia la buccia sul muso del drago: gli resta appesa sul naso e lui va a specchiarsi."
    ],
    "perde": [
     "Il drago adora le banane: ingoia la buccia di {A} e vola a cercare il resto."
    ],
    "ferito": [
     "La fiammata frigge la buccia in mano a {A}: il dito fuma e profuma di banana fritta."
    ],
    "male": [
     "La buccia scivola giù per la strada di casa e {A} le corre dietro. A casa si resta."
    ]
   },
   "finale": [
    "{A} mette la buccia sulla soglia: il drago esce, scivola fin giù per la valle e la tana resta vuota.",
    "Il drago scivola sulla buccia e finisce sul mucchio d'oro, che rotola fuori fino ai piedi di {A}."
   ]
  },
  "Sonaglio da Neonato": {
   "tag": "r",
   "briganti": {
    "ok": [
     "Il capo brigante ha il bimbo che piange: {A} scuote il sonaglio e l'intera banda tace.",
     "«La borsa!» {A} agita il sonaglio e i briganti, di colpo teneri, mettono via le spade."
    ],
    "perde": [
     "Un brigante che diventa papà prende il sonaglio di {A} come primo regalo. Commozione e via libera."
    ],
    "ferito": [
     "{A} scuote il sonaglio con slancio contro i briganti e se lo dà sul naso."
    ],
    "male": [
     "I briganti affidano a {A} tre neonati da cullare: li porta al villaggio dalla nonna e non riparte più."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} scuote il sonaglio: lui fa gli occhioni, sbadiglia e va a nanna.",
     "Il tintinnio del sonaglio di {A} mette al drago una gran voglia di mamma: vola a trovarla."
    ],
    "perde": [
     "Il drago ci gioca con la zampina per ore e non lo ridà: {A} riparte nel silenzio più completo."
    ],
    "ferito": [
     "Il drago ci soffia sopra: il sonaglio si scalda e a {A} restano le dita arrossate."
    ],
    "male": [
     "Il sonaglio sveglia un cucciolo di drago: {A} gli fa da balia fino al tramonto e poi rincasa."
    ]
   },
   "finale": [
    "{A} fa tintinnare il sonaglio: il drago si addormenta col pollice in bocca e il forziere è libero.",
    "Il drago non ha mai avuto un giocattolo: {A} gli dà il sonaglio e riceve in cambio il forziere."
   ]
  },
  "Sciarpa della Nonna": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} avvolge la sciarpa della nonna al collo del capo brigante: si scalda e gli torna il buonumore.",
     "«La borsa!» La sciarpa di {A} è lunga venti metri: i briganti si impigliano e restano in un bozzolo."
    ],
    "perde": [
     "Il capo brigante ha il mal di gola: si tiene la sciarpa di {A} e va a letto. La banda lo segue."
    ],
    "ferito": [
     "{A} si avvolge nella sciarpa contro i briganti e ci inciampa: ginocchia sbucciate."
    ],
    "male": [
     "La nonna ricama sulla sciarpa «torna a casa»: {A} la legge in mezzo ai briganti e obbedisce."
    ]
   },
   "drago": {
    "ok": [
     "Il drago ha la tosse: {A} gli mette la sciarpa al collo e lui, coccolato, va a curarsi.",
     "{A} sventola la sciarpa rossa: il drago si ricorda della nonna sua e vola a chiamarla."
    ],
    "perde": [
     "Il drago si avvolge la sciarpa di {A} intorno alla coda e la porta via, finalmente al caldo."
    ],
    "ferito": [
     "La fiammata strina la sciarpa: a {A} resta il collo rosso che scotta fino a sera."
    ],
    "male": [
     "La sciarpa prende fuoco: la nonna sente l'odore, chiama {A} dalla finestra e la caccia finisce."
    ]
   },
   "finale": [
    "{A} avvolge il drago nella sciarpa della nonna: coccolato e assonnato, cede il tesoro senza proteste.",
    "Il drago ha freddo da mille anni: {A} gli dà la sciarpa e lui, per ringraziare, apre il forziere."
   ]
  },
  "Bandierina Bianca": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} sventola la bandierina bianca: i briganti, educati, si fermano a parlare e si fa amicizia.",
     "I briganti attaccano e {A} agita la bandierina: pensano a una tregua, fanno un tè e lasciano passare."
    ],
    "perde": [
     "Il capo brigante prende la bandierina di {A}: stasera si arrende con la moglie, e corre a provare."
    ],
    "ferito": [
     "{A} sventola la bandierina ai briganti con tanta foga che il braccio resta molle come un budino."
    ],
    "male": [
     "I briganti prendono la resa di {A} sul serio e scortano tutti fino al portone di casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} alza la bandierina: lui crede di aver vinto e vola via a festeggiare.",
     "{A} sventola la bandierina e il drago, gentiluomo, si siede a fare pace e poi riparte."
    ],
    "perde": [
     "Il drago vuole la bandierina di {A} per soffiarsi il naso. La strada davanti ora è sgombra."
    ],
    "ferito": [
     "La fiammata annerisce la bandierina: {A} continua starnutendo cenere."
    ],
    "male": [
     "{A} sventola bianco e il drago accetta la resa con grande sportività. Fine della spedizione."
    ]
   },
   "finale": [
    "{A} agita la bandierina: il drago, convinto di aver vinto, si addormenta accanto al forziere aperto.",
    "Il drago firma la pace sotto la bandierina di {A} senza leggere le clausole: il tesoro cambia casa."
   ]
  },
  "Uovo Sodo": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti hanno fame: {A} taglia l'uovo in sette spicchi e li mette tutti d'accordo.",
     "{A} fa rotolare l'uovo sodo sul sentiero: i briganti lo inseguono convinti che sia un tesoro."
    ],
    "perde": [
     "Il brigante più goloso si mangia l'uovo di {A} in un boccone e, sazio, dorme. La strada è libera."
    ],
    "ferito": [
     "{A} batte l'uovo sulla fronte per sbucciarlo davanti ai briganti: bernoccolo a forma d'uovo."
    ],
    "male": [
     "I briganti preparano una frittata per tutti: {A} mangia, sbadiglia e torna al villaggio."
    ]
   },
   "drago": {
    "ok": [
     "Il drago vede l'uovo di {A}, lo crede un fratellino e si mette a covarlo lontano da qui.",
     "{A} offre l'uovo sodo al drago: lui cerca il sale, non lo trova e se ne va a comprarlo."
    ],
    "perde": [
     "Il drago mette l'uovo di {A} nel nido, sperando che si schiuda. Si riparte con un pensiero in meno."
    ],
    "ferito": [
     "La fiammata fa esplodere l'uovo e un pezzo di guscio centra il naso di {A}: che starnuti!"
    ],
    "male": [
     "Il drago scambia l'uovo di {A} per il suo e chiama la mamma: meglio sgattaiolare a casa."
    ]
   },
   "finale": [
    "Il drago cova l'oro da secoli: {A} infila l'uovo in mezzo e lui cova quello, lasciando il resto.",
    "{A} fa girare l'uovo sul forziere: il drago lo guarda ipnotizzato e il tesoro cambia casa."
   ]
  },
  "Molla del Materasso": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti sbarrano il sentiero: {A} mette sotto i piedi la molla e li salta tutti in un boing.",
     "La molla di {A} scatta di colpo: BOING! I briganti credono a un mostro di lamiera e scappano."
    ],
    "perde": [
     "La molla di {A} scatta nel materasso dei briganti: se la tengono. Si riparte coi propri piedi."
    ],
    "ferito": [
     "{A} tende la molla contro i briganti e la lascia troppo presto: scatta sulla fronte."
    ],
    "male": [
     "La molla lancia {A} oltre i briganti nella direzione sbagliata: atterraggio nel proprio letto."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende e {A} fa dondolare la molla: lui la fissa su e giù finché gli gira la testa e sbanda via.",
     "La fiammata arriva: {A} salta con la molla sopra le nuvole di fumo e il drago, a corto di fiato, cambia rotta."
    ],
    "perde": [
     "Il drago tiene la molla di {A} per il suo letto di monete, che cigolava da anni. Si continua a piedi."
    ],
    "ferito": [
     "La molla scatta per il caldo della fiammata e colpisce {A} sul mento: un bel livido."
    ],
    "male": [
     "La molla lancia {A} su un covone del villaggio: il drago saluta con la zampa e il viaggio è chiuso."
    ]
   },
   "finale": [
    "{A} mette la molla sotto il sedere del drago che dorme: salta fino al soffitto e lascia tutto l'oro.",
    "{A} fa rimbalzare il forziere fuori dalla grotta con la molla: il drago resta a guardare, muto."
   ]
  },
  "Naso Finto": {
   "tag": "",
   "briganti": {
    "ok": [
     "«La borsa!» {A} si mette il naso finto: il capo lo scambia per suo cugino e abbraccia tutti.",
     "Il naso finto di {A} fa pernacchie a ogni respiro: i briganti si piegano dalle risate."
    ],
    "perde": [
     "Il brigante mascherato prende il naso di {A} per andare alla festa in incognito. Si passa senza maschera."
    ],
    "ferito": [
     "{A} si tira il naso finto davanti ai briganti con troppo slancio: l'elastico schiocca sulle guance."
    ],
    "male": [
     "I briganti vogliono un pagliaccio per la festa: {A} fa lo spettacolo e, finito, si va a dormire a casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} mette il naso finto e lui pensa di vedere un drago bambino. Saluta e va.",
     "{A} infila il naso finto al drago: si guarda in una pozza, scoppia a ridere e vola via."
    ],
    "perde": [
     "Il drago vuole il naso finto di {A} per il carnevale dei draghi. Consegnato, si tira dritto."
    ],
    "ferito": [
     "La fiammata scioglie il naso finto: a {A} resta quello vero, caldo e rosso come un pomodoro."
    ],
    "male": [
     "Il drago scrittura {A} per il compleanno del nipote: si va in paese a comprare palloncini. Fine."
    ]
   },
   "finale": [
    "{A} si mette il naso finto: il drago ride fino a soffocare e, senza fiato, consegna il forziere.",
    "Il drago vuole il naso finto più di ogni cosa al mondo: {A} glielo dà in cambio di tutto il tesoro."
   ]
  },
  "Carota": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti hanno un asino testardo: {A} gli mostra la carota e l'asino porta via tutta la banda.",
     "«La borsa!» {A} sgranocchia la carota con molta calma: i briganti si stupiscono e fanno largo."
    ],
    "perde": [
     "Il coniglio del brigante ruba la carota di {A} e scappa: tutta la banda gli corre dietro."
    ],
    "ferito": [
     "{A} punta la carota come una spada contro i briganti e ci morde sopra: un dente scheggiato."
    ],
    "male": [
     "I briganti vegetariani offrono a {A} minestra di carote: tre ciotole dopo, dei draghi non importa più."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} gli infila la carota sul muso come a un pupazzo di neve. Lui ride e vola via.",
     "Il drago, che odia la verdura, assaggia la carota di {A}, fa una smorfia e vola a sciacquarsi."
    ],
    "perde": [
     "Il drago trova buonissima la carota di {A} e se la tiene per merenda. Si prosegue a pancia vuota."
    ],
    "ferito": [
     "La fiammata cuoce la carota in mano a {A}: dita bollenti e un bel profumo di stufato."
    ],
    "male": [
     "Il drago vuole un intero orto di carote: {A} va a seminarlo al villaggio, e la tana può aspettare."
    ]
   },
   "finale": [
    "Il drago non ha mai assaggiato una carota: {A} gliela dà e lui, incantato, scambia l'oro per un orto.",
    "{A} lancia la carota in fondo al corridoio: il drago la insegue e il forziere è tutto libero."
   ]
  },
  "Spago": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} tira lo spago fra due alberi: i briganti inciampano in fila e si arrendono con garbo.",
     "I briganti hanno i calzoni che cadono: {A} li lega con lo spago. In cambio, via libera fino al bosco."
    ],
    "perde": [
     "Il brigante che incarta regali scappa con lo spago di {A}. La banda lo rincorre, ed è un bel vantaggio."
    ],
    "ferito": [
     "{A} lega i briganti con lo spago e nel nodo ci finisce pure un pollice: gonfio come una prugna."
    ],
    "male": [
     "Lo spago avvolge {A} come un salame: i briganti lasciano il pacco sulla porta di casa."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} fa volare un aquilone di spago e lui lo insegue come un bambino.",
     "{A} lega lo spago a un dente del drago e a una roccia: lui, spaventato dal dentista, vola via."
    ],
    "perde": [
     "Il drago si porta via lo spago di {A} per legarsi un promemoria al dito. Si continua senza."
    ],
    "ferito": [
     "Lo spago brucia alla fiammata: a {A} resta un segno rosso intorno al polso."
    ],
    "male": [
     "La coda del drago si impiglia nello spago e trascina {A} fino all'orto di casa. Basta draghi."
    ]
   },
   "finale": [
    "{A} lega con lo spago le ali del drago che russa: al risveglio non può volare e paga.",
    "{A} tende lo spago: il drago ruzzola in un cesto di mele e, mentre fa merenda, il tesoro cambia padrone."
   ]
  },
  "Cubetto di Ghiaccio": {
   "tag": "",
   "briganti": {
    "ok": [
     "Caldo tremendo: {A} offre il cubetto di ghiaccio al capo brigante, che cede la strada dalla gioia.",
     "Il ghiaccio di {A} scivola nel colletto del capo brigante: balla e strilla, e tutti ridono."
    ],
    "perde": [
     "Il cubetto si scioglie in mano al capo dei briganti, che resta a fissare la pozzanghera. {A} sguscia via."
    ],
    "ferito": [
     "{A} stringe il cubetto per minacciare i briganti: si passa oltre con la mano intorpidita."
    ],
    "male": [
     "Sul ghiaccio sciolto {A} scivola per tutta la valle fino a casa, e di risalire non se ne parla."
    ]
   },
   "drago": {
    "ok": [
     "Il drago ha la gola bruciata: {A} gli lancia il cubetto e lui, rinfrescato, va a dormire.",
     "Il cubetto di {A} finisce nella narice del drago: PSSS! Il fuoco si spegne e lui torna indietro."
    ],
    "perde": [
     "Il drago scalda il cubetto di {A}, lo trasforma in tisana e se la beve. Poco male, si riparte."
    ],
    "ferito": [
     "La fiammata scioglie il cubetto in faccia a {A}: resta un raffreddore di quelli buoni."
    ],
    "male": [
     "Il drago scioglie il ghiaccio e {A}, senz'altra idea, segue il rivolo fino al pozzo del villaggio."
    ]
   },
   "finale": [
    "Il drago ha il singhiozzo di fuoco: {A} gli dà il cubetto, lui guarisce e paga con il tesoro.",
    "{A} fa scivolare il cubetto sotto il drago che dorme: salta via gridando e lascia il forziere."
   ]
  },
  "Mappa Arrotolata": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti si sono persi: {A} srotola la mappa, mostra la via della cena e loro lasciano passare.",
     "«La borsa!» {A} apre la mappa e indica un tesoro finto: la banda parte di corsa nel verso opposto."
    ],
    "perde": [
     "I briganti non vogliono più perdersi: {A} lascia loro la mappa e va a memoria."
    ],
    "ferito": [
     "{A} srotola la mappa sui briganti, che scappano: il bordo di carta graffia il pollice."
    ],
    "male": [
     "I briganti leggono la mappa di {A} al contrario e giurano che la tana è il villaggio. Ci si va."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} gli mostra sulla mappa una vacanza alle terme e lui prende il volo.",
     "{A} usa la mappa arrotolata come cannocchiale: il drago si crede spiato e se la svigna."
    ],
    "perde": [
     "Il drago trova sulla mappa di {A} un laghetto mai visto: la prende e parte. La via è libera."
    ],
    "ferito": [
     "La mappa prende fuoco in mano a {A}: dita annerite e un naso pieno di fumo."
    ],
    "male": [
     "Il drago si mangia la mappa di {A}: l'unica strada che si ricorda è quella di casa."
    ]
   },
   "finale": [
    "La mappa segna una porta segreta: {A} entra di lì e porta via l'oro mentre il drago guarda davanti.",
    "{A} mostra al drago una mappa di tesori più grandi: lui parte a cercarli e lascia quello che ha."
   ]
  },
  "Occhiali da Lettura": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} si mette gli occhiali e legge ai briganti il regolamento delle rapine: hanno sbagliato tutto.",
     "I briganti non vedono più nel buio: {A} presta gli occhiali e il capo scopre che ha rapinato la zia."
    ],
    "perde": [
     "Il capo brigante prova gli occhiali di {A}, rivede le proprie monete e non li toglie più per guardarle meglio."
    ],
    "ferito": [
     "{A} fa lampeggiare gli occhiali al sole: i briganti scappano, ma resta un naso bruciacchiato."
    ],
    "male": [
     "Senza occhiali {A} scambia un brigante per la zia e va con lui a cena: la caccia finisce al dolce."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} gli prova gli occhiali: lui scorge una pecora lontanissima e corre a salutarla.",
     "{A} legge con gli occhiali un cartello «Vietato ai draghi»: lui è molto ligio e riparte."
    ],
    "perde": [
     "Il drago è presbite da secoli: si tiene gli occhiali di {A} e legge il giornale. La via resta aperta."
    ],
    "ferito": [
     "La fiammata appanna gli occhiali: {A} inciampa in un sasso e si graffia il ginocchio."
    ],
    "male": [
     "Il drago prende occhiali e mappa: {A} torna a casa a tentoni, tenendosi ai cespugli."
    ]
   },
   "finale": [
    "Il drago non legge da un secolo: con gli occhiali di {A} scopre di avere debiti e paga con l'oro.",
    "{A} dà gli occhiali al drago: si scopre le squame sporche, corre a lavarsi e lascia il tesoro."
   ]
  },
  "Saponetta": {
   "tag": "",
   "briganti": {
    "ok": [
     "I briganti non si lavano da un mese: {A} lancia la saponetta e loro corrono al fiume a usarla.",
     "La saponetta di {A} scivola sotto lo stivale del capo: tutti giù come birilli sul prato."
    ],
    "perde": [
     "Il brigante che va al ballo si prende la saponetta di {A} e sparisce nella schiuma, profumatissimo."
    ],
    "ferito": [
     "{A} lancia la saponetta ai briganti, ma scivola sulla schiuma: un bel livido sul sedere."
    ],
    "male": [
     "I briganti vogliono un bagno collettivo: {A} li accompagna al lavatoio del villaggio e ci resta."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} fa mille bolle di sapone e lui le scoppia una ad una fino a valle.",
     "La saponetta di {A} finisce in bocca al drago: invece del fuoco escono bolle e scappa imbarazzato."
    ],
    "perde": [
     "Il drago si porta la saponetta di {A} al torrente per farsi il bagno. Si prosegue senza fretta."
    ],
    "ferito": [
     "La fiammata scioglie la saponetta: a {A} brucia un occhio pieno di schiuma."
    ],
    "male": [
     "La saponetta scivola di mano: {A} la insegue fino al lavatoio del paese. La caccia è finita."
    ]
   },
   "finale": [
    "{A} strofina la saponetta sul pavimento della tana: il drago scivola fuori e il forziere resta solo.",
    "{A} fa il bagno al drago: così profumato si vergogna di tenere l'oro sporco e lo regala."
   ]
  },
  "Trottola": {
   "tag": "",
   "briganti": {
    "ok": [
     "{A} fa girare la trottola in mezzo alla strada: i briganti si fermano a scommettere e non badano a nessuno.",
     "La trottola di {A} gira e gira: i briganti la seguono con la testa finché cascano a terra."
    ],
    "perde": [
     "Il figlio del capo brigante smette di piangere con la trottola di {A}: se la tiene e la banda ringrazia."
    ],
    "ferito": [
     "{A} tira il filo della trottola contro i briganti: la corda sfrega il polso, che ora pizzica."
    ],
    "male": [
     "{A} e i briganti organizzano il torneo di trottole: dura fino al buio, e di draghi non parla più nessuno."
    ]
   },
   "drago": {
    "ok": [
     "Il drago scende: {A} fa girare la trottola, lui la guarda fisso, si avvita nell'aria e sparisce.",
     "La trottola di {A} fa un fischio acuto: il drago, delicato di orecchie, scappa."
    ],
    "perde": [
     "Il drago vuole farsi girare sulla pancia la trottola di {A}: si addormenta così, e la via è sgombra."
    ],
    "ferito": [
     "La trottola salta nella fiammata e rimbalza su {A}: un bel segno rotondo sulla guancia."
    ],
    "male": [
     "La trottola rotola giù verso il villaggio e {A} la segue: la spedizione finisce in piazza."
    ]
   },
   "finale": [
    "{A} fa girare la trottola sul naso del drago: lui incrocia gli occhi, casca e molla l'oro.",
    "Il drago non riesce a far girare la trottola: {A} gli insegna e il prezzo della lezione è il tesoro."
   ]
  },
  "Cavallo da Guerra": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La banda attacca, il cavallo da guerra la scambia per la carica e {A} parte tra gli applausi.",
     "Si parte! Il cavallo da guerra si inchina alla nonna in prima fila, e {A} fa un figurone."
    ],
    "perde": [
     "Il cavallo da guerra sente il tamburo, si arruola nella banda e lascia {A} con le sole gambe."
    ],
    "ferito": [
     "Suona la tromba, il cavallo da guerra scatta e {A} lascia la piazza con le gambe per aria. ¦ Che schiena."
    ]
   },
   "palude": {
    "ok": [
     "Il cavallo da guerra scambia la palude per un nemico, la carica e il fango si apre davanti a {A}.",
     "La nebbia confonde {A}, ma il cavallo da guerra marcia al passo di parata e sbuca sulla riva."
    ],
    "perde": [
     "Il cavallo da guerra infanga l'armatura nuova, si offende e torna in stalla. {A} va avanti a stivali."
    ],
    "ferito": [
     "In mezzo alla palude il cavallo da guerra si impenna davanti a una rana e {A} fa un tuffo di schiena."
    ],
    "male": [
     "Il cavallo da guerra non fugge mai, tranne dalle rane. Galoppa fino a casa con {A} in sella."
    ]
   }
  },
  "Unicorno": {
   "tag": "",
   "partenza": {
    "ok": [
     "La banda saluta e l'unicorno risponde con un arcobaleno dal corno. {A} parte sotto l'arco.",
     "Una bimba piange per i saluti: l'unicorno le fa toccare il corno e {A} parte tra i «che bello»."
    ],
    "perde": [
     "L'unicorno si specchia nella tuba della banda e non si muove più. {A} parte senza di lui."
    ],
    "ferito": [
     "Per salutare la piazza l'unicorno scrolla la criniera: {A} parte con i brillantini negli occhi."
    ]
   },
   "palude": {
    "ok": [
     "Il corno dell'unicorno tocca l'acqua marcia e la fa limpida. {A} vede dove mettere gli zoccoli.",
     "Nella nebbia una rana cerca gli occhiali: il corno dell'unicorno fa lume e {A} glieli ritrova."
    ],
    "perde": [
     "Uno schizzo di fango sporca l'unicorno, che corre a farsi il bagno. A {A} restano i buoni stivali."
    ],
    "ferito": [
     "L'unicorno salta il fango senza avvisare: {A} atterra di sedere e cammina a gambe larghe."
    ],
    "male": [
     "L'unicorno guarda il fango, guarda {A} e gira il corno verso casa. La caccia finisce qui."
    ]
   }
  },
  "Grifone": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Tutto il villaggio saluta, il grifone apre le ali e {A} fa due giri d'onore sopra il campanile.",
     "Suona la banda, il grifone fa il ruggito dell'aquila e del leone insieme: {A} parte da star."
    ],
    "perde": [
     "Il grifone si innamora del gallo di ferro sul campanile e non scende più. {A} fa ciao col naso in su."
    ],
    "ferito": [
     "Il grifone decolla in mezzo alla piazza e {A}, per salutare, si prende il gallo di ferro in fronte."
    ]
   },
   "palude": {
    "ok": [
     "Palude sotto, cielo sopra: il grifone sorvola tutto e {A} saluta le rane dall'alto.",
     "Il grifone ha le zampe da gatto e odia bagnarsi: vola così alto che {A} arriva senza uno schizzo."
    ],
    "perde": [
     "Il grifone tocca il fango con una zampa, fa la faccia schifata e vola via senza {A}."
    ],
    "ferito": [
     "Nella nebbia il grifone vola raso alle canne e {A} si ritrova con mezza palude in bocca."
    ],
    "male": [
     "La nebbia è fitta, il grifone ritrova solo la strada di casa. {A} atterra in piazza: caccia finita."
    ]
   }
  },
  "Pegaso": {
   "tag": "",
   "partenza": {
    "ok": [
     "Tutto il villaggio saluta col naso in su: Pegaso fa due giri sulla piazza e {A} parte tra i cappelli.",
     "La nonna del fornaio non ha mai volato: Pegaso le fa fare un giro e {A} parte con un sacco di panini."
    ],
    "perde": [
     "La banda suona i piatti, Pegaso si spaventa e vola via. {A} si incammina fischiettando."
    ],
    "ferito": [
     "Pegaso apre le ali in piena piazza e una piuma finisce nel naso di {A}: parte starnutendo."
    ]
   },
   "palude": {
    "ok": [
     "Sotto ci sono fango e rane: Pegaso apre le ali e {A} attraversa la palude senza sporcare una scarpa.",
     "Nella nebbia un anatroccolo resta nel fango: Pegaso plana, {A} lo raccoglie e lo porta dalla mamma."
    ],
    "perde": [
     "Sulla palude passa uno stormo di cigni: Pegaso posa {A} sull'altra riva e va via con loro."
    ],
    "ferito": [
     "Pegaso vola raso sul fango e {A} prende in faccia tutte le canne: esce col naso a patata."
    ],
    "male": [
     "Nella nebbia Pegaso perde la rotta e atterra davanti alla stalla di casa: {A} smette lì la caccia."
    ]
   }
  },
  "Lupo Gigante": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La banda suona, il lupo gigante ulula a tempo e tutta la piazza canta con {A} in groppa.",
     "Si parte! I bambini chiedono un giro e il lupo gigante si accuccia: {A} aspetta, è la fila dei saluti."
    ],
    "perde": [
     "Il lupo gigante scopre il banco delle salsicce, si fa nominare guardiano e {A} si arrangia con le gambe."
    ],
    "ferito": [
     "Il lupo gigante si gratta un orecchio durante i saluti e {A} finisce a capofitto nella grancassa."
    ]
   },
   "palude": {
    "ok": [
     "La palude confonde tutti, ma il lupo gigante annusa il sentiero asciutto: neanche uno schizzo per {A}.",
     "Nella nebbia il lupo gigante ulula, le rane fanno silenzio e si vede l'uscita. {A} ringrazia."
    ],
    "perde": [
     "Il lupo gigante trova la luna riflessa in palude e resta a cantarle. {A} le augura la buonanotte."
    ],
    "ferito": [
     "Fuori dalla palude il lupo gigante si scrolla e {A} riceve in faccia tutto il fango. ¦ Tutto."
    ],
    "male": [
     "Il lupo gigante non vuole bagnarsi la coda, fa dietrofront e riporta {A} a casa per cena."
    ]
   }
  },
  "Orso con la Sella": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La banda attacca, l'orso si alza in piedi e balla. {A} parte dall'alto della sella tra le risate.",
     "Un bimbo regala all'orso il suo vasetto di miele: l'orso lo abbraccia e {A} parte con tutti in lacrime."
    ],
    "perde": [
     "Al banco del miele l'orso si siede e non si alza più. {A} parte con un vasetto in tasca e basta."
    ],
    "ferito": [
     "L'orso saluta il villaggio con un abbraccio e c'è dentro anche {A}: parte con le costole strizzate."
    ]
   },
   "palude": {
    "ok": [
     "Il fango arriva alla pancia dell'orso, che va avanti come in un prato. {A} in sella non bagna un calzino.",
     "Nella nebbia {A} trema dal freddo: l'orso fa una tana di canne e scalda tutto col suo pancione."
    ],
    "perde": [
     "Nel fango l'orso trova un tronco comodo, sbadiglia e va in letargo. A {A} tocca sguazzare da sé."
    ],
    "ferito": [
     "Appena fuori dal fango l'orso si scrolla come un cane: {A} vola in un cespuglio di ortiche."
    ],
    "male": [
     "L'orso sente nella nebbia odore di casa e torna indietro di corsa: la caccia di {A} finisce in cucina."
    ]
   }
  },
  "Cervo Reale": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il villaggio lancia fiori, il cervo reale li prende sulle corna e {A} parte sotto un giardino.",
     "Si parte! Il cervo reale fa un inchino così elegante che il sindaco si toglie il cappello davanti a {A}."
    ],
    "perde": [
     "Il re riconosce in piazza il suo cervo di corte e se lo riprende. A {A} resta il fiocco di ricordo."
    ],
    "ferito": [
     "Durante i saluti il cervo reale alza la testa di scatto e {A} si prende un corno nel naso."
    ]
   },
   "palude": {
    "ok": [
     "Il cervo reale attraversa la palude alzando le zampe come a un ballo di corte, e {A} non si macchia.",
     "Nella nebbia il cervo reale tiene le corna alte: ci si appendono le lucciole e {A} vede la strada."
    ],
    "perde": [
     "Il cervo reale si specchia nella palude, si piace un mondo e non si muove più. {A} lo saluta."
    ],
    "ferito": [
     "Il cervo reale passa sotto i salici della palude e {A} esce con un nido di cornacchie in testa."
    ],
    "male": [
     "Sua Altezza il cervo reale non mette zampa nel fango. Volta la schiena e porta {A} a casa."
    ]
   }
  },
  "Tigre Bianca": {
   "tag": "",
   "partenza": {
    "ok": [
     "La piazza ha un po' paura: la tigre bianca fa le fusa e {A} parte tra le carezze dei bambini.",
     "Il gattino del villaggio si mette davanti alla tigre: lei lo lecca in testa e {A} parte tra gli «ooh»."
    ],
    "perde": [
     "La tigre bianca vede il gomitolo della sarta e gli corre dietro. {A} ride e parte senza."
    ],
    "ferito": [
     "Mentre la banda suona, la tigre dà a {A} una leccata d'affetto: lingua ruvida, guancia rossa per un giorno."
    ]
   },
   "palude": {
    "ok": [
     "Nel fango le rane fanno un baccano: la tigre soffia una volta sola e {A} passa nel silenzio.",
     "La nebbia è fitta: la tigre vede al buio come un gatto e {A} esce senza bagnarsi nemmeno i lacci."
    ],
    "perde": [
     "La tigre bianca diventa marrone di fango e, offesa, va a lavarsi al fiume. {A} non la aspetta."
    ],
    "ferito": [
     "La tigre salta da una zolla all'altra: {A} batte il mento a ogni salto e parla coi denti stretti."
    ],
    "male": [
     "La tigre non vuole bagnarsi le zampe e fa dietrofront: {A} finisce la caccia sul divano."
    ]
   }
  },
  "Tappeto Volante": {
   "tag": "",
   "partenza": {
    "ok": [
     "La piazza saluta, il tappeto volante si srotola davanti a tutti e {A} decolla come in una fiaba.",
     "Si parte! Il tappeto volante fa ciao con le frange a {A} e a tutto il villaggio. ¦ Poi decolla."
    ],
    "perde": [
     "La lavandaia vede il tappeto volante, dice che è sporco e lo mette a bagno. {A} sbuffa e cammina."
    ],
    "ferito": [
     "Il tappeto volante parte di scatto tra i saluti e {A} se ne va in forma di involtino."
    ]
   },
   "palude": {
    "ok": [
     "Il tappeto volante scivola sopra la palude e {A} fa merenda a gambe incrociate, sopra il fango.",
     "Nella nebbia il tappeto volante caccia le zanzare a colpi di frange. {A} attraversa senza un morso."
    ],
    "perde": [
     "Una frangia del tappeto volante tocca il fango: offeso, se ne torna in Oriente e pianta {A} lì."
    ],
    "ferito": [
     "Il tappeto volante vola così basso che {A} porta via mezza palude col fondo dei calzoni."
    ],
    "male": [
     "Sopra la palude il tappeto volante prende la corrente sbagliata e scarica {A} sul divano di casa."
    ]
   }
  },
  "Cavallo del Re": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il cavallo del re fa il passo da parata: la piazza si inchina e {A} si gode l'inchino.",
     "Un vecchio soldato saluta il cavallo del re: lui piega il ginocchio e {A} gli stringe la mano."
    ],
    "perde": [
     "Due guardie vogliono il cavallo del re per la parata di oggi. A {A} resta la ricevuta."
    ],
    "ferito": [
     "Il cavallo del re saluta la folla impennandosi: {A} batte la testa sull'insegna del panettiere."
    ]
   },
   "palude": {
    "ok": [
     "Le rane riconoscono il cavallo del re, si spostano in fila e {A} attraversa come in corteo.",
     "Nel fango una vecchina ha il carretto fermo: il cavallo del re tira e {A} riceve un sacco di biscotti."
    ],
    "perde": [
     "Il cavallo del re non tocca fango senza tappeto rosso e volta le spalle. {A} si tira su i calzoni."
    ],
    "ferito": [
     "Il cavallo del re cammina a testa alta e non vede il ramo basso: {A} lo prende in piena fronte."
    ],
    "male": [
     "Alla palude il cavallo del re torna alla reggia con {A} sopra, e il re offre a tutti il tè."
    ]
   }
  },
  "Drago Buono": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La banda suona, il drago buono accende con un soffio i fuochi d'artificio e {A} parte in festa.",
     "Si parte! Il drago buono tosta il pane per tutta la piazza e {A} riceve la prima fetta del villaggio."
    ],
    "perde": [
     "Il drago buono si offre di scaldare i bagni del villaggio e resta lì. {A} si lava, poi parte."
    ],
    "ferito": [
     "Il drago buono si commuove ai saluti, starnutisce una fiammella e {A} parte con la frangia arrostita."
    ]
   },
   "palude": {
    "ok": [
     "Il drago buono soffia caldo sulla palude, il fango si fa mattone e {A} attraversa come in cortile.",
     "Nella nebbia il drago buono fa la fiammella come un fanale, e le rane seguono {A} in processione."
    ],
    "perde": [
     "Il drago buono trova delle rane infreddolite e resta a scaldarle col fiato. {A} fa strada da sé."
    ],
    "ferito": [
     "Il drago buono scalda la palude come una vasca e {A} ne esce color gambero bollito."
    ],
    "male": [
     "La palude spegne il fuoco al drago buono, che si raffredda. {A} lo riporta a casa a fare i fumenti."
    ]
   }
  },
  "Aquila Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "L'aquila gigante afferra {A} per la cintura e sale: il villaggio saluta un puntino felice.",
     "Al sindaco vola via il cappello: l'aquila lo riprende al volo e {A} si prende i complimenti."
    ],
    "perde": [
     "L'aquila vede il banco del pesce e va a fare la spesa. {A} aspetta un bel po', poi si incammina."
    ],
    "ferito": [
     "L'aquila decolla radente alla piazza: {A} parte con il bucato della lavandaia in testa."
    ]
   },
   "palude": {
    "ok": [
     "Dall'alto l'aquila vede l'unico sentiero asciutto in tutta la palude e ci posa {A} con delicatezza.",
     "Una rana vuole vedere il mondo: l'aquila la porta su con {A} e poi la rimette giù, felice."
    ],
    "perde": [
     "Nella nebbia l'aquila trova un nido di uova sole e resta a covarle. {A} le augura buona fortuna."
    ],
    "ferito": [
     "L'aquila molla {A} un metro troppo presto: atterraggio nel fango e caviglia che fa «cic»."
    ],
    "male": [
     "L'aquila scambia la nebbia per sera e riporta {A} a dormire nel nido, proprio sul tetto di casa."
    ]
   }
  },
  "Elefante da Battaglia": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La banda stona e l'elefante da battaglia la dirige con la proboscide: {A} parte con un concerto.",
     "Si parte! L'elefante da battaglia solleva la nonna per baciare {A}, e la piazza va in delirio."
    ],
    "perde": [
     "In piazza l'elefante da battaglia vede un topolino e corre nel pagliaio. {A} non riesce a tirarlo fuori."
    ],
    "ferito": [
     "L'elefante da battaglia barrisce per salutare e {A}, proprio lì sopra, parte con le orecchie che fischiano."
    ]
   },
   "palude": {
    "ok": [
     "La palude è fonda, ma l'elefante da battaglia tiene la proboscide fuori e {A} sta sulla torretta.",
     "L'elefante da battaglia beve mezza palude, la spruzza lontano e porta {A} sul fondo secco."
    ],
    "perde": [
     "Per l'elefante da battaglia il fango è un trattamento di bellezza: resta in posa. {A} non aspetta."
    ],
    "ferito": [
     "L'elefante da battaglia si fa la doccia col fango e {A}, lì sopra, la fa insieme a lui."
    ],
    "male": [
     "L'elefante da battaglia annusa la palude, si gira e marcia fino al pagliaio di casa. Con {A} sopra."
    ]
   }
  },
  "Carro Trainato da Leoni": {
   "tag": "r",
   "partenza": {
    "ok": [
     "I leoni ruggiscono più forte della banda: il villaggio tace e {A} fa il discorso di addio.",
     "La maestra ha sempre sognato di pettinare un leone: {A} glielo concede e parte coi leoni con le trecce."
    ],
    "perde": [
     "I leoni trovano un tappeto al sole e si addormentano. {A} lascia il carro in piazza, in punta di piedi."
    ],
    "ferito": [
     "I leoni partono tutti insieme di scatto: {A} batte il sedere così forte che viaggia in piedi."
    ]
   },
   "palude": {
    "ok": [
     "Nel fango il carro si ferma: {A} sventola una salsiccia e i leoni lo tirano fuori in un balzo.",
     "Un gattino è fermo su una zolla nella nebbia: i leoni lo adottano e {A} attraversa con sei felini."
    ],
    "perde": [
     "Il carro affonda fino ai mozzi e i leoni, stufi, se ne vanno a caccia di rane. {A} scavalca le ruote."
    ],
    "ferito": [
     "Un leone si scrolla la criniera piena di fango proprio in faccia a {A}: un occhio resta chiuso."
    ],
    "male": [
     "I leoni non vogliono fango tra le unghie: girano il carro e {A} si gode il passaggio fino in piazza."
    ]
   }
  },
  "Puledro Nero Velocissimo": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il sindaco dice «pronti» e il puledro nero è già partito: {A} saluta il villaggio dalla collina.",
     "La banda attacca, il puledro nero fa tre giri della piazza in un secondo e {A} saluta tre volte."
    ],
    "perde": [
     "Il puledro nero parte prima che {A} salga in sella ed è già oltre i monti. ¦ Ha vinto lui."
    ],
    "ferito": [
     "Il puledro nero scatta così forte che le guance di {A} restano piegate all'indietro."
    ]
   },
   "palude": {
    "ok": [
     "Il puledro nero corre così veloce che il fango non fa in tempo a tirare giù né lui né {A}.",
     "La nebbia è fitta, ma il puledro nero la buca come un fulmine e {A} arriva coi capelli al vento."
    ],
    "perde": [
     "Il puledro nero sente odore di fieno, schizza via dalla palude e non torna più da {A}."
    ],
    "ferito": [
     "Il puledro nero frena secco davanti a una rana e {A} fa il resto della palude volando."
    ],
    "male": [
     "Il puledro nero fa il giro della palude così in fretta che finisce a casa. {A} scende e resta a cena."
    ]
   }
  },
  "Bisonte": {
   "tag": "",
   "partenza": {
    "ok": [
     "La piazza è stipata: il bisonte fa un passo, la folla si apre e {A} parte senza chiedere permesso.",
     "I bambini hanno freddo: il bisonte li lascia infilare le mani nel suo pelo. {A} parte dopo la merenda."
    ],
    "perde": [
     "La banda ha un tamburo rosso: il bisonte lo insegue fino al fiume. {A} parte con le proprie scarpe."
    ],
    "ferito": [
     "Il bisonte parte a testa bassa sotto lo striscione: {A} se lo ritrova appiccicato in faccia."
    ]
   },
   "palude": {
    "ok": [
     "Il bisonte entra nel fango come un aratro e lascia dietro una strada. {A} arriva di là senza una macchia.",
     "Cala la nebbia e fa gelo: {A} dorme nel pelo del bisonte come in un piumone e al mattino è fuori."
    ],
    "perde": [
     "Il fango fa al bisonte il massaggio della vita e da lì non si muove. {A} gli lascia un bacio e va."
    ],
    "ferito": [
     "Il bisonte carica un ronzio nella nebbia: era un alveare. {A} esce con il naso tondo come un fico."
    ],
    "male": [
     "Il bisonte decide che la palude è brutta e marcia dritto fino in piazza, dove {A} chiede da bere."
    ]
   }
  },
  "Rinoceronte Corazzato": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La banda saluta, il rinoceronte corazzato batte il tempo col piede e {A} fa ballare tutto il villaggio.",
     "Si parte! I bambini lucidano la corazza del rinoceronte e {A} parte su uno specchio che brilla."
    ],
    "perde": [
     "Il rinoceronte corazzato trova in piazza il palo perfetto per grattarsi. {A} parte senza di lui."
    ],
    "ferito": [
     "Il rinoceronte corazzato non abbassa la testa sotto l'arco di fiori: {A} parte con l'arco addosso."
    ]
   },
   "palude": {
    "ok": [
     "La palude tira giù il rinoceronte corazzato, ma lui cammina sul fondo e {A} resta in cima, all'aria.",
     "Nella nebbia il rinoceronte corazzato sfonda i canneti a testa bassa e lascia un viale dietro a {A}."
    ],
    "perde": [
     "La corazza fa glu glu, il rinoceronte resta a fare il bagno e {A} usa la sua schiena come ponte."
    ],
    "ferito": [
     "Il rinoceronte corazzato sguazza nel fango e {A} si prende uno schizzo che dura fino a sera."
    ],
    "male": [
     "Il rinoceronte corazzato ama il fango e non si muove più. {A} si annoia e rientra al villaggio."
    ]
   }
  },
  "Carrozza della Regina": {
   "tag": "",
   "partenza": {
    "ok": [
     "Dal finestrino della carrozza {A} saluta con la manina da regina: la piazza fa l'inchino.",
     "Il nonno non vede niente tra la folla: {A} lo fa sedere sui cuscini della carrozza, in prima fila."
    ],
    "perde": [
     "La regina manda a riprendersi la carrozza in piazza. {A} si tiene un cuscino come ricordo."
    ],
    "ferito": [
     "La portiera d'oro della carrozza si chiude sul dito di {A}, che saluta tutti col dito a salsiccia."
    ]
   },
   "palude": {
    "ok": [
     "Nel fango la carrozza galleggia come un cigno dorato: {A} attraversa bevendo il tè.",
     "Le rane sono fradice: {A} apre la carrozza e le ospita sul velluto fino all'altra riva. ¦ Molto a modo."
    ],
    "perde": [
     "La carrozza della regina sprofonda fino al tetto d'oro. {A} salva un cuscino e nuota fuori."
    ],
    "ferito": [
     "La carrozza si inclina nel fango e il lampadario cade in testa a {A}: un bernoccolo regale."
    ],
    "male": [
     "La carrozza si riempie di rane e {A} torna indietro a lavare i velluti della regina."
    ]
   }
  },
  "Stambecco delle Vette": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il villaggio saluta e lo stambecco salta di tetto in tetto: {A} bacia la zia alla finestra.",
     "Si parte! Lo stambecco delle vette si arrampica sul campanile e {A} suona la campana per tutti."
    ],
    "perde": [
     "Lo stambecco vede le montagne e ci va senza salutare. A {A} tocca il sentiero basso."
    ],
    "ferito": [
     "Lo stambecco sale sul tetto per salutare meglio e {A} scende dal camino, nero di fuliggine."
    ]
   },
   "palude": {
    "ok": [
     "Lo stambecco salta da un sasso all'altro dove gli altri non vedono nulla. {A} arriva senza fango.",
     "Niente rocce in palude? Lo stambecco salta sui ceppi e {A} ride a ogni balzo fino a riva."
    ],
    "perde": [
     "Lo stambecco non sopporta la pianura bagnata: un balzo, ed è sui monti. {A} guada da sé."
    ],
    "ferito": [
     "Lo stambecco salta troppo in alto e {A} prende in testa il ramo più basso della palude."
    ],
    "male": [
     "Nella palude non c'è una cima: lo stambecco risale sul tetto di casa. La caccia di {A} finisce lì."
    ]
   }
  },
  "Cammello del Sultano": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il cammello si inginocchia in piazza su un tappeto di seta: {A} sale in sella come un sultano.",
     "Il cammello porta un bimbo tra le gobbe attorno alla fontana e {A} riceve un bacino in fronte."
    ],
    "perde": [
     "Il sultano aveva prestato il cammello solo per il ritratto. {A} si mette in posa e poi si incammina."
    ],
    "ferito": [
     "Il cammello si alza dalle zampe di dietro: {A} fa una capriola in avanti e parte con la testa che gira."
    ]
   },
   "palude": {
    "ok": [
     "Il cammello ha le zampe lunghe: cammina nel fango guardando le rane dall'alto, con {A} tra le gobbe.",
     "Nella nebbia l'acqua è imbevibile: il cammello divide la sua scorta con {A} e una famiglia di rane."
    ],
    "perde": [
     "Il cammello odia l'umidità: rivuole il deserto e se ne va. A {A} resta la borraccia piena."
    ],
    "ferito": [
     "Il cammello sputa a una rana e la rana si sposta: lo sputo finisce nell'orecchio di {A}."
    ],
    "male": [
     "Il cammello si siede nel fango e non si alza più: {A} aspetta il carro di famiglia e torna a casa."
    ]
   }
  },
  "Mammut": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Il villaggio saluta {A}, e il mammut abbraccia tutti col pelo: mezza piazza sparisce e riappare ridendo.",
     "Si parte, fa un freddo cane! I vecchietti si scaldano sul mammut e {A} parte con la benedizione."
    ],
    "perde": [
     "Il mammut ha caldo, si sdraia nella fontana e fa il lago. {A} parte in canottiera e senza di lui."
    ],
    "ferito": [
     "La banda suona, il mammut scuote il pelo e {A} parte con un gatto e tre chili di paglia in testa."
    ]
   },
   "palude": {
    "ok": [
     "Il pelo del mammut assorbe la palude come una spugna: resta un prato, e {A} ci cammina.",
     "La nebbia è fredda, ma {A} dorme nel pelo del mammut e si sveglia già sull'altra riva."
    ],
    "perde": [
     "Il mammut beve palude come una spugna e resta lì a gocciolare, mentre {A} va. ¦ Fino a primavera."
    ],
    "ferito": [
     "Il mammut si scrolla dopo il fango e {A} si ritrova in cima a un salice, con un rametto nel naso."
    ],
    "male": [
     "Il mammut odia il caldo umido della palude e fa dietrofront verso casa. {A} si gode il fresco."
    ]
   }
  },
  "Ippogrifo": {
   "tag": "",
   "partenza": {
    "ok": [
     "Prima di partire l'ippogrifo vuole un inchino: {A} si inchina, lui ricambia e la piazza va in visibilio.",
     "La bimba del mugnaio offre un biscotto: l'ippogrifo le regala una piuma e {A} parte tra le feste."
    ],
    "perde": [
     "{A} saluta la folla e si scorda di fare l'inchino: l'ippogrifo si offende e vola via da solo."
    ],
    "ferito": [
     "L'ippogrifo scambia il panino di {A} per un omaggio e nel prenderlo pizzica anche il dito."
    ]
   },
   "palude": {
    "ok": [
     "Sul fango l'ippogrifo corre con le ali aperte e tocca appena l'acqua: {A} arriva di là in un lampo.",
     "Una cicogna con l'ala stanca è nel fango: l'ippogrifo la carica dietro a {A} e la porta al nido."
    ],
    "perde": [
     "Una rana fa il verso all'ippogrifo e lui resta a litigare per ore. {A} gli fa ciao con la mano."
    ],
    "ferito": [
     "L'ippogrifo pesca un pesce al volo e lo lancia in sella: {A} lo prende in pieno naso."
    ],
    "male": [
     "L'ippogrifo trova la palude indegna di lui e scarica {A} a casa senza neanche chiedere."
    ]
   }
  },
  "Cinghiale da Battaglia": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Il cinghiale da battaglia grugnisce a tempo con la banda e il villaggio dedica a {A} un coro.",
     "Si parte! Il cinghiale da battaglia fiuta i panini di addio e li porta tutti a {A}, neanche un morso."
    ],
    "perde": [
     "Il cinghiale da battaglia vede il banchetto e si siede a tavola. {A} non riesce più a schiodarlo."
    ],
    "ferito": [
     "Il cinghiale da battaglia si tuffa sul banchetto dei saluti e {A} parte con una torta in faccia."
    ]
   },
   "palude": {
    "ok": [
     "Il cinghiale da battaglia vede il fango, è casa sua: trotta felice e {A} è di là in un lampo.",
     "Tra le canne il cinghiale da battaglia scova radici e funghi: {A} fa la merenda migliore del viaggio."
    ],
    "perde": [
     "Il cinghiale da battaglia trova parenti nel fango e resta a cena. {A} declina l'invito."
    ],
    "ferito": [
     "Il cinghiale da battaglia si rotola di gioia nella palude senza far scendere {A}. ¦ Impanatura completa."
    ],
    "male": [
     "Il cinghiale da battaglia si sdraia nel fango e dichiara ferie. {A} rientra a casa fischiettando."
    ]
   }
  },
  "Slitta con Otto Renne": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Non c'è neve, ma le renne tirano la slitta sui ciottoli con tutti i campanelli. {A} parte come a Natale.",
     "{A} trova nella slitta un sacco di giocattoli e li distribuisce in piazza: si parte tra baci."
    ],
    "perde": [
     "Le renne sentono la campana, pensano sia Natale e partono per le consegne. {A} resta col sacco vuoto e va."
    ],
    "ferito": [
     "La slitta sui ciottoli senza neve fa un baccano: {A} parte con i denti che ballano."
    ]
   },
   "palude": {
    "ok": [
     "La slitta scivola sul fango meglio che sulla neve: le otto renne tirano e {A} attraversa cantando.",
     "Nella nebbia le rane si perdono: la renna col naso lucido fa da faro e {A} le porta tutte a riva."
    ],
    "perde": [
     "Sette renne tirano a destra e una a sinistra: la slitta si spacca nel fango. {A} le lascia litigare."
    ],
    "ferito": [
     "Una renna scivola nel fango e la slitta inchioda: {A} atterra sui campanelli, col segno stampato."
    ],
    "male": [
     "Le renne vedono che non c'è neve, voltano il muso a nord e scaricano {A} davanti a casa: fine."
    ]
   }
  },
  "Pantera Nera": {
   "tag": "",
   "partenza": {
    "ok": [
     "Tra banda e fazzoletti la pantera nera si fa fare i grattini dalla nonna, e {A} parte tra le fusa.",
     "Si parte! La pantera nera salta la fontana in un soffio e {A} atterra davanti alla folla stupita."
    ],
    "perde": [
     "La pantera nera trova un cuscino al sole e si addormenta. Nessuno osa svegliarla, neanche {A}."
    ],
    "ferito": [
     "La pantera nera si spaventa per i piatti della banda e {A} si ritrova in cima al campanile."
    ]
   },
   "palude": {
    "ok": [
     "Nella nebbia la pantera nera accende gli occhi come due lanterne e {A} li segue fino a riva.",
     "La pantera nera salta di tronco in tronco senza un rumore: le rane non se ne accorgono, {A} neanche."
    ],
    "perde": [
     "La pantera nera non si bagna per nessuno: si arrampica su un albero e da lì fa ciao a {A}."
    ],
    "ferito": [
     "La pantera nera cammina sui rami bassi della palude e {A} raccoglie ogni ragnatela con la faccia."
    ],
    "male": [
     "La pantera nera vede la palude, dice di no con la coda e riporta {A} davanti al camino di casa."
    ]
   }
  },
  "Cavallo Fantasma": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il cavallo fantasma passa attraverso la banda, che suona più forte dal brivido. {A} parte tra gli «ooh».",
     "Il cavallo fantasma passa sotto il palco, ritrova il pupazzo di una bimba e {A} si prende un abbraccio."
    ],
    "perde": [
     "Suonano le campane del mattino e il cavallo fantasma sparisce nel nulla. {A} resta con la sella in mano."
    ],
    "ferito": [
     "Il cavallo fantasma è freddo come un ghiacciolo: {A} parte con il singhiozzo e i brividi."
    ]
   },
   "palude": {
    "ok": [
     "Il cavallo fantasma non pesa niente: trotta sopra il fango e {A} arriva di là senza uno schizzo.",
     "Nella nebbia una famiglia di rane ha paura del buio: il cavallo luccica e {A} le accompagna a casa."
    ],
    "perde": [
     "Il cavallo fantasma si confonde col bianco intorno e non si trova più. {A} smette di cercarlo."
    ],
    "ferito": [
     "Il cavallo attraversa un albero secco, {A} no: l'urto lascia un bernoccolo in mezzo alla fronte."
    ],
    "male": [
     "Il cavallo incontra altri fantasmi, si mette a giocare a carte e {A} rientra a casa a piedi."
    ]
   }
  },
  "Stivali delle Sette Leghe": {
   "tag": "",
   "partenza": {
    "ok": [
     "Si parte: un passo con gli stivali e {A} è a sette leghe, con il saluto del sindaco ancora nelle orecchie.",
     "La piazza fa ciao, {A} fa un passo con gli stivali e uno indietro: saluta due volte in un secondo."
    ],
    "perde": [
     "Il calzolaio riconosce gli stivali in piazza: mai pagati. Li sfila a {A}, che parte coi calzini."
    ],
    "ferito": [
     "{A} parte, ma gli stivali scattano da soli e il primo passo finisce contro il fienile. ¦ Il bernoccolo."
    ]
   },
   "palude": {
    "ok": [
     "Palude in vista: un passo con gli stivali delle sette leghe e {A} è già di là, coi calzini asciutti.",
     "Gli stivali fanno un passo solo sopra la palude: le rane alzano il naso e {A} è già dietro i monti."
    ],
    "perde": [
     "Il fango si mangia gli stivali al primo passo e non li molla. {A} attraversa coi calzini."
    ],
    "ferito": [
     "Il passo degli stivali è troppo lungo e {A} atterra di là dalla palude battendo il mento."
    ],
    "male": [
     "Davanti alla palude {A} sbaglia verso: un passo di sette leghe e c'è il suo letto. Ci si sdraia."
    ]
   }
  },
  "Coccodrillo Domato": {
   "tag": "",
   "partenza": {
    "ok": [
     "La piazza trattiene il fiato: il coccodrillo sbadiglia, mostra i denti puliti e {A} parte tra le feste.",
     "Il dentista del villaggio è senza pazienti: il coccodrillo apre la bocca e {A} parte con un grazie."
    ],
    "perde": [
     "Il coccodrillo vede la fontana della piazza, ci si sdraia e non esce più. {A} gli lascia un panino."
    ],
    "ferito": [
     "Il coccodrillo saluta con un colpo di coda: {A} fa un volo e parte con il sedere che pulsa."
    ]
   },
   "palude": {
    "ok": [
     "La palude è casa sua: il coccodrillo nuota sicuro e {A} gli sta in groppa come su un traghetto.",
     "Un ranocchio piccolo non riesce a saltare: il coccodrillo lo porta sul muso accanto a {A}. ¦ Gentile."
    ],
    "perde": [
     "Il coccodrillo incontra una coccodrilla bellissima e resta con lei. {A} porta un regalo e saluta."
    ],
    "ferito": [
     "Il coccodrillo si immerge per rinfrescarsi senza avvisare: {A} beve un sorso di palude."
    ],
    "male": [
     "Il coccodrillo vuole la mamma, che abita dietro casa di {A}: marcia indietro e tutti a merenda."
    ]
   }
  },
  "Gorilla Portantino": {
   "tag": "",
   "partenza": {
    "ok": [
     "La banda suona, il gorilla portantino alza {A} sopra la testa e tutta la piazza vede chi parte.",
     "Si parte! Il gorilla carica {A}, le valigie e la nonna, poi lascia giù la nonna a malincuore."
    ],
    "perde": [
     "Il gorilla si mette a fare il facchino per tutto il villaggio e {A} prende il proprio zaino."
    ],
    "ferito": [
     "Il gorilla si batte il petto per salutare senza posare {A}, che parte con la schiena a fisarmonica."
    ]
   },
   "palude": {
    "ok": [
     "La palude arriva alla pancia del gorilla, che regge {A} in alto come un vassoio: neanche uno schizzo.",
     "Il gorilla portantino dondola di liana in liana sopra il fango e {A} chiede un altro giro."
    ],
    "perde": [
     "Il gorilla trova un banano in mezzo alla palude e ci si accampa sotto. {A} gli lascia un saluto."
    ],
    "ferito": [
     "Nel fango il gorilla stringe {A} come una baguette: sul fianco resta lo stampo del braccio."
    ],
    "male": [
     "Il gorilla portantino chiede la mancia al primo passo nel fango. Senza, riporta {A} in piazza."
    ]
   }
  },
  "Ippopotamo": {
   "tag": "",
   "partenza": {
    "ok": [
     "Tutto il villaggio saluta e l'ippopotamo sbadiglia: i bambini ci infilano fiori e {A} parte allegro.",
     "La fontana è intasata: l'ippopotamo soffia e la libera. {A} si prende il merito."
    ],
    "perde": [
     "L'ippopotamo trova la pozzanghera più bella del mondo e ci resta. {A} se ne va con le scarpe pulite."
    ],
    "ferito": [
     "L'ippopotamo fa un bello sbuffo al momento dei saluti: {A} parte gocciolando come un pesce."
    ]
   },
   "palude": {
    "ok": [
     "Il fango è il suo paradiso: l'ippopotamo ci cammina cantando e {A} attraversa in prima classe.",
     "Nella palude una papera ha perso i piccoli: l'ippopotamo li pesca col muso e {A} li conta tutti."
    ],
    "perde": [
     "L'ippopotamo si immerge fino agli occhi, felice come mai. {A} saluta le orecchie e nuota via."
    ],
    "ferito": [
     "L'ippopotamo gira la codina come un ventilatore nel fango: {A} ha le orecchie piene di poltiglia."
    ],
    "male": [
     "L'ippopotamo decide di restare a mollo una settimana, con {A} sopra: la caccia salta."
    ]
   }
  },
  "Toro Bianco": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Le donne sventolano scialli rossi: il toro bianco fa un giro di corsa e {A} parte tra gli olé.",
     "Si parte! Il toro bianco ha un fiocco al collo e tutto il villaggio vuole un ritratto con {A}."
    ],
    "perde": [
     "La nonna scappa con lo scialle rosso e il toro bianco la insegue oltre i monti. {A} va a piedi."
    ],
    "ferito": [
     "Il toro bianco vede il mantello rosso del sindaco e {A} parte a capofitto nel carro dei fiori."
    ]
   },
   "palude": {
    "ok": [
     "Il toro bianco non vuole sporcarsi: trova la strada più pulita della palude e {A} non fa una macchia.",
     "La palude tira giù, il toro bianco tira su: abbassa la testa e sbuffa fino alla riva con {A}."
    ],
    "perde": [
     "Il toro bianco, marrone di fango, si vergogna e corre alla stalla. {A} sguazza da sé."
    ],
    "ferito": [
     "Il toro bianco sbuffa nel fango, si accorge di essere sporco e si pulisce addosso a {A}."
    ],
    "male": [
     "Il toro bianco vede la prima macchia sul pelo, si volta e porta {A} fino alla vasca di casa."
    ]
   }
  },
  "Lepre Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "La banda dà il via e la lepre gigante parte con un salto sopra il campanile: {A} saluta dall'alto.",
     "Un bimbo ha il palloncino impigliato nel tetto: la lepre salta, {A} lo acchiappa e glielo restituisce."
    ],
    "perde": [
     "La lepre scatta così forte che {A} resta in piazza col fiocco della sella in mano."
    ],
    "ferito": [
     "La lepre scalcia per la felicità prima di partire: {A} si aggrappa e si ritrova col collo di traverso."
    ]
   },
   "palude": {
    "ok": [
     "La lepre salta di zolla in zolla senza sbagliarne una: {A} attraversa la palude in sette balzi.",
     "Nella nebbia la lepre drizza le orecchie e sente un pulcino: {A} lo ritrova e la gallina ringrazia."
    ],
    "perde": [
     "Nella palude la lepre incontra un'altra lepre e scappano tra le canne. A {A} resta il fiocco."
    ],
    "ferito": [
     "La lepre atterra su una zolla molle: {A} rimbalza in alto e torna giù con la lingua morsicata."
    ],
    "male": [
     "La lepre sente puzza di palude e in tre salti è nell'orto di casa: {A} resta lì a cogliere insalata."
    ]
   }
  },
  "Drago d'Acqua": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La banda suona e il drago d'acqua fa la fontana con dieci getti: la piazza balla sotto e {A} parte.",
     "Si parte! Il drago d'acqua riempie tutti i secchi del villaggio e {A} riceve un coro di grazie."
    ],
    "perde": [
     "Il drago d'acqua si innamora del pozzo del villaggio e ci si infila. {A} riempie la borraccia."
    ],
    "ferito": [
     "Il drago d'acqua saluta la folla con uno spruzzo e {A} parte con l'acqua nei calzini."
    ]
   },
   "palude": {
    "ok": [
     "Il drago d'acqua vede la palude e si sente a casa: nuota beato con {A} in equilibrio sulla testa.",
     "Il drago d'acqua soffia via il fango, apre un canale pulito e le rane ringraziano {A} dalla riva."
    ],
    "perde": [
     "Il drago d'acqua trova simpaticissime le rane e apre un club. {A} non ha la tessera e se ne va."
    ],
    "ferito": [
     "Il drago d'acqua si immerge per gioco e {A} riemerge con un'alga in testa e una rana nell'orecchio."
    ],
    "male": [
     "Il drago d'acqua lascia la palude per un ruscello che porta al lavatoio di casa: fine della caccia di {A}."
    ]
   }
  },
  "Destriero Nero dell'Eroe": {
   "tag": "",
   "partenza": {
    "ok": [
     "Si parte! Il destriero nero scuote la criniera e la piazza giura che {A} è roba da leggenda.",
     "La banda suona e il destriero nero si inginocchia davanti a una bimba col fiore: {A} parte tra i sospiri."
    ],
    "perde": [
     "L'eroe vero torna dalle vacanze e si riprende il destriero nero in piazza. {A} si avvia con la sacca."
    ],
    "ferito": [
     "Il destriero nero si impenna per il ritratto e {A} cade: si parte col sedere dolorante."
    ]
   },
   "palude": {
    "ok": [
     "Il destriero nero odia sporcarsi la leggenda: salta la palude in un balzo, con {A} e il mantello al vento.",
     "Nella nebbia il destriero nero sente un gracidio d'aiuto, salva una rana e lei guida {A} fuori."
    ],
    "perde": [
     "Il destriero nero trova in palude un eroe in pericolo più importante e galoppa via. {A} guada da sé."
    ],
    "ferito": [
     "Il destriero nero galoppa troppo eroico tra le canne: {A} esce con la guancia piena di graffi."
    ],
    "male": [
     "Il destriero nero ha un altro eroe da accompagnare alle cinque: riporta {A} a casa e saluta."
    ]
   }
  },
  "Fenice": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La fenice accende la candela della torta di addio con una penna e la piazza canta per {A}.",
     "Il vecchio sindaco ha freddo: la fenice lo scalda con l'ala e {A} parte con la sua benedizione."
    ],
    "perde": [
     "La fenice è vecchia: fa puf, diventa cenere e poi uovo. {A} lo affida alla nonna e va."
    ],
    "ferito": [
     "La fenice fa una vampata di saluto e {A} parte con le guance che scottano."
    ]
   },
   "palude": {
    "ok": [
     "La fenice asciuga la nebbia col calore delle ali: la riva appare e {A} è di là.",
     "Il fango spegne la fenice, che rinasce subito più splendente: {A} attraversa sulla sua luce."
    ],
    "perde": [
     "La fenice si bagna, fa un piccolo sfrigolio e torna uovo. {A} lo lascia al sicuro e va."
    ],
    "ferito": [
     "La fenice si riaccende all'improvviso e {A} si ritrova con la schiena arrostita a righe."
    ],
    "male": [
     "La fenice ha bisogno di rinascere in pace a casa: {A} la riporta lì e rinuncia alla taglia."
    ]
   }
  },
  "Leone con la Sella": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Si parte! Il leone ruggisce, il trombone si spaventa e suona meglio di sempre: piazza in delirio per {A}.",
     "La maestra porta i bambini: il leone si lascia contare i baffi e {A} parte tra «ooh» e applausi."
    ],
    "perde": [
     "Il leone trova in piazza un cespuglio d'erba gatta e ci si rotola beato. {A} parte senza di lui."
    ],
    "ferito": [
     "Il leone sbadiglia il suo addio con un ruggito nell'orecchio di {A}, che parte sentendo solo fischi."
    ]
   },
   "palude": {
    "ok": [
     "Il leone scrolla la criniera e ruggisce: la nebbia si sposta e {A} vede la riva.",
     "Nel fango un leoncino di pezza galleggia solo: il leone lo recupera e {A} lo porta con sé."
    ],
    "perde": [
     "Il leone si bagna la criniera, si vergogna di sembrare un mocio e scappa. {A} attraversa da sé."
    ],
    "ferito": [
     "Il leone scuote la criniera zuppa: {A} si prende la doccia gelata e continua starnutendo."
    ],
    "male": [
     "Il leone è un grosso gatto: acqua, mai. Riporta {A} in piazza e si mette a fare le fusa."
    ]
   }
  },
  "Nave Volante": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La nave volante suona la sirena sopra il campanile e la piazza lancia fazzoletti a {A}.",
     "La nave volante cala una scaletta per la zia in ritardo col pacco: {A} riceve i biscotti e parte."
    ],
    "perde": [
     "Il capitano vuole la nave per una crociera di nozze. {A} si fa dare un salvagente e va avanti."
    ],
    "ferito": [
     "La nave volante salpa di scatto e un colpo di albero maestro arriva sulla spalla di {A}."
    ]
   },
   "palude": {
    "ok": [
     "La nave sorvola la palude: {A} saluta dall'alto le rane col naso in su.",
     "La nave suona la sirena, la nebbia si spaventa e si apre: {A} vede la riva ed è subito di là."
    ],
    "perde": [
     "La nave volante si posa nel fango e diventa la capitaneria delle rane. {A} prende il salvagente e va."
    ],
    "ferito": [
     "La nave vola troppo bassa tra le canne: a {A} resta il naso rosso come un peperone."
    ],
    "male": [
     "La bussola della nave punta solo al porto del villaggio: {A} attracca a casa e si arrende."
    ]
   }
  },
  "Orso Polare": {
   "tag": "",
   "partenza": {
    "ok": [
     "Si parte in piena estate: l'orso polare fa da frigorifero e la piazza offre i gelati a {A}.",
     "La banda suona e l'orso polare si rotola nella farina del fornaio: {A} parte su una nuvola bianca."
    ],
    "perde": [
     "L'orso polare trova la ghiacciaia del macellaio, ci si siede e non esce più. {A} lo lascia al fresco."
    ],
    "ferito": [
     "L'orso polare saluta con una zampata nella fontana: {A} parte starnutendo per gli schizzi."
    ]
   },
   "palude": {
    "ok": [
     "Per l'orso polare la palude è un bagno tiepido: nuota a dorso e {A} sta sul pancione come su una barca.",
     "L'orso polare soffia col fiato gelato sul fango, che diventa un lastrone: {A} passa scivolando."
    ],
    "perde": [
     "L'orso polare fiuta un mare lontano e parte a nuoto. {A} agita la mano e va avanti."
    ],
    "ferito": [
     "L'orso polare si scrolla a metà guado: l'acqua gela addosso a {A}, che ha il naso di ghiaccio."
    ],
    "male": [
     "L'orso polare ha troppo caldo nel fango: torna in cantina a casa di {A}, e la caccia si chiude lì."
    ]
   }
  },
  "Cavallo di Fuoco": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il cavallo di fuoco trotta in piazza come un fuoco d'artificio e {A} parte tra gli «ooh».",
     "Il cavallo di fuoco cuoce le caldarroste coi suoi zoccoli: {A} parte col cartoccio caldo."
    ],
    "perde": [
     "Il panettiere vuole il cavallo per il forno e gli offre fieno tostato. Affare fatto: {A} va senza."
    ],
    "ferito": [
     "Il cavallo di fuoco sbuffa di gioia e {A} parte col naso scottato."
    ]
   },
   "palude": {
    "ok": [
     "Il cavallo di fuoco asciuga il fango a ogni passo: {A} cammina su una stradina di argilla.",
     "Nella nebbia il cavallo di fuoco fa luce come una lanterna e {A} segue il bagliore fino a riva."
    ],
    "perde": [
     "Il cavallo di fuoco entra nell'acqua, fa «fsss» e resta un fumo gentile. {A} saluta e va."
    ],
    "ferito": [
     "Il cavallo di fuoco sfrigola nell'acqua: {A} respira vapore e ha il naso che cola."
    ],
    "male": [
     "Il cavallo di fuoco teme di spegnersi e galoppa fino al camino di {A}: la caccia finisce lì."
    ]
   }
  },
  "Tartaruga Gigante con la Torre": {
   "tag": "",
   "partenza": {
    "ok": [
     "Dalla torre sulla tartaruga {A} fa ciao come dal balcone di un castello, e la piazza si inchina.",
     "La tartaruga apre il guscio a mo' di portone: la nonna sale in torre a controllare che {A} abbia la maglia."
    ],
    "perde": [
     "La tartaruga vede l'orto del sindaco e va a fare colazione con la torre. {A} si incammina."
    ],
    "ferito": [
     "La tartaruga urta l'arco di fiori con la torre: {A} parte con un bernoccolo e una ghirlanda."
    ]
   },
   "palude": {
    "ok": [
     "La tartaruga cammina sul fondo col guscio che fa da pontile: {A} attraversa prendendo il tè in torre.",
     "Nella nebbia la torre della tartaruga fa da faro: le rane applaudono e {A} trova la riva."
    ],
    "perde": [
     "La tartaruga si ferma nel fango a riposare cent'anni. {A} scende dalla torre e va avanti."
    ],
    "ferito": [
     "La torre si inclina nel fango e {A} rotola giù per la scaletta, col sedere pieno di lividi."
    ],
    "male": [
     "La tartaruga fa i conti: per arrivare serve un secolo. Fa dietrofront e {A} si arrende: si cena a casa."
    ]
   }
  },
  "Aquilone da Guerra": {
   "tag": "",
   "partenza": {
    "ok": [
     "L'aquilone da guerra disegna un cuore in cielo e la piazza dice «che carino» a {A}.",
     "Un bimbo regge lo spago per un attimo, il più bello della sua vita, e poi {A} decolla."
    ],
    "perde": [
     "Una folata strappa lo spago e l'aquilone parte per la guerra da solo. {A} lo guarda andare."
    ],
    "ferito": [
     "Lo spago dell'aquilone si arrotola addosso a {A} e stringe: si parte col formicolio alle braccia."
    ]
   },
   "palude": {
    "ok": [
     "Il vento gonfia l'aquilone e lo porta sopra la palude, mentre {A} penzola e ride a più non posso.",
     "L'aquilone sale sopra la nebbia, vede la riva e tira lo spago nella direzione giusta per {A}."
    ],
    "perde": [
     "L'aquilone si impiglia in un salice e resta a sventolare. {A} gli fa il saluto militare."
    ],
    "ferito": [
     "L'aquilone scende a capofitto e lo spago brucia le mani di {A}: dita rosse e bollenti."
    ],
    "male": [
     "Il vento cambia e l'aquilone trascina {A} fino al bucato di casa: la caccia finisce tra le mutande."
    ]
   }
  },
  "Capo Branco dei Lupi": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Il capo branco ulula l'inno del villaggio, i cani di casa fanno il coro e {A} parte tra i bis.",
     "Il capo branco fa mettere i bambini in fila e annusa tutti: {A} parte col branco più piccolo del mondo."
    ],
    "perde": [
     "Il capo branco sente gli ululati dal bosco: c'è riunione. Se ne va e {A} si arrangia."
    ],
    "ferito": [
     "Il capo branco fa il passo del comando e {A} non tiene il ritmo: parte col fiatone e la milza in gola."
    ]
   },
   "palude": {
    "ok": [
     "Il capo branco fiuta il sentiero buono, ulula «di qua» e {A} attraversa senza una macchia.",
     "Nella nebbia un cucciolo di volpe indica la strada al capo branco: {A} ringrazia ed è già di là."
    ],
    "perde": [
     "Il capo branco nomina un rospo suo vice e si ferma a istruirlo. {A} li lascia a lezione e passa oltre."
    ],
    "ferito": [
     "Il capo branco lancia il suo ululato proprio sopra {A}, che resta con le orecchie che ronzano."
    ],
    "male": [
     "Il capo branco mette ai voti la palude: vince il ritorno a casa, e {A} deve accettare."
    ]
   }
  },
  "Balena di Lago": {
   "tag": "",
   "partenza": {
    "ok": [
     "La balena di lago sbuffa un getto altissimo sulla piazza assolata: {A} parte tra i ringraziamenti.",
     "La balena canta una canzone lenta, la banda la accompagna e {A} parte tra le lacrime."
    ],
    "perde": [
     "La balena sente il lago che la chiama e si tuffa nella roggia. {A} resta a riva e prosegue."
    ],
    "ferito": [
     "La balena sbuffa proprio sotto {A}, che vola in aria e ricade di sedere: che botta."
    ]
   },
   "palude": {
    "ok": [
     "La balena di lago nella palude ci sta larga: nuota beata e {A} le sta sul dorso come su un'isola.",
     "La balena spalanca la bocca, le rane salgono a fare un giro e insieme portano {A} di là."
    ],
    "perde": [
     "La balena scopre un laghetto profondo e ci si nasconde. {A} saluta la pinna e va."
    ],
    "ferito": [
     "La balena dà un colpo di coda nel fango: la poltiglia tappa le orecchie di {A}, che fischiano."
    ],
    "male": [
     "La balena vuole acqua pulita: riporta {A} nel lago del villaggio, dove finisce la caccia."
    ]
   }
  },
  "Troll Portatore": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il troll portatore chiede il pedaggio alla piazza per passare, il sindaco paga e {A} parte a spese del Comune.",
     "Il troll carica {A} nello zaino come una pagnotta e fa ciao a tutti con un fazzolettone a quadri."
    ],
    "perde": [
     "Il troll vede il ponticello del villaggio, lo dichiara suo e ci si piazza sotto. {A} va senza."
    ],
    "ferito": [
     "Il troll si gira di scatto per salutare e l'insegna dell'osteria colpisce {A} in piena fronte."
    ]
   },
   "palude": {
    "ok": [
     "Il troll è nato nel fango: entra cantando fino al mento e tiene {A} alto sopra la testa.",
     "Il troll chiede un indovinello alle rane, loro sbagliano e per penitenza fanno passare {A}."
    ],
    "perde": [
     "Il troll trova una palude con vista e ci apre casa. {A} riceve un invito a cena e va avanti."
    ],
    "ferito": [
     "Il troll perde il conto delle rane e si mette le mani nei capelli: {A} cade, e che bernoccolo."
    ],
    "male": [
     "Il troll scopre che non gli pagano gli straordinari: molla {A} sulla porta di casa, e la caccia finisce."
    ]
   }
  },
  "Quadriga del Campione": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La quadriga fa il giro della fontana a gran velocità e {A} si prende la corona di alloro.",
     "Il nonno grida «ai miei tempi!», la quadriga gli concede un giro e {A} lo applaude prima di partire."
    ],
    "perde": [
     "Il campione torna dal barbiere e si riprende la quadriga. {A} parte con l'alloro in tasca."
    ],
    "ferito": [
     "I quattro cavalli partono insieme e le braccia di {A} si allungano di mezzo palmo."
    ]
   },
   "palude": {
    "ok": [
     "I quattro cavalli si buttano insieme nel fango e saltano: {A} attraversa come in una gara.",
     "La quadriga fa un solco, le rane ci passano dentro e {A} saluta tutte dall'altra riva."
    ],
    "perde": [
     "La quadriga si impantana a metà e i quattro cavalli litigano sulla strada. {A} va da sé."
    ],
    "ferito": [
     "La quadriga frena di botto nel fango: {A} fa il giro del carro e sbatte il gomito."
    ],
    "male": [
     "I cavalli vogliono il premio, cioè la biada di casa: riportano {A} indietro e la corsa è finita."
    ]
   }
  },
  "Cavallo a Otto Zampe": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Otto zampe battono il tempo come un'intera banda: la banda vera si siede e {A} parte in musica.",
     "Il cavallo a otto zampe fa il passo doppio e i bambini, a forza di contarle, finiscono per salutare {A}."
    ],
    "perde": [
     "Il cavallo a otto zampe si annoda davanti a tutti. Ci vuole il fabbro, e {A} non può aspettarlo."
    ],
    "ferito": [
     "Le otto zampe partono in otto direzioni e la schiena di {A} si piega come un arco."
    ]
   },
   "palude": {
    "ok": [
     "Con otto zampe il cavallo ne tiene sempre quattro sul sodo: {A} attraversa la palude senza tremare.",
     "Il cavallo a otto zampe fa quattro passerelle con le zampe e {A} attraversa insieme a tutte le rane."
    ],
    "perde": [
     "Il cavallo a otto zampe deve pulirsi ogni zampa, una per una. Intanto {A} è già in cammino."
    ],
    "ferito": [
     "Otto zampe schizzano otto secchi di fango e {A} li becca tutti: ha un occhio incollato."
    ],
    "male": [
     "Il cavallo a otto zampe si ingarbuglia nel fango, si scioglie tornando indietro e riporta {A} a casa."
    ]
   }
  },
  "Condor": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il condor apre le ali enormi e ripara la banda dal sole: la piazza ringrazia {A}.",
     "Il condor prende il parrucchino del notaio per farci il nido, poi lo rende: la piazza saluta {A}."
    ],
    "perde": [
     "Il condor trova una corrente d'aria perfetta e sparisce lassù. {A} si incammina."
    ],
    "ferito": [
     "Il condor apre le ali in piazza e {A} si prende un'alata sulla nuca come da un battipanni."
    ]
   },
   "palude": {
    "ok": [
     "Il condor plana senza battere le ali, tranquillo: {A} attraversa la palude senza fiatone.",
     "Il condor, dall'alto, vede un pontile nascosto e ci posa {A} con un inchino."
    ],
    "perde": [
     "Il condor trova un picco da cui ammirare la palude e ci resta per giorni. {A} gli manda un saluto e prosegue."
    ],
    "ferito": [
     "Il condor atterra di colpo su un ramo secco, che si spezza: botta alla schiena per {A}."
    ],
    "male": [
     "Il condor non vola nella nebbia: riporta {A} a casa ad aspettare il sole, e la caccia salta."
    ]
   }
  },
  "Triceratopo": {
   "tag": "",
   "partenza": {
    "ok": [
     "Sulle tre corna del triceratopo il fornaio infila ciambelle: {A} parte con la merenda.",
     "Il sindaco non riesce ad appendere il festone: il triceratopo alza le corna e {A} parte tra i grazie."
    ],
    "perde": [
     "Il triceratopo scambia la siepe del sindaco per insalata e non la molla. {A} parte senza di lui."
    ],
    "ferito": [
     "Il triceratopo saluta col testone, un corno aggancia il cappello e {A} parte col torcicollo."
    ]
   },
   "palude": {
    "ok": [
     "Il triceratopo mette le corna avanti come un aratro: la nebbia e le canne si aprono e {A} passa.",
     "Il triceratopo sgancia col corno una barca: il pescatore, per ringraziare, porta {A} all'altra riva."
    ],
    "perde": [
     "Il triceratopo trova nel fango il posto dei suoi nonni e resta a ricordare. {A} prosegue oltre."
    ],
    "ferito": [
     "Il triceratopo carica una zanzara e frena di colpo: {A} batte il mento sul suo collare."
    ],
    "male": [
     "Il triceratopo dice che il fango è roba da fossili: torna all'orto di {A}, che appende la sacca al chiodo."
    ]
   }
  },
  "Bufalo d'Acqua": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il bufalo si fa lucidare le corna da tutta la piazza e {A} parte con un bel riflesso.",
     "La banda suda: il bufalo scrolla acqua di stagno addosso a tutti e {A} parte al fresco."
    ],
    "perde": [
     "Il bufalo trova la fontana e si mette a mollo fino alle orecchie. {A} prende la sua sacca e prosegue."
    ],
    "ferito": [
     "Il bufalo si gratta contro il palo della piazza e {A}, che è lì in mezzo, ne esce con la schiena a pezzi."
    ]
   },
   "palude": {
    "ok": [
     "Per il bufalo la palude è un salotto: cammina con calma e sul suo dorso {A} non si bagna.",
     "Il bufalo ara il fondo col muso e trova le pietre buone: {A} scende a camminarci sopra."
    ],
    "perde": [
     "Il bufalo si immerge fino al naso e dichiara di essere in ferie. {A} va avanti a nuoto."
    ],
    "ferito": [
     "Il bufalo si scuote dalle mosche e {A} parte in volo e atterra in un cespuglio di spine."
    ],
    "male": [
     "Il bufalo è arrivato nel paradiso del fango: {A} aspetta un giorno intero e poi torna a casa."
    ]
   }
  },
  "Ghepardo": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il ghepardo fa il giro del villaggio prima che finisca il «via»: {A} saluta ogni casa due volte.",
     "Il ghepardo recupera al volo il palloncino di un bimbo e {A} parte tra le feste."
    ],
    "perde": [
     "Il ghepardo corre così forte che scappa da sotto il sedere di {A} e non si vede più."
    ],
    "ferito": [
     "Il ghepardo scatta e le guance di {A} sventolano tanto che restano indolenzite."
    ]
   },
   "palude": {
    "ok": [
     "Il ghepardo corre sul fango più veloce del tempo di affondare: {A} è di là prima delle rane.",
     "Un anatroccolo resta indietro nella nebbia: il ghepardo torna in un lampo e {A} lo riporta alla mamma."
    ],
    "perde": [
     "Il ghepardo scatta dietro a una libellula e sparisce tra le canne. {A} continua col suo passo."
    ],
    "ferito": [
     "Il ghepardo frena davanti all'acqua e {A} no: gran panciata, e la pancia resta color gambero."
    ],
    "male": [
     "Il ghepardo si bagna una zampa, offeso, e in tre secondi è a casa con {A}: caccia finita."
    ]
   }
  },
  "Mulo": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il villaggio dà al mulo panini e pentole: non fa una piega, e a {A} non manca niente.",
     "Si parte! Il mulo raglia più forte della banda e tutta la piazza ride salutando {A}."
    ],
    "perde": [
     "Il mugnaio rivuole il suo mulo proprio in piazza. {A} raccoglie i panini e saluta."
    ],
    "ferito": [
     "Il mulo scalcia al primo colpo di grancassa e {A} parte con un piede che brucia."
    ]
   },
   "palude": {
    "ok": [
     "Palude insidiosa: il mulo mette una zampa, pensa, poi l'altra, e trova per {A} il solo tratto duro.",
     "La palude tira giù tutti, ma il mulo è più cocciuto di lei: tira su se stesso e {A}."
    ],
    "perde": [
     "A metà palude il mulo decide che più in là non va. {A} si mette lo zaino in spalla."
    ],
    "ferito": [
     "Il mulo si ferma a metà palude e {A} spinge da dietro. La schiena non ringrazia."
    ],
    "male": [
     "Il mulo guarda la palude, guarda {A}, si volta verso casa. Il mulo ha sempre ragione."
    ]
   }
  },
  "Mucca": {
   "tag": "",
   "partenza": {
    "ok": [
     "La banda ha sete: la mucca offre latte a tutti i suonatori, che per {A} suonano il doppio.",
     "Il campanaccio della mucca va a tempo con la banda: il maestro la vuole in orchestra, ma {A} parte."
    ],
    "perde": [
     "La mucca sente chiamare per la mungitura e torna in stalla. {A} riceve un formaggio di consolazione."
    ],
    "ferito": [
     "La mucca si scaccia una mosca con la coda e prende {A}: si parte con la guancia rossa."
    ]
   },
   "palude": {
    "ok": [
     "Il fango è alto, ma la mucca avanza ruminando come in un pascolo: {A} attraversa senza fretta.",
     "Nella nebbia un contadino ha perso il secchio: la mucca lo trova col muso e {A} riceve un formaggio."
    ],
    "perde": [
     "La mucca trova un quadrifoglio grande come un ombrello e si ferma a mangiarlo. {A} ne tiene una foglia."
    ],
    "ferito": [
     "La mucca si scuote dalle zanzare: {A} finisce nel fango col sedere e il segno resta a lungo."
    ],
    "male": [
     "La mucca si ferma in mezzo al fango e muggisce finché il contadino la riporta a casa, con {A}."
    ]
   }
  },
  "Pony": {
   "tag": "",
   "partenza": {
    "ok": [
     "Le bambine intrecciano fiori nella criniera del pony, e {A} parte con la cavalcatura più bella.",
     "Si parte! I piedi di {A} toccano terra, così corrono insieme: il pony e due gambe in più."
    ],
    "perde": [
     "Una bambina piange per il pony e {A} glielo lascia: in cambio riceve un abbraccio e un panino."
    ],
    "ferito": [
     "Il pony si spaventa per la banda, scappa a zig zag e si porta via {A} per le stringhe."
    ]
   },
   "palude": {
    "ok": [
     "Il pony è un peso piuma: saltella di zolla in zolla senza affondare e porta {A} di là.",
     "Nella nebbia il pony risponde al gracidio, segue la rana guida e porta {A} fino alla riva."
    ],
    "perde": [
     "Il pony sparisce tra le canne a caccia di erba tenera. {A} lo lascia pascolare felice."
    ],
    "ferito": [
     "La palude arriva alla pancia del pony e ai piedi di {A}, che escono con due scarpe di fango."
    ],
    "male": [
     "Il pony vede il fango, ci pensa e si sdraia. {A} lo riaccompagna a casa e resta a fargli compagnia."
    ]
   }
  },
  "Struzzo": {
   "tag": "",
   "partenza": {
    "ok": [
     "Lo struzzo fa un giro di piazza in tre secondi, ripassa a salutare la nonna e {A} parte davvero.",
     "Un bimbo ha perso le biglie nella sabbia: lo struzzo le scova col becco e {A} parte tra i grazie."
    ],
    "perde": [
     "La banda suona forte e lo struzzo infila la testa in un vaso di fiori. {A} non riesce a tirarlo fuori e parte."
    ],
    "ferito": [
     "Lo struzzo parte di colpo e {A} resta col collo indietro: saluta guardando il cielo."
    ]
   },
   "palude": {
    "ok": [
     "Con quelle gambe lunghe lo struzzo corre sul fango senza affondare: {A} arriva di là in un lampo.",
     "Lo struzzo caccia la testa nel fango e riemerge con un anello: una rana ringrazia e {A} passa."
    ],
    "perde": [
     "Lo struzzo infila la testa nel fango, convinto di essere sparito. {A} lo asseconda e va a piedi."
    ],
    "ferito": [
     "Lo struzzo sbanda per evitare una rana: {A} gli si aggrappa al collo ed esce con le braccia molli."
    ],
    "male": [
     "Lo struzzo si spaventa per una bolla di palude e corre in senso inverso: {A} è a casa in un attimo."
    ]
   }
  },
  "Capra di Montagna": {
   "tag": "",
   "partenza": {
    "ok": [
     "La capra di montagna mangia il foglio del discorso del sindaco e la piazza parte a ridere con {A}.",
     "Si parte! La capra di montagna sale sul palco della banda e {A} fa l'inchino da lassù."
    ],
    "perde": [
     "La capra di montagna scopre i gerani del balcone e non scende più. {A} alza le spalle e si avvia."
    ],
    "ferito": [
     "La capra bruca i fiori di addio e anche il cappello di {A}, che parte coi capelli all'aria."
    ]
   },
   "palude": {
    "ok": [
     "La capra di montagna salta sui tronchi marci come su una scala, e {A} è fuori dalla palude.",
     "La capra di montagna mangia tutte le canne davanti: nella nebbia si apre un corridoio per {A}."
    ],
    "perde": [
     "La capra trova in palude l'erba più buona della sua vita. {A} non ha cuore di portarla via."
    ],
    "ferito": [
     "La capra di montagna mastica il mantello di {A} per tutta la palude: resta una tendina."
    ],
    "male": [
     "La capra decide che il fango fa schifo e torna sui monti di casa, con {A} appresso."
    ]
   }
  },
  "Cavallo da Tiro": {
   "tag": "",
   "partenza": {
    "ok": [
     "La banda ha il carro fermo in salita: il cavallo da tiro lo spinge su e {A} parte tra i balli.",
     "Un bimbo vuole contare i peli della criniera: il cavallo aspetta paziente e {A} parte al duecentesimo."
    ],
    "perde": [
     "Il contadino ha il raccolto da portare e si riprende il cavallo. {A} riceve una mela per la strada."
    ],
    "ferito": [
     "Il cavallo da tiro fa un passo indietro per salutare e schiaccia il piede di {A}."
    ]
   },
   "palude": {
    "ok": [
     "Il cavallo da tiro pesta il fango come fosse un campo da arare: {A} attraversa con calma.",
     "Un carro di ortolani è nel fango: il cavallo lo tira fuori e {A} riceve una cassa di pere."
    ],
    "perde": [
     "Gli ortolani con il carro nel fango assumono il cavallo sul posto. {A} li saluta con il cappello."
    ],
    "ferito": [
     "Il cavallo da tiro tira forte, la sella cede: {A} scivola giù e si ritrova con la schiena a molla."
    ],
    "male": [
     "Il cavallo da tiro finisce l'orario e torna in stalla con {A} sopra: la palude aspetterà un altro."
    ]
   }
  },
  "Carretto del Lattaio": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Il carretto del lattaio tintinna a tempo con la banda: che addio per {A}, mai visto in villaggio.",
     "Si parte! Il carretto distribuisce il latte dell'ultimo giro e {A} se ne va tra i baffi bianchi."
    ],
    "perde": [
     "In piazza il lattaio si ricorda del giro di consegne e riprende il carretto. {A} si beve l'ultimo."
    ],
    "ferito": [
     "Il carretto del lattaio prende la buca sotto il palco e {A} parte con un secchio di latte addosso."
    ]
   },
   "palude": {
    "ok": [
     "La palude scuote il carretto del lattaio finché il latte diventa burro: {A} fa merenda e arriva.",
     "Le bottiglie vuote del carretto fanno da galleggianti: {A} attraversa la palude come in barca."
    ],
    "perde": [
     "Il carretto sprofonda con tutte le bottiglie: le rane hanno il latte e {A} ha il fango."
    ],
    "ferito": [
     "Il carretto del lattaio sobbalza su un rospo gigante e {A} finisce con una bottiglia sul naso."
    ],
    "male": [
     "Il latte del carretto si guasta al caldo della palude: l'odore rimanda {A} al villaggio a lavarsi."
    ]
   }
  },
  "Lama": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il sindaco fa un discorso lunghissimo: il lama sputa sul foglio, la piazza festeggia e {A} parte.",
     "Una nonna col freddo abbraccia il lama: lui resta fermo a fare da coperta finché {A} non parte."
    ],
    "perde": [
     "La sarta vuole la lana del lama per un maglione e se lo porta a casa. {A} parte con una sciarpa."
    ],
    "ferito": [
     "Il lama vuole sputare alla banda, ma c'è vento contrario: {A} parte con lo sputo in fronte."
    ]
   },
   "palude": {
    "ok": [
     "Il lama ha il passo sicuro da montagna: salta di radice in radice e {A} non tocca acqua.",
     "Un ranocchione tiene il passaggio: il lama lo sputa via con gentilezza e {A} passa."
    ],
    "perde": [
     "Il lama fa amicizia con un airone e insieme vanno a parlare male delle rane. {A} non si offende."
    ],
    "ferito": [
     "Il lama si scrolla il fango di dosso e il collo sbatte contro {A}: orecchio che fischia."
    ],
    "male": [
     "Il lama guarda il fango, sputa con disprezzo e torna indietro: {A} molla la caccia."
    ]
   }
  },
  "Alce Miope": {
   "tag": "",
   "partenza": {
    "ok": [
     "L'alce miope saluta con affetto il lampione, poi la statua: la piazza ride e {A} parte felice.",
     "Si parte! L'alce miope va contro il sindaco, lo annusa e lo bacia: {A} parte tra le risate."
    ],
    "perde": [
     "L'alce miope parte dietro al fornaio, scambiato per {A}. ¦ Il fornaio non ha capito."
    ],
    "ferito": [
     "L'alce miope scambia il portone per la strada e {A} parte con un bernoccolo da record."
    ]
   },
   "palude": {
    "ok": [
     "L'alce miope non ci vede neanche col sole, la nebbia non lo disturba: va dritto e {A} è fuori.",
     "L'alce miope scambia un coccodrillo per un ponte e lui, lusingato, fa attraversare {A}."
    ],
    "perde": [
     "L'alce miope si innamora di un tronco con due rami, e non lo lascia più. {A} fa gli auguri agli sposi."
    ],
    "ferito": [
     "L'alce miope centra ogni salice della palude e {A} esce pieno di foglie fin nei calzini."
    ],
    "male": [
     "L'alce miope gira intorno alla palude, riconosce la porta di casa e ci entra. {A} si arrende."
    ]
   }
  },
  "Zebra": {
   "tag": "",
   "partenza": {
    "ok": [
     "La zebra attraversa la piazza sulle righe bianche dipinte e {A} parte con i complimenti del vigile.",
     "I bambini contano le strisce della zebra: chi vince riceve un bacio sul naso e {A} fa da giudice."
    ],
    "perde": [
     "La zebra scappa dietro al carretto a righe del gelataio, convinta che sia suo cugino. {A} si gode il gelato."
    ],
    "ferito": [
     "La zebra scarta di lato per salutare un palo a strisce e {A} parte col gomito spellato."
    ]
   },
   "palude": {
    "ok": [
     "La zebra ha l'occhio per le righe: segue le ombre delle canne sul sodo e {A} non bagna le calze.",
     "Nella nebbia un bambino si è perso: la zebra a righe si vede da lontano e {A} lo riporta a casa."
    ],
    "perde": [
     "Il fango copre le strisce e la zebra, imbarazzata, scappa a lavarsi. {A} le tiene il segreto."
    ],
    "ferito": [
     "La zebra sgroppa per le zanzare: {A} esce dalla palude camminando come un'anatra."
    ],
    "male": [
     "La zebra, a strisce marroni di fango, non vuole essere vista: torna di notte a casa con {A}."
    ]
   }
  },
  "Renna Solitaria": {
   "tag": "",
   "partenza": {
    "ok": [
     "La renna solitaria detesta le feste e scappa subito: {A} parte al galoppo prima del discorso.",
     "La renna solitaria odia il chiasso: la piazza saluta {A} sottovoce, e si parte a meraviglia."
    ],
    "perde": [
     "Troppa gente per la renna solitaria: fila nel bosco senza salutare. {A} si carica le valigie."
    ],
    "ferito": [
     "La renna scappa dalla banda a tutta velocità e {A} saluta la piazza a testa in giù."
    ]
   },
   "palude": {
    "ok": [
     "La palude è deserta e la renna solitaria finalmente è felice: trotta leggera e porta {A} di là.",
     "La renna solitaria ha zoccoli larghi come piatti: non affonda nel fango e {A} arriva a riva."
    ],
    "perde": [
     "La renna solitaria trova una palude silenziosa e ci prende casa. {A} se ne va in punta di piedi."
    ],
    "ferito": [
     "La renna evita le rane, chiassose per i suoi gusti, e {A} sbatte contro ogni ramo."
    ],
    "male": [
     "Mille rane che gracidano sono troppe: la renna solitaria torna nella sua stalla, con {A}."
    ]
   }
  },
  "Cavallo da Circo": {
   "tag": "",
   "partenza": {
    "ok": [
     "La banda suona e il cavallo da circo si alza sulle zampe: {A} saluta in equilibrio e la piazza impazzisce.",
     "Un bimbo chiede quanto fa due più due: il cavallo batte quattro colpi e {A} raccoglie le monetine."
    ],
    "perde": [
     "Passa il carrozzone del circo: il cavallo annusa la segatura e gli va dietro. {A} saluta e parte."
    ],
    "ferito": [
     "Il cavallo fa la piroetta di saluto e {A} parte vedendo tutta la piazza girare."
    ]
   },
   "palude": {
    "ok": [
     "Il cavallo da circo cammina sui tronchi come sul filo: {A} attraversa tra le rane a bocca aperta.",
     "Una ranocchia triste per la nebbia: il cavallo fa il numero del cappello e {A} la vede ridere."
    ],
    "perde": [
     "Le rane gli chiedono tanti bis che il cavallo da circo resta lì in scena. {A} se ne va a fine numero."
    ],
    "ferito": [
     "Il cavallo da circo fa il salto del cerchio tra due canne: {A} resta con la testa nel cerchio."
    ],
    "male": [
     "Il cavallo è abituato a girare in tondo: fa un bel giro nella palude e riporta {A} in piazza."
    ]
   }
  },
  "Scopa Volante di Seconda Mano": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La scopa di seconda mano scoppietta, poi vola: il villaggio saluta col naso in su e {A} parte.",
     "Si parte! La scopa prima spazza la piazza per abitudine e il sindaco regala a {A} una moneta."
    ],
    "perde": [
     "La vecchia padrona riconosce la scopa, fischia e se la riprende. {A} resta lì con una paglia."
    ],
    "ferito": [
     "La scopa di seconda mano parte con uno scoppio e {A} decolla con i capelli a spazzola."
    ]
   },
   "palude": {
    "ok": [
     "La scopa vola a un palmo dal fango e spazza via le rane con garbo, per far passare {A}.",
     "La scopa si ferma a metà per riprendere fiato, poi starnuta e {A} atterra sulla riva giusta."
    ],
    "perde": [
     "La scopa di seconda mano si spezza in due sopra la palude. {A} la usa come bastone per guadare."
    ],
    "ferito": [
     "La scopa sbanda nella nebbia e {A} finisce a cavalcare il manico al contrario per un'ora."
    ],
    "male": [
     "Sopra la nebbia la scopa di seconda mano ritrova solo la strada di casa e riporta {A} in cucina."
    ]
   }
  },
  "Cane San Bernardo": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il San Bernardo lecca tutti quelli in piazza uno per uno e {A} parte dopo mezz'ora di baci.",
     "Un bimbo si è perso tra la folla: il San Bernardo lo annusa, lo riporta e {A} parte tra gli applausi."
    ],
    "perde": [
     "Il macellaio fa ciao con una salsiccia: il San Bernardo cambia padrone. {A} non può competere."
    ],
    "ferito": [
     "Il San Bernardo scodinzola forte per i saluti e {A} parte con le gambe frustate."
    ]
   },
   "palude": {
    "ok": [
     "Il San Bernardo fiuta la terra ferma sotto il fango: {A} segue il naso e arriva di là.",
     "Fa freddo nella nebbia: il cane si stende addosso a {A} come un piumone e poi attraversano."
    ],
    "perde": [
     "Il San Bernardo sente un richiamo, corre a salvare uno gnomo e resta con lui. {A} fa il tifo."
    ],
    "ferito": [
     "Il San Bernardo si scrolla e riempie {A} di fango: un orecchio resta tappato per tutto il giorno."
    ],
    "male": [
     "Il San Bernardo decide che {A} ha bisogno di soccorso e lo trascina a casa per la giacca: fine."
    ]
   }
  },
  "Bue": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il bue parte piano, così {A} ha il tempo di salutare ogni zia, cugino e gallina del villaggio.",
     "Si parte! Il bue tira il palco della banda per un pezzo e il villaggio canta dietro a {A}."
    ],
    "perde": [
     "Il contadino ha il campo da arare e si riprende il bue in piazza. {A} si fa dare una mela per il viaggio."
    ],
    "ferito": [
     "Il bue muove la coda per salutare e la stampa in faccia a {A}, che parte con un occhio gonfio."
    ]
   },
   "palude": {
    "ok": [
     "Il bue ara la palude a testa bassa, lento e sicuro: dietro resta un solco asciutto per {A}.",
     "La nebbia spaventa tutti, ma il bue rumina e va. {A} schiaccia un pisolino e si sveglia sulla riva."
    ],
    "perde": [
     "Il bue si ferma a ruminare nel fango più fondo e non sente ragioni. {A} scende e si arrangia."
    ],
    "ferito": [
     "Il bue va così piano nella palude che le zanzare fanno di {A} un colabrodo."
    ],
    "male": [
     "Nel fango il bue fa un passo al giorno. {A} fa due conti, torna alla stalla e si mette a tavola."
    ]
   }
  },
  "Zattera con la Vela": {
   "tag": "",
   "partenza": {
    "ok": [
     "La piazza è in discesa: la zattera scivola sui tronchi a vela gonfia e {A} parte salutando.",
     "La lavandaia stende i panni alla vela della zattera: asciugano al volo e {A} riceve un sapone in regalo."
    ],
    "perde": [
     "I falegnami hanno bisogno di legna e smontano la zattera in un attimo. A {A} resta la vela da sciarpa."
    ],
    "ferito": [
     "Una folata fa girare la vela della zattera: il palo dà a {A} una botta sulla nuca."
    ]
   },
   "palude": {
    "ok": [
     "Finalmente acqua: la zattera gonfia la vela nella nebbia e {A} attraversa la palude in piedi.",
     "Una famiglia di rane senza casa sale sulla zattera: {A} la porta fino a una ninfea di lusso."
    ],
    "perde": [
     "La zattera si incaglia tra le canne e le rane ci fanno condominio. {A} lascia loro anche le chiavi."
    ],
    "ferito": [
     "La vela sbatte nel vento e la corda strozza il dito di {A}, che ora punta verso est."
    ],
    "male": [
     "Il vento gira e la zattera riporta {A} fino al lavatoio di casa, comodamente, senza remare."
    ]
   }
  },
  "Canguro": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il canguro infila {A} nel marsupio e fa tre salti d'onore: la piazza grida «ancora!».",
     "Si parte! Il canguro raccoglie al volo il cappello di {A} e la piazza lo festeggia."
    ],
    "perde": [
     "Il canguro vede il circo, si fa assumere come saltatore e a {A} regala un biglietto."
    ],
    "ferito": [
     "Il canguro salta per salutare e {A} sbuca dal marsupio contro la campana."
    ]
   },
   "palude": {
    "ok": [
     "Il canguro fa tre balzi e la palude è finita: {A} arriva nel marsupio, al calduccio.",
     "Nel marsupio saltano dentro dieci rane: {A} canta in coro con loro fino all'altra riva."
    ],
    "perde": [
     "Il canguro salta troppo in alto e resta in cima a un albero. {A} gli manda un bacio da sotto."
    ],
    "ferito": [
     "Il marsupio si riempie di fango e {A} ci sta dentro fino al mento. ¦ Fango termale."
    ],
    "male": [
     "Il canguro salta all'indietro per evitare il fango e atterra davanti a casa. {A} si arrende."
    ]
   }
  },
  "Carrozza Rimasta Zucca a Metà": {
   "tag": "",
   "partenza": {
    "ok": [
     "Davanti alla piazza la carrozza a metà zucca si fa ammirare: {A} parte e i bimbi staccano un seme.",
     "La nonna voleva la minestra: {A} taglia una fetta dalla parte zucca e parte tra i baci."
    ],
    "perde": [
     "Scocca mezzogiorno e la carrozza torna tutta zucca. La mamma la porta in cucina, {A} si incammina."
    ],
    "ferito": [
     "La carrozza mezza zucca ha un sedile molliccio: {A} parte con il fondoschiena arancione."
    ]
   },
   "palude": {
    "ok": [
     "La parte di zucca galleggia e una ruota fa da remo: {A} attraversa la palude.",
     "Una rana affamata sale a bordo: {A} le offre un pezzo di zucca e lei indica il sentiero."
    ],
    "perde": [
     "Le rane scoprono che è una zucca e se la mangiano a tavola. {A} dice «buon appetito»."
    ],
    "ferito": [
     "La carrozza perde una ruota nel fango, {A} batte la testa e sente campanelli."
    ],
    "male": [
     "La mezza zucca marcisce nel fango: {A} rinuncia e porta a casa il purè per la cena."
    ]
   }
  },
  "Slitta coi Cani": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Niente neve, ma i cani della slitta tirano lo stesso: {A} parte facendo scintille sul selciato.",
     "Si parte! I cani della slitta abbaiano in coro per {A}, coprono la banda e la piazza batte le mani."
    ],
    "perde": [
     "I cani della slitta vedono il gatto del sindaco e spariscono con tutta la slitta. {A} agita la mano."
    ],
    "ferito": [
     "La slitta fa il giro della fontana a tutta e {A} parte coi denti che battono."
    ]
   },
   "palude": {
    "ok": [
     "La slitta galleggia come una zattera e i cani nuotano davanti: {A} attraversa la palude in crociera.",
     "I cani inseguono una rana fino in fondo alla palude e {A} si ritrova sulla riva giusta."
    ],
    "perde": [
     "La slitta si incastra, i cani vanno a fare il bagno e {A} arriva di là a forza di braccia."
    ],
    "ferito": [
     "I cani si scrollano tutti insieme e {A} si prende una secchiata di palude dalla testa ai piedi."
    ],
    "male": [
     "I cani annusano la palude, voltano il muso e tirano la slitta fino alla cuccia. Con {A} sopra."
    ]
   }
  },
  "Cicogna Robusta": {
   "tag": "",
   "partenza": {
    "ok": [
     "La cicogna prende {A} in un fagotto col becco e la piazza saluta: è la consegna più attesa.",
     "La cicogna restituisce al pasticcere il cappello rimasto sul campanile: {A} parte col premio, un bignè."
    ],
    "perde": [
     "Arriva una consegna urgente: la cicogna molla {A} in piazza e vola via con un altro fagotto."
    ],
    "ferito": [
     "La cicogna decolla col fagotto troppo pieno: {A} sbatte le ginocchia sul tetto del forno."
    ]
   },
   "palude": {
    "ok": [
     "La cicogna conosce la palude e fa passi alti tra le rane: {A} dondola nel fagotto senza uno schizzo.",
     "Nella nebbia un piccolo cigno è senza nido: la cicogna lo mette nel fagotto con {A} e lo consegna."
    ],
    "perde": [
     "La cicogna si ferma a pescare rane per cena e perde la voglia di volare. {A} la lascia mangiare."
    ],
    "ferito": [
     "La cicogna apre il becco per chiamare una rana: {A} cade di schiena su un ceppo."
    ],
    "male": [
     "La cicogna consegna solo al mittente: deposita {A} sul davanzale di casa con un inchino."
    ]
   }
  },
  "Cammello che Sputa": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il cammello sputa dritto nel trombone stonato, la banda suona meglio e {A} parte tra gli evviva.",
     "Si parte! Il cammello mira il gallo del campanile, fa centro, e la piazza acclama {A}."
    ],
    "perde": [
     "Il cammello sputa sul cappello del sindaco: confiscato in piazza. {A} paga la multa e cammina."
    ],
    "ferito": [
     "Il cammello si gira per salutare e sputa in faccia a {A}. ¦ Partenza appiccicosa."
    ]
   },
   "palude": {
    "ok": [
     "Un rospo enorme sbarra il passo, il cammello lo centra in un occhio, il rospo si sposta e {A} passa.",
     "Il cammello beve la palude in due sorsi, sputa fuori la rana e {A} passa sul fondo secco."
    ],
    "perde": [
     "Il cammello sfida una rana a chi sputa più lontano e non vuole smettere. {A} fa da sé."
    ],
    "ferito": [
     "Nella nebbia il cammello sputa controvento e {A} resta con la faccia lucida per un giorno."
    ],
    "male": [
     "Il cammello sputa sulla palude, fa dietrofront e scarica {A} sullo zerbino di casa."
    ]
   }
  },
  "Montone": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Il montone dà una cornata al gong della banda: si parte in perfetto orario e {A} saluta in groppa.",
     "La porta del granaio è bloccata: il montone la apre con una testata e il contadino ringrazia {A}."
    ],
    "perde": [
     "Il montone vede la sua faccia in una pentola lucida, la carica e resta a litigare. {A} li lascia fare."
    ],
    "ferito": [
     "Il montone parte a testa bassa senza avvisare: {A} finisce a pancia in giù in mezzo alla piazza."
    ]
   },
   "palude": {
    "ok": [
     "Il montone vede una riva dall'altra parte, prende la rincorsa e con due salti {A} è fuori dal fango.",
     "Un albero caduto chiude il passaggio alle anatre: il montone lo sposta di testa e {A} passa."
    ],
    "perde": [
     "Il montone carica una rana grande, rimbalza nel fango e ci resta a mollo. {A} gli augura buon bagno."
    ],
    "ferito": [
     "Il montone carica un tronco nella nebbia: {A} vola avanti e atterra di ginocchio."
    ],
    "male": [
     "Il montone carica la nebbia, gira su se stesso e riporta {A} a casa, convinto di aver vinto."
    ]
   }
  },
  "Biga Senza una Ruota": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La biga senza una ruota parte di sghimbescio, gira la fontana e {A} saluta due volte.",
     "Si parte! La biga di {A} fa scintille dal lato senza ruota, e i bambini credono siano fuochi d'artificio."
    ],
    "perde": [
     "La biga perde anche la seconda ruota davanti al sindaco: diventa una panchina. {A} si avvia."
    ],
    "ferito": [
     "La biga pende tutta da un lato e {A} parte con un torcicollo che guarda solo a sinistra."
    ]
   },
   "palude": {
    "ok": [
     "Nel fango la ruota non serve: la biga scivola di lato come una barca e {A} arriva a riva.",
     "La biga senza una ruota va in cerchio nella nebbia, finché {A} trova l'uscita al secondo giro."
    ],
    "perde": [
     "La biga affonda dal lato senza ruota e resta lì come un monumento. {A} le fa il saluto."
    ],
    "ferito": [
     "La biga sobbalza su un tronco e {A} ci sbatte così forte che il ginocchio suona come un coperchio."
    ],
    "male": [
     "Nella palude la biga gira in tondo e alla fine punta verso casa. {A} non ha cuore di fermarla."
    ]
   }
  },
  "Barca a Remi": {
   "tag": "",
   "partenza": {
    "ok": [
     "In mezzo alla piazza {A} rema sulla barca con le rotelle del carretto e la banda tiene il tempo.",
     "Il panettiere ha i sacchi pesanti: {A} li porta in barca fino al forno e parte con le focacce."
    ],
    "perde": [
     "Il pescatore si riprende la barca per la sua gara di pesca. {A} parte a piedi, coi remi in spalla."
    ],
    "ferito": [
     "La barca a remi in piazza non scivola: {A} rema sui ciottoli e parte con le braccia di gelatina."
    ]
   },
   "palude": {
    "ok": [
     "Nella palude finalmente si rema: {A} fila sull'acqua scura tra le rane che battono le mani.",
     "Un riccio non sa nuotare: {A} lo fa salire sulla barca e lui fa da vedetta nella nebbia."
    ],
    "perde": [
     "La barca si riempie d'acqua e le rane la prendono come piscina. {A} salva i remi e se ne va."
    ],
    "ferito": [
     "Il remo si impianta nel fango, {A} tira e si fa un nodo alla spalla."
    ],
    "male": [
     "Nella nebbia {A} rema tutto il giorno, approda al lavatoio del villaggio e va a mangiare."
    ]
   }
  },
  "Cavallo di Legno con le Ruote": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il villaggio intero spinge il cavallo di legno giù dalla piazza: {A} parte a razzo tra i cori.",
     "Si parte! I bambini tirano il cavallo di legno con lo spago e {A} saluta dall'alto."
    ],
    "perde": [
     "Il falegname scopre che il cavallo di legno era il suo banco da lavoro e se lo riprende. {A} va a piedi."
    ],
    "ferito": [
     "Il cavallo di legno prende un sasso in piazza e {A} parte con una scheggia nel pollice."
    ]
   },
   "palude": {
    "ok": [
     "La palude è piena d'acqua e il legno galleggia: {A} rema con le mani fino all'altra parte.",
     "Il cavallo di legno fila sui tronchi come un treno sui binari, e {A} non si bagna neanche un dito."
    ],
    "perde": [
     "Un castoro rapisce il cavallo di legno e se lo porta tra le canne. {A} si bagna fino alle ginocchia."
    ],
    "ferito": [
     "Le ruote del cavallo di legno schizzano fango all'insù e {A} esce con la maschera di bellezza."
    ],
    "male": [
     "Le ruote si piantano nel fango e il cavallo di legno si gonfia. {A} molla e va a fare merenda."
    ]
   }
  },
  "Giraffa": {
   "tag": "",
   "partenza": {
    "ok": [
     "La giraffa abbassa il collo a salutare la nonna al secondo piano e {A} parte tra gli «oooh».",
     "Il gatto del parroco è sul campanile: la giraffa lo tira giù e il gatto fa le fusa a {A}."
    ],
    "perde": [
     "La giraffa scopre il melo più alto del villaggio e non si muove più. {A} si porta una mela."
    ],
    "ferito": [
     "La giraffa passa sotto l'arco dei saluti col collo: l'arco prende {A} in testa."
    ]
   },
   "palude": {
    "ok": [
     "La giraffa vede sopra la nebbia la riva opposta: punta dritta e {A} arriva senza sbagliare.",
     "Un piccolo di airone è finito fuori dal nido: la giraffa lo rimette su, mentre {A} fa da scaletta."
    ],
    "perde": [
     "La giraffa resta a brucare le foglie di un salice in mezzo alla palude. {A} saluta verso l'alto."
    ],
    "ferito": [
     "La giraffa si china a bere e {A} scivola giù per il collo come su uno scivolo, fino al fango."
    ],
    "male": [
     "La giraffa dall'alto vede il camino di casa, preferisce la cena e riporta {A} al villaggio."
    ]
   }
  },
  "Tasso Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "La banda sveglia il tasso gigante, che sbadiglia più forte del trombone: la piazza acclama {A}.",
     "Si parte! Il tasso gigante scava un tunnel sotto la folla e {A} sbuca davanti al sindaco."
    ],
    "perde": [
     "Il tasso gigante scava una tana sotto il palco e ci va a dormire. {A} non riesce a tirarlo fuori."
    ],
    "ferito": [
     "Il tasso si sveglia di colpo al tamburo e {A} parte facendo la capriola oltre il muso."
    ]
   },
   "palude": {
    "ok": [
     "Il tasso gigante scava un canale, la palude ci si butta dentro e {A} attraversa sul secco.",
     "Il tasso gigante annusa i funghi nel fango, trova una strada sotterranea e {A} esce di là."
    ],
    "perde": [
     "Il tasso trova un tronco cavo comodissimo e comincia il letargo. {A} gli rimbocca il muschio."
    ],
    "ferito": [
     "Il tasso gigante scava nel fango e lancia zolle: una resta incollata in testa a {A}."
    ],
    "male": [
     "Il tasso scava sotto la palude e sbuca nell'orto di casa. {A} ci pianta i cavoli e non riparte."
    ]
   }
  },
  "Carro dei Fieni": {
   "tag": "",
   "partenza": {
    "ok": [
     "Dal fieno alto {A} saluta come sul palco, mentre i bambini saltano giù nel morbido.",
     "Una gallina cova nel fieno e fa l'uovo proprio al momento dei saluti: {A} parte con la colazione."
    ],
    "perde": [
     "Le mucche del villaggio vengono a salutare e si mangiano tutto il carico. A {A} resta una pagliuzza."
    ],
    "ferito": [
     "Nel fieno c'è un forcone dimenticato: {A} si siede e parte saltellando."
    ]
   },
   "palude": {
    "ok": [
     "Il carro semina fieno sul fango, {A} ci cammina sopra come su un tappeto e non bagna un calzino.",
     "Nella nebbia le rane tremano: {A} le infila nel fieno al caldo e loro lo ripagano col sentiero."
    ],
    "perde": [
     "Il fieno assorbe tutta la palude, il carro pesa come una montagna e resta lì. {A} scende e va."
    ],
    "ferito": [
     "Il carro dei fieni sobbalza su un ceppo e {A} mangia una bella manciata di paglia umida."
    ],
    "male": [
     "Il fieno prende umido e puzza di calzino: {A} riporta il carro a casa per stenderlo al sole."
    ]
   }
  },
  "Foca di Fiume": {
   "tag": "",
   "partenza": {
    "ok": [
     "La foca di fiume applaude la banda con le pinne e tiene una palla sul muso: {A} parte da star.",
     "Si parte! La foca di fiume scivola sul pavimento bagnato della piazza e {A} fa surf."
    ],
    "perde": [
     "La foca vede il secchio del pescivendolo e si fa assumere subito. {A} parte senza di lei."
    ],
    "ferito": [
     "La foca di fiume avanza a saltelli sul selciato e {A} parte coi denti che ballano."
    ]
   },
   "palude": {
    "ok": [
     "La foca di fiume scivola sulla pancia nel fango, più veloce di un carro, con {A} in groppa.",
     "La foca di fiume tiene il muso fuori, fiuta l'acqua pulita e porta {A} fino alla riva."
    ],
    "perde": [
     "La foca ritrova il suo fiume in fondo alla palude e saluta con la pinna. {A} risale sulla riva."
    ],
    "ferito": [
     "La foca si tuffa a sorpresa e {A} riemerge con le alghe al posto dei capelli."
    ],
    "male": [
     "La foca di fiume risale un ruscello fino alla fontana di casa. {A} scende e si asciuga."
    ]
   }
  },
  "Pecorone da Corsa": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il pecorone fa lo scatto da campione in mezzo alla piazza e {A} parte davanti a tutti i saluti.",
     "Il nonno vuole tosarlo per fare una sciarpa: il pecorone concede un ricciolo e {A} parte con un abbraccio."
    ],
    "perde": [
     "Passa il gregge del villaggio e il pecorone da corsa si accoda. {A} resta lì con la sella."
    ],
    "ferito": [
     "Il pecorone parte come una saetta: {A} si aggrappa alla lana e viaggia coi capelli ritti."
    ]
   },
   "palude": {
    "ok": [
     "La lana del pecorone galleggia: {A} attraversa la palude su una barchetta di ricci.",
     "Nella nebbia il pecorone bela e le rane rispondono: {A} segue il coro fino alla riva."
    ],
    "perde": [
     "La lana si impregna di fango, il pecorone pesa il triplo e va ad asciugarsi al sole. {A} non aspetta."
    ],
    "ferito": [
     "Il pecorone si scrolla la lana fradicia e {A} si ritrova le orecchie piene di ricci bagnati."
    ],
    "male": [
     "Il pecorone segue una pecora immaginaria nella nebbia fino al cortile di casa: {A} si arrende."
    ]
   }
  },
  "Volpe Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "La volpe gigante fa gli occhioni alla piazza e tutti riempiono la borsa di {A} di salame.",
     "Si parte! La volpe gigante agita la coda come un ventaglio e il villaggio saluta {A} incantato."
    ],
    "perde": [
     "La volpe vede le galline del sindaco e si trasferisce nel pollaio. {A} finge di non conoscerla."
    ],
    "ferito": [
     "La volpe gigante scatta per un profumino e {A} parte con la testa nel banco del formaggio."
    ]
   },
   "palude": {
    "ok": [
     "La volpe gigante guarda dove mette le zampe l'airone e fa uguale: {A} passa senza fango.",
     "La volpe gigante convince le rane che è una di loro, e loro indicano a {A} il passaggio."
    ],
    "perde": [
     "La volpe fiuta un pollaio di là dalla palude e scappa avanti da sola. {A} arranca nel fango."
    ],
    "ferito": [
     "La volpe scrolla la coda bagnata proprio sulla faccia di {A}, che odora di volpe fino a sera."
    ],
    "male": [
     "La volpe gigante è furba: di là c'è fango, di qua c'è casa. Sceglie casa, con {A}."
    ]
   }
  },
  "Tacchino Reale": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il tacchino reale apre la coda a ventaglio davanti al sindaco e {A} parte come in parata.",
     "La bimba non ha mai visto una piuma dorata: il tacchino gliene regala una e {A} parte sorridendo."
    ],
    "perde": [
     "Il tacchino sente la parola «pranzo» nel discorso del sindaco e scappa. {A} non lo biasima."
    ],
    "ferito": [
     "Il tacchino fa la ruota proprio mentre {A} sale: piume nel naso e occhi che lacrimano."
    ]
   },
   "palude": {
    "ok": [
     "Il tacchino fa «glu glu» e le rane si fermano incantate: {A} passa sui tronchi in pace.",
     "Nella nebbia il tacchino apre la coda colorata: {A} la segue come una bandiera ed è fuori."
    ],
    "perde": [
     "Il tacchino si sporca la coda, si offende e si chiude in un cespuglio. {A} lo lascia sbollire."
    ],
    "ferito": [
     "Il tacchino si agita per le rane e le ali sbattono in faccia a {A}: un occhio gonfio."
    ],
    "male": [
     "Il tacchino reale non intende sporcarsi e ordina di rientrare al pollaio: {A} obbedisce."
    ]
   }
  },
  "Portantina con Quattro Servitori Stanchi": {
   "tag": "",
   "partenza": {
    "ok": [
     "La banda suona, i quattro servitori si svegliano e sollevano {A}: la piazza fa la ola.",
     "Si parte! I servitori stanchi fanno un inchino, restano giù, e la piazza solleva {A} e loro tra le risate."
    ],
    "perde": [
     "I servitori posano la portantina in piazza, ordinano una granita e non si alzano più. {A} sì."
    ],
    "ferito": [
     "I servitori sbadigliano insieme e la portantina si inclina: {A} parte col mento a terra."
    ]
   },
   "palude": {
    "ok": [
     "I servitori stanchi non vogliono fermarsi nel fango: per paura, corrono fino a riva con {A}.",
     "Nella nebbia i servitori si addormentano camminando, e nel sonno portano {A} sulla strada giusta."
    ],
    "perde": [
     "I servitori mettono i piedi a mollo nella palude e non escono più. Dalla riva, {A} fa ciao."
    ],
    "ferito": [
     "I servitori stanchi inciampano tutti e quattro e {A} fa il bagno di fango con la portantina."
    ],
    "male": [
     "I servitori annunciano sciopero davanti al fango e riportano {A} a casa, per la pausa."
    ]
   }
  },
  "Cavallo del Postino": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il cavallo del postino si ferma a ogni portone della piazza e {A} parte con lettere di auguri.",
     "La vedova del mulino aspettava posta da un anno: il cavallo la trova nella borsa e {A} gliela dà."
    ],
    "perde": [
     "Il postino torna dalle ferie e riprende il cavallo davanti a tutti. {A} parte con un francobollo."
    ],
    "ferito": [
     "Il cavallo del postino sente il cane del farmacista e sgroppa: {A} parte col sedere indolenzito."
    ]
   },
   "palude": {
    "ok": [
     "Il cavallo del postino conosce ogni scorciatoia: passa dietro tre salici e {A} è di là.",
     "Una rana aspetta una lettera dalla cugina: il cavallo la consegna e {A} riceve il sentiero in regalo."
    ],
    "perde": [
     "Nella palude abitano mille rane senza posta: il cavallo del postino resta a servirle. {A} le saluta."
    ],
    "ferito": [
     "Il cavallo si ferma di colpo davanti a una buca delle lettere di canne: {A} vola di muso."
    ],
    "male": [
     "Finito il turno, il cavallo del postino torna all'ufficio a timbrare, e {A} va a casa a piedi."
    ]
   }
  },
  "Carro del Circo": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Il carro del circo si apre in piazza: coriandoli, trombette e {A} che parte come numero di punta.",
     "Il clown del carro tira fuori un fiore di stoffa per la nonna: {A} parte tra le lacrime di risate."
    ],
    "perde": [
     "Il direttore del circo rivuole il carro per lo spettacolo delle tre. {A} parte con un biglietto omaggio."
    ],
    "ferito": [
     "Il cannone dei coriandoli spara al momento sbagliato: {A} parte col singhiozzo da spavento."
    ]
   },
   "palude": {
    "ok": [
     "Dal carro del circo si tira fuori la fune: {A} attraversa la palude camminando in equilibrio.",
     "Le rane salgono sul carro a fare il numero e tirano le redini: {A} arriva di là tra gli applausi."
    ],
    "perde": [
     "Il carro del circo affonda e le rane ci aprono un tendone tutto loro. {A} compra un biglietto e va."
    ],
    "ferito": [
     "Nel fango il trampolino del carro scatta da solo: {A} vola e atterra di pancia su un ceppo."
    ],
    "male": [
     "Il circo del villaggio suona la campanella delle prove: il carro fa marcia indietro e {A} torna a casa."
    ]
   }
  },
  "Mulo del Mugnaio": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il mulo del mugnaio sparge farina in piazza e a luglio sembrano tutti nevicati: {A} parte come sulla neve.",
     "La vicina ha una torta da infornare: il mulo porta il sacco di farina e {A} riceve la prima fetta."
    ],
    "perde": [
     "Il mulino si ferma senza il suo mulo: il mugnaio corre a riprenderselo. {A} va con la sua sacca."
    ],
    "ferito": [
     "Il mulo scarica il sacco di farina sul piede di {A}, che parte zoppicando in una nuvola bianca."
    ]
   },
   "palude": {
    "ok": [
     "La farina sul dorso del mulo si impasta col fango e fa crosta: {A} ci cammina sopra.",
     "Il mulo segue l'odore del forno di là dalla palude, dritto come un filo: {A} arriva al pane caldo."
    ],
    "perde": [
     "Il mulo sente la macina che cigola e torna a girarla. {A} prosegue con un sacco in meno."
    ],
    "ferito": [
     "Il mulo inciampa in un sasso e il sacco si apre: {A} starnutisce farina fino a sera."
    ],
    "male": [
     "Il mulo sa solo la strada di andata e ritorno dal mulino: ci riporta {A}, che rinuncia alla taglia."
    ]
   }
  },
  "Emù": {
   "tag": "",
   "partenza": {
    "ok": [
     "L'emù fa il suo verso da tamburo, la banda lo copia e {A} parte su un ritmo mai sentito.",
     "L'emù ruba il cappello al sindaco, poi lo rende con un inchino: la piazza applaude {A}."
    ],
    "perde": [
     "L'emù, curioso di tutto, infila la testa in una finestra e resta a cena lì. {A} si avvia col cappello."
    ],
    "ferito": [
     "L'emù becca il bottone lucido sul colletto di {A}, che parte con il collo pizzicato."
    ]
   },
   "palude": {
    "ok": [
     "L'emù alza le zampe altissime e pesta solo ciuffi d'erba: {A} passa senza una goccia.",
     "L'emù vede un luccichio nella nebbia, lo segue ed è la lanterna della riva: {A} è di là."
    ],
    "perde": [
     "L'emù vede un bel sasso lucido e va a covarlo, convinto che sia un uovo. {A} continua."
    ],
    "ferito": [
     "L'emù corre a zigzag tra le canne e {A} sbatte il gomito contro un ramo: sbucciato."
    ],
    "male": [
     "L'emù cambia idea a metà fango e corre nella direzione opposta: {A} si ritrova nell'orto di casa e smette lì."
    ]
   }
  },
  "Lontra Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "La lontra fa la capriola in piazza, lancia un sassolino in aria e lo riprende: {A} parte tra gli applausi.",
     "La lontra trova il bottone perso del sindaco nella fontana e {A} parte con la benedizione."
    ],
    "perde": [
     "La lontra scopre il laghetto del mulino, si mette a galla a dormire. {A} le manda un bacio e prosegue."
    ],
    "ferito": [
     "La lontra sguscia tra i piedi di {A} durante i saluti: capitombolo e tallone dolorante."
    ]
   },
   "palude": {
    "ok": [
     "La lontra nuota a pancia in su, {A} sta sopra come su un materassino e fa merenda.",
     "La lontra trova un tronco che galleggia, lo spinge col muso e {A} ci attraversa la palude."
    ],
    "perde": [
     "La lontra trova altre lontre e va a fare la scivolata. {A} le augura buon divertimento."
    ],
    "ferito": [
     "La lontra si scrolla il pelo proprio di fianco a {A}: acqua negli occhi e mal di orecchie."
    ],
    "male": [
     "La lontra non smette più di giocare: {A} la guarda finché si fa tardi, poi torna a casa per cena."
    ]
   }
  },
  "Carretto dei Gelati": {
   "tag": "r",
   "partenza": {
    "ok": [
     "Il carretto suona il suo campanello, la piazza fa la fila e {A} parte con un cono doppio in mano.",
     "Il gelataio regala coppette ai bimbi tristi, che salutano {A} coi baffi di panna."
    ],
    "perde": [
     "Il gelataio si riprende il carretto per la festa in piazza. {A} va avanti con uno stecco in mano."
    ],
    "ferito": [
     "Il carretto parte di scatto e una pallina ghiacciata centra il naso di {A}: si parte starnutendo."
    ]
   },
   "palude": {
    "ok": [
     "Il ghiaccio del carretto si versa sul fango e lo indurisce: {A} attraversa come su una pista.",
     "Le rane accaldate comprano il gelato e per pagare spingono il carretto di {A} fino a riva."
    ],
    "perde": [
     "Il carretto si scioglie nella palude e diventa una pozza alla vaniglia. {A} lecca il dito e va."
    ],
    "ferito": [
     "{A} mangia troppi gelati nella nebbia, per non farli sciogliere: mal di testa da ghiaccio."
    ],
    "male": [
     "Il ghiaccio sta finendo: {A} riporta di corsa il carretto in ghiacciaia, e addio caccia."
    ]
   }
  },
  "Yak": {
   "tag": "",
   "partenza": {
    "ok": [
     "Lo yak ha il pelo lungo fino a terra: la piazza ci nasconde bigliettini e {A} parte tra mille auguri.",
     "La nonna filatrice pettina lo yak, ne fa un berretto in un attimo e {A} parte elegante."
    ],
    "perde": [
     "Il sarto vuole tutta la lana dello yak e lo invita in bottega. {A} parte col berretto."
    ],
    "ferito": [
     "Lo yak saluta con la coda soffice sul collo di {A}, che parte col solletico addosso fino a sera."
    ]
   },
   "palude": {
    "ok": [
     "Lo yak cammina nel fango col suo pelo come un tappeto e {A} non bagna neanche un laccio.",
     "Lo yak trova una strada sicura tra i canneti come sui suoi sentieri di montagna: {A} passa."
    ],
    "perde": [
     "La pelliccia dello yak si inzuppa e pesa quanto una casa: si ferma. {A} scende e va."
    ],
    "ferito": [
     "Il pelo dello yak, bagnato, si attorciglia ai piedi di {A}, che cade in avanti: gomito sbucciato."
    ],
    "male": [
     "Lo yak odia il caldo umido: si volta verso la montagna di casa e {A} torna indietro con lui."
    ]
   }
  },
  "Alano": {
   "tag": "",
   "partenza": {
    "ok": [
     "L'alano prova a salire in groppa a {A}: la piazza ride, poi si scambiano i posti e si parte.",
     "Il sindaco offre la mano, l'alano gli dà la zampa: la piazza si commuove e {A} parte tra i baci."
    ],
    "perde": [
     "L'alano sente il padrone di una volta fischiare dalla finestra e scappa. {A} si fa una passeggiata."
    ],
    "ferito": [
     "L'alano scodinzola in piazza e la coda batte sulle ginocchia di {A}, che parte zoppicando."
    ]
   },
   "palude": {
    "ok": [
     "L'alano annusa l'aria, sente il pane della locanda di là e tira dritto con {A} in groppa.",
     "Nella nebbia un pastorello cerca la sua capretta: l'alano la trova e {A} riceve una forma di pane."
    ],
    "perde": [
     "L'alano trova il bastone più bello del mondo e corre a casa a seppellirlo. {A} va avanti senza."
    ],
    "ferito": [
     "L'alano si scrolla con la forza di un temporale: {A} finisce a terra e si rialza col naso gonfio."
    ],
    "male": [
     "L'alano vede il fango, si sdraia a pancia in su per i grattini e {A} rinuncia alla taglia per grattarlo."
    ]
   }
  },
  "Tricheco": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il tricheco batte le pinne e i baffi fanno ridere la piazza: {A} parte tra gli evviva.",
     "Il fornaio non ha il mattarello: il tricheco presta la zanna e {A} parte con il pane caldo."
    ],
    "perde": [
     "Il tricheco scopre la vasca del sindaco e ci si installa. {A} parte con le proprie gambe."
    ],
    "ferito": [
     "Il tricheco starnuta fortissimo nei baffi e {A} parte con le orecchie che fischiano."
    ]
   },
   "palude": {
    "ok": [
     "Il tricheco scivola sul fango come sul ghiaccio e {A} sta in sella come in carrozza.",
     "Il tricheco aggancia una radice con le zanne, tira e spalanca un passaggio per {A}."
    ],
    "perde": [
     "Il tricheco si addormenta nell'acqua tiepida e ronfa fortissimo. {A} va avanti di soppiatto."
    ],
    "ferito": [
     "Il tricheco si rotola nel fango e i suoi baffi ruvidi grattano la guancia di {A}."
    ],
    "male": [
     "Il tricheco dice «troppo caldo», si trascina a casa di {A} e si infila nella cantina: caccia finita."
    ]
   }
  },
  "Cavallo Miope": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il cavallo miope saluta con affetto la statua del fondatore: tutta la piazza ride e brinda a {A}.",
     "Il cavallo miope annusa una bimba, la scambia per una mela e le dà un bacio: {A} parte tra gli «ooh»."
    ],
    "perde": [
     "Il cavallo miope scambia il carro del fieno per la sua stalla e ci entra. {A} lo lascia dormire e prosegue."
    ],
    "ferito": [
     "Il cavallo miope parte dal lato sbagliato e {A} va a sbattere con la fronte contro la porta del forno."
    ]
   },
   "palude": {
    "ok": [
     "Il cavallo miope non vede il pericolo, ma sente le rane cantare sul sodo: {A} segue il coro.",
     "Il cavallo miope scambia un tronco per un cavallo e lo corteggia: fa da ponte e {A} attraversa."
    ],
    "perde": [
     "Il cavallo miope segue una mucca credendola {A}. Invano chiamarlo: la caccia prosegue senza."
    ],
    "ferito": [
     "Il cavallo miope va contro un salice e {A} finisce tra i rami: ne esce con un bel bernoccolo."
    ],
    "male": [
     "Senza occhiali il cavallo miope gira in tondo e torna al cancello di casa: {A} si arrende."
    ]
   }
  },
  "Cinghiale Goloso": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il cinghiale goloso assaggia tutti i dolci dei saluti e dà il voto col grugnito: {A} parte in festa.",
     "La pasticciera cerca un assaggiatore: il cinghiale dice «buono» e lei regala a {A} una crostata."
    ],
    "perde": [
     "Il cinghiale goloso resta sotto il tavolo dei dolci e non se ne va più. {A} parte senza nemmeno un biscotto."
    ],
    "ferito": [
     "Il cinghiale sfreccia verso la torta e {A} ci finisce dentro: glassa nel naso e starnuti a catena."
    ]
   },
   "palude": {
    "ok": [
     "Il cinghiale goloso sente profumo di funghi di là: trotta sicuro nel fango con {A} in groppa.",
     "Il cinghiale trova tartufi nella nebbia e li vende alle rane: in cambio loro indicano la riva a {A}."
    ],
    "perde": [
     "Il cinghiale trova un cespo di ghiande da record e non lo molla. {A} gliele lascia tutte."
    ],
    "ferito": [
     "Il cinghiale mangia bacche strane e singhiozza: a ogni sobbalzo {A} batte il mento."
    ],
    "male": [
     "Il cinghiale ha fame di casa: corre fino alla dispensa di {A} e la caccia va a monte."
    ]
   }
  },
  "Carro dei Formaggi": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il carro dei formaggi profuma la piazza: tutti vengono ad assaggiare e salutano {A} a bocca piena.",
     "Una forma rotola dal carro, il sindaco la insegue e la banda lo accompagna: {A} parte in allegria."
    ],
    "perde": [
     "Il casaro vende il carro a una signora, ruote comprese. {A} va avanti con una crosta di formaggio."
    ],
    "ferito": [
     "Una forma di formaggio cade dal carro sul piede di {A}, che saluta tutti saltellando."
    ]
   },
   "palude": {
    "ok": [
     "Le forme rotonde del carro fanno da pietre di guado: {A} salta di formaggio in formaggio.",
     "La puzza del carro scaccia le zanzare in un colpo solo: {A} passa senza un pizzico."
    ],
    "perde": [
     "Le rane scoprono il banchetto e trascinano il carro sotto. {A} salva un pezzetto e va avanti."
    ],
    "ferito": [
     "Il formaggio più maturo si spalma nel caldo: {A} puzza tanto che ha la nausea per un giorno."
    ],
    "male": [
     "Il formaggio sta andando a male: {A} volta il carro, lo riporta in cantina e non riparte più."
    ]
   }
  },
  "Dromedario": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il dromedario beve la botte intera della piazza e la banda ride: {A} parte col cappello di paglia.",
     "Il dromedario porta sulla gobba il nonno fino alla panchina: il nonno ringrazia {A} con un bacio."
    ],
    "perde": [
     "Il dromedario trova il mucchio di sabbia del muratore e si sdraia lì. {A} non lo smuove."
    ],
    "ferito": [
     "Il dromedario si inginocchia a scatti e {A} fa un volo in avanti: ginocchia gonfie come meloni."
    ]
   },
   "palude": {
    "ok": [
     "Il dromedario ha scorta d'acqua pulita: rifiuta quella del fango e porta {A} di là in fretta.",
     "Il dromedario cammina a passi larghi e la nebbia non lo confonde: {A} arriva dall'altra parte."
    ],
    "perde": [
     "Il dromedario, offeso dal fango, sogna le dune e se ne va. {A} prosegue da sé."
    ],
    "ferito": [
     "Il dromedario rumina una canna e sputa foglie in faccia a {A}, che ha l'occhio gonfio."
    ],
    "male": [
     "Il dromedario preferisce la sabbia del cortile di {A}: ci torna di corsa e la caccia finisce."
    ]
   }
  },
  "Oca Gigante": {
   "tag": "r",
   "partenza": {
    "ok": [
     "L'oca gigante apre le ali e fa da ombrello a tutta la banda sotto la pioggia: {A} parte applaudendo.",
     "L'oca gigante becca il nastro del sindaco e la festa ricomincia da capo: {A} parte con doppi saluti."
    ],
    "perde": [
     "L'oca gigante vede il suo riflesso nell'ottone della tromba e va a sfidarlo per ore. {A} parte da sé."
    ],
    "ferito": [
     "L'oca gigante starnazza il saluto a un palmo dall'orecchio di {A}, che ci sente a metà."
    ]
   },
   "palude": {
    "ok": [
     "L'oca gigante gonfia il petto e fila sull'acqua come una nave: {A} attraversa col vento in faccia.",
     "L'oca gigante fa la voce grossa e anche il serpente di palude le cede il passo, con {A} dietro."
    ],
    "perde": [
     "L'oca gigante trova il suo stagno del cuore e non ne esce più. {A} raccoglie una piuma e va."
    ],
    "ferito": [
     "L'oca gigante si tuffa per un pesciolino e {A} fa una capriola nel fango: schiena indolenzita."
    ],
    "male": [
     "L'oca gigante decide che è ora della nanna, vola con {A} fino al pollaio di casa e la caccia finisce."
    ]
   }
  },
  "Levriero Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il levriero gigante rincorre il cappello del giudice, lo riporta e {A} parte tra gli applausi.",
     "Il levriero fa tre giri della piazza in un soffio, la banda suona più in fretta e {A} parte."
    ],
    "perde": [
     "Il levriero vede una lepre lontana e diventa un puntino. {A} parte con il collare in mano."
    ],
    "ferito": [
     "Il levriero scatta e {A} non fa in tempo a salirci: tonfo sul coccige."
    ]
   },
   "palude": {
    "ok": [
     "Il levriero vola sul fango sfiorandolo appena e {A}, col vento in faccia, è subito di là.",
     "Il levriero trova nella nebbia il pallone di un bimbo, lo riporta e {A} ne riceve un abbraccio."
    ],
    "perde": [
     "Il levriero torna in paese a dormire sul divano del sindaco. {A} attraversa a grandi passi."
    ],
    "ferito": [
     "Il levriero salta l'ultimo metro troppo corto e {A} fa un tuffo: acqua nel naso."
    ],
    "male": [
     "Il levriero trema a zampe bagnate e riporta {A} di filato sul tappeto di casa: caccia finita."
    ]
   }
  },
  "Barroccio del Mercante": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il mercante regala dal barroccio un nastro a ogni zia: {A} parte tra un mare di fiocchi.",
     "Il barroccio ha pentole e campanelli: tintinna più della banda e la piazza acclama {A}."
    ],
    "perde": [
     "Il mercante offre il barroccio al sindaco per due monete. Affare fatto: {A} parte con lo zaino."
    ],
    "ferito": [
     "Dal barroccio cade una padella sulla testa di {A}, che parte con il cranio che rintocca."
    ]
   },
   "palude": {
    "ok": [
     "Il barroccio ha gli stivali in offerta: {A} li calza e attraversa la palude fischiettando.",
     "{A} regala alle rane gli ombrellini del barroccio: loro, contente, indicano la strada asciutta."
    ],
    "perde": [
     "Il barroccio si impantana col carico e le rane ci aprono un mercato. {A} saluta i nuovi padroni."
    ],
    "ferito": [
     "Il barroccio si piega nella buca e {A} si ritrova in braccio venti mestoli, più un bernoccolo."
    ],
    "male": [
     "La merce del barroccio si bagna: {A} rinuncia e torna a casa a stenderla al sole."
    ]
   }
  },
  "Daino": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il daino ha le macchie come coriandoli: i bambini provano a contarle e {A} parte a suon di numeri.",
     "Il daino ascolta la banda, muove le orecchie a tempo e la piazza si scioglie davanti a {A}."
    ],
    "perde": [
     "Il daino vede un retino da farfalle, ha paura e scappa nel bosco. {A} raccoglie il retino e prosegue."
    ],
    "ferito": [
     "Il daino si impaurisce dei piatti e salta: {A} sbatte la fronte contro le corna."
    ]
   },
   "palude": {
    "ok": [
     "Il daino salta di ciuffo in ciuffo come in una danza e porta {A} di là senza un goccio.",
     "Il daino ha le orecchie a parabola: sente l'acqua corrente e {A} trova l'uscita."
    ],
    "perde": [
     "Il daino si spaventa per un rospo che gracida forte e scappa nel bosco. {A} continua."
    ],
    "ferito": [
     "Il daino scarta di colpo tra le canne e {A} finisce in un roveto: graffi ovunque."
    ],
    "male": [
     "Il daino si sdraia davanti alla nebbia e non si muove: {A} lo riporta a casa e rinuncia."
    ]
   }
  },
  "Asino Testardo": {
   "tag": "r",
   "partenza": {
    "ok": [
     "L'asino testardo non vuole partire, poi sente la nonna di {A} e va: la piazza piange dal ridere.",
     "Si parte! L'asino testardo va all'indietro, così {A} saluta il villaggio di faccia fino al bosco."
    ],
    "perde": [
     "L'asino testardo si siede in piazza e diventa un monumento. {A} gli mette un fiore e va. ¦ Di marmo."
    ],
    "ferito": [
     "L'asino testardo molla la corda di colpo e {A} parte con un ruzzolone davanti a tutti."
    ]
   },
   "palude": {
    "ok": [
     "La palude prova a tirare giù l'asino testardo, che per dispetto va in su: {A} passa all'asciutto.",
     "{A} dice all'asino «resta qui», lui attraversa subito la palude solo per dispetto."
    ],
    "perde": [
     "L'asino testardo dichiara che quel fango è suo e nessuno lo sposta. {A} si arrende e scende."
    ],
    "ferito": [
     "L'asino testardo si ferma di botto e {A} continua da sé, di faccia, nel fango."
    ],
    "male": [
     "L'asino punta i piedi al bordo della palude. Dopo sei ore {A} cede e tornano a casa."
    ]
   }
  },
  "Maiale": {
   "tag": "",
   "partenza": {
    "ok": [
     "La piazza ride: {A} saluta in sella al maiale, che grugnisce a tempo con la banda.",
     "Il nonno ha perso il dente d'oro tra i ciottoli: il maiale lo fiuta e {A} parte tra gli abbracci."
    ],
    "perde": [
     "La fruttivendola ha un cesto di mele marce: il maiale ci si tuffa. {A} non ha il coraggio di tirarlo."
    ],
    "ferito": [
     "Il maiale sfreccia tra le gambe della banda: {A} finisce con la tromba del suonatore sul naso."
    ]
   },
   "palude": {
    "ok": [
     "Il fango per il maiale è festa: ci sguazza fino all'altra riva e {A} gli tiene le orecchie.",
     "Il maiale trova nel fango un tartufo grande come una mela e {A} lo regala a una rana guida."
    ],
    "perde": [
     "Il maiale si sdraia nel fango, felice come un re, e non si muove. {A} gli tiene compagnia un po' e va."
    ],
    "ferito": [
     "Il maiale si rotola nel fango senza far scendere nessuno: {A} si rialza con la caviglia gonfia."
    ],
    "male": [
     "Il maiale si ricorda della mangiatoia di casa e ci corre: {A} lo segue e si siede a tavola."
    ]
   }
  },
  "Gallina": {
   "tag": "",
   "partenza": {
    "ok": [
     "La gallina di {A} depone un uovo sul palco della banda: per il villaggio è un buon augurio.",
     "Si parte! La gallina cammina davanti con la testa alta, e {A} dietro, con la piazza che ride."
    ],
    "perde": [
     "La gallina vede il gallo del sindaco e mette su famiglia. {A} rinuncia a fare il terzo incomodo."
    ],
    "ferito": [
     "{A} prova a sedersi sulla gallina, che protesta a beccate sul naso. ¦ Partenza col naso rosso."
    ]
   },
   "palude": {
    "ok": [
     "La gallina mangia tutte le zanzare della palude, e {A} attraversa senza una puntura.",
     "La gallina svolazza da ciuffo a ciuffo: dove si posa regge, e {A} la segue passo passo."
    ],
    "perde": [
     "La gallina trova un nido di canne e si mette a covare. {A} le promette di tornare a vedere i pulcini."
    ],
    "ferito": [
     "La gallina sbatte le ali nel fango e sulla faccia di {A} restano un sacco di piume."
    ],
    "male": [
     "La gallina ha paura delle rane e torna al pollaio di corsa, e {A} la segue fino a casa."
    ]
   }
  },
  "Tartaruga": {
   "tag": "",
   "partenza": {
    "ok": [
     "La banda suona tre volte lo stesso pezzo prima che la tartaruga esca: {A} parte con un bis.",
     "La tartaruga porta a casa sul guscio un bimbo stanco e {A} cammina accanto, felice."
    ],
    "perde": [
     "La tartaruga si chiude nel guscio per i botti della festa e non esce. {A} bussa, saluta e parte."
    ],
    "ferito": [
     "La tartaruga va così piano che {A} si appisola sul guscio e parte col torcicollo."
    ]
   },
   "palude": {
    "ok": [
     "La tartaruga è lenta ma nuota bene: tiene la testa fuori e {A} arriva di là senza bagnarsi.",
     "Nel fango c'è una tartarughina capovolta: la grande la rigira e {A} saluta tutte e due."
    ],
    "perde": [
     "La tartaruga incontra una cugina nella palude e le chiacchiere durano anni. {A} non resta a sentire."
    ],
    "ferito": [
     "La tartaruga si infila nel guscio per una rana: {A} scivola giù e batte il coccige."
    ],
    "male": [
     "La tartaruga fa dietrofront: tre giorni dopo {A} bussa a casa, giusto in tempo per il dolce."
    ]
   }
  },
  "Cavallo a Dondolo": {
   "tag": "",
   "partenza": {
    "ok": [
     "La banda suona, {A} dondola a tempo sul cavallo a dondolo e la piazza intera si mette a ondeggiare.",
     "Si parte! Il fabbro dà una spinta e il cavallo a dondolo scivola giù per la discesa con {A}."
    ],
    "perde": [
     "Un bimbo si mette a piangere e {A} gli cede il cavallo a dondolo: si parte con un bacio in fronte."
    ],
    "ferito": [
     "Il cavallo a dondolo dondola troppo e {A} parte con un volo oltre le orecchie di legno."
    ]
   },
   "palude": {
    "ok": [
     "Il cavallo a dondolo ha i piedi curvi che non affondano: {A} dondola sul fango fino a riva.",
     "La nebbia fa venire sonno, ma il cavallo a dondolo culla {A} e il vento li porta di là."
    ],
    "perde": [
     "Il cavallo a dondolo resta in una buca di fango a far dondolare le rane. {A} se ne va ridendo."
    ],
    "ferito": [
     "Il cavallo a dondolo scatta all'indietro e {A} si ritrova col mal di mare tra le rane."
    ],
    "male": [
     "Il cavallo a dondolo si impantana e dondola sul posto. A sera, con fame, {A} rientra a casa."
    ]
   }
  },
  "Manico di Scopa": {
   "tag": "",
   "partenza": {
    "ok": [
     "{A} galoppa sul manico di scopa nella piazza e i bimbi fanno la carovana dietro. ¦ Gran partenza.",
     "La fornaia ha la farina per terra: {A} dà una spazzata col manico di scopa e riceve un panino caldo."
    ],
    "perde": [
     "La strega del mercato riconosce il suo manico e se lo riprende. {A} si scusa e parte con la paletta."
    ],
    "ferito": [
     "{A} parte galoppando sul manico di scopa e inciampa subito: ginocchio sbucciato davanti alla banda."
    ]
   },
   "palude": {
    "ok": [
     "Il manico di scopa fa da asta: {A} lo pianta nel fango e salta di zolla in zolla.",
     "Nel buio una ranocchia ha la zampa nel fango: {A} le porge il manico e la tira su."
    ],
    "perde": [
     "Il manico di scopa affonda e le rane ci fanno un trespolo per il concerto. {A} resta per il primo brano."
    ],
    "ferito": [
     "{A} si appoggia al manico, che sprofonda di colpo: tuffo di faccia e naso tutto nero."
    ],
    "male": [
     "Il manico si spezza in due nel fango e {A} rincasa usandone un pezzo come bastone."
    ]
   }
  },
  "Oca": {
   "tag": "r",
   "partenza": {
    "ok": [
     "L'oca pizzica il mantello del sindaco che parla da un'ora, e tutta la piazza ringrazia {A}.",
     "Si parte! L'oca si mette in testa alla banda e marcia, e {A} segue il passo tra le risate."
    ],
    "perde": [
     "L'oca vede la vasca della fontana, ci si butta e non esce più. {A} parte senza guardia del corpo."
    ],
    "ferito": [
     "L'oca si offende per i saluti a voce alta e pizzica il naso a {A}, che parte col naso rosso."
    ]
   },
   "palude": {
    "ok": [
     "L'oca vede l'acqua, gonfia le penne e traina {A} come una barchetta fino a riva.",
     "L'oca starnazza così forte che rane e nebbia si spostano. {A} attraversa la palude vuota."
    ],
    "perde": [
     "L'oca ritrova le cugine in palude e resta a spettegolare. {A} non riesce a infilare una parola."
    ],
    "ferito": [
     "L'oca si arrabbia con una rana e, per sbaglio, pizzica le caviglie di {A} fino alla riva."
    ],
    "male": [
     "L'oca ha deciso: stasera si dorme nel pollaio. Trascina {A} per la manica fino a casa."
    ]
   }
  },
  "Lumaca Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "La lumaca lascia in piazza una scia lucida come un pavimento: la banda ci balla e {A} parte.",
     "Piove: la lumaca allarga il guscio sopra la nonna e il sindaco, e {A} parte tra i ringraziamenti."
    ],
    "perde": [
     "La lumaca annusa l'insalata dell'ortolano e ci entra. {A} la lascia a pranzo e si incammina."
    ],
    "ferito": [
     "La lumaca lascia una scia scivolosa: {A} scende a salutare la mamma e finisce col sedere a terra."
    ]
   },
   "palude": {
    "ok": [
     "La lumaca sul fango scivola che è una bellezza: {A} attraversa piano piano.",
     "Nella nebbia un bruco chiede un passaggio: la lumaca lo carica sul guscio e {A} lo porta a casa."
    ],
    "perde": [
     "La lumaca si innamora dell'umidità e decide di restare. {A} le lascia il suo indirizzo."
    ],
    "ferito": [
     "La lumaca ritira le antenne e frena: {A} scivola in avanti con la faccia nella bava."
    ],
    "male": [
     "La lumaca arriva a metà fango, ci ripensa e riporta {A} a casa, con tutta calma."
    ]
   }
  },
  "Carriola": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La banda suona, lo zio di turno spinge la carriola e {A} parte come in carrozza reale.",
     "Si parte! La carriola di {A} cigola così forte che pare un violino, e la piazza batte le mani."
    ],
    "perde": [
     "Il muratore rivuole la carriola per finire il muretto. {A} si mette la roba in spalla."
    ],
    "ferito": [
     "La carriola si ribalta davanti al palco e {A} parte con un ginocchio a patata."
    ]
   },
   "palude": {
    "ok": [
     "La carriola galleggia come una barchetta: {A} rema con una paletta e raggiunge la riva.",
     "{A} rovescia la carriola sul punto più fondo, ci cammina sopra come su un ponte e passa."
    ],
    "perde": [
     "La carriola si riempie d'acqua e affonda con un glu glu. {A} salva solo la paletta."
    ],
    "ferito": [
     "La ruota della carriola scoppia su una zolla e {A} si prende il manico negli stinchi."
    ],
    "male": [
     "La carriola si pianta nel fango fino al manico. {A} la svuota, la riporta a casa e ci pianta i fiori."
    ]
   }
  },
  "Bassotto": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il bassotto è così lungo che salutano tutti in fila: {A} sta in mezzo e c'è posto per la nonna.",
     "Il gomitolo della nonna è sotto il palco: il bassotto si infila, lo prende e {A} riceve una sciarpa di lana."
    ],
    "perde": [
     "Il bassotto scava sotto il banco del salumiere e non torna. {A} ci lascia un biglietto e va."
    ],
    "ferito": [
     "Il bassotto passa sotto il tavolo del rinfresco: {A} ci va contro con la fronte."
    ]
   },
   "palude": {
    "ok": [
     "Il bassotto corto di zampe nuota come un siluro: {A} lo segue sui tronchi e arriva di là.",
     "Una topolina ha perso i figli nella nebbia: il bassotto li fiuta e {A} li riporta nella tana."
    ],
    "perde": [
     "Il bassotto trova una galleria di talpe sotto la riva e ci sparisce. {A} infila la mano: niente."
    ],
    "ferito": [
     "Nel fango il bassotto sparisce fino alle orecchie: {A} si siede nel pantano e si gela il sedere."
    ],
    "male": [
     "Il bassotto ha il pancino nel fango e torna indietro piagnucolando: {A} lo porta in braccio a casa."
    ]
   }
  },
  "Trampoli": {
   "tag": "",
   "partenza": {
    "ok": [
     "{A} sale sui trampoli, saluta la nonna alla finestra del primo piano e la piazza è incantata.",
     "Si parte! Dai trampoli {A} vede la strada intera e avvisa la banda che il fornaio brucia il pane."
    ],
    "perde": [
     "Il funambolo del circo adocchia i trampoli e li compra subito. {A} scende alla statura di prima."
    ],
    "ferito": [
     "{A} parte sui trampoli, si impiglia nelle bandierine e si tira dietro tutto il festone."
    ]
   },
   "palude": {
    "ok": [
     "Sui trampoli {A} passa sopra il fango a passi lunghi, mentre le rane guardano in su a bocca aperta.",
     "La nebbia è bassa e {A}, sui trampoli, ci guarda sopra e trova la riva in un minuto."
    ],
    "perde": [
     "Un trampolo sprofonda, poi l'altro: {A} li lascia piantati nel fango come due pali."
    ],
    "ferito": [
     "Un trampolo si blocca nel fango e {A} fa una spaccata che il villaggio non vedrà mai."
    ],
    "male": [
     "Sui trampoli {A} cammina all'indietro senza volere, esce dalla palude e finisce nel cortile di casa."
    ]
   }
  },
  "Le Proprie Gambe": {
   "tag": "",
   "partenza": {
    "ok": [
     "{A} parte con le proprie gambe facendo un balletto in piazza: la nonna lancia caramelle.",
     "Il bambino vuole una spalluccia per vedere la banda: {A} lo porta sulle spalle e parte tra le feste."
    ],
    "perde": [
     "Le gambe di {A} fanno sciopero dopo la banda: si parte sul carretto del lattaio."
    ],
    "ferito": [
     "{A} saluta la piazza camminando all'indietro, inciampa in un secchio e parte zoppicando."
    ]
   },
   "palude": {
    "ok": [
     "{A} si toglie le scarpe, sente il sodo con le dita dei piedi e attraversa la palude passo passo.",
     "Una rana è impigliata nelle alghe: {A} ci arriva a piedi, la libera e lei mostra il passaggio."
    ],
    "perde": [
     "Le gambe di {A} si rifiutano di fare un passo nel fango: un barcaiolo carica il resto e rema."
    ],
    "ferito": [
     "Il fango tira la scarpa di {A} e la tiene: si va avanti saltellando su un piede."
    ],
    "male": [
     "Le gambe di {A} scoprono che si può tornare indietro e partono per casa senza discutere."
    ]
   }
  },
  "Vitellino": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il vitellino ha un fiocco azzurro, lecca la mano al sindaco e la piazza fa «ooooh» per {A}.",
     "Si parte! La mamma mucca saluta {A} dalla stalla, il vitellino risponde e la piazza si scioglie."
    ],
    "perde": [
     "La mamma mucca chiama dalla stalla e il vitellino corre da lei. {A} non ha il coraggio di fermarlo."
    ],
    "ferito": [
     "{A} sale sul vitellino, che è piccolo, e insieme fanno un capitombolo tra i fazzoletti."
    ]
   },
   "palude": {
    "ok": [
     "Il vitellino muggisce, la mamma mucca arriva di corsa e tira fuori lui e {A} dalla palude.",
     "Nella nebbia il vitellino annusa il latte di una fattoria oltre la riva e ci porta {A}."
    ],
    "perde": [
     "Il vitellino gioca a rincorrere le rane e non vuole più venire via. {A} ci rinuncia."
    ],
    "ferito": [
     "Il vitellino lecca il fango dalla faccia di {A} per un'ora: resta un ciuffo all'insù."
    ],
    "male": [
     "Tra le rane il vitellino ha fame e chiama la mamma. {A} non discute e lo riporta alla stalla."
    ]
   }
  },
  "Rana Gigante": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La rana gigante gracida più forte della banda e {A} parte con un salto sopra la fontana.",
     "La piazza è piena di mosche: la rana le mangia tutte e il macellaio regala a {A} una salsiccia."
    ],
    "perde": [
     "La rana sente la fontana chiamare, ci salta dentro e non riemerge. {A} aspetta un po', poi parte."
    ],
    "ferito": [
     "La rana fa un salto di saluto e {A} si morde la lingua: parte dicendo «ciaoh»."
    ]
   },
   "palude": {
    "ok": [
     "La palude è il paradiso della rana: salta di ninfea in ninfea e {A} è di là in un attimo.",
     "Un coro di ranocchi ha perso il direttore: la rana lo sostituisce e loro portano {A} a riva."
    ],
    "perde": [
     "La rana gigante trova il grande amore in uno stagno. {A} regala il mazzo di canne e saluta."
    ],
    "ferito": [
     "La rana tira la lingua a una mosca, la manca e centra {A}: un livido sul mento."
    ],
    "male": [
     "La rana prende la rincorsa all'indietro e atterra sullo zerbino di {A}. E lì resta."
    ]
   }
  },
  "Bradipo": {
   "tag": "",
   "partenza": {
    "ok": [
     "La festa finisce, la banda va a dormire e il bradipo parte: {A} saluta anche il lattaio dell'alba.",
     "Si parte! Il bradipo ci mette un'ora a fare ciao, e la piazza di {A} applaude per la fatica."
    ],
    "perde": [
     "Il bradipo si appende al festone della piazza e ci resta fino a Natale. {A} non può aspettare."
    ],
    "ferito": [
     "{A} aspetta il bradipo in piazza così a lungo che le gambe si addormentano per tutto il giorno."
    ]
   },
   "palude": {
    "ok": [
     "Il bradipo passa sui rami sopra il fango, senza fretta. {A} lo imita: niente schizzi.",
     "Il bradipo è così lento che il fango lo crede un ceppo e non lo tira giù. {A} ringrazia."
    ],
    "perde": [
     "A metà palude il bradipo si addormenta su un ramo e non si sveglia più. {A} se ne va in punta di piedi."
    ],
    "ferito": [
     "Il bradipo si aggrappa al collo di {A} per non cadere e non molla più: ora il collo è storto."
    ],
    "male": [
     "Nella palude il bradipo fa tre metri in una settimana. {A} si volta e rientra per il pranzo."
    ]
   }
  },
  "Barile che Rotola": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il barile rotola giù per la piazza in discesa: {A} ci corre sopra come un equilibrista e la folla urla.",
     "Le bambine disegnano fiori sul barile e {A} ci parte sopra, come su un'opera d'arte."
    ],
    "perde": [
     "Il barile prende velocità da solo e finisce nel pozzo. {A} saluta il tonfo e va."
    ],
    "ferito": [
     "Il barile rotola e {A} fa troppi giri: parte camminando a zigzag."
    ]
   },
   "palude": {
    "ok": [
     "Il barile galleggia come una boa: {A} lo spinge con un ramo e arriva sull'altra riva.",
     "Una famiglia di topi non trova terra: {A} li mette nel barile e loro indicano il sodo."
    ],
    "perde": [
     "Un castoro adotta il barile per la sua diga. {A} si complimenta per i lavori."
    ],
    "ferito": [
     "Il barile si ferma contro un ceppo, {A} continua: la spalla fa «tump»."
    ],
    "male": [
     "Il barile trova la discesa giusta e riporta {A} giù in paese, di corsa: per oggi basta."
    ]
   }
  },
  "Riccio Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il villaggio lancia mele per l'augurio, il riccio gigante le infilza tutte e {A} ha la merenda.",
     "Si parte! Il riccio gigante fa la trottola, {A} gira con lui e la piazza ha la testa che gira."
    ],
    "perde": [
     "Il riccio si appallottola per la banda e nessuno sa più aprirlo. {A} lo lascia lì come fioriera."
    ],
    "ferito": [
     "{A} si siede sul riccio gigante per salutare e salta su con un grido che si sente al castello."
    ]
   },
   "palude": {
    "ok": [
     "Il riccio gigante si fa palla e rotola sul fango come una botte, e {A} corre sopra fino a riva.",
     "Sulle spine del riccio si infilzano le foglie: ne fa una zattera e {A} attraversa."
    ],
    "perde": [
     "Il riccio si rotola nel fango e diventa una polpettona che russa. {A} non osa toccarla."
    ],
    "ferito": [
     "Il riccio si scrolla e {A} si ritrova con due spine nel mento e una foglia in testa."
    ],
    "male": [
     "Il riccio vede la palude, si appallottola e rotola indietro fino a casa. {A} lo insegue."
    ]
   }
  },
  "Porcellino d'India": {
   "tag": "",
   "partenza": {
    "ok": [
     "La piazza si scioglie: il porcellino d'India squittisce e {A} parte con lui sulla spalla.",
     "La nonna non ha più compagnia: il porcellino le dà una leccata e {A} parte sorridendo."
    ],
    "perde": [
     "Il porcellino d'India trova una carota lasciata dalla banda e si trasferisce. {A} parte da sé."
    ],
    "ferito": [
     "Il porcellino d'India fa il solletico nel collo di {A} e si parte ridendo fino al singhiozzo."
    ]
   },
   "palude": {
    "ok": [
     "Il porcellino è piccolo e leggero: sente quali foglie reggono e {A} passa sulle stesse.",
     "Nella nebbia {A} ha le mani gelate: il porcellino ci si accoccola e fa da scaldamani."
    ],
    "perde": [
     "Il porcellino salta su una ninfea, ci sta benissimo e saluta. {A} ricambia."
    ],
    "ferito": [
     "Il porcellino corre nella manica di {A}: tra le risate del solletico, un bel tonfo nel fango."
    ],
    "male": [
     "Il porcellino trema troppo per la palude: {A} lo riporta a casa e gli fa la tisana."
    ]
   }
  },
  "Cavallo in Pensione": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il cavallo in pensione sente la banda, ricorda le parate, si raddrizza e la piazza saluta {A}.",
     "Si parte! I vecchi del paese riconoscono il cavallo e raccontano le sue imprese a {A}."
    ],
    "perde": [
     "Al primo giro di piazza il cavallo ricorda di essere in pensione e torna alla stalla. {A} capisce."
    ],
    "ferito": [
     "Il cavallo in pensione si addormenta di colpo ai saluti e {A} batte il naso sul suo collo."
    ]
   },
   "palude": {
    "ok": [
     "Il cavallo in pensione ci passava da giovane: ricorda ogni sasso e {A} non bagna un piede.",
     "La nebbia non spaventa il cavallo in pensione: mastica una canna e porta {A} fino a riva."
    ],
    "perde": [
     "A metà palude il cavallo chiede le ferie e si mette a pescare. {A} gli lascia la merenda."
    ],
    "ferito": [
     "Il cavallo in pensione si ferma per un crampo e {A} lo porta in braccio. La schiena ringrazia."
    ],
    "male": [
     "Le ginocchia del cavallo scricchiolano nel fango: {A} lo riporta a casa a fare la siesta."
    ]
   }
  },
  "Carretto a Mano": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il nonno spinge il carretto a mano giù per la piazza e {A} saluta tutti dal mucchio di coperte.",
     "Il fruttivendolo ha il banco da spostare: {A} presta il carretto e riceve una cassa di prugne."
    ],
    "perde": [
     "Il carretto serve al fornaio per il pane del giorno. {A} si consola con un panino caldo."
    ],
    "ferito": [
     "La stanga del carretto scatta in alto durante i saluti: {A} la riceve sul mento."
    ]
   },
   "palude": {
    "ok": [
     "Sul carretto a mano {A} si spinge con un bastone come su una gondola e arriva di là.",
     "Una nonna riccio vuole passare: {A} la fa salire sul carretto e lei ricambia con una mela."
    ],
    "perde": [
     "Le ruote del carretto affondano e le rane ci allestiscono un mercatino. {A} compra una conchiglia."
    ],
    "ferito": [
     "{A} tira il carretto nel fango, scivola e una ruota passa proprio sulla caviglia."
    ],
    "male": [
     "{A} gira il carretto a mano verso il villaggio: nel fango non va avanti, e a casa c'è il divano."
    ]
   }
  },
  "Pinguino": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il pinguino, già in frac, stringe la pinna al sindaco: {A} parte al seguito di un ministro.",
     "Si parte! Il pinguino scivola sul gelato caduto, va a razzo e {A} saluta col cono in mano."
    ],
    "perde": [
     "Fa caldo: il pinguino si infila nel carretto dei ghiaccioli e non esce più. {A} ne prende uno."
    ],
    "ferito": [
     "Il pinguino cammina dondolando e {A}, lì in groppa, parte con il mal di mare."
    ]
   },
   "palude": {
    "ok": [
     "Il pinguino si butta a pancia in giù nel fango e scivola di là, con {A} a cavalcioni.",
     "Il pinguino è nero e lucido e le rane lo prendono per il capo del villaggio: lasciano passare {A}."
    ],
    "perde": [
     "Per il pinguino la palude è troppo calda: parte a cercare il mare. {A} fa ciao con la mano."
    ],
    "ferito": [
     "Il pinguino si ferma di botto e {A} fa lo scivolo sul fango, di schiena, fino all'altra riva."
    ],
    "male": [
     "Il pinguino soffre il caldo della palude e torna alla dispensa di casa. {A} gli apre la porta."
    ]
   }
  },
  "Istrice": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il sindaco appende i coriandoli sugli aculei dell'istrice: {A} parte come un carro di carnevale.",
     "La sarta ha perso gli spilli: l'istrice presta gli aculei per l'orlo e {A} parte con un bottone d'oro."
    ],
    "perde": [
     "La sarta vuole l'istrice come puntaspilli d'onore e lo adotta. {A} riceve in cambio un bottone."
    ],
    "ferito": [
     "{A} sale sull'istrice senza pensare al sedere: parte saltellando tra gli «ahi»."
    ]
   },
   "palude": {
    "ok": [
     "L'istrice gonfia gli aculei e le bisce della palude si spostano: {A} passa in pace.",
     "Una rana ha la ninfea impigliata: l'istrice la libera con un aculeo e {A} passa con lei."
    ],
    "perde": [
     "L'istrice si arrotola a palla e rotola via tra le canne. {A} lo guarda finché sparisce."
    ],
    "ferito": [
     "{A} si sporge per guardare il fango e l'istrice starnutisce: aculei nel cappuccio."
    ],
    "male": [
     "L'istrice si chiude a palla e non si riapre: {A} lo porta a casa in un cestino."
    ]
   }
  },
  "Costume da Cavallo per Due": {
   "tag": "",
   "partenza": {
    "ok": [
     "Si parte! Il cugino fa le zampe dietro, scalcia a tempo con la banda e {A} fa ridere la piazza.",
     "Si parte! Il costume di {A} e del cugino fa il galoppo: il villaggio giura di aver visto un cavallo vero."
    ],
    "perde": [
     "In piazza le zampe dietro litigano con quelle davanti e il costume si strappa. {A} torna persona."
    ],
    "ferito": [
     "Le zampe dietro partono a destra, quelle davanti a sinistra: {A} inciampa e si fa un bernoccolo."
    ]
   },
   "palude": {
    "ok": [
     "Una mucca vera si innamora del costume di {A} e, per farsi notare, indica il sentiero buono.",
     "Il cugino nel costume ha gli stivali di gomma: {A} passa sulle sue spalle senza uno schizzo."
    ],
    "perde": [
     "Il costume si inzuppa e affonda: il cugino torna a casa in mutandoni e {A} guada da sé."
    ],
    "ferito": [
     "Il cugino dietro starnuta nel fango e {A}, davanti, dà una testata a un salice."
    ],
    "male": [
     "Il cugino nel didietro vede le rane e scappa a casa, trascinando {A} nelle zampe davanti."
    ]
   }
  },
  "Talpa Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "La talpa scava sotto il palco e sbuca in mezzo alla banda: {A} fa ciao dal suo dorso.",
     "La nonna ha perso l'anello nell'orto: la talpa lo trova in un attimo e {A} parte con un bacio."
    ],
    "perde": [
     "La talpa vede un campo pieno di vermi e si scava il nido. {A} non insiste."
    ],
    "ferito": [
     "La talpa riemerge sotto il panchetto del sindaco: {A} fa un volo e atterra sulla panca col mento."
    ]
   },
   "palude": {
    "ok": [
     "La talpa scava un tunnel sotto la palude e {A} passa sotto senza un solo schizzo.",
     "Un piccolo di topo è bloccato nel fango: la talpa scava sotto e {A} lo tira fuori."
    ],
    "perde": [
     "La talpa scava il tunnel, poi si addormenta a metà. {A} finisce di scavarlo con le mani."
    ],
    "ferito": [
     "La talpa scava troppo vicino a un formicaio: {A} esce pieno di formiche fino al naso."
    ],
    "male": [
     "La talpa, che vede poco, scava a ritroso e spunta nell'orto di casa, tra le zucchine di {A}."
    ]
   }
  },
  "Pecora Sorda": {
   "tag": "",
   "partenza": {
    "ok": [
     "La pecora sorda non sente la banda, parte quando le pare e la piazza saluta {A} tre volte.",
     "Si parte! La pecora sorda si fa accarezzare da mezzo villaggio e {A} riceve un maglione in regalo."
    ],
    "perde": [
     "La pecora sorda non sente «via», segue il gregge e se ne va al pascolo. {A} grida invano."
    ],
    "ferito": [
     "{A} urla «avanti» nell'orecchio alla pecora sorda per un'ora e parte senza voce."
    ]
   },
   "palude": {
    "ok": [
     "Voci nella nebbia chiamano {A}, ma la pecora sorda non sente nulla e tira avanti.",
     "La lana della pecora fa da galleggiante, e {A} attraversa la palude sopra un cuscino."
    ],
    "perde": [
     "La lana della pecora sorda resta impigliata nei rovi e lei ci resta a brucare. {A} alza le spalle."
    ],
    "ferito": [
     "{A} chiama la pecora sorda tra le canne, grida troppo e una zanzara entra dritta in gola."
    ],
    "male": [
     "Nella nebbia la pecora sorda va al contrario e arriva all'ovile di casa, con {A} appresso."
    ]
   }
  },
  "Tinozza": {
   "tag": "",
   "partenza": {
    "ok": [
     "La piazza saluta {A} che fa il giro della fontana in tinozza, remando coi piedi tra gli schizzi.",
     "La lavandaia ha finito l'acqua calda: {A} le presta la tinozza e riceve un asciugamano profumato."
    ],
    "perde": [
     "La mamma rivuole la tinozza per il bagnetto del fratellino. {A} riceve un bacio e si incammina."
    ],
    "ferito": [
     "La tinozza si capovolge in piazza: {A} parte con un secchio di schiuma nelle orecchie."
    ]
   },
   "palude": {
    "ok": [
     "La tinozza galleggia: {A} voga con un mestolo e va a gran velocità fino a riva.",
     "Due ranocchi infreddoliti salgono nella tinozza: {A} li ripara e loro fanno da bussola."
    ],
    "perde": [
     "La tinozza perde il tappo e va a fondo, con un bel glu glu. {A} nuota fino a riva col mestolo."
    ],
    "ferito": [
     "La tinozza sbatte su un tronco: {A} batte il mento sul bordo di legno."
    ],
    "male": [
     "La tinozza gira in cerchio e approda al lavatoio di casa: {A} si fa il bagno e basta."
    ]
   }
  },
  "Pulcino": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il pulcino è troppo piccolo per la sella: {A} lo mette sul cappello e la piazza si scioglie.",
     "Si parte! Il pulcino di {A} pigola durante il discorso del sindaco e si prende tutti gli applausi."
    ],
    "perde": [
     "In piazza la chioccia rivuole il pulcino e {A} glielo restituisce: ne riceve un uovo sodo."
    ],
    "ferito": [
     "{A} fa per salire sul pulcino, ci ripensa a metà salto e atterra di schiena sul selciato."
    ]
   },
   "palude": {
    "ok": [
     "Il pulcino salta di foglia in foglia, leggero: dove regge lui, {A} mette il piede e va.",
     "Nella nebbia il pulcino pigola forte e una famiglia di rane viene ad accompagnare {A}."
    ],
    "perde": [
     "In palude il pulcino viene adottato da un'anatra gentile. {A} si asciuga una lacrima."
    ],
    "ferito": [
     "{A} fa da ponte al pulcino sul fango, resta in quella posa un'ora e ora ha la schiena a gancio."
    ],
    "male": [
     "Le rane cantano la ninna nanna, il pulcino si addormenta e {A} torna a casa per non svegliarlo."
    ]
   }
  },
  "Gambero Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il gambero gigante saluta la piazza con le chele, camminando all'indietro, e {A} fa l'inchino.",
     "La maestra ha un barattolo chiuso: il gambero lo svita con la chela e {A} parte con un grazie."
    ],
    "perde": [
     "Il cuoco del villaggio lo guarda con troppo appetito: il gambero scappa. {A} gli augura fortuna."
    ],
    "ferito": [
     "Il gambero agita le chele per salutare e pizzica il naso di {A}."
    ]
   },
   "palude": {
    "ok": [
     "Il gambero conosce il fango: cammina all'indietro senza affondare e {A} arriva di là.",
     "Una rana ha la lenza di un pescatore sulla zampa: il gambero la taglia e {A} la saluta."
    ],
    "perde": [
     "Il gambero ritrova i parenti in un canale e resta a casa loro. {A} declina l'invito a cena."
    ],
    "ferito": [
     "Il gambero va indietro nel fango e {A} batte la schiena su un ramo."
    ],
    "male": [
     "Il gambero cammina all'indietro fino al villaggio e {A} si lascia portare molto volentieri."
    ]
   }
  },
  "Scoiattolo": {
   "tag": "",
   "partenza": {
    "ok": [
     "Lo scoiattolo sale sul trombone della banda e suona da sopra: la piazza batte il tempo per {A}.",
     "Si parte! Lo scoiattolo raccoglie le noccioline della folla e {A} parte con la scorta piena."
    ],
    "perde": [
     "Lo scoiattolo vede il noce della piazza e ci trasloca con tutti i bagagli. {A} parte senza."
    ],
    "ferito": [
     "Lo scoiattolo si arrampica su {A} per salutare tutti e lascia graffi fino alle orecchie."
    ]
   },
   "palude": {
    "ok": [
     "Lo scoiattolo butta rami dall'alto, fa un ponticello e {A} ci cammina sopra il fango.",
     "Lo scoiattolo corre di albero in albero e fischia la strada a {A}, che non sbaglia un passo."
    ],
    "perde": [
     "Lo scoiattolo trova un tesoro di ghiande e resta a contarle. {A} non ha tempo di aiutare."
    ],
    "ferito": [
     "Lo scoiattolo tira una ghianda per indicare la via, e la centra proprio in fronte a {A}."
    ],
    "male": [
     "In mezzo al fango lo scoiattolo ricorda le noci nell'orto di casa. {A} lo segue fin lì."
    ]
   }
  },
  "Coniglio Nano": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il coniglio nano sta in una tasca: {A} lo mostra a tutti e la piazza fa la coda per una carezza.",
     "La bimba piange per la partenza: il coniglio le lecca la mano e {A} parte con un bel sorriso."
    ],
    "perde": [
     "Il coniglio nano scappa nell'orto del sindaco. {A} parte con il suo fiocco in tasca."
    ],
    "ferito": [
     "Il coniglio nano rosicchia il laccio dello stivale: {A} parte con la scarpa che sbatte."
    ]
   },
   "palude": {
    "ok": [
     "Il coniglio fiuta la riva e saltella di zolla in zolla: {A} lo segue, è di là.",
     "Nella nebbia {A} è triste: il coniglio nano si accoccola sotto il mento e scalda il cuore."
    ],
    "perde": [
     "Il coniglio si innamora di una lepre tra le canne e resta con lei. {A} fa gli auguri."
    ],
    "ferito": [
     "Il coniglio si infila nel cappuccio di {A} per non bagnarsi e scalcia: nuca piena di graffietti."
    ],
    "male": [
     "Il coniglio trema nella palude: {A} lo infila sotto la giacca e torna a casa a scaldarlo."
    ]
   }
  },
  "Tappeto che Non Vola Più": {
   "tag": "",
   "partenza": {
    "ok": [
     "La piazza tira il tappeto come una slitta per tutta la via, e {A} fa il giro in mezzo ai petali.",
     "Si parte! Il tappeto si srotola sotto la banda, fa da passerella e {A} sfila tra i fiori."
    ],
    "perde": [
     "La sarta vede il tappeto e ci taglia le tende nuove. {A} si porta via solo un ritaglio."
    ],
    "ferito": [
     "Il tappeto non vola: i bambini lo tirano di colpo e {A} finisce a gambe all'aria."
    ]
   },
   "palude": {
    "ok": [
     "{A} stende il tappeto sul fango, ci cammina sopra, lo arrotola e lo ristende: la palude è fatta.",
     "Il tappeto sente la palude, fa un saltello per la paura di bagnarsi e {A} è di là."
    ],
    "perde": [
     "Il tappeto si imbeve di fango, pesa come un bue e resta lì. {A} gli promette una lavatina al ritorno."
    ],
    "ferito": [
     "Il tappeto si arrotola di scatto attorno a {A}, che ne esce dopo un'ora con le ossa a fisarmonica."
    ],
    "male": [
     "Il tappeto, fradicio di palude, si arrotola attorno alle gambe di {A} e insieme tornano a casa."
    ]
   }
  },
  "Sedia a Rotelle del Falegname": {
   "tag": "r",
   "partenza": {
    "ok": [
     "La sedia del falegname è nuova, ha i campanellini: {A} fa un giro di piazza e la banda la segue.",
     "Il falegname vuole provare la sua sedia: {A} gli concede un giro e riceve trucioli portafortuna."
    ],
    "perde": [
     "Il falegname vede un difetto nel legno e si riprende la sedia. {A} parte con il calesse del vicino."
    ],
    "ferito": [
     "La sedia del falegname ha un chiodo sporgente: {A} parte con i calzoni strappati."
    ]
   },
   "palude": {
    "ok": [
     "Il falegname ha montato ruote larghe: la sedia fila sul pontile e {A} passa la palude.",
     "Un riccio stanco sale in grembo: {A} lo porta piano piano fino al prato."
    ],
    "perde": [
     "Una ruota si stacca e cade in acqua: il falegname si riporta via la sedia e {A} prosegue col calesse."
    ],
    "ferito": [
     "La sedia del falegname si impunta su una radice: {A} fa un salto e batte il gomito."
    ],
    "male": [
     "Il falegname richiama la sedia per la verniciatura: {A} torna a casa in calesse, fischiettando."
    ]
   }
  },
  "Millepiedi con le Scarpe": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il millepiedi fa il tip tap davanti a {A} e la banda, per seguirlo, va in affanno.",
     "Si parte! La piazza regala lacci colorati al millepiedi, e {A} parte su un arcobaleno."
    ],
    "perde": [
     "Il millepiedi allaccia le scarpe in piazza: dopo due ore è alla terza. {A} non può aspettare."
    ],
    "ferito": [
     "Il millepiedi pesta con trenta scarpe di fila il piede di {A}, che parte zoppicando."
    ]
   },
   "palude": {
    "ok": [
     "Il millepiedi cammina su metà piedi e tiene le altre scarpe in alto: {A} resta al pulito.",
     "Il millepiedi è lungo come un ponte: si stende sul fango e {A} attraversa sulla sua schiena."
    ],
    "perde": [
     "Il millepiedi perde nel fango una scarpa, poi cento, e resta a cercarle. {A} ne salva una."
    ],
    "ferito": [
     "Il millepiedi si scrolla il fango e le scarpe volano: una finisce in testa a {A}."
    ],
    "male": [
     "Il millepiedi non entra in palude con le scarpe nuove: rigira, e {A} torna a casa con lui."
    ]
   }
  },
  "Carretto con un Bue Finto": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il bue finto fa «muu» grazie a una zia nascosta dentro: la piazza ride e {A} parte con la zia.",
     "I bambini dipingono macchie nuove sul bue finto: {A} parte con il carretto più bello del paese."
    ],
    "perde": [
     "La maestra ha bisogno del bue finto per la recita e si tiene bue e carretto. {A} prosegue con lo zaino."
    ],
    "ferito": [
     "La testa del bue finto si stacca e cade sul piede di {A}, che parte zoppicando dietro a un muso."
    ]
   },
   "palude": {
    "ok": [
     "Il bue finto è di cartapesta leggera: galleggia e {A} lo usa come canotto per attraversare.",
     "Nella nebbia il bue finto fa paura alle zanzare: scappano tutte e {A} tira il carretto in pace."
    ],
    "perde": [
     "La cartapesta del bue finto si scioglie in pappa. {A} saluta le corna e va avanti."
    ],
    "ferito": [
     "{A} tira il carretto al posto del bue finto e nel fango si fa un mal di schiena da record."
    ],
    "male": [
     "Un toro vero si innamora del bue finto e lo insegue: {A} lascia il carretto e scappa a casa di corsa."
    ]
   }
  },
  "Piccione": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il piccione ha alla zampa il biglietto di una bimba: {A} lo legge alla nonna e la piazza piange.",
     "Il piccione fa la ronda sulla banda, raccoglie un fiore dal vaso e lo porge a {A} per il viaggio."
    ],
    "perde": [
     "Il nonno sparge briciole in piazza e il piccione lo sceglie. {A} parte con una piuma."
    ],
    "ferito": [
     "Il piccione si posa sulla spalla di {A} davanti al sindaco e becca: orecchio rosso come un pomodoro."
    ]
   },
   "palude": {
    "ok": [
     "Il piccione viaggiatore ricorda la palude, becca tre briciole sulle pietre buone e {A} le segue.",
     "Il piccione vola avanti e torna indietro con un biglietto della riva: {A} legge «di qua»."
    ],
    "perde": [
     "Il piccione incontra una colomba nella nebbia e se ne va con lei. {A} continua senza."
    ],
    "ferito": [
     "Il piccione si spaventa per un rospo e sbatte le ali in faccia a {A}: occhio gonfio."
    ],
    "male": [
     "Il piccione sa fare una cosa sola: tornare a casa. {A} ci va dietro e rinuncia."
    ]
   }
  },
  "Formica Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "La formica gigante solleva la banda intera, tamburi compresi: la piazza esulta e {A} parte.",
     "La formica raccoglie le briciole del banchetto di addio e ne fa un sacco: {A} parte con la scorta."
    ],
    "perde": [
     "La formica sente la fanfara del formicaio e torna dalla regina per il turno. La piazza presta a {A} uno zaino."
    ],
    "ferito": [
     "La formica scambia il naso di {A} per una briciola e dà un bel pizzico con le tenaglie."
    ]
   },
   "palude": {
    "ok": [
     "La formica costruisce un ponte di rametti in un minuto, da brava operaia: {A} cammina sul secco.",
     "La formica chiama le sorelle, che si tengono per le zampe e fanno una catena: {A} passa sopra."
    ],
    "perde": [
     "La formica trova nel fango una ghianda enorme e la trascina a casa. {A} le augura buon appetito e continua."
    ],
    "ferito": [
     "La formica cammina su e giù per una canna con {A} addosso: che mal di mare, per tutto il giorno."
    ],
    "male": [
     "La formica segue l'odore di casa e non sente ragioni: {A} si ritrova al villaggio e si arrende."
    ]
   }
  },
  "Granchio": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il granchio cammina di lato tra la banda, fa il passo doppio e {A} parte ballando.",
     "Il granchio taglia il nastro con la chela e la piazza applaude {A} come a una grande inaugurazione."
    ],
    "perde": [
     "Il granchio vede la fontana, ci si infila di lato e non riemerge. {A} parte senza."
    ],
    "ferito": [
     "Il granchio saluta stringendo il dito di {A} con la chela: saluto lungo e dolorante."
    ]
   },
   "palude": {
    "ok": [
     "Il granchio cammina nel fango come nella sua spiaggia: {A} attraversa di sbieco senza uno schizzo.",
     "Il granchio taglia le alghe con le chele, libera un passaggio per le rane e {A} ci passa."
    ],
    "perde": [
     "Il granchio trova una conchiglia bellissima, ci trasloca e saluta con la chela. {A} va."
    ],
    "ferito": [
     "Il granchio va sempre di lato e {A} sbatte contro tutti i salici: spalla piena di lividi."
    ],
    "male": [
     "Il granchio va di lato fino al secchio di casa e ci salta dentro: {A} lo segue e la caccia finisce in cucina."
    ]
   }
  },
  "Slittino": {
   "tag": "",
   "partenza": {
    "ok": [
     "La piazza è in discesa: lo slittino parte sul selciato e {A} fa lo slalom tra le zie.",
     "I bambini tirano lo slittino con lo spago e suonano le pentole: {A} parte come in un corteo."
    ],
    "perde": [
     "Un bimbo con gli occhioni chiede lo slittino per l'inverno. {A} glielo regala e parte leggero."
    ],
    "ferito": [
     "Lo slittino si ferma di botto sull'ultimo sasso e {A} vola avanti: ginocchio a bernoccolo."
    ]
   },
   "palude": {
    "ok": [
     "Il fango è scivoloso come ghiaccio: {A} si spinge con un ramo e fila sullo slittino fino a riva.",
     "Lo slittino fa da tavola tra due zolle: {A} ci passa sopra, lo recupera e ripete fino a riva."
    ],
    "perde": [
     "Lo slittino affonda con un ultimo cigolio. {A} gli fa il saluto militare e va avanti."
    ],
    "ferito": [
     "{A} si lancia con lo slittino nella nebbia e centra un tronco: stinco viola."
    ],
    "male": [
     "Senza neve lo slittino non va: {A} lo mette in spalla e torna a casa ad aspettare l'inverno."
    ]
   }
  },
  "Letto con le Rotelle": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il letto con le rotelle scivola giù in piazza e {A} saluta in pigiama da sotto le coperte.",
     "La mamma rimbocca le coperte a {A} e il letto parte con i baci della buonanotte di tutti."
    ],
    "perde": [
     "L'ostello cerca un letto e offre mezza paga: il letto resta lì. {A} parte col cuscino."
    ],
    "ferito": [
     "Il letto si ferma di botto e il materasso sbalza {A} sul selciato: che male al coccige."
    ]
   },
   "palude": {
    "ok": [
     "Il materasso galleggia, le lenzuola fanno da vela e {A} attraversa la palude russando.",
     "Le rane salgono sul piumone, gracidano la ninna nanna e spingono il letto di {A} a riva."
    ],
    "perde": [
     "Il letto si impregna come una spugna e affonda. {A} salva il cuscino e va a guado."
    ],
    "ferito": [
     "Il letto sobbalza su un ceppo e {A} batte la testa sulla testiera di legno."
    ],
    "male": [
     "{A} si addormenta e il letto rotola fino in camera sua, a casa: la caccia finisce russando."
    ]
   }
  },
  "Capretta": {
   "tag": "",
   "partenza": {
    "ok": [
     "La capretta ha il campanellino: a ogni passo {A} tintinna come una campana e la piazza ride.",
     "La capretta mangia il nodo dello striscione, che plana sul sindaco: la piazza saluta {A} in lacrime."
    ],
    "perde": [
     "La capretta riconosce la sua padroncina, che piange di gioia. {A} saluta e parte col fiocchetto."
    ],
    "ferito": [
     "La capretta saluta {A} con una testata al ginocchio: parte zoppicando e belando per il dolore."
    ]
   },
   "palude": {
    "ok": [
     "La capretta fa «bee» e le rane, incuriosite, fanno da guida: {A} segue il corteo fino a riva.",
     "La capretta salta sulle radici senza mai sbagliare e, a riva, {A} le fa una carezza da campione."
    ],
    "perde": [
     "La capretta si infila in un cespuglio di more e non esce più. {A} si porta una mora e va."
    ],
    "ferito": [
     "La capretta bruca il laccio a {A}: uno stivale resta nel fango e partono starnuti fino a sera."
    ],
    "male": [
     "La capretta si sdraia nel fango e bela triste: {A} la prende in braccio e torna a casa."
    ]
   }
  },
  "Gatto Offeso": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il gatto offeso sbircia la piazza da sopra la spalla e le fa un solo «miao»: ovazione per {A}.",
     "Il gatto offeso ruba il pesce del banchetto, poi lo lascia ai piedi di {A} per fare pace."
    ],
    "perde": [
     "Il gatto offeso resta a fare il muso sul davanzale della nonna. {A} si arrangia."
    ],
    "ferito": [
     "Il gatto offeso non gradisce i saluti e graffia {A} sul naso, con grande calma."
    ]
   },
   "palude": {
    "ok": [
     "Il gatto offeso non si bagna: fiuta le pietre asciutte e {A} può imitarlo, zampa dopo zampa.",
     "Il gatto offeso, di malumore, soffia alle rane, che corrono via: la strada è libera per {A}."
    ],
    "perde": [
     "Il gatto offeso dà la colpa del fango a {A} e torna dalla nonna. Il viaggio continua senza di lui."
    ],
    "ferito": [
     "Il gatto offeso si arrampica in testa a {A} per non bagnarsi: ora ha i graffi sulla nuca."
    ],
    "male": [
     "Il gatto offeso pianta le unghie nel mantello e si lamenta finché {A} non rinuncia e torna indietro."
    ]
   }
  },
  "Bruco Gigante": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il bruco gigante fa l'onda con tutti i suoi cuscinetti e la piazza intera fa la ola a {A}.",
     "Il bruco porta a turno i bambini fino alle porte del villaggio e {A} parte tra i loro grazie."
    ],
    "perde": [
     "Il bruco si chiude nel bozzolo in mezzo alla piazza. {A} lascia un biglietto e parte."
    ],
    "ferito": [
     "Il bruco si arriccia per salutare e {A} finisce nella curva: collo piegato a mezzaluna."
    ]
   },
   "palude": {
    "ok": [
     "Il bruco si allunga come un ponte da una riva all'altra e {A} attraversa camminando sulla sua schiena.",
     "Il bruco trova nella nebbia una foglia gigante, ne fa una vela e {A} naviga fino di là."
    ],
    "perde": [
     "Il bruco diventa farfalla in mezzo alla palude e vola via. {A} la saluta e va avanti."
    ],
    "ferito": [
     "I peli del bruco, bagnati, pizzicano: {A} si gratta per tutto il resto del giorno."
    ],
    "male": [
     "Il bruco si addormenta a metà fango: {A} rinuncia e lo rotola piano piano fino a casa."
    ]
   }
  },
  "Passeggino": {
   "tag": "",
   "partenza": {
    "ok": [
     "La nonna mette {A} nel passeggino, ciuccio compreso: la piazza si scioglie e saluta con la manina.",
     "Il passeggino ha le campanelle: {A} parte tintinnando e le mamme fanno ciao a più non posso."
    ],
    "perde": [
     "La sorella del fornaio ha appena avuto un bimbo: il passeggino resta. {A} si avvia."
    ],
    "ferito": [
     "Il passeggino si chiude di scatto con le ginocchia di {A} dentro: formicolio assicurato."
    ]
   },
   "palude": {
    "ok": [
     "Il passeggino ha le ruote da sterrato: li ha montati la nonna. {A} passa la palude senza uno schizzo.",
     "{A} mette il passeggino di traverso tra due tronchi e lo usa come passerella, via di corsa."
    ],
    "perde": [
     "Il passeggino si impantana e le rane ci mettono a dormire i piccoli. {A} passa in punta di piedi."
    ],
    "ferito": [
     "Il passeggino sbanda e il mignolo di {A} sbatte contro un sasso con il muschio."
    ],
    "male": [
     "Alle quattro il passeggino va a casa per la nanna: {A} non riesce a fermarlo e si arrende."
    ]
   }
  },
  "Scivolo Portatile": {
   "tag": "",
   "partenza": {
    "ok": [
     "{A} monta lo scivolo sui gradini del municipio e parte scivolando, tra gli applausi del sindaco.",
     "I bambini chiedono un giro sullo scivolo prima di partire: {A} dice di sì e la piazza ride."
    ],
    "perde": [
     "Il maestro requisisce lo scivolo per il cortile della scuola. {A} parte con la scaletta in spalla."
    ],
    "ferito": [
     "Lo scivolo si richiude a sorpresa su {A} come un libro: dito schiacciato e saluti frettolosi."
    ]
   },
   "palude": {
    "ok": [
     "{A} appoggia lo scivolo da un tronco all'altro e fa su e giù fino a riva, senza uno schizzo.",
     "{A} usa lo scivolo come canoa e la scaletta come remo: la palude diventa un parco giochi."
    ],
    "perde": [
     "Lo scivolo affonda e le rane ci organizzano le gare di tuffo. {A} le applaude e va avanti."
    ],
    "ferito": [
     "Lo scivolo nel fango va troppo veloce: {A} finisce in uno stagno e ha le orecchie tappate."
    ],
    "male": [
     "Lo scivolo va solo in discesa, e la discesa porta al villaggio: {A} ci scivola sopra e si arrende."
    ]
   }
  },
  "Topo di Campagna": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il topo di campagna porta un chicco di grano al sindaco, che si inchina davanti a {A}.",
     "Il topo scopre il formaggio del banchetto, ne porta un pezzetto a {A} e la festa continua."
    ],
    "perde": [
     "Il topo di campagna vede la gabbietta col formaggio della fornaia e ci si installa. {A} va."
    ],
    "ferito": [
     "Il topo si infila nella manica di {A} e graffia fino al gomito: braccio a strisce."
    ]
   },
   "palude": {
    "ok": [
     "Il topo di campagna conosce i passaggi tra le canne: {A} lo segue e arriva dall'altra parte.",
     "Il topo rosicchia un ramo pendente, che cade a fare da ponte: {A} attraversa."
    ],
    "perde": [
     "Il topo trova una famiglia di ratti d'acqua e si fa invitare a cena. {A} ringrazia ma ha fretta."
    ],
    "ferito": [
     "Il topo si spaventa per un gufo e morde il dito di {A} per paura: dito gonfio."
    ],
    "male": [
     "Il topo vuole tornare al suo granaio prima dell'inverno: {A} ce lo riporta e rinuncia al tesoro."
    ]
   }
  },
  "Nonno a Cavalluccio": {
   "tag": "",
   "partenza": {
    "ok": [
     "Il nonno prende {A} a cavalluccio e saluta col cappello: tutta la piazza si commuove.",
     "Il nonno fa il nitrito meglio di un cavallo vero: la banda gli risponde a tromba e {A} parte al trotto."
    ],
    "perde": [
     "La nonna chiama il nonno: è pronta la minestra. Il nonno posa {A}, che parte senza cavallo."
    ],
    "ferito": [
     "Il nonno fa il galoppo di partenza e sgroppa: {A} sbatte la testa sulla trave del portone."
    ]
   },
   "palude": {
    "ok": [
     "Il nonno conosce la palude: ci pescava da ragazzo. Trova le pietre sicure e {A} passa.",
     "Il nonno racconta una storia alle rane, che si addormentano: {A} e il nonno passano in silenzio."
    ],
    "perde": [
     "Il nonno incontra un vecchio compagno di pesca e si mette a chiacchierare. {A} continua da sé."
    ],
    "ferito": [
     "Il nonno scivola e, per non cadere, stringe le gambe di {A}: ginocchia indolenzite."
    ],
    "male": [
     "Il nonno ricorda che a casa lo aspettano le pantofole: {A} rinuncia e lo accompagna."
    ]
   }
  },
  "Cassa di Mele": {
   "tag": "",
   "partenza": {
    "ok": [
     "La cassa di mele ha le rotelle: {A} la cavalca e regala una mela a ogni bambino. Piazza in festa.",
     "La banda ha fame: {A} le offre mele dalla cassa e riceve un coro d'addio a bocca piena."
    ],
    "perde": [
     "Il fruttivendolo conta le mele, vede la sua cassa e se la riprende. {A} tiene una mela."
    ],
    "ferito": [
     "La cassa di mele si spezza sotto {A}, che cade sulle mele e si ritrova il sedere ammaccato."
    ]
   },
   "palude": {
    "ok": [
     "La cassa di mele galleggia: {A} ci sta sopra e rema col torsolo fino all'altra riva.",
     "{A} lancia mele alle rane, che fanno largo per raccoglierle: la strada si apre."
    ],
    "perde": [
     "La cassa affonda nel fango e le rane fanno festa con le mele. {A} se ne tiene una."
    ],
    "ferito": [
     "{A} mangia una mela dal fondo della cassa, che era marcia: mal di pancia fino a sera."
    ],
    "male": [
     "Le mele si ammaccano e la nonna le vuole per la marmellata: {A} porta la cassa in cucina e rinuncia al drago."
    ]
   }
  },
  "Mongolfiera Bucata": {
   "tag": "",
   "partenza": {
    "ok": [
     "La mongolfiera bucata fischia come una banda, sale a balzi e {A} saluta la piazza dal cesto.",
     "La mongolfiera sbuffa coriandoli dal buco: la piazza crede sia una sorpresa e festeggia {A}."
    ],
    "perde": [
     "La sarta vede il buco, promette di ricucirlo e si tiene la mongolfiera. {A} parte col cesto."
    ],
    "ferito": [
     "La mongolfiera sbuffa e sale a scatti: {A} sbatte la testa sul cesto e ha il bernoccolo."
    ]
   },
   "palude": {
    "ok": [
     "Il buco soffia come un motore e spinge il cesto sul pelo dell'acqua: {A} è di là in un attimo.",
     "La mongolfiera scende proprio sopra un isolotto, riprende fiato e porta {A} fino alla riva."
    ],
    "perde": [
     "La mongolfiera si sgonfia sul fango e le rane ne fanno un tendone. {A} prosegue col cesto."
    ],
    "ferito": [
     "La mongolfiera cala di colpo e {A} finisce col sedere in una pozza fredda: starnuti assicurati."
    ],
    "male": [
     "Il vento sa solo una direzione: casa. La mongolfiera ci porta {A}, e la caccia si chiude."
    ]
   }
  },
  "Agnellino": {
   "tag": "",
   "partenza": {
    "ok": [
     "L'agnellino bela durante il discorso del sindaco, che si commuove e abbraccia {A} davanti a tutti.",
     "L'agnellino ha un nastro rosa: le signore lo coccolano e {A} parte con una sciarpa in regalo."
    ],
    "perde": [
     "La mamma pecora bela dall'ovile e l'agnellino corre da lei. {A} non lo trattiene."
    ],
    "ferito": [
     "Per non schiacciare l'agnellino, {A} si butta di lato al momento di salire: gomito sbucciato."
    ]
   },
   "palude": {
    "ok": [
     "L'agnellino bela nella nebbia, la mamma risponde dall'altra riva e {A} segue il suono.",
     "L'agnellino trova l'unica zolla asciutta per un pisolino: {A} scopre che di lì si passa."
    ],
    "perde": [
     "L'agnellino scova un prato nascosto in mezzo alla palude e resta a brucare. {A} va."
    ],
    "ferito": [
     "L'agnellino scalcia per paura del fango e {A}, che lo tiene in braccio, ha un livido al mento."
    ],
    "male": [
     "L'agnellino ha sonno e freddo: {A} lo avvolge nel mantello, torna a casa e non riparte."
    ]
   }
  },
  "Papera di Legno con le Ruote": {
   "tag": "",
   "partenza": {
    "ok": [
     "La papera di legno fa «clac clac» a ogni ruota: la piazza batte le mani a tempo e {A} parte.",
     "Il falegname dà alla papera un colpo di vernice fresca, e {A} parte brillando come un sole."
    ],
    "perde": [
     "Un piccolino reclama la papera: è il suo giocattolo. {A} gliela lascia e parte tra i baci."
    ],
    "ferito": [
     "La papera di legno si ferma sul primo sasso: {A} fa la capriola e ha un livido sul fianco."
    ]
   },
   "palude": {
    "ok": [
     "La papera di legno finalmente è in acqua: galleggia fiera e {A} la spinge coi piedi fino a riva.",
     "Le papere vere scambiano la papera di legno per la mamma e fanno strada: {A} li segue."
    ],
    "perde": [
     "La papera di legno galleggia via da sola con la corrente. {A} le fa ciao e va."
    ],
    "ferito": [
     "La papera di legno si gira di colpo e il becco dà a {A} un pizzico sul naso."
    ],
    "male": [
     "La papera si riempie d'acqua: {A} la riporta a casa ad asciugare e resta lì con lei."
    ]
   }
  },
  "Il Mago": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco mescola i sentieri. Il mago li rimescola come carte e pesca quello giusto: {A} esce. ¦ Asso!",
     "Nel bosco buio il mago accende la punta del cappello come un faro e {A} vede dove mette i piedi."
    ],
    "scappa": [
     "Nel bosco una rana fa magie migliori di quelle del mago. Lui resta a prendere appunti, {A} va avanti."
    ],
    "ferito": [
     "Il mago zittisce gli alberi chiacchieroni del bosco e sbaglia mira: ora {A} parla solo sottovoce."
    ],
    "male": [
     "Il mago cerca l'uscita del bosco con un incantesimo e appare la porta di {A}. ¦ Caccia finita: divano."
    ]
   },
   "troll": {
    "ok": [
     "Il troll chiede una moneta. Il mago gliene tira fuori una dal suo orecchio, e {A} paga senza spendere.",
     "Il troll ha un indovinello sul ponte. Il mago risponde con un altro, più difficile, {A} passa. ¦ Pensa."
    ],
    "scappa": [
     "Il troll vuole rivedere il trucco del coniglio mille volte. Il mago resta al ponte, {A} continua."
    ],
    "ferito": [
     "Il mago fa sparire il troll, poi lo fa ricomparire sopra il piede di {A}. ¦ Applausi zoppicanti."
    ],
    "male": [
     "Il mago cambia il ponte del troll in tappeto volante. Vola verso casa, con {A} sopra. ¦ Fine caccia."
    ]
   }
  },
  "Il Nano Guerriero": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il nano scava una galleria dritta sotto le radici e {A} sbuca fuori.",
     "Nel bosco nero {A} ha paura. Il nano, burberissimo, canta piano la ninna nanna della miniera. ¦ Stonata."
    ],
    "scappa": [
     "Sotto una radice del bosco luccica una vena d'argento. Il nano attacca a scavare e {A} non lo smuove più."
    ],
    "ferito": [
     "Nel bosco il nano abbatte un ramo che fa il prepotente: il ramo cade sull'alluce di {A}."
    ],
    "male": [
     "Un albero del bosco chiama «funghetto» il nano. Lui litiga fino a notte e {A} rincasa senza drago."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole una pepita. Il nano gli dà un sasso dorato e lo morde per primo: «Buona!». {A} passa.",
     "Il troll sfida: chi ha la treccia più lunga nella barba? Il nano ne srotola sette: {A} ha via libera."
    ],
    "scappa": [
     "Il troll ha un ponte costruito malissimo. Il nano non resiste, resta a rifarlo e {A} perde il guerriero."
    ],
    "ferito": [
     "Per spaventare il troll il nano sbatte l'ascia sul ponte: un'asse salta e colpisce il mento di {A}."
    ],
    "male": [
     "Il nano contratta il pedaggio col troll da tre giorni, per una moneta. {A} si stufa e torna a casa."
    ]
   }
  },
  "L'Elfa Arciera": {
   "tag": "",
   "bosco": {
    "ok": [
     "I sentieri del bosco si muovono. L'elfa scocca una freccia con un filo e {A} segue il filo fino fuori.",
     "Nel bosco incantato un lupo trema per una spina. L'elfa gliela sfila e il lupo fa da guida a {A}."
    ],
    "scappa": [
     "Nel bosco l'elfa ritrova la casa sull'albero di quando era piccola. Si ferma là, {A} continua."
    ],
    "ferito": [
     "L'elfa porta {A} a camminare sui rami, come lei. Il primo ramo si spezza e il sedere se lo ricorda."
    ],
    "male": [
     "L'elfa sente nel vento che il bosco oggi non si apre per nessuno. {A} si fida e rinuncia alla caccia."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sfida l'elfa: colpire una mela dall'altra riva. Lei la taglia in due e {A} passa. ¦ Merenda.",
     "Il troll non vuole pedaggi: da anni ha il cappello bloccato su un ramo. Una freccia e {A} può passare."
    ],
    "scappa": [
     "Il troll apre una gara di tiro sul ponte. L'elfa vuole il primo premio: resta lì, {A} saluta e parte."
    ],
    "ferito": [
     "L'elfa spara una freccia oltre il ponte per distrarre il troll. Rimbalza sull'elmo di {A}: bernoccolo."
    ],
    "male": [
     "Il troll vuole tutte le frecce. L'elfa, offesa, gira i tacchi, e senza scorta {A} torna a casa."
    ]
   }
  },
  "Il Cavaliere Veterano": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco cambia strada. Il veterano l'ha già visto in quarantadue guerre e porta fuori {A}.",
     "Nel bosco ulula un lupo. Il veterano racconta le sue battaglie: il lupo sbadiglia e dorme. {A} sfila."
    ],
    "scappa": [
     "Nel bosco c'è una panchina al sole. Il veterano si siede: «Pensione!». {A} non riesce più ad alzarlo."
    ],
    "ferito": [
     "Il veterano insegna a {A} a dormire in piedi nel bosco, da soldato. Che torcicollo."
    ],
    "male": [
     "Il ginocchio del veterano scricchiola: nel bosco pioverà. Si torna al coperto e {A} posa lo zaino."
    ]
   },
   "troll": {
    "ok": [
     "Il troll pretende un pedaggio. Il veterano gli mostra la medaglia di guardaponti: collega, gratis per {A}.",
     "Il troll agita la clava. Il veterano gli corregge l'impugnatura: il troll, grato, fa largo a {A}."
    ],
    "scappa": [
     "Il troll era in trincea col veterano. Si siedono a ricordare le battaglie, {A} parte prima della quinta."
    ],
    "ferito": [
     "Il veterano mostra al troll il suo vecchio colpo segreto e lo prova sull'elmo di {A}. ¦ Bong."
    ],
    "male": [
     "Il veterano vede il ponte e ordina la ritirata strategica. {A} ubbidisce fino al proprio letto."
    ]
   }
  },
  "La Strega Buona": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco ha disordinato i sentieri. La strega li spazza con la scopa al loro posto e {A} esce.",
     "Nel bosco la strega carica {A} sulla scopa, sopra le cime. Il bosco non ha pensato al soffitto."
    ],
    "scappa": [
     "Nel bosco c'è un fungo rarissimo. La strega si mette a cercare il secondo, {A} riprende la via."
    ],
    "ferito": [
     "La strega parla con un albero in rima e il bosco ci prende gusto: adesso {A} fa rime senza volere."
    ],
    "male": [
     "La strega si ricorda di aver lasciato il paiolo sul fuoco. Si vola tutti a casa, {A} compreso."
    ]
   },
   "troll": {
    "ok": [
     "Il troll ha le verruche e blocca il ponte. La strega gliele toglie e {A} passa gratis. ¦ Verruche zero.",
     "Il troll pretende un pedaggio. La strega gli trasforma un sasso in torta calda: {A} passa a bocca piena."
    ],
    "scappa": [
     "Il troll ha il ponte pieno di polvere. La strega resta a fare le pulizie, {A} passa in punta di piedi."
    ],
    "ferito": [
     "La strega lancia una fattura al troll, lui si abbassa e la becca {A}: ora ha un naso che fischia."
    ],
    "male": [
     "La strega litiga col troll su chi ha più verruche. La gara dura tre giorni e {A} se ne va a casa."
    ]
   }
  },
  "Il Gigante Gentile": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco si richiude. Il gigante sposta le querce come tende, poi le rimette a posto: {A} esce.",
     "Nel bosco diluvia. Il gigante mette una mano sopra {A} come un tetto e resta a bagnarsi."
    ],
    "scappa": [
     "Nel bosco un nido è caduto. Il gigante lo tiene in mano finché i pulcini crescono. {A} lo saluta."
    ],
    "ferito": [
     "Il gigante consola {A} nel bosco con una carezza gentilissima. Elmo schiacciato fino alle orecchie."
    ],
    "male": [
     "Il gigante non vuole calpestare le formiche del bosco. Resta immobile, e {A} rientra al villaggio."
    ]
   },
   "troll": {
    "ok": [
     "Il troll urla «Pedaggio!», poi guarda su, sempre più su. Fa la riverenza e tocca a {A} passare.",
     "Il troll è triste: nessuno lo abbraccia. Il gigante lo solleva e lo culla, mentre {A} sgattaiola oltre."
    ],
    "scappa": [
     "Il troll non è mai stato preso in braccio. Ne vuole ancora, il gigante resta a cullarlo. Buon viaggio, {A}."
    ],
    "ferito": [
     "Il gigante sale sul ponte per parlare col troll: il ponte si incurva e catapulta {A}. ¦ Bernoccolo."
    ],
    "male": [
     "Il gigante, per educazione, paga il troll con tutte le provviste. Senza cibo, {A} fa dietrofront."
    ]
   }
  },
  "La Fata Madrina": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco è buio. La fata tocca una zucca e nasce una lanterna gigante: {A} trova subito l'uscita.",
     "Nel bosco un sentiero fa lo spiritoso. La fata lo trasforma in tappeto rosso e {A} sfila fino fuori."
    ],
    "scappa": [
     "Nel bosco piange un rospo che vuole un ballo. La fata si ferma a vestirlo, {A} fa ciao e va."
    ],
    "ferito": [
     "La fata vuole dare a {A} scarpe per il bosco incantato. Escono di cristallo: che male ai calli."
    ],
    "male": [
     "La fata avverte: a mezzanotte l'incanto finisce. {A} non vuole il bosco al buio e rientra."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. La fata gli regala un frac e lui si specchia nel fiume: {A} attraversa.",
     "Il troll ha sempre sognato di andare al ballo. La fata promette l'invito e lui fa l'inchino a {A}."
    ],
    "scappa": [
     "Il troll non ha mai avuto una fata madrina. La fata si offre per il posto, {A} si rimette in marcia."
    ],
    "ferito": [
     "La bacchetta della fata sbaglia il troll e prende {A}: ora ha una coda di topo. ¦ Si muove."
    ],
    "male": [
     "La fata sbaglia incanto: il troll resta e la voglia di drago di {A} diventa zucca. Si rientra."
    ]
   }
  },
  "La Domatrice di Draghi": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nel bosco i lupi accerchiano il sentiero. La domatrice schiocca le dita: tutti seduti davanti a {A}.",
     "Il bosco sposta le strade. La domatrice gli gratta la corteccia sotto il mento e lui, docile, porta {A}."
    ],
    "scappa": [
     "La domatrice trova nel bosco un uovo di drago abbandonato. Resta a covarlo e regala la frusta a {A}."
    ],
    "ferito": [
     "La domatrice addestra un fuoco fatuo del bosco a fare la luce: il primo salto brucia il naso di {A}."
    ],
    "male": [
     "Nel bosco la domatrice riconosce le impronte: il drago è di pessimo umore. {A} le crede e rinuncia."
    ]
   },
   "troll": {
    "ok": [
     "Il troll ringhia sul ponte. La domatrice gli lancia un biscotto: lui dà la zampa e libera {A}.",
     "Il troll vuole un pedaggio. La domatrice dice «A cuccia!»: lui si arrotola e {A} lo scavalca."
    ],
    "scappa": [
     "Il troll si accuccia ai piedi della domatrice e la segue ovunque. Lei resta ad addestrarlo senza {A}."
    ],
    "ferito": [
     "La domatrice fa fare al troll il salto nel cerchio, ma il cerchio è intorno a {A}. ¦ Travolgente."
    ],
    "male": [
     "Il troll morde il frustino. «Indomabile», sentenzia la domatrice, e accompagna {A} a casa."
    ]
   }
  },
  "Il Lupo Bianco": {
   "tag": "",
   "bosco": {
    "ok": [
     "I sentieri del bosco cambiano posto, ma il lupo segue l'odore del forno di un paese: {A} è fuori.",
     "Nella notte del bosco {A} trema dal freddo. Il lupo si accuccia accanto e fa da coperta col pelo."
    ],
    "scappa": [
     "Nel bosco il lupo sente un coro di ululati alla luna. Va a fare il baritono, la caccia di {A} continua."
    ],
    "ferito": [
     "Nel bosco il lupo porta {A} in groppa, poi vede uno scoiattolo. Tre rami in faccia: bernoccoli."
    ],
    "male": [
     "Il lupo annusa il bosco incantato e sceglie la pista giusta: quella della cuccia. {A} lo segue a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbarra il ponte. Il lupo si rovescia a pancia in su, lui si china a grattarlo: {A} è già di là.",
     "Il troll vuole un pedaggio. Il lupo gli porta un bastone da lanciare e, mentre gioca, {A} scivola oltre."
    ],
    "scappa": [
     "Il troll gratta il lupo nel punto giusto. Il lupo non si schioda più, {A} prosegue senza coda al seguito."
    ],
    "ferito": [
     "Il lupo ulula contro il troll, proprio accanto a {A}: l'orecchio sinistro fischia ancora."
    ],
    "male": [
     "Il lupo si innamora della cagnolina del troll e non si muove più. {A} rinuncia e va a casa."
    ]
   }
  },
  "La Principessa Spadaccina": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude il passo coi rovi. La principessa li pota a forma di arco reale e {A} ci passa sotto.",
     "Nel bosco {A} ha i piedi gelati. La principessa taglia il suo mantello in due e ne regala metà."
    ],
    "scappa": [
     "Nel bosco spunta un albero spadaccino. La principessa resta a sfidarlo coi rami: {A} non la schioda."
    ],
    "ferito": [
     "La principessa dà a {A} lezioni di scherma coi rami del bosco. Primo affondo: dito slogato."
    ],
    "male": [
     "Il bosco sporca il vestito alla principessa. Torna al castello a cambiarsi e {A} prende la via di casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sfida a duello sul ponte. La principessa gli affetta la cintura: lui regge i calzoni, {A} va.",
     "Il troll vuole un pedaggio. La principessa lo nomina cavaliere: lui, commosso, fa da scorta a {A}."
    ],
    "scappa": [
     "Il troll tira di scherma benissimo. La principessa ha trovato un rivale e a {A} fa solo ciao con la spada."
    ],
    "ferito": [
     "La principessa fa un mulinello per impressionare il troll e rasa di netto il ciuffo di {A}."
    ],
    "male": [
     "Il troll porge alla principessa l'invito al ballo del re, stasera. Lei corre a vestirsi e {A} con lei."
    ]
   }
  },
  "Il Druido": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il druido chiede scusa a una quercia che sbarra il sentiero. Lei si sposta e {A} passa. ¦ Permaloson.",
     "Nel bosco il druido interroga un fungo pettegolo: il fungo sa tutto e indica a {A} l'uscita."
    ],
    "scappa": [
     "Nel bosco il druido abbraccia un albero antico e l'albero non molla più. Ci sta bene: {A} fa spallucce e va."
    ],
    "ferito": [
     "Il druido fa crescere un ponte di liane nel bosco. Una si affeziona alla caviglia di {A}: segno viola."
    ],
    "male": [
     "Il druido dice che il bosco dorme e non si passa. {A} non discute con un bosco e torna a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il druido gli fa crescere fiori in testa: arrivano le api e {A} attraversa.",
     "Il troll ha un indovinello sugli alberi. Il druido conosce tutti per nome: {A} passa senza pagare."
    ],
    "scappa": [
     "Sotto il ponte il troll ha un orto tristissimo. Il druido resta a curarlo, {A} lascia un biglietto e va."
    ],
    "ferito": [
     "Il druido lancia semi contro il troll e uno cade nell'elmo di {A}: ora ha un ciuffo di basilico."
    ],
    "male": [
     "Il druido blocca il troll con l'edera, che copre anche la strada. Niente passaggio: {A} va a casa."
    ]
   }
  },
  "L'Esploratrice Reale": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. L'esploratrice segue il muschio, che è pigro e non si muove: {A} esce.",
     "Nel bosco l'esploratrice trova fragole segrete, le segna sulla mappa e offre la più grossa a {A}."
    ],
    "scappa": [
     "Nel bosco c'è un sentiero che non sta su nessuna mappa. L'esploratrice non resiste e lascia {A}."
    ],
    "ferito": [
     "L'esploratrice fa assaggiare a {A} una bacca sconosciuta del bosco, per scienza. Labbra a salsiccia."
    ],
    "male": [
     "L'esploratrice guarda bussola e nuvole: il bosco vince. La spedizione è chiusa e {A} rientra."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. L'esploratrice conosce un guado dieci passi più in là e ci porta {A}.",
     "Il troll non ha mai visto il mondo. Lei gli regala una cartolina del mare: incantato, lascia passare {A}."
    ],
    "scappa": [
     "Il troll è una specie mai studiata. L'esploratrice apre il taccuino, si siede e scorda {A}."
    ],
    "ferito": [
     "L'esploratrice misura il naso del troll col compasso. Il troll si ritrae e il gomito centra {A}."
    ],
    "male": [
     "Il troll si mangia la mappa come pedaggio. Senza mappa, l'unica strada nota a {A} è quella di casa."
    ]
   }
  },
  "La Guaritrice": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nel bosco la guaritrice cura la zampa a un tasso, e il tasso mostra a {A} la galleria che porta fuori.",
     "La nebbia del bosco confonde le idee. La guaritrice porge a {A} una menta fortissima e l'uscita ricompare."
    ],
    "scappa": [
     "Nel bosco un albero ha il mal di corteccia. La guaritrice resta a fargli gli impacchi, {A} punta alla tana."
    ],
    "ferito": [
     "La guaritrice mette a {A} una pomata contro i rovi del bosco. Puzza così tanto che il naso si chiude."
    ],
    "male": [
     "La guaritrice sente la fronte di {A} e prescrive riposo, subito e a casa. ¦ La caccia è rimandata."
    ]
   },
   "troll": {
    "ok": [
     "Il troll è intrattabile per un mal di denti. La guaritrice glielo toglie e lui fa passare {A} gratis.",
     "Il troll scivola sul muschio chiedendo il pedaggio. La guaritrice lo fascia e lui alza la sbarra a {A}."
    ],
    "scappa": [
     "Il troll si inventa malattie per non restare solo. La guaritrice lo prende in cura, {A} ha un drago da vedere."
    ],
    "ferito": [
     "La guaritrice cura il troll con uno sciroppo, ne avanza e tocca a {A}: lingua verde per un mese."
    ],
    "male": [
     "Il troll ha trentadue denti cariati. La guaritrice deve curarli e vuole un aiutante: {A} rinuncia."
    ]
   }
  },
  "Il Fabbro": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco mescola le strade. Il fabbro pianta un chiodo a ogni bivio e {A} non ci ricasca.",
     "Nel bosco un lupo ha la zampa in una tagliola. Il fabbro lo libera e il lupo guida fuori {A}."
    ],
    "scappa": [
     "Il bosco ha un cancello incantato arrugginito. Il fabbro resta a sistemarlo, {A} scavalca da sé."
    ],
    "ferito": [
     "Il fabbro forgia a {A} un elmo lì nel bosco, ancora tiepido e stretto. Non viene più via."
    ],
    "male": [
     "Il fabbro ricorda la forgia accesa a casa. Corre a spegnerla e {A} porta il secchio fin laggiù."
    ]
   },
   "troll": {
    "ok": [
     "Il troll pretende un pedaggio con gli stivali rotti. Il fabbro glieli risuola: gratis il ponte per {A}.",
     "Il troll ha la catena del ponte spezzata. Due martellate e la ripara: per grazia ricevuta {A} passa."
    ],
    "scappa": [
     "Il troll ha montagne di ferro vecchio. Il fabbro apre officina lì sotto e manda un bacio a {A}."
    ],
    "ferito": [
     "Il fabbro batte il martello per far paura al troll e la scintilla vola sulle sopracciglia di {A}."
    ],
    "male": [
     "Il troll chiede il martello come pedaggio. Il fabbro non molla il martello, e {A} non passa: a casa."
    ]
   }
  },
  "Il Capitano delle Guardie": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Gli alberi del bosco cambiano posto. Il capitano urla «In fila!» e loro obbediscono: {A} esce.",
     "Nel bosco il capitano organizza i turni: «Io guardo a sinistra, tu a destra!». E {A} è subito fuori."
    ],
    "scappa": [
     "Nel bosco il capitano trova fuochi fatui ribelli. Resta a metterli in riga, {A} marcia senza di lui."
    ],
    "ferito": [
     "Il capitano fa marciare {A} a passo militare nel bosco incantato. Piedi in fiamme."
    ],
    "male": [
     "Nel bosco il capitano ordina la ritirata. Non si discute un ordine: {A} rientra alla base, cioè a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll pretende il pedaggio. Il capitano gli chiede il permesso scritto: non ce l'ha, {A} va di là.",
     "Il troll vuole la parola d'ordine. Il capitano la conosce da vent'anni di guardia: {A} arriva sull'altra riva."
    ],
    "scappa": [
     "Il capitano arruola il troll e resta al ponte ad addestrarlo, {A} augura buona fortuna."
    ],
    "ferito": [
     "Il capitano fa il saluto al troll e il suo gomito prende in pieno il naso di {A}. ¦ Attenti."
    ],
    "male": [
     "Il capitano arresta il troll e deve portarlo in prigione, al villaggio. {A} fa la scorta: fine caccia."
    ]
   }
  },
  "L'Alchimista": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nel bosco non si vede niente. L'alchimista scuote un'ampolla che diventa luce verde: {A} trova la via.",
     "Il bosco sposta i sentieri. L'alchimista spruzza polvere rosa sulla strada giusta e {A} la segue."
    ],
    "scappa": [
     "Nel bosco cresce un fungo che trasforma i sassi in formaggio. L'alchimista si accampa lì e {A} fa da sé."
    ],
    "ferito": [
     "L'alchimista accende un miscuglio contro i lupi del bosco. Botto: fuliggine sul naso di {A} per un mese."
    ],
    "male": [
     "L'alchimista finisce gli ingredienti in mezzo al bosco. Senza, non si continua: {A} rincasa con lei."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole oro di pedaggio. L'alchimista gli dora un sasso: felice lui, libero il ponte per {A}.",
     "Il troll ha le pulci. L'alchimista gli fa un bagnetto frizzante: mentre fa le bolle, {A} attraversa."
    ],
    "scappa": [
     "Il troll si offre come assaggiatore di pozioni. Una cavia così non si trova: l'alchimista resta, {A} no."
    ],
    "ferito": [
     "L'alchimista tira una fialetta puzzolente al troll, ma il vento la riporta a {A}. ¦ Naso fuori uso."
    ],
    "male": [
     "L'esperimento trasforma il ponte in gelatina alla fragola. Di là non si va: {A} torna indietro."
    ]
   }
  },
  "L'Orco Pentito": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco trema: l'orco chiede scusa ai lupi per vecchie cose. Commossi, portano {A} fino all'uscita.",
     "Il bosco chiude il sentiero con un tronco. L'orco lo sposta come uno stuzzicadenti e {A} passa."
    ],
    "scappa": [
     "Nel bosco l'orco incontra tutti quelli a cui deve delle scuse. La fila è lunga: resta, {A} non fa la coda."
    ],
    "ferito": [
     "L'orco prende {A} in braccio per passare i rovi del bosco e stringe troppo: costole in disordine."
    ],
    "male": [
     "L'orco ritrova nel bosco la sua capanna e offre tè e biscotti. Si fa tardi: {A} rientra al villaggio."
    ]
   },
   "troll": {
    "ok": [
     "Il troll del ponte copiava sempre i compiti dall'orco. Per sdebitarsi fa passare tutta la compagnia di {A}.",
     "Il troll vuole un pedaggio. L'orco gli chiede scusa così a lungo che lui alza la sbarra a {A}. ¦ Purché smetta."
    ],
    "scappa": [
     "Il troll vuole pentirsi anche lui. L'orco apre un corso serale sul ponte, {A} saluta con la mano."
    ],
    "ferito": [
     "L'orco dà una pacca di scuse al troll, ma prende la schiena di {A}. ¦ Scusa anche qui."
    ],
    "male": [
     "L'orco non vuole spaventare il troll e torna indietro in punta di piedi. {A} lo segue fino a casa."
    ]
   }
  },
  "La Cacciatrice di Taglie": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco nasconde l'uscita. La cacciatrice la insegue come un ricercato e l'acciuffa: {A} è fuori.",
     "Nel bosco un folletto dispettoso ruba la merenda di {A}. Lei lo acciuffa e gliela fa restituire."
    ],
    "scappa": [
     "Nel bosco c'è il manifesto di una taglia enorme. La cacciatrice parte di corsa e pianta in asso {A}."
    ],
    "ferito": [
     "La cacciatrice tende la rete nel bosco per un lupo e ci finisce il piede di {A}. Caviglia gonfia."
    ],
    "male": [
     "La cacciatrice scopre che il drago non ha nessuna taglia per lei. Se ne va, e {A} lascia perdere."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Lei tira fuori un manifesto col suo naso: il troll si nasconde, {A} passa.",
     "Il troll ha perso il suo cuscino preferito. La cacciatrice lo ritrova in un'ora e {A} attraversa gratis."
    ],
    "scappa": [
     "Sul troll pende una taglia per ponti abusivi. La cacciatrice lo lega e va a incassare senza {A}."
    ],
    "ferito": [
     "La cacciatrice lancia il laccio al troll, lui si china: è {A} a finire a testa in giù."
    ],
    "male": [
     "Il troll mostra un manifesto con la faccia di {A}: equivoco! Per chiarirlo si torna al villaggio."
    ]
   }
  },
  "Il Ladro Gentiluomo": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nel bosco il ladro sfila la mappa dalla tasca di un folletto, ringrazia, la rende: {A} sa la strada.",
     "Il bosco sposta i sentieri. Il ladro ruba al bosco il cartello «USCITA» e lo mette davanti a {A}."
    ],
    "scappa": [
     "Nel bosco il ladro trova la tana di una gazza piena di anelli. Resta a restituirli, {A} va senza rancore."
    ],
    "ferito": [
     "Il ladro insegna a {A} a sgattaiolare nel bosco senza rumore. Rimane un dito del piede storto."
    ],
    "male": [
     "Il ladro, per abitudine, sfila le chiavi a {A} e scappa in paese. L'inseguimento finisce sul divano di casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il ladro gli sfila il borsellino e paga con quello: {A} supera il ponte.",
     "Il troll tiene un mazzo di chiavi del cancello sul ponte. Il ladro le sfila e apre a {A}. ¦ Con inchino."
    ],
    "scappa": [
     "Il troll ha perso tutto in vita sua. Il ladro resta al ponte a ritrovargli le cose, {A} se la sbriga benone."
    ],
    "ferito": [
     "Il ladro prova a sfilare il cappello al troll, che si gira e pesta l'alluce di {A}."
    ],
    "male": [
     "Il ladro giura al troll di non rubare mai più. Senza il suo talento non si passa: la caccia di {A} finisce lì."
    ]
   }
  },
  "Il Centauro": {
   "tag": "",
   "bosco": {
    "ok": [
     "I sentieri del bosco girano in tondo. Il centauro prende {A} in groppa e galoppa più svelto di loro.",
     "Nel bosco piove. Il centauro, che non fa mai salire nessuno, stavolta offre la schiena e l'ombrello a {A}."
    ],
    "scappa": [
     "Nel bosco passano i cugini centauri in gita. Lui li raggiunge al trotto e sventola la coda a {A}."
    ],
    "ferito": [
     "Il centauro galoppa nel bosco con {A} in groppa e scorda i rami bassi: bernoccolo in fronte."
    ],
    "male": [
     "Il centauro perde un ferro nel bosco. Si zoppica dal maniscalco del paese: per {A} la caccia è chiusa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbarra il ponte. Il centauro prende la rincorsa e salta il fiume: {A} è già dall'altra parte.",
     "Il troll sfida a una corsa intorno al ponte. Il centauro lo doppia tre volte: ridicolo, fa largo a {A}."
    ],
    "scappa": [
     "Il troll vuole fare il fantino. Il centauro lo carica in groppa per gioco e non torna più da {A}."
    ],
    "ferito": [
     "Il centauro tira un calcio di avvertimento al troll e la coda schiaffeggia {A}. ¦ Occhio lucido."
    ],
    "male": [
     "Il troll pretende la sella come pedaggio. Il centauro se la lega al dito e galoppa a casa con {A}."
    ]
   }
  },
  "Il Lottatore del Villaggio": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Un albero del bosco sbarra la via a {A}. Il lottatore lo vince a braccio di ferro: si passa.",
     "Sentiero sparito. Il lottatore solleva {A} sopra i cespugli, come una coppa, e da lassù ecco l'uscita."
    ],
    "scappa": [
     "Nel bosco il lottatore trova un orso che sa lottare davvero. Rivincita infinita: {A} marcia fischiettando."
    ],
    "ferito": [
     "Il lottatore insegna a {A} a farsi largo nel bosco a spallate. La spalla non era d'accordo."
    ],
    "male": [
     "Il lottatore abbraccia tutti gli alberi per allenarsi. Al tramonto il bosco è lo stesso: {A} molla il drago."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole una prova di forza. Il lottatore lo solleva, lui ride di solletico e fa passare {A}.",
     "Il troll non riesce ad aprire il suo barattolo di cetrioli. Il lottatore sì, e {A} passa senza pedaggio."
    ],
    "scappa": [
     "Il troll propone una sfida al meglio di cento. Il lottatore accetta e resta sul ponte, {A} allunga il passo."
    ],
    "ferito": [
     "Il lottatore fa il volo d'angelo sul troll, il troll si sposta e sotto c'è {A}. ¦ Schiacciatina."
    ],
    "male": [
     "Il troll atterra il lottatore in un secondo. {A} vede la scena, fa dietrofront e va a cena a casa."
    ]
   }
  },
  "La Piratessa": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. La piratessa sale sull'albero più alto, grida «Terra!» e {A} ha la rotta.",
     "Nel bosco la piratessa scava dove dice una vecchia X: esce un sacco di caramelle, metà per {A}."
    ],
    "scappa": [
     "Nel bosco c'è un laghetto con barchetta. La piratessa salpa all'assalto delle anatre e dimentica {A}."
    ],
    "ferito": [
     "La piratessa si lancia da una liana del bosco per fare scena e atterra sulla schiena di {A}."
    ],
    "male": [
     "La piratessa soffre il mal di terra in mezzo agli alberi. Vira verso il villaggio e {A} torna a casa con lei."
    ]
   },
   "troll": {
    "ok": [
     "La piratessa paga con un doblone di cioccolato. Il troll lo mangia felice e alza la sbarra a {A}.",
     "Il troll sbarra il ponte. Lei lo proclama ammiraglio del fiume: lui fa il saluto e {A} attraversa."
    ],
    "scappa": [
     "Il troll ha una barca e voglia di avventure. Fanno ciurma e salpano, {A} saluta col fazzoletto."
    ],
    "ferito": [
     "La piratessa fa camminare il troll sull'asse e l'asse scatta in faccia a {A}. ¦ Naso a prua."
    ],
    "male": [
     "La piratessa perde a carte col troll anche la bussola e il cappello. Si rincasa, {A} paga il conto."
    ]
   }
  },
  "Il Leone Parlante": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Nel bosco lupi e gufi parlano tutti insieme. Il leone ruggisce «Uno alla volta!» e {A} ha la strada.",
     "Nel bosco buio {A} sente rumori paurosi. Il leone racconta barzellette ad alta voce finché si esce."
    ],
    "scappa": [
     "Il bosco cerca un re. Il leone si candida, vince le elezioni e resta, e {A} va avanti senza corte."
    ],
    "ferito": [
     "Il leone ruggisce per spaventare i lupi del bosco proprio vicino a {A}: orecchie tappate."
    ],
    "male": [
     "Il leone si accorge che nel bosco la criniera si riempie di foglie. Torna a casa, e {A} con lui."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il leone gli legge la legge dei ponti, inventata al momento: {A} è oltre il ponte.",
     "Il troll chiede un indovinello, ma parla male. Il leone gli fa lezione di grammatica e {A} attraversa."
    ],
    "scappa": [
     "Il troll non sa leggere. Il leone resta a raccontargli favole, {A} scivola via al secondo capitolo."
    ],
    "ferito": [
     "Il leone dà la zampa al troll per salutare, ma è il piede di {A} quello sotto. ¦ Pesa tanto."
    ],
    "male": [
     "Il leone discute col troll fino a perdere la voce. Senza parole, {A} e il leone tornano a casa."
    ]
   }
  },
  "Il Saggio della Montagna": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco inganna tutti coi sentieri. Il saggio chiude gli occhi, ascolta il vento e {A} è fuori.",
     "Nel bosco {A} si dispera. Il saggio offre un sasso: «Siediti sopra». Da lì si vede l'uscita."
    ],
    "scappa": [
     "Nel bosco il saggio trova un silenzio perfetto, si siede e non risponde più nemmeno a {A}."
    ],
    "ferito": [
     "Il saggio insegna a {A} a meditare in piedi su un sasso del bosco. Il sasso rotola: polso dolorante."
    ],
    "male": [
     "Il saggio dice che il vero tesoro è la propria casa. {A} ci riflette e va a controllare."
    ]
   },
   "troll": {
    "ok": [
     "Il troll fa un indovinello. Il saggio risponde con un proverbio così lungo che lui russa: ponte libero, {A}.",
     "Il troll vuole un pedaggio. Il saggio chiede a che gli serva: ci pensa, si confonde e {A} è già oltre."
    ],
    "scappa": [
     "Il troll vuole capire il senso della vita. Il saggio ha trovato un allievo e saluta {A}."
    ],
    "ferito": [
     "Il saggio dà al troll un colpetto illuminante col bastone, ma il bastone centra la testa di {A}."
    ],
    "male": [
     "Il saggio e il troll discutono se il ponte esista davvero. Nel dubbio non si passa: {A} rincasa."
    ]
   }
  },
  "La Guerriera del Nord": {
   "tag": "",
   "bosco": {
    "ok": [
     "I sentieri del bosco girano in tondo. La guerriera legge le impronte nel muschio e porta fuori {A}.",
     "Il bosco è freddo e buio. La guerriera accende un fuoco e all'alba mostra l'uscita a {A}."
    ],
    "scappa": [
     "Nel bosco nevica. La guerriera sente aria di casa e parte per il Nord: {A} saluta e tira dritto."
    ],
    "ferito": [
     "La guerriera taglia i rovi del bosco con l'ascia e una spina vola sul naso di {A}."
    ],
    "male": [
     "La guerriera dice che questo bosco non è abbastanza freddo e riparte. {A} torna a casa con lei."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sfida a chi resiste senza ridere. La guerriera non ride da anni: {A} passa senza pagare.",
     "Il troll vuole come pedaggio una storia. La guerriera racconta di un'orsa: lui piange e {A} intanto va."
    ],
    "scappa": [
     "Il troll è imbattuto a braccia incrociate. La guerriera resta a fissarlo da giorni, {A} parte senza voltarsi."
    ],
    "ferito": [
     "La guerriera dà il colpo col manico al ponte per farsi rispettare: un'asse colpisce lo stinco di {A}."
    ],
    "male": [
     "Il troll sa a memoria tutte le saghe del Nord. La guerriera resta incantata e {A} rinuncia al drago."
    ]
   }
  },
  "Il Genio della Lampada": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco si ingarbuglia. Il genio schiocca le dita e spunta un viale coi lampioni: {A} passeggia.",
     "Di notte nel bosco il genio stanco si rimpicciolisce e racconta a {A} storie dalla lampada."
    ],
    "scappa": [
     "Nel bosco un coniglio strofina la lampada per sbaglio. Il genio passa al nuovo padrone e lascia {A}."
    ],
    "ferito": [
     "{A} chiede al genio di volare sopra il bosco e il genio capisce «sbattere»: bernoccolo sul ramo."
    ],
    "male": [
     "Il genio sente {A} dire per scherzo «Fossi a casa!». Lui non scherza: puf, cucina e pantofole."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio d'oro. Il genio fa piovere monete di zucchero e {A} scivola via.",
     "Il troll non ha mai avuto un desiderio esaudito. Il genio gli dà un ponte nuovo: grazie, {A} passa."
    ],
    "scappa": [
     "Il troll strofina la lampada e chiede compagnia per cent'anni. Gli ordini sono ordini: il genio lascia {A}."
    ],
    "ferito": [
     "Il genio trasforma in rana il troll, ma sbaglia e a {A} restano le dita palmate."
    ],
    "male": [
     "Il genio ha finito i desideri del mese. Il troll non fa sconti e {A} torna sui suoi passi."
    ]
   }
  },
  "Il Gufo Consigliere": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nel bosco è notte fonda. Il gufo ci vede benissimo e dice «sinistra, fosso, destra»: {A} è fuori.",
     "Nel bosco un albero mente sulla strada. Il gufo, che dormiva su di lui, lo smentisce: la via per {A} è libera."
    ],
    "scappa": [
     "Nel bosco si riunisce il consiglio dei gufi. Il consigliere è convocato e resta: {A} raccoglie lo zaino e va."
    ],
    "ferito": [
     "Il gufo consiglia di orientarsi nel bosco girando la testa. {A} ci prova: collo bloccato."
    ],
    "male": [
     "Il gufo valuta il bosco, sbadiglia e consiglia: «Dormici sopra». {A} va a dormire nel suo letto."
    ]
   },
   "troll": {
    "ok": [
     "Il troll fa un indovinello. Il gufo sussurra la soluzione a {A}, che passa. ¦ Era «la patata».",
     "Il troll ha litigato con la moglie. Il gufo lo consiglia bene e per ringraziare apre a {A}."
    ],
    "scappa": [
     "Il troll non sa che fare della vita. Il gufo resta a consigliarlo sul ponte, {A} ha altro da fare: il drago."
    ],
    "ferito": [
     "Il gufo dice «corri mentre sbadiglia». Lo sbadiglio dura poco e {A} sbatte il mento contro il troll."
    ],
    "male": [
     "Il gufo ha un consiglio serio: «Quel troll è troppo permaloso». {A} ascolta e rientra al villaggio."
    ]
   }
  },
  "Lo Scudiero Fedele": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Lo scudiero ha contato gli alberi all'andata: {A} non sbaglia un bivio.",
     "Nel bosco si gela. Lo scudiero passa la notte a scaldare sul fuoco i calzini di {A}."
    ],
    "scappa": [
     "Nel bosco lo scudiero trova un cavaliere più disordinato di {A}. Il dovere chiama: cambia padrone."
    ],
    "ferito": [
     "Lo scudiero lucida l'elmo di {A} nel bosco così bene che il riflesso lascia macchie verdi negli occhi."
    ],
    "male": [
     "Lo scudiero ha dimenticato la merenda sul tavolo di casa. Si torna a prenderla e {A} ci resta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Lo scudiero gli lustra la corona e il conto è saldato anche per {A}.",
     "Il troll sfida a duello. Lo scudiero legge il regolamento, pagina 40: il troll si arrende a {A}."
    ],
    "scappa": [
     "Il troll non ha mai avuto chi gli porti le borse. Lo scudiero si commuove e molla quelle di {A}."
    ],
    "ferito": [
     "Lo scudiero para il troll con lo scudo, ma lo scudo pesante finisce sull'alluce di {A}."
    ],
    "male": [
     "Lo scudiero riconosce nel troll il suo vecchio padrone: servizio ripreso. {A}, a piedi, torna a casa."
    ]
   }
  },
  "Il Troll Addomesticato": {
   "tag": "",
   "bosco": {
    "ok": [
     "I fuochi fatui del bosco fanno i furbi. Il troll li mette in un barattolo e fa luce a {A}: fuori.",
     "Nel bosco i lupi fanno la voce grossa. Il troll mostra il suo sorriso nuovo e {A} ha via libera."
    ],
    "scappa": [
     "Nel bosco il troll trova un ponte senza proprietario. È casa sua: si trasferisce, {A} fa un inchino e riparte."
    ],
    "ferito": [
     "Il troll porta {A} in spalla nel bosco e passa sotto un ramo basso: bernoccolo in fronte."
    ],
    "male": [
     "Il bosco è pieno di funghi e il troll li mangia uno a uno. {A} rinuncia e va a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll del ponte è il cugino del troll di {A}. Baci, foto di famiglia e via libera gratis.",
     "Il troll di {A} insegna al collega del ponte a dire «prego». Lui si impegna e fa passare tutti e due."
    ],
    "scappa": [
     "Il troll del ponte offre una poltrona sotto l'arco al collega. Lui accetta, {A} pensa al tesoro e va."
    ],
    "ferito": [
     "I due troll si salutano a testate e la testa di {A} finisce in mezzo. ¦ Din don."
    ],
    "male": [
     "I due troll si mettono in società: il pedaggio raddoppia. {A} non ha spicci e torna a casa."
    ]
   }
  },
  "Il Falco del Re": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco gira i sentieri. Il falco sale in cielo, guarda tutto dall'alto e fischia la via a {A}.",
     "Nel bosco il falco vede {A} senza cena. Torna con una salsiccia rubata alla sagra e la divide."
    ],
    "scappa": [
     "Il falco sente il fischio del re. Il dovere è dovere: vola a corte e {A} resta col guanto vuoto."
    ],
    "ferito": [
     "Il falco scambia le piume sull'elmo di {A} per un piccione del bosco e ci tira una beccata."
    ],
    "male": [
     "Il falco scopre un nido dove fare le uova al villaggio. Ci vola, e {A} segue a naso in su: a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il falco gli ruba il berretto: lui lo insegue e {A} ha campo libero.",
     "Il troll ha le pulci in testa. Il falco le becca una a una, con gusto, e il troll ringrazia {A}."
    ],
    "scappa": [
     "Il troll offre al falco la spalla e salsicce a volontà. Il falco ci si appollaia e snobba {A}."
    ],
    "ferito": [
     "Il falco piomba sul troll, che si abbassa, e gli artigli afferrano i capelli di {A}. ¦ Ahi."
    ],
    "male": [
     "Il troll mette il falco in pegno come pedaggio. Senza falco reale il re si arrabbia: {A} rinuncia."
    ]
   }
  },
  "La Sirena in Carrozza": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco parla e confonde. La sirena canta più forte: gli alberi tacciono e {A} sente il torrente fuori.",
     "Nel bosco gli spettri dei fuochi vogliono giocare. La sirena spruzza acqua dalla vasca e {A} ne approfitta."
    ],
    "scappa": [
     "Nel bosco c'è un laghetto limpido. La sirena salta giù dalla carrozza e ci resta, {A} riprende il sentiero."
    ],
    "ferito": [
     "La sirena chiede a {A} di spingere la carrozza nel fango del bosco. La schiena non lo perdona."
    ],
    "male": [
     "L'acqua della vasca evapora nel bosco. La sirena va riportata al fiume di casa: {A} spinge."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbarra il ponte, ma la sirena canta la ninna nanna di sua mamma. Si commuove: {A} ringrazia e va.",
     "Il troll vuole un pedaggio. La sirena gli dà una conchiglia: ci sente il mare e {A} intanto passa."
    ],
    "scappa": [
     "Sotto il ponte scorre il fiume e il troll sa suonare. La sirena fa duo con lui, {A} avanza a grandi passi."
    ],
    "ferito": [
     "La sirena si tuffa dalla carrozza per convincere il troll e l'onda lava {A}: raffreddore."
    ],
    "male": [
     "La sirena trova sporco il fiume del troll e torna indietro offesa. La carrozza la spinge {A}, fino a casa."
    ]
   }
  },
  "L'Inventore di Corte": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude i sentieri. L'inventore monta un aquilone con gli occhiali: {A} segue la sua rotta.",
     "Nel bosco {A} non dorme per i rumori. L'inventore costruisce una macchina che fa le fusa."
    ],
    "scappa": [
     "L'inventore vede nel bosco un albero che cammina. Lo insegue col metro, {A} li perde di vista."
    ],
    "ferito": [
     "L'inventore monta nel bosco le scarpe a molla per {A}. Primo salto e ramo dritto in fronte."
    ],
    "male": [
     "La bussola automatica dell'inventore punta solo verso la sua officina: {A} la segue, e lì si resta."
    ]
   },
   "troll": {
    "ok": [
     "L'inventore presta al troll un grattaschiena a manovella. Lui va in estasi e {A} passa in silenzio.",
     "Il ponte del troll cigola. L'inventore lo olia con un marchingegno: grato, il troll fa strada a {A}."
    ],
    "scappa": [
     "Il troll vuole fare l'apprendista. L'inventore gli infila un camice e {A} capisce che è di troppo."
    ],
    "ferito": [
     "La catapulta dei pedaggi dell'inventore parte storta e spara una moneta sulla fronte di {A}."
    ],
    "male": [
     "L'invenzione lanciapedaggio lancia anche le scarpe di {A} nel fiume. Scalzi non si va: casa."
    ]
   }
  },
  "Il Gatto con gli Stivali": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nel bosco i sentieri si spostano, ma il gatto coi suoi stivali lascia impronte: {A} le segue fino fuori.",
     "Nel bosco una civetta fa paura a {A}. Il gatto le offre un topo di pezza e quella indica l'uscita."
    ],
    "scappa": [
     "Il gatto trova nel bosco un calzolaio di folletti. Vuole stivali nuovi e resta, {A} cammina verso il drago."
    ],
    "ferito": [
     "Il gatto fa arrampicare {A} su un albero del bosco per guardare. Scendendo: ginocchio che fa crac."
    ],
    "male": [
     "Nel bosco il gatto si ricorda che a casa c'è il pranzo. Si presenta a tavola con {A} al seguito."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole soldi. Il gatto annuncia la corte del re, con {A} in testa: il troll si inchina e apre.",
     "Il troll si crede il più forte. Il gatto lo sfida a farsi piccolo come una noce e {A} lo scavalca."
    ],
    "scappa": [
     "Il troll è ricco e senza gattino. Il gatto sa riconoscere un affare: resta lì, {A} scrive «torno» e va."
    ],
    "ferito": [
     "Il gatto si toglie gli stivali per convincere il troll e li lancia: uno torna sul naso di {A}."
    ],
    "male": [
     "Il gatto racconta che {A} ha tre castelli. Il troll chiede un pedaggio su misura: borsa vuota, si va a casa."
    ]
   }
  },
  "La Cavaliera Nera": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco si fa buio pesto per spaventare {A}. La cavaliera, più nera di lui, si mette a ridere: torna giorno.",
     "Nel bosco {A} non riesce a dormire. La cavaliera canta la ninna nanna, di spalle: crollano in due. ¦ Guai a dirlo."
    ],
    "scappa": [
     "Nel bosco un cavaliere tutto bianco sfida la cavaliera. Resta a finire il duello e {A} fa da sé."
    ],
    "ferito": [
     "La cavaliera spalanca il mantello nel bosco per fare paura ai lupi e l'orlo frusta il naso di {A}."
    ],
    "male": [
     "La cavaliera scopre nel bosco una macchia sul mantello nero: corre a casa a lavarlo, e {A} con lei."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. La cavaliera solleva la visiera di un dito: lui sposta la sbarra a {A}.",
     "Il troll del ponte fa la voce grossa. La cavaliera tace così a lungo che lui chiede scusa a {A}."
    ],
    "scappa": [
     "Il troll svela di essere il vecchio maestro della cavaliera. Lei resta sul ponte, {A} la ringrazia."
    ],
    "ferito": [
     "La cavaliera batte sul ponte l'elsa della spada con aria solenne, proprio sull'alluce di {A}."
    ],
    "male": [
     "Il troll vuole che la cavaliera si tolga l'elmo. Lei preferisce rincasare, e {A} con lei."
    ]
   }
  },
  "Il Grifone Custode": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco inghiotte i sentieri. Il grifone afferra {A} fra le zampe e atterra oltre l'ultimo albero.",
     "Nel bosco un folletto allunga la mano sullo zaino di {A}. Il grifone alza un artiglio: restituito."
    ],
    "scappa": [
     "Il grifone trova nel bosco un nido di uova abbandonate. Ci si siede sopra, e {A} non lo smuove più."
    ],
    "ferito": [
     "Il grifone sbatte le ali per spaventare i lupi e la polvere fa starnutire {A} per un'ora."
    ],
    "male": [
     "Il grifone decide che il bosco è troppo rischioso e custodisce {A} a casa, a chiave."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il grifone lo fissa dal parapetto senza battere ciglio: ponte libero per {A}.",
     "Il troll fa il prepotente. Il grifone gli mette la clava in cima a un pino: lui piange, {A} sfila."
    ],
    "scappa": [
     "Il troll ha un tesoro di tappi senza custode. Il grifone firma il contratto e con l'ala saluta {A}."
    ],
    "ferito": [
     "Il grifone sbatte le ali per spaventare il troll e {A} vola contro il parapetto. Che botta."
    ],
    "male": [
     "Il grifone ritiene che {A} vada protetto dal troll. Lo agguanta e lo riporta in volo a casa."
    ]
   }
  },
  "Il Re degli Elfi": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sbarra ogni sentiero. Il re degli elfi si schiarisce la voce e gli alberi fanno largo a {A}.",
     "Nel bosco {A} ha fame. Il re stende una foglia d'oro per tovaglia e offre il suo pane elfico."
    ],
    "scappa": [
     "Il bosco prepara al re una festa lunga trecento anni. Lui accetta, {A} ha un po' meno tempo."
    ],
    "ferito": [
     "Il re insegna nel bosco il passo elfico, tutto in punta di piedi: a {A} viene un crampo per polpaccio."
    ],
    "male": [
     "Il re degli elfi dice che il bosco si aprirà fra un secolo. {A} non aspetta e va a casa a cenare."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il re dice di aver cullato suo nonno: per rispetto, niente soldi da {A}.",
     "Il troll ha i capelli pieni di nodi. Il re presta il suo pettine d'argento e il ponte si apre a {A}."
    ],
    "scappa": [
     "Il troll vuole dal re il segreto dei capelli lisci. La lezione è lunga: {A} non la aspetta."
    ],
    "ferito": [
     "Il re degli elfi scosta la chioma davanti al troll e la frusta negli occhi di {A}."
    ],
    "male": [
     "Il troll chiama il re «orecchie a punta». Lui si offende e torna nel suo regno: {A} torna a casa."
    ]
   }
  },
  "La Maga del Ghiaccio": {
   "tag": "",
   "bosco": {
    "ok": [
     "I sentieri scappano da tutte le parti. La maga li congela dove sono: {A} li segue fino fuori.",
     "Nel bosco {A} ha un caldo da morire. La maga fa un sorbetto di mirtilli con due dita."
    ],
    "scappa": [
     "La maga trova nel bosco un laghetto e ne fa una pista. Resta a pattinare, e {A} le manda un bacio."
    ],
    "ferito": [
     "La maga gela le ortiche del bosco, poi il piede di {A}. Dito blu per un giorno intero."
    ],
    "male": [
     "La maga si sta sciogliendo sotto il sole: {A} la scorta fino al suo palazzo e resta lì al fresco."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbarra il ponte. La maga ne fa uno di ghiaccio lì accanto, e {A} ci scivola oltre ridendo.",
     "Il troll vuole il pedaggio. La maga gli ghiaccia la barba e lui corre al fuoco: nessuno ferma più {A}."
    ],
    "scappa": [
     "Il troll suda d'estate e la maga fa gelati. Aprono un chiosco sul ponte, {A} ne prende uno per il viaggio."
    ],
    "ferito": [
     "La maga ghiaccia il ponte per fermare il troll. Prima vittima: il sedere di {A}."
    ],
    "male": [
     "Il troll tiene un fuoco acceso sul ponte. La maga non passa di lì, e {A} torna a casa con lei."
    ]
   }
  },
  "Il Tritone": {
   "tag": "",
   "bosco": {
    "ok": [
     "I sentieri del bosco cambiano posto. Il tritone segue il rumore di un ruscello e {A} è fuori.",
     "Nel bosco {A} ha una gran sete. Il tritone versa da bere dalla conchiglia delle emergenze."
    ],
    "scappa": [
     "Il tritone trova nel bosco una sorgente tiepida e ci si immerge fino al mento. Lì ci resta, {A} no."
    ],
    "ferito": [
     "Il tritone agita il tridente contro i rovi del bosco e punge per sbaglio il sedere di {A}."
    ],
    "male": [
     "Nel bosco asciutto il tritone si secca come un fico: {A} lo riporta nella vasca di casa e ci resta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbarra il ponte. Il tritone passa di sotto, a nuoto, e {A} viaggia sulla sua schiena.",
     "Il troll vuole il pedaggio. Il tritone gli ripesca la clava persa da anni: gratis il ponte per {A}."
    ],
    "scappa": [
     "Il fiume sotto il ponte porta dritto al mare. Il tritone si tuffa e con la coda dà l'addio a {A}."
    ],
    "ferito": [
     "Il tritone dà un colpo di coda per bagnare il troll e prende in faccia {A}."
    ],
    "male": [
     "Il troll pretende il tridente come pedaggio. Il tritone nuota verso casa e {A} lo segue fin là."
    ]
   }
  },
  "Il Samurai Errante": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude il passo con un muro di rami. Il samurai taglia una porta, con inchino per {A}.",
     "Nel bosco {A} ha fame. Il samurai divide il suo ultimo chicco di riso esattamente a metà."
    ],
    "scappa": [
     "Il samurai vede cadere un petalo nel bosco: è il segno. Riprende a vagare senza {A}."
    ],
    "ferito": [
     "Il samurai affetta un ramo che minacciava il bosco e la fetta più grossa cade sul piede di {A}."
    ],
    "male": [
     "Il samurai perde un duello di sguardi con un gufo. Disonorato, rincasa e {A} lo scorta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll alza la clava. Il samurai taglia a metà una mosca in volo: lui posa l'arma e sorride a {A}.",
     "Il troll vuole il pedaggio. Il samurai si inchina così bene che il troll, confuso, fa largo a {A}."
    ],
    "scappa": [
     "Il troll diventa il suo allievo di spada. Il samurai resta ad allenarlo e regala a {A} un petalo."
    ],
    "ferito": [
     "Il samurai si inchina al troll e {A}, che si inchina pure, prende una testata."
    ],
    "male": [
     "Il samurai non combatte chi ha la clava più lunga di lui. Onore salvo, si va a casa con {A}."
    ]
   }
  },
  "L'Arciere del Bosco": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco si ingarbuglia. L'arciere fischia come un merlo, i merli veri rispondono: {A} sa dove andare.",
     "Nel bosco {A} ha fame. L'arciere stacca con una freccia la mela più alta e la divide a metà."
    ],
    "scappa": [
     "L'arciere ritrova nel bosco le frecce perse da ragazzo. Ne ha per una settimana: {A} non aspetta."
    ],
    "ferito": [
     "L'arciere mimetizza {A} con muschio e foglie per sfuggire ai lupi. Prurito fino a domani."
    ],
    "male": [
     "L'arciere dice che è stagione di nidi: bosco chiuso. {A} appende l'elmo e va a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll pretende un pedaggio. L'arciere infilza il nodo della sbarra, che si alza davanti a {A}.",
     "Il troll ha un palloncino in cima al pino. L'arciere glielo tira giù e il ponte si apre per {A}."
    ],
    "scappa": [
     "Il ponte del troll ha alberi perfetti. L'arciere ci monta l'amaca e da lì augura buona caccia a {A}."
    ],
    "ferito": [
     "L'arciere tende l'arco davanti al troll, il gomito va indietro e centra il naso di {A}."
    ],
    "male": [
     "Il troll usa tutte le frecce dell'arciere come stuzzicadenti. Senza scorta armata, {A} rincasa."
    ]
   }
  },
  "Il Minotauro Gentile": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco è diventato un labirinto? Il minotauro ci è nato: tre curve e {A} è fuori.",
     "Nel bosco {A} si perde e piange un poco. Il minotauro offre un fazzoletto e ritrova la curva giusta."
    ],
    "scappa": [
     "Il bosco è un labirinto meraviglioso. Il minotauro vuole studiarlo tutto e {A} non ha settimane."
    ],
    "ferito": [
     "Il minotauro abbassa le corna per farsi strada nei rovi e {A}, davanti, si fa punzecchiare."
    ],
    "male": [
     "Il minotauro dice che questo labirinto non ha uscita, garantito. {A} si fida e torna a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vede le corna e trema, ma il minotauro chiede pure «Permesso?»: ponte aperto per {A}.",
     "Il troll vuole il pedaggio. Il minotauro gli porge un mazzo di fiori e lui, rosso, fa largo a {A}."
    ],
    "scappa": [
     "Il troll vuole un labirinto sotto il ponte. Il minotauro resta a fargliene uno, {A} non entra."
    ],
    "ferito": [
     "Il minotauro fa un inchino al troll, le corna agganciano {A}: capitombolo e naso gonfio."
    ],
    "male": [
     "Il troll ha un ponte di vetro. Il minotauro non osa e {A} lo riaccompagna al villaggio."
    ]
   }
  },
  "La Regina dei Nani": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco non lascia uscire. La regina batte il piccone, i nani da sotto rispondono: {A} trova la via.",
     "Nel bosco {A} non ha luce. La regina si toglie la corona: la sua gemma illumina il sentiero."
    ],
    "scappa": [
     "La regina annusa oro sotto le radici del bosco. Si mette a scavare e {A} resta senza sovrana."
    ],
    "ferito": [
     "La regina scava per {A} una galleria sotto il bosco, a misura di nano. Un bernoccolo a ogni trave."
    ],
    "male": [
     "La regina dei nani è richiamata in miniera e senza di lei {A} non va avanti: si torna a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. La regina gli mostra un rubino, solo da guardare: imbambolato, non vede {A}.",
     "Il troll fa il prepotente. La regina, alta la metà, lo sgrida tanto che lui fa l'inchino a {A}."
    ],
    "scappa": [
     "Il troll vuole una regina per il ponte e offre dodici sassi. Affare fatto: {A} fa l'inchino d'addio."
    ],
    "ferito": [
     "La regina chiede a {A} di farle da sgabello per guardare in faccia il troll. Schiena a pezzi."
    ],
    "male": [
     "La regina litiga col troll per il ponte, che dice suo. Ci vorrà un anno: {A} rimette le ciabatte."
    ]
   }
  },
  "Il Campione dei Tornei": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Nel bosco i lupi ringhiano. Il campione mostra le sue dieci medaglie: abbagliati, fanno largo a {A}.",
     "Nel bosco {A} si scoraggia. Il campione regala la coppa più piccola: «Ai migliori»."
    ],
    "scappa": [
     "Il campione sente di un torneo di tiro alla fune tra gnomi. Non lo perde per nulla, nemmeno per {A}."
    ],
    "ferito": [
     "Il campione saluta il pubblico del bosco, che non c'è, e il guanto di ferro colpisce {A}."
    ],
    "male": [
     "Il campione ha il torneo domattina e deve dormire. {A} lo riaccompagna a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il campione gli firma la clava: lui sviene dall'emozione davanti a {A}.",
     "Il troll sfida a chi lancia il sasso più lontano. Quello del campione sta ancora volando: ponte aperto a {A}."
    ],
    "scappa": [
     "Il troll vuole allenarsi per il torneo. Il campione non resiste, fa il mister e dà a {A} una medaglia."
    ],
    "ferito": [
     "Il campione fa il giro d'onore sul ponte per intimorire il troll e calpesta il piede di {A}."
    ],
    "male": [
     "Il troll batte il campione a braccio di ferro. Il campione va a piangere a casa e {A} lo consola là."
    ]
   }
  },
  "La Volpe Astuta": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. La volpe finge di dormire, lo becca mentre li muove e {A} esce.",
     "Nel bosco {A} è senza merenda. La volpe torna con un cestino: era di un picnic di folletti."
    ],
    "scappa": [
     "La volpe trova nel bosco un corvo con un formaggio in becco. Ha del lavoro da fare, {A} non aspetta."
    ],
    "ferito": [
     "La volpe fa passare {A} dalla sua scorciatoia, larga quanto una volpe. Fianchi scorticati."
    ],
    "male": [
     "La volpe fiuta un pollaio senza guardiano, vicino a casa. {A} la insegue e la caccia salta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole una moneta. La volpe propone testa o coda, mostra la coda: niente da pagare per {A}.",
     "Il troll ha un indovinello. La volpe gli fa suggerire la risposta e {A} la ripete tale e quale."
    ],
    "scappa": [
     "La volpe convince il troll di essere il nuovo socio del ponte. Si ferma a incassare senza {A}."
    ],
    "ferito": [
     "La volpe dice al troll che è stato {A} a pestargli il piede. Il troll restituisce. Ahia."
    ],
    "male": [
     "La volpe scommette col troll la mappa di {A} e perde. L'unica strada che si sa è quella di casa."
    ]
   }
  },
  "Il Golem di Pietra": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il golem si siede su quello buono per tenerlo fermo e {A} esce di lì.",
     "Nel bosco diluvia. Il golem si piega a tettoia e neanche una goccia tocca {A}."
    ],
    "scappa": [
     "Il golem trova nel bosco il suo pezzo di montagna mancante. Ci si riattacca, e a {A} resta un sassolino."
    ],
    "ferito": [
     "Il golem, per aiutare, solleva {A} con due dita di pietra. Costole strizzate. ¦ Delicatissimo."
    ],
    "male": [
     "Il golem affonda fino al petto. {A} va a cercare una pala a casa e lì si mette in poltrona."
    ]
   },
   "troll": {
    "ok": [
     "Il troll urla «Sasso per passare!». Il golem gli dà un bottone di pietra: lui lo adora e apre a {A}.",
     "Il troll picchietta sul golem con la clava, che si spezza. Lui fa largo a {A} senza parole."
    ],
    "scappa": [
     "Il golem si piazza in mezzo al ponte e il troll lo adotta come pilastro. {A} gli dà una pacca."
    ],
    "ferito": [
     "Il golem saluta il troll con la mano di pietra e al ritorno becca il naso di {A}. Che peperone."
    ],
    "male": [
     "Il golem è troppo pesante per il ponte e si siede ad aspettare un secolo. {A} torna a casa."
    ]
   }
  },
  "L'Orso Guardiano": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nel bosco i lupi fanno cerchio. L'orso si alza in piedi, sbadiglia e {A} non ne vede più uno.",
     "La notte nel bosco gela. L'orso si arrotola attorno a {A} come un piumone e russa piano."
    ],
    "scappa": [
     "L'orso trova nel bosco una grotta col materasso di foglie. È letargo: {A} non aspetta primavera."
    ],
    "ferito": [
     "L'orso scuote un albero del bosco per avere miele e l'alveare cade in testa a {A}."
    ],
    "male": [
     "L'orso prende {A} sotto la zampa come un cucciolo e marcia fino a casa: caccia finita."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbarra il ponte. L'orso lo abbraccia così a lungo che {A} si fa pure una merenda oltre il fiume.",
     "Il troll vuole il pedaggio. L'orso offre metà del suo miele e fa leccare l'altra a {A}: che festa."
    ],
    "scappa": [
     "Il troll ha venti barattoli di miele. L'orso si fa assumere come assaggiatore e saluta {A}."
    ],
    "ferito": [
     "L'orso dà il cinque al troll per fare pace, e la zampa di ritorno stende {A}."
    ],
    "male": [
     "L'orso si siede sul ponte per un pisolino e nessuno lo smuove. {A} aspetta un po', poi rincasa."
    ]
   }
  },
  "La Veggente": {
   "tag": "",
   "bosco": {
    "ok": [
     "La veggente chiude gli occhi e vede {A} fuori dal bosco, a destra. Si va a destra: era verissimo.",
     "La veggente vede uno starnuto di {A} in arrivo e ha già pronto il fazzoletto."
    ],
    "scappa": [
     "La veggente vede nel bosco il suo futuro: una casetta con le finestre tonde. Resta, e {A} non insiste."
    ],
    "ferito": [
     "La veggente avverte di una radice domani, e {A} inciampa oggi. Caviglia storta."
    ],
    "male": [
     "La veggente vede il drago di cattivo umore fino a primavera. {A} torna a casa ad aspettare."
    ]
   },
   "troll": {
    "ok": [
     "Il troll fa un indovinello. La veggente risponde prima che finisca: lui ammutolisce davanti a {A}.",
     "Il troll vuole il pedaggio. La veggente gli predice un panino in tasca: lui fruga, {A} scivola oltre."
    ],
    "scappa": [
     "La veggente sogna il troll col mantello da re. Resta a fargli da consigliera e dà a {A} un oroscopo."
    ],
    "ferito": [
     "La veggente vede una clava in arrivo, grida «Giù!» e {A} si butta nelle ortiche."
    ],
    "male": [
     "La veggente vede {A} a tavola a casa, stasera, con un piatto fumante. ¦ Mai sbagliato."
    ]
   }
  },
  "Il Cacciatore di Mostri": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco è pieno di occhi nel buio: il cacciatore recita i loro nomi scientifici e scappano tutti da {A}.",
     "Il cacciatore sale su un ramo per un ragnetto del bosco. Da lassù vede l'uscita e la indica a {A}."
    ],
    "scappa": [
     "Il cacciatore vede nel bosco un'impronta mai catalogata. La segue di corsa e scorda {A}."
    ],
    "ferito": [
     "Il cacciatore mette trappole per mostri nel bosco. La prima scatta sulla caviglia di {A}."
    ],
    "male": [
     "Il cacciatore sfoglia il suo libro: il bosco è di livello troppo alto. {A} si fida e torna a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio: il cacciatore apre il libro alla voce «solletico» e {A} sfila tra le risate.",
     "Il troll ringhia. Il cacciatore gli misura le zanne: «Nella norma». Avvilito, lui fa largo a {A}."
    ],
    "scappa": [
     "Il troll è il mostro preferito del cacciatore, che vuole studiarlo per un anno. Buona fortuna, {A}!"
    ],
    "ferito": [
     "Il cacciatore lancia la rete al troll, sbaglia e prende {A}: per tutto il giorno naso a quadretti."
    ],
    "male": [
     "Il cacciatore scopre che i troll sono specie protetta. Caccia annullata: {A} va a casa."
    ]
   }
  },
  "La Stratega del Regno": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco cambia strada. La stratega prepara il piano B prima che finisca il piano A: {A} è fuori.",
     "Nel bosco {A} è a corto di coraggio. La stratega mostra la mappa: «Hai già vinto metà»."
    ],
    "scappa": [
     "La stratega trova nel bosco un formicaio in guerra. Guida l'esercito e non torna da {A}."
    ],
    "ferito": [
     "La stratega manda {A} avanti come esca per i lupi. Piano riuscito, sedere morsicato."
    ],
    "male": [
     "La stratega calcola che le probabilità sono una su mille. {A} firma la resa e rincasa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. La stratega grida «Al fuoco!»: lui corre via e il ponte è tutto di {A}.",
     "Il troll gioca a dama sul ponte. La stratega vince in tre mosse: premio, il ponte libero per {A}."
    ],
    "scappa": [
     "Il troll vuole un consigliere di guerra contro i castori. La stratega accetta, {A} le augura vittoria."
    ],
    "ferito": [
     "La stratega usa {A} come diversivo contro il troll. Funziona, ma a furia di correre: vesciche."
    ],
    "male": [
     "La stratega dice che la ritirata è la mossa migliore. {A} la trova geniale e va a casa."
    ]
   }
  },
  "L'Unicorno Parlante": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco è nero come inchiostro. L'unicorno accende il corno e {A} trotta fino all'uscita.",
     "Nel bosco {A} si sente giù. L'unicorno giura che ha visto draghi tremare per molto meno. ¦ Funziona."
    ],
    "scappa": [
     "L'unicorno trova nel bosco un laghetto a specchio e si incanta sul suo muso. {A} non lo stacca più."
    ],
    "ferito": [
     "L'unicorno si volta di scatto a chiacchierare nel bosco e il corno punge il sedere di {A}."
    ],
    "male": [
     "L'unicorno si rifiuta di sporcarsi gli zoccoli nel bosco. {A} lo riaccompagna alla stalla di casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. L'unicorno gli fa toccare il corno portafortuna: per {A} non paga nessuno.",
     "Il troll non crede agli unicorni e corre a farsi controllare la vista: ponte libero per {A}."
    ],
    "scappa": [
     "Il troll promette cento spazzolate al giorno alla criniera. L'unicorno firma subito: addio, {A}."
    ],
    "ferito": [
     "L'unicorno fa un arcobaleno per stupire il troll e il lampo abbaglia {A}: occhi a girandola."
    ],
    "male": [
     "Il troll ride della criniera. L'unicorno, offeso a morte, gira la coda e {A} rientra con lui."
    ]
   }
  },
  "Il Cuoco del Castello": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco ha mille sentieri uguali. Il cuoco sente odore d'arrosto e porta fuori {A}.",
     "Nel bosco {A} ha una fame da lupo. Il cuoco cucina una frittata di funghi buoni e torna il coraggio."
    ],
    "scappa": [
     "Nel bosco il cuoco trova il tartufo più grosso della sua vita. Ci si siede accanto, {A} non si scoraggia."
    ],
    "ferito": [
     "Il cuoco condisce le bacche del bosco incantato. {A} assaggia e gli occhi restano strabuzzati."
    ],
    "male": [
     "Il cuoco ha lasciato la torta del re nel forno. Corsa al castello, e {A} corre con lui fino a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il cuoco gli dà una polpetta così buona che {A} passa mentre la gusta.",
     "Il troll ha le sue regole: passa solo chi sa cucinare. Il cuoco fa una crostata e {A} fa l'aiuto."
    ],
    "scappa": [
     "Il troll mangia sassi da secoli. Il cuoco resta a insegnargli il sugo, {A} riparte a pancia vuota."
    ],
    "ferito": [
     "Il cuoco offre al troll il suo peperoncino e il troll sputa fuoco. {A} perde le sopracciglia."
    ],
    "male": [
     "Il troll chiede un banchetto di dodici portate. Il cuoco accetta, ci vuole un mese: {A} rimette le pantofole."
    ]
   }
  },
  "Il Bardo Stonato": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Gli alberi del bosco chiudono la via. Il bardo canta e loro si spostano per scappare: {A} passa.",
     "Nel bosco un lupo ulula triste. Il bardo gli fa il controcanto, stonato pari: amici, e niente morsi per {A}."
    ],
    "scappa": [
     "Nel bosco un coro di rane applaude ogni stecca. Il bardo ha trovato il suo pubblico e lascia {A}."
    ],
    "ferito": [
     "Il bardo fa l'acuto per chiamare aiuto nel bosco: l'orecchio di {A} fischia da allora."
    ],
    "male": [
     "Il bardo perde la voce nel bosco. Senza canzone non va avanti, e {A} lo riporta a casa a tisane."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il bardo canta: il troll paga purché smetta e {A} incassa pure.",
     "Il troll non dorme da mesi. Il bardo canta, il troll si tappa le orecchie col cuscino: ora {A} sfila."
    ],
    "scappa": [
     "Il troll è sordo come una campana e adora il bardo. Un fan è un fan: il bardo resta senza {A}."
    ],
    "ferito": [
     "Il troll scaglia uno stivale contro il bardo stonato, ma prende l'elmo di {A}. ¦ Critica."
    ],
    "male": [
     "Il bardo canta tutte le quaranta strofe. Il troll li caccia con la scopa: {A} finisce in piazza."
    ]
   }
  },
  "Il Giullare": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Gli alberi del bosco stanno muti e chiudono la via. Il giullare li fa ridere: si piegano, {A} scavalca.",
     "Il bosco mette paura. Il giullare cammina sulle mani davanti a {A} e da lì vede una strada che gli altri no."
    ],
    "scappa": [
     "Nel bosco un folletto triste vuole ridere. Il giullare resta con lui, {A} prende la via dei monti."
    ],
    "ferito": [
     "Il giullare fa il solletico a un albero del bosco, che scuote i rami: una ghianda sul naso di {A}."
    ],
    "male": [
     "Il giullare perde i sonagli e li cerca fino al villaggio. {A} lo segue: caccia finita."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il giullare gli racconta la barzelletta del ponte: ride, {A} fa ciao e attraversa.",
     "Il troll ha il broncio da una vita. Il giullare fa il giocoliere con tre sassi e {A} sfila dietro."
    ],
    "scappa": [
     "Il troll paga il giullare in monete d'oro per restare al ponte. L'affare è fatto, {A} va avanti."
    ],
    "ferito": [
     "Il giullare fa giocoleria davanti al troll e una clava finta finisce in testa a {A}."
    ],
    "male": [
     "Il giullare scherza sul naso del troll, che non ride: {A} scappa fino al villaggio."
    ]
   }
  },
  "Il Mercante": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco mescola le strade. Il mercante compra da uno scoiattolo la mappa per tre noci: {A} esce.",
     "Nel bosco {A} ha i piedi fradici. Il mercante regala, senza conto, le sue calze di lana."
    ],
    "scappa": [
     "Il bosco ha alberi che fanno monete di rame. Il mercante apre un banco lì sotto e saluta {A}."
    ],
    "ferito": [
     "Il mercante carica a {A} il baule della merce per il bosco: la schiena si piega come un gancio."
    ],
    "male": [
     "Al mercato del villaggio c'è la fiera. Il mercante non la perde per nessun drago, e {A} lo accompagna."
    ]
   },
   "troll": {
    "ok": [
     "Il troll chiede dieci monete. Il mercante gli vende un pettine per undici e {A} ci guadagna pure.",
     "Il troll ha il ponte pieno di cianfrusaglie. Il mercante le compra tutte e sgombra la strada a {A}."
    ],
    "scappa": [
     "Il troll e il mercante aprono un negozio di ciottoli. Affari d'oro: {A} esce senza comprare niente."
    ],
    "ferito": [
     "Il mercante tira sul prezzo col troll e il troll sbatte il banco sull'alluce di {A}."
    ],
    "male": [
     "Il mercante vende per sbaglio al troll anche la borsa del viaggio. Senza soldi, {A} rincasa."
    ]
   }
  },
  "Il Fornaio": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco fa sparire i sentieri. Il fornaio lancia briciole, gli uccellini le seguono fuori: e {A} con loro.",
     "Nel bosco un lupo affamato sbarra la strada. Il fornaio gli dà un cornetto e {A} passa di lato."
    ],
    "scappa": [
     "Il fornaio trova nel bosco un forno ancora caldo e ci si ferma a cuocere. {A} fa scorta e parte."
    ],
    "ferito": [
     "Il fornaio mette a {A} una pagnotta calda sotto l'elmo per il freddo del bosco: capelli appiccicati."
    ],
    "male": [
     "Sono le quattro del mattino nel bosco: il fornaio deve impastare. Torna al paese, {A} con lui."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole qualcosa di buono. Il fornaio gli dà un panino alla marmellata e {A} se la cava.",
     "Il troll non sa che cosa vuole. Il fornaio gli ficca in bocca un bignè e {A} intanto passa."
    ],
    "scappa": [
     "Il troll piange di gioia davanti a una focaccia. Il fornaio resta a cuocerne, {A} saluta e va."
    ],
    "ferito": [
     "Il fornaio tira il sacco di lievito contro il troll ma sbaglia: ora {A} si gonfia come una pagnotta."
    ],
    "male": [
     "Il troll si mangia tutto il pane di scorta, poi la borsa. Senza provviste {A} torna a casa a cena."
    ]
   }
  },
  "Il Pastore": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il pastore segue le palline che le pecore hanno lasciato all'andata: {A} è fuori.",
     "Nel bosco {A} non riesce a dormire. Il pastore conta le pecore a bassa voce finché russa."
    ],
    "scappa": [
     "Nel bosco c'è un prato favoloso. Il pastore ci si stende col filo d'erba in bocca, {A} non lo alza più."
    ],
    "ferito": [
     "Il pastore agita il bastone contro un lupo del bosco e il gancio tira {A} per il collo."
    ],
    "male": [
     "Il pastore sente belare da lontano: le pecore sono nell'orto del sindaco. Di corsa al paese con {A}."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il pastore conta pecore ad alta voce: lui crolla dal sonno e {A} scavalca.",
     "Il troll ha freddo sotto il ponte. Il pastore gli dona una coperta di lana: ringrazia e {A} va oltre."
    ],
    "scappa": [
     "Il troll ha duecento capre maleducate. Il pastore resta a educarle, {A} saluta anche le capre."
    ],
    "ferito": [
     "Il pastore chiama il cane per spaventare il troll e il cane abbraccia le gambe di {A}: giù."
    ],
    "male": [
     "Il troll pretende una pecora per pedaggio. Il pastore non ne cede una: {A} e lui fanno dietrofront."
    ]
   }
  },
  "Il Postino a Piedi": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nebbia fitta, ma il postino conosce ogni indirizzo del bosco, anche «uscita»: {A} è fuori in un attimo.",
     "Nel bosco il postino porta a una civetta una lettera attesa da anni. Lei indica a {A} la scorciatoia."
    ],
    "scappa": [
     "Nel bosco ci sono cento folletti senza posta da secoli. Il postino resta, {A} saluta e parte."
    ],
    "ferito": [
     "Il postino cammina veloce nel bosco e {A} dietro a corsa. Due vesciche, una per piede."
    ],
    "male": [
     "Il postino ha una raccomandata urgente per il villaggio. {A} lo accompagna e resta a cena."
    ]
   },
   "troll": {
    "ok": [
     "Il troll aspetta una lettera da sua zia. Il postino ce l'ha, e {A} passa senza pedaggio.",
     "Il troll blocca il ponte. Il postino gli consegna una cartolina del mare: lui sogna, {A} saluta e attraversa."
    ],
    "scappa": [
     "Il troll vuole qualcuno che gli porti cartoline ogni giorno. Il postino accetta, {A} riprende la via."
    ],
    "ferito": [
     "Il postino fa firmare il troll e il timbro finisce sulla fronte di {A}. ¦ Posta prioritaria."
    ],
    "male": [
     "La lettera del troll è una multa. Si arrabbia col postino e con chi gli sta accanto: {A} dice addio al tesoro."
    ]
   }
  },
  "La Locandiera": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco confonde le strade. La locandiera annusa il suo pane lontano un miglio: {A} segue il naso.",
     "Nel bosco i lupi hanno fame. La locandiera serve polpette a tutti: si addormentano, e {A} passa."
    ],
    "scappa": [
     "Nel bosco c'è una capanna vuota. La locandiera appende l'insegna e resta, {A} riceve un panino."
    ],
    "ferito": [
     "La locandiera dà a {A} il mestolo da agitare contro le ombre del bosco: gran colpo in testa."
    ],
    "male": [
     "La locandiera ha lasciato lo stufato sul fuoco. Si corre a casa e {A} ci resta a cena."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. La locandiera gli serve un arrosto: a pancia piena non vede nemmeno {A}.",
     "Il troll è di pessimo umore. La locandiera gli lava la faccia: si scopre bello e fa passare {A}."
    ],
    "scappa": [
     "Il troll vuota tre pentole e applaude. Un cliente così non si lascia: lei resta, {A} parte a pancia piena."
    ],
    "ferito": [
     "La locandiera tira una pagnotta secca al troll e rimbalza sull'elmo di {A}: campana."
    ],
    "male": [
     "Il troll presenta il conto del ponte. La locandiera non paga i conti altrui: via, a casa con {A}."
    ]
   }
  },
  "L'Apprendista Mago": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco ha chiuso la strada. L'apprendista sbaglia formula e ne esce una scala: {A} scavalca il guaio.",
     "Nel bosco l'apprendista vuole una lucciola, ne fa mille: sembra giorno e {A} trova l'uscita."
    ],
    "scappa": [
     "Il bosco ha una scuola di maghi. L'apprendista si iscrive al primo anno e {A} gli lascia in regalo la merenda."
    ],
    "ferito": [
     "L'apprendista prova a spostare un albero del bosco e sposta il naso di {A}. Di poco."
    ],
    "male": [
     "L'apprendista ripete il suo unico incantesimo giusto, «Casa dolce casa». Sono al villaggio, {A} compreso."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. L'apprendista gli trasforma la moneta in rana: mentre la rincorre, {A} fila oltre.",
     "Il troll fa il bullo sul ponte. L'apprendista gli fa crescere una barba lunghissima, inciampa e {A} va oltre."
    ],
    "scappa": [
     "Il troll sa trucchi che il maestro non conosce. L'apprendista resta a imparare, {A} fa ciao e va."
    ],
    "ferito": [
     "L'apprendista lancia un fulmine sul troll, ma prende le scarpe di {A}: piedi che fumano."
    ],
    "male": [
     "L'incantesimo dell'apprendista raddoppia il troll. Due pedaggi, niente soldi: {A} si gode la cena di casa."
    ]
   }
  },
  "Il Mulo Parlante": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il mulo si pianta e aspetta che i sentieri si stufino di muoversi. Si stufano: {A} esce. ¦ Testardi.",
     "Nel bosco {A} si scoraggia. Il mulo dice «Sei in gamba, sai?» e arrossisce tutto il muso."
    ],
    "scappa": [
     "Il mulo scopre che l'eco del bosco gli dà sempre ragione. Ha trovato il suo simile e scarica {A}."
    ],
    "ferito": [
     "Il mulo si impunta nel bosco e {A} tira la corda finché cade indietro su un formicaio."
    ],
    "male": [
     "Il mulo annuncia: «Oltre quest'albero non vado». Nessuno lo smuove, e {A} torna con lui."
    ]
   },
   "troll": {
    "ok": [
     "Il troll fa un indovinello. Il mulo dà venti risposte diverse: il troll si arrende e {A} passa.",
     "Il troll vuole il pedaggio. Il mulo gli dà consigli non richiesti: lui si tura le orecchie e {A} passa."
    ],
    "scappa": [
     "Il troll cerca qualcuno con cui bisticciare la sera. Il mulo accetta con gioia e saluta {A} di coda."
    ],
    "ferito": [
     "Il mulo risponde male al troll e scalcia per dare enfasi: il calcio finisce sul sedere di {A}."
    ],
    "male": [
     "Il mulo dice al troll che ha il ponte brutto. Chiuso per offesa: {A} deve tornare indietro."
    ]
   }
  },
  "Il Boscaiolo": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il boscaiolo riconosce ogni ceppo e porta {A} fuori a memoria.",
     "Nel bosco un ramo sbarra {A}. Il boscaiolo lo pota con garbo e l'albero, grato, indica la via."
    ],
    "scappa": [
     "Un albero del bosco vuole una potatura, poi la vogliono tutti. Il boscaiolo resta, {A} si rimette in marcia."
    ],
    "ferito": [
     "Il boscaiolo taglia un tronco per aprire il passo e il tronco cade sul piede di {A}."
    ],
    "male": [
     "Gli alberi del bosco riconoscono il boscaiolo e lo cacciano. {A}, che è con lui, torna al villaggio."
    ]
   },
   "troll": {
    "ok": [
     "Il troll ha il ponte rotto e nessuno che lo aggiusti. Il boscaiolo lo ripara: {A} passa gratis.",
     "Il troll sfida a chi spacca più legna. Il boscaiolo ha già finito la catasta: {A} fila dall'altra parte."
    ],
    "scappa": [
     "Il troll vuole una casetta sotto il ponte. Il boscaiolo resta a fargliela e {A} parte col suo zaino."
    ],
    "ferito": [
     "Il boscaiolo spezza un'asse per impressionare il troll: una scheggia finisce nel dito di {A}."
    ],
    "male": [
     "Il boscaiolo taglia per sbaglio il ponte del troll. Niente ponte: {A} gira i tacchi verso casa."
    ]
   }
  },
  "La Levatrice": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco mescola i sentieri. La levatrice dice «Respira e spingi»: {A} spinge e il cespuglio si apre.",
     "Nel bosco un capriolo sta per avere il piccolo. La levatrice aiuta e la mamma, grata, fa strada a {A}."
    ],
    "scappa": [
     "Il bosco chiama: tre fate partoriscono insieme. La levatrice corre ad aiutarle e affida a {A} la borsa."
    ],
    "ferito": [
     "La levatrice fascia {A} contro il freddo del bosco, stretto stretto: ora si cammina da salame."
    ],
    "male": [
     "Arriva un piccione: al villaggio sta nascendo un bambino. La levatrice corre e {A} porta la borsa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio, ma sua moglie ha le doglie. La levatrice aiuta: gratis il ponte per {A}.",
     "Il troll piange perché il piccolo non dorme. Lei lo fascia e culla: silenzio, e {A} attraversa in punta."
    ],
    "scappa": [
     "La moglie del troll aspetta sei gemelli. La levatrice non la lascia e affida la mappa a {A}."
    ],
    "ferito": [
     "La levatrice affida a {A} il neonato del troll, che tira i capelli con una forza da gigante."
    ],
    "male": [
     "La levatrice chiede acqua calda al troll, che si offende e chiude il ponte. Per {A} è finita."
    ]
   }
  },
  "Lo Gnomo Contabile": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nel bosco i sentieri sembrano uguali. Lo gnomo ha contato i passi e riporta {A} sulla strada giusta.",
     "Tre strade nel bosco. Lo gnomo fa il bilancio dei rischi e sceglie quella senza lupi: {A} rivede il cielo."
    ],
    "scappa": [
     "Nel bosco lo gnomo si mette a contare le foglie, tutte. Arrivato a tre, {A} è già oltre la curva."
    ],
    "ferito": [
     "Lo gnomo fa misurare a {A} il bosco a passi lunghi. Il polpaccio presenta il conto."
    ],
    "male": [
     "Lo gnomo calcola che il bosco costa troppo di scarpe. La caccia è in perdita: {A} rinuncia e si va a letto."
    ]
   },
   "troll": {
    "ok": [
     "Il troll chiede dieci monete. Lo gnomo fa i conti e il troll si ritrova a dare il resto: {A} può andare.",
     "Il troll vuole il pedaggio. Lo gnomo scopre che non paga le tasse da anni: {A} passa senza una parola."
    ],
    "scappa": [
     "Il troll ha mucchi di monete disordinate. Lo gnomo non resiste, resta a contarle, {A} fa spallucce e va."
    ],
    "ferito": [
     "Lo gnomo conta le monete per il troll e ne lancia una sul naso di {A}. Naso a bernoccolo."
    ],
    "male": [
     "Il troll vuole gli interessi su vent'anni di ponte. Lo gnomo conferma il conto: {A} non li ha e torna a casa."
    ]
   }
  },
  "Il Cartografo Distratto": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il cartografo legge la mappa capovolta: stavolta è giusta, e {A} esce.",
     "Nel bosco il cartografo disegna per {A} una mappa con un cuore nel posto dove hanno riso di più."
    ],
    "scappa": [
     "Nel bosco il cartografo trova una radura mai segnata. Si mette a disegnarla e saluta {A} senza guardare."
    ],
    "ferito": [
     "Il cartografo traccia nel bosco un ponte sulla mappa che non c'è: {A} ci mette il piede e cade."
    ],
    "male": [
     "La mappa del cartografo era quella dell'orto di casa di {A}. Seguendola si arriva lì: caccia finita."
    ]
   },
   "troll": {
    "ok": [
     "Il cartografo disegna sulla mappa il ponte del troll, col suo nome. Onorato, lui fa passare {A}.",
     "Il troll non trova più il suo tesoretto. La mappa del cartografo, sbagliata, lo trova: {A} ha via libera."
    ],
    "scappa": [
     "Il troll vuole la mappa di tutto il fiume, sasso per sasso. Un lavoro di anni: {A} non aspetta."
    ],
    "ferito": [
     "Il cartografo infila il compasso nel ponte per misurarlo e la punta pizzica il ginocchio di {A}."
    ],
    "male": [
     "Il cartografo segna sulla mappa che il ponte non esiste, e ci crede: {A} torna a casa."
    ]
   }
  },
  "La Lavandaia": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. La lavandaia tende il filo del bucato dietro di sé e {A} non si perde più.",
     "Nel bosco i fuochi fatui vogliono confondere. La lavandaia li copre col lenzuolo e {A} vede la strada."
    ],
    "scappa": [
     "Nel bosco c'è un ruscello cristallino. La lavandaia apre il bucato e non si muove più, {A} punta alla tana."
    ],
    "ferito": [
     "La lavandaia stende il bucato nel bosco e {A} ci sbatte contro di corsa. Naso rosso."
    ],
    "male": [
     "La lavandaia ha lasciato i panni del sindaco a mollo. Si torna subito al villaggio, con {A} a strizzare."
    ]
   },
   "troll": {
    "ok": [
     "Il troll pretende un pedaggio. La lavandaia gli lava i calzini: profumati, lui fa passare {A}.",
     "Il troll ha una macchia sul gilet da cent'anni. La lavandaia la toglie e {A} passa con l'inchino."
    ],
    "scappa": [
     "Il troll ha una montagna di biancheria sporca. La lavandaia si rimbocca le maniche, {A} ha un drago da vedere."
    ],
    "ferito": [
     "La lavandaia sbatte un lenzuolo bagnato contro il troll e l'altro lembo frusta {A}."
    ],
    "male": [
     "La lavandaia vuole lavare anche il troll. Lui scappa col ponte intero: {A} non può passare, va a casa."
    ]
   }
  },
  "Il Fantasma del Castello": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude i sentieri. Il fantasma ci passa attraverso, guarda, e torna a dirlo a {A}.",
     "Nel bosco buio il fantasma brilla come una lampada e tiene compagnia a {A} con storie buffe."
    ],
    "scappa": [
     "Nel bosco c'è un albero cavo che scricchiola a meraviglia. Il fantasma lo adotta e saluta {A}."
    ],
    "ferito": [
     "Il fantasma fa «Buuu!» per spaventare un lupo del bosco: scatta invece {A}, che batte il naso."
    ],
    "male": [
     "Il fantasma ha l'ora delle catene al castello e non può mancare. {A} lo accompagna e resta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll chiede un pedaggio. Il fantasma gli attraversa la pancia e, coi brividi, lui molla {A}.",
     "Il troll ha paura del buio sotto il ponte. Il fantasma gli fa compagnia un minuto: grazie, {A} va."
    ],
    "scappa": [
     "Il troll rimpiange il medioevo. Il fantasma, che c'era, ha storie per anni e saluta appena {A}."
    ],
    "ferito": [
     "Il fantasma attraversa {A} per fare prima col troll: un brivido che non va più via."
    ],
    "male": [
     "Il troll non crede ai fantasmi, e lui si offende e torna al castello. Senza, anche {A} rincasa."
    ]
   }
  },
  "Il Mugnaio": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri, ma la scia di farina del mugnaio resta: {A} la segue ed è fuori.",
     "Nel bosco un lupo arriva ringhiando. Il mugnaio lo infarina: sembra una pecora, {A} è già di là."
    ],
    "scappa": [
     "Nel bosco il mugnaio trova un mulino a vento senza padrone. Si ferma a macinare, {A} lascia un biglietto e va."
    ],
    "ferito": [
     "Il mugnaio scuote il sacco per vedere il vento nel bosco: la farina finisce negli occhi di {A}."
    ],
    "male": [
     "Il mugnaio ricorda che il suo mulino gira da solo e può prendere fuoco. Si torna: {A} dà una mano."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbarra il ponte. Il mugnaio soffia una nuvola di farina e quando si dirada {A} è già oltre.",
     "Il troll vuole un pedaggio. Il mugnaio gli promette farina per tutto l'inverno: {A} scivola oltre."
    ],
    "scappa": [
     "Sotto il ponte scorre acqua buona per un mulino. Il mugnaio resta a costruirlo, {A} riparte."
    ],
    "ferito": [
     "Il mugnaio posa il sacco sul ponte per pagare il troll e lo posa sul piede di {A}."
    ],
    "male": [
     "Il troll è allergico alla farina e fa uno starnuto che spazza il ponte: {A} rotola fino al villaggio."
    ]
   }
  },
  "L'Indovina": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco gira i sentieri. L'indovina guarda nella sfera dove andranno e {A} li aspetta all'uscita.",
     "Nel bosco l'indovina legge la mano a {A}: «Stanotte piove». Ha l'ombrello pronto per tutti e due."
    ],
    "scappa": [
     "L'indovina vede nella sfera che nel bosco farà fortuna. Pianta la tenda, {A} paga la visita e va."
    ],
    "ferito": [
     "L'indovina avvisa {A} di un sasso nel bosco, a metà frase: il sasso è già arrivato. ¦ Alluce."
    ],
    "male": [
     "L'indovina vede {A} tornare a casa stasera. Per non smentirla, si torna. ¦ Le carte."
    ]
   },
   "troll": {
    "ok": [
     "Il troll fa un indovinello. L'indovina risponde prima della domanda: lui, scosso, fa largo a {A}.",
     "Il troll vuole un pedaggio. L'indovina gli predice un amore entro domani: corre a pettinarsi, {A} va."
    ],
    "scappa": [
     "Il troll vuole conoscere il futuro ogni mattina e paga bene. L'indovina lo aveva previsto, {A} no."
    ],
    "ferito": [
     "L'indovina agita la sfera per stregare il troll e gli scivola sull'alluce di {A}."
    ],
    "male": [
     "L'indovina predice al troll che cadrà dal ponte. Lui lo smonta per sicurezza: {A} resta di qua."
    ]
   }
  },
  "Il Pescatore": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco si rimescola, ma la lenza del pescatore no: {A} la segue un metro alla volta e sbuca fuori.",
     "Nel bosco un albero ride di {A}. Il pescatore gli pesca il cappello: l'albero tratta e indica la via."
    ],
    "scappa": [
     "Nel bosco c'è uno stagno con la trota leggendaria. Il pescatore si siede ad aspettarla, {A} va senza rancore."
    ],
    "ferito": [
     "Il pescatore lancia l'amo per aggrapparsi a un ramo del bosco e prende l'orecchio di {A}."
    ],
    "male": [
     "Nel bosco non c'è un solo pesce. Il pescatore si annoia, torna a casa e {A} segue l'amico."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il pescatore gli tira su un pesce dal fiume: cena pagata, {A} va di là.",
     "Il troll ha perso il suo anello nel fiume. Il pescatore lo ripesca e {A} passa con tanti ringraziamenti."
    ],
    "scappa": [
     "Il troll pesca da sempre e non ha mai preso nulla. Il pescatore resta a insegnargli, {A} augura buona fortuna."
    ],
    "ferito": [
     "Il pescatore fa roteare la lenza per spaventare il troll e il galleggiante colpisce il mento di {A}."
    ],
    "male": [
     "Il troll si prende la canna come pedaggio. Il pescatore si offende, gira i tacchi e {A} va a casa."
    ]
   }
  },
  "Il Goblin Traduttore": {
   "tag": "",
   "bosco": {
    "ok": [
     "Gli alberi del bosco borbottano in alberese. Il goblin traduce «a sinistra» e {A} trova l'uscita.",
     "Nel bosco un uccellino piange. Il goblin traduce: ha perso il nido. {A} lo rimette su, e lui guida."
    ],
    "scappa": [
     "Il bosco cerca un interprete tra gufi e volpi, stipendio in ghiande. Il goblin accetta, addio {A}."
    ],
    "ferito": [
     "Il goblin traduce male un cartello del bosco, «Fosso» diventa «Festa», e {A} ci salta dentro."
    ],
    "male": [
     "Il goblin traduce l'eco del bosco: «Torna a casa». A un'eco non si risponde male: {A} torna."
    ]
   },
   "troll": {
    "ok": [
     "Il troll parla solo trollese e vuole un pedaggio. Il goblin traduce «sconto totale» e {A} va.",
     "Il troll ringhia frasi oscure. Il goblin capisce che chiede un complimento: {A} glielo fa e attraversa."
    ],
    "scappa": [
     "Il troll è il primo che parla il dialetto del goblin. Chiacchierano fitto e {A} è di troppo."
    ],
    "ferito": [
     "Il goblin traduce «inchino» come «capocciata» e {A} saluta il troll di testa."
    ],
    "male": [
     "Il goblin, per sbaglio, dice al troll che {A} vuole il suo ponte. Guerra di urla e tutti a casa."
    ]
   }
  },
  "Il Vampiro Vegetariano": {
   "tag": "",
   "bosco": {
    "ok": [
     "È buio nel bosco, ma per il vampiro è mezzogiorno: prende per mano {A} e trova l'uscita.",
     "Nel bosco i lupi si avvicinano. Il vampiro offre rape a tutti: confusi, i lupi lasciano passare {A}."
    ],
    "scappa": [
     "Nel bosco il vampiro trova un campo di rape rosse. Si siede a banchetto, {A} si tiene la fame e va."
    ],
    "ferito": [
     "Il vampiro porta {A} volando sopra il bosco e lascia la presa un po' basso: ginocchia storte."
    ],
    "male": [
     "Sta per sorgere il sole nel bosco: il vampiro deve rientrare. {A} lo accompagna e resta a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vede il vampiro e trema. Lui chiede solo una carota: il sollievo apre il ponte a {A}.",
     "Il troll vuole il pedaggio in aglio. Il vampiro sviene dal disgusto, lui si preoccupa e {A} passa gratis."
    ],
    "scappa": [
     "Il troll coltiva rape sotto il ponte. Il vampiro ha trovato il suo paradiso e resta, {A} saluta con la mano."
    ],
    "ferito": [
     "Il vampiro fa la faccia spaventosa al troll e {A}, che era accanto, ha il singhiozzo."
    ],
    "male": [
     "Il troll ha un ponte di legno e un piolo appuntito. Il vampiro non rischia: {A} e lui tornano a casa."
    ]
   }
  },
  "L'Arciere Miope": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude la via. L'arciere tira alla cieca, centra una campana lontana e {A} la segue.",
     "Nel bosco l'arciere scambia un riccio per il suo cappello, lo accarezza e il riccio guida {A} fuori."
    ],
    "scappa": [
     "L'arciere insegue un cervo che è un carretto in discesa, salta su e parte: {A} resta a salutare."
    ],
    "ferito": [
     "L'arciere scocca contro un'ombra del bosco, era un ramo sopra la testa di {A}. ¦ Bernoccolo."
    ],
    "male": [
     "L'arciere sbaglia strada e prende quella di casa. {A} si fida fino al proprio portone."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbarra il ponte. L'arciere mira il troll e centra la corda del cancello, che si spalanca a {A}.",
     "Il troll ride della mira del miope fino a sedersi a terra, e {A} lo scavalca."
    ],
    "scappa": [
     "L'arciere scambia la moglie del troll per la propria fidanzata. Resta a spiegarsi, a lungo, senza {A}."
    ],
    "ferito": [
     "L'arciere grida «Fermo, troll!» e centra invece l'elmo di {A}, che rimbomba per un'ora."
    ],
    "male": [
     "L'arciere scambia il naso del troll per un piccione. Chiuso il ponte: {A} torna a casa."
    ]
   }
  },
  "La Contessa in Vacanza": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. La contessa chiede di parlare col direttore: esce un gufo che guida {A}.",
     "Nel bosco la contessa fa servire il tè su un fungo. {A} si calma e vede la strada che stava lì."
    ],
    "scappa": [
     "Nel bosco c'è una villa di folletti con la piscina. La contessa prenota un mese, {A} se la sbriga benone."
    ],
    "ferito": [
     "La contessa chiede a {A} di portare i suoi sette bauli nel bosco. La schiena chiede ferie."
    ],
    "male": [
     "La contessa trova il bosco senza bagno in camera. Si torna all'albergo del villaggio, {A} compreso."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. La contessa gli lascia una mancia regale: lui fa passare {A} e si inchina.",
     "Il troll sbarra il ponte. La contessa gli parla dell'ultima festa a corte, lui vuole sentire: {A} sfila via."
    ],
    "scappa": [
     "Il troll chiede alla contessa lezioni di galateo. Lei accetta, resta al ponte, {A} marcia fischiettando."
    ],
    "ferito": [
     "La contessa usa {A} come sgabello per parlare al troll faccia a faccia. Schiena a ponte."
    ],
    "male": [
     "La contessa giudica il ponte troppo rustico e gira la carrozza. {A} rinuncia e viaggia con lei a casa."
    ]
   }
  },
  "Il Corvo Chiacchierone": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il corvo sente tutti i pettegolezzi dagli alberi e {A} ha la via.",
     "Nel bosco il corvo porta a {A} un regalo luccicante: un bottone, il suo pezzo più caro."
    ],
    "scappa": [
     "Il corvo scopre un albero pieno di corvi che spettegolano. Chi lo stacca più? Non certo {A}."
    ],
    "ferito": [
     "Il corvo vede un luccichio nel bosco e ci si tuffa: era il naso di {A}. ¦ Beccata."
    ],
    "male": [
     "Il corvo racconta che al villaggio è successo di tutto. Curiosi, {A} e lui corrono a vedere."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il corvo gli racconta che il mugnaio ha baffi finti: corre a vedere, {A} va.",
     "Il troll ha perso un anello. Il corvo lo sputa fuori dal becco, lo rende e {A} ha via libera."
    ],
    "scappa": [
     "Il troll non parla con nessuno da secoli. Il corvo ha notizie per una vita e molla {A}."
    ],
    "ferito": [
     "Il corvo ripete al troll un segreto di {A}: il troll ride tanto che dà una pacca spaccaschiena."
    ],
    "male": [
     "Il corvo rivela al troll che {A} non ha un soldo. Ponte chiuso: si va a casa a farne."
    ]
   }
  },
  "Il Barbiere": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nel bosco la barba degli alberi copre i cartelli. Il barbiere la pota e {A} legge «USCITA».",
     "Nel bosco un lupo nasconde una zecca fastidiosa. Il barbiere la toglie e il lupo conduce fuori {A}."
    ],
    "scappa": [
     "Nel bosco ci sono cento alberi spettinati. Il barbiere resta a fare la piega, {A} va avanti senza prenotare."
    ],
    "ferito": [
     "Il barbiere taglia i rami bassi del bosco e, già che c'è, mezza frangia di {A}."
    ],
    "male": [
     "Il barbiere si ricorda del cliente delle sei, a cui ha lasciato mezza barba. {A} lo segue fino a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il barbiere gli fa un taglio nuovo: si piace tanto che {A} passa gratis.",
     "Il troll ha la barba fino al fiume e ci inciampa. Il barbiere la accorcia e {A} passa sul ponte libero."
    ],
    "scappa": [
     "Il troll vuole la barba ogni mattina. Il barbiere apre bottega sul ponte, {A} schiva il primo taglio."
    ],
    "ferito": [
     "Il barbiere fa le prove di forbice vicino al troll e taglia un sopracciglio a {A}."
    ],
    "male": [
     "Il barbiere rasa il troll, che si scopre senza mento. Furibondo, chiude il ponte: {A} fa dietrofront."
    ]
   }
  },
  "L'Apicoltrice": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco mescola i sentieri. L'apicoltrice manda un'ape in ricognizione e {A} la segue fino fuori.",
     "Nel bosco {A} ha un po' di magone. L'apicoltrice tira fuori pane e miele e l'umore torna."
    ],
    "scappa": [
     "L'apicoltrice trova un alveare d'oro grande come un armadio. Si mette a smielare, {A} va avanti."
    ],
    "ferito": [
     "L'apicoltrice manda le api contro un lupo del bosco, ma scelgono il naso di {A}."
    ],
    "male": [
     "La regina delle api vuole tornare a casa. L'apicoltrice obbedisce e {A}, ronzio in testa, pure."
    ]
   },
   "troll": {
    "ok": [
     "Il troll chiede un pedaggio. L'apicoltrice gli dà un vasetto di miele: con le dita dentro, ignora {A}.",
     "Il troll mostra la clava. Arriva lo sciame, che fa «bzz»: il troll si tuffa nel fiume e {A} attraversa."
    ],
    "scappa": [
     "Il troll vuole fare il miele sotto il ponte. L'apicoltrice resta a insegnargli, {A} va senza puntura."
    ],
    "ferito": [
     "Il troll si ripara dalle api dietro {A}, e le api non se ne accorgono: punture a volontà."
    ],
    "male": [
     "Il troll vuole come pedaggio tutte le arnie. L'apicoltrice gira i tacchi e {A} con lei."
    ]
   }
  },
  "Il Menestrello Innamorato": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco chiude la via. Il menestrello canta d'amore a una quercia: lei sospira, si scansa e {A} fila oltre.",
     "Nel bosco {A} non ha più coraggio. Il menestrello improvvisa una canzone e l'uscita appare."
    ],
    "scappa": [
     "Nel bosco il menestrello si innamora di una ninfa. Le dedica il resto della vita, {A} parte senza voltarsi."
    ],
    "ferito": [
     "Il menestrello canta agli uccelli del bosco e loro gli rispondono sulla testa di {A}. ¦ Cacca in coro."
    ],
    "male": [
     "Il menestrello ha composto la canzone per la sua bella e va a cantarla subito. {A} fa da pubblico a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il menestrello gli scrive una lettera d'amore per una trollina: {A} trotta di là.",
     "Il troll minaccia dal ponte. Il menestrello canta il suo tormento: lui scoppia a piangere e {A} fila oltre."
    ],
    "scappa": [
     "Sul ponte passa la nipote del troll. Il menestrello le corre dietro cantando e {A} resta senza colonna sonora."
    ],
    "ferito": [
     "Il menestrello suona il liuto troppo vicino a {A} per incantare il troll: un orecchio fischia."
    ],
    "male": [
     "Il troll chiede al menestrello di smettere, e il menestrello si offende. {A} lo riporta a casa a consolarlo."
    ]
   }
  },
  "La Gemella del Cavaliere": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. La gemella e {A} si dividono i bivi e il fischio di famiglia trova l'uscita.",
     "Nel bosco {A} si perde. La gemella sa già dove, perché da piccoli si perdevano sempre lì: esce."
    ],
    "scappa": [
     "Nel bosco arriva mamma con una merenda sola. La gemella le corre dietro e {A} non la vede più."
    ],
    "ferito": [
     "La gemella litiga con {A} nel bosco su chi va avanti: finiscono in un rovo tutt'e due."
    ],
    "male": [
     "La gemella vuole tornare indietro e {A} no. Litigando, passo dopo passo, si arriva fino a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole una moneta da chi passa. Passa la gemella, poi {A}: lui crede di aver già incassato.",
     "Il troll sbarra il ponte. La gemella e {A} fanno lo specchio: gli gira la testa e cade seduto."
    ],
    "scappa": [
     "Il troll ha un gemello: feste in quattro ogni sera. La gemella resta e manda un bacio a {A}."
    ],
    "ferito": [
     "La gemella tira il troll per un orecchio e per sbaglio prende quello di {A}. ¦ Uguali."
    ],
    "male": [
     "La gemella promette di pagare il pedaggio con la merenda di {A}. Senza merenda, si torna."
    ]
   }
  },
  "Il Maestro di Ballo": {
   "tag": "",
   "bosco": {
    "ok": [
     "I sentieri del bosco si muovono. Il maestro batte il tempo e loro si mettono in fila: {A} esce a passo.",
     "Nel bosco un lupo ringhia. Il maestro gli insegna il valzer e, mentre quello volteggia, {A} se la svigna."
    ],
    "scappa": [
     "Nel bosco gli alberi vogliono un corso di danza. Il maestro accetta e resta, {A} raccoglie lo zaino e va."
    ],
    "ferito": [
     "Il maestro insegna a {A} un passo di danza nel bosco: una radice non ha contato il tempo. Caviglia."
    ],
    "male": [
     "Il maestro ha lezione col sindaco alle cinque. Torna in paese puntuale e {A} è la sua coppia."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbarra il ponte. Il maestro lo invita a ballare e, giro dopo giro, {A} si trova oltre.",
     "Il troll sfida a ballare. Il maestro gli fa un inchino perfetto: lui non sa rispondere e {A} supera il ponte."
    ],
    "scappa": [
     "Il troll ha un matrimonio tra un mese e non sa ballare. Il maestro resta al ponte, {A} pensa al tesoro e va."
    ],
    "ferito": [
     "Il troll impara il casqué e lo fa con {A}: schiena a mezzaluna."
    ],
    "male": [
     "Il troll pesta i piedi al maestro, che dichiara la carriera finita. {A} lo riaccompagna al villaggio."
    ]
   }
  },
  "Il Sarto": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il sarto li imbastisce con ago e filo al loro posto: {A} passa.",
     "Nel bosco i rovi strappano la manica di {A}. Il sarto la rammenda con un cuore rosso, gratis."
    ],
    "scappa": [
     "Il sarto vede nel bosco un albero spoglio che ha freddo, gli cuce un cappotto e scorda {A}."
    ],
    "ferito": [
     "Il sarto cuce un bottone a {A} senza farlo togliere: l'ago punge dritto sulla pancia."
    ],
    "male": [
     "Il sarto ricorda che il sindaco si sposa domani senza abito. Si corre al villaggio, {A} porta gli spilli."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il sarto gli prende le misure e promette un gilet: il ponte si apre a {A}.",
     "Il troll ha i pantaloni col buco dietro e non si muove. Il sarto rattoppa: grato, libera il ponte a {A}."
    ],
    "scappa": [
     "Il troll ha mille vestiti bucati. Per il sarto è un paradiso: resta a rattoppare e {A} va da sé."
    ],
    "ferito": [
     "Il sarto prende le misure al troll e con il metro lega anche le caviglie di {A}: tonfo."
    ],
    "male": [
     "Il troll vuole come pedaggio i vestiti di {A}. Il sarto dice no, è un capolavoro: si torna a casa."
    ]
   }
  },
  "Il Guardiano delle Oche": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco mescola le strade. Le oche del guardiano tornano sempre a casa: {A} le segue fuori.",
     "Nel bosco un lupo punta {A}. Venti oche gli soffiano contro e il lupo si ricorda di avere un impegno."
    ],
    "scappa": [
     "Nel bosco un'oca cova su un nido d'oro. Il guardiano resta ad aspettare i piccoli, {A} riprende il sentiero."
    ],
    "ferito": [
     "Le oche del guardiano scambiano le caviglie di {A} per radici buone nel bosco: pizzicate a volontà."
    ],
    "male": [
     "L'oca preferita si perde nel bosco. Il guardiano non va avanti senza: {A} torna a casa con lo stormo."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Vede arrivare le oche, ricorda l'ultima volta e si tuffa: {A} supera il ponte.",
     "Il troll soffre di solitudine. Il guardiano gli lascia un'ochetta da coccolare e {A} non paga nulla."
    ],
    "scappa": [
     "Il troll adora le oche e gli affida le sue. Il guardiano accetta il posto, {A} fa un inchino e riparte."
    ],
    "ferito": [
     "Le oche attaccano il troll, lui scappa e le oche cambiano idea: beccano il sedere di {A}."
    ],
    "male": [
     "Il troll chiede un'oca in pedaggio. Il guardiano si offende, gira la schiera e {A} torna a casa."
    ]
   }
  },
  "L'Attore di Strada": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco chiude il passo. L'attore fa l'albero così bene che gli altri si spostano: {A} passa.",
     "Nel bosco {A} trema. L'attore recita una scena da ridere con due ombre, finché il buio non fa più paura."
    ],
    "scappa": [
     "I folletti del bosco cercano il protagonista di uno spettacolo. L'attore molla {A} senza un inchino."
    ],
    "ferito": [
     "L'attore mima un lupo per spaventare i veri lupi del bosco e {A} scappa contro un tronco."
    ],
    "male": [
     "L'attore recita nel bosco «L'addio del cavaliere» in tre atti. Si fa notte: {A} torna a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll pretende un pedaggio. L'attore fa il suo capo, severissimo: il troll chiede scusa a {A}.",
     "Il troll vuole una storia triste. L'attore ne recita una con un calzino: singhiozza e fa largo a {A}."
    ],
    "scappa": [
     "Il troll offre all'attore la parte da protagonista nel teatro del ponte. Accetta e si inchina a {A}."
    ],
    "ferito": [
     "L'attore finge di cadere dal ponte per impietosire il troll, cade davvero e trascina giù {A}."
    ],
    "male": [
     "L'attore recita il drago e il troll, che ha il terrore dei draghi, alza il ponte: {A} resta di qua."
    ]
   }
  },
  "La Bambina con la Fionda": {
   "tag": "",
   "bosco": {
    "ok": [
     "Un ramo del bosco sbarra la via a {A}. La bambina gli tira una ghianda e il ramo, offeso, si alza.",
     "La bambina centra la campana del villaggio da dentro il bosco: {A} segue il rintocco ed esce."
    ],
    "scappa": [
     "Nel bosco la bambina trova un albero di bersagli perfetti. Resta a centrarli, {A} allunga il passo."
    ],
    "ferito": [
     "La bambina colpisce un alveare nel bosco per provare la fionda. Le api preferiscono {A}."
    ],
    "male": [
     "La mamma della bambina la chiama dal villaggio: è ora di cena. {A} la riaccompagna e resta a tavola."
    ]
   },
   "troll": {
    "ok": [
     "La bambina fa volare il cappello del troll con un tiro. Mentre lui lo insegue, {A} passa il ponte.",
     "Il troll sfida a centrare un secchio. La bambina lo fa a occhi chiusi: {A} non sborsa un soldo."
    ],
    "scappa": [
     "Il troll vuole imparare la fionda. La bambina apre lezioni sul ponte, {A} avanza a grandi passi."
    ],
    "ferito": [
     "Il sasso della bambina rimbalza sul troll e torna sul naso di {A}. ¦ Che mira."
    ],
    "male": [
     "La bambina rompe la finestrella del troll e scappa. {A} corre con lei fino a casa."
    ]
   }
  },
  "Il Carrettiere": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il carrettiere molla le redini e il suo asino fiuta la strada: {A} esce.",
     "Nel bosco diluvia. Il carrettiere tira il telone sul carro e {A} dorme al riparo tra le mele."
    ],
    "scappa": [
     "Il carro sprofonda in una buca del bosco. Il carrettiere resta a scavarlo, {A} prosegue a piedi."
    ],
    "ferito": [
     "Il carrettiere guida nel bosco sui sassi: {A} rimbalza tutto il tempo. Sedere nero."
    ],
    "male": [
     "Il carrettiere ha un carico di uova che scade oggi. Gira il carro e {A} fa da sorvegliante fino a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il carrettiere gli dà un sacco di patate: lo abbraccia e fa largo a {A}.",
     "Il ponte del troll ha un'asse rotta. Il carrettiere ci mette una ruota di ricambio: passaggio gratis per {A}."
    ],
    "scappa": [
     "Il troll non ha mai fatto un giro in carro. Il carrettiere lo scarrozza tutto il giorno, {A} passa."
    ],
    "ferito": [
     "Il carrettiere schiocca la frusta per impressionare il troll e la punta pizzica la mano di {A}."
    ],
    "male": [
     "Il troll prende la ruota del carro come pedaggio. Il carrettiere spinge il resto a casa, con {A}."
    ]
   }
  },
  "Il Folletto": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco fa i dispetti coi sentieri. Il folletto, del mestiere, riconosce lo scherzo e {A} esce.",
     "Nel bosco {A} si scoraggia. Il folletto regala un quadrifoglio che teneva nascosto da tre secoli."
    ],
    "scappa": [
     "Il folletto trova nel bosco il congresso dei dispettosi. Lo eleggono capo, e per {A} è un arrivederci."
    ],
    "ferito": [
     "Il folletto tende uno spago nel bosco per far inciampare i lupi, e {A} finisce naso a terra."
    ],
    "male": [
     "Il folletto nasconde la mappa per gioco e poi non ricorda dove. {A} segue la strada di casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll conta il pedaggio. Il folletto gli fa sparire le monete: lui ricomincia, {A} scivola oltre.",
     "Il troll si annoia. Il folletto propone nascondino: il troll conta fino a cento e {A} attraversa."
    ],
    "scappa": [
     "Il troll scopre il gioco delle tre noci. Il folletto resta a spennarlo e spedisce un bacio a {A}."
    ],
    "ferito": [
     "Il folletto mette una puntina sulla sedia del troll, ma sulla sedia si siede {A}."
    ],
    "male": [
     "Il folletto scambia la borsa di {A} con un sacco di ghiande. Il troll non ne vuole: si va a casa."
    ]
   }
  },
  "La Maestra del Villaggio": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco mischia i sentieri. La maestra fa l'appello: quello giusto alza la mano davanti a {A}.",
     "Nel bosco {A} si sente giù. La maestra disegna su un tronco un 10 e lode, con nome e cognome."
    ],
    "scappa": [
     "La maestra trova nel bosco scoiattoli senza istruzione. Apre la scuola sull'albero e promuove {A}."
    ],
    "ferito": [
     "La maestra dà un colpo di bacchetta a un ramo maleducato del bosco e becca le dita di {A}."
    ],
    "male": [
     "La maestra ricorda i compiti da correggere. Sono centoventi: {A} regge la borsa fino a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll urla. La maestra dice «Alzare la mano!», lui ubbidisce e {A} sfila senza fiatare.",
     "Il troll vuole un pedaggio. La maestra gli insegna a scrivere il suo nome: lui lo mostra fiero a {A}."
    ],
    "scappa": [
     "Il troll si iscrive a scuola e vuole il primo banco. La maestra resta, {A} scappa prima di un'interrogazione."
    ],
    "ferito": [
     "La maestra graffia la lavagna per zittire il troll. A {A} fischiano le orecchie fino a sera."
    ],
    "male": [
     "La maestra bacchetta il troll e lui pretende le scuse. Lei mai: si torna a casa con {A}."
    ]
   }
  },
  "Il Pasticciere": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco nasconde l'uscita. Il pasticciere segna ogni bivio con un ciuffo di panna: {A} la trova.",
     "Nel bosco un lupo digrigna i denti. Il pasticciere gli offre un bignè e {A} sfila piano."
    ],
    "scappa": [
     "Il pasticciere trova nel bosco more enormi. Si mette a fare crostate lì, e {A} riparte a stomaco pieno."
    ],
    "ferito": [
     "Il pasticciere lancia una torta contro un fuoco fatuo, ma la tortiera centra il naso di {A}."
    ],
    "male": [
     "Il pasticciere ricorda la torta nuziale di stasera. {A} regge gli strati fino al villaggio."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il pasticciere scrive «Grazie» su una torta: il troll piange e apre a {A}.",
     "Il troll compie gli anni da solo. Il pasticciere accende una candelina, e {A} canta attraversando."
    ],
    "scappa": [
     "Il troll vuole un dolce al giorno e paga in oro. Il pasticciere resta e regala a {A} l'ultimo bignè."
    ],
    "ferito": [
     "Il pasticciere spruzza la panna sul troll per distrarlo, ma {A} ci scivola sopra di schiena."
    ],
    "male": [
     "Il troll si mangia il pasticcio di scorta, lo zaino e la voglia. {A} gira i tacchi verso casa."
    ]
   }
  },
  "Il Campanaro": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Nel bosco nebbioso il campanaro suona la sua campanella. Dal paese rispondono: {A} trova la via.",
     "Nel bosco {A} non ha più forze. Il campanaro suona mezzogiorno e la fame rimette le gambe."
    ],
    "scappa": [
     "Il campanaro sente nel bosco una campana stonata. Corre ad accordarla con un dlin d'addio a {A}."
    ],
    "ferito": [
     "Il campanaro suona per i lupi a un palmo da {A}, che adesso risponde «eh?» a tutto."
    ],
    "male": [
     "Sono le sei: se il campanaro non suona, il villaggio non mangia. {A} torna con lui."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il campanaro suona l'ora di cena: lui corre a tavola e {A} passa.",
     "Il troll sogna di suonare qualcosa. Il campanaro gli presta la corda: dindon felice, e {A} è già oltre."
    ],
    "scappa": [
     "Il troll appende un campanone sotto il ponte. Il campanaro resta e {A} sente i rintocchi da lontano."
    ],
    "ferito": [
     "Il campanaro fa un rintocco da svegliare il troll, ma il batacchio scappa e cade sul piede di {A}."
    ],
    "male": [
     "Il troll ha mal di testa e vieta rumori. Senza rintocchi il campanaro non va: {A} rientra."
    ]
   }
  },
  "La Nonna del Villaggio": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco mescola le strade. La nonna srotola il gomitolo dietro di sé: {A} non si perde più.",
     "Nel bosco {A} ha le orecchie gelate. La nonna sferruzza un berretto camminando."
    ],
    "scappa": [
     "La nonna trova nel bosco un lupo magrolino. Deve farlo ingrassare: resta, {A} parte con un panino."
    ],
    "ferito": [
     "La nonna pizzica la guancia di {A} nel bosco per fare coraggio. La guancia è ancora rossa."
    ],
    "male": [
     "La nonna dice che a quest'ora nel bosco non si va. {A} non discute con la nonna: a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. La nonna gli pizzica la guancia: lui arrossisce e sposta la clava per {A}.",
     "Il troll ha i piedi nudi. La nonna gli infila calzini a righe, e lui, beato, fa strada a {A}."
    ],
    "scappa": [
     "Il troll non ha mai avuto una nonna. La adotta lì sul ponte e {A} saluta tutti e due."
    ],
    "ferito": [
     "La nonna agita il mattarello contro il troll e al ritorno il manico becca il gomito di {A}."
    ],
    "male": [
     "La nonna offre il secondo piatto, poi il terzo. A {A} non entra più l'armatura: caccia finita."
    ]
   }
  },
  "Il Marinaio d'Acqua Dolce": {
   "tag": "",
   "bosco": {
    "ok": [
     "I sentieri girano in tondo. Il marinaio legge la rotta nelle pozzanghere e porta fuori {A}.",
     "Nel bosco {A} si sente giù. Il marinaio fa un nodo a forma di cuore e lo regala."
    ],
    "scappa": [
     "Il marinaio vede nel bosco una pozzanghera enorme e vara una barchetta. Non si volta più verso {A}."
    ],
    "ferito": [
     "Il marinaio lega {A} con un nodo per non perdersi nel bosco, troppo stretto: polsi segnati."
    ],
    "male": [
     "Al marinaio viene il mal di mare tra le foglie che ondeggiano. {A} lo riporta a casa a braccetto."
    ]
   },
   "troll": {
    "ok": [
     "Il troll ha le scarpe slacciate. Il marinaio gli insegna il fiocco: lui ci riprova, {A} sfila.",
     "Il troll vuole sentire il mare. Il marinaio inventa balene giganti: occhi a palla, e {A} sfila."
    ],
    "scappa": [
     "Il troll ha una vasca e voglia di navigare. Il marinaio fa il capitano e a {A} lascia la bussola."
    ],
    "ferito": [
     "Il marinaio lancia la cima al troll e il nodo prende {A}: capitombolo e gomito sbucciato."
    ],
    "male": [
     "Il marinaio vede l'acqua del fiume, vera, e si spaventa. Rientro immediato: {A} con lui."
    ]
   }
  },
  "Il Fachiro": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco è pieno di spine. Il fachiro ci si siede sopra, ringrazia e apre la strada a {A}.",
     "Nel bosco {A} è in ansia. Il fachiro incrocia le gambe a mezz'aria e insegna a respirare."
    ],
    "scappa": [
     "Il fachiro trova nel bosco un campo di ortiche perfette, si sdraia beato e saluta {A} con la mano."
    ],
    "ferito": [
     "Il fachiro invita {A} a camminare sui sassi appuntiti del bosco. «Non si sente». Si sente."
    ],
    "male": [
     "Il fachiro comincia sei mesi di meditazione e vuole compagnia: {A} si siede lì e addio drago."
    ]
   },
   "troll": {
    "ok": [
     "Il troll minaccia con la clava. Il fachiro la usa come cuscino: sbalordito, fa passare {A}.",
     "Il troll vuole una prova. Il fachiro mangia un peperoncino senza una smorfia: lui si inchina a {A}."
    ],
    "scappa": [
     "Il troll vuole stare su una gamba come il fachiro. La lezione non finisce più e {A} non la aspetta."
    ],
    "ferito": [
     "Il fachiro presta a {A} il suo letto di chiodi per aspettare il troll. Lividi a pois."
    ],
    "male": [
     "Il troll toglie le assi: il ponte è una corda. Il fachiro ci riesce, {A} no e torna a casa."
    ]
   }
  },
  "Lo Scoiattolo Saputello": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Lo scoiattolo precisa «Il nord è di là» e {A} è fuori.",
     "Nel bosco {A} ha fame. Lo scoiattolo dona una nocciola e spiega per un'ora com'è fatta."
    ],
    "scappa": [
     "Lo scoiattolo incontra un gufo che ne sa meno di lui. Resta a correggerlo e {A} non ha tutta la notte."
    ],
    "ferito": [
     "Lo scoiattolo dimostra che un ramo del bosco regge. Con {A} sopra: non regge. Sedere dolente."
    ],
    "male": [
     "Lo scoiattolo spiega che il bosco è statisticamente impossibile. {A} si arrende e torna a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbaglia a recitare il suo indovinello. Lo scoiattolo lo corregge e il troll, umiliato, apre a {A}.",
     "Il troll vuole il pedaggio. Lo scoiattolo gli prova con tre noci che non gli spetta, e {A} passa."
    ],
    "scappa": [
     "Il troll vuole lezioni di tutto. Lo scoiattolo ha l'allievo dei sogni e molla {A}."
    ],
    "ferito": [
     "Lo scoiattolo critica la grammatica del troll, lui lancia una ghianda e {A} la prende in testa."
    ],
    "male": [
     "Lo scoiattolo insulta il ponte del troll, per precisione. Ponte chiuso: {A} torna a casa."
    ]
   }
  },
  "La Gigantessa Timida": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude ogni via. La gigantessa, per non farsi vedere, scosta le chiome: {A} esce.",
     "Nel bosco {A} ha paura del buio. La gigantessa arrossisce e le sue guance fanno luce."
    ],
    "scappa": [
     "La gigantessa sente un complimento da un taglialegna e fugge oltre i monti. {A} fa da sé."
    ],
    "ferito": [
     "La gigantessa vede uno scoiattolo nel bosco e si nasconde dietro {A}, che finisce a frittella."
    ],
    "male": [
     "La gigantessa vede tanta gente nel bosco: tre folletti. Corre a casa e {A} la accompagna."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. La gigantessa fa «ehm» per la timidezza: lui vola nel fiume e {A} passa.",
     "Il troll si sente piccolo davanti alla gigantessa. Per fare il gentile apre il ponte a {A}."
    ],
    "scappa": [
     "Il troll le fa un sorriso timidissimo. La gigantessa si siede con lui, e a {A} basta un cenno d'addio."
    ],
    "ferito": [
     "La gigantessa per la vergogna si copre la faccia e urta {A} con il gomito: un bernoccolo."
    ],
    "male": [
     "Il troll le chiede come si chiama. La gigantessa scappa fino al villaggio con {A} in tasca."
    ]
   }
  },
  "Il Mago in Pensione": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il mago è in pensione, ma il bosco lo irrita: un borbottio e il sentiero torna davanti a {A}.",
     "Nel bosco {A} ha le gambe molli. Il mago tira fuori dalle ciabatte una caramella al limone."
    ],
    "scappa": [
     "Il mago trova nel bosco un tronco comodo e il sole giusto. La pensione chiama: a {A} fa ciao dal tronco."
    ],
    "ferito": [
     "Il mago prova un incantesimo arrugginito nel bosco: a {A} viene un singhiozzo da rana."
    ],
    "male": [
     "Il mago fa magie solo di lunedì e oggi è festa: {A} lo segue a casa e appende la spada."
    ]
   },
   "troll": {
    "ok": [
     "Il troll blocca il ponte. Il mago elenca i suoi acciacchi: per non sentire, lui si tuffa e {A} avanza.",
     "Il troll ha mal di schiena, come il mago. Si scambiano consigli sul ponte e {A} sguscia in mezzo."
    ],
    "scappa": [
     "Il troll gioca a bocce tutto il giorno. Il mago ha trovato la pensione perfetta: {A} fa senza magie."
    ],
    "ferito": [
     "Il mago spara una scintilla al troll, rimbalza sul ponte e a {A} formicola il sedere."
    ],
    "male": [
     "Il mago si addormenta sul ponte a metà formula. {A} porta il mago in spalla e rincasa."
    ]
   }
  },
  "L'Oste Chiacchierone": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Nel bosco i lupi seguono {A}. L'oste racconta la sua vita ad alta voce e i lupi cambiano strada.",
     "L'oste nel bosco conosce tutti i gufi per nome: ognuno indica a {A} un pezzo di strada."
    ],
    "scappa": [
     "L'oste trova nel bosco un sasso che ascolta benissimo. Si siede a raccontargli tutto, {A} scappa."
    ],
    "ferito": [
     "L'oste gesticola nel bosco raccontando e il suo dito finisce nell'occhio di {A}."
    ],
    "male": [
     "La locanda è aperta e senza oste: {A} va a dare una mano ai tavoli e non esce più."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. L'oste attacca una storia: dopo un'ora lui supplica {A} di andare. ¦ Via!",
     "Il troll ha un segreto. L'oste lo indovina e promette di stare zitto: per {A} il ponte è gratis. ¦ Forse."
    ],
    "scappa": [
     "Il troll è solo e adora i pettegolezzi. L'oste non va più via, e {A} si gode finalmente il silenzio."
    ],
    "ferito": [
     "L'oste presenta il conto al troll, lui lancia il piatto e il bordo centra il mento di {A}."
    ],
    "male": [
     "L'oste racconta al troll tutte le paure di {A}, anche quella delle oche. Troppa vergogna: si va a casa."
    ]
   }
  },
  "Il Burattinaio": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude la via. Il burattinaio aggancia fili ai rami e li apre come un sipario davanti a {A}.",
     "Nel bosco {A} ha paura. Il burattinaio fa un teatrino con due calzini e la paura se ne va."
    ],
    "scappa": [
     "Il burattinaio trova nel bosco folletti senza spettacoli. Monta il teatro lì, {A} batte le mani e va oltre."
    ],
    "ferito": [
     "Il burattinaio fa ballare un fantoccio per i lupi, i fili prendono {A} e il mento tocca terra."
    ],
    "male": [
     "Nel bosco si rompe il burattino preferito. Si torna in bottega: {A} regge la colla e lì resta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il burattinaio muove un troll di legno che urla «Fai passare!» e {A} attraversa.",
     "Il troll non ha mai visto burattini. Il pupazzo lo incanta, occhi fissi, e {A} gli sfila davanti."
    ],
    "scappa": [
     "Il troll vuole uno spettacolo ogni sera e offre il ponte come palco. Il burattinaio resta, inchino a {A}."
    ],
    "ferito": [
     "Il burattino col bastone picchietta il troll, lui ride e risponde con una manata a {A}."
    ],
    "male": [
     "Il troll strappa il burattino di mano. Il burattinaio dà l'addio alle scene: a casa, con {A}."
    ]
   }
  },
  "La Contadina": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco confonde le strade. La contadina pianta un seme, cresce un girasole che indica l'uscita a {A}.",
     "Nel bosco {A} ha fame. La contadina toglie dal grembiule la carota più bella, già lavata."
    ],
    "scappa": [
     "La contadina trova nel bosco una terra nera e grassa. Semina zucche e non segue più {A}."
    ],
    "ferito": [
     "La contadina fa legare i rovi del bosco a {A} come i pomodori. Mani tutte graffiate."
    ],
    "male": [
     "La contadina si ricorda che grandina e l'orto è scoperto. Corre, e {A} porta i teli fino a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. La contadina gli dà una zucca enorme: ha le mani piene, {A} sfila sotto.",
     "Il troll ha il ponte pieno di erbacce. La contadina le strappa e il troll, fiero, lo inaugura con {A}."
    ],
    "scappa": [
     "Il troll ha un orticello tutto secco. La contadina resta a salvarlo e dà a {A} un cavolo per il viaggio."
    ],
    "ferito": [
     "La contadina chiama il suo gallo per spaventare il troll. Il gallo sceglie le caviglie di {A}."
    ],
    "male": [
     "Il troll pretende il raccolto di un anno. La contadina si offende: a casa, e {A} pure."
    ]
   }
  },
  "L'Ambasciatore": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco non lascia uscire. L'ambasciatore firma un trattato con la quercia capo: via libera a {A}.",
     "Nel bosco {A} si scoraggia. L'ambasciatore consegna un «Attestato di Gran Coraggio»."
    ],
    "scappa": [
     "Gufi e lupi sono in guerra nel bosco. L'ambasciatore resta a mediare, {A} schiva l'ultima ghianda."
    ],
    "ferito": [
     "L'ambasciatore fa l'inchino al re dei rovi, e la sua feluca graffia il naso di {A}."
    ],
    "male": [
     "L'ambasciatore conclude che col bosco non c'è accordo. {A} firma la ritirata e va a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll pretende un pedaggio. L'ambasciatore dimezza la cifra finché resta zero: {A} non paga nulla.",
     "Il troll si sente solo. L'ambasciatore lo invita a corte e lui, gongolante, fa largo a {A}."
    ],
    "scappa": [
     "Il troll lo nomina ministro del ponte. L'ambasciatore appunta una medaglia a {A} e resta."
    ],
    "ferito": [
     "L'ambasciatore porge un vaso in dono al troll, lui lo rifiuta e finisce sull'alluce di {A}."
    ],
    "male": [
     "L'ambasciatore offende il troll per un protocollo sbagliato. Ritirata diplomatica: {A} a casa."
    ]
   }
  },
  "Il Guardaboschi": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il guardaboschi ordina agli alberi di rimetterli a posto: {A} esce.",
     "Nel bosco un lupo ringhia a {A}. Il guardaboschi mostra il cartello «Cani al guinzaglio»: quello si scusa."
    ],
    "scappa": [
     "Il guardaboschi trova una cartaccia nel bosco. Indaga sul colpevole e non pensa più a {A}."
    ],
    "ferito": [
     "Il guardaboschi avvisa «Attento al ramo» un attimo dopo che {A} ci ha sbattuto il naso."
    ],
    "male": [
     "Il guardaboschi chiude il bosco per la riproduzione dei rospi. {A} rispetta la legge: a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il guardaboschi gli chiede la licenza: non ce l'ha, e {A} passa gratis.",
     "Il troll ha il raffreddore. Il guardaboschi prepara un infuso di pino: lui starnuta grazie e fa largo a {A}."
    ],
    "scappa": [
     "Il ponte del troll è pericolante. Il guardaboschi resta a fare le carte, e {A} firma come testimone."
    ],
    "ferito": [
     "Il guardaboschi fa la multa al troll e sbatte il blocchetto sul mignolo di {A}."
    ],
    "male": [
     "Il troll è inserito nella lista degli animali da non disturbare. Niente ponte: {A} va a casa."
    ]
   }
  },
  "Lo Scheletro Allegro": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco è tutto buio. Lo scheletro suona le costole come uno xilofono e l'eco guida {A}.",
     "Nel bosco {A} è di cattivo umore. Lo scheletro si stacca la testa e ci gioca a palla."
    ],
    "scappa": [
     "Un cane del bosco prende il femore dello scheletro. Lui gli corre dietro e saluta {A}."
    ],
    "ferito": [
     "Lo scheletro fa «Buh!» per gioco dietro un albero del bosco e {A} si morde la lingua."
    ],
    "male": [
     "Lo scheletro perde un piede tra le foglie. {A} raccoglie il resto e torna a casa a cercarlo."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vede lo scheletro che balla e si infila sotto il letto. {A} attraversa ridendo.",
     "Il troll vuole un pedaggio. Lo scheletro paga con un dito di ricambio: onorato, lui si sposta per {A}."
    ],
    "scappa": [
     "Il troll ha voglia di musica e lo scheletro di un pubblico. Inizia il concerto: {A} se ne va ballando."
    ],
    "ferito": [
     "Lo scheletro lancia la testa contro il troll per scherzo, ma la testa morde il naso di {A}."
    ],
    "male": [
     "Il troll vuole lo scheletro come attaccapanni. {A} lo smonta, lo infila nel sacco e scappa a casa."
    ]
   }
  },
  "Il Topolino": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude i sentieri. Il topolino passa sotto le radici e trova l'uscita per {A}.",
     "Nel bosco {A} resta senza cena. Il topolino torna con una nocciola sola e ne offre metà: si riparte."
    ],
    "scappa": [
     "Nel bosco il topolino conosce una topina con una casa nel fungo. Resta con lei, {A} cammina verso il drago."
    ],
    "ferito": [
     "Il topolino ha paura di un gufo del bosco e si infila nel calzone di {A}: salto e testata."
    ],
    "male": [
     "Il topolino sente odore di formaggio di casa e corre via. {A} lo rincorre fino al villaggio."
    ]
   },
   "troll": {
    "ok": [
     "Il troll sbarra il ponte, ma il topolino gli sale sul naso: fa un saltello di terrore e {A} saluta di là.",
     "Il troll vuole un pedaggio. Il topolino gli ritrova un bottone perso: lui si emoziona, {A} passa."
    ],
    "scappa": [
     "Il troll vuole un amico piccolo per non sentirsi grosso. Il topolino resta, {A} scrive «torno» e va."
    ],
    "ferito": [
     "Il troll salta sul ponte per il topolino e il ponte fa da trampolino: {A} atterra di schiena."
    ],
    "male": [
     "Il troll ha un gatto. Il topolino schizza verso casa e {A} non lo lascia solo: caccia finita."
    ]
   }
  },
  "Il Principe Ranocchio": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco confonde i sentieri. Il ranocchio salta verso il rumore del fiume e {A} è fuori.",
     "Nel bosco {A} non ha cena. Il principe ranocchio offre il suo ultimo moscerino. ¦ Gesto reale."
    ],
    "scappa": [
     "Nel bosco c'è una principessa che bacia i rospi a caso. Il ranocchio corre in fila, {A} gli fa gli auguri."
    ],
    "ferito": [
     "Il ranocchio salta in testa a {A} nel bosco per vedere lontano: collo piegato."
    ],
    "male": [
     "Il ranocchio vuole il suo stagno dietro casa. Non va avanti senza fango: {A} riporta il principe."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il ranocchio gli gracida che è principe: inchino reverente, e {A} va.",
     "Il troll sbarra il ponte. Il ranocchio gli salta in testa e lui fa il giro in tondo: {A} sgattaiola."
    ],
    "scappa": [
     "Il troll bacia il ranocchio per scherzo e diventa rana anche lui. Fanno coppia, addio {A}."
    ],
    "ferito": [
     "Il troll si avventa a baciare il ranocchio, lui salta e il bacio finisce sulla guancia di {A}."
    ],
    "male": [
     "Il troll vuole il ranocchio come pedaggio per la zuppa. {A} lo salva e scappa col principe a casa."
    ]
   }
  },
  "Il Cugino Dormiglione": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco disorienta chi ci pensa. Il cugino cammina nel sonno, senza pensare: {A} lo segue fuori.",
     "Nel bosco un lupo ringhia a {A}. Il cugino, dormendo, gli tira il cuscino: il lupo se ne va."
    ],
    "scappa": [
     "Nel bosco il cugino trova un muschio morbidissimo. Non si sveglia più per oggi, {A} non si scoraggia."
    ],
    "ferito": [
     "{A} porta il cugino che dorme in spalla per il bosco: le ginocchia chiedono aiuto."
    ],
    "male": [
     "Il cugino si sveglia un attimo e dice che ha lasciato il letto sfatto. {A} lo riporta a casa a dormire."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio dal cugino, che russa. Aspetta che si svegli, si addormenta pure lui: {A} va di là.",
     "Il troll fa un indovinello. Il cugino nel sonno dice «pecora!», ed era la risposta: {A} fa ciao e attraversa."
    ],
    "scappa": [
     "Il troll ha un letto enorme sotto il ponte. Il cugino ci si infila, {A} gli rimbocca le coperte e va."
    ],
    "ferito": [
     "Il cugino russa vicino al troll, che scatta e pesta il piede di {A}."
    ],
    "male": [
     "Sbadiglia il cugino, sbadiglia il troll, sbadiglia {A}. Tutti a letto: caccia finita."
    ]
   }
  },
  "La Zia Brontolona": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. La zia brontola tanto che gli alberi li rimettono per farla tacere: {A} esce.",
     "Nel bosco la zia brontola che {A} non mangia abbastanza e tira fuori le lasagne."
    ],
    "scappa": [
     "La zia trova un bosco di funghi sbagliati e ha da brontolare per un anno. Si accampa senza {A}."
    ],
    "ferito": [
     "La zia agita la borsa contro le ortiche del bosco e colpisce in pieno l'elmo di {A}."
    ],
    "male": [
     "La zia dice che ha i piedi gonfi e l'ultimo autobus per il villaggio parte ora. {A} la scorta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. La zia gli dice che ha il ponte sporco e le orecchie pure: scappa, {A} va.",
     "Il troll ha fame e brontola. La zia brontola di più, gli dà la merenda e lui fa largo a {A}."
    ],
    "scappa": [
     "Il troll ascolta la zia annuendo. Lei ha finalmente un pubblico e si siede, {A} scappa in punta di piedi."
    ],
    "ferito": [
     "La zia vuole tirare l'orecchio al troll, ma strizza quello di {A}. ¦ «Colpa tua», dice."
    ],
    "male": [
     "La zia vede il troll senza sciarpa e va a fargliene una a casa. Vuole {A} che regga la lana."
    ]
   }
  },
  "Lo Specchio Parlante": {
   "tag": "",
   "bosco": {
    "ok": [
     "Nel bosco è notte. Lo specchio riflette la luna come una torcia e {A} trova il sentiero.",
     "Nel bosco un albero finge di essere una strada. Lo specchio non mente: «È un pino». La via per {A} è libera."
    ],
    "scappa": [
     "Nel bosco lo specchio si vede in uno stagno e trova il suo gemello. Resta lì, {A} prende la via dei monti."
    ],
    "ferito": [
     "Lo specchio manda il sole negli occhi di {A} per trovare la via nel bosco: macchie verdi."
    ],
    "male": [
     "Lo specchio si appanna e vuole il panno di casa sua. {A} lo riporta indietro e, visto il divano, resta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Lo specchio gli dice che è il più bello di tutti: lui arrossisce, {A} è già di là.",
     "Il troll ringhia sul ponte. Lo specchio gli mostra la faccia: si spaventa di sé e {A} sgattaiola via."
    ],
    "scappa": [
     "Il troll vuole qualcuno che gli faccia i complimenti ogni mattina. Lo specchio resta, {A} va avanti."
    ],
    "ferito": [
     "Lo specchio dice al troll la verità sul suo naso. La clava vola e becca l'elmo di {A}: ammaccato."
    ],
    "male": [
     "Lo specchio dice sinceramente al troll che puzza. Il ponte si chiude e {A} torna a casa."
    ]
   }
  },
  "Il Cavaliere Senza Cavallo": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco gira in tondo. Il cavaliere, che va a piedi da sempre, conosce ogni sasso: {A} esce.",
     "Nel bosco il cavaliere ha i calli, ma offre a {A} il suo ultimo cerotto e zoppica fino in fondo."
    ],
    "scappa": [
     "Il cavaliere trova nel bosco un cavallo senza padrone. È amore a prima vista: galoppano via, {A} li saluta."
    ],
    "ferito": [
     "Il cavaliere fa finta di cavalcare nel bosco e sbaglia: prende {A} per sella. Schiena a ponte."
    ],
    "male": [
     "Il cavaliere dice «Senza cavallo non si affronta un drago» e torna indietro. {A} annuisce, a piedi."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il cavaliere non ha neanche il cavallo: per compassione {A} passa gratis.",
     "Il troll chiede chi arriva a cavallo. Il cavaliere risponde «Nessuno»: regola del ponte, gratis per {A}."
    ],
    "scappa": [
     "Il troll si offre come cavallo. Il cavaliere gli salta in groppa e galoppa via senza {A}."
    ],
    "ferito": [
     "Il cavaliere corre a spada tratta contro il troll, inciampa e frana addosso a {A}."
    ],
    "male": [
     "Il troll dice che il ponte è solo per chi ha un cavallo. Il cavaliere controlla: niente. {A} torna a casa."
    ]
   }
  },
  "Lo Spaventapasseri": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. I corvi, amici dello spaventapasseri, volano avanti e {A} li segue.",
     "Nel bosco {A} trema di freddo. Lo spaventapasseri regala la sua giacca di paglia e resta in camicia."
    ],
    "scappa": [
     "Nel bosco c'è un campo di grano senza guardiano. Lo spaventapasseri ci si pianta, {A} riparte."
    ],
    "ferito": [
     "Lo spaventapasseri sparge paglia nel bosco come traccia e {A} ci scivola: caviglia gonfia."
    ],
    "male": [
     "Il vento del bosco porta via lo spaventapasseri fino al suo campo. {A} lo insegue fino a casa."
    ]
   },
   "troll": {
    "ok": [
     "Lo spaventapasseri si mette in mezzo al ponte a braccia aperte: il troll lo crede un palo e {A} passa.",
     "Il troll ha paura degli uccelli. Lo spaventapasseri ne porta tre in testa: lui si nasconde, {A} scivola oltre."
    ],
    "scappa": [
     "Il troll si vergogna di spaventare i passeri da solo. Lo spaventapasseri fa il socio, {A} va oltre."
    ],
    "ferito": [
     "Lo spaventapasseri cade addosso al troll, che lo rilancia: il manico di scopa becca {A}."
    ],
    "male": [
     "Il troll mangia la paglia e lo spaventapasseri resta a metà. {A} lo porta a casa per ripararlo."
    ]
   }
  },
  "La Gallina": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco chiude i sentieri. La gallina razzola, trova le briciole dell'andata e {A} le segue fuori.",
     "Nel bosco {A} non ha cena. La gallina depone un uovo caldo proprio nel suo elmo."
    ],
    "scappa": [
     "Nel bosco la gallina trova un nido perfetto e si mette a covare. Non si muove: {A} la saluta."
    ],
    "ferito": [
     "La gallina si spaventa di un gufo nel bosco e vola in faccia a {A}: penne in bocca, graffietti."
    ],
    "male": [
     "Si fa sera e la gallina vuole il suo pollaio. Non accetta altro: {A} la porta a casa in braccio."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. La gallina gli depone un uovo in mano: lui lo cova e non vede {A}.",
     "Il troll ringhia. La gallina gli si siede sulla testa per covarlo: non osa muoversi, {A} attraversa."
    ],
    "scappa": [
     "Il troll prepara alla gallina un nido di lana calda. Lei non ci pensa due volte e molla {A}."
    ],
    "ferito": [
     "La gallina becca il naso al troll, che si scansa, e l'ultima beccata va a {A}."
    ],
    "male": [
     "Il troll vuole la gallina per la frittata. {A} scappa con lei sottobraccio, fino al pollaio."
    ]
   }
  },
  "Il Nonno Sordo": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Gli alberi bugiardi del bosco danno indicazioni false. Il nonno non sente e va dritto: {A} esce dal bosco.",
     "Nel bosco il nonno tira fuori un panino per {A}: «L'ho fatto ieri per te». E torna il coraggio."
    ],
    "scappa": [
     "Il nonno capisce «bosco» per «bocce» e va a cercare il campo. Lo trova e resta, {A} saluta e parte."
    ],
    "ferito": [
     "Il nonno urla «Eccoci!» nel bosco accanto a {A}, che ora sente solo un lungo fischio."
    ],
    "male": [
     "Il nonno nel bosco capisce «a casa» per «avanti» e prende {A} per la manica fino al villaggio."
    ]
   },
   "troll": {
    "ok": [
     "Il troll urla l'indovinello. Il nonno risponde «Sì, grazie, un caffè»: è giusto, {A} saluta e attraversa.",
     "Il troll chiede un pedaggio. Il nonno capisce «abbraccio», lo stringe forte e {A} intanto passa."
    ],
    "scappa": [
     "Il troll è contento di avere uno che non sente le sue lamentele. Il nonno resta, {A} riprende la via."
    ],
    "ferito": [
     "Il nonno agita il bastone per farsi ripetere la domanda dal troll: colpisce il gomito di {A}."
    ],
    "male": [
     "Il troll dice «passate», il nonno capisce «a casa» e marcia indietro. {A} non discute e rientra."
    ]
   }
  },
  "Il Fidanzato Geloso": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il fidanzato li segue uno a uno: pensa che portino a un rivale. {A} esce.",
     "Nel bosco fa freddo. Il fidanzato dà il suo mantello a {A} e finge di avere caldo, battendo i denti."
    ],
    "scappa": [
     "Il fidanzato vede un elfo che sorride a {A}. Offeso, se ne va a scrivere una lettera di addio."
    ],
    "ferito": [
     "Il fidanzato tira {A} per la manica nel bosco per scappare da un elfo bello: spalla dolorante."
    ],
    "male": [
     "Il fidanzato dice che il drago guarda troppo {A}. Fa una scenata e si torna a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il fidanzato urla «Non guardare {A}!»: lui si copre gli occhi. ¦ Si passa.",
     "Il troll fa un complimento a {A}. Il fidanzato gli contesta la grammatica: confuso, il troll fa largo."
    ],
    "scappa": [
     "Il troll strizza l'occhio a {A}. Scenata sul ponte: il fidanzato si offende e se ne va."
    ],
    "ferito": [
     "Il fidanzato, per fare il duro col troll, si mette davanti e il suo gomito finisce nell'occhio di {A}."
    ],
    "male": [
     "Il troll vuole un bacio per pedaggio. Il fidanzato prende {A} per mano e marcia fino a casa."
    ]
   }
  },
  "L'Armatura Vuota": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco mescola le vie. L'armatura fa un gran clang e l'eco indica a {A} dove sta l'uscita.",
     "Nel bosco {A} è senza riparo dalla pioggia. L'armatura si apre e fa da ombrellone con il suo scudo."
    ],
    "scappa": [
     "Nel bosco c'è un'armatura vuota e arrugginita. È amore al primo clang: {A} non fa il terzo incomodo."
    ],
    "ferito": [
     "Nel bosco l'armatura cammina stretta a {A} e chiude un piede tra due piastre."
    ],
    "male": [
     "L'armatura arrugginisce nella nebbia del bosco. {A} la trascina a casa per metterci l'olio."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vede l'armatura e crede a un esercito di cento. Si nasconde e {A} va oltre.",
     "Il troll vuole un pedaggio. L'armatura apre l'elmo: vuoto. Lui non capisce a chi chiederlo, il ponte è di {A}."
    ],
    "scappa": [
     "Il troll cerca un attaccapanni per il cappotto. L'armatura dice di sì e resta, {A} fa ciao e va."
    ],
    "ferito": [
     "L'armatura fa il saluto al troll e la visiera cade sul naso di {A}. ¦ Clang."
    ],
    "male": [
     "Il troll smonta l'armatura per farne pentole. {A} porta i pezzi a casa e la caccia finisce lì."
    ]
   }
  },
  "Il Neonato del Villaggio": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude i sentieri. Il neonato allunga il dito verso la luce e {A} lo segue: è fuori.",
     "Nel bosco, a notte fonda, il neonato dorme sul petto di {A} e tutti i lupi fanno piano."
    ],
    "scappa": [
     "Arriva la mamma dal villaggio, col biberon e la voce severa. Il neonato torna in braccio e lascia {A}."
    ],
    "ferito": [
     "Il neonato nel bosco afferra il naso di {A} e non molla: naso rosso e lungo per un giorno."
    ],
    "male": [
     "Il neonato piange nel bosco. Si sente fino al villaggio: {A} riporta il pupo e non riparte."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il neonato gli sorride senza denti: lui si scioglie e fa largo a {A}.",
     "Il troll ringhia e il neonato ringhia più forte: stupefatto, il troll batte le mani e {A} attraversa."
    ],
    "scappa": [
     "Il troll si innamora del neonato e fa da balia gratis. {A} riceverà una cartolina."
    ],
    "ferito": [
     "Il neonato tira la barba al troll, che strilla: il timpano di {A} non ha gradito."
    ],
    "male": [
     "Il neonato vuole la pappa, adesso. Il troll non ne ha: {A} gira i piedi verso casa."
    ]
   }
  },
  "Il Re Travestito Male": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sbarra la via, poi riconosce la corona sotto il cappuccio: gli alberi si inchinano, {A} sfila via.",
     "Nel bosco il re apre la mappa del suo regno, che ha in tasca per caso, e porta fuori {A}."
    ],
    "scappa": [
     "Nel bosco i lupi offrono al re un trono di muschio. Lì nessuno sa chi è: resta, {A} si rimette in marcia."
    ],
    "ferito": [
     "Il re si traveste da albero nel bosco per non farsi riconoscere. {A} ci sbatte contro: bernoccolo."
    ],
    "male": [
     "Nel bosco la regina chiama il re col suo nome vero. Smascherato: si torna a palazzo, {A} porta i baffi finti."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Vede il re col naso finto, lo riconosce e apre: passa anche {A}.",
     "Il re paga il pedaggio con una moneta con la sua faccia. Il troll la guarda, fa l'inchino e {A} è già oltre."
    ],
    "scappa": [
     "Il troll non sa chi è il signore coi baffi finti e lo assume come aiutante. Il re resta, {A} punta alla tana."
    ],
    "ferito": [
     "Il re toglie i baffi finti per farsi riconoscere e li lancia: finiscono in bocca a {A}."
    ],
    "male": [
     "Il troll non riconosce il re e vuole la borsa reale. Il re torna a palazzo, {A} con lui."
    ]
   }
  },
  "L'Astrologo": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri, ma non le stelle. L'astrologo le guarda tra i rami e {A} trova il nord.",
     "Nel bosco l'astrologo legge il segno di {A}: «Oggi fortuna». Ed ecco per terra una moneta d'oro."
    ],
    "scappa": [
     "L'astrologo scorge una stella nuova. Si sdraia a studiarla, {A} non ha cuore di svegliarlo dal sogno."
    ],
    "ferito": [
     "L'astrologo indica una stella e {A} cammina a naso in su nel bosco: contro il tronco."
    ],
    "male": [
     "L'astrologo legge: «Giornata da pantofole». È scritto nelle stelle: {A} torna indietro."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. L'astrologo legge che oggi deve fare un regalo: regala il ponte a {A}.",
     "Il troll vuole l'oroscopo. L'astrologo inventa amore e tesori: sognante, il troll fa largo a {A}."
    ],
    "scappa": [
     "Il troll vuole l'oroscopo ogni mattina, per tutta la vita. L'astrologo ha un posto fisso e lascia {A}."
    ],
    "ferito": [
     "L'astrologo agita il cannocchiale per convincere il troll e lo batte sulla testa di {A}."
    ],
    "male": [
     "L'astrologo annuncia al troll che il suo segno è sfortunato. Furioso, chiude il ponte a {A}."
    ]
   }
  },
  "Il Vicino Impiccione": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il vicino ha spiato ogni albero e sa quale si muove: {A} esce fischiando.",
     "Un fuoco fatuo del bosco tira {A} verso un fosso. Il vicino lo interroga e si fa dire la strada."
    ],
    "scappa": [
     "Nel bosco i gufi fanno pettegolezzi da secoli. Il vicino non se ne va più, {A} chiude le orecchie e va."
    ],
    "ferito": [
     "Il vicino vuole guardare nel buco di un albero del bosco e spinge {A} dentro fino alla spalla."
    ],
    "male": [
     "Il vicino ricorda che a casa qualcuno sta traslocando. Deve vedere! {A} lo segue fin lì."
    ]
   },
   "troll": {
    "ok": [
     "Il vicino sa che il troll ha una fidanzata segreta. Per il suo silenzio, {A} passa gratis.",
     "Il troll fa un indovinello. Il vicino la risposta l'ha già origliata ieri: {A} fila dall'altra parte."
    ],
    "scappa": [
     "Il troll ha mille storie e nessuno che ascolti. Il vicino si siede comodo, {A} non aspetta la seconda."
    ],
    "ferito": [
     "Il vicino curiosa in casa del troll, che sbatte la porta proprio sul piede di {A}."
    ],
    "male": [
     "Il troll risponde a una domanda indiscreta chiudendo il ponte a chiave. {A} torna al villaggio."
    ]
   }
  },
  "L'Oca": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco chiude i sentieri. L'oca marcia dritta starnazzando e perfino gli alberi si fanno da parte: {A} esce.",
     "Nel bosco un lupo si avvicina. L'oca apre le ali davanti a {A} come un muro bianco: il lupo ci ripensa."
    ],
    "scappa": [
     "Nel bosco passa uno stormo diretto al mare. L'oca si accoda, fa «qua» a {A} e non torna."
    ],
    "ferito": [
     "L'oca vede un'ombra nel bosco e carica: era il polpaccio di {A}. ¦ Morso a tradimento."
    ],
    "male": [
     "L'oca si siede in mezzo al bosco e non si muove più. {A} la porta a casa sotto il braccio."
    ]
   },
   "troll": {
    "ok": [
     "Il troll pretende il pedaggio. L'oca gli corre dietro a collo teso: lui sale su un albero e {A} passa.",
     "Il troll ha un solletico che nessuno trova. L'oca ci infila il becco: ride tanto da aprire il ponte a {A}."
    ],
    "scappa": [
     "Il troll offre all'oca un posto da guardiana del ponte. Ha il fisico: resta e {A} è senza scorta."
    ],
    "ferito": [
     "L'oca carica il troll, sbaglia mira e il morso finisce sulle chiappe di {A}."
    ],
    "male": [
     "Il troll parla di arrosto. L'oca fa dietrofront a tutta velocità, {A} le corre dietro fino a casa."
    ]
   }
  },
  "Il Pupazzo di Neve": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco confonde le strade. Il pupazzo punta il naso di carota verso nord: {A} trova l'uscita.",
     "Nel bosco un lupo ha la febbre. Il pupazzo gli appoggia la mano gelata e lui guida {A} fuori."
    ],
    "scappa": [
     "Nel bosco c'è una grotta sempre gelata. Il pupazzo ci prende casa, {A} gli lascia la sciarpa e continua."
    ],
    "ferito": [
     "Il pupazzo lancia una palla di neve per scacciare le ombre del bosco e la prende in faccia {A}."
    ],
    "male": [
     "Nel bosco c'è il sole e il pupazzo diventa una pozzanghera. {A} porta la carota a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il pupazzo gli dà un bottone di carbone: lui lo trova prezioso, {A} trotta di là.",
     "Il troll ha caldo e minaccia dal ponte. Il pupazzo lo abbraccia: lui sospira beato e {A} attraversa piano."
    ],
    "scappa": [
     "Il troll suda d'estate. Il pupazzo si fa assumere come ventilatore sotto il ponte, {A} riparte."
    ],
    "ferito": [
     "Il pupazzo gela il ponte per bloccare il troll. {A} scivola e atterra sul sedere."
    ],
    "male": [
     "Il troll tiene un braciere acceso sul ponte. Il pupazzo non può passare: {A} lo accompagna a casa."
    ]
   }
  },
  "Il Poeta": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il poeta li mette in rima, quelli si compiacciono e fanno strada a {A}.",
     "Nel bosco {A} ha nostalgia di casa. Il poeta inventa versi sul letto e sul cuscino: il magone passa."
    ],
    "scappa": [
     "Nel bosco cade una foglia con grazia. Il poeta si siede a scriverne un poema, {A} non aspetta la rima."
    ],
    "ferito": [
     "Il poeta recita a occhi chiusi nel bosco e sgambetta {A}: ginocchio sbucciato in endecasillabi."
    ],
    "male": [
     "Al poeta manca l'ispirazione: la trova solo alla sua scrivania. {A} lo accompagna e si addormenta lì."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il poeta gli dedica un sonetto sul suo ponte: lusingato, apre a {A}.",
     "Il troll sfida a far rima con «clava». Il poeta risponde «lava»: il troll si arrende a {A}."
    ],
    "scappa": [
     "Il troll scrive poesie di nascosto. Hanno tanto da dirsi: il poeta resta, {A} prende il largo."
    ],
    "ferito": [
     "Il poeta legge al troll un'ode di mille versi: {A} crolla dal sonno e batte il naso."
    ],
    "male": [
     "Il troll si offende per una rima: «troll» e «pollo». Ponte chiuso, per {A} la corsa finisce."
    ]
   }
  },
  "La Lumaca": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco mescola i sentieri, ma la scia d'argento della lumaca no: {A} la segue ed è fuori.",
     "Nel bosco arriva la notte e {A} si ripara sotto una foglia. La lumaca divide il guscio come fosse una tenda."
    ],
    "scappa": [
     "Nel bosco la lumaca trova un fungo grande un giorno di cammino. Comincia a mangiare, {A} non aspetta il dolce."
    ],
    "ferito": [
     "{A} segue la scia della lumaca nel bosco col naso per terra: collo bloccato."
    ],
    "male": [
     "La lumaca porta {A} fuori dal bosco. Ci vogliono tre anni e intanto il drago ha cambiato tana: a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Aspetta la lumaca per vederla arrivare, si addormenta e {A} se ne va.",
     "Il troll non ha mai visto un guscio così bello. Gli basta guardarlo un attimo lungo: {A} è oltre il ponte."
    ],
    "scappa": [
     "Il troll vuole qualcuno che parli piano. La lumaca resta sul ponte e {A} accelera."
    ],
    "ferito": [
     "Il troll aspetta la lumaca e nel frattempo gioca con la clava: gli scappa sul mignolo di {A}."
    ],
    "male": [
     "Il troll dice che il ponte chiude al tramonto. La lumaca è a metà: {A} la raccoglie e torna a casa."
    ]
   }
  },
  "Il Turista": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il turista ha il depliant «Tutto il bosco in un giorno»: {A} trova l'uscita.",
     "Nel bosco il turista scatta un ritratto a {A} con un raro fungo luminoso, il ricordo più bello."
    ],
    "scappa": [
     "Il turista scopre il giro guidato dei folletti, pranzo compreso. Sale sul trenino e sventola a {A}."
    ],
    "ferito": [
     "Il turista chiede a {A} di posare tra le ortiche per la foto: gambe che pizzicano."
    ],
    "male": [
     "La diligenza del turista parte stasera. Niente bosco, niente drago: {A} lo accompagna e resta a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il turista gli offre una foto insieme: in posa beata, non nota {A}.",
     "Il troll parla solo trollese. Il turista gesticola col cappello, lui capisce «amico» e fa passare {A}."
    ],
    "scappa": [
     "Il troll apre visite guidate al ponte e il turista è il primo cliente. Vacanza lunga: {A} non aspetta."
    ],
    "ferito": [
     "Il turista scatta col lampo in faccia al troll, che salta e pesta il piede di {A}."
    ],
    "male": [
     "Il troll fa pagare il biglietto intero. Il turista preferisce le terme del paese: {A} va con lui."
    ]
   }
  },
  "L'Assaggiatore del Re": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco confonde le strade. L'assaggiatore lecca il muschio, sa dove è il nord e porta fuori {A}.",
     "Nel bosco {A} allunga la mano verso le bacche. «Queste no!», e l'assaggiatore salva la pancia."
    ],
    "scappa": [
     "Nel bosco i folletti banchettano senza assaggiatore. Lui si siede tra loro, {A} si tiene la fame e prosegue."
    ],
    "ferito": [
     "L'assaggiatore fa provare a {A} un fungo del bosco: per un'ora parla con le vocali sbagliate."
    ],
    "male": [
     "L'assaggiatore si ricorda che il re ha fame. Senza di lui non mangia: si torna tutti, c'è posto per {A}."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. L'assaggiatore gli dice che la sua minestra di sassi è squisita: {A} arriva di là.",
     "Il troll non sa se il formaggio è buono. L'assaggiatore decide e, per il favore, {A} tiene i soldi."
    ],
    "scappa": [
     "Il troll cucina ogni giorno e nessuno assaggia. L'assaggiatore resta, finalmente un posto. {A} si avvia da sé."
    ],
    "ferito": [
     "L'assaggiatore fa provare a {A} lo stufato del troll: lingua in fiamme e orecchie fumanti."
    ],
    "male": [
     "L'assaggiatore assaggia la cena del troll e si addormenta. {A} lo riporta a casa sul carretto."
    ]
   }
  },
  "Il Suonatore di Cornamusa": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco chiude la via. Il suonatore soffia nella cornamusa e le piante scappano: un viale per {A}.",
     "Nel bosco {A} è giù di morale. La cornamusa attacca un motivetto allegro e si marcia a ritmo."
    ],
    "scappa": [
     "Nel bosco risponde un'altra cornamusa, lontana. È una sfida: il suonatore parte e lascia {A}."
    ],
    "ferito": [
     "Il suonatore dà fiato alla cornamusa nel bosco con l'orecchio di {A} accanto: fischio perpetuo."
    ],
    "male": [
     "Il suonatore finisce il fiato a metà bosco. Si sdraia, ripiega lo strumento e {A} lo riporta a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. La cornamusa gli piace tanto che ci balla sopra e {A} sguscia via.",
     "Il troll dorme male. Il suonatore lo sveglia con una nota lunga: rimbalza nel fiume e {A} attraversa."
    ],
    "scappa": [
     "Il troll vuole la cornamusa come sveglia ogni mattina. Contratto firmato: {A} riparte senza."
    ],
    "ferito": [
     "La cornamusa si sgonfia sul più bello e il tubo schiaffeggia il naso di {A}."
    ],
    "male": [
     "Il troll offre monete purché la cornamusa sparisca. {A} incassa e rincasa. ¦ Affare fatto."
    ]
   }
  },
  "Il Cagnolino da Salotto": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta le strade. Il cagnolino fiuta i biscotti lasciati a casa e {A} trova il sentiero.",
     "Nel bosco uno scoiattolo ringhia. Il cagnolino fa gli occhioni: lo scoiattolo si scioglie, {A} ringrazia e va."
    ],
    "scappa": [
     "Nel bosco il cagnolino trova una tana di coniglietti soffici e si accuccia in mezzo. {A} va in punta di piedi."
    ],
    "ferito": [
     "Il cagnolino vuole stare in braccio per tutto il bosco: a {A} le braccia restano a forma di culla."
    ],
    "male": [
     "Il cagnolino si sporca le zampe nel bosco e non fa un altro passo. {A} lo porta a casa al bagnetto."
    ]
   },
   "troll": {
    "ok": [
     "Il troll ringhia sul ponte. Il cagnolino abbaia una volta sola, piccola: lui ride e {A} arriva di là.",
     "Il troll vuole il pedaggio. Il cagnolino porge la zampetta col fiocco: lui si scioglie e alza la sbarra a {A}."
    ],
    "scappa": [
     "Il troll ha un cuscino di velluto mai usato. Il cagnolino ci fa tre giri e si stabilisce, {A} continua."
    ],
    "ferito": [
     "Il cagnolino si spaventa del troll e tira il guinzaglio attorno alle gambe di {A}: capitombolo."
    ],
    "male": [
     "Il cagnolino è convinto che il troll abbia rubato il suo biscotto. {A} rinuncia e lo riporta a casa."
    ]
   }
  },
  "L'Esattore delle Tasse": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. L'esattore minaccia una tassa sul movimento: si fermano tutti e {A} esce.",
     "Nel bosco {A} ha fame. L'esattore, per la prima volta in vita sua, dona il suo panino."
    ],
    "scappa": [
     "L'esattore scopre noci non dichiarate dagli scoiattoli. Apre un'indagine sull'albero, {A} fila."
    ],
    "ferito": [
     "L'esattore registra ogni passo di {A} nel bosco e lo fa rifare tre volte: polpacci di legno."
    ],
    "male": [
     "L'esattore si ricorda la scadenza delle tasse al villaggio. Si parte subito, e {A} è in lista."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. L'esattore chiede le ricevute degli anni scorsi: scappa e il ponte è di {A}.",
     "Il troll non sa fare i conti. L'esattore li fa per lui: in attivo, felice, apre il ponte a {A}."
    ],
    "scappa": [
     "Il troll ha un tesoro non dichiarato. L'esattore si siede a contare moneta per moneta, {A} passa."
    ],
    "ferito": [
     "L'esattore chiude il registro in faccia al troll e la copertina di ferro prende il dito di {A}."
    ],
    "male": [
     "Il troll chiede tasse sul ponte all'esattore, che non paga per principio: {A} deve rientrare."
    ]
   }
  },
  "Il Bambino dei Perché": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sbarra la via. Il bambino chiede agli alberi «perché?» finché si scansano: {A} ha la via libera.",
     "Un albero fa un enigma a {A}. Il bambino chiede «perché?» mille volte e l'albero scappa con le radici."
    ],
    "scappa": [
     "Nel bosco un gufo sa rispondere a tutto. Il bambino si siede al primo perché, {A} non aspetta l'ultimo."
    ],
    "ferito": [
     "Il bambino chiede perché quel ramo è basso, {A} si gira a rispondere e lo prende con la fronte."
    ],
    "male": [
     "Il bambino chiede perché andare nel bosco quando a casa ci sono i biscotti. {A} non sa rispondere: casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. «Perché?». Dopo cento perché si tappa le orecchie e {A} può andare.",
     "Il troll fa un indovinello. Il bambino chiede perché così difficile: il troll si offende, {A} ringrazia e va."
    ],
    "scappa": [
     "Il troll scopre di saper rispondere e si sente professore. Il bambino resta sul ponte, {A} allunga il passo."
    ],
    "ferito": [
     "Il troll, sfinito dai perché, tira il cappello in aria: atterra sul naso di {A}."
    ],
    "male": [
     "Il troll risponde «perché sì» e il bambino si mette a piangere. {A} lo riporta dalla mamma."
    ]
   }
  },
  "Il Pesce Rosso": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco confonde i sentieri. Il pesce non ricorda nulla e nuota sempre verso la luce: {A} esce.",
     "Nel bosco, di notte, il pesce rosso brilla nella boccia e {A} legge la strada. ¦ Lumino fedele."
    ],
    "scappa": [
     "Il pesce vede nel bosco un laghetto tutto suo: un tuffo fuori dalla boccia e tanti saluti a {A}."
    ],
    "ferito": [
     "{A} porta la boccia tra le radici del bosco senza rovesciare una goccia: crampo alle braccia."
    ],
    "male": [
     "L'acqua della boccia si fa torbida. {A} corre a cambiarla a casa e il drago può attendere."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vede il pesce fare «o» con la bocca e lo imita per ore. Intanto {A} attraversa.",
     "Il troll affamato guarda il pesce negli occhi, si commuove, va a cucinare zucchine e {A} attraversa."
    ],
    "scappa": [
     "Il troll costruisce al pesce un acquario nel fiume, con vista ponte. Il pesce ci si trasferisce, {A} no."
    ],
    "ferito": [
     "Il troll si avvicina troppo a guardare il pesce e la boccia finisce sul piede di {A}."
    ],
    "male": [
     "Il troll vuole il pesce per la sua cena. {A} stringe la boccia e scappa fino al villaggio."
    ]
   }
  },
  "Lo Sposo in Fuga": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Lo sposo fugge così bene che trova ogni uscita: {A} dietro a ruota.",
     "Nel bosco a {A} mancano le forze. Lo sposo tira fuori i confetti che aveva in tasca e si riparte."
    ],
    "scappa": [
     "Nel bosco lo sposo sente campane e scappa dalla parte opposta, lontanissimo. {A} resta con i confetti."
    ],
    "ferito": [
     "Lo sposo corre nel bosco tirando {A} per il braccio: ora è più lungo dell'altro."
    ],
    "male": [
     "La sposa li raggiunge nel bosco e riporta lo sposo all'altare. {A} fa da testimone: fine caccia."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Lo sposo gli regala l'anello di nozze che non usa: {A} arriva sull'altra riva.",
     "Il troll ha organizzato le nozze sul ponte. Vedendo lo sposo scappare, lo rincorre e {A} può andare."
    ],
    "scappa": [
     "La sorella del troll vede lo sposo e sventola il velo. Lui fugge per i monti, {A} si gode il confetto."
    ],
    "ferito": [
     "Lo sposo si nasconde dietro {A}: la zia del troll lancia il bouquet e centra un occhio."
    ],
    "male": [
     "Il troll riconosce lo sposo: lo aspettano le nozze di sua figlia. Con {A} si torna al villaggio."
    ]
   }
  },
  "Il Fungo Parlante": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il fungo chiede ai cugini, che gridano «Di là!», e {A} esce.",
     "Nel bosco il fungo fa da ombrello a {A} sotto la pioggia, allargandosi fino a farsi male."
    ],
    "scappa": [
     "Il fungo ritrova la radura natale, si pianta nella terra con un sospiro e {A} non lo sradica."
    ],
    "ferito": [
     "Il fungo starnutisce spore nel bosco: {A} ha le ciglia che pizzicano per un giorno intero."
    ],
    "male": [
     "Il fungo, a corto di umido, comincia a raggrinzire. {A} lo riporta nella cantina di casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il fungo chiacchiera senza sosta: pur di zittirlo, lui lascia passare {A}.",
     "Il troll vuole mangiare il fungo. Lui urla «Sono amaro!» così serio che il troll fa largo a {A}."
    ],
    "scappa": [
     "Il troll ha sotto il ponte un angolo buio e umido. Il fungo lo adora e non segue più {A}."
    ],
    "ferito": [
     "Il troll soffia via il fungo per scherzo e finisce in pieno sul naso di {A}."
    ],
    "male": [
     "Il troll vuole salare il fungo per la cena. {A} agguanta l'amico e scappa fino al villaggio."
    ]
   }
  },
  "Il Mimo": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude la strada con un muro di rovi. Il mimo disegna una porta nell'aria: {A} ci passa.",
     "Nel bosco gli alberi parlano troppo. Il mimo mette il dito sulle labbra: tacciono e {A} sente la via."
    ],
    "scappa": [
     "Nel bosco il mimo resta chiuso in una scatola invisibile. {A} bussa sull'aria, poi prosegue."
    ],
    "ferito": [
     "Il mimo tira una corda invisibile per salvare {A} da un fosso del bosco: non c'era. Sedere nel fosso."
    ],
    "male": [
     "Il mimo fa capire a gesti che a casa c'è il gelato. Nel bosco nessuno resiste: {A} rientra a mani vuote."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il mimo gli dà una moneta invisibile: lui la morde contento, {A} è oltre il ponte.",
     "Il troll fa un indovinello. Il mimo risponde a gesti, il troll lo dà per buono e {A} va oltre."
    ],
    "scappa": [
     "Il troll ride per la prima volta in vita sua. Il mimo resta sul ponte a fargli spettacolo, {A} si avvia da sé."
    ],
    "ferito": [
     "Il mimo fa finta di spingere il troll e spinge davvero {A} contro il parapetto: fianco viola."
    ],
    "male": [
     "Il mimo mima «Il tuo ponte è brutto». Il troll capisce benissimo e chiude tutto: {A} torna a casa."
    ]
   }
  },
  "L'Eremita Timido": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude i sentieri. L'eremita li conosce tutti per evitare la gente: {A} esce senza incontri.",
     "Nel bosco l'eremita, rosso in viso, sussurra a {A} «Sei brava gente». È la sua frase più lunga."
    ],
    "scappa": [
     "Il bosco è così silenzioso che l'eremita non resiste: sparisce tra le felci senza salutare {A}."
    ],
    "ferito": [
     "L'eremita vede un passante nel bosco, si butta in un cespuglio e tira con sé {A}: spine ovunque."
    ],
    "male": [
     "Nel bosco c'è troppa gente: tre scoiattoli. L'eremita fugge e {A} lo riporta alla sua tana."
    ]
   },
   "troll": {
    "ok": [
     "Il troll chiede il pedaggio. L'eremita arrossisce e tace a lungo: il troll, imbarazzato, fa passare {A}.",
     "Il troll è timido quanto lui. Si guardano i piedi per un'ora, il troll si scansa e {A} attraversa."
    ],
    "scappa": [
     "Il troll ha un buco sotto il ponte dove nessuno parla mai. L'eremita ci entra e scorda {A}."
    ],
    "ferito": [
     "L'eremita si nasconde dal troll dietro {A} e gli tira il mantello fino a farlo cadere."
    ],
    "male": [
     "Il troll dice «Raccontami di te». È troppo: l'eremita corre alla sua grotta e {A} a casa."
    ]
   }
  },
  "La Statua di un Cavaliere": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. La statua ha il muschio dalla parte del nord e {A} si orienta.",
     "Nel bosco un ramo cade sul sentiero. La statua lo para con la spada di marmo e {A} riparte di buon passo."
    ],
    "scappa": [
     "Nel bosco la statua trova un piedistallo libero. Ci sale in posa e non scende più, {A} applaude e va."
    ],
    "ferito": [
     "La statua si muove un passo all'ora nel bosco e nel frattempo poggia il piede di marmo su quello di {A}."
    ],
    "male": [
     "{A} trascina la statua per il bosco. A metà strada la forza finisce: si torna in piazza."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio dalla statua e aspetta. Aspetta tanto che si addormenta, {A} fa ciao e attraversa.",
     "Il troll sfida a chi resta più immobile. La statua vince senza sforzo e {A} può andare."
    ],
    "scappa": [
     "Il troll vuole una statua per il suo ponte. La statua si mette subito in posa, {A} prosegue."
    ],
    "ferito": [
     "Il troll spinge la statua per spostarla e la statua si appoggia su {A}. ¦ Pesa secoli."
    ],
    "male": [
     "La statua è troppo pesante per il ponte del troll. Niente statua, niente viaggio: {A} va a casa."
    ]
   }
  },
  "Il Maialino": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il maialino fiuta i tartufi lungo la strada giusta e {A} è fuori.",
     "Nel bosco {A} trema. Il maialino, caldo come una stufa, si accoccola sui piedi e russa."
    ],
    "scappa": [
     "Il maialino trova la pozza di fango più bella del mondo, ci si rotola e {A} non lo recupera."
    ],
    "ferito": [
     "Il maialino sente un tartufo nel bosco e parte di corsa: {A}, al guinzaglio, striscia sulle ginocchia."
    ],
    "male": [
     "Al villaggio oggi buttano le bucce di mela. Il maialino gira il muso e {A} lo segue fino a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il maialino gli porta un tartufo: lo annusa beato e apre a {A}.",
     "Il troll ringhia. Il maialino si mette a pancia in su: coccole lunghissime e {A} sgattaiola."
    ],
    "scappa": [
     "Il troll gratta il maialino come nessuno. Lui si addormenta tra le sue mani e {A} non insiste."
    ],
    "ferito": [
     "Il maialino corre tra le gambe del troll, che barcolla e frana su {A}."
    ],
    "male": [
     "Il troll pensa al maialino in padella. {A} lo acchiappa e corre via fino al villaggio."
    ]
   }
  },
  "Il Paggio Pauroso": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Un'ombra nel bosco fa scappare il paggio, che corre senza guardare e trova l'uscita: {A} dietro.",
     "Nel bosco il paggio canta a squarciagola per paura. Dal villaggio rispondono «Zitto!»: {A} trova la via."
    ],
    "scappa": [
     "Nel bosco il paggio vede la sua ombra e fugge più in là di tutti, fino al villaggio. {A} prosegue."
    ],
    "ferito": [
     "Il paggio, spaventato da una civetta nel bosco, salta in braccio a {A}: schiena in croce."
    ],
    "male": [
     "Nel bosco il paggio sviene a ogni rumore. {A} lo porta in spalla fino a casa: fine della caccia."
    ]
   },
   "troll": {
    "ok": [
     "Il troll esce ruggendo. Il paggio sviene, il troll preoccupato gli fa aria: {A} prende la strada.",
     "Il troll vuole un pedaggio. Il paggio, tremando, gli porge un fazzoletto e {A} passa di lato."
    ],
    "scappa": [
     "Il troll avvolge il paggio tremante in una coperta. Lui non se ne vuole più andare, {A} riparte."
    ],
    "ferito": [
     "Il paggio grida di paura al troll proprio nell'orecchio di {A}: il timpano dà le dimissioni."
    ],
    "male": [
     "Il troll fa «Bu!» e il paggio scappa verso il villaggio. {A} non se la sente di mollarlo: caccia chiusa."
    ]
   }
  },
  "Il Coccodrillo Vegetariano": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco è un groviglio di foglie. Il coccodrillo se le mangia in fila e {A} ha il sentiero.",
     "Nel bosco {A} ha il morale a terra. Il coccodrillo offre la sua unica foglia di lattuga."
    ],
    "scappa": [
     "Il coccodrillo trova nel bosco un campo di cavoli e ordina il bis. {A} non aspetta il conto."
    ],
    "ferito": [
     "Il coccodrillo scambia l'orecchio di {A} per una foglia di sedano e gli dà un assaggino."
    ],
    "male": [
     "Il coccodrillo piange nel bosco: vuole la sua vasca. {A} lo accompagna e resta a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vede i denti del coccodrillo che addenta una carota, e si appiattisce: via libera, {A}.",
     "Il troll vuole il pedaggio. Il coccodrillo gli intaglia un fiore in un ravanello: {A} non paga altro."
    ],
    "scappa": [
     "Il troll coltiva insalata sotto il ponte. Il coccodrillo ci trova casa e offre a {A} una foglia d'addio."
    ],
    "ferito": [
     "Il coccodrillo si offende se lo chiamano feroce e dà un colpo di coda alle gambe di {A}."
    ],
    "male": [
     "Il troll vuole il coccodrillo come animale da compagnia: {A} lo porta in braccio di corsa fino a casa."
    ]
   }
  },
  "Il Bruco": {
   "tag": "",
   "bosco": {
    "ok": [
     "I sentieri si confondono. Il bruco rosicchia la foglia che copriva il cartello: {A} legge «Uscita».",
     "Nel bosco {A} ha freddo. Il bruco fila un minuscolo calzino di seta, per un dito solo."
    ],
    "scappa": [
     "Il bruco si chiude in un bozzolo. Ne uscirà farfalla fra un mese: {A} manda un bacio e riprende."
    ],
    "ferito": [
     "Il bruco striscia dentro il colletto di {A} nel bosco: un solletico che non passa."
    ],
    "male": [
     "Il bruco avanza di un palmo al giorno e non accetta passaggi. {A} si arrende: tutti a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole un pedaggio. Il bruco gli sale sul dito e lo saluta: intenerito, lui si sposta per {A}.",
     "Il troll ha l'insalata piena di bruchi. Il bruco li convince a traslocare: {A} passa gratis."
    ],
    "scappa": [
     "Il troll offre al bruco un cavolo tutto suo. Non c'è paragone: il bruco resta e {A} gli augura buon appetito."
    ],
    "ferito": [
     "Il troll cerca gli occhiali per vedere il bruco e, a tentoni, pesta il piede di {A}."
    ],
    "male": [
     "Il troll vuole che il bruco attraversi da solo: ci vorrà un mese, e {A} torna a casa ad aspettare."
    ]
   }
  },
  "La Sposa Sbagliata": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude la via. La sposa lancia riso: gli uccelli calano a beccarlo e aprono un varco a {A}.",
     "Nel bosco {A} si ferisce un dito. La sposa strappa un pezzo del velo e fa un fiocco."
    ],
    "scappa": [
     "La sposa vede nel bosco un matrimonio di folletti. Si mette in fila per il bouquet e scorda {A}."
    ],
    "ferito": [
     "La sposa lancia il bouquet a un lupo del bosco, ma centra {A}: starnuti a raffica."
    ],
    "male": [
     "La sposa si accorge che il suo matrimonio era oggi, altrove. {A} le regge lo strascico fino a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. La sposa gli dà i confetti avanzati: lui li mastica e sposta la sbarra a {A}.",
     "Il troll piange ai matrimoni. La sposa racconta il suo, e lui fa largo a {A} soffiandosi il naso."
    ],
    "scappa": [
     "Il troll è lo sposo che lei cercava da settimane. Matrimonio sul ponte: {A} lancia il riso e riparte."
    ],
    "ferito": [
     "La sposa gira su se stessa per incantare il troll e lo strascico fa sbucciare un ginocchio a {A}."
    ],
    "male": [
     "La sposa vuole fare subito le prove delle nozze, con {A} da testimone. Al villaggio, e addio drago."
    ]
   }
  },
  "Lo Gnomo da Giardino": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco si muove. Lo gnomo resta immobile: lì la strada non cambia, e {A} la segue.",
     "Nel bosco {A} è senza forze. Lo gnomo offre una fragola dalla sua carriola di ceramica."
    ],
    "scappa": [
     "Lo gnomo trova nel bosco un giardino curatissimo. Si mette in posa tra i tulipani e scorda {A}."
    ],
    "ferito": [
     "{A} inciampa nello gnomo, fermo in mezzo al sentiero del bosco. Ginocchio sbucciato. ¦ Lui, niente."
    ],
    "male": [
     "Allo gnomo si scheggia il cappello nel bosco. Serve il vasaio: {A} lo porta di corsa al villaggio."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Lo gnomo posa immobile sul parapetto: lui lo ammira e dimentica {A}.",
     "Il troll è triste per il ponte spoglio. Lo gnomo posa un minuto per bellezza: {A} intanto lo oltrepassa."
    ],
    "scappa": [
     "Il troll non ha mai avuto un nanetto da giardino. Lo mette fra i suoi sassi, {A} non lo recupera più."
    ],
    "ferito": [
     "Il troll scambia lo gnomo per un birillo e lancia un sasso, che colpisce il piede di {A}."
    ],
    "male": [
     "Il troll rivende gnomi. {A} recupera l'amico dalla bancarella e lo riporta nell'aiuola di casa."
    ]
   }
  },
  "La Bambola di Pezza": {
   "tag": "",
   "bosco": {
    "ok": [
     "I sentieri girano in tondo. La bambola perde un filo dietro di sé e {A} non ripassa mai due volte.",
     "Nel bosco {A} ha un brutto momento. La bambola allarga le braccia di stoffa e aspetta l'abbraccio."
    ],
    "scappa": [
     "Una bimba folletto trova la bambola nel bosco e la porta al suo tè. {A} non osa riprenderla."
    ],
    "ferito": [
     "La bambola si impiglia in un rovo del bosco e {A}, tirandola fuori, si graffia il polso."
    ],
    "male": [
     "La bambola perde un occhio di bottone nel bosco. {A} torna a casa a cucirlo, con calma."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Vede la bambola e gli torna in mente la sua: in silenzio, fa passare {A}.",
     "Il troll lancia la clava per minaccia. La bambola ci finisce sotto e si rialza: lui scappa, {A} ride."
    ],
    "scappa": [
     "Il troll vuole qualcuno da mettere sul cuscino. La bambola accetta e con la manina augura buon viaggio a {A}."
    ],
    "ferito": [
     "La bambola sventola la mano al troll, lui risponde con entusiasmo e dà una manata a {A}."
    ],
    "male": [
     "Il troll vuole la bambola come pedaggio. Non se ne parla: {A} stringe l'amica e rincasa."
    ]
   }
  },
  "Il Pulcino": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il pulcino cerca la chioccia, che è fuori dal bosco: {A} gli va dietro.",
     "Nel bosco {A} ha paura. Il pulcino si arrampica sulla spalla e fa «pio» nell'orecchio."
    ],
    "scappa": [
     "Il pulcino sente una chioccia nel bosco e la chiama mamma. Si accoccola sotto l'ala e scorda {A}."
    ],
    "ferito": [
     "Il pulcino becca un seme sul naso di {A} nel bosco. Non era un seme."
    ],
    "male": [
     "Il pulcino piange nel bosco, vuole il pollaio. {A} lo riporta a casa, e lì finisce la caccia."
    ]
   },
   "troll": {
    "ok": [
     "Il troll ringhia. Il pulcino fa «pio», lui sobbalza, cade in acqua e {A} attraversa senza fretta.",
     "Il troll vuole il pedaggio. Il pulcino gli dorme sulla pancia: non osa muoversi, {A} ha via libera."
    ],
    "scappa": [
     "Il troll si convince di essere sua mamma e il pulcino non obietta. {A} li lascia abbracciati."
    ],
    "ferito": [
     "Il troll si tira indietro dal pulcino e pesta in pieno il piede di {A}."
    ],
    "male": [
     "Il troll vuole fare il pulcino al forno. {A} lo infila nel cappuccio e corre fino a casa."
    ]
   }
  },
  "Il Cuscino Parlante": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il cuscino sa dov'è il letto più vicino, che sta fuori: {A} esce.",
     "Nel bosco {A} inciampa in un fosso. Il cuscino si tuffa sotto prima: atterraggio morbido."
    ],
    "scappa": [
     "Il cuscino trova nel bosco un orso stanco senza guanciale. Lo adotta e augura buonanotte a {A}."
    ],
    "ferito": [
     "Il cuscino nel bosco consiglia un pisolino. {A} si appisola su una radice: collo di legno."
    ],
    "male": [
     "Il cuscino racconta una fiaba a metà bosco. {A} crolla e si risveglia nel proprio letto."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il cuscino gli si infila sotto la testa: lui russa, {A} passa in punta di piedi.",
     "Il troll è insonne e irritabile. Il cuscino gli canta la ninna nanna: {A} scavalca un troll che russa."
    ],
    "scappa": [
     "Il troll non ha mai avuto un cuscino, solo un sasso. È amore: il cuscino molla {A}."
    ],
    "ferito": [
     "Il troll scuote il cuscino per sprimacciarlo, piovono piume e {A} ha il naso in subbuglio."
    ],
    "male": [
     "Il troll strappa la federa e il cuscino sviene. {A} corre a casa a farlo ricucire: caccia finita."
    ]
   }
  },
  "Il Barone Pigro": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco non lascia uscire. Il barone va in lettiga e i portatori, che sanno la strada, guidano {A}.",
     "Nel bosco {A} non ha cena. Il barone apre il suo cesto di salumi e divide, sospirando."
    ],
    "scappa": [
     "Il barone trova nel bosco un'amaca già montata. Non si alza più, e {A} continua a piedi."
    ],
    "ferito": [
     "Il barone chiede a {A} di portarlo in braccio nel bosco. La schiena presenta il conto."
    ],
    "male": [
     "Il barone è stanco di camminare, anche se non cammina. {A} firma la resa e lo scorta a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il barone paga con un titolo nobiliare: lusingato, lui fa passare {A}.",
     "Il troll fa un indovinello. Il barone sbadiglia così bene che il troll si addormenta: la via è di {A}."
    ],
    "scappa": [
     "Il troll offre il suo letto gigante. Il barone ci si lascia cadere e con un dito congeda {A}."
    ],
    "ferito": [
     "Il barone ordina a {A} di spaventare il troll: capitombolo giù dal ponte e un bel livido."
    ],
    "male": [
     "Il troll pretende che il barone scenda dalla lettiga. Mai! Retromarcia a casa, con {A}."
    ]
   }
  },
  "Il Riccio": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco chiude tutte le strade. Il riccio passa a palla giù per il pendio e {A} lo segue fuori.",
     "Nel bosco {A} ha fame. Il riccio torna coi mirtilli infilati sugli aculei, uno spiedino."
    ],
    "scappa": [
     "Il riccio trova nel bosco un mucchio di foglie secche, si appallottola e {A} non lo sveglia più."
    ],
    "ferito": [
     "{A} si siede sul tronco nel bosco senza guardare. Sopra c'era il riccio. ¦ Aghi ovunque."
    ],
    "male": [
     "Nel bosco gelido il riccio va in letargo. {A} lo riporta a casa nel berretto e la caccia salta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll allunga la mano per il pedaggio e afferra il riccio. La ritira urlando: per {A} è gratis.",
     "Il troll ha la schiena che prude. Il riccio gli fa una grattata perfetta: {A} passa gratis."
    ],
    "scappa": [
     "Il troll usa il riccio come spazzola e lo paga in mele. Contratto fatto, a {A} resta la mela d'addio."
    ],
    "ferito": [
     "Il riccio si arrotola per paura del troll, ma in braccio a {A}. Mani a puntini."
    ],
    "male": [
     "Il riccio si chiude a palla sul ponte e non si apre. {A} lo porta a casa: caccia finita."
    ]
   }
  },
  "Il Gemello Pigro del Mago": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sbarra la strada. Il gemello, troppo pigro per girare, fa sparire gli alberi davanti a {A}.",
     "Nel bosco {A} ha sete. Il gemello evoca una brocca per sé e ne offre un bicchiere."
    ],
    "scappa": [
     "Il gemello evoca un divano nel bosco e ci si sistema. {A} non lo schioda nemmeno con la leva."
    ],
    "ferito": [
     "Il gemello incanta le scarpe di {A} perché camminino da sole: ballano tutta notte. Piedi lessi."
    ],
    "male": [
     "Il gemello fa l'unico incantesimo che non stanca: teletrasporto a casa, {A} al seguito."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il gemello gli fa piovere un cuscino in testa: russa, {A} sfila in punta.",
     "Il troll propone un indovinello. Il gemello dice «Boh»: era la risposta giusta, la via è di {A}."
    ],
    "scappa": [
     "Il troll vuole qualcuno che faccia magie dal divano con lui. Il gemello si sdraia, {A} li lascia russare."
    ],
    "ferito": [
     "Il gemello lancia un incantesimo al troll senza guardare e a {A} viene il singhiozzo."
    ],
    "male": [
     "Il gemello legge che il ponte è lungo trenta passi. Troppi: {A} torna a casa con lui."
    ]
   }
  },
  "Il Pappagallo Bugiardo": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il pappagallo grida «A destra!». {A}, che ormai lo conosce, va a sinistra ed esce dal bosco.",
     "Nel bosco {A} ha il morale a pezzi. Il pappagallo mente: «Sei la leggenda del regno!». E funziona."
    ],
    "scappa": [
     "Il pappagallo dice ai gufi del bosco di essere un'aquila. Lo fanno re, e {A} continua senza guida."
    ],
    "ferito": [
     "Il pappagallo strilla «Attenzione, serpente!» nel bosco: non c'era, e {A} salta contro un tronco."
    ],
    "male": [
     "Il pappagallo giura che il drago se n'è andato di noia e si può tornare. {A} ci crede e rincasa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il pappagallo dice che è già pagato: lui non si ricorda e fa largo a {A}.",
     "Il pappagallo dice al troll che il suo ponte è il più bello del mondo. Lui lo mostra fiero a {A}."
    ],
    "scappa": [
     "Il troll crede a tutto e il pappagallo trova il pubblico perfetto. Resta lì, e {A} si gode la verità."
    ],
    "ferito": [
     "Il pappagallo giura al troll che {A} lo trova brutto: arriva un buffetto e che male al naso!"
    ],
    "male": [
     "Il pappagallo promette al troll il tesoro intero di {A}. Meglio scappare a casa prima del conto."
    ]
   }
  },
  "Il Venditore di Tappeti": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco è pieno di fango. Il venditore stende i tappeti in fila: {A} esce con le scarpe pulite.",
     "Nel bosco {A} si scoraggia. Il venditore regala un tappetino: «Senza sconto, perché è gratis»."
    ],
    "scappa": [
     "Il venditore scopre scoiattoli senza tappeti: si ferma lì a fare affari e di {A} si scorda subito."
    ],
    "ferito": [
     "Il venditore arrotola nel bosco il tappeto più lungo con {A} dentro: la testa gira fino a sera."
    ],
    "male": [
     "Nel bosco il venditore ricorda che oggi c'è il mercato. Si torna: {A} porta i rotoli fino a casa."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il venditore gli vende un tappeto a rate: lui fa i conti, {A} sfila.",
     "Il troll ha i piedi gelati. Il venditore gli regala lo scendiletto e il troll, felice, apre a {A}."
    ],
    "scappa": [
     "Il troll compra tutta la merce e ne vuole ogni mese. Il venditore resta, e regala a {A} un campione."
    ],
    "ferito": [
     "Il venditore sbatte il tappeto per impressionare il troll: nuvola di polvere negli occhi di {A}."
    ],
    "male": [
     "Il troll contratta per tre giorni sul prezzo del passaggio. {A} non ne può più e va a casa."
    ]
   }
  },
  "La Teiera Parlante": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Nel bosco nebbioso la teiera fischia come una nave. L'eco dice dov'è la strada: {A} esce.",
     "Nel bosco {A} trema dal freddo. La teiera, rossa di zelo, scalda le mani e offre la camomilla."
    ],
    "scappa": [
     "La teiera incontra nel bosco una tazzina scompagnata. Che coppia: {A} non fa il terzo incomodo."
    ],
    "ferito": [
     "La teiera si agita per un lupo nel bosco e il tè bollente finisce sul ginocchio di {A}."
    ],
    "male": [
     "La teiera dice che senza l'acqua di casa non funziona. {A} la riporta in cucina e ci resta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. La teiera gli versa il tè delle cinque: lui alza il mignolo, {A} passa.",
     "Il troll urla. La teiera fischia più forte di lui: si tappa le orecchie e {A} attraversa."
    ],
    "scappa": [
     "Il troll ha trecento tazze e nessuna teiera. Lei non resiste, resta e saluta {A}."
    ],
    "ferito": [
     "La teiera sbuffa vapore contro il troll, il vento gira e {A} ha la faccia da aragosta."
    ],
    "male": [
     "La teiera si incrina per le urla del troll. {A} la riporta subito a casa a cercare la colla."
    ]
   }
  },
  "Il Bambino col Moccio": {
   "tag": "r",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. Il bambino lascia una scia appiccicosa: {A} non si perde più.",
     "Nel bosco {A} è triste. Il bambino offre il suo fazzoletto, il pezzo pulito."
    ],
    "scappa": [
     "Il bambino trova nel bosco folletti che giocano a biglie. Si siede nel cerchio e a {A} fa solo ciao."
    ],
    "ferito": [
     "Il bambino starnutisce addosso a {A} tra gli alberi: raffreddore preso, naso tappato."
    ],
    "male": [
     "Nel bosco arriva la voce della mamma: minestra e raffreddore. {A} riporta il bimbo e non riparte."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Vede quel naso che cola, indietreggia e fa largo a {A} da lontano.",
     "Il troll ha il raffreddore come il bambino. Si soffiano il naso in coro e {A} sfila di lato."
    ],
    "scappa": [
     "Il troll diventa il suo migliore amico di fazzoletti. Il bambino resta e {A} si tiene quello pulito."
    ],
    "ferito": [
     "Il bambino starnutisce addosso al troll, che si ritrae di colpo e calpesta {A}."
    ],
    "male": [
     "Il troll non vuole germi sul ponte. Chiuso per quarantena: {A} accompagna il bimbo a casa."
    ]
   }
  },
  "L'Alunno in Punizione": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco sposta i sentieri. L'alunno segna col gesso «Non ci ripasso» su ogni albero: {A} esce.",
     "Nel bosco {A} ha fame. L'alunno tira fuori la merenda nascosta per dopo la punizione."
    ],
    "scappa": [
     "L'alunno trova nel bosco un nascondiglio dai compiti. Ci si barrica dentro, e {A} non lo stana."
    ],
    "ferito": [
     "L'alunno fa una cerbottana nel bosco per i lupi e la pallina di carta centra l'occhio di {A}."
    ],
    "male": [
     "L'alunno ricorda cento pagine di compiti. {A} lo riporta a casa e resta a fargli ripetizioni."
    ]
   },
   "troll": {
    "ok": [
     "Il troll chiede tre per tre. L'alunno, che l'ha scritto cento volte, urla «Nove!»: {A} ha via libera.",
     "Il troll fa la faccia cattiva. L'alunno, che ha visto il preside, ride: stupito, fa largo a {A}."
    ],
    "scappa": [
     "Il troll non sa leggere e l'alunno fa il maestro. Resta lì e a {A} mette sette in pagella."
    ],
    "ferito": [
     "L'alunno sfila la sedia al troll per scherzo, ma a sedersi è {A}: che botta al sedere."
    ],
    "male": [
     "Il troll dà cento righe da scrivere per passare. L'alunno scoppia a piangere e {A} lo porta a casa."
    ]
   }
  },
  "Il Tasso Ladro": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco nasconde l'uscita. Il tasso, esperto in evasioni, scava una galleria: {A} sbuca fuori.",
     "Il bosco mette tristezza. Il tasso ridà a {A} la merenda che aveva rubato. ¦ Che gesto."
    ],
    "scappa": [
     "Il tasso trova nel bosco la dispensa degli scoiattoli. Lavoro di una vita: a {A} non bada più."
    ],
    "ferito": [
     "Il tasso scava sotto i piedi di {A} per nascondere il bottino: caviglia storta nella buca."
    ],
    "male": [
     "Il tasso ruba a {A} le chiavi di casa e scappa al villaggio. Addio caccia, si rincorre il ladro."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il tasso gli sfila una moneta di tasca e gliela ridà: pagato per {A}!",
     "Il troll ha una clava che non molla mai. Il tasso gliela ruba: confuso, lui rincorre e {A} attraversa."
    ],
    "scappa": [
     "Il troll ha tasche enormi piene di sorprese. Il tasso ci si tuffa e non riemerge più per {A}."
    ],
    "ferito": [
     "Il troll rincorre il tasso, che passa fra le gambe di {A}: ruzzolone e gomito sbucciato."
    ],
    "male": [
     "Il troll si accorge che gli manca un calzino. Colpa del tasso: in fuga fino a casa, {A} pure."
    ]
   }
  },
  "Il Ritratto del Bisnonno": {
   "tag": "",
   "bosco": {
    "ok": [
     "Il bosco mescola le vie. Il bisnonno riconosce la quercia del suo primo bacio: {A} sa dove andare.",
     "Nel bosco {A} si scoraggia. Il bisnonno racconta che al primo drago scappò pure lui. ¦ Sollievo."
    ],
    "scappa": [
     "Il bisnonno trova nel bosco il ritratto di una dama. Si fa appendere accanto a lei e congeda {A}."
    ],
    "ferito": [
     "Il bisnonno ordina «Petto in fuori!»: {A} obbedisce così bene che viene il torcicollo."
    ],
    "male": [
     "La cornice si imbarca per l'umidità del bosco. {A} rimette il bisnonno sul camino e ci resta."
    ]
   },
   "troll": {
    "ok": [
     "Il troll vuole il pedaggio. Il bisnonno lo segue con gli occhi ovunque: agitato, cede il ponte a {A}.",
     "Il troll ha in casa un chiodo vuoto. Il bisnonno gli spiega come arredare: lui, grato, apre a {A}."
    ],
    "scappa": [
     "Il troll riconosce il bisnonno: giocavano a carte. Parte la rivincita e {A} non aspetta il risultato."
    ],
    "ferito": [
     "Il bisnonno insulta il troll con parole d'epoca e la cornice, agitata, urta il mento di {A}."
    ],
    "male": [
     "Il bisnonno vieta di pagare pedaggi in famiglia. Niente ponte: {A} obbedisce e torna a casa."
    ]
   }
  },
  "Pozione dell'Invisibilità": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo. {A} beve, diventa invisibile e gli sfila sotto il naso. ¦ Lui saluta l'aria.",
     "Il gigante fa un solitario sul passo: {A}, invisibile, gli sposta una carta e lui scappa dai fantasmi."
    ],
    "perde": [
     "Il gigante russa sul passo: {A} posa la boccetta invisibile e non la ritrova più. Si va senza."
    ],
    "ferito": [
     "Il gigante fa la guardia: {A} passa invisibile, ma il naso resta in vista e si becca un buffetto."
    ],
    "male": [
     "Il gigante cerca a tentoni la pecora e acchiappa l'invisibile {A}, che dopo tre belati torna a casa. ¦ Bee."
    ]
   },
   "fattura": {
    "ok": [
     "La strega allunga le orecchie di {A} fino a terra: una goccia di pozione e non le vede più nessuno.",
     "La strega fa spuntare a {A} un codino di maiale: una spruzzata e il codino sparisce. ¦ Scodinzola ancora."
    ],
    "perde": [
     "La strega dà a {A} un naso a pomodoro: la boccetta lo nasconde, poi scivola invisibile in un tombino."
    ],
    "ferito": [
     "La strega dà a {A} due orecchie da asino: la pozione ne cancella una sola. Si va avanti a metà."
    ],
    "male": [
     "La strega fa crescere a {A} una coda da pavone. La pozione cancella tutto tranne la coda: ritirata!"
    ]
   }
  },
  "Pozione della Forza": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} beve, lo solleva piano e lo sposta come un materasso. ¦ Russa ancora.",
     "Il gigante si annoia e vuole fare a braccio di ferro: {A} beve e vince. Lui, ammirato, si fa da parte."
    ],
    "perde": [
     "Il gigante gioca a lanciare massi: {A} beve e ne tira uno, ma la boccetta parte insieme al masso."
    ],
    "ferito": [
     "Il gigante cerca la pecora sotto una roccia: {A} beve, alza la roccia e se la lascia sul piede."
    ],
    "male": [
     "Il gigante fa i capricci: {A} beve e lo culla in braccio fino al villaggio. La caccia finisce lì."
    ]
   },
   "fattura": {
    "ok": [
     "La strega rende {A} molle come una tagliatella: un sorso di forza e le gambe tornano di quercia.",
     "La strega appiccica a {A} uno zaino di sassi che non si toglie: con la forza ora pesa come una piuma."
    ],
    "perde": [
     "La strega fa pesare il naso di {A} come un'incudine: la forza lo rialza, ma la boccetta si stritola."
    ],
    "ferito": [
     "La strega incolla la bocca di {A}: la forza la spalanca di colpo e la mascella scrocchia per un'ora."
    ],
    "male": [
     "La strega inchioda al suolo gli stivali di {A}: con la forza si stacca mezza strada e la si porta a casa."
    ]
   }
  },
  "Elisir di Guarigione": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo col mal di denti: {A} gli versa l'elisir sul dente e lui si alza ballando.",
     "Il gigante sta di traverso per un callo al piede. {A} lo guarisce e riceve un passaggio oltre i monti."
    ],
    "perde": [
     "Il gigante frigna per un graffietto: {A} versa l'intero elisir su quel ditino e la boccetta si svuota."
    ],
    "ferito": [
     "Il gigante si sbuccia un ginocchio, {A} lo cura e in cambio riceve una pacca da bernoccolo."
    ],
    "male": [
     "Guarito dal mal di schiena, il gigante vuole giocare a rimpiattino: dopo un'ora {A} molla la caccia."
    ]
   },
   "fattura": {
    "ok": [
     "La strega riempie {A} di macchie viola: un sorso di elisir e la pelle torna liscia come una pesca.",
     "La strega lancia a {A} un raffreddore a bolle: l'elisir guarisce il naso e le bolle scoppiano tutte."
    ],
    "perde": [
     "La strega gonfia le guance di {A} come zampogne: l'elisir le sgonfia, ma l'ultima goccia finisce a terra."
    ],
    "ferito": [
     "La strega lancia a {A} il mal di pancia che canta: l'elisir calma la pancia, ma resta in testa il motivetto."
    ],
    "male": [
     "La strega copre {A} di foruncoli chiacchieroni: l'elisir non li zittisce e tocca portarli tutti a casa."
    ]
   }
  },
  "Pozione del Volo": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme sdraiato tra i monti: {A} beve, vola sopra la sua pancia e gli saluta il naso.",
     "Il gigante cerca la pecora: {A} vola in alto, la vede in cima a un pino e lui lascia il passo per prenderla."
    ],
    "perde": [
     "Il gigante gioca ad acchiappare uccelli: {A} vola via, ma lui agguanta al volo la boccetta."
    ],
    "ferito": [
     "Il gigante si annoia e soffia sul passo: {A} vola nella sua folata e atterra di sedere in un rovo."
    ],
    "male": [
     "Il gigante sbadiglia tra i monti: {A} decolla e finisce con quel vento sul tetto di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa pesare i piedi di {A} come piombo: la pozione del volo li fa galleggiare leggeri.",
     "La strega fa venire a {A} il singhiozzo: una capriola in volo e il singhiozzo cade di sotto."
    ],
    "perde": [
     "La strega fa crescere a {A} orecchie enormi: in volo fanno da ali, ma la boccetta cade in un fosso."
    ],
    "ferito": [
     "La strega lega {A} a un palo stregato: si vola con palo e tutto, che poi cade e lascia un bernoccolo."
    ],
    "male": [
     "La strega incolla a {A} un gallo in testa: in volo comanda il gallo, che rientra nel pollaio di casa."
    ]
   }
  },
  "Pozione della Velocità": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante gioca ad acchiappa-viandanti: {A} beve e passa così in fretta che lui afferra solo il vento.",
     "Il gigante ha perso la pecora e blocca il passo. {A} fa il giro dei monti in un minuto e gliela riporta."
    ],
    "perde": [
     "Il gigante dorme di traverso: {A} lo scavalca in un lampo, ma la boccetta vola in un burrone."
    ],
    "ferito": [
     "Il gigante sbadiglia in mezzo al passo: {A} schizza via velocissimo e frena contro un pino. ¦ Bernoccolo."
    ],
    "male": [
     "Il gigante sbarra il passo: {A} beve, parte senza freni e si ritrova in piazza al villaggio. Fine corsa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa vivere {A} al rallentatore: un sorso di pozione e le parole tornano a correre. ¦ Anche troppo.",
     "La strega fa camminare {A} all'indietro: un sorso, uno scatto in avanti e la fattura resta indietro."
    ],
    "perde": [
     "La strega dà a {A} il passo del bradipo: la pozione rimedia, poi la boccetta scappa di corsa da sola."
    ],
    "ferito": [
     "La strega fa parlare {A} lentissimo: la pozione accelera tutto tranne la lettera «a». ¦ Aaaah."
    ],
    "male": [
     "La strega fa girare {A} come una trottola: la pozione accelera il giro, che finisce sul divano di casa."
    ]
   }
  },
  "Pozione del Gigante": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante si annoia senza compagni: {A} beve, cresce e gioca con lui a saltamontagne. Poi saluta.",
     "Il gigante dorme di traverso: {A} cresce fino alle nuvole e lo scavalca come un gradino. ¦ «Permesso!»"
    ],
    "perde": [
     "Il gigante fa il broncio sul passo: {A} cresce e lo scavalca, ma la boccetta, ormai minuscola, si perde."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A} cresce, la trova sulla cima e prende una nuvola di grandine in fronte."
    ],
    "male": [
     "Il gigante gioca a tirare sassi: {A} cresce, si diverte tanto, scorda il drago e torna al villaggio."
    ]
   },
   "fattura": {
    "ok": [
     "La strega rimpicciolisce {A} come un bottone: la pozione fa ricrescere fino alla misura giusta.",
     "La strega sistema un nido di corvi sulla testa di {A}: si cresce un attimo e i corvi traslocano sul monte."
    ],
    "perde": [
     "La strega fa i piedi di {A} piccoli come ciliegie: la pozione li ingrandisce, ma ci vuole la boccetta intera."
    ],
    "ferito": [
     "La strega accorcia le braccia di {A}: la pozione le allunga, ma la destra un po' di più."
    ],
    "male": [
     "La strega accorcia le gambe di {A}: la pozione le fa lunghissime e in tre passi si è già a casa."
    ]
   }
  },
  "Pozione Anti-Fuoco": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante cuoce patate su un falò largo quanto il passo: {A} beve e ci cammina in mezzo, con una patata.",
     "Il gigante ha le mani gelate e sbarra la strada: {A}, a prova di fuoco, gli porta un tizzone in mano."
    ],
    "perde": [
     "Il gigante si scotta col suo falò: {A} gli versa la pozione sul dito e la boccetta finisce lì."
    ],
    "ferito": [
     "Il gigante fa un falò in mezzo al passo: {A} lo attraversa senza scottarsi, ma coi vestiti che fumano."
    ],
    "male": [
     "Il gigante vede che {A} non si scotta e vuole un attizzatoio fisso: tocca scappare fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa singhiozzare {A} a fiammelle: la pozione spegne ogni fiamma, anche quella nella gola.",
     "La strega accende il naso di {A} come una candela: due gocce di anti-fuoco e torna un naso qualunque."
    ],
    "perde": [
     "La strega fa scintillare i capelli di {A}: per spegnerli serve tutta la boccetta, fino all'ultima goccia."
    ],
    "ferito": [
     "La strega fa fumare le orecchie di {A}: la pozione spegne la sinistra, la destra sbuffa ancora."
    ],
    "male": [
     "La strega incendia ogni calzino di {A}: l'anti-fuoco non basta per tutti e si rientra a piedi nudi."
    ]
   }
  },
  "Pozione della Fortuna": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} beve fortuna, una farfalla gli solletica il naso e lui si gira di là.",
     "Il gigante gioca a dadi sul passo: {A} beve, fa sei tre volte di fila e lui, ammirato, si sposta."
    ],
    "perde": [
     "Il gigante cerca la pecora: {A} la trova al primo colpo, ma lui ci brinda su con tutta la boccetta."
    ],
    "ferito": [
     "Il gigante si annoia: {A} beve, trova un quadrifoglio e chinandosi batte la testa sul suo ginocchio."
    ],
    "male": [
     "Il gigante blocca il passo: per fortuna passa un carro del fieno diretto a casa, e {A} ci salta su."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa inciampare {A} a ogni passo: un sorso di fortuna e l'ultimo inciampo rompe l'incantesimo.",
     "La strega pianta un cespuglio in testa a {A}: per fortuna passa una capra affamata e se lo bruca."
    ],
    "perde": [
     "La strega fa piovere rane su {A}: per fortuna una finisce sulla strega, che scappa con la boccetta."
    ],
    "ferito": [
     "La strega fa parlare {A} al contrario: la fortuna sistema tutto, tranne «ciao», che resta «oaic»."
    ],
    "male": [
     "La strega dà a {A} il singhiozzo: la fortuna fa vincere un maiale, che va portato subito a casa."
    ]
   }
  },
  "Pozione del Coraggio": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} beve coraggio, gli bussa sul naso e chiede di spostarsi. Si sposta.",
     "Il gigante si annoia e minaccia un brutto verso: {A}, col coraggio, ne fa uno peggiore. Lui ride e apre."
    ],
    "perde": [
     "Il gigante dorme: {A}, col coraggio, gli canta nell'orecchio e ci dimentica dentro la boccetta."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A}, senza paura, si offre al suo posto e finisce con una bella tosatura."
    ],
    "male": [
     "Il gigante sfida {A} a braccio di ferro, il coraggio dice di sì e il braccio dice basta: caccia chiusa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega ha dato a {A} paura di qualsiasi cosa: un sorso di coraggio e abbraccia un cucchiaio.",
     "La strega fa scappare {A} davanti alla propria ombra: col coraggio si volta e l'ombra chiede scusa."
    ],
    "perde": [
     "La strega fa tremare {A} come un budino: la pozione ferma tutto, ma la bottiglietta era una sola dose."
    ],
    "ferito": [
     "La strega fa temere a {A} le farfalle: la pozione funziona, tranne con quelle gialle. Che fifa."
    ],
    "male": [
     "La strega fa temere a {A} persino il coraggio: la boccetta resta tappata e l'impresa si annulla."
    ]
   }
  },
  "Lacrime di Fenice": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo con un'unghia incarnita: {A} versa le lacrime di fenice e lui torna a ballare.",
     "Il gigante ha il torcicollo e sta di traverso: {A} versa una lacrima e lui libera il passo."
    ],
    "perde": [
     "Il gigante si sbuccia un gomito: {A} presta le lacrime e lui se le tiene per la prossima sbucciatura."
    ],
    "ferito": [
     "Il gigante ha un dito schiacciato: guarito, piange di gioia addosso a {A}. Raffreddore garantito."
    ],
    "male": [
     "Il gigante pelato scopre le lacrime di {A} e le vuole ogni mattina: meglio scappare a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega gonfia un dito di {A} come una salsiccia: una lacrima di fenice e torna un dito.",
     "La strega fa cadere i capelli di {A} a ciocche: una lacrima di fenice e ricrescono lucidi come oro."
    ],
    "perde": [
     "La strega fa zoppicare {A}: la lacrima cura la gamba, ma la strega si tiene il resto per il suo callo."
    ],
    "ferito": [
     "La strega dà a {A} un mal di gola da corvo: la lacrima lo guarisce, ma resta una voce da trombetta."
    ],
    "male": [
     "La strega fa crescere a {A} una gobba che brontola: le lacrime non la sciolgono, e a casa si va in due."
    ]
   }
  },
  "Pozione del Sonno": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante vuole giocare per ore: {A} gli versa la pozione nella tazza e lui crolla col pollice in bocca.",
     "Il gigante conta le nuvole in mezzo al passo: {A} lo addormenta e scavalca il suo nasone russante."
    ],
    "perde": [
     "Il gigante prende per succo la pozione di {A}, la beve intera e dorme stringendola come un orsetto."
    ],
    "ferito": [
     "La pozione fa crollare il gigante proprio sull'alluce di {A}, che riparte saltellando. ¦ Ahia."
    ],
    "male": [
     "Il gigante non ha sonno: per convincerlo {A} assaggia la pozione e si risveglia nel proprio letto."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa ballare i piedi di {A} senza sosta: due gocce sulle caviglie e i piedi fanno la nanna.",
     "La strega fa borbottare la pancia di {A} come un tamburo: la pozione addormenta la pancia. ¦ Sssh."
    ],
    "perde": [
     "La strega fa parlare {A} a mitraglietta: un sorso, pisolino, e al risveglio il gatto ha finito la boccetta."
    ],
    "ferito": [
     "La strega fa starnazzare il gomito di {A}: la pozione addormenta il gomito e il braccio intero."
    ],
    "male": [
     "La strega fa parlare {A} come un pappagallo: la pozione fa dormire un mese, poi si torna a casa."
    ]
   }
  },
  "Pozione della Pelle di Pietra": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante gioca a bocce coi viandanti: {A} beve, diventa di pietra e lui rinuncia: pesa troppo.",
     "Il gigante blocca il passo a calci sui sassi: {A} beve, fa la statua e lui si scansa per non farsi male."
    ],
    "perde": [
     "Il gigante sgranocchia sassi: addenta {A}, ormai di pietra, si rompe un dente e confisca la boccetta."
    ],
    "ferito": [
     "Il gigante dorme e rotola addosso a {A}: la pietra regge, ma si scheggia un ginocchio. ¦ Crac."
    ],
    "male": [
     "Il gigante trova carina la statua di {A} e la va a piazzare in piazza al villaggio. Fine caccia."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa il solletico magico a {A}: un sorso, pelle di pietra e non si sente più niente. ¦ Serietà.",
     "La strega manda uno sciame di zanzare su {A}: con la pelle di pietra se ne vanno coi becchi storti."
    ],
    "perde": [
     "La strega dà a {A} il prurito: la pietra lo spegne, e col resto la strega rifà il vialetto."
    ],
    "ferito": [
     "La strega fa saltellare {A}: la pietra ferma i piedi, ma un tallone resta di sasso e fa toc toc."
    ],
    "male": [
     "La strega fa sbadigliare {A}: la pietra blocca la bocca spalancata e si va a casa dal dentista."
    ]
   }
  },
  "Pozione che Ferma il Tempo": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sta per lanciare un masso: {A} blocca il tempo, gli mette in mano un fiore e passa. ¦ Che sorpresa.",
     "Il gigante gioca a palla sul passo: {A} blocca il tempo, gli sfila la palla e la nasconde. ¦ Lui cerca."
    ],
    "perde": [
     "Il gigante sbadiglia: {A} blocca il tempo e scavalca il nasone, ma la boccetta si incastra a mezz'aria."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A} blocca il tempo, passa sotto il braccio e sbatte la testa sul gomito."
    ],
    "male": [
     "Il gigante sbarra il passo: {A} ferma il tempo, ci schiaccia un pisolino e poi punta dritto a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa parlare {A} a raffica: un sorso ferma il tempo alle parole, che cadono per terra. Silenzio!",
     "La strega lancia il sonno su {A}: la pozione ferma il tempo un attimo prima dello sbadiglio. Sveglia!"
    ],
    "perde": [
     "La strega fa crescere la barba a {A}: la pozione la ferma, ma resta congelata nel tempo anche la boccetta."
    ],
    "ferito": [
     "La strega fa suonare un cucù in testa a {A}: la pozione ferma il tempo col cucù mezzo fuori."
    ],
    "male": [
     "La strega fa roteare gli occhi di {A}: il tempo li ferma storti e tocca farsi riaccompagnare a casa."
    ]
   }
  },
  "Filtro d'Amore": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} gli versa il filtro e lui si innamora della montagna di fronte. Ci va.",
     "Il gigante gioca con un pallone sul passo: {A} gli dà il filtro e lui porta il pallone a cena. ¦ Auguri."
    ],
    "perde": [
     "Il gigante beve il filtro di {A}, si innamora della boccetta e la porta a vedere il tramonto."
    ],
    "ferito": [
     "Il gigante beve il filtro e stritola {A} in un abbraccio: le costole scricchiolano."
    ],
    "male": [
     "Il gigante beve il filtro e canta serenate a {A}, che non ne può più: rinuncia e scappa a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa litigare le mani di {A}, che si tirano le dita: un goccio di filtro e si stringono felici.",
     "La strega fa odiare a {A} i propri piedi: un sorso di filtro, torna l'amore e si riallacciano le scarpe."
    ],
    "perde": [
     "La strega aizza una scopa contro {A}: la scopa si innamora della boccetta e scappano insieme."
    ],
    "ferito": [
     "La strega fa litigare {A} coi propri denti: il filtro fa la pace, ma un molare tiene il muso."
    ],
    "male": [
     "La strega dà a {A} una gran nostalgia di casa: il filtro fa amare il divano ancora di più. Si torna."
    ]
   }
  },
  "Pozione del Ghiaccio": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante fa il pediluvio nel lago del passo: {A} versa la pozione, il lago gela e ci si pattina.",
     "Il gigante si sventola perché ha caldo: {A} gli fa un ghiacciolo grande come un tronco. Lui cede il passo."
    ],
    "perde": [
     "Il gigante vuole una granita: {A} gliela fa con tutta la pozione, e la boccetta resta vuota."
    ],
    "ferito": [
     "Il gigante dorme: {A} gela un sentiero per scivolargli accanto e atterra sul sedere. ¦ Brrr."
    ],
    "male": [
     "Il gigante sbadiglia: {A} gela per sbaglio tutto il passo. Impossibile salire: meglio il camino di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega mette il peperoncino in bocca a {A}: un sorso di ghiaccio e la lingua torna fresca e zitta.",
     "La strega fa fumare di febbre la testa di {A}: una goccia di ghiaccio e il cappello smette di friggere."
    ],
    "perde": [
     "La strega arroventa le orecchie di {A}: la pozione le raffredda, poi la boccetta gela e va in pezzi."
    ],
    "ferito": [
     "La strega fa bollire i piedi di {A}: la pozione li raffredda, ma uno resta un ghiacciolo. ¦ Zoppica."
    ],
    "male": [
     "La strega fa sudare {A} a fontana: la pozione congela tutto e tocca farsi scongelare in paese."
    ]
   }
  },
  "Pozione della Vista d'Aquila": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante piange per la pecora persa: {A} beve, la vede tre monti più in là e lui corre a prenderla.",
     "Il gigante gioca a nascondino sul passo: {A} beve, scova il suo alluce dietro una cima. ¦ Tana!"
    ],
    "perde": [
     "Il gigante non trova mai il letto: si tiene la boccetta di {A} per cercarlo ogni sera."
    ],
    "ferito": [
     "Il gigante dorme: {A} beve e vede ogni pulce della sua barba. Adesso gli occhi hanno il prurito."
    ],
    "male": [
     "Il gigante blocca il passo: {A} beve, vede che a casa è pronto in tavola e gira i tacchi."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa vedere doppio a {A}: un sorso di vista d'aquila e di streghe ne rimane una. ¦ Basta.",
     "La strega nasconde un nodo stregato nel colletto di {A}, che pizzica: la vista d'aquila lo trova e lo sfila."
    ],
    "perde": [
     "La strega appanna gli occhi di {A}: la pozione li schiarisce, ma la strega la tiene per i suoi occhiali."
    ],
    "ferito": [
     "La strega fa incrociare gli occhi a {A}: la pozione ne raddrizza uno. L'altro guarda il naso."
    ],
    "male": [
     "La strega capovolge la vista di {A}: con la pozione si vede benissimo, ma a testa in giù. Si va a casa."
    ]
   }
  },
  "Antidoto Universale": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha mangiato un fungo e ride sul sentiero: {A} gli dà l'antidoto e lui si scusa e si sposta.",
     "Una fattura fa fare il gallo al gigante sul passo: {A} lo cura e lui regala un uovo per il disturbo."
    ],
    "perde": [
     "Il gigante ha la nausea sul passo: {A} gli porge l'antidoto e lui inghiotte pure la boccetta."
    ],
    "ferito": [
     "Il gigante dorme da un incantesimo: l'antidoto lo sveglia di colpo e lui urta il ginocchio di {A}."
    ],
    "male": [
     "L'antidoto non ferma la ridarella del gigante: la prende pure {A}, che rotola ridendo fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa parlare {A} al contrario: un sorso di antidoto e le parole tornano dalla parte giusta.",
     "La strega fa uscire bolle dal naso di {A}: l'antidoto scoppia l'ultima bolla con un «pop» di festa."
    ],
    "perde": [
     "La strega fa nitrire {A}: l'antidoto guarisce, ma il gatto nero rovescia la boccetta con una zampata."
    ],
    "ferito": [
     "La strega fa parlare {A} come un'oca: l'antidoto cura quasi tutto. Ogni tanto scappa un «qua»."
    ],
    "male": [
     "La strega inventa una fattura che nessun antidoto conosce: {A} si arrende e rientra starnazzando."
    ]
   }
  },
  "Pozione del Teletrasporto": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} beve, chiude gli occhi e riappare dall'altra parte. ¦ Puf.",
     "Il gigante gioca ad acchiapparella: {A} sparisce e gli riappare alle spalle, finché lui si siede a pensarci."
    ],
    "perde": [
     "Il gigante blocca il passo: {A} si teletrasporta oltre, ma la boccetta resta nel suo manone."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A} si teletrasporta oltre e atterra in un ovile, sopra un montone."
    ],
    "male": [
     "Il gigante sbarra il passo: {A} beve pensando al proprio cuscino e ci atterra sopra. Caccia finita."
    ]
   },
   "fattura": {
    "ok": [
     "La strega chiude {A} in una gabbia incantata: un sorso, un puf e ci si ritrova fuori, senza fattura.",
     "La strega incolla a {A} una sedia: il teletrasporto porta via chi beve, e la sedia resta lì. ¦ Libertà."
    ],
    "perde": [
     "La strega infila a {A} mutande che pizzicano: con un puf restano indietro, boccetta compresa."
    ],
    "ferito": [
     "La strega mette a {A} un corvo urlante sulla spalla: un puf e resta indietro, ma le orecchie fischiano."
    ],
    "male": [
     "La strega fa prurito a {A}: il teletrasporto porta nella vasca di casa, e da lì non si esce più."
    ]
   }
  },
  "Pozione per Parlare coi Draghi": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante cerca la pecora: {A} chiede in draghese a un draghetto di passaggio, che la trova dall'alto.",
     "Il gigante ha paura dei draghi: {A} ruggisce in perfetto draghese e lui si sposta chiedendo permesso."
    ],
    "perde": [
     "Il gigante vuole un drago da compagnia: si tiene la boccetta di {A} per chiamarne uno dalla finestra."
    ],
    "ferito": [
     "Il gigante dorme: {A} chiama in draghese un draghetto che, rispondendo, bruciacchia il cappello."
    ],
    "male": [
     "Un draghetto ferma {A} sul passo del gigante per un tè: dopo il decimo pentolino si torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega dà a {A} la voce di un drago: la pozione insegna le buone maniere, un «grazie» e torna la sua.",
     "La strega lascia a {A} solo ruggiti: la pozione insegna la grammatica draghese, e poi torna l'italiano."
    ],
    "perde": [
     "La strega ruba la voce a {A}: la pozione la richiama in draghese, poi un draghetto si beve il resto."
    ],
    "ferito": [
     "La strega fa parlare {A} in draghese: la pozione funziona, ma resta un accento che sa di fumo."
    ],
    "male": [
     "La strega dà a {A} il singhiozzo: a ogni colpo risponde un drago innamorato e tocca scappare a casa."
    ]
   }
  },
  "Pozione della Verità": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante finge di dormire per non far passare: {A} gli versa la verità e lui confessa. Si alza.",
     "Il gigante dice che il passo è suo: {A} gli dà la verità: «Era in prestito», e se ne va."
    ],
    "perde": [
     "Il gigante bara a carte sul passo: {A} gli dà la verità, lui confessa e si nasconde con la boccetta."
    ],
    "ferito": [
     "Il gigante beve la verità e dice a {A} che il suo cappello è brutto. L'orgoglio resta ammaccato."
    ],
    "male": [
     "Il gigante chiede: «Hai paura?». Con la verità in corpo {A} dice «tantissima» e torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa dire a {A} solo bugie: un sorso di verità e la lingua torna onesta, pure con la strega.",
     "La strega allunga il naso di {A} a ogni bugia: con la pozione escono solo verità e il naso si ritira."
    ],
    "perde": [
     "La strega fa parlare {A} di sole frottole: la verità le spazza via e la strega si beve il resto."
    ],
    "ferito": [
     "La strega fa mentire {A} sul proprio nome: la verità torna, ma scappa anche il segreto dell'orsacchiotto."
    ],
    "male": [
     "La strega lancia una fattura di bugie: {A} beve, confessa di avere nostalgia di casa e ci va."
    ]
   }
  },
  "Pozione del Lupo": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante cerca la pecora in mezzo al passo: {A} beve, la fiuta da lupo e gliela riporta per il ciuffo.",
     "Il gigante si annoia e blocca il passo: {A} ulula col suo nuovo vocione e lui canta in coro, spostandosi."
    ],
    "perde": [
     "Il gigante dorme: {A} ulula, lui si rigira e schiaccia la boccetta sotto la schiena."
    ],
    "ferito": [
     "Il gigante gioca a lanciare bastoni: {A}, da lupo, li riporta tutti e resta con la lingua di fuori."
    ],
    "male": [
     "Il gigante cerca un cane da guardia: con quel fiuto {A} finisce a fare la guardia al pollaio. Addio drago."
    ]
   },
   "fattura": {
    "ok": [
     "La strega tappa il naso di {A} con un tappo invisibile: col fiuto del lupo si stappa da solo.",
     "La strega nasconde a {A} le scarpe nel bosco: un sorso, un naso da lupo, e saltano fuori subito."
    ],
    "perde": [
     "La strega nasconde a {A} il cappello: il fiuto da lupo lo trova, ma la boccetta resta nella tana."
    ],
    "ferito": [
     "La strega fa belare {A}: la pozione del lupo caccia il belato, ma resta la voglia di ululare alla luna."
    ],
    "male": [
     "La strega fa belare {A}: la pozione sveglia un lupo interiore e la pecora scappa fino al villaggio."
    ]
   }
  },
  "Fumo Magico in Bottiglia": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante gioca ad acchiappare i viandanti: {A} stappa, il fumo riempie il passo e lui abbraccia un pino.",
     "Il gigante veglia sul passo: {A} stappa un fumo a forma di letto: lui ci si sdraia e vola via russando."
    ],
    "perde": [
     "Il gigante vuole fare gli anelli di fumo: ruba la boccetta a {A} e si mette a soffiare. Passo libero."
    ],
    "ferito": [
     "Il gigante dorme di traverso: {A} stappa il fumo per coprirsi e tossisce fino a domani."
    ],
    "male": [
     "Il gigante cerca la pecora: nel fumo acchiappa {A} e chiude il finto ovino nella stalla di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega dà a {A} orecchie d'asino: quando il fumo si dirada, le orecchie non ci sono più.",
     "La strega fa parlare il naso di {A}: uno sbuffo di fumo magico, il naso tossisce e tace."
    ],
    "perde": [
     "La strega dà a {A} le bolle dal naso: il fumo le scoppia tutte, ma la boccetta finisce nel suo calderone."
    ],
    "ferito": [
     "La strega fa cantare l'ombelico di {A}: il fumo lo zittisce, ma gli occhi bruciano fino a sera."
    ],
    "male": [
     "La strega fa perdere la strada a {A}: nel fumo si gira in tondo fino alla porta di casa. E si resta."
    ]
   }
  },
  "Pozione dei Fulmini": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} fa cadere un fulmine lontano e lui scatta in piedi a ritirare il bucato.",
     "Il gigante si annoia: {A} gli fa uno spettacolo di fulmini e lui si siede a guardarlo, lasciando il passo."
    ],
    "perde": [
     "Il gigante trema ai tuoni di {A}: si mette la boccetta in bocca per calmarsi. Gulp."
    ],
    "ferito": [
     "Il gigante blocca il passo: {A} lo sposta con un fulmine, ma i capelli continuano a friggere."
    ],
    "male": [
     "Il gigante ama i tuoni e vuole un temporale ogni sera: {A} saluta la caccia e se la batte."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa russare {A} in piedi: una goccia di fulmine e la scossetta sveglia che è una meraviglia.",
     "La strega ha reso {A} di pietra fino al naso: un piccolo fulmine e la pietra si sgretola in briciole."
    ],
    "perde": [
     "La strega addormenta il braccio di {A}: il fulmine lo risveglia, ma scoppia pure la boccetta. Bum."
    ],
    "ferito": [
     "La strega fa cadere {A} dal sonno: la scossetta sveglia a metà, e la gamba sinistra ancora dorme."
    ],
    "male": [
     "La strega fa sbadigliare {A}: la pozione parte storta, fulmina il tetto di casa e tocca ripararlo."
    ]
   }
  },
  "Pozione dei Cento Sosia": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante gioca a contare i viandanti: {A} beve, arrivano cento copie e lui al quaranta si addormenta.",
     "Il gigante blocca il passo: cento {A} gli camminano intorno finché gli gira la testa e si siede."
    ],
    "perde": [
     "Il gigante vuole amici per giocare: si tiene metà delle copie e la boccetta, e {A} fila via."
    ],
    "ferito": [
     "Il gigante dorme: cento copie di {A} lo scavalcano e una si scontra con l'originale. ¦ Tonf."
    ],
    "male": [
     "Il gigante cerca la pecora: le copie di {A} litigano e tornano a casa portandosi via l'originale."
    ]
   },
   "fattura": {
    "ok": [
     "La strega dà a {A} un singhiozzo potente: tra cento sosia il singhiozzo si sbaglia persona e scompare.",
     "La strega fa parlare {A} in rima: cento sosia parlano in coro e la rima si consuma. Poi spariscono."
    ],
    "perde": [
     "La strega lancia a {A} un incantesimo a caso: se lo prende una copia, che scappa con la boccetta."
    ],
    "ferito": [
     "La strega fa prudere il naso di {A}: cento sosia lo grattano tutti insieme. Ora è rosso come un peperone."
    ],
    "male": [
     "La strega cerca {A} tra cento copie e le manda tutte a casa. Originale compreso. La caccia è finita."
    ]
   }
  },
  "Pozione della Giovinezza": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante brontolone blocca il passo: {A} gli versa la pozione e il nonnone scappa via a gattoni.",
     "Il gigante col mal di schiena sta sul passo: {A} lo ringiovanisce e lui corre a fare capriole."
    ],
    "perde": [
     "Il gigante si fa un impacco sulle rughe con tutta la boccetta di {A}: torna bambino e scappa ridendo."
    ],
    "ferito": [
     "Il gigante torna bambino capriccioso e si attacca all'orecchio di {A} come a un ciuccio. ¦ Ahi."
    ],
    "male": [
     "Il gigante beve e torna neonato: {A} lo prende in braccio e va a fargli da balia al villaggio."
    ]
   },
   "fattura": {
    "ok": [
     "La strega invecchia {A} di ottant'anni: un sorso di giovinezza e spariscono barba bianca e bastone.",
     "La strega fa scricchiolare {A} come una porta: due gocce e le ginocchia tornano a saltare come grilli."
    ],
    "perde": [
     "La strega fa venire a {A} i capelli grigi: la pozione rimedia, poi la strega si beve il resto."
    ],
    "ferito": [
     "La strega invecchia {A}: la pozione esagera in senso opposto e spunta un dentino da latte che dondola."
    ],
    "male": [
     "La strega riempie {A} di rughe: la pozione esagera e arriva la mamma col passeggino. Si torna in culla."
    ]
   }
  },
  "Pozione del Pensiero": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante fa la guardia sul passo: {A} beve, legge nella sua testa che vuole la merenda, e gliela promette.",
     "Il gigante si annoia: {A} legge nei suoi pensieri il gioco preferito, ci gioca un minuto e lui cede il passo."
    ],
    "perde": [
     "Il gigante dorme: {A} legge i suoi sogni e ride forte, lui si sveglia e sequestra la boccetta."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A} gli legge nei pensieri «pecora, pecora» e si ritrova il mal di testa."
    ],
    "male": [
     "Il gigante blocca il passo: {A} legge che vuole un babysitter per un anno e se la fila verso casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa muggire {A}: la pozione legge la parola magica nella testa della strega. ¦ Era «fieno».",
     "La strega ha messo a {A} le orecchie lunghe: nella testa della strega c'è come toglierle. Puf."
    ],
    "perde": [
     "La strega fa singhiozzare {A}: trovato il rimedio nel suo pensiero, la strega ruba la boccetta."
    ],
    "ferito": [
     "La strega fa fare a {A} bolle dal naso: la pozione le ferma, ma ogni tanto una dice un suo segreto."
    ],
    "male": [
     "La strega pensa solo alla cena: a forza di leggerle in testa, {A} ha fame e va a cenare a casa."
    ]
   }
  },
  "Nettare degli Dei": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante assaggia il nettare di {A}: è così buono che chiude gli occhi e sale in cima al monte a pensarci.",
     "Il gigante ha il muso lungo e blocca il passo: {A} gli dà un goccio di nettare e lui ride e fa strada."
    ],
    "perde": [
     "Il gigante mette il nettare di {A} in bacheca, tra i tesori: guai a chi lo tocca. Il passo è libero."
    ],
    "ferito": [
     "Il gigante assaggia il nettare, è così felice che stringe {A} e l'elmo ne esce schiacciato."
    ],
    "male": [
     "Il gigante nomina {A} assaggiatore di corte: per non dire di no si scappa dalla finestra verso casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega ha rubato a {A} il sorriso: un sorso di nettare e torna un sorriso da orecchio a orecchio.",
     "La strega fa sapere di calzino tutto ciò che {A} mangia: il nettare lava via il sapore. ¦ Ahh, fragole."
    ],
    "perde": [
     "La strega spegne l'allegria di {A}: il nettare la riaccende, ma l'ultimo goccio se lo lecca il rospo."
    ],
    "ferito": [
     "La strega fa venire il broncio a {A}: il nettare lo scioglie a metà, e metà bocca resta in giù."
    ],
    "male": [
     "La strega fa piangere {A} a fontana: il nettare è così buono che si piange il doppio, fino a casa."
    ]
   }
  },
  "Pozione del Comando": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} beve e ordina «di lato!», e lui rotola di lato senza svegliarsi.",
     "Il gigante fa il muro: {A} beve e ordina «apriti!», e lui si spalanca come un portone."
    ],
    "perde": [
     "{A} ordina al gigante di spostarsi: obbedisce, ma portandosi via la boccetta sotto il braccio."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A} ordina «torna!» e quella torna di corsa: testata in pancia."
    ],
    "male": [
     "Il gigante blocca il passo: {A} ordina per sbaglio «a casa!» e ci va anche chi parla. Fine caccia."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa saltare {A} a ogni rumore: un sorso, un «fermi!» e le gambe obbediscono come soldatini.",
     "La strega lascia a {A} le orecchie a punta: con la voce del comando le rimanda a posto. ¦ Obbedienti."
    ],
    "perde": [
     "La strega fa ridere {A} a raffica: basta un «stop!», poi la strega usa il resto per farsi ubbidire dal gatto."
    ],
    "ferito": [
     "La strega fa parlare {A} in rima: la pozione ordina di smettere, ma l'ultima rima resta attaccata."
    ],
    "male": [
     "La strega fa fare a {A} le bolle: grida «via tutti!», e vanno via le bolle e la voglia di drago."
    ]
   }
  },
  "Olio Scivoloso Incantato": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso sul passo: {A} versa l'olio e lui scivola di lato come una saponetta.",
     "Il gigante gioca a fare il muro: {A} unge il sentiero e lui scende a valle sul sedere, ridendo come un matto."
    ],
    "perde": [
     "Il gigante vuole lucidarsi la pelata: {A} gli versa l'olio fino all'ultima goccia e la boccetta si butta."
    ],
    "ferito": [
     "Il gigante dorme sul passo: {A} unge la roccia, lui scivola e travolge chi l'ha unta. ¦ Capitombolo."
    ],
    "male": [
     "Il gigante sbarra il passo: {A} versa l'olio, ci scivola sopra e arriva fino alla porta di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega incolla le mani di {A} alle orecchie: una goccia d'olio e le mani scivolano via libere.",
     "La strega fa impigliare a {A} un dito in una bottiglia: un velo d'olio e il dito scivola fuori, «plop»."
    ],
    "perde": [
     "La strega inchioda in testa a {A} un cappello stregato: l'olio lo stacca e la boccetta va nel fiume."
    ],
    "ferito": [
     "La strega incolla i piedi di {A} a terra: l'olio ne libera uno. L'altro viene con un pezzo di strada."
    ],
    "male": [
     "La strega attacca al naso di {A} una campana: l'olio non la stacca e si torna a casa. ¦ Din don."
    ]
   }
  },
  "Pozione Attraversamuri": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} beve e gli passa attraverso la pancia. ¦ Lui ha il solletico.",
     "Il gigante blocca il passo con un muro di sassi: {A} beve, lo attraversa e saluta dall'altra parte."
    ],
    "perde": [
     "Il gigante gioca a fare la porta: {A} attraversa le sue gambe, ma la boccetta non passa e resta a lui."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A} attraversa una roccia, ma l'effetto finisce col naso ancora dentro."
    ],
    "male": [
     "Il gigante si annoia: {A} passa attraverso il suo muro e continua di parete in parete fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega ha chiuso {A} in una botte stregata: un sorso, si passa attraverso il legno e la fattura resta lì.",
     "La strega ha incastrato la testa di {A} in una sedia: un sorso e la sedia passa attraverso. ¦ Comodo."
    ],
    "perde": [
     "La strega incolla a {A} una campana al collo: la campana cade giù, e la boccetta attraversa la tasca."
    ],
    "ferito": [
     "La strega lega i piedi di {A}: la corda passa attraverso le caviglie, ma anche una scarpa."
    ],
    "male": [
     "La strega fa prudere la schiena a {A}: si attraversa il muro per grattarsi e dietro c'è la cucina di casa."
    ]
   }
  },
  "Pozione del Miele Reale": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante brontola sul passo col mal di gola: {A} gli dà il miele e lui va a cantare altrove.",
     "Il gigante goloso segue una scia di miele fatta da {A} fino a un alveare lontano: il passo è libero."
    ],
    "perde": [
     "Il gigante fiuta il miele di {A}: si siede a leccare la boccetta come un orso e non la molla."
    ],
    "ferito": [
     "Il gigante dorme: {A} gli versa il miele sul naso, ma le api preferiscono pungere chi versa."
    ],
    "male": [
     "Il gigante vuole frittelle al miele ogni mattina: {A} torna al villaggio e apre la cucina."
    ]
   },
   "fattura": {
    "ok": [
     "La strega dà a {A} una voce da cornacchia: un cucchiaino di miele e la voce torna morbida e dolce.",
     "La strega fa dire a {A} solo parolacce: il miele le cambia in «caro tesoruccio». La strega scappa."
    ],
    "perde": [
     "La strega fa gracchiare {A}: il miele aggiusta la gola, ma la strega si tiene il vasetto per il tè."
    ],
    "ferito": [
     "La strega fa raschiare la gola di {A}: il miele la calma, ma un'ape golosa lascia un pizzico sul naso."
    ],
    "male": [
     "La strega fa ronzare {A} come un'ape: il miele attira lo sciame vero e si scappa fino a casa."
    ]
   }
  },
  "Pozione per Respirare sott'Acqua": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante fa il bagno nel lago che chiude il passo: {A} beve, passa sul fondo e gli saluta i piedi.",
     "Il gigante blocca il passo annoiato: {A} nuota nel lago a far bollicine e lui, curioso, le segue a valle."
    ],
    "perde": [
     "Il gigante sguazza nel passo allagato: {A} attraversa sott'acqua, ma la boccetta galleggia fino a lui."
    ],
    "ferito": [
     "Il gigante fa la doccia sul passo: {A} la attraversa respirando, ma si becca il sapone negli occhi."
    ],
    "male": [
     "Il gigante dorme sul lago: {A} trova in fondo un tunnel che finisce nel pozzo di casa. Fine caccia."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa venire a {A} una sete da drago: un sorso e si beve a testa in giù nel fiume finché passa.",
     "La strega accende i capelli di {A} di scintille: ci si tuffa e si resta sotto finché si spengono. ¦ Comodo."
    ],
    "perde": [
     "La strega fa fare a {A} le bolle: sott'acqua fanno bella figura, ma la boccetta affonda nel fango."
    ],
    "ferito": [
     "La strega fa crescere a {A} squame: la pozione le toglie a metà, e un gomito resta da merluzzo."
    ],
    "male": [
     "La strega trasforma la voce di {A} in gorgoglio: si respira nel fiume, che porta dritto al mulino di casa."
    ]
   }
  },
  "Acqua della Fonte Eterna": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha una sete tremenda e blocca il passo: {A} versa acqua che non finisce mai e lui si sposta a bere.",
     "Il gigante sta lavando i piedi nel passo e non ha acqua: {A} gliene riempie una vasca che non si vuota mai."
    ],
    "perde": [
     "Il gigante scopre che l'acqua non finisce mai: tiene la boccetta di {A} come rubinetto di casa."
    ],
    "ferito": [
     "Il gigante sbarra il passo: {A} lo annaffia con l'acqua eterna, che schizza indietro e riempie gli stivali."
    ],
    "male": [
     "Il gigante dorme: {A} apre la boccetta, l'acqua non smette più e un'onda riporta tutti al villaggio."
    ]
   },
   "fattura": {
    "ok": [
     "La strega secca la bocca di {A} come un biscotto: un sorso di Fonte Eterna e le parole tornano a scorrere.",
     "La strega copre {A} di polvere che fa prudere: l'acqua eterna la lava via. ¦ Pure dietro le orecchie."
    ],
    "perde": [
     "La strega secca i capelli di {A} come paglia: l'acqua li salva, ma la boccetta finisce nel suo secchio."
    ],
    "ferito": [
     "La strega fa avere a {A} una sete infinita: l'acqua eterna la spegne, ma ora c'è da correre in bagno."
    ],
    "male": [
     "La strega fa piovere in testa a {A}: l'acqua eterna peggiora tutto e si abbandona l'impresa."
    ]
   }
  },
  "Pozione dell'Eroe": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} beve, fa un discorso da eroe e lui si alza in piedi per rispetto.",
     "Il gigante non trova più la pecora: {A} beve, scende in un crepaccio e risale con lei in spalla. ¦ Bee."
    ],
    "perde": [
     "Il gigante sogna di fare l'eroe: si infila la boccetta di {A} al collo come una medaglia e va a posare."
    ],
    "ferito": [
     "Il gigante blocca il passo: {A} beve, salta eroicamente sul suo ginocchio e si storce una caviglia."
    ],
    "male": [
     "Il gigante ha mille faccende: {A} beve, le promette tutte eroicamente e resta a spazzare per sempre."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa saltellare {A} come un coniglio: un sorso da eroe e torna il passo fiero. ¦ Addio carote.",
     "La strega fa nascondere {A} sotto ogni tavolo: un sorso di eroismo e si esce col petto in fuori."
    ],
    "perde": [
     "La strega fa piagnucolare {A}: un sorso da eroe e via le lacrime, con l'ultima goccia data a un bimbo."
    ],
    "ferito": [
     "La strega fa miagolare {A}: l'eroismo scaccia il miagolio, ma resta un gran mal di schiena da posa."
    ],
    "male": [
     "La strega fa tremare {A} davanti alle lucertole: l'eroismo finisce e si torna a casa per sempre."
    ]
   }
  },
  "Pozione della Luce del Sole": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sonnecchia all'ombra sul passo: {A} fa uscire il sole, lui suda e va a fare il bagno.",
     "Il gigante ha il bucato fradicio e blocca tutto: {A} gli dà un pezzo di sole e lui stende e ringrazia."
    ],
    "perde": [
     "Il gigante vuole l'estate in casa: prende la boccetta di {A} e l'appende al soffitto."
    ],
    "ferito": [
     "Il gigante sbarra il passo: abbagliato dal sole in boccetta si sbraccia e scotta il naso di {A}."
    ],
    "male": [
     "Il gigante, col sole, si mette la sdraio davanti al sentiero: a {A} tocca tornare a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega chiude {A} in una nuvola grigia: un raggio di sole la sfonda e l'incanto evapora.",
     "La strega fa battere i denti a {A}: un raggio di sole in bottiglia e i denti tornano buoni."
    ],
    "perde": [
     "La strega fa crescere muffa sulle scarpe di {A}: il sole la asciuga, poi la boccetta tramonta."
    ],
    "ferito": [
     "La strega fa diventare {A} un'ombra pallida: il sole rimette i colori, ma spunta un naso scottato."
    ],
    "male": [
     "La strega spegne il sole di {A} con un tappo: al buio si torna indietro fino alla lanterna di casa."
    ]
   }
  },
  "Pozione dell'Ombra": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} beve, diventa un'ombra piatta e gli scivola via sotto il sedere.",
     "Il gigante si annoia: con l'ombra {A} fa un coniglio d'ombra sulla roccia e lui lo rincorre oltre i monti."
    ],
    "perde": [
     "Il gigante dorme sul passo: {A} striscia via come ombra, ma la boccetta, che ombra non è, resta lì."
    ],
    "ferito": [
     "Il gigante fa la guardia: {A} passa da ombra, ma sulla sua schiena resta l'impronta di uno stivale."
    ],
    "male": [
     "Il gigante accende una lanterna: l'ombra di {A} si stira fino a casa e non vuole più uscire."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa brillare {A} come una lampadina: un sorso di ombra e la luce si spegne a dovere.",
     "La strega chiama mille corvi su {A}: un sorso di ombra, i corvi non vedono più nessuno e se ne vanno."
    ],
    "perde": [
     "La strega gonfia i capelli di {A}: l'ombra li appiattisce, poi la boccetta si perde nel buio."
    ],
    "ferito": [
     "La strega fa fischiare le ginocchia di {A}: nell'ombra tacciono, ma resta un freddo da cantina."
    ],
    "male": [
     "La strega fa i dispetti a {A}: l'ombra scappa a casa, ci si chiude dentro e la caccia finisce."
    ]
   }
  },
  "Pozione della Tempesta": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante si sdraia sul passo: {A} stappa vento e pioggia e lui corre in grotta a ripararsi.",
     "Il gigante dorme: la tempesta di {A} gli porta via la coperta e lui la rincorre giù per la valle."
    ],
    "perde": [
     "Il gigante adora i temporali: si prende la boccetta di {A} e la scuote davanti alla finestra."
    ],
    "ferito": [
     "Il gigante blocca il passo: il vento di {A} lo sposta, ma un ramo vola e lascia un bozzo in fronte."
    ],
    "male": [
     "La tempesta di {A} è troppo forte: ombrelli per aria e tutti a casa, pure il gigante."
    ]
   },
   "fattura": {
    "ok": [
     "La strega appiccica a {A} una nuvola di zanzare: un soffio di tempesta le spazza via tutte.",
     "La strega fa crescere un cappello a cono in testa a {A}: la tempesta lo strappa e lo porta in cielo."
    ],
    "perde": [
     "La strega lega fiocchi ai capelli di {A}: il vento li sfila, e sfila pure la boccetta."
    ],
    "ferito": [
     "La strega fa starnazzare {A}: il tuono copre il verso, ma restano le orecchie che fischiano."
    ],
    "male": [
     "La strega risponde con un temporale suo: in mezzo a due bufere {A} vola fino al camino di casa."
    ]
   }
  },
  "Pozione dell'Unicorno": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra la strada, scontroso: {A} beve, spunta un corno d'oro e lui chiede di accarezzarlo.",
     "Il gigante ha perso la pecora: il corno da unicorno di {A} la indica come una bussola. ¦ E brilla pure."
    ],
    "perde": [
     "Il gigante colleziona cose magiche: mette la boccetta di {A} sulla mensola, tra un corno e un dado."
    ],
    "ferito": [
     "{A} beve e il corno spunta storto sul naso: il gigante ride e si scansa, ma che prurito!"
    ],
    "male": [
     "Il gigante vuole un unicorno da giardino: {A} galoppa via fino al villaggio senza guardare indietro."
    ]
   },
   "fattura": {
    "ok": [
     "La strega copre {A} di verruche: un sorso di unicorno e la pelle torna liscia, con un bagliore.",
     "La strega rende la voce di {A} un gracidio: l'unicorno ci mette la magia buona e torna un bel canto."
    ],
    "perde": [
     "La strega spegne i colori a {A}: l'unicorno li riaccende, ma la boccetta vola via nitrendo."
    ],
    "ferito": [
     "La strega fa starnazzare {A}: l'unicorno guarisce tutto, ma resta un singhiozzo color arcobaleno."
    ],
    "male": [
     "La strega fa incrociare gli occhi a {A}: spunta pure un corno e si corre a casa a farlo vedere. Fine."
    ]
   }
  },
  "Pozione dell'Oro": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante chiede il pedaggio a manciate: {A} trasforma in oro un sasso e lui fa strada cantando.",
     "Il gigante conta i sassi sul passo: {A} ne indora uno lontano, lui corre a lucidarlo. ¦ Din."
    ],
    "perde": [
     "Il gigante vuole un dente d'oro: si versa la boccetta di {A} in bocca e sorride a tutti."
    ],
    "ferito": [
     "Il gigante blocca il passo: {A} indora il suo naso, lui ringrazia con un abbraccio che stritola."
    ],
    "male": [
     "Il gigante vuole tutte le pentole d'oro: {A} le indora fino a sera, poi saluta e va a cena a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa grigi i capelli di {A}: un goccio d'oro e ritornano biondi come il grano. ¦ Molto chic.",
     "La strega fa ragliare {A}: la pozione dell'oro dà una voce d'argento, meglio di prima."
    ],
    "perde": [
     "La strega lega {A} con una catena: l'oro la rende molle come pasta, ma la strega si tiene la boccetta."
    ],
    "ferito": [
     "La strega mette a {A} scarpe di piombo: l'oro le rende belle, non leggere, e spuntano vesciche."
    ],
    "male": [
     "La strega fa diventare d'oro i calzoni di {A}: non si cammina più, e si torna a casa a cambiarli."
    ]
   }
  },
  "Pozione del Gufo Saggio": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo con un indovinello: {A} beve e risponde pure alla domanda dopo. Si passa.",
     "Il gigante ha mal di testa a forza di pensare: {A} beve e consiglia un pisolino. Lui obbedisce. ¦ Uhu."
    ],
    "perde": [
     "Il gigante vuole diventare sapiente: si scola la boccetta di {A} e va a contare le stelle."
    ],
    "ferito": [
     "Il gigante fa la guardia: il gufo suggerisce la via, ma a {A} il collo continua a girare all'indietro."
    ],
    "male": [
     "Il gigante chiede consiglio: {A} beve, spiega che il tesoro non serve, si convince e torna al nido di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa dire a {A} solo sciocchezze: un sorso di saggezza e le frasi tornano sensate. ¦ Uhu.",
     "La strega fa dimenticare a {A} le tabelline: il gufo saggio le rimette in testa, pure quella del sette."
    ],
    "perde": [
     "La strega confonde la destra e la sinistra di {A}: il gufo rimedia e si porta via la boccetta."
    ],
    "ferito": [
     "La strega fa camminare {A} in tondo: il gufo trova l'uscita, ma restano due occhiaie da civetta."
    ],
    "male": [
     "La strega fa saltellare {A}: il gufo consiglia saggiamente di stare a casa, e l'idea vince."
    ]
   }
  },
  "Pozione del Vento": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo con un cappellone: {A} stappa il vento e lui corre dietro al cappello.",
     "Il gigante gira le girandole sul passo: {A} soffia una folata, lui ne costruisce cento e si sposta."
    ],
    "perde": [
     "Il gigante vuole far volare l'aquilone: prende la boccetta di vento di {A} e corre in cima al monte."
    ],
    "ferito": [
     "Il vento strappa un calzettone al gigante, che finisce sul naso di {A}: starnuti a ripetizione."
    ],
    "male": [
     "Il gigante sfrutta il vento per il mulino: {A} gira con le pale fino a sera e torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega incolla una piuma al naso di {A}: un soffio di vento e la piuma vola in un altro regno.",
     "La strega fa girare attorno a {A} uno sciame di foglie parlanti: il vento le porta a fare due chiacchiere."
    ],
    "perde": [
     "La strega posa un mantello pesante su {A}: il vento lo solleva, ma se ne va anche la boccetta."
    ],
    "ferito": [
     "La strega fa prudere gli occhi di {A}: il vento li rinfresca, ma resta un bel torcicollo."
    ],
    "male": [
     "La strega soffia contro il vento di {A}, che vola sul tetto del fienile di casa e ci resta."
    ]
   }
  },
  "Pozione dello Scudo": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante lancia sassi sul passo: {A} beve, i sassi rimbalzano sullo scudo magico e lui si stanca.",
     "Il gigante starnutisce tempeste: dietro lo scudo magico {A} cammina tra le folate e saluta. ¦ Salute."
    ],
    "perde": [
     "Il gigante vuole uno specchio: versa la boccetta di {A} su una roccia, la fa luccicare e si ammira."
    ],
    "ferito": [
     "Il gigante dà un buffetto allo scudo di {A}: regge, ma il contraccolpo lascia il braccio molle."
    ],
    "male": [
     "Lo scudo di {A} è così largo che non passa tra le rocce: non resta che rotolarlo fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega lancia bolle stregate su {A}: lo scudo le fa rimbalzare tutte sul suo cappello. Fine fattura.",
     "La strega punta il dito storto su {A}: con lo scudo il raggio torna indietro e il dito torna dritto."
    ],
    "perde": [
     "La strega fa prudere il naso di {A}: lo scudo la respinge, ma poi la boccetta cade nel pozzo."
    ],
    "ferito": [
     "La strega colpisce {A} con un raggio viola: lo scudo ne devia quasi tutto, resta un mignolo viola."
    ],
    "male": [
     "La strega soffia forte su {A}: dentro lo scudo tondo si rotola a valle come una botte, fino a casa."
    ]
   }
  },
  "Pozione dell'Ipnosi": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} dondola la boccetta, lui fissa e poi cammina da pecora fino al prato.",
     "Il gigante fa il severo: con l'ipnosi {A} gli suggerisce di ridere e lui ride finché lascia la via."
    ],
    "perde": [
     "Il gigante, ipnotizzato, si tiene la boccetta di {A} come orologio da taschino e va via."
    ],
    "ferito": [
     "Il gigante, ipnotizzato, cammina a occhi chiusi e va a sbattere contro il naso di {A}. ¦ Toc."
    ],
    "male": [
     "{A} dondola la boccetta, si ipnotizza da sé e torna al villaggio credendosi un gallo."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa fare a {A} la danza del pollo: l'ipnosi ricorda alle gambe che sono gambe.",
     "La strega fa dire a {A} «miao»: allo specchio l'ipnosi ripete «niente gatto» e la voce torna."
    ],
    "perde": [
     "La strega lancia un incantesimo a occhi storti: l'ipnosi lo annulla, ma alla strega resta la boccetta di {A}."
    ],
    "ferito": [
     "La strega fa ballare la testa di {A}: l'ipnosi la ferma, ma resta lo sguardo un po' imbambolato."
    ],
    "male": [
     "La strega fissa {A} nella boccetta che dondola e dice «casa»: ci si va canticchiando."
    ]
   }
  },
  "Pozione del Terremoto": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante dorme sul passo: {A} beve, pesta un piede, la terra balla e lui rotola di lato. ¦ Ronf.",
     "Il gigante gioca a carte e non si sposta: un terremotino di {A} mischia il mazzo e lui corre a contarlo."
    ],
    "perde": [
     "Il gigante adora dondolare: si prende la boccetta di {A} per far ballare la sua montagna come una culla."
    ],
    "ferito": [
     "Il gigante sbarra il passo: il terremoto lo sposta, ma un sassolino lascia a {A} un bernoccolo."
    ],
    "male": [
     "Il gigante ride per il tremolio e vuole il bis: a furia di scosse {A} rotola giù fino al villaggio."
    ]
   },
   "fattura": {
    "ok": [
     "La strega incolla a {A} un cappello stregato: una scossa al suolo e il cappello salta in aria.",
     "La strega fa sonnecchiare {A}: il terremoto sveglia tutto, pure la strega, che cade dalla sedia."
    ],
    "perde": [
     "La strega lega {A} con fili magici: la scossa li spezza, ma la boccetta finisce in una crepa."
    ],
    "ferito": [
     "La strega fa impigliare {A} in un roveto: la scossa lo scioglie, ma resta un tremolio alle gambe."
    ],
    "male": [
     "La strega manda {A} a zonzo: il terremoto apre un fosso davanti, l'unica strada è verso casa."
    ]
   }
  },
  "Pozione dei Sette Desideri": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} desidera una torta per lui, e lui siede da un lato a mangiarla.",
     "Il gigante ha perso il calzino fortunato: {A} lo desidera indietro, ecco il calzino, e il passo si apre."
    ],
    "perde": [
     "Il gigante chiede se può provarci: {A} gli passa la boccetta e lui usa gli altri sei per i suoi."
    ],
    "ferito": [
     "Il gigante si sposta come desiderato, ma lancia una ciabatta e sulla testa di {A} spunta un bozzo."
    ],
    "male": [
     "{A} desidera un bel letto morbido, e lo trova subito: nella propria casa. La caccia finisce lì."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa crescere orecchie da coniglio a {A}: basta desiderare orecchie normali, ed eccole.",
     "La strega fa piovere cipolle su {A}: un desiderio e diventano confetti. La strega mastica amaro."
    ],
    "perde": [
     "La strega fa sbuffare {A} fumo: il primo desiderio rimedia, gli altri sei se li prende lei."
    ],
    "ferito": [
     "La strega fa parlare {A} a sillabe: il desiderio aggiusta quasi tutto, resta la «ci» che fischia."
    ],
    "male": [
     "La strega suggerisce di desiderare una zuppa calda di casa: {A} ci casca e si ritrova a tavola."
    ]
   }
  },
  "Pozione della Luna Piena": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} stappa, spunta la luna, lui la crede formaggio e sale a cercarla.",
     "Il gigante ha paura del buio: la luna piena nella boccetta di {A} illumina il passo e lui si sposta."
    ],
    "perde": [
     "Il gigante sogna la luna: appende la boccetta di {A} sopra il suo letto e la saluta ogni sera."
    ],
    "ferito": [
     "Il gigante guarda la luna a bocca aperta, indietreggia e pesta l'alluce di {A}."
    ],
    "male": [
     "La luna piena fa ululare il gigante tutta la notte: {A} non resiste e torna a dormire a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega spegne il sorriso di {A}: sotto la luna piena spunta una serenata e il sorriso torna.",
     "La strega fa addormentare {A} di giorno: la luna piena porta una notte lampo e al mattino tutto è a posto."
    ],
    "perde": [
     "La strega toglie a {A} il colorito: la luna lo restituisce, poi la boccetta vola in cielo."
    ],
    "ferito": [
     "La strega fa parlare {A} sottovoce: la luna rimedia, ma parte un singhiozzo che ulula."
    ],
    "male": [
     "La strega chiude {A} in un sogno: con la luna piena si sogna il letto di casa, e ci si va."
    ]
   }
  },
  "Pozione dell'Agilità": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante agita le braccia sul passo: {A} schiva ogni manata a saltelli e gli passa sotto il gomito.",
     "Il gigante dorme con un piede su e uno giù: {A} attraversa saltando da dito a dito, come un gatto."
    ],
    "perde": [
     "Il gigante vuole fare l'acrobata: si prende la boccetta di {A} e va a fare la verticale sulla vetta."
    ],
    "ferito": [
     "Il gigante blocca il passo: {A} fa una capriola sopra il suo braccio e atterra su una caviglia."
    ],
    "male": [
     "{A} salta il gigante con tanta agilità che fa un triplo salto fino a casa, applausi compresi."
    ]
   },
   "fattura": {
    "ok": [
     "La strega lancia lacci stregati a {A}: agile come una lontra, ci sguscia in mezzo e si libera.",
     "La strega fa piovere bucce di banana attorno a {A}: l'agilità le evita tutte, e scivola la strega."
    ],
    "perde": [
     "La strega incolla le ginocchia di {A}: l'agilità le slega, ma la boccetta sfugge tra le gambe."
    ],
    "ferito": [
     "La strega annoda le braccia di {A} come spaghetti: l'agilità le scioglie, un gomito resta lento."
    ],
    "male": [
     "La strega fa fare a {A} salti a molla: ci si allontana troppo e si atterra nel giardino di casa."
    ]
   }
  },
  "Pozione Sciogli-Fatture": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante è di pietra per un incantesimo e sbarra il passo: {A} lo scioglie e lui corre a sgranchirsi.",
     "Una fattura fa ballare il gigante sul passo: {A} gli versa una goccia e lui crolla su una roccia."
    ],
    "perde": [
     "Il gigante ha una fattura al naso: {A} gli versa tutta la boccetta, lui respira e saluta."
    ],
    "ferito": [
     "Il gigante si scioglie di colpo e cade in avanti: la sua nasata lascia a {A} un bel bernoccolo."
    ],
    "male": [
     "Liberato dalla fattura, il gigante vuole raccontare cent'anni di sonno: {A} scappa verso casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega lega a {A} una catena di carta stregata: una goccia e gli anelli si sfaldano tutti.",
     "La strega mette a {A} le orecchie di coniglio: la pozione le scioglie come zucchero in un tè. ¦ Puf."
    ],
    "perde": [
     "La strega fa parlare {A} al contrario: la pozione rimedia fino all'ultima goccia. Boccetta finita."
    ],
    "ferito": [
     "La strega intreccia sette fatture su {A}: la pozione ne scioglie sei, resta un singhiozzino."
    ],
    "male": [
     "La strega scioglie anche la pozione: senza rimedio {A} se ne torna a casa, a farsi coccolare."
    ]
   }
  },
  "Pozione del Ruggito": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante gioca a fare l'orco: {A} ruggisce così forte che lui si nasconde dietro un abete.",
     "Il gigante dorme come un sasso: un ruggito di {A} e lui corre a chiudere il gatto in casa."
    ],
    "perde": [
     "Il gigante vuole ruggire ai nipotini: prende la boccetta di {A} e va a fare il leone."
    ],
    "ferito": [
     "Il gigante sbarra la via: {A} ruggisce, lui fa un salto e la scossa fa battere i denti."
    ],
    "male": [
     "Il ruggito di {A} sveglia un leone di pietra che vuole giocare: si va al villaggio e ci si resta."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa uscire squittii da {A}: un ruggito li copre e la strega scappa via sulla scopa.",
     "La strega chiude {A} in una ragnatela magica: un ruggito e i fili si staccano da soli."
    ],
    "perde": [
     "La strega fa belare {A}: il ruggito scaccia la pecora, ma la boccetta rotola giù per la collina."
    ],
    "ferito": [
     "La strega mette a {A} un cappello stretto: col ruggito salta via, ma la voce resta roca."
    ],
    "male": [
     "La strega tira fuori una gabbia per leoni: {A}, per non entrarci, ripara di corsa a casa."
    ]
   }
  },
  "Pozione della Calamita": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} beve, diventa calamita e gli sfila l'elmo di ferro, che lui rincorre.",
     "Il gigante ha perso le chiavi: {A}, calamita vivente, gliele ripesca tra i sassi e lui fa strada."
    ],
    "perde": [
     "Il gigante vuole raccogliere i suoi chiodi: si tiene la boccetta calamitata di {A} in tasca."
    ],
    "ferito": [
     "Il gigante dorme: la pozione richiama tutte le sue forchette sul sedere di {A}."
    ],
    "male": [
     "La calamita di {A} attira la carriola del gigante: ci si finisce dentro e si scende filati fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa volare via le scarpe di {A}: un sorso di calamita e i chiodi le richiamano ai piedi.",
     "La strega fa sparire l'anello di {A}: la calamita lo richiama, insieme al cucchiaino della strega."
    ],
    "perde": [
     "La strega attacca a {A} un campanello: la calamita lo stacca, ma ci resta appiccicata la boccetta."
    ],
    "ferito": [
     "La strega nasconde i bottoni di {A}: la calamita li richiama, insieme a tre pentole sulla schiena."
    ],
    "male": [
     "La strega spinge {A} avanti senza freni: la calamita tira indietro, fino al cancello di casa."
    ]
   }
  },
  "Pozione Rimpicciolente": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} si fa formica e gli passa sotto il mignolo.",
     "Il gigante gioca a nascondino sul passo: {A} rimpicciolisce e lui cerca fino a sera dietro i monti."
    ],
    "perde": [
     "Il gigante sbarra il passo: {A} passa da formica, ma la boccetta, ancora grande, resta sul sentiero."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A} passa da formica e torna grande sotto il suo piede. ¦ Ahia."
    ],
    "male": [
     "Il gigante spazza il sentiero: {A}, formica, vola dalla paletta fino in piazza al villaggio."
    ]
   },
   "fattura": {
    "ok": [
     "La strega dà a {A} un naso lungo un metro: un sorso, il naso rimpicciolisce e torna grazioso.",
     "La strega fa crescere i piedi di {A} come canoe: un sorso e tornano al numero di sempre."
    ],
    "perde": [
     "La strega gonfia la testa di {A}: la pozione la sgonfia, ma la boccetta rimpicciolisce e sparisce."
    ],
    "ferito": [
     "La strega fa crescere le orecchie di {A}: la pozione ne riporta una piccola. L'altra resta una vela."
    ],
    "male": [
     "La strega fa diventare {A} enorme: la pozione esagera e si torna a casa nella tasca di un contadino."
    ]
   }
  },
  "Pozione dei Capelli Lunghi": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} beve, intreccia i capelli in una scala e ci sale per scavalcarlo.",
     "Il gigante gioca a saltare la corda: {A} presta la treccia lunghissima e lui si sposta a fare i salti."
    ],
    "perde": [
     "Il gigante cerca la pecora: {A} presta la boccetta e lui, con la nuova chioma, se la tiene."
    ],
    "ferito": [
     "Il gigante blocca il passo: tira la treccia lanciata come fune e scricchiola il collo di {A}."
    ],
    "male": [
     "Il gigante afferra la chioma di {A} e la lega a un pino: per liberarsi ci vuole un giorno. Poi a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega dà a {A} orecchie da asino: i capelli lunghi le coprono, e senza vederle la fattura si offende.",
     "La strega ha pelato {A} con un soffio: un sorso e torna in testa una chioma da fiaba."
    ],
    "perde": [
     "La strega fa crescere a {A} un naso lunghissimo: i capelli ci si annodano e la boccetta finisce nel nodo."
    ],
    "ferito": [
     "La strega ha fatto diventare verdi i capelli di {A}: la pozione ne fa crescere di nuovi, a chiazze."
    ],
    "male": [
     "La strega lancia il solletico a {A}: i capelli lunghi lo peggiorano e si rientra a casa ridendo."
    ]
   }
  },
  "Pozione per Parlare coi Gatti": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha un gatto sdraiato sul passo: {A} gli chiede in gattese di spostarsi e il gigante lo segue.",
     "Il gigante cerca la pecora: {A} chiede a un gatto, che risponde «dietro il tuo sedere». Il gigante si alza."
    ],
    "perde": [
     "Il gigante vuole capire il suo gatto: il micio rovescia la boccetta di {A} e se la lecca fino in fondo."
    ],
    "ferito": [
     "Il gigante dorme col suo gatto: il micio, offeso dal miagolio, lascia tre graffi sul naso di {A}."
    ],
    "male": [
     "Il gatto del gigante dice a {A} «lascia perdere il drago»: in gattese suona saggio e si ubbidisce."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa miagolare {A}: il gatto nero, interpellato, svela che basta un bacino sul muso. Funziona.",
     "La strega fa fare le fusa a {A}: un gatto insegna a smettere con un bello sbadiglio. Fatto."
    ],
    "perde": [
     "La strega fa miagolare {A}: il gatto della strega svela l'antidoto in cambio della boccetta."
    ],
    "ferito": [
     "La strega mette a {A} i baffi da gatto: un gatto spiega come toglierli, tranne uno. ¦ Il più lungo."
    ],
    "male": [
     "La strega fa graffiare i divani a {A}: i gatti della valle vogliono lezioni e la caccia finisce lì."
    ]
   }
  },
  "Pozione del Buonumore": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha la luna storta e chiude il passo: {A} gli versa il buonumore e lui fischietta e si sposta.",
     "Il gigante dorme col broncio: {A} gli mette il buonumore nell'orecchio e lui offre un passaggio."
    ],
    "perde": [
     "Il gigante cerca la pecora e piange: si beve il buonumore di {A} fino in fondo e ride senza pecora."
    ],
    "ferito": [
     "Il gigante beve il buonumore e fa il solletico a {A} finché le costole chiedono pietà."
    ],
    "male": [
     "Il gigante beve il buonumore e organizza una festa di paese: {A} balla tutta la notte e torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa piangere {A} a fontana: un sorso di buonumore e la fattura si annoia e se ne va.",
     "La strega mette a {A} un muso lungo fino ai piedi: un goccio e torna un sorriso da orecchio a orecchio."
    ],
    "perde": [
     "La strega dà a {A} il broncio stregato: il buonumore lo scioglie, ma la strega ruba la boccetta."
    ],
    "ferito": [
     "La strega fa lamentare {A} di tutto: la pozione cura quasi, ma ogni tanto scappa un «uffa, che piedi»."
    ],
    "male": [
     "La strega fa venire il malumore a {A}: la pozione lo trasforma in voglia di un bagno caldo a casa."
    ]
   }
  },
  "Pozione Trasforma-Ranocchi": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo col pisolino: {A} gli versa la pozione e lui diventa un ranocchio che salta via.",
     "Il gigante vuole giocare a tutti i costi: {A} lo fa ranocchio e lo posa nello stagno, felicissimo."
    ],
    "perde": [
     "Il gigante rovescia la pozione di {A} sui sassi: saltano via mille ranocchi e non ne resta una goccia."
    ],
    "ferito": [
     "Il gigante sbarra il passo: {A} lo fa ranocchio e quello salta in faccia a chi l'ha stregato. ¦ Ciac."
    ],
    "male": [
     "Il gigante è troppo grosso: {A} si schizza per sbaglio e ritorna al villaggio a saltelli. Cra."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa crescere a {A} i baffi a manubrio: diventa ranocchio un attimo e i baffi non ci sono più.",
     "La strega mette a {A} corna di capra: un attimo da ranocchio e al ritorno le corna sono sparite."
    ],
    "perde": [
     "La strega riempie {A} di brufoli: un tuffo da ranocchio li toglie, ma la boccetta resta nello stagno."
    ],
    "ferito": [
     "La strega fa crescere la coda a {A}: il giro da ranocchio la toglie, ma resta un «cra» in gola."
    ],
    "male": [
     "La strega tinge {A} di verde: allora tanto vale fare il ranocchio, con casa nello stagno del paese."
    ]
   }
  },
  "Pozione della Voce Grossa": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} beve e urla «sveglia!» come una tromba. Lui scatta in piedi e fugge.",
     "Il gigante gioca a fare il prepotente: {A} risponde con un vocione da orco e lui chiede scusa."
    ],
    "perde": [
     "Il gigante vuole cantare da basso: si prende la voce grossa di {A}, boccetta compresa. Passo libero."
    ],
    "ferito": [
     "Il gigante blocca il passo: {A} urla «largo!», l'eco torna indietro e lascia le orecchie fischianti."
    ],
    "male": [
     "Il gigante cerca la pecora: {A} bela col vocione e lui si porta a casa «la pecorona». Fine."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa parlare {A} in squittii: un sorso, un vocione da tuono, e la fattura scappa sotto il letto.",
     "La strega lancia il singhiozzo a {A}: un urlo tremendo di voce grossa e il singhiozzo si spaventa."
    ],
    "perde": [
     "La strega fa miagolare {A}: con la voce grossa si ruggisce, ma la boccetta vibra via in mille pezzi."
    ],
    "ferito": [
     "La strega mette a {A} una voce sottile: la pozione la ingrossa, ma ogni tanto torna il pigolio."
    ],
    "male": [
     "La strega fa sussurrare {A}: con la voce grossa si chiama la mamma, e la mamma risponde «a tavola!»."
    ]
   }
  },
  "Pozione che Brilla": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} brilla come il sole e lui, credendo che sia mattina, si alza e va.",
     "Il gigante cerca la pecora di notte: {A} brilla come una lanterna e gliela fa trovare nel burrone."
    ],
    "perde": [
     "Il gigante vuole una lampada da comodino: si appende al naso la boccetta di {A} e russa beato. Buonanotte."
    ],
    "ferito": [
     "Il gigante raccoglie stelle: {A} brilla troppo e si prende un pizzicotto da livido."
    ],
    "male": [
     "Il gigante fa di {A} il lampadario: a mezzanotte la luce finisce e si scende in paese a tentoni."
    ]
   },
   "fattura": {
    "ok": [
     "La strega avvolge {A} in un buio nero: la pozione fa brillare da capo a piedi e il buio scappa.",
     "La strega fa sparire il naso di {A} nell'ombra: un sorso e brilla il naso, che ritorna subito in vista."
    ],
    "perde": [
     "La strega spegne le candele attorno a {A}: la pozione fa luce, poi un pipistrello ruba la boccetta."
    ],
    "ferito": [
     "La strega fa sparire le mani di {A}: la pozione le illumina e tornano, ma restano accese le orecchie."
    ],
    "male": [
     "La strega fa perdere la bussola a {A}: la pozione brilla appena quanto serve a ritrovare casa."
    ]
   }
  },
  "Colla Magica": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante si gratta la testa sul passo: {A} mette una goccia di colla, la mano resta lì. Si passa sotto.",
     "Il gigante dorme: {A} incolla i suoi lacci tra loro. Al risveglio deve saltellare a slacciarsi, e si passa."
    ],
    "perde": [
     "Il gigante gioca con la colla: si impiastriccia e la boccetta di {A} gli resta appiccicata."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A} incolla il suo stivale al suolo, ma si appiccica anche una manica."
    ],
    "male": [
     "Il gigante sbarra il passo: {A} rovescia la colla, ci finisce dentro e per scollarsi va alla vasca di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa staccare a {A} le orecchie, che volano via: una goccia di colla e tornano al loro posto.",
     "La strega fa parlare {A} senza fine: un dito di colla sulle labbra, e tace finché la fattura si stufa."
    ],
    "perde": [
     "La strega fa saltare i bottoni di {A}: la colla li riattacca, ma la boccetta resta incollata al tavolo."
    ],
    "ferito": [
     "La strega stacca il naso a {A}: la colla lo riattacca, ma un po' di traverso."
    ],
    "male": [
     "La strega fa volar via le scarpe di {A}: se ne incolla una al piede e quella corre a casa, piede compreso."
    ]
   }
  },
  "Pozione dei Salti": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} beve e lo scavalca con un salto da grillo. ¦ Lui neanche se ne accorge.",
     "Il gigante gioca a saltare la corda sul passo: {A} salta più in alto, vince e ottiene la strada."
    ],
    "perde": [
     "Il gigante sventola la boccetta per gioco, la pozione schizza su di lui e {A} lo vede saltare via."
    ],
    "ferito": [
     "Il gigante sbarra il passo: {A} lo salta, ma calcola male e sbatte la testa su una nuvola dura."
    ],
    "male": [
     "Il gigante si annoia: per stupirlo {A} salta così in alto che atterra nel cortile di casa. Fine."
    ]
   },
   "fattura": {
    "ok": [
     "La strega incolla le scarpe di {A} al terreno: un salto da canguro e le scarpe si staccano.",
     "La strega fa strisciare {A} come una lumaca: un sorso e si salta verso il cielo come una rana."
    ],
    "perde": [
     "La strega inchioda {A} a terra: il salto libera tutto, ma la boccetta salta nel cappello della strega."
    ],
    "ferito": [
     "La strega attacca {A} a un ramo: il salto strappa tutto, compreso il fondo dei calzoni."
    ],
    "male": [
     "La strega rende {A} pesante come un sacco: un salto solo sfonda il pavimento di casa e lì si resta."
    ]
   }
  },
  "Zuppa della Strega": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha fame e blocca il passo: la zuppa della strega offerta da {A} lo fa dormire a pancia piena.",
     "Il gigante si annoia: con la zuppa la pancia gli suona, lui balla fino a valle e {A} passa."
    ],
    "perde": [
     "Il gigante sente l'odore, si beve la zuppa di {A} e si lecca pure la boccetta. Poi si sposta."
    ],
    "ferito": [
     "Il gigante dorme: la zuppa sul naso lo fa sbuffare così forte che il mantello di {A} vola via."
    ],
    "male": [
     "Il gigante assaggia la zuppa e chiede a {A} il bis: tocca tornare a casa a rifarla. Caccia finita."
    ]
   },
   "fattura": {
    "ok": [
     "La strega dà a {A} la voce da gallina: un sorso della sua stessa zuppa e torna la voce di sempre.",
     "La strega fa spuntare le corna a {A}: la zuppa sa di calzino così forte che le corna scappano."
    ],
    "perde": [
     "La strega fa starnutire {A}: la zuppa calma il naso, ma la strega si riprende ricetta e boccetta."
    ],
    "ferito": [
     "La strega fa parlare {A} con la lisca: la zuppa la toglie, ma lascia in bocca un sapore di rana."
    ],
    "male": [
     "La strega dà a {A} il naso di patata: la zuppa lo peggiora in cipolla. Meglio tornare a casa."
    ]
   }
  },
  "Pozione Puzzolente": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sta di traverso sul passo: {A} stappa la puzza e lui scappa tappandosi il nasone.",
     "Il gigante russa forte: {A} gli mette la pozione sotto il naso, lui sogna formaggio e rotola via."
    ],
    "perde": [
     "Il gigante adora il formaggio marcio: si infila in tasca la pozione di {A} e saluta."
    ],
    "ferito": [
     "Il gigante sbarra il passo: {A} stappa la puzza, il vento gira e a casa non vorranno più un abbraccio."
    ],
    "male": [
     "Il gigante scaglia {A} lontano per non sentire la puzza: atterraggio nel letame di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa innamorare di {A} tutte le capre del bosco: una puzza di formaggio e scappano tutte.",
     "La strega attacca a {A} un fantasma baciatore: un soffio di puzza e il fantasma si tappa il naso e vola via."
    ],
    "perde": [
     "La strega manda api su {A}: la puzza le scaccia, ma nella fuga la boccetta si rovescia tutta."
    ],
    "ferito": [
     "La strega fa innamorare un caprone di {A}: la puzza lo scaccia, ma l'odore resta nei capelli."
    ],
    "male": [
     "La strega chiama mosche su {A}: la puzza ne chiama il doppio e tocca rientrare a fare il bagno."
    ]
   }
  },
  "Pozione Fai-Crescere-le-Piante": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} versa la pozione, un fagiolo cresce sotto di lui e lo solleva. Si passa.",
     "Il gigante fa il muso perché ha i monti spogli: {A} gli fa crescere un giardino e lui va ad annusarlo."
    ],
    "perde": [
     "Il gigante cerca fiori per la sua pecora: usa per il suo orto l'intera boccetta di {A}."
    ],
    "ferito": [
     "Il gigante blocca il passo: {A} fa crescere rovi per farlo scappare, e se li ritrova tutti nelle calze."
    ],
    "male": [
     "Il gigante gioca a nascondino: {A} fa crescere un bosco, ci si perde e ne esce dietro casa propria."
    ]
   },
   "fattura": {
    "ok": [
     "La strega lega le dita di {A} con rovi stregati: la pozione li fa fiorire e si sciolgono.",
     "La strega fa ragliare {A}: spunta una carota gigante, la si sgranocchia e il raglio passa."
    ],
    "perde": [
     "La strega lega {A} con una corda stregata: un'edera la scioglie, ma la boccetta resta tra le foglie."
    ],
    "ferito": [
     "La strega fa crescere i funghi in testa a {A}: la pozione li fa fiorire e il cappello non entra più."
    ],
    "male": [
     "La strega pianta un seme nell'orecchio di {A}: cresce un alberello, e va annaffiato a casa."
    ]
   }
  },
  "Pozione della Danza": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo annoiato: {A} beve, balla il valzer e lui si alza a ballare, liberando la via.",
     "Il gigante dorme di traverso: {A} gli balla la tarantella nell'orecchio e lui rotola via nel sonno."
    ],
    "perde": [
     "Il gigante balla col sasso, pesta la boccetta di {A} e la riduce in briciole. ¦ Olé."
    ],
    "ferito": [
     "Il gigante sbarra il passo: {A} lo fa ballare e lui pesta l'alluce di chi l'ha invitato. ¦ Ahia."
    ],
    "male": [
     "Il gigante vuole imparare il tango e assume {A}: lezioni a oltranza e niente drago."
    ]
   },
   "fattura": {
    "ok": [
     "La strega trasforma {A} in una statua rigida: un sorso di danza e le braccia si sciolgono in tango.",
     "La strega fa singhiozzare {A}: la danza è così veloce che il singhiozzo perde il passo e se ne va."
    ],
    "perde": [
     "La strega incolla i gomiti di {A} ai fianchi: la danza li libera, ma la boccetta vola in un fosso."
    ],
    "ferito": [
     "La strega fa stare {A} come un palo: la danza scioglie tutto e la schiena resta annodata."
    ],
    "male": [
     "La strega fa ballare {A} senza musica: la pozione trova un'orchestra e si balla fino in paese."
    ]
   }
  },
  "Tè alle Erbe del Druido": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo tutto nervoso: {A} gli serve il tè del druido e lui sbadiglia, sereno, di lato.",
     "Il gigante dorme da tre giorni di traverso: {A} scalda il tè, lui lo annusa e va a cercare i biscotti."
    ],
    "perde": [
     "Il gigante vuole fare il tè tutti i pomeriggi: {A} gli lascia la boccetta e scappa."
    ],
    "ferito": [
     "Il gigante cerca la pecora col tè in mano: {A} lo urta e si scotta la punta delle dita."
    ],
    "male": [
     "Il gigante e {A} parlano di erbe fino a notte: poi si va a dormire a casa, senza tesoro."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa tremare {A} come una foglia: una tazza di tè del druido e torna la calma.",
     "La strega mette a {A} il singhiozzo: tè caldo a piccoli sorsi e l'incantesimo si scioglie con lo zucchero."
    ],
    "perde": [
     "La strega dà a {A} il broncio: il tè lo addolcisce, e la strega si beve il resto fino all'ultima goccia."
    ],
    "ferito": [
     "La strega fa parlare {A} troppo veloce: il tè rallenta le parole, ma la lingua resta scottata."
    ],
    "male": [
     "La strega fa venire il mal di testa a {A}: il tè calma, e calma tanto che si torna a casa a dormire."
    ]
   }
  },
  "Pozione delle Bolle": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo col broncio: {A} soffia bolle e lui le insegue giù per la valle ridendo.",
     "Il gigante vuole giocare: {A} chiude il suo nasone in una bolla e lui passa il pomeriggio a scoppiarla."
    ],
    "perde": [
     "Il gigante gonfia una bolla enorme con la boccetta di {A} dentro e la guarda volare tra le nuvole."
    ],
    "ferito": [
     "Il gigante gioca con le bolle di {A}: una scoppia e il sapone va negli occhi di chi soffia. ¦ Brucia."
    ],
    "male": [
     "Il gigante dorme: {A} soffia una bolla come una mongolfiera, ci resta dentro e vola fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega sporca di fuliggine {A} dalla testa ai piedi: la pozione fa mille bolle e lava tutto.",
     "La strega appiccica al naso di {A} una gomma magica: le bolle di sapone la gonfiano e la fanno saltare."
    ],
    "perde": [
     "La strega unge i capelli di {A}: le bolle lavano, ma la boccetta scivola di mano e scoppia."
    ],
    "ferito": [
     "La strega spalma colla sulle mani di {A}: le bolle la sciolgono, tranne tra le dita."
    ],
    "male": [
     "La strega chiude {A} in una bolla dispettosa che rotola fino al paese e ci resta: addio tesoro."
    ]
   }
  },
  "Pozione della Barba": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} beve e la barba lunghissima gli solletica il naso. Lui si gira di là.",
     "Il gigante gioca a tirare la fune coi viandanti: {A} offre la barba, lui tira e cade dal passo."
    ],
    "perde": [
     "Il gigante vuole la barba per fare il saggio: {A} gli dà la boccetta, lui se la versa sul mento e la tiene."
    ],
    "ferito": [
     "Il gigante cerca la pecora: la barba di {A} sembra lana e finisce tosata a ciocche irregolari."
    ],
    "male": [
     "Il gigante si innamora della barba di {A} e la vuole pettinare ogni sera: si scappa a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega ha fatto sparire il mento di {A}: la barba cresce e sotto ricompare il mento.",
     "La strega fa uscire bolle dal naso di {A}: la barba le scoppia tutte con le punte, e la fattura finisce."
    ],
    "perde": [
     "La strega fa parlare {A} a sbuffi: la barba glieli ferma, ma la strega si porta via la boccetta."
    ],
    "ferito": [
     "La strega fa tremare le ginocchia di {A}: la barba le lega strette, ma resta un nodo da pettinare."
    ],
    "male": [
     "La strega fa parlare {A} in rima: con quella barba da poeta si torna a declamare in paese."
    ]
   }
  },
  "Pozione Cambia-Colore": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante cerca la pecora rosa: {A} colora di rosa un cespuglio, lui lo abbraccia e lascia il passo.",
     "Il gigante blocca il passo: {A} dipinge di blu il suo naso e lui corre al lago a guardarsi."
    ],
    "perde": [
     "Il gigante vuole diventare giallo: si rovescia in testa la boccetta di {A} e corre a farsi ammirare."
    ],
    "ferito": [
     "Il gigante dorme: {A} gli dipinge le righe, sbaglia mira e si ritrova il viso viola."
    ],
    "male": [
     "Il gigante vuole la casa a pois: {A} va a casa a prendere i pennelli e non riparte più."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa venire a {A} macchie verdi: due gocce e la pelle torna del colore di prima.",
     "La strega tinge di rosso fuoco i capelli di {A}: un soffio di cambia-colore e tornano come erano."
    ],
    "perde": [
     "La strega colora {A} di blu puffo: la pozione corregge, poi la strega se la frega per tingere il gatto."
    ],
    "ferito": [
     "La strega colora di viola la faccia di {A}: la pozione aggiusta tutto, tranne il naso."
    ],
    "male": [
     "La strega fa {A} a scacchi: la pozione sbaglia tinta e si rientra in paese a quadretti."
    ]
   }
  },
  "Sciroppo contro la Tosse": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante tossisce e le frane chiudono il passo: {A} gli dà lo sciroppo e la montagna torna quieta.",
     "Il gigante dorme tossendo: {A} gli mette in bocca un cucchiaio di sciroppo e lui si gira sereno."
    ],
    "perde": [
     "Il gigante beve tutto lo sciroppo perché sa di fragola: {A} ha il passo libero, ma lo sciroppo è finito."
    ],
    "ferito": [
     "Il gigante cerca la pecora tossendo: un colpo di tosse spedisce {A} dentro un cespuglio di ortiche."
    ],
    "male": [
     "Il gigante tossisce a ogni passo di {A}: a forza di correnti d'aria si torna a valle e poi a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa venire a {A} una tosse che sputa rane: un cucchiaio di sciroppo e le rane smettono.",
     "La strega fa abbaiare {A} a ogni parola: lo sciroppo calma la gola e la fattura va a cuccia."
    ],
    "perde": [
     "La strega fa tossire bolle a {A}: lo sciroppo le ferma, ma la strega si porta la boccetta a letto."
    ],
    "ferito": [
     "La strega fa tossire coriandoli a {A}: lo sciroppo riduce la festa, ma ne resta uno nel naso."
    ],
    "male": [
     "La strega fa venire a {A} il raffreddore, che lo sciroppo non cura: si va a casa sotto le coperte."
    ]
   }
  },
  "Pozione della Pioggia": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} fa piovere sul suo naso e lui corre a ritirare le mutande stese.",
     "Il gigante ha l'orto secco e non lascia passare: {A} fa piovere sui suoi cavoli, lui ringrazia e apre."
    ],
    "perde": [
     "Il gigante ha i fiori secchi: {A} gli appende la boccetta di pioggia al balcone e va oltre."
    ],
    "ferito": [
     "Sotto la pioggia di {A} il gigante si scrolla come un cane e inzuppa pure chi l'ha chiamata."
    ],
    "male": [
     "Il gigante vuole pozzanghere per giocare: {A} ci salta dentro con lui fino a sera e addio drago."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa fumare la testa di {A}: una nuvoletta di pioggia e il fumo si spegne con un «fsss».",
     "La strega imbratta {A} di tinta stregata: una pioggia personale e scorre via tutto, pure l'incantesimo."
    ],
    "perde": [
     "La strega fa sognare {A} a occhi aperti: la pioggia sveglia, ma la boccetta finisce in una pozzanghera."
    ],
    "ferito": [
     "La strega copre di sabbia {A}: la pioggia lava, ma ora la nuvoletta segue ovunque."
    ],
    "male": [
     "La strega fa seccare {A} come una prugna: piove senza sosta e la corrente porta dritto a casa."
    ]
   }
  },
  "Pozione del Prurito": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} gli versa il prurito sui piedi e lui corre a grattarsi nel fiume.",
     "Il gigante gioca a stare immobile per bloccare il passo: {A} gli dà il prurito e lui scappa a grattarsi."
    ],
    "perde": [
     "Il gigante vuole fare uno scherzo al cugino: ruba la boccetta di {A} e corre da lui. Passo libero."
    ],
    "ferito": [
     "Il gigante blocca il passo: {A} gli lancia il prurito, ma il vento ne riporta indietro una nuvola."
    ],
    "male": [
     "Il gigante si gratta tanto da franare il sentiero: {A} non ha altra strada che quella di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa addormentare {A} in piedi: un goccio di prurito, ci si sveglia di colpo e l'incanto cade.",
     "La strega toglie la voce a {A}: il prurito fa scappare un gridolino, e dietro tutte le altre parole."
    ],
    "perde": [
     "La strega fa crescere a {A} una coda di topo: il prurito la fa cadere, ma la strega ruba la boccetta."
    ],
    "ferito": [
     "La strega fa russare {A} a occhi aperti: il prurito ferma il russare, ma ora si gratta un gomito."
    ],
    "male": [
     "La strega fa fare a {A} le bolle: il prurito le scoppia, ma è tale che bisogna fare il bagno a casa."
    ]
   }
  },
  "Pozione dell'Eco": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} urla «c'è la pecora!» e l'eco lo manda a cercarla in tre valli diverse.",
     "Il gigante si annoia: {A} beve l'eco e gioca con lui a botta e risposta, finché lui va dietro ai monti."
    ],
    "perde": [
     "Il gigante ama sentirsi ripetere: si ingoia l'eco di {A} e discute con sé stesso tutto il giorno."
    ],
    "ferito": [
     "Il gigante dorme: l'eco di {A} lo sveglia e lui tira un cuscino che schiaccia il naso a chi strilla."
    ],
    "male": [
     "Il gigante vuole un ripetitore di complimenti: {A} ripete «che bello» per un'ora e poi scappa a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega ruba la voce di {A}: un sorso di eco, il bisbiglio rimbalza e torna forte come un tuono.",
     "La strega fa parlare {A} sottovoce: l'eco moltiplica tutto e la strega scappa per il frastuono."
    ],
    "perde": [
     "La strega zittisce {A}: l'eco ridà la voce, ma la boccetta si ripete da sola e la strega la acciuffa."
    ],
    "ferito": [
     "La strega mette il silenziatore a {A}: la voce torna, ma tripla. Adesso tutto si sente tre volte."
    ],
    "male": [
     "La strega lascia a {A} un solo «cra»: l'eco lo ripete mille volte e si rientra con le mani sulle orecchie."
    ]
   }
  },
  "Pozione della Memoria": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha dimenticato dove lasciò la pecora e blocca il passo: {A} beve, ricorda dov'è e gliela indica.",
     "Il gigante dorme: {A} beve e ricorda la sua ninna nanna preferita, la canta e lui si gira dall'altra."
    ],
    "perde": [
     "Il gigante scorda sempre il compleanno della mamma: si fa dare la pozione di {A} e corre a fare la torta."
    ],
    "ferito": [
     "Il gigante gioca a memory coi viandanti: {A} beve, vince, e lui per rabbia gli fa un pizzicotto."
    ],
    "male": [
     "Il gigante blocca il passo: {A} beve, ricorda la pentola sul fuoco di casa e corre indietro."
    ]
   },
   "fattura": {
    "ok": [
     "La strega ha fatto scordare a {A} il proprio nome: un sorso e tornano nome, cognome e soprannome.",
     "La strega mette a {A} il naso lungo: si ricorda la formula della strega, la si dice al rovescio e via."
    ],
    "perde": [
     "La strega confonde {A}: la memoria torna, ma nessuno ricorda più dov'è finita la boccetta."
    ],
    "ferito": [
     "La strega fa dimenticare a {A} come camminare: la memoria torna, tranne per il piede sinistro."
    ],
    "male": [
     "La strega cancella a {A} l'idea del tesoro: torna in mente solo il letto, e ci si va."
    ]
   }
  },
  "Pozione Svegliatutti": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} stappa la pozione sveglia-tutti e lui si mette in piedi sull'attenti.",
     "Il gigante sonnecchia giocando a carte: {A} gli dà un goccio e lui ricorda di avere il latte sul fuoco."
    ],
    "perde": [
     "Il gigante teme di non sentire la sveglia: si tiene la boccetta di {A} sul comodino. Ronf."
    ],
    "ferito": [
     "Il gigante russa finché la pozione non lo sveglia: per lo spavento molla un sasso sul cappello di {A}."
    ],
    "male": [
     "Il gigante, sveglio e di pessimo umore, grida «sciò!»: {A} obbedisce e fila al paese."
    ]
   },
   "fattura": {
    "ok": [
     "La strega addormenta {A} in piedi: un goccio di sveglia-tutti e gli occhi si spalancano come fari.",
     "La strega fa dormire i piedi di {A} a metà strada: un goccio e si mettono a marciare come soldati."
    ],
    "perde": [
     "La strega fa russare {A}: la pozione sveglia, ma la strega la ruba per le mattine difficili."
    ],
    "ferito": [
     "La strega fa assopire {A}: la sveglia arriva, ma resta una gran voglia di sbadigliare a metà."
    ],
    "male": [
     "La strega fa sognare {A}: la pozione finisce tutta nel becco del gallo e si va a casa a dormirci su."
    ]
   }
  },
  "Pozione Autoriscaldante": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo ghiacciato battendo i denti: {A} gli dà la pozione calda e lui va a passeggio.",
     "Il gigante dorme di traverso: {A} gli appoggia la boccetta sul naso, lui sogna l'estate e si scopre."
    ],
    "perde": [
     "Il gigante ha le mani gelate: usa la pozione calda come scaldino. {A} scende dall'altra parte."
    ],
    "ferito": [
     "Il gigante gioca a palle di neve: {A} si scalda con la pozione, ma esagera e suda come in sauna."
    ],
    "male": [
     "Il gigante vuole un calorifero: tiene {A} e boccetta in tasca fino a primavera. Poi a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega ha fatto diventare {A} un ghiacciolo: la pozione scalda tutto e il ghiaccio si scioglie.",
     "La strega mette a {A} i brividi stregati: un sorso caldo, la fattura sente caldo e se ne va."
    ],
    "perde": [
     "La strega fa gelare la lingua di {A}: la pozione la scioglie, poi la strega si tiene la boccetta."
    ],
    "ferito": [
     "La strega fa uscire dal naso di {A} cubetti di ghiaccio: la pozione li scioglie, resta un naso rosso."
    ],
    "male": [
     "La strega chiude {A} in un iglu: la pozione lo scioglie, ma il tepore chiama al camino di casa."
    ]
   }
  },
  "Unguento per le Vesciche": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sta seduto sul passo con le vesciche ai piedi: {A} le unge e lui va a correre per la gioia.",
     "Il gigante blocca il passo e si lamenta dei calli: {A} gli massaggia l'unguento e lui balla a piedi nudi."
    ],
    "perde": [
     "Il gigante ha vesciche grandi come meloni: a {A} tocca spalmare tutto il vasetto, fino al fondo."
    ],
    "ferito": [
     "Il gigante mette un piede sotto il naso di {A}: l'unguento funziona, ma resta l'odore di calzino."
    ],
    "male": [
     "Il gigante adora il massaggio: {A} unge piedi per giorni, poi torna a casa a lavarsi le mani."
    ]
   },
   "fattura": {
    "ok": [
     "La strega riempie di vesciche i piedi di {A}: un velo d'unguento e si cammina come sulle nuvole.",
     "La strega fa prudere i talloni di {A} come ortiche: l'unguento li calma e torna il passo da marcia."
    ],
    "perde": [
     "La strega gonfia i piedi di {A}: l'unguento guarisce e il barattolo vuoto resta sul ciglio."
    ],
    "ferito": [
     "La strega mette un sassolino magico nella scarpa di {A}: l'unguento aiuta, ma si zoppica un po'."
    ],
    "male": [
     "La strega riempie di vesciche ogni dito di {A}: l'unguento non basta e si torna a casa in carretto."
    ]
   }
  },
  "Pozione della Nebbia": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sorveglia il passo: {A} versa la nebbia e lui non vede più il proprio naso. Si sgattaiola.",
     "Il gigante gioca ad acchiappare viandanti: {A} versa la nebbia e lui porta a casa un sasso per sbaglio."
    ],
    "perde": [
     "Il gigante si annoia: beve la nebbia per soffiare nuvolette, e la boccetta di {A} sparisce tra le nuvolette."
    ],
    "ferito": [
     "Il gigante dorme: {A} versa la nebbia per passare, ma sbatte contro il suo alluce e saltella."
    ],
    "male": [
     "Il gigante cerca la pecora nella nebbia: {A} cammina a tentoni e si ritrova nel proprio cortile."
    ]
   },
   "fattura": {
    "ok": [
     "La strega ha fatto a {A} orecchie da elefante: nella nebbia la fattura non trova la testa e si perde.",
     "La strega fa parlare {A} in rima: nella nebbia la rima non sente la prossima parola e si arrende."
    ],
    "perde": [
     "La strega dà a {A} un naso lungo: la nebbia lo nasconde, ma la boccetta sparisce nel bianco."
    ],
    "ferito": [
     "La strega fa prudere la schiena di {A}: nella nebbia il prurito si perde, poi arriva una botta allo stinco."
    ],
    "male": [
     "La strega fa girare la testa a {A}: nella nebbia si gira in tondo fino all'uscio di casa."
    ]
   }
  },
  "Pozione delle Farfalle": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} libera cento farfalle e lui le segue incantato giù per il prato.",
     "Il gigante dorme: una farfalla di {A} gli si posa sul naso, lui starnutisce e rotola via dal sentiero."
    ],
    "perde": [
     "Il gigante vuole le farfalle tutte per sé: chiude la boccetta di {A} in un barattolo da collezione."
    ],
    "ferito": [
     "Il gigante rincorre le farfalle col retino e ci infila per sbaglio la testa di {A}. ¦ Bernoccolo."
    ],
    "male": [
     "Il gigante apre un allevamento di farfalle e assume {A} a vita: il drago non interessa più."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa piovere una nuvoletta triste su {A}: le farfalle la portano via come un palloncino.",
     "La strega ha messo a {A} il muso lungo: le farfalle fanno il solletico e tornano tutte le risate."
    ],
    "perde": [
     "La strega dà a {A} ciglia di piombo: le farfalle le sollevano, poi volano via con la boccetta."
    ],
    "ferito": [
     "La strega spegne il sorriso di {A}: le farfalle lo riaccendono, poi una resta nel naso. ¦ Pizzica."
    ],
    "male": [
     "La strega riempie le tasche di {A} di bruchi: la pozione non li fa volare e tocca portarli a casa."
    ]
   }
  },
  "Pozione dell'Appetito": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante è di guardia al passo: {A} beve, gli mostra una fame da lupo e lui, spaventato, fa strada.",
     "Il gigante gioca a tavola con la pecora: {A} mette una goccia nel suo piatto e lui va a cercare pane."
    ],
    "perde": [
     "Il gigante assaggia la pozione: ingoia la boccetta di {A} e corre, affamatissimo, a cercare la dispensa."
    ],
    "ferito": [
     "Il gigante dorme: {A} beve, finisce il pranzo al sacco del gigante e si prende un mal di pancia."
    ],
    "male": [
     "Il gigante blocca il passo: {A} beve e la fame è tale che corre a casa dove c'è il minestrone."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa spuntare a {A} orecchie di pane: un sorso di appetito e si mangia tutta la fattura.",
     "La strega chiude {A} in una torta gigante: l'appetito fa il resto, si scava coi denti fino a fuori."
    ],
    "perde": [
     "La strega fa parlare {A} a bocca piena: si pensa solo a mangiare e la strega ruba la boccetta."
    ],
    "ferito": [
     "La strega fa venire il singhiozzo a {A}: lo si placa mangiando tanto, e la cintura salta un buco."
    ],
    "male": [
     "La strega fa sparire la merenda di {A}: con la fame da pozione non resta che andare a cena a casa."
    ]
   }
  },
  "Pozione Rimbalzina": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} beve, rimbalza sulla sua pancia come su un materasso e passa.",
     "Il gigante gioca a palla: {A} rimbalza tra le sue mani come una palla e lui lancia di là dal monte."
    ],
    "perde": [
     "Il gigante lancia la boccetta di {A} contro un sasso: rimbalza su, su, e non torna più giù."
    ],
    "ferito": [
     "Il gigante blocca il passo: {A} rimbalza su di lui e atterra in un cespuglio pieno di spine."
    ],
    "male": [
     "Il gigante dorme: {A} rimbalza sul suo pancione e vola fin sopra il tetto di casa propria."
    ]
   },
   "fattura": {
    "ok": [
     "La strega rende {A} pesante come un'incudine: un sorso di rimbalzina e si salta leggeri come piume.",
     "La strega inchioda i piedi di {A} al terreno: la pozione li fa rimbalzare via insieme ai chiodi."
    ],
    "perde": [
     "La strega fa {A} di piombo: la pozione fa rimbalzare, ma la boccetta rimbalza nel pozzo."
    ],
    "ferito": [
     "La strega dà a {A} il singhiozzo: un rimbalzo lo scrolla via, poi arriva una testata sotto un ponte."
    ],
    "male": [
     "La strega fa piantare {A} come un palo: il salto scatta troppo forte e finisce nel fienile di casa."
    ]
   }
  },
  "Profumo della Principessa": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} spruzza il profumo, lui sogna un ballo a corte e se ne va danzando.",
     "Il gigante fa il prepotente sul passo: arriva {A} col profumo addosso, lui si inchina e fa strada."
    ],
    "perde": [
     "Il gigante vuole fare colpo sulla gigantessa: si versa addosso il profumo di {A} e tiene la boccetta."
    ],
    "ferito": [
     "Il gigante annusa così forte il profumo che aspira il cappello di {A} e lo starnutisce in un fosso."
    ],
    "male": [
     "Il gigante sente il profumo e crede che {A} sia una principessa: scorta «sua altezza» fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa puzzare di cipolla {A}: uno spruzzo di profumo reale e le cipolle chiedono scusa.",
     "La strega dà a {A} un grugnito: il profumo è così elegante che il grugnito si vergogna e scappa."
    ],
    "perde": [
     "La strega fa arricciare il naso a {A}: il profumo lo stende, ma la strega se lo spruzza tutto."
    ],
    "ferito": [
     "La strega fa venire a {A} il singhiozzo: il profumo vince, tranne un «hic» che scappa ogni ora."
    ],
    "male": [
     "La strega fa seguire {A} da mille mosche: il profumo attira anche le api, e si corre a casa."
    ]
   }
  },
  "Pozione della Faccia Feroce": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} beve e fa una faccia così feroce che lui chiede scusa e si scansa.",
     "Il gigante vuole giocare a fare le facce: {A} fa quella feroce, lui scoppia a piangere e perde il gioco."
    ],
    "perde": [
     "Il gigante si spaventa di {A}, poi gli piace: ruba la boccetta e va a fare smorfie allo specchio."
    ],
    "ferito": [
     "Il gigante dorme, sogna un mostro e sferra un buffetto sul naso di {A}, che faceva la faccia feroce."
    ],
    "male": [
     "Il gigante nomina {A} spaventapasseri ufficiale dei suoi campi: la caccia al drago può attendere."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa ridere {A} senza fine: la faccia feroce cancella il riso e spaventa pure la strega.",
     "La strega lancia a {A} un sorriso incollato: un sorso di ferocia e il sorriso scappa a gambe levate."
    ],
    "perde": [
     "La strega dà a {A} una faccia da budino: la pozione la rassoda, poi la boccetta cade e si incrina."
    ],
    "ferito": [
     "La strega fa il faccino dolce a {A}: la pozione funziona su una sola metà. ¦ Fa ancora più paura."
    ],
    "male": [
     "La strega dà a {A} un musetto da coniglio: la pozione non fa paura a nessuno e si rientra saltellando."
    ]
   }
  },
  "Pozione Aggiustatutto": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante piange per il giocattolo rotto: {A} lo aggiusta e lui corre a mostrarlo alla mamma.",
     "Il gigante dorme su un letto che cigola: {A} lo aggiusta, il materasso torna morbido e lui si gira di là."
    ],
    "perde": [
     "Il gigante ha la casa piena di cocci: si fa prestare l'aggiustatutto da {A} e va a ripararli."
    ],
    "ferito": [
     "Il gigante blocca il passo con un sasso rotto: {A} lo ricompone, ma ci resta chiuso in mezzo un pollice."
    ],
    "male": [
     "Il gigante fa aggiustare a {A} tutte le sue sedie: finita l'ultima, è ora di tornare a casa a cenare."
    ]
   },
   "fattura": {
    "ok": [
     "La strega ha storto il naso di {A}: due gocce di aggiustatutto e torna dritto come un fuso.",
     "La strega fa parlare {A} a pezzetti: la pozione incolla le sillabe e le frasi tornano intere."
    ],
    "perde": [
     "La strega rompe l'ombra di {A}: la pozione la ricuce, ma la boccetta, crepata, si svuota."
    ],
    "ferito": [
     "La strega scombina le dita di {A}: tornano al loro posto, ma due si sono scambiate."
    ],
    "male": [
     "La strega fa saltare i bottoni di {A}: finiscono tutti sul cappello e si torna a casa a giacca aperta."
    ]
   }
  },
  "Pozione delle Ali di Pollo": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: a {A} spuntano due alette, svolazza sopra il suo testone e se ne va.",
     "Il gigante cerca la pecora: {A} svolazza con le alette, la vede su un tetto e lui corre a prenderla."
    ],
    "perde": [
     "Il gigante dorme: {A} gli svolazza sopra, ma la boccetta cade nella sua bocca aperta. Gnam."
    ],
    "ferito": [
     "Il gigante sbadiglia: le alette di {A} non reggono e si atterra tra i suoi denti. ¦ Che alito."
    ],
    "male": [
     "Il gigante vuole un pollo da compagnia e le alette di {A} sembrano perfette: fuga fino al pollaio di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa sprofondare {A} nel terreno: le alette di pollo sbattono e si esce come un tappo.",
     "La strega fa crescere a {A} scarpe di ferro: con le ali di pollo ci si solleva e le scarpe cadono."
    ],
    "perde": [
     "La strega fa appisolare {A}: le alette sventolano e svegliano, poi volano via con la boccetta."
    ],
    "ferito": [
     "La strega fa il solletico a {A} senza mani: le alette lo sventolano via, ma restano piume in testa."
    ],
    "male": [
     "La strega rende {A} pesante come una mucca: le alette non ce la fanno e si rientra starnazzando."
    ]
   }
  },
  "Spezie dell'Oriente": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo mangiando pane secco: {A} offre le spezie e lui chiude gli occhi, sognando il mare.",
     "Il gigante dorme: {A} gli mette le spezie sotto il naso, lui fa «etciù» e rotola di lato."
    ],
    "perde": [
     "Il gigante scopre le spezie: se le tiene tutte per il suo pentolone e lascia passare {A}."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A} sparge spezie per chiamarla, lui starnutisce e assorda chi le sparge."
    ],
    "male": [
     "Il gigante vuole un cuoco: {A} cucina una volta e, per non farlo ogni giorno, se ne torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega mette a {A} la lingua di legno: un pizzico di spezie e la lingua torna a ballare.",
     "La strega sbianca {A} come un lenzuolo: un pizzico di spezie e le guance tornano rosse."
    ],
    "perde": [
     "La strega fa gelare i piedi di {A}: le spezie li scaldano, ma la strega si prende il sacchetto."
    ],
    "ferito": [
     "La strega dà a {A} la voce di una rana: le spezie la raddrizzano, ma la bocca brucia."
    ],
    "male": [
     "La strega fa venire il naso chiuso a {A}: le spezie lo aprono, sa di arrosto e si torna a casa."
    ]
   }
  },
  "Pozione del Caffè": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante russa di traverso sul passo: {A} gli versa il caffè sul labbro e lui scatta a fare ginnastica.",
     "Il gigante sbadiglia sul sentiero: {A} gli offre il caffè, lui dice «grazie» e corre a rifare il letto."
    ],
    "perde": [
     "Il gigante senza colazione annusa l'aroma, svuota la boccetta di {A} e chiede pure il cornetto."
    ],
    "ferito": [
     "Il gigante dorme: {A} beve il caffè, trema tanto da inciampare nella barba di lui e si sbuccia il naso."
    ],
    "male": [
     "Il gigante beve il caffè e vuole chiacchierare fino a lunedì: {A} saluta la caccia e va a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa addormentare {A} a metà passo: un sorso di caffè e gli occhi si spalancano. ¦ Aaah.",
     "La strega fa parlare {A} come una moviola: col caffè le parole tornano al galoppo e l'incanto si rompe."
    ],
    "perde": [
     "La strega fa sognare {A} in piedi: il caffè sveglia tutto, poi la boccetta si vuota nella tazza."
    ],
    "ferito": [
     "La strega fa cadere {A} dal sonno: il caffè rimedia, ma restano le ginocchia che ballano."
    ],
    "male": [
     "La strega fa venire a {A} un sonno da orso: un caffè solo non basta, si va a casa sotto le coperte."
    ]
   }
  },
  "Pozione del Raffreddore Finto": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante vuole giocare a tutti i costi: {A} tossisce finto e lui scappa per non ammalarsi.",
     "Il gigante sbarra il passo: {A} fa un finto etcì da attore e lui corre a prendere la sciarpa."
    ],
    "perde": [
     "Il gigante vuole saltare il lavoro: si prende la boccetta di {A} e si mette a letto col termometro."
    ],
    "ferito": [
     "Il gigante premuroso infila {A} sotto un piumone enorme: ne escono due guance che scottano."
    ],
    "male": [
     "Il gigante, preoccupato, riporta {A} fino a casa in braccio, col brodino. Caccia finita."
    ]
   },
   "fattura": {
    "ok": [
     "La strega lancia una febbre stregata a {A}: il raffreddore finto copre tutto e la febbre si offende.",
     "La strega fa parlare {A} con la voce di un corvo: tossendo per finta il corvo vola via dalla gola."
    ],
    "perde": [
     "La strega crede al finto malanno di {A}, ruba la boccetta per curarsi e scappa. ¦ Etcì."
    ],
    "ferito": [
     "La strega mette a {A} il naso a patata: col finto starnuto torna sottile, ma resta rosso."
    ],
    "male": [
     "La strega ordina riposo assoluto: {A}, per non rovinare la recita, va a casa a letto davvero."
    ]
   }
  },
  "Pozione della Fame da Lupo": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo con una montagna di pane: {A} beve, se la sbafa a morsi e si apre la strada.",
     "Il gigante fa la pentola gigante di polenta: {A} si offre assaggiatore e, finita quella, lui va a letto."
    ],
    "perde": [
     "Il gigante si mette a tavola: trova la boccetta di {A}, la beve e va a svuotare il suo frigorifero."
    ],
    "ferito": [
     "Il gigante sbarra la strada con una torta: {A} la spazzola e riparte col bruciore di stomaco."
    ],
    "male": [
     "La fame da lupo porta {A} di corsa a cena al villaggio: altro che tesoro, c'è il bis. Caccia finita."
    ]
   },
   "fattura": {
    "ok": [
     "La strega toglie a {A} ogni voglia di cibo: un sorso e torna un appetito da lupo, pure per i cavoletti.",
     "La strega chiude la bocca di {A} con un lucchetto di marzapane: la fame da lupo lo sgranocchia in un boccone."
    ],
    "perde": [
     "La strega fa parlare {A} di dieta: la fame la zittisce e la boccetta finisce ingoiata con la mela."
    ],
    "ferito": [
     "La strega fa singhiozzare {A}: mangiando come un lupo il singhiozzo passa, resta il mal di pancia."
    ],
    "male": [
     "La strega prepara un arrosto a casa di {A}: con quella fame non c'è fattura che tenga, si torna."
    ]
   }
  },
  "Pozione della Risata Contagiosa": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante fa il serio e non lascia passare: {A} ride, ride anche lui e si piega in due. Via!",
     "Il gigante piange per un sasso nella scarpa: la risata di {A} lo contagia e il sasso non fa più male."
    ],
    "perde": [
     "Il gigante vuole far ridere la moglie: si tiene la boccetta di {A} e corre in cima al monte."
    ],
    "ferito": [
     "Il gigante ride tanto da dare una manata a terra: {A} rimbalza e si ritrova con la schiena a pezzi."
    ],
    "male": [
     "La risata arriva fino al villaggio: {A} corre a ridere in piazza e della caccia non parla più."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa piangere {A} senza motivo: due risate a crepapelle e le lacrime si asciugano.",
     "La strega lancia il broncio a {A}: la risata contagia pure lei e la fattura le scappa di mano."
    ],
    "perde": [
     "La strega pizzica la lingua di {A}: la risata la guarisce e la strega ride con la boccetta in tasca."
    ],
    "ferito": [
     "La strega fa venire a {A} un singhiozzo da asino: ridendo passa, ma le guance fanno male."
    ],
    "male": [
     "La strega ride così tanto che invita {A} a cena: si mangia, si ride e si resta a dormire. Caccia chiusa."
    ]
   }
  },
  "Pozione dei Baffi": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante fa il serio e vieta il passo: {A} sfoggia baffi a manubrio e lui chiede come si fanno.",
     "Il gigante ha il naso che cola e sta di traverso: {A} gli presta i baffi come fazzoletto. ¦ Lui ringrazia."
    ],
    "perde": [
     "Il gigante vuole un'aria distinta: si spalma tutta la pozione di {A} sotto il naso e va allo specchio."
    ],
    "ferito": [
     "Il gigante afferra i baffi di {A} come un manubrio: un bel giro di giostra e il labbro resta gonfio."
    ],
    "male": [
     "I baffi di {A} crescono fino al villaggio: tocca seguirli per arrotolarli, e lì si resta."
    ]
   },
   "fattura": {
    "ok": [
     "La strega scrive «guardami il naso» sul labbro di {A}: i baffi coprono la scritta e se ne ride.",
     "La strega fa sparire la bocca di {A}: spuntano due baffi enormi e sotto la bocca torna a sorridere."
    ],
    "perde": [
     "La strega fa starnazzare {A}: i baffi fanno il solletico al becco e portano via la boccetta."
    ],
    "ferito": [
     "La strega chiude il naso di {A} con una molletta magica: i baffi la sfilano, restano pizzichi."
    ],
    "male": [
     "La strega fa crescere a {A} i baffi fino ai piedi: ci si inciampa e la strada di casa è la più corta."
    ]
   }
  },
  "Pozione Arcobaleno": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme sul passo: {A} stappa un arcobaleno e lui lo segue a cercare la pentola d'oro.",
     "Il gigante ha la giornata grigia: {A} gli dipinge il cielo a sette colori e lui sorride e si sposta."
    ],
    "perde": [
     "Il gigante vuole un arcobaleno sopra casa: si prende la boccetta di {A} e la va a piantare."
    ],
    "ferito": [
     "Il gigante insegue l'arcobaleno a occhi in su e pesta un piede di {A}. ¦ Con lo stivale."
    ],
    "male": [
     "L'arcobaleno di {A} finisce in piazza al villaggio, con pentola di minestrone: ci si ferma lì."
    ]
   },
   "fattura": {
    "ok": [
     "La strega tinge di grigio le cose attorno a {A}: l'arcobaleno le rivernicia e la strega si nasconde.",
     "La strega fa sbuffare {A} fumo nero: un arcobaleno dal naso e l'incanto scoppia in sette colori."
    ],
    "perde": [
     "La strega spegne il buonumore di {A}: l'arcobaleno lo riaccende, poi si porta via la boccetta."
    ],
    "ferito": [
     "La strega lancia a {A} macchie grigie: la pozione le colora, ma adesso prudono da matti."
    ],
    "male": [
     "La strega fa piovere fino a sera: {A} insegue l'arcobaleno che porta fino alla porta di casa."
    ]
   }
  },
  "Pozione delle Api": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} libera le api, lui fugge sul monte agitando il cappello. ¦ Bzzz.",
     "Il gigante sogna il miele ma non ne trova: le api di {A} lo guidano all'alveare e il passo è libero."
    ],
    "perde": [
     "Il gigante è apicoltore nell'anima: prende la boccetta di {A} e porta lo sciame al suo giardino."
    ],
    "ferito": [
     "Il gigante sbarra la strada: le api di {A} lo cacciano, ma una torna indietro e lascia un pizzico sul naso."
    ],
    "male": [
     "Le api inseguono pure chi le ha liberate: {A} si chiude in casa e di draghi non vuole più sapere."
    ]
   },
   "fattura": {
    "ok": [
     "La strega appiccica a {A} un campanello che suona: le api ci ronzano dentro e il campanello si stacca.",
     "La strega fa addormentare {A}: il ronzio di cento api sveglia meglio di un gallo. La fattura scappa."
    ],
    "perde": [
     "La strega fa crescere una rosa sul naso di {A}: le api la portano via, boccetta e tutto."
    ],
    "ferito": [
     "La strega cosparge {A} di zucchero stregato: le api lo ripuliscono, con un solo pizzico di saluto."
    ],
    "male": [
     "La strega veste {A} da fiore: lo sciame insegue il costume fino a casa e non lascia più uscire."
    ]
   }
  },
  "Pozione della Gommapiuma": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante agita il suo bastone sul passo: {A} beve, i colpi rimbalzano sulla gommapiuma e si passa.",
     "Il gigante ha sonno e vuole un cuscino: {A} trasforma una roccia in gommapiuma e lui ci crolla."
    ],
    "perde": [
     "Il gigante vuole un divano morbido: si versa la boccetta di {A} sul sasso preferito e ci si allunga."
    ],
    "ferito": [
     "Il gigante abbraccia {A} di gommapiuma: la forma torna, ma resta un bozzo sul fianco."
    ],
    "male": [
     "Il gigante usa {A} come cuscino per la sua siesta di un mese: poi si scappa fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega chiude {A} dentro una statua di legno: la gommapiuma la rende molle e si esce sbadigliando.",
     "La strega incolla pietre in tasca a {A}: con un goccio diventano cuscinetti leggeri. ¦ Puf."
    ],
    "perde": [
     "La strega rende rigido il collo di {A}: la gommapiuma lo ammorbidisce e la boccetta rimbalza via."
    ],
    "ferito": [
     "La strega lancia spine addosso a {A}: la gommapiuma le assorbe quasi tutte, una punge ancora."
    ],
    "male": [
     "La strega fa soffiare un vento: {A}, di gommapiuma, rimbalza fino al divano di casa. Fine."
    ]
   }
  },
  "Pozione del Mal di Mare": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} gli fa bere il mal di mare, lui si stende e libera la via.",
     "Il gigante fa il dondolo sul ponte: la pozione di {A} gli rivolta lo stomaco e scende di corsa."
    ],
    "perde": [
     "Il gigante vuole fare il marinaio: prende la boccetta di {A} e va a cercare una nave."
    ],
    "ferito": [
     "Il gigante ha il mal di mare e barcolla: casca e una sua scarpa ammacca il piede di {A}."
    ],
    "male": [
     "La pozione fa girare la testa anche a {A}: si barcolla fino al villaggio e ci si sdraia."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa volteggiare {A} come una trottola: il mal di mare viene a lei, e la trottola si ferma.",
     "La strega fa dondolare {A} senza fine: col mal di mare il dondolio si vergogna e smette. ¦ Uff."
    ],
    "perde": [
     "La strega fa ballare {A}: il mal di mare ferma i piedi e la boccetta rotola giù in un torrente."
    ],
    "ferito": [
     "La strega mette a {A} scarpe saltellanti: la nausea le calma, ma la testa gira ancora un po'."
    ],
    "male": [
     "La strega mette {A} su una sedia a dondolo stregata: tra onde finte si arriva fino al camino di casa."
    ]
   }
  },
  "Pozione del Compleanno": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo tutto solo: {A} annuncia che è il suo compleanno e lui va a preparare la festa.",
     "Il gigante mette il broncio: {A} fa apparire una torta, lui soffia sulle candeline e sorride."
    ],
    "perde": [
     "Il gigante vuole un compleanno ogni giorno: si tiene la boccetta di {A} e va a comprare i palloncini."
    ],
    "ferito": [
     "Il gigante sente «compleanno» e tira le orecchie a {A} cento volte: restano lunghe fino a sera."
    ],
    "male": [
     "Il gigante organizza una festa infinita: {A} balla, mangia tre fette di torta e torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega mette a {A} il muso lungo: arrivano torta e coro, e a soffiare le candeline torna il sorriso.",
     "La strega fa parlare {A} in gracchi: tutti cantano «tanti auguri» e la voce torna, intonata."
    ],
    "perde": [
     "La strega fa invecchiare {A} di dieci anni: la torta rimedia, ma la strega si mangia la boccetta."
    ],
    "ferito": [
     "La strega lancia il mal di pancia a {A}: la festa lo scaccia, ma la torta lo richiama un pochino."
    ],
    "male": [
     "La strega organizza la festa a casa di {A}: con la torta in tavola, chi ci pensa più al tesoro?"
    ]
   }
  },
  "Pozione della Schiuma": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sporco di fango chiude il passo: {A} gli fa un bagno di schiuma e lui corre a profumarsi.",
     "Il gigante dorme: {A} riempie il passo di schiuma, lui nuota nel sonno e galleggia da un'altra parte."
    ],
    "perde": [
     "Il gigante vuole il bagnetto coi paperi: rovescia tutta la boccetta di {A} nel lago."
    ],
    "ferito": [
     "Il gigante blocca la strada: {A} lo insapona, lui starnuta e una bolla finisce dritta in un occhio. ¦ Brucia."
    ],
    "male": [
     "La schiuma di {A} cresce fino alle nuvole: galleggiando si arriva sul tetto di casa, e si resta lì."
    ]
   },
   "fattura": {
    "ok": [
     "La strega tinge {A} di inchiostro stregato: tre strofinate di schiuma e torna il colore di sempre.",
     "La strega fa il prurito a {A} in testa: uno shampoo di schiuma lava via il prurito e l'incanto."
    ],
    "perde": [
     "La strega unge di grasso le dita di {A}: la schiuma lava, ma la boccetta scivola nel pozzo."
    ],
    "ferito": [
     "La strega mette a {A} un cappello di lana stregato: la schiuma lo lava, ma ora pizzica il collo."
    ],
    "male": [
     "La strega copre {A} di melassa: serve tanta di quella schiuma che si finisce a mollo nella tinozza di casa."
    ]
   }
  },
  "Pozione del Cavolfiore": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante odia il cavolfiore: {A} ne fa spuntare uno enorme sul passo e lui scappa a gambe levate.",
     "Il gigante ha perso la merenda: {A} gli fa crescere un cavolfiore grande come un pero e lui si siede."
    ],
    "perde": [
     "Il gigante è goloso di gratin: si tiene la boccetta di {A} per il suo campo di cavoli."
    ],
    "ferito": [
     "Il gigante sbarra il passo: un cavolfiore enorme rotola giù e finisce sull'alluce di {A}. ¦ Ahia."
    ],
    "male": [
     "Il gigante vuole tutto il cavolfiore cucinato: {A} lo porta a casa e spignatta fino a primavera."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa crescere a {A} un naso di legno: un sorso, spunta un cavolfiore e il naso cade via.",
     "La strega lancia una cantilena a {A}: un cavolfiore appare davanti alla bocca e la canzone si ferma."
    ],
    "perde": [
     "La strega fa starnutire {A} petali: il cavolfiore li ferma, poi la strega si cuoce la boccetta."
    ],
    "ferito": [
     "La strega fa spuntare un corno a {A}: la pozione lo trasforma in cavolfiore, ma prude da matti."
    ],
    "male": [
     "La strega lancia un cavolo stregato a {A}: ora è così grosso che a mangiarlo a casa serve un anno."
    ]
   }
  },
  "Pozione delle Mani Appiccicose": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme con la corda del ponte in mano: {A} la sfila senza far rumore, con le dita a ventosa.",
     "Il gigante sbarra il passo: {A} si arrampica sulla roccia come un geco e gli passa sopra la testa. ¦ Ciao."
    ],
    "perde": [
     "Il gigante gioca a fare il geco: si strofina tutta la boccetta di {A} sui palmi e scala il monte."
    ],
    "ferito": [
     "Il gigante dorme: a {A} si incolla una mano alla sua barba, e a furia di tirare duole il polso."
    ],
    "male": [
     "Il gigante stringe la mano a {A} e non si stacca: si va a vivere in piazza, addio drago."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa volare via il cappello di {A}: le dita appiccicose lo afferrano al volo. La fattura sbuffa.",
     "La strega fa cadere tutto a {A}: con le mani a colla non scivola più nemmeno un cucchiaio. ¦ Ciac."
    ],
    "perde": [
     "La strega scuote le mani di {A}: la colla magica rimedia, ma la boccetta resta appiccicata al tavolo."
    ],
    "ferito": [
     "La strega fa tremare le dita di {A}: incollate tra loro si calmano, ma a staccarle bruciano."
    ],
    "male": [
     "La strega fa piovere piume su {A}: le dita a colla le prendono tutte, e si va a casa nel pollaio."
    ]
   }
  },
  "Pozione dell'Imitazione": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} lo imita gesto per gesto, lui si spaventa di sé e si fa da parte.",
     "Il gigante gioca a fare il pappagallo: {A} imita il suo sbadiglio finché lui si addormenta."
    ],
    "perde": [
     "Il gigante vuole imitare il gallo per svegliarsi: prende la boccetta di {A} e va sul tetto."
    ],
    "ferito": [
     "Il gigante fa la linguaccia: {A} la imita, il vento gela la lingua e resta la zeppola."
    ],
    "male": [
     "{A} imita il gigante così bene che la gigantessa confonde i due: dopo cena si va dritti a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa zoppicare {A}: imitando una persona che cammina bene, le gambe copiano e guariscono.",
     "La strega attacca il singhiozzo a {A}: un'imitazione così precisa che il singhiozzo torna da lei."
    ],
    "perde": [
     "La strega fa belare {A}: imitandone la voce si torna come prima, ma la strega si tiene la boccetta."
    ],
    "ferito": [
     "La strega fa la vocina a {A}: imitando un tenore la voce torna, ma il collo fa un po' male."
    ],
    "male": [
     "La strega grida «vai a casa!»: {A} ripete «vai a casa» così bene che si convince e ci va."
    ]
   }
  },
  "Pozione della Neve": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sta di traverso sudando: {A} fa nevicare, lui ride e corre a fare un pupazzo di neve.",
     "Il gigante blocca il passo: {A} fa nevicare sul sentiero, lui lo crede inverno e va in letargo."
    ],
    "perde": [
     "Il gigante vuole fare la slitta: svuota tutta la boccetta di {A} sul pendio e parte urlando «iuhu»."
    ],
    "ferito": [
     "Il gigante adora le palle di neve: una bella grossa lascia a {A} le orecchie ghiacciate."
    ],
    "male": [
     "La neve di {A} cresce fino al ginocchio del gigante: si torna indietro fino al camino di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa fumare le guance di {A}: una spruzzata di neve e il rosso torna fresco come il latte.",
     "La strega fa parlare {A} a vampate: un fiocco di neve sulla lingua e le parole escono calme, a puntino."
    ],
    "perde": [
     "La strega accende un fuocherello sul naso di {A}: la neve lo spegne, fino all'ultimo fiocco in boccetta."
    ],
    "ferito": [
     "La strega fa sudare {A} come un fornaio: la neve rinfresca, ma resta un naso gelato che cola."
    ],
    "male": [
     "La strega fa bollire {A} dal caldo: la neve esagera, e una palla gigante rotola fino al portone di casa."
    ]
   }
  },
  "Pozione dell'Equilibrio": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme sul bordo del burrone: {A} cammina sul suo braccio disteso senza traballare.",
     "Il gigante gioca a fare la bilancia: {A} resta su un piede sul suo dito e vince il passaggio."
    ],
    "perde": [
     "Il gigante vuole camminare sulla fune: prende la boccetta di {A} e va al circo."
    ],
    "ferito": [
     "Il gigante scuote il passo: {A} non cade, ma resta con una caviglia che fa cric."
    ],
    "male": [
     "Il gigante nomina {A} equilibrista di casa: si va al villaggio a tenere pile di piatti."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa barcollare {A} come una barca: un sorso di equilibrio e le gambe tornano salde.",
     "La strega fa ruotare tutto attorno a {A}: l'equilibrio tiene al centro, e la fattura casca per terra."
    ],
    "perde": [
     "La strega fa piegare {A} di lato: l'equilibrio raddrizza, ma la boccetta cade di tasca nel pozzo."
    ],
    "ferito": [
     "La strega fa inciampare {A} su niente: l'equilibrio rimedia, ma resta un alluce gonfio."
    ],
    "male": [
     "La strega lancia una fune stregata fino al villaggio: {A} ci cammina sopra con tanta grazia e addio drago."
    ]
   }
  },
  "Pozione del Singhiozzo": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: un hic enorme di {A} nel suo orecchio e lui si gira di là.",
     "Il gigante gioca a fare il castello di carte sul passo: un hic di {A} lo butta giù e lui va a piangere."
    ],
    "perde": [
     "Il gigante mette la boccetta di {A} nel suo tamburo e se ne va a fare il concerto in paese."
    ],
    "ferito": [
     "Il gigante sbarra il passo: un hic di {A} lo scuote e gli fa cadere una ghianda sulla testa."
    ],
    "male": [
     "Il gigante ride a ogni hic di {A} e vuole quella sveglia ogni mattina: fuga a casa in piena notte."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa parlare {A} in rima: ogni hic rompe la rima a metà e l'incantesimo si sbriciola.",
     "La strega fa canticchiare {A} senza pause: un hic dopo l'altro e il ritornello stregato si arrende."
    ],
    "perde": [
     "La strega fa fischiare {A} come un merlo: l'hic rompe il fischio e la boccetta scappa di mano."
    ],
    "ferito": [
     "La strega fa parlare {A} come un libro: l'hic spezza il libro, ma ora non si smette più di singhiozzare."
    ],
    "male": [
     "La strega fa raccontare a {A} barzellette senza fine: l'hic mangia i finali e si va a casa a ricordarli."
    ]
   }
  },
  "Acqua del Rubinetto": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha la gola secca e blocca il passo: {A} gli offre l'acqua e lui dice grazie, si sposta e beve.",
     "Il gigante dorme di traverso: uno spruzzo sul naso da {A} e lui si tira su a salutare."
    ],
    "perde": [
     "Il gigante beve l'acqua di {A} e la trova così buona che si porta via la boccetta. ¦ «Di che marca?»"
    ],
    "ferito": [
     "Il gigante gioca a schizzarsi: lui risponde con un'ondata che riempie d'acqua gli stivali di {A}."
    ],
    "male": [
     "Il gigante vuole la fontana, non un goccio: {A} non ha altro e torna a casa a riempirne un secchio."
    ]
   },
   "fattura": {
    "ok": [
     "La strega dà a {A} i baffi finti: una lavata con l'acqua del rubinetto e la colla si scioglie.",
     "La strega fa dormire {A} in piedi: uno spruzzo d'acqua fresca in faccia e il sonno fugge."
    ],
    "perde": [
     "La strega ha fatto venire a {A} il singhiozzo: l'acqua lo ferma, ma ci vuole l'ultima goccia."
    ],
    "ferito": [
     "La strega appiccica a {A} la melassa: l'acqua la lava, ma le orecchie restano appiccicose."
    ],
    "male": [
     "La strega fa diventare verde {A}: l'acqua non basta, ci vuole la vasca di casa, e ci si va."
    ]
   }
  },
  "Pozione dello Starnuto": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante dorme sul passo: {A} fa un etcì così forte che lui rotola giù per tutto il pendio.",
     "Il gigante sta costruendo un castello di sabbia: un etcì di {A} lo spazza via e lui va a rifarlo altrove."
    ],
    "perde": [
     "Il gigante ha il naso chiuso: inala l'intera boccetta di {A} e vola oltre il monte con un etcì."
    ],
    "ferito": [
     "Il gigante blocca il passo: l'etcì di {A} lo sposta, ma il rinculo sbatte chi starnutisce su un sasso."
    ],
    "male": [
     "Il gigante gioca a chi soffia più forte: l'etcì di {A} ha un rinculo che arriva fino al villaggio."
    ]
   },
   "fattura": {
    "ok": [
     "La strega tappa il naso di {A} con un tappo magico: un etcì e il tappo parte come un razzo.",
     "La strega calca in testa a {A} un cappello stregato: un etcì e il cappello vola sul campanile."
    ],
    "perde": [
     "La strega addormenta il naso di {A}: l'etcì lo sveglia, ma soffia via anche la boccetta."
    ],
    "ferito": [
     "La strega fa prudere il naso di {A}: un etcì lo libera, ma il naso resta rosso come un peperone."
    ],
    "male": [
     "La strega fa starnutire {A} a ripetizione: la pozione raddoppia e tocca rincasare coi fazzoletti."
    ]
   }
  },
  "Brodo di Dado": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante è raffreddato e sta di traverso: {A} gli prepara un brodo di dado e lui si sposta.",
     "Il gigante fa i capricci sul passo: {A} gli porta il brodo e lui, come da piccolo, va a letto."
    ],
    "perde": [
     "Il gigante ha nostalgia della nonna: {A} gli dà il brodo, lui piange e si porta via la boccetta."
    ],
    "ferito": [
     "Il gigante dorme: {A} gli fa annusare il brodo, lui sogna la cena e morde il cappotto di chi cucina."
    ],
    "male": [
     "Il gigante sente il brodo e chiede dei tortellini: {A} torna a casa a farli. Caccia finita."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa raffreddare i piedi di {A}: il brodo caldo scalda fino alle dita e l'incantesimo evapora.",
     "La strega fa parlare {A} come una vecchietta: il brodo della nonna riporta la voce giusta. ¦ Con amore."
    ],
    "perde": [
     "La strega fa tossicchiare {A}: il brodo calma la gola, ma il gatto della strega lecca la boccetta."
    ],
    "ferito": [
     "La strega fa tremare le ginocchia di {A}: il brodo le calma, ma una resta a tremolare come gelatina."
    ],
    "male": [
     "La strega toglie il sapore a ogni cosa, brodo di {A} compreso: si torna a casa a cercare il sale."
    ]
   }
  },
  "Pozione Scaduta": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} stappa la pozione andata a male e lui fugge per la puzza di muffa.",
     "Il gigante ha fame e blocca tutto: assaggia la roba scaduta di {A}, fa una smorfia e corre al fiume."
    ],
    "perde": [
     "Il gigante fiuta la pozione scaduta di {A}, la butta nel burrone e si scansa tappandosi il naso."
    ],
    "ferito": [
     "Il gigante gioca a lanciare sassi: {A} apre la roba scaduta, che scoppia e annerisce la faccia di chi stappa."
    ],
    "male": [
     "Il gigante assaggia la roba scaduta e sta male: {A} deve accompagnarlo dal dottore e la caccia salta."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa sbadigliare {A} a catena: la roba scaduta è tanto cattiva che sveglia tutti i sensi.",
     "La strega fa fare a {A} le fusa: la roba scaduta è così acida che le fusa si strozzano in gola."
    ],
    "perde": [
     "La strega fa prudere la lingua a {A}: il saporaccio la calma, poi la boccetta marcia finisce nel fosso."
    ],
    "ferito": [
     "La strega fa parlare {A} solo di torte: la roba scaduta toglie la voglia, ma resta un gusto di muffa."
    ],
    "male": [
     "La strega gonfia la pancia di {A}: la roba scaduta peggiora tutto e si corre al bagno di casa."
    ]
   }
  },
  "Pozione del Solletico": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} gli versa il solletico sotto un piede e lui rotola via ridendo.",
     "Il gigante fa il serio e vieta il passo: {A} gli versa il solletico sotto l'ascella e lui si piega in due."
    ],
    "perde": [
     "Il gigante vuole ridere sempre: infila il solletico di {A} nel taschino per i giorni tristi."
    ],
    "ferito": [
     "Il gigante, col solletico, batte la mano in terra e {A} vola in cima a un cespuglio di ortiche."
    ],
    "male": [
     "Il gigante ride così forte che la frana chiude la via: non resta che il sentiero di casa per {A}."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa diventare triste {A}: col solletico ride tanto che la tristezza cade per terra.",
     "La strega incolla la bocca di {A}: col solletico ai piedi scappa una risata che la scolla."
    ],
    "perde": [
     "La strega dà a {A} un becco d'anatra: il solletico lo fa cadere, ma la strega si tiene la boccetta."
    ],
    "ferito": [
     "La strega annoda le braccia di {A}: il solletico le snoda, ma resta una risatina."
    ],
    "male": [
     "La strega fa singhiozzare {A}: col solletico si ride pure, finché la pancia chiede di tornare a casa."
    ]
   }
  },
  "Pozione Cambia-Voce": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} fa la voce della mamma del gigante e lui corre a lavarsi le mani.",
     "Il gigante sta dormendo: {A} fa la voce di una pecora smarrita e lui si alza e va a cercarla."
    ],
    "perde": [
     "Il gigante nasconde la boccetta di {A} nel suo berretto: stasera deve fare il soprano al coro."
    ],
    "ferito": [
     "Il gigante gioca a indovinare voci: {A} fa il lupo e lui tira un cuscino in faccia al finto lupo."
    ],
    "male": [
     "Il gigante si innamora della voce di {A} e vuole un concerto ogni notte: meglio svignarsela in paese."
    ]
   },
   "fattura": {
    "ok": [
     "La strega dà a {A} la voce di una papera: un sorso cambia-voce e torna quella di sempre, chiara.",
     "La strega fa parlare {A} con la voce di un trombone: la pozione abbassa tutto a un tono gentile."
    ],
    "perde": [
     "La strega fa squittire {A}: la pozione aggiusta la voce, poi la strega se la porta al karaoke."
    ],
    "ferito": [
     "La strega fa muggire {A}: la pozione dà una voce da tenore, e adesso si canta pure il buongiorno."
    ],
    "male": [
     "La strega fa nitrire {A}: la pozione dà la voce da asino e nel villaggio ci si ritrova a ragliare."
    ]
   }
  },
  "Pozione del Naso Rosso": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha una tristezza che ferma il passo: {A} si fa il naso rosso, lui ride e spalanca la via.",
     "Il gigante dorme: {A} gli dipinge il naso di rosso con la pozione, lui si specchia e corre via a ridere."
    ],
    "perde": [
     "Il gigante vuole il naso rosso anche lui: {A} glielo fa, lui tiene la boccetta e va al circo."
    ],
    "ferito": [
     "Il gigante fa il severo: {A} mostra il naso rosso e lui, ridendo, gli dà uno spintone."
    ],
    "male": [
     "Il gigante assume {A} per far ridere i nipotini: dopo tre spettacoli si scappa fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega dà a {A} due orecchie da asino: col naso rosso la fattura si confonde e passa a farsi una risata.",
     "La strega fa parlare {A} in tono solenne: col naso rosso nessuno resta serio, e l'incanto si rompe."
    ],
    "perde": [
     "La strega fa diventare blu il naso di {A}: la pozione lo rimette rosso, ma la boccetta adesso è della strega."
    ],
    "ferito": [
     "La strega spegne il sorriso di {A}: col naso rosso ritorna, ma il rosso non va via fino a domani."
    ],
    "male": [
     "La strega fa venire la lingua lunga a {A}: il naso rosso non serve, e si torna a casa a far ridere tutti."
    ]
   }
  },
  "Succo di Cavolo": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} apre il succo di cavolo e lui, che lo detesta, scappa oltre il monte.",
     "Il gigante ha la pancia vuota e blocca tutto: {A} gli dà il succo, lui dice «bleah» e va a cena."
    ],
    "perde": [
     "Il gigante è ghiotto di cavoli: si scola il succo di {A} e tiene la bottiglia da ricordo."
    ],
    "ferito": [
     "Il gigante dorme: {A} gli versa il succo sul naso, lui sbuffa e a chi versa resta la puzza di cavolo addosso."
    ],
    "male": [
     "Il gigante adora il cavolo e mette {A} a zappare l'orto: addio tesoro, ciao carote."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa venire a {A} una fame di dolci infinita: un sorso di cavolo e la fame scappa urlando.",
     "La strega fa parlare {A} solo di caramelle: un sorso di cavolo e la bocca, schifata, sta zitta."
    ],
    "perde": [
     "La strega fa mangiare {A} come un lupo: il cavolo blocca la fame, ma la bottiglia va in frantumi."
    ],
    "ferito": [
     "La strega mette a {A} la voglia di cioccolato: il cavolo la spegne, ma ora la pancia brontola."
    ],
    "male": [
     "La strega fa ingozzare {A} di mezzo bosco: il succo non basta e si rotola fino al paese."
    ]
   }
  },
  "Pozione dello Sbadiglio": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante si annoia sul passo: {A} sbadiglia apposta, lui sbadiglia di rimando e crolla a dormire.",
     "Il gigante gioca a fare la sentinella: {A} gli versa lo sbadiglio nel tè e lui va a letto."
    ],
    "perde": [
     "Il gigante vuole dormire di più: mette la pozione di {A} sotto il cuscino e libera il sentiero."
    ],
    "ferito": [
     "Il gigante sbadiglia così grande che risucchia {A} in bocca per un attimo. Capelli spettinati."
    ],
    "male": [
     "Il gigante dorme: {A} sbadiglia, lo imita troppo bene e si sveglia nel proprio letto. Fine caccia."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa parlare {A} senza tregua: uno sbadiglio si mangia le chiacchiere e la fattura se ne va.",
     "La strega fa saltare {A} come un grillo: un lungo sbadiglio, le gambe si fermano e l'incanto cade."
    ],
    "perde": [
     "La strega fa ridere {A} troppo: lo sbadiglio spegne la ridarella, ma la strega si prende la boccetta."
    ],
    "ferito": [
     "La strega fa agitare {A}: lo sbadiglio calma tutto, ma ogni tre parole ne scappa un altro."
    ],
    "male": [
     "La strega tiene {A} a occhi aperti per giorni: al primo sbadiglio vince il letto e si va a casa."
    ]
   }
  },
  "Pozione delle Lentiggini": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} beve e si riempie di lentiggini, lui le conta e si scorda la guardia.",
     "Il gigante vuole unire i puntini: beve le lentiggini di {A} e corre allo stagno a disegnarsi."
    ],
    "perde": [
     "Il gigante rovescia la boccetta di {A} sulla pecora, che diventa a puntini. ¦ Lui è entusiasta."
    ],
    "ferito": [
     "Il gigante dorme: {A} gli spruzza lentiggini e una macchia finisce nell'occhio di chi spruzza."
    ],
    "male": [
     "Il gigante conta le lentiggini di {A}, sbaglia e ricomincia: dopo una settimana si torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega scrive «pago io» sulla fronte di {A}: mille lentiggini coprono la scritta per bene.",
     "La strega disegna a {A} i baffi a penna: le lentiggini sbocciano sopra e i baffi spariscono nel mucchio."
    ],
    "perde": [
     "La strega fa {A} a strisce: le lentiggini coprono tutto, ma la strega si frega la boccetta vuota."
    ],
    "ferito": [
     "La strega timbra «asino» sul naso di {A}: le lentiggini nascondono quasi tutto, resta la «o»."
    ],
    "male": [
     "La strega disegna su {A} una zebra: le lentiggini formano una mappa e la mappa porta a casa."
    ]
   }
  },
  "Pozione che Fa Parlare in Rima": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} beve e recita una poesia in rima sulla sua barba. Lui piange e apre.",
     "Il gigante gioca a indovinelli: alle rime di {A} non sa che rispondere e lascia il passo libero."
    ],
    "perde": [
     "Il gigante vuole fare il poeta: si beve il resto della pozione, rima col gatto e {A} fila via."
    ],
    "ferito": [
     "Il gigante cerca la pecora: {A} canta «pecora, verrai quand'è ora» e si prende un colpo di coda."
    ],
    "male": [
     "Il gigante adora le rime e vuole un poema: {A} rinuncia al drago e torna a casa a riposare."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa belare {A}: al terzo verso in rima il belato non trova la rima e si arrende.",
     "La strega fa grugnire {A}: la pozione trasforma ogni grugnito in rima e l'incanto si scioglie."
    ],
    "perde": [
     "La strega fa balbettare {A}: la rima ferma tutto, ma alla strega piace e si porta via la pozione."
    ],
    "ferito": [
     "La strega dà a {A} la voce da ochetta: in rima va meglio, ma ogni finale fa «qua»."
    ],
    "male": [
     "La strega fa venire un nodo alla lingua di {A}: l'unica rima rimasta è «casa», e casa sia."
    ]
   }
  },
  "Pozione dei Piedi Freddi": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} gli appoggia i piedi gelati sulla caviglia e lui salta in piedi.",
     "Il gigante ha caldo ai piedi e sbarra la strada: {A} gli presta i piedi ghiacciati e lui lo ringrazia."
    ],
    "perde": [
     "Il gigante vuole i piedi al fresco: li immerge nella boccetta di {A} e la consuma fino in fondo."
    ],
    "ferito": [
     "Il gigante blocca il passo: {A} lo tocca coi piedi gelidi e lui calcia, lasciando un bel livido."
    ],
    "male": [
     "Il gigante vuole un frigorifero: {A} dovrebbe tenergli il latte fresco e preferisce scappare a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega scalda i piedi di {A} come due stufe: un sorso e tornano freschi come trote di torrente.",
     "La strega fa saltellare {A} per il calore alle piante: la pozione le gela e il saltello si ferma."
    ],
    "perde": [
     "La strega dà fuoco ai calzini di {A}: la pozione li spegne, poi la boccetta si rovescia nella cenere."
    ],
    "ferito": [
     "La strega mette carboni magici nelle scarpe di {A}: la pozione gela un piede, l'altro sfrigola."
    ],
    "male": [
     "La strega fa bollire le suole di {A}: la pozione non basta e si va in paese a mollo in un catino."
    ]
   }
  },
  "Dentifricio Incantato": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha l'alito che ferma i viandanti: dopo la lavata di denti di {A}, lui corre a farsi vedere in giro.",
     "Il gigante dorme a bocca aperta: {A} spreme il dentifricio sul dente, lui si sveglia e corre allo specchio."
    ],
    "perde": [
     "Il gigante vuole un sorriso bianco: strizza tutto il tubetto di {A} in un sorriso solo."
    ],
    "ferito": [
     "Il gigante chiude la bocca mentre {A} lava: il braccio resta incastrato tra due molari."
    ],
    "male": [
     "Il gigante fa lavare tutti i suoi denti a {A}: sono trecento, e si torna a casa col braccio a pezzi."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa diventare neri i denti di {A}: una strofinata e brillano come lanterne.",
     "La strega fa uscire bolle dalla bocca di {A}: col dentifricio diventano bolle alla menta e finiscono."
    ],
    "perde": [
     "La strega dà a {A} un dente di lupo: il dentifricio lo scioglie, ma il tubetto lo tiene la strega."
    ],
    "ferito": [
     "La strega fa battere i denti di {A}: il dentifricio li calma, ma resta un dente che fischietta."
    ],
    "male": [
     "La strega fa crescere dentoni a {A}: il dentifricio li rende bianchi, non piccoli. Si va a casa."
    ]
   }
  },
  "Pozione dell'Unghia Lunga": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: a {A} cresce un'unghia lunghissima, gli fa il solletico e lui si gira.",
     "Il gigante si gratta la schiena e blocca il passo: {A} gliela gratta con l'unghione e lui fa largo."
    ],
    "perde": [
     "Il gigante usa la boccetta di {A} come ditale per la sua unghia: ci resta incastrata. Passo libero."
    ],
    "ferito": [
     "Il gigante fa braccio di ferro con le dita: l'unghia di {A} si spezza e il dito resta fasciato."
    ],
    "male": [
     "Il gigante vuole un grattaschiena privato: {A} gratta per ore e poi se la dà a gambe."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa prudere la schiena di {A} dove non si arriva: con l'unghione ci si gratta alla grande.",
     "La strega chiude {A} dentro una bolla stregata: un'unghiata lunga e la bolla fa «pop»."
    ],
    "perde": [
     "La strega cuce la tasca di {A} con un filo magico: l'unghia lo taglia, ma la boccetta rotola nel pozzo."
    ],
    "ferito": [
     "La strega appiccica un bottone sul naso di {A}: l'unghia lo stacca e lascia un graffietto in omaggio."
    ],
    "male": [
     "La strega fa prudere {A} ovunque: l'unghia non arriva e si corre dalla nonna a farsi grattare."
    ]
   }
  },
  "Limonata": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha caldo e sta di traverso: {A} gli offre limonata fresca, lui si alza a ringraziare.",
     "Il gigante dorme a bocca aperta: {A} gli spreme un limone sulla lingua e lui si gira dall'altra parte."
    ],
    "perde": [
     "Il gigante assaggia la limonata, la trova perfetta e si porta via la bottiglia di {A}."
    ],
    "ferito": [
     "Il gigante fa la smorfia per l'aspro: la faccia si stringe e il fiato scaraventa {A} su un sasso."
    ],
    "male": [
     "Il gigante vuole limonata tutta l'estate: {A} rinuncia al drago e torna a casa a spremere limoni."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa ridere {A} senza sosta: un sorso di limonata aspra e la risata si strozza di colpo.",
     "La strega dà a {A} il muso da pesce: la limonata fa fare una smorfia e la faccia torna a posto."
    ],
    "perde": [
     "La strega dà a {A} le guance di peperone: la limonata rinfresca, ma la strega la beve tutta."
    ],
    "ferito": [
     "La strega fa venire la sete a {A}: la limonata la spegne, ma la bocca resta stretta stretta."
    ],
    "male": [
     "La strega fa parlare {A} come un topolino: la limonata non basta, si va a casa a chiedere miele."
    ]
   }
  },
  "Pozione Sbagliata": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} gli dà quella sbagliata, gli cresce la barba fino ai piedi e ci inciampa.",
     "Il gigante vuole dormire: la pozione sbagliata di {A} lo fa cantare come un gallo e va a fare colazione."
    ],
    "perde": [
     "Il gigante legge l'etichetta di {A}, strizza gli occhi e lancia la boccetta oltre le montagne. Fuori!"
    ],
    "ferito": [
     "Il gigante dorme: {A} beve la roba sbagliata e le orecchie diventano due ventagli. ¦ Fa fresco."
    ],
    "male": [
     "Il gigante sbarra il passo: la pozione sbagliata fa di {A} una pera, che rotola fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega trasforma il naso di {A} in carota: la pozione sbagliata ne fa una rapa, poi torna un naso.",
     "La strega fa crescere a {A} una coda: la pozione sbagliata doveva darne due, invece la toglie."
    ],
    "perde": [
     "La strega dà a {A} le corna di cervo: lo sbaglio le fa cadere, ma la boccetta resta infilzata lì."
    ],
    "ferito": [
     "La strega fa ragliare {A}: la pozione sbagliata corregge in muggito. ¦ Un po' meglio, forse."
    ],
    "male": [
     "La strega fa {A} verde: la pozione aggiunge pois rosa e tocca tornare a casa tra le risate."
    ]
   }
  },
  "Boccetta Vuota": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} soffia nella boccetta vuota, fa un fischio cupo e lui scappa.",
     "Il gigante vuole un giocattolo: {A} gli regala la boccetta vuota e lui ci guarda dentro incantato. Si passa."
    ],
    "perde": [
     "Il gigante adora il vetro luccicante: agguanta la boccetta vuota di {A} e la mette sul comodino."
    ],
    "ferito": [
     "Il gigante blocca il passo: {A} lo abbaglia col vetro e il sole, ma si scotta la punta del naso."
    ],
    "male": [
     "Il gigante chiede cosa c'è dentro: niente. Offeso, chiude il passo per un mese e {A} torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa parlare {A} senza fine: le parole finiscono nella boccetta vuota, e il tappo le chiude.",
     "La strega lascia a {A} il singhiozzo: l'ultimo «hic» cade nella boccetta vuota e viene tappato."
    ],
    "perde": [
     "La strega fa fare bolle dal naso a {A}: finiscono nella boccetta, che la strega si porta via."
    ],
    "ferito": [
     "La strega fa soffiare {A} come un mantice: la boccetta raccoglie il vento, poi sbuffa in un occhio."
    ],
    "male": [
     "La strega dà a {A} un caldo d'agosto: la boccetta vuota non disseta, e si torna alla fontana di casa."
    ]
   }
  },
  "Pozione Lucidascarpe": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} gli lucida gli stivali, lui ci si specchia e va a mostrarli alla mamma.",
     "Il gigante dorme: {A} lucida la punta del suo stivale, il sole ci rimbalza e lui si scosta abbagliato."
    ],
    "perde": [
     "Il gigante ha due stivali enormi: per lucidarli {A} consuma tutto il barattolo."
    ],
    "ferito": [
     "Il gigante con lo stivale lucidato prova un calcio: un cespuglio vola in testa a {A}."
    ],
    "male": [
     "Il gigante assume {A} come lustrascarpe per le sue mille scarpe: fuga da una finestra verso casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega obbliga i piedi di {A} a saltare nelle pozzanghere: le scarpe lucide si rifiutano di sporcarsi.",
     "La strega fa camminare {A} a zigzag: le scarpe lucidissime riflettono la via diritta e si va avanti."
    ],
    "perde": [
     "La strega infanga le scarpe di {A}: la lucida vince, ma il barattolo resta vuoto."
    ],
    "ferito": [
     "La strega mette a {A} scarpe che ballano: la lucida le rende vanitose, e una si ferma a specchiarsi."
    ],
    "male": [
     "La strega fa impantanare {A}: le scarpe lucide, schizzinose, girano i tacchi e riportano a casa."
    ]
   }
  },
  "Pozione delle Orecchie d'Asino": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} beve, spuntano orecchie d'asino e lui ride tanto che si sposta.",
     "Il gigante cerca la pecora: {A} sente belare con le orecchie d'asino, indica il punto e lui corre."
    ],
    "perde": [
     "Il gigante vuole orecchie per sentire la pecora: ruba a {A} la boccetta e scala il monte a orecchie tese."
    ],
    "ferito": [
     "Il gigante dorme: {A} sente ogni russata con le orecchie d'asino e gli resta un fischio in testa."
    ],
    "male": [
     "Il gigante gioca al mercato: scambia {A} per un asino e riporta la bestia alla stalla di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega tappa le orecchie di {A}: con quelle d'asino si sente tutto, pure la parola magica.",
     "La strega chiude il naso di {A}: con due orecchie grandi da sventolare ci si fa aria e tutto si stappa."
    ],
    "perde": [
     "La strega fa parlare {A} troppo piano: le orecchie d'asino sentono, ma la strega tiene la boccetta."
    ],
    "ferito": [
     "La strega lancia l'eco su {A}: le orecchie nuove la scacciano, ma una resta penzoloni."
    ],
    "male": [
     "La strega fa ragliare {A}: con le orecchie d'asino il raglio è perfetto e si va a casa a raccontarlo."
    ]
   }
  },
  "Camomilla": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra la strada, nervoso: {A} gli offre camomilla e lui si accuccia da un lato.",
     "Il gigante cerca la pecora agitatissimo: con la camomilla di {A} si calma e la trova sulla propria testa."
    ],
    "perde": [
     "Il gigante vuole dormire in pace: si tiene la camomilla di {A} sul comodino. Buonanotte."
    ],
    "ferito": [
     "Il gigante, calmo di camomilla, si siede sopra il piede di {A} e si mette a sospirare di pace."
    ],
    "male": [
     "Il gigante offre a {A} la camomilla della buonanotte: ci si sveglia nel letto di casa, a caccia finita."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa tremare le mani di {A} come foglie: una camomilla e le dita tornano ferme per bene.",
     "La strega mette a {A} i nervi a fior di pelle: un sorso di camomilla e torna la calma del pescatore."
    ],
    "perde": [
     "La strega fa agitare {A} come una trottola: la camomilla frena, poi la strega si beve il resto."
    ],
    "ferito": [
     "La strega fa battere il cuore di {A} a tamburo: la camomilla aiuta, ma l'occhio continua a tremare."
    ],
    "male": [
     "La strega toglie a {A} ogni pace: tre tazze di camomilla e il risveglio è in paese, col gallo."
    ]
   }
  },
  "Pozione della Pancia che Brontola": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: la pancia di {A} brontola come un temporale e lui scappa a coprire il bucato.",
     "Il gigante blocca il passo: la pancia di {A} ringhia tanto forte che lui cede per paura di un orso."
    ],
    "perde": [
     "Il gigante vuole una pancia che canta: porta la pozione di {A} al coro del paese."
    ],
    "ferito": [
     "Il gigante gioca a fare l'orco: la pancia di {A} brontola in risposta e sveglia un mal di stomaco."
    ],
    "male": [
     "Il gigante sente la pancia di {A}, gli viene fame e porta tutti a cena al villaggio. Fine caccia."
    ]
   },
   "fattura": {
    "ok": [
     "La strega lancia il silenzio su {A}: la pancia brontola così forte che il silenzio si rompe.",
     "La strega fa addormentare {A}: la pancia tuona e fa da sveglia. La fattura scappa via impaurita."
    ],
    "perde": [
     "La strega dà a {A} la voce di una pulce: la pancia brontola per due, ma la strega intasca la boccetta."
    ],
    "ferito": [
     "La strega fa fare le bolle a {A}: il brontolio le scoppia, ma la pancia continua a protestare."
    ],
    "male": [
     "La strega dà a {A} una fame che non passa: la pancia suona tanto che si va a pranzo a casa."
    ]
   }
  },
  "Pozione del Mignolo Lungo": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sfida i viandanti ai mignoli: a {A} cresce il mignolo e vince per tre a zero.",
     "Il gigante blocca il passo: {A} col mignolo lungo gli fa il solletico all'orecchio e lui scappa."
    ],
    "perde": [
     "Il gigante vuole allungare il mignolo pure lui: versa la boccetta di {A} sul dito e la scaraventa via."
    ],
    "ferito": [
     "Il gigante stringe forte il mignolo di {A} per fare un patto: resta storto come un uncino."
    ],
    "male": [
     "Il gigante giura amicizia col mignolo e non molla più: per liberarsi {A} scappa fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega infila un tappo nell'orecchio di {A}: il mignolo lungo arriva in fondo e lo stappa.",
     "La strega infila la chiave di casa di {A} in una fessura: il mignolo lungo la pesca subito."
    ],
    "perde": [
     "La strega nasconde un sassolino nello stivale di {A}: il mignolo lo sfila, poi la boccetta cade nel rio."
    ],
    "ferito": [
     "La strega fa cadere un anello stregato sul naso di {A}: il mignolo lo sfila, graffiando un po'."
    ],
    "male": [
     "La strega fa venire a {A} il solletico: il mignolo lo peggiora e tra le risate ci si dimentica il drago."
    ]
   }
  },
  "Pozione Spegnicandele": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme solo con la candela accesa: {A} la spegne, lui si sveglia e corre a riaccenderla.",
     "Il gigante fa la guardia a lume di candela: {A} la spegne e al buio passa tra le sue gambe."
    ],
    "perde": [
     "Il gigante ha cento candele sulla torta: requisisce la pozione di {A} e corre a festeggiare."
    ],
    "ferito": [
     "Il gigante blocca il passo con una torcia: {A} la spegne, inciampa al buio e sbuccia un gomito."
    ],
    "male": [
     "Il gigante festeggia il compleanno: {A} gli spegne la torta, lui si offende e rimanda tutti a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega accende una candela nera sul naso di {A}: un soffio di pozione e la fattura si spegne.",
     "La strega fa brillare le orecchie di {A} come lanterne: la pozione le spegne e l'incanto finisce lì."
    ],
    "perde": [
     "La strega fa fumare il cappello di {A}: la pozione lo spegne, poi la strega si prende il resto."
    ],
    "ferito": [
     "La strega fa scintillare i capelli di {A}: la pozione li spegne a metà, e una ciocca fuma ancora."
    ],
    "male": [
     "La strega dà a {A} caldo ai piedi: la pozione spegne solo candele, e si va a casa al secchio."
    ]
   }
  },
  "Sciroppo d'Acero": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante fa frittelle sul passo: {A} gliele bagna di sciroppo e lui fa strada per la gioia.",
     "Il gigante dorme: {A} gli versa lo sciroppo sul dito, lui se lo ciuccia nel sonno e si volta."
    ],
    "perde": [
     "Il gigante è goloso: si versa sulle dita tutto lo sciroppo di {A} e tiene la bottiglia da leccare."
    ],
    "ferito": [
     "Il gigante sbarra il passo: {A} lo unge di sciroppo, ci si appiccica e perde un ciuffo di capelli."
    ],
    "male": [
     "Il gigante vuole frittelle ogni giorno: per non fare il cuoco per la vita {A} torna in paese."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa dire a {A} solo cattiverie: un cucchiaio di sciroppo e le trasforma in complimenti.",
     "La strega rende amaro tutto il mondo di {A}: lo sciroppo lo addolcisce e la strega si offende."
    ],
    "perde": [
     "La strega inacidisce la voce di {A}: lo sciroppo la addolcisce, poi la strega si tiene il resto."
    ],
    "ferito": [
     "La strega inacidisce l'umore di {A}: lo sciroppo aiuta, ma le dita restano appiccicate tra loro."
    ],
    "male": [
     "La strega riempie di aceto ogni parola di {A}: lo sciroppo finisce presto e si rinuncia al drago."
    ]
   }
  },
  "Pozione del Fischio": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} fischia così forte che la sua pecora arriva correndo e lui la segue.",
     "Il gigante dorme: {A} fischia un motivetto e lui, ancora sognando, marcia a lato del sentiero."
    ],
    "perde": [
     "Il gigante vuole fischiare: si prende la boccetta di {A} e va fischiando sul monte di là."
    ],
    "ferito": [
     "Il gigante gioca a richiamare i cani: {A} fischia, ne arrivano venti e uno morde lo stivale."
    ],
    "male": [
     "Il gigante grida «ancora!»: {A} fischia fino a sera, finisce il fiato e torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega toglie le parole a {A}: si risponde a fischi, la strega non capisce e si arrende.",
     "La strega chiude la bocca di {A}: il fischio apre le labbra e la fattura vola fuori in un trillo."
    ],
    "perde": [
     "La strega fa singhiozzare {A}: a ogni hic un fischio, e la strega, divertita, si tiene la boccetta."
    ],
    "ferito": [
     "La strega fa tremare le gambe di {A}: a fischiare si calmano, ma le guance fanno male."
    ],
    "male": [
     "La strega fa fischiare il naso di {A}: nasce un duetto così bello che si torna al villaggio a suonare."
    ]
   }
  },
  "Pozione che Sa di Pesce": {
   "tag": "",
   "gigante": {
    "ok": [
     "Un gattone del gigante sbarra il passo: {A} sa di pesce, il gatto lo segue e il gigante segue il gatto.",
     "Il gigante sbarra la strada: {A} stappa la roba di pesce, lui fa «puah» e si tappa il naso lontano."
    ],
    "perde": [
     "Il gigante mette la boccetta di {A} come esca e va a pescare al fiume, fischiettando."
    ],
    "ferito": [
     "Il gigante ha un gabbiano: la pozione fa sapere {A} di sardina e il gabbiano becca il ciuffo."
    ],
    "male": [
     "Il gigante vuole friggere il pesce e guarda {A}: per non finire in padella si torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega manda zanzare a inseguire {A}: il tanfo di pesce le fa scappare a gambe all'aria.",
     "La strega fa addormentare {A} in piedi: il saporaccio di pesce sveglia di colpo, e la strega storce il naso."
    ],
    "perde": [
     "La strega fa miagolare i sassi intorno a {A}: il pesce li distrae, ma la boccetta finisce ai gatti."
    ],
    "ferito": [
     "La strega fa cantare {A}: il pesce spegne il canto, ma ora tutti i gatti seguono quei calzoni."
    ],
    "male": [
     "La strega fa {A} un po' pesce: la pozione peggiora e si torna in paese dentro un secchio."
    ]
   }
  },
  "Inchiostro Simpatico": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} gli scrive un biglietto che non si vede, lui lo cerca e si sposta.",
     "Il gigante dorme: {A} gli disegna baffi invisibili che al sole compaiono, e lui corre allo specchio."
    ],
    "perde": [
     "Il gigante vuole scrivere segreti: confisca l'inchiostro di {A} per il suo diario segreto."
    ],
    "ferito": [
     "Il gigante cerca un biglietto della pecora: l'inchiostro cade e sul viso di {A} resta un baffo nero."
    ],
    "male": [
     "Il gigante scrive a {A} un invito invisibile: al fuoco compare «torna a casa», e si obbedisce."
    ]
   },
   "fattura": {
    "ok": [
     "La strega scrive la fattura sul braccio di {A}: l'inchiostro simpatico la cancella con un baffo.",
     "La strega fa parlare {A} a vanvera: la frase magica scritta invisibile la confonde e l'incanto cade."
    ],
    "perde": [
     "La strega dà a {A} le orecchie lunghe: si scrive l'antidoto, ma la strega strappa penna e boccetta."
    ],
    "ferito": [
     "La strega macchia di viola il naso di {A}: l'inchiostro lo sbianca tranne in un punto. Un puntino."
    ],
    "male": [
     "La strega scrive una fattura invisibile sulla schiena di {A}: per trovarla serve lo specchio di casa."
    ]
   }
  },
  "Pozione delle Pieghe": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo col suo vestito nuovo: {A} lo riempie di pieghe e lui corre a stirarlo.",
     "Il gigante sta disteso sul passo come un lenzuolo: {A} lo piega in quattro e passa."
    ],
    "perde": [
     "Il gigante vuole la camicia a soffietto: si tiene la boccetta di {A} per stirarsela al contrario."
    ],
    "ferito": [
     "Il gigante dorme: la pozione gli spiegazza il cuscino, lui si gira e schiaccia l'elmo di {A}."
    ],
    "male": [
     "Il gigante vuole il bucato piegato: {A} lo piega fino a domenica, poi scappa a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega allunga le braccia di {A} fino a terra: la pozione le piega come un ventaglio, a posto.",
     "La strega gonfia {A} come una vela: la pozione fa le pieghe, l'aria esce e la pancia torna piatta."
    ],
    "perde": [
     "La strega allunga il collo di {A}: la pozione lo ripiega, poi la boccetta resta in una piega."
    ],
    "ferito": [
     "La strega allunga la lingua di {A}: le pieghe la accorciano, ma ora parla con la zeppola."
    ],
    "male": [
     "La strega fa crescere a {A} gambe da trampoli: la pozione le piega e si torna a casa a molla."
    ]
   }
  },
  "Pozione per Sole Sopracciglia": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} beve e le sopracciglia ballano così bene che lui ci si incanta.",
     "Il gigante dorme: {A} gli solletica il naso con due lunghissimi peli sopra gli occhi, e lui si gira."
    ],
    "perde": [
     "Il gigante ha la fronte pelata: si prende la boccetta di {A} e va a specchiarsi nel lago."
    ],
    "ferito": [
     "Il gigante cerca la pecora: le sopracciglia di {A} sembrano lana e lui le tira fino a fare male."
    ],
    "male": [
     "Il gigante adora la fronte pelosa di {A} e vuole pettinarla ogni mattina: si scappa a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa parlare {A} a monosillabi: la fronte fa un discorso intero e la fattura si arrende.",
     "La strega fa saltellare {A} come una pulce: i peli sulla fronte legano i piedi e la fattura cade."
    ],
    "perde": [
     "La strega fa sparire il mento a {A}: spuntano peli sulla fronte, e la strega scappa con la boccetta."
    ],
    "ferito": [
     "La strega lancia il sonno a {A}: la pozione tiene le palpebre su, ma fanno male le tempie."
    ],
    "male": [
     "La strega fa piangere {A}: i peli sulla fronte fanno da tenda agli occhi e si torna a casa a tentoni."
    ]
   }
  },
  "Aceto della Locanda": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} gli offre un goccio di aceto, lui fa una smorfia e si ritira.",
     "Il gigante dorme: {A} gli passa l'aceto sotto il naso, lui si sveglia e corre a bere al torrente."
    ],
    "perde": [
     "Il gigante vuole condire l'insalata: versa tutto l'aceto di {A} nel piatto e va nel suo orto."
    ],
    "ferito": [
     "Il gigante sbarra la strada: {A} spruzza aceto, un po' torna indietro e brucia gli occhi."
    ],
    "male": [
     "Il gigante crede l'aceto un succo e vuole che {A} gliene porti ancora: fuga fino alla locanda."
    ]
   },
   "fattura": {
    "ok": [
     "La strega incolla a {A} un sorriso fisso: un sorso d'aceto e la faccia torna seria in un lampo.",
     "La strega fa dire a {A} «sì» a ogni domanda: l'aceto fa fare una boccaccia e spunta un bel «no»."
    ],
    "perde": [
     "La strega fa zampettare {A} come una gallina: l'aceto la ferma, ma la strega si prende la bottiglia."
    ],
    "ferito": [
     "La strega fa fare a {A} occhi dolci a tutti: l'aceto rimedia, ma la bocca resta a becco di gallina."
    ],
    "male": [
     "La strega rende la voce di {A} dolce come miele: l'aceto non basta e tocca fare moine in paese."
    ]
   }
  },
  "Pozione del Quasi Volo": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante dorme di traverso: {A} galleggia a un palmo da terra e scivola sulle sue dita senza toccarle.",
     "Il gigante gioca a saltare i fossi: {A} quasi vola e fa un salto lungo che lo lascia a bocca aperta."
    ],
    "perde": [
     "Il gigante vuole saltare più in alto: si prende la boccetta di {A} e rimbalza via tra i monti."
    ],
    "ferito": [
     "Il gigante fa la guardia: {A} si alza a mezz'aria e sbatte il ginocchio contro il suo naso."
    ],
    "male": [
     "Il gigante soffia: {A} galleggia a un dito da terra, il vento spinge fino a casa e lì si resta."
    ]
   },
   "fattura": {
    "ok": [
     "La strega incolla i piedi di {A} a terra: un quasi volo basta a staccarli, di un soffio.",
     "La strega mette a {A} un macigno sulla schiena: si galleggia un palmo e il masso scivola giù."
    ],
    "perde": [
     "La strega fa piovere sassi su {A}: il quasi volo li fa schivare, ma la boccetta cade di tasca."
    ],
    "ferito": [
     "La strega fa pizzicare i piedi di {A}: a mezz'aria smettono, ma l'atterraggio è di sedere."
    ],
    "male": [
     "La strega fa volare il cappello di {A} fino a casa: il quasi volo lo insegue e si arriva fin lì."
    ]
   }
  },
  "Bava di Lumaca": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante vanitoso sbarra il passo: {A} gli spalma la bava sul viso e lui chiude gli occhi, felice.",
     "Il gigante gioca a correre: {A} gli unge le suole di bava e lui scivola piano piano giù per la valle."
    ],
    "perde": [
     "Il gigante crede sia crema di bellezza: si spalma tutta la bava di {A} e ringrazia."
    ],
    "ferito": [
     "Il gigante dorme: {A} mette la bava sul sentiero, ci resta una scarpa e pure il calzino."
    ],
    "male": [
     "Il gigante vuole una maschera di bellezza al giorno: {A} fa il lumacaio e alla sera se la svigna."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa correre i piedi di {A} senza freni: un velo di bava e il passo torna bello lento.",
     "La strega fa parlare {A} a cento all'ora: la bava di lumaca rallenta tutto fino a una bella pausa."
    ],
    "perde": [
     "La strega fa saltellare {A} come un grillo: la bava frena, ma il barattolo resta incollato a un sasso."
    ],
    "ferito": [
     "La strega mette il turbo alle mani di {A}: la bava le rallenta, ma ora si attaccano a tutto."
    ],
    "male": [
     "La strega fa frullare le gambe di {A}: la bava esagera e a passo di lumaca si rincasa."
    ]
   }
  },
  "Pozione della Voce da Papera": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} beve e fa «qua qua», lui ride così tanto che rotola di lato.",
     "Il gigante cerca la sua paperella di legno: con la voce da papera {A} gliela fa ritrovare. ¦ Qua."
    ],
    "perde": [
     "Il gigante vuole comandare le papere: prende la boccetta di {A} e corre allo stagno a fare «qua»."
    ],
    "ferito": [
     "Il gigante lancia pane alle papere: {A} fa «qua» e si prende un panino secco sul naso."
    ],
    "male": [
     "Uno stormo di papere sente la voce di {A} e scatta l'adozione: si va a vivere allo stagno. Addio drago."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa parlare {A} con voce di gigante: il «qua» la rimpicciolisce e torna la voce di sempre.",
     "La strega fa ragliare {A}: un bel «qua» litiga col raglio e dopo un minuto se ne vanno tutti e due."
    ],
    "perde": [
     "La strega ruba le vocali di {A}: una papera le riporta e per compenso nuota via con la boccetta."
    ],
    "ferito": [
     "La strega fa cantare {A} come all'opera: un «qua» ferma l'acuto, ma resta un gran mal di gola."
    ],
    "male": [
     "La strega risponde «qua» a ogni «qua» di {A}: la gara dura tre giorni, poi si va a casa senza voce."
    ]
   }
  },
  "Pozione del Ricciolo": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha la testa lucida e piange: {A} gli regala un ricciolo e lui corre a mostrarlo alla mamma.",
     "Il gigante blocca il passo: {A} fa arricciare la sua barba a molle e lui ci gioca. Via libera."
    ],
    "perde": [
     "Il gigante vuole farsi la permanente: si rovescia la boccetta di {A} in testa e va dal barbiere."
    ],
    "ferito": [
     "Il gigante tira un ricciolo di {A} come una molla: torna indietro e lascia il naso rosso."
    ],
    "male": [
     "I riccioli di {A} si attorcigliano a un albero: si aspetta lì che tornino lisci, e addio drago."
    ]
   },
   "fattura": {
    "ok": [
     "La strega liscia i capelli di {A} con la colla: un ricciolo spunta, poi tutta la chioma rimbalza.",
     "La strega fa parlare {A} in linea retta, noiosissimo: un ricciolo sulla lingua e le frasi ballano."
    ],
    "perde": [
     "La strega fa crescere peli alle orecchie di {A}: il ricciolo li arrotola via, boccetta compresa."
    ],
    "ferito": [
     "La strega mette a {A} una treccia magica: il ricciolo la scioglie, ma il collo resta storto."
    ],
    "male": [
     "La strega arriccia il sentiero di {A} come un truciolo: gira e rigira, si arriva al portone di casa."
    ]
   }
  },
  "Tisana Fredda": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha caldo e sbarra il passo: {A} gli offre tisana gelata e lui, felice, va all'ombra.",
     "Il gigante dorme con la bocca aperta: {A} gli versa la tisana fredda sulla lingua e lui si gira. ¦ Brr."
    ],
    "perde": [
     "Il gigante scopre che la tisana fredda è il suo gusto preferito: si porta via la bottiglia di {A}."
    ],
    "ferito": [
     "Il gigante beve la tisana e rabbrividisce: la sua scossa fa cadere una pigna in testa a {A}."
    ],
    "male": [
     "Il gigante dice che va calda: {A} torna al villaggio a scaldarla e, col fuoco acceso, ci resta."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa fumare le orecchie di {A}: un sorso fresco e il fumo si spegne con un sospiro.",
     "La strega fa agitare {A} come un coniglio: la tisana fredda calma tutto, pure il codino stregato."
    ],
    "perde": [
     "La strega fa sudare {A}: la tisana rinfresca, ma la strega se la mette nel suo frigo."
    ],
    "ferito": [
     "La strega mette a {A} la lingua che scotta: la tisana la spegne, ma ora si parla con la zeppola."
    ],
    "male": [
     "La strega fa venire a {A} il raffreddore: la tisana fredda peggiora tutto, si torna a letto."
    ]
   }
  },
  "Pozione del Dito Luminoso": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante cerca il calzino sotto il letto: {A} accende il dito e glielo trova. Lui si scansa felice.",
     "Il gigante sbarra il passo al buio: {A} accende il dito luminoso come un faro e lui, abbagliato, si sposta."
    ],
    "perde": [
     "Il gigante vuole una lucina per leggere: tiene la boccetta di {A} nel suo libro di fiabe."
    ],
    "ferito": [
     "Il gigante crede che il dito di {A} sia una lucciola e chiude la mano: resta un dito schiacciato."
    ],
    "male": [
     "Il dito luminoso di {A} indica la strada di casa: è così chiara che ci si va senza pensarci."
    ]
   },
   "fattura": {
    "ok": [
     "La strega tinge di nero i denti di {A}: un raggio dal dito luminoso e tornano bianchissimi.",
     "La strega chiude {A} in un armadio stregato: il dito fa luce, si trova la maniglia e si esce."
    ],
    "perde": [
     "La strega spegne gli occhi di {A}: il dito rimedia, ma la boccetta, al buio, sparisce."
    ],
    "ferito": [
     "La strega fa gonfiare un pollice a {A}: il dito luminoso lo sgonfia, ma resta il formicolio."
    ],
    "male": [
     "La strega manda falene su quel dito acceso: sono così tante che {A} vola fino alla lampada di casa."
    ]
   }
  },
  "Pozione del Rossetto": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante fa il broncio sul passo: {A} mette il rossetto, gli stampa un bacio sul ginocchio e lui ride.",
     "Il gigante si trucca per un appuntamento: {A} gli presta il rossetto e lui va di corsa al ballo."
    ],
    "perde": [
     "La gigantessa passa di lì, si prende il rossetto di {A} e il gigante le va dietro. Passo libero."
    ],
    "ferito": [
     "Il gigante ride del rossetto e dà una pacca sulla spalla: {A} resta con la spalla che scricchiola."
    ],
    "male": [
     "Il gigante vuole un truccatore fisso: {A} se la svigna fino a casa, col rossetto ancora sulle labbra."
    ]
   },
   "fattura": {
    "ok": [
     "La strega sbianca le labbra di {A}: il rossetto le colora e torna pure il sorriso di prima.",
     "La strega chiude la bocca di {A} col cemento magico: un velo di rossetto e si riapre con uno schiocco."
    ],
    "perde": [
     "La strega fa parlare {A} a sbuffi: il rossetto ferma tutto, ma la strega se lo mette lei."
    ],
    "ferito": [
     "La strega fa nascere baffi a {A}: il rossetto li scioglie, ma il labbro prude fino a sera."
    ],
    "male": [
     "La strega fa baciare a {A} ogni cosa: il rossetto finisce e si va a casa a baciare il cuscino."
    ]
   }
  },
  "Pozione delle Lenticchie": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo affamato: {A} fa apparire un paiolo di lenticchie e lui ci si tuffa dentro.",
     "Il gigante conta le monete: {A} gli offre lenticchie, lui le crede soldini e le porta in banca."
    ],
    "perde": [
     "Il gigante fa il cenone di Capodanno: si tiene la boccetta di {A} per le lenticchie di famiglia."
    ],
    "ferito": [
     "Il gigante sbarra la via: {A} gli tende un piatto, il piatto pesa e scotta un po' le dita."
    ],
    "male": [
     "Le lenticchie sono tante che {A} rinuncia al tesoro: torna a casa a mangiarle con calma."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa parlare {A} di povertà: un cucchiaio di lenticchie e la sfortuna se ne va. ¦ Din.",
     "La strega fa tremare di freddo {A}: un piatto caldo di lenticchie e il tremolio finisce."
    ],
    "perde": [
     "La strega fa perdere l'appetito a {A}: le lenticchie lo riportano e la strega si prende la boccetta."
    ],
    "ferito": [
     "La strega cambia i bottoni di {A} in sassi: le lenticchie li rifanno, ma resta il mal di pancia."
    ],
    "male": [
     "La strega allunga la mano sulle lenticchie di {A}: per salvarle si corre a mangiarle a casa propria."
    ]
   }
  },
  "Pozione del Mal di Testa": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo cantando a squarciagola: {A} stappa, lui tace, si tiene la testa e se ne va.",
     "Il gigante vuole giocare a tamburi: col mal di testa di {A} dice «meglio un pisolino» e sgombera la via."
    ],
    "perde": [
     "Il gigante vuole una scusa per non andare al lavoro: tiene la boccetta di {A} per ogni lunedì."
    ],
    "ferito": [
     "Il gigante ha la testa che gli scoppia e si siede di colpo: la scossa fa girare la testa a {A}."
    ],
    "male": [
     "Il mal di testa è contagioso: il gigante va a dormire e {A} pure, ma a casa, nel suo letto."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa cantare {A} a ripetizione: un mal di testa lampo, zitti tutti, e la canzone finisce.",
     "La strega fa fare a {A} capriole: la testa gira, ci si siede e la fattura cade dal cappello."
    ],
    "perde": [
     "La strega manda fischi nelle orecchie di {A}: la pozione li copre, poi la boccetta esplode. Pum."
    ],
    "ferito": [
     "La strega fa suonare campanelle in testa a {A}: smettono, ma resta un bernoccolo che dondola."
    ],
    "male": [
     "La strega fa parlare {A} in coro: il mal di testa è tale che si torna al silenzio di casa."
    ]
   }
  },
  "Pozione dell'Applauso": {
   "tag": "r",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} fa partire un applauso, lui fa l'inchino e scivola di lato.",
     "Il gigante canta stonato: {A} scatena un applauso, lui va a fare il bis in tutta la valle."
    ],
    "perde": [
     "Il gigante vuole sentirsi amato: tiene la boccetta di {A} per applaudirsi ogni sera."
    ],
    "ferito": [
     "Il gigante, emozionato, batte le mani troppo forte: l'onda d'aria sbatte {A} contro un sasso."
    ],
    "male": [
     "L'applauso di {A} attira la banda del villaggio: tutti a casa in corteo, a festeggiare."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa nascondere {A} dietro un velo di vergogna: un applauso e il velo vola via.",
     "La strega parla e parla su {A}: parte un applauso, lei si inchina e dimentica la fattura."
    ],
    "perde": [
     "La strega spegne l'entusiasmo di {A}: l'applauso lo riaccende, ma la boccetta vola tra la folla."
    ],
    "ferito": [
     "La strega fa tremare le mani di {A}: applaudendo si fermano, ma ora bruciano i palmi."
    ],
    "male": [
     "La strega chiede il bis: {A}, per non fermare l'applauso, batte le mani fino a casa."
    ]
   }
  },
  "Pozione dell'Odore di Pane": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante sbarra il passo: {A} stappa odore di pane caldo e lui corre dal fornaio di là dal monte.",
     "Il gigante dorme di traverso: {A} gli fa annusare il pane, lui rotola nel sonno verso la cucina."
    ],
    "perde": [
     "Il gigante chiude gli occhi, annusa e dice «casa»: si tiene la boccetta di {A} per le sere tristi."
    ],
    "ferito": [
     "Il gigante sogna un panino e, al profumo, dà un morsetto al gomito di {A}: resta lo stampo dei denti."
    ],
    "male": [
     "L'odore di pane è così buono che {A} lo segue fino al forno del villaggio. E lì si ferma."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa puzzare di muffa {A}: un soffio di pane caldo e la muffa scappa, vergognandosi.",
     "La strega mette a {A} il muso lungo: un profumo di pane caldo e il sorriso torna subito."
    ],
    "perde": [
     "La strega fa starnazzare {A}: col pane si calma, ma le oche della strega si mangiano la boccetta."
    ],
    "ferito": [
     "La strega mette a {A} il naso tappato: il profumo di pane lo apre, ma fa gorgogliare la pancia."
    ],
    "male": [
     "La strega apre un forno fantasma: {A} segue il profumo fino a casa, dove la nonna aspetta."
    ]
   }
  },
  "Pozione della Statua": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante cerca i viandanti: {A} si fa statua di marmo, lui passa oltre e il sentiero resta libero.",
     "Il gigante gioca alle belle statuine: {A} beve e non muove un sopracciglio. Lui perde e si sposta."
    ],
    "perde": [
     "Il gigante vuole un giardino da re: si tiene la boccetta di {A} per farsi un monumento."
    ],
    "ferito": [
     "Il gigante scambia la statua di {A} per un attaccapanni: il cappello pesa e il collo scricchiola."
    ],
    "male": [
     "La statua di {A} regge troppo bene: quando si scioglie è notte e c'è solo la strada di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa tremare {A} senza sosta: un sorso di statua ferma tutto, anche l'incantesimo.",
     "La strega lancia il solletico a {A}: la statua non ride e la strega, delusa, si arrende."
    ],
    "perde": [
     "La strega fa saltare i piedi di {A}: la statua li ferma, ma la boccetta cade dalle dita di marmo."
    ],
    "ferito": [
     "La strega fa parlare {A} a raffica: la statua tace, ma una mascella resta un po' dura."
    ],
    "male": [
     "La strega tiene la statua di {A} come soprammobile: quando si scioglie, la caccia è finita da un pezzo."
    ]
   }
  },
  "Latte Quasi Fresco": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante non si muove perché il suo gattino piange: {A} gli dà il latte e tutti fanno strada.",
     "Il gigante ha il peperoncino in bocca e strilla: {A} gli versa il latte e lui, grato, lascia il passo."
    ],
    "perde": [
     "Il gigante assaggia il latte di {A}, lo mette in un barattolo per fare il formaggio e se ne va."
    ],
    "ferito": [
     "Il gigante sputa il latte acido: {A} vola in un cespuglio di ortiche ed esce con le bolle sul naso."
    ],
    "male": [
     "Il gigante pretende il latte fresco fresco: {A} va a cercare una mucca a casa e ci resta a cena."
    ]
   },
   "fattura": {
    "ok": [
     "La strega brucia la lingua di {A}: un goccio di latte e il fuoco si spegne, con baffo bianco.",
     "La strega fa arrabbiare {A} per niente: un latte tiepido dal vasetto e torna il buonumore."
    ],
    "perde": [
     "La strega fa miagolare {A}: un goccio di latte e torna la voce, ma il gatto nero scappa con la bottiglia."
    ],
    "ferito": [
     "La strega pizzica la gola di {A}: il latte aiuta, ma ogni tanto scappa ancora un miagolio."
    ],
    "male": [
     "La strega fa cagliare il latte e la pancia di {A}: si corre al bagno di casa. La caccia è finita."
    ]
   }
  },
  "Pozione delle Guance Rosse": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante è di guardia: {A} accende due guance rosso fuoco, lui crede che scottino e si scansa.",
     "Il gigante timido sbarra il passo: {A} arrossisce più di lui, lui ride e si sente meno solo. Passo libero."
    ],
    "perde": [
     "Il gigante vuole fare colpo sulla gigantessa: si versa la boccetta di {A} sulle guance."
    ],
    "ferito": [
     "Il gigante crede che le guance di {A} siano mele: un pizzicotto lascia il segno fino a domani."
    ],
    "male": [
     "Il gigante vuole fare la marmellata con quelle guance di mela: {A} se la svigna fino a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega sbianca {A} come un fantasma: un sorso e tornano le guance rosee e il buonumore.",
     "La strega fa ragliare {A}: le guance si accendono per la vergogna e il raglio scappa via."
    ],
    "perde": [
     "La strega spaventa {A} finché sbianca: la pozione ridà colore, poi la strega ruba il resto."
    ],
    "ferito": [
     "La strega mette a {A} un velo verde in faccia: il rosso lo scaccia, ma restano le orecchie calde."
    ],
    "male": [
     "La strega fa arrossire {A} così forte che per la timidezza ci si chiude in camera. A casa."
    ]
   }
  },
  "Pozione della Goccia al Naso": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante blocca il passo: {A} fa cadere una goccia enorme dal naso e lui scappa per non bagnarsi.",
     "Il gigante ha le labbra secche come sabbia: la goccia al naso di {A} fa da pozzo e lui ringrazia."
    ],
    "perde": [
     "Il gigante vuole innaffiare i fiori: si prende la boccetta di {A} e va a gocciolare sull'orto."
    ],
    "ferito": [
     "Il gigante offre a {A} un fazzoletto grande come un lenzuolo: ci si inciampa e il mento paga."
    ],
    "male": [
     "La goccia di {A} diventa un torrente: tocca seguirlo, e il torrente porta dritto al mulino di casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega chiude il naso di {A} con la cera: la goccia magica la scioglie e il naso respira.",
     "La strega accende scintille sotto il naso di {A}: una goccia caduta al momento giusto le spegne."
    ],
    "perde": [
     "La strega fa parlare {A} col naso: la goccia lava tutto e la boccetta finisce nel fazzoletto."
    ],
    "ferito": [
     "La strega fa fiorire il naso di {A}: la goccia annaffia il fiore fino a farlo cadere, resta il prurito."
    ],
    "male": [
     "La strega si offende per la goccia sul suo tappeto e rispedisce {A} a casa con la scopa."
    ]
   }
  },
  "Pozione dei Calzini Asciutti": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante ha i piedi nel torrente e non si muove: {A} gli asciuga i calzini e lui va a camminare.",
     "Il gigante si lamenta dei calzini bagnati: con due gocce di {A} tornano soffici e lui fa strada. ¦ Ahh."
    ],
    "perde": [
     "Il gigante ha un intero bucato fradicio: si tiene la boccetta di {A} e corre a stendere."
    ],
    "ferito": [
     "Il gigante, felice, si toglie il calzino asciutto per farlo annusare a {A}. Un colpo al naso."
    ],
    "male": [
     "Il gigante vuole tutti i suoi calzini asciutti: sono cento, e {A} torna a casa a stenderli."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa piovere nelle scarpe di {A}: con la pozione i calzini tornano secchi. La fattura sbuffa.",
     "La strega fa starnutire {A} per i piedi freddi: calzini caldi e asciutti, lo starnuto si spegne."
    ],
    "perde": [
     "La strega allaga gli stivali di {A}: la pozione li asciuga, ma la boccetta cola a picco nella pozzanghera."
    ],
    "ferito": [
     "La strega mette a {A} un calzino stregato: la pozione lo calma, ma il tallone prude ancora."
    ],
    "male": [
     "La strega fa bagnare tutto il bosco: l'unico posto asciutto è il camino di {A}. Ci si va."
    ]
   }
  },
  "Pozione del Ballo del Mattone": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante è fermo sul passo: {A} balla il lento su una sola mattonella, lui piange di nostalgia e va.",
     "Il gigante ha una festa e non sa ballare: {A} gli mostra il mattone e lui va a provarlo sul monte."
    ],
    "perde": [
     "Il gigante, romantico, si tiene la boccetta di {A} per invitare la gigantessa alla sagra."
    ],
    "ferito": [
     "Il gigante vuole ballare con {A}: un passo sbagliato, due alluci pestati e si riparte zoppicando."
    ],
    "male": [
     "Il gigante non smette più di ballare il lento: {A} volteggia fino al villaggio e lì rimane."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa saltare {A} come un grillo: un lento sulla mattonella e i salti si fermano. ¦ Pian pianino.",
     "La strega fa girare {A} all'impazzata: il ballo del mattone è così lento che la fattura si annoia."
    ],
    "perde": [
     "La strega agita le gambe di {A}: il mattone le calma e la strega, ballando, ruba la boccetta."
    ],
    "ferito": [
     "La strega incolla i piedi di {A} a una mattonella: ballando si staccano, resta un callo."
    ],
    "male": [
     "La strega vuole far correre {A} fino all'alba: col mattone si va così piano che si arriva solo a casa."
    ]
   }
  },
  "Pozione del Sussurro": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante non riesce a dormire sul passo: {A} gli sussurra una favola e lui crolla col pollice in bocca.",
     "Il gigante fa il guardiano: {A} sussurra un segreto, lui si sporge ad ascoltare e libera il passo."
    ],
    "perde": [
     "Il gigante vuole fare l'amico riservato: prende la boccetta di {A} per spettegolare a bassa voce."
    ],
    "ferito": [
     "Il gigante sussurra in risposta: è un uragano, {A} ruzzola nel fosso e si sbuccia il gomito."
    ],
    "male": [
     "Il gigante non sente e dice «parla più forte!»: {A} non ci riesce e se ne torna a casa."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa urlare {A} per ogni cosa: un sussurro e il baccano finisce. La strega ringrazia.",
     "La strega fa dire a {A} solo «boh»: sussurrando, la parola magica arriva piano e l'incanto cade."
    ],
    "perde": [
     "La strega lancia un frastuono in testa a {A}: il sussurro lo calma, ma la boccetta resta a lei."
    ],
    "ferito": [
     "La strega fa gridare a {A} senza pause: il sussurro frena, ma resta la voce arrochita."
    ],
    "male": [
     "La strega crede che {A} sussurri male di lei e, offesa, rispedisce tutti a casa con la scopa."
    ]
   }
  },
  "Pozione della Buona Notte": {
   "tag": "",
   "gigante": {
    "ok": [
     "Il gigante gioca a rincorrere i viandanti: {A} gli dice «buona notte» e lui si infila il pigiama.",
     "Il gigante fa la guardia: {A} dice «buona notte» e lui chiede il bacio della mamma."
    ],
    "perde": [
     "Il gigante soffre d'insonnia: si scola la boccetta di {A} e russa prima di dire grazie."
    ],
    "ferito": [
     "Il gigante augura buona notte a {A} e rimbocca così stretto che al risveglio il collo è tutto storto."
    ],
    "male": [
     "La buona notte funziona troppo bene anche su {A}: si sbadiglia fino a casa e lì si spegne la luce."
    ]
   },
   "fattura": {
    "ok": [
     "La strega fa camminare da sole le gambe di {A}: un «buona notte» e si addormentano tutte e due.",
     "La strega fa parlare {A} di notte e di giorno: la buona notte zittisce tutto e la strega sbadiglia."
    ],
    "perde": [
     "La strega fa strillare {A}: la buona notte spegne gli strilli, ma la strega la usa per sé."
    ],
    "ferito": [
     "La strega fa venire a {A} il singhiozzo: la pozione lo addormenta, ma adesso russa fortissimo."
    ],
    "male": [
     "La strega augura la buona notte a {A}: per educazione si va a dormire a casa, caccia conclusa."
    ]
   }
  }
 },
 "senza": {
  "partenza": {
   "ok": [
    "Il villaggio saluta e la banda suona. {A} non ha una cavalcatura e parte a piedi. ¦ Più tempo per i saluti.",
    "Tutti partono in sella, {A} no: cammina di buon passo e alla prima fontana li ha già ripresi.",
    "Suona la banda, si parte! {A} non ha una cavalcatura e chiede un passaggio al carro del fieno. ¦ Prima classe.",
    "In piazza {A} parte a piedi e la nonna di turno allunga un panino. Agli altri, al galoppo, niente."
   ],
   "ferito": [
    "Il villaggio saluta, {A} parte a piedi e cammina all'indietro per ricambiare. La fontana era proprio lì.",
    "Si parte! {A} non ha una cavalcatura, ma ha gli stivali nuovi. Alla prima curva ha anche le vesciche.",
    "La banda suona e {A} parte a piedi, in coda ai cavalli. ¦ In coda ai cavalli si pesta di tutto.",
    "Tutti al galoppo e {A} di corsa dietro. Dopo cento passi arriva il fiatone, e non va più via."
   ]
  },
  "palude": {
   "ok": [
    "La strada finisce in una palude. Senza cavalcatura {A} pesa poco e salta da una ninfea all'altra.",
    "Palude in vista: {A} è a piedi e segue le rane. Loro sanno dove si mettono le zampe.",
    "Nella palude {A} cammina sui tronchi caduti. Il terzo tronco apre un occhio, ma è gentile.",
    "Fango dappertutto. {A} si toglie gli stivali e attraversa la palude a piedi nudi. ¦ Le terme costano di più."
   ],
   "ferito": [
    "{A} attraversa la palude a piedi. Ne esce con uno stivale solo e una rana nell'altro piede.",
    "Senza cavalcatura {A} passa la palude col fango al collo. Asciugandosi, il fango è diventato un'armatura.",
    "Nella palude {A} si aggrappa a una liana per non affondare. Era ortica d'acqua: mani a palloncino.",
    "{A} passa la palude in apnea, per la puzza. Il naso si offende e smette di funzionare."
   ],
   "male": [
    "{A} entra a piedi nella palude. Un passo avanti, due scivolate indietro: di questo passo si arriva a casa.",
    "{A} non ha una cavalcatura e gira attorno alla palude. È grandissima: dall'altra parte c'era il villaggio.",
    "{A} chiede a una rana quanto manca per uscire dalla palude. «Cra». Troppo: si torna al villaggio.",
    "Nella palude {A} perde gli stivali, i calzini e la voglia. Il villaggio offre una bacinella d'acqua calda."
   ]
  },
  "briganti": {
   "ok": [
    "I briganti sbarrano la strada a {A}, che non ha un'arma e apre la borsa: è vuota. Fanno una colletta.",
    "«O la borsa o la vita!» {A} non ha un'arma e chiede: «E lo scontrino?». I briganti non hanno lo scontrino.",
    "Saltano fuori i briganti. {A}, senza un'arma, saluta con la mano: loro salutano. ¦ Riflesso.",
    "I briganti circondano {A} e il più piccolo starnutisce. «Salute». Da lì in poi è difficile fare i cattivi."
   ],
   "ferito": [
    "I briganti trovano {A} senza un'arma e, per non andare via a mani vuote, si prendono la cintura.",
    "Senza un'arma {A} scappa dai briganti dentro una siepe. La siepe ha più spine che foglie.",
    "I briganti legano {A} a un albero, ma sbagliano nodo. Restano i segni della corda e un gran prurito.",
    "{A} non ha un'arma e fa la faccia cattiva ai briganti. Funziona, ma la faccia resta così."
   ],
   "male": [
    "I briganti trovano {A} senza un'arma e si prendono borsa, mantello e mappa. Resta la strada di casa.",
    "«O la borsa o la vita!» {A} non ha un'arma e lascia la borsa, col pranzo dentro. Si pranza al villaggio.",
    "I briganti sbarrano la strada e {A} non ha un'arma. Fa dietrofront così in fretta che arriva a casa per cena.",
    "{A} non ha un'arma: i briganti, premurosi, fanno la scorta fino al villaggio. ¦ Un servizio impeccabile."
   ]
  },
  "drago": {
   "ok": [
    "Il drago scende dal cielo. {A} non ha un'arma e si finge un cespuglio. ¦ Un cespuglio convincente.",
    "Passa il drago e guarda giù. {A}, senza un'arma, gli fa i complimenti per le ali: lui arrossisce e se ne va.",
    "Il drago atterra davanti a {A} e tossisce fumo. Una pacca sulla schiena, e riparte che respira meglio.",
    "Il drago sputa una fiamma e {A} ci scalda un panino. Lui, offeso, vola via."
   ],
   "ferito": [
    "Il drago passa basso su {A}, che non ha un'arma: il cappello ora è una tesa senza il sopra.",
    "Una fiammata del drago, e {A} si butta nel ruscello. Il fuoco è spento, il raffreddore è acceso.",
    "Il drago starnutisce sulla strada. {A} non ha un'arma né un fazzoletto: capelli dritti e color fumo.",
    "Il drago plana su {A}, che scappa nel fienile. Il fieno in bocca, nel naso e nelle orecchie ci resta."
   ],
   "male": [
    "Il drago atterra davanti a {A}, che non ha un'arma. Si guardano. Il più piccolo dei due torna al villaggio.",
    "Senza un'arma {A} vede il drago da vicino per la prima volta. Bello. Basta così: si torna a casa.",
    "Il drago solleva {A} per la giacca, legge l'etichetta col nome del villaggio e fa la consegna a domicilio.",
    "Il drago brucia la mappa di {A}, che non ha un'arma per discuterne. L'unica strada nota è quella di casa."
   ]
  },
  "bosco": {
   "ok": [
    "Nel bosco incantato i sentieri si spostano. {A} non ha compagni e si siede: dopo un po' passa quello giusto.",
    "Nel bosco incantato un albero chiede a {A}: «Dove vai?». Risposta gentile, e lui sposta un ramo.",
    "Il bosco incantato è buio e {A} non ha nessuno accanto. Le lucciole si mettono in fila, come lampioni.",
    "{A} si perde nel bosco incantato e segue uno scoiattolo. ¦ Abitava accanto all'uscita."
   ],
   "ferito": [
    "Nel bosco incantato {A} chiede la strada a un albero. L'albero indica con un ramo: bernoccolo.",
    "Senza un compagno {A} mangia una bacca del bosco incantato. La lingua ora è blu e dice bugie.",
    "Un fuoco fatuo guida {A} fuori dal bosco incantato, passando per tre fossi. ¦ Tutti e tre.",
    "Nel bosco incantato {A} parla con l'eco per compagnia. L'eco vince la discussione: voce sparita."
   ],
   "male": [
    "Nel bosco incantato tutti i sentieri portano a casa di qualcuno. {A} ritrova la propria, con la cena pronta.",
    "{A} cammina tre ore nel bosco incantato, senza un compagno. Esce, e davanti c'è il villaggio. Era un cerchio.",
    "Nel bosco incantato {A} chiede la strada a un gufo, che indica con l'ala. Indicava il villaggio.",
    "I lupi del bosco incantato fanno strada a {A}, che ringrazia. Loro però volevano vedere il villaggio."
   ]
  },
  "troll": {
   "ok": [
    "Il troll del ponte vuole un pedaggio. {A} non ha compagni e lascia un bottone: lui lo mette in tasca, felice.",
    "«Indovinello!» dice il troll del ponte. Poi se lo dimentica. {A} aspetta un po' e passa.",
    "Il troll del ponte chiede a {A}: «Quanti siete?». «Uno». I suoi conti arrivano fino a due: tutto regolare.",
    "Il troll sbarra il ponte. {A} passa sotto, dove l'acqua è bassa, e saluta. ¦ Lui sorveglia solo il ponte."
   ],
   "ferito": [
    "Il troll del ponte vuole un abbraccio come pedaggio. {A} paga: la schiena fa «crac» e resta storta.",
    "{A} non ha un compagno e risponde all'indovinello del troll. Sbagliato: un pizzicotto sul naso e via.",
    "Il troll fa pagare a {A} il pedaggio in capelli. Un ciuffo solo, ma proprio quello davanti.",
    "Per passare il ponte {A} gioca a braccio di ferro col troll. Passa, col braccio più lungo."
   ],
   "male": [
    "Il troll del ponte fa un indovinello a {A}, che proprio non sa la risposta. Si torna al villaggio a pensarci.",
    "Il troll del ponte fa passare solo chi è in coppia. {A} viaggia senza compagni: casa, dalla stessa strada.",
    "Il troll del ponte vuole una moneta e {A} non ha neanche quella. Tanto vale andare a prenderla, al villaggio.",
    "«Oggi il ponte è chiuso», dice il troll a {A}. «E domani?» «Anche». La strada di casa invece è aperta."
   ]
  },
  "gigante": {
   "ok": [
    "Un gigante dorme sul passo e {A} non ha una pozione: sale dai piedi e scende dalla testa, in calzini.",
    "Il gigante blocca il passo e cerca la sua pecora. Era nel suo taschino: {A} la vede e passa.",
    "Un gigante guarda {A} dall'alto e dice: «Formica!». E alle formiche, lui, lascia sempre strada.",
    "Il gigante si annoia e chiude il passo. {A} non ha pozioni, ma sa una filastrocca: lui balla e si sposta."
   ],
   "ferito": [
    "Il gigante russa sul passo e {A} aspetta lì sotto, senza una pozione. Le orecchie fischiano ancora.",
    "Il gigante saluta {A} con un dito solo. ¦ Bastava un dito per il bernoccolo.",
    "{A} passa tra i piedi del gigante. Non li lava da un secolo: il naso si arriccia e resta così.",
    "Il gigante fa volare {A} oltre il passo con uno sbuffo. L'atterraggio è su un pino."
   ],
   "male": [
    "Il gigante dorme sul passo e {A} non può svegliarlo. Si sveglia da solo in primavera: meglio aspettare a casa.",
    "Il gigante raccoglie {A} con due dita, cerca il villaggio e fa la consegna davanti alla fontana.",
    "Il gigante si siede sul passo a mangiare. {A} non ha una pozione, e lui è alla prima di nove portate. A casa!",
    "Senza una pozione {A} chiede al gigante di spostarsi. Lui si sposta: verso il villaggio, spingendo piano."
   ]
  },
  "fattura": {
   "ok": [
    "La strega fa parlare {A} al contrario. Senza una pozione, basta dire tutto al contrario: torna dritto.",
    "La fattura della strega fa ballare i piedi a {A}. Si balla fino a sera, poi i piedi si stancano per primi.",
    "La strega fa crescere a {A} le orecchie da coniglio. Durano un'ora, e per un'ora ci sente benissimo.",
    "Per una fattura {A} fa le bolle quando parla. Si beve un po' d'acqua a testa in giù: passata. ¦ Rimedio della nonna."
   ],
   "ferito": [
    "La strega fa una fattura a {A}, che non ha una pozione: a ogni passo, un «quack».",
    "Per una fattura la voce di {A} va e viene. ¦ Oggi va.",
    "La strega punta il dito: a {A} si annodano le stringhe, e da sole si riannodano ogni volta.",
    "Senza una pozione {A} si tiene la fattura della strega: il naso diventa verde quando ha fame."
   ],
   "male": [
    "La strega fa una fattura: i piedi di {A} camminano solo verso casa. E ci arrivano.",
    "Per una fattura {A} ha un sonno di piombo e niente pozione. La strega chiama un carretto per il villaggio.",
    "La strega trasforma la strada di {A} in un cerchio. Dentro il cerchio c'è il villaggio: si scende lì.",
    "{A} vede tutto al contrario per una fattura, e non ha una pozione: la strada del drago finisce al villaggio."
   ]
  }
 },
 "finale": {
  "alba": [
   "Il drago dorme sul tesoro. {A} gli fa il solletico alla coda, lui si gira dall'altra parte: forziere libero!",
   "Il drago accetta la sfida di {A}: chi ride per primo perde. Dura due secondi. ¦ Il tesoro cambia tana.",
   "Il drago sputa l'ultima fiamma e finisce il fiato. {A} gli porta un bicchiere d'acqua: vittoria e tesoro.",
   "Il drago ha un dente che gli fa male da cent'anni. {A} lo tira via con uno spago: «Prenda pure il tesoro».",
   "Il drago è incastrato nella porta della tana. {A} dà una spinta, in cambio del tesoro. ¦ Affare fatto.",
   "Il drago si annoia e sfida {A} a dama. Perde, ribalta la scacchiera e consegna il tesoro.",
   "{A} dice al drago: «Il tesoro o la vita». Lui sceglie la vita, saluta e vola in vacanza.",
   "La tana è piena d'oro e il drago non sa contarlo. {A} lo aiuta e si tiene il resto. ¦ Il resto è tutto."
  ],
  "elicottero": [
   "{A} e {B} arrivano insieme alla tana. {B} si pulisce le scarpe sullo zerbino, e il forziere è già partito.",
   "Il drago ha due sfidanti e fa la conta: esce {A}. A {B} resta la gara dell'anno prossimo.",
   "{A} e {B} entrano nella tana. {B} saluta il drago con sette inchini: troppi, il forziere ormai è vuoto."
  ]
 },
 "eventi": {
  "incontro": {
   "intro": [
    "Sulla strada del drago si incontrano {A} e {B}. «Cedi il passo!» «Cedilo tu!» Ci vuole un duello, con pegno.",
    "{A} pesta un piede a {B}. Tra cavalieri si fa così: duello all'alba. L'alba è adesso.",
    "{A} e {B} raccolgono lo stesso guanto da terra. Era una sfida, e adesso è valida per tutti e due.",
    "Alla fontana c'è un secchio solo, e due gole secche: {A} e {B}. Duello! Chi perde paga pegno.",
    "{A} e {B} si salutano con l'inchino e battono la testa. Offesa gravissima: duello.",
    "Un cartello dice: «Tana del drago, un cavaliere per volta». {A} e {B} si guardano. Duello, con pegno."
   ],
   "ruba": {
    "arma": [
     "Il duello lo vince {B}. {A} si inchina e consegna l'arma, dalla parte del manico. ¦ Lo stile è tutto.",
     "Al terzo assalto l'arma di {A} vola in aria e la prende {B}. Per le regole, ora è il pegno.",
     "Vince {B}, di un soffio. L'arma di {A} passa di mano, con un inchino."
    ],
    "cavalcatura": [
     "{A} perde il duello e la cavalcatura. {B} ci sale sopra, al secondo tentativo, e ringrazia.",
     "Il duello va a {B}. Il pegno è la cavalcatura di {A}, che annusa le nuove tasche e approva.",
     "{B} vince e sceglie il pegno: la cavalcatura di {A}. Da qui si va a piedi, ma a testa alta."
    ],
    "compagno": [
     "Vince {B}. Per le regole il compagno di {A} segue chi vince: prende il fagotto e cambia cavaliere.",
     "{A} perde il duello, e il pegno è il compagno di viaggio. {B} gli mostra subito dove sta la merenda.",
     "Il duello va a {B}, col compagno di {A} in premio. Fino a un minuto fa faceva il tifo per l'altra parte."
    ],
    "pozione": [
     "{B} vince il duello e chiede la pozione di {A}. La annusa, fa una smorfia e la mette in tasca lo stesso.",
     "{A} inciampa nel mantello e il duello finisce lì. La pozione passa a {B}, con le istruzioni.",
     "Vince {B}. {A} consegna la pozione e avverte: «Agitare prima dell'uso». Lo avrebbe detto comunque."
    ]
   },
   "guai": {
    "arma": [
     "Il compagno di {A} grida: «Attenti a destra!». Era la sinistra. L'arma va in pegno a {B}.",
     "Durante il duello il compagno di {A} vuole lucidare l'arma. Proprio adesso. {B} la raccoglie, lucidissima."
    ],
    "cavalcatura": [
     "Il compagno di {A} fa il tifo così forte che la cavalcatura scappa. Corre dritta da {B}, che vince.",
     "Il compagno di {A} si offre come arbitro e dà ragione a {B}. In pegno va la cavalcatura."
    ],
    "compagno": [
     "Il compagno di {A} fa il tifo per {B}. Vince {B}, e a quel punto tanto vale andare insieme.",
     "A metà duello il compagno di {A} chiede a {B} quanto paga. Paga meglio: cambia cavaliere."
    ],
    "pozione": [
     "Il compagno di {A} tiene la pozione durante il duello, e la porge al vincitore. Che è {B}.",
     "«Bevi questa!» urla il compagno, ma lancia la pozione a {B}. {A} perde il duello e la boccetta."
    ]
   },
   "difende": {
    "compagno": [
     "Il compagno di {A} si mette in mezzo e racconta la storia della sua vita. Al terzo capitolo {B} se ne va.",
     "Il compagno di {A} legge il regolamento dei duelli: mancano i testimoni. {B} rinuncia al pegno.",
     "Prima del duello il compagno di {A} taglia una torta. Alla terza fetta {B} non ricorda più l'offesa."
    ],
    "arma": [
     "{A} mostra l'arma, {B} la guarda bene, poi guarda la propria. Niente duello: «Passi pure».",
     "Un colpo solo: l'arma di {A} taglia la penna del cappello di {B}. ¦ Bastava la penna: niente pegni.",
     "{A} fa girare l'arma tre volte. {B}, che soffre il mal di mare, rinuncia al duello."
    ],
    "fortuna": [
     "Al primo assalto {B} scivola su una buccia di mela. Duello finito, nessun pegno per {A}.",
     "{A} e {B} si preparano al duello. Passa l'ombra del drago: tutti sotto lo stesso albero, amici come prima.",
     "Il duello va avanti fino all'ora di merenda. A merenda {A} e {B} non se lo ricordano più."
    ]
   },
   "allea": [
    "Dopo venti minuti di duello {A} e {B} sono senza fiato. Si siedono, e ripartono in due.",
    "{A} e {B} incrociano le spade e scoprono lo stesso stemma: vengono dalla stessa via. Avanti insieme!",
    "{A} ha la mappa, {B} la sa leggere. Il duello può aspettare: per un pezzo si viaggia in due.",
    "«E se ci alleiamo?» dicono {A} e {B} nello stesso momento. ¦ Il drago è grande, basta per due."
   ]
  },
  "duello": {
   "intro": [
    "Ecco la tana del drago, sulla montagna. La vedono in due, {A} e {B}, e il tesoro è uno solo.",
    "Sotto la tana del drago arrivano {A} e {B}. Il drago si affaccia: «Uno alla volta, prego».",
    "Ultima salita. In cima c'è la tana, nella tana il drago, sotto il drago il tesoro. In fondo, {A} e {B}.",
    "Il drago sente arrivare qualcuno e conta i passi: sono in due. Sono {A} e {B}, e corrono."
   ],
   "corsa": {
    "con": [
     "La cavalcatura di {A} vede la salita e accelera. {B} vede la salita e si siede un attimo.",
     "Si corre verso la tana: la cavalcatura di {A} conosce una scorciatoia. {B} conosce solo la strada lunga.",
     "{A} arriva in cima in sella, coi capelli al vento. {B} arriva alla seconda curva."
    ],
    "senza": [
     "{A} non ha una cavalcatura e sale dalle scale del drago. {B} non sapeva che ci fossero le scale.",
     "Senza cavalcatura {A} prende il sentiero delle capre. Le capre fanno passare chi saluta: {B} non ha salutato.",
     "{A} sale a piedi, un passo dopo l'altro. {B} parte di scatto e a metà salita si siede a respirare."
    ]
   },
   "scaletta": {
    "prima": {
     "con": [
      "{A} entra nella tana e alza l'arma. Il drago la guarda, alza le zampe e si arrende. {B} sente gli applausi.",
      "Il drago ruggisce, {A} para la fiammata con l'arma e indica il forziere. {B} bussa quando è già aperto.",
      "L'arma di {A} brilla nel buio della tana. Il drago si copre gli occhi: «Basta, ha vinto!». {B} è sulla porta."
     ],
     "senza": [
      "{A} entra senza un'arma. Il drago voleva una battaglia e dalla delusione si arrende. {B} arriva dopo la resa.",
      "Senza un'arma {A} si siede accanto al drago e chiede come sta. Nessuno l'aveva mai chiesto. {B} ascolta dalla porta.",
      "{A} non ha un'arma e dice al drago: «Dietro di te!». C'era davvero {B}. Lui si gira, il forziere è libero."
     ]
    },
    "dopo": {
     "con": [
      "{B} è già dentro, ma il drago dorme e non risponde. {A} batte l'arma sullo scudo della porta: si sveglia e cede.",
      "{B} fa un discorso al drago, lunghissimo. {A} arriva, mostra l'arma e basta. ¦ Il drago preferisce i fatti.",
      "Il drago ride di {B} e si rotola per terra. {A} entra, gli punta l'arma al solletico: resa immediata."
     ],
     "senza": [
      "{B} combatte col drago da mezz'ora e sono stanchi tutti e due. {A} entra, senza un'arma, e apre il forziere.",
      "{B} arriva e si nasconde dietro il forziere. {A} va incontro al drago, gli stringe la zampa e vince.",
      "{B} ha già la mano sul tesoro, ma starnutisce per la polvere d'oro. Il drago guarda {B}, {A} prende la chiave."
     ]
    }
   },
   "fine": [
    "Il drago è battuto e il tesoro è di {A}. {B} torna al villaggio a piedi, con una bella storia da raccontare.",
    "{A} esce dalla tana con il forziere. {B} dà una mano a portarlo, fino al villaggio. ¦ Pesa, l'oro.",
    "{A} ha vinto: il drago firma la resa con la coda. A {B} regala una scaglia, per ricordo.",
    "Il tesoro va a {A} e il drago cambia mestiere: scalda il forno del paese. {B} porta la farina."
   ]
  }
 }
};
window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.drago = {
 "id": "drago",
 "posti": [
  "arma",
  "cavalcatura",
  "compagno",
  "pozione"
 ],
 "emergenze": {
  "partenza": {
   "posto": "cavalcatura",
   "nome": "Si parte dal villaggio",
   "e": "🏰"
  },
  "palude": {
   "posto": "cavalcatura",
   "nome": "La palude",
   "e": "🐸"
  },
  "briganti": {
   "posto": "arma",
   "nome": "I briganti",
   "e": "🗡️"
  },
  "drago": {
   "posto": "arma",
   "nome": "Il drago dal cielo",
   "e": "🔥"
  },
  "bosco": {
   "posto": "compagno",
   "nome": "Il bosco incantato",
   "e": "🌲"
  },
  "troll": {
   "posto": "compagno",
   "nome": "Il ponte del troll",
   "e": "🌉"
  },
  "gigante": {
   "posto": "pozione",
   "nome": "Il gigante sul passo",
   "e": "👣"
  },
  "fattura": {
   "posto": "pozione",
   "nome": "La fattura della strega",
   "e": "🔮"
  }
 },
 "primo": [
  "partenza"
 ],
 "notte": [
  "bosco",
  "drago",
  "fattura",
  "palude"
 ],
 "giorno": [
  "briganti",
  "troll",
  "gigante",
  "palude"
 ],
 "diNotte": true,
 "pesante": "",
 "cura": "fattura",
 "finale": "arma",
 "inc": {
  "arma": "arma",
  "comp": "compagno"
 },
 "duello": {
  "tipo": "tana",
  "nome": "La tana del drago",
  "e": "🐉",
  "corsa": "cavalcatura",
  "scaletta": "arma"
 },
 "testi": {
  "fasi": [
   "Tappa 1",
   "Tappa 2",
   "Tappa 3",
   "Tappa 4",
   "Tappa 5",
   "Tappa 6",
   "Tappa 7",
   "Tappa 8",
   "Tappa 9",
   "Tappa 10"
  ],
  "fasiDuello": "La tana del drago",
  "faseIcona": "🐉",
  "posto": {
   "arma": "⚔️ Arma",
   "cavalcatura": "🐎 Cavalcatura",
   "compagno": "🧙 Compagno",
   "pozione": "🧪 Pozione"
  },
  "spiega": {
   "partenza": "Il villaggio saluta e si parte: tocca alle cavalcature.",
   "palude": "La strada finisce in una palude: tocca alle cavalcature.",
   "briganti": "I briganti sbarrano la strada: tocca alle armi.",
   "drago": "Il drago passa in volo e scende a guardare: tocca alle armi.",
   "bosco": "Nel bosco i sentieri si spostano: tocca ai compagni.",
   "troll": "Il troll del ponte vuole il pedaggio: tocca ai compagni.",
   "gigante": "Un gigante blocca il passo: tocca alle pozioni.",
   "fattura": "La strega ha fatto una fattura: tocca alle pozioni.",
   "tana": "Il tesoro è uno solo: decidono la cavalcatura e l'arma."
  },
  "ok": "✅ {n} se la cava",
  "cura": "💚 {n} torna in forma",
  "male": "🏘️ {n} torna al villaggio",
  "ferito": "🤕 Un acciacco per {n}",
  "scappa": "👋 Il compagno se ne va",
  "perde": {
   "arma": "❌ {n} senza arma",
   "cavalcatura": "❌ {n} a piedi",
   "compagno": "❌ {n} senza compagno",
   "pozione": "❌ {n} senza pozione"
  },
  "fuori": "🏘️",
  "feritoIcona": "🤕",
  "vivi": [
   "🛡️",
   "in viaggio"
  ],
  "alba": "💰 Il tesoro!",
  "vince": "🏆 {n} batte il drago!",
  "att": "👀 Si fa notare: ",
  "coppia": "🤝 In due: con ",
  "incontro": "⚔️ Duello tra cavalieri",
  "allea": "🤝 Per un pezzo si va in due",
  "sale": "💰 Il tesoro va a {n}",
  "senza": {
   "cavalcatura": "A piedi",
   "arma": "Senza arma"
  },
  "classifica": {
   "vince": "💰 Ha battuto il drago",
   "terra": "🥈 Per un soffio",
   "fuori": "🏘️ Al villaggio · "
  },
  "chi": "🐉 Chi batte il drago?",
  "aCheSiamo": "🐉 la caccia: chi batte il drago?",
  "maledetta": "attira il drago"
 },
 "N": {
  "ok": {
   "A": 0.9,
   "B": 0.62,
   "C": 0.34,
   "": 0.3
  },
  "male": {
   "A": 0.02,
   "B": 0.1,
   "C": 0.22,
   "": 0.34
  },
  "ferito": 0.1,
  "sale": 0.035,
  "pesante": 0.08,
  "rumore": 2,
  "attSceso": 0.5,
  "pesoBase": 0.5,
  "pesoForza": 0.08,
  "pesoAtt": 0.45,
  "quanti": 0.85,
  "grazia": 2,
  "maledetta": 1,
  "graziaPochi": 3,
  "quantiDopo": 0.8,
  "libero": 0.25,
  "folla": 8,
  "saleFolla": 0.047,
  "chiude": 0.65,
  "peso": {
   "pochi": {
    "arma": 0.621,
    "rifugio": 1.1,
    "trasporto": 1.47,
    "compagno": 1.352,
    "cavalcatura": 1.058,
    "pozione": 1.209
   },
   "medi": {
    "arma": 0.845,
    "rifugio": 1.3,
    "trasporto": 1.08,
    "compagno": 1.257,
    "cavalcatura": 0.99,
    "pozione": 1.148
   },
   "tanti": {
    "arma": 0.958,
    "rifugio": 1.01,
    "trasporto": 1.25,
    "compagno": 1.261,
    "cavalcatura": 0.891,
    "pozione": 1.13
   }
  },
  "fasi": 10,
  "eventi": {
   "incontro": 0.34,
   "incDa": 1,
   "incGiorni": 1,
   "allea": 0.2,
   "ruba": 0.7,
   "difArma": 0.06,
   "difComp": {
    "A": 0.12,
    "B": 0.06,
    "C": -0.12
   },
   "alleaOk": 0.15,
   "alleaMale": 0.06,
   "elicottero": 0.4,
   "elDa": 2,
   "elSpan": 4,
   "vantaggio": 1
  }
 }
};
window.SG_ASTA_MONDI.drago.frasi = window.SG_ASTA_DRAGO;
