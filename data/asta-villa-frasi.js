/* =========================================================
   🕵️ L'ASTA · MISSIONE NELLA VILLA DEL CATTIVO · il mondo e le frasi del racconto (25 dic 2026, il Cervello per il proprietario; bozze di un'altra chat).
   IN PROVA: lo vede solo IL PAPPONE (TEMI_IN_PROVA in js/games/asta.js). Lo stesso motore e lo stesso disegno dello zombie: qui il MONDO
   (SG_ASTA_MONDI.villa) e le FRASI (SG_ASTA_VILLA). Le carte: data/asta-villa.js.
   LA STORIA: agenti rivali entrano alla festa del Commendator Perfidi per portargli via il segreto. 🎭 la copertura (l'ingresso, sempre per primo, e le guardie), 🖊️ il gadget (laser,
   caveau), 🚗 l'auto (cani, giardino e il finale: chi vince lo deve alla sua auto), 📞 il contatto (cantina = la cura, indizio). Nessuno si fa male: chi sbaglia va al cancello (🚪).
   Le sorgenti e la guida: D:/SG-asta-prove/villa/ (LEGGIMI.md); questi due file li rifà D:/SG-asta-prove/monta-tema.js villa.
   ========================================================= */
window.SG_ASTA_VILLA = {
 "ogg": {
  "L'Auto di James Bond": {
   "tag": "",
   "cani": {
    "ok": [
     "Tre mastini alle calcagna: {A} salta in auto, preme «fumo» e i cani annusano la siepe sbagliata.",
     "{A} preme un tasto sul cruscotto dell'auto da spia: spunta un distributore di biscotti e i mastini si siedono."
    ],
    "perde": [
     "Coi mastini addosso, {A} scende e preme «chiudi»: l'auto da spia si sigilla con le chiavi dentro."
    ],
    "ferito": [
     "In auto, al riparo dai cani, {A} sbaglia tasto: parte il massaggio a tutta forza. Ora parla vibrando."
    ],
    "male": [
     "{A} preme il tasto rosso per zittire i cani: è l'altoparlante, che annuncia «Spia a bordo!». ¦ Chiarissimo."
    ]
   },
   "giardino": {
    "ok": [
     "Guardie in coda tra le siepi: {A} schiaccia «macchia d'olio» e finiscono a pattinare verso le fontane.",
     "{A} preme un tasto e l'auto diventa verde come la siepe: le guardie le passano accanto e la annaffiano."
    ],
    "perde": [
     "{A} preme «sommergibile» e punta il laghetto: era il modello base. L'auto da spia cola a fondo."
    ],
    "ferito": [
     "Le guardie arrivano, {A} fa schizzare il sedile: atterra in un cespuglio di rose. Spine ovunque."
    ],
    "male": [
     "{A} accende la radio dell'auto da spia: parte la sigla degli agenti segreti. Missione finita."
    ]
   },
   "finale": [
    "Valigetta in grembo, {A} preme l'ultimo tasto: l'auto mette le ali e Perfidi resta a bocca aperta.",
    "Fumo, olio e sedili che saltano: {A} esce dal cancello con la valigetta e le guardie in un solo cespuglio."
   ]
  },
  "L'Auto Volante": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} salta nell'auto volante e sale di un piano: i mastini abbaiano alla pancia della macchina.",
     "{A} fa passare l'ombra dell'auto volante sul muso dei cani: la inseguono per terra, dalla parte sbagliata."
    ],
    "perde": [
     "{A} parcheggia sul tetto per sfuggire ai cani: il vento spinge l'auto volante oltre le nuvole."
    ],
    "ferito": [
     "Decollo a razzo dai mastini: {A} picchia la zucca contro il tettuccio e vede tre lune."
    ],
    "male": [
     "{A} resta a mezz'aria sul salone coi fari accesi: il maggiordomo porge la scaletta e il cappotto."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie alzano il naso: {A} passa sopra le siepi e loro, guardando in su, finiscono nella fontana.",
     "{A} parcheggia l'auto volante sul tetto della serra: le guardie cercano sotto ogni vaso."
    ],
    "perde": [
     "L'auto volante di {A} si impiglia in un platano altissimo: ormai è il nido dei merli."
    ],
    "ferito": [
     "Volo basso sulla siepe: {A} atterra col ciuffo pieno di foglie che non si staccano più."
    ],
    "male": [
     "{A} passa in volo davanti alla finestra di Perfidi, che si fa la barba. Lui saluta e chiama le guardie."
    ]
   },
   "finale": [
    "{A} decolla dal viale col segreto in grembo: Perfidi diventa un puntino che agita il pugnetto.",
    "L'auto volante esce dal parco sopra le mura, con la valigetta di {A} sul sedile e la luna accanto."
   ]
  },
  "L'Auto Invisibile": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si chiude nell'auto invisibile: i mastini vedono solo una persona seduta a mezz'aria e scappano.",
     "Nel pieno della rincorsa i tre cani sbattono sulla portiera che non si vede: {A} fa ciao da dentro."
    ],
    "perde": [
     "{A} scende dall'auto invisibile per calmare i cani e non la ritrova più. ¦ Era lì. Forse."
    ],
    "ferito": [
     "Fuga dai mastini: {A} corre incontro all'auto invisibile e ci sbatte il ginocchio prima di trovarla."
    ],
    "male": [
     "L'auto di {A} è invisibile, ma lo scarico fuma e i cani ci si siedono intorno. Arrivano le guardie."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie inseguono {A} e rimbalzano una a una contro l'auto che non c'è: restano a bocca aperta.",
     "Le guardie contano le tracce di ruote nel fango, non arrivano mai in fondo e {A} se ne va."
    ],
    "perde": [
     "L'auto invisibile di {A} finisce sotto l'irrigatore e va in corto: si prosegue a piedi."
    ],
    "ferito": [
     "Lo sportello invisibile si chiude mentre {A} scappa: il pollice diventa color prugna."
    ],
    "male": [
     "{A} scorda che l'auto è trasparente e balla al volante davanti alle guardie: buonanotte."
    ]
   },
   "finale": [
    "{A} attraversa il salone con l'auto invisibile: Perfidi vede passare la valigetta da sola e sviene sul divano.",
    "Nessuno vede l'auto, e la valigetta che galleggia fuori pare un palloncino: {A} è già oltre il muro."
   ]
  },
  "La Supercar Rossa": {
   "tag": "r",
   "cani": {
    "ok": [
     "I mastini scattano, {A} dà un colpo di acceleratore: il rombo li manda a nascondersi dietro una statua.",
     "{A} si chiude nella supercar rossa. I cani leccano i finestrini e si innamorano del proprio riflesso."
    ],
    "perde": [
     "Per seminare i cani, {A} lancia la supercar giù dai gradini: la pancia resta lì, incastrata per sempre."
    ],
    "ferito": [
     "Coi mastini dietro, {A} entra nella supercar bassissima di testa: resta un bernoccolo a forma di maniglia."
    ],
    "male": [
     "{A} dà gas per spaventare i cani: il rombo butta giù dal letto Perfidi. Si va a casa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie corrono tra le siepi, ma la supercar di {A} è già dall'altra parte del giardino.",
     "La supercar è così bassa che {A} passa sotto la siepe potata ad arco. Le guardie, in piedi, sbattono."
    ],
    "perde": [
     "Sull'aiuola la supercar di {A} raschia e si spezza in due davanti alle guardie: si continua a piedi."
    ],
    "ferito": [
     "{A} frena di colpo davanti alla fontana per non farsi prendere: ora ha il collo di traverso."
    ],
    "male": [
     "La supercar di {A} si pianta nell'aiuola: arriva Perfidi col cappotto e il suo più garbato «Buonanotte»."
    ]
   },
   "finale": [
    "Valigetta accanto, {A} brucia il viale con la supercar: Perfidi si volta dalla terrazza, troppo tardi.",
    "La supercar salta la rampa dei fiori e atterra in strada: {A} ha il segreto e un petalo tra i denti."
   ]
  },
  "L'Elicottero": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} decolla in elicottero: le pale rovesciano le orecchie ai mastini, che scappano offesi.",
     "Mentre i cani abbaiano, {A} si alza di dieci metri e lancia un palloncino: lo inseguono per il prato."
    ],
    "perde": [
     "Un mastino si aggrappa al pattino e l'elicottero di {A} si abbatte nel roseto: fuori servizio."
    ],
    "ferito": [
     "In fuga dai cani, {A} si alza così in fretta che lo stomaco resta giù: ora è verde come un prato."
    ],
    "male": [
     "Il frastuono dell'elicottero di {A} ferma l'orchestra e i cani: il direttore indica la porta."
    ]
   },
   "giardino": {
    "ok": [
     "Le pale dell'elicottero di {A} strappano le parrucche alle guardie, che corrono dietro ai capelli.",
     "{A} si alza dal prato con l'elicottero, lascia un cerchio perfetto e le guardie ci girano dentro."
    ],
    "perde": [
     "L'elicottero di {A} urta la banderuola sulla torre e perde le pale: atterra come una lavatrice."
    ],
    "ferito": [
     "Il vento delle pale fa volare la giacca di {A} nel laghetto: si continua in canottiera."
    ],
    "male": [
     "Il giardino diventa un tornado e il toupet di Perfidi vola via: l'elicottero di {A} non passa inosservato."
    ]
   },
   "finale": [
    "L'elicottero porta {A} e la valigetta nel cielo notturno: le guardie restano a salutare col cappello.",
    "{A} si alza davanti alla terrazza col segreto: il vento incolla il tovagliolo in faccia a Perfidi."
   ]
  },
  "Il Carro Armato": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} si chiude nel carro armato e suona il clacson della torretta: i mastini scappano sotto i divani.",
     "Il carro armato di {A} fa retromarcia: i cani si siedono sui cingoli e si fanno portare a spasso."
    ],
    "perde": [
     "Un mastino si infila nella torretta e morde il volante: {A} lascia il carro armato al nuovo capo."
    ],
    "ferito": [
     "Per lasciare i cani fuori {A} sbatte il portello del carro armato sul proprio dito."
    ],
    "male": [
     "{A} sbaglia tasto e parte la marcia reale: arrivano la banda, il maggiordomo e il taxi di casa."
    ]
   },
   "giardino": {
    "ok": [
     "{A} passa attraverso la siepe col carro armato: le guardie guardano il buco e decidono di girare.",
     "{A} passa sopra la fontana col carro armato: le guardie restano a guardare il getto di lato."
    ],
    "perde": [
     "{A} cerca un parcheggio per il carro armato nel parco: non c'è, resta in doppia fila e lo rimuovono."
    ],
    "ferito": [
     "Ogni scossone del carro armato fa ballare {A} dentro: esce con la mascella che tremola."
    ],
    "male": [
     "Il carro armato di {A} spiana la collezione di nani di Perfidi: il padrone è inconsolabile. Fine."
    ]
   },
   "finale": [
    "{A} abbatte il portone col carro armato, saluta con la mano dalla torretta e porta via la valigetta.",
    "Col clacson a tutto fiato {A} attraversa il prato: Perfidi si sposta e il segreto esce a cingoli."
   ]
  },
  "Il Motoscafo con le Ruote": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} porta il motoscafo in mezzo al laghetto: i mastini si fermano sulla riva, hanno paura del bagnetto.",
     "{A} si arrocca sul ponte del motoscafo e lancia il salvagente: i cani giocano al tiro alla fune."
    ],
    "perde": [
     "I cani salgono a bordo, felici: {A} scende e loro partono col motoscafo verso il fondo del parco."
    ],
    "ferito": [
     "{A} salta sul motoscafo con i cani alle costole e scivola sul ponte: ora cammina a gambe larghe."
    ],
    "male": [
     "Per spaventare i cani {A} suona la sirena del motoscafo: accorre tutta la villa. Si va a casa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie si fermano sulla riva, coi mocassini lucidi: {A} attraversa il laghetto col motoscafo.",
     "Il motoscafo di {A} sbuca dall'acqua, sale sul prato e riparte: dietro, una fila di papere fa da barriera."
    ],
    "perde": [
     "In fuga, {A} sbatte il motoscafo su una statua di Perfidi: si apre come una scatoletta. Addio scafo."
    ],
    "ferito": [
     "Il motoscafo di {A} frena sulla ghiaia e l'acqua entra in cabina: calzini a mollo fino all'alba."
    ],
    "male": [
     "Le papere assaltano il motoscafo di {A} starnazzando: arrivano le guardie e indicano la strada di casa."
    ]
   },
   "finale": [
    "{A} fila giù per il canale dietro la villa, valigetta a prua: Perfidi non sapeva di avere un canale.",
    "Il motoscafo con le ruote esce dal laghetto e dal cancello, con una papera e la valigetta di {A} a bordo."
   ]
  },
  "L'Auto che Guida da Sola": {
   "tag": "",
   "cani": {
    "ok": [
     "L'auto scambia i cani per pedoni e li aspetta: loro, confusi, si scansano e {A} passa.",
     "{A} si chiude nell'auto automatica, che parte con educazione e lascia i mastini a chiederle il passaggio."
    ],
    "perde": [
     "L'auto decide che i cani hanno bisogno di un passaggio, li fa salire e parte senza {A}."
    ],
    "ferito": [
     "Coi cani fuori, l'auto di {A} si ferma allo stop con una frenata esemplare: naso sul cruscotto."
    ],
    "male": [
     "{A} urla «Vai!», l'auto risponde gentile «Ripeta la destinazione» e le guardie arrivano con la lista."
    ]
   },
   "giardino": {
    "ok": [
     "Alle strisce dipinte sul prato l'auto di {A} dà precedenza: le guardie ringraziano e tirano dritto.",
     "A trenta esatti, l'auto di {A} gira attorno alle statue così bene che le guardie restano ad ammirarla."
    ],
    "perde": [
     "Per igiene l'auto di {A} si fa il lavaggio nel laghetto, con tutti i finestrini aperti: non ne uscirà."
    ],
    "ferito": [
     "Inseguiti, l'auto insiste sul limite di velocità e {A} si mangia le unghie fino al gomito."
    ],
    "male": [
     "L'auto di {A} si ferma davanti alle guardie e spalanca le portiere: «Siete arrivati». Lo dice gentile."
    ]
   },
   "finale": [
    "Freccia a destra, velocità perfetta: l'auto porta {A} e la valigetta fuori, e Perfidi resta al semaforo.",
    "L'auto saluta Perfidi col clacson, chiude le portiere e accompagna {A} e il segreto fino a casa."
   ]
  },
  "La Moto da Corsa": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} impenna la moto davanti ai mastini: restano a bocca aperta, col naso per aria.",
     "La moto di {A} passa in mezzo ai cani a tale velocità che il vento li fa girare su se stessi."
    ],
    "perde": [
     "Un mastino azzanna la sella di {A} e la moto parte col cane in groppa, in fondo al parco."
    ],
    "ferito": [
     "Accelerata sui cani: la visiera del casco si appanna e {A} finisce nelle ortiche."
    ],
    "male": [
     "{A} dà gas, i cani abbaiano e la moto romba in salone tra i calici: si torna a casa a piedi."
    ]
   },
   "giardino": {
    "ok": [
     "La moto di {A} sfreccia tra le statue come uno sci tra i paletti: le guardie restano indietro di un'ora.",
     "{A} impenna sul ponticello del laghetto e il vento porta via i cappelli delle guardie."
    ],
    "perde": [
     "La moto di {A} derapa sull'erba umida e si tuffa nel laghetto, fumando."
    ],
    "ferito": [
     "A quella velocità un moscerino colpisce {A} in pieno naso, che diventa un peperone."
    ],
    "male": [
     "{A} sfreccia dritto sul palco durante il discorso: Perfidi ferma la musica e indica la porta."
    ]
   },
   "finale": [
    "{A} impenna, passa dal cancello socchiuso con la valigetta sulla schiena: Perfidi resta col calice.",
    "Un lampo fra le statue: la moto di {A} è già in strada col segreto."
   ]
  },
  "La Limousine Blindata": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si barrica nella limousine blindata e i mastini grattano invano: dentro c'è il minibar coi succhi.",
     "I cani assediano la limousine. {A} abbassa un filo di finestrino e passa salatini finché cambiano idea."
    ],
    "perde": [
     "I mastini si infilano nella limousine e si sdraiano sui divani: {A} non li smuove più. Auto loro."
    ],
    "ferito": [
     "Per chiudere fuori i cani, {A} tira la portiera blindata: pesa come un elefante e ci resta il mignolo."
    ],
    "male": [
     "Dalla limousine {A} abbassa il vetro per dire «cuccia»: i cani abbaiano e le guardie bussano. Fuori."
    ]
   },
   "giardino": {
    "ok": [
     "Vetri neri e passo lento: le guardie vedono la limousine e si inchinano, senza sospettare di {A}.",
     "{A} attraversa la siepe con la limousine blindata: resta il buco a forma di auto e le guardie dietro."
    ],
    "perde": [
     "La limousine di {A} è troppo lunga per girare attorno alla fontana: resta lì incastrata, come una panchina."
    ],
    "ferito": [
     "La limousine frena alle statue e {A}, in fondo al divano, scivola fino al vetro davanti. Naso piatto."
    ],
    "male": [
     "La limousine di {A} ha il clacson con la marcia nuziale: Perfidi corre a vedere gli sposi. Fuori."
    ]
   },
   "finale": [
    "La limousine blindata sfonda il cancello senza un graffio: {A} brinda con l'aranciata sulla valigetta.",
    "Perfidi vede i vetri neri, saluta convinto che sia un suo ospite: {A} esce col segreto sotto il sedile."
   ]
  },
  "Il Sottomarino Tascabile": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si immerge col sottomarino nel laghetto delle carpe: i mastini annusano le bolle e se ne vanno.",
     "Il periscopio spunta e i cani lo fiutano: {A} spruzza una fontanella e loro scappano sotto un tavolo."
    ],
    "perde": [
     "Un mastino si siede sul boccaporto e il sottomarino di {A} affonda nel fango per sempre."
    ],
    "ferito": [
     "Sul fondo, al riparo dai cani, {A} si raggomitola in mezzo metro: collo a forma di uncino."
    ],
    "male": [
     "Il sottomarino di {A} emerge in piscina tra i tuffatori: il bagnino fischia e indica l'uscita."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie fissano il laghetto, immobile: {A} intanto è sotto, con le carpe che fanno da guida.",
     "{A} nuota col sottomarino lungo il canale sotterraneo e sbuca dietro la statua: le guardie cercano altrove."
    ],
    "perde": [
     "Una carpa gigante si affeziona al sottomarino di {A} e lo trascina nella sua tana: non torna."
    ],
    "ferito": [
     "Un oblò mal chiuso durante la fuga: {A} esce con le orecchie piene d'acqua e sente solo glu."
    ],
    "male": [
     "Il periscopio di {A} ruba il cappello a una guardia: lei, offesa, ripesca il sottomarino e chi c'è dentro."
    ]
   },
   "finale": [
    "{A} passa sotto il muro dal canale, con la valigetta in un sacchetto asciutto: Perfidi fissa l'acqua.",
    "Il sottomarino riemerge nel fiume dietro la villa: {A} apre il boccaporto col segreto in mano."
   ]
  },
  "La Macchina del Tempo": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} torna indietro di cinque minuti: i mastini stanno ancora dormendo e nessuno li disturba.",
     "{A} torna a quando i mastini erano cuccioli e li coccola: oggi scodinzolano appena la macchina arriva."
    ],
    "perde": [
     "Un mastino schiaccia il tasto «Medioevo» e la macchina di {A} parte, col cane, senza tornare."
    ],
    "ferito": [
     "Il salto nel tempo per scappare dai cani lascia {A} con un'ora di sonno in meno e uno sbadiglio continuo."
    ],
    "male": [
     "{A} salta avanti per scappare dai cani e arriva a festa finita: le guardie spazzano e salutano."
    ]
   },
   "giardino": {
    "ok": [
     "{A} arriva cinque minuti prima di cominciare: nessuno cerca ancora nessuno e si va con calma.",
     "Con un colpo di leva {A} manda le guardie a un'ora prima, quando erano al buffet."
    ],
    "perde": [
     "La macchina del tempo di {A} parte per conto suo verso il Seicento: tocca andare a piedi."
    ],
    "ferito": [
     "{A} salta nel tempo senza cintura: ritorna con la sensazione che sia lunedì."
    ],
    "male": [
     "{A} sbaglia data e atterra nella festa dell'anno scorso, davanti alle stesse guardie, che ricordano tutto."
    ]
   },
   "finale": [
    "{A} salta a domani con la valigetta: quando Perfidi si accorge del furto, è già successo ieri.",
    "La macchina del tempo salta a prima che chiudessero il portone: {A} esce col segreto senza fare la fila."
   ]
  },
  "Il Fuoristrada Gigante": {
   "tag": "r",
   "cani": {
    "ok": [
     "I mastini saltano, ma il fuoristrada gigante di {A} è alto come un balcone: guardano in su e sbadigliano.",
     "{A} scappa dai cani su per la scalinata col fuoristrada: loro arrivano al terzo gradino e rinunciano."
    ],
    "perde": [
     "I cani scavano attorno alle ruote finché il fuoristrada sprofonda nella buca. {A} lo lascia lì."
    ],
    "ferito": [
     "Per salire sul fuoristrada gigante coi cani dietro, {A} fa una spaccata: i pantaloni cedono."
    ],
    "male": [
     "Coi cani sotto, {A} accende i fari del fuoristrada: è giorno pieno e tutti vedono chi c'è. Fuori."
    ]
   },
   "giardino": {
    "ok": [
     "Siepi, aiuole, scale: per il fuoristrada di {A} è solo asfalto. Le guardie non ci provano neanche.",
     "Il fuoristrada passa dritto nella fontana: l'onda lava le guardie e {A} sparisce tra le palme."
    ],
    "perde": [
     "{A} si infila tra due statue col fuoristrada gigante, ma l'auto non ci passa: si incastra lì, addio."
    ],
    "ferito": [
     "Ogni buca fa rimbalzare {A} contro il tetto del fuoristrada: ora ha un bernoccolo alto come un camino."
    ],
    "male": [
     "Il fuoristrada travolge l'aiuola con la faccia di Perfidi: lui in persona porge la giacca a {A}."
    ]
   },
   "finale": [
    "Il fuoristrada sale sul muro di cinta come su un marciapiede: {A} è fuori con la valigetta in braccio.",
    "Perfidi fa sbarrare ogni uscita, ma il fuoristrada di {A} passa sopra la siepe, segreto a bordo."
   ]
  },
  "L'Auto che si Trasforma in Robot": {
   "tag": "r",
   "cani": {
    "ok": [
     "L'auto di {A} si alza in piedi come robot e dice «Seduti!»: i tre mastini obbediscono di colpo.",
     "{A} siede nella testa del robot: i cani saltano alle caviglie di ferro, ma non arrivano mai."
    ],
    "perde": [
     "Un mastino stacca un bullone alla caviglia: il robot di {A} si smonta in cinquecento pezzi."
    ],
    "ferito": [
     "Il robot si trasforma mentre {A} è dentro: cintura che pizzica, schiena a fisarmonica."
    ],
    "male": [
     "Il robot di {A} saluta i cani con voce da megafono: tutta la festa si gira. Si va a casa."
    ]
   },
   "giardino": {
    "ok": [
     "Il robot di {A} scavalca le siepi a passi giganti e saluta le guardie con la manona: restano di sasso.",
     "{A} fa tornare il robot auto in mezzo alle aiuole: le guardie cercano il gigante e passano oltre."
    ],
    "perde": [
     "Il robot di {A} inciampa sulla fontana e si smonta tra gli spruzzi: un pezzo qui, uno là."
    ],
    "ferito": [
     "Il robot fa una capriola sul prato e {A} si ritrova la testa che gira come un faro."
    ],
    "male": [
     "Il robot di {A} si ferma a imitare la statua di Perfidi, che si offende e chiama le guardie."
    ]
   },
   "finale": [
    "Il robot prende in braccio {A} e la valigetta, scavalca il muro e fa ciao al Commendatore.",
    "{A} trasforma l'auto in gigante, apre il recinto come una tenda ed esce col segreto."
   ]
  },
  "Il Jet Privato": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} accende i motori: il getto d'aria dietro fa volare le orecchie dei mastini all'indietro.",
     "I cani corrono accanto al jet lungo il viale: {A} decolla e loro restano a salutare l'ala."
    ],
    "perde": [
     "Un mastino rosicchia il carrello di atterraggio: il jet di {A} resta zoppo e non si muove."
    ],
    "ferito": [
     "Per salire in fretta dalla scaletta coi cani dietro, {A} batte la testa sul portellone."
    ],
    "male": [
     "Il rombo del jet di {A} copre l'orchestra: Perfidi presenta il conto del disturbo. Si va a casa."
    ]
   },
   "giardino": {
    "ok": [
     "{A} usa il viale come pista: le guardie si buttano nelle aiuole e il jet passa sopra.",
     "Il jet di {A} fa un decollo corto e le guardie restano con i capelli dritti e la bocca aperta."
    ],
    "perde": [
     "Il viale è troppo corto: il jet di {A} finisce col muso nella fontana e non riparte."
    ],
    "ferito": [
     "Il decollo schiaccia {A} contro il sedile: le guance restano tirate fino al mattino."
    ],
    "male": [
     "Il jet di {A} atterra sotto la terrazza e il microfono saluta «benvenuti»: le guardie salgono."
    ]
   },
   "finale": [
    "{A} decolla dal viale con la valigetta allacciata al sedile: Perfidi diventa un puntino arrabbiato.",
    "La pista è corta ma basta: il jet di {A} porta il segreto tra le nuvole."
   ]
  },
  "L'Auto da Rally": {
   "tag": "r",
   "cani": {
    "ok": [
     "Il copilota immaginario grida «destra!»: {A} sterza tra i vasi e i mastini vanno dritti nella siepe.",
     "{A} accende l'auto da rally e fa tre giri sul prato: i cani, col giramento di testa, si sdraiano."
    ],
    "perde": [
     "{A} salta il muretto con l'auto da rally per seminare i cani: le ruote partono ognuna per conto suo."
    ],
    "ferito": [
     "Un traverso stretto per seminare i mastini e {A} si ritrova il casco girato al contrario sul naso."
    ],
    "male": [
     "{A} scappa dai cani in derapata dritto dentro il buffet: sacchettino dei dolci e subito a casa."
    ]
   },
   "giardino": {
    "ok": [
     "{A} prende i cespugli di traverso: le guardie vedono solo foglie e si arrestano tra loro.",
     "{A} salta un'aiuola con l'auto da rally: le guardie, incantate, alzano le palette col voto."
    ],
    "perde": [
     "L'auto da rally di {A} decolla sul bordo della fontana e atterra in cima a una statua. Lì resta."
    ],
    "ferito": [
     "A forza di urlare le note del percorso, {A} semina le guardie ma resta con un filo di voce."
    ],
    "male": [
     "{A} fa un testacoda proprio sotto la terrazza: gli invitati fotografano e le guardie aprono la portiera."
    ]
   },
   "finale": [
    "{A} fa l'ultima curva in derapata con la valigetta allacciata al sedile: Perfidi è sommerso di ghiaia.",
    "L'auto da rally di {A} salta l'ultima siepe e taglia il traguardo fuori: il segreto è la coppa."
   ]
  },
  "Il Gommone dei Marinai": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} accende il gommone nel laghetto e solleva un muro d'acqua: i mastini, zuppi, lasciano perdere.",
     "{A} fa saltare il gommone dall'acqua al prato: i cani credono a un mostro marino e si nascondono."
    ],
    "perde": [
     "Un cane azzanna il tubo e il gommone di {A} fa «pffff» fino a diventare una coperta sul prato."
    ],
    "ferito": [
     "Il gommone fa un balzo sui cani e {A} atterra di pancia: non riesce a ridere senza «ahia»."
    ],
    "male": [
     "Il motore del gommone di {A} ruggisce più dei cani: le guardie seguono il chiasso. Serata finita."
    ]
   },
   "giardino": {
    "ok": [
     "{A} passa col gommone dal laghetto al prato senza frenare: le guardie, a piedi, restano indietro.",
     "Il gommone frena accanto alle guardie e le inzuppa di schizzi: restano a strizzarsi i pantaloni, {A} via."
    ],
    "perde": [
     "Sul prato senz'acqua il gommone di {A} striscia sulla ghiaia e si buca in venti punti."
    ],
    "ferito": [
     "Il motore urlante fischia nelle orecchie di {A}: le guardie restano indietro, il fischio no."
    ],
    "male": [
     "Il gommone di {A} atterra in salotto con mezzo laghetto: Perfidi porge un secchio e la porta."
    ]
   },
   "finale": [
    "{A} salta col gommone oltre il muretto, valigetta stretta, e se ne va giù per il fiume.",
    "Motore a manetta, {A} risale il canale ed esce col segreto mentre Perfidi si strizza il papillon."
   ]
  },
  "Il Furgone Blindato": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si chiude nel furgone blindato: i mastini grattano, abbaiano e non sente nessuno.",
     "Il furgone di {A} è senza finestre: i cani lo annusano in giro finché si stufano e dormono."
    ],
    "perde": [
     "Coi mastini fuori, {A} chiude il furgone con la chiave dentro: nessuno entrerà mai più."
    ],
    "ferito": [
     "La porta blindata del furgone si chiude in faccia ai cani e sulla giacca di {A}: mezza resta lì."
    ],
    "male": [
     "Nel silenzio del furgone {A} non sente niente: le guardie aprono e indicano la strada di casa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie bussano al furgone blindato: {A} non sente e fa uno spuntino. Se ne vanno.",
     "Il furgone di {A} attraversa la siepe come una scatola di ferro: le guardie provano a fermarlo a mano."
    ],
    "perde": [
     "{A} guida il furgone nel laghetto: galleggia un secondo e sparisce come un baule."
    ],
    "ferito": [
     "Al buio del furgone, {A} sbatte contro una cassetta di sicurezza: un bernoccolo quadrato."
    ],
    "male": [
     "Il furgone di {A} è così pesante che sprofonda nel prato davanti alle guardie: fine corsa."
    ]
   },
   "finale": [
    "{A} mette la valigetta nella cassaforte del furgone e passa il cancello: nessuno può più toccarla.",
    "Le guardie inseguono il furgone e sbattono sul metallo: {A} esce col segreto sotto doppia chiave."
   ]
  },
  "La Decappottabile Elegante": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si tuffa in auto a tettuccio aperto, lo richiude e i mastini rimbalzano sulla tela tesa.",
     "Il foulard di {A} vola dalla decappottabile: i cani lo rincorrono e se lo contendono per tutto il prato."
    ],
    "perde": [
     "Un mastino salta nella decappottabile di {A} e si mangia volante e sedili: tocca andare a piedi."
    ],
    "ferito": [
     "Il tettuccio si chiude mentre {A} salta a bordo dai cani: la testa resta fuori un momento. Collo lungo."
    ],
    "male": [
     "Coi mastini vicini, {A} apre il tettuccio invece di chiuderlo: leccate rumorose, arrivano le guardie. Fuori."
    ]
   },
   "giardino": {
    "ok": [
     "Il vento stacca la parrucca a una guardia e tutte corrono a recuperarla: {A} fila via elegante.",
     "{A} passa con la decappottabile sotto gli irrigatori: le guardie, dietro, si prendono tutta la doccia."
    ],
    "perde": [
     "Il tettuccio di {A} si apre in corsa, fa da vela e l'auto plana dritta sul fondo del laghetto."
    ],
    "ferito": [
     "Dalla decappottabile {A} si prende in faccia un ramo di salice: ora ha le foglie nei capelli."
    ],
    "male": [
     "La decappottabile scoperta sfila sotto la terrazza: Perfidi riconosce {A} e chiama subito le guardie."
    ]
   },
   "finale": [
    "Capelli al vento sulla decappottabile, {A} saluta Perfidi dal viale: lui, per abitudine, ricambia.",
    "{A} salta dal balcone dritto nella decappottabile aperta, valigetta in braccio, e sparisce nel viale."
   ]
  },
  "L'Auto Elettrica Silenziosa": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} scivola via senza un rumore: i mastini si voltano solo quando l'auto elettrica è già lontana.",
     "L'auto elettrica passa dietro la cuccia e i cani dormono: {A} non li sveglia neanche col saluto."
    ],
    "perde": [
     "La batteria crolla in mezzo ai mastini: l'auto di {A} diventa un divano per cani."
    ],
    "ferito": [
     "{A} apre la portiera piano coi cani addosso: non la sente nessuno, nemmeno quando si richiude sul dito."
    ],
    "male": [
     "La batteria dell'auto di {A} fa «bip bip» tra i cani: le guardie seguono il segnale acustico."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie cercano un motore e non lo sentono: {A} passa alle loro spalle e frena per cortesia.",
     "L'auto silenziosa di {A} sfila tra le siepi: le guardie credono sia il vento e tornano alla chiacchiera."
    ],
    "perde": [
     "Batteria a zero sul prato: l'auto di {A} non riparte e le guardie le fanno la multa."
    ],
    "ferito": [
     "Nel silenzio {A} scappa trattenendo uno starnuto enorme: ora parla solo col naso."
    ],
    "male": [
     "La batteria di {A} si spegne davanti alle guardie: «Serve la spina?». Poi i documenti, e a casa."
    ]
   },
   "finale": [
    "Col tre per cento e la valigetta sul sedile, {A} esce in punta di ruote: nessuno ha sentito niente.",
    "Perfidi dice «Sento qualcosa?». Niente: l'auto di {A} è già fuori col segreto, silenziosa come un pensiero."
   ]
  },
  "La Gemella dell'Auto del Cattivo": {
   "tag": "",
   "cani": {
    "ok": [
     "Vedendo l'auto uguale a quella del padrone, i mastini scodinzolano e {A} li manda alla cuccia.",
     "{A} apre il finestrino della gemella e imita la voce di Perfidi: i cani si siedono composti."
    ],
    "perde": [
     "Un mastino salta a bordo, sicuro che sia l'auto del padrone, e non scende più: {A} rinuncia."
    ],
    "ferito": [
     "I cani, felici di vedere il padrone, leccano {A} dalla testa ai piedi: capelli a punte."
    ],
    "male": [
     "Perfidi esce e vede la gemella accanto alla sua: conta le targhe, poi indica {A} e la porta."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie si mettono sull'attenti al passaggio della gemella: {A} saluta col guanto di velluto.",
     "{A} mostra solo la mano dal finestrino e le guardie corrono avanti a fare strada."
    ],
    "perde": [
     "Le due auto si incontrano al bivio e le guardie sequestrano quella di {A}: la gemella sbagliata."
    ],
    "ferito": [
     "{A} imita il saluto di Perfidi con troppo entusiasmo e si stira la spalla."
    ],
    "male": [
     "{A} scende dalla gemella e le guardie sull'attenti notano che mancano i baffi del padrone. Fuori."
    ]
   },
   "finale": [
    "Tutti sull'attenti mentre la gemella esce: {A} e la valigetta passano sotto il naso del vero padrone.",
    "Perfidi guarda la sua auto uscire e applaude: {A} è al volante col segreto."
   ]
  },
  "L'Hovercraft": {
   "tag": "r",
   "cani": {
    "ok": [
     "L'hovercraft soffia così forte che i mastini si ritrovano con le orecchie all'indietro: {A} passa.",
     "I cani inseguono {A} fino al laghetto: l'hovercraft continua sull'acqua, loro frenano con le zampe."
    ],
    "perde": [
     "Un mastino morde la gonna di gomma dell'hovercraft: fiuuu, si sgonfia e resta una frittella. {A} scappa."
    ],
    "ferito": [
     "L'hovercraft di {A} parte di colpo per scappare dai cani: ora la faccia è tutta tirata da un lato."
    ],
    "male": [
     "L'hovercraft solleva i cani come palloncini: accorrono le guardie e accompagnano {A} al cancello."
    ]
   },
   "giardino": {
    "ok": [
     "Il prato resta pettinato con la riga in mezzo e le guardie si fermano ad ammirarlo: {A} se la fila.",
     "{A} attraversa prato, laghetto e prato senza rallentare: le guardie, a piedi, si arrendono al bagno."
    ],
    "perde": [
     "Sul cactus del Commendatore l'hovercraft di {A} fa «pop» e resta a terra come un materassino."
    ],
    "ferito": [
     "Il ventolone dell'hovercraft fischia nelle orecchie di {A}: semina le guardie, ma ora sente a metà."
    ],
    "male": [
     "L'hovercraft soffia le foglie sul brindisi di Perfidi: {A} riceve un ombrello e la buonanotte."
    ]
   },
   "finale": [
    "{A} parte in hovercraft con la valigetta: il ventolone soffia le guardie indietro fino in cantina.",
    "L'hovercraft di {A} scivola oltre il muro sul fiume, con la valigetta: le guardie restano a mani vuote."
   ]
  },
  "L'Ambulanza a Sirene Spente": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si stende in barella col camice: i mastini temono il veterinario e stanno zitti.",
     "L'ambulanza di {A} sfila e i cani, educati, si spostano per lasciar passare il soccorso."
    ],
    "perde": [
     "I mastini si sdraiano sulla barella e l'ambulanza di {A} diventa un ambulatorio per cani."
    ],
    "ferito": [
     "Saltando dentro per scappare dai cani, {A} si incastra la manica nella barella."
    ],
    "male": [
     "La sirena di {A} si accende sotto la zampa di un cane: «uìì uìì», accorrono gli invitati. Ciao a tutti."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie si tolgono il cappello e si spostano: nessuno ferma un'ambulanza, neanche quella di {A}.",
     "{A} finge un'urgenza e le guardie accompagnano il mezzo fino in fondo al parco con la scorta."
    ],
    "perde": [
     "L'ambulanza di {A} rotola giù per la scalinata, perde le ruote e finisce nel laghetto."
    ],
    "ferito": [
     "La barella scivola in curva e {A} ci finisce sopra di schiena: collo torto."
    ],
    "male": [
     "La barella è così comoda che {A} russa: le guardie bussano e mostrano la strada di casa."
    ]
   },
   "finale": [
    "Barella, valigetta sotto il lenzuolo e sirena spenta: {A} esce tra gli inchini delle guardie.",
    "Perfidi fa largo per gentilezza: l'ambulanza di {A} porta via il segreto, ricoverato d'urgenza."
   ]
  },
  "La Motocarrozzetta": {
   "tag": "",
   "cani": {
    "ok": [
     "Un mastino salta nella carrozzetta: {A} gli fa fare un giro e lui, felice, tiene buoni gli altri.",
     "{A} mette l'osso nella carrozzetta: i tre cani salgono uno sull'altro e dimenticano chi inseguire."
    ],
    "perde": [
     "Due mastini tirano la carrozzetta di {A} finché si stacca e va giù per il pendio con tutta la moto."
    ],
    "ferito": [
     "Un mastino si accomoda nella carrozzetta e la moto tira tutta di là: {A} ora ha le braccia storte."
    ],
    "male": [
     "La marmitta della motocarrozzetta di {A} scoppietta così forte che escono anche i cuochi. A casa!"
    ]
   },
   "giardino": {
    "ok": [
     "Tra le siepi strette {A} alza la carrozzetta su due ruote: passa di taglio e le guardie restano di là.",
     "La carrozzetta vuota si riempie di petali tra le aiuole: le guardie vedono un carro di fiori, non {A}."
    ],
    "perde": [
     "La carrozzetta si sgancia e finisce nella fontana: la moto di {A}, zoppa, non va più."
    ],
    "ferito": [
     "In curva {A} sporge troppo per bilanciare la carrozzetta e si graffia il gomito sulla siepe."
    ],
    "male": [
     "{A} fa salire nel posto accanto una statuetta di Perfidi per camuffarsi. Lui la riconosce: fuori."
    ]
   },
   "finale": [
    "Valigetta seduta comoda nel posto accanto, con la cintura: {A} esce salutando di lato.",
    "La carrozzetta fa da ariete e spalanca il cancello: {A} passa col segreto e il clacson che canta."
   ]
  },
  "Il Camion dei Pompieri": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} apre l'idrante e i mastini fanno il bagnetto più lungo della loro vita: nessuno insegue.",
     "Dalla scala lunghissima del camion, {A} guarda i cani che girano in cerchio con la lingua di fuori."
    ],
    "perde": [
     "I mastini masticano il tubo, che scatta come un serpente: il camion di {A} si allaga e va fuori uso."
    ],
    "ferito": [
     "{A} scivola sulla scala del camion per scappare dai cani: un gradino per ogni graffio."
    ],
    "male": [
     "La sirena di {A} richiama mezzo paese: Perfidi offre il caffè ai soccorsi e un taxi a chi l'ha suonata."
    ]
   },
   "giardino": {
    "ok": [
     "{A} spara l'idrante sul viale: le guardie scivolano sul fango in fila e finiscono nelle aiuole.",
     "La scala del camion fa da ponte sul laghetto: {A} passa e le guardie restano sulla riva a guardare."
    ],
    "perde": [
     "{A} sbaglia leva e la scala si incastra tra le statue: il camion dei pompieri resta lì."
    ],
    "ferito": [
     "Il getto dell'idrante si ritorce: {A} semina le guardie ma resta col naso pieno d'acqua."
    ],
    "male": [
     "La sirena di {A} porta sotto la terrazza tre volontari: Perfidi chiede chi li ha chiamati. Fine."
    ]
   },
   "finale": [
    "{A} allunga la scala sopra il muro di cinta, scende con la valigetta e il camion resta a fare la guardia.",
    "Sirene a festa: {A} esce col camion e il segreto, mentre Perfidi gocciola in terrazza."
   ]
  },
  "La Mongolfiera": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} sale in mongolfiera sopra i mastini, che abbaiano a un cesto sempre più piccolo.",
     "Un soffio di vento porta il cesto di {A} oltre la cuccia: i cani restano col naso all'aria."
    ],
    "perde": [
     "Un mastino morde la corda: la mongolfiera se ne va in cielo da sola e {A} resta a terra."
    ],
    "ferito": [
     "La fiamma parte forte per scappare dai cani: {A} si ritrova il ciuffo arricciato."
    ],
    "male": [
     "Il vento gira e la mongolfiera di {A} atterra in salotto, tra cani e invitati: la festa è finita."
    ]
   },
   "giardino": {
    "ok": [
     "{A} si alza con un'eleganza tale che le guardie si tolgono il cappello e dimenticano di inseguire.",
     "{A} butta giù la zavorra: le guardie si fermano a spolverarsi lo smoking e addio inseguimento."
    ],
    "perde": [
     "La mongolfiera di {A} si buca sulla punta di una statua e si affloscia nel laghetto."
    ],
    "ferito": [
     "Il vento sbatte il cesto contro gli alberi e {A} ne esce con le foglie nelle orecchie."
    ],
    "male": [
     "La mongolfiera di {A} si affaccia alla riunione segreta di Perfidi: «Prego, di là c'è l'uscita»."
    ]
   },
   "finale": [
    "{A} sale col cesto e la valigetta tra le ginocchia: il vento stanotte soffia dalla parte giusta.",
    "Perfidi urla dalla terrazza, la mongolfiera di {A} non si affretta: il segreto va con calma."
   ]
  },
  "L'Auto Presidenziale": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si chiude nell'auto presidenziale: le bandierine sventolano e i mastini le seguono a ritmo.",
     "I cani addestrati vedono l'auto presidenziale e si mettono seduti sull'attenti. {A} fila via salutando."
    ],
    "perde": [
     "I mastini strappano le bandierine: senza, l'auto di {A} è una macchina qualunque e le guardie la sequestrano."
    ],
    "ferito": [
     "{A} saluta i mastini dal finestrino presidenziale con la solennità di rito: ora ha il crampo al polso."
    ],
    "male": [
     "La sirena dell'auto presidenziale suona l'inno: le guardie accorrono e {A} deve tornare a casa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie vedono le bandierine, si mettono in fila e fanno il saluto: {A} passa a passo d'uomo.",
     "Dall'auto presidenziale {A} fa un cenno solenne e le guardie corrono avanti a fare strada."
    ],
    "perde": [
     "{A} infila l'auto presidenziale in un vialetto troppo stretto per seminare le guardie: resta lì."
    ],
    "ferito": [
     "{A} si sporge a salutare le guardie per fingersi autorità e si becca un rametto in un occhio."
    ],
    "male": [
     "Perfidi apre la portiera per omaggiare il Presidente e ci trova {A}: l'uscita è di là."
    ]
   },
   "finale": [
    "Tutti sull'attenti mentre l'auto presidenziale esce: {A} col segreto e il Commendatore che intona l'inno.",
    "Perfidi fa stendere il tappeto rosso: {A} lo percorre in auto e se ne va con la valigetta."
   ]
  },
  "Il Deltaplano a Motore": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} corre sulla terrazza e decolla col deltaplano: i mastini saltano e afferrano solo aria.",
     "Coi cani alle calcagna, {A} passa basso sopra le loro teste: si ritrovano tutti con le orecchie al vento."
    ],
    "perde": [
     "{A} atterra tra i mastini e loro fanno a brandelli la tela: il deltaplano è un tappeto."
    ],
    "ferito": [
     "Atterraggio brusco lontano dai cani: {A} finisce nel rovo e ne esce con le spine nel sedere."
    ],
    "male": [
     "Il deltaplano di {A} plana sul brindisi: il Commendatore porge tovagliolo, cappotto e buonanotte."
    ]
   },
   "giardino": {
    "ok": [
     "{A} decolla dalla balaustra e le guardie restano a guardare un aquilone enorme con due gambe.",
     "{A} sfiora col deltaplano la testa delle statue: le guardie corrono a controllare che Perfidi sia intero."
    ],
    "perde": [
     "Un colpo di vento porta il deltaplano di {A} sulla cupola della villa: irrecuperabile."
    ],
    "ferito": [
     "{A} vola basso tra le palme per seminare le guardie e si porta via un dattero in un occhio."
    ],
    "male": [
     "Il deltaplano di {A} penzola dal lampione come un lenzuolo: le guardie arrivano con la scala e con la lista."
    ]
   },
   "finale": [
    "{A} decolla dalla terrazza con la valigetta allacciata in vita: Perfidi urla e il vento copre ogni parola.",
    "Col deltaplano e il segreto, {A} passa sopra le mura davanti alla luna: le guardie fanno ciao."
   ]
  },
  "L'Auto del Campione di Drift": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} fa il drift in cerchio attorno ai mastini: seguono con gli occhi finché cadono seduti.",
     "Coi cani alle spalle, {A} sgomma e riempie il vialetto di fumo: i mastini starnutiscono e perdono la pista."
    ],
    "perde": [
     "Un drift di troppo tra i cani: le gomme di {A} si sciolgono e l'auto resta incollata al viale."
    ],
    "ferito": [
     "A furia di girare attorno ai mastini, {A} scende e cammina a zig zag come una trottola."
    ],
    "male": [
     "Il drift di {A} è così bello che escono in massa: due autografi, poi le guardie chiamano la mamma."
    ]
   },
   "giardino": {
    "ok": [
     "Giro dopo giro attorno alla fontana: le guardie che inseguono {A} si fermano col mal di testa.",
     "{A} scivola di lato tra le statue senza sfiorarne una; le guardie, a piedi, ne abbracciano tre."
    ],
    "perde": [
     "In derapata {A} finisce col muso nel laghetto: l'auto del campione fa glu glu e scompare."
    ],
    "ferito": [
     "Il drift attorno alle aiuole è perfetto, ma lo stomaco di {A} continua a girare: che nausea."
    ],
    "male": [
     "Col drift {A} disegna un cuore sul prato preferito di Perfidi: lui non gradisce e chiama un taxi."
    ]
   },
   "finale": [
    "{A} fa un giro attorno al Commendatore con la valigetta sul sedile e lo lascia a ruotare da solo.",
    "Ultima derapata davanti alle sbarre che si chiudono: {A} passa di traverso col segreto al sicuro."
   ]
  },
  "La Slitta a Reazione": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} accende il razzo sul prato: i mastini vedono Babbo Natale d'agosto e si inchinano.",
     "{A} scende dalle scale con la slitta a reazione: i cani provano a seguire e scivolano sui gradini."
    ],
    "perde": [
     "Un mastino salta sui pattini della slitta di {A} proprio mentre parte il razzo: se ne vanno insieme."
    ],
    "ferito": [
     "Il razzo della slitta parte dritto sui cani e {A} si ritrova le sopracciglia bruciacchiate."
    ],
    "male": [
     "Il razzo di {A} brucia il prato: Perfidi arriva con l'estintore e un invito ad andarsene."
    ]
   },
   "giardino": {
    "ok": [
     "Senza neve e senza freni, {A} scende dalle scalinate e le guardie si aprono come birilli.",
     "La slitta di {A} lascia due solchi sul prato perfetto: le guardie si fermano a ripararli, disperate."
    ],
    "perde": [
     "La slitta di {A} finisce nel laghetto col razzo acceso: bolle, vapore e poi più niente."
    ],
    "ferito": [
     "{A} si aggrappa alla slitta a razzo pieno: ora ha i capelli pettinati all'indietro fino a domani."
    ],
    "male": [
     "La slitta di {A} entra a razzo nel salone e frena sui piedi del Commendatore: che sorpresa, addio."
    ]
   },
   "finale": [
    "{A} accende il razzo con la valigetta sulle ginocchia: la slitta esce a fuoco e Perfidi ha i baffi bruciati.",
    "La slitta lascia una scia nera fino al fiume: {A} e il segreto sono già lontani."
   ]
  },
  "Il Taxi Londinese": {
   "tag": "",
   "cani": {
    "ok": [
     "L'autista del taxi londinese ringhia meglio dei mastini: {A} si gode il sedile e i cani si zittiscono.",
     "{A} sale sul taxi nero: l'autista chiede ai mastini di aspettare il prossimo, e loro si mettono in fila."
    ],
    "perde": [
     "I mastini salgono nel taxi di {A}: l'autista chiede «quanti bagagli?» e se li porta via, taxi compreso."
    ],
    "ferito": [
     "Coi cani dietro, {A} chiude la portiera del taxi sul cappello, ormai a fisarmonica."
    ],
    "male": [
     "L'autista di {A} non parte senza un indirizzo preciso: arrivano cani e guardie. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "L'autista di {A} fa inversione in un fazzoletto di spazio: le guardie si guardano e applaudono.",
     "L'autista serve il tè a {A} mentre semina le guardie tra le aiuole, senza versare una goccia."
    ],
    "perde": [
     "L'autista di {A} finisce il turno alle undici esatte: scende, chiude e porta via il taxi."
    ],
    "ferito": [
     "In curva stretta {A} scivola sul sedile di pelle e si ritrova con la faccia sul vetro."
    ],
    "male": [
     "«Alla reception?» L'autista, cortesissimo, porta {A} da chi controlla gli inviti. Buonanotte."
    ]
   },
   "finale": [
    "«Destinazione: fuori», dice {A}: l'autista nemmeno si volta, e Perfidi resta sul marciapiede.",
    "Il taxi nero sfila tra le guardie con aplomb britannico: {A} ha il segreto sul sedile."
   ]
  },
  "L'Auto di Formula Uno": {
   "tag": "r",
   "cani": {
    "ok": [
     "I mastini ringhiano vicino: {A} si cala nell'auto da corsa e in due secondi è all'altro capo del parco.",
     "Coi cani a un passo, {A} lancia una gomma di scorta della Formula Uno: i tre mastini la portano a cuccia. ¦ Osso nuovo."
    ],
    "perde": [
     "{A} si ferma ai box per seminare i cani: i mastini tolgono le quattro gomme e la Formula Uno resta a terra."
    ],
    "ferito": [
     "{A} infila il casco al contrario per scappare dai cani: ora ha il naso piatto come una sogliola."
    ],
    "male": [
     "{A} scalda il motore della Formula Uno davanti ai cani: il rombo sveglia tutta la villa. Fine della corsa."
    ]
   },
   "giardino": {
    "ok": [
     "Guardie alle spalle: {A} fa il giro della fontana a trecento all'ora e a loro gira la testa. ¦ Seduti tutti.",
     "{A} taglia in Formula Uno il nastro teso dalle guardie, e loro per abitudine sventolano la bandiera."
    ],
    "perde": [
     "{A} affronta la curva del laghetto troppo veloce: la Formula Uno finisce tra le ninfee e non riparte più."
    ],
    "ferito": [
     "Guardie dietro, la Formula Uno di {A} salta un'aiuola e atterra dura: ginocchia in bocca fino a sera."
    ],
    "male": [
     "{A} chiede un cambio gomme alle guardie: aiutano, poi sbirciano sotto il casco. Gara finita."
    ]
   },
   "finale": [
    "Valigetta tra le ginocchia, {A} sfreccia fuori un attimo prima che il cancello si chiuda. ¦ Di un pelo.",
    "Perfidi grida «fermatela!» dalla terrazza, ma la Formula Uno di {A} è già oltre la collina col segreto."
   ]
  },
  "La Spider d'Argento": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} mette in moto la spider, il foulard sventola e i mastini restano a fissarlo incantati.",
     "{A} apre lo sportello della spider: i mastini saltano sui sedili, abbassano le orecchie al vento e si calmano."
    ],
    "perde": [
     "Il volante di pelle della spider di {A} fa gola ai mastini: lo masticano e non si sterza più."
    ],
    "ferito": [
     "{A} lancia il foulard ai cani dalla spider, ma nello slancio si stira la spalla: braccio a penzoloni."
    ],
    "male": [
     "La spider d'argento brilla sotto la luna davanti ai cani: un guardiano vede il riflesso e scova {A}. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "{A} abbassa la capote della spider e saluta: le guardie, per abitudine, scattano sull'attenti.",
     "La spider di {A} curva tra le statue così elegante che le guardie fanno largo e prendono appunti."
    ],
    "perde": [
     "Curva elegante, troppo vicino alla fontana: la spider d'argento finisce a mollo e {A} passa dal finestrino."
    ],
    "ferito": [
     "{A} scappa in spider col foulard al vento, che si impiglia a una siepe: ora ha il collo lungo di un palmo."
    ],
    "male": [
     "Le guardie vogliono una foto con la spider di {A}: scattano, controllano la faccia e tocca andare a casa."
    ]
   },
   "finale": [
    "{A} infila il viale in spider col segreto: Perfidi applaude l'eleganza. ¦ Poi capisce.",
    "Il Commendatore grida dalla terrazza, ma la spider di {A} è già una scia d'argento col segreto dentro."
   ]
  },
  "L'Auto col Turbo Segreto": {
   "tag": "r",
   "cani": {
    "ok": [
     "Sembra un'utilitaria, i mastini la snobbano: {A} preme il turbo e li lascia seduti con la lingua di fuori.",
     "Cani alle ruote: {A} dà un soffio di turbo al minimo, aria calda dalla marmitta, i mastini si stendono."
    ],
    "perde": [
     "Il turbo parte da solo coi cani intorno: l'auto vola via e {A} resta con lo sportello in mano."
    ],
    "ferito": [
     "Turbo acceso e cani lontani: la spinta incolla {A} al sedile e lascia un sorriso tirato fino a domani."
    ],
    "male": [
     "I mastini abbaiano, {A} preme il pulsante sbagliato: il turbo sfonda la veranda della festa. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Guardie in fila sul viale: {A} preme il turbo e il vento della partenza fa volare i loro cappelli.",
     "L'utilitaria di {A} è ferma tra le siepi, le guardie la superano. Poi un soffio di turbo ed è sparita."
    ],
    "perde": [
     "Turbo in retromarcia tra le siepi: l'auto finisce nel laghetto e affonda. {A} scende appena in tempo."
    ],
    "ferito": [
     "{A} accende il turbo col finestrino aperto: l'aria in gola regala un singhiozzo da record."
    ],
    "male": [
     "La fiammata del turbo accende i fuochi d'artificio: tutti vedono {A} al volante. Fine della corsa."
    ]
   },
   "finale": [
    "Valigetta sul sedile, {A} preme il turbo: una fiammata, e la villa è già lontana. ¦ Era un'utilitaria.",
    "Perfidi ride di quella macchinina, poi {A} accende il turbo e sparisce nella notte col segreto."
   ]
  },
  "L'Auto che si Rimpicciolisce": {
   "tag": "",
   "cani": {
    "ok": [
     "Coi cani addosso {A} preme il tasto: l'auto diventa un giocattolo e passa sotto la siepe.",
     "{A} rimpicciolisce l'auto sul prato: i mastini la scambiano per una mollica e passano oltre."
    ],
    "perde": [
     "Il mastino più grosso raccoglie l'auto in miniatura con la bocca: {A} scende appena in tempo, addio auto."
    ],
    "ferito": [
     "{A} rimpicciolisce l'auto coi cani intorno: ne esce con le gambe che per un'ora restano corte corte."
    ],
    "male": [
     "L'auto torna grande proprio dentro la cuccia, con {A} dentro: il tetto vola e le guardie accorrono. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie cercano un'auto, {A} l'ha fatta piccola come una scarpa e la guida tra le loro caviglie.",
     "{A} rimpicciolisce l'auto e passa sotto la siepe: le guardie ci sbattono contro una dopo l'altra."
    ],
    "perde": [
     "L'auto di {A}, piccolissima, cade nel tombino del vialetto e non la recupera più nessuno."
    ],
    "ferito": [
     "{A} preme due volte il tasto per seminare le guardie: l'auto va e viene e ora ha il mal di mare."
    ],
    "male": [
     "L'auto si ingrandisce di colpo in mezzo alla festa e spunta dal gazebo: ecco {A} tra gli invitati. Fuori."
    ]
   },
   "finale": [
    "Valigetta mini e auto a misura di topo: {A} passa sotto il portone mentre Perfidi controlla in alto.",
    "Perfidi cerca un'auto grande e si ritrova un giocattolo fra i piedi: è {A} che esce col segreto."
   ]
  },
  "L'Auto che Cambia Colore": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini cercano un'auto rossa, {A} preme il tasto: diventa verde come il prato e i cani ci dormono accanto.",
     "Arrivano i mastini: {A} fa l'auto a pois e tutti e tre restano ipnotizzati a contare i pallini."
    ],
    "perde": [
     "{A} trasforma l'auto in marrone bistecca: i mastini ci credono e si mangiano la carrozzeria."
    ],
    "ferito": [
     "{A} cambia colore all'auto per confondere i cani, ma la vernice scola dal tetto: ora ha le guance blu."
    ],
    "male": [
     "L'auto resta giallo fosforescente davanti ai cani: le guardie seguono la luce fino a {A}. Si torna a casa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie inseguono un'auto rossa: ora è azzurra e chiedono proprio a {A} se l'ha vista passare.",
     "Dietro una siepe {A} rende l'auto color statua: le guardie ci appoggiano sopra la torcia e se ne vanno."
    ],
    "perde": [
     "L'auto diventa color acqua del laghetto, così bene che {A} non la ritrova più."
    ],
    "ferito": [
     "Dieci colori insieme per confondere le guardie: l'auto lampeggia e {A} vede a strisce fino a domani."
    ],
    "male": [
     "L'auto si incanta tra rosa e verde come un semaforo: le guardie la fermano e controllano chi guida. È {A}."
    ]
   },
   "finale": [
    "Col segreto a bordo, {A} fa diventare l'auto nera come la notte e sfila sotto il naso di Perfidi.",
    "Perfidi ordina di fermare l'auto rossa. {A} passa in un'auto bianca, col segreto, e saluta."
   ]
  },
  "Il Dirigibile": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini saltano, {A} molla la zavorra e il dirigibile sale piano: i cani abbaiano alle suole. ¦ Ciao ciao.",
     "{A} cala l'ancora dal dirigibile: i mastini la mordono e giocano al tiro alla fune per un'ora."
    ],
    "perde": [
     "L'ancora del dirigibile si impiglia in una statua di Perfidi: {A} salta giù e il pallone resta a sventolare."
    ],
    "ferito": [
     "{A} si arrampica sul dirigibile coi cani ai calcagni e respira l'elio: ora ha la voce da paperino."
    ],
    "male": [
     "{A} gonfia il dirigibile accanto alla cuccia: cresce, sfonda il tetto e sveglia cani e guardie. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie scambiano il dirigibile di {A} per un nuvolone e corrono a ritirare il bucato.",
     "Silenzioso sopra le siepi, {A} vede il labirinto dall'alto: le guardie ci girano dentro da mezz'ora."
    ],
    "perde": [
     "Le guardie tirano la corda, il dirigibile si sgonfia a pernacchia e atterra nel laghetto. {A} nuota via."
    ],
    "ferito": [
     "{A} si affaccia dal dirigibile a salutare le guardie: passa un ramo e lascia un bel bernoccolo."
    ],
    "male": [
     "Il dirigibile va pianissimo: le guardie lo seguono camminando, prendono la corda e tirano giù {A}. Fine corsa."
    ]
   },
   "finale": [
    "Dalla navicella con la valigetta, {A} sorvola il muro di cinta: Perfidi può solo guardare il cielo.",
    "Il Commendatore vede una nuvola con un passeggero: è {A} che porta via il segreto, piano piano, in dirigibile."
   ]
  },
  "L'Idrovolante": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini abbaiano sulla riva: {A} fa girare l'elica dell'idrovolante e il vento li fa rotolare via.",
     "Coi cani alle calcagna, {A} decolla dal laghetto in idrovolante e le papere coprono la fuga. ¦ Grazie, papere."
    ],
    "perde": [
     "I mastini saltano sui galleggianti e li bucano: l'idrovolante di {A} si inabissa con dignità."
    ],
    "ferito": [
     "L'elica dell'idrovolante soffia in faccia a {A} durante la fuga: ora lacrima e starnutisce senza sosta."
    ],
    "male": [
     "L'elica dell'idrovolante sveglia cani, papere e invitati: la festa intera guarda {A}. Si va a casa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie accorrono al laghetto, {A} parte in idrovolante e il vento porta via i loro cappelli.",
     "{A} fa starnazzare le papere con l'idrovolante: le guardie corrono dietro a loro e non al pilota."
    ],
    "perde": [
     "{A} decolla troppo basso e l'idrovolante si appoggia sul tetto della serra: non si muove più."
    ],
    "ferito": [
     "{A} decolla in idrovolante e beve un'onda intera: ora ha il singhiozzo con dentro le alghe."
    ],
    "male": [
     "{A} suona la sirena dell'idrovolante per le papere: le guardie vedono chi pilota. Fine del volo e della festa."
    ]
   },
   "finale": [
    "L'idrovolante di {A} si alza dal laghetto col segreto e passa sopra la terrazza. Perfidi fa ciao.",
    "{A} decolla col segreto, scavalca il muro e le papere in formazione sembrano la scorta. Perfidi è verde."
   ]
  },
  "Lo Yacht": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini arrivano al molo: {A} suona la sirena dello yacht e loro scappano con le orecchie tappate.",
     "{A} allontana lo yacht di un metro e lancia biscotti sul molo: i mastini restano a sgranocchiare."
    ],
    "perde": [
     "Per sfuggire ai cani {A} salpa senza tirare su l'ancora: viene via il pontile e lo yacht va a fondo."
    ],
    "ferito": [
     "Sul ponte dello yacht, {A} scappa dai cani e scivola: ora cammina di lato come un granchio."
    ],
    "male": [
     "La sirena dello yacht di {A} suona a lungo davanti ai cani: l'intera villa scende al molo. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie arrivano sul molo, {A} offre loro un cocktail di frutta sullo yacht: brindano e non inseguono più.",
     "{A} molla gli ormeggi dello yacht: le guardie restano sul pontile a sventolare i fazzoletti."
    ],
    "perde": [
     "Lo yacht di {A} prende il fondale basso e si siede lì: ormai è un'isola con ombrellone."
    ],
    "ferito": [
     "{A} tira su l'ancora dello yacht in fretta: la schiena dice basta e resta piegata a uncino."
    ],
    "male": [
     "Il capitano dello yacht, chiamato da {A}, è amico delle guardie: saluta, indica e la fuga finisce lì."
    ]
   },
   "finale": [
    "Valigetta nella cabina, {A} salpa dal molo della villa e il segreto prende il largo. Perfidi sbraita.",
    "Lo yacht di {A} suona due volte la sirena: è il saluto a Perfidi, che vede sparire il segreto all'orizzonte."
   ]
  },
  "La Moto d'Acqua": {
   "tag": "r",
   "cani": {
    "ok": [
     "I mastini arrivano, {A} salta sulla moto d'acqua e da un laghetto li bagna: corrono ad asciugarsi al caldo.",
     "{A} fa girare la moto d'acqua in tondo: l'onda allaga il prato e i tre mastini ci fanno il bagno."
    ],
    "perde": [
     "{A} punta la moto d'acqua sul prato per scappare dai cani: senz'acqua si ferma e il motore fonde."
    ],
    "ferito": [
     "{A} parte di scatto per seminare i cani e beve mezzo laghetto: ora gorgoglia a ogni parola."
    ],
    "male": [
     "{A} suona il clacson della moto d'acqua per scacciare i cani: accorre tutta la villa. Gita finita."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie corrono lungo il bordo: {A} fa uno spruzzo alto come un palazzo e i loro smoking sono da strizzare.",
     "{A} salta il ponticello in moto d'acqua e plana nella fontana grande: le guardie restano di là."
    ],
    "perde": [
     "{A} salta con la moto d'acqua fuori dal laghetto e finisce in cima a una statua: ci resta, incastrata."
    ],
    "ferito": [
     "Inseguita, la moto d'acqua prende un'onda storta: a {A} resta un singhiozzo al sapore di laghetto."
    ],
    "male": [
     "{A} gira in tondo sulla moto d'acqua finché finisce la benzina: le guardie ringraziano. Fine della gita."
    ]
   },
   "finale": [
    "Dal laghetto al canale, {A} schizza via in moto d'acqua con la valigetta: a Perfidi resta uno spruzzo.",
    "La moto d'acqua di {A} scavalca la diga in fondo al parco e porta il segreto nel fiume. Perfidi è fradicio."
   ]
  },
  "Il Motorone Cromato": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} dà gas al motorone davanti ai cani: il rombo li rovescia sul dorso, a zampe in su.",
     "Coi cani in agguato, {A} accende il faro del motorone: i mastini restano abbagliati e chiedono scusa."
    ],
    "perde": [
     "I mastini si specchiano nelle cromature di {A}, credono di avere rivali e riducono il motorone a pezzi."
    ],
    "ferito": [
     "Coi cani davanti, il motorone trema forte: {A} scende e le mani continuano a vibrare."
    ],
    "male": [
     "Il rombo del motorone fa tremare i vetri della villa: invitati e guardie si affacciano. Fine per {A}."
    ]
   },
   "giardino": {
    "ok": [
     "Guardie alle calcagna: {A} sgasa, lo scarico gonfia le giacche come vele e le spinge indietro.",
     "Il motorone di {A} fa tremare il terreno: le guardie barcollano e finiscono nelle aiuole una sull'altra."
    ],
    "perde": [
     "{A} impenna il motorone davanti alle guardie, perde la presa e la moto finisce nel laghetto."
    ],
    "ferito": [
     "Sul motorone in corsa, {A} apre la bocca per urlare e il vento la fissa così: faccia da mascherone."
    ],
    "male": [
     "{A} si ferma a lucidare il motorone e nella cromatura compaiono tre guardie. Fine missione, che lucido però."
    ]
   },
   "finale": [
    "Valigetta legata alle frange, {A} sfonda la sbarra col motorone e Perfidi si tiene forte il farfallino.",
    "Il motorone di {A} ruggisce oltre il muro col segreto: il Commendatore non sente più nemmeno i suoi ordini."
   ]
  },
  "L'Auto della Polizia": {
   "tag": "r",
   "cani": {
    "ok": [
     "I mastini arrivano: {A} accende il lampeggiante e la sirena, e i tre si fermano a lato a zampe unite.",
     "Coi cani vicini, {A} grida dal megafono «documenti!»: i mastini scappano a cercarli."
    ],
    "perde": [
     "Un morso al lampeggiante e uno strattone: l'auto della polizia di {A} perde il tetto e non riparte."
    ],
    "ferito": [
     "{A} accende la sirena per i cani col finestrino chiuso: ora sente nino nino anche in silenzio."
    ],
    "male": [
     "La sirena di {A} chiama i veri agenti della festa: controllano il distintivo, che è di cartone. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie inseguono, {A} accende il lampeggiante: si accostano al vialetto e consegnano le torce.",
     "Dal megafono dell'auto della polizia {A} ordina «tutti a sinistra!»: le guardie finiscono nel laghetto."
    ],
    "perde": [
     "{A} accende la sirena tra le statue: l'auto della polizia sbanda e si ferma abbracciata a una fontana."
    ],
    "ferito": [
     "{A} si sporge col megafono mentre scappa e finisce in una siepe: graffietti e prurito ovunque."
    ],
    "male": [
     "Una guardia chiede a {A} di fare la multa a un invitato in doppia fila: non sa scrivere il verbale. Fuori."
    ]
   },
   "finale": [
    "Valigetta sul sedile, {A} accende il lampeggiante e il portone si apre per far passare la legge.",
    "Sirena spiegata: {A} esce col segreto e il Commendatore, per abitudine, alza le mani in terrazza."
   ]
  },
  "Il Taxi Giallo": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si butta nel taxi e accende il tassametro: al primo «tic» i mastini se ne vanno, non hanno spicci.",
     "I cani grattano la portiera: {A} abbassa il vetro, «Occupato!», e accende la luce. Se ne vanno offesi."
    ],
    "perde": [
     "Un mastino sale dietro nel taxi di {A} e non scende più: il cliente ha vinto, si va a piedi."
    ],
    "ferito": [
     "Coi cani al sedere, {A} entra nel taxi di testa e si prende il cartello del tetto sul naso."
    ],
    "male": [
     "{A} suona il clacson contro i cani: due guardie salgono dietro e dicono «Al cancello, prego»."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie chiedono il prezzo della corsa, guardano il tassametro e tornano a piedi: {A} se la cava.",
     "Un invitato apre il taxi di {A} e si siede: le guardie fanno largo al cliente e il taxi fila."
    ],
    "perde": [
     "Il taxi di {A} sbanda sulla ghiaia e finisce nella fontana col tassametro che continua a correre."
    ],
    "ferito": [
     "{A} non stacca gli occhi dal tassametro tra le siepi e torna con un occhio che gira a scatti."
    ],
    "male": [
     "Tre guardie saltano sul taxi: «Segua quell'intruso!». Poi guardano bene chi guida: {A}. Capolinea."
    ]
   },
   "finale": [
    "«Aeroporto!», ordina {A} col segreto sul sedile: il taxi giallo esce e Perfidi resta col resto in mano.",
    "Il tassametro segna una cifra enorme, {A} la mette sul conto di Perfidi ed esce col segreto."
   ]
  },
  "Lo Scooter del Fattorino": {
   "tag": "",
   "cani": {
    "ok": [
     "Dallo scooter {A} tira fuori una pizza margherita: i mastini si contendono la mozzarella.",
     "Il salame piccante sullo scooter attira i mastini lontanissimo: {A} passa senza fretta."
    ],
    "perde": [
     "I mastini sventrano il bauletto di {A} e si sdraiano sullo scooter: fine delle consegne."
    ],
    "ferito": [
     "Coi cani addosso, il cartone caldo scivola sulle gambe di {A}: cosce color pomodoro."
    ],
    "male": [
     "Un cane ruba dallo scooter di {A} la pizza di Perfidi: niente cena, niente mancia, si va a casa."
    ]
   },
   "giardino": {
    "ok": [
     "«Consegna pizza!» Le guardie fanno largo, controllano il resto e lasciano passare {A}.",
     "{A} frena accanto alle guardie con un cartone fumante: si fermano a mangiare e lo scooter è già via."
    ],
    "perde": [
     "Lo scooter di {A} si capovolge in un'aiuola e le ruote restano a girare nel fango: finito."
    ],
    "ferito": [
     "Per salvare la pizza in fuga, {A} ora ha un braccio teso che non si piega più."
    ],
    "male": [
     "La guardia chiama il numero sullo scooter: nessuno ha ordinato. {A} torna a casa con la pizza fredda."
    ]
   },
   "finale": [
    "La valigetta nel bauletto e una pizza sopra: {A} consegna il segreto, ma fuori dalla villa.",
    "Perfidi apre il portone per la pizza che aspetta: {A} infila il viale col segreto e una margherita."
   ]
  },
  "Il Furgone dei Gelati": {
   "tag": "r",
   "cani": {
    "ok": [
     "Parte la musichetta dei gelati: i mastini si siedono a leccarsi i baffi e {A} va.",
     "{A} offre tre coni ai cani dallo sportello: restano in fila come bambini."
    ],
    "perde": [
     "I mastini saltano nel banco frigo e restano in ibernazione felice: il furgone di {A} è loro."
    ],
    "ferito": [
     "La musichetta rimbomba in testa a {A} mentre scappa dai cani: la canticchia tutta la notte."
    ],
    "male": [
     "La musica non si spegne, i cani ululano il ritornello e le guardie fanno scendere {A}. A casa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie si mettono in coda al furgone e discutono del gusto pistacchio: {A} è già in viale.",
     "{A} lancia un cono per volta e le guardie fanno a gara a prenderlo al volo."
    ],
    "perde": [
     "Con la musichetta a tutto volume {A} non vede la statua: il furgone ci si accartoccia sopra."
    ],
    "ferito": [
     "{A} si mangia un gelato intero per non farlo sciogliere durante la fuga: congelamento al cervello."
    ],
    "male": [
     "La musica del furgone copre il discorso di Perfidi: per {A} c'è solo la strada di casa."
    ]
   },
   "finale": [
    "La valigetta nel freezer e la musichetta a tutto volume: {A} esce tra le guardie in coda.",
    "Perfidi insegue il furgone con gli spiccioli in mano: {A} si allontana col segreto."
   ]
  },
  "Il Camper": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si chiude nel camper e fa rumore di padella: i mastini si siedono alla finestra in attesa.",
     "{A} apre la veranda del camper e stende una coperta: i mastini ci si sdraiano e russano."
    ],
    "perde": [
     "I mastini si sistemano nel letto del camper e ringhiano: {A} lascia a loro la casa su ruote."
    ],
    "ferito": [
     "Al riparo dai cani, {A} picchia la testa sullo scolapasta del camper: bernoccolo a forma di colino."
    ],
    "male": [
     "I cani fiutano le salsicce del camper di {A} e abbaiano in coro. Arrivano le guardie: si esce."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie bussano al camper e {A} offre il caffè: due sorsi, due chiacchiere, e si scordano tutto.",
     "{A} apre tavolino e sedie tra le aiuole: le guardie pensano alle vacanze e passano in punta di piedi."
    ],
    "perde": [
     "Il camper di {A} è troppo alto per l'arco di siepe: il tetto resta là, il resto si sfascia."
    ],
    "ferito": [
     "In fuga col camper si aprono i cassetti: {A} si ritrova un mestolo infilato nella manica."
    ],
    "male": [
     "Nel camper di {A} si rovescia il caffè e corre fino ai piedi di una guardia. Seguono la scia."
    ]
   },
   "finale": [
    "{A} mette la valigetta nel frigo del camper e se ne va come chi parte per le ferie.",
    "Il camper va piano ma nessuno ferma chi parte per il mare: {A} esce col segreto e il caffè caldo."
   ]
  },
  "L'Auto di Papà": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si chiude nell'auto di papà e accende la radio con le partite: i mastini si siedono ad ascoltare.",
     "«Papà non vuole i graffi», dice {A} ai cani. Vergognosi, abbassano le zampe e si ritirano."
    ],
    "perde": [
     "I mastini si addormentano sul cofano di papà e {A} non osa svegliarli: meglio a piedi."
    ],
    "ferito": [
     "Il sedile di papà è tutto indietro: {A} guida coi cani addosso, sdraiandosi, e si prende un crampo."
    ],
    "male": [
     "«È l'auto di papà!», grida {A} ai cani: le guardie conoscono il papà, lo chiamano e la serata è finita."
    ]
   },
   "giardino": {
    "ok": [
     "{A} sfila tra le statue come all'esame di guida: le guardie, commosse, indicano la curva giusta.",
     "Sul retrovisore pende l'alberello di papà: le guardie annusano, sospirano e fanno passare {A}."
    ],
    "perde": [
     "{A} graffia la fiancata sulla fontana: papà chiama e ordina di riportarla subito a casa."
    ],
    "ferito": [
     "{A} rimette il sedile come voleva papà mentre scappa e si incastra il ginocchio sul volante."
    ],
    "male": [
     "{A} sfiora il clacson di papà, che fa la marcetta nuziale: le guardie accorrono. Fine."
    ]
   },
   "finale": [
    "{A} esce col segreto nel bagagliaio di papà, a dieci all'ora, senza neanche un graffio.",
    "Perfidi guarda l'auto pulita, col lavaggio fresco: {A} esce col segreto e papà sarà fiero."
   ]
  },
  "La Jeep del Safari": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} parcheggia la jeep a strisce: i mastini si fermano a guardarla come una zebra rarissima.",
     "Nella jeep di {A} c'è odore di savana: i cani fiutano, immaginano un leone e scappano."
    ],
    "perde": [
     "I mastini assalgono la jeep come in un documentario: {A} lascia le chiavi e se ne va."
    ],
    "ferito": [
     "{A} salta nella jeep senza tetto e si prende un ramo in faccia scappando dai cani."
    ],
    "male": [
     "La jeep di {A} attira cani e invitati con la macchina fotografica: foto ricordo e poi a casa."
    ]
   },
   "giardino": {
    "ok": [
     "La jeep a strisce di {A} si confonde tra le aiuole: le guardie passano convinte sia un cespuglio.",
     "{A} attraversa la siepe con la jeep e ne esce con una ghirlanda: le guardie vedono un carro di Natale."
    ],
    "perde": [
     "La jeep di {A} si impantana nel laghetto delle carpe: neanche un elefante la tirerebbe su."
    ],
    "ferito": [
     "Sulla jeep sobbalzante, {A} batte il sedere a ogni dosso e ora siede di lato."
    ],
    "male": [
     "{A} suona il richiamo del safari per orientarsi: rispondono le guardie, numerose."
    ]
   },
   "finale": [
    "La jeep salta il muretto come una gazzella: {A} ha la valigetta e Perfidi un binocolo.",
    "{A} attraversa il parco come un esploratore e torna fuori col trofeo: il segreto."
   ]
  },
  "Il Trattore": {
   "tag": "r",
   "cani": {
    "ok": [
     "I mastini abbaiano, {A} dà gas al trattore: il motore abbaia più forte e loro si arrendono.",
     "Dal trattore {A} rovescia un carico di fieno sui cani: spuntano solo tre code."
    ],
    "perde": [
     "I mastini si sdraiano davanti alle ruote: {A} non vuole disturbarli e abbandona il trattore."
    ],
    "ferito": [
     "{A} scappa dai cani sul sedile di ferro del trattore: ora ha le chiappe a molla."
    ],
    "male": [
     "Il trattore di {A} scoppietta per scappare dai cani e si sente fino al salone. Fuori dalla festa."
    ]
   },
   "giardino": {
    "ok": [
     "Il trattore di {A} ara il prato inglese: le guardie si fermano in lacrime a rimettere le zolle.",
     "{A} passa nella siepe col trattore, lento ma inarrestabile: le guardie si impigliano tra i rami."
    ],
    "perde": [
     "Il trattore di {A} scende nel laghetto e ci resta fino ai fanali: nessuno lo recupererà."
    ],
    "ferito": [
     "Il trattore vibra così tanto che {A} semina le guardie ma resta con i denti che ballano."
    ],
    "male": [
     "Il trattore di {A} va troppo piano: una guardia sale accanto, chiede i documenti e indica l'uscita."
    ]
   },
   "finale": [
    "Il trattore ara un solco fino alla strada e le guardie ci inciampano: {A} esce col segreto.",
    "{A} mette la valigetta nel fieno e parte col trattore: Perfidi piange per il prato, non per il segreto."
   ]
  },
  "L'Autobus Notturno": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} sale sul notturno e chiude le porte sul muso dei mastini: «Fine corsa per voi».",
     "Alla fermata dei cani, {A} non si ferma: loro restano sotto la pensilina ad aspettare il prossimo."
    ],
    "perde": [
     "I mastini salgono, si sdraiano sui sedili e il notturno di {A} fa capolinea nella cuccia."
    ],
    "ferito": [
     "{A} rincorre il suo notturno coi cani alle calcagna e lo prende: ora respira col fischio."
    ],
    "male": [
     "Una frenata del notturno di {A} fa uscire tutta la villa coi cani: capolinea, la festa è finita."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie premono il campanello per la fermata, scendono obbedienti e restano a piedi: {A} va.",
     "{A} fa il giro di tutte le fermate del parco: le guardie, abbonate, salgono e si addormentano."
    ],
    "perde": [
     "L'autobus di {A} si incastra sotto l'arco delle rose e la compagnia manda il carro a prenderlo."
    ],
    "ferito": [
     "Sui dossi del parco {A} rimbalza sul sedile di legno del notturno: fondoschiena dolorante."
    ],
    "male": [
     "Il biglietto! Una guardia-controllore lo chiede a {A}, che non l'ha: multa e uscita in un colpo solo."
    ]
   },
   "finale": [
    "{A} siede in fondo al notturno con la valigetta sulle ginocchia: prossima fermata, fuori dalla villa.",
    "Il notturno non aspetta nessuno: {A} parte col segreto e Perfidi resta alla pensilina a battere il piede."
   ]
  },
  "Il Pulmino Scolastico": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} abbassa la paletta rossa: persino i mastini si fermano sull'attenti davanti allo stop.",
     "I cani salgono per la gita, si siedono a due a due e {A} li lascia al capolinea sbagliato."
    ],
    "perde": [
     "I mastini occupano i sedili in fondo, come i più grandi: {A} cede il pulmino."
    ],
    "ferito": [
     "{A} si siede su un sedile da bambino per scappare dai cani: le ginocchia non si aprono più."
    ],
    "male": [
     "La campanella del pulmino suona fortissimo: le guardie mandano {A} a casa con la merenda."
    ]
   },
   "giardino": {
    "ok": [
     "Con la paletta fuori, {A} blocca le guardie sulle strisce e tira dritto.",
     "Le guardie vedono il pulmino giallo, fanno ordine e lasciano passare la scolaresca di {A}."
    ],
    "perde": [
     "{A} fa retromarcia nella fontana: il pulmino resta lì a fare l'acquario."
    ],
    "ferito": [
     "Nella corsa {A} sbatte sul portaoggetti: bernoccolo a forma di astuccio."
    ],
    "male": [
     "Una guardia chiede il registro di classe, {A} ha solo la merenda: si scende, note sul diario."
    ]
   },
   "finale": [
    "Paletta rossa alzata, tutti fermi: il pulmino di {A} esce col segreto nello zaino.",
    "{A} esce col pulmino e la valigetta: Perfidi saluta convinto che sia la gita scolastica."
   ]
  },
  "La Golf Cart": {
   "tag": "",
   "cani": {
    "ok": [
     "La golf cart non fa rumore: {A} scivola dietro i mastini mentre annusano il posto sbagliato.",
     "{A} parte con la golf cart e lancia una pallina: i tre cani la inseguono fino alla buca."
    ],
    "perde": [
     "Un mastino mastica il volante della golf cart, poi il sedile: {A} resta col tettuccio in mano."
    ],
    "ferito": [
     "La golf cart va piano e {A} spinge coi piedi per lasciare i cani indietro: crampo al polpaccio."
    ],
    "male": [
     "Sul prato la golf cart di {A} arranca, i mastini le trotterellano accanto fino alle guardie. Fuori."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie credono che {A} stia giocando la partita del Commendatore: silenzio assoluto e passare.",
     "La golf cart di {A} passa sotto i rami bassi; le guardie, in piedi, finiscono con la fronte sui rami."
    ],
    "perde": [
     "Con la batteria scarica in salita, la golf cart di {A} torna indietro e si tuffa nel laghetto."
    ],
    "ferito": [
     "Dal tettuccio scende un rivolo di irrigatore sul collo di {A}: torcicollo garantito."
    ],
    "male": [
     "La golf cart di {A} va a passo di lumaca: le guardie la raggiungono passeggiando e la spingono fuori."
    ]
   },
   "finale": [
    "Silenziosa come una piuma, la golf cart porta {A} e la valigetta fuori mentre Perfidi brinda.",
    "Piano piano la golf cart esce: le guardie credono sia la fine del torneo e salutano {A}."
   ]
  },
  "Il Camion della Spazzatura": {
   "tag": "r",
   "cani": {
    "ok": [
     "I mastini inseguono il camion di {A} scodinzolando: per loro è la cosa più buona del mondo.",
     "{A} rovescia un sacco di bucce sul vialetto: i cani ci si rotolano beati."
    ],
    "perde": [
     "I cani si tuffano nel cassone del camion e non ne escono: {A} consegna il camion e il profumo."
    ],
    "ferito": [
     "{A} si nasconde dai cani nel cassone: ora ha un bouquet che tiene tutti a tre metri."
    ],
    "male": [
     "{A} scarica i rifiuti sul tappeto rosso: Perfidi segue il naso fino al camion. Si va a casa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie si tappano il naso al passaggio del camion e guardano altrove: {A} fila via.",
     "{A} solleva un cassonetto col braccio meccanico e lo posa davanti alle guardie: resta un muro."
    ],
    "perde": [
     "Il camion di {A} scivola giù per la scalinata e il cassone si apre: resta una discarica."
    ],
    "ferito": [
     "Un sacchetto in volo colpisce {A}: ha una buccia di banana appiccicata in fronte."
    ],
    "male": [
     "Il camion di {A} fa «bip bip» in retromarcia fino al salone: «Il turno è domani!». A casa."
    ]
   },
   "finale": [
    "La valigetta in un sacco nero: le guardie non la annusano e {A} esce col camion e il segreto.",
    "Perfidi grida «fermi tutti» ma poi sente l'odore: apre lui stesso e {A} esce col segreto."
   ]
  },
  "Il Furgone del Fioraio": {
   "tag": "",
   "cani": {
    "ok": [
     "Il profumo dei gigli copre le tracce di {A}: i mastini annusano il furgone, starnutiscono e vanno.",
     "{A} si nasconde tra le ortensie del furgone: i cani fiutano solo primavera."
    ],
    "perde": [
     "I mastini si rotolano tra i mazzi e restano nel furgone come in un prato: {A} scende."
    ],
    "ferito": [
     "{A} si tuffa tra le rose del furgone per scampare ai cani: graffi in ogni dove."
    ],
    "male": [
     "Il mazzo che {A} agita sui cani sparge polline: tutta la festa starnutisce e le guardie indicano la porta."
    ]
   },
   "giardino": {
    "ok": [
     "Tra le aiuole il furgone di {A} pare un pezzo di giardino: le guardie ci passano accanto due volte.",
     "{A} getta petali a manciate: le guardie credono sia un matrimonio e fanno largo."
    ],
    "perde": [
     "Il furgone di {A} finisce nel laghetto e fa da aiuola galleggiante. Poi affonda."
    ],
    "ferito": [
     "Un'ape del bouquet insegue {A} per tutta la fuga e lascia un naso a pallina."
    ],
    "male": [
     "Perfidi cerca i suoi fiori in ritardo: vede il furgone di {A}, firma la ricevuta e chiama le guardie."
    ]
   },
   "finale": [
    "La valigetta sotto un mazzo di rose: le guardie annusano e {A} esce dal parco.",
    "Perfidi riceve un bouquet di ringraziamento: {A} se ne va col segreto e il profumo."
   ]
  },
  "La Station Wagon della Zia": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} offre ai mastini le caramelle del cruscotto della zia: masticano e non riescono più ad abbaiare.",
     "Coi cani addosso, {A} si copre con un centrino della zia: sembra un mobile e loro tirano dritto."
    ],
    "perde": [
     "I mastini si stendono nel baule della station wagon tra i plaid: la zia capirà. {A} va a piedi."
    ],
    "ferito": [
     "{A} si chiude nella station wagon dai cani e respira il deodorante della zia: singhiozzo alla lavanda."
    ],
    "male": [
     "La radio della zia parte con la lirica e i cani ululano: {A} finisce fuori, con un centrino in ricordo."
    ]
   },
   "giardino": {
    "ok": [
     "La guardia che ferma {A} trova in auto i fazzoletti col pizzo della zia, si commuove e saluta.",
     "{A} lancia dal finestrino le caramelle mou: le guardie scartano, masticano e restano indietro."
    ],
    "perde": [
     "{A} centra una statua con la station wagon: paraurti a terra, zia furiosa, non si riparte."
    ],
    "ferito": [
     "In curva i centrini volano in faccia a {A}: resta un pizzo stampato sulla guancia."
    ],
    "male": [
     "«È la macchina di mia zia!» urla una guardia: una telefonata e {A} deve riportarla subito."
    ]
   },
   "finale": [
    "La valigetta viaggia coperta da un centrino: le guardie non osano toccarlo e {A} se ne va.",
    "Piano e con la cintura, {A} esce col segreto: la station wagon della zia saluta Perfidi col clacson."
   ]
  },
  "Il Quad": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} col quad salta un'aiuola e schizza un'onda di fango: i mastini si fermano a fare i porcellini.",
     "I cani inseguono il quad, {A} fa una curva stretta nel fango e loro pattinano fino alla cuccia."
    ],
    "perde": [
     "Un mastino stacca una ruota al quad di {A} e la porta a spasso: su tre ruote non si va."
    ],
    "ferito": [
     "{A} salta col quad per seminare i cani e atterra di coccige: passi piccoli piccoli."
    ],
    "male": [
     "Il quad di {A} schizza fango sulla tovaglia bianca del ricevimento: la festa è finita per chi guida."
    ]
   },
   "giardino": {
    "ok": [
     "{A} schizza di fango le guardie in smoking: si fermano a piangere sulle camicie.",
     "{A} salta la siepe col quad come un capretto: le guardie restano con le foglie in bocca."
    ],
    "perde": [
     "Il quad di {A} affonda nella torba dell'aiuola: non c'è verso di tirarlo su."
    ],
    "ferito": [
     "Buche a raffica: {A} semina le guardie col quad, ma adesso ha il singhiozzo a quattro ruote."
    ],
    "male": [
     "Il quad di {A} finisce nella serra: volano le orchidee di Perfidi, che indica subito l'uscita."
    ]
   },
   "finale": [
    "Col fango fino ai denti e la valigetta sotto il giubbotto, {A} esce col quad saltando il muretto.",
    "{A} fa l'ultimo salto col quad e schizza la terrazza: Perfidi resta a pois e il segreto se n'è andato."
   ]
  },
  "La Carrozza coi Cavalli": {
   "tag": "",
   "cani": {
    "ok": [
     "I cavalli nitriscono e i mastini, mai visti cani così grandi, si inginocchiano: {A} passa.",
     "{A} chiude le tendine di velluto: i cani seguono solo il ticchettio degli zoccoli, a distanza."
    ],
    "perde": [
     "I cavalli, spaventati dai cani, partono senza {A} e con la carrozza dietro: addio."
    ],
    "ferito": [
     "La carrozza parte di scatto coi mastini dietro e {A} finisce col cuscino in bocca."
    ],
    "male": [
     "Il «clop clop» di {A} tra i cani abbaianti richiama tutti: aspettano la sposa, trovano una spia."
    ]
   },
   "giardino": {
    "ok": [
     "I cavalli si fermano sulle rose, le guardie aspettano educate che finiscano: intanto {A} scende e va.",
     "Le guardie si commuovono vedendo {A} in carrozza come in una fiaba: si inchinano e aprono la via."
    ],
    "perde": [
     "I cavalli di {A} mangiano il roseto e poi si sdraiano: la carrozza resta ferma per sempre."
    ],
    "ferito": [
     "Una ruota sul sasso fa saltare {A} sui cuscini della carrozza: sedere doppio per tutta la sera."
    ],
    "male": [
     "I cavalli di {A} entrano dritti in scuderia: Perfidi apre le tendine e saluta. Fine."
    ]
   },
   "finale": [
    "{A} saluta col fazzoletto dalla carrozza: i cavalli trottano fuori col segreto a bordo.",
    "Perfidi, romantico, lascia aperto il portone: la carrozza di {A} sparisce al chiaro di luna."
   ]
  },
  "Il Carro Attrezzi": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} solleva la cuccia col gancio e la porta in fondo al parco: i mastini le corrono dietro.",
     "Coi cani dietro, {A} sale in cabina e cala il gancio con un salame: girano in tondo sotto il dondolio."
    ],
    "perde": [
     "{A} usa il gancio per fermare i cani, ma si aggancia a una statua e il carro attrezzi resta lì."
    ],
    "ferito": [
     "Per arrampicarsi sul carro attrezzi dai mastini, {A} si graffia le mani sul gancio. Cerotti su cerotti."
    ],
    "male": [
     "La sirena gialla del carro attrezzi di {A} si accende, i cani cantano e le guardie portano il cappotto."
    ]
   },
   "giardino": {
    "ok": [
     "{A} aggancia la golf car delle guardie e se la trascina dietro con loro sopra, verso il laghetto.",
     "{A} afferra la siepe col gancio e la sposta: le guardie si perdono in un labirinto che prima non c'era."
    ],
    "perde": [
     "Il gancio di {A} s'impiglia alla fontana: il carro si ribalta e l'acqua lo sommerge."
    ],
    "ferito": [
     "Il gancio del carro attrezzi aggancia i pantaloni di {A}: ora hanno uno spacco fino al ginocchio."
    ],
    "male": [
     "{A} aggancia per errore la statua preferita di Perfidi e la trascina sul viale. Fuori di corsa."
    ]
   },
   "finale": [
    "{A} porta via l'auto di Perfidi col carro attrezzi, valigetta in cabina: lui chiede quant'è la multa.",
    "Il gancio solleva le sbarre come un coperchio: {A} passa sotto col segreto in grembo."
   ]
  },
  "La Cinquecento Rossa": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si infila con la Cinquecento tra due vasi: i mastini, troppo larghi, restano a naso schiacciato.",
     "I cani assediano la Cinquecento: {A} apre il tettuccio e lancia un osso lontanissimo."
    ],
    "perde": [
     "Un mastino si accomoda sul cofano e la Cinquecento di {A} si schiaccia come un pomodoro."
    ],
    "ferito": [
     "Sedile piccolissimo, cani vicinissimi: {A} si infila e resta con le ginocchia alle orecchie."
    ],
    "male": [
     "La Cinquecento di {A} fa «pof pof» e i cani abbaiano in coro: il maggiordomo porta l'ombrello d'uscita."
    ]
   },
   "giardino": {
    "ok": [
     "{A} parcheggia la Cinquecento tra i vasi dei limoni: le guardie guardano i limoni e passano.",
     "Le guardie vedono un'auto rossa piccola e simpatica: la salutano con affetto. {A} saluta e va."
    ],
    "perde": [
     "La Cinquecento di {A} finisce nella fontana e galleggia come un tappo, poi non galleggia più."
    ],
    "ferito": [
     "La Cinquecento salta sui sanpietrini e {A} si ritrova il tettuccio stampato sui capelli."
    ],
    "male": [
     "Quattro guardie alzano di peso la Cinquecento con {A} dentro e la portano fino alla porta di servizio."
    ]
   },
   "finale": [
    "La Cinquecento passa tra le sbarre per un pelo: {A} e la valigetta sono fuori.",
    "La piccola rossa fa l'ultimo giro attorno a Perfidi e se ne va: {A} ha il segreto nel portaoggetti."
   ]
  },
  "Il Furgone dell'Idraulico": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} apre un tubo sul vialetto: i mastini odiano l'acqua e fanno marcia indietro.",
     "{A} stende un tubo flessibile davanti ai mastini: uno inciampa e si tira dietro gli altri."
    ],
    "perde": [
     "I mastini si portano le chiavi del furgone in cuccia: {A} rinuncia e va a piedi."
    ],
    "ferito": [
     "Un raccordo salta durante la fuga dai cani e {A} si fa una doccia fredda con i vestiti."
    ],
    "male": [
     "La cassetta degli attrezzi di {A} cade con un baccano: cani e guardie arrivano insieme. Lavoro finito."
    ]
   },
   "giardino": {
    "ok": [
     "{A} allaga il vialetto e le guardie, con le scarpe lucide, restano sulla riva.",
     "Con un tubo legato alla fontana, {A} crea una cascata: le guardie tornano indietro a prendere l'ombrello."
    ],
    "perde": [
     "Il furgone di {A} sprofonda nel fango che ha fatto col suo tubo: resta fuori solo il tetto."
    ],
    "ferito": [
     "Un gomito di tubo si aggancia al braccio di {A}: non viene più via, per tutta la serata."
    ],
    "male": [
     "Il maggiordomo porta {A} a sistemare il bagno: niente idea di come si fa, si va a casa."
    ]
   },
   "finale": [
    "{A} allaga il viale col tubo, le guardie non passano e il furgone esce col segreto.",
    "Perfidi spalanca il portone al furgone dell'idraulico: {A} esce col segreto tra i tubi."
   ]
  },
  "Il Tandem": {
   "tag": "",
   "cani": {
    "ok": [
     "Sale dietro una guardia che ha paura dei cani: pedala come una matta e {A} scappa dal mastino.",
     "{A} pedala col tandem e mette un biscotto sul sellino libero: i mastini si azzuffano per salirci."
    ],
    "perde": [
     "Un mastino si siede sul sellino dietro, piegando il tandem a U. {A} lo lascia al passeggero."
    ],
    "ferito": [
     "Coi cani dietro, {A} pedala per due: adesso le gambe continuano a girare anche da ferme."
    ],
    "male": [
     "Il mastino sul sellino dietro abbaia a ogni pedalata: per {A} c'è il sacchettino dei dolci e l'uscita."
    ]
   },
   "giardino": {
    "ok": [
     "{A} sterza il tandem all'ultimo e il sellino dietro spazza le guardie in un'aiuola soffice.",
     "{A} pedala tra le statue: le guardie non sanno andare in tandem e litigano su chi sta davanti."
    ],
    "perde": [
     "In discesa il tandem di {A} si spezza a metà: la parte dietro va per conto suo nel laghetto."
    ],
    "ferito": [
     "Senza compagno dietro, il tandem sbanda nelle rose: {A} ne esce con un ginocchio sbucciato."
    ],
    "male": [
     "Una guardia sale dietro il tandem di {A} e pedala con gusto fino a casa sua: addio festa."
    ]
   },
   "finale": [
    "La valigetta sul sellino dietro, con la cintura: {A} pedala fuori e Perfidi resta in ciabatte.",
    "Due pedali, una valigetta, zero motore: {A} se ne va zitto zitto dalla villa."
   ]
  },
  "Il Carro di Carnevale": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} fa ondeggiare la testa gigante del carro, che strizza l'occhio: i mastini scappano sotto il tavolo.",
     "{A} lancia coriandoli a palate dal carro: i cani starnutiscono e perdono la traccia."
    ],
    "perde": [
     "I mastini rosicchiano il naso di cartapesta: la testa crolla e il carro di {A} non si muove."
    ],
    "ferito": [
     "{A} si nasconde nella testa gigante per i cani e la colla di cartapesta si attacca ai capelli."
    ],
    "male": [
     "La banda del carro parte da sola: i cani ululano e mezza villa segue {A} fino all'ingresso, fuori."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie si accodano al carro, credendo sia la sfilata, e ballano dietro: {A} fila via in testa.",
     "La testa gigante del carro di {A} gira e le guardie la seguono con lo sguardo fino a sbattere nella siepe."
    ],
    "perde": [
     "Il carro di {A} si incaglia sul ponticello del laghetto e la testa vola in acqua."
    ],
    "ferito": [
     "Coriandoli in bocca per tutta la fuga: {A} li sputa ancora, a colori."
    ],
    "male": [
     "La testa del carro di {A} è Perfidi con le orecchie a sventola: lui non ride e chiude la festa."
    ]
   },
   "finale": [
    "{A} nasconde la valigetta nel pancione di cartapesta e il carro esce tra gli applausi di Perfidi.",
    "La sfilata attraversa il portone: {A} è in cima col segreto e lancia coriandoli al Commendatore."
   ]
  },
  "La Moto con le Borse": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} apre una borsa a caso e cade un salame intero: i mastini si azzuffano e scordano la caccia.",
     "La moto di {A} sbanda di qua e di là: i mastini inseguono le borse e sbattono tra loro."
    ],
    "perde": [
     "Un mastino azzanna una borsa e la tira finché la moto di {A} si ribalta e resta lì."
    ],
    "ferito": [
     "Una padella schizza dalle borse e fa da cappello a {A}: fuga dai cani con la testa che suona."
    ],
    "male": [
     "Dalle borse di {A} piovono pentole: cani e guardie seguono il baccano e la serata finisce lì."
    ]
   },
   "giardino": {
    "ok": [
     "Le borse piene fanno da ariete: {A} passa la siepe e le guardie restano a raccogliere tegami.",
     "Sbandando qua e là, {A} fa uno slalom così strano che le guardie inciampano tra di loro."
    ],
    "perde": [
     "Le borse pesano troppo: la moto di {A} si ribalta nel laghetto e affonda come un sasso."
    ],
    "ferito": [
     "Un sacchetto di biancheria di {A} si impiglia nel ramo: la fuga continua con un calzino in testa."
    ],
    "male": [
     "Una borsa di {A} si apre davanti alle guardie: c'è il pigiama con scritto «spia». Fine."
    ]
   },
   "finale": [
    "{A} infila la valigetta nella borsa più piena e passa il cancello: nessuno la troverebbe mai.",
    "Carica come un mulo ma inarrestabile, la moto di {A} porta il segreto oltre il muro."
   ]
  },
  "L'Auto della Scuola Guida": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si chiude nell'auto della scuola guida: davanti alla «P» enorme i mastini si siedono e aspettano.",
     "I cani abbaiano, {A} fa una retromarcia lentissima con la freccia: loro, confusi, fanno passare."
    ],
    "perde": [
     "Un mastino si piazza al posto dell'istruttore e schiaccia il freno: {A} lascia l'auto a lui."
    ],
    "ferito": [
     "Coi mastini vicini, {A} frena di colpo coi doppi pedali: la cintura stampa un segno sul petto."
    ],
    "male": [
     "{A} vuole mettere la freccia e suona il clacson: arrivano le guardie. Esame finito, si va a casa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie vedono la «P» e rallentano con pazienza: «Lasciamo che impari». {A} fila via.",
     "Con la freccia sempre accesa, {A} gira attorno alla fontana come da manuale: le guardie danno precedenza."
    ],
    "perde": [
     "Con una retromarcia da esame {A} finisce nel laghetto: l'auto della scuola guida non ripartirà."
    ],
    "ferito": [
     "Il freno dell'istruttore parte da solo mentre scappa dalle guardie: {A} si prende il volante sul naso."
    ],
    "male": [
     "Una guardia sale da istruttore, schiaccia il doppio freno e chiede la patente a {A}. Esame bocciato, a casa."
    ]
   },
   "finale": [
    "Perfidi aspetta paziente che l'auto della scuola guida faccia la manovra: {A} esce col segreto.",
    "Patente no, valigetta sì: {A} mette la freccia a sinistra ed esce tra gli incoraggiamenti."
   ]
  },
  "Il Trenino Turistico": {
   "tag": "",
   "cani": {
    "ok": [
     "La voce registrata dice «Sulla destra, i mastini»: i cani si voltano a destra e {A} passa.",
     "{A} sale sull'ultimo vagone e i cani, in coda, si fermano a ogni tappa da bravi turisti."
    ],
    "perde": [
     "I mastini si piazzano sui sedili del trenino per la visita guidata: {A} cede il posto."
    ],
    "ferito": [
     "{A} salta sul trenino in corsa per i cani e sbatte la tibia sul gradino: zoppetto."
    ],
    "male": [
     "Il trenino di {A} suona «ciuf ciuf» e la voce annuncia «Arrivo dell'intruso». Ci sono le guardie."
    ]
   },
   "giardino": {
    "ok": [
     "La voce spiega: «Qui il Commendatore pianse»: le guardie si fermano commosse e {A} fila.",
     "Le guardie salgono sul trenino di {A} e la guida non smette mai: restano in ascolto fino al parcheggio."
    ],
    "perde": [
     "Il trenino di {A} deraglia nella fontana e i vagoni restano in fila, sott'acqua."
    ],
    "ferito": [
     "La voce registrata si ripete nelle orecchie di {A}: ora parla come una guida turistica."
    ],
    "male": [
     "Il trenino di {A} fa il suo giro fino al capolinea, che è proprio la guardiola. Tutti a casa."
    ]
   },
   "finale": [
    "«Capolinea: libertà», dice la voce: {A} scende dal trenino col segreto, fuori dal parco.",
    "Il trenino porta {A} e la valigetta attorno alla villa e poi via, mentre la voce saluta Perfidi."
   ]
  },
  "La Cabriolet d'Epoca": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si mette in posa nella cabriolet: i mastini si siedono in attesa della foto di rito.",
     "{A} suona la trombetta d'ottone dell'auto d'epoca: i cani scappano tra le siepi."
    ],
    "perde": [
     "Un mastino si accomoda sul sedile di pelle antica: è intoccabile, {A} va a piedi."
    ],
    "ferito": [
     "La manovella di avviamento scalcia mentre i cani arrivano: {A} ha il polso dolorante."
    ],
    "male": [
     "L'auto d'epoca di {A} non parte, i cani abbaiano e un collezionista arriva con le guardie."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie si mettono in posa accanto alla cabriolet per la foto: {A} mette in moto e saluta.",
     "Le guardie spingono con devozione la cabriolet d'epoca di {A} fin dove vuole, senza chiedere nulla."
    ],
    "perde": [
     "La cabriolet di {A} rompe l'asse sul sanpietrino: un pezzo di museo che resta in aiuola."
    ],
    "ferito": [
     "Nella cabriolet il vento gonfia le guance di {A}, che ora fischia quando parla."
    ],
    "male": [
     "«È l'auto del mio museo!», dice Perfidi: al volante c'è {A}, che deve scendere e andare."
    ]
   },
   "finale": [
    "{A} esce con la valigetta sul sedile: Perfidi vede passare l'auto d'epoca e si toglie il cappello.",
    "Con due colpi di manovella e un saluto, {A} porta il segreto fuori in uno sbuffo d'altri tempi."
   ]
  },
  "Il Furgone del Catering": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} apre il portellone: i mastini saltano dietro all'arrosto e la porta si chiude. Cena servita.",
     "I cani inseguono il furgone: {A} lascia cadere polpette una alla volta, fino alla loro cuccia."
    ],
    "perde": [
     "I mastini entrano nel furgone di {A} e chiudono il portellone: cena loro, furgone loro."
    ],
    "ferito": [
     "Coi cani addosso, {A} si tuffa tra i vassoi del furgone e si ritrova la maionese nelle orecchie."
    ],
    "male": [
     "I mastini portano l'arrosto di {A} in mezzo al salotto: Perfidi rimanda a casa tutto il catering."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie fermano il furgone, sentono l'arrosto e si scordano di {A} per fare un assaggino.",
     "{A} apre i portelloni in corsa: volano vassoi di dolci e le guardie ci si tuffano dietro."
    ],
    "perde": [
     "In curva il furgone di {A} si ribalta nella fontana: ne esce una grande zuppa e non riparte."
    ],
    "ferito": [
     "In fuga col furgone, un vassoio caldo cade addosso a {A}: ora ha il fondoschiena tiepido."
    ],
    "male": [
     "Il profumo richiama Perfidi: trova {A} con la sua torta in mano e, offeso, ritira l'invito."
    ]
   },
   "finale": [
    "La valigetta sotto il coperchio di un vassoio: {A} esce col furgone e le guardie fanno largo.",
    "Il furgone lascia una pista di pasticcini che distrae Perfidi: {A} esce col segreto."
   ]
  },
  "La Barca a Remi": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} rema al centro del laghetto: i mastini si tuffano, fanno due bracciate e tornano all'asciutto.",
     "{A} allunga un remo ai cani che nuotano dietro: ci si aggrappano e si fanno portare a riva."
    ],
    "perde": [
     "I mastini salgono in barca da {A} uno alla volta, felici: la barca va giù e loro nuotano via."
    ],
    "ferito": [
     "Per seminare i cani, i remi di {A} frullano come un minipimer: vesciche grandi come ciliegie."
    ],
    "male": [
     "{A} rema in tondo davanti ai cani in attesa sul molo: arrivano le guardie con un retino."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie cercano sul prato mentre {A} rema adagio in mezzo al laghetto, mimando il pescatore.",
     "La barca di {A} passa sotto il salice: le guardie scrutano il laghetto e vedono solo fronde."
    ],
    "perde": [
     "La barca di {A} sbatte contro una statua sott'acqua e si spacca: i remi vanno ognuno per la sua strada."
    ],
    "ferito": [
     "Un'ora a remare senza fretta: {A} arriva di là con le braccia molli come spaghetti."
    ],
    "male": [
     "La barca di {A} avanza di un metro all'ora e le guardie l'aspettano sulla riva con un asciugamano."
    ]
   },
   "finale": [
    "{A} rema fino al canale che esce dal parco, con la valigetta in mezzo: Perfidi urla dalla riva.",
    "Splash splash: a remi lenti, {A} attraversa il confine col segreto e saluta con un remo."
   ]
  },
  "L'Auto Ricoperta di Pubblicità": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} accende l'altoparlante: «Offertissima!». I mastini scappano a orecchie piegate.",
     "Sul cofano di {A} c'è la foto di un salame gigante: i cani credono alla cena e lo leccano."
    ],
    "perde": [
     "I mastini strappano l'altoparlante e lo portano in cuccia: l'auto di {A} è muta e ferma."
    ],
    "ferito": [
     "{A} si ripara sotto l'altoparlante gigante e si becca un urlo «3x2» nell'orecchio."
    ],
    "male": [
     "«Venite tutti, venite!» L'altoparlante di {A} chiama cani, guardie e tre invitati. Vengono."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie si tappano le orecchie dalle offerte e voltano le spalle: {A} fila via.",
     "Nessuno vuole guardare i volantini sull'auto di {A}: le guardie cambiano strada apposta."
    ],
    "perde": [
     "L'altoparlante di {A} frigge nel laghetto in un ultimo «Sconti!» e l'auto resta a mollo."
    ],
    "ferito": [
     "La voce delle promozioni gira in testa a {A} durante la fuga: ripete «solo oggi» da solo."
    ],
    "male": [
     "{A} passa sotto la terrazza gridando «Saldi sulle valigette!»: Perfidi si affaccia e chiama un taxi."
    ]
   },
   "finale": [
    "{A} esce urlando «Tre segreti al prezzo di uno!»: le guardie si girano dall'altra parte.",
    "Nessuno vuole fermare un'auto che fa le offerte: {A} passa col segreto a volume massimo."
   ]
  },
  "La Bici da Corsa": {
   "tag": "",
   "cani": {
    "ok": [
     "Pedalata da campionato: {A} sfreccia tra i mastini, che al secondo giro hanno la lingua per terra.",
     "I cani inseguono la bici: {A} lancia la borraccia e loro se la contendono in un angolo."
    ],
    "perde": [
     "Un mastino azzanna la ruota sottile: la bici di {A} si piega come un biscotto."
    ],
    "ferito": [
     "{A} scappa dai cani con le tacchette ai piedi: smonta e cammina come un fenicottero."
    ],
    "male": [
     "Davanti ai cani le tacchette restano agganciate: {A} è lì in bella mostra e le guardie portano l'ombrello."
    ]
   },
   "giardino": {
    "ok": [
     "Col casco a goccia {A} passa a razzo tra le siepi: le guardie pensano a un colpo di vento.",
     "La bici di {A} fila sottile tra due statue, dove le guardie in coppia restano incastrate."
    ],
    "perde": [
     "Sulla ghiaia la bici da corsa di {A} perde le due gomme e l'ultima speranza."
    ],
    "ferito": [
     "{A} pedala sui gradini senza sella morbida: semina le guardie ma cammina da cowboy."
    ],
    "male": [
     "La bici di {A} fora con un botto che fa voltare tutta la villa: si torna a casa spingendo."
    ]
   },
   "finale": [
    "Casco a goccia, valigetta nello zaino: {A} esce in volata e le guardie restano con la lingua fuori.",
    "{A} pedala in scia all'auto di Perfidi: il cancello si apre per il padrone e passa anche il segreto."
   ]
  },
  "Il Gatto delle Nevi": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} avanza col gatto delle nevi in pieno luglio: i mastini credono sia inverno e si rintanano.",
     "I cingoli di {A} strappano un tappeto d'erba che si arrotola sui cani come un sigaro."
    ],
    "perde": [
     "I mastini si attaccano ai cingoli di {A} finché il motore bolle e il gatto delle nevi si ferma."
    ],
    "ferito": [
     "Cabina chiusa, sole di luglio, cani fuori: {A} cuoce come un gambero e ne esce color aragosta."
    ],
    "male": [
     "Il gatto delle nevi di {A} avanza nel salotto per sfuggire ai cani: parquet a righe. Uscita."
    ]
   },
   "giardino": {
    "ok": [
     "{A} passa sulle siepi col gatto delle nevi come fossero neve: le guardie restano a mani vuote.",
     "{A} lascia sul prato due solchi paralleli: le guardie ci inciampano in fila indiana."
    ],
    "perde": [
     "I cingoli si impantanano nel laghetto: il gatto delle nevi di {A} resta lì fino a gennaio."
    ],
    "ferito": [
     "{A} apre il finestrino per respirare e prende un ramo in pieno: orecchio a fragola."
    ],
    "male": [
     "Il gatto delle nevi di {A} spiana l'aiuola a forma di P di Perfidi. Lui chiama la sicurezza."
    ]
   },
   "finale": [
    "Cingoli a tutta, valigetta sul sedile: {A} passa sul muro come su un cumulo di neve.",
    "Perfidi pensa a una nevicata e apre il portone: il gatto delle nevi esce con {A} e il segreto."
   ]
  },
  "Il Camioncino dei Traslochi": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} rovescia un materasso sul viale: i mastini si mettono a fare salti.",
     "Coi cani dietro, {A} si chiude nell'armadio nel camioncino: annusano solo naftalina."
    ],
    "perde": [
     "I mastini scelgono il divano nel cassone e lo difendono: {A} lascia il trasloco a loro."
    ],
    "ferito": [
     "{A} si infila tra le scatole per scappare dai cani e ne esce col paralume incastrato in testa."
    ],
    "male": [
     "Il camioncino di {A} perde pentole a ogni curva: le guardie seguono la scia. Si va a casa."
    ]
   },
   "giardino": {
    "ok": [
     "{A} mette un divano in braccio alle guardie: non possono più inseguire nessuno.",
     "Le guardie credono al trasloco di Perfidi e tengono la porta: {A} se ne va col mobilio."
    ],
    "perde": [
     "Il camioncino di {A} finisce nella fontana con il pianoforte: un concerto subacqueo."
    ],
    "ferito": [
     "{A} si prende un cassetto aperto sullo stinco in piena fuga: zoppica."
    ],
    "male": [
     "Perfidi vede il suo divano partire sul camioncino di {A} e chiama le guardie urlando."
    ]
   },
   "finale": [
    "La valigetta dentro un comò, il camioncino esce: {A} porta via il segreto col trasloco.",
    "Perfidi dà una mano a caricare i pacchi e saluta {A}: la valigetta era nel primo scatolone."
   ]
  },
  "Il Furgone Hippie": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} suona la chitarra dal finestrino del furgone: i mastini si sdraiano tra le margherite.",
     "Coi cani dietro, {A} apre il furgone hippie: profumo d'incenso, sbadigli e tre pisolini."
    ],
    "perde": [
     "I mastini masticano fiori e gomme: il furgone hippie di {A} resta sul prato come un'aiuola."
    ],
    "ferito": [
     "Nel furgone {A} si impiglia nella tenda di perline per scappare dai cani: nodi in testa."
    ],
    "male": [
     "La chitarra di {A} stona, i cani ululano e la villa esce a vedere: il concerto finisce con lo sfratto."
    ]
   },
   "giardino": {
    "ok": [
     "Il furgone va a trenta: le guardie lo superano correndo e non immaginano che dentro ci sia {A}.",
     "{A} distribuisce ghirlande dal finestrino: le guardie, ornate, ballano attorno alla fontana."
    ],
    "perde": [
     "Il furgone hippie di {A} si ferma tra le rose e non ne vuole sapere di ripartire: resta lì a fiorire."
    ],
    "ferito": [
     "Un fiore del furgone finisce nel naso di {A} durante la fuga: starnuti a raffica fino all'alba."
    ],
    "male": [
     "Il furgone hippie di {A} sbuffa un fumo arcobaleno sotto la terrazza: Perfidi tossisce e indica l'uscita."
    ]
   },
   "finale": [
    "Fiori sul tetto, valigetta sotto: {A} esce piano cantando e Perfidi accompagna col battimani.",
    "Il furgone hippie esce in un corteo di guardie che ballano: {A} ha il segreto in grembo."
   ]
  },
  "Lo Skateboard Elettrico": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} sfreccia sullo skate tra le zampe dei mastini, che girano la testa e perdono l'equilibrio.",
     "{A} scende con lo skate dalla ringhiera: i cani provano la stessa strada e finiscono nel cespuglio."
    ],
    "perde": [
     "Un mastino afferra lo skate di {A} e se lo porta in cuccia: tocca andare a piedi."
    ],
    "ferito": [
     "Lo skate parte col telecomando mentre {A} ha il piede sopra solo a metà: caviglia a molla."
    ],
    "male": [
     "La ghiaia inchioda lo skate davanti ai cani: {A} vola in mezzo al brindisi. Fine della serata."
    ]
   },
   "giardino": {
    "ok": [
     "{A} scende i gradini con lo skate in un solo salto: le guardie, con le scarpe lucide, scivolano.",
     "Lo skate passa sotto le panchine, {A} rasoterra: le guardie cercano all'altezza degli occhi."
    ],
    "perde": [
     "La ghiaia inghiotte le rotelle di {A}: lo skate si spezza in due e non riparte."
    ],
    "ferito": [
     "Giù per la ringhiera con lo skate, {A} scotta il fondo dei pantaloni: ora si siede piano."
    ],
    "male": [
     "Il telecomando impazzisce: lo skate porta {A} avanti e indietro sotto il naso delle guardie. Fine."
    ]
   },
   "finale": [
    "{A} scivola sull'ultima ringhiera con la valigetta in braccio e atterra fuori dal parco.",
    "Silenzioso e veloce, lo skate porta {A} oltre il confine col segreto, evitando anche la ghiaia."
   ]
  },
  "La Mietitrebbia": {
   "tag": "r",
   "cani": {
    "ok": [
     "La mietitrebbia sputa balle di fieno: i mastini ci saltano sopra felici e {A} passa.",
     "{A} avvia la mietitrebbia: il rombo manda i cani a rifugiarsi dietro il padrone."
    ],
    "perde": [
     "Un mastino si nasconde tra le lame ferme e non vuole uscire: {A} lascia lì la macchina."
    ],
    "ferito": [
     "Il fieno vola a nuvole mentre {A} scappa dai cani: starnuti a tutto spiano."
    ],
    "male": [
     "La mietitrebbia di {A} ingoia la tovaglia della festa: i cani abbaiano e il banchetto è finito."
    ]
   },
   "giardino": {
    "ok": [
     "{A} toglie di mezzo la siepe in un colpo: le guardie restano senza riparo e senza idee.",
     "{A} lascia dietro di sé un muro di balle di fieno: le guardie provano a scavalcarlo, invano."
    ],
    "perde": [
     "La mietitrebbia di {A} si inceppa nella siepe secolare e resta lì a fare da scultura."
    ],
    "ferito": [
     "Un filo di paglia in ogni piega: {A} si gratta tutta la sera senza fermarsi."
    ],
    "male": [
     "{A} rasa il ritratto di Perfidi fatto coi fiori: lui, con garbo, mostra l'uscita."
    ]
   },
   "finale": [
    "{A} apre un sentiero dritto fino al cancello: il fieno vola e il segreto se ne va.",
    "La mietitrebbia lascia Perfidi sommerso in una balla: {A} esce con la valigetta."
   ]
  },
  "La Smart del Portinaio": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} parcheggia la Smart tra due vasi: i mastini, troppo grossi, non passano e restano col muso fuori.",
     "Nella Smart del portinaio c'è il telecomando dei cancelli: {A} chiude i mastini nel cortile."
    ],
    "perde": [
     "Un mastino si siede sul tetto della Smart e la spiaccica come una lattina. {A} esce dal finestrino."
    ],
    "ferito": [
     "Coi mastini dietro, {A} si infila nella Smart piegando le ginocchia fino al mento: schiena a ricciolo."
    ],
    "male": [
     "La Smart di {A} suona il campanello del portinaio: i cani abbaiano e lui arriva con la lista. Fuori."
    ]
   },
   "giardino": {
    "ok": [
     "La Smart di {A} passa tra la statua e il vaso, con un dito di margine: le guardie restano bloccate.",
     "{A} parcheggia la Smart tra due cespugli tondi: le guardie contano tre cespugli e passano oltre."
    ],
    "perde": [
     "La Smart di {A} finisce nella fontana e galleggia come un tappo: il portinaio non la rivedrà."
    ],
    "ferito": [
     "La Smart frena alla siepe e il portachiavi gigante sbatte sulla fronte di {A}. Stemma impresso."
    ],
    "male": [
     "«La Smart del portinaio! Ma lui è a letto»: la guardia bussa al vetro e per {A} è finita."
    ]
   },
   "finale": [
    "La Smart passa tra le sbarre socchiuse: {A} è fuori con la valigetta sulle ginocchia.",
    "Nessuno controlla l'auto del portinaio: {A} saluta col badge ed esce con il segreto."
   ]
  },
  "Il Furgone della Lavanderia": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini annusano l'aria: {A} si butta tra le lenzuola pulite del furgone e sa solo di lavanda.",
     "Dal furgone {A} tira giù un lenzuolo, fa il fantasma e i mastini scappano dietro la siepe."
    ],
    "perde": [
     "I cani tirano un lenzuolo e viene via il portellone: il furgone resta aperto e rotto, {A} scappa a piedi."
    ],
    "ferito": [
     "{A} si nasconde dai cani nel cesto dei calzini: un'annusata di troppo e parte una raffica di starnuti."
    ],
    "male": [
     "La cesta scelta da {A} è quella da stirare: arriva la stiratrice della villa, apre e chiama le guardie."
    ]
   },
   "giardino": {
    "ok": [
     "Guardie in corsa: {A} apre il portellone del furgone e le lenzuola le impacchettano una a una.",
     "{A} si infila nel furgone, stende le lenzuola tra due siepi e le guardie si perdono nel bucato."
    ],
    "perde": [
     "Curva al laghetto: le ceste ribaltano il furgone, che galleggia tra le bolle. {A} raggiunge la riva."
    ],
    "ferito": [
     "{A} frena di colpo: piovono mollette e una resta attaccata al naso per tutta la sera."
    ],
    "male": [
     "La guardia chiede il suo smoking dal furgone: {A} consegna un pigiama. Controllano e scoprono tutto."
    ]
   },
   "finale": [
    "Valigetta nel cesto dei calzini, {A} esce col furgone tra due guardie che si tappano il naso.",
    "Le guardie fanno largo al bucato: il furgone di {A} esce col segreto sotto venti lenzuola."
   ]
  },
  "Il Bibliobus": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini arrivano abbaiando: {A} mette il cartello «silenzio» sul bibliobus e loro si zittiscono.",
     "Coi cani dietro, {A} legge ad alta voce una favola dal bibliobus: i tre si sdraiano ad ascoltare."
    ],
    "perde": [
     "I mastini salgono sul bibliobus di {A} e leggono coi denti pure i cavi: il motore non parte più."
    ],
    "ferito": [
     "Dal bibliobus cade un'enciclopedia mentre {A} scappa dai cani: ora ha un bernoccolo con la lettera M."
    ],
    "male": [
     "I libri del bibliobus di {A} crollano insieme con un botto tremendo: i cani abbaiano, le guardie arrivano."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie raggiungono il bibliobus: {A} fa «sssh», loro abbassano la voce e se ne vanno in punta di piedi.",
     "{A} apre lo sportello del bibliobus e lascia cadere libri sul vialetto: le guardie li raccolgono e leggono."
    ],
    "perde": [
     "Il bibliobus di {A} prende una curva larga e gli scaffali lo ribaltano nelle aiuole."
    ],
    "ferito": [
     "{A} si infila tra gli scaffali per sfuggire alle guardie: ne esce con la schiena a forma di dizionario."
    ],
    "male": [
     "La guardia chiede un libro sui giardini e {A} dà un ricettario di lumache: tessera ritirata, e pure la festa."
    ]
   },
   "finale": [
    "Valigetta tra le enciclopedie, {A} esce col bibliobus e nessuno osa fare rumore. Neanche Perfidi.",
    "«Silenzio, si legge!»: le guardie aprono in punta di piedi e il bibliobus di {A} porta via il segreto."
   ]
  },
  "Il Furgone del Veterinario": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini leggono «Veterinario» sul furgone di {A} e fanno finta di essere cespugli, immobili. ¦ Niente punture.",
     "{A} apre il furgone e tira fuori un premio: i tre mastini si mettono in fila a zampa alzata."
    ],
    "perde": [
     "I mastini, offesi dalla scritta, sgonfiano a morsi il furgone di {A}: quattro gomme a terra."
    ],
    "ferito": [
     "{A} si chiude nel furgone coi cani fuori e si siede sul cono del cane: ora cammina a gambe larghe."
    ],
    "male": [
     "{A} apre lo sportello sbagliato del furgone: esce un pappagallo che urla «Intruso!». Fine della serata."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie fermano il furgone, {A} chiede se hanno fatto il vaccino: scappano tutte tra le siepi.",
     "{A} grida dal furgone «mastino in pericolo!»: le guardie corrono a cercarlo dall'altra parte."
    ],
    "perde": [
     "Il furgone di {A} si infila tra due statue di Perfidi e ci resta: non lo smuove più nessuno."
    ],
    "ferito": [
     "{A} scappa in furgone, frena e le gabbiette si aprono: pelo di coniglio ovunque e starnuti a raffica."
    ],
    "male": [
     "Una guardia porta il criceto al furgone: {A} lo visita col termometro da cucina. Truffa scoperta, fuori."
    ]
   },
   "finale": [
    "Valigetta nella gabbietta del coniglio, {A} esce col furgone e le guardie fanno largo.",
    "Perfidi legge «Veterinario», pensa al gatto e alza la sbarra lui stesso: {A} esce col segreto."
   ]
  },
  "Il Furgone dei Panini": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini fiutano {A}: dal furgone parte il profumo di cipolla e i cani si siedono in coda, da clienti.",
     "{A} lancia tre würstel dal furgone, uno per cane: i mastini non hanno più altri pensieri."
    ],
    "perde": [
     "I cani salgono sul furgone di {A}, spazzolano le provviste e russano sul volante: non si sposta più."
    ],
    "ferito": [
     "{A} si accuccia sotto la piastra per scappare dai cani: il fumo di cipolla fa lacrimare fino a domani."
    ],
    "male": [
     "{A} distrae i mastini con un panino al peperoncino: abbaiano tanto che arrivano le guardie. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie inseguono il furgone, {A} mette sulla piastra le salsicce e tutti fanno la fila. ¦ Con scontrino.",
     "{A} apre il tendone tra le siepi: le guardie ordinano cinque panini e aspettano. Il furgone è già via."
    ],
    "perde": [
     "La piastra del furgone di {A} fa scattare l'antincendio: tutto allagato e motore andato."
    ],
    "ferito": [
     "Guardie in vista, {A} gira la frittata troppo in alto: nel riprenderla al volo si storce il polso."
    ],
    "male": [
     "Il capo delle guardie chiede un panino senza cipolla: {A} ne mette doppia. Lui piange e caccia il furgone."
    ]
   },
   "finale": [
    "Valigetta sotto i panini, {A} esce col furgone: le guardie alzano la sbarra per un tramezzino.",
    "Il fumo della griglia copre il cancello: quando passa, {A} è fuori col segreto tra le salsicce."
   ]
  },
  "Il Camioncino dello Zucchero Filato": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini puntano il camioncino: {A} lancia tre nuvole rosa e loro restano impigliati, felici.",
     "Coi cani vicini, {A} avvia la macchina dello zucchero: una nebbia rosa copre ogni cosa e profuma di fiera."
    ],
    "perde": [
     "I mastini leccano il camioncino di {A} fino a mangiarsi le gomme: non si muove più."
    ],
    "ferito": [
     "{A} scappa dai cani dentro la nuvola rosa e ne respira mezza: tosse dolce per tutta la sera."
    ],
    "male": [
     "La nuvola rosa del camioncino si alza fino alla festa: le guardie seguono la scia e trovano {A}."
    ]
   },
   "giardino": {
    "ok": [
     "Guardie in arrivo: {A} spara zucchero filato e restano incollate l'una all'altra in un grosso bouquet.",
     "{A} regala alle guardie un bastoncino rosa ciascuna: mentre leccano, il camioncino sparisce tra le siepi."
    ],
    "perde": [
     "La macchina dello zucchero si inceppa e riempie la cabina: il camioncino di {A} è un batuffolo."
    ],
    "ferito": [
     "Zucchero ovunque: {A} si lecca via una barba rosa intera e si ritrova col mal di pancia."
    ],
    "male": [
     "{A} incolla una nuvola rosa alla giacca del capo guardia: lui si offende e indica il cancello."
    ]
   },
   "finale": [
    "Valigetta in una nuvola rosa, {A} arriva al portone: le guardie spalancano pur di non appiccicarsi.",
    "Perfidi lecca la scia rosa del camioncino di {A} e si accorge tardi che il segreto è partito."
   ]
  },
  "La Canoa": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini arrivano alla riva, {A} spinge la canoa nel laghetto e loro restano a guardare coi piedi asciutti.",
     "{A} rovescia la canoa e ci si nasconde sotto: i mastini ci salgono e uno ci fa un pisolino."
    ],
    "perde": [
     "I mastini afferrano la canoa di {A} e se la portano via come un bastone gigante."
    ],
    "ferito": [
     "Scappando dai cani, {A} rema solo da un lato: per tutta la sera cammina girando a sinistra."
    ],
    "male": [
     "{A} rema sul viale con la canoa per fuggire: lo stridio sulla ghiaia chiama le guardie. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie inseguono {A} lungo il canale: una pagaiata forte e sono bagnate fino alla cravatta.",
     "{A} scivola in canoa sotto il ponticello, le guardie guardano sopra il ponte e non sotto. ¦ Classico."
    ],
    "perde": [
     "La canoa trova il fondo fangoso del laghetto e resta incollata: {A} la saluta e scappa a piedi."
    ],
    "ferito": [
     "{A} passa sotto i salici con la canoa per seminare le guardie: ora starnutisce foglie."
    ],
    "male": [
     "La canoa gira su se stessa nel laghetto e torna sempre davanti alle guardie: al terzo giro pescano {A}."
    ]
   },
   "finale": [
    "Valigetta a prua, {A} rema in canoa fino allo scarico del laghetto e sbuca nel fiume, fuori dalla villa.",
    "Perfidi aspetta {A} al portone, ma il segreto sta già scendendo il torrente in canoa, a colpi di pagaia."
   ]
  },
  "La Barca a Vela": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini arrivano: un colpo di vento gonfia la vela e la barca di {A} parte, lasciandoli sulla riva.",
     "Coi cani sul pontile, {A} stende la vela come una tenda: i mastini ci entrano e fanno il riposino."
    ],
    "perde": [
     "I mastini strappano la vela per giocare: la barca di {A} resta in mezzo al laghetto a far girare il timone."
    ],
    "ferito": [
     "Il palo della vela gira di colpo mentre {A} scappa dai cani: ora ha il collo che guarda sempre a destra."
    ],
    "male": [
     "Manca il vento, la barca è ferma: i cani abbaiano finché le guardie non vengono a prendere {A}."
    ]
   },
   "giardino": {
    "ok": [
     "{A} cambia rotta di colpo: il palo della vela spazza il pontile e le guardie finiscono in acqua in fila.",
     "La vela si gonfia e la barca di {A} attraversa il laghetto: le guardie corrono intorno e arrivano tardi."
    ],
    "perde": [
     "La barca a vela di {A} si arena tra le ninfee e il vento se ne va insieme alla speranza."
    ],
    "ferito": [
     "{A} tira troppo la fune della vela per scappare: ora ha le braccia lunghe come remi."
    ],
    "male": [
     "Le guardie soffiano forte nella vela al contrario: la barca torna indietro e {A} approda tra le loro scarpe."
    ]
   },
   "finale": [
    "Vela gonfia e segreto sotto coperta: {A} scivola fuori dal parco sul fiume. Perfidi soffia invano.",
    "Il Commendatore vede una vela bianca sparire nel fiume: {A} si porta via il segreto, piano e sicuro."
   ]
  },
  "La Moto del Postino": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini odiano il postino: {A} lancia in aria le cartoline e loro saltano a morderle. ¦ Vecchie abitudini.",
     "{A} lancia una lettera in ogni cassetta del viale: i tre mastini vanno a prenderle una per una."
    ],
    "perde": [
     "I mastini, fedeli alla tradizione, fanno a pezzi borsa e sella: la moto di {A} non va più."
    ],
    "ferito": [
     "Coi cani dietro, {A} frena e finisce di testa nel sacco delle cartoline: torcicollo da postino."
    ],
    "male": [
     "{A} suona il campanello della moto del postino davanti ai cani: abbaiano in coro e la guardia arriva. Fuori."
    ]
   },
   "giardino": {
    "ok": [
     "{A} consegna alle guardie una raccomandata urgente: si fermano a firmare e la moto del postino è già lontana.",
     "{A} semina cartoline nelle siepi: le guardie si fermano a leggere «Saluti da Rimini», commosse."
    ],
    "perde": [
     "Il vento gonfia le borse della moto di {A}, che decolla e atterra nel laghetto."
    ],
    "ferito": [
     "La moto del postino si ferma a ogni cassetta per abitudine: {A} batte il mento e ora parla a denti stretti."
    ],
    "male": [
     "La «raccomandata» di {A} è un volantino di materassi: la guardia lo legge e indica il cancello."
    ]
   },
   "finale": [
    "Valigetta nella borsa della posta, {A} saluta Perfidi dalla moto e recapita il segreto alla sua agenzia.",
    "Il postino ha sempre fretta, le guardie lo sanno e aprono: {A} passa col segreto tra le bollette."
   ]
  },
  "La Bici Elettrica": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini inseguono in salita: la bici elettrica spinge e {A} sale fischiettando. ¦ Loro no.",
     "Coi cani alle ruote, {A} mette la massima spinta: la bici schizza e i tre restano a corto di fiato."
    ],
    "perde": [
     "La bici di {A} resta senza batteria sul più bello: i cani se la portano via come un giocattolo."
    ],
    "ferito": [
     "{A} mette il turbo sulla bici elettrica: scappa dai cani ma resta con le ginocchia a molla."
    ],
    "male": [
     "La bici elettrica fa bip bip per la batteria scarica: i cani abbaiano e le guardie trovano {A}."
    ]
   },
   "giardino": {
    "ok": [
     "Guardie in salita dietro, {A} pedala appena e la bici fa il resto: loro arrivano in cima senza fiato.",
     "La bici elettrica di {A} non fa rumore: passa accanto alle guardie mentre sbadigliano."
    ],
    "perde": [
     "La batteria si scalda e fuma: la bici di {A} va a rinfrescarsi nella fontana e non torna più."
    ],
    "ferito": [
     "La bici di {A} parte da ferma come un razzo: ora ha il sorriso aperto dal vento e gli occhi a fessura."
    ],
    "male": [
     "La batteria finisce a metà del vialetto: {A} spinge a mano e le guardie offrono un passaggio... fuori."
    ]
   },
   "finale": [
    "Col segreto nel portapacchi, {A} fila su per la collina in bici elettrica. Perfidi ansima.",
    "Zitta zitta, la bici di {A} infila il portone col segreto: il Commendatore se ne accorge a colazione."
   ]
  },
  "Il Muletto": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} infila le forche del muletto sotto i mastini e li alza sul bancale: guardano giù, buonissimi.",
     "{A} fa un muro di cassette col muletto: i mastini lo annusano da fuori, perplessi."
    ],
    "perde": [
     "I mastini si siedono tutti sulle forche del muletto di {A}: si ribalta in avanti e resta lì."
    ],
    "ferito": [
     "{A} fugge dai cani in retromarcia, bip bip bip: ora fa bip anche quando cammina."
    ],
    "male": [
     "Il bip bip della retromarcia chiama cani e guardie insieme: trovare {A} diventa facile. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie bloccano il vialetto: il muletto di {A} le solleva su un bancale e le posa in cima alla siepe.",
     "{A} mette la statua di Perfidi in mezzo al vialetto: le guardie si fermano a salutarla. Via libera."
    ],
    "perde": [
     "Il muletto di {A} prende un sasso, pianta le forche nel prato e resta lì come un monumento."
    ],
    "ferito": [
     "{A} alza il muletto troppo in alto per scappare dalle guardie e batte la testa sul ramo: vede le stelline."
    ],
    "male": [
     "Col muletto, {A} solleva per sbaglio il gazebo della festa: sotto ci sono tutti gli invitati. Si esce."
    ]
   },
   "finale": [
    "Valigetta sulle forche, {A} solleva la sbarra col muletto ed esce pianissimo, a testa alta.",
    "Il muletto di {A} alza Perfidi sul bancale fin sul tetto e se ne va col segreto, bip bip, dal portone."
   ]
  },
  "Il Rullo Compressore": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini arrivano: {A} avanza col rullo così piano e così grosso che loro preferiscono cambiare parco.",
     "Coi cani addosso, {A} passa col rullo su un sacco di biscotti: diventa un tappeto di briciole. Festa canina."
    ],
    "perde": [
     "I mastini si sdraiano davanti al rullo e {A} si ferma per non disturbarli: il motore si spegne per noia."
    ],
    "ferito": [
     "Sul rullo vibrante, {A} scappa dai cani lentissimo: ora trema anche la voce."
    ],
    "male": [
     "Il rullo fa fracasso e va piano: le guardie arrivano col caffè in mano e riaccompagnano {A} a casa."
    ]
   },
   "giardino": {
    "ok": [
     "Il rullo di {A} avanza e le guardie indietreggiano piano piano fino a finire nel laghetto.",
     "{A} passa col rullo sugli gnomi di gesso: le guardie si fermano in lutto a raccogliere i cappellini."
    ],
    "perde": [
     "Il rullo di {A} sprofonda nel prato morbido: ormai è una rotonda per le formiche."
    ],
    "ferito": [
     "Il rullo va così piano che {A} si appisola e sbatte il mento sul volante."
    ],
    "male": [
     "Il rullo di {A} appiattisce la statua preferita di Perfidi: il Commendatore accompagna fuori chi guida."
    ]
   },
   "finale": [
    "Valigetta in cabina, {A} avanza col rullo verso il portone: lo stende come un tappeto ed esce.",
    "Il rullo di {A} porta via il segreto a un metro al minuto e Perfidi non ha il coraggio di fermarlo."
   ]
  },
  "La Betoniera": {
   "tag": "r",
   "cani": {
    "ok": [
     "I mastini arrivano, {A} entra nella betoniera vuota e gira piano: il profumo sparisce e i cani si perdono.",
     "{A} rovescia un po' di cemento sul prato: i mastini si incantano a guardare le proprie impronte."
    ],
    "perde": [
     "I mastini fanno correre il tamburo della betoniera di {A} come una ruota: il motore fonde."
    ],
    "ferito": [
     "{A} si nasconde nel tamburo per scampare ai cani: un giro di troppo e ora vede tutto che ruota."
    ],
    "male": [
     "La betoniera gira rumorosa come un tamburo di guerra: i cani ululano e le guardie accompagnano {A} fuori."
    ]
   },
   "giardino": {
    "ok": [
     "La betoniera di {A} rovescia cemento sul vialetto: le guardie restano in posa. ¦ Statue nuove.",
     "Il tamburo della betoniera di {A} gira e schizza le guardie di grigio: tutte tornano a cambiarsi lo smoking."
    ],
    "perde": [
     "La betoniera di {A} sprofonda nel prato molle: più gira, più affonda, fino al volante."
    ],
    "ferito": [
     "Le guardie vicine, {A} si sporge dalla betoniera e finisce col naso nel cemento: ora ha il naso duro."
    ],
    "male": [
     "Il cemento si asciuga mentre {A} parla con le guardie: scarpe piantate, serata finita."
    ]
   },
   "finale": [
    "Valigetta nel tamburo, al sicuro, {A} lascia dietro un tappeto di cemento fresco e le guardie restano lì.",
    "La betoniera di {A} sfonda il portone pianissimo: il segreto gira nel tamburo e Perfidi si dispera."
   ]
  },
  "L'Auto degli Sposi": {
   "tag": "r",
   "cani": {
    "ok": [
     "Le lattine dell'auto degli sposi tintinnano: {A} le stacca e le lancia, i mastini corrono in fondo al viale.",
     "Coi cani dietro, {A} lancia il riso dall'auto degli sposi: i mastini lo leccano chicco per chicco."
    ],
    "perde": [
     "I mastini si aggrappano alle lattine e tirano: l'auto degli sposi di {A} si smonta nastro per nastro."
    ],
    "ferito": [
     "Scappando dai cani, {A} si avvolge nei nastri dell'auto: un fiocco troppo stretto in vita e arriva il singhiozzo."
    ],
    "male": [
     "Le lattine dell'auto fanno un fracasso di nozze: gli invitati escono col riso e riconoscono {A}. Fuori."
    ]
   },
   "giardino": {
    "ok": [
     "Guardie dietro: {A} strombazza dall'auto degli sposi e tutte si fermano a fare le congratulazioni.",
     "{A} lancia il bouquet dall'auto: le guardie si azzuffano per prenderlo e nessuna insegue più."
    ],
    "perde": [
     "L'auto degli sposi di {A} finisce nella fontana con un tuffo di nastri e non ne esce più."
    ],
    "ferito": [
     "{A} si sporge dall'auto degli sposi per salutare le guardie e il riso entra in un orecchio."
    ],
    "male": [
     "Una guardia chiede dov'è la dolce metà: {A} non sa rispondere, controllo dei documenti e via a casa."
    ]
   },
   "finale": [
    "Valigetta sul sedile posteriore, {A} esce coi clacson e le guardie alzano la sbarra gridando «auguri!».",
    "Lattine che suonano, nastri che volano: {A} parte col segreto e Perfidi, commosso, sventola il fazzoletto."
   ]
  },
  "Il Pick-up": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini si avvicinano: {A} butta dal cassone tre balle di fieno e i cani ci si rotolano dentro.",
     "{A} accende la musica country del pick-up e i tre mastini si mettono a ululare in coro."
    ],
    "perde": [
     "I cani saltano nel cassone del pick-up e si accampano: {A} glielo lascia e scappa a piedi."
    ],
    "ferito": [
     "{A} si nasconde nel fieno del cassone coi cani intorno: ora ha paglia nel colletto e prurito ovunque."
    ],
    "male": [
     "{A} lancia il cappello da cowboy per distrarre i cani: i mastini lo riportano alle guardie. Fine della festa."
    ]
   },
   "giardino": {
    "ok": [
     "{A} abbassa la sponda del pick-up: le balle rotolano sul prato e le guardie finiscono a gambe all'aria.",
     "Il pick-up di {A} attraversa la fontana: le guardie restano fradice e il cassone fa da piscina."
    ],
    "perde": [
     "Il pick-up di {A} urta una statua di Perfidi: il cassone si stacca e il motore si spegne."
    ],
    "ferito": [
     "Sul pick-up in fuga, {A} si sporge per cantare e prende un moscerino in gola: voce da rana."
    ],
    "male": [
     "La musica country del pick-up è a tutto volume: le guardie la seguono e trovano {A} che canta. Fuori."
    ]
   },
   "finale": [
    "Valigetta sotto il fieno, {A} sfonda la staccionata col pick-up e sparisce nei campi col segreto.",
    "Il pick-up di {A} attraversa il frutteto con la musica a palla: Perfidi balla, e il segreto se ne va."
   ]
  },
  "Il Triciclo": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} pedala col triciclo, ginocchia in bocca: i mastini scambiano la scena per un gioco e fanno il tifo.",
     "Il campanello del triciclo di {A} fa «drin»: i cani, abituati al dolce, si siedono ad aspettare il gelato."
    ],
    "perde": [
     "I mastini si prendono il triciclo e ci salgono in tre: parte il circo, {A} resta a piedi."
    ],
    "ferito": [
     "Scappando dai cani in triciclo, {A} si tira le ginocchia sui denti: ora parla a bocca stretta."
    ],
    "male": [
     "Un mastino afferra il triciclo e trascina {A} col campanello in mezzo al salotto. Buonanotte."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie inseguono il triciclo di {A}, ma nessuna ha il coraggio di fermarlo: sembra il figlio di qualcuno.",
     "{A} infila il triciclo sotto la pergola bassa, dove le guardie in corsa si incagliano con la testa."
    ],
    "perde": [
     "Il triciclo di {A} perde la ruota davanti nel laghetto: senza quella non si va da nessuna parte."
    ],
    "ferito": [
     "Dopo la discesa in triciclo, le ginocchia di {A} scricchiolano come una porta vecchia."
    ],
    "male": [
     "Il campanello di {A} si incastra e suona tra le statue: le guardie seguono il drin fino al triciclo. Fuori."
    ]
   },
   "finale": [
    "Valigetta nel cestino, {A} pedala fuori: Perfidi si commuove davanti al triciclo e saluta.",
    "Drin drin! Nessuno ferma un triciclo, nemmeno le guardie: {A} esce col segreto tra le ginocchia."
   ]
  },
  "L'Ape con le Verdure": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} prende una curva e semina zucchine: i mastini le rincorrono, felici come a un banchetto.",
     "I cani assediano l'Ape: {A} lancia un cavolo gigante e loro ci giocano a pallone."
    ],
    "perde": [
     "I mastini si tuffano tra le carote dell'Ape di {A} e non escono più: l'orto è loro."
    ],
    "ferito": [
     "Coi cani dietro, un peperone rimbalza in faccia a {A}: naso rosso a bulbo."
    ],
    "male": [
     "L'Ape di {A} si ribalta: broccoli fino in salotto. Perfidi li odia e manda tutti a casa."
    ]
   },
   "giardino": {
    "ok": [
     "In curva l'Ape di {A} perde pomodori: le guardie scivolano sul sugo e restano a terra.",
     "{A} si nasconde sotto la lattuga del cassone: le guardie vedono solo insalata."
    ],
    "perde": [
     "L'Ape di {A} rovescia il carico nel laghetto e va giù con le melanzane: non riemerge."
    ],
    "ferito": [
     "{A} si siede su un cestino di peperoncini per scappare: cammina con le gambe larghe."
    ],
    "male": [
     "Le guardie fermano l'Ape per controllare la spesa: tra le cipolle spunta il piede di {A}. A casa!"
    ]
   },
   "finale": [
    "{A} esce con l'Ape e la valigetta tra le zucche: Perfidi paga pure i porri.",
    "{A} riempie l'Ape di cavoli, nasconde il segreto sotto e guida fuori, strombazzando."
   ]
  },
  "Il Monopattino": {
   "tag": "",
   "cani": {
    "ok": [
     "Con una spinta col piede {A} scappa tra le gambe dei mastini: si voltano e si urtano.",
     "{A} fila sul marmo col monopattino: i cani dietro scivolano a zampe aperte."
    ],
    "perde": [
     "Un mastino afferra il manubrio del monopattino di {A} e se lo porta dietro la villa."
    ],
    "ferito": [
     "La ghiaia ferma il monopattino di colpo: {A} continua e atterra sul gomito."
    ],
    "male": [
     "La ruota si blocca nella ghiaia: {A} spinge, i cani guardano, le guardie arrivano. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "{A} zigzaga tra le statue sul monopattino: le guardie, con le scarpe lucide, restano indietro.",
     "Una spinta lunga e {A} scende la rampa: le guardie, in cima, non se la sentono."
    ],
    "perde": [
     "Il monopattino di {A} finisce nel laghetto e galleggia per tre secondi. Poi no."
    ],
    "ferito": [
     "Una gamba sola per spingere durante la fuga: {A} cammina ora come un fenicottero stanco."
    ],
    "male": [
     "{A} suona il campanello in curva: le guardie pensano a una chiamata e arrivano tutte. Fine."
    ]
   },
   "finale": [
    "{A} spinge col piede fino al cancello, valigetta nello zaino: Perfidi resta col fiatone.",
    "Spinta, spinta, via: il monopattino di {A} porta il segreto fuori dal parco."
   ]
  },
  "Il Risciò a Pedali": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} offre ai mastini un giro in risciò: salgono in tre e si godono il panorama fino alla cuccia.",
     "I cani inseguono: {A} pedala sul vialetto di ghiaia e i sassi li fanno ballare."
    ],
    "perde": [
     "I mastini si piazzano sul sedile dei clienti e non scendono: {A} lascia il risciò e la tariffa."
    ],
    "ferito": [
     "Pedalare il risciò con tre cani dietro: {A} ora ha i polpacci da calciatore, e gonfi."
    ],
    "male": [
     "Il campanello del risciò di {A} fa «dlin» a ogni pedalata: accorre tutta la villa. A casa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie pretendono un giro sul risciò: {A} le scarica in fondo al parco e torna indietro.",
     "{A} passa fischiettando col risciò: le guardie chiedono un preventivo e restano a discutere."
    ],
    "perde": [
     "Il risciò di {A} perde una ruota nella fontana e resta lì a mollo, col campanello che gorgoglia."
    ],
    "ferito": [
     "In salita con due guardie salite per sbaglio, {A} pedala così forte da ritrovarsi la schiena a uncino."
    ],
    "male": [
     "Le guardie salgono sul risciò e dicono «all'ingresso, per favore»: e scendono con {A}."
    ]
   },
   "finale": [
    "{A} pedala fuori col risciò, la valigetta sul sedile dei clienti: Perfidi nemmeno chiede il prezzo.",
    "Il Commendatore chiede un giro, {A} lo lascia a metà e pedala col segreto fuori dalla villa."
   ]
  },
  "Il Trattorino Tagliaerba": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} fa il pelo al prato col trattorino: i mastini, temendo per la coda, si ritirano.",
     "{A} gira attorno ai cani col trattorino e lascia un anello di erba: ci si sdraiano dentro."
    ],
    "perde": [
     "Un mastino si siede sul cofano caldo e non si muove: {A} lascia il trattorino al nuovo re."
    ],
    "ferito": [
     "Il trattorino vibra tanto, mentre scappa dai cani, che {A} ora ha le gambe di gelatina."
    ],
    "male": [
     "{A} fa strisce perfette fino in salotto: Perfidi le segue incantato, poi alza gli occhi e indica la porta."
    ]
   },
   "giardino": {
    "ok": [
     "{A} taglia strisce perfette e Perfidi, commosso, ordina alle guardie di non disturbare.",
     "{A} avanza a passo lento sul trattorino: le guardie camminano a fianco e discutono d'erba."
    ],
    "perde": [
     "Il trattorino di {A} va a fondo nello stagno e tra le bolle si vede ancora il volante."
    ],
    "ferito": [
     "Un sasso sparato dalle lame fa sobbalzare {A}, che si morde la lingua."
    ],
    "male": [
     "Il trattorino di {A} lascia una striscia a freccia: le guardie la seguono fino in fondo. Buonanotte."
    ]
   },
   "finale": [
    "{A} fa una bella striscia dritta fino all'uscita: Perfidi la ammira e non guarda la valigetta.",
    "Piano piano il trattorino porta {A} e il segreto fuori, lasciando un prato impeccabile."
   ]
  },
  "La Bici della Nonna": {
   "tag": "",
   "cani": {
    "ok": [
     "Dal cestino della nonna {A} tira fuori un panettone: i mastini mollano tutto e festeggiano il Natale.",
     "{A} sgancia dal portapacchi la copertina della nonna: i mastini ci si arrotolano e fanno la nanna."
    ],
    "perde": [
     "Per il cestino di {A} scoppia la rissa tra cani: catena strappata, la bici della nonna è fuori uso."
    ],
    "ferito": [
     "La catena della bici della nonna mangia i pantaloni: {A} scappa dai cani con un polpaccio al fresco."
    ],
    "male": [
     "La bici di {A} cigola a ogni pedalata e i mastini la seguono in corteo fino al padrone di casa. Fuori."
    ]
   },
   "giardino": {
    "ok": [
     "{A} passa adagio col cestino pieno di rose: le guardie pensano alla nonna e le cedono il passo.",
     "{A} urta la siepe col portapacchi della nonna: sugli inseguitori piove una nuvola di aghi."
    ],
    "perde": [
     "{A} sbatte la bici della nonna contro la fontana: ruota a fisarmonica, la nonna non sarà felice."
    ],
    "ferito": [
     "Il sellino a molle della bici della nonna fa rimbalzare {A} tra le aiuole: mal di schiena."
    ],
    "male": [
     "Il faro della bici della nonna si accende da solo in faccia a Perfidi: per {A} la serata è finita."
    ]
   },
   "finale": [
    "Valigetta nel cestino, coperta da un foulard: {A} pedala fuori tra le guardie che salutano.",
    "La nonna dice sempre «piano»: {A} se ne va piano col segreto e nessuno sospetta."
   ]
  },
  "L'Automobilina a Pedali": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} suona la trombetta dell'automobilina: i mastini si spaventano più che per un tuono.",
     "{A} non muove un dito: i cani scambiano l'automobilina per un giocattolo e la spingono via."
    ],
    "perde": [
     "Un mastino acchiappa l'automobilina di {A} tra i denti e se la porta in cuccia, felice."
    ],
    "ferito": [
     "Pedalare piccolo coi cani dietro: le ginocchia di {A} picchiano il mento a ogni giro."
    ],
    "male": [
     "La trombetta di {A} fa «pe-pè» tra i cani: le guardie accorrono e ridono fino all'uscita."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie pensano che l'automobilina di {A} sia di un nipote di Perfidi e fanno largo.",
     "{A} passa sotto il tavolino del giardino con l'automobilina: le guardie cercano in alto."
    ],
    "perde": [
     "Sulla discesa l'automobilina di {A} si disfa in pezzetti di plastica colorata."
    ],
    "ferito": [
     "{A} si incastra nell'automobilina e scappa con la scocca ancora alla vita."
    ],
    "male": [
     "La trombetta si incastra e strombazza da sola: le guardie trovano {A} e chiamano la mamma."
    ]
   },
   "finale": [
    "{A} pedala fino al cancelletto dei bambini con la valigetta nel baule: nessuno guarda così in basso.",
    "Pe-pè! L'automobilina di {A} esce col segreto e Perfidi agita il fazzoletto, commosso."
   ]
  },
  "Il Pedalò": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} pedala sul cigno di plastica in mezzo al laghetto: i mastini lo guardano dalla riva e sospirano.",
     "Il cigno vero, innamorato del pedalò, caccia i mastini a colpi d'ala: {A} ha un cavaliere."
    ],
    "perde": [
     "Un mastino si accomoda sul pedalò, contento come a una gita: {A} gli cede il posto."
    ],
    "ferito": [
     "{A} pedala come un frullatore per scampare ai cani: crampi alle cosce, tutte e due."
    ],
    "male": [
     "Il pedalò di {A} gira in tondo davanti ai cani: il bagnino lo tira a riva, tra le guardie."
    ]
   },
   "giardino": {
    "ok": [
     "{A} pedala in mezzo al laghetto con calma: le guardie, sulla riva, non hanno voglia di bagnarsi.",
     "Le guardie vedono {A} sul cigno di plastica, pensano a una serenata e guardano altrove."
    ],
    "perde": [
     "{A} sbatte contro il molo e il collo del cigno si stacca: il pedalò fa acqua e affonda."
    ],
    "ferito": [
     "{A} pedala all'indietro per sbaglio tutta la fuga: ora cammina solo come un gambero."
    ],
    "male": [
     "Il cigno vero strilla d'amore per il pedalò: le guardie corrono a vedere, e trovano {A}."
    ]
   },
   "finale": [
    "{A} pedala sul cigno fino al canale che esce dal parco, col segreto in grembo.",
    "Il cigno vero apre la strada col collo alto: il pedalò di {A} se ne va con la valigetta."
   ]
  },
  "La Macchinina degli Autoscontri": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} infila il gettone e la macchinina rimbalza: i mastini sbattono uno contro l'altro e si fermano.",
     "Il paraurti di gomma gira tutto attorno a {A}: i cani provano a morderlo, rimbalzano e si arrendono."
    ],
    "perde": [
     "Il gettone finisce proprio coi cani addosso: la macchinina si ferma e {A} la abbandona lì."
    ],
    "ferito": [
     "La macchinina rimbalza su un mastino e su un vaso: {A} ha la testa che dondola ancora."
    ],
    "male": [
     "Scappando dai cani, il palo della macchinina di {A} sprizza scintille sulla torta: sfratto immediato."
    ]
   },
   "giardino": {
    "ok": [
     "{A} rimbalza di statua in statua con la macchinina, come un flipper: le guardie perdono il conto.",
     "{A} urta la guardia col paraurti di gomma: lei finisce a sedere in un cespuglio soffice e ride."
    ],
    "perde": [
     "Sul prato senza corrente la macchinina di {A} si spegne e affonda nella terra."
    ],
    "ferito": [
     "Tra i rimbalzi, {A} scappa ma dà un colpo al polso col volante: ora firma a zigzag."
    ],
    "male": [
     "La macchinina di {A} urta la statua di Perfidi, che cade: lui la raccoglie e chiama il taxi."
    ]
   },
   "finale": [
    "Ultimo gettone: la macchinina rimbalza sulle sbarre, le apre e {A} esce con la valigetta.",
    "{A} dà un colpetto di gomma al Commendatore, che finisce nella siepe, ed esce con la valigetta."
   ]
  },
  "L'Auto a Metano in Riserva": {
   "tag": "",
   "cani": {
    "ok": [
     "La spia lampeggia: {A} si lascia scivolare giù a motore spento e i cani restano in cima.",
     "{A} apre il tappo del serbatoio: esce un «pfff» così triste che i mastini restano a consolarlo."
    ],
    "perde": [
     "Il metano di {A} finisce in mezzo ai cani: l'auto si spegne e resta lì fino a nuovo ordine."
    ],
    "ferito": [
     "{A} spinge l'auto a secco coi cani dietro: ora ha le braccia dritte che non si piegano più."
    ],
    "male": [
     "La spia di {A} suona come un allarme: i cani abbaiano, arriva il custode e la serata è finita."
    ]
   },
   "giardino": {
    "ok": [
     "Con l'ultimo alito di metano {A} scende il pendio: le guardie corrono in salita e rinunciano.",
     "Le guardie vedono la spia e si impietosiscono: spingono loro l'auto di {A} fino al vialetto sul retro."
    ],
    "perde": [
     "L'auto di {A} si ferma in mezzo al prato e le guardie la iscrivono tra i monumenti."
    ],
    "ferito": [
     "{A} soffia nel serbatoio per disperazione: resta con le guance a palloncino."
    ],
    "male": [
     "L'auto di {A} si spegne proprio sulla porta di Perfidi, che esce in vestaglia: buonanotte."
    ]
   },
   "finale": [
    "{A} arriva al cancello col serbatoio vuoto e il pendio fa il resto: fuori col segreto.",
    "Con l'ultima goccia di gas {A} esce, poi si ferma cinque metri oltre il confine con la valigetta."
   ]
  },
  "Il Monociclo": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} sale sul monociclo e fa il giocoliere coi biscotti: i mastini stanno seduti a guardare.",
     "In equilibrio sulla ruota, {A} è più in alto del muso dei cani: ci provano e poi si stufano."
    ],
    "perde": [
     "Un mastino dà una zampata al monociclo di {A}: quello rotola via fino in fondo al parco."
    ],
    "ferito": [
     "In fuga dai cani sul monociclo, {A} cade a braccia larghe: le braccia restano così."
    ],
    "male": [
     "Per scappare dai cani {A} pedala dritto nel salotto su una ruota sola: tutti guardano. Fuori."
    ]
   },
   "giardino": {
    "ok": [
     "{A} fila sul monociclo lanciando tre mele: le guardie si fermano a fare il tifo da circo.",
     "{A} pedala sul bordo stretto della fontana: le guardie che provano a seguire fanno il bagno."
    ],
    "perde": [
     "Sulla ghiaia il monociclo di {A} si piega come una forchetta: non si raddrizza più."
    ],
    "ferito": [
     "Un'ora in equilibrio per seminare le guardie: {A} ora cammina dondolando come un pendolo."
    ],
    "male": [
     "Il monociclo di {A} punta la terrazza e atterra tra i piatti di Perfidi. Lui porge il cappotto."
    ]
   },
   "finale": [
    "Valigetta in equilibrio sulla testa, {A} esce sul monociclo tra gli «oh» delle guardie.",
    "Le guardie guardano incantate il numero da circo: {A} esce col segreto e fa un inchino."
   ]
  },
  "I Pattini a Rotelle": {
   "tag": "",
   "cani": {
    "ok": [
     "Coi pattini sul viale liscio, {A} fa un arabesque tra i mastini, che restano a bocca aperta.",
     "I cani scivolano sulle mattonelle dietro a {A}, che prende la curva e li lascia contro i cespugli."
    ],
    "perde": [
     "I mastini si litigano un pattino di {A} e lo portano via: con uno solo non si va."
    ],
    "ferito": [
     "{A} scappa dai cani coi pattini sulla ghiaia: un bel ginocchio sbucciato."
    ],
    "male": [
     "I pattini di {A} partono da soli in discesa fino ai cani e poi fino al salone. Uscita a rotelle."
    ]
   },
   "giardino": {
    "ok": [
     "Sulla ghiaia, {A} si aggrappa a una statua, la fa girare e le guardie seguono la statua.",
     "Coi pattini sul bordo del laghetto, {A} fila liscio mentre le guardie scivolano nell'acqua."
    ],
    "perde": [
     "Un pattino si sfila e affonda nel laghetto: {A} butta anche l'altro e continua a piedi."
    ],
    "ferito": [
     "{A} abbraccia una statua per non cadere in fuga: il naso di pietra lascia un segno."
    ],
    "male": [
     "I pattini di {A} non sanno frenare: dritto dentro la riunione segreta delle guardie."
    ]
   },
   "finale": [
    "{A} fila coi pattini lungo il viale e attraversa il portone con la valigetta sotto il braccio.",
    "Un'ultima piroetta davanti a Perfidi, che applaude: {A} se ne va rotolando col segreto."
   ]
  },
  "Il Vecchio Furgone che Parte a Spinta": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} spinge il furgone in discesa, salta dentro e parte col botto: i mastini scappano.",
     "La marmitta del furgone di {A} fa «bum»: i cani tornano in cuccia tutti insieme."
    ],
    "perde": [
     "Il furgone non parte e i mastini si mettono a dormire nel cassone: {A} rinuncia."
    ],
    "ferito": [
     "A spingere coi cani dietro {A} si guadagna un colpo della strega."
    ],
    "male": [
     "Il botto della marmitta di {A} si sente fino in cantina: accorre tutta la villa. Addio."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie, gentilissime, spingono il furgone fino a farlo partire: {A} saluta e va.",
     "Il furgone di {A} parte di scatto, sputa fumo nero e le guardie restano a tossire sul viale."
    ],
    "perde": [
     "Spinta dopo spinta, il furgone di {A} rotola nella fontana e non riparte."
    ],
    "ferito": [
     "La portiera del furgone si apre in corsa e {A} ci sbatte contro: occhio gonfio."
    ],
    "male": [
     "Il furgone di {A} si spegne sotto la terrazza: Perfidi in persona lo spinge fuori dal parco."
    ]
   },
   "finale": [
    "Le guardie spingono con entusiasmo, il furgone parte: {A} esce col segreto e loro applaudono.",
    "{A} dà la spinta finale in discesa e salta a bordo con la valigetta: Perfidi resta nel fumo."
   ]
  },
  "La Panda Senza una Portiera": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini salgono nella Panda di {A} dal lato aperto e scendono dall'altro, contenti del giro.",
     "La Panda offre un passaggio comodissimo: i cani scodinzolano, {A} li porta alla cuccia."
    ],
    "perde": [
     "I mastini entrano dal buco e si prendono la Panda: {A} non ha nemmeno una portiera per chiuderli."
    ],
    "ferito": [
     "Dal lato aperto un mastino lecca la guancia di {A} per tutta la fuga: ora è a spugna."
    ],
    "male": [
     "Senza portiera, {A} è in vetrina: i cani indicano, le guardie ringraziano. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "{A} scappa dal lato aperto mentre le guardie aprono l'altro, fa il giro e riparte.",
     "La Panda di {A} fa corrente da matti: i tovaglioli volano in faccia alle guardie."
    ],
    "perde": [
     "La Panda di {A} perde l'altra portiera, poi il tetto, poi il resto: avanza un sedile."
    ],
    "ferito": [
     "Una siepe entra dal buco senza portiera e graffia il fianco di {A} da cima a fondo."
    ],
    "male": [
     "Le guardie salgono comode dal lato aperto e si siedono accanto a {A}: «Andiamo al portone»."
    ]
   },
   "finale": [
    "{A} esce col segreto sulla Panda senza portiera: Perfidi, inorridito, non osa nemmeno fermarla.",
    "La Panda sventrata passa dal cancello con un saluto: {A} porta il segreto."
   ]
  },
  "Il Segway": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} si inclina in avanti sul Segway e sfreccia: i mastini corrono con le orecchie al vento e rinunciano.",
     "Sul Segway {A} fa piroette: i cani provano a imitare, si ingarbugliano e restano seduti."
    ],
    "perde": [
     "Un mastino monta sul Segway di {A}, si sporge in avanti e parte. L'hanno visto passare in paese."
    ],
    "ferito": [
     "{A} si inclina troppo per scappare dai cani: il manubrio resta stampato sul mento."
    ],
    "male": [
     "La voce guida del Segway di {A} si mette a urlare coi cani dietro: accorre la villa. A casa."
    ]
   },
   "giardino": {
    "ok": [
     "{A} parte per un giro turistico e spiega le statue alle guardie: loro prendono appunti e restano lì.",
     "Il Segway di {A} fa una curva stretta attorno alla fontana: le guardie, in corsa, ci finiscono dentro."
    ],
    "perde": [
     "Il Segway di {A} urta un nano di pietra e vola nel laghetto: non riemerge."
    ],
    "ferito": [
     "Due ore inclinati in avanti a scappare: {A} adesso cammina come un punto interrogativo."
    ],
    "male": [
     "{A} si ferma dritto a guardare una statua, il Segway tira indietro e finisce in braccio alle guardie."
    ]
   },
   "finale": [
    "{A} si inclina in avanti, valigetta sotto il braccio, ed esce sul Segway con aria da vacanza.",
    "«E questa è l'uscita», dice {A} alle guardie, col tono da guida: e se ne va sul Segway col segreto."
   ]
  },
  "Il Kart a Noleggio": {
   "tag": "r",
   "cani": {
    "ok": [
     "{A} fa sei giri attorno ai mastini col kart: alla fine sono loro a gridare basta.",
     "Il kart di {A} scoppietta, i cani credono ai fuochi d'artificio e si infilano sotto il tavolo."
    ],
    "perde": [
     "Il tempo del noleggio scade: il kart di {A} si spegne e il padrone lo richiama a distanza."
    ],
    "ferito": [
     "{A} sterza coi cani dietro e si ritrova il volante stampato sullo stomaco."
    ],
    "male": [
     "Il kart di {A} fa sei giri attorno alla festa: al sesto le guardie lo fermano. Si va a casa."
    ]
   },
   "giardino": {
    "ok": [
     "{A} usa il giardino come pista e le guardie fanno da birilli: nessuna tocca.",
     "{A} passa rasoterra col kart sotto la catena del viale: le guardie ci inciampano dentro."
    ],
    "perde": [
     "Allo scadere del noleggio il kart di {A} inchioda nel laghetto: che peccato i soldi."
    ],
    "ferito": [
     "Il kart basso raschia su un dosso e {A} ha il coccige che canta."
    ],
    "male": [
     "Il kart di {A} urla «Giri terminati!» davanti alle guardie: bandiera a scacchi e sacchettino d'addio."
    ]
   },
   "finale": [
    "{A} taglia il traguardo sull'uscita con la valigetta: il contagiri segna il record.",
    "L'ultimo giro è oltre il cancello: il kart di {A} porta il segreto e Perfidi fa bandiera a scacchi."
   ]
  },
  "L'Auto con l'Antifurto che Suona Sempre": {
   "tag": "r",
   "cani": {
    "ok": [
     "L'allarme di {A} è così forte che i mastini scappano con le zampe sulle orecchie.",
     "{A} dà un calcio alla ruota, l'allarme parte e i cani ci cantano dietro, distratti."
    ],
    "perde": [
     "I mastini strappano il filo dell'allarme e l'auto non si accende più: {A} scende."
    ],
    "ferito": [
     "{A} scappa dai cani dentro l'auto e l'allarme fa ronzare le orecchie per ore."
    ],
    "male": [
     "Il «uìì uìì» di {A} sveglia la villa: tutti in vestaglia, e i cani indicano il colpevole."
    ]
   },
   "giardino": {
    "ok": [
     "L'antifurto urla dal parcheggio: le guardie corrono là, mentre {A} scappa a piedi dall'altra parte.",
     "{A} manda avanti l'auto che suona: le guardie inseguono il rumore fin dentro il laghetto."
    ],
    "perde": [
     "L'auto di {A} strombazza finché la batteria si scarica: resta un monumento al silenzio."
    ],
    "ferito": [
     "Due chilometri di allarme: {A} ora dice «eh?» a qualsiasi cosa."
    ],
    "male": [
     "{A} prova a spegnere l'allarme, che parte più forte: le guardie arrivano coi tappi. Tutti a casa."
    ]
   },
   "finale": [
    "L'allarme fa scappare le guardie tappandosi le orecchie: {A} esce col segreto e la sirena.",
    "Perfidi, sfinito dal rumore, apre il portone da solo: {A} se ne va con la valigetta."
   ]
  },
  "La Macchina con la Capotte Bucata": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} apre l'ombrello nella macchina col buco e i mastini, che odiano gli ombrelli, scappano.",
     "Dal buco della capote piove a secchiate e {A} spruzza i cani, che fanno retromarcia."
    ],
    "perde": [
     "I mastini infilano il muso nel buco, strappano la capote di {A} e portano via i sedili."
    ],
    "ferito": [
     "La pioggia entra dal buco mentre {A} scappa dai cani: ora ha la voce da anatra."
    ],
    "male": [
     "Un cane infila il muso nel buco della capote e abbaia: le guardie arrivano dritte fino a {A}."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie cercano sotto la pioggia, {A} passa con l'ombrello aperto dal tettuccio e saluta elegante.",
     "L'acqua raccolta nella capote si rovescia sulle guardie in un colpo solo: {A} fila via."
    ],
    "perde": [
     "La capote si riempie come una vasca: la macchina di {A} affonda nel laghetto."
    ],
    "ferito": [
     "Una goccia a ritmo sul naso per tutta la fuga: {A} starnutisce in serie."
    ],
    "male": [
     "L'ombrello di {A} spunta dal buco come un faro: le guardie puntano dritto e tanti saluti."
    ]
   },
   "finale": [
    "{A} apre l'ombrello nel buco, mette la valigetta al secco ed esce sotto il diluvio: nessuno insegue.",
    "Perfidi resta col tè in mano: la macchina fradicia di {A} esce col segreto."
   ]
  },
  "Il Carretto dei Gelati a Pedali": {
   "tag": "",
   "cani": {
    "ok": [
     "{A} serve tre coni fragola: i mastini si mettono in fila educati e leccano con gli occhi chiusi.",
     "{A} lancia palline di gelato come coriandoli e i mastini frenano di colpo per assaggiare."
    ],
    "perde": [
     "Nel frigo del carretto di {A} si infilano tre cani accaldati: fresco loro, carretto loro."
    ],
    "ferito": [
     "{A} pedala forte dai cani col carretto carico: ora ha le cosce dure come cono croccante."
    ],
    "male": [
     "La campanella del carretto di {A} chiama i cani, la fila e le guardie: niente licenza, fuori."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie fanno la fila per un gelato e dimenticano chi inseguivano: {A} pedala via salutando.",
     "{A} apre il carretto e la nuvola di ghiaccio secco copre le aiuole: le guardie brancolano."
    ],
    "perde": [
     "Il carretto di {A} rotola in discesa fino alla fontana: granita per le papere e ruote perse."
    ],
    "ferito": [
     "Il coperchio del frigo si richiude sulle dita di {A} in piena fuga: dita a ghiacciolo."
    ],
    "male": [
     "Il carretto lascia una scia di gelato sciolto dritta ai piedi di {A}: le guardie seguono il gusto."
    ]
   },
   "finale": [
    "La valigetta sotto il gelato fragola: {A} pedala fuori e la guardia chiede solo un cono.",
    "{A} mette un cono in mano a Perfidi, che ora non può fermare nessuno, e pedala via col segreto."
   ]
  },
  "La Bici con le Rotelle": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini ringhiano: {A} suona il campanellino della bici con le rotelle e loro scodinzolano inteneriti.",
     "{A} mette i biscotti nel cestino della bici: i mastini la spingono su per la salita, felici."
    ],
    "perde": [
     "Un mastino stacca una rotella: la bici di {A} cade in un cespuglio e ci resta."
    ],
    "ferito": [
     "{A} pedala come una furia contro i cani sulla bici con le rotelle: ora ha le gambe a ciambella."
    ],
    "male": [
     "I nastri sul manubrio sventolano, le guardie ridono e poi riconoscono {A}. Fine della festa."
    ]
   },
   "giardino": {
    "ok": [
     "Le guardie inseguono {A} sulla bici con le rotelle, poi si commuovono e fanno il tifo dai lati. ¦ Forza!",
     "{A} non cade mai grazie alle rotelle: attraversa il ponte di corda e le guardie finiscono nel laghetto."
    ],
    "perde": [
     "Le rotelle si incastrano nel tombino: la bici resta piantata e {A} si allontana a piedi tra le siepi."
    ],
    "ferito": [
     "{A} scappa a rotta di collo sulla bici e i nastri rosa fanno il solletico: starnuti a raffica."
    ],
    "male": [
     "La bici con le rotelle va così piano che la guardia la raggiunge camminando e riporta {A} a casa."
    ]
   },
   "finale": [
    "Valigetta nel cestino, {A} pedala verso casa: le guardie applaudono la prima uscita senza aiuto.",
    "Perfidi vede i nastri rosa sul manubrio e sorride: saluta con la mano mentre {A} porta via il segreto."
   ]
  },
  "L'Auto di Cartapesta": {
   "tag": "",
   "cani": {
    "ok": [
     "Cani in arrivo: {A} si mette addosso l'auto di cartapesta come un guscio. Sembra una tartaruga.",
     "{A} lascia l'auto di cartapesta come sagoma: i tre abbaiano a quella e nessuno guarda la siepe."
    ],
    "perde": [
     "I mastini si litigano l'auto di {A}: strappo, strappo, e restano solo giornali bagnati."
    ],
    "ferito": [
     "{A} si nasconde dai cani sotto la carta: l'odore di colla fresca scatena starnuti a ripetizione."
    ],
    "male": [
     "I cani fiutano la colla di farina e sfondano l'auto di carta: ed ecco {A} col volante in mano. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Da lontano sembra vera: le guardie rincorrono l'auto di cartapesta vuota e {A} va dall'altra parte.",
     "{A} solleva l'auto di cartapesta in braccio, passa sul ponticello e le guardie cercano ancora le ruote."
    ],
    "perde": [
     "Comincia a piovere: l'auto di cartapesta di {A} si affloscia in un mucchio di poltiglia."
    ],
    "ferito": [
     "Un irrigatore centra l'auto di carta: {A} ne esce a mollo e con un raffreddore fulminante."
    ],
    "male": [
     "Una guardia si appoggia al cofano di cartapesta e sprofonda dentro: trova {A} col volante in mano. Fine."
    ]
   },
   "finale": [
    "Valigetta nel bagagliaio di carta, {A} porta l'auto a braccia oltre il muro: Perfidi resta di sasso.",
    "L'auto di carta rotola verso il portone e le guardie la circondano: {A} esce di lato col segreto."
   ]
  },
  "Il Motorino che Fa i Trenta": {
   "tag": "r",
   "cani": {
    "ok": [
     "I mastini sentono il rombo mostruoso del motorino di {A} e si nascondono, ignari che fa i trenta.",
     "{A} fa un giretto lentissimo: i mastini trottano accanto, sembra la passeggiata serale."
    ],
    "perde": [
     "I mastini mordono la marmitta: il motorino di {A} tossisce, fa l'ultimo botto e non riparte."
    ],
    "ferito": [
     "{A} scappa dai cani col casco enorme: non vede il ramo e ora ha un bernoccolo sotto il casco."
    ],
    "male": [
     "Il motorino urla come un aereo ma va a trenta: le guardie lo raggiungono a piedi e fermano {A}. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Il rumore è da moto da corsa: le guardie si tuffano nelle siepi per non farsi investire. {A} va a trenta.",
     "{A} accende il motorino e le guardie corrono verso il rombo, dall'altra parte: l'eco le inganna."
    ],
    "perde": [
     "In salita il motorino di {A} si arrende, scivola indietro e finisce nel laghetto con le bollicine."
    ],
    "ferito": [
     "A trenta l'ora, in piena fuga, {A} incontra un'ape: ora ha il labbro a canotto."
    ],
    "male": [
     "Il casco troppo grande scende sugli occhi e {A} gira in tondo col motorino fino ai piedi delle guardie. Fine."
    ]
   },
   "finale": [
    "Valigetta sul sellino, {A} se ne va a trenta all'ora: il rumore è tale che nessuno osa avvicinarsi.",
    "Il motorino di {A} ruggisce verso il paese col segreto: Perfidi manda le guardie a cercare un jet."
   ]
  },
  "La Monoposto della Sagra": {
   "tag": "",
   "cani": {
    "ok": [
     "I mastini arrivano: {A} si siede nella cassa di legno, spinge coi piedi e la discesa la porta via lontano.",
     "{A} gira il volante finto e fa «brum brum»: i mastini si siedono a guardare il gran premio."
    ],
    "perde": [
     "I mastini rosicchiano la cassa di {A}: resta solo il volante finto, che da solo non va."
    ],
    "ferito": [
     "{A} scappa dai cani nella cassa di legno e una scheggia punge il sedere: ora guida in piedi."
    ],
    "male": [
     "La discesa finisce davanti alla cuccia: la monoposto si sfascia e i mastini portano {A} alle guardie. Fine."
    ]
   },
   "giardino": {
    "ok": [
     "Guardie dietro: {A} tira la corda dello sterzo e la monoposto di legno sfreccia tra le statue, in discesa.",
     "{A} si accuccia tra le cassette di mele con la monoposto: le guardie comprano due mele e se ne vanno."
    ],
    "perde": [
     "La monoposto di {A} salta un gradino e si apre in quattro assi: ottima legna per il camino."
    ],
    "ferito": [
     "Senza freni, la monoposto porta {A} nelle ortiche: ora si gratta dappertutto."
    ],
    "male": [
     "La discesa finisce e in salita la cassa non va: {A} spinge e le guardie aiutano, fino al portone. ¦ Gentili."
    ]
   },
   "finale": [
    "Valigetta tra le gambe, {A} si lancia in discesa con la monoposto di legno e taglia il traguardo in paese.",
    "Senza motore, la cassa non fa rumore: {A} scivola sotto il naso di Perfidi col segreto fino in paese."
   ]
  },
  "L'Orologio col Laser": {
   "tag": "",
   "laser": {
    "ok": [
     "Raggi laser ovunque: {A} punta l'orologio sulla centralina, il raggio la buca e il corridoio si spegne.",
     "L'orologio di {A} disegna un punto rosso sul muro: il gatto lo insegue tra i raggi e li manda in tilt. ¦ Grazie, micio."
    ],
    "perde": [
     "{A} punta il raggio dell'orologio contro i laser: il colpo torna indietro e l'orologio si scioglie."
    ],
    "ferito": [
     "Il laser dell'orologio di {A} parte per sbaglio nel corridoio e affetta il papillon. Guardie ignare."
    ],
    "male": [
     "Tra i laser suona la sveglia dell'orologio di {A}: le guardie escono in pigiama e indicano la porta."
    ]
   },
   "caveau": {
    "ok": [
     "Il lucchetto del caveau è enorme: il laser dell'orologio di {A} lo taglia in due e la porta si apre.",
     "Col laser dell'orologio {A} disegna un tondo intorno alla serratura: cade tutta intera e la porta si apre."
    ],
    "perde": [
     "{A} tiene il laser sul caveau così a lungo che l'orologio si fonde e resta incollato alla porta."
    ],
    "ferito": [
     "Il laser dell'orologio di {A} rimbalza sul caveau e brucia una manica: resta un braccio al fresco."
    ],
    "male": [
     "L'orologio di {A} fa fumare il caveau: le guardie arrivano con l'estintore e spengono pure la missione."
    ]
   }
  },
  "Gli Occhiali a Raggi X": {
   "tag": "",
   "laser": {
    "ok": [
     "Con gli occhiali {A} vede i fili dei laser dentro il muro e stacca quello rosso: corridoio spento.",
     "Laser dappertutto: gli occhiali di {A} mostrano che metà sono finti, lampadine per fare scena."
    ],
    "perde": [
     "Gli occhiali a raggi X di {A} incrociano un laser e le lenti si fondono in due gocce."
    ],
    "ferito": [
     "Con gli occhiali {A} fissa i calzini delle guardie invece dei laser e sbatte contro lo stipite."
    ],
    "male": [
     "{A} coi suoi occhiali vede oltre i laser una torta a sorpresa e urla «auguri!»: cappotto in mano e fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Attraverso la porta del caveau gli occhiali di {A} vedono le rotelle: ogni scatto, un numero giusto.",
     "La guardia tiene il codice del caveau scritto sulla canottiera: gli occhiali di {A} lo leggono in un attimo."
    ],
    "perde": [
     "{A} guarda il caveau così a lungo che gli occhiali a raggi X si appannano e non tornano più chiari."
    ],
    "ferito": [
     "Coi raggi X {A} vede lo scheletro della guardia del caveau: dallo spavento ha ancora il singhiozzo."
    ],
    "male": [
     "Davanti al caveau {A} scopre con gli occhiali i mutandoni a cuori della guardia e scoppia a ridere. Fuori."
    ]
   }
  },
  "La Penna che Apre Tutto": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} fa clic con la penna sul quadro dei laser: lo sportello scatta e il tasto è a portata di dito.",
     "La penna di {A} apre il pannello accanto ai laser: dentro c'è un bel tasto «spento»."
    ],
    "perde": [
     "Passando tra i laser, {A} presta la penna a una guardia per un autografo: non la rivede più."
    ],
    "ferito": [
     "Clic, clic: {A} tiene la penna tra i denti sotto i laser e si ritrova le labbra blu."
    ],
    "male": [
     "La penna di {A} apre pure la gabbia dei pappagalli tra i laser: urlano «intruso!» e la festa finisce."
    ]
   },
   "caveau": {
    "ok": [
     "Un clic della penna nella serratura del caveau e {A} trova la porta spalancata.",
     "{A} punta la penna sulla porta del caveau e fa clic due volte: tutti i chiavistelli saltano in fila."
    ],
    "perde": [
     "La porta del caveau si chiude sulla penna di {A}: in mano resta solo il cappuccio."
    ],
    "ferito": [
     "La penna di {A} scatta nel taschino davanti al caveau: inchiostro sul petto, come un sigillo."
    ],
    "male": [
     "La penna di {A} apre il cesto dei panni di Perfidi invece del caveau: lui arrossisce e chiama un taxi."
    ]
   }
  },
  "Il Mantello Invisibile": {
   "tag": "",
   "laser": {
    "ok": [
     "Raggi a mezz'altezza: {A}, sotto il mantello, striscia come una macchia di niente e passa sotto tutti.",
     "I laser suonano, ma la guardia non vede nessuno sotto il mantello di {A}: spegne l'allarme «difettoso»."
    ],
    "perde": [
     "Il mantello di {A} tocca un laser e prende una bruciatura grossa così: ora si vede benissimo, e non serve più."
    ],
    "ferito": [
     "Sotto il mantello {A} non vede i propri piedi e inciampa tra i laser: un ginocchio che fa cric."
    ],
    "male": [
     "Dal mantello di {A} spuntano i piedi tra i laser: la guardia vede due scarpe a spasso e fischia. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "La guardia apre il caveau per contare le valigette: {A}, sotto il mantello, entra dietro di lei.",
     "Il caveau si apre con la faccia di Perfidi: col mantello {A} sparisce, e la porta inquadra il ritratto dietro."
    ],
    "perde": [
     "La porta del caveau si richiude sul mantello di {A}: la stoffa resta dall'altra parte e non torna più."
    ],
    "ferito": [
     "Sotto il mantello {A} cerca la maniglia del caveau e ci sbatte il naso: ora è rosso come un peperone."
    ],
    "male": [
     "Davanti al caveau {A} starnutisce e il mantello cade: le guardie dicono «salute» e poi «prego, di là»."
    ]
   }
  },
  "I Guanti da Geco": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} passa sul soffitto coi guanti da geco: sotto, i laser non si accorgono di niente.",
     "I guanti attaccano {A} a un quadro di Perfidi: scorre di cornice in cornice sopra i raggi."
    ],
    "perde": [
     "Un guanto di {A} si incolla alla trave sopra i laser: per scendere tocca sfilarli tutti e due."
    ],
    "ferito": [
     "{A} passa sul soffitto coi guanti da geco, ma uno non si stacca più: ora saluta col braccio in su."
    ],
    "male": [
     "I guanti da geco appiccicano {A} alla guardia dei laser: camminano insieme fino al portone."
    ]
   },
   "caveau": {
    "ok": [
     "Sopra il caveau c'è una grata: coi guanti da geco {A} ci si arrampica e scende dentro dall'alto.",
     "{A} attacca il palmo alla porta del caveau e tira: il vecchio sportello, stanco, viene via."
    ],
    "perde": [
     "I guanti di {A} si incollano alla porta del caveau: tocca sfilarli e lasciarli lì. Erano nuovi."
    ],
    "ferito": [
     "{A} si gratta il naso davanti al caveau coi guanti da geco: ora la mano è attaccata alla faccia."
    ],
    "male": [
     "La guardia del caveau stringe la mano a {A} e non si stacca più: escono dal portone a braccetto."
    ]
   }
  },
  "Lo Smartphone che Entra in Ogni Sistema": {
   "tag": "",
   "laser": {
    "ok": [
     "Lo smartphone di {A} entra nel sistema dei laser e li spegne con un dito, come una sveglia.",
     "{A} apre l'app «laser» sul telefono: c'è il tasto «silenzio», e i raggi tacciono."
    ],
    "perde": [
     "Un laser taglia lo smartphone di {A} come una fetta di formaggio: metà qui, metà là."
    ],
    "ferito": [
     "{A} cammina tra i laser guardando il telefono e sbatte contro la statua di Perfidi: bernoccolo."
    ],
    "male": [
     "Tra i laser vibra il telefono di {A}: messaggio della mamma a tutto volume. Le guardie accorrono. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Il telefono di {A} entra nel sistema del caveau, fa l'aggiornamento e al riavvio la porta è aperta.",
     "{A} chiama il caveau dal telefono: la serratura risponde e si apre senza fare domande."
    ],
    "perde": [
     "Il caveau manda un virus al telefono di {A}: sullo schermo resta per sempre Perfidi che ride."
    ],
    "ferito": [
     "{A} tocca lo schermo così veloce davanti al caveau che il pollice non si piega più."
    ],
    "male": [
     "Sul caveau compare la notifica della mamma di {A}: «Sei a cena?». Lo legge anche Perfidi. Cancello."
    ]
   }
  },
  "Il Drone Tascabile": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} fa volare il drone sopra i laser: atterra di pancia sul tasto dall'altra parte e si spegne tutto.",
     "Il drone di {A} porta un biscotto oltre i laser: il mastino si siede a mangiarlo proprio sul tasto. Spenti."
    ],
    "perde": [
     "Il gatto del Commendatore acchiappa il drone di {A} al volo, sopra i laser, e se lo porta nella cesta."
    ],
    "ferito": [
     "Un drone torna indietro dai laser e si impiglia nei capelli di {A}: ora ha la messa in piega a elica."
    ],
    "male": [
     "Il drone di {A} tocca un laser e scappa: le guardie seguono il ronzio dritto fino al nascondiglio."
    ]
   },
   "caveau": {
    "ok": [
     "Il drone di {A} entra dalla presa d'aria del caveau e preme da dentro il tasto «apri porta».",
     "{A} manda il drone a spiare sopra la spalla della guardia: legge il codice del caveau al primo colpo."
    ],
    "perde": [
     "Il drone di {A} entra nella presa d'aria del caveau e sparisce. Si sente solo un «bzz» lontanissimo."
    ],
    "ferito": [
     "Il drone di {A} preme il tasto del caveau e poi torna dritto sul naso di chi lo pilota: un bernoccolo."
    ],
    "male": [
     "DRIN! Il drone di {A} si posa sul campanello del caveau: arrivano le guardie e si torna tutti a casa."
    ]
   }
  },
  "La Maschera col Volto del Cattivo": {
   "tag": "",
   "laser": {
    "ok": [
     "Con la maschera {A} si affaccia al corridoio: le guardie dei laser fanno l'inchino e spengono i raggi.",
     "Il gatto vede la faccia di Perfidi sul viso di {A}, scappa terrorizzato e fa saltare la corrente ai laser."
    ],
    "perde": [
     "Un laser affetta il naso della maschera di {A}: un Commendatore senza naso non convince nessuno."
    ],
    "ferito": [
     "La maschera scivola sugli occhi di {A} fra i laser: urto contro una statua e bernoccolo."
    ],
    "male": [
     "Con la maschera {A} incontra tra i laser il Perfidi vero: uno dei due è di troppo, e non è lui."
    ]
   },
   "caveau": {
    "ok": [
     "La telecamera del caveau vede la faccia di Perfidi sul viso di {A} e dice «Bentornato».",
     "Con la maschera {A} brontola alla guardia: «Ho perso il codice!». Lei glielo detta riga per riga."
    ],
    "perde": [
     "La telecamera del caveau capisce il trucco: un braccio meccanico strappa la maschera a {A} e se la tiene."
    ],
    "ferito": [
     "Dentro la maschera fa un caldo tremendo: davanti al caveau a {A} spunta un'irritazione sul naso."
    ],
    "male": [
     "La maschera di {A} si strappa davanti alla telecamera del caveau: Perfidi vede tutto e chiama un taxi."
    ]
   }
  },
  "Il Rossetto Telecamera": {
   "tag": "",
   "laser": {
    "ok": [
     "Il rossetto di {A} spunta dietro l'angolo e filma il corridoio: i laser si vedono tutti, col ritmo.",
     "{A} usa lo specchietto del rossetto contro il sensore: il raggio gira e va a morire sul soffitto."
    ],
    "perde": [
     "Un laser scioglie il rossetto di {A}: resta una pozza rossa sul pavimento."
    ],
    "ferito": [
     "Filmando tra i laser, {A} si passa il rossetto per sbaglio sulla guancia: faccia da pagliaccio."
    ],
    "male": [
     "{A} saluta il rossetto telecamera tra i laser e tocca un raggio: il video arriva dritto a Perfidi. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Il rossetto filma il custode che digita il codice del caveau: {A} lo rivede al rallentatore e apre.",
     "{A} mette il rossetto telecamera nella fessura del caveau e vede da dentro dove premere."
    ],
    "perde": [
     "{A} posa il rossetto sul tavolo del caveau: un'invitata lo scambia per il suo e se ne va."
    ],
    "ferito": [
     "{A} avvicina troppo il rossetto all'occhio per filmare il caveau: un occhio che lacrima."
    ],
    "male": [
     "Il rossetto di {A} al caveau avvisa a voce alta «sto registrando»: il custode indica l'uscita."
    ]
   }
  },
  "Lo Zaino a Reazione": {
   "tag": "r",
   "laser": {
    "ok": [
     "I laser arrivano a metà muro: lo zaino porta {A} dall'altra parte, volando comodo sopra tutti.",
     "{A} accende lo zaino e vola raso soffitto sopra i laser, salutando il lampadario. ¦ Volo di linea."
    ],
    "perde": [
     "Lo zaino a reazione di {A} sputa e si spegne sopra i laser: atterra fuori dai raggi, ma non riparte più."
    ],
    "ferito": [
     "Lo zaino spinge troppo e {A} batte la testa sul soffitto sopra i laser: ora vede le stelline."
    ],
    "male": [
     "Lo zaino rimbomba sopra i laser come un aereo: tutta la villa si affaccia e Perfidi chiama un taxi per {A}."
    ]
   },
   "caveau": {
    "ok": [
     "La fiamma dello zaino di {A} scalda la serratura del caveau finché salta via come il tappo di una bottiglia.",
     "La serratura del caveau è altissima: {A} decolla con lo zaino, gira la manopola in volo e la porta si apre."
    ],
    "perde": [
     "{A} usa la spinta dello zaino contro la porta del caveau: la porta resta lì, lo zaino invece si piega."
    ],
    "ferito": [
     "Lo zaino scalda troppo mentre {A} lavora al caveau: pantaloni bruciacchiati e odore di braciola."
    ],
    "male": [
     "Lo zaino parte da solo davanti al caveau e porta {A} fuori dalla finestra, dritto in strada."
    ]
   }
  },
  "L'Impronta Digitale Finta": {
   "tag": "",
   "laser": {
    "ok": [
     "Il quadro dei laser vuole il pollice di Perfidi: {A} appoggia l'impronta finta e i raggi si spengono.",
     "La guardia dei laser chiede un'identificazione: l'impronta finta di {A} risulta «padrone di casa»."
    ],
    "perde": [
     "L'impronta finta di {A} cade su un laser e si arriccia come una buccia di salame."
    ],
    "ferito": [
     "{A} tocca il lettore dei laser col pollice finto ma il lettore scotta: dito arrossato."
    ],
    "male": [
     "Il lettore dei laser scopre che il dito di {A} è finto: suona tutto e le guardie indicano l'uscita."
    ]
   },
   "caveau": {
    "ok": [
     "La porta del caveau legge le impronte: {A} posa il pollice finto e la serratura fa le fusa.",
     "{A} preme l'impronta finta sul lettore del caveau, che saluta: «Bentornato, Commendatore»."
    ],
    "perde": [
     "L'impronta finta di {A} cade a due passi dal caveau e il gatto se la porta via come un premio."
    ],
    "ferito": [
     "{A} si incolla l'impronta sul pollice sbagliato e, per staccarla al caveau, tira via pure la pellicina."
    ],
    "male": [
     "Il caveau dice «Impronta non riconosciuta» e suona: Perfidi porge a {A} il cappello. Buona serata."
    ]
   }
  },
  "Il Telecomando Universale": {
   "tag": "",
   "laser": {
    "ok": [
     "Un tasto del telecomando e {A} spegne laser, luci e fontane: nel buio si passa come niente.",
     "{A} mette in pausa i laser col telecomando: i raggi spariscono e si passa con calma."
    ],
    "perde": [
     "Un mastino ruba il telecomando di {A} tra i laser e lo seppellisce in giardino."
    ],
    "ferito": [
     "{A} preme «volume» tra i laser e la radio delle guardie urla: orecchie che fischiano."
    ],
    "male": [
     "{A} preme il tasto sbagliato tra i laser: parte la sigla della festa e tutti corrono a vedere. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Il telecomando di {A} trova il canale del caveau: tasto verde e la porta si apre come un garage.",
     "{A} alza al massimo la musica col telecomando: nel chiasso scassina il caveau in santa pace."
    ],
    "perde": [
     "{A} lancia il telecomando verso il caveau per sfogo: finisce in mille pulsantini."
    ],
    "ferito": [
     "{A} pigia il telecomando sul caveau così forte che salta lo sportellino delle pile: bernoccolo."
    ],
    "male": [
     "Il telecomando di {A} spegne le luci del caveau e accende il megaschermo di Perfidi: «Sorpresa!». Fuori."
    ]
   }
  },
  "La Farfalla Robot": {
   "tag": "",
   "laser": {
    "ok": [
     "Tra un laser e l'altro passa la farfalla di {A}: va a posarsi sul tasto e i raggi si spengono.",
     "La guardia dei laser vede la farfalla di {A} e la segue fino in giardino: nessuno guarda più il corridoio."
    ],
    "perde": [
     "La farfalla di {A} si posa su un laser e si scioglie un'ala. Cade tristissima, senza suonare niente."
    ],
    "ferito": [
     "{A} segue la farfalla tra i laser con lo sguardo e si gira troppo: torcicollo da manuale."
    ],
    "male": [
     "La farfalla di {A} urta un laser: il Commendatore la prende col retino e accompagna fuori chi l'ha portata."
    ]
   },
   "caveau": {
    "ok": [
     "Sul caveau la farfalla di {A} si posa sui quattro tasti più unti: ecco il codice.",
     "Il caveau ha un buco piccino: la farfalla di {A} ci entra, sbatte le ali e la serratura scatta."
    ],
    "perde": [
     "Il gatto del Commendatore vede la farfalla di {A} sulla porta del caveau e la mangia come un confetto."
    ],
    "ferito": [
     "{A} scambia la farfalla sul caveau per una zanzara e si tira uno schiaffo: cinque dita in faccia."
    ],
    "male": [
     "La farfalla di {A} si piazza sul tasto allarme del caveau. Le guardie sorridono: «Fuori, prego»."
    ]
   }
  },
  "La Tuta che Cambia Colore": {
   "tag": "",
   "laser": {
    "ok": [
     "La tuta di {A} diventa rossa come i raggi: i sensori la scambiano per un laser e non suonano.",
     "Con la tuta a fiori {A} si appiattisce sul tappeto del corridoio e rotola sotto i laser."
    ],
    "perde": [
     "Un laser punge la tuta di {A}: da allora resta di un triste giallo canarino e non cambia più."
    ],
    "ferito": [
     "La tuta è così mimetica tra i laser che {A} non trova le proprie mani: inciampo e polso storto."
    ],
    "male": [
     "Tra i laser la tuta di {A} si illumina come un'insegna: le guardie la vedono e indicano l'uscita."
    ]
   },
   "caveau": {
    "ok": [
     "La tuta a fiori sparisce sulla tappezzeria del caveau: la guardia digita il codice davanti a {A}.",
     "La tuta prende il colore del caveau e la telecamera non vede nulla: {A} lavora in pace."
    ],
    "perde": [
     "La tuta di {A} si impiglia nella porta del caveau, si strappa e perde tutti i colori."
    ],
    "ferito": [
     "Davanti al caveau la tuta diventa color metallo: la guardia scambia {A} per la maniglia, e tira."
    ],
    "male": [
     "La tuta di {A} passa a pois davanti alla guardia del caveau: «Che eleganza». E mostra l'uscita."
    ]
   }
  },
  "Il Computer da Polso": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} calcola col computer da polso il ritmo dei laser: passo, pausa, passo, ed è fatta.",
     "Il computer di {A} trova la rete dei laser senza password e li spegne per risparmiare corrente."
    ],
    "perde": [
     "Un laser taglia il cinturino del computer di {A}, che cade nel tombino ticchettando."
    ],
    "ferito": [
     "Il computer vibra così forte tra i laser che a {A} continua a tremare il braccio."
    ],
    "male": [
     "Il computer di {A} annuncia ad alta voce «sei tra i laser». Le guardie ringraziano e scortano fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Il computer di {A} trova la combinazione del caveau mentre sbadiglia: era 0000.",
     "{A} avvicina il polso alla porta del caveau: i due computer si mettono d'accordo e lei si apre."
    ],
    "perde": [
     "Il computer di {A} inizia l'aggiornamento davanti al caveau: tre ore dopo è diventato un fermacarte."
    ],
    "ferito": [
     "{A} digita sul minuscolo schermo davanti al caveau: dito aggrovigliato."
    ],
    "male": [
     "«Riavvio tra 3, 2, 1!» urla il computer di {A} al caveau: Perfidi conta in coro, poi apre la porta d'uscita."
    ]
   }
  },
  "Il Rampino Automatico": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} spara il rampino al lampadario e dondola sopra i laser come un salame che vola.",
     "Il rampino di {A} vola in fondo al corridoio, tira la leva e i laser si spengono."
    ],
    "perde": [
     "Il rampino aggancia un busto di Perfidi oltre i laser e non lo molla più: {A} deve lasciarlo lì."
    ],
    "ferito": [
     "Il rampino riavvolge {A} sopra i laser troppo in fretta: atterra di pancia e ora ha il singhiozzo."
    ],
    "male": [
     "Il rampino di {A} strappa il lampadario sopra i laser: al fracasso arrivano le guardie e la festa finisce."
    ]
   },
   "caveau": {
    "ok": [
     "Il rampino di {A} acchiappa la maniglia del caveau e tira fortissimo: viene via tutta la porta.",
     "La guardia del caveau sbadiglia: il rampino di {A} le sfila la chiave dalla cintura e la porta si apre."
    ],
    "perde": [
     "{A} tira la porta del caveau col rampino: lei non si muove, il cavo invece fa «stac»."
    ],
    "ferito": [
     "Il rampino di {A} rimbalza indietro dalla porta del caveau e timbra la fronte: un bel cerchio rosso."
    ],
    "male": [
     "Il rampino di {A} prende la parrucca della guardia davanti al caveau: offesa, lei indica il cancello."
    ]
   }
  },
  "Le Lenti a Contatto Traduttrici": {
   "tag": "",
   "laser": {
    "ok": [
     "Sul quadro dei laser c'è scritto tutto in svedese: le lenti di {A} leggono «spegni qui».",
     "Le lenti di {A} traducono il biglietto della guardia: «i laser si fermano col codice 1111»."
    ],
    "perde": [
     "Una lente di {A} salta fuori per un raggio e il laser se la cuoce come un uovo."
    ],
    "ferito": [
     "Le lenti di {A} traducono ogni lucina dei laser in cinese: che mal di testa."
    ],
    "male": [
     "Le lenti di {A} traducono «ALLARME» con «SPINGERE»: parte la sirena, e si torna a casa in autobus."
    ]
   },
   "caveau": {
    "ok": [
     "Il manuale del caveau è in svedese: con le lenti {A} scopre che basta girare due volte a sinistra.",
     "Le lenti di {A} leggono l'iscrizione sulla porta del caveau: «spingere forte». E la porta cede."
    ],
    "perde": [
     "Una lente di {A} cade davanti al caveau e rotola nella serratura: non la si tira più fuori."
    ],
    "ferito": [
     "Le lenti traducono la scritta del caveau così veloce che {A} strabuzza e vede doppio."
    ],
    "male": [
     "Le lenti di {A} traducono «vietato entrare» con «prego, entri»: dentro c'è la guardia, che indica l'uscita."
    ]
   }
  },
  "Lo Specchietto Devia Laser": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} inclina lo specchietto e il raggio va a sbattere sul soffitto: corridoio sgombro.",
     "Con lo specchietto {A} piega due raggi ad arco e ci passa sotto come sotto un arcobaleno."
    ],
    "perde": [
     "{A} incrocia due raggi nello specchietto: scoppia in mille pezzettini d'argento."
    ],
    "ferito": [
     "{A} guarda nello specchietto camminando tra i laser e va contro il muro: bozzo in fronte."
    ],
    "male": [
     "Lo specchietto di {A} spedisce il raggio dritto sull'allarme: la guardia ride e apre il portone."
    ]
   },
   "caveau": {
    "ok": [
     "Lo specchietto di {A} riflette il codice che il custode digita di spalle: letto al contrario, apre.",
     "{A} manda con lo specchietto un raggio sul sensore del caveau: la porta crede sia mattina e si apre."
    ],
    "perde": [
     "{A} usa lo specchietto come cuneo nella porta del caveau: crac, mille pezzi."
    ],
    "ferito": [
     "Lo specchietto concentra la luce sul naso di {A} davanti al caveau: scottatura a patata."
    ],
    "male": [
     "Con lo specchietto {A} abbaglia Perfidi per sbaglio: lui, mezzo cieco e offeso, fa chiamare un taxi."
    ]
   }
  },
  "Il Cambia Voce": {
   "tag": "",
   "laser": {
    "ok": [
     "«Spegnete, sono il Commendatore!»: {A} lo urla col cambia voce e la guardia spegne i laser con l'inchino.",
     "Col cambia voce {A} fa miagolare il gatto preferito: la guardia spegne i laser per andarlo a coccolare."
    ],
    "perde": [
     "Il cambia voce di {A} si inceppa sul tono da bambino tra i laser e squittisce: batteria finita."
    ],
    "ferito": [
     "Il cambia voce resta acceso mentre {A} striscia sotto i laser: ora ha la voce da papera."
    ],
    "male": [
     "{A} ordina di spegnere i laser con la voce da Commendatore, ma Perfidi è lì dietro: «Che bella voce». Taxi."
    ]
   },
   "caveau": {
    "ok": [
     "Il caveau si apre a voce: {A} dice «apriti, sono io» col tono di Perfidi e la porta obbedisce.",
     "La guardia del caveau chiede la parola d'ordine: {A} la sgrida col cambia voce da Commendatore e lei apre."
    ],
    "perde": [
     "Il caveau non riconosce la voce: {A} insiste sempre più forte finché il cambia voce frigge e si spegne."
    ],
    "ferito": [
     "A forza di fare il vocione col cambia voce per aprire il caveau, {A} ora tossisce come un orco."
    ],
    "male": [
     "Il cambia voce di {A} passa di colpo alla vocina da cartone: la guardia del caveau ride e chiama un taxi."
    ]
   }
  },
  "La Gomma da Masticare Esplosiva": {
   "tag": "r",
   "laser": {
    "ok": [
     "La gomma di {A} fa BUM! sul quadro dei laser: tutto spento e un odore di fragola ovunque.",
     "{A} lancia la gomma sul muro lontano: il botto attira la guardia, che spegne i laser per andare a vedere."
    ],
    "perde": [
     "{A} mastica per sbaglio la gomma esplosiva tra i laser e la sputa di corsa nel vaso: persa."
    ],
    "ferito": [
     "La gomma di {A} fa un palloncino che scoppia tra i laser: capelli al fragolone."
    ],
    "male": [
     "La gomma di {A} fa un botto tra i laser: le guardie arrivano di corsa e la serata finisce lì."
    ]
   },
   "caveau": {
    "ok": [
     "{A} mette un briciolo di gomma nella serratura del caveau: PUF! Si apre con un profumo di menta.",
     "{A} fa una bolla davanti alla telecamera del caveau: la guardia vede solo rosa e apre per controllare."
    ],
    "perde": [
     "{A} usa tutta la gomma sul caveau: un «puf» minuscolo, poi nemmeno un angolino di gomma."
    ],
    "ferito": [
     "La gomma scoppia in faccia a {A} davanti al caveau: sopracciglia in vacanza."
    ],
    "male": [
     "La gomma di {A} fa scoppiare il barattolo di caramelle di Perfidi accanto al caveau: offeso, chiama un taxi."
    ]
   }
  },
  "La Chiavetta con Tutte le Password": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} infila la chiavetta nel quadro dei laser: al terzo tentativo, e al contrario, i raggi si spengono.",
     "La chiavetta di {A} trova la password dei laser: «gattino1». Tutto spento, e nessuno lo saprà mai."
    ],
    "perde": [
     "La chiavetta di {A} resta infilata nel quadro dei laser e si fonde come un ghiacciolo."
    ],
    "ferito": [
     "Il quadro dei laser spara una scintilla sulla chiavetta: ora {A} ha i capelli dritti come un riccio."
    ],
    "male": [
     "La chiavetta di {A} digita «password123» sui laser e scatta l'allarme: le guardie, deluse, indicano l'uscita."
    ]
   },
   "caveau": {
    "ok": [
     "La chiavetta di {A} prova mille password sul caveau: apre con il nome della nonna di Perfidi.",
     "{A} infila la chiavetta nella porta del caveau: al primo giro si aggiorna, al secondo si apre."
    ],
    "perde": [
     "La chiavetta di {A} si rompe a metà dentro la porta del caveau. Metà password, metà chiavetta."
    ],
    "ferito": [
     "Aspettando la chiavetta, {A} resta un'ora in ginocchio davanti al caveau: gambe addormentate."
    ],
    "male": [
     "La chiavetta di {A} riempie lo schermo del caveau di foto di Perfidi in costume. Lui arriva: fuori."
    ]
   }
  },
  "Lo Stetoscopio da Scassinatore": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} appoggia lo stetoscopio al muro, sente dove ronzano i laser e passa dove c'è silenzio.",
     "Con lo stetoscopio {A} ascolta la guardia russare e capisce che i laser sono scollegati."
    ],
    "perde": [
     "Il tubo dello stetoscopio di {A} attraversa un laser e si taglia in due come uno spaghetto."
    ],
    "ferito": [
     "Tra i laser lo stetoscopio di {A} acchiappa la musica della festa a volume massimo: orecchie che fischiano."
    ],
    "male": [
     "Nello stetoscopio di {A} rimbomba tra i laser «Chi c'è?»: dallo spavento salta sui raggi. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Orecchio al caveau con lo stetoscopio: {A} sente clic, clic, CLAC. Aperto al primo colpo.",
     "Lo stetoscopio fa sentire a {A} la guardia che mormora il codice del caveau dalla stanza accanto."
    ],
    "perde": [
     "{A} infila lo stetoscopio nella serratura del caveau per sentire meglio: ci resta."
    ],
    "ferito": [
     "La guardia dà un colpo di gong vicino al caveau mentre {A} ascolta: timpani rintronati."
    ],
    "male": [
     "Al caveau lo stetoscopio di {A} fa sentire un cuore che batte forte: è la guardia, proprio alle spalle."
    ]
   }
  },
  "Il Robottino Scassinatore": {
   "tag": "",
   "laser": {
    "ok": [
     "Il robottino di {A} passa sotto i laser fischiettando e stacca la spina del quadro.",
     "{A} manda il robottino: per i laser è troppo basso, e lui preme il tasto di spegnimento."
    ],
    "perde": [
     "Il robottino di {A} si innamora di un laser e resta lì a guardarlo: non torna più."
    ],
    "ferito": [
     "{A} cambia le pile al robottino in mezzo ai laser e si pizzica un dito nello sportellino."
    ],
    "male": [
     "Il robottino di {A} canta la sigla tra i laser: la villa intera accorre a sentirlo."
    ]
   },
   "caveau": {
    "ok": [
     "Il robottino di {A} lavora sulla serratura del caveau fischiettando: tre note e si apre.",
     "Il robottino di {A} entra nella serratura, smonta tre viti e il caveau resta aperto."
    ],
    "perde": [
     "Il robottino di {A} si smarrisce nella serratura del caveau: si sente fischiettare, dentro."
    ],
    "ferito": [
     "Davanti al caveau il robottino salta in braccio a {A} e pizzica il naso con la pinza."
    ],
    "male": [
     "«Ricaricami!» strilla al caveau il robottino di {A}: Perfidi porge le pile e anche il cappotto."
    ]
   }
  },
  "La Cintura Antigravità": {
   "tag": "",
   "laser": {
    "ok": [
     "La cintura solleva {A} tra i raggi, a testa in giù: passa come un palloncino senza toccare nulla.",
     "{A} galleggia sopra i laser con la cintura e spegne l'interruttore che nessuno raggiunge da terra."
    ],
    "perde": [
     "La cintura impazzisce sopra i laser e si slaccia: {A} atterra al sicuro, lei vola via nel camino."
    ],
    "ferito": [
     "La cintura molla {A} a un palmo da terra tra i laser: atterra di sedere e cammina a gambe larghe."
    ],
    "male": [
     "La cintura spinge {A} in su tra i laser finché sbatte sul campanello d'allarme. Perfidi saluta dal basso."
    ]
   },
   "caveau": {
    "ok": [
     "La serratura del caveau è in cima, altissima: la cintura porta {A} fino lì, che digita il codice volando.",
     "{A} allaccia la cintura alla porta blindata del caveau: non pesa più niente e si sposta con un dito."
    ],
    "perde": [
     "Davanti al caveau la cintura fa le bizze, si slaccia da {A} e finisce sul lampadario più alto."
    ],
    "ferito": [
     "Davanti al caveau la cintura capovolge {A}: faccia rossa come un pomodoro e occhi che girano."
    ],
    "male": [
     "La cintura porta {A} sul soffitto proprio mentre la guardia del caveau alza gli occhi: «Scenda, si esce»."
    ]
   }
  },
  "La Vernice che Rende Trasparenti": {
   "tag": "",
   "laser": {
    "ok": [
     "Con la vernice {A} dipinge il quadro dei laser: si vede il filo giusto e basta tirarlo.",
     "Due pennellate di vernice sul muro e {A} vede che i raggi si spengono ogni minuto: basta aspettare."
    ],
    "perde": [
     "La vernice di {A} si rovescia sul barattolo tra i laser: diventa invisibile e chi lo trova più."
    ],
    "ferito": [
     "La vernice cade sulle scarpe di {A} tra i laser: piedi invisibili, inciampo sicuro."
    ],
    "male": [
     "La vernice cade sui pantaloni di {A} tra i laser: restano le mutande a pois in vista. Che risate. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Una passata di vernice sul caveau e {A} vede le rotelle della serratura come in una vetrina.",
     "Sulla porta del caveau la vernice apre una finestrella: {A} infila la mano e gira il chiavistello."
    ],
    "perde": [
     "Al caveau la vernice di {A} sgocciola per terra: il pavimento sparisce e il colore è finito."
    ],
    "ferito": [
     "La vernice gocciola sul gomito di {A} al caveau: ora la mano sembra galleggiare da sola."
    ],
    "male": [
     "La vernice rende trasparente il muro del caveau: di là c'è Perfidi a cena, che saluta {A} col cappotto."
    ]
   }
  },
  "Le Scarpe a Molla": {
   "tag": "r",
   "laser": {
    "ok": [
     "Le scarpe a molla fanno saltare {A} sopra ogni raggio, a ritmo, come alla corda in cortile.",
     "Con le molle {A} rimbalza fino al soffitto, si aggrappa al lampadario e passa sopra i laser."
    ],
    "perde": [
     "Una molla si stacca tra i laser e finisce nel camino: le scarpe di {A} diventano un paio di ciabatte."
    ],
    "ferito": [
     "Le scarpe lanciano {A} sopra i laser e dritto contro il soffitto: ora ha il collo di una tartaruga."
    ],
    "male": [
     "BOING! Le molle di {A} rimbombano tra i laser: le guardie seguono i boing e indicano l'uscita."
    ]
   },
   "caveau": {
    "ok": [
     "La serratura del caveau è a tre metri: {A} rimbalza sulle molle e la gira salto dopo salto.",
     "{A} prende la rincorsa sulle molle e dà un colpo di sedere alla porta del caveau, che si apre."
    ],
    "perde": [
     "{A} colpisce il caveau con le molle: la porta non si muove, le scarpe volano in giardino."
    ],
    "ferito": [
     "Le molle rimandano {A} contro la porta del caveau: naso a patata e un bel fischio nelle orecchie."
    ],
    "male": [
     "Le molle sparano {A} dal caveau in mezzo alla cena: il Commendatore indica l'uscita col tovagliolo."
    ]
   }
  },
  "Il Profumo della Verità": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} spruzza il profumo e la guardia dei laser confessa: «L'interruttore è dietro la tenda».",
     "Profumata, la guardia spiega a {A} tutti i passi tra i laser e aggiunge che odia il suo papillon."
    ],
    "perde": [
     "{A} inciampa tra i laser e la boccetta di profumo rotola via, fino in fondo alle scale."
    ],
    "ferito": [
     "{A} respira il proprio profumo tra i laser e confessa di aver mangiato i cioccolatini: mal di pancia."
    ],
    "male": [
     "La nuvola torna in faccia a {A}, che urla: «Sono qui per la valigetta!». Le guardie ringraziano. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Profumo sul custode del caveau: a {A} racconta il codice, il nome del nonno e cosa sogna.",
     "Col profumo {A} fa dire al custode del caveau che la chiave sta sotto il suo berretto."
    ],
    "perde": [
     "La boccetta di profumo di {A} cade sul marmo del caveau e va in mille pezzi profumatissimi."
    ],
    "ferito": [
     "{A} annusa troppo profumo e confessa i propri segreti a una pianta del caveau: ora ha la gola secca."
    ],
    "male": [
     "Il profumo torna in faccia a {A}: «Sei una spia?», chiede la guardia, e la risposta è sì. Uscita."
    ]
   }
  },
  "Il Magnete Potentissimo": {
   "tag": "",
   "laser": {
    "ok": [
     "Il magnete di {A} strappa via il gancio di ferro che tiene acceso il quadro dei laser: buio.",
     "{A} sfila col magnete le chiavi alla guardia oltre i laser e con calma spegne l'impianto."
    ],
    "perde": [
     "Il magnete di {A} si incolla alla porta di ferro tra i laser: servirebbe un trattore."
    ],
    "ferito": [
     "Il magnete attira le posate dalla cucina: una forchetta si pianta nel ciuffo di {A}."
    ],
    "male": [
     "Il magnete di {A} chiama tra i laser padelle, medaglie e due armature: CLANG! Si esce."
    ]
   },
   "caveau": {
    "ok": [
     "Il magnete di {A} fa scorrere il chiavistello del caveau dall'esterno, piano piano.",
     "{A} passa il magnete sulla porta del caveau e i perni salgono in fila come soldatini."
    ],
    "perde": [
     "Il magnete di {A} resta appiccicato al caveau e neanche in tre lo staccano."
    ],
    "ferito": [
     "{A} si chiude un dito tra magnete e caveau: dito a forma di polpetta."
    ],
    "male": [
     "Il magnete di {A} tira giù il lampadario sopra il caveau: la guardia accorre e indica l'uscita."
    ]
   }
  },
  "L'Ologramma Portatile": {
   "tag": "",
   "laser": {
    "ok": [
     "L'ologramma di {A} balla in fondo al corridoio: la guardia gli corre dietro e spegne i laser per passare.",
     "La guardia vede l'ologramma di {A} attraversare i laser senza allarme, pensa a un guasto e li spegne."
    ],
    "perde": [
     "Un laser brucia il proiettore di {A}: dell'ologramma resta un naso gigante, poi sparisce anche quello."
    ],
    "ferito": [
     "{A} imita il proprio ologramma tra i laser e fa la spaccata: ora cammina come un granchio."
    ],
    "male": [
     "L'ologramma inciampa tra i laser e {A} gli urla «attento!»: le guardie trovano la spia vera. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "La guardia del caveau insegue l'ologramma di {A} giù per le scale, lasciando il codice sulla sedia.",
     "{A} proietta il Commendatore che ordina «Aprite il caveau»: le guardie obbediscono con un inchino."
    ],
    "perde": [
     "L'ologramma di {A} attraversa la porta del caveau e il proiettore resta dentro, a lampeggiare."
    ],
    "ferito": [
     "{A} cerca di stringere la mano al proprio ologramma davanti al caveau e cade a faccia avanti."
    ],
    "male": [
     "La guardia del caveau saluta il finto Commendatore di {A}, poi arriva quello vero: due sono troppi. Fuori."
    ]
   }
  },
  "La Lente che Vede i Laser": {
   "tag": "",
   "laser": {
    "ok": [
     "Con la lente {A} vede ogni raggio, anche quelli nascosti dietro le tende, e passa a zig zag.",
     "La lente di {A} scopre che nel corridoio c'è un solo laser vero: basta un saltino."
    ],
    "perde": [
     "{A} guarda un laser troppo da vicino: il raggio passa nella lente e la fonde."
    ],
    "ferito": [
     "{A} vede tutti i laser con la lente e li evita, ma si contorce così tanto da annodarsi."
    ],
    "male": [
     "{A} si avvicina al laser con la lente per salutarlo e lo tocca col naso: suona la villa, fuori."
    ]
   },
   "caveau": {
    "ok": [
     "La lente di {A} scopre un raggio davanti al tastierino del caveau: passa sotto e digita il codice.",
     "La lente di {A} svela un raggio che parte dal nascondiglio della chiave del caveau: basta seguirlo."
    ],
    "perde": [
     "{A} posa la lente per digitare il codice del caveau, e la porta blindata ci si chiude sopra: crac."
    ],
    "ferito": [
     "La lente di {A} ingrandisce la faccia della guardia del caveau: spavento e singhiozzo."
    ],
    "male": [
     "La lente di {A} manda un raggio nell'occhio di Perfidi accanto al caveau: «Basta così, a casa»."
    ]
   }
  },
  "Il Pulsante Rosso che Spegne Tutto": {
   "tag": "r",
   "laser": {
    "ok": [
     "Raggi laser fino al soffitto: {A} preme il pulsante rosso, salta la corrente e i raggi spariscono. ¦ Pure il frigo.",
     "Il pulsante di {A} spegne laser e luci: la guardia, che ha paura del buio, chiude gli occhi. Strada libera."
    ],
    "perde": [
     "Nel corridoio dei laser ormai buio, il pulsante rosso di {A} rotola sotto un armadio enorme: addio."
    ],
    "ferito": [
     "Spenti laser e lampadine col pulsante rosso, {A} centra al buio la statua di Perfidi: naso a peperone."
    ],
    "male": [
     "Il pulsante spegne i laser e anche la musica: Perfidi, col ballo a metà, caccia {A} dalla villa."
    ]
   },
   "caveau": {
    "ok": [
     "La serratura del caveau va a corrente: {A} preme il pulsante rosso e la porta si apre.",
     "Buio in tutta la villa: la guardia apre il caveau per prendere le candele e {A} entra dietro di lei."
    ],
    "perde": [
     "{A} schiaccia venti volte il pulsante rosso davanti al caveau: si inceppa, fuma e non spegne più niente."
    ],
    "ferito": [
     "Il pulsante rosso spegne pure il riscaldamento: davanti al caveau {A} batte i denti senza fermarsi."
    ],
    "male": [
     "{A} preme il pulsante rosso per il caveau e spegne il freezer: il gelato di Perfidi cola. Subito fuori!"
    ]
   }
  },
  "Il Satellite Personale": {
   "tag": "",
   "laser": {
    "ok": [
     "Dallo spazio il satellite vede ogni raggio e guida {A} passo passo: due saltini e il corridoio è fatto.",
     "Il satellite di {A} scova il tasto dei laser dietro il ritratto di Perfidi: un clic e spariscono."
    ],
    "perde": [
     "Tra i laser il satellite di {A} perde il segnale e risale nello spazio a cercarlo. Non tornerà."
    ],
    "ferito": [
     "Il satellite segnala «a destra», ma a destra c'è un vaso: {A} ora ha il mignolo grosso come un fico."
    ],
    "male": [
     "Tra i laser il satellite di {A} grida: «Siete arrivati!». Arrivano anche le guardie, e si va a casa."
    ]
   },
   "caveau": {
    "ok": [
     "Il satellite di {A} zooma dal cielo sul taccuino della guardia: combinazione del caveau, porta aperta.",
     "Dal tetto il satellite guarda la tastiera del caveau e suggerisce a {A} i numeri più consumati. Clac!"
    ],
    "perde": [
     "Il satellite di {A} scende per guardare il caveau da vicino e si infila nel camino: fumo e addio."
    ],
    "ferito": [
     "Per far passare il segnale al caveau, {A} tiene un braccio al cielo tutta la notte: ora non scende."
    ],
    "male": [
     "Il satellite di {A} scatta una foto col flash sul caveau: lampo su tutta la villa e rientro a casa."
    ]
   }
  },
  "Gli Orecchini Microspia": {
   "tag": "",
   "laser": {
    "ok": [
     "Dagli orecchini microspia {A} sente la guardia ripassare: «Il tasto è dietro il vaso». Trovato, spento.",
     "Negli orecchini {A} sente la guardia borbottare: «I laser fanno pausa ogni tre secondi». Basta contare."
    ],
    "perde": [
     "Un orecchino di {A} cade tra i laser e un raggio lo affetta: nell'altro resta solo un lungo fruscio."
    ],
    "ferito": [
     "Sotto i laser gli orecchini sparano il volume al massimo: {A} ora risponde «eh?» a tutto."
    ],
    "male": [
     "Negli orecchini parte un pettegolezzo così succoso che {A} si volta di scatto e tocca un laser: serata chiusa."
    ]
   },
   "caveau": {
    "ok": [
     "La guardia ripete il codice del caveau per non scordarlo: gli orecchini di {A} sentono ogni numero. Aperto.",
     "Negli orecchini di {A} due guardie spettegolano: la chiave del caveau è sotto lo zerbino. Che gentili."
    ],
    "perde": [
     "{A} appoggia un orecchino alla porta del caveau per sentire meglio: scivola in una fessura e ciao."
    ],
    "ferito": [
     "{A} schiaccia l'orecchio al caveau con l'orecchino in mezzo: ora il lobo sembra una polpetta."
    ],
    "male": [
     "L'orecchino di {A} si mette a fischiare davanti al caveau: le guardie corrono e la serata finisce in strada."
    ]
   }
  },
  "L'Anello Grimaldello": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} gira la pietra dell'anello, spunta la chiavetta e il quadro dei laser si apre. Raggi spenti.",
     "La guardia dei laser vuole ammirare l'anello di {A} senza luci rosse: spegne tutto per vederlo brillare."
    ],
    "perde": [
     "L'anello di {A} si infila nella fessura del quadro dei laser e ci resta, incastonato per bene."
    ],
    "ferito": [
     "La punta dell'anello scatta sotto i laser: {A} si pizzica il pollice e ora lo tiene sempre all'insù."
    ],
    "male": [
     "L'anello di {A} scintilla come un faro sotto i laser: il riflesso fa scattare l'allarme. Arrivederci."
    ]
   },
   "caveau": {
    "ok": [
     "Il caveau ha una serratura minuscola: {A} gira la pietra, spunta la chiave e la porta si apre.",
     "La chiave del caveau è sotto vetro: col diamante dell'anello {A} ci incide un tondo, la prende e apre."
    ],
    "perde": [
     "La chiave dell'anello di {A} si spezza nella serratura del caveau: resta solo la pietra."
    ],
    "ferito": [
     "L'anello di {A} resta agganciato alla maniglia del caveau: tira, tira, e il dito è lungo il doppio."
    ],
    "male": [
     "La guardia del caveau prende l'anello di {A} per una proposta: chiama parenti e fotografi. Fine missione."
    ]
   }
  },
  "Il Guanto che Copia le Chiavi": {
   "tag": "",
   "laser": {
    "ok": [
     "Il quadro dei laser è chiuso a chiave: {A} sfiora col guanto il mazzo della guardia, copia e spegne.",
     "{A} stringe la mano alla guardia dei laser mentre lei tiene la chiave: il guanto la copia. Raggi spenti."
    ],
    "perde": [
     "Il guanto di {A} si impiglia nel mazzo della guardia tra i laser: lei se ne va con chiavi e guanto."
    ],
    "ferito": [
     "La chiave dei laser appena fatta dal guanto è bollente: {A} ora soffia sulle dita a ogni passo."
    ],
    "male": [
     "Il guanto copia la chiave della sirena, non dei laser: {A} la gira e sveglia anche i cani. Notte finita."
    ]
   },
   "caveau": {
    "ok": [
     "Dalla cintura della guardia penzola la chiave del caveau: {A} la sfiora col guanto e apre con la gemella.",
     "La chiave del caveau sta sotto una campana di vetro col buchino: {A} la sfiora col guanto e ha la gemella."
    ],
    "perde": [
     "Il guanto di {A} copia chiavi su chiavi davanti al caveau finché scoppia: restano dieci ditali di stoffa."
    ],
    "ferito": [
     "Il guanto copia tutto il mazzo del caveau: il peso in tasca regala a {A} un bel mal di schiena."
    ],
    "male": [
     "Il guanto ha copiato la chiave del bagno: {A} trova Perfidi in vasca, che urla. Missione affogata."
    ]
   }
  },
  "Il Raggio Congelante": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} congela le lampadine dei laser: diventano ghiaccioli e i raggi si spengono.",
     "Il raggio di {A} ghiaccia il pavimento e si scivola di pancia sotto tutti i laser. ¦ Olimpiadi."
    ],
    "perde": [
     "Il raggio di {A} congela se stesso tra i laser: resta una scatoletta in un cubetto di ghiaccio."
    ],
    "ferito": [
     "{A} scivola sul ghiaccio del suo raggio tra i laser e ora cammina con le gambe a X."
    ],
    "male": [
     "Il raggio di {A} gela un tubo sopra i laser: il tubo scoppia, suona tutto e si torna a casa in slitta."
    ]
   },
   "caveau": {
    "ok": [
     "{A} ghiaccia la serratura del caveau finché diventa fragile: un colpetto e si sbriciola.",
     "Il raggio di {A} congela il caveau: la porta si restringe per il freddo e si apre uno spiraglio."
    ],
    "perde": [
     "Il raggio di {A} si scarica sulla porta del caveau con un triste «pffft»."
    ],
    "ferito": [
     "La porta del caveau gela e la mano di {A} ci resta appiccicata: ora ha il palmo rosso fragola."
    ],
    "male": [
     "Il lampadario del caveau, gelato da {A}, piove a cubetti: che fracasso! Si pattina fino al cancello."
    ]
   }
  },
  "La Pillola che Rimpicciolisce": {
   "tag": "",
   "laser": {
    "ok": [
     "I laser partono a un palmo da terra: {A} manda giù la pillola, taglia matita, e ci passa sotto.",
     "Con la pillola {A} si riduce a un tappo, monta su una formica e passa sotto i laser. ¦ Sei zampe."
    ],
    "perde": [
     "Le pillole di {A} rotolano in una grata tra i laser: da stasera le formiche sono ancora più piccole."
    ],
    "ferito": [
     "L'effetto della pillola finisce oltre i laser: {A} torna grande, tranne un orecchio rimasto mignon."
    ],
    "male": [
     "L'effetto finisce in mezzo ai laser: {A} ricresce di colpo e tocca sei raggi insieme. Fuori, a misura intera."
    ]
   },
   "caveau": {
    "ok": [
     "Il caveau ha una serratura da castello: {A}, grande come una matita, ci entra e gira i perni.",
     "{A} prende la pillola, passa sotto la porta del caveau e salta sul tasto «apri» come su un tappeto elastico."
    ],
    "perde": [
     "La scatolina delle pillole di {A} finisce nella serratura del caveau: nessuno ci arriverà mai."
    ],
    "ferito": [
     "La pillola smette mentre {A} esce dalla serratura del caveau: il naso resta a forma di chiave."
    ],
    "male": [
     "Dentro la serratura l'effetto della pillola finisce: {A} resta a metà porta e le guardie spingono in strada."
    ]
   }
  },
  "La Talpa Robot": {
   "tag": "",
   "laser": {
    "ok": [
     "La talpa di {A} scava sotto il corridoio dei laser: si passa nel tunnel e i raggi restano lassù.",
     "Accanto ai laser sbuca la talpa di {A} e rosicchia il cavo: raggi spenti. ¦ Buon appetito."
    ],
    "perde": [
     "La talpa di {A} scava sotto i laser e non si ferma più: la si sente ancora, ma verso la Cina."
    ],
    "ferito": [
     "Tra i laser la talpa sbuca sotto i piedi di {A}: capitombolo e terra in bocca tutta la sera."
    ],
    "male": [
     "La talpa di {A} sbuca in mezzo ai laser dalla parte sbagliata: allarme, e la serata finisce lì."
    ]
   },
   "caveau": {
    "ok": [
     "Sotto la porta del caveau scava la talpa di {A}: spunta dentro e da lì tira il chiavistello.",
     "La chiave del caveau è caduta in una grata: la talpa di {A} scava, la ripesca e la porta si apre."
    ],
    "perde": [
     "Sotto il caveau c'è un tartufo gigante: la talpa di {A} ci si trasferisce."
    ],
    "ferito": [
     "La talpa di {A} apre il tunnel verso il caveau e tira dietro terra: orecchie piene fino a domani."
    ],
    "male": [
     "La talpa di {A} sbaglia strada e sbuca sotto il divano di Perfidi, che fa uscire tutti e due."
    ]
   }
  },
  "Il Gatto Robot": {
   "tag": "",
   "laser": {
    "ok": [
     "Il gatto robot di {A} passa sotto i laser a coda bassa e in fondo schiaccia il tasto con la zampina.",
     "Il gatto vero studia quello robot di {A} e lo imita: premono insieme il tasto e addio laser. ¦ Colleghi."
    ],
    "perde": [
     "Il gatto robot di {A} si scarica a metà dei laser: resta lì, scambiato per un soprammobile."
    ],
    "ferito": [
     "Tra i laser il gatto robot fa le fusa sulle caviglie di {A}: scosse continue e capelli dritti."
    ],
    "male": [
     "La coda del gatto robot di {A} sventola tra i laser: sirena, e tornano a casa insieme."
    ]
   },
   "caveau": {
    "ok": [
     "Il gatto robot di {A} batte la coda sui numeri del caveau, prova tutte le combinazioni e trova quella.",
     "La guardia del caveau adora i gatti: quello di {A} fa le fusa e lei apre per fargli vedere i lingotti."
    ],
    "perde": [
     "Davanti al caveau il gatto vero sfida quello robot di {A}: una zampata e restano solo rotelle."
    ],
    "ferito": [
     "La coda del gatto robot solletica {A} sotto il mento davanti al caveau: risate fino a restare senza voce."
    ],
    "male": [
     "Davanti al caveau il gatto robot di {A} miagola a volume da stadio: arriva mezza villa. Si rincasa."
    ]
   }
  },
  "La Polverina della Nanna": {
   "tag": "",
   "laser": {
    "ok": [
     "Polverina della nanna sul naso della guardia: conta tre pecore e col gomito spegne i laser. Grazie, {A}!",
     "Con un soffio di polvere {A} fa sbadigliare la guardia, che spegne i laser per andare a nanna."
    ],
    "perde": [
     "{A} apre il sacchetto di polvere tra i laser e una corrente d'aria se la porta tutta in salotto."
    ],
    "ferito": [
     "La polvere torna addosso a {A} tra i laser: passa sbadigliando, con le palpebre di piombo."
    ],
    "male": [
     "La polvere rimbalza e {A} si appisola sopra un laser: sirena, sveglia brusca e rientro a casa."
    ]
   },
   "caveau": {
    "ok": [
     "Una spolverata e la guardia del caveau russa col mazzo in mano: {A} sfila la chiave e apre.",
     "La polvere di {A} fa sognare la guardia del caveau, che nel sonno borbotta la combinazione. Clac!"
    ],
    "perde": [
     "Il sacchetto di {A} si rovescia ai piedi del caveau: polvere nel tappeto, resta solo lo spago."
    ],
    "ferito": [
     "Un granello di polverina sul naso di {A} davanti al caveau: sbadiglio così largo che la bocca resta aperta."
    ],
    "male": [
     "Un colpo di vento, polverina sul naso: {A} ronfa contro il caveau e si sveglia sul marciapiede col cuscino."
    ]
   }
  },
  "La Cravatta Corda": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} sfila la cravatta, la lancia al lampadario e passa sopra i laser come una liana.",
     "La leva dei laser è lontana: {A} lancia la cravatta a lazo e la tira giù."
    ],
    "perde": [
     "La cravatta di {A} penzola su un laser e il raggio la taglia: resta il nodo, perfetto."
    ],
    "ferito": [
     "La cravatta di {A} stringe troppo mentre si dondola sopra i laser: voce da topolino."
    ],
    "male": [
     "La cravatta di {A} si impiglia nel campanello accanto ai laser: din don, e serata finita."
    ]
   },
   "caveau": {
    "ok": [
     "{A} si cala con la cravatta dal lucernario e atterra dietro la porta del caveau.",
     "Alla maniglia del caveau {A} fa il nodo con la cravatta: uno strattone e la porta si apre."
    ],
    "perde": [
     "La cravatta di {A} tira la maniglia del caveau fino a sfilacciarsi: rimangono due nastrini."
    ],
    "ferito": [
     "{A} scende dalla cravatta davanti al caveau troppo in fretta: palmi rossi come peperoni."
    ],
    "male": [
     "Nodo sbagliato: la cravatta di {A} finisce sulla sirena del caveau, parte un concerto e finisce la serata."
    ]
   }
  },
  "La Valigetta che Diventa Scala": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} apre la valigetta e la stende sopra i laser: dieci gradini fanno da ponte. Si passa a gattoni.",
     "Il tasto dei laser è lassù: {A} apre la valigetta-scala, sale e li spegne. ¦ Come un imbianchino."
    ],
    "perde": [
     "La scala della valigetta di {A} sfiora un laser: dieci gradini diventano dieci stecchini bruciati."
    ],
    "ferito": [
     "Sopra i laser la valigetta si richiude sulle dita di {A}: la mano sembra un guanto da forno."
    ],
    "male": [
     "Clac, clac, clac: tra i laser si spalanca la valigetta di {A}, un gradino su ogni raggio. Fine serata."
    ]
   },
   "caveau": {
    "ok": [
     "Sopra il caveau c'è una finestrella: {A} apre la valigetta, sale dieci gradini e apre da dentro.",
     "La chiave del caveau penzola dal lampadario: {A} apre la scala-valigetta, la prende e spalanca."
    ],
    "perde": [
     "La scala si incastra tra muro e porta del caveau: {A} tira forte e viene via soltanto il manico."
    ],
    "ferito": [
     "{A} conta male i gradini della valigetta davanti al caveau e atterra sul sedere: ora cammina tutto storto."
    ],
    "male": [
     "La scala urta la sirena sopra il caveau e {A} finisce in braccio alle guardie, poi sul marciapiede."
    ]
   }
  },
  "Le Ali Pieghevoli": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} si butta dal lampadario con le ali e plana sopra i laser fino in fondo al corridoio.",
     "Il tasto dei laser è in cima al muro, dove nessuno arriva: {A} apre le ali, ci vola e spegne."
    ],
    "perde": [
     "Un laser affetta la punta delle ali di {A}: adesso planano solo in cerchio, inutili."
    ],
    "ferito": [
     "Le ali di {A} si richiudono sopra i laser e tocca atterrare di schiena: camminata da papera."
    ],
    "male": [
     "Le ali di {A} urtano i laser da entrambi i lati: allarme stereofonico e rientro a casa."
    ]
   },
   "caveau": {
    "ok": [
     "La chiave del caveau è sul cornicione: {A} apre le ali, vola su e la prende.",
     "Sul tetto del caveau c'è un oblò: {A} ci plana con le ali, lo apre e scende dentro."
    ],
    "perde": [
     "Le ali di {A} non passano dalla porta del caveau e restano incastrate nello stipite."
    ],
    "ferito": [
     "{A} vola intorno al caveau troppe volte per trovare l'ingresso: gira la testa come una giostra."
    ],
    "male": [
     "Le ali di {A} sbattono sul gong sopra il caveau: cena suonata, ospiti in arrivo, fine missione."
    ]
   }
  },
  "Il Teletrasporto Tascabile": {
   "tag": "",
   "laser": {
    "ok": [
     "Puf: col teletrasporto {A} salta di là dai laser senza toccarne uno. I calzini arrivano dopo.",
     "{A} preme il teletrasporto e compare oltre i laser, dritto su una montagna di cuscini. ¦ Atterraggio VIP."
    ],
    "perde": [
     "Il teletrasporto di {A} parte senza passeggeri: puf tra i laser e chissà in che paese si trova."
    ],
    "ferito": [
     "Puf oltre i laser, ma il teletrasporto scambia i piedi alle scarpe: {A} ora ha i crampi a tutti e due."
    ],
    "male": [
     "Il teletrasporto sbaglia stanza: {A} piomba sui panini del capo guardie, che indica il portone."
    ]
   },
   "caveau": {
    "ok": [
     "La porta del caveau è chiusa: puf, {A} si teletrasporta dall'altra parte e la apre da dentro.",
     "{A} teletrasporta via la serratura del caveau: porta senza serratura, porta aperta."
    ],
    "perde": [
     "Il teletrasporto si incanta sulla porta del caveau: puf, se ne va senza {A} e non torna."
    ],
    "ferito": [
     "{A} si teletrasporta dentro il caveau, ma lo stomaco parte in ritardo: singhiozzo appena arriva."
    ],
    "male": [
     "Puf! Invece del caveau il teletrasporto deposita {A} sul marciapiede fuori, senza nemmeno le scarpe."
    ]
   }
  },
  "Il Piede di Porco": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} stacca col piede di porco il coperchio del quadro dei laser e tira il filo giusto: tutto buio.",
     "Col piede di porco {A} toglie un quadro di Perfidi e lo mette davanti al laser: la guardia ammira, non vede."
    ],
    "perde": [
     "{A} fa leva sul quadro dei laser: il piede di porco resta incastrato e spegne solo il frigo."
    ],
    "ferito": [
     "{A} si pianta il piede di porco sull'alluce tra i laser: saltella zitto zitto su un piede solo."
    ],
    "male": [
     "Il piede di porco sbatte per terra tra i laser: CLANG! Le guardie arrivano e lo porgono a {A} all'uscita."
    ]
   },
   "caveau": {
    "ok": [
     "La porta del caveau ha una fessura: {A} ci infila il piede di porco e la apre come una scatoletta.",
     "Poco elegante: {A} dà un colpo di piede di porco alla cerniera e la porta del caveau si stacca di lato."
    ],
    "perde": [
     "{A} forza il caveau finché il piede di porco si piega a cavatappi. ¦ La porta nemmeno un graffio."
    ],
    "ferito": [
     "Il piede di porco scappa dalle mani di {A} e rimbalza sul pollice: un dito gonfio come una salsiccia."
    ],
    "male": [
     "{A} scardina il caveau con tanto rumore che Perfidi esce in vestaglia: «Complimenti. Il cappotto?»"
    ]
   }
  },
  "La Torcia Elettrica": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} punta la torcia sul sensore dei laser: abbagliato, non vede più niente e non suona.",
     "Con la torcia {A} fa ombre cinesi sul muro: la guardia dei laser spegne tutto per vedere il coniglio."
    ],
    "perde": [
     "Le pile della torcia di {A} finiscono tra i laser: la torcia resta lì a fare da fermaporta."
    ],
    "ferito": [
     "La torcia di {A} si spegne tra i laser e nel buio picchia lo stinco contro il busto di Perfidi."
    ],
    "male": [
     "{A} accende la torcia tra i laser proprio in faccia alla guardia. Lei non ringrazia: accompagna fuori."
    ]
   },
   "caveau": {
    "ok": [
     "La torcia di {A} illumina i tasti del caveau consumati: tre luccicano più degli altri. Aperto!",
     "{A} lampeggia con la torcia: la guardia crede sia il segnale della centrale e apre il caveau."
    ],
    "perde": [
     "{A} scuote la torcia scarica davanti al caveau così forte che si apre e le pile schizzano ovunque."
    ],
    "ferito": [
     "Davanti al caveau {A} si punta la torcia in faccia: per un bel pezzo vede solo un sole."
    ],
    "male": [
     "La torcia di {A} fa brillare il caveau come un albero di Natale: Perfidi arriva a vedere e offre il cappotto."
    ]
   }
  },
  "Il Kit di Forcine": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} apre con una forcina lo sportello del quadro dei laser e toglie il fusibile.",
     "{A} infila una forcina nel sensore del primo laser: lui resta convinto che vada tutto bene."
    ],
    "perde": [
     "Le forcine di {A} si sparpagliano tra i laser: nessuno si abbassa a raccoglierle."
    ],
    "ferito": [
     "{A} si sfila l'ultima forcina tra i laser: il ciuffo cade sugli occhi e il ginocchio trova il muro."
    ],
    "male": [
     "Una forcina di {A} cade sul pavimento tra i laser con un tintinnio da campana: la guardia accorre."
    ]
   },
   "caveau": {
    "ok": [
     "Mezz'ora di forcine nella serratura del caveau e finalmente {A} sente un bel «clic».",
     "{A} piega tre forcine a chiave e al secondo tentativo il caveau cede."
    ],
    "perde": [
     "La serratura del caveau si mangia l'ultima forcina di {A} e non restituisce niente."
    ],
    "ferito": [
     "{A} si buca il dito con la forcina davanti al caveau: cerotto sul polpastrello."
    ],
    "male": [
     "Il custode trova {A} che scassina il caveau con le forcine: porge un pettine e indica il portone."
    ]
   }
  },
  "La Bomboletta di Fumo": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} spruzza fumo nel corridoio e i laser diventano righe rosse visibilissime: si passa in punta di piedi.",
     "Col fumo {A} fa nebbia in corridoio: la guardia pensa a un arrosto bruciato e spegne i laser."
    ],
    "perde": [
     "La bomboletta di {A} scappa di mano tra i laser e vola via fischiando come un razzetto."
    ],
    "ferito": [
     "La nuvola di fumo tra i laser torna in faccia a {A}: ora ha la tosse del nonno."
    ],
    "male": [
     "Il fumo di {A} fa scattare la pioggia antincendio: le guardie aprono gli ombrelli e indicano l'uscita."
    ]
   },
   "caveau": {
    "ok": [
     "La guardia del caveau scambia la nuvola di {A} per un incendio e corre ad aprire per salvare la valigetta.",
     "Il fumo di {A} mostra un raggio davanti al caveau: basta chinarsi, poi il codice si digita comodo."
    ],
    "perde": [
     "Davanti al caveau la bomboletta di {A} finisce tutto in un colpo: resta solo un barattolo vuoto."
    ],
    "ferito": [
     "{A} spruzza il fumo sul tastierino del caveau e si ritrova con gli occhi che lacrimano a fontana."
    ],
    "male": [
     "Il fumo riempie il caveau: le guardie arrivano col secchio e accompagnano {A} all'aria aperta."
    ]
   }
  },
  "Il Walkie Talkie": {
   "tag": "",
   "laser": {
    "ok": [
     "«Qui la centrale, spegnete i laser, passo!»: il walkie talkie di {A} fa obbedire le guardie.",
     "Il walkie talkie di {A} intercetta la guardia che dice dov'è l'interruttore dei laser."
    ],
    "perde": [
     "Il walkie talkie di {A} fischia tra i laser: per farlo tacere finisce nella fontana. Muto per sempre."
    ],
    "ferito": [
     "{A} parla nel walkie talkie tra i laser e la guardia risponde gridando: orecchio in tilt."
    ],
    "male": [
     "Il walkie talkie di {A} gracchia tra i laser «C'è una spia in corridoio!»: le guardie vengono a controllare."
    ]
   },
   "caveau": {
    "ok": [
     "Il walkie talkie di {A} capta la guardia che ripete il codice del caveau al collega, due volte.",
     "{A} finge la centrale al walkie talkie: «Aprite il caveau per controllo, passo». E la guardia apre."
    ],
    "perde": [
     "{A} fa cadere il walkie talkie nella fessura del caveau: si sente ancora «passo... passo...»."
    ],
    "ferito": [
     "Il walkie talkie vibra in tasca davanti al caveau: {A} soffre il solletico, ride e viene il singhiozzo."
    ],
    "male": [
     "Sul walkie talkie di {A} risponde proprio Perfidi: «Sono dietro di te». E chiama l'autista."
    ]
   }
  },
  "Il Coltellino Svizzero": {
   "tag": "",
   "laser": {
    "ok": [
     "Il coltellino di {A} ha la lametta per i fili: un taglietto e i laser si spengono.",
     "{A} apre lo specchietto del coltellino e devia un raggio: un pezzo di corridoio libero."
    ],
    "perde": [
     "Il coltellino di {A} scivola tra i laser con tutte le trenta lame aperte e sparisce."
    ],
    "ferito": [
     "La pinzetta del coltellino di {A} si apre tra i laser e tira un pelo del naso: lacrime a fontana."
    ],
    "male": [
     "Tra i laser scatta il cavatappi del coltellino di {A} e taglia un raggio: suona, e si va a casa."
    ]
   },
   "caveau": {
    "ok": [
     "La trentunesima lama del coltellino di {A} è un minuscolo passepartout: il caveau si apre.",
     "{A} svita le viti della porta del caveau col coltellino, finché la porta si inclina."
    ],
    "perde": [
     "Il coltellino di {A} si spezza nella serratura del caveau e lascia dentro il cavatappi."
    ],
    "ferito": [
     "Il coltellino si richiude sul pollice di {A} davanti al caveau: ora ha una fasciatura enorme."
    ],
    "male": [
     "{A} cerca la lama giusta per il caveau e suona il fischietto del coltellino: arriva la guardia. Fuori."
    ]
   }
  },
  "La Corda da Scalata": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} si cala dal lucernario con la corda, a un millimetro dai laser, e atterra in fondo al corridoio.",
     "{A} tende la corda da un muro all'altro e passa sopra i laser come un equilibrista della domenica."
    ],
    "perde": [
     "La corda di {A} si annoda al lampadario sopra i laser e non c'è verso di riprenderla."
    ],
    "ferito": [
     "La corda di {A} frena di colpo sopra i laser: mani rosse e un bel segno a zig zag sulla pancia."
    ],
    "male": [
     "La corda si sfilaccia e {A} piomba sui laser: suona tutto, e la serata finisce sul marciapiede."
    ]
   },
   "caveau": {
    "ok": [
     "{A} cala la corda nel condotto del caveau, scende e apre la porta dall'interno con un solo tasto.",
     "{A} lega la corda alla maniglia del caveau e l'altro capo al cane che insegue un biscotto: aperto!"
    ],
    "perde": [
     "{A} tira la porta del caveau con la corda finché si spezza: un pezzo resta alla maniglia, addio."
    ],
    "ferito": [
     "La corda si stringe intorno a {A} davanti al caveau, come su un arrosto: restano i segni a righe."
    ],
    "male": [
     "{A} fa il nodo alla maniglia del caveau e a un campanello: DRIN DRIN. La guardia slega e accompagna fuori."
    ]
   }
  },
  "La Macchina Fotografica": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} fotografa il corridoio: sulla foto i laser si vedono benissimo e si passa di lato.",
     "Un flash di {A} acceca il sensore dei laser il tempo di attraversare in punta di piedi."
    ],
    "perde": [
     "La macchina fotografica di {A} sfiora un laser e l'obiettivo si scioglie come cera."
    ],
    "ferito": [
     "Il flash rimbalza sui laser e torna negli occhi di {A}: cerchi verdi per tutta la sera."
    ],
    "male": [
     "{A} fa un selfie tra i laser col flash: le guardie vogliono vedere la foto, poi mostrano l'uscita."
    ]
   },
   "caveau": {
    "ok": [
     "La foto di {A} sul tastierino del caveau mostra quattro ditate: la combinazione è fatta.",
     "La guardia del caveau adora mettersi in posa: mentre {A} la fotografa, lei apre la porta."
    ],
    "perde": [
     "{A} posa la macchina nel caveau per l'autoscatto: la porta si chiude e la macchina resta dentro."
    ],
    "ferito": [
     "La macchina di {A} stampa la foto davanti al caveau e la carta gli taglia il pollice."
    ],
    "male": [
     "Il flash di {A} sveglia Perfidi, che dormiva accanto al caveau: posa per la foto, poi chiama il taxi."
    ]
   }
  },
  "Il Cannocchiale": {
   "tag": "",
   "laser": {
    "ok": [
     "Dal fondo del corridoio {A} studia col cannocchiale i laser e scopre il punto senza raggi.",
     "{A} guarda col cannocchiale il quadro dei laser e legge: «per spegnere, due volte sul rosso»."
    ],
    "perde": [
     "La lente del cannocchiale di {A} incontra un laser: si brucia e ora si vede solo nebbia."
    ],
    "ferito": [
     "{A} appoggia l'occhio al cannocchiale tra i laser e resta col cerchio nero da panda."
    ],
    "male": [
     "{A} guarda col cannocchiale al contrario: i laser sembrano lontani, ci finisce dentro. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Dal giardino {A} punta il cannocchiale sul custode e legge il codice del caveau al primo colpo.",
     "Col cannocchiale {A} scova la chiave del caveau tra le piume del cappello di una signora."
    ],
    "perde": [
     "{A} fa leva sul caveau con il cannocchiale: si sfila a pezzi e resta solo il tubo."
    ],
    "ferito": [
     "Il cannocchiale di {A} si allunga di colpo contro il naso davanti al caveau: naso a bottone."
    ],
    "male": [
     "{A} spia dalla serratura del caveau col cannocchiale: dall'altra parte c'è l'occhio di Perfidi. Uscita."
    ]
   }
  },
  "Il Nastro Adesivo": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} tiene giù col nastro il pulsante che spegne i laser: il corridoio resta buio tutta la notte.",
     "{A} attacca col nastro un tovagliolo sugli occhietti del laser: per l'allarme è tutto normale."
    ],
    "perde": [
     "Il nastro di {A} rotola sotto i laser e si ferma lontanissimo: nessuno va a riprenderlo."
    ],
    "ferito": [
     "Il nastro di {A} si attacca ai capelli mentre passa sotto i laser: ora ha una frangia a chiazze."
    ],
    "male": [
     "Tra i laser {A} si arrotola nel nastro come un pacco: le guardie mettono il francobollo e spediscono."
    ]
   },
   "caveau": {
    "ok": [
     "Il nastro di {A} prende l'impronta del Commendatore dal bicchiere e la incolla sul lettore: clic!",
     "{A} incolla il nastro sulla serratura del caveau mentre la guardia chiude: la porta resta socchiusa."
    ],
    "perde": [
     "Il nastro di {A} si incolla alla porta del caveau e non si stacca più: ora fa parte dell'arredo."
    ],
    "ferito": [
     "Il nastro di {A} si appiccica alle sopracciglia davanti al caveau: un colpo secco e sono sparite."
    ],
    "male": [
     "STRAAAP! Il nastro di {A} si srotola davanti al caveau: la guardia si gira e corre ad aprire il cancello."
    ]
   }
  },
  "La Supercolla": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} incolla il tasto dell'allarme su «spento»: i laser possono suonare quanto vogliono.",
     "{A} incolla un tovagliolo davanti al sensore dei laser: nessun raggio vede più niente."
    ],
    "perde": [
     "Il tubetto di {A} si tappa con la sua stessa colla e diventa un sasso: davanti ai laser va nel cestino."
    ],
    "ferito": [
     "La colla di {A} attacca due dita mentre passa sotto i laser: ora saluta con la V di vittoria."
    ],
    "male": [
     "{A} si incolla il tallone al pavimento in mezzo ai laser: le guardie scollano e accompagnano al portone."
    ]
   },
   "caveau": {
    "ok": [
     "{A} mette la colla su un filo e sfila la chiave dal collo della guardia del caveau, che dorme.",
     "La supercolla di {A} attacca la maniglia del caveau al carrello del cuoco: viene via la porta."
    ],
    "perde": [
     "Il tubetto di {A} si incolla al caveau e, tirando, si apre in due: colla dappertutto, finita."
    ],
    "ferito": [
     "{A} si incolla una mano alla porta del caveau e la libera col sapone: pelle tenera e rossa."
    ],
    "male": [
     "La colla attacca la manica di {A} al caveau: le guardie trovano la spia lì ferma, ad aspettare l'uscita."
    ]
   }
  },
  "Il Registratore": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} fa partire la registrazione di Perfidi che dice «spegnete i laser» e le guardie scattano.",
     "Il registratore di {A} ripete un miagolio disperato: la guardia spegne i laser per cercare il gattino."
    ],
    "perde": [
     "Il registratore di {A} cade tra i laser e suona da solo la stessa canzone fino a esaurirsi."
    ],
    "ferito": [
     "{A} mette il registratore all'orecchio tra i laser e il volume parte a palla: ora risponde solo «eh?»."
    ],
    "male": [
     "Tra i laser riparte il registratore: {A} che canta sotto la doccia. Le guardie ridono e indicano l'uscita."
    ]
   },
   "caveau": {
    "ok": [
     "Il caveau vuole la parola d'ordine: il registratore di {A} la dice con la voce di Perfidi, ed è aperto.",
     "{A} registra la guardia che borbotta il codice del caveau e lo riascolta con calma: aperto."
    ],
    "perde": [
     "Il registratore di {A} dice la parola d'ordine sbagliata al caveau: la porta mangia il nastro."
    ],
    "ferito": [
     "Il nastro del registratore di {A} si srotola davanti al caveau e lo lega alle caviglie: un capitombolo."
    ],
    "male": [
     "Il registratore di {A} grida al caveau con la voce di Perfidi: «Guardie, qui!». Arrivano, e si esce."
    ]
   }
  },
  "La Lampada UV": {
   "tag": "",
   "laser": {
    "ok": [
     "La lampada UV di {A} fa brillare le impronte sul quadro dei laser: premendo quelle, tutto si spegne.",
     "Con la lampada UV {A} vede le orme luminose della guardia tra i laser e le segue passo per passo."
    ],
    "perde": [
     "La lampada UV di {A} tocca un laser e la lampadina scoppia con un «pof» viola."
    ],
    "ferito": [
     "{A} si punta la lampada UV in faccia tra i laser: per un po' vede solo viola."
    ],
    "male": [
     "La lampada UV fa brillare i denti di {A} al buio: la guardia segue il sorriso e lo trova. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "La lampada UV di {A} fa brillare quattro tasti del caveau: in ordine di unto, è il codice giusto.",
     "Sulla porta del caveau la lampada UV di {A} mostra scritto «codice 1-2-3-4». Perfidi, che genio."
    ],
    "perde": [
     "La lampada UV di {A} si scarica proprio sul tastierino del caveau: buio e niente impronte."
    ],
    "ferito": [
     "La lampada UV di {A} abbronza un po' troppo davanti al caveau: ora ha il segno degli occhiali."
    ],
    "male": [
     "La lampada UV di {A} illumina la guardia in pigiama dietro il caveau: offesa, indica l'uscita."
    ]
   }
  },
  "Il Metal Detector": {
   "tag": "",
   "laser": {
    "ok": [
     "Il metal detector fischia sul muro: {A} trova il cavo dei laser e stacca la spina.",
     "BIP BIP! Sotto il tappeto {A} trova col metal detector il telecomando dei laser."
    ],
    "perde": [
     "Un laser taglia il metal detector di {A} a metà: ora suona solo da una parte, e va buttato."
    ],
    "ferito": [
     "{A} segue il metal detector con la testa giù e sotto i laser urta un candelabro."
    ],
    "male": [
     "Il metal detector di {A} fischia sull'armatura tra i laser: l'armatura era una guardia. Uscita."
    ]
   },
   "caveau": {
    "ok": [
     "Il metal detector di {A} trova la chiave del caveau dimenticata in un vaso di fiori.",
     "{A} passa il metal detector sulla porta del caveau: suona dove sta il chiavistello, e basta un colpetto."
    ],
    "perde": [
     "Il caveau è tutto ferro: il metal detector di {A} impazzisce e fuma."
    ],
    "ferito": [
     "Accanto al caveau il metal detector suona per un cucchiaio nel tappeto, e {A} ci inciampa."
    ],
    "male": [
     "Il metal detector di {A} strilla per le medaglie di Perfidi: lui si offende e indica la porta."
    ]
   }
  },
  "Il Trapano": {
   "tag": "r",
   "laser": {
    "ok": [
     "{A} buca col trapano il muro accanto ai laser e passa da lì, sbucando nella stanza dopo.",
     "Col trapano {A} fora il quadro dei laser nel punto quasi giusto: si spegne tutto, anche la lavatrice."
    ],
    "perde": [
     "Il trapano di {A} buca un tubo tra i laser, si riempie d'acqua e non gira mai più."
    ],
    "ferito": [
     "Il trapano scuote {A} tra i laser: ora parla a scatti come un motorino."
    ],
    "male": [
     "WRRRR tra i laser: le guardie arrivano coi tappi nelle orecchie e accompagnano {A} a suon di inchini."
    ]
   },
   "caveau": {
    "ok": [
     "{A} trapana accanto alla serratura del caveau, non proprio nel punto: ma la porta si apre lo stesso.",
     "Col trapano {A} buca la porta del caveau, ci infila un dito e tira la leva dall'interno."
    ],
    "perde": [
     "La punta del trapano di {A} si spezza nella porta del caveau e il trapano fuma l'ultimo sbuffo."
    ],
    "ferito": [
     "Mentre buca il caveau, il trapano si mangia il papillon di {A}: nodo strettissimo sotto il mento."
    ],
    "male": [
     "{A} sbaglia parete col trapano e sbuca nel bagno di Perfidi: «Si bussa!». E subito dopo: «Si esce!»."
    ]
   }
  },
  "Il Puntatore Laser": {
   "tag": "",
   "laser": {
    "ok": [
     "Il gatto di Perfidi insegue il puntino di {A} fino all'interruttore dei laser e lo schiaccia.",
     "{A} punta il raggio fisso sul sensore dei laser: abbagliato, non si accorge di chi passa."
    ],
    "perde": [
     "{A} sfida col puntatore un laser della villa: il puntatore fuma e si spegne per sempre."
    ],
    "ferito": [
     "{A} si punta il puntatore nell'occhio tra i laser: macchia verde per ore."
    ],
    "male": [
     "La guardia conta i raggi: col puntatore di {A} ce n'è uno in più. Suona la sirena, e si va a casa."
    ]
   },
   "caveau": {
    "ok": [
     "Il gatto salta a caccia del puntino di {A} e con la zampa preme «apri» sul caveau.",
     "Il puntino rosso di {A} distrae il custode del caveau, che gli corre dietro lasciando la chiave."
    ],
    "perde": [
     "{A} insiste col puntatore sul caveau come fosse un tagliaferro: niente, e la pila si scarica."
    ],
    "ferito": [
     "Il gatto, a caccia del puntino, salta in testa a {A} davanti al caveau: graffietto sul naso."
    ],
    "male": [
     "{A} punta il raggio sul caveau e sbaglia: finisce sul naso di Perfidi. Lui chiama il suo autista."
    ]
   }
  },
  "L'Olio per Cardini": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} unge il pavimento con l'olio e scivola sotto i laser come un sapone sulla vasca.",
     "Un goccio d'olio sulla porticina di servizio: si apre zitta zitta e {A} aggira tutti i laser."
    ],
    "perde": [
     "La boccetta d'olio di {A} scivola di mano tra i laser e rotola via fino al giardino."
    ],
    "ferito": [
     "{A} scivola sull'olio tra i laser e fa una piroetta: ora ha la schiena a forma di virgola."
    ],
    "male": [
     "Sull'olio di {A} la guardia scivola fino al tasto d'allarme: accorrono tutti e la serata finisce lì."
    ]
   },
   "caveau": {
    "ok": [
     "La porta del caveau cigola da anni: con l'olio di {A} scivola muta mentre la guardia gira le spalle.",
     "{A} versa l'olio nella rotella della combinazione: gira così liscia che si sente il clic di ogni numero."
    ],
    "perde": [
     "{A} rovescia l'olio sui cardini del caveau, e la boccetta vuota rotola sotto un armadio."
    ],
    "ferito": [
     "Le mani oliate di {A} non tengono la maniglia del caveau: capitombolo e un bel fondoschiena dolente."
    ],
    "male": [
     "{A} scivola sull'olio dal caveau fino in mezzo agli ospiti: il Commendatore porge il cappotto."
    ]
   }
  },
  "Il Braccio Allungabile": {
   "tag": "",
   "laser": {
    "ok": [
     "Il braccio di {A} si allunga oltre i laser, preme il tasto dall'altra parte e torna.",
     "Con tre metri di braccio {A} prende il telecomando dei laser dal tavolino della guardia."
    ],
    "perde": [
     "Il braccio di {A} tocca un laser a metà strada, si blocca e resta là come un appendiabiti."
    ],
    "ferito": [
     "{A} manovra il braccio tra i laser e si molla uno schiaffo sulla guancia."
    ],
    "male": [
     "Il braccio di {A} fa ciao alla guardia oltre i laser: lei ricambia, lo segue e indica l'uscita."
    ]
   },
   "caveau": {
    "ok": [
     "Il braccio di {A} sfila la chiave dal taschino del custode del caveau senza fargli il solletico.",
     "Dal condotto il braccio allungabile di {A} scende e tira la leva dentro il caveau."
    ],
    "perde": [
     "La porta del caveau si chiude sul braccio di {A}: metà resta dentro, per sempre."
    ],
    "ferito": [
     "Il braccio scatta davanti al caveau e {A} si stira il gomito: ora saluta solo da militare."
    ],
    "male": [
     "Il braccio di {A} si allunga nel buio del caveau e stringe la mano a Perfidi: che piacere. Fuori."
    ]
   }
  },
  "Il Set di Chiavi Inglesi": {
   "tag": "r",
   "laser": {
    "ok": [
     "{A} svita il quadro dei laser con la chiave inglese, toglie un filo e tutto si spegne.",
     "Con la chiave inglese {A} allenta il supporto del laser: ora punta il soffitto e si passa."
    ],
    "perde": [
     "La chiave inglese di {A} tocca un laser e si piega come un maccherone: set rovinato."
    ],
    "ferito": [
     "La chiave inglese scappa sul piede di {A} tra i laser: saltella zitto zitto su una gamba sola."
    ],
    "male": [
     "CLANG! La chiave inglese di {A} cade tra i laser: si sente per tre piani e la serata finisce."
    ]
   },
   "caveau": {
    "ok": [
     "{A} smonta la porta del caveau, cerniere comprese, e la appoggia al muro.",
     "Bullone dopo bullone, con le chiavi inglesi, {A} apre il caveau come un mobile da montare."
    ],
    "perde": [
     "{A} lascia le chiavi inglesi sul caveau per scappare da una guardia: al ritorno non ci sono più."
    ],
    "ferito": [
     "La porta smontata del caveau cade sul piede di {A}: alluce con fasciatura."
    ],
    "male": [
     "{A} smonta il caveau e avanzano tre bulloni: Perfidi li conta e indica il cancello."
    ]
   }
  },
  "La Fiamma Ossidrica": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} passa la fiamma ossidrica sul cavo che alimenta i laser: il cavo si scioglie e i raggi spariscono.",
     "La guardia dei laser ha fame: {A} le tosta un panino con la fiamma e lei spegne i raggi per gustarlo."
    ],
    "perde": [
     "La fiamma ossidrica di {A} finisce il gas tra i laser: ultimo sbuffo, poi solo un tubo muto."
    ],
    "ferito": [
     "Una scintilla vola tra i laser: {A} resta senza sopracciglia e con la faccia di chi è sempre stupito."
    ],
    "male": [
     "La fiamma di {A} fa partire l'antincendio sopra i laser: doccia generale e rientro a casa a nuoto."
    ]
   },
   "caveau": {
    "ok": [
     "{A} taglia la porta del caveau con la fiamma ossidrica: un tondo perfetto, e si passa.",
     "Con la fiamma {A} scioglie i chiavistelli del caveau come burro in padella: la porta si apre."
    ],
    "perde": [
     "La porta del caveau è troppo spessa: la fiamma di {A} si arrende, sputacchia e non si riaccende."
    ],
    "ferito": [
     "La fiamma sfrigola sul caveau: {A} si scotta la punta del naso, che ora brilla come una lucina."
    ],
    "male": [
     "La fiamma sul caveau fa tanto fumo che Perfidi teme per le sue statue e caccia {A} dalla villa."
    ]
   }
  },
  "Il Martelletto": {
   "tag": "",
   "laser": {
    "ok": [
     "Toc toc: col martelletto {A} trova il punto vuoto nel muro, dietro c'è il tasto dei laser.",
     "Il martelletto di {A} rompe il vetrino del tasto «spegni raggi»: un colpetto e i laser si spengono."
    ],
    "perde": [
     "Il martelletto di {A} picchia troppo vicino a un laser: il manico va di qua, la testa di là."
    ],
    "ferito": [
     "Cercando il tasto dei laser il martelletto trova il pollice di {A}: ora è grosso il doppio."
    ],
    "male": [
     "Toc toc sul muro dei laser: {A} bussa così a lungo che dall'altra parte apre la guardia. Buonanotte."
    ]
   },
   "caveau": {
    "ok": [
     "Il caveau ha i cardini di fuori: {A} batte i perni col martelletto, saltano via e si entra.",
     "La chiave del caveau è in un salvadanaio di coccio: toc, {A} lo rompe col martelletto e apre."
    ],
    "perde": [
     "Il martelletto di {A} incontra la porta del caveau e si stacca la testa: resta un bastoncino."
    ],
    "ferito": [
     "Il martelletto rimbalza dal caveau sul ginocchio di {A}: la gamba ora scalcia da sola."
    ],
    "male": [
     "Il martelletto di {A} rintocca sul caveau come una campana: la villa intera accorre, ed è finita."
    ]
   }
  },
  "Il Cacciavite": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} svita le quattro viti del quadro dei laser col cacciavite, stacca un filo e i raggi spariscono.",
     "{A} svita la grata del condotto col cacciavite e gattona dall'altra parte: laser evitati. ¦ Che polvere."
    ],
    "perde": [
     "Il cacciavite di {A} cade nella grata tra i laser: si sente «tin», «tin», poi più niente."
    ],
    "ferito": [
     "Il quadro dei laser manda una scossetta nel cacciavite: a {A} formicola il braccio fino a domani."
    ],
    "male": [
     "{A} svita la vite sbagliata: il pannello dei laser fa un botto, arrivano le guardie e la serata finisce."
    ]
   },
   "caveau": {
    "ok": [
     "Il tasto d'emergenza del caveau è sotto un coperchio avvitato: {A} lo svita, preme e la porta si apre.",
     "Il caveau ha le cerniere avvitate: {A} le smonta col cacciavite e la porta viene via intera. ¦ Pesa."
    ],
    "perde": [
     "{A} fa leva sul caveau col cacciavite: la punta resta nella porta e in mano c'è solo il manico."
    ],
    "ferito": [
     "A forza di svitare sul caveau, il polso di {A} continua a girare anche senza cacciavite."
    ],
    "male": [
     "{A} svita una targa accanto al caveau: reggeva pure il gong della villa. DONG, e si torna a casa."
    ]
   }
  },
  "La Ventosa da Vetraio": {
   "tag": "",
   "laser": {
    "ok": [
     "Il tasto dei laser è dietro un vetro: {A} ci appiccica la ventosa, lo sfila e spegne.",
     "{A} si arrampica sul soffitto a colpi di ventosa e passa sopra i laser. ¦ Plop, plop."
    ],
    "perde": [
     "La ventosa di {A} si incolla al muro accanto ai laser e non si stacca più."
    ],
    "ferito": [
     "La ventosa di {A} si attacca alla fronte mentre si scavalcano i laser: resta un bel cerchio viola."
    ],
    "male": [
     "La ventosa di {A} si stacca con un PLOP sonoro tra i laser: l'eco sveglia la villa. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "{A} attacca la ventosa al vetro accanto al caveau, lo toglie e gira la maniglia da dentro.",
     "La ventosa di {A} si appiccica allo sportellino del caveau: uno strappo e la porta si apre."
    ],
    "perde": [
     "La ventosa di {A} si incolla al caveau con tanto amore che per staccarla servirebbe un trattore."
    ],
    "ferito": [
     "{A} tira la ventosa sul caveau finché parte all'indietro: ora zoppica come un pirata."
    ],
    "male": [
     "PLOP! La ventosa di {A} si stacca dal caveau e finisce sul naso della guardia: missione chiusa."
    ]
   }
  },
  "La Scala Pieghevole": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} apre la scala a cavalletto sopra i raggi bassi: su da un lato, giù dall'altro. Laser scavalcati.",
     "La scala di {A} cigola così forte sopra i laser che la guardia li spegne per andare a oliarla."
    ],
    "perde": [
     "La scala di {A} si richiude su un laser e il raggio la taglia in due scalette da bambola."
    ],
    "ferito": [
     "Sopra i laser manca un gradino alla scala: {A} resta a cavalcioni e ora cammina come un cowboy."
    ],
    "male": [
     "Il cigolio della scala di {A} sopra i laser sveglia la villa: guardie in pigiama e saluti sul portone."
    ]
   },
   "caveau": {
    "ok": [
     "Il caveau si apre con un tasto messo altissimo: {A} sale sulla scala pieghevole e lo preme.",
     "Sopra il caveau c'è un finestrino: {A} ci arriva con la scala, si infila e apre da dentro."
    ],
    "perde": [
     "La porta del caveau sbatte sulla scala di {A} e la riduce a una fisarmonica."
    ],
    "ferito": [
     "La scala si chiude davanti al caveau su un dito di {A}: da ora il dito punta sempre in su."
    ],
    "male": [
     "Dalla scala {A} si aggrappa alla sirena del caveau per non cadere: urla la sirena, tutti a casa."
    ]
   }
  },
  "Il Rilevatore di Bugie": {
   "tag": "",
   "laser": {
    "ok": [
     "La guardia giura «il tasto dei laser non è sotto il tappeto»: BIP! {A} guarda sotto e spegne.",
     "«Quel raggio è acceso», dice la guardia: BIP! Era un filo rosso dipinto e {A} ci passa in mezzo."
    ],
    "perde": [
     "Il rilevatore di {A} sente Perfidi vantarsi tra i laser, bippa a raffica e si fonde."
    ],
    "ferito": [
     "Il rilevatore di {A} bippa nell'orecchio tra i laser: ora sente un fischio a ogni parola."
    ],
    "male": [
     "La guardia dei laser chiede «sei un intruso?», {A} dice no: BIIIIP. Fuori dalla villa."
    ]
   },
   "caveau": {
    "ok": [
     "La guardia del caveau dice «il codice non è 7777»: BIP! {A} lo compone e la porta si apre.",
     "{A} chiede alla guardia del caveau «è chiuso?». Lei dice sì, il rilevatore bippa: era aperto."
    ],
    "perde": [
     "La guardia del caveau racconta le sue vacanze: il rilevatore di {A} bippa finché fuma e si spegne."
    ],
    "ferito": [
     "A furia di bip davanti al caveau, {A} risponde «bip» anche quando deve dire sì."
    ],
    "male": [
     "«Il caveau è vuoto», dice la guardia: il rilevatore di {A} fa BIIIP a volume massimo. Si rincasa."
    ]
   }
  },
  "La Videocamera": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} filma la guardia che passa tra i laser, rivede il trucco al rallentatore e fa gli stessi passi.",
     "Guardando nella videocamera {A} vede i raggi in verde, come un videogioco, e li schiva."
    ],
    "perde": [
     "La videocamera di {A} finisce troppo vicino a un laser: l'obiettivo si scioglie come un formaggino."
    ],
    "ferito": [
     "{A} cammina guardando nel mirino tra i laser e centra il busto di Perfidi: occhio nero."
    ],
    "male": [
     "La spia rossa della videocamera di {A} lampeggia tra i laser: arrivano i rinforzi e si va a casa."
    ]
   },
   "caveau": {
    "ok": [
     "La videocamera di {A} era rimasta accesa: si rivede Perfidi che digita il codice del caveau. Aperto.",
     "{A} inquadra il guardiano del caveau per un primo piano: lui si mette in posa e apre per fare scena."
    ],
    "perde": [
     "La porta del caveau si chiude sulla videocamera di {A}: il film finisce lì."
    ],
    "ferito": [
     "{A} filma la porta del caveau per ore: ora le braccia restano tese in avanti, come quelle di uno zombi."
    ],
    "male": [
     "La videocamera si collega al maxischermo della festa: in diretta {A} che forza il caveau. Buonanotte."
    ]
   }
  },
  "La Fionda": {
   "tag": "",
   "laser": {
    "ok": [
     "Il tasto dei laser è in fondo al corridoio: {A} carica la fionda con una nocciolina. Centro!",
     "{A} tira con la fionda nella lampadina che alimenta i laser: plink, e i raggi spariscono."
    ],
    "perde": [
     "L'elastico della fionda di {A} si rompe tra i laser: resta in mano un legnetto a forma di Y."
    ],
    "ferito": [
     "La fionda di {A} molla in anticipo tra i laser: l'elastico si stampa sul naso."
    ],
    "male": [
     "La pietrina di {A} rimbalza tra i laser e colpisce il gong: arriva la villa, finisce la serata."
    ]
   },
   "caveau": {
    "ok": [
     "Il guardiano del caveau tiene il mazzo alla cintura: {A} lo sgancia con la fionda e apre.",
     "{A} tira con la fionda un sassolino sul tasto «apri», oltre la grata del caveau. Aperto."
    ],
    "perde": [
     "La fionda di {A} si impiglia nella maniglia del caveau e, tirando, si spacca in due."
    ],
    "ferito": [
     "La fionda rimbalza sul caveau: il colpo di ritorno lascia sulla fronte di {A} un bernoccolo."
    ],
    "male": [
     "La fionda di {A} centra il ritratto di Perfidi sopra il caveau: lui strilla e la scorta fa strada fuori."
    ]
   }
  },
  "La Penna Normale": {
   "tag": "",
   "laser": {
    "ok": [
     "La guardia dei laser vuole la firma nel registro: {A} firma «manutenzione» e lei spegne.",
     "{A} infila il tappo della penna sul sensore dei laser: non vede più niente e non suona."
    ],
    "perde": [
     "La penna di {A} rotola tra i laser e finisce giù in un tombino."
    ],
    "ferito": [
     "La penna di {A} perde inchiostro tra i laser: faccia blu fino al naso."
    ],
    "male": [
     "{A} scrive «sono qui» sul muro dei laser senza pensarci: le guardie ringraziano e fanno strada."
    ]
   },
   "caveau": {
    "ok": [
     "{A} si segna sul palmo il codice che la guardia borbotta: il caveau si apre.",
     "{A} firma il registro del caveau come «Perfidi» e il custode, miope, apre senza leggere."
    ],
    "perde": [
     "{A} infila la penna nella serratura del caveau: si spezza il refill, e addio penna."
    ],
    "ferito": [
     "{A} si mordicchia la penna davanti al caveau pensando al codice: denti blu."
    ],
    "male": [
     "{A} firma il registro del caveau col proprio nome vero, per abitudine: la guardia indica l'uscita."
    ]
   }
  },
  "Il Fischietto": {
   "tag": "r",
   "laser": {
    "ok": [
     "FIIII! {A} fischia la pausa: le guardie spengono i laser e vanno a prendere il caffè.",
     "{A} fischia come un arbitro: la guardia dei laser crede sia rigore e spegne per vedere il VAR."
    ],
    "perde": [
     "Il fischietto di {A} scivola sul laser e si fonde a forma di cuore."
    ],
    "ferito": [
     "{A} soffia forte nel fischietto tra i laser e si ritrova col mal di testa."
    ],
    "male": [
     "Il fischio di {A} tra i laser chiama i mastini: arrivano di corsa, e dietro tutta la villa. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "La serratura a voce del caveau sente il fischio di {A}, lo scambia per quello di Perfidi e apre.",
     "{A} fischia il cambio turno: il custode del caveau se ne va lasciando la chiave nella toppa."
    ],
    "perde": [
     "{A} fischia così forte al caveau che la pallina salta via: ora è un tubetto muto."
    ],
    "ferito": [
     "Il fischietto si incolla al labbro di {A} davanti al caveau: fischia a ogni respiro."
    ],
    "male": [
     "Il fischio di {A} al caveau fa uscire Perfidi in pigiama: «Fallo!». Cartellino rosso e uscita."
    ]
   }
  },
  "La Lente Senza Vetro": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} guarda i laser nella lente senza vetro con tanta serietà che la guardia spegne per non disturbare.",
     "Il cerchio vuoto della lente di {A} fa da mirino: centra il raggio e ci passa di fianco."
    ],
    "perde": [
     "{A} allunga la lente verso un raggio e il manico si scioglie: resta solo un anello."
    ],
    "ferito": [
     "{A} si fissa nel buco della lente tra i laser e fa un passo storto: caviglia molle."
    ],
    "male": [
     "{A} mette il dito nel buco della lente tra i laser e tocca un raggio: tutto suona, fuori."
    ]
   },
   "caveau": {
    "ok": [
     "La guardia vede {A} studiare il caveau con la lente, crede sia il perito e apre.",
     "{A} studia il caveau con la lente così a lungo che la guardia, spazientita, digita il codice."
    ],
    "perde": [
     "La porta del caveau chiude il cerchio della lente di {A} come un biscotto: rotta."
    ],
    "ferito": [
     "{A} si spinge la lente sull'occhio davanti al caveau: cerchio rosso attorno."
    ],
    "male": [
     "La guardia del caveau infila il dito nella lente di {A}: niente vetro. «Perito finto!». Uscita."
    ]
   }
  },
  "Il Cellulare Scarico": {
   "tag": "",
   "laser": {
    "ok": [
     "«Sì, Commendatore, spengo i laser», dice {A} al cellulare spento: la guardia sente e li spegne lei.",
     "{A} usa lo schermo nero del cellulare come specchietto e manda un raggio contro il sensore."
    ],
    "perde": [
     "Il cellulare di {A} scivola tra i laser e finisce in una grata: non torna più."
    ],
    "ferito": [
     "{A} finge una telefonata tra i laser a testa piegata: torcicollo."
    ],
    "male": [
     "{A} finge al cellulare tra i laser: «Pronto, mamma?». Squilla il telefono vero della guardia. Fuori."
    ]
   },
   "caveau": {
    "ok": [
     "«Come dice, il codice è 4471?», ripete {A} al cellulare spento: la guardia corregge «4417». Aperto.",
     "La guardia del caveau presta il caricatore a {A} e intanto si legge il codice sul suo taschino."
    ],
    "perde": [
     "{A} lancia il cellulare scarico contro il caveau per frustrazione: schermo a ragnatela."
    ],
    "ferito": [
     "{A} si tiene il cellulare all'orecchio per un'ora davanti al caveau: orecchio a focaccia."
    ],
    "male": [
     "Il custode carica il cellulare di {A}: si accende con cento messaggi «Sei nella villa?». Uscita."
    ]
   }
  },
  "Il Guanto Spaiato": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} lascia il guanto spaiato in bella vista: la guardia spegne i laser per raccoglierlo.",
     "{A} lancia il guanto spaiato sul sensore: copre il primo laser quanto basta per scivolare oltre."
    ],
    "perde": [
     "Un laser sfiora il guanto di {A} e lo taglia a fette: resta solo un ditale."
    ],
    "ferito": [
     "Tra i laser {A} tasta il muro a mani avanti: quella senza guanto finisce in una presa e frizza."
    ],
    "male": [
     "La guardia trova un guanto tra i laser, cerca la mano gemella e trova quella di {A}. Uscita, grazie."
    ]
   },
   "caveau": {
    "ok": [
     "Col guanto spaiato {A} preme il tastierino del caveau senza lasciare impronte: codice e via.",
     "Sul lettore del caveau c'è ancora l'impronta di Perfidi: {A} ci preme sopra col guanto e si apre."
    ],
    "perde": [
     "La maniglia del caveau si mangia il guanto di {A} e non lo restituisce: ora è spaiato due volte."
    ],
    "ferito": [
     "{A} mette il guanto sulla mano sbagliata davanti al caveau: un pollice storto come un uncino."
    ],
    "male": [
     "{A} lascia l'impronta con la mano senza guanto sul caveau: la guardia la confronta e chiama il taxi."
    ]
   }
  },
  "La Bussola che Gira a Vuoto": {
   "tag": "",
   "laser": {
    "ok": [
     "La bussola di {A} impazzisce sul quadro dei laser: c'è un magnete, e staccandolo si spegne tutto.",
     "La guardia dei laser vede girare la bussola di {A}, pensa a un fantasma e scappa: i raggi restano spenti."
    ],
    "perde": [
     "La bussola di {A} salta tra i laser, gira ancora più forte e si smonta in pezzi."
    ],
    "ferito": [
     "{A} segue l'ago che gira tra i laser e fa dieci giri su di sé: gira ancora tutto."
    ],
    "male": [
     "La bussola di {A} porta dritto alle guardie, proprio dopo i laser. Stretta di mano e uscita."
    ]
   },
   "caveau": {
    "ok": [
     "La bussola di {A} impazzisce sul pavimento davanti al caveau: sotto la piastrella c'è la chiave.",
     "L'ago della bussola di {A} si incolla al lucchetto del caveau e lo tira finché scatta."
    ],
    "perde": [
     "La calamita del caveau risucchia la bussola di {A} e non la molla."
    ],
    "ferito": [
     "{A} gira in tondo seguendo la bussola davanti al caveau e sbatte la fronte."
    ],
    "male": [
     "La bussola di {A} indica con insistenza alle spalle: c'è Perfidi. «Mi cercava?». Uscita."
    ]
   }
  },
  "L'Ombrello Rotto": {
   "tag": "",
   "laser": {
    "ok": [
     "{A} apre l'ombrello rotto al chiuso: la guardia, superstiziosa, spegne i laser e corre a toccare ferro.",
     "Col manico curvo dell'ombrello {A} tira da lontano la leva che spegne i laser."
    ],
    "perde": [
     "L'ombrello di {A} si apre di colpo tra i laser: le stecche volano via e resta solo il manico."
    ],
    "ferito": [
     "Una stecca dell'ombrello pizzica {A} tra i laser: un dito come un peperone."
    ],
    "male": [
     "L'ombrello di {A} si spalanca tra i laser e suona l'allarme: la guardia lo richiude e lo porge all'uscita."
    ]
   },
   "caveau": {
    "ok": [
     "Dietro le sbarre del caveau pende la chiave: {A} la tira a sé col manico curvo dell'ombrello.",
     "{A} apre l'ombrello sotto la telecamera del caveau e prova i codici con tutta calma."
    ],
    "perde": [
     "{A} fa leva sul caveau con l'ombrello: il manico resta lì, il resto diventa un pipistrello di stoffa."
    ],
    "ferito": [
     "L'ombrello rotto si richiude sulla testa di {A} davanti al caveau: capelli schiacciati a punta."
    ],
    "male": [
     "L'ombrello di {A} si spalanca sull'allarme del caveau: Perfidi lo restituisce sul portone, «Fuori piove»."
    ]
   }
  },
  "Le Chiavi di Casa": {
   "tag": "",
   "laser": {
    "ok": [
     "La chiave del portone di casa di {A} apre il quadro dei laser: un giro e la corrente si stacca.",
     "{A} fa tintinnare le chiavi: la guardia dei laser crede sia il capo che torna e spegne."
    ],
    "perde": [
     "Le chiavi di {A} cadono nella grata sotto i laser. Stanotte si dorme sul pianerottolo."
    ],
    "ferito": [
     "{A} stringe il mazzo tra i denti per passare i laser: un dente che fa male."
    ],
    "male": [
     "CLINC! Le chiavi di {A} cadono sui laser: le guardie le restituiscono sul portone."
    ]
   },
   "caveau": {
    "ok": [
     "La chiave del garage di {A} entra proprio nella serratura del caveau: aperto. Che fortuna.",
     "Il caveau ha la stessa serratura della cantina di {A}: un giro di chiave e via."
    ],
    "perde": [
     "{A} gira la chiave di casa nel caveau e si spezza: metà resta nella serratura."
    ],
    "ferito": [
     "{A} prova venti chiavi sul caveau: polso a manovella."
    ],
    "male": [
     "Sul portachiavi di {A} ci sono nome e indirizzo: la guardia del caveau legge e chiama il taxi."
    ]
   }
  },
  "Il Quaderno degli Appunti": {
   "tag": "",
   "laser": {
    "ok": [
     "Nel quaderno di {A} c'è il disegno del quadro dei laser: basta girare la terza manopola.",
     "La guardia dei laser vuole leggere il quaderno di {A}: spegne i raggi, che le danno fastidio agli occhi."
    ],
    "perde": [
     "Un laser dà fuoco al quaderno di {A}: restano solo la copertina e l'elastico."
    ],
    "ferito": [
     "{A} legge il quaderno camminando tra i laser e finisce col naso contro la statua."
    ],
    "male": [
     "{A} legge il quaderno ad alta voce tra i laser: «Poi rubo la valigetta». Grazie, e fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Il quaderno di {A} ha il codice del caveau in grafia da gallina: tre tentativi e si apre.",
     "{A} sfoglia il quaderno e trova annotato il compleanno del gatto: è il codice del caveau."
    ],
    "perde": [
     "{A} strappa una pagina per ogni codice provato al caveau: resta solo la copertina."
    ],
    "ferito": [
     "{A} si taglia con un foglio del quaderno davanti al caveau: un dito col cerotto."
    ],
    "male": [
     "Il custode trova il quaderno di {A} col titolo «Piano della rapina»: lo legge e accompagna fuori."
    ]
   }
  },
  "L'Orologio Fermo": {
   "tag": "",
   "laser": {
    "ok": [
     "La guardia dei laser guarda l'orologio fermo di {A}: «Già il cambio turno!», spegne e se ne va.",
     "{A} usa il vetro dell'orologio come specchietto: un raggio torna indietro e il sensore tace."
    ],
    "perde": [
     "L'orologio di {A} sfiora un laser: si scioglie il cinturino e cade in una fessura."
    ],
    "ferito": [
     "{A} aspetta tra i laser che l'orologio fermo segni l'ora buona: collo bloccato."
    ],
    "male": [
     "{A} mostra l'orologio fermo alla guardia dei laser: «È tardi!». La guardia accompagna subito fuori."
    ]
   },
   "caveau": {
    "ok": [
     "Il caveau si apre solo alle 10 e 10: {A} gli mostra l'orologio, fermo da anni proprio a quell'ora.",
     "La guardia chiede l'ora a {A}, legge l'orologio fermo: «Presto!», e lascia il caveau aperto."
    ],
    "perde": [
     "{A} usa il cinturino come leva sul caveau: si strappa e l'orologio resta di là."
    ],
    "ferito": [
     "{A} scuote l'orologio davanti al caveau per farlo partire: ora ha la spalla fuori uso."
    ],
    "male": [
     "La guardia del caveau legge l'orologio di {A}: «La festa è finita da ore!». E accompagna fuori."
    ]
   }
  },
  "L'Ospite d'Onore": {
   "tag": "",
   "festa": {
    "ok": [
     "All'ingresso stendono il tappeto rosso: l'ospite d'onore è {A}, e nessuno osa chiedere l'invito.",
     "«Invito? All'ospite d'onore?!» Il capo sgrida la guardia e {A} passa in mezzo agli inchini."
    ],
    "perde": [
     "Alla porta vogliono un discorso dall'ospite d'onore. {A} sbaglia il nome del festeggiato: copertura addio."
    ],
    "ferito": [
     "Tutti vogliono stringere la mano all'ospite d'onore. {A} entra col braccio che continua a tremare da solo."
    ]
   },
   "guardie": {
    "ok": [
     "«Documenti!» «Prima un discorso!» dice {A}: le guardie scappano per non ascoltarlo.",
     "«Chi è quello?» Un invitato che non vuole sfigurare giura: {A} è l'ospite d'onore, erano a scuola insieme."
    ],
    "perde": [
     "Arriva il vero ospite d'onore, con la fascia e il mazzo di fiori. {A} sparisce dietro una statua. ¦ Addio."
    ],
    "ferito": [
     "Vogliono un brindisi solenne dall'ospite d'onore: {A} parla un'ora e resta con un filo di voce."
    ],
    "male": [
     "«Tagli il nastro, ospite d'onore!» {A} taglia il filo dell'allarme. Sirene, e festa finita al cancello."
    ]
   }
  },
  "Il Capo delle Guardie Nuovo": {
   "tag": "",
   "festa": {
    "ok": [
     "«Turni cambiati!» Con voce da capo, {A} manda il portiere a cena e prende il suo posto sulla lista.",
     "Il capo nuovo non mostra inviti, li controlla: {A} li passa tutti in rassegna e poi entra."
    ],
    "perde": [
     "{A} ordina «attenti!» e il portiere chiede il tesserino. È la tessera della palestra: addio grado."
    ],
    "ferito": [
     "Per fare il duro davanti al portiere, {A} batte i tacchi troppo forte. Ora zoppica marziale."
    ]
   },
   "guardie": {
    "ok": [
     "Una squadra ferma {A} per i documenti. «Flessioni!» Sul pavimento nessuna guardia fa domande.",
     "«Tutti in giardino per la ronda!» Il corridoio si svuota e {A} ringrazia con un saluto militare."
    ],
    "perde": [
     "Torna il vero capo dalle ferie, abbronzatissimo. «E lei chi sarebbe?» {A} consegna il berretto."
    ],
    "ferito": [
     "{A} urla ordini tutta la sera per restare nel personaggio. Ora dalla gola esce solo un fischietto."
    ],
    "male": [
     "«Capo, ci guidi!» {A} guida tutti in sfilata nello sgabuzzino. Un capo così non esiste: cancello."
    ]
   }
  },
  "La Star del Cinema": {
   "tag": "r",
   "festa": {
    "ok": [
     "Occhiali scuri e passo da tappeto rosso: per un selfie con la star, il portiere spalanca la porta a {A}.",
     "«Mi faccia la scena del bacio!» {A} recita con la maniglia. Lui piange e apre."
    ],
    "perde": [
     "{A} si toglie gli occhiali per un primo piano: il portiere dice «mai visto». Carriera finita."
    ],
    "ferito": [
     "Sorridere a ogni flash per dieci minuti davanti alla porta: {A} ha la guancia che trema."
    ]
   },
   "guardie": {
    "ok": [
     "«Documenti!» «Zitti, stiamo girando», sussurra {A}. Le guardie aspettano il ciak immobili.",
     "Le guardie sospettano e {A} recita uno svenimento da film lungo sei minuti: se ne vanno prima del finale."
    ],
    "perde": [
     "Una guardia vede in TV la vera star, in diretta dall'altra parte del mondo: la recita di {A} è finita."
    ],
    "ferito": [
     "La scena di pianto richiesta dalle guardie va troppo bene: {A} ha il naso che cola."
    ],
    "male": [
     "«In che film recita?» «Perfidi il piccolino», inventa {A}: il Commendatore si offende e caccia la star."
    ]
   }
  },
  "Il Principe Straniero": {
   "tag": "",
   "festa": {
    "ok": [
     "«Invito?» {A} risponde in principesco inventato. La guardia non capisce nulla, si inchina e apre.",
     "Un principe non mostra inviti: {A} porge la mano da baciare. La guardia la bacia e si sposta."
    ],
    "perde": [
     "L'interprete di Perfidi traduce la lingua di {A}: «Ha detto zuppa sei volte.» Principe smascherato."
    ],
    "ferito": [
     "Per non sembrare un principe da poco, {A} si inchina fino a terra. La schiena resta lì."
    ]
   },
   "guardie": {
    "ok": [
     "Al posto del documento, {A} regala un ritratto con la corona: le guardie lo incorniciano.",
     "Prima delle domande {A} batte le mani da sovrano: «Tè!». Le guardie corrono a prepararlo."
    ],
    "perde": [
     "La corona di cartone si affloscia davanti alle guardie: il principe non esiste più, {A} si dilegua."
    ],
    "ferito": [
     "Le guardie fanno l'inchino, {A} risponde più giù, e loro ancora più giù. Alla fine, torcicollo."
    ],
    "male": [
     "{A} si proclama principe di Pinguinia, ma il vero re è in sala e fa accompagnare fuori il cugino mai visto."
    ]
   }
  },
  "Lo Chef Stellato": {
   "tag": "",
   "festa": {
    "ok": [
     "Con il cappello alto e due mestoli, {A} entra dalla cucina: tutti gridano «Sì, chef!» e fanno largo.",
     "All'ingresso {A} annusa il portiere e sospira: «Manca il rosmarino.» Lui corre a cercarlo."
    ],
    "perde": [
     "«Faccia un uovo sodo!» {A} lo frigge sul tovagliolo. Le stelle cadono una dopo l'altra."
    ],
    "ferito": [
     "Lo chef finto assaggia il brodo dalla pentola bollente: {A} entra con la lingua a forma di patata."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fermano {A}, che fa assaggiare la salsa a tutte. Occhi chiusi, e il controllo è saltato.",
     "Perfidi vuole il suo risotto. Lo chef ordina a tutte le guardie di girare la pentola: {A} ha campo libero."
    ],
    "perde": [
     "Serve una torta per trecento. {A} mette sale al posto dello zucchero e tutta la cucina ride."
    ],
    "ferito": [
     "Affettare una cipolla davanti alle guardie costa caro: {A} piange a fontana per tutta la sera."
    ],
    "male": [
     "La pentola di {A} sbuffa fino al soffitto e scatta l'antincendio: il Commendatore licenzia lo chef."
    ]
   }
  },
  "Il Fratello Gemello del Cattivo": {
   "tag": "",
   "festa": {
    "ok": [
     "Stessa smorfia, stesso baffo disegnato: il portiere si inchina e dice «Bentornato, signore!» a {A}.",
     "{A} ha gli stessi baffi di Perfidi. Il portiere telefona alla mamma del cattivo: «Sì, sono gemelli!»"
    ],
    "perde": [
     "Il baffo disegnato di {A} si sbava sul guanto. La guardia vede un gemello a metà: smascherato."
    ],
    "ferito": [
     "A forza di copiare la smorfia del fratello, a {A} resta il naso arricciato."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie si avvicinano e {A} alza il mento proprio come Perfidi: scattano tutte sull'attenti.",
     "«Lei chi è?» «Il preferito di mamma», dice {A}. Nessuna guardia vuole entrare in cose di famiglia."
    ],
    "perde": [
     "Perfidi compare in persona e chiede chi sia il tipo con la sua faccia. Il gioco di {A} è finito."
    ],
    "ferito": [
     "{A} imita la risata di famiglia finché la mascella scatta. Ora mastica solo da un lato."
    ],
    "male": [
     "La mamma interroga {A}: «Di che colore era il tuo orsetto?» «Verde.» Era rosa: lei stessa apre il cancello."
    ]
   }
  },
  "La Cantante della Serata": {
   "tag": "r",
   "festa": {
    "ok": [
     "La guardia chiede il nome, {A} risponde con un acuto. «La cantante! Di corsa, il palco aspetta!»",
     "Alla porta chiedono una prova. {A} canta una ninna nanna e la guardia si commuove: «Vada, vada.»"
    ],
    "perde": [
     "La guardia chiede due note: a {A} escono quelle di un tacchino. Stasera nessuno crede più alla cantante."
    ],
    "ferito": [
     "{A} scalda la voce della cantante davanti alla porta. Passa, ma adesso parla solo in falsetto."
    ]
   },
   "guardie": {
    "ok": [
     "«Documenti!» {A} attacca il ritornello, la sala batte le mani e il controllo finisce lì.",
     "«Che ci fa in corridoio?» «Cerco l'acustica.» Le guardie cantano una nota per aiutare {A} a trovarla."
    ],
    "perde": [
     "Sul palco parte la base, ma {A} non sa le parole. Canta l'elenco della spesa: fine della cantante."
    ],
    "ferito": [
     "Il pubblico vuole il bis, e poi il tris. {A} scende dal palco con la voce di una porta che cigola."
    ],
    "male": [
     "L'acuto di {A} rompe il lampadario preferito del Commendatore: il prossimo concerto è fuori dal cancello."
    ]
   }
  },
  "L'Ispettore delle Tasse": {
   "tag": "",
   "festa": {
    "ok": [
     "Con la cartella sottobraccio, {A} dice «controllo fiscale»: la porta si apre e gli invitati spariscono.",
     "«Ha lo scontrino di quella divisa?» Il portiere impallidisce e fa entrare {A}, con un caffè in regalo."
    ],
    "perde": [
     "{A} tira fuori un grosso registro: dentro c'è la settimana enigmistica. L'ispettore non regge."
    ],
    "ferito": [
     "Alla porta {A} conta per fare scena ogni invitato e ogni statua. Ora non riesce più a smettere di contare."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono i documenti di {A}. «E le vostre ricevute?» Spariscono tutte dietro le colonne.",
     "Perfidi offre caffè e biscottini all'ispettore per distrarlo: {A} intanto gira tutta la casa."
    ],
    "perde": [
     "Un invitato chiede a {A} come si compila un modulo. La risposta è «a colori»: maschera caduta."
    ],
    "ferito": [
     "Per sembrare severo, l'ispettore resta con un sopracciglio alzato. Quello di {A} non scende più."
    ],
    "male": [
     "{A} vuole tassare il Commendatore per ogni statua: Perfidi strappa il tesserino e apre il cancello."
    ]
   }
  },
  "Il Miliardario Misterioso": {
   "tag": "",
   "festa": {
    "ok": [
     "Nessuno osa chiedere il nome: {A} entra col sigaro di cioccolato e il portiere fa l'inchino.",
     "«All'asta di beneficenza ci sarò io.» Il portiere non chiede altro: corre a stendere un tappeto a {A}."
    ],
    "perde": [
     "Cade una monetina e {A} si butta a terra a cercarla per cinque minuti. Un miliardario non lo farebbe mai."
    ],
    "ferito": [
     "Per darsi un tono da ricco, {A} sbatte la porta della limousine sul proprio dito."
    ]
   },
   "guardie": {
    "ok": [
     "«Il suo nome?» {A} alza un sopracciglio e tace: le guardie, imbarazzate, si scusano per la domanda.",
     "All'asta di beneficenza {A} alza la paletta a caso. La sala si gira, le guardie restano a bocca aperta."
    ],
    "perde": [
     "All'asta {A} offre per il quadro del Commendatore tre bottoni e una caramella: miliardario smascherato."
    ],
    "ferito": [
     "Alzare la paletta all'asta davanti alle guardie per un'ora: {A} non muove più la spalla."
    ],
    "male": [
     "{A} vince per sbaglio la statua più cara di Perfidi e tira fuori sigari di cioccolato: fuori dalla villa."
    ]
   }
  },
  "Il Medico Personale": {
   "tag": "",
   "festa": {
    "ok": [
     "All'ingresso la guardia chiede l'invito. {A} le guarda la lingua: «Lei sta male.» Porta spalancata.",
     "Il Commendatore tossisce in salone: con lo stetoscopio al collo, {A} passa gridando «Permesso, urgente!»"
    ],
    "perde": [
     "La guardia ha male al ginocchio e {A} le ordina di dire «muuu». Nessun medico lo farebbe: copertura addio."
    ],
    "ferito": [
     "Per convincere la guardia, {A} si prova la febbre col termometro gelato. Passa, ma coi brividi."
    ]
   },
   "guardie": {
    "ok": [
     "A ogni domanda {A} risponde «Dica trentatré»: le guardie lo dicono in coro e scordano il resto.",
     "«Che ci fa qui il dottore?» «Il Commendatore ha il singhiozzo.» Le guardie lasciano passare {A}."
    ],
    "perde": [
     "Il vero medico di Perfidi arriva con la borsa di pelle. {A} molla lo stetoscopio e si mimetizza."
    ],
    "ferito": [
     "«Faccia vedere una puntura!» {A} si esercita su un cuscino e si punge il dito."
    ],
    "male": [
     "{A} prescrive a Perfidi tre giorni senza statue di sé stesso. Offesissimo, chiama un taxi per il medico."
    ]
   }
  },
  "L'Architetto della Villa": {
   "tag": "",
   "festa": {
    "ok": [
     "«Ho disegnato io quella porta.» Il portiere si sposta rispettosamente e {A} entra con un rotolo.",
     "«Questa porta è storta!» {A} srotola il metro e il portiere, preoccupato, fa correre dentro l'architetto."
    ],
    "perde": [
     "Il portiere chiede dov'è il bagno. {A} lo manda nel ripostiglio delle scope: che architetto è?"
    ],
    "ferito": [
     "Il rotolo di disegni scivola di mano e {A} lo insegue per le scale. Un ginocchio scricchiola."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fermano {A}, che bussa sul muro: «Qui c'è un passaggio!» E c'è davvero: nessuno dubita più.",
     "«Lei dove va?» {A} spiega che il soffitto sta venendo giù: le guardie corrono a tenerlo con le mani."
    ],
    "perde": [
     "Perfidi domanda cosa c'è dietro una porta. {A} dice «una piscina»: è il suo bagno. Architetto finito."
    ],
    "ferito": [
     "{A} spiega alle guardie la scala a chiocciola con le mani e rimane con la testa che gira."
    ],
    "male": [
     "{A} vuole abbattere la parete con il ritratto preferito del padrone: il progetto finisce fuori dal cancello."
    ]
   }
  },
  "Il Critico Gastronomico": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} apre il taccuino sul gradino. Il portiere trema, fa un inchino e apre la porta.",
     "«Il suo viso ha poco sale», scrive {A}. Il portiere scappa a controllarsi allo specchio."
    ],
    "perde": [
     "{A} mangia il centrotavola finto e lo loda: «ottimo formaggio». Il critico è finito."
    ],
    "ferito": [
     "«Assaggi questo e dia un voto!» Il portiere porge un peperoncino a {A}, che entra con la bocca in fiamme."
    ]
   },
   "guardie": {
    "ok": [
     "A ogni domanda delle guardie {A} scrive un voto: «Tre.» Si vergognano e smettono di chiedere.",
     "«Portateci il suo panino!» Le guardie lo fanno e restano lì ad aspettare il giudizio di {A}."
    ],
    "perde": [
     "Perfidi vuole il verdetto sulla zuppa. {A} dice «uguale a quella della mensa»: un critico vero sa mentire."
    ],
    "ferito": [
     "Le guardie offrono al critico ogni cosa: {A} si ritrova con un mal di pancia a tre stelle."
    ],
    "male": [
     "{A} dà zero stelle alla cena di Perfidi: lui, offeso, fa servire il dolce fuori dal cancello."
    ]
   }
  },
  "Il Socio in Affari": {
   "tag": "",
   "festa": {
    "ok": [
     "La guardia chiede l'invito. {A} mostra una valigetta rossa uguale a quella di Perfidi: passa subito.",
     "All'ingresso {A} fa la stretta di mano segreta dei soci. La guardia la sbaglia, si vergogna e apre."
    ],
    "perde": [
     "La valigetta di {A} si spalanca alla porta: c'è solo un panino. Il portiere ride: socio finito."
    ],
    "ferito": [
     "La guardia conosce la stretta di mano segreta e la fa fortissimo. {A} entra con le dita a mazzetto."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie insistono con le domande. {A} parla di azioni, bilanci e margini: si addormentano in piedi.",
     "«Sono il socio al cinquanta per cento», dice {A}. Le guardie fanno mezzo inchino e passano oltre."
    ],
    "perde": [
     "Le guardie chiamano Perfidi: «Il suo socio?» «Io non ho soci!» {A} si infila tra le tende."
    ],
    "ferito": [
     "Cercando il contratto davanti alle guardie, {A} sfoglia duecento pagine e si taglia col foglio."
    ],
    "male": [
     "{A} firma il patto col nome vero senza pensarci: le guardie leggono e gli affari finiscono al cancello."
    ]
   }
  },
  "La Contessa": {
   "tag": "",
   "festa": {
    "ok": [
     "«Caro!» Il ventaglio di {A} sfiora il naso del portiere, che si inchina fino ai gradini.",
     "Per evitare l'invito la contessa sviene sul gradino, e due camerieri portano dentro {A} di peso."
    ],
    "perde": [
     "Il ventaglio di {A} si spezza: sul retro c'è scritto «Saluti dalle terme». Contessa di cartone."
    ],
    "ferito": [
     "La contessa scende le scale senza guardare, per fare scena: {A} si prende un bel bernoccolo."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono un nome: la contessa ne dice undici di fila. Cadono tutti dal sonno davanti a {A}.",
     "«Cara contessa, i documenti?» Un colpo di ventaglio di {A} e la guardia chiede perdono in ginocchio."
    ],
    "perde": [
     "La vera contessa arriva col barboncino e ride: {A} ha un titolo comprato al mercatino."
    ],
    "ferito": [
     "Sventagliare tutta la sera per sembrare una contessa: il polso di {A} resta rigido come un bastone."
    ],
    "male": [
     "La contessa prende il tè col mignolo alzato e se lo rovescia sul gatto. Fuori dal salone, {A} in carrozza."
    ]
   }
  },
  "Il Tecnico dell'Allarme": {
   "tag": "",
   "festa": {
    "ok": [
     "«L'allarme sta per suonare!» Il portiere si tappa le orecchie e spinge dentro {A} con la cassetta.",
     "«Il caveau sta suonando!» La guardia apre a {A} e porge pure il telecomando dell'allarme."
    ],
    "perde": [
     "{A} preme il tasto di prova e parte una canzone di Natale. Che tecnico!"
    ],
    "ferito": [
     "Il sensore dell'ingresso dà un bip nell'orecchio di {A}: entra con l'udito a metà."
    ]
   },
   "guardie": {
    "ok": [
     "«Che sta facendo?» «Provate voi a spegnerlo.» Le guardie passano la sera a schiacciare bottoni e {A} va.",
     "«Non tocchi nulla!» {A} stacca un filo colorato: silenzio. Le guardie ringraziano commosse."
    ],
    "perde": [
     "Il telecomando di {A} accende la TV invece dell'allarme: tecnico smascherato davanti al telegiornale."
    ],
    "ferito": [
     "Ispezionando il quadro davanti alle guardie, {A} si prende un pizzicotto di corrente sul naso."
    ],
    "male": [
     "{A} preme un bottone e si spalanca il recinto dei mastini, che invadono il salone: tecnico fuori."
    ]
   }
  },
  "Lo Scienziato Pazzo": {
   "tag": "",
   "festa": {
    "ok": [
     "Coi capelli dritti e il camice, {A} urla alla porta: «Ci sono quasi!» Nessuno osa fermare la scienza.",
     "Alla porta {A} tira fuori una provetta che fuma: la guardia apre e arretra di tre passi."
    ],
    "perde": [
     "Un colpo di vento porta in fontana la parrucca di {A}: sotto c'è una pettinata perfetta. Niente genio."
    ],
    "ferito": [
     "La provetta di {A} fa «puf» sul più bello. Si entra lo stesso, ma senza un sopracciglio."
    ]
   },
   "guardie": {
    "ok": [
     "«Che ci fa lì?» {A} spiega il raggio per rimpicciolire le guardie, che se ne vanno di corsa.",
     "Perfidi vede quei capelli e vuole assumere subito {A} per il piano malvagio. Le guardie si inchinano."
    ],
    "perde": [
     "Quanto fa due più due? «Una melanzana», risponde {A}. Nemmeno un pazzo direbbe così: bocciatura."
    ],
    "ferito": [
     "Per spaventare le guardie, {A} ride come un genio del male e si strozza. Resta un singhiozzo cattivo."
    ],
    "male": [
     "La formula di {A} riempie di schiuma il salone. Le guardie, insaponate, portano il genio all'uscita."
    ]
   }
  },
  "Il Campione di Poker": {
   "tag": "",
   "festa": {
    "ok": [
     "Occhiali scuri e faccia di marmo: {A} fissa il portiere finché lui cede e apre.",
     "«Vedo!» {A} scommette con il portiere di avere l'invito. Lui non ha il coraggio e fa strada."
    ],
    "perde": [
     "{A} fa volare le carte con le dita: sono tutte uguali, assi di cuori. Il campione è finito."
    ],
    "ferito": [
     "Per non muovere un muscolo alla porta, {A} si blocca la mascella. Ora parla a denti stretti."
    ]
   },
   "guardie": {
    "ok": [
     "Domande a raffica, ma la faccia di {A} non si muove: dopo un minuto le guardie abbassano gli occhi.",
     "Le guardie propongono una mano al tavolo verde. Stanno lì a pensare un'ora e {A} le saluta."
    ],
    "perde": [
     "Si gioca davvero: {A} mostra le carte al contrario e chiede quante sono. Fine del campione."
    ],
    "ferito": [
     "Il bluff più lungo della storia: {A} resta senza sbattere le palpebre e gli occhi lacrimano."
    ],
    "male": [
     "{A} sfida il Commendatore a poker e cala un due di picche: Perfidi ride e fa accompagnare fuori il campione."
    ]
   }
  },
  "La Direttrice del Museo": {
   "tag": "",
   "festa": {
    "ok": [
     "«Devo vedere il quadro: è falso!» Il portiere sbianca e porta subito {A} dentro, di corsa.",
     "Lente all'occhio, {A} studia il portone: «Del Settecento!» Il portiere lo spalanca per non sporcarlo."
    ],
    "perde": [
     "Il portiere chiede chi ha dipinto la Gioconda e {A} risponde «mia zia». Direttrice finita."
    ],
    "ferito": [
     "Scrutando il portone con la lente al sole, {A} si scotta il naso."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fermano {A}, che punta la lente sul loro naso: «Siete autentiche?» Corrono a controllarsi.",
     "{A} sposta il quadro di un millimetro e sospira. Le guardie restano mute, attente e immobili."
    ],
    "perde": [
     "Perfidi mostra un suo dipinto: {A} lo loda capovolto. Una direttrice vera se ne sarebbe accorta."
    ],
    "ferito": [
     "Stare in punta di piedi davanti a un quadro per le guardie: {A} ha un crampo al polpaccio."
    ],
    "male": [
     "{A} dichiara falso un ritratto del padrone: era Perfidi in posa nella cornice. Offeso, apre il cancello."
    ]
   }
  },
  "Il Pilota dell'Elicottero": {
   "tag": "",
   "festa": {
    "ok": [
     "Con cuffie e occhiali, {A} dice alla porta che il Commendatore aspetta il volo delle nove. Passa subito.",
     "«Il pilota dell'elicottero sono io: senza di me non si parte!» La folla si apre e {A} entra di corsa."
    ],
    "perde": [
     "«Come si atterra?» {A} risponde «col freno a mano». Il portiere sbianca: non è un pilota."
    ],
    "ferito": [
     "Il portiere chiede di imitare l'elica. {A} gira le braccia così forte che ora non si fermano."
    ]
   },
   "guardie": {
    "ok": [
     "Brevetto? {A} sventola la patente della bici, plastificata: scatta il saluto militare.",
     "«Perché gira per le stanze?» «Cerco il vento.» Le guardie aprono tutte le finestre per aiutare {A}."
    ],
    "perde": [
     "Perfidi vuole volare subito. {A} cerca il volante e le marce: non è un pilota, e ormai lo sanno tutti."
    ],
    "ferito": [
     "Sul tetto, per mostrare l'elica alle guardie, {A} fa mezz'ora di giri. La nausea resta."
    ],
    "male": [
     "L'elicottero è acceso: {A} tira una leva a caso e le pale spettinano il Commendatore. Taxi per il pilota."
    ]
   }
  },
  "L'Ambasciatore": {
   "tag": "",
   "festa": {
    "ok": [
     "Venti medaglie che tintinnano: {A} entra cantando l'inno e il portiere si mette sull'attenti.",
     "«Immunità diplomatica.» {A} non sa cosa vuol dire, ma nemmeno il portiere. Il portone si apre."
    ],
    "perde": [
     "Una medaglia di {A} si apre: dentro c'è cioccolata. Il portiere la mangia e capisce tutto."
    ],
    "ferito": [
     "Il peso delle medaglie tira {A} in avanti: l'ambasciatore entra curvo come un punto di domanda."
    ]
   },
   "guardie": {
    "ok": [
     "Alle domande {A} risponde con l'inno. Le guardie stanno sull'attenti venti strofe senza muoversi.",
     "Le guardie vogliono i documenti: {A} stringe tante di quelle mani che arriva in fondo al corridoio."
    ],
    "perde": [
     "Telefona il vero ambasciatore: è a casa in ciabatte. Le medaglie di {A} non ingannano più nessuno."
    ],
    "ferito": [
     "Dopo mille inchini diplomatici davanti alle guardie, {A} ha un bel male al collo."
    ],
    "male": [
     "{A} dichiara guerra al buffet per sbaglio. Il Commendatore rispedisce l'ambasciata a casa sua."
    ]
   }
  },
  "Il Maestro d'Orchestra": {
   "tag": "r",
   "festa": {
    "ok": [
     "{A} agita la bacchetta davanti al portiere: l'orchestra aspetta. Lui apre a tempo di valzer.",
     "Il portiere vuole l'invito, {A} gli dà l'attacco e lui canta senza pensare. La porta si apre."
    ],
    "perde": [
     "La bacchetta di {A} si spezza sul portone: era un grissino. Al maestro non crede più nessuno."
    ],
    "ferito": [
     "Dirigendo il portiere con troppa foga, {A} si tira il collo con un colpo di testa teatrale."
    ]
   },
   "guardie": {
    "ok": [
     "«Il suo nome?» {A} alza la bacchetta: «Silenzio!». Le guardie restano mute ad aspettare l'attacco.",
     "«Ci manca un triangolo!» {A} arruola le guardie: passano la sera a contare le battute."
    ],
    "perde": [
     "Il trombone chiede il tempo e {A} risponde «le due e mezza». Il maestro è finito."
    ],
    "ferito": [
     "Un finale fortissimo davanti alle guardie: il braccio di {A} resta a mezz'aria."
    ],
    "male": [
     "{A} dirige l'inno di Perfidi e parte la sigla delle previsioni del tempo: il maestro finisce in strada."
    ]
   }
  },
  "Il Notaio di Famiglia": {
   "tag": "",
   "festa": {
    "ok": [
     "Alla porta {A} legge un testamento strappalacrime: al terzo paragrafo la guardia apre piangendo.",
     "«C'è un'eredità da firmare!» Perfidi apre di persona e offre a {A} la sua poltrona."
    ],
    "perde": [
     "Il portiere tira fuori un suo contratto: {A} lo legge alla rovescia. Notaio bocciato sul portone."
    ],
    "ferito": [
     "Alla porta {A} mette timbri su inviti, muri e guardia. Si entra, ma il polso del notaio non si piega più."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie chiedono documenti, {A} risponde che i documenti li controlla il notaio. Glieli danno tutti.",
     "{A} legge ad alta voce un atto di quaranta pagine. Le guardie, stese sui divani, non fanno più domande."
    ],
    "perde": [
     "Perfidi vuole lasciare la villa al gatto: {A} chiede al gatto un documento. Nessun notaio lo farebbe."
    ],
    "ferito": [
     "Per le guardie {A} legge un atto intero senza respirare. Resta un bel fiatone da mantice."
    ],
    "male": [
     "{A} fa firmare al Commendatore un foglio a caso: è il menù. «Falso notaio!» La porta si chiude alle spalle."
    ]
   }
  },
  "L'Allenatore della Nazionale": {
   "tag": "",
   "festa": {
    "ok": [
     "Con la tuta e il fischietto, {A} arriva: il portiere dimentica l'invito e detta la formazione.",
     "«Faccia giocare mio nipote!» {A} promette la maglia numero dieci e il portiere apre commosso."
    ],
    "perde": [
     "«Cos'è il fuorigioco?» {A} indica il parcheggio. Il portiere strappa il cartellino di allenatore."
    ],
    "ferito": [
     "Tutti chiedono un palleggio dimostrativo: {A} fa mezzo tiro e resta con la gamba tirata."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fermano {A}: «Chi gioca domenica?». Litigano tra loro sul modulo e spariscono.",
     "Gli invitati corrono con consigli sulla squadra. Le guardie non riescono nemmeno a raggiungere {A}."
    ],
    "perde": [
     "Un invitato mostra la partita in diretta: il vero allenatore è in panchina. La tuta di {A} non inganna più."
    ],
    "ferito": [
     "A forza di urlare schemi alle guardie, {A} resta con la voce da arbitro col raffreddore."
    ],
    "male": [
     "{A} mette il Commendatore in panchina davanti agli ospiti: Perfidi, offeso, espelle l'allenatore."
    ]
   }
  },
  "La Figlia Segreta del Cattivo": {
   "tag": "",
   "festa": {
    "ok": [
     "«Papà!» grida {A} sul portone. Il portiere, con le lacrime agli occhi, apre all'istante.",
     "Il portiere guarda l'album di foto di {A} e trova un naso uguale a quello di Perfidi. Via libera."
    ],
    "perde": [
     "Il portiere sfoglia l'album di {A}: nelle foto c'è ancora la famiglia finta delle cornici. Figlia bruciata."
    ],
    "ferito": [
     "Per commuovere il portiere {A} gli salta al collo con la rincorsa: entra con una spalla storta."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande, {A} sfoglia le foto da piccoli. Piangono tutte nel fazzoletto.",
     "Perfidi abbraccia {A} senza farsi domande: ha sempre voluto qualcuno che lo chiami papà."
    ],
    "perde": [
     "{A} sbaglia il compleanno del papà di un mese intero. La scena del ritorno non regge più."
    ],
    "ferito": [
     "L'abbraccio di Perfidi è così stretto che {A} resta col fiato corto."
    ],
    "male": [
     "La nonna strizza gli occhi su {A}: «Il naso di famiglia si stacca?» Si stacca: cancello."
    ]
   }
  },
  "Il Mago della Serata": {
   "tag": "",
   "festa": {
    "ok": [
     "Niente invito? {A} lo tira fuori dall'orecchio della guardia. Lei batte le mani e apre la porta.",
     "«Il suo nome?» {A} le affida il coniglio del mago. Con quello in braccio, la guardia non ferma nessuno."
    ],
    "perde": [
     "Dalla manica di {A} piovono dodici carte, un uovo e le istruzioni del trucco. Il mago è già finito."
    ],
    "ferito": [
     "Il coniglio affamato rosicchia la giacca di {A}: il mago entra con una manica sola."
    ]
   },
   "guardie": {
    "ok": [
     "«Chi è lei?» {A} entra nella cassa del mago e non c'è più. Le guardie scappano a gambe levate.",
     "«Ci faccia vedere!» {A} fa sparire il loro fischietto. Lo cercano fino a mezzanotte e si scordano il mago."
    ],
    "perde": [
     "Dal cilindro di {A} cade il doppio fondo, con dentro il coniglio che saluta. Addio mago."
    ],
    "ferito": [
     "Per il taglio in due davanti alle guardie, {A} si incastra nella scatola: schiena a fisarmonica."
    ],
    "male": [
     "{A} fa sparire la parrucca del Commendatore e non sa farla tornare. Le guardie riportano il mago a casa."
    ]
   }
  },
  "Il Maggiordomo Nuovo": {
   "tag": "",
   "festa": {
    "ok": [
     "In punta di piedi, vassoio d'argento in mano, {A} passa accanto al portiere senza fare rumore.",
     "«Il signore attende il suo tè.» Il portiere apre senza fiatare davanti al passo da maggiordomo di {A}."
    ],
    "perde": [
     "Il vassoio d'argento di {A} cade con un fracasso da orchestra: nessun maggiordomo vero lo farebbe."
    ],
    "ferito": [
     "{A} tiene il vassoio con due dita tutto il tempo per fare scena: ora il mignolo trema."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie cercano un intruso. {A} porta ombrelli, pantofole e tisane: «Il signore desidera?»",
     "Senza un fruscio, {A} scivola fra le guardie: una affida il cappotto a quell'ombra e se ne va."
    ],
    "perde": [
     "Il campanello suona e {A} va ad aprire la porta del forno. Addio maggiordomo."
    ],
    "ferito": [
     "A forza di stare in ombra, {A} inciampa nelle proprie ghette e si storta un piede."
    ],
    "male": [
     "{A} annuncia agli ospiti «la cena è servita» alle tre di notte. Perfidi mostra la porta."
    ]
   }
  },
  "Lo Stilista Famoso": {
   "tag": "",
   "festa": {
    "ok": [
     "«Con quella giacca?!» Il portiere arrossisce e fa entrare {A}: serve subito uno stilista.",
     "Forbici in mano, {A} punta le cravatte fuori moda: gli invitati in fila scappano e la porta è libera."
    ],
    "perde": [
     "Un orlo da sistemare sul portone: {A} usa la spillatrice. Uno stilista vero sviene al pensiero."
    ],
    "ferito": [
     "Per mostrare il nodo perfetto, {A} si stringe il papillon al collo. Entra, ma paonazzo e senza fiato."
    ]
   },
   "guardie": {
    "ok": [
     "Prima della prima domanda {A} grida «Fermi!» e appunta spilli: le guardie non osano respirare.",
     "«Documenti!» «Prima quei pantaloni!» Le guardie corrono a cambiarsi e il corridoio è tutto di {A}."
    ],
    "perde": [
     "Il Commendatore prova il vestito dello stilista: una manica sola e tre colletti. {A} scappa nel guardaroba."
    ],
    "ferito": [
     "Le guardie vogliono un orlo al volo: {A} cuce e si attacca la manica al pantalone. Ora cammina piegato."
    ],
    "male": [
     "Per un orlo veloce, {A} cuce il Commendatore al divano. Lo stilista finisce al cancello con ago e filo."
    ]
   }
  },
  "Il Cattivo di un'Altra Villa": {
   "tag": "r",
   "festa": {
    "ok": [
     "Una risata malvagia di {A} e il portiere risponde con la sua. Tra colleghi niente invito.",
     "Con il mantello nero e un gatto di peluche, {A} si presenta: «Riunione di categoria.» Aperto!"
    ],
    "perde": [
     "{A} prova a ridere da cattivo ed esce un chiocciare da nonna. Il mantello non inganna più."
    ],
    "ferito": [
     "La risata malvagia dura troppo: {A} entra con il mal di pancia da ridere."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie chiedono chi è. {A} propone un piano per rubare la luna: prendono appunti e vanno.",
     "Perfidi e {A} si scambiano risate diaboliche per un'ora. Le guardie pensano: sono soci, lasciamoli."
    ],
    "perde": [
     "Il cattivo vero dell'altra villa manda una cartolina: è al mare. Il mantello di {A} non serve più."
    ],
    "ferito": [
     "La mano che accarezza il gatto finto va a memoria: a {A} resta un braccio a gancio."
    ],
    "male": [
     "{A} dice che la sua villa è più bella di quella di Perfidi: la riunione finisce al cancello."
    ]
   }
  },
  "Il Presidente del Fan Club del Cattivo": {
   "tag": "",
   "festa": {
    "ok": [
     "Spilletta e poster di Perfidi: {A} canta «Commendatore, sei il migliore» e il portiere apre.",
     "Il poster gigante tra le braccia di {A} è di Perfidi: il portiere apre per non fare torto al capo."
    ],
    "perde": [
     "Sul retro del poster di {A} c'è il cantante del momento. Il fan club ha un solo idolo."
    ],
    "ferito": [
     "L'inno del fan club va cantato tutto, sedici strofe: {A} entra senza più un filo di saliva."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie insistono, {A} distribuisce spillette e tessere. Ora sono iscritte e non fanno domande.",
     "Perfidi si commuove davanti al poster e abbraccia {A}: «Ho un fan!» Le guardie fanno coro."
    ],
    "perde": [
     "{A} non sa dire quante statue ha Perfidi: un vero fan le conta a memoria. Tessera stracciata."
    ],
    "ferito": [
     "Il presidente fa mille foto con la spilletta: {A} ha la mascella che duole per il sorriso."
    ],
    "male": [
     "«La statua più bella? Quella del parco comunale!» Perfidi straccia la tessera e accompagna fuori {A}."
    ]
   }
  },
  "Il Collaudatore di Caveau": {
   "tag": "",
   "festa": {
    "ok": [
     "«Il caveau scricchiola, l'ho sentito dal cancello!» Il portiere impallidisce e fa correre {A} dentro.",
     "«Controllo porte blindate» sul cartellino: con grande garbo la guardia accompagna {A} fino al caveau."
    ],
    "perde": [
     "La guardia ha perso le chiavi di casa: {A} le prova tutte e non apre niente. Addio collaudatore."
    ],
    "ferito": [
     "Per dimostrare che è del mestiere, {A} picchia sulla porta blindata. Ora ha il pollice grosso il doppio."
    ]
   },
   "guardie": {
    "ok": [
     "«Il collaudo si fa al buio e senza pubblico.» Le guardie escono in punta di piedi e {A} lavora in pace.",
     "Rotella in mano, {A} mormora «tic... tac... mmm»: le guardie ascoltano zitte e se ne vanno."
    ],
    "perde": [
     "«Apra il frigo!» {A} tira la maniglia dal lato dei cardini: collaudatore bocciato all'istante."
    ],
    "ferito": [
     "La porta del caveau si chiude sul lembo della giacca di {A}. Si esce a metà, con lo strappo."
    ],
    "male": [
     "{A} gira la combinazione a caso e suona l'allarme di tutta la villa. Collaudo fallito, si esce."
    ]
   }
  },
  "La Regina in Vacanza": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} saluta con la manina da regina e il portiere fa un inchino così profondo che si passa. ¦ È ancora lì.",
     "«Nome?» {A} indica i due corgi: «Loro garantiscono per me.» Il portiere non osa contraddire un cane reale. ¦ Uno fa pure il cenno di sì."
    ],
    "perde": [
     "Nel flash della foto si vede che la corona di {A} è di cartone: fine del regno, si torna in borghese."
    ],
    "ferito": [
     "Il portiere fa il baciamano e stringe così forte che {A} entra in villa con la mano che dorme."
    ]
   },
   "guardie": {
    "ok": [
     "«I documenti?» «Sono sulle monete», sospira {A}. Le guardie guardano un soldino e si inchinano.",
     "«Che fa qui?» «Cerco il mio corgi.» Le guardie frugano sotto i divani e lasciano campo libero a {A}."
    ],
    "perde": [
     "Al telegiornale la vera regina inaugura un ponte, in diretta. {A} posa la corona dietro un vaso."
    ],
    "ferito": [
     "«Ci insegni l'inchino!» chiedono le guardie: {A} si piega troppo e resta a metà, come una sedia."
    ],
    "male": [
     "Alle cinque servono il tè: {A} intinge il biscotto e risucchia come un lavandino. Espulsione reale. ¦ Il biscotto è disperso."
    ]
   }
  },
  "Il Presidente di un'Isola Lontana": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} arriva con sei collane di fiori e l'inno nel telefono: il portiere si mette la mano sul cuore e apre.",
     "«Il suo Paese?» {A} indica un puntino sul mappamondo dell'ingresso. Sotto c'è una mosca, ma si entra. ¦ Capitale: la mosca."
    ],
    "perde": [
     "Il telefono di {A} fa partire il jingle di un supermercato al posto dell'inno. Presidenza finita. ¦ Tre per due sulle zucchine."
    ],
    "ferito": [
     "Il portiere mette a {A} una corona di fiori pungenti: ora cammina col mento all'insù."
    ]
   },
   "guardie": {
    "ok": [
     "«Documenti!» {A} mostra un francobollo con la sua faccia. Le guardie lo ammirano e si inchinano.",
     "«Dov'è quest'isola?» {A} disegna la rotta su un tovagliolo e loro litigano sul nord."
    ],
    "perde": [
     "Il capo delle guardie ha fatto le vacanze lì: l'isola è uno scoglio con un gabbiano. {A} si leva le collane. ¦ Il gabbiano non conferma."
    ],
    "ferito": [
     "{A} canta l'inno intero in piedi davanti alle guardie e resta con la voce a fischio."
    ],
    "male": [
     "{A} pianta la bandiera dell'isola nella torta di Perfidi: il Commendatore rispedisce tutto oltremare."
    ]
   }
  },
  "Il Padrone dello Yacht Accanto": {
   "tag": "",
   "festa": {
    "ok": [
     "«Passavo di qui, siamo vicini di molo!» {A} si sistema il cappellino e il portiere fa largo.",
     "Il portiere cerca il nome sulla lista. {A} parla di ancore per dieci minuti: pur di smettere, apre. ¦ Stava per chiedere le ferie."
    ],
    "perde": [
     "«Che barca ha?» {A} ci pensa e risponde «un pedalò». Il portiere ride e il cappellino torna in tasca."
    ],
    "ferito": [
     "Per sembrare di mare, {A} dondola come sul ponte e sbatte il ginocchio sullo stipite dell'ingresso."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande e {A} le invita tutte in crociera sabato. Corrono a fare la valigia.",
     "«Ha l'invito?» «È sullo yacht, andiamo a prenderlo?» Nessuna guardia ha voglia: {A} prosegue."
    ],
    "perde": [
     "Il vero padrone dello yacht entra con lo stesso cappellino. {A} lo lancia in un cespuglio e fila via. ¦ Due cappellini sono troppi."
    ],
    "ferito": [
     "Le guardie vogliono vedere un nodo marinaro. {A} ci infila due dita e restano legate fino all'alba."
    ],
    "male": [
     "{A} suona la sirena da barca in mezzo al salone: il Commendatore, assordato, rimanda tutto al molo."
    ]
   }
  },
  "La Nonna del Cattivo": {
   "tag": "",
   "festa": {
    "ok": [
     "Con lo scialle, {A} dà un pizzicotto al portiere: «Come sei magro!» E lui, commosso, fa passare.",
     "«Nonna?!» Il portiere vede {A} con la torta di mele e si mette in fila per una fetta: porta libera."
    ],
    "perde": [
     "La vera nonna fischia a ogni parola: il portiere aspetta un fischio da {A}, che non arriva. Addio scialle."
    ],
    "ferito": [
     "Per fare la nonna, {A} sale i gradini a schiena curva e in cima non si raddrizza più."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono i documenti, {A} tira fuori i biscotti: a bocca piena non fanno più domande.",
     "«Lei dove va?» «A vedere se il mio nipotino ha mangiato!» La squadra si scansa, commossa. {A} avanti."
    ],
    "perde": [
     "Un lampadario si porta via la parrucca grigia di {A}: senza capelli bianchi la nonna non convince più."
    ],
    "ferito": [
     "{A} imbocca una guardia con la minestra e lei, golosa, morde pure il dito: ora pulsa."
    ],
    "male": [
     "{A} infila a Perfidi tre maglie di lana in agosto: lui, bollito, rimanda la nonna a casa."
    ]
   }
  },
  "Il Compagno di Scuola del Cattivo": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} mostra al portiere la foto di classe: il bimbo con le orecchie a sventola è Perfidi. Si entra subito.",
     "«Lo chiamavamo Polpetta!» urla {A}. Il Commendatore fa entrare di corsa chiunque sappia quel nome. ¦ Lui arrossisce fino alle orecchie."
    ],
    "perde": [
     "«Il nome del prof di latino?» {A} risponde «Prof». Il portiere strappa la foto di classe."
    ],
    "ferito": [
     "Il saluto segreto della classe prevede un salto col tacco. {A} lo fa per il portiere e zoppica."
    ]
   },
   "guardie": {
    "ok": [
     "«Lei chi è?» {A} racconta la gita in cui Perfidi pianse sul pullman. Le guardie, commosse, fanno passare.",
     "«Documenti!» {A} mostra un diario firmato «Perfidi, seconda B»: le guardie scattano sull'attenti."
    ],
    "perde": [
     "Perfidi guarda {A}: «Io ho studiato a casa, col precettore.» La storia del compagno crolla qui."
    ],
    "ferito": [
     "Per ricordare i vecchi tempi le guardie vogliono giocare a campana: {A} atterra storto sul ginocchio."
    ],
    "male": [
     "{A} scrive «Polpetta» sulla statua del Commendatore, come a scuola. Nota sul diario e fuori dalla villa."
    ]
   }
  },
  "Il Regista del Film sul Cattivo": {
   "tag": "",
   "festa": {
    "ok": [
     "«Azione!» urla {A}. Il portiere crede di essere in scena e apre la porta con un sorriso da attore. ¦ Buona la prima.",
     "{A} inquadra il portiere con le dita: «Ha un profilo da protagonista!» Lui si volta di profilo e si entra."
    ],
    "perde": [
     "{A} dice di girare un film su Perfidi e il portiere chiede la cinepresa: c'è solo un binocolo finto."
    ],
    "ferito": [
     "{A} urla «taglia!» troppo forte davanti all'ingresso e si ritrova con un filo di voce."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande? {A} le trasforma in comparse: «Lei guardi il muro.» E loro lo guardano a lungo.",
     "«Che ci fa nel corridoio?» «Cerco la location.» Le guardie corrono a spostare i mobili per {A}."
    ],
    "perde": [
     "La guardia legge il copione di {A}: solo scarabocchi e la lista della spesa. Ciak finito."
    ],
    "ferito": [
     "Per spiegare la scena, {A} si butta a terra in slow motion e prende una botta al gomito."
    ],
    "male": [
     "{A} fa recitare a Perfidi la parte del perdente. Lui, offeso, manda tutta la troupe a casa. ¦ Doveva pure piangere."
    ]
   }
  },
  "Il Critico d'Arte": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} fissa lo zerbino per un minuto: «Capolavoro.» Il portiere, fiero del suo zerbino, spalanca.",
     "Il portiere chiede l'invito. «Lei è un'opera vivente», sussurra {A}. Lui arrossisce e si fa da parte."
    ],
    "perde": [
     "{A} dice «brutta» guardando la statua di Perfidi proprio davanti al portiere. Addio titolo di esperto."
    ],
    "ferito": [
     "{A} si avvicina troppo a un quadro per giudicarlo e rimbalza col naso sulla cornice."
    ]
   },
   "guardie": {
    "ok": [
     "«Lei chi è?» {A} indica un estintore e sussurra «Genio». Le guardie restano a fissarlo, commosse.",
     "«Documenti!» «Non si disturba chi contempla.» Le guardie fanno silenzio e {A} scivola avanti."
    ],
    "perde": [
     "La guardia mostra il suo disegno al contrario e {A} lo chiama capolavoro: la recita finisce lì."
    ],
    "ferito": [
     "Per non muovere un muscolo davanti alle guardie, {A} resta col sopracciglio alzato tutta la notte."
    ],
    "male": [
     "{A} stronca il ritratto di Perfidi: «Troppo mento.» Il Commendatore, offeso, chiude mostra e serata."
    ]
   }
  },
  "Il Campione del Mondo di Scacchi": {
   "tag": "",
   "festa": {
    "ok": [
     "Al «l'invito?», {A} si gratta il mento e pensa così a lungo che il portiere apre per educazione.",
     "«Scacco!» dice {A} puntando il portiere. Lui si sposta di lato, come da regolamento, e la porta è libera."
    ],
    "perde": [
     "Il portiere tira fuori una scacchiera: {A} dice che il cavallo va sempre dritto. Titolo revocato."
    ],
    "ferito": [
     "Durante la coda {A} pensa col mento sulla mano così a lungo che il polso si addormenta."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono parlare, ma {A} fa «sssh, sto calcolando». Nessuna osa interrompere un genio. ¦ Aspettano ancora.",
     "«Cosa cerca quaggiù?» «La mossa trenta», risponde {A}. Le guardie se ne vanno in punta di piedi."
    ],
    "perde": [
     "Il nipote del capo, sei anni, sfida {A} e vince in tre mosse. La fama di campione si spegne lì. ¦ Poi chiede un gelato."
    ],
    "ferito": [
     "Per far vedere che pensa, {A} strizza gli occhi davanti alla guardia e per un'ora non li riapre."
    ],
    "male": [
     "Nel fare la sua mossa {A} rovescia la statuetta d'oro di Perfidi. «Scacco matto», dice lui, e apre il portone."
    ]
   }
  },
  "Il Pilota di Formula Uno": {
   "tag": "",
   "festa": {
    "ok": [
     "In tuta e casco sotto il braccio, {A} chiede al portiere «Un cambio gomme?» E lui, felice, apre i box. ¦ Quattro gomme, subito.",
     "Il portiere vuole l'invito: {A} stappa l'aranciata, gli allaga la lista e nessuno sa più chi manca."
    ],
    "perde": [
     "«Che rumore fa la sua macchina?» {A} fa «cicì cicì». Il portiere sa che così non fa nessun motore."
    ],
    "ferito": [
     "Il casco di {A} si chiude a scatto sul labbro davanti al portiere: ora parla come un canotto."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie bloccano {A}, che firma la divisa di una di loro con l'autografo del podio: scatta la fila.",
     "«Dove corre?» «Al giro veloce!» Le guardie si spostano ai lati con bandierine immaginarie. {A} passa."
    ],
    "perde": [
     "La guardia chiede di parcheggiare la sua utilitaria e {A} la incastra nella fontana. Fine carriera. ¦ La fontana era in pole."
    ],
    "ferito": [
     "{A} mima le curve per convincere le guardie, sbanda contro un vaso e si storce la caviglia."
    ],
    "male": [
     "{A} spruzza l'aranciata anche su Perfidi per festeggiare. Lui, appiccicoso, chiude gara e festa."
    ]
   }
  },
  "Il Giudice del Premio «Villa dell'Anno»": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} mostra un blocco e una matita: «Parto dall'ingresso.» Il portiere lucida la maniglia e apre.",
     "Il portiere sente «premio Villa dell'Anno» e stende il tappeto rosso davanti a {A}."
    ],
    "perde": [
     "{A} dà tre su dieci al portone. Il portiere, ferito, fa controllare: quel premio non esiste. ¦ Secondo lui valeva otto."
    ],
    "ferito": [
     "{A} passa il dito sulla soglia a caccia di polvere e ci si conficca una scheggia."
    ]
   },
   "guardie": {
    "ok": [
     "{A} scrive sul blocco «guardie scortesi: meno due». Scattano tutte a porgere sedie.",
     "«Cosa ci fa in salone?» «Valuto i cuscini.» Le guardie li sprimacciano tutti e nessuna guarda {A}."
    ],
    "perde": [
     "Dal blocco di {A} cadono i voti: c'è disegnata solo una faccina. La giuria si scioglie."
    ],
    "ferito": [
     "Per giudicare il lampadario, {A} guarda in su così a lungo che il collo non torna giù."
    ],
    "male": [
     "{A} dà il premio alla villa del vicino. Perfidi diventa viola e accompagna la giuria al portone."
    ]
   }
  },
  "L'Antiquario": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} annusa il portone: «Del Settecento!» Il portiere, fiero, lo spalanca per farlo vedere meglio. ¦ Era di compensato.",
     "«Invito?» {A} valuta il campanello un milione: il portiere molla la lista e corre ad assicurarlo."
    ],
    "perde": [
     "{A} esalta un vaso «antichissimo» e il portiere legge sotto «lavabile in lavastoviglie»."
    ],
    "ferito": [
     "Per controllare il tarlo, {A} appoggia l'orecchio al portone proprio mentre lo aprono. Orecchio a palla."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fermano {A}, che stima il bottone di una divisa: rarissimo. Se lo guardano per un'ora.",
     "«Che ci fa vicino al quadro?» «Lo salvo dalla polvere», dice {A}. Le guardie reggono la scala."
    ],
    "perde": [
     "{A} si siede per dimostrare la solidità di una sedia del Settecento. Crac: fine della carriera. ¦ Anche i tarli ridono."
    ],
    "ferito": [
     "{A} soffia sulla polvere di un libro antico davanti alla guardia e starnutisce fino a domattina."
    ],
    "male": [
     "{A} dichiara falsa la statua preferita di Perfidi. Lui, ferito nell'anima, indica subito il portone."
    ]
   }
  },
  "L'Esperto di Diamanti": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} mette la lente sull'occhio del portiere: «Occhi da diamante!» Lui, lusingato, spalanca la porta.",
     "Il portiere mostra l'anello di fidanzamento per un parere: {A} dice «splendido» e passa tra le lacrime."
    ],
    "perde": [
     "{A} valuta un cubetto di ghiaccio centomila euro e il cubetto si scioglie davanti al portiere. ¦ L'affare è diventato acqua."
    ],
    "ferito": [
     "A forza di strizzare l'occhio nella lente, {A} entra con un cerchio rosso intorno come un panda."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande, {A} tira fuori la lente: tutte porgono i loro anelli in fila indiana.",
     "«Cosa cerca?» «Il brillante perduto.» Le guardie si mettono carponi a frugare e {A} ha il corridoio."
    ],
    "perde": [
     "La guardia porge un tappo di bottiglia e {A} lo stima come un diamante rosa: addio lente."
    ],
    "ferito": [
     "{A} si appoggia la lente fredda sull'occhio davanti alle guardie e ora vede tutto ingrandito: inciampa."
    ],
    "male": [
     "{A} dichiara di vetro il diamante preferito di Perfidi. Lui, ferito, mette fuori perito e lente."
    ]
   }
  },
  "L'Avvocato del Cattivo": {
   "tag": "",
   "festa": {
    "ok": [
     "Il portiere chiede il nome: {A} risponde «Il mio cliente non vuole attese» e la porta si apre.",
     "{A} tira fuori un codice enorme: «Vuole una causa per averci fatto aspettare?» Il portiere si scansa."
    ],
    "perde": [
     "«Mi legga l'articolo due», chiede il portiere: {A} legge il menu della pizzeria. Addio toga."
    ],
    "ferito": [
     "Per fare scena, {A} sbatte la mano sul registro del portiere: entra, ma la mano si gonfia come un guanto."
    ]
   },
   "guardie": {
    "ok": [
     "«Dove va?» «Non rispondo, e nemmeno voi.» Le guardie, confuse, restano mute mentre {A} passa. ¦ Silenzio contagioso.",
     "Le guardie frugano le tasche di {A}, che chiede un mandato in triplice copia. Ci rinunciano tutte."
    ],
    "perde": [
     "Arriva il vero avvocato di Perfidi con sei faldoni. {A} molla la toga e si infila dietro una tenda."
    ],
    "ferito": [
     "A forza di urlare «obiezione!» alle guardie, {A} resta senza voce e ora obietta solo a gesti."
    ],
    "male": [
     "{A} fa firmare a Perfidi un foglio a caso: era lo sfratto di tutti gli invitati. Si esce in fila."
    ]
   }
  },
  "Il Direttore del Casinò": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} infila una fiche nel taschino del portiere: «La casa vince sempre.» Lui crede di aver vinto e apre.",
     "Il portiere chiede il nome, {A} lancia una moneta: «Se è croce, entro.» È croce. Lui non discute."
    ],
    "perde": [
     "Il portiere chiede quanti assi abbia un mazzo: {A} ne conta sette. Il casinò chiude per sempre."
    ],
    "ferito": [
     "{A} mescola le carte per fare scena e si pizzica un dito: entra con l'indice duro come un grissino."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fermano {A}, che le invita a una partita di tombola: il corridoio si svuota in un lampo.",
     "«Documenti!» {A} fa sparire tre fiches dietro l'orecchio della guardia. Applausi e nessun controllo. ¦ La guardia vuole il bis."
    ],
    "perde": [
     "La guardia cerca sulla mappa il casinò di {A}: è il bar sotto casa. Addio direzione."
    ],
    "ferito": [
     "Per convincere le guardie, {A} fa saltare una moneta col pollice e la prende in un occhio."
    ],
    "male": [
     "{A} vince a Perfidi la statua d'oro a carta più alta: il Commendatore chiude il tavolo e caccia il banco."
    ]
   }
  },
  "L'Istruttore delle Guardie": {
   "tag": "",
   "festa": {
    "ok": [
     "Il portiere alza la mano per l'invito e {A} grida «Attenti!»: lui scatta dritto come un palo e lascia passare.",
     "«Esame a sorpresa!» {A} fa fare venti flessioni al portiere, poi scavalca le sue gambe ed entra. ¦ Il voto: sei meno."
    ],
    "perde": [
     "{A} ordina al portiere di mettersi in riga, ma lui nota le pantofole: nessun istruttore le porta."
    ],
    "ferito": [
     "Per dare l'esempio al portiere, {A} fa la spaccata. La festa comincia, le gambe si richiudono domani."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono un documento: {A} le mette in fila e le fa marciare fino in cortile.",
     "«Lei chi è?» «Chi vi dà il voto!» Le guardie si lucidano le scarpe a testa bassa e {A} passa."
    ],
    "perde": [
     "Una guardia chiede a {A} come si fa la verticale. Il tonfo convince tutti: non è un istruttore."
    ],
    "ferito": [
     "{A} corre in tondo per allenare la squadra e si fa venire un fiatone da mantice."
    ],
    "male": [
     "«Tutti a terra!» urla {A} mentre passa Perfidi col dolce. Lui inciampa e ordina di cacciare chi ha urlato."
    ]
   }
  },
  "Il Cameriere": {
   "tag": "",
   "festa": {
    "ok": [
     "Con la giacca bianca e il vassoio in equilibrio, {A} entra dalla porta di servizio: c'è fretta di bicchieri.",
     "Niente invito, ma {A} porge al portiere una limonata gelata: beve, ringrazia e apre."
    ],
    "perde": [
     "Il vassoio di {A} vola sulla guardia: otto bicchieri addosso. Nessuno crede più a quel cameriere."
    ],
    "ferito": [
     "Venti invitati chiedono da bere insieme. {A} corre tra i tavoli e resta col fiatone."
    ]
   },
   "guardie": {
    "ok": [
     "Proprio durante il terzo grado la sala urla «Cameriere!». {A} fila via col vassoio.",
     "«Lei è nuovo?» {A} porge il vassoio: una guardia prende un dolcetto, poi un altro, e non chiede più nulla."
    ],
    "perde": [
     "Un caffè alle guardie: {A} porta brodo con la schiuma. La giacca da cameriere non inganna più."
    ],
    "ferito": [
     "Le guardie ordinano tutte insieme e {A} porta otto piatti sulle braccia. Restano dritte come scope."
    ],
    "male": [
     "Il vassoio di {A} atterra in testa al Commendatore. Perfidi, fradicio, mostra la porta con la mano."
    ]
   }
  },
  "L'Idraulico": {
   "tag": "",
   "festa": {
    "ok": [
     "«C'è una perdita di sotto!» Il portiere spaventato accompagna {A} dentro con la cassetta.",
     "La guardia cerca l'invito, {A} batte un tubo col martello: «Sente? Gocciola.» Via libera."
    ],
    "perde": [
     "Il portiere chiede di chiudere un rubinetto e {A} lo smonta: la fontana lo bagna fino al collo."
    ],
    "ferito": [
     "{A} si infila sotto il lavandino all'ingresso per fare scena e ne esce con il collo storto."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono i documenti, ma c'è un allagamento vero: {A} le mette a passare secchi.",
     "«Dove va?» «Seguo il tubo.» Nessuno ha voglia di seguirlo e {A} finisce nel seminterrato tranquillamente."
    ],
    "perde": [
     "Alla guardia che chiede la chiave inglese {A} passa un cucchiaio. L'idraulico fa acqua."
    ],
    "ferito": [
     "Sistemando una perdita davanti alle guardie, {A} si becca un getto in faccia: starnuti a catena."
    ],
    "male": [
     "{A} gira la manopola sbagliata e allaga il salone. Le guardie, in stivali, portano fuori l'idraulico."
    ]
   }
  },
  "Il Fotografo": {
   "tag": "",
   "festa": {
    "ok": [
     "«Tutti a sinistra!» Il portiere si sposta col gruppo e {A} scatta un passo oltre la porta.",
     "{A} scatta un flash in faccia al portiere: abbagliato, apre pensando di vedere il suo capo."
    ],
    "perde": [
     "Il portiere nota che {A} fotografa col tappo sull'obiettivo. Fine del servizio."
    ],
    "ferito": [
     "Indietreggiando per l'inquadratura, {A} inciampa nel portaombrelli e zoppica."
    ]
   },
   "guardie": {
    "ok": [
     "«Sorridete, e fermi!» Le guardie restano in posa e {A} va a fare un giro con comodo.",
     "«Documenti!» Prima il ritratto. {A} cambia luce quattro volte e le guardie si scordano perché."
    ],
    "perde": [
     "La guardia chiede di vedere le foto: sono cento scatti del pollice di {A}. Servizio finito."
    ],
    "ferito": [
     "{A} prova il flash guardandoci dentro: puntini colorati davanti agli occhi per tutta la sera."
    ],
    "male": [
     "{A} fotografa Perfidi col dito nel naso: il Commendatore sequestra la macchina e caccia il fotografo."
    ]
   }
  },
  "Il DJ": {
   "tag": "r",
   "festa": {
    "ok": [
     "Il portiere si ritrova le cuffie di {A} in testa: parte la sua canzone e apre a colpi di sedere.",
     "«Senza musica non c'è festa!» Con la valigia dei dischi in mano, {A} passa: nessuno vuole la colpa."
    ],
    "perde": [
     "«Metta la mia canzone!» {A} non la trova e ne mette una di Natale. Il DJ più falso della storia."
    ],
    "ferito": [
     "{A} porta la cassa dello stereo a mano fino al salone. La schiena resta piegata a ponte."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie si avvicinano, {A} alza il volume: parte la canzone del trenino e finiscono in coda.",
     "Le guardie chiedono i documenti, {A} chiede la loro richiesta. Litigano sul titolo e si dimenticano tutto."
    ],
    "perde": [
     "{A} mette per sbaglio il corso di inglese. Le guardie ripetono «the cat is on the table». Fine del DJ."
    ],
    "ferito": [
     "Lo scratch richiesto dalle guardie dura mezz'ora: {A} finisce con la vescica sul dito."
    ],
    "male": [
     "{A} manda al massimo la sirena dei suoni buffi. Le guardie credono all'allarme e accompagnano il DJ fuori."
    ]
   }
  },
  "Il Giardiniere": {
   "tag": "",
   "festa": {
    "ok": [
     "Con le forbici in mano, {A} pota la siepe fino al portone e finisce dentro col fogliame.",
     "«Le rose hanno sete!» Il portiere apre subito e {A} entra con l'innaffiatoio sgocciolante."
    ],
    "perde": [
     "{A} pota il leone verde di Perfidi e lo fa diventare un coniglio. Nessun giardiniere lo farebbe."
    ],
    "ferito": [
     "Le forbici di {A} scappano di mano vicino a una pianta spinosa. Graffi fino ai gomiti."
    ]
   },
   "guardie": {
    "ok": [
     "Ogni volta che passano le guardie, {A} è dietro una siepe a potare. Nessuno domanda nulla.",
     "La squadra chiede documenti, {A} mostra i semi di girasole: tutti vogliono piantarne uno."
    ],
    "perde": [
     "Perfidi chiede come si chiama quel fiore. {A} risponde «fiore»: non è un giardiniere."
    ],
    "ferito": [
     "Chinato sulle aiuole davanti alle guardie, {A} si ritrova con la schiena a forma di rastrello."
    ],
    "male": [
     "{A} pota il baffo della statua di Perfidi. Le guardie mettono il giardiniere oltre la siepe, fuori."
    ]
   }
  },
  "Il Barman": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} agita lo shaker sotto il naso del portiere: «Offre la casa!». Lui apre sorseggiando.",
     "Il portiere assaggia la limonata segreta di {A} e, per averne ancora, gli spalanca la porta di servizio."
    ],
    "perde": [
     "Lo shaker di {A} si apre in volo e schizza il portiere. Barman dal polso di burro."
    ],
    "ferito": [
     "{A} scuote lo shaker come un ossesso sul gradino: il braccio non smette più."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie bevono la limonata di {A} e si confidano i segreti. Le domande non tornano più.",
     "«Un cocktail alla mela e rosmarino!» Le guardie discutono sul gusto mentre {A} gira l'angolo."
    ],
    "perde": [
     "{A} mette sale nel drink del capo delle guardie. Sputa tutto: niente più barman."
    ],
    "ferito": [
     "Spremere cinquanta limoni per le guardie lascia i polsi di {A} acidi e doloranti."
    ],
    "male": [
     "{A} agita lo shaker senza tappo e lava il Commendatore di limonata: il barman finisce in strada."
    ]
   }
  },
  "Il Pianista": {
   "tag": "",
   "festa": {
    "ok": [
     "Alla porta {A} fa finta di suonare sul cancelletto. «Il pianista! Corra, il piano è in salone.»",
     "{A} suona il campanello a ritmo di valzer: la guardia si commuove, balla due passi e apre."
    ],
    "perde": [
     "Arriva una pianola e la richiesta di Beethoven: {A} suona la sigla del telegiornale. Pianista finito."
    ],
    "ferito": [
     "Per scaldarsi le dita davanti alla porta, {A} le fa schioccare tutte. Un pollice non torna più giù."
    ]
   },
   "guardie": {
    "ok": [
     "Alle domande {A} risponde con l'unico pezzo che sa: è il preferito della mamma delle guardie. Lacrime.",
     "«Ci suoni qualcosa.» {A} suona sempre la stessa canzone, ma lenta, veloce e a valzer: che varietà!"
    ],
    "perde": [
     "Al ventesimo giro della stessa canzone, una guardia capisce: {A} non ne sa altre. Via lo sgabello."
    ],
    "ferito": [
     "Tre ore di richieste dalle guardie: {A} si alza dal piano con la schiena a sgabello."
    ],
    "male": [
     "{A} si siede sul coperchio del piano di Perfidi: crac. Il pianista suonerà sul marciapiede."
    ]
   }
  },
  "La Fioraia": {
   "tag": "",
   "festa": {
    "ok": [
     "Dietro una montagna di mazzi, {A} passa davanti al portiere che starnutisce troppo per guardare.",
     "La fioraia infila un garofano all'occhiello del portiere: tutto contento, lui apre a {A}."
    ],
    "perde": [
     "Un'ape esce da un mazzo di {A} e si scopre: i fiori sono di plastica. Che fioraia!"
    ],
    "ferito": [
     "Troppi fiori vicino al naso: {A} entra con gli occhi gonfi come due prugne."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie insistono, {A} le riempie di polline: tra starnuti e fazzoletti nessuno chiede più.",
     "«Documenti!» {A} consegna un mazzo «da parte di un ammiratore». La guardia si mette a cercarlo."
    ],
    "perde": [
     "Il portiere annusa una rosa di {A}: sa di detersivo. La fioraia è una finta, lo sanno tutti."
    ],
    "ferito": [
     "Fare le composizioni davanti alle guardie costa caro: {A} ha le dita piene di spine."
    ],
    "male": [
     "La guardia capo è allergica ai fiori di {A} e dal naso gonfio grida «Fuori il mazzo e chi lo porta!»."
    ]
   }
  },
  "Il Fattorino delle Pizze": {
   "tag": "",
   "festa": {
    "ok": [
     "Quaranta pizze in braccio, {A} chiede «chi ha ordinato?»: il portiere dice «io!» e spalanca.",
     "La torre di cartoni di {A} non passa: il portiere spalanca tutte e due le ante e prende una fetta."
    ],
    "perde": [
     "{A} apre un cartone per la guardia: dentro, fogli bianchi. Niente pizza, niente fattorino."
    ],
    "ferito": [
     "La pizza in cima scotta il mento di {A}: entra col mento rosso come il pomodoro."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono i documenti, {A} regala una margherita: nel frattempo a bocca piena non parlano.",
     "«Chi ha ordinato?» Le guardie discutono chi paga le quaranta pizze e {A} scivola oltre."
    ],
    "perde": [
     "Una guardia chiede il conto e {A} non sa fare la somma. Fattorino smentito."
    ],
    "ferito": [
     "La torre di cartoni crolla davanti alle guardie: {A} si ritrova con un pomodoro nell'orecchio."
    ],
    "male": [
     "{A} serve a Perfidi una pizza all'ananas: il Commendatore rispedisce al mittente pizza e fattorino."
    ]
   }
  },
  "L'Elettricista": {
   "tag": "r",
   "festa": {
    "ok": [
     "Va via la luce proprio in quel momento: {A} alza la cassetta degli attrezzi e la porta si spalanca.",
     "«Invito?» «Dov'è il quadro elettrico?» Il portiere prende {A} a braccetto e lo porta dentro."
    ],
    "perde": [
     "Cambiare una lampadina all'ingresso: {A} ci mette due ore e la rompe. Che elettricista è?"
    ],
    "ferito": [
     "Testando un cavo alla porta, {A} si becca una scossetta. Entra coi capelli in piedi."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie si insospettiscono, va via la luce: {A} si mette al lavoro e nessuno osa disturbare al buio.",
     "«Che fa lì?» {A} risponde «Messa a terra» e si siede. Le guardie, per rispetto, si siedono accanto."
    ],
    "perde": [
     "La guardia chiede di riparare il citofono. {A} lo collega al lampadario che ora squilla: copertura fulminata."
    ],
    "ferito": [
     "Le guardie guardano mentre {A} si arrampica sulla scala. Lo sgabello cede: fondoschiena a pera."
    ],
    "male": [
     "{A} abbassa la leva sbagliata: villa al buio, caveau che suona. Le guardie fanno strada con le torce."
    ]
   }
  },
  "L'Insegnante di Tango": {
   "tag": "",
   "festa": {
    "ok": [
     "Con la rosa tra i denti, {A} trascina il portiere in due passi di tango e finisce dentro.",
     "«Il Commendatore balla malissimo, mi aspetta!» Il portiere annuisce e {A} entra a passo di tango."
    ],
    "perde": [
     "{A} fa tre passi di tango e inciampa nei propri piedi. Il portiere non crede più alla lezione."
    ],
    "ferito": [
     "Il casqué col portiere pesa troppo: {A} entra con la schiena che cigola."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie si avvicinano, ma {A} le accoppia in tango. Contano i passi e perdono il filo.",
     "Perfidi inciampa sul tappeto e {A} lo afferra al volo in un casqué. Ora nessuno osa controllare."
    ],
    "perde": [
     "Un invitato argentino chiede il nome del passo: {A} dice «lo scivolone». La lezione finisce."
    ],
    "ferito": [
     "Una lezione a tutta la squadra, e {A} esce con gli alluci pestati da scarponi di guardia."
    ],
    "male": [
     "{A} fa fare il casqué al Commendatore e lo lascia cadere. La lezione finisce sul marciapiede."
    ]
   }
  },
  "Il Pasticcere": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} porta una torta di sei piani: il portiere tiene aperta la porta col fiato sospeso.",
     "«Invito?» «Se mollo la torta crolla!» Il portiere si scansa in fretta e {A} passa."
    ],
    "perde": [
     "La torta di {A} si scopre di polistirolo: il portiere affonda il dito e trova il niente."
    ],
    "ferito": [
     "Per reggere sei piani di torta sul gradino, {A} ha le braccia che non si abbassano."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono assaggiare: {A} dà le forchette e tutte si litigano l'ultimo piano.",
     "«Ci faccia vedere!» {A} decora la torta per un'ora. Nessuna guardia osa muovere un dito."
    ],
    "perde": [
     "La torta di {A} si piega come una torre di carte. Il pasticcere non inganna più nessuno."
    ],
    "ferito": [
     "{A} decora la torta davanti alle guardie: le dita restano incollate con lo zucchero filato."
    ],
    "male": [
     "La candelina di {A} fa scattare la doccia antincendio proprio sopra Perfidi: il pasticcere va fuori."
    ]
   }
  },
  "L'Autista": {
   "tag": "",
   "festa": {
    "ok": [
     "Col cappello e un mazzo di venti chiavi, {A} dice «ho i fari accesi di qualcuno»: la porta si apre.",
     "«Il mio capo è dentro, ho le sue chiavi.» Il portiere annuisce e {A} passa dal portone di servizio."
    ],
    "perde": [
     "«Sposti lei la macchina.» {A} la pianta nella siepe in prima marcia. Addio autista."
    ],
    "ferito": [
     "{A} apre lo sportello a venti signore per sembrare del mestiere. Entra col polso slogato dagli inchini."
    ]
   },
   "guardie": {
    "ok": [
     "Un tintinnio di chiavi: «La vostra è in doppia fila.» Le guardie corrono a spostarla e {A} se ne va.",
     "«Il suo nome?» «Autista.» Le guardie non hanno mai saputo il nome di un autista: tutto regolare per {A}."
    ],
    "perde": [
     "«Chi è il suo capo?» {A} indica un signore lì davanti. «Mai visto», dice lui. Autista finito."
    ],
    "ferito": [
     "Le guardie fanno mostrare la retromarcia senza specchietti. {A} si gira troppo: torcicollo."
    ],
    "male": [
     "Il Commendatore dà le chiavi della sua macchina all'autista. {A} la mette in fontana: a casa in autobus."
    ]
   }
  },
  "Il Venditore di Aspirapolvere": {
   "tag": "r",
   "festa": {
    "ok": [
     "{A} rovescia briciole sul tappeto d'ingresso e attacca la dimostrazione: il portiere fugge.",
     "«Solo cinque minuti!» Il portiere lascia passare l'aspirapolvere per non ascoltare {A}."
    ],
    "perde": [
     "L'aspirapolvere di {A} parte al contrario e sputa polvere sul portiere. Venditore finito."
    ],
    "ferito": [
     "La dimostrazione alla porta è lunga: il tubo si attorciglia e {A} entra con la caviglia slogata."
    ]
   },
   "guardie": {
    "ok": [
     "Appena {A} apre la valigetta delle spazzole, le guardie scappano: nessuna vuole comprare.",
     "«Documenti!» {A} aspira il pavimento ai loro piedi, spiegando. Si spostano sempre più lontano."
    ],
    "perde": [
     "L'aspirapolvere di {A} risucchia la parrucca di una guardia. La voce gira: niente più venditore."
    ],
    "ferito": [
     "Il rumore del motore nelle orecchie tutta la sera: {A} sente solo «vrrrr»."
    ],
    "male": [
     "L'aspirapolvere si mangia il coniglio di marmo di Perfidi. Dimostrazione finita in strada per {A}."
    ]
   }
  },
  "L'Arredatore d'Interni": {
   "tag": "",
   "festa": {
    "ok": [
     "«Questo portone qui no.» Il portiere lo apre per vedere l'effetto e {A} entra criticando.",
     "{A} sposta il portiere di un metro: «Sta meglio lì.» Poi entra, con il progetto in mano."
    ],
    "perde": [
     "{A} consiglia al portiere tende di plastica sul portone del Settecento: l'arredatore è smascherato."
    ],
    "ferito": [
     "Spostando una colonna per vedere l'effetto, {A} si schiaccia un pollice."
    ]
   },
   "guardie": {
    "ok": [
     "«Lei chi è?» «Quel divano sta malissimo lì!» Le guardie lo spingono per un'ora e {A} va per la sua strada.",
     "«Questo quadro qui no!» Perfidi e le guardie discutono dove appenderlo mentre {A} va avanti."
    ],
    "perde": [
     "{A} propone tende verdi e pareti a pois: Perfidi capisce subito che è una truffa."
    ],
    "ferito": [
     "Il divano spostato con le guardie lascia a {A} una schiena a forma di bracciolo."
    ],
    "male": [
     "{A} dice che le statue di Perfidi stonano. Sono la gioia sua: arredatore alla porta."
    ]
   }
  },
  "Il Postino": {
   "tag": "",
   "festa": {
    "ok": [
     "Borsa a tracolla e un pacco: {A} dice «raccomandata, serve la firma». La guardia apre e cerca la penna.",
     "Invece dell'invito, {A} consegna al portiere una cartolina della nonna. Commossa, apre la porta."
    ],
    "perde": [
     "La borsa di {A} si rovescia sul portone: solo cuscini. Un postino senza lettere non regge."
    ],
    "ferito": [
     "{A} porta tre sacchi di posta fino al portone. Entra con una spalla più bassa dell'altra."
    ]
   },
   "guardie": {
    "ok": [
     "«Che cosa ci fa qui?» «Manca la firma del Commendatore.» Le guardie accompagnano {A} di stanza in stanza.",
     "«Documenti?» {A} tira fuori il timbro e ne stampa uno su ogni mano: le guardie, contentissime, salutano."
    ],
    "perde": [
     "Le guardie scartano il pacco di {A}: dentro c'è un mattone. Il postino cade insieme alla carta."
    ],
    "ferito": [
     "Le guardie fanno la coda con le proprie lettere. {A} lecca quaranta francobolli: lingua impastata."
    ],
    "male": [
     "{A} consegna a Perfidi una multa vera. Offeso, fa riportare il postino al suo ufficio: si chiude il portone."
    ]
   }
  },
  "Il Vigile del Fuoco": {
   "tag": "",
   "festa": {
    "ok": [
     "Con il casco e un estintore, {A} dice «ispezione antincendio». Il portone si spalanca.",
     "«Questa uscita è bloccata!» Il portiere scatta a liberarla e {A} intanto entra tranquillamente."
    ],
    "perde": [
     "Il portiere accende una candela e {A} scappa dal fuoco urlando. Il vigile non convince."
    ],
    "ferito": [
     "Sparando l'estintore per prova, {A} si riempie di schiuma fino alle sopracciglia."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie si fermano: {A} fa loro provare la fuga sotto il tavolo, carponi, per un quarto d'ora.",
     "«Controllo gli estintori del caveau», dice {A}. Le guardie, gentilissime, indicano la scala."
    ],
    "perde": [
     "Si brucia il pane nel forno e {A} chiama i pompieri al telefono. La divisa non regge."
    ],
    "ferito": [
     "Il casco stretto ha lasciato a {A} un cerchio rosso in fronte che non va più via."
    ],
    "male": [
     "{A} apre l'idrante in salone per la prova. Il Commendatore, zuppo, congeda il vigile."
    ]
   }
  },
  "Il Traduttore": {
   "tag": "",
   "festa": {
    "ok": [
     "Un ospite straniero litiga col portiere: {A} inventa la traduzione «fa entrare il mio amico».",
     "{A} parla giapponese finto a un ospite, che per cortesia dice sempre «sì»: il portiere li fa passare."
    ],
    "perde": [
     "L'ospite straniero spiega al portiere, in perfetto italiano, che {A} inventa: nessun traduttore serve più."
    ],
    "ferito": [
     "Traducendo due lingue insieme sul gradino, a {A} si annoda la lingua."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande, {A} traduce tutto in complimenti per loro. Arrossiscono e se ne vanno.",
     "Il Commendatore chiede «cosa dice?» {A} risponde «la sua villa è splendida» e tutti contenti."
    ],
    "perde": [
     "{A} traduce un saluto con «il formaggio è partito». L'ospite ride e la truffa salta."
    ],
    "ferito": [
     "A forza di inventare lingue davanti alle guardie, {A} non riesce più a dire «buonasera» per dritto."
    ],
    "male": [
     "{A} traduce «la cena è ottima» con «fa pena». Perfidi capisce e chiama un taxi al traduttore."
    ]
   }
  },
  "Lo Spazzacamino": {
   "tag": "",
   "festa": {
    "ok": [
     "Giù dal camino arriva {A}, faccia nera di carbone: «Porta fortuna!» gridano gli invitati, e fanno largo.",
     "La guardia vede il nero sulla faccia e sul cilindro. «Il camino fuma, meno male!» E apre a {A}."
    ],
    "perde": [
     "Una secchiata di un cameriere lava via la fuliggine: sotto c'è {A} in smoking. Copertura sciolta."
    ],
    "ferito": [
     "Entrando dal comignolo, {A} si incastra a metà. Esce in salone con le spalle strette come un tubo."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono stringere la mano allo spazzacamino per fortuna. {A} le lascia tutte nere e si allontana.",
     "Le guardie seguono le impronte nere di {A} fino al gatto: lui ha le zampe sporche, caso chiuso."
    ],
    "perde": [
     "La guardia chiede di pulire il camino. {A} ci mette l'aspirapolvere da tavolo: scoppia a ridere tutta la sala."
    ],
    "ferito": [
     "Lo spazzacamino si infila nel camino davanti alle guardie. Fuliggine in gola: {A} tossisce a ogni passo."
    ],
    "male": [
     "{A} scrolla la spazzola e annerisce il quadro del Commendatore. Fuori, a piedi, con il secchio."
    ]
   }
  },
  "La Truccatrice": {
   "tag": "",
   "festa": {
    "ok": [
     "«Il portiere ha il naso lucido!» {A} lo incipria e lui chiude gli occhi: si passa.",
     "La valigetta dei trucchi di {A} vale più di un invito: il Commendatore ha il viso da ritoccare."
    ],
    "perde": [
     "{A} disegna al portiere due sopracciglia sopra le orecchie: nessuno crede più alla truccatrice."
    ],
    "ferito": [
     "Un barattolo di cipria esplode in faccia: {A} entra starnutendo nuvole bianche."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie chiedono chi è, {A} le fa sedere e le pittura tutte. Immobili come statue per ore.",
     "Domande in vista, e {A} tira fuori le ciglia finte: le guardie le provano e litigano sullo specchio."
    ],
    "perde": [
     "{A} disegna a Perfidi i baffi da gatto. La voce gira: nessuno si fa più truccare. Addio."
    ],
    "ferito": [
     "Truccando dieci guardie di fila, {A} si ritrova col polso floscio come una pennellata."
    ],
    "male": [
     "{A} trucca il Commendatore con gli occhi chiusi e ne esce un pagliaccio: la truccatrice viene messa fuori."
    ]
   }
  },
  "Il Personal Trainer": {
   "tag": "",
   "festa": {
    "ok": [
     "La guardia chiede l'invito, {A} fischia: «Venti flessioni prima!» Mentre le fa, si entra.",
     "Col fischietto al collo, {A} annuncia gli addominali del Commendatore. La guardia si mette da parte."
    ],
    "perde": [
     "La guardia sfida il trainer a fare una flessione. {A} resta per terra a metà: addio trainer."
    ],
    "ferito": [
     "Per far colpo alla porta, {A} solleva un vaso di marmo. La schiena non gliela perdona."
    ]
   },
   "guardie": {
    "ok": [
     "Niente domande: {A} mette le guardie a saltellare in fila finché non hanno più fiato.",
     "«Documenti!» «Prima la plank.» Le guardie restano immobili a terra e {A} passa sopra a passetti."
    ],
    "perde": [
     "Le guardie vogliono i muscoli e {A} gonfia il braccio: è un calzino imbottito che scivola fuori."
    ],
    "ferito": [
     "Per non sembrare falso, {A} fa duecento squat con le guardie. Ora cammina come un pinguino."
    ],
    "male": [
     "{A} fa correre il Commendatore in salone: a Perfidi viene un crampo e il trainer viene messo alla porta."
    ]
   }
  },
  "La Guida Turistica": {
   "tag": "",
   "festa": {
    "ok": [
     "Con l'ombrellino alzato, {A} guida quindici turisti oltre il portone e si mescola nel gruppo.",
     "«Alla sua sinistra, un portiere del Novecento.» Il portiere si mette in posa mentre {A} passa."
    ],
    "perde": [
     "I turisti chiedono l'anno della villa e {A} risponde «martedì». Il gruppo se ne va."
    ],
    "ferito": [
     "Parlando per quindici persone, {A} resta con la voce roca da megafono rotto."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fermano la comitiva. Quindici domande insieme: non capiscono nulla e lasciano {A}.",
     "«Di qua, signori!» Il gruppo sommerge le guardie di foto e {A} fila nel corridoio del caveau."
    ],
    "perde": [
     "Un turista guarda il foglio di {A}: è il volantino di una pizzeria. Ombrellino giù, niente guida."
    ],
    "ferito": [
     "Camminare all'indietro davanti al gruppo è un'arte: {A} inciampa e si ammacca il gomito."
    ],
    "male": [
     "La guida {A} mostra alle guardie il bagno di Perfidi con lui dentro. Visita finita, fuori."
    ]
   }
  },
  "Il Professore di Yoga": {
   "tag": "",
   "festa": {
    "ok": [
     "«Inspirate.» Il portiere inspira e resta col fiato fino a quando {A} è già dentro.",
     "{A} si mette in posizione dell'albero davanti al portiere, che prova a imitarlo e cade: si passa."
    ],
    "perde": [
     "{A} prova il loto e rotola giù dai gradini. Il portiere sa bene che non è un maestro."
    ],
    "ferito": [
     "{A} mostra al portiere il nodo dello yoga e non riesce a scioglierlo: entra con un piede dietro l'orecchio."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande, {A} dice «rilassatevi»: finiscono tutte stese con gli occhi chiusi.",
     "«Mi mostri la posizione!» {A} le fa stare a testa in giù. Ora cercare intrusi è impossibile."
    ],
    "perde": [
     "Una guardia fa yoga da anni e corregge {A}. La lezione finisce con il maestro bocciato."
    ],
    "ferito": [
     "Per convincere la squadra {A} fa il ponte troppo a lungo: la schiena resta curva."
    ],
    "male": [
     "«Si liberi del superfluo», dice {A} indicando le statue. Perfidi si libera del professore."
    ]
   }
  },
  "Il Veterinario del Gatto": {
   "tag": "",
   "festa": {
    "ok": [
     "«Richiamo del gatto!» Col trasportino in mano, {A} passa: nessuna guardia vuole incontrare quella belva.",
     "La guardia chiede l'invito, {A} mostra il libretto del gatto bianco. Con quel gatto non si discute."
    ],
    "perde": [
     "La guardia porge il suo cagnolino a {A}, che dice «bel micione». Veterinario bocciato sul colpo."
    ],
    "ferito": [
     "Il gatto bianco, sentendo la parola veterinario, soffia e graffia il naso di {A}. Si entra con il cerotto."
    ]
   },
   "guardie": {
    "ok": [
     "Un trasportino aperto da {A} e il gatto bianco sfreccia: le guardie passano la serata sotto i divani.",
     "«Chi è lei?» Il gatto del Commendatore fa le fusa a {A}: per le guardie è la prova migliore."
    ],
    "perde": [
     "Il gatto bianco vede il camice, ruba a {A} il cartellino finto e lo porta in salone: veterinario bruciato."
    ],
    "ferito": [
     "Per convincere le guardie, {A} misura la febbre al gatto. Il gatto non gradisce: graffi sulle mani."
    ],
    "male": [
     "{A} dice a Perfidi che il gatto è ingrassato. Il Commendatore, offeso, fa uscire il veterinario."
    ]
   }
  },
  "Il Giornalista": {
   "tag": "",
   "festa": {
    "ok": [
     "«Due domande per il giornale!» Il portiere si sistema i capelli, risponde a quattro e apre a {A}.",
     "Con la penna dietro l'orecchio, {A} scrive il nome del portiere: lui si illumina e si scansa."
    ],
    "perde": [
     "Il portiere sbircia il taccuino di {A}: ci sono solo scarabocchi a forma di pollo. Basta."
    ],
    "ferito": [
     "La penna di {A} perde inchiostro dietro l'orecchio: entra con mezza faccia blu."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande, ma {A} ne fa di più. Alla terza intervista chiedono pietà.",
     "«Siete famose guardie, vero?» Posano per la foto in prima pagina e {A} sfila alle loro spalle."
    ],
    "perde": [
     "Perfidi chiede di vedere l'articolo di ieri. {A} mostra la lista della spesa: finita."
    ],
    "ferito": [
     "Scrivendo senza sosta davanti alle guardie, {A} si blocca le dita a forma di penna."
    ],
    "male": [
     "Perfidi sbircia il taccuino di {A} e legge «statue bruttine»: l'intervista finisce al cancello."
    ]
   }
  },
  "Il Tecnico del Wi-Fi": {
   "tag": "",
   "festa": {
    "ok": [
     "«Funziona?» Il portiere abbraccia {A} con gratitudine e fa strada fino al router.",
     "Al grido «C'è il tecnico!» gli invitati aprono la porta a {A} di corsa, telefoni alzati."
    ],
    "perde": [
     "Per riavviare, {A} stacca la spina della macchina del gelato: un tecnico vero la riconosce. Scusa finita."
    ],
    "ferito": [
     "Il portiere chiede di controllare il segnale in alto: {A} resta con il braccio teso."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande, poi chiedono la password. {A} detta venti caratteri e se ne va.",
     "«Funziona?» «Quasi.» Le guardie aspettano col telefono in mano mentre {A} sale le scale."
    ],
    "perde": [
     "Il Commendatore vuole la partita sul telefono e {A} gli accende solo la torcia: tecnico smascherato."
    ],
    "ferito": [
     "Cercando il segnale davanti alle guardie, {A} si appende al lampadario e si tira la spalla."
    ],
    "male": [
     "{A} stacca un cavo mentre Perfidi è in diretta mondiale: il tecnico e il router finiscono in strada."
    ]
   }
  },
  "L'Antennista": {
   "tag": "",
   "festa": {
    "ok": [
     "Stasera c'è la finale in TV e non si vede niente: {A} con il rotolo di cavo entra senza mostrare nulla.",
     "Antenna in alto, {A} sbotta: «Lei copre il segnale!» Il portiere si fa subito da parte."
    ],
    "perde": [
     "Il portiere vuole la partita sul telefono: {A} trova solo cartoni. Antennista bocciato."
    ],
    "ferito": [
     "Salendo sul tetto per la TV, {A} si aggrappa a un tubo gelato. Ora ha le mani rigide."
    ]
   },
   "guardie": {
    "ok": [
     "«Gol!» urla {A} fissando lo schermo, e le guardie mollano le domande per guardare la partita.",
     "«Che fa con quel cavo?» «Cerco il segnale.» Le guardie lo srotolano per {A} fino in fondo al corridoio."
    ],
    "perde": [
     "La TV fa la neve proprio al rigore. Le guardie vogliono un antennista vero e {A} si eclissa."
    ],
    "ferito": [
     "{A} spiega alle guardie il cavo, ci si avvolge dentro e rimane con un braccio tutto informicolato."
    ],
    "male": [
     "{A} stacca il cavo al novantesimo. Le guardie, in lacrime, mettono l'antennista fuori dal portone."
    ]
   }
  },
  "La Babysitter": {
   "tag": "",
   "festa": {
    "ok": [
     "Con la borsa piena di giochi, {A} entra: i nipoti del cattivo urlano e il portiere spalanca.",
     "«Sono qui per tenere i nipotini.» Il portiere, che li teme, apre e corre a nascondersi: {A} entra."
    ],
    "perde": [
     "I nipoti frugano nella borsa di {A}: niente giochi, niente merende. Nessuno crede più alla babysitter."
    ],
    "ferito": [
     "Un nipotino lancia un peluche al volo: {A} entra col naso ammaccato."
    ]
   },
   "guardie": {
    "ok": [
     "Alle domande {A} risponde «ssh, dormono!». Le guardie camminano in punta di piedi e tacciono.",
     "Le guardie vogliono i documenti, {A} organizza nascondino. Si nascondono tutte fino a tardi."
    ],
    "perde": [
     "I nipoti smascherano {A}: non sa la favola della principessa. Addio babysitter."
    ],
    "ferito": [
     "Fare il cavallo ai nipoti davanti alle guardie: {A} resta a quattro zampe mezz'ora."
    ],
    "male": [
     "I bambini legano {A} a una sedia per gioco e chiamano il papà. Via la babysitter."
    ]
   }
  },
  "Il Tassista in Attesa": {
   "tag": "",
   "festa": {
    "ok": [
     "«Per chi è la corsa?» {A} non aspetta risposta ed entra a cercare il cliente, col tassametro che gira.",
     "Tassametro in faccia al portiere: quaranta euro. Corre a cercare chi paga e {A} entra."
    ],
    "perde": [
     "«La strada per la stazione?» {A} indica il laghetto. Un tassista così non lo crede nessuno."
    ],
    "ferito": [
     "In attesa alla porta col tassametro, {A} sta due ore in piedi col freddo. Raffreddore garantito."
    ]
   },
   "guardie": {
    "ok": [
     "«Perché è ancora qui?» «Il tassametro corre.» Temendo il conto, le guardie si allontanano da {A}.",
     "«Chi l'ha chiamata?» «Quello in smoking», dice {A}. Lo stanno ancora cercando tra ottanta smoking."
    ],
    "perde": [
     "Il tassametro di {A} si rompe e suona la canzoncina del gelato. Addio tassista, e tutti a ridere."
    ],
    "ferito": [
     "Le guardie fanno mille domande sul traffico e {A} si sgola come un vero tassista. Voce roca."
    ],
    "male": [
     "Il tassametro arriva a mille euro: Perfidi si offende e fa uscire il taxi di {A} dal cancello."
    ]
   }
  },
  "Il Piazzista di Enciclopedie": {
   "tag": "",
   "festa": {
    "ok": [
     "Con la valigia di volumi, {A} attacca dalla lettera A. Il portiere apre alla lettera B.",
     "«Solo ventiquattro comode rate!» Il portiere scappa e lascia il portone aperto davanti a {A}."
    ],
    "perde": [
     "La valigia di {A} si apre: dentro, fumetti del lunedì. Il piazzista è smascherato dalle figure."
    ],
    "ferito": [
     "Trascinare trenta volumi fino all'ingresso ha un prezzo: {A} entra col braccio allungato."
    ]
   },
   "guardie": {
    "ok": [
     "Appena {A} sfodera il catalogo, le guardie si chiudono dietro le porte: niente enciclopedie, grazie.",
     "Alla prima domanda {A} apre il volume sulle anatre e legge. Le guardie si danno malate."
    ],
    "perde": [
     "Una guardia chiede la capitale della Francia: {A} non la sa e il piazzista chiude bottega."
    ],
    "ferito": [
     "Il volume più grosso cade sul piede di {A} davanti alle guardie: ora zoppica dalla A alla Z."
    ],
    "male": [
     "{A} vende a Perfidi l'enciclopedia degli antifurti. Lui, offeso, accompagna il piazzista all'uscita."
    ]
   }
  },
  "Il Sarto": {
   "tag": "",
   "festa": {
    "ok": [
     "Col metro al collo, {A} misura il portiere: «Girarsi!» Mentre si gira, si passa.",
     "{A} con gli spilli in bocca fa solo «mmm mmm». Il portiere capisce «urgente» e apre."
    ],
    "perde": [
     "{A} prende le misure al portiere con un metro da muratore: nessun sarto lo fa. Travestimento finito."
    ],
    "ferito": [
     "Parlare con gli spilli in bocca fa male: {A} entra con la lingua pizzicata."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande, {A} prende misure per le nuove divise. Restano immobili a braccia aperte.",
     "«Documenti!» «Sessantadue di girovita», sentenzia {A}. La guardia, scossa, va a mettersi a dieta."
    ],
    "perde": [
     "Il Commendatore prova la giacca di {A}: manica cucita al colletto. Il sarto è finito."
    ],
    "ferito": [
     "Misurando una guardia altissima, {A} si allunga troppo e resta sulle punte."
    ],
    "male": [
     "{A} cuce per sbaglio i pantaloni di Perfidi alla tovaglia. Il sarto va fuori con l'ago."
    ]
   }
  },
  "Il Gelataio": {
   "tag": "",
   "festa": {
    "ok": [
     "Un cono al pistacchio in ciascuna mano del portiere: occupato a leccare, non può fermare {A}.",
     "«Porto il gelato!» Il portiere spalanca il portone prima che il carretto di {A} cominci a colare."
    ],
    "perde": [
     "Il portiere ordina fragola e {A} serve purè freddo. Un gelataio non lo farebbe mai: niente grembiule."
    ],
    "ferito": [
     "Il carretto di {A} è senza ghiaccio: per salvare il gelato tocca abbracciarlo. Brividi sulla pancia."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fermano {A}, che offre tre gusti a testa: mentre scelgono, il carretto se ne va.",
     "«Cosa c'è nel carretto?» {A} alza il coperchio: stracciatella. La squadra si mette in coda, zitta."
    ],
    "perde": [
     "Il cono della guardia cola sulla divisa. Lei pretende il diploma da gelataio: {A} non ce l'ha."
    ],
    "ferito": [
     "{A} assaggia il suo limone davanti alle guardie per farsi credere e gli si arriccia la faccia."
    ],
    "male": [
     "La pallina di {A} vola in testa a Perfidi e fa da cappello. Carretto e tutto il resto rotolano fuori. ¦ Gusto fragola, per la cronaca."
    ]
   }
  },
  "Il Parrucchiere": {
   "tag": "",
   "festa": {
    "ok": [
     "Il portiere ha un ciuffo ribelle: {A} lo acconcia al volo e lui, felice, apre ammirandosi nel vetro.",
     "«Invito?» {A} schiocca le forbici: «Sono per il ciuffo di Perfidi.» Il portiere corre a far strada."
    ],
    "perde": [
     "{A} pettina il portiere con la parte liscia della spazzola: lui capisce che è la prima volta."
    ],
    "ferito": [
     "La lacca di {A} torna indietro col vento: dritta negli occhi, che strizzano tutta la sera."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono i documenti, {A} offre una spuntatina: tutte in fila con l'asciugamano al collo.",
     "«Cosa fa qui?» «Ritocco la parrucca del Commendatore.» Silenzio reverenziale: nessuno tocca {A}."
    ],
    "perde": [
     "Una guardia vuole una piega e {A} punta il phon senza attaccarlo: niente aria, niente parrucchiere."
    ],
    "ferito": [
     "{A} spunta i baffi a una guardia, i peli volano e finiscono nel naso: prurito tutta la sera."
    ],
    "male": [
     "{A} rade un solco nel sopracciglio di Perfidi. Il Commendatore si specchia e caccia rasoio e compagnia. ¦ Ora sembra sempre stupito."
    ]
   }
  },
  "La Cartomante": {
   "tag": "",
   "festa": {
    "ok": [
     "Il portiere chiede l'invito, {A} gli legge la mano: «Vedo una pausa adesso.» Lui ci va subito. ¦ La pausa dura un'ora.",
     "{A} sbircia la palla di vetro: «Se mi lascia fuori, piove sul suo matrimonio.» Il portone si apre."
    ],
    "perde": [
     "{A} annuncia che il portiere è single, proprio mentre arriva la moglie col panino. Carte bruciate."
    ],
    "ferito": [
     "La palla di vetro scivola sul piede di {A} davanti all'ingresso. Ora la predizione è: zoppicare."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono un documento. {A} gira una carta: «Aumento!» Corrono a chiederlo, tutte.",
     "«Che ci fa qui?» «Ho visto un ladro al piano di sopra.» Le guardie salgono di corsa, via libera a {A}."
    ],
    "perde": [
     "Una guardia mescola le carte di {A} e scopre che è un mazzo da briscola. La veggente non convince."
    ],
    "ferito": [
     "{A} fissa la palla di vetro finché la guardia se ne va: ora vede tutto doppio, anche i gradini."
    ],
    "male": [
     "{A} rivela a Perfidi che il gatto preferisce il cuoco. Il Commendatore non regge e indica il portone."
    ]
   }
  },
  "L'Accordatore di Pianoforti": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} suona il campanello a ripetizione: «È stonato!» Il portiere, rintronato, apre pur di farlo smettere. ¦ Drin drin drin.",
     "«Sono qui per il piano.» Il portiere non ha il coraggio di chiedere altro: {A} sventola il diapason."
    ],
    "perde": [
     "Il portiere porge un flauto e chiede di accordarlo: {A} ci soffia dal lato sbagliato. Stonatura fatale. ¦ I flauti hanno un verso solo."
    ],
    "ferito": [
     "Il diapason di {A} vibra contro il dente davanti all'ingresso: ora ha la mascella che ronza."
    ]
   },
   "guardie": {
    "ok": [
     "{A} suona sempre lo stesso tasto, plin plin: dopo un'ora le guardie scappano tappandosi le orecchie.",
     "«Chi è?» «Sento una corda che piange nella stanza accanto.» Le guardie accompagnano {A} a consolarla."
    ],
    "perde": [
     "La guardia canta una scala e chiede che cosa sia: {A} risponde «da muratore». Addio orecchio."
    ],
    "ferito": [
     "Il coperchio del piano cade sulle dita di {A} davanti alle guardie: dita a salsicciotto."
    ],
    "male": [
     "{A} fa saltare una corda nel brano preferito di Perfidi: lui, muto, indica la porta."
    ]
   }
  },
  "Il Ritrattista": {
   "tag": "",
   "festa": {
    "ok": [
     "«Fermo, che la dipingo!» Il portiere si mette in posa e non si muove più: {A} gli passa accanto. ¦ È ancora in posa.",
     "{A} schizza il portiere come un eroe greco: lui, commosso, apre e appende il quadro in guardiola."
    ],
    "perde": [
     "Il portiere guarda il suo ritratto: una patata col cappello. La carriera artistica di {A} finisce qui."
    ],
    "ferito": [
     "Per prendere la misura col pennello, {A} strizza un occhio troppo a lungo: ora fa l'occhiolino a tutti."
    ]
   },
   "guardie": {
    "ok": [
     "Alla richiesta dei documenti {A} offre un ritratto di gruppo: le guardie restano immobili per un'ora.",
     "«Cosa fa qui?» «Dipingo il Commendatore.» Le guardie reggono i colori e scortano {A} di stanza in stanza."
    ],
    "perde": [
     "Le guardie chiedono un cavallo disegnato e {A} fa un tavolo. Il talento è bocciato."
    ],
    "ferito": [
     "La guardia intinge un dito nella tavolozza e tocca il naso di {A}: starnuti color blu."
    ],
    "male": [
     "{A} ritrae Perfidi con la pancetta: onesto, troppo. Il Commendatore restituisce artista e quadro. ¦ L'arte vera fa male."
    ]
   }
  },
  "Il Tecnico dell'Aria Condizionata": {
   "tag": "",
   "festa": {
    "ok": [
     "Il portiere suda nella giacca: {A} mostra la chiave inglese e promette fresco. Porta spalancata.",
     "Con la cassetta degli attrezzi, {A} dice «fa troppo freddo dentro». Il portiere, tremando, apre subito."
    ],
    "perde": [
     "Il portiere chiede di che marca sia il motore: {A} risponde «una marca fresca». Il mestiere evapora."
    ],
    "ferito": [
     "{A} apre il motore davanti al portiere e parte un getto ghiacciato in faccia: ora il naso è un ghiacciolo."
    ]
   },
   "guardie": {
    "ok": [
     "«Chi è lei?» {A} gira il termostato a zero: corrono tutte a cercare un maglione.",
     "«Che fa nel corridoio?» «Aggiusto il caldo.» Sudate marce, le guardie pregano {A} di sbrigarsi."
    ],
    "perde": [
     "Il condizionatore di {A} soffia fumo di borotalco. Una guardia ride: non è un tecnico."
    ],
    "ferito": [
     "Per sembrare del mestiere, {A} si infila in un condotto dell'aria: ne esce coi gomiti sbucciati."
    ],
    "male": [
     "{A} mette il freddo al massimo e le statue di Perfidi si coprono di brina. Lui, gelido, apre la porta. ¦ Gelo in sala, gelo nel padrone."
    ]
   }
  },
  "Il Falegname": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} mette in mano al portiere l'altro capo di un'asse lunghissima e i due entrano insieme in salone.",
     "«Questo portone struscia!» {A} tira fuori la pialla e il portiere, grato, fa passare subito. ¦ Non strusciava. Ora sì."
    ],
    "perde": [
     "Il portiere mostra un tavolo: «Noce o ciliegio?» {A} dice «cartone» e il falegname non regge più."
    ],
    "ferito": [
     "{A} entra col tavolo sulle spalle per sembrare vero e ne esce con la schiena a forma di L."
    ]
   },
   "guardie": {
    "ok": [
     "Alla richiesta dei documenti, {A} scuote la segatura sulle divise: le guardie escono a spazzolarsi.",
     "«Che ci fa qui?» {A} fa traballare la sedia del capo: «Riparo questa.» Nessuna domanda in più."
    ],
    "perde": [
     "Una guardia chiede di piantare un chiodo e {A} si martella la cravatta al muro. Addio bottega."
    ],
    "ferito": [
     "Per sembrare del mestiere {A} pianta un chiodo davanti alle guardie: il pollice diventa un pomodoro."
    ],
    "male": [
     "{A} sega la gamba sbagliata e il trono di Perfidi si inclina. Il padrone scivola giù, il falegname fuori."
    ]
   }
  },
  "Il Disinfestatore": {
   "tag": "",
   "festa": {
    "ok": [
     "«Ho visto uno scarafaggio così», dice {A} allargando le braccia. Il portiere si fa da parte.",
     "«C'è un invito?» «C'è un ragno», risponde {A}. Il portiere scappa dentro a urlare e lascia tutto aperto. ¦ Funziona sempre."
    ],
    "perde": [
     "Il portiere guarda nello spruzzino di {A}: c'è limonata. Nessun insetto ha paura, nemmeno lui."
    ],
    "ferito": [
     "{A} spruzza controvento davanti all'ingresso e si ritrova con gli occhi che lacrimano."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie chiedono i documenti: {A} guarda la spalla di una e fa «non si muova». Fuggono tutte. ¦ Cosa fosse, non si saprà mai.",
     "«Chi l'ha chiamata?» «Il topo», risponde {A} serissimo. Le guardie salgono sulle sedie e lasciano passare."
    ],
    "perde": [
     "Il gatto del cattivo rotola sulla trappola di {A} e ci si fa una pennichella. Professionalità in polvere."
    ],
    "ferito": [
     "{A} finisce con la mano nella propria trappola per topi mentre risponde alle guardie. Ahi."
    ],
    "male": [
     "{A} copre di schiuma Perfidi che entra in salotto: disinfestazione annullata e porta sbattuta alle spalle."
    ]
   }
  },
  "Il Lavavetri": {
   "tag": "",
   "festa": {
    "ok": [
     "All'ingresso c'è la coda: {A} appoggia la scala al balcone, saluta il portiere col secchio e sale.",
     "«Invito?» «Le pulisco gli occhiali!» Il portiere vede tutto nitido, ringrazia e apre la porta a {A}."
    ],
    "perde": [
     "{A} pulisce la vetrata della portineria con la marmellata: il portiere capisce che non è del mestiere."
    ],
    "ferito": [
     "La spugna di {A} strizza saponata in faccia: entra, ma con gli occhi che bruciano tutta la sera."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fermano {A}, che spruzza la vetrata e passa uno straccio a ognuna: ora lavorano loro.",
     "«Cosa cerca?» «Quella macchia!» Tutte le guardie guardano su e {A} se la svigna col secchio."
    ],
    "perde": [
     "La guardia chiede di lavare il lampadario: {A} ci tira il secchio. Un lavavetri così non esiste."
    ],
    "ferito": [
     "{A} alita sul vetro accanto alle guardie, scivola e ci finisce di faccia: il naso resta schiacciato."
    ],
    "male": [
     "Il vetro pulito da {A} è così pulito che Perfidi ci sbatte contro. Fuori, a pulire altrove."
    ]
   }
  },
  "Il Bagnino": {
   "tag": "",
   "festa": {
    "ok": [
     "Il portiere corre a prendere un invitato: {A} fischia «Non si corre!» e lui si inchioda, porta libera. ¦ Le regole sono regole.",
     "Con canottiera rossa e fischietto, {A} entra gridando «Sorveglio la piscina!» Nessuno fa domande."
    ],
    "perde": [
     "Il portiere lancia un salvagente e {A} lo mette al collo come una sciarpa: nessun bagnino lo farebbe."
    ],
    "ferito": [
     "{A} si scotta il naso davanti all'ingresso aspettando: entra color aragosta."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie chiedono i documenti, {A} soffia il fischietto: «Fuori dall'acqua!» Ubbidiscono senza capire. ¦ Il fischietto comanda.",
     "«Cosa sorveglia?» «La piscina vuota», dice {A}. Le guardie vanno subito a controllare il fondo."
    ],
    "perde": [
     "Una guardia chiede il nuoto a rana: {A} fa la mosca con le braccia. Addio brevetto."
    ],
    "ferito": [
     "Per convincere le guardie, {A} mima un tuffo sul bordo e atterra di sedere sul marmo."
    ],
    "male": [
     "{A} fischia in faccia a Perfidi perché corre vicino alle statue. Il Commendatore fischia il congedo."
    ]
   }
  },
  "Il Corriere col Pacco Enorme": {
   "tag": "",
   "festa": {
    "ok": [
     "Il pacco di {A} non passa dalla porta: spalancano il portone grande e nessuno chiede l'invito. ¦ Dentro? Chi lo sa.",
     "«Serve una firma qui.» Il portiere cerca la penna nelle tasche e {A} entra spingendo il pacco."
    ],
    "perde": [
     "Il pacco di {A} si apre davanti al portiere: dentro ci sono solo palloncini. Consegna annullata."
    ],
    "ferito": [
     "{A} solleva il pacco senza piegare le gambe, per fare in fretta, e la schiena scrocchia."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie chiedono cosa ci sia nel pacco. «Fragile!» Lo sorreggono in sei e {A} li guida.",
     "«Documenti!» {A} fa firmare tre moduli alle guardie, che si perdono tra le caselle e lasciano andare."
    ],
    "perde": [
     "La guardia vuole il codice di spedizione. {A} recita la data di nascita: il corriere non esiste."
    ],
    "ferito": [
     "{A} si nasconde dalle domande dietro il pacco e cammina a ritroso: botta al tallone contro un vaso."
    ],
    "male": [
     "Il pacco di {A} rotola giù dallo scalone e spazza via la torta. Il Commendatore rispedisce tutto. ¦ Consegna a domicilio."
    ]
   }
  },
  "L'Addestratore di Cani": {
   "tag": "",
   "festa": {
    "ok": [
     "«Seduto!» ordina {A} al mastino di guardia. Si siede pure il portiere, e la porta resta aperta. ¦ Buon portiere, buono.",
     "{A} mostra il biscottino al portiere: «Bravo!» Lui scodinzola quasi e apre senza guardare la lista."
    ],
    "perde": [
     "Il mastino di casa non ascolta e ruba il guinzaglio di {A}. Senza autorità, niente addestratore."
    ],
    "ferito": [
     "Il cane, felice, salta addosso a {A} sulla soglia: una leccata nell'orecchio e il solletico non passa."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono un documento: {A} dice «A cuccia!» e loro si accovacciano sul tappeto, confuse. ¦ Aspettano il biscottino.",
     "«Chi è lei?» «Fermo!» La guardia si blocca col piede in aria e {A} le passa sotto."
    ],
    "perde": [
     "Una guardia vuole vedere i mastini dare la zampa: {A} ordina, riceve solo un ringhio. Esame bocciato."
    ],
    "ferito": [
     "Per mostrare il comando «rotola», {A} rotola davanti alle guardie e si riempie la bocca di peli."
    ],
    "male": [
     "{A} dice «riporta!» e i cani portano a Perfidi il suo parrucchino. La lezione finisce in strada."
    ]
   }
  },
  "La Massaggiatrice": {
   "tag": "",
   "festa": {
    "ok": [
     "Il portiere ha la schiena bloccata: {A} gliela sistema con un colpetto e lui apre, riconoscente. ¦ La schiena ringrazia.",
     "«Un massaggio gratis per chi fa entrare il lettino.» Il portiere fa strada a {A} con un inchino."
    ],
    "perde": [
     "{A} massaggia il portiere sul ginocchio e lui ride per il solletico: non è il mestiere giusto."
    ],
    "ferito": [
     "{A} porta il lettino pieghevole fino all'ingresso e questo si chiude sul piede. Passo da pinguino."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie con la schiena a pezzi si stendono in fila: {A} le lascia russare e scivola avanti.",
     "«Documenti!» {A} preme un punto sul collo della guardia: «Aaah...» e il controllo si scioglie."
    ],
    "perde": [
     "Una guardia chiede dov'è il nervo sciatico: {A} indica l'orecchio. Addio diploma."
    ],
    "ferito": [
     "{A} impasta le spalle di un guardione di ferro e si ritrova i pollici piegati a punto interrogativo."
    ],
    "male": [
     "{A} massaggia Perfidi con olio d'oliva e lui scivola giù dalla poltrona. Fuori, con la bottiglia. ¦ Extravergine e scivoloso."
    ]
   }
  },
  "L'Agente Immobiliare": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} arriva con due clienti e dice al portiere: «Visita prenotata!» Lui non osa far perdere una vendita. ¦ I clienti comprano davvero.",
     "«Vista lago!» grida {A} indicando la fontana. Il portiere, mai vista da lì, corre a guardare e lascia aperto."
    ],
    "perde": [
     "Il portiere chiede quanto costa la villa: {A} dice «dodici euro». Il mercato crolla e pure l'alibi."
    ],
    "ferito": [
     "{A} mostra la porta d'ingresso ai clienti e se la chiude sul dito. Dito a melanzana."
    ]
   },
   "guardie": {
    "ok": [
     "«Documenti!» «E voi quanto pagate d'affitto?» chiede {A}: scappano a fare due conti.",
     "«Cosa fa al primo piano?» «Misuro il bagno.» Le guardie reggono il metro mentre {A} va avanti."
    ],
    "perde": [
     "Una guardia chiede la planimetria: {A} mostra il disegno di una casetta col sole. Trucco scoperto."
    ],
    "ferito": [
     "Per misurare il salone col metro a molla, {A} si fa scattare il nastro sul naso."
    ],
    "male": [
     "{A} mette il cartello «Vendesi» sulla villa di Perfidi. Il padrone lo strappa e sbatte fuori l'agenzia."
    ]
   }
  },
  "Il Cugino di Qualcuno": {
   "tag": "",
   "festa": {
    "ok": [
     "«Sono il cugino di Mario!» Di Mario il portiere ne conosce sette e apre a {A} senza pensarci.",
     "«Cugino di chi?» «Dello zio di mia cugina.» Il portiere si perde e {A} è dentro."
    ],
    "perde": [
     "Il portiere chiama Mario: non ha cugini. La parentela di {A} si scioglie al telefono."
    ],
    "ferito": [
     "Gli abbracci di famiglia sul gradino sono violenti: {A} ha il collo stretto."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande, {A} racconta la nonna di tutti. Alla fine sembrano parenti anche loro.",
     "«Di chi è cugino?» Ogni guardia crede sia del collega, e nessuna vuole fare brutta figura con {A}."
    ],
    "perde": [
     "Arrivano tre veri Mario e guardano {A}: nessuno ha mai avuto un cugino così."
    ],
    "ferito": [
     "Ricordare venti parenti inventati per le guardie: {A} ha la testa che scoppia."
    ],
    "male": [
     "{A} dice di essere parente di Perfidi. Lui fa i conti: nessun parente. Uscita di famiglia."
    ]
   }
  },
  "Uno che Ha Sbagliato Festa": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} porge un pacco con fiocco: «Auguri, Giulio!» Il portiere lo lascia passare per pietà.",
     "«Non è il compleanno di Sara?» Il portiere, commosso, fa entrare {A} per offrire una torta."
    ],
    "perde": [
     "Il pacco di {A} contiene un'anatra di peluche con biglietto per un altro. La scusa della festa crolla."
    ],
    "ferito": [
     "{A} sbatte il naso sul portone girevole. Il regalo è salvo, il naso no."
    ]
   },
   "guardie": {
    "ok": [
     "«Chi aspetta?» {A} dice «il festeggiato!» e le guardie cantano tanti auguri. Controllo saltato.",
     "Una guardia dubita, {A} le regala il pacco. Lo apre, si emoziona e dimentica la domanda."
    ],
    "perde": [
     "Perfidi scarta il regalo di {A}: un libro di ricette per bimbi. La scusa della festa è finita."
    ],
    "ferito": [
     "La torta sbagliata va mangiata tutta per non offendere: {A} ha la pancia tesa come un tamburo."
    ],
    "male": [
     "«Ma qui non c'è Sara!» {A} insiste tanto che le guardie chiamano un taxi per la festa giusta."
    ]
   }
  },
  "Il Clown": {
   "tag": "r",
   "festa": {
    "ok": [
     "Scarpe da mezzo metro e trombetta: {A} suona in faccia al portiere, che ride e apre.",
     "Il portiere chiede l'invito, {A} tira fuori trenta foulard legati. Stufo, apre prima dell'ultimo."
    ],
    "perde": [
     "Il portiere ha paura dei clown e strappa il naso rosso di {A}. Basta risate."
    ],
    "ferito": [
     "Con gli scarponi da clown sul gradino, {A} inciampa e si ammacca il sedere."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie chiedono chi è, {A} gonfia un palloncino a forma di cane. Se lo contendono tutte.",
     "«Documenti!» {A} strizza il fiore e spruzza la squadra. Corrono ad asciugarsi e spariscono."
    ],
    "perde": [
     "Il naso finto di {A} salta nel brodo di Perfidi. Il circo è finito."
    ],
    "ferito": [
     "{A} suona la trombetta nell'orecchio di una guardia e l'eco gli fischia tutta la sera."
    ],
    "male": [
     "{A} fa esplodere un palloncino dietro Perfidi. Lui salta sul tavolo e caccia il clown."
    ]
   }
  },
  "Lo Stagista": {
   "tag": "",
   "festa": {
    "ok": [
     "Con sei caffè in equilibrio, {A} passa: nessuno ferma chi porta il caffè.",
     "«Il mio nome? Non lo ricorda nessuno!» Il portiere concorda e apre alle fotocopie di {A}."
    ],
    "perde": [
     "Il portiere chiede di fare una fotocopia e {A} fotocopia la propria mano. Via il badge."
    ],
    "ferito": [
     "{A} porta venti caffè di corsa per farsi accettare: scottatura su un polso."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono documenti, {A} ha solo il caffè: se lo bevono e non chiedono più nulla.",
     "Nessuna guardia sa il nome dello stagista, e fingono tutte di conoscerlo: {A} passa."
    ],
    "perde": [
     "La fotocopiatrice sforna cento facce di {A} sparse per il salone. Lo stagista è bocciato."
    ],
    "ferito": [
     "Le guardie scaricano sullo stagista tutti i faldoni: {A} resta con le braccia lunghe fino alle ginocchia."
    ],
    "male": [
     "{A} porta il caffè a Perfidi e glielo versa in testa. Stage chiuso, con uscita inclusa."
    ]
   }
  },
  "Il Vicino che si Lamenta del Rumore": {
   "tag": "",
   "festa": {
    "ok": [
     "In pigiama e bigodini, {A} urla «Basta musica!». Il portiere apre: che protesti di persona!",
     "«Alle undici si dorme!» {A} marcia oltre il portiere, che non ha il coraggio di fermare i bigodini."
    ],
    "perde": [
     "Il portiere chiede a {A} dove abita: la villa è in mezzo al bosco. La scusa del vicino crolla."
    ],
    "ferito": [
     "Un bigodino si attorciglia e tira un ciuffo: {A} entra con il cuoio capelluto dolente."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande, {A} elenca lamentele da un anno. Fuggono per non sentire il resto.",
     "«Chi è quello in pigiama?» Il vicino. Si mettono a parlare piano, per non svegliare {A}."
    ],
    "perde": [
     "{A} balla al ritmo della musica che odiava: le guardie capiscono che non è un vicino."
    ],
    "ferito": [
     "Urlare «silenzio» tutta la sera: {A} resta con un filo di fiato."
    ],
    "male": [
     "{A} vuole chiamare i carabinieri per il rumore. Perfidi preferisce chiamare un taxi per il vicino."
    ]
   }
  },
  "Il Mimo": {
   "tag": "",
   "festa": {
    "ok": [
     "Il portiere vuole l'invito, {A} mima di consegnarlo. Lui mima di prenderlo e apre davvero.",
     "{A} finge un muro invisibile davanti al portiere, che ci sbatte contro e si distrae."
    ],
    "perde": [
     "Il portiere pesta un piede al mimo: {A} strilla «Ahi!». Un mimo che parla non esiste."
    ],
    "ferito": [
     "A furia di spingere il vento invisibile, {A} si blocca le spalle."
    ]
   },
   "guardie": {
    "ok": [
     "Controllo documenti muto: {A} mima, le guardie mimano, e finisce a gesti con un abbraccio.",
     "Le guardie restano chiuse nella scatola invisibile di {A}: tastano le pareti e non escono."
    ],
    "perde": [
     "Una guardia fa il solletico al mimo: {A} ride a voce piena e il trucco bianco cola."
    ],
    "ferito": [
     "Imitare il tiro alla fune invisibile finisce con uno strappo al bicipite di {A}."
    ],
    "male": [
     "{A} mima Perfidi che bacia le sue statue: lui, serissimo, risponde mimando un cancello che si chiude."
    ]
   }
  },
  "L'Invitato che Cerca il Bagno": {
   "tag": "",
   "festa": {
    "ok": [
     "«Il bagno, il bagno!» {A} saltella davanti al portiere, che spalanca senza leggere nulla.",
     "Con le gambe incrociate, {A} chiede del bagno. Il portiere risponde «in fondo a destra» e si sposta."
    ],
    "perde": [
     "Il portiere accompagna {A} a un bagnetto lì fuori e aspetta alla porta: la scusa non si può più usare."
    ],
    "ferito": [
     "Per tenere la posa da urgenza, {A} si incastra le gambe e cammina a zig zag."
    ]
   },
   "guardie": {
    "ok": [
     "Alla prima domanda {A} chiede il bagno: le guardie si scansano in fretta e indicano tutte le porte.",
     "«Lo cerco da un'ora!» Le guardie scortano {A} di stanza in stanza, caveau compreso."
    ],
    "perde": [
     "Il bagno è proprio lì dietro e {A} non entra. Le guardie fiutano il trucco."
    ],
    "ferito": [
     "Fingere il mal di pancia davanti alle guardie fa venire il mal di pancia a {A}."
    ],
    "male": [
     "{A} chiede il bagno a Perfidi in pieno discorso: lui fa chiamare un taxi per arrivare a quello di casa."
    ]
   }
  },
  "Il Raccoglitore di Firme": {
   "tag": "",
   "festa": {
    "ok": [
     "Con la penna e la lista, {A} chiede «una firma per le rane»: il portiere si volta e fa passare.",
     "Il portiere firma per non discutere, firma pure il portone e fa entrare {A}."
    ],
    "perde": [
     "La petizione di {A} è per salvare le penne a sfera: il portiere ride e la strappa."
    ],
    "ferito": [
     "Trecento firme a mano alzata: {A} entra col polso gonfio come un panino."
    ]
   },
   "guardie": {
    "ok": [
     "Appena vedono la lista di {A}, le guardie cambiano corridoio con gli occhi a terra.",
     "Le guardie chiedono documenti, {A} risponde «prima firmate per le fontane»: se la danno a gambe."
    ],
    "perde": [
     "Una guardia legge davvero la petizione di {A}: c'è scritto «pizza gratis». Raccoglitore fasullo."
    ],
    "ferito": [
     "Rincorrendo un invitato per la firma, {A} prende una storta alla caviglia."
    ],
    "male": [
     "{A} chiede a Perfidi una firma per abbattere le sue statue. Lui firma: il foglio di via."
    ]
   }
  },
  "Il Karaokista Entusiasta": {
   "tag": "r",
   "festa": {
    "ok": [
     "{A} ruba il microfono del citofono e canta. Il portiere apre per chiudere il concerto.",
     "Al citofono {A} stona il ritornello così forte che il portiere apre e scappa a tapparsi le orecchie."
    ],
    "perde": [
     "Il microfono di {A} è un cono gelato senza gelato: il portiere se ne accorge. Niente più karaoke."
    ],
    "ferito": [
     "Un acuto da karaoke sul portone lascia {A} con un forte mal di gola."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono i documenti, {A} impugna il microfono: scappano tappandosi le orecchie.",
     "«Ne sa un'altra?» Due guardie fanno il coro e poi il bis. {A} le lascia lì a cantare."
    ],
    "perde": [
     "Il microfono di {A} fa un fischio spaventoso e si spegne. Niente più canto, niente più scusa."
    ],
    "ferito": [
     "Cantare venti canzoni di seguito alle guardie: {A} parla come una porta arrugginita."
    ],
    "male": [
     "{A} canta sopra il discorso di Perfidi: lui stacca la spina e accompagna il cantante al cancello."
    ]
   }
  },
  "Il Venditore di Rose": {
   "tag": "",
   "festa": {
    "ok": [
     "Una rosa al portiere, una alla sua collega, una al capo: {A} entra mentre tutti arrossiscono.",
     "«Una rosa per la signora del portiere?» Lui la prende per la moglie a casa e apre a {A}."
    ],
    "perde": [
     "Il portiere annusa la rosa di {A}: è di carta igienica. Il venditore è appassito."
    ],
    "ferito": [
     "Stringendo trenta rose per la vendita, {A} si ritrova le mani come un istrice."
    ]
   },
   "guardie": {
    "ok": [
     "{A} dà una rosa a ogni guardia: arrossiscono tutte e tornano al posto senza dire una parola.",
     "La guardia capo compra il mazzo per la mamma e, con la faccia nelle rose, non vede più {A}."
    ],
    "perde": [
     "Perfidi annusa una rosa di {A}: i petali cadono e resta uno stuzzicadenti. Venditore smascherato."
    ],
    "ferito": [
     "Una spina ben piazzata quando si inchina: {A} finisce col naso bucherellato."
    ],
    "male": [
     "{A} vende una rosa al gatto bianco, che la mangia. Il Commendatore accompagna il mercante fuori."
    ]
   }
  },
  "Lo Zio che Racconta Barzellette": {
   "tag": "r",
   "festa": {
    "ok": [
     "Alla porta {A} attacca: «Ci sono un pinguino e...». Il portiere spalanca pur di non sentire.",
     "{A} alla porta racconta la barzelletta dello scimpanzé. La guardia ride, si piega e nessuno controlla."
    ],
    "perde": [
     "Alla porta {A} dimentica il finale della barzelletta. La guardia: «Quello non è lo zio di nessuno.»"
    ],
    "ferito": [
     "La barzelletta di {A} fa ridere solo chi la racconta: tanto che arriva il singhiozzo dello zio."
    ]
   },
   "guardie": {
    "ok": [
     "Parte la barzelletta di venti minuti di {A}: le guardie fingono una telefonata e scappano.",
     "Nome? {A} parte con «Tre italiani in barca...». La guardia ride piano e non chiede altro."
    ],
    "perde": [
     "{A} racconta la barzelletta sul Commendatore davanti al Commendatore. Lo zio è bruciato per tutti."
    ],
    "ferito": [
     "{A} mima il finale col gesto dell'elicottero e si stira un braccio. Ora non va più giù."
    ],
    "male": [
     "La barzelletta di {A} non fa ridere nessuno, neanche il gatto. Silenzio di tomba, poi cappotto e strada."
    ]
   }
  },
  "L'Uomo Sandwich": {
   "tag": "",
   "festa": {
    "ok": [
     "Con due cartelloni del kebab addosso, {A} passa: il portiere ordina il doppio e si distrae.",
     "Il portiere legge il cartellone sulla pancia di {A}, gli viene fame e corre a ordinare un kebab."
    ],
    "perde": [
     "{A} si incastra nel portone e il cartello si spezza: resta solo «chiuso il lunedì». Che pubblicità!"
    ],
    "ferito": [
     "Due assi sulle spalle tutta la sera: {A} entra con il collo a tartaruga."
    ]
   },
   "guardie": {
    "ok": [
     "«Documenti!» {A} tira la testa dentro i cartelloni: le guardie vedono solo un menù e passano oltre.",
     "«Kebab con salsa, solo stasera!» Le guardie corrono a cercarlo in cucina e {A} ha via libera."
    ],
    "perde": [
     "La guardia capo telefona al kebab: non esiste. La pubblicità di {A} è finita."
    ],
    "ferito": [
     "Passando stretto tra i cartelloni in una porta, {A} si schiaccia il naso."
    ],
    "male": [
     "Il cartellone di {A} butta giù il busto di Perfidi: la pubblicità del kebab continua sul marciapiede."
    ]
   }
  },
  "Il Fan del Buffet": {
   "tag": "",
   "festa": {
    "ok": [
     "Il portiere chiede l'invito, {A} risponde a bocca piena. Lui lo capisce fin troppo e apre.",
     "{A} si avvicina al vassoio oltre la porta, gomiti larghi: il portiere non osa fermare una fame così."
    ],
    "perde": [
     "Davanti alle tartine {A} sospira «sono a posto così»: nessun vero mangione lo direbbe. Scusa bruciata."
    ],
    "ferito": [
     "Mangiare tre panini di corsa sul gradino: {A} entra col singhiozzo."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie si avvicinano e {A} ringhia sul vassoio: «Le polpette sono mie!». Girano al largo.",
     "«Documenti!» {A} indica le polpette. La squadra le assaggia e la domanda va persa."
    ],
    "perde": [
     "Passa un vassoio di polpette e {A} non lo guarda nemmeno: le guardie capiscono che è tutta scena."
    ],
    "ferito": [
     "Difendere il piatto davanti alle guardie fa finire a {A} un'oliva nel naso."
    ],
    "male": [
     "{A} assaggia la torta di Perfidi prima delle candeline: il festeggiato offre il resto della serata fuori."
    ]
   }
  },
  "L'Imbucato Professionista": {
   "tag": "",
   "festa": {
    "ok": [
     "«Ci siamo già visti!» Il portiere fa di sì per non fare figure e {A} entra con pacche sulla spalla.",
     "{A} si infila nel mezzo di un gruppo parlando fitto. Il portiere conta solo teste."
    ],
    "perde": [
     "«Dove ci siamo visti?» {A} tenta «al matrimonio di un cugino»: il portiere non ne ha."
    ],
    "ferito": [
     "{A} si intrufola dalla finestra della cucina per restare professionale: graffi sulle braccia."
    ]
   },
   "guardie": {
    "ok": [
     "Alle domande {A} risponde «ma dai, lei mi conosce!». La guardia dubita di sé e saluta.",
     "La squadra vuole nomi: {A} ne cita sette a caso, e tre sono veri cugini di Perfidi. Via libera."
    ],
    "perde": [
     "Si scopre che {A} è in venti foto di venti feste diverse: l'imbucato ha stufato tutti."
    ],
    "ferito": [
     "Troppi salatini presi al volo tra una fuga e l'altra: {A} ha un singhiozzo da record."
    ],
    "male": [
     "{A} dice a Perfidi «Ci siamo già visti!». Lui ricorda benissimo: a una festa senza invito. Fuori!"
    ]
   }
  },
  "Il Sosia di un Cantante": {
   "tag": "",
   "festa": {
    "ok": [
     "Ciuffo finto e una mossa sola: {A} la fa alla porta e la guardia urla «È lui!». Passa tra i selfie.",
     "Niente invito, solo un colpo d'anca: «Lo fa solo lui!» E il portone si apre davanti a {A}."
    ],
    "perde": [
     "Il ciuffo finto si stacca davanti alla porta. {A} lo raccoglie e se lo mette in tasca: finito."
    ],
    "ferito": [
     "La mossa del sosia è così ampia che a {A} si blocca l'anca. Entra con un passo di traverso."
    ]
   },
   "guardie": {
    "ok": [
     "L'unica mossa di {A} incanta le guardie: la provano anche loro e scordano il controllo.",
     "«Documenti!» {A} scuote il ciuffo e firma un autografo: la guardia lo mette nel cappello, felice."
    ],
    "perde": [
     "Le guardie vogliono una seconda mossa e {A} non ce l'ha. Il pubblico fischia: sosia bocciato."
    ],
    "ferito": [
     "Per la quarantesima volta la mossa del sosia: {A} resta col bacino di lato tutta la sera."
    ],
    "male": [
     "Il ciuffo di {A} plana nel brodo di Perfidi: parte la macchina che riporta il sosia a casa."
    ]
   }
  },
  "Il Turista Perso": {
   "tag": "",
   "festa": {
    "ok": [
     "Sandali coi calzini e mappa al vento, {A} chiede del castello: il portiere lo cerca in salone insieme.",
     "Con la mappa capovolta {A} avanza a testa bassa: il portiere non ha cuore di fermare chi è così perso."
    ],
    "perde": [
     "Il portiere sente {A} chiedere del castello in perfetto dialetto del posto. Turista finto."
    ],
    "ferito": [
     "Camminare coi sandali sulla ghiaia: {A} ha un sassolino che punge a ogni passo."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie chiedono i documenti, {A} chiede del castello. Discutono la strada per mezz'ora.",
     "«Per il castello?» Ogni guardia indica una direzione e si perde nel corridoio mentre {A} va."
    ],
    "perde": [
     "Cade dalla tasca di {A} un biglietto dell'autobus di zona. Non è perso per niente."
    ],
    "ferito": [
     "Girare la mappa per le guardie fino a mezzanotte: {A} ha gli occhi a spirale."
    ],
    "male": [
     "{A} chiede a Perfidi se conosce un castello più bello di questa casetta: la gita continua in strada."
    ]
   }
  },
  "Quello che Saluta Tutti": {
   "tag": "",
   "festa": {
    "ok": [
     "«Carissimo!» {A} bacia il portiere su due guance: lui finge di ricordare e apre senza guardare la lista.",
     "«Come sta il gatto?» chiede {A}. Il portiere non ha gatti, si sente in colpa e fa passare."
    ],
    "perde": [
     "{A} saluta il portiere col nome di un altro, e il portiere porta la targhetta. Addio amicizia."
    ],
    "ferito": [
     "{A} stringe la mano a tutta la coda dell'ingresso: entra con le dita che paiono salsicce."
    ]
   },
   "guardie": {
    "ok": [
     "{A} saluta ogni guardia con un nome inventato: tutte rispondono per educazione e il passaggio è libero.",
     "«Chi è?» «Ma come, quella volta al mare!» La guardia si arrende e finge di ricordare {A}."
    ],
    "perde": [
     "«Non ci conosciamo!» urla la guardia in pieno salone: la fama di grande simpatia di {A} crolla."
    ],
    "ferito": [
     "Un capo guardia ricambia l'abbraccio di {A} con entusiasmo: qualche costola protesta. ¦ Il guaio di essere amici."
    ],
    "male": [
     "«Carissimo!» La pacca di {A} fa volare il parrucchino di Perfidi: saluti, e subito fuori dal cancello. ¦ Era un parrucchino nuovo."
    ]
   }
  },
  "Il Tipo che Cerca il Gatto": {
   "tag": "",
   "festa": {
    "ok": [
     "«Micio micio!» {A} entra a quattro zampe e cerca sotto i tappeti. Il portiere si mette a cercare anche lui. ¦ In due si cerca meglio.",
     "{A} agita una scatoletta: «Il gatto è scappato dentro!» Il portiere spalanca per paura del padrone."
    ],
    "perde": [
     "Il gatto è lì da un'ora, sulla spalla del portiere. La ricerca di {A} finisce in imbarazzo."
    ],
    "ferito": [
     "{A} gattona sul vialetto fino all'ingresso e si riempie le ginocchia di ghiaia."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vogliono i documenti, ma {A} dice «Micio è nella cassaforte?» Corrono a controllare.",
     "Ogni stanza chiusa si apre per {A} che chiama «micio»: nessuna guardia vuole il gatto nei guai."
    ],
    "perde": [
     "Il gatto passa davanti alle guardie e {A} chiama «Fido»: un padrone vero sa il nome."
    ],
    "ferito": [
     "{A} cerca il micio sotto il divano davanti alle guardie e ne esce con gli occhi pieni di polvere."
    ],
    "male": [
     "{A} scambia la stola di pelo di Perfidi per il gatto e la chiude in gabbietta. Fuori, gabbietta compresa."
    ]
   }
  },
  "Il Cercatore di Funghi": {
   "tag": "",
   "festa": {
    "ok": [
     "{A} si presenta con cestino e stivali: «Il bosco finisce qui?» Il portiere, gentile, indica la porta.",
     "Un porcino sotto il naso al posto dell'invito: {A} fa sognare il risotto. Porta spalancata."
    ],
    "perde": [
     "Il portiere annusa i funghi di {A}: sono di plastica, col prezzo sotto. Addio passeggiata."
    ],
    "ferito": [
     "Entrando nella villa dal giardino, {A} attraversa un'ortica: gratta fino a domani."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie vedono il cestino di {A} e raccontano dov'è che loro trovano i porcini. Si scordano il controllo.",
     "«Che ci fa qui?» {A} indica il tappeto verde: «Ci crescono le spugnole.» Lo frugano in ginocchio."
    ],
    "perde": [
     "Una guardia esperta di funghi chiede che specie sia: {A} dice «a forma di ombrello». Scoperto il trucco."
    ],
    "ferito": [
     "{A} si china sul tappeto a cercare finché le guardie passano: la schiena resta piegata a uncino."
    ],
    "male": [
     "{A} offre alle guardie un fungo dal nome sospetto: allarme generale e cestino in strada, con chi lo porta."
    ]
   }
  },
  "Il Babbo Natale Fuori Stagione": {
   "tag": "",
   "festa": {
    "ok": [
     "È luglio e {A} arriva con la barba: il portiere chiede un trenino, Babbo Natale lo promette, porta aperta.",
     "«Oh oh oh!» Il portiere vede il suo nome tra i cattivi nel libro di {A} e decide di non fare storie."
    ],
    "perde": [
     "La barba di {A} si scolla per il sudore davanti al portiere. Il Natale finisce a luglio."
    ],
    "ferito": [
     "Col vestito di lana a quaranta gradi, {A} entra con un'irritazione da maglione ovunque."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie chiedono i documenti, {A} chiede le letterine: ne scrivono tutte, chine sul tavolo, mute.",
     "Una guardia vuole la renna. «È in ferie.» Sospira, abbraccia il sacco di {A} e lascia andare. ¦ Le renne hanno diritto alle ferie."
    ],
    "perde": [
     "La guardia tira la barba di {A} per scherzo e le resta in mano: pianto generale, Natale bocciato."
    ],
    "ferito": [
     "{A} si infila nel camino per sfuggire alle domande e ne esce tossendo fuliggine a nuvolette."
    ],
    "male": [
     "Il sacco di {A} si apre: calze bucate, e una vola nella zuppa di Perfidi. Babbo Natale torna a casa."
    ]
   }
  },
  "Il Suonatore di Triangolo": {
   "tag": "",
   "festa": {
    "ok": [
     "Due ore di attesa, poi {A} fa «ting» all'orecchio del portiere: lui pensa al suo campanello e apre.",
     "«Ha l'invito?» «Il mio assolo è fra un minuto», dice {A}. Il portiere non osa fermare l'orchestra."
    ],
    "perde": [
     "{A} manca il triangolo e il ting non arriva: il portiere capisce che non è musica. ¦ Solo aria."
    ],
    "ferito": [
     "La bacchetta di {A} rimbalza sul triangolo e finisce sulla fronte. Bernoccolo con suono."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie fanno domande, {A} conta le pause: «Ssh, sessantaquattro...» Le guardie tacciono e aspettano.",
     "Il ting di {A} suona come l'ora di cena: tutte le guardie corrono in cucina. ¦ Mai una cena così puntuale."
    ],
    "perde": [
     "Una guardia chiede di suonare un'altra nota: {A} ne ha una sola. La carriera tintinna e finisce."
    ],
    "ferito": [
     "{A} tiene il triangolo col braccio alzato ad aspettare il suo turno: il braccio si addormenta."
    ],
    "male": [
     "Il ting di {A} rovina la pausa drammatica di Perfidi. Il padrone caccia il triangolo e chi lo suona."
    ]
   }
  },
  "Il Venditore di Ombrelli": {
   "tag": "",
   "festa": {
    "ok": [
     "C'è il sole, ma {A} apre un ombrello e lo regge sopra il portiere che suda: lui ringrazia e lo fa passare. ¦ Ombra gratis, per oggi.",
     "Due gocce proprio ora: il portiere, senza cappello, compra un ombrello e apre il portone a {A}."
    ],
    "perde": [
     "L'ombrello di {A} si rivolta al contrario davanti al portiere: nessuno compra da un venditore così."
    ],
    "ferito": [
     "Un ombrello di {A} si chiude di scatto sul dito: entra con l'indice grosso come un fico."
    ]
   },
   "guardie": {
    "ok": [
     "Le guardie bloccano {A} mentre scatta l'irrigazione: tre ombrelli aperti, tre guardie asciutte e felici.",
     "«Cosa vende?» {A} apre un ombrellone da spiaggia in salone: tutti sotto a prendere il fresco."
    ],
    "perde": [
     "Si alza il vento dal condizionatore e gli ombrelli di {A} volano tutti dalla finestra. Bottega vuota."
    ],
    "ferito": [
     "{A} apre un ombrello in faccia alla guardia per non rispondere, e la stecca torna sul sopracciglio."
    ],
    "male": [
     "La punta dell'ombrello di {A} buca il palloncino gigante di Perfidi. Gli affari continuano in strada."
    ]
   }
  },
  "Il Maggiordomo Fedele a Te": {
   "tag": "",
   "cantina": {
    "ok": [
     "Porta della cantina sbarrata: il maggiordomo apre col passepartout e porge a {A} un tè bollente. ¦ Con due zollette.",
     "Tra le bottiglie {A} batte i denti: il maggiordomo scende con vestaglia, poltrona e brodino. ¦ Servito."
    ],
    "scappa": [
     "Il maggiordomo libera {A}, poi annuncia la pensione: parte per il mare col vassoio sotto il braccio. ¦ Se l'è meritata."
    ],
    "ferito": [
     "Il maggiordomo apre la cantina e offre a {A} un tè rovente: ora parla con la lingua lessa. ¦ Servizio a regola d'arte."
    ],
    "male": [
     "Il maggiordomo annuncia a gran voce dalle scale: «La cantina è aperta, {A}!». Le guardie ringraziano."
    ]
   },
   "indizio": {
    "ok": [
     "Il maggiordomo spolvera ogni giorno novantanove stanze: a {A} indica quella che gli è vietata.",
     "Cento porte e un segreto: sul piattino del tè di {A} il maggiordomo scrive con lo zucchero il numero giusto."
    ],
    "scappa": [
     "Il maggiordomo dà a {A} la mappa col segreto e si licenzia: aprirà una sala da tè in montagna."
    ],
    "ferito": [
     "Il maggiordomo porta {A} nella stanza giusta passando dal camino: ora starnutisce fuliggine. ¦ Una scorciatoia d'epoca."
    ],
    "male": [
     "Il maggiordomo presenta {A} a ogni stanza col nome intero, a voce alta: alla terza arrivano le guardie. ¦ Il protocollo è protocollo."
    ]
   }
  },
  "La Governante": {
   "tag": "",
   "cantina": {
    "ok": [
     "Dietro la porta della cantina tintinnano trecento chiavi: la governante apre e prepara a {A} un semolino.",
     "Sottochiave tra le bottiglie, {A} sente un passo: è la governante, con la chiave giusta e uno scialle."
    ],
    "scappa": [
     "La governante apre la cantina a {A}, lascia il mazzo sul tavolo: dopo trent'anni va a imparare il tango. ¦ Aveva le scarpe pronte."
    ],
    "ferito": [
     "La governante apre la cantina e spolvera {A} col piumino, da capo a piedi: starnuti a ripetizione."
    ],
    "male": [
     "La governante apre, vede il fango sulle scarpe di {A} e chiama la guardia: chi sporca va al cancello."
    ]
   },
   "indizio": {
    "ok": [
     "Trent'anni di servizio e una sola chiave mai usata: la governante la dà a {A}, è quella del segreto.",
     "La governante rifà i letti e nota una stanza dove il materasso scricchiola: la indica a {A}."
    ],
    "scappa": [
     "La governante consegna a {A} la chiave della stanza col segreto e va a trovare la sorella in campagna."
    ],
    "ferito": [
     "La governante lancia il mazzo a {A} per indicare la porta: trecento chiavi sul piede. ¦ Le conta una per una."
    ],
    "male": [
     "La governante sente {A} camminare sul pavimento appena incerato e suona il campanello d'allarme."
    ]
   }
  },
  "Il Capo della Sicurezza": {
   "tag": "",
   "cantina": {
    "ok": [
     "Con un «telecamere in manutenzione» il capo della sicurezza apre la cantina e passa a {A} il suo giubbotto.",
     "Il capo della sicurezza chiude il verbale, apre la cantina e offre a {A} il caffè del turno di notte."
    ],
    "scappa": [
     "Il capo della sicurezza apre a {A}, riconsegna il distintivo e inizia a insegnare yoga. ¦ Posizione del mastino."
    ],
    "ferito": [
     "Il capo della sicurezza accompagna {A} fuori dalla cantina col braccio stretto: un formicolio fino al gomito. ¦ Presa professionale."
    ],
    "male": [
     "Il capo apre la cantina e per abitudine porta {A} al portone col cappotto già infilato."
    ]
   },
   "indizio": {
    "ok": [
     "Dal registro di ronda il capo della sicurezza vede una sola porta sorvegliata doppia: la mostra a {A}.",
     "Il capo della sicurezza spegne l'allarme di una sola stanza, strizza l'occhio e {A} capisce quale."
    ],
    "scappa": [
     "Il capo della sicurezza dice a {A} la stanza e si mette in proprio: aprirà un corso di karate."
    ],
    "ferito": [
     "Il capo della sicurezza fa a {A} il saluto militare indicando la porta: gomito in un occhio."
    ],
    "male": [
     "Il capo della sicurezza indica a {A} la stanza parlando nella radio accesa: rispondono in dieci."
    ]
   }
  },
  "La Moglie del Cattivo": {
   "tag": "",
   "cantina": {
    "ok": [
     "La moglie di Perfidi apre la cantina con la data dell'anniversario e copre {A} con la sua pelliccia. ¦ Lui non la ricorda mai.",
     "La chiave non si trova? La moglie del Commendatore fa smontare la porta e offre a {A} cioccolata calda."
    ],
    "scappa": [
     "La moglie di Perfidi apre a {A} ed esce col trolley: l'anniversario stavolta se lo festeggi il marito."
    ],
    "ferito": [
     "La moglie di Perfidi apre e racconta a {A} dieci anni di lamentele sul marito: un fischio alle orecchie."
    ],
    "male": [
     "Per far ingelosire il marito, la moglie di Perfidi esce dalla cantina a braccetto con {A}: guardie!"
    ]
   },
   "indizio": {
    "ok": [
     "«Mio marito nasconde tutto dietro il ritratto più brutto»: {A} lo cerca e trova il passaggio giusto.",
     "La moglie di Perfidi porta {A} davanti allo studio: «Qui non mi fa mai entrare. Quindi è qui»."
    ],
    "scappa": [
     "Stanza svelata a {A} e gatto salutato: la moglie di Perfidi se ne va dalla sorella."
    ],
    "ferito": [
     "La moglie di Perfidi presta i suoi tacchi a {A} per salire alla stanza del segreto: caviglie di gelatina."
    ],
    "male": [
     "La moglie di Perfidi urla la stanza a {A} insultando il marito: accorre tutta la villa, guardie in testa."
    ]
   }
  },
  "L'Architetto dei Passaggi Segreti": {
   "tag": "",
   "cantina": {
    "ok": [
     "In cantina una libreria gira: sbuca l'architetto, che si era perso, e guida {A} fino a un bel camino.",
     "L'architetto tira un candelabro e la parete si apre: {A} passa dalla cantina a una poltrona calda."
    ],
    "scappa": [
     "L'architetto libera {A} dalla cantina, poi imbocca un passaggio nuovo per esplorarlo e non si rivede. ¦ Manda cartoline dal muro."
    ],
    "ferito": [
     "L'architetto fa girare la libreria troppo in fretta: {A} esce dalla cantina col capogiro. ¦ Gira tutto, libreria compresa."
    ],
    "male": [
     "La libreria dell'architetto gira e scarica {A} dritto in mezzo al salone, davanti al capo delle guardie."
    ]
   },
   "indizio": {
    "ok": [
     "L'architetto ricorda tre passaggi su dieci, ma il terzo porta nella stanza del segreto: {A} lo imbocca.",
     "Tra cento stanze l'architetto bussa sui muri, finché uno suona vuoto: lo mostra a {A}."
    ],
    "scappa": [
     "L'architetto disegna per {A} la via del segreto, poi parte per un corso su come non perdersi."
    ],
    "ferito": [
     "L'architetto guida {A} in un passaggio bassissimo verso la stanza: bernoccolo a punta."
    ],
    "male": [
     "L'architetto si perde, {A} pure, e il passaggio sbuca nella sala riunioni delle guardie."
    ]
   }
  },
  "L'Hacker della Stanza Server": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Un clic dalla stanza server: la cantina si apre, parte il riscaldamento e {A} si gode il calduccio.",
     "L'hacker apre la porta della cantina dal computer e ordina a domicilio per {A} una pizza bollente."
    ],
    "scappa": [
     "L'hacker apre la cantina a {A}, chiude il portatile e parte per un raduno di nerd in Finlandia. ¦ Fa freddo, ma c'è il wifi."
    ],
    "ferito": [
     "L'hacker apre la porta della cantina a distanza e la spalanca sul naso di {A}."
    ],
    "male": [
     "L'hacker apre la cantina ma per errore anche le sirene: {A} esce tra luci blu e guardie."
    ]
   },
   "indizio": {
    "ok": [
     "L'hacker segue i cavi della villa: la stanza più protetta è il terzo studio, scrive a {A}.",
     "L'hacker fa lampeggiare le luci solo davanti alla porta del segreto: {A} la trova al volo."
    ],
    "scappa": [
     "L'hacker manda a {A} la stanza sul telefono e va a fare un anno senza internet in montagna."
    ],
    "ferito": [
     "L'hacker apre a {A} dieci porte fino alla stanza, e l'ultima si richiude sul dito: ahi."
    ],
    "male": [
     "L'hacker invia la stanza del segreto a {A}, ma clicca «invia a tutti»: leggono pure le guardie. ¦ Il tasto maledetto."
    ]
   }
  },
  "La Segretaria Personale": {
   "tag": "",
   "cantina": {
    "ok": [
     "La segretaria segna in agenda «liberare {A} alle 23»: alle 23 in punto la cantina si apre. ¦ La tisana è alle 23:05.",
     "Cantina chiusa? La segretaria prenota a {A} un massaggiatore, che arriva, apre e scioglie pure le spalle."
    ],
    "scappa": [
     "La segretaria apre la cantina a {A}, controlla l'orologio e va in ferie: le prime dal 2009. ¦ Torna forse nel 2040."
    ],
    "ferito": [
     "La segretaria apre la cantina e, già che c'è, graffetta la manica di {A} a una fattura. ¦ Ora è protocollata."
    ],
    "male": [
     "La segretaria telefona a tutti per fissare la fuga di {A} dalla cantina: le guardie arrivano puntuali."
    ]
   },
   "indizio": {
    "ok": [
     "Nell'agenda della segretaria c'è scritto «spolverare il segreto, stanza azzurra»: {A} ci va.",
     "La segretaria fissa a {A} un appuntamento col segreto, stanza 41, ore 1. ¦ Puntualità."
    ],
    "scappa": [
     "La segretaria detta a {A} il numero della stanza, poi chiude l'agenda: si è data un anno sabbatico."
    ],
    "ferito": [
     "La segretaria fa sfogliare a {A} dieci anni di agenda per la stanza: occhi a girandola."
    ],
    "male": [
     "La segretaria segna {A} nel registro delle visite alla stanza segreta: le guardie lo leggono ogni ora."
    ]
   }
  },
  "L'Agente Segreto in Pensione": {
   "tag": "",
   "cantina": {
    "ok": [
     "Vent'anni sotto copertura: l'agente in pensione apre la cantina con una forcina e porta a {A} un plaid.",
     "Toc toc in codice: l'agente in pensione apre e ha già il tè bollente pronto per {A}."
    ],
    "scappa": [
     "L'agente in pensione apre a {A}, decide che la sua copertura è finita e va a coltivare pomodori. ¦ Sotto falso nome, sempre."
    ],
    "ferito": [
     "L'agente in pensione fa rotolare {A} fuori dalla cantina alla vecchia maniera: spalla ammaccata. ¦ Alla vecchia maniera, appunto."
    ],
    "male": [
     "L'agente in pensione chiama {A} con un codice vecchio di vent'anni: ormai lo sanno solo le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "L'agente in pensione ha appuntato tutto in un cruciverba: la definizione del segreto porta {A} alla porta.",
     "Da un giornale bucato l'agente in pensione fissa un quadro: «È lì dietro», sussurra a {A}."
    ],
    "scappa": [
     "L'agente in pensione dice a {A} dov'è il segreto e va finalmente a riscuotere la pensione."
    ],
    "ferito": [
     "Per arrivare alla stanza, l'agente insegna a {A} il passo da spia: crampo al polpaccio."
    ],
    "male": [
     "L'agente in pensione confonde le stanze di oggi con quelle del '98 e porta {A} in quella delle guardie."
    ]
   }
  },
  "Il Braccio Destro del Cattivo": {
   "tag": "",
   "cantina": {
    "ok": [
     "«Voglio cambiare vita»: il braccio destro apre la cantina e prepara a {A} la prima tisana da buono.",
     "In lacrime di gioia, il braccio destro apre la cantina e mette a {A} il cappotto di lana."
    ],
    "scappa": [
     "Il braccio destro apre a {A}, straccia il contratto e va a fare il volontario in un canile. ¦ Cambia vita davvero."
    ],
    "ferito": [
     "Il braccio destro libera {A} con un abbraccio da ex cattivo: costole a fisarmonica. ¦ Abbraccia forte."
    ],
    "male": [
     "Il braccio destro apre la cantina e, per abitudine, urla: «Capo, ho trovato {A}!»."
    ]
   },
   "indizio": {
    "ok": [
     "Ogni sera la valigetta finiva in una sola stanza: il braccio destro ci porta {A}.",
     "Il braccio destro pentito disegna a {A} una mappa con una X enorme sulla stanza giusta."
    ],
    "scappa": [
     "Il braccio destro confida la stanza a {A}, si toglie gli occhiali neri e va a fare il fioraio."
    ],
    "ferito": [
     "Il braccio destro trascina {A} alla stanza del segreto stringendo troppo forte: polso dolorante."
    ],
    "male": [
     "Davanti alla porta il braccio destro ci ripensa e torna dal padrone, con {A} sottobraccio."
    ]
   }
  },
  "Il Progettista del Caveau": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il progettista conosce un mattone finto in cantina: {A} lo spinge, esce e trova pure una stufetta.",
     "Cantina sbarrata: il progettista la apre con un calcetto studiato e copre {A} col suo cappotto."
    ],
    "scappa": [
     "Il progettista apre la cantina a {A}, non riceve complimenti e torna offeso nel suo studio. ¦ Bastava un «bravo»."
    ],
    "ferito": [
     "Il progettista fa uscire {A} dal condotto segreto della cantina, stretto: ora ha le spalle a gruccia. ¦ Il progetto era su misura."
    ],
    "male": [
     "Aperta la cantina, il progettista spiega a tutta voce il trucco della porta: le guardie trovano {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il progettista disegna su un tovagliolo la stanza col doppio muro: {A} sa dove cercare il segreto.",
     "Il progettista mostra a {A} l'unica stanza col pavimento rinforzato, gonfiando il petto. ¦ Scoppia quasi il panciotto."
    ],
    "scappa": [
     "Il progettista svela a {A} la stanza, riceve la chiamata per un caveau in Svizzera e parte di corsa."
    ],
    "ferito": [
     "Il progettista porta {A} alla stanza del segreto senza avvisare del gradino: un ginocchio che cigola."
    ],
    "male": [
     "«{A} cerca proprio la mia stanza segreta, che onore!»: il progettista lo racconta a tutti gli invitati."
    ]
   }
  },
  "La Mamma del Cattivo": {
   "tag": "r",
   "cantina": {
    "ok": [
     "La mamma sgrida il Commendatore: «Fai uscire subito quella persona!». {A} esce e riceve la pastina.",
     "La mamma apre la cantina, controlla se {A} ha preso freddo e infila il maglione della nonna."
    ],
    "scappa": [
     "La mamma apre la cantina a {A}, poi va a giocare a carte dalle amiche: stasera torna tardi."
    ],
    "ferito": [
     "La mamma tira fuori {A} dalla cantina e pizzica le guance: due mele rosse. ¦ Come da piccoli."
    ],
    "male": [
     "La mamma apre la cantina e chiama il figlio: «Vieni a salutare {A}!». Perfidi arriva con le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "La mamma di Perfidi obbliga il figlio a confessare dove tiene le sue cose importanti, e {A} ascolta.",
     "La mamma sa che il figlio nasconde tutto sotto il letto: porta {A} dritto nella camera giusta."
    ],
    "scappa": [
     "La mamma confida a {A} la stanza del segreto, poi va a dormire: oltre quell'ora niente chiacchiere."
    ],
    "ferito": [
     "La mamma porta {A} alla stanza del segreto a braccetto: braccio intorpidito fino all'alba. ¦ La mamma non molla."
    ],
    "male": [
     "La mamma dice a {A} la stanza, poi ne parla col figlio: «Che persona educata, cerca il segreto»."
    ]
   }
  },
  "Il Commercialista del Cattivo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il commercialista scopre che la chiave è segnata tra le spese: la fa portare a {A}, con tè caldo e coperta.",
     "Il commercialista mette la cantina tra le spese detraibili, apre a {A} e accende la stufetta a fattura."
    ],
    "scappa": [
     "Il commercialista apre a {A}, fa i conti e scopre di avere ferie arretrate dal 1993: parte. ¦ Trentadue anni di mare."
    ],
    "ferito": [
     "Il commercialista fa firmare a {A} il foglio di uscita con la penna che perde: mani blu. ¦ Inchiostro a norma."
    ],
    "male": [
     "Per aprire, il commercialista chiede in portineria una ricevuta a nome di {A}: arrivano le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Il commercialista sa dove finisce ogni acquisto: la cassaforte è nella camera rossa, dice a {A}.",
     "Il commercialista mostra a {A} la bolletta: una sola stanza paga il riscaldamento doppio. Eccola."
    ],
    "scappa": [
     "Il commercialista passa a {A} il numero della stanza e va a fare l'apicoltore."
    ],
    "ferito": [
     "Il commercialista fa sfogliare a {A} i faldoni per trovare la stanza: starnuti a raffica."
    ],
    "male": [
     "Il commercialista registra a voce alta «{A}, visita al caveau, una», davanti al padrone."
    ]
   }
  },
  "La Spia Doppia": {
   "tag": "",
   "cantina": {
    "ok": [
     "«Da che parte stiamo?», chiede a {A} la spia doppia. Poi apre la cantina e offre una zuppa calda.",
     "La spia doppia giura alle guardie che la cantina è chiusa bene, poi la apre e dà a {A} un cappotto."
    ],
    "scappa": [
     "La spia doppia apre la cantina a {A}, poi scopre di lavorare anche per un'agenzia in Brasile e parte."
    ],
    "ferito": [
     "Un codice segreto a suon di pacche: la spia doppia libera {A} dalla cantina, con una spalla viola."
    ],
    "male": [
     "La spia doppia apre a {A} e, per non fare torto a nessuno, avvisa subito anche le guardie. ¦ È imparziale."
    ]
   },
   "indizio": {
    "ok": [
     "La spia doppia lavora anche per il Commendatore: gli chiede dov'è il segreto e lo riferisce a {A}.",
     "La spia doppia accompagna Perfidi al segreto seminando briciole: {A} le segue fino alla stanza."
    ],
    "scappa": [
     "La spia doppia sussurra a {A} la stanza del segreto, si mette due baffi e sparisce a fare la tripla. ¦ La doppia non bastava."
    ],
    "ferito": [
     "La spia doppia fa inghiottire a {A} il biglietto con l'indizio: parte un singhiozzo che non passa."
    ],
    "male": [
     "Stessa stanza e stesso orario, a {A} e alle guardie: la spia doppia non fa preferenze."
    ]
   }
  },
  "Il Proprietario di Prima": {
   "tag": "",
   "cantina": {
    "ok": [
     "La villa era sua: il vecchio proprietario solleva una botola in cantina, {A} sale e si scalda al suo camino.",
     "Sottochiave al fresco? Il proprietario di prima apre con la chiave di riserva e offre a {A} le sue pantofole."
    ],
    "scappa": [
     "Il vecchio proprietario apre a {A}, guarda com'è ridotta la sua cantina e se ne va indignato. ¦ Che muffa, che orrore."
    ],
    "ferito": [
     "Il vecchio proprietario fa uscire {A} da una botola troppo stretta: fianchi incastrati e passo storto."
    ],
    "male": [
     "La botola del vecchio proprietario porta {A} nella veranda nuova, piena di guardie. «Ai miei tempi no!». ¦ Ai suoi tempi era un orto."
    ]
   },
   "indizio": {
    "ok": [
     "Il vecchio proprietario nota una porta che ai suoi tempi non c'era: «È lì», dice a {A}.",
     "Il vecchio proprietario ricorda una cassaforte dietro il camino della sala blu: {A} ci va."
    ],
    "scappa": [
     "Il proprietario di prima svela a {A} la stanza, poi va a comprare un'altra villa più piccola."
    ],
    "ferito": [
     "Il vecchio proprietario spiega a {A} la stanza a colpi di bastone sul pavimento: e uno sul mignolo."
    ],
    "male": [
     "Il vecchio proprietario urla «Quella era la mia stanza!» accanto a {A}: arrivano tutte le guardie."
    ]
   }
  },
  "L'Autista di Fiducia": {
   "tag": "",
   "cantina": {
    "ok": [
     "L'autista non trova {A} al parcheggio, scende in cantina e offre i sedili riscaldati della sua auto.",
     "L'autista scende in cantina con il cric, fa saltare il chiavistello e dà a {A} il plaid della macchina."
    ],
    "scappa": [
     "L'autista apre la cantina a {A}, lascia il berretto sul cofano e va a guidare i go-kart."
    ],
    "ferito": [
     "L'autista apre la cantina e spinge {A} nel bagagliaio della limousine: schiena a S. ¦ Il bagagliaio è di lusso."
    ],
    "male": [
     "L'autista libera {A} e suona il clacson di vittoria: le guardie escono in giardino a controllare."
    ]
   },
   "indizio": {
    "ok": [
     "L'autista ha sentito Perfidi parlare in auto: «La valigetta sta nello studio degli specchi». {A} va.",
     "Dal parcheggio l'autista vede Perfidi affacciarsi sempre alla stessa finestra: la indica a {A}."
    ],
    "scappa": [
     "L'autista confida a {A} la stanza e parte per un giro d'Italia senza più nessuno da portare."
    ],
    "ferito": [
     "L'autista porta {A} alla porta giusta facendo manovre in corridoio: nausea da curve."
    ],
    "male": [
     "L'autista ripete la stanza a {A} dall'interfono dell'auto, con Perfidi sul sedile dietro."
    ]
   }
  },
  "Il Cuoco di Famiglia": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il cuoco scende a prendere le patate, vede {A} al freddo e apre: brodo e poltrona vicino ai forni.",
     "Il montacarichi arriva in cantina: il cuoco ci infila {A} con un brodo fumante e tira su."
    ],
    "scappa": [
     "Il cuoco libera {A} dalla cantina e se ne va: ha vinto un posto in un reality di dolci. ¦ Ha già il grembiule."
    ],
    "ferito": [
     "Il cuoco tira su {A} dalla cantina col montacarichi delle cipolle: occhi che lacrimano."
    ],
    "male": [
     "Il cuoco apre la cantina cantando a squarciagola: le guardie vengono a chiedere il bis e scoprono {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il cuoco porta ogni notte uno spuntino in una sola stanza chiusa: la indica a {A}.",
     "Il cuoco sa che Perfidi ha paura dei ladri e dorme accanto alla valigetta: porta {A} in punta di piedi."
    ],
    "scappa": [
     "Il cuoco scrive la stanza su un tovagliolo per {A} e va a lavorare su una nave da crociera."
    ],
    "ferito": [
     "Il cuoco fa assaggiare a {A} la salsa prima di dire la stanza: bocca in fiamme. ¦ Peperoncino di famiglia."
    ],
    "male": [
     "Il cuoco porta {A} fino alla stanza suonando il campanello della cena: corrono tutti."
    ]
   }
  },
  "La Figlia Ribelle del Cattivo": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Dalle scale di servizio arriva la figlia ribelle: apre la cantina e lancia a {A} la sua felpa calda.",
     "La figlia ribelle apre la cantina e porta {A} in camera sua: cioccolata, cuffie e mille coperte."
    ],
    "scappa": [
     "La figlia ribelle apre la cantina a {A}, poi va in tour con la sua band. ¦ Il batterista guida."
    ],
    "ferito": [
     "La figlia ribelle apre la cantina suonando la chitarra elettrica: {A} esce con le orecchie a fischio."
    ],
    "male": [
     "La figlia ribelle mette l'amplificatore al massimo per coprire la fuga di {A}: scende il padre. ¦ Con la vestaglia e i bigodini."
    ]
   },
   "indizio": {
    "ok": [
     "Una sola porta chiusa a chiave: la figlia ribelle ci porta {A} dalla scala di servizio.",
     "Nel diario di papà c'è «secondo piano, stanza verde»: la figlia lo legge a {A}."
    ],
    "scappa": [
     "La figlia ribelle svela a {A} la stanza, si tinge i capelli di blu e scappa a un festival."
    ],
    "ferito": [
     "La figlia ribelle fa passare {A} dalla finestra per la stanza: caviglia storta sull'edera."
    ],
    "male": [
     "La figlia ribelle, per far dispetto al padre, urla «{A} cerca il tuo segreto!». Lui accorre."
    ]
   }
  },
  "Il Fabbro della Villa": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il fabbro ha fatto la serratura della cantina: la apre con un cucchiaio e offre a {A} il suo maglione. ¦ Cucchiaio di sua invenzione.",
     "La porta della cantina non si apre: il fabbro toglie i cardini e scalda {A} con la sua forgia portatile."
    ],
    "scappa": [
     "Il fabbro fa uscire {A} dalla cantina e riceve una chiamata: in città c'è un portone da forzare, va subito."
    ],
    "ferito": [
     "Il fabbro apre la cantina a martellate, a un palmo dall'orecchio di {A}: ora sente le campane. ¦ Fanno le undici."
    ],
    "male": [
     "Il fabbro lima la serratura della cantina cantando a squarciagola: le guardie accorrono e trovano {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Cento porte, ma una sola ha tre serrature: il fabbro la mostra a {A}. Le ha montate lui.",
     "Il fabbro annusa le chiavi: una sa di olio fresco, usata stanotte. {A} la segue fino alla stanza giusta."
    ],
    "scappa": [
     "Il fabbro mostra a {A} la porta del segreto e parte: un castello ha trecento serrature che cigolano."
    ],
    "ferito": [
     "Il fabbro lancia a {A} il mazzo di chiavi con la stanza giusta: bernoccolo sulla fronte."
    ],
    "male": [
     "Davanti a ogni porta il fabbro prova cento chiavi accanto a {A}: il tintinnio porta le guardie."
    ]
   }
  },
  "Lo Psicologo del Cattivo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Lo psicologo apre la cantina e chiede a {A} «Come ti senti?»: una coperta e una tisana, e si sente benissimo.",
     "Lo psicologo trova la chiave sotto il cuscino del divano, apre a {A} e accende la stufa."
    ],
    "scappa": [
     "Lo psicologo apre la cantina a {A}, manda la parcella e si prende un mese di ferie. ¦ Salata come il mare."
    ],
    "ferito": [
     "Lo psicologo fa uscire {A} dopo un'ora di domande: mal di testa da ricordi d'infanzia."
    ],
    "male": [
     "Lo psicologo apre la cantina e chiede a {A}, al megafono, perché si nasconde: rispondono le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "In seduta Perfidi ripete «ho un segreto nel...» e lo psicologo completa per {A}: «...pianoforte».",
     "Dai sogni del Commendatore, lo psicologo capisce che il segreto sta nella stanza con la sua statua: {A} va."
    ],
    "scappa": [
     "Lo psicologo dà a {A} la stanza e scappa: ha un altro paziente, un cattivo con un vulcano."
    ],
    "ferito": [
     "Per arrivare alla stanza lo psicologo fa sdraiare {A} sul lettino: schiena bloccata a tavola. ¦ E parlava della madre."
    ],
    "male": [
     "Lo psicologo dice a Perfidi: «{A} vorrebbe parlare del tuo segreto». Perfidi chiama le guardie."
    ]
   }
  },
  "L'Insegnante di Canto del Cattivo": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Un acuto dell'insegnante di canto fa saltare il chiavistello: {A} esce e riceve miele e sciarpa.",
     "Alle nove c'è lezione: l'insegnante apre, fa respirare {A} a fondo e versa una tisana. Che meraviglia."
    ],
    "scappa": [
     "L'insegnante apre a {A}, poi corre a un provino: la Scala di Milano la vuole stasera. ¦ O forse era il condominio."
    ],
    "ferito": [
     "L'insegnante fa vocalizzare {A} prima di aprire: voce da papera per tutta la notte. ¦ Qua qua."
    ],
    "male": [
     "L'insegnante apre la cantina cantando e rompe mezzi vetri: le guardie seguono i cocci fino a {A}."
    ]
   },
   "indizio": {
    "ok": [
     "L'insegnante sente Perfidi canticchiare «sotto il pianoforte» in scala, e lo riferisce a {A}.",
     "Durante la lezione il Commendatore stona sempre guardando una porta: l'insegnante la mostra a {A}."
    ],
    "scappa": [
     "L'insegnante dice a {A} la stanza e se ne va a dirigere un coro di pensionati."
    ],
    "ferito": [
     "L'insegnante indica la stanza con la bacchetta e {A} se la trova nell'orecchio."
    ],
    "male": [
     "L'insegnante canta l'indizio a {A} a gran voce: le guardie fanno il coro, poi chiedono l'invito."
    ]
   }
  },
  "La Capitana dello Yacht": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cantina dà sul molo: la capitana dello yacht bussa da fuori, apre e offre a {A} la sua giacca e un brodo.",
     "La capitana apre la cantina col gancio da barca e mette {A} a dormire in amaca, sotto una bella coperta."
    ],
    "scappa": [
     "La capitana apre la cantina a {A} dal lato del molo, saluta e salpa: c'è la marea giusta. ¦ La capitana non aspetta."
    ],
    "ferito": [
     "La capitana tira su dalla cantina con una cima {A}, che ora ha le mani rosse come due gamberi."
    ],
    "male": [
     "La capitana festeggia la fuga dalla cantina con la sirena dello yacht: le guardie trovano subito {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Dal molo la capitana vede sempre la stessa finestra accesa di notte: la indica a {A}, stanza trovata.",
     "La capitana presta il binocolo a {A}: si vede benissimo Perfidi che coccola la valigetta, di sopra."
    ],
    "scappa": [
     "La capitana disegna a {A} la stanza del segreto sulla mappa e parte per il giro del mondo."
    ],
    "ferito": [
     "La capitana segna la strada con un nodo marinaro intorno al dito di {A}, che ora è viola."
    ],
    "male": [
     "«Il segreto è a tribordo!», urla la capitana a {A} col megafono di bordo: accorre tutta la sicurezza."
    ]
   }
  },
  "Il Medico di Guardia": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il medico certifica che {A} non può stare al freddo: la guardia apre e arriva la borsa dell'acqua calda.",
     "Il medico scende con la borsa, avvolge {A} in due coperte e misura la febbre: sta benissimo."
    ],
    "scappa": [
     "Il medico fa uscire {A} dalla cantina, poi il suo cercapersone suona e corre in ospedale."
    ],
    "ferito": [
     "Il medico porta {A} fuori dalla cantina sulla barella, ma frena tardi: livido sul naso."
    ],
    "male": [
     "Il medico libera {A} e grida «Paziente in fuga!»: la villa intera corre a dare una mano."
    ]
   },
   "indizio": {
    "ok": [
     "Il medico gira i corridoi: davanti a una sola porta c'è sempre una guardia. La indica a {A}.",
     "Il medico visita Perfidi, che nel sonno da febbre nomina la stanza del segreto: la riferisce a {A}."
    ],
    "scappa": [
     "Il medico mostra a {A} la stanza e si trasferisce a curare i pinguini. ¦ Tosse glaciale."
    ],
    "ferito": [
     "Il medico spinge la barella di {A} fino alla stanza come un razzo: stomaco in gola. ¦ Il codice è rosso."
    ],
    "male": [
     "Il medico prescrive a {A} la stanza del segreto con ricetta scritta grande, e la lascia sul bancone."
    ]
   }
  },
  "L'Ex Socio Arrabbiato": {
   "tag": "",
   "cantina": {
    "ok": [
     "Per fare un dispetto a Perfidi, l'ex socio apre la cantina e offre a {A} la sua giacca e il caffè.",
     "L'ex socio sfonda la porta della cantina con un calcio da offeso, poi coccola {A} con brodo caldo."
    ],
    "scappa": [
     "L'ex socio apre a {A}, poi trova un altro nemico più antipatico e corre da lui. ¦ La rabbia va nutrita."
    ],
    "ferito": [
     "L'ex socio libera {A} e racconta per un'ora come è stato truffato: orecchie in fiamme. ¦ La truffa era lunga."
    ],
    "male": [
     "Per far vedere che ha nuovi amici, l'ex socio presenta {A} a Perfidi, che chiama le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Per rovinare Perfidi, l'ex socio spiffera a {A} che il segreto è dietro la libreria al terzo piano.",
     "L'ex socio conosce la cassaforte che avevano comprato insieme: mostra a {A} dove sta."
    ],
    "scappa": [
     "L'ex socio rivela a {A} la stanza, poi si sente vendicato e va in Grecia a mangiare lo yogurt."
    ],
    "ferito": [
     "L'ex socio bussa forte sul muro per indicare la stanza: un calcinaccio sulla testa di {A}."
    ],
    "male": [
     "L'ex socio, davanti alla stanza, urla a Perfidi «guarda chi ti frega: {A}!»."
    ]
   }
  },
  "Il Guardiano delle Telecamere": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il guardiano vede {A} tremare sullo schermo: mette in pausa, scende, apre e porta la sua stufetta.",
     "Il guardiano delle telecamere trova la chiave della cantina tra le patatine: {A} esce e fa un pisolino caldo."
    ],
    "scappa": [
     "Il guardiano apre la cantina a {A}, scopre che c'è la partita e se ne va a casa a vederla. ¦ Ha i suoi valori."
    ],
    "ferito": [
     "Il guardiano guida {A} fuori dalla cantina con l'interfono, ma confonde destra e sinistra: stinco viola."
    ],
    "male": [
     "Il guardiano apre la cantina a {A} e per sbaglio manda le immagini sul maxischermo della festa. ¦ Ottimo share."
    ]
   },
   "indizio": {
    "ok": [
     "Il guardiano ha cento schermi: riavvolge, trova Perfidi con la valigetta e indica la stanza a {A}.",
     "Il guardiano sa che una sola stanza non ha telecamere: è quella del segreto, e la indica a {A}."
    ],
    "scappa": [
     "Il guardiano rivela a {A} la stanza del segreto, poi va in ferie: troppe repliche di corridoi."
    ],
    "ferito": [
     "Il guardiano mostra la stanza su uno schermo minuscolo: a forza di strizzare, a {A} resta un occhio chiuso."
    ],
    "male": [
     "«Porto {A} alla stanza segreta», avvisa il guardiano alla radio. La radio è quella delle guardie."
    ]
   }
  },
  "Il Biografo Ufficiale": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il biografo rilegge il capitolo sulle chiavi, trova quella giusta e porta a {A} una vestaglia.",
     "Il biografo apre la cantina per intervistare {A} al calduccio, con biscotti e tè: una pacchia."
    ],
    "scappa": [
     "Il biografo apre a {A}, poi scrive l'ultima pagina e parte per presentare il libro in Canada. ¦ Con la dedica."
    ],
    "ferito": [
     "Il biografo libera {A} ma legge ottocento pagine di prefazione: crampo alle gambe. ¦ Solo la prefazione."
    ],
    "male": [
     "Il biografo apre e detta al registratore «Qui libero {A}», a voce altissima: accorrono le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Il biografo ha il capitolo 14 «Il mio segreto e dove sta»: lo legge a {A} sottovoce.",
     "Nelle note a piè di pagina il biografo trova la stanza preferita del Commendatore: ci va {A}."
    ],
    "scappa": [
     "Il biografo cede a {A} il capitolo sul segreto e si mette a scrivere le memorie di un panettiere."
    ],
    "ferito": [
     "Il biografo fa reggere a {A} il manoscritto finché arriva all'indizio: polsi molli."
    ],
    "male": [
     "Davanti alla stanza del segreto il biografo intervista {A} a voce alta: le guardie vengono a sentire."
    ]
   }
  },
  "Il Vecchio Compagno di Missione": {
   "tag": "",
   "cantina": {
    "ok": [
     "Tre colpi e un fischio: il vecchio compagno di missione apre la cantina e passa a {A} la sua borraccia calda.",
     "Il compagno di missione ricorda il codice di Roma '92, apre e scalda {A} col fornelletto da campo."
    ],
    "scappa": [
     "Il vecchio compagno apre a {A}, saluta come ai vecchi tempi e torna al suo bonsai. ¦ Il bonsai aveva fame."
    ],
    "ferito": [
     "Il compagno di missione fa rotolare {A} fuori dalla cantina alla militare: gomito scorticato."
    ],
    "male": [
     "Il vecchio compagno fa il segnale del gufo per chiamare {A}: le guardie, incuriosite, rispondono."
    ]
   },
   "indizio": {
    "ok": [
     "Il vecchio compagno batte sul bicchiere un codice: {A} lo decifra e sa in quale stanza andare.",
     "Il compagno di missione lancia a {A} l'occhiata dei tempi d'oro: significa «terza porta a destra»."
    ],
    "scappa": [
     "Il vecchio compagno svela a {A} la stanza e parte coi reduci per la gita annuale."
    ],
    "ferito": [
     "Il vecchio compagno comunica l'indizio in morse sulla spalla di {A}: livido a puntini. ¦ Punto, linea, ahi."
    ],
    "male": [
     "Il compagno di missione fa un segnale che capisce solo lui: {A} apre la porta delle guardie."
    ]
   }
  },
  "La Guardia Innamorata": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sospiri alla porta della cantina: la guardia innamorata apre e copre {A} con un plaid a cuoricini.",
     "Chiavi in mano e occhi lucidi, la guardia apre la cantina e prepara a {A} un bagno caldo ai piedi."
    ],
    "scappa": [
     "La guardia innamorata apre la cantina a {A}, riceve un sì dalla bella del buffet e va a sposarsi. ¦ Sospiri finalmente finiti."
    ],
    "ferito": [
     "La guardia innamorata apre la cantina e stringe la mano di {A} pensando a un'altra: dita a salsicciotto."
    ],
    "male": [
     "La guardia innamorata libera {A} e, ispirata, canta una serenata in corridoio: accorre il capo."
    ]
   },
   "indizio": {
    "ok": [
     "La guardia innamorata mostra a {A} la porta dove passa i turni a sospirare: è quella del segreto.",
     "La guardia innamorata apre la stanza della sua ronda, sospirando: dentro {A} vede la cassaforte."
    ],
    "scappa": [
     "«Terzo piano, stanza rossa!», dice a {A} la guardia innamorata, e corre a portare rose alla cuoca."
    ],
    "ferito": [
     "La guardia innamorata porta {A} alla stanza parlando d'amore per due ore: mascella slogata dagli sbadigli."
    ],
    "male": [
     "La guardia innamorata racconta il piano di {A} alla sua amata, che è la capa della sicurezza. ¦ L'amore è cieco, non sordo."
    ]
   }
  },
  "Il Notaio del Testamento": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il notaio trova in un codicillo che {A} ha diritto a uscire: la guardia obbedisce e porta una vestaglia.",
     "Il notaio autentica la chiave di riserva, apre la cantina a {A} e offre il suo tè con marmellata."
    ],
    "scappa": [
     "Il notaio apre la cantina a {A}, poi ha un altro testamento in città e va via di corsa. ¦ I clienti non aspettano."
    ],
    "ferito": [
     "Il notaio fa firmare a {A} cinquanta fogli prima di aprire: mano incriccata. ¦ Firme in triplice copia."
    ],
    "male": [
     "Il notaio fa l'appello davanti alla cantina: «Presente {A}?». Risponde il capo delle guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Il notaio apre il testamento: «Il segreto va custodito nella stanza degli orologi». {A} ci va.",
     "Il notaio legge un inventario con scritto «valigetta, piano alto, seconda porta»: {A} lo memorizza."
    ],
    "scappa": [
     "Il notaio sussurra a {A} la stanza e va a godersi l'eredità di una zia sconosciuta."
    ],
    "ferito": [
     "Il notaio legge a {A} tutto il testamento fino all'indizio: sbadiglio con la mascella bloccata."
    ],
    "male": [
     "Il notaio riunisce gli eredi per leggere dov'è il segreto: {A} non è nell'elenco, e si vede."
    ]
   }
  },
  "L'Esperto di Antifurti": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il codice è 1234: l'esperto di antifurti apre la cantina e regala a {A} un tè caldo di consolazione.",
     "L'allarme della cantina l'ha montato lui: l'esperto lo spegne, apre e mette a {A} il suo maglione."
    ],
    "scappa": [
     "L'esperto apre a {A}, poi squilla il telefono: una banca ha l'allarme rotto e lui corre felice."
    ],
    "ferito": [
     "L'esperto stacca l'allarme della cantina e il sensore si sgancia sul naso di {A}."
    ],
    "male": [
     "L'esperto digita 1235 per sbaglio e parte la sirena: in due secondi le guardie trovano {A}."
    ]
   },
   "indizio": {
    "ok": [
     "L'esperto ricorda una sola stanza con tre sensori: quella è del segreto, dice a {A}.",
     "L'esperto ritrova la sua vecchia fattura: «cassaforte, secondo piano». E {A} ci va."
    ],
    "scappa": [
     "L'esperto rivela a {A} la stanza, poi se ne va ad aprire un negozio di campanelli."
    ],
    "ferito": [
     "L'esperto spiega a {A} l'antifurto della stanza punto per punto: testa a pallone."
    ],
    "male": [
     "L'esperto prova l'allarme davanti a {A} «per vedere se va»: va benissimo, accorrono tutti."
    ]
   }
  },
  "La Sorella Gemella del Cattivo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Cantina chiusa a chiave: la gemella imita la voce di Perfidi, la guardia apre e porta a {A} cioccolata.",
     "«Sono io, apri!», dice la gemella con la voce di Perfidi: la guardia scatta e scalda i piedi a {A}."
    ],
    "scappa": [
     "La gemella fa uscire {A} dalla cantina, poi prende la limousine del fratello e parte in crociera al posto suo."
    ],
    "ferito": [
     "La gemella apre la cantina e, come faceva col fratello, tira a {A} un orecchio: ora pende da un lato."
    ],
    "male": [
     "La gemella apre la cantina e, per abitudine, chiama il fratello a vedere: Perfidi saluta {A} e chiama il taxi."
    ]
   },
   "indizio": {
    "ok": [
     "La gemella sa dove il fratello nascondeva il diario da bambino: il segreto è lì, e {A} ci arriva.",
     "Cento stanze? Con la voce di Perfidi la gemella chiede a una guardia dov'è la valigetta, e {A} ascolta."
    ],
    "scappa": [
     "La gemella dice a {A} la stanza del segreto, poi va a farsi fare una statua più alta di quelle del fratello."
    ],
    "ferito": [
     "La gemella elenca a {A} le stanze con un pizzicotto a ogni porta, fino a quella giusta: braccio viola."
    ],
    "male": [
     "La gemella imita Perfidi per indicare la stanza a {A}, ma arriva quello vero e congeda tutti e due."
    ]
   }
  },
  "Il Fratello Buono del Cattivo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il fratello buono apre la cantina con le chiavi di famiglia e porta a {A} la merenda della nonna.",
     "«Scusa per mio fratello», dice il buono aprendo la cantina, e avvolge {A} in una coperta col monogramma."
    ],
    "scappa": [
     "Il fratello libera {A} dalla cantina, trova finalmente il coraggio e parte a fare il pastore in montagna."
    ],
    "ferito": [
     "Il fratello buono libera {A} e insiste con la torta glassata: tre fette e un singhiozzo glassato."
    ],
    "male": [
     "Il fratello buono apre la cantina e per educazione presenta {A} a Perfidi, che chiama subito un taxi."
    ]
   },
   "indizio": {
    "ok": [
     "Il fratello sa dove Perfidi nascondeva i regali di Natale: {A} trova il segreto nello stesso armadio.",
     "Scusandosi in anticipo, il fratello buono accompagna {A} alla stanza che in famiglia è proibita."
    ],
    "scappa": [
     "Il fratello indica a {A} la stanza, dice «Ora basta segreti» e prende il primo treno per il mare."
    ],
    "ferito": [
     "Prima della stanza del segreto, il fratello offre a {A} una merenda gigante: pancia a mongolfiera."
    ],
    "male": [
     "Il fratello non sa mentire: dice alla guardia che {A} cerca il segreto, e la guardia apre il portone d'uscita."
    ]
   }
  },
  "Il Custode delle Chiavi": {
   "tag": "",
   "cantina": {
    "ok": [
     "Duecento chiavi e una per la cantina: il custode la chiama «Carletta», apre e offre a {A} una coperta.",
     "{A} batte i denti tra le bottiglie: il custode apre al primo colpo e porta la chiave della sauna."
    ],
    "scappa": [
     "Il custode libera {A} dalla cantina, poi si accorge che gli manca una chiave e va a cercarla in eterno."
    ],
    "ferito": [
     "Il custode apre la cantina facendo roteare il mazzo di chiavi: {A} se lo prende sul ginocchio."
    ],
    "male": [
     "Cercando la chiave, il custode fa suonare tutto il mazzo: le guardie accompagnano {A} a casa."
    ]
   },
   "indizio": {
    "ok": [
     "Il custode sa quale chiave non presta mai: apre una sola stanza, e {A} capisce che il segreto è lì.",
     "Una chiave del custode è lucida per quanto è usata: apre la biblioteca e {A} trova il nascondiglio."
    ],
    "scappa": [
     "Il custode indica a {A} la stanza, consegna le duecento chiavi al gatto e va in pensione leggerissimo."
    ],
    "ferito": [
     "Il custode passa a {A} il mazzo per trovare la stanza del segreto: pesa come un cane, polso molle."
    ],
    "male": [
     "Il custode chiama «Lucrezia, tesoro!» una chiave: una guardia corre a vedere chi è e accompagna fuori {A}."
    ]
   }
  },
  "Il Domatore dei Mastini": {
   "tag": "",
   "cantina": {
    "ok": [
     "Un fischio del domatore e i mastini grattano la porta della cantina fino ad aprirla: {A} esce e li coccola.",
     "Il domatore apre la cantina e manda i mastini a sdraiarsi su {A}: tre coperte calde coi baffi."
    ],
    "scappa": [
     "Il domatore apre la cantina a {A}, poi porta i mastini al concorso di bellezza e non torna."
    ],
    "ferito": [
     "I mastini del domatore spalancano la porta della cantina e leccano {A}: capelli ritti di bava."
    ],
    "male": [
     "Il domatore fischia per aprire la cantina e i mastini abbaiano in coro: le guardie mandano via {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il domatore fa annusare ai mastini l'odore di valigetta: scavano sotto una porta e {A} capisce quale.",
     "C'è uno studio vietato perfino ai mastini: il domatore lo confida a {A}, il segreto è lì."
    ],
    "scappa": [
     "Il domatore dà a {A} la stanza e se ne va con i tre cani a fare il circo di paese."
    ],
    "ferito": [
     "Il domatore manda {A} alla stanza del segreto al guinzaglio dei mastini: braccia lunghe fino a terra."
    ],
    "male": [
     "I mastini si siedono davanti alla stanza del segreto e abbaiano: le guardie mandano {A} a casa."
    ]
   }
  },
  "L'Ingegnere dei Laser": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cantina è chiusa da un raggio laser: l'ingegnere lo spegne e {A} torna su al caldo.",
     "L'ingegnere dei laser apre la porta della cantina e, per scaldare {A}, punta il raggio su un tè."
    ],
    "scappa": [
     "L'ingegnere apre la cantina a {A}, poi vede un laser nuovo in una pubblicità e corre a comprarlo."
    ],
    "ferito": [
     "Per aprire la cantina l'ingegnere spiega a {A} ogni filo per due ore: occhi incrociati."
    ],
    "male": [
     "L'ingegnere apre la cantina ma attacca per sbaglio la sirena: le guardie riaccompagnano {A} a casa."
    ]
   },
   "indizio": {
    "ok": [
     "L'ingegnere ha messo più raggi davanti a una sola porta: {A} capisce che il segreto è dietro.",
     "Il quadro dei laser consuma di più in soffitta: l'ingegnere lo legge e {A} sa dov'è il segreto."
    ],
    "scappa": [
     "L'ingegnere dice a {A} la stanza e parte per un convegno sui raggi: tre settimane, solo l'introduzione."
    ],
    "ferito": [
     "L'ingegnere indica la stanza col puntatore laser proprio nell'occhio di {A}: ora fa l'occhiolino a tutti."
    ],
    "male": [
     "«Coi miei laser {A} non passerà mai!», si vanta l’ingegnere con Perfidi, che chiama subito le guardie."
    ]
   }
  },
  "La Scienziata del Laboratorio": {
   "tag": "",
   "cantina": {
    "ok": [
     "La scienziata spruzza nella serratura della cantina una schiuma che la apre: {A} esce e prende un tè.",
     "La scienziata gonfia un palloncino nel buco della serratura, che salta: {A} schizza fuori."
    ],
    "scappa": [
     "La scienziata libera {A}, poi un'invenzione a metà prende il volo e lei la insegue felice oltre i tetti."
    ],
    "ferito": [
     "La scienziata apre la cantina con un gas viola: {A} esce parlando con la voce da papera."
    ],
    "male": [
     "La scienziata apre la cantina con un botto: accorre tutta la villa e per {A} la missione va in fumo."
    ]
   },
   "indizio": {
    "ok": [
     "La scienziata ha un sensore per il metallo rosso: suona solo davanti a una stanza, e {A} la vede.",
     "Un vapore della scienziata mostra le impronte di Perfidi: portano a una porta, e {A} le segue."
    ],
    "scappa": [
     "La scienziata dice a {A} la stanza e va a brevettare la sua invenzione dall'altra parte del mondo."
    ],
    "ferito": [
     "La scienziata dà a {A} occhiali che vedono il segreto: la stanza c'è, ma gli occhi restano incrociati."
    ],
    "male": [
     "La scienziata segna la porta giusta con un fumo arancione: Perfidi segue la nuvola fino a {A}. A casa."
    ]
   }
  },
  "L'Infiltrata nella Banda": {
   "tag": "",
   "cantina": {
    "ok": [
     "L'infiltrata, impiegata del mese, chiede il turno in cantina: apre e offre a {A} il pranzo aziendale.",
     "Con il badge da dipendente l'infiltrata apre la cantina e presta a {A} le pantofole dello spogliatoio."
    ],
    "scappa": [
     "L'infiltrata libera {A}, poi le danno un ufficio con la pianta grande: passa dalla parte dei cattivi."
    ],
    "ferito": [
     "L'infiltrata apre la cantina e, da vera impiegata, timbra forte il naso di {A}: gonfio come un pomodoro."
    ],
    "male": [
     "L'infiltrata timbra per abitudine l'uscita di {A} dalla cantina: suona la sirena e arrivano le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Nello studio di Perfidi non può entrare nemmeno chi ci lavora: l'infiltrata avvisa {A} che il segreto è lì.",
     "L'infiltrata sa che le pulizie saltano sempre una stanza, per ordine del capo: {A} va lì a cercare."
    ],
    "scappa": [
     "L'infiltrata passa la stanza a {A} e va a ritirare il premio «impiegata dell'anno»: non torna."
    ],
    "ferito": [
     "L'infiltrata sussurra la stanza così piano che {A} si sporge, perde l'equilibrio e picchia la testa."
    ],
    "male": [
     "L'infiltrata scrive la stanza nella chat di tutta la banda: Perfidi legge e va a salutare {A} sulla porta."
    ]
   }
  },
  "L'Investigatore Privato": {
   "tag": "",
   "cantina": {
    "ok": [
     "L'investigatore segue le briciole fino alla cantina, apre la porta e presta a {A} il suo impermeabile.",
     "Con la lente, l'investigatore scova la chiave di riserva: apre la cantina e dà a {A} un caffè del thermos."
    ],
    "scappa": [
     "L'investigatore libera {A}, poi vede un caso di calzini scomparsi e ci si tuffa per sempre."
    ],
    "ferito": [
     "L'investigatore apre la cantina e punta la torcia in faccia a {A} per un'ora: ora strizza gli occhi."
    ],
    "male": [
     "L'investigatore annuncia in salone «Caso risolto: {A} era in cantina!»: Perfidi ringrazia e saluta."
    ]
   },
   "indizio": {
    "ok": [
     "L'investigatore nota che una sola maniglia non ha un filo di polvere: {A} segna la stanza.",
     "Sul taccuino l'investigatore annota le uscite di Perfidi: sempre lo stesso studio. E {A} lo legge."
    ],
    "scappa": [
     "L'investigatore dà a {A} la stanza, chiude il taccuino e va a pescare: caso risolto."
    ],
    "ferito": [
     "L'investigatore fa camminare {A} a quattro zampe seguendo le briciole fino alla stanza: ginocchia indolenzite."
    ],
    "male": [
     "L'investigatore interroga Perfidi sulla stanza segreta davanti a {A}: il padrone chiama due guardie."
    ]
   }
  },
  "Il Grande Ladro in Pensione": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il ladro in pensione apre la cantina con una forcina, commosso come ai bei tempi: {A} esce fischiettando.",
     "Per nostalgia il ladro scassina la porta della cantina e regala a {A} la sua copertina portafortuna."
    ],
    "scappa": [
     "Il ladro apre a {A}, riprova il brivido e torna in attività: parte per scassinare un distributore."
    ],
    "ferito": [
     "Il ladro apre la cantina e, per abitudine, sfila le scarpe a {A}: piedi gelati per tutta la notte."
    ],
    "male": [
     "Il ladro apre la cantina, poi restituisce l'orologio alla guardia indicando {A} come complice: fuori."
    ]
   },
   "indizio": {
    "ok": [
     "Il vecchio ladro fiuta le casseforti: indica a {A} il quadro storto in galleria, il segreto è dietro.",
     "Il ladro guarda dove le guardie buttano l'occhio: sempre la porta verde. E dice a {A}: «È lì»."
    ],
    "scappa": [
     "Il ladro svela a {A} dove sta il segreto, poi restituisce tutti gli orologi e va a fare il nonno."
    ],
    "ferito": [
     "Il ladro insegna a {A} a camminare in punta di piedi fino alla stanza: un crampo al polpaccio."
    ],
    "male": [
     "Il ladro sfoggia con Perfidi il vecchio mestiere e gli mostra con chi è venuto, {A}: due taxi e a casa."
    ]
   }
  },
  "La Centralinista della Villa": {
   "tag": "",
   "cantina": {
    "ok": [
     "La centralinista chiama la guardia e finge di essere la moglie di Perfidi: «Apra la cantina!». {A} esce.",
     "La centralinista passa la linea della cantina a una spa: arriva la massaggiatrice e libera {A}."
    ],
    "scappa": [
     "La centralinista apre a {A}, poi riceve la telefonata di un ascoltatore affascinante e vola da lui."
    ],
    "ferito": [
     "La centralinista spiega a {A} al telefono per tre ore come uscire dalla cantina: orecchio rosso fuoco."
    ],
    "male": [
     "La centralinista sbaglia spinotto e il piano di {A} esce dagli altoparlanti: le guardie aprono il cancello."
    ]
   },
   "indizio": {
    "ok": [
     "La centralinista origlia il Commendatore: «Il segreto sta in serra». E lo gira subito a {A}.",
     "Per ogni telefonata Perfidi va nello stesso studio: la centralinista lo dice a {A}, il segreto è lì."
    ],
    "scappa": [
     "La centralinista dice a {A} la stanza, stacca tutti i fili e va al mare, dove il telefono non prende."
    ],
    "ferito": [
     "La centralinista urla la stanza nella cornetta di {A}: ora l'orecchio sembra un cavolfiore."
    ],
    "male": [
     "La centralinista dà l'indizio col vivavoce acceso: Perfidi ringrazia e chiama un taxi per {A}."
    ]
   }
  },
  "Il Vecchio Rivale del Cattivo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Per far dispetto a Perfidi il vecchio rivale apre la cantina e serve a {A} il suo miglior cioccolato.",
     "Il rivale forza la porta della cantina col suo bastone elegante e regala a {A} il plaid di Perfidi."
    ],
    "scappa": [
     "Il rivale libera {A}, sente che Perfidi ha perso un anello e corre a cercarlo per ridergli in faccia."
    ],
    "ferito": [
     "Il rivale apre la cantina e, trionfante, stritola {A} in un abbraccio: schiena che scricchiola."
    ],
    "male": [
     "Il rivale apre la cantina e grida «Perfidi, ti ho battuto!»: Perfidi arriva e fa sloggiare {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il rivale spia Perfidi da trent'anni: sa che il segreto è dietro la sua statua preferita, e {A} ci va.",
     "Il rivale conosce ogni vizio di Perfidi: dove accarezza il gatto c'è la cassaforte. {A} la vede."
    ],
    "scappa": [
     "Il rivale dice a {A} la stanza, disegna i baffi alla statua di Perfidi e scappa ridendo per sempre."
    ],
    "ferito": [
     "Il rivale fa correre {A} alla stanza del segreto per battere Perfidi sul tempo: fiatone da mantice."
    ],
    "male": [
     "Il rivale si vanta con Perfidi: «C'è {A} nel tuo studio!». Le guardie corrono e la missione finisce lì."
    ]
   }
  },
  "Il Barista del Salone": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il barista scende in cantina a prendere il ghiaccio, trova {A} e prepara una cioccolata calda densa. ¦ Il cucchiaino sta in piedi.",
     "Il barista cala in cantina il secchiello del ghiaccio con dentro la chiave: {A} esce, camomilla pronta."
    ],
    "scappa": [
     "Il barista apre la cantina a {A} e parte per i Caraibi: ha un chiosco sulla spiaggia."
    ],
    "ferito": [
     "Il barista fa uscire {A} col montacarichi dei bicchieri sporchi: capelli appiccicosi di aranciata."
    ],
    "male": [
     "«Una cioccolata per {A}, in cantina!», ordina il barista al microfono: le guardie arrivano per prime."
    ]
   },
   "indizio": {
    "ok": [
     "Ogni sera il barista porta l'acqua al Commendatore in una stanza sola: la dice a {A}.",
     "Sul sottobicchiere di {A} c'è scritto piccolo: «Terza porta, a sinistra». ¦ Il barista strizza l'occhio."
    ],
    "scappa": [
     "Il barista sussurra a {A} la stanza del segreto, lava l'ultimo bicchiere e va a fare la stagione al mare."
    ],
    "ferito": [
     "Il barista shakera a {A} l'indizio in un frullato gelato: cervello congelato per dieci minuti. ¦ Il cocktail della conoscenza."
    ],
    "male": [
     "Il barista grida la stanza a {A} sopra la musica, che si ferma in quel preciso istante."
    ]
   }
  },
  "La Donna delle Pulizie": {
   "tag": "",
   "cantina": {
    "ok": [
     "La donna delle pulizie ha la chiave di tutto: apre la cantina e asciuga {A} con un telo caldo di lavanderia.",
     "«Devo lavare la cantina», dice alla guardia la donna delle pulizie, che poi offre a {A} un caffellatte."
    ],
    "scappa": [
     "La donna delle pulizie apre a {A}, appende lo straccio e va a ballare la mazurka al paese. ¦ Al ritmo dello straccio."
    ],
    "ferito": [
     "La donna delle pulizie fa uscire {A} sul pavimento appena lavato: scivolone e gomito ammaccato."
    ],
    "male": [
     "La donna delle pulizie nasconde {A} nel carrello, ma la guardia fruga in cerca di un panno: sorpresa!"
    ]
   },
   "indizio": {
    "ok": [
     "La donna delle pulizie sa che sotto un letto c'è sempre una scatola rossa: ci porta {A}.",
     "In una stanza sola la polvere è tutta spostata verso un quadro: la donna delle pulizie avverte {A}."
    ],
    "scappa": [
     "La donna delle pulizie passa a {A} la mappa nella tasca del grembiule, poi va in vacanza al lago."
    ],
    "ferito": [
     "La donna delle pulizie scuote il piumino sul naso di {A} mentre indica la porta: starnuti a raffica. ¦ Il piumino non perdona."
    ],
    "male": [
     "La donna delle pulizie mette «pavimento bagnato» davanti a {A}: la guardia passa proprio a leggerlo."
    ]
   }
  },
  "Il Capo Giardiniere": {
   "tag": "",
   "cantina": {
    "ok": [
     "Una botola nel prato scende in cantina: il capo giardiniere apre, tira su {A} e dà la sua mantella.",
     "Il giardiniere passa la chiave della cantina in un vaso: {A} esce e beve tisana di menta fresca."
    ],
    "scappa": [
     "Il giardiniere apre la cantina a {A} e parte per un concorso di zucche giganti. ¦ Ha grandi speranze."
    ],
    "ferito": [
     "Il giardiniere tira su {A} dalla botola tra le rose: spine in ogni dove. ¦ La rosa è gelosa."
    ],
    "male": [
     "Il giardiniere apre la botola sotto i piedi del Commendatore, e subito dopo spunta {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il giardiniere vede una sola luce accesa e con le cesoie ritaglia nella siepe una freccia per {A}.",
     "Andando dal segreto Perfidi calpesta sempre la stessa aiuola: il giardiniere la mostra a {A}."
    ],
    "scappa": [
     "Il giardiniere indica a {A} la finestra col rastrello e va a fare l'orto nella sua casetta."
    ],
    "ferito": [
     "Il giardiniere fa strisciare {A} tra le rose per spiare la stanza: graffi sulle guance."
    ],
    "male": [
     "Il giardiniere annaffia sotto la finestra giusta e bagna {A}, che strilla: la sentono tutti."
    ]
   }
  },
  "Il Pianista della Festa": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il pianista suona «la chiave è sotto il tappeto»: {A} la trova, esce dalla cantina e si siede al caldo.",
     "La cantina è chiusa: il pianista la apre con la chiave nascosta nel piano e suona a {A} una ninna nanna."
    ],
    "scappa": [
     "Il pianista lancia a {A} la chiave dalla grata, poi parte in tournée col cappello in testa."
    ],
    "ferito": [
     "Il pianista suona il codice della cantina fortissimo, sopra la testa di {A}: orecchie che fischiano."
    ],
    "male": [
     "Il pianista canta «{A} è in cantina», un ritornello così orecchiabile che lo intona pure il capo."
    ]
   },
   "indizio": {
    "ok": [
     "Cento stanze: il pianista suona tre note, {A} conta tre porte e trova quella del segreto.",
     "Il pianista infila tra le canzoni la filastrocca delle stanze: {A} la capisce e va dritto alla biblioteca."
    ],
    "scappa": [
     "Il pianista svela a {A} la stanza con un accordo, chiude il coperchio e va a suonare sulle navi. ¦ Mal di mare compreso."
    ],
    "ferito": [
     "Il pianista chiede a {A} di girare gli spartiti per l'indizio: un taglietto di carta sul dito."
    ],
    "male": [
     "Il pianista indica a {A} la stanza con un accordo da concerto: tre guardie accorrono a chiedere il bis."
    ]
   }
  },
  "Il Tecnico delle Luci": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il tecnico spegne la villa, apre la cantina al buio e scalda {A} coi fari del palco.",
     "Con un faretto puntato il tecnico trova la chiave: {A} esce e si abbronza al calduccio sotto il riflettore."
    ],
    "scappa": [
     "Il tecnico apre a {A}, poi lo chiamano per un concerto in piazza e parte col furgoncino. ¦ Suona una banda rumorosa."
    ],
    "ferito": [
     "Il tecnico fa luce a {A} con un faro a mezzo metro: per un'ora vede puntini verdi. ¦ Effetto discoteca."
    ],
    "male": [
     "Il tecnico accende tutte le luci proprio mentre {A} esce dalla cantina: le guardie ringraziano."
    ]
   },
   "indizio": {
    "ok": [
     "Il tecnico spegne tutto: resta accesa solo la stanza con l'allarme autonomo. {A} la nota.",
     "Il tecnico segue il contatore: una stanza consuma per due. Lì c'è la cassaforte, dice a {A}."
    ],
    "scappa": [
     "Il tecnico indica a {A} la stanza illuminando il soffitto e va a montare le luci a Sanremo."
    ],
    "ferito": [
     "Il tecnico fa buio per aiutare, e {A} trova la stanza a tentoni: un bernoccolo sulla fronte."
    ],
    "male": [
     "Il tecnico punta il faro su {A} davanti alla porta segreta, come per una star: arrivano tutti."
    ]
   }
  },
  "La Guardarobiera": {
   "tag": "",
   "cantina": {
    "ok": [
     "La guardarobiera trova la chiave in una tasca, apre la cantina e avvolge {A} in una pelliccia da contessa.",
     "La guardarobiera passa a {A} la chiave dentro un guanto infilato sotto la porta, poi cappotto e sciarpa."
    ],
    "scappa": [
     "La guardarobiera apre a {A}, chiude l'armadio e va a una sfilata a Firenze."
    ],
    "ferito": [
     "La guardarobiera avvolge {A} fuori dalla cantina in tre pellicce: una sudata da sauna."
    ],
    "male": [
     "La guardarobiera consegna a {A} il cappotto sbagliato: quello del capo delle guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Dalle tasche di Perfidi spunta un foglio con «stanza azzurra»: la guardarobiera lo passa a {A}.",
     "La guardarobiera vede che il Commendatore si toglie il cappotto sempre nello stesso studio: dice a {A}."
    ],
    "scappa": [
     "La guardarobiera dà a {A} il biglietto trovato in tasca e va a cucire cappotti al Polo."
    ],
    "ferito": [
     "La guardarobiera fa frugare {A} nei cappotti finché non trova l'indizio: dito in una spilla."
    ],
    "male": [
     "La guardarobiera appunta a {A} il cartellino «segreto» come promemoria: lo leggono le guardie."
    ]
   }
  },
  "Il Cameriere Chiacchierone": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il cameriere chiacchiera con chi ha la chiave della cantina, se la fa dare e porta a {A} una minestrina.",
     "Il cameriere scende in cantina a confidarsi con {A}, lascia la porta aperta e anche la sua sciarpa."
    ],
    "scappa": [
     "Il cameriere apre la cantina a {A} e corre a raccontarlo a sua zia, in Argentina. Parte stanotte. ¦ La zia deve saperlo."
    ],
    "ferito": [
     "Il cameriere apre a {A} e gli parla nell'orecchio per mezz'ora: un ronzio che non se ne va."
    ],
    "male": [
     "Il cameriere apre la cantina, poi racconta tutto a tutti: le guardie sanno di {A} in un minuto."
    ]
   },
   "indizio": {
    "ok": [
     "Il cameriere sa chi porta il caffè a chi: «La valigetta sta nella stanza del caffè doppio», dice a {A}.",
     "Il cameriere parla da ore di una porta vietata: «Non mi fanno entrare!». {A} prende nota."
    ],
    "scappa": [
     "Il cameriere confessa a {A} la stanza del segreto e si fa assumere dalla radio locale."
    ],
    "ferito": [
     "Il cameriere spiega a {A} la stanza partendo dall'infanzia: crampo al collo a forza di annuire. ¦ Si è arrivati al liceo."
    ],
    "male": [
     "«Ho il numero della stanza segreta per {A}!», annuncia il cameriere in piena sala, guardie comprese."
    ]
   }
  },
  "La Bambinaia": {
   "tag": "",
   "cantina": {
    "ok": [
     "La bambinaia apre la cantina come se fosse ora della merenda: {A} esce e riceve pane e marmellata.",
     "La bambinaia addormenta la guardia con la ninna nanna, le sfila la chiave e avvolge {A} in un pile."
    ],
    "scappa": [
     "La bambinaia apre a {A}, poi riceve una chiamata: i gemelli del vicino hanno le coliche. ¦ Priorità ai pannolini."
    ],
    "ferito": [
     "La bambinaia apre la cantina e soffia il naso a {A} con troppa energia: rosso come una ciliegia."
    ],
    "male": [
     "La bambinaia prende {A} per mano e attraversa il salone dicendo «Si va a nanna!», sotto gli occhi di tutti. ¦ La festa applaude."
    ]
   },
   "indizio": {
    "ok": [
     "Il bimbo della villa ha detto alla bambinaia dove il papà nasconde la valigetta: lei lo riferisce a {A}.",
     "La bambinaia segue i disegni dei bambini sul muro: finiscono davanti a una porta, e {A} capisce."
    ],
    "scappa": [
     "La bambinaia svela a {A} la stanza e va a fare la tata a una famiglia in Giappone."
    ],
    "ferito": [
     "La bambinaia porta {A} alla porta segreta a cavalluccio su un gradino di troppo: ginocchia scorticate."
    ],
    "male": [
     "La bambinaia chiede al bambino di accompagnare {A}: il bambino va prima a dirlo al papà."
    ]
   }
  },
  "Il Postino della Villa": {
   "tag": "",
   "cantina": {
    "ok": [
     "Raccomandata per {A}: il postino bussa in cantina, apre e ci allega pure una cioccolata calda.",
     "Il postino ha una chiave per le consegne: apre la cantina e copre {A} con la sua mantella gialla."
    ],
    "scappa": [
     "Il postino apre la cantina a {A}, poi riparte: la borsa è piena di lettere arretrate. ¦ Posta del 2011."
    ],
    "ferito": [
     "Il postino consegna a {A} la chiave lanciandola: dritta sul mignolo. ¦ Consegna puntuale."
    ],
    "male": [
     "Il postino suona due volte e grida «Raccomandata per {A}, in cantina!»: firmano le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Il postino sa che Perfidi riceve bollette del caveau nello studio nord: ci porta {A}.",
     "Il postino ha letto una cartolina di Perfidi: «Tengo tutto in biblioteca». La riferisce a {A}."
    ],
    "scappa": [
     "Il postino lascia a {A} la busta con la stanza e va in pensione a scrivere lettere d'amore."
    ],
    "ferito": [
     "Il postino carica {A} sulla bici fino alla porta segreta: glutei a sella."
    ],
    "male": [
     "Il postino consegna alla sicurezza per sbaglio l'indizio di {A}: loro ringraziano e controllano."
    ]
   }
  },
  "La Sarta": {
   "tag": "",
   "cantina": {
    "ok": [
     "La sarta scuce la fodera, tira fuori la chiave e apre la cantina: poi cuce a {A} un cappotto caldo.",
     "La sarta infila la chiave della cantina sotto la porta, attaccata a un filo: {A} esce e si fa una tisana."
    ],
    "scappa": [
     "La sarta apre la cantina a {A}, mette via le forbici e corre a cucire per una duchessa."
    ],
    "ferito": [
     "La sarta apre la cantina e nel buio punge con l'ago il dito di {A}: fasciatura grossa come un guanto."
    ],
    "male": [
     "La sarta apre la cantina, ma il rocchetto resta attaccato a {A}: le guardie seguono il filo."
    ]
   },
   "indizio": {
    "ok": [
     "La sarta ha rattoppato la vestaglia di Perfidi: dice a {A} in quale stanza tiene le chiavi.",
     "La sarta segue il filo rosso che si sfila dalla giacca del Commendatore: {A} arriva alla porta."
    ],
    "scappa": [
     "La sarta dà a {A} l'indizio ricamato su un fazzoletto e parte: la vuole una casa di moda a Milano."
    ],
    "ferito": [
     "La sarta prende le misure a {A} mentre spiega la stanza: spillo dimenticato nel colletto."
    ],
    "male": [
     "La sarta cuce a {A} la mappa sulla schiena: in salone tutti la leggono, guardie per prime. ¦ Punto croce impeccabile."
    ]
   }
  },
  "Il Parcheggiatore": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il parcheggiatore ha le chiavi di tutto: apre la cantina e scalda {A} in un'auto col riscaldamento.",
     "Il parcheggiatore prova le chiavi delle auto finché ne trova una per la cantina, poi offre a {A} il suo caffè."
    ],
    "scappa": [
     "Il parcheggiatore apre a {A}, poi scopre un posto libero in centro città e ci va al volo. ¦ Occasione unica."
    ],
    "ferito": [
     "Il parcheggiatore accende i fari in faccia a {A} mentre esce: occhi a fessura."
    ],
    "male": [
     "Il parcheggiatore chiama {A} fuori dalla cantina suonando il clacson: arrivano le guardie. ¦ Un'abitudine di famiglia."
    ]
   },
   "indizio": {
    "ok": [
     "Il parcheggiatore vede Perfidi scaricare una valigetta rossa dall'auto e indica a {A} la porta.",
     "Il parcheggiatore sa che il Commendatore dice sempre «la mia suite»: ci porta {A} e c'è la cassaforte."
    ],
    "scappa": [
     "Il parcheggiatore dice a {A} la stanza, lascia le chiavi a un collega e va in Sardegna."
    ],
    "ferito": [
     "Il parcheggiatore porta {A} in giro col carrellino da golf fino alla stanza: nausea da tornanti."
    ],
    "male": [
     "Per avvisare {A}, il parcheggiatore urla la stanza suonando il clacson: escono tutti a vedere."
    ]
   }
  },
  "L'Elettricista di Turno": {
   "tag": "",
   "cantina": {
    "ok": [
     "L'elettricista stacca il contatore giusto: la cantina scatta e {A} si scalda col suo phon.",
     "L'elettricista apre la cantina e accende per {A} una stufa a prese multiple: caldissimo."
    ],
    "scappa": [
     "L'elettricista apre a {A}, poi corre: l'albero di Natale in piazza è spento. Parte fischiettando."
    ],
    "ferito": [
     "L'elettricista riaccende le luci mentre {A} esce: abbaglio, e tre scalini saltati."
    ],
    "male": [
     "L'elettricista apre la cantina ma fa saltare tutte le luci: le guardie accorrono e trovano {A}."
    ]
   },
   "indizio": {
    "ok": [
     "L'elettricista segue il filo grosso nel muro: finisce in una sola stanza, e la mostra a {A}.",
     "Stacca un fusibile e solo una porta si apre da sola: l'elettricista la indica a {A}."
    ],
    "scappa": [
     "L'elettricista dice a {A} la stanza e va a cambiare lampadine al luna park."
    ],
    "ferito": [
     "L'elettricista fa reggere a {A} la scala fino alla stanza: braccia di gelatina."
    ],
    "male": [
     "L'elettricista spegne la luce sbagliata: resta solo un faretto, puntato su {A} e sulle guardie."
    ]
   }
  },
  "La Cugina del Cuoco": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cugina ha «sentito dire» che la chiave è nel forno: la trova, apre a {A} e sforna una torta.",
     "La cugina chiede al cuoco, che chiede al fabbro: la chiave arriva e {A} esce a mangiare una minestra."
    ],
    "scappa": [
     "La cugina apre la cantina a {A}, sente dire che in paese c'è un concorso di cucina e ci corre."
    ],
    "ferito": [
     "La cugina fa uscire {A} dalla cucina, sotto le padelle appese: spunta un bel bernoccolo."
    ],
    "male": [
     "La cugina ripete a mezza villa di aver sentito che {A} è in cantina. Per una volta è tutto vero."
    ]
   },
   "indizio": {
    "ok": [
     "La cugina ha sentito dire che Perfidi dorme abbracciato al segreto: porta {A} fino alla sua camera.",
     "La cugina sa da una zia del cugino che il segreto è dietro la porta verde: {A} la trova subito."
    ],
    "scappa": [
     "La cugina sussurra a {A} la stanza, poi va a sentire cosa si dice in un'altra villa."
    ],
    "ferito": [
     "La cugina spiega la strada a {A} e intanto fa assaggiare il suo peperoncino: lingua in fiamme."
    ],
    "male": [
     "La cugina indica a {A} la stanza sbagliata, sentita male: è quella delle guardie in pausa."
    ]
   }
  },
  "Il Musicista della Banda": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il musicista porta via {A} dalla cantina nella custodia del contrabbasso: imbottita, calda, una dormita da re.",
     "Il musicista suona la tromba al portone, sfila la chiave alla guardia e apre a {A}, con ciambella calda."
    ],
    "scappa": [
     "Il musicista apre la cantina a {A} e parte con la banda per la sagra di Frascati. ¦ Porchetta in programma."
    ],
    "ferito": [
     "Il musicista chiude {A} nella custodia della tuba: esce con la forma di un fagotto."
    ],
    "male": [
     "Il musicista, aprendo la cantina di {A}, stecca un acuto: le guardie corrono a capire chi soffre."
    ]
   },
   "indizio": {
    "ok": [
     "Il musicista suona una marcetta, la guardia marcia via dalla porta e {A} trova la cassaforte.",
     "Sullo spartito del musicista c'è scritto «settima porta»: {A} la trova al primo colpo."
    ],
    "scappa": [
     "Il musicista indica a {A} la porta con la bacchetta, poi segue la banda fino al bus."
    ],
    "ferito": [
     "Il musicista batte i piatti vicino a {A} per segnalare la stanza: orecchie a tamburo."
    ],
    "male": [
     "Il musicista suona «Tanti auguri» davanti alla stanza del segreto, per aiutare {A}: arrivano tutti."
    ]
   }
  },
  "Il Bagnino della Piscina": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sotto l'acqua c'è una botola sulla cantina: il bagnino svuota la piscina e tira su {A} in accappatoio.",
     "Il bagnino apre la botola della cantina e tira fuori {A}, poi offre un asciugamano caldo e una bibita."
    ],
    "scappa": [
     "Il bagnino apre la botola a {A}, poi parte per la stagione a Rimini. ¦ Lì il sole non aspetta."
    ],
    "ferito": [
     "Il bagnino tira fuori {A} dalla botola in piscina: acqua nelle orecchie."
    ],
    "male": [
     "Il bagnino fischia a {A} «vietato tuffarsi in cantina!», e le guardie arrivano con i salvagente."
    ]
   },
   "indizio": {
    "ok": [
     "Dal trespolo il bagnino vede tutte le finestre: una sola è sempre chiusa, la mostra a {A}.",
     "Perfidi fa il bagno e dimentica nell'accappatoio la chiave di una stanza: il bagnino la dà a {A}."
    ],
    "scappa": [
     "Il bagnino indica a {A} la finestra del segreto, poi va ad aprire un chiosco di granite."
    ],
    "ferito": [
     "Il bagnino butta {A} in piscina per arrivare alla stanza dal retro: scarpe che fanno cik ciak. ¦ Missione anfibia."
    ],
    "male": [
     "Il bagnino urla l'indizio a {A} col megafono da bordo vasca: sente tutta la festa."
    ]
   }
  },
  "L'Addetta al Guinzaglio dei Cani": {
   "tag": "",
   "cantina": {
    "ok": [
     "Tre mastini al guinzaglio buttano giù la porta della cantina: l'addetta scalda {A} tra le loro pance.",
     "L'addetta manda un mastino a prendere la chiave della cantina: {A} esce e si scalda sul suo pancione."
    ],
    "scappa": [
     "L'addetta apre la cantina a {A} e parte: i mastini hanno un concorso di bellezza in Francia. ¦ Favoriti i tre mastini."
    ],
    "ferito": [
     "L'addetta libera {A} dalla cantina e i mastini fanno festa: ora ha la faccia tutta leccata e il singhiozzo. ¦ Tre lingue in una volta."
    ],
    "male": [
     "L'addetta dice «cuccia» ai mastini, che obbediscono sopra {A}: le guardie arrivano a sentire i lamenti."
    ]
   },
   "indizio": {
    "ok": [
     "L'addetta fa annusare ai mastini una cravatta di Perfidi: la porta che raschiano è quella che {A} cerca.",
     "I mastini fanno sempre la guardia davanti a una porta: l'addetta la indica a {A}."
    ],
    "scappa": [
     "L'addetta mostra a {A} la porta del segreto e se ne va: i mastini vogliono vedere il mare."
    ],
    "ferito": [
     "L'addetta lascia a {A} il guinzaglio per seguire l'indizio: braccio allungato di un palmo."
    ],
    "male": [
     "Per trovare la stanza l'addetta scioglie i mastini: abbaiano tanto che le guardie scoprono {A}."
    ]
   }
  },
  "La Vicina di Villa": {
   "tag": "",
   "cantina": {
    "ok": [
     "La vicina ha visto tutto col binocolo: passa dalla siepe, apre la cantina e porta a {A} la torta di mele.",
     "La vicina lancia dalla finestrella un gancio con la chiave: {A} esce e si scalda sul suo plaid."
    ],
    "scappa": [
     "La vicina apre a {A}, poi vede col binocolo un matrimonio dall'altra parte del paese e ci corre. ¦ Non si perde un confetto."
    ],
    "ferito": [
     "La vicina fa passare {A} dalla siepe per uscire: graffi e rametti nei capelli. ¦ Un nido perfetto."
    ],
    "male": [
     "La vicina apre a {A} e telefona al quartiere per vantarsi, urlando: le guardie sentono."
    ]
   },
   "indizio": {
    "ok": [
     "Col binocolo la vicina vede da anni la stessa luce a mezzanotte: la indica a {A}.",
     "Sul quaderno della vicina, a ogni visita di Perfidi: «terza finestra». {A} la conta e la trova."
    ],
    "scappa": [
     "La vicina consegna il quaderno a {A} e va a spiare un'altra villa, più interessante."
    ],
    "ferito": [
     "La vicina presta il binocolo per guardare la stanza, e a {A} restano due cerchi neri attorno agli occhi."
    ],
    "male": [
     "La vicina, per farsi sentire da {A}, strilla la stanza dal balcone: la sente anche Perfidi."
    ]
   }
  },
  "Il Facchino": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il facchino fa uscire {A} dalla cantina in un baule imbottito, con cuscino: viaggio in prima classe.",
     "Il facchino solleva la porta della cantina coi muscoli e porta {A} su una poltrona, con brodo."
    ],
    "scappa": [
     "Il facchino libera {A}, posa le valigie e va a fare il campione di sollevamento pesi."
    ],
    "ferito": [
     "Il facchino porta {A} fuori dalla cantina nel baule, ma scende le scale di corsa: capogiro."
    ],
    "male": [
     "Il facchino porta {A} nel baule al piano di sopra, lo apre davanti a tutti: «Ecco il bagaglio!»."
    ]
   },
   "indizio": {
    "ok": [
     "Il facchino ha portato una valigetta rossa in una stanza e ricorda quale: ci accompagna {A}.",
     "Il facchino sa che una porta ha tre scatoloni davanti: li sposta e {A} vede la cassaforte."
    ],
    "scappa": [
     "Il facchino svela a {A} la stanza, si stiracchia e parte per un massaggio lunghissimo."
    ],
    "ferito": [
     "Il facchino carica {A} in spalla fino alla stanza: testa contro il lampadario. ¦ Il facchino non guarda su."
    ],
    "male": [
     "Il facchino fa rotolare il baule con {A} fino alla porta: il baule si apre in mezzo alle guardie."
    ]
   }
  },
  "L'Imbianchino": {
   "tag": "",
   "cantina": {
    "ok": [
     "L'imbianchino sa quale muro è di cartone: lo sfonda col rullo e dà a {A} la sua tuta calda.",
     "La cantina è chiusa: l'imbianchino smonta la porta per ridipingerla e {A} esce e beve il suo caffè."
    ],
    "scappa": [
     "L'imbianchino fa uscire {A} dalla cantina, prende il secchio e va a ridipingere tutto il Lussemburgo. ¦ Con un solo rullo."
    ],
    "ferito": [
     "L'imbianchino libera {A} dalla cantina ma la porta è fresca: spalla verde pisello. ¦ La moda di stagione."
    ],
    "male": [
     "La porta era fresca di bianco: {A} lascia impronte fino in salone e le guardie le seguono."
    ]
   },
   "indizio": {
    "ok": [
     "L'imbianchino ha rifatto un solo muro in tutta la villa: lì dietro c'è la cassaforte, dice a {A}.",
     "«Questa parete l'ho rifatta ieri» dice l'imbianchino: {A} tocca, sente il vuoto e capisce."
    ],
    "scappa": [
     "L'imbianchino indica a {A} il muro nuovo, poi appende il pennello: va a fare l'artista."
    ],
    "ferito": [
     "L'imbianchino fa salire {A} sulla scala fresca per vedere il muro nuovo: ginocchia incollate."
    ],
    "male": [
     "Per aiutare {A}, l'imbianchino scrive «QUI IL SEGRETO» a caratteri enormi: arrivano tutti."
    ]
   }
  },
  "La Portinaia": {
   "tag": "",
   "cantina": {
    "ok": [
     "La portinaia apre la cantina col suo mazzo, offre a {A} il suo sofà e le pantofole di riserva.",
     "In cantina c'è un pacco per la portinaia: scende, trova {A}, apre e offre una minestra calda."
    ],
    "scappa": [
     "La portinaia apre a {A}, saluta e chiude la guardiola: va a trovare il figlio a Torino. ¦ Porta le lasagne."
    ],
    "ferito": [
     "La portinaia libera {A} e racconta tutti i pettegolezzi: testa gonfia. ¦ Sa anche dei vicini."
    ],
    "male": [
     "La portinaia libera {A}, poi chiacchiera col postino: la notizia arriva alle guardie prima del pacco."
    ]
   },
   "indizio": {
    "ok": [
     "La portinaia firma per tutti i pacchi: uno per «stanza rossa, urgente» porta {A} alla porta giusta.",
     "La portinaia sente dal citofono chi sale e dove: indica a {A} la stanza in cui nessuno entra."
    ],
    "scappa": [
     "La portinaia svela a {A} il piano del segreto e va a fare la gara di torte della parrocchia."
    ],
    "ferito": [
     "La portinaia fa trasportare a {A} un pacco fino alla stanza: schiena piegata a uncino."
    ],
    "male": [
     "La portinaia annota «{A}, cerca segreto» sul registro dei visitatori, che le guardie controllano."
    ]
   }
  },
  "Il Barbiere del Cattivo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il barbiere apre la cantina col manico del pennello e fa a {A} impacco caldo e massaggio.",
     "Il barbiere sa dov'è la chiave, apre e rimette a nuovo {A} con pettine e acqua profumata."
    ],
    "scappa": [
     "Il barbiere apre la cantina a {A}, chiude le forbici e inaugura un salone a Napoli. ¦ Forbici d'oro."
    ],
    "ferito": [
     "Il barbiere libera {A} e si offre di spuntare i capelli: ciuffo da gallo. ¦ Chicchirichì."
    ],
    "male": [
     "Il barbiere libera {A} ma spruzza tanta colonia che le guardie, col naso, seguono la scia."
    ]
   },
   "indizio": {
    "ok": [
     "Sotto le forbici Perfidi racconta tutto: il barbiere riferisce a {A} dov'è il segreto.",
     "Il barbiere sa che il Commendatore si guarda nello specchio della stanza segreta: la indica a {A}."
    ],
    "scappa": [
     "Il barbiere dice a {A} la stanza e va a fare la barba ai pirati di un parco a tema."
    ],
    "ferito": [
     "Il barbiere sussurra l'indizio a {A} spazzolando forte il collo: rosso come un pomodoro."
    ],
    "male": [
     "Il barbiere, mentre fa la barba a Perfidi, commenta: «Sa, {A} cerca la sua valigetta»."
    ]
   }
  },
  "Il Pappagallo del Salone": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il pappagallo ripete la combinazione: {A} esce e se lo mette al collo come una sciarpa di piume.",
     "Il pappagallo imita Perfidi e ordina di aprire: una guardia apre a {A} e porta pure il tè."
    ],
    "scappa": [
     "Il pappagallo grida il codice della cantina a {A}, poi prende il volo dalla finestra, felice. ¦ Ciao, ciao, ciao."
    ],
    "ferito": [
     "Il pappagallo ripete la combinazione e a ogni numero becca il dito di {A}: dito a fragola. ¦ Il pappagallo si diverte."
    ],
    "male": [
     "Dopo il codice, il pappagallo strilla «Evasione di {A}!» finché arrivano le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Il pappagallo ripete «dietro lo specchio, dietro lo specchio»: {A} va nella sala degli specchi.",
     "Il pappagallo fischietta solo davanti a una porta, la preferita di Perfidi: {A} se ne accorge."
    ],
    "scappa": [
     "Il pappagallo svela a {A} la stanza imitando il Commendatore, poi va a vivere nel parco con un'amica."
    ],
    "ferito": [
     "Il pappagallo dà l'indizio a {A} posato sulla testa: capelli a nido."
    ],
    "male": [
     "Il pappagallo ripete a Perfidi tutto il piano di {A}, imitando benissimo anche la voce."
    ]
   }
  },
  "L'Istruttrice di Tennis": {
   "tag": "",
   "cantina": {
    "ok": [
     "L'istruttrice colpisce il chiavistello della cantina con un servizio, apre e dà a {A} il suo accappatoio.",
     "L'istruttrice fischia, la guardia corre, lei apre la cantina e porta {A} alle docce calde."
    ],
    "scappa": [
     "L'istruttrice apre a {A}, poi parte per Wimbledon: hanno bisogno di lei a bordo campo. ¦ O magari solo al parco."
    ],
    "ferito": [
     "L'istruttrice libera {A} e fa fare venti flessioni di riscaldamento: braccia di gelatina. ¦ Il riscaldamento era serio."
    ],
    "male": [
     "L'istruttrice apre la cantina e fischia «fine partita!» a {A} fortissimo: accorre la sicurezza."
    ]
   },
   "indizio": {
    "ok": [
     "L'istruttrice lancia una pallina contro le porte: una sola suona vuota, e {A} la apre.",
     "Perfidi confida all'istruttrice, in spogliatoio, dove tiene il segreto: lei lo passa a {A}."
    ],
    "scappa": [
     "L'istruttrice indica a {A} la porta con la racchetta e va a una finale di doppio misto."
    ],
    "ferito": [
     "L'istruttrice indica la stanza con un rovescio e prende {A} in pieno: fronte a pallina."
    ],
    "male": [
     "L'istruttrice fa correre {A} fino alla stanza gridando «forza!»: le guardie vengono a fare il tifo."
    ]
   }
  },
  "Il Tuttofare": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il tuttofare smonta la serratura con un cacciavite, apre e costruisce per {A} una poltrona con stufa.",
     "La porta della cantina cede al tuttofare, che poi la rimonta: {A} è fuori con un caffè."
    ],
    "scappa": [
     "Il tuttofare apre a {A}, poi parte per aggiustare il tetto della zia e non torna. ¦ Abita lontano."
    ],
    "ferito": [
     "Il tuttofare apre la cantina col martello e prende in pieno il dito di {A}."
    ],
    "male": [
     "Il tuttofare sblocca la porta di {A} segando il cardine: il rumore fa scendere le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Il tuttofare ha riparato una porta blindata dietro un quadro: {A} la ritrova seguendo il suo scotch.",
     "Il tuttofare sa che un solo interruttore non fa niente: dietro c'è la stanza del segreto, dice a {A}."
    ],
    "scappa": [
     "Il tuttofare rivela a {A} la stanza, poi parte a riparare un faro in mezzo al mare."
    ],
    "ferito": [
     "Il tuttofare aggiusta la porta mentre {A} ci appoggia la manica: manica incollata."
    ],
    "male": [
     "Il tuttofare per aprire la stanza a {A} usa il trapano: la villa intera viene a vedere."
    ]
   }
  },
  "La Fornaia che Consegna all'Alba": {
   "tag": "",
   "cantina": {
    "ok": [
     "La fornaia consegna anche in cantina: apre la porta, trova {A} e offre cornetti caldi.",
     "La fornaia passa dall'ingresso di servizio, apre la cantina e avvolge {A} in un sacco ancora tiepido."
    ],
    "scappa": [
     "La fornaia apre la cantina a {A} e se ne va a impastare: l'alba non aspetta nessuno."
    ],
    "ferito": [
     "Per uscire dalla cantina la fornaia mette {A} nel cesto del pane: farina nelle orecchie."
    ],
    "male": [
     "La fornaia nasconde {A} nella cesta, ma sul cancello grida «pane fresco!» e le guardie aprono il cesto."
    ]
   },
   "indizio": {
    "ok": [
     "La fornaia lascia ogni alba una ciambella davanti a una porta sola: la mostra a {A}, lì c'è il segreto.",
     "Cento stanze: la fornaia segue le briciole del Commendatore e porta {A} dritto al suo studio."
    ],
    "scappa": [
     "La fornaia dice a {A} la stanza e parte: aprirà un forno tutto suo nella piazza del paese. ¦ Con la sua insegna."
    ],
    "ferito": [
     "La fornaia fa portare a {A} la cesta fino alla stanza giusta: schiena a filoncino."
    ],
    "male": [
     "La fornaia infila l'indizio per {A} in una pagnotta, ma la addenta una guardia: ci trova il biglietto."
    ]
   }
  },
  "Il Guardiano Notturno": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il guardiano dorme con la chiave in mano: {A} la sfila, apre e prende la coperta ancora tiepida.",
     "Il guardiano sogna di fare il portiere e apre la cantina nel sonno: {A} esce e si prende il cuscino."
    ],
    "scappa": [
     "Il guardiano apre la cantina a {A}, sbadiglia e va a casa: ha finito il turno. ¦ Puntualissimo, per una volta."
    ],
    "ferito": [
     "Il guardiano apre la cantina dormendo e sbatte la porta sul dito di {A}: unghia blu."
    ],
    "male": [
     "Il guardiano si sveglia di colpo aprendo la cantina di {A} e suona l'allarme per abitudine."
    ]
   },
   "indizio": {
    "ok": [
     "Il guardiano parla nel sonno: «La valigetta, terzo studio». {A} ringrazia sottovoce.",
     "Il guardiano sogna la ronda ad alta voce e conta tre porte: {A} segue il suo sogno fino al segreto."
    ],
    "scappa": [
     "Il guardiano dice a {A} la stanza, poi si sdraia in giardino e decide di dormire fino ad agosto. ¦ Il pigiama ce l'ha già."
    ],
    "ferito": [
     "Il guardiano indica la stanza russando col braccio teso: {A} ci inciampa e si graffia il mento."
    ],
    "male": [
     "Il guardiano sogna {A} davanti a una porta e lo racconta al collega sveglio, che va a controllare."
    ]
   }
  },
  "La Decoratrice di Torte": {
   "tag": "",
   "cantina": {
    "ok": [
     "La decoratrice apre la cantina con la spatola e copre {A} col grembiule, poi offre crema calda.",
     "La decoratrice porta in cantina una fetta di torta con dentro la chiave: {A} apre, mangia e rinasce."
    ],
    "scappa": [
     "La decoratrice libera {A}, poi vince un posto in una pasticceria a Vienna. ¦ Ha la sac à poche in valigia."
    ],
    "ferito": [
     "La decoratrice apre la cantina e usa la sac à poche sul naso di {A}: due baffi di panna. ¦ Trucco da pasticcera."
    ],
    "male": [
     "La decoratrice libera {A} e scrive «EVASIONE!» sulla torta in salone: le guardie corrono."
    ]
   },
   "indizio": {
    "ok": [
     "La decoratrice ha una mappa in glassa: «La porta col ciliegino», spiega a {A}.",
     "Cento stanze di zucchero: sulla torta di Perfidi ce n'è una sola dorata. La decoratrice lo dice a {A}."
    ],
    "scappa": [
     "La decoratrice mostra a {A} la stanza sulla torta, poi parte: ha comprato una gelateria al mare."
    ],
    "ferito": [
     "La decoratrice fa assaggiare a {A} la mappa per leggerla meglio: mal di pancia da zucchero."
    ],
    "male": [
     "Sulla torta di gala la decoratrice scrive «{A}, il segreto è di sopra»: la legge pure Perfidi."
    ]
   }
  },
  "Il Nipote Annoiato": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il nipote conosce la cantina come un videogioco: salta un barile, apre e prepara a {A} la sua coperta.",
     "Il nipote ha trovato il livello segreto: una botola in cantina. {A} esce e gioca un po' al caldo con lui."
    ],
    "scappa": [
     "Il nipote apre la cantina a {A}, sbuffa e torna alla console: è uscito il nuovo gioco. ¦ Priorità."
    ],
    "ferito": [
     "Il nipote fa uscire {A} dalla cantina gridando «salta!» a ogni scalino: un fiatone che non passa."
    ],
    "male": [
     "Il nipote libera {A} e subito mette online il video: lo vede Perfidi, che arriva con le guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Il nipote ha esplorato tutta la villa di notte: sa che il segreto sta dietro l'acquario e porta {A} lì.",
     "Il nipote indica a {A} la stanza del boss finale: lì Perfidi tiene la valigetta."
    ],
    "scappa": [
     "Il nipote svela a {A} la scorciatoia per il segreto e corre a una gara di videogiochi."
    ],
    "ferito": [
     "Il nipote fa provare a {A} un passaggio strettissimo per la stanza: fianco tutto ammaccato."
    ],
    "male": [
     "Il nipote guida {A} con le cuffie al massimo e urla le direzioni: lo sente tutta la sicurezza."
    ]
   }
  },
  "Il Pulitore dei Camini": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il camino della cantina sale fino in soggiorno: il pulitore fa salire {A} e accende il fuoco.",
     "Il pulitore apre la grata con la sua scopa lunga: {A} esce e si scalda bevendo latte caldo."
    ],
    "scappa": [
     "Il pulitore fa salire {A} dal camino, poi parte per la Scozia: ha centomila comignoli da fare. ¦ Lavoro garantito."
    ],
    "ferito": [
     "Il pulitore tira su {A} dal camino della cantina: nerofumo e tosse da drago. ¦ Sbuffa nuvolette."
    ],
    "male": [
     "Il pulitore fa scendere {A} dal camino nel salone: una statua nera che starnutisce al brindisi."
    ]
   },
   "indizio": {
    "ok": [
     "Il pulitore sa che ogni camino porta a una stanza: uno solo ha il fondo di metallo, e {A} lo trova.",
     "Il pulitore cala la corda nel comignolo giusto: {A} guarda giù e vede la cassaforte."
    ],
    "scappa": [
     "Il pulitore indica a {A} il comignolo del segreto e va a fare il portafortuna ai matrimoni."
    ],
    "ferito": [
     "Il pulitore fa infilare {A} nel camino per vedere la stanza: gomiti neri e spellati."
    ],
    "male": [
     "Dal camino della stanza segreta il pulitore fa piovere fuliggine sulle guardie, che scoprono {A}."
    ]
   }
  },
  "La Veterinaria": {
   "tag": "",
   "cantina": {
    "ok": [
     "La veterinaria apre la cantina e avvolge {A} nella coperta termica dei cuccioli. ¦ Con le zampette.",
     "La veterinaria apre la cantina, visita {A} con lo stetoscopio e prescrive brodo caldo. Funziona."
    ],
    "scappa": [
     "La veterinaria apre la cantina a {A} e corre via: una mucca in campagna sta per partorire. ¦ Questa è un'emergenza vera."
    ],
    "ferito": [
     "La veterinaria libera {A} e controlla le orecchie come ai cani: ora ha un orecchio a punta in su. ¦ Ora sente meglio."
    ],
    "male": [
     "La veterinaria, per controllare {A} fuori dalla cantina, fischia: accorrono cani e guardie."
    ]
   },
   "indizio": {
    "ok": [
     "La veterinaria ordina al gatto bianco di andare dal padrone: {A} segue la coda fino alla stanza giusta.",
     "La veterinaria sa dove il gatto fa le fusa di notte: {A} trova il segreto lì accanto."
    ],
    "scappa": [
     "La veterinaria mostra a {A} la porta e va in vacanza: troppi animali nervosi questa sera."
    ],
    "ferito": [
     "La veterinaria affida a {A} il gatto come bussola: graffietto sul naso."
    ],
    "male": [
     "La veterinaria lascia il gatto a fare strada a {A}, e il gatto porta dritto in braccio a Perfidi."
    ]
   }
  },
  "Il Croupier": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il croupier vince le chiavi dalla guardia con una scala reale, apre e versa a {A} un brodo caldo.",
     "Il croupier gira la roulette: se esce il rosso apre. Esce rosso, {A} si scalda col suo gilet."
    ],
    "scappa": [
     "Il croupier apre a {A}, sbanca il tavolo e si ritira alle Bahamas. ¦ Fortuna sfacciata."
    ],
    "ferito": [
     "Il croupier passa la chiave a {A} come una carta, di taglio: un pizzico sul dito. ¦ Carta da gioco affilata."
    ],
    "male": [
     "Il croupier grida «Banco!» aprendo la cantina: le guardie corrono a puntare e trovano {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il croupier serve a {A} tre carte: sette, sette, sette. È il numero della stanza del segreto.",
     "Il croupier sa che Perfidi punta sempre il 7: la stanza sette, dice a {A}, è quella."
    ],
    "scappa": [
     "Il croupier dà a {A} il biglietto della stanza e va a lavorare a Las Vegas."
    ],
    "ferito": [
     "Il croupier fa giocare {A} fino all'alba per l'indizio: occhi a fiches."
    ],
    "male": [
     "Il croupier annuncia al tavolo che {A} punta sul caveau: le guardie vanno subito a vedere."
    ]
   }
  },
  "La Tata del Cattivo da Piccolo": {
   "tag": "",
   "cantina": {
    "ok": [
     "La tata sa dove nascondeva la chiave della cantina il piccolo Perfidi: apre e rimbocca a {A} la coperta.",
     "La tata apre la cantina, pettina {A} e offre latte e biscotti: meglio di una settimana di ferie."
    ],
    "scappa": [
     "La tata apre la cantina a {A} e va a trovare il pronipote: ha promesso una torta. ¦ Le promesse ai nipoti, sacre."
    ],
    "ferito": [
     "La tata apre la cantina e strofina la guancia di {A} col fazzoletto: rossa come un pomodoro."
    ],
    "male": [
     "La tata sgrida {A} ad alta voce per essere in cantina senza maglia: le guardie accorrono."
    ]
   },
   "indizio": {
    "ok": [
     "La tata sa che il piccolo Perfidi nascondeva le caramelle nel pianoforte: {A} guarda lì e trova la mappa.",
     "La tata porta {A} nella vecchia cameretta: «Qui nasconde ancora tutto», sussurra."
    ],
    "scappa": [
     "La tata svela a {A} la stanza, saluta e va in crociera con il circolo della briscola."
    ],
    "ferito": [
     "La tata porta {A} alla stanza del segreto tirando per un orecchio: ora è grande come un ventaglio. ¦ La tata ha la mano pesante."
    ],
    "male": [
     "La tata trova {A} nella stanza e chiama a gran voce il Commendatore: «Hai un amico, tesoro!»."
    ]
   }
  },
  "Il Tecnico della Caldaia": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il tecnico apre la cantina col passe della caldaia e a {A} porge un asciugamano scaldato sui tubi.",
     "Il tecnico conosce la botola della caldaia: {A} ci passa e sbuca in bagno, davanti a una vasca fumante."
    ],
    "scappa": [
     "Il tecnico fa uscire {A} dalla cantina e si innamora di una caldaia a gas vicina: non torna più."
    ],
    "ferito": [
     "Il tecnico alza troppo la caldaia per aprire la cantina: {A} esce color aragosta."
    ],
    "male": [
     "Il tecnico batte sui tubi per scaldare la cantina: arrivano le guardie e scortano {A} al portone."
    ]
   },
   "indizio": {
    "ok": [
     "Il tecnico sa che un solo termosifone resta acceso tutta l'estate: {A} capisce che il segreto è lì.",
     "I tubi della caldaia portano ovunque: il tecnico ascolta e dice a {A} dove Perfidi borbotta del segreto."
    ],
    "scappa": [
     "Il tecnico mostra a {A} la stanza seguendo il tubo giusto, poi chiude la cassetta degli attrezzi e va al mare."
    ],
    "ferito": [
     "Il tecnico guida {A} alla stanza del segreto strisciando tra i tubi bollenti: un gomito scottato."
    ],
    "male": [
     "Il tecnico apre una valvola che fischia come un treno: Perfidi regala a {A} il biglietto di ritorno."
    ]
   }
  },
  "Il Meccanico del Garage": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il meccanico alza la porta della cantina col cric e fa a {A} un tagliando completo: motore a mille.",
     "Il meccanico entra in cantina sul carrello sotto la porta, la sblocca e dà a {A} il caffè del garage."
    ],
    "scappa": [
     "Il meccanico apre a {A}, poi sente una marmitta che gracchia e corre dietro a quell'auto: sparito."
    ],
    "ferito": [
     "Il meccanico fa leva col cric per aprire la cantina e il cric scappa sul piede di {A}: passo saltellante."
    ],
    "male": [
     "Il meccanico apre la cantina col martello pneumatico: le guardie mostrano a {A} la strada di casa."
    ]
   },
   "indizio": {
    "ok": [
     "Il meccanico nota che ogni sera Perfidi parcheggia sotto una sola finestra: è la stanza per {A}.",
     "Il meccanico nota l'autista di Perfidi lucidare le maniglie di una sola porta: per {A} è quella."
    ],
    "scappa": [
     "Il meccanico scrive la stanza per {A} sul parabrezza impolverato, poi parte per fare il pilota di rally."
    ],
    "ferito": [
     "Il meccanico fa rotolare {A} sul carrello fino alla stanza del segreto: mal di mare da garage."
    ],
    "male": [
     "Il meccanico indica la stanza a {A} appoggiandosi al clacson di Perfidi: arrivano tutti e la missione finisce."
    ]
   }
  },
  "Il Tappezziere": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il tappezziere stacca i cardini della porta della cantina e fa sdraiare {A} su un divano appena rifatto.",
     "«Questa porta è solo cartone e tappezzeria», dice il tappezziere: un taglio e {A} è al caldo."
    ],
    "scappa": [
     "Il tappezziere fa uscire {A}, poi vede una poltrona scucita e ci si siede a ricucirla per giorni."
    ],
    "ferito": [
     "Il tappezziere apre la cantina e, per abitudine, liscia {A} col rullo da capo a piedi: schiena indolenzita."
    ],
    "male": [
     "Il tappezziere strappa la carta della cantina e viene giù la parete: {A} finisce in pista, poi fuori."
    ]
   },
   "indizio": {
    "ok": [
     "Il tappezziere ha foderato la cassaforte di velluto: ricorda la stanza e la dice a {A}.",
     "Un solo studio ha la carta nuova di zecca: il tappezziere dice a {A} che sotto si nasconde il segreto."
    ],
    "scappa": [
     "Il tappezziere dice a {A} la stanza, poi accetta l'incarico di rifare un castello e parte."
    ],
    "ferito": [
     "Il tappezziere manda {A} a picchiare ogni parete per trovare la stanza: nocche a polpette."
    ],
    "male": [
     "Il tappezziere rovescia la colla nella stanza: le guardie portano fuori {A} con tutto il tappeto."
    ]
   }
  },
  "La Lavandaia": {
   "tag": "",
   "cantina": {
    "ok": [
     "La lavandaia scende in cantina col carrello, copre {A} di lenzuola calde e spinge il carico su.",
     "La lavandaia trova la chiave in una tasca da lavare: apre la cantina e dà a {A} calzini appena asciutti."
    ],
    "scappa": [
     "La lavandaia libera {A} e vince una lavatrice nuova in una lotteria: parte per inaugurarla a casa."
    ],
    "ferito": [
     "La lavandaia porta via {A} dalla cantina coi calzini sporchi: un attacco di starnuti che non passa."
    ],
    "male": [
     "La lavandaia nasconde {A} nella cesta dei panni e la rovescia per sbaglio ai piedi delle guardie."
    ]
   },
   "indizio": {
    "ok": [
     "Nelle tasche di Perfidi la lavandaia trova un bigliettino: «Segreto: sala degli specchi». Per {A}.",
     "La lavandaia sa che le tovaglie di una sola stanza non si possono toccare: {A} cerca il segreto lì."
    ],
    "scappa": [
     "La lavandaia dà a {A} la stanza, stende l'ultimo lenzuolo e va al mare a stendere il resto."
    ],
    "ferito": [
     "La lavandaia avvolge {A} in un lenzuolo per portarlo di nascosto alla stanza: braccia addormentate."
    ],
    "male": [
     "La lavandaia legge la stanza a voce alta da un foglietto: le guardie mettono fuori {A} col bucato."
    ]
   }
  },
  "Il Giardiniere del Labirinto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il giardiniere passa dalla botola tra le siepi, apre la cantina e porta a {A} un infuso di menta.",
     "Il giardiniere conosce ogni angolo: apre la cantina e sdraia {A} su un tappeto di foglie morbide."
    ],
    "scappa": [
     "Il giardiniere libera {A} e, sentendo una siepe che ha bisogno di lui, parte con le forbici."
    ],
    "ferito": [
     "Il giardiniere fa uscire {A} strisciando nel roseto: due spine nel sedere e niente sedie per stasera."
    ],
    "male": [
     "«Sinistra, destra, sinistra», spiega il giardiniere: {A} sbuca nel ballo con le foglie in testa, e fuori."
    ]
   },
   "indizio": {
    "ok": [
     "Dall'alto delle siepi il giardiniere vede sempre una finestra illuminata: indica a {A} la stanza.",
     "Il giardiniere trova le foglie della siepe davanti allo studio: Perfidi passa lì, e {A} lo capisce."
    ],
    "scappa": [
     "Il giardiniere traccia a {A} la mappa nella terra, poi va a potare il prato di un re."
    ],
    "ferito": [
     "Il giardiniere guida {A} alla stanza passando dal labirinto, ottanta svolte: piedi gonfi."
    ],
    "male": [
     "Il giardiniere indica la stanza con lo spruzzino e innaffia Perfidi, che mostra a {A} la porta."
    ]
   }
  },
  "L'Ascensorista": {
   "tag": "",
   "cantina": {
    "ok": [
     "L'ascensorista scende fino al piano cantina senza pulsante, apre e porta {A} su con la musichetta.",
     "Cantina chiusa: l'ascensorista ci arriva col montacarichi e porta su {A} con uno sgabello comodo."
    ],
    "scappa": [
     "L'ascensorista porta {A} fuori, poi preme il piano «Vacanze» e non torna più giù."
    ],
    "ferito": [
     "L'ascensorista riparte di scatto dalla cantina con {A} a bordo: orecchie tappate e stomaco in gola."
    ],
    "male": [
     "L'ascensorista chiede «Che piano?» e porta {A} in mezzo al ballo, con le ragnatele in testa: fuori."
    ]
   },
   "indizio": {
    "ok": [
     "L'ascensorista sa che il Commendatore scende sempre a un piano senza numero: {A} va proprio lì.",
     "Perfidi canticchia in ascensore la stanza della valigetta: l'ascensorista la ricanta a {A}."
    ],
    "scappa": [
     "L'ascensorista porta {A} al piano giusto, poi va a lavorare in un grattacielo con novanta pulsanti."
    ],
    "ferito": [
     "L'ascensorista porta {A} al piano del segreto e le porte si chiudono sulla giacca: collo tirato."
    ],
    "male": [
     "L'ascensorista ferma {A} al piano delle guardie per salutare un collega: fine della serata."
    ]
   }
  },
  "La Fioraia di Fiducia": {
   "tag": "",
   "cantina": {
    "ok": [
     "La fioraia taglia il lucchetto della cantina con le cesoie e avvolge {A} nella coperta del furgone.",
     "La fioraia chiede i vasi vuoti in cantina, la guardia apre e {A} esce con una margherita all'occhiello."
    ],
    "scappa": [
     "La fioraia libera {A}, poi un tulipano raro fiorisce in Olanda e vola a vederlo."
    ],
    "ferito": [
     "La fioraia, liberando {A}, sparge polline a manate: naso giallo per tutta la sera."
    ],
    "male": [
     "La fioraia porta {A} fuori dentro un vaso gigante, lo posa in mezzo alla festa: spuntano i piedi. Fuori."
    ]
   },
   "indizio": {
    "ok": [
     "I fiori freschi vanno sempre in una stanza sola: la fioraia lo dice a {A}, lì c'è il segreto.",
     "La fioraia consegna mazzi alla villa: nota che in biblioteca nessuno entra, e {A} ci va."
    ],
    "scappa": [
     "La fioraia dà a {A} la stanza, poi apre un chiosco al mare e saluta col girasole."
    ],
    "ferito": [
     "La fioraia manda {A} alla stanza del segreto con un vaso enorme da portare: braccia molli."
    ],
    "male": [
     "La fioraia porta {A} nella camera di Perfidi coi fiori: lui, in pigiama, strilla e caccia il duo."
    ]
   }
  },
  "Il Lattaio": {
   "tag": "",
   "cantina": {
    "ok": [
     "All'alba il lattaio apre la porta di servizio della cantina e dà a {A} una bottiglia di latte caldo.",
     "Il lattaio posa le bottiglie, trova la chiave sotto lo zerbino e porta {A} su col carretto, ben coperto."
    ],
    "scappa": [
     "Il lattaio fa uscire {A} e saluta tutti: ha vinto una mucca e va a fare il formaggiaio."
    ],
    "ferito": [
     "Il lattaio apre la cantina e fa bere a {A} un litro di latte gelato: pancia che gorgoglia per ore."
    ],
    "male": [
     "Il lattaio lascia le bottiglie fuori dalla cantina: le guardie passano per il latte e portano via {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il lattaio porta il latte solo a una stanza, di nascosto: è quella del segreto, e {A} lo segue.",
     "Il lattaio nota che davanti a una porta le bottiglie vuote sanno di lucido da valigia: {A} entra lì."
    ],
    "scappa": [
     "Il lattaio indica la stanza a {A}, suona il campanello e va a consegnare latte in un altro paese."
    ],
    "ferito": [
     "Il lattaio fa portare a {A} la cassa del latte fino alla stanza del segreto: braccia da polpo molle."
    ],
    "male": [
     "Il lattaio sbaglia porta e manda {A} tra le guardie che aspettano il cappuccino: missione finita."
    ]
   }
  },
  "Il Cantiniere": {
   "tag": "",
   "cantina": {
    "ok": [
     "Per il cantiniere la cantina è casa: apre la porticina e serve a {A} formaggio e marmellata.",
     "Il cantiniere sente bussare, apre e scalda {A} col grembiule, pane caldo e un bel sorriso."
    ],
    "scappa": [
     "Il cantiniere apre a {A}, poi vince il concorso della marmellata e parte per la fiera mondiale."
    ],
    "ferito": [
     "Il cantiniere fa uscire {A} rotolando tra due botti: la testa gira come una trottola."
    ],
    "male": [
     "Il cantiniere apre la cantina e urta lo scaffale delle marmellate: che crollo! Le guardie cacciano {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il cantiniere porta ogni notte la merenda a Perfidi, che veglia la valigetta: {A} segue il vassoio.",
     "Il cantiniere sa che il padrone nasconde le cose preziose dietro i vasetti dello studio. {A} va."
    ],
    "scappa": [
     "Il cantiniere passa a {A} la stanza e parte per un viaggio a caccia di formaggi stagionati."
    ],
    "ferito": [
     "Il cantiniere guida {A} alla stanza del segreto passando tra le botti: un sorso di vapori e singhiozzo."
    ],
    "male": [
     "Il cantiniere sbaglia sala: {A} trova le guardie in pausa, che posano i panini e accompagnano fuori."
    ]
   }
  },
  "Il Fotografo delle Feste": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il fotografo accende il flash, abbaglia la guardia e prende la chiave: {A} esce dalla cantina.",
     "Il fotografo scende per un ritratto, apre la cantina e offre a {A} il tè del suo zaino."
    ],
    "scappa": [
     "Il fotografo apre a {A}, vede un tramonto perfetto e corre a fotografarlo in un altro continente."
    ],
    "ferito": [
     "Il fotografo libera {A} a colpi di flash: ora vede solo pallini bianchi."
    ],
    "male": [
     "Il fotografo proietta sul maxischermo lo scatto di {A} fuori dalla cantina: Perfidi chiama il taxi."
    ]
   },
   "indizio": {
    "ok": [
     "In una foto della festa il fotografo nota una porta dietro la statua: {A} la riconosce e ci va.",
     "Il flash del fotografo fa brillare una serratura in una stanza sola: {A} la memorizza."
    ],
    "scappa": [
     "Il fotografo indica a {A} la stanza e scappa a inseguire un'esclusiva sul gatto bianco."
    ],
    "ferito": [
     "Il fotografo mette in posa {A} davanti a ogni porta per trovare quella giusta: sorriso bloccato."
    ],
    "male": [
     "Il fotografo scatta davanti alla stanza del segreto: lampo, allarme, e le guardie mettono {A} alla porta."
    ]
   }
  },
  "La Parrucchiera della Moglie": {
   "tag": "",
   "cantina": {
    "ok": [
     "La parrucchiera apre la cantina con una forcina, fa a {A} un impacco caldo e una piega.",
     "Sotto il casco la guardia racconta dov'è la chiave: la parrucchiera la prende e libera {A}."
    ],
    "scappa": [
     "La parrucchiera libera {A}, vede i capelli crespi della moglie di Perfidi e corre a salvarla."
    ],
    "ferito": [
     "La parrucchiera asciuga {A} col phon al massimo: fuori dalla cantina, ma con un'orecchia bollente."
    ],
    "male": [
     "La parrucchiera vuole prima tingere {A} di viola acceso: le guardie notano il faro e lo spengono fuori."
    ]
   },
   "indizio": {
    "ok": [
     "La moglie di Perfidi, sotto il casco, confida dov'è il segreto: la parrucchiera corre a dirlo a {A}.",
     "La parrucchiera porta a {A} il pettegolezzo giusto: Perfidi va sempre in camera cinese, col segreto."
    ],
    "scappa": [
     "La parrucchiera svela a {A} la stanza tra un bigodino e l'altro, poi inaugura un salone tutto suo."
    ],
    "ferito": [
     "La parrucchiera manda {A} alla stanza del segreto con un bigodino tirato stretto: mal di testa a riccioli."
    ],
    "male": [
     "La parrucchiera grida l'indizio a {A} per coprire il phon: le guardie sentono tutto e li mettono fuori."
    ]
   }
  },
  "Il Pescatore del Laghetto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il pescatore infila la lenza dalla grata, pesca la chiave della cantina e dà a {A} un brodo di pesce.",
     "Il pescatore apre la cantina e passa a {A} gli stivaloni e il maglione caldo da barca."
    ],
    "scappa": [
     "Il pescatore libera {A}, sente che il luccio gigante ha abboccato e corre al laghetto, felice."
    ],
    "ferito": [
     "Il pescatore tira {A} fuori dalla cantina con l'amo nel colletto: collo lungo da tonno."
    ],
    "male": [
     "Il pescatore aggancia il lampadario con la lenza: le guardie accorrono e pescano {A} fuori dalla villa."
    ]
   },
   "indizio": {
    "ok": [
     "Il pescatore ha pescato nel laghetto un mazzo di chiavi con scritto «studio»: {A} sa dove andare.",
     "Perfidi parla da solo al laghetto e il pescatore tace, ascolta e poi svela a {A} la stanza."
    ],
    "scappa": [
     "Il pescatore dà a {A} la stanza e torna alla canna: oggi finalmente ha abboccato qualcosa."
    ],
    "ferito": [
     "Il pescatore guida {A} con la lenza fino alla stanza del segreto: un dito a salsicciotto."
    ],
    "male": [
     "Il pescatore lancia l'amo per indicare a {A} la stanza e pesca il parrucchino di Perfidi: fuori entrambi."
    ]
   }
  },
  "Il Gatto del Cattivo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il gatto gioca con la chiave e la butta giù dalla grata: {A} esce e si prende in braccio un gatto caldo.",
     "In cantina fa freddo: il gatto passa dalla gattaiola, fa cadere il gancio e si acciambella su {A}."
    ],
    "scappa": [
     "Il gatto spinge la porta della cantina a {A}, poi scopre il cuscino del caminetto e non si muove più."
    ],
    "ferito": [
     "Il gatto apre la cantina con la zampa sulla maniglia e atterra in testa a {A}: graffietti a corona."
    ],
    "male": [
     "Il gatto miagola a squarciagola davanti alla cantina di {A}: le guardie vengono a dargli la pappa. ¦ Per i croccantini corrono tutti."
    ]
   },
   "indizio": {
    "ok": [
     "Il gatto dorme sempre sullo stesso cuscino: {A} lo sposta e sotto trova la mappa della villa. ¦ E tanti peli.",
     "Il gatto fa le fusa davanti a una porta sola fra cento: {A} capisce che il segreto è là."
    ],
    "scappa": [
     "Il gatto porta {A} fino alla stanza del segreto, poi vede una gattina e parte con lei."
    ],
    "ferito": [
     "Il gatto si arrampica sui pantaloni di {A} per indicare la strada: ginocchio graffiato."
    ],
    "male": [
     "Il gatto guida {A} fino al segreto, poi miagola per chiamare il padrone: Perfidi arriva subito."
    ]
   }
  },
  "La Guardia al Primo Giorno": {
   "tag": "",
   "cantina": {
    "ok": [
     "La guardia al primo giorno apre a {A} e chiede «Serve altro?»: coperta, tè e anche biscotti.",
     "La nuova guardia apre la cantina per controllare le bottiglie, trova {A} e offre la sua giacca."
    ],
    "scappa": [
     "La guardia al primo giorno apre a {A}, poi decide che è meglio fare il barista e va via."
    ],
    "ferito": [
     "La nuova guardia libera {A} e chiude la porta sul bordo della manica: strappo netto. ¦ Divisa nuova, porta vecchia."
    ],
    "male": [
     "La nuova guardia apre la cantina a {A} e poi, da manuale, suona la sirena."
    ]
   },
   "indizio": {
    "ok": [
     "La guardia al primo giorno legge a voce alta il regolamento: «Vietato entrare nella sala blu». {A} va.",
     "La nuova guardia mostra a {A} la mappa di benvenuto, con il caveau segnato in rosso."
    ],
    "scappa": [
     "La guardia al primo giorno dice a {A} la stanza e torna a fare il postino di quartiere."
    ],
    "ferito": [
     "La nuova guardia illumina la mappa in faccia a {A} con la torcia: puntini negli occhi."
    ],
    "male": [
     "La nuova guardia chiede per radio: «Dov'è il segreto? Lo vuole sapere {A}»."
    ]
   }
  },
  "Il Bambino che Fa la Spia": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il bambino chiede tre caramelle, apre la cantina e offre a {A} la sua copertina con le astronavi.",
     "Il bambino ha visto la chiave nella scarpa del maggiordomo: la porta, e a {A} dà pure un abbraccio forte."
    ],
    "scappa": [
     "Il bambino apre la cantina a {A}, intasca le caramelle e va a letto: domani c'è scuola. ¦ E il compito di matematica."
    ],
    "ferito": [
     "Il bambino apre e per gioco richiude la porta sul dito di {A}: rosso come una lampadina."
    ],
    "male": [
     "Il bambino apre a {A}, poi per un'altra caramella fa la spia anche alle guardie. ¦ Affari sono affari."
    ]
   },
   "indizio": {
    "ok": [
     "Per due caramelle il bambino confida a {A} dove Perfidi va a lucidare la valigetta.",
     "Il bambino ha giocato a nascondino ovunque: una sola porta non si apre, e la indica a {A}."
    ],
    "scappa": [
     "Il bambino vende a {A} la stanza del segreto, poi corre a comprarsi un sacco di caramelle."
    ],
    "ferito": [
     "Il bambino fa gattonare {A} sotto il letto per trovare la stanza: ginocchia nere di polvere."
    ],
    "male": [
     "Il bambino urla «Trovato!» appena {A} entra nella stanza giusta: lui gioca sempre a nascondino."
    ]
   }
  },
  "Lo Zio Addormentato in Poltrona": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Lo zio russa così forte che la porta della cantina vibra e si apre: {A} esce verso la stufa.",
     "Dal sonno lo zio brontola «la chiave è nel portaombrelli»: {A} la prende, esce e ruba pure il plaid."
    ],
    "scappa": [
     "Lo zio dà la chiave della cantina a {A} dormendo, poi si gira e non si sveglia più fino a Natale. ¦ La poltrona è comoda."
    ],
    "ferito": [
     "Lo zio, sognando, allunga una pantofola e la mette in faccia a {A}: naso a patata. ¦ La pantofola era usata."
    ],
    "male": [
     "Lo zio apre la cantina da sonnambulo, si sveglia di colpo e grida «AL LADRO!» in faccia a {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Lo zio parla nel sonno: «La valigetta... sotto il pianoforte». {A} ringrazia e va.",
     "Lo zio sonnambulo si ferma sempre davanti a una porta: dietro, {A} trova la cassaforte."
    ],
    "scappa": [
     "Lo zio dice la stanza a {A} nel sonno e poi va sonnambulo dritto a casa sua."
    ],
    "ferito": [
     "Lo zio nel sonno indica la stanza e afferra {A} per il colletto: bottoni saltati."
    ],
    "male": [
     "Lo zio, nel sonno, annuncia a tutta la sala: «{A} cerca la valigetta!»."
    ]
   }
  },
  "L'Invitato che Non Conosce Nessuno": {
   "tag": "",
   "cantina": {
    "ok": [
     "L'invitato cercava il bagno, apre la cantina e, felicissimo di trovare {A}, presta la sua giacca.",
     "Finalmente qualcuno con cui parlare! L'invitato apre a {A}, chiacchiera al caldo e offre un tè."
    ],
    "scappa": [
     "L'invitato apre la cantina a {A}, poi trova un amico vero in sala e se ne va con quello."
    ],
    "ferito": [
     "L'invitato apre la cantina a {A} e stringe la mano per venti minuti: polso a molla. ¦ Non lascia la presa."
    ],
    "male": [
     "L'invitato apre la cantina e presenta {A} a tutti, per fare amicizia: anche alle guardie."
    ]
   },
   "indizio": {
    "ok": [
     "L'invitato ha girato la villa cercando compagnia: una sola stanza era chiusa, la indica a {A}.",
     "L'invitato, per noia, ha aperto tutte le porte: porta {A} dietro quella con la valigetta rossa."
    ],
    "scappa": [
     "L'invitato dice a {A} dov'è il segreto e si unisce al trenino della festa. ¦ Finalmente ha amici."
    ],
    "ferito": [
     "L'invitato accompagna {A} alla stanza senza mollare il braccio un secondo: gomito addormentato."
    ],
    "male": [
     "L'invitato chiede per {A} a tutti «Scusate, il segreto?»: la risposta arriva dalle guardie."
    ]
   }
  },
  "Il Cameriere Sbadato": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il cameriere inciampa con la zuppiera contro la porta della cantina: si apre e {A} si scalda col brodo.",
     "Il cameriere sbadato versa il tè sul lucchetto, che salta: {A} esce e beve il resto."
    ],
    "scappa": [
     "Il cameriere apre la cantina a {A}, rompe il terzo vassoio e scappa prima che lo veda Perfidi. ¦ Ormai è il suo record."
    ],
    "ferito": [
     "Il cameriere rovescia la panna su {A} mentre apre la porta: faccia da torta. ¦ La panna è buona, però."
    ],
    "male": [
     "Il cameriere lancia venti bicchieri inciampando fuori dalla cantina: il fracasso scopre {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il cameriere inciampa e apre la porta vietata: dentro c'è la cassaforte, e {A} la vede.",
     "Il cameriere rovescia il caffè sulla mappa: la macchia cerchia una stanza, {A} si fida."
    ],
    "scappa": [
     "Il cameriere mostra a {A} la stanza giusta per sbaglio, poi fila in un circo a fare il giocoliere."
    ],
    "ferito": [
     "Il cameriere porta {A} alla stanza col vassoio in mano e glielo rovescia sui piedi: scarpe molli."
    ],
    "male": [
     "Il cameriere porta a {A} il numero della stanza e inciampa sulla soglia: venti piatti, tante guardie."
    ]
   }
  },
  "Il Nonno che Racconta di Quando Era Giovane": {
   "tag": "",
   "cantina": {
    "ok": [
     "«Ai miei tempi qui c'era un tunnel»: il nonno apre una grata, {A} esce e riceve brodo e calze di lana.",
     "Il nonno apre la cantina e racconta la sua giovinezza: {A} fa la dormita migliore dell'anno."
    ],
    "scappa": [
     "Il nonno apre la cantina a {A} e va al circolo: c'è la gara di bocce alle cinque. ¦ Il pallino lo aspetta."
    ],
    "ferito": [
     "Il nonno porta {A} fuori dal tunnel della lavanderia: ora ha un calzino incollato in testa."
    ],
    "male": [
     "Il nonno apre la cantina a {A} e continua a raccontare a voce altissima: arrivano le guardie ad ascoltare."
    ]
   },
   "indizio": {
    "ok": [
     "Il nonno giura: «Nascondevo tutto nella stanza dell'orologio». {A} ci va, e Perfidi ha copiato l'idea.",
     "Il nonno racconta di un armadio a doppio fondo: {A} lo riconosce nella camera di Perfidi."
    ],
    "scappa": [
     "Il nonno indica a {A} la stanza, poi si ricorda di aver lasciato il gas aperto nel '74 e va. ¦ Meglio controllare."
    ],
    "ferito": [
     "Il nonno fa provare a {A} la sua vecchia mossa da agente per entrare: colpo della strega."
    ],
    "male": [
     "Il nonno racconta davanti a tutti come rubava i segreti, e indica {A}: «Fa proprio così»."
    ]
   }
  },
  "Il Maggiordomo Sordo": {
   "tag": "",
   "cantina": {
    "ok": [
     "«La chiave!» grida {A}: il maggiordomo sordo porta coperta, tè e poi la chiave. Benissimo.",
     "Il sordo capisce «cambio» invece di «chiave»: scende con vestiti asciutti e apre a {A}."
    ],
    "scappa": [
     "Il maggiordomo sordo apre a {A} capendo «vai in vacanza» e parte per le Maldive. ¦ Ha capito benissimo."
    ],
    "ferito": [
     "Invece della chiave il maggiordomo sordo porta una bacinella: {A} esce con le scarpe bagnate."
    ],
    "male": [
     "Il maggiordomo sordo chiede urlando «È {A} in cantina?»: lo sente tutta la villa."
    ]
   },
   "indizio": {
    "ok": [
     "{A} chiede dov'è il segreto, il maggiordomo sordo porta al divano: dietro c'è la porta del caveau.",
     "Il maggiordomo sordo capisce tutto al contrario: porta {A} alla stanza vietata, ed è quella giusta."
    ],
    "scappa": [
     "Il maggiordomo sordo indica una porta a {A}, sente «arrivederci» e se ne va."
    ],
    "ferito": [
     "Il maggiordomo sordo chiede a {A} di ripetere cento volte: voce rauca come un corvo. ¦ Cra cra."
    ],
    "male": [
     "Il maggiordomo sordo ripete l'indizio a {A} urlando: la casa intera lo impara a memoria."
    ]
   }
  },
  "Il Fattorino Perso": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il fattorino cercava l'uscita, apre per sbaglio la cantina e a {A} dà la pizza ancora calda.",
     "Due giorni che gira: il fattorino sa dov'è ogni chiave. Apre la cantina a {A} e presta il giubbotto."
    ],
    "scappa": [
     "Il fattorino apre la cantina a {A} e finalmente trova l'uscita: corre via senza voltarsi. ¦ Gli scende una lacrima."
    ],
    "ferito": [
     "Il fattorino fa uscire {A} dalla cantina dentro la borsa termica delle pizze: schiena piegata in due."
    ],
    "male": [
     "Il fattorino, liberato {A} dalla cantina, suona a ogni porta per la consegna: aprono le guardie. ¦ Il dovere prima di tutto."
    ]
   },
   "indizio": {
    "ok": [
     "Il fattorino ha suonato a cento porte: una sola non risponde mai. La indica a {A}.",
     "Il fattorino ha un pacco per «Stanza del segreto» e non l'ha mai consegnato: {A} legge l'indirizzo."
    ],
    "scappa": [
     "Il fattorino lascia a {A} la mappa disegnata sul cartone e torna in pizzeria: l'aspettano."
    ],
    "ferito": [
     "Il fattorino porta {A} alla stanza in scooter per i corridoi: nausea da curve."
    ],
    "male": [
     "Il fattorino consegna l'indizio a {A}, fa firmare «cerco il segreto» e porta la ricevuta in portineria."
    ]
   }
  },
  "Il Lavapiatti": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il lavapiatti apre la cantina col suo montacarichi: {A} sale in cucina e si scalda accanto ai fornelli.",
     "Sapone sul cardine, spinta leggera: il lavapiatti apre la cantina e fa a {A} un pediluvio caldo."
    ],
    "scappa": [
     "Il lavapiatti apre la cantina a {A}, appende il grembiule e va a studiare da cuoco."
    ],
    "ferito": [
     "Il lavapiatti tira su {A} nel montacarichi insieme ai piatti: una bolla di sapone nell'occhio. ¦ Lavaggio incluso."
    ],
    "male": [
     "Il lavapiatti apre la cantina, ma la schiuma segue {A} fino al salone: le guardie seguono la schiuma."
    ]
   },
   "indizio": {
    "ok": [
     "Il lavapiatti sa in quale stanza Perfidi cena abbracciato alla valigetta: la svela a {A}.",
     "Da una sola stanza tornano tazze con scritto «segreto»: il lavapiatti le mostra a {A}."
    ],
    "scappa": [
     "Il lavapiatti confida la stanza a {A} e parte: cercano un capo delle stoviglie in Svizzera."
    ],
    "ferito": [
     "Il lavapiatti porta {A} alla stanza sul carrello dei piatti: un piatto in testa per cappello."
    ],
    "male": [
     "Per indicare a {A} la stanza, il lavapiatti lascia cadere cento piatti: accorre tutta la villa."
    ]
   }
  },
  "L'Ospite che ha Bevuto Troppa Aranciata": {
   "tag": "r",
   "cantina": {
    "ok": [
     "L'ospite cerca un'altra aranciata, apre la cantina, abbraccia {A} e offre una cioccolata calda.",
     "Tra un singhiozzo e l'altro l'ospite rigira la chiave della cantina: {A} esce, ride e si riscalda."
    ],
    "scappa": [
     "L'ospite apre a {A}, poi vede il chiosco dell'aranciata in giardino e ci si trasferisce. ¦ Il paradiso, finalmente."
    ],
    "ferito": [
     "L'ospite abbraccia {A} fuori dalla cantina e trasmette il singhiozzo: a ripetizione. ¦ Hic. Hic. Hic."
    ],
    "male": [
     "L'ospite ride a crepapelle aprendo la cantina di {A} e la gente scende per capire la barzelletta."
    ]
   },
   "indizio": {
    "ok": [
     "L'ospite dice tutto: «La valigetta sta dietro il divano... hic!... al piano di sopra». {A} va.",
     "Ridendo, l'ospite apre tutte le porte finché trova quella col segreto e la mostra a {A}."
    ],
    "scappa": [
     "L'ospite confida la stanza a {A} e va a ballare il trenino fino al paese vicino."
    ],
    "ferito": [
     "L'ospite fa brindare {A} con aranciata a volontà prima di dire la stanza: pancia a mongolfiera."
    ],
    "male": [
     "L'ospite grida «Il segreto è lì, vero {A}?» proprio mentre l'orchestra si ferma."
    ]
   }
  },
  "Il Cane da Guardia Vegetariano": {
   "tag": "",
   "cantina": {
    "ok": [
     "Per una zucchina il cane vegetariano abbassa la maniglia: {A} esce e si scalda contro il suo pelo.",
     "Il cane vegetariano porta a {A} la chiave in bocca, aspetta la carota e offre il suo pancione caldo."
    ],
    "scappa": [
     "Il cane vegetariano apre a {A}, poi sente odore di un orto lontano e ci corre. ¦ Il richiamo del sedano."
    ],
    "ferito": [
     "Il cane vegetariano apre a {A} e saluta leccando: capelli a punta. ¦ Lingua lunga mezzo metro."
    ],
    "male": [
     "{A} dà al cane l'ultima zucchina: lui abbaia felice finché tutta la guardia non arriva."
    ]
   },
   "indizio": {
    "ok": [
     "Il cane vegetariano annusa sotto una sola porta, dove Perfidi nasconde carote e valigetta: {A} la apre.",
     "Il cane vegetariano si siede davanti a una porta che profuma di carote: {A} capisce."
    ],
    "scappa": [
     "Il cane vegetariano porta {A} alla porta, poi scappa a fare una gita in un orto botanico."
    ],
    "ferito": [
     "Il cane trascina {A} per la manica fino alla stanza: manica lunga il doppio."
    ],
    "male": [
     "Il cane vegetariano ringhia per la zucchina davanti alla porta: la sicurezza trova {A}."
    ]
   }
  },
  "La Zia Pettegola": {
   "tag": "",
   "cantina": {
    "ok": [
     "La zia sa dov'è ogni chiave dal 1987: apre la cantina e mette a {A} il suo scialle di lana.",
     "La zia scende, apre, e racconta a {A} tutta la famiglia davanti a una tisana bollente: una meraviglia."
    ],
    "scappa": [
     "La zia apre la cantina a {A}, poi sente una notizia succosa in paese e corre a verificarla. ¦ Vuole la versione completa."
    ],
    "ferito": [
     "La zia apre, ma sulla soglia comincia a raccontare dal 1987: a {A} si addormenta un piede."
    ],
    "male": [
     "La zia libera {A} e lo racconta subito alle amiche, alla portinaia, al sindaco: tutti vengono."
    ]
   },
   "indizio": {
    "ok": [
     "La zia sa che nel 1987 Perfidi fece murare una stanza, e che poi l'ha riaperta: ci manda {A}.",
     "Dopo venti minuti di storie la zia arriva al punto: «La stanza col mappamondo». {A} corre."
    ],
    "scappa": [
     "La zia finisce la storia e la stanza per {A}, poi parte per il raduno delle zie."
    ],
    "ferito": [
     "La zia tira {A} per l'orecchio per sussurrare la stanza: orecchio a sventola."
    ],
    "male": [
     "La zia annuncia l'indizio a {A} ad alta voce: «Come nel '87!», e tutti si voltano."
    ]
   }
  },
  "Lo Stagista della Sicurezza": {
   "tag": "",
   "cantina": {
    "ok": [
     "Lo stagista ha il codice sul post-it: apre la cantina di {A} e divide il suo panino caldo.",
     "Lo stagista apre la cantina scusandosi, prepara a {A} un tè e chiede pure un consiglio sul lavoro."
    ],
    "scappa": [
     "Lo stagista apre a {A}, poi capisce che non lo pagano e se ne va a fare il bagnino. ¦ Almeno il sole è gratis."
    ],
    "ferito": [
     "Lo stagista chiude la porta sul mignolo di {A} nel tentativo di aprire la cantina. ¦ Primo giorno, primo mignolo."
    ],
    "male": [
     "Lo stagista, per sicurezza, chiama il capo: «Posso aprire a {A}?». Il capo arriva."
    ]
   },
   "indizio": {
    "ok": [
     "Sul post-it dello stagista c'è «password segreto: stanza 12»: {A} lo sfila e va.",
     "Lo stagista mostra fiero la sua mappa da primo giorno, con la stanza cerchiata in rosso: {A} prende nota."
    ],
    "scappa": [
     "Lo stagista dà a {A} la stanza e il post-it, poi torna a scuola a finire la tesi."
    ],
    "ferito": [
     "Lo stagista fa correre {A} alla stanza e apre la porta in faccia: naso ammaccato."
    ],
    "male": [
     "Lo stagista chiede per sicurezza il nome a {A} davanti alla stanza e lo scrive al capo via radio."
    ]
   }
  },
  "Il Signore che Dorme al Guardaroba": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il signore del guardaroba si ricorda la chiave nella tasca di un cappotto: apre e dà a {A} una pelliccia.",
     "Sbadigliando, il signore apre la cantina e infagotta {A} in tre cappotti: calore e pisolino."
    ],
    "scappa": [
     "Il signore del guardaroba apre a {A}, poi trova un divano più comodo e si trasferisce lì. ¦ Il sonno non si discute."
    ],
    "ferito": [
     "Il signore del guardaroba copre {A} con troppi cappotti: sudore e torcicollo."
    ],
    "male": [
     "Il signore del guardaroba chiama la guardia: «Questo cappotto si muove!». Dentro c'è {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il signore frugando nel cappotto di Perfidi trova la chiave di una stanza: la dà a {A}.",
     "Il signore sa che dalla tasca destra del Commendatore spunta sempre il biglietto della stanza: {A} lo legge."
    ],
    "scappa": [
     "Il signore del guardaroba dice a {A} la stanza, poi si ripone da solo in un armadio a dormire."
    ],
    "ferito": [
     "Il signore fa frugare a {A} duecento tasche per trovare l'indizio: polpastrelli consumati. ¦ E caramelle."
    ],
    "male": [
     "Il signore del guardaroba appende {A} con gli altri cappotti davanti alla stanza: passa la guardia."
    ]
   }
  },
  "Il Cuoco in Prova": {
   "tag": "",
   "cantina": {
    "ok": [
     "Arrosto bruciato, antincendio, porte spalancate: il cuoco in prova fa uscire {A} al calduccio.",
     "Cercando il sale, il cuoco in prova apre la cantina e offre a {A} una frittata nera ma calda."
    ],
    "scappa": [
     "Il cuoco in prova apre a {A}, brucia pure il contratto e va a fare il pompiere. ¦ Almeno conosce il fumo."
    ],
    "ferito": [
     "Il cuoco in prova libera {A} in una nuvola di fumo: tosse secca e occhi rossi."
    ],
    "male": [
     "Il cuoco in prova fa suonare l'antincendio mentre {A} esce: tutta la villa si ritrova in cantina."
    ]
   },
   "indizio": {
    "ok": [
     "Col fumo dell'arrosto scattano le porte: solo una resta chiusa, e il cuoco la indica a {A}.",
     "Il cuoco in prova porta toast ovunque: solo in una stanza non lo fanno entrare. Lo dice a {A}."
    ],
    "scappa": [
     "Il cuoco in prova svela a {A} la stanza, si licenzia e apre un chiosco di panini."
    ],
    "ferito": [
     "Il cuoco in prova fa assaggiare a {A} il risotto prima di dire la stanza: lingua di cartone."
    ],
    "male": [
     "Il cuoco in prova fa scattare l'allarme con {A} davanti alla stanza: corrono le guardie."
    ]
   }
  },
  "Il Fan del Cattivo Deluso": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il fan cercava Perfidi e trova {A}: apre la cantina per dispetto e offre la sua felpa calda.",
     "Il fan, deluso dall'autografo mancato, apre la cantina a {A} e divide il thermos di cioccolata."
    ],
    "scappa": [
     "Il fan apre a {A}, poi scopre un cattivo più simpatico e va a fargli la fila. ¦ Ha già lo striscione."
    ],
    "ferito": [
     "Il fan libera {A} e fa firmare un autografo di prova: crampo al pollice. ¦ Firma da divo."
    ],
    "male": [
     "Il fan scambia {A} per Perfidi, urla di gioia e richiama tutta la villa in cantina."
    ]
   },
   "indizio": {
    "ok": [
     "Il fan conosce ogni intervista: «Perfidi tiene tutto nella stanza rosa». {A} la trova.",
     "Il fan ha studiato le foto del Commendatore: in tutte c'è la stessa porta, e {A} la riconosce."
    ],
    "scappa": [
     "Il fan dà a {A} l'indizio e strappa il poster: parte per seguire un cantante."
    ],
    "ferito": [
     "Il fan mostra a {A} la stanza sul suo album, poi lo chiude di scatto su un dito: che botta."
    ],
    "male": [
     "Il fan, offeso, racconta a Perfidi che {A} cerca il segreto, solo per farsi salutare."
    ]
   }
  },
  "La Guardia Miope": {
   "tag": "",
   "cantina": {
    "ok": [
     "La guardia miope scambia {A} per il capo: apre la cantina e offre tè, coperta e poltrona.",
     "Cercando il bagno, la guardia miope apre la cantina: {A} esce, e lei saluta con un inchino."
    ],
    "scappa": [
     "Senza occhiali, la guardia miope fa uscire {A}, poi imbocca il cancello e non si vede più."
    ],
    "ferito": [
     "La guardia miope apre la cantina e la richiude sul piede di {A}: alluce a lampadina."
    ],
    "male": [
     "La guardia miope crede che {A} abbia chiesto un taxi e, con tanti auguri, accompagna fino al cancello."
    ]
   },
   "indizio": {
    "ok": [
     "Credendo di parlare col capo, la guardia miope chiede a {A}: «Controllo la valigetta in biblioteca?».",
     "Credendo di parlare col capo, la miope dice a {A}: «Il segreto è al suo posto, stanza nove»."
    ],
    "scappa": [
     "Data la stanza a {A}, la guardia miope si compra gli occhiali, vede la busta paga e si licenzia."
    ],
    "ferito": [
     "La guardia miope porta {A} alla stanza del segreto e richiude subito la porta sulle dita: cinque salsicciotti."
    ],
    "male": [
     "La porta che la guardia miope apre a {A} è il bagno di Perfidi: lui in mutande, e festa finita."
    ]
   }
  },
  "Il Bambino col Raffreddore": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il bambino, sveglio per la tosse, apre la cantina e porta a {A} il brodino che non vuole finire.",
     "Cercando fazzoletti, il bambino apre la cantina e copre {A} col suo plaid."
    ],
    "scappa": [
     "Il bambino apre a {A}, poi la mamma grida «A letto!» e lui fila su per le scale con la tisana."
    ],
    "ferito": [
     "Il bambino apre la cantina e fa un eccì dritto in faccia a {A}: naso chiuso tutta la sera."
    ],
    "male": [
     "Il bambino apre la cantina con un eccì da terremoto che fa suonare l'allarme: {A} va a casa."
    ]
   },
   "indizio": {
    "ok": [
     "Il bambino lascia fazzoletti come briciole fino allo studio proibito: {A} li segue e capisce.",
     "Cercando i fazzoletti, il bambino ha visto lo zio con la valigetta rossa: dice a {A} in che stanza."
    ],
    "scappa": [
     "Il bambino porta {A} alla stanza, poi trova una scatola di fazzoletti morbidi e va a dormirci."
    ],
    "ferito": [
     "Per la strada verso il segreto il bambino passa a {A} il suo raffreddore: un eccì ogni tre passi."
    ],
    "male": [
     "Sulla porta del segreto il bambino fa un eccì gigante: si accendono le luci e {A} deve andarsene."
    ]
   }
  },
  "Il Cugino che Si Perde Sempre": {
   "tag": "",
   "cantina": {
    "ok": [
     "Perso da un'ora, il cugino sbuca dalle scale della cantina: apre, e {A} esce con lui al caldo.",
     "Il cugino cerca il bagno, apre la cantina e offre a {A} il suo panino d'emergenza e il plaid."
    ],
    "scappa": [
     "Il cugino apre a {A}, poi prende l'uscita sbagliata e arriva in Portogallo: ci resta."
    ],
    "ferito": [
     "Il cugino guida {A} fuori dalla cantina e gira in tondo per un'ora: piedi gonfi."
    ],
    "male": [
     "Il cugino apre e urla «{A}, da che parte si esce?»: una guardia gentile indica il cancello."
    ]
   },
   "indizio": {
    "ok": [
     "Il cugino ha sbagliato tutte le stanze tranne una, sempre sorvegliata: {A} va proprio lì.",
     "Perso da ore, il cugino ha visto la stanza con la valigetta: la disegna a {A} su un tovagliolo."
    ],
    "scappa": [
     "Il cugino conduce {A} alla stanza giusta per sbaglio, poi continua a cercare il bagno. Per sempre."
    ],
    "ferito": [
     "Il cugino porta {A} alla stanza del segreto attraverso un armadio: ginocchio gonfio come un melone."
    ],
    "male": [
     "Il cugino porta {A} in una stanza «sicura»: è lo spogliatoio delle guardie, che chiamano un taxi."
    ]
   }
  },
  "La Zia che Fa le Foto Mosse": {
   "tag": "",
   "cantina": {
    "ok": [
     "La zia scatta, e nella foto mossa si vede la chiave sotto un vaso: {A} esce e si riposa.",
     "La zia scende in cantina per una foto, apre la porta e passa a {A} lo scialle."
    ],
    "scappa": [
     "La zia libera {A}, poi le si scarica il telefono e torna a casa a cercare il caricatore."
    ],
    "ferito": [
     "La zia fa uscire {A} e scatta col flash in pieno viso: ora vede tutto a macchie."
    ],
    "male": [
     "La zia manda in famiglia la foto di {A} che esce dalla cantina: risponde Perfidi, «Arrivederci»."
    ]
   },
   "indizio": {
    "ok": [
     "In fondo a una foto mossa della zia c'è una porta dorata: {A} la trova ed è quella giusta.",
     "La zia mostra la foto a {A}: dietro il suo dito si intravede la valigetta, in studio."
    ],
    "scappa": [
     "La zia indica a {A} la stanza, poi vede il buffet e parte a fotografare ogni pasticcino."
    ],
    "ferito": [
     "La zia arretra per fotografare la porta del segreto e pianta il tacco sul piede di {A}: zoppia."
    ],
    "male": [
     "Il flash della zia scatta davanti alla stanza del segreto: le guardie accorrono e {A} torna a casa."
    ]
   }
  },
  "Quello che Parla Solo di Calcio": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il tifoso blocca la guardia sul rigore di domenica: {A} le sfila la chiave ed esce dalla cantina.",
     "Il tifoso apre la cantina e scalda {A} con la sua sciarpa da stadio e la telecronaca della finale."
    ],
    "scappa": [
     "Il tifoso apre la cantina a {A}, sente che fuori c'è il derby e corre via in ciabatte."
    ],
    "ferito": [
     "Il tifoso apre la cantina e per la gioia urla «Gol!» dritto nell'orecchio di {A}: fischia tutto."
    ],
    "male": [
     "Il tifoso apre la cantina urlando «Goool!»: le guardie accorrono ed espellono {A} col cartellino rosso."
    ]
   },
   "indizio": {
    "ok": [
     "Il tifoso spiega la villa come uno schema: «La difesa è tutta sul terzo piano». {A} ci va.",
     "Il tifoso vede le guardie fare muro davanti a una porta: «Il pallone è lì». E {A} annota."
    ],
    "scappa": [
     "Il tifoso mostra a {A} la stanza, poi discute di fuorigioco con una guardia e finiscono allo stadio."
    ],
    "ferito": [
     "Il tifoso spiega a {A} la stanza del segreto con schemi e spintoni: spalla dolorante."
    ],
    "male": [
     "Il tifoso urla a {A} la stanza da telecronista: le guardie fischiano il fuorigioco e indicano il cancello."
    ]
   }
  },
  "La Signora che Balla da Sola": {
   "tag": "",
   "cantina": {
    "ok": [
     "La signora piroetta giù per le scale, urta la porta della cantina e trascina {A} in un valzer caldo.",
     "Danzando per i corridoi, la signora prende la chiave dal gancio, apre la cantina e riscalda {A}."
    ],
    "scappa": [
     "La signora apre la cantina a {A}, sente l'orchestra e vola in pista senza voltarsi."
    ],
    "ferito": [
     "La signora libera {A} con un giro di tango: stomaco a lavatrice."
    ],
    "male": [
     "La signora esce ballando con {A} in mezzo alla sala: Perfidi ferma la musica e indica il cancello."
    ]
   },
   "indizio": {
    "ok": [
     "La signora volteggiando urta una porta: dietro c'è la valigetta, e {A} la vede.",
     "La signora balla ovunque, ma gira sempre alla larga da una stanza chiusa: {A} intuisce."
    ],
    "scappa": [
     "La signora accompagna {A} alla stanza in punta di piedi, poi sente un mambo e va via."
    ],
    "ferito": [
     "La signora piroetta fino alla stanza e usa {A} come partner: capogiro per tutta la sera."
    ],
    "male": [
     "La signora danza nella stanza del segreto e rovescia un vaso: {A} lascia la villa a passo di valzer."
    ]
   }
  },
  "Il Postino in Pensione": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il postino ha ancora il passe di quando consegnava in villa: apre la cantina e dà a {A} un tè nel thermos.",
     "Il postino fa il suo giro, sente bussare in cantina, apre e consegna a {A} un maglione di lana."
    ],
    "scappa": [
     "Il postino libera {A}, si trova in tasca una lettera del 1998 e parte subito a consegnarla."
    ],
    "ferito": [
     "Il postino apre la cantina e timbra {A} come un pacco, con troppa forza: bernoccolo col francobollo."
    ],
    "male": [
     "Il postino apre e chiede la firma per la consegna: la guardia timbra «Reso al mittente» su {A}."
    ]
   },
   "indizio": {
    "ok": [
     "Il postino sa a quale porta Perfidi non fa mai consegnare niente, nemmeno gli auguri: {A} capisce.",
     "Il postino ha consegnato cento volte quei pacchi rossi allo studio: {A} va dritto lì."
    ],
    "scappa": [
     "Il postino indica la stanza a {A} e riparte in bici per il giro: troppo tardi per fermarlo."
    ],
    "ferito": [
     "Il postino fa portare a {A} il sacco della posta fino alla stanza: schiena di legno."
    ],
    "male": [
     "Il postino suona due volte alla stanza del segreto per annunciare {A}: apre Perfidi, e tanti saluti."
    ]
   }
  }
 },
 "senza": {
  "festa": {
   "ok": [
    "All'ingresso cercano {A} sulla lista e non c'è. Ma dietro c'è una fila di quaranta persone: avanti, avanti.",
    "Senza copertura, {A} entra parlando al telefono con aria seccata: nessuno osa interrompere. ¦ Era spento.",
    "«Il suo nome?» {A} sbircia la lista capovolta, legge un nome a caso e la guardia mette la spunta.",
    "{A} non ha una copertura, ma ha in mano un mazzo di fiori preso dall'aiuola. «Ah, i fiori! In sala.»"
   ],
   "ferito": [
    "{A} passa dalla finestrella del bagno e ci lascia una scarpa: tutta la sera col calzino bagnato.",
    "{A} scavalca la siepe e ci finisce sopra col sedere: con tutte quelle spine, stasera niente sedie.",
    "Niente copertura: {A} passa dalla porticina del gatto e ne esce con la schiena inarcata come un gatto offeso.",
    "{A} salta il muro e atterra nella fontana dell'ingresso. A ogni passo le scarpe fanno «cic»."
   ]
  },
  "guardie": {
   "ok": [
    "Le guardie chiedono i documenti a {A}, che risponde: «Prima i vostri!». Si scusano e frugano in tasca.",
    "Una guardia punta la torcia su {A}, che resta in posa su un piedistallo. Con tutte quelle statue, una in più.",
    "«Documenti!» {A} si gira e ripete «Documenti!» al signore dietro. La guardia controlla lui.",
    "Le guardie si avvicinano a {A}, ma parte un valzer: tutti a ballare, e le domande sono finite."
   ],
   "ferito": [
    "{A} si nasconde dalle guardie tra le pellicce in naftalina: ora starnutisce sei volte di fila.",
    "Senza copertura, {A} improvvisa un accento straniero con le guardie. Funziona, ma non va più via.",
    "Le guardie passano e {A} trattiene il fiato dietro una tenda. Troppo: resta un bel singhiozzo.",
    "{A} finge di allacciarsi una scarpa finché le guardie se ne vanno. Ci mettono un'ora: schiena bloccata a L."
   ],
   "male": [
    "«Lei con chi è?» {A} indica una signora: «Con la mamma!». È la mamma di Perfidi, figlio unico. Arriva il taxi.",
    "Le guardie chiedono a {A} di chi è la festa. «Della sposa!» È il compleanno di Perfidi: cappotto e cancello.",
    "{A} non ha una copertura e dice la prima che viene in mente: «Il lampadario». Le guardie chiamano un taxi.",
    "Le guardie contano gli invitati: ce n'è uno di troppo, ed è {A}. Sacchetto di confetti e buonanotte."
   ]
  },
  "laser": {
   "ok": [
    "Raggi laser in tutto il corridoio e {A} non ha gadget. Ha però visto dove la donna delle pulizie li spegne.",
    "Corridoio dei laser: {A} striscia sotto, pancia a terra. Il pavimento, dopo, è lucidissimo.",
    "Una guardia spegne i laser per passare col carrello dei dolci. {A} passa dietro al carrello.",
    "Senza gadget, {A} attraversa i laser a passo di limbo. Una vita di matrimoni, finalmente utile."
   ],
   "ferito": [
    "{A} supera i laser attorcigliandosi come un cavatappi, ma dopo non si raddrizza più del tutto.",
    "Corridoio dei laser senza gadget: {A} passa, ma un raggio fa la riga in mezzo ai capelli. Precisa.",
    "Un salto, una spaccata, e {A} è oltre i laser. I pantaloni, invece, si sono aperti dietro.",
    "{A} guarda i laser troppo a lungo per contarli. Sono ventidue. Adesso però li vede anche sui muri."
   ],
   "male": [
    "{A} è a un passo dalla fine dei laser quando scappa uno starnuto. Suona tutto e la festa finisce lì.",
    "Senza gadget, {A} conta i laser ad alta voce. Al nove risponde una guardia: «Dieci». E indica l'uscita.",
    "{A} scavalca ogni laser, ma inciampa nel gatto del Commendatore. Miao, allarme, cancello.",
    "{A} schiva i laser alti, schiva i bassi, trova quello in mezzo. Suona tutto: al cancello, con l'ombrello."
   ]
  },
  "caveau": {
   "ok": [
    "La porta del caveau ha una combinazione. {A} prova il compleanno del gatto del Commendatore: clac.",
    "Davanti al caveau {A} finge di non farcela con la porta: una guardia, educatissima, corre ad aprirla.",
    "Davanti al caveau {A} guarda sotto lo zerbino. C'è la chiave. ¦ E un'altra di riserva.",
    "Porta del caveau chiusa: {A} bussa. «Chi è?», fa la guardia dentro. «Il cambio.» E apre."
   ],
   "ferito": [
    "{A} ascolta la serratura del caveau con l'orecchio. Si apre, ma è gelata: l'orecchio adesso è un ghiacciolo.",
    "{A} apre il caveau girando la manopola per due ore. Adesso il polso gira da solo.",
    "La porta del caveau si apre a spinta: {A} spinge con la faccia. Sulla guancia si legge «TIRARE».",
    "{A} si infila nel caveau dal tubo dell'aria. Esce dall'altra parte con la voce di una papera col raffreddore."
   ],
   "male": [
    "{A} prova le combinazioni del caveau una per una. Alla 4.000 arriva la colazione, con le guardie.",
    "{A} tira la porta del caveau, poi spinge, poi prova col campanello. Funziona: viene ad aprire Perfidi.",
    "Caveau: {A} ordina «Apriti sesamo!». Si apre la porta accanto, quella delle guardie in pausa.",
    "{A} chiede alle guardie la combinazione del caveau «per un sondaggio». Rispondono chiamando un taxi."
   ]
  },
  "cani": {
   "ok": [
    "Tre mastini in corsa e nessuna auto: {A} grida «Seduti!». Si siedono. Si siede anche una guardia.",
    "I cani circondano {A} e fissano il bastone lì accanto. Un lancio lunghissimo e partono tutti e tre.",
    "Niente auto e tre mastini in arrivo: {A} abbaia più forte di loro. Se ne vanno, offesi.",
    "I mastini raggiungono {A} e si mettono a pancia in su: dieci minuti di grattini e addio inseguimento."
   ],
   "ferito": [
    "Senza auto, {A} sale su un albero e i cani si siedono sotto. All'alba scende, con un nido in testa.",
    "Tre mastini, tre leccate in faccia: {A} si libera, ma la frangia resta su. Incollata.",
    "Senza un'auto {A} corre più dei cani, per una volta. Ora i polpacci tremano come budini.",
    "Un mastino si prende un lembo della giacca di {A}, per ricordo. Era il lembo dietro."
   ],
   "male": [
    "I cani riportano {A} al Commendatore, piano, per la manica. Lui dà un biscotto a tutti e indica il cancello.",
    "Per sfuggire ai cani, {A} si infila nella loro cuccia. Abbaiano finché arriva una guardia per lo sfratto.",
    "I tre mastini si affezionano a {A} e seguono ogni passo, abbaiando di gioia. Le guardie seguono i mastini.",
    "{A} lancia il bastone ai mastini, ma finisce sulla torta di Perfidi. I cani dietro. E poi tutti fuori."
   ]
  },
  "giardino": {
   "ok": [
    "Inseguimento in giardino, niente auto: {A} gira attorno al labirinto di siepi. Le guardie ci entrano.",
    "{A} scappa a piedi tra le statue di Perfidi. Le guardie, davanti a ogni statua, devono fare l'inchino.",
    "Le guardie inseguono {A}, che si infila nel trenino degli invitati. In servizio è vietato ballare.",
    "{A} corre, le guardie corrono, partono gli irrigatori. Loro sono in smoking da lavare a secco: si fermano."
   ],
   "ferito": [
    "{A} scappa a piedi e taglia per il laghetto. Le guardie rinunciano, una rana no: è ancora nella tasca.",
    "Senza auto, {A} si nasconde in una siepe a forma di cigno. Quando esce, la forma di cigno ce l'ha la schiena.",
    "Le guardie perdono {A} nel roseto. Trecento rose, trecento spine: ora si cammina a piccoli saltelli.",
    "{A} scappa guardando indietro, e davanti c'è una statua di Perfidi. Resta il bernoccolo col suo profilo."
   ],
   "male": [
    "Senza auto, {A} fa di corsa tutto il giro del giardino. Le guardie aspettano all'arrivo, col cappotto.",
    "{A} si nasconde dalle guardie dietro un cancello. È IL cancello, dalla parte di fuori. Si chiude.",
    "Le guardie in golf cart affiancano {A}, a piedi: «Vuole un passaggio?» Fino all'uscita, gentilissime.",
    "{A} si nasconde in un cespuglio da potare. Due colpi di forbici e il giardiniere chiama le guardie."
   ]
  },
  "cantina": {
   "ok": [
    "In cantina, sottochiave, {A} trova un vecchio divano. Dormita da re, e la porta era solo da spingere.",
    "Cantina chiusa a chiave: {A} trova il formaggio, poi il pane, poi la finestrella. Esce in gran forma.",
    "Nessuno apre la cantina a {A}, tranne il cuoco che cerca le cipolle. Zuppa calda per tutti e due.",
    "In cantina c'è la caldaia: {A} dorme al calduccio finché il custode apre per controllarla. Che riposo."
   ],
   "ferito": [
    "{A} risale lo scivolo delle patate per uscire dalla cantina, ma ne arriva un quintale. Quanti bernoccoli.",
    "Una notte in cantina senza un contatto: {A} esce coi denti che battono a ritmo di samba. E non smettono.",
    "{A} dà dieci spallate alla porta della cantina, poi scopre che si tirava. La spalla ora pende.",
    "Niente contatto, cantina buia: {A} trova l'uscita a tentoni. Con la fronte, soprattutto."
   ],
   "male": [
    "Dalla cantina {A} bussa per farsi aprire. Aprono: sono le guardie, col cappotto già in mano.",
    "In cantina fa freddo e {A} canta per scaldarsi. Le guardie aprono e applaudono: concerto finito, si esce.",
    "{A} scappa dalla cantina rotolando in una botte, che scende dritta fino al cancello. Le guardie aprono.",
    "In cantina {A} trova una scala segreta: sbuca sotto il letto di Perfidi. Lui, in pigiama, chiama le guardie."
   ]
  },
  "indizio": {
   "ok": [
    "Cento stanze e nessuno che aiuti {A}. Su una porta c'è scritto «Qui non c'è nessun segreto». Trovato.",
    "Dov'è nascosto il segreto? {A} segue il gatto del Commendatore: dorme sempre davanti alla stanza giusta.",
    "{A} non ha un contatto, ma sulla mappa per i pompieri il caveau è segnato in rosso. Con la freccia.",
    "Perfidi si vanta con gli invitati: «Il mio segreto è dietro il quadro». {A} era lì a prendere un'oliva."
   ],
   "ferito": [
    "{A} cerca il segreto a piedi in cento stanze, ed era accanto alla prima. Adesso i piedi fumano.",
    "{A} cerca il segreto in un armadio: piovono trenta caschi da sci, e uno resta incastrato in testa.",
    "{A} cerca il segreto bussando su ogni muro, per sentire se è vuoto. Adesso le nocche suonano da sole.",
    "{A} spia dal buco di cento serrature. Ora quell'occhio non si riapre: solo occhiolini a tutti."
   ],
   "male": [
    "{A} cerca il segreto e apre la porta sbagliata: la sala delle guardie. «Prego, si accomodi. Fuori.»",
    "Senza un contatto, {A} chiede a un signore dov'è il segreto. È Perfidi: ride, e offre il braccio fino a casa.",
    "{A} segue le frecce «Segreto di qua». Le ha messe Perfidi: portano al parcheggio, dove aspetta un taxi.",
    "{A} tira tutti i libri per aprire il passaggio. Si apre: è lo scivolo per gli intrusi, che butta fuori."
   ]
  }
 },
 "finale": {
  "alba": [
   "La festa finisce, e dalla porta principale esce {A} con la valigetta. Il Commendatore tiene aperta la porta. ¦ Ringrazia pure.",
   "{A} esce dalla villa col segreto sotto il braccio. Le guardie augurano buonanotte e chiamano pure il taxi.",
   "Gli altri sono fuori dal cancello a piedi. {A} passa in mezzo a loro, con la valigetta rossa.",
   "Il caveau è vuoto e sul cuscino c'è un biglietto: «Grazie della festa». La calligrafia è di {A}.",
   "Alle cinque Perfidi apre il caveau per vantarsi. Trova il gatto. Il segreto è già lontano, con {A}.",
   "{A} attraversa sala e giardino con la valigetta rossa e se ne va. Nessuno ci ha fatto caso.",
   "All'alba Perfidi conta le valigette: ne manca una. {A} è già a casa, a fare colazione lì sopra.",
   "Missione compiuta: {A} consegna la valigetta in agenzia. Dentro c'è il segreto, e una tartina per dopo."
  ],
  "elicottero": [
   "Spunta il sole e gli agenti nella villa sono più di uno. La valigetta è già in mano a {A}. A {B} resta la maniglia.",
   "Al cancello la valigetta col segreto ce l'ha {A}. {B} arriva nello stesso momento, ma a mani vuote.",
   "Festa finita, tutti al guardaroba. Nella tasca del cappotto {A} ha il segreto. {B} ha un guanto solo."
  ]
 },
 "eventi": {
  "incontro": {
   "intro": [
    "Due mani sulla stessa maniglia: una è di {A}, l'altra è di {B}. Stesso bersaglio, agenzie diverse.",
    "{A} e {B} si nascondono dietro la stessa tenda. Sono agenti rivali, e la tenda è piccola.",
    "Al buffet {A} dice la parola segreta a {B}. {B} risponde con la sua. Sono di due agenzie diverse. ¦ Imbarazzo.",
    "Nello stesso corridoio {A} e {B} camminano all'indietro, in punta di piedi. Si scontrano col sedere.",
    "{A} e {B} pedinano la stessa persona da mezz'ora. È il cameriere. Ora però si sono visti.",
    "Due agenti sotto lo stesso tavolo: {A} e {B}. «Occupato», dicono insieme.",
    "{A} e {B} indossano gli stessi occhiali scuri, di notte, al chiuso. Si riconoscono subito.",
    "Nel condotto dell'aria, a gattoni, {A} e {B} si trovano naso a naso. Qualcuno deve fare retromarcia."
   ],
   "ruba": {
    "auto": [
     "{B} si offre di parcheggiare. {A} consegna le chiavi, e la mancia. Sono le ultime cose che vede del suo mezzo.",
     "{A} sventola le chiavi per vantarsi. {B} le sfila al volo e se ne va col mezzo.",
     "{B} e {A} si giocano il mezzo a pari o dispari. Esce pari. {B} aveva detto pari.",
     "{B} fa i complimenti al mezzo di {A} e chiede di provarlo «un minuto». Il minuto è ancora in corso."
    ],
    "gadget": [
     "{B} chiede l'ora e {A} si gira a cercare un orologio. Quando torna, il gadget ce l'ha {B}.",
     "{A} e {B} si abbracciano da vecchi rivali. Dopo l'abbraccio {B} ha un gadget in più.",
     "{A} spiega a {B} come funziona il gadget, nei dettagli. {B} ringrazia e lo usa per andarsene.",
     "Inciampo, scuse, inchini: a terra cade di tutto. {B} raccoglie, e a {A} torna indietro solo il fazzoletto."
    ],
    "copertura": [
     "{B} vede la copertura di {A} e la rifà uguale, ma meglio. Le guardie credono alla versione migliore.",
     "Gli abiti di scena di {A} sono al guardaroba. Il numerino, dopo due chiacchiere, ce l'ha {B}.",
     "{B} corre dalle guardie e recita la copertura di {A}. Chi arriva dopo sembra una copia.",
     "{A} racconta a {B} tutta la sua copertura, per provarla. {B} la impara a memoria, e la tiene."
    ],
    "contatto": [
     "{B} chiede al contatto di {A} come sta. Nessuno glielo aveva mai chiesto: cambia squadra.",
     "Il contatto di {A} cerca un fiore all'occhiello. {B} se ne mette due: scelta facile.",
     "{B} conosce la parola d'ordine e la dice con più sentimento. Il contatto di {A} va con {B}.",
     "Il contatto di {A} aspetta sotto l'orologio. {B} si porta via l'orologio, e il contatto lo segue."
    ]
   },
   "guai": {
    "auto": [
     "Il contatto di {A} apre il garage all'agente sbagliato. {B} esce salutando, al volante.",
     "Il contatto di {A} lascia le chiavi «sotto il vaso solito» e lo dice forte. {B} era lì, dietro al vaso."
    ],
    "gadget": [
     "Il contatto passa a {A} il gadget sotto il tavolo. La mano sotto il tavolo era di {B}.",
     "Il contatto di {A} porta il gadget su un vassoio. «È per me, grazie!», dice {B}, e il contatto lo serve."
    ],
    "copertura": [
     "Il contatto grida il vero nome di {A} davanti a tutti. La copertura resta libera e se la prende {B}.",
     "Il contatto presenta {B} alle guardie con la copertura di {A}. Ormai quella parte è di {B}."
    ],
    "contatto": [
     "Il contatto di {A} non è fisionomista: da mezz'ora aiuta {B}, e ormai si trovano bene.",
     "Il contatto di {A} ha due appuntamenti alla stessa ora. Sceglie {B}, che ha portato i cioccolatini."
    ]
   },
   "difende": {
    "gadget": [
     "{B} fruga nella tasca di {A} e il gadget scatta come una trappola. Niente furto, solo dita blu.",
     "{A} mostra il gadget a {B}, da lontano. {B} non sa che cosa fa, e per sicurezza non vuole saperlo.",
     "{B} vuole il gadget, ma {A} lo posa sul tavolo delle guardie. {B} ci ripensa.",
     "«Bello, che cos'è?», chiede {B}. {A} sorride e basta. {B} fa tre passi indietro."
    ],
    "contatto": [
     "Il contatto di {A} chiama {B} al telefono della hall: c'è la zia in linea. Se ne riparla tra due ore.",
     "Il contatto di {A} rovescia la salsa su {B}, che corre in bagno a smacchiarsi. ¦ Terza volta stasera.",
     "Il contatto di {A} indica a {B} la porta giusta. È lo sgabuzzino, e si chiude da fuori.",
     "Arriva il contatto e trascina {A} via per un braccio: «La cercano in cucina!». {B} resta con la mano tesa."
    ],
    "fortuna": [
     "{B} sta per fregare {A}, ma passa Perfidi e vuole un ballo. Proprio con {B}. ¦ Un tango.",
     "Va via la luce per dieci secondi. Quando torna, {B} ha in mano la borsetta di una contessa e {A} è già in corridoio.",
     "{B} si lancia su {A}, ma parte il tappeto: {B} scivola fino in cucina senza fermate.",
     "Il gatto di Perfidi si siede sul piede di {B}. Non si sposta un gatto. {A} se ne va con calma."
    ]
   },
   "allea": [
    "{A} e {B} sentono arrivare le guardie e si mettono a ballare insieme. Ballano pure bene: per un'ora è squadra.",
    "{A} e {B} sentono la stessa guardia arrivare. Uno sguardo d'intesa: chi distrae, chi passa. È squadra.",
    "{A} e {B} confrontano le mappe della villa. Una metà a testa: conviene andare insieme.",
    "{A} regge la scala, {B} regge la torcia. Agenzie rivali, ma quattro mani sono quattro mani.",
    "A {A} manca una scarpa, a {B} mancano gli occhiali. In due fanno un agente completo.",
    "{A} e {B} si stringono la mano dietro la schiena, perché non si sappia in agenzia. Alleanza per un'ora."
   ]
  },
  "duello": {
   "intro": [
    "Nel caveau c'è una valigetta sola. Davanti, in due, col fiatone: {A} e {B}.",
    "Tutti gli altri sono già al cancello. Per il segreto restano {A} e {B}, e una porta che si sta chiudendo.",
    "Il segreto è lì, sul cuscino di velluto. {A} lo guarda, {B} guarda chi lo guarda.",
    "{A} tira la valigetta da una parte, {B} dall'altra. Nessuno dei due molla: è tiro alla fune.",
    "{A} e {B} entrano nel caveau nello stesso istante, da due porte uguali. Perfidi ama la simmetria.",
    "«Dopo di te», dice {A}. «No, dopo di te», dice {B}. Nessuno dei due si muove. La valigetta aspetta."
   ],
   "corsa": {
    "con": [
     "La copertura di {A} regge ancora: le guardie si fanno da parte. {B} deve strisciare dietro i divani.",
     "Le guardie salutano {A}, con quella copertura, e fermano {B}: «Scusi, il suo cognome?».",
     "Con la sua copertura {A} passa dalla scala d'onore. {B} prende il montacarichi, insieme ai piatti.",
     "{A} recita la sua parte e un maggiordomo indica la strada. {B} chiede la stessa cosa e finisce in lavanderia.",
     "La copertura di {A} vale un passaggio in ascensore. {B} fa quattro piani di scale, coi mocassini."
    ],
    "senza": [
     "{A} non ha coperture da recitare, e allora corre e basta. {B} sta ancora salutando gli invitati.",
     "Senza copertura, {A} passa dal condotto dell'aria. Esce proprio sopra la valigetta, prima di {B}.",
     "Nessuno sa chi sia {A}, quindi nessuno fa domande. {B}, invece, ha la fila per gli autografi.",
     "{A} cammina a testa alta senza nessuna copertura. Le guardie pensano: «Sarà di famiglia». {B} arriva dopo."
    ]
   },
   "scaletta": {
    "prima": {
     "con": [
      "{A} tira fuori il gadget al momento giusto. {B} guarda il gadget, e la valigetta non c'è già più.",
      "Un clic, e il gadget di {A} fa un tale spettacolo che {B} applaude. Intanto la valigetta se ne va.",
      "{B} afferra la valigetta, ma il gadget di {A} gliela sfila: a {B} resta la maniglia.",
      "Il gadget di {A} funziona al primo colpo e la valigetta è presa. {B} non se l'aspettava. ¦ Nessuno."
     ],
     "senza": [
      "{A} non ha gadget, ma indica il soffitto: «Un drone!». {B} guarda. La valigetta è già in corridoio.",
      "Senza gadget, {A} prende la valigetta con le mani. Il metodo vecchio. {B} cercava ancora il pulsante.",
      "{A} fa il solletico a {B}. Non è nel manuale degli agenti segreti, ma la valigetta cade.",
      "{A}, a mani vuote, chiede a {B} di reggere un attimo il cappotto. {B} lo regge. E la valigetta va."
     ]
    },
    "dopo": {
     "con": [
      "{B} ha la valigetta ed è già sulla porta, ma il gadget di {A} blocca la serratura. Fine della corsa.",
      "{B} esulta con la valigetta in alto. Troppo in alto: il gadget di {A} la aggancia al volo.",
      "{B} scende le scale con la valigetta e in fondo trova {A}, col gadget pronto. La valigetta cambia mano.",
      "{B} è quasi fuori, poi controlla se dentro c'è il segreto. Al gadget di {A} bastano due secondi."
     ],
     "senza": [
      "{B} corre con la valigetta, che però si apre da sola. {A}, senza gadget, raccoglie il segreto col cappello.",
      "{B} esce con la valigetta sbagliata: era il beauty case di Perfidi. Quella rossa la prende {A}.",
      "{B} arriva prima, ma la porta si apre verso l'interno. Mentre tira e spinge, passa {A}.",
      "{B} prende la valigetta e inciampa nel gatto: la valigetta vola in braccio a {A}. ¦ Grazie, gatto."
     ]
    }
   },
   "fine": [
    "{A} passa il cancello col segreto. {B} passa lo stesso cancello, ma con l'ombrello delle guardie.",
    "Il segreto se ne va con {A}. {B} torna al buffet: è rimasto il finocchio.",
    "{A} sventola la valigetta rossa dalla strada. {B} ricambia il saluto, per educazione.",
    "In agenzia fanno festa a {A}. Nell'altra agenzia, {B} compila il modulo «Che cosa è andato storto». Fronte e retro.",
    "{A} col segreto, {B} col sacchetto dei dolci. ¦ I dolci, va detto, erano ottimi.",
    "Perfidi urla «Al ladro!» dalla terrazza. Il segreto ce l'ha {A}. {B} ha solo corso tanto."
   ]
  }
 }
};
window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.villa = {
 "id": "villa",
 "nome": "Missione nella Villa del Cattivo",
 "icona": "🕵️",
 "posti": [
  "auto",
  "gadget",
  "copertura",
  "contatto"
 ],
 "emergenze": {
  "festa": {
   "posto": "copertura",
   "nome": "L'ingresso alla festa",
   "e": "🎉"
  },
  "guardie": {
   "posto": "copertura",
   "nome": "Il controllo delle guardie",
   "e": "💂"
  },
  "laser": {
   "posto": "gadget",
   "nome": "Il corridoio dei laser",
   "e": "🔴"
  },
  "caveau": {
   "posto": "gadget",
   "nome": "La porta del caveau",
   "e": "🔐"
  },
  "cani": {
   "posto": "auto",
   "nome": "I cani da guardia",
   "e": "🐕"
  },
  "giardino": {
   "posto": "auto",
   "nome": "Inseguimento in giardino",
   "e": "🌳"
  },
  "cantina": {
   "posto": "contatto",
   "nome": "Chiusi in cantina",
   "e": "🗝️"
  },
  "indizio": {
   "posto": "contatto",
   "nome": "Dov'è il segreto?",
   "e": "🗺️"
  }
 },
 "primo": [
  "festa"
 ],
 "notte": [
  "guardie",
  "caveau",
  "cani",
  "cantina"
 ],
 "giorno": [
  "laser",
  "indizio",
  "giardino",
  "guardie"
 ],
 "diNotte": true,
 "pesante": "",
 "cura": "cantina",
 "finale": "auto",
 "inc": {
  "arma": "gadget",
  "comp": "contatto"
 },
 "duello": {
  "tipo": "valigetta",
  "nome": "Una valigetta sola",
  "e": "💼",
  "corsa": "copertura",
  "scaletta": "gadget"
 },
 "testi": {
  "fasi": [
   "Ore 20:00",
   "Ore 21:00",
   "Ore 22:00",
   "Ore 23:00",
   "Mezzanotte",
   "Ore 1:00",
   "Ore 2:00",
   "Ore 3:00",
   "Ore 4:00",
   "Ore 5:00"
  ],
  "fasiDuello": "L'ultima mossa",
  "faseIcona": "🕵️",
  "posto": {
   "auto": "🚗 Auto",
   "gadget": "🖊️ Gadget",
   "copertura": "🎭 Copertura",
   "contatto": "📞 Contatto"
  },
  "spiega": {
   "festa": "Si entra alla festa del Commendator Perfidi: tocca alle coperture.",
   "guardie": "Le guardie controllano gli invitati: tocca alle coperture.",
   "laser": "Un corridoio pieno di laser: tocca ai gadget.",
   "caveau": "La porta del caveau è chiusa: tocca ai gadget.",
   "cani": "I cani da guardia hanno fiutato qualcosa: tutti in auto.",
   "giardino": "Le guardie vi inseguono in giardino: tocca alle auto.",
   "cantina": "Vi hanno chiusi in cantina: tocca ai contatti tirarvi fuori.",
   "indizio": "In quale delle cento stanze è nascosto il segreto? Tocca ai contatti.",
   "valigetta": "La valigetta è una sola: decidono la copertura e il gadget."
  },
  "ok": "✅ {n} resta in missione",
  "cura": "💚 {n} torna in forma",
  "male": "🚪 {n}: missione finita, al cancello",
  "ferito": "🤕 Un acciacco per {n}",
  "scappa": "👋 Il contatto se ne va",
  "perde": {
   "auto": "❌ {n} senza più l'auto",
   "gadget": "❌ {n} senza gadget",
   "copertura": "❌ {n} senza copertura",
   "contatto": "❌ {n} senza contatto"
  },
  "fuori": "🚪",
  "feritoIcona": "🤕",
  "vivi": [
   "🕵️",
   "in missione"
  ],
  "alba": "🌇 La festa è finita",
  "vince": "🏆 {n} esce col segreto!",
  "att": "👀 Si fa notare: ",
  "coppia": "🤝 In squadra con ",
  "incontro": "🎯 Stesso bersaglio",
  "allea": "🤝 Per un'ora fanno squadra",
  "sale": "💼 La valigetta va a {n}",
  "senza": {
   "copertura": "Senza copertura",
   "gadget": "Senza gadget"
  },
  "classifica": {
   "vince": "💼 Esce col segreto",
   "terra": "🥈 A un passo dal segreto",
   "fuori": "🚪 Al cancello · "
  },
  "chi": "🕵️ Chi esce col segreto?",
  "aCheSiamo": "🕵️ il racconto: chi esce col segreto?",
  "maledetta": "insospettisce le guardie"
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
    "auto": 1.35,
    "gadget": 0.63,
    "copertura": 1.144,
    "contatto": 1.117
   },
   "medi": {
    "auto": 1.319,
    "gadget": 0.745,
    "copertura": 1.033,
    "contatto": 1.143
   },
   "tanti": {
    "auto": 1.294,
    "gadget": 0.898,
    "copertura": 0.956,
    "contatto": 1.092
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
window.SG_ASTA_MONDI.villa.frasi = window.SG_ASTA_VILLA;
